// Headless checks for what you can play right now, and why something won't play (the owner, 2026-12-30: "when you play cards, it's hard to really tell or know when cooldowns are ... I'll play cards and then
// it won't work, and I'll be like, why doesn't it work?"; 2027-01-01: "still not completely clear ... I thought I still had some cards left and I didn't"). Your six cards (ready, or waiting with the seconds), your three uses beside your robot (#uses), and the plate that says why a drawing came to nothing (#nope):
// each state, each refusal by a real finger, the Sandbox, training, a live duel, and that all of it fits on an iPhone and an iPad. Chrome headless shell, no windows.
// Usage: node tests/ready.test.mjs [path/to/index.html] [screenshotDir]   (ONLY=1,3 runs just those sections)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import { levelOne } from './level-one.mjs';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || '/Users/joshuaneely/Desktop/umigo-2.0/node_modules/playwright-core');
const EXE = path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.resolve(process.argv[2] || new URL('../index.html', import.meta.url).pathname), SHOTS = process.argv[3];
let pass = 0, fail = 0;
const ONLY = (process.env.ONLY || '').split(',').filter(Boolean).map(Number), want = n => !ONLY.length || ONLY.includes(n);
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: process.env.CHROME_SHELL || EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog', 'well', 'puffs', 'fungus', 'tree', 'slime', 'springtail', 'crayon', 'octo', 'duplicator', 'bulb'];
const all = v => Object.fromEntries(KS.map(k => [k, v]));
const DECK = ['wall', 'spear', 'crawler', 'hand', 'ball', 'battery'];
const OB = { v: 9, clr: 1, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: {}, copies: all(0), lvl: all(1), own: all(1), bp: all(1), deck: DECK };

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

async function phone({ viewport = { width: 390, height: 844 }, query = '', peer = false } = {}) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1, isMobile: viewport.width < 700, hasTouch: true });
  await context.addInitScript(levelOne);
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());   // offline: no web fonts, no PeerJS
  if (peer) {
    await context.exposeBinding('__bridge', async ({ page }, type, a, b) => {
      if (type === 'reg') { PEERS[a] = page; return; }
      if (type === 'connect') { const other = PEERS[b]; if (!other) return; LINKED.set(page, other); LINKED.set(other, page); await other.evaluate(f => window.__in(f), a); await Promise.all([page.evaluate(() => window.__open()), other.evaluate(() => window.__open())]); return; }
      if (type === 'send') { const other = LINKED.get(page); if (other) other.evaluate(s => window.__data(s), a).catch(() => {}); }
    });
    await context.addInitScript(FAKE_PEER);
  }
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob: s, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000, claimed: { lab1: 1 } } })); } }, OB);
  await page.goto(pathToFileURL(FILE).href + query);
  await page.waitForFunction(() => window.LF && window.LF.G);
  const cdp = await context.newCDPSession(page), E = (fn, arg) => page.evaluate(fn, arg);
  await E(DECK => {
    // a match with nobody playing against you, its clock moved by hand. cool: what is cooling, with this many seconds left
    window.go = (deck = DECK) => { LFUI.H.practice(); LF.reset(3); LF.manual(true); LF.bot(false); const G = LF.G; G.bot.sk = null; G.wait = 0; G.phase = 'play'; G.gate = 0; G.gdown = 9; G.clock = 100; G.p.deck = deck.slice(); LF.showScr('arena'); LF.step(0); return G; };
    window.cool = o => { const L = Object.entries(o); LF.G.p.slots = LF.G.p.slots.map((_, i) => L[i] ? { card: L[i][0], t: L[i][1], dur: Math.max(L[i][1], LF.cdOf(L[i][0])) } : null); LF.step(0); };
    const vis = e => !e.hidden && !!e.offsetWidth && getComputedStyle(e).visibility !== 'hidden';
    window.see = () => { const G = LF.G, u = document.getElementById('uses'), n = document.getElementById('nope'), at = [...document.querySelectorAll('#slotsYou .slot')];
      return {
        uses: vis(u) ? [...u.children].map(e => e.classList.contains('on') ? 'on' : e.textContent || '-').join(' ') : 'none', fill: [...u.children].map(e => +e.querySelector('s').style.getPropertyValue('--p')), red: u.classList.contains('no'), label: u.getAttribute('aria-label'),
        cards: Object.fromEntries(at.map((e, i) => [G.p.deck[i] || 'empty' + i, e.classList.contains('on') ? 'cool' + e.querySelector('b').textContent : e.classList.contains('shut') ? [...e.classList].filter(c => /^(full|myc|tree|off)$/.test(c)).join() + e.querySelector('b').textContent : e.classList.contains('has') ? 'ready' : 'none'])),
        lit: at.map((e, i) => e.parentElement.querySelector('.sy') && !e.parentElement.classList.contains('dim') ? G.p.deck[i] : null).filter(Boolean),
        plate: n.classList.contains('on') ? { why: n.dataset.why, text: n.textContent.trim(), pic: n.querySelector('.np-u') ? 'uses' : n.querySelector('.np-c') ? 'card' : n.querySelector('.np-s') ? 'shape' : '' } : null,
        ink: G.inks.filter(q => q.mode === 'no').length, log: G.log.slice(-1)[0] }; };
  }, DECK);
  // a real finger draws k's shape round (x, y): x in the arena's units, y a share of its height
  const touch = async (type, q) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: q ? [{ x: q[0], y: q[1] }] : [] });
  const line = async P => { for (const [i, q] of P.entries()) await touch(i ? 'touchMove' : 'touchStart', q); await touch('touchEnd'); };
  const put = pts => E(L => { return L.map(q => q.map(o => { const r = document.getElementById('cv').getBoundingClientRect(), s = LF.toScreen(o.x, o.y); return [r.left + (s.x ?? s[0]) - (LF.toScreen.page === false ? 0 : r.left), r.top + (s.y ?? s[1]) - (LF.toScreen.page === false ? 0 : r.top)]; })); }, pts);
  const draw = async (k, x = 200, y = 0.72, w = 90) => { for (const q of await put(await E(([k, x, y, w]) => LF.pen(k, x, y * LF.H, w).map(q => q.filter((_, i) => q.length < 40 || i % 5 === 0 || i === q.length - 1)), [k, x, y, w]))) await line(q); await E(() => LF.step(0)); return E(() => see()); };
  const drag = async (x, y, x2, y2) => { const H = await E(() => LF.H); await line((await put([Array.from({ length: 9 }, (_, i) => ({ x: x + (x2 - x) * i / 8, y: (y + (y2 - y) * i / 8) * H }))]))[0]); await E(() => LF.step(0)); return E(() => see()); };
  return { context, page, cdp, errors, E, draw, drag, touch, put, tap: (x, y) => drag(x, y, x, y) };
}
async function tap(t, sel) {
  const r = await t.E(s => { const e = document.querySelector(s); if (!e) return null; e.scrollIntoView({ block: 'center', behavior: 'instant' }); const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }, sel);
  if (!r) throw new Error('no ' + sel);
  await sleep(30); await t.page.touchscreen.tap(r.x, r.y);
}
const done = async (t, name) => { check(name + ': no script errors', !t.errors.length, t.errors.slice(0, 3)); await t.context.close(); };
const parts = [];

