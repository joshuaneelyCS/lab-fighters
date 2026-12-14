// A pose, still, from three sides (front, three-quarters, side), rendered headless: for writing a victory cinematic's moves
// (js/cine-wins.js) without a phone. Each argument is a pose (an expression with A = LFAvatar, K = A.KIT, M(id, t) = a move
// t s in); one row each. CINEMATICS_GUIDE.md, section 5.
// Usage: node tools/cine/pose-lab.mjs out.png "M('showHero', 2.5)" "Object.assign({ro: 12, ru: 27, rth: 1, rwt: -1.4}, K.hips)"
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path'; import os from 'os';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const [out, ...exprs] = process.argv.slice(2);
if (!out || !exprs.length) { console.log('usage: node tools/cine/pose-lab.mjs out.png "<pose>" ...'); process.exit(1); }
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const page = await (await browser.newContext({ viewport: { width: 720, height: 300 * exprs.length }, deviceScaleFactor: 1 })).newPage();
await page.goto(pathToFileURL(path.join(ROOT, 'index.html')).href + '?av');
await page.waitForFunction(() => window.LFAvatar && LFAvatar.ok && window.LFCine);
await page.evaluate(async exprs => {
  document.body.innerHTML = ''; document.body.style.background = '#333';
  const cv = document.createElement('canvas'); cv.style.cssText = 'position:fixed;inset:0;width:100%;height:100%'; document.body.appendChild(cv);
  cv.width = innerWidth; cv.height = innerHeight;
  const A = LFAvatar, K = A.KIT, M = (id, t) => A.pose(id, t), st = A.stage(cv); await st.ready;
  const views = [];
  exprs.forEach((e, r) => {
    const pose = eval(e);   // (a pose written on the command line by whoever runs this)
    [0, 0.75, 1.57].forEach((az, i) => {
      const at = [0, 0, 26], D = 150;
      views.push({ rect: [i / 3, r / exprs.length, 1 / 3, 1 / exprs.length], cam: { eye: [D * Math.sin(az), -D * Math.cos(az), at[2] + 8], at, fov: 26 }, floor: [], figs: [{ pose, shadow: true, rim: [0.8, 0.6, 0.3] }] });
    });
  });
  st.draw({ views });
}, exprs);
await new Promise(r => setTimeout(r, 300));
await page.screenshot({ path: out });
await browser.close();
console.log('wrote', out);
