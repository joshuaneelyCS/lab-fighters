// Headless checks for the Lightning Arc (the owner, 2026-12-29: a projectile, fast, "the same curving mechanisms as the salt shuriken"; "when it hits things, it scatters and it can travel through objects that are connected in a radius").
// Its flight and its curve, what it does to a cluster of things, shields, what it meets, its settings, the bot, a finger, a duel's guest, how it looks. Chrome headless shell, no windows.
// Usage: node tests/arc.test.mjs [path/to/index.html] [screenshotDir]   (ONLY=1,3 runs just those sections)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import { levelOne } from './level-one.mjs';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.resolve(process.argv[2] || new URL('../index.html', import.meta.url).pathname);
let pass = 0, fail = 0;
const ONLY = (process.env.ONLY || '').split(',').filter(Boolean).map(Number), want = n => !ONLY.length || ONLY.includes(n);
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const SHOTS = process.argv[3];
const browser = await chromium.launch({ executablePath: process.env.CHROME_SHELL || EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog', 'well', 'puffs', 'fungus', 'tree', 'slime', 'crayon', 'springtail', 'elytra', 'duplicator', 'bunny', 'arc', 'strider'];
const all = v => Object.fromEntries(KS.map(k => [k, v]));
const OB = { v: 9, clr: 1, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: { Na: 20, Cl: 20, Si: 6, O: 12, H: 20, F: 4, C: 20, Ag: 4, Li: 4 }, copies: all(0), lvl: all(1), own: all(1), bp: all(1) };

const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
await context.addInitScript(levelOne);
await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
const page = await context.newPage(), errors = [];
page.on('pageerror', e => errors.push(e.message));
await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob: s, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000, claimed: { lab1: 1 } } })); } }, OB);
await page.goto(pathToFileURL(FILE).href + (false ? '?a3' : ''));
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
  window.hurtOf = o => Math.round((o.max - Math.max(0, o.hp)) * 10) / 10;
  // an arc of side s's at (x, y), sent off at once toward (ux, uy), and followed to its end
  window.arc = (s, x, y, ux = 0, uy = s === 'p' ? -1 : 1, lv = 1) => { const G = LF.G; free(); G[s].lv.arc = lv; if (!LF.cast(s, 'arc', x, y)) return null; free(); const d = G.shots[G.shots.length - 1]; LF.launch(s, ux, uy); return d; };
  window.zap = (...a) => { const d = arc(...a); run(d, LF.G); return d; };
  window.took = () => Object.fromEntries((logs('arc').slice(-1)[0] || { took: [] }).took);
});

// ---------- 1. fast, and it bends as a star does ----------
if (want(1)) {
  const r = await E(() => {
    const H = LF.H, o = {}, fly = (el, cv) => { again(); free(); LF.cast('p', el, 200, H * 0.8); const d = LF.G.shots[0]; LF.step(0.8); LF.launch('p', 0, -1, cv); const y0 = d.y; LF.step(0.25); const v = (y0 - d.y) / 0.25; run(d, LF.G); return { v, hit: 5000 - LF.G.b.hp, dmg: d.dmg }; };
    o.arc = fly('arc'); o.star = fly('spear');
    // the same bent swipe, by a star and by an arc: where each has been, by how far up it is
    const bow = Array.from({ length: 13 }, (_, i) => ({ x: 150 - Math.sin(Math.PI * i / 12) * 60, y: H * 0.88 - 200 * i / 12 }));
    const path = el => { again(); free(); LF.cast('p', el, 150, H * 0.88); const d = LF.G.shots[0]; LF.step(0.8); const c = LF.curveOf(bow, { x: d.x, y: d.y }, 'p'); LF.launch('p', c.ux, c.uy, c.cv); const P = []; let n = 0; while (LF.G.shots.includes(d) && n++ < 900) { P.push([d.x, d.y]); LF.step(1 / 60); } const at = y => { for (let i = 1; i < P.length; i++) if (P[i][1] <= y) { const k = (y - P[i - 1][1]) / (P[i][1] - P[i - 1][1] || 1); return P[i - 1][0] + (P[i][0] - P[i - 1][0]) * k; } return null; }; return { x: [0.75, 0.65, 0.55, 0.45, 0.35, 0.25, 0.15].map(k => at(H * k)), cv: !!c.cv, dx: Math.max(...P.map(p => p[0])) - Math.min(...P.map(p => p[0])) }; };
    o.a = path('arc'); o.s = path('spear'); return o;
  });
  check('it is more than twice as fast as a star', r.arc.v > r.star.v * 2.2, r);
  check('...and hits the other end for its damage (double on their robot)', r.arc.hit === r.arc.dmg * 2 && r.arc.dmg === 36, r.arc);
  const off = r.a.x.map((x, i) => x == null || r.s.x[i] == null ? 0 : Math.abs(x - r.s.x[i]));
  check('a bent swipe bends it the very same way as a star', r.a.cv && r.s.cv && r.a.dx > 25 && Math.max(...off) < 2, { off, a: r.a, s: r.s });
}

