// The Rubber Hand up close (js/case-hand.js, tools/blender/case_hand.py): each digit bends on its own as one even rubbery curve, and it
// stands on a stretchy arm that thins as it stretches and swells as it is squashed. Worked out here, point by point, each frame: 7,000
// points, well under a millisecond. In its own units: the wrist at the origin, fingers up, the palm toward +Z, the thumb toward +X (it
// is the mirror of the owner's model, so the thumb is on the side the bomb comes from).
import { BufferGeometry, BufferAttribute, Mesh, Group, Vector3, Matrix4, Quaternion, Euler } from 'three';

const DIGITS = ['index', 'middle', 'ring', 'pinky', 'thumb'];
const bytes = (s, T) => { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new T(u.buffer); };
const COL = [0.97, 0.58, 0.12].map(v => v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);   // its orange, as the battle's hand is painted

export function makeHand(data, rubber) {
  const n = data.n, q = bytes(data.pos, Uint16Array), N8 = bytes(data.nrm, Int8Array), ao = bytes(data.ao, Uint8Array), dig = bytes(data.dig, Uint8Array), w8 = bytes(data.wt, Uint8Array), ix = bytes(data.idx, Uint16Array).slice();
  const P0 = new Float32Array(n * 3), N0 = new Float32Array(n * 3), C = new Float32Array(n * 3), W = new Float32Array(n);
  for (let i = 0; i < n; i++) {
    for (let d = 0; d < 3; d++) { const s = d ? 1 : -1; P0[i * 3 + d] = s * (data.lo[d] + q[i * 3 + d] / 65535 * (data.hi[d] - data.lo[d])); N0[i * 3 + d] = s * N8[i * 3 + d] / 127; C[i * 3 + d] = COL[d] * (0.42 + 0.58 * ao[i] / 255); }
    W[i] = w8[i] / 255;
  }
  for (let i = 0; i < ix.length; i += 3) { const t = ix[i + 1]; ix[i + 1] = ix[i + 2]; ix[i + 2] = t; }   // mirrored: its faces the other way round
  const D = data.digits.map(d => { const m = v => [-v[0], v[1], v[2]], o = { name: d.name, B: m(d.B), u: m(d.u), n: m(d.n), lat: m(d.lat), L: d.L, r: d.r }; return o; });
  const g = new BufferGeometry(), P = new Float32Array(P0), NN = new Float32Array(N0);
  g.setAttribute('position', new BufferAttribute(P, 3)); g.setAttribute('normal', new BufferAttribute(NN, 3)); g.setAttribute('color', new BufferAttribute(C, 3)); g.setIndex(new BufferAttribute(ix, 1));
  // the wrist's outline where the arm joins it: how wide it is each way, and its middle
  let wx0 = 9, wx1 = -9, wz0 = 9, wz1 = -9; for (let i = 0; i < n; i++) if (P0[i * 3 + 1] < 0.5) { const x = P0[i * 3], z = P0[i * 3 + 2]; wx0 = Math.min(wx0, x); wx1 = Math.max(wx1, x); wz0 = Math.min(wz0, z); wz1 = Math.max(wz1, z); }
  const wrist = { x: (wx0 + wx1) / 2, z: (wz0 + wz1) / 2, rx: (wx1 - wx0) / 2, rz: (wz1 - wz0) / 2 };
  const mesh = new Mesh(g, rubber); mesh.frustumCulled = false; mesh.castShadow = mesh.receiveShadow = true;

  // a digit bent by ang (radians, root to tip) toward the palm, and by side across: where a point of it at p goes, and its normal
  const o = [0, 0, 0, 0, 0, 0];
  function bend(d, ang, nv, x, y, z, nx, ny, nz) {
    const B = d.B, u = d.u, rx = x - B[0], ry = y - B[1], rz = z - B[2], s = rx * u[0] + ry * u[1] + rz * u[2];
    if (s <= 0 || Math.abs(ang) < 1e-4) { o[0] = x; o[1] = y; o[2] = z; o[3] = nx; o[4] = ny; o[5] = nz; return; }
    const w = rx * nv[0] + ry * nv[1] + rz * nv[2], R = d.L / ang, phi = s / R, c = Math.cos(phi), sn = Math.sin(phi), a = (R - w) * sn, b = R - (R - w) * c;
    o[0] = B[0] + rx - s * u[0] - w * nv[0] + a * u[0] + b * nv[0]; o[1] = B[1] + ry - s * u[1] - w * nv[1] + a * u[1] + b * nv[1]; o[2] = B[2] + rz - s * u[2] - w * nv[2] + a * u[2] + b * nv[2];
    const nu = nx * u[0] + ny * u[1] + nz * u[2], nw = nx * nv[0] + ny * nv[1] + nz * nv[2], du = nu * c - nw * sn - nu, dw = nu * sn + nw * c - nw;
    o[3] = nx + du * u[0] + dw * nv[0]; o[4] = ny + du * u[1] + dw * nv[1]; o[5] = nz + du * u[2] + dw * nv[2];
  }
  const was = new Float32Array(10).fill(9);
  function pose(curl, side) {           // curl, side: radians for each digit (index, middle, ring, pinky, thumb)
    let same = true; for (let j = 0; j < 5; j++) if (Math.abs(was[j] - curl[j]) > 1e-4 || Math.abs(was[j + 5] - side[j]) > 1e-4) same = false;
    if (same) return; for (let j = 0; j < 5; j++) { was[j] = curl[j]; was[j + 5] = side[j]; }
    for (let i = 0, k = 0; i < n; i++, k += 3) {
      const j = dig[i]; if (j > 4) continue;
      const d = D[j], x = P0[k], y = P0[k + 1], z = P0[k + 2]; let t = W[i];
      bend(d, side[j], d.lat, x, y, z, N0[k], N0[k + 1], N0[k + 2]); bend(d, curl[j], d.n, o[0], o[1], o[2], o[3], o[4], o[5]);
      P[k] = x + (o[0] - x) * t; P[k + 1] = y + (o[1] - y) * t; P[k + 2] = z + (o[2] - z) * t;
      NN[k] = N0[k] + (o[3] - N0[k]) * t; NN[k + 1] = N0[k + 1] + (o[4] - N0[k + 1]) * t; NN[k + 2] = N0[k + 2] + (o[5] - N0[k + 2]) * t;
    }
    g.attributes.position.needsUpdate = true; g.attributes.normal.needsUpdate = true;
  }
  function along(j, curl, side, s) {    // the middle line of digit j, s (0 root .. 1 tip) along it
    const d = D[j], q = s * d.L, x = d.B[0] + d.u[0] * q, y = d.B[1] + d.u[1] * q, z = d.B[2] + d.u[2] * q;
    bend(d, side, d.lat, x, y, z, 0, 0, 1); bend(d, curl, d.n, o[0], o[1], o[2], 0, 0, 1); return [o[0], o[1], o[2]];
  }
  // how far each digit must curl to lie on a ball (middle c, radius r, hand units) without sinking into it: give, how much its rubber flattens there
  function grip(c, r, side, give = 0.35) {
    return D.map((d, j) => {
      const gap = a => { let m = 1e9; for (let s = 0.3; s <= 1.001; s += 0.1) { const p = along(j, a, side[j], s); m = Math.min(m, Math.hypot(p[0] - c[0], p[1] - c[1], p[2] - c[2])); } return m - r - d.r * 0.82 + give; };
      let a = -0.4; while (a < 2.4 && gap(a) > 0) a += 0.02; return Math.min(a, 2.4);
    });
  }
  return { mesh, digits: D, names: DIGITS, wrist, pose, along, grip, tris: ix.length / 3 };
}

