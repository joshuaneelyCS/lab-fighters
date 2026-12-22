// The Duplicator's hologram (the 'duplicator' card, 2026-12-21): the sheet of light that stands in the slot of the owner's own model (source_assets/duplicator, made light by
// tools/blender/arena_models.py duplicator). Its face is that model's own, cut out as a picture (duplicator_pane.webp); it is drawn here so it can be seen through, come up out of the slot,
// ripple where something goes through it, lose its squares as its health runs down, and tear as it goes out.
//
// t (index.html's things3d): x, y (its middle on the board), z (how high it starts), s (its width), pose: {rise: 0-1 how far it has come up, out: 0-1 how far it has gone out, t: its clock (s),
// left: 0-1 its health, high: how tall it stands (in widths), lean: how far it leans away up the board (the battle camera looks almost straight down: upright, it would be seen edge on), slot: how high it starts (in widths), seed, rip: [[across from its middle, up from the floor (both in widths), age (s)]...] what went through it}
import { Mesh, Group, PlaneGeometry, ShaderMaterial, DoubleSide, TextureLoader, LinearFilter, LinearMipmapLinearFilter, Vector3 } from 'three';

let MAP = null;
const face = () => { if (!MAP) { MAP = new TextureLoader().load(window.LFArenaModels.facts.duplicator.pane); MAP.minFilter = LinearMipmapLinearFilter; MAP.magFilter = LinearFilter; MAP.anisotropy = 4; } return MAP; };   // (its colours are used as they are painted)
const N = 4;
const VERT = `varying vec2 vP; uniform float uHigh, uLean; void main() { vP = vec2(position.x, (position.y + 0.5) * uHigh); float up = max(0.0, vP.y - 0.10); gl_Position = projectionMatrix * modelViewMatrix * vec4(position.x, vP.y, position.z - uLean * up, 1.0); }`;
const FRAG = `
precision highp float;
varying vec2 vP; uniform sampler2D uMap; uniform float uHigh, uRise, uOut, uT, uLeft, uSeed; uniform vec3 uRip[${N}];
float rnd(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7)) + uSeed) * 43758.5453); }
void main() {
  vec2 p = vP; float hot = 0.0, core = 0.0; vec2 push = vec2(0.0);
  for (int i = 0; i < ${N}; i++) { float a = uRip[i].z; if (a > 1.1) continue;   // rings run out from where something went through, and bend the grid as they pass
    vec2 d = p - uRip[i].xy; float l = length(d) + 1e-4, fade = exp(-3.6 * a);
    for (int k = 0; k < 4; k++) { float r = 1.05 * a - 0.075 * float(k); if (r > 0.0) { float w = exp(-pow((l - r) / 0.013, 2.0)) * fade * (1.0 - 0.17 * float(k)); hot += w; push += d / l * exp(-pow((l - r) / 0.05, 2.0)) * fade * 0.03; } }
    core += exp(-l * l / 0.022) * exp(-7.0 * a); }
  float band = floor(p.y * 26.0), tear = uOut > 0.0 ? (rnd(vec2(band, floor(uT * 30.0))) - 0.5) * 0.35 * uOut : 0.0;
  p.x += tear; p -= push;
  if (abs(p.x) > 0.5) discard;
  float top = uHigh * uRise; if (vP.y > top) discard;
  vec2 uv = vec2(p.x + 0.5, clamp(1.0 - (top - p.y) / uHigh, 0.0, 1.0)); vec3 c = texture2D(uMap, uv).rgb;
  float line = smoothstep(0.52, 0.74, c.g), rim = smoothstep(0.80, 0.98, c.g), edge = min(0.5 - abs(p.x), top - vP.y);
  float bright = exp(-max(edge, 0.0) / 0.012);
  vec2 cell = floor(vec2(uv.x * 23.3, uv.y * 22.4)); float gone = step(uLeft * 1.12 + 0.02, rnd(cell)) * (0.5 + 0.5 * step(0.5, rnd(cell + floor(uT * 6.0))));   // hurt, or used: its squares go dark one after another
  float scan = 0.5 + 0.5 * sin(vP.y * 210.0 - uT * 9.0), sweep = exp(-pow((fract(vP.y / uHigh - uT * 0.22) - 0.5) * 7.0, 2.0)), low = exp(-vP.y / 0.10);
  vec3 col = mix(vec3(0.02, 0.50, 0.74), vec3(0.16, 0.88, 1.0), line) + vec3(0.10, 0.34, 0.40) * (0.5 * sweep + 0.7 * low);
  float a = 0.30 + 0.07 * scan + 0.34 * line + 0.10 * sweep + 0.32 * low;
  a *= 1.0 - 0.75 * gone;
  col = mix(col, vec3(0.62, 1.0, 1.0), max(rim, bright)); a = max(a, 0.95 * max(bright, rim * 0.8));
  col = mix(col, vec3(0.80, 1.0, 1.0), clamp(hot, 0.0, 1.0)); a = max(a, clamp(hot, 0.0, 1.0) * 0.95);
  col += vec3(0.7, 0.95, 1.0) * core; a = clamp(a + 0.8 * core, 0.0, 1.0);
  float rising = (1.0 - uRise) * exp(-(top - vP.y) / 0.05); col += rising; a = clamp(a + rising, 0.0, 1.0);
  if (uOut > 0.0) { a *= step(uOut * 1.05, rnd(vec2(band, 3.0)) + 0.25 * (1.0 - uOut)); col = mix(col, vec3(0.85, 1.0, 1.0), 0.5 * (1.0 - uOut)); }
  gl_FragColor = vec4(min(col, 1.0), a);
}`;
export const PANE = {
  make() {
    const U = { uMap: { value: face() }, uHigh: { value: 1 }, uLean: { value: 0 }, uRise: { value: 1 }, uOut: { value: 0 }, uT: { value: 0 }, uLeft: { value: 1 }, uSeed: { value: 0 }, uRip: { value: Array.from({ length: N }, () => new Vector3(0, 0, 9)) } };
    const m = new Mesh(new PlaneGeometry(1, 1), new ShaderMaterial({ uniforms: U, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false, side: DoubleSide, toneMapped: false }));
    m.frustumCulled = false; m.renderOrder = 6; const g = new Group(); g.add(m); g.userData = { U }; return g;
  },
  pose(I, t) {
    const U = I.root.userData.U, p = t.pose || {};
    I.hold.position.set(t.x || 0, t.z || 0, t.y || 0); I.hold.rotation.set(0, 0, 0); I.hold.scale.setScalar(t.s || 1);
    U.uHigh.value = p.high || 0.92; U.uLean.value = p.lean || 0; U.uRise.value = p.rise == null ? 1 : p.rise; U.uOut.value = p.out || 0; U.uT.value = (p.t || 0) % 600; U.uLeft.value = p.left == null ? 1 : p.left; U.uSeed.value = p.seed || 0;
    const R = p.rip || []; for (let i = 0; i < N; i++) { const q = R[i]; if (q) U.uRip.value[i].set(q[0], Math.max(0.12, q[1] + 0.12 - (p.slot || 0)), q[2]); else U.uRip.value[i].z = 9; }
  }
};
