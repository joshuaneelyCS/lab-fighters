// Headless checks that a duel with a friend gives both players every card: a brand-new player who opens an invite link (on
// the website, with nothing built yet) and a host who has built only stars and walls can both draw a battery, a laser and a
// mirror, and each shows on the other phone. Each robot wears its player's colour on both phones. Outside such a duel (practice), cards you haven't built stay locked.
// Chrome headless shell, two phones joined through a stand-in for PeerJS, no windows.
// Usage: node tests/friend-cards.test.mjs [path/to/index.html]   (PLAYWRIGHT_CORE=… points at playwright-core)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || '/Users/joshuaneely/Desktop/umigo-2.0/node_modules/playwright-core');
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.resolve(process.argv[2] || new URL('../index.html', import.meta.url).pathname);
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true });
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
  await sleep(250);
  return { context, page, errors };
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
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery'];
const all = v => Object.fromEntries(KS.map(k => [k, v]));
const BASIC = () => Object.assign({ v: 7, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false,   // past training, but only stars and walls built
  mats: { Na: 0, Cl: 0, Si: 0, O: 0, H: 0, F: 0, C: 0, Ag: 0, Li: 0 }, copies: all(0), lvl: all(1), bp: all(0) }, { own: Object.assign(all(0), { spear: 1, wall: 1 }) });
const strokes = () => {             // a lightning bolt, an M and an L (its corner inside the battery's ring) in arena units, on your half
  const seg = pts => pts.flatMap((p, i, a) => i ? Array.from({ length: 8 }, (_, k) => ({ x: a[i - 1].x + (p.x - a[i - 1].x) * (k + 1) / 8, y: a[i - 1].y + (p.y - a[i - 1].y) * (k + 1) / 8 })) : [p]);
  window.ST = {
    bolt: (x, y) => seg([{ x: x + 13, y: y - 27 }, { x: x - 7, y: y + 2 }, { x: x + 7, y: y - 2 }, { x: x - 13, y: y + 27 }]),
    M: (x, y, s = 60) => seg([{ x: x - s / 2, y: y + s / 3 }, { x: x - s / 4, y: y - s / 3 }, { x, y: y + s / 6 }, { x: x + s / 4, y: y - s / 3 }, { x: x + s / 2, y: y + s / 3 }]),
    L: c => seg([{ x: c.x - 10, y: c.y - 70 }, { x: c.x - 10, y: c.y - 20 }, { x: c.x + 40, y: c.y - 20 }])
  };
};
const mine = (p, s) => E(p, s => ({ cells: LF.G.cells.filter(o => o.own === s).length, lasers: LF.G.lasers.filter(o => o.own === s).length, mirrors: LF.G.mirrors.filter(o => o.own === s).length }), s);

