// Headless checks for the acid an Acid Crawler always carries. Broken by a star or a bomb, one that has eaten nothing still bursts into a
// little acid (CARDS.crawler.spill of a full one's), and the more it has eaten the bigger the pool, the longer it lasts and the bigger the
// burst looks and shakes. The small pool is acid like any other: it melts walls it touches and none can stand in it until it fades. A laser
// and a shock still leave none. Reaching the far end it bursts too, and leaves its acid there; acid touching a player's end wall or their robot,
// anyone's acid, poisons that player a little at a time until it fades. No windows.
// Usage: node tests/crawler-acid.test.mjs [path/to/index.html]
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = process.argv[2] || path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html'), URL_ = pathToFileURL(path.resolve(FILE)).href;

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery'], all = v => Object.fromEntries(KS.map(k => [k, v]));
const DONE = { v: 9, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false, mats: {}, copies: all(0), lvl: all(1), own: all(1), bp: all(1) };

const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });

const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
const page = await context.newPage(), errors = [], E = (fn, arg) => page.evaluate(fn, arg);
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
await page.addInitScript(ob => localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 500, claimed: { lab1: 1 } } })), DONE);
await page.goto(URL_);
await page.waitForFunction(() => window.LF && LF.G && LF.scr === 'home', null, { timeout: 30000 });
await E(() => document.querySelector('.nv[data-go="social"]').click()); await sleep(400);
await E(() => document.querySelector('#socS [data-act="practice"]').click()); await sleep(800);
await page.waitForFunction(() => LF.scr === 'arena', null, { timeout: 30000 });
await E(() => {
  LF.manual(true); LF.bot(false);
  window.FRESH = () => { LF.reset(4242, false); const G = LF.G; G.wait = 0; G.phase = 'play'; G.gate = 0; LF.step(0.1); return G; };
  window.BREAK = (ch, el = 'star', side = 'b') => {   // a crawler that has eaten ch of a wall, broken by the other side's star or bomb
    const G = FRESH(), foe = side === 'b' ? 'p' : 'b', y = LF.H * (side === 'b' ? 0.32 : 0.68);
    LF.crawl(side, 110, y); const c = G.crawlers[0]; c.charge = ch; c.hp = 20;   // (worn, so one star breaks it)
    (el === 'ball' ? LF.ball : LF.shoot)(foe, 110, LF.H * (side === 'b' ? 0.75 : 0.25), 0, side === 'b' ? -1 : 1);
    let t = 0; while (c.st !== 'gone' && t < 4) { LF.step(1 / 120); t += 1 / 120; }
    const a = G.acids[0] || null, p = G.log.find(e => e.type === 'pop');
    return { n: G.acids.length, r: a && +a.r.toFixed(1), zone: a && +a.zone.toFixed(2), own: a && a.own, gone: c.st === 'gone', charge: p && p.charge, text: G.texts.map(x => x.s), shake: +G.shake.toFixed(2), drops: G.fx.filter(q => q.kind === 'drop').length, shots: G.shots.length };
  };
});
const K = await E(() => LF.CARDS.crawler);
const [e0, half, most] = await E(() => [0, 0.5, 0.95].map(ch => BREAK(ch)));
check('a crawler that has eaten nothing, broken by a star, bursts into a little acid: "Popped!"', e0.gone && e0.n === 1 && e0.own === 'b' && e0.charge === 0 && e0.text.includes('Popped!') && e0.shots === 1, e0);
check('...well short of a full one\'s, and there long enough to see', e0.r < K.radius * 0.65 && e0.r > K.radius * 0.45 && e0.zone >= 1.5 && e0.zone < K.zone * 0.3, { r: e0.r, full: K.radius, zone: e0.zone, fullZone: K.zone });
check('the more it has eaten, the bigger its pool, the longer it lasts', e0.r < half.r - 8 && half.r < most.r - 8 && most.r <= K.radius && e0.zone < half.zone && half.zone < most.zone && most.zone <= K.zone, [e0, half, most].map(q => [q.r, q.zone]));
check('...and the bigger its burst: more acid thrown, a harder shake', e0.drops < half.drops && half.drops < most.drops && e0.shake < half.shake && half.shake < most.shake, [e0, half, most].map(q => [q.drops, q.shake]));
const [bomb, mine] = await E(() => [BREAK(0, 'ball'), BREAK(0, 'star', 'p')]);
check('a bomb breaking an empty one leaves the same small pool', bomb.gone && bomb.n === 1 && bomb.r === e0.r && bomb.text.includes('Popped!'), bomb);
check('yours do it too: their star, your acid', mine.gone && mine.n === 1 && mine.own === 'p' && mine.r === e0.r, mine);
const wall = await E(() => {   // broken right by a wall, and well away from it
  const go = y => { const G = FRESH(), H = LF.H; LF.cast('b', 'wall', 110, H * 0.3); LF.step(1.2); const w = G.b.walls[0], n = G.b.walls.length; LF.crawl('p', 110, w.y + y); const c = G.crawlers[0]; c.y = w.y + y; c.hp = 20;
    LF.shoot('b', 110, w.y + y - 22, 0, 1); let t = 0; while (c.st !== 'gone' && t < 2) { LF.step(1 / 120); t += 1 / 120; } return { n, gone: c.st === 'gone', left: G.b.walls.length, melted: G.log.some(e => e.type === 'dissolve') }; };
  return { near: go(30), far: go(90) };
});
check('its little acid melts a wall it touches, and leaves one further off alone', wall.near.n === 1 && wall.near.gone && wall.near.left === 0 && wall.near.melted && wall.far.n === 1 && wall.far.gone && wall.far.left === 1 && !wall.far.melted, wall);
const stand = await E(() => {
  BREAK(0); const G = LF.G, a = G.acids[0], at = () => { G.b.slots = G.b.slots.map(() => null); const n = G.b.walls.length; LF.cast('b', 'wall', a.x, a.y); return G.b.walls.length > n; };
  const early = at(); LF.step(a.zone + 0.1); return { early, faded: G.acids.length === 0, later: at() };
});
check('no wall can stand in it until it fades, then one can', !stand.early && stand.faded && stand.later, stand);
const none = await E(() => {   // a laser beam, and reaching the end
  const o = {}, H = LF.H; let G = FRESH();
  LF.battery('p', 245, H * 0.78); G.p.slots = G.p.slots.map(() => null); LF.laser('p', 200, H * 0.75); LF.aim('p', 0, -1); LF.step(LF.CARDS.laser.charge - 0.5); LF.crawl('b', 200, H * 0.3); let t = 0; while (G.crawlers.length && t < 6) { LF.step(0.05); t += 0.05; } o.beam = { left: G.crawlers.length, acids: G.acids.length, how: G.log.filter(e => ['zap', 'pop'].includes(e.type)).map(e => e.type).join() };
  G = FRESH(); LF.crawl('p', 100, H * 0.12); t = 0; const hp = G.b.hp; while (G.crawlers.length && t < 8) { LF.step(0.05); t += 0.05; } o.end = { acids: G.acids.length, r: G.acids[0] && G.acids[0].r, zone: G.acids[0] && G.acids[0].zone, hurt: hp - G.b.hp, dmg: (G.log.find(e => e.type === 'arrive') || {}).dmg };
  return o;
});
check('a laser still vaporizes it, with no acid left', none.beam.left === 0 && none.beam.acids === 0 && none.beam.how === 'zap', none.beam);
const EMPTY = Math.max(K.bite, Math.round(K.lv[0] * (K.emptyK || 0)));
check('reaching the far end empty, it does a part of a full one’s damage (emptyK) and leaves as little acid there as one that is broken', none.end.acids === 1 && none.end.dmg === EMPTY && none.end.hurt === EMPTY && Math.abs(none.end.r - e0.r) < 0.1 && Math.abs(none.end.zone - e0.zone) < 0.01, none.end);

