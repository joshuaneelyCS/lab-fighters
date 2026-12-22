// node tools/bunny/sculpt.mjs
// The Molten Bunny's shape, modelled in numbers: each part a rounded lump, all of them melted together into one skin, and that skin meshed once and written to
// tools/arena3d/bunny-mesh.mjs (then node tools/arena3d/build.mjs). To change its shape, change PARTS. x: the way it faces, y: up (the floor is 0), z: to its side.
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
// the joints: each part turns about its own (make() in tools/arena3d/bunny.mjs builds the same skeleton)
export const JOINTS = [['body', -1, [-0.3, 0.7, 0]], ['head', 0, [0.5, 1.0, 0]], ['earL', 1, [0.68, 1.5, -0.2]], ['earR', 1, [0.68, 1.5, 0.2]], ['fore', 0, [0.4, 0.55, 0]], ['hind', 0, [-0.75, 0.45, 0]], ['tail', 0, [-1.15, 0.85, 0]]];
const ell = (c, r, turn = 0) => { const C = Math.cos(turn), S = Math.sin(turn); return (x, y, z) => { const dx = x - c[0], dy = y - c[1], X = (dx * C + dy * S) / r[0], Y = (-dx * S + dy * C) / r[1], Z = (z - c[2]) / r[2], k0 = Math.hypot(X, Y, Z), k1 = Math.hypot(X / r[0], Y / r[1], Z / r[2]); return k0 < 1e-6 ? -Math.min(...r) : k0 * (k0 - 1) / k1; }; };
const rod = (a, b, ra, rb) => { const d = b.map((v, i) => v - a[i]), L = d[0] ** 2 + d[1] ** 2 + d[2] ** 2; return (x, y, z) => { const t = Math.min(1, Math.max(0, ((x - a[0]) * d[0] + (y - a[1]) * d[1] + (z - a[2]) * d[2]) / L)); return Math.hypot(x - a[0] - d[0] * t, y - a[1] - d[1] * t, z - a[2] - d[2] * t) - (ra + (rb - ra) * t); }; };
function ear(side) {                   // a long flat leaf, widest past its middle, hollowed in front
  const a = [0.70, 1.42, 0.17 * side], b = [-0.34, 2.36, 0.66 * side], u = b.map((v, i) => v - a[i]), L = Math.hypot(...u), w = u.map(v => v / L);
  let n = [0.62, 0.72, 0.30 * side]; const k = n[0] * w[0] + n[1] * w[1] + n[2] * w[2]; n = n.map((v, i) => v - k * w[i]); const l = Math.hypot(...n); n = n.map(v => v / l);   // the way it opens
  const s = [w[1] * n[2] - w[2] * n[1], w[2] * n[0] - w[0] * n[2], w[0] * n[1] - w[1] * n[0]];
  return (x, y, z) => { const p = [x - a[0], y - a[1], z - a[2]], dot = q => p[0] * q[0] + p[1] * q[1] + p[2] * q[2], t = Math.min(1, Math.max(0, dot(w) / L)), wide = 0.15 + 0.18 * Math.sin(Math.PI * Math.min(1, t * 1.02)) ** 0.8, thin = 0.125, P = dot(w) - t * L, Q = dot(s), R = dot(n) + 0.55 * Math.max(0, 0.16 - Math.abs(Q)) * Math.sin(Math.PI * t), e = Math.hypot(P / 0.12, Q / wide, R / thin), g = Math.hypot(P / 0.0144, Q / wide ** 2, R / thin ** 2); return e < 1e-6 ? -thin : e * (e - 1) / g; };
}
const both = f => [f(-1), f(1)];
const PARTS = [                        // [which joint moves it, its lump, how softly it melts into the rest]
  [0, ell([-0.42, 0.78, 0], [0.92, 0.66, 0.64], 0.10), 0.2], [0, ell([0.26, 0.68, 0], [0.50, 0.52, 0.46]), 0.24],
  ...both(s => [0, ell([-0.74, 0.58, 0.44 * s], [0.52, 0.52, 0.32]), 0.12]),   // its haunches
  [1, rod([0.42, 0.95, 0], [0.82, 1.2, 0], 0.32, 0.32), 0.2], [1, ell([0.98, 1.24, 0], [0.52, 0.44, 0.45], -0.12), 0.14], [1, ell([1.34, 1.08, 0], [0.24, 0.20, 0.25]), 0.12], ...both(s => [1, ell([1.12, 1.04, 0.22 * s], [0.25, 0.20, 0.20]), 0.12]),
  [2, ear(-1), 0.10], [3, ear(1), 0.10],
  ...both(s => [4, rod([0.42, 0.55, 0.26 * s], [0.62, 0.14, 0.28 * s], 0.17, 0.13), 0.1]), ...both(s => [4, ell([0.76, 0.11, 0.28 * s], [0.25, 0.12, 0.15]), 0.06]),
  ...both(s => [5, ell([-0.42, 0.13, 0.56 * s], [0.52, 0.14, 0.18]), 0.08]),
  [6, ell([-1.36, 0.98, 0], [0.30, 0.30, 0.30]), 0.08]
];
const smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
const lump = (x, y, z) => 0.012 * Math.sin(x * 7.1 + 1.3) * Math.sin(y * 6.3 + 0.4) * Math.sin(z * 7.7 + 2.1);   // cooled rock is never quite smooth
const F = (x, y, z) => { let d = 1e9; for (const [, f, k] of PARTS) d = d > 1e8 ? f(x, y, z) : smin(d, f(x, y, z), k); return d + lump(x, y, z); };
const grad = (x, y, z) => { const h = 0.004, g = [F(x + h, y, z) - F(x - h, y, z), F(x, y + h, z) - F(x, y - h, z), F(x, y, z + h) - F(x, y, z - h)], l = Math.hypot(...g) || 1; return [g[0] / l, g[1] / l, g[2] / l, l / (2 * h)]; };
const S = 0.078, lo = [-1.85, -0.12, -1.15], hi = [1.75, 2.7, 1.15], n = lo.map((v, i) => Math.ceil((hi[i] - v) / S)), at = (i, j, k) => (i * (n[1] + 1) + j) * (n[2] + 1) + k, V = new Float32Array((n[0] + 1) * (n[1] + 1) * (n[2] + 1));
for (let i = 0; i <= n[0]; i++) for (let j = 0; j <= n[1]; j++) for (let k = 0; k <= n[2]; k++) V[at(i, j, k)] = F(lo[0] + i * S, lo[1] + j * S, lo[2] + k * S);
const P = [], cell = new Map(), I = [];
for (let i = 0; i < n[0]; i++) for (let j = 0; j < n[1]; j++) for (let k = 0; k < n[2]; k++) {   // one point in every cell its skin goes through (surface nets), then drawn onto the skin itself
  let c = 0, sx = 0, sy = 0, sz = 0; const v = (a, b, d) => V[at(i + a, j + b, k + d)];
  for (const [a, b] of [[0, 1], [2, 3], [4, 5], [6, 7], [0, 2], [1, 3], [4, 6], [5, 7], [0, 4], [1, 5], [2, 6], [3, 7]]) { const A = [a >> 2, a >> 1 & 1, a & 1], B = [b >> 2, b >> 1 & 1, b & 1], p = v(...A), q = v(...B); if (p < 0 === q < 0) continue; const t = p / (p - q); c++; sx += A[0] + (B[0] - A[0]) * t; sy += A[1] + (B[1] - A[1]) * t; sz += A[2] + (B[2] - A[2]) * t; }
  if (!c) continue; let x = lo[0] + (i + sx / c) * S, y = lo[1] + (j + sy / c) * S, z = lo[2] + (k + sz / c) * S;
  for (let q = 0; q < 3; q++) { const g = grad(x, y, z), d = F(x, y, z) / Math.max(0.4, g[3]), m = Math.max(-S * 0.4, Math.min(S * 0.4, d)); x -= g[0] * m; y -= g[1] * m; z -= g[2] * m; }
  cell.set(at(i, j, k), P.length); P.push([x, y, z]);
}
const quad = (a, b, c, d, f) => { if ([a, b, c, d].some(q => q == null)) return; I.push(...(f ? [a, b, c, a, c, d] : [a, c, b, a, d, c])); }, G = (i, j, k) => cell.get(at(i, j, k));
for (let i = 1; i < n[0]; i++) for (let j = 1; j < n[1]; j++) for (let k = 1; k < n[2]; k++) { const o = V[at(i, j, k)] < 0;
  if (o !== V[at(i + 1, j, k)] < 0) quad(G(i, j - 1, k - 1), G(i, j, k - 1), G(i, j, k), G(i, j - 1, k), o);
  if (o !== V[at(i, j + 1, k)] < 0) quad(G(i - 1, j, k - 1), G(i - 1, j, k), G(i, j, k), G(i, j, k - 1), o);
  if (o !== V[at(i, j, k + 1)] < 0) quad(G(i - 1, j - 1, k), G(i, j - 1, k), G(i, j, k), G(i - 1, j, k), o); }
