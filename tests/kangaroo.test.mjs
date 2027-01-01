// Headless checks for the Molten Kangaroo (the 'bunny' card: a kangaroo till 2027-01-01, and its id still is; the owner, 2026-12-22: "it has a hopping pattern... do bounces like hop, jump, and cause fire... the same distance hop every time, but just where the hop starts").
// Chrome headless shell, no windows.
// Usage: node tests/kangaroo.test.mjs [path/to/index.html] [screenshotDir]   (ONLY=1,3 runs just those sections)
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
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog', 'well', 'puffs', 'fungus', 'tree', 'slime', 'crayon', 'springtail', 'duplicator', 'elytra', 'bunny'];
const all = v => Object.fromEntries(KS.map(k => [k, v]));
const OB = { v: 9, clr: 1, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: { Na: 20, Cl: 20, Si: 6, O: 12, H: 20, F: 4, C: 20, Ag: 4, Li: 4 }, copies: all(0), lvl: all(1), own: all(1), bp: all(1) };

const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: SHOTS ? 3 : 1, isMobile: true, hasTouch: true });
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
    for (const [k, v] of Object.entries({ 'ball.dmg': 25, 'bunny.ring': false, ...more })) if (LFBalance.statOf(k)) LFBalance.set(cfg, k, v); LF.balanceSet('live', { cfg, src: 'a test' }); };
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
  window.ely = (s, x, y, hp = 1000) => { free(); LF.G[s].lv.elytra = 1; LF.ely(s, x, LF.H * y); free(); const o = LF.G.elys[LF.G.elys.length - 1]; o.hp = o.max = hp; LF.step(0.6); return o; };
  window.toss = (s, el, x, y, lv = 1, a = 0) => { const G = LF.G; free(); G[s].lv[el] = lv; LF.cast(s, el, x, LF.H * y); free(); const d = G.shots[G.shots.length - 1]; LF.step(0.8); d.x = x; if (d.staged) LF.launch(s, a, s === 'p' ? -1 : 1); return d; };
  window.steps = (n, f) => { for (let i = 0; i < n; i++) { LF.step(1 / 60); if (f && f(i) === false) return i; } return n; };
  LF.CARDS.springtail.myc = false;
});

await E(() => {
  // a kangaroo of s's thrown from (x, y share of the arena), sliding far enough to put its first hop off by off (of a hop); every landing noted
  window.bun = (s, x, y, off = 0, lv = 1, ux = 0, uy = s === 'p' ? -1 : 1) => { const G = LF.G; free(); G[s].lv.bunny = lv; LF.cast(s, 'bunny', x, LF.H * y); free(); const d = G.shots[G.shots.length - 1]; d.x = x; d.y = LF.H * y; LF.launch(s, ux, uy, null, off * LF.hopLen()); return d; };
  window.lands = () => logs('hop').map(q => [q.x, q.y]);
  window.fly = (d, n = 900) => steps(n, () => LF.G.shots.includes(d));
});