// ---------- 1. practice: a card you haven't built makes nothing ----------
{
  const t = await open(BASIC());
  await tap(t, '.nv[data-go="social"]'); await sleep(400); await tap(t, '#socS [data-act="practice"]');
  await t.page.waitForFunction(() => LF.scr === 'arena' && LF.G && !(LF.G.gate > 0) && LF.G.phase === 'play', null, { timeout: 9000 });
  await E(t.page, strokes);
  const r = await E(t.page, () => { LF.bot(false); const s = n => { LF.G.p.slots = LF.G.p.slots.map(() => null); }; s(); LF.release(ST.bolt(200, LF.H * 0.82)); s(); LF.release(ST.M(200, LF.H * 0.64)); return { cells: LF.G.cells.length, mirrors: LF.G.mirrors.length, role: LF.net.role }; });
  check('practice (no friend): a lightning bolt and an M you haven\'t built make nothing', r.cells === 0 && r.mirrors === 0 && !r.role, r);
  check('no page errors (practice)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 2. an invite-link duel: a brand-new guest and a stars-and-walls host both get every card ----------
{
  const host = await open(BASIC(), { peer: true });
  await tap(host, '.nv[data-go="social"]'); await sleep(400); await tap(host, '#socS [data-act="duel"]');
  await host.page.waitForFunction(() => LF.net.state === 'link' && !document.getElementById('link').hidden, null, { timeout: 5000 });
  await host.page.fill('#lnName', 'Hosty'); await tap(host, '#lnGo');
  await host.page.waitForFunction(() => LF.link.state === 'waiting', null, { timeout: 5000 });
  const code = await E(host.page, () => LF.link.code);
  const guest = await open(null, { peer: true, query: '?duel=' + code });   // a first visit: nothing saved, nothing built
  const fresh = await E(guest.page, () => Object.keys(LF.ob.own).filter(k => LF.ob.own[k]));
  check('the guest is a first visit with only stars and walls', fresh.join() === 'spear,wall', fresh);
  await guest.page.waitForFunction(() => LF.net.state === 'link' && !document.getElementById('link').hidden, null, { timeout: 5000 });
  await E(host.page, () => { LFLooks.all(LFProgress.pro); LFProgress.setSkin('blue'); }); await E(guest.page, () => { LFLooks.all(LFProgress.pro); LFProgress.setSkin('yellow'); });
  await guest.page.fill('#lnName', 'Guesty'); await tap(guest, '#lnGo');
  let ok = true;
  try {
    await host.page.waitForFunction(() => LF.net.role === 'host' && LF.G.phase === 'play', null, { timeout: 12000 });
    await guest.page.waitForFunction(() => LF.net.role === 'guest' && LF.G.phase === 'play', null, { timeout: 6000 });
    await Promise.all([host.page, guest.page].map(p => p.waitForFunction(() => !(LF.G.gate > 0), null, { timeout: 9000 })));
  } catch (err) { ok = false; }
  check('two headless phones join a link duel', ok, await E(guest.page, () => ({ scr: LF.scr, role: LF.net.role, mode: LF.net.mode, phase: LF.G && LF.G.phase })));
  if (ok) {
    const worn = t => E(t.page, () => Object.fromEntries(Object.entries(LF.suits()).map(([k, s]) => [k, LF_CONFIG.skins.find(c => JSON.stringify(LFAvatar.suit(c.id)) === JSON.stringify(s)).id])));
    const wh = await worn(host), wg = await worn(guest);
    check('each robot wears its player\'s colour on both phones', wh.me === 'blue' && wh.foe === 'yellow' && wg.me === 'yellow' && wg.foe === 'blue', [wh, wg]);
    await E(host.page, () => LF.bot(false));
    for (const p of [host.page, guest.page]) await E(p, strokes);
    const draw = async (t, x) => {    // a battery, then a mirror, then a laser by the battery: the real drawing path
      await E(t.page, x => { LF.release(ST.bolt(x, LF.H * 0.84)); }, x); await sleep(500);
      await E(t.page, x => { LF.release(ST.M(x, LF.H * 0.62)); }, x); await sleep(500);
      return E(t.page, () => { const c = LF.G.cells.filter(o => o.own === 'p').pop(); if (c) LF.release(ST.L(c)); return !!c; });
    };
    const gc = await draw(guest, 120);
    await sleep(1200);
    const g = await mine(guest.page, 'p'), gh = await mine(host.page, 'b');
    check('the brand-new guest draws a battery, a mirror and a laser', gc && g.cells === 1 && g.mirrors === 1 && g.lasers === 1, g);
    check('...and they reach the host', gh.cells === 1 && gh.mirrors === 1 && gh.lasers === 1, gh);
    const hc = await draw(host, 280);
    await sleep(1200);
    const h = await mine(host.page, 'p'), hg = await mine(guest.page, 'b');
    check('the host, who built only stars and walls, draws them too', hc && h.cells === 1 && h.mirrors === 1 && h.lasers === 1, h);
    check('...and they reach the guest', hg.cells === 1 && hg.mirrors === 1 && hg.lasers === 1, hg);
    const own = await E(guest.page, () => Object.keys(LF.ob.own).filter(k => LF.ob.own[k]));
    check('the duel builds nothing for the guest: their own cards stay stars and walls', own.join() === 'spear,wall', own);
  }
  check('no page errors (duel)', host.errors.length === 0 && guest.errors.length === 0, host.errors.concat(guest.errors).join(' | '));
  await host.context.close(); await guest.context.close();
}

console.log(`\n${pass} passed, ${fail} failed`);
await browser.close();
process.exit(fail ? 1 : 0);
