// Alpha 2.0: the 35 basic constructs, made here (nothing is loaded): seven classes (js/core/classes.js), each a projectile, a wall, a reflector, a specimen and a trap, and each of those in four
// looks: as it comes, and evolved once, twice and three times. Their names in the arena are '<class>_<form>-<0 to 3>' (MADE in arena3d.mjs), and each is built the first time it is wanted.
//
//   a projectile  its middle at 0, 1 across the radius.                          t: x, y, z, s, pose: {t: its clock, yaw: the way it flies (board radians), spin, flash: 0-1 just hit}
//   a wall        100 long, 30 tall, its foot at 0, in seven pieces.              t: x, y, z, sc, yaw 0, pose: {t, k: its health 0-1, flash, bites: [[x, y, r]] on the board, len, wx, wy}
//   a reflector   100 wide, MIRH tall, its glass facing both ways along z.        t: x, y, sc, yaw, pitch, roll, pose: {t, k, flash}
//   a specimen    about 13 round its middle, its feet at 0, looking up the board. t: x, y, z, yaw, roll, sc, pose: {t, walk: how far it has walked, go: 0-1, flash, bite: 0-1}
//   a trap        its jaws reach about 25 lying open, 12 round shut. Feet at 0.  t: x, y, z, yaw, s,        pose: {t, shut: 0 open - 1 shut, chew: 0-1 as it bites, flash}
//
// A model is put together from simple shapes, painted by their corners (vertex colours) and joined into one mesh for each of a handful of materials, so a whole one is few things to draw and
// all of them share the same few shaders. What moves are its named parts.
import { Group, Mesh, Object3D, BufferGeometry, BufferAttribute, Float32BufferAttribute, IcosahedronGeometry, SphereGeometry, CylinderGeometry, ConeGeometry, TorusGeometry, BoxGeometry, TubeGeometry, CatmullRomCurve3,
  MeshStandardMaterial, MeshPhysicalMaterial, ShaderMaterial, Color, Vector3, Matrix4, Quaternion, Euler, DoubleSide } from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

export const MIRH = 62;               // how tall a reflector stands, for 100 of width
const PI = Math.PI, TAU = PI * 2, sin = Math.sin, cos = Math.cos, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), lerp = (a, b, k) => a + (b - a) * k;
const rnd = seed => { let s = seed * 9301 + 49297; return () => (s = (s * 9301 + 49297) % 233280) / 233280; };
const hash = str => [...str].reduce((a, c) => (a * 31 + c.charCodeAt(0)) % 99991, 7);
const mix = (a, b, k) => new Color(a).lerp(new Color(b), clamp(k, 0, 1));
const ramp = (list, k) => { const n = list.length - 1, i = Math.min(n - 1, Math.floor(clamp(k, 0, 0.9999) * n)); return mix(list[i], list[i + 1], clamp(k, 0, 1) * n - i); };
const wob = (x, y, z, f = 2, s = 0) => (sin(x * f + s) * sin(y * f * 1.13 + 1.7 + s) + sin(z * f * 0.91 + s * 2 + 0.6) * cos(x * f * 0.7 - y * f * 0.8) + 0.5 * sin((x + y - z) * f * 2.1 + s)) / 2.5;   // slow lumps, about -1 to 1

// ---------------------------------------------------------------- materials: made anew for each copy (so one can flash alone), their shaders shared
const VS = /* glsl */`
attribute vec3 color; varying vec3 vCol, vN, vV; uniform float uT, uWave, uK;
void main() {
  vec3 p = position; vCol = color;
  vec3 q = position / uK; p.x += sin(uT * 8.0 + q.y * 5.0 + q.z * 3.0) * uWave * uK; p.z += cos(uT * 7.1 + q.y * 4.3 + q.x * 2.0) * uWave * uK;   // (uK: how big the model is in its own units)
  vec4 mv = modelViewMatrix * vec4(p, 1.0); vN = normalMatrix * normal; vV = -mv.xyz; gl_Position = projectionMatrix * mv;
}`;
const FS = /* glsl */`
varying vec3 vCol, vN, vV; uniform float uOp, uPow, uGain, uFlash;
void main() {
  float nv = abs(dot(normalize(vN + 1e-5), normalize(vV)));
  gl_FragColor = vec4(mix(vCol * uGain, vec3(1.0), uFlash * 0.6), uOp * (uPow > 0.0 ? pow(nv, uPow) : 1.0));
  #include <colorspace_fragment>
}`;
const shade = (op, pow, gain, wave = 0, solid = false) => { const m = new ShaderMaterial({ vertexShader: VS, fragmentShader: FS, transparent: !solid, depthWrite: solid, side: DoubleSide,
  uniforms: { uT: { value: 0 }, uWave: { value: wave }, uK: { value: 1 }, uOp: { value: op }, uPow: { value: pow }, uGain: { value: gain }, uFlash: { value: 0 } } }); return m; };
const MK = {
  matte: () => new MeshStandardMaterial({ vertexColors: true, roughness: 0.74, metalness: 0 }),
  metal: () => new MeshStandardMaterial({ vertexColors: true, roughness: 0.26, metalness: 0.9 }),
  gloss: () => new MeshPhysicalMaterial({ vertexColors: true, roughness: 0.3, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.08 }),
  glass: () => new MeshPhysicalMaterial({ vertexColors: true, roughness: 0.08, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.03, transparent: true, opacity: 0.55, depthWrite: false, side: DoubleSide }),
  mirror: () => { const m = new MeshPhysicalMaterial({ vertexColors: true, roughness: 0.1, metalness: 0.62, envMapIntensity: 1.5, clearcoat: 1, clearcoatRoughness: 0.02 }); m.userData.em = 0.14; return m; },
  glow: () => shade(1, 0, 1.08, 0, true),              // lit from inside: its own colour, whatever the light
  flame: () => shade(0.92, 0.35, 1.12, 0.055),           // tongues of fire: they wave, more the higher up
  haze: () => shade(0.62, 1.6, 1.02),                  // gas: thick in the middle, gone at its edge
  aura: () => shade(0.34, 2.2, 1.1)
};
const NOSHADOW = new Set(['glass', 'glow', 'flame', 'haze', 'aura']);

// ---------------------------------------------------------------- shapes
const G = new Map(), geo = (k, f) => { if (!G.has(k)) G.set(k, f()); return G.get(k); };
const ball = (d = 2) => geo('ball' + d, () => new SphereGeometry(1, 8 + d * 6, 6 + d * 4));
const ico = d => geo('ico' + d, () => new IcosahedronGeometry(1, d));
const cyl = (n = 14, top = 1) => geo('cyl' + n + '/' + top, () => new CylinderGeometry(top, 1, 1, n));
const cone = (n = 10) => geo('cone' + n, () => { const g = new ConeGeometry(1, 1, n, 4); g.translate(0, 0.5, 0); return g; });   // its foot at 0, its point at 1
const box = () => geo('box', () => new BoxGeometry(1, 1, 1));
const ring = (t = 0.12, arc = TAU, n = 40) => geo(`ring${t}/${arc}/${n}`, () => new TorusGeometry(1, t, 8, n, arc));
const chip = (w, h, d, c = 0.12) => geo(`chip${w}/${h}/${d}/${c}`, () => {   // a block with its corners cut off
  const g = new BoxGeometry(w, h, d, 3, 3, 3), P = g.attributes.position, v = new Vector3(), H = [w / 2, h / 2, d / 2], m = Math.min(w, h, d) * c;
  for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i); const q = [v.x, v.y, v.z].map((a, j) => clamp(a, -H[j] + m, H[j] - m)), e = new Vector3(v.x - q[0], v.y - q[1], v.z - q[2]); if (e.length() > 1e-6) e.setLength(m); P.setXYZ(i, q[0] + e.x, q[1] + e.y, q[2] + e.z); }
  g.computeVertexNormals(); return g;
});
function lump(d, amp, f, seed, flat = false) {   // a ball with an uneven skin (flat: faceted, like broken rock)
  return geo(`lump${d}/${amp}/${f}/${seed}/${flat}`, () => {
    let g = new IcosahedronGeometry(1, d); g.deleteAttribute('uv'); g.deleteAttribute('normal'); if (!flat) g = mergeVertices(g, 1e-4);
    const P = g.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), k = 1 + amp * wob(x, y, z, f, seed); P.setXYZ(i, x * k, y * k, z * k); }
    g.computeVertexNormals(); return g;
  });
}
function crust(d, gap, thick, keep, seed) {      // the faces of a ball as loose plates, with cracks between them (keep: how many of them, 0-1)
  return geo(`crust${d}/${gap}/${thick}/${keep}/${seed}`, () => {
    const S = new IcosahedronGeometry(1, d).attributes.position, R = rnd(seed), out = [], a = [new Vector3(), new Vector3(), new Vector3()];
    for (let i = 0; i < S.count; i += 3) {
      if (R() > keep) continue;
      for (let j = 0; j < 3; j++) a[j].fromBufferAttribute(S, i + j);
      const c = a[0].clone().add(a[1]).add(a[2]).divideScalar(3), h = 1 + thick * (0.4 + 0.9 * R()), lo = a.map(q => q.clone().lerp(c, gap * 0.5).multiplyScalar(0.94)), hi = a.map(q => q.clone().lerp(c, gap).multiplyScalar(h));
      const f = (p, q, r) => { for (const v of [p, q, r]) out.push(v.x, v.y, v.z); };
      f(hi[0], hi[1], hi[2]); for (let j = 0; j < 3; j++) { const k = (j + 1) % 3; f(lo[j], lo[k], hi[k]); f(lo[j], hi[k], hi[j]); }
    }
    const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(out, 3)); g.computeVertexNormals(); return g;
  });
}
function tube(pts, r, n = 24, m = 7, shape = null) {   // along points; shape(u): how thick there, of r
  const c = new CatmullRomCurve3(pts.map(p => new Vector3(...p))), g = new TubeGeometry(c, n, r, m, false);
  if (shape) { const P = g.attributes.position, v = new Vector3(), q = new Vector3(); for (let i = 0; i <= n; i++) { c.getPointAt(i / n, q); const k = shape(i / n); for (let j = 0; j <= m; j++) { const o = i * (m + 1) + j; v.fromBufferAttribute(P, o).sub(q).multiplyScalar(k).add(q); P.setXYZ(o, v.x, v.y, v.z); } } g.computeVertexNormals(); }
  return g;
}
function zig(a, b, seed, r, n = 6, wide = 0.22) {      // a bolt of electricity between two points
  const R = rnd(seed), A = new Vector3(...a), B = new Vector3(...b), L = A.distanceTo(B), pts = [A]; for (let i = 1; i < n; i++) pts.push(A.clone().lerp(B, i / n).add(new Vector3(R() - 0.5, R() - 0.5, R() - 0.5).multiplyScalar(L * wide * 2))); pts.push(B);
  return mergeGeometries(pts.slice(1).map((p, i) => { const q = pts[i], g = new CylinderGeometry(r * (1 - (i + 1) / n * 0.5), r * (1 - i / n * 0.5), 1, 5, 1); g.applyMatrix4(new Matrix4().compose(q.clone().lerp(p, 0.5), new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), p.clone().sub(q).normalize()), new Vector3(1, q.distanceTo(p) * 1.06, 1))); return g; }));
}
function sheet(f, nu, nv) {           // a skin over u, v from 0 to 1: f(u, v) -> [x, y, z], with two sides: its back is a second one, facing the other way
  const P = [], F = []; for (let i = 0; i <= nu; i++) for (let j = 0; j <= nv; j++) P.push(...f(i / nu, j / nv));
  for (let i = 0; i < nu; i++) for (let j = 0; j < nv; j++) { const a = i * (nv + 1) + j; F.push(a, a + nv + 1, a + 1, a + 1, a + nv + 1, a + nv + 2); }
  const one = I => { const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(P, 3)); g.setIndex(I); g.computeVertexNormals(); return g.toNonIndexed(); }, back = []; for (let i = 0; i < F.length; i += 3) back.push(F[i], F[i + 2], F[i + 1]);
  return mergeGeometries([one(F), one(back)]);
}

// ---------------------------------------------------------------- putting one together
const _p = new Vector3(), _n = new Vector3(), _m = new Matrix4(), _q = new Quaternion(), _e = new Euler();
class Part {
  constructor(name) { this.o = new Group(); this.o.name = name; this.bag = {}; }
  at(x, y, z) { this.o.position.set(x, y, z); return this; }
  // a shape, of a stuff (MK), painted: a colour, or (x, y, z of the shape itself, its normal's y) => a colour; where, how big, turned
  add(g, mat, col, at = [0, 0, 0], s = 1, r = [0, 0, 0], flat = false) {
    let q = g.index ? g.toNonIndexed() : g.clone(); for (const a of Object.keys(q.attributes)) if (a !== 'position' && a !== 'normal') q.deleteAttribute(a);
    if (flat || !q.attributes.normal) q.computeVertexNormals();
    const P = q.attributes.position, N = q.attributes.normal, A = new Float32Array(P.count * 3), one = typeof col === 'function' ? null : new Color(col);
    for (let i = 0; i < P.count; i++) { const c = one || new Color(col(P.getX(i), P.getY(i), P.getZ(i), N.getY(i))); A[i * 3] = c.r; A[i * 3 + 1] = c.g; A[i * 3 + 2] = c.b; }
    q.setAttribute('color', new BufferAttribute(A, 3));
    const S = Array.isArray(s) ? s : [s, s, s]; q.applyMatrix4(_m.compose(_p.set(...at), _q.setFromEuler(_e.set(...r)), _n.set(...S)));
    (this.bag[mat] = this.bag[mat] || []).push(q); return this;
  }
  done() {
    for (const k in this.bag) { const m = new Mesh(mergeGeometries(this.bag[k]), undefined); m.userData.mat = k; m.castShadow = !NOSHADOW.has(k); m.receiveShadow = m.castShadow; m.frustumCulled = false; m.renderOrder = k === 'glass' ? 2 : k === 'haze' || k === 'aura' || k === 'flame' ? 3 : 0; this.o.add(m); }
    this.bag = {}; return this.o;
  }
}
class Kit {
  constructor() { this.root = new Group(); this.parts = []; }
  part(name, parent = null) { const p = new Part(name); (parent ? parent.o : this.root).add(p.o); this.parts.push(p); return p; }
  done() { for (const p of this.parts) p.done(); return this.root; }
}
const spread = (n, r = 1, turn = 0) => Array.from({ length: n }, (_, i) => { const y = 1 - (i + 0.5) / n * 2, a = i * 2.39996 + turn, k = Math.sqrt(1 - y * y); return [cos(a) * k * r, y * r, sin(a) * k * r]; });   // n points evenly over a ball
const out = p => { const v = new Vector3(...p).normalize(); const e = new Euler().setFromQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), v)); return [e.x, e.y, e.z]; };   // turned so that up points out from the middle
const FIRE = ['#fff6c0', '#ffd23f', '#ff8a1e', '#f0400c', '#a31606'], fire = k => ramp(FIRE, k);

