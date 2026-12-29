// Headless checks for the Lithium Battery and ionized water: the lightning bolt, water that lasts 12 s a puddle, a bear melting into its trail,
// a Salt Ninja Star dissolving along a trail and ionizing it, the battery's discharge (what it destroys, how it chains, walls,
// the players' ends), Lithium and the blueprint in the save, the Lab and the shop, and a live duel between two headless phones.
// Chrome headless shell, real touch events, no windows.
// Usage: node tests/lithium-battery.test.mjs [path/to/index.html] [screenshotDir]   (ONLY=2,3 runs just those sections; PLAYWRIGHT_CORE=… points at playwright-core)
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

const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery'];
const all = v => Object.fromEntries(KS.map(k => [k, v]));
const OWNED = () => ({ v: 7, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false,
  mats: { Na: 20, Cl: 20, Si: 6, O: 12, H: 20, F: 4, C: 10, Ag: 4, Li: 3 }, copies: all(0), lvl: all(1), own: all(1), bp: all(1) });
const V6_DONE = () => ({ v: 6, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false,
  mats: { Na: 20, Cl: 20, Si: 6, O: 12, H: 20, F: 4, C: 10, Ag: 4 },
  copies: { spear: 0, wall: 0, crawler: 0, hand: 0, ball: 0, laser: 0, mirror: 0, bear: 0 }, lvl: { spear: 1, wall: 1, crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1, bear: 1 },
  own: { spear: 1, wall: 1, crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1, bear: 1 }, bp: { crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1, bear: 1 } });
const V6_MID = () => ({ v: 6, step: 'make', got: true, won: 2, opened: 2, chest: 0, old: false,
  mats: { Na: 2, Cl: 2, Si: 2, O: 4, H: 10, F: 2, C: 5, Ag: 0 },
  copies: { spear: 0, wall: 0, crawler: 0, hand: 0, ball: 0, laser: 0, mirror: 0, bear: 0 }, lvl: { spear: 2, wall: 2, crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1, bear: 1 },
  own: { spear: 1, wall: 1, crawler: 1, hand: 0, ball: 0, laser: 0, mirror: 0, bear: 0 }, bp: { crawler: 1, hand: 1, ball: 0, laser: 0, mirror: 0, bear: 0 } });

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
async function stroke(t, pts, ms = 300) {   // a finger along screen points
  await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: tp(pts[0].x, pts[0].y) });
  for (let i = 1; i < pts.length; i++) { await sleep(ms / pts.length); await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: tp(pts[i].x, pts[i].y) }); }
  await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
}
const shot = async (t, name) => { if (SHOTS) await t.page.screenshot({ path: path.join(SHOTS, name + '.png') }); };
const poly = (c, n = 8) => { const out = []; for (let i = 0; i < c.length - 1; i++) for (let k = 0; k < n; k++) { const s = k / n; out.push({ x: c[i].x + (c[i + 1].x - c[i].x) * s, y: c[i].y + (c[i + 1].y - c[i].y) * s }); } out.push(c[c.length - 1]); return out; };
let seed = 11; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; const rr = (a, b) => a + (b - a) * rnd();
// a lightning bolt on screen centred on (cx, cy): h tall, each stroke leaning r across, a jog q wide back the other way that rises g;
// turned by rot degrees, wobbled by j; mirrored (leaning the other way) and/or drawn end to start
function boltPts(cx, cy, h, r = 0.3 * h, q = 0.26 * h, g = 0.05 * h, rot = 0, j = 0, mirror = false, back = false) {
  let c = [{ x: r - q / 2, y: -h / 2 }, { x: -q / 2, y: g / 2 }, { x: q / 2, y: -g / 2 }, { x: q / 2 - r, y: h / 2 }];
  if (mirror) c = c.map(p => ({ x: -p.x, y: p.y }));
  if (back) c = c.reverse();
  const a = rot * Math.PI / 180;
  return poly(c, 9).map(p => ({ x: p.x + rr(-j, j), y: p.y + rr(-j, j) })).map(p => ({ x: cx + p.x * Math.cos(a) - p.y * Math.sin(a), y: cy + p.x * Math.sin(a) + p.y * Math.cos(a) }));
}
const arena = async ob => {
  const t = await open(ob);
  await tap(t, '.nv[data-go="social"]'); await sleep(400); await tap(t, '#socS [data-act="practice"]'); await sleep(250);   // past training, practice battles start from the Social tab
  await E(t.page, () => { LF.manual(true); LF.bot(false); });
  return t;
};
const fresh = (t, s = 3) => E(t.page, s => { LF.reset(s); LF.G.bot.sk = null; LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; }, s);

