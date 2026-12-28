// Headless checks for the arena's light effects (tools/arena3d/fx.mjs): in the 3D arena the effects are drawn as light in the scene,
// not as drawings on the 2D canvas. The laser is a ribbon of light lighting the floor under it; a bear's water and a pool of acid are
// one lit liquid (with the acid's time left glowing round it); a battery pulses rings of electricity out to the edge of its reach; a
// crawler that ate a battery crackles and pulses the same way; lightning is a jagged ribbon of light; a salt star trails frost and
// crystals of salt, and forms out of them; a Silica Wall breaks up through the floor in a rift of tipped slabs, dust and stone; a rubber
// hand's socket and cap are painted metal. What the light layer draws, the 2D canvas leaves out, and with the light layer off the 2D drawings come back.
// Chrome headless shell, no windows. Usage: node tests/light-fx.test.mjs [path/to/index.html]   (PLAYWRIGHT_CORE=… points at playwright-core)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || '/Users/joshuaneely/Desktop/umigo-2.0/node_modules/playwright-core');
const EXE = path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.resolve(process.argv[2] || new URL('../index.html', import.meta.url).pathname);
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const ALL = { spear: 1, wall: 1, crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1, bear: 1, battery: 1 };
const seed = own => localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', sv: 2,
  ob: { v: 7, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: {}, copies: {}, lvl: {}, own, bp: own }, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000 } }));
