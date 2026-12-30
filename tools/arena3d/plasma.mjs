// The Plasma Wall (the owner, 2026-12-30: "a wall that when placed near another wall combines and adds to each other's health... an electric type wall... they'll just like morph into one wall. I think
// electricity makes it easy kind of just to bend it through"): two small coils on the floor, and between them a wall of live lightning. Nothing here is a picture: each strand is a line in space, worked out
// afresh every frame along the wall's path, so the wall can be any length and can bend.
//
// t (index.html's things3d): x, y (its middle on the board), pose: {t: its clock (s), seed, path: [[x, y], ...] the line it runs along, from its middle (any number of points), posts: [[x, y, up 0-1], ...] the
// coils, n: how many walls are in it, k: its health 0-1, up: 0-1 how far it has struck across, out: 0-1 how far it has gone out, flash: 0-1 just hit, wild: 0-1 thrown about (as two become one)}
import { Group, Mesh, BufferGeometry, BufferAttribute, DynamicDrawUsage, ShaderMaterial, MeshStandardMaterial, CylinderGeometry, SphereGeometry, TorusGeometry, CustomBlending, OneFactor, OneMinusSrcAlphaFactor, AddEquation, DoubleSide, Color } from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const HIGH = 20, DEEP = 6.5, POSTS = 4, STRANDS = 11, SEG = 48, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), lerp = (a, b, k) => a + (b - a) * k;   // how high the lightning stands, how far to each side of its line it weaves
const rnd = n => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const noise = (x, s) => { const i = Math.floor(x), f = x - i, k = f * f * (3 - 2 * f); return lerp(rnd(i + s * 57), rnd(i + 1 + s * 57), k) * 2 - 1; };   // smooth, -1 to 1
const jag = (x, s) => { const i = Math.floor(x), f = x - i; return lerp(rnd(i + s * 57), rnd(i + 1 + s * 57), f) * 2 - 1; };                              // with corners

