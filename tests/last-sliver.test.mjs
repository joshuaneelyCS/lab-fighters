// Headless checks that nothing is left standing on next to no health (the owner, 2026-12-20: "my walls hung on at 1 HP"). Three level 4 bombs do 99 to a wall of 100, a burn or a crawler
// that is stopped leaves a fraction: what has less than a fiftieth of its health left (match.sliver in js/balance.js), or 1 point, breaks. Chrome headless shell, no windows.
// Usage: node tests/last-sliver.test.mjs [path/to/index.html]   (ONLY=1,3 runs just those sections)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import { levelOne } from './level-one.mjs';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || '/Users/joshuaneely/Desktop/umigo-2.0/node_modules/playwright-core');
const EXE = path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.resolve(process.argv[2] || new URL('../index.html', import.meta.url).pathname);
let pass = 0, fail = 0;
const ONLY = (process.env.ONLY || '').split(',').filter(Boolean).map(Number), want = n => !ONLY.length || ONLY.includes(n);
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const browser = await chromium.launch({ executablePath: process.env.CHROME_SHELL || EXE, headless: true });
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog', 'well', 'puffs', 'fungus', 'tree'];
const all = v => Object.fromEntries(KS.map(k => [k, v]));
const OB = { v: 9, clr: 1, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: { Na: 20, Cl: 20, Si: 6, O: 12, H: 20, F: 4, C: 20, Ag: 4, Li: 4 }, copies: all(0), lvl: all(1), own: all(1), bp: all(1) };

const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
await context.addInitScript(levelOne);
await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
const page = await context.newPage(), errors = [];
page.on('pageerror', e => errors.push(e.message));
await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob: s, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000, claimed: { lab1: 1 } } })); } }, OB);
await page.goto(pathToFileURL(FILE).href);
await page.waitForFunction(() => window.LF && window.LF.G);
const E = (fn, arg) => page.evaluate(fn, arg);
await E(() => {
  // the numbers the owner has published (bombs do 25 at level 1, so 33 at level 4), and nothing running out of time
  window.use = more => { const cfg = LFBalance.defaults(); for (const id of LFBalance.ids()) for (const k of ['pOn', 'lifeOn']) if (LFBalance.statOf(`${id}.${k}`) && `${id}.${k}` !== 'bear.lifeOn') LFBalance.set(cfg, `${id}.${k}`, false);
    for (const [k, v] of Object.entries({ 'ball.dmg': 25, ...more })) if (LFBalance.statOf(k)) LFBalance.set(cfg, k, v); LF.balanceSet('live', { cfg, src: 'a test' }); };
  use({});
  window.free = () => { for (const s of ['p', 'b']) LF.G[s].slots = LF.G[s].slots.map(() => null); };
  window.again = () => { LF.reset(3); LF.manual(true); LF.bot(false); const G = LF.G; G.bot.sk = null; G.wait = 0; G.phase = 'play'; G.gate = 0; for (const f of [G.p, G.b]) f.hp = f.max = 5000; return G; };
  window.put = (s, k, x, y, lv = 1) => { free(); LF.G[s].lv[k] = lv; const was = new Set(LF.targets().map(q => q.o)); if (k === 'wall') LF.castWall(s, 'wall', x, y); else LF.cast(s, k, x, y); free(); return LF.targets().map(q => q.o).find(o => !was.has(o) && o.own === s); };
  window.run = (d, G) => { let n = 0; while (G.shots.includes(d) && n++ < 400) LF.step(1 / 60); };
  // a bomb of theirs, of a level, on its last hit, or a star of theirs: straight down onto what stands at x
  window.bomb = (lv, x = 110, s = 'b') => { const G = LF.G; free(); G[s].lv.ball = lv; LF.ball(s, x, LF.H * (s === 'b' ? 0.45 : 0.55)); const d = G.shots[G.shots.length - 1]; d.bnc = 0; d.hp = d.max * 0.03; free(); run(d, G); return d.dmg; };
  window.star = (lv, x = 110, s = 'b') => { const G = LF.G; free(); G[s].lv.spear = lv; LF.shoot(s, x, LF.H * (s === 'b' ? 0.45 : 0.55)); const d = G.shots[G.shots.length - 1]; free(); run(d, G); return d.dmg; };
  window.wall = (lv = 1) => { const w = put('p', 'wall', 110, LF.H * 0.7, lv); LF.step(1.2); return w; };
  window.up = w => LF.G[w.own].walls.includes(w);
});

