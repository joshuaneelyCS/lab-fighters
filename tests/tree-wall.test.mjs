// Headless checks for the Tree Wall: its zigzag (however sloppy, and nothing else read as one), how it grows (health, width, healing), what
// water, fire and acid do to it, an Acid Crawler eating it and it growing back once the crawler is gone, what stops and breaks on it, its roots,
// its time, the bot planting one, the Lab's card, a Foxfire Fungus round it, a live duel, and how the arena draws it. Chrome headless shell, no windows.
// Usage: node tests/tree-wall.test.mjs [path/to/index.html] [screenshotDir]   (ONLY=1,3 runs just those sections)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import { levelOne } from './level-one.mjs';
import { many, WANT } from './strokes.mjs';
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
const near = (a, b, e) => Math.abs(a - b) <= e;

const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog', 'well', 'fungus', 'tree'];
const all = v => Object.fromEntries(KS.map(k => [k, v]));
const OWNED = () => ({ v: 9, clr: 1, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false,
  mats: { Na: 20, Cl: 20, Si: 6, O: 12, H: 20, F: 4, C: 20, Ag: 4, Li: 4 }, copies: all(0), cards: all(0), lvl: all(1), own: all(1), bp: all(1), les: all(1) });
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
  const context = await browser.newContext({ viewport, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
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
  await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob: s, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000, claimed: { lab1: 1 } } })); } }, ob);
  await page.goto(pathToFileURL(FILE).href + query);
  await page.waitForFunction(() => window.LF && window.LF.G);
  await sleep(250);
  const cdp = await context.newCDPSession(page);
  return { context, page, cdp, errors };
}
const E = (page, fn, arg) => page.evaluate(fn, arg);
async function tap(t, sel) {
  const r = await E(t.page, s => { const e = document.querySelector(s); if (!e) return null; e.scrollIntoView({ block: 'center', behavior: 'instant' }); const q = e.getBoundingClientRect(); return { x: q.left + q.width / 2, y: q.top + q.height / 2 }; }, sel);
  if (!r) throw new Error('no such element: ' + sel);
  await sleep(60);
  await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: r.x, y: r.y, id: 1 }] }); await sleep(50);
  await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
}
const shot = async (t, n) => { if (SHOTS) await t.page.screenshot({ path: path.join(SHOTS, n + '.png') }); };
async function practice(t) {
  await tap(t, '.nv[data-go="social"]'); await sleep(400); await tap(t, '#socS [data-act="practice"]'); await sleep(400);
  await E(t.page, () => { LF.manual(true); LF.bot(false); LF.G.bot.sk = null; });
}
const HELP = () => {
  const LFG = () => LF.G;
  window.T = {
    K: LF.CARDS.tree,
    fresh(seed = 3) { LF.reset(seed); LF.G.bot.sk = null; LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; for (const s of ['p', 'b']) LF.G[s].slots = LF.G[s].slots.map(() => null); return LF.G; },
    free() { for (const s of ['p', 'b']) { LFG()[s].slots = LFG()[s].slots.map(() => null); } },
    plant(s = 'p', x = 200, fy = 0.72, grown) { const y = s === 'p' ? LF.H * fy : LF.H * (1 - fy); T.free(); LF.cast(s, 'tree', x, y); const w = LF.treeOf(s); if (w && grown) { LF.step(0.1); w.grow = 1; w.max = LF.treeMax(w); w.hp = w.max; w.x1 = x - LF.treeWide(1) / 2; w.x2 = x + LF.treeWide(1) / 2; } return w; },
    water: (x, y, r, own) => LFG().puds.push({ x, y, r, t: 0, own }),
    acid: (x, y, r, secs) => LFG().acids.push({ id: LFG().nid++, own: 'b', x, y, sx: x, sy: y, t: 0, fly: 0, zone: secs, r, landed: true }),
    ev: (...k) => LFG().log.filter(e => k.includes(e.type)),
    sum: w => w && { hp: +w.hp.toFixed(2), max: +w.max.toFixed(2), grow: +w.grow.toFixed(3), w: +(w.x2 - w.x1).toFixed(1), x1: +w.x1.toFixed(1), x2: +w.x2.toFixed(1), eaten: +(w.eaten || 0).toFixed(1), fire: +(w.fire || 0).toFixed(2) }
  };
};
const errsOf = [];

// ---------- 1. the zigzag ----------
if (want(1)) {
  const t = await open(OWNED()); errsOf.push(t.errors);
  const N = 400, got = await E(t.page, S => Object.fromEntries(Object.entries(S).map(([k, L]) => { const o = {}; for (const s of L) { const g = LF.gesture(s, 'p'), r = (g && g.card) || 'none'; o[r] = (o[r] || 0) + 1; } return [k, o]; })), Object.fromEntries(Object.keys(WANT).map(k => [k, many(k, N)])));
  check('a zigzag, however sloppily drawn, is read as a tree', (got.trees.tree || 0) >= N * 0.99, got.trees);
  const taken = Object.entries(got).filter(([k, o]) => k !== 'trees' && o.tree);
  check('and no other card\'s drawing ever is', !taken.length, taken);
  const kept = Object.entries(WANT).filter(([k, v]) => k !== 'trees' && got[k] && (got[k][v] || 0) < N * 0.9 && v);
  check('the other drawings are still read as their own cards', !kept.length, kept.map(([k]) => [k, got[k]]));
  await t.context.close();
}