// ---------- 1. how it goes ----------
if (want(1)) {
  const r = await E(() => { const o = []; for (const [s, y] of [['p', 0.9], ['b', 0.1]]) for (const off of [0, 0.25, 0.5, 0.9]) { again(); const d = bun(s, 200, y, off); let top = 0, up = 0, n = 0; steps(900, () => { if (!LF.G.shots.includes(d)) return false; top = Math.max(top, LF.hopZ(d)); n++; if (LF.hopUp(d)) up++; }); const at = lands().map(q => Math.abs(q[1] - LF.H * y)), L = LF.hopLen(); o.push({ s, off, first: at[0] / L, gaps: at.slice(1).map((v, i) => (v - at[i]) / L), n: at.length, top, share: up / n, hit: LF.G[s === 'p' ? 'b' : 'p'].max - LF.G[s === 'p' ? 'b' : 'p'].hp }); } return o; });
  check('every hop is the same length, whoever throws it and however far they slid', r.every(q => q.n >= 3 && q.gaps.every(g => near(g, 1, 0.01))), r.map(q => q.gaps.map(g => +g.toFixed(3))));
  check('sliding further moves every landing on by as much', r.every(q => near(q.first, 1 + q.off, 0.01)), r.map(q => [q.off, +q.first.toFixed(3)]));
  check('it goes up and comes down', r.every(q => near(q.top, 44, 1) && q.share > 0.5), r.map(q => [+q.top.toFixed(1), +q.share.toFixed(2)]));
  check('at the far end it hits the player', r.every(q => q.hit >= 32), r.map(q => q.hit));
  const f = await E(() => { const o = {}, go = L => { const G = again(); free(); LF.cast('p', 'bunny', 200, LF.H * 0.8); free(); const d = G.shots[0]; d.x = 200; d.y = LF.H * 0.8; LF.step(0.6); LF.flickStar(Array.from({ length: 8 }, (_, i) => ({ x: 200, y: LF.H * 0.8 - 8 - L * i / 7 }))); return d; };
    const min = LF.hopOff.toString() && 1; let a = go(60), b = go(100), c = go(2000); o.a = a.off; o.b = b.off; o.c = c.off; o.L = LF.hopLen(); const d = go(3); o.tap = d.staged; const e = go(60); fly(e); o.ends = !LF.G.shots.includes(e); return o; });
  check('your finger slides 40 further: the landings move 40 on, never past one hop; a tap leaves it be', near(f.b - f.a, 40, 1) && near(f.c, f.L, 0.1) && f.tap, f);
  const p = await E(() => { const o = []; for (const [x, a, off] of [[200, 0, 0.3], [60, -0.5, 0.6], [330, 0.7, 0]]) { again(); LF.CARDS.puffs.floor; const ux = Math.sin(a), uy = -Math.cos(a), y = 0.9, w = LF.hopPlan(x, LF.H * y, ux, uy, off * LF.hopLen()), d = bun('p', x, y, off, 1, ux, uy); fly(d); const l = lands(); o.push({ n: l.length, plan: w.at.length, off: Math.max(...l.map((q, i) => w.at[i] ? Math.hypot(q[0] - w.at[i].x, q[1] - w.at[i].y) : 99)) }); } return o; });
  check('it comes down where aiming it showed, off the arena\'s sides too', p.every(q => q.off < 2.5 && q.plan - q.n <= 1), p);
  const slow = await E(() => { const o = []; for (const dt of [1 / 120, 1 / 60, 1 / 25]) { again(); const d = bun('p', 200, 0.9, 0.4); let t = 0; while (LF.G.shots.includes(d) && t < 20) { LF.step(dt); t += dt; } o.push([lands().map(q => +q[1].toFixed(0)), +t.toFixed(1)]); } return o; });
  check('the same at any frame rate', slow.every(q => JSON.stringify(q[0]) === JSON.stringify(slow[0][0])), slow);
}

