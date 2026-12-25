// Headless checks for the Water Bear: the W, walking where it is sent, puddles, climbing walls, walking round crawlers and through acid,
// the star trade, a star cutting through crawlers, the laser, the bot, saves and the Lab, and a live duel between two headless phones.
// Chrome headless shell, real touch events, no windows.
// Usage: node tests/water-bearer.test.mjs [path/to/index.html] [screenshotDir]   (ONLY=2,3 runs just those sections; PLAYWRIGHT_CORE=… points at playwright-core)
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

const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear'];
const all = v => Object.fromEntries(KS.map(k => [k, v]));
const OWNED = () => ({ v: 6, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false,
  mats: { Na: 20, Cl: 20, Si: 6, O: 12, H: 20, F: 4, C: 10, Ag: 4 }, copies: all(0), lvl: all(1), own: all(1), bp: all(1) });
const BP_ONLY = () => Object.assign(OWNED(), { own: Object.assign(all(1), { bear: 0 }) });
const V5_DONE = () => ({ v: 5, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false,
  mats: { Na: 24, Cl: 16, Si: 6, O: 12, H: 20, F: 4, C: 10, Ag: 4 },
  copies: { spear: 6, wall: 1, crawler: 2, hand: 2, ball: 0, laser: 0, mirror: 0 },
  lvl: { spear: 3, wall: 2, crawler: 2, hand: 1, ball: 1, laser: 1, mirror: 1 },
  own: { spear: 1, wall: 1, crawler: 1, hand: 1, ball: 0, laser: 1, mirror: 1 },
  bp: { crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1 } });
