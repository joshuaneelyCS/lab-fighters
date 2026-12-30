// The Tide Wall and the Wave (the owner, 2026-12-30: "put the waves projectile back into the game. And also the wave wall"): standing water and rolling water, as they were in the two days of the
// elemental classes, in the look they had there as they came. Put together out of simple shapes, painted by their corners (vertex colours) and joined into one mesh for each of a handful of materials.
//
//   tide   ONE section of a Tide Wall: 30 long, its foot at 0.     t: x, y, z, sc, pose: {t: its clock, seed, k: its health 0-1, flash: 0-1 just hit}
//   wave   100 across, its foot at 0, rolling toward -z, in five slices.   t: x, y, z, s, yaw, pose: {t, seed, go: 0-1, flash, mask [5]: which slices are left, off [5]: how far each is behind}
import { Group, Mesh, BufferGeometry, BufferAttribute, Float32BufferAttribute, SphereGeometry, CylinderGeometry, MeshStandardMaterial, MeshPhysicalMaterial, Color, Vector3, Matrix4, Quaternion, Euler } from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const PI = Math.PI, TAU = PI * 2, R90 = PI / 2, sin = Math.sin, cos = Math.cos, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), lerp = (a, b, k) => a + (b - a) * k;
const rnd = seed => { let s = seed * 9301 + 49297; return () => (s = (s * 9301 + 49297) % 233280) / 233280; };
const mix = (a, b, k) => new Color(a).lerp(new Color(b), clamp(k, 0, 1));
const ramp = (list, k) => { const n = list.length - 1, i = Math.min(n - 1, Math.floor(clamp(k, 0, 0.9999) * n)); return mix(list[i], list[i + 1], clamp(k, 0, 1) * n - i); };
const both = f => { f(-1); f(1); };