// ---------- 2. it scatters: through everything within reach, and on from each ----------
if (want(2)) {
  const r = await E(() => {
    const H = LF.H, o = {}, J = LF.CARDS.arc.jump, row = (gaps, y = 0.4) => { const G = again(), L = []; let x = 60; for (const g of [0, ...gaps]) { x += g; L.push(put('b', 'mirror', x, H * y)); } LF.step(1); return L; };
    { const G = again(), w = put('b', 'wall', 150, H * 0.42), m = put('b', 'mirror', 120, H * 0.34), h = put('b', 'hand', 210, H * 0.32), far = put('b', 'battery', 360, H * 0.12), mine = put('p', 'wall', 330, H * 0.6); LF.step(2); const d = zap('p', 150, H * 0.8); const T = took(); o.many = { hit: logs('arc').map(e => e.hit), n: logs('arc').length, wall: hurtOf(w), mirror: hurtOf(m), hand: hurtOf(h), far: hurtOf(far), mine: hurtOf(mine), foe: 5000 - G.b.hp, left: G.shots.length, dmg: d.dmg }; }
    // things in a line, each only in reach of the next: it goes down the line, weaker each time, three jumps and no more
    { const G = again(), L = []; for (let i = 0; i < 6; i++) L.push(put('b', 'battery', 40 + i * 62, H * 0.36)); LF.step(0.6); const at = L.map(q => Math.round(q.x)); zap('p', L[0].x, H * 0.8); o.line = { at, hurt: L.map(hurtOf), took: L.map(q => took()[q.id] || 0) }; }
    // not in reach
    { const G = again(), a = put('b', 'battery', 60, H * 0.36), b = put('b', 'battery', 60 + J + 45, H * 0.36); LF.step(0.6); zap('p', a.x, H * 0.8); o.apart = [hurtOf(a), hurtOf(b)]; }
    // a wall carries it from end to end
    { const G = again(), w = put('b', 'wall', 150, H * 0.42); LF.step(1.5); const a = put('b', 'battery', w.x1 - 40, H * 0.42), b = put('b', 'battery', w.x2 + 40, H * 0.42); LF.step(0.6); zap('p', w.x1 + 6, H * 0.8); o.wall = [hurtOf(w), hurtOf(a), hurtOf(b), Math.round(Math.hypot(b.x - w.x1 - 6, b.y - w.y))]; }
    // what it breaks still passes it on
    { const G = again(), a = put('b', 'battery', 100, H * 0.36), b = put('b', 'battery', 150, H * 0.36); LF.step(0.6); a.hp = 3; const d = zap('p', a.x, H * 0.8); o.broke = [G.cells.includes(a), hurtOf(b), 5000 - G.b.hp]; }
    { const G = again(), a = put('b', 'battery', 100, H * 0.36), b = put('b', 'battery', 150, H * 0.36), c = put('b', 'battery', 200, H * 0.36); LF.step(0.6); b.hp = 3; zap('p', a.x, H * 0.8); o.through = [G.cells.includes(b), hurtOf(c)]; }
    // off their end, and off the side
    { const G = again(), a = put('b', 'battery', 330, H * 0.07); LF.step(0.6); a.x = 330; a.y = 46; zap('p', 300, H * 0.8); o.end = [hurtOf(a), 5000 - G.b.hp, logs('arc').map(e => e.hit)]; }
    { const G = again(), a = put('b', 'battery', 340, H * 0.4); LF.step(0.6); a.x = 372; a.y = H * 0.38; zap('p', 330, H * 0.6, 0.42, -1); o.side = [hurtOf(a), logs('arc').map(e => e.hit)]; }
    // the other side's do the same to yours
    { const G = again(), a = put('p', 'battery', 100, H * 0.64), b = put('p', 'battery', 150, H * 0.64); LF.step(0.6); zap('b', a.x, H * 0.2); o.back = [hurtOf(a), hurtOf(b)]; }
    // a crowd of all sorts, and nothing hurt twice
    { const G = again(), L = [['crawler', 90, .4], ['strider', 200, .46], ['bear', 150, .4], ['frog', 210, .4], ['fungus', 260, .34], ['puffs', 120, .3], ['laser', 190, .28], ['spear', 250, .44], ['ball', 60, .32], ['duplicator', 330, .4]].map(([k, x, y]) => [k, put('b', k, x, H * y)]).filter(q => q[1]); LF.step(0.9); zap('p', 150, H * 0.8); const T = logs('arc')[0].took; o.crowd = { n: T.length, once: new Set(T.map(q => q[0])).size === T.length, on: L.length, errs: 0 }; LF.step(2); }
    return o;
  });
  const m = r.many, j = n => Math.round(36 * 0.7 ** n);
  check('it hits a wall and ends there, and its lightning goes on to what is close behind it', m.n === 1 && m.hit[0] === 'wall' && m.wall === 36 && m.mirror === j(1) && [j(1), j(2)].includes(m.hand) && m.left === 0, m);
  check('...but not to what is far off, nor to your own things, nor to the player', m.far === 0 && m.mine === 0 && m.foe === 0, m);
  check('down a line of things: 100, 70, 49 and 34%, three jumps and no more', r.line.took.join() === [0, j(1), j(2), j(3), 0, 0].join() && r.line.hurt[0] === 36, r.line);
  check('what is out of reach is left alone', r.apart[0] === 36 && r.apart[1] === 0, r.apart);
  check('a wall carries it: struck at one end, it jumps off the other', r.wall[0] === 36 && r.wall[1] === j(1) && r.wall[2] === j(1) && r.wall[3] > 90, r.wall);
  check('what it breaks still passes it on, and it never flies on past it', !r.broke[0] && r.broke[1] === j(1) && r.broke[2] === 0 && !r.through[0] && r.through[1] === j(2), [r.broke, r.through]);
  check('it scatters off their end as well, and off the sides', r.end[0] === j(1) && r.end[1] === 36 && r.end[2].join() === 'end' && r.side[0] === j(1) && r.side[1].join() === 'edge', [r.end, r.side]);
  check('theirs does the same to yours', r.back.join() === [36, j(1)].join(), r.back);
  check('in a crowd of all sorts nothing is struck twice', r.crowd.once && r.crowd.n >= 6, r.crowd);
}

