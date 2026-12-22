// Headless checks for the Duplicator (the owner, 2026-12-21: "it can duplicate objects that pass through it on either side, so enemies and yours. Just turns it into 2", and "make the duplication feel natural").
// Chrome headless shell, no windows.
// Usage: node tests/duplicator.test.mjs [path/to/index.html] [screenshotDir]   (ONLY=1,3 runs just those sections)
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
const near = (a, b, e = 0.5) => Math.abs(a - b) <= e, SHOTS = process.argv[3];
const browser = await chromium.launch({ executablePath: process.env.CHROME_SHELL || EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog', 'well', 'puffs', 'fungus', 'tree', 'slime', 'crayon', 'springtail', 'duplicator'];
const all = v => Object.fromEntries(KS.map(k => [k, v]));
const OB = { v: 9, clr: 1, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: { Na: 20, Cl: 20, Si: 6, O: 12, H: 20, F: 4, C: 20, Ag: 4, Li: 4 }, copies: all(0), lvl: all(1), own: all(1), bp: all(1) };

const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
await context.addInitScript(levelOne);
await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
const page = await context.newPage(), errors = [];
page.on('pageerror', e => errors.push(e.message));
await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob: s, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000, claimed: { lab1: 1 } } })); } }, OB);
await page.goto(pathToFileURL(FILE).href + (want(5) ? '?a3' : ''));   // (in 3D for how it looks)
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


await E(() => {
  window.logs = t => LF.G.log.filter(e => e.type === t);
  window.dup = (s, x, y, lv = 10, hp) => { free(); LF.G[s].lv.duplicator = lv; LF.dup(s, x, LF.H * y); free(); const o = LF.G.dups[LF.G.dups.length - 1]; if (hp) o.hp = o.max = hp; LF.step(0.7); return o; };
  window.toss = (s, el, x, y, lv = 1, a = 0) => { const G = LF.G; free(); G[s].lv[el] = lv; LF.cast(s, el, x, LF.H * y); free(); const d = G.shots[G.shots.length - 1]; LF.step(0.8); d.x = x; if (d.staged) LF.launch(s, a, s === 'p' ? -1 : 1); return d; };
  window.steps = (n, f) => { for (let i = 0; i < n; i++) { LF.step(1 / 60); if (f && f(i) === false) return i; } return n; };
  LF.CARDS.springtail.myc = false;
});

