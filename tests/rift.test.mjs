// Headless checks for the Dimension Rift (the owner, 2026-12-22: it "takes a decent sized section of the opponent's side and then sucks it into this alternate dimension"; those cards are gone for
// 15 seconds, with a timer, then "they pop back up exactly how they left").
// What it takes, that it all comes back as it was, what it leaves alone, the shard, its settings, a finger, the bot, a crash, how it looks, a duel. Chrome headless shell, no windows.
// Usage: node tests/rift.test.mjs [path/to/index.html] [screenshotDir]   (ONLY=1,3 runs just those sections)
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
const SHOTS = process.argv[3];
const browser = await chromium.launch({ executablePath: process.env.CHROME_SHELL || EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const open = async a3 => {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await context.addInitScript(levelOne);
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const page = await context.newPage(), errors = []; page.on('pageerror', e => errors.push(e.message + ' ' + (e.stack || '').split('\n')[1]));
  await page.addInitScript(() => { if (sessionStorage.getItem('seeded')) return; sessionStorage.setItem('seeded', '1'); const K = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog', 'well', 'puffs', 'fungus', 'tree', 'slime', 'crayon', 'springtail', 'duplicator', 'octo', 'rift'], all = v => Object.fromEntries(K.map(k => [k, v]));
    localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', sv: 2, ob: { v: 9, clr: 1, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: {}, copies: all(0), lvl: all(1), own: all(1), bp: all(1) }, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000, claimed: { lab1: 1 } } })); });
  await page.goto(pathToFileURL(FILE).href + (a3 ? '?a3' : ''));
  await page.waitForFunction(() => window.LF && window.LF.G);
  await page.evaluate(() => {
    window.use = more => { const cfg = LFBalance.defaults(); for (const id of LFBalance.ids()) for (const k of ['pOn', 'lifeOn']) if (LFBalance.statOf(`${id}.${k}`) && `${id}.${k}` !== 'bear.lifeOn') LFBalance.set(cfg, `${id}.${k}`, false);
      for (const [k, v] of Object.entries(more || {})) if (LFBalance.statOf(k)) LFBalance.set(cfg, k, v); LF.balanceSet('live', { cfg, src: 'a test' }); };
    use({});
    window.free = () => { for (const s of ['p', 'b']) LF.G[s].slots = LF.G[s].slots.map(() => null); };
    window.again = () => { LF.reset(3); LF.manual(true); LF.bot(false); const G = LF.G; G.bot.sk = null; G.wait = 0; G.phase = 'play'; G.gate = 0; for (const f of [G.p, G.b]) f.hp = f.max = 50000; return G; };
    window.all = () => LF.things().map(e => ({ k: e[0], q: e[1] }));
    window.put = (s, k, x, y, lv = 1) => { free(); LF.G[s].lv[k] = lv; const was = new Set(all().map(e => e.q)); if (k === 'wall') LF.castWall(s, 'wall', x, y); else if (k === 'spear') LF.shoot && LF.makeOne(LF.G[s], 'spear', x, y); else LF.cast(s, k, x, y); free(); const e = all().find(e => !was.has(e.q)); return e && e.q; };
    window.octo = (s = 'p', x = 200, y = LF.H * 0.7) => { free(); LF.cast(s, 'octo', 'rift', x, y); return LF.G.octos[LF.G.octos.length - 1]; };
    window.at = (o, q) => LF.octoAim(o.own, (q.x != null ? q.x : (q.x1 + q.x2) / 2) - o.x, q.y - o.y, o);
    window.till = (f, max = 8) => { let n = 0; while (!f() && n++ < max * 60) LF.step(1 / 60); return +(n / 60).toFixed(2); };
    window.logs = t => LF.G.log.filter(e => e.type === t);
    window.slot = (s = 'p') => { const o = LF.G[s].slots.find(e => e && e.card === 'octo', 'rift'); return o && { t: +o.t.toFixed(2), dur: +o.dur.toFixed(2), wait: !!o.wait }; };
  });
  return { page, errors, E: (fn, arg) => page.evaluate(fn, arg) };
};
const A = await open(false), { E } = A;
await E(() => {
  window.rift = (s, x, y) => { free(); LF.rift(s, 200, s === 'p' ? LF.H * 0.72 : LF.H * 0.28); free(); LF.step(0.1); const o = LF.G.rifts[LF.G.rifts.length - 1]; window.sent = LF.riftAt(s, x, y, o); return o; };
  window.takes = o => { till(() => o.st === 'hold' || o.st === 'shut' || o.st === 'gone'); return o.st; };
  // everything about a thing that isn't a look or a moment (moments are moved on)
  window.pic = q => JSON.stringify(q, (k, v) => LF.RIFTAGE.includes(k) || k[0] === '_' || k === 'fx' ? undefined : v instanceof Set || v instanceof Map ? [...v] : typeof v === 'number' ? Math.round(v * 1000) / 1000 : v);
});

// ---------- 1. everything it can take: gone for 15 s, then exactly as it left; both sides' ----------
if (want(1)) {
  const r = await E(() => {
    const out = {}, H = LF.H; use({ 'springtail.myc': false });
    for (const k of LFBalance.ids().filter(k => k !== 'rift')) for (const own of ['p', 'b']) {
      const G = again(), y = own === 'p' ? H * 0.62 : H * 0.38, q = put(own, k, 200, y, 2); if (!q) { out[k + own] = { none: 1 }; continue; }
      LF.step(k === 'wall' || k === 'tree' ? 1.2 : 0.8); const o = rift(own === 'p' ? 'b' : 'p', 200, y);
      if (q.hp != null) q.hp = Math.max(1, q.hp - 7);
      while (o.st === 'warn' && o.t < LF.CARDS.rift.warn - 1 / 60 - 1e-6) LF.step(1 / 60);
      let was = pic(q); const age0 = G.t - q.born; LF.step(1 / 60); if (o.st !== 'hold') { was = pic(q); LF.step(1 / 60); }
      const t0 = G.t, gone = !all().some(e => e.q === q), hp0 = [G.p.hp, G.b.hp]; LF.step(7); const still = !all().some(e => e.q === q) && G.rifts.includes(o) && o.items.some(i => i.q === q);
      let now = null, t = null; for (let i = 0; i < 900 && !now; i++) { LF.step(1 / 60); if (all().some(e => e.q === q)) { now = pic(q); t = G.t - t0; } }
      const d = []; if (now && now !== was) { const a = JSON.parse(was), b = JSON.parse(now); for (const f of new Set([...Object.keys(a), ...Object.keys(b)])) if (JSON.stringify(a[f]) !== JSON.stringify(b[f])) d.push([f, a[f], b[f]]); }
      out[k + own] = { gone, still, t: t && +t.toFixed(1), d, age: q.born == null ? 0 : +(G.t - q.born - age0).toFixed(2), unhurt: hp0[0] === G.p.hp && hp0[1] === G.b.hp };
    }
    return out;
  });
  const V = Object.entries(r), off = f => V.filter(([, e]) => !f(e));
  check(`every construct (${V.length / 2}), either side's, can be sent away`, !off(e => e.gone && e.still).length, off(e => e.gone && e.still));
  check('...it is back after 15 seconds', !off(e => Math.abs(e.t - 15) < 0.15).length, off(e => Math.abs(e.t - 15) < 0.15));
  check('...exactly as it left: its health, its place, its clocks', !off(e => e.d.every(([f, a, b]) => typeof a === 'number' && Math.abs(a - b) <= 0.06 * Math.max(1, Math.abs(a)))).length, off(e => e.d.every(([f, a, b]) => typeof a === 'number' && Math.abs(a - b) <= 0.06 * Math.max(1, Math.abs(a)))).map(([k, e]) => [k, e.d]));
  check('...no older for the time it was away', !off(e => e.age < 0.2).length, off(e => e.age < 0.2).map(([k, e]) => [k, e.age]));
  check('...and nobody is hurt by it', !off(e => e.unhurt).length);
}

// ---------- 2. a whole section at once, and what goes with what ----------
if (want(2)) {
  const r = await E(() => {
    const o = {}, H = LF.H; use({}); let G = again();
    const wall = put('b', 'wall', 190, H * 0.36), las = put('b', 'laser', 230, H * 0.27), far = put('b', 'mirror', 40, H * 0.14), my = put('p', 'wall', 200, H * 0.62); LF.step(1);
    let R = rift('p', 205, H * 0.31); LF.step(0.3); o.warn = [R.st, all().length]; takes(R); o.took = R.items.map(i => i.k).sort().join(); o.left = all().map(e => e.k + e.q.own).sort().join();
    const m2 = put('b', 'mirror', las.x, las.y); o.free = Math.hypot(m2.x - las.x, m2.y - las.y);
    till(() => R.st === 'shut', 20); o.back = [G.b.walls.includes(wall), G.lasers.includes(las)]; LF.step(1); o.rifts = G.rifts.length;
    // a flying star, stopped in the air, carries on
    G = again(); free(); LF.makeOne(G.b, 'spear', 200, H * 0.2); const d = G.shots[0]; R = rift('p', 200, H * 0.32); LF.launch('b', 0, 1); o.flew = !d.staged; takes(R); const at = [d.x, d.y, d.vx, d.vy]; o.star = !G.shots.includes(d) && R.items.some(i => i.q === d); till(() => R.st === 'shut', 20); o.starBack = G.shots.includes(d) && Math.abs(d.x - at[0]) < 1 && Math.abs(d.y - at[1]) < 4 && d.vy === at[3];
    // a hand and what it holds; a shield and what wears it; a tree still counts; an empty hole
    G = again(); const tree = put('b', 'tree', 200, H * 0.36); LF.step(1); R = rift('p', 200, H * 0.36); takes(R); const n = G.b.walls.length; free(); LF.CARDS.tree.many = false; LF.cast('b', 'tree', 200, H * 0.2); LF.CARDS.tree.many = true; o.oneTree = R.items.some(i => i.q === tree) && G.b.walls.length === n; till(() => R.st === 'shut', 20); o.treeBack = G.b.walls.includes(tree);
    G = again(); const bear = put('b', 'bear', 200, H * 0.3); put('b', 'elytra', 200, H * 0.36); LF.step(1); LF.send('b', 0, 1); till(() => G.elys[0].on, 4); const s = G.elys[0]; o.worn = s && s.on === bear; R = rift('p', 200, bear.y); takes(R); o.shield = !G.elys.length && !G.bears.length; till(() => R.st === 'shut', 20); o.shieldBack = G.elys.includes(s) && s.on === bear && G.bears.includes(bear);
    G = again(); R = rift('p', 200, H * 0.3); takes(R); o.empty = R.st; LF.step(1); o.emptyGone = !G.rifts.length;
    return o;
  });
  check('a warning first, with everything still there', r.warn[0] === 'warn' && r.warn[1] === 4, r.warn);
  check('it takes what the ring touches, and only theirs', r.took === 'laser,wall' && r.left === 'mirrorb,wallp', [r.took, r.left]);
  check('the places of what is away are kept free', r.free > 20, r.free);
  check('it all comes back, and the hole closes', r.back.every(Boolean) && r.rifts === 0, [r.back, r.rifts]);
  check('a star in the air goes too, and flies on when it is back', r.flew && r.star && r.starBack, r);
  check('a Tree Wall that is away is still that side\'s one tree, when it may have only one', r.oneTree && r.treeBack, r);
  check('a shield goes and comes back with what wears it', r.worn && r.shield && r.shieldBack, r);
  check('a hole with nothing in it just closes', r.empty === 'shut' && r.emptyGone, r.empty);
}

// ---------- 3. the shard, and its settings ----------
if (want(3)) {
  const r = await E(() => {
    const o = {}, H = LF.H; use({ 'rift.pOn': true }); let G = again(); free(); LF.rift('p', 200, H * 0.72); LF.step(0.1); let R = G.rifts[0]; o.in = LF.things().some(e => e[1] === R);
    o.back = LF.riftAt('p', 200, H * 0.95, R); G.gate = 1; o.gate = LF.riftAt('p', 200, H * 0.3, R); G.gate = 0; o.idle = R.st;
    let ok = true; for (let i = 0; i < 72; i++) for (const d of [5, 60, 200, 900]) { const m = LF.riftTo(R, Math.cos(i / 11.46), Math.sin(i / 11.46), d); if (m.y + R.r > H / 2 + 0.1) ok = false; } o.half = ok;
    o.waits = till(() => !G.rifts.length, 20);
    use({ 'rift.hold': 3 }); G = again(); let q = put('b', 'mirror', 200, H * 0.3); LF.step(0.5); R = rift('p', 200, H * 0.3); takes(R); o.three = till(() => G.mirrors.includes(q), 20);
    use({ 'rift.mine': true }); G = again(); q = put('p', 'crawler', 200, H * 0.55); q.staged = false; q.st = 'crawl'; q.y = H * 0.35; R = rift('p', 200, H * 0.33); takes(R); o.mine = R.items.length;
    use({ 'rift.flying': false }); G = again(); LF.shoot('b', 200, H * 0.2, 0, 1); R = rift('p', 200, H * 0.3); takes(R); o.fly = R.items.length;
    use({}); o.r = [1, 10, 20].map(l => { again(); LF.G.p.lv.rift = l; free(); LF.rift('p', 200, H * 0.7); return +LF.G.rifts[0].r.toFixed(1); }); LF.G.p.lv.rift = 1; return o;
  });
  check('the shard can\'t be hit, isn\'t sent back at you, nor while the striped wall stands', !r.in && !r.back && !r.gate && r.idle === 'idle', r);
  check('the ring never leaves the other half', r.half);
  check('unsent, it is gone after 12 s', Math.abs(r.waits - 11.9) < 0.2, r.waits);
  check('its settings: how long, its own side\'s too, what is flying', Math.abs(r.three - 3) < 0.1 && r.mine === 1 && r.fly === 0, [r.three, r.mine, r.fly]);
  check('it grows with its level', r.r[0] === 72 && r.r[1] > 90 && r.r[2] > r.r[1] && r.r[2] < 140, r.r);
}

// ---------- 4. a finger, the bot, a crash ----------
if (want(4)) {
  const r = await E(async () => {
    const o = {}, H = LF.H; use({}); LF.reset(3); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; LF.draw('rift', 200, H * 0.72); o.drawn = LF.G.p.slots.filter(Boolean).map(q => q.card).join();
    const runs = []; for (let s = 0; s < 4; s++) {
      LF.reset(20 + s); LF.manual(true); const G = LF.G; G.wait = 0; G.gate = 0; G.phase = 'play'; for (const f of [G.p, G.b]) f.hp = f.max = 90000; LF.bot(true); G.bot.deck = Object.assign({}, ...Object.keys(G.bot.deck || {}).map(k => ({ [k]: false })), { rift: true }); G.b.lv.rift = 10;
      for (let i = 0; i < 80; i++) { if (i % 8 === 0) { G.p.slots = G.p.slots.map(() => null); LF.castWall('p', 'wall', 170, H * 0.62); G.p.slots = G.p.slots.map(() => null); LF.cast('p', 'laser', 220, H * 0.72); } LF.step(0.5); G.p.hp = 90000; }
      runs.push({ down: logs('rift').filter(e => e.own === 'b').length, took: logs('rifttake').filter(e => e.own === 'b').map(e => e.what.join('+')), back: logs('riftback').length });
    }
    o.runs = runs; return o;
  });
  check('its slot\'s shape brings one up', r.drawn === 'rift', r.drawn);
  check('the bot draws it, sends it at what stands together, and gives it back', r.runs.every(e => e.down >= 1) && r.runs.reduce((n, e) => n + e.took.filter(Boolean).length, 0) >= 3 && r.runs.some(e => e.back), r.runs);
}
check('no errors on the page', !A.errors.length, A.errors.slice(0, 4));

// ---------- 5. how it looks ----------
if (want(5)) {
  const B = await open(true), P = B.page;
  await B.E(() => { LF.showScr('arena'); again(); });
  await P.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 60000 });
  await P.waitForFunction(() => LFArena3D.has('riftshard') && LFArena3D.info().warmed, null, { timeout: 60000 });
  await B.E(() => { again(); put('b', 'laser', 170, LF.H * 0.25); put('b', 'wall', 220, LF.H * 0.34); LF.step(0.8); free(); LF.rift('p', 200, LF.H * 0.72); LF.step(0.5); });
  const st = {};
  for (const [n, f] of [['wait', '0'], ['warn', "LF.riftAt('p', 200, LF.H * 0.3), LF.step(0.6)"], ['suck', 'LF.step(0.6)'], ['away', 'LF.step(4)'], ['back', 'till(() => LF.G.rifts[0].st === "shut", 20)']]) {
    st[n] = await B.E(new Function(`${f}; return LF.G.rifts.map(o => o.st).join()`)); await P.waitForTimeout(250); if (SHOTS) await P.screenshot({ path: path.join(SHOTS, `rift-${n}.png`) });
  }
  check('drawn in 3D at every step', st.wait === 'idle' && st.warn === 'warn' && st.suck === 'hold' && st.away === 'hold' && st.back === 'shut' && await B.E(() => !LF.arena3d().err), st);
  check('no errors on the page in 3D', !B.errors.length, B.errors.slice(0, 4));
}
// ---------- 6. a live duel ----------
if (want(6)) {
  const K6 = v => Object.fromEntries(['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog', 'well', 'puffs', 'fungus', 'tree', 'slime', 'crayon', 'springtail', 'duplicator', 'octo', 'rift'].map(k => [k, v])), OB = { v: 9, clr: 1, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: {}, copies: K6(0), lvl: K6(1), own: K6(1), bp: K6(1) };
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
  if (ob !== undefined) await page.addInitScript(([s, muted]) => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); if (s) localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted, name: '', ob: s, sv: 2, pro: s.step === 'done' ? { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000, claimed: { lab1: 1 } } : undefined })); else localStorage.removeItem('labfighters'); } }, [ob, muted]);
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
    const at = (t, fn, arg) => t.page.evaluate(fn, arg), until = (t, fn, arg) => t.page.waitForFunction(fn, arg, { timeout: 8000, polling: 40 }).then(() => true, () => false);
    const free = () => at(host, () => { for (const s of ['p', 'b']) LF.G[s].slots = LF.G[s].slots.map(() => null); }).then(() => at(guest, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); }));
    await at(host, () => LF.bot(false)); await free();
    // the host's, taking the guest's mirror
    await at(host, () => { LF.CARDS.rift.hold = 4; LF.cast('b', 'mirror', 200, LF.H * 0.32); }); await at(guest, () => { LF.CARDS.rift.hold = 4; }); await sleep(500); await free();
    const id = await at(guest, () => LF.G.mirrors[0] && LF.G.mirrors[0].id); await at(host, () => { LF.cast('p', 'rift', 200, LF.H * 0.7); });
    check('the host\'s shard waits on the guest\'s phone', await until(guest, () => LF.G.rifts.length === 1 && LF.G.rifts[0].own === 'b' && LF.G.rifts[0].st === 'idle'));
    await at(host, () => LF.riftAt('p', 200, LF.H * 0.32));
    check('...the guest sees where it will open, then its mirror goes', await until(guest, () => LF.G.rifts[0] && LF.G.rifts[0].st === 'warn' && LF.G.rifts[0].ty > LF.H / 2) && await until(guest, () => LF.G.rifts[0].st === 'hold' && LF.G.rifts[0].items.length === 1 && !LF.G.mirrors.length));
    check('...and it is back, the same one', await until(guest, i => LF.G.mirrors.length === 1 && LF.G.mirrors[0].id === i && LF.G.mirrors[0].own === 'p', id) && await until(guest, () => !LF.G.rifts.length));
    // the guest's own
    await free(); await at(host, () => { LF.G.mirrors.length = 0; LF.cast('p', 'laser', 200, LF.H * 0.68); }); await sleep(500); await free(); await at(guest, () => LF.cast('p', 'rift', 200, LF.H * 0.7));
    check('the guest sets one down, on both phones', await until(host, () => LF.G.rifts.some(o => o.own === 'b')) && await until(guest, () => LF.G.rifts.length === 1 && LF.G.rifts[0].id > 0)); await sleep(300);
    const want6 = await at(guest, () => { const c = LF.G.lasers[0]; LF.riftAt('p', c.x, c.y); return LF.G.rifts[0].ty / LF.H; });
    check('...its pull sends it off there at once, and opens it in the same place on the host\'s', await at(guest, () => LF.G.rifts[0].st) === 'warn' && await until(host, y => LF.G.rifts[0] && LF.G.rifts[0].st !== 'idle' && Math.abs(LF.G.rifts[0].ty / LF.H - (1 - y)) < 0.02, want6));
    check('...the host\'s cannon goes on both, and is back on both', await until(host, () => !LF.G.lasers.length && LF.G.rifts[0].items.length === 1) && await until(guest, () => !LF.G.lasers.length && LF.G.rifts[0].items.length === 1) && await until(host, () => LF.G.lasers.length === 1) && await until(guest, () => LF.G.lasers.length === 1));
  }
  check('no page errors on either phone', !host.errors.length && !guest.errors.length, [host.errors, guest.errors]);
}
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
