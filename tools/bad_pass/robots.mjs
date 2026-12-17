// The robots in the Bad Pass screen's art: the game's own robot, in poses of its own (js/moves.js), for Blender (tools/bad_pass/screen.py).
//   node tools/bad_pass/robots.mjs <out dir> [name=move@seconds ...]      (other poses, for other screens' art: tools/shop/art.py)      (headless; PLAYWRIGHT_CORE, CHROME_SHELL as in the tests)
// Writes <name>.bin (its points, leans, places on the skin's sheets, then its triangles), robots.json (how many) and the skin's sheets.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';
const require = createRequire(import.meta.url), root = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..'), out = process.argv[2];
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const WHO = process.argv[3] ? Object.fromEntries(process.argv.slice(3).map(a => { const [, n, m, t] = /^(\w+)=([\w-]+)@([\d.]+)$/.exec(a); return [n, [m, +t]]; })) : { chrome: ['crossed', 1.7], splat: ['punkMill', 1.0], rubber: ['leap', 1.0], chromeFlex: ['flex', 0.4], rubberUp: ['cheerup', 1.0], splatPoint: ['point', 1.0] };   // [a move, when in it]
const b = await chromium.launch({ executablePath: EXE, headless: true }), p = await b.newPage();
await p.goto(pathToFileURL(path.join(root, 'index.html')).href + '?av'); await p.waitForFunction(() => window.LF && window.LF.G && window.LFAvatar);
const r = await p.evaluate(async WHO => {
  const me = await LFAvatar.mesh(), n = me.verts, t = me.tris, q = LUMENBOT.meta.q, o = me.off, G = LFRig, B = me.buf, res = { n, t, who: {} };
  const P = new Int16Array(B, o.pos, n * 3), N = new Int16Array(B, o.lean, n * 3), at = new Uint16Array(B, o.at, n * 2), bi = new Uint8Array(B, o.bone, n * 4), bw = new Uint8Array(B, o.w, n * 4), idx = new Uint16Array(B, o.idx, t * 3);
  const b64 = a => { const u = new Uint8Array(a.buffer, a.byteOffset, a.byteLength); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); return btoa(s); };
  for (const [name, [move, when]] of Object.entries(WHO)) {
    const pal = LFAvatar.bones(LFAvatar.pose(move, when)), k = G.NB * 8, m = pal.slice(k, k + 4), c = pal.slice(k + 4, k + 8), s = 1 + m[3], K = [1 / Math.sqrt(s), 1 / Math.sqrt(s), s], out = new Float32Array(n * 8);
    for (let i = 0; i < n; i++) {
      const v = [0, 1, 2].map(j => q.c[j] + P[i * 3 + j] / 32767 * q.h[j]), l = [0, 1, 2].map(j => N[i * 3 + j] / 32767), J = [...bi.subarray(i * 4, i * 4 + 4)], W = [...bw.subarray(i * 4, i * 4 + 4)].map(x => x / 255), is = j => J.reduce((a, b, z) => a + (b === j ? W[z] : 0), 0);
      const f = m[0] * (is(G.IX.spine) * 0.8 + is(G.IX.chest)) + m[1] * is(G.IX.upperL) + m[2] * is(G.IX.upperR); for (let j = 0; j < 3; j++) v[j] += l[j] * f;
      const a = G.skin(pal, v, J, W), e = G.skin(pal, v.map((x, j) => x + l[j] * 0.01), J, W);
      for (let j = 0; j < 3; j++) { out[i * 8 + j] = c[j] + (a[j] - c[j]) * K[j]; out[i * 8 + 3 + j] = (e[j] - a[j]) * 100 / K[j]; }
      out[i * 8 + 6] = at[i * 2] / 65535; out[i * 8 + 7] = at[i * 2 + 1] / 65535;
    }
    res.who[name] = b64(out);
  }
  res.idx = b64(idx); res.sheets = { col: BOTSKIN.col, nrm: BOTSKIN.nrm, orm: BOTSKIN.orm }; return res;
}, WHO);
await b.close();
fs.mkdirSync(out, { recursive: true }); const un = s => Buffer.from(s, 'base64');
for (const [k, v] of Object.entries(r.who)) fs.writeFileSync(path.join(out, k + '.bin'), Buffer.concat([un(v), un(r.idx)]));
for (const [k, v] of Object.entries(r.sheets)) { const [, ext, d] = /^data:image\/(\w+);base64,(.*)$/s.exec(v); fs.writeFileSync(path.join(out, `skin-${k}.${ext}`), un(d)); }
fs.writeFileSync(path.join(out, 'robots.json'), JSON.stringify({ verts: r.n, tris: r.t, who: Object.keys(r.who) }));
console.log(r.n, 'points', r.t, 'triangles', fs.readdirSync(out).join(' '));
