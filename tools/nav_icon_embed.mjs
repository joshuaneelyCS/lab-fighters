// A menu-bar icon from the user's art: cuts the picture out of the white round it, gives it a thin dark edge so it pops
// on the dark menu, and writes it into index.html as the <symbol> the bar's button uses (replacing the one there).
// The Laboratory tab's flask is n-lab; the Fight tab's hexes (n-fight) were made the same way by tools/fight_embed.mjs.
// Runs in Chrome's headless shell, no windows.
// Usage: node tools/nav_icon_embed.mjs <symbol id> <source.webp> [width px, default 240]
//   e.g. node tools/nav_icon_embed.mjs n-lab source_assets/lab/flask.webp   (the Shop tab’s case: n-shop source_assets/shop/store-case-credits.webp, from tools/shop/nav_case.py.
//   The Sandbox tab’s spray can is now rendered from the owner's model, and spins: tools/blender/spray_can.py, tools/spray_can_embed.mjs)
//   PLAYWRIGHT_CORE: path to a playwright-core package; CHROME_SHELL: path to chrome-headless-shell.
import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const PW = process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core');
const { chromium } = require(PW);
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const [ID, SRC, W = '240'] = process.argv.slice(2);
if (!ID || !SRC) { console.error('usage: node tools/nav_icon_embed.mjs <symbol id> <source.webp> [width]'); process.exit(1); }
const HTML = path.join(root, 'index.html');
const SIZE = Number(W);   // the bar draws icons about 34 px across, so 240 is sharp at 3x and when the open tab grows it

const browser = await chromium.launch({ executablePath: EXE, headless: true });
const page = await (await browser.newContext()).newPage();
await page.setContent('<body></body>');
const out = await page.evaluate(async ([src, SIZE]) => {
  const img = new Image(); img.src = src; await img.decode();
  const W = img.naturalWidth, H = img.naturalHeight;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d'); x.drawImage(img, 0, 0);
  const id = x.getImageData(0, 0, W, H), d = id.data;
  // the white round the art: flood from the edges through see-through or near-white pixels, which become see-through
  // (the art's own dark outline stops it, so the white shine inside stays)
  const white = i => d[i + 3] < 16 || (d[i] > 238 && d[i + 1] > 238 && d[i + 2] > 238);
  const seen = new Uint8Array(W * H), st = [];
  for (let px = 0; px < W; px++) st.push(px, (H - 1) * W + px);
  for (let py = 0; py < H; py++) st.push(py * W, py * W + W - 1);
  while (st.length) {
    const p = st.pop(); if (seen[p]) continue;
    if (!white(p * 4)) continue;
    seen[p] = 1;
    const px = p % W, py = (p / W) | 0;
    if (px > 0) st.push(p - 1); if (px < W - 1) st.push(p + 1); if (py > 0) st.push(p - W); if (py < H - 1) st.push(p + W);
  }
  let x0 = W, y0 = H, x1 = 0, y1 = 0;
  for (let p = 0; p < W * H; p++) {
    if (seen[p]) { d[p * 4 + 3] = 0; continue; }
    const px = p % W, py = (p / W) | 0;   // soften the edge: a kept pixel next to the cleared white fades by how light it is
    if (d[p * 4 + 3] > 240 && ((px > 0 && seen[p - 1]) || (px < W - 1 && seen[p + 1]) || (py > 0 && seen[p - W]) || (py < H - 1 && seen[p + W]))) {
      const m = Math.min(d[p * 4], d[p * 4 + 1], d[p * 4 + 2]); d[p * 4 + 3] = Math.round(255 * Math.min(1, Math.max(0.35, (255 - m) / 40)));
    }
    if (d[p * 4 + 3] < 128) continue;
    if (px < x0) x0 = px; if (px > x1) x1 = px; if (py < y0) y0 = py; if (py > y1) y1 = py;
  }
  x.putImageData(id, 0, 0);
  const nw = x1 - x0 + 1, nh = y1 - y0 + 1, E = Math.max(3, Math.round(SIZE / 40)), AW = SIZE - 2 * E, AH = Math.round(AW * nh / nw);
  const art = document.createElement('canvas'); art.width = AW; art.height = AH;
  const ax = art.getContext('2d'); ax.imageSmoothingQuality = 'high'; ax.drawImage(c, x0, y0, nw, nh, 0, 0, AW, AH);
  // the dark edge: the art's shape, filled dark, a little bigger; then the art on top
  const fin = document.createElement('canvas'); fin.width = SIZE; fin.height = AH + 2 * E;
  const fx = fin.getContext('2d');
  for (let a = 0; a < 16; a++) fx.drawImage(art, E + Math.cos(a * Math.PI / 8) * E, E + Math.sin(a * Math.PI / 8) * E);
  fx.globalCompositeOperation = 'source-in'; fx.fillStyle = '#04141b'; fx.fillRect(0, 0, fin.width, fin.height);
  fx.globalCompositeOperation = 'source-over'; fx.drawImage(art, E, E);
  return { url: fin.toDataURL('image/webp', 0.92), w: fin.width, h: fin.height, box: [x0, y0, nw, nh] };
}, ['data:image/webp;base64,' + fs.readFileSync(SRC).toString('base64'), SIZE]);
await browser.close();

const sym = `<symbol id="${ID}" viewBox="0 0 ${out.w} ${out.h}"><image href="${out.url}" width="${out.w}" height="${out.h}"/></symbol>`;
let html = fs.readFileSync(HTML, 'utf8');
const old = html.match(new RegExp(`<symbol id="${ID}"[^]*?</symbol>`));
if (!old) throw new Error(`index.html: no <symbol id="${ID}"> to replace`);
html = html.replace(old[0], () => sym);
fs.writeFileSync(HTML, html);
console.log(`${ID}: ${out.w}x${out.h}, ${Math.round(out.url.length / 1024)} KB as text (art found at ${out.box.join(',')})`);
