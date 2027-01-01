// Headless checks of the balance (js/balance.js) and of the fight that is built from it: every construct's numbers against the owner's almanac
// (2026-12-18, its cooldowns doubled, and a quarter off them all since 2026-12-19), both lifetimes, the fast second half, what the level between two things does, the reactions that were
// reworked with it (the Croaker's stomach, the 8 Ball's pull, the battery's charge, the laser), and cards switched off.
// Usage: node tests/balance.test.mjs [index.html]   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import { levelOne } from './level-one.mjs';
import path from 'path';
import os from 'os';
import '../js/balance.js';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.resolve(process.argv[2] || new URL('../index.html', import.meta.url).pathname);
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${!ok && detail !== '' ? '  — ' + JSON.stringify(detail) : ''}`); };
const near = (a, b, d = 0.011) => Math.abs(a - b) <= d;

const ALL = 0.75;   // what every card's cooldown is multiplied by (match.cdAll)
// The almanac. cd: in the first half of a match, before that. p: how long it waits to be sent, life: how long it lasts once out (null: no clock). Changed by the owner since: the 8 Ball pulls from being set down, and the Croaker has a lifetime
const ALMANAC = {
  spear: { hp: 50, dmg: 50, cd: 12, p: 10, life: null }, wall: { hp: 100, cd: 14, p: null, life: 14 }, crawler: { hp: 50, bite: 10, boom: 60, cd: 20, p: 5, life: null },
  hand: { hp: 60, cd: 24, p: null, life: 12, power: 1.2, speed: 1.5, cost: 33, costLd: 3.5 }, ball: { hp: 50, dmg: 20, cd: 8, p: 10, life: null, cost: 33, costLd: 3.5 }, bear: { hp: 65, dmg: 50, cd: 18, p: 12 },
  laser: { hp: 50, dmg: 90, cd: 28, p: null, life: 20, charge: 5, beam: 3, drain: 75, kObject: 3, kSpecimen: 3, kStructure: 2 }, mirror: { hp: 65, cd: 12, p: null, life: 5, laserK: 0.3 },
  battery: { hp: 50, charge: 150, cd: 12, p: null, life: 10 }, frog: { hp: 25, stomach: 100, cd: 16, p: 3, life: 14 }, well: { hp: 100, charge: 100, cd: 24, p: null, life: 7 },
  fungus: { hp: 60, sprout: 40, cd: 30, p: null, life: 75 },   // sprout: it comes up with 40% of its health and gets the rest as it spreads
  tree: { hp: 240, cd: 40, p: null, life: 75 },
  puffs: { hp: 60, dmg: 15, burst: 30, ammo: 3, reach: 0.55, cd: 28, p: 8, life: 14 },   // (not the almanac's: Claude's first numbers, 2026-12-19; its reach is the owner's)
  slime: { hp: 42, dmg: 38, grow: 2, meals: 0, heal: true, cd: 16, p: 10, life: null },   // (nor these: Claude's first numbers, 2026-12-21; twice as strong with each meal, under a star till then, is the owner's)
  crayon: { hp: 40, dmg: 46, hits: 3, fall: 0.6, cd: 20, p: 10, life: null },   // (nor these: Claude's first numbers, 2026-12-21; three hits, each less than the last, is the owner's)
  arc: { hp: 30, dmg: 36, scatter: true, jump: 70, hops: 3, fall: 0.7, edges: true, player: false, speed: 2.6, cd: 18, p: 10, life: null },   // (Claude's first numbers, 2026-12-29; fast, curving as a star does, and scattering through what stands close together, are the owner's)
  bulb: { hp: 20, dmg: 20, peak: 4, full: 0.9, hpOn: true, big: 3.2, wait: false, sides: true, bounces: 3, through: false, speed: 0.85, hop: 0.9, hopT: 0.44, cd: 16, p: 10, life: null },   // (Claude's first numbers, 2026-12-29; small as it leaves the hand, bigger and harder the longer it is on the field, and the sides, are the owner's)
  bunny: { hp: 40, dmg: 32, hop: 0.17, hits: 3, floor: 2.5, cd: 20, p: 10, life: null },   // (Claude's first numbers, 2026-12-22; hops all as long, and fire, are the owner's)
  elytra: { hp: 100, r: 48, arm: 0.4, gnaw: 12, shots: true, walkers: true, wells: true, both: false, drop: true, cd: 22, p: null, life: 14 },   // (Claude's first numbers, 2026-12-22; what it does is the owner's)
  duplicator: { hp: 100, cost: 50, costLd: 0.2, costLow: 0.04, ownLv: true, over: 0, most: 0, copyK: 1, gens: 3, both: true, shots: true, beams: true, walkers: true, wells: true, puffs: true, w: 42, cd: 24, p: null, life: 12 },   // (nor these: Claude's first numbers, 2026-12-21; both sides' things, from either side, into two, is the owner's)
  springtail: { hp: 20, dmg: 24, myc: false, own: false, cd: 4.5, cdOff: 2, p: 10, life: null },   // (nor these: 9 s, and half that on mycelium, are the owner's, 2027-01-01; the rest Claude's first numbers)
  octo: { hp: 55, cd: 24, reach: 200, hpK: 0.5, dmgK: 0.5, cdK: 0.5, wait: true, spot: true, p: 12, life: null },   // (nor these: Claude's first numbers, 2026-12-22; the three halves and the cooldown that waits are the owner's)
  rift: { radius: 72, hold: 15, warn: 0.8, reach: 1, flying: true, mine: false, cd: 34, p: 12 },   // (nor these: Claude's first numbers, 2026-12-22; that things are away for 15 s is the owner's)
  disco: { hp: 60, reach: 0.55, most: 0.75, fan: 60, power: 1.4, rays: 14, laserK: 0.3, cd: 18, p: null, life: 14 },   // (nor these: Claude's first numbers, 2026-12-21; a wide spread that reaches less far is the owner's)
  brick: { hp: 50, parts: 4, w: 0.3, both: false, run: true, burns: false, laserK: 0.5, cd: 7, p: null, life: null },   // (in the Tide Wall's place since 2027-01-01, each brick with its own health: the owner's. Its health is Claude's; its cooldown and no lifetime are what the owner had set for the Tide Wall)
  piranha: { hp: 50, dmg: 50, parts: 5, wide: 104, deep: 44, fan: 6, hunt: true, near: 90, turn: 300, burns: false, wetOn: true, wetSpeed: 1.5, wetDmg: 1.2, speed: 1.1, r: 7.5, long: 38, cd: 16, p: 10, life: null },   // (Claude's first numbers, 2027-01-01; a fifth smaller the same day, the owner; that many go at once, and what water does to them, are the owner's)
  plasma: { hp: 70, join: true, near: 56, wait: 0.3, most: 3, wideMost: 0.6, renew: true, w: 0.2, laserK: 1, cd: 14, p: null, life: 18 }   // (Claude's first numbers, 2026-12-30; two close together become one with the health of both is the owner's)
};

// ---------- 1. the numbers, as they are written down ----------
const B = globalThis.LFBalance, D = B.defaults();
for (const [id, a] of Object.entries(ALMANAC)) {
  const v = D.cards[id], bad = [];
  for (const [k, x] of Object.entries(a)) {
    if (k === 'p' || k === 'life') { const on = v[k === 'p' ? 'pOn' : 'lifeOn'] || false, s = v[k === 'p' ? 'pLife' : 'life']; if (x == null ? on : !on || s !== x) bad.push([k, x, on, s]); } else if (v[k] !== x) bad.push([k, x, v[k]]);
  }
  check(`${B.of(id).name}: the almanac's numbers`, !bad.length, bad);
}
check('a wall takes half of a laser\'s damage, a crawler eats 33 health a second and 2% slower a level, its acid lasts 2 to 7 s', D.cards.wall.laserK === 0.5 && D.cards.crawler.eat === 33 && D.cards.crawler.eatGap === 2 && !['feed', 'gnaw', 'sip', 'chew', 'eatLd'].some(k => k in D.cards.crawler) && D.cards.crawler.zoneMin === 2 && D.cards.crawler.zone === 7);
check('the second half of a match has half the cooldowns', D.match.clock === 120 && D.match.late === 60 && D.match.cdAll === ALL && D.match.cdEarly === 1 && D.match.cdLate === 0.5 && D.match.lateOn === true);
const odd = B.paths().filter(p => { const s = B.statOf(p), v = B.get(D, p); return s.type === 'bool' ? typeof v !== 'boolean' : !(Number.isFinite(v) && v >= s.min && v <= s.max && s.min < s.max && s.step > 0 && s.label && s.group in B.GROUPS); });
check(`every number (${B.paths().length}) has a name, a place and sensible limits`, B.paths().length > 250 && !odd.length && new Set(B.paths()).size === B.paths().length, odd);
// what comes from elsewhere is never trusted
const bad = B.clean({ name: 'x'.repeat(200), match: { clock: 1e9, nope: 1 }, cards: { spear: { hp: 'lots', dmg: -5, cd: null, on: 'no' }, dragon: { hp: 1 }, wall: 5 } });
check('a configuration from anywhere: what isn\'t right is left out, put inside its limits, and said', bad.cfg.name.length === 60 && bad.cfg.match.clock === 900 && bad.cfg.cards.spear.hp === 50 && bad.cfg.cards.spear.dmg === 0 && bad.cfg.cards.spear.cd === 12 && bad.cfg.cards.spear.on === true && !bad.cfg.cards.dragon && bad.problems.length === 8, bad.problems);
check('...whatever it is', [null, 5, 'x', [], { cards: [] }, { cards: { spear: null } }].every(x => B.hash(B.clean(x).cfg) === B.hash(D)));
const C2 = B.clean({ cards: { spear: { hp: 61.5 }, hand: { on: false } } }).cfg, P2 = B.pack(C2);
check('a configuration packs to what is different, and comes back the same', JSON.stringify(P2) === '{"spear.hp":61.5,"hand.on":false}' && B.hash(B.unpack(P2)) === B.hash(C2) && B.hash(C2) !== B.hash(D) && B.diff(D, C2).length === 2, P2);
const g = (id, gap) => B.gaps(D, id, 1)[0].at(gap);
check('levels apart: a bomb\'s hit and a hand\'s throw take 33% and 3.5 more for each level the other is above them', near(g('ball', 0), 33) && near(g('ball', 2), 40) && near(g('hand', 2), 40) && near(g('ball', -2), 26), [g('ball', 0), g('ball', 2)]);
check('...a crawler eats 2% slower, never under a fifth of its pace, and an 8 Ball\'s pull is a level less', near(g('crawler', 0), 33) && near(g('crawler', 5), 29.7) && near(g('crawler', -5), 36.3) && near(g('crawler', 60), 6.6) && g('well', 0) - g('well', 9) === 9, [g('well', 0), g('well', 9)]);
check('...and never below nothing, however far apart', [-999, 999].every(x => g('ball', x) >= 5 && g('ball', x) <= 100 && g('crawler', x) >= 0.5 && g('well', x) >= 3 && g('well', x) <= 45));
const lv = (id, k, n) => B.at(D, id, n).find(s => s.k === k).value;
check('levels grow them as before: 50, 55, 60, 66, then 6 a level', [1, 2, 3, 4, 5, 6].map(n => lv('spear', 'dmg', n)).join() === '50,55,60,66,72,78' && [1, 2, 3, 4].map(n => lv('wall', 'hp', n)).join() === '100,115,130,150', [1, 2, 3, 4, 5, 6].map(n => lv('spear', 'dmg', n)));

