// Headless checks for the Thorn Bulb (the owner, 2026-12-29: "it grows the more it's on the field. So if you throw it farther back, it grows bigger... it starts small and it swells and grows up as it crosses
// the arena, does more damage the longer it's on the field"). How it grows, what it meets, its settings, the hand and the Duplicator, a finger, the bot, a duel, how it looks. Chrome headless shell, no windows.
// Usage: node tests/bulb.test.mjs [path/to/index.html] [screenshotDir]   (ONLY=1,3 runs just those sections)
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
const SHOTS = process.argv[3];
const browser = await chromium.launch({ executablePath: process.env.CHROME_SHELL || EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog', 'well', 'puffs', 'fungus', 'tree', 'slime', 'springtail', 'crayon', 'octo', 'duplicator', 'bulb'];
const all = v => Object.fromEntries(KS.map(k => [k, v]));
const OB = { v: 9, clr: 1, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: { Na: 20, Cl: 20, Si: 6, O: 12, H: 20, F: 4, C: 20, Ag: 4, Li: 4 }, copies: all(0), lvl: all(1), own: all(1), bp: all(1) };

const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
await context.addInitScript(levelOne);
await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
const page = await context.newPage(), errors = [];
page.on('pageerror', e => errors.push(e.message));
await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob: s, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000, claimed: { lab1: 1 } } })); } }, OB);
await page.goto(pathToFileURL(FILE).href + (want(6) ? '?a3' : ''));   // (in 3D for how it looks)
await page.waitForFunction(() => window.LF && window.LF.G);
const E = (fn, arg) => page.evaluate(fn, arg);
await E(() => {
  // the numbers the owner has published (bombs do 25 at level 1, so 33 at level 4), and nothing running out of time
  window.use = more => { const cfg = LFBalance.defaults(); for (const id of LFBalance.ids()) for (const k of ['pOn', 'lifeOn']) if (LFBalance.statOf(`${id}.${k}`) && `${id}.${k}` !== 'bear.lifeOn') LFBalance.set(cfg, `${id}.${k}`, false);
    for (const [k, v] of Object.entries({ 'ball.dmg': 25, ...more })) if (LFBalance.statOf(k)) LFBalance.set(cfg, k, v); LF.balanceSet('live', { cfg, src: 'a test' }); };
  use({});
  window.free = () => { for (const s of ['p', 'b']) LF.G[s].slots = LF.G[s].slots.map(() => null); };
  window.again = (i = 0) => { LF.reset(3 + i); LF.manual(true); LF.bot(false); const G = LF.G; G.bot.sk = null; G.wait = 0; G.phase = 'play'; G.gate = 0; for (const f of [G.p, G.b]) f.hp = f.max = 5000; return G; };
  window.put = (s, k, x, y, lv = 1) => { free(); LF.G[s].lv[k] = lv; const was = new Set(LF.targets().map(q => q.o)); if (k === 'wall') LF.castWall(s, 'wall', x, y); else LF.cast(s, k, x, y); free(); return LF.targets().map(q => q.o).find(o => !was.has(o) && o.own === s); };
  window.run = (d, G) => { let n = 0; while (G.shots.includes(d) && n++ < 400) LF.step(1 / 60); };
  // a bomb of theirs, of a level, on its last hit, or a star of theirs: straight down onto what stands at x
  window.bomb = (lv, x = 110, s = 'b') => { const G = LF.G; free(); G[s].lv.ball = lv; LF.ball(s, x, LF.H * (s === 'b' ? 0.45 : 0.55)); const d = G.shots[G.shots.length - 1]; d.bnc = 0; d.hp = d.max * 0.03; free(); run(d, G); return d.dmg; };
  window.star = (lv, x = 110, s = 'b') => { const G = LF.G; free(); G[s].lv.spear = lv; LF.shoot(s, x, LF.H * (s === 'b' ? 0.45 : 0.55)); const d = G.shots[G.shots.length - 1]; free(); run(d, G); return d.dmg; };
  window.wall = (lv = 1) => { const w = put('p', 'wall', 110, LF.H * 0.7, lv); LF.step(1.2); return w; };
  window.up = w => LF.G[w.own].walls.includes(w);
});

await E(() => {
  // a Thorn Bulb (or anything else that is thrown) of a side, straight at the other end from x, y (0 to 1 down the board)
  window.toss = (s, x, y, lv = 3, el = 'bulb', ux = 0) => { const G = LF.G; free(); G[s].lv[el] = lv; LF.cast(s, el, x, LF.H * y); free(); const d = G.shots[G.shots.length - 1]; LF.step(0.8); LF.launch(s, ux, s === 'p' ? -1 : 1); return d; };
  window.logs = t => LF.G.log.filter(e => e.type === t);
  window.foeWall = (x, y, hp, lv = 1) => { const w = put('b', 'wall', x, LF.H * y, lv); LF.step(2.4); if (hp != null) w.hp = hp; return w; };
});

