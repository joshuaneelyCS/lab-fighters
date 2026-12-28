// The made-up scribbles the drawing reader (js/core/strokes.js) is taught on: tools/strokes/train.mjs draws millions of them. Alpha 2.0 reads the eight slots' shapes
// (SLOTTED); the others are what it must tell them from. Each shape here is every way it
// might be drawn, spread wide (wider than anyone draws, so a real hand falls inside), then bent, slanted, squashed, smoothed, cut short and jittered, mildly or badly.
// To add a construct: add its shape to MAKE under its card's name, its name to KINDS in js/core/strokes.js, and its own to tests/scribbles.mjs (drawn the way
// people really would, written without looking at this one: it is what the reader is tested on). Then node tools/strokes/train.mjs.
// hand(r): a source of drawings. one(kind): its strokes, [[{x, y}...]...], the enemy up
const D = Math.PI / 180, lerp = (a, b, t) => a + (b - a) * t;
export function rng(seed) { let s = seed >>> 0; const r = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; r.u = (a, b) => a + (b - a) * r(); r.g = () => Math.sqrt(-2 * Math.log(r() + 1e-12)) * Math.cos(6.2832 * r()); r.pick = a => a[Math.floor(r() * a.length)]; r.yes = p => r() < p; return r; }

// a path of corners and arcs to 80 even points
function even(p, n = 80) { const L = [0]; for (let i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); const T = L[L.length - 1] || 1e-9, o = []; for (let i = 0, k = 1; i < n; i++) { const d = T * i / (n - 1); while (k < p.length - 1 && L[k] < d) k++; const t = Math.min(1, Math.max(0, (d - L[k - 1]) / Math.max(1e-9, L[k] - L[k - 1]))); o.push([lerp(p[k - 1][0], p[k][0], t), lerp(p[k - 1][1], p[k][1], t)]); } return o; }
const ring = (cx, cy, rx, ry, a0, a1, n = 40, grow = 0) => Array.from({length: n + 1}, (_, i) => { const u = i / n, a = (a0 + (a1 - a0) * u) * D, k = 1 + grow * (u - 0.5); return [cx + rx * k * Math.cos(a), cy + ry * k * Math.sin(a)]; });
const curve = (c, n = 90) => { const P = [c[0], ...c, c[c.length - 1]], m = c.length - 1, o = []; for (let i = 0; i <= n; i++) { const u = i / n * m, k = Math.min(m - 1, Math.floor(u)), t = u - k, f = j => 0.5 * (2 * P[k + 1][j] + (P[k + 2][j] - P[k][j]) * t + (2 * P[k][j] - 5 * P[k + 1][j] + 4 * P[k + 2][j] - P[k + 3][j]) * t * t + (3 * P[k + 1][j] - P[k][j] - 3 * P[k + 2][j] + P[k + 3][j]) * t ** 3); o.push([f(0), f(1)]); } return o; };