// ---------- 3. shields, the striped wall, and what else it meets ----------
if (want(3)) {
  const r = await E(() => {
    const H = LF.H, o = {};
    { const G = again(), a = put('b', 'battery', 80, H * 0.36); LF.step(0.3); const b = put('b', 'battery', 210, H * 0.36), e = put('b', 'elytra', 210, H * 0.36 + 2) || LF.G.elys[0]; LF.step(1); const s = G.elys[0]; a.x = s.x - 48 - 50; a.y = s.y; b.x = s.x + 14; b.y = s.y; zap('p', a.x, H * 0.8); o.shield = { a: hurtOf(a), in: hurtOf(b), shield: hurtOf(s) }; }
    { const G = again(), b = put('b', 'battery', 200, H * 0.36); put('b', 'elytra', 200, H * 0.36); LF.step(1); const s = G.elys[0], c = put('b', 'battery', 330, H * 0.36); c.x = s.x + 48 + 40; c.y = s.y; LF.step(0.6); zap('p', s.x, H * 0.8); o.into = { hit: logs('arc').map(e => e.hit), shield: hurtOf(s), in: hurtOf(b), beside: hurtOf(c) }; }
    { const G = again(), b = put('b', 'battery', 200, H * 0.44); LF.step(0.6); G.gate = 5; const d = arc('p', 200, H * 0.7); let n = 0; while (G.shots.includes(d) && n++ < 200) LF.step(1 / 60); o.gate = [hurtOf(b), logs('arc').map(e => e.hit)]; }
    for (const [k, grab, own, y, to] of [['hand', false, 'b', 0.4, -1], ['ownHand', false, 'p', 0.55, -1], ['theirs', false, 'p', 0.6, 1], ['grab', true, 'b', 0.4, -1]]) {   // (flying right over its palm: their hand, your own, yours with theirs coming)
      use({ 'arc.grab': grab }); const G = again(), h = put(own, 'hand', 200, H * y); LF.step(1.8); let d; if (to < 0) d = arc('p', 200, H * 0.8); else { free(); G.b.lv.arc = 1; LF.cast('b', 'arc', 200, H * 0.2); LF.launch('b', 0, 1); d = G.shots[G.shots.length - 1]; }
      const was = d.own; let n = 0, x = 0; while (d.own === was && G.shots.includes(d) && n++ < 600) { LF.step(1 / 60); x = Math.max(x, Math.abs(d.x - 200)); } const held = d.trav, grabs = logs('grab').length; LF.step(0.1);
      o[k] = { own: d.own, was, el: d.el, held, grabs, hit: logs('arc').map(e => e.hit).join(), hurt: hurtOf(h), bent: Math.round(x), me: 5000 - G.p.hp, them: 5000 - G.b.hp };
    }
    use({});
    { const G = again(), h = put('b', 'hand', 200, H * 0.4); LF.step(1.8); arc('p', 200, H * 0.8); LF.step(0.1); free(); G.p.lv.spear = 1; LF.shoot('p', 200, H * 0.8); free(); LF.step(3.5); o.free = logs('grab').map(e => e.hand === h.id).join(); }
    { const G = again(), q = put('b', 'spear', 200, H * 0.3); LF.step(0.9); const near = put('b', 'battery', 250, H * 0.45); LF.step(0.6); free(); LF.launch('b', 0, 1); LF.step(0.2); const d = zap('p', 200, H * 0.8); o.meet = { hit: logs('arc').map(e => e.hit), star: G.shots.filter(s => s.el === 'spear').length }; }
    { const G = again(), a = arc('p', 200, H * 0.8); LF.launch; free(); G.b.lv.arc = 1; LF.cast('b', 'arc', 200, H * 0.2); LF.launch('b', 0, 1); LF.step(2); o.two = { left: G.shots.length, n: logs('arc').length, me: 5000 - G.p.hp, them: 5000 - G.b.hp }; }
    { const G = again(), d = put('p', 'arc', 200, H * 0.6), w = put('b', 'bear', 200, H * 0.4), b = put('b', 'battery', 250, H * 0.45); LF.step(1); b.x = 250; b.y = d.y; LF.step(0.3); const none = logs('arc').length; w.x = d.x; w.y = d.y - 4; LF.step(0.1); o.wait = { none, hit: logs('arc').map(e => e.hit), left: G.shots.length, bear: hurtOf(w), next: hurtOf(b) }; }
    { const G = again(), d = arc('p', 200, H * 0.86); free(); G.p.lv.duplicator = 1; LF.cast('p', 'duplicator', 200, H * 0.6); LF.step(0.8); G.shots.length = 0; free(); LF.cast('p', 'arc', 200, H * 0.86); LF.launch('p', 0, -1); let most = 0; for (let i = 0; i < 120; i++) { LF.step(1 / 60); most = Math.max(most, G.shots.filter(q => q.el === 'arc').length); } o.dup = [most, logs('arc').length]; }
    { const G = again(), w = put('b', 'bear', 200, H * 0.4); LF.step(1); zap('p', 200, H * 0.8); o.salt = G.log.filter(e => /ion/i.test(e.type)).length; }
    return o;
  });
  const j = n => Math.round(36 * 0.7 ** n);
  check('a shield takes the lightning that jumps to it, and what is inside it is not hurt', r.shield.a === 36 && r.shield.in === 0 && r.shield.shield === j(1), r.shield);
  check('it strikes a shield itself, and goes on from its bubble to what stands beside it', r.into.hit.join() === 'elytra' && r.into.shield === 36 && r.into.in === 0 && r.into.beside === j(1), r.into);
  check('on the striped wall it ends without scattering', r.gate[0] === 0, r.gate);
  check('a rubber hand can\'t catch it: it flies on past to their end, and the hand is not hurt', r.hand.own === 'p' && !r.hand.grabs && r.hand.hit === 'end' && !r.hand.hurt && r.hand.bent === 0 && r.hand.them === 72, r.hand);
  check('...nor your own, on its way out', r.ownHand.own === 'p' && !r.ownHand.grabs && r.ownHand.hit === 'end' && r.ownHand.them === 72, r.ownHand);
  check('...nor yours, with one of theirs coming', r.theirs.own === 'b' && !r.theirs.grabs && r.theirs.hit === 'end' && r.theirs.me === 72, r.theirs);
  check('...and the hand is free to catch the star behind it', r.free === 'true', r.free);
  check('switched on in the Balance Lab, it catches it and throws it back, still lightning', r.grab.own === 'b' && r.grab.el === 'arc' && r.grab.grabs === 1, r.grab);
  check('it ends on a star flying at it', r.meet.hit.join() === 'meet', r.meet);
  check('two of them that meet are both over', r.two.left === 0 && r.two.n === 2 && !r.two.me && !r.two.them, r.two);
  check('one that waits strikes what walks into it, at half its damage', !r.wait.none && r.wait.left === 0 && r.wait.hit.join() === 'touch' && r.wait.bear === 18 && r.wait.next === 13, r.wait);
  check('through a Duplicator it becomes two, and both strike', r.dup[0] === 2 && r.dup[1] === 2, r.dup);
  check('there is no salt in it', r.salt === 0);
}

