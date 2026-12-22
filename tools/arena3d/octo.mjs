// The Mimic Octopus (the 'octo' card, 2026-12-22): the owner's own Meshy model, Squiggles (source_assets/octopus/octopus.blend), made light by tools/blender/arena_models.py octopus and
// packed in js/arena-models.js. It comes as one solid skin; here it is hung on bones (made at load, along the middle line of each arm: octo.json) and moved:
//   its arms     seven of them always feel about, a wave running out along each; the eighth, in front, is the one with fingers: it stretches out to what it grabs and brings it back
//   its mouth    the round tube of it opens wide and puckers
//   its head     breathes, and swells with what is in it
//
// t (index.html's octoLook, things3d): x, y, z (the floor under it), s (board units to one of the model's), pose: {dir: the way it faces (radians on the board: 0 is +x, 90 degrees is +y),
// up: 0-1 how far it has come up, t: its clock (s), seed, open: 0-1 its mouth, full: 0-1 something in its head, chew: 0-1 working on it, squash: -1 to 1, low: 0-1 crouched,
// grab: null or {k: 0-1 how far its arm is out, x, y, z: where to, on the board}}
import { SkinnedMesh, Skeleton, Bone, Group, Vector3, Quaternion, Matrix4, Uint16BufferAttribute, Float32BufferAttribute } from 'three';

const mix = (a, b, k) => a + (b - a) * k, sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const NECK = 0.30, MIDX = -0.31;         // where its head sits on its arms, and the middle of its head
const PER = 10, KEPT = 3;                // the points of an arm's middle line, a bone on each, and how many of its last stretches keep their length as it reaches (its wrist and fingers). Bones: 0 its body, 1 its head, 2 its mouth, then each arm's

let KIT = null;
function kit(tpl) {                      // the model with its bones worked out: which move each point of its skin, and how much
  if (KIT) return KIT;
  let m = null; tpl.traverse(o => { if (o.isMesh) m = o; }); m.updateWorldMatrix(true, false);
  const g = m.geometry.clone(), J = window.LFArenaModels.facts.octo, P = g.attributes.position, W = g.attributes._part, A = g.attributes._along, n = P.count, si = new Uint16Array(n * 4), sw = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) {
    const k = Math.round(W.getX(i)), x = P.getX(i), y = P.getY(i), z = P.getZ(i), o = i * 4;
    if (k > 0) { const u = Math.min(1, Math.max(0, A.getX(i))) * (PER - 1), b = Math.min(PER - 2, Math.floor(u)), f = u - b, at = 3 + (k - 1) * PER; si[o] = at + b; si[o + 1] = at + b + 1; sw[o] = 1 - f; sw[o + 1] = f; continue; }
    const h = sm(NECK - 0.12, NECK + 0.16, y), q = h * sm(0.10, 0.24, x) * (1 - sm(0.20, 0.30, Math.hypot(y - J.mouth[1], z - J.mouth[2])));
    si[o] = 0; si[o + 1] = 1; si[o + 2] = 2; sw[o] = 1 - h; sw[o + 1] = h - q; sw[o + 2] = q;
  }
  g.setAttribute('skinIndex', new Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new Float32BufferAttribute(sw, 4)); g.deleteAttribute('_part'); g.deleteAttribute('_along');
  const rest = [new Vector3(0, 0, 0), new Vector3(MIDX, NECK, 0), new Vector3(0.16, J.mouth[1], J.mouth[2])];
  const arms = J.arms.map((l, k) => { const c = Array.from({ length: PER }, (_, i) => { const u = i / (PER - 1) * (l.length - 1), b = Math.min(l.length - 2, Math.floor(u)); return new Vector3(...l[b]).lerp(new Vector3(...l[b + 1]), u - b); }); rest.push(...c); return { c, at: 3 + k * PER, dir: new Vector3(c[PER - 1].x - c[0].x, 0, c[PER - 1].z - c[0].z).normalize(), tan: c.map((p, i) => new Vector3().subVectors(c[Math.min(PER - 1, i + 1)], c[Math.max(0, i - 1)]).normalize()) }; });
  return KIT = { g, rest, arms, mouth: new Vector3(...J.mouth), mat: m.material, inv: rest.map(p => new Matrix4().makeTranslation(-p.x, -p.y, -p.z)) };
}
const UP = new Vector3(0, 1, 0), _q = new Quaternion(), _q2 = new Quaternion(), _p = new Vector3(), _d = new Vector3(), _s = new Vector3(), _a = new Vector3(), _b = new Vector3(), _c = new Vector3(), _t = new Vector3(), _v = new Vector3();
const bez = (o, a, b, c, d, u) => { const v = 1 - u; return o.set(0, 0, 0).addScaledVector(a, v * v * v).addScaledVector(b, 3 * v * v * u).addScaledVector(c, 3 * v * u * u).addScaledVector(d, u * u * u); };

