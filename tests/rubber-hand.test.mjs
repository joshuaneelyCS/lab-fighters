// Headless checks for the Rubber Hand's swing and the Acid Crawler eating it: a caught star swung round a loop and let go along
// its own path (straight on, at its angle, with its curve; one of theirs back the way it came), the hand's bounce, a crawler eating
// a hand that lets it in (and filling up on one), a hand throwing crawlers and bears back (held in its fingers at arm's length, the hand
// gripping it all the way round), the Lab's words, and a live duel between two headless phones.
// Chrome headless shell, real touch events, no windows.
// Usage: node tests/rubber-hand.test.mjs [path/to/index.html] [screenshotDir]   (ONLY=2,3 runs just those sections; PLAYWRIGHT_CORE=… points at playwright-core)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import { levelOne } from './level-one.mjs';
import path from 'path';
import os from 'os';
import { noClocks } from './no-clocks.mjs';
import fs from 'fs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || '/Users/joshuaneely/Desktop/umigo-2.0/node_modules/playwright-core');
const EXE = path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.resolve(process.argv[2] || new URL('../index.html', import.meta.url).pathname);
const SHOTS = process.argv[3] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0, fail = 0;
const ONLY = (process.env.ONLY || '').split(',').filter(Boolean).map(Number), want = n => !ONLY.length || ONLY.includes(n);
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const sleep = ms => new Promise(r => setTimeout(r, ms));

const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery'];
const all = v => Object.fromEntries(KS.map(k => [k, v]));
const OWNED = () => ({ v: 7, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false,
  mats: { Na: 20, Cl: 20, Si: 6, O: 12, H: 20, F: 4, C: 10, Ag: 4, Li: 3 }, copies: all(0), lvl: all(1), own: all(1), bp: all(1) });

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

async function open(ob, { viewport = { width: 390, height: 844 }, query = '', peer = false } = {}) {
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
  if (ob !== undefined) await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); if (s) localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob: s, sv: 2, pro: s.step === 'done' ? { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000, claimed: { lab1: 1 } } : undefined })); else localStorage.removeItem('labfighters'); } }, ob);
  await page.goto(pathToFileURL(FILE).href + query);
  await page.waitForFunction(() => window.LF && window.LF.G); await noClocks(page);
  await sleep(250);
  const cdp = await context.newCDPSession(page);
  return { context, page, cdp, errors };
}
const E = (page, fn, arg) => page.evaluate(fn, arg);
async function tap(t, sel) {
  const r = await E(t.page, s => { const e = document.querySelector(s); if (!e) return null;
    const hit = () => { const r = e.getBoundingClientRect(), h = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return h && (h === e || e.contains(h)); };
    let moved = false; if (!hit()) { e.scrollIntoView({ block: 'center', behavior: 'instant' }); moved = true; }
    const r = e.getBoundingClientRect(); return { cx: r.left + r.width / 2, cy: r.top + r.height / 2, moved }; }, sel);
  if (!r) throw new Error('no ' + sel);
  if (r.moved) await sleep(30);
  await t.page.touchscreen.tap(r.cx, r.cy);
}
const tp = (x, y) => [{ x, y, id: 1, radiusX: 4, radiusY: 4, force: 1 }];
async function stroke(t, pts, ms = 300) {   // a finger along screen points
  await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: tp(pts[0].x, pts[0].y) });
  for (let i = 1; i < pts.length; i++) { await sleep(ms / pts.length); await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: tp(pts[i].x, pts[i].y) }); }
  await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
}
const shot = async (t, name) => { if (SHOTS) await t.page.screenshot({ path: path.join(SHOTS, name + '.png') }); };
const poly = (c, n = 8) => { const out = []; for (let i = 0; i < c.length - 1; i++) for (let k = 0; k < n; k++) { const s = k / n; out.push({ x: c[i].x + (c[i + 1].x - c[i].x) * s, y: c[i].y + (c[i + 1].y - c[i].y) * s }); } out.push(c[c.length - 1]); return out; };
const arena = async ob => {
  const t = await open(ob);
  await tap(t, '.nv[data-go="social"]'); await sleep(400); await tap(t, '#socS [data-act="practice"]'); await sleep(250);   // past training, practice battles start from the Social tab
  await E(t.page, () => { LF.manual(true); LF.bot(false); });
  return t;
};
const fresh = (t, s = 3) => E(t.page, s => { LF.reset(s); LF.G.bot.sk = null; LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; }, s);

