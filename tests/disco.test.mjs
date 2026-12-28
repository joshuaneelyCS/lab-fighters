// Headless checks for the Disco Ball Refractor (the owner, 2026-12-21: "It takes in light shots and turns it into a spread shot... if the laser hits it, then it turns into a spread laser. That doesn't
// reach as far, but it has like a radius on it"). Chrome headless shell, no windows.
// Usage: node tests/disco.test.mjs [path/to/index.html] [screenshotDir]   (ONLY=1,3 runs just those sections)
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
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog', 'well', 'puffs', 'fungus', 'tree', 'slime', 'crayon', 'springtail', 'duplicator', 'elytra', 'disco'];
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
  window.again = (seed = 3) => { LF.reset(seed); LF.manual(true); LF.bot(false); const G = LF.G; G.bot.sk = null; G.wait = 0; G.phase = 'play'; G.gate = 0; for (const f of [G.p, G.b]) f.hp = f.max = 5000; return G; };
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
  window.logs = t => LF.G.log.filter(e => e.type === t);
  window.gun = (s, x, y, ux = 0, uy = s === 'p' ? -1 : 1, lv = 1) => { const G = LF.G; free(); G[s].lv.laser = lv; LF.battery(s, x + (x < 195 ? 30 : -30), LF.H * y + 6); free(); LF.laser(s, x, LF.H * y); free(); const c = G.lasers[G.lasers.length - 1]; LF.step(1.2); LF.aim(s, ux, uy); return c; };
  window.ball = (s, x, y, lv = 1) => put(s, 'disco', x, LF.H * y, lv);
  window.fire = c => { let n = 0; while (c.st !== 'fire' && n++ < 1200) LF.step(1 / 60); LF.step(0.1); return c.trace; };
  window.out = c => { let n = 0; while (LF.G.lasers.includes(c) && c.st !== 'idle' && n++ < 1200) LF.step(1 / 60); };
});

// ---------- 1. a beam in, a wide short fan out ----------
if (want(1)) {
  const r = await E(() => {
    const G = again(), m = ball('p', 200, 0.6), c = gun('p', 200, 0.86), T = fire(c), f = T.fan, ends = f.rays.map(q => { const L = q.segs[q.segs.length - 1]; return [Math.atan2(L[2] - m.x, m.y - L[3]) * 180 / Math.PI, L[5]]; });
    return { n: f.rays.length, a: [ends[0][0], ends[ends.length - 1][0]], far: Math.max(...ends.map(q => q[1])) / LF.H, F: f.F.far / LF.H, last: T.segs[T.segs.length - 1], m: [m.x, m.y], end: T.end, hp: G.b.hp };
  });
  check('a beam that meets the ball stops there and comes out as a fan of 14 rays, 60 degrees wide', r.n === 14 && near(r.a[0], -27.9, 0.3) && near(r.a[1], 27.9, 0.3) && !r.end, r);
  check('...that reaches just over half the arena', near(r.F, 0.55, 0.001) && r.far <= r.F + 0.001, [r.far, r.F]);
  const lv = await E(() => [1, 2, 6, 11, 30].map(n => { again(); const m = ball('p', 200, 0.6, n); return +(LF.fanTrace(gun('p', 200, 0.86), m, 0, -1, 0).F.far / LF.H).toFixed(3); }));
  check('...a little further with each level, and never past three quarters of it', lv.every((v, i) => !i || v >= lv[i - 1]) && lv[1] > lv[0] && lv[4] === 0.75, lv);
  const s = await E(() => { again(); const c = gun('p', 200, 0.86); const T = fire(c); return [!!T.fan, T.end]; });
  check('without a ball the beam is the beam it was', !s[0] && s[1] === 'b', s);
}

// ---------- 2. what it burns ----------
if (want(2)) {
  const r = await E(() => {
    const run = (walls, by = 0.6) => { const G = again(), m = by && ball('p', 200, by); const W = walls.map(([x, y]) => { const w = put('b', 'wall', x, LF.H * y); w.hp = w.max = 4000; return w; }); LF.step(1.2); const c = gun('p', 200, 0.86); fire(c); out(c); return { b: 5000 - G.b.hp, p: 5000 - G.p.hp, w: W.map(w => 4000 - w.hp), m: m && m.max - m.hp }; };
    return { two: run([[110, 0.35], [290, 0.35]]), one: run([[110, 0.35]], 0), near: run([[200, 0.5]]), far: run([[200, 0.2]]), clear: run([], 0.6), close: run([], 0.52) };
  });
  check('two walls side by side are both burned by one beam', r.two.w[0] > 5 && r.two.w[1] > 5 && near(r.two.w[0], r.two.w[1], r.two.w[0] * 0.2), r.two);
  check('...where the plain beam between them burns neither', r.one.w[0] === 0 && r.one.b > 0, r.one);
  check('close up more of its rays land than far off', r.near.w[0] > r.far.w[0] * 1.2, [r.near.w, r.far.w]);
  check('it does not reach their end from your side\'s back, but does from the middle', r.clear.b === 0 && r.close.b > 0, [r.clear.b, r.close.b]);
  check('nobody burns themself with it', r.close.p === 0 && r.two.p === 0);
  check('the light wears the ball', r.clear.m > 5 && r.clear.m < 101, r.clear.m);
}

