// The Tree Wall (the owner's painting, source_assets/cards/tree_card.webp): six gnarled trees in a row, their boughs arching from trunk to trunk
// with holes to see through, mossy roots, crowns of small bright leaves. Grown here from a few lines (TRUNKS, ARCHES), the same every time, rather
// than loaded: one mesh of about 14 thousand triangles and a small picture of bark woven from the painting's own trunks (tools/tree/bark.py).
//
// It leans back (LEAN), so that from the battle camera, almost straight above, you see it as in the painting: trunks, arches and all.
//
// It grows in the shader. Every point knows the point of its trunk, bough or twig it belongs to (aS) and when in the tree's life that part comes
// (aB.x): the skeleton spreads as wide as the tree is on the board and as tall as it stands, while round it the wood thickens and the leaves open,
// each in its time. Young, it is a row of thin saplings; grown, it is the painting.
//
// t (index.html's treeLook, things3d): x, y, w (how wide it is), grow, tall, up, k, fire, char, dry, wet, sour, flash, shake, t and how (it is going: 0 acid,
// 1 eaten, 2 burnt, 3 withered, 4 broken), push, seed, bites: [x, z, r, how much of it is missing, how wet with acid]. Eaten (missing 1), everything
// over that stretch of it is gone, from the floor to its leaves; as it grows back (less than 1) it comes up out of the floor there again
import { BufferGeometry, BufferAttribute, Mesh, MeshStandardMaterial, MeshDepthMaterial, RGBADepthPacking, DoubleSide, Texture, SRGBColorSpace, RepeatWrapping, LinearMipmapLinearFilter, LinearFilter, Vector4 } from 'three';
import BARK from '../tree/bark.webp';

const BITES = 24;                     // (as many as a wall's: stone.mjs)
export const FULL = 144, TALL = 40;   // how wide and how tall the skeleton below is (board units, along the lean)
const LEAN = 48 * Math.PI / 180, CL = Math.cos(LEAN), SL = Math.sin(LEAN), FOOT = 0.32;   // FOOT: its foot stands this much of its height in front of its line
const rng = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
// a point up in the leaning tree (x across, s up it, d toward you) and on the floor
const up3 = (x, s, d = 0) => [x, s * CL + d * SL, d * CL - s * SL];

// The trunks, as [x, s, d, thickness] from the foot up, and where each one's crown is: [x, s, how wide, how high, boughs]
const TRUNKS = [
  { p: [[-61, 0, 0, 7.2], [-60, 6, 0, 5.6], [-58.5, 13, 0, 5.0], [-57.5, 20, 0, 4.4], [-57, 25, 0, 3.3]], c: [-57, 34, 16, 10, 6], b: 0 },
  { p: [[-40, 0, -4, 4.6], [-40, 5, -4, 3.5], [-37, 12, -4, 3.1], [-32, 19, -4, 2.7], [-30, 25, -4, 1.9]], c: [-31, 32, 13, 9, 5], b: 0.04 },
  { p: [[-18, 0, 1, 7.4], [-17, 5, 1, 5.8], [-12.5, 12, 1, 5.0], [-9.5, 19, 1, 4.4], [-8, 25, 1, 3.5], [-4, 31, 1, 2.6]], c: [-4, 40, 18, 9, 7], b: 0 },
  { p: [[9, 0, -1, 5.0], [10.5, 5, -1, 3.9], [15.5, 11, -1, 3.4], [16.5, 17, -1, 3.0], [13, 22, -1, 2.5], [14, 27, -1, 1.8]], c: [16, 34, 13, 9, 5], b: 0.03 },
  { p: [[33, 0, 0, 5.6], [32, 5, 0, 4.4], [30.5, 11, 0, 3.6], [34, 18, 0, 3.1], [36.5, 24, 0, 2.5], [35, 29, 0, 1.8]], c: [36, 36, 16, 9, 6], b: 0 },
  { p: [[62, 0, 0, 6.6], [59.5, 5, 0, 5.0], [56, 12, 0, 4.1], [54.5, 19, 0, 3.4], [55.5, 24, 0, 2.5]], c: [57, 32, 15, 10, 6], b: 0.02 }
];
// The boughs that reach from one tree to the next, the same way; b: when in its life they set out
const ARCHES = [
  { p: [[-57, 14, 1, 2.6], [-50, 19.5, 2, 2.4], [-40, 20.5, 2, 2.2], [-28, 22, 2, 2.1], [-17, 25, 2, 1.9], [-9, 25, 1, 1.7]], b: 0.3 },
  { p: [[-53, 4, 1, 3.0], [-45, 7, 3, 2.5], [-34, 8.5, 3, 2.3], [-23, 13, 2, 2.2], [-15, 15, 1, 2.0]], b: 0.22 },
  { p: [[-36, 13, -3, 2.2], [-31, 18, -2, 1.9], [-24, 18.5, -1, 1.8], [-16, 14, 0, 1.8]], b: 0.36 },
  { p: [[-13, 8, 2, 3.0], [-4, 10.5, 4, 2.6], [8, 12.5, 4, 2.3], [17, 16, 3, 2.2], [28, 18, 3, 2.1], [35, 23, 2, 1.8], [38, 29, 1, 1.2]], b: 0.26 },
  { p: [[-9, 16, 1, 3.0], [1, 20, 2, 2.6], [9, 25, 2, 2.1], [15, 31, 1, 1.5], [24, 37, 1, 0.8]], b: 0.2 },
  { p: [[3, 21, -2, 1.9], [8, 21.5, -2, 1.8], [12, 16, -2, 1.7], [14, 12, -2, 1.7]], b: 0.5 },
  { p: [[15, 16, 0, 1.9], [19, 22.5, 0, 1.8], [26, 23.5, 0, 1.7], [32, 19, 0, 1.7]], b: 0.42 },
  { p: [[31, 7, 2, 2.9], [35, 13.5, 3, 2.4], [42, 17, 3, 2.2], [50, 18, 2, 2.1], [56, 15, 1, 2.0]], b: 0.24 },
  { p: [[35, 21, -1, 1.8], [42, 23.5, -1, 1.7], [49, 20.5, -1, 1.6], [55, 13, -1, 1.7]], b: 0.48 },
  { p: [[18, 4, -2, 2.0], [24, 8, -2, 1.8], [30, 7, -1, 1.9]], b: 0.4 },
  { p: [[-38, 9, -4, 1.6], [-30, 6, -4, 1.5], [-24, 9, -3, 1.5], [-18, 10, -2, 1.5]], b: 0.55 },
  { p: [[38, 4, -2, 1.6], [45, 9, -2, 1.5], [52, 7, -1, 1.6]], b: 0.6 }
];