// ---------- 2. what it does ----------
if (want(2)) {
  const w = await E(() => { const o = {}; let G = again(); const L = LF.hopLen(), h = LF.H; const wl = put('b', 'wall', 200, h * 0.35); LF.step(1.2); const hp = wl.hp; const d = bun('p', 200, wl.y / h + L * 1.5 / h, 0); fly(d); o.over = [hp - wl.hp, lands().length];
    G = again(); const w2 = put('b', 'wall', 200, h * 0.35); LF.step(1.2); const h2 = w2.hp, e = bun('p', 200, w2.y / h + L * 1.5 / h, 0.5); let took = 0; steps(400, () => { if (d && !took && w2.hp < h2) took = h2 - w2.hp; return G.shots.includes(e); }); o.on = [took, !!(w2.burnt && w2.burnt.length), w2.flame ? 1 : 0, logs('ignite').length];
    G = again(); const w3 = put('b', 'wall', 200, h * 0.35); LF.step(1.2); const h3 = w3.hp, g = bun('p', 200, w3.y / h + 50 / h, 1); let floor = 0; steps(200, () => { if (!floor && w3.hp < h3) floor = h3 - w3.hp; return G.shots.includes(g); }); o.run = [floor, !G.shots.includes(g), lands().length]; return o; });
  check('it clears a wall in mid-hop', near(w.over[0], 0, 6) && w.over[1] >= 2, w.over);
  check('moved on half a hop, it comes down on that wall: damage, and fire', near(w.on[0], 32, 0.6) && w.on[1], w.on);
  check('scampering along the floor it runs into a wall like a star', near(w.run[0], 32, 0.6) && w.run[1] && w.run[2] === 0, w.run);
  const s = await E(() => { const o = {}; for (const m of [3, 1]) { use({ 'bunny.hits': m }); const G = again(), L = LF.hopLen(), y0 = 0.93, T = []; for (let i = 1; i <= 4; i++) T.push(put('b', 'battery', 200, LF.H * 0.1)); const cells = LF.G.cells; cells.forEach((c, i) => { c.x = 200; c.y = LF.H * y0 - L * (i + 1); c.hp = c.max = 5000; }); const d = bun('p', 200, y0, 0); fly(d); o[m] = { hits: d.hits, hurt: cells.map(c => c.hp < 5000), end: logs('crack').map(q => q.on).join() }; } use({}); return o; });
  check('it is spent after its third landing that hits (or as many as the setting says)', s[3].hits === 3 && s[3].hurt.join() === 'true,true,true,false' && s[3].end === 'spent' && s[1].hits === 1 && s[1].end === 'spent', s);
  const b = await E(() => { const G = again(), d = bun('p', 200, 0.9, 0); steps(400, () => !LF.G.blazes.length); const z = LF.G.blazes[0], q = z && { r: z.r, t: z.t, own: z.own }; let n = 0; steps(60 * 3, () => { n = Math.max(n, LF.G.blazes.length); }); steps(60 * 9); const left = LF.G.blazes.length; again(); use({ 'bunny.light': false }); const e = bun('p', 200, 0.9, 0); fly(e); const dry = LF.G.blazes.length + logs('ignite').length; use({}); return { q, n, left, dry }; });
  check('where it lands the floor burns for a while', b.q && b.q.r === 20 && b.q.t > 2.3 && b.q.own === 'p' && b.n >= 2 && b.left === 0, b);
  check('...and not with that switched off', b.dry === 0, b);
  const a = await E(() => { const o = {}; let G = again(); const L = LF.hopLen(), d = bun('p', 200, 0.8, 0); steps(200, () => LF.hopU(d) < 0.45); const q = toss('b', 'spear', 200, 0.3); q.x = d.x; q.y = d.y - 30; const hp = d.hp; steps(12); o.air = [d.hp === hp, G.shots.includes(d), G.shots.includes(q)];
    G = again(); use({ 'bunny.rest': 2 }); const e = bun('p', 200, 0.8, 0); steps(400, () => !(e.rest > 1.6)); const z = toss('b', 'spear', 200, 0.3); z.x = e.x; z.y = e.y - 60; steps(60, () => G.shots.includes(e)); o.floor = [!G.shots.includes(e), e.hp]; use({}); return o; });
  check('a star passes under it in the air, and hits it on the floor', a.air.every(Boolean) && a.floor[0], a);
  const both = await E(() => { const o = []; for (const v of [false, true]) { use({ 'bunny.both': v }); const G = again(), L = LF.hopLen(), w = put('p', 'wall', 200, LF.H * 0.6); LF.step(1.2); const h = w.hp, d = bun('p', 200, w.y / LF.H + L / LF.H, 0); steps(150); o.push(h - w.hp); } use({}); return o; });
  check('your own things are safe from it, unless the setting says otherwise', both[0] === 0 && both[1] >= 32, both);
}

// ---------- 2b. the circle of fire it appears in (the owner, 2026-12-23) ----------
if (want(2)) {
  const r = await E(() => { const o = {}, R = () => LF.CARDS.bunny.ringR, cast = (s, y) => { free(); LF.cast(s, 'bunny', 200, LF.H * y); free(); return LF.G.shots[LF.G.shots.length - 1]; };
    use({ 'bunny.ring': true }); let G = again(), d = cast('p', 0.75); const z = G.blazes; o.n = z.length; o.round = z.every(b => Math.abs(Math.hypot(b.x - d.x, b.y - d.y) - R()) < 0.5 && b.own === 'p'); const hp = d.hp; steps(60); o.on = G.blazes.length; o.safe = d.hp === hp && G.shots.includes(d) && d.staged; steps(90); o.out = G.blazes.length;
    G = again(); const c = put('b', 'battery', 200, LF.H * 0.3), m = put('p', 'battery', 100, LF.H * 0.75); d = cast('p', 0.75); c.x = d.x + R(); c.y = d.y; m.x = d.x - R(); m.y = d.y; const mh = m.hp; steps(30); o.lit = logs('ignite').map(q => q.own).join(); o.mine = m.hp === mh;
    G = again(); G.puds.push({ id: G.nid++, x: 200, y: LF.H * 0.75, r: 60, t: 0, own: 'b', life: 99, seed: 1, born: G.t }); cast('p', 0.75); o.wet = G.blazes.length;
    use({}); again(); cast('p', 0.75); o.off = LF.G.blazes.length; return o; });
  check('it appears in a circle of fire, which burns out by itself and leaves it alone', r.n >= 6 && r.round && r.on === r.n && r.safe && r.out === 0, r);
  check('...that lights their things, not yours; none in water, none with it switched off', /^b/.test(r.lit) && !/p/.test(r.lit) && r.mine && r.wet === 0 && r.off === 0, r);
}

