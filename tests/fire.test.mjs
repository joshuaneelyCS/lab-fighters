// Headless checks for the fire rules (the owner, 2026-12-20: common sense fire). What would burn burns until it is gone or water puts it out; on stone, metal, glass and salt a
// fire goes out by itself; a Lithium Battery heats up and explodes; fire races through all the mycelium that is joined up and burns its mushrooms down; water (a puddle, a Water
// Bear) stops it and lights nothing, and a Water Bear walking over the other side's bag puts it out. And a Rubber Hand: it catches a puff, swings it round and throws it, one thing at
// a time. And a Bouncy Bomb (the owner, 2026-12-21): bouncing off a tree it lights nothing, going off it lights a tree and a fungus. Chrome headless shell, no windows.
// Usage: node tests/fire.test.mjs [path/to/index.html] [screenshotDir]   (ONLY=1,3 runs just those sections)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import { levelOne, newMushrooms } from './level-one.mjs';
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

const shotP = async (t, name) => { if (SHOTS) await t.page.screenshot({ path: path.join(SHOTS, name + '.png') }); };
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


const GO = () => { window.again = () => { LF.reset(3); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; LF.G.gate = 0; return LF.G; };
  window.shot = (x, y, s = 'p', at = 0.56) => { const o = TP.bag(s, s === 'p' ? 30 : 370, LF.H * (s === 'p' ? at : 1 - at)); LF.step(0.6); o.hp = o.max = 1e6; LF.puffAt(s, x, y, o); };   // from a bag off to the side, never broken
  window.cells = (own, y0 = 0, y1 = 1) => { const g = LF.myc; let n = 0; if (g) for (let i = 0; i < LFMyc.N; i++) { const y = LFMyc.Y(g, i) / LF.H; if (g.own[i] === own && y >= y0 && y < y1) n++; } return n; };
  window.burnOut = (most = 40) => { let s = 0; while (LF.G.mfires.length && s < most) { LF.step(0.1); s += 0.1; } return +s.toFixed(1); };   // (the fire creeps: on until it is out)
  window.pud = (x, y, r = 12) => LF.G.puds.push({ id: LF.G.nid++, own: 'b', x, y, r, t: -60, seed: 1 });
  window.reachAll = true; LF.CARDS.puffs.reach = 1.2; LF.CARDS.fungus.raceR = 2000; };   // (raceR: as far as the mycelium is joined up, the setting's far end; what the game has is section 20)
const go = async t => { await setup(t); await E(t.page, GO); };

// ---------- 1. what burns, and what doesn't ----------
if (want(1)) {
  const t = await open(OWNED()); await go(t);
  const r = await E(t.page, () => {
    const out = {}, H = LF.H, K = LF.CARDS;
    for (const k of ['wall', 'laser', 'mirror', 'hand', 'frog', 'crawler', 'well', 'puffs', 'spear', 'ball', 'fungus']) {
      const G = again(), lf = [K[k].lifeOn, K[k].pOn]; K[k].lifeOn = K[k].pOn = false; const d0 = K.well.use; K.well.use = 0;
      TP.put('b', k, 200, H * 0.3); LF.step(k === 'fungus' ? 3 : 1.4); const q = TP.has(k, 'b')[0], hp0 = q.hp = q.max = 100; LF.ignite(LF.targets().find(x => x.o === q), { id: 900, own: 'p', lv: 1, dps: 12 });
      const lit = !!q.flame; LF.step(3); const at3 = TP.has(k, 'b').includes(q) && !!q.flame; LF.step(2); const at5 = !!q.flame && TP.has(k, 'b').includes(q); LF.step(20);
      const end = !q.flame; out[k] = { lit, at3, at5, end, gone: !TP.has(k, 'b').includes(q), left: Math.round(q.hp), of: Math.round(hp0), burns: K[k].burns }; [K[k].lifeOn, K[k].pOn] = lf; K.well.use = d0;
    }
    return out;
  });
  const burnt = Object.keys(r).filter(k => r[k].gone).sort().join(), stay = Object.keys(r).filter(k => !r[k].gone).sort().join();
  check('rubber, crawlers, bombs, the bag and mushrooms burn until they are gone', burnt === 'ball,crawler,fungus,hand,puffs' && burnt.split(',').every(k => r[k].lit && (r[k].at5 || k === 'fungus')), r);
  check('...on stone, metal, glass and salt (and a croaker) the fire goes out after four seconds', stay === 'frog,laser,mirror,spear,wall,well' && stay.split(',').every(k => r[k].lit && r[k].at3 && !r[k].at5 && r[k].left > 0), r);
  const w = await E(t.page, () => { const H = LF.H, G = again(); LF.CARDS.hand.lifeOn = false; TP.put('b', 'hand', 200, H * 0.3); LF.step(1.4); const h = G.hands[0]; LF.ignite(LF.targets().find(x => x.o === h), { id: 900, own: 'p', lv: 1, dps: 6 }); LF.step(5); const on = !!h.flame, hp = h.hp; pud(h.x, h.y - 6, 30); LF.step(0.1); const off = !h.flame; LF.step(6); const same = h.hp; LF.CARDS.hand.burns = false; h.burnt = []; G.puds = []; LF.ignite(LF.targets().find(x => x.o === h), { id: 901, own: 'p', lv: 1, dps: 1 }); LF.step(4.5); const self = !h.flame; LF.CARDS.hand.burns = true; LF.CARDS.hand.lifeOn = true; return { on, hp, off, same, self }; });
  check('water puts it out, for good; and each construct has its switch', w.on && w.off && w.same > 0 && Math.abs(w.same - w.hp) < 3.1 && w.self, w);
  const tr = await E(t.page, () => {
    const H = LF.H, run = (by, wet, set) => { const G = again(), K = LF.CARDS.tree; K.lifeOn = false; TP.free(); LF.tree('b', 200, H * 0.3); LF.step(8); const w = LF.treeOf('b');
      if (by === 'puffs') LF.ignite(LF.targets().find(x => x.o === w), { id: 900, own: 'p', lv: 1, dps: 6 }); else LF.treeFire('b', 'p', by);
      let s = 0; const hp0 = w.hp; if (wet) { LF.step(3); s = 3; for (let x = w.x1; x <= w.x2; x += 10) pud(x, w.y, 14); } while (w.fire > 0 && LF.treeOf('b') && s < 60) { LF.step(0.1); s += 0.1; }
      const gone = !LF.treeOf('b'); K.lifeOn = true; return { s: +s.toFixed(1), gone, hp: [Math.round(hp0), Math.round(w.hp)] }; };
    const o = { puff: run('puffs'), bomb: run('ball'), laser: run('laser'), wet: run('puffs', true) }; LF.CARDS.tree.burns = false; o.off = run('puffs'); LF.CARDS.tree.burns = true; LF.CARDS.tree.burnsAny = true; o.any = run('ball'); LF.CARDS.tree.burnsAny = false; return o;
  });
  check('a flaming puff\'s fire burns a Tree Wall down', tr.puff.gone && tr.puff.s > 8 && tr.puff.s < 40, tr);
  check('...water puts it out, a bomb\'s or a laser\'s goes out by itself as before, and both can be switched', !tr.wet.gone && tr.wet.s < 6 && !tr.bomb.gone && Math.abs(tr.bomb.s - 6) < 0.3 && !tr.laser.gone && !tr.off.gone && Math.abs(tr.off.s - 6) < 0.3 && tr.any.gone, tr);
  check('no page errors (what burns)', t.errors.length === 0, t.errors.join(' | ')); await t.context.close();
}