// ---------- 1. each state: your six cards and your three uses ----------
if (want(1)) parts.push(async () => {
  const t = await phone(), E = t.E;
  await E(() => { go(); }); await t.page.waitForFunction(() => document.getElementById('uses').offsetWidth > 0, null, { timeout: 5000 });   // (its page comes in)
  let r = await E(() => see());
  check('everything ready: three uses, every card, every shape lit', r.uses === 'on on on' && Object.values(r.cards).every(v => v === 'ready') && r.lit.length === 6 && !r.plate, r);
  r = await E(() => { cool({ spear: 6 }); return see(); });
  check('one cooling: its seconds on it and its shape out, the other five still ready; one use taken, the same seconds on it', r.uses === 'on on 6' && r.cards.spear === 'cool6' && r.lit.length === 5 && !r.lit.includes('spear'), r);
  r = await E(() => { cool({ spear: 6, wall: 3, ball: 4.4 }); return see(); });
  const held = ['crawler', 'hand', 'battery'];
  check('all three in use: the three cooling show their own seconds, the other three the seconds till the next use, and no shape is lit', r.cards.spear === 'cool6' && r.cards.wall === 'cool3' && r.cards.ball === 'cool5' && held.every(k => r.cards[k] === 'full3') && !r.lit.length, r);
  check('...and the uses say when the next one comes back: the soonest first, and only its seconds', r.uses === '3 - -' && r.fill[0] > r.fill[1] - 1 && r.label === '0 of 3 uses ready, the next in 3 s', r);
  const looks = () => E(() => [...document.querySelectorAll('#slotsYou .slot')].map(e => { const cs = q => getComputedStyle(e.querySelector(q)), on = q => cs(q).display !== 'none'; return { art: on('.sl-art'), dark: on('.sl-dim'), num: on('b') && !!e.textContent, f: cs('.sl-art').filter + cs('.sl-art').opacity + cs('.sl-in').filter, rim: getComputedStyle(e, '::before').backgroundImage.slice(0, 5) }; }));
  const full = await looks(); await E(() => cool({ spear: 6 })); const one = await looks();
  check('...all six look the same: small, dark, a number, not one of them bright', full.every(q => !q.art && q.dark && q.num && q.rim === 'conic') && new Set(full.map(q => q.f)).size === 1, full);
  check('...and there are only two looks: five bright without a number, the one cooling as those were', one.filter(q => q.art && !q.dark && !q.num && q.rim === 'linea').length === 5 && one.filter(q => !q.art && q.dark && q.num && q.rim === 'conic').length === 1, one);
  check('the bright card never has a filter put on or taken off: the iPhone keeps the old one, and cards stayed grey for the rest of the match (the owner, 2027-01-01)', one.every((q, i) => q.f === full[i].f), [one[0].f, full[0].f]);
  r = await E(() => { const L = o => { cool(o); return ['#uses', '#slotsYou'].map(q => document.querySelector(q).classList.contains('last')).join() + getComputedStyle(document.querySelector('#slotsYou .sy')).getPropertyValue('--go'); }; return [L({}), L({ spear: 6 }), L({ spear: 6, wall: 3 }), L({ spear: 6, wall: 3, ball: 4.4 })]; });
  check('one use left: the uses and the cards are lit yellow, both; with two or three, green', r[0] === r[1] && /^true,true/.test(r[2]) && r[2].slice(9) !== r[0].slice(11) && /^false,false/.test(r[3]), r);
  r = await E(() => { LF.step(1.5); const a = see(); LF.step(1.6); return [a, see()]; });
  check('it counts down as time goes by', r[0].uses === '2 - -' && r[0].cards.wall === 'cool2', r[0]);
  check('...and the moment the first has cooled down, a use is back and all the others can be drawn again', r[1].uses.startsWith('on ') && r[1].cards.wall === 'ready' && held.every(k => r[1].cards[k] === 'ready') && r[1].lit.length === 4, r[1]);
  r = await E(() => { const n = []; navigator.vibrate = ms => { n.push(ms); return true; }; go(); cool({ spear: 6, wall: 1, ball: 2 }); n.length = 0; LF.step(1.2); const a = n.length; LF.step(1); return [a, n.length]; });
  check('...with one light tap in the hand: for the first one back, not for the next', r[0] <= 1 && r[1] === r[0], r);
  r = await E(() => { go(); const out = []; for (const k of ['spear', 'wall', 'ball']) { if (k === 'wall') LF.castWall('p', 'wall', 200, LF.H * 0.7); else LF.cast('p', k, 100, LF.H * 0.85); LF.step(0); out.push(see().uses); } return { out, slots: LF.G.p.slots.map(o => o && o.card) }; });
  check('making one takes one use, one at a time, until none is left', r.out[0].startsWith('on on ') && /^on \d/.test(r.out[1]) && /^\d+ - -$/.test(r.out[2]), r);
  r = await E(() => { const G = go(); G.clock0 = 120; G.clock = LF.C.late + 0.2; cool({ spear: 6, wall: 3, ball: 9 }); const a = see().uses; LF.step(0.5); const b = see(); return { a, b: b.uses, card: b.cards.wall, k: LF.C.cdLate / LF.C.cdEarly }; });
  check('the last minute makes cooldowns quicker: the uses and the cards say so at once, and the same', r.a === '3 - -' && r.k < 1 && r.b === `${Math.ceil((3 - 0.2) * r.k - 0.3)} - -` && r.card === 'cool' + r.b[0], r);
  // the same three uses whatever is in your deck; a Mimic Octopus keeps its one, its clock standing still, till it has copied something
  r = await E(() => { go(['wall', 'spear', 'octo', 'hand', 'ball', 'battery']); LF.cast('p', 'octo', 200, LF.H * 0.7); LF.step(0); const a = see(); LF.G.p.slots[1] = { card: 'spear', t: 5, dur: 7 }; LF.G.p.slots[2] = { card: 'wall', t: 4, dur: 7 }; LF.step(0); return [a, see()]; });
  check('a Mimic Octopus waiting to copy: a use taken with no seconds to show, and none on its card', r[0].uses === 'on on -' && r[0].cards.octo === 'cool' && r[1].uses === '4 - -', r);
  r = await E(() => { go(); LF.G.p.slots[0] = { card: 'spear', t: 3, dur: 7 }; LF.G.p.tangle = true; const k = LF.CARDS.fungus.tangle; const u = LF.usesNow('p'); return { k, next: u.next, want: Math.ceil(3 / k) }; });
  check('their mycelium round your platform slows cooldowns: the seconds shown are the ones it really takes', r.next === r.want && r.next > 3, r);
  const only = on => E(on => { const cfg = LFBalance.defaults(); LFBalance.set(cfg, 'springtail.myc', on); LF.balanceSet('live', { cfg, src: 'a test' }); }, on);
  r = await E(() => { go(['tree', 'spear', 'octo', 'hand', 'springtail', 'fungus']); return [see().cards.springtail, !!document.querySelector('#slotsYou .slot .nd')]; });
  check('a Springtail can be drawn with no mycelium anywhere', r[0] === 'ready' && !r[1], r);
  await only(true); r = await E(() => { go(['tree', 'spear', 'octo', 'hand', 'springtail', 'fungus']); const a = see(), nd = !!document.querySelector('#slotsYou .slot .nd'); LF.fungus('p', 200, LF.H * 0.8); LF.step(8); LF.G.p.slots = LF.G.p.slots.map(() => null); LF.step(0.3); return { a: a.cards.springtail, n: a.lit.length, nd, b: see().cards.springtail, nd2: !!document.querySelector('#slotsYou .slot .nd') }; });
  await only(false);
  check('...when the balance has it only on mycelium: with none to stand on it is held back with a small Foxfire Fungus on it; once some has grown it is ready', r.a === 'myc' && r.n === 5 && r.nd && r.b === 'ready' && !r.nd2, r);
  r = await E(() => { const cfg = LFBalance.defaults(); LFBalance.set(cfg, 'tree.many', false); LFBalance.set(cfg, 'hand.on', false); LF.balanceSet('live', { cfg, src: 'a test' }); go(['tree', 'spear', 'octo', 'hand', 'springtail', 'fungus']); const a = see(); LF.cast('p', 'tree', 200, LF.H * 0.7); LF.G.p.slots = LF.G.p.slots.map(() => null); LF.step(0.2); const b = see(); LF.balanceSet('live', { cfg: LFBalance.defaults(), src: 'a test' }); return [a.cards, b.cards]; });
  check('one tree at a time (when the balance says so): held back while one stands; a construct switched off is out too', r[0].tree === 'ready' && r[1].tree === 'tree' && r[0].hand !== 'ready', r);
  await done(t, 'the states');
});