// ---------- 1. what is thrown, from either side, whoever's it is ----------
if (want(1)) {
  const r = await E(() => { const o = []; for (const own of ['p', 'b']) for (const s of ['p', 'b']) for (const el of ['spear', 'ball', 'slime', 'crayon', 'springtail']) {
    LF.CARDS.springtail.myc = false; const G = again(); dup(own, 200, 0.5, 10, 5000); const d = toss(s, el, 200, s === 'p' ? 0.75 : 0.25, 10), y0 = d.y, id = d.id; let most = 0, jump = 0, gap = 0, side = 0, last = {}, same = true;
    steps(240, () => { const L = G.shots.filter(q => q.el === el); most = Math.max(most, L.length); for (const q of L) { const p = last[q.id]; if (p) jump = Math.max(jump, Math.hypot(q.x - p[0], q.y - p[1])); last[q.id] = [q.x, q.y]; }
      if (L.length === 2) { gap = Math.max(gap, Math.abs(L[0].x - L[1].x)); side = Math.max(side, Math.abs((L[0].x + L[1].x) / 2 - 200)); if (Math.abs(L[0].y - L[1].y) > 6 || L[0].dmg !== L[1].dmg || L[0].own !== L[1].own) same = false; } });
    o.push({ own, s, el, most, jump: +jump.toFixed(1), gap: +gap.toFixed(1), n: logs('duplicate').length, same, foe: 5000 - G[s === 'p' ? 'b' : 'p'].hp}); } return o; });
  check('everything thrown comes out as two, once: yours and theirs, through yours and theirs, up and down', r.every(q => q.most === 2 && q.n === 1), r.filter(q => q.most !== 2 || q.n !== 1));
  check('...the two of them side by side and as good as each other', r.every(q => q.same || q.el === 'crayon') && r.every(q => q.gap >= 25 && q.gap < 60), r.map(q => [q.el, q.gap, q.same]).slice(0, 5));
  check('...parting smoothly, never with a jump', r.every(q => q.jump < 22), Math.max(...r.map(q => q.jump)));
  const twice = await E(() => ['spear', 'springtail'].map(el => { LF.CARDS.springtail.myc = false; const a = again(); toss('p', el, 200, 0.75, 10); steps(360); const one = 5000 - a.b.hp; const G = again(); dup('p', 200, 0.5, 10, 5000); toss('p', el, 200, 0.75, 10); steps(360); return [one, 5000 - G.b.hp]; }));
  check('...and both land: twice the damage', twice.every(([a, b]) => a > 0 && b >= 1.9 * a), twice);
  const e = await E(() => { const o = []; for (const x of [50, 350]) for (const dx of [-16, 0, 16]) for (const a of [-0.5, 0, 0.5]) { const G = again(); dup('p', x, 0.5, 10, 5000); const p = G.dups[0], d = toss('p', 'spear', 200, 0.72); d.x = p.x + dx - a * (0.72 - 0.5) * LF.H; d.vx = a * Math.abs(d.vy); let lo = 999, hi = -999, bad = false; const n = logs('duplicate').length; steps(200, () => { for (const q of G.shots) { lo = Math.min(lo, q.x); hi = Math.max(hi, q.x); if (!isFinite(q.x + q.y)) bad = true; } }); o.push([x, dx, a, Math.round(lo), Math.round(hi), bad, logs('duplicate').length]); } return o; });
  check('beside a side of the arena neither half is put into it', e.every(q => !q[5] && q[3] >= -2 && q[4] <= 402) && e.filter(q => q[6]).length > 8, e.filter(q => q[5] || q[3] < -2 || q[4] > 402));
  const m = await E(() => { const G = again(); dup('p', 200, 0.5, 10, 5000); toss('p', 'spear', 270, 0.75); steps(200); const wide = logs('duplicate').length; const g = again(); dup('p', 200, 0.55, 10, 5000); dup('p', 200, 0.42, 10, 5000); toss('p', 'spear', 200, 0.75); let most = 0; steps(200, () => { most = Math.max(most, g.shots.length); }); return { wide, most }; });
  check('past its end it does nothing; two in a row make four', m.wide === 0 && m.most === 4, m);
}