// ---------- 2. a Foxfire Fungus ----------
if (want(2)) {
  const t = await open(OWNED()); await go(t);
  const r = await E(t.page, () => {
    const H = LF.H, G = again(); LF.CARDS.fungus.lifeOn = false; TP.free(); LF.fungus('b', 200, H * 0.3); LF.step(26); const m = G.fungi[0], n0 = cells(2), at = { x: 0, y: 0, d: 0 }; const g = LF.myc;
    for (let i = 0; i < LFMyc.N; i++) if (g.own[i] === 2) { const x = LFMyc.X(g, i), y = LFMyc.Y(g, i), d = Math.hypot(x - m.x, y - m.y); if (d > at.d && y > H * 0.15 && y < H * 0.6) Object.assign(at, { x, y, d }); }
    const L0 = G.log.length; shot(at.x, at.y, 'p', 0.8); TP.land(); const T0 = G.t, left = [], lit0 = !!m.flame, hp = []; let litAt = null, dead = null, all = null;
    for (let i = 0; i < 60 * 45 && dead == null; i++) { LF.step(1 / 60, 60); if (litAt == null && m.flame) litAt = G.t - T0; if (litAt != null && G.fungi.includes(m) && i % 30 === 0) hp.push(m.hp); if (all == null && !G.mfires.length) all = G.t - T0; if (i % 30 === 0) left.push(cells(2)); if (!G.fungi.length) dead = G.t - T0; }
    LF.step(3.5); const after = cells(2); LF.CARDS.fungus.lifeOn = true; const loss = hp.slice(1).map((h, i) => +(hp[i] - h).toFixed(2)).filter(d => d > 0);
    return { far: Math.round(at.d), n0, left: left.slice(0, 24), lit0, litAt, all, dead, after, fungi: G.fungi.length, how: TP.logs('fungusgone').map(e => e.how), hive: TP.logs('hive', L0).length, hub: TP.logs('hub', L0).length, fires: TP.logs('mycfire').length, me: [G.p.hp, G.b.hp], loss: [...new Set(loss)], dps: LF.CARDS.puffs.burn[0] };
  });
  check('lit at its far end, the fire creeps through all the mycelium, a front you can watch (the owner, 2026-12-21: slower, never all at once)', r.n0 > 250 && r.far > 60 && r.all > 5 && r.all < 25 && r.left[2] > r.n0 * 0.75 && r.left[8] < r.left[2] && r.left[8] > r.n0 * 0.1 && r.after === 0, r);
  check('...the mushroom takes fire damage as anything does, and burns down over seconds; the colony is dead and puts up no new mushroom', !r.lit0 && r.litAt > 2 && r.litAt < 15 && r.loss.length && r.loss.every(d => Math.abs(d - r.dps / 2) < 0.01) && r.dead > r.litAt + 5 && r.dead < 45 && r.fungi === 0 && r.how.every(h => h === 'burnt') && !r.hive && !r.hub, r);
  // the owner, 2026-12-21: a hot Cheeto on a fungus put up another mushroom right after (a small one burnt down while its fire still crept on, and what it hadn't got to yet counted as cut off)
  const y = await E(t.page, () => {
    const H = LF.H, out = [];
    for (const grow of [1, 2, 3, 4, 6, 10, 16, 21]) for (const aim of ['m', 'mid', 'edge']) {
      const G = again(); TP.free(); LF.fungus('b', 200, H * 0.3); LF.step(grow); const m = G.fungi[0], g = LF.myc; let x = m.x, y = m.y, far = 0;
      for (let i = 0; i < LFMyc.N; i++) if (g.own[i]) { const cx = LFMyc.X(g, i), cy = LFMyc.Y(g, i), d = Math.hypot(cx - m.x, cy - m.y); if (d > far && cy > H * 0.12) { far = d; if (aim === 'edge') { x = cx; y = cy; } } }
      if (aim === 'mid') y = m.y + far * 0.5;
      // (counted from the moment it lands: one that got big while the puff was in the air put up its two more then, as any does)
      shot(x, y, 'p', 0.8); TP.land(); const L0 = G.log.length, ids = G.fungi.map(q => q.id); let fresh = 0; for (let i = 0; i < 300; i++) { LF.step(0.1); fresh = Math.max(fresh, G.fungi.filter(q => !ids.includes(q.id)).length); }
      out.push({ grow, aim, fresh, hive: TP.logs('hive', L0).length, hub: TP.logs('hub', L0).length, left: G.fungi.length, cells: cells(2) });
    }
    return out.filter(o => o.fresh || o.hive || o.hub || o.left || o.cells);
  });
  check('a Hazard Puff on a fungus, young or grown, on its mushroom, halfway out or at its edge: no new mushroom ever comes up, and it all burns', y.length === 0, y);
  const w = await E(t.page, () => {
    const H = LF.H, run = (gap, race = true) => { const G = again(); LF.CARDS.fungus.lifeOn = false; LF.CARDS.fungus.race = race; TP.free(); LF.fungus('b', 200, H * 0.25); LF.step(40); const y = H * 0.4;
      // a line of water right across the arena, or with a way round it at one side
      for (let x = gap ? 70 : 0; x <= 400; x += 8) pud(x, y, 11); const a0 = cells(2, 0, 0.38), b0 = cells(2, 0.42, 1), m = G.fungi[0], big = G.fungi.length;
      shot(250, H * 0.5); TP.land(); let lit = 0, s = 0; for (; s < 40 && G.mfires.length; s += 0.1) { LF.step(0.1); lit = Math.max(lit, G.fungi.filter(q => q.y < y && q.flame).length); } const a1 = cells(2, 0, 0.38), b1 = cells(2, 0.42, 1), wet = cells(2, 0.395, 0.405); LF.step(30); const o = { a0, b0, a1, b1, wet, lit, big, top: G.fungi.filter(q => q.y < y - 12).length, low: G.fungi.filter(q => q.y > y + 12).length, end: cells(2, 0, 0.38) }; LF.CARDS.fungus.race = true; LF.CARDS.fungus.lifeOn = true; return o; };
    return { line: run(false), round: run(true), off: run(false, false) };
  });
  check('water across it stops the fire: the side it landed on burns off, the other side lives on with its mushroom', w.line.b0 > 150 && w.line.b1 < w.line.b0 * 0.05 && w.line.a1 >= w.line.a0 * 0.95 && w.line.lit === 0 && w.line.top >= 1 && w.line.end > 100, w.line);
  check('...but where there is a dry way round, it finds it and burns the rest too', w.round.b1 < w.round.b0 * 0.05 && w.round.a1 < w.round.a0 * 0.05 && w.round.lit >= 1 && w.round.top === 0, w.round);
  check('racing can be switched off: then it only burns a hole', w.off.b1 > w.off.b0 * 0.7 && w.off.low >= 1 && w.off.top >= 1, w.off);
  const c = await E(t.page, () => {   // the mushroom's own side burns, the rest of its ground is over the water
    const H = LF.H, G = again(); LF.CARDS.fungus.lifeOn = false; TP.free(); LF.fungus('b', 200, H * 0.25); LF.CARDS.fungus.hubsOn = false; LF.step(40); const y = H * 0.4; for (let x = 0; x <= 400; x += 8) pud(x, y, 11); const low0 = cells(2, 0.42, 1), m = G.fungi[0];
    shot(120, H * 0.2); TP.land(); LF.step(1.5); const lit = !!m.flame; burnOut(); LF.step(20); const o = { lit, low0, low1: cells(2, 0.42, 1), dead: !G.fungi.includes(m), hive: TP.logs('hive').length, fungi: G.fungi.map(q => +(q.y / H).toFixed(2)) }; LF.CARDS.fungus.hubsOn = LF.CARDS.fungus.lifeOn = true; return o; });
  check('its mushroom burnt on this side of the water, what is over there grows one of its own and lives', c.lit && c.dead && c.low0 > 150 && c.low1 > c.low0 * 0.9 && c.hive >= 1 && c.fungi.length >= 1 && c.fungi.every(y => y > 0.38), c);
  const s = await E(t.page, () => {   // what stands in it
    const H = LF.H, run = on => { const G = again(); LF.CARDS.fungus.raceOn = on; for (const k of ['fungus', 'hand', 'wall']) LF.CARDS[k].lifeOn = false; TP.free(); LF.fungus('b', 200, H * 0.3); LF.step(22); TP.put('b', 'hand', 120, H * 0.34); TP.put('b', 'wall', 290, H * 0.34); LF.step(1.5); const h = G.hands[0], w = G.b.walls[0], under = LFMyc.at(LF.myc, h.x, h.y); shot(200, H * 0.42); TP.land(); LF.step(5); const o = { under, hand: !!h.flame, wall: !!w.flame, m: !!G.fungi[0].flame }; LF.CARDS.fungus.raceOn = true; for (const k of ['fungus', 'hand', 'wall']) LF.CARDS[k].lifeOn = true; return o; };
    return { on: run(true), off: run(false) }; });
  check('it lights what would burn that stands in it, not stone; and that can be switched off', s.on.under === 2 && s.on.hand && !s.on.wall && s.on.m && !s.off.hand && s.off.m, s);
  check('no page errors (fungus)', t.errors.length === 0, t.errors.join(' | ')); await t.context.close();
}