const context = await browser.newContext({ viewport: { width: 440, height: 876 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
const page = await context.newPage(), errors = [];
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
await page.addInitScript(seed, ALL);
await page.goto(pathToFileURL(FILE).href + '?a3');
await page.waitForFunction(() => window.LF && window.LF.G);
const E = (fn, arg) => page.evaluate(fn, arg);
const frames = n => E(n => new Promise(ok => { let i = 0; const f = () => ++i < n ? requestAnimationFrame(f) : ok(); requestAnimationFrame(f); }), n);
const fx = async () => { await frames(3); return E(() => LF.arena3d().info.fx); };
// a fresh board with nothing on it and nobody's slots in the way
const fresh = s => E(s => { LF.reset(s); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; LF.G.gate = 0; }, s);
const FREE = 'const G = LF.G, H = LF.H, free = () => { G.p.slots = G.p.slots.map(() => null); G.b.slots = G.b.slots.map(() => null); };';

await E(() => { LF.showScr('arena'); LF.reset(3, true); LF.manual(true); LF.bot(false); });
await page.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 60000 });
const a3 = await E(() => ({ on: LF.arena3d().on, err: LF.arena3d().err, fx: !!(window.LFArena3D && LFArena3D.fx) }));
check('the 3D arena is up, with its light layer', a3.on && !a3.err && a3.fx, a3);

// ---------- the laser: a ribbon of light, the floor lit under it ----------
await fresh(4242);
await E(new Function(`${FREE} free(); LF.battery('p', 120, H - 210); free(); LF.laser('p', 160, H - 180); free(); LF.step(4.6); LF.aim('p', 0, -1); LF.step(5.6); return G.lasers[0].st;`));
let f = await fx();
const st = await E(() => LF.G.lasers[0].st);
check('a firing laser is a beam of light in the scene, lighting the floor under it, flaring where it starts and ends', st === 'fire' && f.ribbons > 0 && f.spill > 0 && f.quads >= 2, { st, f });

// ---------- a battery: rings of electricity pulsing out to its reach ----------
await fresh(11);
f = await fx();
const f0 = f.flats;
await E(new Function(`${FREE} free(); LF.battery('p', 200, H - 200); LF.step(1.0);`));
f = await fx();
check('a battery pulses rings of electricity out on the floor, its hum lighting the floor under it (no drawn circle)', f.flats >= f0 + 2, { before: f0, f });

// ---------- water and acid: one lit liquid ----------
await fresh(77);
await E(new Function(`${FREE} free(); LF.bear('p', 110, H - 160); LF.send('p', 0.35, -1); LF.step(3.2);`));
f = await fx();
const puds = await E(() => LF.G.puds.length);
check('a water bear\'s trail is liquid in the scene, a blob for each puddle', puds > 0 && f.liquids >= puds, { puds, f });
await fresh(91);
await E(new Function(`${FREE} G.acids.push({ id: G.nid++, own: 'p', x: 200, y: H * 0.42, sx: 200, sy: H * 0.42, t: 1, fly: 0, zone: 7, r: 62, landed: true, crawl: true }); LF.step(0.3);`));
f = await fx();
check('a pool of acid is liquid too, its time left glowing round it', f.liquids >= 1 && f.flats >= 1, f);
// on screen: the pool glows green with the light layer, and without it the 2D drawing is back
const shotAt = async () => {
  const p = await E(() => LF.toScreen(200, LF.H * 0.42));
  const b = await page.screenshot({ clip: { x: p.x - 20, y: p.y - 20, width: 40, height: 40 } });
  return E(async b64 => { const im = new Image(); im.src = 'data:image/png;base64,' + b64; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height;
    const x = c.getContext('2d'); x.drawImage(im, 0, 0); const d = x.getImageData(0, 0, c.width, c.height).data; let r = 0, g = 0, bl = 0; for (let i = 0; i < d.length; i += 4) { r += d[i]; g += d[i + 1]; bl += d[i + 2]; } const n = d.length / 4; return [r / n, g / n, bl / n].map(Math.round); }, b.toString('base64'));
};
const lit = await shotAt();
await E(() => { LFArena3D.fx = false; }); await frames(3);
const off = await E(() => LF.arena3d().info.fx), drawn = await shotAt();
await E(() => { LFArena3D.fx = true; }); await frames(3);
check('...on screen the acid glows green (green well over red and blue)', lit[1] > lit[0] + 40 && lit[1] > lit[2] + 40, { rgb: lit });
check('with the light layer off nothing is drawn in it and the 2D drawing of the acid is back', off.liquids === 0 && off.flats === 0 && drawn[1] > drawn[0], { off, rgb: drawn });

// ---------- a crawler that ate a battery: charged acid, crackling and pulsing ----------
await fresh(5);
await E(new Function(`${FREE} free(); LF.crawl('p', 300, H - 150, null); LF.step(1.2);`));
f = await fx();
const plain = f.flats;
const cst = await E(() => { const c = LF.G.crawlers[0]; c.volt = { r: 70, dmg: 80, from: 'b' }; c.vt = LF.G.t; LF.step(0.4); return c.st; });
let most = 0, rib = 0;
for (let i = 0; i < 6; i++) { f = await fx(); most = Math.max(most, f.flats); rib = Math.max(rib, f.ribbons); }
check('a crawler that ate a battery pulses rings of electricity round it, arcs crackling over its body', most >= plain + 1 && rib > 0, { st: cst, plain, most, rib });

// ---------- lightning: a jagged ribbon of light ----------
await fresh(17);
await E(new Function(`${FREE} free(); LF.bear('b', 200, 200); LF.send('b', 0, 1); LF.step(3.5); LF.ionize(200, 300); LF.step(0.1); free(); LF.battery('p', 200, 330); LF.step(0.12);`));
const nb = await E(() => LF.G.bolts.length);
f = await fx();
check('a battery discharging through ionized water is lightning in the scene, the water crackling', nb > 0 && f.ribbons > 0 && f.liquids > 0, { bolts: nb, f });

// ---------- a salt star: a trail of frost and crystals of salt, not drawn marks ----------
await fresh(5);
await E(new Function(`${FREE} free(); LF.shoot('p', 140, H - 120, 0.25, -1); LF.step(0.2); LF.manual(false);`));
await page.waitForTimeout(250);
const s = await E(() => { LF.manual(true); const q = LF.G.fx.filter(o => o.kind === 'glint' || o.kind === 'frost'); return { n: q.length, gl: q.filter(o => o.gl).length, fx: LF.arena3d().info.fx }; });
check('a flying salt star trails frost (a ribbon of it) and crystals of salt in the scene', s.fx.ribbons > 0 && s.fx.quads >= 4, s);
check('...which the 2D canvas leaves out (every crystal and breath of frost drawn as light)', s.n > 0 && s.gl === s.n, s);

// ---------- a salt star forming: its crystals glitter in the air as light, as a thrown star's do, not drawn cubes ----------
await fresh(6);
await E(new Function(`${FREE} free(); LF.cast('p', 'spear', 200, H * 0.7); LF.step(0.35);`));
await frames(3);
const fm = await E(() => ({ k: LF.fxKinds(), forming: LF.G.shots.length === 1 && LF.G.shots[0].staged }));
check('a salt star forming: crystals of salt in the air, each in its own cold glow, and frost gathering where it will be, all light', fm.forming && fm.k[2] >= 15 && fm.k[8] >= 15 && fm.k[9] >= 3, fm);
await E(() => { LF.step(0.3); });
await frames(3);
const fm2 = await E(() => ({ k: LF.fxKinds(), staged: LF.G.shots[0] && LF.G.shots[0].staged }));
check('...and as they snap together, their cold light flaring where the star is', fm2.k[7] >= 1 || fm2.k[8] >= 1, fm2);

// ---------- a Silica Wall coming up: the floor swells and cracks, then breaks into slabs round its foot, dust and stone thrown up ----------
const wallAt = async t => { await E(t => { const w = LF.G.p.walls[0]; LF.step(Math.max(0, t - w.age)); }, t); await frames(3);
  return E(() => ({ k: LF.fxKinds(), fx: LF.G.fx.filter(q => q.kind === 'dust' || q.kind === 'clod').map(q => [q.kind, !!q.gl]), rings: LF.G.rings.filter(r => r.col === '#cdb894').length })); };
await fresh(7);
await E(new Function(`${FREE} free(); LF.cast('p', 'wall', 200, H * 0.62);`));
const W0 = await wallAt(0.3), W1 = await wallAt(0.75), W2 = await wallAt(3.6);
check('a wall rumbling under the floor: the floor over it cracking (a rift of light), dust jumping out of the seam, no stone yet', W0.k[27] === 1 && W0.k[12] >= 1 && !W0.k[13], W0);
check('...breaking through: the rift broken open round its foot, a cloud of dust rolling out and its stone thrown up, as light', W1.k[27] === 1 && W1.k[12] >= 8 && W1.k[13] >= 4, W1);
check('...the 2D canvas leaves the dust and stone out, and there is no drawn ring', W1.fx.length > 0 && W1.fx.every(([, gl]) => gl) && W1.rings === 0, W1);
check('...settled, the rift has faded away', !W2.k[27], W2);

// ---------- a rubber hand's socket and its cap: painted metal (turned steel, a ribbed hatch), not plain grey ----------
await fresh(8);
await E(new Function(`${FREE} free(); LF.cast('p', 'hand', 200, H * 0.7); LF.step(1.0);`));
await frames(3);
const ht = await E(() => { const n = new Set(); LFArena3D.room.dbg.scene.traverse(o => { if (o.isMesh && o.visible) for (const m of [].concat(o.material)) if (m.bumpMap && m.map && m.map.image && m.map.image.width === 256) n.add(m.map.image); }); return n.size; });
check('a rubber hand\'s socket and the cap it threw off are painted metal and concrete, with bumps that catch the light', ht >= 4, ht);

check('no page errors', errors.length === 0, errors.join(' | '));
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