// ---------- 2. what walks and rolls: crawlers, bears, 8 Balls, Hazard Puffs ----------
if (want(2)) {
  const c = await E(() => { const o = []; for (const s of ['p', 'b']) { const G = again(); dup('p', 200, 0.5, 10, 5000); LF.crawl(s, 200, LF.H * (s === 'p' ? 0.8 : 0.2)); free(); let most = 0, jump = 0, gap = 0, last = {}; steps(900, () => { most = Math.max(most, G.crawlers.length); for (const q of G.crawlers) { const p = last[q.id]; if (p) jump = Math.max(jump, Math.hypot(q.x - p[0], q.y - p[1])); last[q.id] = [q.x, q.y]; } if (G.crawlers.length === 2) gap = Math.max(gap, Math.abs(G.crawlers[0].x - G.crawlers[1].x)); }); o.push({ s, most, gap, jump, n: logs('duplicate').length, foe: 5000 - G[s === 'p' ? 'b' : 'p'].hp }); } return o; });
  check('a crawler walks through and is two, either side\'s', c.every(q => q.most === 2 && q.n === 1 && q.gap >= 30 && q.jump < 8), c);
  const b = await E(() => { const G = again(); dup('b', 200, 0.45, 10, 5000); const o = put('p', 'bear', 200, LF.H * 0.6); LF.step(1.5); let n = 0; for (const q of G.bears) if (q.st !== 'walk') { q.st = 'walk'; q.ux = 0; q.uy = -1; } let most = 0; steps(1200, () => { most = Math.max(most, G.bears.filter(q => q.st !== 'gone').length); }); return { most, n: logs('duplicate').length, foe: 5000 - G.b.hp, had: !!o }; });
  check('a water bear too, and both get there', b.most === 2 && b.n === 1 && b.foe > 0, b);
  const w = await E(() => { const G = again(); dup('p', 200, 0.5, 10, 5000); const o = put('p', 'well', 200, LF.H * 0.72); LF.step(0.8); LF.roll('p', 0, -1, LF.H * 0.45); let most = 0, near = 99; steps(150, () => { const L = G.wells.filter(q => q.st === 'roll'); most = Math.max(most, L.length); if (L.length === 2) near = Math.hypot(L[0].x - L[1].x, L[0].y - L[1].y); }); return { st: o.st, y: o.y / LF.H, most, near, n: logs('duplicate').length }; });
  check('a rolling 8 Ball rolls through and is two', w.most === 2 && w.n === 1 && w.near > 20, w);
  const f = await E(() => { const o = {}; for (const z of [20, 300]) { const G = again(); dup('p', 200, 0.5, 10, 5000); const q = { id: G.nid++, own: 'p', x0: 200, y0: LF.H * 0.68, x1: 200, y1: LF.H * 0.35, x: 200, y: LF.H * 0.68, z, held: null, dur: 1.2 }; G.puffs.push(q); for (let i = 1; i < 40; i++) { q.y = LF.H * (0.68 - 0.33 * i / 40); q.z = z; LF.dupStep(1 / 60, true); } o[z] = [G.puffs.length, G.puffs.map(k => Math.round(k.x1))]; } return o; });
  check('a puff low enough goes through and is two, one flying over it stays one', f[20][0] === 2 && f[20][1][0] !== f[20][1][1] && f[300][0] === 1, f);
}

