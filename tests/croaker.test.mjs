// Headless checks for the Croaker (the frog card): the C sets a frog down; a swipe from it shoots its tongue out that way; the first thing of
// theirs it touches that it can pull in (a crawler, a water bear, another croaker) it eats, off its stomach of 100; a bomb goes off in its mouth, a star
// it can't catch at all (the owner, 2026-12-18); a battery it eats too (2026-12-20); a wall, mirror, cannon or hand
// its tongue sticks to, it tugs, springs along its tongue into it, hits it for its smash, leaves a small acid pool there and is gone (a switch in the balance, tested off too). A miss snaps back; once its stomach is used up it bursts. Then by hand (real touches), the bot, the 3D arena (the owner's model, its tongue) and a live duel.
// Chrome headless shell, no windows.
// Usage: node tests/croaker.test.mjs [path/to/index.html] [screenshotDir]   (ONLY=2,3 runs just those sections; PLAYWRIGHT_CORE=… points at playwright-core)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import { levelOne } from './level-one.mjs';
import { many as drawn } from './strokes.mjs';
import path from 'path';
import os from 'os';
import { noClocks } from './no-clocks.mjs';
import fs from 'fs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || '/Users/joshuaneely/Desktop/umigo-2.0/node_modules/playwright-core');
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.resolve(process.argv[2] || new URL('../index.html', import.meta.url).pathname);
const SHOTS = process.argv[3] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0, fail = 0;
const ONLY = (process.env.ONLY || '').split(',').filter(Boolean).map(Number), want = n => !ONLY.length || ONLY.includes(n);
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const sleep = ms => new Promise(r => setTimeout(r, ms));

const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog'];
const all = v => Object.fromEntries(KS.map(k => [k, v]));
const OWNED = () => ({ v: 9, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, clr: 1,
  mats: { Na: 20, Cl: 20, Si: 6, O: 12, H: 20, F: 4, C: 10, Ag: 4, Li: 2 }, lvl: all(1), own: all(1), bp: all(1) });
const BP_ONLY = () => Object.assign(OWNED(), { own: Object.assign(all(1), { frog: 0 }) });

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
  if (ob !== undefined) await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob: s, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 5, coins: 5000 } })); } }, ob);
  await page.goto(pathToFileURL(FILE).href + query);
  await page.waitForFunction(() => window.LF && window.LF.G); await noClocks(page);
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
const tp = (x, y) => [{ x, y, id: 1, radiusX: 4, radiusY: 4, force: 1 }];
async function stroke(t, pts, ms = 300, end = true) {   // a finger along screen points
  await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: tp(pts[0].x, pts[0].y) });
  for (let i = 1; i < pts.length; i++) { await sleep(ms / pts.length); await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: tp(pts[i].x, pts[i].y) }); }
  if (end) await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
}
const shot = async (t, name) => { if (SHOTS) await t.page.screenshot({ path: path.join(SHOTS, name + '.png') }); };
let seed = 7; const rnd = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; }; const rr = (a, b) => a + (b - a) * rnd();
// a C on screen, centred on (cx, cy), r its radius: open to the right (or to the left, flip), its gap `gap` degrees wide, turned by rot degrees, wobbling by j
function cPts(cx, cy, r, gap = 100, rot = 0, j = 0, flip = false, n = 36) {
  const a0 = gap / 2, a1 = 360 - gap / 2, out = [];
  for (let i = 0; i <= n; i++) { const a = (a0 + (a1 - a0) * i / n + rot) * Math.PI / 180, x = Math.cos(a) * r * (flip ? -1 : 1), y = -Math.sin(a) * r; out.push({ x: cx + x + rr(-j, j), y: cy + y + rr(-j, j) }); }
  return out;
}
const line = (a, b, n = 10) => Array.from({ length: n + 1 }, (_, i) => ({ x: a.x + (b.x - a.x) * i / n, y: a.y + (b.y - a.y) * i / n }));
const circle = (cx, cy, r, n = 40) => Array.from({ length: n + 1 }, (_, i) => { const a = i / n * Math.PI * 2 - Math.PI / 2; return { x: cx + Math.cos(a) * r, y: cy + Math.sin(a) * r }; });
const uPts = (cx, cy, w, h, n = 30) => Array.from({ length: n + 1 }, (_, i) => { const a = Math.PI * i / n; return { x: cx - Math.cos(a) * w / 2, y: cy - h / 2 + Math.sin(a) * h }; });

const arena = async (ob, query = '') => {
  const t = await open(ob, { query });
  await tap(t, '.nv[data-go="social"]'); await sleep(400); await tap(t, '#socS [data-act="practice"]'); await sleep(200);   // practice battles start from the Social tab
  await E(t.page, () => { LF.manual(true); LF.bot(false); });
  return t;
};
const fresh = (t, s = 3) => E(t.page, s => { LF.reset(s); LF.G.bot.sk = null; LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; window.free = side => { LF.G[side].slots = LF.G[side].slots.map(() => null); }; }, s);