export const OCTO = {
  glb: 'octo',                           // (it is made from this model: tpl)
  make(tpl) {
    const K = kit(tpl), g = new Group(), turn = new Group(), mat = K.mat.clone(), bones = K.rest.map(p => { const b = new Bone(); b.position.copy(p); return b; });
    mat.metalness = 0; mat.metalnessMap = null; mat.roughness = 0.42; mat.roughnessMap = null; mat.envMapIntensity = 1;   // wet
    if (mat.map) { mat.emissiveMap = mat.map; mat.emissive.setScalar(0.04); mat.color.setRGB(0.80, 0.80, 0.80);   // (a little deeper than its picture: the arena's light is bright)
      mat.emissiveIntensity = 1; }
    const o = new SkinnedMesh(K.g, mat); o.castShadow = true; o.frustumCulled = false; for (const b of bones) o.add(b);
    o.bind(new Skeleton(bones, K.inv), new Matrix4());
    turn.add(o); g.add(turn); g.userData = { turn, o, bones, K };
    return g;
  },
  pose(I, t) {
    const D = I.root.userData, K = D.K, B = D.bones, p = t.pose || t, s = t.s || 1, q = p.t || 0, sd = p.seed || 0, up = p.up == null ? 1 : Math.max(0.02, p.up), full = p.full || 0, chew = p.chew || 0, low = p.low || 0, open = p.open || 0, sq = p.squash || 0;
    I.hold.position.set(t.x || 0, t.z || 0, t.y || 0); I.hold.scale.setScalar(s * up);
    D.turn.rotation.set(0, -(p.dir || 0), 0);
    // its head: breathing, down as it crouches, round with what is in it, and working on it as it chews
    const br = 0.018 * Math.sin(q * 2.6 + sd), ch = chew * Math.sin(q * 17), H = B[1], M = B[2];
    H.position.set(K.rest[1].x - 0.05 * low, K.rest[1].y - 0.07 * low + 0.012 * Math.sin(q * 2.6 + sd), 0.02 * chew * Math.sin(q * 8.5));
    H.scale.set(1 + 0.16 * full - br + 0.05 * ch - 0.10 * sq, 1 + 0.10 * full + br - 0.06 * ch + 0.16 * sq - 0.08 * low, 1 + 0.18 * full - br + 0.05 * ch - 0.10 * sq);
    H.rotation.set(0.05 * chew * Math.sin(q * 8.5), 0, -0.06 * open + 0.10 * low);
    // its mouth goes with its head, opens wide, and puckers as it chews
    _p.subVectors(K.rest[2], K.rest[1]).multiply(H.scale).applyQuaternion(H.quaternion.setFromEuler(H.rotation)).add(H.position); M.position.copy(_p); M.quaternion.copy(H.quaternion);
    const w = 1 + 0.62 * open - 0.22 * chew + 0.05 * ch + 0.05 * full; M.scale.set(1 + 0.22 * open - 0.12 * chew, w, w);
    // its arms: a slow wave out along each
    for (let k = 0; k < K.arms.length; k++) {
      const a = K.arms[k], G = k === 0 && p.grab && p.grab.k > 0.001 ? p.grab : null; _q.identity(); _p.copy(a.c[0]); _s.set(-a.dir.z, 0, a.dir.x);   // (_s: across it, the way it lifts about)
      for (let i = 0; i < PER; i++) {
        const b = B[a.at + i]; if (i) _p.add(_v.subVectors(a.c[i], a.c[i - 1]).applyQuaternion(_q));
        b.position.copy(_p); b.quaternion.copy(_q); b.scale.setScalar(1); if (_p.y < 0.03 && i) b.position.y = _p.y = 0.03;
        const f = q * 1.9 + sd * 3 + k * 2.4 - i * 0.5, amp = (0.03 + 0.012 * i) * (1 + 0.8 * chew);
        _q2.setFromAxisAngle(UP, amp * Math.sin(f)); _q.premultiply(_q2); _q2.setFromAxisAngle(_s, -0.55 * amp * (0.35 + Math.sin(f * 0.83 + 1.3)) + 0.05 * low); _q.premultiply(_q2);
      }
      if (!G) continue;
      // the one in front, out to what it grabs: an arc through the air, its wrist and fingers kept as they are, the rest of it stretched
      const e = G.k, c = Math.cos(p.dir || 0), n = Math.sin(p.dir || 0), dx = (G.x - (t.x || 0)) / (s * up), dy = (G.y - (t.y || 0)) / (s * up);
      _d.set(dx * c + dy * n, Math.max(0.12, (G.z || 0) / (s * up)), -dx * n + dy * c);       // (the board's y is the model's z; turned back by the way it faces)
      const R = a.c[0], L = Math.hypot(_d.x - R.x, _d.z - R.z); _t.set(_d.x - R.x, 0, _d.z - R.z).normalize();
      _a.copy(R); _b.copy(R).addScaledVector(_t, 0.30 * L); _b.y += 0.25 + 0.20 * L; _c.copy(_d).addScaledVector(_t, -0.22 * L); _c.y += 0.12 + 0.12 * L;
      const end = Math.min(0.6, 0.42 / Math.max(0.42, L)), last = PER - 1 - KEPT, big = 1 + 0.5 * e;   // (its hand is a little bigger out there, so it can be seen)
      for (let i = 1; i < PER; i++) {
        const u = i > last ? 1 - end * (PER - 1 - i) / KEPT : (1 - end) * i / last, b = B[a.at + i];
        bez(_p, _a, _b, _c, _d, u); bez(_v, _a, _b, _c, _d, Math.min(1, u + 0.02)); if (u > 0.98) { bez(_v, _a, _b, _c, _d, 0.97); _v.subVectors(_p, _v); } else _v.sub(_p); _v.normalize();
        _q2.setFromUnitVectors(a.tan[i], _v); b.position.lerp(_p, e); b.quaternion.slerp(_q2, e); b.scale.setScalar(i > last ? big : 1);
      }
    }
  }
};
