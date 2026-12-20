// Headless checks that nothing hits softer for being hurt (the owner, 2026-12-20: a star that broke through a weak wall did less damage to what it hit next). Every card that does damage
// is run twice, whole and with 1 health left, and must do the same; a star's health only decides how much it can break through. Chrome headless shell, no windows.
// Usage: node tests/worn-damage.test.mjs [path/to/index.html]   (ONLY=1,3 runs just those sections)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import { levelOne } from './level-one.mjs';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || '/Users/joshuaneely/Desktop/umigo-2.0/node_modules/playwright-core');
const EXE = path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.resolve(process.argv[2] || new URL('../index.html', import.meta.url).pathname);
const SHOTS = process.argv[3] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0, fail = 0;
const ONLY = (process.env.ONLY || '').split(',').filter(Boolean).map(Number), want = n => !ONLY.length || ONLY.includes(n);
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const browser = await chromium.launch({ executablePath: process.env.CHROME_SHELL || EXE, headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
const sleep = ms => new Promise(r => setTimeout(r, ms));

const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog', 'well', 'puffs'];
const all = v => Object.fromEntries(KS.map(k => [k, v]));
const OWNED = () => ({ v: 9, clr: 1, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false,
  mats: { Na: 20, Cl: 20, Si: 6, O: 12, H: 20, F: 4, C: 20, Ag: 4, Li: 4 }, copies: all(0), lvl: all(1), own: all(1), bp: all(1) });
async function open(ob, { viewport = { width: 390, height: 844 }, query = '', muted = true } = {}) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 2, isMobile: viewport.width < 700, hasTouch: true });
  await context.addInitScript(levelOne);
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());   // offline: no web fonts, no PeerJS
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  if (ob !== undefined) await page.addInitScript(([s, muted]) => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); if (s) localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted, name: '', ob: s, sv: 2, pro: s.step === 'done' ? { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000, claimed: { lab1: 1 } } : undefined })); else localStorage.removeItem('labfighters'); } }, [ob, muted]);
  await page.goto(pathToFileURL(FILE).href + query);
  await page.waitForFunction(() => window.LF && window.LF.G);
  await sleep(250);
  const cdp = await context.newCDPSession(page);
  return { context, page, cdp, errors };
}
const E = (page, fn, arg) => page.evaluate(fn, arg);

const t = await open(OWNED());
await E(t.page, () => {
  window.free = () => { for (const s of ['p', 'b']) LF.G[s].slots = LF.G[s].slots.map(() => null); };
  window.again = () => { LF.reset(3); LF.manual(true); LF.bot(false); const G = LF.G; G.bot.sk = null; G.wait = 0; G.phase = 'play'; G.gate = 0; for (const f of [G.p, G.b]) f.hp = f.max = 5000; return G; };
  window.put = (s, k, x, y) => { free(); if (k === 'wall') LF.castWall(s, 'wall', x, y); else LF.cast(s, k, x, y); free(); const o = k === 'wall' ? LF.G[s].walls[0] : LF.targets().filter(q => q.k === k && q.o.own === s).map(q => q.o)[0]; return o; };
  // run f with the thing whole, then with next to no health left: [whole, worn]
  window.both = f => [f(false), f(true)];
});
const same = ([a, b]) => a > 0 && Math.abs(a - b) < 0.51;