// ---------- 1. its numbers, beside a star's ----------
if (want(1)) {
  const r = await E(() => { const K = LF.CARDS, B = LFBalance.of('bulb'); return { name: K.bulb.name, dmg: K.bulb.lv.slice(0, 4), hp: K.bulb.hp.slice(0, 4), sd: K.spear.lv.slice(0, 4), peak: K.bulb.peak, type: B.type, rarity: B.rarity, slot: LFSlots.home('bulb') === LFSlots.home('spear'), lab: LFLabs.of ? LFLabs.of('bulb') : null }; });
  check('it leaves the hand weaker than a star of its level, and full grown is stronger', r.dmg.every((v, i) => v < r.sd[i] && v * r.peak > r.sd[i]), r);
  check('it is a projectile, in the same core slot as the star', r.type === 'Projectile' && r.slot, r);
}

// ---------- 2. it grows as it flies ----------
if (want(2)) {
  const r = await E(() => {
    const o = {}, fly = (y, ux = 0, x = 100) => { const G = again(), d = toss('p', x, y, 3, 'bulb', ux), d0 = d.dmg, h0 = d.max, r0 = LF.shotR(d), L = [], y0 = d.y; let n = 0; while (G.shots.includes(d) && n++ < 900) { LF.step(1 / 60); L.push([d.dmg, d.grow, LF.shotR(d), d.hp, d.trav]); } const e = logs('hit')[0]; return { d0, h0, r0, L, y0, foe: e && e.dmg, direct: e && e.direct, ripe: logs('ripe').length }; };
    const sum = q => ({ d0: q.d0, end: q.L[q.L.length - 1][0], foe: q.foe, grow: +q.L[q.L.length - 1][1].toFixed(2), r: [q.r0, +q.L[q.L.length - 1][2].toFixed(1)], hp: [q.h0, Math.round(q.L[q.L.length - 1][3])], ripe: q.ripe });
    const back = fly(0.95), mid = fly(0.72), near = fly(0.52); o.back = sum(back); o.mid = sum(mid); o.near = sum(near);
    o.up = back.L.every((q, i) => !i || q[0] >= back.L[i - 1][0] && q[2] >= back.L[i - 1][2]);
    { const K = LF.CARDS.bulb, H = LF.H; o.even = Math.max(...back.L.map(q => Math.abs(q[1] - Math.min(1, q[4] / (K.full * H))))); o.dmgOk = Math.max(...back.L.map(q => Math.abs(q[0] - back.d0 * (1 + (K.peak - 1) * q[1])))); }
    { const G = again(), d = put('p', 'bulb', 100, LF.H * 0.8) || G.shots[0], q = G.shots[0]; LF.step(8); o.wait = { dmg: q.dmg, grow: q.grow, base: LF.CARDS.bulb.lv[0] }; }
    { const G = again(); G.gate = 9; const d = toss('p', 100, 0.7); LF.step(3); o.gate = { gone: !G.shots.includes(d), on: (logs('crack').slice(-1)[0] || {}).on, y: d.y > LF.H / 2, foe: 5000 - G.b.hp }; }
    return o;
  });
  check('it grows the whole way: never weaker, never smaller', r.up, r.back);
  check('...evenly, with how far it has flown', r.even < 0.02 && r.dmgOk <= 1.01, [r.even, r.dmgOk]);
  check('the farther back it is thrown from, the harder it hits', r.back.foe > r.mid.foe && r.mid.foe > r.near.foe, r);
  check('from the very back it is full grown: four times the damage and the health, and three times the size', r.back.end === r.back.d0 * 4 && r.back.hp[1] === r.back.hp[0] * 4 && r.back.r[1] > r.back.r[0] * 3 && r.back.ripe === 1, r.back);
  check('from the middle it is not', r.near.grow < 0.65 && r.near.ripe === 0, r.near);
  check('waiting, it does not grow', r.wait.grow === 0 && r.wait.dmg === r.wait.base, r.wait);
  check('thrown before Go it bursts on the striped wall, as a star does', r.gate.gone && r.gate.on === 'gate' && r.gate.y && r.gate.foe === 0, r.gate);
}

// ---------- 3. its settings ----------
if (want(3)) {
  const r = await E(() => {
    const o = {}, go = more => { use(more); const G = again(), d = toss('p', 100, 0.95), d0 = d.dmg, h0 = d.max, r0 = LF.shotR(d); let n = 0; const at = {}; while (G.shots.includes(d) && n++ < 900) { LF.step(1 / 60); if (d.grow >= 1 && !at.y) at.y = +((0.95 * LF.H - d.y) / LF.H).toFixed(2); } return { k: d.dmg / d0, hp: d.max / h0, r: LF.shotR(d) / r0, full: at.y }; };
    o.def = go({}); o.peak = go({ 'bulb.peak': 2.5 }); o.full = go({ 'bulb.full': 0.4 }); o.hp = go({ 'bulb.hpOn': false }); o.big = go({ 'bulb.big': 1.5 });
    { use({ 'bulb.wait': true, 'bulb.waitT': 4 }); const G = again(); put('p', 'bulb', 100, LF.H * 0.8); const d = G.shots[0]; LF.step(2); o.wait = [d.grow]; LF.step(3); o.wait.push(d.grow, d.dmg); }
    use({}); return o;
  });
  check('Full grown, it hits: 2.5 times', Math.abs(r.peak.k - 2.5) < 0.03, r.peak);
  check('Full grown after: 0.4 of the arena', Math.abs(r.full.full - 0.4) < 0.03 && Math.abs(r.def.full - 0.9) < 0.03, [r.def, r.full]);
  check('Its health grows too: off, only its damage does', r.hp.hp === 1 && r.hp.k === 4, r.hp);
  check('Size when full grown: 1.5 times', Math.abs(r.big.r - 1.5) < 0.02, r.big);
  check('Grows while it waits too: half grown at half the time, then full', Math.abs(r.wait[0] - 0.5) < 0.05 && r.wait[1] === 1 && r.wait[2] === 80, r.wait);
}

