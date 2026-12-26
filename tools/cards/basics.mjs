// Alpha 2.0: the pictures of the 35 basics' cards, one for each of their four looks, from the very models the arena draws (tools/arena3d/basics.mjs), over a scene in their class's
// colours. Headless; then tools/cards/basics.py puts each in the owner's frame.
//
//   node tools/cards/basics.mjs <folder for the pictures> [thermal_shot,fluid_wall...]
//   ~/.lab-fighters/content-venv/bin/python tools/cards/basics.py <that folder>          (into media/cards/<card>-<0 to 3>.webp; bump CARDV in index.html)
import { createRequire } from 'module'; import { pathToFileURL } from 'url'; import path from 'path'; import os from 'os'; import fs from 'fs';
const require = createRequire(import.meta.url), { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const dir = path.resolve(process.argv[2] || '.'), only = (process.argv[3] || '').split(',').filter(Boolean); fs.mkdirSync(dir, { recursive: true });
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const page = await browser.newPage({ viewport: { width: 390, height: 844 } }); await page.route(/^https?:/, r => r.abort());
await page.goto(pathToFileURL(path.resolve(path.dirname(new URL(import.meta.url).pathname), '../../index.html')).href + '?a3');
await page.waitForFunction(() => window.LFArena3D && LFArena3D.ready, null, { timeout: 90000 });
const ids = (await page.evaluate(() => LFClass.BASICS.map(b => b.id))).filter(k => !only.length || only.includes(k)); let n = 0;
for (const id of ids) for (let s = 0; s < 4; s++) {
  const [url, cut] = await page.evaluate(({ id, s }) => {
    const b = LFClass.basic(id), C = LFClass.cls(b.cls), S = 760, cv = document.createElement('canvas'); cv.width = S; cv.height = S; const g = cv.getContext('2d');
    const tone = (hex, k) => { const v = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16)); return `rgb(${v.map(q => Math.round(k < 0 ? q * (1 + k) : q + (255 - q) * k)).join(',')})`; };
    const bg = g.createRadialGradient(S / 2, S * 0.46, 0, S / 2, S * 0.5, S * 0.62); bg.addColorStop(0, tone(C.main, -0.18)); bg.addColorStop(0.45, tone(C.main, -0.52)); bg.addColorStop(1, tone(C.dark, -0.72)); g.fillStyle = bg; g.fillRect(0, 0, S, S);
    let q = [...id].reduce((a, c) => a * 31 + c.charCodeAt(0) | 0, 7 + s) >>> 0; const R = () => (q = (q * 1664525 + 1013904223) >>> 0) / 4294967296;
    if (s) { g.save(); g.translate(S / 2, S * 0.47); for (let i = 0; i < 10 + s * 4; i++) { const a = i / (10 + s * 4) * 6.2832 + 0.2; g.beginPath(); g.moveTo(0, 0); g.arc(0, 0, S, a, a + 0.1 + 0.03 * s); g.closePath(); g.fillStyle = `rgba(255,255,255,${0.035 + 0.022 * s})`; g.fill(); } g.restore(); }   // the further it has come, the more light behind it
    for (let i = 0; i < 26 + s * 12; i++) { const x = R() * S, y = R() * S, r = 1.5 + R() * 5, a = 0.12 + R() * 0.4, h = g.createRadialGradient(x, y, 0, x, y, r * 2.4); h.addColorStop(0, `rgba(${C.rgb},${a})`); h.addColorStop(0.35, `rgba(255,255,255,${a * 0.6})`); h.addColorStop(1, `rgba(${C.rgb},0)`); g.fillStyle = h; g.fillRect(x - r * 3, y - r * 3, r * 6, r * 6); }
    const fl = g.createRadialGradient(S / 2, S * 0.76, 0, S / 2, S * 0.76, S * 0.4); fl.addColorStop(0, `rgba(${C.rgb},.5)`); fl.addColorStop(1, `rgba(${C.rgb},0)`); g.save(); g.translate(0, S * 0.76 * 0.68); g.scale(1, 0.32); g.fillStyle = fl; g.fillRect(0, 0, S, S * 2); g.restore();
    const V = { shot: { span: 3.5 + (s === 3 ? 0.35 : 0) + (b.cls === 'life' && s > 1 ? 0.3 : 0), el: 34, az: 32, at: [0, 0, 0], pose: { t: 1.3, go: 1, spin: 0.4 } }, wall: { span: 74, el: 28, az: 30, at: [6, 0, 14], pose: { t: 1.3 } }, mirror: { span: 128, el: 22, az: 24, at: [0, 0, 33], pose: { t: 1.3 } },
      beast: { span: { gas: 56, conductive: 52, fluid: 50 }[b.cls] || 43, el: 30, az: 212, at: [0, b.cls === 'thermal' ? -3 : 0, 7.5], pose: { t: 1.3, go: 0 } }, trap: { span: b.cls === 'structural' ? 50 : 54 + s * 1.5, el: 38, az: b.cls === 'structural' || b.cls === 'life' ? 24 : 10, at: [0, 0, 5], pose: { t: 1.3, shut: { structural: 0.52, life: 0.5 }[b.cls] || 0.42 } } }[b.form];
    const p = LFArena3D.portrait(Object.assign({ m: `${id}-${s}`, px: [S * 2, S * 2] }, V)); g.save(); g.shadowColor = 'rgba(4,8,20,.55)'; g.shadowBlur = 26; g.shadowOffsetY = 16; g.drawImage(p.cv, 0, 0, S, S); g.restore();
    const cut = document.createElement('canvas'); cut.width = cut.height = 400; cut.getContext('2d').drawImage(p.cv, 0, 0, 400, 400);   // and the model by itself, for its panel in the Lab
    return [cv.toDataURL('image/png'), cut.toDataURL('image/png')];
  }, { id, s });
  for (const [u, pre] of [[url, ''], [cut, 's-']]) fs.writeFileSync(path.join(dir, `${pre}${id}-${s}.png`), Buffer.from(u.split(',')[1], 'base64')); n++;
}
await browser.close(); console.log(n, 'pictures in', dir);