// ---------- 3. whose, mirrors, and being broken ----------
if (want(3)) {
  const r = await E(() => {
    again(); const m = ball('p', 200, 0.6), c = gun('b', 200, 0.14), T = fire(c), theirs = [!!T.fan, T.fan && T.fan.rays.every(q => q.segs[0][3] > m.y)];
    again(); ball('p', 200, 0.7); ball('p', 200, 0.56); const T2 = fire(gun('p', 200, 0.88)), two = [T2.fan.rays.length, T2.fan.y > LF.H * 0.6];
    let G = again(); const q = ball('p', 110, 0.6, 1); q.hp = 20; star(1, 110); const broke = [G.discos.length, logs('discohit').length];
    G = again(); ball('p', 110, 0.6, 7); star(1, 110); const kept = [G.discos.length, G.discos[0] && G.discos[0].hp < G.discos[0].max];
    use({ 'disco.lifeOn': true }); G = again(); ball('p', 200, 0.6); LF.step(13); const lived = G.discos.length; LF.step(4); const gone = G.discos.length; use({});
    G = again(); ball('p', 200, 0.6); const mi = put('p', 'mirror', 260, LF.H * 0.5); LF.step(0.5); const T3 = LF.fanTrace(gun('p', 200, 0.86), G.discos[0], 0, -1, 0);
    return { theirs, two, broke, kept, lived, gone, off: T3.rays.filter(q => q.ms.length).length };
  });
  check('their beam is spread by your ball too, the way it was going', r.theirs[0] && r.theirs[1], r.theirs);
  check('a second ball in the way does not split it again', r.two[0] === 14 && r.two[1], r.two);
  check('a star breaks a hurt one, and only dents a healthy one', r.broke[0] === 0 && r.broke[1] === 1 && r.kept[0] === 1 && r.kept[1], [r.broke, r.kept]);
  check('it stands for its 14 seconds', r.lived === 1 && r.gone === 0, [r.lived, r.gone]);
  check('its rays turn off a mirror', r.off > 0, r.off);
  const sh = await E(() => {   // an Elytra Shield, and a Duplicator
    let G = again(); const R = LF.CARDS.elytra.r, shield = (s, x, y) => { free(); LF.ely(s, x, LF.H * y); free(); const o = G.elys[G.elys.length - 1]; LF.step(LF.CARDS.elytra.arm + 0.2); return o; };
    const m = ball('p', 110, 0.72), s = shield('p', 110, 0.72), had = [m.hp, s.hp]; star(1); const mine = { kept: m.hp === had[0], took: s.hp < had[1] };
    G = again(); ball('p', 200, 0.6); const e = shield('b', 200, 0.42), h = e.hp, c = gun('p', 200, 0.86), T = fire(c), mid = T.fan.rays.filter(q => q.hit && q.hit.kind === 'elytra').length; LF.step(1); const theirs = { mid, of: T.fan.rays.length, took: e.hp < h || e.st === 'gone' };
    G = again(); ball('p', 200, 0.6); shield('p', 200, 0.42); const own = fire(gun('p', 200, 0.86)).fan.rays.filter(q => q.hit && q.hit.kind === 'elytra').length;
    G = again(); ball('p', 200, 0.6); free(); LF.dup('b', 200, LF.H * 0.42); free(); LF.step(1); const F = fire(gun('p', 200, 0.86)).fan; return { mine, theirs, own, dup: F.rays.filter(q => q.hit).length };
  });
  check('a shield of its own side takes a star meant for the ball', sh.mine.kept && sh.mine.took, sh.mine);
  check('the other side\'s shield stops the rays that meet it, and is hurt by them; your own lets them by, and so does a Duplicator', sh.theirs.mid > 0 && sh.theirs.mid < sh.theirs.of && sh.theirs.took && sh.own === 0 && sh.dup === 0, sh);
}