// ---------- 4. what it meets ----------
if (want(4)) {
  const r = await E(() => {
    const o = {}, H = LF.H, until = (f, m = 900) => { let n = 0; while (!f() && n++ < m) LF.step(1 / 60); };
    { const G = again(), w = foeWall(100, 0.47, 30), d = toss('p', 100, 0.56); run(d, G); o.young = { up: up(w), foe: 5000 - G.b.hp }; }
    { const G = again(), w = foeWall(100, 0.12, 30), d = toss('p', 100, 0.93); run(d, G); o.grown = { up: up(w), foe: 5000 - G.b.hp }; }
    { use({ 'bulb.through': true }); const G = again(), w = foeWall(100, 0.12, 30), d = toss('p', 100, 0.93); run(d, G); o.thru = { up: up(w), foe: 5000 - G.b.hp }; use({}); }
    { const G = again(), h = put('b', 'hand', 200, H * 0.35); LF.step(1.8); const d = toss('p', 200, 0.93); until(() => d.held != null); const at = [d.grow, d.dmg]; until(() => d.held == null || !G.shots.includes(d)); const out = [d.grow, d.dmg, d.own]; LF.step(1); o.hand = { at, out, later: [d.grow, d.dmg], power: LF.CARDS.hand.power }; }
    { const G = again(), q = put('p', 'duplicator', 200, H * 0.6, 3); LF.step(1.5); const d = toss('p', 200, 0.9); until(() => G.shots.length > 1); const c = G.shots.find(e => e !== d), was = c && [c.grow, c.dmg, d.dmg]; LF.step(0.6); o.dup = c && { was, now: [c.grow, c.dmg, d.dmg] }; }
    { const G = again(), a = toss('p', 200, 0.93), b = toss('b', 200, 0.3, 3, 'spear'); until(() => !G.shots.includes(a) || !G.shots.includes(b)); o.star = { bulb: G.shots.includes(a), star: G.shots.includes(b), grow: a.grow }; }
    { const G = again(), b = put('p', 'bear', 200, H * 0.5); LF.step(1); const d = toss('p', 200, 0.75); run(d, G); o.salt = G.log.filter(e => /ion/i.test(e.type)).length; }
{ const y0 = H * 0.88, bow = Array.from({ length: 13 }, (_, i) => ({ x: 230 - Math.sin(Math.PI * i / 12) * 34, y: y0 - 200 * i / 12 })), way = el => { const G = again(); free(); LF.cast('p', el, 230, y0); const d = G.shots[0]; LF.step(0.8); const c = LF.curveOf(bow, d, 'p'); LF.launch('p', c.ux, c.uy, c.cv); const P = []; let n = 0; while (G.shots.includes(d) && n++ < 900) { P.push([d.x, d.y]); LF.step(1 / 60); } const at = y => { const q = P.find(e => e[1] <= y); return q && +q[0].toFixed(1); }; return { cv: !!c.cv, x: [0.8, 0.7, 0.6, 0.5].map(k => at(H * k)) }; }; o.curve = { bulb: way('bulb'), star: way('spear') }; }
    return o;
  });
  check('it bursts on the first thing it hits, and is done, even when it broke it', !r.grown.up && r.grown.foe === 0 && r.young.foe === 0, [r.young, r.grown]);
  check('...with Goes on through what it breaks, it flies on as a star does', !r.thru.up && r.thru.foe > 0, r.thru);
  check('a rubber hand throws it back as grown as it was, harder', r.hand.out[2] === 'b' && r.hand.out[0] === r.hand.at[0] && Math.abs(r.hand.out[1] / r.hand.at[1] - r.hand.power) < 0.06, r.hand);
  check('...and it goes on growing', r.hand.later[0] > r.hand.out[0] && r.hand.later[1] > r.hand.out[1], r.hand);
  check('a Duplicator makes another as grown, and both go on growing', r.dup && r.dup.was[1] >= r.dup.was[2] * 0.9 && r.dup.now[1] > r.dup.was[1] && r.dup.now[2] > r.dup.was[2], r.dup);
  check('there is no salt in it: water it flies over isn\'t ionized', r.salt === 0, r.salt);
  check('a bent swipe bends it the way it bends a star', r.curve.bulb.cv && r.curve.star.cv && r.curve.bulb.x.every((x, i) => Math.abs(x - r.curve.star.x[i]) < 4), r.curve);
}

