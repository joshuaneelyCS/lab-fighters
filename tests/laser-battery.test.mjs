// Headless checks for the Laser Cannon's battery: an L makes a cannon only inside the charge ring of one of your own Lithium Batteries (else nothing, no slot spent,
// and the rings show where it can go), the bot sets a battery down before its cannons, and training brings the battery in with the laser and the mirror
// (game 3's chest, the Lab's step, game 4's lesson), with older saves caught up. Chrome headless shell, no windows.
// Usage: node tests/laser-battery.test.mjs [path/to/index.html]   (PLAYWRIGHT_CORE=… points at playwright-core)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import path from 'path';
import os from 'os';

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

async function open(ob) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  if (ob !== undefined) await page.addInitScript(s => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob: s, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 900, claimed: { lab1: 1 } } })); } }, ob);
  await page.goto(pathToFileURL(FILE).href);
  await page.waitForFunction(() => window.LF && window.LF.G);
  await sleep(250);
  return { context, page, errors };
}
const E = (page, fn, arg) => page.evaluate(fn, arg);

// ---------- 1. the rule ----------
{
  const t = await open(OWNED());
  await E(t.page, () => (document.querySelector('.nv[data-go="social"]').click(), document.querySelector('#socS [data-act="practice"]').click())); await sleep(300);
  const fresh = () => E(t.page, () => { window.free = s => { LF.G[s].slots = LF.G[s].slots.map(() => null); }; LF.reset(3); LF.G.bot.sk = null; LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; });
  await fresh();
  const none = await E(t.page, () => { const G = LF.G, H = LF.H, ok = LF.laser('p', 200, H * 0.72); return { ok, lasers: G.lasers.length, slots: G.p.slots.filter(Boolean).length, text: G.texts.map(x => x.s), rej: G.log.filter(e => e.type === 'reject').map(e => e.msg), rings: G.rings.length }; });
  check('no battery of yours: an L makes no cannon, and no slot is spent', !none.ok && none.lasers === 0 && none.slots === 0 && none.rej.includes('no battery'), none);
  check('...it says "Needs a battery"', none.text.includes('Needs a battery'), none.text);

  await fresh();
  const far = await E(t.page, () => { const G = LF.G, H = LF.H; LF.battery('p', 80, H * 0.85); free('p'); const r0 = G.rings.length; const ok = LF.laser('p', 320, H * 0.62); return { ok, lasers: G.lasers.length, text: G.texts.map(x => x.s), ringsShown: G.rings.length > r0, slots: G.p.slots.filter(Boolean).length }; });
  check('a battery too far away: still no cannon, "Closer to a battery", and its ring flashes to show where', !far.ok && far.lasers === 0 && far.text.includes('Closer to a battery') && far.ringsShown && far.slots === 0, far);

  await fresh();
  const near = await E(t.page, () => { const G = LF.G, H = LF.H, K = LF.CARDS.battery; LF.battery('p', 200, H * 0.8); free('p'); const c = G.cells[0];
    const edge = LF.laser('p', 200, c.y - K.radius + 4); const n1 = G.lasers.length; free('p');
    return { r: K.radius, edge, n1 }; });
  check('an L whose cannon lands inside the battery\'s charge ring (70) makes the cannon', near.r === 70 && near.edge && near.n1 === 1, near);

  await fresh();
  const theirs = await E(t.page, () => { const G = LF.G, H = LF.H; LF.battery('b', 200, H * 0.45); free('b'); const ok = LF.laser('p', 200, H * 0.56); return { ok, lasers: G.lasers.length }; });
  check('their battery doesn\'t power your cannon', !theirs.ok && theirs.lasers === 0, theirs);

  await fresh();
  const after = await E(t.page, () => { const G = LF.G, H = LF.H; LF.battery('p', 200, H * 0.8); free('p'); LF.laser('p', 200, H * 0.74); const L = G.lasers[0];
    G.cells = []; LF.aim('p', 0, -1); LF.step(LF.CARDS.laser.charge + 0.3); return { fired: G.log.some(e => e.type === 'fire') }; });
  check('a cannon already down still fires if its battery goes (it needs one to be placed)', after.fired, after);

  await fresh();
  const stats = await E(t.page, () => { LF.openSheet('laser'); return null; }); await sleep(800);
  const placed = await E(t.page, () => [...document.querySelectorAll('div > span')].filter(e => e.textContent.trim() === 'Placed').map(e => e.nextElementSibling && e.nextElementSibling.textContent.trim()));
  await E(t.page, () => LF.closeSheet(true)); await sleep(300);
  check('the Laser\'s statistics say it is placed by a battery', placed.includes('By a battery'), placed);

  // ---------- 2. the bot: a battery first, then its cannons inside that ring ----------
  const bot = await E(t.page, () => {
    LF.reset(7); LF.manual(true); LF.bot(true); LF.G.wait = 0; LF.G.phase = 'play';
    LF.G.bot.sk = Object.assign({}, LF.prog.SK0, { laser: 1, fumble: 0, hunt: 0, crawl: 0, hand: 0, ball: 0, mirror: 0 });
    for (const k of Object.keys(LF.G.bot.deck)) LF.G.bot.deck[k] = k === 'laser' || k === 'battery';
    for (let i = 0; i < 60 && LF.G.phase === 'play' && !LF.G.log.some(e => e.type === 'cannon' && e.own === 'b'); i++) LF.step(0.5);
    const G = LF.G, cell = G.cells.find(c => c.own === 'b'), cn = G.log.find(e => e.type === 'cannon' && e.own === 'b');
    const order = G.log.filter(e => (e.type === 'battery' || e.type === 'cannon') && e.own === 'b').map(e => e.type);
    return { order, cell: !!cell, d: cell && cn ? Math.round(Math.hypot(cn.x - cell.x, cn.y - cell.y)) : null, r: cell && cell.r, rej: G.log.filter(e => e.type === 'reject' && e.own === 'b').length };
  });
  check('the bot sets a battery down first, then its cannon inside that ring', bot.order[0] === 'battery' && bot.order.includes('cannon') && bot.d != null && bot.d <= bot.r, bot);
  check('the bot draws a Z the game reads as a battery', await E(t.page, () => { const pts = LF.parts.place(LF.parts.botZ(40), 200, 150)[0].pts; return LF.gesture(pts, 'b').card === 'battery' && LF.gesture(pts, 'p').card === 'battery'; }));
  check('no page errors (rule, bot)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 3. training: the battery comes with the laser and the mirror ----------
{
  const t = await open(undefined);
  const tr = await E(t.page, () => {
    const ch3 = LF.CHESTS[3], ch5 = LF.CHESTS[5];
    return { bp3: [].concat(ch3.bp), li3: ch3.mats.Li, c3: ch3.mats.C, bp5: [].concat(ch5.bp) };
  });
  check('game 3\'s chest brings the Battery\'s blueprint with the Laser\'s and the Mirror\'s, and its atoms (1 Li, 6 C more)', tr.bp3.join() === 'laser,mirror,battery' && tr.li3 === 1 && tr.c3 === 12, tr);
  check('the final chest no longer hands it out a second time', !tr.bp5.includes('battery'), tr.bp5);
  check('no page errors (training)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// game 4's lesson drawn for real (frames rendered): the Z guide, then the L guide inside the battery's ring
{
  const t = await open(undefined);
  const les = await E(t.page, () => {
    LF.tutGo('laser'); LF.step(0.4); const z = { hint: LF.T.hint && LF.T.hint.kind, part: LF.T.part };
    const y = LF.H * 0.72, seg = pts => pts.flatMap((q, i, a) => i ? Array.from({ length: 8 }, (_, k) => ({ x: a[i - 1].x + (q.x - a[i - 1].x) * (k + 1) / 8, y: a[i - 1].y + (q.y - a[i - 1].y) * (k + 1) / 8 })) : [q]);
    LF.release(seg([{ x: 170, y: y + 38 }, { x: 230, y: y + 38 }, { x: 170, y: y + 83 }, { x: 230, y: y + 83 }])); LF.step(0.4);
    const h = LF.T.hint, c = LF.G.cells[0], s = h && h.s, corner = h && { x: h.x - 0.4 * s, y: h.fy * LF.H + 0.45 * s };
    return { z, l: { hint: h && h.kind, part: LF.T.part, d: c && corner ? Math.round(Math.hypot(corner.x - c.x, corner.y - c.y)) : null, r: c && c.r } };
  });
  check('game 4 opens on the battery: a Z guide', les.z.hint === 'z' && les.z.part === 'cell', les.z);
  check('after the Z, an L guide whose corner (where the cannon goes) is inside the battery\'s ring', les.l.hint === 'l' && les.l.part === 'fire' && les.l.d != null && les.l.d < les.l.r, les.l);
  check('no page errors while the guides are drawn', t.errors.length === 0, t.errors.slice(0, 3).join(' | '));
  await t.context.close();
}

// an older save that opened game 3's chest before it held the battery: it gets the blueprint and its atoms, once, and goes back to the Lab to make it
{
  const old = { v: 8, step: 'laser', got: true, won: 3, opened: 3, chest: 0, old: false, mats: { Na: 2, Cl: 2, Si: 2, O: 6, H: 4, F: 1, C: 1, Ag: 0, Li: 0 },
    lvl: all(1), own: { ...all(0), spear: 1, wall: 1, crawler: 1, hand: 1, laser: 1, mirror: 1 }, bp: { ...all(0), crawler: 1, hand: 1, laser: 1, mirror: 1 } };
  const t = await open(old);
  const o = await E(t.page, () => ({ step: LF.ob.step, v: LF.ob.v, li: LF.ob.mats.Li, c: LF.ob.mats.C, bp: LF.ob.bp.battery, own: LF.ob.own.battery }));
  check('an older save past game 3 gets the Battery blueprint, 1 Li and 6 C, and is sent to the Lab to make it', o.v === 9 && o.bp === 1 && o.own === 0 && o.li === 1 && o.c === 7 && o.step === 'makeL', o);
  await t.page.reload(); await sleep(400);
  const o2 = await E(t.page, () => ({ li: LF.ob.mats.Li, c: LF.ob.mats.C }));
  check('...only once', o2.li === 1 && o2.c === 7, o2);
  check('no page errors (old save)', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
