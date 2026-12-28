// The eight classes' auras (js/core/classes.js): what is in the air round a robot of each class, as light and as things in the 3D scene.
//   kinetic: shards of force hanging in the air, knocked outward by each shock that leaves the robot     fluid: ribbons of water going round it, drops along them
//   thermal: flames licking up round its feet, embers going up      cryogenic: cold mist and frost at its feet, spikes of ice, snow falling
//   biotic: leaves carried round and up, pollen, sprouts at its feet     reactive: a puddle that bubbles, bubbles rising and popping, green fumes
//   charge: arcs crawling over it, sparks      mineral: cut crystals going slowly round, more of them grown out of the floor, gold dust
//
// In the arena each is a model like any other, 'aura-<class>' (MADE in arena3d.mjs, built the first time it is wanted: LFArena3D.readyFor). As a thing:
//   {key, m: 'aura-thermal', x, y, z (the top of the platform), s (as the robot's), k: how strong, 0-1, flare: 0-1 as it bursts out, big: its small parts drawn larger, for a robot seen small}
// Its own units are the robot's (50 tall), its foot at 0. Everything moves in the shaders, from the one clock (TIME): nothing is sent up to the GPU from frame to frame but a few numbers.
// Light is drawn premultiplied, as in fx.mjs: what has no alpha brightens what is behind it.
import {
  Mesh, Group, BufferGeometry, BufferAttribute, InstancedBufferGeometry, InstancedBufferAttribute, ShaderMaterial, PlaneGeometry, OctahedronGeometry, CylinderGeometry,
  CustomBlending, AddEquation, OneFactor, OneMinusSrcAlphaFactor, DoubleSide, FrontSide, Vector3
} from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const hex = h => new Vector3(parseInt(h.slice(1, 3), 16) / 255, parseInt(h.slice(3, 5), 16) / 255, parseInt(h.slice(5, 7), 16) / 255);

// ---------------------------------------------------------------- what the shaders share
const VS = /* glsl */`
attribute vec4 aS; attribute float aI;
uniform float uT, uK, uF, uBig; uniform vec3 uC, uH;
varying vec2 vU; varying vec4 vS; varying float vA; varying float vI; varying vec3 vN; varying vec3 vP;
#define TAU 6.2831853
float h1(float n) { return fract(sin(n * 91.3458 + 1.7) * 47453.5453); }
mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
float unit() { return length(modelViewMatrix[0].xyz); }        // how big one of its units is out in the scene
vec4 face(vec3 c, vec2 o) { vec4 m = modelViewMatrix * vec4(c, 1.0); m.xy += o * unit(); vP = m.xyz; return projectionMatrix * m; }          // a sprite: it faces the camera
vec4 rise(vec3 c, vec2 o) {            // a sprite that stands up (a flame): seen from high above it still stretches up the picture, a little
  vec4 m = modelViewMatrix * vec4(c, 1.0); vec3 u = normalize(mat3(modelViewMatrix) * vec3(0.0, 1.0, 0.0)); float l = length(u.xy); vec2 d = l > 1e-3 ? u.xy / l : vec2(0.0, 1.0);
  m.xyz += vec3(d * max(l, 0.62) * o.y + vec2(d.y, -d.x) * o.x, u.z * o.y) * unit(); vP = m.xyz; return projectionMatrix * m;
}
vec4 solid(vec3 p) { vec4 m = modelViewMatrix * vec4(p, 1.0); vP = m.xyz; return projectionMatrix * m; }
float clear(float a, float y) { return 1.0 - smoothstep(0.35, 0.72, sin(a)) * smoothstep(23.0, 31.0, y); }      // nothing solid drifts across its visor
float show(float i) { return smoothstep(i * 0.75, i * 0.75 + 0.25, uK); }      // a weaker aura has fewer of them
`;
const FS = /* glsl */`
uniform float uT, uK, uF, uBig; uniform vec3 uC, uH;
varying vec2 vU; varying vec4 vS; varying float vA; varying float vI; varying vec3 vN; varying vec3 vP;
#define TAU 6.2831853
float lfH(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float lfN(vec2 p) { vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  return mix(mix(lfH(i), lfH(i + vec2(1.0, 0.0)), u.x), mix(lfH(i + vec2(0.0, 1.0)), lfH(i + vec2(1.0, 1.0)), u.x), u.y); }
float lfF(vec2 p) { return 0.5 * lfN(p) + 0.25 * lfN(p * 2.03 + 17.1) + 0.125 * lfN(p * 4.01 + 41.7); }
vec3 flat3() { vec3 n = normalize(cross(dFdx(vP), dFdy(vP))); return n.z < 0.0 ? -n : n; }      // a cut face's own way
const vec3 SUN = vec3(-0.46, 0.70, 0.55);
vec3 cut(vec3 body, vec3 deep, float gloss) {                  // a face of something cut and clear: lit, a light bounced about inside it, its edge bright, a flash as it catches the light
  vec3 n = flat3(), v = normalize(-vP); float nv = max(dot(n, v), 0.0), l = max(dot(n, SUN), 0.0); vec3 r = reflect(-v, n);
  float in1 = 0.5 + 0.5 * sin(dot(n, vec3(7.0, 5.0, 9.0)) + vS.x * 20.0), sky = smoothstep(-0.2, 0.9, r.y);
  return mix(deep, body, 0.25 + 0.55 * l + 0.3 * in1) + vec3(1.0) * (pow(max(dot(r, SUN), 0.0), 26.0) * gloss + 0.22 * sky * gloss) + uH * pow(1.0 - nv, 2.5) * 0.5;
}
`;
const LIGHT = { transparent: true, depthWrite: false, depthTest: true, blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, blendSrcAlpha: OneFactor, blendDstAlpha: OneMinusSrcAlphaFactor };