// ---------- 4. drawn, and by a bot ----------
if (want(4)) {
  const r = await E(() => {
    const G = again(), H = LF.H, q = [], P = [[195, H * 0.66], [250, H * 0.76], [140, H * 0.76], [195, H * 0.66]]; for (let i = 0; i < 3; i++) for (let k = 0; k < 20; k++) q.push({ x: P[i][0] + (P[i + 1][0] - P[i][0]) * k / 20, y: P[i][1] + (P[i + 1][1] - P[i][1]) * k / 20 }); q.push({ x: 195, y: H * 0.66 });
    free(); LF.release(q); const drawn = G.discos.filter(m => m.own === 'p').length; let ok = 0; for (let i = 0; i < 60; i++) { const s = LF.botTri(52), g = LF.readMark('b', s[0].pts.map(p => ({ x: p.x + 200, y: p.y + H * 0.3 }))); if (g.card === 'disco') ok++; }
    return { drawn, ok };
  });
  check('a triangle brings one up', r.drawn === 1, r); check('the bot\'s triangles read as triangles', r.ok >= 56, r.ok);
  const b = await E(() => { let set = 0, fans = 0, tries = 0; for (let g = 0; g < 14; g++) { const G = again(20 + g); G.bot.deck = Object.fromEntries(Object.keys(G.bot.deck || {}).map(k => [k, false])); Object.assign(G.bot.deck, { laser: true, disco: true, battery: true, spear: true, wall: true }); LF.bot(true); gun('b', 200, 0.12); tries++;
      for (let i = 0; i < 500; i++) { LF.step(1 / 60); if (G.lasers.some(c => c.own === 'b' && c.trace && c.trace.fan)) { fans++; break; } } if (logs('disco').some(e => e.own === 'b')) set++; LF.bot(false); } return { tries, set, fans }; });
  check('a bot puts one in front of its charging cannon, and fires through it', b.set >= 3 && b.fans >= 2, b);
}

// ---------- 5. in 3D ----------
if (want(5)) {
  await page.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 60000 }); await page.waitForFunction(() => LFArena3D.has('disco') && LFArena3D.info().warmed, null, { timeout: 60000 });
  const fr = n => page.evaluate(n => new Promise(r => { const f = () => n-- > 0 ? requestAnimationFrame(f) : r(); f(); }), n);
  await E(() => { LF.showScr('arena'); again(); const m = ball('p', 200, 0.6), c = gun('p', 200, 0.86); window.dim = LF.discoLook(m).lit; fire(c); }); await fr(4);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'disco-3d.png') });
  const v = await E(() => { const m = LF.G.discos[0]; for (let i = 0; i < 20; i++) { LF.step(1 / 60); LF.discoLook(m); } return [dim, LF.discoLook(m).lit, LF.discoLook(m).up]; });
  check('in 3D it lights up with a beam in it', v[0] === 0 && v[1] > 0.5 && v[2] === 1, v);
}

// ---------- 6. a live duel: the guest's phone sees the host's ball and the fan out of it, and draws its own ----------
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
    await at(host, () => { LF.bot(false); for (const s of ['p', 'b']) LF.G[s].slots = LF.G[s].slots.map(() => null); LF.cast('p', 'disco', 200, LF.H * 0.6); });
    check('the host\'s ball stands on the guest\'s phone, on their side', await until(guest, () => LF.G.discos.some(m => m.own === 'b' && m.y < LF.H / 2)));
    await at(host, () => { const f = LF.G.p, fr = () => { f.slots = f.slots.map(() => null); }; fr(); LF.battery('p', 170, LF.H * 0.86); fr(); LF.laser('p', 200, LF.H * 0.86); fr(); }); await sleep(900); await at(host, () => LF.aim('p', 0, -1));
    check('...and its fan of light comes out of it there too', await until(guest, () => LF.G.lasers.concat(LF.G.beams).some(c => (c.trace && c.trace.fan || c.fan) && (c.trace ? c.trace.fan : c.fan).rays.length === 14)));
    await at(guest, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); }); await at(host, () => { LF.G.b.slots = LF.G.b.slots.map(() => null); });
    await at(guest, () => { const H = LF.H, q = [], P = [[100, H * 0.66], [150, H * 0.76], [50, H * 0.76], [100, H * 0.66]]; for (let i = 0; i < 3; i++) for (let k = 0; k < 20; k++) q.push({ x: P[i][0] + (P[i + 1][0] - P[i][0]) * k / 20, y: P[i][1] + (P[i + 1][1] - P[i][1]) * k / 20 }); q.push({ x: 100, y: H * 0.66 }); LF.release(q); });
    check('the guest\'s own triangle brings one up on both phones', await until(guest, () => LF.G.discos.some(m => m.own === 'p')) && await until(host, () => LF.G.discos.some(m => m.own === 'b')));
    await at(host, () => { LF.G.discos.find(m => m.own === 'p').hp = 1; LF.G.b.slots = LF.G.b.slots.map(() => null); LF.shoot('b', 200, LF.H * 0.45); });
    check('one that breaks is gone from both', await until(host, () => !LF.G.discos.some(m => m.own === 'p')) && await until(guest, () => !LF.G.discos.some(m => m.own === 'b')));
  }
  check('no page errors on either phone', !host.errors.length && !guest.errors.length, [host.errors, guest.errors]);
}

check('no page errors', errors.length === 0, errors);
console.log(`\n${pass} passed, ${fail} failed`);
await browser.close();
process.exit(fail ? 1 : 0);
