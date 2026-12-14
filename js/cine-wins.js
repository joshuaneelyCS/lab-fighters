// The victory cinematics (js/cine.js plays them; CINEMATICS_GUIDE.md explains every field). Each is data: its moves (written
// here with LFAvatar.KIT and added with LFAvatar.addMove), its camera, its clocks, its backdrops, its effects and sounds.
// Built from what makes a fighting game's victory shots land (the guide's section 1): a moving camera close on the robot
// during the action, one hit where the picture freezes into a comic panel with the name slammed on, then the pose held, alive.
//
//   showoff  The Showoff: struts at the camera, which swings round as it spins, and snaps into the hero pose
//   eureka   The Experiment Gone Right: shakes a flask, tosses it over its shoulder; it erupts; the camera flies back to show
//            it, then rushes in on the robot's leap for joy
//   punk     The Punk: air guitar in the basement, the camera cutting on the beat at Dutch angles, tags sprayed on the wall
//            with each cut, a windmill, a jump into a power stance
//   chill    The Unbothered: checks its nails while the lab blows up behind it; one lazy thumbs up
(() => {
  if (!window.LFAvatar || !LFAvatar.KIT || !window.LFCine) return;
  const A = LFAvatar, K = A.KIT, {seq, mix, plus, both, hop, walk, EASE} = K;
  const S = Math.sin, C = Math.cos, PI = Math.PI;
  const cl = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v));
  const breathe = (t, k = 1) => ({drop: 0.14 * k * S(t * 1.9), cb: 0.018 * k * S(t * 1.9), lu: 0.25 * k * S(t * 1.9), ru: 0.25 * k * S(t * 1.9 + 0.3)});
  const HIP = side => both({o: 9.4, f: 0.6, u: 15.8, po: 1, pf: 0.15, pu: 0.1, wb: -0.55, wt: 0.3, fc: 0.3}, side);   // a fist on its hip
  const W = (...p) => Object.assign({}, ...p);
  const move = (id, f) => A.addMove(id, f);

  // ================================================================ The Showoff
  // a strut toward the camera: seven quick steps, shoulders rolling, arms swinging, leaning back, head bobbing on each step;
  // it ends standing where the next move starts (the walk's own distance taken off)
  const STRUT = {T: 0.27, s: 5, n: 7, lift: 1.5};
  const STRUT_END = walk(1e9, STRUT).y, STRUT_LEN = STRUT.T * STRUT.n;
  move('showStrut', t => {
    const w = walk(t, STRUT), fade = t < STRUT_LEN ? 1 : Math.max(0, 1 - (t - STRUT_LEN) / 0.3), sw = S(t / STRUT.T * PI) * fade, bob = Math.abs(S(t / STRUT.T * PI)) * fade;
    return {y: w.y - STRUT_END, drop: w.drop + 0.25, Ff: w.Ff, Fu: w.Fu, Gf: w.Gf, Gu: w.Gu, Fo: 0.5, Go: 0.5, Fy: 0.15, Gy: 0.15,
      ct: 0.2 * sw, ht: -0.1 * sw, cs: 0.04 * sw, sx: -0.45 * sw, cb: -0.07, nb: -0.04 + 0.07 * bob, nt: -0.14 * sw, ns: 0.05 * sw,
      lo: 10.6, lf: -0.4 - 3.4 * sw, lu: 15 + 0.7 * bob, ro: 10.6, rf: -0.4 + 3.4 * sw, ru: 15 + 0.7 * bob, lpf: -1, rpf: -1, lfc: 0.3, rfc: 0.3, lth: 0.1, rth: 0.1, glow: 0.22};
  });
  // the spin and the poses: a crouch, a hop that spins it right round (feet off the floor), landing pointing straight down
  // the lens, then the right arm shoots up, index to the sky, the left fist on its hip, its hip popped: the hero pose, held
  const POINT = W({cb: -0.08, ct: 0.26, cs: -0.05, nt: -0.22, ns: 0.1, nb: -0.04, drop: 0.55, Fo: 1.5, Go: 1.2, Gf: 1.1, Fy: 0.3, Gy: 0.2, glow: 0.4},
    {ro: 6, rf: 14, ru: 27.5, rpo: 1, rpf: -0.2, rpu: -1, rix: 1, rfc: 0.35, rth: 0.1}, HIP('l'));
  const HERO = W({sx: 1.1, hs: -0.06, ht: 0.06, cb: -0.18, cs: 0.05, ct: 0.05, nb: -0.34, nt: 0.1, ns: -0.14, drop: 0.45, Fo: 0.8, Go: 2.0, Gf: 1.3, Gy: 0.42, Fy: 0.1, glow: 0.5},
    {ro: 16, rf: 2, ru: 31.5, rpo: 1, rpf: 0, rpu: -1, rix: 1, rfc: 0.4, rth: 0.1, rwb: -0.4}, HIP('l'));   // (the arm out past the big head, so it reads)
  const TUCK = W({drop: 0.7, cb: 0.1, nb: 0.1}, both({o: 4.6, f: 8, u: 23.5, po: 1, pf: 0, pu: -1.2, fc: 0.5}));
  move('showHero', t => {
    let p = seq(t, [[0, {drop: 0.25}], [0.12, W(TUCK, {drop: 1.7, cb: 0.18}), 'out'], [0.3, TUCK], [0.58, POINT, 'back'], [1.05, POINT], [1.32, HERO, 'back']]);
    if (t > 0.12 && t < 0.58) {        // the spin, in the air
      const u = (t - 0.12) / 0.46;
      p = plus(p, {yaw: -PI * 2 * EASE.io(u), z: 4.8 * S(PI * u), Fu: 1.4 * S(PI * u), Gu: 1.4 * S(PI * u)});
    } else if (t >= 0.58) p = plus(p, {yaw: -PI * 2});
    if (t > 0.58 && t < 1.05) p = plus(p, {drop: 0.5 * Math.exp(-(t - 0.58) * 9), rf: 0.5 * S((t - 0.58) * 14) * Math.exp(-(t - 0.58) * 6)});
    if (t > 1.32) p = plus(p, plus(breathe(t), {ru: 0.3 * S(t * 1.9), nt: 0.05 * S(t * 0.6)}));
    return p;
  });

  LFCine.add({id: 'showoff', name: 'The Showoff', short: 'Showoff', rarity: 'common', unlock: {starter: true}, desc: 'Struts in. Spins. Points. Poses.',
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.6 5.5 6 .7-4.5 4.1 1.3 5.9L12 16.1 6.6 19l1.3-5.9-4.5-4.1 6-.7z"/></svg>',
    layers: {stage: {paint: 'stage'}, burst: {paint: 'burst', par: 0.12, focus: [0.5, 0.4]}}, ground: {paint: 'concrete'},
    len: 4.5, wait: 2.6,
    tracks: {
      act: [[0, 'showStrut'], [2.0, 'showHero', {blend: 0.12}]],
      cam: [
        [0, {at: 'feet', off: [0, 0, 6], h: 34, az: 0.6, el: -0.02, fov: 40, cy: 0.62, free: true}],
        [0.95, {at: 'pelvis', off: [0, 0, 4], h: 52, az: 0.36, el: -0.2, fov: 36, cy: 0.52}, 'io'],
        [1.9, {at: 'chest', off: [0, 0, 4], h: 70, az: 0.18, el: -0.1, fov: 34, cy: 0.48}, 'io'],
        [2.06, {at: 'chest', off: [0, 0, 4], h: 70, az: 0.18, el: -0.1, fov: 34, cy: 0.48}],
        [2.55, {at: 'chest', off: [0, 0, 4], h: 66, az: -1.05, el: -0.06, fov: 34, cy: 0.48}, 'whip'],
        [2.75, {at: 'chest', off: [0, 0, 4], h: 60, az: -0.42, el: -0.18, fov: 34, cy: 0.5}, 'snap'],
        [3.3, {at: 'chest', off: [0, 0, 8], h: 76, az: -0.3, el: -0.24, fov: 36, cy: 0.5, cx: 0.56}, 'io'],
        [4.47, {at: 'chest', off: [0, 0, 5], h: 84, az: -0.26, el: -0.1, fov: 34, cy: 0.46, cx: 0.57}, 'cut']
      ],
      light: [[0, {key: 'gold', glow: 0}], [2.6, {glow: 0.25}, 'io', 0.6]],
      sfx: [[2.58, 'glint']],
      fx: [[2.6, 'dust', {at: 'feet', n: 8}], [2.6, 'ring', {at: 'root', r1: 40, col: '#ffffff88'}]]
    },
    beats: [
      ['intro', 0, {}],
      ['steps', 0, {times: [0.27, 0.54, 0.81, 1.08, 1.35, 1.62, 1.89]}],
      ['groove', 0.27, {bpm: 111, beats: 4, v: 0.8}],
      ['whoosh', 2.06, {len: 0.45, ang: -0.2}],
      ['whoosh', 2.58, {len: 0.2, up: true, streaks: false}],
      ['impact', 3.32, {freeze: 1.15, style: 'hero', at: 'chest'}],
      ['finale', 4.47, {style: 'hero'}]
    ]});

  // ================================================================ The Experiment Gone Right
  // shaking a flask in front of its visor, its other hand under it; holds it up to peek
  const FLASK = {ro: 2.2, rf: 8.6, ru: 22.4, rpo: 1, rpf: -0.3, rpu: -0.6, rfc: 0.55, rth: 0.3, rwb: -0.15};
  const CUP = {lo: 3.6, lf: 7.8, lu: 19.4, lpo: 1, lpf: -0.3, lpu: -0.4, lfc: -0.25, lwt: -0.9};
  const CROUCH = {drop: 1.0, Fo: 1.5, Go: 1.5, Fy: 0.25, Gy: 0.25, cb: 0.12, nb: 0.28, nt: 0.1};
  move('labShake', t => {
    let p = seq(t, [[0, W(CROUCH, FLASK, CUP)], [0.9, W(CROUCH, FLASK, CUP)], [1.2, W(CROUCH, {nb: 0.02, ns: 0.22, nt: 0.05, ru: 27.2, rf: 9.2, ro: 1.6}, FLASK, {ru: 27.2, rf: 9.2, ro: 1.6}, HIP('l')), 'io']]);
    const shake = t < 0.95 ? 1 : Math.max(0, 1 - (t - 0.95) / 0.15);
    return plus(p, {ru: 1.3 * S(t * 31) * shake, ro: 0.6 * S(t * 31 + 1) * shake, lu: 0.4 * S(t * 31) * shake, ns: 0.1 * S(t * 2.2), drop: 0.15 * Math.abs(S(t * 15.5)) * shake, glow: 0.2 + 0.1 * S(t * 9)});
  });
  // tossed over its shoulder, hands dusted off; then it goes off behind: a jump of fright, a look back, and a leap for joy, arms
  // up in a V (the freeze comes at the top of it), landing in a proud stance, fists on its hips
  const THROWN = W(CROUCH, {ct: -0.35, cb: -0.05, nb: 0.0, nt: 0.18, drop: 0.6}, {ro: 9, rf: -5, ru: 33, rpo: 1, rpf: 0, rpu: -1, rfc: -0.6, rth: 0.4}, HIP('l'));
  const DUST = W({drop: 0.4, cb: 0.06, nb: 0.18, ns: 0.08, Fo: 1.2, Go: 1.2, Fy: 0.25, Gy: 0.25}, both({o: 1.6, f: 8.2, u: 19.5, po: 1, pf: -0.4, pu: -0.6, fc: -0.5, wt: -0.4}));
  const FRIGHT = W({drop: 0.9, cb: -0.1, nb: 0.2, glow: 0.95, Fo: 1.6, Go: 1.6, Fy: 0.3, Gy: 0.3}, both({o: 15, f: 3, u: 26, po: 1, pf: -0.2, pu: -0.4, fc: -0.75, th: 0.6, wt: -0.9}));
  const LOOKBACK = W(FRIGHT, {nt: 0.95, ct: 0.3, nb: 0.05, glow: 0.6, drop: 1.4});
  const LOAD = W({drop: 2.4, hb: 0.25, cb: 0.25, nb: 0.25, Fo: 1.5, Go: 1.5, Fy: 0.3, Gy: 0.3, glow: 0.5}, both({o: 11, f: -4, u: 12.5, po: 0.5, pf: -1, pu: 0, fc: 0.5}));
  const VEE = W({drop: 0.2, cb: -0.2, nb: -0.32, glow: 1.0, Fo: 1.0, Go: 1.0, Fy: 0.2, Gy: 0.2}, both({o: 14, f: 1.5, u: 34, po: 1, pf: 0, pu: -0.6, fc: 0.55, th: 0.15}));
  const PROUD = W({drop: 0.35, cb: -0.12, nb: -0.1, Fo: 1.8, Go: 1.8, Fy: 0.35, Gy: 0.35, glow: 0.45}, HIP('b'));
  const ERUPT = 0.62;                  // (the eruption: 0.62 s into labToss)
  move('labToss', t => {
    let p = seq(t, [[0, W(CROUCH, FLASK, HIP('l'))], [0.1, W(CROUCH, {ct: 0.12}, FLASK, {ru: 21, rf: 6}, HIP('l')), 'io'], [0.22, THROWN, 'out'], [0.34, THROWN], [0.5, DUST, 'io'],
      [ERUPT, DUST], [ERUPT + 0.12, FRIGHT, 'out'], [1.0, FRIGHT], [1.18, LOOKBACK, 'io'], [1.3, LOOKBACK], [1.45, LOAD, 'io'], [1.75, VEE, 'out'], [1.95, VEE], [2.2, W(VEE, {drop: 1.5}), 'in'], [2.55, PROUD, 'back']]);
    if (t > 0.5 && t < ERUPT) p = plus(p, {lo: 1.2 * S(t * 40), ro: -1.2 * S(t * 40)});   // dusting its hands off
    if (t > ERUPT && t < ERUPT + 0.3) { const u = (t - ERUPT) / 0.3; p = plus(p, {z: 2.4 * S(PI * u), Fu: 0.8 * S(PI * u), Gu: 0.8 * S(PI * u)}); }
    if (t > 1.45 && t < 2.2) { const u = (t - 1.45) / 0.75; p = plus(p, {z: 8.5 * S(PI * u), Fu: 2.2 * S(PI * u), Gu: 2.2 * S(PI * u)}); }
    if (t > 2.55) p = plus(p, plus(breathe(t), {nb: 0.04 * S(t * 3.2), glow: 0.1 * S(t * 2)}));
    return p;
  });

  LFCine.add({id: 'eureka', name: 'Experiment Gone Right', short: 'Eureka', rarity: 'rare', unlock: {level: 3}, desc: 'A flask, a toss, a towering eruption.',
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3h6M10 3v6.2l-5.6 9.4A1.7 1.7 0 0 0 5.9 21h12.2a1.7 1.7 0 0 0 1.5-2.4L14 9.2V3"/><path d="M7.2 15.5h9.6"/></svg>',
    layers: {stage: {paint: 'stage'}, burst: {paint: 'burst', par: 0.12, focus: [0.5, 0.38]}}, ground: {paint: 'concrete'},
    len: 4.25, wait: 2.6,
    props: [{kind: 'flask', at: 'handR', from: 0, to: 1.62, off: [0, -2.2, 3.5], size: 4.6, wob: 0.18, hz: 31}],
    tracks: {
      act: [[0, 'labShake'], [1.4, 'labToss', {blend: 0.1}]],
      cam: [
        [0, {at: 'handR', off: [0, 0, 3], h: 30, az: 0.48, el: 0.1, fov: 30, cy: 0.5, free: true}],
        [1.0, {at: 'handR', off: [0, 0, 5], h: 27, az: 0.28, el: 0.05, fov: 30, cy: 0.5, free: true}, 'io'],
        [1.5, {at: 'chest', off: [0, 0, 4], h: 62, az: 0.3, el: -0.05, fov: 32, cy: 0.5}, 'io'],
        [2.02, {at: 'chest', off: [0, 0, 4], h: 62, az: 0.3, el: -0.05, fov: 32, cy: 0.5}],
        [2.42, {at: [0, 45, 48], h: 158, az: 0.22, el: 0.1, fov: 36, cy: 0.5}, 'out5'],
        [2.78, {at: [0, 45, 50], h: 150, az: 0.2, el: 0.1, fov: 36, cy: 0.5}, 'lin'],
        [3.12, {at: 'chest', off: [0, 0, 8], h: 78, az: -0.14, el: -0.26, fov: 36, cy: 0.52, cx: 0.55}, 'in'],
        [4.22, {at: 'chest', off: [0, 0, 5], h: 84, az: 0.24, el: -0.1, fov: 34, cy: 0.46, cx: 0.57}, 'cut']
      ],
      light: [[0, {key: [0.5, 0.75, 0.3], glow: 0}], [2.02, {rim: [0.6, 1.6, 0.35], key: [0.5, 1.5, 0.3], keyDir: [0, 0.55, -0.83], dim: 0}, 'cut'], [3.1, {rim: 'card', key: [0.5, 0.9, 0.3], keyDir: null}, 'io', 0.5]],
      pulse: [[2.02, {prop: 'rim', col: [0.4, 0.6, 0.1], hz: 6, dur: 1.0}]],
      sfx: [[0.15, 'fizz', {n: 16}], [1.62, 'whoosh', {len: 0.3, up: true}], [1.98, 'glass'], [2.08, 'fizz', {n: 26}], [2.7, 'riser', {len: 0.4}]],
      fx: [[0.1, 'bubbles', {at: 'handR', dur: 1.5, rate: 12}], [1.62, 'toss', {at: 'handR', to: [6, 88, 2], dur: 0.4, size: 4.6}], [2.02, 'eruption', {at: [4, 88, 0]}], [2.32, 'eruption', {at: [-14, 96, 0]}], [2.6, 'bubbles', {at: [0, 90, 20], dur: 1.2, rate: 20, col: '#ff8ae6'}]]
    },
    beats: [
      ['intro', 0, {}],
      ['boom', 2.02, {at: [4, 88, 0], big: 1.3, shake: 11, flash: 0.55, light: [0.6, 1.6, 0.3]}],
      ['whoosh', 2.04, {len: 0.4, ang: 0.4, n: 9}],
      ['whoosh', 2.8, {len: 0.32, up: true, ang: -0.6}],
      ['impact', 3.12, {freeze: 1.1, style: 'lab', at: 'chest', splat: 34}],
      ['finale', 4.22, {style: 'lab', confetti: 60}]
    ]});

  // ================================================================ The Punk
  const B = 60 / 150;                  // a beat at 150 bpm
  const NECK = {lo: 15.5, lf: 6.5, lu: 21.5, lpo: 0.6, lpf: -0.6, lpu: -0.6, lfc: 0.5, lwt: -0.6, lwb: 0.3};
  const STANCE = {Fo: 2.3, Go: 2.3, Fy: 0.35, Gy: 0.35, ct: 0.16};
  // air guitar: a wide stance, the left hand on the neck, the right strumming eighths, headbanging on every beat, knees pumping
  move('punkRiff', t => {
    const u = (t % B) / B, bang = Math.exp(-u * 6), e = (t % (B / 2)) / (B / 2), strum = 1 - EASE.out(e);
    return W(STANCE, NECK, {drop: 1.25 + 0.55 * bang, cb: 0.12 + 0.12 * bang, nb: 0.1 + 0.36 * bang, hb: 0.05 * bang, ns: 0.06 * S(t * PI / B), glow: 0.25 + 0.4 * bang,
      ro: 2.6, rf: 7.6, ru: 15.8 + 3.2 * strum, rpo: 1, rpf: -0.3, rpu: -0.5, rfc: 0.45, rth: 0.4, lu: NECK.lu + 0.6 * bang});
  });
  // the windmill: the strumming arm thrown round in big circles, head back on each downstroke
  move('punkMill', t => {
    const th = -PI / 2 - PI * 2 * t / (B * 2) * 2, k = cl(t / 0.12), bang = Math.exp(-((t % B) / B) * 6);
    return W(STANCE, NECK, {drop: 1.3 + 0.4 * bang, cb: 0.04, nb: -0.2 + 0.25 * bang, ct: 0.22, glow: 0.4 + 0.5 * bang,
      ro: lerp(2.6, 11.5, k), rf: lerp(7.6, 4 + 9 * C(th), k), ru: lerp(18, 24 + 11 * S(th), k), rpo: 1, rpf: 0, rpu: -0.5, rfc: 0.5});
  });
  const lerp = (a, b, k) => a + (b - a) * k;
  // the jump and the landing: a crouch, up with the fist raised and the knees tucked, down hard into a deep, wide power stance,
  // fist high, the other arm pointing at the floor, head down; then it snaps up (the freeze lands there), nodding on the beat
  const POWER = W({drop: 2.7, Fo: 3.1, Go: 3.1, Fy: 0.5, Gy: 0.5, hb: 0.12, cb: 0.1, nb: 0.42, ct: 0.1, glow: 0.3},
    {ro: 15.5, rf: 2.5, ru: 31.5, rpo: 1, rpf: 0, rpu: -1, rfc: 0.65, rth: 0.1, lo: 15, lf: 4, lu: 10, lpo: 1, lpf: -0.2, lpu: 0.5, lix: 1, lfc: 0.35});
  const SNAP = W(POWER, {nb: -0.24, nt: -0.12, ns: 0.14, cb: -0.04, glow: 1.0});
  move('punkLand', t => {
    let p = seq(t, [[0, W(STANCE, NECK, {drop: 1.4})], [0.12, W(STANCE, {drop: 2.4, cb: 0.25, nb: 0.3}, both({o: 10, f: 3, u: 14, po: 1, pf: -0.5, pu: 0, fc: 0.5})), 'out'],
      [0.32, W({drop: 0.8, Fo: 1.6, Go: 1.6, cb: -0.1, nb: -0.15}, {ro: 12, rf: 2.5, ru: 33.5, rpo: 1, rpf: 0, rpu: -0.5, rfc: 0.65}, both({o: 12, f: 2, u: 18, po: 1, pf: -0.4, pu: 0, fc: 0.4}, 'l')), 'out'],
      [0.44, W(POWER, {drop: 3.3}), 'in'], [0.52, POWER, 'out'], [0.62, POWER], [0.7, SNAP, 'snap']]);
    if (t > 0.12 && t < 0.44) { const u = (t - 0.12) / 0.32; p = plus(p, {z: 6.5 * S(PI * u), Fu: 2.2 * S(PI * u), Gu: 2.2 * S(PI * u)}); }
    if (t > 0.7) { const u = ((t - 0.7) % B) / B, nod = Math.exp(-u * 6); p = plus(p, {nb: 0.12 * nod, ru: 0.8 * nod, drop: 0.25 * nod, glow: 0.3 * nod - 0.3}); }
    return p;
  });

  LFCine.add({id: 'punk', name: 'The Punk', short: 'Punk', rarity: 'epic', unlock: {level: 5, price: {coins: 1500}}, desc: 'Air guitar, hard cuts, a power stance.',
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.2 2 4.5 13.6h6.6L10 22l9.5-12.4h-6.8z"/></svg>',
    layers: {wall: {paint: 'graffiti'}, burst: {paint: 'burst', ink: true, par: 0.1, focus: [0.5, 0.42]}}, start: 'wall', ground: {paint: 'street'},
    len: 4.55, wait: 2.6, word: 'ROCKS!',
    props: [{kind: 'guitar', a: 'handL', b: 'pelvis', off: [-1.5, -6, 5], from: 0, to: 2.84}],
    tracks: {
      act: [[0, 'punkRiff'], [2.0, 'punkMill', {blend: 0.08}], [2.8, 'punkLand', {blend: 0.06}]],
      cam: [
        [0, {at: 'chest', off: [0, 0, 3], h: 74, az: 0.55, el: -0.26, roll: 0.24, fov: 38, cy: 0.5}],
        [0.4, {at: 'chest', off: [0, 0, 3], h: 70, az: 0.5, el: -0.24, roll: 0.22, fov: 38, cy: 0.5}, 'lin'],
        [0.8, {at: 'head', h: 36, az: -0.35, el: 0.02, roll: -0.28, fov: 34, cy: 0.46, free: true}, 'cut'],
        [1.2, {at: 'chest', h: 92, az: -0.95, el: 0.14, roll: 0.18, fov: 36, cy: 0.5}, 'cut'],
        [1.6, {at: 'handL', off: [0, 0, 2], h: 54, az: 0.85, el: -0.12, roll: -0.22, fov: 34, cy: 0.5}, 'cut'],
        [2.0, {at: 'chest', off: [0, 0, 3], h: 72, az: 0.2, el: -0.34, roll: 0.3, fov: 40, cy: 0.5}, 'cut'],
        [2.8, {at: 'chest', off: [0, 0, 3], h: 64, az: -0.22, el: -0.22, roll: -0.3, fov: 40, cy: 0.5}, 'io'],
        [3.12, {at: 'chest', off: [0, 0, 3], h: 88, az: 0.1, el: -0.26, roll: 0.04, fov: 38, cy: 0.5}, 'out'],
        [3.48, {at: 'chest', off: [0, 0, 6], h: 76, az: -0.26, el: -0.28, roll: 0.12, fov: 38, cy: 0.52, cx: 0.55}, 'snap'],
        [4.52, {at: 'chest', off: [0, 0, 5], h: 84, az: 0.3, el: -0.14, roll: 0.06, fov: 34, cy: 0.46, cx: 0.57}, 'cut']
      ],
      light: [[0, {rim: [1.4, 0.25, 1.1], key: [0.7, 0.2, 0.6], dim: 0}], [0.8, {rim: [0.35, 1.4, 0.45], key: [0.3, 0.8, 0.3]}, 'cut'], [1.2, {rim: [0.3, 0.8, 1.5], key: [0.2, 0.5, 0.9]}, 'cut'],
        [1.6, {rim: [1.5, 0.9, 0.2], key: [0.8, 0.5, 0.1]}, 'cut'], [2.0, {rim: [1.4, 0.25, 1.1], key: [0.7, 0.2, 0.6]}, 'cut'], [4.52, {rim: 'card', key: [0.6, 0.25, 0.55]}, 'cut']],
      pulse: [[0, {prop: 'rim', col: [0.4, 0.4, 0.4], hz: 2.5, dur: 3.4}]],
      sfx: [[2.74, 'scratch'], [3.24, 'crash']],
      fx: [[0.82, 'streaks', {n: 6, scr: true, ang: -0.9}], [1.22, 'streaks', {n: 6, scr: true, ang: 0.6}], [1.62, 'streaks', {n: 6, scr: true, ang: -0.3}], [2.02, 'streaks', {n: 8, scr: true, ang: 0.2}],
        [2.2, 'sparks', {at: 'handR', n: 10}], [2.6, 'sparks', {at: 'handR', n: 10}], [3.24, 'splatter', {at: 'feet', n: 22}], [3.24, 'dust', {at: 'feet', n: 10}], [3.24, 'ring', {at: 'root', r1: 55, col: '#ff3cc8aa'}]]
    },
    beats: [
      ['intro', 0, {}],
      ['groove', 0.0, {bpm: 150, beats: 8, chords: true, every: 1, v: 0.9}],
      ['spray', 0.8, {word: 'LOUD', x: 0.22, y: 0.2, layer: 'wall'}],
      ['spray', 1.2, {word: 'BAD', x: 0.78, y: 0.28, layer: 'wall'}],
      ['spray', 1.6, {word: 'CHEM', x: 0.3, y: 0.46, layer: 'wall'}],
      ['spray', 2.0, {word: '!!', x: 0.72, y: 0.12, layer: 'wall'}],
      ['whoosh', 2.0, {len: 0.5, ang: 0.5}],
      ['impact', 3.48, {freeze: 1.04, style: 'rock', at: 'chest', back: 'wall', ang: 0.5, splat: 30, lit: 0.3}],
      ['finale', 4.52, {style: 'rock', confetti: false}]
    ]});
  // (the finale's drips: paint running down the screen)
  LFCine.get('punk').tracks.fx.push([4.55, 'drips', {n: 8}]);

  // ================================================================ The Unbothered
  // weight on one leg, a fist on its hip, looking at its other glove's fingertips; blows on them, buffs them on its chest
  const LEAN = {sx: -0.95, hs: 0.06, ht: 0.08, Fo: 1.3, Go: 0.7, Gy: 0.45, Gf: -0.3, Fy: 0.15, drop: 0.5};
  const NAILS = {ro: 5, rf: 10.5, ru: 30, rpo: 1, rpf: -0.4, rpu: -1, rwb: 0.4, rwt: -1.7, rfc: 0.9, rth: 0.2};   // palm to its visor, fingers curled
  const BUFF = {ro: -1.4, rf: 4.9, ru: 20.6, rpo: 1, rpf: -0.3, rpu: -0.6, rwb: 0.2, rfc: 0.85, rth: 0.2};
  move('chillNails', t => {
    const LOOK = {nb: 0.25, ns: -0.3, nt: 0.06};
    let p = seq(t, [[0, W(LEAN, NAILS, HIP('l'), LOOK)], [0.9, W(LEAN, NAILS, HIP('l'), LOOK)],
      [1.1, W(LEAN, NAILS, HIP('l'), {rf: 9, ru: 28, nb: 0.1, ns: -0.12}), 'io'], [1.3, W(LEAN, BUFF, HIP('l'), {nb: 0.3, ns: -0.05}), 'io'],
      [1.85, W(LEAN, BUFF, HIP('l'), {nb: 0.3, ns: -0.05})], [2.05, W(LEAN, NAILS, HIP('l'), LOOK), 'io']]);
    if (t > 1.3 && t < 1.85) p = plus(p, {ro: 1.3 * S(t * 16), ru: 0.5 * S(t * 32)});
    return plus(p, plus(breathe(t, 0.8), {rwt: 0.2 * S(t * 1.4), rfc: 0.05 * S(t * 2.3)}));
  });
  // a stretch and a yawn (arms straight up, head back), and back to leaning
  const STRETCH = W(LEAN, {cb: -0.16, nb: -0.38, drop: 0.15, sx: -0.4}, both({o: 12.5, f: 0.5, u: 34, po: 1, pf: 0, pu: -1, fc: 0.6, wb: -0.3}));
  move('chillYawn', t => {
    let p = seq(t, [[0, W(LEAN, NAILS, HIP('l'))], [0.45, STRETCH, 'io'], [0.75, STRETCH], [1.0, W(LEAN, HIP('l'), {ro: 10.8, rf: 0.2, ru: 15.2, rfc: -0.2}), 'io']]);
    if (t > 0.45 && t < 0.75) p = plus(p, {lu: 0.5 * S(t * 60), ru: -0.5 * S(t * 60), nb: -0.05 * S(t * 9)});
    return plus(p, breathe(t, 0.6));
  });
  // a lazy thumbs up at the camera (the freeze lands on it), held, lowered; then a lazy wave, and glances back at the fire
  const THUMB = W(LEAN, {ro: 12, rf: 8, ru: 27, rpo: 1, rpf: -0.3, rpu: -1, rfc: 0.95, rth: 1, rwt: -1.4, ns: 0.1, nt: -0.1, nb: 0.02, cb: -0.05}, HIP('l'));   // (the wrist turned so the thumb stands up)
  const WAVE = W(LEAN, {ro: 12, rf: 3.5, ru: 27.5, rpo: 1, rpf: -0.2, rpu: -0.6, rfc: -0.6, rth: 0.5, ns: 0.12, nb: 0.04}, HIP('l'));
  const SLACK = W(LEAN, HIP('l'), {ro: 10.8, rf: 0.2, ru: 15.2, rfc: -0.2, ns: 0.06});
  move('chillThumb', t => {
    let p = seq(t, [[0, W(LEAN, HIP('l'), {ro: 10.8, rf: 0.2, ru: 15.2})], [0.28, THUMB, 'back'], [0.9, THUMB], [1.25, SLACK, 'io'], [1.5, WAVE, 'io'], [2.4, WAVE], [2.7, SLACK, 'io']]);
    if (t > 1.5 && t < 2.4) p = plus(p, {rwb: 0.5 * S((t - 1.5) * PI * 2 * 1.6), rws: 0.2 * S((t - 1.5) * PI * 2 * 1.6)});
    if (t > 2.7) { const c = (t - 2.7) % 4.5, g = c > 2.5 && c < 3.6 ? S((c - 2.5) / 1.1 * PI) : 0; p = plus(p, {nt: 0.75 * g, ct: 0.15 * g}); }
    return plus(p, breathe(t, 0.7));
  });

  LFCine.add({id: 'chill', name: 'The Unbothered', short: 'Unbothered', rarity: 'common', unlock: {starter: true}, desc: 'The lab explodes. It checks its nails.',
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 9h20"/><path d="M4 9v2.4a3.6 3.6 0 0 0 7.2 0V9M12.8 9v2.4a3.6 3.6 0 0 0 7.2 0V9"/></svg>',
    layers: {stage: {paint: 'alarm'}, burst: {paint: 'burst', par: 0.12, focus: [0.5, 0.42]}}, ground: {paint: 'concrete'},
    len: 4.3, wait: 2.8,
    tracks: {
      act: [[0, 'chillNails'], [2.0, 'chillYawn', {blend: 0.25}], [3.0, 'chillThumb', {blend: 0.12}]],
      cam: [
        [0, {at: 'chest', off: [0, 0, 4], h: 92, az: 0.5, el: 0.02, fov: 30, cy: 0.52}],
        [2.95, {at: 'chest', off: [0, 0, 5], h: 76, az: 0.3, el: -0.02, fov: 30, cy: 0.5}, 'lin'],
        [3.24, {at: 'chest', off: [0, 0, 6], h: 60, az: -0.12, el: -0.08, fov: 32, cy: 0.5, cx: 0.55}, 'snap'],
        [4.27, {at: 'chest', off: [0, 0, 5], h: 86, az: 0.2, el: -0.04, fov: 30, cy: 0.47, cx: 0.57}, 'cut']
      ],
      light: [[0, {key: [0.6, 0.35, 0.2], glow: 0}], [2.02, {wash: [1, 0.05, 0.02, 0.0]}, 'cut']],
      pulse: [[2.02, {prop: 'wash', col: [1, 0.05, 0.02, 0.2], hz: 1.3, dur: 30}], [2.02, {prop: 'rim', col: [0.9, 0.05, 0.02], hz: 1.3, dur: 30}]],
      sfx: [[0.35, 'whistle'], [1.25, 'uhoh'], [2.02, 'alarm', {n: 8}], [2.12, 'yawn'], [3.3, 'ding']],
      fx: [[1.15, 'bomb', {from: [-60, 70, 40], to: [56, 60, 6], dur: 1.6, size: 7}], [2.02, 'fire', {at: [20, 80, 0], dur: 30, rate: 24}], [2.1, 'fire', {at: [-26, 110, 0], dur: 30, rate: 14}]]
    },
    beats: [
      ['intro', 0, {}],
      ['boom', 0.55, {at: [-26, 110, 8], big: 0.8, shake: 4, flash: 0.15}],
      ['boom', 2.02, {at: [20, 80, 6], big: 1.5, shake: 8, flash: 0.3, fade: 1.5}],
      ['boom', 2.85, {at: [-18, 140, 14], big: 0.9, shake: 3, flash: 0.1}],
      ['impact', 3.32, {freeze: 0.95, style: 'chill', at: 'handR', splat: 18, shake: 9, punch: 0.1}],
      ['boom', 5.6, {at: [28, 130, 10], big: 0.9, shake: 3, flash: 0.12}],
      ['finale', 4.27, {style: 'chill', confetti: false}]
    ]});
})();