// ---------- 2. the fight ----------
const KS = Object.keys(ALMANAC), all = v => Object.fromEntries(KS.map(k => [k, v]));
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await ctx.addInitScript(levelOne);
await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
const page = await ctx.newPage(), errors = []; page.on('pageerror', e => errors.push(String(e.stack || e.message).slice(0, 300)));
const ob = { v: 9, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, clr: 1, mats: {}, lvl: all(1), own: all(1), bp: all(1) };
await page.addInitScript(ob => { if (!localStorage.getItem('labfighters')) localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 5, coins: 5000 } })); }, ob);
await page.goto(pathToFileURL(FILE).href); await page.waitForFunction(() => window.LF && LF.G);
const E = (f, a) => page.evaluate(f, a);
await E(() => {
  LF.showScr('arena'); LF.manual(true); LF.bot(false);
  window.fresh = () => { LF.reset(3); LF.manual(true); LF.bot(false); const G = LF.G; G.bot.sk = null; G.wait = 0; G.gate = 0; G.phase = 'play'; return G; };
  window.free = s => { LF.G[s].slots = LF.G[s].slots.map(() => null); };
  window.logs = (...k) => LF.G.log.filter(l => k.includes(l.type));
  window.use = over => { const cfg = LFBalance.defaults(); for (const k in over || {}) LFBalance.set(cfg, k, over[k]); LF.balanceSet('live', { cfg, src: 'a test' }); return cfg; };
  window.one = k => { const e = LF.things().find(q => q[0] === k); return e && e[1]; };
});