// ---------- 2. each refusal, drawn with a real finger ----------
if (want(2)) parts.push(async () => {
  const t = await phone(), E = t.E;
  await E(() => { go(); }); let r = await t.draw('hand');
  check('ready: a finger makes it, and nothing is refused', !r.plate && !r.ink && /^on on \d+$/.test(r.uses) && r.log.type !== 'reject', r);
  await E(() => { go(); cool({ spear: 6, wall: 3, ball: 9 }); }); r = await t.draw('hand');
  check('all three in use: the plate by the finger shows the three uses and the seconds till the next, the drawing turns red, your uses flash', r.plate && r.plate.pic === 'uses' && r.plate.text === '3 s' && r.plate.why === 'Wait for a cooldown' && r.ink === 1 && r.red && r.log.type === 'full' && r.log.next === 3, r);
  const up = await E(() => { const c = LF.toScreen(200, LF.H * 0.72 - 45), n = document.getElementById('nope').getBoundingClientRect(); return { x: Math.round(n.left + n.width / 2 - (c.x ?? c[0])), y: Math.round((c.y ?? c[1]) - n.bottom) }; });
  check('...right over the drawing, not on it', Math.abs(up.x) < 12 && up.y >= 0 && up.y < 50, up);
  r = await E(() => { LF.step(1.2); const a = see().plate; LF.step(2); return [a, see().plate]; });
  check('...counting down with them, and gone the moment you can draw again', r[0] && r[0].text === '2 s' && !r[1], r);
  await E(() => { go(); cool({ spear: 6 }); }); r = await t.draw('spear');
  check('on its own cooldown: the plate shows that card and its seconds instead', r.plate && r.plate.pic === 'card' && r.plate.text === '6 s' && !r.red && r.ink === 1 && r.uses === 'on on 6' && r.log.type === 'cooling', r);
  await E(() => { go(); cool({ spear: 6, wall: 3, ball: 9 }); }); r = await t.draw('spear');
  check('...also when all three are in use: it is that card\'s own seconds that count', r.plate.pic === 'card' && r.plate.text === '6 s', r.plate);
  r = await E(() => { go(); cool({ spear: 6 }); return 0; }).then(() => t.draw('spear')).then(() => t.draw('hand'));
  check('drawing one that works takes the plate away at once', !r.plate && r.log.type !== 'cooling', r);
  await E(() => { const G = go(); G.p.deck[4] = null; LF.step(0); }); r = await t.draw('two');
  check('a shape whose slot is empty: the shape, and "Empty slot"', r.plate && r.plate.pic === 'shape' && r.plate.text === 'Empty slot' && r.uses === 'on on on', r);
  await E(() => { go(); }); r = await t.drag(200, 0.72, 226, 0.722);
  check('too small to be anything: "Draw it again"', r.plate && r.plate.text === 'Draw it again' && r.ink === 1, r);
  await E(() => { const cfg = LFBalance.defaults(); LFBalance.set(cfg, 'springtail.myc', true); LF.balanceSet('live', { cfg, src: 'a test' }); go(['tree', 'spear', 'octo', 'hand', 'springtail', 'fungus']); }); r = await t.draw('springtail'); await E(() => LF.balanceSet('live', { cfg: LFBalance.defaults(), src: 'a test' }));
  check('a Springtail on bare floor, when the balance has it only on mycelium: "Needs mycelium", and no use taken', r.plate && r.plate.pic === 'card' && r.plate.text === 'Needs mycelium' && r.ink === 1 && r.uses === 'on on on', r);
  const pool = () => E(() => { go(['tree', 'spear', 'octo', 'hand', 'springtail', 'fungus']); const y = LF.H * 0.72; LF.G.acids.push({ id: LF.G.nid++, own: 'b', sx: 200, sy: y, x: 200, y, t: 1, r: 40, zone: 9, fly: 0.3, landed: true }); LF.step(0.1); });
  await pool(); r = await t.draw('fungus'); check('a Foxfire Fungus drawn in acid: "Not in acid"', r.plate && r.plate.text === 'Not in acid' && r.uses === 'on on on', r);
  await pool(); r = await t.draw('tree'); check('...and a Tree Wall', r.plate && r.plate.text === 'Not in acid' && r.plate.pic === 'card', r);
  await E(() => { const cfg = LFBalance.defaults(); LFBalance.set(cfg, 'tree.many', false); LF.balanceSet('live', { cfg, src: 'a test' }); go(['tree', 'spear', 'octo', 'hand', 'springtail', 'fungus']); LF.cast('p', 'tree', 200, LF.H * 0.6); LF.G.p.slots = LF.G.p.slots.map(() => null); LF.step(0.2); }); r = await t.draw('tree', 200, 0.8);
  check('a second tree, when only one may stand: "One tree at a time"', r.plate && r.plate.text === 'One tree at a time', r);
  await E(() => { const cfg = LFBalance.defaults(); LFBalance.set(cfg, 'ball.on', false); LF.balanceSet('live', { cfg, src: 'a test' }); go(); LF.G.p.deck[4] = 'ball'; LF.step(0); }); r = await t.draw('two');
  check('one the balance has switched off makes nothing, and says so', r.plate && r.uses === 'on on on' && /switched off/.test(r.plate.text), r); await E(() => LF.balanceSet('live', { cfg: LFBalance.defaults(), src: 'a test' }));
  await E(() => { go(['wall', 'spear', 'octo', 'hand', 'ball', 'battery']); LF.cast('p', 'octo', 90, LF.H * 0.65); LF.step(0.6); }); r = await t.draw('octo', 270, 0.75);
  check('a second octopus while the first is waiting: "Copy something first"', r.plate && r.plate.pic === 'card' && r.plate.text === 'Copy something first', r);
  await E(() => { go(); }); r = await t.tap(200, 0.3);
  check('a touch on their half: "Draw on your half"', r.plate && r.plate.text === 'Draw on your half', r);
  await E(() => { go(); LF.cast('p', 'crawler', 200, LF.H * 0.72); LF.G.p.slots = LF.G.p.slots.map(() => null); LF.step(2.5); }); r = await t.drag(200, 0.72, 200, 0.9);
  check('a throw that can\'t be says so too: a crawler sent back at you', r.plate && r.plate.text === 'Send it at them', r.plate);
  await E(() => { go(); LF.cast('p', 'mirror', 200, LF.H * 0.72); LF.step(1); LF.G.mirrors[0].set = true; }); r = await t.tap(200, 0.72);
  check('a mirror turned already: "Turns once"', r.plate && r.plate.text === 'Turns once' && r.plate.pic === 'card', r.plate);
  await E(() => { go(); LF.release(LF.pen('cross', 200, LF.H * 0.72, 90)[0]); LF.step(LF.C.xWait + 0.3); }); r = await E(() => see());
  check('half an X and no more: "Draw it again"', r.plate && r.plate.text === 'Draw it again', r.plate);
  await E(() => { cool({ spear: 6 }); LF.draw('spear', 200, LF.H * 0.72, 90); }); r = await E(() => { const a = !!see().plate; go(); return [a, !!see().plate]; });
  check('a new match starts without the last one\'s plate', r[0] && !r[1], r);
  await E(() => { go(); LF.cast('p', 'laser', 200, LF.H * 0.72); LF.G.p.slots = LF.G.p.slots.map(() => null); LF.step(1); LF.aim('p', 0, -1); LF.step(0.3); }); r = await E(() => see());
  check('a cannon with no battery near: "No power", with a battery', r.plate && r.plate.text === 'No power' && r.plate.pic === 'card', r.plate);
  r = await E(async () => { const G = go(); cool({ spear: 6 }); LF.draw('spear', 200, LF.H * 0.72, 90); const a = !!see().plate; await new Promise(r => setTimeout(r, 1700)); return { a, b: !!see().plate, ink: (LF.step(0.7), see().ink) }; });
  check('it is gone by itself within a second and a half, and so is the red drawing', r.a && !r.b && !r.ink, r);
  r = await E(() => { const G = go(); cool({ spear: 6 }); LF.draw('spear', 200, LF.H * 0.72, 90); const said = G.texts.map(q => q.s), words = document.getElementById('nope').getAttribute('aria-label'), role = document.getElementById('nope').getAttribute('role'); return { said, words, role }; });
  check('read out for those who can\'t see it', r.role === 'status' && /ready in 6 s/.test(r.words), r);
  // while you are still drawing: said from the first bit of it, not when you are done
  const P = async (k, n) => (await t.put(await E(([k, n]) => [LF.pen(k, 200, 0.72 * LF.H, 90)[0].filter((_, i, a) => i % 4 === 0 || i === a.length - 1).slice(0, n)], [k, n])))[0];
  await E(() => { go(); cool({ spear: 6, wall: 3, ball: 9 }); }); let L = await P('hand', 99); await t.touch('touchStart', L[0]); await E(() => LF.step(0)); r = [await E(() => see().plate)]; for (const q of L.slice(1, 6)) await t.touch('touchMove', q); await E(() => LF.step(0)); r.push(await E(() => ({ ...see(), pen: document.getElementById('nope').classList.contains('pen'), b: document.getElementById('nope').getBoundingClientRect().bottom })));
  check('still drawing, all three in use: the uses and the seconds are there already, over the finger, and nothing is refused yet', !r[0] && r[1].plate && r[1].plate.text === '3 s' && r[1].pen && !r[1].ink && !r[1].red && r[1].b < L[0][1], r);
  await sleep(1600); r = await E(() => { LF.step(0); return see().plate; }); check('...for as long as you draw', r && r.text === '3 s', r);
  for (const q of L.slice(6)) await t.touch('touchMove', q); await t.touch('touchEnd'); await E(() => LF.step(0)); r = await E(() => ({ ...see(), pen: document.getElementById('nope').classList.contains('pen') }));
  check('...and lifted too early: refused, in red, as before', r.plate && !r.pen && r.ink === 1 && r.red && r.log.type === 'full', r);
  await E(() => { go(); cool({ spear: 6, wall: 1, ball: 9 }); }); await t.touch('touchStart', L[0]); for (const q of L.slice(1, 6)) await t.touch('touchMove', q); await E(() => LF.step(0)); const before = await E(() => !!see().plate); await E(() => LF.step(1.2)); const gone = await E(() => !see().plate); for (const q of L.slice(6)) await t.touch('touchMove', q); await t.touch('touchEnd'); await E(() => LF.step(0)); r = await E(() => see());
  check('one back while you draw: the plate goes, and what you drew is made', before && gone && !r.plate && !r.ink && await E(() => LF.G.hands.length === 1), r);
  // the other side's refusals are theirs: nothing of theirs shows on your phone
  r = await E(() => { go(); LF.G.b.deck = null; LF.cast('b', 'springtail', 200, LF.H * 0.2); LF.G.b.slots = LF.G.b.slots.map(() => ({ card: 'spear', t: 5, dur: 7 })); LF.step(0.1); return see(); });
  check('what the other side can\'t make says nothing here', !r.plate && r.uses === 'on on on', r);
  await done(t, 'the refusals');
});

