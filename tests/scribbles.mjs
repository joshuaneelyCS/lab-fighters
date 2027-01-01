// A crowd of people scribbling constructs in a hurry, to test how well the game tells one drawing from another (tests/shapes.test.mjs).
// Nobody here draws neatly. Each person has habits that stay with them (how fast, how sloppy, how round their corners are, how they lean, which way
// round they go, how they make a P or an X), and every drawing of theirs comes out a little different. The shape they have in mind is only a target
// their finger chases: it lags behind, so corners get cut, loops don't close, ends are dropped early or flicked, and a quick stroke is only a dozen
// touches long. The reader (js/core/strokes.js) is trained on other made-up hands (tools/strokes/hands.mjs), never on these.
// crowd(n, seed, mess): n people; mess 1: in a hurry, 2: a scrawl, hardly looking. draw(person, kind): {kind, strokes: [[{x, y}...]...], gap: seconds between two strokes} in arena units round (200, 600). The same every time
import { rng } from './strokes.mjs';

const D = Math.PI / 180, lerp = (a, b, t) => a + (b - a) * t;
export const CARDS = ['spear', 'wall', 'ball', 'crawler', 'bear', 'laser', 'mirror', 'battery', 'frog', 'tree', 'hand', 'fungus', 'well', 'puffs', 'slime', 'crayon', 'springtail', 'duplicator', 'elytra', 'bunny', 'octo', 'disco', 'rift'];
// The shapes of the six slots and the two there were until 2027-01-01, the h and the U (js/core/slots.js), and which of these scribbles each is: seven of them were a construct's of its own before there were slots. (tick, the projectiles', is an arrowhead: the star's old ^. A check mark, SHAPE.tick, is still read as one)
export const EIGHT = {dash: 'wall', tick: 'spear', ell: 'laser', cup: 'hand', two: 'duplicator', aitch: 'small', cross: 'crawler', bolt: 'battery'};
export const JUNK = ['tail', 'squiggle'];   // and drawings that are nothing

export function crowd(n, seed = 1, mess = 1) {
  const r = rng(seed * 7919 + 13);
  return Array.from({length: n}, (_, i) => ({
    id: i, r: rng(seed * 104729 + i * 31 + 7),
    slop: Math.min(1, Math.max(0.12, 0.55 + r.g() * 0.22)) * mess,   // how carelessly: 0 a draughtsman, 1 someone in a real hurry
    lag: r.u(0.5, 1.5) * Math.sqrt(mess),                                        // how much their finger cuts corners
    quick: r.u(0.7, 1.5), hz: r.pick([60, 60, 60, 120]),       // how fast they draw, and how often the phone feels it
    lean: r.g() * 5 * D, flick: r() < 0.4 ? r.u(0.3, 1) : r.u(0, 0.25),   // how they slant; whether they flick as they lift
    size: Math.exp(r.g() * 0.3) * 105, wide: Math.exp(r.g() * 0.13), mess, ccw: r() < 0.65, left: r() < 0.12,
    pee: r.pick(['up', 'up', 'retrace', 'retrace', 'sweep', 'bowl', 'rho', 'two', 'two', 'two']), bowl: r.u(0.42, 0.84), pause: Math.exp(r.g() * 0.6) * 0.5,   // (how big they make a P's bowl; how long they lift their finger between two strokes, in seconds)
   
    ex: r.pick(['two', 'two', 'two', 'one']), you: r.pick(['round', 'round', 'round', 'vee']), em: r.pick(['sharp', 'sharp', 'sharp', 'sharp', 'arch', 'arch', 'small']), eight: r.pick(['ess', 'ess', 'ess', 'mid', 'side']),
    trees: r.pick([3, 3, 3, 4]), whirl: r.u(1.55, 2.6), start: -90 * D + r.g() * 35 * D, open: r.u(-1, 1)
  }));
}

