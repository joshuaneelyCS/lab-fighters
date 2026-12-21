// The Shop's three keepers (js/ui/shop.js: Beau, Dizzy and Brick with his two sons): the game's own robot, moving in loops made for them
// here, for Blender (tools/shop/keepers.py dresses them, stands them behind their shelves and takes every frame).
//   node tools/shop/keepers.mjs <out dir>            every frame of every loop, for Blender     (headless; PLAYWRIGHT_CORE, CHROME_SHELL as in the tests)
//   node tools/shop/keepers.mjs <out dir> --film     a strip of each loop, drawn by the game, to look at: <out dir>/film-<who>.png
// Writes <who>.bin (its places on the skin's sheets and its triangles, then every frame's points and leans), and keepers.json: how many of
// each, how long the loop is, and where the joints things are worn on are in every frame (4x4, from the pose at rest).
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path'; import os from 'os'; import fs from 'fs';
const require = createRequire(import.meta.url), root = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..'), out = process.argv[2], film = process.argv.includes('--film');
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');

// ---------- how they move ---------- each comes back to where it began. u: 0 to 1, once round
const MOVES = () => {
  const A = LFAnim, P = A.pose, plus = A.plus, mix = A.mix, S = Math.sin, C = Math.cos, TAU = Math.PI * 2, cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), ss = (a, b, v) => { const k = cl((v - a) / (b - a)); return k * k * (3 - 2 * k); };
  const hit = u => Math.exp(-(u - Math.floor(u)) * 5);
  // the designer: weight on one hip, a hand on it, the other at his chin; he looks you over, tips his head, and thinks about it
  const beau = P({ hips: { shift: 0.9, bend: 0, lean: 4 }, torso: { bend: -4, lean: -6, turn: -10, puff: 0.35 }, head: { nod: 4, tilt: 5, turn: 10 }, left: 'hip', right: { on: 'chin', at: [2.6, 10.6, 28.0], hand: 'point' }, feet: { at: [1.4, 0], turn: 10 } });
  // the DJ: head up, one hand holding his headphones on, the other arm in the air, and all of him going down on every beat
  const dizzy = P({ hips: { bend: 3 }, torso: { bend: -5, puff: 0.3 }, head: { nod: -15, tilt: -4 }, left: { on: 'cheek', at: [14.6, 1.6, 31.4] }, right: { at: [15.4, 2.8, 33.6], elbow: [1, -0.2, -0.4], palm: 'fwd', hand: 'point' }, feet: { at: [2.2, 0], turn: 14 } });
  // the builder: the hammer goes up, stops there, and comes down on the counter, twice round
  const up = P({ hips: { bend: 0, lean: -2 }, torso: { bend: -5, turn: 10, lean: -4, puff: 0.4 }, head: { nod: 6, tilt: -4, turn: 6 }, left: { at: [16.0, 4.0, 29.4], elbow: [1, -0.4, -0.6], palm: 'in', hand: 'tight' }, right: 'hip', feet: { at: [2, 0], turn: 12 } });
  const down = P({ hips: { bend: 5, lean: 3 }, torso: { bend: 9, turn: -8, lean: 5 }, head: { nod: 9, tilt: 4, turn: 12 }, left: { at: [10.6, 9.4, 20.4], elbow: [1, 0, 0.3], palm: 'in', hand: 'tight' }, right: 'hip', feet: { at: [2, 0], turn: 12 } });
  const son = (k, o) => P({ hips: { drop: 0.6 * k }, torso: { bend: 4 - 6 * k }, head: { nod: 8 - 14 * k, turn: o }, both: { at: [10.6, 7.4, 20.6 + 1.6 * k], elbow: [1, 0, -0.4], palm: 'down', hand: 'cup' } });
  return {
    beau: { len: 3.6, n: 72, pose: u => plus(beau, { nt: 0.20 * S(TAU * u) + 0.05 * S(TAU * 2 * u), ns: 0.10 * S(TAU * u + 0.9), nb: 0.09 * S(TAU * 2 * u + 2.2), sx: 0.55 * S(TAU * u + 0.4), cs: 0.03 * S(TAU * u + 0.4), ct: 0.07 * S(TAU * u - 0.3), puff: 0.22 * S(TAU * 2 * u), ru: 0.5 * S(TAU * 2 * u + 1), rf: 0.3 * S(TAU * u) }) },
    dizzy: { len: 1.875, n: 56, pose: u => { const b = u * 4, d = 0.5 + 0.5 * C(b * TAU), w = S(b * Math.PI / 2); return plus(dizzy, { drop: 0.3 + 1.7 * d, nb: 0.40 * d - 0.05, ns: 0.07 * w, nt: 0.10 * S(b * Math.PI / 2 + 0.6), cb: 0.09 * d, cs: 0.06 * w, ct: 0.09 * w, sx: 1.0 * w, hs: 0.05 * w, ru: 2.6 * hit(b), rf: 0.9 * d, ro: 0.5 * w, lu: -0.4 * d }); } },
    brick: { len: 2.4, n: 72, pose: u => { const v = (u * 2) % 1, k = v < 0.42 ? 0 : v < 0.52 ? ((v - 0.42) / 0.10) ** 2 : v < 0.66 ? 1 - 0.10 * S((v - 0.52) / 0.14 * Math.PI) : 1 - ss(0.66, 0.94, v), wind = S(cl((v - 0.12) / 0.30) * Math.PI) * 0.12; return plus(mix(up, down, k), { lu: 2.0 * wind * 8 * 0.5, lf: -1.6 * wind * 4, cb: -0.05 * wind * 6, nt: 0.05 * S(TAU * u), puff: 0.1 * S(TAU * u) }); } },
    son1: { len: 2.4, n: 72, pose: u => { const v = ((u * 2) % 1 + 1 - 0.52) % 1; return son(v < 0.3 ? S(v / 0.3 * Math.PI) : 0.12 * S(TAU * u), -14); } },
    son2: { len: 2.4, n: 72, pose: u => { const v = ((u * 2) % 1 + 1 - 0.56) % 1; return son(v < 0.3 ? 0.8 * S(v / 0.3 * Math.PI) : 0.12 * S(TAU * u + 2), 12); } },
    WORN: ['head', 'chest', 'handL', 'handR']
  };
};