// ---------- 1. the owner's wall: hits that add up to one short of its health ----------
if (want(1)) {
  const r = await E(() => {
    const o = {}, go = (lv, hits) => { const G = again(), w = wall(lv), max = w.max, me = G.p.hp, left = []; for (const [k, l] of hits) { (k === 'bomb' ? bomb : star)(l); left.push(up(w) ? Math.ceil(w.hp) : 0); } return { max, left, stands: up(w), me: me - G.p.hp, log: G.log.filter(e => e.type === 'boom' || e.type === 'block').map(e => [e.dmg, e.wallHp, e.broke, !!e.through]) }; };
    o.bombs = go(1, [['bomb', 4], ['bomb', 4], ['bomb', 4]]);
    o.mixed = go(1, [['star', 4], ['bomb', 4]]);
    o.big = go(2, [['star', 12]]);
    o.two = go(5, [['star', 7], ['star', 7]]);
    o.some = go(1, [['bomb', 1], ['bomb', 1], ['bomb', 2]]);
    return o;
  });
  check('three level 4 bombs (33 each) bring down a wall of 100', r.bombs.max === 100 && r.bombs.left.join() === '67,34,0' && !r.bombs.stands, r.bombs);
  check('...the last one says so: broken, none left', r.bombs.log[2] && r.bombs.log[2][1] === 0 && r.bombs.log[2][2] === true, r.bombs.log);
  check('a level 4 star and a level 4 bomb (99) do too', r.mixed.max === 100 && !r.mixed.stands, r.mixed);
  check('a level 12 star (114) breaks a level 2 wall (115), and stops on it: it doesn\'t fly on', r.big.max === 115 && !r.big.stands && r.big.me === 0 && r.big.log[0][3] === false, r.big);
  check('two level 7 stars (168) break a level 5 wall (170)', r.two.max === 170 && !r.two.stands && r.two.me === 0, r.two);
  check('a wall with a real bit of health left still stands', r.some.stands && r.some.left[2] >= 20, r.some);
}

// ---------- 2. every other construct, the same ----------
if (want(2)) {
  for (const k of ['mirror', 'battery', 'crawler', 'bear', 'frog', 'well', 'puffs', 'fungus', 'laser', 'hand']) {
    const r = await E(k => {
      const star1 = k !== 'laser' && k !== 'hand' && k !== 'well';   // (a star only shatters on a cannon, and a hand catches it: a blast is what hurts those)
      const go = share => {
        const G = again(), q = put('p', k, 200, LF.H * 0.7); if (!q) return null; LF.step(0.6);
        const dmg = 50; if (q.max < 60) q.max = 60; q.hp = dmg + share * q.max;
        if (star1) star(1, q.x); else LF.scorch(k, q, dmg, { id: 0, own: 'b', el: 'puffs', x: q.x, y: q.y });
        const on = LF.targets().some(t => t.o === q) && q.st !== 'gone' && !q.gone; return { on, left: on ? +q.hp.toFixed(2) : 0, max: q.max };
      };
      return [go(0.015), go(0.06)];
    }, k);
    check(`a ${k}: with a fiftieth of its health left it breaks, with more it stands`, r[0] && r[1] && !r[0].on && r[1].on && r[1].left > 1, r);
  }
}

