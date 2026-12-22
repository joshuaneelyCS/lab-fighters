// The Sentient Slime (the 'slime' card, 2026-12-21), after the owner's picture (its card): a heavy, see-through mound of slime, teal where it lies on the floor and blue over its
// crown, with a mind of its own. It is made here, not loaded:
//   its skin     one sphere, sunk into a mound and heaped up into slow lumps that roll with it, spread where it meets the floor and drawn out behind it as it goes
//   its light    a soft glow low down in it, and bubbles
//   its meals    pale blocks of broken stone, turning over inside it, and bits of steel, mirror glass and brass: more of them the more it has eaten
//   its face     two dark hollows, each with a spark of amber deep in it, one of them half shut, and a thin sly smirk, on the side it is going and high enough for the battle camera
//
// t (index.html's shotLook, things3d): x, y, z (its middle), s (its radius), pose: {dir: the way it goes (radians on the board: 0 is +x, 90 degrees is +y),
// roll: how far it has rolled when it stands still (radians), track: true, it rolls as far as it moves, go: 0-1 how fast it is going, t: its clock (s), ate: how many it has eaten,
// gulp: 0-1 swallowing one, up: 0-1 how far it has welled up out of the floor, seed}
import { Mesh, Group, SphereGeometry, BoxGeometry, ConeGeometry, BufferGeometry, Float32BufferAttribute, MeshPhysicalMaterial, MeshStandardMaterial, MeshBasicMaterial, Color, SRGBColorSpace, DoubleSide, Quaternion, Vector3, Matrix3, Matrix4 } from 'three';