// ---------- 4. its settings ----------
if (want(4)) {
  const r = await E(() => {
    const H = LF.H, o = {}, two = (more, gap = 62) => { use(more); again(); const a = put('b', 'battery', 60, H * 0.36), b = put('b', 'battery', 60 + gap, H * 0.36), c = put('b', 'battery', 60 + gap * 2, H * 0.36); LF.step(0.6); zap('p', a.x, H * 0.8); return [hurtOf(a), hurtOf(b), hurtOf(c)]; };
    o.base = two({}); o.off = two({ 'arc.scatter': false }); o.short = two({ 'arc.jump': 5 }); o.long = two({ 'arc.jump': 200 }, 130); o.one = two({ 'arc.hops': 1 }); o.full = two({ 'arc.fall': 1 }); o.none = two({ 'arc.fall': 0 });
    use({ 'arc.edges': false }); { again(); const a = put('b', 'battery', 330, H * 0.1); LF.step(0.6); a.x = 330; a.y = 46; zap('p', 300, H * 0.8); o.edges = hurtOf(a); }
    const pl = on => { use({ 'arc.player': on }); const G = again(), a = put('b', 'battery', 60, H * 0.1); LF.step(0.6); a.y = 60; zap('p', a.x, H * 0.8); return [hurtOf(a), 5000 - G.b.hp]; }; o.player = [pl(false), pl(true)];
    use({ 'arc.speed': 1 }); { again(); const d = arc('p', 200, H * 0.8), y = d.y; LF.step(0.25); o.speed = (y - d.y) / 0.25; } use({ 'arc.on': false }); again(); free(); o.on = !!LF.cast('p', 'arc', 200, H * 0.8); use({}); return o;
  });
  check('the switch turns scattering off', r.base.join() === '36,25,18' && r.off.join() === '36,0,0', r);
  check('how far it jumps, how many times and how weak it gets are settings', r.short.join() === '36,0,0' && r.long.join() === '36,25,18' && r.one.join() === '36,25,0' && r.full.join() === '36,36,36' && r.none.join() === '36,0,0', r);
  check('off the ends and the sides it needn\'t', r.edges === 0, r.edges);
  check('it only jumps to the player if you say so', r.player[0].join() === '36,0' && r.player[1].join() === '36,25', r.player);
  check('its speed, and whether it is in the game at all', r.speed > 150 && r.speed < 200 && !r.on, r);
}