// ================================================================ projectiles
const SHOTS = {
  thermal(K, s) {
    const c = K.part('spin'), f = K.part('flames'), R = rnd(3 + s);
    if (s < 3) {
      c.add(lump(3, 0.08, 3, 2), 'glow', (x, y, z) => fire(0.45 + 0.45 * wob(x, y, z, 4, 1)), [0, 0, 0], 0.8);
      if (s !== 1) c.add(crust(1, s ? 0.2 : 0.17, 0.16, s ? 0.86 : 0.72, 5 + s), 'matte', (x, y, z, n) => mix(s ? '#2a1512' : '#3d2018', '#7a3a20', wob(x, y, z, 5, 2) * 0.5 + 0.3), [0, 0, 0], 0.84);
    } else {
      c.add(lump(3, 0.05, 4, 6), 'glow', (x, y, z) => ramp(['#ffffff', '#fff3a8', '#ffc22e', '#ff8a1e'], 0.42 + 0.5 * wob(x, y, z, 5, 3)), [0, 0, 0], 0.86);
      for (let i = 0; i < 5; i++) { const a = spread(5, 0.84, 1)[i]; c.add(ring(0.09, PI, 18), 'glow', (x, y) => fire(0.2 + 0.5 * y), a, 0.34 + 0.12 * (i % 2), out(a)); }
      K.part('halo').add(ball(2), 'aura', '#ffb02e', [0, 0, 0], 1.55);
    }
    const n = [9, 20, 16, 26][s]; for (const p of spread(n, 0.66, s)) { const h = lerp(0.5, 1.05, R()) * [0.62, 0.95, 0.9, 0.95][s]; f.add(cone(7), 'flame', (x, y) => fire(0.05 + 0.85 * y), p, [0.2, h, 0.2], out(p)); }
    const T = K.part('tail'); for (let i = 0; i < [3, 5, 8, 7][s]; i++) { const a = i * 2.4, r = 0.36 * Math.sqrt(R()), l = lerp(1.1, 1.7, R()) * [0.75, 1, 1.35, 1.2][s]; T.add(cone(8), 'flame', (x, y) => fire(0.12 + 0.82 * y), [cos(a) * r, sin(a) * r, 0.35], [0.36, l, 0.36], [PI / 2, 0, 0]); }
  },
  fluid(K, s) {
    const blue = (x, y, z) => ramp(['#d8f4ff', '#5cc0ff', '#1f8ef0', '#0a55c4'], 0.52 - 0.45 * y), c = K.part('spin'), T = K.part('tail');
    c.add(lump(3, 0.05 + 0.02 * s, 2.4, 4), 'gloss', s === 3 ? (x, y, z) => ramp(['#e8fbff', '#2f9dff', '#0b46b8', '#062a80'], 0.6 - 0.35 * y + 0.2 * wob(x, y, z, 5)) : blue, [0, 0, 0], 0.74);
    c.add(ball(2), 'aura', '#8fdcff', [0, 0, 0], 0.98);
    T.add(cone(16), 'gloss', (x, y) => ramp(['#2f9dff', '#7cd0ff', '#e8fbff'], y), [0, 0, 0.32], [0.6, 1.1 + 0.15 * s, 0.6], [PI / 2, 0, 0]);
    if (s >= 1) for (let j = 0; j < 2 + s; j++) { const pts = Array.from({ length: 12 }, (_, i) => { const u = i / 11, a = j / (2 + s) * TAU + u * 5, r = 0.92 * (1 - 0.55 * u); return [cos(a) * r, sin(a) * r, -0.35 + u * 1.9]; }); T.add(tube(pts, 0.12, 30, 7, u => sin(PI * Math.min(1, u * 1.15 + 0.08)) * 0.9 + 0.1), 'gloss', (x, y, z) => ramp(['#eafcff', '#66c6ff', '#1f8ef0'], (z + 0.4) / 2)); }
    if (s >= 2) { const r = K.part('ringA'); r.add(ring(0.13), 'gloss', (x, y) => ramp(['#ffffff', '#6fd0ff', '#1f8ef0'], 0.5 + 0.5 * wob(x, y, 0, 6)), [0, 0, 0], 1.02); for (let i = 0; i < 10; i++) r.add(cone(6), 'gloss', '#eafcff', [cos(i / 10 * TAU) * 1.02, sin(i / 10 * TAU) * 1.02, 0], [0.11, 0.32, 0.11], [0, 0, i / 10 * TAU - PI / 2 + 0.7]); }
    if (s >= 3) { for (const p of spread(9, 0.7, 2)) c.add(cone(8), 'gloss', (x, y) => mix('#2f9dff', '#ffffff', y * 1.3), p, [0.2, 0.42, 0.2], out(p)); }
    const o = K.part('orbit'); for (let i = 0; i < [3, 4, 5, 8][s]; i++) { const a = i / [3, 4, 5, 8][s] * TAU; o.add(ball(1), 'gloss', '#9fe0ff', [cos(a) * 1.2, 0.3 * sin(a * 2), sin(a) * 1.2], 0.1 + 0.05 * (i % 2)); }
  },
  structural(K, s) {
    const c = K.part('spin'), rock = (a, b) => (x, y, z, n) => mix(a, b, 0.5 + 0.6 * wob(x, y, z, 5, 3));
    if (s < 2) { c.add(lump(s ? 2 : 1, 0.2, 2.6, 8 + s, true), 'matte', rock(s ? '#7d6f60' : '#8f7f6c', s ? '#b8a68e' : '#c9b79c'), [0, 0, 0], 0.88);
      if (s) { for (const p of spread(7, 0.76, 1)) c.add(lump(1, 0.25, 3, p[0] * 9 | 0, true), 'matte', rock('#6b5f53', '#9c8b76'), p, 0.27); c.add(ring(0.09, TAU, 30), 'metal', '#8f979f', [0, 0, 0], 0.93, [0.5, 0.3, 0]); } }
    else if (s === 2) {
      c.add(ball(3), 'metal', (x, y, z) => mix('#7b8794', '#c3ccd6', 0.5 + 0.4 * y), [0, 0, 0], 0.8);
      for (const r of [[0, 0, 0], [PI / 2, 0, 0], [0, PI / 2, 0]]) c.add(ring(0.12, TAU, 36), 'metal', '#4b5563', [0, 0, 0], 0.8, r);
      for (const p of spread(14, 0.84)) c.add(ball(1), 'metal', '#e8c06a', p, 0.1); for (const p of spread(8, 0.8, 1)) c.add(cone(6), 'metal', '#aeb8c2', p, [0.19, 0.42, 0.19], out(p));
    } else {
      c.add(lump(2, 0.07, 3, 4), 'glow', (x, y, z) => ramp(['#fff0a8', '#ffb02e', '#e06a10'], 0.5 + 0.5 * wob(x, y, z, 5)), [0, 0, 0], 0.74);
      c.add(crust(1, 0.15, 0.3, 0.97, 9), 'metal', (x, y, z) => mix('#3a3f4a', '#8b94a3', 0.5 + 0.5 * wob(x, y, z, 6)), [0, 0, 0], 0.8);
      for (const p of spread(9, 0.84, 2)) c.add(cone(4), 'metal', '#d9a441', p, [0.17, 0.5, 0.17], out(p));
    }
    const o = K.part('orbit'), n = [0, 5, 4, 9][s]; for (let i = 0; i < n; i++) { const a = i / n * TAU; o.add(lump(1, 0.3, 3, i, true), s > 1 ? 'metal' : 'matte', s > 1 ? '#9aa4b0' : '#a08d76', [cos(a) * 1.28, 0.25 * sin(a * 3), sin(a) * 1.28], 0.12 + 0.05 * (i % 3)); }
  },
  gas(K, s) {
    const col = [['#ffffff', '#d9ccff', '#a98bff'], ['#f4e8ff', '#c48bff', '#6b4fe0'], ['#ffd8ff', '#d05cff', '#4a2fd0'], ['#ffe0f6', '#ff6ad0', '#3a24b8']][s], c = K.part('puffs'), R = rnd(4 + s);
    for (const [i, p] of spread(11 + s * 2, 0.5, s).entries()) c.add(ball(2), 'haze', (x, y, z) => ramp(col, 0.5 - 0.4 * y + 0.2 * R()), p, lerp(0.42, 0.62, R()));
    c.add(ball(2), 'glow', col[1], [0, 0, 0], 0.26 + 0.05 * s);
    const T = K.part('tail'); for (let i = 0; i < 4 + s; i++) T.add(ball(1), 'haze', ramp(col, 0.4 + 0.1 * i), [0.2 * sin(i * 2), 0.1 * cos(i * 3), 0.7 + i * 0.34], 0.5 - i * 0.055);
    if (s >= 1) { K.part('ringA').add(ring(0.05, TAU, 44), 'glow', s === 1 ? '#ff7bf2' : '#8af4ff', [0, 0, 0], 1.02); }
    if (s >= 2) { K.part('ringB').add(ring(0.045, TAU, 44), 'glow', '#ff8ae0', [0, 0, 0], 0.9); c.add(ball(3), 'glass', '#e6dcff', [0, 0, 0], 0.96); for (let j = 0; j < 3; j++) { const a = K.part('arc' + j); for (const [i, p] of spread(4, 0.9, j * 2).entries()) a.add(zig([0, 0, 0], p, i + j * 7, 0.035), 'glow', '#ffd8ff'); } }
    if (s >= 3) { const o = K.part('orbit'); for (let j = 0; j < 2; j++) for (let i = 0; i < 16; i++) { const u = i / 16, a = j * PI + u * 4, r = 0.85 + u * 0.75; o.add(ball(1), i % 4 ? 'haze' : 'glow', i % 4 ? ramp(col, u) : '#ffffff', [cos(a) * r, 0.05 * sin(i * 3), sin(a) * r], i % 4 ? 0.3 * (1 - u * 0.5) : 0.05); } }
  },
  conductive(K, s) {
    const c = K.part('spin'), arcs = (r0, r1, n, w, cols) => { for (let j = 0; j < 3; j++) { const a = K.part('arc' + j); for (const [i, p] of spread(n, r1, j * 1.7).entries()) a.add(zig(p.map(v => v * r0 / r1), p, i * 3 + j * 11, w), 'glow', cols[i % cols.length]); } };
    if (s === 0) { c.add(lump(2, 0.1, 4, 1), 'glow', (x, y, z) => ramp(['#ffffff', '#fff2a0', '#ffc91f'], 0.5 + 0.5 * wob(x, y, z, 4)), [0, 0, 0], 0.46); for (const p of spread(12, 0.36)) c.add(cone(4), 'glow', (x, y) => ramp(['#fff6c0', '#ffc91f', '#ff9a1e'], y), p, [0.13, 0.62, 0.13], out(p)); arcs(0.4, 1.05, 4, 0.045, ['#fff2a0', '#ffffff']); }
    else {
      const copper = (x, y) => mix('#a4562a', '#ffb27a', 0.5 + 0.5 * y), gold = (x, y) => mix('#c98a10', '#ffe28a', 0.5 + 0.5 * y);
      if (s === 2) { c.add(ball(2), 'glow', '#ffffff', [0, 0, 0], 0.5); c.add(ball(3), 'aura', '#7fe8ff', [0, 0, 0], 1.12); c.add(ball(2), 'haze', '#57d8ff', [0, 0, 0], 0.92); } else c.add(ball(3), 'metal', s === 1 ? copper : gold, [0, 0, 0], s === 1 ? 0.66 : 0.56);
      if (s === 1) for (let i = -3; i <= 3; i++) c.add(ring(0.07, TAU, 34), 'metal', '#ffcf7a', [0, i * 0.15, 0], 0.7 * Math.sqrt(1 - (i * 0.2) ** 2), [PI / 2, 0, 0]);
      if (s >= 2) { K.part('ringA').add(ring(0.075, TAU, 44), 'metal', gold, [0, 0, 0], 1.0); K.part('ringB').add(ring(0.07, TAU, 44), 'metal', copper, [0, 0, 0], 0.86); }
      if (s === 3) { K.part('ringC').add(ring(0.06, TAU, 44), 'metal', gold, [0, 0, 0], 1.16); for (const p of spread(8, 0.54)) c.add(ball(1), 'glow', '#8af0ff', p, 0.13); c.add(ball(2), 'aura', '#57d8ff', [0, 0, 0], 1.3); }
      arcs(0.55, [0, 1.08, 1.25, 1.32][s], 4 + s, 0.042, s === 1 ? ['#fff2a0', '#ffffff'] : ['#a8f4ff', '#ffffff', '#fff2a0']);
    }
  },
  corrosive(K, s) {
    const goo = (x, y, z) => ramp(['#f2ffb0', '#b6f03a', '#6fc414', '#2f7a08'], 0.5 - 0.42 * y + 0.15 * wob(x, y, z, 5)), c = K.part('spin'), T = K.part('tail');
    if (s === 2) { c.add(ball(3), 'glass', '#eaffd0', [0, 0, 0], 0.92); c.add(lump(3, 0.05, 3, 2), 'gloss', goo, [0, -0.06, 0], [0.76, 0.66, 0.76]); for (const p of spread(12, 0.6)) c.add(ball(1), 'glow', '#eaff8a', p, 0.09); c.add(ring(0.1, TAU, 30), 'metal', '#6b7280', [0, 0, 0], 0.93, [PI / 2, 0, 0]); }
    else c.add(lump(3, 0.1 + 0.04 * s, 2.6, 5 + s), 'gloss', s === 3 ? (x, y, z) => ramp(['#eaff5a', '#8ff01a', '#1f6a10', '#0b2a0c'], 0.55 + 0.5 * wob(x, y, z, 4)) : goo, [0, 0, 0], 0.78);
    if (s === 1 || s === 3) for (const [i, p] of spread(14, 0.74, s).entries()) c.add(ball(1), 'gloss', i % 3 ? goo : '#f4ffb8', p, 0.13 + 0.07 * (i % 3));
    if (s === 3) { for (const p of spread(10, 0.7, 3)) c.add(cone(8), 'gloss', (x, y) => ramp(['#1f6a10', '#8ff01a', '#f2ffb0'], y), p, [0.2, 0.62, 0.2], out(p)); c.add(ball(2), 'aura', '#c8ff3a', [0, 0, 0], 1.35); }
    for (let i = 0; i < 3 + s * 2; i++) { const a = i * 2.4, r = 0.3; T.add(cone(10), 'gloss', goo, [cos(a) * r, sin(a) * r, 0.42], [0.26, 0.6 + 0.25 * (i % 3), 0.26], [PI / 2, 0, 0]); T.add(ball(1), 'gloss', '#b6f03a', [cos(a) * r * 0.7, sin(a) * r * 0.7, 1.25 + 0.2 * (i % 3)], 0.12); }
    const b = K.part('orbit'); for (let i = 0; i < 5 + s; i++) { const a = i / (5 + s) * TAU; b.add(ball(1), 'glass', '#eaffa0', [cos(a) * 1.08, 0.3 * sin(i * 2), sin(a) * 1.08], 0.09 + 0.05 * (i % 3)); }
  },
  life(K, s) {
    const c = K.part('spin'), leaf = (col = ['#2f8a3a', '#8ee06a']) => sheet((u, v) => { const w = sin(PI * u ** 0.8) * 0.5; return [(v - 0.5) * 2 * w, u * 1.6, 0.25 * sin(PI * u) - 0.35 * Math.abs(v - 0.5) * w]; }, 8, 4), L = geo('leaf', leaf), pet = geo('petal', () => sheet((u, v) => { const w = 0.62 * sin(PI * Math.min(1, 0.12 + u * 0.8)); return [(v - 0.5) * 2 * w, u, 0.5 * u * u - 0.5 * (v - 0.5) ** 2]; }, 8, 6));
    if (s === 0) { c.add(ball(3), 'gloss', (x, y, z) => mix('#7a4a22', '#d99a55', 0.45 + 0.5 * wob(x * 3, y * 0.6, z * 3, 3)), [0, 0, 0], [0.62, 0.62, 0.84]); for (let i = 0; i < 3; i++) c.add(L, 'gloss', (x, y) => mix('#3f9a3a', '#b6f07a', y / 1.6), [0, 0.1, 0.6], [0.5, 0.52, 0.5], [0.9, 0, i / 3 * TAU]); c.add(ball(1), 'gloss', '#ff7ab4', [0, 0.18, 0.84], 0.2); }
    if (s === 1) { c.add(lump(3, 0.06, 3, 3), 'gloss', (x, y, z) => ramp(['#ffd0e4', '#ff7ab4', '#c83a80'], 0.5 - 0.4 * y), [0, 0, 0], 0.76); for (const p of spread(16, 0.74)) { c.add(ring(0.3, TAU, 14), 'gloss', '#ffb0d2', p, 0.13, [out(p)[0] + PI / 2, out(p)[1], out(p)[2]]); c.add(ball(1), 'glow', '#fff0a0', p, 0.09); } for (let i = 0; i < 5; i++) c.add(L, 'gloss', (x, y) => mix('#2f8a3a', '#9ce87a', y / 1.6), [0, 0, 0.5], [0.55, 0.62, 0.55], [1.2, 0, i / 5 * TAU]); }
    if (s >= 2) {
      const n = s === 2 ? 8 : 11, pal = s === 2 ? ['#ffe0ee', '#ff7ab4', '#e0408c'] : ['#fff0c8', '#ff8ac0', '#c038c8'];
      c.add(s === 2 ? lump(3, 0.08, 8, 2) : lump(3, 0.1, 2.6, 7), s === 2 ? 'matte' : 'gloss', s === 2 ? (x, y, z) => mix('#e09a10', '#ffe06a', 0.5 + 0.5 * wob(x, y, z, 9)) : (x, y, z) => wob(x, y, z, 3, 2) > 0.05 ? mix('#3f9a3a', '#a8f07a', y * 0.5 + 0.5) : mix('#1f7ac0', '#6fd0ff', y * 0.5 + 0.5), [0, 0, 0], s === 2 ? 0.56 : 0.7);
      const p = K.part('petals'); for (let r = 0; r < 2; r++) for (let i = 0; i < n; i++) p.add(pet, 'gloss', (x, y) => ramp(pal, 1 - y), [0, 0, 0.12 + 0.2 * r], [0.66, 1.12 - 0.16 * r, 0.8], [0.12 + 0.35 * r, 0, (i + r * 0.5) / n * TAU]);
      const o = K.part('orbit'); for (let i = 0; i < 9 + s * 2; i++) { const a = i / (9 + s * 2) * TAU; o.add(ball(1), 'glow', i % 3 ? '#ffe06a' : '#ffb0d8', [cos(a) * 1.25, 0.35 * sin(a * 3), sin(a) * 1.25], 0.07 + 0.03 * (i % 2)); }
      if (s === 3) c.add(ball(2), 'aura', '#ff9ad0', [0, 0, 0], 1.3);
    } else { const o = K.part('orbit'); for (let i = 0; i < 4 + s * 3; i++) { const a = i * 2.4; o.add(ball(1), 'glow', '#ffd0e4', [cos(a) * 1.05, 0.4 * sin(i * 2), sin(a) * 1.05], 0.06); } }
  }
};

