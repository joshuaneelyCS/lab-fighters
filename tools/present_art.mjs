// The pictures of the versus screen and the results (js/present.js, js/ui/results.js), made from the owner's own art: the black
// concrete floor both stages stand on (written into js/present-cards.js as data), and the FIGHT AGAIN and OKAY buttons cut from
// their sheet (media/present).
// (chem-x.webp, the barrel of Chemical X among the rewards, is the owner's own: tools/chemx.)
// Headless (Chrome's headless shell, no windows). The owner's originals are in source_assets/results (not in git).
// Usage: node tools/present_art.mjs [concrete|buttons]   (default: both)
import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import path from 'path'; import os from 'os'; import fs from 'fs';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), OUT = path.join(ROOT, 'media/present');
const SRC = process.env.SRC || path.join(os.homedir(), 'lab-fighters/source_assets/results'), only = process.argv[2];
fs.mkdirSync(OUT, { recursive: true });
const browser = await chromium.launch({ executablePath: EXE, headless: true }), page = await browser.newPage();
const url = f => `data:image/${f.endsWith('.svg') ? 'svg+xml' : 'webp'};base64,` + fs.readFileSync(f).toString('base64');
// one box of a picture ([x, y, w, h], or all of it) at a width, as webp
async function cut(src, box, w, q, name) {
  const out = await page.evaluate(async ([src, box, w, q]) => {
    const im = new Image(); im.src = src; await im.decode();
    const [x, y, bw, bh] = box || [0, 0, im.naturalWidth, im.naturalHeight], c = document.createElement('canvas'); c.width = w; c.height = Math.round(w * bh / bw);
    const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(im, x, y, bw, bh, 0, 0, c.width, c.height);
    return c.toDataURL('image/webp', q).split(',')[1];
  }, [src, box, w, q]);
  const buf = Buffer.from(out, 'base64'); fs.writeFileSync(path.join(OUT, name), buf); console.log(name, buf.length, 'bytes');
}
if (!only || only === 'concrete') {
  const f = path.join(ROOT, 'js/present-cards.js'), was = fs.readFileSync(f, 'utf8'), pat = /(const CONCRETE = ')[^']*(')/;
  if (!pat.test(was)) throw new Error('js/present-cards.js: no CONCRETE to fill');
  fs.writeFileSync(f, was.replace(pat, (m, a, b) => a + url(path.join(SRC, 'concrete.webp')) + b)); console.log('js/present-cards.js: the floor, as it came');
}
if (!only || only === 'buttons') { const s = url(path.join(SRC, 'buttons.webp')); await cut(s, [259, 13, 1257, 417], 640, 0.9, 'again.webp'); await cut(s, [259, 457, 1257, 417], 640, 0.9, 'okay.webp'); }
await browser.close();
