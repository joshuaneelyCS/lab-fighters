// Headless checks for coming back to the game after leaving it for another app, or locking the phone (js/core/back.js): the owner came back to pictures
// gone and buttons that did nothing, and had to close the app (2026-12-22). A finger never heard to lift, a scene whose 3D and painted pictures the
// phone took, a page that doesn't move again, and the fresh start after a long while (js/app/native.js, in a page that says it is the app).
// Chrome's headless shell, no windows. Usage: node tests/coming-back.test.mjs [path/to/index.html]   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.resolve(process.argv[2] || new URL('../index.html', import.meta.url).pathname), URL_ = pathToFileURL(FILE).href;
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--allow-file-access-from-files', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const nap = ms => new Promise(r => setTimeout(r, ms));

// a player past training, on Home. The page's own word for being hidden, and its clock, are the test's to set: leave(), back(seconds)
const head = app => `
  if (!localStorage.getItem('badchem-alpha2')) localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', sv: 2, ob: { v: 9, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: {}, lvl: {}, own: {}, bp: {} }, pro: { tutorial: true, tutorialPaid: true, labMax: 1, claimed: { lab1: 1 } } }));
  { const get = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (k, o) { return get.call(this, k, /webgl/.test(k) ? { ...o, preserveDrawingBuffer: true } : o); }; }   // (so that a 3D canvas can be read at any time)
  localStorage.setItem('lf.online.url', 'off'); sessionStorage.setItem('loads', 1 + (+sessionStorage.getItem('loads') || 0));
  { let hid = false, plus = 0; const now = Date.now; Date.now = () => now.call(Date) + plus;
    Object.defineProperty(document, 'hidden', { get: () => hid }); Object.defineProperty(document, 'visibilityState', { get: () => hid ? 'hidden' : 'visible' });
    window.leave = () => { hid = true; document.dispatchEvent(new Event('visibilitychange')); }; window.back = s => { plus += s * 1000; hid = false; document.dispatchEvent(new Event('visibilitychange')); }; }
  ${app ? `window.Capacitor = { isNativePlatform: () => true, getPlatform: () => 'ios', Plugins: {}, PluginHeaders: [] }; window.LF_APP = { web: 'test' };` : ''}`;
