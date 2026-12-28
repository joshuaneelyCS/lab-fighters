// Headless checks for the Flaming Crayon (the owner, 2026-12-21: thrown, "it scribbles towards its target" and "draws a line of fire behind it"; what it hits takes its damage, then less, and "after the third hit, it
// dissipates"; hitting nothing, "it does full damage to the other player"). Chrome headless shell, no windows.
// Usage: node tests/crayon.test.mjs [path/to/index.html] [screenshotDir]   (ONLY=1,3 runs just those sections)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import { levelOne } from './level-one.mjs';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || '/Users/joshuaneely/Desktop/umigo-2.0/node_modules/playwright-core');
const EXE = path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.resolve(process.argv[2] || new URL('../index.html', import.meta.url).pathname);
let pass = 0, fail = 0;
const ONLY = (process.env.ONLY || '').split(',').filter(Boolean).map(Number), want = n => !ONLY.length || ONLY.includes(n);
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const near = (a, b, e = 0.5) => Math.abs(a - b) <= e, SHOTS = process.argv[3];
const browser = await chromium.launch({ executablePath: process.env.CHROME_SHELL || EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog', 'well', 'puffs', 'fungus', 'tree', 'slime', 'crayon'];
const all = v => Object.fromEntries(KS.map(k => [k, v]));
const OB = { v: 9, clr: 1, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: { Na: 20, Cl: 20, Si: 6, O: 12, H: 20, F: 4, C: 20, Ag: 4, Li: 4 }, copies: all(0), lvl: all(1), own: all(1), bp: all(1) };

const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
await context.addInitScript(levelOne);
await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
const page = await context.newPage(), errors = [];
page.on('pageerror', e => errors.push(e.message));
await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob: s, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000, claimed: { lab1: 1 } } })); } }, OB);
await page.goto(pathToFileURL(FILE).href + (want(5) ? '?a3' : ''));   // (in 3D for how it looks)
await page.waitForFunction(() => window.LF && window.LF.G);
const E = (fn, arg) => page.evaluate(fn, arg);
await E(() => {
  // the numbers the owner has published (bombs do 25 at level 1, so 33 at level 4), and nothing running out of time
  window.use = more => { const cfg = LFBalance.defaults(); for (const id of LFBalance.ids()) for (const k of ['pOn', 'lifeOn']) if (LFBalance.statOf(`${id}.${k}`) && `${id}.${k}` !== 'bear.lifeOn') LFBalance.set(cfg, `${id}.${k}`, false);
    for (const [k, v] of Object.entries({ 'ball.dmg': 25, ...more })) if (LFBalance.statOf(k)) LFBalance.set(cfg, k, v); LF.balanceSet('live', { cfg, src: 'a test' }); };
  use({});
  window.free = () => { for (const s of ['p', 'b']) LF.G[s].slots = LF.G[s].slots.map(() => null); };
  window.again = () => { LF.reset(3); LF.manual(true); LF.bot(false); const G = LF.G; G.bot.sk = null; G.wait = 0; G.phase = 'play'; G.gate = 0; for (const f of [G.p, G.b]) f.hp = f.max = 5000; return G; };
  window.put = (s, k, x, y, lv = 1) => { free(); LF.G[s].lv[k] = lv; const was = new Set(LF.targets().map(q => q.o)); if (k === 'wall') LF.castWall(s, 'wall', x, y); else LF.cast(s, k, x, y); free(); return LF.targets().map(q => q.o).find(o => !was.has(o) && o.own === s); };
  window.run = (d, G) => { let n = 0; while (G.shots.includes(d) && n++ < 400) LF.step(1 / 60); };
  // a bomb of theirs, of a level, on its last hit, or a star of theirs: straight down onto what stands at x
  window.bomb = (lv, x = 110, s = 'b') => { const G = LF.G; free(); G[s].lv.ball = lv; LF.ball(s, x, LF.H * (s === 'b' ? 0.45 : 0.55)); const d = G.shots[G.shots.length - 1]; d.bnc = 0; d.hp = d.max * 0.03; free(); run(d, G); return d.dmg; };
  window.star = (lv, x = 110, s = 'b') => { const G = LF.G; free(); G[s].lv.spear = lv; LF.shoot(s, x, LF.H * (s === 'b' ? 0.45 : 0.55)); const d = G.shots[G.shots.length - 1]; free(); run(d, G); return d.dmg; };
  window.wall = (lv = 1) => { const w = put('p', 'wall', 110, LF.H * 0.7, lv); LF.step(1.2); return w; };
  window.up = w => LF.G[w.own].walls.includes(w);
});