// ---------- 1. a star: at a player, and into everything it can meet ----------
if (want(1)) {
  const r = await E(t.page, () => {
    const H = LF.H, o = {};
    const star = (G, worn, s = 'p', x = 110, y = 0.62) => { free(); LF.shoot(s, x, H * (s === 'p' ? y : 1 - y)); const d = G.shots[G.shots.length - 1]; if (d.hp == null) d.hp = d.dmg; if (worn) d.hp = 1; free(); return d; };
    o.player = both(w => { const G = again(), h = G.b.hp; star(G, w); LF.step(4); return h - G.b.hp; });
    o.robot = both(w => { const G = again(), h = G.b.hp; star(G, w, 'p', 200); LF.step(4); return h - G.b.hp; });
    o.theirs = both(w => { const G = again(), h = G.p.hp; star(G, w, 'b'); LF.step(4); return h - G.p.hp; });
    for (const k of ['wall', 'crawler', 'bear', 'frog', 'fungus', 'puffs', 'battery', 'mirror', 'well', 'spear'])
      o[k] = both(w => { const G = again(), q = put('b', k, 110, H * 0.4); if (k === 'well') LF.CARDS.well.use = 0; q.hp = q.max = 1000; LF.step(0.02); const d = star(G, w, 'p', k === 'well' ? q.x : 110, 0.56); let n = 0; while (G.shots.includes(d) && n++ < 200) LF.step(1 / 60); return +(1000 - q.hp).toFixed(1); });
    o.flying = both(w => { const G = again(), d = star(G, w), q = star(G, false, 'b'); q.hp = q.max = 1000; LF.step(3); return +(1000 - q.hp).toFixed(1); });
    o.waiting = both(w => { const G = again(), q = put('b', 'spear', 110, H * 0.4); if (q.hp == null) q.hp = q.dmg; if (w) q.hp = 1; const d = star(G, false); d.hp = 1000; LF.step(2); const c = G.log.find(e => e.type === 'clash'); return c ? c.back : -1; });
    o.dmg = star(again(), false).dmg;
    return o;
  });
  check('a worn star hits a player, and a robot (double), as hard as a whole one, yours and theirs', same(r.player) && r.player[0] === r.dmg && same(r.robot) && r.robot[1] === 2 * r.dmg && same(r.theirs), r);
  for (const k of ['wall', 'crawler', 'bear', 'frog', 'fungus', 'puffs', 'battery', 'mirror', 'well', 'spear', 'flying']) check(`...and into ${{ puffs: 'a bag of puffs', well: 'an 8 Ball', spear: 'a waiting star', flying: 'a star in flight', fungus: 'a mushroom' }[k] || 'a ' + k} too`, same(r[k]) && Math.abs(r[k][1] - r.dmg) < 1.1, r[k]);
  check('a worn star that waits hits back with the same half as a whole one', same(r.waiting) && r.waiting[1] === r.dmg / 2, r.waiting);
}

// ---------- 2. through a weak wall, as it happens in a match; and its health still runs out ----------
if (want(2)) {
  const r = await E(t.page, () => {
    const H = LF.H, go = (hps, full = true) => { const G = again(); LF.CARDS.spear.full = full; const ws = hps.map((hp, i) => { const w = put('b', 'wall', 110, H * (0.42 - 0.12 * i)); return w; }); const all = G.b.walls; LF.step(1.2); G.b.walls.forEach((w, i) => { w.hp = hps[i]; }); const h = G.b.hp; free(); LF.shoot('p', 110, H * 0.62); LF.step(4); const b = G.log.filter(e => e.type === 'block').map(e => [e.dmg, e.broke, e.through]); LF.CARDS.spear.full = true; return { hurt: h - G.b.hp, walls: G.b.walls.length, b }; };
    const G = again(); G.p.lv.spear = 1;
    return { none: go([]), weak: go([45]), two: go([20, 20]), stop: go([30, 30]), full: go([100]), off: go([45], false), dmg: 50 };
  });
  check('through a wall with 45 left, a 50 star flies on and does the same 50 as with no wall there', r.weak.hurt === r.none.hurt && r.weak.hurt === r.dmg && r.weak.walls === 0, r);
  check('through two weak ones: the same', r.two.hurt === r.dmg && r.two.walls === 0, r.two);
  check('its health still runs out: two walls with 30 each stop it, and both are broken', r.stop.hurt === 0 && r.stop.walls === 0 && r.stop.b.length === 2, r.stop);
  check('a whole wall still stops it', r.full.hurt === 0 && r.full.walls === 1, r.full);
  check('switched off in the Balance Lab, it hits with the health it has left', r.off.hurt === 5, r.off);
}

