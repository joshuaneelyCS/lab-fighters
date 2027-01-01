// The Brick Wall (the 'brick' card, 2027-01-01; the owner: "replace the water wall with this... instead of the whole wall having a whole HP, let's have each individual brick have a certain amount of HP"),
// after the owner's picture (its card): chunky, worn blocks in red, yellow, teal and purple, locked together by jigsaw joints, two raised bars across the top of each, steel corners on the wall's two ends.
// Each brick is one of these, drawn by itself: what is left of its health shows on it (cracks run over it, its paint chips off, it is knocked askew), and with none left it flies to pieces.
// Their shapes: tools/blender/bricks.py. The paint is worked out here, point by point: no pictures.
//
// t (index.html's softs3d): x, y, z (its foot), sc: [along, up, deep], pose: {i: which brick of its wall, n: of how many, k: its health 0-1,
// flash: 0-1 just hit, push: -1 or 1 the way it was hit (down the board: 1), seed, gone: seconds since it broke (left out: it stands)}
import { Group, Mesh, BufferGeometry, BufferAttribute, MeshStandardMaterial, Color, SRGBColorSpace, Vector3 } from 'three';
import { BRICKMESH } from './brick-mesh.mjs';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), bytes = s => { const b = atob(s), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a.buffer; };
const paint = h => new Color().setStyle(h, SRGBColorSpace), TINT = ['#c8151d', '#f0a30a', '#0e8a96', '#7429b8'].map(paint), BARE = ['#e88a7c', '#ffe28a', '#8fd6d8', '#c79bea'].map(paint);   // its paint, and what shows where that is worn off
const fract = v => v - Math.floor(v), rnd = n => fract(Math.sin(n * 127.1 + 311.7) * 43758.5453);
const GEO = new Map();
function geo(name, m) {
  if (GEO.has(name)) return GEO.get(name);
  const p = new Int16Array(bytes(m.pos)), n = new Int8Array(bytes(m.nor)), N = p.length / 3, g = new BufferGeometry(), nor = new Float32Array(N * 3), mark = new Float32Array(N);
  for (let i = 0; i < N; i++) { for (let j = 0; j < 3; j++) nor[i * 3 + j] = n[i * 4 + j] / 127; mark[i] = n[i * 4 + 3] / 127; }
  g.setAttribute('position', new BufferAttribute(Float32Array.from(p, v => v / 100), 3)); g.setAttribute('normal', new BufferAttribute(nor, 3)); g.setAttribute('aMark', new BufferAttribute(mark, 1));
  if (m.at) g.setAttribute('aMid', new BufferAttribute(Float32Array.from(new Int16Array(bytes(m.at)), v => v / 100), 3));
  g.setIndex(new BufferAttribute(new Uint16Array(bytes(m.ix)), 1)); GEO.set(name, g); return g;
}
const NOISE = /* glsl */`
varying vec3 vB, vBn; varying float vMark; uniform vec3 uBare; uniform float uHurt, uSeed, uFlash;
vec3 bk3(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
float bkn(vec3 p) { vec3 i = floor(p), f = p - i; f = f * f * (3.0 - 2.0 * f); vec4 a = vec4(bk3(i).x, bk3(i + vec3(1, 0, 0)).x, bk3(i + vec3(0, 1, 0)).x, bk3(i + vec3(1, 1, 0)).x), b = vec4(bk3(i + vec3(0, 0, 1)).x, bk3(i + vec3(1, 0, 1)).x, bk3(i + vec3(0, 1, 1)).x, bk3(i + vec3(1, 1, 1)).x), c = mix(a, b, f.z); vec2 d = mix(c.xy, c.zw, f.y); return mix(d.x, d.y, f.x); }
float bkc(vec3 p) {                  // how far from the nearest crack: between the cells of a scatter of points
  vec3 c = floor(p - 0.5), f = p - c; float a = 9.0, b = 9.0;
  for (int i = 0; i < 8; i++) { vec3 o = vec3(float(i & 1), float((i >> 1) & 1), float((i >> 2) & 1)), d = o + 0.15 + 0.7 * bk3(c + o + 40.0) - f; float q = dot(d, d); if (q < a) { b = a; a = q; } else if (q < b) b = q; }
  return sqrt(b) - sqrt(a);
}
`;
const BUMP = (h, k) => `{ vec3 dx = dFdx(vViewPosition), dy = dFdy(vViewPosition), r1 = cross(dy, normal), r2 = cross(normal, dx); float det = dot(dx, r1); vec3 gr = sign(det) * (dFdx(${h}) * r1 + dFdy(${h}) * r2), bn = abs(det) * normal + gr * ${k}; if (dot(bn, bn) > 1e-12) normal = normalize(bn); }`;
const B = BRICKMESH.bar, H = BRICKMESH.size[1];
function skin(U, steel) {                // painted stone (steel: a corner's metal). Worn pale along every cut edge, mottled, darker round the feet of its bars and by the floor; cracked as it is hurt
  const m = new MeshStandardMaterial(steel ? { color: paint('#9ba1ac'), roughness: 0.34, metalness: 0.82, envMapIntensity: 1.15 } : { color: 0xffffff, roughness: 0.46, metalness: 0.02, envMapIntensity: 0.9 });
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = 'attribute float aMark; varying vec3 vB, vBn; varying float vMark;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvB = position; vBn = normal; vMark = aMark;');
    sh.fragmentShader = NOISE + sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