// ---------- 5. a finger, the bot, its card ----------
if (want(5)) {
  await E(() => { again(); LF.showScr('arena'); LF.manual(false); free(); LF.G.p.deck = LFSlots.put(LFSlots.fill([], null, LFSlots.START), 'arc', 1); });   // (in the arrowhead's slot)
  const at = await E(() => ({ w: innerWidth, H: innerHeight }));
  const cdp = await context.newCDPSession(page), touch = async (pts, ms = 10) => { for (const [i, q] of pts.entries()) { await cdp.send('Input.dispatchTouchEvent', { type: i ? 'touchMove' : 'touchStart', touchPoints: [{ x: q[0], y: q[1] }] }); await page.waitForTimeout(ms); } await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); };
  const X = at.w / 2 + 42, Y = at.H * 0.66, tick = Array.from({ length: 21 }, (_, i) => [-10 + 3 * (i - 10), 27 + 5.6 * Math.abs(i - 10)]).map(q => [X + q[0], Y + q[1]]);
  await touch(tick); await page.waitForTimeout(500);
  const d = await E(() => LF.G.shots.map(q => ({ el: q.el, st: !!q.staged, x: q.x, y: q.y })));
  check('its slot\'s shape by a real finger brings one up, waiting', d.length === 1 && d[0].el === 'arc' && d[0].st, d);
  const s = await E(() => { const q = LF.G.shots[0]; return LF.toScreen ? LF.toScreen(q.x, q.y - 8) : null; });
  await touch(Array.from({ length: 8 }, (_, i) => [(s ? s.x : X), (s ? s.y : Y) - i * 14])); await page.waitForTimeout(60);
  const g = await E(() => LF.G.shots.map(q => ({ el: q.el, st: !!q.staged, vy: q.vy }))); check('...and a hold, slide and let go sends it', g.length === 0 || !g[0].st && g[0].vy < 0, g);
  const b = await E(() => { LF.manual(true); const o = { thrown: 0, chained: 0, games: 8 }; for (let i = 0; i < o.games; i++) { const G = again(); put('p', 'battery', 120, LF.H * 0.7); put('p', 'mirror', 180, LF.H * 0.7); put('p', 'hand', 300, LF.H * 0.74); LF.bot(true); for (const k in G.bot.deck) G.bot.deck[k] = false; G.bot.deck.arc = true; LF.step(9); if (logs('botcast').some(e => e.kind === 'arc')) o.thrown++; if (logs('arc').some(e => e.own === 'b' && e.took.length)) o.chained++; } LF.bot(false); return o; });
  check('a bot throws them, mostly where your things stand close together', b.thrown === b.games && b.chained >= b.games / 2, b);
  const c = await E(() => { const B = LFBalance.of('arc'), L = 1 + LF_CONFIG.labs.findIndex(l => (l.cards || []).includes('arc')); return { name: B.name, rarity: B.rarity, need: B.need, lab: L, kind: LFSlots.coreOf ? LFSlots.coreOf('arc') : LFSlots.CORE.find(k => k.cards.includes('arc')).id, pic: !!LFUI.H && LFUI.H.hexCard('arc', 'own').length > 2000, stats: LF.statList('arc').map(q => q[0]) }; });
  check('its card: a Prime of three oxygens, a projectile, opened at Clearance 4, with its picture', c.name === 'Lightning Arc' && c.rarity === 'Prime' && c.need.O === 3 && c.lab === 4 && c.pic && c.stats.includes('Jumps'), c);
}