// ---------- 1. the lightning bolt: read as a Lithium Battery, nothing else changed ----------
if (want(1)) {
  const t = await open(OWNED());
  const Zs = [];
  for (let i = 0; i < 80; i++) { const h = rr(60, 140), r = h * rr(0.15, 0.4); Zs.push(boltPts(200, 600, h, r, r * rr(0.6, 1.3), h * rr(-0.05, 0.1), rr(-12, 12), rr(0, 2.5), i % 2 === 1, i % 4 >= 2)); }
  const oldZ = [{ x: 150, y: 570 }, { x: 250, y: 570 }, { x: 150, y: 630 }, { x: 250, y: 630 }];
  const others = {
    hat: poly([{ x: 160, y: 620 }, { x: 200, y: 560 }, { x: 240, y: 620 }]), swipe: poly([{ x: 120, y: 600 }, { x: 280, y: 604 }]),
    L: poly([{ x: 170, y: 540 }, { x: 170, y: 640 }, { x: 250, y: 640 }]), V: poly([{ x: 160, y: 560 }, { x: 200, y: 620 }, { x: 240, y: 560 }]),
    W: poly([{ x: 150, y: 570 }, { x: 175, y: 630 }, { x: 200, y: 585 }, { x: 225, y: 630 }, { x: 250, y: 570 }], 7),
    M: poly([{ x: 150, y: 630 }, { x: 175, y: 570 }, { x: 200, y: 615 }, { x: 225, y: 570 }, { x: 250, y: 630 }], 7),
    O: Array.from({ length: 40 }, (_, i) => ({ x: 200 + 40 * Math.sin(6.2832 * i / 38), y: 600 - 40 * Math.cos(6.2832 * i / 38) })),
    N: poly([{ x: 160, y: 640 }, { x: 160, y: 560 }, { x: 240, y: 640 }, { x: 240, y: 560 }]),
    Z: poly(oldZ), Zback: poly(oldZ.map(p => ({ x: 400 - p.x, y: p.y }))), line: poly([{ x: 180, y: 540 }, { x: 220, y: 660 }])
  };
  const r = await E(t.page, ([Zs, o]) => ({ z: Zs.map(p => { const g = LF.gesture(p, 'p'); return g.card || g.bad; }), one: LF.gesture(Zs[0], 'p'),
    o: Object.fromEntries(Object.entries(o).map(([k, p]) => [k, LF.gesture(p, 'p').card || LF.gesture(p, 'p').bad])) }), [Zs, others]);
  const n = r.z.filter(c => c === 'battery').length;
  check('80 varied lightning bolts (sizes, leans, jogs, slants, wobbles, mirrored and drawn end to start): nearly all read as the battery, none as another card', n >= 72 && r.z.every(c => c === 'battery' || !KS.includes(c)), { battery: n, other: r.z.filter(c => c !== 'battery') });
  check('a bolt is set at its middle', r.one.card === 'battery' && Math.abs(r.one.x - 200) < 4 && Math.abs(r.one.y - 600) < 6, r.one);
  check('the other shapes are none of it: a check mark the star, a swipe the wall, an L the laser, a 2 (or a Z) the mirror; W, M, O and N nothing', !Object.values(r.o).includes('battery') && r.o.hat === 'spear' && r.o.swipe === 'wall' && r.o.L === 'laser' && r.o.Z === 'mirror' && ['W', 'M', 'O', 'N'].every(k => !KS.includes(r.o[k])), r.o);
  check('a Z (the old battery mark), a backwards Z, an N and a slanted line are not a battery', ['Z', 'Zback', 'N', 'line'].every(k => r.o[k] !== 'battery'), r.o);
  check('no errors (gestures)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 2. the save, the Lab and the shop ----------
if (want(2)) {
  const t = await open(V6_DONE());
  const s = await E(t.page, () => ({ bp: LF.ob.bp.battery, own: LF.ob.own.battery, Li: LF.ob.mats.Li, C: LF.ob.mats.C, v: LF.ob.v, with: LFLabs.withCard('battery').cards }));
  check('past training (a save from before): the battery\'s blueprint, and once 2 Lithium + 12 Carbon to make it', s.bp === 1 && s.own === 0 && s.Li === 2 && s.C === 22, s);
  check('the battery\'s blueprint comes with the clearance that opens the laser it powers', s.with.includes('laser'), s.with);
  await E(t.page, () => LF.prog.HOST.save());
  await t.page.reload(); await t.page.waitForFunction(() => window.LF && window.LF.G); await sleep(200);
  const s2 = await E(t.page, () => ({ bp: LF.ob.bp.battery, Li: LF.ob.mats.Li, C: LF.ob.mats.C }));
  check('...given once: reloading doesn\'t hand it out again', s2.bp === 1 && s2.Li === 2 && s2.C === 22, s2);
  // the Lab
  await tap(t, '.nv[data-go="build"]'); await sleep(400);
  const cell = await E(t.page, () => { const c = document.querySelector('.hcell[data-k="battery"]'); return c && { cls: c.className }; });
  check('the Lab shows the battery as a blueprint', cell && /s-bp/.test(cell.cls), cell);
  await tap(t, '#labSpec'); await sleep(450); await tap(t, '.hcell.here[data-k="battery"] .hex'); await sleep(450);
  const bp = await E(t.page, () => ({ rows: [...document.querySelectorAll('#dpFoot .dp-need li')].map(l => [l.dataset.m, l.querySelector('b').textContent, l.querySelector('small').textContent]), btn: document.getElementById('dpMake')?.textContent, dis: document.getElementById('dpMake')?.disabled,
    stats: [...document.querySelectorAll('.sg div')].map(d => d.innerText.replace(/\s+/g, ' ')), text: document.getElementById('dpWrap').innerText }));
  check('its panel: recipe LiC₆ (1 Lithium + 6 Carbon) beside Craft Construct, ready to craft', bp.rows.length === 2 && bp.rows[0][0] === 'Li' && /\/1$/.test(bp.rows[0][1]) && bp.rows[0][2] === 'Lithium' && bp.rows[1][0] === 'C' && /\/6$/.test(bp.rows[1][1]) && bp.rows[1][2] === 'Carbon' && bp.btn === 'Craft Construct' && !bp.dis, bp.rows);
  check('its stats and blurb say what it does: its charge, the laser shots it powers', /Charge 150/.test(bp.stats.join('|')) && /Laser shots 2/.test(bp.stats.join('|')) && /Charge radius/.test(bp.stats.join('|')) && /ionized/i.test(bp.text) && /walls never conduct/i.test(bp.text), { stats: bp.stats, text: bp.text.slice(0, 300) });
  await shot(t, 'battery-panel');
  await tap(t, '#dpMake'); await sleep(1600);
  const made = await E(t.page, () => ({ own: LF.ob.own.battery, Li: LF.ob.mats.Li, C: LF.ob.mats.C }));
  check('crafting it uses 1 Lithium and 6 Carbon and makes it yours', made.own === 1 && made.Li === 1 && made.C === 16, made);
  const shop = await E(t.page, () => LF_CONFIG.shop.find(i => i.id === 'kit-lithium'));
  check('the shop sells a Lithium Kit', shop && shop.mats.Li > 0 && shop.price > 0, shop);
  const roll = await E(t.page, () => { const H = LF.prog.HOST, inv = { mats: H.ob.mats, bp: H.ob.bp, own: H.ob.own, cards: H.CARDS, craft: H.CRAFT }; return LFInventory.rollElements(400, inv, 1, LFInventory.rng('li-test')); });
  check('element bundles and cases can hold Lithium', roll.Li > 0, roll);
  check('no errors (save and Lab)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
  const m = await open(V6_MID());
  const mid = await E(m.page, () => ({ bp: LF.ob.bp.battery, Li: LF.ob.mats.Li }));
  check('a save from two games into the old training: the battery\'s blueprint and its lithium (training gives all nine now)', mid.bp === 1 && mid.Li === 1, mid);
  await m.context.close();
}

// ---------- 3. in the arena: water that stays, salt that dissolves, the discharge ----------
if (want(3)) {
  const t = await arena(OWNED());
  await fresh(t);
  // a real lightning bolt, drawn with a finger on your half
  const at = await E(t.page, () => { const p = LF.toScreen(200, LF.H * 0.78), q = LF.toScreen(250, LF.H * 0.78); return { x: p.x, y: p.y, k: q.x - p.x }; });
  await stroke(t, boltPts(at.x, at.y, at.k * 1.3), 320); await sleep(80);
  const z = await E(t.page, () => ({ cells: LF.G.cells.map(c => ({ own: c.own, x: Math.round(c.x), y: +(c.y / LF.H).toFixed(2), r: c.r })), slot: LF.G.p.slots.filter(Boolean).map(o => o.card) }));
  check('a lightning bolt drawn on your half sets a battery down there, and holds a slot for its cooldown', z.cells.length === 1 && z.cells[0].own === 'p' && Math.abs(z.cells[0].x - 200) < 8 && Math.abs(z.cells[0].y - 0.78) < 0.03 && z.slot.join() === 'battery', z);
  const stays = await E(t.page, () => { LF.step(60); return LF.G.cells.length; });
  check('it stays there (a minute later, still there)', stays === 1, stays);

  // a bear walking all the way to their end melts into its trail (kept wet for the checks after it: a puddle lasts 12 s, tested at the end)
  await fresh(t, 5);
  const melt = await E(t.page, () => {
    const G = LF.G, H = LF.H; window.__pud = LF.CARDS.bear.pud; LF.CARDS.bear.pud = 1e6; LF.bear('p', 120, H * 0.8); LF.send('p', 0, -1);
    let t = 0; while (G.bears.length && t < 14) { LF.step(0.1); t += 0.1; }
    const fx = G.fx.filter(q => q.kind === 'bearmelt').length, n = G.puds.length;
    return { how: G.log.filter(e => e.type === 'beargone').map(e => e.how), fx, n, top: +(Math.min(...G.puds.map(q => q.y)) / H).toFixed(3), text: G.texts.map(x => x.s) };
  });
  check('a bear that reaches their end melts into the trail it made', melt.how.join() === '1' && melt.fx === 1 && melt.top < 0.06 && melt.n > 40, melt);

  // a star that only crosses the trail doesn't dissolve away; one thrown along it does, and ionizes all of it
  const cross = await E(t.page, () => {
    const G = LF.G, H = LF.H; G.p.slots = G.p.slots.map(() => null);
    LF.shoot('p', 300, H * 0.75, -0.7, -0.714); let t = 0, sol = 0;
    while (G.shots.length && t < 6) { LF.step(1 / 60); t += 1 / 60; for (const d of G.shots) sol = Math.max(sol, d.sol || 0); }
    return { sol: +sol.toFixed(2), ion: G.puds.filter(q => q.ion).length, ionized: G.log.some(e => e.type === 'ionize') };
  });
  check('a star that just crosses the water dissolves a little, and that\'s all', cross.sol > 0 && cross.sol < 0.6 && !cross.ionized && cross.ion === 0, cross);
  const ion = await E(t.page, () => {
    const G = LF.G, H = LF.H, hp = G.b.hp; G.p.slots = G.p.slots.map(() => null);
    LF.shoot('p', 120, H * 0.86, 0, -1); let t = 0;
    while (!G.log.some(e => e.type === 'ionize') && t < 3) { LF.step(1 / 60); t += 1 / 60; }
    const io = G.log.find(e => e.type === 'ionize'), ds = G.log.filter(e => e.type === 'dissolve').pop();
    return { t: +t.toFixed(2), io, inWater: io && ds ? +(io.t - ds.t).toFixed(2) : null, shots: G.shots.length, ion: G.puds.filter(q => q.ion).length, n: G.puds.length, hp: [hp, G.b.hp], text: G.texts.map(x => x.s) };
  });
  check(`a star thrown along the trail dissolves after ${0.8} s in water and ionizes all of it`, ion.io && ion.inWater >= 0.75 && ion.inWater <= 0.9 && ion.ion === ion.n && ion.shots === 0 && ion.text.includes('Ionized!'), ion);
  check('...and is gone: it does no damage', ion.hp[0] === ion.hp[1], ion.hp);
  const sparks = await E(t.page, () => { LF.step(0.5); return LF.G.fx.filter(q => q.kind === 'spark').length; });
  check('ionized water sparks', sparks > 0, sparks);
  await shot(t, 'battery-ionized');

  // a battery out of reach does nothing; things around the water; then one in reach
  const far = await E(t.page, () => { const G = LF.G, H = LF.H; G.p.slots = G.p.slots.map(() => null); LF.battery('p', 330, H * 0.75); LF.step(0.3); return { d: G.log.filter(e => e.type === 'discharge').length, ion: G.puds.filter(q => q.ion).length }; });
  check('a battery whose radius doesn\'t reach the ionized water does nothing', far.d === 0 && far.ion > 0, far);
  const zap = await E(t.page, () => {
    const G = LF.G, H = LF.H, free = s => { G[s].slots = G[s].slots.map(() => null); };
    free('b'); LF.cast('b', 'spear', 155, H * 0.3);             // a waiting bot star just off the water: within reach
    free('b'); LF.mirror('b', 205, H * 0.22);                     // a bot mirror within jumping distance of that star, out of the water's reach
    free('b'); LF.hand('b', 330, H * 0.3);                        // far from all of it: safe
    free('b'); LF.cast('b', 'wall', 178, H * 0.42);               // a wall right beside the water, touching it: never shocked (one across it cuts the water: tests/mirror.test.mjs)
    free('b'); LF.mirror('b', 250, H * 0.45);                     // beside that wall only: the wall mustn't carry it
    free('p'); LF.cast('p', 'spear', 132, H * 0.6);               // your own waiting star, by the water: shocked too
    const before = { shots: G.shots.length, mirrors: G.mirrors.length, hands: G.hands.length, walls: G.b.walls.length, hp: [G.p.hp, G.b.hp] };
    free('p'); LF.battery('p', 170, H * 0.7); LF.step(1 / 60);
    const d = G.log.find(e => e.type === 'discharge');
    return { before, d, after: { shots: G.shots.length, mirrors: G.mirrors.map(m => Math.round(m.x)), hands: G.hands.length, walls: G.b.walls.length, hp: [G.p.hp, G.b.hp], ion: G.puds.filter(q => q.ion).length, puds: G.puds.length, bolts: G.bolts.length },
      shocks: G.log.filter(e => e.type === 'shock').map(e => e.what + ':' + e.own), hits: G.log.filter(e => e.type === 'hit').map(e => [e.target, e.dmg, e.by]), cells: G.cells.map(c => Math.round(c.x)), out: G.log.filter(e => e.type === 'cellout').map(e => e.how) };
  });
  check('ionized water in its radius discharges the battery', !!zap.d && zap.after.bolts > 10, { d: zap.d, bolts: zap.after.bolts });
  check('the shock destroys what is near the water, on both sides (their star, your star)', zap.shocks.includes('shot:b') && zap.shocks.includes('shot:p') && zap.after.shots === 0, zap.shocks);
  check('...and jumps on from what it destroyed (their star to their mirror)', zap.shocks.includes('mirror:b') && !zap.after.mirrors.includes(205), { shocks: zap.shocks, mirrors: zap.after.mirrors });
  check('Silica Walls are never shocked and never carry it', zap.after.walls === 1 && zap.after.mirrors.includes(250), zap.after);
  check('what is out of reach is safe', zap.after.hands === 1, zap.after);
  check('the trail reaches their end: they take the battery\'s damage (150 at level 1; the bear\'s own 50 as it walked in is another)', zap.hits.filter(q => q[2] === 'battery').join() === 'b,150,battery' && zap.hits.every(q => q[0] === 'b' && (q[2] === 'battery' || q[2] === 'bear')) && zap.after.hp[1] === zap.before.hp[1] - 150 && zap.after.hp[0] === zap.before.hp[0], zap.hits);
  check('afterwards the water is plain water again, and still there', zap.after.ion === 0 && zap.after.puds > 40, zap.after);
  check('a discharge spends all its charge: that battery is gone (the one out of reach stays)', zap.cells.join() === '330' && zap.out.join() === 'discharge', { cells: zap.cells, out: zap.out });
  await E(t.page, () => LF.step(0.1));
  await shot(t, 'battery-discharge');

  // it works again: another star ionizes the water; the spent battery is gone, so a new one, part used, discharges what it has left
  const again = await E(t.page, () => {
    const G = LF.G, H = LF.H, hp = G.b.hp, n0 = G.log.filter(e => e.type === 'ionize').length; G.p.slots = G.p.slots.map(() => null);
    LF.shoot('p', 120, H * 0.86, 0, -1); let t = 0;
    while (G.log.filter(e => e.type === 'ionize').length === n0 && t < 3) { LF.step(1 / 60); t += 1 / 60; }
    LF.step(0.3); const quiet = G.log.filter(e => e.type === 'discharge').length, ion = G.puds.filter(q => q.ion).length;
    G.p.slots = G.p.slots.map(() => null); LF.battery('p', 170, H * 0.7); const c = G.cells[G.cells.length - 1]; c.pow = 60; LF.step(1 / 60);
    return { quiet, ion, n: G.log.filter(e => e.type === 'discharge').length, hp: [hp, G.b.hp], hit: G.log.filter(e => e.type === 'hit').pop(), left: G.cells.includes(c) };
  });
  check('the water ionized again: with the spent battery gone, nothing discharges', again.quiet === 1 && again.ion > 40, again);
  check('a new battery with 60 charge left discharges it: they take those 60, and it is spent', again.n === 2 && again.hit && again.hit.dmg === 60 && again.hp[1] === Math.max(0, again.hp[0] - 60) && !again.left, again);
  const dries = await E(t.page, () => { const G = LF.G, n = G.puds.length; LF.CARDS.bear.pud = window.__pud; LF.step(12.5); return { n, pud: LF.CARDS.bear.pud, soon: G.puds.length, ages: G.puds.map(q => +q.t.toFixed(2)) }; });
  check('back to 12 s a puddle, 12 s on the whole trail has dried up', dries.pud === 12 && dries.n > 40 && dries.soon === 0, dries);

  // a trail by your own end hurts you
  await fresh(t, 6);
  const own = await E(t.page, () => {
    const G = LF.G, H = LF.H; LF.CARDS.bear.splashOn = false; LF.bear('p', 200, H * 0.95); LF.CARDS.bear.splashOn = true; LF.send('p', 1, 0); LF.step(3);   // (without the puddle it arrives in, which would reach your robot: double)
    G.p.slots = G.p.slots.map(() => null); LF.shoot('p', 140, G.puds.length ? G.puds[0].y : H * 0.95, 1, 0); LF.step(1.5);   // across its trail (the bear starts just off your robot's platform)
    const ionized = G.log.some(e => e.type === 'ionize'), hp = G.p.hp;
    G.p.slots = G.p.slots.map(() => null); LF.battery('p', 260, H * 0.88); LF.step(1 / 60);
    return { ionized, hit: G.log.filter(e => e.type === 'hit').map(e => [e.target, e.dmg]), hp: [hp, G.p.hp] };
  });
  check('ionized water by your own end shocks you too', own.ionized && own.hit.some(h => h[0] === 'p' && h[1] === 150) && own.hp[1] === own.hp[0] - 150, own);

  // a bomb doesn't dissolve; an ionized bear drips ionized water and is part of the shock
  await fresh(t, 8);
  const bomb = await E(t.page, () => {
    const G = LF.G, H = LF.H; LF.bear('p', 200, H * 0.85); LF.send('p', 0, -1); LF.step(4);
    G.p.slots = G.p.slots.map(() => null); LF.ball('p', 200, H * 0.9, 0, -1); LF.step(2);
    return { sol: Math.max(0, ...G.shots.map(d => d.sol || 0)), ionized: G.log.some(e => e.type === 'ionize') };
  });
  check('a Bouncy Bomb (rubber) doesn\'t dissolve', !bomb.ionized && bomb.sol === 0, bomb);
  const bear = await E(t.page, () => {
    const G = LF.G, H = LF.H; G.shots.length = 0; G.p.slots = G.p.slots.map(() => null);
    LF.shoot('p', 200, H * 0.9, 0, -1); let t = 0; while (!G.log.some(e => e.type === 'ionize') && t < 3) { LF.step(1 / 60); t += 1 / 60; }
    const b = G.bears[0], n0 = G.puds.length; LF.step(1);
    const fresh = G.puds.slice(n0), newIon = fresh.every(q => q.ion);
    G.p.slots = G.p.slots.map(() => null); LF.battery('p', 270, b.y); LF.step(1 / 60);
    return { ion: b && b.ion, newPuds: fresh.length, newIon, shocks: G.log.filter(e => e.type === 'shock').map(e => e.what), bears: G.bears.length };
  });
  check('the bear that made the water turns ionized with it, and its new puddles are ionized', bear.ion === true && bear.newPuds > 0 && bear.newIon, bear);
  check('...and the shock takes it too', bear.shocks.includes('bear') && bear.bears === 0, bear);

  // without the card: nothing stands in the bolt's slot
  await fresh(t, 9);
  await E(t.page, () => { LF.G.p.deck[LFSlots.at('bolt')] = null; });
  await stroke(t, boltPts(at.x, at.y, at.k * 1.3), 320); await sleep(80);
  const no = await E(t.page, () => ({ cells: LF.G.cells.length, text: LF.G.texts.map(x => x.s) }));
  check('not made yet: its slot is empty, and a bolt makes nothing', no.cells === 0 && no.text.some(s => /Empty slot/.test(s)), no);
  await E(t.page, () => { LF.ob.own.battery = 1; });
  check('no errors (arena)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 4. a live duel between two phones ----------
if (want(4)) {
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
    // the guest sets a battery down: it shows on the host, on the guest's half (the top of the host's screen)
    const cast = await E(guest.page, () => LF.battery('p', 300, LF.H * 0.8));
    await sleep(700);
    const h1 = await E(host.page, () => LF.G.cells.map(c => ({ own: c.own, x: Math.round(c.x), y: +(c.y / LF.H).toFixed(2) })));
    const g1 = await E(guest.page, () => LF.G.cells.map(c => ({ own: c.own, x: Math.round(c.x), y: +(c.y / LF.H).toFixed(2) })));
    check('the guest\'s battery appears on the host\'s phone, on their half', cast && h1.length === 1 && h1[0].own === 'b' && Math.abs(h1[0].x - 300) < 4 && h1[0].y < 0.25, h1);
    check('...and stays one battery on the guest\'s phone, at the bottom', g1.length === 1 && g1[0].own === 'p' && g1[0].y > 0.75, g1);
    await E(host.page, () => { LF.G.cells[0].pow = 90; }); await sleep(600);
    const gc = await E(guest.page, () => LF.G.cells.map(c => [c.pow, c.cap]));
    check('...its charge comes from the host: 90 of 150', gc.length === 1 && gc[0][0] === 90 && gc[0][1] === 150, gc);
    // the host's bear walks up; the host's star along its trail ionizes it on both phones
    await E(host.page, () => { LF.bear('p', 120, LF.H * 0.8); LF.send('p', 0, -1); });
    await sleep(3200);
    await E(host.page, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); LF.shoot('p', 120, LF.H * 0.86, 0, -1); });
    await host.page.waitForFunction(() => LF.G.log.some(e => e.type === 'ionize'), null, { timeout: 4000 }).catch(() => {});
    await sleep(600);
    const h2 = await E(host.page, () => ({ ion: LF.G.puds.filter(q => q.ion).length, bear: LF.G.bears.map(b => b.ion) }));
    const g2 = await E(guest.page, () => ({ ion: LF.G.puds.filter(q => q.ion).length, n: LF.G.puds.length, bear: LF.G.bears.map(b => b.ion), text: LF.G.texts.map(x => x.s) }));
    check('the host\'s star ionizes the water on the host…', h2.ion > 10 && h2.bear[0] === true, h2);
    check('…and on the guest\'s phone too (its water, and the bear)', g2.ion > 10 && g2.bear[0] === true, g2);
    // the host's battery discharges it: the shock shows on the guest's phone and their water is plain again
    await E(host.page, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); LF.battery('p', 170, LF.H * 0.72); });
    await sleep(400);
    const h3 = await E(host.page, () => ({ d: LF.G.log.filter(e => e.type === 'discharge').length, ion: LF.G.puds.filter(q => q.ion).length, bears: LF.G.bears.length }));
    const g3 = await E(guest.page, () => ({ ion: LF.G.puds.filter(q => q.ion).length, bears: LF.G.bears.length, cells: LF.G.cells.length, text: LF.G.texts.map(x => x.s) }));
    check('the host\'s battery discharges', h3.d === 1 && h3.ion === 0 && h3.bears === 0, h3);
    check('the guest sees it: Discharge!, its water plain again, the bear gone, and the spent battery gone (the guest\'s own still there)', g3.text.includes('Discharge!') && g3.ion === 0 && g3.bears === 0 && g3.cells === 1, g3);
    await shot(guest, 'duel-guest');
  }
  check('no errors on the host', host.errors.length === 0, host.errors.join(' | '));
  check('no errors on the guest', guest.errors.length === 0, guest.errors.join(' | '));
  await host.context.close(); await guest.context.close();
}

console.log(`\n${pass} passed, ${fail} failed`);
await browser.close();
process.exit(fail ? 1 : 0);