vec3 bq = vB + uSeed * 17.0; float n1 = bkn(bq * 0.23), n2 = bkn(bq * 0.85 + 7.0), n3 = bkn(bq * 2.6 + 3.0), edge = smoothstep(0.35, 0.9, vMark);
${steel ? `diffuseColor.rgb *= 0.74 + 0.34 * n2 + 0.22 * n3; diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.86, 0.88, 0.93), edge * 0.45); float crk = 1.0, chipped = 0.0;`
  : `float top = smoothstep(0.6, 0.9, vBn.y) * step(vB.y, ${(H + 0.6).toFixed(2)}), shade = 1.0;
vec2 bd = abs(vec2(abs(vB.x) - ${B[0].toFixed(2)}, vB.z)) - vec2(${B[1].toFixed(2)}, ${B[2].toFixed(2)}); shade *= mix(1.0, 0.52 + 0.48 * smoothstep(0.0, 1.9, length(max(bd, 0.0))), top);
shade *= 0.62 + 0.38 * smoothstep(0.0, 5.5, vB.y);
diffuseColor.rgb *= (0.70 + 0.42 * n1 + 0.20 * n2) * shade * (0.94 + 0.12 * n3);
float scuff = smoothstep(0.80, 0.90, bkn(bq * vec3(1.7, 1.7, 1.7) + 21.0) * 0.55 + n2 * 0.45 + 0.20 * edge);                        // little scratches, more of them by the edges
diffuseColor.rgb = mix(diffuseColor.rgb, uBare, max(edge * (0.30 + 0.55 * smoothstep(0.35, 0.7, n3)), 0.75 * scuff));
vec3 cq = bq * 0.125 + 0.16 * (vec3(n1, n2, bkn(bq * 0.4 + 31.0)) - 0.5) + 0.05 * (n3 - 0.5), hb = vec3(15.0, ${(H / 2).toFixed(2)}, 10.0) - abs(vB - vec3(0.0, ${(H / 2).toFixed(2)}, 0.0));
float where = bkn(bq * 0.10 + 50.0), far = smoothstep(0.0, 0.22, uHurt * 1.35 - 0.12 - where * 0.85), rim = max(min(hb.x, hb.y), min(max(hb.x, hb.y), hb.z));   // cracks: a few at first, all over it in the end (rim: how far from its nearest edge)
float crk = bkc(cq), wd = (0.014 + 0.050 * uHurt) * (0.55 + 0.9 * n2) * far, gnaw = uHurt * (1.0 + 7.5 * uHurt) * smoothstep(0.25, 0.75, bkn(bq * 0.17 + 80.0) * 0.7 + n2 * 0.3), chipped = step(0.02, uHurt) * (1.0 - smoothstep(gnaw - 0.25, gnaw + 0.05, max(rim, 0.0) + 0.5 * n3));   // and its edges crumble away
diffuseColor.rgb = mix(diffuseColor.rgb, uBare * (0.38 + 0.5 * n3), chipped * 0.9); diffuseColor.rgb *= 1.0 - 0.92 * far * (1.0 - smoothstep(wd * 0.6, wd * 1.3 + 0.004, crk));`}`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = clamp(roughnessFactor + 0.22 * (n2 - 0.5) + 0.3 * chipped, 0.05, 1.0);')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\nfloat bh = 0.10 * n3 + 0.10 * n2 - 0.30 * chipped; ${BUMP('bh', steel ? '0.8' : '1.1')}`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>\ntotalEmissiveRadiance += ${steel ? 'vec3(0.0)' : 'diffuseColor.rgb * 0.16'} + vec3(uFlash);`);
  };
  m.customProgramCacheKey = () => steel ? 'brick:steel' : 'brick'; return m;
}
function pieces(U) {                     // a broken brick: each piece thrown from where it was, turning, falling to the floor and sinking away
  const m = new MeshStandardMaterial({ color: 0xffffff, roughness: 0.7, metalness: 0, envMapIntensity: 0.8 });
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = `attribute float aMark; attribute vec3 aMid; varying float vMark; varying vec3 vB, vBn; uniform float uGone, uPush, uSeed;
vec3 bkh(vec3 p) { p = fract(p * vec3(0.1031, 0.1030, 0.0973)); p += dot(p, p.yxz + 33.33); return fract((p.xxy + p.yxx) * p.zyx); }
mat3 bkr(vec3 a, float t) { float c = cos(t), s = sin(t), k = 1.0 - c; return mat3(c + a.x * a.x * k, a.x * a.y * k + a.z * s, a.x * a.z * k - a.y * s, a.x * a.y * k - a.z * s, c + a.y * a.y * k, a.y * a.z * k + a.x * s, a.x * a.z * k + a.y * s, a.y * a.z * k - a.x * s, c + a.z * a.z * k); }
` + sh.vertexShader.replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
vec3 h1 = bkh(aMid * 3.1 + uSeed * 9.0), h2 = bkh(aMid * 5.3 + uSeed * 5.0 + 4.0); mat3 turn = bkr(normalize(h2 - 0.5 + 0.01), uGone * (5.0 + 9.0 * h1.y) * (1.0 - 0.45 * min(1.0, uGone))); objectNormal = turn * objectNormal;`)
      .replace('#include <begin_vertex>', `vec3 v0 = vec3((h1.x - 0.5) * 62.0 + aMid.x * 1.5, 42.0 + 74.0 * h1.y + aMid.y * 1.6, aMid.z * 2.2 + uPush * (34.0 + 62.0 * h1.z)), at = aMid; float fall = 290.0, land = (v0.y + sqrt(v0.y * v0.y + 2.0 * fall * max(0.0, aMid.y - 1.6))) / fall, air = min(uGone, land), slide = 1.0 - exp(-max(0.0, uGone - land) * 7.0);
at += v0 * air; at.y -= 0.5 * fall * air * air; at.xz += v0.xz * 0.05 * slide; float small = 1.0 - smoothstep(0.42 + 0.3 * h2.x, 0.80 + 0.3 * h2.x, uGone);   // (gone before the eye gets back to it)
vec3 transformed = at + turn * (position - aMid) * small; vMark = aMark; vB = position; vBn = normal;`);
    sh.fragmentShader = NOISE + sh.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\nfloat pn = bkn(vB * 0.85 + uSeed * 17.0), pf = bkn(vB * 2.6); diffuseColor.rgb = mix(diffuseColor.rgb * (0.72 + 0.4 * pn), mix(diffuseColor.rgb, uBare, 0.55) * (0.5 + 0.55 * pf), vMark);')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * 0.16 + vec3(uFlash);');
  };
  m.customProgramCacheKey = () => 'brick:pieces'; return m;
}
export const BRICK = {                   // one brick
  make() {
    const U = { uBare: { value: new Color() }, uHurt: { value: 0 }, uSeed: { value: 0 }, uFlash: { value: 0 }, uGone: { value: 0 }, uPush: { value: 1 } }, root = new Group(), lean = new Group(), M = { body: skin(U), steel: skin(U, true), rubble: pieces(U) };
    const bodies = BRICKMESH.body.map((b, i) => geo('body' + i, b)), body = new Mesh(bodies[0], M.body), ends = [0, 1].map(i => { const e = new Mesh(geo('steel', BRICKMESH.steel), M.steel); e.rotation.y = i ? 0 : Math.PI; return e; }), rubble = new Mesh(geo('rubble', BRICKMESH.rubble), M.rubble);
    for (const o of [body, ...ends, rubble]) { o.castShadow = o !== rubble; o.receiveShadow = true; o.frustumCulled = false; }
    lean.add(body, ...ends); root.add(lean, rubble); root.userData = { U, M, lean, body, bodies, ends, rubble, at: new Vector3() }; return root;
  },
  pose(I, t) {
    const D = I.root.userData, p = t.pose || t, n = Math.max(1, p.n || 1), i = clamp(p.i || 0, 0, n - 1), c = i % TINT.length, h = I.hold, hurt = clamp(1 - (p.k == null ? 1 : p.k), 0, 1), f = p.flash || 0, sd = (p.seed || 0) + i * 1.37, gone = p.gone != null, push = p.push || 1;
    h.position.set(t.x || 0, t.z || 0, t.y || 0); h.rotation.set(0, -(t.yaw || 0), 0); const S = t.sc || [t.s || 1, t.s || 1, t.s || 1]; h.scale.set(...S.map(v => Math.max(1e-3, v)));
    D.body.geometry = D.bodies[i > 0 ? (i < n - 1 ? 2 : 3) : i < n - 1 ? 1 : 0]; D.ends[0].visible = i === 0; D.ends[1].visible = i === n - 1;   // (the first and the last have steel on their outer corners)
    D.M.body.color.copy(TINT[c]); D.M.rubble.color.copy(TINT[c]); D.U.uBare.value.copy(BARE[c]); D.U.uHurt.value = hurt; D.U.uSeed.value = fract(sd * 0.173); D.U.uFlash.value = f * 0.55;
    D.lean.visible = !gone; D.rubble.visible = gone; D.U.uGone.value = gone ? p.gone : 0; D.U.uPush.value = push;
    if (gone) return;
    const a = hurt * hurt, r = s => (rnd(sd * 3.1 + s) - 0.5) * 2, jolt = f * (0.6 + 0.4 * hurt) * push;   // hurt, it stands askew; hit, it is shoved back and rocks
    D.lean.rotation.set(0.10 * jolt + 0.05 * a * r(1), 0.085 * a * r(2), 0.055 * a * r(3)); D.lean.position.set(0.5 * a * r(4), 0.35 * a * Math.abs(r(3)), 1.5 * jolt + 0.9 * a * r(5));
  }
};
export const BRICKWALL = {               // and a whole wall of them, for its pictures (tools/soft/pictures.mjs): pose.K: the health of each
  make() { const g = new Group(), I = Array.from({ length: 8 }, () => { const hold = new Group(), root = BRICK.make(); hold.add(root); g.add(hold); return { hold, root }; }); g.userData = { I }; return g; },
  pose(I, t) {
    const p = t.pose || t, K = p.K || [1, 1, 1, 1], n = K.length; I.hold.position.set(t.x || 0, t.z || 0, t.y || 0); I.hold.rotation.set(0, -(t.yaw || 0), 0); I.hold.scale.setScalar(t.s || 1);
    I.root.userData.I.forEach((b, i) => { b.hold.visible = i < n && K[i] > 0; if (b.hold.visible) BRICK.pose(b, { x: (i - (n - 1) / 2) * 30, pose: { i, n, k: K[i], seed: p.seed || 2, flash: 0 } }); });
  }
};