// ---------- 3. what it costs, its switches, and how it ends ----------
if (want(3)) {
  const r = await E(() => { const G = again(), o = dup('p', 200, 0.5), hp = o.hp; let n = 0; for (let i = 0; i < 12 && G.dups.length; i++) { toss('p', 'spear', 200, 0.7, 10); steps(80); n = logs('duplicate').length; } return { hp, n, cost: LF.CARDS.duplicator.cost, how: logs('dupgone').map(q => q.how), left: G.dups.length }; });
  check('each copy costs it health, and the last one uses it up', r.n === Math.round(r.hp / r.cost) && r.how.join() === 'spent' && !r.left, r);
  const lv = await E(() => { const c = l => { again(); const o = dup('p', 200, 0.5, 10, 5000); toss('p', 'spear', 200, 0.7, l); steps(80); return 5000 - o.hp; }; return [c(1), c(10), c(15), c(19)]; });
  check('...less for something of a lower level, more for a higher one', lv[0] < lv[1] && lv[1] === 50 && near(lv[2], 100, 1) && near(lv[3], 140, 1), lv);
  const ov = await E(() => { const f = (mine, its, el = 'spear') => { const G = again(); const o = dup('p', 200, 0.5, mine, 5000); let most = 0; const d = el === 'crawler' ? (G.b.lv.crawler = its, LF.crawl('b', 200, LF.H * 0.2), free(), null) : toss('p', el, 200, 0.7, its); steps(d ? 80 : 700, () => { most = Math.max(most, d ? G.shots.length : G.crawlers.length); }); const c = G.shots.find(q => q.copy) || G.crawlers.find(q => q.copy); return [most, Math.round(5000 - o.hp), logs('dupover').length, c ? c.lv : null]; };
    const r = { same: f(1, 1), six: f(1, 6), twenty: f(10, 20), low: f(10, 1), walks: f(1, 11, 'crawler') }; r.boom = (() => { const G = again(); dup('p', 200, 0.5, 10, 5000); G.b.lv.crawler = 1; LF.crawl('b', 200, LF.H * 0.2); free(); steps(900, () => G.crawlers.length < 2); const c = G.crawlers.find(q => q.copy); return c && [c.lv, c.boom === LF.CARDS.crawler.lv[9], G.crawlers.find(q => !q.copy).lv]; })(); use({ 'duplicator.over': 10 }); r.ten = f(1, 10); r.eleven = f(1, 11); use({ 'duplicator.ownLv': false }); r.keeps = f(1, 6); use({}); return r; });
  check('it copies a thing of any level, more dearly the higher it is, and the copy has its own level', ov.same.join() === '2,50,0,1' && ov.six.join() === '2,100,0,1' && ov.twenty[0] === 2 && ov.twenty[3] === 10 && ov.low[0] === 2 && ov.low[3] === 10 && ov.walks[0] === 2 && ov.boom.join() === '10,true,1', ov);
  check('...with a limit set, nothing that many levels above it; with its own level off, the copy keeps the thing\'s', ov.ten[0] === 2 && ov.eleven.slice(0, 3).join() === '1,0,1' && ov.keeps[3] === 6, ov);
  const re = await E(() => ['spear', 'ball', 'slime', 'crayon', 'springtail'].map(el => { LF.CARDS.springtail.myc = false; const G = again(); dup('p', 200, 0.5, 10, 5000); const d = toss('p', el, 200, 0.75, 15), was = d.dmg, hp = d.max; steps(200, () => G.shots.length < 2 ); const c = G.shots.find(q => q.copy); return [el, d.lv, d.dmg === was && d.max === hp, c && c.lv, c && c.dmg === LF.CARDS[el].lv[9], c && Math.abs(c.max - LF.CARDS[el].hp[9]) < 0.01]; }));
  check('a level 15 star, bomb, slime, crayon or springtail through a level 10 one: it stays as it was, and beside it is a true level 10', re.every(q => q[1] === 15 && q[2] && q[3] === 10 && q[4] && q[5]), re);
  const sw = await E(() => { const t = (set, s, el) => { use(set); LF.CARDS.springtail.myc = false; const G = again(); dup('p', 200, 0.5, 10, 5000); if (el === 'crawler') { LF.crawl(s, 200, LF.H * (s === 'p' ? 0.8 : 0.2)); free(); steps(700); } else { toss(s, el, 200, s === 'p' ? 0.72 : 0.28); steps(90); } return logs('duplicate').length; };
    const o = { theirs: t({ 'duplicator.both': false }, 'b', 'spear'), mine: t({ 'duplicator.both': false }, 'p', 'spear'), shots: t({ 'duplicator.shots': false }, 'p', 'spear'), walk: t({ 'duplicator.walkers': false }, 'p', 'crawler') }; use({ 'duplicator.copyK': 0.5 }); const G = again(); dup('p', 200, 0.5, 10, 5000); toss('p', 'spear', 200, 0.72, 10); let half = 0; steps(60, () => { if (G.shots.length === 2) half = G.shots[1].dmg / G.shots[0].dmg; }); use({ 'duplicator.most': 1 }); const g = again(); dup('p', 200, 0.5, 10, 5000); toss('p', 'spear', 200, 0.72); steps(60); const once = g.dups.length; use({}); return { ...o, half, once }; });
  check('its switches in the Balance Lab work', sw.theirs === 0 && sw.mine === 1 && sw.shots === 0 && sw.walk === 0 && near(sw.half, 0.5, 0.01) && sw.once === 0, sw);
  const cfg = await E(() => { const c = LFBalance.defaults(); LF.balanceSet('live', { cfg: c, src: 'a test' }); const G = again(); dup('p', 200, 0.6); const up = G.dups.length; LF.step(13); const o = { up, left: G.dups.length, how: logs('dupgone').length }; use({}); return o; });
  check('its time runs out', cfg.up === 1 && cfg.left === 0, cfg);
  const x = await E(() => { const G = again(); dup('p', 200, 0.6); const t = LF.targets().some(q => q.k === 'duplicator'); LF.lift(200, LF.H * 0.6); return { t, st: G.dups.length }; });
  check('it is one of the things on the floor, and it can be taken away', x.t && x.st === 0, x);
}

