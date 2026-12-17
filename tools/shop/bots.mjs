// Every colour of robot for the pictures of players (js/ui/social.js, profile.js, account.js): drawn by the game itself (js/avatar.js), so
// that a robot is the same here as on Home. Blender's likeness of it (tools/bad_pass/screen.py, suit) made a mirror of every metal suit
// and knew nothing of the shimmer (the owner, 2026-12-17: "super glossy for no reason").
//   node tools/shop/bots.mjs <renders dir> [red,blue ...]      (headless; PLAYWRIGHT_CORE, CHROME_SHELL as in the tests)
// It writes stand-<id>-o.png, in place of the robot tools/shop/social.py took there (same pose, same camera: the floor's shade and reflection
// of it are still Blender's, so run that first for a new colour, with ONLY=<id>), and bot-<id>.png, its head and shoulders (graffiti's is tools/quantum_graffiti/stills.mjs's).
// A suit Blender has no likeness of (graffiti) borrows the floor's part from the nearest colour: copy stand-black-g.png and -d.png as its own. Then
//   tools/shop/floor_pack.py <renders dir> <source_assets/shop/floor> media stand-<id> ...   and   tools/shop/pack.py <renders dir> media bots
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';
const require = createRequire(import.meta.url), root = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..'), out = process.argv[2], only = process.argv[3] ? process.argv[3].split(',') : null;
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const b = await chromium.launch({ executablePath: EXE, headless: true }), p = await b.newPage();
await p.goto(pathToFileURL(path.join(root, 'index.html')).href + '?av'); await p.waitForFunction(() => window.LF && window.LF.G && window.LFAvatar && LFAvatar.ok);
const shots = await p.evaluate(async only => {
  const SS = 4, rad = Math.PI / 180, A = LFAvatar;
  // the camera is level (Blender's, with its picture moved up or down rather than the camera leant), so what stands up stays upright. All in
  // model units (a robot is 50 tall): eye far off and high; the picture takes in x0..x1 and z0..z1 where the robot stands
  const cam = ({ far, high, x0, x1, z0, z1 }) => {
    const n = far * 0.5, f = far * 2, k = n / far, l = x0 * k, r = x1 * k, bo = (z0 - high) * k, t = (z1 - high) * k;
    return { pr: [2 * n / (r - l), 0, 0, 0, 0, 2 * n / (t - bo), 0, 0, (r + l) / (r - l), (t + bo) / (t - bo), -(f + n) / (f - n), -1, 0, 0, -2 * f * n / (f - n), 0], vw: A.look([0, -far, high], [0, 0, high]) };
  };
  const turn = (deg, up = 0) => { const c = Math.cos(deg * rad), s = Math.sin(deg * rad); return [c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, up, 1]; };
  // the light on it is the game's own, and a little of the dark violet floor's: magenta from behind on the right, violet round its edge
  const LIGHT = { key: [0.62, 0.10, 0.78], keyDir: [0.93, 0.05, -0.36], rim: [0.40, 0.16, 0.66] };
  const PICS = { stand: { w: 360, h: 540, cam: cam({ far: 120, high: 22, x0: -21, x1: 21, z0: -8.82, z1: 54.18 }), at: turn(18) }, bot: { w: 432, h: 432, cam: cam({ far: 180, high: 44, x0: -16.7, x1: 16.7, z0: 23.3, z1: 56.7 }), at: turn(20, 1.2) } };
  const res = {}, pose = A.pose('idle', 1), bones = A.bones(pose);
  for (const [name, P] of Object.entries(PICS)) {
    const cv = document.createElement('canvas'); cv.width = P.w * SS; cv.height = P.h * SS;
    const gl = cv.getContext('webgl2', { alpha: true, premultipliedAlpha: true, antialias: true, depth: true, preserveDrawingBuffer: true }), bot = await A.painter(gl, 1024);
    for (const s of LF_CONFIG.skins) {
      if (only && !only.includes(s.id) || name === 'bot' && s.finish === 'graffiti') continue;
      gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.disable(gl.BLEND);
      if (bot.dressed) await bot.dressed(A.suit(s.id));
      bot.begin(P.cam.pr, P.cam.vw); bot.figure({ bones, glow: 0.1, suit: A.suit(s.id), at: P.at, wear: 2.1, ...LIGHT }); bot.end();   // (wear: how far a suit that moves has got)
      let from = cv; for (let q = SS / 2; q >= 1; q /= 2) { const d = document.createElement('canvas'); d.width = P.w * q; d.height = P.h * q; const x = d.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(from, 0, 0, d.width, d.height); from = d; }
      res[name === 'stand' ? `stand-${s.id}-o` : `bot-${s.id}`] = from.toDataURL('image/png').split(',')[1];
    }
    bot.free();
  }
  return res;
}, only);
await b.close();
fs.mkdirSync(out, { recursive: true });
for (const [k, v] of Object.entries(shots)) fs.writeFileSync(path.join(out, k + '.png'), Buffer.from(v, 'base64'));
console.log(Object.keys(shots).length, 'pictures in', out);