// ---------- 3. water ----------
if (want(3)) {
  const t = await open(OWNED()); await go(t);
  const r = await E(t.page, () => {
    const H = LF.H, out = {}, K = LF.CARDS;
    { const G = again(); TP.put('b', 'wall', 215, H * 0.33); LF.step(1.3); const w = G.b.walls[0]; pud(200, H * 0.3, 12); shot(200, H * 0.3); TP.land(); out.pud = { hurt: w.hp < w.max, lit: !!w.flame, floor: G.blazes.length, boom: TP.logs('puffboom')[0].wet }; }
    { const G = again(); TP.put('b', 'bear', 200, H * 0.3); TP.put('b', 'wall', 215, H * 0.35); LF.step(1.3); const b = G.bears[0], w = G.b.walls[0]; shot(b.x, b.y); TP.land(); out.bear = { hurt: b.hp < b.max || !G.bears.length, wall: w.hp < w.max, lit: !!w.flame || !!b.flame, floor: G.blazes.length }; }
    { const G = again(); K.fungus.lifeOn = false; TP.free(); LF.fungus('b', 200, H * 0.25); LF.step(24); const n0 = cells(2); pud(200, H * 0.38, 20); shot(200, H * 0.38); TP.land(); LF.step(2); out.myc = [n0, cells(2)]; K.fungus.lifeOn = true; }
    // fire jumps from a wall to the hand by it, not over water between them
    const jump = wet => { const G = again(); K.hand.lifeOn = false; TP.put('b', 'hand', 200, H * 0.3); LF.step(1.3); const h = G.hands[0]; TP.put('b', 'ball', 240, H * 0.3); LF.step(1.2); const d = G.shots[0]; d.x = h.x + 46; d.y = h.y; if (wet) for (let y = -60; y <= 60; y += 8) pud(h.x + 25, h.y + y, 7); LF.ignite(LF.targets().find(q => q.o === d), { id: 900, own: 'p', lv: 1, dps: 1 }); LF.step(2.5); const o = { a: !!d.flame, b: !!h.flame }; K.hand.lifeOn = true; return o; };
    out.dry = jump(false); out.over = jump(true); K.puffs.wetStop = false; out.off = jump(true); K.puffs.wetStop = true;
    return out;
  });
  check('a puff that comes down on a puddle lights nothing: it only goes off', r.pud.hurt && !r.pud.lit && r.pud.floor === 0 && r.pud.boom, r.pud);
  check('...nor on a Water Bear', r.bear.hurt && r.bear.wall && !r.bear.lit && r.bear.floor === 0, r.bear);
  check('...not the mycelium round it either', r.myc[0] > 200 && r.myc[1] >= r.myc[0], r.myc);
  check('fire jumps from thing to thing, never over water (a switch says so)', r.dry.a && r.dry.b && r.over.a && !r.over.b && r.off.b, r);
  const b = await E(t.page, () => {
    const H = LF.H, run = (own, set) => { const G = again(); LF.CARDS.puffs.soak = set; const o = TP.bag('b', 200, H * 0.4); LF.step(0.6); LF.puffAt('b', 200, H * 0.8, o); LF.CARDS.puffs.charge = 60; LF.CARDS.puffs.lifeOn = LF.CARDS.puffs.pOn = false; TP.put(own, 'bear', 200, own === 'p' ? H * 0.56 : H * 0.28); LF.step(0.5); const b = G.bears[0]; LF.send(own, 0, own === 'p' ? -1 : 1); let off = 0; for (let i = 0; i < 60 * 5; i++) { LF.step(1 / 60, 60); off = Math.max(off, Math.abs(b.x - 200)); } const q = TP.logs('baggone')[0]; LF.CARDS.puffs.charge = 0; LF.CARDS.puffs.lifeOn = LF.CARDS.puffs.pOn = true; LF.CARDS.puffs.soak = true; return { how: q && q.how, left: q && q.left, bags: G.bags.length, off: Math.round(off), y: +(b.y / H).toFixed(2), st: b.st }; };
    return { theirs: run('p', true), own: run('b', true), off: run('p', false) };
  });
  check('a Water Bear walks straight over the other side\'s bag and puts it out, with every puff left in it', b.theirs.how === 'doused' && b.theirs.bags === 0 && b.theirs.left >= 2 && b.theirs.off < 3 && b.theirs.st === 'walk' && b.theirs.y < 0.36, b);
  check('...round its own side\'s, and round either with that switched off', !b.own.how && b.own.bags === 1 && b.own.off > 8 && !b.off.how && b.off.bags === 1 && b.off.off > 8, b);
  check('no page errors (water)', t.errors.length === 0, t.errors.join(' | ')); await t.context.close();
}

