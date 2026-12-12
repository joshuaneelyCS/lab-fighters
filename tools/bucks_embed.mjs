// Universal Bucks, the premium currency: puts the user's banknote art into the game as the i-bucks icon.
// The note (source_assets/bucks/universal-buck.webp) is cut out of whatever is round it (see-through or white), then two
// notes are fanned into one icon, each with a dark edge so it pops on the dark tubes, and written into index.html as
// <symbol id="i-bucks"> (replacing the one there). Runs in Chrome's headless shell, no windows.
// Usage: node tools/bucks_embed.mjs [source.webp]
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
const SRC = process.argv[2] || path.join(root, 'source_assets/bucks/universal-buck.webp');
const HTML = path.join(root, 'index.html');

const browser = await chromium.launch({ executablePath: EXE, headless: true });
const page = await (await browser.newContext()).newPage();
await page.setContent('<body></body>');
const out = await page.evaluate(async src => {
  const img = new Image(); img.src = src; await img.decode();
  const W = img.naturalWidth, H = img.naturalHeight;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d'); x.drawImage(img, 0, 0);
  const id = x.getImageData(0, 0, W, H), d = id.data;
  // what's round the note: flood from the edges through see-through or near-white pixels, which become see-through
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
    // soften the edge: a kept pixel next to the cleared white fades by how white it is
    const px = p % W, py = (p / W) | 0;
    if (d[p * 4 + 3] > 240 && ((px > 0 && seen[p - 1]) || (px < W - 1 && seen[p + 1]) || (py > 0 && seen[p - W]) || (py < H - 1 && seen[p + W]))) {
      const m = Math.min(d[p * 4], d[p * 4 + 1], d[p * 4 + 2]); d[p * 4 + 3] = Math.round(255 * Math.min(1, Math.max(0.35, (255 - m) / 40)));
    }
    if (d[p * 4 + 3] < 128) continue;
    if (px < x0) x0 = px; if (px > x1) x1 = px; if (py < y0) y0 = py; if (py > y1) y1 = py;
  }
  x.putImageData(id, 0, 0);
  const nw = x1 - x0 + 1, nh = y1 - y0 + 1;
  // one note, cut out, at the size it's drawn in the icon
  const NW = 300, NH = Math.round(NW * nh / nw);
  const note = document.createElement('canvas'); note.width = NW; note.height = NH;
  const nx = note.getContext('2d'); nx.imageSmoothingQuality = 'high'; nx.drawImage(c, x0, y0, nw, nh, 0, 0, NW, NH);
  // its dark edge: the note's shape, filled dark, a little bigger
  const edge = document.createElement('canvas'), E = 7; edge.width = NW + 2 * E; edge.height = NH + 2 * E;
  const ex = edge.getContext('2d');
  for (let a = 0; a < 16; a++) ex.drawImage(note, E + Math.cos(a * Math.PI / 8) * E, E + Math.sin(a * Math.PI / 8) * E);
  ex.globalCompositeOperation = 'source-in'; ex.fillStyle = '#04141b'; ex.fillRect(0, 0, edge.width, edge.height);
  // two notes fanned: the back one turned further, a shade darker; a soft shadow under each
  const S = 400, ic = document.createElement('canvas'); ic.width = S; ic.height = S;
  const ix = ic.getContext('2d');
  const put = (cx, cy, deg, dim) => {
    ix.save(); ix.translate(cx, cy); ix.rotate(deg * Math.PI / 180);
    ix.shadowColor = '#0008'; ix.shadowBlur = 10; ix.shadowOffsetY = 6;
    ix.drawImage(edge, -edge.width / 2, -edge.height / 2);
    ix.shadowColor = 'transparent';
    ix.filter = dim ? 'brightness(.86) saturate(1.1)' : 'none';
    ix.drawImage(note, -NW / 2, -NH / 2);
    ix.restore();
  };
  put(S / 2 - 14, S / 2 - 22, -22, true);
  put(S / 2 + 10, S / 2 + 16, -8, false);
  // trim to what was drawn
  const a = ix.getImageData(0, 0, S, S).data; let l = S, t = S, r = 0, b = 0;
  for (let p = 0; p < S * S; p++) if (a[p * 4 + 3] > 8) { const px = p % S, py = (p / S) | 0; if (px < l) l = px; if (px > r) r = px; if (py < t) t = py; if (py > b) b = py; }
  const tw = r - l + 1, th = b - t + 1, fin = document.createElement('canvas'); fin.width = tw; fin.height = th;
  fin.getContext('2d').drawImage(ic, l, t, tw, th, 0, 0, tw, th);
  return { url: fin.toDataURL('image/webp', 0.9), w: tw, h: th, note: [x0, y0, nw, nh] };
}, 'data:image/webp;base64,' + fs.readFileSync(SRC).toString('base64'));
await browser.close();

const sym = `<symbol id="i-bucks" viewBox="0 0 ${out.w} ${out.h}"><image href="${out.url}" width="${out.w}" height="${out.h}"/></symbol>`;
let html = fs.readFileSync(HTML, 'utf8');
const old = html.match(/<symbol id="i-bucks"[^]*?<\/symbol>/);
if (old) html = html.replace(old[0], sym);
else {                                   // first time: after the credit's symbol
  const at = html.indexOf('<symbol id="i-coin"'), end = html.indexOf('</symbol>', at) + '</symbol>'.length;
  if (at < 0) throw new Error('no i-coin symbol to put it after');
  html = html.slice(0, end) + '\n  ' + sym + html.slice(end);
}
fs.writeFileSync(HTML, html);
console.log(`i-bucks: ${out.w}x${out.h}, ${Math.round(out.url.length / 1024)} KB as text (note found at ${out.note.join(',')})`);
