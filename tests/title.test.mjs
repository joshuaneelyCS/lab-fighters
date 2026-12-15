// Headless checks for the title on the loading screen (index.html, #boot .bt-logo): CHEMISTRY slams in, then BAD is
// sprayed on above it a stroke at a time, its splatter last; the loading screen stays until BAD is all there; with reduced
// motion the whole logo is there at once; under automation without ?boot the loading screen still gets out of the way.
// Chrome's headless shell, no windows. Usage: node tests/title.test.mjs [screenshotDir]
//   PLAYWRIGHT_CORE: path to a playwright-core package; CHROME_SHELL: path to chrome-headless-shell.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const PW = process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core');
const { chromium } = require(PW);
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const here = path.dirname(fileURLToPath(import.meta.url));
const URL_ = pathToFileURL(path.join(here, '..', 'index.html')).href;
const SHOTS = process.argv[2] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true });

// in the page: when the logo starts, and when the first of BAD is there (1% of it), frame by frame on the page's own clock. From
// out here both are seen too late to time: the page is still busy loading, so the logo's start turns up 0.1-0.3 s after it happened
function watchStart() {
  const S = window.__start = { go: null, bad: null }, w = 150, h = 79, c = document.createElement('canvas'); c.width = w; c.height = h;
  const x = c.getContext('2d', { willReadFrequently: true });
  const ink = e => { x.clearRect(0, 0, w, h); x.drawImage(e, 0, 0, w, h); const d = x.getImageData(0, 0, w, h).data; let k = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 128) k++; return k; };
  new MutationObserver((_, o) => {
    if (!document.querySelector('#boot .bt-logo.go')) return;
    o.disconnect(); S.go = performance.now(); const all = ink(document.getElementById('btBadPic'));
    const look = () => { const cv = document.getElementById('btBad'); if (!cv) return; if (ink(cv) > all * 0.01) S.bad = performance.now(); else requestAnimationFrame(look); };
    look();
  }).observe(document, { subtree: true, childList: true, attributes: true, attributeFilter: ['class'] });
}
async function open(q, motion = true, viewport = { width: 390, height: 844 }) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: motion ? 'no-preference' : 'reduce' });
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(watchStart);
  await page.goto(URL_ + q, { waitUntil: 'commit' });
  return { page, errors, close: () => context.close() };
}
// how much of BAD is painted: its canvas's opaque pixels, against the BAD picture's own
const painted = page => page.evaluate(() => {
  const cv = document.getElementById('btBad'); if (!cv) return null;
  const n = c => { const d = c.getContext('2d').getImageData(0, 0, 1200, 628).data; let k = 0; for (let i = 3; i < d.length; i += 4) if (d[i] > 128) k++; return k; };
  const ref = document.createElement('canvas'); ref.width = 1200; ref.height = 628; ref.getContext('2d').drawImage(document.getElementById('btBadPic'), 0, 0, 1200, 628);
  return { got: n(cv), all: n(ref), boot: !!document.getElementById('boot') };
});

// 1. the pictures: both layers, in the strokes' frame
{
  const { page, errors, close } = await open('?boot');
  await page.waitForSelector('#btChem', { state: 'attached' });
  const pics = await page.evaluate(async () => Promise.all(['btChem', 'btBadPic'].map(async id => { const i = document.getElementById(id); await i.decode().catch(() => {}); return [i.naturalWidth, i.naturalHeight]; })));
  check('the two logo layers are 1200 x 628', pics.every(([w, h]) => w === 1200 && h === 628), pics);

  // 2. CHEMISTRY first, BAD after it, a bit at a time, then all of it; the loading screen waits for it
  await page.waitForSelector('#boot .bt-logo.go', { timeout: 10000 });
  const t0 = Date.now(), seen = [];
  let endShot = false;
  while (Date.now() - t0 < 4000) {
    const p = await painted(page); if (!p || !p.boot) break;
    seen.push({ t: Date.now() - t0, k: p.got / p.all });
    if (SHOTS && !endShot && seen.at(-1).k > 0.995) { endShot = true; await page.screenshot({ path: path.join(SHOTS, 'title-end.png') }); }   // the whole title, over the poster
    if (seen.length === 3 && SHOTS) await page.screenshot({ path: path.join(SHOTS, 'title-start.png') });
    if (seen.length > 1 && seen.at(-1).k > 0.3 && seen.at(-2).k <= 0.3 && SHOTS) await page.screenshot({ path: path.join(SHOTS, 'title-mid.png') });
    await page.waitForTimeout(60);
  }
  const chem = await page.evaluate(() => { const i = document.getElementById('btChem'); return i ? +getComputedStyle(i).opacity : null; });
  check('CHEMISTRY is shown', chem === null || chem > 0.9, chem);
  const start = await page.evaluate(() => window.__start), first = start.bad && Math.round(start.bad - start.go);   // ms after the logo starts
  check('BAD starts once CHEMISTRY is in (~0.5 s)', first > 350 && first < 1100, { first });
  const mid = seen.filter(s => s.k > 0.05 && s.k < 0.9);
  check('BAD is sprayed on over a while, not all at once', mid.length >= 6 && mid.at(-1).t - mid[0].t > 500, { frames: mid.length, span: mid.length && mid.at(-1).t - mid[0].t });
  const drops = seen.map((s, i) => i ? seen[i - 1].k - s.k : 0);   // (the droplets flying round the nozzle come and go)
  check('it only grows', Math.max(...drops) < 0.02, { biggestDrop: Math.max(...drops).toFixed(4), seq: seen.map(s => +s.k.toFixed(3)) });
  const last = await painted(page);
  const end = seen.at(-1);
  check('all of BAD is painted in the end', (last && last.got / last.all > 0.995) || (end && end.k > 0.995), last ? last.got / last.all : end);
  check('the loading screen waited for it', end && end.k > 0.99, end);
  await page.waitForFunction(() => !document.getElementById('boot'), null, { timeout: 8000 }).catch(() => {});
  check('then the loading screen goes', await page.evaluate(() => !document.getElementById('boot')));
  check('the game is there under it', await page.evaluate(() => !!(window.LF && window.LF.G)));
  check('no errors', errors.length === 0, errors);
  await close();
}

