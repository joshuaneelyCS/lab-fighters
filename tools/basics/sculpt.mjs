// node tools/basics/sculpt.mjs
// Alpha 2.0's Molten Kangaroo and Penguin, modelled in numbers as the Molten Bunny is (tools/bunny/sculpt.mjs): each part a rounded lump, all of them melted together into one skin, and that skin
// meshed once and written to tools/arena3d/basics-mesh.mjs (then node tools/arena3d/build.mjs). To change a shape, change its parts. x: the way it faces, y: up (the floor is 0), z: to its side.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const ell = (c, r, turn = 0, out = 0) => { const C = Math.cos(turn), S = Math.sin(turn), A = Math.cos(out), B = Math.sin(out); return (x, y, z) => { let dx = x - c[0], dy = y - c[1], dz = z - c[2]; const y1 = dy * A + dz * B, z1 = -dy * B + dz * A; dy = y1; dz = z1; const X = (dx * C + dy * S) / r[0], Y = (-dx * S + dy * C) / r[1], Z = dz / r[2], k0 = Math.hypot(X, Y, Z), k1 = Math.hypot(X / r[0], Y / r[1], Z / r[2]); return k0 < 1e-6 ? -Math.min(...r) : k0 * (k0 - 1) / k1; }; };
const rod = (a, b, ra, rb) => { const d = b.map((v, i) => v - a[i]), L = d[0] ** 2 + d[1] ** 2 + d[2] ** 2; return (x, y, z) => { const t = Math.min(1, Math.max(0, ((x - a[0]) * d[0] + (y - a[1]) * d[1] + (z - a[2]) * d[2]) / L)); return Math.hypot(x - a[0] - d[0] * t, y - a[1] - d[1] * t, z - a[2] - d[2] * t) - (ra + (rb - ra) * t); }; };
function ear(a, b, wide0, wide1, thin, open) {   // a long flat leaf from a to b, widest past its middle, hollowed the way it opens
  const u = b.map((v, i) => v - a[i]), L = Math.hypot(...u), w = u.map(v => v / L); let n = open; const k = n[0] * w[0] + n[1] * w[1] + n[2] * w[2]; n = n.map((v, i) => v - k * w[i]); const l = Math.hypot(...n); n = n.map(v => v / l);
  const s = [w[1] * n[2] - w[2] * n[1], w[2] * n[0] - w[0] * n[2], w[0] * n[1] - w[1] * n[0]];
  return (x, y, z) => { const p = [x - a[0], y - a[1], z - a[2]], dot = q => p[0] * q[0] + p[1] * q[1] + p[2] * q[2], t = Math.min(1, Math.max(0, dot(w) / L)), W = wide0 + (wide1 - wide0) * Math.sin(Math.PI * Math.min(1, t * 1.02)) ** 0.8, P = dot(w) - t * L, Q = dot(s), R = dot(n) + 0.55 * Math.max(0, W * 0.75 - Math.abs(Q)) * Math.sin(Math.PI * t); const k0 = Math.hypot(P / thin, Q / W, R / thin), k1 = Math.hypot(P / thin ** 2, Q / W ** 2, R / thin ** 2); return k0 < 1e-6 ? -thin : k0 * (k0 - 1) / k1; };
}
const both = f => [f(-1), f(1)], sm = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

