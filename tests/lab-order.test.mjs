// Headless checks for arranging the Lab (AR and combSlots in index.html): hold a construct and it comes up under your finger, carried over another of
// its line (of its honeycomb, on the Special screen) the two change places, and letting go keeps it so. Onto a slot: tests/slots. With real touches (Chrome's own, scrolling and all), in the headless shell: no windows.
// Usage: node tests/lab-order.test.mjs   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests; SHOTS=<folder>: also save pictures)
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${!ok && detail !== '' ? '  — ' + JSON.stringify(detail) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--allow-file-access-from-files'] });

const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog', 'well', 'fungus', 'tree', 'puffs', 'slime', 'crayon', 'springtail', 'duplicator', 'elytra', 'bunny', 'octo', 'disco', 'rift', 'strider', 'arc', 'bulb', 'brick', 'piranha', 'plasma'], all = v => Object.fromEntries(KS.map(k => [k, v]));
const own = { ...all(0), spear: 1, wall: 1, crawler: 1, hand: 1, ball: 1 };
const OB = { v: 9, step: 'done', got: true, won: 2, opened: 2, chest: 0, old: false, clr: 1, mats: {}, lvl: all(1), cards: all(0), own, bp: own, les: { hand: 1, laser: 1 } };
async function open(viewport = { width: 390, height: 844 }, ob = OB) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await context.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  const page = await context.newPage(), errors = []; page.on('pageerror', e => errors.push(String(e.stack || e.message).slice(0, 300)));
  await page.addInitScript(ob => { if (!localStorage.getItem('labfighters')) localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 2, rp: 400, best: 400, coins: 500, xp: 60 } })); }, ob);
  await page.goto(URL_); await page.waitForFunction(() => window.LF && LF.G && LFProgress.pro);
  const lab = async () => { await page.evaluate(() => { document.querySelectorAll('body > .ov').forEach(e => e.remove()); LF.showScr('build'); }); await sleep(500); await page.waitForFunction(() => Math.abs(document.getElementById('build').getBoundingClientRect().left) < 0.5); };   // (on a busy computer it may still be sliding in)
  await lab();
  const cdp = await context.newCDPSession(page); let at = null;
  const touch = (type, p) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: p ? [{ x: p[0], y: p[1], id: 1 }] : [] });
  const t = {
    page, context, errors, lab, E: (f, a) => page.evaluate(f, a),
    down: p => { at = p; return touch('touchStart', p); },
    move: async (p, n = 12) => { const [x, y] = at; for (let i = 1; i <= n; i++) { await touch('touchMove', [x + (p[0] - x) * i / n, y + (p[1] - y) * i / n]); await sleep(16); } at = p; },
    up: () => touch('touchEnd'),
    // i: a space of the line under the arrowhead (or of the special honeycomb, while that is open), or a construct in the list
    mid: i => page.evaluate(i => { const L = [...document.querySelectorAll('#cardsL .hcell.here')].filter(c => document.getElementById('labSpec').getAttribute('aria-selected') === 'true' ? LFSlots.core(c.dataset.k) < 0 : LFSlots.core(c.dataset.k) === 1), c = typeof i === 'number' ? L[i] : document.querySelector(`#cardsL .hcell.here[data-k="${i}"]`), r = c.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, i),
    order: () => page.evaluate(() => { const sp = document.getElementById('labSpec').getAttribute('aria-selected') === 'true'; return [...document.querySelectorAll('#cardsL .hcell.here[data-k]')].map(c => c.dataset.k).filter(k => sp ? LFSlots.core(k) < 0 : LFSlots.core(k) === 1); }),
    saved: () => page.evaluate(() => JSON.parse(localStorage.getItem('labfighters')).ob.comb),
    panel: () => page.evaluate(() => !document.getElementById('dpWrap').hidden),
    // every space where its line has it, one under the other in the list's order, and nothing left over from being carried
    tidy: () => page.evaluate(() => { const cs = [...document.querySelectorAll('#cardsL .hcell.here[data-k]')], y = {}; return !document.querySelector('.held,.slid') && cs.every(c => { const i = LFSlots.core(c.dataset.k), ok = !c.style.transform && (y[i] == null || c.offsetTop > y[i] + c.offsetHeight * 0.9); y[i] = c.offsetTop; return ok; }); }),
    shot: async n => { if (process.env.SHOTS) await page.screenshot({ path: path.join(process.env.SHOTS, n + '.png') }); },
  };
  t.carry = async (a, b, hold = 450) => { await t.down(await t.mid(a)); await sleep(hold); await t.move(Array.isArray(b) ? b : await t.mid(b)); await sleep(300); };
  return t;
}