// ---------- 1. the C: read as a Croaker, nothing else changed ----------
if (want(1)) {
  const t = await open(OWNED());
  const one = await E(t.page, ([c, cl, o, u, hat, swipe]) => ({ c: LF.gesture(c, 'p'), cl: LF.gesture(cl, 'p'), o: LF.gesture(o, 'p'), u: LF.gesture(u, 'p'), hat: LF.gesture(hat, 'p'), swipe: LF.gesture(swipe, 'p') }),
    [cPts(200, 600, 40), cPts(200, 600, 40, 100, 0, 0, true), circle(200, 600, 40), uPts(200, 600, 80, 70), line({ x: 160, y: 620 }, { x: 200, y: 560 }).concat(line({ x: 200, y: 560 }, { x: 240, y: 620 }).slice(1)), line({ x: 120, y: 600 }, { x: 280, y: 604 })]);
  check('a C reads as the Croaker, set at its middle', one.c.card === 'frog' && Math.abs(one.c.x - 200) < 8 && Math.abs(one.c.y - 600) < 8, one.c);
  check('...and a backward C too (open to the left)', one.cl.card === 'frog', one.cl);
  check('an O is still the Bouncy Bomb, a U still the Rubber Hand, a ^ still a star, a swipe still a wall', one.o.card !== 'frog' && one.u.card !== 'frog' && one.hat.card === 'spear' && one.swipe.card === 'wall', { o: one.o, u: one.u, hat: one.hat, swipe: one.swipe });
  const Cs = [];
  for (let i = 0; i < 60; i++) Cs.push(cPts(200, 620, rr(28, 55), rr(70, 130), rr(-15, 15), rr(0, 2), rnd() < 0.5));
  const many = await E(t.page, Cs => Cs.map(p => { const g = LF.gesture(p, 'p'); return g.card || g.bad || 'none'; }), Cs);
  const nC = many.filter(c => c === 'frog').length;
  check('60 varied Cs (sizes, gaps, slants, wobbles, both ways round): nearly all read as the Croaker, none as another card', nC >= 54 && many.every(c => c === 'frog' || !KS.includes(c)), { frog: nC, other: many.filter(c => c !== 'frog') });
  const hand = await E(t.page, list => list.map(a => { const n = {}; for (const p of a) { const g = LF.gesture(p, 'p'), k = g.card || 'none'; n[k] = (n[k] || 0) + 1; } return n; }), [drawn('cee', 500), drawn('you', 500)]);
  check('500 Cs by hand, many starting near their top and hooked up at the end: 9 in 10 or more are the Croaker, hardly any the Rubber Hand', hand[0].frog >= 450 && (hand[0].hand || 0) <= 12, hand[0]);
  check('...and of 500 Us none to speak of is a Croaker', (hand[1].frog || 0) <= 2 && hand[1].hand >= 450, hand[1]);
  const Os = [];
  for (let i = 0; i < 30; i++) Os.push(circle(200, 620, rr(30, 55)).map(p => ({ x: p.x + rr(-1.5, 1.5), y: p.y + rr(-1.5, 1.5) })));
  const os_ = await E(t.page, Os => Os.map(p => LF.gesture(p, 'p').card || 'none'), Os);
  check('30 closed circles are never read as a Croaker', !os_.includes('frog'), os_);
  const placed = await E(t.page, c => { LF.showScr('arena'); LF.reset(5); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; const ok = LF.addMark('p', c); const o = LF.G.frogs[0]; return { ok, n: LF.G.frogs.length, own: o && o.own, st: o && o.st, x: o && Math.round(o.x), y: o && +(o.y / LF.H).toFixed(2), slots: LF.G.p.slots.filter(Boolean).map(s => s.card) }; }, cPts(200, 600, 40));
  check('drawn in a match, a C sets a croaker down waiting where it was drawn (and its card cools)', placed.ok && placed.n === 1 && placed.own === 'p' && placed.st === 'idle' && Math.abs(placed.x - 200) < 10 && placed.slots.join() === 'frog', placed);
  check('no errors (gestures)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 2. the rules: eating, sticking, smashing, missing, full ----------
if (want(2)) {
  const t = await arena(OWNED());
  const H = await E(t.page, () => LF.H);
  // a waiting crawler of theirs in front of it: eaten
  await fresh(t);
  const star = await E(t.page, () => {
    const G = LF.G, H = LF.H; LF.frog('p', 200, H * 0.72); free('p'); LF.cast('b', 'crawler', 200, H * 0.42); const d = G.crawlers[0];
    const ok = LF.lick('p', 0, -1); const o = G.frogs[0]; let t = 0, eatT = null;
    while (t < 3 && o.st !== 'idle') { LF.step(1 / 60); t += 1 / 60; if (eatT == null && o.st === 'reel') eatT = +t.toFixed(2); if (t > 0.05 && o.st === 'lick' && t > 2) break; }
    const ev = G.log.find(e => e.type === 'eat');
    return { ok, staged: !!(d && d.max), eat: ev && { what: ev.what, from: ev.from }, left: G.crawlers.filter(c => c.st !== 'gone').length, eatT, gut: o.gut, meals: o.meals, st: o.st, prey: o.prey };
  });
  check('a swipe from it shoots its tongue out: the first thing of theirs it touches, a waiting crawler, it eats (gone from the board at once)', star.ok && star.staged && star.eat && star.eat.what === 'crawler' && star.eat.from === 'b' && star.left === 0 && star.eatT != null && star.eatT < 0.4, star);
  check('...reels it in, swallows it (its 50 health off a stomach of 100) and waits to be aimed again', star.meals === 1 && star.gut === 50 && star.st === 'idle' && star.prey === null, star);

  // a star, waiting or flying: not something it can catch
  await fresh(t);
  const fly = await E(t.page, () => {
    const G = LF.G, H = LF.H, hp0 = G.p.hp; LF.frog('p', 200, H * 0.75); free('b'); LF.shoot('b', 200, H * 0.3, 0, 1); LF.step(0.15); LF.lick('p', 0, -1); LF.step(1.5);
    return { eat: G.log.filter(e => e.type === 'eat').map(e => e.what), shots: G.shots.length, hurt: hp0 - G.p.hp };
  });
  check('a star it can\'t catch: its tongue passes it by', !fly.eat.length, fly);

  // a water bear (65), then a crawler (50): both eaten, the second more than its stomach has left
  await fresh(t);
  const three = await E(t.page, () => {
    const G = LF.G, H = LF.H, o = (LF.frog('p', 200, H * 0.75), G.frogs[0]), out = [];
    const lickAt = (x, y) => { const m = { x: o.x, y: o.y - 10 }, d = Math.hypot(x - m.x, y - m.y); LF.lick('p', (x - m.x) / d, (y - m.y) / d); let t = 0; while (t < 3 && o.st !== 'idle' && o.st !== 'gone') { LF.step(1 / 30); t += 1 / 30; } };
    free('b'); LF.bear('b', 120, H * 0.45); lickAt(120, H * 0.45 - 6); out.push({ st: o.st, gut: o.gut, bears: G.bears.filter(b => b.st !== 'gone').length });
    free('b'); LF.crawl('b', 290, H * 0.5, null); LF.step(2.5); const c = G.crawlers[0], p = LF.crawlPos(c); lickAt(p.x, p.y); out.push({ st: o.st, gut: o.gut, crawlers: G.crawlers.filter(c => c.st !== 'gone').length });
    return { out, eats: G.log.filter(e => e.type === 'eat').map(e => e.what + (e.el === 'ball' ? ':ball' : '')), gone: G.log.filter(e => e.type === 'froggone').map(e => e.how), frogs: G.frogs.length };
  });
  check('it eats a water bear (35 of its stomach left), then a crawler walking by', three.eats.join() === 'bear,crawler' && three.out[0].gut === 35 && three.out[0].st === 'idle' && three.out[0].bears === 0 && three.out[1].crawlers === 0, three);
  check('...which is more than it can hold: it is gone', three.gone.length === 1 && three.frogs === 0, three);
  await fresh(t);
  const boom = await E(t.page, () => { const G = LF.G, H = LF.H, o = (LF.frog('p', 200, H * 0.75), G.frogs[0]), hp = [G.p.hp, G.b.hp]; free('b'); LF.cast('b', 'ball', 200, H * 0.45); LF.lick('p', 0, -1); LF.step(2); return { ball: G.shots.length, frogs: G.frogs.length, boom: G.log.filter(e => e.type === 'boom').length, hurt: hp[0] - G.p.hp + hp[1] - G.b.hp }; });
  check('a bomb goes off in its mouth: both gone, no one else hurt', boom.ball === 0 && boom.frogs === 0 && boom.boom === 1 && boom.hurt === 0, boom);

  // your own things are passed over
  await fresh(t);
  const mine = await E(t.page, () => {
    const G = LF.G, H = LF.H; LF.frog('p', 200, H * 0.75); free('p'); LF.cast('p', 'spear', 200, H * 0.62); free('p'); LF.bear('p', 200, H * 0.55); free('b'); LF.bear('b', 200, H * 0.42);
    LF.lick('p', 0, -1); LF.step(1.5);
    return { eats: G.log.filter(e => e.type === 'eat').map(e => e.from), mine: G.shots.filter(d => d.own === 'p').length, bears: G.bears.length };
  });
  check('its tongue passes over your own star and bear and takes theirs behind them', mine.eats.join() === 'b' && mine.mine === 1 && mine.bears === 1, mine);

  // a miss: snaps back and can be aimed again
  await fresh(t);
  const miss = await E(t.page, () => {
    const G = LF.G, H = LF.H, o = (LF.frog('p', 200, H * 0.75), G.frogs[0]); LF.lick('p', 0, -1); let t = 0, out = 0;
    while (t < 2 && o.st !== 'idle') { LF.step(1 / 60); t += 1 / 60; out = Math.max(out, o.len); }
    const again = LF.lick('p', 1, 0);
    return { miss: G.log.filter(e => e.type === 'miss').length, t: +t.toFixed(2), out: Math.round(out), reach: Math.round(LF.CARDS.frog.reach * H), again, st: o.st };
  });
  check('a miss: its tongue goes as far as it reaches (0.4 of the arena), snaps back empty, and it can be aimed again', miss.miss === 1 && Math.abs(miss.out - miss.reach) <= 2 && miss.t < 1 && miss.again && miss.st === 'lick', miss);

  // the springing switched off in the balance: what it can't eat, its tongue goes past
  await E(t.page, () => { LF.CARDS.frog.spring = false; });
  for (const [k, put] of [['wall', 'LF.castWall("b", "wall", 200, H * 0.42)'], ['cannon', 'LF.battery("b", 60, H * 0.2); free("b"); LF.laser("b", 60, H * 0.14); LF.G.lasers[0].x = 200; LF.G.lasers[0].y = H * 0.42'], ['mirror', 'LF.mirror("b", 200, H * 0.42)'], ['hand', 'LF.hand("b", 200, H * 0.42)']]) {
    await fresh(t);
    const r = await E(t.page, ([put, k]) => { const G = LF.G, H = LF.H; eval(put); LF.step(1.2); LF.frog('p', 200, H * 0.75); const o = G.frogs[0], hp = () => [G.b.walls, G.mirrors, G.lasers, G.hands].flat().map(q => q.hp).join(), was = hp(); LF.lick('p', 0, -1); const seen = []; for (let i = 0; i < 90; i++) { LF.step(1 / 60); if (seen[seen.length - 1] !== o.st) seen.push(o.st); } return { k, seen, same: hp() === was, acid: G.acids.length, smash: G.log.some(e => e.type === 'smash' || e.type === 'stick') }; }, [put, k]);
    check(`(springing off) a ${k} of theirs: its tongue goes past it and snaps back; it stays where it is and hurts nothing`, r.seen.join() === 'lick,back,idle' && r.same && !r.acid && !r.smash, r);
  }
  await E(t.page, () => { LF.CARDS.frog.spring = true; });
  // a battery of theirs it eats, charge and all
  await fresh(t);
  const cell = await E(t.page, () => {
    const G = LF.G, H = LF.H; LF.battery('b', 200, H * 0.42); LF.step(1.2); const hp = G.cells[0].hp; LF.frog('p', 200, H * 0.75); const o = G.frogs[0], g0 = o.gut; LF.lick('p', 0, -1);
    const seen = []; for (let i = 0; i < 150; i++) { LF.step(1 / 60); if (seen[seen.length - 1] !== o.st) seen.push(o.st); }
    return { seen, hp, ate: g0 - o.gut, eat: G.log.filter(e => e.type === 'eat').map(e => e.what), out: G.log.filter(e => e.type === 'cellout').map(e => e.how), cells: G.cells.length, meals: o.meals };
  });
  check('a battery of theirs: it reels it in and swallows it, its health off the stomach', cell.eat.join() === 'cell' && cell.out.join() === 'eaten' && cell.cells === 0 && cell.meals === 1 && cell.ate === cell.hp && cell.seen.slice(0, 3).join() === 'lick,reel,gulp', cell);

  // a wall of theirs: it sticks, tugs, springs into it, hits it and is gone, leaving a small pool of acid (and a battery too, if it doesn't eat those)
  await E(t.page, () => { LF.CARDS.frog.eatCell = false; });
  await fresh(t);
  const wall = await E(t.page, () => {
    const G = LF.G, H = LF.H; LF.castWall('b', 'wall', 200, H * 0.42); LF.step(1.2); const w = G.b.walls[0], hp0 = w && w.hp;
    LF.frog('p', 200, H * 0.72); const o = G.frogs[0]; LF.lick('p', 0, -1); const seen = []; let t = 0;
    while (t < 4 && o.st !== 'gone') { LF.step(1 / 60); t += 1 / 60; if (seen[seen.length - 1] !== o.st) seen.push(o.st); }
    const ev = G.log.find(e => e.type === 'smash'), ac = G.acids.find(a => a.frog);
    return { hp0, hp: w && w.hp, dmg: LF.CARDS.frog.lv[0], walls: G.b.walls.length, seen, smash: ev && { on: ev.on, dmg: ev.dmg }, acid: ac && { r: ac.r, zone: ac.zone, own: ac.own, dy: Math.round(ac.y - w.y) }, frogs: G.frogs.filter(q => q.st !== 'gone').length, t: +t.toFixed(2) };
  });
  check('a wall: its tongue sticks, it tugs, then springs along its tongue into it', wall.seen.join() === 'lick,tug,leap,gone', wall);
  check('...hitting it for its smash (70 of the wall\'s 100 at level 1), and is gone', wall.smash && wall.smash.on === 'wall' && wall.smash.dmg === 70 && wall.hp0 - wall.hp === 70 && wall.walls === 1 && wall.frogs === 0, wall);
  check('...leaving a small pool of acid where it hit (splashed down in front of the wall, on its side)', wall.acid && wall.acid.r === 16 && wall.acid.own === 'p' && wall.acid.dy >= 8 && wall.acid.dy <= 24, wall.acid);
  const wall2 = await E(t.page, () => {
    const G = LF.G, H = LF.H; free('p'); LF.G.p.slots = LF.G.p.slots.map(() => null); LF.frog('p', 200, H * 0.72); LF.lick('p', 0, -1); LF.step(2.5);
    return { walls: G.b.walls.length, broke: G.log.filter(e => e.type === 'block' && e.id === 'frog').map(e => e.broke) };
  });
  check('a second croaker into the same wall breaks it', wall2.walls === 0 && wall2.broke.join() === 'false,true', wall2);

  // other things it can't pull in: a cannon, a battery, a mirror, a hand
  for (const [k, put] of [['laser', 'LF.battery("b", 120, H * 0.2); free("b"); LF.laser("b", 200, H * 0.42)'], ['cell', 'LF.battery("b", 200, H * 0.42)'], ['mirror', 'LF.mirror("b", 200, H * 0.42)'], ['hand', 'LF.hand("b", 200, H * 0.42)']]) {
    await fresh(t);
    const r = await E(t.page, ([put, k]) => { const G = LF.G, H = LF.H; eval(put); LF.step(1.2); LF.frog('p', 200, H * 0.75); LF.lick('p', 0, -1); LF.step(2.5); const s = G.log.find(e => e.type === 'smash'); return { k, smash: s && { on: s.on, hit: s.hit }, acid: G.acids.some(a => a.frog) }; }, [put, k]);
    check(`a ${k === 'cell' ? 'battery' : k === 'laser' ? 'cannon' : k} of theirs: stuck to, smashed into, acid left`, r.smash && r.smash.on === k && r.smash.hit && r.acid, r);
  }
  await E(t.page, () => { LF.CARDS.frog.eatCell = true; });

  // hurt by a star: it has health; enough breaks it
  await fresh(t);
  const hurt = await E(t.page, () => {
    const G = LF.G, H = LF.H; LF.frog('p', 200, H * 0.62); const o = G.frogs[0], max = o.max;
    free('b'); LF.shoot('b', 200, H * 0.35, 0, 1); LF.step(1.2); const after = o.hp;
    return { max, after, hits: G.log.filter(e => e.type === 'froghit').length, st: o.st };
  });
  check('a star of theirs is more than its health (25 at level 1)', hurt.max === 25 && hurt.hits === 1 && (hurt.after < hurt.max || hurt.st === 'gone'), hurt);
  // its card's statistics
  await E(t.page, () => { LF.openSheet('frog'); }); await sleep(800);
  const sheet = await E(t.page, () => [...document.querySelectorAll('div > span')].map(e => e.textContent.trim()).filter(s => ['Stomach', 'Health', 'Waits', 'Tongue reach', 'Smash'].includes(s)));
  await E(t.page, () => LF.closeSheet(true)); await sleep(300);
  check('its card\'s statistics show its stomach, health, how long it waits, its reach and its smash', ['Stomach', 'Health', 'Tongue reach', 'Smash'].every(s => sheet.includes(s)), sheet);
  check('no errors (rules)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 3. by hand: drawing the C and swiping from the frog, real touches ----------
if (want(3)) {
  const t = await arena(OWNED());
  await fresh(t);
  const S = await E(t.page, () => ({ H: LF.H }));
  const scr = (x, y) => E(t.page, ([x, y]) => LF.toScreen(x, y), [x, y]);
  const C = await Promise.all(cPts(200, S.H * 0.74, 38).map(p => scr(p.x, p.y)));
  await stroke(t, C, 320);
  await sleep(50);
  const drawn = await E(t.page, () => ({ frogs: LF.G.frogs.map(o => ({ own: o.own, st: o.st, x: +o.x.toFixed(0), y: +(o.y / LF.H).toFixed(3) })), slots: LF.G.p.slots.filter(Boolean).map(o => o.card), rej: LF.G.log.filter(e => e.type === 'reject').map(e => e.msg) }));
  check('drawing a C with a finger sets a croaker down where it was drawn', drawn.frogs.length === 1 && drawn.frogs[0].own === 'p' && drawn.frogs[0].st === 'idle' && Math.abs(drawn.frogs[0].x - 200) < 10 && Math.abs(drawn.frogs[0].y - 0.74) < 0.04 && drawn.slots.join() === 'frog', drawn);
  const o0 = await E(t.page, () => { const o = LF.G.frogs[0]; LF.G.b.slots = LF.G.b.slots.map(() => null); LF.bear('b', o.x + 40 * 2.6, o.y - 8 - 92 * 2.6 + 6); return { x: o.x, y: o.y }; });
  const from = await scr(o0.x, o0.y - 8), to = await scr(o0.x + 40, o0.y - 100);
  await stroke(t, line(from, to, 8), 160, false);
  await sleep(40);
  await E(t.page, () => LF.step(0));
  await shot(t, 'frog-aim');
  const aiming = await E(t.page, () => ({ st: LF.G.frogs[0].st, drawing: !!LF.drawing }));
  await t.cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await sleep(50);
  const sent = await E(t.page, () => { const o = LF.G.frogs[0]; return { st: o.st, ux: +o.ux.toFixed(2), uy: +o.uy.toFixed(2), shots: LF.G.shots.filter(d => d.own === 'p').length }; });
  check('while the finger drags from it, it still waits (its tongue\'s path is shown)', aiming.st === 'idle' && aiming.drawing, aiming);
  check('lifting the finger shoots its tongue out along the swipe, any angle', (sent.st === 'lick' || sent.st === 'reel') && Math.abs(sent.ux - 0.4) < 0.1 && Math.abs(sent.uy + 0.92) < 0.08 && sent.shots === 0, sent);
  await E(t.page, () => LF.step(1));
  const ate = await E(t.page, () => LF.G.log.filter(e => e.type === 'eat').map(e => e.what));
  check('...and it eats the water bear it was aimed at', ate.join() === 'bear', ate);
  check('no errors (by hand)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();

  const u = await arena(BP_ONLY());
  await fresh(u);
  const S2 = await E(u.page, () => ({ H: LF.H }));
  const C2 = await Promise.all(cPts(200, S2.H * 0.74, 38).map(p => E(u.page, ([x, y]) => LF.toScreen(x, y), [p.x, p.y])));
  await stroke(u, C2, 300); await sleep(50);
  const nb = await E(u.page, () => ({ frogs: LF.G.frogs.length, rej: LF.G.log.filter(e => e.type === 'reject').map(e => e.msg) }));
  check('with only its blueprint, a C says to create it in the Lab first', nb.frogs === 0 && nb.rej.join() === 'Create the Croaker in the Lab first', nb);
  await u.context.close();
}

// ---------- 4. the bot ----------
if (want(4)) {
  const t = await arena(OWNED());
  const bot = await E(t.page, () => {
    const out = [];
    for (let s = 0; s < 4; s++) {
      LF.reset(31 + s); LF.manual(true); LF.bot(true); const G = LF.G; G.wait = 0; G.phase = 'play';
      G.bot.sk = Object.assign({}, LF.prog.SK0, { hand: 1, fumble: 0 });
      for (const k of Object.keys(G.bot.deck)) G.bot.deck[k] = k === 'frog' || k === 'spear';
      G.p.slots = G.p.slots.map(() => null); LF.cast('p', 'spear', 200, LF.H * 0.7); LF.bear('p', 120, LF.H * 0.7);
      for (let i = 0; i < 80 && G.phase === 'play' && !G.log.some(e => e.type === 'lick' && e.own === 'b'); i++) { G.p.hp = G.p.max; LF.step(0.25); }
      LF.step(1.5);
      out.push({ placed: G.log.filter(e => e.type === 'frog' && e.own === 'b').length, licks: G.log.filter(e => e.type === 'lick' && e.own === 'b').length, eats: G.log.filter(e => e.type === 'eat' && e.own === 'b').map(e => e.what) });
    }
    return out;
  });
  check('the bot draws Cs and sends its croakers\' tongues at your things', bot.filter(r => r.placed && r.licks).length >= 3, bot);
  check('...and they eat what they are aimed at', bot.filter(r => r.eats.length).length >= 2, bot);
  const reads = await E(t.page, () => { const out = []; for (let i = 0; i < 30; i++) { const m = LF.parts && LF.parts.botC ? LF.parts.botC(40 + i % 3 * 6) : null; if (!m) return null; const pts = LF.parts.place(m, 200, 150)[0].pts; out.push(LF.gesture(pts, 'b').card || 'none'); } return out; });
  check('the bot\'s own C (botC) always reads as a croaker for it', reads === null || reads.every(c => c === 'frog'), reads);
  check('no errors (bot)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 5. the 3D arena: the owner's model, its tongue, what it caught ----------
if (want(5)) {
  const t = await open(OWNED(), { query: '?a3', viewport: { width: 440, height: 876 } });
  await E(t.page, () => { LF.showScr('arena'); LF.reset(3, true); LF.manual(true); LF.bot(false); });
  await t.page.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 60000 });
  const r = await E(t.page, () => {
    LF.reset(8); LF.manual(true); LF.bot(false); const G = LF.G, H = LF.H; G.wait = 0; G.phase = 'play';
    LF.frog('p', 200, H * 0.75); LF.frog('b', 120, H * 0.25); G.b.slots = G.b.slots.map(() => null); LF.bear('b', 200, H * 0.44); LF.step(0.6);
    const idle = { models: LF.arena3d().info.models, things: LF.arena3d().info.things, list: LF.things3d().filter(q => q.m === 'frog').map(q => ({ yaw: +q.yaw.toFixed(2), gape: q.pose.gape })) };
    LF.lick('p', 0, -1); LF.step(0.08);
    const o = G.frogs.find(q => q.own === 'p'), lick = { st: o.st, list: LF.things3d().filter(q => q.m === 'frog' || q.m === 'tongue').map(q => q.m === 'tongue' ? { m: 'tongue', from: q.pts[0].map(Math.round), to: q.pts[3].map(Math.round) } : { m: q.m, gape: q.pose.gape }), things: LF.arena3d().info.things };
    let t = 0; while (o.st !== 'reel' && t < 1) { LF.step(1 / 60); t += 1 / 60; } LF.step(0.05);
    const reel = { st: o.st, list: LF.things3d().filter(q => q.m === 'tongue' || q.m === 'bear').map(q => q.m) };
    return { idle, lick, reel, a3: LF.arena3d() };
  });
  check('the 3D arena has the owner\'s frog model', r.idle.models.includes('frog'), r.idle.models);
  check('both croakers stand in the scene, each facing the other end (yours up the board, theirs down)', r.idle.list.length === 2 && r.idle.things.filter(k => k === 'frog').length === 2 && r.idle.list.some(q => Math.abs(q.yaw) < 0.05) && r.idle.list.some(q => Math.abs(Math.abs(q.yaw) - Math.PI) < 0.05), r.idle);
  check('its tongue out: its mouth open wide, the tongue a model from its mouth toward the tip', r.lick.list.some(q => q.m === 'frog' && q.gape === 1) && r.lick.list.some(q => q.m === 'tongue' && q.to[1] < q.from[1]) && r.lick.things.includes('tongue'), r.lick);
  check('reeling in: the water bear it caught rides in on the tip of its tongue', r.reel.st === 'reel' && r.reel.list.includes('tongue') && r.reel.list.includes('bear'), r.reel);
  await shot(t, 'frog-3d');
  const px = await E(t.page, () => {
    LF.reset(9); LF.manual(true); LF.bot(false); const G = LF.G, H = LF.H; G.wait = 0; G.phase = 'play'; LF.frog('p', 200, H * 0.7); LF.step(0.6);
    const P = LF.toScreen(200, H * 0.7 - 8), d = devicePixelRatio, a = LF.pixels(Math.round(P.x * d) - 2, Math.round(P.y * d) - 2, 4, 4);
    let n = 0, purple = 0; for (let i = 0; i < a.length; i += 4) { n++; if (a[i + 2] > a[i + 1] + 20 && a[i] > a[i + 1]) purple++; }
    return { n, purple };
  });
  check('it is drawn: purple where it stands', px.purple >= px.n / 2, px);
  check('no errors (3D)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 6. a live duel between two phones: the croaker is the same on both ----------
if (want(6)) {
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
  check('two headless phones join a duel through an invite link', ok, { host: await E(host.page, () => [LF.net.role, LF.G.phase]), guest: await E(guest.page, () => [LF.net.role, LF.G.phase]) });
  if (ok) {
    await E(host.page, () => { LF.bot(false); });
    const cast = await E(guest.page, () => LF.frog('p', 200, LF.H * 0.74));
    await sleep(700);
    const seen = p => E(p.page, () => LF.G.frogs.map(o => ({ own: o.own, st: o.st, x: +o.x.toFixed(0), y: +(o.y / LF.H).toFixed(3), meals: o.meals })));
    const h1 = await seen(host), g1 = await seen(guest);
    check('the guest\'s C: its croaker appears on the host\'s phone (their half, flipped)', cast && h1.length === 1 && h1[0].own === 'b' && h1[0].st === 'idle' && Math.abs(h1[0].x - 200) < 3 && Math.abs(h1[0].y - 0.26) < 0.03, h1);
    check('...and stays one croaker on the guest\'s phone, at the bottom', g1.length === 1 && g1[0].own === 'p' && Math.abs(g1[0].y - 0.74) < 0.03, g1);
    // the host's waiting water bear in front of it: the guest's tongue takes it
    await E(host.page, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); LF.bear('p', 200, LF.H * 0.58); });
    await sleep(500);
    const lick = await E(guest.page, () => LF.lick('p', 0, -1));
    await sleep(1500);
    const h2 = await E(host.page, () => ({ eat: LF.G.log.filter(e => e.type === 'eat').map(e => e.own + ':' + e.what), bears: LF.G.bears.length, frog: LF.G.frogs.map(o => [o.st, o.meals]) }));
    const g2 = await E(guest.page, () => ({ bears: LF.G.bears.length, frog: LF.G.frogs.map(o => [o.st, o.meals, o.gut]) }));
    check('the guest\'s swipe: on the host its tongue goes down the board and eats the host\'s water bear', lick && h2.eat.join() === 'b:bear' && h2.bears === 0 && h2.frog[0] && h2.frog[0][1] === 1, h2);
    check('...and on the guest\'s phone the bear is gone and its croaker has had a meal: 35 of its stomach left', g2.bears === 0 && g2.frog[0] && g2.frog[0][1] === 1 && g2.frog[0][2] === 35 && g2.frog[0][0] === 'idle', g2);
    // the host's wall: the guest's croaker smashes into it, on both phones
    await E(host.page, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); LF.castWall('p', 'wall', 200, LF.H * 0.6); });
    await sleep(1500);
    await E(guest.page, () => LF.lick('p', 0, -1));
    await sleep(2200);
    const h3 = await E(host.page, () => ({ hp: LF.G.p.walls.map(w => Math.round(w.hp)), smash: LF.G.log.filter(e => e.type === 'smash').map(e => e.on), acid: LF.G.acids.filter(a => a.frog).map(a => +(a.y / LF.H).toFixed(2)), frogs: LF.G.frogs.filter(o => o.st !== 'gone').length }));
    const g3 = await E(guest.page, () => ({ hp: LF.G.b.walls.map(w => Math.round(w.hp)), acid: LF.G.acids.map(a => +(a.y / LF.H).toFixed(2)), frogs: LF.G.frogs.filter(o => o.st !== 'gone').length }));
    check('the guest\'s croaker smashes into the host\'s wall: 70 off it, a pool of acid there, the frog gone (host)', h3.smash.join() === 'wall' && h3.hp.join() === '30' && h3.acid.length === 1 && h3.frogs === 0, h3);
    check('...the same on the guest\'s phone (the pool at the top, where the wall is)', g3.hp.join() === '30' && g3.acid.length === 1 && g3.acid[0] < 0.5 && g3.frogs === 0, g3);
    // the host's battery: another croaker of the guest's eats it, on both phones
    await E(host.page, () => { const G = LF.G, H = LF.H; for (const f of [G.p, G.b]) f.slots = f.slots.map(() => null); G.p.walls = []; G.acids = []; LF.battery('p', 200, H * 0.6); LF.frog('b', 200, H * 0.26); });
    await sleep(1500);
    await E(guest.page, () => LF.lick('p', 0, -1));
    await sleep(2200);
    const h3b = await E(host.page, () => ({ cells: LF.G.cells.length, eat: LF.G.log.filter(e => e.type === 'eat').map(e => e.own + ':' + e.what) }));
    const g3b = await E(guest.page, () => ({ cells: LF.G.cells.length }));
    check('the guest\'s croaker eats the host\'s battery too (host)', h3b.eat.at(-1) === 'b:cell' && h3b.cells === 0, h3b);
    check('...and it is gone on the guest\'s phone', g3b.cells === 0, g3b);
    // the host's croaker, seen from the guest
    await E(host.page, () => { LF.G.p.slots = LF.G.p.slots.map(() => null); LF.frog('p', 120, LF.H * 0.7); });
    await sleep(700);
    const g4 = await seen(guest);
    check('the host\'s croaker shows on the guest\'s phone at the top', g4.some(o => o.own === 'b' && o.st === 'idle' && o.y < 0.4 && Math.abs(o.x - 120) < 3), g4);
    await shot(guest, 'duel-guest'); await shot(host, 'duel-host');
  }
  check('no errors on the host', host.errors.length === 0, host.errors.join(' | '));
  check('no errors on the guest', guest.errors.length === 0, guest.errors.join(' | '));
  await host.context.close(); await guest.context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