await E(() => {
  use({ 'ball.dmg': 40 });
  // a slime (or a star) of a side, thrown straight at the other end from x
  window.roll = (s, x, lv = 3, y = s === 'p' ? 0.72 : 0.28, el = 'crayon') => { const G = LF.G; free(); G[s].lv[el] = lv; LF.cast(s, el, x, LF.H * y); free(); const d = G.shots[G.shots.length - 1]; LF.step(0.8); LF.launch(s, 0, s === 'p' ? -1 : 1); return d; };
  window.feed = (d, n) => { for (let i = 0; i < (n || 0); i++) { d.ate = (d.ate || 0) + 1; d.dmg *= 2; d.base *= 2; d.max *= 2; d.hp = d.max; } };
  window.logs = t => LF.G.log.filter(e => e.type === t);
  window.foeWall = (x, y, hp, lv = 1) => { const w = put('b', 'wall', x, LF.H * y, lv); LF.step(2.4); if (hp != null) w.hp = hp; return w; };
});

// ---------- 1. a clear way: full damage, scribbling ----------
if (want(1)) {
  const r = await E(() => {
    const G = again(), d = roll('p', 200), d0 = d.dmg, X = [], Y = []; let n = 0, fire = 0; const at = [];
    while (G.shots.includes(d) && n++ < 600) { X.push(d.x); Y.push(d.y); LF.step(1 / 60); fire = Math.max(fire, G.blazes.filter(b => b.line).length); }
    let turns = 0, dir = 0, last = X[0], back = 0; for (const x of X) { const s = Math.abs(x - last) > 3 ? Math.sign(x - last) : 0; if (s) { if (dir && s !== dir) turns++; dir = s; last = x; } }
    for (let i = 1; i < Y.length; i++) back = Math.max(back, Y[i] - Y[i - 1]);
    const mean = X.reduce((a, b) => a + b, 0) / X.length;
    return { d0, foe: 5000 - G.b.hp, wide: [Math.min(...X), Math.max(...X)], turns, fire, back, mean, t: n / 60, lv: LF.CARDS.crayon.lv.slice(0, 3) };
  });
  check('it hits nothing on its way: the other player takes all of its damage', near(r.foe, r.d0, 0.01) || near(r.foe, 2 * r.d0, 0.01), r);
  check('it scribbles from side to side, stroke after stroke, about where it was aimed', r.turns >= 10 && r.wide[1] - r.wide[0] > 40 && Math.abs(r.mean - 200) < 8, r);
  check('...and draws a line of fire behind it', r.fire > 15, r.fire);
  const e = await E(() => { const o = []; for (const x of [22, 378]) for (const a of [-0.35, 0, 0.35]) { const G = again(), d = roll('p', x); G.shots.length = 0; G.shots.push(d); d.staged = true; LF.launch('p', a, -1); let lo = 999, hi = -999, n = 0, bad = false; while (G.shots.includes(d) && n++ < 600) { LF.step(1 / 60); if (!isFinite(d.x + d.y)) bad = true; lo = Math.min(lo, d.x); hi = Math.max(hi, d.x); } o.push([x, a, Math.round(lo), Math.round(hi), n, bad]); } return o; });
  check('thrown beside a side of the arena it stays in and comes to an end', e.every(q => q[2] >= 0 && q[3] <= 400 && q[4] < 600 && !q[5]), e);
}

// ---------- 2. what it hits: less and less, gone after the third ----------
if (want(2)) {
  const r = await E(() => {
    const go = (n, more) => { use({ 'ball.dmg': 40, ...more }); const G = again(), W = Array.from({ length: n }, (_, i) => foeWall(200, 0.56 - 0.1 * i, null, 1)); for (const w of W) w.hp = w.max = 900; const d = roll('p', 200, 3, 0.8), d0 = d.dmg; LF.G.p.lv.crayon = 3; const hit = []; const was = W.map(w => w.hp); let k = 0; while (G.shots.includes(d) && k++ < 700) { LF.step(1 / 60); } for (const [i, w] of W.entries()) hit.push(+((was[i] - w.hp) / d0).toFixed(2)); return { d0, hit, foe: +((5000 - G.b.hp) / d0).toFixed(2) }; };
    const no = { 'crayon.burn': 0, 'crayon.trail': false, 'crayon.light': false };
    return { one: go(1, no), two: go(2, no), three: go(3, no), four: go(4, no), stop: go(2, { ...no, 'crayon.pierce': false }), flat: go(3, { ...no, 'crayon.fall': 1 }), five: go(5, { ...no, 'crayon.hits': 5 }) };
  });
  check('a wall in its way takes all of its damage, and it goes on', near(r.one.hit[0], 1, 0.02) && r.one.foe > 0, r.one);
  check('...the next takes six tenths, the third a little over a third', near(r.three.hit[0], 1, 0.02) && near(r.three.hit[1], 0.6, 0.02) && near(r.three.hit[2], 0.36, 0.02), r.three);
  check('after the third hit it is gone: a fourth wall, and the player, take nothing', r.four.hit[3] === 0 && r.four.foe === 0 && r.three.foe === 0, r.four);
  check('two hits, then the player takes what is left', r.two.foe > 0.3 && r.two.foe < 0.8, r.two);
  check('settings: stopped by walls, no less each time, five hits', r.stop.hit[1] === 0 && near(r.flat.hit[2], 1, 0.02) && near(r.five.hit[4], 0.6 ** 4, 0.02), r);
}