// ---------- 2. growing ----------
let t = null;
if ([2, 3, 4, 5, 6, 7].some(want)) { t = await open(OWNED()); errsOf.push(t.errors); await practice(t); await E(t.page, HELP); }
if (want(2)) {
  let r = await E(t.page, () => { const G = T.fresh(), K = T.K, a = T.plant(); LF.step(0.05); const s0 = T.sum(a), out = [s0]; for (let i = 0; i < 4; i++) { LF.step(K.grow / 4); out.push(T.sum(LF.treeOf('p'))); } LF.step(0.3);
    const wallHp = LF.CARDS.wall.hp[0]; return { K: { hp: K.hp[0], young: K.young, grow: K.grow, w0: K.w0, w1: K.w1 }, out, end: T.sum(LF.treeOf('p')), wallHp, ev: T.ev('tree', 'grown').map(e => e.type) }; });
  const s = r.out[0], e = r.end;
  check('a sapling is a thin barrier with less health than a Silica Wall', s.hp < r.wallHp && near(s.hp, r.K.hp * r.K.young, 3) && near(s.w, 400 * r.K.w0, 2), { sapling: s, wall: r.wallHp });
  const bar = await E(t.page, () => { T.fresh(); const w = T.plant(), o = [LF.treeLook(w).bar]; for (let i = 0; i < 4; i++) { LF.step(T.K.grow / 4); o.push(LF.treeLook(w).bar); } LF.step(0.3); o.push(LF.treeLook(w).bar); return o.map(v => +v.toFixed(2)); });
  check('its one health bar starts low and fills as it grows: against what it has when mature, not what it has now', bar[0] < 0.3 && bar.every((v, i) => !i || i > 4 || v > bar[i - 1] + 0.1) && bar[5] === 1, bar);
  check('it grows wider and its health goes up, all the way', r.out.every((q, i) => !i || (q.w > r.out[i - 1].w && q.max > r.out[i - 1].max)), r.out.map(q => [q.w, q.max]));
  check('mature after its time: full health, more than a Silica Wall, and its full width', e.grow === 1 && near(e.hp, r.K.hp, 0.5) && e.hp > r.wallHp && near(e.w, 400 * r.K.w1, 2) && r.ev.join() === 'tree,grown', { end: e, ev: r.ev });
  r = await E(t.page, () => { T.fresh(); const a = T.plant('p', 200, 0.72); LF.cast('p', 'wall', 96, a.y); T.free(); LF.step(12); const n = LF.G.p.walls.map(w => ({ el: w.el || 'wall', x1: +w.x1.toFixed(1), x2: +w.x2.toFixed(1) })); return n; });
  const tr = r.find(w => w.el === 'tree'), wa = r.find(w => w.el !== 'tree');
  check('something of yours beside it: it grows the other way, never over it', !!wa && (tr.x1 > wa.x2 || tr.x2 < wa.x1) && tr.x2 - tr.x1 > 100, r);
  r = await E(t.page, () => { T.fresh(); T.plant('p', 36, 0.72); LF.step(T.K.grow + 1); return T.sum(LF.treeOf('p')); });
  check('planted at the edge, it stays in the arena and still gets its width', r.x1 >= 1.9 && near(r.w, 144, 2), r);
  r = await E(t.page, () => { let G = T.fresh(); for (const x of [120, 280, 200]) { T.free(); LF.cast('p', 'tree', x, LF.H * (x === 200 ? 0.85 : 0.72)); } LF.step(T.K.grow + 1);
    const W = G.p.walls, many = { n: W.length, apart: W.every((a, i) => W.every((b, j) => i === j || a.x2 <= b.x1 || b.x2 <= a.x1 || Math.abs(a.y - b.y) > 10)), grown: W.every(w => w.grow === 1), at: W.map(T.sum) };
    T.K.many = false; G = T.fresh(); T.plant(); T.free(); const n = G.p.walls.length; LF.cast('p', 'tree', 120, LF.H * 0.85); const m = G.p.walls.length; T.plant('b'); T.K.many = true; return { many, n, m, b: G.b.walls.length, why: T.ev('reject').map(e => e.msg) }; });
  check('several trees a side at once, each in its own place and growing', r.many.n === 3 && r.many.apart && r.many.grown, r.many);
  check('one tree a side at a time, with that switch off', r.n === 1 && r.m === 1 && r.b === 1 && r.why.includes('one tree'), r);
  r = await E(t.page, () => { const G = T.fresh(), out = {}; const w = T.plant('p', 200, 0.72, true); w.hp = 100; LF.step(2); out.grown = w.hp - 100; T.fresh(); const s = T.plant(); LF.step(1); s.hp -= 20; const m0 = s.max, h0 = s.hp; LF.step(2); out.young = (s.hp - h0) - (s.max - m0); return out; });
  check('only a mature one heals by itself, and it goes on healing', near(r.grown, 4, 0.5) && near(r.young, 0, 0.1), r);
  r = await E(t.page, () => { const K = T.K; return [0, 5, 9].map(i => [K.hp[i], K.regen[i]]); });
  check('a higher level has more health', r[0][0] < r[1][0] && r[1][0] < r[2][0] && r[2][1] >= r[0][1], r);
}

