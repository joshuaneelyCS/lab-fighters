// Headless checks that a live duel flows on the guest's phone (index.html, "live duels"): two phones with a real connection's delay
// between them throw stars and bombs, straight, bent and off the sides, and send a crawler and a water bear. On the phone that doesn't
// run the duel nothing may ever jump: what it is off by is worked off as it moves. A throw isn't taken back while the connection stalls.
// Needs the matchmaking server: npm run server:dev (ws://127.0.0.1:8799/ws).
// Usage: node tests/duel-smooth.test.mjs [ws url]   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests)
import { createRequire } from 'module';
import { pathToFileURL, fileURLToPath } from 'url';
import path from 'path';
import os from 'os';
import { needServer } from './need-server.mjs';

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
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(URL_);
  await page.waitForFunction(() => window.LF && LF.G && window.LFProgress && LFProgress.pro);
  await page.evaluate(n => { LF.prog.HOST.setName(n); Object.assign(LF_CONFIG.online, { wait: 120, alone: 120 }); LF.prog.HOST.dev.skipTutorial(); }, name);
  await page.click('#tdone [data-act="go"]');
  await page.waitForFunction(() => !document.getElementById('tdone') && LF.scr === 'home' && LFOnline.up);
  return { name, page, errors, E: (f, a) => page.evaluate(f, a) };
}
const nap = ms => new Promise(r => setTimeout(r, ms));
async function battle(P) {
  await P.page.waitForFunction(() => LF.scr === 'home' && !document.querySelector('.ov,.sh') && !LF.kit.K.on && !LFUI.match.busy);
  await P.page.click('#hub [data-act="battle"]'); await P.page.waitForSelector('#mm');
}
// a flick from a star or bomb drawn at (x, y): a radians off straight up, bent or not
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
      if (!ids.has(o)) ids.set(o, ++n); const i = ids.get(o);
      if (!R.o.has(i)) R.o.set(i, { k: k === 'shot' ? o.el : k, own: o.own, p: [] });
      if (k === 'shot' ? !o.staged && o.held == null : o.st === 'crawl' || o.st === 'walk') R.o.get(i).p.push([G.t, o.x, o.y, Math.hypot(o.ex || 0, o.ey || 0)]);
    }
  };
  requestAnimationFrame(f);
});
async function seen(P, k, own) {
  const os = await P.E(() => { window.__w.on = false; return [...window.__w.o.values()]; }), H = await P.E(() => LF.H);
  const V = { spear: 0.21 * H, ball: 0.23 * H, crawler: 0.085 * H, bear: 0.075 * H }, o = os.filter(q => q.k === k && q.own === own && q.p.length > 10).pop();
  if (!o) return { none: true };
  const jumps = [];
  for (let i = 1; i < o.p.length; i++) { const [t0, x0, y0] = o.p[i - 1], [t, x, y] = o.p[i], s = Math.hypot(x - x0, y - y0); if (s > V[k] * (t - t0) * 1.9 + 1.5) jumps.push([Math.round((t - o.p[0][0]) * 1000), Math.round(s)]); }
  return { frames: o.p.length, jumps, off: Math.round(o.p[o.p.length - 1][3]), first: o.p[0], last: o.p[o.p.length - 1] };
}

