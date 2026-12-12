// Headless checks for the tap sound (TAPSND, made by tools/tap_embed.py): a tap on the menus and buttons plays it, as the finger
// lifts; a drag, a swipe, a long press, the battle's drawing area and sound turned off don't. Chrome's headless shell, no windows.
// Usage: node tests/tap-sound.test.mjs
//   PLAYWRIGHT_CORE: path to a playwright-core package; CHROME_SHELL: path to chrome-headless-shell.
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
const page = await context.newPage();
const errors = [];
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
await page.addInitScript(ob => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: false, name: '', ob, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 500, claimed: { lab1: 1 } } })); } }, DONE);
await page.goto(URL_);
await page.waitForFunction(() => window.LF && window.LF.G && window.LF.scr === 'home', null, { timeout: 15000 });
await sleep(300);
const taps = () => page.evaluate(() => LF.taps);
const box = async sel => { const b = await page.locator(sel).first().boundingBox(); return { x: b.x + b.width / 2, y: b.y + b.height / 2 }; };
const touch = async (pts, holdMs = 0) => {   // a real finger: down at the first point, through the rest, up at the last
  const cdp = await context.newCDPSession(page), at = p => ({ touchPoints: [{ x: p.x, y: p.y, id: 1 }] });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', ...at(pts[0]) });
  for (const p of pts.slice(1)) { await sleep(16); await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', ...at(p) }); }
  if (holdMs) await sleep(holdMs);
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  await cdp.detach(); await sleep(120);
};

// ---------- 1. the sound itself ----------
const snd = await page.evaluate(() => {
  const b = LF.tapBuf(); if (!b) return null;
  const d = [0, 1].map(c => b.getChannelData(c)), peak = Math.max(...d.map(x => x.reduce((m, v) => Math.max(m, Math.abs(v)), 0)));
  const first = d[0].findIndex(v => Math.abs(v) > peak * 0.05), tail = Math.max(...d.map(x => x.slice(-Math.round(b.sampleRate * 0.005)).reduce((m, v) => Math.max(m, Math.abs(v)), 0)));
  return { ch: b.numberOfChannels, sr: b.sampleRate, dur: +b.duration.toFixed(3), peak: +peak.toFixed(3), startMs: +(first / b.sampleRate * 1000).toFixed(1), tail: +tail.toFixed(4) };
});
check('the tap sound builds from the page: stereo, 0.3 s', snd && snd.ch === 2 && Math.abs(snd.dur - 0.3) < 0.01, snd);
check('it starts at once (no silence before it) and is raised to full level', snd && snd.startMs < 10 && snd.peak > 0.9, snd);
check('it fades to nothing at its end (no click when it stops)', snd && snd.tail < 0.01, snd);

// ---------- 2. taps that play it ----------
let n0 = await taps();
await touch([await box('#nav [data-go="build"]')]);   // the Lab
check('a finger tapping a menu tab plays it once', await taps() === n0 + 1, { before: n0, after: await taps(), scr: await page.evaluate(() => LF.scr) });
n0 = await taps();
const home = await box('#nav [data-go="home"]');
await page.mouse.click(home.x, home.y);
await sleep(120);
check('a mouse click on a button plays it once', await taps() === n0 + 1, { before: n0, after: await taps() });
n0 = await taps();
await touch([{ x: 195, y: 420 }]);
check('a tap on the screen away from any button plays it too', await taps() === n0 + 1, { before: n0, after: await taps() });

// ---------- 3. touches that don't ----------
n0 = await taps();
await touch([{ x: 300, y: 420 }, { x: 270, y: 420 }, { x: 230, y: 420 }, { x: 180, y: 422 }, { x: 120, y: 424 }]);
await sleep(400);
check('a swipe across the pages is silent', await taps() === n0, { before: n0, after: await taps(), scr: await page.evaluate(() => LF.scr) });
await page.evaluate(() => { if (LF.scr !== 'home') document.querySelector('#nav [data-go="home"]').click(); });
await sleep(300);
n0 = await taps();
await touch([{ x: 195, y: 420 }], 1000);
check('a long press (held a second) is silent', await taps() === n0, { before: n0, after: await taps() });
n0 = await taps();
await touch([{ x: 195, y: 420 }, { x: 195, y: 445 }, { x: 196, y: 470 }]);
check('a drag is silent', await taps() === n0, { before: n0, after: await taps() });

// ---------- 4. in a battle ----------
await page.evaluate(() => { LF.reset(3); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; });
await page.evaluate(() => { if (LF.scr !== 'arena') { const b = document.querySelector('[data-act="practice"]'); b && b.click(); } });
await sleep(500);
const scr = await page.evaluate(() => LF.scr);
const cvb = await page.locator('#cv').boundingBox();
n0 = await taps();
await touch([{ x: cvb.x + cvb.width / 2, y: cvb.y + cvb.height * 0.75 }]);
await touch([{ x: cvb.x + 150, y: cvb.y + cvb.height * 0.8 }, { x: cvb.x + 180, y: cvb.y + cvb.height * 0.72 }, { x: cvb.x + 210, y: cvb.y + cvb.height * 0.8 }]);
check('in a battle, taps and strokes on the drawing area are silent (its casts have their own sounds)', scr === 'arena' && await taps() === n0, { scr, before: n0, after: await taps() });
n0 = await taps();
await touch([await box('#mute')]);
const m1 = await page.evaluate(() => JSON.parse(localStorage.getItem('labfighters')).muted);   // the saved setting
check('the battle\'s buttons still play it (turning sound off: the tap, then quiet)', await taps() === n0 + 1 && m1 === true, { before: n0, after: await taps(), muted: m1 });

// ---------- 5. sound off ----------
n0 = await taps();
await touch([{ x: 195, y: 60 }]);
await page.evaluate(() => { LF.go && LF.go('home'); });
await touch([{ x: 195, y: 420 }]);
check('with sound turned off, taps are silent', await taps() === n0, { before: n0, after: await taps() });

check('no page errors', errors.length === 0, errors.slice(0, 3).join(' | '));
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