// ---------- 3. water, fire, acid ----------
if (want(3)) {
  let r = await E(t.page, () => { const out = {}; for (const wet of [0, 1]) { T.fresh(); const w = T.plant(); LF.step(0.6); if (wet) T.water(w.x1 + 20, w.y, 22, 'b'); const g = w.grow; LF.step(2); out[wet] = w.grow - g; } return out; });
  check('water touching it makes it grow faster (anyone\'s puddle)', r[1] > r[0] * 2, r);
  r = await E(t.page, () => { const run = wet => { T.fresh(); const w = T.plant(); LF.step(0.6); if (wet) { T.free(); LF.cast('p', 'bear', w.x1 + 30, w.y + 3); } const g = w.grow; LF.step(1.2); return { d: +(w.grow - g).toFixed(4), bears: LF.G.bears.map(b => [Math.round(b.x), Math.round(b.y - w.y)]) }; }; return [run(0), run(1)]; });
  check('a Water Bear beside it feeds it too', r[1].bears.length === 1 && r[1].d > r[0].d * 2, r);
  // the other side's bear feeds it most (the owner, 2026-12-20), and for a while after it was at it
  r = await E(t.page, () => { const K = T.K, run = (own, on = true) => { const was = K.soakOn; K.soakOn = on; T.fresh(); const w = T.plant(); LF.step(0.6); if (own) { T.free(); LF.bear(own, w.x1 + 30, w.y + 3); const b = LF.G.bears[0]; if (b) { b.x = w.x1 + 10; b.y = w.y + (own === 'b' ? -12 : 12); } } const g = w.grow; LF.step(1); const d = w.grow - g; LF.G.bears.length = 0; LF.G.puds.length = 0; LF.step(1); const after = +(w.soak || 0).toFixed(1), wet = w.wet; LF.step(K.soak); K.soakOn = was; return { d: +d.toFixed(4), after, wet, end: w.soak || 0 }; }; return { K: [K.soak, K.soakK, K.wetK], dry: run(null), yours: run('p'), theirs: run('b'), off: run('b', false) }; });
  check('an enemy Water Bear feeds it most, and for a while after; yours only waters it; it can be switched off', r.theirs.d > r.yours.d * 1.4 && r.theirs.after > 0 && r.theirs.wet && r.theirs.end === 0 && r.yours.after === 0 && r.off.after === 0 && r.off.d < r.theirs.d * 0.75, r);
  r = await E(t.page, () => { T.fresh(); const w = T.plant(); LF.step(0.6); T.free(); LF.cast('p', 'bear', 200, w.y + 70); LF.step(0.6); const g = w.grow, t0 = LF.G.t; LF.send('p', 0, -1); let wet = 0; for (let i = 0; i < 120; i++) { LF.step(1 / 30); if (w.wet) wet++; } return { wet: +(wet / 30).toFixed(2), grew: +(w.grow - g).toFixed(3), plain: +((LF.G.t - t0) / T.K.grow).toFixed(3) }; });
  check('one that walks over it waters it as it goes, and so does the trail it leaves', r.wet > 0.8 && r.grew > r.plain * 1.2, r);
  r = await E(t.page, () => { const out = {}; for (const wet of [0, 1]) { T.fresh(); const w = T.plant('p', 200, 0.72, true); w.hp = 100; if (wet) T.water(w.x1 + 40, w.y, 22, 'p'); LF.step(2); out[wet] = w.hp - 100; } return out; });
  check('...and heals a grown one faster', r[1] > r[0] * 1.5, r);
  r = await E(t.page, () => { T.fresh(); const w = T.plant('p', 200, 0.72, true); LF.treeFire('p', 'b'); const a = w.hp; LF.step(2); const b = w.hp; LF.step(T.K.fire); const c = w.hp; LF.step(2); return { a, b, c, d: w.hp, fire: w.fire, ev: T.ev('ignite').length }; });
  check('fire burns it, and while it burns it doesn\'t heal; once it is out it heals again', r.b < r.a - 10 && r.c < r.b && r.d > r.c && r.fire === 0 && r.ev === 1, r);
  r = await E(t.page, () => { T.fresh(); const w = T.plant(); LF.step(1); LF.treeFire('p', 'b'); const g = w.grow; LF.step(1); const same = w.grow === g; LF.step(20); return { same, gone: !LF.treeOf('p'), how: T.ev('treegone').map(e => e.how) }; });
  check('a burning sapling doesn\'t grow', r.same, r);
  r = await E(t.page, () => { const burn = wet => { T.fresh(); const w = T.plant('p', 200, 0.72, true); if (wet) T.water(w.x1 + 40, w.y, 22, 'p'); LF.treeFire('p', 'b'); let s = 0; while (w.fire > 0 && s < 12) { LF.step(0.1); s += 0.1; } return s; }; return [burn(0), burn(1)]; });
  check('water puts it out sooner', r[1] < r[0] * 0.6, r);
  r = await E(t.page, () => { const run = last => { T.fresh(); const w = T.plant('p', 200, 0.72, true); T.free(); LF.ball('b', 200, LF.H * 0.44, 0, 1); const d = LF.G.shots[LF.G.shots.length - 1]; if (last) { d.bnc = 0; d.hp = d.max * 0.03; } for (let i = 0; i < 100 && !T.ev('rebound', 'boom').length; i++) LF.step(0.05); return { fire: w.fire, ev: T.ev('ignite', 'boom', 'rebound').map(e => [e.type, e.by || '']) }; }; return { off: run(false), on: run(true) }; });
  check('a bomb of theirs that bounces off it lights nothing, one that goes off on it sets it alight (the owner, 2026-12-21; tests/fire)', r.off.fire === 0 && r.off.ev[0][0] === 'rebound' && r.on.fire > 0 && r.on.ev.some(e => e[0] === 'ignite' && e[1] === 'ball'), r);
  r = await E(t.page, () => { T.fresh(); const w = T.plant('p', 200, 0.72, true); T.free(); LF.ball('p', 200, w.y + 60, 0, -1); LF.step(0.6); return { own: w.fire }; });
  check('your own doesn\'t', r.own === 0, r);
  r = await E(t.page, () => { T.fresh(); const w = T.plant('p', 200, 0.72, true); T.acid(200, w.y, 30, 5); LF.step(1); return { there: !!LF.treeOf('p'), how: T.ev('treegone').map(e => e.how) }; });
  check('acid melts it, as it does every construct (the owner, 2026-12-22)', !r.there && r.how.join() === 'acid', r);
  await E(t.page, () => { T.K.melts = false; });   // switched off for it in the Balance Lab: acid only takes its health
  r = await E(t.page, () => { T.fresh(); const w = T.plant('p', 200, 0.72, true); T.acid(200, w.y, 30, 5); const a = w.hp; LF.step(3); const b = w.hp; return { a, b, sour: w.sour, there: !!LF.treeOf('p') }; });
  check('acid takes its health faster than it heals, but not all at once', r.b < r.a - 30 && r.there, r);
  r = await E(t.page, () => { T.fresh(); const w = T.plant(); LF.step(0.6); T.acid(200, w.y, 40, 30); LF.step(25); return { there: !!LF.treeOf('p'), how: T.ev('treegone').map(e => e.how) }; });
  check('left in acid it dissolves', !r.there && r.how.join() === 'acid', r);
  await E(t.page, () => { T.K.melts = true; });
  // none is planted in acid (the owner, 2026-12-20)
  r = await E(t.page, () => { const y = LF.H * 0.72, out = {}; for (const own of ['b', 'p']) { T.fresh(); T.acid(200, y, 40, 5); LF.G.acids[0].own = own; const ok = LF.cast('p', 'tree', 200, y); out[own] = { ok, there: !!LF.treeOf('p'), slots: LF.G.p.slots.filter(Boolean).length, why: T.ev('reject').map(e => e.msg).join(), beside: LF.cast('p', 'tree', 320, y) && !!LF.treeOf('p') }; } return out; });
  check('one can\'t be planted in acid, anyone\'s, and the card isn\'t spent: it goes down beside it at once', ['b', 'p'].every(k => !r[k].ok && !r[k].there && r[k].slots === 0 && r[k].why === 'in acid' && r[k].beside), r);
  r = await E(t.page, () => { const y = LF.H * 0.72, half = LF.treeWide(0) / 2; T.fresh(); T.acid(200, y, 40, 5); const edge = LF.cast('p', 'tree', 200 + 40 + half - 4, y), clear = LF.cast('p', 'tree', 200 + 40 + half + 2, y), w = LF.treeOf('p'); LF.step(0.1); const sour = w && w.sour; T.fresh(); T.acid(200, y, 40, 2); LF.step(2.2); const faded = LF.cast('p', 'tree', 200, y); return { edge, clear, sour, faded }; });
  check('not with an end of it in the pool either; just clear of it, or once the acid has faded, it can', !r.edge && r.clear && !r.sour && r.faded, r);
  r = await E(t.page, () => { const out = []; for (let i = 0; i < 24; i++) { T.fresh(i + 1); const y = LF.H * 0.72, x = 110 + i * 8; T.acid(200, y, 40, 9); LF.cast('p', 'wall', x, y + 24); T.free(); if (!LF.cast('p', 'tree', x, y + 48)) continue; LF.step(0.05); out.push(LF.treeOf('p').sour); } return out; });
  check('making room beside something, it never moves into acid', r.length >= 12 && r.every(v => v === false), r);
  r = await E(t.page, () => { const K = T.K, was = K.inAcid; K.inAcid = true; K.melts = false; T.fresh(); T.acid(200, LF.H * 0.72, 40, 5); const ok = LF.cast('p', 'tree', 200, LF.H * 0.72); LF.step(0.1); const sour = LF.treeOf('p') && LF.treeOf('p').sour; K.inAcid = was; K.melts = true; return { was, ok, sour }; });
  check('the Balance Lab can allow it again', r.was === false && r.ok && r.sour, r);
}

