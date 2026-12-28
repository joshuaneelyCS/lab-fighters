// Alpha 2.0's basic constructs (basics.mjs): what they are put together with. Materials, shapes, and the Kit that joins them: painted by their corners (vertex colours) and joined into one mesh for
// each of a handful of materials, so a whole model is few things to draw and all of them share the same few shaders.
import { Group, Mesh, Object3D, BufferGeometry, BufferAttribute, Float32BufferAttribute, IcosahedronGeometry, SphereGeometry, CylinderGeometry, ConeGeometry, TorusGeometry, BoxGeometry, TubeGeometry, LatheGeometry, ExtrudeGeometry, Shape, Vector2, CatmullRomCurve3,
  MeshStandardMaterial, MeshPhysicalMaterial, ShaderMaterial, Color, Vector3, Matrix4, Quaternion, Euler, DoubleSide, BackSide } from 'three';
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
  aura: () => shade(0.34, 2.2, 1.1),                   // light standing over a thing,
  halo: () => { const m = shade(0.60, 3.2, 1.1); m.side = BackSide; return m; }     // and round it: only behind it, so that it never veils it
};
// Standing and rolling water, cooling lava, clear ice and cut crystal: the phone's own lit material with a little more in its shader. Each is one shader for every model that has it.
// uT: its clock; uK: how big the model is in its own units (so that ripples, cracks and frost are the same size on a card and in a fight, whatever the model's units)
const wet = (m, U, name, vert, head, normal, light) => { Object.assign(m.userData, { U }); m.onBeforeCompile = sh => { Object.assign(sh.uniforms, U);
  sh.vertexShader = 'varying vec3 vObj; varying vec3 vUp;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvObj = position; vUp = normalize(mat3(modelMatrix) * normal);' + vert);
  sh.fragmentShader = 'varying vec3 vObj; varying vec3 vUp; uniform float uT, uK, uA, uB;\n' + head + sh.fragmentShader.replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + normal).replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + light); }; m.customProgramCacheKey = () => name; return m; };
const UN = (a = 0, b = 0) => ({ uT: { value: 0 }, uK: { value: 1 }, uA: { value: a }, uB: { value: b } });
const CELLS = /* glsl */`
vec3 bk3(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
float crackAt(vec3 p, out float who) {   // how far from the nearest crack, and which plate this is
  vec3 c = floor(p - 0.5), f = p - c; float a = 9.0, b = 9.0; who = 0.0;
  for (int i = 0; i < 8; i++) { vec3 o = vec3(float(i & 1), float((i >> 1) & 1), float((i >> 2) & 1)), h = bk3(c + o + 40.0), d = o + 0.15 + 0.7 * h - f; float q = dot(d, d); if (q < a) { b = a; a = q; who = h.x; } else if (q < b) b = q; }
  return sqrt(b) - sqrt(a);
}
`;
const BUMP = (h, k) => `{ vec3 dx = dFdx(vViewPosition), dy = dFdy(vViewPosition), r1 = cross(dy, normal), r2 = cross(normal, dx); float det = dot(dx, r1); vec3 gr = sign(det) * (dFdx(${h}) * r1 + dFdy(${h}) * r2), bn = abs(det) * normal + gr * ${k}; if (dot(bn, bn) > 1e-12) normal = normalize(bn); }`;
// water: ripples running over it, bright webs of light in it, pale at its edges. Its paint says how deep it is; white paint is foam, which neither ripples nor shines
MK.water = () => wet(new MeshPhysicalMaterial({ vertexColors: true, roughness: 0.12, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.2 }), UN(), 'b-water', '', /* glsl */`
float ripple(vec3 p) { vec3 q = p; q += 0.6 * sin(q.yzx * 1.3 + vec3(uT * 1.1, uT * 0.9, -uT * 1.3)); return sin(q.x * 2.1 + uT * 1.7) * sin(q.z * 2.4 - uT * 1.9 + q.y) + 0.6 * sin(q.y * 3.3 - uT * 3.1 + q.x * 1.4) * sin(q.x * 2.9 + q.z * 1.7); }
`, `float foam = smoothstep(0.62, 0.86, min(vColor.r, min(vColor.g, vColor.b))); vec3 wq = vObj / uK * 7.0; float rip = ripple(wq);
${BUMP('rip', '0.05 * uK * (1.0 - foam)')}`, `{ float nv = clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0), web = pow(1.0 - min(1.0, abs(ripple(wq * 0.8 + 3.0)) * 1.5), 5.0);
  totalEmissiveRadiance += (1.0 - foam) * (vColor.rgb * 0.34 + vec3(0.35, 0.85, 1.0) * web * 0.34 + vec3(0.45, 0.85, 1.0) * pow(1.0 - nv, 3.0) * 0.55) + foam * vec3(0.22, 0.26, 0.30); roughnessFactor = mix(roughnessFactor, 0.6, foam); }`);