// ---------- acid at an end, and what it does to a player it touches ----------
await E(() => {
  window.END = (side, x, ch, secs = 9) => {   // one reaches the far end at x, ch full: what it does there, and what its acid does after
    const G = FRESH(), H = LF.H, f = side === 'p' ? 'b' : 'p', o = {}; LF.crawl(side, x, side === 'p' ? H * 0.12 : H * 0.88); const c = G.crawlers[0]; c.charge = ch;
    let t = 0; const hp = G[f].hp; while (G.crawlers.length && t < 8) { LF.step(1 / 60); t += 1 / 60; }
    const a = G.acids[0]; o.burst = hp - G[f].hp; o.pool = a && { r: +a.r.toFixed(1), zone: +a.zone.toFixed(2), in: Math.round(Math.abs(a.y - LF.standY(f))), onBoard: a.y > 0 && a.y < H, x: a.x }; o.touch = !!LF.inAcid(f); o.mine = !!LF.inAcid(side);
    const hp1 = G[f].hp, me = G[side].hp; let n = 0, was = hp1, gone = null; for (t = 0; t < secs; t += 1 / 60) { LF.step(1 / 60); if (G[f].hp !== was) { n++; was = G[f].hp; } if (!G.acids.length && gone == null) gone = G[f].hp; }
    o.poison = hp1 - G[f].hp; o.n = n; o.after = gone - G[f].hp; o.me = me - G[side].hp; o.hits = G.log.filter(e => e.type === 'hit' && e.by === 'acid').map(e => e.dmg); o.direct = G.log.some(e => e.type === 'hit' && e.by === 'acid' && e.direct); return o;
  };
});
const ends = await E(() => ({ full: END('p', 200, 0.99), mine: END('b', 190, 0.99), empty: END('p', 200, 0), aside: END('p', 60, 0.99), corner: END('b', 340, 0) }));
for (const [k, who] of [['full', 'their'], ['mine', 'your']]) check(`a full one reaching ${who} end bursts, and leaves its acid there, against their wall and robot and mostly on the board`, ends[k].pool && ends[k].pool.r > K.radius * 0.95 && ends[k].pool.zone > K.zone * 0.95 && ends[k].touch && ends[k].pool.onBoard && ends[k].pool.in > 10, ends[k].pool);
const ticks = z => Math.floor(z / K.sting);
check('acid touching a player poisons them: a little at a time, until it fades, never doubled', [ends.full, ends.mine, ends.empty].every(o => o.n >= ticks(o.pool.zone) - 1 && o.n <= ticks(o.pool.zone) && o.poison === o.n * K.poison && o.hits.every(d => d === K.poison) && !o.direct && o.after === 0), [ends.full, ends.mine, ends.empty].map(o => [o.n, o.poison]));
check('...and not the player at the other end', ends.full.me === 0 && !ends.full.mine, ends.full.me);
check('an empty one\'s little acid poisons for a moment only', ends.empty.poison > 0 && ends.empty.poison < ends.full.poison / 3, [ends.empty.poison, ends.full.poison]);
check('acid on their end wall, well off to the side of their robot, poisons them just as much', ends.aside.touch && Math.abs(ends.aside.poison - ends.full.poison) <= K.poison && !ends.aside.direct && ends.corner.touch && ends.corner.poison === ends.empty.poison, [ends.aside.poison, ends.corner.poison]);
const odd = await E(() => {
  const o = {}, H = LF.H, K = LF.CARDS.crawler, put = (own, s, off = 0) => LF.G.acids.push({ id: 9000 + LF.G.acids.length, own, x: off ? 70 : 200, y: LF.standY(s) - off, sx: 200, sy: 200, t: 0, fly: 0, zone: 2.1, r: 50, landed: true, crawl: true });
  let G = FRESH(), hp = G.p.hp; put('p', 'p'); LF.step(3); o.own = hp - G.p.hp;                       // your own crawler's, broken by your robot
  G = FRESH(); put('b', 'p'); put('p', 'p'); LF.step(3); o.two = hp - G.p.hp;                             // two at once
  G = FRESH(); hp = G.p.hp; put('b', 'p', 60); LF.step(3); o.short = hp - G.p.hp; G = FRESH(); put('b', 'p', 30); LF.step(3); o.reach = hp - G.p.hp;   // a pool short of their wall, and one that reaches it
  G = FRESH(); G.p.hp = 2; put('b', 'p'); LF.step(1); o.ko = { hp: G.p.hp, phase: G.phase, winner: G.winner }; LF.step(0.5); o.still = G.p.hp; return o;
});
await sleep(1200);   // (any green from before it gone)
const sick = await E(() => { const G = FRESH(), before = [LF.sickOf('p'), LF.sickOf('b')]; G.acids.push({ id: 9100, own: 'b', x: 200, y: LF.standY('p'), sx: 200, sy: 200, t: 0, fly: 0, zone: 2.1, r: 50, landed: true, crawl: true }); LF.step(0.6); return { before, p: +LF.sickOf('p').toFixed(2), b: LF.sickOf('b') }; });
await sleep(1200);
const well = await E(() => LF.sickOf('p'));
check('acid is acid: a player\'s own poisons them too, and two pools at once are no worse than one', odd.own > 0 && odd.two === odd.own, [odd.own, odd.two]);
check('a pool poisons from the moment it reaches their wall, not before', odd.short === 0 && odd.reach > 0, [odd.short, odd.reach]);
check('poison can knock a player out', odd.ko.hp === 0 && ['ko', 'over'].includes(odd.ko.phase) && odd.ko.winner === 'b' && odd.still === 0, odd.ko);
check('the poisoned player\'s robot turns a sickly green, and only theirs; it wears off', sick.before.join() === '0,0' && sick.p > 0.2 && sick.b === 0 && well === 0, [sick, well]);
// ---------- nothing stands in acid (the owner, 2026-12-22) ----------
const KINDS = ['spear', 'ball', 'slime', 'crayon', 'bunny', 'wall', 'crawler', 'hand', 'laser', 'mirror', 'disco', 'bear', 'battery', 'frog', 'octo', 'well', 'puffs', 'duplicator', 'elytra', 'fungus', 'tree'];
await E(() => {
  window.POOL = (x, y, r = 50, own = 'b', zone = 7) => { const a = { id: LF.G.nid++, own, x, y, sx: x, sy: y, t: 0, fly: 0, zone, r, landed: true, crawl: true }; LF.G.acids.push(a); return a; };
  window.LEFT = () => LF.things().map(t => t[0]);
  window.MAKE = (s, k, x, y) => LF.makeOne(LF.G[s], k, x, y);
});
const was = await E(ks => ks.map(k => { const o = [k]; for (const s of ['p', 'b']) { const G = FRESH(), y = LF.H * (s === 'p' ? 0.68 : 0.32); MAKE(s, k, 110, y); LF.step(0.3); const n = LEFT().length, hp = [G.p.hp, G.b.hp]; POOL(110, y); LF.step(0.6); o.push(n === 1 && !LEFT().length && G.acids.length === 1 && G.log.some(e => e.type === 'melt' || e.type === 'dissolve') && hp[0] === G.p.hp && hp[1] === G.b.hp); } return o; }), KINDS);
check('whatever stood where a pool spreads melts, every construct, either side\'s: no blast, no more acid, nobody hurt', was.every(o => o[1] && o[2]), was.filter(o => !o[1] || !o[2]));
const put = await E(ks => ks.map(k => { FRESH(); const y = LF.H * 0.68; POOL(110, y); LF.cast('p', k, 110, y); LF.step(0.6); const inn = LEFT().length; LF.G.p.slots = LF.G.p.slots.map(() => null); LF.cast('p', k, 300, y); LF.step(0.6); return [k, inn, LEFT().length]; }), KINDS);
check('what is set down in one never stands; clear of it, it does', put.every(o => o[1] === 0 && o[2] === 1), put.filter(o => o[1] || o[2] !== 1));
const two = await E(() => {   // the owner's own case: two walls close by, the crawler eats one
  const G = FRESH(), H = LF.H; MAKE('b', 'wall', 200, H * 0.34); MAKE('b', 'wall', 200, H * 0.28); MAKE('b', 'mirror', 200, H * 0.31); LF.step(1.2); const n = LEFT().length; LF.crawl('p', 200, H * 0.4); let t = 0; while (!G.log.some(e => e.type === 'burst') && t < 12) { LF.step(1 / 60); t += 1 / 60; } LF.step(0.6);
  return { n, burst: G.log.some(e => e.type === 'burst'), left: LEFT() };
});
check('a crawler eats one of two walls and bursts: the other goes too, and what stood between them', two.n === 3 && two.burst && !two.left.length, two);
const go = await E(() => {
  const o = {}, H = LF.H; let G = FRESH(); POOL(200, H * 0.5, 40, 'p'); LF.shoot('p', 200, H * 0.62, 0, -1); LF.step(1.2); o.star = G.shots.length === 1 && G.shots[0].y < H * 0.45;
  G = FRESH(); POOL(200, H * 0.5, 40, 'p'); LF.crawl('p', 200, H * 0.6); LF.step(2.2); o.crawler = G.crawlers.length === 1 && G.crawlers[0].y < H * 0.45;
  const K = LF.CARDS.crawler; K.meltAll = false; G = FRESH(); MAKE('p', 'mirror', 110, H * 0.68); MAKE('p', 'wall', 200, H * 0.68); LF.step(0.3); POOL(110, H * 0.68); LF.step(1); o.off = LEFT(); K.meltAll = true;
  G = FRESH(); MAKE('p', 'mirror', 110, H * 0.68); LF.step(0.3); POOL(110, H * 0.68, 50, 'b', 1); LF.step(0.2); o.held = LEFT().length; LF.G.acids.length = 0; LF.step(1); o.quick = LEFT().length;
  G = FRESH(); MAKE('p', 'elytra', 110, H * 0.68); MAKE('p', 'mirror', 110, H * 0.68 - 34); LF.step(1.5); const s = G.elys[0], m = G.mirrors[0], hp = s && s.hp; s.max = s.hp = 1000; POOL(m.x, m.y - 26, 24); LF.step(0.6); const h1 = s.hp; LF.step(2); o.shield = { left: LEFT(), took: 1000 - h1, again: h1 - s.hp, hp: m.max };
  return o;
});
check('what is on its way goes through: a star, a crawler', go.star && go.crawler, go);
check('switched off in the Balance Lab (meltAll), only walls melt', go.off.includes('mirror'), go.off);
check('a shield takes it for what it covers, once a pool', go.shield.left.includes('mirror') && go.shield.took >= go.shield.hp * 0.99 && go.shield.again === 0, go.shield);
check('no errors', errors.length === 0, errors.join(' | '));

console.log(`\n${pass} passed, ${fail} failed`);
await browser.close();
process.exit(fail ? 1 : 0);
