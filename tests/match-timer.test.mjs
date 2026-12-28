// Headless checks for the match clock: a match lasts two minutes from "Go!" (the clock waits behind the striped wall); when it runs
// out the board stops, "Time!", and both health bars drain at the same pace until one is empty: whoever had less health left loses
// (the same: a draw). No clock in the Sandbox or the training. In a duel the host keeps the time, and its pick of who's on Aux.
// Chrome's headless shell, no windows.
// Usage: node tests/match-timer.test.mjs   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests)
import { createRequire } from 'module';
import { pathToFileURL, fileURLToPath } from 'url';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html');
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: EXE, headless: true });

const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear'];
const all = v => Object.fromEntries(KS.map(k => [k, v]));
const OWNED = () => ({ v: 6, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false,
  mats: { Na: 20, Cl: 20, Si: 6, O: 12, H: 20, F: 4, C: 10, Ag: 4 }, copies: all(0), lvl: all(1), own: all(1), bp: all(1) });
const FAKE_PEER = () => {             // two phones linked in the test, as PeerJS would (the same bridge as the other duel tests)
  const ev = o => { o.h = {}; o.on = (e, f) => { (o.h[e] ||= []).push(f); return o; }; o.emit = (e, ...a) => { for (const f of o.h[e] || []) { try { f(...a); } catch (err) { console.error(String(err && err.stack || err)); } } }; };
  class Conn { constructor(peer) { ev(this); this.peer = peer; this.open = false; } send(d) { window.__bridge('send', JSON.stringify(d)); } close() { if (this.shut) return; this.shut = true; this.emit('close'); } }
  window.Peer = class { constructor(id) { ev(this); this.id = id || 'zz-guest-' + Math.random().toString(36).slice(2, 8); window.__peer = this; window.__bridge('reg', this.id).then(() => this.emit('open', this.id)); }
    connect(to) { const c = new Conn(to); window.__conn = c; window.__bridge('connect', this.id, to); return c; } destroy() {} reconnect() {} };
  window.__in = from => { const c = new Conn(from); window.__conn = c; window.__peer.emit('connection', c); };
  window.__open = () => { const c = window.__conn; c.open = true; c.emit('open'); };
  window.__data = s => { if (window.__conn) window.__conn.emit('data', JSON.parse(s)); };
};
const PEERS = {}, LINKED = new Map();
async function open({ query = '?frame=0', peer = false } = {}) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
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
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1');
    localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob: s, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000, claimed: { lab1: 1 } } })); } }, OWNED());
  await page.goto(pathToFileURL(FILE).href + query);
  await page.waitForFunction(q => window.LF && window.LF.G && (LF.scr === 'home' || /duel=/.test(q)), query, { timeout: 20000 });
  await sleep(250);
  return { context, page, errors, E: (fn, arg) => page.evaluate(fn, arg) };
}
async function tap(t, sel) {
  const r = await t.E(s => { const e = document.querySelector(s); if (!e) return null; e.scrollIntoView({ block: 'center', behavior: 'instant' }); const r = e.getBoundingClientRect(); return { cx: r.left + r.width / 2, cy: r.top + r.height / 2 }; }, sel);
  if (!r) throw new Error('no ' + sel);
  await t.page.touchscreen.tap(r.cx, r.cy);
}
const clock = E => E(() => { const c = document.getElementById('clock'); return { shown: !c.hidden, text: c.textContent, low: c.classList.contains('low'), out: c.classList.contains('out') }; });

// ---------- 1. two minutes from "Go!", shown under their cooldown slots ----------
{
  const t = await open(), { E } = t;
  await E(() => { LF.prog.practice(); LF.manual(true); LF.bot(false); });
  await sleep(200);
  let c = await clock(E);
  const g = await E(() => ({ clock: LF.G.clock, gate: LF.G.gate, max: LF.C.clock }));
  check('a match has two minutes on the clock', g.max === 120 && g.clock === 120 && c.shown && c.text === '2:00', { g, c });
  const pos = await E(() => { const a = document.getElementById('clock').getBoundingClientRect(), s = document.getElementById('slotsBot').getBoundingClientRect(); return { top: a.top, sb: s.bottom, right: a.right, sr: s.right, w: innerWidth }; });
  check('the clock sits under their cooldown slots, on the right', pos.top >= pos.sb && pos.top < pos.sb + 20 && pos.right > pos.w - 30, pos);
  await E(() => LF.step(3));
  check('the clock waits while the striped wall stands', await E(() => LF.G.clock === 120 && LF.G.gate > 0));
  await E(() => LF.step(2.5 + 10));
  const r = await E(() => ({ clock: LF.G.clock, gdown: LF.G.gdown }));
  check('from "Go!" it counts down', Math.abs(r.clock - (120 - r.gdown)) < 0.05 && r.clock < 111, r);
  await E(s => LF.step(s), r.clock - 9.5); await sleep(100);
  c = await clock(E);
  check('the last ten seconds: red', c.text === '0:10' && c.low, c);
  check('until then the match is on', await E(() => LF.G.phase === 'play'));
  await t.context.close();
}