// ---------- 3. every other card that does damage ----------
if (want(3)) {
  const r = await E(t.page, () => {
    const H = LF.H, K = LF.CARDS, o = {}, hurtB = f => both(w => { const G = again(), h = G.b.hp; f(G, w); return +(h - G.b.hp).toFixed(1); });
    o.bomb = hurtB((G, w) => { free(); LF.ball('p', 110, H * 0.62); const d = G.shots[0]; if (w) d.hp = d.max * 0.34; LF.step(6); });
    o.bombWall = both(w => { const G = again(), q = put('b', 'wall', 110, H * 0.4); LF.step(1.2); q.hp = q.max = 1000; free(); LF.ball('p', 110, H * 0.62); const d = G.shots[0]; d.hp = d.max * (w ? 0.04 : 0.34); LF.step(4); return 1000 - q.hp; });
    o.crawlerFull = hurtB((G, w) => { free(); LF.crawl('p', 110, H * 0.6); const c = G.crawlers[0]; c.charge = 1; if (w) c.hp = 1; K.crawler.poison = 0; LF.step(9); });
    o.crawlerEmpty = hurtB((G, w) => { free(); LF.crawl('p', 110, H * 0.6); if (w) G.crawlers[0].hp = 1; LF.step(9); });
    o.crawlerVolt = hurtB((G, w) => { free(); LF.crawl('p', 110, H * 0.6); const c = G.crawlers[0]; c.volt = { r: 60, dmg: 40, from: 'p' }; c.vt = G.t; if (w) c.hp = 1; LF.step(9); });
    o.bear = hurtB((G, w) => { const b = put('p', 'bear', 110, H * 0.6); if (w) b.hp = 1; LF.send('p', 0, -1); LF.step(12); });
    LF.CARDS.frog.spring = true;   // (off since 2026-12-20: its smash is only a switch in the balance now)
    o.frog = both(w => { const G = again(), q = put('b', 'wall', 200, H * 0.45); LF.step(1.2); q.hp = q.max = 1000; const f = put('p', 'frog', 200, H * 0.65); LF.step(0.6); if (w) f.hp = 1; LF.lick('p', 0, -1, f); LF.step(3); return 1000 - q.hp; });
    o.laser = hurtB((G, w) => { const c = put('p', 'battery', 110, H * 0.7); free(); LF.laser('p', 130, H * 0.66); const l = G.lasers[0]; if (w) { l.hp = 1; c.hp = 1; } LF.aim('p', 0, -1); LF.step(14); });
    o.shock = hurtB((G, w) => { const c = put('b', 'battery', 110, H * 0.12); if (w) c.hp = 1; G.puds.push({ id: 900, own: 'p', x: 110, y: LF.C.base + 24, r: 30, t: 0, seed: 1, ion: true }); LF.discharge(c); });
    const blast = (k, f) => both(w => { const G = again(), q = put('b', 'wall', 200, H * 0.4); LF.step(1.2); q.hp = q.max = 1000; f(G, w, q); return +(1000 - q.hp).toFixed(1); });
    o.cellBlow = blast('battery', (G, w, q) => { const c = put('b', 'battery', 200, H * 0.4 - 24); if (w) c.hp = 30; LF.CARDS.puffs.both = true; LF.ignite(LF.targets().find(z => z.o === c), { id: 901, own: 'p', lv: 1, dps: 0 }); let n = 0; while (G.cells.includes(c) && n++ < 400) LF.step(1 / 60); LF.CARDS.puffs.both = false; });
    o.puff = blast('puffs', (G, w, q) => { const b = put('p', 'puffs', 200, H * 0.6); K.puffs.charge = 0; LF.step(0.6); if (w) b.hp = 1; LF.puffAt('p', 200, H * 0.4, b); let n = 0; while (!G.log.some(e => e.type === 'puffboom') && n++ < 400) LF.step(1 / 60); });
    o.puffEnd = hurtB((G, w) => { const b = put('p', 'puffs', 110, H * 0.52); K.puffs.charge = 0; K.puffs.reach = 1.2; LF.step(0.6); if (w) b.hp = 1; LF.puffAt('p', 110, H * 0.03, b); LF.step(3); });
    o.hand = hurtB((G, w) => { const h = put('p', 'hand', 110, H * 0.6); LF.step(1); if (w) h.hp = 1; free(); LF.shoot('p', 110, H * 0.8); LF.step(5); });
    o.handWorn = hurtB((G, w) => { put('p', 'hand', 110, H * 0.6); LF.step(1); free(); LF.shoot('p', 110, H * 0.8); const d = G.shots[0]; if (d.hp == null) d.hp = d.dmg; if (w) d.hp = 1; LF.step(5); });
    return o;
  });
  const N = { bomb: 'a Bouncy Bomb at a player', bombWall: 'a Bouncy Bomb on a wall', crawlerFull: 'a full Acid Crawler', crawlerEmpty: 'an empty Acid Crawler', crawlerVolt: 'a charged Acid Crawler', bear: 'a Water Bear', frog: 'a Croaker\'s smash, switched on', laser: 'a Laser Cannon (and its battery)', shock: 'a battery\'s shock', cellBlow: 'a battery that explodes', puff: 'a Hazard Puff\'s blast', puffEnd: 'a Hazard Puff at a player', hand: 'what a worn Rubber Hand throws', handWorn: 'a worn star a Rubber Hand throws' };
  for (const k of Object.keys(N)) check(`${N[k]}: the same hurt as whole`, same(r[k]), r[k]);
}
check('no page errors', t.errors.length === 0, t.errors.join(' | '));
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
