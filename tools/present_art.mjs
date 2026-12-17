// The pictures of the versus screen and the results (js/present.js, js/ui/results.js), made from the owner's own art: the black
// concrete floor both stages stand on (written into js/present-cards.js as data), and the FIGHT AGAIN and OKAY buttons cut from
// their sheet (media/present).
// And chem-x.webp, the ampoule of Chemical X in the rewards: drawn here as a stand-in until the owner's own comes. To put theirs
// in, save it over media/present/chem-x.webp (clear background, upright, about 1:2.4); nothing else changes.
// Headless (Chrome's headless shell, no windows). The owner's originals are in source_assets/results (not in git).
// Usage: node tools/present_art.mjs [concrete|buttons|chem]   (default: all three; chem writes over a picture of the owner's)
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
if (!only || only === 'chem') {
  // a sealed glass ampoule: its bulb and neck, the shoulders, the body full of violet, an X on its label
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 288" width="480" height="1152"><defs>
    <linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#d9b8ff" stop-opacity=".95"/><stop offset=".13" stop-color="#6b2bc4" stop-opacity=".55"/><stop offset=".5" stop-color="#2a0d57" stop-opacity=".5"/><stop offset=".86" stop-color="#6b2bc4" stop-opacity=".6"/><stop offset="1" stop-color="#e6ccff" stop-opacity=".9"/></linearGradient>
    <linearGradient id="l" x1="0" x2="1"><stop offset="0" stop-color="#7a22e8"/><stop offset=".22" stop-color="#b04bff"/><stop offset=".5" stop-color="#d27bff"/><stop offset=".8" stop-color="#a13cff"/><stop offset="1" stop-color="#5d12c0"/></linearGradient>
    <linearGradient id="d" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".28"/><stop offset=".3" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#1c0440" stop-opacity=".62"/></linearGradient>
    <radialGradient id="h"><stop offset="0" stop-color="#b45cff" stop-opacity=".6"/><stop offset="1" stop-color="#8a2be2" stop-opacity="0"/></radialGradient>
    <clipPath id="b"><path d="M43 92C43 112 20 116 20 140V258Q20 274 36 274H84Q100 274 100 258V140C100 116 77 112 77 92Z"/></clipPath></defs>
    <ellipse cx="60" cy="196" rx="60" ry="92" fill="url(#h)"/>
    <path d="M60 8C45 8 43 26 46 42C48 54 52 58 52 68C52 76 43 80 43 92C43 112 20 116 20 140V258Q20 274 36 274H84Q100 274 100 258V140C100 116 77 112 77 92C77 80 68 76 68 68C68 58 72 54 74 42C77 26 75 8 60 8Z" fill="url(#g)" stroke="#e9d3ff" stroke-width="3" stroke-linejoin="round"/>
    <g clip-path="url(#b)"><rect x="24" y="134" width="72" height="136" rx="11" fill="url(#l)"/><rect x="24" y="134" width="72" height="136" rx="11" fill="url(#d)"/><ellipse cx="60" cy="135" rx="36" ry="6" fill="#f0c8ff"/>
      <circle cx="37" cy="156" r="3.4" fill="#fff" opacity=".7"/><circle cx="80" cy="149" r="2.4" fill="#fff" opacity=".7"/><circle cx="72" cy="160" r="1.8" fill="#fff" opacity=".6"/></g>
    <rect x="28" y="172" width="64" height="68" rx="5" fill="#b57bff" opacity=".5"/>
    <path d="M42 182H54.500L61 196 68 182H80L67.500 205.500 81 231H68.500L60.500 215.500 52 231H39.500L54 205.500Z" fill="#170530"/>
    <path d="M30 146C31 130 45 124 49 108" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".75"/><path d="M29.500 158V252" stroke="#fff" stroke-width="5.500" stroke-linecap="round" opacity=".7"/><path d="M92 160V236" stroke="#fff" stroke-width="2.500" stroke-linecap="round" opacity=".45"/>
    <path d="M53 18C50 25 51 34 53 42" fill="none" stroke="#fff" stroke-width="4.500" stroke-linecap="round" opacity=".85"/><ellipse cx="60" cy="68" rx="8.500" ry="2.600" fill="#e9d3ff" opacity=".8"/><ellipse cx="60" cy="92" rx="17" ry="3.600" fill="#e9d3ff" opacity=".5"/>
  </svg>`;
  await cut('data:image/svg+xml;base64,' + Buffer.from(svg).toString('base64'), null, 160, 0.92, 'chem-x.webp');
}
await browser.close();
