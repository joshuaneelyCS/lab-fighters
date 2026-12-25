// Headless checks for the Gravity 8 Ball: its figure 8 (however sloppy, and nothing else read as one), its life (it pulls from the moment it is
// drawn, can be rolled, implodes), its pull (everything of the other side's near it ends up in one clump round it, overlapping fields capped, gone at once when it
// goes, and what it caught goes on as it was; its own side's things it never touches), what it does to every construct, exploits, the bot playing it, the Lab's card, a live duel, its
// light, and its sound (only while it rolls). Chrome headless shell, no windows.
// Usage: node tests/gravity-well.test.mjs [path/to/index.html] [screenshotDir]   (ONLY=1,3 runs just those sections)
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

const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'well'];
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
  if (ob !== undefined) await page.addInitScript(([s, muted]) => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); if (s) localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted, name: '', ob: s, sv: 2, pro: s.step === 'done' ? { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000, claimed: { lab1: 1 } } : undefined })); else localStorage.removeItem('badchem-alpha2'); } }, [ob, muted]);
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
// throw a bomb from (x, y) along (ux, uy) and run until it is gone; o.bnc: bounces it has left as it goes (2 when new: its health, in thirds, less the hit that sets it off)
const throwBomb = (t, x, y, ux, uy, o = {}) => E(t.page, ([x, y, ux, uy, o]) => {
  const G = LF.G, hp = [G.p.hp, G.b.hp], n0 = G.log.length;
  LF.ball('p', x, y * LF.H, ux, uy);   // y: a share of the arena's height
  const d = G.shots[G.shots.length - 1]; if (o.bnc != null) { d.bnc = o.bnc; d.hp = d.max * (o.bnc + 1) / (LF.CARDS.ball.bounces + 1); }
  const thirds = [Math.round(d.hp / d.max * 3)];   // its health bar, in thirds, as it goes
  let s = 0; const seen = new Set(); while (G.shots.includes(d) && s < 8) { LF.step(1 / 30, 30); s += 1 / 30; for (const q of G.texts) seen.add(q.s); const k = Math.round(d.hp / d.max * 3); if (k !== thirds[thirds.length - 1]) thirds.push(k); }   // the words that float up fade: gather them as they show
  const ev = G.log.slice(n0).filter(e => ['rebound', 'boom', 'hit'].includes(e.type)).map(e => e.type === 'rebound' ? 'bounce:' + e.on : e.type === 'boom' ? 'boom:' + e.on : 'hit:' + e.target);
  const boom = G.log.slice(n0).find(e => e.type === 'boom');
  return { ev, boom, gone: !G.shots.includes(d), dmg: d.dmg, me: hp[0] - G.p.hp, them: hp[1] - G.b.hp, texts: [...seen], thirds };
}, [x, y, ux, uy, o]);

// page-side helpers: free slots, an 8 Ball already pulling at (x, y), a star thrown from (x, y)
const HELP = () => { window.T8 = {
  free() { for (const s of ['p', 'b']) LF.G[s].slots = LF.G[s].slots.map(() => null); },
  well(s, x, y) { T8.free(); LF.well(s, x, y); return LF.G.wells[LF.G.wells.length - 1]; },
  open(s, x, y) { const K = LF.CARDS.well, w = T8.well(s, x, y); LF.roll(s, 1, 0, 0); w.st = 'open'; w.vx = w.vy = 0; w.x = x; w.y = y; w.t = K.arm + K.ramp + 0.01; return w; },
  star(s, x, y, ux, uy) { T8.free(); LF.shoot(s, x, y, ux, uy); return LF.G.shots[LF.G.shots.length - 1]; },
  bomb(s, x, y, ux, uy) { T8.free(); LF.ball(s, x, y, ux, uy); return LF.G.shots[LF.G.shots.length - 1]; },
  logs(type, n0 = 0) { return LF.G.log.slice(n0).filter(e => e.type === type); },
}; };
const setup = async t => { await fresh(t); await E(t.page, HELP); };

