// Headless checks for collecting: whatever you get goes where it is kept, and you see it go (js/ui/haul.js; README, "Collecting").
// Cards and atoms bought or handed over pour down onto a pile as their number climbs, then fly into the Laboratory one by one; what came out
// of a case goes from where it stands; Platinum Credits go to their balance, and the credits in a case onto theirs. Its clock is stopped and
// moved on by hand. Chrome's headless shell (no windows).
// Usage: node tests/collect.test.mjs [folder for pictures]   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests)
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;
const SHOTS = process.argv[2] || null; if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${!ok && detail !== '' ? '  — ' + JSON.stringify(detail) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--allow-file-access-from-files', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog', 'well'], all = v => Object.fromEntries(KS.map(k => [k, v]));
const OB = { v: 9, step: 'done', got: true, won: 2, opened: 2, chest: 0, old: false, clr: 1, lvl: { ...all(1), hand: 3, frog: 3, laser: 7, well: 7 }, cards: all(0), own: { ...all(1), well: 0 }, bp: all(1), les: all(1),
  mats: Object.fromEntries(['H', 'Li', 'C', 'O', 'F', 'Na', 'Si', 'Cl', 'Ag'].map(m => [m, 40])) };
async function open(o = {}) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: o.reduce ? 'reduce' : 'no-preference' });
  await context.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  const page = await context.newPage(), errors = []; page.setDefaultTimeout(40000); page.on('pageerror', e => errors.push(String(e.stack || e.message).slice(0, 300)));
  await page.addInitScript(ob => { if (!localStorage.getItem('badchem-alpha2')) localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 5, rp: 1900, best: 1900, coins: 5000, bucks: 900 } })); }, OB);
  await page.goto(URL_ + (o.q || '')); await page.waitForFunction(() => window.LF && LF.G && LFProgress.pro && LFUI.H);
  await page.evaluate(() => { document.querySelectorAll('body > .ov').forEach(e => e.remove()); LFUI.haul.hold = true;
    // what is on screen: how many cards are still to land or to go in, the numbers, and where they go
    window.HL = () => { const C = LFUI.haul.cur; return C ? { phase: C.phase, kinds: C.piles.map(p => [p.kind, p.t.k || p.t.to || 'style', p.n, p.m]), in: C.piles.map(p => p.in), got: C.piles.map(p => p.got), lb: [...document.querySelectorAll('.hl-n')].map(e => e.textContent), up: [...document.querySelectorAll('.hl-p .on b')].map(e => e.textContent), to: Object.fromEntries(Object.entries(C.to).map(([k, D]) => [k, D.own ? 'own' : D.el.dataset.go || D.el.id])) } : null; };
    window.till = f => { const V = LFUI.haul; let t = 0; while (V.cur && t < 12 && !f(V.cur)) { V.step(1 / 60); t += 1 / 60; } return t; }; });
  return { context, page, errors };
}
const E = (p, f, a) => p.evaluate(f, a), up = p => p.waitForFunction(() => LFUI.haul.cur && LFUI.haul.cur.ready);
const shot = async (p, n) => { if (SHOTS) { await sleep(200); await p.screenshot({ path: path.join(SHOTS, n + '.png') }); } };
const errs = [];

