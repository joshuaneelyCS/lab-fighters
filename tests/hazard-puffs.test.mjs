// Headless checks for Hazard Puffs: its P (however sloppy, and nothing else read as one), the bag (three puffs, one after another, its two
// lifetimes), aiming (pull and hold: further for a longer pull, no further than a little over half the arena), the flight (over walls, down where
// the mark is), the blast, the fire and how it spreads, what stops it (a rubber hand, an 8 Ball, water, anything that hits the bag), the bot
// playing it, the Lab's card, a live duel, a real finger, its light in the 3D arena, and (the owner, 2026-12-19) the charge before every puff, the floor that
// burns where one lands, and an 8 Ball dragging one down out of the air. The sections about something else than the charge play without it (quick). Chrome headless shell, no windows.
// Usage: node tests/hazard-puffs.test.mjs [path/to/index.html] [screenshotDir]   (ONLY=1,3 runs just those sections)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import { levelOne } from './level-one.mjs';
import { many, pairs, WANT } from './strokes.mjs';
import path from 'path';
import os from 'os';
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
const browser = await chromium.launch({ executablePath: process.env.CHROME_SHELL || EXE, headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
const sleep = ms => new Promise(r => setTimeout(r, ms));

const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog', 'well', 'puffs'];
const all = v => Object.fromEntries(KS.map(k => [k, v]));
const OWNED = () => ({ v: 9, clr: 1, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false,
  mats: { Na: 20, Cl: 20, Si: 6, O: 12, H: 20, F: 4, C: 20, Ag: 4, Li: 4 }, copies: all(0), lvl: all(1), own: all(1), bp: all(1) });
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

async function open(ob, { viewport = { width: 390, height: 844 }, query = '', peer = false, muted = true } = {}) {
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

const shot = async (t, name) => { if (SHOTS) await t.page.screenshot({ path: path.join(SHOTS, name + '.png') }); };
const arena = async ob => { const t = await open(ob); if (await E(t.page, () => LFProgress.tutorialDone())) { await tap(t, '.nv[data-go="social"]'); await sleep(400); await tap(t, '#socS [data-act="practice"]'); } else await E(t.page, () => LF.tutStart()); await sleep(200); await E(t.page, () => { LF.manual(true); LF.bot(false); }); return t; };   // into a battle, so the arena is on screen
const fresh = (t, s = 3) => E(t.page, s => { LF.reset(s); LF.G.bot.sk = null; LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; }, s);
// page-side helpers: free slots; a bag ready at (x, y) (its top torn off); a puff landed on (x, y) from it; what stands where
const HELP = () => { window.TP = {
  free() { for (const s of ['p', 'b']) LF.G[s].slots = LF.G[s].slots.map(() => null); },
  bag(s, x, y) { TP.free(); LF.puffs(s, x, y); TP.free(); return LF.G.bags[LF.G.bags.length - 1]; },
  put(s, k, x, y) { TP.free(); if (k === 'wall') LF.castWall(s, 'wall', x, y); else LF.cast(s, k, x, y); TP.free(); },
  land(max = 4) { let s = 0; const top = { z: 0 }; while (LF.G.puffs.length && s < max) { LF.step(1 / 60, 60); s += 1 / 60; for (const p of LF.G.puffs) if (p.z > top.z) top.z = p.z; } return { s: +s.toFixed(2), z: +top.z.toFixed(1) }; },
  logs(type, n0 = 0) { return LF.G.log.slice(n0).filter(e => e.type === type); },
  has(k, own) { return LF.targets().filter(t => t.k === k && (!own || t.o.own === own)).map(t => t.o); },
}; };
const setup = async (t, quick = true) => { await fresh(t); await E(t.page, HELP); await E(t.page, q => { const K = LF.CARDS.puffs; window.CH ??= K.charge; window.FL ??= K.floor; K.charge = q ? 0 : CH; K.floor = FL; }, quick); };   // quick: no charge before a puff

// ---------- 1. the P, and nothing else read as one ----------
if (want(1)) {
  const t = await open(OWNED());
  await setup(t);
  const r = await E(t.page, () => {
    const W = LF.C.W, at = (s, x, y) => s.map(st => ({ ...st, pts: st.pts.map(p => ({ x: p.x + x, y: p.y + y })) }));
    const read = (strokes, side) => strokes.length === 1 ? (LF.gesture(strokes[0].pts, side).card || LF.gesture(strokes[0].pts, side).bad) : 'multi';
    const ps = [], others = {};
    for (let i = 0; i < 80; i++) ps.push(read(at(LF.botP((0.12 + 0.12 * (i % 7) / 6) * W), 200, 300), 'b'));
    const P = LF.parts, kinds = { ball: () => LF.botO(0.14 * W), bear: () => LF.botW(0.145 * W), mirror: () => LF.botM(0.145 * W), hand: () => LF.botU(0.14 * W), laser: () => LF.botL(0.14 * W), well: () => LF.botEight(0.15 * W), battery: () => P.botBolt(0.11 * W), spear: () => P.botSpear(0, 0, 0.13 * W), wall: () => P.botSwipe(0.3 * W) };
    for (const [k, f] of Object.entries(kinds)) { others[k] = []; for (let i = 0; i < 30; i++) { const st = at(f(), 200, 300); others[k].push(st.length === 1 ? read(st, 'b') : 'multi'); } }
    return { ps, others };
  });
  check('every P the bot draws is a bag of Hazard Puffs', r.ps.every(c => c === 'puffs'), r.ps.filter(c => c !== 'puffs'));
  const wrong = Object.entries(r.others).map(([k, a]) => [k, a.filter(c => c === 'puffs').length]).filter(([, n]) => n);
  check('no other shape the bot draws is ever read as a P', wrong.length === 0, wrong);
  const seen = await E(t.page, list => list.map(([k, strokes]) => [k, strokes.map(p => { const g = LF.gesture(p, 'p'); return g.card || g.bad || 'none'; })]), Object.keys(WANT).map(k => [k, many(k, k === 'pee' ? 600 : 300)]));
  const share = Object.fromEntries(seen.map(([k, a]) => [k, +(a.filter(c => c === 'puffs').length / a.length).toFixed(3)]));
  check('600 hurried Ps by hand (stem first, bowl first, open, squashed, slanted, small and tall): 97 in 100 or more are one', share.pee >= 0.97, share.pee);
  check('...and next to no other shape drawn by hand is', Object.entries(share).every(([k, v]) => k === 'pee' || v <= 0.01), share);
  // P and X, never one for the other (the owner, 2026-12-19: "p and x get mixed up sometimes still"): an X drawn without lifting the finger used to come out as a P or a C, and a P drawn as a stem and then a bowl as a Croaker
  const two = await E(t.page, o => Object.fromEntries(Object.entries(o).map(([k, L]) => [k, L.map(([a, b]) => { LF.G.xp.p = null; const f = LF.readMark('p', a); if (f.card) return f.card; const g = LF.readMark('p', b); return g.card || (g.pend ? 'waits' : 'none'); })])), { ex2: pairs('ex2', 400), pee2: pairs('pee2', 400) });
  const part2 = (a, k) => +(a.filter(c => c === k).length / a.length).toFixed(3), ex = seen.find(([k]) => k === 'ex')[1];
  check('300 Xs drawn without lifting the finger: 96 in 100 or more are a crawler, and none is a P', part2(ex, 'crawler') >= 0.96 && part2(ex, 'puffs') === 0, [part2(ex, 'crawler'), part2(ex, 'puffs')]);
  check('400 Xs in two strokes: a crawler, never a P', part2(two.ex2, 'crawler') >= 0.98 && part2(two.ex2, 'puffs') === 0, [part2(two.ex2, 'crawler'), part2(two.ex2, 'puffs')]);
  check('400 Ps drawn as a stem and then a bowl: the puffs, never a crawler or a frog', part2(two.pee2, 'puffs') >= 0.98 && part2(two.pee2, 'crawler') === 0, [part2(two.pee2, 'puffs'), part2(two.pee2, 'crawler'), part2(two.pee2, 'frog')]);
  const late = await E(t.page, ([a, b]) => { const q = {}; LF.G.xp.p = null; LF.readMark('p', a); LF.G.xp.p.on = true; LF.G.xp.p.t -= 1.6; q.slow = LF.readMark('p', b).card; LF.readMark('p', a); LF.G.xp.p.t -= 1.6; q.stale = LF.readMark('p', b).card; return q; }, pairs('pee2', 1)[0]);
  check('...and a second stroke begun in time counts however slowly it is drawn', late.slow === 'puffs' && late.stale !== 'puffs', late);
  // (an O drawn twice over is a bomb only about half the time, with or without the P: tests/strokes.mjs, and no P either, which is checked above)
  const kept = Object.fromEntries(seen.filter(([k]) => WANT[k] && k !== 'pee' && k !== 'twice').map(([k, a]) => [k, +(a.filter(c => c === WANT[k]).length / a.length).toFixed(3)]));
  check('...and the others still read as themselves', Object.values(kept).every(v => v >= 0.9), kept);
  check('no page errors (P)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 2. the bag: three puffs, one after another, its lifetimes ----------
if (want(2)) {
  const t = await open(OWNED());
  await setup(t, false);
  const a = await E(t.page, () => {
    const G = LF.G, K = LF.CARDS.puffs, H = LF.H, o = TP.bag('p', 200, H * 0.6), n = () => TP.logs('puff').length;
    const set = { st: o.st, ammo: o.ammo, hp: o.hp, x: o.x, y: +(o.y / H).toFixed(3) }; LF.step(0.6);
    const one = LF.puffAt('p', 200, H * 0.3), at0 = { air: G.puffs.length, ammo: o.ammo, next: !!o.next, sent: o.sent };
    LF.step(K.charge - 0.1); const before = n(), k = +(o.chg / K.charge).toFixed(2), look = LF.bagLook(o); LF.step(0.2); const after = n(), left1 = o.ammo;
    const two = LF.puffAt('p', 180, H * 0.3); LF.step(0.5); const three = LF.puffAt('p', 220, H * 0.3), q = { next: Math.round(o.next.x), then: Math.round(o.then.x), chg: +o.chg.toFixed(1), ammo: o.ammo };   // one more while it charges: it is next
    LF.step(K.charge - 0.6); const b2 = n(); LF.step(0.2); const a2 = n(), then = { next: o.next && Math.round(o.next.x), then: o.then, chg: o.chg < 0.3 }; const four = LF.puffAt('p', 250, H * 0.3, o);
    LF.step(K.charge - 0.3); const b3 = n(); LF.step(0.3); const a3 = n(), left3 = o.ammo, there = G.bags.length;
    LF.step(0.7); return { set, one, at0, before, k, c: +look.c.toFixed(2), after, left1, two, three, q, b2, a2, then, four, b3, a3, left3, there, gone: TP.logs('baggone').map(e => e.how), bags: G.bags.length, xs: TP.logs('puff').map(e => e.x), K: { ammo: K.ammo, charge: K.charge } };
  });
  check('a P sets a bag down where it was drawn, with three puffs in it', a.set.st === 'idle' && a.set.ammo === 3 && a.set.hp === 60 && a.set.x === 200 && Math.abs(a.set.y - 0.6) < 0.01, a.set);
  check('let go and nothing flies yet: the bag charges for two seconds, then the puff leaves', a.one && a.at0.air === 0 && a.at0.ammo === 3 && a.at0.next && a.K.charge === 2 && a.before === 0 && a.k > 0.9 && a.c > 0.9 && a.after === 1 && a.left1 === 2, a);
  check('...every time: the second charges just as long, and one pulled meanwhile waits its turn and charges after it', a.two && a.three && a.q.next === 180 && a.q.then === 220 && a.q.ammo === 2 && a.b2 === 1 && a.a2 === 2 && a.then.next === 220 && !a.then.then && a.then.chg && a.b3 === 2 && a.a3 === 3 && a.xs.map(Math.round).join() === '200,180,220', a);
  check('after the third the bag is empty, and gone a moment later; a fourth is never taken', !a.four && a.left3 === 0 && a.there === 1 && a.gone.join() === 'empty' && a.bags === 0, a);
  await setup(t, false);
  const d = await E(t.page, () => {   // broken while it charges: that puff never flies. Dragged meanwhile: it fires the same way from where it stands. Out of time: it still fires the one it has charged for
    const G = LF.G, K = LF.CARDS.puffs, H = LF.H, out = {}, again = () => { LF.reset(3); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; return LF.G; };
    let o = TP.bag('p', 200, H * 0.6); LF.step(0.6); LF.puffAt('p', 200, H * 0.3); LF.step(1); LF.scorch('puffs', o, 999, { id: 1, own: 'b', el: 'puffs', x: 200, y: H * 0.6 }); LF.step(2); out.broken = TP.logs('puff').length;
    let g = again(); o = TP.bag('p', 200, H * 0.6); LF.step(0.6); LF.puffAt('p', 200, H * 0.3); LF.step(1); o.x -= 60; LF.step(1.2); out.moved = TP.logs('puff').map(e => [e.x, +(e.y / H).toFixed(2)])[0];
    g = again(); o = TP.bag('p', 200, H * 0.6); LF.step(0.6); LF.puffAt('p', 200, H * 0.3); LF.step(2.2); o.tl = 0.5; LF.puffAt('p', 200, H * 0.3); LF.step(1.5); out.held = g.bags.includes(o); LF.step(0.7); out.fired = TP.logs('puff').length; out.gone = !g.bags.includes(o); out.how = TP.logs('expire').length;
    return out;
  });
  check('a bag broken while it charges fires nothing', d.broken === 0, d);
  check('one dragged while it charges fires the same way, as far, from where it stands then', d.moved && d.moved[0] === 140 && d.moved[1] === 0.3, d);
  check('its time up while it charges, it fires that puff first, then goes', d.held && d.fired === 2 && d.gone && d.how === 1, d);
  await setup(t, false);
  const b = await E(t.page, () => {
    const G = LF.G, K = LF.CARDS.puffs, H = LF.H, o = TP.bag('p', 200, H * 0.6); LF.step(K.pLife - 0.2); const still = G.bags.includes(o); LF.step(0.5); const gone = !G.bags.includes(o);
    const q = TP.bag('p', 200, H * 0.6); LF.step(1); LF.puffAt('p', 200, H * 0.3); LF.step(K.pLife + 1); const on = G.bags.includes(q); LF.step(K.life - K.pLife); const off = !G.bags.includes(q);
    return { still, gone, on, off, p: K.pLife, life: K.life, ex: TP.logs('expire').length };
  });
  check('never used, it goes after its placement lifetime; used, it stays its whole life', b.still && b.gone && b.on && b.off && b.p === 8 && b.life === 14, b);
  const g = await E(t.page, () => { LF.reset(3); LF.G.bot.sk = null; LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; LF.G.gate = 5; const o = TP.bag('p', 200, LF.H * 0.6); LF.step(0.6); const r = LF.puffAt('p', 200, LF.H * 0.3); return { r, ammo: o.ammo, t: +o.t.toFixed(2) }; });
  check('it can be set down behind the striped wall, but not fired while that stands', !g.r && g.ammo === 3, g);
  check('no page errors (bag)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 3. aiming: how far, which way ----------
if (want(3)) {
  const t = await open(OWNED());
  await setup(t);
  const r = await E(t.page, () => {
    const K = LF.CARDS.puffs, H = LF.H, o = TP.bag('p', 200, H * 0.8), d = L => { const m = LF.puffAim(o, 0, -L); return m ? +(m.D / H).toFixed(3) : null; };
    const pulls = [24, 60, 100, 140, 168, 260].map(d), side = [LF.puffAim(o, -100, -60), LF.puffAim(o, 100, 2), LF.puffAim(o, 0, 80), LF.puffAim(o, -100, 40)].map(Boolean);
    const far = LF.puffAim(o, 0, -400), b = TP.bag('b', 200, H * 0.2), bd = LF.puffAim(b, 0, 400), up = LF.puffAim(b, 0, -100);
    const edge = LF.puffAim(TP.bag('p', 40, H * 0.6), -168, -60), end = LF.puffAim(TP.bag('p', 200, H * 0.52), 0, -400);
    return { pulls, side, far: +((o.y - far.y) / H).toFixed(3), bd: +((bd.y - b.y) / H).toFixed(3), up, edge: edge && { x: edge.x }, end: end && +end.y.toFixed(1), base: LF.C.base, reach: K.reach, W: LF.C.W };
  });
  check('the further you pull, the further it lands', r.pulls.every((v, i) => i === 0 || v >= r.pulls[i - 1]) && r.pulls[0] < 0.13 && r.pulls[2] > 0.2 && r.pulls[2] < 0.45, r.pulls);
  check('...and no further than a little over half the arena, however long the pull', r.pulls[4] === 0.55 && r.pulls[5] === 0.55 && r.far === 0.55 && r.reach === 0.55, r);
  check('it aims ahead and well to the side, never behind itself; theirs the other way', r.side.join() === 'true,false,false,false' && r.bd === 0.55 && r.up === null, r);
  check('the mark stays inside the arena, and stops at their end line', r.edge.x >= 7.9 && r.end === r.base, r);
  const w = await E(t.page, () => {   // from the back of your half it can't reach their end; near the middle it can
    const H = LF.H, hit = y => { LF.reset(3); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; const o = TP.bag('p', 200, H * y); LF.step(0.6); LF.puff('p', 0, -400); TP.land(); return 250 - LF.G.b.hp; };
    return { back: hit(0.85), mid: hit(0.54) };
  });
  check('so a bag at the back can\'t reach the other robot, and one near the middle can', w.back === 0 && w.mid === 30, w);
  check('no page errors (aim)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 4. the flight and the blast ----------
if (want(4)) {
  const t = await open(OWNED());
  await setup(t);
  const r = await E(t.page, () => {
    const G = LF.G, H = LF.H, o = TP.bag('p', 200, H * 0.54);
    for (let i = 0; i < 3; i++) TP.put('b', 'wall', 200, H * (0.3 + 0.07 * i)); LF.step(1.3);
    const hp = G.b.walls.map(w => w.hp); LF.puffAt('p', 200, LF.C.base); const dur = G.puffs[0].dur, f = TP.land();
    const robot = 250 - G.b.hp, walls = G.b.walls.map(w => w.hp); G.b.hp = 250; LF.step(0.3);
    LF.puffAt('p', 120, LF.C.base + 12); LF.step(1.2); TP.land(); const side = 250 - G.b.hp; G.b.hp = 250;
    LF.puffAt('p', 120, LF.C.base + 60); LF.step(1.2); TP.land(); const short = 250 - G.b.hp;
    return { hp, walls, robot, side, short, dur, f, me: G.p.hp };
  });
  check('it flies high over three Silica Walls, untouched, and lands behind them', r.walls.length === 3 && r.walls.every((h, i) => h === r.hp[i]) && r.f.z > 80, r);
  check('on their robot it does double damage, beside it its own, and short of their end none', r.robot === 30 && r.side === 15 && r.short === 0, r);
  check('there is time to see it coming: well over a second in the air', r.dur >= 1.4 && r.dur <= 1.75, r.dur);
  await setup(t);
  const b = await E(t.page, () => {
    const H = LF.H, o = TP.bag('p', 200, H * 0.56); TP.put('b', 'battery', 180, H * 0.3); TP.put('b', 'mirror', 245, H * 0.32); TP.put('b', 'battery', 330, H * 0.3); TP.put('p', 'battery', 200, H * 0.6); LF.step(0.8);
    const x0 = LF.targets().map(t => [t.k, t.o.own, t.o.id, t.o.hp]); LF.puffAt('p', 205, H * 0.3); TP.land();
    return { x0, x1: Object.fromEntries(LF.targets().map(t => [t.o.id, t.o.hp])), log: TP.logs('puffboom')[0] };
  });
  const lost = b.x0.map(([k, own, id, hp]) => [k, own, hp - (b.x1[id] ?? 0)]);
  check('the blast hurts everything of theirs near it, and nothing further off or of yours', lost.filter(q => q[2] > 0).length === 2 && lost.filter(q => q[2] > 0).every(q => q[1] === 'b' && q[2] === 30) && b.log.hits.sort().join() === 'battery,mirror', { lost, log: b.log });
  await setup(t);
  const c = await E(t.page, () => {   // what it kills goes as a blast kills it
    const G = LF.G, H = LF.H, out = {};
    for (const k of ['wall', 'battery', 'laser', 'mirror', 'hand', 'frog', 'crawler', 'bear', 'well', 'puffs', 'spear', 'ball']) {
      LF.reset(3); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; TP.bag('p', 200, H * 0.56); TP.put('b', k, 200, H * 0.3); LF.step(1.4);
      const q = TP.has(k, 'b')[0]; if (!q) { out[k] = 'not set'; continue; } if (k === 'hand') LF.CARDS.puffs.bat = false;
      q.hp = 5; const tg = LF.targets().find(x => x.o === q), m = [(tg.p[0] + tg.p[2]) / 2, (tg.p[1] + tg.p[3]) / 2];
      LF.puffAt('p', m[0], m[1]); TP.land(); LF.step(k === 'battery' ? 3.1 : 0.1); LF.CARDS.puffs.bat = true;   // (a battery heats up first, then it explodes)
      out[k] = TP.has(k, 'b').includes(q) ? 'left ' + q.hp : 'gone';
    }
    return out;
  });
  check('every kind of construct can be blown up by it', Object.values(c).every(v => v === 'gone'), c);
  check('no page errors (flight)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 5. fire ----------
if (want(5)) {
  const t = await open(OWNED());
  await setup(t);
  const r = await E(t.page, () => {
    const H = LF.H, K = LF.CARDS.puffs, G = LF.G; TP.bag('p', 200, H * 0.56); TP.put('b', 'wall', 200, H * 0.3); LF.step(1.3); const w = G.b.walls[0]; w.hp = w.max = 100;
    LF.puffAt('p', 200, H * 0.3); TP.land(); const hit = w.hp, lit = !!w.flame; LF.step(2); const mid = w.hp; LF.step(2.3); const end = w.hp, out = !w.flame; LF.step(1); return { hit, lit, mid, end, out, later: w.hp, burn: K.burn[0], fire: K.fire, hp: G.b.hp };
  });
  check('what the blast hits catches fire: a little damage twice a second, then it goes out', r.hit === 70 && r.lit && r.mid === 58 && r.end === 46 && r.out && r.later === 46 && r.hp === 250, r);
  await setup(t);
  const s = await E(t.page, () => {
    const H = LF.H, G = LF.G, y = H * 0.4; LF.CARDS.battery.burns = false; TP.bag('p', 60, H * 0.6);   // (a battery would heat up and explode: tests/fire. Here it only burns)
    // a row of batteries a little apart, the first in the blast; one of yours at the end of it; another too far off
    const xs = [100, 148, 196, 244]; for (const x of xs) TP.put('b', 'battery', x, y); TP.put('b', 'battery', 340, y); LF.step(0.6);
    const B = G.cells.slice().sort((a, b) => a.x - b.x); for (const c of B) { c.hp = c.max = 500; c.lf = null; } B[3].own = 'p';
    LF.CARDS.battery.lifeOn = false; LF.puffAt('p', 78, y); TP.land(); const at = []; let t0 = G.t;
    const t = B.map(() => null); for (let i = 0; i < 60 * 9; i++) { LF.step(1 / 60, 60); B.forEach((c, j) => { if (c.flame && t[j] == null) t[j] = +(G.t - t0).toFixed(2); }); }
    const n = {}; for (const e of TP.logs('ignite')) n[e.id] = (n[e.id] || 0) + 1; LF.CARDS.battery.lifeOn = LF.CARDS.battery.burns = true;
    return { t, hp: B.map(c => c.hp), xs: B.map(c => Math.round(c.x)), each: Object.values(n), any: B.some(c => c.flame) };
  });
  check('the fire jumps from one to the next, one after another, not all at once', s.t[0] != null && s.t[1] != null && s.t[2] != null && s.t[1] > s.t[0] + 0.5 && s.t[2] > s.t[1] + 0.5, s);
  check('...to either side\'s things, and never to one too far off', s.t[3] != null && s.t[4] == null, s);
  check('...once each: the same fire never comes back to a thing, so it always dies out', s.each.every(n => n === 1) && !s.any, s);
  await setup(t);
  const w = await E(t.page, () => {
    const H = LF.H, G = LF.G, K = LF.CARDS; TP.bag('p', 200, H * 0.56); TP.put('b', 'bear', 200, H * 0.3); LF.step(1); const b = G.bears[0]; LF.puffAt('p', b.x, b.y); TP.land(); const bear = { hp: b.hp, fire: !!b.flame };
    LF.reset(3); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; TP.bag('p', 200, H * 0.56); TP.put('b', 'battery', 200, H * 0.3); LF.step(0.8); LF.puffAt('p', 200, H * 0.3); TP.land();
    const c = LF.G.cells[0], lit = !!c.flame; LF.G.puds.push({ id: 900, own: 'b', x: c.x, y: c.y, r: 24, t: 0, life: 5, st: 'on', born: LF.G.t, seed: 1 }); LF.step(0.1); const wet = !!c.flame; const t = LF.targets().find(q => q.o === c); const again = LF.ignite(t, { id: 77, own: 'p', lv: 1, dps: 6 });
    return { bear, lit, wet, again };
  });
  check('water doesn\'t burn: a Water Bear never catches fire, and a puddle puts one out', !w.bear.fire && w.lit && !w.wet && !w.again, w);
  const z = await E(t.page, () => { const cost = LF.G.b.hp; return cost; });
  check('fire never hurts a player', z === 250, z);
  await setup(t);
  const fl = await E(t.page, () => {
    const H = LF.H, out = {}, K = LF.CARDS.puffs, again = () => { LF.reset(3); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; return LF.G; }, shot = (x, y) => { TP.bag('p', 200, H * 0.56); LF.step(0.6); LF.puffAt('p', x, y); TP.land(); };
    K.floor = FL; LF.CARDS.battery.burns = false; let G = again(); shot(200, H * 0.3); const b = G.blazes[0]; out.at = b && [Math.round(b.x), +(b.y / H).toFixed(2), +b.t.toFixed(1), b.own]; LF.step(2.8); out.on = G.blazes.length; LF.step(0.3); out.off = G.blazes.length; out.secs = K.floor;
    LF.puffAt('p', 150, H * 0.3); LF.puffAt('p', 250, H * 0.3); TP.land(); out.each = G.blazes.length;
    // set down in it after the blast: it catches fire. Their crawler walks in: so does that. Yours in it too. Outside it: nothing
    G = again(); shot(200, H * 0.3); LF.step(0.5); TP.put('b', 'battery', 200, H * 0.3); TP.put('b', 'battery', 290, H * 0.3); LF.step(0.6); const [c, far] = G.cells, hp0 = c.max; out.late = !!c.flame; out.far = !!far.flame; LF.step(1.2); out.cost = Math.round(hp0 - c.hp); LF.step(5); out.once = TP.logs('ignite').filter(e => e.id === c.id).length; out.out = !c.flame;
    G = again(); shot(200, H * 0.3); TP.free(); LF.crawl('b', 200, H * 0.22, [0, 1]); const w = G.crawlers[0]; let lit = false; for (let i = 0; i < 150; i++) { LF.step(1 / 60, 60); lit = lit || !!w.flame; } out.crawler = lit;
    G = again(); shot(200, H * 0.3); TP.put('b', 'battery', 200, H * 0.3); G.cells[0].own = 'p'; LF.step(0.3); out.yours = !!G.cells[0].flame;
    // at their end: the floor burns at their robot's feet, and costs them only the blast
    G = again(); shot(200, LF.C.base); const hp1 = G.b.hp; LF.step(3.5); out.robot = [250 - hp1, 250 - G.b.hp];
    // water: none in a puddle, and one put out by a bear's
    G = again(); G.puds.push({ id: 900, own: 'b', x: 200, y: H * 0.3, r: 24, t: 0, seed: 1 }); shot(200, H * 0.3); out.wet = G.blazes.length;
    G = again(); shot(200, H * 0.3); G.puds.push({ id: 901, own: 'b', x: 200, y: H * 0.3, r: 24, t: 0, seed: 1 }); LF.step(0.1); out.doused = G.blazes.length; LF.CARDS.battery.burns = true;
    return out;
  });
  check('where a puff lands the floor burns on for three seconds', fl.at && fl.at.join() === '200,0.3,3,p' && fl.secs === 3 && fl.on === 1 && fl.off === 0, fl);
  check('...each time one lands', fl.each === 2, fl);
  check('whatever is set down in it, or walks into it, catches fire, either side\'s, once; what stands clear of it doesn\'t', fl.late && fl.crawler && fl.yours && !fl.far && fl.cost >= 6 && fl.cost <= 12 && fl.once === 1 && fl.out, fl);
  check('it costs a player nothing beyond the blast, even at their robot\'s feet', fl.robot[0] === 30 && fl.robot[1] === 30, fl);
  check('no floor burns in a puddle, and water puts one out', fl.wet === 0 && fl.doused === 0, fl);
  await setup(t);
  const fu = await E(t.page, () => {
    const H = LF.H, G = LF.G, near = (x, y, r) => { const g = LF.myc; let n = 0; for (let i = 0; i < LFMyc.N; i++) if (g.own[i] && Math.hypot((i % LFMyc.NX + 0.5) * g.cw - x, (Math.floor(i / LFMyc.NX) + 0.5) * g.ch - y) < r) n++; return n; };
    TP.free(); LF.fungus('b', 200, H * 0.3); LF.step(12); const m = LF.G.fungi[0], hp0 = m.hp, y = m.y + 34, n0 = near(200, y, 24);
    const o = TP.bag('p', 200, H * 0.56); LF.step(0.6); LF.puffAt('p', 200, y, o); TP.land(); const hp1 = m.hp, n1 = near(200, y, 24), lit = !!m.flame; LF.step(2); const hp2 = m.hp;
    LF.reset(5); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; TP.free(); LF.fungus('b', 200, H * 0.45); LF.step(14);
    const b = TP.bag('p', 200, H * 0.56); LF.step(0.6); const a0 = b.hp; LF.step(3); const a1 = b.hp, under = LFMyc.at(LF.myc, b.x, b.y);
    return { hp0, hp1, hp2, n0, n1, lit, a0, a1, under };
  });
  check('a puff burns a hole in a Foxfire Fungus\'s mycelium, hurts the mushroom in its blast and sets it alight', fu.n0 > 8 && fu.n1 < fu.n0 * 0.3 && fu.hp1 < fu.hp0 - 20 && fu.lit && fu.hp2 < fu.hp1 - 5, fu);
  check('...and a bag standing in their mycelium wears down like any construct', fu.under === 2 && fu.a1 < fu.a0 - 2, fu);
  await setup(t);
  const tr = await E(t.page, () => {
    const H = LF.H, G = LF.G, K = LF.CARDS; TP.free(); LF.tree('b', 200, H * 0.3); LF.step(9); const w = LF.treeOf('b'), g0 = K.tree.grow; K.tree.grow = 1e6;   // (as tall as it is: no health put on while it is measured)
    TP.put('b', 'battery', w.x2 + 14, H * 0.3); LF.step(0.7); const c = G.cells[0];
    const o = TP.bag('p', 200, H * 0.56); LF.step(0.6); const hp0 = w.hp; LF.puffAt('p', w.x1 + 8, w.y, o); TP.land(); const hp1 = w.hp, lit = w.fire, own = !!w.flame, near0 = !!c.flame; LF.step(1.4); const hp2 = w.hp, jumped = !!c.flame;
    LF.step(8); const out = w.fire, gone = !LF.treeOf('b'), still = !!w.flame, hp3 = w.hp; const p2 = TP.bag('p', 200, H * 0.56); LF.step(0.6); if (!gone) { w.hp = 10; LF.puffAt('p', 200, w.y, p2); TP.land(); }
    K.tree.grow = g0; return { burst: K.puffs.burst[0], fire: K.tree.fire, hp0, hp1, hp2, hp3, lit, own, near0, jumped, out, still, gone, down: !LF.treeOf('b'), how: TP.logs('treegone').map(e => e.how) };
  });
  check('a puff sets a Tree Wall alight: the tree burns its own way, not twice over', Math.abs(tr.hp0 - tr.hp1 - tr.burst) < 4 && tr.lit > tr.fire - 0.3 && tr.own && tr.hp2 < tr.hp1 - 3 && tr.hp2 > tr.hp1 - 25, tr);
  check('...its fire jumps on from the tree, and the tree burns on and on (till it is down: tests/fire)', !tr.near0 && tr.jumped && tr.out > 0 && tr.still && !tr.gone && tr.hp3 < tr.hp2 - 35, tr);
  check('...and a puff brings down a tree with little health left', tr.down && tr.how.join() === 'broken', tr);
  check('no page errors (fire)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 6. what stops it ----------
if (want(6)) {
  const t = await open(OWNED());
  await setup(t);
  const r = await E(t.page, () => {
    const H = LF.H, G = LF.G, o = TP.bag('p', 200, H * 0.56); TP.put('b', 'hand', 200, H * 0.28); LF.step(1.6); const h = G.hands[0]; LF.puffAt('p', h.x, h.y + 10); LF.step(1.2); let s = 0; while (!TP.logs('puffbat').length && s < 2) { LF.step(1 / 60, 60); s += 1 / 60; }
    const bat = TP.logs('puffbat')[0], p = G.puffs[0], own = p && p.own, hand = h.hp; const hp0 = o.hp; TP.land(); return { bat, own, hand, max: h.max, bag: hp0 - o.hp, me: G.p.hp, boom: TP.logs('puffboom')[0] };
  });
  check('a rubber hand where it comes down throws it back, harder, at the bag it came from (the swing: tests/fire)', r.bat && !r.bat.mine && r.own === 'b' && r.bat.dmg > 15 && r.boom.own === 'b' && r.bag > 30 && r.hand < r.max, r);
  await setup(t);
  const m = await E(t.page, () => { const H = LF.H, G = LF.G; TP.bag('p', 200, H * 0.85); TP.put('p', 'hand', 200, H * 0.6); LF.step(1.6); const h = G.hands[0]; LF.puffAt('p', h.x, h.y); TP.land(6); const q = TP.logs('puffboom')[0]; return { bat: TP.logs('puffbat')[0], y: +(q.y / H).toFixed(2), own: q.own }; });
  check('your own hand throws it on, further than the bag alone could', m.bat && m.bat.mine && m.own === 'p' && m.y < 0.45, m);
  await setup(t);
  const g = await E(t.page, () => {   // lobbed over an 8 Ball, at a spot well past it
    const H = LF.H, run = (own, dx) => { LF.reset(3); const G = LF.G; LF.manual(true); LF.bot(false); G.wait = 0; G.phase = 'play'; TP.bag('p', 200, H * 0.75); LF.step(0.6); if (own) { TP.free(); LF.well(own, 200 + dx, H * 0.5); const w = G.wells[0]; w.x = 200 + dx; w.y = H * 0.5; LF.step(0.4); }
      LF.puffAt('p', 200, H * 0.22); let mark = null, s = 0; while (G.puffs.length && s < 4) { LF.step(1 / 60, 60); s += 1 / 60; const p = G.puffs[0]; if (p && !isFinite(p.x + p.y + p.z)) return 'NaN'; if (p && p.bent && mark == null) mark = +((H * 0.5 - p.y1) / H).toFixed(2); }
      const b = TP.logs('puffboom')[0], w = G.wells[0]; return { far: Math.round(Math.hypot(b.x - 200 - dx, b.y - H * 0.5)), s: +s.toFixed(2), hits: b.hits, hp: w ? w.hp : null }; };
    return { none: run(null, 0), theirs: [0, 20, -40, 60].map(d => run('b', d)), yours: [0, 40].map(d => run('p', d)), edge: run('b', 95), gone: (LF.CARDS.puffs.pull = 0, run('b', 0)), back: LF.CARDS.puffs.pull = 1 };
  });
  check('lobbed over their Gravity 8 Ball, a puff is dragged down out of the air and goes off on it, long before its mark', g.none.far > 200 && g.theirs.every(q => q.far <= 40 && q.s < g.none.s - 0.3 && q.hits.includes('well') && q.hp < 100), g);
  check('...only near the edge of its field does one get past, bent off its mark', g.edge.far > 40 && g.edge.far < 230, g);
  check('...and your own 8 Ball leaves your puffs alone', g.yours.every(q => q.far >= 225 && q.hp === 100), g);
  check('the pull can be switched off in the balance', g.gone.far > 200, g.gone);
  const b = await E(t.page, () => {
    const H = LF.H, out = {}, K = LF.CARDS; const on = f => { LF.reset(3); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; const o = TP.bag('b', 200, H * 0.4); LF.step(0.6); f(o); const q = TP.logs('baggone')[0]; return { how: q && q.how, hp: +o.hp.toFixed(1), n: LF.G.bags.length }; };
    out.star = on(o => { TP.free(); LF.shoot('p', 200, H * 0.8, 0, -1); LF.step(2.6); });
    out.two = on(o => { for (let i = 0; i < 2; i++) { TP.free(); LF.shoot('p', 200, H * 0.8, 0, -1); LF.step(2.6); } });
    out.bomb = on(o => { o.hp = 15; TP.free(); LF.ball('p', 200, H * 0.8, 0, -1); LF.step(3); });
    out.puff = on(o => { const p = TP.bag('p', 200, H * 0.6); LF.step(0.6); LF.puffAt('p', 200, H * 0.4, p); LF.step(6); });
    return out;
  });
  check('the bag can be broken: a star hurts it, a second breaks it, and so do bombs and another bag\'s puffs', b.star.hp === 10 && !b.star.how && b.two.how === 'broke' && b.bomb.how === 'broke' && b.puff.hp < 10, b);
  check('no page errors (counters)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 7. the bot plays it ----------
if (want(7)) {
  const t = await open(OWNED());
  await setup(t, false);
  const r = await E(t.page, () => {
    LF.reset(21); LF.G.bot.sk = null; LF.manual(true); LF.bot(true); LF.G.wait = 0; LF.G.phase = 'play';
    for (const k of Object.keys(LF.G.bot.deck)) LF.G.bot.deck[k] = k === 'puffs'; LF.G.bot.deck.wall = false; LF.G.bot.deck.spear = false;
    let hit = 0; for (let i = 0; i < 360 && LF.G.phase === 'play'; i++) { if (LF.G.p.hp < LF.G.p.max) hit += LF.G.p.max - LF.G.p.hp; LF.G.p.hp = LF.G.p.max; LF.G.clock = 100; LF.step(0.25); TP.free(); if (i % 60 === 0) { LF.castWall('p', 'wall', 200, LF.H * 0.7); } }
    const L = LF.G.log, miss = L.filter(e => e.type === 'botmiss').map(e => e.bad);
    return { casts: L.filter(e => e.type === 'botcast' && e.kind === 'puffs').length, bags: L.filter(e => e.type === 'puffs' && e.own === 'b').length, puffs: L.filter(e => e.type === 'puff' && e.own === 'b').length, hit, ends: L.filter(e => e.type === 'puffboom' && e.end).length, gone: L.filter(e => e.type === 'baggone').map(e => e.how), miss };
  });
  check('the bot draws Ps that the recognizer takes and fires the puffs, hitting your end over your walls', r.casts >= 1 && r.bags >= r.casts - 1 && r.puffs >= r.bags * 2 && r.hit >= 20, r);
  check('no page errors (bot)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 8. the Lab: its card and panel ----------
if (want(8)) {
  const t = await open(OWNED());
  await tap(t, '.nv[data-go="build"]'); await sleep(400);
  const cell = await E(t.page, () => { const c = document.querySelector('.hcell[data-k="puffs"]'); return c && { cls: c.className, img: !!c.querySelector('img.hx-pic') }; });
  check('the Lab shows Hazard Puffs, its card the owner\'s picture in the hex frame', cell && cell.img, cell);
  if (cell) {
    await tap(t, '.hcell[data-k="puffs"] .hex'); await sleep(700); await shot(t, 'puffs-panel');
    const p = await E(t.page, () => ({ stats: [...document.querySelectorAll('.sg div')].map(d => d.innerText.replace(/\s+/g, ' ')), text: document.getElementById('dpWrap').innerText, desc: document.querySelector('.dp-desc').textContent }));
    check('its panel: Hyper, how to play it, its numbers', /Hyper/.test(p.text) && /Draw a P/.test(p.text) && ['Damage', 'Puffs 3', 'Range 55%', 'Charges for 2 s', 'Fire a second'].every(s => p.stats.join('|').includes(s)) && /fly over walls/.test(p.desc), { stats: p.stats, text: p.text.slice(0, 200) });
  }
  const c = await E(t.page, () => ({ lab: LFLabs.withCard ? LFLabs.withCard('puffs') : null, rar: LFRarity.of('puffs').name, news: LF_CONFIG.home && LF_CONFIG.home.news ? LF_CONFIG.home.news[0].card : null }));
  check('Clearance 6 opens it, and it is a Hyper', c.lab && c.lab.n === 6 && c.rar === 'Hyper', { n: c.lab && c.lab.n, rar: c.rar });
  check('no page errors (Lab)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 9. a live duel: both phones see the same bag, the same flight, the same fire ----------
if (want(9)) {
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
    await Promise.all([host.page, guest.page].map(p => p.waitForFunction(() => !(LF.G.gate > 0), null, { timeout: 9000 })));
  } catch (err) { ok = false; }
  check('two headless phones join a duel', ok);
  if (ok) {
    for (const p of [host, guest]) await E(p.page, HELP);
    await E(host.page, () => { LF.bot(false); });
    const look = p => E(p.page, () => ({ bags: LF.G.bags.map(o => ({ own: o.own, x: Math.round(o.x), y: +(o.y / LF.H).toFixed(2), ammo: o.ammo, hp: Math.round(o.hp / o.max * 100) })), puffs: LF.G.puffs.map(q => ({ own: q.own, x1: Math.round(q.x1), y1: +(q.y1 / LF.H).toFixed(2), k: +(q.t / q.dur).toFixed(2) })), hp: [LF.G.p.hp, LF.G.b.hp] }));
    // the guest sets a bag near the middle and lands a puff on the host's robot
    await E(guest.page, () => { TP.bag('p', 200, LF.H * 0.54); });
    await sleep(700);
    const h0 = await look(host), g0 = await look(guest);
    check('the guest\'s bag stands in the same place on both phones', h0.bags.length === 1 && h0.bags[0].own === 'b' && g0.bags.length === 1 && g0.bags[0].own === 'p' && Math.abs(h0.bags[0].y - (1 - g0.bags[0].y)) < 0.02 && h0.bags[0].ammo === 3, { h0, g0 });
    await E(guest.page, () => { window.__n = 0; window.__max = 0; window.__iv = setInterval(() => { window.__max = Math.max(window.__max, LF.G.puffs.length); }, 16); return LF.puffAt('p', 200, LF.C.base + 4); });
    await sleep(1000);
    const chg = p => E(p.page, () => { const o = LF.G.bags[0]; return { chg: +(o.chg || 0).toFixed(2), next: o.next && [Math.round(o.next.x), +(o.next.y / LF.H).toFixed(2)], air: LF.G.puffs.length, ammo: o.ammo, aims: LF.bagAims(o).length }; });
    const hc = await chg(host), gc = await chg(guest);
    check('let go on the guest\'s phone, its bag charges on both, and only the guest sees where it will land', hc.chg > 0.5 && gc.chg >= hc.chg - 0.15 && gc.chg < hc.chg + 0.5 && hc.next && gc.next && Math.abs(hc.next[1] - (1 - gc.next[1])) < 0.02 && !hc.air && !gc.air && gc.aims === 1 && hc.aims === 0, { hc, gc });
    await host.page.waitForFunction(() => LF.G.puffs.length, null, { timeout: 5000, polling: 20 }); await sleep(500);
    const h1 = await look(host), g1 = await look(guest);
    check('its puff is in the air on both, coming down on the same mark', h1.puffs.length === 1 && g1.puffs.length === 1 && h1.puffs[0].own === 'b' && g1.puffs[0].own === 'p' && Math.abs(h1.puffs[0].y1 - (1 - g1.puffs[0].y1)) < 0.02 && Math.abs(h1.puffs[0].k - g1.puffs[0].k) < 0.25, { h1, g1 });
    await sleep(1700);
    const h2 = await look(host), g2 = await look(guest), max = await E(guest.page, () => { clearInterval(window.__iv); return window.__max; });
    check('...and it hurts the host on both phones, the guest never seeing two of it', h2.hp[0] === 220 && g2.hp[1] === 220 && h2.puffs.length === 0 && g2.puffs.length === 0 && max === 1 && h2.bags[0].ammo === 2 && g2.bags[0].ammo === 2, { h2, g2, max });
    // the host's puff sets the guest's bag and wall on fire: seen on both
    await E(host.page, () => { TP.bag('p', 200, LF.H * 0.6); }); await E(guest.page, () => { TP.put('p', 'wall', 215, LF.H * 0.62); });
    await sleep(1500);
    await E(host.page, () => { const w = LF.G.b.walls[0], o = w ? { x: (w.x1 + w.x2) / 2, y: w.y } : { x: 200, y: LF.H * 0.4 }; LF.puffAt('p', o.x, o.y); });
    await sleep(4100);
    const f = p => E(p.page, () => LF.targets().filter(t => t.o.flame).map(t => t.k + ':' + t.o.own).sort());
    const hf = await f(host), gf = await f(guest);
    const bz = p => E(p.page, () => LF.G.blazes.map(b => [b.own, Math.round(b.x), +(b.y / LF.H).toFixed(2), +b.t.toFixed(1)]));
    const hz = await bz(host), gz = await bz(guest);
    check('...and the floor on both', hz.length === 1 && gz.length === 1 && hz[0][0] === 'p' && gz[0][0] === 'b' && Math.abs(hz[0][1] - gz[0][1]) < 2 && Math.abs(hz[0][2] - (1 - gz[0][2])) < 0.02 && Math.abs(hz[0][3] - gz[0][3]) < 0.5, { hz, gz });
    check('the fire burns the same things on both phones', hf.includes('wall:b') && gf.includes('wall:p') && hf.length === gf.length, { hf, gf });
    await shot(guest, 'duel-guest-fire');
    await sleep(4600);
    const hb = await f(host), gb = await f(guest);
    check('...and goes out on both', hb.length === 0 && gb.length === 0 && !(await bz(host)).length && !(await bz(guest)).length, { hb, gb });
    // the guest's 8 Ball drags the host's puff down: the same on both phones, without a jump
    await E(host.page, () => { LF.G.bags = []; LF.G.wells = []; LF.CARDS.puffs.charge = 0.3; TP.bag('p', 200, LF.H * 0.7); });
    await E(guest.page, () => { TP.free(); LF.well('p', 215, LF.H * 0.55); window.__p = []; const f = () => { const p = LF.G.puffs[0]; if (p) window.__p.push([p.x, p.y, p.z, performance.now()]); window.__raf = requestAnimationFrame(f); }; f(); });
    await sleep(900);
    const ball = await E(host.page, () => { const w = LF.G.wells[0], o = LF.G.bags[0]; w.x = 215; w.y = LF.H * 0.45; return LF.puffAt('p', 200, LF.H * 0.2, o); });
    await sleep(2600);
    const hf2 = await E(host.page, () => { const b = LF.G.log.filter(e => e.type === 'puffboom').pop(); return b && { x: b.x, y: +(b.y / LF.H).toFixed(2) }; });
    const gp = await E(guest.page, () => { cancelAnimationFrame(window.__raf); let jump = 0; const P = window.__p; for (let i = 1; i < P.length; i++) { const dt = Math.max(16, P[i][3] - P[i - 1][3]); jump = Math.max(jump, Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1], P[i][2] - P[i - 1][2]) / dt * 16); } const z = P[P.length - 1]; return { n: P.length, jump: +jump.toFixed(1), end: z && [Math.round(z[0]), +(1 - z[1] / LF.H).toFixed(2)] }; });
    check('the guest\'s 8 Ball drags the host\'s puff down on both phones, and it never jumps on the guest\'s', ball && hf2 && Math.abs(hf2.y - 0.45) < 0.05 && gp.n > 10 && gp.end && Math.abs(gp.end[1] - hf2.y) < 0.04 && gp.jump < 22, { ball, hf2, gp });
  }
  check('no errors on the host', host.errors.length === 0, host.errors.join(' | '));
  check('no errors on the guest', guest.errors.length === 0, guest.errors.join(' | '));
  await host.context.close(); await guest.context.close();
}

// ---------- 10. by hand, and in the 3D arena ----------
if (want(10)) {
  const t = await open(OWNED(), { query: '?a3' });
  await E(t.page, () => { LF.showScr('arena'); LF.reset(3, true); LF.manual(true); LF.bot(false); });
  await t.page.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 60000 });
  await E(t.page, HELP);
  const frames = n => E(t.page, n => new Promise(ok => { let i = 0; const f = () => ++i < n ? requestAnimationFrame(f) : ok(); requestAnimationFrame(f); }), n);
  await E(t.page, () => { LF.reset(5); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; LF.G.gate = 0; });
  const tp = p => [{ x: p.x, y: p.y, id: 1, radiusX: 4, radiusY: 4, force: 1 }], send = (type, p) => t.cdp.send('Input.dispatchTouchEvent', { type, touchPoints: p ? tp(p) : [] });
  const scr = pts => E(t.page, pts => pts.map(([x, y]) => LF.toScreen(x, y)), pts);
  const H = await E(t.page, () => LF.H), P = [], cy = H * 0.6; for (let i = 0; i <= 12; i++) P.push([184, cy + 34 - 68 * i / 12]); for (let i = 1; i <= 14; i++) { const a = Math.PI * i / 14; P.push([184 + Math.sin(a) * 30, cy - 16 - Math.cos(a) * 18]); }
  const S = await scr(P); await send('touchStart', S[0]); for (const p of S.slice(1)) { await sleep(10); await send('touchMove', p); } await send('touchEnd'); await sleep(60);
  const a = await E(t.page, () => ({ bags: LF.G.bags.map(o => ({ own: o.own, x: Math.round(o.x), y: +(o.y / LF.H).toFixed(2) })), card: LF.G.p.slots.filter(Boolean).map(s => s.card), rej: LF.G.log.filter(e => e.type === 'reject').map(e => e.msg) }));
  check('drawing a P with a finger sets a bag down where it was drawn', a.bags.length === 1 && a.bags[0].own === 'p' && Math.abs(a.bags[0].x - 199) < 14 && Math.abs(a.bags[0].y - 0.6) < 0.04 && a.card.join() === 'puffs', a);
  await E(t.page, () => LF.step(1)); await frames(3);
  const f0 = await E(t.page, () => LF.arena3d().info.fx), o = await E(t.page, () => { const o = LF.G.bags[0]; return [o.x, o.y]; });
  const pull = await scr([[o[0], o[1]], [o[0], o[1] - 40], [o[0] - 8, o[1] - 90], [o[0] - 10, o[1] - 120]]);
  await send('touchStart', pull[0]); for (const p of pull.slice(1)) { await sleep(20); await send('touchMove', p); } await sleep(400); await frames(3);
  const held = await E(t.page, () => ({ puffs: LF.G.puffs.length, fx: LF.arena3d().info.fx })); await shot(t, 'puffs-aim');
  check('pull from it and hold: nothing flies yet, and the mark and the arc are light in the arena', held.puffs === 0 && held.fx.flats >= f0.flats + 2 && held.fx.quads > f0.quads + 8, { f0, held: held.fx });
  await send('touchEnd'); await sleep(40);
  await E(t.page, () => LF.step(1.2)); await frames(3);
  const ch = await E(t.page, () => ({ puffs: LF.G.puffs.length, chg: +LF.G.bags[0].chg.toFixed(1), fx: LF.arena3d().info.fx })); await shot(t, 'puffs-charge');
  check('let go: it charges, with the band round it and its mark as light', ch.puffs === 0 && ch.chg >= 1.1 && ch.fx.flats >= f0.flats + 2 && ch.fx.quads > f0.quads + 8, { f0, ch });
  await E(t.page, () => LF.step(0.85)); await sleep(20);
  const let1 = await E(t.page, () => ({ n: LF.G.puffs.length, ammo: LF.G.bags[0].ammo, y1: LF.G.puffs[0] && +(LF.G.puffs[0].y1 / LF.H).toFixed(2) }));
  check('...then a puff flies to the mark', let1.n === 1 && let1.ammo === 2 && let1.y1 < 0.35 && let1.y1 > 0.1, let1);
  await E(t.page, () => LF.step(0.6)); await frames(3);
  const air = await E(t.page, () => ({ fx: LF.arena3d().info.fx, things: LF.arena3d().info.things })); await shot(t, 'puffs-air');
  await E(t.page, () => { TP.land(); TP.put('b', 'wall', 200, LF.H * 0.3); LF.step(1.3); for (const q of LF.targets()) if (q.o.own === 'b') LF.ignite(q, { id: 999, own: 'p', lv: 1, dps: 1 }); LF.step(0.6); }); await frames(3);
  const fire = await E(t.page, () => LF.arena3d().info.fx); await shot(t, 'puffs-fire');
  await E(t.page, () => { LF.reset(5); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; LF.G.gate = 0; }); await frames(3);
  const q0 = await E(t.page, () => LF.arena3d().info.fx);
  await E(t.page, () => { LF.CARDS.puffs.charge = 0; TP.bag('p', 200, LF.H * 0.58); LF.step(0.6); LF.puffAt('p', 200, LF.H * 0.32); TP.land(); LF.step(1.8); }); await frames(3);
  const floor = await E(t.page, () => ({ n: LF.G.blazes.length, t: LF.G.blazes[0] && +LF.G.blazes[0].t.toFixed(1), fx: LF.arena3d().info.fx })); await shot(t, 'puffs-floor');
  check('the floor that burns is flames and light', floor.n === 1 && floor.fx.quads >= q0.quads + 12, { q0, floor });
  check('in the air and on fire it is light too', air.fx.quads > f0.quads + 5 && air.fx.flats >= f0.flats + 2 && fire.quads >= f0.quads + 6, { air: air.fx, fire });
  check('no page errors (3D: its shaders compile)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
