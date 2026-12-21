// Headless checks for mirrors you can turn, salt stars against glass and water, walls cutting water, and lesson 5's counter-bounce:
// dragging a mirror's end turns it and a beam leaves at its angle; a beam goes on mirror to mirror, as often as it meets one; salt stars crack the other side's mirror, then shatter it
// and flies on; it ionizes the other side's water the moment it touches it, and all of a water bear's water when it takes the bear out;
// the lesson teaches turning a bounced beam away with your own mirror; and a live duel between two headless phones agrees on all of it.
// Chrome headless shell, real touch events, no windows.
// Usage: node tests/mirror.test.mjs [path/to/index.html] [screenshotDir]   (ONLY=2,3 runs just those sections; PLAYWRIGHT_CORE=… points at playwright-core)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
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
  await page.evaluate(() => {   // a cannon goes down only inside one of your batteries' rings: each of these tests' cannons gets one beside it (a beam passes batteries by)
    LF.laserB = (s, x, y) => { const f = LF.G[s], free = () => { f.slots = f.slots.map(() => null); }; free(); LF.battery(s, x + (x < 195 ? 30 : -30), y + 6); free(); return LF.laser(s, x, y); };
  });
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
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery'];
const all = v => Object.fromEntries(KS.map(k => [k, v]));
const OWNED = () => ({ v: 7, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false,
  mats: { Na: 20, Cl: 20, Si: 6, O: 12, H: 20, F: 4, C: 10, Ag: 4, Li: 3 }, copies: all(0), lvl: all(1), own: all(1), bp: all(1) });
const arena = async ob => {
  const t = await open(ob);
  if (await E(t.page, () => LFProgress.tutorialDone())) { await tap(t, '.nv[data-go="social"]'); await sleep(400); await tap(t, '#socS [data-act="practice"]'); }   // past training, practice starts from the Social tab
  else await E(t.page, () => LF.tutStart());
  await sleep(200);
  await E(t.page, () => { LF.manual(true); LF.bot(false); });
  return t;
};
const fresh = (t, s = 3) => E(t.page, s => { LF.reset(s); LF.G.bot.sk = null; LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; }, s);
// a finger on the end of one of your mirrors, swept round its middle to deg degrees (on screen: + is clockwise)
async function turnBy(t, deg, i = 0) {
  const g = await E(t.page, i => { const m = LF.G.mirrors.filter(m => m.own === 'p')[i]; return { x: m.x, y: m.y, r: m.w / 2 + 3, a0: m.a || 0 }; }, i);
  const pts = []; for (let k = 0; k <= 14; k++) { const a = g.a0 + (deg * Math.PI / 180 - g.a0) * k / 14; pts.push({ x: g.x + g.r * Math.cos(a), y: g.y + g.r * Math.sin(a) }); }
  await stroke(t, await E(t.page, pts => pts.map(p => LF.toScreen(p.x, p.y)), pts), 320);
}
const deg = m => m ? +(m.a * 180 / Math.PI).toFixed(1) : null;