const b = await chromium.launch({ executablePath: EXE, headless: true }), p = await b.newPage(); p.on('pageerror', e => console.log('page error:', e.message));
await p.goto(pathToFileURL(path.join(root, 'index.html')).href + '?av'); await p.waitForFunction(() => window.LF && window.LF.G && window.LFAvatar && LFAvatar.ok);
fs.mkdirSync(out, { recursive: true });
if (film) {
  const suits = { beau: 'classic', dizzy: 'quantum', brick: 'yellow', son1: 'yellow', son2: 'yellow' };
  await p.setViewportSize({ width: 1760, height: 260 });
  for (const who of Object.keys(suits)) {
    const issues = await p.evaluate(async ([src, who, suit]) => {
      const M = eval('(' + src + ')')()[who], A = LFAvatar; document.body.innerHTML = ''; document.body.style.background = '#39404a'; const c = document.createElement('canvas'); c.style.cssText = 'position:fixed;inset:0;width:1760px;height:260px'; document.body.appendChild(c);
      const st = A.stage(c, { size: [1760, 260] }); await st.ready; if (st.cv !== c) { st.cv.style.cssText = c.style.cssText; c.replaceWith(st.cv); } const n = 8, bad = {};
      for (let i = 0; i < 24; i++) for (const q of LFRig.check(M.pose(i / 24)) || []) if (q.by > 1) bad[q.kind + ' ' + (q.what || q.part || q.joint || '')] = Math.max(bad[q.kind + ' ' + (q.what || q.part || q.joint || '')] || 0, +q.by.toFixed(1));
      st.draw({ views: Array.from({ length: n }, (_, i) => ({ rect: [i / n, 0, 1 / n, 1], cam: A.orbit([0, 0, 28], 62, 0, 0.2, 28), figs: [{ pose: M.pose(i / n), suit: A.suit(suit) }] })) });
      return bad;
    }, [MOVES.toString(), who, suits[who]]);
    await p.waitForTimeout(150); await p.screenshot({ path: path.join(out, `film-${who}.png`) }); console.log(who, JSON.stringify(issues));
  }
  await b.close(); process.exit(0);
}
const info = await p.evaluate(async src => {
  const me = await LFAvatar.mesh(), n = me.verts, t = me.tris, B = me.buf, o = me.off, G = LFRig, q = LUMENBOT.meta.q, M = eval('(' + src + ')')(); window.KP = { M, n };
  const P = new Int16Array(B, o.pos, n * 3), N = new Int16Array(B, o.lean, n * 3), bi = new Uint8Array(B, o.bone, n * 4), bw = new Uint8Array(B, o.w, n * 4), at = new Uint16Array(B, o.at, n * 2), idx = new Uint16Array(B, o.idx, t * 3);
  const b64 = a => { const u = new Uint8Array(a.buffer, a.byteOffset, a.byteLength); let s = ''; for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); return btoa(s); };
  const uv = Float32Array.from(at, v => v / 65535), rest = []; for (let i = 0; i < n; i++) rest.push([[0, 1, 2].map(j => q.c[j] + P[i * 3 + j] / 32767 * q.h[j]), [0, 1, 2].map(j => N[i * 3 + j] / 32767), [...bi.subarray(i * 4, i * 4 + 4)], [...bw.subarray(i * 4, i * 4 + 4)].map(x => x / 255)]);
  KP.frame = (who, f) => {
    const m = M[who], pal = LFAvatar.bones(m.pose(f / m.n)), k = G.NB * 8, mo = pal.slice(k, k + 4), is = (J, W, j) => J.reduce((a, b, z) => a + (b === j ? W[z] : 0), 0), out = new Float32Array(n * 6);
    for (let i = 0; i < n; i++) {
      const [v0, l, J, W] = rest[i], g = mo[0] * (is(J, W, G.IX.spine) * 0.8 + is(J, W, G.IX.chest)) + mo[1] * is(J, W, G.IX.upperL) + mo[2] * is(J, W, G.IX.upperR), v = v0.map((x, j) => x + l[j] * g), a = G.skin(pal, v, J, W), e = G.skin(pal, v.map((x, j) => x + l[j] * 0.01), J, W);
      for (let j = 0; j < 3; j++) { out[i * 6 + j] = a[j]; out[i * 6 + 3 + j] = (e[j] - a[j]) * 100; }
    }
    return { pts: b64(out), at: Object.fromEntries(M.WORN.map(w => [w, G.matrixOf(pal, G.IX[w])])) };
  };
  return { n, t, uv: b64(uv), idx: b64(idx), who: Object.fromEntries(Object.entries(M).filter(([k]) => k !== 'WORN').map(([k, m]) => [k, { n: m.n, len: m.len }])), head: G.HEAD, grip: { L: G.AT.L.grip, R: G.AT.R.grip }, arm: { L: { f: G.ARM.L.f, p: G.ARM.L.p, d: G.ARM.L.d }, R: { f: G.ARM.R.f, p: G.ARM.R.p, d: G.ARM.R.d } }, sheets: { col: BOTSKIN.col, nrm: BOTSKIN.nrm, orm: BOTSKIN.orm } };
}, MOVES.toString());
const un = s => Buffer.from(s, 'base64'), J = { verts: info.n, tris: info.t, head: info.head, grip: info.grip, arm: info.arm, who: {} };
for (const [who, m] of Object.entries(info.who)) {
  const parts = [un(info.uv), un(info.idx)], at = [];
  for (let f = 0; f < m.n; f++) { const r = await p.evaluate(([w, f]) => KP.frame(w, f), [who, f]); parts.push(un(r.pts)); at.push(r.at); }
  fs.writeFileSync(path.join(out, who + '.bin'), Buffer.concat(parts)); J.who[who] = { ...m, at }; console.log(who, m.n, 'frames');
}
for (const [k, v] of Object.entries(info.sheets)) { const [, ext, d] = /^data:image\/(\w+);base64,(.*)$/s.exec(v); fs.writeFileSync(path.join(out, `skin-${k}.${ext}`), un(d)); }
fs.writeFileSync(path.join(out, 'keepers.json'), JSON.stringify(J)); await b.close();