// ---------- 4. an Acid Crawler eats it; killed first, it grows back ----------
if (want(4)) {
  const meal = (g) => E(t.page, g => { T.fresh(); const w = T.plant('p', 200, 0.72, g === 1); if (g < 1) LF.step(0.6); T.free(); LF.crawl('b', g === 1 ? 160 : 195, w.y - 90); let n = 0; while (!T.ev('feed').length && n++ < 300) LF.step(1 / 30); const t0 = LF.G.t, c = LF.G.crawlers[0], x0 = c && c.x, xs = []; while (LF.treeOf('p') && n++ < 2000) { LF.step(1 / 30); if (LF.G.crawlers[0]) xs.push(LF.G.crawlers[0].x); } return { fed: T.ev('feed').length, secs: +(LF.G.t - t0).toFixed(2), how: T.ev('treegone').map(e => e.how), walked: [Math.round(Math.min(...xs)), Math.round(Math.max(...xs))], x0, acids: LF.G.acids.length + T.ev('burst').length }; }, g);
  const young = await meal(0), old = await meal(1);
  check('an Acid Crawler climbs a tree and eats it up', young.fed && old.fed && young.how.join() === 'eaten' && old.how.join() === 'eaten', { young, old });
  check('the bigger it is, the longer that takes, and it eats its way from end to end', old.secs > young.secs * 2 && old.walked[1] - old.walked[0] > 100, { young: young.secs, old: old.secs, walked: old.walked });
  let r = await E(t.page, () => { T.fresh(); const w = T.plant('p', 200, 0.72, true); LF.crawl('b', 160, w.y - 90); let n = 0; while (!T.ev('feed').length && n++ < 300) LF.step(1 / 30); LF.step(3); const mid = T.sum(w), bites = (LF.treeBites(w) || []).length, c = LF.G.crawlers[0]; T.free(); LF.shoot('p', c.x, w.y + 70, 0, -1); n = 0; while (LF.G.crawlers.includes(c) && n++ < 200) LF.step(1 / 30); const killed = T.sum(LF.treeOf('p')), at = LF.G.t; const line = []; for (let i = 0; i < 12; i++) { LF.step(1); const q = LF.treeOf('p'); line.push(q && Math.round(q.hp)); } return { mid, bites, killed, line, left: LF.treeOf('p') && (LF.treeBites(LF.treeOf('p')) || []).length, end: T.sum(LF.treeOf('p')), dead: !LF.G.crawlers.includes(c) }; });
  check('eaten halfway, its health and its bites show it', r.mid.hp < 200 && r.mid.eaten > 60 && r.bites > 4, { mid: r.mid, bites: r.bites });
  check('the crawler killed before it is done: the tree lives and grows back, all of it', r.dead && r.killed && r.line.every((h, i) => !i || h >= r.line[i - 1]) && r.end.hp === r.end.max && r.end.eaten === 0 && r.left === 0, r);
  r = await E(t.page, () => { T.fresh(); const w = T.plant(); LF.step(0.7); LF.crawl('b', 195, w.y - 90); let n = 0; while (!T.ev('feed').length && n++ < 300) LF.step(1 / 30); LF.step(0.8); const g = w.grow, hp = w.hp, m = w.max, c = LF.G.crawlers[0]; LF.G.crawlers = LF.G.crawlers.filter(q => q !== c); LF.step(8); return { g, hp, m, then: T.sum(w) }; });
  check('a sapling grows back too, and goes on growing', r.hp < r.m - 10 && r.then.grow > r.g && r.then.eaten === 0 && near(r.then.hp, r.then.max, 0.5), r);
}

