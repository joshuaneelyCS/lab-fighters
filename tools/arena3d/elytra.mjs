// The Elytra Shield (the 'elytra' card, 2026-12-22): the owner's own Meshy scarab (source_assets/elytra/elytra.blend), made light by tools/blender/arena_models.py elytra and packed in
// js/arena-models.js, and the bubble it holds up.
//   ELYTRA   the machine: its two wings are cut off at their hinges and moved. Folded, they close up over its back; open, they stand up and lean away up the board, so the battle camera,
//            which looks almost straight down, sees their mother-of-pearl. In the hollow of its crown its core glows
//   DOME     the bubble: clear in the middle, soap colours toward its rim. Where it is hit, plates like a fish's scales light up round the spot and fade
//
// ELYTRA t (index.html's things3d): x, y, z (the floor under it), s (half its width), pose: {open: 0-1 its wings, worn: 0-1 how far it sits on what wears it, hot: 0-1 just hit, left: 0-1 its health, t: its clock (s)}
// DOME t: x, y, z, s (its radius), pose: {open: 0-1 how far it has come up, out: 0-1 how far it has gone, left: 0-1 its health, t: its clock (s), rip: [[which way (radians on the board), how far
//   from its middle (0-1), age (s), how hard (0-1)]...] where it was hit}
import { Mesh, Group, BufferGeometry, Float32BufferAttribute, SphereGeometry, PlaneGeometry, MeshBasicMaterial, ShaderMaterial, AdditiveBlending, Color, SRGBColorSpace, Vector4 } from 'three';

let KIT = null;
function kit(tpl) {                    // the model, taken apart: its body and its two wings, each about its own hinge
  if (KIT) return KIT;
  let m = null; tpl.traverse(o => { if (o.isMesh) m = o; }); m.updateWorldMatrix(true, false);
  const g = m.geometry, P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv, W = g.attributes._part, ix = g.index, J = window.LFArenaModels.facts.elytra, at = [[0, 0, 0], ...J.hinge];
  const cut = k => {
    const [jx, jy, jz] = at[k], map = new Map(), p = [], n = [], u = [], idx = [];
    for (let i = 0; i < ix.count; i += 3) {
      const t = [ix.getX(i), ix.getX(i + 1), ix.getX(i + 2)]; if (!t.some(j => Math.round(W.getX(j)) === k)) continue;   // (a triangle across a hinge is on both sides of it, so there is no gap)
      for (const j of t) { if (!map.has(j)) { map.set(j, p.length / 3); p.push(P.getX(j) - jx, P.getY(j) - jy, P.getZ(j) - jz); n.push(N.getX(j), N.getY(j), N.getZ(j)); u.push(U.getX(j), U.getY(j)); } idx.push(map.get(j)); }
    }
    const q = new BufferGeometry(); q.setAttribute('position', new Float32BufferAttribute(p, 3)); q.setAttribute('normal', new Float32BufferAttribute(n, 3)); q.setAttribute('uv', new Float32BufferAttribute(u, 2)); q.setIndex(idx); return q;
  };
  return KIT = { body: cut(0), wings: [cut(1), cut(2)], at, pit: J.pit, crown: J.crown, mat: m.material, ball: new SphereGeometry(1, 24, 16), flat: new PlaneGeometry(1, 1) };
}
const HALO = `varying vec2 vP; uniform float uK; void main() { float r = length(vP) * 2.0; float a = exp(-r * r * 4.2) * uK * (1.0 - smoothstep(0.7, 1.0, r)); gl_FragColor = vec4(vec3(1.0, 0.62, 0.22) * a, a); }`;
export const ELYTRA = {
  glb: 'elytra',                       // (it is made from this model: tpl)
  make(tpl) {
    const K = kit(tpl), g = new Group(), mat = K.mat.clone(); mat.envMapIntensity = 1.25;
    if (mat.map) { mat.emissiveMap = mat.map; mat.emissive.setScalar(0.16); mat.emissiveIntensity = 1; }   // (its graphite is dark, and it is small in a match)
    const mk = q => { const o = new Mesh(q, mat); o.castShadow = true; o.frustumCulled = false; return o; }, body = mk(K.body);
    const wings = K.wings.map((q, i) => { const o = mk(q); o.position.set(...K.at[i + 1]); o.rotation.order = 'XYZ'; return o; });
    const hot = new MeshBasicMaterial({ color: new Color().setRGB(1, 0.86, 0.55, SRGBColorSpace), toneMapped: false }), core = new Mesh(K.ball, hot); core.position.set(K.pit[0], K.pit[1] + 0.05, K.pit[2]);
    const hm = new ShaderMaterial({ uniforms: { uK: { value: 1 } }, vertexShader: 'varying vec2 vP; void main() { vP = position.xy; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }', fragmentShader: HALO, transparent: true, depthWrite: false, blending: AdditiveBlending, toneMapped: false });
    const halo = new Mesh(K.flat, hm); halo.rotation.x = -Math.PI / 2; halo.position.set(K.crown[0], K.crown[1] + 0.03, K.crown[2]); halo.scale.setScalar(0.95); halo.renderOrder = 3;
    g.add(body, ...wings, core, halo); g.userData = { wings, core, hot, hm }; return g;
  },
  pose(I, t) {
    const D = I.root.userData, p = t.pose || {}, q = p.t || 0, o = p.open == null ? 1 : p.open, h = p.hot || 0, left = p.left == null ? 1 : p.left, worn = p.worn || 0;
    I.hold.position.set(t.x || 0, t.z || 0, t.y || 0); I.hold.scale.setScalar(t.s || 1);
    const beat = Math.sin(q * 2.2) * 0.05 + h * 0.10 * Math.sin(q * 60) + worn * 0.05 * Math.sin(q * 9);   // breathing; shaken by a hit; at work while it is carried
    D.wings.forEach((w, i) => { const s = i ? 1 : -1; w.rotation.set(-0.62 * o, 0, s * (1.15 * (1 - o) - (0.30 + beat) * o)); });   // folded in over its back, or up, out and leaning back
    const low = left < 0.3 ? 0.55 + 0.45 * Math.sin(q * 22) : 1, k = (0.35 + 0.65 * o) * (0.55 + 0.45 * left) * low;
    D.core.scale.setScalar(0.105 * (1 + 0.06 * Math.sin(q * 4) + 0.25 * h)); D.hot.color.setRGB(1, 0.60 + 0.30 * k, 0.18 + 0.44 * k, SRGBColorSpace); D.hm.uniforms.uK.value = k * (0.8 + 0.9 * h);
  }
};

