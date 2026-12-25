// Headless checks for the Sentient Slime (the owner, 2026-12-21: less damage than a star and a little less health, and every construct it breaks, even a wall at 1%, makes it twice as strong).
// Its S, its numbers beside the star's, what it eats and what stops it, its settings, the hand and the clash, a duel's guest, how it looks. Chrome headless shell, no windows.
// Usage: node tests/slime.test.mjs [path/to/index.html] [screenshotDir]   (ONLY=1,3 runs just those sections)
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
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog', 'well', 'puffs', 'fungus', 'tree', 'slime'];
const all = v => Object.fromEntries(KS.map(k => [k, v]));
const OB = { v: 9, clr: 1, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: { Na: 20, Cl: 20, Si: 6, O: 12, H: 20, F: 4, C: 20, Ag: 4, Li: 4 }, copies: all(0), lvl: all(1), own: all(1), bp: all(1) };

const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
await context.addInitScript(levelOne);
await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
const page = await context.newPage(), errors = [];
page.on('pageerror', e => errors.push(e.message));
await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob: s, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000, claimed: { lab1: 1 } } })); } }, OB);
await page.goto(pathToFileURL(FILE).href + (want(6) ? '?a3' : ''));   // (in 3D for how it looks)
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
  window.roll = (s, x, lv = 3, y = s === 'p' ? 0.72 : 0.28, el = 'slime') => { const G = LF.G; free(); G[s].lv[el] = lv; LF.cast(s, el, x, LF.H * y); free(); const d = G.shots[G.shots.length - 1]; LF.step(0.8); LF.launch(s, 0, s === 'p' ? -1 : 1); return d; };
  window.feed = (d, n) => { for (let i = 0; i < (n || 0); i++) { d.ate = (d.ate || 0) + 1; d.dmg *= 2; d.base *= 2; d.max *= 2; d.hp = d.max; } };
  window.logs = t => LF.G.log.filter(e => e.type === t);
  window.foeWall = (x, y, hp, lv = 1) => { const w = put('b', 'wall', x, LF.H * y, lv); LF.step(2.4); if (hp != null) w.hp = hp; return w; };
});

// ---------- 1. its numbers, beside a star's ----------
if (want(1)) {
  const r = await E(() => { const K = LF.CARDS; return { name: K.slime.name, dmg: K.slime.lv.slice(0, 4), hp: K.slime.hp.slice(0, 4), sd: K.spear.lv.slice(0, 4), sh: K.spear.hp.slice(0, 4), rarity: LFBalance.of('slime').rarity }; });
  check('it does less damage than a star of its level', r.dmg.every((v, i) => v < r.sd[i]), r);
  check('...and has a little less health', r.hp.every((v, i) => v < r.sh[i] && v > r.sh[i] * 0.7), r);
}