for (const k of KS) {
  if (k === 'rift') continue;      // its shard has no health and is not among the things in the arena: tests/rift.test.mjs
  const a = ALMANAC[k], still = a.p == null && a.life == null, first = a.p != null ? a.p : still ? B.get(D, k + '.life') : a.life, hp = k === 'tree' ? 60 : a.hp;   // (a tree starts as a sapling, with a quarter of it: tests/tree-wall.test.mjs)
  const r = await E(([k, T, still]) => {
    use(still ? { [k + '.lifeOn']: true } : {}); fresh();   // (one whose lifetime is off: with it switched on)
    const G = LF.G; LF.cast('p', k, 195, LF.H * 0.72); const o = one(k), hp = o && [o.hp, o.max, o.pow, o.cap], cd = G.p.slots.find(Boolean).dur, me = G.p.hp; LF.step(T - 0.15); const there = !!one(k), tl = there && one(k).tl; LF.step(0.35);
    return { hp, cd, there, tl, gone: !one(k), hurt: me - G.p.hp, foe: G.b.max - G.b.hp, left: [G.acids.length, G.shots.length, G.crawlers.length], ev: logs('expire', 'wellgone', 'boom', 'burst', 'snap').map(l => l.type) };
  }, [k, first, still]);
  const cd = a.cd * (a.cdOff || 1) * ALL;   // (a springtail's, on bare floor)
  check(`${B.of(k).name}: health ${hp}, cooldown ${cd} s`, r.hp && r.hp[0] === hp * (a.sprout || 100) / 100 && r.hp[1] === hp * (a.sprout || 100) / 100 && r.cd === cd && (a.charge == null || k === 'laser' || r.hp[2] === a.charge), r);
  check(`...left alone it is there for ${first} s, then gone, without a bang or a scratch`, r.there && near(r.tl, 0.15, 0.06) && r.gone && !r.hurt && !r.foe && !r.left.some(Boolean) && !r.ev.some(x => ['boom', 'burst', 'snap'].includes(x)), r);
}
let r = await E(() => { const G = fresh(); LF.cast('p', 'well', 195, LF.H * 0.6); LF.step(2); const a = one('well').tl, p = one('well').tp; LF.roll('p', 0, -1, LF.H * 0.2); LF.step(1); const b = one('well').tl; LF.step(3.8); const c = !!one('well'); LF.step(0.4); return { a, p, b, c, z: !!one('well') }; });
check('the 8 Ball has one clock, from being set down: 7 s, rolled or not', !r.p && near(r.a, 5, 0.05) && near(r.b, 4, 0.1) && r.c && !r.z, r);
r = await E(() => { const G = fresh(); LF.frog('p', 195, LF.H * 0.7); LF.step(2); const o = one('frog'), a = [o.tl, o.tp]; LF.lick('p', 0, -1); LF.step(1.5); const b = [o.tl, o.tp, o.st]; LF.step(12.2); const c = !!one('frog'); LF.step(0.6); return { a, b, c, z: !!one('frog'), ev: logs('expire').map(l => l.kind), hurt: G.b.max - G.b.hp }; });
check('sent once, the Croaker has 14 s more, then it is gone, quietly', r.a[1] === 1 && near(r.a[0], 1, 0.05) && r.b[1] === 0 && near(r.b[0], 12.5, 0.1) && r.b[2] === 'idle' && r.c && !r.z && r.ev.join() === 'frog' && !r.hurt, r);
r = await E(() => { const G = fresh(); LF.cast('p', 'spear', 195, LF.H * 0.8); LF.step(9); LF.launch('p', 0, -1); LF.step(2); return { on: G.shots.length, tl: G.shots[0] && G.shots[0].tl }; });
check('a star thrown in time flies on: it has no second clock', r.on === 1 && r.tl == null, r);
r = await E(() => { use({ 'wall.lifeOn': false, 'spear.pOn': false, 'spear.lifeOn': true, 'spear.life': 1 }); const G = fresh(); LF.cast('p', 'wall', 195, LF.H * 0.7); LF.cast('p', 'spear', 60, LF.H * 0.9); LF.step(30); const a = [!!one('wall'), !!one('spear')]; LF.launch('p', 0, -1); LF.step(1.2); const b = !!one('spear'); use(); return { a, b }; });
check('each clock can be switched on and off by itself', r.a[0] && r.a[1] && !r.b, r);

