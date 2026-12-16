// Headless checks for your rank's neon frame (js/ui/rank.js, .hub-rank): the owner's frame with your number in it. The owner took it
// off Home (2026-12-15) to find it another place: until then, that Home doesn't show it, and that it is ready for where it goes.
// Chrome's headless shell, no windows. Usage: node tests/home-rank.test.mjs [screenshotDir]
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
const sleep = ms => new Promise(r => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--allow-file-access-from-files', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });   // (on the GPU, so that FIGHT's tube runs)

const context = await browser.newContext({ viewport: { width: 393, height: 852 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }), page = await context.newPage(), errors = [];
page.on('pageerror', e => errors.push(e.message)); await page.goto(URL_); await page.waitForFunction(() => window.LF && window.LF.G && typeof HOMEBOT !== 'undefined');
await page.evaluate(() => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); const p = LFProgress.pro; p.rp = 120; LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove()); }); await sleep(1500);
check('Home is up, without your rank on it', await page.evaluate(() => !!document.querySelector('.hbattle') && !document.querySelector('.hub-rank') && !/\b120\b/.test(document.getElementById('pgHome').innerText)));
await page.evaluate(() => { const d = document.createElement('div'); d.id = 'try'; d.style.cssText = 'position:fixed;inset:0;z-index:99;background:#04121f'; document.body.append(d); });
for (const [n, says, digits] of [[0, '0', 1], [85, '85', 2], [1948, '1,948', 5], [99999, '99,999', 6]]) {
  const s = await page.evaluate(n => { const d = document.getElementById('try'); d.innerHTML = LFUI.rank.html(n); const e = d.firstElementChild; Object.assign(e.style, { left: '80px', top: '80px', width: '140px', height: 140 * 179 / 560 + 'px' });
    const R = q => { const r = q.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom }; }, f = R(e), g = R(e.querySelector('g')); return { says: e.getAttribute('aria-label'), digits: e.querySelectorAll('path').length, inside: g.l > f.l + 8 && g.r < f.r - 8 && g.t > f.t + 4 && g.b < f.b - 4, off: (g.l + g.r) / 2 - (f.l + f.r) / 2 }; }, n);
  check(`${says}: it says so, and the number is inside the frame, in the middle`, s.says === `Your rank: ${says}` && s.digits === digits && s.inside && Math.abs(s.off) < 2, s);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `rank-${n}.png`), clip: { x: 60, y: 60, width: 180, height: 90 } });
}
check('the frame has loaded', await page.evaluate(async () => { const i = new Image(); i.src = getComputedStyle(document.querySelector('.hub-rank')).backgroundImage.slice(5, -2); await i.decode(); return i.naturalWidth === 560; }));
check('every numeral has its shape', await page.evaluate(() => { const d = document.getElementById('try'); d.innerHTML = LFUI.rank.num(9876543210); const p = [...d.querySelectorAll('path')]; return p.length === 13 && p.every(e => { const b = e.getBBox(); return b.width > 90 && b.height > 150 && b.y > -5 && b.y + b.height < 445; }); }));
check('no errors', !errors.length, errors.slice(0, 3));
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