const t = await open({ width: 390, height: 1000 }), was = await t.order(), LANE = ['ball', 'slime', 'springtail', 'crayon', 'arc', 'bulb', 'piranha'], full = () => t.saved().then(c => c.filter(k => LANE.includes(k)));
check('the Lab starts in the order you come by them, each kind in its line', was.join() === [...LANE].sort((a, b) => was.indexOf(a) - was.indexOf(b)).join() && was.length === LANE.length && was[0] === 'ball' && await t.tidy() && (await t.saved()).length === 0, was);

// ---------- 1. holding and swapping ----------   (on a tall phone, where the third of a line stands clear of the bottom bar: near that, the list scrolls by itself, which is part 3)
await t.down(await t.mid(0)); await sleep(200);
const early = await t.E(() => !!document.querySelector('.held')); await sleep(250);
const held = await t.E(() => document.querySelector('.held') && document.querySelector('.held').dataset.k);
check('a construct comes up once it has been held for a moment, not before', !early && held === was[0], { early, held });
const goal = await t.mid(2), home = await t.mid(0); await t.move(goal); await sleep(320); await t.shot('held');
const mid = await t.E(ks => { const r = k => { const b = document.querySelector(`#cardsL .hcell[data-k="${k}"]`).getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; }, g = document.getElementById('carry').getBoundingClientRect(); return { me: r(ks[0]), other: r(ks[2]), ghost: [g.left + g.width / 2, g.top + g.height / 2], scr: LF.scr }; }, was);
const near = (a, b, d = 3) => Math.hypot(a[0] - b[0], a[1] - b[1]) < d;
check('it follows the finger, and the card it is over has gone to its place', near(mid.ghost, goal) && near(mid.me, goal) && near(mid.other, home) && mid.scr === 'build', { mid, goal, home });
check('...nothing is changed yet', (await t.saved()).length === 0);
await t.up(); await sleep(450); await t.shot('dropped');
let want = was.slice(); [want[0], want[2]] = [want[2], want[0]];
check('letting go keeps it so: the two have changed places, the rest stand where they stood', JSON.stringify(await t.order()) === JSON.stringify(want) && await t.tidy() && !(await t.panel()), { got: await t.order(), want });
check('...and it is saved', JSON.stringify(await full()) === JSON.stringify(want) && (await t.saved()).length === KS.length, await t.saved());
await t.page.reload(); await t.page.waitForFunction(() => window.LF && LF.G && LFProgress.pro); await t.lab();
check('...and still so the next time the game opens', JSON.stringify(await t.order()) === JSON.stringify(want));
await t.carry(1, 2); await t.up(); await sleep(400); [want[1], want[2]] = [want[2], want[1]];
check('a locked one can be moved like any other', JSON.stringify(await t.order()) === JSON.stringify(want), await t.order());
await t.carry(1, 'bear'); await t.up(); await sleep(400);
check('not into another line: a projectile let go over a specimen goes home', JSON.stringify(await t.order()) === JSON.stringify(want) && await t.tidy(), await t.order());

const spaces = []; for (const i of [1, 2, 1]) spaces.push(await t.mid(i));
await t.down(home); await sleep(450); for (const q of spaces) { await t.move(q, 8); await sleep(60); }
await t.move(home); await sleep(300); await t.up(); await sleep(400);
check('carried round and brought back, everything is where it was', JSON.stringify(await t.order()) === JSON.stringify(want) && await t.tidy(), await t.order());
await t.carry(0, [385, 30]); await t.up(); await sleep(400);
check('let go away from every space, it goes home', JSON.stringify(await t.order()) === JSON.stringify(want) && await t.tidy(), await t.order());