// ---------- 3. the Sandbox ----------
if (want(3)) parts.push(async () => {
  const t = await phone(), E = t.E, open = cd => E(cd => { LFUI.H.sandbox({ bot: 'off', cd }); LF.manual(true); LF.bot(false); LF.G.p.deck = ['wall', 'spear', 'crawler', 'hand', 'ball', 'battery']; LF.G.p.slots = LF.G.p.slots.map(() => null); LF.step(0.1); }, cd);
  await open('normal'); await sleep(900); let r = await E(() => see()); check('the Sandbox shows your three uses as a match does', r.uses === 'on on on', r);
  await E(() => cool({ spear: 6, wall: 3, ball: 9 })); r = await t.draw('hand'); check('...and says why a drawing came to nothing', r.plate && r.plate.pic === 'uses' && r.plate.text === '3 s' && r.uses === '3 - -', r);
  await E(() => { LF.G.p.slots = LF.G.p.slots.map(() => null); LF.step(0); }); r = await t.draw('hand', 200, 0.25); check('drawn on their half it is made for them, out of your uses', !r.plate && /^on on \d+$/.test(r.uses) && await E(() => LF.G.hands.some(h => h.own === 'b')), r);
  await E(() => { document.querySelector('[data-sbcd="none"]').click(); LF.manual(true); }); await sleep(200); r = await t.draw('hand'); check('with no cooldowns, drawing takes no use at all', r.uses === 'on on on' && Object.values(r.cards).every(v => v === 'ready'), r);
  await done(t, 'the Sandbox');
});

