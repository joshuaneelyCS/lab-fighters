// Headless checks that a tap which sounds always does something (TAP, ACT and tapActs in index.html). On the iPhone, Safari
// sends no click when the finger slid a little as it tapped (8 to 11 px), so a tab sounded and stayed where it was: here the
// touch arrives without its click, as there. The bottom bar acts on the touch itself, any other button is pressed a moment later, nothing is pressed twice, and a
// touch that only stops a gliding list neither sounds nor presses. Chrome's headless shell, no windows.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const PW = process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core');
const { chromium } = require(PW);
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery'], all = v => Object.fromEntries(KS.map(k => [k, v]));
const DONE = { v: 9, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false,
  mats: { Na: 4, Cl: 4, Si: 2, O: 4, H: 4, F: 2, C: 4, Ag: 2, Li: 1 }, lvl: all(1), own: all(1), bp: all(1) };

const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
const page = await context.newPage(), errors = [];
page.on('pageerror', e => errors.push(e.message));
await page.addInitScript(ob => { localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: false, name: '', ob, sv: 2 })); }, DONE);
await page.goto(URL_);
await page.waitForFunction(() => window.LF && window.LF.G && window.LF.scr === 'home', null, { timeout: 15000 });
await page.evaluate(() => {
  LFProgress.finishTutorial(); LFProgress.takeWelcome(); document.querySelectorAll('body > .ov').forEach(e => e.remove()); LF.goHome();
  window.ptr = (type, el, x, y) => el.dispatchEvent(new PointerEvent(type, { bubbles: true, cancelable: true, composed: true, pointerId: 7, pointerType: 'touch', isPrimary: true, button: type === 'pointermove' ? -1 : 0, clientX: x, clientY: y }));
  window.mid = s => { const e = typeof s === 'string' ? document.querySelector(s) : s, r = e.getBoundingClientRect(); return [e, r.left + r.width / 2, r.top + r.height / 2]; };
  window.touchOnly = s => { const [e, x, y] = mid(s); ptr('pointerdown', e, x, y); ptr('pointerup', e, x, y); };   // the touch, and no click after it
  // a button of our own, over everything, counting its presses
  const b = document.createElement('button'); b.id = 'tst'; b.textContent = 'x'; b.style.cssText = 'position:fixed;z-index:999;left:150px;top:300px;width:90px;height:60px'; b.n = 0; b.onclick = () => b.n++; document.body.append(b);
});
const E = (f, a) => page.evaluate(f, a);
const finger = async sel => { const [x, y] = await E(s => mid(s).slice(1), sel); await page.touchscreen.tap(x, y); };   // a real finger, click and all

// ---------- 1. the bottom bar ----------
const trip = [];
for (const go of ['social', 'build', 'shop', 'home', 'sandbox', 'build', 'home']) trip.push([go, await E(g => { touchOnly(`#nav [data-go="${g}"]`); return LF.scr; }, go)]);
check('every tab opens its page as the finger lifts, even when no click comes', trip.every(([g, at]) => at === (g === 'sandbox' ? 'arena' : g)), trip);
await sleep(500);
const navs = await E(() => { window.nv = {}; for (const b of document.querySelectorAll('#nav .nv')) b.addEventListener('click', () => { nv[b.dataset.go] = (nv[b.dataset.go] || 0) + 1; }); return true; });
for (const go of ['social', 'build', 'shop', 'home']) { await finger(`#nav [data-go="${go}"]`); await sleep(350); }
const n1 = await E(() => ({ nv, scr: LF.scr }));
check('with its click, each tab still acts once only', navs && ['social', 'build', 'shop', 'home'].every(k => n1.nv[k] === 1) && n1.scr === 'home', n1);
for (let i = 0; i < 12; i++) await finger(`#nav [data-go="${i % 2 ? 'home' : 'build'}"]`);
await sleep(400);
const n2 = await E(() => ({ nv, scr: LF.scr }));
check('tabs tapped as fast as can be: each tap counts once', n2.nv.build === 7 && n2.nv.home === 7 && n2.scr === 'home', n2);

// ---------- 2. any other button ----------
const n = () => E(() => tst.n);
await E(() => touchOnly('#tst')); const soon = await n(); await sleep(320);
check('a button whose click never comes is pressed a moment later, once', soon === 0 && await n() === 1, { soon, after: await n() });
await finger('#tst'); await sleep(320);
check('a button whose click comes is pressed once, not twice', await n() === 2, { n: await n() });
await E(() => { const [e, x, y] = mid('#tst'); ptr('pointerdown', e, x, y); ptr('pointermove', e, x + 30, y); ptr('pointerup', e, x + 30, y); }); await sleep(320);
check('a drag across it doesn\'t press it', await n() === 2, { n: await n() });
await E(() => { tst.disabled = true; touchOnly('#tst'); tst.disabled = false; }); await sleep(320);
check('a button that is off isn\'t pressed', await n() === 2, { n: await n() });
await E(() => { touchOnly('#tst'); tst.style.display = 'none'; }); await sleep(320);
check('nor one that went away before its turn', await n() === 2, { n: await n() });
await E(() => { tst.style.display = ''; });

// ---------- 3. gliding lists ----------
const glide = await E(async () => {
  LF.goHome(); document.querySelector('#nav [data-go="build"]').click(); await new Promise(r => setTimeout(r, 500));
  const p = document.getElementById('paneCards'), b = p.querySelector('.here button'), h = [0, 0], heard = () => Object.values(LF.smpN).reduce((a, n) => a + n, 0), t0 = heard(); b.addEventListener('click', e => { h[0]++; e.stopImmediatePropagation(); }, true);
  p.dispatchEvent(new Event('scroll')); touchOnly(b); await new Promise(r => setTimeout(r, 320)); h[1] = heard() - t0;
  const still = [h[0], heard()]; await new Promise(r => setTimeout(r, 200)); touchOnly(b); await new Promise(r => setTimeout(r, 320));
  return { gliding: { pressed: still[0], sounds: h[1] }, settled: { pressed: h[0] - still[0], sounds: heard() - still[1] } };
});
check('a touch that stops a gliding list neither sounds nor presses; once it is still, it does both', glide.gliding.pressed === 0 && glide.gliding.sounds === 0 && glide.settled.pressed === 1 && glide.settled.sounds === 1, glide);

// ---------- 4. a tap right after a swipe ----------
const swipe = await E(async () => {
  const pg = document.getElementById('pages'), b = document.getElementById('paneCards').querySelectorAll('.here button')[1]; let got = 0; b.addEventListener('click', e => { got++; e.stopImmediatePropagation(); }, true);   // (not the one above)
  const [, x, y] = mid(pg); ptr('pointerdown', pg, x, y); for (let i = 1; i < 5; i++) ptr('pointermove', pg, x - i * 8, y); ptr('pointerup', pg, x - 32, y);
  pg.dispatchEvent(new MouseEvent('click', { bubbles: true })); b.click(); const own = got;    // the swipe's own click: dropped, as before
  touchOnly(b); await new Promise(r => setTimeout(r, 250)); return { own, got, scr: LF.scr };
});
check('the click at the end of a swipe opens nothing, but a new tap right after it counts', swipe.own === 0 && swipe.got === 1, swipe);

check('no errors', !errors.length, errors.slice(0, 3));
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
