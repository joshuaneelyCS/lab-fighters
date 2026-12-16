// The FIGHT button on Home (the hub's .hbattle) and the CANCEL button that takes its place while the search runs (#mm .mm-x):
// puts the user's graffiti button art into the game, purple and red. The button is cut out of the white round it, trimmed to
// its outline and written into index.html as <style id="fightArt"> with --fight-art (the picture) and --fight-ar (its shape),
// which css/progression.css draws, or as <style id="cancelArt"> with --cancel-art and --cancel-ar, for css/launch.css
// (replacing the block there, or after the one before it the first time). Runs in Chrome's headless shell, no windows.
// Usage: node tools/fight_button_embed.mjs [fight|cancel] [source.webp]   (default fight, source_assets/fight/<it>-button.webp)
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
const here = path.dirname(fileURLToPath(import.meta.url)), root = path.join(here, '..');
const args = process.argv.slice(2), KIND = args[0] === 'fight' || args[0] === 'cancel' ? args.shift() : 'fight';
const SRC = args[0] || path.join(root, `source_assets/fight/${KIND}-button.webp`);
const HTML = path.join(root, 'index.html');
const SIZE = KIND === 'cancel' ? 630 : 720;   // the picture's width in pixels: Home draws FIGHT about 240 px wide and CANCEL 206, so this is sharp at 3x

const browser = await chromium.launch({ executablePath: EXE, headless: true });
const page = await (await browser.newContext()).newPage();
await page.setContent('<body></body>');
const out = await page.evaluate(async ([src, SIZE]) => {
  const img = new Image(); img.src = src; await img.decode();
  const W = img.naturalWidth, H = img.naturalHeight;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d'); x.drawImage(img, 0, 0);
  const id = x.getImageData(0, 0, W, H), d = id.data;
  // the white round the button: flood from the edges through see-through or near-white pixels, which become see-through
  // (the button's thick dark outline stops it, so the white letters inside stay)
  const white = i => d[i + 3] < 16 || (d[i] > 236 && d[i + 1] > 236 && d[i + 2] > 236);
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
    const px = p % W, py = (p / W) | 0;   // soften the edge: a kept pixel next to the cleared white fades by how light it is, and is darkened to the outline
    if (d[p * 4 + 3] > 240 && ((px > 0 && seen[p - 1]) || (px < W - 1 && seen[p + 1]) || (py > 0 && seen[p - W]) || (py < H - 1 && seen[p + W]))) {
      const m = Math.min(d[p * 4], d[p * 4 + 1], d[p * 4 + 2]); d[p * 4 + 3] = Math.round(255 * Math.min(1, Math.max(0.2, (255 - m) / 120)));
      d[p * 4] = d[p * 4 + 1] = d[p * 4 + 2] = 8;
    }
    if (d[p * 4 + 3] < 128) continue;
    if (px < x0) x0 = px; if (px > x1) x1 = px; if (py < y0) y0 = py; if (py > y1) y1 = py;
  }
  x.putImageData(id, 0, 0);
  const P = 2, nw = x1 - x0 + 1 + 2 * P, nh = y1 - y0 + 1 + 2 * P, AH = Math.round(SIZE * nh / nw);   // a pixel or two of room round the outline
  const fin = document.createElement('canvas'); fin.width = SIZE; fin.height = AH;
  const fx = fin.getContext('2d'); fx.imageSmoothingQuality = 'high'; fx.drawImage(c, x0 - P, y0 - P, nw, nh, 0, 0, SIZE, AH);
  return { url: fin.toDataURL('image/webp', 0.9), w: fin.width, h: fin.height, box: [x0, y0, nw, nh], src: [W, H] };
}, ['data:image/webp;base64,' + fs.readFileSync(SRC).toString('base64'), SIZE]);
await browser.close();

const ID = KIND + 'Art', AFTER = KIND === 'cancel' ? 'fightArt' : 'creditArt';   // (the first time: after the credit's spin sheet; after FIGHT)
const sty = `<style id="${ID}">:root{--${KIND}-art:url(${out.url});--${KIND}-ar:${out.w}/${out.h}}</style>`;
let html = fs.readFileSync(HTML, 'utf8');
const block = id => { const at = html.indexOf(`<style id="${id}">`); return at < 0 ? null : [at, html.indexOf('</style>', at) + '</style>'.length]; };
const old = block(ID), prev = block(AFTER);
if (old) html = html.slice(0, old[0]) + sty + html.slice(old[1]);
else if (prev) html = html.slice(0, prev[1]) + '\n' + sty + html.slice(prev[1]);
else throw new Error(`no ${AFTER} style to put it after`);
fs.writeFileSync(HTML, html);
console.log(`${ID}: ${out.w}x${out.h}, ${Math.round(out.url.length / 1024)} KB as text (button found at ${out.box.join(',')} in ${out.src.join('x')})`);
