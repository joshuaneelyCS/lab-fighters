// The player's avatar: the hazmat-suited robot of the home screen (LUMENBOT: the user's Meshy "Lumen Bot", made by
// tools/blender/lumen_bot.py), here with its whole skeleton (pelvis, chest, head, upper and lower arms, thighs, shins,
// feet, and in each glove a wrist, fingers, an index finger and a thumb: tools/hand_rig.py) so it can act: the close-ups on the versus screen when a ranked match is found, and after the match the winner's
// celebration while the other one applauds. Hands and feet are placed by two-bone IK (where the hand or foot goes, and
// which way the elbow or knee points), so feet stay planted and hands meet when they clap. Lit like the home robot (its
// matcaps), with each player's visor colour and a rim light.
//   LFAvatar.ok                  the mesh is here and this browser can unpack it (without it the screens look as before)
//   LFAvatar.load()              unpacks the mesh once (a promise); stage() waits for it by itself
//   LFAvatar.stage(canvas)       a renderer on that canvas: {draw(scene), ready, destroy()}; null without WebGL
//   LFAvatar.pose(move, t)       a move's pose t seconds in (a celebration, the intro moves, the applause)
//   LFAvatar.CELEBRATIONS        what a winner can do, [{id, name}]; yours is LFProgress.pro.cele
//   LFAvatar.suit(skinId)        a figure's suit for one of LF_CONFIG.skins (null: the robot's own white); LFAvatar.SUIT its shader
//   LFAvatar.bones(pose), FS     a pose's bone matrices and the robot's look, for the 3D arena (js/arena3d.js), where each player's
//                                robot stands on its platform: the same mesh, skeleton and look, in the match's own scene
//   LFAvatar.dj(since, e)        the DJ's pose, rocking out to the match's music (since: beats since its drop; e: how loud now)
//   LFAvatar.act(base, kind, t, o), actLen(kind), ACTS
//                                a robot on its platform acting out a card its player casts (a gesture over its own pose, eased
//                                in and out), how long it lasts, and the gestures' names; blend(a, b, k) from one pose to another
//   LFAvatar.joints(pose)        where a posed robot's head, chest, pelvis, hands and feet are (model units): cameras that follow it
//   LFAvatar.project(cam, rect, W, H, p)
//                                a point's place on a canvas W x H px seen by cam framing rect: [x, y, depth] (js/cine.js's effects)
//   LFAvatar.addMove(id, f), KIT  a move from outside (f(t) gives its pose t s in: js/cine-wins.js), and the helpers moves are written
//                                with (seq, mix, plus, both, hop, bump, walk, EASE)
// Moves are written here by hand, or come from motion capture (js/dances.js, made by tools/dance_clip.py).
// A scene: {views: [{rect, mask, cam: {eye, at, fov, roll}, ground, floor, figs: [{pose, tint, suit, rim, flash, shadow}]}]}, rect and
// mask in fractions of the canvas (x right, y down): the camera frames rect (its centre and height), mask (a polygon)
// clips the view. ground: {img (a square canvas, power-of-two sided, sent to the GPU once), r (its half-size, model units),
// at [x, y], fade (where its edge starts fading, 0..1 of r), a (how opaque), tint [r, g, b]}: a painted floor under everything. Model units: the robot is 50 tall, Z up, facing -Y; +X is its own left (your right, facing it).
window.LFAvatar = (() => {
  const LB = typeof LUMENBOT !== 'undefined' ? LUMENBOT : null, M = LB && LB.meta, B = M && M.bones;
  // (headless test browsers draw WebGL in software, slowly: there it waits for ?av, as the 3D arena waits for ?a3)
  const ok = !!(B && typeof DecompressionStream !== 'undefined') && !(navigator.webdriver && !/[?&]av\b/.test(location.search));
  const NB = B ? B.length : 0, BI = {};
  if (B) B.forEach((b, i) => { BI[b.name] = i; });

  // ---------- vectors and 4x4 matrices (column-major) ----------
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], add = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const sc = (a, k) => [a[0] * k, a[1] * k, a[2] * k], dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
  const cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const len = a => Math.hypot(a[0], a[1], a[2]), nrm = a => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const lerp3 = (a, b, k) => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
  const mul = (a, b) => { const o = new Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; };
  const all = (...ms) => ms.reduce(mul);
  const I = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
  const T = (x, y, z) => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1];
  const Tv = v => T(v[0], v[1], v[2]), Tn = v => T(-v[0], -v[1], -v[2]);
  const Rx = a => { const c = Math.cos(a), s = Math.sin(a); return [1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]; };
  const Ry = a => { const c = Math.cos(a), s = Math.sin(a); return [c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]; };
  const Rz = a => { const c = Math.cos(a), s = Math.sin(a); return [c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]; };
  const E = (a, b, c) => all(Rz(c), Ry(b), Rx(a));   // bend forward a, lean to its own left b, turn to its own left c
  const at = (m, p) => [0, 1, 2].map(r => m[r] * p[0] + m[4 + r] * p[1] + m[8 + r] * p[2] + m[12 + r]);
  const dir = (m, v) => [0, 1, 2].map(r => m[r] * v[0] + m[4 + r] * v[1] + m[8 + r] * v[2]);
  const about = (p, m) => all(Tv(p), m, Tn(p));
  function axisAng(ax, an) {
    const [x, y, z] = nrm(ax), c = Math.cos(an), s = Math.sin(an), t = 1 - c;
    return [t * x * x + c, t * x * y + s * z, t * x * z - s * y, 0, t * x * y - s * z, t * y * y + c, t * y * z + s * x, 0, t * x * z + s * y, t * y * z - s * x, t * z * z + c, 0, 0, 0, 0, 1];
  }
  function fromTo(a, b) {              // the smallest turn taking direction a to direction b
    const an = nrm(a), bn = nrm(b), ax = cross(an, bn), s = len(ax), c = dot(an, bn);
    if (s < 1e-7) { if (c > 0) return I; const p = Math.abs(an[0]) < 0.9 ? [1, 0, 0] : [0, 1, 0]; return axisAng(cross(an, p), Math.PI); }
    return axisAng(ax, Math.atan2(s, c));
  }

  // ---------- the skeleton ----------
  const J = M ? M.joints : {};
  const CX = J.pelvis ? J.pelvis[0] : 0, CY = J.pelvis ? J.pelvis[1] : 0;
  const head = n => B[BI[n]].head;
  const HIP = [CX, CY, 11.5];          // the pelvis turns about the middle of the hips
  // a limb as seen by the IK: from its root joint to its end, straight at rest (the elbow or knee is where the rest limb
  // crosses that line's normal plane through the joint: so the rest pose comes back exactly when the end is at rest)
  function limb(a, k, c) {
    const u = sub(k, a), e = nrm(sub(c, a)), D = len(sub(c, a)), L1 = Math.max(0.2, Math.min(D - 0.2, dot(u, e)));
    return {a, k, c, e, D, L1, L2: D - L1};
  }
  const LIMB = B ? {
    L: limb(head('upper.L'), head('fore.L'), J.handL), R: limb(head('upper.R'), head('fore.R'), J.handR),
    lL: limb(J.hipL, J.kneeL, J.ankleL), lR: limb(J.hipR, J.kneeR, J.ankleR)
  } : {};
  // where things are, in "body" terms that mirror from side to side: out from the middle line, forward, up
  const body = (s, o, f, u) => [CX + s * o, CY - f, u];
  const bdir = (s, o, f, u) => [s * o, -f, u];
  // two-bone IK: A the root joint (world), L the limb, C0 the end's target, pole which way the bend points, par the parent
  // bone's matrix (the limb turns from where the parent carries it, so it keeps its twist when the body turns round)
  function ik(A, L, C0, pole, par) {
    const d = sub(C0, A), Dt = len(d) || 1e-6, dn = sc(d, 1 / Dt);
    const D = Math.max(Math.abs(L.L1 - L.L2) + 0.05, Math.min(Dt, L.D));
    const a = (L.L1 * L.L1 - L.L2 * L.L2 + D * D) / (2 * D), h = Math.sqrt(Math.max(0, L.L1 * L.L1 - a * a));
    let p = sub(pole, sc(dn, dot(pole, dn)));
    if (len(p) < 1e-5) p = cross(dn, Math.abs(dn[2]) < 0.9 ? [0, 0, 1] : [1, 0, 0]);
    const pn = nrm(p), K = add(A, add(sc(dn, a), sc(pn, h))), C = add(A, sc(dn, D));
    const Pr = par.slice(0, 12).concat([0, 0, 0, 1]), Ru = mul(fromTo(dir(Pr, L.e), sub(K, A)), Pr);
    const Rf = mul(fromTo(dir(Ru, L.e), sub(C, K)), Ru);
    return {Ru, Rf, K, C};
  }

  // ---------- poses: flat numbers (any not given is the rest pose's) ----------
  //   x y z yaw        where it stands (the middle of its feet) and its turn (0: facing -Y, the camera); z: off the floor
  //   drop sx sy       the hips lowered, and shifted to its own left / forward
  //   hb hs ht         the hips' bend forward, lean to its left, turn to its left (radians); cb cs ct the chest's; nb ns nt the head's
  //   lo lf lu         the left hand: out from the middle line, forward, height (rest units, in the chest's frame);
  //   lpo lpf lpu      which way its elbow points; ltw: its forearm's twist; lsp 0..1: from the chest's frame to the floor's
  //   lwb lws lwt      the left wrist's bend, sideways bend and turn; lfc lix lth its fingers' curl, index and thumb (glove(), below)
