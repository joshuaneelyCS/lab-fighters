// Headless checks for the Bouncy Bomb: two bounces off walls and the arena's sides, then its third hit sets it off, and so does
// either end (theirs takes its damage, yours is harmless); a wall it goes off on takes its damage, and so does everything it bounces off, every time (section 5; the owner, 2027-01-01). The bot's bank shots, and a live duel.
// Chrome headless shell, no windows.
// Usage: node tests/bouncy-bomb.test.mjs [path/to/index.html] [screenshotDir]   (ONLY=1,3 runs just those sections; PLAYWRIGHT_CORE=… points at playwright-core)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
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

const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear'];
const all = v => Object.fromEntries(KS.map(k => [k, v]));
const OWNED = () => ({ v: 6, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false,
  mats: { Na: 20, Cl: 20, Si: 6, O: 12, H: 20, F: 4, C: 10, Ag: 4 }, copies: all(0), lvl: all(1), own: all(1), bp: all(1) });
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
const arena = async ob => { const t = await open(ob); if (await E(t.page, () => LFProgress.tutorialDone())) { await tap(t, '.nv[data-go="social"]'); await sleep(400); await tap(t, '#socS [data-act="practice"]'); } else await E(t.page, () => LF.tutStart()); await sleep(200); await E(t.page, () => { LF.manual(true); LF.bot(false); }); return t; };   // into a battle, so the arena is on screen
const fresh = (t, s = 3) => E(t.page, s => { LF.reset(s); LF.G.bot.sk = null; LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; }, s);
// throw a bomb from (x, y) along (ux, uy) and run until it is gone; o.bnc: bounces it has left as it goes (2 when new: its health, in thirds, less the hit that sets it off)
const throwBomb = (t, x, y, ux, uy, o = {}) => E(t.page, ([x, y, ux, uy, o]) => {
  const G = LF.G, hp = [G.p.hp, G.b.hp], n0 = G.log.length;
  LF.ball('p', x, y * LF.H, ux, uy);   // y: a share of the arena's height
  const d = G.shots[G.shots.length - 1]; if (o.bnc != null) { d.bnc = o.bnc; d.hp = d.max * (o.bnc + 1) / 3; }
  const thirds = [Math.round(d.hp / d.max * 3)];   // its health bar, in thirds, as it goes
  let s = 0; const seen = new Set(); while (G.shots.includes(d) && s < 8) { LF.step(1 / 30, 30); s += 1 / 30; for (const q of G.texts) seen.add(q.s); const k = Math.round(d.hp / d.max * 3); if (k !== thirds[thirds.length - 1]) thirds.push(k); }   // the words that float up fade: gather them as they show
  const ev = G.log.slice(n0).filter(e => ['rebound', 'boom', 'hit'].includes(e.type)).map(e => e.type === 'rebound' ? 'bounce:' + e.on : e.type === 'boom' ? 'boom:' + e.on : 'hit:' + e.target);
  const boom = G.log.slice(n0).find(e => e.type === 'boom');
  return { ev, boom, gone: !G.shots.includes(d), dmg: d.dmg, me: hp[0] - G.p.hp, them: hp[1] - G.b.hp, texts: [...seen], thirds };
}, [x, y, ux, uy, o]);