// ---------- 1. forty Bouncy Bombs, bought ----------
{
  const { context, page, errors } = await open();
  const buy = async n => {
    await E(page, n => { LFProgress.deals(); LFProgress.pro.deals.list[1] = { cards: { ball: n }, price: 100 }; LFProgress.pro.deals.got = []; LF.showScr('shop'); LFUI.refresh(); }, n); await sleep(500);
    await E(page, () => [...document.querySelectorAll('[data-deal]')].find(b => /Bouncy Bomb/.test(b.getAttribute('aria-label'))).click()); await sleep(400);
    const was = await E(page, () => [LF.ob.cards.ball || 0, LFProgress.coins()]); await E(page, () => document.querySelector('.sh [data-buy]').click()); await up(page); return was;
  };
  const was = await buy(40), a = await E(page, () => ({ h: HL(), n: LF.ob.cards.ball, c: LFProgress.coins(), saved: JSON.parse(localStorage.getItem('badchem-alpha2')).ob.cards.ball }));
  check('forty Bouncy Bombs: they are yours at once, whatever happens to the show', a.n === was[0] + 40 && a.c === was[1] - 100 && a.saved === a.n, [was, a]);
  check('...forty cards, one for each', a.h.phase === 'deal' && a.h.kinds.join() === 'card,ball,40,40', a.h);
  const mid = await E(page, () => { const t = till(C => C.piles[0].in >= 20); return [t, HL()]; }); await shot(page, '1-pour');
  check('...they come down one after another, and the number climbs with them', mid[1].in[0] >= 20 && mid[1].in[0] < 30 && mid[1].lb[0] === '×' + mid[1].in[0], mid);
  const down = await E(page, () => { const t = till(C => C.phase !== 'deal'); return [t, HL()]; }); await shot(page, '2-pile');
  check('...until all forty lie there', down[1].in[0] === 40 && down[1].lb[0] === '×40' && mid[0] + down[0] < 2, [mid[0], down]);
  const fly = await E(page, () => { const t = till(C => C.piles[0].got >= 15), b = document.querySelector('#nav .nv[data-go="build"]').getBoundingClientRect(), C = LFUI.haul.cur, D = C.to.lab; return [t, HL(), D.x > b.left && D.x < b.right && D.y > b.top && D.y < b.bottom]; }); await shot(page, '3-in');
  check('...then they fly into the Laboratory, on the menu\'s bar, one by one, and it counts them', fly[1].to.lab === 'build' && fly[2] && fly[1].got[0] >= 15 && fly[1].got[0] < 25 && fly[1].up[0] === '+' + fly[1].got[0], fly);
  const end = await E(page, () => { let cv = LFUI.haul.cur.cv, pics = LFUI.haul.cur.pics.slice(), last = null; const t = till(C => { last = HL(); return false; }); return { t, last, cv: cv.width, pics: pics.filter(c => c && c.width > 1).length, n: pics.length, cur: !!LFUI.haul.cur }; });
  check('...all forty, +40, and it is over in a few seconds', end.last.got[0] === 40 && end.last.up[0] === '+40' && !end.cur && mid[0] + down[0] + fly[0] + end.t < 4.5, [end, mid[0] + down[0] + fly[0] + end.t]);
  await sleep(500); check('...and it leaves nothing behind: no layer, no pictures in memory', await E(page, () => !document.querySelector('.hl,.hl-bal')) && end.cv === 1 && end.pics === 0 && end.n > 1, end);

  await buy(40); const quick = await E(page, () => { const tap = () => document.querySelector('.hl').dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, cancelable: true })); LFUI.haul.step(0.3); tap(); const t = till(C => C.phase !== 'deal'), n = LF.ob.cards.ball; tap(); return [t, !!LFUI.haul.cur, LF.ob.cards.ball === n, document.querySelector('.hl-p .on b, .hl-p b').textContent]; });
  check('a tap hurries them, and the next skips the rest: all forty are in', quick[0] < 0.8 && !quick[1] && quick[2] && quick[3] === '+40', quick); await sleep(400);
  await buy(500); const many = await E(page, () => { const k = HL(); till(C => C.phase !== 'deal'); const lb = HL().lb[0]; let l; till(() => { l = HL(); return false; }); return [k.kinds[0], lb, l.up[0]]; });
  check('five hundred: no more than 48 drawn, and the numbers are right', many[0][2] === 500 && many[0][3] === 48 && many[1] === '×500' && many[2] === '+500', many);

  await buy(12); check('a match beginning, or the app put away, ends it: they are yours all the same', await E(page, () => { const n = LF.ob.cards.ball; LFUI.haul.step(0.4); Object.defineProperty(document, 'hidden', { configurable: true, get: () => true }); document.dispatchEvent(new Event('visibilitychange')); delete document.hidden; return !LFUI.haul.cur && LF.ob.cards.ball === n; }));
  await sleep(400);

  // atoms: all kinds at once
  await E(page, () => { window.DONE = 0; LFUI.haul.deal([{ kind: 'atom', k: 'H', n: 9 }, { kind: 'atom', k: 'O', n: 5 }, { kind: 'atom', k: 'Na', n: 7 }], () => { DONE++; }); }); await up(page);
  const at = await E(page, () => { LFUI.haul.step(0.5); const a = HL(); till(C => C.phase !== 'deal'); const b = HL(); let l; till(() => { l = HL(); return false; }); return [a.in, b.lb, l.up, DONE]; });
  check('atoms: every kind at once, each with its number, and one count of them all', at[0].every(n => n > 0) && at[1].join() === '×9,×5,×7' && at[2].join() === '+21' && at[3] === 1, at);

  // what you hear: what is bought or claimed has its one sound already; out of a case, the case's own
  const heard = await E(page, async () => { const L = new Set(), p = LFUI.H.play; LFUI.H.play = (k, o) => { L.add(k); }; const run = async f => { L.clear(); f(); while (!LFUI.haul.cur.ready) await new Promise(r => setTimeout(r, 20)); till(() => false); return [...L].sort().join(); }; const r = [await run(() => LFUI.haul.deal([{ kind: 'card', k: 'ball', n: 6 }])), await run(() => LFUI.haul.send([{ kind: 'card', k: 'ball', n: 6, at: new DOMRect(150, 200, 80, 92) }]))]; LFUI.H.play = p; return r; });
  check('what is bought makes no sound of its own (the purchase sound plays alone); out of a case they tick and land like the case', heard[0] === '' && heard[1] === 'kfly,kland,ktick', heard);

  errs.push(...errors); await context.close();
}

