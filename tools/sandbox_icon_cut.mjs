// Cuts the owner's Sandbox tab art out of the dark, blocky halo round it, ready for tools/nav_icon_embed.mjs. The halo is
// solid in the art's alpha and the silver frame is tinted like it, so the cut follows the frame's shape instead: a rounded
// hexagon plus a copy lowered for the button's depth (its side wall shows below), and the bright violet splat dripping
// past the frame is kept too. The numbers fit source_assets/sandbox/play-hex.webp (1536x1024); new art needs them re-fitted.
// Runs in Chrome's headless shell, no windows.
// Usage: node tools/sandbox_icon_cut.mjs source_assets/sandbox/play-hex.webp <cut.webp> [preview.png]
//   then node tools/nav_icon_embed.mjs n-sandbox <cut.webp>
import { createRequire } from 'module'; import os from 'os'; import path from 'path'; import fs from 'fs';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const [SRC, OUT, PREV] = process.argv.slice(2);
if (!SRC || !OUT) { console.error('usage: node tools/sandbox_icon_cut.mjs <source.webp> <cut.webp> [preview.png]'); process.exit(1); }
const P = { cx: 767.5, top: 16, bot: 1000, w: 445, e1: 267, e2: 757, rc: 50, dy: 20 };   // the frame: centre, top and bottom points, half width, side corners' heights, corner radius, depth
const src = 'data:image/webp;base64,' + fs.readFileSync(SRC).toString('base64');
const b = await chromium.launch({ executablePath: EXE, headless: true }); const p = await (await b.newContext()).newPage(); await p.setContent('<body></body>');
const r = await p.evaluate(async ([src, P]) => {
  const img = new Image(); img.src = src; await img.decode(); const W = img.naturalWidth, H = img.naturalHeight;
  const { cx, top, bot, w, e1, e2, rc, dy } = P, V = [[cx, top], [cx + w, e1], [cx + w, e2], [cx, bot], [cx - w, e2], [cx - w, e1]];
  const hex = (x, oy) => { x.beginPath(); for (let i = 0; i < 6; i++) { const a = V[(i + 5) % 6], v = V[i], n = V[(i + 1) % 6]; if (!i) x.moveTo((a[0] + v[0]) / 2, (a[1] + v[1]) / 2 + oy); x.arcTo(v[0], v[1] + oy, n[0], n[1] + oy, rc); } x.closePath(); x.fill(); };
  const m = document.createElement('canvas'); m.width = W; m.height = H; const mx = m.getContext('2d'); mx.fillStyle = '#000'; hex(mx, 0); hex(mx, dy);
  const md = mx.getImageData(0, 0, W, H).data;
  const c = document.createElement('canvas'); c.width = W; c.height = H; const x = c.getContext('2d'); x.drawImage(img, 0, 0);
  const id = x.getImageData(0, 0, W, H), d = id.data;
  const splat = q => { const k = q * 4, R = d[k], G = d[k + 1], B = d[k + 2]; return d[k + 3] > 128 && B > 140 && R > 110 && B - G > 90 && R - G > 60; };
  // the splat: flood out of the frame through bright violet
  const keep = new Uint8Array(W * H), st = [];
  for (let q = 0; q < W * H; q++) if (md[q * 4 + 3] > 0) { keep[q] = 1; }
  for (let q = 0; q < W * H; q++) if (keep[q] && splat(q)) st.push(q);
  let added = 0;
  while (st.length) { const q = st.pop(); const i = q % W, j = (q / W) | 0;
    for (const v of [i > 0 ? q - 1 : -1, i < W - 1 ? q + 1 : -1, j > 0 ? q - W : -1, j < H - 1 ? q + W : -1]) if (v >= 0 && !keep[v] && splat(v)) { keep[v] = 2; added++; st.push(v); } }
  // fill the splat's pinholes (a pixel with 3+ splat neighbours), then soften its edge
  for (let pass = 0; pass < 2; pass++) for (let q = W; q < W * H - W; q++) if (!keep[q]) { const n = (keep[q - 1] === 2) + (keep[q + 1] === 2) + (keep[q - W] === 2) + (keep[q + W] === 2); if (n >= 3) keep[q] = 2; }
  let x0 = W, y0 = H, x1 = 0, y1 = 0;
  for (let q = 0; q < W * H; q++) {
    const a = keep[q] === 1 ? md[q * 4 + 3] : keep[q] === 2 ? 255 : 0;
    let A = a; if (keep[q] === 2) { const i = q % W, j = (q / W) | 0; const n = (i > 0 && keep[q - 1]) + (i < W - 1 && keep[q + 1]) + (j > 0 && keep[q - W]) + (j < H - 1 && keep[q + W]); if (n < 4) A = 150; }
    d[q * 4 + 3] = Math.min(d[q * 4 + 3], A);
    if (A > 128) { const i = q % W, j = (q / W) | 0; if (i < x0) x0 = i; if (i > x1) x1 = i; if (j < y0) y0 = j; if (j > y1) y1 = j; }
  }
  x.putImageData(id, 0, 0);
  const cw = x1 - x0 + 3, ch = y1 - y0 + 3, o = document.createElement('canvas'); o.width = cw; o.height = ch; o.getContext('2d').drawImage(c, x0 - 1, y0 - 1, cw, ch, 0, 0, cw, ch);
  const S = 560 / ch, pw = Math.round(cw * S), pv = document.createElement('canvas'); pv.width = pw * 2 + 30; pv.height = 560; const px = pv.getContext('2d');
  px.fillStyle = '#ffffff'; px.fillRect(0, 0, pw + 15, 560); px.fillStyle = '#0b1a22'; px.fillRect(pw + 15, 0, pw + 15, 560);
  px.drawImage(o, 0, 0, pw, 560); px.drawImage(o, pw + 30, 0, pw, 560);
  return { cut: o.toDataURL('image/webp', 1), prev: pv.toDataURL('image/png'), box: [x0, y0, cw, ch], added };
}, [src, P]);
fs.writeFileSync(OUT, Buffer.from(r.cut.split(',')[1], 'base64'));
if (PREV) fs.writeFileSync(PREV, Buffer.from(r.prev.split(',')[1], 'base64'));
console.log('box', r.box.join(','), 'splat px added', r.added);
await b.close();