// a finger chasing a target along a path: pts is the path in mind (unit box, y down), dur how long it takes (s)
function chase(p, pts, w, h, tilt, dur, k = {}) {
  const r = p.r, s = p.slop, path = [], ca = Math.cos(tilt), sa = Math.sin(tilt), sh = r.g() * 0.05 * s;
  // nobody hits the points they mean to: each is off a little, neighbours off together
  const f1 = r.u(0.5, 1.6), f2 = r.u(0.5, 1.6), q1 = r.u(0, 6.28), q2 = r.u(0, 6.28), A = 0.045 * s * (k.still ?? 1), n = pts.length;
  for (let i = 0; i < n; i++) { const t = i / Math.max(1, n - 1), X = (pts[i][0] - 0.5 + A * Math.sin(6.28 * f1 * t + q1) + sh * (pts[i][1] - 0.5)) * w, Y = (pts[i][1] - 0.5 + A * Math.sin(6.28 * f2 * t + q2)) * h; path.push([X * ca - Y * sa, X * sa + Y * ca]); }
  const L = [0]; for (let i = 1; i < n; i++) L.push(L[i - 1] + Math.hypot(path[i][0] - path[i - 1][0], path[i][1] - path[i - 1][1]));
  const T = L[n - 1], at = d => { if (d <= 0) return path[0]; if (d >= T) return path[n - 1]; let a = 0, b = n - 1; while (b - a > 1) { const m = (a + b) >> 1; if (L[m] <= d) a = m; else b = m; } const t = (d - L[a]) / Math.max(1e-9, L[b] - L[a]); return [lerp(path[a][0], path[b][0], t), lerp(path[a][1], path[b][1], t)]; };
  const tau = 0.016 * p.lag * (0.5 + s), dt = 1 / 480, every = Math.round(480 / p.hz), end = dur * (1 - 0.05 * s * r()) + tau * r.u(0.6, 2.4);   // (they lift before the finger has quite caught up)
  let x = path[0][0], y = path[0][1], vx = 0, vy = 0; const out = [], ph = r.u(0, 6.28), w1 = r.u(0.1, 0.45);
  for (let i = 0, t = 0; t <= end; i++, t += dt) {
    const u = Math.min(1, t / dur), g = at(T * (u + w1 * Math.sin(2 * Math.PI * u) / (2 * Math.PI) * Math.cos(ph)));
    const ax = (g[0] - x) / (tau * tau) - 2 * vx / tau * 0.85, ay = (g[1] - y) / (tau * tau) - 2 * vy / tau * 0.85;   // (a touch under damped: it swings past a little)
    vx += ax * dt; vy += ay * dt; x += vx * dt; y += vy * dt;
    if (i % every === 0) out.push([x, y]);
  }
  if (r() < p.flick * 0.7) { const a = Math.atan2(vy, vx) + r.g() * 0.9, l = Math.max(w, h) * r.u(0.02, 0.1) * p.flick; out.push([x + Math.cos(a) * l * 0.5, y + Math.sin(a) * l * 0.5], [x + Math.cos(a) * l, y + Math.sin(a) * l]); }
  if (r() < p.flick * 0.4) { const a = r.u(0, 6.28), l = Math.max(w, h) * r.u(0.02, 0.07); out.unshift([out[0][0] + Math.cos(a) * l, out[0][1] + Math.sin(a) * l]); }
  return out.map(([X, Y]) => ({x: 200 + X + r.g() * 0.35, y: 600 + Y + r.g() * 0.35}));
}
const line = (a, b, n = 30) => Array.from({length: n}, (_, i) => [lerp(a[0], b[0], i / n), lerp(a[1], b[1], i / n)]);
const poly = c => c.slice(1).flatMap((b, i) => line(c[i], b)).concat([c[c.length - 1]]);
const arc = (cx, cy, rx, ry, a0, a1, n = 60) => Array.from({length: n + 1}, (_, i) => { const a = lerp(a0, a1, i / n); return [cx + rx * Math.cos(a), cy + ry * Math.sin(a)]; });
const bump = (r, s, c, k = 0.06) => c.map(([x, y]) => [x + r.g() * k * s, y + r.g() * k * s]);   // each corner put down a little wrong
const flipX = p => p.map(([x, y]) => [1 - x, y]);
const len = p => p.reduce((L, q, i) => i ? L + Math.hypot(q[0] - p[i - 1][0], q[1] - p[i - 1][1]) : 0, 0);