// the fast half
r = await E(() => { const G = fresh(); G.gdown = 0; G.clock0 = 120; G.clock = 60.6; LF.cast('p', 'wall', 195, LF.H * 0.7); const a = G.p.slots.find(Boolean).dur; LF.step(0.3); const b = G.p.slots.find(Boolean), b0 = [b.t, b.dur]; LF.step(0.5); const c = [b.t, b.dur]; free('p'); LF.cast('p', 'spear', 60, LF.H * 0.7); return { a, b0, c, star: G.p.slots.find(Boolean).dur, said: logs('fast').length, late: LF.late() }; });
check('with a minute left cooldowns are halved: the ones running too, and it is said once', r.a === 10.5 && r.b0[1] === 10.5 && r.c[1] === 5.25 && r.star === 4.5 && r.said === 1 && r.late, r);

r = await E(() => { const cfg = LFBalance.defaults(); LFBalance.set(cfg, 'match.lateOn', false); const G = fresh(); LF.useBalance(cfg); G.gdown = 0; G.clock0 = 120; G.clock = 60.3; LF.cast('p', 'wall', 195, LF.H * 0.7); LF.step(0.8); const b = G.p.slots.find(Boolean), out = [b.dur, LF.late(), logs('fast').length, G.clock < 60]; LF.useBalance(LFBalance.defaults()); return out; });
check('...and with the late cooldowns switched off, nothing changes at the minute', r[0] === 10.5 && !r[1] && r[2] === 0 && r[3], r);
r = await E(KS => { const go = all => { use({ 'match.cdAll': all }); return KS.map(k => { const G = fresh(); LF.cast('p', k, 195, LF.H * 0.72); const a = G.p.slots.find(Boolean).dur; G.b.lv[k] = 1; LF.cast('b', k, 195, LF.H * 0.28); return [a, G.b.slots.find(Boolean).dur, LF.statList(k).find(x => x[0] === 'Cooldown')[1]]; }); }, a = go(1), b = go(0.5); use(); return { a, b }; }, KS);
check('one number turns every card\'s cooldown, for both sides and on the card\'s page', r.a.every((x, i) => x[0] === ALMANAC[KS[i]].cd * (ALMANAC[KS[i]].cdOff || 1) && x[1] === x[0] && (x[2] === x[0] + ' s' || KS[i] === 'octo') && r.b[i][0] === x[0] / 2 && r.b[i][1] === x[0] / 2 && (r.b[i][2] === x[0] / 2 + ' s' || KS[i] === 'octo')), r);
r = await E(() => { const G = fresh(); G.gdown = 0; G.clock0 = 120; G.clock = 40; LF.step(0.1); const row = LF.statList('wall', 1).find(x => x[0] === 'Cooldown'); return [LF.late(), String(row && row[1])]; });
check('a card\'s page gives its own cooldown, whatever the last match had come to', r[0] && r[1] === '10.5 s', r);