// ---------- 4. drawn, the bot, and the Lab ----------
if (want(4)) {
  const d = await E(() => { again(); free(); const pts = LF.GEST.duplicator[0].map(([u, v]) => ({ x: 180 + 70 * u, y: LF.H * 0.72 + 80 * v })); LF.release(pts); return { n: LF.G.dups.length, x: LF.G.dups[0] && LF.G.dups[0].x, slots: LF.G.p.slots.filter(Boolean).map(q => q.card) }; });
  check('a 2 stands one up where it was drawn', d.n === 1 && Math.abs(d.x - 180) < 14 && d.slots.join() === 'duplicator', d);
  const b = await E(() => { let casts = 0, copies = 0, own = 0; for (let k = 0; k < 14; k++) { LF.reset(3); LF.manual(true); LF.bot(true); const G = LF.G; G.bot.sk = null; G.wait = 0; G.phase = 'play'; G.gate = 0; for (const f of [G.p, G.b]) f.hp = f.max = 50000; G.bot.deck = { duplicator: 1, ball: 1 }; G.b.lv.duplicator = 10; steps(60 * 25); casts += logs('duplicator').filter(e => e.own === 'b').length; copies += logs('duplicate').length; own += logs('duplicate').filter(e => e.of === 'b').length; } LF.bot(false); return { casts, copies, own }; });
  check('the bot draws one, and throws through it', b.casts >= 4 && b.own >= 4, b);
  const s = await E(() => ({ rarity: LFRarity.of('duplicator'), lab: LF_CONFIG.labs.findIndex(l => l.cards.includes('duplicator')) + 1 }));
  check('it is a Variant, opened at Clearance 9', JSON.stringify(s.rarity).includes('Variant') && s.lab === 9, s);
}

