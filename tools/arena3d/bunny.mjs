// The Molten Bunny (the 'bunny' card, 2026-12-22): "made out of like this fiery molten", as the owner put it. A bunny of lava, its skin cooling into black plates that crack open wherever it
// bends, the melt running bright between them; two long ears, blazing at their tips, and two white-hot eyes. It is made here, not loaded (its shape: tools/bunny/sculpt.mjs).
//
// t (index.html's bunLook, things3d): x, y, z (its feet), s (its size: from its middle to its nose, about), pose: {dir: the way it faces (radians on the board: 0 is +x, 90 degrees is +y),
// u: 0-1 how far through a hop it is (0: on the floor), load: 0-1 crouched to spring, run: 0-1 scampering, sq: 0-1 squashed flat, just landed, t: its clock (s), up: 0-1 how far it has welled up out of the floor, seed}
import { Bone, Skeleton, SkinnedMesh, Mesh, Group, BufferGeometry, BufferAttribute, SphereGeometry, MeshStandardMaterial, MeshBasicMaterial, Color, SRGBColorSpace, Matrix4 } from 'three';
import { BUNMESH } from './bunny-mesh.mjs';

const mix = (a, b, k) => a + (b - a) * k, sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const bytes = s => { const b = atob(s), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a.buffer; };
let GEO = null, EYE = null;
function geo() {
  if (GEO) return GEO;
  const p = new Int16Array(bytes(BUNMESH.pos)), n = new Int8Array(bytes(BUNMESH.nor)), w = new Uint8Array(bytes(BUNMESH.sw)), g = GEO = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(Float32Array.from(p, v => v / 8000), 3)); g.setAttribute('normal', new BufferAttribute(Float32Array.from(n, v => v / 127), 3));
  g.setAttribute('skinIndex', new BufferAttribute(new Uint16Array(new Uint8Array(bytes(BUNMESH.si))), 4)); g.setAttribute('skinWeight', new BufferAttribute(Float32Array.from(w, v => v / 255), 4));
  g.setIndex(new BufferAttribute(new Uint16Array(bytes(BUNMESH.ix)), 1)); return g;
}
// its skin: black plates (the cells of a scatter of points), and the melt in the cracks between them, brighter and wider the hotter it is there
const CRUST = /* glsl */`
varying vec3 vRock; uniform float uClock, uHeat;
vec3 rk3(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
float crackAt(vec3 p) {              // how far from the nearest crack
  vec3 c = floor(p - 0.5), f = p - c; float a = 9.0, b = 9.0;
  for (int i = 0; i < 8; i++) { vec3 o = vec3(float(i & 1), float((i >> 1) & 1), float((i >> 2) & 1)), d = o + 0.15 + 0.7 * rk3(c + o + 40.0) - f; float q = dot(d, d); if (q < a) { b = a; a = q; } else if (q < b) b = q; }
  return sqrt(b) - sqrt(a);
}
`;
function skin(U) {
  const m = new MeshStandardMaterial({ color: new Color().setRGB(0.15, 0.085, 0.075, SRGBColorSpace), roughness: 0.62, metalness: 0.05, envMapIntensity: 0.7 });
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = 'varying vec3 vRock;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvRock = position;');
    sh.fragmentShader = CRUST + sh.fragmentShader.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