// ---------- 3. its fire ----------
if (want(3)) {
  const r = await E(() => {
    const line = (own, more) => { use({ 'ball.dmg': 40, ...more }); const G = again(), d = roll('p', 200, 3, 0.8); let n = 0; while (d.y > LF.H * 0.45 && n++ < 300) LF.step(1 / 60); G.shots.length = 0; const b = G.blazes.filter(b => b.line), at = b[b.length >> 1]; if (!at) return { n: b.length }; const w = put(own, 'wall', at.x, at.y); w.hp = w.max = 900; const h0 = w.hp; LF.step(1.2); const mid = h0 - w.hp; LF.step(4); return { n: b.length, hurt: +mid.toFixed(2), left: G.blazes.filter(b => b.line).length }; };
    return { theirs: line('b'), mine: line('p'), both: line('p', { 'crayon.both': true }), off: line('b', { 'crayon.trail': false }) };
  });
  check('its line of fire burns what the other player puts on it', r.theirs.hurt > 0, r.theirs);
  check('...not your own', r.mine.hurt === 0, r.mine);
  check('...unless the setting says so', r.both.hurt > 0, r.both);
  check('it burns out by itself, and the setting turns it off', r.theirs.left === 0 && r.off.n === 0, r);
}

// ---------- 4. thrown things, the hand, the bot ----------
if (want(4)) {
  const r = await E(() => {
    use({ 'ball.dmg': 40, 'crayon.wide': 0, 'crayon.burn': 0, 'crayon.trail': false, 'crayon.light': false }); const o = {};
    { const G = again(); free(); G.b.lv.spear = 1; LF.shoot('b', 200, LF.H * 0.3); const s = G.shots[0]; free(); const d = roll('p', 200, 3, 0.75), d0 = d.dmg; LF.G.shots.includes(s) || (o.early = true); let n = 0; while (G.shots.includes(s) && G.shots.includes(d) && n++ < 400) LF.step(1 / 60); o.clash = { y: Math.round(d.y / LF.H * 100) / 100, foe: G.p.max - G.p.hp, d0, dmg: d.dmg, met: n < 400, star: G.shots.includes(s), crayon: G.shots.includes(d), hits: d.hits || 0, n }; }
    { const G = again(); G.b.lv.hand = 3; const h = put('b', 'hand', 200, LF.H * 0.3, 3); LF.step(2); const d = roll('p', 200, 3, 0.75); let held = false, back = false, n = 0; while (n++ < 900) { LF.step(1 / 60); if (d.held != null) held = true; if (held && d.held == null) back = d.own === 'b'; if (!G.shots.includes(d)) break; } o.hand = { h: !!h, held, back, gone: !G.shots.includes(d) }; }
    { const G = again(); const d = roll('p', 200); d.hp = 1; o.nan = isFinite(d.x + d.y + d.vx + d.vy); }
    return o;
  });
  check('thrown at a star coming the other way, the star is broken in the air, and that is one of the crayon\'s hits', !r.clash.star && r.clash.crayon && r.clash.hits === 1 && r.clash.foe === 0, r.clash);
  check('a hand catches it and throws it back', r.hand.h && r.hand.held && r.hand.back, r.hand);
  const c = await E(() => { again(); free(); const q = []; for (let i = 0; i <= 100; i++) { const t = i / 33, a = 2 * Math.PI * t; q.push({ x: 110 + 38 * t - 20 * Math.sin(a), y: LF.H * 0.72 + 26 * Math.cos(a) }); } LF.release(q); return LF.G.shots.map(d => d.el); });
  check('a curly scribble brings one up', c.join() === 'crayon', c);
}