const pos = new Int16Array(P.length * 3), nor = new Int8Array(P.length * 3), si = new Uint8Array(P.length * 4), sw = new Uint8Array(P.length * 4);
P.forEach((p, i) => {
  const g = grad(...p), w = JOINTS.map(() => 0); for (const [b, f] of PARTS) w[b] += Math.exp(-Math.max(-0.2, f(...p)) / 0.055);
  const o = w.map((v, b) => [v, b]).sort((a, b) => b[0] - a[0]).slice(0, 4), t = o.reduce((s, q) => s + q[0], 0); let left = 255;
  o.forEach(([v, b], j) => { const q = j < 3 ? Math.round(v / t * 255) : Math.max(0, left); si[i * 4 + j] = b; sw[i * 4 + j] = Math.min(left, q); left -= sw[i * 4 + j]; }); sw[i * 4] += Math.max(0, left);
  for (let a = 0; a < 3; a++) { pos[i * 3 + a] = Math.round(p[a] * 8000); nor[i * 3 + a] = Math.round(g[a] * 127); }
});
// (is it the right way out? the first triangle against its own normals)
let agree = 0; for (let i = 0; i < I.length; i += 3) { const [a, b, c] = [P[I[i]], P[I[i + 1]], P[I[i + 2]]], u = b.map((v, q) => v - a[q]), v = c.map((w, q) => w - a[q]), x = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]], g = grad(...a); agree += x[0] * g[0] + x[1] * g[1] + x[2] * g[2] > 0 ? 1 : -1; }
if (agree < 0) for (let i = 0; i < I.length; i += 3) [I[i + 1], I[i + 2]] = [I[i + 2], I[i + 1]];
const b64 = a => Buffer.from(a.buffer, a.byteOffset, a.byteLength).toString('base64'), out = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../arena3d/bunny-mesh.mjs');
fs.writeFileSync(out, `// The Molten Bunny's skin, made by tools/bunny/sculpt.mjs: don't edit. pos: its points x 8000; nor x 127; which joints move each, and how much (of 255); its triangles\nexport const BUNMESH = {joints: ${JSON.stringify(JOINTS)},\n  pos: '${b64(pos)}',\n  nor: '${b64(nor)}',\n  si: '${b64(si)}',\n  sw: '${b64(sw)}',\n  ix: '${b64(new Uint16Array(I))}'};\n`);
console.log(P.length, 'points,', I.length / 3, 'triangles, agree', agree, '/', I.length / 3, Math.round(fs.statSync(out).size / 1024) + ' KB');