// ---------- 1. turning a mirror: drag one of its ends round ----------
if (want(1)) {
  const t = await arena(OWNED());
  await fresh(t, 3);
  const m0 = await E(t.page, () => { LF.mirror('p', 200, LF.H * 0.68); LF.step(0.3); const m = LF.G.mirrors[0]; return { a: m.a, n: LF.G.mirrors.length, slots: LF.G.p.slots.filter(Boolean).length }; });
  check('a new mirror stands level', m0.n === 1 && m0.a === 0, m0);
  await turnBy(t, 30);
  const m1 = await E(t.page, () => { LF.step(0.05); const G = LF.G; return { a: +(G.mirrors[0].a * 180 / Math.PI).toFixed(1), set: !!G.mirrors[0].set, turns: G.log.filter(e => e.type === 'turn'), drawing: !!LF.drawing, mirrors: G.mirrors.length, shots: G.shots.length, walls: G.p.walls.length, lasers: G.lasers.length, slots: G.p.slots.filter(Boolean).length }; });
  check('dragging its end round turns it, to where the finger went (30°)', Math.abs(m1.a - 30) < 3 && !m1.drawing, m1);
  check('...and makes nothing: no card, no wall, no slot used', m1.mirrors === 1 && m1.shots === 0 && m1.walls === 0 && m1.lasers === 0 && m1.slots === m0.slots, m1);
  check('the turn is logged', m1.turns.length === 1 && Math.abs(m1.turns[0].a - 30) < 3, m1.turns);
  check('...and that was its one turn: letting go locks it', m1.set === true, m1);
  await turnBy(t, -25);
  const m2 = await E(t.page, () => { LF.step(0.05); const G = LF.G; return { a: +(G.mirrors[0].a * 180 / Math.PI).toFixed(1), turns: G.log.filter(e => e.type === 'turn').length, drawing: !!LF.drawing,
    made: G.shots.length + G.p.walls.length + G.lasers.length + G.mirrors.length - 1 }; });
  check('a mirror turns once: dragging it again leaves it where it was (30°)', Math.abs(m2.a - 30) < 3 && m2.turns === 1 && !m2.drawing, m2);
  check('...and that drag draws nothing either', m2.made === 0, m2);
  const m3 = await E(t.page, () => { const G = LF.G; G.p.slots = G.p.slots.map(() => null); G.p.cool = {}; LF.mirror('p', 120, LF.H * 0.78); LF.step(0.3); return G.mirrors.filter(m => m.own === 'p').length; });
  await turnBy(t, 90, 1);
  const m4 = await E(t.page, () => { const m = LF.G.mirrors.filter(m => m.own === 'p')[1]; return { a: +(m.a * 180 / Math.PI).toFixed(1), set: !!m.set, turn: LF.CARDS.mirror.turn, first: +(LF.G.mirrors[0].a * 180 / Math.PI).toFixed(1) }; });
  check('a new mirror gets its own one turn: all the way round to standing straight up (90°), nothing skipped', m3 === 2 && m4.turn === 90 && Math.abs(Math.abs(m4.a) - 90) < 3 && m4.set && Math.abs(m4.first - 30) < 3, m4);
  const fold = await E(t.page, () => { const m = LF.G.mirrors[0], o = []; for (const d of [0, 45, -45, 135, -150, 200, 95, 89, -91]) { LF.turnMirror(m, d * Math.PI / 180); o.push(+(m.a * 180 / Math.PI).toFixed(1)); } return o; });
  check('turned half a circle it turns beams the same: it goes whichever way round is nearest (never flipping over), and nothing clamps it', JSON.stringify(fold) === JSON.stringify([0, 45, -45, -45, 30, 20, 95, 89, 89]), fold);
  // the bot's mirror can't be grabbed; a stroke away from yours still draws
  const other = await E(t.page, () => { LF.G.mirrors.splice(1, 1); LF.G.p.slots = LF.G.p.slots.map(() => null); LF.G.b.slots = LF.G.b.slots.map(() => null); LF.mirror('b', 200, LF.H * 0.3); LF.turnMirror(LF.G.mirrors[0], 0); return LF.G.mirrors.length; });
  const sw = await E(t.page, () => [LF.toScreen(80, LF.H * 0.82), LF.toScreen(320, LF.H * 0.82)]);
  await stroke(t, [sw[0], { x: (sw[0].x + sw[1].x) / 2, y: sw[0].y }, sw[1]], 250);
  const after = await E(t.page, () => ({ walls: LF.G.p.walls.length, a: LF.G.mirrors.map(m => +(m.a * 180 / Math.PI).toFixed(1)) }));
  check('a stroke away from your mirror still draws (a swipe: a wall)', other === 2 && after.walls === 1 && after.a.every(a => a === 0), after);
  await shot(t, 'mirror-turned');
  check('no errors (turning)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 2. a beam off a turned mirror: it leaves at the mirror's angle ----------
if (want(2)) {
  const t = await arena(OWNED());
  const run = (seed, a) => E(t.page, ([seed, a]) => {
    LF.reset(seed); LF.G.bot.sk = null; LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play';
    const G = LF.G, H = LF.H, free = s => { G[s].slots = G[s].slots.map(() => null); };
    free('p'); LF.mirror('p', 200, H * 0.62); LF.turnMirror(G.mirrors[0], a * Math.PI / 180);
    free('b'); LF.laserB('b', 200, H * 0.2); LF.aim('b', 0, 1);
    const c = G.lasers[0], legs = LF.beamPath(c.x, c.y, c.ux, c.uy, c).map(L => ({ ux: +L.ux.toFixed(3), uy: +L.uy.toFixed(3), x1: +L.x1.toFixed(1), y1: +L.y1.toFixed(1), end: L.end, stop: L.stop }));
    const hp = [G.p.hp, G.b.hp];
    LF.step(LF.CARDS.laser.charge + LF.CARDS.laser.beam + 0.4);
    return { legs, hurt: [hp[0] - G.p.hp, hp[1] - G.b.hp], reflects: G.log.filter(e => e.type === 'reflect').length, mirrors: G.mirrors.length, hit: G.log.filter(e => e.type === 'hit').map(e => ({ t: e.target, x: e.x, back: e.back })), base: LF.C.base, H, W: LF.C.W };
  }, [seed, a]);
  const lv = await run(11, 0);
  check('level, it bounces the beam straight back at whoever fired it', lv.legs.length === 2 && lv.legs[1].uy === -1 && lv.hurt[0] === 0 && lv.hurt[1] > 0 && lv.hit[0].back === true, lv);
  check('...and is still standing: a mirror turns every beam that meets it', lv.mirrors === 1 && lv.reflects === 1, lv);
  const r45 = await run(12, 45);
  check('turned 45°, it sends a beam that came straight at you off to the side: nobody is hit', r45.legs.length === 2 && Math.abs(r45.legs[1].ux - 1) < 0.01 && Math.abs(r45.legs[1].uy) < 0.01 && r45.legs[1].end === 'edge' && r45.hurt[0] === 0 && r45.hurt[1] === 0, r45);
  const m45 = await run(13, -45);
  check('turned -45°, off the other side', m45.legs.length === 2 && Math.abs(m45.legs[1].ux + 1) < 0.01 && m45.hurt.every(v => v === 0), m45);
  const r10 = await run(14, 10), ex = Math.cos(-70 * Math.PI / 180), ey = Math.sin(-70 * Math.PI / 180);
  const xEnd = 200 + ex * (r10.H * 0.62 - r10.base) / -ey;
  check('turned 10°, it goes back up at 20° off straight (the angle it came in, mirrored about its face) and lands to the side', Math.abs(r10.legs[1].ux - ex) < 0.01 && Math.abs(r10.legs[1].uy - ey) < 0.01 && r10.hurt[1] > 0 && Math.abs(r10.hit[0].x - xEnd) < 3, { r10, xEnd });
  // a turned mirror is narrower to a straight beam: just past its end, the beam slips by
  const by = await E(t.page, () => {
    const G = LF.G, H = LF.H, o = {};
    for (const a of [0, 60]) {
      LF.reset(15); LF.manual(true); LF.bot(false); G.wait = 0;
      const g = LF.G; g.phase = 'play'; g.p.slots = g.p.slots.map(() => null); LF.mirror('p', 200, H * 0.62); LF.turnMirror(g.mirrors[0], a * Math.PI / 180);
      const w = g.mirrors[0].w; o[a] = { w, legs: LF.beamPath(200 + w / 2 - 4, H * 0.2, 0, 1).length };
    }
    return o;
  });
  check('level, a beam near its end bounces; turned 60°, the same beam slips past it', by[0].legs === 2 && by[60].legs === 1, by);
  // the aim line follows the mirror: turn it while their laser charges and the bounce moves with it
  const live = await E(t.page, () => {
    LF.reset(16); LF.manual(true); LF.bot(false); const G = LF.G; G.wait = 0; G.phase = 'play'; const H = LF.H;
    G.p.slots = G.p.slots.map(() => null); G.b.slots = G.b.slots.map(() => null);
    LF.mirror('p', 200, H * 0.62); LF.laserB('b', 200, H * 0.2); LF.aim('b', 0, 1); LF.step(1);
    const c = G.lasers[0], m = G.mirrors[0], before = LF.beamPath(c.x, c.y, c.ux, c.uy, c)[1];
    LF.turnMirror(m, 30 * Math.PI / 180); LF.step(0.1);
    const after = LF.beamPath(c.x, c.y, c.ux, c.uy, c)[1];
    return { before: [+before.ux.toFixed(2), +before.uy.toFixed(2)], after: [+after.ux.toFixed(2), +after.uy.toFixed(2)] };
  });
  check('turning it while their laser charges swings the line it will bounce along', live.before.join() === '0,-1' && Math.abs(live.after[0] - 0.87) < 0.02 && Math.abs(live.after[1] + 0.5) < 0.02, live);
  // a second mirror on the bounce's way turns it again: a beam goes on mirror to mirror
  const stop = await E(t.page, () => {
    LF.reset(17); LF.manual(true); LF.bot(false); const G = LF.G; G.wait = 0; G.phase = 'play'; const H = LF.H, free = s => { G[s].slots = G[s].slots.map(() => null); };
    free('b'); LF.mirror('b', 200, H * 0.3); LF.turnMirror(G.mirrors[0], -8 * Math.PI / 180);   // theirs, turned: your beam comes back down at an angle
    free('p'); LF.laserB('p', 200, H * 0.78); LF.aim('p', 0, -1);
    const c = G.lasers[0], legs = LF.beamPath(c.x, c.y, c.ux, c.uy, c), L = legs[1], y = H * 0.7, x = L.x0 + L.ux * (y - L.y0) / L.uy;
    free('p'); LF.mirror('p', x, y); LF.turnMirror(G.mirrors.find(m => m.own === 'p'), 25 * Math.PI / 180);
    const path = LF.beamPath(c.x, c.y, c.ux, c.uy, c).map(L => [+L.ux.toFixed(2), +L.uy.toFixed(2), L.m ? L.m.own : null, L.end]);
    const hp = [G.p.hp, G.b.hp]; LF.step(LF.CARDS.laser.charge + LF.CARDS.laser.beam + 0.4);
    const r = G.log.filter(e => e.type === 'reflect');
    return { at: [+x.toFixed(1), +(y / H).toFixed(2)], path, reflects: r.map(e => e.own), hurt: [hp[0] - G.p.hp, hp[1] - G.b.hp], mirrors: G.mirrors.length };
  });
  check('your beam off their turned mirror, then into your own: it turns again and goes on (no limit to how often a beam bounces)', stop.reflects.join() === 'b,p' && stop.path.length >= 3 && stop.path[0][2] === 'b' && stop.path[1][2] === 'p' && stop.mirrors === 2 && stop.hurt[0] === 0, stop);
  // two level mirrors, one above the other on the beam's line: it goes back and forth between them until it fades, hurting nobody
  const pong = await E(t.page, () => {
    LF.reset(20); LF.manual(true); LF.bot(false); const G = LF.G; G.wait = 0; G.phase = 'play'; const H = LF.H, free = s => { G[s].slots = G[s].slots.map(() => null); };
    free('b'); LF.mirror('b', 200, H * 0.3); free('p'); LF.mirror('p', 200, H * 0.86); free('p'); LF.laserB('p', 200, H * 0.72); LF.aim('p', 0, -1);
    const c = G.lasers[0], legs = LF.beamPath(c.x, c.y, c.ux, c.uy, c).length, hp = [G.p.hp, G.b.hp];
    LF.step(LF.CARDS.laser.charge + LF.CARDS.laser.beam + 0.4);
    return { legs, cap: LF.CARDS.laser.legs, hurt: [hp[0] - G.p.hp, hp[1] - G.b.hp], mirrors: G.mirrors.length };
  });
  check('between two level mirrors the beam goes back and forth until it fades: nobody hurt', pong.legs === pong.cap && pong.hurt.every(v => v === 0) && pong.mirrors === 2, pong);
  // bank your beam off your own turned mirror: the bot reads only where your cannon points (it sees no aim line), so the bank catches it out
  const bank = await E(t.page, () => {
    LF.reset(19); const G = LF.G, H = LF.H; LF.manual(true); G.wait = 0; G.phase = 'play';
    G.bot.sk = Object.assign({}, LF.prog.SK0, { mirror: 1, think: 0, fumble: 0, react0: 0.3 }); G.bot.deck.mirror = true; G.bot.next = 99;
    const free = s => { G[s].slots = G[s].slots.map(() => null); };
    const ux = Math.sin(60 * Math.PI / 180), uy = -Math.cos(60 * Math.PI / 180), cx = 80, cy = H * 0.8, mx = cx + ux * 140, my = cy + uy * 140;
    free('p'); LF.mirror('p', mx, my); LF.turnMirror(G.mirrors[0], -60 * Math.PI / 180);
    free('p'); LF.laserB('p', cx, cy); LF.aim('p', ux, uy);
    const c = G.lasers[0], legs = LF.beamPath(c.x, c.y, c.ux, c.uy, c).map(L => [+L.ux.toFixed(2), +L.uy.toFixed(2), Math.round(L.x1)]);
    LF.bot(true); for (let t = 0; t < 4 && !G.mirrors.some(m => m.own === 'b'); t += 1 / 60) LF.step(1 / 60);
    const bm = G.mirrors.find(m => m.own === 'b'), hp = [G.p.hp, G.b.hp];
    LF.bot(false); LF.step(LF.CARDS.laser.charge + LF.CARDS.laser.beam);
    return { mx: Math.round(mx), legs, bot: bm && { x: Math.round(bm.x), y: +(bm.y / H).toFixed(2) }, reflects: G.log.filter(e => e.type === 'reflect').map(e => e.own), hurt: [hp[0] - G.p.hp, hp[1] - G.b.hp], miss: G.log.filter(e => e.type === 'botmiss').length };
  });
  check('your beam banked straight up off your own mirror: the bot doesn\'t see it coming and stands no mirror on it', bank.legs.length === 2 && Math.abs(bank.legs[1][0]) < 0.02 && !bank.bot, bank);
  check('...so it reaches them: one bounce, and they are hurt (you aren\'t)', bank.reflects.join() === 'p' && bank.hurt[1] > 0 && bank.hurt[0] === 0, bank);
  await E(t.page, () => {   // a picture: their laser charging at your turned mirror
    LF.reset(18); LF.manual(true); LF.bot(false); const G = LF.G; G.wait = 0; G.phase = 'play'; const H = LF.H;
    G.p.slots = G.p.slots.map(() => null); G.b.slots = G.b.slots.map(() => null);
    LF.mirror('p', 200, H * 0.62); LF.turnMirror(G.mirrors[0], 22 * Math.PI / 180); LF.laserB('b', 200, H * 0.2); LF.aim('b', 0, 1); LF.step(3.5);
  });
  await shot(t, 'mirror-aimline');
  check('no errors (beams)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 3. a salt star cracks the other side's mirror; the next one shatters it and flies on (mirrors have health) ----------
if (want(3)) {
  const t = await arena(OWNED());
  const run = (seed, setup) => E(t.page, ([seed, setup]) => {
    LF.reset(seed); LF.G.bot.sk = null; LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play';
    const G = LF.G, H = LF.H, free = s => { G[s].slots = G[s].slots.map(() => null); };
    free(setup.own); LF.mirror(setup.own, setup.mx, H * setup.my); LF.turnMirror(G.mirrors[0], (setup.a || 0) * Math.PI / 180);
    const m = G.mirrors[0], hp = [G.p.hp, G.b.hp], hits = []; let gone = null;
    for (let k = 0; k < (setup.n || 2); k++) {   // one star after another, each once the last has gone
      free(setup.by); LF.shoot(setup.by, setup.sx, H * setup.sy);
      for (let t = 0; t < 5; t += 1 / 60) { LF.step(1 / 60); if (gone == null && !G.mirrors.length) gone = { k, star: G.shots.filter(d => !d.dead).length, texts: G.texts.map(x => x.s) }; if (!G.shots.length && t > 0.5) break; }
      hits.push(G.mirrors.length ? Math.ceil(G.mirrors[0].hp) : 0);
    }
    return { max: m.max, hits, mirrors: G.mirrors.length, gone, mh: G.log.filter(e => e.type === 'mirrorhit').map(e => e.hp), shatter: G.log.filter(e => e.type === 'shatter').map(e => e.own), hurt: [hp[0] - G.p.hp, hp[1] - G.b.hp] };
  }, [seed, setup]);
  const a = await run(21, { own: 'b', mx: 200, my: 0.35, by: 'p', sx: 200, sy: 0.78 });
  check('your first star cracks their mirror: it stands, with less health, and the star is spent', a.max > 0 && a.hits[0] > 0 && a.hits[0] < a.max && a.mh.length === 2, a);
  check('your second star shatters it', a.mirrors === 0 && a.shatter.join() === 'b' && a.gone && a.gone.k === 1 && a.gone.texts.includes('Shattered!'), a);
  check('...and, with health to spare, flies on and hits them', a.gone && a.gone.star === 1 && a.hurt[1] > 0 && a.hurt[0] === 0, a);
  const own = await run(22, { own: 'p', mx: 200, my: 0.6, by: 'p', sx: 200, sy: 0.8, n: 1 });
  check('your own star passes your own mirror', own.mirrors === 1 && own.mh.length === 0 && own.hurt[1] > 0, own);
  const bot = await run(23, { own: 'p', mx: 200, my: 0.66, by: 'b', sx: 200, sy: 0.24 });
  check('their stars crack and shatter your mirror the same way', bot.mirrors === 0 && bot.mh.length === 2 && bot.shatter.join() === 'p' && bot.hurt[0] > 0, bot);
  const lvl = await run(24, { own: 'b', mx: 200, my: 0.35, by: 'p', sx: 242, sy: 0.78, n: 1 });
  const tilt = await run(25, { own: 'b', mx: 200, my: 0.35, by: 'p', sx: 242, sy: 0.78, a: 60, n: 1 });
  check('a star near the end of a level mirror catches it; turned 60° the pane is narrower and the star misses it', lvl.mh.length === 1 && tilt.mirrors === 1 && tilt.mh.length === 0, { lvl: lvl.mh, tilt: tilt.mh });
  const tilt2 = await run(26, { own: 'b', mx: 200, my: 0.35, by: 'p', sx: 212, sy: 0.78, a: 60 });
  check('...but stars across the turned pane still crack it and shatter it', tilt2.mirrors === 0 && tilt2.mh.length === 2 && tilt2.shatter.join() === 'b', tilt2);
  check('no errors (shatter)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 4. salt in the other side's water: it all turns ionized at once ----------
if (want(4)) {
  const t = await arena(OWNED());
  const touch = await E(t.page, () => {
    LF.reset(31); LF.G.bot.sk = null; LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play';
    const G = LF.G, H = LF.H, C = LF.C, free = s => { G[s].slots = G[s].slots.map(() => null); };
    free('b'); LF.bear('b', 70, H * 0.33); LF.send('b', 1, 0); LF.step(2.6);   // their bear walks across, leaving a trail
    const puds = G.puds.filter(q => q.own === 'b').length, b = G.bears[0], bx = b.x;
    free('p'); LF.shoot('p', 95, H * 0.75);   // straight up through the start of the trail, well behind the bear
    const d = G.shots[0]; let tIn = null, tIon = null, alive = null;
    for (let t = 0; t < 5 && tIon == null; t += 1 / 60) {
      LF.step(1 / 60);
      if (tIn == null && d && !d.dead && LF.pudHit(d.x, d.y, C.shotR * 0.5)) tIn = t;
      if (G.log.some(e => e.type === 'ionize')) { tIon = t; alive = G.shots.includes(d) && !d.dead; }
    }
    const ion = G.log.find(e => e.type === 'ionize');
    const res = { puds, bx, ion, tIn, tIon, alive, ionized: G.puds.filter(q => q.ion).length, all: G.puds.filter(q => q.own === 'b').length, bear: !!(G.bears[0] && G.bears[0].ion), texts: G.texts.map(x => x.s) };
    const hp = G.b.hp; LF.step(4); res.later = { hit: hp - G.b.hp, shots: G.shots.length };
    return res;
  });
  check('their bear left a trail', touch.puds >= 6, touch.puds);
  check('your star touching their water ionizes it at once, not after dissolving', touch.tIon != null && touch.tIn != null && touch.tIon - touch.tIn < 0.05 && touch.ion.how === 'touch', touch);
  check('...all of it, and the bear that made it', touch.ionized === touch.all && touch.all > 0 && touch.bear, touch);
  check('...and the star flies on, and hits them', touch.alive === true && touch.later.hit > 0, touch.later);
  // your own star in your own water still dissolves slowly (the battery combo)
  const own = await E(t.page, () => {
    LF.reset(32); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play';
    const G = LF.G, H = LF.H, free = s => { G[s].slots = G[s].slots.map(() => null); };
    free('p'); LF.bear('p', 70, H * 0.62); LF.send('p', 1, 0); LF.step(2.6);
    free('p'); LF.cast('p', 'spear', 95, H * 0.62); LF.launch('p', 1, 0);   // along its own trail
    let t = 0; for (; t < 3 && !G.log.some(e => e.type === 'ionize'); t += 1 / 60) LF.step(1 / 60);
    return { t: +t.toFixed(2), shots: G.shots.length, how: (G.log.find(e => e.type === 'ionize') || {}).how };
  });
  check('your own star in your own water still takes its time to dissolve, and is gone', own.t >= 0.7 && own.shots === 0 && own.how !== 'touch', own);
  // a star that hits a water bear turns it and all of its water ionized, joined or not
  const bear = await E(t.page, () => {
    LF.reset(33); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play';
    const G = LF.G, H = LF.H, free = s => { G[s].slots = G[s].slots.map(() => null); };
    free('b'); LF.bear('b', 200, H * 0.16); LF.send('b', 0, 1); LF.step(1.6);   // walking down at you, its trail behind it
    const b = G.bears[0], mine = G.puds.filter(q => q.bid === b.id);
    for (const q of mine.slice(0, 3)) { q.x = 40; q.y = H * 0.2 + mine.indexOf(q) * 6; }   // three of its puddles, far off on their own
    free('p'); LF.shoot('p', 200, H * 0.78);
    for (let t = 0; t < 5 && !b.ion; t += 1 / 60) LF.step(1 / 60);
    const far = mine.slice(0, 3);
    return { st: b.st, lost: b.max - b.hp, ion1: b.ion, shots: G.shots.length, ionize: G.log.filter(e => e.type === 'ionize').map(e => e.how), n: mine.length, ion: mine.filter(q => q.ion).length, farIon: far.every(q => q.ion), texts: G.texts.map(x => x.s) };
  });
  check('your star hurts their bear and is spent: it walks on, ionized', bear.st === 'walk' && bear.lost === 50 && bear.ion1 === true && bear.shots === 0, bear);
  check('...and all of its water turns ionized, even puddles not joined to the rest', bear.ionize.includes('bear') && bear.ion === bear.n && bear.n > 3 && bear.farIon, bear);
  const waiting = await E(t.page, () => {   // their bear walks into your waiting star: the same
    LF.reset(35); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play';
    const G = LF.G, H = LF.H, free = s => { G[s].slots = G[s].slots.map(() => null); };
    free('p'); LF.cast('p', 'spear', 200, H * 0.75); free('b'); LF.bear('b', 200, H * 0.3); LF.send('b', 0, 1); const b = G.bears[0];
    for (let t = 0; t < 12 && b.st !== 'gone' && G.bears.includes(b); t += 1 / 60) LF.step(1 / 60);
    const mine = G.puds.filter(q => q.bid === b.id);
    return { gone: b.st, stars: G.shots.length, ionize: G.log.filter(e => e.type === 'ionize').map(e => e.how), n: mine.length, ion: mine.filter(q => q.ion).length };
  });
  check('their bear walking into your waiting star: both go, and its water turns ionized too', waiting.gone === 'gone' && waiting.stars === 0 && waiting.ionize.includes('bear') && waiting.n > 0 && waiting.ion === waiting.n, waiting);
  await shot(t, 'mirror-ionized');
  check('no errors (ionize)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 7. a Silica Wall across the water: salt ionizes only up to the wall, and a shock stops there ----------
if (want(7)) {
  const t = await arena(OWNED());
  const run = (seed, wall, after) => E(t.page, ([seed, wall, after]) => {
    LF.reset(seed); LF.G.bot.sk = null; LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play';
    const G = LF.G, H = LF.H, free = s => { G[s].slots = G[s].slots.map(() => null); };
    free('b'); LF.bear('b', 200, H * 0.26); LF.send('b', 0, 1); LF.step(4.6);   // their bear walks down into your half, its trail behind it
    const b = G.bears[0], wy = H * 0.56;
    const cutWall = () => { free('p'); LF.castWall('p', 'wall', 200, wy); LF.step(0.6); };   // your swipe across the trail
    if (wall && !after) cutWall();
    LF.ionize(200, H * 0.36);                       // their salt in their trail, up near their end
    const textsNow = G.texts.map(x => x.s);
    if (wall && after) cutWall();                   // or: the whole trail ionized first, then your wall
    const above = G.puds.filter(q => q.y < wy - 8), below = G.puds.filter(q => q.y > wy + 8);
    const r = { by: +(b.y / H).toFixed(2), walls: G.p.walls.length, above: [above.filter(q => q.ion).length, above.length], below: [below.filter(q => q.ion).length, below.length], bear: !!b.ion, texts: textsNow };
    LF.step(1.2);                                   // it walks on: what it drips now
    r.newDrips = G.puds.filter(q => q.y > b.y - 12).map(q => q.ion);
    // a battery of theirs reaching the ionized water up top; your waiting star sits by the trail below the wall
    free('p'); LF.cast('p', 'spear', 232, wy + 44);   // (44 below the wall: a shock out of the water above it falls just short, however its puddles happen to land)
    free('b'); LF.battery('b', 150, H * 0.4); LF.step(1 / 60);
    r.discharge = G.log.filter(e => e.type === 'discharge').length; r.star = G.shots.filter(d => d.own === 'p' && !d.dead).length;
    return r;
  }, [seed, wall, after]);
  const none = await run(41, false, false);
  check('no wall: salt up near their end ionizes the whole trail, and the bear', none.above[0] === none.above[1] && none.below[0] === none.below[1] && none.below[1] > 2 && none.bear, none);
  check('...and their battery\'s shock runs down it and takes your star by the water', none.discharge === 1 && none.star === 0, none);
  const cut = await run(42, true, false);
  check('your wall across the trail: it ionizes only up to the wall', cut.walls === 1 && cut.above[0] === cut.above[1] && cut.above[1] > 2 && cut.below[1] > 2 && cut.below[0] === 0, cut);
  check('...the bear past the wall stays plain, and so does what it drips from there on', cut.bear === false && cut.newDrips.length > 0 && cut.newDrips.every(v => !v), cut);
  check('...the wall shows it stopped it', cut.texts.includes('Blocked'), cut.texts);
  check('...and their battery discharges up top, but your star past the wall is safe', cut.discharge === 1 && cut.star === 1, cut);
  const late = await run(43, true, true);
  check('a wall swiped across a trail already ionized: the shock still can\'t run through it', late.below[0] > 0 && late.discharge === 1 && late.star === 1, late);
  await shot(t, 'mirror-wall-cut');
  check('no errors (wall cuts water)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 5. the lesson: their mirror bounces your laser back; yours on its way back turns it away ----------
if (want(5)) {
  const t = await open();   // the lesson played from the Lab (in training it ends once your mirror has answered their laser: tests/tutorial)
  await E(t.page, () => { for (const k of ['battery', 'laser', 'mirror']) LF.ob.own[k] = 1; LF.lesson('laser'); LF.manual(true); LF.step(0.2); });
  const st = s => E(t.page, s => { if (s) LF.step(s); const T = LF.T; return { part: T.part, coach: document.getElementById('coach') ? document.getElementById('coach').textContent : '', foeM: !!T.foeM, mirrors: LF.G.mirrors.map(m => m.own), lasers: LF.G.lasers.map(c => c.own + ':' + c.st), step: T.step }; }, s);
  // fire, then bounce theirs back
  await E(t.page, () => { const H = LF.H; LF.laserB('p', 200, H * 0.76); LF.aim('p', 0, -1); LF.step(LF.CARDS.laser.charge + LF.CARDS.laser.beam + 0.5); });
  let s1 = await st(2.6);
  check('lesson 5 starts as before: zap them, then their laser comes', s1.part === 'block' && s1.lasers.some(l => l.startsWith('b:')), s1);
  await E(t.page, () => { const c = LF.T.foeC; LF.mirror('p', c.x, LF.H * 0.68); });
  let s2 = await st(14);   // its beam burns for a while before the lesson goes on
  check('your mirror bounces theirs back, then they stand a mirror up too', s2.part === 'counter' && s2.foeM && s2.mirrors.join() === 'b' && /Mirror too/.test(s2.coach), s2);
  // a drawn M (board points: up, down, up, down), set at its middle
  const M = (cx, cy, w = 72, h = 40, v = 0.3) => { const c = [[-w / 2, h / 2], [-w / 4, -h / 2], [0, h / 2 - v * h], [w / 4, -h / 2], [w / 2, h / 2]], o = []; for (let i = 0; i < 4; i++) for (let k = 0; k < 8; k++) { const q = k / 8; o.push({ x: cx + c[i][0] + (c[i + 1][0] - c[i][0]) * q, y: cy + c[i][1] + (c[i + 1][1] - c[i][1]) * q }); } o.push({ x: cx + w / 2, y: cy + h / 2 }); return o; };
  const early = await E(t.page, pts => { LF.release(pts.map(p => ({ x: 200 + p.x, y: 0.68 * LF.H + p.y }))); return { mirrors: LF.G.mirrors.map(m => m.own), coach: document.getElementById('coach').textContent }; }, M(0, 0));
  check('before your laser is charging, an M is not the move yet: it makes nothing and says draw an L', early.mirrors.join() === 'b' && /Draw an L/.test(early.coach), early);
  // your laser at their mirror: told where it will come back
  const back = await E(t.page, () => { const m = LF.T.foeM, H = LF.H; LF.laserB('p', m.x, H * 0.76); LF.aim('p', 0, -1); LF.step(0.2); const c = LF.G.lasers.find(c => c.own === 'p'); return { b: LF.T.back && { x: +LF.T.back.x.toFixed(1), y: +(LF.T.back.y / H).toFixed(3) }, cx: c.x, cy: +(c.y / H).toFixed(3), t: c.t, coach: document.getElementById('coach').textContent }; });
  check('aimed at their mirror, it warns the beam will come back and shows where to stand yours', back.b && Math.abs(back.b.x - back.cx) < 2 && back.b.y > back.cy && /bounce back/.test(back.coach), back);
  await E(t.page, ([pts, b]) => LF.release(pts.map(p => ({ x: b.x + p.x, y: b.y * LF.H + p.y }))), [M(0, 0), back.b]);   // a drawn M, on the line
  const s3 = await st(0.1);
  check('an M drawn on the line it comes back along makes your mirror: "Right on its way back"', s3.mirrors.filter(o => o === 'p').length === 1 && /Right on its way back/.test(s3.coach), s3);
  const fired = await E(t.page, () => { const hp = [LF.G.p.hp, LF.G.b.hp]; LF.step(12); /* its long lesson charge, then the beam's burn */ return { hurt: [hp[0] - LF.G.p.hp, hp[1] - LF.G.b.hp], reflects: LF.G.log.filter(e => e.type === 'reflect').slice(-2).map(e => e.own) }; });
  const s4 = await st(0);
  check('the beam bounces off theirs, then off yours and away: nobody hurt', fired.reflects.join() === 'b,p' && fired.hurt[0] === 0 && fired.hurt[1] === 0, fired);
  check('...and the lesson says so', s4.part === 'done' && /Saved|every time/.test(s4.coach), s4);
  const s5 = await st(3);
  check('then it shows you can turn a mirror', /turn it/.test(s5.coach), s5);
  const s6 = await st(3.5);
  check('...and on to its practice match', s6.step === 'match4', s6);
  // a miss: their bounce reaches you, and the step starts again
  await E(t.page, () => { LF.tutGo('laser'); LF.T.part = 'counter'; });
  const miss = await E(t.page, () => {
    LF.G.mirrors = []; LF.G.lasers = [];
    const T = LF.T, H = LF.H; T.foeM = null; T.after = null;
    LF.mirror('b', 200, H * 0.3); T.foeM = LF.G.mirrors[0]; LF.G.p.slots = LF.G.p.slots.map(() => null);
    LF.laserB('p', 200, H * 0.76); LF.aim('p', 0, -1); const hp = LF.G.p.hp; LF.step(12); return { hurt: hp - LF.G.p.hp, part: T.part, coach: document.getElementById('coach').textContent };
  });
  const again = await st(2);
  check('no mirror of yours on its way back: it hits you, and you try again', miss.hurt > 0 && again.part === 'counter' && /Ouch/.test(again.coach) && again.mirrors.join() === 'b', { miss, again });
  check('no errors (lesson)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 6. a live duel: turned mirrors, shattered glass and ionized trails are the same on both phones ----------
if (want(6)) {
  const host = await open(OWNED(), { peer: true });
  await tap(host, '.nv[data-go="social"]'); await sleep(400); await tap(host, '#socS [data-act="duel"]');   // a friend duel starts from the Social tab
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
  check('two headless phones join a duel', ok);
  if (ok) {
    await E(host.page, () => { LF.bot(false); });
    const mirrors = p => E(p, () => LF.G.mirrors.map(m => ({ own: m.own, x: Math.round(m.x), y: +(m.y / LF.H).toFixed(2), a: +(m.a * 180 / Math.PI).toFixed(1) })));
    await E(guest.page, () => LF.mirror('p', 200, LF.H * 0.7));
    await sleep(800);
    const h1 = await mirrors(host.page), g1 = await mirrors(guest.page);
    check('the guest\'s mirror shows on both phones, level', h1.length === 1 && h1[0].own === 'b' && Math.abs(h1[0].y - 0.3) < 0.03 && h1[0].a === 0 && g1.length === 1 && g1[0].own === 'p', { h1, g1 });
    await turnBy(guest, 25);   // a real drag on the guest's phone
    await sleep(900);
    const h2 = await mirrors(host.page), g2 = await mirrors(guest.page);
    check('the guest drags it round: it stays turned on their phone', g2.length === 1 && Math.abs(g2[0].a - 25) < 3, g2);
    check('...and the host turns it too, the other way (their up is the host\'s down)', h2.length === 1 && Math.abs(h2[0].a + g2[0].a) < 0.2, { h2, g2 });
    await sleep(1500);
    const g3 = await mirrors(guest.page);
    check('the host\'s updates keep it where the guest left it', g3.length === 1 && Math.abs(g3[0].a - g2[0].a) < 0.2, g3);
    await turnBy(guest, 60);   // a second drag: a mirror turns once
    await sleep(900);
    const g3b = await mirrors(guest.page), h3b = await mirrors(host.page);
    check('the guest can\'t turn it a second time: it stays put on both phones', Math.abs(g3b[0].a - g2[0].a) < 0.2 && Math.abs(h3b[0].a - h2[0].a) < 0.2, { g3b, h3b });
    await E(guest.page, () => { const m = LF.G.mirrors[0]; m.set = false; });   // a phone without the rule turns it again anyway…
    await turnBy(guest, 60);
    await sleep(2200);
    const g3c = await mirrors(guest.page), h3c = await mirrors(host.page);
    check('...the host keeps it at its first turn, and puts it back there on the guest\'s phone too', Math.abs(h3c[0].a - h2[0].a) < 0.2 && Math.abs(g3c[0].a - g2[0].a) < 0.5, { g3c, h3c });
    await E(host.page, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); LF.mirror('p', 100, LF.H * 0.64); LF.turnMirror(LF.G.mirrors.find(m => m.own === 'p'), -40 * Math.PI / 180); });
    await sleep(800);
    const g4 = await mirrors(guest.page);
    const hm = g4.find(m => m.own === 'b');
    check('the host\'s turned mirror shows on the guest\'s phone turned the other way', hm && Math.abs(hm.a - 40) < 0.2 && Math.abs(hm.y - 0.36) < 0.03, g4);
    // the host's laser off the guest's turned mirror: the same bounce on both
    await E(host.page, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); LF.laserB('p', 200, LF.H * 0.86); LF.aim('p', 0, -1); });
    await sleep(500);
    const lines = await Promise.all([host.page, guest.page].map(p => E(p, () => { const c = LF.G.lasers.find(c => c.st === 'charge'); if (!c) return null; const L = LF.beamPath(c.x, c.y, c.ux, c.uy, c); return L.map(l => [+l.ux.toFixed(2), +l.uy.toFixed(2)]); })));
    check('the host\'s charging laser bounces off the guest\'s turned mirror the same way on both phones', lines[0] && lines[1] && lines[0].length === 2 && lines[1].length === 2 && Math.abs(lines[0][1][0] - lines[1][1][0]) < 0.02 && Math.abs(lines[0][1][1] + lines[1][1][1]) < 0.02, lines);
    await sleep((5 + 0.6) * 1000);
    const h5 = await E(host.page, () => LF.G.log.filter(e => e.type === 'reflect').map(e => e.own));
    const g5 = await mirrors(guest.page);
    check('it fires and bounces: the guest\'s mirror turns it, and still stands on both phones', h5.join() === 'b' && g5.some(m => m.own === 'p' && m.x === 200), { h5, g5 });
    // the host's first star cracks the guest's second mirror, and the next shatters it
    await E(guest.page, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); LF.mirror('p', 300, LF.H * 0.7); });
    await sleep(800);
    await E(host.page, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); LF.shoot('p', 300, LF.H * 0.8); });
    await host.page.waitForFunction(() => LF.G.log.some(e => e.type === 'mirrorhit'), null, { timeout: 6000 }).catch(() => {});
    await sleep(600);
    const g5b = await E(guest.page, () => { const m = LF.G.mirrors.find(m => m.own === 'p' && Math.abs(m.x - 300) < 20); return m ? { hp: m.hp, max: m.max } : null; });
    check('the host\'s first star cracks the guest\'s mirror: its health drops on the guest\'s phone too', !!g5b && g5b.max > 0 && g5b.hp > 0 && g5b.hp < g5b.max, g5b);
    await E(host.page, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); LF.shoot('p', 300, LF.H * 0.8); });
    await host.page.waitForFunction(() => LF.G.log.some(e => e.type === 'shatter'), null, { timeout: 6000 }).catch(() => {});
    await sleep(400);
    const h6 = await E(host.page, () => ({ shatter: LF.G.log.filter(e => e.type === 'shatter').map(e => e.own), b: LF.G.mirrors.filter(m => m.own === 'b' && Math.abs(m.x - 300) < 20).length }));
    const g6 = await E(guest.page, () => ({ p: LF.G.mirrors.filter(m => m.own === 'p' && Math.abs(m.x - 300) < 20).length, texts: LF.G.texts.map(x => x.s) }));
    check('the host\'s star shatters the guest\'s mirror on the host…', h6.shatter.join() === 'b' && h6.b === 0, h6);
    check('…and on the guest\'s phone, glass and all', g6.p === 0 && g6.texts.includes('Shattered!'), g6);
    // the host's star hits the guest's bear, which stands it: all of its trail turns ionized on the guest's phone too
    await E(guest.page, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); LF.bear('p', 330, LF.H * 0.8); });
    await sleep(500);
    await E(guest.page, () => LF.send('p', 0, -1));
    await sleep(1400);
    await E(host.page, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); const b = LF.G.bears.find(b => b.own === 'b'); LF.shoot('p', b ? b.x : 330, LF.H * 0.8); });
    await host.page.waitForFunction(() => LF.G.log.some(e => e.type === 'ionize' && e.how === 'bear'), null, { timeout: 7000 }).catch(() => {});
    await sleep(600);
    const h7 = await E(host.page, () => ({ ion: LF.G.log.filter(e => e.type === 'ionize').map(e => e.how), bears: LF.G.bears.map(b => [b.st, b.max - b.hp, b.ion]) }));
    const g7 = await E(guest.page, () => { const ps = LF.G.puds.filter(q => q.own === 'p'); return { n: ps.length, ion: ps.filter(q => q.ion).length, bears: LF.G.bears.map(b => [b.st, b.ion]) }; });
    check('the host\'s star hurts the guest\'s bear and ionizes it and its water', h7.ion.includes('bear') && JSON.stringify(h7.bears) === '[["walk",50,true]]', h7);
    check('…and on the guest\'s phone, all of that bear\'s puddles turn ionized', g7.n > 0 && g7.ion === g7.n && JSON.stringify(g7.bears) === '[["walk",true]]', g7);
    await shot(guest, 'mirror-duel-guest'); await shot(host, 'mirror-duel-host');
  }
  check('no errors on the host', host.errors.length === 0, host.errors.join(' | '));
  check('no errors on the guest', guest.errors.length === 0, guest.errors.join(' | '));
  await host.context.close(); await guest.context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