// ================================================================ walls: seven pieces side by side, each with its foot at 0
const N = 7, WX = i => (i - 3) * 14.3;
const WALLS = {
  thermal(K, s) {
    const R = rnd(11 + s); for (let i = 0; i < N; i++) {
      const p = K.part('seg' + i).at(WX(i), 0, 0), h = lerp(20, 27, R()) + s * 1.5 + (s === 3 ? 6 - 2.4 * Math.abs(i - 3) : 0), dark = (x, y, z) => mix(s ? '#2a1814' : '#6b2f1c', s ? '#5e3322' : '#a85030', 0.5 + 0.5 * wob(x, y, z, 6, i));
      if (s === 0) for (let r = 0; r < 4; r++) for (let b = 0; b < 2; b++) p.add(chip(1, 0.78, 1, 0.1), 'matte', () => mix('#8f3c20', '#c8643a', R()), [(b - 0.5) * 7.4 + (r % 2 ? 1.6 : -1.6) * 0.7, 3 + r * 6, 0], [6.7, 6.6, 11]);
      else p.add(chip(1, 1, 1, 0.14), 'matte', dark, [0, h / 2, 0], [13.6, h, 12.5], [0, 0.12 * (R() - 0.5), 0.05 * (R() - 0.5)]);
      p.add(box(), 'glow', (x, y) => fire(0.35 + 0.5 * Math.abs(y)), [0, s === 0 ? 11.5 : h * 0.42, 0], s === 0 ? [14, 22, 7.6] : [14.5, h * 0.74, 9.4]);   // what glows behind the bricks and through the cracks
      if (s >= 1) for (let j = 0; j < 3; j++) { const x = lerp(-5, 5, R()), g = tube([[x, 1, 0], [x + 3 * (R() - 0.5), h * 0.35, 0.4], [x + 4 * (R() - 0.5), h * 0.7, 0], [x + 5 * (R() - 0.5), h * 0.97, -0.4]], 0.6, 10, 5); for (const z of [6.4, -6.4]) p.add(g, 'glow', (x2, y) => fire(0.2 + y / h * 0.5), [0, 0, z]); }
      const top = s === 0 ? 25 : h; if (s >= 2) p.add(ball(1), 'glow', (x, y) => fire(0.42 - 0.3 * y), [0, top - 0.6, 0], [6.4, 2.6, 5.6]);
      for (let j = 0; j < [1, 2, 2, 4][s]; j++) p.add(cone(8), 'flame', (x, y) => fire(0.04 + 0.9 * y), [lerp(-4.5, 4.5, R()), top - 1.5, lerp(-2.5, 2.5, R())], [2.6, lerp(7, 13, R()) * [0.8, 1, 1.05, 1.35][s], 2.6]);
    }
  },
  fluid(K, s) {
    const R = rnd(21 + s), ice = (x, y, z) => ramp(['#1f7fe0', '#6fc6ff', '#e6faff'], 0.45 + 0.5 * y + 0.2 * wob(x, y, z, 5)); for (let i = 0; i < N; i++) {
      const p = K.part('seg' + i).at(WX(i), 0, 0), h = lerp(21, 27, R()) + s * 1.5;
      if (s < 2) { p.add(chip(1, 1, 1, 0.1), 'gloss', ice, [0, h * 0.4, 0], [14, h * 0.8, 10], [0, 0.1 * (R() - 0.5), 0]); p.add(chip(1, 1, 1, 0.12), 'glass', '#dff6ff', [0, h * 0.44, 0], [14.6, h * 0.9, 13]);
        for (let j = 0; j < 3 + s * 3; j++) p.add(cone(5), 'gloss', (x, y) => ramp(['#3f9df0', '#9fe0ff', '#ffffff'], y), [lerp(-5.5, 5.5, R()), h * 0.62, lerp(-3.5, 3.5, R())], [lerp(2, 3.4, R()), lerp(9, 16, R()) * (1 + s * 0.2), lerp(2, 3.4, R())], [0.5 * (R() - 0.5), R() * 6, 0.6 * (R() - 0.5)], true); }
      else {                          // a standing wave, curling over at its crest
        const H = h + (s === 3 ? 5 : 0), w = sheet((u, v) => { const a = u * PI * (s === 3 ? 1.5 : 1.36), k = 1 - 0.5 * u, y = u < 0.5 ? u * 2 * H * 0.8 : H * 0.8 + sin((u - 0.5) * 2 * PI) * H * 0.2, z = 6 * cos(u * PI * 0.5) - (u > 0.45 ? (u - 0.45) * 17 : 0); return [(v - 0.5) * 14.8, y + 0.8 * sin(v * 6 + i), z + 0.7 * sin(v * 5 + u * 6)]; }, 14, 6);
        p.add(w, 'gloss', (x, y, z) => ramp(['#0a55c4', '#1f8ef0', '#4fb8ff', '#8fdcff'], y / H)); p.add(w, 'gloss', (x, y) => ramp(['#0a4cb0', '#1f8ef0', '#bfeaff'], y / H), [0, 0, 0], [1, 0.96, -1]);
        for (let j = 0; j < 7 + s; j++) p.add(ball(1), 'gloss', '#f4fdff', [lerp(-7, 7, R()), H * lerp(0.88, 1.02, R()), lerp(-6, 3, R())], lerp(1.1, 2.4, R())); for (let j = 0; j < 3; j++) p.add(ball(1), 'gloss', '#d8f2ff', [lerp(-6, 6, R()), 1, lerp(5, 8, R()) * (j % 2 ? 1 : -1)], [2.6, 1.6, 2]);
        if (s === 3) p.add(tube(Array.from({ length: 9 }, (_, j) => [cos(j * 0.9) * 5, 4 + j * 2.6, 7 * sin(j * 0.9)]), 1.0, 26, 6), 'gloss', '#a8e6ff');
      }
    }
  },
  structural(K, s) {
    const R = rnd(31 + s); for (let i = 0; i < N; i++) {
      const p = K.part('seg' + i).at(WX(i), 0, 0);
      if (s === 0) { let y = 0; for (let r = 0; r < 3; r++) { const h = lerp(7, 9.5, R()); p.add(lump(1, 0.13, 2.2, i * 3 + r, true), 'matte', (x, y2, z) => mix('#7a6b5a', '#c0ad92', 0.5 + 0.55 * wob(x, y2, z, 5, r)), [(r % 2 ? 1.5 : -1.5), y + h / 2, 0], [8.3, h * 0.66, 7.4], [0, R() * 6, 0]); y += h - 0.6; } }
      if (s === 1) { p.add(chip(1, 1, 1, 0.07), 'matte', (x, y, z) => mix('#8d9094', '#c4c7ca', 0.5 + 0.4 * wob(x, y, z, 9, i)), [0, 13, 0], [14, 26, 11]); for (const y of [7, 19]) for (const z of [5.6, -5.6]) p.add(cyl(10), 'metal', '#5d646c', [0, y, z], [1.6, 0.8, 1.6], [PI / 2, 0, 0]); p.add(box(), 'matte', i % 2 ? '#f2b705' : '#23272d', [0, 25.4, 0], [14, 2.6, 11.4]); if (i % 2) for (let j = -1; j <= 1; j++) p.add(cyl(6), 'metal', '#7a4a2a', [j * 4, 29, 0], [0.6, 8, 0.6]); }
      if (s >= 2) { const T = s === 3, c0 = T ? '#aab6c8' : '#7f8a96', c1 = T ? '#f0f5fb' : '#c4ccd5', h = T ? 30 : 28;
        p.add(chip(1, 1, 1, 0.12), 'metal', (x, y) => mix(c0, c1, y + 0.5), [0, h / 2, 0], [13.6, h, 9.5]); for (const z of [5.4, -5.4]) { p.add(chip(1, 1, 1, 0.2), 'metal', T ? '#5b6b86' : '#56606b', [0, h / 2, z], T ? [10.5, h * 0.8, 2.4] : [11, h * 0.36, 2]); if (!T) p.add(chip(1, 1, 1, 0.2), 'metal', '#626d79', [0, h * 0.8, z], [11, h * 0.2, 2]);
          for (const [x, y] of [[-5.4, 2.6], [5.4, 2.6], [-5.4, h - 2.6], [5.4, h - 2.6]]) p.add(ball(1), 'metal', T ? '#ffd36a' : '#e2e7ec', [x, y, z * 0.96], 1.1); if (T) p.add(cyl(6), 'glow', '#8ae6ff', [0, h * 0.52, z * 1.22], [2.6, 0.7, 2.6], [PI / 2, 0, 0]); }
        p.add(chip(1, 1, 1, 0.2), 'metal', T ? '#ffcf6a' : '#4b545e', [0, h, 0], [14.2, 2.6, 12]); if (T) p.add(cone(4), 'metal', '#dfe7f0', [0, h + 1, 0], [3.4, 8, 3.4]); }
    }
  },
  gas(K, s) {
    const R = rnd(41 + s), col = [['#ffffff', '#dcd2ff', '#a98bff'], ['#e8e0f4', '#a898c8', '#5e4a90'], ['#f0dcff', '#9a6cf0', '#2f2070'], ['#ffd8f8', '#a05cff', '#24186a']][s]; for (let i = 0; i < N; i++) {
      const p = K.part('seg' + i).at(WX(i), 0, 0), h = 24 + s * 2;
      p.add(cyl(12, 0.8), 'metal', s === 3 ? '#6a5a9c' : '#8f88a8', [0, 1.3, 0], [5.2, 2.6, 5.2]); p.add(cyl(12), 'glow', col[1], [0, 2.8, 0], [3.2, 0.7, 3.2]);   // the vent it comes out of
      p.add(ball(2), 'matte', col[1], [0, h * 0.42, 0], [5.2, h * 0.36, 4.2]);
      for (let j = 0; j < 11; j++) { const u = j / 10; p.add(ball(2), 'haze', ramp(col, 0.75 - 0.75 * u + 0.25 * (R() - 0.5)), [lerp(-6, 6, R()), 4 + u * (h - 5), lerp(-3.5, 3.5, R())], lerp(6.4, 8.6, R()) * (1 - 0.2 * u)); }
      if (s === 1) p.add(ball(1), 'glow', '#ff8a5c', [lerp(-4, 4, R()), lerp(6, 18, R()), 5], 0.8);
      if (s >= 2 && i % 2 === 0) for (let j = 0; j < 3; j++) K.part('arc' + j + '_' + i, p).add(zig([lerp(-5, 5, R()), h + 2, 5], [lerp(-5, 5, R()), 2, 7], i * 5 + j, 0.55, 7, 0.13), 'glow', j ? '#e6dcff' : '#fff6b0');
      if (s === 3) p.add(tube(Array.from({ length: 14 }, (_, j) => { const u = j / 13, a = u * 12 + i; return [cos(a) * (4 + u * 5), 3 + u * h, sin(a) * (4 + u * 5)]; }), 0.8, 50, 5), 'glow', (x, y) => ramp(['#ff8ae0', '#c48bff', '#8af4ff'], y / h));
    }
  },
  conductive(K, s) {
    const R = rnd(51 + s), copper = (x, y) => mix('#a4562a', '#ffb27a', y + 0.5), gold = (x, y) => mix('#c98a10', '#ffe28a', y + 0.5); for (let i = 0; i < N; i++) {
      const p = K.part('seg' + i).at(WX(i), 0, 0), h = 24 + s, post = i % 2 === 0;
      p.add(chip(1, 1, 1, 0.14), s ? 'metal' : 'metal', s ? '#3b4250' : copper, [0, s ? 4 : 12, 0], s ? [14, 8, 11] : [13.6, 24, 7.5]); if (!s) { p.add(chip(1, 1, 1, 0.2), 'metal', '#ffcf9a', [0, 24.5, 0], [14.2, 2.4, 9.4]); for (const z of [4.2, -4.2]) { p.add(chip(1, 1, 1, 0.2), 'metal', '#8a4420', [0, 12, z], [10, 17, 1.4]); p.add(zig([-3.5, 18, 0], [3.5, 6, 0], i, 0.5, 5, 0.12), 'glow', '#ffd84a', [0, 0, z * 1.25]); } }
      else if (post) { p.add(cyl(12), 'matte', '#e8e2d4', [0, h * 0.55, 0], [2.4, h * 0.8, 2.4]); for (let j = 0; j < 7 + s; j++) p.add(ring(0.2, TAU, 20), 'metal', s > 1 ? gold : copper, [0, 9 + j * (h - 13) / (7 + s), 0], s > 2 ? 4.3 : 3.7, [PI / 2, 0, 0]);
        p.add(ball(2), 'metal', s > 1 ? '#ffe28a' : '#ffb27a', [0, h + 1.5, 0], [4.1 + s * 0.4, 3.3 + s * 0.4, 4.1 + s * 0.4]); if (s >= 2) p.add(ring(0.17, TAU, 26), 'metal', gold, [0, h + 1.5, 0], 6 + (s - 2), [PI / 2, 0, 0]); if (s === 3) p.add(ball(2), 'aura', '#7fe8ff', [0, h + 1.5, 0], 9.5); }
      else { p.add(box(), 'glow', '#ffd84a', [0, 8.4, 0], [11, 1, 4]); p.add(ball(2), 'haze', s > 1 ? '#7fe8ff' : '#fff2a0', [0, h * 0.62, 0], [9, 10, 3.4]); }
      if (s && !post) for (let j = 0; j < 3; j++) { const a = K.part('arc' + j + '_' + i, p); for (let q = 0; q < 2 + s; q++) a.add(zig([-14.3, h * lerp(0.35, 1.02, (q + 0.5) / (2 + s)), 0], [14.3, h * lerp(0.35, 1.02, (q + R()) / (2 + s)), 0], i * 9 + j * 5 + q, 0.5, 8, 0.08), 'glow', q % 2 ? '#ffffff' : s > 1 ? '#8af0ff' : '#ffe26a'); }
    }
  },
  corrosive(K, s) {
    const R = rnd(61 + s), goo = (x, y, z) => ramp(['#f2ffb0', '#b6f03a', '#6fc414', '#3f8a0c'], 0.45 - 0.5 * y), rust = (x, y, z) => mix(s === 1 ? '#3f4640' : '#7a3a18', s === 1 ? '#7f8a78' : '#c87a3a', 0.5 + 0.6 * wob(x, y, z, 8, 3)); for (let i = 0; i < N; i++) {
      const p = K.part('seg' + i).at(WX(i), 0, 0), h = lerp(22, 26, R()) + s;
      if (s < 2) { p.add(s ? lump(1, 0.16, 2.4, i, true) : chip(1, 1, 1, 0.08), s ? 'matte' : 'matte', rust, [0, h * 0.48, 0], s ? [8.6, h * 0.55, 7] : [13.8, h * 0.96, 7.5], [0, 0, 0.05 * (R() - 0.5)]); if (!s) for (const z of [4, -4]) for (const x of [-4.6, 4.6]) for (const y of [3, h - 4]) p.add(ball(1), 'metal', '#b08050', [x, y, z], 1); }
      else if (i % 2 === 0 || s === 3) { p.add(cyl(16), 'metal', '#5b6470', [0, 1.6, 0], [7, 3.2, 6.4]); p.add(cyl(18), 'glass', '#eaffd0', [0, h * 0.52, 0], [6.6, h * 0.9, 6.1]); p.add(cyl(18), 'gloss', goo, [0, h * 0.42, 0], [5.9, h * 0.68, 5.4]); p.add(cyl(16), 'metal', '#5b6470', [0, h, 0], [7, 3, 6.4]); p.add(ring(0.16, TAU, 20), 'metal', '#f2b705', [0, h - 2, 0], 6.9, [PI / 2, 0, 0]); for (let j = 0; j < 5; j++) p.add(ball(1), 'glow', '#f4ff9a', [lerp(-3.5, 3.5, R()), lerp(6, h * 0.7, R()), 4.9 * (j % 2 ? 1 : -1)], lerp(0.5, 1.1, R())); }
      else { p.add(chip(1, 1, 1, 0.1), 'metal', '#6b7480', [0, h * 0.4, 0], [14, h * 0.8, 7]); for (const z of [3.8, -3.8]) { p.add(cone(3), 'matte', '#f2b705', [0, 5, z], [5, 9, 0.6], [0, 0, 0], true); p.add(ball(1), 'matte', '#1c2128', [0, 7.8, z * 1.15], 1.2); } }
      for (let j = 0; j < 3 + s; j++) { const x = lerp(-6, 6, R()), l = lerp(6, 15, R()), z = (j % 2 ? 1 : -1) * (s < 2 ? 4.6 : 6.2); p.add(ball(1), 'gloss', goo, [x, h, z * 0.7], [2.6, 1.7, 2.6]); p.add(ball(1), 'gloss', '#a4e82a', [x, h - l / 2, z], [1.1, l / 2, 1]); p.add(ball(1), 'gloss', '#c8f85a', [x, h - l, z], [1.5, 1.9, 1.4]); }   // it runs down over the front
      p.add(ball(1), 'gloss', goo, [lerp(-3, 3, R()), 0.4, 6], [5, 1, 3.4]); if (s === 3) { p.add(cone(6), 'gloss', (x, y) => ramp(['#3f8a0c', '#8ff01a', '#f2ffb0'], y), [0, h + 1, 0], [2.8, 9, 2.8]); }
    }
  },
  life(K, s) {
    const R = rnd(71 + s), pal = [['#ff5f7a', '#ff9a8a', '#ffd0b8'], ['#d0408c', '#ff7ab4', '#ffd0e4'], ['#d8c8a8', '#f4ead2', '#ffffff'], ['#5a3a20', '#8a6034', '#b08a50']][s], flo = ['#ff5fa2', '#ffd84a', '#ff9ac6', '#b07aff']; for (let i = 0; i < N; i++) {
      const p = K.part('seg' + i).at(WX(i), 0, 0), h = 25 + s;
      if (s < 2) { p.add(lump(2, 0.18, 2.6, i), 'matte', (x, y, z) => ramp(pal, 0.4 + 0.4 * y), [0, 6, 0], [8.4, 8, 6.6]);
        for (let j = 0; j < 5; j++) { const a = R() * TAU, l = lerp(12, 20, R()), x = lerp(-4, 4, R()); const b = [x + cos(a) * 3, 6 + l * 0.55, sin(a) * 2], e = [x + cos(a) * 5, 6 + l, sin(a) * 3.4]; p.add(tube([[x, 5, 0], b, e], 1.8, 10, 7, u => 1.15 - 0.35 * u), 'matte', (x2, y) => ramp(pal, y / h)); p.add(ball(1), 'matte', pal[2], e, 2.1); if (j < 3) { const f = [b[0] - 4 * cos(a + 1), b[1] + 5, b[2] + 3 * sin(a)]; p.add(tube([b, [(b[0] + f[0]) / 2, b[1] + 1.6, b[2]], f], 1.3, 8, 6), 'matte', pal[1]); p.add(ball(1), 'matte', pal[2], f, 1.6); } }
        if (s) { p.add(sheet((u, v) => { const a = lerp(-1.2, 1.2, v); return [sin(a) * (3 + 9 * u), 6 + cos(a) * 17 * u, 1.4 * sin(v * 18) * u]; }, 6, 22), 'gloss', (x, y) => ramp(['#8a3ab0', '#e07ae0', '#ffe0ff'], (y - 6) / 17), [0, 0, 4]); p.add(ball(1), 'glow', '#7ff0d8', [lerp(-5, 5, R()), 4, 6.4], 1.3); } }
      if (s === 2) { for (let j = 0; j < 2; j++) { const x = j * 7 - 3.5; for (const z of [1, -1]) p.add(tube([[x, 0, z * 5], [x + 0.5, 12, z * 7], [x, 23, z * 4.6], [x, 29, z * 0.6]], 1.7, 16, 7, u => 1.2 - 0.5 * u), 'gloss', (x2, y) => ramp(pal, y / 29)); } p.add(lump(2, 0.14, 3, i), 'gloss', pal[1], [0, 27.5, 0], [6.8, 3.6, 3.6]); p.add(cone(6), 'gloss', pal[2], [0, 29, 0], [2.4, 7, 2.4]); p.add(lump(2, 0.1, 2, i), 'matte', '#c4486c', [0, 9, 0], [7, 11, 3.6]); p.add(ball(1), 'gloss', pal[0], [0, 1.4, 0], [7.6, 3, 7]); }
      if (s === 3) { for (let j = 0; j < 3; j++) { const x = (j - 1) * 4.6, tw = R() * 6; p.add(tube(Array.from({ length: 7 }, (_, q) => [x + 2.2 * sin(q + tw), q * 4.6, 2.6 * cos(q * 1.1 + tw)]), 2.6, 26, 7, u => 1.2 - 0.45 * u), 'matte', (a, y) => ramp(pal, y / 30 + 0.1)); }
        for (let j = 0; j < 9; j++) p.add(geo('leafy', () => { const g = new SphereGeometry(1, 8, 6); g.scale(1, 0.3, 0.55); return g; }), 'gloss', mix('#2f8a3a', '#a8f07a', R()), [lerp(-7, 7, R()), lerp(8, 31, R()), lerp(4, 6.5, R()) * (j % 2 ? 1 : -1)], lerp(2.4, 3.8, R()), [R() * 3, R() * 6, R() * 3]);
        for (let j = 0; j < 2; j++) { const at = [lerp(-5, 5, R()), lerp(13, 29, R()), j ? 7 : -7], c = flo[(i + j * 2) % 4]; for (let q = 0; q < 6; q++) p.add(ball(1), 'gloss', c, [at[0] + cos(q / 6 * TAU) * 2.4, at[1] + sin(q / 6 * TAU) * 2.4, at[2]], [1.7, 1.7, 0.8]); p.add(ball(1), 'glow', '#fff0a0', [at[0], at[1], at[2] * 1.08], 1.4); } }
    }
  }
};