// each shape: {p: one stroke, or ps: several, w, h: how wide and tall (one against the other), mir: how often mirrored, rev: how often drawn the other way, soft: how much of the rounding it can take}
export const MAKE = {
  tick(r) {                        // a ^, or a check mark: a short way down, then a long one up to the right (Alpha 2.0)
    if (r.yes(0.42)) { const a = r.u(0.48, 0.86), k = r.u(0.14, 0.42), t = r.u(-0.12, 0.14), c = [[0, a], [k, 1], [1, t]]; return {p: r.yes(0.25) ? curve([c[0], [k * 0.55, lerp(a, 1, 0.62)], c[1], [lerp(k, 1, 0.45), lerp(1, t, 0.5)], c[2]]) : c, w: r.u(0.6, 1.35), h: r.u(0.7, 1.1), mir: 0.05, rev: 0.06, soft: 0.7}; }
    const k = r.u(0.22, 0.78), l = r.u(0.6, 1.25), m = r.u(0.6, 1.25), s = r();
    if (r.yes(0.07)) { const g = r.u(-0.12, 0.12); return {ps: [[[0, 1], [k, 0]], [[k + g, r.u(-0.08, 0.1)], [1, m]]], w: r.u(0.5, 1.4), h: r.u(0.6, 1.2), rev: 0.15}; }   // its two sides as two strokes
    return {p: s < 0.6 ? [[0, l], [k, 0], [1, m]] : s < 0.8 ? curve([[0, l], [k * 0.5, 0.4], [k, 0], [k + (1 - k) * 0.5, 0.4], [1, m]]) : [...ring(0.5, 0.9, 0.5, 0.9, -180, 0), [1, m]], w: r.yes(0.12) ? r.u(0.22, 0.5) : r.u(0.5, 1.5), h: r.u(0.5, 1.2), rev: 0.4, soft: 0.8};
  },
  dash(r) { const b = r.g() * 0.085; return {p: curve([[0, 0.5], [0.25, 0.5 + b * r()], [0.5, 0.5 + b], [0.75, 0.5 + b * r()], [1, 0.5]]), w: 1, h: 1, rev: 0.5, tilt: r.g() * 8}; },
  ball(r) {                        // an opening at its top, wide or none, or gone round again; anywhere else only a small one (else it is a C)
    const top = r.yes(0.72), a0 = top ? -90 + r.g() * 28 : r.u(0, 360), s = r.yes(0.5) ? 1 : -1, full = r.yes(0.1) ? r.u(440, 800) : top ? r.u(288, 425) : r.u(332, 430), g = r.g() * (full > 440 ? 0.07 : 0.16);
    const p = ring(0.5, 0.5, 0.5, 0.5, a0, a0 + s * full, 80, g); if (r.yes(0.12)) p.unshift([p[0][0] + r.g() * 0.12, p[0][1] - r.u(0, 0.25)]); return {p: r.yes(0.06) ? [[0, 0], [1, r.u(-0.1, 0.1)], [1, 1], [r.u(-0.1, 0.1), 1], [0, 0.05]] : p, w: r.u(0.62, 1.3), h: 1, rev: 0.2};
  },
  cross(r) {
    const j = () => r.g() * 0.07, A = [j(), j()], B = [1 + j(), 1 + j()], F = [1 + j(), j()], G = [j(), 1 + j()], w = r.u(0.5, 1.4);
    if (r.yes(0.4)) { const side = r.u(0.02, 0.3), c = r.yes(0.5) ? [A, B, F, G] : [...ring(0, 0, 1, 1, 0, 0, 0).slice(1), A, [lerp(A[0], B[0], 0.5), lerp(A[1], B[1], 0.5)], B, [1 + side, 0.5 + j()], F, [lerp(F[0], G[0], 0.5), lerp(F[1], G[1], 0.5)], G]; const p = c.length === 4 ? c : curve(c); return {p: r.yes(0.3) ? p.map(([x, y]) => [y, x]) : p, w, h: 1, mir: 0.5, rev: 0.3, flip: 0.3, soft: 0.7}; }
    const bow = (a, b) => { const k = r.g() * 0.07, m = [(a[0] + b[0]) / 2 + k * (b[1] - a[1]), (a[1] + b[1]) / 2 - k * (b[0] - a[0])]; return curve([a, m, b], 30); }, cut = (p, a, b) => p.slice(Math.floor(a * p.length), Math.ceil(b * p.length)), dx = r.g() * 0.12, dy = r.g() * 0.12;
    const s1 = cut(bow(A, B), r.u(0, 0.2), r.u(0.8, 1)), s2 = cut(bow(F, G), r.u(0, 0.2), r.u(0.8, 1)).map(([x, y]) => [x + dx, y + dy]); return {ps: r.yes(0.5) ? [s1, s2] : [s2, s1], w, h: 1, rev: 0.3, tilt: r.g() * 5};
  },
  mirror(r) {
    const k = r.u(0.38, 0.62), dip = r.yes(0.25) ? r.u(0.14, 0.35) : r.u(0.3, 1.1), a = r.u(0.02, 0.34), b = r.u(0.66, 0.98), l = r.u(0.65, 1.25), m = r.u(0.65, 1.25), q = r.u(-0.12, 0.16), s = r();
    const c = [[0, l], [a, 0], [k, dip], [b, q], [1, m]]; let p = s < 0.55 ? c : curve([c[0], [a * 0.35, 0.35 * l], c[1], [lerp(a, k, 0.5), dip * 0.4], c[2], [lerp(k, b, 0.5), dip * 0.4 + q * 0.5], c[3], [lerp(b, 1, 0.65), 0.35 * m], c[4]]);
    if (r.yes(0.08)) p = [[-r.u(0.05, 0.15), l - r.u(0, 0.15)], ...p]; else if (r.yes(0.08)) p = [[-r.u(0, 0.08), r.u(-0.05, 0.15)], [0, l], ...p.slice(1)];   // (the second: a small m, down first and then over its two humps)
    return {p, w: r.u(0.75, 1.8), h: r.u(0.6, 1.1), rev: 0.35, soft: 0.45};
  },
  bear(r) { const m = MAKE.mirror(r); m.p = m.p.map(([x, y]) => [x, 1 - y]); return m; },
  ell(r) {
    const lean = r.g() * 0.1, k = r.u(-0.12, 0.14); if (r.yes(0.06)) { const g = r.u(-0.1, 0.1); return {ps: [[[lean, 0], [0, 1]], [[r.u(-0.08, 0.1), 1 + g], [1, 1 + k]]], w: r.u(0.35, 1.2), h: 1, mir: 0.15, rev: 0.15}; }
    return {p: [[lean, 0], [r.g() * 0.03, 1], [1, 1 + k]], w: r.u(0.32, 1.35), h: 1, mir: 0.18, rev: 0.25, flip: 0.05, soft: 0.5};
  },
  bolt(r) { const j = r.u(0.32, 0.64), c = [[r.u(0.42, 1), 0], [r.u(0, 0.25), j], [r.u(0.65, 1), j + r.u(-0.2, 0.06)], [r.u(0.05, 0.6), 1]]; return {p: r.yes(0.12) ? curve([c[0], [lerp(c[0][0], c[1][0], 0.6), j * 0.6], c[1], c[2], [lerp(c[2][0], c[3][0], 0.4), lerp(c[2][1], 1, 0.4)], c[3]]) : c, w: r.u(0.35, 0.95), h: 1, mir: 0.4, rev: 0.25, soft: 0.45}; },
  frog(r) { const a0 = r.u(-118, -18), a1 = r.u(12, 105), p = r.yes(0.06) ? [[1, 0], [0, 0.5 + r.g() * 0.08], [1, 1]] : ring(0.5, 0.5, 0.5, 0.5, a0, a1 - 360, 60, r.g() * 0.12); return {p, w: r.u(0.5, 1.15), h: 1, mir: 0.25, rev: 0.2}; },
  tree(r) {
    const legs = r.pick([5, 6, 6, 6, 6, 7, 8, 8, 10]), up = r.yes(0.75) ? 1 : 0, c = []; let x = 0; for (let i = 0; i <= legs; i++) { c.push([x, i % 2 === up ? r.u(0, 0.32) : r.u(0.68, 1)]); x += r.u(0.6, 1.4); } const T = c[legs][0]; for (const q of c) q[0] /= T; if (r.yes(0.2)) c[0][1] = r.u(0.3, 1); if (r.yes(0.2)) c[legs][1] = r.u(0.3, 1);
    return {p: r.yes(0.3) ? curve(c, 140) : c, w: 1, h: r.u(0.14, 0.62), rev: 0.35, soft: 0.28};
  },
  cup(r) {
    const l = r.u(-0.15, 0.4), m = r.u(-0.15, 0.4), o = r.u(-0.14, 0.14), q = r.u(-0.14, 0.14), s = r(); const b = r.u(0.35, 0.65);
    if (r.yes(0.05)) return {p: [[0, l], [0, 1 - b], ...ring(0.5, 1 - b, 0.5, b, 180, 0, 30), [1 + q, m], [1 + q + r.u(0, 0.06), r.u(0.8, 1.05)]], w: r.u(0.5, 1.2), h: 1};   // a small u, with its tail
    return {p: s < 0.25 ? [[0, l], [r.u(0.3, 0.7), 1], [1, m]] : s < 0.35 ? [[0, l], [r.u(0.05, 0.35), 1], [r.u(0.65, 0.95), 1 + r.g() * 0.06], [1, m]] : [[-o, l], [0, 1 - b], ...ring(0.5, 1 - b, 0.5, b, 180, 0, 30), [1 + q, m]], w: r.u(0.5, 1.7), h: 1, rev: 0.35};
  },
  fungus(r) { const T = r.u(1.35, 3.2) * 360, a0 = r.u(0, 360), s = r.yes(0.5) ? 1 : -1, in0 = r.u(0, 0.17), pw = r.u(0.65, 1.4), ox = r.g() * 0.07, oy = r.g() * 0.07, p = []; for (let i = 0; i <= 200; i++) { const u = i / 200, a = (a0 + s * T * u) * D, k = in0 + (0.5 - in0) * u ** pw; p.push([0.5 + ox * (1 - u) + k * Math.cos(a), 0.5 + oy * (1 - u) + k * Math.sin(a)]); } return {p, w: r.u(0.72, 1.38), h: 1, rev: 0.3, hard: true}; },
  well(r) {
    const m = r.u(0.34, 0.6), u = r.u(0.26, 0.5), v = r.u(0.3, 0.5), st = r.pick(['ess', 'ess', 'ess', 'mid', 'side', 'sharp', 'cross']), o = r.u(-60, 60), x = r.g() * 0.05, T = (a, b, n = 40) => ring(0.5 + x, m / 2, u, m / 2, a, b, n), B = (a, b, n = 50) => ring(0.5, (1 + m) / 2, v, (1 - m) / 2, a, b, n);
    const p = st === 'mid' ? [...B(-90, 270), ...T(90, -270 + o * 0.7)] : st === 'side' ? [...T(0, -270), ...B(-90, 270), ...T(90, o * 0.6)] : st === 'sharp' ? [[0.5 + u, r.u(0, 0.2)], ...T(-60, -230, 25), ...B(-40, 220, 40), [0.5 + u * r.u(0.4, 1.1), r.u(-0.05, 0.25)]] : st === 'cross' ? curve([[0.5 + u, r.u(0.02, 0.2)], [0.5, 0], [0.5 - u, m * 0.45], [0.5, m], [0.5 + v, (1 + m) / 2], [0.5, 1], [0.5 - v, (1 + m) / 2], [0.5, m], [0.5 + u, m * 0.5 * r.u(0.6, 1.2)]]) : [...T(-90 + r.u(0, 75), -270), ...B(-90, 270), ...T(90, -90 + o)];
    return {p, w: r.u(0.35, 1), h: 1, mir: 0.5, rev: 0.2, flip: 0.25, tilt: r.yes(0.12) ? 90 : 0};
  },
  puffs(r) {
    // its bowl: from a third of its height to nearly all of it, round or squashed, shut, not quite, or past the stem; its stem straight, bowed or leaning
    const k = r.u(0.34, 0.86), bw = r.u(0.75, 1.15), y0 = r.u(-0.04, 0.1), e = r.yes(0.2) ? r.u(0.2, 0.6) : r.u(-0.22, 0.3), ey = k + r.g() * 0.07, f = r.g() * 0.09, b = r.g() * 0.05, w = r.u(0.38, 1.05), s = r();
    const bowl = r.yes(0.15) ? [[0, y0], [bw, r.u(0, 0.15)], [bw * r.u(0.8, 1.05), k * r.u(0.7, 1)], [e, ey]] : r.yes(0.12) ? [[0, y0], [bw, k * 0.5], [e, ey]] : [[0, y0], ...ring(bw * 0.42, (k + y0) / 2, bw * 0.58, (k - y0) / 2, -90, 90 + r.u(-15, 25), 30), [e, ey]];
    const stem = (a, z) => [[f, 1], [f * 0.5 + b, (1 + y0) / 2], [z, a]];   // from its foot up
    if (s < 0.34) {                // two strokes: the stem, then the bowl (or the bowl first); the bowl now and then a whole ring hung on it, or down to its foot like a D
      let q = bowl; if (r.yes(0.28)) { const c = r.u(0.45, 0.9) * bw; q = ring(c - r.u(0, 0.15), k / 2, c, k / 2, -r.u(110, 190), r.u(130, 215), 60); } else if (r.yes(0.12)) q = q.map(([x, y]) => [x, y / k * r.u(0.9, 1)]);
      const dx = r.g() * 0.13, dy = r.g() * 0.1; q = q.map(([x, y]) => [x + dx, y + dy]); if (r.yes(0.12)) q = q.slice().reverse(); const st = stem(r.u(-0.1, 0.12), 0); if (r.yes(0.88)) st.reverse(); return {ps: r.yes(0.93) ? [st, q] : [q, st], w, h: 1, mir: 0.05, soft: 0.8};
    }
    if (s < 0.54) return {p: [...stem(y0 + 0.02, 0), ...bowl], w, h: 1, mir: 0.06, soft: 0.8};
    if (s < 0.74) { const g = r.u(-0.04, 0.2), t = stem(r.u(-0.04, 0.14), 0).reverse(); return {p: [...t, [f + g * 0.4, 1 - r.u(0, 0.05)], [g * r.u(0.2, 1), y0 + r.u(0, 0.1)], ...bowl.slice(r.yes(0.4) ? 1 : 0)], w, h: 1, mir: 0.05, soft: 0.6}; }
    if (s < 0.86) return {p: [...bowl.slice().reverse(), ...stem(y0 + 0.05, 0).reverse()], w, h: 1, mir: 0.08, soft: 0.8};
    const c = r.u(0.4, 0.6) * bw; return {p: [[f, 1], [f * 0.3 + b, lerp(1, k * 0.5, 0.5)], ...ring(c, k / 2, c, k / 2, 180, 180 + r.u(250, 390), 60, -r.u(0, 0.25))], w, h: 1, mir: 0.05, soft: 0.8};   // one curl: up and round
  },
  slime(r) { const g = r.u(-40, 10); return {p: r.yes(0.5) ? [...ring(0.5, 0.25, r.u(0.35, 0.5), 0.25, g, -270, 30), ...ring(0.5, 0.75, r.u(0.35, 0.5), 0.25, -90, r.u(110, 180), 30)] : curve([[0.95, 0.12], [0.5, 0], [0.06, 0.24], [0.5, 0.5], [0.95, 0.76], [0.5, 1], [0.05, 0.88]]), w: r.u(0.4, 1), h: 1, rev: 0.3}; },   // an S (until 2026-12-21 it was nothing; never a backwards one: that is a 2, the duplicator's)
  crayon(r) {                      // a curly scribble: loop after loop, moving along (cursive e's, or l's, or a coil)
    const n = r.pick([2, 2, 2, 3, 3, 3, 3, 4, 4, 5, 6]), st = r.u(0.5, 1.9), tall = r.u(0.8, 2.6), a0 = 90 + r.g() * 60, end = r.g() * 60, slip = r.u(-0.3, 0.3), p = [], N = 60 * n;   // st: how far it moves with each loop (a loop is 1 across); a0, end: where it starts and stops on one; slip: the loops grow or shrink along it
    for (let i = 0; i <= N; i++) { const u = i / N, a = (a0 - 360 * n * u - end * u) * D, k = 1 + slip * (u - 0.5) + 0.12 * Math.sin(u * 7 + a0); p.push([st * n * u + 0.5 * k * Math.cos(a), 0.5 * tall * k * Math.sin(a)]); }
    if (r.yes(0.4)) p.unshift([p[0][0] - r.u(0.2, 0.8), p[0][1] + r.g() * 0.2]); if (r.yes(0.4)) { const e = p[p.length - 1]; p.push([e[0] + r.u(0.2, 0.8), e[1] + r.g() * 0.2]); }   // a tail in, a tail out
    const X = p.map(q => q[0]), Y = p.map(q => q[1]), x0 = Math.min(...X), y0 = Math.min(...Y), W = Math.max(...X) - x0, H = Math.max(...Y) - y0, z = Math.max(W, H);
    return {p: p.map(([x, y]) => [(x - x0) / W, (y - y0) / H]), w: W / z * r.u(0.9, 1.15), h: H / z, mir: 0.25, flip: 0.35, rev: 0.25, soft: 0.25, tilt: r.yes(0.12) ? 90 : 0};
  },
  octo(r) {                        // a heart: one stroke round from its notch (or its point), its two humps as round and its sides as straight as people make them
    const w = r.u(0.8, 1.25), dip = r.u(0.1, 0.34), hump = r.u(0.4, 1), at = r.u(0.4, 0.62), L = [];   // dip: how deep its notch is; at: how far out the middle of each hump
    const B = (a, b, c, d, n) => { for (let i = 1; i <= n; i++) { const t = i / n, u = 1 - t; L.push([0, 1].map(k => u * u * u * a[k] + 3 * u * u * t * b[k] + 3 * u * t * t * c[k] + t * t * t * d[k])); } };
    const side = r.u(0.3, 0.6), e = 1 + r.g() * 0.06; L.push([0, dip]); B([0, dip], [at * 0.3, -0.14 * hump], [1, -0.2 * hump], [1, 0.34], 22); B([1, 0.34], [1, side + 0.12], [r.u(0.25, 0.6), 0.75], [0, 1], 22);
    const R = L.slice(1, -1).reverse().map(([x, y]) => [-x * e, y]).concat([[0, dip]]); let q = L.concat(R);   // round to its point and back up the other side
    if (r.yes(0.12)) { const k = L.length - 1; q = q.slice(k).concat(q.slice(1, k + 1)); }   // (begun at its point)
    const X = q.map(o => o[0]), Y = q.map(o => o[1]), x0 = Math.min(...X), y0 = Math.min(...Y), W = Math.max(...X) - x0, H = Math.max(...Y) - y0, z = Math.max(W * w / 2, H);
    if (r.yes(0.35)) q = q.slice(0, q.length - 1 - Math.floor(r.u(0, 3))); else if (r.yes(0.3)) q = q.concat([[q[q.length - 1][0] + r.u(0.02, 0.14), q[q.length - 1][1] + r.u(-0.1, 0.1)]]);   // not quite closed, or a little past
    return {p: q.map(([x, y]) => [(x - x0) / W, (y - y0) / H]), w: W * w / 2 / z, h: H / z, mir: 0.5, soft: 0.5};
  },
  springtail(r) {                  // a ribbon: one stroke up into a round loop and down across itself, two tails under it (the springtail and its forked tail)
    const rx = r.u(0.55, 1), ry = r.u(0.7, 1.25), a = r.u(28, 66), b = a + r.g() * 9, L = r.u(0.5, 1.6), R = L * r.u(0.7, 1.4), c1 = r.u(0.8, 1.15), c2 = r.u(0.8, 1.15), x0 = -c1 * L * r.u(0.45, 1.05), x1 = c2 * R * r.u(0.45, 1.05);   // a, b: where the loop is left and joined, L and R how long the tails are, x0 and x1 how wide they stand
    const loop = ring(0, -ry, rx, ry, 90 - a, -270 + b, 60), p = [[x0, L], ...loop, [x1, R]], X = p.map(q => q[0]), Y = p.map(q => q[1]), mx = Math.min(...X), my = Math.min(...Y), W = Math.max(...X) - mx, H = Math.max(...Y) - my, z = Math.max(W, H);
    return {p: p.map(([x, y]) => [(x - mx) / W, (y - my) / H]), w: W / z, h: H / z, mir: 0.5, soft: 0.6};
  },
  two(r) {                  // a 2: over the top, down across to the bottom left, and along its foot (a corner there, a curve or a little loop). A Z is one too, and so is a backwards S
    const s = r(); if (s < 0.22) return {p: [[0, r.g() * 0.05], [1, r.g() * 0.05], [r.g() * 0.06, 1], [1, 1 + r.g() * 0.06]], w: r.u(0.5, 1.2), h: 1, rev: 0.25, soft: 0.6};
    if (s < 0.27) return {p: curve([[r.u(0, 0.15), 0.14], [0.5, 0], [0.95, 0.24], [0.5, 0.5], [0.06, 0.76], [0.5, 1], [r.u(0.8, 1), 0.88]]), w: r.u(0.45, 1), h: 1, rev: 0.25};
    const top = r.u(0.2, 0.34), rx = r.u(0.38, 0.5), a0 = -180 + r.g() * 28, a1 = r.u(5, 55), arc = ring(0.5, top, rx, top, a0, a1, 40), e = arc[arc.length - 1], y1 = 1 + r.g() * 0.05, bx = r.u(-0.04, 0.12), k = r(), bow = r.g() * 0.07, foot = [r.u(0.8, 1.25), 1 + r.g() * 0.09];
    const mid = [(e[0] + bx) / 2 + bow + r.u(0, 0.1), (e[1] + y1) / 2 + bow], down = curve([e, mid, [bx, y1]], 30).slice(1);
    const end = k < 0.5 ? [foot] : k < 0.78 ? (l => [...ring(bx + 0.02, y1 - l, l * 1.2, l, 120, 420, 24), foot])(r.u(0.05, 0.13)) : curve([[bx, y1], [bx + 0.3, y1 - r.u(0.02, 0.12)], [0.65, y1 + r.u(0, 0.08)], foot], 24);
    return {p: [...arc, ...down, ...end], w: r.u(0.45, 1.05), h: 1, rev: 0.12, soft: 0.45};
  },
  elytra(r) {                      // a 3: two bowls one over the other, meeting in a point, a curve or a little loop in the middle, or with a flat top (the Elytra Shield, 2026-12-22). A curly E is one too
    const y = r.u(0.42, 0.55), rx = r.u(0.4, 0.55), a0 = -180 + r.g() * 28, b1 = 158 + r.g() * 26, k = r(), wide = r.u(0.9, 1.2), top = ring(0.45, y / 2, rx, y / 2, a0, r.u(62, 100), 26), low = ring(0.45, (1 + y) / 2, rx * wide, (1 - y) / 2, r.u(-104, -66), b1, 28), m = [r.u(0.1, 0.5), y];
    if (k < 0.12) return {p: [[0, 0], [r.u(0.8, 1), r.g() * 0.05], [m[0], y], ...low], w: r.u(0.45, 0.9), h: 1, mir: 0.15, rev: 0.12, soft: 0.5};
    const mid = k < 0.68 ? [m] : k < 0.86 ? [] : ring(m[0] + 0.02, y, 0.1, r.u(0.03, 0.07), 60, -300, 16);
    return {p: [...top, ...mid, ...low], w: r.u(0.42, 0.95), h: 1, mir: 0.18, rev: 0.15, soft: 0.45};
  },
  disco(r) {                       // a triangle, a prism's: round its three corners and back to where it began, or nearly, or a little past; point up, now and then down
    const k = r.yes(0.75) ? r.u(0.32, 0.68) : r.u(0.1, 0.9), c = [[k, 0], [1, 1 + r.g() * 0.06], [r.g() * 0.04, 1 + r.g() * 0.06]], n = r.yes(0.62) ? 0 : r.pick([1, 2]), q = [c[n], c[(n + 1) % 3], c[(n + 2) % 3]], g = r.u(-0.2, 0.14);   // g: how far short of shut it stops (or goes on)
    const e = g < 0 ? [lerp(q[0][0], q[2][0], -g), lerp(q[0][1], q[2][1], -g)] : [lerp(q[0][0], q[1][0], g), lerp(q[0][1], q[1][1], g)], p = [...q, ...(g > 0 ? [[q[0][0] + r.g() * 0.06, q[0][1] + r.g() * 0.06]] : []), [e[0] + r.g() * 0.05, e[1] + r.g() * 0.05]];
    return {p, w: r.u(0.65, 1.5), h: r.u(0.65, 1.15), mir: 0.5, flip: 0.08, rev: 0.1, soft: 0.42};
  },
  rift(r) {                        // a five-pointed star, for the Dimension Rift (2026-12-22): one line through itself from point to point, from any of its points, its points uneven, not quite shut or a little past; now and then only its outline
    const t = r.g() * 0.12, V = Array.from({length: 5}, (_, i) => { const a = (-90 + 72 * i) * D + t + r.g() * 0.11, k = 1 + r.g() * 0.1; return [k * Math.cos(a), k * Math.sin(a)]; }), n = r.yes(0.45) ? 3 : r.yes(0.4) ? 0 : r.pick([1, 2, 3, 4]), way = r.yes(0.5) ? 2 : 3; let q;
    if (r.yes(0.1)) { q = []; const dp = r.u(0.36, 0.56); for (let i = 0; i < 5; i++) { const a = V[(n + i) % 5], b = V[(n + i + 1) % 5]; q.push(a, [(a[0] + b[0]) * dp * 0.62, (a[1] + b[1]) * dp * 0.62]); } q.push(q[0]); }
    else { q = [0, 1, 2, 3, 4].map(i => V[(n + way * i) % 5]); const g = r.u(-0.24, 0.12), a = q[0], b = q[4], c = q[1]; q.push(...(g > 0 ? [[a[0] + r.g() * 0.08, a[1] + r.g() * 0.08], [lerp(a[0], c[0], g), lerp(a[1], c[1], g)]] : [[lerp(a[0], b[0], -g) + r.g() * 0.05, lerp(a[1], b[1], -g) + r.g() * 0.05]])); }
    const X = q.map(o => o[0]), Y = q.map(o => o[1]), x0 = Math.min(...X), y0 = Math.min(...Y), W = Math.max(...X) - x0, H = Math.max(...Y) - y0;
    const P = q.map(([x, y]) => [(x - x0) / W, (y - y0) / H]); return {p: r.yes(0.25) ? curve(P, 140) : P, w: r.u(0.75, 1.35), h: r.u(0.75, 1.2), mir: 0.5, soft: r.u(0.3, 0.75)};   // (in a hurry its points come out as loops)
  },
  line(r) { const b = r.g() * 0.06, a = r.yes(0.5) ? 90 + r.g() * 10 : r.u(24, 156); return {p: curve([[0, 0.5], [0.5, 0.5 + b], [1, 0.5 + r.g() * 0.02]]), w: 1, h: 1, rev: 0.5, tilt: Math.abs(a) < 24 || Math.abs(a) > 156 ? 60 : a}; },
  aitch(r) {
    if (r.yes(0.24)) {             // a capital H in one go: down, back up to its middle, across, and the other side (up and down it, or down and up)
      const m = r.u(0.4, 0.62), g = r.u(-0.03, 0.06), l = r.u(-0.08, 0.1), up = r.yes(0.75), c = [[l, r.u(-0.05, 0.08)], [0, 1], [g, m], [1, m + r.u(-0.08, 0.08)], up ? [1 + g, r.u(-0.06, 0.1)] : [1, r.u(0.92, 1.04)], up ? [1, r.u(0.92, 1.05)] : [1 - g, r.u(-0.05, 0.1)]];
      return {p: c, w: r.u(0.5, 1.1), h: 1, rev: 0.08, soft: 0.4};
    }
    // an h: down its back, up again (over it, beside it or in a thin loop) and over its arch, for the Molten Bunny (2026-12-22). Its arch round or sharp, its foot straight, hooked in or flicked out; often begun with a little lead-in.
    // In a scrawl the way back up is cut short or swung wide, and the arch comes out low, flat or leaning, till it is not far from an L with a hump on its foot
    const loose = r.yes(0.45), a = loose ? r.u(0.42, 0.72) : r.u(0.36, 0.62), top = r.u(0, 0.12), lean = r.u(-0.1, 0.1), gap = loose ? r.u(-0.02, 0.22) : r.u(-0.03, 0.09), end = r.pick([0, 0, 0.1, -0.12]), hi = a - r.u(0.02, 0.14), x0 = 0.04, foot = loose ? r.u(0.86, 1.02) : 0.98, leg = loose ? r.u(0.82, 1.06) : 0.98;
    const pts = [[x0 + lean, top], [x0 + lean * 0.4, 0.5], [x0, foot], [x0 + gap * 0.5, foot - r.u(0.06, 0.13)], [x0 + gap, Math.min(foot - 0.1, a + 0.12)], [x0 + gap + 0.16, hi + 0.03], [0.55, hi - r.u(-0.02, 0.05)], [0.86, hi + 0.09], [0.95, a + (leg - a) * 0.4], [0.96, a + (leg - a) * 0.75], [0.96 + end, leg]];
    if (r.yes(0.2)) pts.unshift([x0 + lean - r.u(0.05, 0.16), top + r.u(0.04, 0.14)]);
    return {p: r.yes(0.7) ? curve(pts) : [...even([[x0 + lean, top], [x0, foot]], 12), ...even([[x0 + gap * 0.5, foot - 0.05], [x0 + gap, Math.min(foot - 0.06, a + 0.08)]], 6), ...curve(pts.slice(-6))], w: r.u(0.34, 0.95), h: 1, rev: 0.06, soft: 0.8};
  },
  junk(r) {
    if (r.yes(0.6)) return MAKE[r.pick(OTHER)](r);   // the shapes of the constructs before there were slots: an O, an M, an S, a P... None of them is a slot's
    const s = 0.36 + 0.64 * r();
    if (s < 0.46) return {p: [[0, 1], [r.g() * 0.05, 0], [1, 1], [1 + r.g() * 0.05, 0]], w: r.u(0.5, 1.2), h: 1, mir: 0.4, rev: 0.3, soft: 0.5};   // an N
    if (s < 0.52) return {p: [[0, 0], [0, 1], ...ring(0.4, 0.72, 0.45, 0.28, -120, 150, 30)], w: r.u(0.5, 0.9), h: 1, mir: 0.4, rev: 0.2};   // a b or a d
    if (s < 0.8) { let x = 0, y = 0, a = r.u(0, 6.28), v = r.g() * 0.05; const p = [], n = Math.floor(r.u(60, 220)), k = r.u(0.03, 0.12); for (let i = 0; i < n; i++) { v = v * 0.95 + r.g() * k; a += v; x += Math.cos(a) * 0.02; y += Math.sin(a) * 0.02; p.push([x, y]); } return {p, w: 1, h: 1, raw: true}; }   // a scribble
    if (s < 0.89) {                // a line across a line, but no X: a plus, a T, a steep swipe tried again level. (Only where a foot meets an upright's end is it an L)
      const a = r.yes(0.5) ? 90 + r.g() * 9 : r.u(28, 152), l = r.u(0.5, 1), m = r.u(0.4, 1.3), x = r.u(-0.6, 0.6), y = r.u(-0.6, 0.6), t = r.g() * 10 * D, up = Math.abs(a - 90) < 26, foot = Math.min(Math.hypot(x - m / 2, y - l / 2), Math.hypot(x + m / 2, y - l / 2)) < 0.3;
      const one = (len, ang, cx, cy) => { const b = r.g() * 0.05; return curve([[cx - Math.cos(ang) * len / 2, cy - Math.sin(ang) * len / 2], [cx + b, cy + b], [cx + Math.cos(ang) * len / 2, cy + Math.sin(ang) * len / 2]], 30); };
      return {ps: [one(l, a * D, 0, 0), one(m, t, up && foot ? -x : x, up && foot ? -Math.abs(y) * 0.6 : y)], w: 1, h: 1, raw: true, rev: 0.3};
    }
    // two strokes that have nothing to do with each other: half of something, then something else somewhere near
    const other = MAKE[r.pick([...SLOTTED, ...OTHER])], a = r.yes(0.75) ? MAKE.line(r) : other(r), q = other(r); const one = (o, k) => { const p = bend(r, o.p || o.ps[0], o, r.u(0, 1)); return p.map(([x, y]) => [x * k, y * k]); };
    const p1 = one(a, r.u(0.4, 1.3)), p2 = one(q, r.u(0.5, 1.2)), g = r.u(0, 6.28), far = r.u(0.6, 1.7); return {ps: [p1, p2.map(([x, y]) => [x + Math.cos(g) * far, y + Math.sin(g) * far])], w: 1, h: 1, raw: true};
  }
};
const SLOTTED = ['dash', 'tick', 'ell', 'cup', 'two', 'aitch', 'cross', 'bolt'], OTHER = Object.keys(MAKE).filter(k => !SLOTTED.includes(k) && k !== 'junk' && k !== 'line');
export const KINDS = [...SLOTTED, 'junk', 'line'];

