// Pictures of what Dizzy and Beau sell (js/core/racks.js), drawn by the game itself: the robot in the middle of every dance, entrance and
// victory that can be had, and the painting of every Title Card, for tools/shop/goods.py to stretch on a canvas.
//   node tools/shop/goods.mjs [sheet.png]      (headless; PLAYWRIGHT_CORE, CHROME_SHELL as in the tests) -> media/shop/goods/<kind>-<id>.webp, source_assets/shop/goods/card-<id>.png
// A new dance, entrance or victory: run it again (tests/shop-keepers.test.mjs says when one has no picture). AT: the moment of it that says most, where 1.2 s in isn't.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';
const require = createRequire(import.meta.url), root = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..');
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const SRC = process.env.LF_ASSETS || path.join(os.homedir(), 'lab-fighters/source_assets'), OUT = path.join(root, 'media/shop/goods'), ART = path.join(SRC, 'shop/goods');
const AT = { moonwalk: 3.4, fistpump: 2.4, leap: .8, floss: 2.8, shuffle: 3.4, aura: 2, heroland: 2, airspin: 1.6, yuh: 2, kicks: 2.4, gangnam: 2.4, bow: 2.8, shh: 1.6, cold: 3.4, 'victory-ninja': 3.7 };
const H = 264, W = 264;
fs.mkdirSync(OUT, { recursive: true }); fs.mkdirSync(ART, { recursive: true });
const b = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }), p = await b.newPage({ viewport: { width: 1200, height: 1200 } });
await p.goto(pathToFileURL(path.join(root, 'index.html')).href + '?av'); await p.waitForFunction(() => window.LF && window.LF.G && window.LFAvatar && window.LFCards && window.LFCine);
const list = await p.evaluate(() => ['dance', 'entrance', 'victory'].flatMap(k => LFLooks.pool(k).map(id => ({ kind: k, id, move: LFUI.looks.move({ kind: k, id }) }))));
const made = await p.evaluate(async ([list, W, H, AT]) => {
  const A = LFAvatar, big = 3, cv = document.createElement('canvas'), out = []; await A.wear('classic');
  cv.style.cssText = `position:fixed;left:0;top:0;width:${W * big}px;height:${H * big}px`; document.body.appendChild(cv);
  const st = A.stage(cv, { size: [W * big, H * big] }); await st.ready; const c0 = st.cv || cv;
  const shot = (mv, t) => { const v = { views: [{ cam: A.orbit([0, 0, 28.5], 61, -.3, .1, 28), figs: [{ pose: A.pose(mv, t), suit: A.suit('classic'), shadow: false, lit: 1.12, rim: [.62, .22, .78] }] }] }; st.draw(v); let c = c0; for (let k = big; k > 1; k = k > 2 ? 1.5 : 1) { const s = k > 2 ? 1.5 : 1, n = document.createElement('canvas'); n.width = W * s; n.height = H * s; n.getContext('2d').drawImage(c, 0, 0, n.width, n.height); c = n; } return c; };
  shot('dance', 1); await new Promise(r => setTimeout(r, 1200));
  for (const l of list) { const c = shot(l.move, AT[l.kind + '-' + l.id] || AT[l.move] || 1.2); out.push(c.toDataURL('image/webp', .86)); }
  st.destroy(); return out;
}, [list, W, H, AT]);
let kb = 0; list.forEach((l, i) => { const buf = Buffer.from(made[i].split(',')[1], 'base64'); kb += buf.length / 1024; fs.writeFileSync(path.join(OUT, `${l.kind}-${l.id}.webp`), buf); });
const cards = await p.evaluate(async () => { const ids = LFLooks.pool('card'); await LFCards.ready(ids); return ids.map(id => { const s = LFCards.paint(LFCards.get(id), 720, 900, { focus: [.5, .52], ink: false, tile: true }); return [id, s.toDataURL('image/png')]; }); });
for (const [id, u] of cards) fs.writeFileSync(path.join(ART, `card-${id}.png`), Buffer.from(u.split(',')[1], 'base64'));
if (process.argv[2]) {
  const s = await b.newPage({ viewport: { width: 1320, height: 900 } });
  await s.setContent(`<body style="margin:0;background:#1a1030;display:grid;grid-template-columns:repeat(11,120px);font:11px sans-serif;color:#fff">${list.map((l, i) => `<div><img width=112 height=112 src="${made[i]}"><br>${l.kind} ${l.id}</div>`).join('')}</body>`); await s.waitForTimeout(400); await s.screenshot({ path: process.argv[2], fullPage: true });
}
console.log(list.length, 'stills', Math.round(kb), 'KB;', cards.length, 'cards'); await b.close();