// levels apart, in the fight
r = await E(() => [1, 3].map(lv => { const G = fresh(); G.b.lv.wall = lv; LF.cast('b', 'wall', 195, LF.H * 0.3); LF.ball('p', 195, LF.H * 0.6); const d = G.shots[0]; for (let i = 0; i < 200 && d.hp === 50; i++) LF.step(1 / 60); return d.hp; }));
check('a bomb off a wall of its level loses 33%, off one two levels higher 40%', near(r[0], 33.5) && near(r[1], 30), r);
r = await E(() => [1, 3].map(lv => { const G = fresh(); G.b.lv.wall = lv; LF.cast('b', 'wall', 195, LF.H * 0.35); LF.crawl('p', 195, LF.H * 0.6); const c = G.crawlers[0], w = G.b.walls[0]; let t0, t1; for (let i = 0; i < 1500 && !t1; i++) { LF.step(1 / 60); if (!t0 && c.st === 'feed') t0 = G.t; if (t0 && !G.b.walls.includes(w)) t1 = G.t; } return t1 - t0; }));
check('a crawler eats a wall of its level in 3 s, one two levels higher (130 health, 4% slower) in 4.1', near(r[0], 100 / 33, 0.05) && near(r[1], 130 / (33 * 0.96), 0.05), r);
r = await E(() => {   // whatever it eats, so much of its health goes every second. put: how each is set down; st: the state it is eaten in; f: where its health is
  const H = LF.H, food = { cannon: [() => LF.laser('b', 200, H * 0.35), G => G.lasers[0]], battery: [() => LF.battery('b', 200, H * 0.35), G => G.cells[0]], hand: [() => LF.hand('b', 200, H * 0.35), G => G.hands[0]], mushroom: [() => LF.fungus('b', 200, H * 0.35), G => G.fungi[0]], wall: [() => LF.castWall('b', 'wall', 200, H * 0.35), G => G.b.walls[0]] };
  const eat = (k, mine = 1, theirs = 1, part = 1) => {
    const G = fresh(); for (const q of ['laser', 'battery', 'hand', 'fungus', 'wall']) G.b.lv[q] = theirs; G.p.lv.crawler = mine; food[k][0](); LF.step(1.6); const o = food[k][1](G); if (o.r && k === 'hand') o.r = 1;   // (a reach of nothing: it can't catch the crawler)
    o.hp *= part; const hp0 = o.hp; LF.crawl('p', 200, o.y + 60); const c = G.crawlers[0]; let n = 0; while ((c.st === 'crawl' || c.st === 'climb') && n++ < 600) LF.step(1 / 60);
    const st = c.st, a = o.hp, t0 = G.t; LF.step(0.5); const rate = (a - o.hp) / (G.t - t0); n = 0; while (c.st === st && n++ < 1800) LF.step(1 / 60); return { st, hp0: +hp0.toFixed(1), rate: +rate.toFixed(1), secs: +(G.t - t0).toFixed(2), left: +Math.max(0, o.hp).toFixed(2), charge: +c.charge.toFixed(2) };
  };
  const o = {}; for (const k in food) o[k] = eat(k); o.high = eat('wall', 1, 10); o.low = eat('wall', 10, 1); o.same = eat('wall', 10, 10); o.half = eat('cannon', 1, 1, 0.5);
  { const G = fresh(); LF.laser('b', 200, H * 0.35); LF.step(1.6); const L = G.lasers[0]; LF.crawl('p', 200, L.y + 60); const c = G.crawlers[0]; let n = 0; while (c.st === 'crawl' && n++ < 600) LF.step(1 / 60); LF.step(0.75); c.st = 'gone'; LF.step(0.5); o.killed = { up: G.lasers.includes(L), hp: +L.hp.toFixed(1), max: L.max }; }
  return o;
});
check('it eats everything at the same pace: 33 health a second off a wall, a cannon, a battery, a hand and a mushroom alike', ['wall', 'cannon', 'battery', 'hand', 'mushroom'].every(k => near(r[k].rate, 33, k === 'mushroom' ? 2.5 : 1)), r);   // (the mushroom is still growing, and gets a little health with it)
check('so what has less health is gone sooner, all of it: a cannon and a battery (50) in 1.5 s, a hand (60) in 1.8, a wall (100) in 3', near(r.cannon.secs, 50 / 33, 0.06) && near(r.battery.secs, 50 / 33, 0.06) && near(r.hand.secs, 60 / 33, 0.06) && near(r.wall.secs, 100 / 33, 0.06) && ['wall', 'cannon', 'battery', 'hand', 'mushroom'].every(k => r[k].left <= 0.01), r);
check('what is hurt already goes sooner, and fills it less', near(r.half.secs, 25 / 33, 0.06) && near(r.half.charge, 0.25, 0.02) && near(r.cannon.charge, 0.5, 0.02), [r.half, r.cannon]);
check('a level 1 crawler eats a level 10 wall slower (18% less a second, of 270 health); a level 10 one eats a level 1 wall much faster, and one of its own level in the usual 3 s', near(r.high.rate, 33 * 0.82, 1) && near(r.high.secs, 270 / (33 * 0.82), 0.15) && r.low.secs < 1.1 && r.low.secs >= 0.49 && near(r.same.secs, 3, 0.1), [r.high, r.low, r.same]);
check('killed halfway, it leaves the cannon standing with the health it had left', r.killed.up && near(r.killed.hp, 25, 2) && r.killed.max === 50, r.killed);
r = await E(() => { const G = fresh(); LF.hand('p', 195, LF.H * 0.7); LF.step(1); LF.shoot('p', 195, LF.H * 0.88); const h = G.hands[0]; for (let i = 0; i < 300 && !logs('fling').length; i++) LF.step(1 / 60); return { hp: h.hp, f: logs('fling')[0], fast: G.shots[0] && G.shots[0].fast }; });
check('a rubber hand throws a star on 1.2 times as hard and 1.5 times as fast, for a third of its health', near(r.hp, 40.2) && r.f.dmg === 60 && r.fast === 1.5, r);

