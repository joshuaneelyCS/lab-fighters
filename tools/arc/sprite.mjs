// node tools/arc/sprite.mjs [index.html] [preview.png]
// The Lightning Arc's picture (ARCSPR in index.html). It has no model: it is all light. So this asks the game for the very light a thrown one is made of (LF.arcFx: arc3d, three bounces in), and draws it with the
// arena's own shaders (tools/arena3d/fx.mjs) on nothing, from the side, so its bounces show as they do in the owner's picture.
// Runs headless (chrome-headless-shell, GPU on). three and esbuild as in tools/arena3d/build.mjs.
import { createRequire } from 'module'; import { pathToFileURL } from 'url'; import path from 'path'; import os from 'os'; import fs from 'fs';
const NM = process.env.LF_NODE_MODULES || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules'), require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(NM, 'playwright-core')), esbuild = require(path.join(NM, 'esbuild'));
const EXE = path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.resolve(process.argv[2] || 'index.html'), PREV = process.argv[3], ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..'), W = 560;

const lib = (await esbuild.build({ stdin: { contents: `import { WebGLRenderer, Scene, PerspectiveCamera, Vector3 } from 'three'; import { makeFx } from './tools/arena3d/fx.mjs';
  window.arcDraw = (fx, S, T) => { const cv = document.createElement('canvas'), R = new WebGLRenderer({ canvas: cv, alpha: true, premultipliedAlpha: true, preserveDrawingBuffer: true, antialias: true }); R.setSize(S, S / 2, false); R.setClearColor(0, 1); /* on black: how bright a pixel is, is how solid it is */
    const scene = new Scene(), eye = new PerspectiveCamera(22, 2, 1, 4000), el = 0.2, D = 640; eye.position.set(T.x, T.y + D * Math.sin(el), D * Math.cos(el)); eye.lookAt(T.x, T.y, 0); eye.updateMatrixWorld(true); eye.updateProjectionMatrix();
    const F = makeFx(R, scene, eye, { value: new Vector3(0, 1, 0) }, { value: 0.4 }); F.draw(fx, { x: 0, y: 0, w: 1, h: 1 }); R.render(scene, eye); return cv; };`, resolveDir: ROOT, loader: 'js' },
  bundle: true, format: 'iife', write: false, nodePaths: [NM], loader: { '.webp': 'dataurl' }, logLevel: 'warning' })).outputFiles[0].text;

const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const page = await (await browser.newContext({ viewport: { width: 440, height: 876 } })).newPage();
const errors = []; page.on('pageerror', e => errors.push(e.message));
await page.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
await page.addInitScript(() => localStorage.setItem('labfighters', JSON.stringify({ muted: true, sv: 2, ob: { v: 7, step: 'done', got: true }, pro: { tutorial: true, tutorialPaid: true } })));
await page.goto(pathToFileURL(FILE).href);
await page.waitForFunction(() => window.LF && window.LF.G);
await page.evaluate(lib);
const out = await page.evaluate(({ W }) => {
  LF.reset(3, true); LF.manual(true); let k = 0; Math.random = () => (k = (k * 16807 + 12345) % 2147483647) / 2147483647;   // (the same crackle every time)
  const K = LF.CARDS.arc, end = K.hop * 2.36, atr = []; K.tail = 2.6; K.thick = 1.5;   // (nearly three whole bounces, all of them shown, and a little bolder than in the arena: it is seen small)
  for (let s = 0; s <= end; s += 4) atr.push(s, 0, s);
  const fx = LF.arcFx({ id: 5, own: 'p', el: 'arc', born: LF.G.t - 9, x: end, y: 0, ux: 1, uy: 0, bow: -1, trav: end, atr }, 0.4), S = 2240, cv = arcDraw(fx, S, { x: end / 2, y: 14 });
  const c = document.createElement('canvas'); c.width = S; c.height = S / 2; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(cv, 0, 0);
  const I = g.getImageData(0, 0, S, S / 2), d = I.data; for (let i = 0; i < d.length; i += 4) { const m = Math.max(d[i], d[i + 1], d[i + 2]); d[i + 3] = m; if (m) for (let j = 0; j < 3; j++) d[i + j] = Math.round(d[i + j] * 255 / m); } g.putImageData(I, 0, 0);
  const b = [S, S, 0, 0]; for (let y = 0; y < S / 2; y++) for (let x = 0; x < S; x++) if (d[(y * S + x) * 4 + 3] > 14) { b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], y); b[2] = Math.max(b[2], x); b[3] = Math.max(b[3], y); }
  const bw = b[2] - b[0] + 1, bh = b[3] - b[1] + 1, H = Math.round(W * bh / bw), o = document.createElement('canvas'); o.width = W; o.height = H; const q = o.getContext('2d'); q.imageSmoothingQuality = 'high'; q.drawImage(c, b[0], b[1], bw, bh, 0, 0, W, H);
  return { H, box: [bw, bh], webp: o.toDataURL('image/webp', 0.88), png: o.toDataURL('image/png') };
}, { W });
await browser.close();
if (errors.length) throw new Error('page errors: ' + errors.join(' | '));
let html = fs.readFileSync(FILE, 'utf8'); const RE = /^const ARCSPRWH = \[[\d, ]+\], ARCSPR = '[^']*';/m;
if (!RE.test(html)) throw new Error('no ARCSPR in ' + FILE);
fs.writeFileSync(FILE, html.replace(RE, () => `const ARCSPRWH = [${W}, ${out.H}], ARCSPR = '${out.webp}';`));
if (PREV) fs.writeFileSync(PREV, Buffer.from(out.png.split(',')[1], 'base64'));
console.log('drawn at', out.box.join('x'), 'embedded', W + 'x' + out.H, Math.round(out.webp.length / 1024) + ' KB');