// lava: black plates of cooled rock, the melt running bright in the cracks between them. Paint it with hot(how hot it is there 0-1, how brown the rock 0-1). uA: how hot all of it, uB: the plates' size
MK.lava = () => wet(new MeshStandardMaterial({ vertexColors: true, roughness: 0.62, metalness: 0.05, envMapIntensity: 0.8 }), UN(0.4, 1), 'b-lava', '', CELLS, `
vec3 lq = vObj / uK * 6.2 / uB, rq = lq + 0.20 * sin(lq.yzx * 2.0 + 1.0) + 0.07 * sin(lq.zxy * 5.0); float who, crk = crackAt(rq, who), ht = smoothstep(0.02, 0.34, crk), hot = vColor.r;
diffuseColor.rgb = mix(vec3(0.017, 0.008, 0.007), vec3(0.16, 0.055, 0.026), vColor.g) * (0.7 + 0.9 * who);
${BUMP('ht', '0.09 * uK * uB')}`, `{ float flow = 0.5 + 0.5 * sin(lq.x * 1.5 - uT * 2.1 + 2.0 * sin(lq.y * 1.1 + uT * 1.3) + lq.z * 1.1);
  float riv = smoothstep(-0.55, 0.95, sin(lq.x * 0.9 + 1.9 * sin(lq.z * 0.8 + 0.7)) * sin(lq.y * 1.1 + 1.1 * sin(lq.x * 0.6)) + 0.25 * sin(lq.z * 2.0 + lq.x));
  float wd = (0.03 + 0.12 * riv * (0.7 + 0.4 * flow) + 0.40 * hot) * (0.6 + 0.6 * uA), k = 1.0 - smoothstep(0.0, wd, crk), core = 1.0 - smoothstep(0.0, wd * 0.42, crk), halo = 1.0 - smoothstep(wd * 0.6, wd * 2.4, crk);
  float nv = clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0);
  vec3 melt = vec3(1.0, 0.13, 0.008) * k * (1.15 + 0.5 * flow) + vec3(1.0, 0.55, 0.10) * core * (0.6 + 1.1 * riv + hot) + vec3(0.30, 0.016, 0.0) * halo * (0.15 + 0.5 * riv + hot) + vec3(0.9, 0.16, 0.01) * hot * 0.38;
  totalEmissiveRadiance += melt * (0.75 + 0.6 * uA) + vec3(0.75, 0.10, 0.01) * pow(1.0 - nv, 3.0) * (0.10 + 0.4 * uA); diffuseColor.rgb *= 1.0 - 0.8 * k; }`);
// ice: clear and blue in the thick of it, white cracks inside, frost lying on whatever faces up. uA: how much frost
MK.ice = () => { const m = wet(new MeshPhysicalMaterial({ vertexColors: true, roughness: 0.08, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.5, transparent: true, opacity: 0.86 }), UN(0.75, 1), 'b-ice', '', CELLS, `
vec3 iq = vObj / uK * 3.4 / uB; float iw, icr = crackAt(iq + 0.15 * sin(iq.yzx * 3.0), iw), vein = 1.0 - smoothstep(0.0, 0.055, icr), grain = 0.5 + 0.5 * sin(iq.x * 19.0 + 3.0 * sin(iq.z * 13.0)) * sin(iq.z * 17.0 + 2.0 * sin(iq.y * 15.0));
float snow = uA * smoothstep(0.35, 0.92, vUp.y + 0.22 * (grain - 0.5)); { vec3 fc = bk3(floor(iq * 2.0) + iw * 7.0) - 0.5; normal = normalize(normal + fc * 0.16 * (1.0 - snow)); }
diffuseColor.rgb = mix(diffuseColor.rgb * (0.75 + 0.5 * iw), vec3(0.93, 0.98, 1.0), max(snow, vein * 0.5)); diffuseColor.a = mix(diffuseColor.a, 1.0, max(snow, vein * 0.6)); roughnessFactor = mix(roughnessFactor, 0.75, snow);`,
  `{ float nv = clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0), rm = pow(1.0 - nv, 2.2); totalEmissiveRadiance += vColor.rgb * 0.22 * (1.0 - snow) + vec3(0.55, 0.9, 1.0) * rm * 0.55 + vec3(0.7, 0.95, 1.0) * vein * 0.22 + vec3(0.12, 0.16, 0.2) * snow; diffuseColor.a = min(1.0, diffuseColor.a + rm * 0.4); }`); return m; };
