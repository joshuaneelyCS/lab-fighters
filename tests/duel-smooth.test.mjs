// Headless checks that a live duel flows on the guest's phone (index.html, "live duels"): two phones with a real connection's delay
// between them throw the classes' projectiles, straight, bent and off the sides (a Wave and an Ice Flurry in all their parts), and send their
// specimens. On the phone that doesn't run the duel nothing may ever jump: what it is off by is worked off as it moves. A throw isn't taken back while the connection stalls.
// Needs the matchmaking server: npm run server:dev (ws://127.0.0.1:8799/ws).
// Usage: node tests/duel-smooth.test.mjs [ws url]   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests)
import { createRequire } from 'module';
import { pathToFileURL, fileURLToPath } from 'url';
import path from 'path';
import os from 'os';
import { needServer } from './need-server.mjs';
import { player, ready } from './player.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;
const WS = process.argv[2] || 'ws://127.0.0.1:8799/ws', SLOW = 90000;
await needServer(WS);
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };

const all = [];
async function phone(name) {         // each in a browser of its own, so neither waits for the other to draw
  const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu'] });
  all.push(browser);
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  context.setDefaultTimeout(SLOW);
  await context.addInitScript(u => {
    localStorage.setItem('lf.online.url', u);
    const W0 = window.WebSocket; let last = 0; window.__trip = [0, 0];   // the trip from the other phone: ms, give or take
    window.WebSocket = class extends W0 { set onmessage(f) { super.onmessage = e => { const at = last = Math.max(last, performance.now() + window.__trip[0] + (Math.random() * 2 - 1) * window.__trip[1]); setTimeout(() => f(e), at - performance.now()); }; } };
  }, WS);
  await context.addInitScript(player, { name, spec: name === 'Alice' ? 'thermal' : 'fluid' });
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(URL_);
  await ready(page);
  await page.evaluate(n => { LF.prog.HOST.setName(n); Object.assign(LF_CONFIG.online, { wait: 120, alone: 120 }); }, name);
  await page.waitForFunction(() => LF.scr === 'home' && LFOnline.up);
  return { name, page, errors, E: (f, a) => page.evaluate(f, a) };
}
const nap = ms => new Promise(r => setTimeout(r, ms));
async function battle(P) {
  await P.page.waitForFunction(() => LF.scr === 'home' && !document.querySelector('.ov,.sh') && !LF.kit.K.on && !LFUI.match.busy);
  await P.page.click('#hub [data-act="battle"]'); await P.page.waitForSelector('#mm');
}
// a flick from a projectile drawn at (x, y): a radians off straight up, bent or not
const flick = (P, el, x, y, a, bend = 0) => P.E(([el, x, y, a, bend]) => new Promise(done => {
  LF.cast('p', el, x, y);
  setTimeout(() => {
    const st = LF.G.shots.find(d => d.own === 'p' && d.staged && Math.abs(d.x - x) < 30), pts = []; if (!st) return done(false);
    for (let k = 0; k <= 14; k++) { const L = 170 * k / 14, b = bend * Math.sin(Math.PI * k / 14) * 45; pts.push({ x: st.x + Math.sin(a) * L + Math.cos(a) * b, y: st.y - Math.cos(a) * L + Math.sin(a) * b, t: performance.now() - (14 - k) * 9 }); }
    LF.flickStar(pts, st); done(true);
  }, 600);
}), [el, x, y, a, bend]);
// where everything that moves is, frame by frame. A jump: a step much longer than its speed makes it
const watch = P => P.E(() => {
  const R = window.__w = { on: true, o: new Map() }, ids = new WeakMap(); let n = 0;
  const f = () => {
    if (!R.on) return; requestAnimationFrame(f); const G = LF.G;
    for (const [k, L] of [['shot', G.shots], ['crawler', G.crawlers], ['bear', G.bears]]) for (const o of L) {
      if (!ids.has(o)) ids.set(o, ++n); const i = ids.get(o), K = LF.CARDS[o.card] || LF.CARDS[o.kind] || {};
      if (!R.o.has(i)) R.o.set(i, { k: o.card || o.kind || o.el, own: o.own, p: [] });
      if (k === 'shot' ? !o.staged && o.held == null : o.st === 'crawl' || o.st === 'walk') R.o.get(i).p.push([G.t, o.x, o.y, Math.hypot(o.ex || 0, o.ey || 0), k === 'shot' ? Math.hypot(o.vx || 0, o.vy || 0) : K.speed * LF.H * Math.max(o.mom || 1, o.card === 'thermal_beast' ? 1.7 : o.card === 'cryogenic_beast' ? K.slideK : 1)]);
    }
  };
  requestAnimationFrame(f);
});
async function seen(P, k, own) {      // all of them that were seen to move: a Wave is five
  const os = (await P.E(() => { window.__w.on = false; return [...window.__w.o.values()]; })).filter(q => q.k === k && q.own === own && q.p.length > 6);
  if (!os.length) return { none: true };
  const jumps = [];
  for (const o of os) for (let i = 1; i < o.p.length; i++) { const [t0, x0, y0,, v0] = o.p[i - 1], [t, x, y,, v] = o.p[i], s = Math.hypot(x - x0, y - y0); if (s > Math.max(v, v0) * (t - t0) * 1.9 + 1.5) jumps.push([Math.round((t - o.p[0][0]) * 1000), Math.round(s)]); }
  return { n: os.length, frames: Math.max(...os.map(o => o.p.length)), jumps, off: Math.round(Math.max(...os.map(o => o.p[o.p.length - 1][3]))) };
}

