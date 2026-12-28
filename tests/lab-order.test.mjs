// Headless checks for arranging the Lab (AR and combSlots in index.html): hold a construct and it comes up under your finger, carried over another
// space the two change places, and letting go keeps it so. With real touches (Chrome's own, scrolling and all), in the headless shell: no windows.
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

const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog', 'well', 'fungus', 'tree', 'puffs', 'slime', 'crayon', 'springtail', 'duplicator', 'elytra', 'bunny', 'octo', 'disco', 'rift'], all = v => Object.fromEntries(KS.map(k => [k, v]));
const own = { ...all(0), spear: 1, wall: 1, crawler: 1, hand: 1, ball: 1 };
const OB = { v: 9, step: 'done', got: true, won: 2, opened: 2, chest: 0, old: false, clr: 1, mats: {}, lvl: all(1), cards: all(0), own, bp: own, les: { hand: 1, laser: 1 } };
async function open(viewport = { width: 390, height: 844 }, ob = OB) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await context.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  const page = await context.newPage(), errors = []; page.on('pageerror', e => errors.push(String(e.stack || e.message).slice(0, 300)));
  await page.addInitScript(ob => { if (!localStorage.getItem('badchem-alpha2')) localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 2, rp: 400, best: 400, coins: 500, xp: 60 } })); }, ob);
  await page.goto(URL_); await page.waitForFunction(() => window.LF && LF.G && LFProgress.pro);
  const lab = async () => { await page.evaluate(() => { document.querySelectorAll('body > .ov').forEach(e => e.remove()); LF.showScr('build'); }); await sleep(500); };
  await lab();
  const cdp = await context.newCDPSession(page); let at = null;
  const touch = (type, p) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: p ? [{ x: p[0], y: p[1], id: 1 }] : [] });
  const t = {
    page, context, errors, lab, E: (f, a) => page.evaluate(f, a),
    down: p => { at = p; return touch('touchStart', p); },
    move: async (p, n = 12) => { const [x, y] = at; for (let i = 1; i <= n; i++) { await touch('touchMove', [x + (p[0] - x) * i / n, y + (p[1] - y) * i / n]); await sleep(16); } at = p; },
    up: () => touch('touchEnd'),
    mid: i => page.evaluate(i => { const c = typeof i === 'number' ? document.querySelectorAll('#cardsL .hcell')[i] : document.querySelector(`.hcell[data-k="${i}"]`), r = c.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, i),
    order: () => page.evaluate(() => [...document.querySelectorAll('#cardsL .hcell')].map(c => c.dataset.k || null)),
    saved: () => page.evaluate(() => JSON.parse(localStorage.getItem('badchem-alpha2')).ob.comb),
    panel: () => page.evaluate(() => !document.getElementById('dpWrap').hidden),
    // every space where the honeycomb has it, in the list's order, and nothing left over from being carried
    tidy: () => page.evaluate(() => { const cs = [...document.querySelectorAll('#cardsL .hcell')], w = cs[0].offsetWidth, p = cs.map(c => [c.offsetLeft, c.offsetTop]); return !document.querySelector('.held,.slid') && cs.every(c => !c.style.transform) && p.every(([x, y], i) => !i || y > p[i - 1][1] + 1 || Math.abs(y - p[i - 1][1]) < 1 && x > p[i - 1][0] + w * 0.9); }),
    shot: async n => { if (process.env.SHOTS) await page.screenshot({ path: path.join(process.env.SHOTS, n + '.png') }); },
  };
  t.carry = async (a, b, hold = 450) => { await t.down(await t.mid(a)); await sleep(hold); await t.move(Array.isArray(b) ? b : await t.mid(b)); await sleep(300); };
  return t;
}

const t = await open(), was = await t.order();
check('the Lab starts in the order you come by them, the last row made up with MORE SOON', was.slice(0, KS.length).every(Boolean) && was.length === 23 && was.slice(KS.length).every(k => k === null) && await t.tidy() && (await t.saved()).length === 0, was);

// ---------- 1. holding and swapping ----------
await t.down(await t.mid(0)); await sleep(200);
const early = await t.E(() => !!document.querySelector('.held')); await sleep(250);
const held = await t.E(() => document.querySelector('.held') && document.querySelector('.held').dataset.k);
check('a construct comes up once it has been held for a moment, not before', !early && held === was[0], { early, held });
const goal = await t.mid(4), home = await t.mid(0); await t.move(goal); await sleep(320); await t.shot('held');
const mid = await t.E(() => { const r = k => { const b = document.querySelector(`.hcell[data-k="${k}"]`).getBoundingClientRect(); return [b.left + b.width / 2, b.top + b.height / 2]; }; return { me: r('spear'), other: document.querySelectorAll('#cardsL .hcell')[4].getBoundingClientRect().toJSON(), scr: LF.scr }; });
const near = (a, b, d = 3) => Math.hypot(a[0] - b[0], a[1] - b[1]) < d;
check('it follows the finger, and the card it is over has gone to its place', near(mid.me, goal) && near([mid.other.x + mid.other.width / 2, mid.other.y + mid.other.height / 2], home) && mid.scr === 'build', { mid, goal, home });
check('...nothing is changed yet', (await t.saved()).length === 0);
await t.up(); await sleep(450); await t.shot('dropped');
let want = was.slice(); [want[0], want[4]] = [want[4], want[0]];
check('letting go keeps it so: the two have changed places, the rest stand where they stood', JSON.stringify(await t.order()) === JSON.stringify(want) && await t.tidy() && !(await t.panel()), { got: await t.order(), want });
check('...and it is saved', JSON.stringify(await t.saved()) === JSON.stringify(want), await t.saved());
await t.page.reload(); await t.page.waitForFunction(() => window.LF && LF.G && LFProgress.pro); await t.lab();
check('...and still so the next time the game opens', JSON.stringify(await t.order()) === JSON.stringify(want));