// ---------- 8. it charges ionized water, as a battery does, only weaker (the owner, 2026-12-30) ----------
if (want(8)) {
  const r = await E(() => {
    const H = LF.H, o = {}, W = [];
    // a trail of ionized water (or plain) up the arena at x, from a to b (shares of its length)
    window.trail = (x, a, b, ion = true, own = 'p') => { for (let y = H * a; y >= H * b; y -= 9) LF.G.puds.push({ x, y, own, t: 0, r: 9, seed: 1, bid: null, ion }); };
    const at = (q, x, y) => { q.x = x; q.y = y; return q; }, wet = () => LF.G.puds.filter(q => q.ion).length, w = () => logs('arcwater').slice(-1)[0];
    const scene = (more = {}, go = () => zap('p', 200, H * 0.86)) => { use(more); const G = again();
      const side = put('b', 'mirror', 240, H * 0.4), on = put('b', 'mirror', 320, H * 0.4), far = put('b', 'mirror', 60, H * 0.45), wall = put('b', 'wall', 200, H * 0.3), mine = put('p', 'hand', 200, H * 0.62); LF.step(1.2);
      at(side, 236, H * 0.4); at(on, 300, H * 0.4); at(far, 60, H * 0.45); at(mine, 226, H * 0.62); trail(200, 0.7, 0.36); const n0 = G.puds.length; const d = go(); LF.step(1 / 60);
      const q = { side: hurtOf(side), on: hurtOf(on), far: hurtOf(far), wall: hurtOf(wall), mine: hurtOf(mine), hp: [5000 - G.p.hp, 5000 - G.b.hp], wet: wet(), water: G.puds.length, n0, log: w(), arcs: G.shots.filter(s => s.el === 'arc').length, bolts: G.bolts.length, say: G.texts.map(t => t.s) }; use({}); return q; };
    o.base = scene(); o.off = scene({ 'arc.water': false }); o.weak = scene({ 'arc.waterK': 0.5 }); o.theirs = scene({ 'arc.waterOwn': false }); o.on = scene({ 'arc.waterEnds': false });
    { const G = again(); trail(200, 0.7, 0.36, false); const d = zap('p', 200, H * 0.86); o.plain = [logs('arcwater').length, 5000 - G.b.hp]; }
    { const G = again(); trail(200, 0.7, 0.03); zap('p', 200, H * 0.86); o.end = [5000 - G.p.hp, 5000 - G.b.hp, w().ends]; }
    { const G = again(); trail(300, 0.97, 0.7); zap('p', 300, H * 0.8); o.own = [5000 - G.p.hp, 5000 - G.b.hp, w().ends]; }
    { const G = again(); trail(200, 0.8, 0.6); const d = put('p', 'arc', 200, H * 0.7); LF.step(0.1); o.wait = [logs('arcwater').length, G.shots.length, wet()]; }
    { const G = again(), a = put('b', 'mirror', 200, H * 0.4), b = put('b', 'mirror', 300, H * 0.4); LF.step(1.2); at(a, 200, H * 0.4); at(b, 262, H * 0.4); trail(262, 0.4, 0.03); zap('p', 200, H * 0.86); o.through = { a: hurtOf(a), b: hurtOf(b), n: logs('arcwater').length, foe: 5000 - G.b.hp }; }
    { use({ 'arc.scatter': false }); const G = again(), b = put('b', 'bear', 200, H * 0.4), m = put('b', 'mirror', 90, H * 0.4); LF.step(1.2); b.ion = true; at(m, b.x + 62, b.y); zap('p', 200, H * 0.86); o.bear = { n: logs('arcwater').length, bear: hurtOf(b), next: hurtOf(m), ion: !!b.ion }; use({}); }
    { const G = again(); trail(200, 0.7, 0.36); G.gate = 5; const d = arc('p', 200, H * 0.86); LF.step(0.5); o.gate = logs('arcwater').length; }
    { const G = again(), v = put('b', 'mirror', 236, H * 0.4); LF.step(1.2); at(v, 236, H * 0.4); trail(200, 0.7, 0.36); free(); LF.battery('p', 200, H * 0.72); LF.step(0.1); o.battery = { gone: !G.mirrors.includes(v), arc: logs('arcwater').length, z: logs('discharge').length }; }
    return o;
  });
  const b = r.base;
  check('it goes into ionized water it comes to: that takes it all, and the water is plain again', b.log && b.arcs === 0 && b.wet === 0 && b.water === b.n0 && b.log.water === b.n0 && b.say.includes('Discharge!') && b.bolts > 6, b);
  check('...everything near the water is hurt for its damage, on both sides, and on from there to what is close to that', b.side === 36 && b.on === 36 && b.mine === 36 && b.log.dmg === 36, b);
  check('...weaker than a battery: that destroys the same mirror outright', r.battery.gone && r.battery.z === 1 && !r.battery.arc, r.battery);
  check('...but not what is far off, nor a wall beside it, as for a battery, nor a player it doesn\'t get to', b.far === 0 && b.wall === 0 && b.hp.join() === '0,0', b);
  check('water that reaches their end hurts them, and at your own end, you', r.end[1] >= 36 && r.end[0] === 0 && r.end[2].join() === 'b' && r.own[0] >= 36 && r.own[1] === 0 && r.own[2].join() === 'p', [r.end, r.own]);
  check('plain water does nothing to it', r.plain[0] === 0 && r.plain[1] >= 36, r.plain);
  check('set down in ionized water, it goes into it there', r.wait.join() === '1,0,0', r.wait);
  check('what it jumps to carries it into the water that stands in, and is not hurt twice', r.through.n === 1 && r.through.a === 36 && r.through.b === 25 && r.through.foe >= 36, r.through);
  check('an ionized water bear is ionized water too', r.bear.n === 1 && r.bear.bear === 36 && r.bear.next === 36 && !r.bear.ion, r.bear);
  check('not before the striped wall is up', r.gate === 0, r.gate);
  check('its settings: on or off, how much, your own things or not, and whether it flies on', !r.off.log && r.off.wet === r.off.n0 && r.weak.side === 18 && r.weak.log.dmg === 18 && r.theirs.mine === 0 && r.theirs.side === 36 && r.on.log && r.on.wall > 0 && b.wall === 0, { off: r.off, weak: r.weak, theirs: r.theirs, on: r.on });
  await E(() => use({}));
}

