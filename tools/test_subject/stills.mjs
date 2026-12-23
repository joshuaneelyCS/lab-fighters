// The Test Subject suit's two still pictures, drawn by the game's own robot (js/avatar.js) as tools/shop/bots.mjs draws the others:
//   node tools/test_subject/stills.mjs      (headless; PLAYWRIGHT_CORE, CHROME_SHELL as in the tests) -> media/social/bot-subject.webp (its head) and stand-subject.webp (whole, on the
// Shop's floor: laid over the black robot's picture, whose shape, shadow and reflection are its own)
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';
const require = createRequire(import.meta.url), root = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..'), media = path.join(root, 'media/social');
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const b = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] }), p = await b.newPage();
await p.goto(pathToFileURL(path.join(root, 'index.html')).href + '?av'); await p.waitForFunction(() => window.LF && window.LF.G && window.LFAvatar && LFAvatar.ok);
const read = f => 'data:image/webp;base64,' + fs.readFileSync(path.join(media, f)).toString('base64');
const got = await p.evaluate(async ([black, head]) => {
  const A = LFAvatar, SS = 4, rad = Math.PI / 180, load = async u => { const im = new Image(); im.src = u; await im.decode(); return im; }, under = await load(black), like = await load(head);
  const cam = ({ far, high, x0, x1, z0, z1 }) => { const n = far * 0.5, f = far * 2, k = n / far, l = x0 * k, r = x1 * k, bo = (z0 - high) * k, t = (z1 - high) * k; return { pr: [2 * n / (r - l), 0, 0, 0, 0, 2 * n / (t - bo), 0, 0, (r + l) / (r - l), (t + bo) / (t - bo), -(f + n) / (f - n), -1, 0, 0, -2 * f * n / (f - n), 0], vw: A.look([0, -far, high], [0, 0, high]) }; };
  const turn = (deg, up = 0) => { const c = Math.cos(deg * rad), s = Math.sin(deg * rad); return [c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, up, 1]; }, LIGHT = { key: [0.62, 0.10, 0.78], keyDir: [0.93, 0.05, -0.36], rim: [0.40, 0.16, 0.66] };      // (as in tools/shop/bots.mjs)
  const PICS = { stand: { w: 360, h: 540, cam: cam({ far: 120, high: 22, x0: -21, x1: 21, z0: -8.82, z1: 54.18 }), at: turn(18) }, bot: { w: 432, h: 432, cam: cam({ far: 180, high: 44, x0: -16.7, x1: 16.7, z0: 23.3, z1: 56.7 }), at: turn(20, 1.2) } }, out = { sizes: [under.width, under.height, like.width, like.height] };
  for (const [name, P] of Object.entries(PICS)) {      // (its head is cut out as close as the others')
    const cv = document.createElement('canvas'); cv.width = P.w * SS; cv.height = P.h * SS; const gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: true, depth: true, preserveDrawingBuffer: true }), bot = await A.painter(gl, 1024); await bot.dressed(A.suit('subject'));
    gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.disable(gl.BLEND); bot.begin(P.cam.pr, P.cam.vw); bot.figure({ bones: A.bones(A.pose('idle', 1)), glow: 0.1, suit: A.suit('subject'), at: P.at, wear: 1.2, ...LIGHT }); bot.end();
    const [w, h] = name === 'stand' ? [under.width, under.height] : [like.width, like.height]; let from = cv; while (from.width / 2 >= w) { const d = document.createElement('canvas'); d.width = from.width / 2; d.height = from.height / 2; const x = d.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(from, 0, 0, d.width, d.height); from = d; }
    const o = document.createElement('canvas'); o.width = w; o.height = h; const x = o.getContext('2d'); x.imageSmoothingQuality = 'high'; if (name === 'stand') x.drawImage(under, 0, 0); if (name === 'stand') x.drawImage(from, 0, 0, w, h); else x.drawImage(from, from.width * 0.0718, from.height * 0.1815, from.width * 0.8162, from.height * 0.8162, 0, 0, w, h); out[name] = o.toDataURL('image/webp', .9); bot.free();
  }
  return out;
}, [read('stand-black.webp'), read('bot-black.webp')]);
console.log(got.sizes); for (const k of ['stand', 'bot']) fs.writeFileSync(path.join(media, `${k}-subject.webp`), Buffer.from(got[k].split(',')[1], 'base64'));
await b.close();