// ================================================================ reflectors: a pane of polished stuff in a frame of its class, on a foot
const MIRRORS = Object.fromEntries(['thermal', 'fluid', 'structural', 'gas', 'conductive', 'corrosive', 'life'].map(cls => [cls, (K, s) => {
  const R = rnd(hash(cls) + s), p = K.part('frame'), W = 50, H = MIRH, top = H - 4, y0 = 8, mid = (top + y0) / 2, rx = 40, ry = (top - y0) / 2;
  const glass = { thermal: ['#ffd8b0', '#ffb070', '#ffcf5a', '#fff0b0'], fluid: ['#c4ecff', '#dff6ff', '#dfe8f0', '#7fd0ff'], structural: ['#eef2f6', '#dbe2ea', '#f2f6fb', '#ffffff'], gas: ['#e6dcff', '#cfc0ff', '#ffb8f4', '#b8fff0'], conductive: ['#ffc49a', '#f2f5f8', '#ffe08a', '#a8f0ff'], corrosive: ['#dcf0b0', '#c8f07a', '#b0f04a', '#eaff8a'], life: ['#ffe0ea', '#fff4f8', '#ffb8d4', '#c8ffd0'] }[cls][s];
  const round = cls === 'gas' || cls === 'life' || cls === 'fluid', pane = round ? (q, z, k = 1) => p.add(cyl(40), q, glass, [0, mid, z], [rx * k, 1, ry * k], [PI / 2, 0, 0]) : (q, z, k = 1) => p.add(chip(1, 1, 1, 0.06), q, glass, [0, mid, z], [rx * 2 * k, ry * 2 * k, 2]);
  pane('mirror', 0); for (const z of [2.1, -2.1]) for (const x of [-12, -4]) p.add(box(), 'glow', '#ffffff', [x, mid + (x + 8) * 0.2, z * (round ? 0.45 : 0.72)], [x < -8 ? 3.2 : 1.4, ry * 1.1, 0.2], [0, 0, -0.45]);   // light lying across it
  const rim = (mat, col, r, k = 1, sq = 1) => round ? p.add(ring(r, TAU, 56), mat, col, [0, mid, 0], [rx * 1.06 * k, ry * 1.08 * k, rx * sq]) : [[0, y0 - 1, rx * 2 + 10, 0], [0, top + 1, rx * 2 + 10, 0]].forEach(([x, y, l]) => p.add(chip(1, 1, 1, 0.2), mat, col, [x, y, 0], [l * k, r * 60, 8 * sq])) || [-1, 1].forEach(q => p.add(chip(1, 1, 1, 0.2), mat, col, [q * (rx + 2), mid, 0], [r * 60, ry * 2 + 4, 8 * sq]));
  const around = (n, f, k = 1.1) => { for (let i = 0; i < n; i++) { const a = (i + 0.5) / n * TAU, c = cos(a), q = sin(a), m = round ? 1 : 1 / Math.max(Math.abs(c), Math.abs(q)); f([c * rx * k * m * (round ? 1 : 0.98), mid + q * ry * k * m, 0], a, i); } };
  const foot = (mat, col, w = 1) => { p.add(chip(1, 1, 1, 0.2), mat, col, [0, 2.4, 0], [58 * w, 4.8, 17]); for (const q of [-1, 1]) p.add(chip(1, 1, 1, 0.2), mat, col, [q * 30 * w, 6, 0], [8, 9, 11]); };
  if (cls === 'thermal') { foot('matte', '#3a201a'); rim('matte', (x, y, z) => mix('#2f1a16', '#7a3c24', 0.5 + 0.5 * wob(x, y, z, 7)), 0.1); rim('glow', fire(0.45), 0.045, 1.02, 1.12); around(6 + s * 5, (q, a, i) => { if (q[1] > mid - 6) p.add(cone(8), 'flame', (x, y) => fire(0.05 + 0.88 * y), [q[0], q[1] - 1, 0], [3 + s * 0.4, lerp(8, 13, R()) * (0.8 + s * 0.25), 3 + s * 0.4], [0, 0, (a - PI / 2) * 0.35]); }); if (s === 3) around(12, (q, a) => p.add(cone(4), 'metal', '#ffcf5a', q, [2.6, 12, 2.6], [0, 0, a - PI / 2]), 1.14); }
  if (cls === 'fluid') { foot(s === 2 ? 'metal' : 'gloss', s === 2 ? '#8d9db0' : '#2f8fe8'); rim(s === 2 ? 'metal' : 'gloss', (x, y, z) => ramp(['#0f6ad8', '#4fb4ff', '#dff6ff'], 0.5 + 0.4 * y + 0.3 * wob(x, y, z, 8)), 0.09 + 0.01 * s); around(s === 1 ? 14 : 10 + s * 3, (q, a, i) => s === 1 ? p.add(cone(5), 'gloss', (x, y) => mix('#4fb4ff', '#ffffff', y), q, [3, lerp(7, 12, R()), 3], [0, 0, a - PI / 2], true) : p.add(ball(1), 'gloss', i % 2 ? '#dff6ff' : '#58b8ff', q, lerp(1.8, 3.6, R()) + s * 0.3), 1.13); if (s === 3) for (const q of [-1, 1]) p.add(tube([[q * 20, 3, 6], [q * 46, 14, 5], [q * 50, 34, 0], [q * 36, 56, -4], [q * 22, 60, 0]], 3.4, 30, 8, u => 1.2 - 0.8 * u), 'gloss', (x, y) => ramp(['#0f6ad8', '#4fb4ff', '#ffffff'], y / 60)); }
  if (cls === 'structural') { const m = ['#9aa3ad', '#6f7a86', '#aab6c8', '#c9d4e4'][s]; foot('metal', m); rim('metal', (x, y) => mix(m, '#ffffff', 0.2 + 0.4 * y), 0.1 + 0.012 * s); around(8 + s * 2, (q, a) => p.add(cyl(6), 'metal', s > 1 ? '#ffcf6a' : '#dfe5ea', [q[0], q[1], 0], [2.4, 10.5, 2.4], [PI / 2, 0, 0]), 1.05); if (s >= 2) for (const q of [-1, 1]) p.add(chip(1, 1, 1, 0.2), 'metal', '#5b6b86', [q * 47, mid, 0], [6, 26, 13]); if (s === 3) around(10, (q, a) => p.add(ico(0), 'glass', '#dff4ff', q, [3.4, 5.4, 3.4], [0, 0, a - PI / 2], true), 1.16); }
  if (cls === 'gas') { foot('metal', '#7a6cab'); rim(s === 2 ? 'glow' : 'metal', s === 2 ? '#ff7bf2' : '#a99bd8', 0.055); rim('glow', ['#d9ccff', '#ffb080', '#8af4ff', '#8affd0'][s], 0.03, 1.07, 1); around(12 + s * 3, (q, a, i) => p.add(ball(2), 'haze', ramp([['#ffffff', '#c9b6ff'], ['#ffe0c0', '#b080ff'], ['#ff9af4', '#7af0ff'], ['#7affc0', '#8a7aff', '#ff7ad8']][s], (i % 5) / 5), [q[0], q[1], lerp(-3, 3, R())], lerp(6, 10, R())), 1.14); if (s === 3) for (let j = 0; j < 3; j++) p.add(sheet((u, v) => [lerp(-46, 46, u), 58 + j * 3 + v * 12 + 3 * sin(u * 9 + j), 3 * sin(u * 12 + j * 2)], 24, 2), 'haze', (x) => ramp(['#7affc0', '#8a7aff', '#ff7ad8'], (x + 46) / 92)); }
  if (cls === 'conductive') { const m = ['#c8743c', '#c4ccd5', '#f0b52e', '#8fd8f0'][s]; foot('metal', '#3b4250'); rim('metal', (x, y) => mix(m, '#ffffff', 0.15 + 0.35 * y), 0.1); for (const q of [-1, 1]) for (let j = 0; j < 8; j++) p.add(ring(0.2, TAU, 18), 'metal', s === 0 ? '#ffb27a' : '#ffcf7a', [q * 47, 12 + j * 5, 0], 5, [PI / 2, 0, 0]); for (const q of [-1, 1]) p.add(ball(2), 'metal', m, [q * 47, H, 0], 5 + s * 0.4); for (let j = 0; j < 3; j++) { const a = K.part('arc' + j); for (let i = 0; i < 1 + s; i++) a.add(zig([-47, H + 1, 0], [47, H + 1, 0], j * 7 + i, 0.8, 12, 0.05 + 0.012 * i), 'glow', i % 2 ? '#ffffff' : s === 3 ? '#8af0ff' : '#ffe26a'); } if (s === 3) p.add(ball(2), 'aura', '#8af0ff', [0, mid, 0], [54, 40, 10]); }
  if (cls === 'corrosive') { foot('matte', '#4a4a34'); rim('metal', (x, y, z) => mix('#4b5548', '#93a07c', 0.5 + 0.5 * wob(x, y, z, 8)), 0.095); around(9 + s * 3, (q, a, i) => { if (q[1] < mid - 8) return; const l = lerp(5, 16, R()); for (const z of [4.4, -4.4]) { p.add(ball(1), 'gloss', '#a4e82a', [q[0], q[1], z * 0.6], [4, 2.6, 3]); p.add(ball(1), 'gloss', '#8fdc1e', [q[0], q[1] - l / 2, z], [1.4, l / 2, 1.2]); p.add(ball(1), 'gloss', '#d0ff5a', [q[0], q[1] - l, z], [2, 2.5, 1.8]); } }, 1.04); if (s >= 1) around(8, (q, a, i) => p.add(ball(1), i % 2 ? 'glow' : 'glass', '#dcff7a', q, lerp(1.6, 3.4, R())), 1.18); if (s >= 2) for (const q of [-1, 1]) { p.add(cyl(14), 'glass', '#eaffd0', [q * 48, 20, 0], [5.6, 26, 5.6]); p.add(cyl(14), 'gloss', '#8fe01e', [q * 48, 16, 0], [4.8, 17, 4.8]); p.add(cyl(14), 'metal', '#5b6470', [q * 48, 34, 0], [6, 3, 6]); } if (s === 3) around(9, (q, a) => p.add(cone(5), 'glass', '#d0ff5a', q, [4, 14, 4], [0, 0, a - PI / 2], true), 1.1); }
  if (cls === 'life') { foot('matte', s === 3 ? '#6b4a28' : '#d98a9c'); rim(s === 0 || s === 1 ? 'gloss' : 'matte', s === 0 ? (x, y, z) => ramp(['#ffb090', '#ffe0d0', '#ff9ab0'], 0.5 + 0.5 * wob(x, y, z, 9)) : s === 1 ? '#fff0f4' : (x, y, z) => mix('#3f7a30', '#8a6034', 0.5 + 0.6 * wob(x, y, z, 6)), 0.085);
    around([18, 22, 9, 11][s], (q, a, i) => { if (s === 0) p.add(sheet((u, v) => { const b = lerp(-0.7, 0.7, v); return [sin(b) * 9 * u, cos(b) * 11 * u, 0.8 * sin(v * 22) * u]; }, 4, 14), 'gloss', (x, y) => ramp(['#ff8a9c', '#ffd0c0', '#fff4ec'], y / 11), [q[0] * 0.95, mid + (q[1] - mid) * 0.95, 0], 1, [0, 0, a - PI / 2]); else if (s === 1) p.add(ball(2), 'gloss', '#fff4f8', q, 3.6 + (i % 2)); else { const c = s === 2 ? '#ff4f8a' : ['#ff5fa2', '#ffd84a', '#c07aff'][i % 3]; for (let z = -1; z <= 1; z += 2) { for (let j = 0; j < 5; j++) p.add(ball(1), 'gloss', mix(c, '#ffffff', j * 0.06), [q[0] + cos(j / 5 * TAU) * 3, q[1] + sin(j / 5 * TAU) * 3, z * 3.4], [2.8, 2.8, 1.5]); p.add(ball(1), 'glow', '#fff0a0', [q[0], q[1], z * 4.8], 1.7); } for (let j = 0; j < 2; j++) p.add(ball(1), 'gloss', j ? '#6fd05a' : '#3f9a3a', [q[0] + cos(a + 1.2 * (j ? 1 : -1)) * 6, q[1] + sin(a + 1.2 * (j ? 1 : -1)) * 6, 0], [4.4, 2, 2.4], [0, 0, a + 1.2 * (j ? 1 : -1)]); } }, 1.1);
    if (s === 3) p.add(ball(2), 'aura', '#a8ffb0', [0, mid, 0], [56, 42, 9]); }
}]));

