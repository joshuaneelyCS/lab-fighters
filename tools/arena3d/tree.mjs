// The Tree Wall: the owner's Meshy trees (source_assets/tree_wall/braided_forest.blend, 2026-12-19), six ages of one braided row of trees, from sprouts to
// old trunks grown into each other. tools/tree/stages.py and pack.py make them light (js/arena-models.js, tree); here they get what the model didn't have:
//   a back     it came as fronts, sliced off flat behind. Each is mirrored round its flat side, shallower and a little uneven, so every trunk is a round one
//   leaves     cut down, its crowns are soft lumps: small bright leaves grow out of them all over, front, top and back, as in the owner's painting
//   a life     the next age grows up out of the one before: a wave of new wood from the roots to the crown, from the middle of every branch outward (aS),
//              while the old thins away inside it. Between two ages it keeps getting wider, taller and thicker
//
// It leans back (LEAN), so that from the battle camera, almost straight above, you see it as in the painting: trunks, arches and all.
//
// t (index.html's treeLook, things3d): x, y, w (how wide it is), grow, tall, up, k, fire, char, dry, wet, sour, flash, shake, t and how (it is going: 0 acid,
// 1 eaten, 2 burnt, 3 withered, 4 broken), push, seed, bites: [x, z, r, how much of it is missing, how wet with acid]. Eaten (missing 1), everything
// over that stretch of it is gone, from the floor to its leaves; as it grows back (less than 1) it comes up out of the floor there again
import { BufferGeometry, BufferAttribute, Mesh, Group, MeshStandardMaterial, MeshDepthMaterial, RGBADepthPacking, DoubleSide, Texture, SRGBColorSpace, NoColorSpace, LinearMipmapLinearFilter, LinearFilter, Vector2, Vector4 } from 'three';

const BITES = 24;                     // (as many as a wall's: stone.mjs)
const LEAN = 48 * Math.PI / 180, CL = Math.cos(LEAN), SL = Math.sin(LEAN), FOOT = 0.3;   // FOOT: its foot stands this much of its height in front of its line
const AT = [0, 0.1, 0.28, 0.47, 0.67, 0.875], TURN = 0.075;   // when each age sets in (of its growing up), and how long it takes to come
const BACK = 0.72, DEEP = 0.74;       // how deep its back is against its front (tools/tree/stages.py has the same), and all of it against how wide it is
const LEAVES = [0, 130, 270, 420, 600, 800], LONG = [0, 2.5, 2.9, 3.3, 3.6, 3.9];   // how many leaves each age has, and how long they are (board units)
const WIDE = [56, 66, 82, 100, 119, 140], TALL = [17, 22, 30, 38, 44, 49];           // about how big each is when it comes (so that its leaves sit right)
const rng = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const norm = v => { const l = Math.hypot(...v) || 1; return v.map(x => x / l); }, cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const lean = v => [v[0], v[1] * CL + v[2] * SL, v[2] * CL - v[1] * SL];   // (x across, s up the tree, d toward you) as it stands on the floor, leaning

let AGES = null, MAP = null, RELIEF = null, warmed = false;
const picture = (src, colour) => new Promise((ok, no) => {
  const t = new Texture(), im = new Image(); t.colorSpace = colour ? SRGBColorSpace : NoColorSpace; t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.flipY = true;
  im.onload = () => { t.image = im; t.needsUpdate = true; ok(t); }; im.onerror = () => no(new Error('the tree\'s picture')); im.src = src;
});
export async function loadTree(m) {   // the packed ages (tools/tree/pack.py), once, as the arena starts
  const s = atob(m.bin), u8 = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) u8[i] = s.charCodeAt(i);
  [MAP, RELIEF] = await Promise.all([picture(m.colour, true), picture(m.relief, false)]);
  let o = 0; AGES = m.ages.map((A, a) => {
    const take = (T, n) => { const r = new T(u8.buffer, o, n); o += r.byteLength; return r; }, n = A.n;
    const P = take(Int16Array, n * 3), M = take(Int16Array, n * 3), uv = take(Uint16Array, n * 2), N = take(Int8Array, n * 3), leaf = take(Uint8Array, n); o += o % 2; const F = take(Uint16Array, A.m * 3); o += (4 - o % 4) % 4;
    return grow(a, A, P, M, uv, N, leaf, F);
  });
}

