// Robots for the brand pictures, drawn by the game itself (js/avatar.js's painter, as tools/shop/bots.mjs), in any move and
// suit, on a transparent background. Each job: { name, move, t (seconds into the move), skin, turn (degrees; + faces right),
// w, h, and the camera: far, high (model units: a robot is 50 tall), x0, x1, z0, z1 (what the picture takes in), ss, light,
// drop: lowers it this far (model units: some moves leave it off the floor), up: -1 for its mirror image in the floor (z = 0; give it
// the robot's frame with z0 and h stretched down, and its rows line up with the robot's) }.
//   node tools/brand/robots.mjs <out dir> <jobs.json>      (headless; PLAYWRIGHT_CORE, CHROME_SHELL as in the tests)
import { createRequire } from 'module'; import { fileURLToPath, pathToFileURL } from 'url'; import path from 'path'; import os from 'os'; import fs from 'fs';
const require = createRequire(import.meta.url), root = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..');
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const out = process.argv[2], jobs = JSON.parse(fs.readFileSync(process.argv[3], 'utf8'));
const b = await chromium.launch({ executablePath: EXE, headless: true }), p = await b.newPage();
await p.goto(pathToFileURL(path.join(root, 'index.html')).href + '?av'); await p.waitForFunction(() => window.LF && window.LF.G && window.LFAvatar && LFAvatar.ok, null, { timeout: 120000 });
fs.mkdirSync(out, { recursive: true });
for (const job of jobs) {
  const png = await p.evaluate(async J => {
    const rad = Math.PI / 180, A = LFAvatar, SS = J.ss || 2;
    // a level camera (its picture moved up or down rather than the camera leant), so what stands up stays upright
    const cam = ({ far, high, x0, x1, z0, z1 }) => {
      const n = far * 0.5, f = far * 2, k = n / far, l = x0 * k, r = x1 * k, bo = (z0 - high) * k, t = (z1 - high) * k;
      return { pr: [2 * n / (r - l), 0, 0, 0, 0, 2 * n / (t - bo), 0, 0, (r + l) / (r - l), (t + bo) / (t - bo), -(f + n) / (f - n), -1, 0, 0, -2 * f * n / (f - n), 0], vw: A.look([0, -far, high], [0, 0, high]) };
    };
    const turn = (deg, drop = 0) => { const c = Math.cos(deg * rad), s = Math.sin(deg * rad); return [c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, -drop, 1]; };
    const LIGHT = J.light || { key: [0.62, 0.10, 0.78], keyDir: [0.93, 0.05, -0.36], rim: [0.40, 0.16, 0.66] };   // the game's own
    const C = cam(J), cv = document.createElement('canvas'); cv.width = J.w * SS; cv.height = J.h * SS;
    const gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: true, depth: true, preserveDrawingBuffer: true }), bot = await A.painter(gl, 2048);
    const suit = A.suit(J.skin || 'classic'); if (bot.dressed) await bot.dressed(suit);
    const bones = A.bones(A.pose(J.move, J.t));
    gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.disable(gl.BLEND);
    bot.begin(C.pr, C.vw); bot.figure({ bones, glow: J.glow ?? 0.1, suit, at: turn(J.turn || 0, J.drop || 0), up: J.up || 1, wear: 2.1, ...LIGHT }); bot.end();
    let from = cv; for (let q = SS / 2; q >= 1; q /= 2) { const d = document.createElement('canvas'); d.width = J.w * q; d.height = J.h * q; const x = d.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(from, 0, 0, d.width, d.height); from = d; }
    bot.free();
    return from.toDataURL('image/png').split(',')[1];
  }, job);
  fs.writeFileSync(path.join(out, job.name + '.png'), Buffer.from(png, 'base64'));
}
await b.close(); console.log(jobs.length, 'robots in', out);