// ---------- 2. eating ----------
if (want(2)) {
  const r = await E(() => {
    const o = {};
    { const G = again(), w = foeWall(200, 0.45, 1), d = roll('p', 200), d0 = d.dmg, h0 = d.max; run(d, G); const e = logs('slurp'); o.one = { d0, h0, n: e.length, dmg: e[0] && e[0].dmg, max: e[0] && e[0].max, up: up(w), ate: d.ate, foe: 5000 - G.b.hp }; }
    { const G = again(); for (const y of [0.5, 0.4, 0.3]) foeWall(200, y, 1); const d = roll('p', 200), d0 = d.dmg; run(d, G); o.three = { d0, got: logs('slurp').map(e => e.dmg), foe: 5000 - G.b.hp }; }
    { const G = again(), w = foeWall(200, 0.45), d = roll('p', 200); run(d, G); o.full = { up: up(w), hp: w.hp, n: logs('slurp').length, foe: 5000 - G.b.hp, splat: d.dead || !G.shots.includes(d) }; }
    { const G = again(), w = foeWall(200, 0.35), c = foeWall(200, 0.5, 1), d = roll('p', 200); run(d, G); o.grown = { up: up(w), left: w.hp, n: logs('slurp').length }; }
    { const G = again(), d = roll('p', 200); run(d, G); o.bare = { dmg: d.dmg, foe: 5000 - G.b.hp }; }
    { const G = again(), w = put('p', 'wall', 200, LF.H * 0.6); LF.step(2.4); w.hp = 1; const d = roll('p', 200, 3, 0.75); run(d, G); o.mine = { n: logs('slurp').length }; }
    return o;
  });
  check('a wall with 1 health left: broken, eaten, and it is twice as strong', r.one.n === 1 && !r.one.up && r.one.dmg === r.one.d0 * 2 && r.one.max === Math.round(r.one.h0 * 2), r.one);
  check('...and it rolls on and hits the other end that hard', r.one.foe >= r.one.d0 * 2, r.one);
  check('three of them: 2, 4, 8 times', r.three.got.join() === [2, 4, 8].map(k => k * r.three.d0).join() && r.three.foe >= r.three.d0 * 8, r.three);
  check('a whole wall stops it: hurt, but standing, and nothing eaten', r.full.up && r.full.n === 0 && r.full.foe === 0 && r.full.hp < 100, r.full);
  check('one that has eaten hits the next wall twice as hard', r.grown.n >= 1 && (!r.grown.up || r.grown.left < 30), r.grown);
  check('it reaches the other end like a star', r.bare.foe >= r.bare.dmg, r.bare);
  check('what is yours it doesn\'t eat', r.mine.n === 0, r.mine);
  const k = await E(() => { const o = {}; for (const k of ['mirror', 'battery', 'crawler', 'bear', 'frog', 'well', 'puffs', 'fungus', 'laser']) { const G = again(), q = put('b', k, 200, LF.H * 0.35); if (!q) { o[k] = 'none'; continue; } LF.step(0.7); q.hp = Math.min(q.hp, 5); if (q.st === 'walk') q.st = 'idle'; const d = roll('p', q.x ?? 200, 3, 0.7); run(d, G); o[k] = logs('slurp').length; } return o; });
  check('it eats every other construct of theirs too', Object.values(k).every(v => v >= 1), k);
}

// ---------- 3. its settings ----------
if (want(3)) {
  const r = await E(() => {
    const o = {}, go = (more, ys = [0.5, 0.4, 0.3]) => { use({ 'ball.dmg': 40, ...more }); const G = again(); for (const y of ys) foeWall(200, y, 5); const d = roll('p', 200), d0 = d.dmg, h0 = d.max; run(d, G); const e = logs('slurp'); return { x: e.map(q => +(q.dmg / d0).toFixed(2)), hp: e.map(q => q.hp), h0, big: e.length }; };
    o.def = go({}); o.grow = go({ 'slime.grow': 1.5 }); o.one = go({ 'slime.meals': 1 }); o.noheal = go({ 'slime.heal': false }); use({ 'ball.dmg': 40 });
    return o;
  });
  check('Stronger with each meal: 1.5 times', Math.abs(r.grow.x[0] - 1.5) < 0.03, r.grow);
  check('Grows for this many meals: 1, then never more', r.one.x.length === 1 && r.one.x[0] === 2, r.one);
  check('A meal fills its health: on, it is full after each; off, it isn\'t', r.def.hp[0] === Math.round(r.def.h0 * 2) && r.noheal.hp[0] < r.def.hp[0], r);
}