// ---------- 4. training ----------
if (want(4)) parts.push(async () => {
  const t = await phone(), E = t.E;
  let r = await E(() => { LF.tutStart(true); LF.manual(true); LF.step(0.1); return { step: LF.T.step, ...see() }; });
  check('the first lessons do without the uses: she hasn\'t told you about them', r.uses === 'none', [r.step, r.uses]);
  r = await E(() => { LFUI.guide.clear(); LF.tutGo('hand'); LFUI.guide.clear(); LF.step(0.1); LF.tutCool(); LF.step(0); return see(); });
  check('the cooldown lesson brings them out, a hand and a wall cooling', /^on \d+ -$/.test(r.uses), r.uses);
  await sleep(500); await tap(t, '#sky button, .sky button').catch(() => {}); await sleep(700);
  r = await E(() => ({ said: document.body.innerText.match(/only 3 can cool down at once/) ? 1 : 0, on: document.getElementById('uses').offsetWidth > 0 }));
  check('...and "only 3 can cool down at once" is said with them there', r.on, r);
  r = await E(() => { LFUI.guide.clear(); LF.tutGo('wall'); LFUI.guide.clear(); LF.step(0.1); const a = see().uses; return a; });
  check('back in an earlier lesson they are away again', r === 'none', r);
  r = await E(() => { LFUI.guide.clear(); LF.tutGo('match'); LFUI.guide.clear(); LF.manual(true); LF.bot(false); const G = LF.G; G.gate = 0; G.gdown = 9; G.phase = 'play'; cool({ wall: 3, hand: 6, ball: 9 }); return see(); });
  check('a training match shows them as any match', r.uses === '3 - -', r);
  r = await t.draw('spear'); const say = await E(() => document.getElementById('coach').textContent);
  check('...and tells you once, in words, what being out of uses means', r.plate && r.plate.pic === 'uses' && /Only 3 at once/.test(say), [r.plate, say]);
  r = await t.draw('wall').then(() => E(() => { LF.G.p.slots = LF.G.p.slots.map(() => null); LF.step(0); })).then(() => t.draw('el')); check('a construct she hasn\'t taught yet is an empty slot, and says so', r.plate && r.plate.text === 'Empty slot', r.plate);
  await done(t, 'training');
});

