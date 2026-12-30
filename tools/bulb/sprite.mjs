// node tools/bulb/sprite.mjs [index.html] [preview.png]
// The Thorn Bulb's picture (BULBSPR in index.html): the owner's model nearly full grown and in flight, its leaves streaming behind it, drawn by the game's own 3D renderer
// (tools/arena3d/bulb.mjs) on nothing, so the card's page shows the very bulb you get in a match.
// Runs headless (chrome-headless-shell, GPU on). Needs js/arena3d.js built first.
import { createRequire } from 'module'; import { pathToFileURL } from 'url'; import path from 'path'; import os from 'os'; import fs from 'fs';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.resolve(process.argv[2] || 'index.html'), PREV = process.argv[3], W = 440, H = 440;

const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const page = await (await browser.newContext({ viewport: { width: 440, height: 876 } })).newPage();
const errors = []; page.on('pageerror', e => errors.push(e.message));
await page.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
await page.addInitScript(() => localStorage.setItem('labfighters', JSON.stringify({ muted: true, sv: 2, ob: { v: 7, step: 'done', got: true }, pro: { tutorial: true, tutorialPaid: true } })));
await page.goto(pathToFileURL(FILE).href + '?a3');
await page.waitForFunction(() => window.LF && window.LF.G);
await page.evaluate(() => { LF.showScr('arena'); LF.reset(3, true); LF.manual(true); LF.bot(false); });
await page.waitForFunction(() => LF.arena3d().on || LF.arena3d().err, null, { timeout: 60000 });
await page.waitForFunction(() => LFArena3D.has('bulb') && LFArena3D.info().warmed, null, { timeout: 60000 });
const out = await page.evaluate(({ W, H }) => {
  const S = 1536, r = LFArena3D.portrait({ m: 'bulb', pose: { x: 0, y: 0, z: 0, s: 17, pose: { dir: 0.35, grow: 0.8, spin: 0.6, lean: 0.75, go: 1, up: 1, surge: 0, t: 0.4, seed: 0.4 } }, el: 12, az: 0, px: [S, S], span: 124, at: [0, 0, 0] });
  const d = r.cv.getContext('2d').getImageData(0, 0, S, S).data, b = [S, S, 0, 0];
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (d[(y * S + x) * 4 + 3] > 8) { b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], y); b[2] = Math.max(b[2], x); b[3] = Math.max(b[3], y); }
  const bw = b[2] - b[0] + 1, bh = b[3] - b[1] + 1, k = Math.min(W * 0.98 / bw, H * 0.98 / bh);
  let c = document.createElement('canvas'); c.width = bw; c.height = bh; c.getContext('2d').drawImage(r.cv, b[0], b[1], bw, bh, 0, 0, bw, bh);
  while (c.width / 2 >= bw * k) { const e = document.createElement('canvas'); e.width = Math.round(c.width / 2); e.height = Math.round(c.height / 2); const g = e.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(c, 0, 0, e.width, e.height); c = e; }
  const o = document.createElement('canvas'); o.width = W; o.height = H; const g = o.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(c, (W - bw * k) / 2, H - bh * k - 0.01 * H, bw * k, bh * k);
  // (a portrait is lit brighter than the arena: back down to how it looks in a match)
  const D = g.getImageData(0, 0, W, H), q = D.data; for (let i = 0; i < q.length; i += 4) { const l = (0.3 * q[i] + 0.59 * q[i + 1] + 0.11 * q[i + 2]) / 255; for (let j = 0; j < 3; j++) { const v = q[i + j] / 255; q[i + j] = 255 * Math.pow(v + (l - v) * 0.3, 1.25) * 0.98; } } g.putImageData(D, 0, 0);
  return { box: [bw, bh], wh: [o.width, o.height], webp: o.toDataURL('image/webp', 0.86), png: o.toDataURL('image/png') };
}, { W, H });
await browser.close();
if (errors.length) throw new Error('page errors: ' + errors.join(' | '));
let html = fs.readFileSync(FILE, 'utf8');
if (!/^const BULBSPRWH = \[[^\]]*\], BULBSPR = '[^']*';/m.test(html)) throw new Error('no BULBSPR in ' + FILE);
html = html.replace(/^const BULBSPRWH = \[[^\]]*\], BULBSPR = '[^']*';/m, () => `const BULBSPRWH = [${out.wh}], BULBSPR = '${out.webp}';`);
fs.writeFileSync(FILE, html);
if (PREV) fs.writeFileSync(PREV, Buffer.from(out.png.split(',')[1], 'base64'));
console.log('drawn at', out.box.join('x'), 'embedded', Math.round(out.webp.length / 1024) + ' KB');
