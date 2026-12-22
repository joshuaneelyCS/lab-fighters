// The Sentient Slime (the 'slime' card, 2026-12-21): a ball of thick, see-through slime with a mind of its own. It is made here, not loaded:
//   its skin     one sphere, heaped up into slow lumps that roll with it, sagging where it meets the floor and drawn out behind it as it goes
//   its core     a hot chemical light in its middle, and bubbles
//   its meals    bits of what it has broken, tumbling round inside it: more of them the more it has eaten (stone, steel, mirror glass, salt, brass)
//   its face     two glowing slit eyes and a grin, always on the side it is going, high enough to be seen from the battle camera
//
// t (index.html's shotLook, things3d): x, y, z (its middle), s (its radius), pose: {dir: the way it goes (radians on the board: 0 is +x, 90 degrees is +y),
// roll: how far it has rolled when it stands still (radians), track: true, it rolls as far as it moves, go: 0-1 how fast it is going, t: its clock (s), ate: how many it has eaten,
// gulp: 0-1 swallowing one, up: 0-1 how far it has welled up out of the floor, seed}
import { Mesh, Group, SphereGeometry, IcosahedronGeometry, BoxGeometry, ConeGeometry, OctahedronGeometry, Shape, ShapeGeometry, CircleGeometry, MeshPhysicalMaterial, MeshStandardMaterial, MeshBasicMaterial, Color, SRGBColorSpace, Quaternion, Vector3, Matrix3, Matrix4 } from 'three';