// ---------- 1. the rules, on one phone ----------
if (want(1)) {
  const t = await open(OWNED());
  await fresh(t);
  let r = await throwBomb(t, 200, 0.8, 0, -1);
  check('straight at their end (onto their robot): it explodes there and hurts them double, no bounce', r.ev.join() === 'hit:b,boom:end' && r.them === 2 * r.dmg && r.me === 0 && r.gone, r);
  await fresh(t);
  r = await throwBomb(t, 200, 0.7, 0, 1);
  check('back at your own end: it bounces off it, unhurt but for a third of its health, and goes off at theirs', r.ev.join() === 'bounce:home,hit:b,boom:end' && r.me === 0 && r.them === 2 * r.dmg && r.thirds.join() === '3,2' && r.gone, r);
  await fresh(t);
  r = await throwBomb(t, 200, 0.7, 0, 1, { bnc: 0 });
  check('...on its last hit it goes off there, harming no one', r.ev.join() === 'boom:home' && r.me === 0 && r.them === 0 && r.gone, r);
  await fresh(t);
  r = await throwBomb(t, 200, 0.75, 0.99, -0.14);
  check('off the sides: two bounces, and the third hit sets it off', r.ev.join() === 'bounce:edge,bounce:edge,boom:edge' && r.them === 0, r);
  check('...each hit taking a third of its health bar (no countdown), and "Boom!" on the last', r.thirds.join() === '3,2,1,0' && r.texts.includes('Boom!') && !r.texts.some(s => / left$|Next hit/.test(s)), r);
  // a wall of theirs in the way
  await fresh(t);
  const w1 = await E(t.page, () => { LF.castWall('b', 'wall', 200, LF.H * 0.3); LF.step(1.2); return LF.G.b.walls[0].hp; });
  r = await throwBomb(t, 200, 0.8, 0, -1);
  const w1b = await E(t.page, () => LF.G.b.walls[0] && LF.G.b.walls[0].hp);
  check('a bounce off their wall takes its damage off it; home again, it bounces off your end too, and goes off on the wall for as much again', r.ev.join() === 'bounce:wall,bounce:home,boom:wall' && w1b === w1 - 2 * r.dmg && r.me === 0, { r, w1, w1b });
  await fresh(t);
  await E(t.page, () => { LF.castWall('b', 'wall', 200, LF.H * 0.3); LF.step(1.2); });
  r = await throwBomb(t, 200, 0.8, 0, -1, { bnc: 0 });
  const w2 = await E(t.page, () => LF.G.b.walls[0] && Math.ceil(LF.G.b.walls[0].hp));
  check('its third hit on a wall: it explodes and the wall takes its damage', r.ev.join() === 'boom:wall' && r.boom.wallHp === w1 - r.dmg && w2 === w1 - r.dmg && r.texts.includes('Boom! −' + r.dmg), { r, w1, w2 });
  await fresh(t);
  await E(t.page, () => { LF.castWall('b', 'wall', 200, LF.H * 0.3); LF.step(1.2); LF.G.b.walls[0].hp = 5; });
  r = await throwBomb(t, 200, 0.8, 0, -1, { bnc: 0 });
  const w3 = await E(t.page, () => LF.G.b.walls.length);
  check('...and a wall with less health than that is blown up', r.boom.broke === true && w3 === 0 && r.texts.includes('Wall blown up'), { r, w3 });
  // your own wall, on its way back
  await fresh(t);
  await E(t.page, () => { LF.castWall('p', 'wall', 200, LF.H * 0.82); LF.step(1.2); });
  const own0 = await E(t.page, () => LF.G.p.walls[0].hp);
  r = await throwBomb(t, 200, 0.7, 0, 1, { bnc: 0 });
  const own1 = await E(t.page, () => LF.G.p.walls[0] && Math.ceil(LF.G.p.walls[0].hp));
  check('a third hit on your own wall blasts it too', r.ev.join() === 'boom:own' && own1 === own0 - r.dmg, { r, own0, own1 });
  // a crawler of theirs
  await fresh(t);
  const cr = await E(t.page, () => { LF.crawl('b', 200, LF.H * 0.3); LF.step(0.3); return LF.G.crawlers.length; });
  r = await throwBomb(t, 200, 0.8, 0, -1);
  const c1 = await E(t.page, () => { const c = LF.G.crawlers[0]; return c && { st: c.st, hp: c.hp, max: c.max }; });
  check('it explodes on a crawler, which takes its damage and walks on', cr === 1 && r.ev.join() === 'boom:crawler' && c1 && c1.st === 'crawl' && c1.hp === c1.max - r.dmg && r.gone, { r, c1 });
  await E(t.page, () => { LF.G.crawlers[0].hp = 15; LF.G.crawlers[0].y = LF.H * 0.3; LF.G.p.slots = LF.G.p.slots.map(() => null); });
  r = await throwBomb(t, 200, 0.8, 0, -1);
  check('...one with less health than that breaks, and bursts', r.ev.join() === 'boom:crawler' && await E(t.page, () => LF.G.crawlers.every(c => c.st === 'gone') && LF.G.log.some(e => e.type === 'pop')), r);
  check('no page errors (rules)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 2. the bot's bank shots ----------
if (want(2)) {
  const t = await open(OWNED());
  await fresh(t);
  const rt = await E(t.page, () => { const H = LF.H; return {
    up: LF.ballRoute(200, H * 0.8, 0, -1, 'p'), down: LF.ballRoute(200, H * 0.7, 0, 1, 'p'),
    bot: LF.ballRoute(200, H * 0.2, 0, 1, 'b') }; });
  check('a straight path to their end is a hit; one to your own end comes back off it, a bounce spent', rt.up.to === 'end' && rt.up.n === 0 && rt.down.to === 'end' && rt.down.n === 1 && rt.bot.to === 'end', rt);
  const bank = await E(t.page, () => {   // the bot's bomb, with your wall straight in its way: it banks round it, two bounces at most
    LF.castWall('p', 'wall', 200, LF.H * 0.7); LF.step(1.2);
    const st = { own: 'b', x: 200, y: LF.H * 0.2 }, a = LF.bankAim(st);
    if (!a) return null;
    const ux = a.x - st.x, uy = a.y - st.y, l = Math.hypot(ux, uy);
    return { a, r: LF.ballRoute(st.x, st.y, ux / l, uy / l, 'b') };
  });
  check('the bot finds a way past your wall to your end', bank && bank.r.to === 'end' && bank.r.n <= 2, bank);
  const most = await E(t.page, () => {   // every angle the bot weighs: none gets there after more than two bounces
    LF.reset(12); LF.G.bot.sk = null; LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play';
    for (const x of [70, 200, 330]) LF.castWall('p', 'wall', x, LF.H * (x === 200 ? 0.66 : 0.74));
    LF.step(1.2); let n = -1, hits = 0;
    for (let a = -55; a <= 55; a += 1) { const r = LF.ballRoute(200, LF.H * 0.2, Math.sin(a * Math.PI / 180), Math.cos(a * Math.PI / 180), 'b'); if (r.to === 'end') { hits++; n = Math.max(n, r.n); } }
    return { walls: LF.G.p.walls.length, hits, most: n };
  });
  check('...and no route it counts on takes more than two bounces', most.hits > 0 && most.most <= 2, most);
  // the bot playing for real: its bombs go off, and nothing breaks
  const play = await E(t.page, () => {
    LF.reset(11); LF.G.bot.sk = null; LF.manual(true); LF.bot(true); LF.G.wait = 0; LF.G.phase = 'play';
    for (const k of Object.keys(LF.G.bot.deck)) LF.G.bot.deck[k] = k === 'ball';
    for (let i = 0; i < 40 && LF.G.phase === 'play'; i++) LF.step(0.5);
    const L = LF.G.log;
    return { balls: L.filter(e => e.type === 'ball' && e.own === 'b').length, booms: L.filter(e => e.type === 'boom' && e.own === 'b').map(e => e.on), bounces: L.filter(e => e.type === 'rebound' && e.own === 'b').length };
  });
  check('the bot throws bombs and they go off', play.balls > 0 && play.booms.length > 0, play);
  check('no page errors (bot)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 3. a live duel: the blast is seen on both phones ----------
if (want(3)) {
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
  check('two headless phones join a duel', ok);
  if (ok) {
    await E(host.page, () => { LF.bot(false); });
    // the guest raises a wall; the host's bomb, on its last hit, goes off on it
    await E(guest.page, () => LF.castWall('p', 'wall', 200, LF.H * 0.72));
    await sleep(1500);
    const hw = await E(host.page, () => LF.G.b.walls.map(w => ({ id: w.id, hp: w.hp, x: (w.x1 + w.x2) / 2 })));
    await E(guest.page, () => { window.__seen = new Set(); setInterval(() => { for (const q of LF.G.texts) window.__seen.add(q.s); }, 50); });
    await E(host.page, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); LF.ball('p', 200, LF.H * 0.8, 0, -1); const d = LF.G.shots[LF.G.shots.length - 1]; d.bnc = 0; d.hp = d.max / 3; });
    await sleep(3500);
    const h = await E(host.page, () => ({ boom: LF.G.log.filter(e => e.type === 'boom').map(e => [e.on, e.wallHp]), walls: LF.G.b.walls.map(w => Math.ceil(w.hp)) }));
    const g = await E(guest.page, () => ({ texts: [...window.__seen], walls: LF.G.p.walls.map(w => Math.ceil(w.hp)) }));
    check('the host\'s bomb goes off on the guest\'s wall, on the host', hw.length === 1 && h.boom.length === 1 && h.boom[0][0] === 'wall' && h.walls[0] === h.boom[0][1], { hw, h });
    check('...and the guest sees the blast and its wall worn down', g.texts.some(s => /^Boom! −\d+$/.test(s)) && g.walls[0] === h.walls[0], g);
    await shot(guest, 'duel-guest-boom');
    // a whole bomb of the host's bounces off the same wall: the guest sees bits fly off it and its health go down
    const g0 = await E(guest.page, () => { const w = LF.G.p.walls[0]; window.__hits = w ? w.hits.length : -1; return w && Math.ceil(w.hp); });
    const d0 = await E(host.page, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); LF.ball('p', 200, LF.H * 0.8, 0, -1); return LF.G.shots[LF.G.shots.length - 1].dmg; });
    await host.page.waitForFunction(() => LF.G.log.some(e => e.type === 'rebound' && e.on === 'wall'), null, { timeout: 6000 }).catch(() => {});
    await sleep(500);
    const h1 = await E(host.page, () => ({ on: LF.G.log.filter(e => e.type === 'rebound').map(e => e.on), walls: LF.G.b.walls.map(w => Math.ceil(w.hp)) }));
    const g1 = await E(guest.page, () => ({ walls: LF.G.p.walls.map(w => Math.ceil(w.hp)), hits: LF.G.p.walls[0] ? LF.G.p.walls[0].hits.length - window.__hits : null }));
    check('a bounce off the guest\'s wall hurts it on both phones', h1.on[0] === 'wall' && g1.walls[0] === g0 - d0 && g1.walls[0] === h1.walls[0] && g1.hits === 1, { g0, d0, h1, g1 });
  }
  check('no errors on the host', host.errors.length === 0, host.errors.join(' | '));
  check('no errors on the guest', guest.errors.length === 0, guest.errors.join(' | '));
  await host.context.close(); await guest.context.close();
}

