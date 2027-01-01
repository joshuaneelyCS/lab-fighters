// Headless checks for how the cards meet: a Laser Cannon's beam burns for a while, harder the longer it burns, and what is in its path
// soaks it up in turn (the first thing until it breaks, then the next); a Bouncy Bomb knocks the other side's batteries and cannons
// back across the floor and tips them over (they spring back up), and a Salt Ninja Star shatters on a battery; both drain its charge by
// their damage (a star that empties it flies on, worn, and still hits as hard); and a live duel between
// two headless phones agrees on a burning beam and a knocked battery.
// Chrome headless shell, real touch events, no windows.
// Usage: node tests/interactions.test.mjs [path/to/index.html] [screenshotDir]   (ONLY=2,3 runs just those sections; PLAYWRIGHT_CORE=… points at playwright-core)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import { levelOne } from './level-one.mjs';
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
  await page.waitForFunction(() => window.LF && window.LF.G);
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

const shot = async (t, name) => { if (SHOTS) await t.page.screenshot({ path: path.join(SHOTS, name + '.png') }); };
const arena = async ob => { const t = await open(ob); await tap(t, '.nv[data-go="social"]'); await sleep(400); await tap(t, '#socS [data-act="practice"]'); await sleep(200); await E(t.page, () => { LF.manual(true); LF.bot(false); }); return t; };
const fresh = (t, s = 3) => E(t.page, s => {
  LF.reset(s); LF.G.bot.sk = null; LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play';
  window.free = side => { LF.G[side].slots = LF.G[side].slots.map(() => null); };
  window.cannon = (side, x, y) => { free(side); LF.battery(side, x + (x < 200 ? 30 : -30), y + 6); free(side); LF.laser(side, x, y); return LF.G.lasers[LF.G.lasers.length - 1]; };
}, s);