// ---------- 4. a Lithium Battery ----------
if (want(4)) {
  const t = await open(OWNED()); await go(t);
  const r = await E(t.page, () => {
    const H = LF.H, K = LF.CARDS, G = again(); TP.put('b', 'battery', 200, H * 0.3); TP.put('b', 'wall', 200, H * 0.35); LF.step(1.3); const c = G.cells[0], w = G.b.walls[0]; w.hp = w.max = 300; c.hp = 12; shot(c.x, c.y); TP.land();
    const t0 = G.t, lit = !!c.flame, hp = c.hp, w0 = w.hp, look = []; let s = 0; while (G.cells.length && s < 6) { if (look.length < 3 && s >= look.length * 1.3) look.push(+LF.cellLook(c).heat.toFixed(2)); LF.step(1 / 60, 60); s = G.t - t0; } const w1 = w.hp; LF.step(0.3);
    return { lit, hp, look, s: +s.toFixed(2), heat: K.battery.heat, blow: TP.logs('cellblow')[0], w: [w0, Math.round(w1)], dmg: K.battery.blow[0], lit2: !!w.flame, me: [G.p.hp, G.b.hp] };
  });
  check('a puff heats a battery up (even one it would have broken), hotter and hotter, and after three seconds it explodes', r.lit && r.hp >= 1 && r.look[2] > r.look[1] && r.look[1] > r.look[0] && Math.abs(r.s - r.heat) < 0.2 && r.blow, r);
  check('...hurting what stands by it, and never a player', r.w[0] - r.w[1] >= r.dmg && r.w[0] - r.w[1] <= r.dmg + 24 && r.lit2 && r.me[0] === 250 && r.me[1] === 250, r);
  const c = await E(t.page, () => {
    const H = LF.H, K = LF.CARDS, out = {}; let G = again(); const xs = [100, 150, 200]; for (const x of xs) TP.put('b', 'battery', x, H * 0.3); LF.step(0.8); LF.ignite(LF.targets().find(q => q.o === G.cells[0]), { id: 900, own: 'p', lv: 1, dps: 6 }); LF.step(12); out.chain = TP.logs('cellblow').length; out.left = G.cells.length;
    G = again(); TP.put('b', 'battery', 200, H * 0.3); LF.step(0.8); let q = G.cells[0]; LF.ignite(LF.targets()[0], { id: 900, own: 'p', lv: 1, dps: 6 }); LF.step(2); pud(q.x, q.y, 20); LF.step(0.1); G.puds = []; LF.step(5); out.cooled = { in: G.cells.includes(q), fire: !!q.flame, hp: q.hp, blow: TP.logs('cellblow').length };
    G = again(); K.battery.burns = false; TP.put('b', 'battery', 200, H * 0.3); LF.step(0.8); q = G.cells[0]; LF.ignite(LF.targets()[0], { id: 900, own: 'p', lv: 1, dps: 6 }); LF.step(4.6); out.off = { in: G.cells.includes(q), fire: !!q.flame, hp: q.hp }; K.battery.burns = true;
    G = again(); K.battery.life = 2; TP.put('b', 'battery', 200, H * 0.3); LF.step(0.8); LF.ignite(LF.targets()[0], { id: 900, own: 'p', lv: 1, dps: 6 }); LF.step(3.4); out.timeUp = [TP.logs('cellblow').length, TP.logs('expire').length]; K.battery.life = 10; return out;
  });
  check('one sets off the next', c.chain === 3 && c.left === 0, c);
  check('water in time cools it; switched off, it only burns a little; and its time running out never saves it', c.cooled.in && !c.cooled.fire && c.cooled.hp === 50 && !c.cooled.blow && c.off.in && !c.off.fire && c.off.hp < 50 && c.timeUp.join() === '1,0', c);
  check('no page errors (battery)', t.errors.length === 0, t.errors.join(' | ')); await t.context.close();
}

// ---------- 5. a Rubber Hand ----------
if (want(5)) {
  const t = await open(OWNED()); await go(t);
  const r = await E(t.page, () => {
    const H = LF.H, G = again(); TP.put('b', 'hand', 200, H * 0.28); LF.step(1.6); const h = G.hands[0]; shot(h.x, h.y + 10); const o = G.bags[0]; let s = 0; while (!TP.logs('grab').length && s < 3) { LF.step(1 / 60, 60); s += 1 / 60; }
    const p = G.puffs[0], T = p.sw && p.sw.T, g = TP.logs('grab')[0], pts = [], hands = []; let held = 0, st = []; while (p.held != null && held < 3) { pts.push([p.x - h.x, p.y - h.y, p.z]); const P = LF.handPose(h); hands.push(Math.hypot(P.x - p.x, P.y - p.y)); st.push(P.st); LF.step(1 / 60, 60); held += 1 / 60; }
    let turn = 0; for (let i = 1; i < pts.length; i++) { let d = Math.atan2(pts[i][1], pts[i][0]) - Math.atan2(pts[i - 1][1], pts[i - 1][0]); while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; turn += d; }
    const bat = TP.logs('puffbat')[0], after = LF.handPose(h).st, z0 = +p.z.toFixed(1), x0 = [p.x, p.y]; LF.step(1 / 60, 60); const jump = Math.hypot(p.x - x0[0], p.y - x0[1], p.z - z0);
    return { g, T, held: +held.toFixed(2), turn: +(turn * 180 / Math.PI).toFixed(0), z: +Math.max(...pts.map(q => q[2])).toFixed(1), grip: +Math.max(...hands.slice(8)).toFixed(1), st: [...new Set(st)], bat, after, jump: +jump.toFixed(1), own: p.own, to: +(p.y1 / H).toFixed(2), bag: +(o.y / H).toFixed(2) };
  });
  check('a hand catches a puff, closes on it and swings it right round before it throws it', r.g && r.g.what === 'puffs' && r.held > 0.35 && r.held < 1.2 && Math.abs(r.turn) > 330 && r.z === 12 && r.grip < 3 && r.st.join() === 'hold', r);
  check('...then its palm springs back, and the puff flies off from there, back where it came from', r.bat && !r.bat.mine && r.after === 'fling' && r.jump < 12 && r.own === 'b' && Math.abs(r.to - r.bag) < 0.06, r);
  const m = await E(t.page, () => {
    const H = LF.H, K = LF.CARDS, out = {};
    { const G = again(); K.hand.lifeOn = false; TP.put('b', 'hand', 200, H * 0.28); LF.step(1.6); const h = G.hands[0]; h.hp = h.max = 1e5; for (let i = 0; i < 2; i++) { const o = TP.bag('p', i ? 370 : 30, H * 0.5); LF.step(i ? 0.6 : 0); } LF.step(0.6); const [a, b] = G.bags; a.hp = b.hp = 1e6; LF.puffAt('p', h.x - 6, h.y, a); LF.step(0.2); LF.puffAt('p', h.x + 6, h.y, b); let most = 0; for (let i = 0; i < 240; i++) { LF.step(1 / 60, 60); most = Math.max(most, G.puffs.filter(p => p.held != null).length); } out.two = { most, grabs: TP.logs('grab').length, booms: TP.logs('puffboom').map(e => [Math.round(Math.hypot(e.x - h.x, e.y - h.y)), e.own]).slice(0, 1) }; }
    const stars = (one, late = 0.02) => { const G = again(); K.hand.one = one; TP.put('b', 'hand', 200, H * 0.3); LF.step(1.6); const h = G.hands[0]; h.hp = h.max = 1e5; TP.free(); LF.shoot('p', 196, H * 0.6, 0, -1); LF.step(late); TP.free(); LF.shoot('p', 206, H * 0.6, 0, -1); let most = 0, past = false; const all = G.shots.slice(); for (let i = 0; i < 240; i++) { LF.step(1 / 60, 60); most = Math.max(most, G.shots.filter(d => d.held != null).length); past = past || all.some(d => d.y < h.y - 60 && d.own === 'p'); } K.hand.one = true; return { n: all.length, most, past, grabs: TP.logs('grab').length }; };
    out.stars = stars(true); out.off = stars(false); out.next = stars(true, 0.3);
    { const G = again(); TP.put('b', 'hand', 200, H * 0.3); LF.step(1.6); const h = G.hands[0]; h.hp = h.max = 1e5; shot(h.x, h.y); let s = 0; while (!TP.logs('grab').length && s < 3) { LF.step(1 / 60, 60); s += 1 / 60; } TP.free(); LF.shoot('p', 200, h.y + 60, 0, -1); const d = G.shots[0]; d.y = h.y + 44; LF.step(0.45); out.mixed = { puff: G.puffs[0].held != null, star: d.held == null, past: d.y < h.y }; }
    K.hand.lifeOn = true; return out;
  });
  check('it throws one thing at a time: a second puff goes off where it lands', m.two.most === 1 && m.two.grabs === 1 && m.two.booms[0][0] < 20 && m.two.booms[0][1] === 'p', m.two);
  check('...a second star flies on past it (and that can be switched off)', m.stars.n === 2 && m.stars.most === 1 && m.stars.past && m.stars.grabs === 1 && m.off.most === 2 && m.off.grabs === 2, m);
  check('...and once it has thrown the first, it catches the next', m.next.most === 1 && m.next.grabs === 2, m.next);
  check('...and so does a star while it swings a puff', m.mixed.puff && m.mixed.star && m.mixed.past, m.mixed);
  check('no page errors (hand)', t.errors.length === 0, t.errors.join(' | ')); await t.context.close();
}

