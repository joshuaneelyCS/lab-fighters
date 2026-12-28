// The three Catalysts' pictures: tools/shop/catalysts.py's renders, each stood on the Shop's floor with its light and its reflection (media/shop/x-<size>.webp, 360 by 420, like the
// class points' in points.mjs), and by itself, cut close, for where it is small (media/shop/xi-<size>.webp). Headless. Usage: node tools/shop/catalysts.mjs <renders dir>
import { createRequire } from 'module'; import path from 'path'; import os from 'os'; import fs from 'fs'; import { fileURLToPath } from 'url';
const require = createRequire(import.meta.url), { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..'), browser = await chromium.launch({ executablePath: EXE, headless: true }), page = await browser.newPage(), dir = process.argv[2];
const RGB = { small: '84,220,255', large: '255,186,72', advanced: '206,120,255' }, TALL = { small: 178, large: 214, advanced: 262 };   // how tall each stands, of 420
for (const [k, rgb] of Object.entries(RGB)) {
  const src = 'data:image/png;base64,' + fs.readFileSync(path.join(dir, `x-${k}.png`)).toString('base64');
  const [a, b] = await page.evaluate(async ({ src, rgb, tall }) => {
    const im = new Image(); im.src = src; await im.decode(); const mk = (w, h) => { const c = Object.assign(document.createElement('canvas'), { width: w, height: h }), x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; return [c, x]; };
    const [f, g] = mk(im.width, im.height); g.drawImage(im, 0, 0); const d = g.getImageData(0, 0, f.width, f.height).data; let x0 = 1e9, y0 = 1e9, x1 = 0, y1 = 0;
    for (let y = 0; y < f.height; y++) for (let x = 0; x < f.width; x++) if (d[(y * f.width + x) * 4 + 3] > 24) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
    const w = x1 - x0 + 1, h = y1 - y0 + 1, W = 360, H = 420, FLOOR = 312, k = tall / h, dw = w * k, [c, x] = mk(W, H), [t, q] = mk(W, H), [m, r] = mk(W, H);
    q.drawImage(f, x0, y0, w, h, (W - dw) / 2, FLOOR - tall, dw, tall);
    const pool = (R, a, c) => { x.save(); x.translate(W / 2, FLOOR - 6); x.scale(1, 0.27); const g = x.createRadialGradient(0, 0, 0, 0, 0, R); g.addColorStop(0, `rgba(${c},${a})`); g.addColorStop(1, `rgba(${c},0)`); x.fillStyle = g; x.beginPath(); x.arc(0, 0, R, 0, 7); x.fill(); x.restore(); };
    pool(dw * 1.05, .7, rgb); pool(dw * .62, .5, '8,3,20');
    r.filter = 'blur(2.5px)'; r.translate(0, FLOOR * 2 - 12); r.scale(1, -1); r.drawImage(t, 0, 0); r.setTransform(1, 0, 0, 1, 0, 0); r.filter = 'none'; r.globalCompositeOperation = 'destination-in'; const z = r.createLinearGradient(0, FLOOR - 8, 0, H - 8); z.addColorStop(0, 'rgba(0,0,0,.5)'); z.addColorStop(1, 'rgba(0,0,0,0)'); r.fillStyle = z; r.fillRect(0, 0, W, H);
    x.save(); x.beginPath(); x.rect(0, FLOOR - 8, W, H); x.clip(); x.drawImage(m, 0, 0); x.restore(); x.drawImage(t, 0, 0);
    const S = 168, e = Math.min((S - 4) / w, (S - 4) / h), [i, j] = mk(S, S); j.drawImage(f, x0, y0, w, h, (S - w * e) / 2, S - 2 - h * e, w * e, h * e);
    return [c.toDataURL('image/webp', 0.9), i.toDataURL('image/webp', 0.9)];
  }, { src, rgb, tall: TALL[k] });
  for (const [n, u] of [['x-', a], ['xi-', b]]) fs.writeFileSync(path.join(root, 'media/shop', `${n}${k}.webp`), Buffer.from(u.split(',')[1], 'base64'));
}
await browser.close(); console.log('six pictures');
