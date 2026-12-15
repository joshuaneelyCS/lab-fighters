// The victory cinematics (js/cine.js plays them; CINEMATICS_GUIDE.md explains every field). Each is data: its moves (clips
// on the one rig, as any other: ANIMATION_GUIDE.md), its camera, its clocks, its backdrops, its effects and sounds.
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
  if (!window.LFAnim) return;
  const LFCine = window.LFCine || {add() {}, get: () => ({tracks: {fx: []}})};   // (tools/rig's checks run in Node, where there are only the moves)
  // Their moves are clips like any other (ANIMATION_GUIDE.md): degrees, places [out, forward, up], seconds. A film's camera, sounds
  // and effects are cut to their keys, so a key's time changes only together with the film's tracks and beats below.
  const N = LFAnim, K = N.KIT, {clip, pose, EASE} = N, {gait, bump, pulse, beat, sstep, cl} = K, S = Math.sin, C = Math.cos, PI = Math.PI;
  const also = (a, ...b) => b.reduce((o, x) => { for (const k in x) o[k] = x[k] && typeof x[k] === 'object' && !Array.isArray(x[k]) && typeof o[k] === 'object' ? Object.assign({}, o[k], x[k]) : x[k]; return o; }, Object.assign({}, a));   // a spec with some of its parts changed
  const alive = (from, k = 1) => ['breathe', {k, from}];
  const film = (id, def) => clip(id, Object.assign({tags: ['film']}, def));

  // ================================================================ The Showoff
  // a strut toward the camera: seven quick steps, shoulders rolling, arms swinging, leaning back, head bobbing on each step;
  // it ends standing where the next move starts (the walk's own distance taken off)
  const STRUT = {T: 0.27, s: 5, n: 7, lift: 1.7, swagger: 1.5, drop: 0.6}, STRUT_END = gait(1e9, STRUT).y;
  film('showStrut', {name: 'Showoff: strut', len: 2.2, base: ['stand', {both: {at: [12.4, 0.8, 15.8], elbow: [0.7, -1, 0], hand: 'fist'}, torso: {bend: -7, puff: 0.4}, head: {nod: -4}, feet: {at: [0.3, 0], turn: 2}, visor: 0.25}], follow: {head: 0.05, wrists: 0.06},
    add: t => {
      const w = gait(t, STRUT), sw = w.lead, bob = Math.abs(w.side), o = {}; for (const k of ['Ff', 'Fu', 'Fp', 'Gf', 'Gu', 'Gp', 'drop', 'sx', 'hs', 'ht', 'cs', 'ct', 'nt']) o[k] = w[k];
      return Object.assign(o, {y: w.y - STRUT_END, nb: 0.07 * bob, ns: 0.05 * w.side, lf: -3.6 * sw, rf: 3.6 * sw, lu: 0.8 * Math.abs(sw), ru: 0.8 * Math.abs(sw), lcu: 0.1 * Math.max(0, w.side), rcu: 0.1 * Math.max(0, -w.side)});
    }});
  // the spin and the poses: a crouch, a hop that spins it right round (feet off the floor), landing pointing straight down
  // the lens, then the right arm shoots up, index to the sky, the left fist on its hip, its hip popped: the hero pose, held
  const POINT = {hips: {drop: 1.1, turn: 14, fwd: 0.6, bend: 3}, torso: {bend: 3, turn: 20, lean: -4, puff: 0.3}, head: {turn: -31, tilt: 6, nod: -3}, right: {at: [4.2, 10.8, 27.0], elbow: [0.8, 0, -1], turn: 20, hand: 'point'}, left: 'hip', leftFoot: {at: [1.6, -0.8], turn: 14}, rightFoot: {at: [1.3, 1.8], turn: 4}, visor: 0.45};
  const HERO = {hips: {drop: 1.0, shift: 1.5, lean: 8, turn: 4, bend: -2}, torso: {bend: -10, lean: -4, turn: 6, puff: 0.9}, head: {nod: -15, turn: -8, tilt: -6}, right: {at: [14.0, 1.8, 33.6], elbow: [1, -0.1, -0.7], turn: 5, hand: 'point'}, left: 'hip', leftFoot: {at: [1.0, 0], turn: 8}, rightFoot: {at: [2.4, 1.4], turn: 24}, visor: 0.55};   // (the arm out past the big head, so it reads)
  const TUCKED = {hips: {drop: 0.8}, torso: {bend: 7}, head: {nod: 5}, both: {at: [4.6, 8.6, 23.4], elbow: [1, -0.1, -1], hand: 'fist'}, feet: {at: [1.0, 0], turn: 8}};
  film('showHero', {name: 'Showoff: spin and pose', len: 4, hits: [1.18], base: 'stand', follow: {head: 0.05, wrists: 0.05},
    keys: [[0, {hips: {drop: 0.8}, torso: {bend: -5}, both: {at: [12.4, 0.8, 15.8], hand: 'fist'}}], [0.12, also(TUCKED, {hips: {drop: 2.2, bend: 6}, torso: {bend: 12, turn: 16}}), 'out'], [0.3, TUCKED, 'io'], [0.6, POINT, 'back'], [1.0, POINT], [1.18, also(POINT, {hips: {drop: 2.2, turn: -4, fwd: 0.2, bend: 8}, torso: {bend: 14, turn: -6, lean: 0}, head: {turn: 0, nod: 8, tilt: 0}, right: {at: [10.8, 5.8, 19.6], elbow: [0.7, -0.8, -0.3], hand: 'point'}}), 'io'], [1.34, also(HERO, {hips: {drop: 0.2, shift: 1.2, lean: 6, turn: 4, bend: -4}, torso: {bend: -15, lean: -4, turn: 6, puff: 1}}), 'out'], [1.6, HERO, 'io'], [4, HERO]],
    jumps: [[0.12, 0.46, 4.8, {spin: -1, crouch: 0, land: 1.0, tuck: 0.25}]], layers: [alive(1.5), ['sway', {k: 0.4, from: 1.6}]],
    add: t => ({rf: 0.5 * S((t - 0.6) * 14) * (t > 0.6 ? Math.exp(-(t - 0.6) * 6) : 0)})});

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
  const SQUAT = {hips: {drop: 1.8, bend: 4}, torso: {bend: 8}, feet: {at: [1.6, 0], turn: 14}};
  const FLASK = {at: [3.0, 8.8, 24.6], elbow: [1, -0.1, -0.6], palm: 'in', hand: 'grip'}, UNDER = {at: [2.4, 8.4, 19.4], elbow: [1, 0, -0.2], palm: 'up', hand: 'cup'};
  const SHAKING = also(SQUAT, {head: {nod: 8, turn: 5}, right: FLASK, left: UNDER, visor: 0.25}), PEEK = also(SQUAT, {torso: {bend: 2}, head: {nod: -4, tilt: 13, turn: -6}, right: {at: [4.6, 10.0, 28.4], elbow: [0.9, 0, -1], palm: 'in', hand: 'grip'}, left: 'hip', visor: 0.35});
  film('labShake', {name: 'Eureka: the flask', len: 1.5, base: 'stand', follow: {head: 0.07},
    keys: [[0, SHAKING], [0.9, SHAKING], [1.2, PEEK, 'io'], [1.5, PEEK]],
    add: t => { const k = t < 0.95 ? 1 : Math.max(0, 1 - (t - 0.95) / 0.15), w = S(t * 31); return {ru: 1.2 * w * k, ro: 0.5 * S(t * 31 + 1) * k, lu: 0.35 * w * k, rwb: 0.14 * S(t * 31 - 0.7) * k, cs: 0.02 * w * k, ns: 0.08 * S(t * 2.2), drop: 0.16 * Math.abs(S(t * 15.5)) * k, glow: 0.1 * S(t * 9)}; }});
  // tossed over its shoulder, hands dusted off; then it goes off behind: a jump of fright, a look back, and a leap for joy, arms
  // up in a V (the freeze comes at the top of it), landing in a proud stance, fists on its hips
  const THROWN = also(SQUAT, {hips: {drop: 1.0, turn: -12, lean: -4}, torso: {bend: -5, turn: -22, lean: -5}, head: {turn: 20, nod: -2}, right: {at: [12.6, -1.6, 34.0], elbow: [1, -0.2, -0.6], palm: 'back', hand: 'open'}, left: 'hip', visor: 0.35});
  const DUSTING = also(SQUAT, {hips: {drop: 0.9, bend: 0}, torso: {bend: 6}, head: {nod: 10, tilt: 5}, both: {at: [2.6, 10.4, 21.4], elbow: [1, 0, -0.4], palm: 'in', knuckles: [0, 0.8, 0.5], reach: 8, hand: 'flat'}, visor: 0.25});
  const FRIGHT = also(SQUAT, {hips: {drop: 1.2, bend: 0}, torso: {bend: -9}, head: {nod: 8}, both: {at: [15.8, 3.4, 26.6], elbow: [0.5, -0.5, -1], palm: 'fwd', shrug: 10, hand: 'spread'}, feet: {at: [1.8, 0], turn: 16}, visor: 0.95});
  const LOOKBACK = also(FRIGHT, {hips: {drop: 1.8, turn: 12}, torso: {bend: -2, turn: 24}, head: {nod: -2, turn: 55}, visor: 0.65}), GATHERED = also(SQUAT, {hips: {drop: 3.6, bend: 16}, torso: {bend: 16}, head: {nod: 2}, both: {at: [11.6, -4.6, 17.8], elbow: [0.5, -1, 0], hand: 'fist'}, visor: 0.5});
  const VEE = {hips: {drop: 0.2, bend: -2}, torso: {bend: -12, puff: 0.8}, head: {nod: -14}, both: 'vee', feet: {at: [1.2, 0], turn: 12}, visor: 1}, PROUD = {hips: {drop: 0.8}, torso: {bend: -8, puff: 0.9}, head: {nod: -7}, both: 'hip', feet: {at: [2.0, 0], turn: 14}, visor: 0.5};
  const ERUPT = 0.62;                  // (the eruption: 0.62 s into labToss)
  film('labToss', {name: 'Eureka: the toss', len: 4, base: 'stand', follow: {head: 0.05},
    keys: [[0, PEEK], [0.1, also(PEEK, {torso: {turn: 8, bend: 8}, right: {at: [5.0, 9.4, 22], elbow: [0.9, -0.2, -0.8], hand: 'grip'}}), 'io'], [0.24, THROWN, 'out'], [0.36, THROWN], [0.5, DUSTING, 'io'], [ERUPT, DUSTING], [ERUPT + 0.12, FRIGHT, 'out'], [0.98, FRIGHT], [1.16, LOOKBACK, 'io'], [1.28, LOOKBACK], [1.47, GATHERED, 'io'],
      [1.72, VEE, 'out'], [2.0, VEE], [2.2, also(VEE, {hips: {drop: 1.2, bend: 4}, torso: {bend: 4}, both: {at: [15.8, 3.4, 27], elbow: [0.7, -0.2, -1], hand: 'fist'}}), 'io'], [2.55, PROUD, 'io'], [4, PROUD]],
    jumps: [[ERUPT, 0.3, 2.4, {crouch: 0, land: 1.0, tuck: 0.2}], [1.5, 0.7, 8.5, {crouch: 0, land: 2.2, tuck: 0.3}]], layers: [alive(2.6)],
    add: t => ({lu: t > 0.5 && t < ERUPT ? 1.1 * S(t * 40) : 0, ru: t > 0.5 && t < ERUPT ? -1.1 * S(t * 40) : 0, nb: 0.04 * S(t * 3.2) * sstep(2.6, 3, t), glow: 0.1 * S(t * 2) * sstep(2.6, 3, t)})});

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
  const FRETS = {at: [12.8, 5.2, 23.0], elbow: [0.7, -0.6, -1], palm: 'up', knuckles: [0.2, 0.6, 0.6], hand: 'grip'}, STRUM = {at: [4.4, 7.4, 20.2], elbow: [1, -0.3, 0.2], palm: 'back', knuckles: [-1, 0.1, -0.5], hand: {fc: 0.2, ix: 0.3, th: 0.3}};
  const STANCE = {hips: {drop: 2.2, bend: 2}, torso: {turn: 9, bend: 5}, left: FRETS, right: STRUM, feet: {at: [2.8, 0], turn: 18}, visor: 0.3};
  // air guitar: a wide stance, the left hand on the neck, the right strumming eighths, headbanging on every beat, knees pumping
  film('punkRiff', {name: 'Punk: riff', loop: true, len: B * 8, base: 'stand', follow: {head: 0.04, wrists: 0.03}, keys: [[0, STANCE], [B * 8, STANCE]],
    add: t => {
      const n = t / B, bang = beat(n % 1), down = Math.cos(n * PI * 4), side = S(n * PI);   // (down: its strumming hand, twice a beat)
      return {drop: 0.8 * bang, cb: 0.16 * bang, nb: 0.1 + 0.3 * bang - 0.12 * (1 - bang), hb: 0.05 * bang, sx: 0.7 * side, hs: 0.05 * side, cs: -0.06 * side, ns: 0.06 * side, glow: 0.45 * bang, ru: 2.2 * down, ro: 0.8 * down, rwb: 0.25 * S(n * PI * 4), lu: 0.6 * bang, lo: 0.7 * S(n * PI * 0.5), Gp: 0.22 * Math.max(0, side), Fp: 0.22 * Math.max(0, -side)};
    }});
  // the windmill: the strumming arm thrown round in big circles, head back on each downstroke
  film('punkMill', {name: 'Punk: windmill', loop: true, len: B * 2, base: 'stand', follow: {head: 0.05}, keys: [[0, also(STANCE, {torso: {turn: 12, bend: -2}, head: {nod: -10}, right: {at: [4.4, 8.4, 19.6], elbow: [0.5, -1, -0.3], turn: -10, hand: 'fist'}})], [B * 2, also(STANCE, {torso: {turn: 12, bend: -2}, head: {nod: -10}, right: {at: [4.4, 8.4, 19.6], elbow: [0.5, -1, -0.3], turn: -10, hand: 'fist'}})]],
    add: (u, o, t) => {
      const th = -PI / 2 - PI * 2 * t / (B * 2) * 2, k = sstep(0, 0.14, t), bang = beat((t / B) % 1);   // right round, in front of it and out past its helmet
      return {ro: (13.0 + 0.8 * S(th) - 4.4) * k, rf: (1.6 + 5.0 * C(th) - 8.4) * k, ru: (25.4 + 6.6 * S(th) - 19.6) * k, rpo: 0.2 * k, cs: -0.07 * C(th) * k, ct: 0.1 * C(th) * k, drop: 0.6 * bang, nb: 0.26 * bang, glow: 0.2 + 0.5 * bang};
    }});
  // the jump and the landing: a crouch, up with the fist raised and the knees tucked, down hard into a deep, wide power stance,
  // fist high, the other arm pointing at the floor, head down; then it snaps up (the freeze lands there), nodding on the beat
  const POWER = {hips: {drop: 4.2, bend: 8, turn: 6}, torso: {bend: 9, turn: 4, puff: 0.6}, head: {nod: 20}, right: {at: [14.2, 2.0, 33.2], elbow: [1, -0.1, -0.6], turn: 5, hand: 'tight'}, left: {at: [14.2, 4.0, 17.8], elbow: [1, -0.6, 0.2], turn: 20, hand: 'point'}, feet: {at: [3.4, 0], turn: 26}, visor: 0.3};
  const SNAP = also(POWER, {torso: {bend: -5, turn: 4, puff: 1}, head: {nod: -13, turn: -7, tilt: 8}, visor: 0.95});
  film('punkLand', {name: 'Punk: power stance', len: 4, hits: [0.46, 0.7], base: 'stand', follow: {head: 0.04},
    keys: [[0, STANCE], [0.12, also(STANCE, {hips: {drop: 3.8, bend: 12}, torso: {bend: 16, turn: 0}, head: {nod: 8}, both: {at: [11.2, 1.6, 17.4], elbow: [0.6, -1, 0], hand: 'fist'}}), 'out'],
      [0.3, {hips: {drop: 0.6}, torso: {bend: -7}, head: {nod: -9}, right: {at: [12.6, 2.4, 35], elbow: [1, 0, -0.5], hand: 'tight'}, left: {at: [13.4, 2, 21], elbow: [0.7, -0.6, -0.8], hand: 'fist'}, feet: {at: [2.4, 0], turn: 18}, visor: 0.5}, 'out'],
      [0.46, also(POWER, {hips: {drop: 4.8, bend: 10}}), 'in'], [0.55, POWER, 'io'], [0.62, POWER], [0.72, SNAP, 'back'], [4, SNAP]],
    jumps: [[0.12, 0.33, 6.5, {crouch: 0, land: 0.8, tuck: 0.35}]],
    add: t => { if (t < 0.7) return {}; const k = sstep(0.95, 1.2, t), nod = beat(((t - 0.7) % B) / B) * k; return {nb: 0.12 * nod, ru: 0.8 * nod, drop: 0.3 * nod, cb: 0.03 * nod, glow: 0.3 * nod - 0.25 * k}; }});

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
  const LEAN = {hips: {drop: 0.9, shift: -1.7, lean: -8, turn: 5}, torso: {lean: 6, bend: -2, turn: 4}, left: 'hip', leftFoot: {at: [1.6, 0.4], turn: 12}, rightFoot: {at: [0.4, -0.4], turn: 8}, visor: 0.16};
  const NAILS = also(LEAN, {head: {nod: 8, tilt: -10, turn: -16}, right: {at: [7.6, 9.4, 27.0], elbow: [0.7, -0.2, -1], palm: 'back', knuckles: [-0.2, -0.1, 1], hand: {fc: 0.05, th: 0.2}}}), BLOW = also(LEAN, {torso: {lean: 3, bend: 5, turn: 2}, head: {nod: 4, tilt: -3, turn: -12}, right: {at: [5.4, 9.8, 27.2], elbow: [0.8, -0.2, -1], palm: 'back', knuckles: [-0.5, -0.1, 1], hand: {fc: 0.1, th: 0.2}}}), BUFF = also(LEAN, {head: {nod: 14, tilt: -4, turn: -8}, right: {at: [1.6, 7.4, 23.6], elbow: [1, 0, -0.5], palm: 'back', knuckles: [-1, 0, 0.2], hand: 'fist'}});
  const SLACK = also(LEAN, {head: {tilt: 4}, right: {at: [11.6, 0.6, 15.2], hand: 'relaxed'}});
  film('chillNails', {name: 'Unbothered: nails', len: 2.4, base: 'stand', follow: {head: 0.1}, layers: [['breathe', {k: 0.8}]],
    keys: [[0, NAILS], [0.9, NAILS], [1.1, BLOW, 'io'], [1.2, BLOW], [1.36, BUFF, 'io'], [1.85, BUFF], [2.08, NAILS, 'io'], [2.4, NAILS]],
    add: t => { const k = bump(t, 1.34, 0.56, 0.08); return {ro: 1.1 * S(t * 18) * k, ru: 0.3 * S(t * 36) * k, rws: 0.12 * S(t * 1.4), rfc: 0.12 * S(t * 2.3)}; }});
  // a stretch and a yawn (arms straight up, head back), and back to leaning
  const STRETCH = also(LEAN, {hips: {drop: 0.3, shift: -0.6, lean: -3, turn: 0}, torso: {bend: -12, lean: 4, puff: 0.8}, head: {nod: -17, tilt: 4}, left: {at: [13.0, 1.4, 34.2], elbow: [1, -0.1, -0.5], turn: 20, hand: 'fist'}, right: {at: [12.8, 0.8, 34.8], elbow: [1, -0.1, -0.5], turn: 20, hand: 'fist'}});
  film('chillYawn', {name: 'Unbothered: yawn', len: 1.4, base: 'stand', follow: {head: 0.08, wrists: 0.08}, layers: [['breathe', {k: 0.6}]],
    keys: [[0, NAILS], [0.45, STRETCH, 'io'], [0.75, STRETCH], [1.0, SLACK, 'io'], [1.4, SLACK]],
    add: t => { const k = sstep(0.4, 0.5, t) * (1 - sstep(0.7, 0.8, t)); return {lu: 0.3 * S(t * 60) * k, ru: -0.3 * S(t * 60) * k, nb: -0.05 * Math.abs(S(t * 9)) * k}; }});
  // a lazy thumbs up at the camera (the freeze lands on it), held, lowered; then a lazy wave, and glances back at the fire
  const THUMB = also(LEAN, {torso: {lean: 5, bend: -4, turn: 10}, head: {tilt: 6, turn: -8, nod: -1}, right: {at: [10.4, 8.8, 25.6], elbow: [0.9, -0.4, -1], palm: 'in', hand: 'thumb'}}), HIYA = also(LEAN, {head: {tilt: 7, nod: 1}, right: {at: [14.0, 3.8, 29.6], elbow: [1, -0.3, -0.9], palm: 'fwd', hand: 'open'}});   // (palm in, so the thumb stands up)
  film('chillThumb', {name: 'Unbothered: thumbs up', loop: {from: 2.7}, len: 7.2, base: 'stand', follow: {head: 0.08}, layers: [['breathe', {k: 0.7}]],
    keys: [[0, SLACK], [0.28, THUMB, 'back'], [0.9, THUMB], [1.25, SLACK, 'io'], [1.5, HIYA, 'io'], [2.4, HIYA], [2.7, SLACK, 'io'], [7.2, SLACK]],
    add: t => { const w = bump(t, 1.45, 1.1, 0.15), c = t - 2.7, g = c > 2.5 && c < 3.6 ? S((c - 2.5) / 1.1 * PI) : 0, v = S((t - 1.5) * PI * 2 * 1.6); return {ro: 1.4 * v * w, rws: -0.25 * v * w, rwb: 0.1 * v * w, nt: 0.75 * g, ct: 0.15 * g}; }});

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