// ---------- 5. what meets it ----------
if (want(5)) {
  let r = await E(t.page, () => { T.fresh(); const w = T.plant('p', 200, 0.72, true); LF.shoot('b', 200, w.y - 200, 0, 1); LF.step(2); const hit = [w.hp, LF.G.p.hp, LF.G.p.max]; T.free(); const s = LF.treeOf('p'); s.hp = 3; LF.shoot('b', 200, w.y - 200, 0, 1); LF.step(2); return { hit, gone: !LF.treeOf('p'), falls: LF.felled() }; });
  check('it stops a star; a star breaks it when little is left', r.hit[0] < 240 && r.hit[1] === r.hit[2] && r.gone && r.hit[0] > 100, r);
  r = await E(t.page, () => { T.fresh(); const w = T.plant('b', 200, 0.72, true); LF.battery('p', 160, LF.H * 0.82); T.free(); LF.laser('p', 200, LF.H * 0.82); T.free(); const c = LF.G.lasers[0]; LF.step(1); LF.aim('p', 0, -1); for (let i = 0; i < 400 && c.st !== 'fire'; i++) LF.step(1 / 30); LF.step(1); const q = LF.treeOf('b'); return { st: c && c.st, fire: q ? q.fire : 'gone', ev: T.ev('ignite').map(e => e.by), hp: q && q.hp }; });
  check('a laser\'s beam sets it alight', r.ev.includes('laser'), r);
  r = await E(t.page, () => { const go = own => { T.fresh(); const w = T.plant('p', 180, 0.68); LF.step(4); const x = [(w.x1 + w.x2) / 2, w.y], g = w.grow; T.free(); LF.well(own, 260, LF.H * 0.6); const q = LF.G.wells[0]; q.y = LF.H * 0.6; q.st = 'open'; LF.step(4); const d = Math.hypot((w.x1 + w.x2) / 2 - x[0], w.y - x[1]); return { d: +d.toFixed(1), gap: +(w.y - q.y).toFixed(1), there: LF.treeOf('p') === w, grew: w.grow > g }; }; return { theirs: go('b'), yours: go('p') }; });
  check('the other side\'s Gravity 8 Ball drags it in, roots and all, and it goes on growing', r.theirs.d > 15 && r.theirs.there && r.theirs.grew, r);
  check('...your own leaves it where it is', r.yours.d === 0 && r.yours.there, r);
  r = await E(t.page, () => { T.fresh(); const w = T.plant('p', 200, 0.72, true), K = T.K, life = LF.cardLife ? LF.cardLife('tree') : K.life; LF.step(life - 2); const there = !!LF.treeOf('p'); LF.step(4); return { life, there, gone: !LF.treeOf('p'), how: T.ev('treegone').map(e => e.how) }; });
  check('when its time is up it withers', r.there && r.gone && r.how.join() === 'withered', r);
}