// ---------- 4b. off the arena's sides (the owner, 2026-12-29: "Let this one curve and bounce off walls until it collides with something", "Maximum 3 wall bounces") ----------
if (want(8)) {
  const r = await E(() => {
    const o = {}, H = LF.H, W = LF.C.W, fly = (G, d) => { const P = [], y0 = d.y; let n = 0; while (G.shots.includes(d) && n++ < 4000) { LF.step(1 / 60); P.push([d.x, d.y, d.vx, d.vy, d.dmg, LF.shotR(d), Math.hypot(d.vx, d.vy)]); } return { P, secs: n / 60, sides: logs('side').length, foe: 5000 - G.b.hp, dmg: d.dmg, on: (logs('crack').slice(-1)[0] || {}).on, trav: d.trav }; };
    const at = (x, y, deg, more = {}, cv = null) => { use(more); const G = again(); free(); G.p.lv.bulb = 3; LF.cast('p', 'bulb', x, H * y); free(); const d = G.shots[G.shots.length - 1]; LF.step(0.8); const a = deg * Math.PI / 180, plan = LF.bulbPath(d.x, d.y, Math.sin(a), -Math.cos(a)); LF.launch('p', Math.sin(a), -Math.cos(a)); const q = fly(G, d); q.plan = plan[plan.length - 1]; q.last = q.P[q.P.length - 1]; return q; };
    const brief = q => ({ secs: +q.secs.toFixed(1), sides: q.sides, foe: q.foe, on: q.on, trav: Math.round(q.trav), plan: Math.round(q.plan.x), x: Math.round(q.last[0]) });
    const s = at(200, 0.6, 60), up = at(200, 0.6, 0); o.slant = brief(s); o.up = brief(up);
    { let k = -1; for (let i = 1; i < s.P.length; i++) if (Math.sign(s.P[i][2]) !== Math.sign(s.P[i - 1][2])) { k = i; break; } const a = s.P[k - 1], b = s.P[k]; o.turn = { a: Math.atan2(Math.abs(a[2]), -a[3]), b: Math.atan2(Math.abs(b[2]), -b[3]), speed: [a[6], b[6]], edge: Math.min(b[0] - b[5], W - b[0] - b[5]) }; }
    o.in = s.P.slice(0, -1).every(p => p[0] >= p[5] - 1.6 && p[0] <= W - p[5] + 1.6);
    o.flat = brief(at(200, 0.8, 90)); o.shallow = brief(at(200, 0.8, 80)); o.off = brief(at(200, 0.6, 60, { 'bulb.sides': false }));
    o.one = brief(at(200, 0.8, 80, { 'bulb.bounces': 1 })); o.six = brief(at(200, 0.8, 80, { 'bulb.bounces': 12 })); use({});
    { const G = again(); free(); LF.cast('p', 'bulb', 200, H * 0.8); free(); const d = G.shots[0]; LF.step(0.8); LF.launch('p', 0.94, -0.34); let n = 0; while (d.offN !== 2 && n++ < 2000) LF.step(1 / 60); const h = put('b', 'hand', d.vx > 0 ? 270 : 130, d.y - 60); const was = d.offN; n = 0; while (d.held == null && G.shots.includes(d) && n++ < 900) LF.step(1 / 60); while (d.held != null && n++ < 1800) LF.step(1 / 60); o.hand = { was, now: d.offN, own: d.own, flew: G.shots.includes(d) }; }
    { const G = again(); free(); LF.cast('p', 'bulb', 300, H * 0.88); free(); const d = G.shots[0]; LF.step(0.8); const y0 = d.y, bow = Array.from({ length: 13 }, (_, i) => { const u = i / 12 * 1.2; return { x: 300 + 120 * (1 - Math.cos(u)), y: y0 - 120 * Math.sin(u) }; }), c = LF.curveOf(bow, d, 'p'), plan = LF.bulbPath(d.x, d.y, c.ux, c.uy, c.cv && { ...c.cv }), z = plan[plan.length - 1]; LF.launch('p', c.ux, c.uy, c.cv); const q = fly(G, d); const i = q.P.findIndex((p, i) => i && Math.sign(p[2]) !== Math.sign(q.P[i - 1][2])), h = p => Math.atan2(p[2], -p[3]); o.curve = { cv: !!c.cv, sides: q.sides, plan: Math.round(z.x), x: Math.round(q.P[q.P.length - 1][0]), before: i > 0 && +(h(q.P[i - 1]) - h(q.P[0])).toFixed(3), after: i > 0 && +(h(q.P[Math.min(q.P.length - 1, i + 40)]) - h(q.P[i])).toFixed(3), foe: q.foe }; }
    { const G = again(), a0 = -50 * Math.PI / 180, z = LF.bulbPath(60, H * 0.75, Math.sin(a0), -Math.cos(a0)).find(p => p.y < H * 0.3), w = foeWall(z.x, 0.3, 500, 9), d0 = (() => { free(); LF.cast('p', 'bulb', 60, H * 0.75); free(); return G.shots[0]; })(); LF.step(0.8); const a = -50 * Math.PI / 180; LF.launch('p', Math.sin(a), -Math.cos(a)); const q = fly(G, d0); o.wall = { sides: q.sides, on: q.on, foe: q.foe, hp: w.hp }; }
    return o;
  });
  check('thrown at a slant it comes off the sides and gets to their end', r.slant.sides >= 1 && r.slant.foe > 0, r.slant);
  check('...at the angle it came in, as fast, and never out of the arena', Math.abs(r.turn.a - r.turn.b) < 0.01 && Math.abs(r.turn.speed[0] - r.turn.speed[1]) < 0.5 && r.in, r.turn);
  check('...farther to fly, so more grown: it hits harder than one thrown straight from there', r.slant.trav > r.up.trav * 1.5 && r.slant.foe > r.up.foe * 0.5 && r.up.sides === 0, [r.slant, r.up]);
  check('...where its aim line says', Math.abs(r.slant.plan - r.slant.x) < 12, r.slant);
  check('it comes off three sides at most: the fourth it reaches, it bursts on', r.shallow.sides === 3 && r.shallow.foe === 0 && r.shallow.on === 'edge' && r.flat.sides === 3 && r.flat.foe === 0, [r.shallow, r.flat]);
  check('...where its aim line ends', Math.abs(r.shallow.plan - r.shallow.x) < 12, r.shallow);
  check('At most this many times: one, or enough to get there', r.one.sides === 1 && r.one.on === 'edge' && r.six.sides > 3 && r.six.foe > 0, [r.one, r.six]);
  check('thrown back by a rubber hand, it starts the count again', r.hand.was === 2 && r.hand.own === 'b' && r.hand.now === 0, r.hand);
  check('a curving one comes off a side and goes on curving, the other way round', r.curve.cv && r.curve.sides >= 1 && r.curve.before * r.curve.after < 0 && Math.abs(r.curve.plan - r.curve.x) < 14, r.curve);
  check('off a side into a wall: it bursts there', r.wall.sides >= 1 && r.wall.foe === 0 && r.wall.hp < 500, r.wall);
  check('with Comes off the sides off, it bursts on one', r.off.sides === 0 && r.off.foe === 0 && r.off.on === 'edge', r.off);
}