// ---------- 3. what wears a thing down bit by bit, and stops just short ----------
if (want(3)) {
  const r = await E(() => {
    const o = {};
    { const G = again(), w = wall(1); w.hp = 1.4; w.flame = { id: 99, own: 'b', lv: 1, dps: 1, t: 0.5, age: 0, tick: 0 }; LF.step(1.2); o.fire = up(w); }
    { const G = again(), w = wall(1), c = put('b', 'crawler', 110, LF.H * 0.6); LF.step(0.1); c.st = 'feed'; c.wid = w.id; c.t = 0; c.staged = false; c.charge = 0; w.hp = 30; let n = 0; while (w.hp > 1.5 && n++ < 400) LF.step(1 / 60); o.left = w.hp; o.before = up(w); c.st = 'gone'; LF.step(0.3); o.crawler = up(w); }
    { const G = again(), w = wall(1), c = put('b', 'crawler', 110, LF.H * 0.6); LF.step(0.1); c.st = 'feed'; c.wid = w.id; c.t = 0; c.staged = false; c.charge = 0; let n = 0; while (c.st === 'feed' && n++ < 600) LF.step(1 / 60); o.meal = { charge: +c.charge.toFixed(3), st: c.st, wall: up(w), burst: G.log.some(e => e.type === 'burst' && e.eaten) }; }
    { const G = again(), w = wall(1); w.hp = 8; LF.step(1); o.stands = up(w); }
    for (const k of ['mirror', 'battery', 'bear', 'frog', 'well', 'puffs', 'laser', 'hand']) { const G = again(), q = put('p', k, 200, LF.H * 0.7); LF.step(0.6); q.hp = 0.9; q.wornT = G.t; LF.step(0.3); (o.left1 ||= {})[k] = LF.targets().some(t => t.o === q) && q.st !== 'gone' && !q.gone; }
    { const G = again(), w = wall(1); w.hp = 1.5; let n = 0; do { w.wornT = G.t; LF.step(1 / 60); } while (up(w) && n++ < 60); o.burning = up(w); LF.step(0.3); o.burnt = up(w); }
    return o;
  });
  check('a wall a fire leaves a fraction of comes down', r.fire === false, r);
  check('...and one whose crawler is killed on its last crumb', r.before === true && r.left > 0 && r.crawler === false, r);
  check('a crawler still eats a whole wall to the end, is full, and bursts there', r.meal.wall === false && r.meal.burst && r.meal.charge >= 0.99, r.meal);
  check('whatever else is worn down to less than a point goes too (but a Tree Wall, which heals)', Object.values(r.left1).length === 8 && Object.values(r.left1).every(v => v === false), r.left1);
  check('while a beam is on it a wall has its health to the last (no more of the beam gets past it); it goes once that stops', r.burning === true && r.burnt === false, r);
  check('a wall with 8 left stands by itself', r.stands === true, r);
}

// ---------- 4. a battery heated by a puff explodes, as before: it isn't just broken; and the switch ----------
if (want(4)) {
  const r = await E(() => {
    const o = {};
    for (const lv of [1, 4, 12]) { const G = again(), b = put('p', 'battery', 110, LF.H * 0.7, lv); LF.step(0.5); b.hp = 6; LF.puffLand({ id: 77, own: 'b', lv: 1, x1: b.x, y1: b.y, dmg: 10, burst: 25, burn: 2 }); const lit = !!b.flame, hp = b.hp; LF.step(6); o['b' + lv] = { lit, hp: +hp.toFixed(2), blew: G.log.some(e => e.type === 'cellblow') }; }
    return o;
  });
  for (const lv of [1, 4, 12]) check(`a level ${lv} battery a puff would have broken heats up and explodes`, r['b' + lv].lit && r['b' + lv].hp > 0 && r['b' + lv].blew, r['b' + lv]);
  const off = await E(() => { use({ 'match.sliver': 0 }); const G = again(), w = wall(1); bomb(4); bomb(4); bomb(4); const hp = w.hp, on = up(w); use({}); const s = LFBalance.statOf('match.sliver'); return { hp, on, s: s && [s.label, s.def, s.min, s.max] }; });
  check('match.sliver at 0 in the Balance Lab: it stands to the very last point, as it did', off.on && off.hp === 1 && off.s && off.s[1] === 2, off);
}
check('no page errors', !errors.length, errors.slice(0, 3));
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
