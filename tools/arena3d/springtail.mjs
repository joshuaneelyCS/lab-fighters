// The Springtail (the 'springtail' card, 2026-12-21): the owner's own Meshy model (source_assets/springtail/springtail.blend), made light by tools/blender/arena_models.py springtail and
// packed in js/arena-models.js. Here it is taken apart at its joints and moved. It flings itself with its forked tail, and in the air it curls up into a ball, as a pill bug does:
//   its body     the front of it folds down and under about its belly, its hind end tucks in after it, and what sticks out draws in, until at curl 1 it is a ball of radius 1 (fold)
//   its tail     hinged under its hind end: folded forward under it (loaded), hanging behind it, or snapped straight out
//   its feelers  hinged on its brow, always feeling about; they lie back as it crouches. Tail and feelers go in as it closes up
//
// t (index.html's shotLook, things3d): x, y, z (its middle), s (its radius as a ball), pose: {dir: the way it faces (radians on the board: 0 is +x, 90 degrees is +y), curl: 0-1,
// roll: how far it has turned over, going forward (radians), tail: 0 folded in under it, 1 hanging behind it, 2 snapped straight out, load: 0-1 crouched to spring, t: its clock (s), up: 0-1 how far it has come up, seed}
import { Mesh, Group, BufferGeometry, Float32BufferAttribute, DynamicDrawUsage } from 'three';

const mix = (a, b, k) => a + (b - a) * k, sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

// Where a point of its body goes, curled c. (x, y, z): x the way it faces, y up, its round body's middle at the origin
const HX = 0.30, HY = -0.62, TX = -0.35, TY = -0.55;   // the hinges in its belly: its head's end folds about the first, its tail's end about the second
function fold(x, y, z, c, o) {
  if (c > 0) {
    const a = -c * 2.75 * sm(0.15, 1.75, x);   // more the nearer its nose
    if (a) { const dx = x - HX, dy = y - HY, C = Math.cos(a), N = Math.sin(a); x = HX + dx * C - dy * N; y = HY + dx * N + dy * C; }
    const b = c * 0.9 * sm(-0.35, -1.15, x) * (y > -1.2 ? 1 : 0); if (b) { const dx = x - TX, dy = y - TY, C = Math.cos(b), N = Math.sin(b); x = TX + dx * C - dy * N; y = TY + dx * N + dy * C; }
    // and rounded out into a ball: what is outside it comes in, what is inside fills it
    const k = sm(0.2, 1, c), cx = 0.10 * k, cy = -0.30 * k, qx = (x - cx) * 0.92, qy = (y - cy) * 0.98, qz = z * 1.12, r = Math.hypot(qx, qy, qz) || 1e-6, g = 1.35 * r, f = g / Math.pow(1 + Math.pow(g, 7), 1 / 7) / r;
    x = mix(x, qx * f, k); y = mix(y, qy * f, k); z = mix(z, qz * f, k);
  }
  o[0] = x; o[1] = y; o[2] = z; return o;
}

