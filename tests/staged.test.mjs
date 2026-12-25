// Headless checks for moves that wait where they were drawn: the Acid Crawler waits after its X until a flick sends it (any way within 60° of
// straight at them, coming off the arena's sides; a flick back is refused), and anything still waiting meets what reaches it just as it would once
// thrown or sent: their crawler and your waiting star hurt each other (the star does half its damage, standing still), a waiting bomb goes off, their water
// bear takes your waiting star out, a thrown star does a waiting crawler its full damage, a puddle does one no harm. A thrown star or bomb that meets the other
// side's waiting one hits it with all its damage and takes half of the waiting one's back; two thrown ones that meet in the air each take the
// other's full damage. The bot sends its crawlers with a flick,
// and a live duel carries all of it to the other phone. Chrome headless shell, no windows.
// Usage: node tests/staged.test.mjs [path/to/index.html] [screenshotDir]   (ONLY=2,3 runs just those sections; PLAYWRIGHT_CORE=… points at playwright-core)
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
  if (ob !== undefined) await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); if (s) localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob: s, sv: 2, pro: s.step === 'done' ? { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000, claimed: { lab1: 1 } } : undefined })); else localStorage.removeItem('badchem-alpha2'); } }, ob);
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
const tp = (x, y) => [{ x, y, id: 1, radiusX: 4, radiusY: 4, force: 1 }];
async function stroke(t, pts, ms = 300) {   // a finger along screen points
  await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: tp(pts[0].x, pts[0].y) });
  for (let i = 1; i < pts.length; i++) { await sleep(ms / pts.length); await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: tp(pts[i].x, pts[i].y) }); }
  await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
}
const shot = async (t, name) => { if (SHOTS) await t.page.screenshot({ path: path.join(SHOTS, name + '.png') }); };
const arena = async ob => {
  const t = await open(ob);
  await tap(t, '.nv[data-go="social"]'); await sleep(400); await tap(t, '#socS [data-act="practice"]'); await sleep(250);   // past training, practice battles start from the Social tab
  await E(t.page, () => { LF.manual(true); LF.bot(false); });
  return t;
};
const fresh = (t, s = 3) => E(t.page, s => { LF.reset(s); LF.G.bot.sk = null; LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; }, s);

const setup = t => E(t.page, () => {   // strokes in arena units
  const seg = (cs, n = 8) => { const o = [cs[0]]; for (let i = 1; i < cs.length; i++) for (let k = 1; k <= n; k++) o.push({ x: cs[i - 1].x + (cs[i].x - cs[i - 1].x) * k / n, y: cs[i - 1].y + (cs[i].y - cs[i - 1].y) * k / n }); return o; };
  window.TT = {
    x1: (x, y, s = 50) => seg([{ x: x - s / 2, y: y - s / 2 }, { x: x + s / 2, y: y + s / 2 }], 10), x2: (x, y, s = 50) => seg([{ x: x + s / 2, y: y - s / 2 }, { x: x - s / 2, y: y + s / 2 }], 10),
    flick: (o, dx, dy) => seg([{ x: o.x, y: o.y - 8 }, { x: o.x + dx, y: o.y - 8 + dy }]),
    until: (f, sec) => { for (let t = 0; t < sec && !f(); t += 1 / 30) LF.step(1 / 30, 30); return !!f(); },
    deg: c => Math.round(Math.atan2(c.ux, -c.uy) * 180 / Math.PI)
  };
});