const VERT = /* glsl */`
attribute vec3 dir; attribute vec4 look; varying vec2 vUv; varying float vA, vKind;
void main() {              // a ribbon that always faces the eye. look: which edge (-1, 1), half its width, how bright, 0 a strand / 1 the glow they are all in
  vec4 mv = modelViewMatrix * vec4(position, 1.0); vec3 d = (modelViewMatrix * vec4(dir, 0.0)).xyz, n = cross(d, mv.xyz); float l = length(n);
  mv.xyz += (l > 1e-5 ? n / l : vec3(0.0)) * look.x * look.y * length(modelMatrix[0].xyz); vUv = vec2(uv.x, look.x); vA = look.z; vKind = look.w; gl_Position = projectionMatrix * mv;
}`;
const FRAG = /* glsl */`
varying vec2 vUv; varying float vA, vKind; uniform float uT, uFlash;
float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
void main() {
  float v = abs(vUv.y); vec3 rose = vec3(1.0, 0.16, 0.92), deep = vec3(0.42, 0.10, 1.0); vec3 c; float a, add;
  if (vKind > 0.5) {       // the glow they stand in: thick in the middle, streaming along
    float f = n2(vec2(vUv.x * 0.10 - uT * 2.6, vUv.y * 2.2 + uT * 0.7)) * 0.6 + n2(vec2(vUv.x * 0.23 + uT * 3.7, vUv.y * 4.0 - uT)) * 0.4, body = pow(1.0 - v, 1.35);
    a = body * (0.30 + 0.62 * f) * vA; c = mix(deep, rose, clamp(body * 0.7 + f * 0.5, 0.0, 1.0)); add = 0.25;
  } else {                 // a strand: white-hot, in a glow
    float core = (1.0 - smoothstep(0.07, 0.17, v)) * smoothstep(0.15, 0.7, vA), near = exp(-v * v * 22.0), far = pow(1.0 - v, 2.2);
    a = clamp(core + near * 0.8 + far * 0.34, 0.0, 1.0) * vA; c = mix(mix(deep, rose, clamp(near * 1.6 + far * 0.3, 0.0, 1.0)), vec3(1.0, 0.95, 1.0), core); add = 0.35 + 0.4 * core;
  }
  c = mix(c, vec3(1.0), uFlash * 0.7); gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
  gl_FragColor = vec4(c * a, a * (1.0 - 0.45 * add));   // (part of it is light laid over what is behind it, part of it covers that: on a bright floor light alone would be lost)
}`;
const NV = (STRANDS + 1) * (SEG + 1) * 2;
let IDX = null, COIL = null;
const index = () => { if (!IDX) { IDX = new Uint16Array((STRANDS + 1) * SEG * 6); let o = 0; for (let s = STRANDS; s >= 0; s--) for (let i = 0; i < SEG; i++) { const a = (s * (SEG + 1) + i) * 2; IDX.set([a, a + 1, a + 2, a + 2, a + 1, a + 3], o); o += 6; } } return IDX; };   // (the glow first, under the strands)
function coil() {                  // one of its two coils: a foot, a post wound with copper, and the ball the lightning comes off
  if (COIL) return COIL;
  const at = (g, y) => { g.translate(0, y, 0); return g; }, foot = [at(new CylinderGeometry(5.2, 6.4, 2.2, 20), 1.1), at(new CylinderGeometry(3.6, 4.6, 1.6, 20), 3), at(new CylinderGeometry(1.5, 1.9, HIGH - 5, 12), HIGH / 2)];
  const wire = []; for (let i = 0; i < 5; i++) { const g = new TorusGeometry(2.7 - i * 0.16, 0.78, 6, 18); g.rotateX(Math.PI / 2); wire.push(at(g, 5.4 + i * 1.9)); }
  const rim = new TorusGeometry(5.5, 0.62, 6, 26); rim.rotateX(Math.PI / 2);
  return COIL = { foot: mergeGeometries(foot), wire: mergeGeometries(wire), ball: at(new SphereGeometry(3.5, 20, 14), HIGH - 2), rim: at(rim, 2.3) };
}
export const PLASMA = {
  make() {
    const g = new BufferGeometry(), att = (n, size) => { const a = new BufferAttribute(new Float32Array(NV * size), size); a.setUsage(DynamicDrawUsage); g.setAttribute(n, a); return a; };
    const pos = att('position', 3), dir = att('dir', 3), look = att('look', 4), uv = att('uv', 2); g.setIndex(new BufferAttribute(index(), 1));
    const U = { uT: { value: 0 }, uFlash: { value: 0 } }, light = new Mesh(g, new ShaderMaterial({ uniforms: U, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false, side: DoubleSide, blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, toneMapped: false }));
    light.frustumCulled = false; light.renderOrder = 5; light.name = 'plasma:light';
    const root = new Group(), M = { foot: new MeshStandardMaterial({ color: '#3a3358', roughness: 0.34, metalness: 0.75 }), wire: new MeshStandardMaterial({ color: '#ffa07c', roughness: 0.26, metalness: 0.85 }), ball: new MeshStandardMaterial({ color: '#ffb4fb', roughness: 0.2, metalness: 0.1, emissive: '#ff3df0', emissiveIntensity: 1.1 }), rim: new MeshStandardMaterial({ color: '#ff8cf6', roughness: 0.4, metalness: 0, emissive: '#e02cf0', emissiveIntensity: 1 }) };
    const posts = Array.from({ length: POSTS }, () => { const q = new Group(); for (const k in M) { const m = new Mesh(coil()[k], M[k]); m.castShadow = k !== 'rim'; m.receiveShadow = true; m.frustumCulled = false; q.add(m); } root.add(q); return q; });
    root.add(light); root.userData = { U, pos, dir, look, uv, light, posts, M, white: new Color('#ffffff') }; return root;
  },
  pose(I, t) {
    const D = I.root.userData, p = t.pose || {}, T = p.t || 0, seed = p.seed || 0, up = p.up == null ? 1 : p.up, out = p.out || 0, k = p.k == null ? 1 : p.k, n = p.n || 1, fl = p.flash || 0, wild = p.wild || 0;
    I.hold.position.set(t.x || 0, t.z || 0, t.y || 0); I.hold.rotation.set(0, -(t.yaw || 0), 0); I.hold.scale.setScalar(t.s || 1);
    D.posts.forEach((q, i) => { const o = p.posts && p.posts[i], h = o ? clamp(o[2], 0, 1) : 0; q.visible = h > 0.01; if (q.visible) { q.position.set(o[0], -(HIGH + 3) * (1 - h), o[1]); q.rotation.y = T * 0.6 + i; } });
    D.M.ball.emissiveIntensity = (1.0 + 0.5 * noise(T * 11, seed + 3) + 2 * fl) * (0.25 + 0.75 * up) * (1 - out); D.M.rim.emissiveIntensity = (0.9 + 0.35 * Math.sin(T * 7 + seed)) * (1 - 0.8 * out);
    // the path as evenly spaced points
    const P = p.path || [[-40, 0], [40, 0]], L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
    const len = L[L.length - 1] || 1, B = D.base || (D.base = new Float32Array((SEG + 1) * 4)); let j = 0;
    for (let i = 0; i <= SEG; i++) { const d = i / SEG * len; while (j < P.length - 2 && L[j + 1] < d) j++; const f = clamp((d - L[j]) / Math.max(1e-6, L[j + 1] - L[j]), 0, 1); B[i * 4] = lerp(P[j][0], P[j + 1][0], f); B[i * 4 + 1] = lerp(P[j][1], P[j + 1][1], f); }
    for (let i = 0; i <= SEG; i++) { const a = Math.max(0, i - 1) * 4, b = Math.min(SEG, i + 1) * 4, x = B[b] - B[a], y = B[b + 1] - B[a + 1], l = Math.hypot(x, y) || 1; B[i * 4 + 2] = -y / l; B[i * 4 + 3] = x / l; }   // across it
    const pa = D.pos.array, da = D.dir.array, la = D.look.array, ua = D.uv.array, many = Math.min(STRANDS, 7 + 2 * (n - 1)), alive = Math.max(3, Math.round(many * (0.45 + 0.55 * k))), big = 1 + 0.16 * (n - 1), V = new Float32Array(3);
    for (let s = 0; s <= STRANDS; s++) {
      const glow = s === STRANDS, main = s < 3, on = glow || s < alive, rate = main ? 0 : 9 + 7 * rnd(s + seed), beat = main ? 0 : Math.floor(T * rate + rnd(s * 3 + 1)), ph = main ? 0 : T * rate + rnd(s * 3 + 1) - beat, sd = s * 7.3 + seed + beat * 1.7;   // (three run all the time; the others strike, fade and strike again)
      const h0 = glow ? HIGH * 0.48 : [HIGH - 2, HIGH * 0.52, HIGH * 0.22][s % 3], h1 = glow ? h0 : main ? h0 : [HIGH - 2, HIGH * 0.52, HIGH * 0.22][Math.floor(rnd(sd) * 3)], f1 = len / 30, f2 = len / 5.2;
      const bright = !on ? 0 : (glow ? 1.0 * (0.5 + 0.5 * k) : main ? 0.95 : 0.25 + 0.75 * (1 - ph) ** 1.5) * (1 - out) ** (glow ? 2 : 0.7), wide = (glow ? 16 : main ? 6.4 : 4.6) * big * (1 + 0.5 * fl) * (glow ? 1 : 1 - 0.5 * out);
      for (let i = 0; i <= SEG; i++) {
        const u = i / SEG, env = Math.min(1, Math.sin(u * Math.PI) * 2.2), a = i * 4, amp = DEEP * (1 + 1.1 * wild + 2.6 * out) * env;
        const w = glow ? 0 : main ? noise(u * f1 + T * (1.6 + 0.5 * s), sd) * 0.60 + jag(u * f2 + Math.floor(T * 15) * 3.1, sd) * 0.40 : jag(u * f1 * 1.4, sd) * 0.75 + jag(u * f2, sd + 5) * 0.55;
        const z = glow ? 0 : main ? noise(u * f1 - T * 1.3, sd + 9) * 0.5 + jag(u * f2 + Math.floor(T * 15) * 2.3, sd + 11) * 0.3 : jag(u * f1 * 1.4, sd + 9) * 0.8 + jag(u * f2, sd + 14) * 0.3;
        V[0] = B[a] + B[a + 2] * w * amp; V[2] = B[a + 1] + B[a + 3] * w * amp; V[1] = Math.max(1.2, lerp(h0, h1, u) + z * HIGH * 0.34 * env * (1 + 0.6 * wild + out));
        const from = Math.min(u, 1 - u) * 2, lit = clamp((up * 1.15 - from) / 0.12, 0, 1);   // (it strikes in from both coils, and meets in the middle)
        for (let e = 0; e < 2; e++) { const o = (s * (SEG + 1) + i) * 2 + e; pa[o * 3] = V[0]; pa[o * 3 + 1] = V[1]; pa[o * 3 + 2] = V[2]; la[o * 4] = e ? 1 : -1; la[o * 4 + 1] = wide; la[o * 4 + 2] = bright * lit * (glow ? clamp(Math.min(u, 1 - u) * len / 11, 0, 1) : 1); la[o * 4 + 3] = glow ? 1 : 0; ua[o * 2] = u * len; ua[o * 2 + 1] = e; }
      }
      for (let i = 0; i <= SEG; i++) { const b = (s * (SEG + 1) + Math.min(SEG, i + 1)) * 6, a = (s * (SEG + 1) + Math.max(0, i - 1)) * 6, o = (s * (SEG + 1) + i) * 6; for (let c = 0; c < 3; c++) da[o + c] = da[o + 3 + c] = pa[b + c] - pa[a + c]; }
    }
    for (const a of [D.pos, D.dir, D.look, D.uv]) a.needsUpdate = true; D.U.uT.value = T % 600; D.U.uFlash.value = fl;
  }
};