// ---------- 5. how it looks ----------
if (want(5)) {
  await page.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 60000 }); await page.waitForFunction(() => LFArena3D.has('crayon') && LFArena3D.info().warmed, null, { timeout: 60000 });
  const fr = n => page.evaluate(n => new Promise(r => { const f = () => n-- > 0 ? requestAnimationFrame(f) : r(); f(); }), n);
  await E(() => { LF.showScr('arena'); again(); LF.step(1.6); for (const [x, n] of [[80, 0], [200, 1], [320, 2]]) { const d = roll('p', x, 3, 0.75); d.hits = n; } LF.step(0.6); }); await fr(4);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'crayon-3d.png') });
  const v = await E(() => LF.G.shots.map(d => { const L = LF.shotLook(d); return [L.m, +L.pose.left.toFixed(2)]; }));
  check('in 3D it is the owner\'s own crayon, worn shorter by each hit', v.length === 3 && v.every(q => q[0] === 'crayon') && v[0][1] > v[1][1] && v[1][1] > v[2][1], v);
}

// ---------- 6. a live duel: the guest's phone sees the host's crayon scribble along, its fire and its hits, and throws its own ----------
if (want(6)) {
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

async function phone(ob, { viewport = { width: 390, height: 844 }, query = '', peer = false, muted = true } = {}) {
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
async function tap(t, sel) {
  const r = await t.page.evaluate(s => { const e = document.querySelector(s); if (!e) return null;
    const hit = () => { const r = e.getBoundingClientRect(), h = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return h && (h === e || e.contains(h)); };
    let moved = false; if (!hit()) { e.scrollIntoView({ block: 'center', behavior: 'instant' }); moved = true; }
    const r = e.getBoundingClientRect(); return { cx: r.left + r.width / 2, cy: r.top + r.height / 2, moved }; }, sel);
  if (!r) throw new Error('no ' + sel);
  if (r.moved) await sleep(30);
  await t.page.touchscreen.tap(r.cx, r.cy);
}

  const host = await phone(OB, { peer: true });
  await tap(host, '.nv[data-go="social"]'); await sleep(400); await tap(host, '#socS [data-act="duel"]');
  await host.page.waitForFunction(() => LF.net.state === 'link' && !document.getElementById('link').hidden, null, { timeout: 5000 });
  await host.page.fill('#lnName', 'Hosty'); await tap(host, '#lnGo');
  await host.page.waitForFunction(() => LF.link.state === 'waiting', null, { timeout: 5000 });
  const code = await host.page.evaluate( () => LF.link.code), guest = await phone(OB, { peer: true, query: '?duel=' + code });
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
    const at = (t, fn, arg) => t.page.evaluate(fn, arg), until = (t, fn) => t.page.waitForFunction(fn, null, { timeout: 8000, polling: 50 }).then(() => true, () => false);
    await at(host, () => { LF.bot(false); for (const s of ['p', 'b']) LF.G[s].slots = LF.G[s].slots.map(() => null); LF.cast('p', 'crayon', 200, LF.H * 0.7); });
    check('the host\'s crayon waits on the guest\'s phone, as a crayon', await until(guest, () => LF.G.shots.some(d => d.el === 'crayon' && d.own === 'b' && d.staged)));
    await at(host, () => { LF.castWall('b', 'wall', 200, LF.H * 0.42); }); await sleep(2600);
    await at(guest, () => { window.seen = []; window.fire = 0; window.watch = setInterval(() => { const d = LF.G.shots.find(d => d.el === 'crayon' && !d.staged); if (d) seen.push([d.x, d.y, d.hits || 0]); fire = Math.max(fire, (LF.G.blazes || []).filter(b => b.line).length); }, 30); });
    await at(host, () => LF.launch('p', 0, -1)); await sleep(4200);
    const g = await at(guest, () => { clearInterval(watch); const X = seen.map(q => q[0]); let turns = 0, dir = 0, last = X[0]; for (const x of X) { const s = Math.abs(x - last) > 4 ? Math.sign(x - last) : 0; if (s) { if (dir && s !== dir) turns++; dir = s; last = x; } } return { n: seen.length, wide: Math.max(...X) - Math.min(...X), turns, hits: Math.max(...seen.map(q => q[2])), fire }; });
    check('...scribbles its way there on the guest\'s phone too, drawing its fire', g.n > 20 && g.wide > 25 && g.turns >= 5 && g.fire > 8, g);
    check('...and has hit there what it hit', g.hits === 1, g);
    await at(guest, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); }); await at(host, () => { LF.G.b.slots = LF.G.b.slots.map(() => null); });
    await at(guest, () => { const q = []; for (let i = 0; i <= 100; i++) { const t = i / 33, a = 2 * Math.PI * t; q.push({ x: 110 + 38 * t - 20 * Math.sin(a), y: LF.H * 0.7 + 26 * Math.cos(a) }); } LF.release(q); });
    check('the guest\'s own scribble brings one up on both phones', await at(guest, () => LF.G.shots.some(d => d.el === 'crayon' && d.own === 'p')) && await until(host, () => LF.G.shots.some(d => d.el === 'crayon' && d.own === 'b' && d.staged)));
    await sleep(1200); await at(guest, () => { window.seen = []; window.watch = setInterval(() => { const d = LF.G.shots.find(d => d.el === 'crayon' && !d.staged && d.own === 'p'); if (d) seen.push([Math.round(d.x), Math.round(d.y)]); }, 25); const st = LF.G.shots.find(d => d.el === 'crayon' && d.own === 'p'); LF.flickStar(Array.from({ length: 8 }, (_, i) => ({ x: st.x, y: st.y - i * 14, t: i * 12 })), st); });
    const thrown = await until(host, () => LF.G.shots.some(d => d.el === 'crayon' && d.own === 'b' && !d.staged)); await sleep(1500); const own = await at(guest, () => { clearInterval(watch); let jump = 0; for (let i = 1; i < seen.length; i++) jump = Math.max(jump, Math.hypot(seen[i][0] - seen[i - 1][0], seen[i][1] - seen[i - 1][1])); return { n: seen.length, jump, up: seen.length && seen[0][1] - seen[seen.length - 1][1] }; });
    check('the guest throws it: it goes on both phones, and on theirs without a jump', thrown && own.n > 15 && own.up > 80 && own.jump < 45, own);
  }
  check('no page errors on either phone', !host.errors.length && !guest.errors.length, [host.errors, guest.errors]);
}