// ---------- 9. it rolls and bounces along (the owner, 2026-12-30: "make it look like it's rolling... kind of bouncy rather than just like kind of floating"): looks only ----------
if (want(9)) {
  const r = await E(() => {
    const o = {}, go = (more, ux = 0, x = 100, y = 0.93) => { use(more); const G = again(), d = toss('p', x, y, 3, 'bulb', ux), P = [], way = []; let n = 0; while (G.shots.includes(d) && n++ < 900) { LF.step(1 / 60); const L = LF.shotLook(d), q = L.pose; P.push({ z: L.z, s: L.s, sq: q.sq, roll: q.roll, slap: q.slap, wob: q.wob, trav: d.trav, up: L.z - L.s * 1.1 * q.sq, side: d.sideT != null && G.t - d.sideT < 0.05 }); way.push([+d.x.toFixed(3), +d.y.toFixed(3), d.dmg]); } return { P, way: JSON.stringify(way), foe: 5000 - G.b.hp }; };
    const a = go({}), flat = go({ 'bulb.hop': 0 }), high = go({ 'bulb.hop': 1.8 }), slow = go({ 'bulb.hopT': 0.88 }), side = go({}, 1.6, 200, 0.7); use({});
    const lands = q => q.P.filter((e, i) => i && e.up < 0.01 && q.P[i - 1].up >= 0.01).length, top = q => Math.max(...q.P.map(e => e.up));
    o.slip = Math.max(...a.P.map((e, i) => i ? Math.abs((e.roll - a.P[i - 1].roll) * e.s * 1.1 - (e.trav - a.P[i - 1].trav)) : 0)); o.turns = +(a.P[a.P.length - 1].roll / 6.283).toFixed(1);
    o.low = Math.min(...a.P.map(e => e.up)); o.lands = [lands(a), lands(flat), lands(slow)]; o.top = [top(a), top(flat), top(high)].map(v => +v.toFixed(1)); o.sq = [Math.min(...a.P.map(e => e.sq)), Math.max(...a.P.map(e => e.sq))].map(v => +v.toFixed(2));
    o.down = a.P.filter(e => e.sq < 0.8).every(e => e.up < 0.01); o.jump = +Math.max(...a.P.map((e, i) => i ? Math.abs(e.z - a.P[i - 1].z) : 0)).toFixed(1); o.wob = [Math.max(...a.P.map(e => e.wob)), Math.min(...a.P.slice(30).map(e => e.wob))].map(v => +v.toFixed(2));
    o.same = a.way === flat.way && a.way === high.way && a.foe === flat.foe && a.foe === high.foe; o.foe = a.foe; o.slap = side.P.filter(e => e.side).map(e => +e.slap.toFixed(2))[0]; o.noSlap = Math.max(...a.P.map(e => Math.abs(e.slap)));
    { const G = again(); put('p', 'bulb', 100, LF.H * 0.8); const d = G.shots[0], Z = []; for (let i = 0; i < 90; i++) { LF.step(1 / 60); if (i > 40) { const L = LF.shotLook(d); Z.push(Math.abs(L.z - L.s * 1.1 * L.pose.sq)); } } o.sits = Math.max(...Z); }
    return o;
  });
  check('it rolls: over and over, by just as much ground as it covers', r.slip < 0.12 && r.turns > 5, [r.slip, r.turns]);
  check('it bounces as it rolls: up off the floor and down onto it again and again, never into it', r.lands[0] >= 7 && r.top[0] > 12 && r.low > -0.01, [r.lands, r.top, r.low]);
  check('...flattened as it lands, stretched as it leaps, and never with a jump', r.sq[0] < 0.7 && r.sq[1] > 1.08 && r.down && r.jump < 6, [r.sq, r.jump]);
  check('...its vines shaking from each landing, then lying still', r.wob[0] === 1 && r.wob[1] < 0.1, r.wob);
  check('off a side it is flattened against it', r.slap > 0.5 && r.noSlap === 0, [r.slap, r.noSlap]);
  check('It bounces this high: 0 rolls flat, more goes higher; A bounce takes: twice as long, half as many', r.top[1] < 0.01 && r.lands[1] === 0 && r.top[2] > r.top[0] * 1.8 && Math.abs(r.lands[2] - r.lands[0] / 2) <= 1, [r.top, r.lands]);
  check('...and only looks: it goes the same way and hits as hard, whatever they are', r.same && r.foe > 0, r.foe);
  check('waiting, it sits on the floor', r.sits < 0.01, r.sits);
}

