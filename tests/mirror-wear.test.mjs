// Headless checks for three things the owner asked for together: a mirror turned by a finger goes round the way the finger goes and
// never flips its model over (its face turns beams the same either way round, so it takes the nearest); a laser beam wears a mirror
// it turns off by half its health, so the second beam shatters it as it burns out; and three quick taps on one of your constructs take
// it away (two quick taps in one spot), on its own or in a duel, where the guest's goes through the host. Chrome's headless shell,
// real touch events, no windows. Usage: node tests/mirror-wear.test.mjs   (ONLY=2,3 runs just those sections)
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import { levelOne } from './level-one.mjs';
import path from 'path';
import os from 'os';
import { noClocks } from './no-clocks.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;
const ONLY = (process.env.ONLY || '').split(',').filter(Boolean).map(Number), want = n => !ONLY.length || ONLY.includes(n);
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery'], all = v => Object.fromEntries(KS.map(k => [k, v]));
const DONE = { v: 9, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false, mats: {}, copies: all(0), lvl: all(1), own: all(1), bp: all(1) };
const SAVE = { rec: { w: 3, l: 1 }, muted: true, name: '', ob: DONE, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 0 } };

// a stand-in for PeerJS (as in mirror.test.mjs): two headless phones joined through this script, so an invite-link duel runs for real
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

const browser = await chromium.launch({ executablePath: EXE, headless: true });
async function phone(query = '') {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await context.addInitScript(levelOne);
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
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
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('badchem-alpha2', JSON.stringify(s)); } }, SAVE);
  await page.goto(URL_ + query);
  await page.waitForFunction(() => window.LF && LF.G, null, { timeout: 15000 }); await noClocks(page); await sleep(250);
  await page.evaluate(() => {
    window.FREE = () => { const G = LF.G; G.p.slots = G.p.slots.map(() => null); G.b.slots = G.b.slots.map(() => null); G.p.cool = {}; G.b.cool = {}; };
    window.STEPS = (sec, until) => { for (let t = 0; t < sec; t += 1 / 60) { LF.step(1 / 60); if (until && until()) return true; } return false; };
  });
  const cdp = await context.newCDPSession(page);
  return { context, page, errors, cdp, E: (fn, arg) => page.evaluate(fn, arg) };
}
async function practice() {
  const t = await phone();
  await t.E(() => document.querySelector('.nv[data-go="social"]').click()); await sleep(400);
  await t.E(() => document.querySelector('#socS [data-act="practice"]').click()); await sleep(800);
  await t.page.waitForFunction(() => LF.scr === 'arena', null, { timeout: 15000 });
  return t;
}
const FRESH = t => t.E(() => { LF.manual(true); LF.bot(false); LF.reset(4242, false); LF.G.wait = 0; LF.G.phase = 'play'; LF.G.gate = 0; LF.step(0.1); });
const tp = (x, y) => [{ x, y, id: 1, radiusX: 4, radiusY: 4, force: 1 }];
async function stroke(t, pts, ms = 300) {   // a finger along screen points
  await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: tp(pts[0].x, pts[0].y) });
  for (let i = 1; i < pts.length; i++) { await sleep(ms / pts.length); await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: tp(pts[i].x, pts[i].y) }); }
  await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
}
async function taps(t, x, y, n = 2, gap = 120) {   // quick taps at an arena point
  const s = await t.E(([x, y]) => LF.toScreen(x, y), [x, y]);
  for (let i = 0; i < n; i++) {
    if (i) await sleep(gap);
    await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: tp(s.x, s.y) }); await sleep(40);
    await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  }
  await sleep(60);
}