// ================================================================ specimens: looking along -z
const eye2 = (p, x, y, z, r, iris = '#1a1020', white = '#ffffff') => { for (const q of [-1, 1]) { p.add(ball(2), 'gloss', white, [q * x, y, z], r); p.add(ball(1), 'gloss', iris, [q * x * 1.06, y + r * 0.22, z - r * 0.55], r * 0.68); p.add(ball(1), 'glow', '#ffffff', [q * x * 1.06 - r * 0.2, y + r * 0.72, z - r * 0.92], r * 0.2); } };
const legs = (K, n, x, z0, dz, len, mat, col, w = 1) => { for (let i = 0; i < n; i++) for (const q of [-1, 1]) K.part(`leg${i}${q < 0 ? 'l' : 'r'}`).at(q * x, len * 0.62, z0 + i * dz).add(tube([[0, 0, 0], [q * len * 0.5, len * 0.28, 0], [q * len * 0.95, -len * 0.62, 0]], 1.05 * w, 10, 6, u => 1.25 - 0.6 * u), mat, col); };
const BEASTS = {
  thermal(K, s) {                     // a worm of basalt rings with fire between them
    const n = 6 + (s > 0) + (s > 2), rock = (x, y, z) => mix('#2a1612', s ? '#6e3420' : '#8a4428', 0.45 + 0.6 * wob(x, y, z, 5));
    for (let i = 0; i < n; i++) { const p = K.part('body' + i), r = i === 0 ? 6.6 : 6.2 * (1 - i / n * 0.62), z = -9 + i * 4.7; p.at(0, r * 0.95, z);
      p.add(ball(2), 'glow', (x, y, z2) => fire(0.3 + 0.5 * Math.abs(z2)), [0, 0, 0], [r * 0.86, r * 0.82, r * 0.86]); p.add(crust(1, 0.12, 0.12, i ? 0.95 : 1, 3 + i), 'matte', rock, [0, 0, 0], [r * 0.96, r * 0.92, i ? 2.7 : r * 0.92]);
      if (s >= 1 && i) p.add(cone(5), s === 3 ? 'metal' : 'matte', s === 3 ? '#ffb84a' : '#3a1c14', [0, r * 0.7, 0], [1.5, 4 + s * 1.2, 1.5], [0.35, 0, 0]); if (s >= 2 && i) p.add(cone(7), 'flame', (x, y) => fire(0.05 + 0.88 * y), [0, r * 0.7, 1.2], [2.6, 7 + s * 1.5, 2.6], [0.4, 0, 0]);
      if (i === 0) { eye2(p, 3.1, 3.2, -4.2, 2.1, '#2a0804', '#ffd84a'); for (const q of [-1, 1]) p.add(tube([[q * 2.6, -1.6, -4.4], [q * 5.4, -1.8, -8.4], [q * 1.4, -2, -11]], 1.3, 12, 6, u => 1.3 - 0.9 * u), 'metal', '#f0c070'); p.add(ball(1), 'glow', '#ffd23f', [0, -1.6, -5.4], [2.2, 1.5, 1.6]);
        if (s >= 1) for (const q of [-1, 1]) p.add(tube([[q * 3.4, 4, 0], [q * 6.4, 8.4, 1.5], [q * (6 + s), 11 + s * 1.6, -1.5]], 1.4, 12, 6, u => 1.25 - 1.0 * u), s > 1 ? 'metal' : 'matte', s > 1 ? '#ffcf6a' : '#e6c8a0'); } }
    if (s === 3) for (const q of [-1, 1]) K.part(q < 0 ? 'wingl' : 'wingr').at(q * 4, 8, -2).add(sheet((u, v) => [q * u * 17, 3 + 8 * sin(u * 2) - 2 * v, -5 + v * (13 - 5 * u) + 2.6 * sin(u * 9)], 9, 5), 'flame', (x) => fire(0.12 + Math.abs(x) / 17 * 0.8)).add(tube([[0, 0, -4], [q * 9, 9, -6], [q * 17, 9, -1]], 0.9, 12, 5), 'matte', '#3a1c14');
  },
  fluid(K, s) {                       // a little crustacean of clear blue jelly
    const p = K.part('body').at(0, 8, 0), jelly = (x, y, z) => ramp(['#e8faff', '#8fd6ff', '#2f97f0'], 0.5 - 0.45 * y), n = [0, 3, 5, 6][s], long = [1, 1.15, 1.25, 1.35][s];
    p.add(ball(3), 'glass', jelly, [0, 0, -1], [7.4, 7.2, 8.2 * long]); p.add(ball(2), 'gloss', s > 1 ? '#1a6fd8' : '#5ab8ff', [0, -0.6, 0], [4.2, 4, 5.4 * long]); p.add(ball(1), 'glow', '#ff9ab0', [0, 1.6, 2.4], 1.6);
    eye2(p, 3.7, 2.2, -6.6 * long, 2.4, '#061a3a');
    for (let i = 0; i < n; i++) K.part('tail' + i).at(0, 7.4 - i * 0.5, 5 * long + i * 3.4).add(ball(2), s > 1 ? 'gloss' : 'glass', jelly, [0, 0, 0], [6 - i * 0.75, 5.6 - i * 0.7, 2.6]).add(ring(0.12, PI, 18), 'gloss', '#e8faff', [0, 0, 0.8], [6 - i * 0.75, 5.8 - i * 0.7, 5]);
    const f = K.part('fan').at(0, 7 - n * 0.4, 5 * long + Math.max(0.6, n - 0.6) * 3.4); for (const a of [-0.7, 0, 0.7]) f.add(ball(1), 'gloss', '#7cccff', [sin(a) * 5, 0, cos(a) * 4.5], [2.1, 0.7, 4.8], [0, a, 0]);
    for (const q of [-1, 1]) { const a = K.part(q < 0 ? 'antl' : 'antr').at(q * 4, 11, -5 * long); a.add(tube([[0, 0, 0], [q * 6, 5, -4], [q * (12 + s * 2), 3, -5], [q * (17 + s * 3), 6, 0]], 0.95, 18, 6, u => 1.3 - 0.95 * u), 'gloss', '#bfeaff'); for (let i = 0; i < 4; i++) a.add(cone(5), 'gloss', '#e8faff', [q * (5 + i * 3), 4.4 - i * 0.2, -4.4], [0.5, 4, 0.5], [0.7, 0, 0]); }
    legs(K, 2 + s, 4.4, -4, 3, 6, 'gloss', '#4fb0ff', 0.85);
    if (s >= 2) for (let i = 0; i < 4 + s; i++) p.add(cone(4), 'gloss', (x, y) => mix('#2f97f0', '#ffffff', y), [0, 6.2, -5 + i * 2.4], [1.2, 4 + s, 1.6], [0.4, 0, 0]);
    if (s === 3) { for (const q of [-1, 1]) K.part(q < 0 ? 'wingl' : 'wingr').at(q * 6, 9, -2).add(sheet((u, v) => [q * u * 13, 4 * sin(u * 2.4), -5 + v * (13 - 6 * u)], 8, 4), 'glass', (x) => ramp(['#1f8ef0', '#bff0ff'], Math.abs(x) / 13)); p.add(ball(2), 'aura', '#7fd8ff', [0, 0, 0], 14); }
  },
  structural(K, s) {                  // a pill bug of stone, then beetles of iron and steel
    const mat = s ? 'metal' : 'matte', c0 = ['#7d6c58', '#4b4a52', '#7f8a96', '#aab6c8'][s], c1 = ['#c4b094', '#8d8b98', '#d6dde4', '#f4f8fc'][s], p = K.part('body').at(0, 0, 0), sh = (x, y, z) => mix(c0, c1, 0.4 + 0.5 * y + (s ? 0 : 0.3 * wob(x, y, z, 5)));
    if (s === 0) for (let i = 0; i < 7; i++) { const u = (i - 3) / 3.6, r = Math.sqrt(1 - u * u); p.add(ball(2), mat, sh, [0, 4.4, u * 11], [8.6 * r + 1.4, 8 * r + 1, 3.1]); }
    else { p.add(ball(3), mat, sh, [0, 5, 4], [9.6 + s * 0.4, 8 + s * 0.4, 10.6]); p.add(ball(2), mat, sh, [0, 5, -6.6], [7.6, 6, 4.6]); p.add(box(), 'matte', '#23272d', [0, 9.4 + s * 0.4, 4], [0.7, 7.6, 20]); if (s === 1) for (const q of spread(26, 1, 2)) if (q[1] > 0.1) p.add(ball(1), 'metal', '#a9a6b8', [q[0] * 9.6, 5 + q[1] * 8.2, 4 + q[2] * 10.4], 1.25); if (s >= 2) for (const q of [-1, 1]) { p.add(ring(0.08, PI, 24), 'metal', s === 3 ? '#ffc94a' : '#4b5563', [q * 1.2, 5, 4], [9.4, 8.8, 9], [0, PI / 2 + q * 0.5, 0]); for (let i = 0; i < 3; i++) p.add(ball(1), 'metal', s === 3 ? '#ffe28a' : '#eef2f5', [q * (4.4 + i), 11.6 - i * 1.7, i * 4], 0.95); } }
    const h = K.part('head').at(0, 4.6, s ? -10.6 : -10.8); h.add(ball(2), mat, sh, [0, 0, 0], [5, 4.2, 3.8]); eye2(h, 3.1, 2.2, -1.7, 1.9, '#14100c', s === 3 ? '#8ae6ff' : '#ffffff');
    if (s) h.add(tube([[0, 1, -2], [0, 2.4, -7 - s], [0, 7 + s, -10 - s * 1.5]], 1.7, 14, 7, u => 1.35 - 0.85 * u), 'metal', s === 3 ? '#ffcf5a' : c1); if (s >= 2) for (const q of [-1, 1]) h.add(tube([[q * 3, 0, -2], [q * 6.4, 0.5, -7], [q * 2.4, 0.6, -11.5]], 1.4, 12, 6, u => 1.3 - 0.85 * u), 'metal', s === 3 ? '#ffcf5a' : '#4b5563'); if (!s) for (const q of [-1, 1]) h.add(tube([[q * 2, 1.4, -2.6], [q * 4.4, 4.6, -6], [q * 7, 4, -8.4]], 0.6, 10, 5), 'matte', '#5a4a3a');
    if (s === 3) for (let i = 0; i < 4; i++) p.add(cone(4), 'metal', '#ffcf5a', [0, 12.6 - i * 0.6, -2 + i * 4], [1.5, 5.4 - i * 0.5, 1.9], [0.4, 0, 0]);
    legs(K, s ? 3 : 5, s ? 7.6 : 7.2, s ? -5.4 : -7, s ? 6 : 3.5, s ? 7.4 : 4.6, mat, s ? '#3b4250' : '#6b5a48', s ? 1.35 : 0.9);
  },
  gas(K, s) {                         // a moth with wings of smoke
    const pal = [['#ffffff', '#dcd2ff', '#a98bff'], ['#e8dcf0', '#9c88c0', '#54407e'], ['#e0d0ff', '#7a50e8', '#241a60'], ['#ffd0f6', '#d048e0', '#2a1c8a']][s], neon = ['#ffffff', '#ffb080', '#fff08a', '#8af4ff'][s], big = 1 + s * 0.1, p = K.part('body').at(0, 11, 0);
    for (let i = 0; i < 5; i++) p.add(lump(2, 0.1, 5, i), 'matte', ramp(pal, 0.25 + i * 0.13), [0, 0 - i * 0.35, -4 + i * 3.1], [4.2 - i * 0.55, 4 - i * 0.5, 2.8]); p.add(lump(2, 0.14, 6, 4), 'matte', pal[0], [0, 0.6, -5], [5, 4.4, 3.2]);
    p.add(ball(2), 'matte', pal[1], [0, 0.8, -8.2], 3.7); eye2(p, 2.5, 1.8, -9.8, 2, '#1c0f3a', s > 1 ? '#c8f8ff' : '#ffffff'); for (const q of [-1, 1]) { p.add(tube([[q * 1.4, 3.6, -9.4], [q * 4, 7.6, -12], [q * 8, 8.4, -13]], 0.6, 12, 5), 'matte', pal[2]); for (let i = 0; i < 5; i++) p.add(cone(4), 'matte', pal[1], [q * (3 + i * 1.1), 6.4 + i * 0.5, -11.2 - i * 0.35], [0.4, 2.6, 0.4], [-0.7, 0, -q * 0.5]); }
    const wing = (q, r, a0, a1, up) => sheet((u, v) => { const a = lerp(a0, a1, v), R = r * (0.86 + 0.14 * cos(v * PI * 4)) * u; return [q * cos(a) * R, 1.4 * sin(u * 3) + up * u, sin(a) * R]; }, 9, 14);
    for (const q of [-1, 1]) { const w = K.part(q < 0 ? 'wingl' : 'wingr').at(q * 2.4, 12, -3); for (const [r, a0, a1, up] of [[19 * big, -0.95, 0.42, 1], [14 * big, 0.4, 1.4, -0.6]]) { w.add(wing(q, r, a0, a1, up), 'gloss', (x, y, z) => { const d = Math.hypot(x, z) / r; return d > 0.86 ? new Color(neon) : ramp(pal, d * 1.05); }); const a = (a0 + a1) / 2; w.add(ball(2), 'glow', neon, [q * cos(a) * r * 0.62, 2.3 + up * 0.6, sin(a) * r * 0.62], [r * 0.12, 0.5, r * 0.12]); w.add(ball(2), 'gloss', pal[2], [q * cos(a) * r * 0.62, 2.5 + up * 0.6, sin(a) * r * 0.62], [r * 0.06, 0.6, r * 0.06]); } for (let i = 0; i < 3 + s; i++) w.add(ball(2), 'haze', ramp(pal, i / (3 + s)), [q * (9 + 3 * i * 0.7) * big, 0.4, -5 + i * 4.4], 5.4); }
    if (s >= 2) for (let j = 0; j < 3; j++) { const a = K.part('arc' + j); for (const q of [-1, 1]) a.add(zig([q * 4, 13, -4], [q * 19, 15, -8 + j * 6], j * 3 + q, 0.4, 7, 0.09), 'glow', neon); } if (s === 3) p.add(ball(2), 'aura', '#d08aff', [0, 0, 0], 15);
  },
  conductive(K, s) {                  // a ray that swims through the air, charged
    const back = [['#3a3f66', '#5e67a0'], ['#2f3a70', '#5a78d0'], ['#23306a', '#4a86e8'], ['#141c4a', '#3a6ae0']][s], gold = ['#ffc91f', '#ffd84a', '#ffe26a', '#fff2a0'][s], span = 15 + s * 1.6, p = K.part('body').at(0, 9, 0);
    p.add(ball(3), 'gloss', (x, y, z) => mix(back[0], y < -0.2 ? '#f0ecd8' : back[1], 0.4 + 0.5 * Math.abs(y)), [0, 0, -1], [6, 3.6, 11]); eye2(p, 3.7, 2.4, -7.6, 1.8, '#0c1030', gold); for (const q of [-1, 1]) p.add(tube([[q * 2.4, -0.4, -10], [q * 3.6, -0.6, -13.4], [q * 1.8, -0.6, -15]], 1.1, 10, 6, u => 1.2 - 0.7 * u), 'gloss', back[1]);
    for (let i = 0; i < 4 + s; i++) p.add(ball(1), 'glow', gold, [0, 3.5 - i * 0.22, -4.5 + i * 2.7], [1.5 - i * 0.12, 0.7, 0.9]);
    for (const q of [-1, 1]) { const a = K.part(q < 0 ? 'wingl' : 'wingr').at(q * 4, 9, 0), w = (k, dy) => sheet((u, v) => { const e = 1 - u, z0 = -9 + 9 * u ** 1.5, z1 = 9 - 7 * u ** 0.8; return [q * u * span * k, dy * sin(PI * Math.min(1, v)) * e * 2.2 + 1.5 * u * u, lerp(z0, z1, v) * (0.98)]; }, 10, 8);
      a.add(w(1, 1), 'gloss', (x, y, z) => { const u = Math.abs(x) / span, st = Math.abs(sin(u * 9 + z * 0.12)); return st > 0.93 - s * 0.03 ? new Color(gold) : mix(back[0], back[1], u); }); a.add(w(0.99, -0.8), 'gloss', '#efe9d2'); a.add(ball(1), 'glow', s > 1 ? '#8af0ff' : gold, [q * span, 1.6, 0], 1.3 + s * 0.2); for (let i = 0; i < s; i++) a.add(ring(0.24, TAU, 16), 'metal', '#ffb27a', [q * (3 + i * 3.4), 1.2, 0], [3 - i * 0.5, 3 - i * 0.5, 3], [0, PI / 2, 0]); }
    for (let i = 0; i < 5; i++) K.part('tail' + i).at(0, 9, 9 + i * 3.6).add(cyl(8, 0.8), 'gloss', i % 2 ? gold : back[1], [0, 0, 0], [1.4 - i * 0.2, 4, 1.4 - i * 0.2], [PI / 2, 0, 0]).add(ball(1), i === 4 ? 'glow' : 'gloss', i === 4 ? (s > 1 ? '#8af0ff' : gold) : back[0], [0, 0, 2], i === 4 ? 1.8 + s * 0.4 : 1.1);
    for (let j = 0; j < 3; j++) { const a = K.part('arc' + j); for (let i = 0; i < 1 + s; i++) { const q = i % 2 ? 1 : -1; a.add(zig([q * 3, 11, -2 + i * 2], [q * span, 11, -4 + i * 3 + j], i * 5 + j * 3, 0.42, 7, 0.1), 'glow', s > 1 ? '#a8f4ff' : '#fff2a0'); } } if (s === 3) p.add(ball(2), 'aura', '#57d8ff', [0, 0, 0], 16);
  },
  corrosive(K, s) {                   // a snail that carries its acid
    const skin = (x, y, z) => ramp(['#eaff9a', '#a8dc3a', '#5f9a18'], 0.45 - 0.45 * y + 0.15 * wob(x, y, z, 6)), p = K.part('body');
    p.add(ball(3), 'gloss', skin, [0, 2.6, 1], [5.8, 3, 14]); p.add(ball(2), 'gloss', skin, [0, 5, -9], [4.6, 5.2, 4.8]); p.add(ball(2), 'gloss', '#c8f05a', [0, 0.7, 2], [7.4, 0.9, 15]);
    for (const q of [-1, 1]) { const e = K.part(q < 0 ? 'stl' : 'str').at(q * 2.2, 8.6, -10.6); e.add(tube([[0, -1, 0], [q * 1.4, 4, -1], [q * 2.4, 7.4, -1.4]], 1.0, 10, 6), 'gloss', '#a8dc3a'); e.add(ball(2), 'gloss', '#ffffff', [q * 2.6, 8.6, -1.6], 2.3); e.add(ball(1), 'gloss', '#16240a', [q * 2.7, 9.3, -3], 1.45); e.add(ball(1), 'glow', '#ffffff', [q * 2.2, 10.2, -3.9], 0.45); p.add(tube([[q * 1.6, 4, -13], [q * 3.2, 3.4, -15.6]], 0.8, 6, 5), 'gloss', '#a8dc3a'); }
    const h = K.part('shell').at(0, 9, 3.5), sh = [['#6b4a22', '#c89a4a'], ['#3f5a2a', '#9ac83a'], ['#2a3a30', '#b6f03a'], ['#1c1428', '#8ff01a']][s]; let a = 0.3, r = 7.6 + s * 0.4, R0 = 0; for (let i = 0; i < 26; i++) { const k = 0.9 ** i, d = 5.2 * k, q = i / 26; h.add(ball(1), 'gloss', (x, y, z) => i % 4 === 3 ? new Color(sh[0]) : mix(sh[1], sh[0], 0.25 + 0.4 * Math.abs(z)), [0, sin(a) * d + 0.6, cos(a) * d], [(4.9 + s * 0.3) * k + 1.3, r * k * 0.72, r * k * 0.72]); a += 0.5; }
    for (const q of [-1, 1]) h.add(ball(2), s >= 2 ? 'glow' : 'gloss', s >= 2 ? '#c8ff3a' : sh[1], [q * (3.6 + s * 0.2), 0.7, 0], [2.6, 3, 3]); if (s >= 2) for (const q of [-1, 1]) h.add(ball(2), 'glass', '#eaffd0', [q * 4, 0.7, 0], [3.4, 4.6, 4.6]);
    if (s >= 1) for (let i = 0; i < 5 + s * 2; i++) { const b = -0.9 + i / (4 + s * 2) * 2.5; h.add(cone(6), s === 3 ? 'metal' : 'gloss', s === 3 ? '#c8d0a0' : (x, y) => mix(sh[0], '#eaffa0', y), [0, cos(b) * 8.4 + 0.6, sin(b) * 8.8], [1.4, 4 + s, 1.4], [b, 0, 0]); } for (let i = 0; i < 4 + s * 2; i++) h.add(ball(1), 'gloss', '#a4f02a', [(i % 2 ? 1 : -1) * 4.6, 4 - (i % 3) * 2.6, -4 + i * 1.6], [0.9, 2, 0.9]);
    if (s === 3) { h.add(ball(2), 'aura', '#c8ff3a', [0, 0, 0], 14); for (const q of [-1, 1]) p.add(tube([[q * 3.4, 3, -11], [q * 6.4, 2, -15], [q * 3, 1.6, -18]], 1.3, 10, 6, u => 1.3 - 0.9 * u), 'gloss', '#eaffa0'); }
  },
  life(K, s) {                        // an axolotl, more of a crown on it each time
    const pal = [['#ffe4ee', '#ffb0cc', '#ff7aa8'], ['#ffd8e8', '#ff8ab8', '#e0508c'], ['#e8d8ff', '#ff8ad0', '#a048c0'], ['#fff0d0', '#ff8ac0', '#8a48e0']][s], skin = (x, y, z) => ramp(pal, 0.35 - 0.3 * y + 0.12 * wob(x, y, z, 5)), gill = ['#ff4f86', '#ff3a7a', '#ff5ae0', '#ffb82e'][s], p = K.part('body').at(0, 6, 0);
    p.add(ball(3), 'gloss', skin, [0, 0, 3], [5.6, 4.9, 8.6]); p.add(ball(2), 'gloss', '#fff0f4', [0, -1.6, 2], [4.8, 3.8, 7.6]);
    const h = K.part('head').at(0, 7, -7.4); h.add(ball(3), 'gloss', skin, [0, 0, 0], [8, 5.4, 6.2]); eye2(h, 5.2, 2.4, -3, 1.6, '#201024', '#201024'); h.add(ring(0.1, PI * 0.8, 20), 'gloss', '#c03a6a', [0, 0.4, -5.7], [2.6, 1.7, 2], [0.2, 0, PI * 1.1]); for (const q of [-1, 1]) h.add(ball(1), 'gloss', '#ff8ab0', [q * 5.4, 0, -4.1], [1.4, 0.9, 0.6]);
    for (const q of [-1, 1]) for (let i = 0; i < 3; i++) { const g = K.part(`gill${i}${q < 0 ? 'l' : 'r'}`, h).at(q * 6.6, 1.6 + i * 1.3, 1.6 + i * 0.6), l = 8.4 + s * 1.3 - i, a = [0.05, 0.6, 1.1][i]; g.add(tube([[0, 0, 0], [q * cos(a) * l * 0.6, sin(a) * l * 0.6, 1], [q * cos(a) * l, sin(a) * l + 1, 3]], 1.15, 12, 6, u => 1.3 - 0.75 * u), 'gloss', gill); for (let j = 1; j < 7; j++) for (const w of [-1, 1]) { const u = j / 7; g.add(ball(1), 'gloss', mix(gill, '#ffffff', 0.15 + 0.3 * u), [q * cos(a + w * 0.26) * l * u, sin(a + w * 0.26) * l * u + u, 0.6 + 2.6 * u], [1.5, 1, 0.8]); } }
    for (let i = 0; i < 4; i++) K.part('tail' + i).at(0, 6, 10 + i * 3.8).add(ball(2), 'gloss', skin, [0, 0, 0], [3.4 - i * 0.6, 3.4 - i * 0.5, 3.2]).add(ball(2), 'glass', pal[1], [0, 0.6, 0.6], [0.9, 6 - Math.abs(i - 1) * 0.8, 3.6]);
    legs(K, 2, 4.6, -1.5, 8.4, 5, 'gloss', pal[1], 1.35);
    if (s >= 1) for (let i = 0; i < 6; i++) p.add(ball(1), s >= 2 ? 'glow' : 'gloss', s >= 2 ? '#a8fff0' : '#fff0f6', [(i % 2 ? 1 : -1) * 2.6, 4.2 - (i > 3 ? 0.5 : 0), -1 + i * 1.7], [1.1, 0.7, 1.1]);
    if (s >= 2) for (let i = 0; i < 5; i++) { const b = (i - 2) * 0.62; for (let j = 0; j < 5; j++) h.add(ball(1), 'gloss', s === 3 ? '#ffd24a' : ['#ff7ab4', '#ffd84a', '#ffffff'][i % 3], [sin(b) * 5 + cos(j / 5 * TAU) * 1.4, 5.4 + cos(b) * 0.7, -1 - cos(b) * 1.4 + sin(j / 5 * TAU) * 1.4], [1.1, 0.7, 1.1]); h.add(ball(1), 'glow', '#fff0a0', [sin(b) * 5, 6 + cos(b) * 0.7, -1 - cos(b) * 1.4], 0.9); }
    if (s === 3) { for (let i = 0; i < 5; i++) { const b = (i - 2) * 0.55; h.add(cone(5), 'metal', '#ffcf3a', [sin(b) * 4.6, 5.4, 0.6 - cos(b) * 2], [1.5, 6.4 - Math.abs(i - 2), 1.5], [0, 0, -b * 0.5]); } h.add(ring(0.16, TAU, 26), 'metal', '#ffcf3a', [0, 5.4, -0.2], [5, 3.4, 5], [PI / 2, 0, 0]); p.add(ball(2), 'aura', '#ffb0e0', [0, 0, 0], 15); }
  }
};