// ---------- 2. time's up: both bars drain together; the one with less left loses ----------
{
  const t = await open(), { E } = t;
  const run = hp => E(([hp]) => {
    LF.prog.practice(); LF.manual(true); LF.bot(false);
    LF.step(5.2);                     // the striped wall down
    LF.G.p.hp = hp[0]; LF.G.b.hp = hp[1]; LF.G.clock = 0.5;
    LF.ball('p', 200, LF.H * 0.7, 0, -1); const d = LF.G.shots[LF.G.shots.length - 1];
    LF.step(0.6);
    const at = { phase: LF.G.phase, x: d.x, y: d.y, said: LF.G.texts.map(q => q.s), p: LF.G.p.hp, b: LF.G.b.hp, log: LF.G.log.some(e => e.type === 'time') };
    LF.step(0.5);
    const still = { y: d.y, p: LF.G.p.hp, b: LF.G.b.hp, phase: LF.G.phase };
    const seen = []; for (let i = 0; i < 400 && LF.G.phase === 'time'; i++) { LF.step(1 / 60); seen.push([LF.G.p.hp, LF.G.b.hp]); }
    const ko = { phase: LF.G.phase, winner: LF.G.winner, p: LF.G.p.hp, b: LF.G.b.hp, secs: seen.length / 60 };
    LF.step(LF.KO.hold + 0.3);       // the knockout holds a moment (KO.hold), then the results
    const o = document.getElementById('over');
    return { at, still, seen: seen.filter((_, i) => i % 15 === 0), ko, over: { phase: LF.G.phase, shown: !o.hidden, res: document.getElementById('resT').textContent } };
  }, [hp]);
  const a = await run([180, 90]);
  check('time\'s up: "Time!", the board stops', a.at.phase === 'time' && a.at.said.includes('Time!') && a.at.log && a.still.y === a.at.y, a.at);
  const even = a.seen.every(([p, b]) => Math.abs((180 - p) - (90 - b)) < 0.01);
  check('both health bars drain at the same pace', even && a.seen.length > 2, a.seen.slice(0, 6));
  check('the one with less left empties first and loses', a.ko.phase === 'ko' && a.ko.winner === 'p' && a.ko.b === 0 && Math.abs(a.ko.p - 90) < 0.01, a.ko);
  check('the drain takes a second or two', a.ko.secs > 0.8 && a.ko.secs < 3.5, a.ko.secs);
  check('then the results', a.over.phase === 'over' && a.over.shown && a.over.res === 'You win', a.over);
  const b = await run([60, 200]);
  check('less health left yourself: you lose', b.ko.winner === 'b' && b.ko.p === 0 && b.over.res !== 'You win', { ko: b.ko, over: b.over });
  const d = await run([120, 120]);
  check('the same health left: a draw', d.ko.winner === 'draw' && d.ko.p === 0 && d.ko.b === 0, d.ko);
  const hud = await E(() => document.getElementById('hpYouN').textContent);
  check('health shows whole numbers while it drains', /^\d+$/.test(hud), hud);
  const sb = await E(() => { LF.goHome(); LF.prog.sandbox(); return { clock0: LF.G.clock0 }; });
  await sleep(200);
  check('the Sandbox has no clock', sb.clock0 === 0 && !(await clock(E)).shown, sb);
  check('no page errors', t.errors.length === 0, t.errors.slice(0, 3));
  await t.context.close();
}

