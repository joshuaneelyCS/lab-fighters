// The app icon (1024, opaque) from tools/app/icon-art.webp (the owner's picture: the robot in headphones, 2026-12-14). (The launch screen is plain black, into the intro: LaunchScreen.storyboard.)
// node tools/app/make-icon.mjs   (headless Chrome via playwright-core, as the tests use; writes into ios/App/App/Assets.xcassets and android/app/src/main/res)
// A picture drawn as a rounded tile on white keeps its art: the white outside its corners is filled from the art around it, since iOS rounds the icon itself.
import { createRequire } from 'module';
import fs from 'fs'; import os from 'os'; import path from 'path';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..'), OUT = fs.mkdtempSync(path.join(os.tmpdir(), 'lf-icon-'));
const art = 'data:image/webp;base64,' + fs.readFileSync(path.join(ROOT, 'tools/app/icon-art.webp')).toString('base64');   // the icon picture, square
const b = await chromium.launch({ executablePath: EXE, headless: true });
const p = await b.newPage();
await p.setContent('<html><body></body></html>');
const out = await p.evaluate(async artSrc => {
  const pic = new Image(); pic.src = artSrc; await pic.decode();
  function icon() {   // the picture scaled to 1024, corners filled (iOS rounds them itself)
    const k = Math.min(pic.width, pic.height), c0 = document.createElement('canvas'); c0.width = c0.height = k;
    const g0 = c0.getContext('2d'); g0.drawImage(pic, (pic.width - k) / 2, (pic.height - k) / 2, k, k, 0, 0, k, k);
    const im = g0.getImageData(0, 0, k, k); fillCorners(im.data, k); g0.putImageData(im, 0, 0);
    const S = 1024, c = document.createElement('canvas'); c.width = c.height = S; const g = c.getContext('2d');
    g.imageSmoothingQuality = 'high'; g.drawImage(c0, 0, 0, S, S);
    return c.toDataURL('image/jpeg', 0.97);
  }
  function fillCorners(d, n) {   // white outside a rounded tile's corners -> the art around it (push-pull fill); a full-bleed picture is left as it is
    const R = Math.round(n * 0.3), pad = Math.max(2, Math.round(n / 250)), white = i => Math.min(d[i * 4], d[i * 4 + 1], d[i * 4 + 2]) >= 236;
    let hole = new Uint8Array(n * n);
    for (const fx of [0, 1]) for (const fy of [0, 1]) for (let a = 0; a < R; a++) {   // from each corner's two edges inward, while it stays white
      for (let b = 0; b < R; b++) { const i = (fy ? n - 1 - a : a) * n + (fx ? n - 1 - b : b); if (!white(i)) break; hole[i] = 1; }
      for (let b = 0; b < R; b++) { const i = (fy ? n - 1 - b : b) * n + (fx ? n - 1 - a : a); if (!white(i)) break; hole[i] = 1; }
    }
    for (const [dx, dy] of [[1, 0], [0, n]]) {   // grow by pad, to take the soft rim between the white and the art too
      const o = new Uint8Array(n * n);
      for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const i = y * n + x; if (!hole[i]) continue; for (let t = -pad; t <= pad; t++) { const xx = x + (dx ? t : 0), yy = y + (dy ? t : 0); if (xx >= 0 && yy >= 0 && xx < n && yy < n) o[yy * n + xx] = 1; } }
      hole = o;
    }
    if (!hole.some(v => v)) return;
    const lv = [{s: n, c: new Float32Array(n * n * 4)}];   // pyramid of colour x weight, weight 0 in the holes
    for (let i = 0; i < n * n; i++) { const w = hole[i] ? 0 : 1; lv[0].c.set([d[i * 4] * w, d[i * 4 + 1] * w, d[i * 4 + 2] * w, w], i * 4); }
    while (lv[lv.length - 1].s > 1) {
      const {s, c} = lv[lv.length - 1], m = Math.ceil(s / 2), o = new Float32Array(m * m * 4);
      for (let y = 0; y < m; y++) for (let x = 0; x < m; x++) { let q = 0; for (const [u, v] of [[0, 0], [1, 0], [0, 1], [1, 1]]) { const xx = 2 * x + u, yy = 2 * y + v; if (xx >= s || yy >= s) continue; q++; for (let ch = 0; ch < 4; ch++) o[(y * m + x) * 4 + ch] += c[(yy * s + xx) * 4 + ch]; } for (let ch = 0; ch < 4; ch++) o[(y * m + x) * 4 + ch] /= q; }
      lv.push({s: m, c: o});
    }
    const top = lv[lv.length - 1].c; for (let ch = 0; ch < 3; ch++) top[ch] /= top[3]; top[3] = 1;
    for (let l = lv.length - 2; l >= 0; l--) {   // fill each level's gaps from the level above (bilinear), finest last
      const {s, c} = lv[l], {s: m, c: up} = lv[l + 1];
      const at = (x, y, ch) => up[(Math.min(m - 1, Math.max(0, y)) * m + Math.min(m - 1, Math.max(0, x))) * 4 + ch];
      for (let y = 0; y < s; y++) for (let x = 0; x < s; x++) {
        const i = (y * s + x) * 4, w = c[i + 3]; if (w >= 1) continue;
        const fx = (x + 0.5) / 2 - 0.5, fy = (y + 0.5) / 2 - 0.5, x0 = Math.floor(fx), y0 = Math.floor(fy), ax = fx - x0, ay = fy - y0;
        for (let ch = 0; ch < 4; ch++) c[i + ch] += (1 - w) * ((at(x0, y0, ch) * (1 - ax) + at(x0 + 1, y0, ch) * ax) * (1 - ay) + (at(x0, y0 + 1, ch) * (1 - ax) + at(x0 + 1, y0 + 1, ch) * ax) * ay);
      }
    }
    const c = lv[0].c; for (let i = 0; i < n * n; i++) if (hole[i]) for (let ch = 0; ch < 3; ch++) d[i * 4 + ch] = Math.round(c[i * 4 + ch] / c[i * 4 + 3]);
  }
  // Android's icon: a bigger square, of which the phone shows the middle two thirds, cut to its own shape (a circle, say), and slides it a little
  // as you move it. The picture fills that middle, and what is round it is the picture's own colours, out of focus
  async function android(src) {
    const im = new Image(); im.src = src; await im.decode();
    const S = 432, A = 300, at = (S - A) / 2, c = document.createElement('canvas'), d = document.createElement('canvas'); c.width = c.height = d.width = d.height = S;
    const g = c.getContext('2d'), h = d.getContext('2d'); g.imageSmoothingQuality = h.imageSmoothingQuality = 'high';
    g.filter = 'blur(26px)'; g.drawImage(im, -40, -40, S + 80, S + 80); g.filter = 'none';
    h.filter = 'blur(5px)'; h.fillRect(at + 7, at + 7, A - 14, A - 14); h.filter = 'none';   // (a soft edge)
    h.globalCompositeOperation = 'source-in'; h.drawImage(im, at, at, A, A);
    g.drawImage(d, 0, 0);
    return c.toDataURL('image/png');
  }
  const i = icon();
  return {icon: i, android: await android(i)};
}, art);
fs.writeFileSync(path.join(OUT, 'icon.jpg'), Buffer.from(out.icon.split(',')[1], 'base64'));
await b.close();
// into the asset catalog, without alpha (App Store icons must be opaque): JPEG out of the canvas, then PNG
import {execFileSync} from 'child_process';
const A = path.join(ROOT, 'ios/App/App/Assets.xcassets');
execFileSync('sips', ['-s', 'format', 'png', path.join(OUT, 'icon.jpg'), '--out', path.join(A, 'AppIcon.appiconset/AppIcon-512@2x.png')]);
console.log('icon written to', path.relative(ROOT, A));
const D = path.join(ROOT, 'android/app/src/main/res/mipmap-xxxhdpi');
fs.mkdirSync(D, {recursive: true});
fs.writeFileSync(path.join(D, 'ic_launcher_art.png'), Buffer.from(out.android.split(',')[1], 'base64'));
console.log('icon written to', path.relative(ROOT, D));
