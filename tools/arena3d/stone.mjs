// The Silica Wall as something to climb on and eat (the Acid Crawler does both; tools/arena3d/crawler.mjs walks on it).
//
// Its shape: once, as its model loads, how high its rock stands at each point of its footprint is read off the model into a grid
// (stoneShape). A wall on the board is that grid where the wall stands, as big as it is drawn (makeGround), so a crawler's feet are
// put down on the rock itself, its top, its sides and the rubble round its foot.
//
// Eaten: a wall carries its bites (things3d's bites: [x, z, r, how deep 0-1, how wet with acid 0-1] each, x and z board units from
// its middle, as the board has them). The rock is cut down to what they leave (cutAt): where bites overlap they go deeper, and
// right through to the floor. The same sum is done twice, here for the feet and in the rock's shader for the eye (stone), so what
// stands on it and what is seen always agree. The fresh face of a bite is pale broken stone, wet with glowing acid until it dries.
// melt: 0-1, all that is left of it going.
import { treeHeight } from './tree.mjs';
import { MeshDepthMaterial, RGBADepthPacking, Vector4 } from 'three';

export const BITES = 24;              // the most bites a wall can carry
const ROUND = 3, WORN = 0.15;         // round a bite the rock is worn down too, out to this many times its size, by this much: gnawed all round, it sinks evenly under what stands in its middle
const THRU = 0.9;                     // cut this deep, the rock is gone: the floor shows
// how ragged a bite's edge is, at a point of the rock (model units: the rock is 1 long): -1 to 1
const ragged = (x, z) => 0.62 * Math.sin(47 * x + 1.4 * Math.sin(39 * z)) * Math.sin(51 * z + 1.7 * Math.sin(33 * x)) + 0.38 * Math.sin(121 * x + 2 * Math.sin(87 * z)) * Math.sin(133 * z + 1.1);
const RAGGED = /* glsl */`
float lfRag(vec2 p) { return 0.62 * sin(47.0 * p.x + 1.4 * sin(39.0 * p.y)) * sin(51.0 * p.y + 1.7 * sin(33.0 * p.x)) + 0.38 * sin(121.0 * p.x + 2.0 * sin(87.0 * p.y)) * sin(133.0 * p.y + 1.1); }`;
const sm = (a, b, v) => { const t = Math.min(1, Math.max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
// going altogether (melt): not all at once, but in patches that open and join up
const patch = (melt, x, z) => Math.min(1, Math.max(0, 2 * melt - 0.5 + 0.5 * Math.sin(17 * x + 2 * Math.sin(9 * z)) * Math.sin(21 * z + 1.3 * Math.sin(14 * x)) + 0.12 * ragged(x, z)));
const PATCH = /* glsl */`
float lfPatch(float m, vec2 p) { return clamp(2.0 * m - 0.5 + 0.5 * sin(17.0 * p.x + 2.0 * sin(9.0 * p.y)) * sin(21.0 * p.y + 1.3 * sin(14.0 * p.x)) + 0.12 * lfRag(p), 0.0, 1.0); }`;
function cutAt(B, n, melt, x, z) {    // how much of the rock is gone at (x, z), 0-1 (B: bites in model units, [x, z, r, depth] each)
  if (!n && !melt) return 0;
  const g = ragged(x, z); let left = melt > 0 ? 1 - patch(melt, x, z) : 1;
  for (let i = 0; i < n; i++) { const b = B[i], d = Math.hypot(x - b.x, z - b.y); if (d < b.z * ROUND) left *= (1 - b.w * (1 - sm(0.4, 1, d / b.z + 0.2 * g))) * (1 - WORN * Math.min(1, 2 * b.w) * (1 - sm(0.2, 1, d / b.z / ROUND + 0.05 * g))); }
  return 1 - left;
}
const CUT = /* glsl */`
#define LF_BITES ${BITES}
uniform vec4 uBite[LF_BITES]; uniform float uWet[LF_BITES]; uniform vec4 uEat;   // uEat: how many bites, melt, the rock's height, 1 if there is acid in it (0: a Spore Strider's bites, dry)
${RAGGED}${PATCH}
float lfCut(vec2 p, out float wet) {  // how much of the rock is gone here, and how wet with acid
  float g = lfRag(p), gone = uEat.y > 0.0 ? lfPatch(uEat.y, p) : 0.0, left = 1.0 - gone; wet = 0.8 * gone * (0.7 + 0.3 * g) * uEat.w;
  for (int i = 0; i < LF_BITES; i++) {
    if (float(i) >= uEat.x) break;
    float d = distance(p, uBite[i].xy) / uBite[i].z;
    if (d > ${ROUND.toFixed(1)}) continue;
    float q = d + 0.2 * g;
    left *= (1.0 - uBite[i].w * (1.0 - smoothstep(0.4, 1.0, q))) * (1.0 - ${WORN.toFixed(3)} * min(1.0, 2.0 * uBite[i].w) * (1.0 - smoothstep(0.2, 1.0, d / ${ROUND.toFixed(1)} + 0.05 * g)));
    wet = max(wet, uWet[i] * (1.0 - smoothstep(0.75, 1.45, q)));
  }
  return 1.0 - left;
}
`;
const uniforms = () => ({ uBite: { value: Array.from({ length: BITES }, () => new Vector4()) }, uWet: { value: new Array(BITES).fill(0) }, uEat: { value: new Vector4() } });

export function stone(m) {            // the rock's surface: its own, with what has been eaten out of it
  m.userData.eat = uniforms();
  m.onBeforeCompile = function (sh) {  // (a function: each wall's copy is cut by its own bites)
    Object.assign(sh.uniforms, this.userData.eat);
    sh.vertexShader = 'varying vec3 vRock;\n' + CUT + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
vRock = position;
if (uEat.x + uEat.y > 0.0) { float lfW, lfH = uEat.z * (1.0 - lfCut(position.xz, lfW)); transformed.y = min(transformed.y, lfH); }`);
    sh.fragmentShader = 'varying vec3 vRock;\n' + CUT + `
float lfHash2(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float lfFace = 0.0, lfWet = 0.0, lfGone = 0.0, lfLip = 0.0;
` + sh.fragmentShader
      .replace('#include <map_fragment>', `#include <map_fragment>
if (uEat.x + uEat.y > 0.0) {
  lfGone = lfCut(vRock.xz, lfWet);
  if (lfGone > ${THRU.toFixed(2)}) discard;                     // eaten right through
  float lfH = uEat.z * (1.0 - lfGone);
  lfFace = smoothstep(0.0, 0.012, vRock.y - lfH) * smoothstep(0.02, 0.06, lfGone);   // the broken face of a bite, not the rock's own skin
  lfLip = smoothstep(0.0, 0.1, lfGone) * (1.0 - smoothstep(0.12, 0.4, lfGone));
  vec2 lfG = vRock.xz * 62.0; float lfN = lfHash2(floor(lfG)) * 0.5 + lfHash2(floor(lfG * 2.3 + 5.0)) * 0.5;   // coarse grains of it
  vec3 lfRaw = mix(vec3(0.8, 0.55, 0.43), vec3(0.36, 0.18, 0.115), smoothstep(0.1, 0.85, lfGone)) * (0.66 + 0.56 * lfN);
  diffuseColor.rgb = mix(diffuseColor.rgb, lfRaw, lfFace);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.2, 0.36, 0.05), lfWet * mix(0.3 * smoothstep(0.0, 0.04, lfGone + 0.02), 0.62 * smoothstep(0.15, 0.75, lfGone), lfFace));   // stained by the acid, deepest in the hollows
}`)
      .replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
roughnessFactor = mix(roughnessFactor, 0.22, lfWet * lfFace * smoothstep(0.1, 0.6, lfGone));`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
if (lfFace > 0.01) { vec3 lfF = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition))); normal = normalize(mix(normal, lfF + (lfHash2(floor(vRock.xz * 70.0)) - 0.5) * vec3(0.5, 0.3, 0.1), lfFace)); }`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
totalEmissiveRadiance += vec3(0.2, 0.78, 0.03) * lfWet * lfWet * (lfFace * (0.14 + 0.75 * smoothstep(0.35, 0.9, lfGone)) + 0.5 * lfLip);   // the acid in it, glowing`);
  };
  m.customProgramCacheKey = () => 'stone';
  return m;
}
export function stoneShadow(m) {      // its shadow, cut as it is (m: its surface, whose bites it shares)
  const d = new MeshDepthMaterial({ depthPacking: RGBADepthPacking }); d.side = m.side;
  d.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, m.userData.eat);
    sh.vertexShader = 'varying vec3 vRock;\n' + CUT + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