// ---------- 2. out of a case ----------
{
  const { context, page, errors } = await open({ q: '?a3' });
  const film = async (got, o = {}) => { await E(page, ([got, o]) => LFUI.H.reveal(got, Object.assign({ title: 'Briefcase', tier: 'small' }, o), () => { window.OUT = (window.OUT || 0) + 1; }), [got, o]); await page.waitForFunction(() => LF.kit.K.on && LF.kit.K.ready); await E(page, () => { const K = LF.kit.K; K.hold = true; for (let i = 0; i < 5000 && !K.shown; i++) LF.kit.step(1 / 30); LF.kit.step(1.5); }); await sleep(500); };
  await E(page, () => { LFUI.credits.can = () => false; LF.showScr('shop'); LFProgress.pro.bucks += 5; LFProgress.save(); });
  await film({ coins: 0, bucks: 5, cards: { laser: 2, ball: 12 }, mats: { H: 6, O: 4 }, bp: [] });
  const spots = await E(page, () => { const at = [...document.querySelectorAll('#kitLoot .hx')].map(e => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }); document.querySelector('#kitGo').click(); return at; });      // (measured as it is pressed: they sway a little)
  await up(page);
  const a = await E(page, () => { const C = LFUI.haul.cur; return { h: HL(), at: C.piles.filter(p => p.kind === 'card').map(p => [p.x, p.y]), bk: document.querySelector('#resbar [data-bucks] b').textContent, own: LFProgress.bucks() }; });
  check('Collect: cards and atoms go from where they stand to the Laboratory', a.h.kinds.map(k => k.join(':')).sort().join() === 'atom:H:6:6,atom:O:4:4,card:ball:12:12,card:laser:2:2' && a.h.to.lab === 'build' && a.at.length === 2 && a.at.every(p => spots.some(s => Math.hypot(s[0] - p[0], s[1] - p[1]) < 3)), [a, spots]);
  check('...and the Platinum Credits to their balance, which counts up as they land', a.own === 905 && a.bk === '900', a);
  const b = await E(page, () => { let l; till(() => { l = HL(); return false; }); return l.up; }); check('...a count of the cards, and one of the atoms', b.slice().sort().join() === '+10,+14', b);
  check('...it ends right, and the case is closed', await page.waitForFunction(() => document.querySelector('#resbar [data-bucks] b').textContent === '905' && !LF.kit.K.on && OUT === 1).then(() => true, () => false));

  // a credit heap in the film lands on your balance
  await E(page, () => { LF.kit.K.hold = false; delete LFUI.credits.can; LFUI.credits.can = () => true; LFUI.credits.hold = true; LFProgress.pro.coins = 5060; LFProgress.save(); LFUI.H.reveal({ coins: 60, cards: {}, mats: {}, bp: [] }, { title: 'Briefcase', tier: 'small' }, () => {}); }); await page.waitForFunction(() => LF.kit.K.on && LF.kit.K.ready);
  const chip = () => E(page, () => { const e = document.querySelector('#kit .hl-bal b'); return e && e.textContent; });
  await E(page, () => { const K = LF.kit.K; K.hold = true; for (let i = 0; i < 1500 && !LFUI.credits.cur; i++) LF.kit.step(1 / 30); }); const c0 = await chip();
  await E(page, () => { const C = LFUI.credits; for (let i = 0; i < 1500 && C.cur && C.cur.phase !== 'fly'; i++) C.step(1 / 60); C.step(0.55); }); const c1 = await chip(); await E(page, () => { const C = LFUI.credits; for (let i = 0; i < 1500 && C.cur; i++) C.step(1 / 60); }); const c2 = await chip(), n = s => +String(s).replace(/\D/g, '');
  check('credits out of a case fall, and land on your balance, over them in the film', n(c0) === 5000 && n(c1) > 5000 && n(c1) < 5060 && n(c2) === 5060, [c0, c1, c2]);
  await sleep(1400); check('...which then goes again', await chip() === null);
  await E(page, () => { LF.kit.K.hold = false; LFUI.credits.hold = false; LFUI.credits.can = () => false; LF.kit.skip(); }); await page.waitForFunction(() => !document.getElementById('kitGo').hidden); await E(page, () => document.querySelector('#kitGo').click()); await page.waitForFunction(() => !LF.kit.K.on);

  // no bar in sight: a tile of its own
  await E(page, () => LFUI.H.page('pass')); await sleep(900); await film({ mats: { H: 9, O: 5 }, bp: [], coins: 0 }, { title: 'Atoms', tier: undefined }); await E(page, () => document.querySelector('#kitGo').click()); await up(page);
  await sleep(400);      // (it slides in, by the phone's own clock)
  const d = await E(page, () => { LFUI.haul.step(0.3); const r = document.querySelector('.hl-d').getBoundingClientRect(); return [HL().to, document.querySelector('.hl-d').textContent, r.top > 0 && r.bottom <= innerHeight]; }); await shot(page, '4-pass');
  check('over the Bad Pass, where the menu\'s bar is out of sight, the Laboratory\'s tile comes up by itself', d[0].lab === 'own' && d[1] === 'Laboratory' && d[2], d);
  await E(page, () => { till(() => false); }); await page.waitForFunction(() => !LF.kit.K.on); await E(page, () => { LF.kit.K.hold = false; });
  errs.push(...errors); await context.close();
}