// ---------- 6. a live duel: both phones see the same ----------
if (want(6)) {
  const host = await open(OWNED(), { peer: true });
  await tap(host, '.nv[data-go="social"]'); await sleep(400); await tap(host, '#socS [data-act="duel"]');
  await host.page.waitForFunction(() => LF.net.state === 'link' && !document.getElementById('link').hidden, null, { timeout: 5000 });
  await host.page.fill('#lnName', 'Hosty'); await tap(host, '#lnGo');
  await host.page.waitForFunction(() => LF.link.state === 'waiting', null, { timeout: 5000 });
  const code = await E(host.page, () => LF.link.code), guest = await open(OWNED(), { peer: true, query: '?duel=' + code });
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
    for (const p of [host, guest]) { await E(p.page, HELP); await E(p.page, GO); }
    await E(host.page, () => { LF.bot(false); LF.CARDS.puffs.charge = 0.2; });
    // the host's puff comes down in the guest's hand: swung round on both phones, then thrown back
    await E(guest.page, () => { TP.put('p', 'hand', 200, LF.H * 0.7); window.__h = []; const f = () => { const p = LF.G.puffs[0], h = LF.G.hands[0]; if (p && h) window.__h.push([p.held === h.id ? 1 : 0, p.x - h.x, p.y - h.y, p.x, p.y, performance.now(), LF.handPose(h).st]); window.__raf = requestAnimationFrame(f); }; f(); });
    await E(host.page, () => { window.__b = TP.bag('p', 60, LF.H * 0.6).id; }); await sleep(1900);
    const sent = await E(host.page, () => { const h = LF.G.hands.find(h => h.own === 'b'), o = LF.G.bags.find(b => b.id === window.__b); return !!h && !!o && LF.puffAt('p', h.x, h.y, o); });
    await host.page.waitForFunction(() => LF.G.log.some(e => e.type === 'puffbat'), null, { timeout: 8000, polling: 20 }).catch(() => {}); await sleep(500);
    const g = await E(guest.page, () => { cancelAnimationFrame(window.__raf); const L = window.__h, H = L.filter(q => q[0]); let turn = 0, jump = 0; for (let i = 1; i < H.length; i++) { let d = Math.atan2(H[i][2], H[i][1]) - Math.atan2(H[i - 1][2], H[i - 1][1]); while (d > Math.PI) d -= 2 * Math.PI; while (d < -Math.PI) d += 2 * Math.PI; turn += d; } for (let i = 1; i < L.length; i++) { const dt = Math.max(16, L[i][5] - L[i - 1][5]); jump = Math.max(jump, Math.hypot(L[i][3] - L[i - 1][3], L[i][4] - L[i - 1][4]) / dt * 16); }
      const p = LF.G.puffs[0]; return { n: H.length, turn: Math.round(turn * 180 / Math.PI), jump: +jump.toFixed(1), st: [...new Set(H.map(q => q[6]))], own: p && p.own, held: p && p.held }; });
    check('the guest\'s hand catches the host\'s puff and swings it round on the guest\'s phone too', sent && g.n > 10 && Math.abs(g.turn) > 250 && g.st.includes('hold') && g.own === 'p' && g.held == null, { sent, g });
    await sleep(2500);
    // the guest's fungus, lit by the host's bomb going off on its mushroom: it burns on both phones
    await E(host.page, () => { LF.G.bags = []; LF.G.hands = []; LF.G.puds = []; }); await E(guest.page, () => { TP.free(); LF.fungus('p', 200, LF.H * 0.72); }); await sleep(900);
    await E(host.page, () => { LF.manual(true); for (let i = 0; i < 20; i++) LF.step(1); LF.G.p.hp = LF.G.b.hp = 250; LF.G.clock = 100; LF.manual(false); LF.net.dirty = true; }); await sleep(3500);
    await E(guest.page, () => { window.__f = 0; const f = () => { window.__f = Math.max(window.__f, LF.G.flares.length); window.__raf = requestAnimationFrame(f); }; f(); });
    const mine = await E(guest.page, () => cells(1)), h0 = await E(host.page, () => cells(2));
    await E(host.page, () => { const m = LF.G.fungi[0]; TP.free(); LF.ball('p', m.x, m.y + 60, 0, -1); window.__t = LF.G.t; });
    await sleep(1500); await host.page.waitForFunction(() => !LF.G.mfires.length, null, { timeout: 30000, polling: 100 }).catch(() => {}); await sleep(600); const seen = await E(guest.page, () => { cancelAnimationFrame(window.__raf); return window.__f; });
    const g1 = await E(guest.page, () => ({ n: cells(1), lit: LF.G.fungi.some(m => m.flame) })), h1 = await E(host.page, () => ({ n: cells(2), lit: LF.G.fungi.some(m => m.flame), log: LF.G.log.filter(e => /mycfire|mycburnt/.test(e.type)).length, boom: LF.G.log.filter(e => e.type === 'boom').map(e => e.on) }));
    check('a bomb going off on the guest\'s mushroom sends fire creeping through its mycelium on both phones', h1.boom.join() === 'fungus' && h0 > 150 && mine > h0 * 0.8 && seen > 5 && h1.n < h0 * 0.1 && g1.n < h0 * 0.12 && h1.lit && g1.lit, { h0, mine, seen, h1, g1 });
    await host.page.waitForFunction(() => !LF.G.fungi.length, null, { timeout: 30000, polling: 100 }).catch(() => {}); await sleep(1500); const e1 = await Promise.all([host, guest].map(p => E(p.page, () => LF.G.fungi.length))); check('...and the mushroom burns down on both', e1.join() === '0,0', e1);
    // a slow connection: all of it has burnt before the guest's phone hears of it. It goes up in flames there all the same
    await E(guest.page, () => { TP.free(); LF.fungus('p', 200, LF.H * 0.72); }); await sleep(900);
    await E(host.page, () => { LF.manual(true); for (let i = 0; i < 12; i++) LF.step(1); LF.G.p.hp = LF.G.b.hp = 250; LF.G.clock = 100; LF.manual(false); LF.net.dirty = true; }); await sleep(3500);
    await E(guest.page, () => { window.__f = 0; const f = () => { window.__f = Math.max(window.__f, LF.G.flares.length); window.__raf = requestAnimationFrame(f); }; f(); });
    await E(host.page, () => { const m = LF.G.fungi[0]; LF.manual(true); const v = LF.CARDS.fungus.raceV; LF.CARDS.fungus.raceV = 3000; LF.mycFire([[m.x + 20, m.y + 20]], 30, { id: 902, own: 'p', lv: 1, dps: 0.5 }); LF.step(0.9); LF.CARDS.fungus.raceV = v; LF.manual(false); LF.net.dirty = true; }); await sleep(1500);
    const slow = await E(guest.page, () => { cancelAnimationFrame(window.__raf); return { most: window.__f, left: cells(1) }; }); check('...and on a slow connection, with all of it burnt before the guest hears of it, the guest still sees the flames', slow.most > 15 && slow.left < 60, slow);
    await sleep(5000);
    // a battery explodes on both
    await E(guest.page, () => { TP.put('p', 'battery', 200, LF.H * 0.75); }); await sleep(900);
    await E(host.page, () => LF.ignite(LF.targets().find(q => q.k === 'battery'), { id: 901, own: 'p', lv: 1, dps: 6 })); await sleep(2000);
    const heat = await E(guest.page, () => LF.G.cells[0] && +LF.cellLook(LF.G.cells[0]).heat.toFixed(2)); await sleep(1800); const cellsN = await Promise.all([host, guest].map(p => E(p.page, () => LF.G.cells.length)));
    check('a battery heats up and explodes on both', heat > 0.4 && heat < 0.95 && cellsN.join() === '0,0', { heat, cellsN });
  }
  check('no errors on the host', host.errors.length === 0, host.errors.join(' | ')); check('no errors on the guest', guest.errors.length === 0, guest.errors.join(' | '));
  await host.context.close(); await guest.context.close();
}