// ---------- 4. thrown things ----------
if (want(4)) {
  const r = await E(() => {
    const o = {}, H = LF.H;
    const meet = (a, b) => { const G = again(), p = roll('p', 200, 3, 0.8, a[0]), q = roll('b', 200, 3, 0.2, b[0]); feed(p, a[1]); feed(q, b[1]); let n = 0; while (G.shots.includes(p) && G.shots.includes(q) && n++ < 500) LF.step(1 / 60); return { p: G.shots.includes(p), q: G.shots.includes(q), ate: [p.ate || 0, q.ate || 0] }; };
    o.star = meet(['slime'], ['spear']); o.fed = meet(['slime', 2], ['spear']);
    { const G = again(), h = put('b', 'hand', 200, H * 0.4); LF.step(1.8); const d = roll('p', 200, 3, 0.75); feed(d, 1); const was = d.dmg; let n = 0; while (d.own === 'p' && G.shots.includes(d) && n++ < 600) LF.step(1 / 60); o.hand = { own: d.own, ate: d.ate, dmg: d.dmg, was }; }
    { const G = again(), n0 = (G.puds || []).length, b = put('p', 'bear', 200, H * 0.5); LF.step(1); const d = roll('p', 200, 3, 0.75); run(d, G); o.salt = G.log.filter(e => /ion/i.test(e.type)).length; }
    return o;
  });
  check('a star beats a slime that has eaten nothing', !r.star.p, r.star);
  check('...one that has eaten twice beats it, eats it and rolls on', r.fed.p && !r.fed.q && r.fed.ate[0] === 3, r.fed);
  check('a rubber hand throws it back as big as it was', r.hand.own === 'b' && r.hand.ate === 1 && r.hand.dmg >= r.hand.was, r.hand);
  check('there is no salt in it: water it rolls through isn\'t ionized', r.salt === 0, r.salt);
}

// ---------- 5. drawn with a finger, thrown with a finger; the bot; its card ----------
if (want(5)) {
  await E(() => { again(); LF.showScr('arena'); LF.manual(false); free(); });
  const at = await E(() => { const c = document.querySelector('#scr-arena canvas, canvas').getBoundingClientRect(); return { h: LF.H, w: innerWidth, H: innerHeight }; });
  const cdp = await context.newCDPSession(page), touch = async (pts, ms = 12) => { for (const [i, q] of pts.entries()) { await cdp.send('Input.dispatchTouchEvent', { type: i ? 'touchMove' : 'touchStart', touchPoints: [{ x: q[0], y: q[1] }] }); await page.waitForTimeout(ms); } await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); };
  const G0 = [[27, -33], [17, -44], [0, -48], [-18, -44], [-27, -31], [-24, -16], [-10, -5], [10, 5], [24, 16], [27, 31], [18, 44], [0, 48], [-18, 44], [-27, 33]];
  const S = G0.flatMap((q, i) => i ? [[(q[0] + G0[i - 1][0]) / 2, (q[1] + G0[i - 1][1]) / 2], q] : [q]).map(q => [at.w / 2 + q[0], at.H * 0.68 + q[1]]);
  await touch(S); await page.waitForTimeout(700);
  const d = await E(() => LF.G.shots.map(q => ({ el: q.el, own: q.own, st: !!q.staged, x: q.x, y: q.y })));
  check('an S by a real finger brings one up, waiting', d.length === 1 && d[0].el === 'slime' && d[0].st, d);
  await touch(Array.from({ length: 8 }, (_, i) => [at.w / 2, at.H * 0.68 - i * 14])); await page.waitForTimeout(250);
  const g = await E(() => LF.G.shots.map(q => ({ el: q.el, st: !!q.staged, vy: q.vy }))); check('...and a hold, slide and let go sends it', g.length === 1 && !g[0].st && g[0].vy < 0, g);
  const b = await E(() => { let n = 0, ate = 0; for (let i = 0; i < 12; i++) { const G = again(); LF.bot(true); foeWall; const w = put('p', 'wall', 200, LF.H * 0.7); LF.step(2.5); w.hp = 8; G.b.deck && 0; if (G.bot.deck) { for (const k in G.bot.deck) G.bot.deck[k] = false; G.bot.deck.slime = G.bot.deck.wall = true; G.bot.deck.spear = false; } G.b.lv.slime = 3; LF.step(9); n += logs('botcast').filter(e => e.kind === 'slime').length; ate += logs('slurp').length; } LF.bot(false); return { n, ate }; });
  check('a bot that has one sends it at a wall of yours that is nearly gone, and it eats it', b.n >= 3 && b.ate >= 1, b);
}

