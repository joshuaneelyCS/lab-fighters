// The Spore Strider (the 'strider' card, 2026-12-29): the owner's own Meshy model, the Glowcap Sproutbot (source_assets/strider/strider.blend), made light by tools/blender/arena_models.py
// strider and packed in js/arena-models.js. It comes as one solid skin; here it is hung on bones (made at load: strider.json says where its joints are) and moved:
//   its jar      lies back up the screen, so that a match, seen from almost straight above, always sees its face (the back of it has no paint); the furball in it looks to the right, so
//                going left it is turned over, left for right
//   its cap      flops behind each step, and comes down over the wall it eats, gills first
//   its feet     go the way it runs, one down and carried back, the other lifted through; the lifted one of the model is laid flat when it is down
//   its arms     stream about behind it
// and the spore it leaves where a wall stood: a small toadstool, that same cap on a stem over that same foot's roots.
//
// t (index.html's striderLook, things3d): x, y, z (the floor under it), s (how tall it is), pose: {dir: the way it goes (radians on the board: 0 is +x, 90 degrees is +y), t: its clock (s), seed,
// up: 0-1 how far it has come up, run: 0-1 running, ph: its steps (1 is a left and a right), bite: -0.45 (drawing back) to 1 (its cap down on what it eats), eat: 0-1 at a wall, air: 1 held or thrown}
// The spore's t (fungus3d): x, y, z, sc: its size each way, roll, seam: how bright it glows, alpha, tint: [r, g, b, how much]
import { Mesh, SkinnedMesh, Skeleton, Bone, Group, Vector3, Matrix4, Color, BufferGeometry, Uint16BufferAttribute, Float32BufferAttribute, LatheGeometry, Vector2, MeshStandardMaterial, SRGBColorSpace } from 'three';

