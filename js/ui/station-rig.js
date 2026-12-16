// How the customize station's arms move: the two big ones behind your robot and the spray-can arm on Home. Only numbers here:
// js/ui/station.js says what they should do, this turns it into bones, js/ui/station-gl.js draws them.
// A big arm is an industrial robot: its base turns, its shoulder and its elbow hinge, its wrist is a ball, its hand has four
// fingers and a thumb. It's told where its wrist should be, which way its fingers point and its palm faces, and how its fingers
// bend; every joint then swings there as a weight on a motor does (a spring), so whatever it's told, however often, it moves as a
// machine would. Everything is worked out for the right arm; the left one is the same arm in a mirror.
//   R = LFUI.stationRig;  A = R.arm();  A.to({w, f, p, c}, {k, d});  A.step(dt);  A.bones(rise)  → 19 4x4s     R.can(A, grip)  → where the can in its hand is
//   R.spray({out, aim, shake, sway})  → 3 4x4s for the arm on Home
LFUI.add('stationRig', (() => {
  const SC = 40, Z0 = 24.2, C0 = [0.4695, -0.05];              // a model unit in the robot's; where the base stands; the base's own axis
  const P1 = [0.452, -0.05, -0.41], P2 = [0.853, 0.085, 0.035], P3 = [0.632, 0.110, 0.468], EA = [0, 0.99595, -0.0899];
  const O = [0.36, 0, 0.40], HV = [0, 0.825, 0.5651], HN = [0, -0.5651, 0.825];   // the hand: its middle; from the fingers to the wrist; out of its back
  const hp = (u, v, n = 0) => [O[0] + u, O[1] + v * HV[1] + n * HN[1], O[2] + v * HV[2] + n * HN[2]];
  const FING = [[[-.075, .03], [-.103, -.062], [-.138, -.138], [-.175, -.23]], [[.005, .005], [-.018, -.078], [-.052, -.158], [-.09, -.255]], [[.085, -.018], [.067, -.095], [.035, -.175], [0, -.265]], [[.175, -.04], [.157, -.112], [.13, -.181], [.10, -.258]]];
  const THUMB = [[-.13, .115], [-.195, .03], [-.25, -.06]];
  // ---------- sums ----------
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], add = (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const norm = a => { const l = Math.hypot(...a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, clamp = (v, a, b) => Math.min(b, Math.max(a, v)), mix = (a, b, k) => a + (b - a) * k;
  const mul = (a, b) => { const o = new Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; };
  const pt = (m, p) => [0, 1, 2].map(i => m[i] * p[0] + m[4 + i] * p[1] + m[8 + i] * p[2] + m[12 + i]);
  function about(p, a, t) {                                   // a turn of t about the axle a through p
    const c = Math.cos(t), s = Math.sin(t), k = 1 - c, [x, y, z] = a, m = [c + x * x * k, x * y * k + z * s, x * z * k - y * s, 0, x * y * k - z * s, c + y * y * k, y * z * k + x * s, 0, x * z * k + y * s, y * z * k - x * s, c + z * z * k, 0, 0, 0, 0, 1], q = pt(m, p);
    m[12] = p[0] - q[0]; m[13] = p[1] - q[1]; m[14] = p[2] - q[2]; return m;
  }
  // turns as quaternions [x, y, z, w]
  const qm = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
  const qn = q => { const l = Math.hypot(...q) || 1; return q.map(v => v / l); };
  const qrot = v => { const l = Math.hypot(...v); if (l < 1e-9) return [0, 0, 0, 1]; const s = Math.sin(l / 2) / l; return [v[0] * s, v[1] * s, v[2] * s, Math.cos(l / 2)]; };   // a turn written as an axle times its angle
  const qlog = q => { const s = q[3] < 0 ? -1 : 1, l = Math.hypot(q[0], q[1], q[2]); if (l < 1e-9) return [0, 0, 0]; const a = 2 * Math.atan2(l, q[3] * s) * s / l; return [q[0] * a, q[1] * a, q[2] * a]; };
  const qmat = ([x, y, z, w]) => [1 - 2 * (y * y + z * z), 2 * (x * y + z * w), 2 * (x * z - y * w), 2 * (x * y - z * w), 1 - 2 * (x * x + z * z), 2 * (y * z + x * w), 2 * (x * z + y * w), 2 * (y * z - x * w), 1 - 2 * (x * x + y * y)];
  function qof(X, Y, Z) {                                     // from the three ways it turns x, y and z
    const [a, b, c] = [X[0], Y[1], Z[2]], t = a + b + c; let q;
    if (t > 0) { const s = Math.sqrt(t + 1) * 2; q = [(Y[2] - Z[1]) / s, (Z[0] - X[2]) / s, (X[1] - Y[0]) / s, s / 4]; }
    else if (a > b && a > c) { const s = Math.sqrt(1 + a - b - c) * 2; q = [s / 4, (Y[0] + X[1]) / s, (Z[0] + X[2]) / s, (Y[2] - Z[1]) / s]; }
    else if (b > c) { const s = Math.sqrt(1 + b - a - c) * 2; q = [(Y[0] + X[1]) / s, s / 4, (Z[1] + Y[2]) / s, (Z[0] - X[2]) / s]; }
    else { const s = Math.sqrt(1 + c - a - b) * 2; q = [(Z[0] + X[2]) / s, (Z[1] + Y[2]) / s, s / 4, (X[1] - Y[0]) / s]; }
    return qn(q);
  }
  // the hand's turn when its fingers point along f and its palm faces p (as near as it can, square to f)
  function handTurn(f, p) {
    const F = norm(f), P = norm(add(p, F, -dot(p, F))), U = cross(F, P), V = F.map(v => -v), N = P.map(v => -v);          // (the model's: u to U, v to V, n to N)
    const u = [1, 0, 0], col = i => [0, 1, 2].map(r => U[r] * u[i] + V[r] * HV[i] + N[r] * HN[i]);
    return qof(col(0), col(1), col(2));
  }
  // ---------- where its joints have to be for its wrist to be at w ----------
  const S1 = [P1[0] - C0[0], P1[2]], L1 = Math.hypot(P2[0] - P1[0], P2[2] - P1[2]), L2 = Math.hypot(P3[0] - P2[0], P3[2] - P2[2]), OFF = P3[1] - C0[1];
  const A1 = Math.atan2(P2[2] - P1[2], P2[0] - P1[0]), A2 = Math.atan2(P3[2] - P2[2], P3[0] - P2[0]);
  let base = null;                                            // where the base stands: given by the pods (js/ui/station-gl.js)
  const stand = () => { if (base) return base; const G = LFUI.stationGL, P = G ? G.POD : [20.6, 19.4]; return base = {x: P[0], y: P[1]}; };
  function chain(j, z) {                                      // the base, the turret, the beam, the forearm
    const B = stand(), T0 = [SC, 0, 0, 0, 0, SC, 0, 0, 0, 0, SC, 0, B.x - C0[0] * SC, B.y - C0[1] * SC, Z0 + z, 1];
    const T1 = mul(T0, about([C0[0], C0[1], 0], [0, 0, 1], j[0])), T2 = mul(T1, about(P1, [0, 1, 0], j[1])), T3 = mul(T2, about(P2, EA, j[2]));
    return [T0, T1, T2, T3];
  }
  function reach(w, yaw) {                                    // joints for a wrist at w; of the two ways round it takes the one nearer to yaw
    const B = stand(), t = w.slice(); let j = null;
    for (let it = 0; it < 4; it++) {                          // (the elbow's axle leans a little: what that puts out is put right again)
      const X = (t[0] - B.x) / SC, Y = (t[1] - B.y) / SC, Z = (t[2] - Z0) / SC, rho = Math.hypot(X, Y), r0 = Math.sqrt(Math.max(rho * rho - OFF * OFF, 1e-6)), d = Math.atan2(Y, X);
      const near = a => { let v = a - yaw; while (v > Math.PI) v -= 2 * Math.PI; while (v < -Math.PI) v += 2 * Math.PI; return yaw + v; };
      const a = near(d - Math.atan2(OFF, r0)), b = near(d - Math.atan2(OFF, -r0)), [y, r] = Math.abs(a - yaw) <= Math.abs(b - yaw) ? [a, r0] : [b, -r0];
      const dx = r - S1[0], dz = Z - S1[1], D = clamp(Math.hypot(dx, dz), Math.abs(L1 - L2) + 0.06, L1 + L2 - 0.012), k = Math.acos(clamp((L1 * L1 + D * D - L2 * L2) / (2 * L1 * D), -1, 1)), al = Math.atan2(dz, dx) - k;   // (the elbow on the outer side)
      const e = [Math.cos(al) * L1, Math.sin(al) * L1], m = Math.hypot(dx, dz) || 1, be = Math.atan2(dz / m * D - e[1], dx / m * D - e[0]);
      const turn = v => { while (v > Math.PI) v -= 2 * Math.PI; while (v < -Math.PI) v += 2 * Math.PI; return v; };
      j = [y, turn(A1 - al), turn(al + (A2 - A1) - be)];      // (about y a turn takes z toward x: angles in the xz plane run the other way)
      const got = pt(chain(j, 0)[3], P3); for (let i = 0; i < 3; i++) t[i] += (w[i] - got[i]) * 0.9;
    }
    return j;
  }
  // ---------- an arm ----------
  const OPEN = [0.16, 0.22, 0.2], F0 = {i: OPEN, m: OPEN, r: OPEN, p: OPEN, t: [0.1, 0.1], s: 0};   // fingers: how far each joint bends (rad), and how far they spread
  const HANDS = {
    rest: {i: [.12, .34, .3], m: [.20, .42, .36], r: [.28, .48, .4], p: [.36, .52, .42], t: [.15, .2], s: .06},
    flat: {i: [-.02, .04, .04], m: [0, .04, .04], r: [.02, .05, .05], p: [.04, .06, .05], t: [-.1, 0], s: .05},
    wide: {i: [-.14, .12, .12], m: [-.12, .1, .12], r: [-.12, .12, .12], p: [-.14, .16, .14], t: [-.35, -.05], s: .22},
    fist: {i: [1.45, 1.6, 1.1], m: [1.5, 1.6, 1.1], r: [1.5, 1.6, 1.1], p: [1.5, 1.55, 1.1], t: [.75, .7], s: -.05},
    thumb: {i: [1.45, 1.6, 1.1], m: [1.5, 1.6, 1.1], r: [1.5, 1.6, 1.1], p: [1.5, 1.55, 1.1], t: [-.45, -.25], s: -.05},
    point: {i: [-.04, .06, .05], m: [1.4, 1.6, 1.1], r: [1.5, 1.6, 1.1], p: [1.5, 1.55, 1.1], t: [.6, .6], s: 0},
    pinch: {i: [.55, .85, .5], m: [.5, .9, .6], r: [.3, .6, .5], p: [.2, .5, .4], t: [.45, .5], s: .06},
    hold: {i: [.6, .9, .5], m: [.62, .95, .6], r: [.65, .95, .6], p: [.65, .95, .6], t: [.5, .55], s: 0},
    can: {i: [.22, .62, .62], m: [.98, 1.02, .72], r: [1.0, 1.04, .74], p: [1.0, 1.06, .76], t: [.95, .7], s: -.02},          // round the can, the first finger over its top
    press: {i: [.36, .78, .62], m: [1.0, 1.04, .74], r: [1.02, 1.06, .76], p: [1.02, 1.08, .78], t: [.98, .73], s: -.02}   // ... and pressing it
  };
  const flat = h => [...h.i, ...h.m, ...h.r, ...h.p, ...h.t, h.s];
  const dirs = [];                                            // each finger joint: its pivot, its axle
  for (const f of FING) for (let k = 0; k < 3; k++) { const d = norm(add(hp(...f[k + 1]), hp(...f[k]), -1)); dirs.push([hp(...f[k]), norm(cross(HN, d)), k ? null : HN]); }   // (a turn about it bends toward the palm)
  for (let k = 0; k < 2; k++) { const d = norm(add(hp(...THUMB[k + 1]), hp(...THUMB[k]), -1)); dirs.push([hp(...THUMB[k]), norm(cross(HN, d).map((v, i) => v + HN[i] * 0.45)), null]); }
  function arm() {
    const S = {j: [0, 0, 0], v: [0, 0, 0], q: [0, 0, 0, 1], o: [0, 0, 0], c: flat(HANDS.rest), cv: new Array(15).fill(0), tj: [0, 0, 0], tq: [0, 0, 0, 1], tc: flat(HANDS.rest), k: 9, d: 0.82, yaw: 0, w: [0, 0, 0], busy: 0};
    S.aim = t => {                                            // what it should be doing now: w (wrist), f (fingers), p (palm), c (how they bend: one of HANDS or its own), yaw (which way round, if it matters)
      if (t.j) S.tj = t.j.slice(); else if (t.w) { S.tj = reach(t.w, t.yaw == null ? S.tj[0] : t.yaw); }
      if (t.f) S.tq = handTurn(t.f, t.p); if (t.c) S.tc = Array.isArray(t.c) ? t.c : flat(typeof t.c === 'string' ? HANDS[t.c] : t.c);
      if (t.k) S.k = t.k; if (t.d) S.d = t.d;
    };
    S.snap = () => { S.j = S.tj.slice(); S.q = S.tq.slice(); S.c = S.tc.slice(); S.v.fill(0); S.o.fill(0); S.cv.fill(0); };
    S.step = dt => {                                          // (k: how quick, in radians a second; d: under 1 it overshoots a touch and settles)
      S.busy = 0;
      for (let left = Math.min(dt, 0.1); left > 1e-5; left -= 1 / 120) {
        const h = Math.min(left, 1 / 120), k = S.k;
        for (let i = 0; i < 3; i++) { const w = k * [0.86, 1, 1.12][i]; S.v[i] += ((S.tj[i] - S.j[i]) * w * w - 2 * S.d * w * S.v[i]) * h; S.j[i] += S.v[i] * h; }
        const e = qlog(qm(S.tq, [-S.q[0], -S.q[1], -S.q[2], S.q[3]])), w = k * 1.25; for (let i = 0; i < 3; i++) S.o[i] += (e[i] * w * w - 2 * 0.9 * w * S.o[i]) * h;
        S.q = qn(qm(qrot(S.o.map(v => v * h)), S.q));
        const f = Math.max(13, k * 1.4); for (let i = 0; i < 15; i++) { S.cv[i] += ((S.tc[i] - S.c[i]) * f * f - 1.7 * f * S.cv[i]) * h; S.c[i] += S.cv[i] * h; }
      }
      S.busy = Math.hypot(...S.v) + 0.4 * Math.hypot(...S.o);   // how fast it's moving (for its motors' sound)
    };
    S.bones = (rise = 0) => {
      const T = chain(S.j, rise), W = pt(T[3], P3), R = qmat(S.q), H = [R[0] * SC, R[1] * SC, R[2] * SC, 0, R[3] * SC, R[4] * SC, R[5] * SC, 0, R[6] * SC, R[7] * SC, R[8] * SC, 0, 0, 0, 0, 1], q = pt(H, P3); for (let i = 0; i < 3; i++) H[12 + i] = W[i] - q[i];
      const out = [...T, H]; S.w = W; S.hand = H;
      for (let f = 0; f < 4; f++) { let M = H; for (let k = 0; k < 3; k++) { const [p, a, n] = dirs[f * 3 + k]; if (n) M = mul(M, about(p, n, S.c[14] * [-1, -.25, .45, 1][f])); M = mul(M, about(p, a, S.c[f * 3 + k])); out.push(M); } }
      let M = H; for (let k = 0; k < 2; k++) { const [p, a] = dirs[12 + k]; M = mul(M, about(p, a, S.c[12 + k])); out.push(M); }
      const o = new Float32Array(19 * 16); out.forEach((m, i) => o.set(m, i * 16)); return o;
    };
    return S;
  }
  // the can in the hand: its middle and how it lies there (u across the hand, the cap toward the thumb; turn: round its own length, so the paint goes where the palm faces)
  const GRIP = {u: .058, v: -.070, n: -.150, s: .186, turn: 0, lean: 0};
  function can(A, g) {
    const G = Object.assign({}, GRIP, g), c = Math.cos(G.turn), s = Math.sin(G.turn), U = [1, 0, 0], at = hp(G.u, G.v, G.n);
    // (the can stands along z, its nozzle looks along -y: z goes to -u; -y to the palm's side, -n, turned by turn toward the fingers, -v)
    const out = HN.map((v, i) => -(v * c + HV[i] * s)), Z = U.map(v => -v), Y = out.map(v => -v), X = cross(Y, Z), m = [...X.map(v => v * G.s), 0, ...Y.map(v => v * G.s), 0, ...Z.map(v => v * G.s), 0, ...at, 1];
    const M = mul(A.hand, m), nz = pt(M, [0, -.12, .86]), d = norm([-M[4], -M[5], -M[6]]); return {m: M, nozzle: nz, dir: d, up: norm([M[8], M[9], M[10]])};
  }

  // ---------- the spray-can arm on Home ----------
  // out: how far it has come in from the right (0 hidden, 1 there); aim: the elbow and the wrist; shake: the can's rattle; sway: the whole arm's drift
  const E1 = [.440, .10, .162], E2 = [-.215, .06, -.185], SK = 29;
  function spray(o = {}) {
    const a = Object.assign({out: 1, e1: 0, e2: 0, roll: 0, x: 0, z: 0, yaw: 0, at: [31.5, -4, 23]}, o), off = (1 - a.out) * 62;
    const c = Math.cos(a.yaw), s = Math.sin(a.yaw), M = [c * SK, s * SK, 0, 0, -s * SK, c * SK, 0, 0, 0, 0, SK, 0, a.at[0] + a.x + off, a.at[1], a.at[2] + a.z, 1], R = mul(M, about([1, .1, .16], [1, 0, 0], a.roll));
    const F = mul(R, about(E1, [0, 1, 0], a.e1)), H = mul(F, about(E2, [0, 1, 0], a.e2)), out = new Float32Array(19 * 16); [R, F, H].forEach((m, i) => out.set(m, i * 16)); return out;
  }
  return {arm, can, spray, reach, handTurn, HANDS, GRIP, flat, Z0, math: {dot, add, cross, norm, mul, pt, about, clamp, mix}};
})());
