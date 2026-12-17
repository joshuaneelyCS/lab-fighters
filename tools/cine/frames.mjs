// Contact sheets of the victory cinematics (js/cine.js), rendered headless (Chrome's headless shell, no windows): each film
// stepped on its own clock and photographed at even times (or the times given), then tiled into one picture with ffmpeg.
// For checking a new film's shots and poses without a phone. CINEMATICS_GUIDE.md, section 5.
// Usage: node tools/cine/frames.mjs <outDir> [id|all] [t1 t2 ...]      (W=430 H=932 for another phone size, DPR=2 for its sharpness, CARD=comic for another Title Card)
//   PLAYWRIGHT_CORE: path to a playwright-core package; CHROME_SHELL: path to chrome-headless-shell.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import { execFileSync } from 'child_process';
import path from 'path'; import os from 'os'; import fs from 'fs';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const OUT = process.argv[2]; if (!OUT) { console.log('usage: node tools/cine/frames.mjs <outDir> [id|all] [times...]'); process.exit(1); }
fs.mkdirSync(OUT, { recursive: true });
const only = process.argv[3] || 'all', times = process.argv.slice(4).map(Number);
const W = +(process.env.W || 390), H = +(process.env.H || 844);
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const context = await browser.newContext({ viewport: { width: W, height: H }, deviceScaleFactor: +(process.env.DPR || 1), isMobile: true, hasTouch: true, reducedMotion: 'no-preference' });
const page = await context.newPage(), errors = [];
page.on('pageerror', e => errors.push(e.message));
await page.goto(pathToFileURL(path.join(ROOT, 'index.html')).href + '?av');
await page.waitForFunction(() => window.LF && window.LF.G && window.LFAvatar && window.LFCine);
await page.evaluate(() => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove()); });
const ids = await page.evaluate(() => LFCine.list().map(d => d.id));
for (const id of ids) {
  if (only !== 'all' && id !== only) continue;
  const len = await page.evaluate(id => LFCine.get(id).len, id);
  const T = times.length ? times : Array.from({ length: 16 }, (_, i) => +(i * (len + 0.6) / 15).toFixed(2));
  await page.evaluate(([id, card, name]) => { window.__p = LFCine.play({ id, who: { name, card }, manual: true, stay: true }); }, [id, process.env.CARD || 'concrete', process.env.NAME || 'Josh']);
  await page.waitForFunction(() => window.__p && window.__p.ready, null, { timeout: 20000 });
  let t = 0; const files = [];
  for (const u of T) {
    const n = Math.max(0, Math.round((u - t) * 30));
    await page.evaluate(n => window.__p.step(1 / 30, n), n); t += n / 30;
    if (n > 4) await page.waitForTimeout(260);   // (the logo card's fade runs on the page's own clock)
    const f = path.join(OUT, `${id}-${String(Math.round(u * 100)).padStart(4, '0')}.png`);
    await page.screenshot({ path: f }); files.push(f);
  }
  await page.evaluate(() => { window.__p.stop(); window.__p = null; });
  try { execFileSync('ffmpeg', ['-loglevel', 'error', '-y', '-pattern_type', 'glob', '-i', path.join(OUT, `${id}-*.png`), '-vf', `scale=${Math.round(W / 2)}:-1,tile=8x${Math.ceil(files.length / 8)}`, '-frames:v', '1', path.join(OUT, `${id}-sheet.png`)]); } catch (e) { console.log('(no ffmpeg: frames only)'); }
  console.log(id, files.length, 'frames');
}
if (errors.length) console.log(errors.join('\n'));
await browser.close();