// ================================================================ traps
// n jaws round a middle, each hinged on the floor, R out from it: lying open (open: how far over, radians) they point outward, shut they stand up and lean in over what is caught.
// make(j, i) builds one standing up from its hinge at 0, its outside facing +z
const jaws = (K, n, R, y, open, shut, make, turn = 0) => { for (let i = 0; i < n; i++) { const a = turn + i / n * TAU, h = K.part('hinge' + i).at(sin(a) * R, y, cos(a) * R); h.o.rotation.y = a; const j = K.part('jaw' + i, h); j.o.userData.open = open; j.o.userData.shut = shut; make(j, i); } };
const round = (n, r, f, turn = 0) => { for (let i = 0; i < n; i++) { const a = turn + i / n * TAU; f(sin(a) * r, cos(a) * r, a, i); } };
const TRAPS = {
  thermal(K, s) {                     // a mouth in the ground: a pool of lava in a ring of basalt, with claws of rock round it
    const n = 5 + s, rock = (x, y, z) => mix('#2a1612', s ? '#6e3420' : '#8a4428', 0.45 + 0.6 * wob(x, y, z, 5)), b = K.part('base'), pool = K.part('pool').at(0, 1.6, 0);
    b.add(cyl(26), 'glow', (x, y, z) => fire(0.08 + 0.62 * Math.hypot(x, z)), [0, 0.9, 0], [11, 1.5, 11]); round(11, 11.6, (x, z, a, i) => b.add(lump(1, 0.3, 4, i, true), 'matte', rock, [x, 1.2, z], [3.6, 2.6 + (i % 3) * 0.5, 3.2], [0, a, 0]), 0.2);
    round(5, 5.4, (x, z, a, i) => pool.add(ball(1), 'glow', fire(0.05 + 0.1 * (i % 3)), [x, 0, z], [1.9, 1.1, 1.9])); pool.add(ball(1), 'glow', '#fff6c0', [1, 0.2, -1], [2.6, 1.3, 2.6]);
    jaws(K, n, 11.4, 1.8, 1.32, -0.55, j => { j.add(tube([[0, -1, 0], [0, 5, 1.8], [0, 10.5, 0.6], [0, 14 + s * 0.7, -3.4]], 2.7, 14, 7, u => 1.2 - 1.02 * u), s === 3 ? 'metal' : 'matte', (x, y) => y > 9.5 ? fire(0.75 - 0.075 * (y - 9.5) * 1.6) : s === 3 ? mix('#6a2a12', '#ffb84a', y / 12) : mix('#3a1c14', '#7a3a22', y / 10));
      j.add(cone(6), 'glow', '#ffb02e', [0, 12.6 + s * 0.7, -2.4], [1.1, 3.4, 1.1], [-0.9, 0, 0]); if (s >= 1) j.add(cone(5), 'matte', '#3a1c14', [0, 5, 3.4], [1.3, 4.4, 1.3], [1.2, 0, 0]); if (s >= 2) j.add(cone(7), 'flame', (x, y) => fire(0.05 + 0.88 * y), [0, 6, 2.4], [2.6, 8 + s, 2.6], [0.5, 0, 0]); });
    if (s === 3) { round(9, 9, (x, z) => pool.add(cone(7), 'flame', (x2, y) => fire(0.05 + 0.88 * y), [x, 0, z], [2.4, 6.5, 2.4])); b.add(ball(2), 'aura', '#ffb040', [0, 3, 0], [20, 10, 20]); }
  },
  fluid(K, s) {                       // an anemone: arms of clear blue jelly round a pool
    const n = 7 + s * 2, jelly = (x, y) => ramp(['#2f97f0', '#8fd6ff', '#f2fcff'], y / 15), b = K.part('base'), pool = K.part('pool').at(0, 1.7, 0);
    b.add(cyl(28, 0.86), 'gloss', '#1560b8', [0, 0.9, 0], [13, 1.8, 13]); b.add(cyl(28), 'gloss', (x, y, z) => ramp(['#eafaff', '#4fb8ff', '#0b5fc0'], Math.hypot(x, z)), [0, 1.5, 0], [10.4, 1.2, 10.4]); b.add(ring(0.12, TAU, 30), 'glass', '#d8f4ff', [0, 1.9, 0], 11.6, [PI / 2, 0, 0]);
    for (let q = 0; q < 2 + (s > 1); q++) pool.add(tube(Array.from({ length: 9 }, (_, i) => { const a = q / (2 + (s > 1)) * TAU + i * 0.42, r = 9 - i; return [cos(a) * r, 0.5, sin(a) * r]; }), 0.75, 26, 5, u => 1.2 - 0.8 * u), 'gloss', '#f4fdff');
    jaws(K, n, 10.6, 1.5, 1.22, -0.5, (j, i) => { const w = i % 2 ? 1 : 0.84; j.add(tube([[0, -1, 0], [0.8, 4.4 * w, 1.4], [-0.6, 9 * w, 0.8], [0.2, 13.4 * w + s * 0.6, -3]], 2.0, 16, 7, u => 1.2 - 0.55 * u), s === 3 ? 'gloss' : 'glass', jelly); j.add(tube([[0, -1, 0], [0.8, 4.4 * w, 1.4], [-0.6, 9 * w, 0.8], [0.2, 13 * w + s * 0.6, -2.8]], 0.95, 12, 5), 'gloss', '#5ab8ff'); j.add(ball(2), 'gloss', s > 1 ? '#ff9ad0' : '#eafaff', [0.2, 13.6 * w + s * 0.6, -3.2], 1.9 + s * 0.15);
      if (s >= 2) for (let k = 0; k < 3; k++) j.add(ball(1), 'gloss', '#ffffff', [0, (4 + k * 3) * w, -0.7 - k * 0.2], [1, 1, 0.8]); });
    if (s >= 1) round(8, 13.4, (x, z, a, i) => b.add(ball(1), 'gloss', i % 2 ? '#ffffff' : '#ffc2de', [x, 1, z], 1.5)); if (s === 3) b.add(ball(2), 'aura', '#7fd8ff', [0, 3, 0], [20, 10, 20]);
  },
  structural(K, s) {                  // a steel trap: two half rings of teeth on a spring
    const c0 = ['#7c6a58', '#55565e', '#7f8a96', '#a9b5c8'][s], c1 = ['#c8b498', '#a7a9b4', '#dfe6ec', '#f6f9fc'][s], gold = '#ffc94a', b = K.part('base'), m = (x, y, z) => mix(c0, c1, 0.5 + 0.4 * wob(x, y, z, 3)), R = 15, nt = 7 + s;
    b.add(chip(40, 2, 6, 0.3), 'metal', m, [0, 1.1, 0]); b.add(chip(6, 1.7, 26, 0.3), 'metal', m, [0, 1, 0]); b.add(cyl(26, 0.94), 'metal', s === 3 ? gold : c1, [0, 2.4, 0], [6.6, 1.3, 6.6]); b.add(cyl(26, 0.9), s >= 2 ? 'glow' : 'metal', s === 3 ? '#fff0b0' : s === 2 ? '#8ae6ff' : c0, [0, 3.1, 0], [3.4, 1, 3.4]);
    for (const q of [-1, 1]) { b.add(cyl(14), 'metal', c1, [q * 16.6, 2.6, 0], [2.6, 7.4, 2.6], [PI / 2, 0, 0]); for (let i = 0; i < 4; i++) b.add(ring(0.22, TAU, 16), 'metal', s === 3 ? gold : c0, [q * 16.6, 2.6, -2.7 + i * 1.8], 2.8); b.add(ball(1), 'metal', s ? '#ffffff' : c1, [q * 19.4, 2.2, 0], 1.5); }
    jaws(K, 2, 0.8, 2.6, 1.47, 0.12, j => { j.add(ring(0.085 + s * 0.008, PI, 26), 'metal', m, [0, 0, 0], [R, R * 0.96, R]); for (let i = 0; i < nt; i++) { const a = (i + 0.5) / nt * PI; j.add(cone(4), 'metal', (x, y) => mix(c1, s === 3 ? gold : '#ffffff', y), [cos(a) * R, sin(a) * R * 0.96, 0], [1.75, 5.4 + s * 0.6, 1.75], [-PI / 2, 0, 0]); if (s >= 1) j.add(ball(1), 'metal', s === 3 ? gold : c1, [cos(a) * (R + 1), sin(a) * (R + 0.6), 0.6], 1.15); }
      if (s >= 2) j.add(ring(0.045, PI, 26), s === 3 ? 'glow' : 'metal', s === 3 ? '#8ae6ff' : '#4b5563', [0, 0, 1.3], [R + 0.4, R, R]); });
    if (s >= 2) for (const q of [-1, 1]) b.add(box(), 'metal', s === 3 ? gold : '#4b5563', [0, 1.9, q * 9], [3, 0.7, 5]); if (s === 3) b.add(ball(2), 'aura', '#ffe6a0', [0, 3, 0], [20, 9, 20]);
  },
  gas(K, s) {                         // a cage of smoke: ribs that curl up out of a turning ring of cloud
    const pal = [['#ffffff', '#dcd2ff', '#a98bff'], ['#e8dcf0', '#9c88c0', '#54407e'], ['#e0d0ff', '#7a50e8', '#241a60'], ['#ffd0f6', '#d048e0', '#2a1c8a']][s], neon = ['#ffffff', '#ffb080', '#fff08a', '#8af4ff'][s], n = 6 + s, b = K.part('base'), pool = K.part('pool').at(0, 2, 0);
    b.add(ring(0.17, TAU, 34), 'matte', (x, y, z) => ramp(pal, 0.35 + 0.4 * wob(x, y, z, 5)), [0, 1.8, 0], 11.4, [PI / 2, 0, 0]); round(14, 11.4, (x, z, a, i) => b.add(lump(1, 0.16, 5, i), 'matte', ramp(pal, 0.12 + 0.55 * (i % 4) / 3), [x, 1.8, z], 2.5 + (i % 3) * 0.5));
    round(7, 6, (x, z, a, i) => pool.add(ball(2), 'haze', ramp(pal, i / 7), [x, 0.4, z], [4.8, 2.6, 4.8])); pool.add(ball(2), 'glow', neon, [0, 0, 0], [2.4, 1.2, 2.4]); round(3, 4.4, (x, z) => pool.add(ball(1), 'glow', neon, [x, 0.8, z], 0.9));
    jaws(K, n, 11, 2, 1.25, -0.52, (j, i) => { j.add(tube([[0, -1, 0], [1.6, 4.6, 2], [-1.2, 9.4, 1.4], [0.6, 14.4 + s * 0.6, -3.6]], 1.9, 18, 7, u => 1.25 - 0.95 * u), 'matte', (x, y) => ramp(pal, 0.85 - y / 17)); j.add(ball(1), 'glow', neon, [0.6, 14.2 + s * 0.6, -3.4], 1.15 + s * 0.12); j.add(ball(2), 'haze', pal[1], [0, 7, 1.4], [3.6, 5.4, 3.4]); });
    if (s >= 2) for (let k = 0; k < 3; k++) { const a = K.part('arc' + k); for (let i = 0; i < 2 + s; i++) { const q = (i + k * 0.33) / (2 + s) * TAU; a.add(zig([sin(q) * 11, 2, cos(q) * 11], [sin(q + 1.5) * 9, 9, cos(q + 1.5) * 9], i * 3 + k, 0.4, 7, 0.1), 'glow', neon); } } if (s === 3) b.add(ball(2), 'aura', '#d08aff', [0, 3, 0], [20, 11, 20]);
  },
  conductive(K, s) {                  // a plate of copper coils with prongs that spark across
    const cop = ['#ffb27a', '#ff9a5a', '#ffd84a', '#fff0a0'][s], dark = ['#3a3f66', '#2f3a70', '#23306a', '#141c4a'][s], bolt = s > 1 ? '#a8f4ff' : '#fff2a0', n = 4 + s, b = K.part('base'), pool = K.part('pool').at(0, 2.6, 0);
    b.add(cyl(8, 0.92), 'gloss', dark, [0, 1, 0], [14, 2, 14], [0, PI / 8, 0]); for (let i = 0; i < 3; i++) b.add(ring(0.1, TAU, 34), 'metal', cop, [0, 2.2, 0], 11.4 - i * 2.3, [PI / 2, 0, 0]); round(8, 12.4, (x, z) => b.add(ball(1), 'metal', '#ffffff', [x, 2, z], 0.9), PI / 8);
    pool.add(ball(2), 'glow', bolt, [0, 0, 0], [3, 1.5, 3]); pool.add(ring(0.16, PI * 1.5, 24), 'glow', bolt, [0, 0.2, 0], 5, [PI / 2, 0, 0]);
    jaws(K, n, 12, 2, 1.28, -0.42, j => { j.add(tube([[0, -1, 0], [0, 5, 1.4], [0, 10, 0.6], [0, 13.6 + s * 0.6, -2.6]], 1.45, 14, 7, u => 1.15 - 0.4 * u), 'metal', cop); for (let i = 0; i < 4 + s; i++) j.add(ring(0.3, TAU, 14), 'metal', i % 2 ? '#ffd9b0' : cop, [0, 1.6 + i * 1.35, 0.7 + 0.12 * i], 2.3 - i * 0.12, [PI / 2, 0, 0]); j.add(ball(2), 'glow', bolt, [0, 14.2 + s * 0.6, -3], 1.8 + s * 0.2); j.add(ring(0.2, TAU, 16), 'metal', '#ffffff', [0, 12.4 + s * 0.6, -1.9], 1.9, [PI / 2 - 0.6, 0, 0]); });
    for (let k = 0; k < 3; k++) { const a = K.part('arc' + k); for (let i = 0; i < 2 + s; i++) { const q = (i + k / 3) / (2 + s) * TAU; a.add(zig([sin(q) * 11, 3.4, cos(q) * 11], [sin(q + 2.2) * 10, 4.4 + s, cos(q + 2.2) * 10], i * 5 + k, 0.45, 7, 0.09), 'glow', bolt); } } if (s === 3) b.add(ball(2), 'aura', '#57d8ff', [0, 3, 0], [20, 11, 20]);
  },
  corrosive(K, s) {                   // a pit of acid with slimy teeth round its lip
    const sh = [['#5f9a18', '#c8f05a'], ['#3f7a14', '#a8e83a'], ['#2a4a30', '#b6f03a'], ['#241a34', '#9cff2a']][s], n = 6 + s, skin = (x, y, z) => mix(sh[0], sh[1], 0.4 + 0.5 * y + 0.2 * wob(x, y, z, 5)), b = K.part('base'), pool = K.part('pool').at(0, 2, 0);
    b.add(ring(0.26, TAU, 34), 'gloss', (x, y, z) => mix(sh[0], sh[1], 0.45 - 1.6 * z + 0.25 * wob(x, y, z, 5)), [0, 1.8, 0], 11, [PI / 2, 0, 0]); b.add(cyl(28), 'glow', (x, y, z) => ramp(['#f4ffb0', '#b6f03a', '#5fae10'], Math.hypot(x, z)), [0, 1.5, 0], [9.6, 1.2, 9.6]); round(9, 13.4, (x, z, a, i) => b.add(ball(1), 'gloss', skin, [x, 0.7, z], [2.2 + (i % 3) * 0.6, 1.2, 2.2]));
    round(6, 5.2, (x, z, a, i) => pool.add(ball(2), 'glass', '#eaffa0', [x, 0.5, z], 1.3 + (i % 3) * 0.55)); pool.add(ball(2), 'glass', '#f8ffd0', [0.6, 0.6, 0.4], 2.4);
    jaws(K, n, 10.8, 2, 1.26, -0.5, (j, i) => { j.add(tube([[0, -1, 0], [0, 4.4, 2], [0, 9, 1.2], [0, 12.8 + s * 0.8, -3.2]], 2.8, 14, 8, u => 1.15 - 0.98 * u), s === 3 ? 'metal' : 'gloss', (x, y) => mix(sh[0], y > 8.5 ? '#f6ffd8' : sh[1], y / 11)); if (i % 2) j.add(ball(1), 'gloss', '#c8ff3a', [0, 7.4, -1.6], [0.9, 2.2, 0.9]); if (s >= 1) for (const q of [-1, 1]) j.add(cone(5), 'gloss', '#eaffa0', [q * 2, 5.4, 0.8], [0.9, 3.4, 0.9], [0, 0, -q * 1.1]); if (s >= 2) j.add(ball(2), 'glow', '#c8ff3a', [0, 3.6, 3.6], [1.5, 1.9, 1.1]); });
    if (s === 3) b.add(ball(2), 'aura', '#c8ff3a', [0, 3, 0], [20, 10, 20]);
  },
  life(K, s) {                        // a flytrap: two lobes with lashes, on a rosette of leaves
    const leaf = ['#8fe07a', '#5fc85a', '#3aa84a', '#2a8a4a'][s], inn = ['#ffc2d8', '#ff7aa8', '#f0305c', '#d01a7a'][s], R = 13 + s * 0.6, nl = 7 + s * 2, b = K.part('base');
    round(7 + s, 12.4, (x, z, a, i) => b.add(ball(2), 'gloss', (x2, y, z2) => mix(leaf, '#e0ffc0', 0.15 + 0.5 * Math.abs(x2) * (i % 2)), [x * 1.2, 0.5 + (i % 2) * 0.4, z * 1.2], [3.6, 0.7, 6.4], [0, a, 0])); b.add(ball(2), 'gloss', leaf, [0, 1.2, 0], [3.2, 1.8, 3.2]); if (s >= 1) round(3 + s, 15.5, (x, z, a, i) => { for (let j = 0; j < 5; j++) b.add(ball(1), 'gloss', s === 3 ? '#ffd24a' : i % 2 ? '#ffffff' : '#ffb0d0', [x + cos(j / 5 * TAU) * 1.6, 1.8, z + sin(j / 5 * TAU) * 1.6], [1.3, 0.8, 1.3]); b.add(ball(1), 'glow', '#fff0a0', [x, 2.3, z], 1); }, 0.5);
    jaws(K, 2, 0.9, 2.4, 1.06, 0.16, j => { const lobe = (z, k) => sheet((u, v) => { const a = lerp(0.06, PI - 0.06, u), r = v * R * k; return [cos(a) * r, sin(a) * r * 0.98, z + 3.4 * sin(v * PI * 0.72)]; }, 18, 7); j.add(lobe(0.5, 1), 'gloss', (x, y, z) => mix(leaf, '#d8ffb0', Math.hypot(x, y) / R * 0.5)); j.add(lobe(-0.15, 0.97), 'gloss', (x, y) => { const d = Math.hypot(x, y) / R; return mix(inn, d > 0.86 ? '#fff0c0' : mix(inn, '#5a0a2a', 0.5), d > 0.86 ? 0.8 : 0.7 * (1 - d)); });
      for (let i = 0; i < nl; i++) { const a = (i + 0.5) / nl * (PI - 0.2) + 0.1, L = 5.2 + s * 0.6 + (i % 2) * 0.8; j.add(tube([[cos(a) * R, sin(a) * R, 2.4], [cos(a) * (R + L * 0.55), sin(a) * (R + L * 0.55), 1.4], [cos(a) * (R + L), sin(a) * (R + L), -1.8]], 0.85, 8, 5, u => 1.2 - 0.95 * u), s === 3 ? 'metal' : 'gloss', s === 3 ? '#ffd86a' : '#f4ffd8'); }
      for (let i = 0; i < 3; i++) j.add(cone(4), 'gloss', '#fff0f6', [(i - 1) * 4, 5.4 + (i === 1 ? 2 : 0), 2], [0.4, 2.6, 0.4], [-PI / 2, 0, 0]); if (s >= 2) for (let i = 0; i < 5; i++) j.add(ball(1), 'glow', s === 3 ? '#fff0a0' : '#ffb0e0', [(i - 2) * 3.4, 9 - Math.abs(i - 2) * 1.8, 2.4], 0.75); });
    if (s === 3) b.add(ball(2), 'aura', '#ffb0e0', [0, 3, 0], [20, 10, 20]);
  }
};