const errors = [];
async function open(app) {
  const context = await browser.newContext({ viewport: { width: 402, height: 874 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }); context.setDefaultTimeout(40000);
  const page = await context.newPage(); page.on('pageerror', e => errors.push(e.message)); await page.addInitScript(head(app));
  if (app) await page.route(/index\.html/, r => r.fulfill({ contentType: 'text/html', body: fs.readFileSync(FILE, 'utf8').replace(/<script src="js\/config\.js/, '<script src="js/app/native.js"></script>\n$&') }));
  await page.goto(URL_ + '?av'); await page.waitForFunction(() => window.LF && LF.G && LF.scr === 'home' && !document.querySelector('#boot:not(.out)')); await nap(1200);
  return page;
}
const trial = async (name, f) => { try { await f(); } catch (e) { check(name + ': the test ran to its end', false, String(e && e.message || e).slice(0, 300)); } };

await Promise.all([
  trial('a finger', async () => {
    const page = await open(), cdp = await page.context().newCDPSession(page), T = (type, x) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: x == null ? [] : [{ x, y: 330 }] });
    const at = () => page.evaluate(() => ({ scr: LF.scr, moved: document.querySelector('.pg.on').style.transform, peek: [...document.querySelectorAll('.pg.peek')].map(e => e.id), down: LFBack.down }));
    await T('touchStart', 330); await T('touchMove', 250); await T('touchMove', 150);
    const mid = await at(); check('Home, swiped half aside, a finger still down', !!mid.moved && mid.peek.length === 1 && mid.down === 1, mid);
    await page.evaluate(() => leave()); await nap(300); await page.evaluate(() => back(20)); await nap(700);
    const t = await at(); check('left and back, the finger never heard to lift: Home is whole again', !t.moved && !t.peek.length && !t.down, t);
    const press = await page.evaluate(() => { const b = document.querySelector('.hbattle').getBoundingClientRect(); return !!document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2).closest('.hbattle'); }); check('...and FIGHT is under your finger', press);
    // no word of leaving either (js/core/back.js never asked): the next finger down takes over
    await page.evaluate(() => { const p = document.getElementById('pages'), ev = (t, id, x) => p.dispatchEvent(new PointerEvent(t, { pointerId: id, isPrimary: true, pointerType: 'touch', bubbles: true, clientX: x, clientY: 330 })); ev('pointerdown', 901, 330); ev('pointermove', 901, 250); ev('pointermove', 901, 150); ev('pointerdown', 902, 330); ev('pointermove', 902, 250); ev('pointermove', 902, 60); ev('pointerup', 902, 60); });
    await nap(700); const u = await at(); check('a new swipe is taken though the last one never ended', u.scr === 'shop' && !u.moved && !u.peek.length, u);
    await page.waitForFunction(() => LFBack.last && LFBack.last.ok, null, { timeout: 12000 }); check('the return is found well, and kept in the black box', await page.evaluate(() => LFBox.now().ret.ok === true && LFBox.now().rets === 1));
  }),
  trial('a scene', async () => {
    const page = await open(); await page.evaluate(() => { LFPresent.speed = 0.25; LFUI.match.preview(); });   // (a quarter of its speed: the robots stand there from about 5 s on)
    await page.waitForFunction(() => document.querySelector('#vs .px-3d,.px .px-3d')); await nap(5500);
    // how much of a canvas is painted, 0..1
    await page.evaluate(() => { window.full = q => { const c = document.querySelector(q), t = document.createElement('canvas'); t.width = 40; t.height = 80; const g = t.getContext('2d', { willReadFrequently: true }); return new Promise(r => requestAnimationFrame(() => { g.drawImage(c, 0, 0, 40, 80); const d = g.getImageData(0, 0, 40, 80).data; let n = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 20) n++; r(+(n / 3200).toFixed(3)); })); }; });
    const seen = async q => { let m = 0; for (let i = 0; i < 8; i++) m = Math.max(m, await page.evaluate(q => full(q), q)); return m; };
    const a = await seen('.px-3d'), bg = await seen('.half.top .px-bg'); check('the versus screen: its robots, and what is behind them', a > 0.02 && bg > 0.3, { a, bg });
    await page.evaluate(() => { const gl = document.querySelector('.px-3d').getContext('webgl2'); window.__x = gl.getExtension('WEBGL_lose_context'); __x.loseContext(); }); await nap(300);
    await page.evaluate(() => __x.restoreContext()); await nap(2500);
    const b = await seen('.px-3d'); check('the phone took the 3D and gave it back: the robots stand there again', b > a * 0.5, { a, b });
    await page.evaluate(() => { for (const c of [LF.gpu.pip, ...document.querySelectorAll('.px-bg')]) c.getContext('2d').clearRect(0, 0, c.width, c.height); leave(); back(20); }); await nap(1500);
    const c = await seen('.half.top .px-bg'); check('back in the app with the painted pictures gone, and nothing saying so: painted again', c > bg * 0.9, { bg, c });
  }),
  trial('a page asleep', async () => {
    const page = await open(); await page.evaluate(() => { leave(); window.requestAnimationFrame = () => 0; back(20); }); await nap(5000);
    const l = await page.evaluate(() => LFBack.last); check('a page that doesn’t move again is told apart', l.ok === false && l.why === 'no frames', l);
  }),
  trial('a long while', async () => {
    const page = await open(true), loads = () => page.evaluate(() => +sessionStorage.getItem('loads'));
    await page.evaluate(() => { leave(); back(60); }); await nap(1500); const one = await loads();
    check('back in the app after a minute: it goes on where it was', one === 1, { loads: one });
    await Promise.all([page.waitForEvent('load'), page.evaluate(() => { leave(); setTimeout(() => back(400), 50); })]); await page.waitForFunction(() => window.LF && LF.scr === 'home');
    check('after more than five minutes, on a menu: it starts afresh, once, and says why', await loads() === 2 && await page.evaluate(() => /^back after/.test(LFBox.list()[0].why)), await page.evaluate(() => LFBox.list()[0]));
  }),
]);
check('no errors', !errors.length, errors.slice(0, 4));
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