vRock = position;
if (uEat.x + uEat.y > 0.0) { float lfW, lfH = uEat.z * (1.0 - lfCut(position.xz, lfW)); transformed.y = min(transformed.y, lfH); }`);
    sh.fragmentShader = 'varying vec3 vRock;\n' + CUT + sh.fragmentShader.replace('void main() {', `void main() {
if (uEat.x + uEat.y > 0.0) { float lfW; if (lfCut(vRock.xz, lfW) > ${THRU.toFixed(2)}) discard; }`);
  };
  d.customProgramCacheKey = () => 'stone-depth';
  return d;
}
export const freshEat = uniforms;
export function setEat(u, t, tall) {   // a wall's bites (things3d's) into its uniforms, in the model's own units (tall: the rock's height there)
  const B = t.bites, n = B ? Math.min(BITES, B.length) : 0, sx = t.sc[0], sz = t.sc[2];
  for (let i = 0; i < n; i++) { const b = B[i]; u.uBite.value[i].set(b[0] / sx, b[1] / sz, b[2] / Math.abs(sx), b[3]); u.uWet.value[i] = b[4] || 0; }
  u.uEat.value.set(n, t.melt || 0, tall, t.dry ? 0 : 1);
}

// ---------------------------------------------------------------- how high the ground is: the floor, and every wall standing on it
let SHAPE = null;                     // the rock's: {NX, NZ, x0, z0, dx, dz, h: how high, b: the same, its edges softened, top}
export function stoneShape(root) {
  let mesh = null; root.traverse(o => { if (o.isMesh && !mesh) mesh = o; });
  if (!mesh) return;
  const P = mesh.geometry.attributes.position.array, ix = mesh.geometry.index.array, cell = 1 / 86;
  let x0 = 9, x1 = -9, z0 = 9, z1 = -9, top = 0;
  for (let i = 0; i < P.length; i += 3) { x0 = Math.min(x0, P[i]); x1 = Math.max(x1, P[i]); z0 = Math.min(z0, P[i + 2]); z1 = Math.max(z1, P[i + 2]); top = Math.max(top, P[i + 1]); }
  const pad = 8, NX = Math.ceil((x1 - x0) / cell) + 1 + 2 * pad, NZ = Math.ceil((z1 - z0) / cell) + 1 + 2 * pad; x0 -= pad * cell; z0 -= pad * cell;
  const h = new Float32Array(NX * NZ), put = (x, y, z) => { const i = Math.round((x - x0) / cell) + NX * Math.round((z - z0) / cell); if (y > h[i]) h[i] = y; };
  for (let t = 0; t < ix.length; t += 3) {
    const a = ix[t] * 3, b = ix[t + 1] * 3, c = ix[t + 2] * 3, n = Math.max(1, Math.ceil(Math.max(Math.hypot(P[a] - P[b], P[a + 2] - P[b + 2]), Math.hypot(P[a] - P[c], P[a + 2] - P[c + 2])) / cell * 1.5));
    for (let u = 0; u <= n; u++) for (let v = 0; v <= n - u; v++) { const w = n - u - v; put((P[a] * u + P[b] * v + P[c] * w) / n, (P[a + 1] * u + P[b + 1] * v + P[c + 1] * w) / n, (P[a + 2] * u + P[b + 2] * v + P[c + 2] * w) / n); }
  }
  let b = h.slice(); const r = 4;      // softened: what a body this wide feels under it, a cliff a slope
  for (let k = 0; k < 2; k++) for (const [sx, sz] of [[1, 0], [0, 1]]) { const q = new Float32Array(NX * NZ); for (let j = 0; j < NZ; j++) for (let i = 0; i < NX; i++) { let s = 0; for (let d = -r; d <= r; d++) { const ii = i + d * sx, jj = j + d * sz; if (ii >= 0 && jj >= 0 && ii < NX && jj < NZ) s += b[jj * NX + ii]; } q[j * NX + i] = s / (2 * r + 1); } b = q; }
  SHAPE = { NX, NZ, x0, z0, cell, h, b, top };
}
export const stoneTop = () => SHAPE ? SHAPE.top : 0.339;
function read(g, x, z) {
  const S = SHAPE, fx = (x - S.x0) / S.cell, fz = (z - S.z0) / S.cell, i = Math.floor(fx), j = Math.floor(fz);
  if (i < 0 || j < 0 || i >= S.NX - 1 || j >= S.NZ - 1) return 0;
  const u = fx - i, v = fz - j, k = j * S.NX + i;
  return (g[k] * (1 - u) + g[k + 1] * u) * (1 - v) + (g[k + S.NX] * (1 - u) + g[k + S.NX + 1] * u) * v;
}
export function makeGround() {
  const W = []; let n = 0;
  const each = (x, y, soft) => {
    let z = 0;
    for (let i = 0; i < n; i++) {
      const w = W[i]; if (w.tree) { z = Math.max(z, treeHeight(w.tree, x - w.tree.x, y - w.tree.y, soft)); continue; }   // a Tree Wall
      const lx = (x - w.x) / w.sx, lz = (y - w.y) / w.sz; if (Math.abs(lx) > 0.6 || Math.abs(lz) > 0.42) continue;
      let q = read(soft ? SHAPE.b : SHAPE.h, lx, lz); if (q <= 0) continue;
      if (w.n || w.melt) { const c = cutAt(w.B, w.n, w.melt, lx, lz); q = c > THRU ? 0 : Math.min(q, SHAPE.top * (1 - c)); }
      z = Math.max(z, q * w.sy + w.z);
    }
    return z;
  };
  return {
    set(things) {                     // the walls standing this frame
      n = 0;
      for (const t of things) if (t.m === 'tree') { if (t.how == null || t.how < 0) { const w = W[n] || (W[n] = { B: Array.from({ length: BITES }, () => new Vector4()) }); n++; w.tree = t; } } else if (t.m === 'ridge') {
        const w = W[n] || (W[n] = { B: Array.from({ length: BITES }, () => new Vector4()) }); n++; w.tree = null;
        w.x = t.x; w.y = t.y; w.z = t.z || 0; w.sx = t.sc[0]; w.sy = t.sc[1]; w.sz = t.sc[2]; w.melt = t.melt || 0; w.n = t.bites ? Math.min(BITES, t.bites.length) : 0;
        for (let i = 0; i < w.n; i++) { const b = t.bites[i]; w.B[i].set(b[0] / w.sx, b[1] / w.sz, b[2] / Math.abs(w.sx), b[3]); }
      }
    },
    at: (x, y) => n ? each(x, y, false) : 0,       // how high the ground is at a board point
    soft: (x, y) => n ? each(x, y, true) : 0,      // and with its edges softened
    get any() { return n > 0; }
  };
}