// ---------- 2b. the last five seconds are counted: 5, 4, 3, 2, 1, each landing on its second, see-through ----------
{
  const t = await open(), { E } = t;
  const run = on => E(on => {
    const cfg = LFBalance.defaults(); LFBalance.set(cfg, 'match.endCount', on); LF.prog.practice(); LF.useBalance(cfg); LF.manual(true); LF.bot(false); LF.step(5.2);
    LF.G.clock = 10.5; const out = { n: [], b: [], early: 0, painted: 0 }; let seen = LF.G.log.length;
    for (let i = 0; i < 800 && LF.G.phase === 'play'; i++) {
      LF.step(1 / 60); const c = LF.G.clock;
      if (Math.abs(c - 2.5) < 0.009 && !out.back) { LF.G.clock = 3.1; out.back = true; }   // a duel's clock put back by the host
      if (c > 5.2) { out.early = document.querySelectorAll('#count canvas[data-end]').length; out.painted = Object.keys(LF.ENDC.art).length; }
      for (const e of LF.G.log.slice(seen)) {
        const el = document.querySelector('#count canvas[data-end]');
        if (e.type === 'endcount') { const r = document.getElementById('count').getBoundingClientRect(); el.getAnimations()[0].currentTime = 400; const q = el.getBoundingClientRect(); out.n.push([e.n, +c.toFixed(2), +el.dataset.end, +getComputedStyle(el).opacity, Math.round(q.left + q.width / 2 - r.left - r.width / 2), Math.round(q.width), document.querySelectorAll('#count canvas').length]); }
        if (e.type === 'endbeep') out.b.push([e.n, +c.toFixed(2)]);
      }
      seen = LF.G.log.length;
    }
    out.phase = LF.G.phase; return out;
  }, on);
  const a = await run(true);
  check('the last five seconds: 5, 4, 3, 2, 1, once each, one at a time', a.n.map(q => q[0]).join() === '5,4,3,2,1' && a.n.every(q => q[2] === q[0] && q[6] === 1), a.n);
  check('each beep on its second, the number setting off just before', a.b.map(q => q[0]).join() === '5,4,3,2,1' && a.b.every(q => q[0] - q[1] >= 0 && q[0] - q[1] < 0.03) && a.n.every(q => Math.abs(q[1] - q[0] - 0.13) < 0.03), a.b);
  check('they are see-through and in the middle', a.n.every(q => Math.abs(q[3] - 0.6) < 0.02 && Math.abs(q[4]) <= 2), a.n);
  check('painted beforehand, none shown before', a.painted === 5 && a.early === 0 && a.phase === 'time', a);
  await sleep(1400); check('their pixels go afterwards', await E(() => Object.keys(LF.ENDC.art).length === 0));
  const off = await run(false);
  check('switched off in the Balance Lab: no count', !off.n.length && !off.b.length && off.phase === 'time', off);
  check('no page errors (last five)', t.errors.length === 0, t.errors.slice(0, 3));
  await t.context.close();
}

// ---------- 3. a duel: the host keeps the time and picks who's on Aux; the guest follows ----------
{
  const host = await open({ peer: true });
  await tap(host, '.nv[data-go="social"]'); await sleep(400); await tap(host, '#socS [data-act="duel"]');
  await host.page.waitForFunction(() => LF.net.state === 'link' && !document.getElementById('link').hidden, null, { timeout: 5000 });
  await host.page.fill('#lnName', 'Hosty'); await tap(host, '#lnGo');
  await host.page.waitForFunction(() => LF.link.state === 'waiting', null, { timeout: 5000 });
  const code = await host.E(() => LF.link.code);
  const guest = await open({ peer: true, query: '?frame=0&duel=' + code });
  await guest.page.waitForFunction(() => LF.net.state === 'link' && !document.getElementById('link').hidden, null, { timeout: 5000 });
  await guest.page.fill('#lnName', 'Guesty'); await tap(guest, '#lnGo');
  let ok = true;
  try {
    await host.page.waitForFunction(() => LF.net.role === 'host' && LF.G.phase === 'play', null, { timeout: 12000 });
    await guest.page.waitForFunction(() => LF.net.role === 'guest' && LF.G.phase === 'play', null, { timeout: 6000 });
  } catch (err) { ok = false; }
  check('two headless phones join a duel', ok);
  if (ok) {
    await host.E(() => LF.bot(false));
    await sleep(800);
    const ha = await host.E(() => LF.G.aux), ga = await guest.E(() => LF.G.aux);
    check('the guest plays what the host picked, with who\'s on Aux turned round', ha && ga && ga.id === ha.id && ga.who === (ha.who === 'p' ? 'b' : 'p') && ga.match, { ha, ga });
    const gb = await guest.E(() => document.getElementById('auxB').querySelector('b').textContent);
    check('the guest\'s banner says who', gb === (ga.who === 'p' ? 'You’re on Aux' : 'Hosty’s on Aux'), gb);
    await Promise.all([host.page, guest.page].map(p => p.waitForFunction(() => !(LF.G.gate > 0), null, { timeout: 9000 })));
    await sleep(1500);
    const hc = await host.E(() => LF.G.clock), gc = await guest.E(() => LF.G.clock);
    check('both phones count the same time', hc < 120 && Math.abs(hc - gc) < 0.8, { hc, gc });
    await host.E(() => { LF.G.p.hp = 150; LF.G.b.hp = 100; LF.G.clock = 0.2; });
    const gt = await guest.page.waitForFunction(() => LF.G.phase === 'time', null, { timeout: 4000 }).then(() => true, () => false);
    check('the host\'s time runs out: the guest sees "Time!" too', gt && (await guest.E(() => LF.G.texts.some(q => q.s === 'Time!'))));
    const go = await guest.page.waitForFunction(() => LF.G.phase === 'over', null, { timeout: 8000 }).then(() => true, () => false);
    const res = await guest.E(() => ({ winner: LF.G.winner, hp: [LF.G.p.hp, LF.G.b.hp], res: document.getElementById('resT').textContent }));
    check('the guest had less left: the host wins on both phones', go && res.winner === 'b' && res.hp[0] === 0, res);
  }
  check('no page errors (duel)', host.errors.length === 0 && guest.errors.length === 0, host.errors.concat(guest.errors).slice(0, 3));
  await host.context.close(); await guest.context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