// ---------- 6. the bot ----------
if (want(6)) {
  const r = await E(t.page, () => { const out = []; for (let s = 1; s <= 6; s++) { LF.reset(s); LF.manual(true); LF.bot(true); LF.G.wait = 0; LF.G.phase = 'play'; const B = LF.G.bot; B.sk = null; B.deck = Object.assign({}, B.deck, { tree: true, spear: true }); let at = null, n = 0; while (n++ < 900 && at == null) { LF.step(1 / 30); if (LF.treeOf('b')) at = { t: +LF.G.t.toFixed(1), y: +(LF.treeOf('b').y / LF.H).toFixed(2) }; } out.push(at); } LF.bot(false); return out; });
  check('a bot with the card plants one, in its own half', r.filter(Boolean).length >= 4 && r.filter(Boolean).every(q => q.y < 0.5), r);
  const a = await E(t.page, () => { const out = { tree: 0, fungus: 0, casts: 0, rejects: 0 }; for (let s = 1; s <= 4; s++) { LF.reset(s); LF.manual(true); LF.bot(true); LF.G.wait = 0; LF.G.phase = 'play'; const B = LF.G.bot; B.sk = null; B.deck = Object.assign({}, B.deck, { tree: true, fungus: true, spear: true }); for (const x of [60, 160, 260, 360]) T.acid(x, LF.H * 0.25, 110, 99); for (let n = 0; n < 600; n++) LF.step(1 / 30); out.tree += LF.treeOf('b') ? 1 : 0; out.fungus += LF.G.fungi.length; out.casts += T.ev('botcast').filter(e => e.kind !== 'tree' && e.kind !== 'fungus').length; out.rejects += T.ev('reject').filter(e => e.msg === 'in acid').length; } LF.bot(false); return out; });
  check('its half all acid, it plants nothing and plays on', a.tree === 0 && a.fungus === 0 && a.rejects === 0, a);
}
if (want(7)) {
  // ---------- 7. the Lab ----------
  await E(t.page, () => { LF.showScr('build'); }); await sleep(500);
  const r = await E(t.page, () => { LF.openSheet('tree'); const s = document.querySelector('.dp-hero'); return { hero: !!s.querySelector('.s-tree'), text: document.body.innerText.includes('Tree Wall'), n: LF.CARDS.tree.name, rar: LFBalance.of('tree').rarity, start: LFRarity.of('tree').start }; });
  await sleep(700); await shot(t, 'lab');
  check('its page in the Lab shows it: a Hyper, from level 10', r.hero && r.text && r.n === 'Tree Wall' && r.rar === 'Hyper' && r.start === 10, r);
}
if (t) await t.context.close();

