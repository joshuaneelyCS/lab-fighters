// One of the Cyber Piranhas (the 'piranha' card, 2027-01-01; the owner: "like a pack of piranhas, robot piranhas"): the owner's own Meshy model, the "Cybernetic War Beast" (source_assets/piranha/piranha.blend),
// made light by tools/blender/arena_models.py piranha and packed in js/arena-models.js. A pack is so many of these, each drawn by itself. It comes as one solid skin; here it is hung on bones
// (made at load: piranha.json says where its joints are) and swims:
//   its tail     a wave runs back along it, each joint after the one before and further out, and its head swings a little the other way, as a fish's does. The harder it swims, the quicker and wider
//   its jaw      the model has it wide open: it opens slowly and snaps shut, each in its own time
//   its body     rolls and banks as it weaves, which is when a match, seen from almost straight above, sees its eyes and its red fins
//
// t (index.html's shotLook, things3d): x, y, z, s (how long it is), yaw (0: nose up the board), pose: {t: its clock (s), seed, go: 0-1 how hard it swims, bank: how far it leans over (radians),
// bite: 0 shut - 1 wide (left out: it snaps by itself), flash: 0-1 just hit, wet: 0-1 sped up by water: its red light burns brighter and it beats quicker}
import { SkinnedMesh, Skeleton, Bone, Group, Matrix4, Vector3, Uint16BufferAttribute, Float32BufferAttribute } from 'three';