// in the page: run one throw into a hand, a frame at a time, and report the catch, the swing and the throw
const RUN = () => {
  window.__run = (setup, T = 4) => {
    LF.reset(5); LF.G.bot.sk = null; LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play';
    const G = LF.G, H = LF.H, free = () => { G.p.slots = G.p.slots.map(() => null); G.b.slots = G.b.slots.map(() => null); };
    setup(G, H, free);
    const bnc0 = (G.shots[0] || {}).bnc;
    let d = null, h = null, sw = null, ang = 0, prev = null, held = 0, rEnd = 0, after = null, sp0 = 0;
    const heads = [];
    for (let t = 0; t < T; t += 1 / 60) {
      if (!d) { const q = G.shots.find(o => !o.staged); if (q) sp0 = Math.hypot(q.vx || 0, q.vy || 0); }
      LF.step(1 / 60);
      const q = G.shots.find(o => o.held != null);
      if (q) {
        if (!sw) sw = { ux: q.sw.ux, uy: q.sw.uy, cvs: q.sw.cv ? q.sw.cv.s : null, r0: q.sw.r0 };
        d = q; h = G.hands.find(o => o.id === q.held); held += 1 / 60;
        const a = Math.atan2(q.y - h.y, q.x - h.x);
        if (prev != null) { let da = a - prev; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI; ang += da; }
        prev = a; rEnd = Math.hypot(q.x - h.x, q.y - h.y);
      } else if (d && !after) after = { ux: d.ux, uy: d.uy, own: d.own, sp: Math.hypot(d.vx, d.vy), dmg: d.dmg, bnc: d.bnc, cv: d.cv ? { s: d.cv.s, len: d.cv.len } : null, x: d.x, y: d.y, hx: h.x, hy: h.y };
      if (after && heads.length < 40 && G.shots.includes(d)) heads.push(Math.atan2(d.uy, d.ux));
    }
    return { loops: Math.abs(ang) / (2 * Math.PI), held, rEnd, sw, after, sp0, bnc0, turn: heads.length > 2 ? (heads[heads.length - 1] - heads[0]) * 180 / Math.PI : 0,
      log: G.log.filter(e => ['grab', 'fling', 'hit', 'crack', 'out', 'rebound', 'boom'].includes(e.type)).map(e => e.type), bhp: G.b.hp, php: G.p.hp, W: LF.C.W };
  };
};
const near = (a, b, e = 0.02) => Math.abs(a - b) <= e;
const unit = (x, y) => { const n = Math.hypot(x, y); return [x / n, y / n]; };

