// What the Quantum Graffiti suit's tool (suit.py) works from: the robot at rest as the game draws it (every point, lean, place on the skin's
// sheets, joints and weights, and the sheets).
//   node tools/quantum_graffiti/mesh.mjs <out dir>      (headless; PLAYWRIGHT_CORE, CHROME_SHELL as in the tests)
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';
const require = createRequire(import.meta.url), root = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..'), out = process.argv[2];
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const b = await chromium.launch({ executablePath: EXE, headless: true }), p = await b.newPage();
await p.goto(pathToFileURL(path.join(root, 'index.html')).href + '?av'); await p.waitForFunction(() => window.LF && window.LF.G && window.LFAvatar);
const r = await p.evaluate(async () => {
  const me = await LFAvatar.mesh(), n = me.verts, t = me.tris, q = LUMENBOT.meta.q, o = me.off, G = LFRig, B = me.buf;
  const b64 = a => { const u = new Uint8Array(a.buffer, a.byteOffset, a.byteLength); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); return btoa(s); };
  return { meta: { verts: n, tris: t, q, joints: G.IX, at: G.AT, head: G.HEAD, hand: BOTSKIN.meta.hand, off: o },
    pos: b64(new Int16Array(B, o.pos, n * 3)), lean: b64(new Int16Array(B, o.lean, n * 3)), at: b64(new Uint16Array(B, o.at, n * 2)), tan: b64(new Int8Array(B, o.tan, n * 3)), bone: b64(new Uint8Array(B, o.bone, n * 4)), w: b64(new Uint8Array(B, o.w, n * 4)), idx: b64(new Uint16Array(B, o.idx, t * 3)), sheets: { col: BOTSKIN.col, nrm: BOTSKIN.nrm, orm: BOTSKIN.orm } };
});
await b.close(); fs.mkdirSync(out, { recursive: true });
for (const k of ['pos', 'lean', 'at', 'tan', 'bone', 'w', 'idx']) fs.writeFileSync(path.join(out, k + '.bin'), Buffer.from(r[k], 'base64'));
for (const [k, v] of Object.entries(r.sheets)) { const [, ext, d] = /^data:image\/(\w+);base64,(.*)$/s.exec(v); fs.writeFileSync(path.join(out, `${k}.${ext}`), Buffer.from(d, 'base64')); }
fs.writeFileSync(path.join(out, 'mesh.json'), JSON.stringify(r.meta)); console.log(r.meta.verts, 'points', r.meta.tris, 'triangles');