// ---------- 7. a laser's beam ----------
if (want(7)) {
  await E(() => {
    // a cannon of side s at (x, y), fired straight at the other end (or at an angle a); what each side lost, and how its beam looked
    window.beamBy = (s, x, lv, o = {}) => { const G = LF.G; free(); G[s].lv.laser = lv; const was = new Set(G.lasers); LF.cast(s, 'laser', x, LF.H * (s === 'p' ? 0.78 : 0.22)); free(); const c = G.lasers.find(q => !was.has(q)); G[s].lv.battery = 20; LF.cast(s, 'battery', x < 200 ? x + 40 : x - 40, LF.H * (s === 'p' ? 0.8 : 0.2)); free(); LF.step(1.2);
      c.st = 'charge'; c.staged = false; c.t = 0; const a = o.a || 0, k = s === 'p' ? -1 : 1; c.ux = Math.sin(a); c.uy = k * Math.cos(a); c.pwr = 1; const hp = [G.p.hp, G.b.hp]; let twins = 0, off = null;
      steps(900, () => { if (c.trace && c.st === 'fire') { const T = c.trace.twins; twins = Math.max(twins, T.length); if (T[0]) { const L = T[0].segs[T[0].segs.length - 1], M = c.trace.segs[c.trace.segs.length - 1]; off = [+(L[2] - M[2]).toFixed(1), L[2]]; } if (o.each) o.each(c); } return c.st !== 'gone'; });
      return { p: hp[0] - G.p.hp, b: hp[1] - G.b.hp, twins, off, st: c.st, c }; };
    window.cut = r => { const { c, ...q } = r; return q; };
    window.quiet = more => use({ 'laser.drain': 0, ...more });
  });
  const one = await E(() => { quiet(); const o = {}; const G = again(); o.alone = cut(beamBy('p', 60, 10)); again(); const d = dup('p', 60, 0.5, 10, 5000); o.two = cut(beamBy('p', 60, 10)); o.cost = 5000 - d.hp; o.n = logs('duplicate').filter(q => q.what === 'laser').length; again(); dup('b', 60, 0.5, 10, 5000); o.theirs = cut(beamBy('b', 60, 10)); again(); dup('p', 60, 0.5, 10, 5000); o.high = cut(beamBy('p', 60, 15)); again(); o.high1 = cut(beamBy('p', 60, 15)); again(); dup('p', 60, 0.5, 10, 5000); o.low = cut(beamBy('p', 60, 1)); again(); o.low1 = cut(beamBy('p', 60, 1)); return o; });
  check('a laser through it goes on as two beams side by side, and both land', one.alone.b > 0 && one.alone.twins === 0 && one.two.twins === 1 && near(one.two.b, 2 * one.alone.b, 2) && Math.abs(one.two.off[0]) > 25 && Math.abs(one.two.off[0]) < 50, one);
  check('...the other side\'s too, the other way', one.theirs.twins === 1 && one.theirs.p > 1.9 * one.alone.b, one.theirs);
  check('...for the health of one copy, over the whole beam', near(one.cost, 50, 2) && one.n === 1, [one.cost, one.n]);
  check('a level 15 laser through a level 10 one: a level 10 beam beside it; a level 1 laser gets a level 10 one too', near(one.high.b - one.high1.b, one.alone.b, 2) && near(one.low.b - one.low1.b, one.alone.b, 2), [one.high.b, one.high1.b, one.low.b, one.low1.b]);
  const more = await E(() => { const o = {}; quiet(); again(); dup('p', 60, 0.55, 10, 5000); const e = dup('p', 75, 0.42, 10, 5000); e.w = 160; o.four = cut(beamBy('p', 60, 10)); again(); const s = dup('p', 60, 0.5, 10, 20); o.short = cut(beamBy('p', 60, 10)); o.how = logs('dupgone').map(q => q.how); again(); dup('p', 200, 0.5, 10, 5000); o.wide = cut(beamBy('p', 60, 10)); quiet({ 'duplicator.beams': false }); again(); dup('p', 60, 0.5, 10, 5000); o.off = cut(beamBy('p', 60, 10)); quiet({ 'duplicator.both': false }); again(); dup('p', 60, 0.5, 10, 5000); o.theirs = cut(beamBy('b', 60, 10)); quiet({ 'duplicator.most': 1 }); again(); dup('p', 60, 0.5, 10, 5000); o.most = cut(beamBy('p', 60, 10)); o.left = LF.G.dups.length; quiet(); return o; });
  check('two in a row make four; one that runs out takes its beam with it; past its end there is none', more.four.twins === 3 && more.short.twins === 1 && more.short.b < 1.6 * one.alone.b && more.how.join() === 'spent' && more.wide.twins === 0, more);
  check('its switches: no beams, only its own side\'s, and the most it copies', more.off.twins === 0 && more.theirs.twins === 0 && more.most.twins === 1 && more.left === 0, [more.off, more.theirs, more.most, more.left]);
  const way = await E(() => { const o = {}; quiet(); const G = again(); dup('p', 60, 0.5, 10, 5000); const w = put('b', 'wall', 104, LF.H * 0.5 - 24, 1); w.x1 = 82; w.x2 = 130; const had = w.hp; let hit = null; o.r = cut(beamBy('p', 60, 10, { each: c => { const q = c.trace.twins[0]; if (q && q.hit) hit = q.hit.kind; } })); o.hit = hit; o.wall = [had, up(w) ? w.hp : 0];
    again(); dup('p', 60, 0.55, 10, 5000); const m = put('b', 'mirror', 94, LF.H * 0.3, 10); m.x = 104; m.hp = m.max = 9000; o.mir = cut(beamBy('p', 60, 10)); o.back = LF.G.lasers.length;
    again(); dup('p', 60, 0.6, 10, 5000); const z = put('p', 'disco', 94, LF.H * 0.4, 10); z.x = 94; z.hp = z.max = 9000; let fan = 0; o.disco = cut(beamBy('p', 60, 10, { each: c => { if (c.trace.twins[0] && c.trace.twins[0].fan) fan++; } })); o.fan = fan; return o; });
  check('the second beam burns what is in its own way, even right behind the hologram', way.hit === 'wall' && way.wall[1] < way.wall[0], [way.hit, way.wall]);
  check('...comes back off a mirror, and out of a disco ball as a fan', way.mir.p > 0 && way.fan > 5, [way.mir, way.fan]);
  const e = await E(() => { quiet(); const o = []; for (const x of [16, 200, 384]) for (const s of ['p', 'b']) for (const a of [-0.6, 0, 0.6]) { again(); const d = dup('p', x, 0.5, 10, 5000); const cx = d.x - Math.tan(a) * LF.H * 0.28; if (cx < 20 || cx > 380) continue; let bad = 0, jump = 0; const r = cut(beamBy(s, cx, 10, { a, each: c => { for (const q of c.trace.twins) for (const v of q.segs) if (v[0] < -1 || v[0] > LF.C.W + 1 || v[2] < -1 || v[2] > LF.C.W + 1) bad++; } })); o.push([x, s, a, r.twins, bad]); } return o; });
  check('at any angle, by either side of the arena, it stays inside', e.length >= 10 && e.every(q => q[3] === 1 && !q[4]), e);
}