//   ro rf ru ...     the same for the right hand
  //   Fo Ff Fu Fy      the left foot moved out, forward, up from where it stands, and turned toes-out; Go Gf Gu Gy the right
  //   glow             the visor's glow
  const DEF = {x: 0, y: 0, z: 0, yaw: 0, drop: 0, sx: 0, sy: 0, hb: 0, hs: 0, ht: 0, cb: 0, cs: 0, ct: 0, nb: 0, ns: 0, nt: 0,
    lo: 11.68, lf: -0.58, lu: 14.5, lpo: 0.5, lpf: -1, lpu: 0, ltw: 0, lsp: 0, lwb: 0, lws: 0, lwt: 0, lfc: 0, lix: 0, lth: 0,
    ro: 11.68, rf: -0.58, ru: 14.5, rpo: 0.5, rpf: -1, rpu: 0, rtw: 0, rsp: 0, rwb: 0, rws: 0, rwt: 0, rfc: 0, rix: 0, rth: 0,
    Fo: 0, Ff: 0, Fu: 0, Fy: 0, Go: 0, Gf: 0, Gu: 0, Gy: 0, glow: 0.1};
  const full = p => Object.assign({}, DEF, p);
  // the gloves (tools/hand_rig.py): each turns at its wrist, in its own frame (d down the forearm, o out through the back
  // of the hand, f forward to the thumb), and its fingers curl about their knuckles. Every angle is mirrored for the right
  // hand by s, so a pose means the same on either side:
  //   wb  the wrist bent toward the palm (- back); ws toward the thumb; wt the hand turned palm-down (pronation; - up)
  //   fc  the fingers curled tighter than the glove's loose fist (- open); ix the index straightened (1: pointing);
  //   th  the thumb out from the palm (1: thumb up)
  const HD = M && M.hand && BI['hand.L'] != null ? M.hand : null;
  function glove(put, Fm, H, s, sd, p, k) {
    const wb = p[k + 'wb'], ws = p[k + 'ws'], wt = p[k + 'wt'], fc = p[k + 'fc'], ix = p[k + 'ix'], th = p[k + 'th'];
    const hand = mul(Fm, about(H.wrist, all(axisAng(H.o, -s * ws), axisAng(H.f, -s * wb), axisAng(H.d, s * wt))));
    const curl = (par, j, a) => mul(par, about(H[j], axisAng(H.f, -s * a)));
    const fing = curl(hand, 'mcp', fc), ftip = curl(fing, 'pip', fc * 1.1);
    const index = curl(hand, 'mcp', fc * (1 - ix) - 1.25 * ix), itip = curl(index, 'pip', fc * 1.1 * (1 - ix) - 1.7 * ix);
    const thumb = mul(hand, about(H.cmc, axisAng(H.o, -s * 1.3 * th)));
    put('hand' + sd, hand); put('fing' + sd, fing); put('ftip' + sd, ftip); put('index' + sd, index); put('itip' + sd, itip); put('thumb' + sd, thumb);
  }
  // the bones' matrices for a pose (each moves its vertices from the rest pose to the pose), packed for the shader
  function bones(p0) {
    const p = full(p0), out = new Float32Array(NB * 16), put = (n, m) => out.set(m, BI[n] * 16);
    const root = all(T(p.x - CX, p.y - CY, p.z), about([CX, CY, 0], Rz(p.yaw)));
    const pel = all(root, T(p.sx, -p.sy, -p.drop), about(HIP, E(p.hb, p.hs, p.ht)));
    const chest = mul(pel, about(head('chest'), E(p.cb, p.cs, p.ct)));
    put('pelvis', pel); put('chest', chest); put('head', mul(chest, about(head('head'), E(p.nb, p.ns, p.nt))));
    for (const [s, k, up, fore] of [[1, 'l', 'upper.L', 'fore.L'], [-1, 'r', 'upper.R', 'fore.R']]) {
      const L = LIMB[s > 0 ? 'L' : 'R'], tw = p[k + 'tw'], w = p[k + 'sp'];
      const tgt = body(s, p[k + 'o'], p[k + 'f'], p[k + 'u']), pole = bdir(s, p[k + 'po'], p[k + 'pf'], p[k + 'pu']);
      const C0 = lerp3(at(chest, tgt), at(root, tgt), w), P = lerp3(dir(chest, pole), dir(root, pole), w);
      const A = at(chest, L.a), S = ik(A, L, C0, P, chest);
      let Rf = S.Rf;
      if (tw) Rf = mul(axisAng(sub(S.C, S.K), s * tw), Rf);
      const Fm = all(Tv(S.C), Rf, Tn(L.c));
      put(up, all(Tv(A), S.Ru, Tn(L.a)));
      put(fore, Fm);
      if (HD) glove(put, Fm, HD[s > 0 ? 'L' : 'R'], s, s > 0 ? '.L' : '.R', p, k);
    }
    const fwd = dir(root, [0, -1, 0]);
    for (const [s, k, th, sh, ft] of [[1, 'F', 'thigh.L', 'shin.L', 'foot.L'], [-1, 'G', 'thigh.R', 'shin.R', 'foot.R']]) {
      const L = LIMB[s > 0 ? 'lL' : 'lR'];
      const C0 = at(root, add(L.c, bdir(s, p[k + 'o'], p[k + 'f'], p[k + 'u'])));
      const A = at(pel, L.a), S = ik(A, L, C0, add(fwd, dir(root, [s * 0.3, 0, 0])), pel);
      const foot = all(Tv(S.C), Rz(p.yaw + s * p[k + 'y']), Rx(-Math.min(0.6, p[k + 'u'] * 0.06)), Tn(L.c));   // a raised foot tips its toe down a little
      put(th, all(Tv(A), S.Ru, Tn(L.a))); put(sh, all(Tv(S.C), S.Rf, Tn(L.c))); put(ft, foot);
    }
    return out;
  }

  // ---------- moves ----------
  const EASE = {lin: k => k, out: k => 1 - (1 - k) ** 3, in: k => k ** 3, io: k => k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2,
    back: k => 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2, snap: k => 1 - Math.pow(2, -10 * k)};
  function mix(a, b, k) {             // two partial poses, k of the way from a to b (a key either leaves out is at rest)
    const o = {};
    for (const n in a) o[n] = a[n];
    for (const n in b) { const va = n in a ? a[n] : DEF[n]; o[n] = va + (b[n] - va) * k; }
    for (const n in a) if (!(n in b)) o[n] = a[n] + (DEF[n] - a[n]) * k;
    return o;
  }
  function seq(t, keys) {             // keys: [[seconds, pose, ease into it]], held before the first and after the last
    if (t <= keys[0][0]) return keys[0][1];
    for (let i = 1; i < keys.length; i++) {
      const [t1, p1, e] = keys[i];
      if (t <= t1) { const [t0, p0] = keys[i - 1]; return mix(p0, p1, EASE[e || 'io']((t - t0) / (t1 - t0))); }
    }
    return keys[keys.length - 1][1];
  }
  const plus = (p, q) => { const o = Object.assign({}, p); for (const n in q) o[n] = (n in o ? o[n] : DEF[n]) + q[n]; return o; };
  const both = (h, side = 'b') => {   // a hand pose given once for the left, mirrored to the right (or just one side)
    const o = {};
    for (const n in h) { if (side !== 'r') o['l' + n] = h[n]; if (side !== 'l') o['r' + n] = h[n]; }
    return o;
  };
  const S = Math.sin, PI = Math.PI;
  // a little hop over the first T seconds, so feet moving into a new stance do it in the air rather than sliding
  const hop = (p, t, T, h = 2) => t < T ? plus(p, {z: h * Math.sqrt(S(PI * t / T))}) : p;
  const loopT = (t, a, per) => t < a ? 0 : (t - a) % per;
  // walking forward (toward the camera, -Y) in n steps of stride s, each T s long, the feet planted while they bear the weight
  // (each foot's place on the floor is fixed while it stands, so nothing slides) and lifted lift as they swing. The first and
  // last steps are half steps, from and back to feet together. Its pose: the root's y, the hips dropped enough for the stride
  // (the legs are short: a foot reached out further than they allow would drag), a bob on each step, the feet's offsets
  function walk(t, o = {}) {
    const T = o.T || 0.3, s = o.s || 3.4, n = Math.max(2, o.n || 6), lift = o.lift == null ? 1.6 : o.lift;
    const plant = [[0], [0]];            // where each foot stands after each step (forward distance)
    for (let i = 0; i < n; i++) { const m = i % 2, other = plant[1 - m][plant[1 - m].length - 1]; plant[m].push(i === n - 1 ? other : other + s / 2); plant[1 - m].push(other); }
    const k = Math.max(0, Math.min(n, t / T)), i = Math.min(n - 1, Math.floor(k)), u = k - i, m = i % 2;
    const a = [plant[0][i], plant[1][i]], b = [plant[0][i + 1], plant[1][i + 1]];
    const mid = (p, q) => (p + q) / 2, root = mid(a[0], a[1]) + (mid(b[0], b[1]) - mid(a[0], a[1])) * (k >= n ? 1 : u);
    const sw = EASE.io(k >= n ? 1 : u), up = k >= n ? 0 : Math.sin(PI * u);
    const foot = j => j === m ? a[j] + (b[j] - a[j]) * sw : a[j];
    const reach = Math.max(Math.abs(foot(0) - root), Math.abs(foot(1) - root)), L = 5.27;
    const drop = (o.drop || 0.25) + L - Math.sqrt(Math.max(0, L * L - reach * reach)) + 0.35 * up;
    return {y: -root, drop, Ff: foot(0) - root, Fu: m === 0 ? lift * up : 0, Gf: foot(1) - root, Gu: m === 1 ? lift * up : 0, step: k >= n ? n : i, swing: m, u, done: k >= n};
  }
  const guard = both({o: 4.4, f: 8.5, u: 24.5, po: 1, pf: 0, pu: -1.2});
  const hips = both({o: 9.4, f: 0.6, u: 15.8, po: 1, pf: 0.15, pu: 0.1});   // hands on hips, elbows out
  // a bump: up quickly at a, back down by a + w (0 elsewhere), for squeezes and slaps on a beat
  const bump = (u, a, w = 0.45) => u < a || u > a + w ? 0 : u < a + 0.12 ? EASE.out((u - a) / 0.12) : 1 - EASE.io((u - a - 0.12) / (w - 0.12));
  // the flex (MOVES.flex). Upper arms out level with the shoulders, forearms up, fists tight and turned in to the head:
  // the robot's head is too big for fists above it, so they stand beside it. A squeeze draws a fist in and tighter
  const FLEXARM = {o: 10.8, f: 0.6, u: 30.1, po: 1, pf: 0.2, pu: -0.45, wb: 0.8, wt: -0.35, fc: 0.3};
  const FLEXBODY = {drop: 0.45, cb: -0.06, nb: -0.08, Fo: 2, Go: 2, Fy: 0.35, Gy: 0.35, glow: 0.35};
  const squeeze = (k, side) => both({o: -0.9 * k, u: -0.7 * k, wb: 0.25 * k, fc: 0.12 * k}, side);
  // the wiggle (MOVES.wiggle). A wide squat with its back to us, toes and knees out, hands on its knees and a look back
  // over its shoulder. The robot has hardly a seat to speak of, so the shake is the hips': swung from side to side, the
  // hip going out rising as that leg straightens (a roll, not a twist, which would make the legs look like they walk),
  // with a little up-pop at each end. After three swings the hip pops out, the right hand slaps the seat and it jiggles
  const WSTANCE = {Fo: 2.7, Go: 2.7, Ff: -0.2, Gf: -0.2, Fy: 0.6, Gy: 0.6};
  const WSET = Object.assign({yaw: 2.85, drop: 2.3, sy: -2.4, hb: 0.85, cb: -0.3, ct: -0.32, nt: -0.75, nb: -0.12, ns: -0.12, glow: 0.4},
    both({o: 7.6, f: 2.0, u: 10.6, sp: 1, po: 1, pf: -0.2, pu: 0.2, wb: -0.3, fc: -0.6, th: 0.4}), WSTANCE);
  const SWAY = 1.8, SHAKE = 3 / SWAY, WCYC = SHAKE + 0.75;   // three swings left and right, then the slap
  function WIGGLE(t) {
    if (t < 0.6) return seq(t, [[0, {}], [0.18, Object.assign({z: 4, yaw: 1.4, drop: -0.4, lu: 18, ru: 18, lfc: -0.4, rfc: -0.4}, WSTANCE), 'out'],
      [0.36, Object.assign({z: 0, yaw: 2.85, drop: 1.4, hb: 0.4}, WSTANCE), 'in'], [0.6, WSET, 'back']]);
    const u = (t - 0.6) % WCYC;
    let w = 0, slap = 0;
    if (u < SHAKE) {                   // a swing that dwells a moment at each end, as a hip pop does
      const c = S(u * PI * 2 * SWAY);
      w = Math.sign(c) * Math.pow(Math.abs(c), 0.7) * Math.min(1, u / 0.15 + 0.4);
    } else {                           // the hip popped out toward the right hand, the slap, then a jiggle dying away
      const v = u - SHAKE;
      slap = bump(v, 0.08, 0.5);
      w = -0.8 * EASE.out(Math.min(1, v / 0.12)) * (1 - EASE.io(Math.max(0, (v - 0.3) / 0.45))) + (v > 0.2 ? 0.35 * S((v - 0.2) * PI * 2 * 5.5) * Math.exp(-(v - 0.2) * 6) : 0);
    }
    const a = Math.abs(w);
    return plus(WSET, {sx: 1.6 * w, hs: -0.3 * w, ht: -0.05 * w, cs: 0.22 * w, ct: 0.04 * w, drop: -0.5 * a + 0.25, hb: 0.08 * a, ns: -0.05 * w,
      nb: 0.04 * S(u * PI * 4 * SWAY),
      // the slap: the right hand off its knee and back onto its seat, flat
      ro: -1.1 * slap, rf: -5.2 * slap, ru: 3.0 * slap, rsp: -1 * slap, rpo: 0.2 * slap, rpf: -0.9 * slap, rpu: 0.2 * slap, rfc: -0.4 * slap, rwb: -0.3 * slap,
      glow: 0.3 * slap});
  }
  function FLEX(t) {
    const dbl = Object.assign({}, FLEXBODY, both(FLEXARM));
    const one = Object.assign({}, FLEXBODY, both(FLEXARM, 'r'), both({o: 8.7, f: 1.0, u: 16.2, po: 1, pf: -0.15, pu: 0.3, wb: -0.55, wt: 0.3, fc: 0.3}, 'l'), {ct: -0.22, cs: 0.03, hs: 0.04, sx: -0.5, nt: -0.55, nb: 0.06, ns: -0.08});
    if (t < 0.45) return hop(seq(t, [[0, {}], [0.12, Object.assign({}, FLEXBODY, {drop: 1.4, cb: 0.2}, both({o: 9, f: 4, u: 17, fc: 0.2}))], [0.45, dbl, 'back']]), t, 0.45, 1.6);
    const u = (t - 0.45) % 4.4;
    // the pose: both arms, a glance at each bicep; the right alone; both again, head up
    let p = seq(u, [[0, dbl], [0.25, Object.assign({}, dbl, {nt: -0.45, nb: 0.05, ns: -0.06})], [0.75, Object.assign({}, dbl, {nt: -0.45, nb: 0.05, ns: -0.06})],
      [1.0, Object.assign({}, dbl, {nt: 0.45, nb: 0.05, ns: 0.06})], [1.5, Object.assign({}, dbl, {nt: 0.45, nb: 0.05, ns: 0.06})],
      [1.85, one], [2.9, one], [3.25, Object.assign({}, dbl, {nb: -0.16})], [4.1, Object.assign({}, dbl, {nb: -0.16})], [4.4, dbl]]);
    // squeezes: the right at 0.35, the left at 1.1, the right twice alone, both together at the end
    const kr = Math.max(bump(u, 0.35), bump(u, 2.05, 0.4), bump(u, 2.5, 0.4), bump(u, 3.45, 0.6)), kl = Math.max(bump(u, 1.1), bump(u, 3.45, 0.6));
    p = plus(p, Object.assign(squeeze(kr, 'r'), squeeze(kl, 'l'), {drop: 0.12 * Math.max(kr, kl), cb: -0.03 * Math.max(kr, kl), glow: 0.5 * Math.max(kr, kl)}));
    // straining: the fists quiver a touch while squeezed (only the fists: the body stays still)
    const q = 0.06 * S(t * 47);
    return plus(p, {lu: q * kl, ru: -q * kr, lfc: 0.02 * S(t * 61) * kl, rfc: 0.02 * S(t * 59) * kr});
  }
  // the dance (MOVES.dance): a bar of four beats is two of pointing up, two of pointing down. The arm swings from one to the
  // other quickly (a disco point snaps, but it doesn't teleport) and pumps a little on every beat
  const BEAT = 0.48;
  const DUP = {ro: 13, rf: 3, ru: 33.5, rpo: 1, rpf: -0.2, rpu: -0.5, rwb: -0.15, rwt: 0.25, nb: -0.14, nt: -0.3, ns: 0.06, sx: 1.2, hs: -0.06, cs: -0.1, ct: -0.12};
  const DDN = {ro: -2.2, rf: 7.5, ru: 12.5, rpo: 1, rpf: 0, rpu: -0.2, rwb: -0.1, rwt: 0.2, nb: 0.16, nt: 0.25, ns: -0.04, sx: -1.0, hs: 0.05, cs: 0.08, ct: 0.22};
  const DBODY = Object.assign({Fo: 1.9, Go: 1.9, Fy: 0.3, Gy: 0.3, rix: 1, rfc: 0.3, rth: 0.1},
    both({o: 8.7, f: 1.0, u: 16.2, po: 1, pf: -0.15, pu: 0.3, wb: -0.55, wt: 0.3, fc: 0.3}, 'l'));   // the left fist on its hip
  function DANCE(t) {
    const n = t / BEAT, b = n % 1, bounce = Math.pow(Math.abs(S(n * PI)), 1.5);
    const m = n % 4, sw = m < 2 ? EASE.out(Math.min(1, m / 0.3)) : 1 - EASE.out(Math.min(1, (m - 2) / 0.3));   // 1 up, 0 down
    const k0 = n < 0.3 ? 0 : 1;   // the first point starts from rest, not from down
    let p = Object.assign({}, DBODY, mix(DDN, DUP, n < 0.3 ? EASE.out(n / 0.3) : sw));
    // on every beat: the knees dip, the pointing arm pumps out a touch
    const pump = Math.exp(-b * 6);
    const w = 2 * sw - 1;   // which foot it stands on: + its left (pointing up), - its right
    p = plus(p, {drop: 1.0 + 0.8 * bounce, ro: 0.6 * pump * sw, ru: 0.8 * pump * sw - 0.6 * pump * (1 - sw), rf: 0.5 * pump,
      Gu: 1.6 * Math.max(0, w) * Math.max(0, S(n * PI * 2)), Fu: 1.6 * Math.max(0, -w) * Math.max(0, S(n * PI * 2)) * k0,
      glow: 0.3 + 0.35 * bounce});
    // every four bars a jump-spin over its last two beats, arms drawn in
    const sk = (n % 16) > 14 ? ((n % 16) - 14) / 2 : 0;
    if (sk > 0) {
      const air = S(PI * sk), tuck = S(PI * Math.min(1, sk * 1.25));
      p = mix(p, Object.assign({}, p, both({o: 5, f: 6, u: 19, po: 1, pf: 0, pu: -1, fc: 0.2, ix: 0, sp: 0}), {sx: 0, cs: 0, ct: 0, nb: 0, nt: 0}), tuck);
      p = plus(p, {yaw: EASE.io(sk) * PI * 2, z: 3.5 * air, Fu: 1.5 * air, Gu: 1.5 * air});
    }
    return t < 0.3 ? hop(mix({}, p, EASE.out(t / 0.3)), t, 0.3) : p;
  }
  // ---------- the match presentation's own moves (js/present.js): a third way into the versus screen, and three ways to lose ----------
  // beckon: "come on then". Leaning back a little, the right hand out in front palm up, its fingers curling in and out,
  // the left fist on its hip, the head cocked
  const HIPFIST = both({o: 8.7, f: 1.0, u: 16.2, po: 1, pf: -0.15, pu: 0.3, wb: -0.55, wt: 0.3, fc: 0.3}, 'l');
  function BECKON(t) {
    const set = Object.assign({cb: -0.08, hb: -0.04, nb: -0.1, ns: 0.16, nt: -0.12, ct: 0.12, drop: 0.35, Fo: 1.3, Go: 1.0, Fy: 0.3, Gy: 0.25, glow: 0.3,
      ro: 11.5, rf: 8.5, ru: 24, rpo: 1, rpf: -0.5, rpu: -0.8, rwt: -1.3, rwb: -0.35, rfc: -0.4, rth: 0.45}, HIPFIST);
    const p = seq(t, [[0, {cb: 0.12, nb: 0.1}], [0.3, set, 'back']]);
    const u = Math.max(0, t - 0.45), c = u % 0.9, curl = c < 0.5 ? S(c / 0.5 * PI) : 0;   // two quick curls, a beat, again
    return hop(plus(p, {rfc: 1.05 * curl * Math.min(1, u * 4), rwb: 0.3 * curl, ns: 0.05 * S(t * 2.2), drop: 0.08 * S(t * 2.4), glow: 0.15 * curl}), t, 0.3);
  }
  // defeat: the knees go, it drops into a crouch with its hands on the floor and its head hung, then thumps the floor
  // once with its right fist; after that it breathes hard and shakes its head slowly. LOSS.thump: when the fist lands
  const KNEEL = Object.assign({drop: 3.9, hb: 0.22, cb: 0.3, nb: 0.36, ns: 0.06, Fo: 2.8, Go: 2.8, Ff: 0.6, Gf: -0.4, Fy: 0.6, Gy: 0.55, glow: 0.04},
    both({o: 9.8, f: 8.6, u: 3.6, sp: 1, po: 1, pf: 0.3, pu: 0.4, wb: -0.5, fc: -0.15, th: 0.3}));
  const LOSS = {thump: 1.62};
  function KNEELMV(t) {
    let p = seq(t, [[0, {}], [0.14, {drop: 0.9, cb: -0.18, nb: -0.25, lu: 17, ru: 17, lfc: -0.6, rfc: -0.6, glow: 0.5, Fo: KNEEL.Fo, Go: KNEEL.Go, Ff: KNEEL.Ff, Gf: KNEEL.Gf, Fy: KNEEL.Fy, Gy: KNEEL.Gy}, 'out'],   // the feet set apart in the jolt's hop
      [0.5, Object.assign({}, KNEEL, {nb: 0.35, cb: 0.4}), 'in'], [0.75, KNEEL, 'back']]);
    p = hop(p, t, 0.4, 1.4);
    // the thump: the right fist up beside its head, then down hard onto the floor
    const up = t < 1.05 ? 0 : t < 1.45 ? EASE.out((t - 1.05) / 0.4) : t < LOSS.thump ? 1 - EASE.in((t - 1.45) / (LOSS.thump - 1.45)) : 0;
    const hit = t > LOSS.thump ? Math.exp(-(t - LOSS.thump) * 9) : 0;
    p = plus(p, {ru: 13 * up, rf: -3.5 * up, ro: 1.2 * up, rfc: 0.6 * Math.max(up, hit > 0.05 ? 1 : 0), rwb: 0.5 * up, nb: -0.12 * up + 0.1 * hit, cb: -0.06 * up + 0.05 * hit, drop: 0.25 * hit, glow: 0.3 * hit});
    if (t > 2) { const u = t - 2; p = plus(p, {cb: 0.04 * S(u * 3.4), drop: 0.12 * S(u * 3.4), nt: 0.22 * S(u * 1.3) * Math.min(1, u)}); }
    return p;
  }
  // defeat: a jolt, then everything sags: head down, shoulders round, arms hanging; it sighs, shakes its head, and now and
  // then lifts a foot to scuff at the floor
  const SAG = {drop: 1.0, sy: -0.4, cb: 0.34, nb: 0.72, ns: 0.08, hb: 0.08, lo: 10.2, lf: 2.2, lu: 12.6, ro: 10.2, rf: 2.2, ru: 12.6, lpf: -0.6, rpf: -0.6,
    lfc: -0.5, rfc: -0.5, lwb: 0.35, rwb: 0.35, lth: 0.2, rth: 0.2, glow: 0.02, Fy: 0.15, Gy: 0.15};
  function SLUMP(t) {
    let p = seq(t, [[0, {}], [0.12, {cb: -0.2, nb: -0.35, drop: 0.5, lu: 17, ru: 17, lo: 13, ro: 13, lfc: -0.7, rfc: -0.7, glow: 0.6}, 'out'], [0.9, SAG, 'io']]);
    if (t > 0.9) {
      const u = t - 0.9, c = u % 4.2;
      const sh = c > 1.2 && c < 2.2 ? S((c - 1.2) * PI * 3) * S((c - 1.2) * PI) : 0;   // a slow "no"
      const sc = c > 2.8 && c < 3.8 ? S((c - 2.8) * PI) : 0;                             // the scuff: lifted, swung back and forth, set down
      p = plus(p, {cb: 0.05 * S(u * 1.6), drop: 0.1 * S(u * 1.6), nt: 0.28 * sh, ns: 0.05 * sh, Gu: 0.9 * sc, Gf: 1.2 * sc * S((c - 2.8) * PI * 2), sx: 0.25 * sc});
    }
    return p;
  }
  // defeat, played for laughs: both arms thrown up and out, palms up ("what?!"), a shake of the fists, then they drop and
  // slap its thighs; the head shakes; every few seconds the arms flop up again, smaller
  const WHY = Object.assign({nb: -0.32, cb: -0.12, drop: 0.3, glow: 0.45, Fo: 1.4, Go: 1.4, Fy: 0.3, Gy: 0.3}, both({o: 15.5, f: 3, u: 29, po: 1, pf: -0.2, pu: -0.4, wt: -1.1, wb: -0.3, fc: -0.7, th: 0.6}));
  const FLOP = Object.assign({nb: 0.48, cb: 0.22, drop: 0.7, glow: 0.05, Fo: 1.4, Go: 1.4, Fy: 0.3, Gy: 0.3}, both({o: 11.5, f: 1.2, u: 13.4, po: 0.6, pf: -0.8, pu: 0, wb: 0.2, fc: -0.4, th: 0.2}));
  function SHRUG(t) {
    let p = seq(t, [[0, {}], [0.22, WHY, 'back'], [0.85, WHY], [1.1, FLOP, 'in']]);
    p = hop(p, t, 0.25, 1.2);
    if (t < 0.85 && t > 0.22) { const q = Math.min(1, (t - 0.22) * 6) * (1 - EASE.in((t - 0.22) / 0.63)); p = plus(p, {lu: 1.4 * S(t * 34) * q, ru: -1.4 * S(t * 34) * q, nt: 0.08 * S(t * 17) * q}); }
    if (t > 1.1) {
      const u = t - 1.1, c = u % 4.5, sh = c < 1.1 ? S(c * PI * 3.6) * S(c * PI / 1.1) : 0;
      const fl = c > 3.1 && c < 4.0 ? S((c - 3.1) / 0.9 * PI) : 0;
      p = plus(p, {nt: 0.3 * sh, ns: 0.04 * sh});
      if (fl) p = mix(p, Object.assign({}, WHY, both({o: 13.5, f: 2.6, u: 22, po: 1, pf: -0.2, pu: -0.4, wt: -1.1, wb: -0.3, fc: -0.7, th: 0.6}), {nb: 0.1}), 0.65 * fl);
      p = plus(p, {cb: 0.04 * S(u * 1.8), drop: 0.1 * S(u * 1.8)});
    }
    return p;
  }
  const MOVES = {
    // standing, breathing, looking about a little, hands relaxed
    idle: t => ({drop: 0.12 * S(t * 1.6), cb: 0.02 * S(t * 1.6), nt: 0.12 * S(t * 0.5), ns: 0.04 * S(t * 0.37), lu: 14.5 + 0.2 * S(t * 1.6), ru: 14.5 + 0.2 * S(t * 1.6 + 0.4),
      lfc: -0.3 + 0.05 * S(t * 1.6), rfc: -0.3 + 0.05 * S(t * 1.6 + 0.4), lth: 0.15, rth: 0.15}),
    // on its platform in a match, waiting for the next move: loose and on its toes, bobbing at the knees, its weight rocking from
    // foot to foot, glancing about; every eight seconds a quick double bounce, then its arms shaken out
    ready: t => {
      const b = Math.abs(S(t * PI * 1.1)), w = S(t * PI * 0.3), u = t % 8;
      const hp = u > 4.4 && u < 5.4 ? Math.abs(S((u - 4.4) / 0.5 * PI)) : 0;   // two quick hops
      const sk = u > 6.2 && u < 7.2 ? S((u - 6.2) * PI * 8) * S((u - 6.2) * PI) : 0;   // arms shaken loose
      return {Fo: 1.1, Go: 1.1, Fy: 0.2, Gy: 0.2, z: 1.5 * hp, drop: 0.55 + 0.4 * b - 0.4 * hp, sx: 0.8 * w, hs: 0.05 * w, cs: -0.05 * w, ct: 0.07 * S(t * 0.5),
        cb: 0.06 + 0.04 * b, nb: 0.06 * S(t * PI * 1.1 + 1), nt: 0.3 * S(t * 0.55) + 0.1 * S(t * 1.7), ns: -0.05 * w,
        lo: 11.2 + 0.5 * w + 0.9 * sk, lf: 1.2 + 0.6 * S(t * 1.1), lu: 15.2 + 0.7 * b + 1.6 * hp + 1.3 * sk,
        ro: 11.2 - 0.5 * w + 0.9 * sk, rf: 1.2 + 0.6 * S(t * 1.1 + 1.5), ru: 15.2 + 0.7 * b + 1.6 * hp - 1.3 * sk, glow: 0.13 + 0.05 * b,
        lfc: -0.25 - 0.5 * Math.abs(sk), rfc: -0.25 - 0.5 * Math.abs(sk), lwb: 0.35 * sk, rwb: -0.35 * sk, lth: 0.15, rth: 0.15};
    },
    // the versus close-up, yours: drops into a guard, fists up, bouncing on its toes
    fists: t => {
      const b = Math.abs(S(t * PI * 2.4)), k = EASE.out(Math.min(1, t / 0.22));   // the fists clench as they come up
      const p = seq(t, [[0, {drop: 1.6, cb: 0.25, nb: 0.25}], [0.22, Object.assign({drop: 0.9, cb: 0.12, nb: 0.12, ct: 0.18, nt: -0.12, Fo: 1.2, Ff: 1.2, Go: 1, Gf: -1.2, Fy: 0.2, Gy: 0.3}, guard), 'back']]);
      return hop(plus(p, {drop: -0.35 * b, lf: 0.6 * S(t * 5), rf: -0.6 * S(t * 5), lfc: 0.35 * k, rfc: 0.35 * k, glow: 0.25}), t, 0.3);
    },
    // the versus close-up, theirs: a finger pointed straight at you, the other fist on the hip
    point: t => {
      const p = seq(t, [[0, {cb: -0.1, ct: -0.3}], [0.25, Object.assign({cb: 0.05, ct: 0.28, cs: -0.06, nb: -0.05, ns: 0.12, nt: -0.18, ro: 8, rf: 10, ru: 31, rpo: 1, rpf: -0.2, rpu: -1, rix: 1, rfc: 0.3, rth: 0.1, Fo: 1, Go: 0.8, Fy: 0.25, Gy: 0.25, drop: 0.3},
        both({o: 8.7, f: 1.0, u: 16.2, po: 1, pf: -0.15, pu: 0.3, wb: -0.55, wt: 0.3, fc: 0.3}, 'l')), 'back']]);
      return hop(plus(p, {ru: 0.5 * S(t * 3), rf: 0.4 * S(t * 2.2), drop: 0.12 * S(t * 2), glow: 0.25}), t, 0.32);
    },
    // a winner's: double biceps, the body steady and proud, each arm pumped in a squeeze (fists tighter, the visor
    // flaring), a glance at each bicep; then the right arm alone, the left fist on its hip, admiring it; then both again
    flex: t => FLEX(t),
    // a winner's: hops round to turn its back, sticks its seat out (the small of its back arched, hands on its knees) and
    // swings it from side to side, each hip rising as it swings out, the upper body held still and the visor peeking back
    // at you over its shoulder; every few swings it pops a hip, gives it a slap and lets it jiggle
    wiggle: t => WIGGLE(t),
    // a winner's: disco. The right hand points up and out to the side, then down across to the left, its index finger out,
    // the left fist on its hip; the weight steps from foot to foot with the point, the free foot tapping, knees bouncing on
    // every beat, the head following the finger; a jump-spin every four bars
    dance: t => DANCE(t),
    // in a match, on its platform: hit (a jolt back, arms flung up and hands open, the visor flaring, then back to breathing), and knocked out
    // (slumping, head and arms hanging, hands limp, the visor going dark)
    hit: t => {
      const k = t < 0.07 ? S(t / 0.07 * PI / 2) : Math.exp(-(t - 0.07) * 7), w = 0.5 + 0.5 * S(t * 38) * k;
      return plus(MOVES.idle(t), {cb: -0.34 * k, nb: -0.42 * k, hb: -0.08 * k, drop: 1.3 * k, sy: -1.6 * k, lo: 3 * k, ro: 3 * k, lu: 5.5 * k * w, ru: 5.5 * k * (1.5 - w), lf: 2 * k, rf: 2 * k, glow: 0.9 * k,
        lfc: -0.6 * k, rfc: -0.6 * k, lth: 0.5 * k, rth: 0.5 * k, lwb: -0.4 * k, rwb: -0.4 * k});
    },
    down: t => {
      const k = EASE.out(Math.min(1, t / 0.45)), sway = 0.05 * S(t * 1.3) * k;
      return {drop: 2.6 * k, sy: -0.6 * k, hb: 0.14 * k, cb: 0.5 * k, nb: 0.75 * k, ns: sway, lo: 9 + 1.5 * k, lf: 1.5 * k, lu: 14.5 - 4.2 * k, ro: 9 + 1.5 * k, rf: 1.5 * k, ru: 14.5 - 4.2 * k, lpf: -0.5, rpf: -0.5, glow: 0.1 * (1 - k),
        lfc: -0.45 * k, rfc: -0.45 * k, lwb: 0.3 * k, rwb: 0.3 * k};
    },
    // the other one, after a defeat: a moment's sigh, then a steady, respectful applause, hands open and flat
    clap: t => {
      const c = Math.max(0, S(t * PI * 2 * 1.9)) ** 0.6, sigh = t < 0.9 ? S(t / 0.9 * PI) : 0;
      if (t < 0.9) return {nb: 0.35 * sigh, cb: 0.1 * sigh, drop: 0.3 * sigh, lu: 14.5 - sigh, ru: 14.5 - sigh};
      const k = Math.min(1, (t - 0.9) / 0.3);
      return mix({}, Object.assign({nb: 0.08 + 0.05 * c, cb: 0.04, drop: 0.2 + 0.1 * c, glow: 0.12}, both({o: 1.7 + 2.4 * (1 - c), f: 8.2, u: 21.5, po: 1, pf: -0.35, pu: -1, fc: -0.65, th: 0.3, wb: -0.15, wt: -0.8, ws: 0.5})), EASE.out(k));   // palms together, thumbs up
    },
    // the match presentation's (js/present.js): beckoning on the versus screen; losing, on the results
    beckon: t => BECKON(t),
    kneel: t => KNEELMV(t),
    slump: t => SLUMP(t),
    shrug: t => SHRUG(t)
  };
  // dances from motion capture (js/dances.js, made by tools/dance_clip.py from Mixamo animations): played frame by frame
  // (between frames, in a straight line), eased in from rest with a hop, and looped: over its last 0.4 s it hops back into
  // its start, so the feet move in the air
  function clip(c) {
    const nk = c.keys.length, len = c.n / c.fps, F = 0.4, P = len - F;
    let q = null;
    const at = u => {
      const f = Math.min(c.n - 1.001, Math.max(0, u * c.fps)), i = Math.floor(f), k = f - i, o = {};
      for (let j = 0; j < nk; j++) { const a = q[i * nk + j], b = q[(i + 1) * nk + j]; o[c.keys[j]] = c.lo[j] + (c.hi[j] - c.lo[j]) * (a + (b - a) * k) / 65535; }
      return o;
    };
    const lift = (p, k) => plus(p, {z: 1.6 * S(PI * k) ** 2});   // a soft hop: leaves and lands gently (no snap)
    return t => {
      if (!q) { const b = Uint8Array.from(atob(c.data), ch => ch.charCodeAt(0)); q = new Uint16Array(b.buffer, 0, c.n * nk); }
      const u = t % P, p = t >= P && u < F ? lift(mix(at(u + P), at(u), EASE.io(u / F)), u / F) : at(u);
      return t < 0.4 ? lift(mix({}, p, EASE.io(t / 0.4)), t / 0.4) : p;
    };
  }
  // ---------- casting: in a match, a robot on its platform acts out each card its player casts ----------
  // act(base, kind, t, o): its pose t seconds into kind's gesture, laid over base (its pose without it: index.html's 'ready'),
  // eased in and out of it, plus fx: a flash 0..1 on the gesture's beats (index.html lights its rim in the card's colour).
  // o: {a: how far round to its own left the card is (radians: 0 straight ahead), arm: 'l' or 'r', the hand that does the work}.
  // Seen from above (your own robot, from behind), its arms only show past its helmet, so each gesture swings them wide.
  // Each is timed to its card's arrival in index.html (those clocks are copied here, as the beats):
  //   wall     squats and grips the floor as it rumbles, heaves up on the crack (WALLCRACK 0.55 s), its arms climbing a step on
  //            each lurch (WALLLURCH) into a V as the wall sets (2.14 s)
  //   mirror   traces the pane in the air with both hands, top, sides and bottom, and presents it
  //   battery  flings its arms wide and claps: a spark, its hands crackling together, then thrown down at the battery
  //   laser    slams both palms down as the hatch bangs open and the plinth slams (0.26 s), pressing on each part's lock, lifts
  //            the turret up as it grinds (1.6-2.55 s), pulls the barrel out on its clicks, charges, and flings its arms out as it
  //            powers up (CANNONPOWER 3.575 s), its visor pulsing on each step of the chime
  //   hand     reaches down with the hand nearer it and heaves it up in strains as the rubber hand squeezes up (HANDRISE), shoots
  //            it up high on the pop (HANDPOP 1.43 s) and waves
  //   spear    a ninja's seal, hands pressed together, trembling as the salt gathers, flung apart as the star snaps together (0.68 s)
  //   ball     bounces it twice with one hand, like a basketball, and cups it
  //   crawler  beckons it up, three times, palm up
  //   bear     scoops it up out of its splash with both hands, up onto its toes, and waves it on
  //   throw    whips a star away, sidearm (a flick); lob: bowls a bomb, underarm; send: points a crawler, a bear or a cannon's
  //            aim the way it goes (its arm on that side)
  const cl = (v, a, b) => Math.max(a, Math.min(b, v));
  const pulse = (t, at, d = 0.2) => { let v = 0; for (const b of at) if (t >= b) v = Math.max(v, Math.exp(-(t - b) / d)); return v; };
  const quake = (t, k, f = 62) => k * S(t * f);   // a fast tremble (straining, crackling)
  const pop1 = (t, a, d, h) => t > a && t < a + d ? h * S(PI * (t - a) / d) : 0;   // a hop of h, from a for d seconds
  const rest = side => both({o: 9.4, f: 0.6, u: 15.8, po: 1, pf: 0.15, pu: 0.1}, side);   // the other hand on its hip
  const HANDRISE = [[0.34, 0], [0.55, 0.12], [0.72, 0.2], [0.86, 0.42], [0.94, 0.37], [1, 0.52], [1.06, 0.49], [1.14, 0.68], [1.21, 0.65], [1.37, 0.9], [1.43, 1]];
  const riseAt = t => { if (t <= HANDRISE[0][0]) return 0; for (let i = 1; i < HANDRISE.length; i++) if (t <= HANDRISE[i][0]) { const [a, p] = HANDRISE[i - 1], [b, q] = HANDRISE[i]; return p + (q - p) * (t - a) / (b - a); } return 1; };
  const pose2 = (body, ...hands) => Object.assign({}, body, ...hands);
  const ACTS = {   // (hands aimed past an arm's reach straighten it: the arms are short, so the big moves are made straight-armed)
    wall: {len: 2.9, in: 0.24, out: 0.4, f(t) {
      const L = [1.06, 1.29, 1.63, 1.9, 2.02, 2.14];
      const grip = pose2({drop: 3.2, hb: 0.2, cb: 0.5, nb: -0.6, glow: 0.2}, both({o: 11, f: 7, u: 11, po: 1, pf: -0.2, pu: -0.6, tw: 0.9}));
      const heave = pose2({drop: 0.4, hb: -0.05, cb: -0.3, nb: -0.45, glow: 0.6}, both({o: 14.5, f: 4, u: 28, po: 1, pf: 0, pu: -1, tw: 0.6}));
      const vee = pose2({drop: 0.2, hb: -0.06, cb: -0.38, nb: -0.55, glow: 0.85}, both({o: 11, f: 1, u: 37, po: 0.6, pf: 0, pu: -1, tw: 0.3}));
      let p;
      if (t < 0.55) { const g = t / 0.55; p = plus(grip, {drop: 0.3 * g, lu: quake(t, 0.35 * g), ru: quake(t + 0.05, 0.35 * g), cs: quake(t, 0.03 * g, 37)}); }
      else if (t < 0.68) p = mix(plus(grip, {drop: 0.3}), heave, EASE.snap((t - 0.55) / 0.13));
      else {
        let k = 0; for (const b of L) k += EASE.out(cl((t - b) / 0.09, 0, 1));
        const st = t < 2.14 ? 0.35 : 0;
        p = plus(mix(heave, vee, k / L.length), {drop: 0.6 * pulse(t, L, 0.07), lu: quake(t, st), ru: quake(t + 0.03, st)});
      }
      p.z = pop1(t, 0.55, 0.3, 1.4);
      p.fx = Math.max(pulse(t, [0.55], 0.3), 0.45 * pulse(t, L.slice(0, -1), 0.12), 0.85 * pulse(t, [2.14], 0.3));
      return p;
    }},
    mirror: {len: 1.3, in: 0.08, out: 0.38, f(t) {   // the whole body follows its hands round the pane: up on its toes along the top, down at the bottom
      const e = {po: 1, pf: 0, pu: -1, tw: 0.4};
      const top0 = pose2({drop: 0.2, cb: -0.12, nb: -0.3}, both(Object.assign({o: 2, f: 6, u: 33}, e))), top1 = pose2({drop: 0.2, cb: -0.12, nb: -0.3}, both(Object.assign({o: 17.5, f: 2, u: 31}, e)));
      const bot1 = pose2({drop: 1.7, cb: 0.08, nb: -0.2}, both(Object.assign({o: 17.5, f: 3, u: 16}, e))), bot0 = pose2({drop: 1.7, cb: 0.08, nb: -0.2}, both(Object.assign({o: 2, f: 8, u: 16}, e)));
      const show = pose2({drop: 0.8, hb: 0.03, cb: 0.05, nb: -0.3}, both({o: 7.5, f: 11.5, u: 24, po: 1, pf: -0.2, pu: -0.6, tw: -0.5}));
      const p = seq(t, [[0, top0], [0.06, top0], [0.27, top1], [0.44, bot1], [0.61, bot0], [0.84, show, 'back']]);
      p.z = pop1(t, 0.04, 0.26, 0.7);
      p.glow = 0.3 + 0.5 * pulse(t, [0.61], 0.25);
      p.fx = Math.max(0.5 * pulse(t, [0.06], 0.15), pulse(t, [0.61], 0.3));
      return p;
    }},
    battery: {len: 1.15, in: 0.07, out: 0.35, f(t) {
      const wide = pose2({drop: 0.5, cb: -0.1, nb: -0.15}, both({o: 18, f: 2, u: 27, po: 0.5, pf: 0, pu: -1, tw: 0.8}));
      const clap = pose2({drop: 1, cb: 0.12, nb: -0.15}, both({o: 1.5, f: 8.5, u: 24, po: 1, pf: -0.35, pu: -1, tw: 0.9}));
      const zap = pose2({drop: 1.8, hb: 0.1, cb: 0.38, nb: -0.45}, both({o: 13, f: 7, u: 11.5, po: 1, pf: -0.2, pu: -0.4, tw: -0.3}));
      const live = t > 0.15 && t < 0.58 ? 1 : 0;
      const p = seq(t, [[0, wide], [0.07, wide], [0.15, clap, 'in'], [0.55, clap], [0.7, zap, 'back']]);
      p.drop += 0.7 * pulse(t, [0.15], 0.1) + 0.8 * pulse(t, [0.7], 0.12);
      p.glow = 0.3 + live * (0.35 + 0.3 * Math.abs(S(t * 47)));
      if (live) { p.lu += quake(t, 0.6, 71); p.ru += quake(t, 0.6, 67); p.lo += quake(t, 0.45, 53); p.ro += quake(t, 0.45, 59); p.cs = quake(t, 0.035, 41); }
      p.fx = Math.max(pulse(t, [0.15], 0.35), 0.7 * pulse(t, [0.7], 0.2));
      return p;
    }},
    laser: {len: 4.6, in: 0.05, out: 0.45, f(t) {
      const LOCK = [0.68, 0.94, 1.42, 1.5], RAT = [2.665, 2.76, 2.88], STEP = [3.575, 3.705, 3.83, 3.96, 4.09];
      const k0 = pose2({drop: 0.3, cb: -0.2, nb: -0.4, glow: 0.3}, both({o: 8, f: 3, u: 36, po: 1, pf: 0.2, pu: -0.8, tw: -0.6}));   // hands up...
      const k1 = pose2({drop: 3, hb: 0.18, cb: 0.45, nb: -0.6, glow: 0.4}, both({o: 10, f: 8, u: 12, po: 1, pf: -0.1, pu: 0.3, tw: -0.9}));   // ...slammed down, palms down
      const k2 = pose2({drop: 2.7, hb: 0.15, cb: 0.4, nb: -0.5, glow: 0.35}, both({o: 10.5, f: 8, u: 12.5, po: 1, pf: -0.2, pu: -0.3, tw: 0.9}));   // palms up under the turret
      const k3 = pose2({drop: 0.4, hb: -0.04, cb: -0.3, nb: -0.5, glow: 0.45}, both({o: 12, f: 4, u: 33, po: 1, pf: 0, pu: -1, tw: 0.9}));   // lifted it up
      const k4 = pose2({drop: 0.8, cb: 0.12, nb: -0.15, glow: 0.3}, both({o: 5, f: 8.5, u: 24, po: 1, pf: 0, pu: -1, tw: 0}));   // fists on the barrel
      const k5 = pose2({drop: 1.5, cb: 0.2, nb: -0.15, glow: 0.3}, both({o: 9.5, f: -1, u: 20, po: 1, pf: -0.5, pu: -0.6, tw: 0}));   // pulled it out: fists at its sides
      const k6 = pose2({drop: 0.2, cb: -0.35, nb: -0.45, glow: 0.8}, both({o: 17.5, f: 1.5, u: 30, po: 0.5, pf: 0, pu: -1, tw: 0.8}));   // power!
      const p = seq(t, [[0, k0], [0.05, k0], [0.26, k1, 'in'], [1.5, k1], [1.62, k2], [2.55, k3], [2.62, k4, 'out'], [2.665, k4], [2.7, mix(k4, k5, 1 / 3), 'out'],
        [2.76, mix(k4, k5, 1 / 3)], [2.8, mix(k4, k5, 2 / 3), 'out'], [2.88, mix(k4, k5, 2 / 3)], [2.93, k5, 'out'], [3.575, plus(k5, {drop: 0.5})], [3.7, k6, 'back']]);
      const grind = t > 1.62 && t < 2.55 ? 0.4 : 0, charge = t > 2.93 && t < 3.575 ? (t - 2.93) / 0.645 : 0;
      p.drop += 0.6 * pulse(t, [0.26], 0.1) + (t < 1.62 ? 0.5 * pulse(t, LOCK, 0.08) : 0);
      p.lu += quake(t, grind + 0.5 * charge); p.ru += quake(t + 0.04, grind + 0.5 * charge);
      p.z = pop1(t, 0, 0.14, 1) + pop1(t, 3.575, 0.3, 2);
      if (charge) p.glow = 0.3 + 0.45 * charge;
      if (t >= 3.575) p.glow += 0.5 * pulse(t, STEP, 0.1);
      p.fx = Math.max(pulse(t, [0.26], 0.3), 0.35 * pulse(t, LOCK, 0.1), 0.45 * pulse(t, [2.55], 0.15), 0.3 * pulse(t, RAT, 0.06), pulse(t, [3.575], 0.3), 0.5 * pulse(t, STEP.slice(1), 0.12));
      return p;
    }},
    hand: {len: 2.6, in: 0.22, out: 0.4, f(t, A, B) {
      const sA = A === 'l' ? 1 : -1;
      const low = both({o: 14.5, f: 6, u: 10, po: 0.6, pf: -0.4, pu: 0, tw: 0.9}, A), high = both({o: 13, f: 3, u: 29, po: 0.6, pf: -0.1, pu: -0.8, tw: 0.9}, A);
      const top = both({o: 8, f: 1.5, u: 38, po: 0.6, pf: 0.1, pu: -1, tw: 0.2}, A);
      let p;
      if (t < 1.43) {
        const k = riseAt(t);
        p = Object.assign(mix(low, high, k), rest(B), {drop: 2 - 1.4 * k, hb: 0.1 * (1 - k), cb: 0.3 - 0.4 * k, hs: 0.1 * sA * (1 - k), cs: 0.18 * sA * (1 - k), nb: -0.35 - 0.05 * k, glow: 0.25 + 0.2 * k});
        p[A + 'u'] += quake(t, t > 0.34 ? 0.45 : 0);
      } else {
        const k = EASE.back(cl((t - 1.43) / 0.14, 0, 1)), wave = t > 1.62 ? S((t - 1.62) * 11) * cl((t - 1.62) / 0.12, 0, 1) : 0;
        p = Object.assign(mix(high, top, k), rest(B), {drop: 0.6 - 0.4 * k, cb: -0.1 - 0.15 * k, nb: -0.35 - 0.15 * k, ns: 0.1 * wave * sA, glow: 0.45 + 0.4 * pulse(t, [1.43], 0.3), z: pop1(t, 1.43, 0.32, 2)});
        p[A + 'o'] += 3.5 * wave; p[A + 'tw'] += 0.3 * wave;
      }
      p.fx = Math.max(pulse(t, [1.43], 0.35), 0.25 * pulse(t, [0.34], 0.12));
      return p;
    }},
    spear: {len: 1.3, in: 0.16, out: 0.35, f(t) {
      const F = 0.68, g = cl((t - 0.16) / (F - 0.16), 0, 1);
      const seal = pose2({drop: 1.4, cb: 0.2, nb: 0.05, glow: 0.3}, both({o: 1.4, f: 8, u: 26, po: 1, pf: 0, pu: -1, tw: 1}));   // head bowed over its hands
      const burst = pose2({drop: 0.2, cb: -0.3, nb: -0.4, glow: 0.9}, both({o: 19, f: 0, u: 27, po: 0.5, pf: 0, pu: -1, tw: 0.4}));
      const p = t < F ? plus(seal, {ltw: 0.5 * S(t * 9), rtw: 0.5 * S(t * 9), lu: quake(t, 0.4 * g), ru: quake(t + 0.02, 0.4 * g), drop: 0.4 * g, glow: 0.3 * g})
        : mix(seal, burst, EASE.back(cl((t - F) / 0.12, 0, 1)));
      p.z = pop1(t, F, 0.28, 1.4);
      p.fx = pulse(t, [F], 0.35);
      return p;
    }},
    ball: {len: 1.1, in: 0.08, out: 0.32, f(t, A, B) {
      const D = [0.14, 0.42];
      const hi = both({o: 12.5, f: 7, u: 23, po: 1, pf: -0.1, pu: -0.6, tw: -0.9}, A), lo = both({o: 13, f: 7, u: 11, po: 1, pf: -0.1, pu: -0.2, tw: -0.9}, A);
      const cup = pose2({drop: 0.4, cb: 0.05, nb: -0.1}, both({o: 5, f: 8.5, u: 22, po: 1, pf: -0.3, pu: -0.8, tw: 0.9}));
      let p;
      if (t < 0.62) p = Object.assign(seq(t, [[0, hi], [0.14, lo, 'in'], [0.28, hi, 'out'], [0.42, lo, 'in'], [0.6, hi, 'out']]), rest(B),
        {drop: 0.9 + 1.1 * pulse(t, D, 0.1), cb: 0.18 + 0.18 * pulse(t, D, 0.1), nb: -0.3, glow: 0.25 + 0.4 * pulse(t, D, 0.12)});
      else p = mix(Object.assign({}, hi, rest(B), {drop: 0.9, cb: 0.18, nb: -0.3}), cup, EASE.out(cl((t - 0.62) / 0.15, 0, 1)));
      p.fx = 0.8 * pulse(t, D, 0.18);
      return p;
    }},
    crawler: {len: 1.25, in: 0.12, out: 0.32, f(t, A, B) {
      const C = [0.2, 0.5, 0.8], sA = A === 'l' ? 1 : -1;
      const out = both({o: 13, f: 10, u: 20, po: 1, pf: -0.3, pu: -0.5, tw: 1.1}, A), back = both({o: 8, f: 3, u: 26, po: 1, pf: -0.4, pu: -0.7, tw: 1.3}, A);
      let k = 0; for (const c of C) if (t >= c - 0.12 && t < c + 0.18) k = Math.max(k, S(PI * (t - c + 0.12) / 0.3));
      const p = Object.assign(mix(out, back, k), rest(B), {drop: 0.9, hb: 0.03 - 0.07 * k, cb: 0.06 - 0.22 * k, ns: -0.16 * sA, nb: -0.15 - 0.15 * k, glow: 0.25 + 0.25 * k});
      p.fx = 0.5 * pulse(t, C.map(c => c + 0.03), 0.15);
      return p;
    }},
    bear: {len: 1.55, in: 0.12, out: 0.38, f(t) {
      const low = pose2({drop: 2, hb: 0.16, cb: 0.45, nb: -0.5, glow: 0.25}, both({o: 11, f: 7, u: 11, po: 1, pf: -0.3, pu: -0.3, tw: 1}));
      const up = pose2({drop: 0.1, hb: -0.05, cb: -0.35, nb: -0.5, glow: 0.7}, both({o: 11, f: 2, u: 36, po: 0.7, pf: 0, pu: -1, tw: 0.9}));
      const wav = pose2({drop: 0.6, cb: 0.12, nb: -0.25, glow: 0.4}, both({o: 11, f: 9.5, u: 28, po: 1, pf: -0.2, pu: -0.8, tw: 1.2}));
      const p = seq(t, [[0, low], [0.15, low], [0.42, up, 'out'], [0.62, wav], [0.8, up], [0.98, wav], [1.15, up]]);
      p.z = pop1(t, 0.3, 0.32, 1.4);
      p.fx = Math.max(pulse(t, [0.38], 0.3), 0.4 * pulse(t, [0.62, 0.98], 0.15));
      return p;
    }},
    throw: {len: 0.75, in: 0.04, out: 0.32, f(t, A, B) {   // A: the throwing arm, whipped across from its own side, straight
      const sA = A === 'l' ? 1 : -1;
      const back = Object.assign({drop: 0.7, ct: 0.75 * sA, nt: -0.55 * sA, cb: 0.05, nb: -0.15}, both({o: 18, f: -2, u: 26, po: 0.6, pf: -0.6, pu: -0.4, tw: 0.3}, A), both({o: 8, f: 7, u: 23, po: 1, pf: 0, pu: -0.6}, B));
      const fwd = Object.assign({drop: 1.4, ct: -0.45 * sA, nt: 0.35 * sA, hb: 0.06, cb: 0.12, nb: -0.3, glow: 0.45}, both({o: 5, f: 12, u: 24.5, po: 1, pf: 0, pu: -1, tw: -0.4}, A), both({o: 13, f: -4, u: 19, po: 0.6, pf: -0.6, pu: 0}, B));
      const p = seq(t, [[0, back], [0.04, back], [0.19, fwd, 'out']]);
      p.fx = 0.6 * pulse(t, [0.14], 0.15);
      return p;
    }},
    lob: {len: 0.8, in: 0.05, out: 0.32, f(t, A, B) {
      const sA = A === 'l' ? 1 : -1;
      const back = Object.assign({drop: 1.6, cb: 0.35, ct: 0.35 * sA, nb: -0.4}, both({o: 11, f: -8, u: 13, po: 0.4, pf: -1, pu: 0, tw: 0.9}, A), both({o: 9, f: 6, u: 22, po: 1, pf: 0, pu: -0.6}, B));
      const fwd = Object.assign({drop: 0.3, cb: -0.12, ct: -0.2 * sA, nb: -0.35, glow: 0.45}, both({o: 6, f: 11, u: 29, po: 1, pf: 0, pu: -1, tw: 0.9}, A), both({o: 11, f: -1, u: 17, po: 0.5, pf: -1, pu: 0}, B));
      const p = seq(t, [[0, back], [0.05, back], [0.2, fwd, 'out']]);
      p.z = pop1(t, 0.15, 0.3, 1);
      p.fx = 0.6 * pulse(t, [0.17], 0.15);
      return p;
    }},
    send: {len: 0.9, in: 0.05, out: 0.32, f(t, A, B, a) {   // pointing with the arm on the side it goes (what the chest's turn doesn't cover, the arm does)
      const ph = Math.abs(a) * 0.55, wind = Object.assign({drop: 0.5, cb: -0.1, nb: -0.15}, both({o: 9, f: 1, u: 29, po: 1, pf: 0, pu: -1}, A), both({o: 9, f: 3, u: 19, po: 0.6, pf: -0.6, pu: 0}, B));
      const point = Object.assign({drop: 1.1, hb: 0.05, cb: 0.15, nb: -0.3, glow: 0.5}, both({o: 6.6 + 12 * S(ph), f: -1.1 + 12 * Math.cos(ph), u: 25, po: 1, pf: 0, pu: -1, tw: 0}, A), both({o: 12, f: -5, u: 19, po: 0.6, pf: -0.8, pu: 0}, B));
      const p = seq(t, [[0, wind], [0.04, wind], [0.13, point, 'back']]);
      p.fx = 0.6 * pulse(t, [0.13], 0.15);
      return p;
    }}
  };
  const actLen = k => ACTS[k] ? ACTS[k].len : 0;
  function act(base, kind, t, o = {}) {
    const Q = ACTS[kind];
    if (!Q || !(t >= 0) || t >= Q.len) return base;
    const w = Math.min(EASE.out(Math.min(1, t / Q.in)), EASE.io(Math.min(1, (Q.len - t) / Q.out)));
    const A = o.arm === 'r' ? 'r' : 'l', a = cl(o.a || 0, -1.1, 1.1);
    const g = plus(Q.f(t, A, A === 'l' ? 'r' : 'l', a), {ht: 0.15 * a, ct: 0.45 * a, nt: 0.35 * a});   // turned toward it
    const out = Object.assign({}, base);
    for (const n in g) { if (n === 'fx') continue; const b = n in base ? base[n] : DEF[n]; out[n] = b + (g[n] - b) * w; }
    out.fx = (g.fx || 0) * w;
    return out;
  }
  // from one pose to another, k of the way (every key either has; one the other leaves out is at rest there)
  function blend(a, b, k) { const o = {}; for (const n in a) o[n] = a[n]; for (const n in b) { const va = n in a ? a[n] : (DEF[n] || 0); o[n] = va + (b[n] - va) * k; } for (const n in a) if (!(n in b)) o[n] = a[n] + ((DEF[n] || 0) - a[n]) * k; return o; }

  const DANCES = window.LF_DANCES || {};
  for (const id in DANCES) if (!MOVES[id]) MOVES[id] = clip(DANCES[id]);
  const CELEBRATIONS = ((window.LF_CONFIG && LF_CONFIG.celebrations) || [{id: 'flex', name: 'Flex'}, {id: 'wiggle', name: 'Wiggle'}, {id: 'dance', name: 'Dance'}]).filter(c => MOVES[c.id]);
  const pose = (move, t) => (MOVES[move] || MOVES.idle)(Math.max(0, t));
  // the DJ in the top right corner of a match (index.html), rocking out behind his decks to the song: since, beats since its drop
  // (negative in its intro; a beat is 1, a bar 4); e, how loud it is round now (0-1). Feet planted, knees bouncing down on every
  // beat, head nodding, leaning over the decks; each two bars a move: both hands up for the drop, then hands on the decks (his
  // left scratching the record, his right on the mixer), a fist pumped on every beat, a hand to his headphones, a hand waved
  // over the crowd. In the intro, a hand on his headphones, cueing up. Hands on the decks are placed in the floor's frame (the
  // decks don't bob with him): his table's top at 17, the records 20 up, 10.5 either side of him (arena3d's DESK). sc: how far
  // his left hand has pushed its record (radians), for the booth.
  const DJ_ORDER = ['mix', 'pump', 'mix', 'cup', 'mix', 'wave', 'pump', 'mix'];
  function djHands(mode, b, E) {
    const hit = Math.exp(-(b - Math.floor(b)) * 5), deckL = {lo: 9, lf: 8, lu: 19.9, lsp: 1, lpo: 1, lpf: 0, lpu: -0.6, lfc: -0.5, lth: 0.3};
    const up = s => ({o: 8.4, f: 3.2, u: 29.5 + 4 * hit * E, sp: 0, po: 1, pf: 0.2, pu: -0.8, fc: -0.8, th: 0.6});   // hands up, spread
    switch (mode) {
      case 'hype': return Object.assign(both(up()), {glow: 0.4 + 0.5 * hit});
      case 'mix': { const s = Math.sin(b * PI * 4) * E;   // twice a beat
        return Object.assign({}, deckL, {lf: 8 + 1.1 * s, sc: 0.55 * s, ro: 2.3 + 0.8 * Math.sin(b * PI / 2), rf: 8.6, ru: 19.5, rsp: 1, rpo: 1, rpf: 0, rpu: -0.5, rfc: -0.3 + 0.15 * Math.sin(b * PI), rth: 0.2}); }
      case 'pump': return Object.assign({}, deckL, both({o: 7.8, f: 3.5, u: 28.5 + 4.5 * hit * E, sp: 0, po: 1, pf: 0.2, pu: -0.8, fc: 0.35}, 'r'));
      case 'wave': return Object.assign({}, deckL, both({o: 9 + 2.6 * Math.sin(b * PI / 2), f: 3, u: 32, sp: 0, po: 1, pf: 0, pu: -1, fc: -0.9, th: 0.4, ws: 0.3 * Math.cos(b * PI / 2)}, 'r'));
      default: return Object.assign({}, deckL, {lf: 8 + 0.4 * Math.sin(b * PI), ns: -0.13}, both({o: 11.4, f: 0.6, u: 31.2, sp: 0, po: 1, pf: -0.2, pu: -0.4, fc: -0.5, th: 0.3}, 'r'));   // 'cup': a hand to his headphones
    }
  }
  function dj(since, e = 0.8) {
    const intro = since < 0, E = intro ? 0.35 : 0.45 + 0.55 * Math.max(0, Math.min(1, e));
    const down = 0.5 + 0.5 * Math.cos(since * PI * 2), sway = Math.sin(since * PI / 2);
    const base = {drop: 0.35 + 1.25 * E * down, hb: 0.06, cb: 0.14 + 0.05 * E * down, nb: 0.1 + 0.17 * E * down, sx: 0.5 * E * sway, hs: 0.04 * sway, ct: 0.07 * Math.sin(since * PI / 4),
      nt: 0.08 * Math.sin(since * PI / 8), Fo: 1.3, Go: 1.3, Fy: 0.25, Gy: 0.25, glow: 0.22 + 0.35 * E * Math.exp(-(since - Math.floor(since)) * 5)};
    const sec = Math.floor(since / 8), u = since - sec * 8, mode = s => s < 0 ? 'cup' : s === 0 ? 'hype' : DJ_ORDER[(s - 1) % DJ_ORDER.length];
    const hands = s => Object.assign({sc: 0}, djHands(mode(s), since, E));   // (sc isn't a pose's: every move gives it)
    let h = hands(sec);
    if (u > 7.5 && mode(sec + 1) !== mode(sec)) { const k = EASE.io((u - 7.5) / 0.5), n = hands(sec + 1), sc = h.sc + (n.sc - h.sc) * k; h = mix(h, n, k); h.sc = sc; }   // into the next move over the last half beat
    return Object.assign(base, h, {glow: Math.max(base.glow, h.glow || 0)});
  }

  // the crowd on the club's stage (index.html), going wild to the song behind the railing: since, beats since its drop (negative
  // in its intro); e, how loud it is round now (0-1); i, which of them (each has its own order of moves and is a little off the
  // beat from the next). In the intro they nod along, some clapping. On the drop they all jump with both arms up; then every two
  // bars each moves on to its next: jumping with both fists high, one fist pumped on every beat, both arms swung side to side
  // over their heads, clapping over their heads, bouncing hard with hands on hips. Knees always bounce on the beat.
  const CHEER = ['jump', 'pump', 'wave', 'clap', 'pump', 'bounce', 'wave', 'jump'];
  function cheerHands(mode, b, ph, E, i) {
    const hit = Math.exp(-ph * 5), air = S(PI * ph), side = i % 2 ? -1 : 1;
    switch (mode) {
      case 'jump': return Object.assign({z: 4.6 * E * air ** 0.8, drop: 1.7 * E * (1 - air)}, both({o: 7.6, f: 3, u: 30.5 + 3.5 * air, po: 1, pf: 0.2, pu: -0.8}));
      case 'pump': { const k = side > 0 ? 'r' : 'l';
        return Object.assign(both({o: 9.4, f: 0.6, u: 15.8, po: 1, pf: 0.15, pu: 0.1}, side > 0 ? 'l' : 'r'), both({o: 7.4, f: 3.6, u: 26.5 + 7 * hit * E, po: 1, pf: 0.2, pu: -0.8}, k), {cs: 0.1 * side * hit}); }
      case 'wave': { const w = S(b * PI / 2 + i);   // over two beats: both arms to one side, then the other
        return {lo: 8.8 + 4.2 * w, lf: 2.5, lu: 31.5 - 1.5 * w, lpo: 1, lpf: 0, lpu: -1, ro: 8.8 - 4.2 * w, rf: 2.5, ru: 31.5 + 1.5 * w, rpo: 1, rpf: 0, rpu: -1, cs: -0.14 * w, hs: 0.05 * w}; }
      case 'clap': { const c = Math.max(0, Math.cos(ph * PI * 2)) ** 3;   // the hands meet on the beat
        return both({o: 1.6 + 4.6 * (1 - c), f: 5.2, u: 29 + 1.2 * c, po: 1, pf: -0.3, pu: -1, tw: 0.9}); }
      case 'bounce': return Object.assign({drop: 2.4 * E * (0.5 + 0.5 * Math.cos(ph * PI * 2)), nb: 0.22 * hit}, both({o: 9.4, f: 0.6, u: 15.8, po: 1, pf: 0.15, pu: 0.1}));
      case 'nodclap': { const c = Math.max(0, Math.cos(ph * PI * 2)) ** 3; return both({o: 1.4 + 4 * (1 - c), f: 7.5, u: 20.5, po: 1, pf: -0.35, pu: -1, tw: 0.9}); }
      default: return {lo: 10.6, lf: 1.6, lu: 16.4, ro: 10.6, rf: 1.6, ru: 16.4};   // 'nod': arms loose, just the head
    }
  }
  function cheer(since, e = 0.8, i = 0) {
    const E = since < 0 ? 0.4 : 0.6 + 0.4 * Math.max(0, Math.min(1, e)), b = since - ((i * 0.37) % 1) * 0.16, ph = b - Math.floor(b);
    const down = 0.5 + 0.5 * Math.cos(b * PI * 2), sway = S(b * PI / 2 + i * 1.7);
    const base = {drop: 0.3 + 1.1 * E * down, cb: 0.04, nb: 0.16 * E * down - 0.12, sx: 0.6 * E * sway, hs: 0.05 * sway, ct: 0.16 * S(b * PI / 4 + i * 1.3),
      nt: 0.28 * S(b * PI / 8 + i * 2.1), ns: 0.05 * sway, Fo: 1.5, Go: 1.5, Fy: 0.25, Gy: 0.25, glow: 0.2 + 0.45 * E * Math.exp(-ph * 5)};
    const sec = Math.floor(since / 8), u = since - sec * 8, mode = s => s < 0 ? (i % 2 ? 'nodclap' : 'nod') : s === 0 ? 'jump' : CHEER[(s + i * 3) % CHEER.length];
    let h = cheerHands(mode(sec), b, ph, E, i);
    if (u > 7.5 && mode(sec + 1) !== mode(sec)) h = mix(h, cheerHands(mode(sec + 1), b, ph, E, i), EASE.io((u - 7.5) / 0.5));   // into the next over the last half beat
    const o = Object.assign({}, base, h);
    if (h.drop != null) o.drop = Math.max(base.drop * 0.5, h.drop);   // (a jump's own crouch and lift)
    return o;
  }

  // ---------- the mesh ----------
  let unpacked = null;
  function load() {
    if (!ok) return Promise.reject(new Error('avatar: no mesh'));
    if (!unpacked) unpacked = (async () => {
      const raw = Uint8Array.from(atob(LB.mesh), c => c.charCodeAt(0));
      const buf = await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer();
      const n = M.verts, t = M.tris; let o = 0;
      const take = l => (o += l) - l;
      const off = {pos: take(n * 6), idx: take(t * 6), nrm: take(n * 3), mat: take(n * 2), ao: take(n), bone5: take(n * 2), w5: take(n), uv: take(n * 2), bone: take(n * 3), w: take(n * 2)};
      if (o !== buf.byteLength) throw new Error('avatar: mesh is ' + buf.byteLength + ' bytes, not ' + o);
      const mc = new Image(); mc.src = LB.mc; await mc.decode();
      return {buf, off, mc};
    })();
    return unpacked;
  }

  // ---------- drawing ----------
  const VS = `
attribute vec3 aP; attribute vec3 aN; attribute vec2 aM; attribute float aO; attribute vec3 aB; attribute vec2 aW; attribute vec2 aU;
uniform mat4 uB[${NB || 1}]; uniform mat4 uV; uniform mat4 uPr; uniform vec3 uQc; uniform vec3 uQh;
varying vec3 vN; varying vec2 vM; varying float vO; varying vec2 vU;
void main() {
  vec4 p = vec4(uQc + aP * uQh, 1.0);
  float w2 = max(1.0 - aW.x - aW.y, 0.0);
  mat4 S = uB[int(aB.x + 0.5)] * aW.x + uB[int(aB.y + 0.5)] * aW.y + uB[int(aB.z + 0.5)] * w2;
  vM = aM; vO = aO; vU = aU * 1.27;
  vN = (uV * (S * vec4(aN, 0.0))).xyz;
  gl_Position = uPr * uV * (S * p);
}`;
  // the suit's colour (LF_CONFIG.skins; the home robot uses it too): its white plastic, m0 from the plastic's matcap,
  // recoloured uSuit (uSa: 0 leaves it white) with a finish uFin: 0 plastic (the colour lit as the white was, its shine and
  // the lab's coloured lights kept), 1 metal (the chrome's reflections m2, coloured), 2 glow (lit from inside at its edges,
  // breathing with the visor's uGlow), 3 shimmer (metal whose colour turns with the surface). n: the view-space normal
  const SUIT = `
uniform vec3 uSuit; uniform float uSa; uniform float uFin;
vec3 suit(vec3 m0, vec3 m2, vec3 n, float glow) {
  if (uSa < 0.5) return m0;
  float L = dot(m0, vec3(0.299, 0.587, 0.114)), C = dot(m2, vec3(0.299, 0.587, 0.114));
  vec3 lights = m0 - vec3(L);
  float edge = pow(1.0 - clamp(n.z, 0.0, 1.0), 2.0);
  if (uFin > 2.5) {
    vec3 hue = 0.5 + 0.5 * cos(6.2832 * (n.x * 0.32 - n.y * 0.22 + edge * 0.5 + vec3(0.0, 0.33, 0.67)));
    return mix(uSuit, hue, 0.5) * (0.22 + C * 1.05) + vec3(pow(C, 6.0) * 0.7);
  }
  float lit = 0.12 + 0.95 * smoothstep(0.2, 1.0, L), shine = pow(max(L - 0.82, 0.0) / 0.18, 2.0) * 0.42;
  if (uFin > 1.5) return uSuit * lit * 0.9 + lights * 0.5 + vec3(shine) + uSuit * edge * (1.0 + glow * 2.0);
  if (uFin > 0.5) return uSuit * (0.2 + C * 1.1) + vec3(pow(C, 6.0) * 0.75);
  return uSuit * lit + lights * 0.7 + vec3(shine);
}`;
  // the home robot's look (white plastic, chrome rim, the glass dome glowing from below), its suit coloured (SUIT), its
  // glass recoloured for a player (uTint, uTa: how much), a rim of coloured light round its edge (uRim) and a white flash
  const FS = `
precision mediump float;
uniform sampler2D uMc; uniform float uGlow; uniform vec3 uTint; uniform float uTa; uniform vec3 uRim; uniform float uFlash;
varying vec3 vN; varying vec2 vM; varying float vO; varying vec2 vU;
vec3 mc(float i, vec2 uv) { return texture2D(uMc, vec2((i + uv.x) / 3.0, uv.y)).rgb; }
${SUIT}
void main() {
  vec3 n = normalize(vN);
  vec2 uv = vec2(n.x * 0.48 + 0.5, 0.5 - n.y * 0.48);
  float g = clamp(vM.x, 0.0, 1.0), r = clamp(vM.y, 0.0, 1.0), pl = max(1.0 - g - r, 0.0);
  float k = length(vU), lift = smoothstep(0.15, -0.75, vU.y);
  vec3 deep = mix(vec3(0.015, 0.07, 0.2), uTint * 0.16, uTa), lo = mix(vec3(0.05, 0.33, 0.55), uTint * 0.5, uTa), hi = mix(vec3(0.13, 0.52, 0.86), uTint * 1.05, uTa);
  vec3 gc = mix(lo, hi * (1.0 + uGlow), lift);
  gc = mix(gc, deep, smoothstep(0.5, 1.0, k) * 0.9 + smoothstep(0.25, 0.95, vU.y) * 0.45);
  vec2 wq = (vU - vec2(-0.12, 0.56)) / vec2(0.36, 0.13);
  gc += vec3(0.5, 0.8, 0.98) * 0.95 * (1.0 - smoothstep(0.55, 1.0, max(abs(wq.x), abs(wq.y))));
  gc += vec3(0.75, 0.9, 1.0) * max(dot(mc(1.0, uv), vec3(0.5, 0.35, 0.15)) - 0.42, 0.0) * 2.2;
  vec3 c = suit(mc(0.0, uv), mc(2.0, uv), n, uGlow) * pl + gc * g + mc(2.0, uv) * r;
  c *= mix(1.0, vO, 0.7 * (1.0 - 0.6 * (g + r)));
  c += uRim * pow(1.0 - clamp(n.z, 0.0, 1.0), 2.6) * (1.0 - g);
  gl_FragColor = vec4(mix(c, vec3(1.0), uFlash), 1.0);
}`;
  // the screens' own variant of the look (the 3D arena keeps FS as it is): uLit, how brightly it is lit (the loser on the
  // results, under 1); uKey, a coloured key light from uKeyD (view space: KEYDIR, high on the left), as the winner's gold
  const FSL = FS.replace('uniform float uFlash;', 'uniform float uFlash; uniform float uLit; uniform vec3 uKey; uniform vec3 uKeyD;')
    .replace('gl_FragColor = vec4(mix(c, vec3(1.0), uFlash), 1.0);', 'c = c * uLit + uKey * pow(max(dot(n, uKeyD), 0.0), 2.5) * (1.0 - 0.6 * g); gl_FragColor = vec4(mix(c, vec3(1.0), uFlash), 1.0);');
  const KEYDIR = nrm([-0.55, 0.62, 0.56]);
  // the floor: a pool of light (or a soft shadow) on z = 0, centre uC, radii uR
  const FVS = 'attribute vec2 aQ; uniform mat4 uV; uniform mat4 uPr; uniform vec3 uC; uniform vec2 uR; varying vec2 vT; void main() { vT = aQ; gl_Position = uPr * uV * vec4(uC.xy + aQ * uR, uC.z, 1.0); }';
  const FFS = 'precision mediump float; uniform vec4 uCol; uniform float uRing; varying vec2 vT; void main() { float d = length(vT); float a = uCol.a * pow(max(1.0 - d, 0.0), 1.6) + uRing * exp(-pow((d - 0.78) / 0.035, 2.0)); a = clamp(a, 0.0, 1.0); gl_FragColor = vec4(uCol.rgb * a, a); }';
  // the ground: a painted floor (a square texture) on z = 0, fading out at its edge into whatever is behind
  const GVS = 'attribute vec2 aQ; uniform mat4 uV; uniform mat4 uPr; uniform vec3 uC; uniform float uR; varying vec2 vT; void main() { vT = aQ; gl_Position = uPr * uV * vec4(uC.xy + aQ * uR, 0.0, 1.0); }';
  const GFS = 'precision mediump float; uniform sampler2D uT; uniform float uA; uniform float uFade; uniform vec3 uTint; varying vec2 vT; void main() { vec4 c = texture2D(uT, vT * 0.5 + 0.5); float a = uA * c.a * (1.0 - smoothstep(uFade, 1.0, length(vT))); gl_FragColor = vec4(c.rgb * uTint * a, a); }';
  // a mask, in the canvas's fractions (into the stencil only)
  const MVS = 'attribute vec2 aQ; void main() { gl_Position = vec4(aQ.x * 2.0 - 1.0, 1.0 - aQ.y * 2.0, 0.0, 1.0); }';
  const MFS = 'precision mediump float; void main() { gl_FragColor = vec4(0.0); }';

  function look(eye, tg, roll = 0) {
    const f = nrm(sub(tg, eye)); let r = nrm(cross(f, [0, 0, 1])), u = cross(r, f);
    if (roll) { const c = Math.cos(roll), s = Math.sin(roll), r2 = add(sc(r, c), sc(u, s)); u = add(sc(u, c), sc(r, -s)); r = r2; }
    return [r[0], u[0], -f[0], 0, r[1], u[1], -f[1], 0, r[2], u[2], -f[2], 0, -dot(r, eye), -dot(u, eye), dot(f, eye), 1];
  }
  // a perspective that puts the camera's axis at the middle of rect (canvas px) and fits fov (degrees) to rect's height
  function persp(W, H, rect, fov, n, f) {
    const [rx, ry, rw, rh] = rect, p = 2 * n * Math.tan(fov * PI / 360) / rh, mx = rx + rw / 2, my = ry + rh / 2;
    const l = -mx * p, r = (W - mx) * p, t = my * p, b = -(H - my) * p;
    return [2 * n / (r - l), 0, 0, 0, 0, 2 * n / (t - b), 0, 0, (r + l) / (r - l), (t + b) / (t - b), -(f + n) / (f - n), -1, 0, 0, -2 * f * n / (f - n), 0];
  }

  function stage(cv) {
    if (!ok) return null;
    const gl = cv.getContext('webgl', {alpha: true, premultipliedAlpha: true, antialias: true, depth: true, stencil: true});
    if (!gl) return null;
    let R = null, dead = false, err = null;
    const prog = (vs, fs) => {
      const p = gl.createProgram();
      for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
        const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error('avatar: ' + gl.getShaderInfoLog(s));
        gl.attachShader(p, s);
      }
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error('avatar: ' + gl.getProgramInfoLog(p));
      return p;
    };
    const ready = load().then(mesh => {
      if (dead) return false;
      const bot = prog(VS, FSL), flo = prog(FVS, FFS), msk = prog(MVS, MFS), gnd = prog(GVS, GFS);
      const U = {}; for (const k of ['uB', 'uV', 'uPr', 'uQc', 'uQh', 'uMc', 'uGlow', 'uTint', 'uTa', 'uRim', 'uFlash', 'uSuit', 'uSa', 'uFin', 'uLit', 'uKey', 'uKeyD']) U[k] = gl.getUniformLocation(bot, k);
      const FU = {}; for (const k of ['uV', 'uPr', 'uC', 'uR', 'uCol', 'uRing']) FU[k] = gl.getUniformLocation(flo, k);
      const GU = {}; for (const k of ['uV', 'uPr', 'uC', 'uR', 'uT', 'uA', 'uFade', 'uTint']) GU[k] = gl.getUniformLocation(gnd, k);
      const vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, mesh.buf, gl.STATIC_DRAW);
      const ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(mesh.buf, mesh.off.idx, M.tris * 3), gl.STATIC_DRAW);
      const qb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, qb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const mb = gl.createBuffer();
      const ATT = [['aP', 3, gl.SHORT, true, 'pos'], ['aN', 3, gl.BYTE, true, 'nrm'], ['aM', 2, gl.UNSIGNED_BYTE, true, 'mat'], ['aO', 1, gl.UNSIGNED_BYTE, true, 'ao'],
        ['aB', 3, gl.UNSIGNED_BYTE, false, 'bone'], ['aW', 2, gl.UNSIGNED_BYTE, true, 'w'], ['aU', 2, gl.BYTE, true, 'uv']].map(([name, ...a]) => [gl.getAttribLocation(bot, name), ...a]);
      const fQ = gl.getAttribLocation(flo, 'aQ'), mQ = gl.getAttribLocation(msk, 'aQ'), gQ = gl.getAttribLocation(gnd, 'aQ');
      const mcT = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, mcT);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, mesh.mc);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      R = {bot, flo, msk, gnd, U, FU, GU, vb, ib, qb, mb, ATT, fQ, mQ, gQ, mcT, off: mesh.off, tex: new Map()};
      return true;
    }).catch(e => { err = e; console.warn(e.message || e); return false; });
    const off = () => { for (const [l] of R.ATT) if (l >= 0) gl.disableVertexAttribArray(l); gl.disableVertexAttribArray(R.fQ); gl.disableVertexAttribArray(R.mQ); if (R.gQ >= 0) gl.disableVertexAttribArray(R.gQ); };
    function texOf(img) {               // a ground's picture on the GPU: sent once (never each frame), mipmapped when it can be
      let t = R.tex.get(img); if (t) return t;
      t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      const pot = v => v > 0 && (v & (v - 1)) === 0, mip = pot(img.width) && pot(img.height);
      if (mip) gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      R.tex.set(img, t); return t;
    }
    function size() {                  // the canvas's pixels follow its size on screen (up to 2x)
      const r = cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(r.width * dpr)), h = Math.max(1, Math.round(r.height * dpr));
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      return [w, h];
    }
    function draw(scene) {
      if (!R || dead || gl.isContextLost()) return false;
      const [W, H] = size();
      gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clearStencil(0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT | gl.STENCIL_BUFFER_BIT);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      (scene.views || []).forEach((v, vi) => {
        const id = vi + 1;
        if (v.mask) {                  // this view only inside its polygon
          off(); gl.useProgram(R.msk); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE);
          gl.enable(gl.STENCIL_TEST); gl.stencilFunc(gl.ALWAYS, id, 0xff); gl.stencilOp(gl.KEEP, gl.KEEP, gl.REPLACE); gl.colorMask(false, false, false, false);
          const pts = []; for (let i = 1; i + 1 < v.mask.length; i++) pts.push(...v.mask[0], ...v.mask[i], ...v.mask[i + 1]);
          gl.bindBuffer(gl.ARRAY_BUFFER, R.mb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pts), gl.STREAM_DRAW);
          gl.enableVertexAttribArray(R.mQ); gl.vertexAttribPointer(R.mQ, 2, gl.FLOAT, false, 0, 0);
          gl.drawArrays(gl.TRIANGLES, 0, pts.length / 2);
          gl.colorMask(true, true, true, true); gl.stencilFunc(gl.EQUAL, id, 0xff); gl.stencilOp(gl.KEEP, gl.KEEP, gl.KEEP);
        } else gl.disable(gl.STENCIL_TEST);
        const c = v.cam, rect = v.rect || [0, 0, 1, 1];
        const pr = persp(W, H, [rect[0] * W, rect[1] * H, rect[2] * W, rect[3] * H], c.fov || 30, c.near || 8, c.far || 900);
        const vw = look(c.eye, c.at, c.roll || 0);
        // a painted ground under everything (no depth)
        if (v.ground && v.ground.img && R.gQ >= 0) {
          const G = v.ground;
          off(); gl.useProgram(R.gnd); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE);
          gl.uniformMatrix4fv(R.GU.uPr, false, pr); gl.uniformMatrix4fv(R.GU.uV, false, vw);
          gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, texOf(G.img)); gl.uniform1i(R.GU.uT, 0);
          gl.uniform3f(R.GU.uC, (G.at || [0, 0])[0], (G.at || [0, 0])[1], 0); gl.uniform1f(R.GU.uR, G.r || 160);
          gl.uniform1f(R.GU.uA, G.a == null ? 1 : G.a); gl.uniform1f(R.GU.uFade, G.fade == null ? 0.55 : G.fade); gl.uniform3fv(R.GU.uTint, G.tint || [1, 1, 1]);
          gl.bindBuffer(gl.ARRAY_BUFFER, R.qb); gl.enableVertexAttribArray(R.gQ); gl.vertexAttribPointer(R.gQ, 2, gl.FLOAT, false, 0, 0);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        }
        // the floor first (no depth): pools of light, then each figure's shadow
        off(); gl.useProgram(R.flo); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE);
        gl.uniformMatrix4fv(R.FU.uPr, false, pr); gl.uniformMatrix4fv(R.FU.uV, false, vw);
        gl.bindBuffer(gl.ARRAY_BUFFER, R.qb); gl.enableVertexAttribArray(R.fQ); gl.vertexAttribPointer(R.fQ, 2, gl.FLOAT, false, 0, 0);
        const quad = (cx, cy, rx, ry, col, ring = 0) => {
          gl.uniform3f(R.FU.uC, cx, cy, 0.02); gl.uniform2f(R.FU.uR, rx, ry); gl.uniform4fv(R.FU.uCol, col); gl.uniform1f(R.FU.uRing, ring);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        };
        for (const f of v.floor || []) quad(f.at[0], f.at[1], f.r, f.r, f.col, f.ring || 0);
        for (const fg of v.figs) if (fg.shadow !== false) { const p = full(fg.pose); quad(p.x, p.y, 15 / (1 + p.z * 0.04), 10 / (1 + p.z * 0.04), [0, 0, 0, 0.42 / (1 + p.z * 0.06)]); }
        // the figures
        off(); gl.useProgram(R.bot); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK);
        gl.clear(gl.DEPTH_BUFFER_BIT);
        gl.bindBuffer(gl.ARRAY_BUFFER, R.vb);
        for (const [l, sz, type, norm, key] of R.ATT) if (l >= 0) { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, sz, type, norm, 0, R.off[key]); }
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, R.ib);
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, R.mcT); gl.uniform1i(R.U.uMc, 0);
        gl.uniformMatrix4fv(R.U.uPr, false, pr); gl.uniformMatrix4fv(R.U.uV, false, vw);
        gl.uniform3fv(R.U.uQc, M.q.c); gl.uniform3fv(R.U.uQh, M.q.h);
        for (const fg of v.figs) {
          const p = full(fg.pose);
          gl.uniformMatrix4fv(R.U.uB, false, bones(p));
          gl.uniform1f(R.U.uGlow, p.glow);
          gl.uniform3fv(R.U.uTint, fg.tint || [0, 0, 0]); gl.uniform1f(R.U.uTa, fg.tint ? 1 : 0);
          gl.uniform3fv(R.U.uRim, fg.rim || [0, 0, 0]); gl.uniform1f(R.U.uFlash, fg.flash || 0);
          gl.uniform1f(R.U.uLit, fg.lit == null ? 1 : fg.lit); gl.uniform3fv(R.U.uKey, fg.key || [0, 0, 0]); gl.uniform3fv(R.U.uKeyD, fg.keyDir || KEYDIR);
          gl.uniform3fv(R.U.uSuit, fg.suit ? fg.suit.col : [1, 1, 1]); gl.uniform1f(R.U.uSa, fg.suit ? 1 : 0); gl.uniform1f(R.U.uFin, fg.suit ? fg.suit.fin : 0);
          gl.drawElements(gl.TRIANGLES, M.tris * 3, gl.UNSIGNED_SHORT, 0);
        }
      });
      gl.disable(gl.STENCIL_TEST);
      return true;
    }
    function destroy() {
      if (dead) return; dead = true; R = null;
      try { const x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); } catch (e) {}
    }
    return {ready, draw, destroy, size, get error() { return err; }, get live() { return !!R && !dead; }, gl};
  }

  // a camera seeing h units of height round point tg, from azimuth az (0: straight in front, + from its left) and elevation el
  function orbit(tg, h, az = 0, el = 0.1, fov = 28, roll = 0) {
    const D = h / (2 * Math.tan(fov * PI / 360));
    return {eye: [tg[0] + D * Math.sin(az) * Math.cos(el), tg[1] - D * Math.cos(az) * Math.cos(el), tg[2] + D * Math.sin(el)], at: tg, fov, roll};
  }
  // draws scene(t) on a stage every frame, t in seconds from now, until stop() or the canvas leaves the page (then the
  // stage is let go); with reduced motion, one frame at o.still seconds. o.done: called once it stops
  function play(st, scene, o = {}) {
    let raf = 0, on = true, t0 = 0, t = 0;
    const cv = st.gl.canvas, still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stop = () => { if (!on) return; on = false; cancelAnimationFrame(raf); st.destroy(); if (o.done) o.done(); };
    const frame = now => {
      raf = 0;
      if (!on) return;
      if (!cv.isConnected) return stop();
      if (!t0) t0 = now;
      t = still ? (o.still || 0) : (now - t0) / 1000;
      try { st.draw(scene(t)); } catch (e) { console.warn(e); return stop(); }
      if (!still) raf = requestAnimationFrame(frame);
    };
    st.ready.then(r => { if (r && on) raf = requestAnimationFrame(frame); else if (!r) stop(); });
    return {stop, still, get on() { return on; }, get t() { return t; }, redraw() { if (still && on && st.live) frame(performance.now()); }};
  }
  // a figure's pose placed: the whole move turned by yaw about where it started (a dance that steps about steps the same
  // way round), then moved by x, y
  const place = (p, x = 0, y = 0, yaw = 0) => {
    const c = Math.cos(yaw), s = Math.sin(yaw), px = p.x || 0, py = p.y || 0;
    return Object.assign({}, p, {x: c * px - s * py + x, y: s * px + c * py + y, yaw: (p.yaw || 0) + yaw});
  };
  // a colour as "#rrggbb" to [r, g, b] 0..1
  const rgb = hex => { const h = String(hex || '').replace('#', ''); const v = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16); return isNaN(v) ? null : [(v >> 16 & 255) / 255, (v >> 8 & 255) / 255, (v & 255) / 255]; };
  // a skin's suit for a figure: {col, fin}, or null for the first skin (the robot as it was made) and any it doesn't know
  const FIN = {plastic: 0, metal: 1, glow: 2, shimmer: 3};
  function suit(id) {
    const S = (window.LF_CONFIG && LF_CONFIG.skins) || [], i = S.findIndex(s => s.id === id);
    return i > 0 ? {col: rgb(S[i].col) || [1, 1, 1], fin: FIN[S[i].finish] || 0} : null;
  }
  // where a posed robot's parts are, in model units: the middle of its helmet, its chest, its pelvis, each glove, each boot,
  // and the root (the floor under its middle). For cameras that follow it and effects that come off it (js/cine.js)
  function joints(p0) {
    if (!B) return null;
    const p = full(p0), bm = bones(p), m = n => Array.from(bm.subarray(BI[n] * 16, BI[n] * 16 + 16));
    const hd = m('head'), ch = m('chest'), pl = m('pelvis');
    return {root: [p.x, p.y, 0], head: at(hd, J.head), visor: at(hd, [J.head[0], J.head[1] - J.headR * 0.95, J.head[2] - 1.5]), chest: at(ch, [CX, CY, 21]), pelvis: at(pl, [CX, CY, 12]),
      handL: at(m('fore.L'), J.handL), handR: at(m('fore.R'), J.handR), footL: at(m('foot.L'), J.footL), footR: at(m('foot.R'), J.footR), top: at(hd, [J.head[0], J.head[1], J.head[2] + J.headR])};
  }
  // where point p lands on a W x H canvas seen by cam framing rect (fractions): [x px, y px, its depth in front of the camera]
  function project(cam, rect, W, H, p) {
    const r = rect || [0, 0, 1, 1], pr = persp(W, H, [r[0] * W, r[1] * H, r[2] * W, r[3] * H], cam.fov || 30, cam.near || 8, cam.far || 900), vw = look(cam.eye, cam.at, cam.roll || 0);
    const v = [0, 1, 2, 3].map(i => vw[i] * p[0] + vw[4 + i] * p[1] + vw[8 + i] * p[2] + vw[12 + i]);
    const c = [0, 1, 3].map(i => pr[i] * v[0] + pr[4 + i] * v[1] + pr[8 + i] * v[2] + pr[12 + i] * v[3]);
    return [(c[0] / c[2] * 0.5 + 0.5) * W, (0.5 - c[1] / c[2] * 0.5) * H, -v[2]];
  }
  // a move from outside (js/cine-wins.js): f(t) its pose t s in. Celebrations stay as LF_CONFIG lists them
  function addMove(id, f) { if (typeof f === 'function' && /^[a-zA-Z][\w-]{0,31}$/.test(id)) MOVES[id] = f; return !!MOVES[id]; }
  const KIT = {seq, mix, plus, both, hop, bump, walk, full, loopT, EASE, guard, hips, DEF};
  return {ok, load, stage, pose, bones, joints, project, addMove, KIT, has: id => CELEBRATIONS.some(c => c.id === id), hasMove: id => !!MOVES[id], dj, cheer, act, actLen, blend, ACTS: Object.keys(ACTS), headBone: BI.head, rgb, orbit, play, place, suit, SUIT, FS, CELEBRATIONS, MOVES: Object.keys(MOVES), DEF, EASE,
    pick: () => CELEBRATIONS[Math.floor(Math.random() * CELEBRATIONS.length)].id};
})();