// ---------------------------------------------------------------- shapes
const GEO = new Map(), geo = (k, f) => { if (!GEO.has(k)) GEO.set(k, f()); return GEO.get(k); };
const quad = () => geo('quad', () => new PlaneGeometry(2, 2));                 // -1 to 1 both ways
const strip = (n, m = 1) => geo('strip' + n + '/' + m, () => new PlaneGeometry(1, 1, n, m));   // uv 0 to 1 along and across
const flatOf = g => { const q = g.index ? g.toNonIndexed() : g; for (const k of Object.keys(q.attributes)) if (k !== 'position' && k !== 'uv') q.deleteAttribute(k); return q; };
const crystal = () => geo('crystal', () => {   // a six-sided prism with a point at each end, one end longer: 1 across, 2.6 long, its middle at 0
  const a = new CylinderGeometry(0.44, 0.5, 1.3, 6, 1, true), b = new CylinderGeometry(0, 0.44, 0.75, 6, 1, true), c = new CylinderGeometry(0.5, 0, 0.45, 6, 1, true);
  b.translate(0, 1.025, 0); c.translate(0, -0.875, 0); return mergeGeometries([a, b, c].map(flatOf));
});
const shard = () => geo('shard', () => {       // a sliver of force: a flat, crooked, four-cornered plate with a ridge along it
  const g = new OctahedronGeometry(1, 0), P = g.attributes.position; for (let i = 0; i < P.count; i++) P.setXYZ(i, P.getX(i) * 0.62 + P.getY(i) * 0.16, P.getY(i) * (P.getY(i) > 0 ? 1.5 : 0.9), P.getZ(i) * 0.2); return flatOf(g);
});
const leaf = () => geo('leaf', () => {         // a leaf, bent along its rib and drooping: 1 wide, 2 long, its stem at 0
  const g = new PlaneGeometry(1, 1, 4, 7), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const u = P.getX(i) * 2, v = P.getY(i) + 0.5, w = Math.sin(Math.PI * Math.pow(v, 0.72)) * 0.5 * (1 - 0.15 * v); P.setXYZ(i, u * w, v * 2, Math.abs(u) * 0.2 * w * 2 - v * v * 0.34); } return flatOf(g);
});
const sprout = () => geo('sprout', () => {     // a stem and its two leaves: 1 tall. uv.x: 0 the stem, 1 a leaf
  const paint = (g, k) => { const U = g.attributes.uv; for (let i = 0; i < U.count; i++) U.setX(i, k); return g; }, stem = new CylinderGeometry(0.035, 0.055, 1, 5, 3, true); stem.translate(0, 0.5, 0);
  const L = [1, -1].map(s => { const g = leaf().clone(); g.scale(0.34, 0.3, 0.34); g.rotateX(1.05); g.rotateY(s * Math.PI / 2); g.translate(0, 0.97, 0); return paint(g, 1); });
  return mergeGeometries([paint(flatOf(stem), 0), ...L]);
});
function many(base, n, seed) {                 // n of a shape, each with four numbers of its own (aS) and its place in the row (aI: 0 to 1)
  const g = new InstancedBufferGeometry(); if (base.index) g.setIndex(base.index); for (const k in base.attributes) g.setAttribute(k, base.attributes[k]);
  let s = seed * 7919 + 13; const rnd = () => (s = (s * 9301 + 49297) % 233280) / 233280, S = new Float32Array(n * 4), I = new Float32Array(n);
  for (let i = 0; i < n; i++) { for (let j = 0; j < 4; j++) S[i * 4 + j] = rnd(); I[i] = n > 1 ? i / (n - 1) : 0; }
  g.setAttribute('aS', new InstancedBufferAttribute(S, 4)); g.setAttribute('aI', new InstancedBufferAttribute(I, 1)); g.instanceCount = n; return g;
}

// ---------------------------------------------------------------- layers most of them have
const FLOOR = body => ({                       // light (or frost, or a puddle) on the platform round its feet: vU from its middle, 1 at the edge
  shape: quad, n: 1, order: 1, vs: 'vU = position.xy; vA = 1.0; gl_Position = solid(vec3(position.x * R, 0.35, -position.y * R));'.replace(/R/g, '25.0'),
  fs: `float d = length(vU); if (d > 1.0) discard; float edge = 1.0 - smoothstep(0.62, 1.0, d); vec4 o = vec4(0.0); ${body} o += vec4(uC * 0.62, 0.72) * (1.0 - smoothstep(0.5, 0.96, d)) * step(1.2, uBig) * max(0.0, 1.0 - o.a * 1.3); gl_FragColor = o * uK;`   // (small, on a match's pale platform: its colour lies under it too)
});
const SOLID = { side: DoubleSide, transparent: false, depthWrite: true };