const rgb = (r, g, b) => new Color().setRGB(r, g, b, SRGBColorSpace);
const _q = new Quaternion(), _v = new Vector3(), _m = new Matrix4();
const FIELD = /* glsl */`
uniform mat3 uTurn; uniform float uClock, uLump, uGo, uUp; uniform vec2 uWay;
varying vec3 vSlo;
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
  if (r.y < -0.62) { float k = -0.62 - r.y; r.xz *= 1.0 + 0.55 * k; r.y = -0.62 - k * 0.62; }    // it sags where it sits
  r.y = (r.y + 0.86) * uUp - 0.86; r.xz *= 1.0 + 0.7 * (1.0 - uUp) * uUp;
  return r;
}
`;
function skin(U) {
  const m = new MeshPhysicalMaterial({ color: rgb(0.10, 0.66, 0.03), roughness: 0.13, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 0.95, transparent: true });
  m.emissive = rgb(0.05, 0.45, 0.03); m.emissiveIntensity = 0.16;
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = FIELD + sh.vertexShader.replace('#include <beginnormal_vertex>', `
vec3 s0 = normalize(position), sa = normalize(abs(s0.y) < 0.9 ? cross(s0, vec3(0.0, 1.0, 0.0)) : cross(s0, vec3(1.0, 0.0, 0.0))), sb = cross(s0, sa);
vec3 sc = sloAt(s0), sn = cross(sloAt(normalize(s0 + sa * 0.03)) - sc, sloAt(normalize(s0 + sb * 0.03)) - sc);
vec3 objectNormal = dot(sn, s0) < 0.0 ? -normalize(sn + 1e-6) : normalize(sn + 1e-6);`).replace('#include <begin_vertex>', 'vec3 transformed = sc; vSlo = uTurn * s0;');
    sh.fragmentShader = 'varying vec3 vSlo; uniform float uHot;\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
{ float nv = clamp(abs(dot(normalize(normal), normalize(vViewPosition))), 0.0, 1.0), rim = pow(1.0 - nv, 2.2);
  float vein = smoothstep(0.55, 0.95, sin(vSlo.x * 9.0 + 3.0 * sin(vSlo.y * 5.0)) * sin(vSlo.z * 8.0 + 2.0 * sin(vSlo.x * 6.0)));
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.0, 0.13, 0.04), 0.88 * smoothstep(0.0, 0.75, rim * 1.5));                    // thick at its edges: deep emerald
  totalEmissiveRadiance += vec3(0.40, 1.0, 0.03) * (0.20 * uHot * pow(nv, 6.0) + 0.10 * vein);         // its core shining through its middle
  totalEmissiveRadiance += vec3(0.30, 0.95, 0.06) * 0.42 * smoothstep(0.84, 1.0, 1.0 - nv);             // light caught in its rim
  diffuseColor.a *= mix(0.40, 0.97, pow(1.0 - nv, 1.15)); }`);
  };
  m.customProgramCacheKey = () => 'slime';
  return m;
}
const MEALS = [                       // [its shape, how big, where in the slime (share of its radius), its stuff]
  ['rock', 0.20, [0.42, 0.16, -0.20], 'stone'], ['plate', 0.24, [-0.40, 0.30, 0.10], 'steel'], ['shard', 0.22, [0.05, 0.50, 0.36], 'glass'],
  ['salt', 0.17, [-0.18, -0.22, -0.50], 'salt'], ['rock', 0.17, [-0.46, -0.10, -0.26], 'stone'], ['bar', 0.24, [0.36, -0.26, 0.38], 'brass'],
  ['shard', 0.19, [0.50, 0.34, 0.12], 'glass'], ['plate', 0.19, [0.02, -0.50, 0.24], 'steel'], ['rock', 0.22, [-0.20, 0.14, 0.55], 'stone'],
  ['salt', 0.15, [0.22, 0.58, -0.22], 'salt'], ['bar', 0.20, [-0.52, 0.34, -0.20], 'brass']];
let KIT = null;
// its face is flat shapes laid on its skin: an eye (sharp at both ends, flat along its brow), a crescent of a mouth, a tooth
const topOf = x => -0.23 + 0.95 * x * x, botOf = x => -0.42 + 1.95 * x * x * (1 + 0.4 * x);
function flat(draw, bow = 0.42) { const s = new Shape(); draw(s); const g = new ShapeGeometry(s, 20), P = g.attributes.position; for (let i = 0; i < P.count; i++) { const x = P.getX(i), y = P.getY(i); P.setZ(i, -bow * (x * x + y * y)); } return g; }
const eyeShape = s => { s.moveTo(-0.175, -0.075); s.quadraticCurveTo(0.02, 0.035, 0.185, 0.115); s.quadraticCurveTo(0.175, -0.075, 0.03, -0.108); s.quadraticCurveTo(-0.10, -0.125, -0.175, -0.075); };
const mawShape = s => { const n = 24, w = 0.425; s.moveTo(-w, topOf(-w)); for (let i = 1; i <= n; i++) { const x = -w + 2 * w * i / n; s.lineTo(x, topOf(x)); } for (let i = n; i >= 0; i--) { const x = -w + 2 * w * i / n; s.lineTo(x, Math.min(topOf(x) - 0.004, botOf(x))); } };
const kit = () => KIT || (KIT = {
  ball: new SphereGeometry(1, 56, 40), bub: new SphereGeometry(1, 10, 8), rock: new IcosahedronGeometry(1, 0), plate: new BoxGeometry(1.5, 0.34, 1.0), shard: new ConeGeometry(0.62, 1.9, 3), salt: new OctahedronGeometry(1, 0), bar: new BoxGeometry(0.42, 1.9, 0.42),
  eye: flat(eyeShape), eye1: flat(eyeShape), dot: new CircleGeometry(1, 20), maw: flat(mawShape), tooth: flat(s => { s.moveTo(-1, 0); s.quadraticCurveTo(-0.4, -0.4, 0, -1); s.quadraticCurveTo(0.4, -0.4, 1, 0); }, 0)
});
export const SLIME = {
  make() {
    const K = kit(), g = new Group(), U = { uTurn: { value: new Matrix3() }, uClock: { value: 0 }, uLump: { value: 1 }, uGo: { value: 0 }, uUp: { value: 1 }, uWay: { value: { x: 0, y: -1 } }, uHot: { value: 1 } };
    const stuff = { stone: new MeshStandardMaterial({ color: rgb(0.92, 0.74, 0.66), roughness: 0.85, flatShading: true }), steel: new MeshStandardMaterial({ color: rgb(0.55, 0.60, 0.66), roughness: 0.32, metalness: 0.8 }), brass: new MeshStandardMaterial({ color: rgb(0.95, 0.66, 0.16), roughness: 0.35, metalness: 0.7 }), glass: new MeshStandardMaterial({ color: rgb(0.86, 0.94, 1), roughness: 0.08, metalness: 0.85, flatShading: true }), salt: new MeshStandardMaterial({ color: rgb(0.96, 0.98, 1), roughness: 0.2, flatShading: true, emissive: rgb(0.5, 0.6, 0.7), emissiveIntensity: 0.25 }) };
    const inner = new Group(), meals = MEALS.map(([k, s, at, m], i) => { const o = new Mesh(K[k], stuff[m]); o.position.set(...at); o.scale.setScalar(s); o.rotation.set(i * 1.3, i * 2.1, i * 0.7); inner.add(o); return o; });
    const core = new Mesh(K.ball, new MeshBasicMaterial({ color: rgb(0.90, 1, 0.42) })), halo = new Mesh(K.ball, new MeshBasicMaterial({ color: rgb(0.55, 1, 0.10), transparent: true, opacity: 0.30, depthWrite: false }));
    inner.add(core, halo);
    const bm = new MeshBasicMaterial({ color: rgb(0.80, 1, 0.55), transparent: true, opacity: 0.55, depthWrite: false }), bubs = Array.from({ length: 14 }, (_, i) => { const b = new Mesh(K.bub, bm), a = i * 2.4, r = 0.42 + 0.36 * ((i * 0.618) % 1), y = -0.6 + 1.2 * ((i * 0.37) % 1), q = Math.sqrt(Math.max(0, r * r - y * y * 0.5)); b.position.set(Math.cos(a) * q, y, Math.sin(a) * q); b.scale.setScalar(0.025 + 0.035 * ((i * 0.73) % 1)); inner.add(b); return b; });
    const body = new Mesh(K.ball, skin(U)); body.castShadow = true; body.frustumCulled = false; body.renderOrder = 2;
    const face = new Group(), dark = new MeshBasicMaterial({ color: rgb(0.01, 0.10, 0.03) }), lit = new MeshBasicMaterial({ color: rgb(1, 0.96, 0.40) }), ivory = new MeshBasicMaterial({ color: rgb(0.86, 1, 0.70) }), eyes = [];
    const deep = new MeshBasicMaterial({ color: rgb(0.0, 0.16, 0.05), transparent: true, opacity: 0.55, depthWrite: false }), gold = new MeshBasicMaterial({ color: rgb(1, 0.78, 0.12) });
    for (const s of [-1, 1]) {        // slanted, half shut: the glow of an eye in a dark hollow
      const e = new Group(), hollow = new Mesh(K.eye1, deep), sock = new Mesh(K.eye, dark), rimE = new Mesh(K.eye, gold), ball = new Mesh(K.eye, lit), slit = new Mesh(K.dot, dark), glint = new Mesh(K.dot, ivory);
      hollow.scale.set(1.34, 1.42, 1); sock.scale.set(1.14, 1.2, 1); sock.position.z = 0.006; rimE.position.z = 0.012; ball.scale.set(0.80, 0.74, 1); ball.position.set(0, -0.006, 0.018); slit.scale.set(0.024, 0.088, 1); slit.position.set(0, 0.0, 0.024); glint.scale.set(0.022, 0.022, 1); glint.position.set(0.05, 0.045, 0.03);
      e.add(hollow, sock, rimE, ball, slit, glint); if (s < 0) for (const q of [hollow, sock, rimE, ball]) q.scale.x *= -1; e.position.set(0.27 * s, 0.12, 0); e.rotation.z = 0.12 * s; face.add(e); eyes.push(e);
    }
    const maw = new Mesh(K.maw, dark), mawG = new Mesh(K.maw, deep), tongue = new Mesh(K.maw, new MeshBasicMaterial({ color: rgb(0.16, 0.62, 0.02) })); mawG.scale.set(1.12, 1.25, 1); mawG.position.y = 0.035; maw.position.z = 0.006; tongue.scale.set(0.62, 0.42, 1); tongue.position.set(0.03, -0.165, 0.010); face.add(mawG, maw, tongue);
    for (const [x, up, h] of [[-0.31, 1, 0.075], [-0.20, 1, 0.11], [-0.07, 1, 0.08], [0.07, 1, 0.095], [0.20, 1, 0.12], [0.31, 1, 0.07], [-0.14, 0, 0.07], [0.13, 0, 0.08]]) { const t = new Mesh(K.tooth, ivory); t.scale.set(0.045, h, 1); t.position.set(x, up ? topOf(x) + 0.006 : botOf(x) - 0.004, 0.03 - 0.42 * (x * x + 0.05)); if (!up) t.scale.y *= -1; face.add(t); }
    face.traverse(o => { if (o.material) o.material.side = 2; });
    for (const o of face.children) o.traverse(q => { q.renderOrder = 4; });
    g.add(inner, body, face); g.userData = { U, inner, meals, core, halo, bubs, body, face, eyes, q: new Quaternion(), last: null };
    return g;
  },
  pose(I, t) {
    const D = I.root.userData, p = t.pose || t, s = t.s || 1, U = D.U, c = p.t || 0, dir = p.dir == null ? -Math.PI / 2 : p.dir, wx = Math.cos(dir), wz = Math.sin(dir), up = p.up == null ? 1 : Math.max(0.02, p.up), gulp = p.gulp || 0;
    I.hold.position.set(t.x || 0, t.z || 0, t.y || 0); I.hold.scale.setScalar(s * (1 + 0.16 * Math.sin(Math.PI * gulp)));
    if (p.track) {                    // it rolls without slipping
      const l = D.last; D.last = { x: t.x, y: t.y };
      if (l) { const dx = t.x - l.x, dy = t.y - l.y, d = Math.hypot(dx, dy); if (d > 1e-6 && d < 80) D.q.premultiply(_q.setFromAxisAngle(_v.set(dy / d, 0, -dx / d), d / s)); }
    } else { D.last = null; D.q.setFromAxisAngle(_v.set(wz, 0, -wx), p.roll || 0); }
    U.uTurn.value.setFromMatrix4(_m.makeRotationFromQuaternion(_q.copy(D.q).invert()));
    U.uClock.value = c + (p.seed || 0); U.uGo.value = p.go || 0; U.uUp.value = up; U.uWay.value.x = wx; U.uWay.value.y = wz; U.uLump.value = 1 + 0.9 * gulp; U.uHot.value = 0.85 + 0.15 * Math.sin(c * 5) + 0.9 * gulp + 0.10 * Math.min(5, p.ate || 0);
    D.inner.quaternion.copy(D.q); D.inner.scale.set(0.94, 0.94 * up, 0.94); D.inner.position.y = -0.86 * (1 - up);
    const n = Math.min(MEALS.length, 2 + 2 * (p.ate || 0)); D.meals.forEach((o, i) => { o.visible = i < n; });
    const k = (0.20 + 0.025 * Math.min(5, p.ate || 0)) * (1 + 0.10 * Math.sin(c * 6.3) + 0.5 * gulp); D.core.scale.setScalar(k); D.halo.scale.setScalar(k * 1.75);
    // its face: turned to where it is going, up on its crown (the battle camera looks down on it), leaning the way it goes, bobbing a little as it rolls
    const el = (wz < 0 ? 66 - 10 * wz : 66 - 12 * wz) * Math.PI / 180 + 0.06 * Math.sin(c * 3.1), r = 1.07, F = D.face; F.position.set(wx * Math.cos(el) * r, (Math.sin(el) * r + 0.86) * up - 0.86, wz * Math.cos(el) * r);
    _v.set(wx * Math.cos(el), Math.sin(el), wz * Math.cos(el)); F.up.set(0, 0, -1);
    const X = new Vector3(-wz, 0, wx).multiplyScalar(wz > 0.2 ? -1 : wz < -0.2 ? 1 : 1), front = _v.clone(), Y = front.clone().cross(X);   // (upright to whoever looks up the board at it)
    if (Y.z > 0) { X.negate(); Y.negate(); } F.quaternion.setFromRotationMatrix(_m.makeBasis(X, Y, front)); F.scale.setScalar(up * (1 + 0.12 * gulp)); F.visible = up > 0.35;
    const blink = Math.sin(c * 0.9 + (p.seed || 0)) > 0.985 ? 0.15 : 1; for (const e of D.eyes) e.scale.y = blink;
  }
};