// the stretchy arm: a tube along a curve from the pedestal to the wrist, flared where it stands, as wide as the wrist where it ends
const AN = 26, AM = 28;
export function makeArm(hand, rubber) {
  const nv = (AN + 1) * (AM + 1), g = new BufferGeometry(), P = new Float32Array(nv * 3), N = new Float32Array(nv * 3), C = new Float32Array(nv * 3), ix = [];
  for (let i = 0; i < AN; i++) for (let j = 0; j < AM; j++) { const a = i * (AM + 1) + j, b = a + AM + 1; ix.push(a, b, a + 1, b, b + 1, a + 1); }
  for (let i = 0; i <= AN; i++) for (let j = 0; j <= AM; j++) { const k = (i * (AM + 1) + j) * 3, t = i / AN, s = 0.42 + 0.58 * Math.min(1, 0.45 + t * 1.2); for (let d = 0; d < 3; d++) C[k + d] = COL[d] * s; }
  g.setAttribute('position', new BufferAttribute(P, 3)); g.setAttribute('normal', new BufferAttribute(N, 3)); g.setAttribute('color', new BufferAttribute(C, 3)); g.setIndex(ix);
  const mesh = new Mesh(g, rubber); mesh.frustumCulled = false; mesh.castShadow = mesh.receiveShadow = true;
  const q = [0, 1, 2, 3].map(() => new Vector3()), c = new Vector3(), t = new Vector3(), X = new Vector3(), Z = new Vector3(), dr = new Vector3(), w = hand.wrist;
  // from: where it stands; at, rot: the hand's place and turn; s: the hand's size; rest: how long the arm is at rest
  function pose(from, at, rot, s, rest) {
    const up = t.set(0, 1, 0).applyQuaternion(rot).clone(), end = at.clone().addScaledVector(new Vector3(w.x, 0, w.z).applyQuaternion(rot), s), L = Math.max(4, end.distanceTo(from));
    q[0].copy(from); q[1].copy(from).y += L * 0.45; q[3].copy(end).addScaledVector(up, 0.5 * s); q[2].copy(end).addScaledVector(up, -L * 0.42);
    const fat = Math.min(1.35, Math.max(0.72, Math.sqrt(rest / L)));
    const hx = new Vector3(1, 0, 0).applyQuaternion(rot);
    let pr = 0;
    for (let i = 0; i <= AN; i++) {
      const u = i / AN, v = 1 - u, b0 = v * v * v, b1 = 3 * v * v * u, b2 = 3 * v * u * u, b3 = u * u * u;
      c.set(0, 0, 0).addScaledVector(q[0], b0).addScaledVector(q[1], b1).addScaledVector(q[2], b2).addScaledVector(q[3], b3);
      dr.set(0, 0, 0).addScaledVector(q[0], -3 * v * v).addScaledVector(q[1], 3 * v * v - 6 * v * u).addScaledVector(q[2], 6 * v * u - 3 * u * u).addScaledVector(q[3], 3 * u * u); const sp = dr.length() || 1; dr.divideScalar(sp);
      X.copy(hx).addScaledVector(dr, -hx.dot(dr)).normalize(); Z.crossVectors(X, dr).normalize();
      const mid = Math.sin(Math.PI * Math.min(1, u * 1.04)), k = 1 + (fat - 1) * mid, flare = 1.28 * v * v * v * v;   // thins (or swells) in the middle; flares at its foot
      const rx = (w.rx * 0.985 * (1 - 0.1 * mid) * k + flare) * s, rz = (w.rz * 0.985 * (1 - 0.02 * mid) * k + (w.rx - w.rz) * 0.7 * v * v + flare) * s;
      const slope = i ? (rx - pr) / (sp / AN) : -0.3; pr = rx;
      for (let j = 0; j <= AM; j++) {
        const a = j / AM * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a), n3 = (i * (AM + 1) + j) * 3, nx = ca / rx, nz = sa / rz, l = Math.hypot(nx, nz), ax = nx / l, az = nz / l;
        P[n3] = c.x + X.x * ca * rx + Z.x * sa * rz; P[n3 + 1] = c.y + X.y * ca * rx + Z.y * sa * rz; P[n3 + 2] = c.z + X.z * ca * rx + Z.z * sa * rz;
        N[n3] = X.x * ax + Z.x * az - dr.x * slope; N[n3 + 1] = X.y * ax + Z.y * az - dr.y * slope; N[n3 + 2] = X.z * ax + Z.z * az - dr.z * slope;
      }
    }
    g.attributes.position.needsUpdate = true; g.attributes.normal.needsUpdate = true;
  }
  return { mesh, pose };
}