vec3 rq = vRock * 2.7 + 0.20 * sin(vRock.yzx * 5.3 + 1.0) + 0.07 * sin(vRock.zxy * 14.0); float crk = crackAt(rq), ht = smoothstep(0.02, 0.34, crk);
{ vec3 dx = dFdx(vViewPosition), dy = dFdy(vViewPosition), r1 = cross(dy, normal), r2 = cross(normal, dx); float det = dot(dx, r1);   // the plates stand up out of the melt
  vec3 gr = sign(det) * (dFdx(ht) * r1 + dFdy(ht) * r2); vec3 bn = abs(det) * normal + gr * 0.55; if (dot(bn, bn) > 1e-12) normal = normalize(bn); }`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
{ float flow = 0.5 + 0.5 * sin(vRock.x * 4.0 - uClock * 2.1 + 2.0 * sin(vRock.y * 3.0 + uClock * 1.3) + vRock.z * 3.0);
  float tip = 1.25 * smoothstep(1.55, 2.2, vRock.y) + 0.8 * smoothstep(-1.2, -1.6, vRock.x) + 0.55 * smoothstep(0.35, 0.0, vRock.y);        // its ears' tips, its tail and its feet run hotter
  float riv = smoothstep(-0.55, 0.95, sin(vRock.x * 2.3 + 1.9 * sin(vRock.z * 2.1 + 0.7)) * sin(vRock.y * 2.9 + 1.1 * sin(vRock.x * 1.7)) + 0.25 * sin(vRock.z * 5.0 + vRock.x * 3.0));   // here a river, there barely a crack
  float wd = (0.035 + 0.23 * riv * (0.7 + 0.4 * flow) + 0.14 * tip) * (0.75 + 0.45 * uHeat), k = 1.0 - smoothstep(0.0, wd, crk), core = 1.0 - smoothstep(0.0, wd * 0.42, crk), halo = 1.0 - smoothstep(wd * 0.6, wd * 2.4, crk);
  float nv = clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
  vec3 lava = vec3(1.0, 0.13, 0.008) * k * (1.15 + 0.5 * flow) + vec3(1.0, 0.55, 0.10) * core * (0.6 + 1.1 * riv) + vec3(0.42, 0.025, 0.0) * halo * (0.25 + 0.6 * riv) + vec3(0.9, 0.16, 0.01) * tip * 0.38;
  totalEmissiveRadiance += lava * (0.75 + 0.5 * uHeat) + vec3(0.75, 0.10, 0.01) * pow(1.0 - nv, 2.5) * 0.7;
  diffuseColor.rgb *= 1.0 - 0.8 * k; }`);
  };
  m.customProgramCacheKey = () => 'bunny';
  return m;
}
export const BUNNY = {
  make() {
    const g = new Group(), turn = new Group(), U = { uClock: { value: 0 }, uHeat: { value: 0.5 } }, J = BUNMESH.joints, bones = J.map(([name]) => { const b = new Bone(); b.name = name; return b; });
    J.forEach(([, up, at], i) => { const o = up < 0 ? [0, 0, 0] : J[up][2]; bones[i].position.set(at[0] - o[0], at[1] - o[1], at[2] - o[2]); if (up >= 0) bones[up].add(bones[i]); });
    const body = new SkinnedMesh(geo(), skin(U)); body.add(bones[0]); bones[0].updateMatrixWorld(true);
    body.bind(new Skeleton(bones, J.map(([, , at]) => new Matrix4().makeTranslation(-at[0], -at[1], -at[2]))), new Matrix4()); body.castShadow = true; body.receiveShadow = false; body.frustumCulled = false;
    EYE = EYE || new SphereGeometry(1, 14, 10); const hot = new MeshBasicMaterial({ color: new Color().setRGB(1, 0.93, 0.62, SRGBColorSpace) }), eyes = [-1, 1].map(s => { const e = new Mesh(EYE, hot), j = J[1][2]; e.position.set(1.26 - j[0], 1.38 - j[1], 0.315 * s - j[2]); e.scale.set(0.09, 0.13, 0.07); e.rotation.set(0.3 * s, 0, -0.35); bones[1].add(e); return e; });
    turn.add(body); g.add(turn); g.userData = { turn, U, bones, eyes };
    return g;
  },
  pose(I, t) {
    const D = I.root.userData, p = t.pose || t, s = t.s || 1, c = p.t || 0, sd = p.seed || 0, up = p.up == null ? 1 : Math.max(0.02, p.up), u = p.u || 0, load = p.load || 0, run = p.run || 0, sq = p.sq || 0, B = D.bones, J = BUNMESH.joints;
    const air = u > 0 ? Math.sin(Math.PI * Math.min(1, u)) : 0, rise = u > 0 ? Math.cos(Math.PI * u) : 0, step = Math.sin(c * 34 + sd), still = u > 0 || run ? 0 : 1 - load;
    I.hold.position.set(t.x || 0, t.z || 0, t.y || 0); I.hold.scale.setScalar(s);
    const br = 1 + 0.022 * Math.sin(c * 3 + sd) * still, tr = load * (1 - sq) * 0.012 * Math.sin(c * 73);
    D.turn.rotation.set(0, 0, 0); D.turn.rotateY(-(p.dir || 0)); D.turn.rotateZ(0.55 * rise * Math.sqrt(air) + 0.10 * run * step);   // nose up as it springs, nose down as it comes in
    D.turn.scale.set((1 + 0.16 * sq + 0.05 * load + 0.14 * air) * (0.5 + 0.5 * up), (1 - 0.36 * sq - 0.17 * load + 0.03 * air) * br * up, (1 + 0.18 * sq + 0.06 * load - 0.05 * air) * (0.5 + 0.5 * up));
    D.turn.position.set(0, 0.10 * run * Math.abs(step), tr);
    const body = B[0], head = B[1]; body.rotation.set(0, 0, 0.03 * Math.sin(c * 2.1 + sd) * still);
    head.rotation.set(0.10 * Math.sin(c * 1.3 + sd) * still, 0.16 * Math.sin(c * 0.9 + sd * 2) * still, 0.05 * Math.sin(c * 2.6 + sd) * still - 0.20 * load - 0.18 * sq - 0.30 * rise * air);
    const flick = Math.sin(c * 1.7 + sd) > 0.94 ? Math.sin(c * 42) * 0.2 : 0;
    const vee = 0.52 + 0.16 * air + 0.12 * sq;   // its ears stand apart in a V, so from above, where a match is seen from, it is still a bunny
    B[2].rotation.set(-vee, 0, 0.42 * load + 0.70 * air * (0.6 + 0.4 * rise) - 0.35 * (u > 0 ? sm(0.55, 1, u) : 0) + 0.35 * sq + 0.10 * run * step + 0.06 * Math.sin(c * 2.2 + sd) * still + flick * still);   // its ears: laid back as it goes up, flying up as it drops
    B[3].rotation.set(vee, 0, 0.42 * load + 0.70 * air * (0.6 + 0.4 * rise) - 0.35 * (u > 0 ? sm(0.55, 1, u) : 0) + 0.35 * sq - 0.10 * run * step + 0.06 * Math.sin(c * 2.2 + sd + 1) * still);
    B[4].rotation.set(0, 0, mix(0, rise > 0 ? 0.35 : 0.85, air) + 0.7 * run * step); B[5].rotation.set(0, 0, -mix(0, rise > 0 ? 1.05 : 0.1, air) - 0.7 * run * step);   // its forepaws reach for the floor; its hind legs kick out behind it
    B[6].rotation.set(0, 0.25 * Math.sin(c * 11 + sd) * (still + run), 0);
    D.U.uClock.value = c + sd; D.U.uHeat.value = 0.45 + 0.10 * Math.sin(c * 4.3 + sd) + 0.55 * load + 0.7 * sq + 0.35 * air + 0.8 * (1 - up);
    const blink = Math.sin(c * 0.8 + sd) > 0.985 ? 0.12 : 1; for (const e of D.eyes) e.scale.y = 0.13 * blink;
  }
};