// ---------- 1. the figure 8, and nothing else read as one ----------
if (want(1)) {
  const t = await open(OWNED());
  await setup(t);
  const r = await E(t.page, () => {
    const W = LF.C.W, at = (s, x, y) => s.map(st => ({ ...st, pts: st.pts.map(p => ({ x: p.x + x, y: p.y + y })) }));
    const read = (strokes, side) => strokes.length === 1 ? (LF.gesture(strokes[0].pts, side).card || LF.gesture(strokes[0].pts, side).bad) : 'multi';
    const eights = [], others = {};
    for (let i = 0; i < 60; i++) { const s = (0.12 + 0.18 * (i % 7) / 6) * W; eights.push(read(at(LF.botEight(s), 200, 400), i % 2 ? 'p' : 'b')); }
    const P = LF.parts, kinds = { ball: () => LF.botO(0.14 * W), bear: () => LF.botW(0.145 * W), mirror: () => LF.botM(0.145 * W), hand: () => LF.botU(0.14 * W), laser: () => LF.botL(0.14 * W), battery: () => P.botBolt(0.11 * W), spear: () => P.botSpear(0, 0, 0.13 * W), wall: () => P.botSwipe(0.3 * W) };
    for (const [k, f] of Object.entries(kinds)) { others[k] = []; for (let i = 0; i < 30; i++) { const st = at(f(), 200, 400); others[k].push(st.length === 1 ? read(st, 'b') : st.map(q => LF.gesture(q.pts, 'b').card || 'x').join('+')); } }
    const tiny = read(at(LF.botEight(0.02 * W), 200, 400), 'p'), huge = read(at(LF.botEight(1.3 * W), 200, 400), 'p');
    return { eights, others, tiny, huge };
  });
  const bad8 = r.eights.filter(c => c !== 'well');
  check('every figure 8 the bot draws (upright and on its side, either way round) is an 8 Ball', bad8.length === 0, { bad: bad8 });
  const wrong = Object.entries(r.others).map(([k, a]) => [k, a.filter(c => c === 'well').length]).filter(([, n]) => n);
  check('no O, W, M, U, L, bolt, ^ or swipe is ever read as an 8', wrong.length === 0, wrong);
  check('...and they still read as themselves', ['ball', 'bear', 'mirror', 'hand', 'laser', 'battery'].every(k => r.others[k].filter(c => c === k).length >= 27), Object.fromEntries(Object.entries(r.others).map(([k, a]) => [k, a.filter(c => c === k).length])));
  const seen = await E(t.page, list => list.map(([k, strokes]) => [k, strokes.map(p => { const g = LF.gesture(p, 'p'); return g.card || g.bad || 'none'; })]), ['eight', ...Object.keys(WANT).filter(k => k !== 'eight')].map(k => [k, many(k, k === 'eight' ? 600 : 300)]));
  const share = Object.fromEntries(seen.map(([k, a]) => [k, +(a.filter(c => c === 'well').length / a.length).toFixed(3)]));
  check('600 hurried 8s by hand (ends that don\'t meet, lopsided, slanted, thin, small and tall): 98 in 100 or more are an 8 Ball', share.eight >= 0.98, share.eight);
  check('...and no other shape drawn by hand is, not even an S or a Z', Object.entries(share).every(([k, v]) => k === 'eight' || v <= 0.004), share);
  check('a tiny 8 is nothing; a huge one is "Too big"', r.tiny !== 'well' && r.huge === 'Too big', { tiny: r.tiny, huge: r.huge });
  check('no page errors (figure 8)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 2. its life: waits, rolled, pulls rolling and resting, implodes ----------
if (want(2)) {
  const t = await open(OWNED());
  await setup(t);
  const a = await E(t.page, () => {
    const K = LF.CARDS.well, G = LF.G, w = T8.well('p', 200, LF.H * 0.75); LF.step(0.1); const early = LF.wellOn(w); LF.step(0.2);
    const on = { st: w.st, on: LF.wellOn(w), pull: LF.wellPull(w.x + 30, w.y)[0], tl: w.tl };
    LF.step(K.life - 0.5); const still = G.wells.includes(w);
    LF.step(0.4); return { early, on, still, gone: T8.logs('wellgone').map(e => e.how), left: G.wells.length, life: K.life };
  });
  check('it pulls from the moment it is drawn: some of it within a tenth of a second, all of it within a third', a.early > 0.2 && a.on.st === 'idle' && a.on.on === 1 && a.on.pull < -100, a);
  check('never rolled, it pulls where it is for its whole life, then implodes', a.still && a.gone.join() === 'out' && a.left === 0 && a.life === 7, a);
  await setup(t);
  const b = await E(t.page, () => {
    const K = LF.CARDS.well, H = LF.H, w = T8.well('p', 200, H * 0.8), y0 = w.y;
    LF.roll('p', 0, -1, K.roll1 * H);
    const seen = { rollOn: 0, maxOn: 0, rest: null, out: null };
    for (let i = 0; i < 60 * (K.life + 0.5); i++) {
      LF.step(1 / 60, 60);
      const on = LF.G.wells.includes(w) ? LF.wellOn(w) : 0;
      if (w.st === 'roll') seen.rollOn = Math.max(seen.rollOn, on);
      seen.maxOn = Math.max(seen.maxOn, on);
      if (w.st === 'open' && seen.rest == null) seen.rest = { t: +w.t.toFixed(2), went: +(y0 - w.y).toFixed(1) };
    }
    const g = T8.logs('wellgone');
    return { D: K.roll1 * H, seen, gone: g.map(e => [e.how, e.t]), left: LF.G.wells.length, life: K.life, after: LF.wellPull(200, H * 0.4) };
  });
  check('rolled, it pulls as it rolls', b.seen.rollOn > 0.9, b.seen);
  check('...rolls as far as the flick said, then sits there', b.seen.rest && Math.abs(b.seen.rest.went - b.D) < 0.06 * b.D, { D: b.D, rest: b.seen.rest });
  check('...and implodes when its life is up, its pull gone everywhere', b.gone.length === 1 && b.gone[0][0] === 'out' && Math.abs(b.gone[0][1] - b.life) < 0.05 && b.left === 0 && b.after[0] === 0 && b.after[1] === 0, b);
  await setup(t);
  const c = await E(t.page, () => { const K = LF.CARDS.well, H = LF.H; T8.well('p', 200, H * 0.8); LF.roll('p', 0, -1, 50 * H); T8.well('p', 120, H * 0.8); LF.roll('p', 0, -1, 0); return T8.logs('roll').map(e => +(e.dist / H).toFixed(3)).concat([K.roll0, K.roll1]); });
  await setup(t);
  const late = await E(t.page, () => { const K = LF.CARDS.well, G = LF.G, w = T8.well('p', 200, LF.H * 0.8); LF.step(3); LF.roll('p', 0, -1, 0.2 * LF.H); LF.step(K.life - 3.2); const a = G.wells.includes(w); LF.step(0.4); return [a, G.wells.includes(w)]; });
  check('its one life runs from being set down, flicked early or late', late[0] && !late[1], late);
  await setup(t);
  const out = await E(t.page, () => {
    const G = LF.G, H = LF.H; T8.free(); LF.castWall('p', 'wall', 200, H * 0.66); T8.free(); LF.battery('p', 160, H * 0.78); LF.step(1.2); const w = T8.well('b', 200, H * 0.25); w.x = 200; w.y = H * 0.75; LF.step(1.8);
    const at = () => [G.p.walls[0], G.cells[0]].map(o => Math.round(Math.hypot((o.x1 == null ? o.x : (o.x1 + o.x2) / 2) - w.x, o.y - w.y))), y0 = w.y, near = at(); LF.roll('b', 0, -1, 0.2 * H); LF.step(1.5);
    return { near, went: (y0 - w.y) / H, bumps: T8.logs('wellbump').length };
  });
  check('flicked out of what it has gathered, it isn\'t held back by it: it rolls all the way', out.near.every(v => v < 32) && Math.abs(out.went - 0.2) < 0.01 && out.bumps === 0, out);
  check('no flick rolls it further than its longest roll, or less than its shortest', c[0] === c[3] && c[1] === c[2], c);
  check('no page errors (life)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 3. the pull: shape, limits, overlapping fields ----------
if (want(3)) {
  const t = await open(OWNED());
  await setup(t);
  const r = await E(t.page, () => {
    const K = LF.CARDS.well, sh = [], n = 200;
    for (let i = 0; i <= n + 10; i++) sh.push(LF.wellShape(i / n));
    const outside = sh.slice(Math.ceil(K.core * n), n + 1); let mono = true; for (let i = 1; i < outside.length; i++) if (outside[i] > outside[i - 1] + 1e-9) mono = false;
    let jump = 0; for (let i = 1; i < sh.length; i++) jump = Math.max(jump, Math.abs(sh[i] - sh[i - 1]));
    const H = LF.H, w1 = T8.open('p', 200, H * 0.5);
    const one = []; for (let d = 0; d <= 90; d += 3) { const [ax, ay] = LF.wellPull(200 + d, H * 0.5); one.push(Math.hypot(ax, ay)); }
    T8.open('b', 205, H * 0.5); T8.open('p', 195, H * 0.52);
    let most = 0, nan = false;
    for (let x = 100; x <= 300; x += 2) for (let y = H * 0.4; y <= H * 0.6; y += 2) { const [ax, ay] = LF.wellPull(x, y); if (!isFinite(ax) || !isFinite(ay)) nan = true; most = Math.max(most, Math.hypot(ax, ay)); }
    const mid = LF.wellPull(200, H * 0.5);
    return { zero: sh[0], core: sh[Math.round(K.core * n)], edge: sh[n], beyond: sh[n + 5], mono, jump: +jump.toFixed(3), one: Math.max(...one), pk: w1.pk, max: K.max * H, most, nan, mid, n: LF.G.wells.length };
  });
  check('no pull at its very middle, the most at its core\'s edge, none at or past its reach', r.zero === 0 && Math.abs(r.core - 1) < 1e-6 && r.edge === 0 && r.beyond === 0, r);
  check('stronger the nearer it is (outside its core), with no sudden jumps', r.mono && r.jump < 0.05, { mono: r.mono, jump: r.jump });
  check('one 8 Ball pulls at most its level\'s strength', r.one <= r.pk + 1e-6, { one: r.one, pk: r.pk });
  check('three overlapping fields add up, but never past the most any pull can be (no runaway)', r.n === 3 && r.most <= r.max + 1e-6 && r.most > r.pk && !r.nan, r);
  check('no page errors (pull)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 4. stars: caught and held close in, let go as it implodes; one thrown straight at it hits it ----------
if (want(4)) {
  const t = await open(OWNED());
  await setup(t);
  const r = await E(t.page, () => {
    const K = LF.CARDS.well, H = LF.H, G = LF.G;
    const fly = (d, until) => { const tr = []; let n = 0; while (G.shots.includes(d) && n < 60 * 8 && !until(d)) { LF.step(1 / 60, 60); n++; tr.push([d.x, d.y, Math.hypot(d.vx, d.vy)]); } return tr; };
    // stars past it, near and far: every one of the other side's ends up going round close to the ball, harming nothing, until it implodes; then each flies on the way it was going
    const held = [];
    for (const s of ['p', 'b']) for (const off of [-85, -50, -25, 30, 60, 90]) {
      G.shots = []; G.wells = []; G.p.hp = G.p.max; G.b.hp = G.b.max; const n0 = G.log.length, w = T8.open(s === 'p' ? 'b' : 'p', 200, H * 0.5), dir = s === 'p' ? -1 : 1, d = T8.star(s, 200 + off, H * (0.5 - dir * 0.2), 0, dir), v0 = Math.hypot(d.vx, d.vy);
      let lo = 9, hi = 0; const step = t => { for (let i = 0; i < t * 60; i++) { LF.step(1 / 60, 60); const v = Math.hypot(d.vx, d.vy) / v0; lo = Math.min(lo, v); hi = Math.max(hi, v); } };
      step(3.5); let far = 0; for (let i = 0; i < 90; i++) { LF.step(1 / 60, 60); far = Math.max(far, Math.hypot(d.x - w.x, d.y - w.y)); }
      const on = G.shots.includes(d), hurt = T8.logs('wellhit', n0).length, way = [d.ux, d.uy], a = Math.atan2(d.y - w.y, d.x - w.x); w.t = K.life - 1e-4; LF.step(1 / 60, 60); LF.step(1 / 60, 60);
      const gone = !G.wells.includes(w), free = [Math.hypot(d.vx, d.vy) / v0, d.ux * way[0] + d.uy * way[1], Math.abs(d.ux * Math.cos(a) + d.uy * Math.sin(a)), d.uy * dir]; held.push({ s, off, far: Math.round(far), on, hurt, lo: +lo.toFixed(2), hi: +hi.toFixed(2), gone, free: free.map(v => +v.toFixed(2)) });
    }
    // its own side's star, the same way past: it flies on as if there were no ball
    const own = []; for (const off of [-85, -30, 0, 25, 60]) { G.shots = []; G.wells = []; G.p.hp = G.p.max; G.b.hp = G.b.max; T8.open('p', 200, H * 0.5); const d = T8.star('p', 200 + off, H * 0.7, 0, -1), v0 = d.vy, x0 = d.x; LF.step(0.8); own.push([+(d.x - x0).toFixed(3), +(d.vy - v0).toFixed(3), !!d.caught]); }
    // the other side's star into it: it takes the star's hit and stands; the next one breaks it
    G.shots = []; G.wells = []; const n4 = G.log.length, w4 = T8.open('p', 200, H * 0.5), hp0 = w4.hp;
    const e1 = T8.star('b', 200, H * 0.2, 0, 1); fly(e1, () => T8.logs('wellhit').length > 0);
    const h1 = T8.logs('wellhit')[0], stood = G.wells.includes(w4) && w4.st !== 'gone';
    const e2 = T8.star('b', 200, H * 0.2, 0, 1); fly(e2, () => T8.logs('wellhit').length > 1);
    const h2 = T8.logs('wellhit')[1], how = T8.logs('wellgone', n4).map(e => e.how);
    return { held, own,
      hp0, h1: h1 && { dmg: h1.dmg, hp: h1.hp, broke: h1.broke }, stood, h2: h2 && { broke: h2.broke }, how, slack: K.slack, fast: K.fast };
  });
  check('a star of the other side\'s passing anywhere near is caught: it ends up close round the ball and stays there', r.held.every(q => q.on && q.far <= 26), r.held);
  check('...doing the ball no harm, its speed between the slowest and the fastest a pull allows', r.held.every(q => !q.hurt && q.lo >= r.slack - 0.01 && q.hi <= r.fast + 0.01), r.held);
  check('when the 8 Ball implodes, each flies off the way it was circling just then, at its own speed', r.held.every(q => q.gone && Math.abs(q.free[0] - 1) < 0.01 && q.free[1] > 0.95 && q.free[2] < 0.35), r.held);
  check('...which is any way at all, not back on its old one', r.held.some(q => q.free[3] < 0.5) && new Set(r.held.map(q => Math.round(q.free[3] * 4))).size > 2, r.held.map(q => q.free[3]));
  check('its own side\'s stars it leaves alone: they fly straight through', r.own.every(q => q[0] === 0 && q[1] === 0 && !q[2]), r.own);
  check('the other side\'s star hits it for its damage, and it stands one of its own level', r.h1 && r.h1.dmg === 50 && !r.h1.broke && r.stood, r);
  check('...the next one breaks it, and it collapses', r.h2 && r.h2.broke && r.how.join() === 'broke', r);
  check('no page errors (stars)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 5. bombs, crawlers, bears; anchored things stay put; a beam destroys it ----------
if (want(5)) {
  const t = await open(OWNED());
  await setup(t);
  const bomb = await E(t.page, () => {
    const H = LF.H, path = withWell => { LF.reset(3); const G = LF.G; G.bot.sk = null; LF.manual(true); LF.bot(false); G.wait = 0; G.phase = 'play';
      if (withWell) T8.open('b', 200, H * 0.5);
      const d = T8.bomb('p', 150, H * 0.85, 0, -1); let n = 0, mx = 0; while (G.shots.includes(d) && n < 60 * 14) { LF.step(1 / 60, 60); n++; mx = Math.max(mx, Math.abs(d.x - 150)); }
      return { mx: +mx.toFixed(1), ev: G.log.filter(e => ['rebound', 'boom'].includes(e.type)).map(e => e.type + ':' + e.on) }; };
    return { plain: path(false), pulled: path(true) };
  });
  check('a bomb is caught too, and once it is let go it still flies on and goes off as ever', bomb.plain.mx < 0.5 && bomb.pulled.mx > 10 && bomb.pulled.ev.some(e => e.startsWith('boom')), bomb);
  await setup(t);
  const hitb = await E(t.page, () => { const H = LF.H, w = T8.open('p', 200, H * 0.5), d = T8.bomb('b', 200, H * 0.2, 0, 1); let n = 0; while (LF.G.shots.includes(d) && n < 300 && !T8.logs('rebound').length) { LF.step(1 / 60, 60); n++; } return T8.logs('rebound').map(e => e.on); });
  check('the other side\'s bomb comes off the 8 Ball like a wall', hitb[0] === 'well', hitb);
  await setup(t);
  const crawl = await E(t.page, () => {
    const H = LF.H, run = withWell => { LF.reset(3); const G = LF.G; G.bot.sk = null; LF.manual(true); LF.bot(false); G.wait = 0; G.phase = 'play';
      LF.CARDS.wall.lifeOn = false; T8.free(); LF.castWall('b', 'wall', 120, H * 0.28); LF.step(1.2);
      const wl = G.b.walls[0], w = withWell ? T8.open('b', 188, H * 0.6) : null;
      T8.free(); LF.crawl('p', 120, H * 0.82, [0, -1]); const c = G.crawlers[G.crawlers.length - 1];
      let n = 0, mx = 0, near = 0; while (n < 60 * 16 && c.st === 'crawl') { LF.step(1 / 60, 60); n++; mx = Math.max(mx, Math.abs(c.x - 120)); if (w && w.st !== 'gone' && w.t > LF.CARDS.well.life - 1.5) near = Math.max(near, Math.hypot(c.x - w.x, c.y - w.y)); }
      return { mx: +mx.toFixed(1), st: c.st, wid: c.wid, wall: wl.id, near: Math.round(near) }; };
    return { plain: run(false), pulled: run(true) };
  });
  check('a crawler is dragged in and held there, walking but going nowhere', crawl.plain.mx < 0.5 && crawl.pulled.mx > 40 && crawl.pulled.near > 0 && crawl.pulled.near < 60, crawl);
  check('...and once it is let go it steers back and still reaches the wall it was sent at', crawl.pulled.wid === crawl.pulled.wall && crawl.pulled.st !== 'crawl', crawl.pulled);
  await setup(t);
  const bear = await E(t.page, () => {
    const H = LF.H, G = LF.G, K = LF.CARDS.well, w = T8.open('b', 180, H * 0.7);
    T8.free(); LF.bear('p', 120, H * 0.82); LF.send('p', 0, -1); const b = G.bears[G.bears.length - 1];
    let n = 0, mx = 0, close = 1e9; while (n < 60 * 4 && b.st === 'walk') { LF.step(1 / 60, 60); n++; mx = Math.max(mx, Math.abs(b.x - 120)); if (G.wells.includes(w)) close = Math.min(close, Math.hypot(b.x - w.x, b.y - w.y)); w.t = Math.min(w.t, K.life - 0.5); }
    return { mx: +mx.toFixed(1), st: b.st, end: Math.round(Math.hypot(b.x - w.x, b.y - w.y)), close: +close.toFixed(1), need: K.r + LF.CARDS.bear.size * 0.8 * 0.7 };
  });
  check('a water bear is dragged in to it and held, and never onto the ball itself', bear.mx > 4 && bear.end < 40 && bear.close >= bear.need - 0.5, bear);
  await setup(t);
  const standing = side => E(t.page, side => {   // what stands and waits, all of it yours; the 8 Ball side's
    const H = LF.H, G = LF.G, K = LF.CARDS.well, pos = () => JSON.stringify([G.p.walls, G.b.walls, G.mirrors, G.cells, G.lasers, G.hands].map(a => a.map(o => [o.x, o.y, o.x1, o.x2].map(v => v == null ? null : +v.toFixed(2)))).concat([G.shots.filter(d => d.staged).map(d => [d.x, d.y]), G.crawlers.map(c => [c.x, c.y]), G.bears.map(b => [b.x, b.y])]));
    T8.free(); LF.castWall('p', 'wall', 200, H * 0.62); T8.free(); LF.mirror('p', 150, H * 0.5); T8.free(); LF.battery('b', 250, H * 0.45); T8.free(); LF.hand('p', 240, H * 0.56);
    T8.free(); LF.laser('b', 160, H * 0.42); T8.free(); LF.well('b', 0, 0); G.wells.pop();   // (a slot's worth)
    T8.free(); LF.crawl('p', 230, H * 0.6, null); T8.free(); LF.bear('p', 170, H * 0.58); T8.free(); LF.G.p.slots = LF.G.p.slots.map(() => null); LF.cast && 0;
    const d = T8.free() || (LF.shoot ? null : null);
    for (const o of [...G.cells, ...G.lasers, ...G.mirrors, ...G.hands, ...G.crawlers, ...G.bears]) o.own = 'p';
    LF.step(1.3); const before = pos(), far = () => [...G.p.walls, ...G.b.walls, ...G.mirrors, ...G.cells, ...G.lasers, ...G.hands, ...G.crawlers, ...G.bears].map(o => Math.hypot((o.x1 == null ? o.x : (o.x1 + o.x2) / 2) - 200, o.y - H * 0.52)), f0 = far();
    const w = T8.open(side, 200, H * 0.52); for (let i = 0; i < 120; i++) { LF.step(1 / 60, 60); w.t = Math.min(w.t, K.life - 0.5); }
    const f1 = far(); return { closer: f0.map((v, i) => +(v - (f1[i] == null ? 0 : f1[i])).toFixed(1)), f0: f0.map(Math.round), f1: f1.map(Math.round), same: before === pos() };
  }, side);
  const still = await standing('b');
  check('walls, mirrors, batteries, cannons, hands, and crawlers and bears still waiting to be sent are all dragged toward it (but the mirror, which touches it already, and the wall, right at the edge of its reach)', still.closer.length === 7 && still.closer.slice(0, 2).every(v => v >= 0) && still.closer.slice(2).every(v => v > 3), still);
  const still2 = {};
  for (const own of ['b', 'p']) {
    await setup(t);
    still2[own === 'b' ? 'theirs' : 'own'] = await E(t.page, own => {   // all of it yours; the ball theirs, then your own
      const H = LF.H, G = LF.G, K = LF.CARDS.well, put = (k, x, fy) => { T8.free(); LF.cast('p', k, x, H * fy); };
      put('wall', 200, 0.62); put('tree', 90, 0.7); put('battery', 130, 0.79); put('laser', 270, 0.79); put('mirror', 300, 0.7); put('crawler', 200, 0.82); put('bear', 250, 0.66); put('spear', 150, 0.66); if (own === 'p') put('hand', 330, 0.78);
      LF.step(0.6); const all = () => Object.fromEntries([['wall', G.p.walls.find(w => w.el === 'wall')], ['tree', LF.treeOf('p')], ['battery', G.cells[0]], ['laser', G.lasers[0]], ['mirror', G.mirrors[0]], ['crawler', G.crawlers[0]], ['bear', G.bears[0]], ['star', G.shots[0]], ['hand', G.hands[0]]].filter(q => q[1]).map(([k, o]) => [k, [o.x1 == null ? o.x : (o.x1 + o.x2) / 2, o.y]]));
      const a = all(), w = T8.open(own, 200, H * 0.72); for (let i = 0; i < 120; i++) { LF.step(1 / 60, 60); w.t = Math.min(w.t, K.life - 0.5); }
      const b = all(); return Object.fromEntries(Object.keys(a).map(k => [k, b[k] ? +Math.hypot(b[k][0] - a[k][0], b[k][1] - a[k][1]).toFixed(1) : 'gone']));
    }, own);
  }
  check('what stands on the floor, and what waits to be sent, is dragged toward the other side\'s 8 Ball: walls, trees, batteries, cannons, mirrors, crawlers, bears, stars', ['wall', 'tree', 'battery', 'laser', 'mirror', 'crawler', 'bear', 'star'].every(k => still2.theirs[k] > 3), still2);
  check('...and its own side\'s stays exactly where it is, hands and all', Object.keys(still2.own).length === 9 && Object.values(still2.own).every(v => v === 0), still2);
  await setup(t);
  const mine = await standing('p');
  check('...and your own 8 Ball moves none of your own things: not a wall, mirror, battery, cannon, hand, crawler or bear', mine.same && mine.closer.length === 7 && mine.closer.every(v => v === 0), mine);
  await setup(t);
  const own = await E(t.page, () => {   // ...nor what of yours flies, walks, rolls or waits through it, a bag of puffs, a croaker, a beam; switched on in the balance, it does
    const H = LF.H, K = LF.CARDS.well, out = {}, again = () => { LF.reset(3); const G = LF.G; G.bot.sk = null; LF.manual(true); LF.bot(false); G.wait = 0; G.phase = 'play'; return G; };
    let G = again(); let w = T8.open('p', 230, H * 0.5); const d = T8.star('p', 200, H * 0.75, 0, -1); let mx = 0; for (let i = 0; i < 200 && G.shots.includes(d); i++) { LF.step(1 / 60, 60); mx = Math.max(mx, Math.abs(d.x - 200)); } out.star = mx;
    G = again(); w = T8.open('p', 230, H * 0.5); const q = T8.bomb('p', 200, H * 0.75, 0, -1); mx = 0; for (let i = 0; i < 120 && G.shots.includes(q); i++) { LF.step(1 / 60, 60); if (q.y > H * 0.2) mx = Math.max(mx, Math.abs(q.x - 200)); } out.bomb = mx;
    for (const [k, go] of [['crawler', () => LF.crawl('p', 160, H * 0.72, [0, -1])], ['bear', () => { LF.bear('p', 160, H * 0.72); LF.send('p', 0, -1); }]]) { G = again(); w = T8.open('p', 200, H * 0.55); T8.free(); go(); const c = k === 'bear' ? G.bears[0] : G.crawlers[0]; mx = 0; for (let i = 0; i < 180; i++) { LF.step(1 / 60, 60); mx = Math.max(mx, Math.abs(c.x - 160)); } out[k] = mx; }
    for (const k of ['puffs', 'frog', 'spear', 'ball', 'well']) { G = again(); T8.free(); LF.cast('p', k, 160, H * 0.62); LF.step(0.5); const e = LF.heavies()[0], x = e.x, y = e.y; w = T8.open('p', 210, H * 0.62); if (k === 'well') { const o = G.wells[0]; o.st = 'idle'; } for (let i = 0; i < 60; i++) LF.step(1 / 60, 60); const z = LF.heavies().find(q => q.o === e.o); out[k] = z ? Math.hypot(z.x - x, z.y - y) : 'gone'; }
    out.beam = LF.wellPull(230, H * 0.62, { own: 'p', lv: 1 }, 'laser').slice(0, 2); out.theirs = LF.wellPull(230, H * 0.62, { own: 'b', lv: 1 }, 'laser')[0];
    K.mine = true; out.on = LF.wellPull(230, H * 0.62, { own: 'p', lv: 1 }, 'laser')[0]; K.mine = false;
    return out;
  });
  check('...nor anything else of yours: stars, bombs, crawlers and bears go through it as if it weren\'t there, a bag of puffs, a croaker, a waiting star, bomb or 8 Ball stays put, and no beam bends', ['star', 'bomb', 'crawler', 'bear', 'puffs', 'frog', 'spear', 'ball', 'well'].every(k => own[k] < 0.5) && own.beam.every(v => v === 0) && own.theirs < -50, own);
  check('...unless the balance says it should', own.on === own.theirs, own);
  await setup(t);
  const beam = await E(t.page, () => {
    const H = LF.H, G = LF.G; T8.free(); LF.battery('b', 200, H * 0.1); T8.free(); LF.laser('b', 200, H * 0.16); LF.step(0.3); LF.aim('b', 0, 1);
    const w = T8.open('p', 200, H * 0.6); let n = 0; while (n < 60 * 9 && !T8.logs('wellgone').length) { LF.step(1 / 60, 60); n++; if (w.st !== 'gone') w.t = Math.min(w.t, LF.CARDS.well.life - 0.5); }
    const fired = G.log.some(e => /fire|beam/.test(e.type));
    return { how: T8.logs('wellgone').map(e => e.how), fired };
  });
  check('a laser beam is not bent: it goes straight through the field and destroys the 8 Ball', beam.how.join() === 'beam', beam);
  check('no page errors (constructs)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 6. exploits and odd cases ----------
if (want(6)) {
  const t = await open(OWNED());
  await setup(t);
  const r = await E(t.page, () => {
    const H = LF.H, G = LF.G, K = LF.CARDS.well, bad = [];
    const ok = o => isFinite(o.x) && isFinite(o.y) && isFinite(o.vx || 0) && isFinite(o.vy || 0);
    // a star dead on its middle, standing still: nothing divides by zero
    const w = T8.open('p', 200, H * 0.5), d = T8.star('p', 200, H * 0.5, 0, -1); d.x = w.x; d.y = w.y; LF.step(0.5); if (!ok(d)) bad.push('centre');
    // two 8 Balls rolled at each other: they knock apart, never one inside the other
    G.shots = []; G.wells = []; T8.well('p', 120, H * 0.7); LF.roll('p', 1, 0, K.roll1 * H); T8.well('p', 280, H * 0.7); LF.roll('p', -1, 0, K.roll1 * H);
    let closest = 1e9; for (let i = 0; i < 120; i++) { LF.step(1 / 60, 60); const [a, b] = G.wells; if (a && b) closest = Math.min(closest, Math.hypot(a.x - b.x, a.y - b.y)); }
    // they meet as pool balls do: head on, the one that rolled stops and the one that stood goes off at nearly its speed, and can still be flicked; a glancing hit sends them apart
    const meet = (dx, own = 'p') => { G.wells = []; const n0 = G.log.length, q = T8.well(own, 200, H * 0.62); T8.well('p', 200 - dx, H * 0.85); const p = G.wells[1]; LF.roll('p', 0, -1, K.roll1 * H); let v = null; for (let i = 0; i < 90 && !v; i++) { LF.step(1 / 60, 60); const e = T8.logs('wellmeet', n0)[0]; if (e) v = e; } const st = [q.st, p.st], y0 = q.y; LF.step(1.4); return { v: v && v.v, a: v && v.a, b: v && v.b, st, went: +(y0 - q.y).toFixed(0), can: q.st, hp: [q.hp, p.hp] }; };
    const full = meet(0), glance = meet(12);
    G.wells = []; T8.well('p', 200, H * 0.7); const q = G.wells[0]; T8.well('p', 200, H * 0.88); LF.roll('p', 0, -1, K.roll1 * 0.7 * H); LF.step(1.8); const waits = [q.st, !!q.kn, q.y < H * 0.7 - 2, LF.roll('p', 1, 0, 0.1 * H) && q.st];
    // rolled into a wall: it comes off it, never through
    G.wells = []; T8.free(); LF.castWall('p', 'wall', 200, H * 0.6); LF.step(1.2); const wl = G.p.walls[0];
    T8.well('p', 200, H * 0.8); LF.roll('p', 0, -1, K.roll1 * H); let through = false; for (let i = 0; i < 120; i++) { LF.step(1 / 60, 60); const q = G.wells[0]; if (q && q.y < wl.y - 6) through = true; }
    const bump = T8.logs('wellbump').map(e => e.on);
    // rolled hard at your own end and the side: it stays in the arena
    G.wells = []; G.p.walls = []; T8.well('p', 380, H * 0.6); LF.roll('p', 0.7, 0.7, K.roll1 * H); let outside = false;
    for (let i = 0; i < 150; i++) { LF.step(1 / 60, 60); const q = G.wells[0]; if (q && (q.x < K.r - 0.01 || q.x > LF.C.W - K.r + 0.01 || q.y > H - LF.C.base)) outside = true; if (q && !ok(q)) bad.push('roll'); }
    // the bot can't throw a 3rd well while its two slots are spent: a slot each, like any card
    G.wells = []; T8.free(); let n = 0; for (let i = 0; i < 8; i++) if (LF.well('p', 60 + i * 40, H * 0.7)) n++;
    return { full, glance, waits, bad, closest: +closest.toFixed(1), need: 2 * K.r, through, bump, outside, n, slots: G.p.slots.length };
  });
  check('a star dead on its middle: no runaway numbers', r.bad.length === 0, r.bad);
  check('two 8 Balls rolled into each other knock apart, never overlap', r.closest >= r.need - 1, r);
  check('head on, the one that rolled stops dead and the other goes off with its speed, as pool balls do', r.full.v > 100 && Math.abs(r.full.a[1]) < 0.06 * r.full.v && -r.full.b[1] > 0.9 * r.full.v && r.full.went > 20 && r.full.hp.every(h => h > 0), r.full);
  check('...hit off its middle they go apart at an angle, nothing lost across the line between them', r.glance.a[0] * r.glance.b[0] < 0 && Math.abs(r.glance.a[0] + r.glance.b[0]) < 2 && r.glance.b[1] < -20, r.glance);
  check('...and one that was still waiting for its flick still has it', r.waits[2] && r.waits[1] === false && r.waits[3] === 'roll', r.waits);
  check('one rolled into a wall comes off it, never through it', !r.through && r.bump.includes('thing'), r);
  check('rolled hard into a corner, it stays in the arena', !r.outside, r);
  check('each 8 Ball takes a slot like any card: no more than the slots there are', r.n <= r.slots, r);
  check('no page errors (exploits)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 7. the bot plays it ----------
if (want(7)) {
  const t = await open(OWNED());
  await setup(t);
  const r = await E(t.page, () => {
    LF.reset(21); LF.G.bot.sk = null; LF.manual(true); LF.bot(true); LF.G.wait = 0; LF.G.phase = 'play';
    for (const k of Object.keys(LF.G.bot.deck)) LF.G.bot.deck[k] = k === 'well';
    LF.G.bot.deck.wall = false;
    for (let i = 0; i < 120 && LF.G.phase === 'play'; i++) { LF.G.p.hp = LF.G.p.max; LF.G.b.hp = LF.G.b.max; LF.step(0.5); if (i % 6 === 0) { T8.free(); LF.shoot('p', 120 + (i % 4) * 50, LF.H * 0.85, 0, -1); } }
    const L = LF.G.log;
    return { casts: L.filter(e => e.type === 'botcast' && e.kind === 'well').length, wells: L.filter(e => e.type === 'well' && e.own === 'b').length, rolls: L.filter(e => e.type === 'roll' && e.own === 'b').length, fizz: L.filter(e => e.type === 'wellgone' && e.own === 'b' && e.how === 'fizzle').length, miss: L.filter(e => e.type === 'botmiss').map(e => e.bad) };
  });
  check('the bot draws 8s that the recognizer takes, and rolls them out', r.casts >= 1 && r.wells >= 1 && r.rolls >= r.wells - 1 && r.fizz === 0, r);
  check('no page errors (bot)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 8. the Lab: its card and panel ----------
if (want(8)) {
  const t = await open(OWNED());
  await tap(t, '.nv[data-go="build"]'); await sleep(400);
  const cell = await E(t.page, () => { const c = document.querySelector('.hcell[data-k="well"]'); return c && { cls: c.className, img: !!c.querySelector('img.hx-pic') }; });
  check('the Lab shows the Gravity 8 Ball, its card the owner\'s picture in the hex frame', cell && cell.img, cell);
  if (cell) {
    await tap(t, '.hcell[data-k="well"] .hex'); await sleep(450);
    const p = await E(t.page, () => ({ stats: [...document.querySelectorAll('.sg div')].map(d => d.innerText.replace(/\s+/g, ' ')), text: document.getElementById('dpWrap').innerText }));
    check('its panel: what it does, in its rows and words', /Field/.test(p.stats.join('|')) && /Pulls for/.test(p.stats.join('|')) && /8/.test(p.text), { stats: p.stats, text: p.text.slice(0, 300) });
    await shot(t, 'well-panel');
  }
  check('no page errors (Lab)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 9. a live duel: both phones see the same 8 Ball, and the same pull ----------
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
    // the guest draws an 8 and rolls it up the arena
    await E(guest.page, () => { T8.well('p', 200, LF.H * 0.8); });
    await sleep(300);
    await E(guest.page, () => LF.roll('p', 0.2, -1, LF.CARDS.well.roll1 * LF.H));
    await sleep(1800);
    const hw = await E(host.page, () => LF.G.wells.map(w => ({ own: w.own, st: w.st, x: +w.x.toFixed(1), y: +(LF.H - w.y).toFixed(1) })));
    const gw = await E(guest.page, () => LF.G.wells.map(w => ({ own: w.own, st: w.st, x: +w.x.toFixed(1), y: +w.y.toFixed(1) })));
    check('the guest\'s 8 Ball rolls on the host too, and comes to rest in the same place on both phones', hw.length === 1 && gw.length === 1 && hw[0].own === 'b' && gw[0].own === 'p' && hw[0].st === 'open' && gw[0].st === 'open' && Math.abs(hw[0].x - gw[0].x) < 3 && Math.abs(hw[0].y - gw[0].y) < 3, { hw, gw });
    // the host's star flies past it: bent the same on both phones
    await E(guest.page, () => { window.__xs = []; window.__iv = setInterval(() => { const d = LF.G.shots.find(q => q.own === 'b' && !q.staged); if (d) window.__xs.push(+d.x.toFixed(1)); }, 30); });
    const sx = await E(host.page, () => { const w = LF.G.wells[0]; T8.free(); LF.shoot('p', w.x - 50, LF.H * 0.2, 0, 1); return w.x - 50; });
    await sleep(2600);
    const hs = await E(host.page, () => LF.G.log.filter(e => e.type === 'hit' || e.type === 'wellhit').map(e => e.type));
    const xs = await E(guest.page, () => { clearInterval(window.__iv); return window.__xs; });
    check('the host\'s star is pulled toward it on the guest\'s phone too', xs.length > 5 && Math.max(...xs) - sx > 8, { sx, max: Math.max(...xs), n: xs.length, hs });
    await sleep(Math.max(0, 7200 - 4400));   // (7 s from the roll)
    await sleep(1200);
    const hl = await E(host.page, () => LF.G.wells.length), gl = await E(guest.page, () => LF.G.wells.length);
    check('...and it implodes on both phones', hl === 0 && gl === 0, { hl, gl });
    await shot(guest, 'duel-guest-well');
    // the guest rolls one into the host's: they knock, and end up in the same places on both phones, without a jump on the guest's
    await E(host.page, () => { T8.well('p', 200, LF.H * 0.6); });
    await sleep(300);
    await E(guest.page, () => { T8.well('p', 196, LF.H * 0.66); window.__js = []; let last = {}; window.__iv = setInterval(() => { for (const w of LF.G.wells) { const q = last[w.id], t = performance.now(); if (q) window.__js.push(Math.hypot(w.x - q[0], w.y - q[1]) - 450 * (t - q[2]) / 1000); last[w.id] = [w.x, w.y, t]; } }, 16); });
    await sleep(400);
    await E(guest.page, () => LF.roll('p', 0, -1, LF.CARDS.well.roll1 * LF.H));
    await sleep(2600);
    const see = flip => E(flip ? host.page : guest.page, flip => ({ met: LF.G.log.filter(e => e.type === 'wellmeet').length, at: LF.G.wells.map(w => [w.id, +(w.x).toFixed(1), +(flip ? LF.H - w.y : w.y).toFixed(1), w.st, !!w.kn]).sort((a, b) => a[0] - b[0]) }), flip);
    const a1 = await see(true), b1 = await see(false), jump = await E(guest.page, () => { clearInterval(window.__iv); return +Math.max(...window.__js).toFixed(1); });
    check('the guest\'s 8 Ball knocks the host\'s: both phones show the same knock, and the same places after it', a1.met >= 1 && b1.met >= 1 && a1.at.length === 2 && b1.at.length === 2 && a1.at.every((q, i) => Math.hypot(q[1] - b1.at[i][1], q[2] - b1.at[i][2]) < 4 && q[3] === b1.at[i][3]), { host: a1, guest: b1 });
    check('...and neither ball jumps about on the guest\'s phone', jump < 14, jump);
  }
  check('no errors on the host', host.errors.length === 0, host.errors.join(' | '));
  check('no errors on the guest', guest.errors.length === 0, guest.errors.join(' | '));
  await host.context.close(); await guest.context.close();
}

// ---------- 10. in the 3D arena: its field is light, the floor bends round it, it implodes in light ----------
if (want(10)) {
  const t = await open(OWNED(), { query: '?a3' });
  await E(t.page, () => { LF.showScr('arena'); LF.reset(3, true); LF.manual(true); LF.bot(false); });
  await t.page.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 60000 });
  await E(t.page, HELP);
  const frames = n => E(t.page, n => new Promise(ok => { let i = 0; const f = () => ++i < n ? requestAnimationFrame(f) : ok(); requestAnimationFrame(f); }), n);
  await E(t.page, () => { LF.reset(5); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; LF.G.gate = 0; });
  await frames(3);
  const f0 = await E(t.page, () => LF.arena3d().info.fx);
  await E(t.page, () => { T8.well('p', 200, LF.H * 0.6); LF.step(0.3); LF.roll('p', 0, -1, LF.CARDS.well.roll0 * LF.H); LF.step(1.2); });
  await frames(3);
  const f1 = await E(t.page, () => ({ fx: LF.arena3d().info.fx, gl: LF.arena3d().on, things: LF.arena3d().info.things }));
  await shot(t, 'well-3d');
  await E(t.page, () => { const w = LF.G.wells[0]; w.t = LF.CARDS.well.life - 0.01; LF.step(1 / 60, 60); LF.step(0.1); });
  await frames(3);
  const f2 = await E(t.page, () => ({ fx: LF.arena3d().info.fx, imp: LF.G.fx.filter(q => q.kind === 'implode' && q.gl).length }));
  await shot(t, 'well-3d-implode');
  check('in the 3D arena its field is light on the floor (no drawn circle), the ball a model', f1.gl && f1.fx.flats >= f0.flats + 1 && f1.fx.quads > f0.quads, { f0, f1 });
  check('...and it implodes in light', f2.imp >= 1 && f2.fx.flats >= 1, f2);
  check('no page errors (3D: its shaders compile)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 11. the clump: everything near it, at once, ends up in one heap round it ----------
if (want(11)) {
  const t = await open(OWNED());
  await setup(t);
  const r = await E(t.page, () => {
    const out = [], H = LF.H, G0 = LF.G;
    for (const [bl, ol] of [[1, 1], [7, 12]]) for (const k of ['wall', 'laser', 'mirror', 'battery', 'spear', 'ball', 'crawler', 'bear', 'frog']) for (const [dx, dy] of [[-70, -40], [20, -85]]) {
      LF.reset(3); const G = LF.G; G.bot.sk = null; LF.manual(true); LF.bot(false); G.wait = 0; G.phase = 'play'; G.p.lv.well = bl; for (const q in G.b.lv) G.b.lv[q] = ol; for (const q of Object.values(LF.CARDS)) q.lifeOn = q.pOn = q === LF.CARDS.well;
      T8.free(); LF.cast('b', k, 200 + dx, H * 0.43 + dy); LF.step(0.6); const w = T8.well('p', 200, H * 0.52); w.y = H * 0.43;
      const e = () => LF.heavies().find(e => e.o.own === 'b'), d = () => { const q = e(); return q ? Math.round(Math.hypot(q.x - w.x, q.y - w.y)) : null; }, a = d(); LF.step(5); out.push([k, bl + 'v' + ol, a, d()]);
    }
    return out;
  });
  const loose = r.filter(([, , a, z]) => z == null || z > 46 || z >= a);
  check('walls, cannons, mirrors, batteries, stars, bombs, crawlers, bears and croakers set down in its field all end up against it, from levels above its own too', loose.length === 0, { loose, all: r.map(q => q.join(' ')).join(', ') });
  check('no page errors (clump)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 12. its sound: heard while it rolls, and no longer ----------
if (want(12)) {
  const t = await open(OWNED(), { muted: false });
  await t.page.waitForFunction(() => LF.sounds().roll, null, { timeout: 15000 });   // (wakes the audio, as a touch would)
  await setup(t); await E(t.page, () => LF.showScr('arena'));
  const r = await E(t.page, async () => {
    const H = LF.H, G = LF.G, K = LF.CARDS.well, p = () => LF.wellRolls.playing, wait = ms => new Promise(r => setTimeout(r, ms)), out = {};
    T8.well('p', 200, H * 0.8); LF.step(0.5); out.placed = p(); LF.roll('p', 0, -1, 0.4 * H); LF.step(0.1); out.rolling = p(); await wait(400); LF.step(0.1); out.still = p();
    LF.step(2); out.st = G.wells[0].st; out.stopped = p();
    G.wells = []; T8.well('p', 200, H * 0.8); LF.roll('p', 0, -1, 0.4 * H); LF.step(0.1); out.again = p(); G.wells[0].t = K.life - 0.01; LF.step(0.05); out.left = G.wells.length; out.gone = p(); out.n = LF.wellRolls.n;
    return out;
  });
  check('set down it makes no rolling sound; flicked, it does, as long as it rolls', r.placed === 0 && r.rolling === 1 && r.still === 1 && r.n === 2, r);
  check('...and the sound ends as it stops', r.st === 'open' && r.stopped === 0, r);
  check('...and at once if the ball is gone', r.again === 1 && r.left === 0 && r.gone === 0, r);
  check('no page errors (sound)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

console.log(`\n${pass} passed, ${fail} failed`);
await browser.close();
process.exit(fail ? 1 : 0);