const MODELS = {
  // ---------- the kangaroo: haunches and long feet, a heavy tail behind it, small arms with big fists, tall ears
  roo: {
    S: 0.074, lo: [-2.65, -0.12, -1.0], hi: [1.75, 3.35, 1.0], rough: 0.012,
    joints: [['body', -1, [-0.25, 1.0, 0]], ['head', 0, [0.55, 1.85, 0]], ['earL', 1, [0.72, 2.42, -0.13]], ['earR', 1, [0.72, 2.42, 0.13]], ['armL', 0, [0.46, 1.58, -0.34]], ['armR', 0, [0.46, 1.58, 0.34]], ['thigh', 0, [-0.30, 1.0, 0]], ['shin', 6, [0.24, 0.60, 0]], ['foot', 7, [-0.34, 0.20, 0]], ['tail', 0, [-0.72, 0.78, 0]], ['tip', 9, [-1.45, 0.42, 0]]],
    parts: [
      [0, ell([-0.34, 0.98, 0], [0.66, 0.60, 0.60], 0.35), 0.2], [0, rod([-0.1, 1.15, 0], [0.32, 1.62, 0], 0.46, 0.35), 0.24], [0, ell([0.32, 1.58, 0], [0.40, 0.38, 0.40], 0.6), 0.16],
      [1, rod([0.42, 1.76, 0], [0.70, 2.18, 0], 0.25, 0.20), 0.16], [1, ell([0.84, 2.30, 0], [0.33, 0.26, 0.25], -0.25), 0.14], [1, ell([1.20, 2.14, 0], [0.30, 0.17, 0.18], -0.25), 0.12],
      [2, ear([0.72, 2.44, -0.12], [0.50, 3.00, -0.40], 0.10, 0.185, 0.075, [0.8, 0.5, -0.3]), 0.07], [3, ear([0.72, 2.44, 0.12], [0.50, 3.00, 0.40], 0.10, 0.185, 0.075, [0.8, 0.5, 0.3]), 0.07],
      ...[-1, 1].flatMap(s => { const j = s < 0 ? 4 : 5; return [[j, rod([0.44, 1.60, 0.33 * s], [0.66, 1.24, 0.50 * s], 0.15, 0.11), 0.1], [j, rod([0.66, 1.24, 0.50 * s], [1.02, 1.42, 0.44 * s], 0.11, 0.11), 0.07], [j, ell([1.16, 1.48, 0.42 * s], [0.27, 0.25, 0.24]), 0.05]]; }),
      ...both(s => [6, ell([-0.12, 0.80, 0.54 * s], [0.60, 0.45, 0.28], -0.75), 0.14]), ...both(s => [7, rod([0.24, 0.58, 0.57 * s], [-0.34, 0.22, 0.60 * s], 0.17, 0.11), 0.1]), ...both(s => [8, ell([0.14, 0.12, 0.62 * s], [0.66, 0.125, 0.18], 0.03), 0.07]),
      [9, rod([-0.66, 0.84, 0], [-1.45, 0.42, 0], 0.40, 0.26), 0.2], [10, rod([-1.45, 0.42, 0], [-2.36, 0.34, 0], 0.26, 0.14), 0.1]
    ],
    paint: (x, y, z) => [255 * Math.min(1, 1.0 * sm(2.7, 3.0, y) + 0.9 * sm(0.95, 1.25, x) * sm(1.75, 1.6, y) + 0.8 * sm(-1.75, -2.35, x) + 0.55 * sm(0.22, 0, y) + 0.18 * sm(0.1, 0.5, x) * sm(1.1, 1.5, y) * sm(0.3, 0.05, Math.abs(z)))]
  },
  // ---------- the penguin: an egg of a body, a round head, flippers held away from it
  penguin: {
    S: 0.068, lo: [-1.0, -0.12, -1.25], hi: [1.05, 2.45, 1.25], rough: 0,
    joints: [['body', -1, [0, 0.8, 0]], ['head', 0, [0.02, 1.5, 0]], ['flipL', 0, [0, 1.38, -0.50]], ['flipR', 0, [0, 1.38, 0.50]], ['footL', 0, [0.05, 0.2, -0.27]], ['footR', 0, [0.05, 0.2, 0.27]]],
    parts: [
      [0, ell([-0.02, 0.86, 0], [0.62, 0.80, 0.64], 0.06), 0.2], [0, ell([0.04, 0.70, 0], [0.60, 0.56, 0.60]), 0.2], [0, ell([-0.62, 0.28, 0], [0.26, 0.10, 0.20], -0.35), 0.12], [1, ell([0.06, 1.80, 0], [0.48, 0.45, 0.48]), 0.22],
      [1, ell([0.60, 1.74, 0], [0.25, 0.085, 0.14], -0.12), 0.05], [2, ell([-0.02, 1.02, -0.78], [0.24, 0.55, 0.085], 0, -0.52), 0.08], [3, ell([-0.02, 1.02, 0.78], [0.24, 0.55, 0.085], 0, 0.52), 0.08],
      [4, ell([0.22, 0.09, -0.29], [0.38, 0.095, 0.21]), 0.05], [5, ell([0.22, 0.09, 0.29], [0.38, 0.095, 0.21]), 0.05]
    ],
    paint: (x, y, z, part) => { const a = Math.abs(z);
      if (part >= 4 && y < 0.24) return [255, 138, 20]; if (x > 0.50 && y > 1.60 && y < 1.86 && a < 0.16) return [255, 150, 24];
      const ink = [26, 40, 78], snow = [250, 253, 255], gold = [255, 190, 40], over = (p, q, k) => p.map((v, i) => v + (q[i] - v) * k); if (part === 2 || part === 3) return ink;
      const on = d => sm(0.05, -0.05, d);     // (each edge eased over a point or two of the skin, so that it runs smooth: d: how far outside)
      const front = sm(0.06, 0.18, x), belly = front * on(a - 0.50 + 0.10 * Math.max(0, y - 1)) * on(y - 1.44), bib = front * on(a - 0.46) * on(y - 1.56) * on(1.36 - y), cheek = sm(0.14, 0.26, x) * on((Math.hypot((a - 0.21) / 0.24, (y - 1.74) / 0.27) - 1) * 0.25) * on(1.45 - y);
      return over(over(over(ink, snow, belly), gold, bib), snow, cheek); }
  }
};
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; }, b64 = a => Buffer.from(a.buffer, a.byteOffset, a.byteLength).toString('base64');
let text = '// The Molten Kangaroo\'s and the Penguin\'s skins, made by tools/basics/sculpt.mjs: don\'t edit. pos: its points x 8000; nor x 127; which two joints move each, and how much the first (of 255); its paint; its triangles\n';
for (const [name, { S, lo, hi, rough, joints, parts, paint }] of Object.entries(MODELS)) {
  const F = (x, y, z) => { let d = 1e9; for (const [, f, k] of parts) d = d > 1e8 ? f(x, y, z) : smin(d, f(x, y, z), k); return d + rough * Math.sin(x * 7.1 + 1.3) * Math.sin(y * 6.3 + 0.4) * Math.sin(z * 7.7 + 2.1); };
  const grad = (x, y, z) => { const h = 0.004, g = [F(x + h, y, z) - F(x - h, y, z), F(x, y + h, z) - F(x, y - h, z), F(x, y, z + h) - F(x, y, z - h)], l = Math.hypot(...g) || 1; return [g[0] / l, g[1] / l, g[2] / l, l / (2 * h)]; };
  const n = lo.map((v, i) => Math.ceil((hi[i] - v) / S)), at = (i, j, k) => (i * (n[1] + 1) + j) * (n[2] + 1) + k, V = new Float32Array((n[0] + 1) * (n[1] + 1) * (n[2] + 1));
  for (let i = 0; i <= n[0]; i++) for (let j = 0; j <= n[1]; j++) for (let k = 0; k <= n[2]; k++) V[at(i, j, k)] = F(lo[0] + i * S, lo[1] + j * S, lo[2] + k * S);
  const P = [], cell = new Map(), I = [], E = [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]], bit = a => [a >> 2, a >> 1 & 1, a & 1];
  for (let i = 0; i < n[0]; i++) for (let j = 0; j < n[1]; j++) for (let k = 0; k < n[2]; k++) {   // one point in every cell its skin goes through (surface nets), then drawn onto the skin itself
    let c = 0; const q = [0, 0, 0], v = b => V[at(i + b[0], j + b[1], k + b[2])]; for (const [a, b] of E) { const A = bit(a), B = bit(b), p = v(A), r = v(B); if (p < 0 === r < 0) continue; const t = p / (p - r); c++; for (let m = 0; m < 3; m++) q[m] += A[m] + (B[m] - A[m]) * t; }
    if (!c) continue; let [x, y, z] = [lo[0] + (i + q[0] / c) * S, lo[1] + (j + q[1] / c) * S, lo[2] + (k + q[2] / c) * S];
    for (let m = 0; m < 3; m++) { const g = grad(x, y, z), d = F(x, y, z) / Math.max(0.4, g[3]), w = Math.max(-S * 0.4, Math.min(S * 0.4, d)); x -= g[0] * w; y -= g[1] * w; z -= g[2] * w; } cell.set(at(i, j, k), P.length); P.push([x, y, z]);
  }
  const quad = (a, b, c, d, f) => { if ([a, b, c, d].some(q => q == null)) return; I.push(...(f ? [a, b, c, a, c, d] : [a, c, b, a, d, c])); }, G = (i, j, k) => cell.get(at(i, j, k));
  for (let i = 1; i < n[0]; i++) for (let j = 1; j < n[1]; j++) for (let k = 1; k < n[2]; k++) { const o = V[at(i, j, k)] < 0;
    if (o !== V[at(i + 1, j, k)] < 0) quad(G(i, j - 1, k - 1), G(i, j, k - 1), G(i, j, k), G(i, j - 1, k), o); if (o !== V[at(i, j + 1, k)] < 0) quad(G(i - 1, j, k - 1), G(i - 1, j, k), G(i, j, k), G(i, j, k - 1), o); if (o !== V[at(i, j, k + 1)] < 0) quad(G(i - 1, j - 1, k), G(i, j - 1, k), G(i, j, k), G(i - 1, j, k), o); }
  const pos = new Int16Array(P.length * 3), nor = new Int8Array(P.length * 3), si = new Uint8Array(P.length * 2), sw = new Uint8Array(P.length), col = [];
  P.forEach((p, i) => {
    const g = grad(...p), w = joints.map(() => 0); for (const [b, f] of parts) w[b] += Math.exp(-Math.max(-0.2, f(...p)) / 0.05); const o = w.map((v, b) => [v, b]).sort((a, b) => b[0] - a[0]);
    si[i * 2] = o[0][1]; si[i * 2 + 1] = o[1][1]; sw[i] = Math.round(255 * o[0][0] / (o[0][0] + o[1][0])); col.push(...paint(...p, o[0][1]).map(v => Math.round(Math.min(255, Math.max(0, v))))); for (let a = 0; a < 3; a++) { pos[i * 3 + a] = Math.round(p[a] * 8000); nor[i * 3 + a] = Math.round(g[a] * 127); }
  });
  let agree = 0; for (let i = 0; i < I.length; i += 3) { const [a, b, c] = [P[I[i]], P[I[i + 1]], P[I[i + 2]]], u = b.map((v, q) => v - a[q]), v = c.map((w, q) => w - a[q]), x = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], g = grad(...a); agree += Math.sign(x[0] * g[0] + x[1] * g[1] + x[2] * g[2]); }
  if (agree < 0) for (let i = 0; i < I.length; i += 3) [I[i + 1], I[i + 2]] = [I[i + 2], I[i + 1]];
  text += `export const ${name.toUpperCase()} = {joints: ${JSON.stringify(joints)},\n  pos: '${b64(pos)}',\n  nor: '${b64(nor)}',\n  si: '${b64(si)}',\n  sw: '${b64(sw)}',\n  col: '${b64(Uint8Array.from(col))}',\n  ix: '${b64(Uint16Array.from(I))}'};\n`; console.log(name, P.length, 'points,', I.length / 3, 'triangles, agree', agree);
}
const out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../arena3d/basics-mesh.mjs'); fs.writeFileSync(out, text); console.log(Math.round(fs.statSync(out).size / 1024) + ' KB');