const LEAF = [[0.70, 0.79, 0.19], [0.82, 0.88, 0.27], [0.54, 0.65, 0.13], [0.92, 0.94, 0.40], [0.40, 0.52, 0.10], [0.62, 0.72, 0.15]];   // (the painting's own greens)
function grow(a, A, P0, M0, uv0, N0, leaf0, F0) {   // one age: its front, its back, its leaves, as one mesh
  const r = rng(20261219 + a * 97), u = (x, y) => x + (y - x) * r(), n = A.n, m = A.m, nl = LEAVES[a], V = 2 * n + 4 * nl, K = 1 / 32767;
  const P = new Float32Array(V * 3), S = new Float32Array(V * 3), N = new Int8Array(V * 3), T = new Uint16Array(V * 2), B = new Uint8Array(V * 4), C = new Uint8Array(V * 3).fill(255), I = new Uint16Array((2 * m + 2 * nl) * 3);
  const sx = WIDE[a], sy = TALL[a] / A.high, sd = WIDE[a] * DEEP;
  for (let i = 0; i < n; i++) {
    const x = P0[i * 3] * K, s = P0[i * 3 + 1] * K, d = P0[i * 3 + 2] * K, b = -BACK * (0.8 + 0.22 * Math.sin(x * 31 + s * 17 + a) + 0.18 * Math.sin(s * 43 - x * 23 + 2 * a)), j = n + i, nx = N0[i * 3] / 127, ns = N0[i * 3 + 1] / 127, nd = N0[i * 3 + 2] / 127;
    P.set([x, s, d], i * 3); P.set([x, s, d * b], j * 3); S.set([M0[i * 3] * K, M0[i * 3 + 1] * K, M0[i * 3 + 2] * K], i * 3); S.set([M0[i * 3] * K, M0[i * 3 + 1] * K, M0[i * 3 + 2] * K * b], j * 3);
    const q = norm([nx, ns, nd / b]); N.set([N0[i * 3], N0[i * 3 + 1], N0[i * 3 + 2]], i * 3); N.set(q.map(v => Math.round(v * 127)), j * 3);
    for (const k of [i, j]) { T[k * 2] = uv0[i * 2]; T[k * 2 + 1] = uv0[i * 2 + 1]; B.set([0, 128, 255, leaf0[i]], k * 4); }
  }
  for (let i = 0; i < m; i++) { const f = i * 3, g = (m + i) * 3; I[f] = F0[f]; I[f + 1] = F0[f + 1]; I[f + 2] = F0[f + 2]; I[g] = F0[f] + n; I[g + 1] = F0[f + 2] + n; I[g + 2] = F0[f + 1] + n; }
  if (nl) {                            // the leaves: out of the lumps of its crowns, more of them where you see them
    const at = k => [P[k * 3] * sx, P[k * 3 + 1] * sy, P[k * 3 + 2] * sd], W = []; let sum = 0;
    for (let i = 0; i < 2 * m; i++) {
      const [a0, b0, c0] = [I[i * 3], I[i * 3 + 1], I[i * 3 + 2]], l = (B[a0 * 4 + 3] + B[b0 * 4 + 3] + B[c0 * 4 + 3]) / 765, pa = at(a0), pb = at(b0), pc = at(c0), q = cross([pb[0] - pa[0], pb[1] - pa[1], pb[2] - pa[2]], [pc[0] - pa[0], pc[1] - pa[1], pc[2] - pa[2]]), ar = Math.hypot(...q) / 2, nn = norm(q);
      sum += ar > 0 ? ar * (0.25 + 0.75 * Math.max(0, 0.45 + 0.5 * nn[1] + 0.55 * nn[2])) * (l > 0.4 ? 1 : a > 2 ? 0.07 : 0.02) : 0; W.push(sum);   // (and a sprig here and there on its wood, as in the painting)
    }
    for (let k = 0; k < nl; k++) {
      const z = (k + r()) / nl * sum; let lo = 0, hi = W.length - 1; while (lo < hi) { const c = (lo + hi) >> 1; if (W[c] < z) lo = c + 1; else hi = c; }
      let g = Math.sqrt(r()), h = r(); const w = [1 - g, g * (1 - h), g * h], t = [I[lo * 3], I[lo * 3 + 1], I[lo * 3 + 2]], mix = (Q, c) => [0, 1, 2].map(j => (w[0] * Q[t[0] * 3 + j] + w[1] * Q[t[1] * 3 + j] + w[2] * Q[t[2] * 3 + j]) * c);
      const p = mix(P, 1), nu = mix(N, 1 / 127), nb = norm([nu[0] / sx, nu[1] / sy, nu[2] / sd]), out = norm([nb[0], nb[1] + 0.12, nb[2]]);
      const d = norm([out[0] * 0.55 + u(-0.95, 0.95), out[1] * 0.4 + u(-0.55, 0.85), out[2] * 0.6 + u(-0.5, 0.75)]), side = norm(cross(d, norm([out[0] + u(-0.5, 0.5), out[1] + u(-0.3, 0.5), out[2] + u(-0.4, 0.4)]))), fn = norm(cross(side, d));
      const len = LONG[a] * u(0.72, 1.28), wd = len * u(0.27, 0.37), fold = 0.28 * wd, open = Math.min(1, Math.max(0, 0.42 + 0.42 * nb[1] + 0.34 * nb[2])), lit = 0.5 + 0.62 * open, c0 = LEAF[Math.floor(r() * LEAF.length)], q = lit * u(0.86, 1.12), ph = Math.floor(r() * 256), s0 = [0, 1, 2].map(j => out[j] * -0.5);
      const o = lean(norm([fn[0] * 0.5 + out[0] * 0.8, fn[1] * 0.5 + out[1] * 0.8 + 0.2, fn[2] * 0.5 + out[2] * 0.8])), v0 = 2 * n + 4 * k;
      const put = (v, pos, nrm, cq) => { P.set(lean(pos), v * 3); S.set(p, v * 3); N.set(norm(nrm).map(x => Math.round(x * 127)), v * 3); B.set([255, ph, Math.round(255 * Math.min(1, lit)), 255], v * 4); C.set(c0.map(x => Math.round(Math.min(1, x * q * cq) ** 2.2 * 255)), v * 3); };
      const wing = e => [0, 1, 2].map(j => s0[j] + d[j] * len * 0.42 + side[j] * wd * e + fn[j] * fold), ls = lean(side);
      put(v0, s0, o, 0.8); put(v0 + 1, wing(1), o.map((x, j) => x + ls[j] * 0.5), 1); put(v0 + 2, [0, 1, 2].map(j => s0[j] + d[j] * len), o, 1.1); put(v0 + 3, wing(-1), o.map((x, j) => x - ls[j] * 0.5), 1);
      I.set([v0, v0 + 1, v0 + 2, v0, v0 + 2, v0 + 3], (2 * m + 2 * k) * 3);
    }
  }
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(P, 3)); g.setAttribute('normal', new BufferAttribute(N, 3, true)); g.setAttribute('uv', new BufferAttribute(T, 2, true)); g.setAttribute('aS', new BufferAttribute(S, 3)); g.setAttribute('aB', new BufferAttribute(B, 4, true)); g.setAttribute('color', new BufferAttribute(C, 3, true));
  g.setIndex(new BufferAttribute(I, 1));
  // how far its front stands out, on a grid over it (for what climbs it): the arches' holes filled in, and a softer one
  const X = 40, Y = 18, H = new Float32Array(X * Y); for (let i = 0; i < n; i++) { const c = Math.min(X - 1, Math.max(0, Math.round((P[i * 3] + 0.5) * (X - 1)))), e = Math.min(Y - 1, Math.round(P[i * 3 + 1] / A.high * (Y - 1))), k = e * X + c; H[k] = Math.max(H[k], P[i * 3 + 2]); }
  const pass = (Q, f) => Q.map((_, k) => { const c = k % X, e = (k - c) / X; let v = f > 0 ? 0 : Q[k], w = 0; for (let y = -1; y <= 1; y++) for (let x = -1; x <= 1; x++) { const q = Q[Math.min(Y - 1, Math.max(0, e + y)) * X + Math.min(X - 1, Math.max(0, c + x))]; if (f > 0) { v += q; w++; } else v = Math.max(v, q * (x || y ? 0.86 : 1)); } return f > 0 ? v / w : v; });
  const firm = pass(pass(H, 0), 1), soft = pass(pass(pass(firm, 0), 1), 1);
  return { g, high: A.high, X, Y, firm, soft };
}
const ageOf = k => { let a = 0; while (a < 5 && k >= AT[a + 1]) a++; return a; };