// ---------- 5. a live duel, on both phones ----------
if (want(5)) parts.push(async () => {
  const host = await phone({ peer: true });
  await tap(host, '.nv[data-go="social"]'); await sleep(400); await tap(host, '#socS [data-act="duel"]');
  await host.page.waitForFunction(() => LF.net.state === 'link' && !document.getElementById('link').hidden, null, { timeout: 5000 });
  await host.page.fill('#lnName', 'Hosty'); await tap(host, '#lnGo'); await host.page.waitForFunction(() => LF.link.state === 'waiting', null, { timeout: 5000 });
  const guest = await phone({ peer: true, query: '?duel=' + await host.E(() => LF.link.code) });
  await guest.page.waitForFunction(() => LF.net.state === 'link' && !document.getElementById('link').hidden, null, { timeout: 5000 });
  await guest.page.fill('#lnName', 'Guesty'); await tap(guest, '#lnGo');
  const ok = await Promise.all([[host, 'host'], [guest, 'guest']].map(([t, role]) => t.page.waitForFunction(role => LF.net.role === role && LF.G.phase === 'play' && !(LF.G.gate > 0), role, { timeout: 30000 }))).then(() => true, () => false);
  check('two headless phones join a duel', ok);
  if (ok) for (const [t, o, name] of [[host, guest, 'the host'], [guest, host, 'the guest']]) {
    await t.E(() => { LF.G.p.slots = LF.G.p.slots.map(() => null); }); if (t === guest) await host.E(() => { LF.G.b.slots = LF.G.b.slots.map(() => null); }); await sleep(250);
    let r = await t.E(() => see()); check(`${name} sees three uses`, r.uses === 'on on on', r.uses);
    const fresh = () => t.E(() => { LF.G.p.slots.forEach((o, i) => { if (o) { o.t = 40 + i; o.dur = 50; } }); LF.step(0); return see(); });   // (a slow computer: as if just made)
    for (const [k, x, y] of [['wall', 90, 0.8], ['ball', 200, 0.85], ['hand', 300, 0.7]]) { await t.draw(k, x, y); r = await fresh(); }
    check(`...three made, all three taken, the soonest with its seconds`, /^\d+ - -$/.test(r.uses) && ['wall', 'ball', 'hand'].every(k => /^cool\d+$/.test(r.cards[k])) && /^full\d+$/.test(r.cards.spear), r);
    r = await t.draw('spear', 200, 0.72); check(`...and a fourth: the plate, on that phone only`, r.plate && r.plate.pic === 'uses' && /^\d+ s$/.test(r.plate.text) && r.red && !(await o.E(() => see().plate)), r.plate);
    await o.E(() => { LF.G.p.slots = LF.G.p.slots.map(() => null); });
  }
  if (ok) {                       // the host can't make one the guest drew (it had one cooling still): the guest gets its use back, and is told
    await sleep(1600); await guest.E(() => { LF.G.p.slots = LF.G.p.slots.map(() => null); }); await host.E(() => { LF.G.b.slots = [{ card: 'mirror', t: 20, dur: 20 }, { card: 'laser', t: 20, dur: 20 }, { card: 'battery', t: 20, dur: 20 }]; });
    await guest.draw('crawler', 200, 0.75); const told = await guest.page.waitForFunction(() => { const s = see(); return s.plate && s.uses === 'on on on' ? s.plate : null; }, null, { timeout: 4000, polling: 30 }).then(h => h.jsonValue(), () => null);
    check('one the host couldn\'t make: the guest\'s use is back and its card is shown, "Draw it again"', told && told.pic === 'card' && told.text === 'Draw it again' && !(await host.E(() => see().plate)), told);
  }
  check('the duel: no script errors', !host.errors.length && !guest.errors.length, [host.errors, guest.errors]); await host.context.close(); await guest.context.close();
});

// ---------- 6. in the real 3D arena, on an iPhone, a small iPhone and an iPad ----------
if (want(6)) for (const [name, width, height] of [['iPhone', 390, 844], ['small iPhone', 320, 568], ['iPad', 744, 1133]]) parts.push(async () => {
  const t = await phone({ viewport: { width, height }, query: '?a3&av' }), E = t.E;
  await E(() => { go(); LF.manual(false); }); await t.page.waitForFunction(() => LF.arena3d().on && LF.arena3d().drawn, null, { timeout: 60000 }); await sleep(600);
  await E(() => { LF.manual(true); cool({ spear: 6, wall: 3, ball: 9 }); });
  const m = await E(() => { const box = q => { const r = document.querySelector(q).getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom }; }, s = LF.toScreen(LF.C.W / 2, LF.H); return { u: box('#uses'), hp: box('#hpwYou'), rack: box('#slotsYou'), w: innerWidth, cell: box('#uses .use'), rob: s.x ?? s[0] }; });
  check(`${name}: the uses are a bar beside your robot, about as long as your health, clear of it and of your cards, all on the screen`, m.u.r - m.u.l > (m.hp.r - m.hp.l) * 0.6 && m.u.l > m.hp.r && m.u.l > m.rob + 14 && m.u.r <= m.w - 8 && m.u.b <= m.rack.t + 2 && m.cell.r - m.cell.l >= 18, m);
  for (const x of [50, 350]) { const r = await t.draw('hand', x, 0.7, 70), n = await E(() => { const r = document.getElementById('nope').getBoundingClientRect(); return [Math.round(r.left), Math.round(r.right), Math.round(r.top)]; }); check(`${name}: the plate stays on the screen at the ${x < 200 ? 'left' : 'right'} edge`, r.plate && n[0] >= 4 && n[1] <= width - 4 && n[2] > 40, [r.plate, n]); }
  if (SHOTS) await t.page.screenshot({ path: path.join(SHOTS, `ready-${name.replace(' ', '-')}.png`) });
  const cut = await E(() => { let bad = []; for (const e of document.querySelectorAll('#uses b, #slotsYou b')) if (e.textContent && e.scrollWidth > e.parentElement.clientWidth + 6) bad.push(e.textContent); return bad; }); check(`${name}: no number is cut off`, !cut.length, cut);
  await done(t, name);
});