let GEO = null;
function grow() {                     // the whole tree as one mesh
  const r = rng(20261218), u = (a, b) => a + (b - a) * r(), P = [], S = [], N = [], T = [], B = [], C = [], I = [];
  // aB: when it comes, leaf (1) or wood (0), a number of its own, how mossy (wood) or how much in the open (leaf)
  const vert = (p, s, n, uv, b, c) => { P.push(...p); S.push(...s); N.push(...n); T.push(...uv); B.push(...b); C.push(...c); return P.length / 3 - 1; };
  const at = (K, t) => {              // a point of a smooth line through K's points ([x, y, z, thickness, born])
    const m = K.length - 1, k = Math.min(m - 1, Math.floor(t * m)), f = t * m - k, a = K[Math.max(0, k - 1)], b = K[k], c = K[k + 1], d = K[Math.min(m, k + 2)], f2 = f * f, f3 = f2 * f;
    return b.map((_, j) => j < 3 ? 0.5 * (2 * b[j] + (c[j] - a[j]) * f + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * f2 + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * f3) : b[j] + (c[j] - b[j]) * f);
  };
  const norm = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  function tube(K, rings, sides, moss = () => 0, ridge = 0, shade = 1) {   // wood along K. ridge: how deeply it is furrowed, as an old trunk is
    const ph = u(0, 6.28), n = 2 + Math.floor(u(0, 2)), rep = Math.max(1, Math.round(6.283 * K[Math.min(1, K.length - 1)][3] / 20)); let vv = u(0, 3), was = null, first = P.length / 3, ref = [0, 0, 1];
    for (let i = 0; i <= rings; i++) {
      const t = i / rings, q = at(K, t), a = at(K, Math.max(0, t - 0.02)), b = at(K, Math.min(1, t + 0.02)), d = norm([b[0] - a[0], b[1] - a[1], b[2] - a[2]]);
      const e1 = norm(cross(d, ref)), e2 = cross(e1, d); ref = e2;
      if (was) vv += Math.hypot(q[0] - was[0], q[1] - was[1], q[2] - was[2]) / 24; was = q;
      for (let j = 0; j <= sides; j++) {
        const an = j / sides * 6.28319, cs = Math.cos(an), sn = Math.sin(an), k = 1 + ridge * (0.6 * Math.sin(an * (n + 1) + ph + t * 3) + 0.4 * Math.sin(an * (n + 4) - ph * 2 + t * 5)) * (1 - 0.5 * t), R = q[3] * k;
        const nn = [e1[0] * cs + e2[0] * sn, e1[1] * cs + e2[1] * sn, e1[2] * cs + e2[2] * sn], p = [q[0] + nn[0] * R, q[1] + nn[1] * R, q[2] + nn[2] * R];
        const sh = shade * (0.6 + 0.2 * Math.min(1, Math.max(0, p[1] / 12)) + 0.2 * Math.max(0, nn[1] * 0.8 + nn[2] * 0.35 - nn[0] * 0.45));   // light from above and the left, dim down by the floor
        vert(p, q.slice(0, 3), nn, [j / sides * rep, vv], [q[4], 0, 0, Math.min(1, Math.max(0, moss(p, nn, t)))], [sh, sh, sh]);
      }
    }
    for (let i = 0; i < rings; i++) for (let j = 0; j < sides; j++) { const a = first + i * (sides + 1) + j, b = a + sides + 1; I.push(a, a + 1, b, a + 1, b + 1, b); }
  }
  const LEAF = [[0.68, 0.77, 0.19], [0.80, 0.86, 0.27], [0.52, 0.63, 0.13], [0.90, 0.92, 0.40], [0.36, 0.47, 0.09], [0.60, 0.70, 0.15]], IVY = [[0.15, 0.27, 0.08], [0.21, 0.35, 0.09], [0.31, 0.43, 0.11]];   // (the painting's own greens)
  function leaf(s, dir, len, out, born, pal, lit) {   // one leaf, folded along its middle: from its stalk at s, along dir
    const d = norm(dir), side = norm(cross(d, norm([out[0] + u(-0.5, 0.5), out[1] + u(-0.3, 0.5), out[2] + u(-0.4, 0.4)]))), nn = norm(cross(side, d)), w = len * u(0.26, 0.36), c0 = pal[Math.floor(r() * pal.length)], k = lit * u(0.86, 1.12), c = c0.map(x => x * k), ph = r();
    const o = norm([nn[0] * 0.55 + out[0] * 0.75, nn[1] * 0.55 + out[1] * 0.75 + 0.25, nn[2] * 0.55 + out[2] * 0.75]), b = [born, 1, ph, lit], m = 0.42, f = 0.28 * w;
    const a = vert(s, s, o, [0, 0], b, c.map(x => x * 0.82)), tip = vert([s[0] + d[0] * len, s[1] + d[1] * len - 0.12 * len, s[2] + d[2] * len], s, o, [0, 0], b, c.map(x => Math.min(1, x * 1.1)));
    const wing = q => vert([s[0] + d[0] * len * m + side[0] * w * q + nn[0] * f, s[1] + d[1] * len * m + side[1] * w * q + nn[1] * f, s[2] + d[2] * len * m + side[2] * w * q + nn[2] * f], s, norm([o[0] + side[0] * q * 0.5, o[1] + side[1] * q * 0.5, o[2] + side[2] * q * 0.5]), [0, 0], b, c);
    const l = wing(1), q = wing(-1); I.push(a, l, tip, a, tip, q);
  }
  function spray(s, dir, n, size, born, mid, pal = LEAF, lit0 = 1) {   // a twig's end: leaves all round it
    for (let i = 0; i < n; i++) {
      const a = u(0, 6.28), e = norm(cross(dir, [0.3, 0.2, 1])), f = cross(dir, e), k = u(0.5, 1.15), w = [0, 1, 2].map(j => dir[j] * u(0.15, 0.9) + (e[j] * Math.cos(a) + f[j] * Math.sin(a)) * k), b = u(0, 0.22) * size;
      const p = [0, 1, 2].map(j => s[j] - dir[j] * i / n * size * 1.1 + w[j] * b), out = norm([0, 1, 2].map(j => (p[j] - mid[j]) / [12, 7, 8][j])), open = Math.min(1, Math.max(0, 0.5 + 0.35 * out[1] + 0.3 * out[2] + 0.12 * (p[1] - mid[1]) / 5));
      leaf(p, w, size * u(0.75, 1.25), out, Math.min(0.97, born + u(0, 0.05)), pal, lit0 * (0.5 + 0.62 * open));
    }
  }
  const K3 = p => p.map(q => [...up3(q[0], q[1], q[2]), q[3]]);
  for (const [i, t] of TRUNKS.entries()) {
    const K = K3(t.p); K[0][1] = -1.2; K.forEach(q => q.push(0));
    const foot = K[0], m0 = r() * 9;
    tube(K, 14, 11, (p, n) => 1.15 - p[1] / 7.5 + 0.25 * Math.sin(p[0] * 0.9 + m0) + 0.35 * n[1] * (p[1] < 12 ? 1 : 0.4), 0.13);
    const R = i % 2 ? 6 : 8;          // its roots, gripping the floor: winding out from its foot, down into it
    for (let j = 0; j < R; j++) {
      const a = (j + u(0.1, 0.9)) / R * 6.283, L = t.p[0][3] * u(0.7, 1.7) * (0.75 + 0.45 * Math.abs(Math.cos(a))), cx = Math.cos(a), sz = Math.sin(a) * 0.7, r0 = t.p[0][3], wind = u(-1, 1) * 0.3, ph = u(0, 6.28), fat = u(0.7, 1.1);
      const k = [0, 0.22, 0.48, 0.75, 1].map((e, n) => { const d = r0 * 0.3 + e * L, w = L * (wind * e * e + 0.11 * Math.sin(e * 6 + ph) * e); return [foot[0] + cx * d - sz * w, [4.4, 2.0, 0.8, 0.2, -0.7][n] * r0 / 7, foot[2] + sz * d + cx * w, r0 * fat * [0.46, 0.34, 0.24, 0.17, 0.08][n], n < 3 ? 0 : 0.1 * n]; });
      tube(k, 6, 5, (p, n) => 0.28 + 0.45 * n[1] + 0.3 * Math.sin(p[0] * 0.9 + p[2] * 0.7), 0.05, 0.95);
    }
    // its crown: boughs from its top, each with twigs, each twig with a spray of leaves. The first come with the sapling, the rest as it grows
    const [cx, cs, cw, ch, nb] = t.c, top = K[K.length - 1], mid = up3(cx, cs - 1, 0);
    for (let j = 0; j < nb; j++) {
      const a = Math.PI * (0.02 + 0.96 * (j + 0.5 + u(-0.25, 0.25)) / nb), ex = cx + Math.cos(a) * cw * u(0.62, 0.85), es = cs + (Math.sin(a) * 1.25 - 0.55) * ch * u(0.7, 0.95), ed = u(-4.5, 5.5), from = at(K, u(0.8, 1)), born = j % 3 === 1 ? 0 : 0.2 + t.b + 0.42 * (j * 0.618 % 1), r0 = Math.min(from[3] * 0.62, 1.9);
      const hx = (from[0] + ex) / 2 + u(-2, 2), end = up3(ex, es, ed), hb = up3(hx, cs - 5 + u(-1.5, 1.5), ed * 0.4), B5 = [[from[0], from[1], from[2], r0, born], [hb[0], hb[1], hb[2], r0 * 0.72, born && born + 0.05], [...end, r0 * 0.3, born && born + 0.1]];
      tube(B5, 6, 5, () => 0.12, 0, 0.95);
      const nt = 6;
      for (let k = 0; k < nt; k++) {
        const f = 0.42 + 0.58 * (k + u(0.2, 0.9)) / nt, q = at(B5, Math.min(1, f)), a2 = u(0, 6.28), L = u(3.5, 7.5), e = up3(q[0] + Math.cos(a2) * L, 0, 0)[0], s2 = Math.sin(a2) * L * 0.75 + 1.5, d2 = u(-3.5, 4), v = up3(0, s2, d2), tip = [e, q[1] + v[1], q[2] + v[2]], bt = born || k % 2 ? Math.min(0.9, 0.2 + q[4] * 0.8 + u(0, 0.25)) : 0;
        tube([[q[0], q[1], q[2], 0.55, bt], [(q[0] + tip[0]) / 2 + u(-0.8, 0.8), (q[1] + tip[1]) / 2 + 0.6, (q[2] + tip[2]) / 2, 0.4, bt], [...tip, 0.16, bt]], 1, 3, () => 0, 0, 0.85);
        spray(tip, norm([tip[0] - q[0], tip[1] - q[1] + 1, tip[2] - q[2]]), 13, u(2.6, 3.7), bt, mid);
        spray([0, 1, 2].map(j => (q[j] + tip[j]) / 2), norm([u(-1, 1), 0.6, u(-0.3, 1)]), 7, u(2.2, 3.1), Math.min(0.9, (bt || 0.12) + 0.1), mid);
      }
    }
  }
  for (const a of ARCHES) {
    const K = K3(a.p), n = K.length - 1; K.forEach((q, j) => q.push(0.16 + 0.8 * a.b + 0.2 * j / n));
    tube(K, 4 * n, 8, (p, nn) => 0.18 + 0.42 * nn[1] + 0.2 * Math.sin(p[0] * 0.8) - p[1] / 60, 0.07);
    for (let j = 0; j < 4; j++) {     // a twig or two on it
      const q = at(K, u(0.15, 0.95)), d = norm([u(-1, 1), u(0.2, 1), u(-0.6, 0.9)]), L = u(2, 4), tip = [q[0] + d[0] * L, q[1] + d[1] * L + q[3] * 0.6, q[2] + d[2] * L], b = Math.min(0.9, q[4] + 0.12 + u(0, 0.15));
      tube([[q[0], q[1], q[2], 0.5, b], [...tip, 0.14, b + 0.04]], 1, 3, () => 0, 0, 0.85);
      spray(tip, d, 6, u(2.4, 3.3), b + 0.04, [q[0], q[1] - 3, q[2] - 2], LEAF, 0.94);
    }
  }
  for (let i = 0; i < 34; i++) {      // leaves behind it all, sparse and in shade: what you see through its holes
    const x = u(-66, 66), q = up3(x, u(7, 27), u(-8, -5)); spray(q, norm([u(-1, 1), u(-0.2, 1), 0.2]), 5, u(2.0, 2.9), u(0.35, 0.85), [q[0], q[1] - 4, q[2] + 5], LEAF, 0.72);
  }
  for (let i = 0; i < 64; i++) {      // ivy and seedlings round their feet, darker, some of it up the trunks
    const t = TRUNKS[Math.floor(r() * 6)], low = r() < 0.75, x = low && r() < 0.3 ? u(-64, 64) : t.p[0][0] + u(-8, 8), q = low ? [x, u(0.8, 3), u(-5, 4.5)] : (() => { const K = K3(t.p), e = at(K.map(k => [...k, 0]), u(0.15, 0.6)), a = u(-1.2, 1.2); return [e[0] + Math.sin(a) * e[3], e[1] + Math.cos(a) * e[3] * SL, e[2] + Math.cos(a) * e[3] * CL]; })();
    spray(q, norm([u(-1, 1), 1, u(-0.2, 1)]), 6, u(1.8, 2.8), u(0.15, 0.75), [q[0], q[1] - 3, q[2] - 2], IVY, 1);
  }
  const g = new BufferGeometry(), f = (a, n) => new BufferAttribute(new Float32Array(a), n);
  g.setAttribute('position', f(P, 3)); g.setAttribute('normal', new BufferAttribute(new Int8Array(N.map(x => Math.round(x * 127))), 3, true)); g.setAttribute('uv', f(T, 2)); g.setAttribute('aS', f(S, 3));
  g.setAttribute('aB', new BufferAttribute(new Uint8Array(B.map(x => Math.round(Math.min(1, Math.max(0, x)) * 255))), 4, true)); g.setAttribute('color', new BufferAttribute(new Uint8Array(C.map(x => Math.round(Math.min(1, Math.max(0, x ** 2.2)) * 255))), 3, true));
  g.setIndex(new BufferAttribute(P.length / 3 > 65535 ? new Uint32Array(I) : new Uint16Array(I), 1));
  return g;
}

