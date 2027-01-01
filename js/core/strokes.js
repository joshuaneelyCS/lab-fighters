// Reads what a hand drew: which of the slots' shapes a scribble is most like. It draws nothing and knows nothing of the match, nor of what is in a slot.
// It was taught eight shapes, and the game has six slots (js/core/slots.js): the h and the U are shapes it can tell, and makes nothing of (inUse). Give one a slot again, and it is read again.
//
//   LFStrokes.odds(strokes)            how likely each shape is: {dash: 0.02, tick: 0.9, ..., junk: 0.01, line: 0}. strokes: one or two finger strokes, each
//                                      [{x, y}...], the enemy up (-y). junk: nothing anyone means; line: a lone slanted or upright line, half of something
//   LFStrokes.two(a, b, how)           two strokes one after the other, if they plainly belong together (an X, an L or a tick in two): {card, p, odds}, or null
//   LFStrokes.read(strokes, how)       {card, p, odds}: the shape it is taken for (null: none, and nothing is used up), and how sure that is
//       how.can(shape)                 which slots hold something. An empty one's shape is only answered when the drawing is plainly that one
//       how.only(shape)                the only shapes there are, if not all of the slots': whatever is drawn is read as one of those or as nothing, and any one sharp corner is a tick
//       how.soon(shape)                which are cooling down: between two it could be, the one that is ready is the likelier
//
// How: every construct is weighed against every other at once. (Until 2026-12-20 each had a rule of its own and the first that fitted won, so a P that just missed
// the P's rule fell through to the O's and came out as a bomb.) A drawing is turned into numbers that don't care how big it is, where it starts, which way round it
// goes or in how many strokes: where its ink lies and which way it runs there, how far it winds round, how often it turns back up or down and across, where its ends
// are, its longest straight run. A small network, taught on millions of made-up scribbles (tools/strokes/train.mjs; hands.mjs draws them), says which construct draws
// numbers like those. Its weights are js/core/strokes-net.js: a new construct, or a changed shape, means a shape in hands.mjs and training again (README, "Drawing").
(root => {
  const N = 96, GR = 6, OR = 4, TAU = Math.PI * 2;
  const KINDS = ['dash', 'tick', 'ell', 'cup', 'two', 'aitch', 'cross', 'bolt', 'junk', 'line'];   // the shapes it was taught (LFSlots.SLOTS has the ones in use), then what is none of them, and half of one
  const inUse = k => !root.LFSlots || k === 'junk' || k === 'line' || root.LFSlots.at(k) >= 0;   // (without the slots, in the tools that teach it: all of them)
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
  // A check mark told from a sharp U by its arms, which a scribble's odds mix up: two straight sides meeting at the bottom, one plainly longer. In one stroke, or its two sides drawn one after the other
  const ARMS = 0.72;                 // the short arm against the long one, at most: nearer to even than that and it is a U
  function check(strokes) {
    let a, b;
    if (strokes.length === 1) {
      const p = strokes[0]; if (p.length < 5) return false; let k = 0; for (let i = 1; i < p.length; i++) if (p[i].y > p[k].y) k = i;
      if (k < 1 || k > p.length - 2) return false; a = p.slice(0, k + 1); b = p.slice(k);
    } else if (strokes.length === 2) { [a, b] = strokes.map(p => p[0].y > p[p.length - 1].y ? p.slice().reverse() : p); b = b.slice().reverse(); } else return false;   // (both downward, then the second one up)
    const end = p => p[p.length - 1], run = p => { let L = 0; for (let i = 1; i < p.length; i++) L += hyp(p[i].x - p[i - 1].x, p[i].y - p[i - 1].y); return L; }, far = p => hyp(end(p).x - p[0].x, end(p).y - p[0].y);
    const A = far(a), B = far(b), up = a[a.length - 1].y - a[0].y, on = b[0].y - end(b).y, out = [a[0].x - end(a).x, end(b).x - b[0].x];
    if (up < 5 || on < 5 || run(a) > A * 1.05 + 2 || run(b) > B * 1.05 + 2 || out[0] * out[1] >= 0) return false;          // straight, both up from the corner, one to each side of it
    if (Math.max(Math.abs(out[0]) / up, Math.abs(out[1]) / on) < 0.3 || Math.min(up, on) / Math.max(up, on) > ARMS) return false;   // (upright sides are a U's)
    return strokes.length === 1 || hyp(end(a).x - b[0].x, end(a).y - b[0].y) < Math.max(A, B) * 0.3;                        // two strokes that meet
  }
  const SURE = 0.45, PLAIN = 0.8, COOL = 0.25;   // how sure it must be of a construct to make it; how plainly one the player can't draw must be drawn to be answered; how much less likely one that is cooling is
  const WIDE = 0.42;                 // how wide a corner may be a fifth of the way up its sides, one against the width at their ends (a clean corner is 0.18, half an ellipse 0.57)
  function corner(strokes) {         // two straight sides and one sharp corner, whichever way up (a tick, a ^, a V, an L)
    const p = strokes[0]; if (strokes.length !== 1 || p.length < 5) return false;
    const a = p[0], b = p[p.length - 1], off = q => Math.abs((q.x - a.x) * (b.y - a.y) - (q.y - a.y) * (b.x - a.x)); let k = 0; for (let i = 1; i < p.length; i++) if (off(p[i]) > off(p[k])) k = i;
    if (k < 1 || k > p.length - 2) return false; const c = p[k], A = hyp(a.x - c.x, a.y - c.y), B = hyp(b.x - c.x, b.y - c.y), run = (i, j) => { let L = 0; for (; i < j; i++) L += hyp(p[i + 1].x - p[i].x, p[i + 1].y - p[i].y); return L; };
    const H = off(c), W = hyp(b.x - a.x, b.y - a.y) ** 2 || 1, at = p.map(q => ((q.x - a.x) * (b.x - a.x) + (q.y - a.y) * (b.y - a.y)) / W); let i = k, j = k; while (i > 0 && off(p[i]) > H * 0.82) i--; while (j < p.length - 1 && off(p[j]) > H * 0.82) j++;
    if (Math.abs(at[j] - at[i]) > WIDE) return false;   // (wide open just above its lowest point: a U, however narrow)
    return Math.min(A, B) > Math.max(A, B) * 0.2 && run(0, k) < A * 1.07 + 2 && run(k, p.length - 1) < B * 1.07 + 2 && ((a.x - c.x) * (b.x - c.x) + (a.y - c.y) * (b.y - c.y)) / (A * B) > -0.77;   // (up to 140 degrees)
  }
  function read(strokes, how = {}) {
    const q = odds(strokes), best = o => KINDS.reduce((m, k) => o[k] > o[m] ? k : m, 'junk'), top = best(q);
    if (how.only && (top === 'cup' || !(how.only(top) && q[top] >= PLAIN))) {   // (an even V looks much like a U: its one sharp corner makes it a tick)
      if (how.only('tick') && corner(strokes)) return {card: 'tick', p: Math.max(q.tick, PLAIN), odds: q, as: 'tick'};
      if (top !== 'junk' && top !== 'line' && !how.only(top) && q[top] >= PLAIN) return {card: null, p: q[top], odds: q, as: 'junk'};   // plainly one of the others
    }
    if (/^(cup|junk)$/.test(top) && check(strokes)) return {card: 'tick', p: Math.max(q.tick, PLAIN), odds: q, as: 'tick'};
    if (top === 'junk' || top === 'line') { if (q[top] >= 0.5) return {card: null, p: q[top], odds: q, as: top}; }
    else if (q[top] >= PLAIN && !inUse(top)) return {card: null, p: q[top], odds: q, as: 'junk'};   // plainly an h or a U: no slot has it
    else if (q[top] >= PLAIN) return {card: top, p: q[top], odds: q, as: top};   // plain enough: that one, whether or not it can be made now
    const o = {}; let t = 0; for (const k of KINDS) { o[k] = !inUse(k) || k !== 'junk' && k !== 'line' && (how.can && !how.can(k) || how.only && !how.only(k)) ? 0 : q[k] * (how.soon && how.soon(k) ? COOL : 1); t += o[k]; }
    const k = best(o), p = o[k] / (t || 1); return {card: k !== 'junk' && k !== 'line' && p >= SURE ? k : null, p, odds: q, as: k};
  }
  const PAIR = {cross: 0.55, ell: 0.8, tick: 0.8};   // what people draw in two strokes, and how sure it must be that these are
  function two(a, b, how = {}) { const q = odds([a, b]), k = Object.keys(PAIR).filter(c => !how.only || how.only(c)).reduce((m, c) => q[c] > q[m] ? c : m); if (k === 'tick' && check([a, b]) && (!how.can || how.can('tick'))) return {card: 'tick', p: Math.max(q.tick, PLAIN), odds: q}; return q[k] >= PAIR[k] && (!how.can || how.can(k)) ? {card: k, p: q[k], odds: q} : null; }
  // A lowercase h (the shape of its slot) whose stem and hump are drawn as two strokes: the hump starts on the stem and comes down beside it, and the two put together read as an h
  function humped([a, b]) {
    const ends = p => [p[0], p[p.length - 1]], s = a[0].y > ends(a)[1].y ? a.slice().reverse() : a, [t, f] = ends(s), T = f.y - t.y, q = b[0].x > ends(b)[1].x ? b.slice().reverse() : b, [c, e] = ends(q);
    if (T < 5 || Math.abs(f.x - t.x) > T * 0.35 || Math.abs(c.x - f.x) > T * 0.3 || c.y < t.y + T * 0.15 || e.x - f.x < T * 0.15 || Math.abs(e.y - f.y) > T * 0.35) return false;
    const y = Math.min(...q.map(p => p.y)); return y > t.y + T * 0.1 && y < f.y - T * 0.25 && odds([s.concat(q)]).aitch >= PLAIN;
  }
  // An h, or a capital H, stroke by stroke (the capital's two sides and its bar in any order): 'done', 'half' (it could still become one), or null
  function aitch(strokes) {
    if (strokes.length < 2 || strokes.length > 3) return null;
    if (strokes.length === 2 && humped(strokes)) return 'done';
    const up = [], bar = [];
    for (const p of strokes) {
      const a = p[0], b = p[p.length - 1], w = Math.abs(b.x - a.x), h = Math.abs(b.y - a.y), c = hyp(w, h); let L = 0; for (let i = 1; i < p.length; i++) L += hyp(p[i].x - p[i - 1].x, p[i].y - p[i - 1].y);
      if (c < 1 || L > c * 1.25) return null;   // every one of them is straight
      if (h > w * 2) up.push({x: (a.x + b.x) / 2, y0: Math.min(a.y, b.y), y1: Math.max(a.y, b.y), h}); else if (w > h * 1.6) bar.push({x0: Math.min(a.x, b.x), x1: Math.max(a.x, b.x), y: (a.y + b.y) / 2, w}); else return null;
    }
    if (up.length > 2 || bar.length > 1 || !up.length) return null;
    const [u, v] = up, r = bar[0], tall = Math.max(u.h, v ? v.h : 0), mid = q => r.y > q.y0 + q.h * 0.15 && r.y < q.y1 - q.h * 0.15;   // (a bar at the foot is an L's)
    if (v) { const gap = Math.abs(u.x - v.x), both = Math.min(u.y1, v.y1) - Math.max(u.y0, v.y0); if (Math.min(u.h, v.h) < tall * 0.5 || both < tall * 0.45 || gap < tall * 0.2 || gap > tall * 1.9) return null; }
    if (r) {
      if (!mid(u) || v && !mid(v) || r.w > tall * 2.1) return null;
      const near = (x, q) => Math.abs(x - q.x) < tall * 0.32;
      if (v) { const [l, m] = u.x < v.x ? [u, v] : [v, u]; if (r.x0 > l.x + tall * 0.32 || r.x1 < m.x - tall * 0.32) return null; } else if (!near(r.x0, u) && !near(r.x1, u)) return null;
    }
    return v && r ? 'done' : 'half';
  }
  root.LFStrokes = {aitch, KINDS, FEATS, features, odds, read, two, setNet, SURE};
})(typeof window !== 'undefined' ? window : globalThis);