const TAU = Math.PI * 2, { sin } = Math, cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sm = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); }, fr1 = x => ((x % 1) + 1) % 1, V = a => new Vector3(...a);
const SHUT = 0.36, WIDE = -0.10;         // how far its jaw turns from where the model has it: shut, and wide open
let KIT = null;
function kit(tpl) {                      // the model with its bones worked out: which move each point of its skin, and how much. Bones: 0 its body, 1 its jaw, 2 and 3 the fins at its sides, 4, 5 and 6 along its tail, each on the one before
  if (KIT) return KIT;
  let m = null; tpl.traverse(o => { if (o.isMesh) m = o; }); m.updateWorldMatrix(true, false);
  const g = m.geometry.clone(), J = window.LFArenaModels.facts.piranha, W = g.attributes._part, A = g.attributes._along, P = g.attributes.position, n = P.count, si = new Uint16Array(n * 4), sw = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) {
    const k = Math.round(W.getX(i)), a = k ? cl(A.getX(i)) : 0, o = i * 4, z = P.getZ(i), back = P.getY(i) > 0.125 && z < 0.185 ? 0 : 1;   // (the tall fin on its back is part of its body, however far back it reaches)
    if (k) { si[o + 1] = k; sw[o] = 1 - a; sw[o + 1] = a; continue; }
    const s1 = sm(J.tail[0][2] - 0.05, J.tail[0][2] + 0.05, z) * back, s2 = sm(J.tail[1][2] - 0.035, J.tail[1][2] + 0.035, z) * back, s3 = sm(J.tail[2][2] - 0.02, J.tail[2][2] + 0.02, z) * back;
    si[o + 1] = 4; si[o + 2] = 5; si[o + 3] = 6; sw[o] = 1 - s1; sw[o + 1] = s1 * (1 - s2); sw[o + 2] = s1 * s2 * (1 - s3); sw[o + 3] = s1 * s2 * s3;
  }
  g.setAttribute('skinIndex', new Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new Float32BufferAttribute(sw, 4)); g.deleteAttribute('_part'); g.deleteAttribute('_along');
  const rest = [V([0, 0, 0]), V(J.hinge), V(J.fins[0]), V(J.fins[1]), ...J.tail.map(V)];
  return KIT = { g, rest, on: [-1, 0, 0, 0, 0, 4, 5], mat: m.material, inv: rest.map(p => new Matrix4().makeTranslation(-p.x, -p.y, -p.z)) };
}
function skin(K, U) {                    // its own paint, its steel a little brighter for the arena, and its eyes, its seams and the red of its fins giving off light
  const m = K.mat.clone(); m.metalness = 0.55; m.roughness = 1; m.envMapIntensity = 1.25; m.color.setRGB(1.78, 1.68, 1.92); m.emissiveMap = null;
  m.onBeforeCompile = sh => { sh.uniforms.uRed = U.red; sh.fragmentShader = 'uniform float uRed;\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{ vec3 q = diffuseColor.rgb; float red = smoothstep(0.05, 0.40, q.r - 1.15 * max(q.g, q.b)); diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.50, 0.004, 0.018), red * 0.85); totalEmissiveRadiance += vec3(0.95, 0.006, 0.030) * red * uRed; }'); };
  m.customProgramCacheKey = () => 'piranha'; return m;
}
export const PIRANHA = {
  glb: 'piranha',                        // (it is made from this model: tpl)
  make(tpl) {
    const K = kit(tpl), g = new Group(), U = { red: { value: 0.8 } }, bones = K.rest.map((p, i) => { const b = new Bone(), on = K.on[i]; b.position.copy(p); if (on >= 0) b.position.sub(K.rest[on]); return b; });
    const mat = skin(K, U), o = new SkinnedMesh(K.g, mat); o.castShadow = true; o.frustumCulled = false; bones.forEach((b, i) => (K.on[i] < 0 ? o : bones[K.on[i]]).add(b)); o.bind(new Skeleton(bones, K.inv), new Matrix4()); g.add(o);
    g.userData = { B: bones, K, U, mat, t: null, ph: 0 }; return g;
  },
  pose(I, t) {
    const D = I.root.userData, B = D.B, p = t.pose || t, c = p.t || 0, sd = p.seed || 0, go = p.go == null ? 1 : p.go, wet = p.wet || 0, h = I.hold, rate = 1.3 + 3.1 * go + 2.2 * wet;
    const dt = D.t == null || c < D.t || c - D.t > 0.3 ? null : c - D.t; D.t = c; D.ph = dt == null ? c * rate + sd * 0.37 : D.ph + dt * rate;   // (its beat is added up, so it never jumps as it speeds up)
    const w = TAU * D.ph, a = 0.13 + 0.19 * go + 0.05 * wet;
    h.position.set(t.x || 0, t.z || 0, t.y || 0); h.rotation.set(0, -(t.yaw || 0), 0); if (t.sc) h.scale.set(...t.sc.map(v => Math.max(1e-3, v))); else h.scale.setScalar(Math.max(1e-3, t.s || 1));
    B[0].position.set(0.016 * go * sin(w - 0.5), 0.010 * sin(c * 3.1 + sd * 2), 0); B[0].rotation.set(0.05 * sin(c * 2.6 + sd * 1.7), -0.34 * a * sin(w), (p.bank || 0) + (0.12 + 0.24 * go) * sin(c * (2.1 + 2.2 * go) + sd * 2.3), 'YXZ');
    B[4].rotation.y = 0.75 * a * sin(w - 0.7); B[5].rotation.y = 1.25 * a * sin(w - 1.5); B[6].rotation.set(0, 1.75 * a * sin(w - 2.4), (0.25 + 0.55 * go) * sin(w - 1.6), 'YXZ');   // (its tail fin twists as it sweeps, as an oar does, so its red shows from above)
    const beat = fr1(c / (0.62 + 0.13 * fr1(sd * 0.618)) + sd * 0.37), open = p.bite != null ? p.bite : beat < 0.70 ? 0.25 + 0.75 * sm(0, 0.62, beat) : 1 - sm(0.70, 0.80, beat) + 0.25 * sm(0.90, 1, beat);
    B[1].rotation.x = SHUT + (WIDE - SHUT) * open;
    for (const [i, d] of [[2, 1], [3, -1]]) B[i].rotation.set(0, d * 0.10 * go, d * (0.46 + (0.10 + 0.14 * go) * sin(w * 0.5 + d * 0.5)));   // (held out a little further than the model has them: seen from above they are most of its red)
    D.U.red.value = 1.15 + 0.12 * sin(c * 9 + sd) + 0.9 * wet; const f = (p.flash || 0) * 0.7; D.mat.emissive.setRGB(f, f, f);
  }
};