// ---------- 3. with the others ----------
if (want(3)) {
  const r = await E(() => { const o = {}; const L = () => LF.hopLen(); let G = again();
    { put('b', 'hand', 200, LF.H * 0.3); LF.step(1.5); const h = G.hands[0], d = bun('p', 200, (h.y + L()) / LF.H, 0); let held = 0; steps(500, () => { if (d.held != null) held = 1; return G.shots.includes(d) && d.own === 'p'; }); o.hand = [held, d.own]; const n = lands().length; steps(400, () => G.shots.includes(d)); const l = lands().slice(n).map(q => q[1]); o.back = l.slice(1).every((y, i) => Math.abs(Math.abs(y - l[i]) - L()) < 25) && l.length > 0; }
    { G = again(); put('b', 'hand', 200, LF.H * 0.3); LF.step(1.5); const h = G.hands[0], d = bun('p', 200, (h.y + L() * 1.5) / LF.H, 0); let held = 0; steps(400, () => { if (d.held != null) held = 1; return G.shots.includes(d); }); o.past = held; }
    { G = again(); LF.duo; put('b', 'well', 200, LF.H * 0.35); LF.step(0.8); const d = bun('p', 235, 0.8, 0); let c = 0, z = 0; steps(260, () => { if (d.caught) { c = 1; z = Math.max(z, LF.hopZ(d)); } return G.shots.includes(d); }); o.well = [c, z]; }
    { G = again(); const e = ely('b', 200, 0.3); const h = e.hp, d = bun('p', 200, 0.75, 0.2); fly(d); o.ely = [h - e.hp, logs('crack').map(q => q.on).join()]; }
    { G = again(); const e = ely('p', 200, 0.7), d = bun('p', 200, 0.9, 0); let on = 0; steps(500, () => { if (e.on === d) on = 1; return G.shots.includes(d); }); o.wear = on; }
    { G = again(); LF.dup('p', 200, LF.H * 0.7); free(); LF.step(0.7); const y = G.dups[0].y, d = bun('p', 200, (y + 12) / LF.H, 0.3); steps(20); o.dup = G.shots.length; steps(30); const s = G.shots; o.twins = s.length === 2 && Math.abs(s[0].run - s[1].run) < 0.01 && Math.abs(s[0].x - s[1].x) > 20; steps(900, () => G.shots.length > 0); o.dupEnd = G.shots.length; }
    { use({ 'bunny.high': 70 }); G = again(); LF.dup('p', 200, LF.H * 0.7); free(); LF.step(0.7); const y = G.dups[0].y, d = bun('p', 200, (y + L() / 2) / LF.H, 0); steps(70); o.overDup = G.shots.length; use({}); }
    { G = again(); const c = bun('p', 40, 0.9, 0, 1, -0.7, -0.7); let min = 1e9, turned = 0; steps(500, () => { min = Math.min(min, c.x); if (c.ux > 0) turned = 1; return G.shots.includes(c); }); o.side = [turned, min >= 8.9, lands().length]; use({ 'bunny.sides': false }); G = again(); const d = bun('p', 40, 0.9, 0, 1, -0.7, -0.7); fly(d); o.off = logs('crack').map(q => q.on).join(); use({}); }
    { G = again(); G.gate = 2; const d = bun('p', 200, 0.8, 0); steps(200, () => G.shots.includes(d)); o.gate = [logs('crack').map(q => q.on).join(), d.y > LF.H / 2]; }
    { G = again(); const y = 0.85, at = LF.H * y - L(); G.puds.push({ id: G.nid++, x: 200, y: at, r: 26, t: 0, own: 'b', life: 99, seed: 1, born: G.t }); const d = bun('p', 200, y, 0); fly(d, 200); o.wet = [logs('crack').map(q => q.on).join(), G.blazes.length]; }
    return o; });
  check('a rubber hand catches it where it comes down, throws it back, and it hops on from there', r.hand[0] === 1 && r.hand[1] === 'b' && r.back, r);
  check('...and it goes over one it doesn\'t come down by', r.past === 0, r.past);
  check('an 8 Ball catches it, and it doesn\'t hop while that has it', r.well[0] === 1 && r.well[1] === 0, r.well);
  check('a shield\'s bubble stops it; it can wear one of its own', r.ely[0] >= 32 && r.ely[1] === 'elytra' && r.wear === 1, [r.ely, r.wear]);
  check('through a Duplicator it is two, hopping in step; over the top of one, hopping higher, it is still one', r.dup === 2 && r.twins && r.dupEnd === 0 && r.overDup === 1, r);
  check('it comes off the arena\'s sides (or bursts, with that off)', r.side[0] === 1 && r.side[1] && r.side[2] >= 3 && r.off === 'edge', [r.side, r.off]);
  check('the striped wall stops it', r.gate[0] === 'gate' && r.gate[1], r.gate);
  check('water puts it out, and nothing burns there', r.wet[0] === 'water' && r.wet[1] === 0, r.wet);
}