// ---------- 1. your crawler waits where its X was drawn, and goes where you flick it ----------
if (want(1)) {
  const t = await arena(OWNED()); await fresh(t); await setup(t);
  const a = await E(t.page, () => {
    const H = LF.H; LF.release(TT.x1(200, H * 0.8)); LF.release(TT.x2(200, H * 0.8));
    const c = LF.G.crawlers[0]; if (!c) return { made: false };
    const y0 = c.y; LF.step(2, 30);
    return { made: true, st: c.st, still: Math.abs(c.y - y0) < 0.01, staged: c.staged };
  });
  check('an X makes a crawler that waits where it was drawn: two seconds on, it hasn\'t moved', a.made && a.st === 'idle' && a.still && a.staged, a);
  const p = await E(t.page, () => { const c = LF.G.crawlers[0], r = LF.toScreen(c.x, c.y - 8), z = LF.toScreen(c.x + 40, c.y - 8 - 70); return { a: r, z }; });
  await stroke(t, Array.from({ length: 8 }, (_, i) => ({ x: p.a.x + (p.z.x - p.a.x) * i / 7, y: p.a.y + (p.z.y - p.a.y) * i / 7 })), 200);   // a real swipe from it, up and to the right
  await sleep(100);
  const b = await E(t.page, () => {
    const c = LF.G.crawlers[0], x0 = c.x, y0 = c.y; LF.step(1, 30);
    return { st: c.st, deg: TT.deg(c), dx: +(c.x - x0).toFixed(1), dy: +(c.y - y0).toFixed(1), log: LF.G.log.filter(e => e.type === 'go').length };
  });
  check('a swipe that starts on it sends it walking the way it went (about 30° right of straight)', b.st === 'crawl' && b.log === 1 && Math.abs(b.deg - 30) <= 3 && b.dx > 0 && b.dy < 0, b);

  const c = await E(t.page, () => {
    const H = LF.H; LF.reset(4); const G = LF.G; LF.manual(true); LF.bot(false); G.wait = 0; G.phase = 'play';
    LF.crawl('p', 300, H * 0.85, null); const k = LF.G.crawlers[0];
    LF.flickStar(TT.flick(k, 90, -20));   // nearly sideways: as far off straight as it may go
    const wide = TT.deg(k);
    LF.G.p.slots = LF.G.p.slots.map(() => null); LF.crawl('p', 120, H * 0.85, null); const k2 = LF.G.crawlers[1];
    LF.flickStar(TT.flick(k2, 10, 80));   // back toward your own end
    const back = { st: k2.st, said: LF.G.texts.some(x => x.s === 'Send it at them') };
    const xs = []; for (let i = 0; i < 120; i++) { LF.step(1 / 30, 30); xs.push(k.ux); }
    return { wide, back, bounced: xs.some(u => u < 0) && k.x <= LF.C.W - LF.CARDS.crawler.size + 0.01 };
  });
  check('a flick far to the side sends it at 60° off straight, no further', c.wide === 60, c);
  check('a flick back toward your own end is refused, and it keeps waiting', c.back.st === 'idle' && c.back.said, c.back);
  check('the arena\'s side turns it back', c.bounced, c);

  const d = await E(t.page, () => {
    const H = LF.H; LF.reset(5); const G = LF.G; LF.manual(true); LF.bot(false); G.wait = 0; G.phase = 'play';
    LF.cast('b', 'wall', 300, H * 0.3); LF.cast('b', 'wall', 100, H * 0.3); G.b.walls.forEach(w => w.age = 9);
    LF.crawl('p', 150, H * 0.85, null); const k = G.crawlers[0];
    const route = LF.crawlRoute(k, ...Object.values(LF.crawlAim('p', 150, -(H * 0.55)))), end = route[route.length - 1];
    LF.sendCrawl('p', 150, -(H * 0.55));
    TT.until(() => k.st !== 'crawl', 12);
    const w = G.b.walls.find(o => o.id === k.wid);
    return { st: k.st, wall: w ? (w.x1 + w.x2) / 2 : null, routeEnd: end.wall ? Math.round(end.x) : null };
  });
  check('aimed across at their right-hand wall, it walks there and climbs it (the line drawn while you aim ends at that wall)', d.st === 'climb' && d.wall === 300 && d.routeEnd > 250 && d.routeEnd < 350, d);
  await shot(t, 'staged-crawler');
  check('no errors (crawler)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 2. what is waiting still meets what reaches it ----------
if (want(2)) {
  const t = await arena(OWNED()); await setup(t);
  const r = await E(t.page, () => {
    const H = LF.H, o = {}, go = s => { LF.reset(s); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; return LF.G; };
    let G = go(11);                // their crawler walks into your waiting star
    LF.cast('p', 'spear', 200, H * 0.75); const st = LF.stars('p')[0];
    LF.crawl('b', 200, H * 0.4); const c = G.crawlers[0];
    TT.until(() => !LF.stars('p').length, 12);
    o.walkIn = { st: c.st, left: c.hp, max: c.max, star: LF.stars('p').length, by: (G.log.find(e => e.type === 'crawlhit') || {}).shot === st.id };
    G = go(18);                    // ...and one already weak: it dies, and the star waits on with what it has left
    LF.cast('p', 'spear', 200, H * 0.75); const st2 = LF.stars('p')[0]; LF.crawl('b', 200, H * 0.4); const c1 = G.crawlers[0]; c1.hp = 20;
    TT.until(() => c1.st === 'gone', 12); LF.step(1, 30);
    o.weak = { gone: c1.st === 'gone', star: LF.stars('p').length, starHp: st2.hp, hp: G.p.hp };
    G = go(12);                    // a star set down right on their walking crawler: no throw needed
    LF.crawl('b', 150, H * 0.62); const c2 = G.crawlers[0]; LF.step(0.2, 30);
    LF.cast('p', 'spear', 150, c2.y + 13 + 2); LF.step(1 / 30, 30);
    o.setOn = { st: c2.st, left: c2.hp, star: LF.stars('p').length };
    G = go(13);                    // their crawler into your waiting bomb: it goes off
    LF.cast('p', 'ball', 220, H * 0.75); LF.crawl('b', 220, H * 0.45); const c3 = G.crawlers[0];
    TT.until(() => !G.shots.length, 12);
    o.bomb = { st: c3.st, lost: c3.max - c3.hp, balls: G.shots.length, boom: G.log.some(e => e.type === 'boom' && e.on === 'crawler') };
    G = go(14);                    // their water bear walks into your waiting star: it takes half the star's damage and walks on ionized, the star is spent
    LF.cast('p', 'spear', 200, H * 0.75); LF.bear('b', 200, H * 0.35); LF.send('b', 0, 1); const b = G.bears[0];
    TT.until(() => !G.shots.length, 12);
    o.bear = { st: b.st, lost: b.max - b.hp, ion: b.ion, stars: G.shots.length };
    G = go(15);                    // their thrown star and your waiting crawler, the same level: each takes the other out. A level 2 crawler stands it, hurt
    LF.crawl('p', 200, H * 0.8, null); const c4 = G.crawlers[0]; LF.shoot('b', 200, H * 0.3);
    TT.until(() => !G.shots.length, 8); o.cut = { gone: c4.st === 'gone' || !G.crawlers.includes(c4), hp: G.p.hp };
    G = go(19); G.p.lv.crawler = 2; LF.crawl('p', 200, H * 0.8, null); const c6 = G.crawlers[0]; LF.shoot('b', 200, H * 0.3);
    TT.until(() => !G.shots.length, 8); o.up = { st: c6.st, left: c6.hp, max: c6.max, hp: G.p.hp };
    G = go(16);                    // your waiting crawler set down in their puddle: no harm done
    G.puds.push({ x: 120, y: H * 0.8, own: 'b', t: 0, r: 16, seed: 1 });
    LF.crawl('p', 120, H * 0.8, null); const c5 = G.crawlers[0]; LF.step(1 / 30, 30);
    o.pud = { gone: c5.st === 'gone' || !G.crawlers.includes(c5), n: G.log.some(e => e.type === 'neutralize' && e.what === 'crawler') };
    G = go(17);                    // their walking crawler and your own waiting star: yours, so it walks by
    LF.crawl('p', 200, H * 0.85, null); LF.cast('p', 'spear', 200, H * 0.75); LF.step(2, 30);
    o.own = { crawlers: G.crawlers.length, stars: LF.stars('p').length };
    return o;
  });
  check('their crawler walking into your waiting star takes half its damage and walks on; the star is gone', r.walkIn.st === 'crawl' && r.walkIn.left === r.walkIn.max - 25 && r.walkIn.star === 0 && r.walkIn.by, r.walkIn);
  check('...a weak one dies on it; the star waits on, worn by the health it had, and you take no bite', r.weak.gone && r.weak.star === 1 && r.weak.starHp === 30 && r.weak.hp === 250, r.weak);
  check('a star set down on their crawler hurts it at once, without being thrown', r.setOn.st === 'crawl' && r.setOn.left === 25 && r.setOn.star === 0, r.setOn);
  check('their crawler walking into your waiting bomb sets it off, takes half its damage, and walks on', r.bomb.st === 'crawl' && r.bomb.lost === 10 && r.bomb.balls === 0 && r.bomb.boom, r.bomb);
  check('their water bear walking into your waiting star takes half its damage, spends it and walks on ionized', r.bear.st === 'walk' && r.bear.lost === 25 && r.bear.ion === true && r.bear.stars === 0, r.bear);
  check('a waiting crawler and their thrown star, the same level, take each other out', r.cut.gone && r.cut.hp === 250, r.cut);
  check('...a crawler a level up stands it, hurt, and the star shatters', r.up.st === 'idle' && r.up.left === r.up.max - 50 && r.up.left > 0 && r.up.hp === 250, r.up);
  check('a waiting crawler set down in their puddle just waits there', !r.pud.gone && !r.pud.n, r.pud);
  check('your own waiting crawler and star leave each other be', r.own.crawlers === 1 && r.own.stars === 1, r.own);
  check('no errors (staged)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 3. the bot draws its X, then flicks its crawler at your wall ----------
if (want(3)) {
  const t = await arena(OWNED()); await setup(t);
  const r = await E(t.page, () => {
    const H = LF.H; LF.reset(21); const G = LF.G; LF.manual(true); G.wait = 0; G.phase = 'play';
    G.bot.sk = Object.assign({}, LF.prog.SK0, { crawl: 1, guard: 0, hand: 0, ball: 0, laser: 0, hunt: 0, curve: 0, block: 0 }); G.bot.deck.crawler = true; G.bot.next = 0;
    LF.cast('p', 'wall', 90, H * 0.7); G.p.walls.forEach(w => w.age = 9); LF.bot(true);
    const waited = TT.until(() => G.crawlers.some(c => c.own === 'b'), 10), c = G.crawlers.find(o => o.own === 'b');
    const idle = c && c.st === 'idle';
    TT.until(() => c && c.st !== 'idle', 3); const sent = c && c.st === 'crawl';
    TT.until(() => c && (c.st === 'climb' || c.st === 'feed' || c.st === 'gone'), 14);
    return { waited, idle, sent, st: c && c.st, wall: c && c.wid === G.p.walls[0]?.id };
  });
  check('the bot\'s X makes a waiting crawler too, which its next stroke flicks at your wall', r.waited && r.idle && r.sent, r);
  check('...and it reaches that wall', (r.st === 'climb' || r.st === 'feed') && r.wall, r);
  check('no errors (bot)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 4. a live duel: a waiting crawler, sent at an angle, on both phones ----------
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
    await E(guest.page, () => LF.crawl('p', 120, LF.H * 0.85, null));   // the guest's X
    await host.page.waitForFunction(() => LF.G.crawlers.some(c => c.own === 'b'), null, { timeout: 4000 }).catch(() => {});
    await sleep(400);
    const h1 = await E(host.page, () => { const c = LF.G.crawlers.find(o => o.own === 'b'); return c && { st: c.st, y: Math.round(c.y) }; });
    const g1 = await E(guest.page, () => { const c = LF.G.crawlers.find(o => o.own === 'p'); return c && { st: c.st, staged: c.staged }; });
    check('the guest\'s crawler waits on both phones', h1 && h1.st === 'idle' && g1 && g1.st === 'idle' && g1.staged, { h1, g1 });
    await E(guest.page, () => LF.sendCrawl('p', 0.5, -0.866));   // the guest flicks it 30° to the right
    await sleep(700);
    const h2 = await E(host.page, () => { const c = LF.G.crawlers.find(o => o.own === 'b'); return c && { st: c.st, ux: +c.ux.toFixed(2), uy: +c.uy.toFixed(2) }; });
    const g2 = await E(guest.page, () => { const c = LF.G.crawlers.find(o => o.own === 'p'); return c && { st: c.st, ux: +c.ux.toFixed(2), uy: +c.uy.toFixed(2) }; });
    check('the host sends it the same way (its up is the host\'s down), and the guest sees it walking that way', h2 && h2.st === 'crawl' && h2.ux === 0.5 && h2.uy === 0.87 && g2 && g2.st === 'crawl' && g2.ux === 0.5 && g2.uy === -0.87, { h2, g2 });
    await E(host.page, () => LF.crawl('p', 300, LF.H * 0.85, [-0.5, -0.866]));   // the host's, 30° to the left
    await sleep(700);
    const g3 = await E(guest.page, () => { const c = LF.G.crawlers.find(o => o.own === 'b'); return c && { st: c.st, ux: +c.ux.toFixed(2), uy: +c.uy.toFixed(2) }; });
    check('...and the host\'s crawler shows on the guest\'s phone walking its way', g3 && g3.st === 'crawl' && g3.ux === -0.5 && g3.uy === 0.87, g3);
    await shot(guest, 'staged-duel-guest');
    await E(host.page, () => { const c = LF.G.crawlers.find(o => o.own === 'p'); LF.G.b.slots = LF.G.b.slots.map(() => null); c.hp = c.max = 100; window.C0 = c; Object.assign(c, { x: 200, y: LF.H * 0.58, ux: 0, uy: -1 }); LF.shoot('b', 200, LF.H * 0.42, 0, 1); });   // the guest's star into the host's crawler
    const seen = await guest.page.waitForFunction(() => { const c = LF.G.crawlers.find(o => o.own === 'b'); return c && c.hitT != null && c.hp < 60 && { hp: c.hp, st: c.st, text: LF.G.texts.map(x => x.s) }; }, null, { timeout: 4000, polling: 30 }).then(h => h.jsonValue(), () => null);
    const h4 = await E(host.page, () => ({ hp: C0.hp, max: C0.max, st: C0.st }));
    check('a star shatters on a stronger crawler: both phones show it hurt and walking on', h4.hp === h4.max - 50 && h4.st === 'crawl' && seen && seen.hp === 50 && seen.st === 'crawl' && seen.text.includes('\u221250'), { h4, seen });
    await E(host.page, () => { Object.assign(C0, { x: 200, y: LF.H * 0.58, ux: 0, uy: -1 }); LF.G.b.slots = LF.G.b.slots.map(() => null); LF.ball('b', 200, LF.H * 0.42, 0, 1); });   // and the guest's bomb
    const seenB = await guest.page.waitForFunction(() => { const c = LF.G.crawlers.find(o => o.own === 'b'); const text = LF.G.texts.map(x => x.s); return c && c.hp < 50 && text.includes('\u221220') && { hp: c.hp, st: c.st, booms: LF.G.fx.filter(q => q.kind === 'boom').length, text }; }, null, { timeout: 4000, polling: 30 }).then(h => h.jsonValue()).catch(() => null);
    const h5 = await E(host.page, () => ({ hp: C0.hp, st: C0.st, on: LF.G.log.filter(e => e.type === 'boom').map(e => e.on).join() }));
    check('a bomb goes off on a crawler for its damage: both phones show the blast, and it hurt and walking on', h5.hp === 30 && h5.st === 'crawl' && h5.on === 'crawler' && seenB && seenB.hp === 30 && seenB.st === 'crawl', { h5, seenB });
  }
  check('no errors on the host', host.errors.length === 0, host.errors.join(' | '));
  check('no errors on the guest', guest.errors.length === 0, guest.errors.join(' | '));
  await host.context.close(); await guest.context.close();
}

// ---------- 5. a thrown star or bomb meets the other side's waiting one: it hits with all its damage, the waiting one back with half ----------
if (want(5)) {
  const t = await arena(OWNED()); await setup(t);
  const r = await E(t.page, () => {
    const H = LF.H, o = {}, go = s => { LF.reset(s); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; return LF.G; };
    const free = () => { LF.G.p.slots = LF.G.p.slots.map(() => null); LF.G.b.slots = LF.G.b.slots.map(() => null); };
    const clashes = G => G.log.filter(e => e.type === 'clash'), mine = G => G.shots.find(d => !d.staged && d.own === 'p');
    let G = go(31);                // the same level: yours breaks theirs, and flies on with half its health
    LF.cast('b', 'spear', 200, H * 0.3); const q = LF.stars('b')[0]; free();
    LF.shoot('p', 200, H * 0.8); const d = mine(G);
    let c = []; TT.until(() => (c = clashes(G)).length, 4); const hf = LF.G.shots.includes(d) ? +(d.hp / d.dmg).toFixed(2) : null;
    TT.until(() => !G.shots.includes(d), 6);
    o.same = { clash: c.length, gone: !G.shots.includes(q), through: c[0] && c[0].through, dmg: c[0] && c[0].dmg, back: c[0] && c[0].back, hf, bHp: G.b.hp };
    G = go(32);                    // two of theirs in a row: it breaks the first and the second, and shatters on the second
    LF.cast('b', 'spear', 200, H * 0.32); free(); LF.cast('b', 'spear', 200, H * 0.18); free();
    LF.shoot('p', 200, H * 0.8); const d2 = mine(G);
    TT.until(() => !G.shots.includes(d2), 6); c = clashes(G);
    o.two = { clash: c.length, left: LF.stars('b').length, through: c.map(e => e.through), bHp: G.b.hp };
    G = go(33);                    // a stronger waiting star (level 4) stands, worn; yours shatters on it
    G.b.lv.spear = 4; LF.cast('b', 'spear', 200, H * 0.3); const q3 = LF.stars('b')[0]; free();
    LF.shoot('p', 200, H * 0.8); const d3 = mine(G);
    TT.until(() => !G.shots.includes(d3), 6); c = clashes(G);
    o.strong = { clash: c.length, stands: G.shots.includes(q3), hp: q3.hp, max: q3.dmg, bHp: G.b.hp, cracked: G.log.some(e => e.type === 'crack' && e.id === d3.id) };
    G = go(34);                    // your star into their waiting bomb: it goes off, and your star flies on
    LF.cast('b', 'ball', 200, H * 0.3); const q4 = G.shots.find(x => x.own === 'b'); free();
    LF.shoot('p', 200, H * 0.8); const d4 = mine(G);
    let hp4 = null; TT.until(() => clashes(G).length, 4); hp4 = d4.hp;
    TT.until(() => !G.shots.includes(d4), 6); c = clashes(G);
    o.bomb = { clash: c.length, gone: !G.shots.includes(q4), boom: G.log.some(e => e.type === 'boom' && e.id === q4.id && e.on === 'shot'), hp: hp4, dmg: d4.dmg, bHp: G.b.hp };
    G = go(35);                    // your bomb into their waiting star: the bomb goes off, the star stands, worn
    LF.cast('b', 'spear', 200, H * 0.3); const q5 = LF.stars('b')[0]; free();
    LF.cast('p', 'ball', 200, H * 0.8); const d5 = G.shots.find(x => x.own === 'p'); LF.launch('p', 0, -1);
    TT.until(() => !G.shots.includes(d5), 6); c = clashes(G);
    o.ballIn = { clash: c.length, stands: G.shots.includes(q5), hp: q5.hp, max: q5.dmg, bombDmg: d5.dmg, boom: G.log.some(e => e.type === 'boom' && e.id === d5.id), bHp: G.b.hp };
    G = go(36);                    // your bomb into their waiting bomb: both go off
    LF.cast('b', 'ball', 200, H * 0.3); free();
    LF.cast('p', 'ball', 200, H * 0.8); LF.launch('p', 0, -1);
    TT.until(() => !G.shots.length, 6);
    o.bombs = { clash: clashes(G).length, booms: G.log.filter(e => e.type === 'boom' && e.on === 'shot').length, left: G.shots.length };
    G = go(37);                    // your own waiting star: your thrown one passes it by
    LF.cast('p', 'spear', 200, H * 0.62); free();
    LF.shoot('p', 200, H * 0.85); const d7 = mine(G);
    TT.until(() => !G.shots.includes(d7), 6);
    o.own = { clash: clashes(G).length, waiting: LF.stars('p').length, bHp: G.b.hp };
    G = go(38);                    // the other way round: their thrown star breaks your waiting one, and reaches you
    LF.cast('p', 'spear', 200, H * 0.7); free();
    LF.shoot('b', 200, H * 0.3); const d8 = G.shots.find(x => !x.staged && x.own === 'b');
    TT.until(() => !G.shots.includes(d8), 6); c = clashes(G);
    o.theirs = { clash: c.length, through: c[0] && c[0].through, waiting: LF.stars('p').length, pHp: G.p.hp };
    G = go(39);                    // left worn on the board to be drawn: their stronger star, hit once
    G.b.lv.spear = 4; LF.cast('b', 'spear', 200, H * 0.3); free(); LF.shoot('p', 200, H * 0.8);
    TT.until(() => clashes(G).length, 4); LF.step(0.3, 30);
    o.worn = { hpf: +(LF.stars('b')[0].hp / LF.stars('b')[0].dmg).toFixed(2) };
    return o;
  });
  check('the same level: your thrown star breaks their waiting one (full damage) and flies on with half its health', r.same.clash === 1 && r.same.gone && r.same.through && r.same.dmg === 50 && r.same.back === 25 && r.same.hf === 0.5, r.same);
  // (these stars fly up the middle, so what gets through hits their robot, for double)
  check('...and still hits them for its full damage (into their robot: double)', r.same.bHp === 150, r.same);
  check('two of theirs in a row: it breaks both, but the second stops it', r.two.clash === 2 && r.two.left === 0 && r.two.through[0] === true && r.two.through[1] === false && r.two.bHp === 250, r.two);
  check('a stronger waiting star (level 4) takes the hit and stands, worn; yours shatters on it', r.strong.clash === 1 && r.strong.stands && r.strong.hp === r.strong.max - 50 && r.strong.cracked && r.strong.bHp === 250, r.strong);
  check('your star into their waiting bomb: the bomb goes off, your star loses half the bomb\'s damage and flies on to hit them', r.bomb.clash === 1 && r.bomb.gone && r.bomb.boom && r.bomb.hp === r.bomb.dmg - 10 && r.bomb.bHp === 250 - 2 * r.bomb.dmg, r.bomb);
  check('your bomb into their waiting star: the bomb goes off, the star takes its damage and stands', r.ballIn.clash === 1 && r.ballIn.boom && r.ballIn.stands && r.ballIn.hp === r.ballIn.max - r.ballIn.bombDmg && r.ballIn.bHp === 250, r.ballIn);
  check('your bomb into their waiting bomb: both go off', r.bombs.clash === 1 && r.bombs.booms === 2 && r.bombs.left === 0, r.bombs);
  check('your thrown star passes your own waiting star by', r.own.clash === 0 && r.own.waiting === 1 && r.own.bHp === 150, r.own);
  check('their thrown star breaks your waiting one the same way, and reaches you', r.theirs.clash === 1 && r.theirs.through && r.theirs.waiting === 0 && r.theirs.pHp === 150, r.theirs);
  await sleep(300);                // a few frames with the worn star on the board
  await shot(t, 'staged-clash');
  check('a worn waiting star keeps its health (it shows a ring)', r.worn.hpf > 0.2 && r.worn.hpf < 0.3, r.worn);
  check('no errors (clash)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 6. two thrown, the two sides', meet in the air: each hits the other with its full damage ----------
if (want(6)) {
  const t = await arena(OWNED()); await setup(t);
  const r = await E(t.page, () => {
    const H = LF.H, o = {}, go = (s, gate) => { LF.reset(s, gate); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; return LF.G; };
    const meets = G => G.log.filter(e => e.type === 'meet'), fly = (G, s) => G.shots.find(d => !d.staged && d.own === s);
    const done = G => TT.until(() => !G.shots.some(d => !d.staged), 8);
    let G = go(41);                // the same level, head on: both shatter, and nobody is hurt
    LF.shoot('p', 200, H * 0.8); LF.shoot('b', 200, H * 0.2); done(G); let m = meets(G);
    o.same = { meet: m.length, gone: m[0] && m[0].gone, through: m[0] && m[0].through, y: m[0] && Math.round(m[0].y / H * 100), pHp: G.p.hp, bHp: G.b.hp };
    G = go(42);                    // your level 4 against their level 1: theirs shatters, yours flies on worn and hits them for its full damage
    G.p.lv.spear = 4; LF.shoot('p', 200, H * 0.8); const d2 = fly(G, 'p'); LF.shoot('b', 200, H * 0.2);
    let hp2 = null; TT.until(() => meets(G).length, 6); hp2 = d2.hp; done(G); m = meets(G);
    o.strong = { meet: m.length, hp: hp2, dmg: d2.dmg, pHp: G.p.hp, bHp: G.b.hp };
    G = go(43);                    // your star against their thrown bomb: the bomb goes off, your star loses the bomb's damage and flies on
    LF.shoot('p', 200, H * 0.8); const d3 = fly(G, 'p'); LF.cast('b', 'ball', 200, H * 0.2); const q3 = G.shots.find(x => x.own === 'b'); LF.launch('b', 0, 1);
    let hp3 = null; TT.until(() => meets(G).length, 6); hp3 = d3.hp; done(G); m = meets(G);
    o.bomb = { meet: m.length, boom: G.log.some(e => e.type === 'boom' && e.id === q3.id && e.on === 'shot'), hp: hp3, dmg: d3.dmg, bomb: q3.dmg, bHp: G.b.hp, pHp: G.p.hp };
    G = go(44);                    // two bombs: both go off
    LF.cast('p', 'ball', 200, H * 0.8); LF.launch('p', 0, -1); LF.cast('b', 'ball', 200, H * 0.2); LF.launch('b', 0, 1); done(G);
    o.bombs = { meet: meets(G).length, booms: G.log.filter(e => e.type === 'boom' && e.on === 'shot').length, pHp: G.p.hp, bHp: G.b.hp };
    G = go(45);                    // in different lanes they fly by each other, and both hit
    LF.shoot('p', 100, H * 0.8); LF.shoot('b', 300, H * 0.2); done(G);
    o.lanes = { meet: meets(G).length, pHp: G.p.hp, bHp: G.b.hp };
    G = go(46, true);              // behind the striped wall: each breaks on it, on its own side, and they never meet
    const gate0 = G.gate; LF.shoot('p', 200, H * 0.8); LF.shoot('b', 200, H * 0.2); LF.step(2, 30);
    const broke = G.log.filter(e => e.type === 'crack' && e.on === 'gate').map(e => [e.own, +(e.y - H / 2).toFixed(1)]);
    const held = { gate: gate0 > 0 && G.gate > 0, meet: meets(G).length, flying: G.shots.filter(d => !d.staged).length, broke };
    G.gate = 0; done(G);
    o.gate = { held, meet: meets(G).length, pHp: G.p.hp, bHp: G.b.hp };
    return o;
  });
  check('the same level, head on: both shatter in the middle, and nobody is hurt', r.same.meet === 1 && r.same.gone && !r.same.through && Math.abs(r.same.y - 50) <= 4 && r.same.pHp === 250 && r.same.bHp === 250, r.same);
  check('a stronger star (level 4) breaks theirs, flies on worn (66 − 50), and hits them for its full damage', r.strong.meet === 1 && r.strong.hp === r.strong.dmg - 50 && r.strong.bHp === 250 - 2 * r.strong.dmg && r.strong.pHp === 250, r.strong);   // (into their robot: double)
  check('your star against their thrown bomb: the bomb goes off, your star loses the bomb\'s full damage and flies on to hit them', r.bomb.meet === 1 && r.bomb.boom && r.bomb.hp === r.bomb.dmg - r.bomb.bomb && r.bomb.bHp === 250 - 2 * r.bomb.dmg && r.bomb.pHp === 250, r.bomb);
  check('two thrown bombs: both go off, nobody is hurt', r.bombs.meet === 1 && r.bombs.booms === 2 && r.bombs.pHp === 250 && r.bombs.bHp === 250, r.bombs);
  check('in different lanes they fly by each other, and both hit', r.lanes.meet === 0 && r.lanes.pHp === 200 && r.lanes.bHp === 200, r.lanes);
  check('behind the striped wall each breaks on it, on its own side...', r.gate.held.gate && r.gate.held.meet === 0 && r.gate.held.flying === 0 && r.gate.held.broke.length === 2 && r.gate.held.broke.some(([o, y]) => o === 'p' && y > 0) && r.gate.held.broke.some(([o, y]) => o === 'b' && y < 0), r.gate.held);
  check('...so nothing is left to fly once it drops: no meeting, nobody hurt', r.gate.meet === 0 && r.gate.pHp === 250 && r.gate.bHp === 250, r.gate);
  check('no errors (in the air)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

console.log(`\n${pass} passed, ${fail} failed`);
await browser.close();
process.exit(fail ? 1 : 0);
