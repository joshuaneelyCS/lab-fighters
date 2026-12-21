// The character rig: one skeleton for every hazmat robot in the game (the players, the DJ, the club's crowd, the home screen's),
// whatever its skin. The skeleton is the only thing that moves a character: an animation (js/anim.js, js/moves.js) says what the
// body should do in a pose's numbers, and solve() turns them into joints that always hold together. ANIMATION_GUIDE.md.
//   LFRig.JOINTS           the skeleton: each joint's name, its parent, where it is in the rest pose, its axes and its limits
//   LFRig.DEF              every number a pose has, at rest (a pose is a plain object with any of them; what it leaves out is at rest)
//   LFRig.solve(pose, o)   the pose put on the skeleton: {q, x} each joint's turn and place, plus where the hands and feet got to.
//                          Order: hips, spine, neck and head, legs (IK), collar bones, arms (IK), wrists, fingers. o.why: true also
//                          lists what had to be held back (limits, reach, clipping): issues
//   LFRig.palette(S)       a solved pose for the shaders: two vec4 a joint (a dual quaternion: turned and moved, never stretched),
//                          then the muscles and the squash. SKIN is the GLSL that reads it; SIZE how many vec4s
//   LFRig.bones(pose)      palette(solve(pose))
//   LFRig.check(pose)      what is wrong with a pose: [{kind: 'limit' | 'reach' | 'clip' | 'floor' | 'balance', part, by, says}]
//   LFRig.PROXIES          the simplified body (balls and capsules) that keeps hands, arms and legs out of each other
//   LFRig.place(S, joint, p) a rest-pose point carried along by a joint; matrix(S, joint): the same as a 4x4 (column-major)
// Units: the robot is 50 tall, z up, facing -y, so +x is its own left. Angles in radians. Plain script, no dependencies: it also
// runs in Node (tools/rig/*.mjs, tests/rig.test.mjs).
(G => {
  const PI = Math.PI, D2R = PI / 180, cl = (v, a, b) => v < a ? a : v > b ? b : v;
  // ---------- vectors and quaternions [x, y, z, w] ----------
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const sc = (a, k) => [a[0] * k, a[1] * k, a[2] * k], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const len = a => Math.hypot(a[0], a[1], a[2]), nrm = a => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const lerp3 = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  const perp = (v, n) => sub(v, sc(n, dot(v, n)));      // v without its part along the unit vector n
  const QI = [0, 0, 0, 1];
  const qm = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0],
    a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
  const qc = q => [-q[0], -q[1], -q[2], q[3]];
  const qa = (ax, an) => { const s = Math.sin(an / 2); return [ax[0] * s, ax[1] * s, ax[2] * s, Math.cos(an / 2)]; };   // a turn of an about the unit axis ax
  const qr = (q, v) => {                                // v turned by q
    const tx = 2 * (q[1] * v[2] - q[2] * v[1]), ty = 2 * (q[2] * v[0] - q[0] * v[2]), tz = 2 * (q[0] * v[1] - q[1] * v[0]);
    return [v[0] + q[3] * tx + q[1] * tz - q[2] * ty, v[1] + q[3] * ty + q[2] * tx - q[0] * tz, v[2] + q[3] * tz + q[0] * ty - q[1] * tx];
  };
  const qn = q => { const l = Math.hypot(q[0], q[1], q[2], q[3]) || 1; return [q[0] / l, q[1] / l, q[2] / l, q[3] / l]; };
  function qframe(X, Y, Z) {                            // the turn whose columns are the orthonormal X, Y, Z
    const t = X[0] + Y[1] + Z[2];
    if (t > 0) { const s = Math.sqrt(t + 1) * 2; return [(Y[2] - Z[1]) / s, (Z[0] - X[2]) / s, (X[1] - Y[0]) / s, s / 4]; }
    if (X[0] > Y[1] && X[0] > Z[2]) { const s = Math.sqrt(1 + X[0] - Y[1] - Z[2]) * 2; return [s / 4, (Y[0] + X[1]) / s, (Z[0] + X[2]) / s, (Y[2] - Z[1]) / s]; }
    if (Y[1] > Z[2]) { const s = Math.sqrt(1 + Y[1] - X[0] - Z[2]) * 2; return [(Y[0] + X[1]) / s, s / 4, (Z[1] + Y[2]) / s, (Z[0] - X[2]) / s]; }
    const s = Math.sqrt(1 + Z[2] - X[0] - Y[1]) * 2; return [(Z[0] + X[2]) / s, (Z[1] + Y[2]) / s, s / 4, (X[1] - Y[0]) / s];
  }
  // a joint's turn from its three numbers: a swing (bend about axis B, side about axis S: one turn about their mix, so no order
  // of axes and no gimbal lock) after a twist about the bone itself, T
  function swing(B, S, b, s) { const a = Math.hypot(b, s); return a < 1e-9 ? QI : qa([(B[0] * b + S[0] * s) / a, (B[1] * b + S[1] * s) / a, (B[2] * b + S[2] * s) / a], a); }
  const turn3 = (X, b, s, t) => { const q = swing(X.b, X.s, b, s); return t ? qm(q, qa(X.t, t)) : q; };
  const twistOf = (q, ax) => { const d = q[0] * ax[0] + q[1] * ax[1] + q[2] * ax[2]; let a = 2 * Math.atan2(d, q[3]); if (a > PI) a -= 2 * PI; if (a < -PI) a += 2 * PI; return a; };   // how far q turns about its own bone ax
  // held within [lo, hi], easing into the last part so nothing stops dead at a limit
  function soft(v, lo, hi) {
    const m = Math.min(0.14, (hi - lo) * 0.12);
    if (v > hi - m) return hi - m * Math.exp(-(v - hi + m) / m);
    if (v < lo + m) return lo + m * Math.exp((v - lo - m) / m);
    return v;
  }
  const sstep = (a, b, x) => { const t = cl((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };

  // ---------- the skeleton ----------
  // Where each joint is, measured from the model (the middle lines of its sleeves and legs, its seams at
  // the elbow, the cuffs and the knees, the collar the helmet sits in). The two sides are given apart: the model is not quite
  // symmetrical. grip is the middle of the glove: what a hand is aimed by.
  const MID = [1.05, -0.2];                             // the body's middle line (x, y)
  const AT = {
    pelvis: [1.05, -0.35, 17.6], spine: [1.05, -0.1, 20], chest: [1.0, 0.3, 22.8], neck: [0.5, 1.7, 28.2], head: [0.25, 2.05, 31.6],
    crown: [0.063, 2.239, 50.27],
    L: {clav: [2.7, 1.5, 26.4], shoulder: [7.1, 2.1, 25.5], elbow: [9.55, 2.3, 22.2], wrist: [11.8, 2.05, 18.75], grip: [12.6, 1.15, 14.9],
      hip: [4.65, 0.1, 17.4], knee: [6.3, 0.8, 11.7], ankle: [7.75, 1.9, 5.6], ball: [10.2, -2.1, 0], toe: [12.0, -5.8, 0], heel: [6.25, 5.9, 0]},
    R: {clav: [-0.6, 1.5, 26.4], shoulder: [-5.0, 2.1, 25.5], elbow: [-7.5, 2.3, 22.2], wrist: [-9.9, 2.05, 18.75], grip: [-10.75, 1.1, 14.85],
      hip: [-2.5, -0.75, 17.4], knee: [-4.8, 0, 11.7], ankle: [-7.0, 0.85, 5.6], ball: [-10.1, -3.05, 0], toe: [-12.2, -6.75, 0], heel: [-5.65, 4.55, 0]}
  };
  // the gloves' joints: knuckles (mcp), middle knuckles (pip), the thumb's root (cmc); the index finger apart from the other three
  const FINGERS = {
    L: {fing: [14.81, 1.883, 15.687], ftip: [12.168, 1.748, 13.225], index: [14.81, -0.713, 15.829], itip: [12.168, -0.848, 13.368], thumb: [10.54, -0.385, 16.332], thumbTip: [9.766, -1.165, 14.17]},
    R: {fing: [-12.935, 1.825, 15.609], ftip: [-10.293, 1.674, 13.148], index: [-12.935, -0.77, 15.769], itip: [-10.293, -0.921, 13.308], thumb: [-8.666, -0.439, 16.269], thumbTip: [-7.771, -1.254, 14.286]}
  };
  // limits in degrees, [least, most], for bend, side and twist (see AXES in the guide). The body's are shared out over two joints
  // each (spine and chest; neck and head), so a deep bend curves instead of creasing.
  const deg = o => { const r = {}; for (const k in o) r[k] = o[k].map(v => v * D2R); return r; };
  const LIMITS = {
    pelvis: deg({bend: [-40, 60], side: [-32, 32], twist: [-50, 50]}),
    spine: deg({bend: [-16, 26], side: [-16, 16], twist: [-22, 22]}), chest: deg({bend: [-18, 26], side: [-16, 16], twist: [-26, 26]}),
    neck: deg({bend: [-12, 13], side: [-10, 10], twist: [-22, 22]}), head: deg({bend: [-24, 24], side: [-20, 20], twist: [-58, 58]}),
    clav: deg({up: [-8, 32], fwd: [-18, 34]}), shoulder: deg({twist: [-108, 108]}), elbow: deg({bend: [0, 138]}),
    fore: deg({twist: [-88, 88]}), wrist: deg({bend: [-62, 68], side: [-26, 32]}),
    hip: deg({twist: [-55, 55]}), knee: deg({bend: [-2, 132]}), ankle: deg({bend: [-42, 55]})
  };
  const SHARE = {torso: [0.46, 0.54], look: [0.36, 0.64]};   // how a bend is shared: spine and chest, neck and head
  // the joints that move the mesh, in the palette's order (the mesh's bone numbers): tools/rig/skin.mjs paints the mesh to them.
  // shoulder and hip carry the limb's swing but none of its twist, upper and thigh all of it, so a sleeve twists along its length
  // instead of wringing at the armpit; cuff takes half of the forearm's turn, the hand all of it.
  const JOINTS = [];
  const joint = (name, par, at, o = {}) => JOINTS.push(Object.assign({name, parent: par, at, i: JOINTS.length}, o));
  const CENTRE = {b: [1, 0, 0], s: [0, 1, 0], t: [0, 0, 1]};   // bend forward, lean to its left, turn to its left
  joint('pelvis', null, AT.pelvis, {axes: CENTRE, limits: LIMITS.pelvis});
  joint('spine', 'pelvis', AT.spine, {axes: CENTRE, limits: LIMITS.spine});
  joint('chest', 'spine', AT.chest, {axes: CENTRE, limits: LIMITS.chest});
  joint('neck', 'chest', AT.neck, {axes: CENTRE, limits: LIMITS.neck});
  joint('head', 'neck', AT.head, {axes: CENTRE, limits: LIMITS.head});
  const FWD = [0, -1, 0], ARM = {}, LEG = {};
  for (const sd of ['L', 'R']) {
    const s = sd === 'L' ? 1 : -1, A = AT[sd], F = FINGERS[sd];
    // the arm: a, upper arm; h, the elbow's hinge (turning about it brings the forearm forward and up); t, the forearm's own line;
    // p, out of the palm; d, down the hand from the wrist; f, toward the thumb
    const a = sub(A.elbow, A.shoulder), fa = sub(A.wrist, A.elbow), hr = nrm(cross(a, FWD)), h = nrm(perp(hr, nrm(a))), t = nrm(fa);
    const d = nrm(sub(A.grip, A.wrist)), p = nrm(perp([-s * 0.878, 0, -0.478], d)), f = sc(nrm(cross(d, p)), -s);
    const th0 = nrm(sub(F.thumbTip, F.thumb));   // the way the thumb lies at rest
    ARM[sd] = {s, th: nrm(cross(th0, f)), thTurn: Math.acos(dot(th0, f)), a, e: fa, h, t, d, p, f, g: sub(A.grip, A.wrist), wb: nrm(cross(d, p)), ws: nrm(cross(d, f)), L1: len(a), L2: len(fa), D: len(sub(A.grip, A.shoulder)), clavUp: [0, -s, 0], clavFwd: [0, 0, -s]};
    // (and the way its elbow points as it hangs)
    { const g = nrm(sub(A.grip, A.shoulder)), y = nrm(cross(g, h)); ARM[sd].way = [s * y[0], -y[1], y[2]]; ARM[sd].fw0 = -g[1]; }
    // the leg: h, the knee's hinge (turning about it takes the shin back); k, the way the toes point
    const la = sub(A.knee, A.hip), le = sub(A.ankle, A.knee), k = nrm(sub(A.toe, A.heel)), lh = nrm(perp(cross(la, sc(k, -1)), nrm(la)));
    const lp = nrm(sub(A.ankle, A.hip)), y0 = nrm(cross(lp, lh)), way = nrm(perp(add(k, sc(FWD, 0.6)), lp));
    LEG[sd] = {s, fix: Math.atan2(dot(cross(way, y0), lp), dot(way, y0)), a: la, e: le, h: lh, k, t: nrm(la), pitch: nrm(cross(sc(k, -1), [0, 0, 1])), D: len(sub(A.ankle, A.hip)), least: len(add(la, qr(qa(lh, LIMITS.knee.bend[1]), le))), L1: len(la), L2: len(le)};   // (least: as near as the foot comes to the hip, the knee bent right up)
    joint('clav' + sd, 'chest', A.clav, {side: s, axes: {b: ARM[sd].clavUp, s: ARM[sd].clavFwd, t: [s, 0, 0]}, limits: LIMITS.clav});
    joint('shoulder' + sd, 'clav' + sd, A.shoulder, {side: s, axes: {b: h, s: nrm(cross(nrm(a), h)), t: nrm(a)}, limits: LIMITS.shoulder});
    joint('upper' + sd, 'clav' + sd, A.shoulder, {side: s, axes: {b: h, s: nrm(cross(nrm(a), h)), t: nrm(a)}});
    joint('fore' + sd, 'upper' + sd, A.elbow, {side: s, axes: {b: h, s: nrm(cross(t, h)), t}, limits: LIMITS.elbow});
    const cb = nrm(perp(ARM[sd].wb, t)), tt = nrm(perp(th0, ARM[sd].th));
    joint('cuff' + sd, 'fore' + sd, A.wrist, {side: s, axes: {b: cb, s: nrm(cross(t, cb)), t}, limits: LIMITS.fore});
    joint('hand' + sd, 'fore' + sd, A.wrist, {side: s, axes: {b: ARM[sd].wb, s: ARM[sd].ws, t: d}, limits: LIMITS.wrist});
    for (const n of ['fing', 'ftip', 'index', 'itip', 'thumb']) joint(n + sd, {ftip: 'fing', itip: 'index'}[n] ? {ftip: 'fing', itip: 'index'}[n] + sd : 'hand' + sd, F[n], {side: s, axes: {b: n === 'thumb' ? ARM[sd].th : sc(f, -s), s: n === 'thumb' ? nrm(cross(tt, ARM[sd].th)) : ARM[sd].ws, t: n === 'thumb' ? tt : d}});
  }
  for (const sd of ['L', 'R']) {
    const s = sd === 'L' ? 1 : -1, A = AT[sd], L = LEG[sd], ax = {b: L.h, s: nrm(cross(L.t, L.h)), t: L.t};
    joint('hip' + sd, 'pelvis', A.hip, {side: s, axes: ax, limits: LIMITS.hip});
    joint('thigh' + sd, 'pelvis', A.hip, {side: s, axes: ax});
    joint('shin' + sd, 'thigh' + sd, A.knee, {side: s, axes: ax, limits: LIMITS.knee});
    joint('foot' + sd, 'shin' + sd, A.ankle, {side: s, axes: {b: L.pitch, s: L.k, t: [0, 0, 1]}, limits: LIMITS.ankle});
    joint('toe' + sd, 'foot' + sd, [A.ball[0], A.ball[1], 0], {side: s, axes: {b: L.pitch, s: L.k, t: [0, 0, 1]}});
  }
  const NB = JOINTS.length, IX = {}, REST = JOINTS.map(j => j.at);
  for (const j of JOINTS) { IX[j.name] = j.i; j.p = j.parent == null ? -1 : IX[j.parent]; }

  // ---------- a pose: flat numbers (any it leaves out is at rest) ----------
  //   x y z yaw         where it stands (the middle of its feet), off the floor by z, turned yaw to its own left (0: facing the camera)
  //   pitch roll        the whole body tumbled about its middle, for flips (forward) and cartwheels (to its left)
  //   squash            stretched tall (+) or squashed flat (-), its volume kept: -0.15 to 0.15
  //   sx sy drop        the hips shifted to its own left, forward, and down; hb hs ht: the hips bent forward, leaned left, turned left
  //   cb cs ct          the upper body's bend, lean and turn, along the whole spine; nb ns nt: the head's, along neck and head
  //   lo lf lu          the left glove's middle: out from the body's middle, forward, up, as it would be standing at rest
  //   lsp lhp lhd       what the glove goes with instead of the chest: 0-1 the floor, the hips, the head
  //   lpo lpf lpu lpw   which way its elbow points (out, forward, up), and how much that counts over the natural way (0-1)
  //   lcu lcf           the shoulder shrugged up, brought forward (over what the arm brings by itself)
  //   lwt lwb lws       the forearm turned (+ palm down, - palm up: 0 is thumb up), the wrist bent toward the palm (- back), toward the thumb
  //   lqo lqf lqu lqw   or: the way the palm should face (out, forward, up) and how much; lko lkf lku lkw: the way the knuckles point
  //   lfc lix lth       the fingers' curl (+ a fist, - open), the index pointing (0-1), the thumb out (0-1); lmu: the upper arm's muscle swelled
  //   ro ... rmu        the same for the right arm
  //   Fo Ff Fu Fy Fp    the left foot moved out, forward, up from where it stands, its toes turned out, its heel raised (- its toes);
  //   Fk Fh             its knee swung out, and 0-1: the foot going with the hips instead of the floor (in the air); Go ... Gs the right
  //   Fs                0-1: the boot square on the end of its leg, as it is built, however the leg is thrown (a kick): Fp then bends its ankle from there
  //   bal               0-1: the hips moved by themselves to keep the weight over the feet; puff: the chest filled; glow: the visor's glow
  const DEF = {x: 0, y: 0, z: 0, yaw: 0, pitch: 0, roll: 0, squash: 0, drop: 0, sx: 0, sy: 0, hb: 0, hs: 0, ht: 0, cb: 0, cs: 0, ct: 0, nb: 0, ns: 0, nt: 0, bal: 0, puff: 0, glow: 0.1};
  for (const [k, sd] of [['l', 'L'], ['r', 'R']]) {
    const A = AT[sd], s = ARM[sd].s;
    Object.assign(DEF, {[k + 'o']: s * (A.grip[0] - MID[0]), [k + 'f']: MID[1] - A.grip[1], [k + 'u']: A.grip[2]});
    for (const n of ['sp', 'hp', 'hd', 'po', 'pf', 'pu', 'pw', 'cu', 'cf', 'wt', 'wb', 'ws', 'qo', 'qf', 'qu', 'qw', 'ko', 'kf', 'ku', 'kw', 'fc', 'ix', 'th', 'mu']) DEF[k + n] = 0;
  }
  for (const k of ['F', 'G']) for (const n of 'ofuypkhs') DEF[k + n] = 0;
  const KEYS = Object.keys(DEF);
  const full = p => Object.assign({}, DEF, p), isFull = p => { if (!p) return false; for (let i = 0; i < KEYS.length; i++) if (p[KEYS[i]] === undefined) return false; return true; };   // (each number looked for: a pose can have any few of them)
  const bodyPt = (s, o, f, u) => [MID[0] + s * o, MID[1] - f, u], bodyDir = (s, o, f, u) => [s * o, -f, u];

  // how far a forearm turns for a palm a round from where it lies: as near as it goes. A palm that faces almost the other way is as near
  // one way as the other, so there the forearm eases from its one end to its other rather than flipping over
  function turnTo(a, [lo, hi]) {
    const k = sstep(2.15, 3.05, a); if (a > 3.05) return lo;
    return k ? hi + (lo - hi) * k : cl(a, lo, hi);
  }
  // the mean, along a straight line from u to v, of a ramp that is 0 up to 0 and 1 from w on
  function rampMean(u, v, w) { const F = x => x <= 0 ? 0 : x >= w ? x - w / 2 : x * x / (2 * w); return Math.abs(u - v) < 1e-6 ? cl(u / w, 0, 1) : (F(u) - F(v)) / (u - v); }

  // ---------- two-bone IK ----------
  // a limb of two bones, a then e (as at rest), hinged about h (square to a): how far to bend it so its end is D from its root...
  function hinge(a, e, h, D, lo, hi) {
    const L1 = len(a), u = sc(a, 1 / L1), c = cross(h, u), ea = dot(e, u), ec = dot(e, c), r = Math.hypot(ea, ec) || 1e-6, E2 = dot(e, e);
    return cl(Math.acos(cl((D * D - L1 * L1 - E2) / (2 * L1 * r), -1, 1)) - Math.atan2(ec, ea), lo, hi);
  }
  // ...and then how to turn it so the end is at C from the root A, the hinge bulging toward pole
  function aim(a, e, h, b, dir, pole) {
    const p = nrm(add(a, qr(qa(h, b), e))), y0 = nrm(cross(p, h)), z0 = cross(p, y0);
    let y = perp(pole, dir); if (len(y) < 1e-4) y = perp(Math.abs(dir[2]) < 0.9 ? [0, 0, -1] : [0, 1, 0], dir);
    const y1 = nrm(y), z1 = cross(dir, y1);
    return qm(qframe(dir, y1, z1), qc(qframe(p, y0, z0)));
  }

  // ---------- the simplified body, for keeping parts out of each other ----------
  // Balls and capsules, each carried by a joint: [joint, from, to, radius] in the rest pose.
  const HC = [0.063, 2.239, 39.114], HR = 11.16;        // the helmet
  const PROXIES = {
    helmet: ['head', HC, HC, HR], visor: ['head', [-2.6, -5.6, 38.2], [2.8, -5.6, 38.2], 4.3],
    chest: ['chest', [-0.9, 0.6, 24.4], [3.0, 0.6, 24.4], 4.4], belly: ['spine', [-0.1, -0.2, 19.9], [2.2, -0.2, 19.9], 4.5]
  };
  for (const sd of ['L', 'R']) {
    const A = AT[sd], k = LEG[sd].k;
    PROXIES['thigh' + sd] = ['thigh' + sd, lerp3(A.hip, A.knee, 0.12), A.knee, 3.1];
    PROXIES['shin' + sd] = ['shin' + sd, A.knee, lerp3(A.knee, A.ankle, 0.8), 3.4];
    PROXIES['boot' + sd] = ['foot' + sd, add([A.heel[0], A.heel[1], 2.7], sc(k, 3)), add([A.toe[0], A.toe[1], 2.7], sc(k, -2)), 2.9];
    PROXIES['upper' + sd] = ['upper' + sd, lerp3(A.shoulder, A.elbow, 0.45), A.elbow, 2.2];
    PROXIES['fore' + sd] = ['fore' + sd, A.elbow, A.wrist, 2.3];
    PROXIES['hand' + sd] = ['hand' + sd, A.grip, A.grip, 2.7];
  }
  const PX = Object.entries(PROXIES).map(([name, [j, a, b, r]]) => ({name, j: IX[j], a, b, r}));
  const place = (S, j, p) => { const i = typeof j === 'number' ? j : IX[j]; return add(S.x[i], qr(S.q[i], sub(p, REST[i]))); };
  const segNear = (p, a, b) => { const d = sub(b, a), L = dot(d, d); return L < 1e-9 ? a : add(a, sc(d, cl(dot(sub(p, a), d) / L, 0, 1))); };
  function segseg(a, b, c, d) {                         // the nearest points of two segments
    const u = sub(b, a), v = sub(d, c), w = sub(a, c), A = dot(u, u), B = dot(u, v), C = dot(v, v), D = dot(u, w), E = dot(v, w), n = A * C - B * B;
    let s = n > 1e-9 ? cl((B * E - C * D) / n, 0, 1) : 0, t = C > 1e-9 ? cl((B * s + E) / C, 0, 1) : 0;
    s = A > 1e-9 ? cl((B * t - D) / A, 0, 1) : 0;
    return [add(a, sc(u, s)), add(c, sc(v, t))];
  }
  // a point of radius r moved out of the body parts given (world capsules [a, b, R]): softly, starting a little before it touches
  function pushOut(p, r, caps, soften = 0.5) {
    let q = p;
    for (let it = 0; it < 3; it++) for (const [a, b, R] of caps) {
      const c = segNear(q, a, b), v = sub(q, c), d = len(v), need = r + R, gap = d - need;
      if (gap >= soften) continue;
      const out = gap <= -soften ? -gap : (soften - gap) ** 2 / (4 * soften);   // 0 a little off it, easing into the whole overlap
      q = add(q, sc(d > 1e-4 ? sc(v, 1 / d) : [0, -1, 0], out));
    }
    return q;
  }

  // ---------- solving a pose ----------
  // which way an elbow points by itself: behind and out with the hand low, down and out with it in front, out to the side (and a
  // little down) with it raised; dir: from the shoulder to the hand, in the chest's frame (out, forward, up)
  function elbowWay(o, f, u, w = [0, -1, 0]) {          // w: with the arm hanging (ARM's own way: the rest pose's)
    const up = sstep(0.05, 0.75, u), fr = sstep(0.1, 0.8, f) * (1 - up);
    const a = [0.75, -0.25, -0.75], b = [0.95, -0.25, -0.35];
    const k = 1 - up - fr, v = [0, 1, 2].map(i => w[i] * k + a[i] * fr + b[i] * up);
    const bk = sstep(0.4, 0.85, -f), c0 = [0.9, 0.1, -0.5]; if (bk) for (let i = 0; i < 3; i++) v[i] += (c0[i] - v[i]) * bk;   // the hand behind its back: out to the side (behind would be along the arm)
    if (o < 0.1) { const c = sstep(0.1, -0.6, o); v[0] += 0.5 * c; v[1] += 0.2 * c; }   // reaching across itself: the elbow lifts out
    return v;
  }
  function solve(p0, o = {}) {
    const p = isFull(p0) ? p0 : full(p0), why = o.why ? [] : null;
    const q = new Array(NB), x = new Array(NB), S = {q, x, p, hand: {}, foot: {}, issues: why};
    const note = (kind, part, by, says) => { if (why) why.push({kind, part, by: +by.toFixed(3), says}); };
    const lim = (v, [lo, hi], part, what) => { if (why && (v > hi + 0.02 || v < lo - 0.02)) note('limit', part, v > hi ? v - hi : lo - v, `${part} ${what} ${Math.round(v / D2R)}° (${Math.round(lo / D2R)} to ${Math.round(hi / D2R)})`); return soft(v, lo, hi); };
    const carry = (i, par) => { x[i] = add(x[par], qr(q[par], sub(REST[i], REST[par]))); };
    // the root: where it stands, its turn, and the body's tumble about its middle
    const yawQ = qa([0, 0, 1], p.yaw), tum = p.pitch || p.roll ? qm(qa([1, 0, 0], p.pitch), qa([0, 1, 0], p.roll)) : null, rq = tum ? qm(yawQ, tum) : yawQ;
    const O = [MID[0], MID[1], 0], TP = [MID[0], MID[1], 22];
    const root = v => { let d = sub(v, O); if (tum) d = add(sub(TP, O), qr(tum, sub(v, TP))); return add([p.x, p.y, p.z], qr(yawQ, d)); };
    S.root = root; S.rq = rq;
    // the feet's goals on the floor, so the hips can come down to what the legs reach
    const feet = [['L', 'F', 1], ['R', 'G', -1]].map(([sd, k, s]) => {
      const A = AT[sd], L = LEG[sd], up = p[k + 'u'], pl = 1 - cl(up / 1.2, 0, 1), off = bodyDir(s, p[k + 'o'], p[k + 'f'], up);
      return {sd, k, s, A, L, pl, off, pitch: p[k + 'p'], yaw: s * p[k + 'y'], air: cl(p[k + 'h'], 0, 1), set: cl(p[k + 's'], 0, 1)};
    });
    const ankleGoal = (F, pitch) => {                    // the ankle for a foot standing there, turned, its heel raised about the ball (or its toes about the heel)
      const tq = qa([0, 0, 1], F.yaw), pq = pitch ? qm(tq, qa(F.L.pitch, pitch)) : tq, pv = pitch >= 0 ? F.A.ball : F.A.heel;
      const base = add(F.A.ankle, qr(tq, sub(pv, F.A.ankle)));   // (it turns about its ankle, flat)
      return {at: add(add(base, qr(pq, sub(F.A.ankle, pv))), F.off), fq: pq, tq};
    };
    // ---- the hips ----
    const hq = qm(rq, turn3(CENTRE, lim(p.hb, LIMITS.pelvis.bend, 'hips', 'bend'), lim(p.hs, LIMITS.pelvis.side, 'hips', 'lean'), lim(p.ht, LIMITS.pelvis.twist, 'hips', 'turn')));
    let hipAt = [AT.pelvis[0] + p.sx, AT.pelvis[1] - p.sy, AT.pelvis[2] - p.drop];
    const bal = cl(p.bal, 0, 1);
    if (bal) {                                           // the weight kept over the feet: roughly where the body's weight is, brought back over them
      const cb = p.hb + p.cb, cs = p.hs + p.cs, w = [hipAt[0] + 0.62 * 14 * Math.sin(cs), hipAt[1] - 0.62 * 14 * Math.sin(cb)];
      for (const F of feet) F.g = add(F.A.ankle, F.off);
      const a = feet[0], b = feet[1], ka = 0.5 + 0.5 * (a.pl - b.pl), mid = [0, 1].map(i => b.g[i] + (a.g[i] - b.g[i]) * ka);
      hipAt[0] += bal * (mid[0] - w[0] + 0.675 * (1 - Math.abs(2 * ka - 1))); hipAt[1] += bal * (mid[1] - w[1] - 1.725);   // (nothing at rest)
    }
    const hipOf = F => add(hipAt, qr(qm(qc(rq), hq), sub(F.A.hip, AT.pelvis)));   // in the root's frame
    let low = 0; const fly = sstep(0, 4, p.z);              // off the floor, a leg that can't reach its foot's place hangs: it doesn't pull the hips down
    for (const F of feet) {
      F.pitchUsed = F.pitch; F.goal = ankleGoal(F, F.pitch * (1 - F.set));
      if (F.air > 0.98) continue;
      const h = hipOf(F), R = F.L.D * 0.9999;
      const miss = g => { const r = Math.hypot(g.at[0] - h[0], g.at[1] - h[1]); return [h[2] - g.at[2] - Math.sqrt(Math.max(0, R * R - r * r)), r]; };
      let [need, r] = miss(F.goal);
      if (need > 0.3 && F.pl > 0 && F.pitch >= 0) {   // the back leg of a long stride comes up on its toes before the hips sink; a heel raised further than its leg reaches comes down
        const want = Math.min(0.6, (need - 0.3) * 0.2) * F.pl, up = F.pitch + want, dn = Math.max(0, F.pitch - want), by = up - dn > 1e-4 ? (miss(ankleGoal(F, dn))[0] - miss(ankleGoal(F, up))[0]) / (up - dn) : 0;
        F.pitchUsed = Math.max(0, F.pitch + want * cl(by / 1.5, -1, 1)); F.goal = ankleGoal(F, F.pitchUsed); [need, r] = miss(F.goal);
      }
      if (need > 0) low = Math.max(low, need * (1 - F.air) * (1 - fly) * sstep(0, 0.6, F.pl));   // (a foot on its way doesn't either)
      if (r > R && fly < 0.1 && F.pl > 0.5) note('reach', 'foot' + F.sd, r - R, `the ${F.sd === 'L' ? 'left' : 'right'} foot is ${(r - R).toFixed(1)} too far out for its leg`);
    }
    S.low = low; hipAt[2] -= low;
    if (!low) { let up = 0; for (const F of feet) { if (F.air > 0.98 || fly >= 1) continue; const h = hipOf(F), r = Math.hypot(F.goal.at[0] - h[0], F.goal.at[1] - h[1]); if (r < F.L.least) up = Math.max(up, (Math.sqrt(F.L.least ** 2 - r * r) - (h[2] - F.goal.at[2])) * F.pl * (1 - F.air) * (1 - fly)); } hipAt[2] += up; }   // nor lower than its knees fold
    q[0] = hq; x[0] = root(hipAt);
    if (why && low > 3) note('reach', 'hips', low, `the hips came down ${low.toFixed(1)} so the feet could stay planted`);
    // ---- spine, chest, neck, head ----
    const [ks, kc] = SHARE.torso, [kn, kh] = SHARE.look, sj = JOINTS[1], cj = JOINTS[2], nj = JOINTS[3], dj = JOINTS[4];
    const fk = (i, b, s, t) => { const P = JOINTS[i].p; q[i] = qm(q[P], turn3(CENTRE, b, s, t)); carry(i, P); };
    fk(1, lim(p.cb * ks, sj.limits.bend, 'spine', 'bend'), lim(p.cs * ks, sj.limits.side, 'spine', 'lean'), lim(p.ct * ks, sj.limits.twist, 'spine', 'turn'));
    fk(2, lim(p.cb * kc, cj.limits.bend, 'chest', 'bend'), lim(p.cs * kc, cj.limits.side, 'chest', 'lean'), lim(p.ct * kc, cj.limits.twist, 'chest', 'turn'));
    fk(3, lim(p.nb * kn, nj.limits.bend, 'neck', 'bend'), lim(p.ns * kn, nj.limits.side, 'neck', 'lean'), lim(p.nt * 0.28, nj.limits.twist, 'neck', 'turn'));
    fk(4, lim(p.nb * kh, dj.limits.bend, 'head', 'bend'), lim(p.ns * kh, dj.limits.side, 'head', 'lean'), lim(p.nt * 0.72, dj.limits.twist, 'head', 'turn'));
    // ---- legs ----
    for (const F of feet) {
      const {sd, s, A, L} = F, iH = IX['hip' + sd], iT = iH + 1, iS = iH + 2, iF = iH + 3, iO = iH + 4;
      const At = place(S, 0, A.hip);
      const part = (a, b, k) => { const n = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3] < 0 ? -k : k; return qn(a.map((v, i) => v * (1 - k) + b[i] * n)); };   // that much of the way from one turn to the other
      const solveLeg = () => {
        let C = root(F.goal.at), fq = qm(rq, F.goal.fq), tq = qm(rq, F.goal.tq);
        if (F.air) { const g = place(S, 0, add(A.ankle, F.off)), aq = qm(hq, F.goal.fq); C = lerp3(C, g, F.air); fq = part(fq, aq, F.air); tq = part(tq, qm(hq, F.goal.tq), F.air); }
        let v = sub(C, At), D0 = len(v), short = 0;
        if (D0 < L.least && Math.abs(v[2]) < L.least) { const r = Math.hypot(v[0], v[1]) || 1e-6, m = Math.sqrt(L.least ** 2 - v[2] ** 2); short = L.least - D0; v = [v[0] * m / r, v[1] * m / r, v[2]]; D0 = L.least; }   // nearer than the knee folds (the other leg holds the hips down): out along the floor, not through it
        const D = cl(D0, L.least, L.D * 0.9999), dir = nrm(v), b = hinge(L.a, L.e, L.h, D, LIMITS.knee.bend[0], LIMITS.knee.bend[1]);
        // the knee goes over the toes: between the way the foot points and the way the hips face, swung out by Fk
        const toe = qr(tq, L.k), hk = qr(hq, FWD), pole = qr(qa(dir, L.fix), qr(qa([0, 0, 1], s * p[F.k + 'k']), add(toe, sc(hk, 0.6))));
        const uq = aim(L.a, L.e, L.h, b, dir, pole);
        const sq = qm(uq, qa(L.h, b)); if (F.set) fq = part(fq, qm(sq, qa(L.pitch, F.pitch)), F.set);
        return {C: add(At, sc(dir, D)), fq, tq, uq, b, sq, over: D0 - D, short};
      };
      let R = solveLeg();
      // a shin leaned further over its foot than an ankle goes: the heel comes up (less and less as the foot lifts, or its toes do: it never lets go all at once)
      if (F.pl > 0.3 && F.air < 0.5 && F.pitch > -0.05) {
        const sh = nrm(qr(R.sq, L.e)), fwd = qr(R.fq, L.k), dorsi = Math.asin(cl(-dot(sh, fwd), -1, 1)) - Math.asin(cl(-dot(nrm(L.e), L.k), -1, 1)), most = -LIMITS.ankle.bend[0];
        if (dorsi > most) { F.pitchUsed += Math.min(0.75, (dorsi - most) * 1.15) * Math.min(F.pl, (F.pl - 0.3) * 3) * cl(1 + F.pitch / 0.05, 0, 1); F.goal = ankleGoal(F, F.pitchUsed); R = solveLeg(); }
      }
      if (why && R.over > 0.15 && fly < 0.1 && F.pl > 0.5) note('reach', 'foot' + sd, R.over, `the ${sd === 'L' ? 'left' : 'right'} leg is ${R.over.toFixed(1)} short of its foot`);
      if (why && R.short > 0.5 && fly < 0.1 && F.pl > 0.5) note('reach', 'foot' + sd, R.short, `the ${sd === 'L' ? 'left' : 'right'} foot is nearer its hip than the knee folds`);
      const rel = qm(qc(hq), R.uq), tw = twistOf(rel, L.t), lt = LIMITS.hip.twist;
      if (why && (tw > lt[1] || tw < lt[0])) note('limit', 'hip' + sd, Math.abs(tw) - lt[1], `the ${sd === 'L' ? 'left' : 'right'} thigh is twisted ${Math.round(tw / D2R)}°`);
      q[iH] = qm(R.uq, qa(L.t, -tw)); x[iH] = At; q[iT] = R.uq; x[iT] = At;
      q[iS] = R.sq; x[iS] = add(At, qr(R.uq, L.a)); q[iF] = R.fq; x[iF] = R.C;
      const room = Math.asin(cl((Math.max(0, F.off[2]) + Math.max(0, p.z)) / 4.3, 0, 1)), tb = (1 - F.air) * Math.max(0, F.pitchUsed - room) * (1 - sstep(1.65, 2.3, F.pitchUsed));   // a raised heel bends at the ball: the toes never go through the floor (a boot rolled right over, kneeling, lies on its instep, its toes straight)
      q[iO] = tb ? qm(R.fq, qa(L.pitch, -tb)) : R.fq; x[iO] = add(x[iF], qr(R.fq, sub(REST[iO], A.ankle)));
      S.foot[sd] = {at: R.C, bend: R.b, pitch: F.pitchUsed, over: R.over, planted: F.pl * (1 - F.air) * (p.z < 0.05 ? 1 : 0)};
    }
    // ---- arms ----
    const body = [PROXIES.helmet, PROXIES.visor, PROXIES.chest, PROXIES.belly, PROXIES.thighL, PROXIES.thighR].map(([j, a, b, r]) => [place(S, j, a), place(S, j, b), r]);
    const arms = [['L', 'l', 1], ['R', 'r', -1]].map(([sd, k, s]) => {
      const t = bodyPt(s, p[k + 'o'], p[k + 'f'], p[k + 'u']), wf = cl(p[k + 'sp'], 0, 1), wh = cl(p[k + 'hp'], 0, 1), wd = cl(p[k + 'hd'], 0, 1), sum = Math.max(1, wf + wh + wd), wc = Math.max(0, 1 - wf - wh - wd);
      const carryDir = v => { let r = sc(qr(q[2], v), wc); if (wf) r = add(r, sc(qr(rq, v), wf / sum)); if (wh) r = add(r, sc(qr(q[0], v), wh / sum)); if (wd) r = add(r, sc(qr(q[4], v), wd / sum)); return r; };
      let T = sc(place(S, 2, t), wc);
      if (wf) T = add(T, sc(root(t), wf / sum)); if (wh) T = add(T, sc(place(S, 0, t), wh / sum)); if (wd) T = add(T, sc(place(S, 4, t), wd / sum));
      const T0 = T; T = pushOut(T, 2.15, body);
      return {sd, k, s, T, T0, carryDir};
    });
    {                                                    // two hands at one place meet instead of passing through each other
      const [a, b] = arms, v = sub(a.T, b.T), d = len(v), min = 2.9;
      if (d < min) { const n = d > 0.05 ? sc(v, 1 / d) : nrm(qr(q[2], [1, 0, 0])), m = (min - d) / 2; a.T = add(a.T, sc(n, m)); b.T = add(b.T, sc(n, -m)); }
    }
    for (const H of arms) {
      const {sd, k, s} = H, A = AT[sd], L = ARM[sd], iC = IX['clav' + sd], iA = iC + 1, iU = iC + 2, iE = iC + 3, iW = iC + 4, iH = iC + 5;
      // the collar bone: it lifts as the arm goes up past the shoulder and comes forward as it reaches, as a real one does
      const v0 = qr(qc(q[2]), sub(H.T, place(S, 2, A.shoulder))), r0 = len(v0) || 1, el = Math.asin(cl(v0[2] / r0, -1, 1)), fw = -v0[1] / r0 - L.fw0, far = cl(r0 / L.D, 0, 1.1);
      const cu = lim(p[k + 'cu'] + 0.30 * Math.max(0, el + 0.45) * (0.45 + 0.55 * far), LIMITS.clav.up, 'shoulder' + sd, 'lift'), cf = lim(p[k + 'cf'] + (fw > 0 ? 0.3 : 0.2) * fw * far, LIMITS.clav.fwd, 'shoulder' + sd, 'forward');
      q[iC] = qm(q[2], swing(L.clavUp, L.clavFwd, cu, cf)); carry(iC, 2);
      const Sh = place(S, iC, A.shoulder);
      // the wrist's numbers: given, or worked out from the way the palm and the knuckles should face
      let wt = p[k + 'wt'], wb = p[k + 'wb'], ws = p[k + 'ws'];
      const qw = cl(p[k + 'qw'], 0, 1), kw = cl(p[k + 'kw'], 0, 1), palm = qw ? nrm(H.carryDir(bodyDir(s, p[k + 'qo'], p[k + 'qf'], p[k + 'qu']))) : null, knuck = kw ? nrm(H.carryDir(bodyDir(s, p[k + 'ko'], p[k + 'kf'], p[k + 'ku']))) : null;
      const pw = cl(p[k + 'pw'], 0, 1), given = pw ? bodyDir(s, p[k + 'po'], p[k + 'pf'], p[k + 'pu']) : null;
      const twL = LIMITS.fore.twist, wbL = LIMITS.wrist.bend, wsL = LIMITS.wrist.side;
      let R, wt0 = wt, wb0 = wb, ws0 = ws;
      const reach = () => {
        const cwt = soft(wt, twL[0], twL[1]), cwb = soft(wb, wbL[0], wbL[1]), cws = soft(ws, wsL[0], wsL[1]);
        const pr = qa(L.t, s * cwt), hl = qm(pr, swing(L.wb, L.ws, cwb, cws)), e = add(L.e, qr(hl, L.g));
        const v = sub(H.T, Sh), D0 = len(v), dir = D0 > 1e-4 ? sc(v, 1 / D0) : [0, -1, 0];
        const most = len(add(L.a, qr(qa(L.h, hinge(L.a, e, L.h, 99, 0, 3)), e))) * 0.999;
        const least = len(add(L.a, qr(qa(L.h, LIMITS.elbow.bend[1]), e))), D = cl(D0, least, most), b = hinge(L.a, e, L.h, D, LIMITS.elbow.bend[0], LIMITS.elbow.bend[1]);
        const cd = qr(qc(q[2]), dir), nat = elbowWay(s * cd[0], -cd[1], cd[2], L.way);
        let pole = qr(q[2], bodyDir(s, nat[0], nat[1], nat[2]));
        if (pw) { const g = H.carryDir(given); pole = pw > 0.999 ? g : add(sc(nrm(pole), 1 - pw), sc(nrm(g), pw)); }
        const uq = aim(L.a, e, L.h, b, dir, H.swivel ? qr(qa(dir, H.swivel), pole) : pole);
        return {uq, b, fq: qm(uq, qa(L.h, b)), pr, hl, dir, D, D0, cwt};
      };
      R = reach();
      for (let it = 0; it < 2 && (qw || kw); it++) {
        if (qw) {                                        // turn the forearm until the palm faces that way (as near as the forearm turns)
          const ax = qr(R.fq, L.t), n0 = perp(qr(R.fq, L.p), ax), n1 = perp(palm, ax), l1 = len(n1);
          wt = wt0 + (turnTo(Math.atan2(dot(cross(n0, n1), ax), dot(n0, n1)) * s, twL) - wt0) * qw * cl((l1 - 0.05) * 5, 0, 1);   // (a palm told to face along its own forearm: no turn gets it there)
        }
        if (kw) {                                        // and bend the wrist until the knuckles point that way
          const bq = qm(R.fq, qa(L.t, s * soft(wt, twL[0], twL[1]))), d = qr(bq, L.d), pn = qr(bq, L.p), f = qr(bq, L.f);
          wb = wb0 + (cl(Math.atan2(dot(knuck, pn), Math.max(0.05, dot(knuck, d))), wbL[0], wbL[1]) - wb0) * kw;
          ws = ws0 + (cl(Math.atan2(dot(knuck, f), Math.max(0.05, Math.hypot(dot(knuck, d), dot(knuck, pn)))), wsL[0], wsL[1]) - ws0) * kw;
        }
        R = reach();
      }
      // the elbow and forearm kept out of the body: the arm swings about the line from shoulder to hand until they clear it
      const dig = X => {
        const E = add(Sh, qr(X.uq, L.a)), W = add(E, qr(X.fq, L.e)); let m = 0;
        for (const [a, b, r] of body.slice(0, 4)) for (const [pt, pr] of [[E, 2.0], [lerp3(E, W, 0.55), 2.0], [W, 1.9]]) m = Math.max(m, pr + r - len(sub(pt, segNear(pt, a, b))));
        return m;
      };
      // How far it swings is measured, not searched for: the arm is tried at a few angles, and it goes as far as it was still in the
      // body on the way to where it first clears it (or, if it never does, to where it is in least). Summing that up, instead of
      // picking one of the angles tried, is what keeps it smooth: a little change in the pose is always a little change in the swing.
      const CLEAR = 0.47, SOFT = 0.16, STEP = 0.25, TRIES = 5;
      let d0 = dig(R);
      if (d0 > CLEAR) {
        const along = qr(R.uq, L.a), wide = dot(cross(R.dir, along), qr(q[2], [s, 0, 0])), sg = wide >= 0 ? 1 : -1;   // always the way that takes the elbow out from the body's middle: one rule, so it can't change its mind from one frame to the next
        const D = [d0]; for (let i = 1; i <= TRIES; i++) { H.swivel = sg * STEP * i; D.push(Math.min(D[i - 1], dig(reach()))); }
        const base = Math.max(CLEAR, D[TRIES]);
        let a = 0; for (let i = 0; i < TRIES; i++) a += STEP * rampMean(D[i] - base, D[i + 1] - base, SOFT);
        H.swivel = sg * a * sstep(0, 0.8, Math.abs(wide)); R = reach(); if (why) d0 = dig(R);   // (right under its own line, where one way turns into the other: not at all)
      }
      if (why) {
        lim(wt, twL, 'forearm' + sd, 'turn'); lim(wb, wbL, 'wrist' + sd, 'bend'); lim(ws, wsL, 'wrist' + sd, 'side');
        if (R.D0 - R.D > 1) note('reach', 'hand' + sd, R.D0 - R.D, `the ${sd === 'L' ? 'left' : 'right'} hand is ${(R.D0 - R.D).toFixed(1)} short: out of the arm's reach`);
        if (R.D - R.D0 > 1) note('reach', 'hand' + sd, R.D - R.D0, `the ${sd === 'L' ? 'left' : 'right'} hand is ${(R.D - R.D0).toFixed(1)} too near its own shoulder for the elbow to fold`);
        const mv = len(sub(H.T, H.T0)); if (mv > 1.5) note('clip', 'hand' + sd, mv, `the ${sd === 'L' ? 'left' : 'right'} hand was aimed ${mv.toFixed(1)} inside the body: moved out to its surface`);
        if (d0 > 1.7) note('clip', 'arm' + sd, d0, `the ${sd === 'L' ? 'left' : 'right'} arm is ${d0.toFixed(1)} into the body`);
      }
      const rel = qm(qc(q[iC]), R.uq), ax = nrm(L.a), tw = twistOf(rel, ax), lt = LIMITS.shoulder.twist;
      if (why && Math.abs(tw) > lt[1] + 0.05) note('limit', 'shoulder' + sd, Math.abs(tw) - lt[1], `the ${sd === 'L' ? 'left' : 'right'} upper arm is twisted ${Math.round(tw / D2R)}°`);
      q[iA] = qm(R.uq, qa(ax, -tw)); x[iA] = Sh; q[iU] = R.uq; x[iU] = Sh;
      q[iE] = R.fq; x[iE] = add(Sh, qr(R.uq, L.a)); const W = add(x[iE], qr(R.fq, L.e));
      q[iW] = qm(R.fq, qa(L.t, s * R.cwt * 0.55)); x[iW] = W; q[iH] = qm(R.fq, R.hl); x[iH] = W;
      // ---- fingers: curled about the knuckles (an index that points stays straight), the thumb swung out from the palm ----
      const fc = cl(p[k + 'fc'], -1, 1), ix = cl(p[k + 'ix'], 0, 1), th = cl(p[k + 'th'], -0.3, 1), fa = JOINTS[iH + 1].axes.b;
      const curl = (i, par, an) => { q[i] = qm(q[par], qa(fa, an)); carry(i, par); };
      curl(iH + 1, iH, fc); curl(iH + 2, iH + 1, fc * 1.1);
      curl(iH + 3, iH, fc * (1 - ix) - POINTS.up * ix); curl(iH + 4, iH + 3, fc * 1.1 * (1 - ix));
      q[iH + 5] = qm(q[iH], qa(L.th, L.thTurn * th)); carry(iH + 5, iH); if (th > 0) x[iH + 5] = add(x[iH + 5], qr(q[iH], sc(L.f, 0.9 * th)));   // (its root comes up out of the palm with it, as a thumb's does)
      S.hand[sd] = {at: add(W, qr(q[iH], L.g)), want: H.T0, elbow: x[iE], wrist: W, bend: R.b, palm: qr(q[iH], L.p), knuckles: qr(q[iH], L.d), reach: R.D / L.D, off: R.D0 - R.D};
    }
    return S;
  }

  // ---------- for the shaders ----------
  // A palette: per joint a dual quaternion (its turn, then half its move times its turn), then [chest, left arm, right arm muscles,
  // squash], then the floor point it squashes toward. A vertex follows up to four joints. Dual quaternions turn and move but cannot
  // stretch or shrink, so a bent elbow keeps its thickness and a twisted wrist doesn't wring out like a wrapper. Alone they round a
  // deep bend out into a ball, where the usual straight average caves it in: CREASE of the average is mixed in, and the two faults
  // cancel (the corrective for elbows and knees).
  const CREASE = 0.45;
  // A finger that points. The gloves were modelled closed, their fingers grown together at the sides: an index finger only turned
  // straight drags a web of the next finger's skin out with it, and its tip stays bent. So as it points (lix, rix) its points are laid onto
  // a clean finger: round, straight, a little narrower at its round tip, riding on the index joint. What joins it to the next finger is
  // drawn in to its knuckle, and lets go of it. len, r: its length from the knuckle, how thick it is there and at its tip (model units);
  // up: how far it turns up out of the fist to be in line with the back of the hand
  const POINTS = {len: 3.9, r: [1.3, 1.14], up: 1.06, L: null, R: null};
  for (const sd of ['L', 'R']) { const F = FINGERS[sd], u = nrm(sub(F.itip, F.index)), f = nrm(perp(ARM[sd].f, u)); POINTS[sd] = {at: add(F.index, sc(f, 0.2)), u, f, i: IX['index' + sd], t: IX['itip' + sd], n: sd === 'L' ? 0 : 1}; }
  const SIZE = NB * 2 + 2;
  function palette(S, out) {
    const o = out || new Float32Array(SIZE * 4), p = S.p;
    for (let i = 0; i < NB; i++) {
      const a = S.q[i], r = qr(a, REST[i]), X = S.x[i], t0 = X[0] - r[0], t1 = X[1] - r[1], t2 = X[2] - r[2], k = i * 8;
      o[k] = a[0]; o[k + 1] = a[1]; o[k + 2] = a[2]; o[k + 3] = a[3];
      o[k + 4] = 0.5 * (t0 * a[3] + t1 * a[2] - t2 * a[1]); o[k + 5] = 0.5 * (t1 * a[3] + t2 * a[0] - t0 * a[2]);
      o[k + 6] = 0.5 * (t2 * a[3] + t0 * a[1] - t1 * a[0]); o[k + 7] = -0.5 * (t0 * a[0] + t1 * a[1] + t2 * a[2]);
    }
    const k = NB * 8; o[k] = p.puff * 0.5; o[k + 1] = p.lmu * 0.75; o[k + 2] = p.rmu * 0.75; o[k + 3] = cl(p.squash, -0.3, 0.3);
    o[k + 4] = p.x; o[k + 5] = p.y; o[k + 6] = p.z; o[k + 7] = Math.round(cl(p.lix, 0, 1) * 255) + 256 * Math.round(cl(p.rix, 0, 1) * 255);   // (how far each index finger points, two in one number)
    return o;
  }
  const bones = p => palette(solve(p));
  const SKIN = `
uniform vec4 uB[${SIZE}];
attribute vec4 aB; attribute vec4 aW;
vec4 lfQ; vec3 lfK;                     // after lfSkin: how this vertex was turned, and the whole figure's squash (for its tangent: lfAlong)
vec3 lfTurn(vec4 q, vec3 v) { return v + 2.0 * cross(q.xyz, cross(q.xyz, v) + q.w * v); }
vec3 lfMove(vec4 q, vec4 d) { return 2.0 * (q.w * d.xyz - d.w * q.xyz + cross(q.xyz, d.xyz)); }
void lfBone(float b, float w, vec4 q0, vec3 p, inout vec4 qr, inout vec4 qd, inout vec3 pl) {
  int i = int(b + 0.5) * 2; vec4 r = uB[i], d = uB[i + 1];
  pl += (lfTurn(r, p) + lfMove(r, d)) * w;
  if (dot(r, q0) < 0.0) w = -w;
  qr += r * w; qd += d * w;
}
float lfIs(vec4 b, float j) { return dot(step(abs(b - vec4(j)), vec4(0.5)), aW); }
void lfPoint(float on, float i, float t, vec3 at, vec3 u, vec3 f3, inout vec4 w, inout float k, inout vec3 v, inout vec3 m, inout float j) {
  vec4 f = step(abs(aB - vec4(i)), vec4(0.5)) + step(abs(aB - vec4(t)), vec4(0.5)); float s = dot(f, aW); if (on <= 0.0 || s <= 0.0) return;
  w *= vec4(1.0) - f * on * 0.999; w /= dot(w, vec4(1.0));
  float a = clamp(dot(v - at, u), 0.0, ${POINTS.len.toFixed(2)}) * smoothstep(0.35, 0.8, s) * smoothstep(-1.12, -0.5, dot(v - at, f3)); vec3 c = at + u * a, d = v - at - u * dot(v - at, u) + u * (a < ${POINTS.len.toFixed(2)} - 0.001 ? min(0.0, dot(v - at, u)) : dot(v - at, u) - a);
  m = normalize(d + m * 0.15); v = c + m * mix(${POINTS.r[0].toFixed(2)}, ${POINTS.r[1].toFixed(2)}, a / ${POINTS.len.toFixed(2)}); k = on * smoothstep(0.32, 0.5, s); j = i;
}
void lfSkin(inout vec3 p, inout vec3 n) {
  vec4 m = uB[${NB * 2}], at = uB[${NB * 2 + 1}];
  p += n * (m.x * (lfIs(aB, ${IX.spine}.0) * 0.8 + lfIs(aB, ${IX.chest}.0)) + m.y * lfIs(aB, ${IX.upperL}.0) + m.z * lfIs(aB, ${IX.upperR}.0));
  vec4 W = aW; float ky = 0.0, kj = 0.0; vec3 kp = p, kn = n;
  if (at.w > 0.5) { float r = floor(at.w / 256.0 + 0.001); lfPoint((at.w - r * 256.0) / 255.0, ${POINTS.L.i}.0, ${POINTS.L.t}.0, vec3(${POINTS.L.at.map(x => x.toFixed(4)).join()}), vec3(${POINTS.L.u.map(x => x.toFixed(4)).join()}), vec3(${POINTS.L.f.map(x => x.toFixed(4)).join()}), W, ky, kp, kn, kj); lfPoint(r / 255.0, ${POINTS.R.i}.0, ${POINTS.R.t}.0, vec3(${POINTS.R.at.map(x => x.toFixed(4)).join()}), vec3(${POINTS.R.u.map(x => x.toFixed(4)).join()}), vec3(${POINTS.R.f.map(x => x.toFixed(4)).join()}), W, ky, kp, kn, kj); }
  vec4 q0 = uB[int(aB.x + 0.5) * 2], qr = vec4(0.0), qd = vec4(0.0); vec3 pl = vec3(0.0);
  lfBone(aB.x, W.x, q0, p, qr, qd, pl); lfBone(aB.y, W.y, q0, p, qr, qd, pl); lfBone(aB.z, W.z, q0, p, qr, qd, pl); lfBone(aB.w, W.w, q0, p, qr, qd, pl);
  float l = 1.0 / length(qr); qr *= l; qd *= l; lfQ = qr;
  p = mix(lfTurn(qr, p) + lfMove(qr, qd), pl, ${CREASE.toFixed(2)});
  n = lfTurn(qr, n);
  if (ky > 0.0) { vec4 r = uB[int(kj + 0.5) * 2], d = uB[int(kj + 0.5) * 2 + 1]; p = mix(p, lfTurn(r, kp) + lfMove(r, d), ky); n = normalize(mix(n, lfTurn(r, kn), ky)); if (ky > 0.5) lfQ = r; }
  float s = 1.0 + m.w; vec3 k = vec3(1.0 / sqrt(s), 1.0 / sqrt(s), s);
  p = at.xyz + (p - at.xyz) * k; n /= k; lfK = k;
}
vec3 lfAlong(vec3 t) { return lfTurn(lfQ, t) * lfK; }
vec3 lfCarry(int j, vec3 p) {           // a rest-pose point carried along by joint j (the helmet's middle, for the shadow it casts)
  vec4 m = uB[${NB * 2}], at = uB[${NB * 2 + 1}]; p = lfTurn(uB[j * 2], p) + lfMove(uB[j * 2], uB[j * 2 + 1]);
  float s = 1.0 + m.w; return at.xyz + (p - at.xyz) * vec3(1.0 / sqrt(s), 1.0 / sqrt(s), s);
}`;
  // the same in JavaScript, a vertex at a time (the tests and the tools measure the skinned mesh with it): v a rest-pose point, its
  // joints bi and their weights w
  function skin(pal, v, bi, w) {
    const both = pal[NB * 8 + 7]; let K = 0, kp = null, kj = 0;
    if (both) for (const P of [POINTS.L, POINTS.R]) {   // (lfPoint's: a finger that points)
      const on = (P.n ? Math.floor(both / 256) : both % 256) / 255, f = [0, 1, 2, 3].map(j => bi[j] === P.i || bi[j] === P.t), s = f.reduce((a, x, j) => a + (x ? w[j] : 0), 0); if (!on || !s) continue;
      const W = [0, 1, 2, 3].map(j => w[j] * (f[j] ? 1 - on * 0.999 : 1)), sum = W[0] + W[1] + W[2] + W[3], x = sub(v, P.at), al = dot(x, P.u), a = cl(al, 0, POINTS.len) * sstep(0.35, 0.8, s) * sstep(-1.12, -0.5, dot(x, P.f));
      w = W.map(y => y / sum); kp = add(add(P.at, sc(P.u, a)), sc(nrm(add(sub(x, sc(P.u, al)), sc(P.u, a < POINTS.len - 0.001 ? Math.min(0, al) : al - a))), POINTS.r[0] + (POINTS.r[1] - POINTS.r[0]) * a / POINTS.len)); K = on * sstep(0.32, 0.5, s); kj = P.i * 8;
    }
    const p = skinned(pal, v, bi, w); if (!K) return p;
    const b = [pal[kj], pal[kj + 1], pal[kj + 2], pal[kj + 3]], e = [pal[kj + 4], pal[kj + 5], pal[kj + 6]], m = cross(b, e), u = qr(b, kp);
    return lerp3(p, [0, 1, 2].map(i => u[i] + 2 * (b[3] * e[i] - pal[kj + 7] * b[i] + m[i])), K);
  }
  function skinned(pal, v, bi, w) {
    let l0 = 0, l1 = 0, l2 = 0, a0 = 0, a1 = 0, a2 = 0, a3 = 0, d0 = 0, d1 = 0, d2 = 0, d3 = 0; const f = bi[0] * 8;
    for (let j = 0; j < 4; j++) {
      if (!w[j]) continue;
      const k = bi[j] * 8, b = [pal[k], pal[k + 1], pal[k + 2], pal[k + 3]], e = [pal[k + 4], pal[k + 5], pal[k + 6]], m = cross(b, e), u = qr(b, v);
      l0 += w[j] * (u[0] + 2 * (b[3] * e[0] - pal[k + 7] * b[0] + m[0])); l1 += w[j] * (u[1] + 2 * (b[3] * e[1] - pal[k + 7] * b[1] + m[1])); l2 += w[j] * (u[2] + 2 * (b[3] * e[2] - pal[k + 7] * b[2] + m[2]));
      const s = pal[k] * pal[f] + pal[k + 1] * pal[f + 1] + pal[k + 2] * pal[f + 2] + pal[k + 3] * pal[f + 3] < 0 ? -w[j] : w[j];
      a0 += pal[k] * s; a1 += pal[k + 1] * s; a2 += pal[k + 2] * s; a3 += pal[k + 3] * s; d0 += pal[k + 4] * s; d1 += pal[k + 5] * s; d2 += pal[k + 6] * s; d3 += pal[k + 7] * s;
    }
    const l = 1 / Math.hypot(a0, a1, a2, a3), q = [a0 * l, a1 * l, a2 * l, a3 * l], d = [d0 * l, d1 * l, d2 * l], dw = d3 * l, c = cross(q, d), r = qr(q, v);
    return lerp3([r[0] + 2 * (q[3] * d[0] - dw * q[0] + c[0]), r[1] + 2 * (q[3] * d[1] - dw * q[1] + c[1]), r[2] + 2 * (q[3] * d[2] - dw * q[2] + c[2])], [l0, l1, l2], CREASE);
  }
  function matrix(S, j) {                                // a joint's move from rest, as a 4x4 (for a thing it wears: the DJ's headphones)
    const i = typeof j === 'number' ? j : IX[j], X = qr(S.q[i], [1, 0, 0]), Y = qr(S.q[i], [0, 1, 0]), Z = qr(S.q[i], [0, 0, 1]), t = sub(S.x[i], qr(S.q[i], REST[i]));
    return [X[0], X[1], X[2], 0, Y[0], Y[1], Y[2], 0, Z[0], Z[1], Z[2], 0, t[0], t[1], t[2], 1];
  }
  function matrixOf(pal, i) {                            // the same from a palette
    const k = i * 8, a = [pal[k], pal[k + 1], pal[k + 2], pal[k + 3]], d = [pal[k + 4], pal[k + 5], pal[k + 6]], dw = pal[k + 7], c = cross(a, d);
    const X = qr(a, [1, 0, 0]), Y = qr(a, [0, 1, 0]), Z = qr(a, [0, 0, 1]), t = [0, 1, 2].map(n => 2 * (a[3] * d[n] - dw * a[n] + c[n]));
    return [X[0], X[1], X[2], 0, Y[0], Y[1], Y[2], 0, Z[0], Z[1], Z[2], 0, t[0], t[1], t[2], 1];
  }

  // ---------- checking a pose ----------
  // Pairs of body parts that should not be inside each other, and how deep they may sit before it shows (touching hands, a hand on
  // a hip or crossed arms press in a little).
  const PAIRS = [];
  for (const a of ['L', 'R']) {
    const b = a === 'L' ? 'R' : 'L';
    for (const [m, n, ok] of [['hand' + a, 'helmet', 0.9], ['fore' + a, 'helmet', 0.9], ['upper' + a, 'helmet', 1.3], ['hand' + a, 'chest', 1.2], ['hand' + a, 'belly', 1.2], ['fore' + a, 'chest', 1.5], ['fore' + a, 'belly', 1.5],
      ['hand' + a, 'thigh' + a, 1.4], ['hand' + a, 'thigh' + b, 1.4], ['hand' + a, 'shin' + a, 1.4], ['thigh' + a, 'belly', 3.6]]) PAIRS.push([m, n, ok]);
  }
  PAIRS.push(['handL', 'handR', 2.7], ['foreL', 'foreR', 1.9], ['handL', 'foreR', 2.2], ['handR', 'foreL', 2.2], ['shinL', 'shinR', 1.2], ['bootL', 'bootR', 1.0], ['shinL', 'bootR', 1.2], ['shinR', 'bootL', 1.2]);
  function overlaps(S) {                                 // how deep each pair sits in each other past what it may: [{a, b, by}]
    const W = {}, out = [];
    for (const P of PX) W[P.name] = [place(S, P.j, P.a), place(S, P.j, P.b), P.r];
    for (const [m, n, ok] of PAIRS) { const A = W[m], B = W[n], [u, v] = segseg(A[0], A[1], B[0], B[1]), by = A[2] + B[2] - len(sub(u, v)) - ok; if (by > 0.05) out.push({a: m, b: n, by: +by.toFixed(2)}); }
    return out;
  }
  // where the body's weight is (its parts' middles by what they weigh), and how far it is outside the feet it stands on (0: over them)
  const MASS = [['head', HC, 0.26], ['chest', [1, 0.5, 25], 0.28], ['pelvis', [1, -0.2, 18.5], 0.2], ['handL', AT.L.grip, 0.035], ['handR', AT.R.grip, 0.035], ['shinL', AT.L.knee, 0.05], ['shinR', AT.R.knee, 0.05], ['footL', [8.8, 0.8, 2], 0.045], ['footR', [-8.5, -0.3, 2], 0.045]];
  function balance(S) {
    const c = [0, 0, 0]; for (const [j, p, m] of MASS) { const w = place(S, j, p); c[0] += w[0] * m; c[1] += w[1] * m; c[2] += w[2] * m; }
    const pts = [];
    for (const sd of ['L', 'R']) if (S.foot[sd].planted > 0.5) for (const n of S.foot[sd].pitch > 0.25 ? ['ball', 'toe'] : ['heel', 'toe', 'ball']) pts.push(place(S, 'foot' + sd, AT[sd][n]));
    for (const sd of ['L', 'R']) { if (S.hand[sd].at[2] < 4.2) pts.push(S.hand[sd].at); const k = S.x[IX['shin' + sd]]; if (k[2] < 4.6) pts.push(k); }   // on its hands and knees, those hold it up too
    if (!pts.length) return {at: c, off: 0};
    let off = 1e9;                                       // outside the line (or patch) between the soles, widened by half a boot
    for (let i = 0; i < pts.length; i++) for (let j = i; j < pts.length; j++) { const a = [pts[i][0], pts[i][1], 0], b = [pts[j][0], pts[j][1], 0]; off = Math.min(off, len(sub([c[0], c[1], 0], segNear([c[0], c[1], 0], a, b)))); }
    return {at: c, off: Math.max(0, off - 4.2)};
  }
  function check(p) {
    const S = solve(p, {why: true}), out = S.issues.slice();
    for (const o of overlaps(S)) if (o.by > 0.35) out.push({kind: 'clip', part: o.a, with: o.b, by: o.by, says: `${o.a} is ${o.by} into ${o.b}`});
    for (const sd of ['L', 'R']) for (const n of ['ball', 'heel', 'toe']) { const z = place(S, n === 'heel' ? 'foot' + sd : 'toe' + sd, AT[sd][n])[2]; if (z < -0.35 && Math.abs(Math.sin(S.p.pitch / 2)) < 0.01 && Math.abs(Math.sin(S.p.roll / 2)) < 0.01) { out.push({kind: 'floor', part: 'foot' + sd, by: +(-z).toFixed(2), says: `the ${sd === 'L' ? 'left' : 'right'} ${n} is ${(-z).toFixed(1)} under the floor`}); break; } }
    const B = balance(S); if (B.off > 1.5) out.push({kind: 'balance', part: 'body', by: +B.off.toFixed(2), says: `its weight is ${B.off.toFixed(1)} outside its feet`});
    return out;
  }
  // where a solved pose's parts are, for cameras and effects (js/cine.js): the middle of its helmet, visor, chest, hips, gloves, boots
  function parts(S) {
    return {root: [S.p.x, S.p.y, 0], head: place(S, 'head', HC), visor: place(S, 'head', [HC[0], HC[1] - HR * 0.95, HC[2] - 1.5]), chest: place(S, 'chest', [MID[0], MID[1], 23.5]), pelvis: place(S, 'pelvis', AT.pelvis),
      handL: S.hand.L.at, handR: S.hand.R.at, footL: place(S, 'footL', [8.8, 0.8, 1.2]), footR: place(S, 'footR', [-8.5, -0.3, 1.2]), top: place(S, 'head', [HC[0], HC[1], HC[2] + HR])};
  }

  G.LFRig = {VERSION: 2, JOINTS, IX, NB, AT, FINGERS, MID, LIMITS, DEF, KEYS, PROXIES, PAIRS, SIZE, SKIN, ARM, LEG, HEAD: {c: HC, r: HR},
    full, solve, palette, bones, skin, place, matrix, matrixOf, check, overlaps, balance, parts, bodyPt, bodyDir, elbowWay, soft,
    M: {sub, add, sc, dot, cross, len, nrm, lerp3, perp, qm, qc, qa, qr, qn, swing, twistOf, qframe, segNear, segseg, sstep, cl}};
})(typeof window !== 'undefined' ? window : globalThis);