// ---------- 7. in the 3D arena ----------
if (want(7)) {
  const t = await open(OWNED(), { query: '?a3' });
  await E(t.page, () => { LF.showScr('arena'); LF.reset(3, true); LF.manual(true); LF.bot(false); });
  await t.page.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 60000 }); await E(t.page, HELP); await E(t.page, GO);
  const frames = n => E(t.page, n => new Promise(ok => { let i = 0; const f = () => ++i < n ? requestAnimationFrame(f) : ok(); requestAnimationFrame(f); }), n), fx = () => E(t.page, () => LF.arena3d().info.fx);
  await E(t.page, () => { again(); LF.CARDS.puffs.charge = 0; TP.free(); LF.fungus('b', 200, LF.H * 0.3); LF.step(26); }); await frames(3); const q0 = await fx();
  await E(t.page, () => { shot(120, LF.H * 0.42); TP.land(); LF.step(0.3); }); await frames(3); const q1 = await fx(), n = await E(t.page, () => LF.G.flares.length); await shotP(t, 'fungus-race');
  await E(t.page, () => LF.step(0.35)); await frames(3); await shotP(t, 'fungus-race-2'); await E(t.page, () => LF.step(1)); await frames(3); await shotP(t, 'fungus-burns');
  check('the fire racing through the mycelium is flames and light', n > 10 && q1.quads > q0.quads + 15, { q0, q1, n });
  // what is left behind the front: it glows, then chars (the mycelium's own burn layer); what burns goes black, and what burns away crumbles to ash where it stood
  const ch = await E(t.page, () => { again(); LF.CARDS.puffs.charge = 0; TP.free(); LF.fungus('b', 200, LF.H * 0.3); LF.CARDS.fungus.hubsOn = false; LF.step(22); TP.put('b', 'hand', 300, LF.H * 0.36); LF.step(1.5); shot(110, LF.H * 0.44); TP.land(); LF.step(3); return 0; });
  await frames(3); const c1 = await E(t.page, () => ({ myc: LF.arena3d().info.myc, m: LF.G.fungi[0] && { char: +(LF.G.fungi[0].char || 0).toFixed(2), flame: !!LF.G.fungi[0].flame } })); await shotP(t, 'fungus-chars');
  await E(t.page, () => { let s = 0; while (LF.G.fungi.length && s < 30) { LF.step(0.1); s += 0.1; } LF.step(0.4); }); await frames(3); const c2 = await E(t.page, () => ({ ashes: LF.G.ashes.map(a => a.k), things: LF.arena3d().info.things.filter(k => k === 'fungus').length, gone: LF.G.log.filter(e => e.type === 'fungusgone').map(e => e.how) })); await shotP(t, 'fungus-ash');
  await E(t.page, () => LF.step(LF.CARDS.puffs.ash + 0.2)); await frames(3); const c3 = await E(t.page, () => ({ ashes: LF.G.ashes.length, burning: LF.arena3d().info.myc && LF.arena3d().info.myc.burning }));
  check('behind the front the mycelium glows and chars, and a burning mushroom goes black', c1.myc && c1.myc.burning > 100 && c1.myc.dying < 60 && c1.m && c1.m.flame && c1.m.char > 0.1, c1);
  check('...burnt down, it falls to ash where it stood: no pink burst', c2.ashes.join() === 'fungus' && c2.things === 1 && c2.gone.join() === 'burnt' && c3.ashes === 0, { c2, c3 });
  await E(t.page, () => { again(); TP.put('b', 'battery', 200, LF.H * 0.34); LF.step(0.8); LF.ignite(LF.targets()[0], { id: 900, own: 'p', lv: 1, dps: 6 }); LF.step(2.6); }); await frames(3); await shotP(t, 'battery-hot');
  await E(t.page, () => LF.step(0.5)); await frames(3); await shotP(t, 'battery-blows');
  await E(t.page, () => { again(); TP.put('b', 'hand', 200, LF.H * 0.34); LF.step(1.6); shot(200, LF.H * 0.34); let s = 0; while (!TP.logs('grab').length && s < 3) { LF.step(1 / 60, 60); s += 1 / 60; } LF.step(0.22); }); await frames(3); await shotP(t, 'hand-swings-puff');
  await E(t.page, () => LF.step(0.2)); await frames(3); await shotP(t, 'hand-swings-puff-2'); await E(t.page, () => { let s = 0; while (!TP.logs('puffbat').length && s < 3) { LF.step(1 / 60, 60); s += 1 / 60; } LF.step(0.12); }); await frames(3); await shotP(t, 'hand-throws-puff');
  check('no page errors (3D: its shaders compile)', t.errors.length === 0, t.errors.join(' | ')); await t.context.close();
}

