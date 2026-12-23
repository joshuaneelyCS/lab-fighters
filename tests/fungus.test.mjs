// Headless checks for the Foxfire Fungus: the spiral sets a small mushroom down, and left alone its mycelium spreads over the arena. Infestation: what the other
// side has standing in it wears down, a little at a time. Entanglement: what of theirs moves through it goes slower, and once it is round their platform their
// cooldowns do too. Parasitism: what is destroyed in it feeds it. A salt star cuts a line through it, and a piece cut off goes on as one of its own. Water
// speeds it up, acid, fire and a bomb's blast clear it, the other side's crawlers eat it, walls hold it up and leave a bare spot. Then by hand (real
// touches), the bot, the 3D arena, a match taken up again and a live duel. The ground itself: tests/mycelium.test.mjs.
// Chrome headless shell, no windows.
// Usage: node tests/fungus.test.mjs [path/to/index.html] [screenshotDir]   (ONLY=2,3 runs just those sections; PLAYWRIGHT_CORE=… points at playwright-core)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import { levelOne, newMushrooms } from './level-one.mjs';
import '../js/balance.js';
const FRESH = globalThis.LFBalance.defaults().cards.fungus;
import { many as drawn } from './strokes.mjs';
import path from 'path';
import os from 'os';
import { noClocks } from './no-clocks.mjs';
import fs from 'fs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || '/Users/joshuaneely/Desktop/umigo-2.0/node_modules/playwright-core');
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.resolve(process.argv[2] || new URL('../index.html', import.meta.url).pathname);
const SHOTS = process.argv[3] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0, fail = 0;
const ONLY = (process.env.ONLY || '').split(',').filter(Boolean).map(Number), want = n => !ONLY.length || ONLY.includes(n);
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const sleep = ms => new Promise(r => setTimeout(r, ms));

const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog', 'well', 'fungus'];
const all = v => Object.fromEntries(KS.map(k => [k, v]));
const OWNED = () => ({ v: 9, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, clr: 1,
  mats: { Na: 20, Cl: 20, Si: 6, O: 12, H: 20, F: 4, C: 10, Ag: 4, Li: 2 }, lvl: all(1), own: all(1), bp: all(1) });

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
  await context.addInitScript(levelOne); await context.addInitScript(newMushrooms);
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
  if (ob !== undefined) await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob: s, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 5, coins: 5000 } })); } }, ob);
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
async function stroke(t, pts, ms = 300, end = true) {   // a finger along screen points
  await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: tp(pts[0].x, pts[0].y) });
  for (let i = 1; i < pts.length; i++) { await sleep(ms / pts.length); await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: tp(pts[i].x, pts[i].y) }); }
  if (end) await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
}
const shot = async (t, name) => { if (SHOTS) await t.page.screenshot({ path: path.join(SHOTS, name + '.png') }); };
const line = (a, b, n = 10) => Array.from({ length: n + 1 }, (_, i) => ({ x: a.x + (b.x - a.x) * i / n, y: a.y + (b.y - a.y) * i / n }));
const spiralPts = (cx, cy, R, turns = 2, n = 44) => Array.from({ length: n + 1 }, (_, i) => { const k = i / n, a = k * turns * 6.2832, r = R * (0.08 + 0.92 * k); return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r }; });
const arena = async (ob, query = '') => {
  const t = await open(ob, { query });
  await tap(t, '.nv[data-go="social"]'); await sleep(400); await tap(t, '#socS [data-act="practice"]'); await sleep(200);   // practice battles start from the Social tab
  await E(t.page, () => { LF.manual(true); LF.bot(false); });
  return t;
};
const fresh = (t, s = 3) => E(t.page, s => { LF.reset(s); LF.G.bot.sk = null; LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; window.free = side => { LF.G[side].slots = LF.G[side].slots.map(() => null); }; }, s);