// ---------- 1. a mirror follows a finger round, past straight up, without flipping over ----------
if (want(1)) {
  const t = await practice(); await FRESH(t);
  const g = await t.E(() => { FREE(); LF.mirror('p', 200, LF.H * 0.7); LF.step(0.3); const m = LF.G.mirrors[0]; return { x: m.x, y: m.y, r: m.w / 2 + 3 }; });
  const pts = []; for (let k = 0; k <= 24; k++) { const a = (150 * Math.PI / 180) * k / 24; pts.push({ x: g.x + g.r * Math.cos(a), y: g.y + g.r * Math.sin(a) }); }   // an end swept 150° round, through straight up
  const seen = [];
  await t.E(() => { window.__a = []; const m = LF.G.mirrors[0], loop = () => { if (!window.__stop) { window.__a.push(m.a); requestAnimationFrame(loop); } }; loop(); });
  await stroke(t, await t.E(pts => pts.map(p => LF.toScreen(p.x, p.y)), pts), 600);
  const r = await t.E(() => { window.__stop = true; const a = window.__a.map(v => v * 180 / Math.PI); let jump = 0; for (let i = 1; i < a.length; i++) jump = Math.max(jump, Math.abs(a[i] - a[i - 1])); return { end: +a[a.length - 1].toFixed(1), jump: +jump.toFixed(1), n: a.length }; });
  check('dragged an end 150° round, past straight up: it ends turned 150°, the way the finger went', Math.abs(r.end - 150) < 6, r);
  check('...turning smoothly all the way: no half-turn jump (its model never flips over)', r.jump < 30, r);
  const beam = await t.E(() => { const m = LF.G.mirrors[0], b = LF.bounce(m, 0, -1), c = LF.bounce({ a: m.a - Math.PI }, 0, -1); return { b: b.map(v => +v.toFixed(3)), half: c.map(v => +v.toFixed(3)) }; });
  check('...and it turns a beam just as it would half a circle round (the same face either way)', Math.abs(beam.b[0] - beam.half[0]) < 1e-3 && Math.abs(beam.b[1] - beam.half[1]) < 1e-3, beam);
  check('no errors (turning)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 2. a beam wears a mirror by 0.3 of its damage (27 of 65): the third shatters it ----------
if (want(2)) {
  const t = await practice(); await FRESH(t);
  const r = await t.E(() => {
    const G = LF.G, H = LF.H, out = {};
    LF.CARDS.laser.selfHit = false;   // (a beam sent straight back would burn its own cannon down, long before the mirror is worn: tests/laser-bank)
    G.b.max = G.b.hp = 9000;   // the beams come back up the middle into their robot, for double: enough health to outlast both
    FREE(); LF.battery('b', 170, H * 0.22); FREE(); LF.laser('b', 200, H * 0.22); FREE(); LF.mirror('p', 200, H * 0.6); LF.step(0.2);
    const m = G.mirrors[0]; out.max = m.max;
    const fire = () => { FREE(); LF.aim('b', 0, 1); const c = G.lasers.find(o => o.own === 'b'); STEPS(9, () => !G.lasers.includes(c)); return c; };
    fire(); out.one = { hp: +m.hp.toFixed(2), there: G.mirrors.includes(m), hurt: G.p.hurt };
    const again = () => { G.cells.forEach(b => { b.pow = b.cap; }); FREE(); LF.laser('b', 200, H * 0.22); LF.step(0.2); }; again(); fire(); out.two0 = +m.hp.toFixed(2); again();
    FREE(); LF.aim('b', 0, 1); const c = G.lasers.find(o => o.own === 'b');
    STEPS(5 + 1); out.mid = { hp: +m.hp.toFixed(2), there: G.mirrors.includes(m), st: c.st };
    STEPS(3, () => !G.lasers.includes(c)); out.two = { there: G.mirrors.includes(m), hp: m.hp, shatter: G.log.filter(e => e.type === 'shatter').map(e => ({ id: e.id, by: e.by })), cannon: c.id, mid: m.id };
    return out;
  });
  check('a full beam off a mirror wears it by 0.3 of its 90: 65 to 38', r.one.there && Math.abs(r.one.hp - (r.max - 27)) < 0.5, r.one);
  check('...and while it stands it turns every bit of the beam back (none of it reaches you)', r.one.hurt === 0, r.one);
  check('the second the same, to 11; the third: it still stands and turns it for a while', Math.abs(r.two0 - (r.max - 54)) < 0.5 && r.mid.there && r.mid.st === 'fire' && r.mid.hp > 0 && r.mid.hp < 11, [r.two0, r.mid]);
  check('...and shatters in that beam', !r.two.there && r.two.hp === 0 && r.two.shatter.length === 1 && r.two.shatter[0].id === r.two.mid && r.two.shatter[0].by === r.two.cannon, r.two);
  check('no errors (wear)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 3. three taps (two till 2026-12-20) take one of your constructs away ----------
if (want(3)) {
  const t = await practice(); await FRESH(t);
  const kinds = [
    ['a mirror', () => { FREE(); LF.mirror('p', 200, LF.H * 0.7); const m = LF.G.mirrors[0]; return { x: m.x, y: m.y, n: () => LF.G.mirrors.length }; }],
    ['a wall', () => { FREE(); LF.castWall('p', 'wall', 200, LF.H * 0.7); const w = LF.G.p.walls[0]; return { x: 200 + 20, y: w.y, n: () => LF.G.p.walls.length }; }],
    ['a battery', () => { FREE(); LF.battery('p', 200, LF.H * 0.7); const c = LF.G.cells[0]; return { x: c.x, y: c.y, n: () => LF.G.cells.length }; }],
    ['a laser cannon', () => { FREE(); LF.battery('p', 160, LF.H * 0.7); FREE(); LF.laser('p', 200, LF.H * 0.7); const c = LF.G.lasers[0]; return { x: c.x, y: c.y, n: () => LF.G.lasers.length }; }],
    ['a rubber hand', () => { FREE(); LF.hand('p', 200, LF.H * 0.7); const h = LF.G.hands[0]; return { x: h.x, y: h.y, n: () => LF.G.hands.filter(h => !h.gone).length }; }],
    ['a waiting star', () => { FREE(); LF.castShot('p', 'spear', 200, LF.H * 0.7); const d = LF.G.shots[0]; return { x: d.x, y: d.y - 13, n: () => LF.G.shots.length }; }],
    ['a waiting crawler', () => { FREE(); LF.crawl('p', 200, LF.H * 0.7, null); const c = LF.G.crawlers[0]; return { x: c.x, y: c.y, n: () => LF.G.crawlers.filter(c => c.st !== 'gone').length }; }],
  ];
  for (const [name, mk] of kinds) {
    await FRESH(t);
    const at = await t.E(src => { const o = (0, eval)('(' + src + ')')(); LF.step(1.6); window.__n = o.n; return { x: o.x, y: o.y, n: o.n(), what: LF.mineAt(o.x, o.y) }; }, mk.toString());
    await taps(t, at.x, at.y, 3);
    const after = await t.E(() => { LF.step(0.05); return { n: window.__n(), scraps: LF.G.log.filter(e => e.type === 'scrap').map(e => e.kind) }; });
    check(`tapped three times, ${name} is gone`, at.n === 1 && after.n === 0 && after.scraps.length === 1, { at, after });
  }
  // what isn't three taps, or isn't yours
  await FRESH(t);
  const m0 = await t.E(() => { FREE(); LF.mirror('p', 200, LF.H * 0.7); LF.step(0.3); const m = LF.G.mirrors[0]; return { x: m.x, y: m.y }; });
  await taps(t, m0.x, m0.y, 1); await sleep(500);
  const one = await t.E(() => LF.G.mirrors.length);
  check('one tap leaves it be', one === 1, { one });
  await taps(t, m0.x, m0.y, 2); await sleep(500);
  const two = await t.E(() => LF.G.mirrors.length);
  check('two taps leave it be', two === 1, { two });
  await taps(t, m0.x, m0.y, 3, 600); await sleep(500);
  const slow = await t.E(() => LF.G.mirrors.length);
  check('three taps too far apart in time leave it be', slow === 1, { slow });
  await taps(t, m0.x - 30, m0.y, 1); await taps(t, m0.x + 30, m0.y, 1); await taps(t, m0.x - 30, m0.y, 1); await sleep(500);
  const apart = await t.E(() => LF.G.mirrors.length);
  check('three quick taps in different spots leave it be', apart === 1, { apart });
  const set = await t.E(() => { const C0 = LF.C.taps; LF.C.taps = 2; return C0; }); await taps(t, m0.x, m0.y, 2);
  const bal = await t.E(() => { const n = LF.G.mirrors.length; LF.C.taps = 3; return n; });
  check('how many it takes is a setting of the balance (three)', set === 3 && bal === 0, { set, bal });
  const theirs = await t.E(() => { FREE(); LF.mirror('b', 200, LF.H * 0.3); LF.step(0.3); const m = LF.G.mirrors.find(m => m.own === 'b'); return { x: m.x, y: m.y }; });
  await taps(t, theirs.x, theirs.y, 3);
  const th = await t.E(() => LF.G.mirrors.filter(m => m.own === 'b').length);
  check('three taps on theirs do nothing', th === 1, { th });
  check('no errors (taps)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 4. in a duel: the guest taps its mirror away ----------
if (want(4)) {
  const host = await phone();
  await host.E(() => document.querySelector('.nv[data-go="social"]').click()); await sleep(400);
  await host.E(() => document.querySelector('#socS [data-act="duel"]').click());
  await host.page.waitForFunction(() => LF.net.state === 'link' && !document.getElementById('link').hidden, null, { timeout: 5000 });
  await host.page.fill('#lnName', 'Hosty'); await host.E(() => document.getElementById('lnGo').click());
  await host.page.waitForFunction(() => LF.link.state === 'waiting', null, { timeout: 5000 });
  const code = await host.E(() => LF.link.code);
  const guest = await phone('?duel=' + code);
  await guest.page.waitForFunction(() => LF.net.state === 'link' && !document.getElementById('link').hidden, null, { timeout: 5000 });
  await guest.page.fill('#lnName', 'Guesty'); await guest.E(() => document.getElementById('lnGo').click());
  let ok = true;
  try {
    await host.page.waitForFunction(() => LF.net.role === 'host' && LF.G.phase === 'play', null, { timeout: 12000 });
    await guest.page.waitForFunction(() => LF.net.role === 'guest' && LF.G.phase === 'play', null, { timeout: 6000 });
    await Promise.all([host.page, guest.page].map(p => p.waitForFunction(() => !(LF.G.gate > 0), null, { timeout: 9000 })));
  } catch (err) { ok = false; }
  check('duel: two headless phones join through an invite link', ok);
  if (ok) {
    await guest.E(() => { FREE(); LF.mirror('p', 200, LF.H * 0.72); });
    const made = await host.page.waitForFunction(() => LF.G.mirrors.some(m => m.own === 'b'), null, { timeout: 4000 }).then(() => true, () => false);
    await guest.page.waitForFunction(() => LF.G.mirrors.some(m => m.own === 'p'), null, { timeout: 4000 }).catch(() => {});
    await sleep(400);
    const at = await guest.E(() => { const m = LF.G.mirrors.find(m => m.own === 'p'); return m && { x: m.x, y: m.y }; });
    if (at) await taps(guest, at.x, at.y, 3);
    const gone = await host.page.waitForFunction(() => !LF.G.mirrors.some(m => m.own === 'b'), null, { timeout: 4000 }).then(() => true, () => false);
    const there = await guest.page.waitForFunction(() => !LF.G.mirrors.some(m => m.own === 'p'), null, { timeout: 4000 }).then(() => true, () => false);
    check("duel: the guest's mirror is made on the host", made && !!at, { made, at });
    check("duel: the guest taps it three times: it's gone on the host...", gone, { gone });
    check('duel: ...and on the guest', there, { there });
  }
  check('duel: no errors on the host', host.errors.length === 0, host.errors.join(' | '));
  check('duel: no errors on the guest', guest.errors.length === 0, guest.errors.join(' | '));
  await host.context.close(); await guest.context.close();
}

console.log(`\n${pass} passed, ${fail} failed`);
await browser.close();
process.exit(fail ? 1 : 0);