// ---------- 4. pictures: the blast, frame by frame ----------
if (want(4) && SHOTS) {
  const t = await arena(OWNED());
  await fresh(t);
  await E(t.page, () => { LF.castWall('b', 'wall', 200, LF.H * 0.32); LF.step(1.2); LF.ball('p', 200, LF.H * 0.8, 0, -1); const d = LF.G.shots[LF.G.shots.length - 1]; d.bnc = 0; d.hp = d.max / 3; });
  await E(t.page, () => { const G = LF.G; for (let i = 0; i < 400 && !G.log.some(e => e.type === 'boom'); i++) LF.step(1 / 60); });
  for (const [k, dt] of [[0, 0], [1, 0.06], [2, 0.12], [3, 0.25]]) { await E(t.page, dt => LF.step(dt), dt); await shot(t, 'boom-' + k); }
  await t.context.close();
}

// ---------- 5. every bounce hurts what it is off (the owner, 2027-01-01) ----------
if (want(5)) {
  const t = await open(OWNED());
  await E(t.page, () => {
    window.use = c => { const cfg = LFBalance.defaults(); for (const id of LFBalance.ids()) for (const k of ['pOn', 'lifeOn']) if (LFBalance.statOf(`${id}.${k}`)) LFBalance.set(cfg, `${id}.${k}`, false); for (const [k, v] of Object.entries(c)) LFBalance.set(cfg, k, v); LF.balanceSet('live', { cfg, src: 'a test' }); };   // (nothing runs out of time)
    window.again = () => { LF.reset(3); LF.manual(true); LF.bot(false); const G = LF.G; G.bot.sk = null; G.wait = 0; G.phase = 'play'; G.gate = 0; for (const f of [G.p, G.b]) f.hp = f.max = 5000; return G; };
    window.free = () => { for (const f of [LF.G.p, LF.G.b]) f.slots = f.slots.map(() => null); };
    window.put = (s, k, y = 0.4) => { free(); LF.cast(s, k, 200, LF.H * y); free(); LF.step(1.6); const G = LF.G;
      const o = { mirror: G.mirrors, disco: G.discos, battery: G.cells, laser: G.lasers, well: G.wells, elytra: G.elys }[k] || G[s].walls; return k === 'brick' ? o[1] : o[o.length - 1]; };   // (a Brick Wall: one of its middle bricks)
    // s's bomb at it, straight, stopped once it has come off it (or gone off); then how much it and its health have lost
    window.hit = (o, s = 'p', lastOne = false, x = 200) => { const G = LF.G, n0 = G.log.length, up = s === 'p'; let h0 = o.hp; free(); LF.ball(s, x, LF.H * (up ? 0.75 : 0.1), 0, up ? -1 : 1); const d = G.shots[G.shots.length - 1]; if (lastOne) { d.bnc = 0; d.hp = d.max / 3; }
      const ev = () => G.log.slice(n0).filter(e => e.type === 'rebound' || e.type === 'boom'); for (let i = 0; i < 400 && !ev().length; i++) { h0 = o.hp; LF.step(1 / 60, 60); }   // (h0: just before the hit, as a sapling grows meanwhile)
      return { on: ev().map(e => e.type + ':' + e.on).join(), lost: Math.round(h0 - o.hp), dmg: d.dmg, vy: Math.sign(d.vy), still: G.shots.includes(d), knock: G.log.slice(n0).filter(e => e.type === 'knock').length }; };
  });
  const ON = { wall: 'wall', tree: 'wall', brick: 'wall', plasma: 'wall', mirror: 'mirror', disco: 'disco', well: 'well', elytra: 'elytra', battery: 'cell', laser: 'cannon' }, KS5 = Object.keys(ON);
  const r = await E(t.page, KS => {
    const o = {};
    // (none of it running out, growing, healing or pulling meanwhile)
    const row = (k, c, f) => { use(c); again(); const q = put('b', k); q.hp = Math.max(q.hp, 60); q.max = Math.max(q.max || 0, q.hp); return f(q, k); };
    for (const k of KS) o[k] = { one: row(k, {}, q => hit(q)), last: row(k, {}, q => hit(q, 'p', true)), half: row(k, { 'ball.bounce': 0.5 }, q => hit(q)), none: row(k, { 'ball.bounce': 0 }, q => hit(q)), lastNone: row(k, { 'ball.bounce': 0 }, q => hit(q, 'p', true)) };
    use({}); return o;
  }, KS5);
  for (const k of KS5) check(`${k}: a bounce takes the bomb's damage off it and the bomb comes back; going off on it does the same, once`, r[k].one.on === 'rebound:' + ON[k] && r[k].one.lost === r[k].one.dmg && r[k].one.still && r[k].one.vy > 0 && r[k].last.on === 'boom:' + ON[k] && r[k].last.lost === r[k].last.dmg, { one: r[k].one, last: r[k].last });
  check('set to half (ball.bounce), every one of them loses half', KS5.every(k => r[k].half.lost === Math.round(r[k].half.dmg / 2)), KS5.map(k => [k, r[k].half.lost]));
  check('set to 0, a bounce hurts nothing, and going off still does all of it', KS5.every(k => r[k].none.lost === 0 && r[k].none.still && r[k].lastNone.lost === r[k].lastNone.dmg), KS5.map(k => [k, r[k].none.lost, r[k].lastNone.lost]));
  check('...and batteries, cannons and mirrors are knocked over all the same', ['battery', 'laser', 'mirror', 'disco'].every(k => r[k].one.knock === 1 && r[k].none.knock === 1), ['battery', 'laser', 'mirror', 'disco'].map(k => [k, r[k].one.knock, r[k].none.knock]));
  const m = await E(t.page, () => {
    const o = {}, mine = (c, k) => { use(c); again(); const q = put('p', k, 0.82); q.hp = Math.max(q.hp, 60); const h = q.hp, G = LF.G, me = G.p.hp, n0 = G.log.length; free(); LF.ball('p', 200, LF.H * 0.6, 0, 1); const ev = () => G.log.slice(n0).find(e => e.type === 'rebound'); for (let i = 0; i < 300 && !ev(); i++) LF.step(1 / 60, 60); return { on: ev() && ev().on, lost: Math.round(h - q.hp), me: me - G.p.hp }; };
    for (const k of ['wall', 'mirror', 'battery']) o[k] = [mine({}, k), mine({ 'ball.bounceOwn': false }, k)];
    use({});
    { const G = again(), w = put('b', 'wall'); w.hp = 15; o.broke = hit(w); o.gone = G.b.walls.length; o.says = G.texts.map(q => q.s); LF.step(0.3); }
    { const G = again(), w = put('b', 'mirror'); w.hp = 15; o.glass = hit(w); o.glassLeft = G.mirrors.length; }
    const bricks = x => { const G = again(); put('b', 'brick'); const S = G.b.walls.slice(), h = S.map(q => q.hp); hit(S[1], 'p', false, x(S)); return S.map((q, i) => Math.round(h[i] - q.hp)); };
    o.brick = [bricks(S => S[1].x1 + 2), bricks(S => S[1].x1 - 2), bricks(S => S[1].x1)]; use({ 'brick.both': true }); o.brick.push(bricks(S => S[1].x1)); use({});
    { const G = again(); LF.G.b.lv.ball = 1; const w = put('p', 'wall', 0.7); o.bot = hit(w, 'b'); }
    { const G = again(), me = G.p.hp, foe = G.b.hp, n0 = G.log.length; free(); LF.ball('p', 200, LF.H * 0.5, 0, 1); for (let i = 0; i < 200 && !G.log.slice(n0).some(e => e.type === 'rebound'); i++) LF.step(1 / 60, 60); o.home = [me - G.p.hp, foe - G.b.hp]; }
    return o;
  });
  check('on its way back it hurts your own things too', ['wall', 'mirror', 'battery'].every(k => m[k][0].lost === 20 && m[k][0].me === 0), [m.wall[0], m.mirror[0], m.battery[0]]);
  check('...and with that switched off (ball.bounceOwn) it doesn\'t', ['wall', 'mirror', 'battery'].every(k => m[k][1].on === m[k][0].on && m[k][1].lost === 0), [m.wall[1], m.mirror[1], m.battery[1]]);
  check('a wall with less health than that breaks, and the bomb still comes off it', m.broke.on === 'rebound:wall' && m.broke.still && m.broke.vy > 0 && m.gone === 0 && m.says.includes('Wall broken'), [m.broke, m.gone, m.says]);
  check('a mirror shatters the same way', m.glass.on === 'rebound:mirror' && m.glass.still && m.glassLeft === 0, [m.glass, m.glassLeft]);
  check('a Brick Wall: only the one brick it lands on, a joint or not', m.brick[0].join() === '0,20,0,0' && m.brick[1].join() === '20,0,0,0' && m.brick[2].filter(v => v === 20).length === 1 && m.brick[2].filter(v => v === 0).length === 3, m.brick.slice(0, 3)); check('...and with its switch on (brick.both), both bricks of a joint', m.brick[3].join() === '20,20,0,0', m.brick[3]);
  check('the bot\'s bomb does it to your wall', m.bot.on === 'rebound:wall' && m.bot.lost === m.bot.dmg, m.bot);
  check('a bounce off your own end hurts no one', m.home.join() === '0,0', m.home);
  check('no page errors (bounces)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
