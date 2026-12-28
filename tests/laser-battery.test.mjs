// Headless checks for the Laser Cannon's battery: an L sets a cannon down anywhere, but it charges only inside the charge ring of one of your own Lithium
// Batteries (else it holds, "No power", and the rings show where one is; training still turns an L away from one); each shot drains its battery's charge
// (its health), the beam going out early if it runs dry; the bot sets a battery down before its cannons (and beside one left without power), and training brings the battery in with the laser and the mirror
// (game 3's chest, the Lab's step, game 4's lesson), with older saves caught up. Chrome headless shell, no windows.
// Usage: node tests/laser-battery.test.mjs [path/to/index.html]   (PLAYWRIGHT_CORE=… points at playwright-core)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import { levelOne } from './level-one.mjs';
import path from 'path';
import os from 'os';
import { noClocks } from './no-clocks.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || '/Users/joshuaneely/Desktop/umigo-2.0/node_modules/playwright-core');
const EXE = path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.resolve(process.argv[2] || new URL('../index.html', import.meta.url).pathname);
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const sleep = ms => new Promise(r => setTimeout(r, ms));

const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery'];
const all = v => Object.fromEntries(KS.map(k => [k, v]));
const OWNED = () => ({ v: 8, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false,
  mats: { Na: 20, Cl: 20, Si: 6, O: 12, H: 20, F: 4, C: 10, Ag: 4, Li: 1 }, lvl: all(1), own: all(1), bp: all(1) });

async function open(ob, still = false) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await context.addInitScript(levelOne);
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  if (ob !== undefined) await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob: s, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 900, claimed: { lab1: 1 } } })); } }, ob);
  await page.goto(pathToFileURL(FILE).href);
  await page.waitForFunction(() => window.LF && window.LF.G); if (still) await noClocks(page);
  await sleep(250);
  return { context, page, errors };
}
const E = (page, fn, arg) => page.evaluate(fn, arg);

