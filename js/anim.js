// The animation system: everything a character does is a clip on the one skeleton (js/rig.js). A clip is data: poses at times, how
// to ease between them, jumps, layers laid over, secondary motion, events. This file turns clips into poses; js/moves.js holds the
// clips; ANIMATION_GUIDE.md explains every field, and the animation lab (animation-lab/index.html) plays and inspects them.
//   LFAnim.clip(id, def)         adds a clip. def: {name, tags, len, loop, base, keys, tracks, jumps, follow, layers, move, add, fade, fx, events}
//   LFAnim.capture(id, data, def)  adds a dance from motion capture (js/dances.js) as one
//   LFAnim.sample(id, t, o)      its pose t seconds in (a flat pose: LFRig.DEF's numbers). Pure: the same t always gives the same pose,
//                                so a film, a replay or a test can jump about in it. o: {mirror, arm, a, k, ...} options the clip reads
//   LFAnim.events(id, a, b)      the clip's events between a (not included) and b (included) seconds in, loops counted: [{t, kind, id, data}]
//   LFAnim.landings(id, a, b)    ...and its landings, out of its jumps: [{t, high}] (high: how high it was)
//   LFAnim.pose(spec)            a pose written the readable way (degrees, body parts, named hands and places) as a flat pose
//   LFAnim.HANDS, SPOTS          the hand shapes (fist, open, point...) and the places a hand can be put (hip, knee, guard, cheek...)
//   LFAnim.mix(a, b, k)          between two poses: hands swing in arcs about the shoulder. blend(a, b, k): the same from one move to
//                                another, the feet stepping to their new places rather than sliding. plus(p, d): d added on top;
//                                over(base, top, part, k): only some parts of the body ('right', 'head', 'arms'...); mirror(p)
//   LFAnim.follow(f, t, lags)    secondary motion: parts trailing and overshooting what f(t) does, like things on springs
//   LFAnim.LAYERS, layer(id, f)  small motions to lay over any clip: breathe, sway, look, shiver, bob
//   LFAnim.mover(rest)           takes one robot from move to move without a cut: go(id, now), pose(now), steady(now), nudge(seconds)
//   LFAnim.player(o)             plays clips live: play(id, {fade}), layer(id, {part, k}), update(dt) -> pose, on(kind, f) for events
//   LFAnim.audit(id)             samples the whole clip and lists what is wrong with it: limits, reach, clipping, sliding feet, jerks
// Plain script, after js/rig.js; runs in Node too.
(G => {
  const R = G.LFRig, DEF = R.DEF, {cl, sstep} = R.M, PI = Math.PI, D2R = PI / 180, S = Math.sin;

  // ---------- easing: how a move leaves one pose and arrives at the next (k: 0 to 1) ----------
  // (the fast ones still get going over their first tenth: a body has weight, so nothing is at full speed from one frame to the next)
  const go = (f, r = 0.14) => { const v = 1 / (1 - r / 2); return k => f(k < r ? v * k * k / (2 * r) : v * (k - r / 2)); };
  const EASE = {
    lin: k => k, hold: k => k < 1 ? 0 : 1,
    in: k => k * k * k, out: go(k => 1 - (1 - k) ** 3), io: k => k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2,   // speeding up; slowing down; both
    soft: k => k * k * (3 - 2 * k), snap: k => k >= 1 ? 1 : 1 - Math.pow(2, -10 * k),                              // gently both; there almost at once
    back: go(k => 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2),                                                       // past the pose by a tenth, and back
    settle: go(k => 1 - Math.exp(-5.2 * k) * Math.cos(k * 9.4) * (1 - k), 0.06),                                           // past it, a little short, still: a heavy thing stopping
    throw: go(k => 1 - (1 - k) ** 3, 0.32), swing: go(k => 1 + 2.7 * (k - 1) ** 3 + 1.7 * (k - 1) ** 2, 0.32),                    // out and back for a whole arm or body thrown: they take a third of the way to get going
    wind: k => k < 0.28 ? -0.14 * S(k / 0.28 * PI) : 1 - (1 - (k - 0.28) / 0.72) ** 3                                  // a little the wrong way first (anticipation), then go
  };
  const ease = (e, k) => typeof e === 'function' ? e(k) : (EASE[e] || EASE.io)(k);

  // ---------- the readable way to write a pose ----------
  // A glove's shape: fc the fingers' curl, ix the index pointing, th the thumb out.
  const HANDS = {
    relaxed: {fc: -0.12, th: 0.12}, loose: {fc: 0, th: 0}, fist: {fc: 0.32, th: -0.05}, tight: {fc: 0.42, th: -0.1}, open: {fc: -0.62, th: 0.35}, flat: {fc: -0.8, th: 0.12}, spread: {fc: -0.85, th: 0.75},
    cup: {fc: -0.3, th: 0.3}, point: {fc: 0.34, ix: 1, th: 0.05}, thumb: {fc: 0.36, th: 1}, grip: {fc: 0.2, th: 0.1}
  };
  // Places to put a hand. at: the glove's middle, [out from the body's middle, forward, up], as the robot stands at rest; with: what
  // it then goes along with; elbow: which way that points; palm and the rest as in a hand's own spec, which can override any of them.
  const SPOTS = {
    side: {at: [11.0, 0.2, 14.9], hand: 'relaxed'},                                                                // hanging by the thigh
    hip: {at: [9.0, 1.4, 18.2], with: 'hips', elbow: [1, -0.35, 0.1], palm: 'back', knuckles: [-0.8, 0.1, -0.6], hand: 'fist'},       // a fist on the hip, the elbow out
    belt: {at: [6.2, 5.2, 18.0], with: 'hips', elbow: [1, -0.1, -0.1], turn: 20, hand: 'fist'},
    knee: {at: [7.6, 5.0, 13.4], with: 'floor', elbow: [1, -0.2, 0.2], turn: 70, bend: -28, hand: 'cup'},        // on the knee, as in a crouch
    heart: {at: [0.8, 6.6, 24.2], elbow: [1, 0, -0.5], palm: 'back', hand: 'cup'},
    guard: {at: [5.0, 9.4, 25.2], elbow: [0.8, -0.2, -1], turn: -10, hand: 'tight'},                              // a boxer's guard
    chin: {at: [3.4, 9.6, 27.2], elbow: [0.9, 0, -1], turn: -20, hand: 'fist'},
    cheek: {at: [12.6, 3.2, 31], with: 'head', elbow: [1, -0.2, -0.5], palm: 'in', hand: 'cup'},                   // the side of the helmet
    flex: {at: [13.1, 0.8, 31.2], elbow: [1, -0.15, -0.32], turn: -72, bend: 38, hand: 'tight'},                  // a biceps curl out to the side
    up: {at: [12.8, 2.2, 35.0], elbow: [1, -0.2, -0.4], turn: 10, hand: 'open'},                                  // straight up beside the helmet
    vee: {at: [14.6, 1.6, 33.2], elbow: [1, -0.2, -0.4], turn: 10, hand: 'fist'},                                 // up and out: a victory V
    wide: {at: [17.2, 0.6, 26], elbow: [0.3, -0.6, -1], turn: 20, hand: 'open'},                                  // straight out to the side
    out: {at: [7.2, 10.9, 25.2], elbow: [0.6, -0.1, -1], turn: 0, hand: 'fist'},                                  // straight out in front
    crossed: {at: [-0.5, 8.5, 21.6], elbow: [1, 0.1, -0.5], palm: 'back', reach: 18, hand: 'relaxed'},           // arms folded (short arms: each glove gets to the other forearm)
    behind: {at: [7.8, -6.2, 18.4], elbow: [0.5, -1, 0], turn: 0, hand: 'fist'}
  };
  const WAY = {in: [-1, 0, 0], out: [1, 0, 0], fwd: [0, 1, 0], back: [0, -1, 0], up: [0, 0, 1], down: [0, 0, -1]};
  const way = v => typeof v === 'string' ? WAY[v] || [0, 1, 0] : v, WITH = {floor: 'sp', hips: 'hp', head: 'hd'};
  function handInto(o, k, h) {
    if (typeof h === 'string') h = {on: h};
    const s = h.on ? Object.assign({}, SPOTS[h.on], h) : h;
    if (s.at) { o[k + 'o'] = s.at[0]; o[k + 'f'] = s.at[1]; o[k + 'u'] = s.at[2]; }
    if (s.by) { o[k + 'o'] = (o[k + 'o'] == null ? DEF[k + 'o'] : o[k + 'o']) + s.by[0]; o[k + 'f'] = (o[k + 'f'] == null ? DEF[k + 'f'] : o[k + 'f']) + s.by[1]; o[k + 'u'] = (o[k + 'u'] == null ? DEF[k + 'u'] : o[k + 'u']) + s.by[2]; }   // by: from its spot
    if (s.with || s.on || s.at) for (const w in WITH) o[k + WITH[w]] = s.with === w ? 1 : 0;
    if (s.elbow) { o[k + 'po'] = s.elbow[0]; o[k + 'pf'] = s.elbow[1]; o[k + 'pu'] = s.elbow[2]; o[k + 'pw'] = 1; }
    if (s.palm) { const v = way(s.palm); o[k + 'qo'] = v[0]; o[k + 'qf'] = v[1]; o[k + 'qu'] = v[2]; o[k + 'qw'] = 1; }
    if (s.knuckles) { const v = way(s.knuckles); o[k + 'ko'] = v[0]; o[k + 'kf'] = v[1]; o[k + 'ku'] = v[2]; o[k + 'kw'] = 1; }
    if (s.turn != null) o[k + 'wt'] = s.turn * D2R; if (s.bend != null) o[k + 'wb'] = s.bend * D2R; if (s.side != null) o[k + 'ws'] = s.side * D2R;
    if (s.shrug != null) o[k + 'cu'] = s.shrug * D2R; if (s.reach != null) o[k + 'cf'] = s.reach * D2R; if (s.muscle != null) o[k + 'mu'] = s.muscle;
    if (s.hand) { const H = typeof s.hand === 'string' ? HANDS[s.hand] : s.hand; if (!H) throw new Error(`LFAnim: no hand shape "${s.hand}"`); o[k + 'fc'] = H.fc || 0; o[k + 'ix'] = H.ix || 0; o[k + 'th'] = H.th || 0; }
  }
  function footInto(o, k, f) {
    if (f.at) { o[k + 'o'] = f.at[0]; o[k + 'f'] = f.at[1]; o[k + 'u'] = f.at[2] || 0; }
    if (f.turn != null) o[k + 'y'] = f.turn * D2R; if (f.heel != null) o[k + 'p'] = f.heel * D2R; if (f.knee != null) o[k + 'k'] = f.knee * D2R; if (f.air != null) o[k + 'h'] = f.air; if (f.square != null) o[k + 's'] = f.square;
  }
  const BODY = {hips: {shift: 'sx', fwd: 'sy', drop: 'drop', bend: 'hb', lean: 'hs', turn: 'ht'}, torso: {bend: 'cb', lean: 'cs', turn: 'ct', puff: 'puff'}, head: {nod: 'nb', tilt: 'ns', turn: 'nt'}, root: {x: 'x', y: 'y', z: 'z', turn: 'yaw', flip: 'pitch', roll: 'roll'}};
  const ANGLE = /^(hb|hs|ht|cb|cs|ct|nb|ns|nt|yaw|pitch|roll)$/, NAMED = {visor: 'glow', balance: 'bal', squash: 'squash'};
  // spec: {root, hips, torso, head, both | left | right, feet | leftFoot | rightFoot, visor, squash, balance}, angles in degrees; any
  // of a flat pose's own numbers (LFRig.DEF: radians) may stand beside them. An array: each laid over the one before
  function pose(spec, base) {
    const o = base ? Object.assign({}, base) : {};
    if (!spec) return o;
    if (typeof spec === 'string') return Object.assign(o, POSES[spec] || (() => { throw new Error(`LFAnim: no pose "${spec}"`); })());
    if (Array.isArray(spec)) return spec.reduce((b, s) => pose(s, b), o);
    if (spec.like) Object.assign(o, pose(spec.like));
    for (const k in spec) {
      const v = spec[k];
      if (BODY[k]) { if (typeof v === 'object') for (const n in v) { const c = BODY[k][n]; if (!c) throw new Error(`LFAnim: ${k} has no "${n}"`); o[c] = ANGLE.test(c) ? v[n] * D2R : v[n]; } }
      else if (k === 'both') { handInto(o, 'l', v); handInto(o, 'r', v); }
      else if (k === 'left') handInto(o, 'l', v); else if (k === 'right') handInto(o, 'r', v);
      else if (k === 'feet') { footInto(o, 'F', v); footInto(o, 'G', v); } else if (k === 'leftFoot') footInto(o, 'F', v); else if (k === 'rightFoot') footInto(o, 'G', v);
      else if (NAMED[k]) o[NAMED[k]] = v;
      else if (typeof v === 'number') o[k] = v;
    }
    return o;
  }
  // poses used again and again
  const POSES = {
    rest: {},
    stand: pose({hips: {drop: 0.3}, both: 'side', visor: 0.12}),                                                                   // at ease
    ready: pose({hips: {drop: 1.1, bend: 4}, torso: {bend: 5}, head: {nod: -4}, both: {at: [11.2, 3.0, 17.4], elbow: [0.7, -1, -0.2], turn: 15, hand: 'loose'}, feet: {at: [0.9, 0], turn: 4}, visor: 0.14}),
    proud: pose({hips: {drop: 0.25}, torso: {bend: -8, puff: 0.5}, head: {nod: -6}, both: 'hip', feet: {at: [1.3, 0], turn: 8}, visor: 0.4})
  };
  const define = (id, spec) => { POSES[id] = pose(spec); return POSES[id]; };

  // ---------- putting poses together ----------
  const at0 = (p, k) => k in p ? p[k] : DEF[k] || 0;
  const SH = {l: [R.AT.L.shoulder[0] - R.MID[0], R.MID[1] - R.AT.L.shoulder[1], R.AT.L.shoulder[2]], r: [R.MID[0] - R.AT.R.shoulder[0], R.MID[1] - R.AT.R.shoulder[1], R.AT.R.shoulder[2]]};
  // a hand k of the way from a to b: swung round its shoulder (a hand goes from place to place in an arc, not through the body)
  function arc(o, s, a, b, k) {
    const c = SH[s], n = ['o', 'f', 'u'], u = n.map((x, i) => at0(a, s + x) - c[i]), v = n.map((x, i) => at0(b, s + x) - c[i]), lu = Math.hypot(...u) || 1e-6, lv = Math.hypot(...v) || 1e-6;
    const d = cl((u[0] * v[0] + u[1] * v[1] + u[2] * v[2]) / (lu * lv), -1, 1), w = Math.acos(d), l = lu + (lv - lu) * k;
    if (w < 0.06 || w > 2.95) return;                   // as good as straight (or right across: no one way round)
    const sw = S(w), ka = S((1 - k) * w) / sw / lu, kb = S(k * w) / sw / lv;
    n.forEach((x, i) => { o[s + x] = c[i] + (u[i] * ka + v[i] * kb) * l; });
  }
  // a direction k of the way from a's to b's, turned from one to the other. (Straight between two that face opposite ways it would pass
  // through nothing, and whatever follows it would flip over in one frame. Those go round by `via`: a palm by way of the body and the floor.)
  const WAYS = [['pw', ['po', 'pf', 'pu'], [0.9, 0, -0.45]], ['qw', ['qo', 'qf', 'qu'], [-0.7, 0, -0.7]], ['kw', ['ko', 'kf', 'ku'], [-0.25, 0.95, -0.25]]];
  const turned = (u, v, k) => { const d = cl(u[0] * v[0] + u[1] * v[1] + u[2] * v[2], -1, 1), w = Math.acos(d); if (w < 0.02 || w > 3.12) return u.map((x, i) => x + (v[i] - x) * k); const p = S((1 - k) * w) / S(w), q = S(k * w) / S(w); return u.map((x, i) => x * p + v[i] * q); };
  function swingTo(o, s, n, a, b, k, via) {
    const un = p => { const v = n.map(x => at0(p, s + x)), l = Math.hypot(...v); return l > 1e-3 ? v.map(x => x / l) : null; }, u = un(a), v = un(b); if (!u || !v) return;
    const c = sstep(-0.75, -0.97, u[0] * v[0] + u[1] * v[1] + u[2] * v[2]); let r;
    if (c) { const m = u.map((x, i) => x + v[i] + via[i] * c), l = Math.hypot(...m) || 1; for (let i = 0; i < 3; i++) m[i] /= l; r = k < 0.5 ? turned(u, m, k * 2) : turned(m, v, k * 2 - 1); } else r = turned(u, v, k);
    for (let i = 0; i < 3; i++) o[s + n[i]] = r[i];
  }
  const copy = (p, names) => { if (!names) return Object.assign({}, p); const o = {}; for (const n of names) if (n in p) o[n] = p[n]; return o; };
  function mix(a, b, k, names) {                         // k of the way from a to b (a number either leaves out is at rest); k may pass 1 (an overshoot). names: only these numbers
    if (k === 0) return copy(a, names); if (k === 1) return copy(b, names);
    const o = {};
    if (names) { for (const n of names) if (n in a || n in b) { const va = at0(a, n); o[n] = va + (at0(b, n) - va) * k; } }
    else {
      for (const n in a) { const va = a[n], vb = n in b ? b[n] : DEF[n] || 0; o[n] = va + (vb - va) * k; }
      for (const n in b) if (!(n in a)) { const va = DEF[n] || 0; o[n] = va + (b[n] - va) * k; }
    }
    if ('lo' in o || 'lu' in o || 'lf' in o) arc(o, 'l', a, b, k); if ('ro' in o || 'ru' in o || 'rf' in o) arc(o, 'r', a, b, k);
    // a way to point (elbow, palm, knuckles). Both give it: it turns from one to the other. Only one does: it keeps to that one's way, its
    // weight coming or going (a palm's late and early, so the hand doesn't twist after it through the middle of a throw)
    for (const s of ['l', 'r']) for (const [w, n, via] of WAYS) {
      const wa = at0(a, s + w), wb = at0(b, s + w); if (!wa && !wb) continue;
      if (wa && wb) { if (s + n[0] in o) swingTo(o, s, n, a, b, k, via); continue; }
      for (const x of n) o[s + x] = at0(wa ? a : b, s + x); if (w === 'qw' && s + w in o) o[s + w] = wa ? wa * cl(1 - k, 0, 2) ** 2 : wb * cl(k, 0, 2) ** 2;
    }
    return o;
  }
  const put = (o, d, k = 1) => { for (const n in d) o[n] = at0(o, n) + d[n] * k; return o; };                       // d's numbers added to o itself
  const plus = (p, d, k = 1) => put(Object.assign({}, p), d, k);                                                    // the same on a copy: d is a difference, not a pose
  // the feet's way from one place to another: they step, one after the other (or both at once, in a little hop, when there is no time)
  const ballOf = (p, f) => { const A = R.AT[f === 'F' ? 'L' : 'R'].ball, s = f === 'F' ? 1 : -1, c = Math.cos(at0(p, 'yaw')), n = S(at0(p, 'yaw')), x = A[0] - R.MID[0] + s * at0(p, f + 'o'), y = A[1] - R.MID[1] - at0(p, f + 'f'); return [at0(p, 'x') + c * x - n * y, at0(p, 'y') + n * x + c * y]; };   // where on the floor a foot's ball is
  const footGap = (a, b, f) => { const p = ballOf(a, f), q = ballOf(b, f); return Math.hypot(q[0] - p[0], q[1] - p[1]) + Math.abs(at0(b, f + 'y') - at0(a, f + 'y')) * 4; };
  function stepInto(o, a, b, k, dur, air) {
    const dF = footGap(a, b, 'F'), dG = footGap(a, b, 'G'); if (dF < 0.2 && dG < 0.2) return o;
    if (air || at0(a, 'z') > 0.2 || at0(b, 'z') > 0.2) return o;
    const both = dF >= 0.2 && dG >= 0.2, quick = both && dur < 0.34, u = cl(k, 0, 1);
    const first = at0(b, 'sx') - at0(a, 'sx') > 0 ? 'G' : 'F';   // the foot the weight is leaving goes first
    for (const [f, d] of [['F', dF], ['G', dG]]) {
      if (d < 0.2) continue;
      const w = !both || quick ? u : f === first ? cl(u / 0.55, 0, 1) : cl((u - 0.45) / 0.55, 0, 1), g = EASE.soft(w);
      for (const n of ['o', 'f', 'y']) o[f + n] = at0(a, f + n) + (at0(b, f + n) - at0(a, f + n)) * g;
      const h = Math.min(2.4, 0.6 + 0.4 * d) * S(PI * w);
      if (quick) o.z = Math.max(at0(o, 'z'), Math.min(1.6, 0.4 + 0.25 * d) * 4 * w * (1 - w)); else o[f + 'u'] = at0(o, f + 'u') + h;
    }
    return o;
  }
  // a hand carried round the body at its own distance from the middle, never through it (swell: that much further out halfway): its own
  // side is 0, in front of it a quarter turn, and an arm never goes the other way round, behind the back and on
  function round(o, a, b, k, swell = 0) {
    for (const s of ['l', 'r']) {
      const ao = at0(a, s + 'o'), af = at0(a, s + 'f'), bo = at0(b, s + 'o'), bf = at0(b, s + 'f'), ra = Math.hypot(ao, af), rb = Math.hypot(bo, bf), ta = Math.atan2(af, ao), tb = Math.atan2(bf, bo), r = ra + (rb - ra) * k + swell, th = ta + (tb - ta) * k;
      o[s + 'o'] = r * Math.cos(th); o[s + 'f'] = r * S(th); o[s + 'u'] = at0(a, s + 'u') + (at0(b, s + 'u') - at0(a, s + 'u')) * k;
    }
    return o;
  }
  const blend = (a, b, k, dur = 0.3) => stepInto(round(mix(a, b, k), a, b, k), a, b, k, dur);
  const fadeOf = (a, b) => cl(0.14 + 0.011 * Math.max(...['l', 'r'].map(h => Math.hypot(...['o', 'f', 'u'].map(n => at0(a, h + n) - at0(b, h + n))))), 0.2, 0.42);   // how long to take from one move to another: as long as the hand with furthest to go needs
  const PART = {
    root: ['x', 'y', 'z', 'yaw', 'pitch', 'roll', 'squash'], hips: ['sx', 'sy', 'drop', 'hb', 'hs', 'ht', 'bal'], torso: ['cb', 'cs', 'ct', 'puff'], head: ['nb', 'ns', 'nt'],
    left: R.KEYS.filter(k => /^l[a-z]{1,2}$/.test(k)), right: R.KEYS.filter(k => /^r(?!oll)[a-z]{1,2}$/.test(k)), leftFoot: R.KEYS.filter(k => /^F./.test(k)), rightFoot: R.KEYS.filter(k => /^G./.test(k)), visor: ['glow']
  };
  Object.assign(PART, {arms: PART.left.concat(PART.right), feet: PART.leftFoot.concat(PART.rightFoot)});
  PART.lower = PART.hips.concat(PART.feet); PART.upper = PART.torso.concat(PART.head, PART.arms);
  PART.wrists = ['lwt', 'lwb', 'lws', 'rwt', 'rwb', 'rws']; PART.fingers = ['lfc', 'lix', 'lth', 'rfc', 'rix', 'rth'];
  const parts = p => [...new Set([].concat(p).flatMap(n => PART[n] || [n]))];
  function only(p, part) { const o = {}; for (const n of parts(part)) if (n in p) o[n] = p[n]; return o; }
  function over(base, top, part, k = 1) {                // top's pose for those parts of the body, laid over base's
    const ks = new Set(parts(part)), a = {}, b = {}; for (const n of ks) { a[n] = at0(base, n); b[n] = at0(top, n); }
    return Object.assign({}, base, mix(a, b, k));
  }
  const SWAP = {}; for (const k of PART.left) SWAP[k] = 'r' + k.slice(1); for (const k of PART.right) SWAP[k] = 'l' + k.slice(1); for (const k of PART.leftFoot) SWAP[k] = 'G' + k.slice(1); for (const k of PART.rightFoot) SWAP[k] = 'F' + k.slice(1);
  const FLIP = new Set(['x', 'yaw', 'roll', 'sx', 'hs', 'ht', 'cs', 'ct', 'ns', 'nt']);
  const mirror = p => { const o = {}; for (const n in p) o[SWAP[n] || n] = FLIP.has(n) ? -p[n] : p[n]; return o; };

  // ---------- secondary motion ----------
  // A part on a spring behind what drives it: its value is the driver's over the last moments, weighed as a spring answers a push, so
  // it trails by about lag seconds, swings a little past and settles. Worked out from t alone (nothing is remembered between frames).
  const TAPS = 9, KERNEL = (() => { const z = 0.5, w = 2 * z, wd = w * Math.sqrt(1 - z * z), h = []; let s = 0; for (let i = 0; i < TAPS; i++) { const x = (i + 0.5) * 0.85, v = Math.exp(-z * w * x) * S(wd * x); h.push([x, v]); s += v; } return h.map(([x, v]) => [x, v / s]); })();
  function follow(f, t, lags) {
    const p = f(t), o = Object.assign({}, p), by = {};
    for (const part in lags) { const L = lags[part]; if (L > 0) (by[L] = by[L] || []).push(...parts(part)); }
    for (const L in by) {
      const ks = by[L].filter(k => k in p), acc = new Float64Array(ks.length); if (!ks.length) continue;
      for (const [x, w] of KERNEL) { const q = f(Math.max(0, t - x * L * 0.5), ks); for (let i = 0; i < ks.length; i++) acc[i] += at0(q, ks[i]) * w; }   // (f is told which numbers are wanted: it may leave out the rest)
      for (let i = 0; i < ks.length; i++) o[ks[i]] = acc[i];
    }
    return o;
  }

  // ---------- small motions to lay over anything: (t, o) -> a difference to add ----------
  const LAYERS = {
    breathe(t, o) { const k = o.k == null ? 1 : o.k, w = t * PI * 2 * (o.hz || 0.3), b = S(w); return {puff: 0.32 * k * (0.5 + 0.5 * b), cb: -0.022 * k * b, nb: 0.016 * k * S(w - 0.6), drop: -0.07 * k * b, lcu: 0.04 * k * b, rcu: 0.04 * k * b, lu: 0.18 * k * S(w - 0.5), ru: 0.18 * k * S(w - 0.7)}; },
    sway(t, o) { const k = o.k == null ? 1 : o.k, s = S(t * PI * 2 * (o.hz || 0.16)); return {sx: 0.55 * k * s, hs: 0.03 * k * s, cs: -0.05 * k * s, ns: 0.02 * k * s, ct: 0.03 * k * S(t * PI * 2 * (o.hz || 0.16) * 0.5 + 1)}; },   // the weight from foot to foot, the shoulders countering the hips
    look(t, o) { const k = o.k == null ? 1 : o.k; return {nt: k * (0.16 * S(t * 0.53) + 0.06 * S(t * 1.31 + 1)), nb: k * 0.03 * S(t * 0.41 + 2), ns: k * 0.03 * S(t * 0.37)}; },
    shiver(t, o) { const k = o.k == null ? 1 : o.k; return {lu: 0.1 * k * S(t * 61), ru: -0.1 * k * S(t * 57), cs: 0.006 * k * S(t * 49)}; },
    bob(t, o) { const k = o.k == null ? 1 : o.k, b = Math.abs(S(t * PI * (o.hz || 2))); return {drop: 0.5 * k * (1 - b), nb: 0.03 * k * b, lu: 0.25 * k * b, ru: 0.25 * k * b}; }
  };

  // ---------- clips ----------
  const CLIPS = {};
  // keys: [[t, spec, ease into it]] in order -> flat poses that all have the same numbers
  function keysOf(list, base, where) {
    let prev = base; const ks = list.map(([t, spec, e], i) => { const p = pose(spec, spec && spec.keep ? prev : base); delete p.keep; prev = p; if (i && t < list[i - 1][0]) throw new Error(`LFAnim: ${where}: its keys are not in order at ${t}`); return {t, p, e: e || 'io'}; });
    const all = new Set(); for (const k of ks) for (const n in k.p) all.add(n);
    for (const k of ks) for (const n of all) if (!(n in k.p)) k.p[n] = n in base ? base[n] : DEF[n] || 0;
    return ks;
  }
  const feetIn = names => !names || names.some(n => n === 'z' || n[0] === 'F' || n[0] === 'G');
  function along(ks, t, air, names) {                    // the pose t s into a list of keys (names: only those numbers of it)
    const n = ks.length; if (t <= ks[0].t) return copy(ks[0].p, names); if (t >= ks[n - 1].t) return copy(ks[n - 1].p, names);
    let i = 1; while (t > ks[i].t) i++;
    const a = ks[i - 1], b = ks[i], d = b.t - a.t, u = (t - a.t) / d;
    if (b.e === 'flow') {                                // through the poses without stopping at any: a smooth curve by its neighbours
      const p0 = i > 1 ? ks[i - 2] : a, p3 = i + 1 < n ? ks[i + 1] : b, o = {}, u2 = u * u, u3 = u2 * u, h1 = 2 * u3 - 3 * u2 + 1, h2 = u3 - 2 * u2 + u, h3 = 3 * u2 - 2 * u3, h4 = u3 - u2;
      for (const k of names || Object.keys(a.p)) if (k in a.p) { const A = a.p[k], B = b.p[k], ma = p0 === a ? 0 : (B - p0.p[k]) / (b.t - p0.t) * d, mb = p3 === b ? 0 : (p3.p[k] - A) / (p3.t - a.t) * d; o[k] = h1 * A + h2 * ma + h3 * B + h4 * mb; }
      return feetIn(names) ? stepInto(o, a.p, b.p, u, d, air) : o;
    }
    const k = ease(b.e, u), o = mix(a.p, b.p, k, names); return feetIn(names) ? stepInto(o, a.p, b.p, u, d, air) : o;
  }
  // a jump: [when it leaves the floor, how long it is up, how high, {crouch, land, tuck, spin, flip, pre}]: the crouch before it
  // (pre: how long that takes), a push off that reaches the jump's own speed as the feet leave, the arc a thrown thing makes, the
  // legs tucking up and reaching down again, and a landing the knees take in from that speed: so nothing stops or starts dead
  function jumpInto(o, t, [t0, dur, h, j = {}]) {
    const cr = j.crouch == null ? Math.min(3.4, 1.0 + h * 0.4) : j.crouch, ld = j.land == null ? Math.min(3.6, 0.9 + h * 0.4) : j.land, v0 = 4 * h / dur, push = Math.min(0.16, 2 * cr / v0), pre = Math.max(j.pre || 0.2, push + 0.03), x = t - t0, u = x / dur, st = j.stretch == null ? 0.045 : j.stretch;
    const tau = ld * Math.E / v0, whole = () => { if (j.spin) o.yaw = at0(o, 'yaw') + PI * 2 * j.spin; if (j.flip) o.pitch = at0(o, 'pitch') + PI * 2 * j.flip; };   // (its turns, done)
    if (x < -pre || x > dur + 7 * tau) { if (x > dur) whole(); return false; }
    const addTo = (n, v) => { o[n] = at0(o, n) + v; };
    if (x < 0) {
      const c = x < -push ? EASE.soft((x + pre) / Math.max(0.01, pre - push)) : (x / push) ** 2 * (cr ? 1 : 0), d = cr * c, rise = Math.max(0.1, push * 0.6), hl = cr && x > -rise ? (1 + x / rise) ** 2 : 0;   // down, then up faster and faster, the heels coming up over the last tenth of a second
      addTo('drop', d); addTo('cb', 0.05 * d); addTo('squash', -0.012 * d + st * hl * Math.min(1, h / 4)); addTo('Fp', 0.35 * hl); addTo('Gp', 0.35 * hl); return false;
    }
    if (u <= 1) {
      const tk = (j.tuck == null ? 0.25 : j.tuck) * S(PI * u) ** 2, fast = Math.abs(1 - 2 * u);
      addTo('z', h * 4 * u * (1 - u)); addTo('Fu', tk * h * 0.8); addTo('Gu', tk * h * 0.8); addTo('squash', st * Math.min(1, h / 4) * (u < 0.5 ? fast : fast * 0.7) * Math.min(1, (1 - u) * 8));
      const off = cr ? 0.35 : 0.35 * sstep(0, 0.3, u), on = 1 - sstep(0.5, 0.97, u); addTo('Fp', off * on + 0.25 * S(PI * Math.min(1, u * 1.6))); addTo('Gp', off * on + 0.15 * S(PI * Math.min(1, u * 1.6)));   // toes pointing as it leaves, level to land
      if (j.spin) addTo('yaw', PI * 2 * j.spin * sstep(0.02, 0.98, u)); if (j.flip) addTo('pitch', PI * 2 * j.flip * EASE.soft(u));
      return true;
    }
    const y = x - dur, d = v0 * y * Math.exp(-y / tau) * (1 - sstep(4 * tau, 7 * tau, y));    // down from the landing's speed to its lowest, then up (and all the way, not a hair short)
    addTo('drop', d); addTo('cb', 0.045 * d); addTo('nb', 0.03 * d); addTo('squash', -0.014 * d); whole();
    return false;
  }
  const airAt = (d, t) => (d.jumps || []).some(([a, l]) => t > a && t < a + l);
  function clip(id, def) {
    if (!/^[a-zA-Z][\w.-]{0,39}$/.test(id)) throw new Error('LFAnim: a clip needs a plain name, not ' + id);
    const d = Object.assign({name: id, tags: []}, def, {id}), base = pose(d.base || 'stand');
    d.base0 = base; d.k = d.keys ? keysOf(d.keys, base, id) : null;
    d.tr = d.tracks ? Object.entries(d.tracks).map(([part, ks]) => ({part, set: parts(part), k: keysOf(ks, base, id + ' ' + part)})) : null;
    d.len = d.len || (d.k ? d.k[d.k.length - 1].t : 2);
    d.from = d.loop && d.loop.from || 0; d.ev = (d.events || []).map(([t, kind, name, data]) => ({t, kind, id: name, data: data || {}})).sort((a, b) => a.t - b.t);
    d.lay = (d.layers || []).map(l => typeof l === 'string' ? [l, {}] : [l[0], l[1] || {}]);
    for (const [l] of d.lay) if (!LAYERS[l]) throw new Error(`LFAnim: ${id}: no layer "${l}"`);
    CLIPS[id] = d; return d;
  }
  const localT = (d, t) => t < d.len || !d.loop ? t : d.from + (t - d.from) % (d.len - d.from);
  // a clip's jump at u, with what of it reaches over the place where the clip comes round: the crouch for one just after it begins before
  // it, the knees take in a landing just before it after it, and a jump on the way in is over and done with the second time round
  function leapInto(p, d, u, t, j) {
    const span = d.len - d.from, end = j[0] + j[1];
    if (!d.loop) return jumpInto(p, u, j);
    const J = j[3] || {}, still = J.spin || J.flip ? [j[0], j[1], j[2], Object.assign({}, J, {spin: 0, flip: 0})] : j;   // (its landing without its turns)
    if (t >= d.len && end <= d.from) { if (J.spin) p.yaw = at0(p, 'yaw') + PI * 2 * J.spin; if (J.flip) p.pitch = at0(p, 'pitch') + PI * 2 * J.flip; return; }
    jumpInto(p, u, j);
    if (j[0] >= d.from) { if (u - span < j[0]) { if (u - span > j[0] - 0.8) jumpInto(p, u - span, j); } if (t >= d.len && u + span - end < 1.2) jumpInto(p, u + span, still); }
  }
  function core(d, t, o, names) {                        // its keys, tracks and jumps, then its own procedure
    const u = localT(d, t);
    if (names && d.add && d.add.length > 3) names = undefined;   // (one that reads the pose so far needs all of it)
    let p;
    if (d.k) p = along(d.k, u, airAt(d, u), names); else p = copy(d.base0, names);
    if (d.tr) for (const T of d.tr) { const set = names ? names.filter(n => T.set.includes(n)) : T.set; if (!set.length) continue; const q = along(T.k, u, true, names && set); for (const n of set) if (n in q) p[n] = q[n]; }
    if (d.move) p = Object.assign(p, d.move(u, o, t, names));   // numbers set outright (names: the only ones wanted this time, if it can save work by that)
    if (d.jumps) for (const j of d.jumps) leapInto(p, d, u, t, j);
    if (d.add) put(p, d.add(u, o, t, p));               // and numbers added on
    return p;
  }
  function sample(id, t, o = {}) {
    const d = typeof id === 'string' ? CLIPS[id] || CLIPS.idle : id; t = Math.max(0, t);
    let p = d.follow ? follow((u, names) => core(d, u, o, names), t, d.follow) : core(d, t, o);
    for (const [l, lo] of d.lay) put(p, LAYERS[l](t, lo), lo.from != null ? sstep(lo.from, lo.from + 0.5, t) : 1);
    if (d.fx) p.fx = typeof d.fx === 'function' ? d.fx(localT(d, t), o) : pulses(localT(d, t), d.fx);
    if (o.mirror) p = mirror(p);
    return p;
  }
  // light on its beats: [[t, how bright, how long it lasts]...]
  const pulses = (t, l) => { let v = 0; for (const [a, k = 1, tau = 0.2] of l) if (t >= a) v = Math.max(v, k * Math.exp(-(t - a) / tau)); return v; };
  function events(id, a, b) {
    const d = CLIPS[id], out = []; if (!d || !d.ev.length || b <= a) return out;
    const span = d.len - d.from;
    for (const e of d.ev) {
      if (!d.loop) { if (e.t > a && e.t <= b) out.push({t: e.t, kind: e.kind, id: e.id, data: e.data}); continue; }
      for (let t = e.t; t <= b; t += span) { if (t > a) out.push({t, kind: e.kind, id: e.id, data: e.data}); if (e.t < d.from || !(span > 0)) break; }
    }
    return out.sort((x, y) => x.t - y.t);
  }
  function landings(id, a, b) {
    const d = CLIPS[id], out = []; if (!d || !d.jumps || b <= a) return out;
    const span = d.len - d.from;
    for (const [at, dur, high] of d.jumps) for (let t = at + dur; t <= b; t += span) { if (t > a) out.push({t, high}); if (!d.loop || at + dur < d.from || !(span > 0)) break; }
    return out.sort((x, y) => x.t - y.t);
  }
  // a gesture over another pose: clip id t s in, laid over base, eased in and out of it (def.fade: [in, out] s; def.part: the parts it takes)
  function gesture(base, id, t, o = {}) {
    const d = CLIPS[id]; if (!d || !(t >= 0) || t >= d.len) return base;
    const [fi, fo] = d.fade || [0.12, 0.35], w = Math.min(EASE.out(Math.min(1, t / fi)), EASE.io(Math.min(1, (d.len - t) / fo))), g = sample(id, t, o), fx = (g.fx || 0) * w; delete g.fx;
    const p = d.part ? over(base, g, d.part, w) : mix(base, g, w); p.fx = fx; return p;
  }
  // one clip after another, each `every` long, crossing into the next over the last `fade` of it (the DJ, the crowd)
  function chain(pick, t, {every = 8, fade = 0.5} = {}, o) {
    const n = Math.floor(t / every), u = t - n * every, a = pick(n), b = pick(n + 1), p = sample(a, t, o);
    return u > every - fade && a !== b ? mix(p, sample(b, t, o), EASE.io((u - every + fade) / fade)) : p;
  }

  // motion capture (js/dances.js, made by tools/rig/mocap.mjs) as a clip: played frame by frame, with a soft hop into it from standing
  // and, over its last half second, a hop from its end back to its start, so the feet change places in the air
  function capture(id, c, def = {}) {
    const nk = c.keys.length, L = c.n / c.fps, F = 0.55; let q = null;
    const at = u => {
      if (!q) { const s = G.atob(c.data), b = new Uint8Array(s.length); for (let i = 0; i < s.length; i++) b[i] = s.charCodeAt(i); q = new Uint16Array(b.buffer, 0, c.n * nk); }
      const f = cl(u * c.fps, 0, c.n - 1.001), i = Math.floor(f), k = f - i, o = {}; for (let j = 0; j < nk; j++) { const a = q[i * nk + j], b = q[(i + 1) * nk + j]; o[c.keys[j]] = c.lo[j] + (c.hi[j] - c.lo[j]) * (a + (b - a) * k) / 65535; }
      return o;
    };
    // from one pose to another in a little hop
    const hop = (a, b, u) => { const k = EASE.io(u), s = S(PI * u) ** 2; return plus(round(mix(a, b, k), a, b, k, 1.6 * s), {z: 1.6 * s, lu: 2 * s, ru: 2 * s}); };
    return clip(id, Object.assign({tags: ['celebrate', 'mocap'], len: L, loop: {from: F}, move: t => t < F ? hop(POSES.stand, at(t), t / F) : t > L - F ? hop(at(t), at(t - L + F), (t - L + F) / F) : at(t)}, def));
  }

  // ---------- one body going from move to move ----------
  // A mover keeps a robot moving without a cut, whatever it is told to do and in the middle of whatever else. The move it leaves runs on
  // while the next comes in, lands if it was in the air (its knees take the landing) and comes to rest; its turns are finished the way they
  // were going or the short way round, never unwound; feet that stand stay where they are until they step; a long way round (from a move
  // with its back to you), or back from where a dance has taken it, is a hop. rest(now): the pose when it is given no move. o.face: how far a clip's poses are turned to their left
  const WHOLE = PI * 2, SPINS = ['yaw', 'pitch', 'roll'];
  // a clip's jumps round t: air: how long it is still up (0: it stands), next: how long until it leaves the floor, past: how long since it landed
  function jumpsAt(id, t) {
    const d = CLIPS[id], o = {air: 0, next: 99, past: 99, j: null}; if (!d || !d.jumps) return o;
    const u = localT(d, t), span = d.len - d.from;
    for (const j of d.jumps) for (const n of d.loop ? [-1, 0, 1] : [0]) {
      if (n && j[0] < d.from || n < 0 && t < d.len || !n && t >= d.len && j[0] < d.from) continue;
      const a = j[0] + n * span - u, b = a + j[1]; if (a <= 0 && b > 0) { o.air = b; o.j = j; } else if (a > 0) o.next = Math.min(o.next, a); else o.past = Math.min(o.past, -b);
    }
    return o;
  }
  // whole turns a clip that loops has made by t by coming round again (a dance with a spin in it ends facing front, one turn on)
  const WINDS = {}; function windOf(id, t) {
    const d = CLIPS[id]; if (!d || !d.loop || t < d.len) return null;
    if (!WINDS[id] || WINDS[id][0] !== d) { const a = sample(id, d.len - 1e-4), b = sample(id, d.len + 1e-4); WINDS[id] = [d, ...SPINS.map(k => Math.round((at0(a, k) - at0(b, k)) / WHOLE))]; }
    const n = Math.floor((t - d.from) / (d.len - d.from)), w = WINDS[id].slice(1).map(v => v * n); return w.some(v => v) ? w : null;
  }
  const steady = (id, t) => { const J = jumpsAt(id, t); return !J.air && J.next > 0.24 && J.past > 0.3; };   // is it on its feet there, no jump about to start or still being landed?
  // where a foot's ankle is on the floor and which way it points; and a foot put there, whatever the root is doing (f: F the left, G the right)
  const ankleOf = (p, f) => { const A = R.AT[f === 'F' ? 'L' : 'R'].ankle, s = f === 'F' ? 1 : -1, yaw = at0(p, 'yaw'), c = Math.cos(yaw), n = S(yaw), x = A[0] - R.MID[0] + s * at0(p, f + 'o'), y = A[1] - R.MID[1] - at0(p, f + 'f'); return [at0(p, 'x') + c * x - n * y, at0(p, 'y') + n * x + c * y, yaw + s * at0(p, f + 'y')]; };
  function putFoot(p, f, [X, Y, h]) { const A = R.AT[f === 'F' ? 'L' : 'R'].ankle, s = f === 'F' ? 1 : -1, yaw = at0(p, 'yaw'), c = Math.cos(yaw), n = S(yaw), x = X - at0(p, 'x'), y = Y - at0(p, 'y'); p[f + 'o'] = s * (c * x + n * y - A[0] + R.MID[0]); p[f + 'f'] = A[1] - R.MID[1] + n * x - c * y; p[f + 'y'] = s * (h - yaw); }
  const farOf = (p, q) => Math.hypot(q[0] - p[0], q[1] - p[1]) + Math.abs(q[2] - p[2]) * 4;
  const HOP = {up: 0.13, down: 0.7};                     // a hop: when it leaves the floor and lands (of the whole)
  // r of the way (in time) across from a to b, as plan says
  function cross(a, b, r, plan) {
    a = Object.assign({}, a); SPINS.forEach((k, i) => { if (plan.turns[i]) a[k] -= WHOLE * plan.turns[i]; });
    const u = plan.hop ? sstep(0.08, HOP.down + 0.04, r) : EASE.soft(r), o = round(mix(a, b, u), a, b, u);
    if (plan.hop || plan.land) {                        // in the air: the feet go to their new places, and all of it is round and over them, by the time it lands
      const w = plan.hop ? cl((r - HOP.up) / (HOP.down - HOP.up), 0, 1) : EASE.soft(cl(r / plan.land, 0, 1)), g = plan.hop ? EASE.soft(w) : w;
      for (const k of ['x', 'y', ...SPINS]) if (k in a || k in b) o[k] = at0(a, k) + (at0(b, k) - at0(a, k)) * g;
      for (const f of ['F', 'G']) for (const n of 'ofy') o[f + n] = at0(a, f + n) + (at0(b, f + n) - at0(a, f + n)) * g;
      if (plan.land) o.z = at0(a, 'z') + at0(b, 'z') * u;
      else {
        const y = cl((r - HOP.down) / (1 - HOP.down), 0, 1), dip = 1.2 * S(PI * cl(r / (HOP.up * 1.5), 0, 1)) ** 2 + 4 * plan.hop * (1 - HOP.down) / (HOP.down - HOP.up) * y * (1 - y) ** 2;   // down before it, and into the knees after
        o.z = at0(o, 'z') + plan.hop * 4 * w * (1 - w); o.drop = at0(o, 'drop') + dip; o.cb = at0(o, 'cb') + 0.05 * dip; for (const f of ['Fp', 'Gp']) o[f] = at0(o, f) + 0.3 * S(PI * w);
      }
    } else for (const f of ['F', 'G']) {                 // on the floor: one foot, then the other
      const p = ankleOf(a, f), q = ankleOf(b, f), d = farOf(p, q), w = plan.both ? (f === plan.first ? cl(r / 0.6, 0, 1) : cl((r - 0.4) / 0.6, 0, 1)) : r, g = EASE.soft(w);
      putFoot(o, f, p.map((v, i) => v + (q[i] - v) * g)); o[f + 'u'] = at0(o, f + 'u') + Math.min(2.4, 0.6 + 0.4 * d) * sstep(0.15, 0.7, d) * S(PI * w) ** 1.5;
    }
    return o;
  }
  function mover(rest, {face = 0} = {}) {
    let cur = null;
    const turned = p => { if (!face) return p; const c = Math.cos(face), n = S(face), x = at0(p, 'x'), y = at0(p, 'y'); return Object.assign({}, p, {x: c * x - n * y, y: n * x + c * y, yaw: at0(p, 'yaw') + face}); };
    function clock(n, now) {                             // how far into its clip n is: once it is left it runs on until it lands, then slows to a stop (before it would jump again)
      const L = n.leave; if (!L || now <= L.at) return n.t + (now - n.t0) * n.speed;
      const x = now - L.at, b = n.t + (L.at - n.t0) * n.speed, v = L.air, k = cl((x - v) / L.rest, 0, 1); return b + (x <= v ? x : v + L.run * (1 - (1 - k) ** (L.rest / L.run))) * n.speed;
    }
    function own(n, now) {
      if (n.still) return n.still; if (!n.id) return rest(now);
      const t = Math.max(0, clock(n, now)), w = windOf(n.id, t), p = turned(sample(n.id, t, n.o)); return w ? Object.assign({}, p, ...SPINS.map((k, i) => w[i] ? {[k]: at0(p, k) + w[i] * WHOLE} : null)) : p;
    }
    function at(n, now) {
      const p = own(n, now), x = now - n.s; if (!n.from || x >= n.len + n.plan.knees) return p;
      const o = x < n.len ? cross(at(n.from, now), p, cl(x / n.len, 0, 1), n.plan) : Object.assign({}, p);
      if (n.plan.j) { const j = n.plan.j, y = x - n.plan.air; if (y > 0) { const q = {}; jumpInto(q, j[0] + j[1] + y, [j[0], j[1], j[2], Object.assign({}, j[3], {spin: 0, flip: 0})]); put(o, q, EASE.soft(cl(x / n.len, 0, 1))); } }   // the landing it was on its way to, all of it
      return o;
    }
    const M = {
      // on to clip id (null: at rest), at o.at seconds into it; o.fade: how long to take (worked out, if not said); o.speed. The rest of o goes to the clip
      go(id, now, o = {}) {
        if (id && !CLIPS[id]) return M;
        const was = cur, n = cur = {id: id || null, o, t: o.at || 0, t0: now, s: now, speed: o.speed || 1, from: null, len: 0, plan: null};
        if (!was || o.fade === 0) return M;
        let w = was, deep = 0; while (w.from && now - w.s < w.len + w.plan.knees && deep < 3) { w = w.from; deep++; } if (w.from) { const still = at(w, now); w.from = null; w.still = still; }   // (a pick on a pick on a pick: the oldest of them stands still)
        const J = was.id ? jumpsAt(was.id, clock(was, now)) : {air: 0, next: 99, j: null}, air = J.air / was.speed, up = air > 0.12, A0 = at(was, now), B0 = own(n, now), off = (a, b) => SPINS.map(k => Math.round((at0(a, k) - at0(b, k)) / WHOLE));
        was.leave = {at: now, air: up ? air : 0, rest: 0.4, run: 0.2};
        const B1 = own(n, now + 0.3), reach = Math.max(...['l', 'r'].map(h => Math.hypot(...['o', 'f', 'u'].map(k => at0(A0, h + k) - at0(B1, h + k))))), feet = ['F', 'G'].map(f => farOf(ankleOf(A0, f), ankleOf(B0, f)));
        let len = o.fade || cl(0.2 + 0.011 * reach, 0.28, 0.46); if (up) len = Math.max(len, air + 0.18);
        const lead = () => { was.leave.rest = Math.max(0.05, len - was.leave.air); was.leave.run = cl((J.next / was.speed - was.leave.air) * 0.9, 0.004, was.leave.rest / 2); };   // (it may not jump again as it goes)
        lead(); const A1 = at(was, now + len), T0 = off(A1, B0), about = Math.abs(at0(A1, 'yaw') - T0[0] * WHOLE - at0(B0, 'yaw')) > 0.75;
        const hop = up || o.fade ? 0 : about ? 3.4 : Math.hypot(at0(A0, 'x') - at0(B0, 'x'), at0(A0, 'y') - at0(B0, 'y')) > 1.9 ? 1.6 : 0;   // how high it hops: well up to turn about, a little to come back from where a dance has taken it
        if (hop) { len = about ? 0.62 : Math.max(len, 0.42); lead(); }
        if (hop && about) { n.t0 = now + len * (id && jumpsAt(id, n.t).next < 0.3 ? 0.62 : 0.3); }   // (and what it goes on to waits for it, till it has landed if it is a jump too)
        const turns = hop && about ? T0 : off(A1, own(n, now + len));
        n.from = was; n.len = len; n.plan = {turns, hop, land: up ? Math.min(0.95, air / len) : 0, air, j: up ? J.j : null, knees: up ? 0.6 : 0, both: feet[0] > 0.3 && feet[1] > 0.3, first: at0(B0, 'sx') - at0(A0, 'sx') > 0 ? 'G' : 'F'};
        return M;
      },
      pose(now) { if (!cur) return rest ? rest(now) : sample('idle', now); if (cur.from && now - cur.s >= cur.len + cur.plan.knees) cur.from = null; return at(cur, now); },
      time: now => cur ? Math.max(0, clock(cur, now)) : 0,
      nudge(t) { if (cur) cur.t += t; return M; },      // its clip that much further on (a little at a time: a dance kept to its song)
      steady: now => !cur || !cur.id || steady(cur.id, clock(cur, now)),
      get id() { return cur && cur.id; }, get o() { return cur && cur.o; }, get fading() { return !!(cur && cur.from); }
    };
    return M;
  }

  // ---------- playing live ----------
  function player(o = {}) {
    let now = 0, last = null; const lays = new Map(), ears = [], M = mover(null);
    const fire = list => { for (const e of list) for (const [k, f] of ears) if (k === '*' || k === e.kind) f(e); };
    const P = {
      play(id, q = {}) { if (!CLIPS[id]) return P; M.go(id, now, q); fire(CLIPS[id].ev.filter(e => e.t === 0 && !q.at)); return P; },
      layer(id, q = {}) { if (q.off) lays.delete(id); else lays.set(id, {t: 0, k: q.k == null ? 1 : q.k, part: q.part, add: LAYERS[id] ? q : null, o: q}); return P; },
      on(kind, f) { ears.push([kind, f]); return P; },
      update(dt) {
        if (!M.id) P.play('idle');
        const a = M.time(now); now += dt; fire(events(M.id, a, M.time(now)));
        let p = M.pose(now);
        for (const [id, L] of lays) {
          L.t += dt;
          if (L.add) p = plus(p, LAYERS[id](L.t, L.add), 1);
          else if (CLIPS[id]) { const d = CLIPS[id]; if (!d.loop && L.t >= d.len) { lays.delete(id); continue; } fire(events(id, L.t - dt, L.t)); const g = gesture(p, id, L.t, L.o); p = L.part ? over(p, g, L.part, L.k) : mix(p, g, L.k); }
        }
        return last = p;
      },
      get clip() { return M.id; }, get t() { return M.time(now); }, get pose() { return last; }, seek(t) { M.nudge(t - M.time(now)); return P; }
    };
    if (o.clip) P.play(o.clip, o); return P;
  }

  // ---------- checking a whole clip ----------
  // Every `step` s of it: each pose's own troubles (LFRig.check; its balance only while it stands still), feet that slide while they
  // bear weight, and parts that pop (one frame far faster than those round it: what a wrong turn of an elbow or a hand pushed through
  // the body looks like; hits: [s...] in a clip are its blows, meant to stop dead).
  // What is over in a tenth of a second and is slight isn't listed: nobody sees it.
  function audit(id, o = {}) {
    const d = CLIPS[id], step = o.step || 1 / 60, end = o.len || (d.loop ? Math.min(40, d.from + (d.len - d.from) * 2) : d.len + 0.5), out = [], seen = {}, slide = {L: 0, R: 0}, F = []; let fast = 0;
    const put = (t, i) => { const k = i.kind + i.part + (i.with || ''), w = seen[k]; if (!w) { seen[k] = Object.assign({t: +t.toFixed(3), from: +t.toFixed(3), times: 1}, i); out.push(seen[k]); } else { w.times++; w.until = +t.toFixed(3); if (i.by > w.by) Object.assign(w, {t: +t.toFixed(3), by: i.by, says: i.says}); } };
    const n = Math.floor(end / step + 1e-9) + 1;
    for (let i = 0; i < n; i++) {
      const t = i * step, p = R.full(sample(id, t, o.o || {})); delete p.fx;
      if (Object.values(p).some(v => !isFinite(v))) { put(t, {kind: 'nan', part: 'pose', by: 99, says: 'a number in its pose is not a number'}); F.push(null); continue; }
      const W = R.solve(p), at = {head: R.place(W, 'head', R.HEAD.c), hips: W.x[0]}; for (const s of ['L', 'R']) { at['hand' + s] = W.hand[s].at; at['elbow' + s] = W.hand[s].elbow; for (const e of ['ball', 'heel']) at[e + s] = R.place(W, 'foot' + s, R.AT[s][e]); if (d.travel) { at['ball' + s][1] -= d.travel * t; at['heel' + s][1] -= d.travel * t; } }
      const was = F[i - 1], f = {t, at, pl: {L: W.foot.L.planted, R: W.foot.R.planted}, v: {}}; F.push(f);
      if (was) for (const k in at) { f.v[k] = R.M.len(R.M.sub(at[k], was.at[k])); fast = Math.max(fast, f.v[k] / step); }
      if (was) for (const s of ['L', 'R']) if (f.pl[s] > 0.95 && was.pl[s] > 0.95) { const m = Math.min(...['ball' + s, 'heel' + s].map(e => Math.hypot(at[e][0] - was.at[e][0], at[e][1] - was.at[e][1]))); slide[s] += m; if (m / step > 4) put(t, {kind: 'slide', part: 'foot' + s, by: +(m / step).toFixed(1), says: `the ${s === 'L' ? 'left' : 'right'} foot slides ${m.toFixed(2)} in a frame while it stands`}); }
      if (i % 3 === 0) { const still = was && f.v.hips + f.v.head < 0.1; for (const x of R.check(p)) if (x.kind !== 'balance' || still) put(t, x); }
    }
    for (let i = 3; i + 2 < n; i++) if (F[i] && F[i - 2] && F[i + 2] && F[i - 2].v && F[i].v.head != null) for (const k in F[i].v) { const v = F[i].v[k], r = Math.max(F[i - 2].v[k] || 0, F[i + 2].v[k] || 0); if (v > 1.3 * step * 60 + 2.4 * r && !(d.hits || []).some(h => Math.abs(localT(d, F[i].t) - h) < 0.06)) put(F[i].t, {kind: 'pop', part: k, by: +v.toFixed(1), says: `${k} pops ${v.toFixed(1)} in one frame`}); }
    return {id, issues: out.filter(i => i.times > 2 || !/^(reach|clip|balance|limit)$/.test(i.kind) || i.by > 2).sort((a, b) => b.by - a.by), slide, fastest: +fast.toFixed(0), frames: n};
  }

  // ---------- helpers for a clip's own procedures (move, add) ----------
  const bump = (u, a, w = 0.45, up = 0.12) => u < a || u > a + w ? 0 : u < a + up ? EASE.soft((u - a) / up) : 1 - EASE.io((u - a - up) / (w - up));   // up quickly at a, back down by a + w
  const pulse = (t, at, d = 0.2) => { let v = 0; for (const b of at) if (t >= b) v = Math.max(v, Math.exp(-(t - b) / d)); return v; };            // hits at those times, each dying away
  const beat = (ph, d = 5) => Math.max(Math.exp(-ph * d), sstep(0.84, 1, ph));                                                                        // a hit on every beat, ph 0-1 through it: struck just in time, then dying away
  const ring = (t, a, hz = 5, tau = 0.18) => t < a ? 0 : S((t - a) * PI * 2 * hz) * Math.exp(-(t - a) / tau);                                      // a thing left quivering after a
  const quake = (t, k, f = 62) => k * S(t * f);                                                                                                     // a fast tremble
  // walking toward the camera (-y), each foot's place fixed while it bears weight, so nothing slides: heel down first, rolling over the
  // foot and off the toes, the hips over the standing foot and turning with the leg, the shoulders and arms the other way.
  // o: {T: seconds a step, s: the stride, n: steps (none: for ever, on the spot), lift, swagger: how much the body plays along}
  function gait(t, o = {}) {
    const T = o.T || 0.42, s = o.s || 7, lift = o.lift == null ? 2.2 : o.lift, sw = o.swagger == null ? 1 : o.swagger, n = o.n || 0, k = Math.max(0, n ? Math.min(n, t / T) : t / T), i = n ? Math.min(n - 1, Math.floor(k)) : Math.floor(k), u = k - i, m = i % 2;
    const place = (foot, j) => { const own = Math.abs(j % 2) === (foot ? 0 : 1) ? j : j - 1, x = n && own <= 0 ? 0 : own * s / 2; return n && j >= n ? Math.max((n - 1) * s / 2, 0) : x; };   // where each foot stands after j steps (the last one comes up beside the other)
    const pa = [place(0, i), place(1, i)], pb = [place(0, i + 1), place(1, i + 1)], mid = (a, b) => (a + b) / 2;
    const r0 = mid(...pa), r1 = mid(...pb), root = r0 + (r1 - r0) * (n && k >= n ? 1 : u), w = EASE.soft(u), still = n && k >= n, feet = [0, 1].map(f => {
      const go = f === m && !still, x = (go ? pa[f] + (pb[f] - pa[f]) * w : pa[f] + (still ? pb[f] - pa[f] : 0)) - root, up = go ? S(PI * u) : 0;
      const roll = still ? 0 : go ? (u < 0.45 ? 0.62 * (1 - u / 0.45) : -0.34 * sstep(0.6, 0.95, u) * (n && i === n - 1 ? 0 : 1)) : (u < 0.22 ? -0.34 * (1 - u / 0.22) * (n && !i ? 0 : 1) : 0.62 * sstep(0.6, 1, u) * (n && i === n - 1 ? 0 : 1));
      return [x, lift * up ** 0.8, roll];
    });
    const e = still ? 0 : Math.min(1, n ? Math.min(k / 1, (n - k) / 0.8) : 1), side = (m === 0 ? -1 : 1) * S(PI * u) * e, lead = cl((feet[0][0] - feet[1][0]) / s, -1, 1);   // side: over the standing foot; lead: the left foot ahead
    return {y: n || o.travel ? -root : 0, Ff: feet[0][0], Fu: feet[0][1], Fp: feet[0][2], Gf: feet[1][0], Gu: feet[1][1], Gp: feet[1][2], drop: (o.drop == null ? 0.5 : o.drop) + 0.55 * Math.abs(lead) - 0.35 * S(PI * u) * e,
      sx: 0.9 * sw * side, hs: 0.05 * sw * side, ht: -0.16 * sw * lead, cs: -0.07 * sw * side, ct: 0.3 * sw * lead, nt: -0.14 * sw * lead, cb: 0.05, nb: 0.03 * Math.abs(lead),
      lead, side, step: i, u, swing: m, done: !!still};
  }

  const has = id => !!CLIPS[id];
  G.LFAnim = {clip, capture, sample, events, landings, gesture, chain, get: id => CLIPS[id], has, list: tag => Object.values(CLIPS).filter(c => !tag || c.tags.includes(tag)), len: id => has(id) ? CLIPS[id].len : 0,
    pose, define, POSES, HANDS, SPOTS, EASE, ease, mix, blend, round, plus, over, only, mirror, follow, LAYERS, layer: (id, f) => { LAYERS[id] = f; }, PART, parts, player, mover, steady, audit,
    KIT: {bump, pulse, beat, ring, quake, gait, sstep, cl, along: (keys, t, base) => along(keysOf(keys, pose(base || 'stand'), 'keys'), t), jump: jumpInto, EASE, D2R}};
})(typeof window !== 'undefined' ? window : globalThis);