try {
  const [A, B] = await Promise.all([phone('Alice'), phone('Bob')]);
  await battle(A); await nap(400); await battle(B);
  await Promise.all([A, B].map(async P => { await P.page.waitForSelector('#vs'); await nap(700); await P.page.click('#vs').catch(() => {}); await P.page.waitForFunction(() => LF.net.role && LF.G.phase === 'play' && LF.scr === 'arena'); }));
  check('a live duel: Alice\'s phone runs it, Bob is the guest', await A.E(() => LF.net.role) === 'host' && await B.E(() => LF.net.role) === 'guest');
  const trip = (ms, j) => Promise.all([A, B].map(P => P.E(t => { window.__trip = t; }, [ms, j])));
  const fresh = async () => {        // a clear board, every card ready, both in full health
    await A.E(() => { const G = LF.G; for (const s of ['p', 'b']) { G[s].slots.fill(null); G[s].walls = []; G[s].hp = G[s].max; } G.shots = []; G.crawlers = []; G.bears = []; G.traps = []; G.acids = []; if (G.clock > 0) G.clock = 110; });
    await B.E(() => LF.G.p.slots.fill(null)); await nap(700);
  };
  const see = async (k, own, f, ms) => { await fresh(); await watch(B); await f(); await nap(ms); return seen(B, k, own); };
  const flows = (name, r, near = 10, n = 1) => check(name, !r.none && r.n >= n && !r.jumps.length && r.off <= near, r.none ? 'never seen' : r);

  for (const [net, ms, j] of [['an ordinary connection', 60, 25], ['a poor one', 140, 60]]) {
    await trip(ms, j);
    flows(`${net}: the guest's Salt Shuriken flies without a jump, and ends where the host has it`, await see('mineral_shot', 'p', () => flick(B, 'mineral_shot', 200, 540, 0.1), 2200));
    flows(`${net}: ...a bent one too`, await see('mineral_shot', 'p', () => flick(B, 'mineral_shot', 140, 540, 0.1, 0.9), 2200));
    flows(`${net}: ...and a Bouncy Bomb, off the sides`, await see('thermal_shot', 'p', () => flick(B, 'thermal_shot', 200, 540, 1.1), 3400), 14);
    flows(`${net}: ...all five parts of a Wave`, await see('fluid_shot', 'p', () => flick(B, 'fluid_shot', 200, 540, 0.2), 1900), 10, 5);
    flows(`${net}: ...all six of an Ice Flurry`, await see('cryogenic_shot', 'p', () => flick(B, 'cryogenic_shot', 200, 540, -0.2), 1500), 10, 6);
    flows(`${net}: ...and a Thorn Ball, growing as it goes`, await see('biotic_shot', 'p', () => flick(B, 'biotic_shot', 120, 560, 0.1), 1500));
    flows(`${net}: the host's bent star and...`, await see('mineral_shot', 'b', () => flick(A, 'mineral_shot', 200, 540, -0.1, 0.8), 2200));
    flows(`${net}: ...bomb come smoothly as well`, await see('thermal_shot', 'b', () => flick(A, 'thermal_shot', 200, 540, 0.9), 2600), 14);
    flows(`${net}: ...and its Wave`, await see('fluid_shot', 'b', () => flick(A, 'fluid_shot', 200, 540, 0.1), 1700), 10, 5);
  }
  // the specimens, two at a time, the guest's own and the host's
  const send = (P, l) => async () => { await P.E(l => { for (const [k, x] of l) { LF.G.p.slots.fill(null); LF.cast('p', k, x, 620); } }, l); await nap(700); await P.E(() => { for (const [f, a, b] of [['sendCrawl', 0.1, -1], ['send', 0.3, -0.95], ['send', -0.2, -0.95]]) LF[f]('p', a, b); }); };
  for (const l of [['kinetic_beast', 'thermal_beast'], ['fluid_beast', 'cryogenic_beast'], ['reactive_beast', 'charge_beast']]) for (const [P, own, who] of [[B, 'p', 'the guest'], [A, 'b', 'the host']]) {
    await fresh(); await watch(B); await send(P, l.map((k, i) => [k, i ? 290 : 110]))(); await nap(2300); const os = await B.E(() => { window.__w.on = false; return [...window.__w.o.values()]; });
    for (const k of l) { await B.E(o => { window.__w = { on: false, o: new Map(o.map((q, i) => [i, q])) }; }, os); const q = { fluid_beast: 'bear', reactive_beast: 'crawler' }[k] || k; flows(`${k}, sent by ${who}, walks without a jump`, await seen(B, q, own)); }
  }

  // ---- the connection stalls as the guest throws: the star flies on, it isn't handed back ----
  await trip(60, 10); await fresh();
  await B.E(() => LF.cast('p', 'mineral_shot', 200, 560)); await nap(900);
  await trip(900, 0); await watch(B);
  await B.E(() => { const st = LF.G.shots.find(d => d.own === 'p' && d.staged), pts = []; for (let k = 0; k <= 12; k++) pts.push({ x: st.x, y: st.y - 12 * k, t: performance.now() - (12 - k) * 9 }); LF.flickStar(pts, st); });
  await nap(1600);
  const held = await B.E(() => { const d = LF.G.shots.find(o => o.own === 'p'); return d && { staged: !!d.staged, y: Math.round(d.y) }; });
  check('a star thrown into a stalled connection isn\'t put back in the guest\'s hand', held && !held.staged && held.y < 460, held);
  await trip(60, 10);
  // ---- the two phones count a cooldown differently (a friend's phone with an older game, or one the app put to sleep: 2026-12-19) ----
  // the guest's phone thinks its card is ready: drawn a little early it is made all the same; drawn far too early the guest is told, and has its slot back
  await fresh(); await B.E(() => { LF.G.b.slots.fill(null); LF.cast('p', 'mineral_wall', 130, 600); }); await nap(600);
  const walls = () => A.E(() => LF.G.b.walls.length), free = () => B.E(() => LF.G.p.slots.filter(o => !o).length), full = await free();
  await A.E(() => { for (const o of LF.G.b.slots) if (o) o.t = 0.4 * o.dur; });
  const w0 = await walls(); await B.E(() => { LF.G.p.slots.fill(null); LF.cast('p', 'mineral_wall', 270, 560); }); await nap(700);
  const w1 = await walls();
  check('the guest draws a wall its own phone has ready, the host\'s has 40% of the wait left: it goes up', w0 === 1 && w1 === 2, { w0, w1 });
  await A.E(() => { for (const o of LF.G.b.slots) if (o) o.t = 0.95 * o.dur; });
  await B.E(() => { LF.G.p.slots.fill(null); LF.cast('p', 'mineral_wall', 200, 500); }); const took = await free(); await nap(900);
  const r = { walls: await walls(), took, back: await free(), refused: await A.E(() => LF.G.log.filter(e => e.type === 'refused').length) };
  check('...far too early: it doesn\'t, and the guest\'s phone gives the slot back instead of waiting for nothing', r.walls === 2 && r.took === full && r.back === r.took + 1 && r.refused === 1, r);
  check('nothing went wrong on either page', !A.errors.length && !B.errors.length, A.errors.concat(B.errors).slice(0, 4));
} catch (e) { check('the test ran to its end', false, e.message.slice(0, 400)); }
for (const b of all) await b.close().catch(() => {});
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
