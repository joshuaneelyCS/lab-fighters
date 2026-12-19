// Headless checks that Home's picture is the painting exactly as it was painted: no lab colour over it and nothing darkened, in
// every lab, in training, as FIGHT's tube and the Customize arms draw it, and on the "clearance granted" screen (LF_CONFIG.home).
// Chrome's headless shell (on the GPU, no windows).
// Usage: node tests/home-plain.test.mjs [screenshotDir]
//   PLAYWRIGHT_CORE: path to a playwright-core package; CHROME_SHELL: path to chrome-headless-shell.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;
const SHOTS = process.argv[2] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const E = (page, fn, arg) => page.evaluate(fn, arg);
const W = 390, H = 844;

const context = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
const page = await context.newPage(), errors = [];
page.on('pageerror', e => errors.push(e.message));
await page.goto(URL_ + '?av=1');
await page.waitForFunction(() => window.LF && window.LF.G && typeof HOMEBOT !== 'undefined' && window.LFUI && LFUI.launch && LFUI.station);

// how far b is from a at its worst pixel (0 to 255), and on average
const apart = (a, b) => E(page, async ([a, b]) => {
  const px = async s => { const im = new Image(); im.src = 'data:image/png;base64,' + s; await im.decode(); const c = document.createElement('canvas'); c.width = im.width; c.height = im.height; const g = c.getContext('2d'); g.drawImage(im, 0, 0); return g.getImageData(0, 0, c.width, c.height).data; };
  const A = await px(a), B = await px(b); let worst = 0, sum = 0; if (A.length !== B.length) return { worst: 999, mean: 999 };
  for (let i = 0; i < A.length; i++) { const d = Math.abs(A[i] - B[i]); sum += d; if (d > worst) worst = d; } return { worst, mean: +(sum / A.length * 4 / 3).toFixed(2) };
}, [a.toString('base64'), b.toString('base64')]);
// the painting by itself, laid out as Home lays it out
const painting = async (clip = null) => {
  await E(page, () => { const i = new Image(); i.id = 'tPic'; i.src = document.getElementById('hmBg').src; i.style.cssText = 'position:fixed;inset:0;width:100%;height:100%;object-fit:cover;object-position:50% 45%;z-index:99999;visibility:visible!important'; document.body.appendChild(i); return i.decode(); });
  const s = await page.screenshot(clip ? { clip } : {}); await E(page, () => document.getElementById('tPic').remove()); return s;
};
// Home with everything that stands in front of the picture hidden (what is laid over the picture stays)
const bare = on => E(page, on => { let s = document.getElementById('tBare'); if (!on) return s && s.remove(); if (s) return; s = document.createElement('style'); s.id = 'tBare';
  s.textContent = 'body>*:not(:has(#pgHome)):not(#pgHome),#nav,#resbar,#resbar *,#gd *,#hmBot,#pgHome>*:not(.hm-bg):not(canvas),#pgHome>*:not(.hm-bg):not(canvas) *{visibility:hidden!important}'; document.head.appendChild(s); }, on);

// ---------- 1. Home, in training and in every lab ----------
await E(page, () => { LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove()); });
await bare(true); await sleep(250);
const pic = await painting();
check('in training, the picture is the painting', (await apart(pic, await page.screenshot())).worst <= 1, await apart(pic, await page.screenshot()));
await E(page, () => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); document.querySelectorAll('.ov').forEach(e => e.remove()); });
for (const n of [1, 2, 3, 4, 5]) {
  const lab = await E(page, n => { LFProgress.pro.rp = LFLabs.byN(n).min + 10; LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove()); return LFLabs.progress(LFProgress.pro.rp).lab.n; }, n);
  await sleep(250);
  const d = await apart(pic, await page.screenshot());
  check(`Lab ${n}: the picture is the painting, nothing over it`, lab === n && d.worst <= 1, d);
  if (SHOTS) { await bare(false); await sleep(900); await page.screenshot({ path: path.join(SHOTS, `lab-${n}.png`) }); await bare(true); }
}

// ---------- 2. FIGHT and Customize draw the same room, from Lab 5 ----------
// the places the dark top and bottom used to reach, clear of the tube and the arms: the wall high on the left, the floor low on the left
const SPOTS = [{ x: 0, y: 150, width: 60, height: 90 }, { x: 0, y: 690, width: 60, height: 60 }];
const rooms = async () => { const o = []; for (const clip of SPOTS) o.push((await apart(await painting(clip), await page.screenshot({ clip }))).mean); return o; };
await E(page, () => { LFMatchmaking.use({ kind: 'test', find: () => ({ promise: new Promise(() => {}), cancel: () => true }) }); return LFUI.tube.prepare(); });
const can = await E(page, () => LFUI.launch.can());
await E(page, () => document.querySelector('.hbattle').click()); await sleep(80);
await E(page, () => LFUI.launch.playing.seek(0)); await sleep(80);
const tube = await rooms();
check('the tube\'s room is the painting too', can && await E(page, () => !!document.querySelector('#pgHome > #fightTube')) && tube.every(v => v < 6), tube);
if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'tube.png') });
await page.reload();
await page.waitForFunction(() => window.LF && window.LF.G && typeof HOMEBOT !== 'undefined' && window.LFUI && LFUI.station);
await E(page, () => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); LFLooks.all(LFProgress.pro); LFProgress.pro.rp = 1900; LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove()); });
await page.waitForFunction(() => HOMEBOT.state().shown, null, { timeout: 8000 }).catch(() => {});
await E(page, () => LFUI.station.ready(true)); await page.waitForFunction(() => LFUI.station.state().out > 0.97, null, { timeout: 8000 });
await E(page, () => document.getElementById('stArm').click());
await bare(true); await E(page, () => { document.getElementById('stationGl').style.setProperty('visibility', 'visible', 'important'); });
const clip = SPOTS[0], room = await painting(clip); let best = 999; for (let i = 0; i < 12 && best > 6; i++) { best = Math.min(best, (await apart(room, await page.screenshot({ clip }))).mean); await sleep(40); }
check('the Customize arms\' room is the painting too', await E(page, () => LFUI.station.state().open && !!document.querySelector('#pgHome > #stationGl')) && best < 6, best);

// ---------- 3. the lab's picture when you level up ----------
await page.reload(); await page.waitForFunction(() => window.LF && window.LF.G && window.LFUI && LFUI.results);
const over = await E(page, () => { LFUI.results.promo(5, () => {}); const a = document.querySelector('#promo .art'), s = p => getComputedStyle(a, p).content; return { before: s('::before'), after: s('::after'), img: !!a.querySelector('img').src }; });
check('"clearance granted" shows the painting as it is', over.img && over.before === 'none' && over.after === 'none', over);

check('no page errors', errors.length === 0, errors.join(' | '));
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
