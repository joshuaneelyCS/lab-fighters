// The Thorn Bulb (the 'bulb' card, 2026-12-29): the owner's own Meshy model (source_assets/bulb/bulb.blend), its vines carried on round its bare back and the whole of it made light by
// tools/blender/arena_models.py bulb, packed in js/arena-models.js. A ball of glowing sap in a knot of thorned vines, with two leaves. It starts small and swells as it crosses the arena, and
// here that is more than its size: young, its vines lie tight, its thorns are stubs and its sap is dim; grown, the ball bulges out between the vines, its thorns stand long and it shines.
//   its body     the ball and its vines, one piece: it spins about the stalk its leaves grow on, so its thorns whirl like a saw's
//   its leaves   on the end of that stalk, so they never turn with it: they stream out behind it the way the owner's picture has them, and tremble
//
// t (index.html's shotLook, things3d): x, y, z (its middle), s (the ball's radius), pose: {dir: the way it goes or faces (radians on the board: 0 is +x, 90 degrees is +y), grow: 0-1 how far it has
// grown, spin: how far it has turned (radians), lean: how far its stalk leans back (radians), go: 0-1 how fast it is going, up: 0-1 how far it has come up, surge: 0-1 just grown a size, t: its clock (s), seed}
import { Mesh, Group, MeshPhysicalMaterial, MeshStandardMaterial, DoubleSide } from 'three';

const mix = (a, b, k) => a + (b - a) * k, cl = v => Math.min(1, Math.max(0, v));
let KIT = null;
function kit(tpl) {
  if (KIT) return KIT;
  const P = {}; tpl.updateWorldMatrix(true, true); tpl.traverse(o => { if (o.isMesh) P[o.name.replace(/[^a-z].*/, '')] = o; });
  return KIT = { vines: P.vines.geometry, ball: P.ball.geometry, leaf: P.leaf.geometry, bark: P.vines.material.map, sap: P.ball.material.map, foot: ((window.LFArenaModels.facts || {}).bulb || { foot: 0.97 }).foot };
}
// Light from the sap: up into the cracks where a vine lies on the ball (its paint is darkest there), and along every edge that is seen from the side
const LIT = (rim, soak) => `#include <emissivemap_fragment>
{ float nv = clamp(abs(dot(normalize(normal), normalize(vViewPosition))), 0.0, 1.0);
  totalEmissiveRadiance += vec3(0.30, 0.62, 0.02) * uGlow * ${soak} * pow(max(0.0, 1.0 - vColor.r), 1.6) + vec3(0.50, 0.72, 0.08) * uGlow * ${rim} * pow(1.0 - nv, 3.0); }`;