// ================================================================ how they move
const FORM = { shot: SHOTS, wall: WALLS, mirror: MIRRORS, beast: BEASTS, trap: TRAPS };
const flick = (t, j, n = 3, f = 14) => Math.floor(t * f + hash('' + j) % 5) % n === j;                    // one of a few bolts at a time
const place = (I, t) => { const h = I.hold; h.position.set(t.x || 0, t.z || 0, t.y || 0); h.rotation.set(t.pitch || 0, -(t.yaw || 0), -(t.roll || 0), 'YXZ'); if (t.sc) h.scale.set(...t.sc.map(v => Math.max(1e-3, v))); else h.scale.setScalar(Math.max(1e-3, t.s || 1)); };
const MOVE = {
  shot(P, c, p, D) {
    const go = p.go == null ? 1 : p.go, sp = p.spin == null ? c : p.spin;
    if (P.spin) P.spin.rotation.set(-sp * 3.2 * go - c * 0.5, c * 0.8, 0); if (P.puffs) P.puffs.rotation.set(c * 0.7, c * 0.9, 0); if (P.flames) P.flames.rotation.set(-sp * 1.2 * go, 0, c * 2);
    if (P.tail) { P.tail.visible = go > 0.02; P.tail.scale.set(1, 1, Math.max(0.01, go) * (1 + 0.12 * sin(c * 23))); P.tail.rotation.z = c * 3; } if (P.petals) { P.petals.rotation.z = c * 2.2; P.petals.scale.setScalar(1 + 0.05 * sin(c * 7)); }
    if (P.ringA) P.ringA.rotation.set(c * 2.1, c * 1.3, 0); if (P.ringB) P.ringB.rotation.set(1.2 - c * 1.7, c * 2.3, 0.4); if (P.ringC) P.ringC.rotation.set(0.6, -c * 1.9, c * 1.1); if (P.orbit) P.orbit.rotation.set(0.35 * sin(c), c * 2.6, 0.3); if (P.halo) P.halo.scale.setScalar(1 + 0.06 * sin(c * 9));
  },
  wall(P, c, p, D) { const k = p.k == null ? 1 : p.k; for (let i = 0; i < N; i++) { const o = P['seg' + i]; if (!o) continue; let e = 0; for (const b of p.bites || []) { const x = (p.wx || 0) + WX(i) * (p.len || 100) / 100, d = Math.abs(b[0] - x) - b[2] * 0.6, w = (p.len || 100) / 100 * 9; if (d < w) e = Math.max(e, clamp(1 - d / w, 0, 1) * clamp(b[3] == null ? 0.7 : b[3] / 20, 0, 0.92)); } o.scale.y = Math.max(0.06, (1 - e) * (0.72 + 0.28 * k)); o.rotation.z = (1 - k) * 0.16 * sin(i * 2.7 + 1); o.rotation.x = (1 - k) * 0.12 * sin(i * 1.9); } },
  mirror(P, c, p) { P.frame.rotation.x = 0; },
  trap(P, c, p) {
    const k = p.shut || 0, w = p.chew || 0;
    for (let i = 0; i < 16; i++) { const j = P['jaw' + i]; if (!j) break; const u = j.userData; j.rotation.x = lerp(u.open, u.shut, k) + (1 - k) * 0.05 * sin(c * 2.2 + i * 1.7) + k * (0.05 * sin(c * 9 + i) + w * 0.34 * sin(w * PI)); }
    if (P.pool) { P.pool.rotation.y = c * (0.7 + 2.2 * k); P.pool.position.y = P.pool.userData.y + 0.25 * sin(c * 2.6); }
  },
  beast(P, c, p, D) {
    const g = p.go || 0, w = p.walk == null ? c * 9 : p.walk, ph = w * 0.42, b = p.bite || 0, idle = sin(c * 2.4);
    for (let i = 0; i < 9; i++) { const o = P['body' + i]; if (o) { o.position.x = (g ? 2.4 : 0.9) * sin(ph - i * 0.85) * (i ? 1 : 0.5); o.position.y = o.userData.y + (g ? 1.1 : 0.3) * Math.max(0, sin(ph * 1.0 - i * 0.85 + 1)); o.position.z = o.userData.z - (i === 0 ? b * 5 : 0); } }
    for (let i = 0; i < 6; i++) { const o = P['tail' + i]; if (o) { o.position.x = (0.8 + i * 0.75) * sin((g ? ph : c * 2) - i * 0.6); o.position.y = o.userData.y + 0.4 * i * sin((g ? ph : c * 2) * 0.7 - i * 0.5); } for (const [q, s] of [['l', -1], ['r', 1]]) { const l = P['leg' + i + q]; if (l) { const a = ph * 1.6 + i * 1.7 + (s > 0 ? PI : 0); l.rotation.set(g * 0.55 * sin(a), 0, s * g * 0.28 * Math.max(0, cos(a))); } } }
    for (let i = 0; i < 3; i++) for (const [q, s] of [['l', -1], ['r', 1]]) { const o = P['gill' + i + q] || (P.head && P.head.getObjectByName('gill' + i + q)); if (o) o.rotation.set(0.12 * sin(c * 3 + i), s * 0.2 * sin(c * 2.6 + i), s * 0.14 * sin(c * 3.4 + i * 0.8)); }
    const flap = P.arc0 && P.wingl && P.tail0 ? 0.32 * sin(c * 5 + 0.4) : P.tail0 || P.body0 ? 0.35 * sin(c * 8) : (g ? 0.75 : 0.5) * sin(c * (g ? 17 : 9)) + 0.18; if (P.wingl) { P.wingl.rotation.z = -flap; P.wingr.rotation.z = flap; }
    if (P.head) { P.head.position.z = P.head.userData.z - b * 4; P.head.rotation.set(-0.06 * idle - b * 0.25, 0.1 * sin(c * 1.3), 0); } if (P.body && !P.body0) { P.body.position.y = P.body.userData.y + 0.35 * idle; P.body.position.z = P.body.userData.z - b * (P.head ? 1.5 : 4); }
    if (P.antl) { P.antl.rotation.set(0.2 * sin(c * 4), 0, -0.5 * Math.max(0, sin(c * 5))); P.antr.rotation.set(0.2 * sin(c * 4), 0, 0.5 * Math.max(0, sin(c * 5))); } if (P.stl) { P.stl.rotation.set(0.12 * sin(c * 2), 0, 0.1 * sin(c * 1.7)); P.str.rotation.set(0.12 * sin(c * 2 + 1), 0, 0.1 * sin(c * 1.7 + 2)); } if (P.shell) P.shell.rotation.x = 0.05 * sin(g ? ph : c * 1.6); if (P.fan) P.fan.rotation.x = 0.35 * sin(g ? ph * 1.2 : c * 2);
  }
};
const SIZE = { shot: 1, wall: 11, mirror: 11, beast: 9, trap: 9 };
const TPL = new Map();
function template(id, form, s) {
  const k = id + '-' + s; if (TPL.has(k)) return TPL.get(k);
  const K = new Kit(); FORM[form][id.split('_')[0]](K, s); const root = K.done();
  root.traverse(o => { if (o.name) { o.userData.y = o.position.y; o.userData.z = o.position.z; } }); TPL.set(k, root); return root;
}
export function basic(cls, form, s) {
  const id = cls + '_' + form;
  return {
    lazy: true,                       // (built, and its shaders got ready, only once a fight wants it)
    make() {
      const root = template(id, form, s).clone(true), M = {}, P = {}, arcs = [];
      root.traverse(o => { if (o.isMesh) { const k = o.userData.mat; o.material = M[k] || (M[k] = MK[k]()); if (o.material.uniforms) o.material.uniforms.uK.value = SIZE[form]; if (NOSHADOW.has(k)) o.userData.noshadow = true; } else if (o.name) { P[o.name] = o; if (/^arc\d/.test(o.name)) arcs.push([o, +o.name[3]]); } });
      root.userData = { M: Object.values(M), P, arcs, base: Object.values(M).filter(m => m.emissive) };
      return root;
    },
    pose(I, t) {
      const D = I.root.userData, p = t.pose || t, c = (p.t || 0) + (p.seed || 0); if (form !== 'shot' || t.x != null) place(I, t);
      MOVE[form](D.P, c, p, D);
      for (const [o, j] of D.arcs) o.visible = flick(c, j);
      const f = p.flash || 0, g = p.tint; for (const m of D.M) if (m.uniforms) { m.uniforms.uT.value = c; m.uniforms.uFlash.value = f; } else { const e = f * 0.7 + (m.userData.em || 0); m.emissive.setRGB(e + (g ? g[0] : 0), e + (g ? g[1] : 0), e + (g ? g[2] : 0)); }
    }
  };
}
export const BASICS = {};
for (const cls of Object.keys(SHOTS)) for (const form of Object.keys(FORM)) for (let s = 0; s < 4; s++) BASICS[`${cls}_${form}-${s}`] = basic(cls, form, s);