// ---------- 8. the 3D arena ----------
if (want(8)) {
  const a = await open(OWNED(), { query: '?a3' }); errsOf.push(a.errors); await practice(a); await E(a.page, HELP);
  await a.page.waitForFunction(() => window.LFArena3D && LFArena3D.ready && LFArena3D.info().warmed, null, { timeout: 90000 });
  const clip = async (w = 'p') => { const b = await E(a.page, s => { const q = LF.treeOf(s); const r = document.querySelector('canvas').getBoundingClientRect(); return q ? [r.left, r.top, r.width] : null; }, w); return b; };
  let r = await E(a.page, async () => { T.fresh(); const w = T.plant(); LF.step(1); const things = () => LFArena3D.info().things.filter(n => n === 'tree').length; await new Promise(q => setTimeout(q, 300)); const a = things(); LF.step(T.K.grow); await new Promise(q => setTimeout(q, 300)); return { a, b: things(), tris: LFArena3D.treeInfo && LFArena3D.treeInfo() }; });
  check('the arena grows it in 3D', r.a === 1 && r.b === 1 && r.tris.tris > 5000 && r.tris.tris < 30000, r);
  const ages = r.tris.ages;
  check('it has six ages, each with more to it than the last', ages.length === 6 && ages.every((x, i) => !i || x.tris > ages[i - 1].tris), ages);
  check('every age is round: its back stands out nearly as far as its front, and no point of it faces nowhere (those are drawn black)', ages.every(x => x.back > x.front * 0.5 && x.front > 0.05 && x.lost === 0), ages);
  await shot(a, 'grown');
  await E(a.page, () => { LF.treeFire('p', 'b'); LF.step(1.2); }); await sleep(300); await shot(a, 'fire');
  r = await E(a.page, async () => { const w = LF.treeOf('p'); w.hp = 0.5; const n = LF.felled(); LF.step(1); await new Promise(q => setTimeout(q, 200)); const m = LF.felled(), how = T.ev('treegone').map(e => e.how); LF.step(3); await new Promise(q => setTimeout(q, 300)); return { n, m, how, after: LF.felled(), things: LFArena3D.info().things.filter(n => n === 'tree').length }; });
  check('burnt down it goes over a moment, then there is nothing left of it', r.n === 0 && r.m === 1 && r.how.join() === 'burnt' && r.after === 0 && r.things === 0, r);
  check('nothing it draws goes wrong in 3D', !(await E(a.page, () => LFArena3D.info().error)), await E(a.page, () => LFArena3D.info().error));
  await a.context.close();
}

// ---------- 9. a live duel: both phones see the same tree ----------
if (want(9)) {
  const host = await open(OWNED(), { peer: true }); errsOf.push(host.errors);
  await tap(host, '.nv[data-go="social"]'); await sleep(400); await tap(host, '#socS [data-act="duel"]');
  await host.page.waitForFunction(() => LF.net.state === 'link' && !document.getElementById('link').hidden, null, { timeout: 5000 });
  await host.page.fill('#lnName', 'Hosty'); await tap(host, '#lnGo');
  await host.page.waitForFunction(() => LF.link.state === 'waiting', null, { timeout: 5000 });
  const code = await E(host.page, () => LF.link.code);
  const guest = await open(OWNED(), { peer: true, query: '?duel=' + code }); errsOf.push(guest.errors);
  await guest.page.waitForFunction(() => LF.net.state === 'link' && !document.getElementById('link').hidden, null, { timeout: 5000 });
  await guest.page.fill('#lnName', 'Guesty'); await tap(guest, '#lnGo');
  let ok = true;
  try {
    await host.page.waitForFunction(() => LF.net.role === 'host' && LF.G.phase === 'play', null, { timeout: 15000 });
    await guest.page.waitForFunction(() => LF.net.role === 'guest' && LF.G.phase === 'play', null, { timeout: 8000 });
    await Promise.all([host.page, guest.page].map(p => p.waitForFunction(() => !(LF.G.gate > 0), null, { timeout: 12000 })));
  } catch (e) { ok = false; }
  check('two headless phones join a duel', ok);
  if (ok) {
    for (const p of [host, guest]) await E(p.page, HELP);
    await E(host.page, () => { LF.bot(false); });
    const acid = await E(host.page, () => { LF.G.acids.push({ id: LF.G.nid++, own: 'p', x: 200, y: LF.H * 0.22, sx: 200, sy: LF.H * 0.22, t: 0, fly: 0, zone: 1.5, r: 40, landed: true }); return true; });
    const saw = await guest.page.waitForFunction(() => LF.G.acids.some(a => a.landed), null, { timeout: 3000 }).then(() => true, () => false);
    const no = await E(guest.page, () => { T.free(); const n = LF.net.out.length; return { ok: LF.cast('p', 'tree', 200, LF.H * 0.78), sent: LF.net.out.length - n, why: T.ev('reject').map(e => e.msg).pop() }; });
    check('the guest can\'t plant one in acid either: nothing is sent', acid && saw && !no.ok && no.sent === 0 && no.why === 'in acid', no);
    await guest.page.waitForFunction(() => !LF.G.acids.length, null, { timeout: 6000 });
    await E(guest.page, () => { T.free(); LF.cast('p', 'tree', 200, LF.H * 0.78); });
    await sleep(2500);
    const both = async () => [await E(host.page, () => { const w = LF.treeOf('b'); return w && { x1: +(400 - w.x2).toFixed(1), x2: +(400 - w.x1).toFixed(1), y: +((LF.H - w.y) / LF.H).toFixed(3), hp: w.hp, grow: w.grow, fire: w.fire }; }),
      await E(guest.page, () => { const w = LF.treeOf('p'); return w && { x1: +w.x1.toFixed(1), x2: +w.x2.toFixed(1), y: +(w.y / LF.H).toFixed(3), hp: w.hp, grow: w.grow, fire: w.fire }; })];
    let [h, g] = await both();
    const mirror = h && g && near(h.x1, g.x1, 6) && near(h.x2, g.x2, 6), plain = h && g && near(400 - h.x2, g.x1, 6) && near(400 - h.x1, g.x2, 6);
    check('the guest\'s tree stands in the same place on both phones, and grows on both', h && g && (mirror || plain) && near(h.y, g.y, 0.02) && near(h.grow, g.grow, 0.05) && g.grow > 0.05, { h, g });
    await E(host.page, () => { const w = LF.treeOf('b'); w.grow = 0.97; w.max = LF.treeMax(w); w.hp = w.max; }); await sleep(2500); [h, g] = await both();
    check('it is mature on both, as wide and as healthy', h && g && h.grow === 1 && g.grow > 0.99 && near(h.x2 - h.x1, g.x2 - g.x1, 8) && near(h.hp, g.hp, 8), { h, g });
    // a second one: what happens to it happens to that one on the other phone, not to the first
    await E(host.page, () => T.free()); await sleep(300);
    await E(guest.page, () => { T.free(); LF.cast('p', 'tree', 200, LF.H * 0.9); }); await sleep(1200);
    const trees = [await E(host.page, () => LF.G.b.walls.length), await E(guest.page, () => LF.G.p.walls.length)];
    await E(guest.page, () => { window.__first = LF.treeOf('p').id; }); await E(host.page, () => { LF.G.b.walls[1].hp = 0.01; LF.G.b.walls[1].max = 0.01; LF.G.acids.push({ id: LF.G.nid++, own: 'p', x: 200, y: LF.G.b.walls[1].y, sx: 200, sy: LF.G.b.walls[1].y, t: 0, fly: 0, zone: 0.5, r: 12, landed: true }); });
    await sleep(900);
    const left = [await E(host.page, () => LF.G.b.walls.length), await E(guest.page, () => [LF.G.p.walls.length, LF.treeOf('p').id === window.__first, LF.felled()])];
    check('the guest can have two, and when the second goes the first stays, on both phones', trees.join() === '2,2' && left[0] === 1 && left[1][0] === 1 && left[1][1], { trees, left });
    await guest.page.waitForFunction(() => !LF.G.acids.length, null, { timeout: 6000 });
    await E(host.page, () => LF.treeFire('b', 'p')); await sleep(900); [h, g] = await both();
    check('it burns on both', h.fire > 0 && g.fire > 0 && near(h.hp, g.hp, 14), { h, g });
    await E(host.page, () => { LF.treeOf('b').hp = 1; }); await sleep(900);
    const gone = [await E(host.page, () => !LF.treeOf('b')), await E(guest.page, () => !LF.treeOf('p'))];
    check('burnt down, it is gone on both', gone.every(Boolean), gone);
  }
  await host.context.close(); await guest.context.close();
}