// the Croaker
r = await E(() => { const G = fresh(), H = LF.H, out = []; LF.frog('p', 195, H * 0.62); const o = G.frogs[0]; LF.step(0.4); for (const k of ['crawler', 'bear']) { free('b'); LF.cast('b', k, 195, H * 0.42); const q = (k === 'bear' ? G.bears : G.crawlers).slice(-1)[0]; LF.step(0.1); LF.lick('p', q.x - o.x, q.y - 6 - o.y, o); LF.step(1.6); out.push([k, o.gut, G.frogs.length]); } return { out, max: o.gutMax, hurt: G.p.max - G.p.hp, foe: G.b.max - G.b.hp }; });
check('the Croaker\'s stomach holds 100: a crawler of 50 leaves 50, then a bear of 65 is eaten and it bursts', r.max === 100 && r.out[0][1] === 50 && r.out[0][2] === 1 && r.out[1][1] < 0.001 && r.out[1][2] === 0 && !r.hurt && !r.foe, r);
r = await E(() => { const go = k => { const G = fresh(), H = LF.H; LF.frog('p', 195, H * 0.62); const o = G.frogs[0]; LF.step(0.4); LF.cast('b', k, 195, H * 0.42); const q = G.shots[0]; LF.lick('p', q.x - o.x, q.y - 13 - o.y, o); LF.step(1.6); return [G.frogs.length, G.shots.length, o.gut]; }; return { bomb: go('ball'), star: go('spear') }; });
check('a bomb it catches blows it up; a star it can\'t catch at all', r.bomb[0] === 0 && r.bomb[1] === 0 && r.star[0] === 1 && r.star[1] === 1 && r.star[2] === 100, r);