const SHAPE = {
  spear(p, r, s) { const k = 0.5 + r.g() * 0.1, c = bump(r, s, [[0, r.u(0.75, 1.15)], [k, 0], [1, r.u(0.75, 1.15)]]); let q = r() < 0.35 * s ? [...arc(k * 0.9, 1, k * 0.9, 0.95, -Math.PI, -Math.PI / 2, 25), ...arc(k * 0.9, 1, 1 - k * 0.9, 0.95, -Math.PI / 2, 0, 25)] : poly(c); return {q: p.left ? q.reverse() : q, w: r() < 0.12 ? r.u(0.3, 0.6) : r.u(0.6, 1.15), h: r.u(0.55, 1.1), t: 0.32}; },
  wall(p, r, s) { const b = r.g() * 0.09 * s; let q = Array.from({length: 40}, (_, i) => [i / 39, 0.5 + b * Math.sin(Math.PI * i / 39)]); if (p.left || r() < 0.15) q.reverse(); const w = r.u(0.8, 1.7); return {q, w, h: w, t: 0.22, tilt: r.g() * 5 * D, still: 0.6}; },
  ball(p, r, s) {                  // anywhere from not quite shut to well past where it began, drifting in or out as it goes
    const a0 = p.start + r.g() * 0.3, full = (352 + 14 * p.open + r.g() * 17 * (0.5 + s)) * D + (r() < 0.12 ? r.u(0.5, 3) : 0), d = r.g() * 0.1 * s, dir = p.ccw ? -1 : 1, sq = r.u(0.8, 1.2) * p.wide;
    return {q: Array.from({length: 90}, (_, i) => { const u = i / 89, a = a0 + dir * full * u, k = 0.5 * (1 + d * (u - 0.5) * 2); return [0.5 + k * Math.cos(a), 0.5 + k * Math.sin(a)]; }), w: sq * 0.95, h: 0.95, t: 0.42};
  },
  crawler(p, r, s) {
    const c = bump(r, s, [[0, 0], [1, 1], [1, 0], [0, 1]], 0.08), w = r.u(0.65, 1.05), h = r.u(0.8, 1.05);
    if (p.ex === 'one') { const o = r.u(0, 0.12); let q = r() < 0.5 ? poly(c) : [...line(c[0], [c[1][0] - 0.06, c[1][1] - 0.06]), ...arc((c[1][0] + c[2][0]) / 2, 0.5, 0.05 + o, 0.47, Math.PI / 2, -Math.PI / 2, 30), ...line(c[2], c[3]), c[3]]; if (r() < 0.3) q = flipX(q); return {q, w, h, t: 0.5}; }
    let a = [c[0], c[1]], b = [c[2], c[3]]; const bow = ([u, v], k) => Array.from({length: 24}, (_, i) => { const t = i / 23, m = k * Math.sin(Math.PI * t); return [lerp(u[0], v[0], t) + m * (v[1] - u[1]), lerp(u[1], v[1], t) - m * (v[0] - u[0])]; });
    if (r() < 0.12) a = a.reverse(); if (r() < 0.25) b = b.reverse(); if (p.left) [a, b] = [b, a];
    return {two: [bow(a, r.g() * 0.05 * s), bow(b, r.g() * 0.05 * s)], w, h, t: 0.18};
  },
  em(p, r, s) {
    const k = 0.5 + r.g() * 0.05, dip = r.u(0.4, 0.95), o = r.u(0, 0.2), c = bump(r, s, [[0, 1], [0.1 + o, 0], [k, dip], [0.9 - o, r.u(-0.05, 0.12)], [1, r.u(0.8, 1.05)]], 0.055);
    if (p.em === 'sharp') return poly(c);
    if (p.em === 'small') return [...line([0, r.u(-0.05, 0.1)], [0, 1], 20), ...line([0, 1], [0.03, 0.4], 12), ...arc(0.26, 0.4, 0.24, 0.4, -Math.PI, 0, 24), ...line([0.5, 0.4], [0.5, dip], 10), ...line([0.5, dip], [0.53, 0.4], 10), ...arc(0.76, 0.4, 0.23, 0.38, -Math.PI, 0, 24), ...line([0.99, 0.4], [1, 1], 14)];   // a small m: down, and over two humps
    const q = []; for (let i = 0; i <= 80; i++) { const t = i / 80, u = t * 2 % 1, y = Math.pow(Math.abs(Math.sin(2 * Math.PI * t)), 0.75); q.push([t, 1 - y * (t < 0.5 ? 1 : 0.95) - (Math.abs(t - 0.5) < 0.12 ? (1 - dip) * (1 - Math.abs(t - 0.5) / 0.12) : 0)]); } return q;
  },
  mirror(p, r, s) { const q = SHAPE.em(p, r, s); return {q: p.left ? q.reverse() : q, w: r.u(0.85, 1.4), h: r.u(0.65, 1), t: 0.5}; },
  bear(p, r, s) { const q = SHAPE.em(p, r, s).map(([x, y]) => [x, 1 - y]); return {q: p.left ? q.reverse() : q, w: r.u(0.85, 1.4), h: r.u(0.6, 0.95), t: 0.5}; },
  laser(p, r, s) { const c = bump(r, s, [[0.05 + r.g() * 0.05, 0], [0, 1], [1, 1 + r.g() * 0.06]], 0.05); return {q: poly(c), w: r.u(0.45, 0.95), h: r.u(0.8, 1.2), t: 0.32}; },
  battery(p, r, s) { const j = r.u(0.42, 0.6), c = bump(r, s, [[r.u(0.5, 0.85), 0], [r.u(0, 0.2), j], [r.u(0.75, 1), j - r.u(-0.05, 0.14)], [r.u(0.15, 0.5), 1]], 0.05); return {q: poly(c), w: r.u(0.4, 0.8), h: r.u(0.9, 1.25), t: 0.42}; },
  frog(p, r, s) { const a0 = -r.u(25, 100) * D, a1 = r.u(20, 85) * D; return {q: arc(0.5, 0.5, 0.5, 0.5, a0, a1 - 2 * Math.PI), w: r.u(0.55, 0.95), h: r.u(0.85, 1.1), t: 0.34}; },
  hand(p, r, s) {
    const l = r.u(-0.1, 0.25), k = r.u(-0.1, 0.25), o = r.g() * 0.08; if (p.you === 'vee' && r() < 0.6) { const c = bump(r, s, [[0, l], [0.42, 0.96], [0.58, 0.97], [1, k]], 0.05); return {q: poly(c), w: r.u(0.6, 0.95), h: r.u(0.75, 1.05), t: 0.32}; }
    const q = [...line([-o, l], [0, 0.55], 20), ...arc(0.5, 0.55, 0.5, 0.45, Math.PI, 0, 36), ...line([1, 0.5], [1 + o, k], 20)]; return {q: p.left ? q.reverse() : q, w: r.u(0.6, 1.1), h: r.u(0.7, 1), t: 0.36};
  },
  tree(p, r, s) { const n = p.trees, c = []; for (let i = 0; i <= 2 * n; i++) c.push([i / (2 * n), i % 2 ? r.u(0, 0.2) : r.u(0.8, 1)]); if (r() < 0.2) for (const q of c) q[1] = 1 - q[1]; const q = poly(bump(r, s, c, 0.035)); return {q: p.left ? q.reverse() : q, w: r.u(1.2, 2.1), h: r.u(0.4, 0.75), t: 0.7}; },
  fungus(p, r, s) { const T = p.whirl + r.g() * 0.15, a0 = r.u(0, 6.28), dir = p.ccw ? -1 : 1, in0 = r.u(0, 0.1), e = r.u(0.8, 1.25); const q = Array.from({length: 160}, (_, i) => { const u = i / 159, a = a0 + dir * u * T * 2 * Math.PI, k = in0 + (0.5 - in0) * u ** e; return [0.5 + k * Math.cos(a), 0.5 + k * Math.sin(a)]; }); if (p.id % 4 === 0) q.reverse(); const g = r.u(0.9, 1.2); return {q, w: g * p.wide, h: g, t: 0.36 * T, still: 0.6}; },
  well(p, r, s) {
    const m = r.u(0.42, 0.52), u = r.u(0.34, 0.46), v = r.u(0.42, 0.5), top = r.u(-30, 25) * D, mk = dir => { const A = arc(0.5, m / 2, u, m / 2, -Math.PI / 2 + top * 0 + 50 * D * (p.eight === 'ess' ? 1 : 0), -Math.PI * 1.5, 40), B = arc(0.5, (1 + m) / 2, v, (1 - m) / 2, -Math.PI / 2, Math.PI * 1.5, 60), C = arc(0.5, m / 2, u, m / 2, Math.PI / 2, -Math.PI / 2 + 40 * D * r.u(-0.6, 1.4), 40); return p.eight === 'mid' ? [...B, ...arc(0.5, m / 2, u, m / 2, Math.PI / 2, -Math.PI * 1.5 + r.u(-10, 45) * D, 60)] : p.eight === 'side' ? [...arc(0.5, m / 2, u, m / 2, 0, -Math.PI * 1.5, 45), ...B, ...arc(0.5, m / 2, u, m / 2, Math.PI / 2, r.u(-20, 30) * D, 30)] : [...A, ...B, ...C]; };
    let q = mk(); if (!p.ccw) q = flipX(q); const inf = r() < 0.06; return {q, w: r.u(0.5, 0.8), h: r.u(1, 1.35), t: 0.6, tilt: inf ? 90 * D : 0};
  },
  puffs(p, r, s) {                 // the bowl big or small, shut or not, round or squashed; the stem short or long, leaning, sometimes hardly there
    const k = Math.min(0.88, Math.max(0.36, p.bowl + r.g() * 0.06)), bw = r.u(0.8, 1.1), x0 = r.g() * 0.05, y0 = r.u(-0.02, 0.08), e = r.g() * 0.13, ey = k + r.g() * 0.05, w = r.u(0.5, 0.85), h = r.u(0.95, 1.3);
    const bowl = (a = -Math.PI / 2, b = Math.PI / 2) => [[x0, y0 + 0.03], ...arc(bw * 0.42, k / 2 + y0 / 2, bw * 0.58, k / 2, a, b, 44), [e, ey]];
    if (p.pee === 'two') {
      const stem = line([x0 + r.g() * 0.03, r.u(-0.04, 0.06)], [r.g() * 0.05, 1], 30), gap = r.g() * 0.06, shut = r() < 0.3;   // (the bowl now and then a whole ring hung on the stem)
      const b = shut ? arc(bw * 0.5, k / 2, bw * 0.52, k / 2, -Math.PI * r.u(0.7, 1), Math.PI * r.u(0.85, 1.1), 60) : bowl(); return {two: [stem, b.map(([x, y]) => [x + gap, y + r.g() * 0.002])], w, h, t: 0.24};
    }
    if (p.pee === 'bowl') return {q: [[e, ey], ...arc(bw * 0.42, k / 2 + y0 / 2, bw * 0.58, k / 2, Math.PI / 2, -Math.PI / 2, 44), ...poly([[x0, y0 + 0.05], [r.g() * 0.04, 1]])], w, h, t: 0.5};
    if (p.pee === 'rho') return {q: [...line([r.g() * 0.06, 1], [0, k * 0.6], 26), ...arc(0.5 * bw, k / 2, 0.5 * bw, k / 2, Math.PI, Math.PI * r.u(2.6, 3.05), 70)], w, h, t: 0.46};   // up and round in one curl, like a Greek rho
    if (p.pee === 'retrace') { const g = r.u(-0.02, 0.14); return {q: [...line([x0, r.u(0, 0.1)], [r.g() * 0.04, 1], 26), ...line([g * 0.3, 1], [x0 + g * 0.4, y0 + 0.04], 26), ...bowl()], w, h, t: 0.56}; }
    if (p.pee === 'sweep') return {q: [...line([x0, r.u(0, 0.08)], [r.g() * 0.04, 1], 26), ...line([0.02, 0.98], [r.u(0.05, 0.25), y0 + 0.06], 26), ...bowl(-Math.PI / 2.6)], w, h, t: 0.54};
    return {q: [...line([r.g() * 0.06, 1], [x0, y0 + 0.05], 30), ...bowl()], w, h, t: 0.44};
  },
  slime(p, r) { const q = [...arc(0.5, 0.25, 0.45, 0.25, -20 * D, -270 * D, 40), ...arc(0.5, 0.75, 0.48, 0.25, -90 * D, 160 * D, 40)]; return {q, w: r.u(0.5, 0.8), h: r.u(0.9, 1.2), t: 0.4}; },
  octo(p, r, s) {                  // a heart, the way people really make one: two round humps from the notch down to a point, one a little bigger than the other
    const d = r.u(0.14, 0.34), l = 1 + r.g() * 0.07, m = r.u(0.26, 0.4), side = (k, sx) => { const q = []; for (let i = 0; i <= 26; i++) { const a = (200 + i / 26 * 175) * D; q.push([0.5 + sx * (0.25 * k - 0.25 * k * Math.cos(a - Math.PI)) , m - m * Math.max(-0.1, -Math.sin(a))]); } q[0] = [0.5, d]; return q.concat(line([0.5 + sx * 0.5 * k, m + 0.05], [0.5, 1], 30)); };
    const q = [...side(l, 1), ...side(1 / l, -1).reverse()], c = s * 0.03 * r.g(); return {q: q.map(([x, y]) => [(p.ccw ? 1 - x : x) + c * Math.sin(y * 5), y]), w: r.u(0.8, 1.15), h: r.u(0.8, 1.1), t: 0.55};
  },
  springtail(p, r, s) {            // a ribbon: up from one foot, round a loop, down across to the other
    const a = r.u(32, 62) * D, L = r.u(0.55, 1.2), R = L * r.u(0.8, 1.25), w0 = r.u(0.5, 1), w1 = r.u(0.5, 1), rx = r.u(0.6, 0.95), q = [[-w0 * L, L]]; for (let i = 0; i <= 50; i++) { const t = Math.PI / 2 - a - i / 50 * (2 * Math.PI - 2 * a), k = 1 + 0.08 * s * Math.sin(i * 0.12); q.push([rx * k * Math.cos(t), -1 + k * Math.sin(t)]); } q.push([w1 * R, R]);
    const X = q.map(o => o[0]), Y = q.map(o => o[1]), x0 = Math.min(...X), y0 = Math.min(...Y), W = Math.max(...X) - x0, H = Math.max(...Y) - y0; return {q: q.map(([x, y]) => [(p.ccw ? x - x0 : W - x + x0) / W, (y - y0) / H]), w: 1.05 * W / H, h: 1.05, t: 0.48};
  },   // (never backwards: that is a 2)
  crayon(p, r, s) {                // a curly scribble, along like joined-up writing: loops up over and back, two to four of them
    const n = 2 + Math.floor(r() * 2.6), up = r.u(0.7, 1.1), go = r.u(0.32, 0.6), q = []; for (let i = 0; i <= 44 * n; i++) { const t = i / 44, k = 1 + r.g() * 0.004 + 0.1 * s * Math.sin(t * 2.3); q.push([go * t * 2 - 0.5 * k * Math.sin(2 * Math.PI * t), 0.5 + 0.5 * k * Math.cos(2 * Math.PI * t)]); }
    const X = q.map(o => o[0]), a = Math.min(...X), W = Math.max(...X) - a; return {q: q.map(([x, y]) => [(x - a) / W, y]), w: W * 0.62, h: up * 0.62, t: 0.33 * n + 0.06};
  },
  duplicator(p, r, s) {            // a 2, as people write it: a hook over the top, a slant down, a flat foot; one in five of them writes a Z of a 2, one in five loops its corner
    if (p.id % 5 === 1) return {q: poly(bump(r, s, [[0, 0], [1, 0], [0, 1], [1, 1]], 0.05)), w: r.u(0.6, 1), h: r.u(0.8, 1.1), t: 0.4};
    const q = [...arc(0.48, 0.28, 0.45, 0.28, -175 * D + r.g() * 0.2, 25 * D + r.g() * 0.2, 36)], e = q[q.length - 1], f = [0.03 + r.g() * 0.04, 0.98 + r.g() * 0.03]; q.push(...line(e, f, 30));
    if (p.id % 5 === 3) q.push(...arc(f[0] + 0.04, 0.9, 0.09, 0.08, 120 * D, 400 * D, 18)); q.push(...line(q[q.length - 1], [r.u(0.9, 1.15), 1 + r.g() * 0.05], 24)); return {q, w: r.u(0.5, 0.85), h: r.u(0.9, 1.25), t: 0.42};
  },
  elytra(p, r, s) {                // a 3: two bowls, a point between them; one in five of them writes it with a flat top
    const y = r.u(0.44, 0.52), low = arc(0.45, (1 + y) / 2, 0.52, (1 - y) / 2, -80 * D + r.g() * 0.15, 158 * D + r.g() * 0.25, 34), m = [r.u(0.2, 0.42), y]; if (p.id % 5 === 2) return {q: [...poly(bump(r, s, [[0, 0], [0.95, 0], m], 0.04)), ...low], w: r.u(0.5, 0.85), h: r.u(0.9, 1.25), t: 0.44};
    const top = arc(0.45, y / 2, 0.47, y / 2, -160 * D + r.g() * 0.25, 80 * D + r.g() * 0.15, 32); return {q: [...top, ...line(top[top.length - 1], m, 6), ...line(m, low[0], 6), ...low], w: r.u(0.5, 0.85), h: r.u(0.9, 1.25), t: 0.44};
  },
  bunny(p, r) {                    // an h: a tall stem down, back up it, over an arch and down its leg; one in four of them ends the leg with a kick
    const m = r.u(0.48, 0.62), w = r.u(0.8, 1), q = [...line([0.04 + r.g() * 0.04, 0], [0, 1], 34), ...line([0, 1], [0.02, m + 0.12], 16), ...arc(w / 2, m + 0.12, w / 2, 0.14, -178 * D, -4 * D, 24)]; q.push(...line(q[q.length - 1], [w + r.g() * 0.04, 1 + r.g() * 0.04], 20));
    if (p.id % 4 === 2) q.push(...line(q[q.length - 1], [w + 0.14, 0.95], 5)); return {q, w: r.u(0.5, 0.8), h: r.u(0.95, 1.3), t: 0.46};
  },
  disco(p, r, s) {                 // a triangle in one line, from any corner, not always quite shut or a little past where it began, its corners sometimes rounded
    const C = bump(r, s, [[r.u(0.35, 0.65), 0], [1, 1], [0, 1]], 0.06), k = Math.floor(r() * 3); let c = [...C.slice(k), ...C.slice(0, k)]; if (p.left) c.reverse();
    const a = c[0], b = c[1], f = r.g() * 0.07 * (0.5 + s); c = [...c, [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f]];
    return {q: poly(c), w: r.u(0.75, 1.15), h: r.u(0.65, 1.05), t: 0.4};
  },
  rift(p, r, s) {                  // a star the way it is taught at school: up from the bottom left, down, up across, over, and back, never quite meeting where it began; some begin at the top
    const C = bump(r, s, [[0.18, 1], [0.5, 0], [0.82, 1], [0, 0.38], [1, 0.38]], 0.06), k = r() < 0.65 ? 0 : r() < 0.6 ? 1 : Math.floor(r() * 5); let c = [...C.slice(k), ...C.slice(0, k)]; if (p.left) c = c.map(([x, y]) => [1 - x, y]);
    const a = c[0], e = c[4], f = 1 + r.g() * 0.09 * (0.5 + s); c.push([e[0] + (a[0] - e[0]) * f + r.g() * 0.03 * s, e[1] + (a[1] - e[1]) * f + r.g() * 0.03 * s]);
    return {q: poly(c), w: r.u(0.9, 1.2), h: r.u(0.85, 1.1), t: 0.7};
  },
  zed(p, r, s) { return {q: poly(bump(r, s, [[0, 0], [1, 0], [0, 1], [1, 1]], 0.05)), w: r.u(0.6, 1), h: r.u(0.8, 1.1), t: 0.4}; },
  tick(p, r, s) {                  // a tick: a short way down, a long way up; one in five of them makes it in two strokes
    const k = r.u(0.24, 0.4), a = r.u(0.4, 0.68), c = bump(r, s, [[0, a], [k, 1], [1, r.u(-0.05, 0.1)]], 0.05), w = r.u(0.75, 1.15), h = r.u(0.7, 1);
    if (p.id % 5 === 4) return {two: [line(c[0], c[1], 16), line([c[1][0] + r.g() * 0.02, c[1][1]], c[2], 30)], w, h, t: 0.18};
    return {q: poly(c), w, h, t: 0.3};
  },
  small(p, r, s) {                 // a lowercase h: down the stem, back up it, over the hump and down its leg. One in six lifts the finger after the stem
    const m = r.u(0.42, 0.6), k = r.u(0.05, 0.16), foot = 1 + r.g() * 0.05, w = r.u(0.5, 0.85), h = r.u(0.9, 1.2), x = r.g() * 0.04 * s, c = 0.5 + r.g() * 0.04, stem = line([x, r.g() * 0.03], [0, 1], 40), top = m + k + 0.06;
    const hump = [...arc(c, top, c, top - m, -Math.PI, 0, 30).map(([X, Y]) => [X * 0.98 + 0.01, Y]), ...line([2 * c * 0.98, top], [2 * c + r.g() * 0.05 * s, foot], 26)];
    if (p.id % 6 === 5) return {two: [stem, [...line([0, Math.min(0.95, top + r.u(0, 0.2))], [0.01, top], 8), ...hump]], w, h, t: 0.24};
    return {q: [...stem, ...line([0, 1], [r.u(0, 0.06), top], 24), ...hump], w, h, t: 0.55};
  },
  aitch(p, r, s) {                 // a capital H, the traps' shape until 2026-12-30: its two sides and its bar, one after the other, or all in one line without lifting
    const b = 0.5 + r.g() * 0.06, c = bump(r, s, [[0, 0], [0, 1], [1, 0], [1, 1], [0, b], [1, b + r.g() * 0.04]], 0.035), w = r.u(0.6, 0.95), h = r.u(0.9, 1.2);
    if (p.id % 4 === 3) return {q: poly([c[0], c[1], c[4], c[5], c[2], c[3]]), w, h, t: 0.55};   // down, back up to the middle, across, up and down
    const L = line(c[0], c[1]), R = line(c[2], c[3]), B = line([c[4][0] - 0.04, c[4][1]], [c[5][0] + 0.04, c[5][1]]); return {two: p.id % 4 === 1 ? [L, B, R] : [L, R, B], w, h, t: 0.18};
  },
  tail(p, r) { return {q: line([0.5, 0], [0.5 + r.g() * 0.06, 1], 30), w: 0.8, h: r.u(0.6, 1.1), t: 0.2}; },   // a lone upright line: half of something at most
  squiggle(p, r) { let x = 0.5, y = 0.5, a = r.u(0, 6.28), v = 0; const q = []; for (let i = 0; i < 90; i++) { v += r.g() * 0.06; v *= 0.97; a += v; x += Math.cos(a) * 0.03; y += Math.sin(a) * 0.03; q.push([x, y]); } return {q, w: 1, h: 1, t: 0.5}; }
};
export function draw(p, kind) {
  const r = p.r, s = p.slop, o = SHAPE[kind](p, r, s), S = Math.min(190, Math.max(42, p.size * Math.exp(r.g() * 0.18))), tilt = (o.tilt || 0) + p.lean + r.g() * 4 * D * (0.5 + s), hur = p.quick * Math.exp(r.g() * 0.12), g = Math.sqrt(S / 105);
  const one = (q, dur) => chase(p, q, o.w * S, o.h * S, tilt, dur * g / hur, o);
  return {kind, strokes: o.two ? o.two.map(q => one(q, o.t * Math.max(0.6, Math.sqrt(len(q))))) : [one(o.q, o.t)], gap: o.two ? Math.max(0.08, p.pause * Math.exp(r.g() * 0.35)) : 0, who: p.id, how: kind === 'puffs' ? p.pee : kind === 'crawler' ? p.ex : ''};
}
