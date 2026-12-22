// Made-up hands: every gesture as people really draw it (sizes, slants, wobbles, where they start, which way round, ends that don't meet),
// sampled as a finger on a phone is. The same strokes every time (rng). Used by gravity-well.test.mjs (8s), croaker.test.mjs (Cs and Us) and hazard-puffs.test.mjs (Ps).
// many(k, n): n strokes of shape k. The arena is 400 wide; each stroke is drawn round (200, 600)
export function rng(seed) { let s = seed >>> 0; const r = () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; r.u = (a, b) => a + (b - a) * r(); r.g = () => Math.sqrt(-2 * Math.log(r() + 1e-12)) * Math.cos(6.2832 * r()); r.pick = a => a[Math.floor(r() * a.length)]; return r; }
function smooth(ctrl, n = 400) {   // Catmull-Rom through control points
  const P = [ctrl[0], ...ctrl, ctrl[ctrl.length - 1]], out = [], m = ctrl.length - 1;
  for (let i = 0; i <= n; i++) { const u = i / n * m, k = Math.min(m - 1, Math.floor(u)), t = u - k, [a, b, c, d] = [P[k], P[k + 1], P[k + 2], P[k + 3]]; const f = j => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t ** 3); out.push([f(0), f(1)]); }
  return out;
}
function hand(r, pts, w, h, tilt, wob = 1) {   // unit shape (0..1 both ways) to a drawn one: sized, tilted, wobbled, sampled
  const ca = Math.cos(tilt), sa = Math.sin(tilt), f1 = r.u(1, 3), f2 = r.u(1, 3), p1 = r.u(0, 6.28), p2 = r.u(0, 6.28), A = wob * 0.018 * Math.max(w, h) * r.u(0, 1.6), rev = r() < 0.15;
  let q = pts.map(([x, y], i) => { const t = i / pts.length, X = (x - 0.5) * w + A * Math.sin(6.28 * f1 * t + p1), Y = (y - 0.5) * h + A * Math.sin(6.28 * f2 * t + p2); return [200 + X * ca - Y * sa, 600 + X * sa + Y * ca]; });
  const step = r.u(3, 13), out = [q[0]]; let acc = 0;
  for (let i = 1; i < q.length; i++) { acc += Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]); if (acc >= step) { out.push(q[i]); acc = 0; } }
  out.push(q[q.length - 1]);
  if (r() < 0.25) out.push([out[out.length - 1][0] + r.g() * 2, out[out.length - 1][1] + r.g() * 2]);
  return out.map(([x, y]) => ({x: x + r.g() * 0.5, y: y + r.g() * 0.5}));
}
const part = (p, a, b) => p.slice(Math.floor(p.length * a), Math.max(Math.floor(p.length * a) + 2, Math.ceil(p.length * b)));
export const SHAPES = {
  eight(r, mess = 1) {
    const style = r.pick(['S', 'S', 'S', 'mid', 'side', 'sharp', 'inf']), up = r.u(0.7, 1.05), lo = r.u(0.85, 1.15), m = r.u(0.4, 0.56), over = mess * r.u(-0.16, 0.06);
    let c;
    if (style === 'mid') c = [[.5, m], [.5 + .4 * up, m * .5], [.5, 0], [.5 - .4 * up, m * .5], [.5, m], [.5 + .48 * lo, (1 + m) / 2], [.5, 1], [.5 - .48 * lo, (1 + m) / 2], [.5, m]];
    else if (style === 'side') c = [[.5 + .4 * up, m * .5], [.5, 0], [.5 - .4 * up, m * .5], [.5, m], [.5 + .48 * lo, (1 + m) / 2], [.5, 1], [.5 - .48 * lo, (1 + m) / 2], [.5, m], [.5 + .4 * up, m * .5]];
    else if (style === 'sharp') c = [[.5 + .42 * up, .06], [.5, 0], [.5 - .4 * up, m * .45], [.5, m], [.5 + .48 * lo, (1 + m) / 2], [.5, 1], [.5 - .46 * lo, .84], [.5, m + .02], [.5 + .42 * up, .08]];
    else c = [[.5 + .3 * up, .04], [.5, 0], [.5 - .4 * up, m * .5], [.5, m], [.5 + .48 * lo, (1 + m) / 2], [.5, 1], [.5 - .48 * lo, (1 + m) / 2], [.5, m], [.5 + .4 * up, m * .5], [.5 + .25 * up, .03]];
    let p = smooth(c); if (over < 0) p = part(p, 0, 1 + over); if (r() < 0.3) p = part(p, r.u(0, 0.06) * mess, 1);
    if (r() < 0.5) p = p.map(([x, y]) => [1 - x, y]); if (r() < 0.25) p = p.map(([x, y]) => [x, 1 - y]);
    if (r() < 0.12) p = p.slice().reverse();
    const h = r.u(70, 330), w = h * r.u(0.32, 0.8), t = style === 'inf' ? Math.PI / 2 + r.g() * 0.15 : r.g() * 0.2;
    return hand(r, p, w, h, t, 1 + 0.6 * mess);
  },
  cee(r) {   // a C: from the top, round to the left, to the bottom; its jaws at odd places
    const a0 = r.u(-125, -25), a1 = r.u(5, 85), n = 120, flat = r.u(0.85, 1.15), p = [];
    for (let i = 0; i <= n; i++) { const a = (a0 - (a0 + 360 - a1) * i / n) * Math.PI / 180; p.push([.5 + .5 * flat * Math.cos(a), .5 + .5 * Math.sin(a)]); }
    let q = p; if (r() < 0.3) q = q.map(([x, y]) => [1 - x, y]); if (r() < 0.2) q = q.slice().reverse();
    const h = r.u(60, 240); return hand(r, q, h * r.u(0.6, 1.05), h, r.g() * 0.12);
  },
  you(r) {   // a U: down, round, up; arms straight, flared or curled in, one shorter
    const l = r.u(0, .28), rr = r.u(0, .28), fl = r.u(-.1, .12), d = r.u(.25, .5), c = [[0 - fl, l], [.0, .5], [.12, 1 - d * .35], [.5, 1], [.88, 1 - d * .35], [1, .5], [1 + fl, rr]];
    let q = smooth(c); if (r() < 0.35) q = q.slice().reverse();
    const h = r.u(50, 220); return hand(r, q, h * r.u(0.55, 1.5), h, r.g() * 0.12);
  },
  oh(r) { const a0 = r.u(0, 360), full = r.u(335, 400), s = r() < .5 ? 1 : -1, p = []; for (let i = 0; i <= 140; i++) { const a = (a0 + s * full * i / 140) * Math.PI / 180, k = 1 + (i / 140 - .5) * r.u(-.08, .08); p.push([.5 + .5 * k * Math.cos(a), .5 + .5 * k * Math.sin(a)]); } const h = r.u(50, 230); return hand(r, p, h * r.u(.7, 1.25), h, 0); },
  spiral(r) {   // from the middle out (or in): one and a half to three turns, round or squashed, its middle off centre, its turns unevenly spaced
    const T = r.u(1.5, 3), a0 = r.u(0, 6.28), s = r() < .5 ? 1 : -1, in0 = r.u(0, .16), pw = r.u(.75, 1.3), ox = r.g() * .03, oy = r.g() * .03, p = [];
    for (let i = 0; i <= 260; i++) { const k = i / 260, a = a0 + s * k * T * 6.2832, q = in0 + (.5 - in0) * k ** pw; p.push([.5 + ox * (1 - k) + q * Math.cos(a), .5 + oy * (1 - k) + q * Math.sin(a)]); }
    const h = r.u(55, 240); return hand(r, r() < .3 ? p.slice().reverse() : p, h * r.u(.78, 1.25), h, r.g() * .2);
  },
  twice(r) { const a0 = r.u(0, 6.28), s = r() < .5 ? 1 : -1, full = r.u(1.5, 2.2), e = r.u(-.1, .1), p = []; for (let i = 0; i <= 220; i++) { const k = i / 220, a = a0 + s * k * full * 6.2832, q = .5 * (1 + e * (k - .5) + .04 * Math.sin(a * 1.4)); p.push([.5 + q * Math.cos(a), .5 + q * Math.sin(a)]); } const h = r.u(50, 230); return hand(r, p, h * r.u(.85, 1.15), h, r.g() * .2); },   // a circle gone round twice: a bomb, drawn with feeling
  hat(r) { const k = r.u(.3, .7); const line = (a, b, n) => Array.from({length: n}, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]); let p = r() < .5 ? [...line([0, 1], [k, 0], 60), ...line([k, 0], [1, r.u(.75, 1.2)], 60), [1, 1]] : smooth([[0, 1], [k * .6, .35], [k, 0], [k + (1 - k) * .4, .35], [1, r.u(.8, 1.15)]]); if (r() < .4) p = p.slice().reverse(); const w = r.u(50, 220); return hand(r, p, w, w * r.u(.5, 1.5), r.g() * .15); },
  em(r) { let p = smooth([[0, 1], [.14, .3], [.25, r.u(0, .12)], [.38, .35], [.5, r.u(.5, .95)], [.62, .35], [.75, r.u(0, .12)], [.87, .3], [1, 1]]); if (r() < .4) p = p.slice().reverse(); const w = r.u(80, 240); return hand(r, p, w, w * r.u(.5, 1), r.g() * .1); },
  dub(r) { return SHAPES.em(r).map(q => ({x: q.x, y: 1200 - q.y})); },
  bolt(r) { const j = r.u(.45, .58), c = [[r.u(.55, .8), 0], [r.u(.08, .25), j], [r.u(.72, .95), j - r.u(-.03, .1)], [r.u(.15, .4), 1]], line = (a, b, n) => Array.from({length: n}, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]); let p = [...line(c[0], c[1], 60), ...line(c[1], c[2], 40), ...line(c[2], c[3], 60), c[3]]; if (r() < .4) p = p.map(([x, y]) => [1 - x, y]); if (r() < .25) p = p.slice().reverse(); const h = r.u(80, 240); return hand(r, p, h * r.u(.4, .75), h, r.g() * .06, .5); },
  ell(r) { const line = (a, b, n) => Array.from({length: n}, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]); let p = [...line([0, 0], [0, 1], 60), ...line([0, 1], [1, 1], 60), [1, 1]]; if (r() < .3) p = p.map(([x, y]) => [1 - x, y]); if (r() < .3) p = p.slice().reverse(); const h = r.u(70, 220); return hand(r, p, h * r.u(.45, 1.1), h, r.g() * .08, .5); },
  swipe(r) { const b = r.u(-.1, .1); let p = smooth([[0, .5], [.5, .5 + b], [1, .5]]); if (r() < .5) p = p.slice().reverse(); const w = r.u(60, 260); return hand(r, p, w, w, r.g() * .12, .6); },
  trees(r) {   // a row of treetops: three to five points in one zigzag, sharp or rounded, uneven, starting and ending low (or high); now and then only two and a half
    const tops = r.pick([3, 3, 3, 3, 4, 4, 5]), low = r() < .8, n = 2 * tops, c = [], round = r() < .35; let x = 0;
    for (let i = 0; i <= n; i++) { const up = (i % 2 === 1) === low; c.push([x, up ? r.u(0, .22) : r.u(.78, 1)]); x += r.u(.75, 1.25); }
    for (const q of c) q[0] /= c[n][0]; if (r() < .3) c[r() < .5 ? 0 : n][1] = r.u(.45, 1);
    const line = (a, b, m) => Array.from({length: m}, (_, i) => [a[0] + (b[0] - a[0]) * i / m, a[1] + (b[1] - a[1]) * i / m]);
    let p = round ? smooth(c) : c.slice(1).flatMap((b, i) => line(c[i], b, 40)).concat([c[n]]); if (r() < .4) p = p.slice().reverse();
    const w = r.u(90, 330); return hand(r, p, w, w * r.u(.2, .55), r.g() * .12);
  },
  ess(r) { let p = smooth([[.95, .12], [.5, 0], [.06, .24], [.5, .5], [.95, .76], [.5, 1], [.05, .88]]); const h = r.u(70, 240); return hand(r, p, h * r.u(.5, .8), h, r.g() * .12); },
  heart(r) {   // a heart: one stroke from the notch, over one hump, down to the point and back up over the other
    const p = Array.from({length: 121}, (_, i) => { const a = i / 120 * 2 * Math.PI; return [.5 + .5 * Math.sin(a) ** 3, .5 - (13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a) + 2.5) / 29]; }), h = r.u(80, 190); return hand(r, r() < .5 ? p : p.reverse(), h * r.u(.85, 1.2), h, r.g() * .1);
  },
  ribbon(r) {  // a ribbon loop: one stroke, its two ends crossing under a round loop
    const a = r.u(.55, 1.05), L = r.u(.6, 1.2), k = r.u(.5, 1), rx = r.u(.6, .95), q = [[-k * L, L], ...Array.from({length: 81}, (_, i) => { const t = Math.PI / 2 - a - i / 80 * (2 * Math.PI - 2 * a); return [rx * Math.cos(t), -1 + Math.sin(t)]; }), [k * L, L]];
    const X = q.map(o => o[0]), Y = q.map(o => o[1]), x0 = Math.min(...X), y0 = Math.min(...Y), W = Math.max(...X) - x0, H = Math.max(...Y) - y0; let p = q.map(([x, y]) => [(x - x0) / W, (y - y0) / H]); if (r() < .5) p = p.map(([x, y]) => [1 - x, y]);
    const h = r.u(80, 170); return hand(r, p, h * W / H, h, r.g() * .12);
  },
  star(r) {   // a five-pointed star in one line through itself, from any point, either way round, not quite shut or a little past
    const n = Math.floor(r() * 5), way = r() < .5 ? 2 : 3, line = (a, b, n) => Array.from({length: n}, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]), V = Array.from({length: 5}, (_, i) => { const a = -Math.PI / 2 + i * 1.2566 + r.g() * .06; return [.5 + .52 * Math.cos(a), .52 + .52 * Math.sin(a)]; }), c = [0, 1, 2, 3, 4].map(i => V[(n + way * i) % 5]);
    const o = r.u(-.1, .06), t = o < 0 ? c[4] : c[1], e = [c[0][0] + (t[0] - c[0][0]) * Math.abs(o), c[0][1] + (t[1] - c[0][1]) * Math.abs(o)], p = [...line(c[0], c[1], 40), ...line(c[1], c[2], 40), ...line(c[2], c[3], 40), ...line(c[3], c[4], 40), ...line(c[4], c[0], o < 0 ? 36 : 40), e]; const w = r.u(80, 210); return hand(r, p, w, w * r.u(.85, 1.1), r.g() * .1);
  },
  tri(r) {   // a triangle, point up (now and then down), from any corner, either way round, not quite shut or a little past
    const k = r.u(.3, .7), n = r.pick([0, 1, 2]), line = (a, b, n) => Array.from({length: n}, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]);
    let c = [[k, 0], [1, r.u(.85, 1.1)], [0, 1]]; c = [...c.slice(n), ...c.slice(0, n)]; if (r() < .5) c.reverse(); const o = r.u(-.07, .1), e = [c[0][0] + (c[1][0] - c[0][0]) * o, c[0][1] + (c[1][1] - c[0][1]) * o];
    let p = [...line(c[0], c[1], 60), ...line(c[1], c[2], 60), ...line(c[2], e, 60), e]; if (r() < .15) p = p.map(([x, y]) => [x, 1 - y]); const w = r.u(70, 220); return hand(r, p, w, w * r.u(.75, 1.05), r.g() * .08);
  },
  curls(r) {   // a curly scribble: loops in a row, two to four of them, wide apart or close, up over the top or under
    const n = r.pick([2, 3, 3, 4]), go = r.u(.6, 1.3), up = r.u(1, 1.9), q = Array.from({length: 60 * n + 1}, (_, i) => { const t = i / 60, a = t * 2 * Math.PI; return [go * t - .5 * Math.sin(a), up * .5 * Math.cos(a)]; });
    const X = q.map(o => o[0]), x0 = Math.min(...X), W = Math.max(...X) - x0; let p = q.map(([x, y]) => [(x - x0) / W, y / up + .5]); if (r() < .3) p = p.map(([x, y]) => [1 - x, y]); if (r() < .3) p = p.map(([x, y]) => [x, 1 - y]);
    const w = r.u(110, 260); return hand(r, p, w, w * up / W, r.g() * .12);
  },
  pee(r) {   // a P as hands draw it: up the stem and round; down the stem, back up it and round; or the bowl first, then down. The bowl big or small, round or squashed, shut or not quite, sometimes past the stem
    const k = r.u(.42, .68), w = r.u(.75, 1.05), e = r.u(-.1, .22), lean = r.u(-.06, .06), top = r.u(-.02, .05), style = r.pick(['up', 'up', 'down', 'down', 'bowl']);
    const bowl = [[0, top + .02], [.45 * w, r.u(-.03, .03)], [w, k * .5], [.5 * w, k], [e * w, k + r.u(-.05, .05)]], stem = (a, b, n) => Array.from({length: n}, (_, i) => [lean * (1 - i / n) * (a > b ? 1 : 0) + lean * (i / n) * (a > b ? 0 : 1) + r.g() * .002, a + (b - a) * i / n]);
    let p = style === 'up' ? [...stem(1, top + .05, 90), ...smooth(bowl, 160)] : style === 'down' ? [...stem(r.u(0, .06), 1, 80), ...stem(1, top + .05, 80), ...smooth(bowl, 160)] : [...smooth(bowl.slice().reverse(), 160), ...stem(top + .05, 1, 90), [lean, 1]];
    const h = r.u(60, 260); return hand(r, p, h * r.u(.45, .85), h, r.g() * .1, .8);
  },
  ex(r) {   // an X without lifting the finger: one stroke of it, round the side (or over the top, or under), and back across the first. Its corners sharp or rounded, the way round short or wide
    const up = r() < .22, m = r.u(.02, .2), far = r.u(-.06, .16), line = (a, b, n) => Array.from({length: n}, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]);
    const c = [[r.u(-.05, .08), r.u(-.06, .1)], [1 - m, 1 - r.u(0, .08)], [1 + far, r.u(.35, .65)], [1 - r.u(0, .12), r.u(-.04, .1)], [r.u(-.06, .1), r.u(.9, 1.06)]];
    let p = r() < .45 ? [...line(c[0], c[1], 70), ...line(c[1], c[3], 45), ...line(c[3], c[4], 70), c[4]] : smooth([c[0], [.36, .37], c[1], c[2], c[3], [.4, .56], c[4]]);
    if (up) p = p.map(([x, y]) => [y, x]); if (r() < .5) p = p.map(([x, y]) => [1 - x, y]); if (r() < .4) p = p.map(([x, y]) => [x, 1 - y]); if (r() < .3) p = p.slice().reverse();
    const h = r.u(50, 230); return hand(r, p, h * r.u(.6, 1.15), h, r.g() * .12);
  },
  two(r) {   // a 2: a round top, a slant down to the left, a flat foot
    const p = Array.from({length: 50}, (_, i) => { const a = (-180 + 215 * i / 49) * Math.PI / 180; return [.5 + .46 * Math.cos(a), .28 + .28 * Math.sin(a)]; }), e = p[49]; for (let i = 1; i <= 50; i++) p.push([e[0] * (1 - i / 50) + .02, e[1] + (1 - e[1]) * i / 50]); for (let i = 1; i <= 40; i++) p.push([.02 + i / 40, 1]);
    const h = r.u(80, 220); return hand(r, p, h * r.u(.5, .85), h, r.g() * .1);
  },
  three(r) {   // a 3: two bowls, one over the other, a point between them
    const P = [], y = r.u(0.43, 0.54), bow = (cy, ry, a, b) => { for (let i = 0; i <= 60; i++) { const t = (a + (b - a) * i / 60) * Math.PI / 180; P.push([0.45 + 0.5 * Math.cos(t), cy + ry * Math.sin(t)]); } }; bow(y / 2, y / 2, r.u(-185, -140), r.u(70, 95)); P.push([r.u(0.15, 0.4), y]); bow((1 + y) / 2, (1 - y) / 2, r.u(-95, -70), r.u(140, 180)); const h = r.u(70, 220); return hand(r, P, h * r.u(.5, .9), h, r.g() * .1);
  },
  aitch(r) {   // an h: down the stem, back up it, over and down its leg
    const m = r.u(0.45, 0.6), P = []; for (let i = 0; i <= 60; i++) P.push([0.02, i / 60]); for (let i = 0; i <= 30; i++) P.push([0.03, 1 - (1 - m - 0.1) * i / 30]); for (let i = 0; i <= 40; i++) { const t = Math.PI * (1 - i / 40); P.push([0.5 + 0.47 * Math.cos(t), m + 0.1 - (0.1 + 0.06 * r()) * Math.sin(t)]); } for (let i = 1; i <= 30; i++) P.push([0.97, m + 0.1 + (0.9 - m) * i / 30]);
    const h = r.u(80, 220); return hand(r, P, h * r.u(.45, .8), h, r.g() * .08);
  },
  zed(r) { const line = (a, b, n) => Array.from({length: n}, (_, i) => [a[0] + (b[0] - a[0]) * i / n, a[1] + (b[1] - a[1]) * i / n]); let p = [...line([0, 0], [1, 0], 50), ...line([1, 0], [0, 1], 70), ...line([0, 1], [1, 1], 50), [1, 1]]; const h = r.u(70, 220); return hand(r, p, h * r.u(.6, 1), h, r.g() * .1); }
};
// ...and the two that people draw in two strokes: [first, second]
export const PAIRS = {
  ex2(r) {   // an X: two slanted strokes across each other, not quite in the middle, a little bowed, with the hook a hurried finger leaves at an end
    const h = r.u(45, 230), w = h * r.u(.55, 1.25), one = s => { const b = r.u(-.1, .1), q = smooth([[0, s > 0 ? 0 : 1], [.5 + b * .6, .5 - s * b], [1, s > 0 ? 1 : 0]]); if (r() < .22) { const e = q[q.length - 1]; q.push([e[0] + r.u(-.09, .03), e[1] - s * r.u(.02, .09)]); } return r() < .5 ? q : q.slice().reverse(); };
    const s = r() < .5 ? 1 : -1, t = r.g() * .1, a = hand(r, one(s), w * r.u(.85, 1.15), h * r.u(.85, 1.15), t), b = hand(r, one(-s), w * r.u(.85, 1.15), h * r.u(.85, 1.15), t), dx = r.g() * .07 * w, dy = r.g() * .07 * h; return [a, b.map(q => ({x: q.x + dx, y: q.y + dy}))];
  },
  pee2(r) {   // a P: its stem, then its bowl, from the stem's top round to its middle
    const k = r.u(.42, .66), w = r.u(.7, 1.05), e = r.u(-.14, .2), lean = r.g() * .06, h = r.u(60, 260), W = h * r.u(.4, .75), t = r.g() * .1, ca = Math.cos(t), sa = Math.sin(t);
    const put = q => q.map(([x, y]) => { const X = (x - .4) * W, Y = (y - .5) * h; return {x: 200 + X * ca - Y * sa + r.g() * .6, y: 600 + X * sa + Y * ca + r.g() * .6}; }), thin = q => q.filter((_, i) => i % 7 === 0 || i === q.length - 1);
    const stem = Array.from({length: 120}, (_, i) => [lean * (1 - i / 119) + .012 * Math.sin(i / 20), i / 119]); if (r() < .12) stem.reverse();
    const x0 = r.u(-.12, .1), y0 = r.u(-.07, .1); return [put(thin(stem)), put(thin(smooth([[x0, y0], [.5 * w, r.u(-.05, .05)], [w, k * .5], [.5 * w, k], [e * w, k + r.u(-.05, .06)]], 160)))];
  }
};
export const pairs = (k, n, seed = 78) => { const r = rng(seed); return Array.from({ length: n }, () => PAIRS[k](r)); };
export const WANT = {spiral: 'fungus', twice: 'ball', trees: 'tree', pee: 'puffs', eight: 'well', cee: 'frog', you: 'hand', oh: 'ball', hat: 'spear', em: 'mirror', dub: 'bear', bolt: 'battery', ell: 'laser', swipe: 'wall', ex: 'crawler', ess: 'slime', curls: 'crayon', ribbon: 'springtail', two: 'duplicator', heart: 'octo', tri: 'disco', star: 'rift', zed: 'duplicator', three: 'elytra', aitch: 'bunny'};
export const many = (k, n, seed = 77) => { const r = rng(seed); return Array.from({ length: n }, () => SHAPES[k](r)); };