// the 8 Ball
const drag = (bl, ol) => E(([bl, ol]) => {   // each by itself, 62 from the ball at rest: how much nearer it is after 0.25 s
  const out = {}, H = LF.H;
  for (const k of ['wall', 'laser', 'mirror', 'battery', 'spear', 'crawler']) {
    const G = fresh(); G.p.lv.well = bl; for (const q in G.b.lv) G.b.lv[q] = ol;
    LF.well('p', 195, H * 0.6); LF.step(0.1); LF.roll('p', 0, -1, H * 0.22); LF.step(1.4);
    const w = G.wells[0]; LF.cast('b', k, w.x + 10, w.y - 61); const at = () => { const e = LF.heavies().find(e => e.o.own === 'b'); return Math.hypot(e.x - w.x, e.y - w.y); }, a = at(); LF.step(0.25); out[k] = Math.round((a - at()) * 10) / 10;
  }
  return out;
}, [bl, ol]);
const even = await drag(1, 1), hard = await drag(1, 10), easy = await drag(10, 1);
check('an 8 Ball pulls everything that stands: walls, cannons, mirrors, batteries, and what waits to be sent', Object.values(even).every(x => x > 3), even);
check('...higher level things less, a higher level ball more', Object.keys(even).every(k => hard[k] > 0 && hard[k] < even[k] && easy[k] >= even[k]) && Object.keys(even).filter(k => easy[k] > 1.1 * even[k]).length >= 5, { hard, even, easy });
r = await E(() => { const G = fresh(), H = LF.H; LF.cast('p', 'wall', 195, H * 0.75); LF.well('b', 195, H * 0.4); LF.step(0.1); LF.roll('b', 0, 1, H * 0.2); LF.step(5); const w = G.p.walls[0]; return { y: w && w.y / H }; });
check('...but nothing is pulled off its own half', r.y >= 0.5, r);
r = await E(() => { const G = fresh(), H = LF.H; LF.hand('b', 195, H * 0.25); LF.step(0.8); LF.well('p', 195, H * 0.6); LF.step(0.1); LF.roll('p', 0, -1, H * 0.26); LF.step(3); return { hands: G.hands.length, wells: G.wells.length, ev: logs('crush').length }; });
check('a rubber hand that takes hold of it is crushed, and it rolls on', r.hands === 0 && r.wells === 1 && r.ev === 1, r);
r = await E(() => { const G = fresh(), H = LF.H, end = () => { const g = LF.beamPath(195, H * 0.8, 0, -1, null, { x: 195, y: H * 0.8, own: 'p', lv: 1 }), e = g[g.length - 1]; return e.x1; }, a = end(), out = [a]; for (const s of ['b', 'p']) { fresh(); LF.well(s, 240, H * 0.55); LF.step(0.1); LF.roll(s, 0, -1, 5); LF.step(1); out.push(end()); } return out; });
check('it bends their laser beam toward it, and leaves its own side\'s straight', near(r[0], 195, 0.5) && r[1] > 200 && near(r[2], 195, 0.5), r);
r = await E(() => { const G = fresh(); LF.well('p', 195, LF.H * 0.6); LF.step(0.1); LF.roll('p', 0, -1, 40); LF.step(2); const w = G.wells[0]; return { pow: w.pow, cap: w.cap }; });
check('its charge of 100 runs down as it pulls', r.cap === 100 && r.pow < 90 && r.pow > 60, r);

