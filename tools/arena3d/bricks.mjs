// The Brick Wall (the 'brick' card, 2027-01-01; the owner: "replace the water wall with this... instead of the whole wall having a whole HP, let's have each individual brick have a certain amount of HP"),
// then the owner's own model of it, as it is but for two things they asked for (their words: "this is the best"; "some of the colors got to be fixed, and I think it's a little too thick, like from front to back"):
// chunky, worn blocks in red, yellow, teal and purple, locked together by jigsaw joints, two raised bars across the top of each, steel corners on the wall's two ends.
// Each brick is one of these, drawn by itself: what is left of its health shows on it (cracks run over it, its edges crumble, it is knocked askew), and with none left it flies to pieces.
// The model: tools/blender/arena_models.py brick (it thins it, cuts it along its own joints, puts its colours right and makes it light), packed in js/arena-models.js. Its cracks are worked out here, point by point.
//
// t (index.html's softs3d): x, y, z (its foot), sc: [along, up, deep], pose: {i: which brick of its wall, n: of how many, k: its health 0-1,
// flash: 0-1 just hit, push: -1 or 1 the way it was hit (down the board: 1), seed, gone: seconds since it broke (left out: it stands)}
import { Group, Mesh, MeshStandardMaterial, Color, FrontSide, SRGBColorSpace } from 'three';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), paint = h => new Color().setStyle(h, SRGBColorSpace), fract = v => v - Math.floor(v), rnd = n => fract(Math.sin(n * 127.1 + 311.7) * 43758.5453);
const BARE = ['#e88a7c', '#ffe28a', '#8fd6d8', '#c79bea'].map(paint);            // what shows where its paint is broken away
let KIT = null;
function kit(tpl) {                      // the wall's four bricks (red first, purple last, yellow and teal by turns between them), one that stands alone, and one in pieces; L, R: where each meets its neighbours, from its middle
  if (KIT) return KIT;
  const G = {}, F = window.LFArenaModels.facts.brick, J = F.joints; let mat = null;
  tpl.traverse(o => { if (!o.isMesh) return; const n = o.name.replace(/[^a-z]/g, ''); o.updateWorldMatrix(true, false); const g = o.geometry.clone(); g.applyMatrix4(o.matrixWorld); G[n] = g; if (n === 'first') mat = o.material; });
  const r = G.rubble; for (const [a, b] of [['_mid', 'aMid'], ['_in', 'aMark']]) { r.setAttribute(b, r.attributes[a]); r.deleteAttribute(a); }
  return KIT = { G, mat, F, tint: F.tint.map(paint), bricks: ['first', 'a', 'b', 'last'].map((n, k) => ({ n, c: k, L: J[k] - 30 * (k + 0.5), R: J[k + 1] - 30 * (k + 0.5) })).concat({ n: 'solo', c: 0, L: -F.solo / 2, R: F.solo / 2 }) };
}
const kind = (i, n) => n < 2 ? 4 : i <= 0 ? 0 : i >= n - 1 ? 3 : 1 + (i - 1) % 2;    // which of them a wall's i-th brick is (index.html's brickC goes by the same)
function set(K, i, n) {                  // and how it stands in a wall of n: [how much longer or shorter, how far along], so that each meets the next whatever their number. Four of them are the model as it is
  let sum = 0, was = 0; for (let j = 0; j < n; j++) { const b = K.bricks[kind(j, n)]; if (j < i) was += b.R - b.L; sum += b.R - b.L; }
  const s = 30 * n / sum; return [s, s * (was - K.bricks[kind(i, n)].L) - 30 * (i + 0.5)];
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
function skin(K, U) {                    // its own paint and steel; cracked as it is hurt (its steel stays whole)
  const m = K.mat.clone(), H = (K.F.top / 2).toFixed(2), D = (K.F.body / 2).toFixed(2); m.side = FrontSide; m.envMapIntensity = 0.95;
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = 'varying vec3 vB, vBn; varying float vMark;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvB = position; vBn = normal; vMark = 0.0;');
    sh.fragmentShader = NOISE + sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
float metal = smoothstep(0.25, 0.5, texture2D(metalnessMap, vMetalnessMapUv).b); diffuseColor.rgb *= mix(0.62, 0.55, metal);
vec3 bq = vB + uSeed * 17.0; float n1 = bkn(bq * 0.23), n2 = bkn(bq * 0.85 + 7.0), n3 = bkn(bq * 2.6 + 3.0);
vec3 cq = bq * 0.125 + 0.16 * (vec3(n1, n2, bkn(bq * 0.4 + 31.0)) - 0.5) + 0.05 * (n3 - 0.5), hb = vec3(15.0, ${H}, ${D}) - abs(vB - vec3(0.0, ${H}, 0.0));
float where = bkn(bq * 0.10 + 50.0), far = smoothstep(0.0, 0.22, uHurt * 1.15 + 0.10 * smoothstep(0.0, 0.1, uHurt) - where * 0.85) * (1.0 - metal), rim = max(min(hb.x, hb.y), min(max(hb.x, hb.y), hb.z));   // cracks: a few at first, all over it in the end (rim: how far from its nearest edge)
float crk = bkc(cq), wd = (0.014 + 0.050 * uHurt) * (0.55 + 0.9 * n2) * far, gnaw = uHurt * (1.0 + 7.5 * uHurt) * smoothstep(0.25, 0.75, bkn(bq * 0.17 + 80.0) * 0.7 + n2 * 0.3), chipped = step(0.02, uHurt) * (1.0 - metal) * (1.0 - smoothstep(gnaw - 0.25, gnaw + 0.05, max(rim, 0.0) + 0.5 * n3));   // and its edges crumble away
diffuseColor.rgb = mix(diffuseColor.rgb, uBare * (0.38 + 0.5 * n3), chipped * 0.9); diffuseColor.rgb *= 1.0 - 0.92 * far * (1.0 - smoothstep(wd * 0.6, wd * 1.3 + 0.004, crk));`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor = clamp(roughnessFactor + 0.3 * chipped, 0.05, 1.0);')
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>\nfloat bh = -0.30 * chipped; ${BUMP('bh', '1.1')}`)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * 0.10 * (1.0 - metal) + vec3(uFlash);');
  };
  m.customProgramCacheKey = () => 'brick'; return m;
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
    sh.fragmentShader = NOISE + sh.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\nfloat pn = bkn(vB * 0.85 + uSeed * 17.0), pf = bkn(vB * 2.6); diffuseColor.rgb = mix(diffuseColor.rgb * (0.72 + 0.4 * pn), mix(diffuseColor.rgb, uBare, 0.28) * (0.5 + 0.55 * pf), vMark);')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * 0.10 + vec3(uFlash);');
  };
  m.customProgramCacheKey = () => 'brick:pieces'; return m;
}
export const BRICK = {                   // one brick
  glb: 'brick',                          // (it is made from this model: tpl)
  make(tpl) {
    const K = kit(tpl), U = { uBare: { value: new Color() }, uHurt: { value: 0 }, uSeed: { value: 0 }, uFlash: { value: 0 }, uGone: { value: 0 }, uPush: { value: 1 } }, root = new Group(), lean = new Group(), M = { body: skin(K, U), rubble: pieces(U) };
    const body = new Mesh(K.G.first, M.body), rubble = new Mesh(K.G.rubble, M.rubble);
    for (const o of [body, rubble]) { o.castShadow = o !== rubble; o.receiveShadow = true; o.frustumCulled = false; }
    lean.add(body); root.add(lean, rubble); root.userData = { K, U, M, lean, body, rubble }; return root;
  },
  pose(I, t) {
    const D = I.root.userData, K = D.K, p = t.pose || t, n = Math.max(1, p.n || 1), i = clamp(p.i || 0, 0, n - 1), b = K.bricks[kind(i, n)], [s, x] = set(K, i, n), h = I.hold, hurt = clamp(1 - (p.k == null ? 1 : p.k), 0, 1), f = p.flash || 0, sd = (p.seed || 0) + i * 1.37, gone = p.gone != null, push = p.push || 1;
    h.position.set(t.x || 0, t.z || 0, t.y || 0); h.rotation.set(0, -(t.yaw || 0), 0); const S = t.sc || [t.s || 1, t.s || 1, t.s || 1]; h.scale.set(...S.map(v => Math.max(1e-3, v)));
    D.body.geometry = K.G[b.n]; for (const o of [D.body, D.rubble]) { o.scale.x = s; o.position.x = x; }
    D.M.rubble.color.copy(K.tint[b.c]).multiplyScalar(0.55); D.U.uBare.value.copy(BARE[b.c]); D.U.uHurt.value = hurt; D.U.uSeed.value = fract(sd * 0.173); D.U.uFlash.value = f * 0.55;
    D.lean.visible = !gone; D.rubble.visible = gone; D.U.uGone.value = gone ? p.gone : 0; D.U.uPush.value = push;
    if (gone) return;
    const a = hurt * hurt, r = s => (rnd(sd * 3.1 + s) - 0.5) * 2, jolt = f * (0.6 + 0.4 * hurt) * push;   // hurt, it stands askew; hit, it is shoved back and rocks
    D.lean.rotation.set(0.10 * jolt + 0.05 * a * r(1), 0.085 * a * r(2), 0.055 * a * r(3)); D.lean.position.set(0.5 * a * r(4), 0.35 * a * Math.abs(r(3)), 1.5 * jolt + 0.9 * a * r(5));
  }
};
export const BRICKWALL = {               // and a whole wall of them, for its pictures (tools/soft/pictures.mjs): pose.K: the health of each
  glb: 'brick',
  make(tpl) { const g = new Group(), I = Array.from({ length: 8 }, () => { const hold = new Group(), root = BRICK.make(tpl); hold.add(root); g.add(hold); return { hold, root }; }); g.userData = { I }; return g; },
  pose(I, t) {
    const p = t.pose || t, K = p.K || [1, 1, 1, 1], n = K.length; I.hold.position.set(t.x || 0, t.z || 0, t.y || 0); I.hold.rotation.set(0, -(t.yaw || 0), 0); I.hold.scale.setScalar(t.s || 1);
    I.root.userData.I.forEach((b, i) => { b.hold.visible = i < n && K[i] > 0; if (b.hold.visible) BRICK.pose(b, { x: (i - (n - 1) / 2) * 30, pose: { i, n, k: K[i], seed: p.seed || 2, flash: 0 } }); });
  }
};
