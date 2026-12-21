// A robot in a moment of a victory film, drawn by the game itself on nothing (like tools/shop/bots.mjs): the News picture of a new film.
//   node tools/cine/still.mjs <film> out.webp [degrees round from the film's camera] [film second] [camera lift, radians]      (headless)
//   (media/news/ninja.webp: ninja media/news/ninja.webp 0 1.1)
import { createRequire } from 'module'; import path from 'path'; import os from 'os'; import fs from 'fs'; import { fileURLToPath, pathToFileURL } from 'url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..'), [film, out, az = '0', t = '', el0 = '0'] = process.argv.slice(2);
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const b = await chromium.launch({ executablePath: EXE, headless: true }), p = await b.newPage(); p.on('pageerror', e => console.log(e.message));
await p.goto(pathToFileURL(path.join(root, 'index.html')).href + '?av'); await p.waitForFunction(() => window.LF && window.LF.G && window.LFAvatar && LFAvatar.ok && window.LFCine);
const png = await p.evaluate(async ([film, az, t, el, kind]) => {
  const SS = 4, W = 312, H = 400, A = LFAvatar, d = LFCine.get(film), F = LFCine.build(d).T.time.find(k => k[1] === 0)[0];
  const s = LFCine.sample(film, +t || F + 0.001), P = LFRig.parts(LFRig.solve(s.pose)), pts = Object.values(P).filter(Array.isArray);
  const mid = [0, 1, 2].map(i => (Math.min(...pts.map(q => q[i])) + Math.max(...pts.map(q => q[i]))) / 2), cam = s.cam;
  const v = cam.eye.map((q, i) => q - cam.at[i]), D = Math.hypot(...v), a0 = Math.atan2(v[0], -v[1]) + az * Math.PI / 180, far = 150, h = 90;
  const eye = [mid[0] + far * Math.sin(a0) * Math.cos(el), mid[1] - far * Math.cos(a0) * Math.cos(el), mid[2] + far * Math.sin(el)];
  const n = far * .4, f = far * 2, tt = (h / 2) / far * n, r = tt * W / H, pr = [n / r, 0, 0, 0, 0, n / tt, 0, 0, 0, 0, -(f + n) / (f - n), -1, 0, 0, -2 * f * n / (f - n), 0];
  const cv = document.createElement('canvas'); cv.width = W * SS; cv.height = H * SS;
  const gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: true, depth: true, preserveDrawingBuffer: true }), bot = await A.painter(gl, 1024);
  gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.disable(gl.BLEND);
  bot.begin(pr, A.look(eye, mid)); bot.figure({ bones: A.bones(s.pose), glow: .1, suit: A.suit('classic'), key: [.62, .7, .78], keyDir: [.93, .05, -.36], rim: [.45, .75, .12] }); bot.end();
  const w0 = cv.width, h0 = cv.height, px = new Uint8Array(w0 * h0 * 4); gl.readPixels(0, 0, w0, h0, gl.RGBA, gl.UNSIGNED_BYTE, px);
  let x0 = w0, x1 = 0, y0 = h0, y1 = 0; for (let y = 0; y < h0; y += 2) for (let x = 0; x < w0; x += 2) if (px[(y * w0 + x) * 4 + 3] > 20) { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  const k = Math.max((x1 - x0) / w0, (y1 - y0) / h0) * 1.03, cw = w0 * k, ch = h0 * k, fit = document.createElement('canvas'); fit.width = w0; fit.height = h0; { const x = fit.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(cv, (x0 + x1) / 2 - cw / 2, h0 - (y0 + y1) / 2 - ch / 2, cw, ch, 0, 0, w0, h0); }
  let from = fit; for (let q = SS / 2; q >= 1; q /= 2) { const c = document.createElement('canvas'); c.width = W * q; c.height = H * q; const x = c.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(from, 0, 0, c.width, c.height); from = c; }
  return from.toDataURL(kind, .9).split(',')[1];
}, [film, +az, t, +el0, /webp$/.test(out) ? 'image/webp' : 'image/png']);
fs.writeFileSync(out, Buffer.from(png, 'base64')); await b.close();