// ---------- 2. tapping, scrolling and swiping still work ----------
const close = () => t.E(() => LF.closeSheet()).then(() => sleep(500));
let p = await t.mid('ball'); await t.down(p); await sleep(60); await t.up(); await sleep(600);
check('a quick tap opens the card', await t.panel()); await close();
p = await t.mid('ball'); await t.down(p); await sleep(520); await t.up(); await sleep(600);
check('so does a slow one that never moved', await t.panel() && await t.tidy()); await close();
p = await t.mid('ball'); await t.down(p); await sleep(1000); await t.up(); await sleep(600);
check('held for long and let go where it was: it just goes down again', !(await t.panel()) && await t.tidy() && JSON.stringify(await t.order()) === JSON.stringify(want));
await t.down([200, 400]); await t.move([60, 405]); await t.up(); await sleep(600);
check('a swipe across the cards still turns the page, and moves none of them', await t.E(() => LF.scr) !== 'build' && JSON.stringify(await full()) === JSON.stringify(want), await t.E(() => LF.scr));
await t.lab();
await t.carry(0, [380, 400]); const still = await t.E(() => [LF.scr, document.querySelectorAll('.pg.peek').length]); await t.up(); await sleep(400);
check('...but not while you are carrying one', still[0] === 'build' && still[1] === 0, still);

// the screen is made again while one is held (a case opened, the balance changed): nothing is lost, and the next hold works
const now = await t.order(); await t.carry(0, 2); await t.E(() => LF.showScr('build')); await sleep(100); await t.up(); await sleep(400);
const after = await t.order(); await t.carry(0, 1); await t.up(); await sleep(400);
const then = now.slice(); [then[0], then[1]] = [then[1], then[0]];
check('the list made again under your finger puts it back, and the next one can be held', [now, (() => { const x = now.slice(); [x[0], x[2]] = [x[2], x[0]]; return x; })()].some(x => JSON.stringify(x) === JSON.stringify(after)) && new Set(await t.order()).size === LANE.length && new Set(await t.saved()).size === KS.length && await t.tidy(), { now, after });
// the special ones, in their honeycomb
await t.E(() => LF.labTab('special')); await sleep(400); const sp0 = await t.order(); await t.carry(1, 0); await t.up(); await sleep(400); const sp1 = await t.order(), sw = sp0.slice(); [sw[0], sw[1]] = [sw[1], sw[0]];
check('two of the special ones change places the same way', sp0.length >= 3 && sp1.join() === sw.join(), { sp0, sp1 });
check('no page errors', !t.errors.length, t.errors); await t.context.close();

// ---------- 3. a small phone: the list scrolls ----------
const s = await open({ width: 320, height: 568 }), top = () => s.E(() => document.getElementById('paneCards').scrollTop);
const list = await s.E(() => document.getElementById('paneCards').getBoundingClientRect().top), nav = await s.E(() => document.getElementById('nav').getBoundingClientRect().top);   // (the list is what scrolls: it starts under the slots)
await s.down([160, list + 20]); await s.move([160, list - 110]); await s.up(); await sleep(700);
const sc = await top(); check('a finger that moves at once scrolls the list, and picks nothing up', sc > 60 && (await s.saved()).length === 0 && await s.tidy(), [sc, await s.saved()]);
await s.E(() => { document.getElementById('paneCards').scrollTop = 0; }); await sleep(200);
p = await s.mid(0); await s.down(p); await sleep(450); await s.move([p[0] + 40, Math.min(p[1] + 60, nav - 68)]); const s1 = await top();
check('a held card moves without the list scrolling along', s1 === 0, s1);
await s.move([p[0], nav - 12]); await sleep(1500); const s2 = await top(); await s.shot('small');
check('held near the bottom, the list scrolls on by itself', s2 > 80, s2);
const k0 = (await s.order())[0]; await s.move([p[0], nav - 80], 6); await sleep(300); await s.up(); await sleep(500); const o2 = await s.order();
check('...and it lands in the row that came up', o2.indexOf(k0) >= 2 && await s.tidy(), o2);
check('no page errors (small phone)', !s.errors.length, s.errors); await s.context.close();

// ---------- 4. what a save may hold ----------
for (const [name, comb, ok] of [
  ['a construct that is new since you arranged them comes after the others', KS.filter(k => k !== 'slime').reverse(), o => o.join() === KS.filter(k => LANE.includes(k) && k !== 'slime').reverse().join() + ',slime'],
  ['a damaged order is put right: every construct once, nothing else', ['wall', 'wall', 'zzz', 7, { a: 1 }, 'constructor', 'crayon'], o => o[0] === 'crayon' && o.length === LANE.length && new Set(o).size === LANE.length],
  ['...one that isn\'t a list is the usual order', 'spear', o => JSON.stringify(o) === JSON.stringify(was)]]) {
  const q = await open(undefined, { ...OB, comb }), o = await q.order(); check(name, ok(o) && await q.tidy() && !q.errors.length, { o, e: q.errors }); await q.context.close();
}
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