await t.carry(1, 12); await t.up(); await sleep(400); [want[1], want[12]] = [want[12], want[1]];
check('it can go to a MORE SOON space too, which comes back to where it was', JSON.stringify(await t.order()) === JSON.stringify(want) && await t.tidy(), await t.order());
const lk = want.indexOf('battery'); await t.carry(lk, 2); await t.up(); await sleep(400); [want[lk], want[2]] = [want[2], want[lk]];
check('a locked one can be moved like any other', JSON.stringify(await t.order()) === JSON.stringify(want), await t.order());

const spaces = []; for (const i of [2, 3, 4]) spaces.push(await t.mid(i));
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
check('a swipe across the cards still turns the page, and moves none of them', await t.E(() => LF.scr) !== 'build' && JSON.stringify(await t.saved()) === JSON.stringify(want), await t.E(() => LF.scr));
await t.lab();
await t.carry(0, [380, 400]); const still = await t.E(() => [LF.scr, document.querySelectorAll('.pg.peek').length]); await t.up(); await sleep(400);
check('...but not while you are carrying one', still[0] === 'build' && still[1] === 0, still);

// the screen is made again while one is held (a case opened, the balance changed): nothing is lost, and the next hold works
const now = await t.order(); await t.carry(0, 3); await t.E(() => LF.showScr('build')); await sleep(100); await t.up(); await sleep(400);
const after = await t.order(); await t.carry(0, 1); await t.up(); await sleep(400);
const then = now.slice(); [then[0], then[1]] = [then[1], then[0]];
check('the list made again under your finger puts it back, and the next one can be held', [now, (() => { const x = now.slice(); [x[0], x[3]] = [x[3], x[0]]; return x; })()].some(x => JSON.stringify(x) === JSON.stringify(after)) && new Set((await t.order()).filter(Boolean)).size === KS.length && await t.tidy(), { now, after });
check('no page errors', !t.errors.length, t.errors); await t.context.close();

// ---------- 3. a small phone: the list scrolls ----------
const s = await open({ width: 320, height: 568 }), top = () => s.E(() => document.getElementById('paneCards').scrollTop);
await s.down([160, 330]); await s.move([160, 200]); await s.up(); await sleep(700);
const sc = await top(); check('a finger that moves at once scrolls the list, and picks nothing up', sc > 60 && (await s.saved()).length === 0 && await s.tidy(), sc);
await s.E(() => { document.getElementById('paneCards').scrollTop = 0; }); await sleep(200);
p = await s.mid(0); await s.down(p); await sleep(450); await s.move([p[0] + 40, p[1] + 60]); const s1 = await top();
check('a held card moves without the list scrolling along', s1 === 0, s1);
const nav = await s.E(() => document.getElementById('nav').getBoundingClientRect().top); await s.move([160, nav - 12]); await sleep(1500); const s2 = await top(); await s.shot('small');
check('held near the bottom, the list scrolls on by itself', s2 > 80, s2);
const k0 = (await s.order())[0]; await s.up(); await sleep(500); const o2 = await s.order();
check('...and it lands in the row that came up', o2.indexOf(k0) > 7 && await s.tidy(), o2);
check('no page errors (small phone)', !s.errors.length, s.errors); await s.context.close();

// ---------- 4. what a save may hold ----------
for (const [name, comb, ok] of [
  ['a construct that is new since you arranged them takes the first empty space', ['wall', null, 'spear', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog', 'well', 'tree', 'puffs', 'slime', 'crayon', 'springtail', 'duplicator', 'elytra', 'bunny', 'octo', 'disco', 'rift', 'crawler'], o => o[0] === 'wall' && o[1] === 'fungus' && o[2] === 'spear' && o.length === 23 && !o.includes(null)],
  ['a damaged order is put right: every construct once, nothing else', ['wall', 'wall', 'zzz', 7, { a: 1 }, 'constructor', 'spear'], o => o[0] === 'wall' && o.filter(Boolean).length === KS.length && new Set(o.filter(Boolean)).size === KS.length && o[6] === 'spear'],
  ['...one that isn\'t a list is the usual order', 'spear', o => JSON.stringify(o) === JSON.stringify(was)]]) {
  const q = await open(undefined, { ...OB, comb }), o = await q.order(); check(name, ok(o) && await q.tidy() && !q.errors.length, { o, e: q.errors }); await q.context.close();
}
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