const DECL = /* glsl */`
#define LF_BITES ${BITES}
uniform vec4 uA; uniform vec4 uB; uniform vec4 uC; uniform vec4 uD; uniform vec4 uE; uniform vec2 uF; uniform vec4 uBite[LF_BITES]; uniform float uWet[LF_BITES]; uniform float uBites;
// uA: grown (0-1), how wide, how tall, up out of the floor (0-1); uB: charred, dry, fed by water, in acid
// uC: burning, flash, its shake, the time; uD: going (0-1), how (-1: it isn't), which way it was pushed, its own number
// uE: this age coming (0-1), or going as the next one comes (1), its own measure up and deep; uF: how thick its wood is, its leaves
// aB: what it is (0 the tree itself, 1 a leaf), a number of its own, how much in the open, how much of it is crown
`;
const VERT = DECL + /* glsl */`
attribute vec3 aS; attribute vec4 aB;
varying vec3 vT; varying vec4 vB; varying float vG; varying float vH; varying float vUp;
float lfR(float a) { return fract(sin(a * 91.17) * 43758.5453); }
vec3 lfLean(vec3 p) { return vec3(p.x, p.y * ${CL.toFixed(5)} + p.z * ${SL.toFixed(5)}, p.z * ${CL.toFixed(5)} - p.y * ${SL.toFixed(5)}); }
vec3 lfSize() { return vec3(uA.y * mix(0.7, 1.0, uA.w), uE.z * uA.w, uE.w * uA.w); }
vec3 lfTree(vec3 pos, out float g) {  // where a point of it is now (board units, its foot's line at z = 0)
  bool leaf = aB.x > 0.5; float crown = aB.w, how = uD.y, go = how < -0.5 ? 0.0 : uD.x; vec3 K = lfSize();
  float h = clamp(aS.y * uE.z / max(1.0, uA.z), 0.0, 1.0), at = h * 0.5 + (leaf ? 0.04 + 0.1 * aB.y : 0.0); vH = h;
  g = uE.y < 0.5 ? smoothstep(at, at + 0.36, uE.x) : 1.0 - smoothstep(h * 0.5 + 0.14, h * 0.5 + 0.4, uE.x);   // the wave of growth, from its roots up: this age coming, or the one before thinning away inside it
  float thick = leaf ? uF.y * g : mix(uF.x, uF.y, crown) * (uE.y < 0.5 ? mix(0.25, 1.0, g) : g);
  thick *= uA.w;
  if (leaf) {
    float r = lfR(aB.y + uD.w);
    thick *= 1.0 - 0.8 * smoothstep(r * 0.8, r * 0.8 + 0.2, uB.y);                                         // drying, they curl up and drop, one after another
    thick *= 1.0 - smoothstep(r * 0.7 + 0.1, r * 0.7 + 0.3, uB.x * 1.1);                                   // and burn
    if (go > 0.0) thick *= 1.0 - smoothstep(r * 0.5, r * 0.5 + 0.2, go * (how > 3.5 ? 3.0 : 1.5));
  }
  vec3 s = lfLean(aS * K), off = leaf ? pos : lfLean((pos - aS) * K);
  if (uBites > 0.5) {                  // growing back where it was eaten
    float low = 0.0; for (int i = 0; i < LF_BITES; i++) { if (float(i) >= uBites) break; float w = uBite[i].w; if (w < 0.995) low = max(low, w * (1.0 - smoothstep(0.8, 1.2, abs(s.x - uBite[i].x) / max(0.01, uBite[i].z)))); }
    if (low > 0.0) { s.yz *= pow(1.0 - low, 0.7); thick *= pow(1.0 - low, leaf || crown > 0.5 ? 1.5 : 0.6); }   // (its wood first, then its crowns fill out again)
  }
  vec3 p = s + off * thick;
  float hi = clamp(s.y / 20.0, 0.0, 1.6), t = uC.w;
  p.x += hi * (0.35 * sin(t * 1.1 + s.x * 0.05 + uD.w) + uC.z * 2.4);                                     // the air in it; a hit shakes it
  if (leaf) p += vec3(sin(t * 2.3 + aB.y * 40.0 + s.x * 0.2), 0.6 * sin(t * 2.9 + aB.y * 70.0), cos(t * 2.0 + aB.y * 55.0)) * (0.16 + 0.5 * abs(uC.z)) * thick;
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
varying vec3 vT; varying vec4 vB; varying float vG; varying float vH;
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
const uniforms = () => ({ uA: { value: new Vector4(1, 1, 1, 1) }, uB: { value: new Vector4() }, uC: { value: new Vector4() }, uD: { value: new Vector4(0, -1, 0, 0) }, uBite: { value: Array.from({ length: BITES }, () => new Vector4()) }, uWet: { value: new Array(BITES).fill(0) }, uBites: { value: 0 } });
const own = U => ({ ...U, uE: { value: new Vector4(1, 0, 1, 1) }, uF: { value: new Vector2(1, 1) } });   // (an age's own, the rest shared by the two that are there as one turns into the next)
const PLACE = `#include <begin_vertex>
float lfG; transformed = lfTree(position, lfG); vT = transformed; vB = aB; vG = lfG;`;
const GONE = `lfC = lfCutT(); if (lfC.x > 0.5 || vG < 0.02) discard;
if (vB.x < 0.5 && vB.w > 0.3) { float off = max(max(smoothstep(0.1, 1.0, uB.y), smoothstep(0.1, 0.75, uB.x)), uD.y < -0.5 ? 0.0 : smoothstep(0.0, uD.y > 3.5 ? 0.35 : 0.65, uD.x)); if (off > 0.0 && lfN3(vT * 0.55 + 11.0) < off * 1.02 * smoothstep(0.3, 0.6, vB.w)) discard; }   // its crowns thin out: dry, burnt, or as it goes`;
function skin(U) {
  const m = new MeshStandardMaterial({ map: MAP, normalMap: RELIEF, vertexColors: true, side: DoubleSide, roughness: 0.86, metalness: 0 });
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = VERT + sh.vertexShader.replace('#include <begin_vertex>', PLACE).replace('#include <beginnormal_vertex>', 'vec3 objectNormal = aB.x > 0.5 ? normal : lfLean(normalize(normal / max(vec3(0.001), lfSize()))); vUp = objectNormal.y;');
    sh.fragmentShader = FRAG + 'varying float vUp; vec3 lfC = vec3(0.0); float lfLeaf = 0.0, lfMoss = 0.0, lfDeep = 0.0;\n' + sh.fragmentShader
      .replace('#include <map_fragment>', GONE + `
lfLeaf = max(step(0.5, vB.x), smoothstep(0.35, 0.65, vB.w));
if (vB.x < 0.5) {
  vec3 lfB = texture2D(map, vMapUv).rgb; diffuseColor.rgb *= lfB; lfDeep = clamp(dot(lfB, vec3(0.5, 0.4, 0.3)) * 3.2, 0.0, 1.6);   // the furrows of the bark dark, its ridges light
  float lfL = clamp(dot(lfB, vec3(0.3, 0.6, 0.1)) * 2.6, 0.0, 1.0);
  lfMoss = max(smoothstep(0.0, 0.06, lfB.g - lfB.r * 0.82), smoothstep(0.35, 0.75, lfN3(vT * vec3(0.5, 0.35, 0.5)) * (0.35 + 0.5 * smoothstep(0.35, 0.95, vUp) + 0.6 * (1.0 - smoothstep(1.0, 9.0, vT.y)))) * (1.0 - 0.5 * lfDeep));   // moss: on its roots and along the tops of its branches
  diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(0.035, 0.055, 0.006), vec3(0.24, 0.31, 0.04), lfL), lfMoss * 0.75);
  diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(0.05, 0.085, 0.006), vec3(0.42, 0.52, 0.07), lfL), vB.w * 0.9);   // and its crowns green all through
}`)
      .replace('#include <color_fragment>', `#include <color_fragment>
{ float l = dot(diffuseColor.rgb, vec3(0.3, 0.6, 0.1));
  diffuseColor.rgb = mix(diffuseColor.rgb, lfLeaf > 0.5 ? vec3(0.36, 0.2, 0.05) * (0.5 + 1.4 * l) : vec3(l) * vec3(0.95, 0.88, 0.8), uB.y * (lfLeaf > 0.5 ? 0.92 : 0.6));      // dry
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.022, 0.018, 0.016) + 0.1 * l, clamp(uB.x * (0.75 + 0.6 * lfN3(vT * 0.4)), 0.0, 0.95));                                          // charred
  diffuseColor.rgb = mix(diffuseColor.rgb, lfLeaf > 0.5 ? diffuseColor.rgb * vec3(0.8, 0.7, 0.3) : vec3(0.72, 0.5, 0.27) * (0.6 + 0.5 * lfDeep), lfC.y * 0.85 * (1.0 - uB.x));   // the fresh wood of a bite
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.2, 0.36, 0.05), lfC.z * 0.55); }`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
roughnessFactor = lfLeaf > 0.5 ? 0.5 : mix(0.95 - 0.12 * lfDeep, 0.35, max(uB.z * 0.6 * (1.0 - lfMoss), lfC.z * 0.7));`)
      .replace('#include <normal_fragment_maps>', `if (vB.x < 0.5) { vec3 lfN = texture2D(normalMap, vNormalMapUv).xyz * 2.0 - 1.0; normal = normalize(tbn * vec3(lfN.xy * 1.15, max(0.25, lfN.z))); }   // the full model's own relief`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
if (lfLeaf > 0.5) totalEmissiveRadiance += diffuseColor.rgb * (0.2 + 0.1 * uB.z) * (1.0 - uB.x);                          // the light through a leaf
if (uE.y < 0.5 && uE.x < 1.0) { float w = uE.x - vH * 0.5; totalEmissiveRadiance += vec3(0.3, 0.5, 0.06) * smoothstep(0.02, 0.14, w) * (1.0 - smoothstep(0.2, 0.46, w)) * 0.26; }   // sap going up it as it turns into its next age
{ float hot = uC.x + (uD.y > 1.5 && uD.y < 2.5 ? 1.0 - uD.x : 0.0);
  if (hot > 0.0) {                    // embers in its cracks as it burns, breathing; the ridges between them stay dark
    float n = lfN3(vT * 0.38 - vec3(0.0, uC.w * 0.8, 0.0)), crack = lfLeaf > 0.5 ? 0.5 : 1.0 - smoothstep(0.12, 0.7, lfDeep), g = smoothstep(0.42, 0.85, n) * (0.12 + 0.88 * crack);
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
    sh.fragmentShader = FRAG + sh.fragmentShader.replace('void main() {', 'void main() {\nvec3 lfC;' + GONE);
  };
  d.customProgramCacheKey = () => 'treewall-depth';
  return d;
}
function age(U, a) { const V = own(U), o = new Mesh(AGES[a].g, skin(V)); o.customDepthMaterial = shadow(V); o.castShadow = o.receiveShadow = true; o.frustumCulled = false; o.userData = { U: V }; return o; }
export const TREE = {
  make() {                            // two of its ages at a time: the one it is at, and, while that comes, the one before
    const U = uniforms(), o = new Group(); o.userData = { U }; if (!AGES) return o;
    const now = age(U, 5), was = age(U, 4); o.add(now, was); Object.assign(o.userData, { now, was });
    if (!warmed) { warmed = true; o.userData.more = [0, 1, 2, 3].map(a => { const q = new Mesh(AGES[a].g, now.material); q.customDepthMaterial = now.customDepthMaterial; q.frustumCulled = false; o.add(q); return q; }); }   // (the first one made is the one the arena warms up with: every age goes to the GPU then, not in a match)
    return o;
  },
  pose(I, t) {
    const D = I.root.userData, U = D.U, B = t.bites, n = B ? Math.min(BITES, B.length) : 0; if (!D.now) return;
    if (D.more) { for (const q of D.more) I.root.remove(q); D.more = null; }
    const a = ageOf(t.grow), k = a ? Math.min(1, (t.grow - AT[a]) / TURN) : 1, next = a < 5 ? AT[a + 1] : 1.08, f = Math.min(1, (t.grow - AT[a]) / (next - AT[a]));
    const set = (o, i, x, out, thick) => { const A = AGES[i]; o.geometry = A.g; o.userData.U.uE.value.set(x, out, t.tall / A.high, t.w * DEEP); o.userData.U.uF.value.set(i ? thick : thick * 1.7, i ? (t.w / WIDE[i]) ** 0.5 : 1.45); };   // (sprouts are stouter than the model's: at their size on a phone they'd hardly be seen)
    set(D.now, a, k, 0, 0.9 + 0.16 * f); D.was.visible = a > 0 && k < 1; if (D.was.visible) set(D.was, a - 1, k, 1, 1.06);
    I.hold.position.set(t.x, 0, t.y + FOOT * t.tall);
    U.uA.value.set(t.grow, t.w, t.tall, Math.max(0.001, t.up)); U.uB.value.set(t.char || 0, t.dry || 0, t.wet || 0, t.sour || 0);
    U.uC.value.set(t.fire || 0, t.flash || 0, t.shake || 0, t.clock || 0); U.uD.value.set(t.t || 0, t.how == null ? -1 : t.how, t.push || 0, t.seed || 0);
    for (let i = 0; i < n; i++) { const b = B[i]; U.uBite.value[i].set(b[0], b[1] - FOOT * t.tall, b[2], b[3]); U.uWet.value[i] = b[4] || 0; }
    U.uBites.value = n;
  }
};
// How high it is at a point round its middle (board units), for a crawler climbing it: up its leaning front as it really stands out there, down off its back
export function treeHeight(t, x, z, soft) {
  const hw = t.w / 2 + 3; if (!AGES || Math.abs(x) > hw || !(t.tall > 0)) return 0;
  const A = AGES[ageOf(t.grow)], H = soft ? A.soft : A.firm, zz = z - FOOT * t.tall, dk = t.w * DEEP, cx = Math.min(A.X - 1.001, Math.max(0, (x / t.w + 0.5) * (A.X - 1))), i = Math.floor(cx), fx = cx - i;
  const out = s => { const cy = Math.min(A.Y - 1.001, Math.max(0, s / t.tall * (A.Y - 1))), j = Math.floor(cy), fy = cy - j, q = (a, b) => H[b * A.X + a]; return dk * ((q(i, j) * (1 - fx) + q(i + 1, j) * fx) * (1 - fy) + (q(i, j + 1) * (1 - fx) + q(i + 1, j + 1) * fx) * fy); };
  let s = -zz / SL, d = 0; for (let k = 0; k < 5; k++) { d = 0.5 * d + 0.5 * out(s); s = (d * CL - zz) / SL; }
  const edge = Math.min(1, (hw - Math.abs(x)) / 6), foot = Math.min(1, Math.max(0, (s + 3) / 5)), back = 1 - Math.min(1, Math.max(0, (s / t.tall - 0.96) / 0.2)); if (foot <= 0 || back <= 0) return 0;
  let h = (Math.max(0, Math.min(s, t.tall)) * CL + d * SL + 0.6) * edge * foot * back;
  const B = t.bites; if (B) for (const b of B) { const e = Math.abs(x - b[0]) / b[2]; if (e < 1.1) h *= 1 - 0.8 * b[3] * (1 - Math.min(1, e / 1.1) ** 3); }
  return Math.max(0, h) * t.up;
}
export function treeInfo() {          // for the tests: how heavy each age is, how far its wood stands out in front and behind (in its widths), and any point that faces nowhere
  if (!AGES) return null;
  const at = A => { const g = A.g.attributes, p = g.position, n = g.normal, leaf = g.aB; let f = 0, b = 0, lost = 0; for (let i = 0; i < p.count; i++) { if (n.getX(i) ** 2 + n.getY(i) ** 2 + n.getZ(i) ** 2 < 0.2) lost++; if (leaf.getX(i) < 0.5) { f = Math.max(f, p.getZ(i)); b = Math.min(b, p.getZ(i)); } } return { tris: A.g.index.count / 3, front: +f.toFixed(3), back: +(-b).toFixed(3), lost }; };
  return { tris: AGES[5].g.index.count / 3, ages: AGES.map(at) };
}