// ---------- 5. drawn with a finger, thrown with a finger; the bot; its card ----------
if (want(5)) {
  await E(() => { again(); LF.showScr('arena'); LF.manual(false); free(); });
  const at = await E(() => ({ w: innerWidth, H: innerHeight }));
  const cdp = await context.newCDPSession(page), touch = async (pts, ms = 12) => { for (const [i, q] of pts.entries()) { await cdp.send('Input.dispatchTouchEvent', { type: i ? 'touchMove' : 'touchStart', touchPoints: [{ x: q[0], y: q[1] }] }); await page.waitForTimeout(ms); } await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); };
  const S = await E(() => { LF.G.p.deck[LFSlots.home('bulb')] = 'bulb'; return LFSlots.SLOTS[LFSlots.home('bulb')].pts[0]; }).then(P => P.flatMap((q, i) => i ? Array.from({ length: 8 }, (_, j) => [0, 1].map(c => P[i - 1][c] + (q[c] - P[i - 1][c]) * (j + 1) / 8)) : [q]).map(q => [at.w / 2 + (q[0] - 0.5) * 90, at.H * 0.68 + (q[1] - 0.5) * 90]));
  await touch(S); await page.waitForTimeout(700);
  const d = await E(() => LF.G.shots.map(q => ({ el: q.el, own: q.own, st: !!q.staged })));
  check('its slot\'s shape by a real finger brings one up, waiting', d.length === 1 && d[0].el === 'bulb' && d[0].st, d);
  await touch(Array.from({ length: 8 }, (_, i) => [at.w / 2, at.H * 0.68 - 27 - i * 14]));   // (from the arrowhead's point, where it stands)
  await page.waitForTimeout(250);
  const g = await E(() => LF.G.shots.map(q => ({ el: q.el, st: !!q.staged, vy: q.vy, grow: q.grow }))); check('...and a hold, slide and let go sends it, growing', g.length === 1 && !g[0].st && g[0].vy < 0 && g[0].grow > 0, g);
  const b = await E(() => { const ys = []; let hit = 0; for (let i = 0; i < 10; i++) { again(i); const g = LF.G; LF.bot(true); for (const k in g.bot.deck) g.bot.deck[k] = false; g.bot.deck.bulb = true; g.b.lv.bulb = 3; LF.step(14); ys.push(...logs('stage').filter(e => e.own === 'b' && e.el === 'bulb').map(e => +(e.y / LF.H).toFixed(2))); hit += logs('hit').filter(e => e.own === 'b' || e.by === 'b' || e.dmg >= 70).filter(e => e.dmg >= 70).length; } return { n: ys.length, ys: ys.slice(0, 12), hit }; });
  const k = await E(() => { let n = 0, sides = 0; for (let i = 0; i < 8; i++) { again(i + 40); const g = LF.G; for (const x of [130, 200, 270]) put('p', 'wall', x, LF.H * 0.62, 9); LF.bot(true); for (const q in g.bot.deck) g.bot.deck[q] = false; g.bot.deck.bulb = true; LF.step(12); n += logs('botcast').filter(e => e.kind === 'bulb').length; sides += new Set(logs('side').filter(e => e.own === 'b').map(e => e.id)).size; } return { n, sides }; });
  check('...and off a side when your walls are in the way', k.sides >= 2, k);
  check('a bot that has one throws it from far back on its own side', b.n >= 5 && b.ys.every(y => y < 0.25) && b.hit >= 3, b);
}

// ---------- 6. how it looks ----------
if (want(6)) {
  await page.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 60000 }); await page.waitForFunction(() => LFArena3D.has('bulb') && LFArena3D.info().warmed, null, { timeout: 60000 });
  const fr = n => page.evaluate(n => new Promise(r => { const f = () => n-- > 0 ? requestAnimationFrame(f) : r(); f(); }), n);
  await E(() => { LF.showScr('arena'); again(); LF.step(1.6); for (const [x, g] of [[60, 0], [150, 0.33], [240, 0.66], [330, 1]]) { const d = toss('p', x, 0.72); d.grow = g; } }); await fr(4);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'bulb-sizes.png') });
  const v = await E(() => LF.G.shots.map(d => { const L = LF.shotLook(d); return [L.m, +L.s.toFixed(1), +L.pose.grow.toFixed(2), L.pose.go]; }));
  check('in 3D it is the owner\'s own model, bigger the more it has grown', v.length === 4 && v.every(q => q[0] === 'bulb') && v[0][1] < v[1][1] && v[1][1] < v[2][1] && v[2][1] < v[3][1], v);
  const c = await E(() => ({ pic: LF.ART ? LF.ART.bulb.length : null })); if (c.pic != null) check('it has its card', c.pic > 5000, c);
  await E(() => { again(); LF.step(1.6); const d = toss('p', 200, 0.6); run(d, LF.G); }); await fr(3);
}