// ---------- 4. drawing it, and the bot ----------
if (want(4)) {
  const r = await E(() => { const o = {}; again(); free(); LF.draw('bunny', 200, LF.H * 0.75); o.slot = LFSlots.SLOTS[LF.G.p.deck.indexOf('bunny')].id; o.cast = LF.G.shots.map(d => d.el).join(); return o; });
  check('its slot\'s shape, an X as for any specimen, brings one', r.slot === 'cross' && r.cast === 'bunny', r);
  const b = await E(kinds => { const o = { cast: 0, on: 0, of: 0 }; for (let k = 0; k < 14; k++) { LF.reset(100 + k); LF.manual(true); const G = LF.G; G.wait = 0; G.phase = 'play'; G.gate = 0; G.p.hp = G.p.max = 9000; G.bot.deck = Object.fromEntries(kinds.map(q => [q, q === 'bunny'])); LF.bot(true); const w = put('p', 'wall', 90 + (k * 53) % 220, LF.H * 0.66); w.hp = w.max = 9000; let n = 0; steps(60 * 12, () => { G.b.slots = G.b.slots.map(() => null); }); o.cast += logs('botcast').filter(q => q.kind === 'bunny').length; o.of += logs('hop').length; o.on += logs('hop').filter(q => q.hits.length).length; } LF.bot(false); return o; }, KS);
  check('it throws them, and they come down on your things', b.cast >= 8 && b.on >= 5, b);
}

// ---------- 4b. it is a specimen (the owner, 2026-12-30) ----------
if (want(4)) {
  // a Croaker of yours licks straight up at a kangaroo of theirs: waiting on the floor, or made to be in the air there
  const r = await E(() => {
    const go = (what, on = true) => { use({ 'frog.eatBunny': on }); again(); const G = LF.G, H = LF.H; free(); LF.frog('p', 200, H * 0.75); const o = G.frogs[0]; free(); LF.cast('b', 'bunny', 200, H * 0.45); free(); LF.step(0.6); const d = G.shots[0], hp = d.hp, g0 = o.gut;
      if (what === 'air') { LF.launch('b', 0, 1, null, 0); d.run = d.off + LF.hopLen() * 0.2; d.x = 200; d.y = H * 0.6; }   // (over the tongue as it goes by)
      const up = LF.hopUp(d), reach = LF.lick('p', 0, -1); LF.step(0.2); const ate = logs('eat').map(e => [e.what, e.el]); LF.step(1.5); return { up, reach, ate, took: g0 - o.gut, hp, meals: o.meals, left: G.shots.length }; };
    const o = { floor: go('floor'), air: go('air'), off: go('floor', false) }; use({}); return o;
  });
  check('a Croaker eats one on the floor, as any specimen: its health comes off its stomach', r.floor.ate.join() === 'shot,bunny' && r.floor.took === r.floor.hp && r.floor.hp > 0 && r.floor.meals === 1 && r.floor.left === 0, r.floor);
  check('...not one in the air, and none with that switched off', r.air.up && !r.air.ate.length && !r.off.ate.length && r.off.left === 1, [r.air, r.off]);
  const bot = await E(() => { again(); const G = LF.G, H = LF.H; LF.frog('b', 200, H * 0.3); free(); LF.cast('p', 'bunny', 200, H * 0.56); free(); LF.step(0.6); const t = LF.frogTarget(G.frogs[0]); return t && [t.kind, Math.round(t.x)]; });
  check('...and a bot\'s goes for one that waits in its reach', bot && bot[0] === 'bunny' && Math.abs(bot[1] - 200) < 3, bot);
  const k = await E(() => ({ type: LFBalance.of('bunny').type, list: LFSlots.kind('bunny'), beam: LF.burnK({ kind: 'shot', o: { el: 'bunny' } }), want: LF.CARDS.laser.kSpecimen }));
  check('the balance has it as a specimen, and a laser burns it as one', k.type === 'Specimen' && k.list === 'specimen' && k.beam === k.want, k);
}