const rgb = (r, g, b) => new Color().setRGB(r, g, b, SRGBColorSpace);
const _q = new Quaternion(), _v = new Vector3(), _m = new Matrix4();
const FIELD = /* glsl */`
uniform mat3 uTurn; uniform float uClock, uLump, uGo, uUp; uniform vec2 uWay;
varying vec3 vSlo; varying vec2 vLie;
float sloH(vec3 p) {                  // how far its skin stands out there: slow lumps that roll with it, and a shiver that doesn't
  vec3 q = uTurn * p;
  float a = sin(q.x * 2.7 + 0.6) * sin(q.y * 3.1 + 1.7) * sin(q.z * 2.5 + 0.3), b = sin(q.x * 5.3 + q.y * 3.7 + 1.1) * sin(q.z * 4.9 - q.y * 2.3);
  float c = sin(p.y * 7.0 - uClock * 6.0 + p.x * 2.0) * sin(p.z * 5.0 + uClock * 4.3);
  return 1.0 + uLump * (0.085 * a + 0.045 * b + 0.022 * c);
}
vec3 sloAt(vec3 p) {
  vec3 r = p * sloH(p);
  float f = dot(r.xz, uWay);           // along its way: + in front
  float tail = max(0.0, -f);
  r.xz -= uWay * tail * tail * 0.42 * uGo; r.y -= tail * tail * 0.30 * uGo * step(0.0, r.y);   // drawn out behind, low
  if (r.y > 0.0) r.y *= 0.80;                                      // a mound, not a ball
  r.xz *= 0.94 + 0.24 * smoothstep(0.25, -0.62, r.y);
  if (r.y < -0.62) { float k = -0.62 - r.y; r.xz *= 1.0 + 0.55 * k; r.y = -0.62 - k * 0.62; }    // it sags where it sits
  r.y = (r.y + 0.86) * uUp - 0.86; r.xz *= 1.0 + 0.7 * (1.0 - uUp) * uUp;
  return r;
}
`;
function skin(U) {
  const m = new MeshPhysicalMaterial({ color: rgb(0.05, 0.60, 0.66), roughness: 0.15, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 0.9, transparent: true });
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = FIELD + sh.vertexShader.replace('#include <beginnormal_vertex>', `
vec3 s0 = normalize(position), sa = normalize(abs(s0.y) < 0.9 ? cross(s0, vec3(0.0, 1.0, 0.0)) : cross(s0, vec3(1.0, 0.0, 0.0))), sb = cross(s0, sa);
vec3 sc = sloAt(s0), sn = cross(sloAt(normalize(s0 + sa * 0.03)) - sc, sloAt(normalize(s0 + sb * 0.03)) - sc);
vec3 objectNormal = dot(sn, s0) < 0.0 ? -normalize(sn + 1e-6) : normalize(sn + 1e-6);`).replace('#include <begin_vertex>', 'vec3 transformed = sc; vSlo = uTurn * s0; vLie = vec2(sc.y, dot(sc.xz, uWay));');
    sh.fragmentShader = 'varying vec3 vSlo; varying vec2 vLie; uniform float uHot;\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
{ float nv = clamp(abs(dot(normalize(normal), normalize(vViewPosition))), 0.0, 1.0);
  float q = smoothstep(-0.60, 1.05, 0.62 * vLie.x - 0.85 * vLie.y);                                        // teal low down and in front, blue over its crown and back
  float w = sin(vSlo.x * 3.1 + 2.2 * sin(vSlo.y * 2.3 + vSlo.z * 1.7)) * sin(vSlo.z * 2.7 + 1.9 * sin(vSlo.x * 2.1)), vein = smoothstep(0.35, 0.95, w);   // currents in it
  vec3 low = vec3(0.01, 0.62, 0.50), top = vec3(0.01, 0.13, 0.66);
  diffuseColor.rgb = mix(mix(low, top, q), vec3(0.01, 0.05, 0.30), 0.55 * pow(1.0 - nv, 2.0));
  totalEmissiveRadiance += mix(vec3(0.0, 0.42, 0.34), vec3(0.01, 0.07, 0.40), q) * (0.34 + 0.30 * uHot * (1.0 - q)) + vec3(0.05, 0.50, 0.62) * 0.20 * vein;
  totalEmissiveRadiance += mix(vec3(0.20, 1.0, 0.72), vec3(0.42, 0.50, 1.0), q) * 0.42 * smoothstep(0.80, 1.0, 1.0 - nv);   // light caught in its rim
  diffuseColor.a *= mix(0.50, 0.97, pow(1.0 - nv, 1.0)); }`);
  };
  m.customProgramCacheKey = () => 'slime';
  return m;
}
const MEALS = [                       // [its shape, how big, where in the slime (share of its radius), its stuff]
  ['block', 0.33, [0.40, 0.20, -0.24], 'stone'], ['block', 0.24, [-0.48, 0.16, 0.16], 'stone'], ['shard', 0.20, [0.05, 0.50, 0.40], 'glass'],
  ['block', 0.27, [-0.18, -0.12, -0.54], 'stone'], ['plate', 0.20, [-0.46, 0.22, -0.30], 'steel'], ['block', 0.17, [0.40, -0.16, 0.44], 'stone'],
  ['block', 0.18, [0.54, 0.30, 0.16], 'stone'], ['bar', 0.20, [0.02, -0.40, 0.44], 'brass'], ['block', 0.23, [-0.22, 0.20, 0.56], 'stone'],
  ['shard', 0.17, [0.22, 0.50, -0.34], 'glass'], ['block', 0.15, [-0.56, 0.30, -0.10], 'stone']];
let KIT = null;
// its face is laid on its skin: flat patches, each point with its own colour and see-through (r, g, b, a), so a hollow has no edge
function patch(out, stops, bow = 0.34) {   // out: angle -> how far its edge is; stops: [share of the way out, r, g, b, a], from its middle
  const n = 40, P = [], Q = [], F = []; for (const [k, r, g, b, a] of stops) for (let i = 0; i < n; i++) { const t = i / n * 2 * Math.PI, e = out(t) * k, x = Math.cos(t) * e, y = Math.sin(t) * e; P.push(x, y, -bow * (x * x + y * y)); const c = rgb(r, g, b); Q.push(c.r, c.g, c.b, a); }
  for (let j = 0; j < stops.length - 1; j++) for (let i = 0; i < n; i++) { const a = j * n + i, b = j * n + (i + 1) % n; F.push(a, a + n, b + n, a, b + n, b); }
  const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(P, 3)); g.setAttribute('color', new Float32BufferAttribute(Q, 4)); g.setIndex(F); return g;
}
const lid = (rx, ry, cut, lean) => t => { const c = Math.cos(t), s = Math.sin(t), e = 1 / Math.hypot(c / rx, s / ry), top = s - lean * c; return top > 0 ? Math.min(e, cut / top) : e; };   // an oval, its top cut off straight by a brow that leans
const HOLLOW = [[0, 0.01, 0.03, 0.07, 1], [0.52, 0.01, 0.05, 0.11, 1], [0.74, 0.02, 0.14, 0.26, 0.92], [0.86, 0.10, 0.40, 0.58, 0.62], [0.93, 0.35, 0.80, 0.95, 0.45], [1.08, 0.20, 0.70, 0.90, 0]];
const SPARK = [[0, 1, 0.98, 0.80, 1], [0.26, 1, 0.80, 0.30, 1], [0.42, 1, 0.55, 0.08, 0.75], [1, 1, 0.40, 0.02, 0]];
function smirk() { const n = 26, P = [], Q = [], F = []; for (let i = 0; i <= n; i++) { const u = i / n, x = -0.27 + 0.62 * u, y = -0.27 + 0.27 * u * u * u + 0.02 * u, h = 0.024 * Math.sin(Math.PI * Math.min(1, u * 1.02)) ** 0.7; for (const [d, c] of [[h, [0, 0.03, 0.10, 1]], [-h, [0, 0.05, 0.16, 1]], [-h - 0.03, [0.45, 0.95, 1, 0]]]) { P.push(x, y + d, -0.34 * (x * x + y * y) + 0.004); const k = rgb(c[0], c[1], c[2]); Q.push(k.r, k.g, k.b, c[3]); } }
  for (let i = 0; i < n; i++) for (let j = 0; j < 2; j++) { const a = i * 3 + j; F.push(a, a + 1, a + 4, a, a + 4, a + 3); } const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(P, 3)); g.setAttribute('color', new Float32BufferAttribute(Q, 4)); g.setIndex(F); return g; }
function block() { const g = new BoxGeometry(1.5, 1.05, 1.2, 2, 2, 2).toNonIndexed(), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i), z = P.getZ(i), k = 1 + 0.09 * Math.sin(x * 5.1 + y * 3.7 + z * 4.3); P.setXYZ(i, x * k, y * (1 + 0.08 * Math.sin(z * 4.7 + x * 2.9)), z * k); } g.computeVertexNormals(); return g; }
const kit = () => KIT || (KIT = {
  ball: new SphereGeometry(1, 56, 40), bub: new SphereGeometry(1, 10, 8), block: block(), plate: new BoxGeometry(1.5, 0.34, 1.0), shard: new ConeGeometry(0.62, 1.9, 3), bar: new BoxGeometry(0.42, 1.9, 0.42),
  wide: patch(lid(0.25, 0.225, 0.19, 0.30), HOLLOW), shut: patch(lid(0.25, 0.165, 0.075, -0.34), HOLLOW), spark: patch(() => 1, SPARK, 0), smirk: smirk()
});
export const SLIME = {
  make() {
    const K = kit(), g = new Group(), U = { uTurn: { value: new Matrix3() }, uClock: { value: 0 }, uLump: { value: 1 }, uGo: { value: 0 }, uUp: { value: 1 }, uWay: { value: { x: 0, y: -1 } }, uHot: { value: 1 } };
    const stuff = { stone: new MeshStandardMaterial({ color: rgb(0.93, 0.86, 0.86), roughness: 0.8, flatShading: true, emissive: rgb(0.80, 0.78, 0.80), emissiveIntensity: 0.34 }), steel: new MeshStandardMaterial({ color: rgb(0.70, 0.75, 0.82), roughness: 0.3, metalness: 0.7 }), brass: new MeshStandardMaterial({ color: rgb(1, 0.72, 0.30), roughness: 0.35, metalness: 0.6 }), glass: new MeshStandardMaterial({ color: rgb(0.86, 0.94, 1), roughness: 0.08, metalness: 0.8, flatShading: true }) };
    const inner = new Group(), meals = MEALS.map(([k, s, at, m], i) => { const o = new Mesh(K[k], stuff[m]); o.position.set(...at); o.scale.setScalar(s); o.rotation.set(i * 1.3, i * 2.1, i * 0.7); inner.add(o); return o; });
    const core = new Mesh(K.ball, new MeshBasicMaterial({ color: rgb(0.45, 1, 0.86), transparent: true, opacity: 0.35, depthWrite: false })), halo = new Mesh(K.ball, new MeshBasicMaterial({ color: rgb(0.10, 0.95, 0.75), transparent: true, opacity: 0.20, depthWrite: false }));
    inner.add(core, halo);
    const bm = new MeshBasicMaterial({ color: rgb(0.80, 1, 0.98), transparent: true, opacity: 0.55, depthWrite: false }), bubs = Array.from({ length: 14 }, (_, i) => { const b = new Mesh(K.bub, bm), a = i * 2.4, r = 0.42 + 0.36 * ((i * 0.618) % 1), y = -0.6 + 1.2 * ((i * 0.37) % 1), q = Math.sqrt(Math.max(0, r * r - y * y * 0.5)); b.position.set(Math.cos(a) * q, y, Math.sin(a) * q); b.scale.setScalar(0.025 + 0.035 * ((i * 0.73) % 1)); inner.add(b); return b; });
    const body = new Mesh(K.ball, skin(U)); body.castShadow = true; body.frustumCulled = false; body.renderOrder = 2;
    const face = new Group(), eyes = [];
    const ink = new MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: DoubleSide });
    for (const [k, x, y, big, sx] of [['shut', -0.30, 0.10, 1, -0.02], ['wide', 0.30, 0.17, 1.06, -0.015]]) { const e = new Group(), h = new Mesh(K[k], ink), sp = new Mesh(K.spark, ink); h.scale.setScalar(big); sp.scale.setScalar(0.105); sp.position.set(sx, k === 'shut' ? -0.045 : 0, 0.012); h.renderOrder = 4; sp.renderOrder = 5; e.add(h, sp); e.position.set(x, y, -0.34 * (x * x + y * y)); face.add(e); eyes.push(sp); }
    const grin = new Mesh(K.smirk, ink); grin.renderOrder = 4; face.add(grin);
    g.add(inner, body, face); g.userData = { U, inner, meals, core, halo, bubs, body, face, eyes, q: new Quaternion(), last: null };
    return g;
  },
  pose(I, t) {
    const D = I.root.userData, p = t.pose || t, s = t.s || 1, U = D.U, c = p.t || 0, dir = p.dir == null ? -Math.PI / 2 : p.dir, wx = Math.cos(dir), wz = Math.sin(dir), up = p.up == null ? 1 : Math.max(0.02, p.up), gulp = p.gulp || 0;
    I.hold.position.set(t.x || 0, t.z || 0, t.y || 0); I.hold.scale.setScalar(s * (1 + 0.16 * Math.sin(Math.PI * gulp)));
    if (p.track) {                    // it turns over in itself as it goes, slower than the ground goes by: it heaves itself along
      const l = D.last; D.last = { x: t.x, y: t.y };
      if (l) { const dx = t.x - l.x, dy = t.y - l.y, d = Math.hypot(dx, dy); if (d > 1e-6 && d < 80) D.q.premultiply(_q.setFromAxisAngle(_v.set(dy / d, 0, -dx / d), 0.6 * d / s)); }
    } else { D.last = null; D.q.setFromAxisAngle(_v.set(wz, 0, -wx), p.roll || 0); }
    U.uTurn.value.setFromMatrix4(_m.makeRotationFromQuaternion(_q.copy(D.q).invert()));
    U.uClock.value = c + (p.seed || 0); U.uGo.value = p.go || 0; U.uUp.value = up; U.uWay.value.x = wx; U.uWay.value.y = wz; U.uLump.value = 1 + 0.9 * gulp; U.uHot.value = 0.85 + 0.15 * Math.sin(c * 5) + 0.9 * gulp + 0.10 * Math.min(5, p.ate || 0);
    D.inner.quaternion.copy(D.q); D.inner.scale.set(1.06, 0.86 * up, 1.06); D.inner.position.y = -0.86 * (1 - up) - 0.10;
    const n = Math.min(MEALS.length, 2 + 2 * (p.ate || 0)); D.meals.forEach((o, i) => { o.visible = i < n; });
    const k = (0.20 + 0.025 * Math.min(5, p.ate || 0)) * (1 + 0.10 * Math.sin(c * 6.3) + 0.5 * gulp); D.core.scale.setScalar(k); D.halo.scale.setScalar(k * 1.75);
    // its face: turned to where it is going, up on its crown (the battle camera looks down on it), leaning the way it goes, bobbing a little as it rolls
    const el = (wz < 0 ? 66 - 10 * wz : 62 - 12 * wz) * Math.PI / 180 + 0.06 * Math.sin(c * 3.1), r = 1.06, F = D.face; F.position.set(wx * Math.cos(el) * r, (Math.sin(el) * r * 0.80 + 0.86) * up - 0.86, wz * Math.cos(el) * r);
    _v.set(wx * Math.cos(el) * 0.8, Math.sin(el), wz * Math.cos(el) * 0.8).normalize(); F.up.set(0, 0, -1);
    const X = new Vector3(-wz, 0, wx).multiplyScalar(wz > 0.2 ? -1 : wz < -0.2 ? 1 : 1), front = _v.clone(), Y = front.clone().cross(X);   // (upright to whoever looks up the board at it)
    if (Y.z > 0) { X.negate(); Y.negate(); } F.quaternion.setFromRotationMatrix(_m.makeBasis(X, Y, front)); F.scale.setScalar(1.12 * up * (1 + 0.12 * gulp)); F.visible = up > 0.35;
    const blink = Math.sin(c * 0.9 + (p.seed || 0)) > 0.985 ? 0.15 : 1; for (const e of D.eyes) e.scale.y = 0.105 * blink;
  }
};