const AURAS = {
  // ---------- kinetic: every 2 s a shock leaves it; the shards round it are knocked out and drift back ----------
  kinetic: { main: '#8f5bff', hot: '#dcc8ff', layers: [
    FLOOR(`float pu = fract(uT / 2.0), a = atan(vU.y, vU.x); float cracks = pow(1.0 - abs(sin(a * 3.5 + lfN(vU * 5.0) * 2.6)), 22.0) * smoothstep(0.08, 0.3, d) * edge;
      float g = exp(-d * 3.0) * 0.55 + cracks * (0.25 + 1.1 * exp(-pu * 5.0) + uF); o = vec4(mix(uC, uH, cracks * 0.6) * g, g * 0.35);`),
    { shape: shard, n: 20, order: 2, mat: { ...LIGHT, side: FrontSide, depthWrite: true },
      vs: `float pu = fract(uT / 2.0), hit = exp(-pu * 4.2) * smoothstep(0.0, 0.035, pu), a = aS.x * TAU + uT * 0.22, r = mix(17.0, 25.0, aS.y) + 5.5 * hit * (0.4 + aS.z) + uF * (8.0 + 14.0 * aS.w), y = mix(7.0, 52.0, aI) + 1.4 * sin(uT * 0.9 + aS.w * TAU);
      vec3 p = position * mix(1.9, 4.6, aS.z * aS.z) * (1.0 + 0.25 * hit) * show(aI) * (1.0 - smoothstep(0.35, 0.65, sin(a)) * step(uBig, 1.2)) * uBig; p.xy = rot(aS.w * TAU + uT * 0.3 * (aS.z - 0.5)) * p.xy; p.yz = rot(0.5 * (aS.y - 0.5) + hit * 0.9) * p.yz; p.xz = rot(a + 1.5708) * p.xz;
      vA = hit; gl_Position = solid(p + vec3(cos(a) * r, y, sin(a) * r));`,
      fs: `vec3 c = cut(uC * 1.3 + 0.06, uC * 0.5, 1.0) + uH * (0.08 + vA * 0.6); float e = pow(1.0 - abs(flat3().z), 1.5); float al = 0.72 + 0.28 * e; gl_FragColor = vec4(c * al, al);` },
    { shape: () => strip(22), n: 7, order: 3, mat: { side: DoubleSide },
      vs: `float cy = floor(uT / 2.0), pu = fract(uT / 2.0) * 2.0 - aS.x * 0.22 - floor(aI * 2.99) * 0.12, q = cy * 7.0 + aI * 31.0, l = clamp(pu / 1.05, 0.0, 1.0), ez = 1.0 - (1.0 - l) * (1.0 - l), wide = mix(0.8, 1.5, h1(q + 3.0));
      float a = h1(q) * TAU + (uv.x - 0.5) * wide, r = 10.0 + 21.0 * ez, y = mix(13.0, 42.0, h1(q + 1.0)) + (uv.y - 0.5) * (15.0 - 8.0 * l) + sin((uv.x - 0.5) * 2.4) * (h1(q + 2.0) - 0.5) * 16.0;
      vU = uv; float side = abs((modelViewMatrix * vec4(cos(a), 0.0, sin(a), 0.0)).z) / length((modelViewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz); vA = pu > 0.0 ? 1.25 * pow(1.0 - l, 1.3) * smoothstep(0.0, 0.06, l) * smoothstep(0.12, 0.6, side) * clear(a, y) : 0.0; gl_Position = solid(vec3(cos(a) * r, y, sin(a) * r));`,
      fs: `float ends = pow(sin(3.14159 * vU.x), 0.8), v = abs(vU.y - 0.5) * 2.0, core = exp(-v * v * 60.0), halo = exp(-v * 3.2) * (1.0 - v); vec3 c = uH * core * 1.2 + uC * halo * 0.9; gl_FragColor = vec4(c, halo * 0.2) * ends * vA * (0.4 + 0.6 * uK);` }
  ] },

  // ---------- fluid: three ribbons of water, round and round ----------
  fluid: { main: '#1f8ef0', hot: '#d5f4ff', layers: [
    FLOOR(`vec2 q = vU * 3.4; for (int i = 0; i < 3; i++) { float f = float(i); q += vec2(sin(q.y * 1.7 + uT * 0.9 + f * 2.1), cos(q.x * 1.5 - uT * 0.7 + f * 1.3)) * 0.45; } float w = pow(1.0 - abs(sin(q.x * 2.0) * sin(q.y * 2.0)), 6.0);
      float g = 0.34 * exp(-d * 1.6) + w * 0.5 * edge; o = vec4(mix(uC, uH, w * 0.7) * g, g * 0.45) * edge;`),
    { shape: () => geo('tube', () => new PlaneGeometry(1, 1, 84, 9)), n: 3, order: 3, mat: { side: FrontSide },
      pre: `vec3 path(float u) { float a = aI * 4.2 + uT * mix(1.05, 0.8, aI) + u * mix(4.6, 5.6, aI), r = mix(20.5, 17.5, aI) + 1.3 * sin(a * 2.0 + uT * 0.7) + uF * 10.0 * u, y0 = aI < 0.3 ? 9.0 : aI < 0.7 ? 21.0 : 34.0; return vec3(cos(a) * r, (aI < 0.7 ? y0 + 4.5 * sin(a + aI * 3.0 + 0.6 + uT * 0.12) : 31.5 - 11.0 * sin(a + 0.25 * sin(uT * 0.4))) + (aI < 0.7 ? 7.0 : 3.0) * (u - 0.5), sin(a) * r); }`,
      vs: `float u = uv.x, v = uv.y * TAU, w = pow(sin(3.14159 * clamp(u, 0.0, 1.0)), 0.7) * mix(0.3, 1.0, u) * show(aI * 0.7) * mix(1.15, 0.85, aI); vec3 c = path(u), t = normalize(path(u + 0.01) - path(u - 0.01)), up = normalize(vec3(0.0, 1.0, 0.0) - t * t.y), o = cross(t, up);
      float rip = 1.0 + 0.22 * sin(u * 34.0 - uT * 5.0 + aI * 5.0) * sin(u * 13.0 + uT * 2.0); float tw = 0.5 * sin(u * 7.0 - uT * 0.9); vec2 e = rot(tw) * (vec2(cos(v) * 1.35, sin(v) * 2.7) * w * rip * mix(1.0, uBig, 0.6)), nn = rot(tw) * vec2(cos(v) * 2.7, sin(v) * 1.35); vec3 n = normalize(o * nn.x + up * nn.y);
      vN = normalize(mat3(modelViewMatrix) * n); vU = uv; vA = min(1.0, w * 3.0); gl_Position = solid(c + o * e.x + up * e.y);`,
      fs: `vec3 n = normalize(vN), v = normalize(-vP); n.xy += (vec2(lfN(vU * vec2(46.0, 7.0) - vec2(uT * 3.0, 0.0)), lfN(vU * vec2(40.0, 6.0) + vec2(9.0 - uT * 2.4, 4.0))) - 0.5) * 0.7; n = normalize(n);
      float nv = clamp(dot(n, v), 0.0, 1.0), f = 0.04 + 0.96 * pow(1.0 - nv, 3.0); vec3 r = reflect(-v, n); float sky = smoothstep(-0.1, 0.95, r.y), sp = pow(max(dot(r, SUN), 0.0), 40.0);
      float cau = pow(1.0 - abs(sin(vU.x * 60.0 - uT * 4.0 + 3.0 * lfN(vU * vec2(24.0, 5.0)))), 5.0); vec3 c = mix(uC * vec3(0.25, 0.6, 0.86), vec3(0.24, 0.74, 1.0), 0.25 + 0.75 * sky) * (1.0 - f) + mix(uC, uH, 0.3 + 0.7 * sky) * f + vec3(1.0) * (sp * 1.5 + smoothstep(0.72, 0.86, sky) * 0.4) + vec3(0.5, 0.85, 1.0) * cau * 0.28; float al = mix(0.62, 0.98, f) * vA; gl_FragColor = vec4(c * al, al);` },
    { shape: quad, n: 20, order: 4,
      vs: `float a = aS.x * TAU + uT * (0.7 + 0.5 * aS.y), r = mix(15.0, 24.0, aS.z) + uF * 14.0 * aS.y; vec3 c = vec3(cos(a) * r, mix(5.0, 50.0, aS.w) + 5.0 * sin(a * 1.3 + aS.y * TAU), sin(a) * r); vU = position.xy; vA = 1.0; gl_Position = face(c, position.xy * mix(0.55, 1.5, aS.y * aS.y) * show(aI) * uBig);`,
      fs: `float d = length(vU); if (d > 1.0) discard; float z = sqrt(1.0 - d * d); vec3 n = vec3(vU, z); float sp = pow(max(dot(n, normalize(vec3(-0.5, 0.65, 0.6))), 0.0), 22.0), rim = pow(d, 3.0), al = 0.45 + 0.5 * rim; al *= 1.0 - smoothstep(0.9, 1.0, d);
      gl_FragColor = vec4((mix(uC * 0.75, uH, 0.25 + 0.55 * smoothstep(0.2, -0.9, vU.y) * d + 0.3 * rim) + vec3(1.0) * sp) * al, al);` }
  ] },

  // ---------- thermal: fire round its feet, higher behind it ----------
  thermal: { main: '#ff5a1c', hot: '#ffe08a', layers: [
    FLOOR(`float n = lfF(vU * 4.0 + vec2(0.0, uT * 0.25)), cr = pow(1.0 - abs(lfN(vU * 7.0) - 0.5) * 2.0, 5.0); float g = exp(-d * 1.7) * (0.55 + 0.5 * n) + cr * 0.35 * edge; o = vec4(mix(vec3(0.95, 0.2, 0.03), uH, cr * 0.5 + 0.35 * n) * g * (1.0 + uF), g * 0.5) * edge;`),
    { shape: quad, n: 22, order: 3,
      vs: `float back = step(0.36, aI), a = back > 0.5 ? mix(3.55, 5.87, fract(aS.x + aI * 3.7)) : mix(0.1, 3.04, aI / 0.34), r = back > 0.5 ? mix(9.0, 16.0, aS.y) : mix(15.0, 18.5, aS.y), fl = 0.85 + 0.15 * sin(uT * (7.0 + 5.0 * aS.z) + aS.w * 30.0);
      float hgt = (back > 0.5 ? mix(24.0, 47.0, aS.z * aS.z + 0.25 * aS.y) : mix(8.0, 15.0, aS.z)) * fl * mix(0.45, 1.0, uK) * (1.0 + 0.55 * uF), wid = (back > 0.5 ? mix(6.0, 9.5, aS.w) : mix(4.2, 6.2, aS.w)) * mix(0.75, 1.0, uK) * mix(1.0, uBig, 0.35);
      vU = vec2(position.x, position.y * 0.5 + 0.5); vS = aS; vA = back > 0.5 ? 1.0 : 0.85; gl_Position = rise(vec3(cos(a) * r, 0.0, sin(a) * r), vec2(position.x * wid, vU.y * hgt - 1.5));`,
      fs: `vec2 p = vU; float t = uT * (1.25 + 0.5 * vS.y), n = lfF(vec2(p.x * 1.5 + vS.x * 19.0, p.y * 2.0 - t * 1.5)) / 0.875, m = lfN(vec2(p.x * 3.4 + vS.w * 31.0, p.y * 4.5 - t * 3.1));
      p.x += (n - 0.5) * 1.25 * p.y + sin(uT * 3.0 + vS.z * 20.0 + p.y * 4.0) * 0.14 * p.y; float w = mix(0.66, 0.05, pow(p.y, 0.75)), top = 1.0 - smoothstep(0.5, 1.0, p.y + (m - 0.5) * 0.65 + (n - 0.5) * 0.4), b = (1.0 - smoothstep(w * 0.2, w, abs(p.x))) * top * smoothstep(0.0, 0.13, p.y);
      float ht = clamp(b * (1.25 - 0.75 * p.y) + (m - 0.5) * 0.35 * b, 0.0, 1.0); vec3 c = mix(vec3(0.62, 0.04, 0.0), vec3(1.0, 0.36, 0.04), smoothstep(0.05, 0.42, ht)); c = mix(c, vec3(1.0, 0.77, 0.2), smoothstep(0.38, 0.72, ht)); c = mix(c, vec3(1.0, 0.97, 0.78), smoothstep(0.74, 1.0, ht));
      float al = smoothstep(0.02, 0.4, b) * vA * smoothstep(0.0, 0.25, uK); gl_FragColor = vec4(c * al * 1.05, al * 0.62);` },
    { shape: quad, n: 30, order: 4,
      vs: `float l = fract(uT * mix(0.22, 0.42, aS.y) + aS.w), a = aS.x * TAU + l * 1.8 + sin(uT + aS.z * 9.0) * 0.3, r = mix(8.0, 21.0, aS.z) + 4.0 * l + uF * 16.0 * l; vec3 c = vec3(cos(a) * r, 2.0 + 62.0 * l * (0.6 + 0.5 * aS.y), sin(a) * r);
      vU = position.xy; vA = smoothstep(0.0, 0.08, l) * (1.0 - smoothstep(0.55, 1.0, l)) * (0.55 + 0.45 * sin(uT * 17.0 + aS.x * 60.0)); gl_Position = face(c, position.xy * mix(0.7, 1.5, aS.z) * (1.0 - 0.5 * l) * show(aI) * uBig);`,
      fs: `float d = length(vU), core = exp(-d * d * 14.0), halo = exp(-d * 3.6) * (1.0 - smoothstep(0.7, 1.0, d)); gl_FragColor = vec4((uH * core * 1.4 + uC * halo) * vA, halo * 0.25 * vA);` }
  ] },

  // ---------- cryogenic: the cold pours off it and lies at its feet ----------
  cryogenic: { main: '#38cdf2', hot: '#f2fdff', layers: [
    FLOOR(`float a = atan(vU.y, vU.x), n = lfF(vU * 6.0), k = 0.0; for (int i = 0; i < 3; i++) { float f = float(i), s = 6.0 + f * 5.0; float x = abs(fract(a / TAU * s + f * 0.37 + n * 0.25) - 0.5) * 2.0; float br = abs(fract((d * (5.0 + f * 2.0)) - x * 1.6) - 0.5) * 2.0; k += (smoothstep(0.93 - 0.06 * f, 1.0, x) + smoothstep(0.86, 1.0, br) * smoothstep(0.35, 0.95, x) * 0.7) * (0.7 - 0.15 * f); }
      float reach = 1.0 - smoothstep(0.66 + 0.26 * lfN(vec2(a * 3.0, 4.0)), 1.0, d + (n - 0.4) * 0.2), tw = pow(lfN(vU * 34.0 + 3.0), 9.0) * (0.5 + 0.5 * sin(uT * 2.0 + lfN(vU * 20.0) * 40.0)); float al = reach * (0.34 + 0.4 * k); o = vec4((mix(uC, uH, 0.55 + 0.4 * k) * al) + uH * tw * 3.0 * reach, al * 0.85);`),
    { shape: crystal, n: 13, order: 2, mat: { ...LIGHT, side: FrontSide, depthWrite: true },
      vs: `float a = aI * TAU * 0.923 + 0.5 * (aS.x - 0.5) + 0.4, r = mix(17.0, 21.5, aS.y) + uF * 3.0, l = mix(3.4, 8.5, aS.z * aS.z) * (1.0 + 0.5 * uF) * mix(0.7, 1.0, uK) * mix(1.0, uBig, 0.4); vec3 p = position * vec3(1.7 + aS.w, l * 0.62, 1.7 + aS.w); p.y += l * 0.35; p.xz = rot(aS.w * 5.0) * p.xz; p.xy = rot(-0.42 - 0.35 * aS.x) * p.xy; p.xz = rot(a) * p.xz;
      vS = aS; vA = clamp(position.y * 0.5 + 0.5, 0.0, 1.0); gl_Position = solid(p + vec3(cos(a) * r, 0.0, sin(a) * r));`,
      fs: `vec3 c = cut(mix(uC, uH, 0.5), uC * vec3(0.28, 0.55, 0.75), 1.1); c = mix(uH, c, 0.35 + 0.65 * vA); float al = 0.86; gl_FragColor = vec4(c * al, al);` },
    { shape: quad, n: 15, order: 3,
      vs: `float l = fract(uT * mix(0.07, 0.12, aS.y) + aS.w), a = aS.x * TAU + uT * 0.12, r = mix(7.0, 27.0, l) + uF * 12.0; vec3 c = vec3(cos(a) * r, 2.6 + 2.4 * aS.z - 1.2 * l, sin(a) * r); vU = rot(aS.z * TAU + uT * 0.1) * position.xy; vS = aS; vA = sin(3.14159 * l) * uK; gl_Position = face(c, position.xy * vec2(1.35, 0.85) * mix(7.0, 12.0, aS.z));`,
      fs: `float d = length(vU), n = lfF(vU * 1.8 + vS.xy * 9.0 + uT * 0.12); float al = (1.0 - smoothstep(0.15, 1.0, d + (n - 0.44) * 0.8)) * vA * 0.3; gl_FragColor = vec4(mix(uC, uH, 0.72) * al, al * 0.8);` },
    { shape: quad, n: 34, order: 4,
      vs: `float l = fract(uT * mix(0.07, 0.13, aS.y) + aS.w), a = aS.x * TAU + l * 2.2, r = mix(11.0, 28.0, aS.z) + 2.0 * sin(uT * 0.8 + aS.x * 20.0); vec3 c = vec3(cos(a) * r, 60.0 * (1.0 - l) + 1.0 + uF * 6.0 * aS.y, sin(a) * r); vU = rot(uT * (aS.y - 0.5) * 1.6 + aS.x * 6.0) * position.xy; vA = smoothstep(0.0, 0.1, l) * (1.0 - smoothstep(0.9, 1.0, l)); vI = aS.z; gl_Position = face(c, position.xy * mix(0.7, 1.75, aS.y * aS.y) * show(aI) * uBig);`,
      fs: `float d = length(vU), a = atan(vU.y, vU.x), s = abs(fract(a / TAU * 6.0) - 0.5) * 2.0, off = (1.0 - s) * d * 1.9; float arm = (1.0 - smoothstep(0.12, 0.3, off)) * (1.0 - smoothstep(0.86, 0.98, d)), tw = (1.0 - smoothstep(0.09, 0.2, abs(abs(d - 0.62) - off * 0.8))) * smoothstep(0.35, 0.0, off - 0.3) * step(d, 0.95), hub = 1.0 - smoothstep(0.16, 0.26, d);
      float k = clamp(arm + tw * 0.8 + hub, 0.0, 1.0) * vA; float glow = exp(-d * 3.5) * 0.4 * vA; gl_FragColor = vec4(uH * k + uC * glow, k * 0.85);` }
  ] },

  // ---------- biotic: a breeze with the garden in it ----------
  biotic: { main: '#23ad58', hot: '#d9ff9a', layers: [
    FLOOR(`float n = lfF(vU * 5.0), m = lfF(vU * 13.0 + 4.0), reach = 1.0 - smoothstep(0.6, 0.97, d + (n - 0.44) * 0.5); vec3 c = mix(vec3(0.05, 0.3, 0.12), vec3(0.38, 0.72, 0.2), smoothstep(0.25, 0.62, m)); float al = reach * 0.78; o = vec4(c * al + uH * 0.16 * exp(-d * 2.0), al);`),
    { shape: sprout, n: 15, order: 0, mat: SOLID,
      vs: `float a = aI * TAU * 0.934 + 0.35 * (aS.x - 0.5), r = mix(15.5, 21.5, aS.y), g = mix(0.55, 1.0, smoothstep(-0.6, 0.6, sin(uT * 0.32 + aS.w * TAU))) * (1.0 + 0.7 * uF), sz = mix(5.0, 10.5, aS.z * aS.z) * g * mix(1.0, uBig, 0.4) * show(aI * 0.6); vec3 p = position; float b = p.y * p.y; p *= sz; p.xz = rot(aS.w * 9.0) * p.xz;
      p.x += b * sz * (0.16 * sin(uT * 1.5 + aS.x * 9.0) + 0.1 * (aS.y - 0.5)); p.z += b * sz * 0.12 * sin(uT * 1.2 + aS.z * 12.0); vU = uv; vS = aS; gl_Position = solid(p + vec3(cos(a) * r, 0.0, sin(a) * r));`,
      fs: `vec3 n = flat3(); float l = 0.45 + 0.6 * max(dot(n, SUN), 0.0) + 0.18 * pow(1.0 - abs(n.z), 2.0); vec3 c = mix(vec3(0.36, 0.62, 0.2), mix(uC * 1.15, vec3(0.62, 0.88, 0.22), vS.x * 0.6 + 0.4 * vU.y), vU.x) * l; gl_FragColor = vec4(c, 1.0);` },
    { shape: leaf, n: 17, order: 2, mat: SOLID,
      vs: `float l = fract(uT * mix(0.055, 0.09, aS.y) + aS.w), a = aS.x * TAU + uT * 0.55 + l * 3.0, r = mix(15.0, 24.0, aS.z) + 2.5 * sin(uT * 0.9 + aS.w * 12.0) + uF * 14.0 * aS.y; float y = 3.0 + 56.0 * l + 2.5 * sin(uT * 1.7 + aS.x * 30.0);
      vec3 p = (position - vec3(0.0, 1.0, 0.0)) * mix(2.2, 3.7, aS.y) * smoothstep(0.0, 0.07, l) * (1.0 - smoothstep(0.9, 1.0, l)) * show(aI) * clear(a, y) * uBig; p.yz = rot(uT * mix(0.8, 1.7, aS.z) + aS.x * 9.0) * p.yz; p.xy = rot(0.7 * sin(uT * 1.3 + aS.w * 8.0)) * p.xy; p.xz = rot(a + uT * 0.5) * p.xz; vU = uv; vS = aS; gl_Position = solid(p + vec3(cos(a) * r, y, sin(a) * r));`,
      fs: `vec3 n = flat3(); float l = 0.78 + 0.5 * max(dot(n, SUN), 0.0), rib = 1.0 - smoothstep(0.02, 0.07, abs(vU.x - 0.5)), vein = smoothstep(0.86, 1.0, abs(fract((vU.y - abs(vU.x - 0.5) * 0.7) * 6.0) - 0.5) * 2.0); vec3 c = mix(uC * 1.15, vS.w > 0.74 ? vec3(1.0, 0.78, 0.2) : vec3(0.62, 0.92, 0.22), vS.w > 0.74 ? 0.9 : 0.15 + vS.x * 0.8); c = mix(c, c * 1.35 + 0.08, max(rib, vein * 0.4)) * l; gl_FragColor = vec4(c, 1.0);` },
    { shape: quad, n: 26, order: 4,
      vs: `float a = aS.x * TAU + uT * mix(-0.3, 0.45, aS.y), r = mix(10.0, 27.0, aS.z); vec3 c = vec3(cos(a) * r + 2.0 * sin(uT * 0.7 + aS.w * 20.0), mix(3.0, 58.0, aS.w) + 4.0 * sin(uT * 0.6 + aS.x * 17.0), sin(a) * r); vU = position.xy; vA = (0.45 + 0.55 * sin(uT * 1.8 + aS.y * 40.0)) * (0.5 + 0.5 * uK); gl_Position = face(c, position.xy * mix(0.8, 1.6, aS.y) * show(aI) * uBig * (1.0 + uF));`,
      fs: `float d = length(vU), core = exp(-d * d * 18.0), halo = exp(-d * 4.0) * (1.0 - smoothstep(0.7, 1.0, d)); gl_FragColor = vec4((uH * core * 1.3 + vec3(0.6, 0.95, 0.25) * halo * 0.7) * max(vA, 0.0), core * 0.4 * max(vA, 0.0));` }
  ] },

  // ---------- reactive: something was spilled and it isn't finished ----------
  reactive: { main: '#a3dc12', hot: '#f0ffa0', layers: [
    FLOOR(`float n = lfF(vU * 3.2 + uT * 0.1), reach = 1.0 - smoothstep(0.7, 0.8, d + (n - 0.44) * 0.42), lip = smoothstep(0.56, 0.72, d + (n - 0.44) * 0.42) * reach; float cell = 0.0; for (int i = 0; i < 5; i++) { float f = float(i), l = fract(uT * (0.3 + 0.07 * f) + f * 0.31); vec2 q = vU - vec2(sin(f * 2.4 + floor(uT * (0.3 + 0.07 * f) + f * 0.31) * 1.9), cos(f * 3.1 + floor(uT * (0.3 + 0.07 * f) + f * 0.31) * 2.7)) * 0.55; float r = 0.13 * l; float e = length(q); cell += (smoothstep(r - 0.035, r, e) - smoothstep(r, r + 0.02, e)) * (1.0 - l); }
      vec3 c = mix(vec3(0.16, 0.34, 0.0), uC, 0.45 + 0.6 * n) + uH * (lip * 0.45 + cell * 0.9); float al = reach * 0.86; o = vec4(c * al * (1.0 + 0.5 * uF), al) + vec4(uC * 0.3 * exp(-d * 1.5) * edge * (1.0 - reach), 0.0);`),
    { shape: quad, n: 9, order: 3,
      vs: `float l = fract(uT * mix(0.09, 0.15, aS.y) + aS.w), a = aS.x * TAU + uT * 0.2 + l, r = mix(11.0, 20.0, aS.z) + 5.0 * l + uF * 12.0; vec3 c = vec3(cos(a) * r, 4.0 + 52.0 * l, sin(a) * r - 3.0); vU = rot(aS.z * 6.0 + uT * 0.25) * position.xy; vS = aS; vA = sin(3.14159 * sqrt(l)) * uK; gl_Position = face(c, position.xy * mix(6.0, 14.0, l) * (0.8 + 0.4 * aS.y));`,
      fs: `float d = length(vU), n = lfF(vU * 1.9 + vS.xy * 9.0 - uT * 0.18); float al = (1.0 - smoothstep(0.1, 1.0, d + (n - 0.44) * 1.1)) * vA * 0.34; gl_FragColor = vec4(mix(uC * 0.75, uH, n * 0.6) * al, al * 0.55);` },
    { shape: quad, n: 30, order: 4,
      vs: `float sp = mix(0.16, 0.34, aS.y), l = fract(uT * sp + aS.w), a = aS.x * TAU + 0.3 * sin(uT * 2.0 + aS.z * 20.0), r = mix(9.0, 21.0, aS.z) + uF * 14.0 * l; float top = mix(18.0, 58.0, aS.x * aS.y + 0.4 * aS.z); vec3 c = vec3(cos(a) * r + 1.2 * sin(uT * 3.1 + aS.w * 30.0), 1.0 + top * l, sin(a) * r);
      vU = position.xy; vA = l; gl_Position = face(c, position.xy * mix(0.9, 2.9, aS.z * aS.y + 0.2 * aS.w) * mix(0.55, 1.0, min(l * 3.0, 1.0)) * (1.0 + 0.6 * smoothstep(0.94, 1.0, l)) * show(aI) * uBig);`,
      fs: `float d = length(vU), pop = smoothstep(0.93, 0.97, vA); if (d > 1.0) discard; float rim = smoothstep(0.62, 0.93, d) * (1.0 - smoothstep(0.94, 1.0, d)), sp = 1.0 - smoothstep(0.12, 0.22, length(vU - vec2(-0.38, 0.42))), low = pow(max(dot(vU, vec2(0.5, -0.6)), 0.0), 2.0) * 0.8;
      float ang = atan(vU.y, vU.x), pk = clamp((vA - 0.95) / 0.05, 0.0, 1.0), bits = pop * smoothstep(0.80, 0.93, abs(sin(ang * 2.5 + 0.6))) * (1.0 - smoothstep(0.05, 0.11, abs(d - 0.5 - 0.42 * pk))) * (1.0 - pk); float body = (1.0 - pop); float al = body * (0.2 + 0.62 * rim) * (1.0 - smoothstep(0.95, 1.0, d)) + bits * 0.9 * (1.0 - smoothstep(0.985, 1.0, vA));
      gl_FragColor = vec4(mix(uC, uH, 0.3 + 0.5 * rim) * al + (vec3(1.0) * sp * 0.95 + uH * low) * body, al);` }
  ] },

  // ---------- charge: it can't hold it all in ----------
  charge: { main: '#ffc91f', hot: '#fffbe0', layers: [
    FLOOR(`float a = atan(vU.y, vU.x), st = floor(uT * 11.0), k = 0.0; for (int i = 0; i < 4; i++) { float f = float(i), b = lfH(vec2(st + f * 3.0, f)) * TAU, w = (lfN(vec2(d * 9.0 + f * 7.0, st)) - 0.5) * 0.9; float x = abs(mod(a - b - w * d + 3.14159, TAU) - 3.14159) * d; k += exp(-x * 46.0) * step(0.35, lfH(vec2(st, f + 9.0))) * smoothstep(0.98, 0.5, d); }
      float g = 0.55 * exp(-d * 2.3); o = vec4(uC * (g + k * 0.8) + uH * k * 0.9, g * 0.35 + k * 0.4) * edge;`),
    { shape: () => strip(18), n: 9, order: 4, mat: { side: DoubleSide },
      pre: `vec3 bolt(float u, float q) { float a0 = h1(q) * TAU, a1 = a0 + mix(-1.5, 1.5, h1(q + 1.0)), y0 = aI < 0.34 ? 0.5 : mix(4.0, 40.0, h1(q + 2.0)), y1 = clamp(y0 + mix(-20.0, 28.0, h1(q + 3.0)), 3.0, 55.0), a = mix(a0, a1, u), y = mix(y0, y1, u), body = mix(16.5, 13.5, smoothstep(10.0, 34.0, y)), r = body + 5.0 * sin(3.14159 * u) * h1(q + 4.0) + uF * 9.0;
      float i = floor(u * 9.0 + 0.001), j = fract(u * 9.0 + 0.001), k = floor(uT * 24.0); vec3 n0 = vec3(h1(q + i + k), h1(q + i + 40.0 + k), h1(q + i + 80.0 + k)) - 0.5, n1 = vec3(h1(q + i + 1.0 + k), h1(q + i + 41.0 + k), h1(q + i + 81.0 + k)) - 0.5; vec3 n = mix(n0, n1, j) * sin(3.14159 * u) * 6.5; return vec3(cos(a) * r, y, sin(a) * r) + n; }`,
      vs: `float per = mix(0.34, 0.8, aS.x), c = uT / per + aS.y, l = fract(c), q = floor(c) * 13.0 + aI * 57.0, on = step(h1(q + 9.0), 0.72 * show(aI * 0.8) + 0.4 * uF) * (1.0 - smoothstep(0.3, 0.62, l)) * (0.65 + 0.35 * h1(floor(uT * 30.0) + aI * 9.0));
      vec3 a = bolt(uv.x, q), b = bolt(min(uv.x + 0.02, 1.0), q), e = bolt(max(uv.x - 0.02, 0.0), q); vec4 m = modelViewMatrix * vec4(a, 1.0); vec2 d = (modelViewMatrix * vec4(b, 1.0)).xy - (modelViewMatrix * vec4(e, 1.0)).xy; d = normalize(d + 1e-5); m.xy += vec2(-d.y, d.x) * (uv.y - 0.5) * 6.2 * uBig * unit(); vP = m.xyz; vU = uv; vA = on; gl_Position = projectionMatrix * m;`,
      fs: `float v = abs(vU.y - 0.5) * 2.0, ends = smoothstep(0.0, 0.12, vU.x) * smoothstep(1.0, 0.82, vU.x), core = exp(-v * v * 110.0), halo = exp(-v * 5.0) * (1.0 - v); gl_FragColor = vec4((uH * core * 1.6 + uC * halo * 1.0) , halo * 0.3) * vA * (0.35 + 0.65 * ends);` },
    { shape: quad, n: 26, order: 4,
      vs: `float per = mix(0.5, 1.1, aS.y), c = uT / per + aS.w, l = fract(c), q = floor(c) * 5.0 + aI * 91.0, a = h1(q) * TAU, v = mix(5.0, 17.0, h1(q + 1.0)) * (1.0 + 1.4 * uF); vec3 p = vec3(cos(a), 0.0, sin(a)) * (13.0 + v * l) + vec3(0.0, mix(10.0, 46.0, h1(q + 2.0)) + 9.0 * l - 30.0 * l * l, 0.0);
      vU = position.xy; vA = (1.0 - l) * step(h1(q + 5.0), 0.75); gl_Position = face(p, position.xy * mix(0.7, 1.5, h1(q + 3.0)) * show(aI) * uBig);`,
      fs: `float d = length(vU), core = exp(-d * d * 18.0), cross4 = exp(-abs(vU.x) * 22.0 - abs(vU.y) * 3.0) + exp(-abs(vU.y) * 22.0 - abs(vU.x) * 3.0), halo = exp(-d * 4.0); float e = 1.0 - smoothstep(0.75, 1.0, d); gl_FragColor = vec4((uH * (core * 1.3 + cross4 * 0.6) + uC * halo * 0.6) * vA * e, halo * 0.2 * vA * e);` }
  ] },

  // ---------- mineral: a slow parade of cut stones ----------
  mineral: { main: '#c9925a', hot: '#fff0cf', layers: [
    FLOOR(`float n = lfF(vU * 9.0), gr = lfN(vU * 60.0), reach = 1.0 - smoothstep(0.55, 0.96, d + (n - 0.44) * 0.5), tw = pow(lfH(floor(vU * 30.0)), 30.0) * pow(0.5 + 0.5 * sin(uT * 1.6 + lfH(floor(vU * 30.0) + 7.0) * 40.0), 6.0); float al = reach * 0.62; o = vec4(mix(uC * 0.5, uC * 1.1, 0.35 * gr + 0.6 * n) * al + uH * (0.22 * exp(-d * 2.4) + tw * 1.4 * reach), al);`),
    { shape: crystal, n: 16, order: 0, mat: { side: FrontSide, transparent: false, depthWrite: true },
      vs: `float cl = floor(aI * 4.99), a = cl / 5.0 * TAU + 0.62 + (aS.x - 0.5) * 0.42, r = 19.0 + (aS.y - 0.5) * 4.0, l = mix(3.0, 9.5, aS.z * aS.z) * (1.0 + 0.55 * uF) * mix(0.75, 1.0, uK) * mix(1.0, uBig, 0.4), w = mix(1.5, 2.8, aS.w); vec3 p = position * vec3(w, l * 0.6, w); p.y += l * 0.3; p.xy = rot((aS.x - 0.5) * 1.1) * p.xy; p.yz = rot((aS.w - 0.5) * 0.9) * p.yz; vS = aS; vA = clamp(position.y * 0.6 + 0.4, 0.0, 1.0); gl_Position = solid(p + vec3(cos(a) * r, 0.0, sin(a) * r));`,
      fs: `vec3 q = vS.x > 0.66 ? vec3(1.0, 0.72, 0.28) : vS.x > 0.33 ? uC * 1.15 : vec3(0.93, 0.80, 0.72); vec3 c = cut(q, q * vec3(0.38, 0.26, 0.2), 0.85) * mix(0.62, 1.0, vA); gl_FragColor = vec4(c, 1.0);` },
    { shape: crystal, n: 11, order: 1, mat: { side: FrontSide, transparent: false, depthWrite: true },
      vs: `float lane = mod(floor(aI * 10.01), 3.0), a = aI * TAU * 2.73 + uT * (0.26 - 0.05 * lane), r = 19.5 + lane * 2.2 + uF * (7.0 + 9.0 * aS.x), y = 12.0 + lane * 15.0 + 3.0 * sin(a + lane) + 1.0 * sin(uT * 0.8 + aS.w * TAU); vec3 p = position * vec3(1.0, 1.05, 1.0) * mix(2.1, 4.3, aS.z) * show(aI * 0.9) * clear(a, y) * uBig; p.xz = rot(uT * 0.45 + aS.x * 9.0) * p.xz; p.xy = rot(0.35 + 0.5 * (aS.y - 0.5)) * p.xy; vS = aS; vA = 1.0; gl_Position = solid(p + vec3(cos(a) * r, y, sin(a) * r));`,
      fs: `vec3 q = vS.y > 0.68 ? vec3(1.0, 0.70, 0.24) : vS.y > 0.4 ? uC * 1.2 : vS.y > 0.2 ? vec3(0.95, 0.52, 0.40) : vec3(0.96, 0.90, 0.80); gl_FragColor = vec4(cut(q, q * vec3(0.4, 0.28, 0.22), 1.0), 1.0);` },
    { shape: quad, n: 24, order: 4,
      vs: `float a = aS.x * TAU + uT * mix(0.08, 0.3, aS.y), r = mix(13.0, 27.0, aS.z); vec3 c = vec3(cos(a) * r, mix(2.0, 57.0, fract(aS.w + uT * 0.012)), sin(a) * r); vU = position.xy; vA = pow(0.5 + 0.5 * sin(uT * mix(1.0, 2.3, aS.y) + aS.w * 50.0), 7.0) * (0.4 + 0.6 * uK); gl_Position = face(c, position.xy * mix(1.2, 2.8, aS.y) * show(aI) * uBig);`,
      fs: `float d = length(vU), st = exp(-abs(vU.x) * 26.0 - abs(vU.y) * 3.4) + exp(-abs(vU.y) * 26.0 - abs(vU.x) * 3.4), core = exp(-d * d * 26.0), e = 1.0 - smoothstep(0.7, 1.0, d); gl_FragColor = vec4((uH * (st + core) + uC * exp(-d * 5.0) * 0.5) * vA * e, core * 0.4 * vA * e);` }
  ] }
};