// ---------- 10. a Foxfire Fungus round it: held up by it, wearing it down, burnt by its fire ----------
if (want(10)) {
  const a = await open(OWNED()); errsOf.push(a.errors); await practice(a); await E(a.page, HELP);
  const r = await E(a.page, () => {
    const H = LF.H, M = () => LF.myc, o = {};
    const cells = (w, side) => { let n = 0; for (let x = w.x1 + 5; x <= w.x2 - 5; x += 4) if (LFMyc.at(M(), x, w.y) === side) n++; return n; };
    const round = (w, side) => { let n = 0; for (let x = w.x1; x <= w.x2; x += 4) for (const d of [-13, 13]) if (LFMyc.at(M(), x, w.y + d) === side) n++; return n; };
    // theirs, right by a sapling: it wears it down, but the sapling still grows
    T.fresh(); LF.CARDS.fungus.lifeOn = LF.CARDS.tree.lifeOn = false;
    let w = T.plant('p', 200, 0.7); T.free(); LF.fungus('b', 200, H * 0.45); LF.step(40);
    o.under = cells(w, 2); o.round = round(w, 2); o.young = T.sum(w); o.rot = T.ev('hit').filter(e => e.by === 'fungus').length;
    // it takes the health of one that can't heal; with none left, it withers where it stands, and feeds the fungus
    w.hp = 1; const keep = T.K.regen; T.K.regen = keep.map(() => 0); LF.step(2); o.gone = !LF.treeOf('p'); o.how = T.ev('treegone').map(e => e.how); o.rotted = T.ev('rotted').map(e => e.kind); o.fed = T.ev('feed').length; T.K.regen = keep;
    // burning, it clears the floor round it
    T.fresh(); w = T.plant('p', 200, 0.7); T.free(); LF.fungus('b', 200, H * 0.45); LF.step(40); const n0 = round(w, 2), hp0 = w.hp; LF.treeFire('p', 'b'); LF.step(1); o.fire = [n0, round(w, 2), T.ev('mycburn').length, w.fire > 0];
    LF.CARDS.fungus.lifeOn = LF.CARDS.tree.lifeOn = true;
    return o;
  });
  check('mycelium creeps round a tree, never under it', r.under === 0 && r.round > 10, r);
  check('theirs wears it down, but a tree left to grow still grows up', r.young.grow === 1 && r.young.hp > 200, r.young);
  check('worn down to nothing, it dies where it stands, and feeds the fungus', r.gone && r.how.join() === 'withered' && r.rotted.join() === 'tree' && r.fed === 1, r);
  check('a burning tree burns the mycelium round it', r.fire[0] > 10 && r.fire[1] < r.fire[0] / 4 && r.fire[2] > 0 && r.fire[3], r.fire);
  await a.context.close();
}

check('no page errors', errsOf.every(e => !e.length), errsOf.flat().slice(0, 5));
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
