// Headless checks for the Acid Crawler eating a Lithium Battery: it stops to eat one in its lane (either side's), walks on charged as a battery on legs
// (its charge radius and shock with it), discharges like a battery wherever ionized water comes into reach, is never shocked itself, shorts out into
// the far end, fizzles when a star cuts it, and all of it shows on the other phone in a live duel. Chrome headless shell, no windows.
// Usage: node tests/crawler-battery.test.mjs [path/to/index.html] [screenshotDir]   (ONLY=2,3 runs just those sections; PLAYWRIGHT_CORE=… points at playwright-core)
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

// ---------- 1. it eats a battery in its lane, and walks on charged ----------
if (want(1)) {
  const t = await arena(OWNED());
  await fresh(t);
  const a = await E(t.page, () => {
    const G = LF.G, H = LF.H; LF.battery('p', 200, H * 0.7); const b = G.cells[0], want = { r: b.r, dmg: b.dmg };
    LF.crawl('p', 200, H * 0.86);
    const seen = []; let t = 0, sip = null, ch = null, text = [];
    while (t < 7) { LF.step(1 / 30); t += 1 / 30; const c = G.crawlers[0]; if (!c) break; const s = c.st + (c.volt ? '+volt' : ''); if (seen[seen.length - 1] !== s) seen.push(s); if (c.st === 'cell' && sip == null) sip = t; if (c.volt && ch == null) { ch = t; text = G.texts.map(x => x.s); } }
    const c = G.crawlers[0];
    return { seen, cells: G.cells.length, volt: c && c.volt, want, eat: sip != null && ch != null ? +(ch - sip).toFixed(2) : null, st: c && c.st, text, log: G.log.filter(e => e.type === 'charged').map(e => ({ own: e.own, of: e.of })) };
  });
  check('your crawler walks into your own battery and stops to eat it', a.seen.join() === 'crawl,cell,crawl+volt', a.seen);
  check('eating it takes 1.5 s, 33 of its 50 health a second: the battery is gone, and the crawler walks on charged', a.eat >= 1.45 && a.eat <= 1.65 && a.cells === 0 && a.st === 'crawl' && !!a.volt, { eat: a.eat, cells: a.cells, st: a.st });
  check('it carries that battery\'s charge radius and shock', a.volt && a.volt.r === a.want.r && a.volt.dmg === a.want.dmg, { volt: a.volt, want: a.want });
  check('"Charged!"', a.text.includes('Charged!') && a.log.length === 1 && a.log[0].of === 'p', { text: a.text, log: a.log });
  await shot(t, 'crawler-charged');

  await fresh(t);
  const b = await E(t.page, () => { const G = LF.G, H = LF.H; LF.battery('b', 150, H * 0.3); LF.crawl('p', 150, H * 0.7); let t = 0; while (t < 12 && !G.crawlers.some(c => c.volt)) { LF.step(0.05); t += 0.05; } const c = G.crawlers[0]; return { volt: !!(c && c.volt), own: c && c.own, cells: G.cells.length, of: (G.log.find(e => e.type === 'charged') || {}).of }; });
  check('it eats their battery too, and the charge is yours now', b.volt && b.own === 'p' && b.of === 'b' && b.cells === 0, b);

  await fresh(t);
  const lane = await E(t.page, () => { const G = LF.G, H = LF.H; LF.battery('p', 120, H * 0.7); LF.crawl('p', 200, H * 0.86); LF.step(4); return { cells: G.cells.length, volt: G.crawlers.some(c => c.volt), sip: G.log.some(e => e.type === 'sip') }; });
  check('a battery out of its lane is left alone', lane.cells === 1 && !lane.volt && !lane.sip, lane);

  await fresh(t);
  const two = await E(t.page, () => { const G = LF.G, H = LF.H; LF.battery('p', 200, H * 0.8); G.p.slots = G.p.slots.map(() => null); LF.battery('p', 200, H * 0.62); LF.crawl('p', 200, H * 0.9); LF.step(8); const c = G.crawlers[0]; return { cells: G.cells.length, sips: G.log.filter(e => e.type === 'sip').length, y: c && +(c.y / H).toFixed(2), volt: !!(c && c.volt) }; });
  check('a charged crawler walks on past another battery: one is all it carries', two.cells === 1 && two.sips === 1 && two.volt && two.y < 0.6, two);

  await fresh(t);
  const share = await E(t.page, () => { const G = LF.G, H = LF.H; LF.battery('p', 200, H * 0.7); LF.crawl('p', 200, H * 0.8); G.p.slots = G.p.slots.map(() => null); LF.crawl('p', 203, H * 0.88); LF.step(5); return { sips: G.log.filter(e => e.type === 'sip').length, volts: G.crawlers.filter(c => c.volt).length, n: G.crawlers.length }; });
  check('two crawlers, one battery: only the first one gets it', share.sips === 1 && share.volts === 1 && share.n === 2, share);
  check('no errors (eating)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 2. it acts like a battery: discharges in ionized water wherever it walks, and is never shocked ----------
if (want(2)) {
  const t = await arena(OWNED());
  await fresh(t, 5);
  const d = await E(t.page, () => {
    const G = LF.G, H = LF.H;
    LF.bear('p', 20, H * 0.58); LF.send('p', 1, 0);   // your bear walks across the arena: a line of water
    let t = 0; while (G.bears.length && t < 14) { LF.step(0.1); t += 0.1; }
    const n = G.puds.length; LF.ionize(200, H * 0.58);
    G.p.slots = G.p.slots.map(() => null);
    LF.battery('p', 120, H * 0.86); LF.crawl('p', 120, H * 0.95);   // far from the water: the battery itself never reaches it
    const quiet = G.log.some(e => e.type === 'discharge');
    t = 0; let star = false; while (!G.log.some(e => e.type === 'discharge') && t < 12) { LF.step(1 / 30); t += 1 / 30; if (!star && G.crawlers.some(q => q.volt)) star = LF.cast('p', 'spear', 225, H * 0.62); }   // once it is charged (the far end of the trail has dried by then), a star waiting by the water, a long way from the battery
    const dc = G.log.find(e => e.type === 'discharge'), c = G.crawlers[0];
    return { n, quiet, dc, ion: G.puds.filter(q => q.ion).length, me: c && { volt: !!c.volt, st: c.st }, stars: G.shots.length, text: G.texts.map(x => x.s), shock: G.log.filter(e => e.type === 'shock').map(e => e.what) };
  });
  check('ionized water, a battery out of its reach: nothing happens yet', d.n > 20 && !d.quiet, { n: d.n, quiet: d.quiet });
  check('the charged crawler walks up to the water and discharges it, like a battery', d.dc && d.dc.walk === true && d.dc.own === 'p' && d.text.includes('Discharge!') && d.ion === 0, { dc: d.dc, ion: d.ion });
  check('the shock destroys what is near that water (the waiting star)', d.shock.includes('shot') && d.stars === 0, d.shock);
  check('it is a battery, so it is never shocked: it walks on, its charge spent by the discharge', d.me && !d.me.volt && d.me.st === 'crawl' && !d.shock.includes('crawler'), d.me);
  await shot(t, 'crawler-discharge');

  const again = await E(t.page, () => {   // the same water ionized again, the crawler beside it: its charge was spent, so nothing discharges
    const G = LF.G, H = LF.H, c = G.crawlers[0]; LF.battery('b', 300, H * 0.45); LF.step(0.1);
    const n0 = G.log.filter(e => e.type === 'discharge').length; LF.ionize(200, H * 0.58); LF.step(0.1);
    const ds = G.log.filter(e => e.type === 'discharge').slice(n0);
    return { ds: ds.map(e => ({ walk: e.walk, own: e.own, hits: e.hits })), volt: !!(c && c.volt) };
  });
  check('a second ionizing: the spent crawler doesn\'t discharge again', again.ds.length === 0 && !again.volt, again);
  check('no errors (discharge)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 3. at the far end it shorts out; a star that cuts it only fizzles it ----------
if (want(3)) {
  const t = await arena(OWNED());
  await fresh(t);
  const end = await E(t.page, () => {
    const G = LF.G, H = LF.H, hp0 = G.b.hp; LF.battery('p', 200, H * 0.8); LF.crawl('p', 200, H * 0.9);
    let t = 0; while (G.crawlers.length && t < 20) { LF.step(0.05); t += 0.05; }
    const hp1 = G.b.hp, ar = G.log.find(e => e.type === 'arrive'), text = G.texts.map(x => x.s);
    LF.step(2.5); const hp2 = G.b.hp;   // (its acid by their robot gone)
    G.p.slots = G.p.slots.map(() => null); LF.crawl('p', 100, H * 0.9);   // an empty one, for comparison
    t = 0; while (G.crawlers.length && t < 20) { LF.step(0.05); t += 0.05; }
    return { hit: hp0 - hp1, bite: hp2 - G.b.hp, ar, text, blast: LF.CARDS.crawler.lv[0] };
  });
  check('a charged crawler that reaches their end shorts out into it: a full crawler\'s blast (double: it walked up the middle, into their robot)', end.ar && end.ar.volt === true && end.hit === 2 * end.blast && end.text.includes('Short circuit!'), end);
  check('...an empty one does only its 10', end.bite === 10, { bite: end.bite });
  await fresh(t);
  const cut = await E(t.page, () => {
    const G = LF.G, H = LF.H; LF.battery('b', 200, H * 0.3); LF.crawl('b', 200, H * 0.12);
    let t = 0; while (!G.crawlers.some(c => c.volt) && t < 8) { LF.step(0.05); t += 0.05; }
    const v = G.crawlers.some(c => c.volt); for (const c of G.crawlers) c.hp = 50;   // (worn, so one star breaks it)
    LF.shoot('p', 200, H * 0.8); t = 0; while (G.crawlers.length && t < 5) { LF.step(0.05); t += 0.05; }
    return { v, gone: !G.crawlers.length, log: G.log.filter(e => ['pop', 'discharge', 'shock'].includes(e.type)).map(e => e.type), hp: [G.p.hp, G.b.hp] };
  });
  check('a star breaks a charged crawler: it bursts and its battery fizzles out, no shock', cut.v && cut.gone && cut.log.join() === 'pop' && cut.hp[0] === 250 && cut.hp[1] === 250, cut);
  check('no errors (ends)', t.errors.length === 0, t.errors.join(' | '));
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
    await E(guest.page, () => LF.battery('p', 200, LF.H * 0.86));   // the guest's battery, near the guest's end
    await sleep(500);
    await E(host.page, () => LF.crawl('p', 200, LF.H * 0.7));      // the host's crawler walks at it
    await host.page.waitForFunction(() => LF.G.crawlers.some(c => c.st === 'cell'), null, { timeout: 12000 }).catch(() => {});
    await sleep(300);
    const g1 = await E(guest.page, () => ({ st: LF.G.crawlers.map(c => c.st), cells: LF.G.cells.length, hp: LF.G.cells.map(b => +(b.hp / b.max).toFixed(2)), left: LF.G.crawlers.map(c => LF.eatLeft(c)) }));
    check('the guest sees the host\'s crawler eating its battery', g1.st.includes('cell') && g1.cells === 1, g1);
    check('...its health going, bite by bite, and as long to go as that says', g1.hp[0] > 0 && g1.hp[0] < 0.97 && Math.abs(g1.left[0] - g1.hp[0] * 50 / 33) < 0.1, g1);
    await host.page.waitForFunction(() => LF.G.crawlers.some(c => c.volt), null, { timeout: 4000 }).catch(() => {});
    await sleep(500);
    const g2 = await E(guest.page, () => ({ volt: LF.G.crawlers.map(c => c.volt && c.volt.r), cells: LF.G.cells.length, text: LF.G.texts.map(x => x.s) }));
    check('...then the battery gone and the crawler charged, its radius with it: "Charged!"', g2.cells === 0 && g2.volt.length === 1 && g2.volt[0] === 70 && g2.text.includes('Charged!'), g2);
    await shot(guest, 'crawler-battery-guest');
    await guest.page.waitForFunction(() => LF.G.texts.some(x => x.s === 'Short circuit!'), null, { timeout: 6000 }).catch(() => {});
    const g3 = await E(guest.page, () => ({ text: LF.G.texts.map(x => x.s), hp: LF.G.p.hp, n: LF.G.crawlers.length }));
    check('it reaches the guest\'s end and shorts out there: the guest sees it and takes the blast (double, into the guest\'s robot)', g3.text.includes('Short circuit!') && [0, 3, 6, 9].includes(250 - 120 - g3.hp) && g3.n === 0, g3);   // (its little acid there may have stung already)
    // one that hasn't eaten, broken by a star: its small burst and its acid, the same on both phones
    for (const t of [host, guest]) await t.page.waitForFunction(() => !LF.G.acids.length, null, { timeout: 15000 });   // (the last one's acid gone first)
    await E(host.page, () => { const G = LF.G; G.p.slots = G.p.slots.map(() => null); LF.crawl('b', 120, LF.H * 0.4); LF.shoot('p', 120, LF.H * 0.7); });
    await host.page.waitForFunction(() => LF.G.acids.length, null, { timeout: 5000 }).catch(() => {});
    await guest.page.waitForFunction(() => LF.G.acids.length, null, { timeout: 2000 }).catch(() => {});
    const [ha, ga] = await Promise.all([host, guest].map(t => E(t.page, () => ({ r: LF.G.acids.map(a => Math.round(a.r)), zone: LF.G.acids.map(a => +a.zone.toFixed(2)), text: LF.G.texts.map(x => x.s).includes('Popped!') }))));
    check('an empty crawler broken by a star bursts small on both phones', ha.r.length === 1 && ha.r[0] < 40 && ha.r.join() === ga.r.join() && ha.zone.join() === ga.zone.join() && ha.text && ga.text, { ha, ga });
  }
  {                                 // what stands in acid melts on both phones, either side's (tests/crawler-acid)
    await E(host.page, () => { const G = LF.G, y = LF.H * 0.6; G.acids = []; LF.makeOne(G.p, 'mirror', 110, y); LF.makeOne(G.b, 'battery', 110, LF.H * 0.4); });
    const up = await guest.page.waitForFunction(() => LF.G.mirrors.length === 1 && LF.G.cells.length === 1, null, { timeout: 6000 }).then(() => true, () => false);
    await E(host.page, () => { const G = LF.G; for (const y of [0.6, 0.4]) G.acids.push({ id: G.nid++, own: 'b', x: 110, y: LF.H * y, sx: 110, sy: LF.H * y, t: 0, fly: 0, zone: 6, r: 40, landed: true, crawl: true }); });
    const gone = await guest.page.waitForFunction(() => !LF.G.mirrors.length && !LF.G.cells.length && LF.G.acids.length === 2, null, { timeout: 6000 }).then(() => true, () => false), h = await E(host.page, () => [LF.G.mirrors.length, LF.G.cells.length]);
    check('what stands in acid melts on both phones', up && gone && h.join() === '0,0', { up, gone, h });
  }
  check('no errors on the host', host.errors.length === 0, host.errors.join(' | '));
  check('no errors on the guest', guest.errors.length === 0, guest.errors.join(' | '));
  await host.context.close(); await guest.context.close();
}

console.log(`\n${pass} passed, ${fail} failed`);
await browser.close();
process.exit(fail ? 1 : 0);