// ---------- 6. how it looks ----------
if (want(6)) {
  await page.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 60000 }); await page.waitForFunction(() => LFArena3D.has('slime') && LFArena3D.info().warmed, null, { timeout: 60000 });
  const fr = n => page.evaluate(n => new Promise(r => { const f = () => n-- > 0 ? requestAnimationFrame(f) : r(); f(); }), n);
  await E(() => { LF.showScr('arena'); again(); LF.step(1.6); const ds = [[60, 0], [150, 1], [240, 3], [340, 6]].map(([x, n]) => { const d = roll('p', x, 3, 0.72); d.ate = n; return d; }); LF.step(0.7); }); await fr(4);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'slime-sizes.png') });
  const v = await E(() => LF.G.shots.map(d => { const L = LF.shotLook ? LF.shotLook(d) : null; return L && [L.m, +L.s.toFixed(1), d.ate]; }));
  check('in 3D it is the slime\'s own model, bigger for each it has eaten, up to its limit', v.length === 4 && v.every(q => q && q[0] === 'slime') && v[0][1] < v[1][1] && v[1][1] < v[2][1] && v[3][1] <= v[0][1] * 2.41, v);
  await E(() => { again(); LF.step(1.6); foeWall(200, 0.45, 1); const d = roll('p', 200, 3, 0.6); let n = 0; while (!d.ate && n++ < 300) LF.step(1 / 60); LF.step(0.12); }); await fr(4);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'slime-eats.png') });
  const c = await E(() => { const i = document.createElement('div'); return { pic: LF.ART ? LF.ART.slime.length : null, snd: 1 }; });
  if (c.pic != null) check('it has its card', c.pic > 5000, c);
}

// ---------- 7. a live duel: the guest's phone sees the host's slime, how much it has eaten, and its own ----------
if (want(7)) {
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
    await at(host, () => { LF.bot(false); for (const s of ['p', 'b']) LF.G[s].slots = LF.G[s].slots.map(() => null); LF.cast('p', 'slime', 200, LF.H * 0.7); });
    check('the host\'s slime waits on the guest\'s phone, as a slime', await until(guest, () => LF.G.shots.some(d => d.el === 'slime' && d.own === 'b' && d.staged)));
    await at(host, () => { LF.cast('b', 'wall', 200, LF.H * 0.42); if (!LF.G.b.walls.length) LF.castWall('b', 'wall', 200, LF.H * 0.42); }); await sleep(2600);
    await at(host, () => { for (const w of LF.G.b.walls) w.hp = 3; LF.launch('p', 0, -1); });
    check('...rolls there, and has eaten there what it ate', await until(guest, () => LF.G.shots.some(d => d.el === 'slime' && d.own === 'b' && d.ate === 1)));
    check('...bigger for it', await until(guest, () => { const d = LF.G.shots.find(d => d.el === 'slime'); return d && LF.shotLook(d).s > 12; }));
    await sleep(2500);
    await at(guest, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); }); await at(host, () => { LF.G.b.slots = LF.G.b.slots.map(() => null); });
    await at(guest, () => { const S = [[27, -33], [17, -44], [0, -48], [-18, -44], [-27, -31], [-24, -16], [-10, -5], [10, 5], [24, 16], [27, 31], [18, 44], [0, 48], [-18, 44], [-27, 33]]; LF.release(S.flatMap((q, i) => i ? [[(q[0] + S[i - 1][0]) / 2, (q[1] + S[i - 1][1]) / 2], q] : [q]).map(q => ({ x: 120 + q[0], y: LF.H * 0.7 + q[1] }))); });
    check('the guest\'s S brings one up on both phones', await at(guest, () => LF.G.shots.some(d => d.el === 'slime' && d.own === 'p')) && await until(host, () => LF.G.shots.some(d => d.el === 'slime' && d.own === 'b' && d.staged)));
  }
  check('no page errors on either phone', !host.errors.length && !guest.errors.length, [host.errors, guest.errors]);
}

check('no page errors', errors.length === 0, errors);
console.log(`\n${pass} passed, ${fail} failed`);
await browser.close();
process.exit(fail ? 1 : 0);