// ---------- 1. the beam: it burns, harder as it goes, and what is in its way soaks it up in turn ----------
if (want(1)) {
  const t = await arena(OWNED());
  await fresh(t);
  const clear = await E(t.page, () => {
    const G = LF.G, H = LF.H, K = LF.CARDS.laser, c = cannon('p', 200, H * 0.72); LF.aim('p', 0, -1);
    const hp0 = G.b.hp; LF.step(K.charge + 0.05);
    const fired = c.st, seen = [];
    for (let t = 0; t < K.beam + 0.3; t += 1 / 30) { LF.step(1 / 30); seen.push(hp0 - G.b.hp); }
    const half = seen[Math.round(K.beam / 2 * 30)];
    return { fired, dmg: c.dmg, total: hp0 - G.b.hp, half, steps: new Set(seen).size, lasers: G.lasers.length, end: G.log.filter(e => e.type === 'beamend').length };
  });
  check('a full charge turns the beam on, and it burns rather than zaps', clear.fired === 'fire' && clear.steps >= 4, clear);
  check('...harder as it goes: halfway through, well under half its damage is done', clear.half > 0 && clear.half < clear.dmg * 0.4, clear);
  check('...and with nothing in its way, all of it reaches them: the same damage as ever (doubled: it burns into their robot, in the middle)', clear.total === 2 * clear.dmg && clear.end === 1 && clear.lasers === 0, clear);

  await fresh(t);
  const thin = await E(t.page, () => {
    const G = LF.G, H = LF.H, K = LF.CARDS.laser; LF.castWall('b', 'wall', 200, H * 0.3); LF.step(1.2); G.b.walls[0].hp = 30;
    const c = cannon('p', 200, H * 0.72); LF.aim('p', 0, -1); const hp0 = G.b.hp; LF.step(K.charge + K.beam + 0.3);
    return { walls: G.b.walls.length, hurt: hp0 - G.b.hp, dmg: c.dmg, x: K.cards };
  });
  check('a wall in its way soaks up what it can, at its full damage (twice as a structure, half for silica): one with 30 left breaks on 30 of the beam, and the other 60 get through to them (into their robot: double)', thin.walls === 0 && Math.abs(thin.hurt - 2 * (thin.dmg - 30)) <= 1, thin);   // within a point: their health goes in whole points

  await fresh(t);
  const two = await E(t.page, () => {
    const G = LF.G, H = LF.H, K = LF.CARDS.laser; LF.castWall('b', 'wall', 200, H * 0.3); LF.step(1.2); LF.bear('b', 200, H * 0.42);
    const w = G.b.walls[0], w0 = w.hp, bear = G.bears[0], b0 = bear.hp, c = cannon('p', 200, H * 0.72); LF.aim('p', 0, -1); const hp0 = G.b.hp;
    LF.step(K.charge + K.beam + 0.3);
    return { bears: G.bears.length, wall: G.b.walls.includes(w) && Math.round(w.hp), w0, b0, x: K.cards, dmg: c.dmg, hurt: hp0 - G.b.hp, zap: G.log.filter(e => e.type === 'zap').map(e => e.what) };
  });
  check('a bear in front of a wall: the bear soaks it first and boils away, then the wall takes the rest: three times on the bear, so 65 of its health cost the beam 21.7, and the other 68.3 come off the wall', two.bears === 0 && two.zap.join() === 'bear' && two.hurt === 0 && Math.abs(two.wall - (two.w0 - (two.dmg - two.b0 / 3))) <= 1, two);   // (damage lands in whole numbers)

  await fresh(t);
  const star = await E(t.page, () => {
    const G = LF.G, H = LF.H, K = LF.CARDS.laser; free('b'); LF.cast('b', 'spear', 200, H * 0.3); const d = LF.stars('b')[0], hp = d.hp != null ? d.hp : d.dmg;   // one of theirs, waiting where it was drawn
    const c = cannon('p', 200, H * 0.72); LF.aim('p', 0, -1); const hp0 = G.b.hp; LF.step(K.charge + K.beam + 0.3);
    return { star: G.shots.includes(d), hp, hurt: hp0 - G.b.hp, dmg: c.dmg, x: K.cards };
  });
  check('a waiting star in its way burns away first, at four times the damage: a quarter of its health soaked from the beam (the rest into their robot: double)', !star.star && Math.abs(star.hurt - 2 * (star.dmg - star.hp / 4)) <= 2, star);
  check('no errors (the beam)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 1b. a beam and a battery (the owner, 2026-12-30: "I shot a laser at it and it went right through"; of whose it should hit: "Other side's only") ----------
{
  const t = await arena(OWNED());
  // a cannon of one side, a battery of either in its line (at: how far down the board), and what the beam does to it and to the other player; none: no battery there
  const beamAt = async (own, whose, set = {}) => { await fresh(t); return E(t.page, ([own, whose, set]) => {
    Object.assign(LF.CARDS.laser, { hitCell: true, ownCell: false }, set); const G = LF.G, H = LF.H, K = LF.CARDS.laser, up = own === 'p', foe = up ? G.b : G.p, c = cannon(own, 200, H * (up ? 0.72 : 0.28)); LF.aim(own, 0, up ? -1 : 1);
    let b = null; if (whose) { free(whose); LF.battery(whose, 200, H * (whose === 'p' ? 0.6 : 0.4)); b = G.cells[G.cells.length - 1]; } const full = b && b.hp, near = G.cells.find(q => q !== b), hp0 = foe.hp; LF.step(K.charge + K.beam + 0.3);
    return { own, whose, hp: b && b.hp, full, stands: G.cells.includes(b), zap: G.log.filter(e => e.type === 'zap').map(e => e.what), out: b ? G.log.filter(e => e.type === 'cellout' && e.id === b.id).map(e => e.how) : [], hurt: hp0 - foe.hp, k: K.kObject, power: near && near.hp === near.max };
  }, [own, whose, set]); };
  for (const [own, foe, who] of [['p', 'b', 'your'], ['b', 'p', 'their']]) {
    const none = await beamAt(own, null), hit = await beamAt(own, foe), over = await beamAt(own, own);
    check(`${who} laser hits the other side's battery: it burns down to nothing and breaks, as a star breaks it`, none.hurt > 0 && !hit.stands && hit.hp === 0 && hit.zap.join() === 'battery' && hit.out.join() === 'hit', hit);
    check(`...and the beam spends on it what an object costs it (its health over ${hit.k}), the rest reaching past it`, Math.abs((none.hurt - hit.hurt) - 2 * hit.full / hit.k) <= 2, { none: none.hurt, past: hit.hurt, full: hit.full });
    check(`${who} laser passes over ${who} own battery: not hurt, and the beam not held up`, over.stands && over.hp === over.full && over.hurt === none.hurt && !over.zap.length, over);
  }
  const both = await beamAt('p', 'p', { ownCell: true }), off = await beamAt('p', 'b', { hitCell: false });
  check('the Balance Lab can have it hit its own side\'s too', !both.stands && both.zap.join() === 'battery', both);
  check('...or no batteries at all', off.stands && off.hp === off.full, off);
  const eight = {}; for (const k of ['spear', 'ball', 'slime', 'springtail', 'crayon', 'arc', 'bulb', 'bunny', 'piranha']) { await fresh(t); eight[k] = await E(t.page, k => { LF.CARDS.springtail.myc = false; const G = LF.G, H = LF.H; free('b'); LF.battery('b', 200, H * 0.4); const b = G.cells[0], hp = b.hp; free('p'); LF.cast('p', k, 200, H * 0.75); LF.step(1.2); LF.launch('p', 0, -1); let least = hp; for (let i = 0; i < 360; i++) { LF.step(1 / 60); least = Math.min(least, b.hp); } return [hp, least]; }, k); }
  check('every projectile hits a battery too', Object.values(eight).every(q => q[1] < q[0]), eight);
  check('no errors (a beam and a battery)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 2. a bomb knocks batteries and cannons about; a star shatters on a battery ----------
if (want(2)) {
  const t = await arena(OWNED());
  for (const what of ['battery', 'cannon']) {
    await fresh(t);
    const r = await E(t.page, what => {
      const G = LF.G, H = LF.H; free('b');
      let o; if (what === 'battery') { LF.battery('b', 200, H * 0.4); o = G.cells[0]; } else o = cannon('b', 200, H * 0.4);
      const y0 = o.y; free('p'); LF.ball('p', 200, H * 0.62, 0, -1); const d = G.shots[G.shots.length - 1];
      let t = 0; while (o.kt == null && t < 4) { LF.step(1 / 60); t += 1 / 60; }
      const vy = d.vy; LF.step(0.3); const tip = LF.tipOf(o), moved = y0 - o.y;
      LF.step(2); const after = LF.tipOf(o), rest = y0 - o.y;
      const k = G.log.find(e => e.type === 'knock');
      return { knock: k && k.what, vy, tip: +tip.toFixed(2), moved: +moved.toFixed(1), after: +after.toFixed(3), rest: +rest.toFixed(1), still: what === 'battery' ? G.cells.includes(o) : G.lasers.includes(o), bomb: G.log.filter(e => e.type === 'rebound').map(e => e.on), hp: o.hp, max: o.max, dmg: d.dmg };
    }, what);
    check(`your bomb knocks their ${what === 'battery' ? 'battery' : 'laser cannon'} back across the floor and tips it right over`, r.knock === (what === 'battery' ? 'cell' : 'cannon') && r.moved > 10 && r.tip > 1, r);
    check('...the bomb comes off it, a hit like any other', r.vy > 0 && r.bomb[0] === (what === 'battery' ? 'cell' : 'cannon'), r);
    check('...and it springs back up where it slid to', r.after < 0.05 && r.rest >= r.moved && r.still, r);
    if (what === 'battery') check('...its charge down by the bomb\'s damage (20 at level 1)', r.dmg === 20 && r.hp === r.max - 20, r);
    else check('...its health down by the bomb\'s damage too (since 2026-12-21)', r.dmg === 20 && r.hp === r.max - 20, r);
  }
  await fresh(t);
  const own = await E(t.page, () => {
    const G = LF.G, H = LF.H; free('p'); LF.battery('p', 200, H * 0.7); const o = G.cells[0], y0 = o.y; free('p'); LF.ball('p', 200, H * 0.8, 0, -1);
    LF.step(0.6); return { kt: o.kt != null, moved: y0 - o.y, knocks: G.log.filter(e => e.type === 'knock').length };
  });
  check('your own bomb flies past your own battery on its way out', !own.kt && own.moved === 0 && own.knocks === 0, own);
  await fresh(t);
  const star = await E(t.page, () => {
    const G = LF.G, H = LF.H; free('b'); LF.battery('b', 200, H * 0.4); const o = G.cells[0], y0 = o.y, hp0 = G.b.hp; free('p'); LF.shoot('p', 200, H * 0.62);
    let t = 0; while (G.shots.length && t < 3) { LF.step(1 / 60); t += 1 / 60; }
    return { crack: G.log.filter(e => e.type === 'crack').map(e => e.on), shots: G.shots.length, hurt: hp0 - G.b.hp, cell: G.cells.includes(o), moved: y0 - o.y, hp: o.hp, max: o.max };
  });
  check('a salt star shatters on their battery: no damage to them, and nothing is knocked about', star.crack.join() === 'cell' && star.shots === 0 && star.hurt === 0 && star.moved === 0, star);
  check('...and takes its damage off the battery\'s health (50): the battery is broken, its charge with it', star.max === 50 && star.hp === 0 && !star.cell, star);
  await fresh(t);
  const empty = await E(t.page, () => {
    const G = LF.G, H = LF.H; free('b'); LF.battery('b', 200, H * 0.4); const o = G.cells[0]; o.hp = 30; const hp0 = G.b.hp; free('p'); LF.shoot('p', 200, H * 0.62);
    const d = G.shots[G.shots.length - 1]; let t = 0;
    while (!G.log.some(e => e.type === 'cellhit') && t < 3) { LF.step(1 / 60); t += 1 / 60; }
    const text = G.texts.map(x => x.s), left = d.hp, on = G.shots.includes(d);
    while (G.shots.length && t < 3) { LF.step(1 / 60); t += 1 / 60; }
    const ch = G.log.find(e => e.type === 'cellhit'), hit = G.log.filter(e => e.type === 'hit').pop();
    return { cell: G.cells.includes(o), out: G.log.filter(e => e.type === 'cellout').map(e => e.how), ch, crack: G.log.filter(e => e.type === 'crack').length, left, on, hurt: hp0 - G.b.hp, hit: hit && hit.dmg, text };
  });
  check('a star that breaks their battery (30 health left): the battery is gone ("Broken")', !empty.cell && empty.out.join() === 'hit' && empty.ch && empty.ch.out && empty.text.includes('Broken'), empty);
  check('...and the star flies on with the health it had left (20), as through a wall, and hits them for its full damage (up the middle, into their robot: double)', empty.on && empty.left === 20 && empty.crack === 0 && empty.hit === 100 && empty.hurt === 100, empty);
  await fresh(t);
  const bombOut = await E(t.page, () => {
    const G = LF.G, H = LF.H; free('b'); LF.battery('b', 200, H * 0.4); const o = G.cells[0]; o.hp = 15; free('p'); LF.ball('p', 200, H * 0.62, 0, -1);
    let t = 0; while (G.cells.includes(o) && t < 3) { LF.step(1 / 60); t += 1 / 60; }
    return { cell: G.cells.includes(o), out: G.log.filter(e => e.type === 'cellout').map(e => e.how), knock: G.log.filter(e => e.type === 'knock').length, rebound: G.log.filter(e => e.type === 'rebound').map(e => e.on) };
  });
  check('a bomb that empties a battery: it is gone, and the bomb comes off it as a hit', !bombOut.cell && bombOut.out.join() === 'hit' && bombOut.knock === 0 && bombOut.rebound[0] === 'cell', bombOut);
  if (SHOTS) {
    await fresh(t);
    await E(t.page, () => { const H = LF.H; free('b'); LF.mirror('b', 130, H * 0.4); free('b'); LF.battery('b', 280, H * 0.4); free('p'); LF.ball('p', 130, H * 0.62, 0, -1); free('p'); LF.ball('p', 280, H * 0.62, 0, -1); LF.step(1.1); });
    await shot(t, 'knocked');
  }
  check('no errors (knocks)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 3. a live duel: a burning beam and a knocked battery, the same on both phones ----------
if (want(3)) {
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
    // the guest's battery; the host's bomb knocks it back (up the host's screen, down the guest's)
    await E(guest.page, () => LF.battery('p', 200, LF.H * 0.7));
    await sleep(800);
    const g0 = await E(guest.page, () => LF.G.cells.map(c => +(c.y / LF.H).toFixed(3)));
    await E(guest.page, () => { window.__tip = 0; const tick = () => { const c = LF.G.cells[0]; if (c) window.__tip = Math.max(window.__tip, LF.tipOf(c)); requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
    await E(host.page, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); const c = LF.G.cells.find(q => q.own === 'b'); LF.ball('p', c.x, LF.H * 0.62, 0, -1); });
    await host.page.waitForFunction(() => LF.G.log.some(e => e.type === 'knock'), null, { timeout: 6000 }).catch(() => {});
    await sleep(2500);
    const h1 = await E(host.page, () => ({ knock: LF.G.log.filter(e => e.type === 'knock').length, cells: LF.G.cells.map(c => +(c.y / LF.H).toFixed(3)) }));
    const g1 = await E(guest.page, () => ({ tip: +window.__tip.toFixed(2), cells: LF.G.cells.map(c => +(c.y / LF.H).toFixed(3)) }));
    check('on the host: the host\'s bomb knocks the guest\'s battery back', h1.knock === 1 && h1.cells.length === 1 && h1.cells[0] < 1 - g0[0] - 0.02, { h1, g0 });
    check('the guest sees its battery knocked over, back toward its own end, and where it ended up', g1.tip > 1 && g1.cells.length === 1 && g1.cells[0] > g0[0] + 0.02 && Math.abs(g1.cells[0] - (1 - h1.cells[0])) < 0.01, { g1, g0, h1 });
    // the host's laser at the guest: the guest sees the beam burn, and loses its whole damage, a bit at a time
    await host.page.waitForFunction(() => !LF.G.shots.length, null, { timeout: 6000 }).catch(() => {});
    await E(guest.page, () => { window.__fire = 0; window.__hps = []; const tick = () => { if (LF.G.lasers.some(c => c.st === 'fire')) window.__fire++; const hp = LF.G.p.hp; if (window.__hps[window.__hps.length - 1] !== hp) window.__hps.push(hp); requestAnimationFrame(tick); }; requestAnimationFrame(tick); });
    const dmg = await E(host.page, () => { const G = LF.G, H = LF.H; G.p.slots = G.p.slots.map(() => null); LF.battery('p', 330, H * 0.78); G.p.slots = G.p.slots.map(() => null); LF.laser('p', 300, H * 0.78); LF.aim('p', 0, -1); return { dmg: G.lasers.find(c => c.own === 'p').dmg, hp: G.b.hp }; });
    await host.page.waitForFunction(() => LF.G.log.some(e => e.type === 'beamend'), null, { timeout: 12000 }).catch(() => {});
    await sleep(800);
    const h2 = await E(host.page, () => ({ hp: LF.G.b.hp, ends: LF.G.log.filter(e => e.type === 'beamend').length }));
    const g2 = await E(guest.page, () => ({ fire: window.__fire, hps: window.__hps, hp: LF.G.p.hp }));
    check('on the host: its beam burns the guest for its whole damage', h2.ends === 1 && dmg.hp - h2.hp === dmg.dmg, { dmg, h2 });
    check('the guest sees the beam burning and its health going down in steps, to the same', g2.fire > 10 && g2.hps.length >= 4 && g2.hp === h2.hp, g2);
    // ...and one at the guest's battery: it breaks on both phones
    const c1 = await E(host.page, () => { const G = LF.G, H = LF.H, fr = s => { G[s].slots = G[s].slots.map(() => null); }; for (const q of G.lasers) q.st = 'gone'; G.cells.length = 0; fr('b'); LF.battery('b', 120, H * 0.3); fr('p'); LF.battery('p', 150, H * 0.8); fr('p'); LF.laser('p', 120, H * 0.8); LF.aim('p', 0, -1); return { theirs: G.cells.filter(q => q.own === 'b').length }; });
    await guest.page.waitForFunction(() => LF.G.cells.some(q => q.own === 'p') && LF.G.cells.some(q => q.own === 'b'), null, { timeout: 4000 }).catch(() => {});
    const g3 = await E(guest.page, () => LF.G.cells.filter(q => q.own === 'p').length);
    await host.page.waitForFunction(() => !LF.G.cells.some(q => q.own === 'b'), null, { timeout: 12000 }).catch(() => {}); await guest.page.waitForFunction(() => !LF.G.cells.some(q => q.own === 'p'), null, { timeout: 4000 }).catch(() => {});
    const left = [await E(host.page, () => LF.G.cells.map(q => q.own).join()), await E(guest.page, () => LF.G.cells.map(q => q.own).join())];
    check('the host\'s beam breaks the guest\'s battery, on both phones; the host\'s own stands', c1.theirs === 1 && g3 === 1 && left[0] === 'p' && left[1] === 'b', { c1, g3, left });
  }
  check('no errors on the host', host.errors.length === 0, host.errors.join(' | '));
  check('no errors on the guest', guest.errors.length === 0, guest.errors.join(' | '));
  await host.context.close(); await guest.context.close();
}

console.log(`\n${pass} passed, ${fail} failed`);
await browser.close();
process.exit(fail ? 1 : 0);
