// Changing a pose by its joints: what the animation lab's handles and sliders do (and any other tool can). Each takes a flat pose
// (LFRig.DEF's numbers) and gives back a new one; the rig still decides what the body can do with it. Plain script, after
// js/rig.js and js/anim.js; runs in Node too (tests/rig.test.mjs).
//   LFEdit.HANDLES                  the things to take hold of: {id, joint, label, at(S): where it is, drag(p, to): the pose with it there}
//   LFEdit.dofs(joint)              the ways a joint turns: [{label, unit, range: [least, most], get(p, S), set(p, v)}]
//   LFEdit.angles(S)                every joint's own bend, side and twist now, in degrees (measured from the solved skeleton)
//   LFEdit.spec(p), code(p)         a pose the readable way (LFAnim.pose reads it back), and as text to paste into a clip
(G => {
  const R = G.LFRig, A = G.LFAnim, {sub, add, sc, dot, cross, len, nrm, perp, qm, qc, qa, qr, twistOf, cl} = R.M, IX = R.IX, AT = R.AT, D2R = Math.PI / 180, PI = Math.PI;
  const SIDES = [['l', 'L', 1, 'F', 'left'], ['r', 'R', -1, 'G', 'right']], of = sd => SIDES.find(x => x[1] === sd);
  const full = R.full, has = (p, o) => Object.assign({}, full(p), o);

  // ---------- finding the numbers that put something somewhere ----------
  // keys of pose p moved until f(solved) is at target (as near as they go inside lim): damped least squares, the slopes measured
  function fit(p, keys, f, target, lim = {}, steps = 8) {
    let q = full(p); const n = keys.length;
    for (let it = 0; it < steps; it++) {
      const v0 = f(R.solve(q)), e = v0.map((v, i) => target[i] - v); if (Math.hypot(...e) < 1e-3) break;
      const J = keys.map(k => { const h = 0.01, w = f(R.solve(has(q, {[k]: q[k] + h}))); return w.map((v, i) => (v - v0[i]) / h); });
      const a = keys.map((_, i) => keys.map((_, j) => J[i].reduce((s, v, m) => s + v * J[j][m], i === j ? 0.02 : 0))), b = J.map(c => c.reduce((s, v, m) => s + v * e[m], 0)), d = solveN(a, b);
      const o = {}; keys.forEach((k, i) => { o[k] = cl(q[k] + d[i], ...(lim[k] || [-1e3, 1e3])); }); q = has(q, o);
    }
    return q;
  }
  function solveN(a, b) {
    const n = b.length, m = a.map((r, i) => [...r, b[i]]);
    for (let i = 0; i < n; i++) { let k = i; for (let j = i + 1; j < n; j++) if (Math.abs(m[j][i]) > Math.abs(m[k][i])) k = j; [m[i], m[k]] = [m[k], m[i]]; const d = m[i][i] || 1e-9; for (let j = i; j <= n; j++) m[i][j] /= d; for (let j = 0; j < n; j++) if (j !== i) { const w = m[j][i]; for (let c = i; c <= n; c++) m[j][c] -= w * m[i][c]; } }
    return m.map(r => r[n]);
  }
  // how a hand's [out, forward, up] come out in the world, whatever it goes with (the chest, the hips, the floor...): a place c and three ways
  function frame(p, k, sd) {
    const at = (o, f, u) => R.solve(has(p, {[k + 'o']: o, [k + 'f']: f, [k + 'u']: u})).hand[sd].want, c = at(0, 0, 0);
    return {c, m: [sub(at(1, 0, 0), c), sub(at(0, 1, 0), c), sub(at(0, 0, 1), c)]};
  }
  const into = (F, v) => solveN([0, 1, 2].map(i => F.m.map(col => col[i])), v);   // a way in the world as [out, forward, up]
  function handTo(p, sd, w) { const [k] = of(sd), F = frame(p, k, sd), v = into(F, sub(w, F.c)); return has(p, {[k + 'o']: v[0], [k + 'f']: v[1], [k + 'u']: v[2]}); }
  const wayTo = (p, sd, n, v) => { const [k] = of(sd), w = nrm(into(frame(p, k, sd), v)); return has(p, {[k + n + 'o']: w[0], [k + n + 'f']: w[1], [k + n + 'u']: w[2], [k + n + 'w']: 1}); };
  function elbowTo(p, sd, w) { const C = round0(R.solve(p), sd), v = perp(sub(w, C.Sh), C.d); return len(v) < 0.05 ? full(p) : swivelTo(p, sd, Math.atan2(dot(v, C.b), dot(v, C.a))); }
  // the wrist as it is now in its three own numbers, so it can be turned by hand from there (a palm or knuckles that were aimed stop being)
  function bakeWrist(p, sd) {
    const [k] = of(sd), P = full(p); if (!P[k + 'qw'] && !P[k + 'kw']) return P;
    const S = R.solve(P), i = IX['hand' + sd], rel = qm(qc(S.q[i - 2]), S.q[i]), L = R.ARM[sd], want = [...qr(rel, L.d), ...qr(rel, L.p)];
    return fit(has(P, {[k + 'qw']: 0, [k + 'kw']: 0, [k + 'wt']: 0, [k + 'wb']: 0, [k + 'ws']: 0}), [k + 'wt', k + 'wb', k + 'ws'], T => { const r = qm(qc(T.q[i - 2]), T.q[i]); return [...qr(r, L.d), ...qr(r, L.p)]; }, want, {[k + 'wt']: [-1.6, 1.6], [k + 'wb']: [-1.2, 1.3], [k + 'ws']: [-0.6, 0.7]}, 14);
  }

  // ---------- what to take hold of ----------
  const HANDLES = [
    {id: 'hips', joint: 'pelvis', label: 'hips', at: S => S.x[0], drag: (p, to) => fit(p, ['sx', 'sy', 'drop'], S => S.x[0], to, {sx: [-7, 7], sy: [-7, 7], drop: [-1, 10]})},
    {id: 'chest', joint: 'chest', label: 'chest', at: S => R.place(S, 'chest', AT.neck), drag: (p, to) => fit(p, ['cb', 'cs'], S => R.place(S, 'chest', AT.neck), to, {cb: [-0.6, 0.9], cs: [-0.55, 0.55]})},
    {id: 'head', joint: 'head', label: 'top of the head', at: S => R.place(S, 'head', AT.crown), drag: (p, to) => fit(p, ['nb', 'ns'], S => R.place(S, 'head', AT.crown), to, {nb: [-0.62, 0.64], ns: [-0.52, 0.52]})},
    {id: 'look', joint: 'head', label: 'where it looks', at: S => R.place(S, 'head', [R.HEAD.c[0], R.HEAD.c[1] - R.HEAD.r - 3, R.HEAD.c[2]]), drag: (p, to) => fit(p, ['nt', 'nb'], S => R.place(S, 'head', [R.HEAD.c[0], R.HEAD.c[1] - R.HEAD.r - 3, R.HEAD.c[2]]), to, {nt: [-1.35, 1.35], nb: [-0.62, 0.64]})}
  ];
  for (const [k, sd, s, F, word] of SIDES) {
    const knuck = S => add(S.hand[sd].at, sc(S.hand[sd].knuckles, 4.6)), palm = S => add(S.hand[sd].at, sc(S.hand[sd].palm, 4.6)), toe = S => R.place(S, 'foot' + sd, AT[sd].toe);
    HANDLES.push(
      {id: 'hand' + sd, joint: 'hand' + sd, label: `${word} hand`, ik: true, at: S => S.hand[sd].at, drag: (p, to) => handTo(p, sd, to)},
      {id: 'elbow' + sd, joint: 'fore' + sd, label: `${word} elbow`, ik: true, at: S => S.hand[sd].elbow, drag: (p, to) => elbowTo(p, sd, to)},
      {id: 'knuckles' + sd, joint: 'hand' + sd, only: true, label: `${word} knuckles point here`, at: knuck, drag: (p, to) => wayTo(p, sd, 'k', sub(to, R.solve(p).hand[sd].at))},
      {id: 'palm' + sd, joint: 'hand' + sd, only: true, label: `${word} palm faces here`, at: palm, drag: (p, to) => wayTo(p, sd, 'q', sub(to, R.solve(p).hand[sd].at))},
      {id: 'foot' + sd, joint: 'foot' + sd, label: `${word} foot`, ik: true, at: S => S.foot[sd].at, drag: (p, to) => fit(p, [F + 'o', F + 'f', F + 'u'], S => S.foot[sd].at, to, {[F + 'o']: [-5, 12], [F + 'f']: [-14, 16], [F + 'u']: [0, 16]})},
      {id: 'knee' + sd, joint: 'shin' + sd, label: `${word} knee`, ik: true, at: S => S.x[IX['shin' + sd]], drag: (p, to) => fit(p, [F + 'k'], S => S.x[IX['shin' + sd]], to, {[F + 'k']: [-1, 1]})},
      {id: 'toe' + sd, joint: 'toe' + sd, label: `${word} toes`, at: toe, drag: (p, to) => fit(p, [F + 'y', F + 'p'], toe, to, {[F + 'y']: [-0.7, 1], [F + 'p']: [-0.6, 0.95]})});
  }

  // ---------- each joint's sliders ----------
  const num = (label, key, range, unit = '°') => { const m = unit === '°' ? D2R : 1; return {label, unit, range, key, get: p => full(p)[key] / m, set: (p, v) => has(p, {[key]: v * m})}; };
  const sum = (a, b) => [a, b].reduce((o, l) => { for (const k of ['bend', 'side', 'twist']) o[k] = [(o[k] ? o[k][0] : 0) + l[k][0], (o[k] ? o[k][1] : 0) + l[k][1]]; return o; }, {}), dg = r => r.map(v => Math.round(v / D2R)), L = R.LIMITS;
  // an arm by its own angles: how high it is raised, how far round to the front it swings, how far the elbow bends
  const arm = (p, sd) => { const S = R.solve(p), s = of(sd)[2], c = R.place(S, 'chest', AT[sd].shoulder), v = qr(qc(S.q[2]), sub(S.hand[sd].want, c)), r = len(v); return {S, s, c, r, up: Math.asin(cl(v[2] / r, -1, 1)), round: Math.atan2(-v[1], s * v[0]), bend: S.hand[sd].bend}; };
  function armTo(p, sd, {up, round, r}) { const a = arm(p, sd), U = up == null ? a.up : up, O = round == null ? a.round : round, d = r == null ? a.r : r; return handTo(p, sd, add(a.c, qr(a.S.q[2], [a.s * d * Math.cos(U) * Math.cos(O), -d * Math.cos(U) * Math.sin(O), d * Math.sin(U)]))); }
  function dofs(name) {
    const sd = /[LR]$/.test(name) && !/^pelvis/.test(name) ? name.slice(-1) : '', n = sd ? name.slice(0, -1) : name, [k, , , F] = sd ? of(sd) : [];
    const T = sum(L.spine, L.chest), N = sum(L.neck, L.head);
    switch (n) {
      case 'pelvis': return [num('bend forward', 'hb', dg(L.pelvis.bend)), num('lean to its left', 'hs', dg(L.pelvis.side)), num('turn to its left', 'ht', dg(L.pelvis.twist)), num('down', 'drop', [-1, 9], ''), num('to its left', 'sx', [-6, 6], ''), num('forward', 'sy', [-6, 6], ''), num('balance itself', 'bal', [0, 1], '')];
      case 'spine': case 'chest': return [num('bend forward', 'cb', dg(T.bend)), num('lean to its left', 'cs', dg(T.side)), num('turn to its left', 'ct', dg(T.twist)), num('chest out', 'puff', [0, 1], '')];
      case 'neck': case 'head': return [num('nod', 'nb', dg(N.bend)), num('tilt to its left', 'ns', dg(N.side)), num('turn to its left', 'nt', dg(N.twist)), num('visor light', 'glow', [0, 1], '')];
      case 'clav': return [num('shrug', k + 'cu', dg(L.clav.up)), num('forward', k + 'cf', dg(L.clav.fwd))];
      case 'shoulder': case 'upper': return [
        {label: 'raise', unit: '°', range: [-90, 85], get: p => arm(p, sd).up / D2R, set: (p, v) => armTo(p, sd, {up: v * D2R})},
        {label: 'swing to the front', unit: '°', range: [-60, 150], get: p => arm(p, sd).round / D2R, set: (p, v) => armTo(p, sd, {round: v * D2R})},
        {label: 'elbow round', unit: '°', range: [-180, 180], get: p => swivel(p, sd) / D2R, set: (p, v) => swivelTo(p, sd, v * D2R)}, num('muscle', k + 'mu', [0, 1], '')];
      case 'fore': return [{label: 'elbow bend', unit: '°', range: dg(L.elbow.bend), get: p => arm(p, sd).bend / D2R, set: (p, v) => { let lo = 2, hi = 13, q = p; for (let i = 0; i < 14; i++) { const r = (lo + hi) / 2; q = armTo(p, sd, {r}); if (R.solve(q).hand[sd].bend / D2R > v) lo = r; else hi = r; } return q; }},
        {label: 'elbow round', unit: '°', range: [-180, 180], get: p => swivel(p, sd) / D2R, set: (p, v) => swivelTo(p, sd, v * D2R)}];
      case 'cuff': case 'hand': return [['turn (palm down)', 'wt', L.fore.twist], ['wrist to the palm', 'wb', L.wrist.bend], ['wrist to the thumb', 'ws', L.wrist.side]].map(([label, x, r]) => ({label, unit: '°', range: dg(r), key: k + x, get: p => bakeWrist(p, sd)[k + x] / D2R, set: (p, v) => has(bakeWrist(p, sd), {[k + x]: v * D2R})}));
      case 'fing': case 'ftip': case 'index': case 'itip': case 'thumb': return [num('fingers curled', k + 'fc', [-1, 1], ''), num('index pointing', k + 'ix', [0, 1], ''), num('thumb out', k + 'th', [-0.3, 1], '')];
      case 'hip': case 'thigh': case 'shin': return [num('knee swung out', F + 'k', [-55, 55]), num('foot out', F + 'o', [-4, 10], ''), num('foot forward', F + 'f', [-12, 14], ''), num('foot up', F + 'u', [0, 14], ''), num('goes with the hips', F + 'h', [0, 1], '')];
      case 'foot': case 'toe': return [num('heel up', F + 'p', [-32, 52]), num('toes turned out', F + 'y', [-40, 55]), num('out', F + 'o', [-4, 10], ''), num('forward', F + 'f', [-12, 14], ''), num('up', F + 'u', [0, 14], '')];
    }
    return [];
  }
  // how far round the line from shoulder to hand the elbow is (0: straight down, + out to the side)
  const round0 = (S, sd) => { const Sh = S.x[IX['upper' + sd]], d = nrm(sub(S.hand[sd].at, Sh)), s = of(sd)[2]; let a = perp(qr(S.q[2], [0, 0, -1]), d); if (len(a) < 0.15) a = perp(qr(S.q[2], [0, 1, 0]), d); a = nrm(a); return {Sh, d, a, b: sc(nrm(cross(d, a)), -s)}; };
  const swivel = (p, sd) => { const S = R.solve(p), C = round0(S, sd), e = perp(sub(S.hand[sd].elbow, C.Sh), C.d); return Math.atan2(dot(e, C.b), dot(e, C.a)); };
  function swivelTo(p, sd, v) {                          // (the elbow isn't quite on the side it is pointed to, and the body may push it round: so aimed again by what it missed)
    const C = round0(R.solve(p), sd), to = a => wayTo(p, sd, 'p', add(sc(C.a, Math.cos(a)), sc(C.b, Math.sin(a)))); let a = v, q = to(a), best = [9, q];
    for (let i = 0; i < 5; i++) { let m = v - swivel(q, sd); m = Math.atan2(Math.sin(m), Math.cos(m)); if (Math.abs(m) < best[0]) best = [Math.abs(m), q]; if (Math.abs(m) < 0.005) break; a += cl(m, -0.8, 0.8); q = to(a); }
    return best[1];
  }

  // every joint's own turn from its parent as bend, side and twist about its axes (degrees), and how near its limits that is
  function angles(S) {
    const out = {};
    for (const j of R.JOINTS) {
      const q = j.p < 0 ? qm(qc(S.rq), S.q[j.i]) : qm(qc(S.q[j.p]), S.q[j.i]), t = twistOf(q, j.axes.t), w = qm(q, qa(j.axes.t, -t)), u = w[3] < 0 ? w.map(v => -v) : w, l = Math.hypot(u[0], u[1], u[2]), a = 2 * Math.atan2(l, u[3]), v = l < 1e-7 ? [0, 0, 0] : [u[0] / l * a, u[1] / l * a, u[2] / l * a];
      out[j.name] = {bend: dot(v, j.axes.b) / D2R, side: dot(v, j.axes.s) / D2R, twist: t / D2R};
    }
    return out;
  }

  // ---------- a pose as text ----------
  const r1 = v => { const x = Math.round(v * 10) / 10; return x === 0 ? 0 : x; }, r2 = v => { const x = Math.round(v * 100) / 100; return x === 0 ? 0 : x; }, on = v => Math.abs(v) > 1e-3;
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  function spec(p0) {
    const p = full(p0), o = {}, put = (k, n, v) => { if (v) (o[k] = o[k] || {})[n] = v; }, d = k => r1(p[k] / D2R);
    put('root', 'x', r1(p.x)); put('root', 'y', r1(p.y)); put('root', 'z', r1(p.z)); put('root', 'turn', d('yaw')); put('root', 'flip', d('pitch')); put('root', 'roll', d('roll'));
    put('hips', 'shift', r1(p.sx)); put('hips', 'fwd', r1(p.sy)); put('hips', 'drop', r1(p.drop)); put('hips', 'bend', d('hb')); put('hips', 'lean', d('hs')); put('hips', 'turn', d('ht'));
    put('torso', 'bend', d('cb')); put('torso', 'lean', d('cs')); put('torso', 'turn', d('ct')); put('torso', 'puff', r2(p.puff)); put('head', 'nod', d('nb')); put('head', 'tilt', d('ns')); put('head', 'turn', d('nt'));
    const hands = SIDES.map(([k]) => {
      const h = {at: [r1(p[k + 'o']), r1(p[k + 'f']), r1(p[k + 'u'])]}; for (const [w, n] of [['sp', 'floor'], ['hp', 'hips'], ['hd', 'head']]) if (p[k + w] > 0.5) h.with = n;
      for (const [w, n] of [['p', 'elbow'], ['q', 'palm'], ['k', 'knuckles']]) if (p[k + w + 'w'] > 0.5) h[n] = [r2(p[k + w + 'o']), r2(p[k + w + 'f']), r2(p[k + w + 'u'])];
      for (const [w, n] of [['wt', 'turn'], ['wb', 'bend'], ['ws', 'side'], ['cu', 'shrug'], ['cf', 'reach']]) if (d(k + w)) h[n] = d(k + w); if (on(p[k + 'mu'])) h.muscle = r2(p[k + 'mu']);
      const g = {fc: r2(p[k + 'fc']), ix: r2(p[k + 'ix']), th: r2(p[k + 'th'])}, named = Object.keys(A.HANDS).find(n => ['fc', 'ix', 'th'].every(x => Math.abs((A.HANDS[n][x] || 0) - g[x]) < 0.015)); h.hand = named || g; return h;
    });
    if (same(hands[0], hands[1])) o.both = hands[0]; else { o.left = hands[0]; o.right = hands[1]; }
    const feet = SIDES.map(([, , , F]) => { const f = {}, at = [r1(p[F + 'o']), r1(p[F + 'f'])]; if (r1(p[F + 'u'])) at.push(r1(p[F + 'u'])); if (at.some(on)) f.at = at; if (d(F + 'y')) f.turn = d(F + 'y'); if (d(F + 'p')) f.heel = d(F + 'p'); if (d(F + 'k')) f.knee = d(F + 'k'); if (on(p[F + 'h'])) f.air = r2(p[F + 'h']); return f; });
    if (same(feet[0], feet[1])) { if (Object.keys(feet[0]).length) o.feet = feet[0]; } else { if (Object.keys(feet[0]).length) o.leftFoot = feet[0]; if (Object.keys(feet[1]).length) o.rightFoot = feet[1]; }
    // halfway between two ways of holding a hand (a pose caught mid-blend): how much each counts, as the pose's own numbers
    for (const [k] of SIDES) for (const w of ['sp', 'hp', 'hd', 'pw', 'qw', 'kw']) if (p[k + w] > 0.02 && p[k + w] < 0.98) { o[k + w] = r2(p[k + w]); const n = {pw: 'p', qw: 'q', kw: 'k'}[w]; if (n && p[k + w] <= 0.5) for (const x of 'ofu') o[k + n + x] = r2(p[k + n + x]); }
    if (on(p.bal)) o.balance = r2(p.bal); if (on(p.squash)) o.squash = r2(p.squash); o.visor = r2(p.glow);
    return o;
  }
  const text = v => Array.isArray(v) ? `[${v.map(text).join(', ')}]` : v && typeof v === 'object' ? `{${Object.entries(v).map(([k, x]) => `${k}: ${text(x)}`).join(', ')}}` : typeof v === 'string' ? `'${v}'` : String(v);
  const code = p => text(spec(p));

  G.LFEdit = {HANDLES, handle: id => HANDLES.find(h => h.id === id), dofs, angles, fit, handTo, elbowTo, bakeWrist, spec, code, text, D2R};
})(typeof window !== 'undefined' ? window : globalThis);