// ---------- 1. the catch, the loop and the throw ----------
if (want(1)) {
  const t = await arena(OWNED());
  await E(t.page, RUN);
  const st = await E(t.page, () => __run((G, H, free) => { LF.hand('p', 195, H * 0.62); free(); LF.shoot('p', 195, H * 0.86, 0, -1); }));
  check('your straight star is caught and swung round more than one whole loop', st.log[0] === 'grab' && st.loops >= 1 && st.loops < 2.2, { loops: +st.loops.toFixed(2), log: st.log });
  check('the swing takes about half a second', st.held >= 0.45 && st.held <= 0.7, +st.held.toFixed(2));
  check('it is reeled in from where it was caught onto a tight loop round the socket', st.sw.r0 > 40 && near(st.rEnd, 24, 3), { r0: +st.sw.r0.toFixed(1), rEnd: +st.rEnd.toFixed(1) });
  check('then thrown on straight, the same way it was going', near(st.after.ux, 0) && near(st.after.uy, -1) && st.after.own === 'p', st.after);
  check('50% faster and 20% harder, and it reaches their end (up the middle, into their robot: double)', near(st.after.sp / st.sp0, 1.5, 0.02) && st.log.includes('hit') && st.bhp === 250 - 2 * st.after.dmg && st.after.dmg === 60, { k: +(st.after.sp / st.sp0).toFixed(3), dmg: st.after.dmg, bhp: st.bhp });
  check('it lets go off the side of the loop (the way a sling does)', Math.abs(st.after.x - st.after.hx) > 18, { x: st.after.x, hx: st.after.hx });

  const ang = await E(t.page, () => __run((G, H, free) => { LF.hand('p', 195, H * 0.62); free(); LF.shoot('p', 150, H * 0.86, 0.3, -0.95); }));
  const ua = unit(0.3, -0.95);
  check('a star thrown at an angle keeps its angle through the hand', near(ang.after.ux, ua[0]) && near(ang.after.uy, ua[1]) && ang.loops >= 1, { after: [ang.after.ux, ang.after.uy], want: ua, loops: +ang.loops.toFixed(2) });

  const cur = await E(t.page, () => __run((G, H, free) => {
    LF.cast('p', 'spear', 120, H * 0.88); const pts = []; for (let i = 0; i <= 12; i++) { const k = i / 12; pts.push({ x: 120 + 9 * Math.sin(k * Math.PI), y: H * 0.88 - 60 * k }); }
    const c = LF.curveOf(pts, { x: 120, y: H * 0.88 }, 'p'); LF.launch('p', c.ux, c.uy, c.cv); const d = G.shots[0];
    const q = LF.curvePath(d.x, d.y, d.cv).find(o => o.y < H * 0.62); free(); LF.hand('p', q.x, q.y);
  }));
  check('a curving star keeps its curve: let go with the rest of its bend still to come', cur.sw && cur.sw.cvs > 0 && cur.after.cv && near(cur.after.cv.s, cur.sw.cvs, 1) && near(cur.after.ux, cur.sw.ux, 0.001) && near(cur.after.uy, cur.sw.uy, 0.001), { sw: cur.sw, after: cur.after });
  check('...and goes on bending after the throw', Math.abs(cur.turn) > 3, +cur.turn.toFixed(1));

  const th = await E(t.page, () => __run((G, H, free) => { LF.hand('p', 195, H * 0.62); LF.shoot('b', 195, H * 0.2, 0, 1); }, 7));
  check('one of their stars, straight at you, goes straight back at them', th.after.own === 'p' && near(th.after.ux, 0) && near(th.after.uy, -1) && th.loops >= 1 && th.log.includes('hit') && th.bhp < 250 && th.php === 250, { after: th.after, bhp: th.bhp, php: th.php });
  const ta = await E(t.page, () => __run((G, H, free) => { LF.hand('p', 195, H * 0.62); LF.shoot('b', 240, H * 0.2, -0.12, 0.99); }));
  const ut = unit(-0.12, 0.99);
  check('one of theirs at an angle goes back up at the same angle, still drifting the same way across', near(ta.after.ux, ut[0]) && near(ta.after.uy, -ut[1]), { after: [ta.after.ux, ta.after.uy], want: [ut[0], -ut[1]] });

  const flat = await E(t.page, () => __run((G, H, free) => { LF.hand('p', 195, H * 0.62); free(); LF.shoot('p', 40, H * 0.66, 1, -0.04); }));
  check('a star coming in almost flat is tipped up to 20° so it gets somewhere', near(flat.after.uy, -Math.sin(20 * Math.PI / 180), 0.005) && flat.after.ux > 0.9, [flat.after.ux, flat.after.uy]);

  const side = await E(t.page, () => __run((G, H, free) => { LF.hand('p', 26, H * 0.62); free(); LF.shoot('p', 26, H * 0.86, 0, -1); }));
  check('a hand by the side lets go on the inside, and the star still gets to their end', side.after.x > 26 && side.log.includes('hit') && !side.log.includes('crack'), { x: side.after.x, log: side.log });

  const bomb = await E(t.page, () => __run((G, H, free) => { LF.hand('p', 195, H * 0.62); free(); LF.ball('p', 170, H * 0.86, 0.2, -0.98); }));
  const ub = unit(0.2, -0.98);
  check('a Bouncy Bomb is swung round too, thrown on at its angle with the bounces it had', bomb.loops >= 1 && near(bomb.after.ux, ub[0]) && near(bomb.after.uy, ub[1]) && bomb.after.bnc === bomb.bnc0, { after: bomb.after, bnc0: bomb.bnc0 });
  check('no errors (the throws)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 2. the bounce ----------
if (want(2)) {
  const t = await arena(OWNED());
  await fresh(t);
  const b = await E(t.page, () => {
    // the boing, against where its palm would sit at that moment, at a dozen points in its sway: the spot it rises to sways
    // (each hand at its own random phase), so measured from the socket alone the sway can carry the last frame out past the
    // overshoot, or the overshoot in under it, and a sound boing looks flat
    const H = LF.H, out = {}, sp = [];
    for (let s = 0; s < 9; s += 0.75) {
      LF.reset(3); LF.G.bot.sk = null; LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play';
      LF.hand('p', 195, H * 0.62); const h = LF.G.hands[0]; h.seed = s;
      while (LF.G.t - h.born < LF.HANDPOP) { LF.step(1 / 60); if (LF.G.t - h.born < LF.HANDPOP - 1e-6 && LF.handPose(h).st !== 'under') out.early = true; }   // up through its hole first
      const ov = []; for (let i = 0; i < 36; i++) { LF.step(1 / 60); const P = LF.handPose(h), b0 = h.born; h.born = -99; const R = LF.handPose(h); h.born = b0; ov.push(Math.hypot(P.x - h.x, P.y - h.y) - Math.hypot(R.x - h.x, R.y - h.y)); }
      sp.push({ seed: s, over: Math.max(...ov), end: ov[ov.length - 1] });
    }
    const lo = sp.reduce((a, o) => o.over < a.over ? o : a), off = Math.max(...sp.map(o => Math.abs(o.end)));
    out.spring = { phases: sp.length, over: +lo.over.toFixed(2), seed: lo.seed, end: +off.toFixed(3) };
    LF.reset(3); LF.G.bot.sk = null; LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play';
    const G = LF.G; LF.hand('p', 195, H * 0.62); const h = G.hands[0];
    for (let i = 0; i < 36 + Math.ceil(LF.HANDPOP * 60); i++) LF.step(1 / 60);
    LF.step(1); const xs = [], ys = []; for (let i = 0; i < 180; i++) { LF.step(1 / 60); const P = LF.handPose(h); xs.push(P.x); ys.push(P.y); }
    out.idle = { dx: Math.max(...xs) - Math.min(...xs), dy: Math.max(...ys) - Math.min(...ys) };
    G.p.slots = G.p.slots.map(() => null); LF.shoot('p', 195, H * 0.86, 0, -1);
    let sw = 0; for (let i = 0; i < 120 && !G.log.some(e => e.type === 'fling'); i++) { LF.step(1 / 60); const P = LF.handPose(h); if (P.sw) sw++; }
    out.swing = sw;
    const kx = h.kx, ky = h.ky, pr = []; for (let i = 0; i < 78; i++) { LF.step(1 / 60); const P = LF.handPose(h), f0 = h.fling; h.fling = -9; const R = LF.handPose(h); h.fling = f0; pr.push(((P.x - R.x) * kx + (P.y - R.y) * ky) / Math.hypot(kx, ky)); }   // against where it would be, swaying at rest
    let flips = 0; for (let i = 1; i < pr.length; i++) if (Math.sign(pr[i]) !== Math.sign(pr[i - 1]) && Math.abs(pr[i]) > 0.5) flips++;
    out.recoil = { k: Math.hypot(kx, ky), first: pr[0], flips, end: pr[pr.length - 1] };
    return out;
  });
  check('it squeezes up through its hole until it pops out (HANDPOP s)', !b.early, { early: !!b.early });
  check('then it boings up out of its hole, overshooting before it settles', b.spring.phases === 12 && b.spring.over > 2 && b.spring.end < 0.5, b.spring);
  check('at rest it sways and bobs on its springy arm', b.idle.dx >= 6 && b.idle.dy >= 3, b.idle);
  check('its palm swings round with the star it caught', b.swing >= 20, b.swing);
  check('after a throw it springs back from where it let go, overshooting back and forth', b.recoil.k > 10 && b.recoil.first > 5 && b.recoil.flips >= 3 && Math.abs(b.recoil.end) < 1.5, b.recoil);
  if (SHOTS) {
    await fresh(t);
    await E(t.page, () => { const H = LF.H; LF.hand('p', 195, H * 0.62); LF.step(1.2); LF.G.p.slots = LF.G.p.slots.map(() => null); LF.shoot('p', 195, H * 0.86, 0, -1); for (let i = 0; i < 200 && !LF.G.shots.some(q => q.held != null && q.ht > 0.3); i++) LF.step(1 / 60); });
    await shot(t, 'hand-swing');
  }
  check('no errors (the bounce)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 2b. hand to hand: the boost stacks every pass ----------
if (want(2)) {
  const t = await arena(OWNED());
  for (const [label, el] of [['a star', 'spear'], ['a bomb', 'ball']]) {
    await fresh(t, el === 'ball' ? 9 : 8);
    const r = await E(t.page, el => {
      const G = LF.G, H = LF.H, free = s => { G[s].slots = G[s].slots.map(() => null); };
      free('p'); LF.hand('p', 200, H * 0.64); free('b'); LF.hand('b', 200, H * 0.36); LF.step(1.2);   // your hand and theirs, face to face
      free('p'); if (el === 'ball') LF.ball('p', 200, H * 0.86, 0, -1); else LF.shoot('p', 200, H * 0.86, 0, -1);
      const d = G.shots[G.shots.length - 1], base = d.base, seen = new Set();
      for (let i = 0; i < 60 * 20 && G.shots.includes(d) && !d.dead; i++) { LF.step(1 / 60); for (const x of G.texts) seen.add(x.s); }
      return { base, flings: G.log.filter(e => e.type === 'fling' && e.id === d.id).map(e => [e.hand, e.passes, e.dmg]), snaps: G.log.filter(e => e.type === 'snap').length, texts: [...seen].filter(x => /Boost/.test(x)) };
    }, el);
    const want6 = [1, 2, 3, 4, 5, 6].map(n => Math.round(r.base * 1.2 ** n));
    check(`${label} thrown between two hands gets 20% harder every pass (×1.2, ×1.44, ×1.73…)`, r.flings.length >= 4 && r.flings.every((f, i) => f[1] === i + 1 && f[2] === want6[i]) && new Set(r.flings.map(f => f[0])).size === 2, { r, want6 });
    check(`...and each pass says how big the boost is now`, r.texts.includes('Boost ×1.4!') && r.texts.includes('Boost ×1.7!'), r.texts);
  }
  check('no errors (hand to hand)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 3. the Rubber Hand throws crawlers and bears back; a crawler eats a hand that lets it in ----------
if (want(3)) {
  const t = await arena(OWNED());
  for (const what of ['crawler', 'bear']) {
    await fresh(t);
    const r = await E(t.page, what => {
      const G = LF.G, H = LF.H; LF.hand('b', 200, H * 0.3);
      if (what === 'crawler') LF.crawl('p', 195, H * 0.8); else { LF.bear('p', 195, H * 0.8); LF.send('p', 0, -1); }   // a bear waits until it is sent
      const o = what === 'crawler' ? G.crawlers[0] : G.bears[0], h = G.hands[0], hp0 = h.hp, sts = [], grip = { n: 0, hold: 0, close: 1, palm: 0, out: 9, r: [], face: 0, flung: false };
      const look = () => what === 'crawler' ? LF.crawlLook(o) : LF.bearLook(o);
      let t = 0; while (t < 12 && !G.log.some(e => e.type === 'land')) {
        LF.step(1 / 60); t += 1 / 60; if (sts[sts.length - 1] !== o.st) sts.push(o.st);
        if (o.st === 'held' && o.ht > 0.1) {   // in its grip: the hand has it in its fingers, out at arm's length, facing out, struggling (not spinning)
          const P = LF.handPose(h), r = Math.hypot(o.x - h.x, o.y - h.y), pr = Math.hypot(P.x - h.x, P.y - h.y), pd = Math.hypot(P.x - o.x, P.y - o.y);
          let dy = look().yaw - Math.atan2(o.x - h.x, -(o.y - h.y)); dy = Math.atan2(Math.sin(dy), Math.cos(dy));
          grip.n++; if (P.st === 'hold') grip.hold++; grip.close = Math.min(grip.close, P.close); grip.palm = Math.max(grip.palm, pd); grip.out = Math.min(grip.out, r - pr); grip.r.push(r); grip.face = Math.max(grip.face, Math.abs(dy));
        }
        if (o.st === 'fly' && !grip.flung) grip.flung = LF.handPose(h).st === 'fling';
      }
      grip.r = grip.r.length ? [Math.min(...grip.r), Math.max(...grip.r)].map(v => +v.toFixed(1)) : [];
      const top = Math.max(0, ...[0].concat(sts.length ? [o.z || 0] : []));
      const fl = G.log.find(e => e.type === 'fling'), gr = G.log.find(e => e.type === 'grab');
      return { sts, own: o.own, y: +(o.y / H).toFixed(2), hp: [hp0, h.hp], hands: G.hands.length, grab: gr && gr.what, fling: fl && fl.to, chew: G.log.some(e => e.type === 'chew'), errs: top, grip, G: LF.GRIP, loop: LF.CARDS.hand.loop };
    }, what);
    check(`their Rubber Hand catches your ${what === 'crawler' ? 'Acid Crawler' : 'Water Bear'}, swings it and throws it back over: now it is theirs, on your half`, r.grab === what && ['held', 'fly'].every(s => r.sts.includes(s)) && r.own === 'b' && r.y > 0.5 && r.y < 0.95 && !r.chew, r);
    check('...and the throw takes 33% of the hand\'s health', r.hands === 1 && Math.abs(r.hp[1] - r.hp[0] * 0.67) < 0.01, r.hp);
    const g = r.grip, out = r.G[what];
    check(`...the hand has it in its grip all the way round: reached out to it, fingers closed round it (not a fist), it in its fingers just beyond the palm`, g.n > 10 && g.hold === g.n && Math.abs(g.close - r.G.close) < 1e-6 && g.palm <= out + 3 && g.out > 0, g);
    check(`...swung out at arm's length (its loop ${out} wider than a star's), facing out of the grip and struggling, not spinning; then the hand flings open`, g.r[0] >= r.loop + out - 4 && g.r[1] <= r.loop + out + 30 && g.face < 0.6 && g.flung, g);
  }
  await fresh(t);
  const e0 = await E(t.page, () => {
    const G = LF.G, H = LF.H; LF.hand('b', 200, H * 0.3); const h = G.hands[0], seen = [];
    for (let i = 0; i < 3; i++) { G.p.slots = G.p.slots.map(() => null); LF.crawl('p', 195, H * 0.8); let t = 0; while (G.crawlers.some(c => c.own === 'p') && t < 12) { LF.step(1 / 30); t += 1 / 30; } seen.push([G.hands.length, Math.round(h.hp)]); G.crawlers.length = 0; }
    return { seen, snap: G.log.filter(e => e.type === 'snap').length };
  });
  check('three throws and the hand is spent: it snaps', e0.seen.map(s => s.join(':')).join() === '1:40,1:20,0:0' && e0.snap === 1, e0);

  await fresh(t);
  const e1 = await E(t.page, () => {
    const G = LF.G, H = LF.H, free = () => { G.p.slots = G.p.slots.map(() => null); };
    LF.hand('b', 200, H * 0.3); LF.crawl('p', 195, H * 0.8); const c = G.crawlers[0], h = G.hands[0];
    const r0 = h.r; h.r = 1;   // a hand that can't catch it just now (busy with something else) lets a crawler walk in: here, as if it had no reach
    let t = 0; while (c.st === 'crawl' && t < 10) { LF.step(1 / 30); t += 1 / 30; }
    const at = { st: c.st, t, y: +(c.y / H).toFixed(3), hy: +(h.y / H).toFixed(3) };
    h.r = r0; LF.step(0.2); free(); LF.shoot('p', 200, H * 0.53, 0, -1);   // your star through their hand while it is being eaten
    let mid = null; for (let i = 0; i < 60; i++) { LF.step(1 / 60); if (!mid && G.hands.length && LF.handEat(h) > 0.5) mid = { eat: +LF.handEat(h).toFixed(2), ch: +c.charge.toFixed(2), st: c.st }; }
    let k = 0; while (G.hands.length && k < 120) { LF.step(1 / 30); k++; }
    const gone = { hands: G.hands.length, st: c.st, ch: +c.charge.toFixed(2), text: G.texts.map(x => x.s), log: G.log.filter(e => ['chew', 'gulp'].includes(e.type)).map(e => e.type), chewT: +(G.log.find(e => e.type === 'gulp').t - G.log.find(e => e.type === 'chew').t).toFixed(2) };
    let w = 0; while (G.crawlers.length && w < 300) { LF.step(1 / 30); w++; }
    const arr = G.log.find(e => e.type === 'arrive'), star = G.log.find(e => e.type === 'spear'), passed = G.log.find(e => e.type === 'hit' && e.id === star.id);
    return { at, mid, gone, through: { caught: G.log.filter(e => e.type === 'grab').length, hit: !!passed, beforeGulp: passed && G.log.find(e => e.type === 'gulp').t > star.t + 0.3 }, arrive: arr && { ch: arr.charge, dmg: arr.dmg } };
  });
  check('your crawler walks into their Rubber Hand (busy, so it doesn\'t catch it) and starts eating it', e1.at.st === 'chew' && e1.at.y > e1.at.hy, e1.at);
  check('while it is being eaten the hand catches nothing: your star goes straight through to their end', e1.through.caught === 0 && e1.through.hit && e1.through.beforeGulp, e1.through);
  check('the crawler fills up as the hand goes', e1.mid && e1.mid.ch > 0.2 && e1.mid.ch < 0.5, e1.mid);
  check('after 1.8 s (33 of its 60 health a second) the hand is gone: Hand eaten!', e1.gone.hands === 0 && near(e1.gone.chewT, 60 / 33, 0.06) && e1.gone.text.includes('Hand eaten!') && e1.gone.log.join() === 'chew,gulp', e1.gone);
  check('it walks on half full (half a wall\'s worth) and explodes that hard at their end', e1.gone.st === 'crawl' && near(e1.gone.ch, 0.5, 0.01) && e1.arrive && near(e1.arrive.ch, 0.5, 0.01) && e1.arrive.dmg === 30, { gone: e1.gone.ch, arrive: e1.arrive });

  await fresh(t);
  const e2 = await E(t.page, () => {
    const G = LF.G, H = LF.H; LF.hand('b', 200, H * 0.3); LF.crawl('p', 195, H * 0.8); const c = G.crawlers[0]; c.charge = 0.7; G.hands[0].r = 1;
    let t = 0; while (G.crawlers.length && t < 12) { LF.step(1 / 30); t += 1 / 30; }
    const b = G.log.find(e => e.type === 'burst');
    return { hands: G.hands.length, burst: b && { hand: b.hand, y: +(b.y / H).toFixed(2) }, acids: G.acids.length, text: G.texts.map(x => x.s), gulp: G.log.filter(e => e.type === 'gulp').map(e => e.full) };
  });
  check('a crawler that fills up on a hand explodes right there, acid and all', e2.hands === 0 && e2.burst && e2.burst.hand != null && e2.burst.y < 0.35 && e2.acids === 1 && e2.gulp.join() === 'true' && e2.text.filter(s => s === 'Hand eaten!').length === 1, e2);

  await fresh(t);
  const e3 = await E(t.page, () => {
    const G = LF.G, H = LF.H; LF.hand('p', 195, H * 0.5); LF.crawl('p', 195, H * 0.8);   // your own hand
    LF.hand('b', 120, H * 0.3); LF.crawl('p', 165, H * 0.8);                            // 45 away from their hand: off its path
    let t = 0; while (G.crawlers.length && t < 12) { LF.step(1 / 30); t += 1 / 30; }
    return { hands: G.hands.map(h => h.own), chew: G.log.filter(e => e.type === 'chew').length };
  });
  check('a crawler never eats its own side\'s hand, nor one off its path', e3.chew === 0 && e3.hands.join() === 'p,b', e3);

  await fresh(t);
  const e4 = await E(t.page, () => {
    LF.CARDS.crawler.meltAll = false;   // (what it leaves would melt the hand too, since 2026-12-22: tests/crawler-acid)
    const G = LF.G, H = LF.H; LF.hand('b', 200, H * 0.3); LF.crawl('p', 195, H * 0.8); const c = G.crawlers[0], h = G.hands[0], hp1 = h.hp, r1 = h.r; h.r = 1;   // (no reach for now: it doesn't catch the crawler)
    let t = 0; while (c.st === 'crawl' && t < 10) { LF.step(1 / 30); t += 1 / 30; }
    h.r = r1; LF.step(0.3); LF.shoot('b', 200, H * 0.15, 0, 1);   // their own star down onto the crawler on their hand
    let k = 0; while (G.crawlers.length && k < 60) { LF.step(1 / 60); k++; }
    const saved = { hands: G.hands.length, eat: G.hands[0] ? LF.handEat(G.hands[0]) : null, killed: G.log.some(e => e.type === 'pop'), left: h.hp / hp1 };
    G.p.slots = G.p.slots.map(() => null); LF.step(0.5); LF.shoot('p', 200, H * 0.86, 0, -1);   // free to catch again
    let j = 0; while (!G.log.some(e => e.type === 'grab') && j < 300) { LF.step(1 / 60); j++; }
    LF.CARDS.crawler.meltAll = true;
    return { saved, caught: G.log.some(e => e.type === 'grab') };
  });
  check('their star through their own hand (being eaten, it catches nothing) kills the crawler on it', e4.saved.killed && e4.saved.hands === 1, e4.saved);
  check('...and the hand, saved, has the health the crawler left it, and catches again', e4.saved.eat === 0 && e4.saved.left > 0.3 && e4.saved.left < 0.9 && e4.caught, e4);
  if (SHOTS) {
    await fresh(t);
    await E(t.page, () => { const H = LF.H; LF.hand('b', 200, LF.H * 0.3); LF.crawl('p', 195, H * 0.8); const c = LF.G.crawlers[0]; LF.G.hands[0].r = 1; let t = 0; while (c.st === 'crawl' && t < 10) { LF.step(1 / 30); t += 1 / 30; } LF.step(0.6); });
    await shot(t, 'hand-eaten');
  }
  check('no errors (the crawler)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 4. the Lab says so ----------
if (want(4)) {
  const t = await open(OWNED());
  await tap(t, '.nv[data-go="build"]'); await sleep(400); await tap(t, '#labSpec'); await sleep(500);   // (it is a special construct)
  const read = async k => { await tap(t, `.hcell[data-k="${k}"] .hex`); await sleep(450); const s = await E(t.page, () => document.getElementById('dpWrap').innerText); await E(t.page, () => document.querySelector('#dp .dpX, #dpClose, [data-act="close"]')?.click()); await sleep(300); return s; };
  const hand = await read('hand');
  check('the Rubber Hand\'s panel: it catches things and throws them on, faster and harder', /throws it on, ×1\.5 as fast and ×1\.2 as hard/i.test(hand), hand.slice(0, 300));
  check('no errors (the Lab)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 5. a live duel between two phones ----------
if (want(5)) {
  const host = await open(OWNED(), { peer: true });
  await tap(host, '.nv[data-go="social"]'); await sleep(400); await tap(host, '#socS [data-act="duel"]');
  await host.page.waitForFunction(() => LF.net.state === 'link' && !document.getElementById('link').hidden, null, { timeout: 5000 });
  await host.page.fill('#lnName', 'Hosty'); await tap(host, '#lnGo');
  await host.page.waitForFunction(() => LF.link.state === 'waiting', null, { timeout: 5000 });
  const code = await E(host.page, () => LF.link.code);
  const guest = await open(OWNED(), { peer: true, query: '?duel=' + code });
  await guest.page.waitForFunction(() => LF.net.state === 'link' && !document.getElementById('link').hidden, null, { timeout: 5000 });
  await guest.page.fill('#lnName', 'Guesty'); await tap(guest, '#lnGo');
  let ok = true;
  try {
    await host.page.waitForFunction(() => LF.net.role === 'host' && LF.G.phase === 'play', null, { timeout: 12000 });
    await guest.page.waitForFunction(() => LF.net.role === 'guest' && LF.G.phase === 'play', null, { timeout: 6000 });
    await Promise.all([host.page, guest.page].map(p => p.waitForFunction(() => !(LF.G.gate > 0), null, { timeout: 9000 })));   // the striped wall drops on both phones first
  } catch (err) { ok = false; }
  check('two headless phones join a duel through an invite link', ok);
  if (ok) {
    // the guest's hand, on its half; the host throws a star up into it, at an angle
    await E(guest.page, () => LF.hand('p', 200, LF.H * 0.7));
    await sleep(1000);
    await E(guest.page, () => {   // watch, a frame at a time, the star go round the guest's hand on the guest's phone
      window.__seen = { ang: 0, prev: null, n: 0, after: null };
      const tick = () => { const S = window.__seen, d = LF.G.shots.find(q => q.held != null), h = LF.G.hands[0];
        if (d && h) { const a = Math.atan2(d.y - h.y, d.x - h.x); if (S.prev != null) { let da = a - S.prev; while (da > Math.PI) da -= 2 * Math.PI; while (da < -Math.PI) da += 2 * Math.PI; S.ang += da; } S.prev = a; S.n++; S.was = d; }
        else if (S.was && !S.after && S.was.vy) S.after = { vx: S.was.vx, vy: S.was.vy };
        if (!S.after) requestAnimationFrame(tick); };
      requestAnimationFrame(tick);
    });
    await E(host.page, () => LF.shoot('p', 180, LF.H * 0.85, 0.06, -0.998));
    await host.page.waitForFunction(() => LF.G.log.some(e => e.type === 'fling'), null, { timeout: 6000 }).catch(() => {});
    await sleep(700);
    const hf = await E(host.page, () => { const f = LF.G.log.find(e => e.type === 'fling'); return f && { own: f.own, ux: f.ux, uy: f.uy }; });
    const gs = await E(guest.page, () => ({ loops: Math.abs(window.__seen.ang) / (2 * Math.PI), n: window.__seen.n, after: window.__seen.after }));
    const u = unit(0.06, -0.998);
    check('on the host: the guest\'s hand throws the host\'s star straight back at its angle', hf && hf.own === 'b' && near(hf.ux, u[0]) && near(hf.uy, -u[1]), hf);
    check('on the guest\'s phone the star swings round the guest\'s hand, a loop and more', gs.loops >= 0.8 && gs.n >= 15, gs);
    check('...and flies off up the guest\'s screen, at the host', gs.after && gs.after.vy < 0, gs.after);
    // the host's crawler walks into the guest's hand: caught and thrown back over, on both phones, and it is the guest's from then on
    await host.page.waitForFunction(() => !LF.G.shots.length, null, { timeout: 6000 }).catch(() => {});
    await E(guest.page, () => {   // and watch the guest's hand hold it, swinging it round, a frame at a time
      window.__held = false; window.__grip = { n: 0, hold: 0, ang: 0, prev: null, still: 0, last: null, palm: 0 };
      const tick = () => { const c = LF.G.crawlers.find(q => q.st === 'held'), h = LF.G.hands[0], S = window.__grip;
        if (LF.G.crawlers.some(q => q.st === 'held' || q.st === 'fly')) window.__held = true;
        if (c && h) { const P = LF.handPose(h), a = Math.atan2(c.y - h.y, c.x - h.x); S.n++; if (P.st === 'hold') S.hold++; S.palm = Math.max(S.palm, Math.hypot(P.x - c.x, P.y - c.y));
          if (S.prev != null) { let da = a - S.prev; da = Math.atan2(Math.sin(da), Math.cos(da)); S.ang += da; if (Math.hypot(c.x - S.last[0], c.y - S.last[1]) < 0.5) S.still++; } S.prev = a; S.last = [c.x, c.y]; }
        if (!LF.G.log.some(e => e.type === 'land') && performance.now() < (S.t0 || (S.t0 = performance.now())) + 15000) requestAnimationFrame(tick); };
      requestAnimationFrame(tick); });
    await E(host.page, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); LF.crawl('p', 200, LF.H * 0.8); });
    await host.page.waitForFunction(() => LF.G.log.some(e => e.type === 'land'), null, { timeout: 14000 }).catch(() => {});
    await sleep(500);
    const he = await E(host.page, () => ({ grab: LF.G.log.filter(e => e.type === 'grab' && e.what === 'crawler').length, own: LF.G.crawlers.map(c => c.own), hands: LF.G.hands.length }));
    const ge = await E(guest.page, () => ({ held: window.__held, own: LF.G.crawlers.map(c => c.own), hands: LF.G.hands.length, grip: Object.assign({}, window.__grip, { loops: +(Math.abs(window.__grip.ang) / (2 * Math.PI)).toFixed(2), last: null, prev: null }), G: LF.GRIP }));
    check('the host\'s crawler walks into the guest\'s hand and is thrown back: the guest\'s now', he.grab === 1 && he.own.join() === 'b' && he.hands === 1, he);
    check('the guest sees it caught and thrown, and it is the guest\'s own from then on', ge.held && ge.own.join() === 'p' && ge.hands === 1, ge);
    check('...on the guest\'s phone its hand has the crawler in its grip, swinging it smoothly round its loop', ge.grip.n >= 10 && ge.grip.hold === ge.grip.n && ge.grip.palm <= ge.G.crawler + 4 && ge.grip.loops >= 0.6 && ge.grip.still <= 2, ge.grip);   // (between the host's words it goes on round, rather than waiting where the host last had it)
  }
  check('no errors on the host', host.errors.length === 0, host.errors.join(' | '));
  check('no errors on the guest', guest.errors.length === 0, guest.errors.join(' | '));
  await host.context.close(); await guest.context.close();
}

console.log(`\n${pass} passed, ${fail} failed`);
await browser.close();
process.exit(fail ? 1 : 0);