// ---------- 7. a live duel: the guest's phone sees the host's slime, how much it has eaten, and its own ----------
if (want(7)) {
  const sleep = ms => new Promise(r => setTimeout(r, ms));
// a stand-in for PeerJS: two headless phones joined through this script, so an invite-link duel runs for real
const FAKE_PEER = () => {
  const ev = o => { o.h = {}; o.on = (e, f) => { (o.h[e] ||= []).push(f); return o; }; o.emit = (e, ...a) => { for (const f of o.h[e] || []) { try { f(...a); } catch (err) { console.error(String(err && err.stack || err)); } } }; };
  class Conn { constructor(peer) { ev(this); this.peer = peer; this.open = false; } send(d) { window.__bridge('send', JSON.stringify(d)); } close() { if (this.shut) return; this.shut = true; this.emit('close'); } }
  window.Peer = class { constructor(id) { ev(this); this.id = id || 'zz-guest-' + Math.random().toString(36).slice(2, 8); window.__peer = this; window.__bridge('reg', this.id).then(() => this.emit('open', this.id)); }
    connect(to) { const c = new Conn(to); window.__conn = c; window.__bridge('connect', this.id, to); return c; } destroy() {} reconnect() {} };
  window.__in = from => { const c = new Conn(from); window.__conn = c; window.__peer.emit('connection', c); };
  window.__open = () => { const c = window.__conn; c.open = true; c.emit('open'); };
  window.__data = s => { if (window.__conn) window.__conn.emit('data', JSON.parse(s)); };
};
const PEERS = {}, LINKED = new Map();

async function phone(ob, { viewport = { width: 390, height: 844 }, query = '', peer = false, muted = true } = {}) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 2, isMobile: viewport.width < 700, hasTouch: true });
  await context.addInitScript(levelOne);
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());   // offline: no web fonts, no PeerJS
  if (peer) {
    await context.exposeBinding('__bridge', async ({ page }, type, a, b) => {
      if (type === 'reg') { PEERS[a] = page; return; }
      if (type === 'connect') {
        const other = PEERS[b]; if (!other) return;
        LINKED.set(page, other); LINKED.set(other, page);
        await other.evaluate(f => window.__in(f), a);
        await Promise.all([page.evaluate(() => window.__open()), other.evaluate(() => window.__open())]);
        return;
      }
      if (type === 'send') { const other = LINKED.get(page); if (other) other.evaluate(s => window.__data(s), a).catch(() => {}); }
    });
    await context.addInitScript(FAKE_PEER);
  }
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
async function tap(t, sel) {
  const r = await t.page.evaluate(s => { const e = document.querySelector(s); if (!e) return null;
    const hit = () => { const r = e.getBoundingClientRect(), h = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return h && (h === e || e.contains(h)); };
    let moved = false; if (!hit()) { e.scrollIntoView({ block: 'center', behavior: 'instant' }); moved = true; }
    const r = e.getBoundingClientRect(); return { cx: r.left + r.width / 2, cy: r.top + r.height / 2, moved }; }, sel);
  if (!r) throw new Error('no ' + sel);
  if (r.moved) await sleep(30);
  await t.page.touchscreen.tap(r.cx, r.cy);
}

  const host = await phone(OB, { peer: true });
  await tap(host, '.nv[data-go="social"]'); await sleep(400); await tap(host, '#socS [data-act="duel"]');
  await host.page.waitForFunction(() => LF.net.state === 'link' && !document.getElementById('link').hidden, null, { timeout: 5000 });
  await host.page.fill('#lnName', 'Hosty'); await tap(host, '#lnGo');
  await host.page.waitForFunction(() => LF.link.state === 'waiting', null, { timeout: 5000 });
  const code = await host.page.evaluate( () => LF.link.code), guest = await phone(OB, { peer: true, query: '?duel=' + code });
  await guest.page.waitForFunction(() => LF.net.state === 'link' && !document.getElementById('link').hidden, null, { timeout: 5000 });
  await guest.page.fill('#lnName', 'Guesty'); await tap(guest, '#lnGo');
  let ok = true;
  try {
    await host.page.waitForFunction(() => LF.net.role === 'host' && LF.G.phase === 'play', null, { timeout: 12000 });
    await guest.page.waitForFunction(() => LF.net.role === 'guest' && LF.G.phase === 'play', null, { timeout: 6000 });
    await Promise.all([host.page, guest.page].map(p => p.waitForFunction(() => !(LF.G.gate > 0), null, { timeout: 9000 })));
  } catch (err) { ok = false; }
  check('two headless phones join a duel', ok);
  if (ok) {
    const at = (t, fn, arg) => t.page.evaluate(fn, arg), until = (t, fn) => t.page.waitForFunction(fn, null, { timeout: 8000, polling: 50 }).then(() => true, () => false);
    await at(host, () => { LF.bot(false); for (const s of ['p', 'b']) LF.G[s].slots = LF.G[s].slots.map(() => null); LF.cast('p', 'bulb', 200, LF.H * 0.86); });
    check('the host\'s bulb waits on the guest\'s phone, as a bulb', await until(guest, () => LF.G.shots.some(d => d.el === 'bulb' && d.own === 'b' && d.staged)));
    await at(guest, () => { window.seen = []; const f = () => { const d = LF.G.shots.find(d => d.el === 'bulb' && d.own === 'b' && !d.staged); if (d) { const L = LF.shotLook(d); seen.push([+d.grow.toFixed(3), +L.s.toFixed(2), L.pose.roll, L.z - L.bz]); } requestAnimationFrame(f); }; f(); });
    await at(host, () => LF.launch('p', 0, -1)); await sleep(2200);
    const g = await at(guest, () => seen), h = await at(host, () => { const d = LF.G.shots.find(d => d.el === 'bulb'); return d && d.grow; });
    check('...grows there as it flies, never shrinking, as much as on the host\'s', g.length > 20 && g.every((q, i) => !i || q[0] >= g[i - 1][0] && q[1] >= g[i - 1][1] - 0.01) && g[g.length - 1][0] > 0.3 && Math.abs(g[g.length - 1][0] - h) < 0.12, { first: g[0], last: g[g.length - 1], h });
    check('...rolling and bouncing there too', g.length > 20 && g[g.length - 1][2] > 12 && g.filter((q, i) => i && q[3] > 1 && g[i - 1][3] <= 1).length >= 3, g.length && [g[g.length - 1][2], Math.max(...g.map(q => q[3]))]);
    await sleep(3200); const f = await at(host, () => LF.G.log.filter(e => e.type === 'hit').map(e => e.dmg)); check('...and hits their end grown', f.length === 1 && f[0] >= 60, f);
    await at(guest, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); }); await at(host, () => { LF.G.b.slots = LF.G.b.slots.map(() => null); });
    await at(guest, () => LF.cast('p', 'bulb', 120, LF.H * 0.8));
    check('the guest\'s own comes up on both phones', await at(guest, () => LF.G.shots.some(d => d.el === 'bulb' && d.own === 'p')) && await until(host, () => LF.G.shots.some(d => d.el === 'bulb' && d.own === 'b' && d.staged)));
    await until(guest, () => LF.G.shots.some(d => d.el === 'bulb' && d.own === 'p' && d.staged && d.ghost == null));
    await at(guest, () => LF.netThrow(0, -1)); check('...and, thrown, grows on the host\'s', await until(host, () => LF.G.shots.some(d => d.el === 'bulb' && d.own === 'b' && !d.staged && d.grow > 0.2 && d.dmg > 24)));
    // off the sides, on both phones: the host's on a slant, then the guest's on a slant (what the guest sees of each, step by step)
    await until(host, () => !LF.G.shots.length); await until(guest, () => !LF.G.shots.length);
    const watch = own => at(guest, own => { window.way = []; window.wt = performance.now(); const f = () => { const d = LF.G.shots.find(d => d.el === 'bulb' && d.own === own && !d.staged); if (d) way.push([d.x, d.y, d.vx, LF.shotR(d), performance.now() - wt]); if (performance.now() - wt < 9000) requestAnimationFrame(f); }; f(); }, own);
    const read = () => at(guest, () => { let turns = 0, jump = 0, out = 0; for (let i = 1; i < way.length; i++) { const a = way[i - 1], b = way[i], dt = (b[4] - a[4]) / 1000; if (Math.sign(a[2]) !== Math.sign(b[2])) turns++; jump = Math.max(jump, Math.hypot(b[0] - a[0], b[1] - a[1]) - 175 * dt * 1.5); out = Math.max(out, b[3] - b[0], b[0] - (LF.C.W - b[3])); } return { n: way.length, turns, jump: +jump.toFixed(1), out: +out.toFixed(1) }; });
    await at(host, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); LF.G.log.length = 0; LF.cast('p', 'bulb', 200, LF.H * 0.7); }); await until(guest, () => LF.G.shots.some(d => d.el === 'bulb' && d.own === 'b' && d.staged)); await sleep(700);
    await watch('b'); await at(host, () => LF.launch('p', 0.85, -0.53)); await sleep(8200);
    const w1 = await read(), h1 = await at(host, () => LF.G.log.filter(e => e.type === 'side').length);
    check('one that comes off the sides does so on the guest\'s phone too, as often, without a jump', h1 >= 2 && w1.turns === h1 && w1.jump < 14 && w1.out < 5, { h1, w1 });
    await at(guest, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); }); await at(host, () => { LF.G.b.slots = LF.G.b.slots.map(() => null); LF.G.log.length = 0; });
    await at(guest, () => LF.cast('p', 'bulb', 200, LF.H * 0.7)); await until(guest, () => LF.G.shots.some(d => d.el === 'bulb' && d.own === 'p' && d.staged && d.ghost == null)); await sleep(700);
    await watch('p'); await at(guest, () => LF.netThrow(0.85, -0.53)); await sleep(8200);
    const w2 = await read(), h2 = await at(host, () => LF.G.log.filter(e => e.type === 'side').length);
    check('...and the guest\'s own', h2 >= 2 && w2.turns === h2 && w2.jump < 14 && w2.out < 5, { h2, w2 });
  }
  check('no page errors on either phone', !host.errors.length && !guest.errors.length, [host.errors, guest.errors]);
}

check('no page errors', errors.length === 0, errors);
console.log(`\n${pass} passed, ${fail} failed`);
await browser.close();
process.exit(fail ? 1 : 0);