// gem: cut crystal, flat faces that each catch the light on their own and glow a little with their own colour
MK.gem = () => wet(new MeshPhysicalMaterial({ vertexColors: true, roughness: 0.05, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 1.7, flatShading: true }), UN(), 'b-gem', '', '', '', `{ float nv = clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0), band = 0.5 + 0.5 * sin(vObj.y / uK * 9.0 + vObj.x / uK * 5.0);
  totalEmissiveRadiance += vColor.rgb * (0.16 + 0.24 * band * nv) + mix(vColor.rgb, vec3(1.0), 0.6) * pow(1.0 - nv, 3.0) * 0.7 + vec3(1.0) * pow(max(0.0, sin(uT * 2.3 + vObj.x * 3.1 + vObj.z * 2.3)), 40.0) * pow(nv, 12.0) * 0.6; }`);
const NOSHADOW = new Set(['glass', 'glow', 'flame', 'haze', 'aura', 'halo']);
// one of the game's own models in another stuff: how light or dark each point of it is drawn chooses its colour, dark to light through U.a, U.b and U.c (uGrade: how much of it is, 0-1)
export function regrade(m, a, b, c, k = 1) {
  const U = m.userData.grade = { uGa: { value: new Color(a) }, uGb: { value: new Color(b) }, uGc: { value: new Color(c) }, uGrade: { value: k } }, prev = m.onBeforeCompile, key = m.customProgramCacheKey();
  m.onBeforeCompile = (sh, r) => { prev.call(m, sh, r); Object.assign(sh.uniforms, U); sh.fragmentShader = 'uniform vec3 uGa, uGb, uGc; uniform float uGrade;\n' + sh.fragmentShader.replace('#include <opaque_fragment>', `{ float gl = dot(outgoingLight, vec3(0.2126, 0.7152, 0.0722)), gv = clamp(sqrt(gl), 0.0, 1.35);
  vec3 gc = gv < 0.5 ? mix(uGa, uGb, gv * 2.0) : mix(uGb, uGc, min(1.0, gv * 2.0 - 1.0)); gc += max(0.0, gv - 1.0) * vec3(1.5); outgoingLight = mix(outgoingLight, gc, uGrade); }
#include <opaque_fragment>`); };
  m.customProgramCacheKey = () => key + '|grade'; m.needsUpdate = true; return U;
}
const hot = (h, brown = 0.35) => new Color(clamp(h, 0, 1), clamp(brown, 0, 1), 0);   // (lava's paint)