let KIT = null;
function kit(tpl) {                    // the model, taken apart: its body, its tail and its two feelers, each about its own joint
  if (KIT) return KIT;
  let m = null; tpl.traverse(o => { if (o.isMesh) m = o; }); m.updateWorldMatrix(true, false);
  const g = m.geometry.clone(), P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv, W = g.attributes._part, ix = g.index, J = (window.LFArenaModels.facts || {}).springtail, at = [[0, 0, 0], J.tail, ...J.feel];
  const cut = k => {
    const [jx, jy, jz] = at[k], map = new Map(), p = [], n = [], u = [], idx = [];
    for (let i = 0; i < ix.count; i += 3) {
      const t = [ix.getX(i), ix.getX(i + 1), ix.getX(i + 2)], w = t.map(j => Math.round(W.getX(j)));
      if (!w.includes(k)) continue;    // (a triangle across a joint is on both sides of it, so there is no gap)
      for (const j of t) { if (!map.has(j)) { map.set(j, p.length / 3); p.push(P.getX(j) - jx, P.getY(j) - jy, P.getZ(j) - jz); n.push(N.getX(j), N.getY(j), N.getZ(j)); u.push(U.getX(j), U.getY(j)); } idx.push(map.get(j)); }
    }
    const q = new BufferGeometry(); q.setAttribute('position', new Float32BufferAttribute(p, 3)); q.setAttribute('normal', new Float32BufferAttribute(n, 3)); q.setAttribute('uv', new Float32BufferAttribute(u, 2)); q.setIndex(idx); return q;
  };
  return KIT = { body: cut(0), tail: cut(1), feel: [cut(2), cut(3)], at, mat: m.material };
}
const _o = [0, 0, 0], _e = [0, 0, 0], _f = [0, 0, 0];
function lay(geo, rest, c) {           // its body at that curl: every point folded, its normal worked out from how the skin round it moved
  const P = geo.attributes.position, N = geo.attributes.normal, p = P.array, n = N.array, p0 = rest.attributes.position.array, n0 = rest.attributes.normal.array, h = 0.01;
  if (!(c > 0)) { p.set(p0); n.set(n0); } else for (let i = 0; i < p0.length; i += 3) {
    const x = p0[i], y = p0[i + 1], z = p0[i + 2], a = n0[i], b = n0[i + 1], d = n0[i + 2]; fold(x, y, z, c, _o);
    let ux, uy, uz; if (Math.abs(b) < 0.9) { ux = d; uy = 0; uz = -a; } else { ux = 0; uy = -d; uz = b; } const l = Math.hypot(ux, uy, uz) || 1; ux /= l; uy /= l; uz /= l;   // two ways along the skin
    const vx = b * uz - d * uy, vy = d * ux - a * uz, vz = a * uy - b * ux; fold(x + ux * h, y + uy * h, z + uz * h, c, _e); fold(x + vx * h, y + vy * h, z + vz * h, c, _f);
    const ex = _e[0] - _o[0], ey = _e[1] - _o[1], ez = _e[2] - _o[2], fx = _f[0] - _o[0], fy = _f[1] - _o[1], fz = _f[2] - _o[2]; let nx = ey * fz - ez * fy, ny = ez * fx - ex * fz, nz = ex * fy - ey * fx; const q = Math.hypot(nx, ny, nz) || 1;
    p[i] = _o[0]; p[i + 1] = _o[1]; p[i + 2] = _o[2]; n[i] = nx / q; n[i + 1] = ny / q; n[i + 2] = nz / q;
  }
  P.needsUpdate = N.needsUpdate = true;
}
export const SPRINGTAIL = {
  glb: 'springtail',                   // (it is made from this model: tpl)
  make(tpl) {
    const K = kit(tpl), g = new Group(), turn = new Group(), geo = new BufferGeometry(), mat = K.mat.clone();
    mat.envMapIntensity = 0.8; mat.color.setRGB(0.78, 0.71, 0.68);   // (deeper than its picture: the arena's light is bright, and it has to stand out on pink mycelium)
    mat.metalness = 0; mat.metalnessMap = null; mat.roughness = 0.62; mat.roughnessMap = null; if (mat.map) { mat.emissiveMap = mat.map; mat.emissive.setScalar(0.02); mat.emissiveIntensity = 1; }
    for (const a of ['position', 'normal']) { const q = K.body.attributes[a].clone(); q.setUsage(DynamicDrawUsage); geo.setAttribute(a, q); } geo.setAttribute('uv', K.body.attributes.uv); geo.setIndex(K.body.index);
    const mk = q => { const o = new Mesh(q, mat); o.castShadow = true; o.frustumCulled = false; return o; }, body = mk(geo), tail = mk(K.tail), feel = K.feel.map(mk);
    turn.add(body, tail, ...feel); g.add(turn); g.userData = { turn, body, tail, feel, K, curl: 0 };
    return g;
  },
  pose(I, t) {
    const D = I.root.userData, K = D.K, p = t.pose || t, s = t.s || 1, c = Math.min(1, Math.max(0, p.curl || 0)), q = p.t || 0, sd = p.seed || 0, load = p.load || 0, up = p.up == null ? 1 : Math.max(0.02, p.up), still = 1 - c;
    I.hold.position.set(t.x || 0, t.z || 0, t.y || 0); I.hold.scale.setScalar(s * up);
    if (Math.abs(D.curl - c) > 1e-4) { D.curl = c; lay(D.body.geometry, K.body, c); }
    const br = 1 + 0.016 * Math.sin(q * 3.1 + sd) * still, tr = load * 0.015 * Math.sin(q * 71);   // breathing; trembling as it holds the spring
    D.turn.rotation.set(0, 0, 0); D.turn.rotateY(-(p.dir || 0)); D.turn.rotateZ(-(p.roll || 0) + still * ((p.pitch || 0) - 0.10 * load));
    D.turn.scale.set(1 + 0.05 * load * still, (1 - 0.13 * load * still) * br, 1 + 0.05 * load * still); D.turn.position.set(0, -0.10 * load * still, tr);
    // its tail, from folded forward under its belly (0), hanging behind it (1), to snapped straight out (2); longer for an instant as it snaps
    const a = p.tail == null ? 1 : p.tail, tuck = sm(0.25, 0.75, c), T = D.tail; T.visible = tuck < 0.97;
    fold(K.at[1][0], K.at[1][1], K.at[1][2], c, _o); T.position.set(_o[0], _o[1], _o[2]); T.rotation.set(0, 0, (a < 1 ? mix(2.05, -0.15, a) : mix(-0.15, 0.10, a - 1)) + 0.05 * Math.sin(q * 1.9 + sd) * still * (1 - load)); T.scale.setScalar((a > 1 ? 1 + 0.25 * (a - 1) : 1) * Math.max(0.02, 1 - tuck));
    const shut = sm(0.1, 0.7, c); D.feel.forEach((o, i) => {
      const w = i ? 1 : -1, j = K.at[2 + i]; fold(j[0], j[1], j[2], c, _o); o.position.set(_o[0], _o[1], _o[2]); o.visible = shut < 0.97; o.scale.setScalar(Math.max(0.02, 1 - shut));
      o.rotation.set(0.10 * Math.sin(q * 2.3 + sd + i * 1.9), w * (0.55 * load + 0.9 * shut) + 0.12 * Math.sin(q * 3.1 + sd * 2 + i * 2.4), 0.10 * Math.sin(q * 2.7 + i + sd) + 0.45 * load - 1.6 * shut);
    });
  }
};