const DECL = /* glsl */`
#define LF_BITES ${BITES}
uniform vec4 uA; uniform vec4 uB; uniform vec4 uC; uniform vec4 uD; uniform vec4 uBite[LF_BITES]; uniform float uWet[LF_BITES]; uniform float uBites;
// uA: grown (0-1), how wide against full, how tall against full, up out of the floor (0-1); uB: charred, dry, fed by water, in acid
// uC: burning, flash, its shake, the time; uD: going (0-1), how (-1: it isn't), which way it was pushed, its own number
`;
const VERT = DECL + /* glsl */`
attribute vec3 aS; attribute vec4 aB;
varying vec3 vT; varying vec4 vB; varying float vG;
float lfR(float a) { return fract(sin(a * 91.17) * 43758.5453); }
vec3 lfTree(vec3 pos, out float g) {  // where a point of it is now (board units, its foot's line at z = 0)
  float leaf = aB.y, how = uD.y, go = how < -0.5 ? 0.0 : uD.x;
  g = smoothstep(aB.x, aB.x + 0.2, 0.2 + uA.x * 1.01);         // how far this part has come (what is born at 0 is there in the sapling)
  float thick = leaf > 0.5 ? mix(0.72, 1.0, uA.x) : mix(0.36, 1.0, pow(uA.x, 0.85));
  thick *= g * uA.w;
  if (leaf > 0.5) {
    float r = lfR(aB.z + uD.w);
    thick *= 1.0 - 0.8 * smoothstep(r * 0.8, r * 0.8 + 0.2, uB.y);                                         // drying, they curl up and drop, one after another
    thick *= 1.0 - smoothstep(r * 0.7 + 0.1, r * 0.7 + 0.3, uB.x * 1.1);                                   // and burn
    if (go > 0.0) thick *= 1.0 - smoothstep(r * 0.5, r * 0.5 + 0.2, go * (how > 3.5 ? 3.0 : 1.5));
  }
  vec3 s = aS * vec3(uA.y, uA.z, uA.z) * vec3(mix(0.7, 1.0, uA.w), uA.w, uA.w);
  if (uBites > 0.5) {                  // growing back where it was eaten
    float low = 0.0; for (int i = 0; i < LF_BITES; i++) { if (float(i) >= uBites) break; float w = uBite[i].w; if (w < 0.995) low = max(low, w * (1.0 - smoothstep(0.8, 1.2, abs(s.x - uBite[i].x) / max(0.01, uBite[i].z)))); }
    if (low > 0.0) { s.yz *= pow(1.0 - low, 0.8); thick *= pow(1.0 - low, 0.6); }
  }
  vec3 p = s + (pos - aS) * thick;
  float hi = clamp(s.y / 20.0, 0.0, 1.6), t = uC.w;
  p.x += hi * (0.35 * sin(t * 1.1 + s.x * 0.05 + uD.w) + uC.z * 2.4);                                     // the air in it; a hit shakes it
  if (leaf > 0.5) p += vec3(sin(t * 2.3 + aB.z * 40.0 + s.x * 0.2), 0.6 * sin(t * 2.9 + aB.z * 70.0), cos(t * 2.0 + aB.z * 55.0)) * (0.16 + 0.5 * abs(uC.z)) * thick;
  if (go > 0.0) {
    if (how > 3.5) { float f = smoothstep(0.0, 0.75, go); p.z += uD.z * f * 15.0 * hi; p.y *= 1.0 - 0.88 * f * f; p.x += f * 7.0 * sin(s.x * 0.3) * hi; }   // broken: thrown over the way it was hit
    else if (how > 2.5) { p.y *= 1.0 - 0.7 * go * go; p.y -= 5.0 * go * go; }                              // withered: sinking into the floor
    else if (how > 1.5) { p.y *= 1.0 - 0.55 * go * go; }                                                  // burnt: falling in
    else p.y -= 9.0 * go * go;
  }
  return p;
}
`;
const FRAG = DECL + /* glsl */`
varying vec3 vT; varying vec4 vB; varying float vG;
float lfH3(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.x + p.y) * p.z); }
float lfN3(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(lfH3(i), lfH3(i + vec3(1, 0, 0)), f.x), mix(lfH3(i + vec3(0, 1, 0)), lfH3(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(lfH3(i + vec3(0, 0, 1)), lfH3(i + vec3(1, 0, 1)), f.x), mix(lfH3(i + vec3(0, 1, 1)), lfH3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
vec3 lfCutT() {                       // what is gone here: (gone or not, how near the edge of a bite, how wet with acid)
  vec3 o = vec3(0.0); if (uBites < 0.5 && uD.y < -0.5) return o;
  float rag = lfN3(vT * 0.8) - 0.5;
  for (int i = 0; i < LF_BITES; i++) {
    if (float(i) >= uBites) break;
    float d = length((vT.xz - uBite[i].xy) * vec2(1.0, 0.22)) / max(0.01, uBite[i].z) + rag * 0.45, w = uBite[i].w;
    if (w < 0.995) continue;
    if (d < 0.92) o.x = 1.0;
    o.y = max(o.y, w * (1.0 - smoothstep(0.92, 1.2, d))); o.z = max(o.z, uWet[i] * (1.0 - smoothstep(0.9, 1.35, d)));
  }
  if (uD.y > -0.5) {                  // going: it comes apart in patches, burnt from the crown down, in acid from the foot up
    float h = clamp(vT.y / 28.0, 0.0, 1.0), at = uD.y > 1.5 && uD.y < 2.5 ? 1.0 - h : uD.y < 0.5 ? h : 0.5, n = 0.25 + 0.4 * at + 0.35 * lfN3(vT * 0.35 + 7.0) + 0.15 * rag, e = n - smoothstep(uD.y > 3.5 ? 0.3 : uD.y > 2.5 ? 0.45 : 0.12, 1.0, uD.x) * 1.15;
    if (e < 0.0) o.x = 1.0; o.y = max(o.y, 1.0 - smoothstep(0.0, 0.09, e)); if (uD.y < 1.5) o.z = max(o.z, 1.0 - smoothstep(0.0, 0.16, e));
  }
  return o;
}
`;
function surface() {
  const tex = new Texture(); tex.colorSpace = SRGBColorSpace; tex.wrapS = tex.wrapT = RepeatWrapping; tex.minFilter = LinearMipmapLinearFilter; tex.magFilter = LinearFilter; tex.generateMipmaps = true; tex.anisotropy = 4;
  const im = new Image(); im.onload = () => { tex.image = im; tex.needsUpdate = true; }; im.src = BARK;
  return tex;
}
let TEX = null;
const uniforms = () => ({ uA: { value: new Vector4(1, 1, 1, 1) }, uB: { value: new Vector4() }, uC: { value: new Vector4() }, uD: { value: new Vector4(0, -1, 0, 0) }, uBite: { value: Array.from({ length: BITES }, () => new Vector4()) }, uWet: { value: new Array(BITES).fill(0) }, uBites: { value: 0 } });
const PLACE = `#include <begin_vertex>
float lfG; transformed = lfTree(position, lfG); vT = transformed; vB = aB; vG = lfG;`;
function skin(U) {
  const m = new MeshStandardMaterial({ map: TEX, vertexColors: true, side: DoubleSide, roughness: 0.86, metalness: 0 });
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = VERT + sh.vertexShader.replace('#include <begin_vertex>', PLACE);
    sh.fragmentShader = FRAG + 'vec3 lfC = vec3(0.0); float lfLeaf = 0.0, lfMoss = 0.0, lfDeep = 0.0;\n' + sh.fragmentShader
      .replace('#include <map_fragment>', `lfC = lfCutT(); if (lfC.x > 0.5 || vG < 0.02) discard;
lfLeaf = vB.y;
vec3 lfB = texture2D(map, vMapUv).rgb; lfDeep = clamp(dot(lfB, vec3(0.5, 0.4, 0.3)) * 5.2, 0.0, 1.6);   // the furrows of the bark dark, its ridges light
if (lfLeaf < 0.5) {
  lfB = mix(vec3(dot(lfB, vec3(0.35, 0.45, 0.2))), lfB, 0.72); diffuseColor.rgb *= mix(lfB, lfB * lfB * 2.8, 0.45) * 2.0;
  float n = lfN3(vT * 0.55 + 3.0); lfMoss = smoothstep(0.42, 0.78, vB.w * 0.9 + (n - 0.5) * 0.7 + (0.55 - lfDeep) * 0.22);
  diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(0.13, 0.2, 0.018), vec3(0.36, 0.46, 0.045), clamp(lfDeep * 0.75 + n * 0.3 - 0.15, 0.0, 1.0)), lfMoss * 0.88);
}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
{ float l = dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1));
  diffuseColor.rgb = mix(diffuseColor.rgb, lfLeaf > 0.5 ? vec3(0.36, 0.2, 0.05) * (0.5 + 1.4 * l) : vec3(l) * vec3(0.95, 0.88, 0.8), uB.y * (lfLeaf > 0.5 ? 0.92 : 0.6));      // dry
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.022, 0.018, 0.016) + 0.1 * l, clamp(uB.x * (0.75 + 0.6 * lfN3(vT * 0.4)), 0.0, 0.95));                                          // charred
  diffuseColor.rgb = mix(diffuseColor.rgb, lfLeaf > 0.5 ? diffuseColor.rgb * vec3(0.8, 0.7, 0.3) : vec3(0.72, 0.5, 0.27) * (0.6 + 0.5 * lfDeep), lfC.y * 0.85 * (1.0 - uB.x));   // the fresh wood of a bite
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.2, 0.36, 0.05), lfC.z * 0.55); }`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
roughnessFactor = lfLeaf > 0.5 ? 0.5 : mix(0.95 - 0.12 * lfDeep, 0.35, max(uB.z * 0.6 * (1.0 - lfMoss), lfC.z * 0.7));`)
      .replace('#include <normal_fragment_maps>', `if (lfLeaf < 0.5) {   // the bark in relief, from its own light and dark
  vec3 px = dFdx(-vViewPosition), py = dFdy(-vViewPosition); float hx = dFdx(lfDeep), hy = dFdy(lfDeep); vec3 r1 = cross(py, normal), r2 = cross(normal, px); float dt = dot(px, r1);
  normal = normalize(abs(dt) * normal - 0.9 * sign(dt) * (hx * r1 + hy * r2));
}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
if (lfLeaf > 0.5) totalEmissiveRadiance += diffuseColor.rgb * (0.2 + 0.1 * uB.z) * (1.0 - uB.x);                          // the light through a leaf
{ float hot = uC.x + (uD.y > 1.5 && uD.y < 2.5 ? 1.0 - uD.x : 0.0);
  if (hot > 0.0) {                    // embers in its cracks as it burns, breathing; the ridges between them stay dark
    float n = lfN3(vT * 0.38 - vec3(0.0, uC.w * 0.8, 0.0)), crack = lfLeaf > 0.5 ? 0.5 : 1.0 - smoothstep(0.35, 1.0, lfDeep), g = smoothstep(0.42, 0.85, n) * (0.12 + 0.88 * crack);
    totalEmissiveRadiance += mix(vec3(0.75, 0.09, 0.01), vec3(1.0, 0.5, 0.1), g * g) * g * hot * 1.35;
  }
  if (uD.y > 1.5 && uD.y < 2.5) totalEmissiveRadiance += vec3(1.0, 0.4, 0.06) * lfC.y * 2.2;
  totalEmissiveRadiance += vec3(0.2, 0.78, 0.03) * lfC.z * 0.8 + vec3(0.12, 0.42, 0.02) * uB.w * (1.0 - smoothstep(0.0, 9.0, vT.y));   // acid: at its bites, and climbing its foot
  totalEmissiveRadiance += vec3(0.16, 0.3, 0.03) * uB.z * lfMoss * (0.6 + 0.4 * sin(uC.w * 3.0 - vT.y * 0.6));                  // water going up it
  totalEmissiveRadiance += vec3(0.9, 0.86, 0.75) * uC.y * 0.7; }`);
  };
  m.customProgramCacheKey = () => 'treewall';
  return m;
}
function shadow(U) {
  const d = new MeshDepthMaterial({ depthPacking: RGBADepthPacking }); d.side = DoubleSide;
  d.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = VERT + sh.vertexShader.replace('#include <begin_vertex>', PLACE);
    sh.fragmentShader = FRAG + sh.fragmentShader.replace('void main() {', 'void main() {\nif (vG < 0.02 || lfCutT().x > 0.5) discard;');
  };
  d.customProgramCacheKey = () => 'treewall-depth';
  return d;
}
export const TREE = {
  make() {
    if (!GEO) { GEO = grow(); TEX = surface(); }
    const U = uniforms(), o = new Mesh(GEO, skin(U)); o.customDepthMaterial = shadow(U); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; o.userData = { U };
    return o;
  },
  pose(I, t) {
    const U = I.root.userData.U, k = t.tall / TALL, B = t.bites, n = B ? Math.min(BITES, B.length) : 0;
    I.hold.position.set(t.x, 0, t.y + FOOT * t.tall);
    U.uA.value.set(t.grow, t.w / FULL, k, Math.max(0.001, t.up)); U.uB.value.set(t.char || 0, t.dry || 0, t.wet || 0, t.sour || 0);
    U.uC.value.set(t.fire || 0, t.flash || 0, t.shake || 0, t.clock || 0); U.uD.value.set(t.t || 0, t.how == null ? -1 : t.how, t.push || 0, t.seed || 0);
    for (let i = 0; i < n; i++) { const b = B[i]; U.uBite.value[i].set(b[0], b[1] - FOOT * t.tall, b[2], b[3]); U.uWet.value[i] = b[4] || 0; }
    U.uBites.value = n;
  }
};
// How high it is at a point round its middle (board units), for a crawler climbing it: up its leaning front, a little lumpy, down off its back
export function treeHeight(t, x, z, soft) {
  const k = t.tall / TALL, hw = t.w / 2 + 4, u = (FOOT * t.tall + 5 - z) / (t.tall * (SL + 0.12) + 5); if (Math.abs(x) > hw || u <= 0 || u >= 1.12) return 0;
  const edge = Math.min(1, (hw - Math.abs(x)) / 7), back = u > 0.9 ? Math.max(0, 1 - (u - 0.9) / 0.22) : 1;
  let h = (2.5 + Math.min(u, 0.9) * t.tall * CL * 0.92) * edge * back; if (!soft) h += 0.7 * k * Math.sin(x * 0.7) * Math.sin(z * 0.9);
  const B = t.bites; if (B) for (const b of B) { const d = Math.abs(x - b[0]) / b[2]; if (d < 1.1) h *= 1 - 0.8 * b[3] * (1 - Math.min(1, d / 1.1) ** 3); }
  return Math.max(0, h) * t.up;
}
export const treeInfo = () => GEO ? { tris: GEO.index.count / 3, verts: GEO.attributes.position.count } : null;