// ---------------------------------------------------------------- what they are made of (each copy its own, so that one can flash alone; the shaders are shared)
const BUMP = (h, k) => `{ vec3 dx = dFdx(vViewPosition), dy = dFdy(vViewPosition), r1 = cross(dy, normal), r2 = cross(normal, dx); float det = dot(dx, r1); vec3 gr = sign(det) * (dFdx(${h}) * r1 + dFdy(${h}) * r2), bn = abs(det) * normal + gr * ${k}; if (dot(bn, bn) > 1e-12) normal = normalize(bn); }`;
// water: ripples running over it, bright webs of light in it, pale at its edges. Its paint says how deep it is; white paint is foam, which neither ripples nor shines. uT: its clock; uK: how big it is in its own units
const water = () => {
  const m = new MeshPhysicalMaterial({ vertexColors: true, roughness: 0.12, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.2 }), U = { uT: { value: 0 }, uK: { value: 1 } }; m.userData.U = U;
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = 'varying vec3 vObj;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvObj = position;');
    sh.fragmentShader = `varying vec3 vObj; uniform float uT, uK;
float ripple(vec3 p) { vec3 q = p; q += 0.6 * sin(q.yzx * 1.3 + vec3(uT * 1.1, uT * 0.9, -uT * 1.3)); return sin(q.x * 2.1 + uT * 1.7) * sin(q.z * 2.4 - uT * 1.9 + q.y) + 0.6 * sin(q.y * 3.3 - uT * 3.1 + q.x * 1.4) * sin(q.x * 2.9 + q.z * 1.7); }
` + sh.fragmentShader.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
float foam = smoothstep(0.62, 0.86, min(vColor.r, min(vColor.g, vColor.b))); vec3 wq = vObj / uK * 7.0; float rip = ripple(wq);
${BUMP('rip', '0.05 * uK * (1.0 - foam)')}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
{ float nv = clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0), web = pow(1.0 - min(1.0, abs(ripple(wq * 0.8 + 3.0)) * 1.5), 5.0);
  totalEmissiveRadiance += (1.0 - foam) * (vColor.rgb * 0.34 + vec3(0.35, 0.85, 1.0) * web * 0.34 + vec3(0.45, 0.85, 1.0) * pow(1.0 - nv, 3.0) * 0.55) + foam * vec3(0.22, 0.26, 0.30); roughnessFactor = mix(roughnessFactor, 0.6, foam); }`);
  }; m.customProgramCacheKey = () => 'lf-water'; return m;
};
const MK = {
  metal: () => new MeshStandardMaterial({ vertexColors: true, roughness: 0.26, metalness: 0.9 }),
  gloss: () => new MeshPhysicalMaterial({ vertexColors: true, roughness: 0.3, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.08 }),
  water
};

// ---------------------------------------------------------------- shapes
const G = new Map(), geo = (k, f) => { if (!G.has(k)) G.set(k, f()); return G.get(k); };
const ball = () => geo('ball', () => new SphereGeometry(1, 8, 5));
const cyl = (n = 14, top = 1) => geo('cyl' + n + '/' + top, () => new CylinderGeometry(top, 1, 1, n));
const chip = (w, h, d, c = 0.12) => geo(`chip${w}/${h}/${d}/${c}`, () => {   // a block with its edges and corners cut off, each cut flat: 44 triangles
  const m = Math.min(w, h, d) * c, H = [w / 2, h / 2, d / 2], P = [], q = (s, a) => s.map((k, i) => k * (i === a ? H[i] : H[i] - m)), S = [-1, 1], up = (n, ...L) => { const [a, b, e] = L, x = (b[1] - a[1]) * (e[2] - a[2]) - (b[2] - a[2]) * (e[1] - a[1]), y = (b[2] - a[2]) * (e[0] - a[0]) - (b[0] - a[0]) * (e[2] - a[2]), z = (b[0] - a[0]) * (e[1] - a[1]) - (b[1] - a[1]) * (e[0] - a[0]); if (x * n[0] + y * n[1] + z * n[2] < 0) L.reverse(); for (let i = 2; i < L.length; i++) P.push(...L[0], ...L[i - 1], ...L[i]); };
  for (let a = 0; a < 3; a++) { const b = (a + 1) % 3, e = (a + 2) % 3, v = (i, j, k) => { const o = [0, 0, 0]; o[a] = i; o[b] = j; o[e] = k; return o; };
    for (const i of S) up(v(i, 0, 0), q(v(i, -1, -1), a), q(v(i, 1, -1), a), q(v(i, 1, 1), a), q(v(i, -1, 1), a));                                 // its six sides,
    for (const i of S) for (const j of S) up(v(i, j, 0), q(v(i, j, -1), a), q(v(i, j, 1), a), q(v(i, j, 1), b), q(v(i, j, -1), b)); }                   // twelve edges
  for (const i of S) for (const j of S) for (const k of S) up([i, j, k], q([i, j, k], 0), q([i, j, k], 1), q([i, j, k], 2));                                 // and eight corners
  const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(P, 3)); g.computeVertexNormals(); return g;
});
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
    for (const k in this.bag) { const m = new Mesh(mergeGeometries(this.bag[k]), undefined); m.userData.mat = k; m.castShadow = m.receiveShadow = true; m.frustumCulled = false; this.o.add(m); }
    this.bag = {}; return this.o;
  }
}
class Kit {
  constructor() { this.root = new Group(); this.parts = []; }
  part(name, parent = null) { const p = new Part(name); (parent ? parent.o : this.root).add(p.o); this.parts.push(p); return p; }
  done() { for (const p of this.parts) p.done(); return this.root; }
}
const TPL = new Map();
function water3(name, size, design) {   // design: {make(K): puts it together, move(P: its parts by name, c: its clock, p: pose)}
  return {
    make() {
      if (!TPL.has(name)) { const K = new Kit(); design.make(K); TPL.set(name, K.done()); }
      const root = TPL.get(name).clone(true), M = {}, P = {};
      root.traverse(o => { if (o.isMesh) { const k = o.userData.mat; if (!M[k]) { M[k] = MK[k](); if (M[k].userData.U) M[k].userData.U.uK.value = size; } o.material = M[k]; } else if (o.name) P[o.name] = o; });
      root.userData = { P, M: Object.values(M) }; return root;
    },
    pose(I, t) {
      const D = I.root.userData, p = t.pose || t, c = (p.t || 0) + (p.seed || 0), h = I.hold, f = (p.flash || 0) * 0.7;
      h.position.set(t.x || 0, t.z || 0, t.y || 0); h.rotation.set(0, -(t.yaw || 0), 0); if (t.sc) h.scale.set(...t.sc.map(v => Math.max(1e-3, v))); else h.scale.setScalar(Math.max(1e-3, t.s || 1));
      for (const m of D.M) { m.emissive.setRGB(f, f, f); if (m.userData.U) m.userData.U.uT.value = c; }
      design.move(D.P, c, p);
    }
  };
}

// ---------------------------------------------------------------- one section of a Tide Wall: standing water in a slim frame
const DEEP = ['#0748ac', '#0f70dc', '#2b9cf4'], RAIL = '#e4eef8';
export const TIDEW = water3('tide', 11, {
  make(K) {
    const H = 24, W = 29.6, D = 8.4, R = rnd(21), b = K.part('frame'); b.add(chip(30, 3.2, D * 2 + 3, 0.3), 'metal', '#8fa9c4', [0, 1.6, 0]);
    for (const x of [-14.2, 14.2]) {
      both(z => { b.add(cyl(10), 'metal', RAIL, [x, H * 0.46, z * D * 0.86], [0.85, H * 0.92, 0.85]); b.add(ball(), 'metal', RAIL, [x, H * 0.93, z * D * 0.86], 1.4); });
      b.add(cyl(8), 'metal', RAIL, [x, H * 0.90, 0], [0.7, D * 1.7, 0.7], [R90, 0, 0]);
    }
    const w = K.part('water').at(0, 2.4, 0), top = (x, z) => H - 2.6 + 1.5 * sin(x * 0.42 + 0.7) * cos(z * 0.35) + 0.9 * sin(x * 1.07 + 2);
    const body = sheet((u, v) => { const a = u * TAU, x = lerp(-W / 2, W / 2, v), cx = Math.abs(cos(a)) ** 0.5 * Math.sign(cos(a)), sy = Math.abs(sin(a)) ** 0.5 * Math.sign(sin(a)), z = cx * D, y = (sy + 1) / 2; return [x, y * top(x, z), z * (1 - 0.16 * y)]; }, 30, 16);
    w.add(body, 'water', (x, y, z) => { const k = y / H; return k > 0.965 && sin(x * 0.9 + z * 0.8) + 0.6 * sin(x * 2.1 - z * 0.5) > 0.75 ? '#f4fcff' : ramp(DEEP, k); });
    const c = K.part('crest', w); for (let j = 0; j < 7; j++) { const x = lerp(-13, 13, (j + 0.5) / 7), z = lerp(-0.7, 0.7, R()) * D; c.add(ball(), 'gloss', j % 3 ? '#ffffff' : '#cdeeff', [x, top(x, z) - 0.2, z], lerp(0.8, 1.7, R())); }
  },
  move(P, c, p) { const k = p.k == null ? 1 : p.k; P.water.scale.set(1, 0.34 + 0.66 * k + 0.012 * sin(c * 2.3), 1); P.crest.position.y = 0.4 * sin(c * 3.1); }   // it sinks as it is hurt
});

// ---------------------------------------------------------------- the Wave
const SL = 5, WIDE = 20, HI = 13, DP = 11, CURL = 0.75, WAVES = ['#0a5ac4', '#1f8ef0', '#7fd6ff'];   // its slices, how wide each is; how high it is, how deep, how far it curls over
const rise = x => 1 + 0.07 * sin(x * 0.13 + 1) + 0.05 * sin(x * 0.31), sway = x => 1.1 * sin(x * 0.17 + 0.6);
function face(x, u) {                 // a wave cut across at x: u from its back foot (0), up over the crest (about 0.55), round the curl and back under it to its front foot (1)
  const h = HI * rise(x), d = DP, c = CURL, w = sway(x);
  const P = [[d, 0], [d * 0.72, h * 0.16], [d * 0.34, h * 0.56], [d * 0.02, h * 0.90], [-d * 0.36, h * 1.0], [-d * (0.62 + 0.14 * c), h * 0.90], [-d * (0.72 + 0.18 * c), h * (0.80 - 0.16 * c)], [-d * (0.60 + 0.06 * c), h * (0.74 - 0.14 * c)], [-d * 0.34, h * 0.62], [-d * 0.24, h * 0.34], [-d * 0.40, h * 0.10], [-d * 0.66, 0]];
  const t = clamp(u, 0, 1) * (P.length - 1), i = Math.min(P.length - 2, Math.floor(t)), f = t - i, q = j => P[clamp(j, 0, P.length - 1)];
  const cr = a => { const [p0, p1, p2, p3] = [q(i - 1)[a], q(i)[a], q(i + 1)[a], q(i + 2)[a]]; return 0.5 * (2 * p1 + (p2 - p0) * f + (2 * p0 - 5 * p1 + 4 * p2 - p3) * f * f + (3 * p1 - p0 - 3 * p2 + p3) * f * f * f); };
  return [x, Math.max(0, cr(1)), cr(0) + w];
}
export const WAVE = water3('wave', 14, {
  make(K) {
    for (let i = 0; i < SL; i++) {
      const x0 = -50 + i * WIDE, p = K.part('seg' + i), R = rnd(31 + i * 7), skin = sheet((v, u) => face(x0 + v * WIDE, u), 9, 36);
      p.add(skin, 'water', (x, y, z) => { const k = y / (HI * rise(x)), front = z - sway(x) < -DP * 0.30, lace = sin(x * 0.9 + 2.2 * sin(z * 0.5)) + sin(x * 0.37 + z * 0.8 + 1); return front && k > 0.52 && k < 0.80 || k > 0.965 ? '#ffffff' : k > 0.78 && lace > 0.9 || lace > 1.45 ? '#eefaff' : ramp(WAVES, front ? 0.15 + k * 0.95 : k * 1.02); });
      for (let j = 0; j < 11; j++) { const x = x0 + lerp(1.2, 18.8, (j + 0.5) / 11), q = face(x, lerp(0.53, 0.61, R())); p.add(ball(), 'gloss', j % 3 ? '#ffffff' : '#d6f2ff', [x, q[1], q[2]], lerp(0.8, 1.7, R())); }   // foam on its crest,
      for (let j = 0; j < 7; j++) { const x = x0 + lerp(1.5, 18.5, (j + 0.5) / 7); p.add(ball(), 'gloss', j % 2 ? '#ffffff' : '#c4ecff', [x, 0.5, sway(x) - DP * lerp(0.62, 0.80, R())], [lerp(1.1, 2.0, R()), 0.8, 1.2]); }   // foam it pushes ahead of it,
      for (let j = 0; j < 3; j++) { const x = x0 + lerp(1, 19, R()); p.add(ball(), 'gloss', '#e8faff', [x, HI * lerp(1.0, 1.28, R()), sway(x) - DP * lerp(0.3, 1.05, R())], lerp(0.35, 0.8, R())); }   // and spray
      for (const e of [0, 1]) {       // where it has been broken off: the cut end, boiling
        const c = K.part(`cap${i}${e ? 'r' : 'l'}`, p), x = x0 + e * WIDE, n = 22, pts = Array.from({ length: n + 1 }, (_, j) => face(x, j / n)), mid = [x, HI * 0.34, sway(x) + DP * 0.12];
        c.add(sheet((u, v) => { const a = pts[Math.round(v * n)]; return [x + (e ? 1 : -1) * 1.6 * sin(u * PI / 2) * (1 - 0.2 * sin(v * 20)), lerp(a[1], mid[1], u), lerp(a[2], mid[2], u)]; }, 4, n), 'water', (x2, y) => ramp([WAVES[1], WAVES[2], '#f4fcff'], y / HI));
        for (let j = 0; j < 14; j++) { const a = pts[Math.floor(R() * n)], k = R() ** 0.7; c.add(ball(), 'gloss', j % 3 ? '#ffffff' : '#cdeeff', [x + (e ? 1 : -1) * lerp(0.2, 2.2, R()), lerp(mid[1], a[1], k), lerp(mid[2], a[2], k)], lerp(0.9, 2.1, R())); }
      }
    }
  },
  move(P, c, p) {
    const on = i => i >= 0 && i < SL && (!p.mask || p.mask[i] !== false), off = i => p.off && p.off[i] || 0;
    for (let i = 0; i < SL; i++) {
      const o = P['seg' + i]; o.visible = on(i); if (!o.visible) continue; o.position.z = off(i); o.scale.y = 1 + 0.03 * sin(c * 5 + i * 0.6);
      const l = P[`cap${i}l`], r = P[`cap${i}r`]; l.visible = !on(i - 1) || Math.abs(off(i) - off(i - 1)) > 2.5; r.visible = !on(i + 1) || Math.abs(off(i) - off(i + 1)) > 2.5; l.scale.y = r.scale.y = 1 + 0.05 * sin(c * 13 + i);
    }
  }
});
