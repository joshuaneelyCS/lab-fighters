// The Thorn Bulb (the 'bulb' card, 2026-12-29): the owner's own Meshy model (source_assets/bulb/bulb.blend), its vines carried on round its bare back and the whole of it made light by
// tools/blender/arena_models.py bulb, packed in js/arena-models.js. A ball of glowing sap in a knot of thorned vines, with two leaves. It starts small and swells as it crosses the arena, and
// here that is more than its size: young, its vines lie tight, its thorns are stubs and its sap is dim; grown, the ball bulges out between the vines, its thorns stand long and it shines.
// It rolls, and bounces as it rolls (the owner, 2026-12-30: "make it look like it's rolling... kind of bouncy rather than just like kind of floating"):
//   its body     the ball and its vines: turned over by as much ground as it covers, head over heels, flattened where it lands and stretched where it leaps
//   its vines    wound on it like springs: they start off the ball as it lands and shake till they lie still
//   its leaves   on the end of its stalk, so they go over and under with it, streaming out behind the turn, and lie flat on the floor where they come under it
//
// t (index.html's shotLook, things3d): x, y, z (its middle), s (the ball's radius), pose: {dir: the way it goes or faces (radians on the board: 0 is +x, 90 degrees is +y), grow: 0-1 how far it has
// grown, roll: how far it has rolled that way (radians), side: 0-1 how far its stalk has tipped over to one side of the way it rolls, sq: how tall it stands (1: round), slap: 1 flattened against a side
// of the arena, to -1 sprung out from it, wob: 0-1 how much its vines shake, floor: true, nothing of it goes under the floor, spin: how far it has turned about its stalk, lean: how far that leans back
// (radians), go: 0-1 how fast it is going, up: 0-1 how far it has come up, surge: 0-1 just grown a size, t: its clock (s), seed}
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
const FLOOR = `vec4 onFloor = modelMatrix * vec4(transformed, 1.0); onFloor.y = max(onFloor.y, uFloor); vec4 mvPosition = viewMatrix * onFloor; gl_Position = projectionMatrix * mvPosition;`;   // what comes under it lies flat on the floor
function vineMat(K, U) {
  const m = new MeshStandardMaterial({ map: K.bark, vertexColors: true, roughness: 0.46, metalness: 0, envMapIntensity: 0.75 });
  m.color.setRGB(0.80, 0.74, 0.66);   // (a shade darker than his, so the sap stands out between them on the arena's floor)
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = 'attribute vec3 _root; attribute float _thorn; uniform float uThorn, uClock, uWob, uFloor;\n' + sh.vertexShader.replace('#include <project_vertex>', FLOOR).replace('#include <begin_vertex>', `vec3 transformed = _thorn > 0.0 ? mix(position, _root + (position - _root) * uThorn, smoothstep(0.0, 0.25, _thorn)) : position;
{ vec3 n = normalize(_thorn > 0.0 ? _root : position); float a = dot(n, vec3(2.6, 3.4, 2.1)) - uClock * 21.0; transformed += n * uWob * (0.55 + sin(a)) + cross(n, vec3(0.3, 0.9, 0.3)) * uWob * 0.7 * cos(a * 1.3); }`);
    sh.fragmentShader = 'uniform float uGlow;\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>', LIT('0.22', '0.8'));
  };
  m.customProgramCacheKey = () => 'bulb:vines'; return m;
}
function leafMat(K, U) {
  const m = new MeshStandardMaterial({ map: K.bark, vertexColors: true, roughness: 0.5, metalness: 0, side: DoubleSide, envMapIntensity: 0.8, emissiveMap: K.bark });
  m.emissive.setScalar(0.22);        // (light comes through a leaf)
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = 'uniform float uClock, uGo, uFloor;\n' + sh.vertexShader.replace('#include <project_vertex>', FLOOR).replace('#include <begin_vertex>', `vec3 transformed = position;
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
    const K = kit(tpl), U = { uThorn: { value: 1 }, uGlow: { value: 0.6 }, uClock: { value: 0 }, uGo: { value: 0 }, uWob: { value: 0 }, uFloor: { value: -1e4 } };
    const g = new Group(), slap = new Group(), yaw = new Group(), over = new Group(), lean = new Group(), body = new Group(), stalk = new Group(), mk = (q, m) => { const o = new Mesh(q, m); o.castShadow = true; o.frustumCulled = false; return o; };
    const vines = mk(K.vines, vineMat(K, U)), ball = mk(K.ball, sapMat(K, U)), leaf = mk(K.leaf, leafMat(K, U)); vines.receiveShadow = true;
    body.add(vines, ball); stalk.add(leaf); lean.add(body, stalk); over.add(lean); yaw.add(over); slap.add(yaw); g.add(slap); g.userData = { slap, yaw, over, lean, body, stalk, ball, vines, U, K };
    return g;
  },
  pose(I, t) {
    const D = I.root.userData, p = t.pose || t, s = t.s || 1, g = cl(p.grow || 0), q = p.t || 0, sd = p.seed || 0, go = p.go || 0, up = p.up == null ? 1 : Math.max(0.02, p.up), sg = p.surge || 0, sq = p.sq || 1, sl = p.slap || 0, wob = p.wob || 0, wide = 1 + (1 - sq) * 0.8;
    const beat = 0.5 + 0.5 * Math.sin(q * (3 + 5 * g) + sd), br = 1 + (0.012 + 0.022 * g) * (beat - 0.5) * 2 + 0.05 * sg;   // it throbs, harder the fuller it is
    I.hold.position.set(t.x || 0, t.z || 0, t.y || 0); I.hold.scale.setScalar(s * up);
    D.slap.scale.set(1 - 0.36 * sl, 1 + 0.18 * sl, 1 + 0.24 * sl); D.yaw.rotation.set(0, -(p.dir || 0), 0); D.yaw.scale.set(wide, sq, wide);   // (flattened, it spreads)
    D.over.rotation.set(0, 0, -(p.roll || 0)); D.lean.rotation.set(0.05 * Math.sin(q * 2.3 + sd) * (1 - go) + 0.5 * (p.side || 0), 0, p.lean || 0); D.body.rotation.set(0, p.spin || 0, 0);
    const b = mix(0.965, 1.075, g) * br; D.ball.scale.setScalar(b); D.vines.scale.setScalar(1 + 0.4 * (br - 1));
    D.stalk.position.set(0, D.K.foot * mix(1, 1.05, g), 0); { const l = mix(1.35, 1.08, g); D.stalk.scale.set(l, l, l * 1.7); }   /* (broader than his, or from above there is next to nothing of them to see) */ D.stalk.rotation.set(0.10 * Math.sin(q * 3.7 + sd) * (0.4 + go), 0.12 * Math.sin(q * 2.9 + sd * 2), 0.34 * go + 0.05 * Math.sin(q * 2.1 + sd));
    D.U.uThorn.value = mix(0.34, 1.22, g); D.U.uGlow.value = mix(0.34, 0.95, g) * (0.9 + 0.2 * beat) + 0.5 * sg; D.U.uClock.value = q + sd; D.U.uGo.value = go; D.U.uWob.value = mix(0.05, 0.10, g) * wob; D.U.uFloor.value = p.floor ? 0.4 : -1e4;
  }
};
