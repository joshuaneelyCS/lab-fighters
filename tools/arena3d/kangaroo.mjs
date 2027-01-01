// The Molten Kangaroo (the 'bunny' card; the owner, 2026-12-22: "made out of like this fiery molten", a bunny then; 2027-01-01: "We're going to change the molten bunny to a molten kangaroo." Its id is still
// bunny, so what people have, duels and the Balance Lab's packs all go on). The owner's own Meshy model (source_assets/kangaroo/kangaroo.blend), made light and given its bones by
// tools/blender/arena_models.py kangaroo, and packed in js/arena-models.js. Its plates are cooled rock and the cracks between them give off light, brighter the hotter it is.
// It hops as a kangaroo does: both legs fold under it with its feet still on the floor, throw it off, trail behind it, then swing forward to land on; its tail streams out behind and its paws reach ahead.
//
// t (index.html's bunLook, things3d): x, y, z (its feet), s (its size: it is about 3.7 of these long, tail and all, and 2.9 high), pose: {dir: the way it faces (radians on the board: 0 is +x, 90 degrees is +y),
// u: 0-1 how far through a hop it is (0: on the floor), load: 0-1 crouched to spring, run: 0-1 off in little hops, sq: 0-1 folded up, just landed, t: its clock (s), up: 0-1 how far it has welled up out of the floor, seed}
import { Bone, Skeleton, SkinnedMesh, Group, Matrix4, Vector3, Uint16BufferAttribute, Float32BufferAttribute } from 'three';

