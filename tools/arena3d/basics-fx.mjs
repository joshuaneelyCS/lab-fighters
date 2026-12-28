// Alpha 2.0's three effects that lie or stand in the arena like things do: frost on the floor ('kit_frost'), the clamp round a construct the Inhibitor has switched off ('kit_null'), and a wall's
// burst of force ('kit_shock'). Each is 1 across the radius. t: x, y, z, s, pose: {t: its clock, k: how strong 0-1, u (the shock's): 0 just let go - 1 gone, tint: a color for the shock [r, g, b]}
import { Group, Mesh, PlaneGeometry, SphereGeometry, ShaderMaterial, Color, DoubleSide, AdditiveBlending } from 'three';
import { Kit, PI, TAU, sin, cos, clamp, lerp, mix, wob, ball, ico, ring, chip, tube, cone, cut, round, dress, live, place } from './basics-kit.mjs';

const VS = 'varying vec2 vP; varying vec3 vN, vV; void main() { vP = position.xz; vec4 mv = modelViewMatrix * vec4(position, 1.0); vN = normalMatrix * normal; vV = -mv.xyz; gl_Position = projectionMatrix * mv; }';
const soft = (uniforms, frag, more = {}) => new ShaderMaterial({ uniforms, vertexShader: VS, fragmentShader: 'varying vec2 vP; varying vec3 vN, vV; uniform float uT, uK;\n' + frag, transparent: true, depthWrite: false, side: DoubleSide, ...more });
let DISC = null, DOME = null; const disc = () => DISC || (DISC = new PlaneGeometry(2.5, 2.5).rotateX(-PI / 2)), dome = () => DOME || (DOME = new SphereGeometry(1, 40, 16, 0, TAU, 0, PI / 2));
const FROST = /* glsl */`
float h2(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float ns(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1, 0)), f.x), mix(h2(i + vec2(0, 1)), h2(i + vec2(1, 1)), f.x), f.y); }
void main() {
  float r = length(vP), a = atan(vP.y, vP.x), edge = 0.17 * (ns(vec2(a * 2.2 + 9.0, 3.0)) - 0.5) + 0.12 * (ns(vP * 7.0) - 0.5), body = 1.0 - smoothstep(0.42, 1.02, r + edge);
  vec2 q = vP * 9.0 + 0.8 * vec2(ns(vP * 4.0), ns(vP * 4.0 + 7.0)); float fern = pow(1.0 - abs(2.0 * ns(q + vec2(ns(q * 1.7) * 2.0, 0.0)) - 1.0), 5.0), glint = pow(ns(vP * 34.0 + 2.0), 9.0) * (0.5 + 0.5 * sin(uT * 3.0 + 30.0 * h2(floor(vP * 17.0))));
  float mist = ns(vP * 2.6 + vec2(uT * 0.23, -uT * 0.17)) * ns(vP * 3.3 - vec2(uT * 0.2, uT * 0.12) + 5.0) * 2.0;
  vec3 c = mix(vec3(0.22, 0.68, 0.96), vec3(0.95, 0.99, 1.0), clamp(0.35 + 0.65 * fern + 0.35 * mist, 0.0, 1.0)); float o = body * (0.40 + 0.34 * fern + 0.30 * mist) + body * glint * 1.6;
  gl_FragColor = vec4(c + glint, clamp(o, 0.0, 0.92) * uK);
  #include <colorspace_fragment>
}`;
const RING = /* glsl */`
uniform float uU; uniform vec3 uC;
void main() { float r = length(vP), front = exp(-pow((r - 0.94) * 9.0, 2.0)) , wake = smoothstep(0.15, 0.94, r) * (1.0 - smoothstep(0.94, 1.0, r)) * 0.45, rip = 0.75 + 0.25 * sin(r * 46.0 - uT * 20.0);
  gl_FragColor = vec4(mix(uC, vec3(1.0), front * 0.75), (front + wake * rip) * uK * (1.0 - smoothstep(1.05, 1.22, r)));
  #include <colorspace_fragment>
}`;
const SHELL = /* glsl */`
uniform vec3 uC;
void main() { float nv = abs(dot(normalize(vN), normalize(vV))), rim = pow(1.0 - nv, 2.0);
  gl_FragColor = vec4(mix(uC, vec3(1.0), rim * 0.6), (0.20 + 1.0 * rim) * uK);
  #include <colorspace_fragment>
}`;
let NULL = null;
function clampKit() {                  // a collar of black steel round it, four claws over it, and over them the sign for "off"
  const K = new Kit(), c = K.part('collar').at(0, 0.34, 0), g = K.part('claws'), lime = '#b8f01a', steel = (x, y, z) => mix('#0c0f12', '#3a424a', 0.45 + 0.4 * y);
  c.add(ring(0.085, TAU, 44), 'metal', '#1b2126', [0, 0, 0], 0.94, [PI / 2, 0, 0]); c.add(ring(0.022, TAU, 44), 'glow', lime, [0, 0.085, 0], 0.94, [PI / 2, 0, 0]);
  for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; c.add(chip(0.20, 0.20, 0.20, 0.25), 'metal', '#2a3238', [sin(a) * 0.94, 0, cos(a) * 0.94], 1, [0, a, 0]); }
  round(4, 1, (x, z, a) => { g.add(tube([[x * 0.94, 0, z * 0.94], [x * 1.04, 0.42, z * 1.04], [x * 0.80, 0.86, z * 0.80], [x * 0.30, 0.98, z * 0.30]], 0.075, 18, 8, u => 1.35 - 0.7 * u), 'metal', steel); g.add(ball(1), 'glow', lime, [x * 1.03, 0.50, z * 1.03], 0.07); }, PI / 4);
  const o = K.part('sign').at(0, 1.02, 0), L = [], a0 = 0.62, n = 24; for (const [r, d] of [[0.40, 1], [0.27, -1]]) for (let i = 0; i <= n; i++) { const j = d > 0 ? i : n - i, a = PI / 2 + a0 + (TAU - a0 * 2) * j / n; L.push([cos(a) * r, sin(a) * r]); }
  o.add(cut(L, 0.06, 0.015), 'glow', lime, [0, 0, 0], 1, [-PI / 2, 0, 0]); o.add(chip(0.12, 0.07, 0.34, 0.3), 'glow', lime, [0, 0, -0.27]); K.part('dark').at(0, 0.45, 0).add(ball(2), 'aura', '#1a2408', [0, 0, 0], [1.02, 0.72, 1.02]); return K.done();
}
export const EFFECTS = {
  kit_frost: {
    make() { const g = new Group(), m = soft({ uT: { value: 0 }, uK: { value: 1 } }, FROST), o = new Mesh(disc(), m); o.position.y = 0.12; o.renderOrder = 1; o.frustumCulled = false; o.userData.noshadow = true; g.add(o); g.userData = { m }; return g; },
    pose(I, t) { const p = t.pose || t, u = I.root.userData.m.uniforms; place(I, t); u.uT.value = p.t || 0; u.uK.value = p.k == null ? 1 : p.k; }
  },
  kit_null: {
    lazy: true, make() { const g = (NULL || (NULL = clampKit())).clone(true); g.userData = dress(g, 1); return g; },
    pose(I, t) { const D = I.root.userData, p = t.pose || t, c = p.t || 0, P = D.P, k = p.k == null ? 1 : p.k, on = clamp(k, 0.02, 1); live(I, t, D, c, p); P.collar.rotation.y = c * 0.5; P.collar.scale.setScalar(1 + 0.5 * (1 - on)); P.claws.scale.set(1 + 0.4 * (1 - on), on, 1 + 0.4 * (1 - on)); P.sign.position.y = 1.04 + 0.03 * sin(c * 3); P.sign.scale.setScalar(on * (1 + 0.04 * sin(c * 6))); D.mat.glow.uniforms.uGain.value = 0.75 + 0.35 * (sin(c * 6) > -0.3 ? 1 : 0); }
  },
  kit_shock: {
    make() {
      const g = new Group(), U = { uT: { value: 0 }, uK: { value: 1 }, uU: { value: 0 }, uC: { value: new Color('#8f5bff') } }, a = new Mesh(disc(), soft(U, RING, { blending: AdditiveBlending })), b = new Mesh(dome(), soft(U, SHELL, { blending: AdditiveBlending }));
      for (const o of [a, b]) { o.frustumCulled = false; o.userData.noshadow = true; o.renderOrder = 3; g.add(o); } a.position.y = 0.14; g.userData = { U, a, b }; return g;
    },
    pose(I, t) { const p = t.pose || t, D = I.root.userData, u = clamp(p.u || 0, 0, 1), k = 1 - (1 - u) ** 3; place(I, t); I.root.scale.setScalar(Math.max(0.02, k)); D.U.uT.value = p.t || 0; D.U.uU.value = u; D.U.uK.value = (1 - u) ** 1.3 * (p.k == null ? 1 : p.k); D.b.scale.set(0.95, 0.72, 0.95); if (p.tint) D.U.uC.value.setRGB(...p.tint); else D.U.uC.value.set('#8f5bff'); }
  }
};