// ---------- 6. how it looks: waiting, in flight, striking, all of it light ----------
if (want(6)) {
  await page.goto(pathToFileURL(FILE).href + '?a3'); await page.waitForFunction(() => window.LF && window.LF.G);
  await E(() => { LF.showScr('arena'); LF.reset(3); LF.manual(true); LF.bot(false); const G = LF.G; G.wait = 0; G.phase = 'play'; G.gate = 0; });
  await page.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 60000 }); await page.waitForFunction(() => LFArena3D.info().warmed, null, { timeout: 60000 });
  const fr = n => page.evaluate(n => new Promise(r => { const f = () => n-- > 0 ? requestAnimationFrame(f) : r(); f(); }), n), shot = async n => { await fr(4); if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `arc-${n}.png`) }); };
  const look = () => E(() => { const d = LF.G.shots.find(q => q.el === 'arc'); if (!d) return null; const f = LF.arcFx(d, LF.G.t), P = LF.arcPts(d); const pts = l => Array.from({ length: l.p.length / 3 }, (_, i) => l.p.slice(i * 3, i * 3 + 3)), Z = P.map(l => pts(l).map(q => q[2])); return { lines: P.length, glow: f.nq, wide: Math.max(...f.rb.map(r => r.w)), far: Math.round(Math.max(...P.flatMap(pts).map(q => Math.hypot(q[0] - d.x, q[1] - d.y)))), foot: Z.map(z => z[0]), end: Z.slice(1).map(z => z[z.length - 1]), high: Z.map(z => Math.max(...z)), bad: [f.rb.flatMap(r => r.pts), f.q].flat().filter(v => !Number.isFinite(v)).length, most: Math.max(...f.rb.map(r => r.pts.length / 3)), z: LF.shotLook(d).z }; });
  await E(() => { const free = s => { LF.G[s].slots = LF.G[s].slots.map(() => null); }; free('b'); LF.cast('b', 'mirror', 150, LF.H * 0.3); free('b'); LF.cast('b', 'battery', 220, LF.H * 0.34); free('b'); LF.castWall('b', 'wall', 200, LF.H * 0.42); LF.step(1.6); free('p'); LF.cast('p', 'arc', 200, LF.H * 0.84); LF.step(0.5); }); await shot('waits'); const a = await look();
  await E(() => { LF.launch('p', 0, -1); LF.step(0.05); }); await shot('leaves'); const b = await look();
  await E(() => LF.step(0.28)); await shot('flies'); const c = await look();
  const hz = await E(() => { const o = [], d = LF.G.shots.find(q => q.el === 'arc'); for (let s = 0; s < 400; s += 4) o.push(LF.arcHop(s)); return { top: [0, 1, 2, 3].map(n => Math.max(...o.filter(h => h.n === n).map(h => h.z))), ends: o.length }; });
  await E(() => { let n = 0; while (LF.G.shots.some(q => q.el === 'arc') && n++ < 200) LF.step(1 / 60); LF.step(0.06); }); const e = await E(() => ({ bolts: LF.G.bolts.length, arc: LF.G.log.filter(q => q.type === 'arc').length })); await shot('strikes');
  check('waiting, it is a spark with many thin forks reaching down to the floor round it (two loose curves looked like noodles), inside its circle', a.lines === 12 && a.wide < 6 && a.far > 8 && a.far < 26, a);
  check('in flight it bounces: a line for each bounce, from the floor up and down to the floor again', b.lines >= 1 && c.lines >= 2 && c.lines <= 4 && c.foot.slice(0, -1).every(z => z < 1.5) && c.end.every(z => z < 1.5) && c.high.slice(1, 2).every(z => z > 12), { b, c });
  check('...thin, and small: no wider than a waiting star\'s blade, and under two bounces long (it was over twice as wide)', c.wide <= 8.01 && c.far <= 135, c);
  check('its first bounces are smaller, then they are all alike', hz.top[0] < hz.top[1] && hz.top[1] < hz.top[2] && Math.abs(hz.top[2] - hz.top[3]) < 1, hz);
  const sz = await E(() => { const o = {}, K = LF.CARDS.arc, d = { id: 4, own: 'p', el: 'arc', born: LF.G.t - 9, ux: 0, uy: -1, bow: 1, x: 200, y: 100, trav: 400, atr: Array.from({ length: 101 }, (_, i) => [200, 500 - i * 4, i * 4]).flat() }, m = () => { const f = LF.arcFx(d, 1), P = LF.arcPts(d); return [Math.max(...f.rb.map(r => r.w)), P.length, Math.round(Math.max(...P.map(l => Math.max(...l.p.filter((_, i) => i % 3 === 2)))))]; };
    o.was = m(); const t = (k, v) => { const w = K[k]; K[k] = v; const r = m(); K[k] = w; return r; }; o.thick = t('thick', 2); o.tail = t('tail', 4); o.high = t('high', 60); o.hop = t('hop', 40); o.names = ['hop', 'high', 'zig', 'lean', 'tail', 'thick'].every(k => LFBalance.stats('arc').some(s => s.k === k)); return o; });
  check('how long, high and thick it is, and how many bounces it shows, are settings', sz.names && sz.thick[0] === sz.was[0] * 2 && sz.tail[1] > sz.was[1] && sz.high[2] > sz.was[2] * 1.8 && sz.hop[1] >= sz.was[1], sz);
  // from above: how far to the side of its way it is, where it comes down and in between, going straight up, slanted, and with the other foot first
  const zg = await E(() => { const K = LF.CARDS.arc, keep = [K.tail, K.zig], o = {}; K.tail = 9;
    const run = (ux, uy, bow) => { const d = { id: 4, own: 'p', el: 'arc', born: LF.G.t - 9, ux, uy, bow, x: 200 + ux * 400, y: 500 + uy * 400, trav: 400, atr: Array.from({ length: 101 }, (_, i) => [200 + ux * i * 4, 500 + uy * i * 4, i * 4]).flat() }, off = (x, y) => (x - 200) * -uy + (y - 500) * ux, P = LF.arcPts(d).reverse();
      const all = P.flatMap(l => Array.from({ length: l.p.length / 3 }, (_, i) => off(l.p[i * 3], l.p[i * 3 + 1]))); return { down: P.map(l => Math.round(off(l.p[0], l.p[1]) * 10) / 10), splash: P.every(l => l.from && Math.hypot(l.from[0] - l.p[0], l.from[1] - l.p[1]) < 0.01), left: Math.round(-Math.min(...all)), right: Math.round(Math.max(...all)) }; };
    o.up = run(0, -1, 1); o.other = run(0, -1, -1); o.slant = run(0.6, -0.8, 1); K.zig = 0; o.none = run(0, -1, 1); [K.tail, K.zig] = keep; o.zig = K.zig; return o; });
  const turns = q => q.down.length >= 5 && q.down[0] === 0 && q.down.slice(2).every((v, i) => Math.sign(v) === -Math.sign(q.down[i + 1])) && q.down.slice(2).every(v => Math.abs(Math.abs(v) - zg.zig) < 0.2);
  check('it zigzags: it comes down on one side of its way, then on the other', turns(zg.up) && turns(zg.slant) && turns(zg.other), zg);
  check('...a little, and as far to the left as to the right (it always bowed to one side)', [zg.up, zg.other, zg.slant].every(q => Math.abs(q.left - q.right) <= 4 && Math.max(q.left, q.right) <= 20), zg);
  check('...with its splash of light where it comes down', [zg.up, zg.other, zg.slant].every(q => q.splash), zg);
  check('...and 0 in the Balance Lab has it come down in a line', zg.none.down.every(v => Math.abs(v) < 0.05), zg.none);
  check('every point of it is a real place, and no line is longer than the arena can draw', [a, b, c].every(q => q.bad === 0 && q.most <= 64), [a, b, c]);
  check('it strikes in a burst of lightning', e.arc === 1 && e.bolts >= 8, e);
}

