// Credits falling onto the floor, as solid metal plates: each has weight, hits, slaps down flat, slides and knocks the ones under it.
// Only the physics; it draws nothing and plays nothing (js/ui/credits-gl.js and js/ui/credits.js do). The same seed always falls the same way.
//
//   const h = LFHeap.make({n: 30, seed: 7})     n plates onto a floor that suits them: h.a, h.b are half the width and depth they keep to
//   h.step()                                     1/120 s; then h.hits are the knocks in it: {i, first, v, j, x, y, z, floor}
//   h.bodies[i]                                  {p: [x, y, z], q: [x, y, z, w], in: has it been let go, down: has it landed}
//   h.landed, h.still                            how many have landed; everything let go and lying still
//
// Units: a plate is 1 long. x to the right, y up (the floor is 0), z toward you.
//
// How: boxes against boxes (separating axes, then one face clipped by the other's) and against the floor, 120 times a second; each step is solved in four short ones with soft contacts, then relaxed (the way Box2D 3 does it), so a pile lies still
// and nothing sinks in. Contacts are seen before they touch, so a plate can't fall through another, thin as they are.
(root => {
  const HX = 0.5, HY = 0.0425, HZ = 0.2545, E = [HX, HY, HZ];      // half a plate: the owner's Copper Tech Plate, 584 x 297 x 49
  const DT = 1 / 120, SUB = 4, h = DT / SUB, G = 38, MU = 0.34;      // G: what makes them heavy. At this size on the screen they fall like bars of gold
  const BOUNCE = 0.14, BOUNCEV = 1.6;                               // hardly any bounce, and none at all for a soft knock
  const HERTZ = 55, ZETA = 8, PUSH = 2.5, om = 2 * Math.PI * HERTZ, a1 = 2 * ZETA + h * om, a2 = h * om * a1, a3 = 1 / (1 + a2), BIAS = om / a1, MASS = a2 * a3, SOFT = a3;
  const IX = 3 / (HY * HY + HZ * HZ), IY = 3 / (HX * HX + HZ * HZ), IZ = 3 / (HX * HX + HY * HY), RAD = Math.hypot(HX, HY, HZ);
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

  class Plate {
    constructor(i) {
      this.i = i; this.p = [0, 0, 0]; this.q = [0, 0, 0, 1]; this.p0 = [0, 0, 0]; this.q0 = [0, 0, 0, 1]; this.v = [0, 0, 0]; this.w = [0, 0, 0];
      this.R = new Float64Array(9); this.I = new Float64Array(6); this.in = false; this.down = false; this.zz = false; this.calm = 0; this.m = 1; this.at = 0; this.knock = -1;
    }
    turn() {                       // its axes (columns of R) and how hard it is to turn, as it lies now
      const [x, y, z, w] = this.q, R = this.R;
      R[0] = 1 - 2 * (y * y + z * z); R[1] = 2 * (x * y - z * w); R[2] = 2 * (x * z + y * w);
      R[3] = 2 * (x * y + z * w); R[4] = 1 - 2 * (x * x + z * z); R[5] = 2 * (y * z - x * w);
      R[6] = 2 * (x * z - y * w); R[7] = 2 * (y * z + x * w); R[8] = 1 - 2 * (x * x + y * y);
    }
    heft() {
      const R = this.R, I = this.I, f = (a, b) => R[a] * R[b] * IX + R[a + 1] * R[b + 1] * IY + R[a + 2] * R[b + 2] * IZ;
      I[0] = f(0, 0); I[1] = f(0, 3); I[2] = f(0, 6); I[3] = f(3, 3); I[4] = f(3, 6); I[5] = f(6, 6);
    }
  }
  const GROUND = new Plate(-1); GROUND.m = 0; GROUND.R.set([1, 0, 0, 0, 1, 0, 0, 0, 1]); GROUND.zz = true; GROUND.in = true;

  // ---------- where two plates meet ----------
  // out: n (from A to B) and points, each on A (a) and on B (b), no further apart than room
  const C = new Float64Array(9), AC = new Float64Array(9), T = [0, 0, 0], OUT = {n: [0, 0, 0], k: 0, a: Array.from({length: 8}, () => [0, 0, 0]), b: Array.from({length: 8}, () => [0, 0, 0])};
  let poly = Array.from({length: 12}, () => [0, 0, 0]), poly2 = Array.from({length: 12}, () => [0, 0, 0]);
  function meet(A, B, room) {
    const P = A.R, Q = B.R, dx = B.p[0] - A.p[0], dy = B.p[1] - A.p[1], dz = B.p[2] - A.p[2]; OUT.k = 0;
    for (let i = 0; i < 3; i++) { T[i] = P[i] * dx + P[i + 3] * dy + P[i + 6] * dz; for (let j = 0; j < 3; j++) { const c = P[i] * Q[j] + P[i + 3] * Q[j + 3] + P[i + 6] * Q[j + 6]; C[i * 3 + j] = c; AC[i * 3 + j] = Math.abs(c) + 1e-7; } }
    let best = -1e9, kind = -1;
    for (let i = 0; i < 3; i++) { const s = Math.abs(T[i]) - E[i] - (AC[i * 3] * HX + AC[i * 3 + 1] * HY + AC[i * 3 + 2] * HZ); if (s > room) return 0; if (s > best) { best = s; kind = i; } }
    for (let j = 0; j < 3; j++) { const t = T[0] * C[j] + T[1] * C[3 + j] + T[2] * C[6 + j], s = Math.abs(t) - E[j] - (AC[j] * HX + AC[3 + j] * HY + AC[6 + j] * HZ); if (s > room) return 0; if (s > best + 1e-4) { best = s; kind = 3 + j; } }
    let eb = -1e9, ek = -1, es = 1;
    for (let i = 0; i < 3; i++) for (let j = 0; j < 3; j++) {
      const c = C[i * 3 + j], l2 = 1 - c * c; if (l2 < 0.02) continue;
      const i1 = (i + 1) % 3, i2 = (i + 2) % 3, j1 = (j + 1) % 3, j2 = (j + 2) % 3, l = Math.sqrt(l2), t = T[i2] * C[i1 * 3 + j] - T[i1] * C[i2 * 3 + j];
      const s = (Math.abs(t) - E[i1] * AC[i2 * 3 + j] - E[i2] * AC[i1 * 3 + j] - E[j1] * AC[i * 3 + j2] - E[j2] * AC[i * 3 + j1]) / l;
      if (s > room) return 0; if (s > eb) { eb = s; ek = i * 3 + j; es = t < 0 ? -1 : 1; }
    }
    const n = OUT.n;
    if (ek >= 0 && eb > best + 0.004) {                              // edge against edge: one point
      const i = (ek / 3) | 0, j = ek % 3, ax = P[i], ay = P[i + 3], az = P[i + 6], bx = Q[j], by = Q[j + 3], bz = Q[j + 6];
      let x = ay * bz - az * by, y = az * bx - ax * bz, z = ax * by - ay * bx; const l = es / Math.hypot(x, y, z); x *= l; y *= l; z *= l;
      if (x * dx + y * dy + z * dz < 0) { x = -x; y = -y; z = -z; }
      n[0] = x; n[1] = y; n[2] = z; const a = OUT.a[0], b = OUT.b[0]; for (let k = 0; k < 3; k++) { a[k] = A.p[k]; b[k] = B.p[k]; }
      for (let k = 0; k < 3; k++) {
        if (k !== i) { const s = (P[k] * x + P[k + 3] * y + P[k + 6] * z > 0 ? 1 : -1) * E[k]; a[0] += s * P[k]; a[1] += s * P[k + 3]; a[2] += s * P[k + 6]; }
        if (k !== j) { const s = (Q[k] * x + Q[k + 3] * y + Q[k + 6] * z > 0 ? -1 : 1) * E[k]; b[0] += s * Q[k]; b[1] += s * Q[k + 3]; b[2] += s * Q[k + 6]; }
      }
      const c = ax * bx + ay * by + az * bz, wx = b[0] - a[0], wy = b[1] - a[1], wz = b[2] - a[2], u = ax * wx + ay * wy + az * wz, w = bx * wx + by * wy + bz * wz, q = 1 / (1 - c * c);
      const sa = clamp((u - c * w) * q, -E[i], E[i]), sb = clamp((c * u - w) * q, -E[j], E[j]);
      a[0] += ax * sa; a[1] += ay * sa; a[2] += az * sa; b[0] += bx * sb; b[1] += by * sb; b[2] += bz * sb; OUT.k = 1; return 1;
    }
    // a face against whatever of the other faces it: that face clipped to this one's edges
    const onA = kind < 3, F = onA ? A : B, O = onA ? B : A, f = onA ? kind : kind - 3, U = F.R, V = O.R, ox = O.p[0] - F.p[0], oy = O.p[1] - F.p[1], oz = O.p[2] - F.p[2];
    const sg = U[f] * ox + U[f + 3] * oy + U[f + 6] * oz < 0 ? -1 : 1, nx = U[f] * sg, ny = U[f + 3] * sg, nz = U[f + 6] * sg;
    let g = 0, gm = -1, gs = 1; for (let k = 0; k < 3; k++) { const d = V[k] * nx + V[k + 3] * ny + V[k + 6] * nz; if (Math.abs(d) > gm) { gm = Math.abs(d); g = k; gs = d > 0 ? -1 : 1; } }
    const u = (g + 1) % 3, w = (g + 2) % 3; let c = 4;
    for (let k = 0; k < 4; k++) { const s1 = (k === 0 || k === 3 ? 1 : -1) * E[u], s2 = (k < 2 ? 1 : -1) * E[w], s0 = gs * E[g], p = poly[k]; for (let m = 0; m < 3; m++) p[m] = O.p[m] + V[m * 3 + g] * s0 + V[m * 3 + u] * s1 + V[m * 3 + w] * s2; }
    for (let e = 0; e < 4; e++) {                                    // the face's four sides
      const k = (f + 1 + (e >> 1)) % 3, s = e & 1 ? -1 : 1, x = U[k] * s, y = U[k + 3] * s, z = U[k + 6] * s, lim = E[k] + x * F.p[0] + y * F.p[1] + z * F.p[2]; let m = 0;
      for (let i = 0; i < c; i++) {
        const p = poly[i], q = poly[(i + 1) % c], dp = x * p[0] + y * p[1] + z * p[2] - lim, dq = x * q[0] + y * q[1] + z * q[2] - lim;
        if (dp <= 0) { const o = poly2[m++]; o[0] = p[0]; o[1] = p[1]; o[2] = p[2]; }
        if (dp * dq < 0) { const r = dp / (dp - dq), o = poly2[m++]; o[0] = p[0] + (q[0] - p[0]) * r; o[1] = p[1] + (q[1] - p[1]) * r; o[2] = p[2] + (q[2] - p[2]) * r; }
      }
      [poly, poly2] = [poly2, poly]; c = m; if (!c) return 0;
    }
    const top = E[f] + nx * F.p[0] + ny * F.p[1] + nz * F.p[2]; let m = 0;
    for (let i = 0; i < c; i++) { const p = poly[i], s = nx * p[0] + ny * p[1] + nz * p[2] - top; if (s <= room) { const o = poly2[m++]; o[0] = p[0]; o[1] = p[1]; o[2] = p[2]; o.s = s; } }
    if (m > 4) m = four(poly2, m);
    n[0] = onA ? nx : -nx; n[1] = onA ? ny : -ny; n[2] = onA ? nz : -nz;
    for (let i = 0; i < m; i++) { const o = poly2[i], on = onA ? OUT.a[i] : OUT.b[i], off = onA ? OUT.b[i] : OUT.a[i]; off[0] = o[0]; off[1] = o[1]; off[2] = o[2]; on[0] = o[0] - nx * o.s; on[1] = o[1] - ny * o.s; on[2] = o[2] - nz * o.s; }
    return OUT.k = m;
  }
  function four(P, m) {              // the four that hold it best: the deepest, the furthest from that, and the widest on either side of the line between them
    const swap = (a, b) => { const t = P[a]; P[a] = P[b]; P[b] = t; }, d2 = (a, b) => (a[0] - b[0]) ** 2 + (a[1] - b[1]) ** 2 + (a[2] - b[2]) ** 2;
    let b = 0; for (let i = 1; i < m; i++) if (P[i].s < P[b].s) b = i; swap(0, b);
    b = 1; for (let i = 2; i < m; i++) if (d2(P[i], P[0]) > d2(P[b], P[0])) b = i; swap(1, b);
    const e = [P[1][0] - P[0][0], P[1][1] - P[0][1], P[1][2] - P[0][2]], side = (p, q) => { const x = p[0] - P[0][0], y = p[1] - P[0][1], z = p[2] - P[0][2]; return [e[1] * z - e[2] * y, e[2] * x - e[0] * z, e[0] * y - e[1] * x]; };
    let bi = 2, bv = -1, bn = null; for (let i = 2; i < m; i++) { const c = side(P[i]), v = c[0] ** 2 + c[1] ** 2 + c[2] ** 2; if (v > bv) { bv = v; bi = i; bn = c; } } swap(2, bi);
    bi = -1; bv = 1e-7; for (let i = 3; i < m; i++) { const c = side(P[i]), v = -(c[0] * bn[0] + c[1] * bn[1] + c[2] * bn[2]); if (v > bv) { bv = v; bi = i; } }
    if (bi < 0) return 3; swap(3, bi); return 4;
  }

  // ---------- a heap ----------
  const rng = s => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  // half the width and depth of the floor n plates have: wide enough that they lie a few deep in the middle, however many there are
  function room(n) { const area = Math.max(5.2, n * 4 * HX * HZ / Math.min(2.6, 1.15 + 0.024 * n)), b = Math.sqrt(area / 1.15) / 2; return {a: b * 1.15, b}; }
  // when each is let go: a few by themselves, then a stream, then, a moment after the rest, the last one
  function times(n) {
    if (n < 2) return [0];
    const all = Math.min(2.9, 0.3 + 0.058 * n), w = Array.from({length: n - 1}, (_, i) => 1 + 2.4 * Math.exp(-i / 2.2)), k = all / w.reduce((s, x) => s + x, 0), t = [0];
    for (let i = 1; i < n; i++) t.push(t[i - 1] + w[i - 1] * k);
    t[n - 1] += Math.min(0.34, 0.1 + n * 0.02); return t;
  }
  function make(o) {
    const n = o.n, R = rng((o.seed || 1) * 7919), size = o.a ? o : room(n), a = size.a, b = size.b, top = o.top || 5.2, when = times(n);
    const walls = [[0, 1, 0, 0]];                                     // the floor
    const S = {n, a, b, t: 0, bodies: Array.from({length: n}, (_, i) => new Plate(i)), hits: [], landed: 0, out: 0, still: false, last: 0, when, speed: 1, contacts: 0};
    const pairs = new Map(); let live = [], spare = [];
    const point = () => spare.pop() || {a: [0, 0, 0], b: [0, 0, 0], ra: [0, 0, 0], rb: [0, 0, 0], t: [0, 0, 0], u: [0, 0, 0], n: null, jn: 0, jt: 0, ju: 0, mn: 0, mt: 0, mu: 0, v0: 0, top: 0, A: null, B: null};
    // where each is let go: over a spot of its own, spread evenly round the middle and turned any way, lying nearly flat. The last: square, over the middle
    const ox = R(), oz = R() * Math.PI * 2;
    function drop(B) {
      const i = B.i, end = i === n - 1 && (n > 4 || n === 1), far = Math.sqrt((ox + i * 0.7548776662) % 1), round = oz + i * 2.399963;
      B.p[0] = end ? 0 : Math.cos(round) * far * (a - 0.62) * 0.92; B.p[2] = end ? 0.02 : Math.sin(round) * far * (b - 0.5) * 0.92; B.p[1] = top + R() * 0.2;
      const yaw = end ? (R() - 0.5) * 0.3 : R() * Math.PI * 2, lean = end ? 0.05 : 0.1 + R() * 0.5, to = R() * Math.PI * 2, s = Math.sin(lean / 2), q1 = [Math.cos(to) * s, 0, Math.sin(to) * s, Math.cos(lean / 2)], q2 = [0, Math.sin(yaw / 2), 0, Math.cos(yaw / 2)];
      mulq(B.q, q1, q2); B.v[0] = (R() - 0.5) * 0.5; B.v[2] = (R() - 0.5) * 0.5; B.v[1] = -(end ? 7 : 4.5) - Math.max(0, top - 5.2) * 0.9;
      const k = end ? 0.3 : 1; B.w[0] = (R() - 0.5) * 5 * k; B.w[1] = (R() - 0.5) * 4 * k; B.w[2] = (R() - 0.5) * 5 * k; B.in = true; B.at = S.t; B.turn(); keep(B);
    }
    const mulq = (o, p, q) => { o[0] = p[3] * q[0] + p[0] * q[3] + p[1] * q[2] - p[2] * q[1]; o[1] = p[3] * q[1] - p[0] * q[2] + p[1] * q[3] + p[2] * q[0]; o[2] = p[3] * q[2] + p[0] * q[1] - p[1] * q[0] + p[2] * q[3]; o[3] = p[3] * q[3] - p[0] * q[0] - p[1] * q[1] - p[2] * q[2]; };
    const keep = B => { for (let k = 0; k < 3; k++) B.p0[k] = B.p[k]; for (let k = 0; k < 4; k++) B.q0[k] = B.q[k]; };

    function add(M, A, B, pa, pb, n, old) {                          // one point of contact, with what it was pushing last time, so a pile rests at once
      const c = point(); c.A = A; c.B = B; c.n = n; let x = pa[0] - A.p[0], y = pa[1] - A.p[1], z = pa[2] - A.p[2], R = A.R; c.ra[0] = x; c.ra[1] = y; c.ra[2] = z;
      for (let k = 0; k < 3; k++) c.a[k] = R[k] * x + R[k + 3] * y + R[k + 6] * z;
      x = pb[0] - B.p[0]; y = pb[1] - B.p[1]; z = pb[2] - B.p[2]; R = B.R; c.rb[0] = x; c.rb[1] = y; c.rb[2] = z;
      for (let k = 0; k < 3; k++) c.b[k] = R[k] * x + R[k + 3] * y + R[k + 6] * z;
      c.jn = c.jt = c.ju = c.top = 0;
      if (old) for (const p of old) if (p.jn > 0 && (p.b[0] - c.b[0]) ** 2 + (p.b[1] - c.b[1]) ** 2 + (p.b[2] - c.b[2]) ** 2 < 0.0016) { c.jn = p.jn; c.jt = p.jt; c.ju = p.ju; break; }
      M.push(c);
    }
    function ready(c) {
      const {A, B, n, t, u} = c;
      if (Math.abs(n[0]) < 0.7) { const l = 1 / Math.hypot(n[1], n[2]); t[0] = 0; t[1] = n[2] * l; t[2] = -n[1] * l; } else { const l = 1 / Math.hypot(n[0], n[1]); t[0] = n[1] * l; t[1] = -n[0] * l; t[2] = 0; }
      u[0] = n[1] * t[2] - n[2] * t[1]; u[1] = n[2] * t[0] - n[0] * t[2]; u[2] = n[0] * t[1] - n[1] * t[0];
      c.mn = 1 / push(c, n); c.mt = 1 / push(c, t); c.mu = 1 / push(c, u); c.v0 = rel(c, n);
    }
    function push(c, d) { return side(c.A, c.ra, d) + side(c.B, c.rb, d); }
    function side(B, r, d) { if (!B.m || B.zz) return 0; const I = B.I, x = r[1] * d[2] - r[2] * d[1], y = r[2] * d[0] - r[0] * d[2], z = r[0] * d[1] - r[1] * d[0]; return 1 + x * (I[0] * x + I[1] * y + I[2] * z) + y * (I[1] * x + I[3] * y + I[4] * z) + z * (I[2] * x + I[4] * y + I[5] * z); }
    function rel(c, d) {
      const {ra: a, rb: b} = c, V = c.A.v, W = c.A.w, v = c.B.v, w = c.B.w;
      return d[0] * (v[0] + w[1] * b[2] - w[2] * b[1] - V[0] - W[1] * a[2] + W[2] * a[1]) + d[1] * (v[1] + w[2] * b[0] - w[0] * b[2] - V[1] - W[2] * a[0] + W[0] * a[2]) + d[2] * (v[2] + w[0] * b[1] - w[1] * b[0] - V[2] - W[0] * a[1] + W[1] * a[0]);
    }
    function hit(B, r, d, j) {
      if (!B.m || B.zz) return; const I = B.I, v = B.v, w = B.w, x = d[0] * j, y = d[1] * j, z = d[2] * j, p = r[1] * z - r[2] * y, q = r[2] * x - r[0] * z, s = r[0] * y - r[1] * x;
      v[0] += x; v[1] += y; v[2] += z; w[0] += I[0] * p + I[1] * q + I[2] * s; w[1] += I[1] * p + I[3] * q + I[4] * s; w[2] += I[2] * p + I[4] * q + I[5] * s;
    }
    const both = (c, d, j) => { hit(c.A, c.ra, d, -j); hit(c.B, c.rb, d, j); };
    function gap(c) {                                               // how far apart its two points are now
      const {A, B, a, b, n} = c, P = A.R, Q = B.R; let s = 0;
      for (let k = 0; k < 3; k++) s += n[k] * (B.p[k] - A.p[k] + Q[k * 3] * b[0] + Q[k * 3 + 1] * b[1] + Q[k * 3 + 2] * b[2] - P[k * 3] * a[0] - P[k * 3 + 1] * a[1] - P[k * 3 + 2] * a[2]);
      return s;
    }
    function solve(soft) {
      for (const c of live) {
        const s = gap(c); let bias = 0, k = 1, g = 0;
        if (s > 0) bias = s / h; else if (soft) { bias = Math.max(BIAS * (s + 0.002), -PUSH); if (bias > 0) bias = 0; k = MASS; g = SOFT; }
        const j = Math.max(0, c.jn - c.mn * k * (rel(c, c.n) + bias) - g * c.jn), d = j - c.jn; c.jn = j; if (j > c.top) c.top = j; if (d) both(c, c.n, d);
        const lim = MU * j, t = clamp(c.jt - c.mt * rel(c, c.t), -lim, lim), e = t - c.jt; c.jt = t; if (e) both(c, c.t, e);
        const u = clamp(c.ju - c.mu * rel(c, c.u), -lim, lim), f = u - c.ju; c.ju = u; if (f) both(c, c.u, f);
      }
    }

    S.step = () => {
      S.t += DT; S.hits.length = 0; const Bs = S.bodies;
      while (S.out < n && S.t >= when[S.out]) drop(Bs[S.out++]);
      const on = []; for (const B of Bs) if (B.in) { keep(B); on.push(B); if (!B.zz) { B.turn(); B.heft(); } }
      // who touches whom
      const was = new Map(pairs), old = live; pairs.clear(); live = [];
      for (const B of on) if (!B.zz) {
        const v = Math.hypot(B.v[0], B.v[1], B.v[2]) + Math.hypot(B.w[0], B.w[1], B.w[2]) * RAD, reach = 0.01 + v * DT, R = B.R, key = -1 - B.i;
        let M = null; const e0 = was.get(key);
        for (let f = 0; f < walls.length; f++) {
          const w = walls[f], far = w[0] * B.p[0] + w[1] * B.p[1] + w[2] * B.p[2] + w[3]; if (far > RAD + reach) continue;
          const c = [0, 0, 0], e = [0, 0, 0]; for (let k = 0; k < 3; k++) { c[k] = w[0] * R[k] + w[1] * R[k + 3] + w[2] * R[k + 6]; e[k] = Math.abs(c[k]) * E[k]; }
          if (far - e[0] - e[1] - e[2] > reach) continue;
          const P = []; for (let k = 0; k < 8; k++) { const x = k & 1 ? HX : -HX, y = k & 2 ? HY : -HY, z = k & 4 ? HZ : -HZ, s = far + c[0] * x + c[1] * y + c[2] * z; if (s <= reach) P.push([s, x, y, z]); }
          P.sort((p, q) => p[0] - q[0]); if (P.length > 4) P.length = 4;
          M = M || []; const nn = [w[0], w[1], w[2]];
          for (const [s, x, y, z] of P) { const pb = [0, 0, 0]; for (let k = 0; k < 3; k++) pb[k] = B.p[k] + R[k * 3] * x + R[k * 3 + 1] * y + R[k * 3 + 2] * z; add(M, GROUND, B, [pb[0] - w[0] * s, pb[1] - w[1] * s, pb[2] - w[2] * s], pb, nn, e0); }
        }
        if (M) { pairs.set(key, M); for (const c of M) live.push(c); }
      }
      for (let i = 0; i < on.length; i++) for (let j = i + 1; j < on.length; j++) {
        const A = on[i], B = on[j]; if (A.zz && B.zz) continue;
        const x = B.p[0] - A.p[0], y = B.p[1] - A.p[1], z = B.p[2] - A.p[2], d2 = x * x + y * y + z * z; if (d2 > 4) continue;
        const v = Math.hypot(B.v[0] - A.v[0], B.v[1] - A.v[1], B.v[2] - A.v[2]) + (Math.hypot(B.w[0], B.w[1], B.w[2]) + Math.hypot(A.w[0], A.w[1], A.w[2])) * RAD, reach = 0.01 + Math.min(0.32, v * DT);
        if (d2 > (2 * RAD + reach) ** 2 || !meet(A, B, reach)) continue;
        const key = A.i * 1024 + B.i, e0 = was.get(key), M = [], nn = OUT.n.slice(); for (let k = 0; k < OUT.k; k++) add(M, A, B, OUT.a[k], OUT.b[k], nn, e0);
        pairs.set(key, M);
        if (A.zz || B.zz) {                                          // one lying still is woken by a real knock; by a soft one it is a floor
          const Z = A.zz ? A : B; let hard = 0; for (const c of M) { const s = gap(c), r = -rel(c, nn); if (r * DT > s) hard = Math.max(hard, r); } if (hard > 0.7) { Z.zz = false; Z.calm = 0; Z.heft(); }
        }
        for (const c of M) live.push(c);
      }
      for (const c of old) { c.A = c.B = null; spare.push(c); }
      for (const c of live) ready(c);
      S.contacts = live.length;
      for (let s = 0; s < SUB; s++) {
        for (const B of on) if (!B.zz) B.v[1] -= G * h;
        for (const c of live) { if (c.jn) both(c, c.n, c.jn); if (c.jt) both(c, c.t, c.jt); if (c.ju) both(c, c.u, c.ju); }
        solve(true);
        for (const B of on) if (!B.zz) {
          const {p, q, v, w} = B; p[0] += v[0] * h; p[1] += v[1] * h; p[2] += v[2] * h;
          const x = w[0] * h / 2, y = w[1] * h / 2, z = w[2] * h / 2, [a, b, c, d] = q;
          q[0] += x * d + y * c - z * b; q[1] += y * d + z * a - x * c; q[2] += z * d + x * b - y * a; q[3] -= x * a + y * b + z * c;
          const l = 1 / Math.hypot(q[0], q[1], q[2], q[3]); q[0] *= l; q[1] *= l; q[2] *= l; q[3] *= l; B.turn();
        }
        solve(false);
      }
      for (const c of live) if (c.v0 < -BOUNCEV && c.top > 0) { const j = Math.max(0, c.jn - c.mn * (rel(c, c.n) + BOUNCE * c.v0)), d = j - c.jn; c.jn = j; if (d) both(c, c.n, d); }
      // the knocks: the hardest each plate took, and the first it took
      for (const [key, M] of pairs) {
        let j = 0, v = 0, at = null; for (const c of M) if (c.top > 0) { j += c.top; if (-c.v0 > v) { v = -c.v0; at = c; } }
        if (!at || v < 0.5) continue; const floor = key < 0, A = at.A, B = at.B, K = floor ? B : A.down && !B.down ? B : B.down && !A.down ? A : A.i > B.i ? A : B, first = !K.down && (floor || (K === A ? B : A).down);
        if (first) { K.down = true; S.landed++; S.last = S.t; } else if (S.t - K.knock < 0.045 || v < 1.1) continue;
        K.knock = S.t; S.hits.push({i: K.i, first, v, j, x: B.p[0] + at.rb[0], y: B.p[1] + at.rb[1], z: B.p[2] + at.rb[2], floor});
      }
      let up = 0;
      for (const B of on) if (!B.zz) {
        const {v, w} = B, k = B.down ? 0.988 : 1; w[0] *= k; w[1] *= k; w[2] *= k;
        for (const [i, lim] of [[0, a - 0.42], [2, b - 0.32]]) { const over = Math.abs(B.p[i]) - lim + 0.25; if (over > 0 && v[i] * B.p[i] > 0) v[i] *= Math.max(0, 1 - over * 1.6); }   // one that skids far out is held back, so it never leaves the screen
        const vv = v[0] * v[0] + v[1] * v[1] + v[2] * v[2], ww = w[0] * w[0] + w[1] * w[1] + w[2] * w[2];
        if (B.down && vv < 0.03 && ww < 0.25) { B.calm += DT; if (B.calm > 0.18) { B.zz = true; v[0] = v[1] = v[2] = w[0] = w[1] = w[2] = 0; keep(B); continue; } } else B.calm = 0;
        up++;
      }
      S.up = up; S.still = S.out === n && !up;
      return S;
    };
    return S;
  }
  root.LFHeap = {make, room, times, meet, DT, HALF: E, G};
})(typeof window === 'undefined' ? globalThis : window);