// ---------- 7. drawn a moment too early: it waits, and is made (the owner, 2027-01-01) ----------
if (want(7)) parts.push(async () => {
  const t = await phone(), E = t.E, N = k => E(k => LF.G[k].filter(o => o.own === 'p').map(o => Math.round(o.x)), k), step = s => E(s => { LF.step(s); return see(); }, s);
  const bal = o => E(o => { const cfg = LFBalance.defaults(); for (const k in o) LFBalance.set(cfg, k, o[k]); LF.balanceSet('live', { cfg, src: 'a test' }); return [LF.C.earlyOn, LF.C.early]; }, o), waits = () => E(() => LF.G.inks.filter(q => q.mode === 'hold').map(q => q.el));
  let r = await bal({}); check('on as it ships, half a second', r[0] === true && r[1] === 0.5, r);
  await E(() => { go(); cool({ spear: 0.4, wall: 6, ball: 9 }); }); r = await t.draw('hand');
  check('all three in use, one back in 0.4 s: no refusal, the drawing waits', !r.plate && !r.ink && !r.red && r.log.type === 'held' && (await waits()).join() === 'hand' && !(await N('hands')).length, r);
  r = await step(0.3); check('...not made before its use is back', !(await N('hands')).length && (await waits()).length === 1, r);
  r = await step(0.2); let n = await N('hands'); check('...made the moment it is, where it was drawn, for that use', n.length === 1 && Math.abs(n[0] - 200) < 25 && !r.plate && !(await waits()).length && /^cool/.test(r.cards.hand) && !r.uses.includes('on'), [n, r]);
  r = await step(2); check('...once only', (await N('hands')).length === 1, r);
  // still drawing (penWait): the plate goes as soon as what is drawn would be kept, not only once the use is back
  const Q = (await t.put(await E(() => [LF.pen('hand', 200, 0.72 * LF.H, 90)[0].filter((_, i, a) => i % 4 === 0 || i === a.length - 1)])))[0], begin = async () => { await t.touch('touchStart', Q[0]); for (const q of Q.slice(1, 6)) await t.touch('touchMove', q); return step(0); }, end = async () => { for (const q of Q.slice(6)) await t.touch('touchMove', q); await t.touch('touchEnd'); return step(0); };
  await E(() => { go(); cool({ spear: 0.8, wall: 6, ball: 9 }); }); const p0 = await begin(), p1 = await step(0.4); r = await end(); const kept = await waits(); await step(0.5);
  check('still drawing as it comes within half a second: the plate goes, and lifted then, the drawing waits and is made', p0.plate && !p1.plate && p1.uses.startsWith('1') && !r.plate && kept.join() === 'hand' && (await N('hands')).length === 1, [p0.plate, p1.plate, r.plate, kept]);
  await E(() => { go(); cool({ spear: 0.8, wall: 6, ball: 9 }); }); r = await t.draw('hand'); const late = await step(1); check('earlier than that it is refused as before, and never made', r.plate && r.plate.pic === 'uses' && r.red && !(await N('hands')).length && late.uses.startsWith('on'), r);
  await E(() => { go(); cool({ hand: 0.4 }); }); r = await t.draw('hand'); const own = await waits(); await step(0.5); check('its own cooldown nearly over: the same', !r.plate && own.join() === 'hand' && (await N('hands')).length === 1, [r, own]);
  await E(() => { go(); cool({ hand: 3 }); }); r = await t.draw('hand'); check('...and with three seconds to go, refused with its seconds', r.plate && r.plate.pic === 'card' && r.plate.text === '3 s', r);
  await E(() => { go(); cool({ spear: 0.3, wall: 0.45, ball: 9 }); }); await t.draw('hand', 110); r = await t.draw('battery', 300); const two = await waits(); const third = await t.draw('crawler', 200, 0.85); await step(0.35); const a = [(await N('hands')).length, (await N('cells')).length]; await step(0.2); const b = [(await N('hands')).length, (await N('cells')).length];
  check('two uses on their way keep two drawings, made in turn; a third is refused', two.join() === 'hand,battery' && !r.plate && third.plate && third.plate.pic === 'uses' && a.join() === '1,0' && b.join() === '1,1', [two, third, a, b]);
  await E(() => { go(); cool({ spear: 0.4, wall: 6, ball: 9 }); }); await t.draw('hand', 100); await t.draw('hand', 300); const one = await waits(); await step(0.5); n = await N('hands'); check('drawn again elsewhere, it is made at the new place only', one.length === 1 && n.length === 1 && Math.abs(n[0] - 300) < 25, [one, n]);
  await bal({ 'springtail.myc': true }); await E(() => { go(['tree', 'spear', 'octo', 'hand', 'springtail', 'fungus']); cool({ spear: 0.4, tree: 6, hand: 9 }); }); r = await t.draw('springtail'); const then = await step(0.5); await bal({}); check('one that can\'t stand there is refused as it would be made: "Needs mycelium", and no use taken', !r.plate && then.plate && then.plate.text === 'Needs mycelium' && then.ink === 1 && then.uses.startsWith('on'), [r, then]);
  await E(() => { go(); cool({ spear: 0.4, wall: 6, ball: 9 }); }); await t.draw('hand'); await E(() => { LF.G.p.slots[0].t = 6; }); r = await step(1.7); check('held up after all, it is refused, not left lying there', r.plate && r.plate.pic === 'uses' && !(await waits()).length && !(await N('hands')).length, r);
  await E(() => { go(); cool({ spear: 0.4, wall: 6, ball: 9 }); }); await t.draw('hand'); r = await E(() => { go(); LF.step(1); return [LF.G.hands.length, LF.G.inks.length]; }); check('a new match knows nothing of it', !r[0] && !r[1], r);
  await E(() => { go(); cool({ spear: 0.4, wall: 6, ball: 9 }); }); await t.draw('hand'); r = await E(() => { LF.G.phase = 'ko'; LF.step(0.6); return [LF.G.hands.length, LF.G.inks.filter(q => q.mode === 'hold').length]; }); check('a match that is decided makes nothing more', !r[0] && !r[1], r);
  await E(() => { go(); cool({ spear: 0.4, wall: 6, ball: 9 }); }); await t.draw('hand', 200, 0.72); await t.page.setViewportSize({ width: 390, height: 700 }); await sleep(400); await step(0.5); r = await E(() => { const h = LF.G.hands.find(o => o.own === 'p'); return h && h.y / LF.H; }); check('the screen changing size while it waits: still at its place on the board', r > 0.62 && r < 0.8, r);
  await bal({ 'match.earlyOn': false }); await E(() => { go(); cool({ spear: 0.4, wall: 6, ball: 9 }); }); r = await t.draw('hand'); await step(0.5); check('switched off in the Balance Lab: refused as before', r.plate && r.red && !(await N('hands')).length, r);
  await bal({ 'match.early': 2 }); await E(() => { go(); cool({ spear: 1.8, wall: 6, ball: 9 }); }); r = await t.draw('hand'); await step(1.9); check('...and set to two seconds, it waits that long', !r.plate && (await N('hands')).length === 1, r); await bal({});
  // the Sandbox, and training
  await E(() => { LFUI.H.sandbox({ bot: 'off', cd: 'normal' }); LF.manual(true); LF.bot(false); LF.G.p.deck = ['wall', 'spear', 'crawler', 'hand', 'ball', 'battery']; cool({ spear: 0.4, wall: 6, ball: 9 }); }); await sleep(600);
  r = await t.draw('hand', 200, 0.25); await step(0.5); check('the Sandbox: the same, and drawn on their half it is made for them', !r.plate && await E(() => LF.G.hands.some(h => h.own === 'b')), r);
  await E(() => { LF.tutStart(true); LF.manual(true); LFUI.guide.clear(); LF.tutGo('match'); LFUI.guide.clear(); LF.manual(true); LF.bot(false); const G = LF.G; G.gate = 0; G.gdown = 9; G.phase = 'play'; cool({ wall: 0.4, hand: 6, ball: 9 }); });
  r = await t.draw('spear'); await step(0.5); check('a training match: the same', !r.plate && await E(() => LF.G.shots.some(d => d.own === 'p' && d.el === 'spear')), r);
  await done(t, 'drawn too early');
});
if (want(7)) parts.push(async () => {   // ...and in a live duel: each phone keeps its own, and the other hears of it as it is made
  const host = await phone({ peer: true }); await tap(host, '.nv[data-go="social"]'); await sleep(400); await tap(host, '#socS [data-act="duel"]');
  await host.page.waitForFunction(() => LF.net.state === 'link' && !document.getElementById('link').hidden, null, { timeout: 5000 }); await host.page.fill('#lnName', 'Hosty'); await tap(host, '#lnGo'); await host.page.waitForFunction(() => LF.link.state === 'waiting', null, { timeout: 5000 });
  const guest = await phone({ peer: true, query: '?duel=' + await host.E(() => LF.link.code) }); await guest.page.waitForFunction(() => LF.net.state === 'link' && !document.getElementById('link').hidden, null, { timeout: 5000 }); await guest.page.fill('#lnName', 'Guesty'); await tap(guest, '#lnGo');
  const ok = await Promise.all([[host, 'host'], [guest, 'guest']].map(([t, role]) => t.page.waitForFunction(role => LF.net.role === role && LF.G.phase === 'play' && !(LF.G.gate > 0), role, { timeout: 30000 }))).then(() => true, () => false); check('two phones in a duel', ok);
  const S = [['spear', 0.45, 9], ['wall', 20, 20], ['ball', 20, 20]].map(([card, t, dur]) => ({ card, t, dur }));
  if (ok) for (const [t, o, name] of [[host, guest, 'the host'], [guest, host, 'the guest']]) {
    await o.E(S => { LF.G.b.slots = S; }, S); const r = await t.E(S => { LF.G.p.slots = S; LF.draw('hand', 200, LF.H * 0.72, 90); return { ...see(), hold: LF.G.inks.filter(q => q.mode === 'hold').length, made: LF.G.hands.filter(h => h.own === 'p').length }; }, S);
    const both = await Promise.all([t.page.waitForFunction(() => LF.G.hands.some(h => h.own === 'p'), null, { timeout: 6000 }), o.page.waitForFunction(() => LF.G.hands.some(h => h.own === 'b'), null, { timeout: 6000 })]).then(() => true, () => false);
    await sleep(500); const after = await t.E(() => see()); check(`${name} draws 0.45 s early: it waits, then stands on both phones, and nothing is refused`, !r.plate && r.hold === 1 && !r.made && both && !after.plate && /^cool/.test(after.cards.hand), [r, both, after]);
  }
  check('the duel: no script errors', !host.errors.length && !guest.errors.length, [host.errors, guest.errors]); await host.context.close(); await guest.context.close();
});

let i = 0; const run = async () => { while (i < parts.length) { const f = parts[i++]; try { await f(); } catch (e) { check('a section ran to its end', false, String(e && e.stack || e).slice(0, 400)); } } };
await Promise.all([run(), run(), run()]);   // three at a time
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