try {
  const [A, B] = await Promise.all([phone('Alice'), phone('Bob')]);
  await battle(A); await nap(400); await battle(B);
  await Promise.all([A, B].map(async P => { await P.page.waitForSelector('#vs'); await nap(700); await P.page.click('#vs').catch(() => {}); await P.page.waitForFunction(() => LF.net.role && LF.G.phase === 'play' && LF.scr === 'arena'); }));
  check('a live duel: Alice\'s phone runs it, Bob is the guest', await A.E(() => LF.net.role) === 'host' && await B.E(() => LF.net.role) === 'guest');
  const trip = (ms, j) => Promise.all([A, B].map(P => P.E(t => { window.__trip = t; }, [ms, j])));
  const fresh = async () => {        // a clear board, every card ready, both in full health
    await A.E(() => { const G = LF.G; for (const s of ['p', 'b']) { G[s].slots.fill(null); G[s].walls = []; G[s].hp = G[s].max; } G.shots = []; G.crawlers = []; G.bears = []; if (G.clock > 0) G.clock = 110; });
    await B.E(() => LF.G.p.slots.fill(null)); await nap(700);
  };
  const see = async (k, own, f, ms) => { await fresh(); await watch(B); await f(); await nap(ms); return seen(B, k, own); };
  const flows = (name, r, near = 10) => check(name, !r.none && !r.jumps.length && r.off <= near, r.none ? 'never seen' : { frames: r.frames, jumps: r.jumps, off: r.off });

  for (const [net, ms, j] of [['an ordinary connection', 60, 25], ['a poor one', 140, 60]]) {
    await trip(ms, j);
    flows(`${net}: the guest's star flies without a jump, and ends where the host has it`, await see('spear', 'p', () => flick(B, 'spear', 200, 540, 0.1), 2400));
    flows(`${net}: ...a bent one too`, await see('spear', 'p', () => flick(B, 'spear', 140, 540, 0.1, 0.9), 2400));
    flows(`${net}: ...and a bomb, off the sides`, await see('ball', 'p', () => flick(B, 'ball', 200, 540, 1.1), 3600), 14);
    flows(`${net}: the host's star and...`, await see('spear', 'b', () => flick(A, 'spear', 200, 540, -0.1, 0.8), 2400));
    flows(`${net}: ...bomb come smoothly as well`, await see('ball', 'b', () => flick(A, 'ball', 200, 540, 0.9), 2800), 14);
  }
  const send = async () => { await B.E(() => { LF.cast('p', 'crawler', 110, 600); LF.cast('p', 'bear', 280, 600); }); await nap(2600); await B.E(() => { LF.sendCrawl('p', 0.1, -1); LF.send('p', 0.5, -0.85); }); };
  flows('a crawler the guest sends walks without a jump', await see('crawler', 'p', send, 2500));
  flows('...and so does a water bear', await see('bear', 'p', send, 2500));

  // ---- the connection stalls as the guest throws: the star flies on, it isn't handed back ----
  await trip(60, 10); await fresh();
  await B.E(() => LF.cast('p', 'spear', 200, 560)); await nap(900);
  await trip(900, 0); await watch(B);
  await B.E(() => { const st = LF.G.shots.find(d => d.own === 'p' && d.staged), pts = []; for (let k = 0; k <= 12; k++) pts.push({ x: st.x, y: st.y - 12 * k, t: performance.now() - (12 - k) * 9 }); LF.flickStar(pts, st); });
  await nap(1600);
  const held = await B.E(() => { const d = LF.G.shots.find(o => o.own === 'p'); return d && { staged: !!d.staged, y: Math.round(d.y) }; });
  check('a star thrown into a stalled connection isn\'t put back in the guest\'s hand', held && !held.staged && held.y < 460, held);
  await trip(60, 10);
  // ---- the two phones count a cooldown differently (a friend's phone with an older game, or one the app put to sleep: 2026-12-19) ----
  // the guest's phone thinks its card is ready: drawn a little early it is made all the same; drawn far too early the guest is told, and has its slot back
  await fresh(); await B.E(() => { LF.G.b.slots.fill(null); LF.cast('p', 'wall', 130, 600); }); await nap(600);
  const walls = () => A.E(() => LF.G.b.walls.length), free = () => B.E(() => LF.G.p.slots.filter(o => !o).length), full = await free();
  await A.E(() => { for (const o of LF.G.b.slots) if (o) o.t = 0.4 * o.dur; });
  const w0 = await walls(); await B.E(() => { LF.G.p.slots.fill(null); LF.cast('p', 'wall', 270, 560); }); await nap(700);
  const w1 = await walls();
  check('the guest draws a wall its own phone has ready, the host\'s has 40% of the wait left: it goes up', w0 === 1 && w1 === 2, { w0, w1 });
  await A.E(() => { for (const o of LF.G.b.slots) if (o) o.t = 0.95 * o.dur; });
  await B.E(() => { LF.G.p.slots.fill(null); LF.cast('p', 'wall', 200, 500); }); const took = await free(); await nap(900);
  const r = { walls: await walls(), took, back: await free(), refused: await A.E(() => LF.G.log.filter(e => e.type === 'refused').length) };
  check('...far too early: it doesn\'t, and the guest\'s phone gives the slot back instead of waiting for nothing', r.walls === 2 && r.took === full && r.back === r.took + 1 && r.refused === 1, r);
  check('nothing went wrong on either page', !A.errors.length && !B.errors.length, A.errors.concat(B.errors).slice(0, 4));
} catch (e) { check('the test ran to its end', false, e.message.slice(0, 400)); }
for (const b of all) await b.close().catch(() => {});
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