// the laser and the battery
const shot = (k) => E(k => { const G = fresh(), H = LF.H; LF.battery('p', 60, H * 0.8); free('p'); LF.laser('p', 100, H * 0.8); free('p'); const c = G.lasers[0]; LF.step(1); LF.aim('p', 0, -1); let o = null; const t0 = G.t; for (let i = 0; i < 700 && c.st !== 'fire'; i++) { LF.step(1 / 60); if (!o && k && G.t - t0 > 4.4) { LF.cast('b', k, 100, H * 0.3); o = one(k); } } const t1 = G.t, hp = o && o.hp, foe = G.b.hp, pow = G.cells[0].pow; for (let i = 0; i < 300 && c.st === 'fire'; i++) LF.step(1 / 60); return { charge: t1 - t0, beam: G.t - t1, took: hp - (o ? Math.max(0, o.hp) : 0), dealt: foe - G.b.hp, pow: [pow, G.cells[0] && G.cells[0].pow] }; }, k);
r = await shot(null); check('a laser charges 5 s, burns 3 s, takes 75 of the battery\'s 150 and does 90', near(r.charge, 5, 0.1) && near(r.beam, 3, 0.1) && r.pow[0] === 150 && near(r.pow[1], 75, 0.5) && near(r.dealt, 90, 0.5), r);
r = await shot('wall'); check('a wall stands it: twice as a structure, half as a wall, 90 of its 100', near(r.took, 90, 2) && r.dealt === 0, r);
await E(() => { LF.CARDS.laser.selfHit = false; }); r = await shot('mirror'); await E(() => { LF.CARDS.laser.selfHit = true; }); check('a mirror in its way wears by 0.3 of it: 27 of its 65', near(r.took, 27, 1.5), r);
r = await shot('bear'); check('a water bear takes three times: gone before the beam is', r.took === 65, r);
r = await E(() => { const G = fresh(), H = LF.H; LF.battery('b', 195, H * 0.35); LF.ball('p', 195, H * 0.6); const c = G.cells[0]; for (let i = 0; i < 200 && c.hp === 50; i++) LF.step(1 / 60); return { hp: c.hp, pow: c.pow }; });
check('a battery\'s health and its charge are two things: a bomb takes 20 health and none of the charge', r.hp === 30 && r.pow === 150, r);

// switched off
r = await E(() => { use({ 'hand.on': false }); const G = fresh(), o = { mine: LF.cast('p', 'hand', 195, LF.H * 0.7), theirs: LF.cast('b', 'hand', 195, LF.H * 0.3), star: LF.cast('p', 'spear', 60, LF.H * 0.7), deck: G.bot.deck.hand, slots: G.p.slots.filter(Boolean).length }; use(); o.back = (fresh(), LF.cast('p', 'hand', 195, LF.H * 0.7)); return o; });
check('a card switched off can\'t be made by anyone, the bot included, and costs no cooldown', !r.mine && !r.theirs && r.star && !r.deck && r.slots === 1 && r.back, r);

r = await E(() => { const see = () => !!document.querySelector('.hcell[data-k="hand"]'); use({ 'hand.on': false }); fresh(); LF.showScr('build'); const a = see(); use(); fresh(); LF.showScr('build'); const b = see(), l = LF.ob.lvl.hand, own = LF.ob.own.hand; LF.showScr('arena'); return [a, b, l, own]; });
check('...it isn\'t in the Lab, and it is still yours (everywhere else: tests/switched-off)', r.join() === 'false,true,1,1', r);

// one balance to a match, and a newer one after it
r = await E(() => { const cfg = LFBalance.defaults(); LFBalance.set(cfg, 'spear.hp', 77); cfg.name = 'Newer'; LF.prog.practice(); LF.manual(true); const a = LF.CARDS.spear.hp[0]; LF.balanceSet('live', { cfg, src: 'version 2' }); const b = LF.CARDS.spear.hp[0]; LF.prog.practice(); const c = LF.CARDS.spear.hp[0]; LF.balanceSet('live', { cfg: LFBalance.defaults(), src: 'built in' }); LF.prog.practice(); return [a, b, c, LF.CARDS.spear.hp[0]]; });
check('published mid-match, a newer balance waits for the next match', r.join() === '50,50,77,50', r);
r = await E(() => { const cfg = LFBalance.defaults(); LFBalance.set(cfg, 'spear.hp', 88); LF.balanceSet('test', { cfg, src: 'test' }); LF.prog.practice(); const a = [LF.CARDS.spear.hp[0], document.getElementById('foeN').textContent]; LF.reset(3); LF.balanceSet('test', null); LF.prog.practice(); return [a, LF.CARDS.spear.hp[0], document.getElementById('foeN').textContent]; });
check('testing numbers are for practice, and it says so', r[0][0] === 88 && /test/.test(r[0][1]) && r[1] === 50 && !/test/.test(r[2]), r);
// the words on the cards come from the same numbers
r = await E(() => { const cfg = LFBalance.defaults(); LFBalance.set(cfg, 'mirror.hp', 91); LFBalance.set(cfg, 'mirror.life', 8); const has = () => JSON.stringify(LF.statList('mirror')), a = has(); LF.useBalance(cfg, 'a test'); const b = has(); LF.useBalance(LFBalance.defaults(), 'built in'); return [a, b]; });
check('a card\'s own page shows the numbers it is played with', /65/.test(r[0]) && /\b5\b/.test(r[0]) && /91/.test(r[1]) && /\b8\b/.test(r[1]), r);

check('no page errors', !errors.length, errors);
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