// ---------------------------------------------------------------- one of them
const LSEED = { kinetic: 3, fluid: 5, thermal: 11, cryogenic: 17, biotic: 23, reactive: 31, charge: 41, mineral: 47 };
export function makeAura(cls, TIME) {
  const A = AURAS[cls], U = { uT: TIME, uK: { value: 1 }, uF: { value: 0 }, uBig: { value: 1 }, uC: { value: hex(A.main) }, uH: { value: hex(A.hot) } }, grp = new Group();
  A.layers.forEach((L, i) => {
    const g = geo(`${cls}/${i}`, () => { const b = many(L.shape(), L.n, LSEED[cls] + i); return b; });
    const m = new Mesh(g, new ShaderMaterial({ ...LIGHT, ...(L.mat || {}), uniforms: U, toneMapped: false, vertexShader: `${VS}${L.pre || ''}\nvoid main() { vS = aS; vI = aI; vA = 1.0; vU = vec2(0.0); vN = vec3(0.0); ${L.vs} }`, fragmentShader: `${FS}\nvoid main() { ${L.fs} }` }));
    if (L.mat && L.mat.transparent === false) m.material.blending = 1;
    m.frustumCulled = false; m.castShadow = m.receiveShadow = false; m.renderOrder = L.order || 0; m.name = `aura:${cls}:${i}`; grp.add(m);
  });
  grp.userData = { U, cls };
  return grp;
}
export const auraKinds = Object.keys(AURAS);
// as models the arena can draw: 'aura-<class>' (TIME: its clock, {value: seconds})
export function auraModels(TIME) {
  return Object.fromEntries(auraKinds.map(cls => ['aura-' + cls, {
    lazy: true, make: () => makeAura(cls, TIME),
    pose(I, t) {
      const U = I.root.userData.U; I.hold.position.set(t.x, t.z || 0, t.y); I.hold.rotation.set(0, 0, 0); I.hold.scale.setScalar(t.s || 1);
      U.uK.value = t.k == null ? 1 : t.k; U.uF.value = t.flare || 0; U.uBig.value = t.big || 1;
    }
  }]));
}