// ---------- 1. the rule ----------
{
  const t = await open(OWNED(), true);
  await E(t.page, () => (document.querySelector('.nv[data-go="social"]').click(), document.querySelector('#socS [data-act="practice"]').click())); await sleep(300);
  const fresh = () => E(t.page, () => { window.free = s => { LF.G[s].slots = LF.G[s].slots.map(() => null); }; LF.reset(3); LF.G.bot.sk = null; LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; });
  await fresh();
  const none = await E(t.page, () => { const G = LF.G, H = LF.H, K = LF.CARDS.laser, ok = LF.laser('p', 200, H * 0.72), made = G.lasers.length, slots = G.p.slots.filter(Boolean).length;
    LF.aim('p', 0, -1); LF.step(0.2); const text = G.texts.map(x => x.s); LF.step(K.charge + 0.5); const L = G.lasers[0];
    return { ok, made, slots, st: L && L.st, t: L && L.t, dry: L && !!L.dry, fired: G.log.some(e => e.type === 'fire'), text, rej: G.log.filter(e => e.type === 'reject').map(e => e.msg), nopower: G.log.filter(e => e.type === 'nopower').length }; });
  check('no battery of yours: an L still sets a cannon down (its slot spent)', none.ok && none.made === 1 && none.slots === 1 && !none.rej.length, none);
  check('...aimed, it doesn\'t charge or fire: "No power"', none.st === 'charge' && none.t === 0 && none.dry && !none.fired && none.nopower === 1 && none.text.includes('No power'), none);

  await fresh();
  const far = await E(t.page, () => { const G = LF.G, H = LF.H, K = LF.CARDS.laser; LF.battery('p', 80, H * 0.85); free('p'); const ok = LF.laser('p', 320, H * 0.62), lasers = G.lasers.length; const r0 = G.rings.length;
    LF.aim('p', 0, -1); LF.step(0.2); const text = G.texts.map(x => x.s), ringsShown = G.rings.length > r0; LF.step(K.charge + 0.5); return { ok, lasers, t: G.lasers[0] && G.lasers[0].t, fired: G.log.some(e => e.type === 'fire'), text, ringsShown }; });
  check('a battery too far away: the cannon goes down, but aimed it holds at no charge, "No power", and the battery\'s ring flashes to show where', far.ok && far.lasers === 1 && far.t === 0 && !far.fired && far.text.includes('No power') && far.ringsShown, far);

  await fresh();
  const near = await E(t.page, () => { const G = LF.G, H = LF.H, K = LF.CARDS.battery; LF.battery('p', 200, H * 0.8); free('p'); const c = G.cells[0];
    const edge = LF.laser('p', 200, c.y - K.radius + 4); const n1 = G.lasers.length; free('p');
    return { r: K.radius, edge, n1 }; });
  check('an L whose cannon lands inside the battery\'s charge ring (70) makes the cannon', near.r === 70 && near.edge && near.n1 === 1, near);

  await fresh();
  const theirs = await E(t.page, () => { const G = LF.G, H = LF.H, K = LF.CARDS.laser; LF.battery('b', 200, H * 0.45); free('b'); const ok = LF.laser('p', 200, H * 0.56); LF.aim('p', 0, -1); LF.step(K.charge + 0.5); return { ok, lasers: G.lasers.length, t: G.lasers[0] && G.lasers[0].t, fired: G.log.some(e => e.type === 'fire') }; });
  check('their battery doesn\'t power your cannon: it goes down, but never charges', theirs.ok && theirs.lasers === 1 && theirs.t === 0 && !theirs.fired, theirs);

  await fresh();
  const after = await E(t.page, () => { const G = LF.G, H = LF.H; LF.battery('p', 200, H * 0.8); free('p'); LF.laser('p', 200, H * 0.74); const L = window.__L = G.lasers[0];
    LF.aim('p', 0, -1); LF.step(2); const part = L.t; G.cells = []; LF.step(0.2); const text = G.texts.map(x => x.s); LF.step(LF.CARDS.laser.charge + 0.3); return { fired: G.log.some(e => e.type === 'fire'), st: L.st, dry: !!L.dry, part, t: L.t, text }; });
  check('a cannon whose battery is gone part way through its charge holds there: "No power"', !after.fired && after.st === 'charge' && after.dry && after.part > 1.9 && Math.abs(after.t - after.part) < 1e-6 && after.text.includes('No power'), after);
  const back = await E(t.page, () => { const G = LF.G, H = LF.H, K = LF.CARDS.laser; free('p'); LF.battery('p', 215, H * 0.79); const left = K.charge - window.__L.t; LF.step(left - 0.3); const early = G.log.some(e => e.type === 'fire'); LF.step(0.5);
    return { early, fired: G.log.some(e => e.type === 'fire'), drawsOn: window.__L.cell === G.cells[0].id }; });
  check('...and with a battery with charge round it again, charges the rest of the way and fires, drawing on that one', !back.early && back.fired && back.drawsOn, back);

  // each shot drains its battery's charge, which is a thing of its own beside its health
  await fresh();
  const one = await E(t.page, () => { const G = LF.G, H = LF.H, K = LF.CARDS.laser; LF.battery('p', 200, H * 0.8); free('p'); const c = G.cells[0], hp0 = G.b.hp;
    LF.laser('p', 200, H * 0.74); LF.aim('p', 0, -1); LF.step(K.charge + 0.05);
    const fired = G.log.some(e => e.type === 'fire'); let t = 0, mid = null;
    while (G.lasers.length && t < 8) { LF.step(1 / 30); t += 1 / 30; if (mid == null && t >= K.beam / 2) mid = c.pow; }
    return { max: c.cap, hp: Math.round(c.pow * 10) / 10, body: [c.hp, c.max], mid: Math.round(mid), drain: K.drain, fired, end: G.log.find(e => e.type === 'beamend'), dealt: hp0 - G.b.hp }; });
  check('a battery holds 150 charge at level 1, beside its 50 health, which a shot leaves alone', one.max === 150 && one.body.join() === '50,50', one);
  check('one shot drains 75 of it, over the beam (only about a quarter of that by halfway, as the beam ramps up)', one.drain === 75 && one.fired && one.hp === 75 && one.mid > 120 && one.mid < 143 && one.end && one.end.drew === 75 && !one.end.cut, one);
  check('...and the shot does its full damage (90; doubled, as it burns into their robot in the middle)', one.dealt === 2 * 90, one);
  const three = await E(t.page, () => { const G = LF.G, H = LF.H, K = LF.CARDS.laser, c = G.cells[0], shot = () => { free('p'); LF.laser('p', 200, H * 0.74); LF.aim('p', 1, 0); LF.step(K.charge + K.beam + 0.3); };   // out the side: the match goes on
    const after1 = Math.round(c.pow); shot();
    const out = G.log.find(e => e.type === 'cellout'), text = G.texts.map(x => x.s); free('p'); const ok = LF.laser('p', 200, H * 0.74);
    return { after1, cells: G.cells.length, out, text, ok, rej: G.log.filter(e => e.type === 'reject').map(e => e.msg) }; });
  check('two shots use it all: 75 left after the first, gone after the second ("Empty")', three.after1 === 75 && three.cells === 0 && three.out && three.out.how === 'drain' && three.text.includes('Empty'), three);
  check('...and with it gone, an L still sets a cannon down (it waits for a battery)', three.ok && !three.rej.length, three);

  await fresh();
  const low = await E(t.page, () => { const G = LF.G, H = LF.H, K = LF.CARDS.laser; LF.battery('p', 200, H * 0.8); free('p'); const c = G.cells[0]; c.pow = 37.5; const hp0 = G.b.hp;
    LF.laser('p', 200, H * 0.74); LF.aim('p', 0, -1); LF.step(K.charge + 0.05); let t = 0;
    while (G.lasers.length && t < 8) { LF.step(1 / 30); t += 1 / 30; }
    return { t: +t.toFixed(2), beam: K.beam, end: G.log.find(e => e.type === 'beamend'), dealt: hp0 - G.b.hp, cells: G.cells.length }; });
  check('a battery with half a shot left (37.5): the beam goes out early, as the battery runs dry', low.end && low.end.cut && low.t < low.beam - 0.2 && low.cells === 0, low);
  check('...having done only what that charge paid for (half its damage, 45; doubled on their robot)', Math.abs(low.dealt - 2 * 45) <= 3, low);

  await fresh();
  const lv4 = await E(t.page, () => { LF.G.p.lv.battery = 4; LF.battery('p', 200, LF.H * 0.8); const c = LF.G.cells[0]; return { max: c.cap, hp: c.pow }; });
  check('a higher level battery holds more: 200 at level 4', lv4.max === 200 && lv4.hp === 200, lv4);

  await fresh();
  const stats = await E(t.page, () => { LF.openSheet('laser'); return null; }); await sleep(800);
  const placed = await E(t.page, () => [...document.querySelectorAll('div > span')].filter(e => e.textContent.trim() === 'Battery use').map(e => e.nextElementSibling && e.nextElementSibling.textContent.trim()));
  await E(t.page, () => LF.closeSheet(true)); await sleep(300);
  check('the Laser\'s statistics show its battery use: 75 a shot', placed.includes('75'), placed);

  // ---------- 2. the bot: its cannon first, then a battery with the cannon inside its ring (a battery lasts 10 s, a charge and a beam take 8) ----------
  const bot = await E(t.page, () => {   // (with the clocks running)
    LF.balanceSet('live', { cfg: LFBalance.defaults(), src: 'built in' }); LF.reset(7); LF.manual(true); LF.bot(true); LF.G.wait = 0; LF.G.phase = 'play';
    LF.G.bot.sk = Object.assign({}, LF.prog.SK0, { laser: 1, fumble: 0, hunt: 0, crawl: 0, hand: 0, ball: 0, mirror: 0 });
    for (const k of Object.keys(LF.G.bot.deck)) LF.G.bot.deck[k] = k === 'laser' || k === 'battery';
    for (let i = 0; i < 80 && LF.G.phase === 'play' && !LF.G.log.some(e => e.type === 'battery' && e.own === 'b'); i++) LF.step(0.25);
    const G = LF.G, cell = G.cells.find(c => c.own === 'b'), cn = G.log.find(e => e.type === 'cannon' && e.own === 'b');
    const order = G.log.filter(e => (e.type === 'battery' || e.type === 'cannon') && e.own === 'b').map(e => e.type);
    return { order, cell: !!cell, d: cell && cn ? Math.round(Math.hypot(cn.x - cell.x, cn.y - cell.y)) : null, r: cell && cell.r, rej: G.log.filter(e => e.type === 'reject' && e.own === 'b').length };
  });
  check('the bot sets its cannon down, then a battery with the cannon inside its ring', bot.order.join() === 'cannon,battery' && bot.d != null && bot.d <= bot.r, bot);
  const dry = await E(t.page, () => {
    LF.reset(7); LF.manual(true); LF.bot(true); LF.G.wait = 0; LF.G.phase = 'play';
    LF.G.bot.sk = Object.assign({}, LF.prog.SK0, { laser: 1, fumble: 0, hunt: 0, crawl: 0, hand: 0, ball: 0, mirror: 0 });
    for (const k of Object.keys(LF.G.bot.deck)) LF.G.bot.deck[k] = k === 'laser' || k === 'battery';
    for (let i = 0; i < 120 && LF.G.phase === 'play' && !LF.G.log.some(e => e.type === 'aim' && e.own === 'b'); i++) LF.step(0.25);
    const G = LF.G, L = G.lasers.find(c => c.own === 'b' && c.st === 'charge'); if (!L) return { L: false };
    for (let i = 0; i < 80 && !G.cells.some(c => c.own === 'b'); i++) LF.step(0.25); LF.step(1);
    G.cells = G.cells.filter(c => c.own !== 'b');   // its battery gone before it fires (a crawler ate it, say)
    for (let i = 0; i < 120 && LF.G.phase === 'play' && !G.log.some(e => e.type === 'fire' && e.id === L.id); i++) LF.step(0.25);
    return { L: true, dry: G.log.some(e => e.type === 'nopower' && e.id === L.id), cast: G.log.filter(e => e.type === 'botcast' && e.kind === 'battery' && e.dry === L.id).length, fired: G.log.some(e => e.type === 'fire' && e.id === L.id) };
  });
  check('a bot cannon left without power: the bot sets a battery down beside it, and it fires', dry.L && dry.dry && dry.cast >= 1 && dry.fired, dry);
  // an online bot (js/core/matchmaking.js) with a laser: a battery comes with it, so over a few matches against it its cannons really fire
  const ranked = await E(t.page, () => {
    const out = { n: 0, fired: 0, shots: 0 };
    for (let i = 0; i < 8; i++) {
      let o; do o = LFMatchmaking.makeOpponent({ rp: 1300, recent: [], own: [], matches: 30 }); while (!o.deck.laser);
      LF.prog.startRanked(o); LF.manual(true); LF.bot(true);
      const G = LF.G, seen = new Set(); G.wait = 0; G.phase = 'play';
      for (let s = 0; s < 360 && G.phase === 'play'; s++) { G.p.hp = G.p.max; LF.step(0.25); for (const e of G.log) if (e.type === 'fire' && G.lasers.some(c => c.id === e.id && c.own === 'b')) seen.add(e.id); }
      out.n++; out.shots += seen.size; if (seen.size) out.fired++;
      LFProgress.pro.live = null; LF.reset(i + 20);
    }
    return out;
  });
  check('online bots that bring a laser bring its battery too, and fire', ranked.fired >= 4, ranked);
  check('the bot draws lightning bolts the game reads as a battery', await E(t.page, () => { for (let i = 0; i < 30; i++) { const pts = LF.parts.place(LF.parts.botBolt(40 + i % 3 * 4), 200, 150)[0].pts; if (LF.gesture(pts, 'b').card !== 'battery' || LF.gesture(pts, 'p').card !== 'battery') return false; } const pts = LF.parts.place(LF.parts.botBolt(40), 200, 150)[0].pts; return LF.gesture(pts, 'b').card === 'battery' && LF.gesture(pts, 'p').card === 'battery'; }));
  check('no page errors (rule, bot)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 3. the battery comes with the laser and the mirror ----------
{
  const t = await open(undefined);
  const tr = await E(t.page, () => {
    const inv = { mats: { Na: 0, Cl: 0, Si: 0, O: 0, H: 0, F: 0, C: 0, Ag: 0, Li: 0 }, bp: {}, own: { spear: 1, wall: 1, crawler: 1, hand: 1, ball: 1 }, cards: LF.CARDS, craft: LF.prog.HOST.CRAFT }, got = LFInventory.open(inv, 3);
    return { one: LFLabs.withCard('battery') === LFLabs.withCard('laser') && LFLabs.withCard('mirror') === LFLabs.withCard('laser'), got: got.sort(), Li: inv.mats.Li, C: inv.mats.C, O: inv.mats.O, Ag: inv.mats.Ag };
  });
  check('one clearance opens the Battery, the Laser and the Mirror together, with the atoms for all three', tr.one && tr.got.join() === 'battery,bear,laser,mirror' && tr.Li === 1 && tr.C === 7 && tr.O === 3 && tr.Ag === 1, tr);   // (and the Water Bear: all of training's nine are the first clearance's)
  check('no page errors (training)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// the laser's lesson drawn for real (frames rendered): the lightning-bolt guide, then the L guide inside the battery's ring
{
  const t = await open(undefined);
  const les = await E(t.page, () => {
    LF.tutStart(); LF.tutGo('laser'); LF.step(0.4); const z = { hint: LF.T.hint && LF.T.hint.kind, part: LF.T.part };
    const y = LF.H * 0.72, seg = pts => pts.flatMap((q, i, a) => i ? Array.from({ length: 8 }, (_, k) => ({ x: a[i - 1].x + (q.x - a[i - 1].x) * (k + 1) / 8, y: a[i - 1].y + (q.y - a[i - 1].y) * (k + 1) / 8 })) : [q]);
    LF.release(seg([{ x: 216, y: y + 32 }, { x: 192, y: y + 62 }, { x: 208, y: y + 58 }, { x: 184, y: y + 88 }])); LF.step(0.4);
    const h = LF.T.hint, c = LF.G.cells[0], s = h && h.s, corner = h && { x: h.x - 0.4 * s, y: h.fy * LF.H + 0.45 * s };
    return { z, l: { hint: h && h.kind, part: LF.T.part, d: c && corner ? Math.round(Math.hypot(corner.x - c.x, corner.y - c.y)) : null, r: c && c.r } };
  });
  check('the lesson opens on the battery: a lightning-bolt guide', les.z.hint === 'bolt' && les.z.part === 'cell', les.z);
  check('after the bolt, an L guide whose corner (where the cannon goes) is inside the battery\'s ring', les.l.hint === 'l' && les.l.part === 'fire' && les.l.d != null && les.l.d < les.l.r, les.l);
  const dry = await E(t.page, () => {   // your battery used up mid-lesson: a new bolt, then the L again
    const G = LF.G, H = LF.H, K = LF.CARDS.laser, c = G.cells[0], coach = () => document.getElementById('coach').hidden ? '' : document.getElementById('coachT').textContent;
    const y = H * 0.72, seg = pts => pts.flatMap((q, i, a) => i ? Array.from({ length: 8 }, (_, k) => ({ x: a[i - 1].x + (q.x - a[i - 1].x) * (k + 1) / 8, y: a[i - 1].y + (q.y - a[i - 1].y) * (k + 1) / 8 })) : [q]);
    c.pow = 30; G.p.slots = G.p.slots.map(() => null);
    LF.laser('p', c.x, c.y - 30); LF.aim('p', 1, 0); let t = 0;   // aimed out the side: a miss, and the battery runs dry
    while (!G.log.some(e => e.type === 'beamend') && t < K.charge + K.beam + 6) { LF.step(1 / 30); t += 1 / 30; }
    LF.step(0.2);
    const r = { cells: G.cells.length, coach: coach(), hint: LF.T.hint && LF.T.hint.kind, part: LF.T.part };
    LF.release(seg([{ x: 216, y: y + 32 }, { x: 192, y: y + 62 }, { x: 208, y: y + 58 }, { x: 184, y: y + 88 }])); LF.step(0.4);
    return Object.assign(r, { after: { cells: G.cells.length, part: LF.T.part, hint: LF.T.hint && LF.T.hint.kind, coach: coach() } });
  });
  check('the lesson: a battery used up asks for a new bolt', dry.cells === 0 && /Battery empty/.test(dry.coach) && dry.hint === 'bolt' && dry.part === 'fire', dry);
  check('...and the bolt makes one, then the L guide again', dry.after.cells === 1 && dry.after.part === 'fire' && dry.after.hint === 'l' && /Charged up/.test(dry.after.coach), dry.after);
  check('no page errors while the guides are drawn', t.errors.length === 0, t.errors.slice(0, 3).join(' | '));
  await t.context.close();
}

// an older save that opened game 3's chest before it held the battery: it gets the blueprint and its atoms, once (training is shorter now: it is done)
{
  const old = { v: 8, step: 'laser', got: true, won: 3, opened: 3, chest: 0, old: false, mats: { Na: 2, Cl: 2, Si: 2, O: 6, H: 4, F: 1, C: 1, Ag: 0, Li: 0 },
    lvl: all(1), own: { ...all(0), spear: 1, wall: 1, crawler: 1, hand: 1, laser: 1, mirror: 1 }, bp: { ...all(0), crawler: 1, hand: 1, laser: 1, mirror: 1 } };
  const t = await open(old);
  const o = await E(t.page, () => ({ step: LF.ob.step, v: LF.ob.v, li: LF.ob.mats.Li, c: LF.ob.mats.C, bp: LF.ob.bp.battery, own: LF.ob.own.battery }));
  check('an older save past game 3 gets the Battery blueprint, 1 Li and 6 C (and the bomb\'s 4 C), with training done', o.v === 9 && o.bp === 1 && o.own === 0 && o.li === 1 && o.c === 11 && o.step === 'done', o);
  await t.page.reload(); await sleep(400);
  const o2 = await E(t.page, () => ({ li: LF.ob.mats.Li, c: LF.ob.mats.C }));
  check('...only once', o2.li === 1 && o2.c === 11, o2);
  check('no page errors (old save)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
