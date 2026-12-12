// node spider-sheet.mjs <framesDir> <out base> [names,…]  — crop, shrink and outline the bug's frames into one sprite sheet (+ meta json)
import { createRequire } from 'module'; import os from 'os'; import path from 'path'; import fs from 'fs';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const [dir, outBase] = process.argv.slice(2);
const NAMES = process.argv[4] ? process.argv[4].split(',') : ['walk0', 'walk1', 'walk2', 'walk3', 'walk4', 'walk5', 'walk6', 'walk7', 'still', 'abd', 'abdlit'];   // optional: the frame names, in sheet order
const VIEWS = ['away', 'toward'], anchors = JSON.parse(fs.readFileSync(path.join(dir, 'anchors.json'), 'utf8'));
const MU = 0.24, PX = 3, RENDER = 1024 / 2 / 100;   // arena units per model unit; sheet px per arena unit; render px per model unit
const k = MU * PX / RENDER;
const imgs = {}; for (const v of VIEWS) for (const n of NAMES) imgs[v + '-' + n] = 'data:image/png;base64,' + fs.readFileSync(path.join(dir, `${v}-${n}.png`)).toString('base64');
const b = await chromium.launch({ executablePath: path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell'), headless: true });
const pg = await b.newPage();
const res = await pg.evaluate(async ({ imgs, VIEWS, NAMES, k, anchors }) => {
  const load = src => new Promise(r => { const i = new Image(); i.onload = () => r(i); i.src = src; });
  const box = {}; const el = {};
  for (const [key, src] of Object.entries(imgs)) el[key] = await load(src);
  for (const v of VIEWS) {          // one crop for every frame of a view, so they line up
    let x0 = 1024, y0 = 1024, x1 = 0, y1 = 0;
    for (const n of NAMES) { const c = new OffscreenCanvas(1024, 1024), g = c.getContext('2d'); g.drawImage(el[v + '-' + n], 0, 0); const d = g.getImageData(0, 0, 1024, 1024).data;
      for (let y = 0; y < 1024; y++) for (let x = 0; x < 1024; x++) if (d[(y * 1024 + x) * 4 + 3] > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; } }
    const pad = 14; box[v] = { x0: x0 - pad, y0: y0 - pad, w: x1 - x0 + 1 + pad * 2, h: y1 - y0 + 1 + pad * 2 };
  }
  const fw = Math.ceil(Math.max(...VIEWS.map(v => box[v].w)) * k) + 2, fh = Math.ceil(Math.max(...VIEWS.map(v => box[v].h)) * k) + 2;
  const sheet = new OffscreenCanvas(fw * NAMES.length, fh * VIEWS.length), sg = sheet.getContext('2d');
  const meta = { fw, fh, cols: NAMES, rows: VIEWS, px: 0, anchors: {} };
  for (const [r, v] of VIEWS.entries()) {
    const B = box[v], ox = Math.round((fw - B.w * k) / 2), oy = Math.round((fh - B.h * k) / 2);
    meta.anchors[v] = Object.fromEntries(['floor', 'ped', 'abd', 'head'].map((nm, i) => [nm, [+((anchors[v][i][0] - B.x0) * k + ox).toFixed(1), +((anchors[v][i][1] - B.y0) * k + oy).toFixed(1)]]));
    for (const [c, n] of NAMES.entries()) {
      let src = new OffscreenCanvas(B.w, B.h); src.getContext('2d').drawImage(el[v + '-' + n], B.x0, B.y0, B.w, B.h, 0, 0, B.w, B.h);
      while (B.w * k < src.width / 2) { const h = new OffscreenCanvas(Math.round(src.width / 2), Math.round(src.height / 2)), g = h.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(src, 0, 0, h.width, h.height); src = h; }
      const W = Math.round(B.w * k), Hh = Math.round(B.h * k), f = new OffscreenCanvas(W, Hh), fg = f.getContext('2d'); fg.imageSmoothingQuality = 'high'; fg.drawImage(src, 0, 0, W, Hh);
      const sil = new OffscreenCanvas(W, Hh), sl = sil.getContext('2d'); sl.drawImage(f, 0, 0); sl.globalCompositeOperation = 'source-in'; sl.fillStyle = 'rgba(14,44,22,.9)'; sl.fillRect(0, 0, W, Hh);
      const X = c * fw + ox, Y = r * fh + oy;
      for (let a = 0; a < 12; a++) { const t = a / 12 * 6.2832; sg.drawImage(sil, X + Math.cos(t) * 1.3, Y + Math.sin(t) * 1.3); }
      sg.drawImage(f, X, Y);
    }
  }
  const toURL = async (blob) => new Promise(r => { const fr = new FileReader(); fr.onload = () => r(fr.result); fr.readAsDataURL(blob); });
  return { meta, webp: await toURL(await sheet.convertToBlob({ type: 'image/webp', quality: 0.9 })), png: await toURL(await sheet.convertToBlob({ type: 'image/png' })) };
}, { imgs, VIEWS, NAMES, k, anchors });
res.meta.px = PX; res.meta.mu = MU;
fs.writeFileSync(outBase + '.webp', Buffer.from(res.webp.split(',')[1], 'base64'));
fs.writeFileSync(outBase + '.png', Buffer.from(res.png.split(',')[1], 'base64'));
fs.writeFileSync(outBase + '.json', JSON.stringify(res.meta));
console.log(JSON.stringify(res.meta), 'webp', fs.statSync(outBase + '.webp').size, 'bytes');
await b.close();