// ---------- 5. how it looks in 3D ----------
if (want(5)) {
  await page.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 60000 }); await page.waitForFunction(() => LFArena3D.has('duplicator') && LFArena3D.has('duppane') && LFArena3D.info().warmed, null, { timeout: 60000 });
  const fr = n => page.evaluate(n => new Promise(r => { const f = () => n-- > 0 ? requestAnimationFrame(f) : r(); f(); }), n);
  await E(() => { LF.showScr('arena'); again(); dup('p', 130, 0.6, 10); dup('b', 280, 0.42, 10); toss('p', 'spear', 130, 0.75); steps(200, () => !logs('duplicate').length); LF.step(0.12); }); await fr(4);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'duplicator-3d.png') });
  const v = await E(() => ({ rip: LF.G.dups[0].rip.length, two: LF.G.shots.length, on: LF.arena3d().on }));
  const beam = await E(() => { use({ 'laser.drain': 0 }); const G = again(); dup('p', 130, 0.5, 10, 5000); free(); G.p.lv.laser = 10; LF.cast('p', 'laser', 130, LF.H * 0.75); G.p.lv.battery = 20; free(); LF.cast('p', 'battery', 170, LF.H * 0.79); free(); LF.step(1.2); const c = G.lasers[0]; c.st = 'charge'; c.staged = false; c.t = LF.CARDS.laser.charge - 0.6; c.ux = 0; c.uy = -1; LF.step(0.3); return c.id; }); await fr(4);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'duplicator-aim.png') });
  const lit = await E(() => { const c = LF.G.lasers[0]; steps(300, () => !(c.st === 'fire' && c.bt > 0.7)); return { twins: c.trace && c.trace.twins.length, rip: LF.G.dups[0].rip.length }; }); await fr(4);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'duplicator-beam.png') });
  check('...and a beam through it is two, its hologram rippling', lit.twins === 1 && lit.rip >= 2, lit); await E(() => { use({}); LF.reset(3); LF.manual(true); again(); dup('p', 130, 0.6, 10); toss('p', 'spear', 130, 0.75); steps(200, () => !logs('duplicate').length); LF.step(0.12); });
  check('in 3D: the model and its hologram, rippling where the star went through', v.on && v.rip === 1 && v.two === 2, v);
}