// ---------- 3. something to wear, a new clearance's cards, and less motion ----------
{
  const { context, page, errors } = await open();
  await E(page, () => { LFUI.credits.can = () => false; LF.goHome(); }); await sleep(600);
  await E(page, () => { const c = document.createElement('canvas'); c.width = c.height = 90; c.getContext('2d').fillRect(0, 0, 90, 90); LFUI.haul.send([{ kind: 'look', pic: c, at: new DOMRect(150, 200, 90, 90) }, { kind: 'look', to: 'arena', pic: c, at: new DOMRect(150, 320, 90, 90) }]); }); await up(page);
  await sleep(400); const l = await E(page, () => { const t = HL().to, D = LFUI.haul.cur.to.style, r = D.el.getBoundingClientRect(); return [t, D.x >= r.left && D.x <= r.right && D.y >= r.top && D.y <= r.bottom, document.querySelectorAll('.hl-p').length]; });
  check('something to wear goes to Customize, an arena to the Sandbox, with no number over them', ['own', 'stArm'].includes(l[0].style) && l[0].arena === 'sandbox' && l[1] && l[2] === 0, l);
  await E(page, () => { till(() => false); });

  await E(page, () => { for (const k of ['slime', 'disco']) { LF.ob.own[k] = 0; LF.ob.bp[k] = 1; } LFUI.results.promo(2, () => {}); }); await page.waitForSelector('#promo [data-act="go"]'); await sleep(500); await E(page, () => document.querySelector('#promo [data-act="go"]').click()); await up(page);
  const p = await E(page, () => HL()); check('a new clearance: "Get your cards" puts them into the Laboratory', p.kinds.length >= 2 && p.kinds.every(k => k[0] === 'card' && k[2] === 1) && p.to.lab === 'build', p); await E(page, () => { till(() => false); });
  check('it holds up nothing: the page under it has changed already', await page.waitForFunction(() => LF.scr === 'build', null, { timeout: 3000 }).then(() => true, () => false)); errs.push(...errors); await context.close();

  const r = await open({ reduce: true }); const q = await E(r.page, () => { let n = 0; LFUI.haul.deal([{ kind: 'card', k: 'ball', n: 40 }], () => { n++; }); return [n, !!LFUI.haul.cur, !!document.querySelector('.hl')]; });
  check('a phone set to less motion: no show, they are simply yours', q[0] === 1 && !q[1] && !q[2], q); errs.push(...r.errors); await r.context.close();
}
check('nothing threw an error', errs.length === 0, errs);
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
