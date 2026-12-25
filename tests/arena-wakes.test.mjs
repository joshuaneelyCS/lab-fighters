// Headless checks that a match always finds its arena whole (the owner, 2026-12-21: "you go into a match, it makes this screen here and it's just
// black"). Under the menus the arena sleeps, a pixel big, and its size is noted as it falls asleep (index.html: NAP). Home's clock could put it to
// sleep while the loading screen was still drawing it ahead of time, and it was then noted a second time: as a pixel. A match in your own lab woke
// it at that size, one colour from edge to edge under the bars and cards. (Someone else's arena is built anew, so there it came right by itself:
// which is why it seemed to happen now and then.) Chrome's headless shell, no windows.
// Usage: node tests/arena-wakes.test.mjs   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests)
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href + '?boot&a3';
const W = 402, H = 874, SMALL = [30, 30];

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail === '' ? '' : '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail))}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const SAVE = { rec: { w: 13, l: 4 }, muted: true, name: 'Tester', ob: { v: 9, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false }, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 3, rp: 900, coins: 5000, stats: { matches: 17, wins: 13 } } };
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--allow-file-access-from-files', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });

async function load(busy) {            // the game as it starts, its loading screen and all; busy: Home's clock keeps going off meanwhile
  const context = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await context.route(/fonts\.(googleapis|gstatic)\.com|workers\.dev/, r => r.abort());
  const page = await context.newPage(), errors = []; page.setDefaultTimeout(60000);
  page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(([save, busy]) => {
    localStorage.setItem('lf.online.url', 'off'); sessionStorage.setItem('lf.intro', '1'); if (!localStorage.getItem('badchem-alpha2')) localStorage.setItem('badchem-alpha2', JSON.stringify(save));
    window.__away = h => { Object.defineProperty(document, 'hidden', { value: h, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); };
    if (busy) window.__busy = setInterval(() => { if (window.LF && LF.nap && LF.nap.sleep) LF.nap.sleep(); }, 4);
  }, [SAVE, busy]);
  await page.goto(URL_);
  const P = { page, errors, context, E: (f, a) => page.evaluate(f, a), until: (f, a, ms = 45000) => page.waitForFunction(f, a, { timeout: ms }).then(() => true, () => false) };
  P.up = () => P.until(() => window.LF && LF.G && !document.getElementById('boot'));
  P.look = () => P.E(() => {           // the arena as a match shows it: its canvases, and how many colours there are in the floor under the models
    const px = ['cv', 'cv0', 'cv3'].map(i => { const c = document.getElementById(i); return c ? [c.width, c.height] : [0, 0]; }), t = document.createElement('canvas'); t.width = 16; t.height = 32;
    const g = t.getContext('2d'); g.drawImage(document.getElementById('cv0'), 0, 0, 16, 32); const d = g.getImageData(0, 0, 16, 32).data, S = new Set(); for (let i = 0; i < d.length; i += 4) S.add([d[i] >> 3, d[i + 1] >> 3, d[i + 2] >> 3, d[i + 3] >> 7].join());
    return { px, colours: S.size, room: LF.room, mend: LF.nap.mend };
  });
  P.whole = l => l.px.every(([w, h]) => w > 300 && h > 600) && l.colours > 12;
  P.match = async () => { await P.E(() => LFUI.H.practice()); const on = await P.until(() => LF.scr === 'arena' && LF.G.phase !== 'over' && !document.body.classList.contains('scov')); await sleep(500); const l = await P.look(); return Object.assign(l, { ok: on && P.whole(l) && l.room === 'home' }); };
  P.home = async () => { await P.E(() => LF.goHome()); await P.until(() => LF.scr === 'home' && LF.nap.on); };
  return P;
}

// ---------- 1. Home's clock goes off while the arena is still being drawn ahead of time ----------
{
  const P = await load(true);
  check('the loading screen goes', await P.up());
  await P.until(() => LF.nap.on); await P.E(() => clearInterval(window.__busy));
  let l = await P.match(); check('a match in the lab finds its arena whole, though it was sent to sleep all through the loading', l.ok && !l.mend, l);
  await P.home(); l = await P.match(); check('and the next one', l.ok && !l.mend, l);

  // ---------- 2. put away from Home, the screen another shape meanwhile (iOS takes its pictures of the app then), even none at all ----------
  await P.home(); await P.E(() => __away(true)); await P.page.setViewportSize({ width: H, height: W }); await sleep(200); await P.page.setViewportSize({ width: W, height: H }); await sleep(200); await P.E(() => __away(false)); await sleep(300);
  l = await P.match(); check('away and back, turned on its side meanwhile: whole', l.ok && !l.mend, l);
  await P.home(); await P.E(() => __away(true)); await P.page.setViewportSize({ width: SMALL[0], height: SMALL[1] }); await sleep(200); await P.E(() => LFUI.H.practice()); await sleep(400);
  await P.page.setViewportSize({ width: W, height: H }); await P.E(() => __away(false)); await sleep(700);
  l = await P.look(); check('a match begun with no room on the screen at all: whole once there is', P.whole(l), l);

  // ---------- 3. however it came about, a match never stays on an arena a pixel big ----------
  await P.E(() => { for (const i of ['cv', 'cv0', 'cv3']) { const c = document.getElementById(i); c.width = c.height = 1; } }); await sleep(400);
  l = await P.look(); check('made a pixel big in the middle of a match: put right at once', P.whole(l) && l.mend === 1, l);
  check('no page errors', P.errors.length === 0, P.errors.join(' | ')); await P.context.close();
}
// ---------- 4. put away while it loads ----------
{
  const P = await load(false);
  await P.until(() => window.LF && LF.arena3d().on); await P.E(() => __away(true)); await P.page.setViewportSize({ width: H, height: W }); await sleep(600); await P.page.setViewportSize({ width: W, height: H }); await P.E(() => __away(false));
  check('put away while it loads, and back: the loading screen goes', await P.up()); await P.until(() => LF.nap.on);
  const l = await P.match(); check('and the match is whole', l.ok && !l.mend, l);
  check('no page errors', P.errors.length === 0, P.errors.join(' | '));
}
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