// what a hurried hand does to a shape. m: how badly, 0 to 1
function bend(r, pts, o, m, amp = null) {
  const W = o.w ?? 1, H = o.h ?? 1, n = 80; let p = even(pts, n).map(([x, y]) => [(x - 0.5) * W, (y - 0.5) * H]);
  const A = amp || {a: r.u(0, 0.075) * m, b: r.u(0, 0.045) * m, k: [r.u(-4, 4), r.u(-4, 4), r.u(-4, 4), r.u(-4, 4)], q: [r.u(0, 6.28), r.u(0, 6.28), r.u(0, 6.28), r.u(0, 6.28)]}, f = [r.u(0.5, 2.2), r.u(0.5, 2.2)], g = [r.u(0, 6.28), r.u(0, 6.28)];
  p = p.map(([x, y], i) => { const t = i / n * 6.2832; return [x + A.a * Math.sin(A.k[0] * x + A.k[1] * y + A.q[0]) + A.b * Math.sin(f[0] * t + g[0]), y + A.a * Math.sin(A.k[2] * x + A.k[3] * y + A.q[1]) + A.b * Math.sin(f[1] * t + g[1])]; });
  if (m > 0.2) { let vx = 0, vy = 0; const c = 0.0045 * m * r(); p = p.map(([x, y]) => { vx = vx * 0.9 + r.g() * c; vy = vy * 0.9 + r.g() * c; return [x + vx, y + vy]; }); }
  const sg = (o.hard ? 1.2 : 4.6 * (o.soft ?? 0.7)) * m * r();   // corners rounded off
  if (sg > 0.4) { const K = Math.ceil(sg * 2.5), q = p; p = q.map((_, i) => { let x = 0, y = 0, s = 0; for (let j = -K; j <= K; j++) { const u = q[Math.min(n - 1, Math.max(0, i + j))], v = Math.exp(-j * j / (2 * sg * sg)); x += u[0] * v; y += u[1] * v; s += v; } return [x / s, y / s]; }); }
  return p;
}
export function hand(r) {
  return {
    one(kind) {
      const o = MAKE[kind](r), m = r.yes(0.12) ? 0 : Math.min(1.25, Math.abs(r.g()) * 0.35 + r.u(0.1, 0.8)), mir = r.yes(o.mir || 0), flip = r.yes(o.flip || 0), tilt = ((o.tilt || 0) + r.g() * (2 + 7 * m)) * D, sh = r.g() * 0.13 * m, qx = Math.exp(r.g() * 0.12 * m), ca = Math.cos(tilt), sa = Math.sin(tilt);
      const amp = {a: r.u(0, 0.075) * m, b: r.u(0, 0.04) * m, k: [r.u(-4, 4), r.u(-4, 4), r.u(-4, 4), r.u(-4, 4)], q: [r.u(0, 6.28), r.u(0, 6.28)]}, size = Math.exp(r.u(Math.log(34), Math.log(250))), S = [];
      for (let q of o.ps || [o.p]) {
        q = o.raw ? even(q) : bend(r, q, o, m, amp);
        q = q.map(([x, y]) => { if (mir) x = -x; if (flip) y = -y; x = (x + sh * y) * qx; return [x * ca - y * sa, x * sa + y * ca]; });
        if (r.yes(o.rev || 0)) q.reverse();
        const a = r.yes(0.4) ? Math.floor(r.u(0, 0.07) * m * q.length) : 0, b = r.yes(0.5) ? Math.floor(r.u(0, 0.09) * m * q.length) : 0; q = q.slice(a, q.length - b);   // a start or an end that the phone missed...
        const L = q.reduce((t, u, i) => i ? t + Math.hypot(u[0] - q[i - 1][0], u[1] - q[i - 1][1]) : 0, 0) || 1;
        if (r.yes(0.3 * m)) { const e = q[q.length - 1], d = q[q.length - 5] || q[0], g = Math.atan2(e[1] - d[1], e[0] - d[0]) + r.g() * 0.9, l = r.u(0.01, 0.09) * Math.min(L, 1.6); q.push([e[0] + Math.cos(g) * l, e[1] + Math.sin(g) * l]); }   // ...or a flick as it lifts, or lands
        if (r.yes(0.15 * m)) { const e = q[0], g = r.u(0, 6.28), l = r.u(0.01, 0.06); q.unshift([e[0] + Math.cos(g) * l, e[1] + Math.sin(g) * l]); }
        // felt by the phone: a few touches for a quick stroke, many for a slow one, bunched where the finger slows
        const n = Math.round(Math.exp(r.u(Math.log(o.ps ? 6 : /aitch|junk/.test(kind) ? 17 : 9), Math.log(75)))), w = r.u(0, 0.6), ph = r.u(0, 6.28), E = even(q, 160), out = []; for (let i = 0; i < n; i++) { const u = i / (n - 1), t = Math.min(1, Math.max(0, u + w * (Math.sin(6.2832 * u + ph) - Math.sin(ph)) / 6.2832)), z = E[Math.round(t * 159)]; out.push({x: 200 + z[0] * size + r.g() * 0.4, y: 600 + z[1] * size + r.g() * 0.4}); }
        S.push(out);
      }
      return S;
    }
  };
}