const V5_MID = () => ({ v: 5, step: 'make', got: true, won: 2, opened: 2, chest: 0, old: false,
  mats: { Na: 2, Cl: 2, Si: 2, O: 4, H: 10, F: 2, C: 5, Ag: 0 },
  copies: { spear: 0, wall: 0, crawler: 0, hand: 0, ball: 0, laser: 0, mirror: 0 },
  lvl: { spear: 2, wall: 2, crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1 },
  own: { spear: 1, wall: 1, crawler: 1, hand: 0, ball: 0, laser: 0, mirror: 0 }, bp: { crawler: 1, hand: 1, ball: 0, laser: 0, mirror: 0 } });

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
  if (ob !== undefined) await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); if (s) localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob: s, sv: 2, pro: s.step === 'done' ? { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000, claimed: { lab1: 1 } } : undefined })); else localStorage.removeItem('badchem-alpha2'); } }, ob);
  await page.goto(pathToFileURL(FILE).href + query);
  await page.waitForFunction(() => window.LF && window.LF.G); await noClocks(page);
  await sleep(250);
  const cdp = await context.newCDPSession(page);
  return { context, page, cdp, errors };
}
const E = (page, fn, arg) => page.evaluate(fn, arg);
async function tap(t, sel) {
  // (a tab's page may still be sliding in, on a busy Mac well over the 0.4 s given: wait till it is on the screen and stands still)
  await t.page.waitForFunction(s => { const e = document.querySelector(s); if (!e) return true; const x = e.getBoundingClientRect().x, k = s + x, was = window.__at; window.__at = k; return was === k && x > -30 && x < innerWidth; }, sel, { timeout: 5000 }).catch(() => {});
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
const poly = (c, n = 8) => { const out = []; for (let i = 0; i < c.length - 1; i++) for (let k = 0; k < n; k++) { const s = k / n; out.push({ x: c[i].x + (c[i + 1].x - c[i].x) * s, y: c[i].y + (c[i + 1].y - c[i].y) * s }); } out.push(c[c.length - 1]); return out; };
let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; const rr = (a, b) => a + (b - a) * rnd();
// a W on screen (dips toward the bottom), centred on (cx, cy): w wide, h tall, the middle bump v of the way down, turned by rot degrees
function wPts(cx, cy, w, h, v = 0.25, rot = 0, j = 0, flip = false) {
  const c = [{ x: -w / 2, y: -h / 2 }, { x: -w / 4, y: h / 2 }, { x: 0, y: -h / 2 + v * h }, { x: w / 4, y: h / 2 }, { x: w / 2, y: -h / 2 }];
  const a = rot * Math.PI / 180;
  return poly(flip ? c.reverse() : c, 7).map(p => ({ x: p.x + rr(-j, j), y: p.y + rr(-j, j) })).map(p => ({ x: cx + p.x * Math.cos(a) - p.y * Math.sin(a), y: cy + p.x * Math.sin(a) + p.y * Math.cos(a) }));
}
const mPts = (cx, cy, w, h, v, rot, j, flip) => wPts(cx, cy, w, -h, v, rot, j, flip);   // the same turned over: an M on screen
// a rounder, hand-drawn W: two cosine dips
const wRound = (cx, cy, w, h) => Array.from({ length: 41 }, (_, i) => { const s = i / 40; return { x: cx - w / 2 + w * s, y: cy - Math.cos(4 * Math.PI * s) * h / 2 }; });

// ---------- 1. the W: read as a Water Bear, nothing else changed ----------
if (want(1)) {
  const t = await open(OWNED());
  const one = await E(t.page, ([w, m, r, v, hat, swipe]) => ({ w: LF.gesture(w, 'p'), m: LF.gesture(m, 'p'), r: LF.gesture(r, 'p'), v: LF.gesture(v, 'p'), hat: LF.gesture(hat, 'p'), swipe: LF.gesture(swipe, 'p'), wb: LF.gesture(m, 'b'), mb: LF.gesture(w, 'b') }),
    [wPts(200, 600, 100, 60), mPts(200, 600, 100, 60), wRound(200, 600, 110, 55), poly([{ x: 160, y: 560 }, { x: 200, y: 620 }, { x: 240, y: 560 }]), poly([{ x: 160, y: 620 }, { x: 200, y: 560 }, { x: 240, y: 620 }]), poly([{ x: 120, y: 600 }, { x: 280, y: 604 }])]);
  check('a W reads as the Water Bear, set at its middle', one.w.card === 'bear' && Math.abs(one.w.x - 200) < 3 && Math.abs(one.w.y - 600) < 6, one.w);
  check('a rounded, hand-drawn W reads too', one.r.card === 'bear', one.r);
  check('an M is still the Mirror', one.m.card === 'mirror', one.m);
  check('a V is still the Rubber Hand, a ^ still a star, a swipe still a wall', one.v.card === 'hand' && one.hat.card === 'spear' && one.swipe.card === 'wall', { v: one.v, hat: one.hat, swipe: one.swipe });
  check('for the bot (the other way up) the shapes swap: its W is an M on screen', one.wb.card === 'bear' && one.mb.card === 'mirror', { wb: one.wb, mb: one.mb });
  // many Ws and Ms of different sizes, shapes, slants and wobbles, both ways round
  const Ws = [], Ms = [];
  for (let i = 0; i < 60; i++) {
    const w = rr(70, 130), h = w * rr(0.4, 0.85), v = rr(0.05, 0.45), rot = rr(-10, 10), j = rr(0, 2.5), fl = rnd() < 0.5;
    Ws.push(wPts(200, 620, w, h, v, rot, j, fl)); Ms.push(mPts(200, 620, w, h, v, rot, j, fl));
  }
  const many = await E(t.page, ([Ws, Ms]) => ({ w: Ws.map(p => LF.gesture(p, 'p').card || LF.gesture(p, 'p').bad), m: Ms.map(p => LF.gesture(p, 'p').card || LF.gesture(p, 'p').bad) }), [Ws, Ms]);
  const nW = many.w.filter(c => c === 'bear').length, nM = many.m.filter(c => c === 'mirror').length;
  check('60 varied Ws: nearly all read as the Water Bear, none as another card', nW >= 54 && many.w.every(c => c === 'bear' || !KS.includes(c)), { bear: nW, other: many.w.filter(c => c !== 'bear') });
  check('60 varied Ms: still read as the Mirror, never as a bear', nM >= 54 && !many.m.includes('bear'), { mirror: nM, other: many.m.filter(c => c !== 'mirror') });
  const bot = await E(t.page, () => { const out = []; for (let i = 0; i < 40; i++) { const s = LF.botW(0.145 * LF.C.W)[0].pts.map(p => ({ x: p.x + 200, y: p.y + 200 })); out.push(LF.gesture(s, 'b').card || 'none'); } return out; });
  check('the bot\'s own W (botW) always reads as a bear for it', bot.every(c => c === 'bear'), bot.filter(c => c !== 'bear'));
  check('no errors (gestures)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 2. in the arena: walking, puddles, walls, edges, ends ----------
const arena = async ob => {
  const t = await open(ob);
  if (await E(t.page, () => LFProgress.tutorialDone())) { await tap(t, '.nv[data-go="social"]'); await sleep(400); await tap(t, '#socS [data-act="practice"]'); } else await E(t.page, () => LF.tutStart()); await sleep(200);   // past training, practice battles start from the Social tab
  await E(t.page, () => { LF.manual(true); LF.bot(false); });
  return t;
};
const fresh = (t, s = 3) => E(t.page, s => { LF.reset(s); LF.G.bot.sk = null; LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; }, s);   // sk null: the standard bot, not Practice's rating-matched one
if (want(2)) {
  const t = await arena(OWNED());
  const H = await E(t.page, () => LF.H);
  await fresh(t);
  const a = await E(t.page, () => {
    const G = LF.G, ok = LF.bear('p', 200, LF.H * 0.78), b = G.bears[0], y0 = b.y;
    LF.step(2);
    const idle = { st: b.st, dy: +(b.y - y0).toFixed(2), puds: G.puds.length, slot: G.p.slots.filter(Boolean).map(o => o.card) };
    const sent = LF.send('p', 0, -1);
    LF.step(1);
    return { ok, idle, sent, st: b.st, dy: +(y0 - b.y).toFixed(2), want: +(LF.CARDS.bear.speed * LF.H).toFixed(2), puds: G.puds.length, pudsBehind: G.puds.every(q => q.y >= b.y - 4), own: G.puds.every(q => q.own === 'p') };
  });
  check('a W sets a bear down; it waits there in a puddle (and holds a slot for its cooldown)', a.ok && a.idle.st === 'idle' && a.idle.dy === 0 && a.idle.puds === 1 && a.idle.slot.join() === 'bear', a.idle);
  check('a swipe sends it walking that way at its speed', a.sent && a.st === 'walk' && Math.abs(a.dy - a.want) < 1.5, a);
  check('it leaves a trail of puddles behind it', a.puds >= 4 && a.pudsBehind && a.own, a);
  const sec = await E(t.page, () => { const b = LF.G.bears[0]; LF.send('p', 0, 1); return b.uy; });
  check('a walking bear can\'t be sent again', sec === -1, sec);
  const end = await E(t.page, () => {
    const G = LF.G, hp = G.b.hp; let t = 0;
    while (G.bears.length && t < 14) { LF.step(0.25); t += 0.25; }
    const g = G.log.filter(e => e.type === 'beargone');
    return { gone: !G.bears.length, how: g.map(e => e.how), y: g[0] && g[0].y, hp0: hp, hp: G.b.hp, t: +t.toFixed(2), puds: G.puds.length };
  });
  check('it walks all the way to their end, melts into its trail there and does its damage (50; doubled, as it walks into their robot)', end.gone && end.how.join() === '1' && end.y < 40 && end.hp === end.hp0 - 2 * 50 && end.puds > 0, end);
  const dry = await E(t.page, () => {
    const G = LF.G, n = G.puds.length, q = G.puds[G.puds.length - 1], left = LF.CARDS.bear.pud - q.t;   // its newest puddle, and how long it has left
    LF.step(Math.max(0, left - 0.5)); const still = G.puds.includes(q); LF.step(1); const gone = !G.puds.includes(q);
    LF.step(30); return { n, pud: LF.CARDS.bear.pud, left: +left.toFixed(2), still, gone, after: G.puds.length };
  });
  check('its puddles last 12 s each, then dry up', dry.pud === 12 && dry.n > 0 && dry.still && dry.gone && dry.after === 0, dry);

  // the arena's sides: it turns back
  await fresh(t);
  const side = await E(t.page, () => { LF.bear('p', 370, LF.H * 0.7); LF.send('p', 1, -0.3); const b = LF.G.bears[0]; LF.step(1.5); return { ux: +b.ux.toFixed(3), x: +b.x.toFixed(1), inside: b.x <= LF.C.W - LF.CARDS.bear.size + 0.01 }; });
  check('walking into a side, it turns back', side.ux < 0 && side.inside, side);
  const life = await E(t.page, () => { LF.reset(4); LF.manual(true); LF.bot(false); LF.bear('p', 30, LF.H * 0.7); LF.send('p', 1, 0); LF.step(13.9); const a = LF.G.bears.length; LF.step(0.3); return { before: a, after: LF.G.bears.length, how: LF.G.log.filter(e => e.type === 'beargone').map(e => e.how) }; });
  check('sent sideways it paces back and forth, then soaks away after 14 s', life.before === 1 && life.after === 0 && life.how.join() === '2', life);

  // over walls: either side's, slower on top, drawn up on the ridge, no puddles on the wall, and the wall is unhurt
  await fresh(t);
  const wall = await E(t.page, () => {
    const G = LF.G; LF.castWall('p', 'wall', 200, LF.H * 0.64); LF.step(1);
    const w = G.p.walls[0], hp = w.hp; LF.bear('p', 200, LF.H * 0.8); LF.send('p', 0, -1);
    const b = G.bears[0]; let lift = 0, on = 0, off = 0, tOn = 0, prev = b.y;
    for (let i = 0; i < 200 && b.y > w.y - 40; i++) { LF.step(1 / 30); const v = (prev - b.y) * 30; prev = b.y; lift = Math.max(lift, b.lift); if (Math.abs(b.y - w.y) < 4) { on = v; tOn++; } else if (b.y > w.y + 30) off = v; }
    LF.step(0.5);
    const onWall = G.puds.filter(q => q.x >= w.x1 && q.x <= w.x2 && Math.abs(q.y - w.y) <= LF.C.wallT / 2);
    return { lift: +lift.toFixed(1), on: +on.toFixed(1), off: +off.toFixed(1), past: b.y < w.y - 30, st: b.st, liftAfter: +b.lift.toFixed(2), onWall: onWall.length, wallHp: w.hp === hp, walls: G.p.walls.length };
  });
  check('it climbs up and over a wall (drawn on the ridge) and walks on beyond it', wall.past && wall.st === 'walk' && wall.lift > 8 && wall.liftAfter < 1, wall);
  check('slower while climbing', wall.on > 0 && wall.on < wall.off * 0.7, wall);
  check('no puddles on top of the wall, and the wall is unhurt', wall.onWall === 0 && wall.wallHp && wall.walls === 1, wall);
  const foeWall = await E(t.page, () => { LF.reset(5); LF.manual(true); LF.bot(false); LF.castWall('b', 'wall', 200, LF.H * 0.3); LF.step(1); LF.bear('p', 200, LF.H * 0.7); LF.send('p', 0, -1); let lift = 0; for (let i = 0; i < 400 && LF.G.bears.length; i++) { LF.step(1 / 30); if (LF.G.bears[0]) lift = Math.max(lift, LF.G.bears[0].lift); } return { lift: +lift.toFixed(1), how: LF.G.log.filter(e => e.type === 'beargone').map(e => e.how), walls: LF.G.b.walls.length }; });
  check('it climbs their walls too, all the way to their end', foeWall.lift > 8 && foeWall.how.join() === '1' && foeWall.walls === 1, foeWall);
  check('no errors (walking)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 3. crawlers it walks round, acid it walks through ----------
if (want(3)) {
  const t = await arena(OWNED());
  await fresh(t);
  await E(t.page, () => {   // a bear and a crawler until one is gone or secs pass: how near they came (the bear's edge, nose to tail, to the crawler's middle), and how far each got
    window.PASSBY = (set, secs = 8) => {
      const G = LF.G; set(G); const c = G.crawlers[0], b = G.bears[0]; let t = 0, gap = 1e9, jump = 0;
      while (t < secs && c.st !== 'gone' && b.st !== 'gone') {
        const at = [c.x, c.y, b.x, b.y]; LF.step(1 / 60); t += 1 / 60; if (c.st === 'gone' || b.st === 'gone') break;
        const p = LF.crawlPos(c), dx = p.x - b.x, dy = p.y - b.y, n = b.st === 'walk' ? [b.ux, b.uy] : [0, 1], k = Math.max(-8, Math.min(8, dx * n[0] + dy * n[1]));
        gap = Math.min(gap, Math.hypot(dx - n[0] * k, dy - n[1] * k) - 12); jump = Math.max(jump, Math.hypot(c.x - at[0], c.y - at[1]), Math.hypot(b.x - at[2], b.y - at[3]));
      }
      return { c: c.st, b: b.st, cx: Math.round(c.x), bx: Math.round(b.x), cy: +(c.y / LF.H).toFixed(2), by: +(b.y / LF.H).toFixed(2), gap: +gap.toFixed(1), jump: +jump.toFixed(2), ate: c.charge, hurt: G.log.filter(e => /neutralize|pop|beargone/.test(e.type)).map(e => e.type), bit: G.log.some(e => e.type === 'arrive') };
    };
  });
  const by = await E(t.page, () => [200, 22, 384].map(x => { LF.reset(7); LF.G.wait = 0; LF.G.phase = 'play'; LF.G.gate = 0; return PASSBY(() => { LF.crawl('b', x, LF.H * 0.3); LF.bear('p', x, LF.H * 0.75); LF.send('p', 0, -1); }); }));
  check('a bear and their crawler meeting head on, in the middle or at either side of the arena, do each other no harm: both walk on', by.every(q => !q.hurt.length && q.cy > 0.9 && q.by < 0.2 && q.b === 'walk'), by);
  check('...round each other, never through (and neither leaps)', by.every(q => q.gap > 9 && q.gap < 16 && q.jump < 2.5), by.map(q => [q.gap, q.jump]));
  await fresh(t);
  const full = await E(t.page, () => PASSBY(G => { LF.crawl('b', 200, LF.H * 0.3); G.crawlers[0].charge = 0.8; LF.bear('p', 200, LF.H * 0.75); LF.send('p', 0, -1); }, 5));
  check('one full of acid passes it just the same, and keeps what it has eaten', full.c === 'crawl' && full.b === 'walk' && full.ate === 0.8 && !full.hurt.length, full);
  await fresh(t);
  const idle = await E(t.page, () => PASSBY(() => { LF.bear('p', 200, LF.H * 0.7); LF.crawl('b', 200, LF.H * 0.4); }));
  check('a crawler walks round a waiting bear, which stays put', idle.bit && idle.b === 'idle' && idle.bx === 200 && idle.gap > 9 && !idle.hurt.length, idle);
  await fresh(t);
  const wait = await E(t.page, () => PASSBY(() => { LF.cast('b', 'crawler', 200, LF.H * 0.35); LF.bear('p', 200, LF.H * 0.7); LF.send('p', 0, -1); }, 7));
  check('...and a bear round a waiting crawler', wait.c === 'idle' && wait.cx === 200 && wait.by < 0.25 && wait.gap > 8 && !wait.hurt.length, wait);
  await fresh(t);
  const pals = await E(t.page, () => PASSBY(() => { LF.crawl('p', 200, LF.H * 0.6); LF.bear('b', 200, LF.H * 0.3); LF.G.bears[0].own = 'p'; LF.send('p', 0, 1); }, 4));
  check('your own two go round each other too', pals.c === 'crawl' && pals.b === 'walk' && pals.cy < 0.35 && pals.by > 0.5 && pals.gap > 9 && !pals.hurt.length, pals);
  await fresh(t);
  const pud = await E(t.page, () => {
    const G = LF.G; LF.bear('p', 40, LF.H * 0.62); LF.send('p', 1, 0); LF.step(1.2);
    LF.crawl('b', 100, LF.H * 0.42); const c = G.crawlers[0]; let t = 0, wet = false;
    while (c.st !== 'gone' && c.y < LF.H * 0.75 && t < 8) { LF.step(1 / 30); t += 1 / 30; wet = wet || G.puds.some(q => Math.hypot(q.x - c.x, q.y - c.y) < q.r); }
    return { c: c.st, y: +(c.y / LF.H).toFixed(2), x: c.x, wet, n: G.log.filter(e => e.type === 'neutralize').length };
  });
  check('its puddles do a crawler no harm: it walks straight through them', pud.c === 'crawl' && pud.y >= 0.75 && pud.x === 100 && pud.wet && pud.n === 0, pud);
  await fresh(t);
  const pool = await E(t.page, () => {   // each side's acid, in its way and then on its trail
    return ['b', 'p'].map(own => {
      LF.reset(7); const G = LF.G; G.wait = 0; G.phase = 'play'; G.gate = 0; LF.step(0.1);
      const y = LF.H * 0.6, add = (id, y, r) => G.acids.push({ id, own, x: 200, y, sx: 200, sy: y, t: 0, fly: 0, zone: 7, r, landed: true, crawl: true });
      LF.bear('p', 200, LF.H * 0.82); LF.send('p', 0, -1); const b = G.bears[0]; add(901, y, 40);
      let t = 0, inIt = false; while (b.y > y - 60 && t < 6) { LF.step(1 / 30); t += 1 / 30; inIt = inIt || Math.hypot(b.x - 200, b.y - y) < 20; }
      add(902, LF.H * 0.75, 30); LF.step(0.3);
      const n = G.b.walls.length + G.p.walls.length; LF.cast('p', 'wall', 200, y); LF.step(0.1);
      return { own, inIt, bear: b.st, x: b.x, left: G.acids.map(a => a.id), hp: b.hp === b.max, wall: G.b.walls.length + G.p.walls.length - n, neutral: G.log.filter(e => e.type === 'neutralize').length };
    });
  });
  check('it walks straight through acid, either side\'s, unharmed, and the acid stays', pool.every(q => q.inIt && q.bear === 'walk' && q.x === 200 && q.hp && q.left.includes(901) && !q.neutral), pool);
  check('...its puddles leave acid alone too, and still no wall can stand in it', pool.every(q => q.left.includes(902) && q.wall === 0), pool);
  check('no errors (crawlers and acid)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 4. stars, bombs and the laser ----------
if (want(4)) {
  const t = await arena(OWNED());
  await fresh(t);
  const trade = await E(t.page, () => {
    const G = LF.G; LF.bear('b', 200, LF.H * 0.3); const b = G.bears[0], hp = G.b.hp;
    LF.shoot('p', 200, LF.H * 0.8); LF.step(4);
    const one = { bear: b.st, left: b.hp, max: b.max, ion: b.ion, shots: G.shots.length, gone: G.log.filter(e => e.type === 'beargone').length };
    G.p.slots = G.p.slots.map(() => null); LF.shoot('p', 200, LF.H * 0.8); const d = G.shots[0]; let t = 0, left = null;
    while (t < 4 && G.shots.length) { LF.step(1 / 60); t += 1 / 60; if (b.st === 'gone' && left == null) left = d.hp; }
    return { one, bear: b.st, left, hp0: hp, hp: G.b.hp, how: G.log.filter(e => e.type === 'beargone').map(e => e.how), puds: G.puds.map(q => q.ion) };
  });
  check('a waiting bear stands a Salt Star of its level: the star is spent, the bear is left hurt and ionized', trade.one.bear === 'idle' && trade.one.left === 15 && trade.one.max === 65 && trade.one.ion === true && trade.one.shots === 0 && trade.one.gone === 0, trade.one);
  check('a second star breaks it, loses the health it had left and flies on into them for its full damage (their robot: double); its last splash and the puddle it came in are ionized', trade.bear === 'gone' && trade.left === 35 && trade.hp === trade.hp0 - 2 * 50 && trade.how.join() === '0' && trade.puds.length === 2 && trade.puds.every(Boolean), trade);
  await fresh(t);
  const strong = await E(t.page, () => {
    const G = LF.G, o = {}; G.p.lv.spear = 6; LF.bear('b', 200, LF.H * 0.3); const hp = G.b.hp;   // a much higher level star against a level 1 bear
    LF.shoot('p', 200, LF.H * 0.8); o.star = G.shots[0].dmg; LF.step(4); o.bears = G.bears.length; o.hurt = hp - G.b.hp;
    LF.reset(5); LF.manual(true); LF.bot(false); const g = LF.G; g.wait = 0; g.phase = 'play'; g.b.lv.bear = 6; LF.bear('b', 200, LF.H * 0.3); const b = g.bears[0], h2 = g.b.hp;   // and the other way round
    LF.shoot('p', 200, LF.H * 0.8); LF.step(4); o.tough = { st: b.st, lost: b.max - b.hp, max: b.max, hurt: h2 - g.b.hp }; return o;
  });
  check('a much stronger star goes straight through a weak bear, and hits them for its full damage', strong.star > 65 && strong.bears === 0 && strong.hurt === 2 * strong.star, strong);
  check('...and a strong bear loses only what the star does', strong.tough.st === 'idle' && strong.tough.lost === 50 && strong.tough.max > 100 && strong.tough.hurt === 0, strong.tough);
  await fresh(t);
  const walking = await E(t.page, () => {
    const G = LF.G; LF.bear('p', 200, LF.H * 0.75); LF.send('p', 0, -1); LF.step(0.5); const hp = G.p.hp;
    LF.shoot('b', 200, LF.H * 0.25); LF.step(4);
    const b = G.bears[0], n = G.puds.length, e = G.log.find(q => q.type === 'bearhit'), y0 = b.y; LF.step(0.5);
    return { st: b.st, left: b.hp, ion: b.ion, on: y0 - b.y > 10, shots: G.shots.length, hp0: hp, hp: G.p.hp, hits: !!e, trail: G.puds.every(q => q.ion), drips: G.puds.length > n };
  });
  check('their star hurts your walking bear: it walks on ionized, and all its water with it, old puddles and new', walking.st === 'walk' && walking.on && walking.left === 15 && walking.ion === true && walking.trail && walking.drips && walking.shots === 0 && walking.hits && walking.hp === walking.hp0, walking);
  await fresh(t);
  const spark = await E(t.page, () => {
    const G = LF.G; LF.battery('b', 250, LF.H * 0.3); LF.bear('b', 200, LF.H * 0.3); LF.step(0.5); const before = G.log.filter(e => e.type === 'discharge').length;
    LF.shoot('p', 200, LF.H * 0.8); LF.step(4);
    return { before, after: G.log.filter(e => e.type === 'discharge').length, bears: G.bears.length, cells: G.cells.length };
  });
  check('a star into a bear by a battery ionizes it, and that sets the battery off', spark.before === 0 && spark.after === 1 && spark.bears === 0 && spark.cells === 0, spark);
  await fresh(t);
  const cut = await E(t.page, () => {
    const G = LF.G, o = {}; LF.crawl('b', 200, LF.H * 0.32); let c = G.crawlers[0];
    LF.shoot('p', 200, LF.H * 0.8); LF.step(4); o.first = { st: c.st, shots: G.shots.length, them: G.b.hp };   // the same level
    G.b.slots = G.b.slots.map(() => null); LF.crawl('b', 200, LF.H * 0.32); c = G.crawlers[G.crawlers.length - 1]; c.hp = 25;   // a worn one
    G.p.slots = G.p.slots.map(() => null); LF.shoot('p', 200, LF.H * 0.8); const d = G.shots[0]; let t = 0, alive = null;
    while (t < 4 && G.b.hp === 250) { LF.step(1 / 60); t += 1 / 60; if (c.st === 'gone' && alive == null) { alive = G.shots.length; o.left = d.hp; } }
    return { ...o, crawler: c.st, starAfterCut: alive, hp: G.b.hp, log: G.log.filter(e => /pop|hit/.test(e.type)).map(e => e.type) };
  });
  // (these fly up the middle, so what gets through hits their robot, for double)
  check('a Salt Star takes out a crawler of its level, and is spent doing it', cut.first.st === 'gone' && cut.first.shots === 0 && cut.first.them === 250, cut.first);
  check('...one into a worn crawler breaks it, loses the health it had left, and flies on into them', cut.crawler === 'gone' && cut.starAfterCut === 1 && cut.left === 25 && cut.hp === 250 - 2 * 50 && cut.log.join() === 'crawlhit,pop,crawlhit,pop,hit', cut);
  await fresh(t);
  const two = await E(t.page, () => {
    const G = LF.G; LF.crawl('b', 200, LF.H * 0.25); G.b.slots = G.b.slots.map(() => null); LF.crawl('b', 205, LF.H * 0.4); for (const c of G.crawlers) c.hp = 20;
    LF.shoot('p', 200, LF.H * 0.8); LF.step(4);
    return { crawlers: G.crawlers.filter(c => c.st !== 'gone').length, hp: G.b.hp, cuts: G.log.filter(e => e.type === 'pop').length };
  });
  check('...even through two weak ones in a row', two.crawlers === 0 && two.cuts === 2 && two.hp === 150, two);
  await fresh(t);
  const fed = await E(t.page, () => {
    const G = LF.G; LF.crawl('b', 200, LF.H * 0.32); G.crawlers[0].charge = 0.6; G.crawlers[0].hp = 25;
    LF.shoot('p', 200, LF.H * 0.8); LF.step(4);
    return { pop: G.log.filter(e => e.type === 'pop').length, acids: G.acids.length, hp: G.b.hp };
  });
  check('a fed crawler it breaks still pops into acid, and the star still flies on through', fed.pop === 1 && fed.acids === 1 && fed.hp === 150, fed);
  await fresh(t);
  const bomb = await E(t.page, () => {
    const G = LF.G; LF.crawl('b', 200, LF.H * 0.32); const c = G.crawlers[0];
    LF.ball('p', 200, LF.H * 0.8); LF.step(4);
    return { crawler: c.st, left: c.hp, balls: G.shots.filter(d => d.el === 'ball').length, hp: G.b.hp };
  });
  check('a Bouncy Bomb is still spent on a crawler', bomb.crawler === 'crawl' && bomb.balls === 0 && bomb.hp === 250, bomb);
  await fresh(t);
  const bombBear = await E(t.page, () => {
    const G = LF.G; LF.bear('b', 200, LF.H * 0.3); LF.ball('p', 200, LF.H * 0.8); LF.step(4); const b = G.bears[0];
    return { st: b && b.st, lost: b && b.max - b.hp, ion: !!(b && b.ion), balls: G.shots.length, boom: G.log.some(e => e.type === 'boom' && e.on === 'bear'), hp: G.b.hp };
  });
  check('a Bouncy Bomb goes off on a bear for its damage, and leaves it plain water', bombBear.st === 'idle' && bombBear.lost === 20 && !bombBear.ion && bombBear.balls === 0 && bombBear.boom && bombBear.hp === 250, bombBear);
  await fresh(t);
  const laser = await E(t.page, () => {
    const G = LF.G; LF.bear('b', 200, LF.H * 0.3); LF.battery('p', 245, LF.H * 0.78); G.p.slots = G.p.slots.map(() => null); LF.laser('p', 200, LF.H * 0.75); LF.aim('p', 0, -1); LF.step(LF.CARDS.laser.charge + LF.CARDS.laser.beam + 0.5);
    return { bears: G.bears.length, zap: G.log.filter(e => e.type === 'zap').map(e => e.what), hp: G.b.hp, want: 250 - LF.STAND.k * Math.round(LF.CARDS.laser.lv[0] - LF.CARDS.bear.hp[0] / LF.CARDS.laser.kSpecimen) };   // (the beam burns specimens at three times its damage, so the bear soaks only that share of its health; the rest goes into their robot: double)
  });
  check('the Laser Cannon\'s beam boils a bear away, and what the bear didn\'t soak goes on to them', laser.bears === 0 && laser.zap.includes('bear') && laser.hp === laser.want, laser);
  check('no errors (stars, bombs, laser)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 5. by hand: drawing the W and swiping from the bear, real touches ----------
if (want(5)) {
  const t = await arena(OWNED());
  await fresh(t);
  const S = await E(t.page, () => ({ H: LF.H }));
  const scr = (x, y) => E(t.page, ([x, y]) => LF.toScreen(x, y), [x, y]);   // a board point on the screen, through the game's own camera (the 15° tilt)
  const W = await Promise.all(wPts(200, S.H * 0.74, 100, 55).map(p => scr(p.x, p.y)));
  await stroke(t, W, 320);
  await sleep(50);
  const drawn = await E(t.page, () => ({ bears: LF.G.bears.map(b => ({ own: b.own, st: b.st, x: +b.x.toFixed(0), y: +(b.y / LF.H).toFixed(3) })), slots: LF.G.p.slots.filter(Boolean).map(o => o.card), rej: LF.G.log.filter(e => e.type === 'reject').map(e => e.msg) }));
  check('drawing a W with a finger sets a Water Bear down where it was drawn', drawn.bears.length === 1 && drawn.bears[0].own === 'p' && drawn.bears[0].st === 'idle' && Math.abs(drawn.bears[0].x - 200) < 6 && Math.abs(drawn.bears[0].y - 0.74) < 0.03 && drawn.slots.join() === 'bear', drawn);
  const b0 = await E(t.page, () => { const b = LF.G.bears[0]; return { x: b.x, y: b.y }; });
  const from = await scr(b0.x, b0.y - 10), to = await scr(b0.x + 45, b0.y - 90);
  await stroke(t, Array.from({ length: 9 }, (_, i) => ({ x: from.x + (to.x - from.x) * i / 8, y: from.y + (to.y - from.y) * i / 8 })), 160, false);
  await sleep(40);
  await E(t.page, () => LF.step(0));
  await shot(t, 'bear-aim');
  const aiming = await E(t.page, () => ({ st: LF.G.bears[0].st, drawing: !!LF.drawing }));
  await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await sleep(50);
  const sent = await E(t.page, () => { const b = LF.G.bears[0]; return { st: b.st, ux: +b.ux.toFixed(2), uy: +b.uy.toFixed(2), bears: LF.G.bears.length, shots: LF.G.shots.length }; });
  check('while the finger drags from it, it still waits (its path is shown)', aiming.st === 'idle' && aiming.drawing, aiming);
  check('lifting the finger sends it off along the swipe, any angle', sent.st === 'walk' && Math.abs(sent.ux - 0.49) < 0.08 && Math.abs(sent.uy + 0.87) < 0.08 && sent.bears === 1 && sent.shots === 0, sent);
  await E(t.page, () => LF.step(1.6));
  await shot(t, 'bear-walking');
  const back = await E(t.page, async () => { LF.reset(8); LF.manual(true); LF.bot(false); LF.bear('p', 200, LF.H * 0.7); return true; });
  const b1 = await E(t.page, () => { const b = LF.G.bears[0]; return { x: b.x, y: b.y }; });
  const f1 = await scr(b1.x, b1.y - 10), t1 = await scr(b1.x - 10, b1.y + 70);
  await stroke(t, Array.from({ length: 8 }, (_, i) => ({ x: f1.x + (t1.x - f1.x) * i / 7, y: f1.y + (t1.y - f1.y) * i / 7 })), 140);
  await sleep(40);
  const bk = await E(t.page, () => { const b = LF.G.bears[0]; return { st: b.st, uy: +b.uy.toFixed(2), rej: LF.G.log.filter(e => e.type === 'reject').length }; });
  check('it can be sent backward too (toward your own end)', back && bk.st === 'walk' && bk.uy > 0.9 && bk.rej === 0, bk);
  const cool = await E(t.page, () => { LF.step(1); return LF.G.p.slots.filter(Boolean).map(o => o.card); });
  const W2 = await Promise.all(wPts(120, S.H * 0.8, 90, 50).map(p => scr(p.x, p.y)));
  await stroke(t, W2, 300); await sleep(40);
  const c2 = await E(t.page, () => ({ bears: LF.G.bears.length, txt: LF.G.texts.map(x => x.s).join('|') }));
  check('a second W while it cools does nothing (one of each card at a time)', cool.join() === 'bear' && c2.bears === 1, { cool, c2 });
  check('no errors (by hand)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();

  const u = await arena(BP_ONLY());
  await fresh(u);
  const S2 = await E(u.page, () => { const a = LF.toScreen(0, 0), b = LF.toScreen(LF.C.W, LF.H); return { x0: a.x, y0: a.y, sx: (b.x - a.x) / LF.C.W, sy: (b.y - a.y) / LF.H, H: LF.H }; });
  await stroke(u, wPts(200, S2.H * 0.74, 100, 55).map(p => ({ x: S2.x0 + p.x * S2.sx, y: S2.y0 + p.y * S2.sy })), 300); await sleep(50);
  const nb = await E(u.page, () => ({ bears: LF.G.bears.length, rej: LF.G.log.filter(e => e.type === 'reject').map(e => e.msg) }));
  check('with only its blueprint, a W says to create it in the Lab first', nb.bears === 0 && nb.rej.join() === 'Create the Bear in the Lab first', nb);
  await u.context.close();
}

// ---------- 6. the bot's bear: in the way of your stars, never wasted on your acid ----------
if (want(6)) {
  const t = await arena(OWNED());
  const runs = [];
  for (let s = 1; s <= 12; s++) {
    runs.push(await E(t.page, s => {
      LF.reset(s); LF.G.bot.sk = null; LF.manual(true); LF.bot(true); LF.G.wait = 0; LF.G.phase = 'play'; LF.G.bot.next = 99;
      LF.crawl('p', 200, LF.H * 0.86);
      let t = 0; const c = LF.G.crawlers[0];
      while (t < 7 && c.st !== 'gone') { LF.step(1 / 30); t += 1 / 30; }
      const L = LF.G.log; return { bear: L.filter(e => e.type === 'botcast' && e.kind === 'bear').length, hunt: L.filter(e => e.type === 'botcast' && e.kind === 'hunt').length };
    }, s));
  }
  check('the bot never sends a bear at your crawler (it would only walk round it): it hunts it with stars', runs.every(r => !r.bear) && runs.filter(r => r.hunt).length >= 3, runs.map(r => r.bear ? 'B' : r.hunt ? 'S' : '-').join(''));
  const acid = [];
  for (let s = 1; s <= 10; s++) {
    acid.push(await E(t.page, s => {
      LF.reset(s); LF.G.bot.sk = null; LF.manual(true); LF.bot(true); LF.G.wait = 0; LF.G.phase = 'play'; LF.G.bot.next = 99;
      const y = LF.H * 0.32; LF.G.acids.push({ id: 950, own: 'p', x: 150, y, sx: 150, sy: y, t: 0, fly: 0, zone: 7, r: 50, landed: true, crawl: true });
      LF.step(4);
      const L = LF.G.log;
      return L.filter(e => e.type === 'bear' && e.own === 'b').length;
    }, s));
  }
  check('the bot doesn\'t send water at your acid either', acid.every(n => !n), acid);
  const easy = await E(t.page, () => { LF.reset(2); LF.manual(true); LF.bot(true); LF.G.bot.sk = LFBotSkill.training(1); LF.G.wait = 0; LF.G.phase = 'play'; LF.crawl('p', 200, LF.H * 0.86); LF.step(6); return LF.G.log.filter(e => e.type === 'bear').length; });
  check('the gentlest bot (training game 1) never uses it', easy === 0, easy);
  const none = await E(t.page, () => { LF.reset(2); LF.G.bot.sk = null; LF.manual(true); LF.bot(true); LF.G.bot.deck.bear = false; LF.G.wait = 0; LF.G.phase = 'play'; LF.crawl('p', 200, LF.H * 0.86); LF.step(6); return LF.G.log.filter(e => e.type === 'bear').length; });
  check('nor does a bot without it in its deck', none === 0, none);
  // your star (or bomb) flies at a bot that answers everything it sees; o.wall: it may draw walls; o.worn: one stands in the way already, with that much health; o.sk: how it plays
  const guard = (s, o = {}) => E(t.page, ([s, o]) => {
    LF.reset(s); LF.manual(true); LF.bot(true); const G = LF.G; G.wait = 0; G.phase = 'play'; G.bot.next = 99;
    G.bot.sk = Object.assign(LFBotSkill.forPlayer(4200, 'balanced', 99), { block: 1, guard: 0, fumble: 0, play: null }, o.sk || {});   // (play: no way to play of its own, or it might send another bear as an attack once it has blocked)
    if (!o.wall) G.bot.deck.wall = false; if (o.bear === false) G.bot.deck.bear = false;
    if (o.worn) { LF.castWall('b', 'wall', 200, LF.H * 0.16); LF.step(0.5); G.b.walls[0].hp = o.worn; G.b.slots.fill(null); }
    LF[o.ball ? 'ball' : 'shoot']('p', 120 + s * 13, LF.H * 0.8, (200 - 120 - s * 13) / (LF.H * 0.7), -1);
    LF.step(5);
    const L = G.log, n = f => L.filter(f).length, gone = L.find(e => e.type === 'bearhit' && e.own === 'b');
    return { bear: n(e => e.type === 'botcast' && e.kind === 'bear'), wall: n(e => e.type === 'botcast' && e.kind === 'wall'), took: !!gone, hit: n(e => e.type === 'hit' && e.target === 'b'), block: n(e => e.type === 'block' && e.own === 'b') };
  }, [s, o]);
  const many = async o => { const a = []; for (let s = 1; s <= 12; s++) a.push(await guard(s, o)); return a; }, sum = (a, k) => a.filter(q => q[k]).length;
  const g1 = await many();
  check('with its wall out of the question, a skilled bot sends its bear at your star, and the bear stops it', sum(g1, 'bear') === 12 && sum(g1, 'took') >= 11 && sum(g1, 'hit') <= 1, g1.map(q => q.took ? 'T' : q.hit ? 'h' : '-').join(''));
  const g2 = await many({ wall: true });
  check('with both to hand it uses one or the other for a star, never both: mostly its wall, now and then its bear', g2.every(q => q.bear + q.wall === 1) && sum(g2, 'wall') > sum(g2, 'bear') && sum(g2, 'bear') >= 1, g2.map(q => q.bear ? 'B' : 'W').join(''));
  const g3 = await many({ worn: 50 });
  check('no bear is spent where a worn wall will still stop the star', sum(g3, 'bear') === 0 && sum(g3, 'block') === 12 && sum(g3, 'hit') === 0, g3.map(q => q.bear ? 'B' : q.block ? 'w' : 'h').join(''));
  const g4 = await many({ worn: 20 });
  check('one too worn to stop it gets a bear to help', sum(g4, 'bear') >= 10 && sum(g4, 'hit') <= 1, g4.map(q => (q.bear ? 'B' : '-') + (q.hit ? 'h' : '')).join(' '));
  const g5 = await many({ ball: true });
  check('it sends its bear at your bomb too', sum(g5, 'took') >= 8, g5.map(q => q.took ? 'T' : q.hit ? 'h' : '-').join(''));
  const g6 = (await many({ sk: { mirror: 0 } })).concat(await many({ bear: false })).concat(await many({ sk: { block: 0 } }));
  check('a bot that knows no such tricks, has no bear or misses its chance lets the star by', sum(g6, 'bear') === 0, sum(g6, 'bear'));
  const g7 = [];
  for (let s = 1; s <= 12; s++) g7.push(await E(t.page, s => { LF.reset(s); LF.manual(true); LF.bot(true); const G = LF.G; G.wait = 0; G.phase = 'play'; G.bot.next = 99; G.bot.sk = Object.assign(LFBotSkill.forPlayer(0, 'balanced', 99), { block: 1, fumble: 0, mirror: 1 }); G.bot.deck.wall = false; LF.shoot('p', 120 + s * 13, LF.H * 0.8, (80 - s * 13) / (LF.H * 0.7), -1); LF.step(6); return G.log.some(e => e.type === 'bearhit' && e.own === 'b'); }, s));
  check('a beginner bot\'s bears are as far off as its walls: your star often gets past', g7.filter(Boolean).length <= 10 && g7.filter(Boolean).length < sum(g1, 'took'), g7.map(q => q ? 'T' : '-').join(''));
  check('no errors (bot)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 7. saves, the chest and the Lab ----------
if (want(7)) {
  let t = await open(V5_DONE());
  const m = await E(t.page, () => ({ v: LF.ob.v, bp: LF.ob.bp.bear, own: LF.ob.own.bear, H: LF.ob.mats.H, O: LF.ob.mats.O, lv: LF.ob.lvl.bear, copies: LF.ob.copies }));
  // its 20 H and 12 O, the bear's 2 H + 1 O, and (v8: a card's copies are its atoms) the atoms of its crafted copies: 2 crawlers (1 H each), 2 hands (8 H each), 1 wall (2 O)
  const H0 = 20 + 2 + 2 * 1 + 2 * 8, O0 = 12 + 1 + 1 * 2;
  check('a finished v5 save gets the Water Bear\'s blueprint and its 2 H + 1 O', m.v === 9 && m.bp === 1 && !m.own && m.H === H0 && m.O === O0 && m.lv === 1 && m.copies === undefined, m);
  await tap(t, '.nv[data-go="build"]'); await sleep(400);
  const cell = await E(t.page, () => { const c = document.querySelector('.hcell[data-k="bear"]'); return c && { cls: c.className, img: !!c.querySelector('img,canvas,.hx') }; });
  check('the Lab shows it as a blueprint', cell && /s-bp/.test(cell.cls), cell);
  await tap(t, '.hcell[data-k="bear"] .hex'); await sleep(450);
  const bp = await E(t.page, () => ({ title: document.querySelector('#dpWrap h2,#dpWrap .dp-name,#dpName')?.textContent, rows: [...document.querySelectorAll('#dpFoot .dp-need li')].map(l => [l.dataset.m, l.querySelector('b').textContent, l.querySelector('small').textContent]), btn: document.getElementById('dpMake')?.textContent, dis: document.getElementById('dpMake')?.disabled,
    stats: [...document.querySelectorAll('.sg div')].map(d => d.innerText.replace(/\s+/g, ' ')), text: document.getElementById('dpWrap').innerText }));
  check('its panel: recipe H₂O (2 Hydrogen + 1 Oxygen) as have/need beside Craft Construct, ready to craft', JSON.stringify(bp.rows) === JSON.stringify([['H', `${H0}/2`, 'Hydrogen'], ['O', `${O0}/1`, 'Oxygen']]) && bp.btn === 'Craft Construct' && !bp.dis, bp);
  check('its stats and blurb say what it does', /Puddles last/.test(bp.stats.join('|')) && /W/.test(bp.text) && /ionizes it and its water/.test(bp.text), { stats: bp.stats, text: bp.text.slice(0, 400) });
  await shot(t, 'bear-panel-blueprint');
  await tap(t, '#dpMake'); await sleep(1500);
  const made = await E(t.page, () => ({ own: LF.ob.own.bear, H: LF.ob.mats.H, O: LF.ob.mats.O, saved: JSON.parse(localStorage.getItem('badchem-alpha2')).ob, cls: document.querySelector('.hcell[data-k="bear"]').className }));
  check('Craft Construct makes it yours, spending 2 H and 1 O (and it is saved)', made.own === 1 && made.H === H0 - 2 && made.O === O0 - 1 && made.saved.own.bear === 1 && made.saved.v === 9 && /s-own/.test(made.cls), { own: made.own, H: made.H, O: made.O, v: made.saved.v });
  await shot(t, 'bear-panel-owned');
  await t.page.reload(); await t.page.waitForFunction(() => window.LF && window.LF.G); await sleep(250);
  const again = await E(t.page, () => ({ v: LF.ob.v, H: LF.ob.mats.H, O: LF.ob.mats.O, own: LF.ob.own.bear }));
  check('loading the saved game again gives no second gift', again.v === 9 && again.H === H0 - 2 && again.O === O0 - 1 && again.own === 1, again);
  await tap(t, '.nv[data-go="home"]'); await sleep(300);
  await tap(t, '.nv[data-go="social"]'); await sleep(400); await tap(t, '#socS [data-act="practice"]'); await sleep(300);
  const ban = await E(t.page, () => ({ text: document.getElementById('banner').innerText.replace(/\s+/g, ' ').trim(), go: document.getElementById('banner').classList.contains('go') }));
  check('a battle starts with no title, card names or drawing hints over the arena', !ban.go && !/Bad Chemistry|Water Bear|W, aim|flick/.test(ban.text), ban);
  check('no errors (saves)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();

  t = await open(V5_MID());
  const mid = await E(t.page, () => ({ v: LF.ob.v, bp: LF.ob.bp.bear, H: LF.ob.mats.H, O: LF.ob.mats.O }));
  check('a v5 save partway through the old training: its blueprint and one recipe, like everyone\'s (training gives all nine now)', mid.v === 9 && mid.bp === 1 && mid.H === 18 && mid.O === 7, mid);
  const ch = await E(t.page, () => { LFProgress.dev.setLab(4); return { n: LFLabs.withCard('bear').n, bp: LF.ob.bp.bear, H: LF.ob.mats.H, O: LF.ob.mats.O }; });
  check('the Water Bear is one of the first clearance\'s, and comes once', ch.n === 1 && ch.bp === 1 && ch.H === 18, ch);
  await t.context.close();
}

// ---------- 8. a live duel between two phones: the bear is the same on both ----------
if (want(8)) {
  const host = await open(OWNED(), { peer: true });
  await tap(host, '.nv[data-go="social"]'); await sleep(400); await tap(host, '#socS [data-act="duel"]');   // Duel a friend opens from the Social tab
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
  check('two headless phones join a duel through an invite link', ok, { host: await E(host.page, () => [LF.net.role, LF.G.phase]), guest: await E(guest.page, () => [LF.net.role, LF.G.phase]) });
  if (ok) {
    const HH = await E(host.page, () => LF.H), GH = await E(guest.page, () => LF.H);
    await E(host.page, () => { LF.bot(false); });
    // the guest sets a bear down
    const cast = await E(guest.page, () => LF.bear('p', 120, LF.H * 0.74));
    await sleep(700);
    const h1 = await E(host.page, () => LF.G.bears.map(b => ({ own: b.own, st: b.st, x: +b.x.toFixed(0), y: +(b.y / LF.H).toFixed(3) })));
    const g1 = await E(guest.page, () => LF.G.bears.map(b => ({ own: b.own, st: b.st, x: +b.x.toFixed(0), y: +(b.y / LF.H).toFixed(3) })));
    check('the guest\'s W: its bear appears on the host\'s phone (their half, flipped)', cast && h1.length === 1 && h1[0].own === 'b' && h1[0].st === 'idle' && Math.abs(h1[0].x - 120) < 3 && Math.abs(h1[0].y - 0.26) < 0.03, { h1, HH, GH });
    check('...and stays one bear on the guest\'s phone, at the bottom', g1.length === 1 && g1[0].own === 'p' && g1[0].st === 'idle' && Math.abs(g1[0].y - 0.74) < 0.03, g1);
    // the guest sends it up and to the right
    const sent = await E(guest.page, () => LF.send('p', 0.5, -0.866));
    await sleep(600);
    const h2 = await E(host.page, () => { const b = LF.G.bears[0]; return b && { st: b.st, ux: +b.ux.toFixed(2), uy: +b.uy.toFixed(2) }; });
    const g2 = await E(guest.page, () => { const b = LF.G.bears[0]; return b && { st: b.st, y: +(b.y / LF.H).toFixed(3), x: +b.x.toFixed(0) }; });
    check('the guest\'s swipe sends it walking on the host (their up is the host\'s down)', sent && h2 && h2.st === 'walk' && Math.abs(h2.ux - 0.5) < 0.02 && Math.abs(h2.uy - 0.866) < 0.02, h2);
    check('...and on the guest\'s phone it walks up their screen', g2 && g2.st === 'walk' && g2.y < 0.72 && g2.x > 122, g2);
    await sleep(600);
    const sync = await Promise.all([E(host.page, () => { const b = LF.G.bears[0]; return b && { x: b.x, y: b.y / LF.H }; }), E(guest.page, () => { const b = LF.G.bears[0]; return b && { x: b.x, y: b.y / LF.H, puds: LF.G.puds.length }; })]);
    check('both phones agree where it is', sync[0] && sync[1] && Math.abs(sync[0].x - sync[1].x) < 14 && Math.abs((1 - sync[0].y) - sync[1].y) < 0.04 && sync[1].puds > 0, sync);
    // the host's crawler meets the guest's bear: they go round each other, on both phones
    await E(host.page, () => { const b = LF.G.bears[0]; LF.crawl('p', b.x + b.ux * 60, LF.H * 0.6); });
    await sleep(2500);
    const h3 = await E(host.page, () => ({ cw: LF.G.crawlers.filter(c => c.st === 'crawl').map(c => [c.x, c.y / LF.H]), b: LF.G.bears.map(b => b.st), n: LF.G.log.filter(e => e.type === 'neutralize').length }));
    const g3 = await E(guest.page, () => ({ cw: LF.G.crawlers.filter(c => c.st === 'crawl').map(c => [c.x, 1 - c.y / LF.H]), b: LF.G.bears.map(b => b.st) }));
    check('the host\'s crawler meets the guest\'s bear: neither is harmed on the host…', h3.cw.length === 1 && h3.b.join() === 'walk' && h3.n === 0, h3);
    check('…and both walk on, in the same places, on the guest\'s phone', g3.cw.length === 1 && g3.b.join() === 'walk' && Math.abs(g3.cw[0][0] - h3.cw[0][0]) < 14 && Math.abs(g3.cw[0][1] - h3.cw[0][1]) < 0.05, g3);
    await E(host.page, () => { LF.G.crawlers = []; });
    // the host's star hits the guest's bear: it stands it, hurt and ionized, on both phones; a second one breaks it
    const lead = () => E(host.page, () => {   // led, like a player would: where the star meets it on its way
      const b = LF.G.bears[0]; if (!b) return; const sx = clamp(b.x, 30, 370), sy = LF.H * 0.8, v = LF.C.shotSpeed * LF.H, bv = LF.CARDS.bear.speed * LF.H;
      let t = 0; for (let i = 0; i < 8; i++) t = Math.hypot(b.x + b.ux * bv * t - sx, b.y - 6 + b.uy * bv * t - sy) / v;
      const px = b.x + b.ux * bv * t, py = b.y - 6 + b.uy * bv * t, d = Math.hypot(px - sx, py - sy); LF.G.p.slots = LF.G.p.slots.map(() => null); LF.shoot('p', sx, sy, (px - sx) / d, (py - sy) / d);
      function clamp(v, a, z) { return Math.max(a, Math.min(z, v)); }
    });
    await lead(); await sleep(1800);
    const seen = p => E(p.page, () => LF.G.bears.map(b => ({ st: b.st, left: Math.round(b.hp / b.max * 100), ion: !!b.ion })));
    const hs = await seen(host), gs = await seen(guest), gt = await E(guest.page, () => LF.G.puds.filter(q => q.ion).length);
    check('the host\'s star hurts and ionizes the guest\'s bear, and both phones show the same health left', hs.length === 1 && gs.length === 1 && hs[0].left === 23 && gs[0].left === 23 && hs[0].ion && gs[0].ion && hs[0].st === 'walk' && gs[0].st === 'walk' && gt > 0, { hs, gs, gt });
    await lead(); await sleep(1800);
    const h4 = await E(host.page, () => ({ bears: LF.G.bears.length, how: LF.G.log.filter(e => e.type === 'beargone').map(e => e.how), hp: LF.G.b.hp }));
    const g4 = await E(guest.page, () => ({ bears: LF.G.bears.length, hp: LF.G.p.hp }));
    check('a second star breaks it, on both phones', h4.bears === 0 && g4.bears === 0, { h4, g4 });
    // the host's bear, seen from the guest
    await E(host.page, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); LF.bear('p', 280, LF.H * 0.7); LF.send('p', -0.6, -0.8); });
    await sleep(800);
    const g5 = await E(guest.page, () => LF.G.bears.map(b => ({ own: b.own, st: b.st, uy: +b.uy.toFixed(2), y: +(b.y / LF.H).toFixed(2) })));
    check('the host\'s bear shows on the guest\'s phone at the top, walking down at them', g5.length === 1 && g5[0].own === 'b' && g5[0].st === 'walk' && g5[0].uy > 0.7 && g5[0].y < 0.4, g5);
    await shot(guest, 'duel-guest');
    await shot(host, 'duel-host');
  }
  check('no errors on the host', host.errors.length === 0, host.errors.join(' | '));
  check('no errors on the guest', guest.errors.length === 0, guest.errors.join(' | '));
  await host.context.close(); await guest.context.close();
}

// ---------- 9. pictures to look at ----------
if (want(9) && SHOTS) {
  const t = await arena(OWNED());
  await fresh(t, 11);
  await E(t.page, () => {
    const G = LF.G; LF.castWall('p', 'wall', 150, LF.H * 0.62); LF.castWall('b', 'wall', 260, LF.H * 0.3); LF.step(1);
    LF.bear('p', 60, LF.H * 0.82); LF.send('p', 0.55, -0.83); LF.bear('b', 320, LF.H * 0.2);
    LF.crawl('b', 210, LF.H * 0.36);
    for (let i = 0; i < 120; i++) LF.step(1 / 60);
    G.p.slots = G.p.slots.map(() => null); LF.bear('p', 300, LF.H * 0.86);
    for (let i = 0; i < 30; i++) LF.step(1 / 60);
  });
  await shot(t, 'bear-scene');
  await E(t.page, () => { for (let i = 0; i < 40; i++) LF.step(1 / 60); });
  await shot(t, 'bear-scene-2');
  await t.context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