const TAU = Math.PI * 2, mix = (a, b, k) => a + (b - a) * k, cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sm = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); }, V = a => new Vector3(...a);
const LEAN = 0.74;                       // how far its jar lies back
let KIT = null;
function kit(tpl) {                      // the model with its bones worked out: which move each point of its skin, and how much. Bones: 0 its jar, 1 its cap, 2 and 3 its feet, 4 and 5 its arms, 6 and 7 its ankles, which go with its feet but never turn (so its legs don't twist)
  if (KIT) return KIT;
  let m = null; tpl.traverse(o => { if (o.isMesh) m = o; }); m.updateWorldMatrix(true, false);
  const g = m.geometry.clone(), J = window.LFArenaModels.facts.strider, W = g.attributes._part, A = g.attributes._along, n = g.attributes.position.count, si = new Uint16Array(n * 4), sw = new Float32Array(n * 4), at = g.attributes.position;
  for (let i = 0; i < n; i++) {
    const k = Math.round(W.getX(i)), a = k ? cl(A.getX(i)) : 0, o = i * 4, leg = k === 2 || k === 3, f = !leg ? 1 : k === 2 ? 1 - sm(0.055, 0.10, at.getY(i)) : sm(0.235, 0.31, at.getX(i));
    si[o] = 0; si[o + 1] = k; si[o + 2] = leg ? k + 4 : 0; sw[o] = 1 - a; sw[o + 1] = a * f; sw[o + 2] = a * (1 - f);
  }
  const cut = (geo, keep, about) => {    // some of its triangles, as a mesh of their own, measured from a point
    const ix = geo.index, P = geo.attributes.position, N = geo.attributes.normal, T = geo.attributes.uv, at = new Map(), p = [], q = [], t = [], I = [];
    for (let i = 0; i < ix.count; i += 3) { const f = [ix.getX(i), ix.getX(i + 1), ix.getX(i + 2)]; if (!f.every(keep)) continue; for (const v of f) { if (!at.has(v)) { at.set(v, p.length / 3); p.push(P.getX(v) - about[0], P.getY(v) - about[1], P.getZ(v) - about[2]); q.push(N.getX(v), N.getY(v), N.getZ(v)); t.push(T.getX(v), T.getY(v)); } I.push(at.get(v)); } }
    const o = new BufferGeometry(); o.setAttribute('position', new Float32BufferAttribute(p, 3)); o.setAttribute('normal', new Float32BufferAttribute(q, 3)); o.setAttribute('uv', new Float32BufferAttribute(t, 2)); o.setIndex(I); return o;
  };
  const P = g.attributes.position, cap = cut(g, v => Math.round(W.getX(v)) === 1, [J.neck[0], J.neck[1], J.neck[2]]), root = cut(g, v => Math.round(W.getX(v)) === 2 && P.getY(v) < 0.085 && P.getX(v) < -0.03, [J.feet[0][0], 0, J.feet[0][2]]);
  g.setAttribute('skinIndex', new Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new Float32BufferAttribute(sw, 4)); g.deleteAttribute('_part'); g.deleteAttribute('_along');
  const rest = [V(J.hip), V(J.neck), V(J.feet[0]), V(J.feet[1]), V(J.arms[0]), V(J.arms[1]), V(J.feet[0]), V(J.feet[1])];
  return KIT = { g, rest, cap, root, mat: m.material, inv: rest.map(p => new Matrix4().makeTranslation(-p.x, -p.y, -p.z)) };
}
function skin(K, U) {                    // its own paint, wet and glossy as Meshy has it, with the light the owner's picture gives its gills and the drops on its toes
  const m = K.mat.clone(); m.metalness = 0; m.metalnessMap = null; m.envMapIntensity = 1; if (m.map) { m.emissiveMap = m.map; m.emissive.setScalar(0.04); m.emissiveIntensity = 1; m.color.setRGB(0.74, 0.74, 0.74); }   // (deeper than its picture: the arena's light is bright)
  m.onBeforeCompile = sh => { sh.uniforms.uGills = U; sh.fragmentShader = 'uniform float uGills;\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{ vec3 q = diffuseColor.rgb; float warm = smoothstep(0.015, 0.085, q.g - q.b) * smoothstep(0.10, 0.30, q.r); totalEmissiveRadiance += (q * 0.35 + vec3(0.30, 0.085, 0.0)) * warm * uGills; }'); };
  m.customProgramCacheKey = () => 'strider'; return m;
}
const _v = new Vector3();
export const STRIDER = {
  glb: 'strider',                        // (it is made from this model: tpl)
  make(tpl) {
    const K = kit(tpl), g = new Group(), turn = new Group(), U = { value: 0.8 }, bones = K.rest.map(p => { const b = new Bone(); b.position.copy(p); return b; });
    const o = new SkinnedMesh(K.g, skin(K, U)); o.castShadow = true; o.frustumCulled = false; for (const b of bones) o.add(b);
    o.bind(new Skeleton(bones, K.inv), new Matrix4()); turn.add(o); g.add(turn); g.userData = { turn, o, bones, K, U, flip: 0, side: 1 };
    return g;
  },
  pose(I, t) {
    const D = I.root.userData, K = D.K, B = D.bones, p = t.pose || t, s = t.s || 1, c = p.t || 0, sd = p.seed || 0, up = p.up == null ? 1 : Math.max(0.02, p.up), run = p.run || 0, ph = p.ph || 0, bite = p.bite || 0, eat = p.eat || 0, air = p.air || 0, dir = p.dir || 0;
    const X = Math.cos(dir), Z = Math.sin(dir), still = 1 - run, bob = Math.abs(Math.sin(ph * TAU)), sway = Math.sin(ph * TAU);
    // the way it faces, left or right: over it goes in a quick turn (not while it shuffles about at a wall)
    if (!air && !eat && Math.abs(X) > 0.22) D.side = X < 0 ? -1 : 1; const dt = D.t == null ? 9 : cl(c - D.t, 0, 0.1); D.t = c; D.flip = D.flip ? D.flip + cl(D.side - D.flip, -dt * 16, dt * 16) : D.side; const F = Math.abs(D.flip) < 0.12 ? (D.side < 0 ? -0.12 : 0.12) : D.flip;
    I.hold.position.set(t.x || 0, t.z || 0, t.y || 0); I.hold.scale.set(s * (0.6 + 0.4 * up) * F, s * up, s * (0.6 + 0.4 * up));
    D.turn.rotation.set(0, air ? (-dir - Math.PI / 2) * Math.sign(F) : 0, 0);   // (in the air it goes round whole)
    const dx = air ? 0 : X * Math.sign(F), dz = air ? -1 : Z, go = 0.03 * run + 0.06 * bite * eat, breathe = Math.sin(c * 2.4 + sd) * still;
    const b = B[0]; b.position.set(dx * go, K.rest[0].y + 0.03 * run * bob + 0.005 * breathe - 0.03 * Math.max(0, bite) * eat + 0.05 * air, dz * go);
    b.rotation.set(-LEAN - 0.35 * air + 0.10 * run * dz + 0.13 * bite * eat * dz, 0.16 * dx, -(0.10 * run + 0.18 * bite * eat) * dx - 0.07 * run * sway + 0.03 * Math.sin(c * 1.6 + sd) * still);
    b.scale.set(1 + 0.03 * bite * eat - 0.006 * breathe, 1 - 0.05 * run * (bob - 0.5) + 0.012 * breathe - 0.06 * Math.max(0, bite) * eat, 1 + 0.02 * bite * eat); b.updateMatrix();
    const hang = (i, f) => { const o = B[i]; f(o); o.position.copy(_v.subVectors(K.rest[i], K.rest[0]).applyMatrix4(b.matrix)); o.quaternion.setFromEuler(o.rotation).premultiply(b.quaternion); };   // (what rides on its jar)
    hang(1, o => { o.rotation.set(-0.10 + 0.07 * run * Math.sin(ph * TAU * 2 + 1) + 0.30 * bite * eat * dz, 0, -0.38 * bite * eat * dx + 0.08 * run * Math.sin(ph * TAU - 0.9) + 0.03 * Math.sin(c * 1.6 + sd - 0.7) * still); o.scale.set(1 + 0.04 * bite * eat, 1 + 0.05 * run * Math.sin(ph * TAU * 2 - 0.8) - 0.03 * bite * eat, 1 + 0.04 * bite * eat); });
    for (const i of [4, 5]) hang(i, o => { const w = c * (4 + run * 5) + sd + i * 1.7; o.rotation.set(0.25 * Math.sin(w * 0.8) * (0.4 + run), 0.30 * Math.sin(w * 0.7 + 1) * (0.3 + run), (i === 4 ? 0.10 : -0.14) + 0.24 * Math.sin(w) * (0.45 + 0.75 * run) - 0.45 * eat * Math.max(0, bite)); });
    // its feet: one down and carried back under it, the other lifted through to the front
    for (const i of [0, 1]) {
      const o = B[2 + i], r = K.rest[2 + i], u = ((ph + i * 0.5) % 1 + 1) % 1, down = u < 0.5, k = down ? 1 - u * 4 : -1 + (u - 0.5) * 4, lift = (down ? 0 : Math.sin((u - 0.5) * TAU)) * run, S = mix(0.20, 0.12, Math.abs(dx)) * run, flat = i && !p.show ? 1 - 0.8 * lift - 0.35 * air : 0;   // (show: as the model stands, one foot up, for its picture)
      const tap = 0.10 * Math.max(0, Math.sin(c * 2.2 + sd + i * 3)) * still * (1 - eat);
      o.position.set(r.x + dx * k * S, r.y + 0.16 * lift + 0.08 * air - (i ? 0.055 * flat : 0), r.z + dz * (k * S + 0.02 * run) + 0.05);
      B[6 + i].position.copy(o.position); o.rotation.set(i ? -1.15 * flat : 0, (i ? -0.25 : 0.25) * run * dz * k * 0.6, (i ? 1 : -1) * (0.45 * lift + tap + 0.3 * air) - (i ? 0.10 * flat : 0)); o.scale.setScalar(1 - 0.12 * lift);
    }
    D.U.value = 0.75 + 0.12 * Math.sin(c * 2.3 + sd) + 0.45 * eat;
  }
};
export const SPORE = {
  glb: 'strider',
  make(tpl) {
    const K = kit(tpl), U = { value: 0.8 }, g = new Group(), turn = new Group(), lean = new Group(), m = skin(K, U), cream = new MeshStandardMaterial({ color: new Color().setRGB(0.66, 0.43, 0.31, SRGBColorSpace), roughness: 0.6, metalness: 0, emissive: new Color(0.03, 0.01, 0.0) });
    const add = (geo, mat, to) => { const o = new Mesh(geo, mat); o.castShadow = true; o.frustumCulled = false; to.add(o); return o; };
    const cap = add(K.cap, m, lean); cap.scale.setScalar(1.0); cap.position.set(0, 0.36, 0); add(new LatheGeometry([[0.17, 0], [0.12, 0.06], [0.095, 0.16], [0.10, 0.26], [0.14, 0.34], [0.20, 0.40]].map(q => new Vector2(...q)), 20), cream, lean); lean.rotation.x = -0.60;
    const root = add(K.root, m, turn); root.scale.setScalar(1.05); turn.add(lean); g.add(turn); g.userData = { turn, U, M: [m, cream], was: [m.color.clone(), cream.color.clone()], tint: new Color() };
    return g;
  },
  pose(I, t) {
    const D = I.root.userData, sc = t.sc || [t.s || 1, t.s || 1, t.s || 1], a = t.alpha == null ? 1 : t.alpha;
    I.hold.position.set(t.x || 0, t.z || 0, t.y || 0); I.hold.scale.set(sc[0], sc[1], sc[2]); D.turn.rotation.set(0, 0, t.roll || 0);
    D.M.forEach((m, i) => { m.color.copy(D.was[i]); if (t.tint) m.color.lerp(D.tint.setRGB(t.tint[0], t.tint[1], t.tint[2], SRGBColorSpace), t.tint[3]); if (m.transparent !== a < 1) { m.transparent = a < 1; m.needsUpdate = true; } m.opacity = a; });
    D.U.value = (t.seam == null ? 0.8 : t.seam) * a;
  }
};