function vineMat(K, U) {
  const m = new MeshStandardMaterial({ map: K.bark, vertexColors: true, roughness: 0.46, metalness: 0, envMapIntensity: 0.75 });
  m.color.setRGB(0.80, 0.74, 0.66);   // (a shade darker than his, so the sap stands out between them on the arena's floor)
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = 'attribute vec3 _root; attribute float _thorn; uniform float uThorn;\n' + sh.vertexShader.replace('#include <begin_vertex>', 'vec3 transformed = _thorn > 0.0 ? mix(position, _root + (position - _root) * uThorn, smoothstep(0.0, 0.25, _thorn)) : position;');
    sh.fragmentShader = 'uniform float uGlow;\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>', LIT('0.22', '0.8'));
  };
  m.customProgramCacheKey = () => 'bulb:vines'; return m;
}
function leafMat(K, U) {
  const m = new MeshStandardMaterial({ map: K.bark, vertexColors: true, roughness: 0.5, metalness: 0, side: DoubleSide, envMapIntensity: 0.8, emissiveMap: K.bark });
  m.emissive.setScalar(0.22);        // (light comes through a leaf)
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = 'uniform float uClock, uGo;\n' + sh.vertexShader.replace('#include <begin_vertex>', `vec3 transformed = position;
{ float d = length(position.xz), k = d * d * (0.05 + 0.05 * uGo), f = uClock * (3.0 + 15.0 * uGo) - d * 3.4;
  transformed.y += k * sin(f) - 0.10 * uGo * d * d; transformed.z += k * 0.8 * sin(f * 0.83 + position.y * 4.0); }`);
    sh.fragmentShader = 'uniform float uGlow;\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>', LIT('0.25', '0.3'));
  };
  m.customProgramCacheKey = () => 'bulb:leaf'; return m;
}
function sapMat(K, U) {               // the ball: his paint, bubbles and all, lit from inside, under a wet skin; brightest at its edge, as in the picture
  const m = new MeshPhysicalMaterial({ map: K.sap, roughness: 0.16, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 0.7, emissiveMap: K.sap });
  m.color.setRGB(1.3, 0.86, 0.25); m.emissive.setRGB(1.6, 0.86, 0.08);
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.fragmentShader = 'uniform float uGlow, uClock;\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
{ float nv = clamp(abs(dot(normalize(normal), normalize(vViewPosition))), 0.0, 1.0);
  totalEmissiveRadiance *= 0.15 + 0.75 * uGlow;
  totalEmissiveRadiance += vec3(0.85, 0.80, 0.02) * uGlow * 0.6 * pow(1.0 - nv, 2.2) * smoothstep(0.05, 0.5, diffuseColor.g); }`);
  };
  m.customProgramCacheKey = () => 'bulb:sap'; return m;
}
export const BULB = {
  glb: 'bulb',                         // (it is made from this model: tpl)
  make(tpl) {
    const K = kit(tpl), U = { uThorn: { value: 1 }, uGlow: { value: 0.6 }, uClock: { value: 0 }, uGo: { value: 0 } };
    const g = new Group(), yaw = new Group(), lean = new Group(), body = new Group(), stalk = new Group(), mk = (q, m) => { const o = new Mesh(q, m); o.castShadow = true; o.frustumCulled = false; return o; };
    const vines = mk(K.vines, vineMat(K, U)), ball = mk(K.ball, sapMat(K, U)), leaf = mk(K.leaf, leafMat(K, U)); vines.receiveShadow = true;
    body.add(vines, ball); stalk.add(leaf); lean.add(body, stalk); yaw.add(lean); g.add(yaw); g.userData = { yaw, lean, body, stalk, ball, vines, U, K };
    return g;
  },
  pose(I, t) {
    const D = I.root.userData, p = t.pose || t, s = t.s || 1, g = cl(p.grow || 0), q = p.t || 0, sd = p.seed || 0, go = p.go || 0, up = p.up == null ? 1 : Math.max(0.02, p.up), sg = p.surge || 0;
    const beat = 0.5 + 0.5 * Math.sin(q * (3 + 5 * g) + sd), br = 1 + (0.012 + 0.022 * g) * (beat - 0.5) * 2 + 0.05 * sg;   // it throbs, harder the fuller it is
    I.hold.position.set(t.x || 0, t.z || 0, t.y || 0); I.hold.scale.setScalar(s * up);
    D.yaw.rotation.set(0, -(p.dir || 0), 0); D.lean.rotation.set(0.05 * Math.sin(q * 2.3 + sd) * (1 - go), 0, p.lean || 0); D.body.rotation.set(0, p.spin || 0, 0);
    const b = mix(0.965, 1.075, g) * br; D.ball.scale.setScalar(b); D.vines.scale.setScalar(1 + 0.4 * (br - 1));
    D.stalk.position.set(0, D.K.foot * mix(1, 1.05, g), 0); { const l = mix(1.35, 1.08, g); D.stalk.scale.set(l, l, l * 1.7); }   /* (broader than his, or from above there is next to nothing of them to see) */ D.stalk.rotation.set(0.10 * Math.sin(q * 3.7 + sd) * (0.4 + go), 0.12 * Math.sin(q * 2.9 + sd * 2), 0.34 * go + 0.05 * Math.sin(q * 2.1 + sd));
    D.U.uThorn.value = mix(0.34, 1.22, g); D.U.uGlow.value = mix(0.34, 0.95, g) * (0.9 + 0.2 * beat) + 0.5 * sg; D.U.uClock.value = q + sd; D.U.uGo.value = go;
  }
};