// ---------------------------------------------------------------- shapes
const G = new Map(), geo = (k, f) => { if (!G.has(k)) G.set(k, f()); return G.get(k); };
const ball = (d = 2) => geo('ball' + d, () => new SphereGeometry(1, 8 + d * 4 - (d === 1 ? 2 : 0), 5 + d * 3 - (d === 1 ? 2 : 0)));
const ico = d => geo('ico' + d, () => new IcosahedronGeometry(1, d));
const cyl = (n = 14, top = 1) => geo('cyl' + n + '/' + top, () => new CylinderGeometry(top, 1, 1, n));
const cone = (n = 10) => geo('cone' + n, () => { const g = new ConeGeometry(1, 1, n, 4); g.translate(0, 0.5, 0); return g; });   // its foot at 0, its point at 1
const box = () => geo('box', () => new BoxGeometry(1, 1, 1));
const ring = (t = 0.12, arc = TAU, n = 40) => geo(`ring${t}/${arc}/${n}`, () => new TorusGeometry(1, t, 6, n, arc));
const chip = (w, h, d, c = 0.12) => geo(`chip${w}/${h}/${d}/${c}`, () => {   // a block with its edges and corners cut off, each cut flat: 44 triangles
  const m = Math.min(w, h, d) * c, H = [w / 2, h / 2, d / 2], P = [], q = (s, a) => s.map((k, i) => k * (i === a ? H[i] : H[i] - m)), S = [-1, 1], up = (n, ...L) => { const [a, b, e] = L, x = (b[1] - a[1]) * (e[2] - a[2]) - (b[2] - a[2]) * (e[1] - a[1]), y = (b[2] - a[2]) * (e[0] - a[0]) - (b[0] - a[0]) * (e[2] - a[2]), z = (b[0] - a[0]) * (e[1] - a[1]) - (b[1] - a[1]) * (e[0] - a[0]); if (x * n[0] + y * n[1] + z * n[2] < 0) L.reverse(); for (let i = 2; i < L.length; i++) P.push(...L[0], ...L[i - 1], ...L[i]); };
  for (let a = 0; a < 3; a++) { const b = (a + 1) % 3, e = (a + 2) % 3, v = (i, j, k) => { const o = [0, 0, 0]; o[a] = i; o[b] = j; o[e] = k; return o; };
    for (const i of S) up(v(i, 0, 0), q(v(i, -1, -1), a), q(v(i, 1, -1), a), q(v(i, 1, 1), a), q(v(i, -1, 1), a));                                 // its six sides,
    for (const i of S) for (const j of S) up(v(i, j, 0), q(v(i, j, -1), a), q(v(i, j, 1), a), q(v(i, j, 1), b), q(v(i, j, -1), b)); }                   // twelve edges
  for (const i of S) for (const j of S) for (const k of S) up([i, j, k], q([i, j, k], 0), q([i, j, k], 1), q([i, j, k], 2));                                 // and eight corners
  const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(P, 3)); g.computeVertexNormals(); return g;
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

const xtal = (n = 6, neck = 0.7, foot = 0.8, tip = 0.05) => geo(`xtal${n}/${neck}/${foot}/${tip}`, () => {   // a crystal: its foot at 0, as many sides as n, straight to its neck and then to a point at 1
  const L = [[0, foot], [neck, 1], [1, tip]], P = [], q = (y, r, i) => { const a = i / n * TAU + 0.3; return [cos(a) * r * (1 + 0.14 * sin(i * 2.7)), y - (y === neck ? 0.09 * (0.5 + 0.5 * sin(i * 1.9 + 1)) : 0), sin(a) * r * (1 + 0.14 * sin(i * 2.7))]; };
  for (let j = 0; j < 2; j++) for (let i = 0; i < n; i++) { const a = q(L[j][0], L[j][1], i), b = q(L[j][0], L[j][1], (i + 1) % n), c = q(L[j + 1][0], L[j + 1][1], i), d = q(L[j + 1][0], L[j + 1][1], (i + 1) % n); P.push(...a, ...c, ...b, ...b, ...c, ...d); }
  for (let i = 0; i < n; i++) P.push(...q(0, foot, i), ...q(0, foot, (i + 1) % n), 0, 0, 0);
  const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(P, 3)); g.computeVertexNormals(); return g;
});
const lathe = (pts, n = 28) => { const g = new LatheGeometry(pts.map(p => new Vector2(p[0], p[1])), n); g.computeVertexNormals(); return g; };   // turned on a wheel: [how far out, how high] from its foot up
const cut = (pts, deep, bev = 0.12, holes = []) => { const f = L => { const s = new Shape(); L.forEach((p, i) => i ? s.lineTo(...p) : s.moveTo(...p)); s.closePath(); return s; }, s = f(pts); s.holes = holes.map(f); const g = new ExtrudeGeometry(s, { depth: deep, bevelEnabled: bev > 0, bevelThickness: bev, bevelSize: bev, bevelSegments: 2, steps: 1, curveSegments: 8 }); g.translate(0, 0, -deep / 2); return g; };   // cut out of a plate, its edges eased: in x and y, deep along z
const coil = (R0, R1, H, turns, r, n = 14, m = 6) => tube(Array.from({ length: Math.ceil(turns * n) + 1 }, (_, i) => { const u = i / Math.ceil(turns * n), a = u * turns * TAU; return [cos(a) * lerp(R0, R1, u), u * H, sin(a) * lerp(R0, R1, u)]; }), r, Math.ceil(turns * n) * 2, m);   // a spring standing on its end
const skew = (g, f) => { g = g.index ? g.toNonIndexed() : g.clone(); const P = g.attributes.position; for (let i = 0; i < P.count; i++) P.setXYZ(i, ...f(P.getX(i), P.getY(i), P.getZ(i))); g.computeVertexNormals(); return g; };   // a shape bent by f