const PI = Math.PI, { sin, cos, atan2, hypot } = Math, cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, k) => a + (b - a) * k, turn = a => atan2(sin(a), cos(a));
const BIG = 1.15;                        // (it is slimmer than the bunny was: drawn this much bigger, it is as easy to see)
let KIT = null;
function kit(tpl) {                      // the model on its bones: which three move each point of its skin, and how much (arena_models.py packs them in three numbers)
  if (KIT) return KIT;
  let m = null; tpl.traverse(o => { if (o.isMesh) m = o; }); m.updateWorldMatrix(true, false);
  const g = m.geometry.clone(), B = window.LFArenaModels.facts.kangaroo.bones, W = g.attributes._part, A = g.attributes._wa, C = g.attributes._wb, n = W.count, si = new Uint16Array(n * 4), sw = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) { const k = Math.round(W.getX(i)), a = A.getX(i), b = C.getX(i), o = i * 4; si[o] = k & 31; si[o + 1] = k >> 5 & 31; si[o + 2] = k >> 10; sw[o] = a; sw[o + 1] = b; sw[o + 2] = Math.max(0, 1 - a - b); }
  g.setAttribute('skinIndex', new Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new Float32BufferAttribute(sw, 4)); for (const k of ['_part', '_wa', '_wb']) g.deleteAttribute(k);
  const rest = B.map(b => new Vector3(...b[2])), id = Object.fromEntries(B.map((b, i) => [b[0], i])), on = B.map(b => b[1]), P = k => [-rest[id[k]].z, rest[id[k]].y];   // (P: a joint seen from its side: [forward, up])
  const hip = P('thighR'), knee = P('shinR'), ankle = P('footR'), l1 = hypot(knee[0] - hip[0], knee[1] - hip[1]), l2 = hypot(ankle[0] - knee[0], ankle[1] - knee[1]);
  return KIT = { g, rest, id, on, mat: m.material, inv: rest.map(p => new Matrix4().makeTranslation(-p.x, -p.y, -p.z)), hips: P('hips'), hip, ankle, l1, l2, a1: atan2(knee[1] - hip[1], knee[0] - hip[0]), a2: atan2(ankle[1] - knee[1], ankle[0] - knee[0]) };
}
function skin(K, U) {                    // its own paint; the melt in its cracks, its eyes and wherever else it runs hot gives off light, and its edges glow as thin lava does
  const m = K.mat.clone(); m.metalness = 0; m.roughness = 0.62; m.envMapIntensity = 0.7;
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U); sh.vertexShader = 'varying vec3 vRock;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvRock = position;');
    sh.fragmentShader = 'varying vec3 vRock; uniform float uClock, uHeat;\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
{ vec3 q = diffuseColor.rgb; float melt = smoothstep(0.045, 0.42, q.g), white = smoothstep(0.50, 0.85, q.g), flow = 0.5 + 0.5 * sin(vRock.z * 3.4 - uClock * 2.3 + 1.8 * sin(vRock.y * 2.7 + uClock * 1.2) + vRock.x * 2.6);
  float nv = clamp(dot(normalize(normal), normalize(vViewPosition)), 0.0, 1.0), rim = pow(1.0 - nv, 2.4);
  totalEmissiveRadiance += q * vec3(1.0, 0.80, 0.50) * melt * (0.34 + 0.26 * flow + 0.55 * uHeat) + vec3(1.0, 0.62, 0.12) * white * (0.35 + 0.3 * uHeat) + vec3(0.30, 0.022, 0.002) * smoothstep(0.10, 0.60, q.r) * (0.10 + 0.5 * uHeat) + vec3(0.90, 0.17, 0.010) * rim * (0.22 + 0.45 * uHeat);
  diffuseColor.rgb *= mix(vec3(0.62, 0.66, 0.78), vec3(0.42), melt); }`);
  };
  m.customProgramCacheKey = () => 'kangaroo'; return m;
}
// a hop, as it goes by: how far its nose is up; its ankles from its hips (forward, up); how its feet point; its tail (up, and how far it is drawn out straight); its arms reaching; its ears laid back
const HOP = [[0, 0.02, -0.14, -0.72, 0, 0, 0, 0, 0.30], [0.13, 0.40, -0.52, -1.10, -1.20, 0.20, 0.75, 0.75, 0.62], [0.42, 0.10, -0.52, -0.74, -1.25, -0.42, 1, 0.95, 0.30], [0.74, -0.10, 0.22, -0.78, -0.25, -0.40, 0.75, 0.55, -0.12], [0.90, 0.02, 0.28, -0.90, 0.18, -0.15, 0.45, 0.25, -0.28], [1, 0.04, -0.06, -0.76, 0, 0, 0.1, 0, -0.10]];
const hopAt = (u, k = HOP.findIndex(r => r[0] >= u)) => { if (k <= 0) return HOP[k < 0 ? HOP.length - 1 : 0]; const a = HOP[k - 1], b = HOP[k], t = (u - a[0]) / (b[0] - a[0]), e = t * t * (3 - 2 * t); return a.map((v, i) => mix(v, b[i], e)); };
export const KANGAROO = {
  glb: 'kangaroo',                       // (it is made from this model: tpl)
  make(tpl) {
    const K = kit(tpl), g = new Group(), turned = new Group(), U = { uClock: { value: 0 }, uHeat: { value: 0.5 } }, bones = K.rest.map((p, i) => { const b = new Bone(); b.position.copy(p); if (K.on[i] >= 0) b.position.sub(K.rest[K.on[i]]); return b; });
    const o = new SkinnedMesh(K.g, skin(K, U)); o.castShadow = true; o.receiveShadow = false; o.frustumCulled = false; bones.forEach((b, i) => (K.on[i] < 0 ? o : bones[K.on[i]]).add(b)); o.bind(new Skeleton(bones, K.inv), new Matrix4());
    turned.add(o); g.add(turned); g.userData = { turned, U, K, B: Object.fromEntries(Object.entries(K.id).map(([n, i]) => [n, bones[i]])) }; return g;
  },
  pose(I, t) {
    const { turned, U, K, B } = I.root.userData, p = t.pose || t, s = t.s || 1, c = p.t || 0, sd = p.seed || 0, up = p.up == null ? 1 : Math.max(0.02, p.up), run = p.run || 0, load = p.load || 0, sq = p.sq || 0;
    const far = p.u > 0 ? cl(p.u) : 0, little = run && !far ? ((c * 4.6 + sd) % 1 + 1) % 1 : 0, u = far || little, amp = far ? 1 : run * 0.62, air = u > 0 ? sin(PI * u) * amp : 0, still = u > 0 ? 0 : 1 - Math.max(load, sq);   // (off it goes in little hops, then the long ones)
    I.hold.position.set(t.x || 0, t.z || 0, t.y || 0); I.hold.scale.setScalar(s * BIG);
    const fold = Math.max(0.95 * load, sq), br = sin(c * 3 + sd) * still, tr = load * (1 - sq) * 0.012 * sin(c * 73);
    turned.rotation.set(0, -(p.dir || 0) - PI / 2, 0); turned.scale.set((1 + 0.10 * sq - 0.03 * air) * (0.5 + 0.5 * up), (1 - 0.13 * sq + 0.03 * air) * (1 + 0.012 * br) * up, (1 + 0.08 * sq + 0.06 * air) * (0.5 + 0.5 * up)); turned.position.set(tr, little ? 0.34 * sin(PI * little) * run : 0, 0);
    // its legs: folded under it with its feet where they stand, or thrown out as the hop has them. Worked out from the hip and the ankle: the knee goes forward
    const pitch0 = 0.10 * fold + 0.012 * br, drop = 0.42 * fold - 0.012 * br, mid = u > 0 ? hopAt(u) : null, pitch = mid ? mix(pitch0, mid[1], amp) : pitch0, hips = B.hips, hp = K.hips;
    hips.position.set(0, K.rest[K.id.hips].y - drop, K.rest[K.id.hips].z + 0.10 * fold); hips.rotation.set(pitch, 0.03 * sin(c * 1.1 + sd) * still, 0);
    const dx = K.hip[0] - hp[0], dy = K.hip[1] - hp[1], hx = hp[0] - 0.10 * fold + dx * cos(pitch) - dy * sin(pitch), hy = hp[1] - drop + dx * sin(pitch) + dy * cos(pitch);
    for (const [q, side] of [['L', -1], ['R', 1]]) {
      let vx = K.ankle[0] - hx, vy = K.ankle[1] - hy, ft = 0; if (mid) { const h = hopAt(cl(u + 0.045 * side * sin(PI * u))); vx = mix(vx, h[2], amp); vy = mix(vy, h[3], amp); ft = h[4] * amp; }
      const d = cl(hypot(vx, vy), Math.abs(K.l2 - K.l1) + 0.05, (K.l1 + K.l2) * 0.985), at = atan2(vy, vx), th = at + Math.acos(cl((K.l1 * K.l1 + d * d - K.l2 * K.l2) / (2 * K.l1 * d), -1, 1)), kx = K.l1 * cos(th), ky = K.l1 * sin(th), sh = atan2(d * sin(at) - ky, d * cos(at) - kx), r1 = turn(th - K.a1), r2 = turn(sh - K.a2);
      B['thigh' + q].rotation.x = turn(r1 - pitch); B['shin' + q].rotation.x = turn(r2 - r1); B['foot' + q].rotation.x = turn(ft - r2);
      const wv = sin(c * 2.2 + sd + side) * still, reach = mid ? mid[7] * amp : 0, flick = still && sin(c * 1.7 + sd + side * 2) > 0.95 ? sin(c * 42) * 0.16 : 0, back = (mid ? mid[8] * amp : 0) + 0.42 * load + 0.45 * sq;
      B['arm' + q].rotation.set(0.95 * reach * (1 + 0.15 * side) - 0.35 * load + 0.25 * sq + 0.05 * wv, 0, 0.10 * side * reach); B['fore' + q].rotation.x = -0.15 * reach + 0.45 * load - 0.2 * sq + 0.05 * wv;
      B['ear' + q].rotation.set(back + 0.05 * wv + flick, 0, -side * (0.10 + 0.14 * sq + 0.06 * air));       // (held a little apart, so from above, where a match is seen from, they are a pair)
    }
    B.chest.rotation.set(-0.16 * fold + (mid ? 0.10 * air : 0), 0.05 * sin(c * 0.9 + sd) * still, 0);
    B.head.rotation.set(-0.55 * pitch + 0.10 * load - 0.16 * sq + 0.05 * sin(c * 2.6 + sd) * still, 0.20 * sin(c * 0.9 + sd * 2) * still, 0.06 * sin(c * 1.3 + sd) * still);
    // its tail: up in a hook behind it as it waits, swaying; drawn out straight behind it in the air; slapped down as it lands
    const long = mid ? mid[6] * amp : 0, lift = (mid ? mid[5] * amp : 0) - 0.55 * pitch + 0.08 * load + 0.07 * sq, T = [lift, 0.40 * long, 0.70 * long, 0.95 * long, 0.90 * long], sway = still * 0.13 + 0.04 * air + 0.05 * load;
    for (let i = 0; i < 5; i++) B['tail' + (i + 1)].rotation.set(T[i] + 0.05 * sin(c * 2 + sd - i * 0.7) * still, sway * sin(c * (1.9 + 3 * load) + sd - i * 0.75), 0);
    U.uClock.value = c + sd; U.uHeat.value = 0.30 + 0.08 * sin(c * 4.3 + sd) + 0.40 * load + 0.55 * sq + 0.25 * air + 0.8 * (1 - up);
  }
};
