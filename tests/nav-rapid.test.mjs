// Tapping round the bottom bar as fast as fingers go, headless: with the 3D arena loaded (as on the phone), quick taps,
// two thumbs at once and taps landing mid-swipe never throw, never leave a page half slid in, and the bar always lights
// the page that is showing. A tap that takes you into the Sandbox while a page is being swiped drops the swipe cleanly.
// Chrome headless shell, real touch events, no windows. Usage: node tests/nav-rapid.test.mjs [path/to/index.html]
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
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
const page = await context.newPage(), errors = [];
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
await page.addInitScript(() => {
  const ob = { v: 5, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false, mats: { Na: 24, Cl: 16, Si: 6, O: 12, H: 20, F: 4, C: 10, Ag: 4 },
    copies: { spear: 6, wall: 1, crawler: 2, hand: 2, ball: 0, laser: 0, mirror: 0 }, lvl: { spear: 3, wall: 2, crawler: 2, hand: 1, ball: 1, laser: 1, mirror: 1 },
    own: { spear: 1, wall: 1, crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1, bear: 1, battery: 1 }, bp: { crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1 } };
  if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000, claimed: { lab1: 1 } } })); }
});
await page.goto(pathToFileURL(FILE).href + '?a3');
await page.waitForFunction(() => window.LF && window.LF.G);
await page.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 60000 });
check('the 3D arena is loaded, as on the phone', await page.evaluate(() => LF.arena3d().on));
const E = (fn, arg) => page.evaluate(fn, arg);
const tc = await context.newCDPSession(page);
const T = (type, pts) => tc.send('Input.dispatchTouchEvent', { type, touchPoints: pts.map(([x, y, id]) => ({ x, y, id, radiusX: 8, radiusY: 8, force: 1 })) });
const boxes = await E(() => [...document.querySelectorAll('.nv')].map(b => { const r = b.getBoundingClientRect(); return { go: b.dataset.go, x: r.x + r.width / 2, y: r.y + r.height * 0.6 }; }));
const state = () => E(() => {   // what shows, what the bar lights, and any page left slid part way
  const at = LF.scr === 'duel' ? 'social' : LF.scr === 'rewards' ? 'home' : LF.scr === 'arena' ? 'sandbox' : LF.scr;
  const on = [...document.querySelectorAll('[id^=pg].on')].map(e => e.id), lit = [...document.querySelectorAll('.nv.on')].map(b => b.dataset.go);
  const slid = [...document.querySelectorAll('[id^=pg]')].filter(e => e.style.transform && e.style.transform !== 'translateX(0px)' || e.classList.contains('peek')).map(e => e.id + ' ' + e.style.transform);
  return { scr: LF.scr, at, on, lit, slid, shell: !document.getElementById('shell').hidden };
});
const settled = s => s.shell && s.on.length === 1 && s.lit.length === 1 && s.lit[0] === s.at && !s.slid.length;
let last = null, seed = 7;
const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
const pick = () => { let b; do b = boxes[Math.floor(rnd() * boxes.length)]; while (b.go === last); last = b.go; return b; };
const wait = ms => page.waitForTimeout(ms);

// ---------- quick taps, one after another, 25-90 ms apart ----------
for (let i = 0; i < 80; i++) { const a = pick(); await T('touchStart', [[a.x, a.y, 1]]); await wait(15 + rnd() * 25); await T('touchEnd', []); await wait(25 + rnd() * 65); }
await wait(900);
let s = await state();
check('80 quick taps round the bar: one page showing, the bar lighting it, nothing left half slid', settled(s), s);

// ---------- two thumbs: the next lands before the last one lifts ----------
for (let i = 0; i < 60; i++) {
  const a = pick(), b = pick();
  await T('touchStart', [[a.x, a.y, 1]]); await wait(10 + rnd() * 25); await T('touchStart', [[a.x, a.y, 1], [b.x, b.y, 2]]);
  await wait(5 + rnd() * 20); await T('touchEnd', [[b.x, b.y, 2]]); await wait(5 + rnd() * 20); await T('touchEnd', []); await wait(20 + rnd() * 50);
}
await wait(900);
s = await state();
check('60 two-thumb taps: the same', settled(s), s);

// ---------- a page being swiped when a tap takes you into the Sandbox (and back out) ----------
const swipeThen = async (from, go) => {
  await E(f => LF.showScr(f, { instant: true }), from); await wait(150);
  const y = 420, x0 = 300;
  await T('touchStart', [[x0, y, 3]]);
  for (let k = 1; k <= 4; k++) { await T('touchMove', [[x0 - k * 24, y + k, 3]]); await wait(16); }
  const mid = await E(() => ({ slid: [...document.querySelectorAll('[id^=pg]')].filter(e => e.style.transform).length }));
  await E(g => document.querySelector(`.nv[data-go="${g}"]`).click(), go);   // the tap lands while the finger is still swiping
  for (let k = 5; k <= 9; k++) { await T('touchMove', [[x0 - k * 24, y + k, 3]]); await wait(16); }
  await T('touchEnd', []); await wait(700);
  return { mid, s: await state() };
};
let errs0 = errors.length;
let r = await swipeThen('shop', 'sandbox');
check('mid-swipe, a tap into the Sandbox: the swipe is dropped, the Sandbox shows, no page left slid over it', r.mid.slid > 0 && settled(r.s) && r.s.scr === 'arena' && errors.length === errs0, { r, errors: errors.slice(errs0) });
errs0 = errors.length;
r = await swipeThen('build', 'home');
check('mid-swipe, a tap onto another page: that page shows, nothing left slid', settled(r.s) && r.s.scr === 'home' && errors.length === errs0, { r, errors: errors.slice(errs0) });

check('no page errors', errors.length === 0, errors.slice(0, 6).join(' | '));
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
