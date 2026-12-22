// Reads what a hand drew: which construct a scribble is most like. It draws nothing and knows nothing of the match.
//
//   LFStrokes.odds(strokes)            how likely each construct is: {spear: 0.02, ball: 0.9, ..., junk: 0.01, line: 0}. strokes: one or two finger strokes, each
//                                      [{x, y}...], the enemy up (-y). junk: nothing anyone means; line: a lone slanted or upright line, half of something
//   LFStrokes.two(a, b, how)           two strokes one after the other, if they plainly belong together (an X, a P's stem and its bowl, an L or a ^ in two): {card, p, odds}, or null
//   LFStrokes.read(strokes, how)       {card, p, odds}: the construct it is taken for (null: none, and nothing is used up), and how sure that is
//       how.can(card)                  which constructs this player can draw at all. One they can't is only answered when the drawing is plainly that one
//       how.soon(card)                 which are cooling down: between two it could be, the one that is ready is the likelier
//
// How: every construct is weighed against every other at once. (Until 2026-12-20 each had a rule of its own and the first that fitted won, so a P that just missed
// the P's rule fell through to the O's and came out as a bomb.) A drawing is turned into numbers that don't care how big it is, where it starts, which way round it
// goes or in how many strokes: where its ink lies and which way it runs there, how far it winds round, how often it turns back up or down and across, where its ends
// are, its longest straight run. A small network, taught on millions of made-up scribbles (tools/strokes/train.mjs; hands.mjs draws them), says which construct draws
// numbers like those. Its weights are js/core/strokes-net.js: a new construct, or a changed shape, means a shape in hands.mjs and training again (README, "Drawing").
(root => {
  const N = 96, GR = 6, OR = 4, TAU = Math.PI * 2;
  const KINDS = ['spear', 'wall', 'ball', 'crawler', 'bear', 'laser', 'mirror', 'battery', 'frog', 'tree', 'hand', 'fungus', 'well', 'puffs', 'slime', 'crayon', 'springtail', 'duplicator', 'elytra', 'bunny', 'octo', 'disco', 'rift', 'junk', 'line'];
  const hyp = Math.hypot, wrap = d => { while (d > Math.PI) d -= TAU; while (d < -Math.PI) d += TAU; return d; };

  function even(p, n) {              // n points evenly spaced along a stroke
    const L = [0]; for (let i = 1; i < p.length; i++) L.push(L[i - 1] + hyp(p[i].x - p[i - 1].x, p[i].y - p[i - 1].y));
    const T = L[L.length - 1], X = new Float64Array(n), Y = new Float64Array(n);
    for (let i = 0, k = 1; i < n; i++) { const d = T * i / (n - 1); while (k < p.length - 1 && L[k] < d) k++; const a = p[k - 1] || p[0], b = p[k] || a, t = L[k] > L[k - 1] ? Math.min(1, Math.max(0, (d - L[k - 1]) / (L[k] - L[k - 1]))) : 0; X[i] = a.x + (b.x - a.x) * t; Y[i] = a.y + (b.y - a.y) * t; }
    return {X, Y, n, L: T};
  }
  function swings(v, n, th) {        // where v turns back by more than th: its highs and lows in order, both ends included
    const ex = [v[0]]; let dir = 0, hi = v[0], lo = v[0];
    for (let i = 1; i < n; i++) {
      const h = v[i]; if (h > hi) hi = h; if (h < lo) lo = h;
      if (dir >= 0 && hi - h > th) { if (dir > 0 || hi - ex[0] > th) ex.push(hi); dir = -1; lo = h; } else if (dir <= 0 && h - lo > th) { if (dir < 0 || ex[0] - lo > th) ex.push(lo); dir = 1; hi = h; }
    }
    ex.push(v[n - 1]); return ex;
  }
  function straight(X, Y, n, tol) {  // its longest run that bows no more than tol of its own length: {i, j, l}
    let best = {i: 0, j: 1, l: 0};
    for (let i = 0; i < n - 4; i += 2) {
      let lo = i + 4, ok = 0;
      for (let j = lo; j < n; j += 2) {
        const dx = X[j] - X[i], dy = Y[j] - Y[i], l = hyp(dx, dy) || 1e-9; let m = 0;
        for (let k = i + 1; k < j; k += 2) { const d = Math.abs((X[k] - X[i]) * dy - (Y[k] - Y[i]) * dx) / l; if (d > m) m = d; }
        if (m <= tol * l) { if (l > best.l) best = {i, j, l}; ok = 0; } else if (++ok > 5) break;
      }
    }
    return best;
  }

  const FEATS = OR * GR * GR + 58;
  function features(strokes) {
    const f = new Float32Array(FEATS), S = strokes.filter(s => s && s.length > 1); if (!S.length) return f;
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity; for (const s of S) for (const q of s) { if (q.x < x0) x0 = q.x; if (q.x > x1) x1 = q.x; if (q.y < y0) y0 = q.y; if (q.y > y1) y1 = q.y; }
    const w = x1 - x0, h = y1 - y0, M = Math.max(w, h, 1e-6), cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
    const R = S.map(s => { const e = even(s, N); for (let i = 0; i < N; i++) { e.X[i] = (e.X[i] - cx) / M; e.Y[i] = (e.Y[i] - cy) / M; } e.L /= M; return e; });   // -0.5 to 0.5 along its longer side
    // where the ink lies and which way it runs there: a 6 by 6 grid for each of 4 directions (either way along one is the same). Stretched a third of the way to a square, so a narrow 8 and a wide one look more alike
    const sx = Math.min(2, Math.pow(M / Math.max(w, 0.12 * M), 0.35)), sy = Math.min(2, Math.pow(M / Math.max(h, 0.12 * M), 0.35)), all = R.reduce((a, e) => a + e.L, 0) || 1;
    for (const e of R) for (let i = 1; i < N; i++) {
      const dx = (e.X[i] - e.X[i - 1]) * sx, dy = (e.Y[i] - e.Y[i - 1]) * sy, l = hyp(dx, dy); if (l < 1e-9) continue;
      let a = Math.atan2(dy, dx) / Math.PI * OR; a = ((a % OR) + OR) % OR; const o0 = Math.floor(a) % OR, oT = a - Math.floor(a), o1 = (o0 + 1) % OR;
      const gx = Math.min(GR - 1.001, Math.max(0, ((e.X[i] + e.X[i - 1]) / 2 * sx + 0.5) * GR - 0.5)), gy = Math.min(GR - 1.001, Math.max(0, ((e.Y[i] + e.Y[i - 1]) / 2 * sy + 0.5) * GR - 0.5)), ix = Math.floor(gx), iy = Math.floor(gy), tx = gx - ix, ty = gy - iy;
      for (const [o, ow] of [[o0, 1 - oT], [o1, oT]]) { const b = o * GR * GR + iy * GR + ix, v = l * ow * 4; f[b] += v * (1 - tx) * (1 - ty); f[b + 1] += v * tx * (1 - ty); f[b + GR] += v * (1 - tx) * ty; f[b + GR + 1] += v * tx * ty; }
    }
    for (let i = 0; i < OR * GR * GR; i++) f[i] = Math.sqrt(f[i]);
    let k = OR * GR * GR; const put = v => { f[k++] = v < -3 ? -3 : v > 3 ? 3 : v; };
    put(S.length - 1); put(w / M); put(h / M); put(all / 3);
    // how it winds: in all, how much it bends either way, and the furthest it goes round each way in one sweep
    let turn = 0, bend = 0, pos = 0, neg = 0;
    for (const e of R) {
      const A = []; let pa = null; for (let i = 3; i < N; i += 3) { const dx = e.X[i] - e.X[i - 3], dy = e.Y[i] - e.Y[i - 3]; if (hyp(dx, dy) < 1e-4) continue; const a = Math.atan2(dy, dx); if (pa != null) A.push(wrap(a - pa)); pa = a; }
      let t = 0, run = 0, back = 0, p = 0, q = 0; const n = A.length;
      for (let i = 0; i < n; i++) { const d = A[i] * (i === 0 || i === n - 1 ? 0.5 : 1); t += d; bend += Math.abs(d); if (!run || d * run > 0) { run += d; back = 0; } else { back += d; if (Math.abs(back) > 0.45) { run = back; back = 0; } } if (run > p) p = run; if (-run > q) q = -run; }
      turn += Math.abs(t); pos = Math.max(pos, p, q); neg = Math.max(neg, Math.min(p, q));
    }
    put(turn / TAU); put(bend / TAU); put(pos / TAU); put(neg / TAU); put(Math.max(0, turn / TAU - 1.1)); put(Math.max(0, 0.9 - turn / TAU));
    // its ends: how far apart, where, and how far out from its middle
    const a = {x: R[0].X[0], y: R[0].Y[0]}, e9 = R[R.length - 1], b = {x: e9.X[N - 1], y: e9.Y[N - 1]}, gap = hyp(a.x - b.x, a.y - b.y), out = q => hyp(q.x / Math.max(0.1, w / M / 2), q.y / Math.max(0.1, h / M / 2)), oa = out(a), ob = out(b);
    put(gap); put(Math.abs(a.x - b.x)); put(Math.abs(a.y - b.y)); put(Math.min(a.x, b.x)); put(Math.max(a.x, b.x)); put(Math.min(a.y, b.y)); put(Math.max(a.y, b.y)); put((a.x - b.x) * (a.y - b.y)); put(Math.min(oa, ob)); put(Math.max(oa, ob));
    const low = a.y > b.y ? a : b, top = low === a ? b : a; put(low.x); put(top.x);
    // how it turns back: up and down, and across
    for (const ax of ['Y', 'X']) {
      let c1 = 0, c2 = 0; const sw = [], span = ax === 'Y' ? h / M : w / M;
      for (const e of R) { c1 += swings(e[ax], N, 0.1 * Math.max(span, 0.25)).length - 2; const s = swings(e[ax], N, 0.25 * Math.max(span, 0.25)); c2 += s.length - 2; const s1 = swings(e[ax], N, 0.06); for (let i = 1; i < s1.length; i++) sw.push(Math.abs(s1[i] - s1[i - 1])); }
      put(c1 / 4); put(c2 / 4); sw.sort((p, q) => q - p); for (let i = 0; i < 6; i++) put((sw[i] || 0) / Math.max(span, 0.1));
    }
    // the longest straight run in it (a P's stem, an L's leg), and the next longest that shares no ink with it
    const e0 = R.reduce((m, e) => e.L > m.L ? e : m, R[0]), runs = [];
    for (const e of R) { const s = straight(e.X, e.Y, N, 0.06); runs.push({l: s.l, dx: e.X[s.j] - e.X[s.i], dy: e.Y[s.j] - e.Y[s.i], x: (e.X[s.i] + e.X[s.j]) / 2, y: (e.Y[s.i] + e.Y[s.j]) / 2}); for (const [i, j] of [[0, s.i], [s.j, N - 1]]) if (j - i > 8) { const X = e.X.subarray(i, j + 1), Y = e.Y.subarray(i, j + 1), q = straight(X, Y, j - i + 1, 0.06); runs.push({l: q.l, dx: X[q.j] - X[q.i], dy: Y[q.j] - Y[q.i], x: (X[q.i] + X[q.j]) / 2, y: (Y[q.i] + Y[q.j]) / 2}); } }
    runs.sort((p, q) => q.l - p.l); for (let i = 0; i < 2; i++) { const s = runs[i] || {l: 0, dx: 0, dy: 0, x: 0, y: 0}, l = s.l || 1; put(s.l); put(Math.abs(s.dy) / l); put(s.dx * s.dy / (l * l) * 2); put(s.x); put(s.y); }
    // where it crosses itself, and how much room the biggest loop it makes so has
    let cross = 0, room = 0, ky = 0; const P = []; for (const e of R) { const st = P.length; for (let i = 0; i < N; i += 2) P.push([e.X[i], e.Y[i], st]); }
    for (let i = 0; i < P.length - 1; i++) { if (P[i][2] !== P[i + 1][2]) continue; for (let j = i + 2; j < P.length - 1; j++) { if (P[j][2] !== P[j + 1][2]) continue;
      const [ax, ay] = P[i], bx = P[i + 1][0], by = P[i + 1][1], [cx2, cy2] = P[j], dx = P[j + 1][0], dy = P[j + 1][1], r = (bx - ax) * (dy - cy2) - (by - ay) * (dx - cx2); if (Math.abs(r) < 1e-12) continue;
      const t = ((cx2 - ax) * (dy - cy2) - (cy2 - ay) * (dx - cx2)) / r, u = ((cx2 - ax) * (by - ay) - (cy2 - ay) * (bx - ax)) / r; if (t < 0 || t >= 1 || u < 0 || u >= 1) continue;
      let A = 0; if (P[i][2] === P[j][2]) for (let q = i + 1; q <= j; q++) { const m = P[q], n2 = q < j ? P[q + 1] : P[i + 1]; A += m[0] * n2[1] - n2[0] * m[1]; } A = P[i][2] === P[j][2] ? Math.abs(A) / 2 : 0.1; if (A > 0.012) { cross++; if (A > room) { room = A; ky = ay + (by - ay) * t; } } } }
    put(Math.min(3, cross) / 2); put(room * 3); put(ky);
    // how far it stands off the line between its ends, on each side
    { const e = e0, ax = e.X[0], ay = e.Y[0], dx = e.X[N - 1] - ax, dy = e.Y[N - 1] - ay, l = hyp(dx, dy) || 1e-6; let hi = 0, lo = 0; for (let i = 0; i < N; i++) { const d = ((e.X[i] - ax) * dy - (e.Y[i] - ay) * dx) / l; if (d > hi) hi = d; if (-d > lo) lo = -d; } put(Math.max(hi, lo)); put(Math.min(hi, lo)); put(Math.abs(dy) / l); put(l / e.L); }
    // the second stroke of two: where it begins and ends against the first
    if (R.length > 1) { const p = R[0], q = R[1], near = (x, y) => { let m = 9; for (let i = 0; i < N; i += 3) m = Math.min(m, hyp(p.X[i] - x, p.Y[i] - y)); return m; }, n1 = near(q.X[0], q.Y[0]), n2 = near(q.X[N - 1], q.Y[N - 1]); put(Math.min(n1, n2)); put(Math.max(n1, n2)); put(Math.min(p.L, q.L) / Math.max(p.L, q.L, 1e-6)); } else k += 3;
    return f;
  }

  let net = null;                    // [{i, o, W, b}...]: layer by layer, with ReLU between them
  function setNet(d) {               // js/core/strokes-net.js: each layer's weights as bytes (base64), times its scale
    const bytes = s => { const t = atob(s), a = new Int8Array(t.length); for (let i = 0; i < t.length; i++) a[i] = t.charCodeAt(i) << 24 >> 24; return a; };
    net = d.layers.map(l => ({i: l.i, o: l.o, W: Float32Array.from(bytes(l.w), v => v * l.k), b: Float32Array.from(l.b)})); net.mean = Float32Array.from(d.mean); net.dev = Float32Array.from(d.dev);
  }
  function odds(strokes) {
    if (!net && root.LFStrokesNet) setNet(root.LFStrokesNet);
    const f = features(strokes); let a = new Float32Array(FEATS); for (let i = 0; i < FEATS; i++) a[i] = (f[i] - net.mean[i]) / net.dev[i];
    net.forEach((l, n) => { const z = new Float32Array(l.o); for (let o = 0; o < l.o; o++) { let s = l.b[o]; const at = o * l.i; for (let i = 0; i < l.i; i++) s += l.W[at + i] * a[i]; z[o] = n < net.length - 1 && s < 0 ? 0 : s; } a = z; });
    const m = Math.max(...a), e = Array.from(a, v => Math.exp(v - m)), t = e.reduce((x, y) => x + y, 0); return Object.fromEntries(KINDS.map((k, i) => [k, e[i] / t]));
  }
  const SURE = 0.45, PLAIN = 0.8, COOL = 0.25;   // how sure it must be of a construct to make it; how plainly one the player can't draw must be drawn to be answered; how much less likely one that is cooling is
  function read(strokes, how = {}) {
    const q = odds(strokes), best = o => KINDS.reduce((m, k) => o[k] > o[m] ? k : m, 'junk'), top = best(q);
    if (top === 'junk' || top === 'line') { if (q[top] >= 0.5) return {card: null, p: q[top], odds: q, as: top}; }
    else if (q[top] >= PLAIN) return {card: top, p: q[top], odds: q, as: top};   // plain enough: that one, whether or not it can be made now
    const o = {}; let t = 0; for (const k of KINDS) { o[k] = k !== 'junk' && k !== 'line' && how.can && !how.can(k) ? 0 : q[k] * (how.soon && how.soon(k) ? COOL : 1); t += o[k]; }
    const k = best(o), p = o[k] / (t || 1); return {card: k !== 'junk' && k !== 'line' && p >= SURE ? k : null, p, odds: q, as: k};
  }
  const PAIR = {crawler: 0.55, puffs: 0.55, laser: 0.8, spear: 0.8};   // what people draw in two strokes, and how sure it must be that these are
  function two(a, b, how = {}) { const q = odds([a, b]), k = Object.keys(PAIR).reduce((m, c) => q[c] > q[m] ? c : m); return q[k] >= PAIR[k] && (!how.can || how.can(k)) ? {card: k, p: q[k], odds: q} : null; }
  root.LFStrokes = {KINDS, FEATS, features, odds, read, two, setNet, SURE};
})(typeof window !== 'undefined' ? window : globalThis);