// ---------- 8. a Bouncy Bomb: only one that goes off lights a tree or a fungus (the owner, 2026-12-21) ----------
if (want(8)) {
  const t = await open(OWNED()); await go(t);
  await E(t.page, () => {
    // a bomb of s's from (x, y) straight on; last: its next hit sets it off
    window.bomb = (s, x, y, uy, last) => { const G = LF.G; TP.free(); LF.ball(s, x, y, 0, uy); TP.free(); const d = G.shots[G.shots.length - 1]; if (last) { d.bnc = 0; d.hp = d.max * 0.03; } return d; };
    window.till = (d, max = 8) => { let s = 0; while (LF.G.shots.includes(d) && !d.dead && s < max) { LF.step(1 / 60, 60); s += 1 / 60; } return s; };
    window.oldTree = () => { LF.CARDS.tree.lifeOn = false; TP.free(); LF.tree('p', 200, LF.H * 0.7); LF.step(20); return LF.treeOf('p'); };
    window.lit = () => TP.logs('ignite').filter(e => e.by === 'ball').length;
  });
  const r = await E(t.page, () => {
    const H = LF.H, out = {};
    const off = (s, set) => { const G = again(), w = oldTree(); LF.CARDS.tree.bounceLit = set; const hp = w.hp, d = bomb(s, 200, s === 'b' ? H * 0.5 : w.y + 60, s === 'b' ? 1 : -1); let s0 = 0; while (d.sqT == null && s0 < 5) { LF.step(1 / 60, 60); s0 += 1 / 60; } LF.step(0.3); LF.CARDS.tree.bounceLit = false; return { off: TP.logs('rebound').length, on: TP.logs('rebound')[0] && TP.logs('rebound')[0].wall === w.id, booms: TP.logs('boom').length, fire: w.fire, lit: lit(), hurt: Math.round(hp - w.hp) }; };
    out.theirs = off('b', false); out.yours = off('p', false); out.set = off('b', true);
    { again(); const w = oldTree(), hp = w.hp, d = bomb('b', 200, H * 0.5, 1, true); till(d); out.blast = { on: TP.logs('boom').map(e => e.wall === w.id), fire: w.fire > 5, lit: lit(), hurt: w.hp < hp }; }
    { again(); const w = oldTree(); TP.put('p', 'crawler', 200, w.y - 30); LF.step(0.3); const c = LF.G.crawlers[0], d = bomb('b', 200, H * 0.45, 1); for (let i = 0; i < 400 && !TP.logs('boom').length; i++) { c.x = 200; c.y = w.y - 5; LF.step(1 / 60, 60); } const b = TP.logs('boom')[0]; out.near = { on: b && b.on, far: b && Math.round(w.y - b.y), fire: w.fire > 4, off: TP.logs('rebound').length }; }
    LF.CARDS.tree.lifeOn = true; return out;
  });
  check('a bomb of theirs that bounces off a Tree Wall hurts it (the owner, 2027-01-01), but doesn\'t light it', r.theirs.off >= 1 && r.theirs.on && !r.theirs.booms && r.theirs.fire === 0 && r.theirs.lit === 0 && r.theirs.hurt > 0 && r.theirs.hurt <= 20, r.theirs);   // (20 at level 1, less what it has healed since)
  check('...nor does one of your own, which flies past it', r.yours.off === 0 && r.yours.fire === 0 && r.yours.lit === 0, r.yours);
  check('one that goes off on it does', r.blast.on.join() === 'true' && r.blast.fire && r.blast.lit === 1 && r.blast.hurt, r.blast);
  check('...and so does one that goes off on something close by', r.near.on === 'crawler' && r.near.far <= 40 && r.near.fire && r.near.off === 0, r.near);
  check('the Balance Lab can let a bounce light it again', r.set.off >= 1 && r.set.fire > 0 && r.set.lit === 1, r.set);

  const f = await E(t.page, () => {
    const H = LF.H, F = LF.CARDS.fungus, out = {}; F.lifeOn = F.hubsOn = false; LF.CARDS.wall.lifeOn = false;
    // the other side's fungus, grown; a wall of theirs standing in it for the bomb to meet
    const grown = () => { const G = again(); TP.free(); LF.fungus('b', 200, H * 0.25); LF.step(26); TP.put('b', 'wall', 200, H * 0.4); LF.step(1.4); return G; };
    const from = (w, last) => bomb('p', (w.x1 + w.x2) / 2, w.y + 70, -1, last);
    { const G = grown(), w = G.b.walls[0], n0 = cells(2), d = from(w); let s = 0; while (d.sqT == null && s < 5) { LF.step(1 / 60, 60); s += 1 / 60; } LF.step(0.2); out.off = { off: TP.logs('rebound').length, booms: TP.logs('boom').length, fires: TP.logs('mycfire').length + TP.logs('mycburn').length, lit: !!G.fungi[0].flame, kept: cells(2) / n0 }; }
    const blast = (o = {}) => { const G = grown(), w = G.b.walls[0], n0 = cells(2), m = G.fungi[0]; F.bombLit = o.set !== false; LF.CARDS.puffs.both = o.both !== false; if (o.wet) for (let x = -16; x <= 16; x += 8) for (let y = -8; y <= 16; y += 8) pud((w.x1 + w.x2) / 2 + x, w.y + y, 10);
      const d = from(w, true); d.own = o.own || d.own; till(d); LF.step(1.5); burnOut(); const q = { booms: TP.logs('boom').map(e => e.on), fires: TP.logs('mycfire').length, holes: TP.logs('mycburn').length, n0, left: cells(2) / n0, lit: !!m.flame || TP.logs('fungusgone').some(e => e.id === m.id && e.how === 'burnt'), wall: !!w.flame }; if (o.on) { LF.step(14); q.how = TP.logs('fungusgone').map(e => e.how); q.fungi = G.fungi.length; q.end = cells(2); } F.bombLit = LF.CARDS.puffs.both = true; return q; };
    out.blast = blast({ on: true }); out.wet = blast({ wet: true }); out.off2 = blast({ set: false });
    { const G = again(); TP.free(); LF.fungus('b', 200, H * 0.3); LF.step(12); const m = G.fungi[0]; m.hp = m.max = 5000; const d = bomb('p', m.x, m.y + 60, -1); till(d); LF.step(0.1); out.hit = { on: TP.logs('boom').map(e => e.on), took: Math.round(5000 - m.hp) > 0, lit: !!m.flame }; LF.step(3); out.hit.on3 = !!m.flame; }
    { const G = again(); TP.free(); LF.fungus('b', 200, H * 0.3); LF.step(1); const m = G.fungi[0]; m.hp = m.max = 5000; if (LF.myc) LF.mycBurn(m.x, m.y, 60); const d = bomb('p', m.x, m.y + 60, -1); LF.CARDS.puffs.both = false; till(d); out.bare = !!m.flame; LF.CARDS.puffs.both = true; }
    F.lifeOn = F.hubsOn = LF.CARDS.wall.lifeOn = true; return out;
  });
  check('a bomb that bounces off a wall in the mycelium burns nothing', f.off.off >= 1 && !f.off.booms && !f.off.fires && !f.off.lit && f.off.kept > 0.97, f.off);
  check('one that goes off there sets it on fire: it races through the mycelium and lights the mushroom, not the stone', f.blast.booms.length === 1 && f.blast.fires >= 1 && f.blast.n0 > 200 && f.blast.left < 0.1 && f.blast.lit && !f.blast.wall, f.blast);
  check('...and burns it down', f.blast.how.join() === 'burnt' && f.blast.fungi === 0 && f.blast.end === 0, f.blast);
  check('a mushroom a bomb goes off on burns, on bare ground too', f.hit.on.join() === 'fungus' && f.hit.took && f.hit.lit && f.hit.on3 && f.bare, [f.hit, f.bare]);
  check('a bomb that goes off on water lights nothing', f.wet.booms.length === 1 && !f.wet.fires && !f.wet.lit && f.wet.left > 0.9, f.wet);
  check('switched off, its blast only burns a hole', f.off2.booms.length === 1 && !f.off2.fires && f.off2.holes >= 1 && !f.off2.lit && f.off2.left > 0.7, f.off2);
  check('no page errors (bombs)', t.errors.length === 0, t.errors.join(' | ')); await t.context.close();
}


