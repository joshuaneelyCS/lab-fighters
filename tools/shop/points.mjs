// Alpha 2.0: the pictures of the class points in the Shop and the daily gifts (media/shop/p-<class>.webp and p-mix.webp): the very atoms the game draws live (js/ui/atoms.js), floating
// over the Shop's floor with their light on it. Headless. Usage: node tools/shop/points.mjs
import { createRequire } from 'module'; import path from 'path'; import os from 'os'; import fs from 'fs'; import { fileURLToPath } from 'url';
const require = createRequire(import.meta.url), { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..'), browser = await chromium.launch({ executablePath: EXE, headless: true }), page = await browser.newPage();
for (const f of ['js/core/classes.js', 'js/ui/atoms.js']) await page.addScriptTag({ path: path.join(root, f) });
const out = await page.evaluate(() => {
  const W = 360, H = 420, FLOOR = 305, ids = LFClass.CLASSES.map(c => c.id), res = {};
  const one = list => {                                       // list: [class, x, y, radius, seconds], the farthest first
    const c = Object.assign(document.createElement('canvas'), { width: W, height: H }), x = c.getContext('2d');
    const top = Object.assign(document.createElement('canvas'), { width: W, height: H }), t = top.getContext('2d');
    for (const [m, cx, cy, r, s] of list) {
      const g = t.createRadialGradient(cx, cy, 0, cx, cy, r * 1.15); g.addColorStop(0, 'rgba(10,5,28,.8)'); g.addColorStop(0.62, 'rgba(10,5,28,.5)'); g.addColorStop(1, 'rgba(10,5,28,0)'); t.fillStyle = g; t.fillRect(0, 0, W, H);   // (a little night of its own, so that the light reads on any floor)
      LFAtoms.draw(t, cx, cy, r, m, s, { px: 2 });
    }
    for (const [m, cx, , r] of list) {                         // its light on the floor
      const q = LFClass.cls(m).rgb; x.save(); x.translate(cx, FLOOR + 14); x.scale(1, 0.3); const g = x.createRadialGradient(0, 0, 0, 0, 0, r * 1.7); g.addColorStop(0, `rgba(${q},.6)`); g.addColorStop(1, `rgba(${q},0)`); x.fillStyle = g; x.beginPath(); x.arc(0, 0, r * 1.7, 0, 7); x.fill(); x.restore();
    }
    const m = Object.assign(document.createElement('canvas'), { width: W, height: H }), y = m.getContext('2d'); y.filter = 'blur(3px)'; y.translate(0, FLOOR * 2 + 6); y.scale(1, -1); y.drawImage(top, 0, 0);   // and itself in it, fading
    y.setTransform(1, 0, 0, 1, 0, 0); y.filter = 'none'; y.globalCompositeOperation = 'destination-in'; const f = y.createLinearGradient(0, FLOOR, 0, H); f.addColorStop(0, 'rgba(0,0,0,.42)'); f.addColorStop(1, 'rgba(0,0,0,0)'); y.fillStyle = f; y.fillRect(0, 0, W, H);
    x.save(); x.beginPath(); x.rect(0, FLOOR, W, H); x.clip(); x.drawImage(m, 0, 0); x.restore(); x.drawImage(top, 0, 0);
    return c.toDataURL('image/webp', 0.9);
  };
  ids.forEach((m, i) => { res[m] = one([[m, 180, 208, 92, 1.3 + i * 0.37]]); });
  res.mix = one([['kinetic', 180, 146, 56, 1.1], ['fluid', 88, 192, 58, 2.2], ['reactive', 272, 192, 58, 0.7], ['charge', 128, 244, 46, 0.4], ['cryogenic', 236, 246, 48, 1.4], ['thermal', 182, 214, 60, 1.9]]);
  return res;
});
for (const [k, u] of Object.entries(out)) fs.writeFileSync(path.join(root, 'media/shop', `p-${k}.webp`), Buffer.from(u.split(',')[1], 'base64'));
await browser.close(); console.log(Object.keys(out).length, 'pictures');
