// Headless checks for the modular 3D arena (js/arena-kit.js, tools/arena3d/room.mjs, the asset pipeline in tools/arena-kit/):
//   1. the rules in Node: both themes pass; anything on the playfield, tall right behind your end, or hiding the board is refused;
//      the board length and camera match the game's; a host's arena goes to both players (and a broken one falls back); configs
//      survive JSON; asset metadata is checked against the phone's budgets
//   2. the import tools: every packed asset measures as its metadata says; a model the game can't read is refused with the reason
//   3. in a battle: the modular lab is everyone's and can't be turned off (no painted rooms); the lab is built from the home config (props,
//      decals, banners, the Meshy model), within its draw budget, the board and camera exactly as in another arena, and a battle played
//      the same way ends the same way in either arena; floors and lighting swap (the floor's picture re-made), a saved home arena comes
//      back after a reload, a bad config builds without its bad parts, and a ranked bot that outranks you brings its own arena
// Chrome headless shell, no windows. Usage: node tests/modular-arena.test.mjs [path/to/index.html]
import { createRequire } from 'module';
import { pathToFileURL, fileURLToPath } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';
import vm from 'vm';
import crypto from 'crypto';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const FILE = path.resolve(process.argv[2] || path.join(ROOT, 'index.html'));
const BASE = path.dirname(FILE);
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail).slice(0, 600)) : ''}`); };

// ---------- 1. the rules, in Node ----------
globalThis.window = globalThis;
for (const f of ['js/camera.js', 'js/arena-kit.js', 'js/arena-assets.js']) vm.runInThisContext(fs.readFileSync(path.join(BASE, f), 'utf8'), { filename: f });
const K = globalThis.LFArenaKit, A = globalThis.LFArenaAssets.assets;
// no arena of the game has props since 2026-12-23; the kit and its editor still take them
const PROPS = [{ asset: 'chem-drum', slot: 'corner-fl' }, { asset: 'beacon-pole', slot: 'corner-fr' }, { asset: 'gas-cylinders', slot: 'side-r1' }, { asset: 'beacon-pole', slot: 'side-r2' }, { asset: 'meshy-lab-kit', slot: 'side-l1' }];
{
  const v = Object.keys(K.THEMES).map(t => [t, K.validate(K.preset(t))]);
  check('every theme passes the checks with the packed assets', v.every(([, r]) => r.ok && !r.warnings.length), v.map(([t, r]) => [t, r.errors, r.warnings]));
  const c = K.WORLD.camera, H = window.LFCamera.fitLen(K.WORLD.W, c.phone[0], c.phone[1], { far: c.far, fill: c.fill, top: c.top, pad: c.pad, deg: c.deg, dist: c.dist }, K.WORLD.H_MIN, K.WORLD.H_MAX);
  check('the checks frame the reference phone as a battle does (board 827 units long)', Math.abs(H - 827.35) < 0.2, H);
  const err = cfg => K.validate(Object.assign({ theme: 'lab' }, cfg)).errors;
  check('a prop on the playfield is refused', /stands on the playfield/.test(err({ props: [{ asset: 'chem-drum', at: [200, 300], from: 'far' }] })), err({ props: [{ asset: 'chem-drum', at: [200, 300], from: 'far' }] }));
  check('...so is one touching it from outside', /stands on the playfield/.test(err({ props: [{ asset: 'chem-drum', at: [-10, 300], from: 'far' }] })));
  check('...and one taller than 40 just behind your end', /taller than 40/.test(err({ props: [{ asset: 'gas-cylinders', at: [200, 30], from: 'near' }] })));
  // (beside the board or beyond the far end, height leans away from the board on screen; the camera is high over your end, so only
  // something very tall right behind your end covers it, which the 40-unit cap keeps out long before: the camera check is the backstop)
  const tall = K.occludes(H => ({ x0: 150, x1: 250, y0: H + 4, y1: H + 12, z0: 0, z1: 1200 })), low = K.occludes(H => ({ x0: 150, x1: 250, y0: H + 4, y1: H + 12, z0: 0, z1: 40 }));
  const side = K.occludes(H => ({ x0: -120, x1: -20, y0: 100, y1: 300, z0: 0, z1: 400 }));
  check('the camera check sees what would hide part of the board (tall, just past your end), and passes what wouldn\'t', !!tall && !low && !side, { tall, low, side });
  check('the Paint Yard is bare: props put round an arena in the editor don\'t stand there', (() => { const L = Object.assign(K.preset('lab'), { props: PROPS }), c = K.validate(Object.assign({}, L, { deck: 'yard-concrete' })).config; return c.props.length === 5 && K.resolve(c).props.length === 0 && K.resolve(L).props.length === 5; })());
  const ok = K.validate({ theme: 'lab', props: [{ asset: 'beacon-pole', at: [-60, 300], from: 'far' }, { asset: 'chem-drum', slot: 'corner-fr' }] });
  check('props beside the playfield and on slots are fine', ok.ok, ok.errors);
  check('a prop where the DJ booth goes is allowed with a warning', K.validate({ theme: 'lab', props: [{ asset: 'chem-drum', at: [300, -60], from: 'far' }] }).warnings.some(w => /dj-booth/.test(w)));
  check('an unknown part or asset is reported, the rest kept', (() => { const r = K.validate({ theme: 'lab', floor: 'lava', props: [{ asset: 'nope', slot: 'corner-fl' }] }); return !r.ok && r.config.floor === 'lab-tile' && r.errors.length === 2; })());
  check('lighting can\'t be turned down past where the cards read', K.validate({ theme: 'lab', lighting: { preset: 'night-shift', k: 0.2 } }).config.lighting.k === 0.85 && K.resolve({ theme: 'night-shift', lighting: { k: 0.2 } }).lighting.key.k >= 1.4);
  check('floor decals stay faint enough to read the board through', K.validate({ theme: 'lab', decals: [{ decal: 'radiation', at: [100, 100], opacity: 1 }] }).config.decals[0].opacity === 0.85);
  const cfg = K.validate({ name: 'My lab', theme: 'night-shift', floor: 'lab-tile', lighting: { preset: 'lab-day', accent: '#ff00aa' }, props: [{ asset: 'meshy-lab-kit', slot: 'side-l1', id: 'kit' }] }).config;
  const back = K.validate(JSON.parse(JSON.stringify(cfg))).config;
  check('a config survives being saved as JSON and read back unchanged', JSON.stringify(back) === JSON.stringify(cfg), back);
  const m1 = K.forMatch({ role: 'guest', mine: K.preset('lab'), theirs: cfg }), m2 = K.forMatch({ role: 'host', mine: cfg, theirs: K.preset('lab') }), m3 = K.forMatch({ role: 'guest', mine: cfg, theirs: { floor: 'lava', props: 'x' } });
  check('online, both players are in the host\'s arena; whatever is broken in the host\'s is left out', m1.id === cfg.id && m2.id === cfg.id && m3.theme === 'lab' && m3.floor === 'lab-tile' && m3.props.length === 0, [m1.id, m2.id, m3.id]);
  // the arena on the wire (index.html sends it in the host's presence): short, and the guest gets the same arena back
  const strip = c => { c = JSON.parse(JSON.stringify(c)); for (const k of ['props', 'decals', 'banners']) c[k].forEach(p => delete p.id); return JSON.stringify(c); };
  const w0 = K.wire(K.preset('lab')), w1 = K.wire(cfg);
  check('a theme as it is travels as its name alone (and its id)', JSON.stringify(w0) === '{"id":"lab","name":"Classic Lab","theme":"lab"}' && strip(K.forMatch({ role: 'guest', theirs: w0 })) === strip(K.validate(K.preset('lab')).config), w0);
  check('a changed arena travels as its changes, and arrives the same', JSON.stringify(w1).length < 400 && !('decals' in w1) && strip(K.forMatch({ role: 'guest', theirs: w1 })) === strip(cfg), JSON.stringify(w1).length);
  const big = { theme: 'lab', decals: Array.from({ length: 18 }, (_, i) => ({ decal: 'splat-green', on: 'deck', at: [20 * i, -40], size: 61, rot: i + 1, opacity: 0.7 })), banners: [{ banner: 'neon-lab', slot: 'rail-fl' }, { banner: 'no-acid', slot: 'rail-fc' }] };
  const wb = K.wire(big, { max: 900 });
  check('an arena too big for a presence loses its last decals first (never its parts or banners)', JSON.stringify(wb).length <= 900 && wb.decals.length > 0 && wb.decals.length < 18 && wb.banners.length === 2, JSON.stringify(wb).length);
  check('the same arena always has the same key on the wire', K.wireKey(K.wire(cfg)) === K.wireKey(w1) && K.wireKey(w0) !== K.wireKey(w1) && /^[a-z0-9]{1,16}$/.test(K.wireKey(w1)));
  const odd = K.forMatch({ role: 'guest', theirs: Object.assign({}, w1, { props: w1.props.concat([{ asset: 'not-in-this-copy', slot: 'side-l1' }]) }) });
  check('a prop this copy of the game doesn\'t have is left out; the rest of the host\'s arena stays', odd.props.length === cfg.props.length && odd.floor === cfg.floor, odd.props.map(p => p.asset));
  const a = Object.assign({}, A['chem-drum']); delete a.glb;
  check('packed asset metadata passes its own checks', Object.values(A).every(x => { const y = Object.assign({}, x); delete y.glb; return K.validateAsset(y).ok; }));
  check('an asset over the phone\'s budgets is refused', !K.validateAsset(Object.assign({}, a, { stats: Object.assign({}, a.stats, { tris: 40000, textures: [[4096, 4096]] }) })).ok);
  check('an animation the model doesn\'t have is refused', /no animation/.test(K.validateAsset(Object.assign({}, a, { anim: { clip: 'Dance' } })).errors.join()));
}

// ---------- 2. the import tools ----------
{
  const { measure, floorPicture } = await import(pathToFileURL(path.join(ROOT, 'tools/arena-kit/import.mjs')).href), { pack } = await import(pathToFileURL(path.join(ROOT, 'tools/arena-kit/pack.mjs')).href);
  const { readGLB, stats } = await import(pathToFileURL(path.join(ROOT, 'tools/arena-kit/glb.mjs')).href);
  const dir = path.join(ROOT, 'arena-assets/props'), bad = [];
  for (const j of fs.readdirSync(dir).filter(f => f.endsWith('.json'))) {
    const meta = JSON.parse(fs.readFileSync(path.join(dir, j), 'utf8')), r = measure(path.join(dir, meta.file), meta);
    if (JSON.stringify(r.meta.stats) !== JSON.stringify(meta.stats)) bad.push(meta.id);
    if (!A[meta.id] || A[meta.id].glb !== fs.readFileSync(path.join(dir, meta.file)).toString('base64')) bad.push(meta.id + ' (not packed as is)');
  }
  check('every asset measures as its metadata says, and is packed as it is in arena-assets/', !bad.length, bad);
  const kit = stats(...Object.values(readGLB(fs.readFileSync(path.join(dir, 'meshy-lab-kit.glb')))));
  check('the Meshy model came in within budget: under 6000 triangles, 512 textures, one material', kit.tris <= 6000 && kit.textures.every(t => Math.max(...t) <= 512) && kit.materials === 1, kit);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'arena-'));
  const g = readGLB(fs.readFileSync(path.join(dir, 'chem-drum.glb')));
  const json = Object.assign({}, g.json, { extensionsUsed: ['KHR_draco_mesh_compression'], extensionsRequired: ['KHR_draco_mesh_compression'] });
  const jb = Buffer.from(JSON.stringify(json).padEnd(Math.ceil(JSON.stringify(json).length / 4) * 4, ' ')), bb = Buffer.from(g.bin);
  const head = Buffer.alloc(12), c0 = Buffer.alloc(8), c1 = Buffer.alloc(8);
  head.writeUInt32LE(0x46546c67, 0); head.writeUInt32LE(2, 4); head.writeUInt32LE(12 + 8 + jb.length + 8 + bb.length, 8);
  c0.writeUInt32LE(jb.length, 0); c0.writeUInt32LE(0x4e4f534a, 4); c1.writeUInt32LE(bb.length, 0); c1.writeUInt32LE(0x004e4942, 4);
  fs.writeFileSync(path.join(tmp, 'draco.glb'), Buffer.concat([head, c0, jb, c1, bb]));
  fs.writeFileSync(path.join(tmp, 'model.gltf'), JSON.stringify(g.json));
  fs.writeFileSync(path.join(tmp, 'model.fbx'), 'Kaydara FBX Binary');
  const why = f => { try { measure(path.join(tmp, f), { id: 'x', fit: { axis: 'height', size: 40 } }); return 'imported'; } catch (e) { return e.message; } };
  check('a Draco-compressed model is refused, saying how to export it', /Draco/.test(why('draco.glb')), why('draco.glb'));
  check('a .gltf is refused, asking for a single .glb', /single binary \.glb/.test(why('model.gltf')), why('model.gltf'));
  check('an .fbx is refused, naming what the arena takes', /\.glb models/.test(why('model.fbx')), why('model.fbx'));
  const tall = measure(path.join(dir, 'gas-cylinders.glb'), { id: 'x', fit: { axis: 'height', size: 120 } }).meta.stats.size;
  check('a model is scaled to its fit (height 120 → 120 units tall)', Math.abs(tall[1] - 120) < 0.01, tall);
  const turned = measure(path.join(dir, 'gas-cylinders.glb'), { id: 'x', fit: { axis: 'height', size: 60 }, rotate: [0, 90, 0] }).meta.stats.size, flat = A['gas-cylinders'].stats.size;
  check('...and turned before it is measured (rotate 90° about up swaps width and depth)', Math.abs(turned[0] - flat[2]) < 0.05 && Math.abs(turned[2] - flat[0]) < 0.05, [turned, flat]);
  // a painted floor: a picture of the whole playfield, fitted to 1:2 and shrunk to what a battle shows
  const sharp = createRequire(path.join(process.env.LF_NODE_MODULES || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules'), 'x.js'))('sharp');
  const art = async (w, h) => { const f = path.join(tmp, `art-${w}x${h}.png`); await sharp({ create: { width: w, height: h, channels: 3, background: '#6090b0' } }).png().toFile(f); return f; };
  const floor = async (w, h) => { const p = await floorPicture(await art(w, h)), f = path.join(tmp, 'f.webp'); fs.writeFileSync(f, p.bytes); return { p, m: measure(f, { id: 'a-floor', kind: 'floor', name: 'A floor', col: p.col, thumb: p.thumb }) }; };
  const big = await floor(2048, 4096), wide = await floor(1024, 1536);
  check('a floor picture is shrunk to 1024x2048, with its colour and a small picture for the inventory', JSON.stringify(big.m.meta.stats.textures) === '[[1024,2048]]' && /^#[56][0-9a-f]9[0-9a-f][ab][0-9a-f]$/.test(big.p.col) && big.p.thumb.length < 8000 && !big.p.warnings.length, [big.m.meta.stats, big.p.col]);
  check('...one that is too wide is cut evenly at the sides, saying so', JSON.stringify(wide.m.meta.stats.textures) === '[[768,1536]]' && /wider.*10% cut off each side/.test(wide.p.warnings.join()), [wide.m.meta.stats.textures, wide.p.warnings]);
  const sq = await floor(1024, 1024).then(() => 'imported', e => e.message);
  check('...and a square one is refused, saying what shape a floor is', /twice|2 times as long/.test(sq), sq);
  const page = fs.readFileSync(path.join(BASE, 'index.html'), 'utf8'), list = fs.readFileSync(path.join(BASE, 'js/arena-floors.js'), 'utf8'), P = pack();
  const ids = [...list.split('addGrounds')[0].matchAll(/"id":"([a-z0-9-]+)"/g)].map(m => m[1]);
  check('the painted floors in the game are the ones in arena-assets/floors, each with its picture, and the page asks for this list', !P.errors.length && ids.join() === Object.keys(P.floors).join() && ids.every(id => fs.existsSync(path.join(BASE, 'js/arena-floors', id + '.js')))
    && page.includes(`js/arena-floors.js?v=${crypto.createHash('sha256').update(list).digest('hex').slice(0, 10)}"`), ids);
  vm.runInThisContext(list, { filename: 'js/arena-floors.js' });
  check('every floor there is is a picture, each theme\'s among them: Lab Tile to start with', Object.values(K.CATALOG.floors).every(f => f.layout && f.thumb) && Object.values(K.THEMES).every(t => ids.includes(t.floor)) && K.THEMES.lab.floor === 'lab-tile' && K.THEMES.lab.markings === 'lab-hazard', Object.keys(K.CATALOG.floors));
  check('a lab saved with a floor that has been taken away is on its theme\'s floor', K.validate({ theme: 'lab', floor: 'marble', markings: 'neon-lines' }).config.floor === 'lab-tile');
  fs.rmSync(tmp, { recursive: true, force: true });
}