// ---------- 1. the spiral: read as a Foxfire Fungus, nothing else changed ----------
if (want(1)) {
  const t = await open(OWNED());
  const of = list => E(t.page, list => { const n = {}; for (const p of list) { const k = LF.gesture(p, 'p').card || 'none'; n[k] = (n[k] || 0) + 1; } return n; }, list);
  const one = await E(t.page, ([a, b]) => [LF.gesture(a, 'p'), LF.gesture(b, 'p')], [spiralPts(200, 600, 44), spiralPts(200, 600, 44).reverse()]);
  check('a spiral reads as the Foxfire Fungus, set at its middle, drawn outward or in', one.every(g => g.card === 'fungus' && Math.abs(g.x - 200) < 14 && Math.abs(g.y - 600) < 14), one);
  const r = {}; for (const [shape, card] of [['spiral', 'fungus'], ['eight', 'well'], ['cee', 'frog'], ['you', 'hand'], ['oh', 'ball'], ['hat', 'spear']]) r[shape] = [card, await of(drawn(shape, 400))];
  check('400 spirals by hand: 19 in 20 or more are the fungus', (r.spiral[1].fungus || 0) >= 380, r.spiral[1]);
  check('...and of 400 each of 8s, Cs, Us, circles and ^s hardly any is, and they are still what they were', ['eight', 'cee', 'you', 'oh', 'hat'].every(k => (r[k][1].fungus || 0) <= 2 && (r[k][1][r[k][0]] || 0) >= 340), r);
  const bot = await E(t.page, () => { const n = {}; for (let i = 0; i < 100; i++) { const k = LF.gesture(LF.parts.place(LF.botSpiral(52 + i % 4 * 5), 200, 180)[0].pts, 'b').card || 'none'; n[k] = (n[k] || 0) + 1; } return n; });
  check('the bot\'s own spiral always reads as one for it', bot.fungus === 100, bot);
  check('no errors (gestures)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 2. it grows, wears things down, holds them up, feeds ----------
if (want(2)) {
  const t = await arena(OWNED());
  const run = async (f, a) => { await fresh(t); return E(t.page, f, a); };
  const g = await run(() => { const H = LF.H; LF.fungus('p', 200, H * 0.53); const out = []; const at = [2, 8, 16, 30, 45]; let t = 0; for (const s of at) { LF.step(s - t); t = s; out.push([s, +(LF.myc.n[1] / LFMyc.N).toFixed(3), Math.round(LF.G.fungi[0].hp)]); } return out; });
  check('set down it is small; left alone it spreads, and after 30 seconds it has more than half the floor', g[0][1] < 0.03 && g[1][1] > g[0][1] * 2 && g[3][1] > 0.5 && g[4][1] >= g[3][1], g);
  const over = await run(() => { const H = LF.H, out = {}; LF.CARDS.fungus.lifeOn = true; for (const [own, y] of [['p', 0.53], ['p', 0.75], ['p', 0.92], ['b', 0.1]]) { LF.reset(3); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; LF.fungus(own, 200, H * y); const me = own === 'p' ? 1 : 2; let t = 0, at = null; while (t < 74 && at == null) { LF.step(1); t++; for (let j = 0; j < 3 && at == null; j++) for (let x = 0; x < 50; x++) if (LF.myc.own[(me === 1 ? j : 99 - j) * 50 + x] === me) { at = t; break; } } out[own + y] = at; } LF.CARDS.fungus.lifeOn = false; return out; });
  check('wherever it is set down, even right by your own line, left alone it gets all the way across to their end before its time is up', Object.values(over).every(t => t && t < 68) && over['p0.53'] < 40, over);
  check('...its health growing with it', g[3][2] > g[0][2] * 1.8, g.map(q => q[2]));
  const rot = await run(() => { const H = LF.H; LF.fungus('p', 200, H * 0.6); LF.castWall('b', 'wall', 200, H * 0.42); LF.step(1); const w = LF.G.b.walls[0], full = w.hp, o = []; let from = null, t = 1; while (t < 100 && LF.G.b.walls.length) { LF.step(1); t++; if (from == null && w.hp < full) from = t; if (from && t === from + 10) o.push(+(full - w.hp).toFixed(1)); } return { full, from, ten: o[0], gone: t - from, fed: LF.G.log.filter(e => e.type === 'feed').map(e => e.what), rotted: LF.G.log.filter(e => e.type === 'rotted').map(e => e.kind) }; });
  check('infestation: their wall wears away in it, little by little (about 1.7 a second at level 1), not as acid would', rot.ten > 12 && rot.ten < 22 && rot.gone > 45, rot);
  check('...and worn to nothing it crumbles, and feeds it', rot.rotted.join() === 'wall' && rot.fed.join() === 'wall', rot);
  const own = await run(() => { const H = LF.H; LF.fungus('p', 200, H * 0.6); LF.battery('p', 130, H * 0.6); LF.mirror('p', 260, H * 0.68); LF.step(1); const a = [LF.G.cells[0].hp, LF.G.mirrors[0].hp]; LF.step(14); return { a, b: [LF.G.cells[0].hp, LF.G.mirrors[0].hp], in: LFMyc.at(LF.myc, 130, H * 0.6 + 12) }; });
  check('your own things stand in it unharmed', own.a.join() === own.b.join() && own.in === 1, own);
  const each = await run(() => {
    const H = LF.H, out = {}; LF.fungus('p', 200, H * 0.53); LF.step(24);
    const go = (k, f) => { free('b'); const was = new Set(LF.things().map(q => q[1].id)); f(); const o = LF.things().find(q => !was.has(q[1].id)); LF.step(0.6); const h = o[1].hp; LF.step(2); out[k] = +(h - o[1].hp).toFixed(1); };
    go('star', () => LF.cast('b', 'spear', 150, H * 0.43)); go('bomb', () => LF.cast('b', 'ball', 120, H * 0.35)); go('crawler', () => LF.cast('b', 'crawler', 180, H * 0.35)); go('bear', () => LF.bear('b', 240, H * 0.35)); go('frog', () => LF.frog('b', 300, H * 0.35)); go('battery', () => LF.battery('b', 340, H * 0.42)); go('hand', () => LF.hand('b', 60, H * 0.45)); go('cannon', () => LF.laser('b', 120, H * 0.45)); go('mirror', () => LF.mirror('b', 200, H * 0.45)); go('8 ball', () => LF.well('b', 300, H * 0.28));
    return out;
  });
  check('everything of theirs loses a little in it, all alike; only the Acid Crawler, who eats it, none', each.crawler === 0 && Object.entries(each).every(([k, v]) => k === 'crawler' || v > 2.4 && v < 4.4), each);
  const slow = await run(() => { const H = LF.H, o = []; for (const f of [0, 1]) { LF.reset(3); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; if (f) { LF.CARDS.fungus.hubsOn = false; LF.fungus('p', 200, H * 0.53); LF.step(24); } free('b'); LF.crawl('b', 120, H * 0.25); LF.step(2.5); const c = LF.G.crawlers[0], y0 = c.y; LF.step(1.5); const dy = c.y - y0; free('b'); LF.shoot('b', 300, H * 0.28, 0, 1); LF.step(0.05); const s = LF.G.shots[0], ya = s.y; LF.step(0.3); o.push([+dy.toFixed(1), +(s.y - ya).toFixed(1)]); } LF.CARDS.fungus.hubsOn = true; return o; });
  check('entanglement: a crawler of theirs walks slower in it, and a star flies slower', slow[1][0] < slow[0][0] * 0.8 && slow[1][0] > slow[0][0] * 0.55 && slow[1][1] < slow[0][1] * 0.9 && slow[1][1] > slow[0][1] * 0.7, { bare: slow[0], mycelium: slow[1] });
  const tang = await run(() => { const H = LF.H; LF.fungus('p', 200, H * 0.53); let at = null; for (let t = 1; t <= 50 && at == null; t++) { LF.step(1); if (LF.G.b.tangle) at = t; } LF.step(4); const me = LF.G.p.tangle; LF.cast('b', 'spear', 200, H * 0.3); const s = LF.G.b.slots.find(Boolean), t0 = s.t; LF.step(1); return { at, me: !!me, ran: +(t0 - s.t).toFixed(2), say: LF.G.log.filter(e => e.type === 'tangle').map(e => e.own) }; });
  check('...left alone it gets round their platform: their cooldowns run at three quarters, yours as ever', tang.at > 25 && tang.at <= 45 && !tang.me && tang.ran > 0.7 && tang.ran < 0.8 && tang.say.join() === 'b', tang);
  const feed = await run(() => { const H = LF.H, go = f => { LF.reset(3); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; LF.fungus('p', 200, H * 0.53); LF.step(14); free('b'); if (f) { LF.battery('b', 200, H * 0.45); LF.step(0.5); LF.G.cells[0].hp = 1; } else LF.step(0.5); LF.step(6); return LF.myc.n[1]; }; return { alone: go(0), fed: go(1) }; });
  check('parasitism: something of theirs destroyed in it, and it spreads much faster for a while', feed.fed > feed.alone * 1.2, feed);
  const old = await run(() => { const K = LF.CARDS.fungus, H = LF.H; K.lifeOn = true; LF.fungus('p', 200, H * 0.53); LF.step(74); const n = LF.myc.n[1], tl = LF.G.fungi[0].tl; LF.step(2); const mid = LF.myc.n[1]; LF.step(3.5); K.lifeOn = false; return { tl, n, mid, after: LF.myc.n[1], left: LF.G.fungi.length }; });
  check('its time up (75 seconds), it shrivels and the mycelium dies after it', old.n > 2000 && old.mid < old.n && old.after === 0 && old.left === 0, old);
  const dies = await run(() => { const H = LF.H; LF.fungus('p', 200, H * 0.6); LF.step(20); const m = LF.G.fungi[0], g = LF.myc, o = [], ring = () => { let a = 1e9, b = 0; for (let i = 0; i < LFMyc.N; i++) if (g.own[i] === 1) { const d = Math.hypot(LFMyc.X(g, i) - m.x, LFMyc.Y(g, i) - m.y); a = Math.min(a, d); b = Math.max(b, d); } return g.n[1] ? [Math.round(a), Math.round(b)] : null; }; o.push(ring()); m.hp = 1; free('b'); LF.shoot('b', 200, m.y - 60, 0, 1); for (let i = 0; i < 60 && LF.G.fungi.length; i++) LF.step(1 / 30); for (let i = 0; i < 4; i++) { LF.step(0.5); o.push(ring()); } LF.step(1); return { o, left: g.n[1] }; });
  check('the mushroom broken, its mycelium dies from where it stood outward, its tips last of all', dies.left === 0 && dies.o[0][0] < 12 && [1, 2, 3].every(i => dies.o[i] && dies.o[i + 1] && dies.o[i + 1][0] > dies.o[i][0] + 15) && dies.o[4][1] > dies.o[0][1] - 12, dies);
  check('no errors (rules)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 3. cut in two, and what kills it ----------
if (want(3)) {
  const t = await arena(OWNED());
  const run = async (f, a) => { await fresh(t); return E(t.page, f, a); };
  const cut = await run(() => {
    const H = LF.H; LF.fungus('p', 200, H * 0.6); LF.step(13); const n0 = LF.myc.n[1]; free('b'); LF.shoot('b', 40, H * 0.47, 1, 0); LF.step(3);
    const two = LF.G.fungi.map(m => ({ id: m.id, y: +(m.y / H).toFixed(2), cells: m.cells, hive: !!m.hive })), n1 = LF.myc.n[1]; LF.step(8);
    const later = LF.G.fungi.map(m => m.cells), seam = [120, 200, 280].map(x => LFMyc.at(LF.myc, x, H * 0.47)); free('b'); const a = LF.G.fungi[0]; LF.mycBurn(a.x, a.y, 14, 999, 'b'); LF.step(3.5);
    return { n0, n1, two, later, seam, alone: LF.G.fungi.map(m => [m.hive, m.cells]) };
  });
  check('a star of theirs cuts a line through the mycelium (and only that: the mushroom is not touched)', cut.two.length === 2 && cut.two[0].id !== cut.two[1].id, cut);
  check('...the piece cut off has a mushroom of its own, and both go on growing', cut.two[1].hive && cut.later[0] > cut.two[0].cells && cut.later[1] > cut.two[1].cells, cut);
  check('...two minds: the first one killed, the second lives on', cut.alone.length === 1 && cut.alone[0][0] === true && cut.alone[0][1] > 100, cut.alone);
  const full = await run(() => {   // it has got all the way to their end: their star starts in the middle of it
    const H = LF.H; LF.CARDS.fungus.lifeOn = false; LF.fungus('p', 200, H * 0.6); LF.step(44); const c0 = LF.myc.n[1], behind = LFMyc.at(LF.myc, 300, H * 0.06); free('b'); LF.shoot('b', 300, H * 0.3, 0, 1); LF.step(4);
    return { c0, behind, cols: new Set(LF.G.fungi.map(LF.colOf)).size, right: LF.G.fungi.some(m => m.x > 300 && LF.colOf(m) !== LF.colOf(LF.G.fungi[0])), minds: LF.G.fungi.map(m => [Math.round(m.x), m.cells, !!m.hive, LF.colOf(m)]), line: [0.1, 0.25, 0.5, 0.75].map(k => LFMyc.at(LF.myc, 300, H * k)) };
  });
  check('grown over their side too, a star thrown from in the middle of it still parts it in two, behind it as well', full.behind === 1 && full.cols === 2 && full.right && full.line.join() === '0,0,0,0', full);
  const mine = await run(() => { const H = LF.H; LF.fungus('p', 200, H * 0.6); LF.step(14); free('p'); LF.shoot('p', 120, H * 0.78, 0, -1); LF.step(0.7); return { minds: LF.G.fungi.length, cut: LF.G.log.filter(e => e.type === 'slice').length }; });
  check('your own star does not cut it', mine.minds === 1 && mine.cut === 0, mine);
  const hit = await run(() => { const H = LF.H; LF.fungus('p', 200, H * 0.6); LF.step(6); free('b'); const m = LF.G.fungi[0], h0 = m.hp; LF.shoot('b', 200, H * 0.35, 0, 1); LF.step(2.5); return { h0: +h0.toFixed(1), gone: m.st === 'gone', you: LF.G.p.hp, left: LF.G.fungi.length }; });
  check('a star into a young mushroom kills it', hit.gone && hit.left === 0, hit);
  const wet = await run(() => { const H = LF.H, go = own => { LF.reset(3); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; LF.fungus('p', 200, H * 0.6); LF.step(8); if (own) { free(own); LF.bear(own, 200, H * (own === 'b' ? 0.3 : 0.8)); LF.send(own, 0, own === 'b' ? 1 : -1); } LF.step(8); return LF.myc.n[1]; }; return { dry: go(null), theirs: go('b'), yours: go('p') }; });
  check('water speeds it up, whoever\'s water bear it is', wet.theirs > wet.dry * 1.2 && wet.yours > wet.dry * 1.2, wet);
  // the other side's bear feeds it (the owner, 2026-12-20): only theirs, for a while after it was in it, and it can be switched off
  const soak = await run(() => { const H = LF.H, K = LF.CARDS.fungus, go = (own, on = true) => { LF.reset(3); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; const was = K.soakOn; K.soakOn = on; LF.fungus('p', 200, H * 0.6); LF.step(8); const m = LF.G.fungi[0], n0 = LF.myc.n[1]; LF.G.bears.length = 0; LF.G.puds.length = 0; free(own); LF.bear(own, 200, H * 0.6); const b = LF.G.bears[0]; LF.step(0.2); if (b) { b.x = m.x; b.y = m.y; b.z = 0; } LF.step(0.3); const s = m.soak; LF.G.bears.length = 0; LF.G.puds.length = 0; LF.step(2); const left = m.soak; LF.step(K.soak); K.soakOn = was; return { s: +(s || 0).toFixed(1), left: +(left || 0).toFixed(1), end: m.soak || 0, grew: LF.myc.n[1] - n0, log: LF.G.log.filter(e => e.type === 'soak').length }; }; return { K: [K.soak, K.soakK], theirs: go('b'), yours: go('p'), off: go('b', false) }; });
  check('an enemy water bear in it feeds it for a while after, yours does not, and it can be switched off', soak.theirs.s > soak.K[0] - 0.5 && soak.theirs.left > 0 && soak.theirs.left < soak.theirs.s && soak.theirs.end === 0 && soak.theirs.log === 1 && soak.yours.s === 0 && soak.off.s === 0 && soak.theirs.grew > soak.yours.grew * 1.15, soak);
  const acid = await run(() => { const H = LF.H; LF.fungus('p', 200, H * 0.6); LF.step(11); const n0 = LF.myc.n[1], m = LF.G.fungi[0]; LF.G.acids.push({ id: LF.G.nid++, own: 'b', sx: 200, sy: H * 0.6, x: 200, y: H * 0.6, t: 1, r: 40, zone: 3, fly: 0.3, landed: true }); LF.step(0.3); const n1 = LF.myc.n[1]; LF.step(1.5); return { n0, n1, under: LFMyc.at(LF.myc, 200, H * 0.6 + 30), gone: m.st === 'gone', how: LF.G.log.filter(e => e.type === 'fungusgone').map(e => e.how) }; });
  check('acid: the mycelium under it is gone at once, and the mushroom in it soon', acid.n1 < acid.n0 - 20 && acid.under === 0 && acid.gone && acid.how.join() === 'burnt', acid);
  const sour = await run(() => { const y = LF.H * 0.6, pool = own => LF.G.acids.push({ id: LF.G.nid++, own, sx: 200, sy: y, x: 200, y, t: 1, r: 40, zone: 3, fly: 0.3, landed: true }), n = () => LF.G.fungi.length, out = {};
    pool('b'); out.theirs = [LF.fungus('p', 200, y), n()]; LF.G.acids[0].own = 'p'; out.yours = [LF.fungus('p', 230, y), n()]; out.slots = LF.G.p.slots.filter(Boolean).length; out.why = LF.G.log.filter(e => e.type === 'reject').map(e => e.msg);
    out.beside = [LF.fungus('p', 290, y), n()]; const m = LF.G.fungi[0], h = m && m.hp; LF.step(0.5); out.hurt = m && m.hp < h; LF.step(3); free('p');
    LF.CARDS.fungus.inAcid = true; pool('b'); out.lab = [LF.fungus('p', 200, y), n()]; LF.CARDS.fungus.inAcid = false; return out; });
  check('it can\'t be planted in acid, anyone\'s, and the card isn\'t spent: beside it, it goes down at once', !sour.theirs[0] && !sour.yours[0] && sour.yours[1] === 0 && sour.slots === 0 && sour.why.join() === 'in acid,in acid' && sour.beside[0] && sour.beside[1] === 1 && !sour.hurt, sour);
  check('the Balance Lab can allow it again', sour.lab[0] && sour.lab[1] === 2, sour.lab);
  const fire = await run(() => { const H = LF.H; LF.fungus('p', 200, H * 0.6); LF.step(14); const n = LF.mycBurn(200, H * 0.6, 60, 500, 'b'); LF.step(3.5); return { n, left: LF.G.fungi.length, after: LF.myc.n[1] }; });
  check('fire (mycBurn, ready for a fire card): burns the mycelium it reaches and the mushroom, and the rest withers', fire.n > 100 && fire.left === 0 && fire.after === 0, fire);
  const boom = await run(() => { const H = LF.H; LF.fungus('p', 200, H * 0.62); LF.step(18); free('p'); LF.cast('p', 'crawler', 120, H * 0.68); LF.step(1); free('b'); const n0 = LF.myc.n[1]; LF.ball('b', 120, H * 0.4, 0, 1); let burnt = 0; for (let i = 0; i < 40 && !burnt; i++) { LF.step(0.1); burnt = LF.G.log.filter(e => e.type === 'mycfire').length; } LF.CARDS.fungus.raceR = 2000; let s = 0; for (; s < 25 && LF.G.mfires.length; s += 0.1) LF.step(0.1); return { burnt, n0, n1: LF.myc.n[1], s: +s.toFixed(1), log: LF.G.log.filter(e => e.type === 'mycfire') }; });
  check('a bomb going off in it sets it on fire, which creeps through it in a few seconds (the rest: tests/fire)', boom.burnt >= 1 && boom.log[0].n >= 5 && boom.n1 < boom.n0 * 0.1 && boom.s > 2, boom);
  const eat = await run(() => { const H = LF.H; LF.fungus('p', 200, H * 0.62); LF.step(10); free('b'); LF.crawl('b', 200, H * 0.3); const st = new Set(); let top = 0; for (let i = 0; i < 130; i++) { LF.step(0.1); const c = LF.G.crawlers[0]; if (c) { st.add(c.st); top = Math.max(top, c.charge); } } return { st: [...st], top: +top.toFixed(2), left: LF.G.fungi.length, how: LF.G.log.filter(e => e.type === 'fungusgone').map(e => e.how), mow: LF.G.log.filter(e => e.type === 'mow').length, you: LF.G.p.hp }; });
  check('an Acid Crawler of theirs eats its way through the mycelium and eats the mushroom, filling up with acid', eat.mow === 1 && eat.st.includes('graze') && eat.how.join() === 'eaten' && eat.top > 0.4 && eat.left === 0, eat);
  const hunt = await run(() => { const H = LF.H, o = []; for (const x of [90, 150, 265, 330]) { LF.reset(3); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; LF.G.gate = 0; LF.fungus('p', 200, H * 0.62); LF.step(16); free('b'); LF.crawl('b', x, H * 0.3); const n0 = LF.G.log.length; let c = LF.G.crawlers[0], end = null; for (let i = 0; i < 160 && LF.G.crawlers.includes(c); i++) { LF.step(0.1); end = [Math.round(c.x), +c.uy.toFixed(2)]; } o.push({ x, how: LF.G.log.slice(n0).filter(e => e.type === 'fungusgone').map(e => e.how).join(), hit: LF.G.p.hp < LF.G.p.max, end }); } return o; });
  check('walking in to the side of it, the crawler turns for the mushroom and eats it all the same, then walks on to your end', hunt.every(q => q.how === 'eaten' && q.hit && q.end[1] > 0.6), hunt);
  const spare = await run(() => { const H = LF.H; LF.fungus('p', 200, H * 0.6); LF.step(16); free('p'); LF.crawl('p', 150, H * 0.9); const n0 = LF.myc.n[1], c = LF.G.crawlers[0]; LF.step(6); return { x: c.x, grew: LF.myc.n[1] > n0, left: LF.G.fungi.length }; });
  check('your own crawler leaves your fungus alone and walks straight on', spare.x === 150 && spare.grew && spare.left === 1, spare);
  const wall = await run(() => { const H = LF.H; LF.castWall('b', 'wall', 200, H * 0.46); LF.step(1); LF.fungus('p', 200, H * 0.56); LF.step(12.5); const w = LF.G.b.walls[0], y = w.y, xs = [w.x1 + 12, (w.x1 + w.x2) / 2, w.x2 - 12], at = dy => xs.map(x => LFMyc.at(LF.myc, x, y + dy)); const a = { under: at(0), front: at(24), behind: at(-26) }; LF.step(16); const b = { under: at(0), behind: at(-26) }; LF.G.b.walls[0].hp = 0.01; LF.step(3); const c = { walls: LF.G.b.walls.length, under: at(0), beside: LFMyc.at(LF.myc, w.x1 - 24, y) }; LF.step(40); return { a, b, c, late: at(0) }; });
  check('a Silica Wall stops it: it fills up in front and nothing gets under or behind yet', wall.a.under.join() === '0,0,0' && wall.a.front.filter(Boolean).length >= 2 && wall.a.behind.filter(Boolean).length <= 1, wall);
  check('...in time it comes round the ends', wall.b.behind.filter(Boolean).length >= 2 && wall.b.under.join() === '0,0,0', wall.b);
  check('...and when the wall dies, the spot it stood on is left empty, with mycelium all round it', wall.c.walls === 0 && wall.c.under.join() === '0,0,0' && wall.c.beside === 1, wall.c);
  check('...and is only taken back much later', wall.late.filter(Boolean).length >= 2, wall.late);
  const up = await run(() => { const H = LF.H; LF.fungus('p', 200, H * 0.6); LF.step(14); free('p'); LF.castWall('p', 'wall', 200, H * 0.7); LF.step(2.6); const w = LF.G.p.walls[0], y = w.y, u = LFMyc.at(LF.myc, 200, y); LF.G.p.walls[0].hp = 0.01; LF.G.p.walls = []; LF.step(3); return { u, after: LFMyc.at(LF.myc, 200, y), round: LFMyc.at(LF.myc, 200, y - 24) }; });
  check('...the same for a wall that comes up in mycelium (its own side\'s too)', up.u === 0 && up.after === 0 && up.round === 1, up);
  const frog = await run(() => { const H = LF.H; LF.fungus('p', 200, H * 0.6); LF.step(8); free('b'); LF.frog('b', 200, H * 0.35); LF.step(0.6); LF.lick('b', 0, 1); LF.step(2); return { left: LF.G.fungi.length, how: LF.G.log.filter(e => e.type === 'fungusgone').map(e => e.how), gut: LF.G.frogs[0] && LF.G.frogs[0].gut }; });
  check('a Croaker pulls the mushroom up and eats it', frog.left === 0 && frog.how.join() === 'eaten' && frog.gut < 100, frog);
  const beam = await run(() => { const H = LF.H; LF.fungus('p', 200, H * 0.6); LF.step(5); LF.battery('b', 260, H * 0.2); LF.laser('b', 200, H * 0.22); LF.aim('b', 0, 1); LF.step(9); return { left: LF.G.fungi.length, how: LF.G.log.filter(e => e.type === 'fungusgone').map(e => e.how) }; });
  check('a laser burns the mushroom', beam.left === 0 && beam.how.join() === 'burnt', beam);
  const two = await run(() => { const H = LF.H; LF.fungus('p', 200, H * 0.6); LF.fungus('b', 200, H * 0.4); LF.step(30); return { n: LF.myc.n.slice(1), hp: LF.G.fungi.map(m => +(m.hp / m.max).toFixed(2)) }; });
  check('two fungi, one each: they share the floor out, neither harming the other', Math.min(...two.n) > 900 && two.hp.join() === '1,1', two);
  check('no errors (cut and killed)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 4. by hand, and the bot ----------
if (want(4)) {
  const t = await arena(OWNED());
  await fresh(t); await E(t.page, () => LF.manual(false));
  const c = await E(t.page, () => LF.toScreen(150, LF.H * 0.72));
  await stroke(t, spiralPts(c.x, c.y, 38, 2.1, 30), 420); await sleep(700);
  const h = await E(t.page, () => ({ f: LF.G.fungi.map(m => [m.own, Math.round(m.x), +(m.y / LF.H).toFixed(2)]), slots: LF.G.p.slots.filter(Boolean).map(s => s.card) }));
  check('a spiral drawn with a finger sets one down there, and its card cools', h.f.length === 1 && h.f[0][0] === 'p' && Math.abs(h.f[0][1] - 150) < 16 && Math.abs(h.f[0][2] - 0.72) < 0.04 && h.slots.join() === 'fungus', h);
  const bot = await E(t.page, () => { const out = []; for (let s = 1; s <= 6; s++) { LF.reset(40 + s); LF.manual(true); LF.G.wait = 0; LF.G.phase = 'play'; LF.bot(true); LF.G.bot.sk = null; LF.G.bot.deck = { crawler: false, hand: false, ball: false, laser: false, mirror: false, bear: false, battery: false, frog: false, wall: false, fungus: true }; for (let i = 0; i < 400; i++) { LF.step(0.1); if (LF.G.phase !== 'play') break; } out.push(LF.G.log.filter(e => e.type === 'fungus' && e.own === 'b').length); } return out; });
  check('the bot plays it (it has the card in its deck)', bot.filter(n => n >= 1).length >= 4, bot);
  const weed = await E(t.page, () => { let n = 0, cuts = 0; for (let s = 1; s <= 10; s++) { LF.reset(60 + s); LF.manual(true); LF.G.wait = 0; LF.G.phase = 'play'; LF.bot(true); LF.G.bot.sk = null; LF.G.p.hp = LF.G.p.max = 5000; LF.fungus('p', 200, LF.H * 0.6); for (let i = 0; i < 350; i++) LF.step(0.1); n += LF.G.log.filter(e => e.type === 'botcast' && e.kind === 'weed').length; cuts += LF.G.log.filter(e => e.type === 'slice' && e.own === 'b').length; } return { n, cuts }; });
  check('...and goes for yours with its stars once it has spread, cutting it up on the way', weed.n >= 2 && weed.cuts >= 2, weed);
  check('no errors (by hand, the bot)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 5. the 3D arena: the mushroom, real roots, light ----------
if (want(5)) {
  const t = await open(OWNED(), { query: '?a3', viewport: { width: 440, height: 876 } });
  await E(t.page, () => { LF.showScr('arena'); LF.reset(3, true); LF.manual(true); LF.bot(false); });
  await t.page.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 60000 });
  const r = await E(t.page, () => {
    LF.reset(8); LF.manual(true); LF.bot(false); const G = LF.G, H = LF.H; G.wait = 0; G.phase = 'play';
    const none = LFArena3D.info().myc; LF.fungus('p', 200, H * 0.55); LF.battery('b', 200, H * 0.42); LF.step(6); const a = LFArena3D.info().myc; LF.step(16); return { none, a }; });
  await sleep(300); await E(t.page, () => { for (let i = 0; i < 4; i++) LF.step(0.05); }); for (let i = 0; i < 16; i++) { await sleep(110); await E(t.page, () => LF.step(0.02)); }   // (what is drawn eases after what is, in real time)
  Object.assign(r, await E(t.page, () => {
    const H = LF.H, b = LFArena3D.info().myc, I = LFArena3D.info();
    const P = LF.toScreen(150, H * 0.62), Q = LF.toScreen(60, H * 0.92), d = devicePixelRatio, mean = p => { const a = LF.pixels(Math.round(p.x * d) - 12, Math.round(p.y * d) - 12, 24, 24), m = [0, 0, 0]; for (let i = 0; i < a.length; i += 4) for (let c = 0; c < 3; c++) m[c] += a[i + c] / (a.length / 4); return m.map(Math.round); };
    return { b, models: I.models.includes('fungus'), things: I.things.includes('fungus'), on: mean(P), off: mean(Q), err: LF.arena3d().err };
  }));
  check('the mushroom is a model in the scene', r.models && r.things && !r.err, r);
  check('its mycelium is drawn over the floor and grows with it (none before there is any)', r.none === null && r.a.patches === 1 && r.b.patches === 1 && r.a.cells > 40 && r.b.cells > r.a.cells * 4, { none: r.none, a: r.a, b: r.b });
  check('its down climbs what is wearing down in it, besides its own foot', r.a.vines === 1 && r.b.vines === 2, r.b);
  check('the floor it holds is the pink of its caps against the bare floor (no green, no purple)', r.on[0] > r.on[1] + 14 && r.on[0] > r.on[2] + 8 && r.on[0] - r.on[1] > r.off[0] - r.off[1] + 12, { on: r.on, off: r.off });
  await shot(t, 'fungus-3d');
  const cut = await E(t.page, () => { free = undefined; LF.G.b.slots = LF.G.b.slots.map(() => null); LF.shoot('b', 14, LF.H * 0.47, 1, 0); LF.step(3); for (let i = 0; i < 20; i++) LF.step(0.05); return { minds: LF.G.fungi.length, patches: LFArena3D.info().myc.patches }; });
  check('cut in two, each is a patch of its own', cut.minds === 2 && cut.patches === 2, cut);
  await shot(t, 'fungus-3d-cut');
  const end = {}; await E(t.page, () => { for (const m of LF.G.fungi.slice()) LF.mycBurn(m.x, m.y, 10, 999, m.own === 'p' ? 'b' : 'p'); LF.step(5); });
  for (let i = 0; i < 20; i++) { await sleep(110); await E(t.page, () => LF.step(0.02)); }
  Object.assign(end, await E(t.page, () => ({ n: LF.myc.n, info: LFArena3D.info().myc })));
  check('killed, it is all gone from the scene', end.n[1] === 0 && (!end.info || end.info.cells === 0 && end.info.dying === 0), end);
  // it must not take the picture over (the owner, 2026-12-20): the floor shows through it, and what is being drawn and aimed goes over it
  await E(t.page, () => { LF.reset(8); LF.manual(true); LF.bot(false); const G = LF.G; G.wait = 0; G.phase = 'play'; LF.fungus('p', 200, LF.H * 0.55); LF.step(18); });
  for (let i = 0; i < 16; i++) { await sleep(110); await E(t.page, () => LF.step(0.02)); }
  const thin = await E(t.page, async () => {
    const H = LF.H, d = devicePixelRatio, wait = ms => new Promise(r => setTimeout(r, ms)), K = LF.CARDS.fungus, was = K.solid;
    const P = LF.toScreen(200, H * 0.60), box = () => { const a = LF.pixels(Math.round(P.x * d) - 100, Math.round(P.y * d) - 100, 200, 200), L = new Float32Array(a.length / 4); for (let i = 0; i < L.length; i++) L[i] = (a[i * 4] + a[i * 4 + 1] + a[i * 4 + 2]) / 3; return L; };
    const go = async () => { for (let i = 0; i < 3; i++) { LF.step(0.004); await wait(40); } }, look = async v => { K.solid = v; await go(); return box(); };
    const bare = await look(0), m = bare.reduce((q, v) => q + v, 0) / bare.length;   // (at 0 there is nothing of it to see)
    const floor = L => { const n = L.reduce((q, v) => q + v, 0) / L.length; let up = 0, dn = 0; for (let i = 0; i < L.length; i++) { up += (L[i] - n) * (bare[i] - m); dn += (bare[i] - m) ** 2; } return +(up / dn).toFixed(2); };   // how much of the floor's own light and dark (its joints) is left
    const off = L => +(L.reduce((q, v, i) => q + Math.abs(v - bare[i]), 0) / L.length).toFixed(1), now = await look(was), felt = await look(1); K.solid = was; await go();
    return { was, floor: floor(now), felt: floor(felt), seen: off(now) };
  });
  check('it is seen, and the floor shows through it (the thick felt hid it)', thin.was < 0.6 && thin.seen > 4 && thin.floor > 0.55 && thin.floor > thin.felt + 0.25, thin);
  const P = await E(t.page, () => { const G = LF.G, H = LF.H; G.p.slots = G.p.slots.map(() => null); LF.cast('p', 'spear', 90, H * 0.66); for (let i = 0; i < 30; i++) LF.step(0.05); const d = LF.stars('p')[0], s = (x, y) => LF.toScreen(x, y); return { over: [LF.myc.own[LFMyc.NX * Math.floor(0.72 * LFMyc.NY) + 26], LFMyc.at(LF.myc, 200, H * 0.72)], a: s(170, H * 0.72), b: s(250, H * 0.72), mid: s(210, H * 0.72), star: s(d.x, d.y), to: s(d.x + 90, d.y - 60), way: s(d.x + 60, d.y - 40) }; });
  const near = (p, c) => E(t.page, ([p, c]) => { const d = devicePixelRatio, a = LF.pixels(Math.round(p.x * d) - 9, Math.round(p.y * d) - 9, 18, 18); let best = 999; for (let i = 0; i < a.length; i += 4) best = Math.min(best, Math.hypot(a[i] - c[0], a[i + 1] - c[1], a[i + 2] - c[2])); return Math.round(best); }, [p, c]);
  const ORANGE = [242, 100, 15], SLATE = [52, 92, 140], ink = { before: await near(P.mid, ORANGE) };
  await stroke(t, line(P.a, P.b), 200, false); await E(t.page, () => LF.step(0.01)); ink.drawing = await near(P.mid, ORANGE); await shot(t, 'fungus-3d-drawing');
  await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchCancel', touchPoints: [] }); await E(t.page, () => { LF.step(1.5); }); const aim = { before: await near(P.way, SLATE) };
  await stroke(t, line(P.star, P.to), 200, false); await E(t.page, () => LF.step(0.01)); aim.aiming = await near(P.way, SLATE); await shot(t, 'fungus-3d-aiming');
  await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchCancel', touchPoints: [] }); await E(t.page, () => { LF.G.shots = []; LF.step(0.5); });
  check('what you draw is seen over it as you draw it', P.over[1] === 1 && ink.before > 60 && ink.drawing < 30, { ...ink, over: P.over });
  check('...and so is the way a star will go', aim.before > 50 && aim.aiming < aim.before - 15, aim);
  check('no errors (3D)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 6. the Lab ----------
if (want(6)) {
  const t = await open(OWNED());
  await E(t.page, () => LF.showScr('build')); await sleep(500); await E(t.page, () => LF.openSheet('fungus')); await sleep(500);
  const txt = await E(t.page, () => document.body.innerText);
  check('its card in the Lab: its name, a Variant, a Specimen, how to draw it', /Foxfire Fungus/.test(txt) && /Variant/.test(txt) && /Specimen/.test(txt) && /spiral/i.test(txt), (txt.match(/Foxfire[\s\S]{0,120}/) || [''])[0].replace(/\n/g, ' '));
  await shot(t, 'fungus-lab');
  const bal = await E(t.page, () => { const c = LFBalance.CONSTRUCTS.find(q => q.id === 'fungus'); return { r: c.rarity, t: c.type, f: c.formula }; });
  check('the balance sheet has it: Variant, Specimen', bal.r === 'Variant' && bal.t === 'Specimen', bal);
  check('no errors (Lab)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 7. a match taken up again: the mycelium as it was ----------
if (want(7)) {
  const t = await arena(OWNED());
  await fresh(t);
  const a = await E(t.page, () => { const H = LF.H; LF.fungus('p', 200, H * 0.6); LF.step(12); LF.G.b.slots = LF.G.b.slots.map(() => null); LF.shoot('b', 60, H * 0.5, 1, 0); LF.step(3); window.dispatchEvent(new Event('pagehide')); return { n: LF.myc.n.slice(), f: LF.G.fungi.map(m => [m.id, Math.round(m.x), +(m.y / H).toFixed(3), !!m.hive]), kb: Math.round((localStorage.getItem(LF.resume && LF.resume.key || 'lf.resume') || '').length / 1024) }; });
  await t.page.reload(); await t.page.waitForFunction(() => window.LF && LF.G && LF.G.fungi && LF.G.fungi.length, null, { timeout: 15000 }).catch(() => {});
  const b = await E(t.page, () => { LF.manual(true); const H = LF.H; return { n: LF.myc && LF.myc.n.slice(), f: LF.G.fungi.map(m => [m.id, Math.round(m.x), +(m.y / H).toFixed(3), !!m.hive]) }; });
  check('the app closed and opened again mid-match: every patch is where it was', !!b.n && Math.abs(b.n[1] - a.n[1]) < a.n[1] * 0.1 && JSON.stringify(a.f) === JSON.stringify(b.f), { a, b });
  const c = await E(t.page, () => { const n = LF.myc.n[1]; LF.bot(false); LF.G.phase = 'play'; LF.G.wait = 0; LF.step(4); return [n, LF.myc.n[1], LF.G.fungi.length]; });
  check('...and it grows on', c[1] > c[0], c);
  check('no errors (taken up again)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 9. a colony: grown big it puts up two more mushrooms, and lives while one of the three stands. Its death is seen, heard and felt ----------
if (want(9)) {
  const t = await arena(OWNED());
  const run = async (fn, arg) => { await fresh(t); return E(t.page, fn, arg); };
  const grow = `const H = LF.H, K = LF.CARDS.fungus; K.lifeOn = false; LF.fungus('p', 200, H * 0.6); let at = null; for (let i = 0; i < 80 && LF.G.fungi.length < 2; i++) { LF.step(0.5); at = (i + 1) / 2; } LF.step(0.5); const ms = () => LF.G.fungi.map(m => ({ id: m.id, col: LF.colOf(m), x: Math.round(m.x), y: Math.round(m.y), hub: !!m.hub, k: +(m.max / LF.G.fungi[0].max).toFixed(2) }));`;
  const r = await run(g => new Function(g + ` const f = ms(), d = []; for (const a of f) for (const b of f) if (a.id < b.id) d.push(Math.round(Math.hypot(a.x - b.x, a.y - b.y))); const c = LF.myc.n[1] / LFMyc.N, off = f.filter(m => !LFMyc.at(LF.myc, m.x, m.y)).length, ev = LF.G.log.filter(e => e.type === 'hub').length; LF.step(25); return { at, c, f, d, off, ev, later: LF.G.fungi.length };`)(), grow);
  check('grown over 55% of the arena, two more mushrooms come up in it (about half a minute, left alone)', r.f.length === 3 && r.ev === 2 && r.c > 0.54 && r.c < 0.64 && r.at > 15 && r.at < 40, r);
  check('...of the same colony, on its own ground, well apart from it and from each other', r.f.every(m => m.col === r.f[0].id) && r.off === 0 && Math.min(...r.d) > 90, r);
  check('...with 60% of the first one\'s health', r.f[1].hub && r.f[2].hub && r.f[1].k === 0.6 && r.f[2].k === 0.6, r.f);
  check('...and only the once', r.later === 3, r.later);
  const kill = await run(g => new Function(g + `
    const n = () => LF.myc.n[1], f = ms(), one = LF.G.fungi[0], out = { n0: n() }, r = 70, round = () => { let a = 0, b = 0; for (let k = 0; k < 24; k++) { const t = k / 24 * 6.283; a += LFMyc.at(LF.myc, one.x + Math.cos(t) * 40, one.y + Math.sin(t) * 40) === 1 ? 1 : 0; b += LFMyc.at(LF.myc, one.x + Math.cos(t) * 110, one.y + Math.sin(t) * 110) === 1 ? 1 : 0; } return [a, b]; };
    const burn = m => { const L = LF.G.log.length; LF.mycBurn(m.x, m.y, 2, 9999, 'b'); return LF.G.log.slice(L).find(e => e.type === 'fungusgone'); };
    out.first = burn(one).left; LF.step(1.2); out.near = round(); out.n1 = n(); out.left1 = LF.G.fungi.length; LF.step(3); out.n2 = n(); out.stay = round()[0]; LF.step(14); out.back = round()[0]; out.grew = LF.G.fungi.length;
    const two = LF.G.fungi[0]; out.second = burn(two).left; LF.step(3); out.n3 = n(); out.left2 = LF.G.fungi.length;
    const last = LF.G.fungi[0], o = []; out.third = burn(last).left; for (let i = 0; i < 6; i++) { let near = 1e9, far = 0; for (let j = 0; j < LFMyc.N; j++) if (LF.myc.own[j] === 1) { const d = Math.hypot(LFMyc.X(LF.myc, j) - last.x, LFMyc.Y(LF.myc, j) - last.y); near = Math.min(near, d); far = Math.max(far, d); } o.push([Math.round(near), Math.round(far)]); LF.step(0.3); } LF.step(3); out.o = o; out.end = n(); out.left3 = LF.G.fungi.length; return out;`)(), grow);
  check('the first one killed, the colony lives on in the other two: only the ground round where it stood dies', kill.first === 2 && kill.left1 === 2 && kill.near[0] === 0 && kill.near[1] > 18 && kill.n1 > kill.n0 * 0.8, kill);
  check('...that stays bare for a while, then it is grown over again, and no new one comes up there', kill.stay < 8 && kill.back > 18 && kill.grew === 2, kill);
  check('...the second one the same', kill.second === 1 && kill.left2 === 1 && kill.n3 > kill.n0 * 0.5, kill);
  check('the last one killed, all of it dies, from that mushroom outward: the nearest goes first, the far tips last', kill.third === 0 && kill.left3 === 0 && kill.end === 0 && kill.o.slice(1, 5).every((q, i) => q[0] > kill.o[i][0] + 15) && kill.o[4][1] > kill.o[0][1] * 0.8, kill.o);
  // an older one standing in the middle of it, a star cuts the three apart
  const part = await run(g => new Function(g + `
    const b = LF.G.fungi.find(m => m.hub), a = LF.G.fungi[0], y = (a.y + b.y) / 2; LF.G.b.slots = LF.G.b.slots.map(() => null); const shot = LF.shoot('b', 16, y, 1, 0); LF.step(3.4); const cols = [...new Set(LF.G.fungi.map(LF.colOf))]; return { shot, line: [30, 120, 200, 280, 370].map(x => LFMyc.at(LF.myc, x, y)), log: LF.G.log.filter(e => /slice|part|hive|hit|crack/.test(e.type)).slice(-5), f: ms(), cols, y: Math.round(y) };`)(), grow);
  check('cut through between two of its mushrooms, each side goes on with the ones it has', part.cols.length === 2 && part.f.length === 3, part);
  // the other side's crawlers
  const eat = await run(g => new Function(g + `
    const a = LF.G.fungi[0], o = []; LF.G.b.slots = LF.G.b.slots.map(() => null); LF.crawl('b', 250, 40); for (let i = 0; i < 400 && LF.G.crawlers.length; i++) LF.step(0.1); o.push(LF.G.fungi.length, LF.G.log.filter(e => e.type === 'grazed').length); return o;`)(), grow);
  check('a crawler of theirs goes after one of them and walks on full: the colony outlives it', eat[1] === 1 && eat[0] === 2, eat);
  // the switches of the Balance Lab
  // as it is played since 2026-12-23 (the owner): nothing new comes up out of the mycelium, neither once it is big nor out of a piece cut off
  const plain = await run(() => { const C = LF.CARDS.fungus, H = LF.H, go = hive => { LF.reset(3); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; C.lifeOn = false; C.hubsOn = false; C.hiveOn = hive; LF.fungus('p', 200, H * 0.6); LF.step(19); free('b'); const above = () => { let n = 0; for (let x = 4; x < 400; x += 8) for (let y = H * 0.1; y < H * 0.45; y += 8) if (LFMyc.at(LF.myc, x, y)) n++; return n; }; const a0 = above(); LF.shoot('b', 40, H * 0.47, 1, 0); LF.step(5.5); return { n: LF.G.fungi.length, a0, a1: above(), hives: LF.G.log.filter(e => e.type === 'hive').length }; };
    const cut = go(false), on = go(true); LF.reset(3); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; C.hiveOn = false; LF.fungus('p', 200, H * 0.6); LF.step(60); const big = [LF.G.fungi.length, LF.myc.n[1] / LFMyc.N]; C.hubsOn = C.hiveOn = C.lifeOn = true; return { cut, on, big }; });
  check('new mushrooms are off to begin with, each kind with a switch of its own', FRESH.hubsOn === false && FRESH.hiveOn === false && ['hubsOn', 'hiveOn'].every(k => globalThis.LFBalance.statOf('fungus.' + k).type === 'bool'), FRESH);
  check('off: it fills the floor with its one mushroom', plain.big[0] === 1 && plain.big[1] > 0.7, plain.big);
  check('off: a piece cut off puts up no mushroom, and withers; on, it lives on', plain.cut.n === 1 && plain.cut.hives === 0 && plain.cut.a0 > 60 && plain.cut.a1 < plain.cut.a0 * 0.1 && plain.on.n === 2 && plain.on.a1 > plain.on.a0 * 0.7, plain);
  const off = await run(g => new Function(`LF.CARDS.fungus.hubsOn = false; ` + g + ` const n = LF.G.fungi.length; LF.CARDS.fungus.hubsOn = true; return n;`)(), grow);
  const many = await run(g => new Function(`const C = LF.CARDS.fungus; Object.assign(C, { hubs: 4, hubsAt: 0.3, hubHp: 1 }); ` + g + ` const f = ms(); Object.assign(C, { hubs: 2, hubsAt: 0.55, hubHp: 0.6 }); return { f, c: LF.myc.n[1] / LFMyc.N };`)(), grow);
  check('the Balance Lab\'s settings do it: none with the switch off, else as many, as early and as strong as they say', off === 1 && many.f.length === 5 && many.c < 0.4 && many.f[1].k === 1, { off, many });
  const inward = await run(g => new Function(g + ` LF.CARDS.fungus.outward = false; for (const m of LF.G.fungi.slice()) LF.mycBurn(m.x, m.y, 2, 9999, 'b'); const n0 = LF.myc.n[1]; LF.step(0.9); const n1 = LF.myc.n[1]; LF.step(4); LF.CARDS.fungus.outward = true; return [n0, n1, LF.myc.n[1]];`)(), grow);
  check('...and whether it dies from the mushroom outward or all over at once', inward[1] > 0 && inward[1] < inward[0] * 0.95 && inward[2] === 0, inward);
  // felt, heard, seen
  await E(t.page, () => LF.moments().mute(false)); await t.page.mouse.click(195, 5); await sleep(700);   // (sound starts at the first tap; headless plays it to nobody)
  const feel = await run(async g => {
    const M = LF.moments(), hits = []; M.mute(false); navigator.vibrate = ms => { hits.push([+LF.G.t.toFixed(2), ms]); return true; };
    const go = new Function(g + ` return 1;`); go(); if (window.AC && AC.state) await 0;
    M.smpLoad(M.SMP['fungus-die']); await new Promise(r => setTimeout(r, 500));
    const D = M.SMP['fungus-die'], snd = () => D.n, kill = m => { hits.length = 0; const a = snd(); LF.G.shake = 0; LF.G.fx = []; const t = LF.G.t; LF.mycBurn(m.x, m.y, 2, 9999, 'b'); const shake = LF.G.shake, fx = LF.G.fx.length; const s = snd() - a, skip = D.at0, k = +(D.last.g.gain.value / D.d.vol).toFixed(2); LF.step(3.5); return { first: hits[0] && hits[0][1], n: hits.length, long: hits.length ? +(hits[hits.length - 1][0] - t).toFixed(1) : 0, shake, fx, s, skip, k }; };
    const hub = kill(LF.G.fungi.find(m => m.hub)); kill(LF.G.fungi.find(m => m.hub)); const all = kill(LF.G.fungi[0]); await new Promise(r => setTimeout(r, 150)); /* (real time: the same sound twice within 60 ms is one, and these 28 s of play go by in under 50) */ go(); const n = snd(); LF.CARDS.fungus.lifeOn = true; LF.step(0.1); for (const m of LF.G.fungi) m.tl = 0.01; LF.step(0.2); LF.CARDS.fungus.lifeOn = false; const old = { left: LF.G.fungi.length, s: snd() - n, skip: D.at0, k: +(D.last.g.gain.value / D.d.vol).toFixed(2) }; LF.step(4); go(); const n2 = snd(), had = LF.G.fungi.length; for (const m of LF.G.fungi.slice().reverse()) LF.mycBurn(m.x, m.y, 2, 9999, 'b'); const two = { had, left: LF.G.fungi.filter(m => m.st !== 'gone').length, s: snd() - n2, k: +(D.last.g.gain.value / D.d.vol).toFixed(2) }; LF.step(3.5); M.mute(true); return { hub, all, old, two };
  }, grow);
  check('a mushroom dies: a strong buzz, a shake of the screen, spores and a sound', feel.hub.first >= 60 && feel.hub.shake > 1 && feel.hub.fx > 15 && feel.hub.s === 1, feel.hub);
  check('the whole colony dies: more of all of it, and the phone goes on crackling while the dying runs outward', feel.all.first >= 60 && feel.all.shake > feel.hub.shake && feel.all.n > 8 && feel.all.long > 1.2 && feel.all.s === 1 && feel.all.k > feel.hub.k, feel.all);
  check('its time up: no burst, only the crackle, once for all of them', feel.old.left === 0 && feel.old.s === 1 && feel.old.skip < 0 && feel.old.k < feel.all.k, feel.old);
  check('all of them killed by one blast: the colony\'s whole death is what is heard', feel.two.left === 0 && feel.two.k === 1, feel.two);
  const save = await run(g => { new Function(g + ` return 1;`)(); window.dispatchEvent(new Event('pagehide')); return LF.G.fungi.map(m => [m.id, LF.colOf(m), !!m.hub]); }, grow);
  await t.page.reload(); await t.page.waitForFunction(() => window.LF && LF.G && LF.G.fungi && LF.G.fungi.length, null, { timeout: 15000 }).catch(() => {});
  const back = await E(t.page, () => LF.G.fungi.map(m => [m.id, LF.colOf(m), !!m.hub]));
  check('the app closed and opened again: still one colony of three', save.length === 3 && JSON.stringify(save) === JSON.stringify(back), { save, back });
  check('no errors (a colony)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 8. a live duel between two phones: the same mycelium on both ----------
if (want(8)) {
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
    await E(host.page, () => { LF.bot(false); });
    const grid = async () => { const [h, g] = await Promise.all([host, guest].map(p => E(p.page, () => LF.myc ? Array.from(LF.myc.own) : null))); if (!h || !g) return { h: !!h, g: !!g }; let off = 0, n = 0; for (let j = 0; j < 100; j++) for (let x = 0; x < 50; x++) { const a = h[j * 50 + x], b = g[(99 - j) * 50 + x]; if (a) n++; if ((a ? 3 - a : 0) !== b) off++; } return { n, off }; };
    const cast = await E(guest.page, () => LF.fungus('p', 200, LF.H * 0.7));
    await sleep(5000);
    const seen = p => E(p.page, () => LF.G.fungi.map(m => ({ own: m.own, x: Math.round(m.x), y: +(m.y / LF.H).toFixed(2), hive: !!m.hive, hp: Math.round(100 * m.hp / m.max) })));
    const h1 = await seen(host), g1 = await seen(guest), d1 = await grid();
    check('the guest\'s spiral: its mushroom is on the host\'s phone too (their half, flipped)', cast && h1.length === 1 && h1[0].own === 'b' && Math.abs(h1[0].x - 200) < 3 && Math.abs(h1[0].y - 0.3) < 0.03 && g1.length === 1 && g1[0].own === 'p' && Math.abs(g1[0].y - 0.7) < 0.03, { h1, g1 });
    check('...and its mycelium grows the same on both (but for the last moment\'s)', d1.n > 30 && d1.off < 12 + d1.n * 0.06, d1);
    await E(host.page, () => { const g = LF.myc; LF.G.fungi[0].fed = 12; });   // (fed, to have it big sooner)
    await sleep(6000);
    // the host's star cuts it in two, on both phones
    await E(host.page, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); LF.shoot('p', 262, LF.H * 0.56, 0, -1); });
    await sleep(4600);
    const h2 = await seen(host), g2 = await seen(guest), d2 = await grid(), l2 = await E(host.page, () => LF.G.log.filter(e => /slice|hive|fungus|crack|shot|spear/.test(e.type)).slice(-6)); await shot(guest, 'duel-cut-guest'); await shot(host, 'duel-cut-host');
    check('the host\'s star cuts a line through it: the same patches on both phones, two (or three: a scrap big enough to live on)', h2.length >= 2 && h2.length <= 3 && g2.length === h2.length && g2.every(m => m.own === 'p' && h2.some(o => Math.abs(o.x - m.x) < 4 && Math.abs(o.y + m.y - 1) < 0.02)), { h2, g2, l2 });
    check('...the same ground on both again', d2.off < 14 + d2.n * 0.06, d2);
    // the host's wall, worn down on both
    await E(host.page, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); LF.battery('p', 200, LF.H * 0.53); });
    await sleep(500); await E(host.page, () => { const c = LF.G.cells[0]; LFMyc.seed(LF.myc, 2, LF.G.fungi[0].id, c.x, c.y, 22); }); await sleep(3000);
    const w = await Promise.all([host, guest].map(p => E(p.page, () => LF.G.cells.map(c => Math.round(c.hp)))));
    check('what stands in it wears down on both phones', w[0].length === 1 && w[1].length === 1 && w[0][0] < 100 && Math.abs(w[0][0] - w[1][0]) <= 3, w);
    await shot(guest, 'duel-guest'); await shot(host, 'duel-host');
    // the guest takes its first one away, the host burns the other
    await E(host.page, () => { for (const m of LF.G.fungi.slice()) LF.mycBurn(m.x, m.y, 12, 999, 'p'); });
    await sleep(6000);
    const h3 = await seen(host), g3 = await seen(guest), d3 = await grid();
    check('both killed: it withers away on both phones', h3.length === 0 && g3.length === 0 && d3.n === 0 && d3.off === 0, { h3, g3, d3 });
    const size = await E(host.page, () => new Promise(r => { LF.G.p.slots = LF.G.p.slots.map(() => null); LF.fungus('p', 200, LF.H * 0.6); setTimeout(() => r(true), 1500); }));
    const g4 = await seen(guest); check('the host\'s own shows at the top of the guest\'s phone', size && g4.length === 1 && g4[0].own === 'b' && g4[0].y < 0.5, g4);
    // grown big on the host's phone: the two new ones come up on the guest's too, and go there one at a time
    await E(host.page, () => { LF.G.fungi[0].fed = 1e3; LF.CARDS.fungus.hubsAt = 0.12; }); await host.page.waitForFunction(() => LF.G.fungi.length === 3, null, { timeout: 20000 }).catch(() => {}); await sleep(700);
    const cols = p => E(p.page, () => ({ n: LF.G.fungi.length, c: new Set(LF.G.fungi.map(LF.colOf)).size, hub: LF.G.fungi.filter(m => m.hub).length })), c1 = [await cols(host), await cols(guest)];
    check('a colony grown big: its two new mushrooms on both phones, as one colony', c1.every(q => q.n === 3 && q.c === 1 && q.hub === 2), c1);
    await E(guest.page, () => { window.__v = []; navigator.vibrate = ms => { window.__v.push(ms); return true; }; });
    await E(host.page, () => { for (const m of LF.G.fungi.slice(0, 2)) LF.mycBurn(m.x, m.y, 2, 9999, 'b'); }); await sleep(2500); const c2 = [await cols(host), await cols(guest)], g2n = (await grid()).n;
    await E(host.page, () => { for (const m of LF.G.fungi.slice()) LF.mycBurn(m.x, m.y, 2, 9999, 'b'); }); await sleep(500); const mid = (await grid()).n; await sleep(4500); const c3 = [await cols(host), await cols(guest)], g3n = await grid(), vib = await E(guest.page, () => window.__v);
    check('...two killed, it lives; the last one killed, all of it dies on both', c2.every(q => q.n === 1) && g2n > 100 && mid > 0 && c3.every(q => q.n === 0) && g3n.n === 0 && g3n.off === 0, { c2, g2n, mid, c3, g3n });
    check('...and the guest feels it too', vib.some(v => v >= 60) && vib.length > 6, vib);
  }
  check('no errors on the host', host.errors.length === 0, host.errors.join(' | '));
  check('no errors on the guest', guest.errors.length === 0, guest.errors.join(' | '));
  await host.context.close(); await guest.context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