const N = 5;
const VERT = `varying vec3 vS, vN, vV; void main() { vS = position; vec4 w = modelViewMatrix * vec4(position, 1.0); vN = normalize(normalMatrix * normal); vV = normalize(-w.xyz); gl_Position = projectionMatrix * w; }`;
const FRAG = `
precision highp float;
varying vec3 vS, vN, vV; uniform float uT, uOpen, uOut, uLeft; uniform vec4 uRip[${N}];   // where it was hit: which way, how far out, how long ago, how hard
float rnd(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
vec3 soap(float k) { return 0.5 + 0.5 * cos(6.2832 * (k + vec3(0.0, 0.36, 0.68))); }      // the colours of a film of soap
vec4 scale(vec2 p) {                  // one of its scales, each lying over the next row: how far out in it (0-1), its own number, which way down it is
  float row = floor(p.y * 2.0);
  for (int k = 0; k < 3; k++) { float r = row - float(k) + 1.0, sh = 0.5 * mod(r, 2.0); vec2 c = vec2(floor(p.x - sh) + 0.5 + sh, r * 0.5); float d = length(p - c) / 0.60; if (d < 1.0) return vec4(d, rnd(c), (p - c) / 0.6); }
  return vec4(1.0, 0.5, 0.0, 0.0);
}
void main() {
  vec3 s = normalize(vS); float nv = clamp(abs(dot(normalize(vN), normalize(vV))), 0.0, 1.0), rim = pow(1.0 - nv, 2.2);
  float flow = sin(s.x * 3.1 + uT * 0.5 + 1.6 * sin(s.z * 2.7 - uT * 0.37)) * 0.5 + sin(s.z * 4.3 - uT * 0.31 + 1.3 * sin(s.x * 3.9 + s.y * 2.0)) * 0.3;
  vec3 film = mix(vec3(1.0), soap(0.9 * (1.0 - nv) + 0.28 * flow + 0.03 * uT), 0.55);
  float low = uLeft < 0.3 ? 0.62 + 0.38 * sin(uT * 22.0) : 1.0;
  vec3 col = film; float a = (0.035 + 0.075 * smoothstep(0.1, 0.9, flow + 0.4) + 0.62 * rim) * low;
  float edge = smoothstep(0.86, 1.0, 1.0 - nv); col = mix(col, vec3(1.0), 0.55 * edge); a += 0.25 * edge;
  vec3 L = normalize(vec3(-0.45, 0.80, -0.40)); float glint = pow(max(dot(s, L), 0.0), 90.0) + 0.5 * pow(max(dot(s, normalize(vec3(0.5, 0.75, 0.42))), 0.0), 220.0); col = mix(col, vec3(1.0), glint); a = max(a, 0.9 * glint);
  for (int i = 0; i < ${N}; i++) { vec4 R = uRip[i]; if (R.z > 0.95) continue;
    vec3 h = vec3(cos(R.x) * R.y, sqrt(max(0.0, 1.0 - R.y * R.y)), sin(R.x) * R.y), tu = normalize(cross(abs(h.y) > 0.98 ? vec3(0.0, 0.0, 1.0) : vec3(0.0, 1.0, 0.0), h)), tv = cross(h, tu);
    float g = acos(clamp(dot(s, h), -1.0, 1.0)), wide = 0.8 + 0.5 * R.w, fade = pow(1.0 - R.z / 0.95, 1.6), front = wide * (0.35 + 0.9 * min(1.0, R.z / 0.22));
    float on = (1.0 - smoothstep(front * 0.45, front, g)) * fade; if (dot(s, h) < 0.0) on = 0.0;
    vec4 q = scale(vec2(dot(s, tu), dot(s, tv)) * 5.2); float line = smoothstep(0.80, 0.97, q.x), lit = on * (0.55 + 0.45 * q.y);
    vec3 pl = mix(soap(q.y * 0.8 + 0.5 * q.x + 0.4 * g), vec3(1.0), 0.35 + 0.5 * line); float pa = lit * (0.42 + 0.30 * (1.0 - q.x) + 0.55 * line);
    float ring = exp(-pow((g - front) / 0.05, 2.0)) * fade * R.w, heart = exp(-g * g / 0.012) * exp(-7.0 * R.z);
    col = mix(col, pl, clamp(pa * 1.6, 0.0, 1.0)); col = mix(col, vec3(1.0, 0.96, 0.86), clamp(ring + heart, 0.0, 1.0)); a = clamp(a + pa + 0.6 * ring + heart, 0.0, 0.95); }
  float up = 1.0 - smoothstep(0.92, 1.02, s.y / max(0.02, uOpen) * 0.98); if (uOpen < 1.0) { float w = exp(-abs(s.y - uOpen) / 0.05); col = mix(col, vec3(1.0, 0.92, 0.70), w); a = max(a * up, 0.9 * w * step(s.y, uOpen + 0.08)); }   // it closes over from the floor up
  if (uOut > 0.0) { vec4 q = scale(vec2(atan(s.z, s.x) * 3.2, s.y * 5.0)); a *= step(uOut * 1.1, q.y + 0.15); a = mix(a, 0.75 * (1.0 - q.x * 0.5), 0.6 * (1.0 - uOut)) * (1.0 - uOut) * step(uOut * 1.1, q.y + 0.15); }   // it comes apart in scales
  if (a < 0.004) discard;
  gl_FragColor = vec4(col, min(a, 0.95));
}`;
let BALL = null;
export const DOME = {
  make() {
    const U = { uT: { value: 0 }, uOpen: { value: 1 }, uOut: { value: 0 }, uLeft: { value: 1 }, uRip: { value: Array.from({ length: N }, () => new Vector4(0, 0, 9, 0)) } };
    const m = new Mesh(BALL || (BALL = new SphereGeometry(1, 48, 18, 0, Math.PI * 2, 0, Math.PI / 2)), new ShaderMaterial({ uniforms: U, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false, toneMapped: false }));
    m.frustumCulled = false; m.renderOrder = 7; const g = new Group(); g.add(m); g.userData = { U }; return g;
  },
  pose(I, t) {
    const U = I.root.userData.U, p = t.pose || {}, k = 1 + 0.22 * (p.out || 0);
    I.hold.position.set(t.x || 0, t.z || 0, t.y || 0); I.hold.rotation.set(0, 0, 0); I.hold.scale.setScalar((t.s || 1) * k);
    U.uT.value = (p.t || 0) % 600; U.uOpen.value = p.open == null ? 1 : p.open; U.uOut.value = p.out || 0; U.uLeft.value = p.left == null ? 1 : p.left;
    const R = p.rip || []; for (let i = 0; i < N; i++) { const q = R[i]; if (q) U.uRip.value[i].set(q[0], Math.min(1, q[1]), q[2], q[3]); else U.uRip.value[i].z = 9; }
  }
};