// ---------- 6. a live duel ----------
if (want(6)) {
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
    const at = (t, fn, arg) => t.page.evaluate(fn, arg), until = (t, fn) => t.page.waitForFunction(fn, null, { timeout: 8000, polling: 40 }).then(() => true, () => false);
    await at(host, () => { LF.bot(false); for (const s of ['p', 'b']) { LF.G[s].slots = LF.G[s].slots.map(() => null); LF.G[s].lv.duplicator = 10; LF.G[s].hp = LF.G[s].max = 5000; } LF.dup('p', 200, LF.H * 0.6); LF.G.dups[0].hp = LF.G.dups[0].max = 5000; });
    check('the host\'s Duplicator stands on the guest\'s phone, the other way up', await until(guest, () => LF.G.dups.length === 1 && LF.G.dups[0].own === 'b' && Math.abs(LF.G.dups[0].y / LF.H - 0.4) < 0.03));
    await sleep(900);
    await at(guest, () => { window.most = 0; window.jump = 0; const last = {}; window.watch = setInterval(() => { const L = LF.G.shots.filter(d => !d.staged && d.own === (window.whose || 'b')); most = Math.max(most, L.length); for (const d of L) { const p = last[d.id]; if (p) jump = Math.max(jump, Math.hypot(d.x - p[0], d.y - p[1])); last[d.id] = [d.x, d.y]; } }, 25); });
    await at(host, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); LF.shoot('p', 200, LF.H * 0.8); }); await sleep(2200);
    const g = await at(guest, () => ({ most, jump, rip: LF.G.dups[0] && LF.G.dups[0].rip.length }));
    check('the host\'s star comes out as two on the guest\'s phone, without a jump', g.most === 2 && g.jump < 60 && g.rip >= 1, g);
    await at(guest, () => { window.whose = 'p'; most = 0; jump = 0; LF.G.p.slots = LF.G.p.slots.map(() => null); }); await at(host, () => { LF.G.b.slots = LF.G.b.slots.map(() => null); });
    await at(guest, () => { const q = LF.GEST.spear[0].map(([u, v]) => ({ x: 200 + 60 * u, y: LF.H * 0.76 + 60 * v })); LF.release(q); });
    const up = await until(host, () => LF.G.shots.some(d => d.own === 'b' && d.staged)); await sleep(900);
    await at(guest, () => { const st = LF.G.shots.find(d => d.own === 'p' && d.staged); if (st) LF.flickStar(Array.from({ length: 8 }, (_, i) => ({ x: st.x, y: st.y - i * 14, t: i * 12 })), st); }); await sleep(2200);
    const h = await at(guest, () => { clearInterval(watch); return { most, jump: Math.round(jump) }; }), hs = await at(host, () => LF.G.log.filter(e => e.type === 'duplicate' && e.of === 'b').length);
    check('the guest\'s own star goes through the host\'s and is two on both phones', up && hs === 1 && h.most === 2, { up, hs, ...h });
    await at(guest, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); const pts = LF.GEST.duplicator[0].map(([u, v]) => ({ x: 120 + 70 * u, y: LF.H * 0.72 + 80 * v })); LF.release(pts); });
    check('the guest draws a 2: it stands on both phones', await until(host, () => LF.G.dups.some(o => o.own === 'b')) && await until(guest, () => LF.G.dups.some(o => o.own === 'p')));
    await at(host, () => { LF.G.dups.find(o => o.own === 'p').tl = 0.01; }); check('...and one that is gone goes there too', await until(guest, () => !LF.G.dups.some(o => o.own === 'b')));
  }
  if (ok) {
    const f = fn => host.page.evaluate(fn); await f(() => { const G = LF.G; for (const s of ['p', 'b']) { G[s].slots = G[s].slots.map(() => null); G[s].hp = G[s].max = 5000; G[s].lv.laser = 5; G[s].lv.battery = 20; } G.dups.length = 0; LF.dup('p', 90, LF.H * 0.55); });
    await f(() => { const G = LF.G; G.p.slots = G.p.slots.map(() => null); if (!G.lasers.length) LF.laser('p', 90, LF.H * 0.78); G.p.slots = G.p.slots.map(() => null); LF.battery('p', 130, LF.H * 0.82); G.dups[G.dups.length - 1].hp = 5000; });
    await guest.page.evaluate(() => { window.tw = 0; setInterval(() => { for (const c of LF.G.lasers) if (c.st === 'fire' && c.trace) tw = Math.max(tw, c.trace.twins.length); }, 25); });
    await sleep(1300); await f(() => LF.aim('p', 0, -1)); await host.page.waitForFunction(() => LF.G.log.some(e => e.type === 'beamend'), null, { timeout: 15000 }).catch(() => {});
    const r = await f(() => ({ n: LF.G.log.filter(e => e.type === 'duplicate' && e.what === 'laser').length, hit: 5000 - LF.G.b.hp })), tw = await guest.page.evaluate(() => tw);
    check('a beam through it is two on the guest\'s phone too', r.n === 1 && tw === 1 && r.hit > 0, { ...r, tw });
  }
  check('no page errors on either phone', !host.errors.length && !guest.errors.length, [host.errors, guest.errors]);
}

check('no page errors', errors.length === 0, errors);
console.log(`\n${pass} passed, ${fail} failed`);
await browser.close();
process.exit(fail ? 1 : 0);