// ---------- 20. a burnt patch, never the whole of it; and a Water Bear puts fires out every time (the owner, 2026-12-22) ----------
if (want(20)) {
  const t = await open(OWNED()); await go(t);
  const r = await E(t.page, () => {
    const H = LF.H, out = {}, K = LF.CARDS; K.fungus.raceR = LFBalance.defaults().cards.fungus.raceR; K.fungus.hubsOn = false;
    const grown = () => { const G = again(); K.fungus.lifeOn = false; TP.free(); LF.fungus('b', 200, H * 0.25); LF.step(30); return G; };
    { const G = grown(), m = G.fungi[0], n0 = cells(2), y = m.y + 130; shot(200, y); TP.land(); LF.step(8); let far = 0, burnt = 0; for (let i = 0; i < LFMyc.N; i++) if (LF.G.mycLit && LF.G.mycLit[i] > 0 && ++burnt) far = Math.max(far, Math.hypot(LFMyc.X(LF.myc, i) - 200, LFMyc.Y(LF.myc, i) - y)); out.patch = { n0, left: 1 - burnt / n0, far: Math.round(far), top: K.puffs.radius + K.fungus.raceR, lit: !!m.flame, there: G.fungi.includes(m), on: G.mfires.length }; }
    { const G = grown(), m = G.fungi[0]; shot(200, m.y + 60); TP.land(); let lit = false; for (let i = 0; i < 80 && !lit; i++) { LF.step(0.1); lit = !!m.flame; } LF.step(1); out.base = { lit }; }
    // a bear set down on a fire
    const burning = (x, y) => { const G = again(); TP.put('p', 'hand', x, y); LF.step(1); const h = G.hands[0]; LF.ignite(LF.targets().find(q => q.o === h), { id: 900, own: 'b', lv: 1, dps: 1 }); return h; };
    { const h = burning(200, H * 0.7), was = !!h.flame; TP.free(); LF.bear('p', 235, H * 0.7); LF.step(0.1); const o = { was, out: !h.flame }; h.burnt = []; LF.ignite(LF.targets().find(q => q.o === h), { id: 901, own: 'b', lv: 1, dps: 1 }); o.safe = !h.flame; LF.step(K.bear.splashT + 0.5); o.dry = !LF.G.puds.length; out.arrive = o; }
    { const G = again(); LF.blaze(150, H * 0.7, { id: 902, own: 'b', lv: 1, dps: 1 }); const was = G.blazes.length; TP.free(); LF.bear('p', 150, H * 0.7); LF.step(0.1); out.floor = { was, now: G.blazes.length }; }
    { const G = grown(); shot(200, H * 0.42); TP.land(); LF.step(0.3); const on = G.mfires.length; G.bears.length = 0; TP.free(); K.bear.splash = 90; LF.bear('b', 200, H * 0.42); K.bear.splash = 42; const n = cells(2); LF.step(3); out.front = { on, off: G.mfires.length, n, now: cells(2) }; }
    // one that walks by, at every distance its body or trail touches: always out
    K.bear.splashOn = false;
    out.walk = ['wall', 'hand', 'puffs', 'battery'].map(k => { let n = 0, all = 0; for (const dx of [-24, -12, 0, 12, 24]) { const G = again(); K[k].lifeOn = false; TP.put('p', k, 200, H * 0.66); LF.step(1.2); const t0 = LF.targets().find(q => q.k === k); LF.ignite(t0, { id: 903, own: 'b', lv: 1, dps: 0.1 }); if (!t0.o.flame) continue; t0.o.flame.t = 60; all++; TP.free(); LF.bear('p', 200 + dx, H * 0.8); LF.send('p', 0, -1); for (let i = 0; i < 70 && t0.o.flame; i++) LF.step(0.05); if (!t0.o.flame && !t0.o.dead && t0.o.st !== 'gone') n++; } return [k, n, all]; });
    { const G = again(); TP.put('p', 'tree', 200, H * 0.7); LF.step(1); const w = G.p.walls[0]; LF.treeFire('p', 'b'); TP.free(); K.bear.splashOn = true; LF.bear('p', 200, H * 0.74); LF.step(0.6); out.tree = w.fire; }
    return out;
  });
  check('fire on mycelium burns a patch round where it took hold, and dies out: the rest and its mushroom live on', r.patch.left > 0.55 && r.patch.left < 1 && r.patch.far > 40 && r.patch.far <= r.patch.top + 12 && !r.patch.lit && r.patch.there && !r.patch.on, r.patch);
  check('...but one that gets to the foot of a mushroom sets it on fire', r.base.lit, r.base);
  check('a Water Bear arrives in a puddle: what burns there goes out, and doesn\'t catch fire again while it lasts; then it dries up', r.arrive.was && r.arrive.out && r.arrive.safe && r.arrive.dry, r.arrive);
  check('...a burning floor goes out under it, and fire creeping through mycelium stops at it', r.floor.was === 1 && r.floor.now === 0 && r.front.on > 0 && r.front.off === 0 && r.front.now >= r.front.n, [r.floor, r.front]);
  check('walking by, it puts out whatever it touches, every time', r.walk.every(q => q[2] === 5 && q[1] === 5), r.walk);
  check('...a burning Tree Wall too, in about half a second', r.tree === 0, r.tree);
  await t.context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