// ---------- 5. how it looks ----------
if (want(5)) {
  await page.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 60000 }); await page.waitForFunction(() => LFArena3D.has('bunny') && LFArena3D.info().warmed, null, { timeout: 60000 });
  await E(() => { LF.showScr('arena'); again(); });
  const shot = async n => { await page.waitForTimeout(120); if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `kangaroo-${n}.png`) }); };
  await E(() => { free(); use({ 'bunny.ring': true }); LF.cast('b', 'bunny', 130, LF.H * 0.25); free(); LF.step(1); LF.cast('p', 'bunny', 200, LF.H * 0.72); free(); LF.G.shots[1].x = 200; LF.step(0.6); }); await shot('waiting');
  // a finger really held on it, slid up
  const box = await E(() => { const r = document.getElementById('cv').getBoundingClientRect(); return [r.left, r.top, LF.S]; }), d0 = await E(() => { const d = LF.G.shots.find(q => q.own === 'p'); return [d.x, d.y]; });
  const cdp = await context.newCDPSession(page), P = (x, y) => [{ x: box[0] + x * box[2], y: box[1] + y * box[2], id: 1 }];
  const touch = (type, x, y) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: type === 'touchEnd' ? [] : P(x, y) });
  await touch('touchStart', d0[0], d0[1] - 8); for (let i = 1; i <= 6; i++) await touch('touchMove', d0[0] + i, d0[1] - 8 - i * 10); await shot('aim'); for (let i = 1; i <= 6; i++) await touch('touchMove', d0[0] + 6, d0[1] - 68 - i * 10); await shot('aim-further');
  await touch('touchEnd'); await page.waitForTimeout(60); const th = await E(() => { const d = LF.G.shots.find(q => q.own === 'p'); return { staged: d.staged, off: d.off, L: LF.hopLen() }; });
  check('held, slid and let go with a real finger, it is off', !th.staged && th.off > 60, th);
  await E(() => { const d = LF.G.shots.find(q => q.own === 'p'); steps(200, () => LF.hopU(d) < 0.3); }); await shot('air');
  await E(() => { const d = LF.G.shots.find(q => q.own === 'p'); steps(200, () => !(d.rest > 0)); }); await shot('land');
  await E(() => { steps(30); }); await shot('fire');
  // its model (the owner's kangaroo, 2027-01-01) from its side: where it is drawn, [left, top, right, bottom] of a 400 px picture, and how much of it is lit melt
  const look = await E(() => Object.fromEntries(Object.entries({ wait: {}, crouch: { load: 1 }, land: { sq: 1 }, off: { u: 0.13 }, air: { u: 0.45 }, near: { u: 0.97 } }).map(([n, p]) => {
    const N = 400, d = LFArena3D.portrait({ m: 'bunny', pose: { x: 0, y: 0, z: 0, s: 40, pose: { dir: 0, t: 1, up: 1, seed: 0.4, ...p } }, el: 0, az: 0, px: [N, N], span: 300, at: [0, 0, 60] }).cv.getContext('2d').getImageData(0, 0, N, N).data, b = [N, N, 0, 0]; let lit = 0, all = 0;
    for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) { const i = (y * N + x) * 4; if (d[i + 3] < 128) continue; all++; if (d[i] > 225 && d[i + 1] > 105) lit++; b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], y); b[2] = Math.max(b[2], x); b[3] = Math.max(b[3], y); }
    return [n, { b, lit: +(lit / Math.max(1, all)).toFixed(2) }]; })));
  const low = n => look[n].b[3], tall = n => low(n) - look[n].b[1], long = n => look[n].b[2] - look[n].b[0];
  check('it stands on the floor, and its feet stay there as it crouches and as it lands', ['crouch', 'land'].every(n => Math.abs(low(n) - low('wait')) <= 4) && tall('crouch') < tall('wait') * 0.92 && tall('land') < tall('wait') * 0.92, look);
  check('...it pushes off with its legs out under it, draws out long in the air, tail and all, and comes down on its feet', low('off') > low('wait') + 4 && long('air') > long('wait') * 1.1 && Math.abs(low('near') - low('wait')) <= 10, [low('wait'), low('off'), long('wait'), long('air'), low('near')]);
  check('...and it is rock with melt in its cracks: some of it lit, not all', look.wait.lit > 0.05 && look.wait.lit < 0.7, look.wait.lit);
  const st = await E(() => LFArena3D.info());
  check('it is drawn in 3D', st !== undefined && await E(() => LF.arena3d().on));
}
check('no page errors', !errors.length, errors.slice(0, 4));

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
    await Promise.all([host, guest].map(q => at(q, () => { LF.bot(false); window.hopsSeen = []; window.track = own => { const m = { out: 0, n: 0, zs: 0, l: null, jump: 0 }; const f = () => { const d = LF.G.shots.find(q => q.el === 'bunny' && q.own === own && !q.staged); if (d) { m.n++; m.zs = Math.max(m.zs, LF.hopZ(d)); if (m.l) m.jump = Math.max(m.jump, Math.hypot(d.x - m.l[0], d.y - m.l[1])); m.l = [d.x, d.y]; m.last = [d.off / LF.H, d.run / LF.H, d.hits]; } m.id = requestAnimationFrame(f); }; f(); return window.m = m; }; })));
    await at(host, () => { for (const s of ['p', 'b']) { LF.G[s].slots = LF.G[s].slots.map(() => null); LF.G[s].lv.bunny = 1; LF.G[s].hp = LF.G[s].max = 5000; } LF.cast('p', 'bunny', 200, LF.H * 0.85); });
    check('the host\'s kangaroo waits on the guest\'s phone', await until(guest, () => LF.G.shots.some(d => d.el === 'bunny' && d.own === 'b' && d.staged)));
    await at(guest, () => { track('b'); }); await at(host, () => { track('p'); LF.launch('p', 0, -1, null, 0.5 * LF.hopLen()); });
    check('it hops there too', await until(guest, () => window.m.zs > 25 && window.m.n > 60), await at(guest, () => window.m)); await sleep(600);
    const h1 = await at(host, () => window.m), g1 = await at(guest, () => window.m);
    check('...with the same first hop, without jumping about', h1.last && g1.last && near(h1.last[0], g1.last[0], 0.01) && g1.jump < 30, [h1, g1]);
    await until(host, () => !LF.G.shots.length); await sleep(400);
    await at(guest, () => { cancelAnimationFrame(window.m.id); LF.G.p.slots = LF.G.p.slots.map(() => null); LF.draw('bunny', 200, LF.H * 0.8); });
    check('the guest draws one: it waits on both phones', await until(host, () => LF.G.shots.some(d => d.el === 'bunny' && d.own === 'b' && d.staged)) && await until(guest, () => LF.G.shots.some(d => d.el === 'bunny' && d.own === 'p' && d.staged && d.ghost == null)));
    await at(host, () => { track('b'); }); const off = await at(guest, () => { track('p'); const d = LF.G.shots.find(q => q.own === 'p'); const y = d.y - 8; LF.flickStar(Array.from({ length: 8 }, (_, i) => ({ x: d.x, y: y - 100 * i / 7 }))); return d.off / LF.H; });
    await until(host, () => window.m.n > 60); await sleep(900); const h2 = await at(host, () => window.m), g2 = await at(guest, () => window.m);
    check('the guest slides it: it hops the same on both', off > 0.02 && h2.last && near(h2.last[0], off, 0.01) && near(g2.last[0], off, 0.01) && h2.zs > 25 && g2.zs > 25 && g2.jump < 30, [off, h2, g2]);
    check('...and its landings and fire show on both', await until(host, () => LF.G.log.some(e => e.type === 'hop' && e.own === 'b')) && await until(guest, () => !!LF.G.bunAt && LF.G.blazes.some(b => b.own === 'p')));
  }
  check('no page errors on either phone', !host.errors.length && !guest.errors.length, [host.errors, guest.errors]);
}

check('no page errors', errors.length === 0, errors);
console.log(`\n${pass} passed, ${fail} failed`);
await browser.close();
process.exit(fail ? 1 : 0);