// 3. reduced motion: the whole logo at once
{
  const { page, errors, close } = await open('?boot', false);
  await page.waitForSelector('#boot .bt-logo.go', { timeout: 10000 });
  await page.waitForTimeout(150);
  const p = await painted(page);
  check('reduced motion: all of BAD at once', p && p.got / p.all > 0.995, p);
  check('reduced motion: CHEMISTRY at once', await page.evaluate(() => +getComputedStyle(document.getElementById('btChem')).opacity === 1));
  check('reduced motion: no errors', errors.length === 0, errors);
  await close();
}

// 4. under automation without ?boot, the loading screen is gone as soon as the game runs
{
  const { page, errors, close } = await open('');
  await page.waitForFunction(() => window.LF && window.LF.G, null, { timeout: 15000 });
  await page.waitForTimeout(800);
  check('tests: no loading screen', await page.evaluate(() => !document.getElementById('boot')));
  check('tests: no errors', errors.length === 0, errors);
  await close();
}

// 5. the poster at each phone's shape: never zoomed past the painting's sides; a shorter screen only loses the extension
//    above and below it; the title and the loading bar always on screen
for (const [name, width, height] of [['iPhone 14', 390, 844], ['iPhone SE', 375, 667], ['Pro Max', 430, 932], ['Safari on an iPhone 16', 393, 668], ['iPad', 768, 1024]]) {
  const { page, errors, close } = await open('?boot', false, { width, height });
  await page.waitForSelector('#boot .bt-logo.go', { timeout: 10000 });
  const g = await page.evaluate(() => {
    const r = s => document.querySelector(s).getBoundingClientRect(), pic = r('#btPic'), cs = getComputedStyle(document.querySelector('#boot .bt-art'));
    const [pw, ph, po] = ['--pw', '--ph', '--po'].map(k => +cs.getPropertyValue(k)), k = pic.height / ph;
    const core = { top: pic.top + (ph - po) / 2 * k, bottom: pic.top + (ph + po) / 2 * k };
    return { W: innerWidth, H: innerHeight, pic: { l: pic.left, r: pic.right, t: pic.top, b: pic.bottom }, core, logo: r('#boot .bt-logo').toJSON(), bar: r('#boot .bt-bar').toJSON(), shape: [pw, ph, po] };
  });
  const tall = g.W / g.H <= 0.66;   // a phone, even with Safari's bars: edge to edge
  check(`${name}: the poster covers the screen`, g.pic.t <= 0.5 && g.pic.b >= g.H - 0.5 && (tall ? g.pic.l <= 0.5 && g.pic.r >= g.W - 0.5 : true), g.pic);
  check(`${name}: at most a few pixels of the painting's sides are cut`, !tall || (g.pic.r - g.pic.l) - g.W <= 0.03 * g.W, { cut: Math.round(g.pic.r - g.pic.l - g.W) });
  const cut = Math.max(0, -g.core.top, g.core.bottom - g.H) / (g.core.bottom - g.core.top);
  check(`${name}: the painting itself shows, top to bottom (at most 4% trimmed off each end)`, cut <= 0.04 + 1e-3 && (g.W / g.H > 9 / 16 + 0.001 || cut === 0), { cut: +cut.toFixed(3) });
  check(`${name}: the title and the loading bar are on screen`, g.logo.top >= 0 && g.logo.bottom < g.bar.top && g.bar.bottom <= g.H && g.bar.left >= 0 && g.bar.right <= g.W, { logo: [g.logo.top, g.logo.bottom], bar: [g.bar.top, g.bar.bottom] });
  if (!errors.length) pass++; else check(`${name}: no errors`, false, errors);
  await close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