// ---------- 7. water puts it out (the owner, 2026-12-24) ----------
if (want(7)) {
  const r = await E(() => {
    const go = (more, set, x = 200) => { use({ 'ball.dmg': 40, ...more }); const G = again(); set(G); const d = roll('p', x); let n = 0, top = d.y; while (G.shots.includes(d) && n++ < 600) { LF.step(1 / 60); top = Math.min(top, d.y); } return { on: logs('crack').map(q => q.on).join(), foe: 5000 - G.b.hp, top: +(top / LF.H).toFixed(3), past: G.blazes.filter(b => b.line && b.y < LF.H * 0.45).length, bear: G.bears.map(b => b.hp) }; };
    const pud = (own, y = 0.5) => G => G.puds.push({ id: G.nid++, x: 200, y: LF.H * y, r: 40, t: 0, own, seed: 1 });
    const bear = own => G => { const b = put(own, 'bear', 200, LF.H * (own === 'p' ? 0.6 : 0.4)); b.x = 200; b.y = LF.H * (own === 'p' ? 0.6 : 0.4); G.puds.length = 0; };
    return { theirs: go({}, pud('b')), mine: go({}, pud('p')), off: go({ 'crayon.douse': false }, pud('b')), dry: go({}, G => G.puds.push({ id: G.nid++, x: 40, y: LF.H * 0.5, r: 20, t: 0, own: 'b', seed: 1 })), bear: go({}, bear('b')), ownBear: go({}, bear('p')), full: LF.CARDS.bear.hp[0] }; });
  for (const [k, n] of [['theirs', 'their'], ['mine', 'your own']]) check(`water puts it out: it ends in ${n} puddle, nothing comes out the other side, the player takes nothing`, r[k].on === 'water' && r[k].foe === 0 && r[k].past === 0 && r[k].top > 0.45, r[k]);
  check('...a puddle it doesn\'t cross does nothing, and with the setting off it goes on through', r.dry.foe > 0 && r.off.foe > 0, [r.dry, r.off]);
  check('their water bear takes its hit and puts it out', r.bear.on === 'water' && r.bear.foe === 0 && r.bear.bear.length <= 1 && !(r.bear.bear[0] >= r.full), r.bear);
  check('your own water bear puts it out too, unhurt', r.ownBear.on === 'water' && r.ownBear.foe === 0 && r.ownBear.bear.length === 1, r.ownBear);
}

check('no page errors', errors.length === 0, errors);
console.log(`\n${pass} passed, ${fail} failed`);
await browser.close();
process.exit(fail ? 1 : 0);
