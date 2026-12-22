// Every construct card wears the owner's hex frame (tools/cards/make.py makes them), but the three the owner kept in their
// original paintings (cards.json's _keep): each card picture in index.html's ART is 440 x 508, clear outside the frame, solid
// inside it, and its frame ring matches tools/cards/frame.webp.
// Chrome's headless shell decodes the pictures; no windows.
// Usage: node tests/card-frame.test.mjs [path/to/index.html]   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests)
import { createRequire } from 'module'; import path from 'path'; import os from 'os'; import fs from 'fs'; import { fileURLToPath } from 'url';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const html = fs.readFileSync(process.argv[2] || path.join(ROOT, 'index.html'), 'utf8');
const frame = 'data:image/webp;base64,' + fs.readFileSync(path.join(ROOT, 'tools/cards/frame.webp')).toString('base64');
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };

const art = html.match(/const ART = \{([^}]*)\}/);
check('index.html has the card faces (ART)', !!art);
const cards = [...art[1].matchAll(/(\w+): ([A-Z]+PIC)/g)].map(m => ({ k: m[1], name: m[2], url: (html.match(new RegExp(`const ${m[2]} = '(data:image/[a-z]+;base64,[A-Za-z0-9+/=]+)'`)) || [])[1] }));
const json = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools/cards/cards.json'), 'utf8'));
const keep = json._keep || [];
check('every card face is listed in tools/cards/cards.json, so it can be made again (or kept as painted)', cards.every(c => keep.includes(c.k) || (json[c.k] && json[c.k].const === c.name)), cards.filter(c => !json[c.k] && !keep.includes(c.k)).map(c => c.k));
check('the kept ones are the three the owner chose: star, wall, hand', ['spear', 'wall', 'hand'].every(k => keep.includes(k)) && keep.length === 3, keep);
const framed = cards.filter(c => !keep.includes(c.k));
check('every card face has a picture', cards.length >= 9 && cards.every(c => c.url), cards.filter(c => !c.url).map(c => c.name));

const browser = await chromium.launch({ executablePath: EXE, headless: true });
const page = await browser.newPage();
const res = await page.evaluate(async ({ cards, frame }) => {
  const load = src => new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(im); im.onerror = no; im.src = src; });
  const W = 440, H = 508, cv = Object.assign(document.createElement('canvas'), { width: W, height: H }), g = cv.getContext('2d', { willReadFrequently: true });
  const px = im => { g.clearRect(0, 0, W, H); g.drawImage(im, 0, 0, W, H); return g.getImageData(0, 0, W, H).data; };
  // the frame (the owner's, evened out by tools/cards/even_frame.py), already the card box's shape
  const fr = await load(frame);
  g.clearRect(0, 0, W, H); g.drawImage(fr, 0, 0, W, H);
  const F = g.getImageData(0, 0, W, H).data;
  // the solid metal of the ring: fully opaque in the frame, and its neighbours too (so no art shows through or bleeds in)
  const ring = [];
  for (let y = 2; y < H - 2; y++) for (let x = 2; x < W - 2; x++) {
    let ok = true;
    for (let dy = -2; dy <= 2 && ok; dy++) for (let dx = -2; dx <= 2 && ok; dx++) if (F[((y + dy) * W + x + dx) * 4 + 3] < 252) ok = false;
    if (ok && Math.abs(x - W / 2) > 150) ring.push((y * W + x) * 4);       // the sides, away from the window's middle
  }
  const out = [];
  for (const c of cards) {
    const im = await load(c.url), d = px(im);
    let diff = 0;
    for (const i of ring) diff += Math.abs(d[i] - F[i]) + Math.abs(d[i + 1] - F[i + 1]) + Math.abs(d[i + 2] - F[i + 2]);
    const a = (x, y) => d[(Math.round(y) * W + Math.round(x)) * 4 + 3];
    out.push({ k: c.k, w: im.naturalWidth, h: im.naturalHeight, ring: ring.length, diff: +(diff / ring.length / 3).toFixed(2),
      corners: [a(2, 2), a(W - 3, 2), a(2, H - 3), a(W - 3, H - 3)], middle: [a(W / 2, H / 2), a(W / 2, 60), a(60, H / 2), a(W / 2, H - 60)] });
  }
  return out;
}, { cards: framed, frame });
// every card, the three kept paintings too, ends at the frame's rounded corners: nothing pointed past them (the owner, 2026-12-21; tools/cards/round_kept.py)
const tips = await page.evaluate(async ({ cards, frame }) => {
  const load = src => new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(im); im.onerror = no; im.src = src; });
  const W = 440, H = 508, cv = Object.assign(document.createElement('canvas'), { width: W, height: H }), g = cv.getContext('2d', { willReadFrequently: true });
  const px = im => { g.clearRect(0, 0, W, H); g.drawImage(im, 0, 0, W, H); return g.getImageData(0, 0, W, H).data; };
  const F = px(await load(frame)), corners = [[W / 2, 0], [W, H / 4], [W, H * 3 / 4], [W / 2, H], [0, H * 3 / 4], [0, H / 4]], out = [];
  const near = []; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (F[(y * W + x) * 4 + 3] === 0 && corners.some(([cx, cy]) => Math.hypot(x + 0.5 - cx, y + 0.5 - cy) < 14)) near.push((y * W + x) * 4);
  for (const c of cards) { const d = px(await load(c.url)); out.push({ k: c.k, near: near.length, seen: near.filter(i => d[i + 3] > 24).length }); }
  return out;
}, { cards, frame });
await browser.close();
for (const r of tips) check(`${r.k}: no point past the frame's rounded corners`, r.near > 100 && r.seen === 0, r);

for (const r of res) {
  check(`${r.k}: 440 x 508, the card box`, r.w === 440 && r.h === 508, [r.w, r.h]);
  check(`${r.k}: clear outside the frame`, r.corners.every(v => v === 0), r.corners);
  check(`${r.k}: solid inside it`, r.middle.every(v => v === 255), r.middle);
  check(`${r.k}: wears the owner's frame (its ring matches frame.webp)`, r.ring > 2000 && r.diff < 8, { pixels: r.ring, meanDiff: r.diff });
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