// ---------- 3. in a battle ----------
const { chromium } = require(process.env.PLAYWRIGHT_CORE || '/Users/joshuaneely/Desktop/umigo-2.0/node_modules/playwright-core');
const EXE = path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const ALL = { spear: 1, wall: 1, crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1, bear: 1, battery: 1 };
const seed = own => { if (!localStorage.getItem('badchem-alpha2')) localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', sv: 2,
  ob: { v: 7, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: {}, copies: {}, lvl: {}, own, bp: own }, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000 } })); };
async function open(query = '', context = null) {
  context = context || await browser.newContext({ viewport: { width: 440, height: 956 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::|GPU stall/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(seed, ALL);
  await page.goto(pathToFileURL(FILE).href + query);
  await page.waitForFunction(() => window.LF && window.LF.G);
  return { context, page, errors, E: (fn, arg) => page.evaluate(fn, arg) };
}
async function practice(page, E, modular) {
  await E(() => { LF.showScr('arena'); LF.reset(3, true); LF.manual(true); LF.bot(false); });
  await page.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 60000 });
  if (modular) await page.waitForFunction(() => LF.arenaKit().built || LF.arenaKit().err, null, { timeout: 60000 });
}
// the same battle, played the same way: what's left of it afterwards (everything the rules keep, none of the look)
const BATTLE = () => {
  LF.reset(4242); LF.manual(true); LF.bot(false);
  const H = LF.H, G = LF.G, free = () => { G.p.slots = G.p.slots.map(() => null); G.b.slots = G.b.slots.map(() => null); };
  free(); LF.battery('p', 150, H - 150); LF.battery('b', 260, 150); free(); LF.laser('p', 172, H - 172); LF.laser('b', 240, 175); free();
  LF.mirror('p', 280, H - 230); LF.mirror('b', 120, 230); free(); LF.bear('p', 90, H - 120); LF.bear('b', 320, 130); free();
  LF.hand('p', 300, H - 120); LF.hand('b', 90, 140); free(); LF.crawl('p', 200, H - 100, null); free(); LF.ball('p', 330, H - 60, 0, -1);
  for (let i = 0; i < 12; i++) LF.step(0.5);
  const seen = new Set(), skip = new Set(['fx', 'rings', 'texts', 'inks', 'shake', 'log', 'aux', 'myAu', 'seed']);   // (seed: each thing's own random wobble, for its look)
  const keep = (v, d) => {
    if (typeof v === 'number') return Math.round(v * 1e4) / 1e4;
    if (v == null || typeof v !== 'object') return typeof v === 'function' ? undefined : v;
    if (seen.has(v) || d > 5) return '…'; seen.add(v);
    if (Array.isArray(v)) return v.map(x => keep(x, d + 1));
    const o = {}; for (const k of Object.keys(v).sort()) { if (skip.has(k) || k.startsWith('_') || /^(mesh|obj|el|cv|img|pic|tex|anim|pose|draw)/.test(k)) continue; const x = keep(v[k], d + 1); if (x !== undefined) o[k] = x; }
    return o;
  };
  return { H, cam: [LF.cam.mode, LF.cam.deg, LF.cam.F, LF.cam.cx, LF.cam.cy], state: JSON.stringify(keep(G, 0)) };
};
let other;
{
  const { context, page, errors, E } = await open('?a3');
  await practice(page, E, true);
  const d = await E(() => ({ kit: LF.arenaKit(), on: LF.arena3d().on, chosen: LFArenaKit.chosen() }));
  check('the modular lab is everyone\'s: the classic lab, built with nothing saved', d.on && d.kit.built && d.kit.on && !d.kit.err && d.kit.id === 'lab', d.kit);
  check('...though it isn\'t one they made', d.chosen === false);
  check('no painted rooms are left in the game', await E(() => typeof ARENAPIC === 'undefined' && typeof CLUBPIC === 'undefined' && !window.LFClub && !document.querySelector('script[src*="club.js"]')));
  await context.close();
}
// a hard hit shakes the whole screen as one piece: the floor never slides from under what stands round it, the screen's edges never
// show, and touches and the board's length go by the screen at rest
const STILL = 'translate3d(0px, 0px, 0px)';   // at rest the screen keeps a transform that does nothing (index.html, shakeScreen; tests/smooth.test.mjs)
async function shaken(page, E, room) {
  const r = await E(() => {
    LF.reset(4242); LF.manual(true); LF.bot(false); LF.step(5);
    const app = document.getElementById('app'), cv0 = document.getElementById('cv0'), cv = document.getElementById('cv'), g = cv0.getContext('2d'), w = cv0.width, h = cv0.height, rnd = Math.random;
    const floor = () => { const d = g.getImageData(0, Math.round(h * 0.2), w, Math.round(h * 0.6)).data; let n = 5381; for (let i = 0; i < d.length; i += 4) n = (n * 33 + d[i] * 65536 + d[i + 1] * 256 + d[i + 2]) >>> 0; return n; };
    const touch = () => { const ev = (t, x, y) => cv.dispatchEvent(new PointerEvent(t, { clientX: x, clientY: y, pointerId: 7, bubbles: true, cancelable: true, isPrimary: true })); ev('pointerdown', 150, 640); const p = LF.drawing && LF.drawing.pts[0]; ev('pointercancel', 150, 640); return p && [p.x, p.y]; };
    const out = { moved: 0, same: true, bare: 0, off: 0 };
    LF.G.shake = 0; LF.step(0); out.rest = app.style.transform; const f0 = floor(), t0 = touch();
    for (const v of [0, 0.9999, 0.25, 0.8, 0.5]) {
      Math.random = () => v; LF.G.shake = 7; LF.step(0);
      const b = app.getBoundingClientRect(); out.moved = Math.max(out.moved, Math.abs((b.left + b.right) / 2 - innerWidth / 2));
      out.bare = Math.max(out.bare, b.left, b.top, innerWidth - b.right, innerHeight - b.bottom);
      const t = touch(); Math.random = rnd;
      if (floor() !== f0) out.same = false;
      out.off = Math.max(out.off, t && t0 ? Math.hypot(t[0] - t0[0], t[1] - t0[1]) : 99);
    }
    out.H = LF.H; return out;
  });
  const size = page.viewportSize(); await page.setViewportSize({ width: size.width - 20, height: size.height }); await page.waitForTimeout(300); await page.setViewportSize(size); await page.waitForTimeout(300);
  const after = await E(() => { const H = LF.H; LF.G.shake = 0; LF.step(0); return { H, rest: document.getElementById('app').style.transform }; });
  check(`${room}: a hard hit shakes the whole screen, its floor never moving on its own`, r.moved > 5 && r.same && r.rest === STILL && after.rest === STILL, r);
  check(`${room}: ...no edge of the screen is ever bare`, r.bare < 0.1, r.bare);
  check(`${room}: ...and a touch or a resize in the middle of it lands as if it were still`, r.off < 0.1 && Math.abs(after.H - r.H) < 0.01, [r.off, r.H, after.H]);
}
{
  const { context, page, errors, E } = await open('?a3&arena=painted');   // (the old switch to the painted rooms does nothing now)
  await practice(page, E, true);
  const r = await E(() => ({ kit: LF.arenaKit(), on: LF.arena3d().on }));
  check('?arena=painted no longer turns the arena off: the modular lab all the same', r.on && r.kit.built && r.kit.on && r.kit.id === 'lab', r.kit);
  const t = await E(() => LF.arenaSet(LFArenaKit.preset('night-shift')).then(k => ({ built: k.built, on: k.on, id: k.id })));
  check('(another arena, the Disco, built for the test battle)', t.built && t.on && t.id === 'night-shift', t);
  other = await E(BATTLE);
  check('(the Disco runs the test battle)', other.state.length > 1000 && !errors.length, errors);
  await shaken(page, E, 'disco');
  await context.close();
}
{
  const { context, page, errors, E } = await open('?a3&arena=modular');
  await practice(page, E, true);
  const r = await E(() => { LF.step(0.3); const k = LF.arenaKit(), i = LFArena3D.room.info(); return { k: { built: k.built, on: k.on, err: k.err, id: k.id, floor: k.floor }, info: i, budget: LFArenaKit.BUDGET.calls, H: LF.H }; });
  check('with the modular arena on, a practice battle is in the lab built from the home arena', r.k.built && r.k.on && !r.k.err && r.k.id === 'lab', r.k);
  check('...with nothing standing or hanging round it, no decals on the painted floor, and nothing failed', !r.info.made.length && r.info.stats.props === 0 && r.info.stats.decals === 0 && r.info.stats.banners === 0 && !r.info.errors.length, r.info);
  const end = await E(async () => {   // the floor round it goes on, and over into the sky's own colour: in My Lab's view, along a line away from the far end
    const R = LFArena3D.room.dbg.ROOM, d = R.live.children.filter(c => c.geometry), b = [1e9, -1e9]; for (const m of d) { m.geometry.computeBoundingBox(); b[0] = Math.min(b[0], m.geometry.boundingBox.min.z); b[1] = Math.max(b[1], m.geometry.boundingBox.max.z); }
    return { n: d.length, over: [-b[0], b[1] - R.H], fade: LFArenaKit.WORLD.fade, reach: LFArenaKit.WORLD.reach };
  });
  check('...the floor round it going on past where it has faded out, at both ends', end.n >= 1 && end.over.every(v => v >= end.fade[1]) && end.reach >= end.fade[1], end);
  check('...within its draw budget on a phone', r.info.stats.calls <= r.budget, r.info.stats);
  check('...its playfield floor drawn once into the floor\'s picture (no per-frame upload)', Array.isArray(r.k.floor) && r.k.floor[0] > 400, r.k.floor);
  // what a frame costs: the lamps' pools and the room's own shadows are drawn once, not every frame
  const cost = await E(() => {
    const d = LFArena3D.room.dbg, ROOM = d.ROOM, pool = ROOM.live.getObjectByName('pools'), fm = ROOM.bake.getObjectByName('floor').material, sh = { uniforms: {}, vertexShader: 'void main() {', fragmentShader: 'void main() { #include <tonemapping_fragment>' };
    fm.onBeforeCompile(sh);   // (the floor's own material looks the same picture up)
    const field = !!(sh.uniforms.uLfPool && pool && sh.uniforms.uLfPool.value === pool.material.uniforms.uL.value);
    const u = pool && pool.material.uniforms, p = pool && pool.geometry.attributes.position.array, H = ROOM.H;
    let covers = false;   // does the live frame of pools reach over the playfield anywhere (its rectangles' corners, board x/y)?
    if (p) for (let k = 0; k < p.length; k += 12) { const xs = [p[k], p[k + 3]], ys = [p[k + 2], p[k + 8]]; if (Math.min(...xs) < 399 && Math.max(...xs) > 1 && Math.min(...ys) < H - 1 && Math.max(...ys) > 1) covers = true; }
    return { pool: !!pool, field, looked: !!(u && u.uL && u.uL.value && !u.uP), covers, shadows: LFArena3D.room.info().shadows };
  });
  check('...the lamps\' pools worked out once into a picture: on the playfield in the floor\'s picture, round it a frame that leaves the playfield out', cost.pool && cost.field && cost.looked && !cost.covers, cost);
  check('...the room\'s parts cast their shadows once into a map of their own, none into the light\'s shadow map each frame', cost.shadows.baked >= 4 && cost.shadows.live === 0 && cost.shadows.map, cost.shadows);
  const still = await E(() => {    // the battle's camera stands still: the room's still parts drawn once into a picture, that picture each frame after
    const f = document.getElementById('cv0'), W = f.width, Hp = f.height, shot = () => LF.pixels(0, 0, W, Hp);
    const off = (a, b) => { let n = 0; for (let i = 0; i < a.length; i += 4) if (Math.abs(a[i] - b[i]) + Math.abs(a[i + 1] - b[i + 1]) + Math.abs(a[i + 2] - b[i + 2]) > 48) n++; return n / (a.length / 4); };
    LFArena3D.still = false; const live = shot(), live2 = shot(), parts = LFArena3D.room.info().still.live;
    LFArena3D.still = true; shot(); const pic = shot(), i0 = LFArena3D.room.info().still;
    for (let k = 0; k < 5; k++) shot();
    const i1 = LFArena3D.room.info().still;
    return { on: i0.on, parts, left: i0.live, made: i1.drawn - i0.drawn, diff: off(live, pic), noise: off(live, live2) };
  });
  check('...the room\'s still parts drawn once into a picture while the camera stands still, not again frame after frame', still.on && still.left < still.parts && still.made === 0, still);
  check('...and the room from that picture looks as it does drawn live', still.diff <= still.noise + 0.002, still);
  const shade = await E(() => {    // the room's shadow on the playfield's edge by the window's side is in the floor's picture
    const lamp = LFArena3D.room.dbg.LIT.lamp.value, H = LF.H, k = 1;
    const look = () => { const c = LFArena3D.room.bake({ W: 400, H, k, lamp: [lamp.x, lamp.z, lamp.y] }), g = c.getContext('2d');
      const lum = (x0, x1) => { let s = 0, n = 0; for (let y = Math.round(H * 0.2); y < H * 0.8; y += 7) { const d = g.getImageData(x0, y, x1 - x0, 1).data; for (let i = 0; i < d.length; i += 4) { s += d[i] + d[i + 1] + d[i + 2]; n++; } } return s / n; };
      return { edge: lum(3, 9), mid: lum(150, 250) }; };
    const on = look(); LFArena3D.shadows = false; const off = look(); LFArena3D.shadows = true; look();
    return { on, off };
  });
  check('...and the room\'s shadow is in the floor\'s picture: the playfield\'s edge under the window darker with shadows on, its middle the same', shade.on.edge < shade.off.edge * 0.975 && Math.abs(shade.on.mid - shade.off.mid) < 3, shade);
  const mine = await E(BATTLE);
  check('the board and the camera are exactly as in the Disco', mine.H === other.H && JSON.stringify(mine.cam) === JSON.stringify(other.cam), [mine.H, other.H, mine.cam, other.cam]);
  check('a battle played the same way ends exactly the same way in either arena', mine.state === other.state, mine.state === other.state ? '' : 'state differs');
  await shaken(page, E, 'modular lab');
  const before = await E(() => LF.arenaKit().floorKey);
  const s = await E(P => LF.arenaSet(Object.assign(LFArenaKit.preset('night-shift'), { floor: 'concrete-pad', props: P })).then(k => { LF.step(0.2); return { k: { built: k.built, id: k.id, err: k.err, floorKey: k.floorKey }, light: LFArena3D.room.info().light, H: LF.H, stats: LFArena3D.room.info().stats }; }), PROPS);
  check('another floor and lighting swap in, the floor\'s picture made again, the board unchanged', s.k.built && !s.k.err && s.k.id === 'night-shift' && s.k.floorKey !== before && /concrete-pad/.test(s.k.floorKey) && s.H === other.H, s);
  check('...the night lighting set (dimmer key light, no window patches)', s.light.sun < 2 && s.light.sunK === 0, s.light);
  check('...and its animated beacons turning, the dance floor glowing with them', s.stats.animated === 3, s.stats);
  const mv = await E(() => { LF.step(0.1); const sh = LFArena3D.room.info().shadows; let moving = 0; LFArena3D.room.dbg.ROOM.live.traverse(o => { if (o.userData.moves) moving++; }); return { sh, moving }; });
  check('...props that move keep casting their shadows live, the rest of the room once', mv.moving === 3 && mv.sh.live > 0 && mv.sh.baked > 0, mv);
  // the ground round the arena as pictures: the yard's concrete, laid over and over, and one big picture on top, lined up with the arena
  const gr = await E(async () => {
    const D = LFArenaKit.CATALOG.decks['yard-concrete'], A = LFArenaKit.AROUND, cfg = Object.assign(LFArenaKit.preset('graffiti'), { deck: 'yard-concrete' }), seen = (x, y) => { const q = LF.cam.project(x, y), f = document.getElementById('cv0'), k = f.width / f.clientWidth; return [...LF.pixels(Math.round(q.x * k) - 1, Math.round(q.y * k) - 1, 3, 3)].slice(0, 3); };
    const own = D.around; await LF.arenaSet(cfg); LF.step(0.1); const mine = LFArena3D.room.info().around;   // the yard's own picture round the arena, then without it
    delete D.around; await LF.arenaSet(Object.assign({}, cfg, { name: 'bare' })); LF.step(0.1); const a = LFArena3D.room.info(), plain = seen(200, -40);
    const c = document.createElement('canvas'); c.width = A.w / 2; c.height = A.h / 2; const g = c.getContext('2d'), u = c.width / (400 + 2 * A.side);   // see-through, but for a green box in the middle past the far end and a blue one past yours
    g.fillStyle = '#00d040'; g.fillRect((A.side + 150) * u, (A.far - 60) * u, 100 * u, 40 * u); g.fillStyle = '#1040ff'; g.fillRect((A.side + 150) * u, (A.far + A.board + 20) * u, 100 * u, 40 * u);
    D.around = { id: 'test-around', img: c.toDataURL() }; await LF.arenaSet(Object.assign({}, cfg, { name: 'test' })); LF.step(0.1);
    const b = LFArena3D.room.info(), H = LF.H, r = { ground: a.ground, none: a.around, around: b.around, calls: b.stats.calls - a.stats.calls, plain, far: seen(200, -40), near: seen(200, H + 40), beside: seen(120, -40), foot: seen(120, H + 14) };
    D.around = own; r.mine = mine; return r;
  });
  check('the yard\'s ground is a picture, plain grey concrete (the lights along the pipes\' foot reach it a little)', gr.ground && gr.ground[0] === gr.ground[1] && !gr.none && Math.max(...gr.plain) - Math.min(...gr.plain) < 32 && gr.plain[0] > 25 && gr.plain[0] < 110, gr);
  check('the yard has its own picture round the arena, in the template\'s shape', gr.mine && gr.mine[0] === 1024 && gr.mine[1] === 2048, gr.mine);
  check('one big picture can be laid round the arena on top: one draw, past both ends where it was drawn, the concrete where it is see-through', gr.around && gr.calls === 1 && gr.far[1] > gr.far[0] + 60 && gr.near[2] > gr.near[0] + 60 && gr.beside.every((v, i) => Math.abs(v - gr.plain[i]) < 30), gr);
  check('the arena throws a soft shadow on the ground it stands on', gr.foot.reduce((a, b) => a + b) < gr.beside.reduce((a, b) => a + b) * 0.85 && gr.foot.every(v => v > 0), [gr.foot, gr.beside]);
  // once the start wall has sunk: its tape on the middle line, or with the disco lines the line of light (no yellow there), whatever the lights
  const midline = (m, l) => E(([m, l]) => LF.arenaSet(Object.assign(LFArenaKit.preset('lab'), { floor: 'concrete-pad', markings: m, lights: l })).then(() => {
    LF.G.gate = 0; LF.G.gdown = 5; LF.step(0.1); let yel = 0, neon = 0;
    const f = document.getElementById('cv0'), k = f.width / f.clientWidth, n = 60;
    for (let i = 0; i < n; i++) { const q = LF.cam.project(60 + i * 2, LF.H / 2), d = LF.pixels(Math.round(q.x * k) - 1, Math.round(q.y * k) - 1, 2, 2); if (d[0] > 170 && d[1] > 130 && d[2] < 110) yel++; if (d[2] > 170 && d[2] > d[1] + 25) neon++; }
    return { built: LF.arenaKit().built, yel, neon };
  }), [m, l]);
  const my = await midline('lab-hazard', 'disco'), md = await midline('disco-lines', 'yellow');
  check('the start wall\'s tape stays on the middle line; with the disco lines the line of light is there instead (the lights have no say in it)', my.built && md.built && my.yel > 10 && my.neon === 0 && md.yel === 0 && md.neon > 25, [my, md]);
  const bad = await E(() => LF.arenaSet({ theme: 'lab', props: [{ asset: 'chem-drum', at: [200, 300], from: 'far' }, { asset: 'gas-cylinders', slot: 'side-l1' }] }).then(k => ({ built: k.built, err: k.err, props: LFArena3D.room.info().stats.props })));
  check('a config with a prop on the playfield builds without it, saying why', bad.built && /stands on the playfield/.test(bad.err) && bad.props === 1, bad);
  // the same arena, saved as this device's home: back after a reload
  await E(() => { LFArenaKit.setHome(Object.assign(LFArenaKit.preset('night-shift'), { name: 'Josh lab', id: 'josh-lab', lighting: { preset: 'lab-day' } })); });
  await page.reload(); await page.waitForFunction(() => window.LF && window.LF.G);
  await practice(page, E, true);
  const h = await E(() => ({ id: LF.arenaKit().id, preset: LF.arenaKit().cfg.lighting.preset, built: LF.arenaKit().built }));
  check('a saved home arena comes back after a reload', h.built && h.id === 'josh-lab' && h.preset === 'lab-day', h);
  // a ranked bot that outranks you: in its own arena from the kit, built while the versus screen is up (one you outrank is fought in
  // your own arena: tests/arena-online.test.mjs)
  await E(() => LF.goHome()); await page.waitForTimeout(300);
  const foe = await E(() => { const o = Object.assign(LFMatchmaking.makeOpponent(LFProgress.findRequest()), { rp: LFProgress.pro.rp + 50 }); window.__foe = o; LF.arenaFor(o); return { name: o.name, k: LF.botArena(o).k, again: LF.botArena(o).k === LF.botArena(Object.assign({}, o)).k }; });
  check('a bot\'s arena is one of the kit\'s themes, the same every time for the same bot', /^bot-(night-shift|lab)$/.test(foe.k) && foe.again, foe);
  await page.waitForFunction(k => LF.arenaKit().away === k && LF.arenaKit().built && !LF.arenaKit().busy, foe.k, { timeout: 15000 }).catch(() => null);
  const pre = await E(() => ({ away: LF.arenaKit().away, at: LF.arenaKit().at, id: LF.arenaKit().id, scr: LF.scr }));
  check('...built as the opponent is found, before the match starts', pre.away === foe.k && pre.at === 'away' && pre.id === foe.k.slice(4), pre);
  await E(() => LF.prog.startRanked(window.__foe)); await page.waitForTimeout(200);
  const ins = await E(() => { LF.step(0.2); return { room: LF.room, on: LF.arenaKit().on, at: LF.arenaKit().at, id: LF.arenaKit().id, shown: LFArena3D.room.on, busy: LF.arenaKit().busy, err: LF.arenaKit().err }; });
  check('ranked against a bot that outranks you: in its arena, built and shown from the first frame', ins.room === 'away' && ins.on && ins.shown && ins.at === 'away' && ins.id === foe.k.slice(4) && !ins.busy && !ins.err, ins);
  await E(() => LF.goHome()); await page.waitForTimeout(300);
  await page.waitForFunction(() => LF.room === 'home' && LF.arenaKit().at === 'home' && LF.arenaKit().built && !LF.arenaKit().busy, null, { timeout: 15000 }).catch(() => null);
  const back = await E(() => ({ room: LF.room, at: LF.arenaKit().at, id: LF.arenaKit().id }));
  check('...and your own arena is built again as soon as you leave the battle', back.room === 'home' && back.at === 'home' && back.id === 'josh-lab', back);
  await E(() => LF.prog.practice()); await page.waitForTimeout(200);
  const pr = await E(() => { LF.step(0.2); return { room: LF.room, on: LF.arenaKit().on, id: LF.arenaKit().id, busy: LF.arenaKit().busy }; });
  check('...so practice opens in it at once', pr.room === 'home' && pr.on && pr.id === 'josh-lab' && !pr.busy, pr);
  check('no errors on the page', !errors.length, errors);
  await context.close();
}
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