// ---------------------------------------------------------------- putting one together
const _p = new Vector3(), _n = new Vector3(), _m = new Matrix4(), _q = new Quaternion(), _e = new Euler();
export class Part {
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
    for (const k in this.bag) { const m = new Mesh(mergeGeometries(this.bag[k]), undefined); m.userData.mat = k; m.castShadow = !NOSHADOW.has(k); m.receiveShadow = m.castShadow; m.frustumCulled = false; m.renderOrder = k === 'glass' ? 2 : k === 'haze' || k === 'aura' || k === 'halo' || k === 'flame' ? 3 : 0; this.o.add(m); }
    this.bag = {}; return this.o;
  }
}
export class Kit {
  constructor() { this.root = new Group(); this.parts = []; }
  part(name, parent = null) { const p = new Part(name); (parent ? parent.o : this.root).add(p.o); this.parts.push(p); return p; }
  done() { for (const p of this.parts) p.done(); return this.root; }
}
const spread = (n, r = 1, turn = 0) => Array.from({ length: n }, (_, i) => { const y = 1 - (i + 0.5) / n * 2, a = i * 2.39996 + turn, k = Math.sqrt(1 - y * y); return [cos(a) * k * r, y * r, sin(a) * k * r]; });   // n points evenly over a ball
const out = p => { const v = new Vector3(...p).normalize(); const e = new Euler().setFromQuaternion(new Quaternion().setFromUnitVectors(new Vector3(0, 1, 0), v)); return [e.x, e.y, e.z]; };   // turned so that up points out from the middle
const FIRE = ['#fff6c0', '#ffd23f', '#ff8a1e', '#f0400c', '#a31606'], fire = k => ramp(FIRE, k);
export const eye2 = (p, x, y, z, r, iris = '#1a1020', white = '#ffffff') => { for (const q of [-1, 1]) { p.add(ball(2), 'gloss', white, [q * x, y, z], r); p.add(ball(2), 'gloss', iris, [q * x * 1.06, y + r * 0.22, z - r * 0.55], r * 0.68); p.add(ball(1), 'glow', '#ffffff', [q * x * 1.06 - r * 0.2, y + r * 0.72, z - r * 0.92], r * 0.2); } };   // two eyes, looking along -z
const round = (n, r, f, turn = 0) => { for (let i = 0; i < n; i++) { const a = turn + i / n * TAU; f(sin(a) * r, cos(a) * r, a, i); } };   // n places round a middle
// ---------------------------------------------------------------- a copy of one in the arena: its own materials (so that it can flash alone), its parts by name, and what every one of them does
export const flick = (t, j, n = 3, f = 14) => Math.floor(t * f + j * 2) % n === j;                    // one of a few bolts at a time
export function dress(root, size, only = {}) {   // size: how big it is in its own units (uK)
  const M = {}, P = {}, arcs = [], own = [];
  root.traverse(o => {
    if (o.isMesh && o.userData.mat) { const k = o.userData.mat; if (!M[k]) { const m = M[k] = MK[k](); if (m.uniforms) m.uniforms.uK.value = size; if (m.userData.U) m.userData.U.uK.value = size; if (only[k]) only[k](m); } o.material = M[k]; if (NOSHADOW.has(k)) o.userData.noshadow = true; }
    else if (o.name) { P[o.name] = o; if (/^arc\d/.test(o.name)) arcs.push([o, +o.name[3]]); }
  });
  return { mat: M, M: Object.values(M), P, arcs, own };
}
export const place = (I, t) => { const h = I.hold; h.position.set(t.x || 0, t.z || 0, t.y || 0); h.rotation.set(t.pitch || 0, -(t.yaw || 0), -(t.roll || 0), 'YXZ'); if (t.sc) h.scale.set(...t.sc.map(v => Math.max(1e-3, v))); else h.scale.setScalar(Math.max(1e-3, t.s || 1)); };
export function live(I, t, D, c, p) {  // where it is, its clock, and its flash (white) and tint
  place(I, t); for (const [o, j] of D.arcs) o.visible = flick(c, j);
  const f = p.flash || 0, g = p.tint; for (const m of D.M) if (m.uniforms) { m.uniforms.uT.value = c; m.uniforms.uFlash.value = f; } else { const e = f * 0.7 + (m.userData.em || 0); if (m.emissive) m.emissive.setRGB(e + (g ? g[0] : 0), e + (g ? g[1] : 0), e + (g ? g[2] : 0)); if (m.userData.U) m.userData.U.uT.value = c; }
}
export { PI, TAU, sin, cos, clamp, lerp, rnd, hash, mix, ramp, wob, MK, NOSHADOW, UN, hot, ball, ico, cyl, cone, box, ring, chip, lump, crust, tube, zig, sheet, geo, xtal, lathe, cut, coil, skew, spread, out, round, fire, FIRE };