// ---------- 7. a live duel: the guest's phone sees the host's arc, and its own ----------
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
    await at(host, () => LF.bot(false));
    await at(host, () => { const go = (s, k, x, y) => { LF.G[s].slots = LF.G[s].slots.map(() => null); if (k === 'wall') LF.castWall(s, 'wall', x, y); else LF.cast(s, k, x, y); LF.G[s].slots = LF.G[s].slots.map(() => null); }; go('b', 'wall', 200, LF.H * 0.36); go('b', 'mirror', 200, LF.H * 0.28); });
    await sleep(2600); await at(host, () => { LF.cast('p', 'arc', 200, LF.H * 0.8); });
    check('the host\'s arc waits on the guest\'s phone, as an arc', await until(guest, () => LF.G.shots.some(d => d.el === 'arc' && d.own === 'b' && d.staged)));
    await at(guest, () => { window.seen = { fly: 0, bolts: 0, shape: 0 }; const f = () => { for (const d of LF.G.shots) if (d.el === 'arc' && !d.staged) { seen.fly++; seen.shape = Math.max(seen.shape, ...LF.arcPts(d).map(l => l.p.length)); } seen.bolts = Math.max(seen.bolts, LF.G.bolts.filter(b => b.pop).length); requestAnimationFrame(f); }; f(); });
    await at(host, () => LF.launch('p', 0, -1)); await sleep(1500);
    const g = await at(guest, () => ({ ...seen, wall: LF.G.p.walls[0] && LF.G.p.walls[0].hp, mirror: LF.G.mirrors[0] && LF.G.mirrors[0].hp / LF.G.mirrors[0].max })), h = await at(host, () => LF.G.log.filter(e => e.type === 'arc').map(e => [e.hit, e.took.length]));
    check('...flies there as one, strikes their wall, and is seen to jump on to the mirror behind it', g.fly > 2 && g.shape > 6 && h.length === 1 && h[0].join() === 'wall,1' && g.bolts >= 1 && g.wall < 100 && g.mirror < 1, { g, h });
    await at(guest, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); }); await at(host, () => { LF.G.b.slots = LF.G.b.slots.map(() => null); });
    check('the guest\'s own comes up on both phones', await at(guest, () => { return LF.cast('p', 'arc', 120, LF.H * 0.76); }) && await until(host, () => LF.G.shots.some(d => d.el === 'arc' && d.own === 'b' && d.staged)));
    await until(guest, () => LF.G.shots.some(d => d.el === 'arc' && d.own === 'p' && d.staged));
    await at(guest, () => LF.netThrow(0, -1)); check('...and, thrown, flies on the host\'s', await until(host, () => LF.G.log.filter(e => e.type === 'arc').length === 2));
    // the trail of a water bear, ionized: the host's arc goes into it, and the guest sees the same water take it
    await sleep(700); await at(host, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); LF.bear('p', 300, LF.H * 0.78); LF.send('p', 0, -1); }); await sleep(2600);
    await Promise.all([host, guest].map(t => at(t, () => { for (const q of LF.G.puds) q.ion = true; }))); const wet = await at(guest, () => LF.G.puds.length);
    await at(guest, () => { window.said = false; const f = () => { said = said || LF.G.texts.some(t => t.s === 'Discharge!'); requestAnimationFrame(f); }; f(); });
    await at(host, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); LF.cast('p', 'arc', 300, LF.H * 0.88); LF.launch('p', 0, -1); });
    const went = await until(host, () => LF.G.log.some(e => e.type === 'arcwater')); await sleep(500);
    const gw = await at(guest, () => ({ said, spent: LF.G.puds.filter(q => q.zt != null).length, ion: LF.G.puds.filter(q => q.ion).length }));
    check('in ionized water the shock runs through the same water on the guest\'s phone', went && wet > 5 && gw.said && gw.spent > 5 && gw.ion < gw.spent, { went, wet, ...gw });
  }
  check('no page errors on either phone', !host.errors.length && !guest.errors.length, [host.errors, guest.errors]);
}

check('no page errors', errors.length === 0, errors);
console.log(`\n${pass} passed, ${fail} failed`);
await browser.close();
process.exit(fail ? 1 : 0);
