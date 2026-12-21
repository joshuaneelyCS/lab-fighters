// The victory cinematics (js/cine.js plays them; CINEMATICS_GUIDE.md explains every field). Each is data: its moves (clips
// on the one rig, as any other: ANIMATION_GUIDE.md), its camera, its clocks, its backdrops, its effects and sounds.
// Built from what makes a fighting game's victory shots land (the guide's section 1): a moving camera close on the robot
// during the action, one hit where the picture freezes into a comic panel with the name slammed on, then the pose held, alive.
// The camera is one unbroken flight: in close from behind or the side, right round the robot and far out on a tilt, then a rush in as the
// picture is taken; the held pose is swooped in on too ('fly' keys; the owner, 2026-12-21: "more dramatic swooping").
// Each has its own short piece of music, which ends on that hit; its boots, arms and explosions are heard too; the held pose is
// silent but for the robot (the owner, 2026-12-21). The sounds' names are tools/sfx/victory.mjs's, where the music is lined up with the film:
// move a freeze here and it has to move there too (M), and the file be made again.
//
//   showoff  The Showoff: struts, the camera coming round from behind it, spins, and snaps into the hero pose
//   eureka   The Experiment Gone Right: shakes a flask, tosses it over its shoulder; it erupts; the camera swings round and
//            back to show it, then rushes in on the robot's leap for joy
//   punk     The Punk: air guitar in the basement, three swoops cut together on the beat, tags sprayed on the wall, a windmill, a jump into
//            a power stance
//   chill    The Unbothered: checks its nails while the lab blows up behind it; one lazy thumbs up
//   superhero  The Superhero: drops in from above onto a knee and a fist, then shoots up off the floor, a fist to the sky
//   smooth   The Smooth One: moonwalks in from the side, spins, stops dead on its toes; a tip of the helmet
//   overload The Overload: shakes in a crouch as it charges, then the lab goes off behind it and it is thrown up, hanging in the air
//   highlight  The Highlight: runs at the camera, a backflip in slow motion, lands it and dabs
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
  const POINT = {hips: {drop: 1.1, turn: 10, fwd: 0.6, bend: 3}, torso: {bend: 3, turn: 14, lean: -6, puff: 0.4}, head: {turn: -27, tilt: 7, nod: -3}, right: {at: [13.6, 8.6, 27.8], elbow: [1, -0.4, -0.8], palm: 'down', knuckles: [0.7, 0.72, 0.12], hand: 'point'}, left: 'hip', leftFoot: {at: [1.6, -0.8], turn: 14}, rightFoot: {at: [1.3, 1.8], turn: 4}, visor: 0.45};
  const HERO = {hips: {drop: 1.0, shift: 1.5, lean: 8, turn: 4, bend: -2}, torso: {bend: -10, lean: -4, turn: 6, puff: 0.9}, head: {nod: -15, turn: -8, tilt: -6}, right: {at: [14.0, 1.8, 33.6], elbow: [1, -0.1, -0.7], turn: 5, hand: 'point'}, left: 'hip', leftFoot: {at: [1.0, 0], turn: 8}, rightFoot: {at: [2.4, 1.4], turn: 24}, visor: 0.55};   // (the arm out past the big head, so it reads)
  const TUCKED = {hips: {drop: 0.8}, torso: {bend: 7}, head: {nod: 5}, both: {at: [4.6, 8.6, 23.4], elbow: [1, -0.1, -1], hand: 'fist'}, feet: {at: [1.0, 0], turn: 8}};
  film('showHero', {name: 'Showoff: spin and pose', len: 4, hits: [1.18], base: 'stand', follow: {head: 0.05, wrists: 0.05},
    keys: [[0, {hips: {drop: 0.8}, torso: {bend: -5}, both: {at: [12.4, 0.8, 15.8], hand: 'fist'}}], [0.12, also(TUCKED, {hips: {drop: 2.2, bend: 6}, torso: {bend: 12, turn: 16}}), 'out'], [0.3, TUCKED, 'io'], [0.6, POINT, 'back'], [1.0, POINT], [1.18, also(POINT, {hips: {drop: 2.2, turn: -4, fwd: 0.2, bend: 8}, torso: {bend: 14, turn: -6, lean: 0}, head: {turn: 0, nod: 8, tilt: 0}, right: {at: [10.8, 5.8, 19.6], elbow: [0.7, -0.8, -0.3], hand: 'point'}}), 'io'], [1.34, also(HERO, {hips: {drop: 0.2, shift: 1.2, lean: 6, turn: 4, bend: -4}, torso: {bend: -15, lean: -4, turn: 6, puff: 1}}), 'out'], [1.6, HERO, 'io'], [4, HERO]],
    jumps: [[0.12, 0.46, 4.8, {spin: -1, crouch: 0, land: 1.0, tuck: 0.25}]], layers: [alive(1.5), ['sway', {k: 0.4, from: 1.6}]],
    add: t => ({rf: 0.5 * S((t - 0.6) * 14) * (t > 0.6 ? Math.exp(-(t - 0.6) * 6) : 0)})});

  LFCine.add({id: 'showoff', name: 'The Showoff', short: 'Showoff', rarity: 'common', unlock: {starter: true}, desc: 'Struts in. Spins. Points. Poses.',
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.6 5.5 6 .7-4.5 4.1 1.3 5.9L12 16.1 6.6 19l1.3-5.9-4.5-4.1 6-.7z"/></svg>',
    layers: {stage: {room: true}, burst: {paint: 'burst', par: 0.12, focus: [0.5, 0.4]}},
    len: 4.5, wait: 1, orbit: 0.07,
    tracks: {
      act: [[0, 'showStrut'], [2.0, 'showHero', {blend: 0.12}]],
      cam: [
        [0, {at: 'feet', off: [0, 0, 9], h: 36, az: 2.7, el: 0.02, roll: -0.2, fov: 46, cy: 0.58, free: true}],
        [0.6, {at: 'pelvis', off: [0, 0, 4], h: 50, az: 1.75, el: -0.04, roll: -0.12, fov: 44, cy: 0.54, free: true}, 'fly'],
        [1.25, {at: 'chest', off: [0, 0, 3], h: 82, az: 0.8, el: -0.06, roll: 0.1, fov: 44, cy: 0.5}, 'fly'],
        [2.0, {at: 'chest', off: [0, 0, 6], h: 150, az: 0.05, el: 0.16, roll: 0.24, fov: 46, cy: 0.5}, 'fly'],
        [2.55, {at: 'chest', off: [0, 0, 4], h: 124, az: -0.5, el: 0.02, roll: 0.12, fov: 44, cy: 0.5}, 'fly'],
        [2.98, {at: 'chest', off: [0, 0, 4], h: 104, az: -0.62, el: -0.08, roll: -0.04, fov: 42, cy: 0.5}, 'fly'],
        [3.32, {at: 'chest', off: [0, 0, 7], h: 82, az: -0.3, el: -0.22, roll: 0.05, fov: 38, cy: 0.5, cx: 0.57}, 'fly'],
        [4.47, {at: 'chest', off: [0, 0, 5], h: 150, az: -1.5, el: 0.2, roll: 0.2, fov: 44, cy: 0.47, cx: 0.52}, 'cut'],
        [4.77, {at: 'chest', off: [0, 0, 5], h: 94, az: -0.56, el: -0.01, roll: 0.05, fov: 36, cy: 0.46, cx: 0.56}, 'fly'],
        [5.42, {at: 'chest', off: [0, 0, 5], h: 84, az: -0.26, el: -0.08, roll: 0, fov: 34, cy: 0.46, cx: 0.57}, 'fly']
      ],
      light: [[0, {key: 'gold', glow: 0}], [2.6, {glow: 0.25}, 'io', 0.6]],
      sfx: [[0.25, 'st-showoff'], [2.13, 'jump', {v: 0.7}], [2.34, 'spin'], [2.58, 'land-soft'], [3.22, 'swish2']],
      fx: [[2.6, 'dust', {at: 'feet', n: 8}], [2.6, 'ring', {at: 'root', r1: 40, col: '#ffffff88'}]]
    },
    beats: [
      ['intro', 0, {}],
      ['steps', 0, {times: [0.27, 0.54, 0.81, 1.08, 1.35, 1.62, 1.89]}],
      ['whoosh', 2.06, {ang: -0.2}],
      ['impact', 3.32, {freeze: 1.15, at: 'chest'}],
      ['finale', 4.47, {}]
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

  LFCine.add({id: 'eureka', name: 'Experiment Gone Right', short: 'Eureka', rarity: 'rare', unlock: {via: ['case']}, desc: 'A flask, a toss, a towering eruption.',
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 3h6M10 3v6.2l-5.6 9.4A1.7 1.7 0 0 0 5.9 21h12.2a1.7 1.7 0 0 0 1.5-2.4L14 9.2V3"/><path d="M7.2 15.5h9.6"/></svg>',
    layers: {stage: {room: true}, burst: {paint: 'burst', par: 0.12, focus: [0.5, 0.38]}},
    len: 4.25, wait: 1, orbit: -0.07,
    props: [{kind: 'flask', at: 'handR', from: 0, to: 1.62, off: [0, -2.2, 3.5], size: 4.6, wob: 0.18, hz: 31}],
    tracks: {
      act: [[0, 'labShake'], [1.4, 'labToss', {blend: 0.1}]],
      cam: [
        [0, {at: 'handR', off: [0, 0, 2], h: 40, az: 1.75, el: 0.3, roll: 0.2, fov: 40, cy: 0.5, cx: 0.34, free: true}],
        [0.6, {at: 'handR', off: [0, 0, 3], h: 36, az: 0.85, el: 0.12, roll: 0.06, fov: 38, cy: 0.5, cx: 0.4, free: true}, 'fly'],
        [1.2, {at: 'chest', off: [0, 0, 6], h: 54, az: 0.05, el: -0.02, roll: -0.12, fov: 38, cy: 0.48}, 'fly'],
        [1.75, {at: 'chest', off: [0, 0, 4], h: 80, az: -0.75, el: -0.05, roll: -0.18, fov: 40, cy: 0.5}, 'fly'],
        [2.08, {at: 'chest', off: [0, 14, 8], h: 124, az: -0.62, el: 0.02, roll: -0.1, fov: 44, cy: 0.5}, 'fly'],
        [2.5, {at: [0, 45, 50], h: 186, az: -0.12, el: 0.13, roll: 0.1, fov: 46, cy: 0.5}, 'fly'],
        [2.84, {at: [0, 34, 46], h: 160, az: 0.18, el: 0.06, roll: 0.14, fov: 44, cy: 0.5}, 'fly'],
        [3.12, {at: 'chest', off: [0, 0, 8], h: 74, az: -0.14, el: -0.28, roll: -0.08, fov: 38, cy: 0.52, cx: 0.55}, 'fly'],
        [4.22, {at: 'chest', off: [0, 0, 5], h: 150, az: 1.5, el: 0.3, roll: 0.22, fov: 44, cy: 0.47, cx: 0.52}, 'cut'],
        [4.52, {at: 'chest', off: [0, 0, 5], h: 94, az: 0.54, el: 0.0, roll: 0.06, fov: 36, cy: 0.46, cx: 0.56}, 'fly'],
        [5.17, {at: 'chest', off: [0, 0, 5], h: 84, az: 0.24, el: -0.1, roll: 0, fov: 34, cy: 0.46, cx: 0.57}, 'fly']
      ],
      light: [[0, {key: [0.5, 0.75, 0.3], glow: 0}], [2.02, {rim: [0.6, 1.6, 0.35], key: [0.5, 1.5, 0.3], keyDir: [0, 0.55, -0.83], dim: 0}, 'cut'], [3.1, {rim: 'card', key: [0.5, 0.9, 0.3], keyDir: null}, 'io', 0.5]],
      pulse: [[2.02, {prop: 'rim', col: [0.4, 0.6, 0.1], hz: 6, dur: 1.0}]],
      sfx: [[0, 'shake'], [0.235, 'st-eureka'], [1.57, 'toss'], [1.83, 'pat'], [1.98, 'smash'], [2.32, 'land-soft'], [2.92, 'jump'], [4.7, 'land'], [4.88, 'step2', {v: 0.6}], [5.03, 'step3', {v: 0.6}]],
      fx: [[0.1, 'bubbles', {at: 'handR', dur: 1.5, rate: 12}], [1.62, 'toss', {at: 'handR', to: [6, 88, 2], dur: 0.4, size: 4.6}], [2.02, 'eruption', {at: [4, 88, 0]}], [2.32, 'eruption', {at: [-14, 96, 0]}], [2.6, 'bubbles', {at: [0, 90, 20], dur: 1.2, rate: 20, col: '#ff8ae6'}]]
    },
    beats: [
      ['intro', 0, {}],
      ['boom', 2.02, {at: [4, 88, 0], big: 1.3, shake: 11, flash: 0.55, light: [0.6, 1.6, 0.3], snd: 'erupt'}],
      ['whoosh', 2.04, {ang: 0.4, n: 9}],
      ['whoosh', 2.8, {ang: -0.6}],
      ['impact', 3.12, {freeze: 1.1, at: 'chest', splat: 34}],
      ['finale', 4.22, {confetti: 60}]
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

  LFCine.add({id: 'punk', name: 'The Punk', short: 'Punk', rarity: 'epic', unlock: {via: ['case']}, desc: 'Air guitar, hard cuts, a power stance.',
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.2 2 4.5 13.6h6.6L10 22l9.5-12.4h-6.8z"/></svg>',
    room: {wall: 62, paint: 'graffiti'}, layers: {stage: {room: true}, burst: {paint: 'burst', ink: true, par: 0.1, focus: [0.5, 0.42]}},
    len: 4.55, wait: 1, orbit: -0.07, word: 'ROCKS',
    props: [{kind: 'guitar', a: 'handL', b: 'pelvis', off: [-1.5, -6, 5], from: 0, to: 2.84}],
    tracks: {
      act: [[0, 'punkRiff'], [2.0, 'punkMill', {blend: 0.08}], [2.8, 'punkLand', {blend: 0.06}]],
      cam: [
        [0, {at: 'feet', off: [0, 0, 10], h: 44, az: 1.25, el: -0.04, roll: 0.34, fov: 48, cy: 0.56, free: true}],
        [0.4, {at: 'chest', off: [0, 0, 0], h: 66, az: 0.55, el: -0.16, roll: 0.24, fov: 46, cy: 0.5}, 'fly'],
        [0.8, {at: 'chest', off: [0, 0, 4], h: 112, az: -0.3, el: -0.1, roll: -0.05, fov: 46, cy: 0.5}, 'fly'],
        [0.8, {at: 'head', h: 38, az: -1.3, el: 0.12, roll: -0.32, fov: 42, cy: 0.46, free: true}, 'cut'],
        [1.2, {at: 'chest', off: [0, 0, 4], h: 58, az: -0.45, el: 0.2, roll: -0.12, fov: 42, cy: 0.48}, 'fly'],
        [1.6, {at: 'chest', off: [0, 0, 2], h: 108, az: 0.55, el: 0.34, roll: 0.22, fov: 46, cy: 0.5}, 'fly'],
        [1.6, {at: 'handL', off: [0, 0, 2], h: 40, az: 1.35, el: 0.1, roll: 0.3, fov: 44, cy: 0.5, free: true}, 'cut'],
        [2.0, {at: 'chest', off: [0, 0, 3], h: 64, az: 0.6, el: -0.2, roll: 0.2, fov: 46, cy: 0.5}, 'fly'],
        [2.45, {at: 'chest', off: [0, 0, 4], h: 96, az: -0.25, el: -0.24, roll: -0.2, fov: 46, cy: 0.5}, 'fly'],
        [2.95, {at: 'chest', off: [0, 0, 4], h: 134, az: -0.75, el: -0.1, roll: -0.3, fov: 46, cy: 0.5}, 'fly'],
        [3.24, {at: 'chest', off: [0, 0, 3], h: 118, az: -0.6, el: -0.16, roll: -0.16, fov: 44, cy: 0.5}, 'fly'],
        [3.48, {at: 'chest', off: [0, 0, 6], h: 72, az: -0.26, el: -0.28, roll: 0.12, fov: 40, cy: 0.52, cx: 0.55}, 'fly'],
        [4.52, {at: 'chest', off: [0, 0, 5], h: 150, az: 1.35, el: 0.12, roll: 0.34, fov: 44, cy: 0.47, cx: 0.52}, 'cut'],
        [4.82, {at: 'chest', off: [0, 0, 5], h: 94, az: 0.55, el: -0.08, roll: 0.13, fov: 36, cy: 0.46, cx: 0.56}, 'fly'],
        [5.47, {at: 'chest', off: [0, 0, 5], h: 84, az: 0.3, el: -0.14, roll: 0.06, fov: 34, cy: 0.46, cx: 0.57}, 'fly']
      ],
      light: [[0, {rim: [1.4, 0.25, 1.1], key: [0.7, 0.2, 0.6], dim: 0}], [0.8, {rim: [0.35, 1.4, 0.45], key: [0.3, 0.8, 0.3]}, 'cut'], [1.2, {rim: [0.3, 0.8, 1.5], key: [0.2, 0.5, 0.9]}, 'cut'],
        [1.6, {rim: [1.5, 0.9, 0.2], key: [0.8, 0.5, 0.1]}, 'cut'], [2.0, {rim: [1.4, 0.25, 1.1], key: [0.7, 0.2, 0.6]}, 'cut'], [4.52, {rim: 'card', key: [0.6, 0.25, 0.55]}, 'cut']],
      pulse: [[0, {prop: 'rim', col: [0.4, 0.4, 0.4], hz: 2.5, dur: 3.4}]],
      sfx: [[0, 'st-punk'], [2.27, 'swish1'], [2.47, 'swish2'], [2.67, 'swish1', {rate: 0.92}], [2.93, 'jump'], [3.24, 'land']],   // (its guitar solo is the music: 150 bpm, a beat on every cut, the last chord as it lands)
      fx: [[0.82, 'streaks', {n: 6, scr: true, ang: -0.9}], [1.22, 'streaks', {n: 6, scr: true, ang: 0.6}], [1.62, 'streaks', {n: 6, scr: true, ang: -0.3}], [2.02, 'streaks', {n: 8, scr: true, ang: 0.2}],
        [2.2, 'sparks', {at: 'handR', n: 10}], [2.6, 'sparks', {at: 'handR', n: 10}], [3.24, 'splatter', {at: 'feet', n: 22}], [3.24, 'dust', {at: 'feet', n: 10}], [3.24, 'ring', {at: 'root', r1: 55, col: '#ff3cc8aa'}]]
    },
    beats: [
      ['intro', 0, {}],
      ['spray', 0.8, {word: 'LOUD', x: 0.22, y: 0.2}],
      ['spray', 1.2, {word: 'BAD', x: 0.78, y: 0.28, snd: 'spray2'}],
      ['spray', 1.6, {word: 'CHEM', x: 0.3, y: 0.46, snd: 'spray3'}],
      ['spray', 2.0, {word: '!!', x: 0.72, y: 0.12}],
      ['whoosh', 2.0, {ang: 0.5}],
      ['impact', 3.48, {freeze: 1.04, at: 'chest', ang: 0.5, splat: 30, lit: 0.3}],
      ['finale', 4.52, {confetti: false}]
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

  LFCine.add({id: 'chill', name: 'The Unbothered', short: 'Unbothered', rarity: 'common', unlock: {via: ['case']}, desc: 'The lab explodes. It checks its nails.',
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2 9h20"/><path d="M4 9v2.4a3.6 3.6 0 0 0 7.2 0V9M12.8 9v2.4a3.6 3.6 0 0 0 7.2 0V9"/></svg>',
    layers: {stage: {room: true}, burst: {paint: 'burst', par: 0.12, focus: [0.5, 0.42]}},
    len: 4.3, wait: 1, orbit: 0.06,
    tracks: {
      act: [[0, 'chillNails'], [2.0, 'chillYawn', {blend: 0.25}], [3.0, 'chillThumb', {blend: 0.12}]],
      cam: [
        [0, {at: 'handR', off: [0, 0, 1], h: 30, az: -1.7, el: 0.16, roll: -0.2, fov: 38, cy: 0.5, free: true}],
        [0.55, {at: 'handR', off: [0, 0, 1], h: 42, az: -0.95, el: 0.06, roll: -0.14, fov: 38, cy: 0.5, free: true}, 'fly'],
        [1.3, {at: 'chest', off: [0, 0, 4], h: 84, az: -0.1, el: 0.0, roll: 0.02, fov: 40, cy: 0.5}, 'fly'],
        [2.02, {at: 'chest', off: [0, 0, 8], h: 150, az: 0.55, el: 0.04, roll: 0.16, fov: 44, cy: 0.52}, 'fly'],
        [2.6, {at: 'chest', off: [0, 0, 8], h: 142, az: 0.72, el: 0.0, roll: 0.18, fov: 44, cy: 0.52}, 'fly'],
        [2.98, {at: 'chest', off: [0, 0, 6], h: 110, az: 0.5, el: -0.03, roll: 0.1, fov: 40, cy: 0.5}, 'fly'],
        [3.32, {at: 'chest', off: [0, 0, 6], h: 58, az: -0.12, el: -0.1, roll: -0.08, fov: 36, cy: 0.5, cx: 0.55}, 'fly'],
        [4.27, {at: 'chest', off: [0, 0, 5], h: 140, az: -1.0, el: 0.12, roll: -0.18, fov: 44, cy: 0.47, cx: 0.52}, 'cut'],
        [4.57, {at: 'chest', off: [0, 0, 5], h: 96, az: -0.09, el: 0.0, roll: -0.04, fov: 36, cy: 0.47, cx: 0.56}, 'fly'],
        [5.22, {at: 'chest', off: [0, 0, 5], h: 86, az: 0.2, el: -0.04, roll: 0, fov: 34, cy: 0.47, cx: 0.57}, 'fly']
      ],
      light: [[0, {key: [0.6, 0.35, 0.2], glow: 0}]],
      pulse: [[2.02, {prop: 'room', col: [9, 0.3, 0.15], hz: 1.3, dur: 30}], [2.02, {prop: 'rim', col: [0.9, 0.05, 0.02], hz: 1.3, dur: 30}]],
      sfx: [[0.12, 'st-chill'], [1.25, 'uhoh'], [1.36, 'buff'], [2.1, 'alarm'], [2.16, 'yawn'], [3.05, 'swish1', {v: 0.7}], [5.02, 'rustle']],
      fx: [[1.15, 'bomb', {from: [-60, 70, 40], to: [56, 60, 6], dur: 1.6, size: 7}], [2.02, 'fire', {at: [4, 84, 0], dur: 30, rate: 24}], [2.1, 'fire', {at: [-48, 100, 0], dur: 30, rate: 16}]]
    },
    beats: [
      ['intro', 0, {}],
      ['boom', 0.55, {at: [-78, 100, 8], big: 0.8, shake: 4, flash: 0.15}],
      ['boom', 2.02, {at: [4, 84, 6], big: 1.5, shake: 8, flash: 0.3, fade: 1.5, snd: 'blast', v: 0.8}],
      ['boom', 2.85, {at: [-18, 140, 14], big: 0.9, shake: 3, flash: 0.1, v: 0.9}],
      ['impact', 3.32, {freeze: 0.95, at: 'handR', splat: 18, shake: 9, punch: 0.1}],
      ['finale', 4.27, {confetti: false}]
    ]});

  // ================================================================ The Superhero
  // It drops in from out of the picture onto one knee and a fist (the Hero Drop, js/moves.js), lifts its eyes, its light on full; then
  // sinks and shoots straight up off the floor, a fist at the sky (the freeze), and comes down with its arms folded
  const SKY = {hips: {drop: 0, bend: -2}, torso: {bend: -8, lean: -5, turn: 8, puff: 0.9}, head: {nod: -10, turn: -4, tilt: 9}, right: {at: [12.8, 1.0, 35.6], elbow: [1, 0, -0.5], turn: 5, shrug: 6, hand: 'tight'}, left: {at: [10.2, 0.8, 18.0], elbow: [0.9, -0.8, 0], hand: 'tight'}, leftFoot: {at: [0.4, 1.8], turn: 6}, rightFoot: {at: [0.2, -1.6], turn: 6}, visor: 1};
  const SUNK = {hips: {drop: 4.2, bend: 14}, torso: {bend: 18, turn: -10}, head: {nod: 2}, both: {at: [11.4, -3.6, 17.4], elbow: [0.5, -1, 0], hand: 'tight'}, leftFoot: {at: [1.6, 0.6], turn: 10}, rightFoot: {at: [1.4, -0.6], turn: 10}, visor: 1};
  const FOLDED = {hips: {drop: 0.6, shift: 0.8, lean: 4}, torso: {bend: -7, lean: -4, turn: 7, puff: 0.8}, head: {nod: -8, tilt: 4, turn: -8}, left: {on: 'crossed', hand: 'fist'}, right: {on: 'crossed', at: [-0.2, 10.0, 23.3]}, leftFoot: {at: [1.6, 0.6], turn: 10}, rightFoot: {at: [1.4, -0.6], turn: 10}, visor: 0.6};
  film('heroSky', {name: 'Superhero: up', len: 4, hits: [0.42, 1.12], base: 'stand', follow: {head: 0.05},
    keys: [[0, N.sample('heroland', 1.8)], [0.14, N.sample('heroland', 2.16), 'in'], [0.32, SUNK, 'out'], [0.4, SUNK], [0.58, SKY, 'out'], [0.86, SKY], [1.1, also(SUNK, {hips: {drop: 0.6, bend: 4}, torso: {bend: 4, turn: 0}, both: {at: [14.4, 3.4, 24], elbow: [0.8, -0.5, -0.8], hand: 'fist'}}), 'io'], [1.5, FOLDED, 'io'], [4, FOLDED]],
    jumps: [[0.42, 0.7, 13, {crouch: 0, land: 2.2, tuck: 0.12}]], layers: [alive(1.5)], add: t => ({nb: 0.12 * bump(t, 2.3, 0.7, 0.25)})});

  LFCine.add({id: 'superhero', name: 'The Superhero', short: 'Superhero', rarity: 'rare', unlock: {via: ['case']}, desc: 'Drops in on a fist. Takes off.',
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 3.5h14l2.5 5L12 21 2.5 8.5z"/><path d="M14.5 8h-4a1.8 1.8 0 0 0 0 3.6h3a1.8 1.8 0 0 1 0 3.6H9.5"/></svg>',
    layers: {stage: {room: true}, burst: {paint: 'burst', par: 0.12, focus: [0.5, 0.36]}},
    len: 4.45, wait: 1, orbit: -0.07,
    tracks: {
      act: [[0, 'heroland', {speed: 0.01}], [0.45, 'heroland', {blend: 0}], [2.3, 'heroSky', {blend: 0.06}]],
      cam: [
        [0, {at: 'chest', off: [0, 0, 4], h: 150, az: 2.5, el: 0.75, roll: 0.3, fov: 50, cy: 0.5, free: true}],
        [0.45, {at: 'chest', off: [0, 0, 4], h: 128, az: 1.95, el: 0.5, roll: 0.2, fov: 50, cy: 0.5, free: true}, 'fly'],
        [0.86, {at: [0, 0, 18], h: 96, az: 1.2, el: 0.02, roll: -0.08, fov: 46, cy: 0.58, free: true}, 'fly'],
        [1.35, {at: 'handR', off: [1, 0, 8], h: 60, az: 0.5, el: 0.02, roll: -0.16, fov: 42, cy: 0.55, free: true}, 'fly'],
        [1.95, {at: 'head', off: [0, 0, -2], h: 52, az: -0.15, el: -0.03, roll: -0.05, fov: 38, cy: 0.5}, 'fly'],
        [2.45, {at: 'chest', off: [0, 0, 4], h: 104, az: -0.85, el: -0.05, roll: 0.16, fov: 44, cy: 0.54}, 'fly'],
        [2.76, {at: 'chest', off: [0, 0, 8], h: 138, az: -0.95, el: -0.08, roll: 0.2, fov: 46, cy: 0.54}, 'fly'],
        [3.02, {at: 'chest', off: [0, 0, 8], h: 82, az: -0.2, el: -0.28, roll: -0.06, fov: 40, cy: 0.54, cx: 0.56}, 'fly'],
        [4.22, {at: 'chest', off: [0, 0, 5], h: 150, az: 1.5, el: 0.35, roll: 0.22, fov: 44, cy: 0.47, cx: 0.52}, 'cut'],
        [4.52, {at: 'chest', off: [0, 0, 5], h: 94, az: 0.54, el: 0.01, roll: 0.06, fov: 36, cy: 0.46, cx: 0.56}, 'fly'],
        [5.17, {at: 'chest', off: [0, 0, 5], h: 84, az: 0.24, el: -0.1, roll: 0, fov: 34, cy: 0.46, cx: 0.57}, 'fly']
      ],
      light: [[0, {glow: 0}], [2.0, {glow: 0.3}, 'io', 0.5]],
      shake: [[0.86, 12, 0.5], [2.74, 5, 0.3]],
      sfx: [[0.49, 'st-superhero'], [0.82, 'fall'], [0.85, 'fist'], [1.9, 'visor'], [2.44, 'servo'], [2.5, 'rustle'], [2.74, 'launch'], [4.62, 'land'], [4.84, 'glove']],
      fx: [[0.86, 'dust', {at: 'root', n: 22}], [0.86, 'ring', {at: 'root', r1: 80, w: 2}], [0.87, 'sparks', {at: 'handR', n: 16}], [2.74, 'dust', {at: 'feet', n: 14}], [2.74, 'ring', {at: 'root', r1: 55, col: '#ffffff99'}]]
    },
    beats: [
      ['intro', 0, {}],
      ['whoosh', 2.72, {ang: -1.3}],
      ['impact', 3.02, {freeze: 1.2, at: 'handR', ang: -1.2}],
      ['finale', 4.22, {}]
    ]});

  // ================================================================ The Smooth One
  // Moonwalks in from the side, spins, and stops dead up on its toes with a hand at its brim (the Moonwalk, js/moves.js: one crossing of it);
  // then down off its toes, a tip of the helmet, and it stands there rocking its knee
  const TIP = {hips: {drop: 0.9, shift: 1.3, lean: 7, turn: 0}, torso: {bend: -4, lean: -5, puff: 0.4}, head: {nod: 12, tilt: -6, turn: -6}, right: {at: [11.0, 7.4, 32.2], elbow: [1, 0, -0.2], palm: 'back', knuckles: [-0.6, 0.1, 0.8], shrug: 10, hand: 'flat'}, left: 'hip', leftFoot: {at: [0.8, 0], turn: 10}, rightFoot: {at: [1.4, 1.6], turn: 18}, visor: 0.5};
  const EASY = also(TIP, {head: {nod: -5, tilt: 6, turn: 6}, right: {at: [12.0, 1.0, 17.0], palm: 'in', knuckles: [0, 0.2, -1], elbow: [0.9, -0.6, 0], shrug: 0, hand: 'relaxed'}, visor: 0.4});
  film('smoothGlide', {name: 'Smooth: the glide', len: 2.95, base: 'stand', hits: [2.9], move: t => N.sample('moonwalk', 0.5 + t)});
  film('smoothTip', {name: 'Smooth: a tip of the helmet', len: 5, base: 'stand', follow: {head: 0.07},
    keys: [[0, TIP], [0.5, TIP], [0.72, also(EASY, {head: {nod: 4, tilt: 0, turn: 0}, right: {at: [15.4, 5.4, 25.4], knuckles: [0.6, 0.6, 0.2]}}), 'in'], [1.0, EASY, 'out'], [5, EASY]], layers: [alive(0.2)], add: t => { const k = Math.abs(S((t - 1) * PI * 1.1)) * sstep(1, 1.4, t); return {Gk: 0.16 * k, Gp: 0.16 * k, drop: 0.25 * k, nb: 0.07 * k}; }});

  LFCine.add({id: 'smooth', name: 'The Smooth One', short: 'Smooth', rarity: 'epic', unlock: {via: ['case']}, desc: 'Glides in backward. Spins. Stops.',
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 13.5c3.5 2.2 14.5 2.2 18 0"/><path d="M6.5 14.8 7.8 6.2c.2-1 1-1.6 2-1.3l2.2.7 2.2-.7c1-.3 1.8.3 2 1.3l1.3 8.6"/><path d="M7.2 11.2c3 1.2 6.6 1.2 9.6 0"/><path d="M8 19.5h8"/></svg>',
    layers: {stage: {room: true}, burst: {paint: 'burst', par: 0.12, focus: [0.5, 0.42]}},
    len: 4.4, wait: 1, orbit: -0.07,
    tracks: {
      act: [[0, 'smoothGlide'], [4.31, 'smoothTip', {blend: 0}]],
      pos: [[0, {x: 17}], [2.3, {x: 4.6}, 'lin'], [4.3, {x: 4.6}], [4.31, {x: 0}, 'cut']],
      cam: [
        [0, {at: 'feet', off: [0, 0, 5], h: 34, az: 2.2, el: 0.02, roll: 0.16, fov: 40, cy: 0.45, free: true}],
        [0.7, {at: 'feet', off: [0, 0, 9], h: 48, az: 1.5, el: 0.0, roll: 0.1, fov: 44, cy: 0.48, free: true}, 'fly'],
        [1.4, {at: 'chest', off: [0, 0, 2], h: 90, az: 0.85, el: 0.04, roll: -0.1, fov: 44, cy: 0.5}, 'fly'],
        [2.05, {at: 'chest', off: [0, 0, 6], h: 146, az: 0.1, el: 0.2, roll: -0.22, fov: 46, cy: 0.5}, 'fly'],
        [2.55, {at: 'chest', off: [0, 0, 5], h: 116, az: -0.75, el: 0.06, roll: -0.1, fov: 44, cy: 0.5}, 'fly'],
        [2.8, {at: 'chest', off: [0, 0, 4], h: 98, az: -0.85, el: -0.02, roll: 0.02, fov: 42, cy: 0.5}, 'fly'],
        [3.06, {at: 'chest', off: [0, 0, 6], h: 70, az: -0.42, el: -0.14, roll: 0.1, fov: 36, cy: 0.5, cx: 0.52}, 'fly'],
        [4.31, {at: 'chest', off: [0, 0, 5], h: 150, az: 1.6, el: 0.1, roll: 0.22, fov: 44, cy: 0.47, cx: 0.52}, 'cut'],
        [4.61, {at: 'chest', off: [0, 0, 5], h: 94, az: 0.54, el: -0.02, roll: 0.06, fov: 36, cy: 0.46, cx: 0.56}, 'fly'],
        [5.26, {at: 'chest', off: [0, 0, 5], h: 84, az: 0.2, el: -0.06, roll: 0, fov: 34, cy: 0.46, cx: 0.57}, 'fly']
      ],
      light: [[0, {key: 'gold', glow: 0}], [2.9, {glow: 0.25}, 'io', 0.4]],
      sfx: [[0.285, 'st-smooth'], [0.05, 'slide1'], [0.51, 'slide2'], [0.98, 'slide3'], [1.43, 'slide1', {rate: 0.93}], [1.89, 'slide2', {rate: 1.06}],
        [0.43, 'step1', {v: 0.4}], [0.9, 'step3', {v: 0.4}], [1.37, 'step5', {v: 0.4}], [1.83, 'step2', {v: 0.4}], [2.28, 'step4', {v: 0.5}],   // (each boot dragged back, then the other set down)
        [2.56, 'spin'], [2.9, 'squeak'], [4.34, 'land-soft', {v: 0.5}], [5.0, 'rustle']],
      fx: [[2.9, 'ring', {at: 'root', r1: 44, col: '#ffffff88'}], [2.9, 'dust', {at: 'feet', n: 6}]]
    },
    beats: [
      ['intro', 0, {}],
      ['whoosh', 2.4, {ang: 0.15}],
      ['impact', 3.06, {freeze: 1.25, at: 'chest', splat: 22}],
      ['finale', 4.31, {}]
    ]});

  // ================================================================ The Overload
  // Sunk in a crouch, fists by its hips, shaking harder and harder as the light in it climbs and bubbles stream up off its fists; then it all goes
  // off behind, both sides of it, and it is thrown up off the floor, arms flung out (the freeze); it sinks back and hangs just over the floor, humming
  const CHG = {hips: {drop: 3.0, bend: 6}, torso: {bend: 12}, head: {nod: 8}, both: {at: [11.0, 3.4, 20.4], elbow: [0.9, -0.9, 0.1], turn: 60, hand: 'tight', muscle: 0.6}, feet: {at: [2.6, 0], turn: 12}, visor: 0.1};
  const BLOWN = {hips: {drop: 0.2, bend: -4}, torso: {bend: -15, puff: 1}, head: {nod: -8}, both: {at: [16.4, 0.6, 28.4], elbow: [0.8, -0.7, -0.5], palm: 'fwd', hand: 'spread', muscle: 0.8}, feet: {at: [1.8, -0.6], turn: 14, heel: 34}, visor: 1};
  const HANG = {hips: {drop: 0.3}, torso: {bend: -6, puff: 0.9}, head: {nod: -8}, both: {at: [15.2, 2.2, 20.6], elbow: [0.9, -0.7, 0], palm: 'fwd', hand: 'open', muscle: 0.5}, feet: {at: [0.8, 0], turn: 10, heel: 30}, visor: 0.9};
  film('loadUp', {name: 'Overload: it builds', len: 2.6, base: 'stand',
    keys: [[0, CHG], [2.2, also(CHG, {hips: {drop: 4.0}, torso: {bend: 18}, visor: 0.75}), 'in'], [2.6, also(CHG, {hips: {drop: 4.4}, torso: {bend: 22}, head: {nod: 14}, visor: 0.9}), 'io']],
    add: t => { const k = sstep(0, 2.3, t) ** 1.3, s = S(t * 71), r = S(t * 63 + 1); return {sx: 0.24 * s * k, cs: 0.02 * r * k, lu: 0.3 * r * k, ru: 0.3 * s * k, ns: 0.015 * s * k, glow: 0.35 * k * (0.5 + 0.5 * S(t * t * 9))}; }});
  film('loadOff', {name: 'Overload: it goes off', loop: {from: 1.6}, len: 5.6, hits: [0.06], base: 'stand', follow: {head: 0.05, wrists: 0.06},
    keys: [[0, N.sample('loadUp', 2.6)], [0.2, BLOWN, 'out'], [0.6, BLOWN], [1.6, HANG, 'io'], [5.6, HANG]],
    add: t => { const z = 11 * EASE.out(cl(t / 0.45, 0, 1)) - 7.6 * EASE.io(cl((t - 0.6) / 1.0, 0, 1)), b = S((t - 1.6) * PI / 2) * sstep(1.2, 1.6, t); return {z: z + 0.8 * b, glow: 0.2 * b, puff: 0.2 * b, lu: 0.5 * b, ru: 0.5 * b, Fp: 0.1 * b, Gp: -0.1 * b}; }});

  LFCine.add({id: 'overload', name: 'The Overload', short: 'Overload', rarity: 'epic', unlock: {via: ['case']}, desc: 'It builds. It shakes. It goes off.',
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.4"/><path d="M12 2v3.6M12 18.4V22M2 12h3.6M18.4 12H22M4.9 4.9l2.6 2.6M16.5 16.5l2.6 2.6M19.1 4.9l-2.6 2.6M7.5 16.5l-2.6 2.6"/></svg>',
    layers: {stage: {room: true}, burst: {paint: 'burst', par: 0.12, focus: [0.5, 0.4]}},
    len: 4.35, wait: 1, orbit: 0.07,
    tracks: {
      act: [[0, 'loadUp'], [2.6, 'loadOff', {blend: 0}]],
      cam: [
        [0, {at: 'chest', off: [0, 0, 6], h: 158, az: 5.2, el: 0.62, roll: -0.3, fov: 48, cy: 0.5}],
        [0.6, {at: 'chest', off: [0, 0, 5], h: 124, az: 4.1, el: 0.36, roll: -0.22, fov: 46, cy: 0.5}, 'fly'],
        [1.2, {at: 'chest', off: [0, 0, 3], h: 88, az: 2.85, el: 0.12, roll: -0.12, fov: 44, cy: 0.5}, 'fly'],
        [1.8, {at: 'chest', off: [0, 0, 4], h: 62, az: 1.5, el: -0.03, roll: 0.04, fov: 42, cy: 0.5}, 'fly'],
        [2.58, {at: 'head', off: [0, 0, -2], h: 38, az: 0.0, el: -0.04, roll: 0.12, fov: 38, cy: 0.5}, 'fly'],
        [2.6, {at: 'head', off: [0, 0, -2], h: 38, az: 0.0, el: -0.04, roll: 0.12, fov: 38, cy: 0.5}],
        [2.84, {at: 'chest', off: [0, 0, 8], h: 168, az: -0.3, el: -0.02, roll: -0.16, fov: 46, cy: 0.52}, 'out5'],
        [2.98, {at: 'chest', off: [0, 0, 5], h: 92, az: -0.16, el: -0.15, roll: -0.05, fov: 40, cy: 0.52, cx: 0.54}, 'in'],
        [4.28, {at: 'chest', off: [0, 0, 5], h: 150, az: -1.3, el: 0.3, roll: -0.24, fov: 44, cy: 0.47, cx: 0.52}, 'cut'],
        [4.58, {at: 'chest', off: [0, 0, 5], h: 96, az: -0.16, el: -0.01, roll: -0.06, fov: 36, cy: 0.46, cx: 0.56}, 'fly'],
        [5.23, {at: 'chest', off: [0, 0, 5], h: 86, az: 0.2, el: -0.12, roll: 0, fov: 34, cy: 0.46, cx: 0.57}, 'fly']
      ],
      light: [[0, {key: [0.3, 0.6, 0.3], rim: [0.2, 0.7, 0.25], glow: 0}], [2.5, {key: [0.6, 1.4, 0.4], rim: [0.7, 1.8, 0.5], glow: 0.5}, 'in'], [4.28, {rim: 'card', key: [0.5, 0.9, 0.3], glow: 0.2}, 'cut']],
      pulse: [[1.2, {prop: 'rim', col: [0.4, 0.9, 0.2], hz: 7, dur: 1.4}]],
      shake: [[1.5, 2, 0.5], [2.0, 4, 0.6]],
      sfx: [[0.18, 'st-overload'], [2.6, 'charge'], [4.3, 'hover']],   // (it goes off on the music's drop)
      fx: [[0.1, 'bubbles', {at: 'handR', dur: 2.4, rate: 13}], [0.1, 'bubbles', {at: 'handL', dur: 2.4, rate: 13}], [1.4, 'sparks', {at: 'handR', n: 8}], [1.7, 'sparks', {at: 'handL', n: 8}], [2.0, 'ring', {at: 'root', r1: 34, col: '#c6ff5aaa'}], [2.1, 'sparks', {at: 'chest', n: 12}], [2.3, 'ring', {at: 'root', r1: 44, col: '#c6ff5acc'}], [2.62, 'eruption', {at: [-40, 78, 0]}], [2.7, 'eruption', {at: [42, 84, 0]}], [2.62, 'ring', {at: 'root', r1: 90, w: 2.4, col: '#c6ff5aee'}]]
    },
    beats: [
      ['intro', 0, {}],
      ['boom', 2.6, {at: [0, 92, 22], big: 1.1, shake: 10, flash: 0.5, light: [0.6, 1.6, 0.3], fade: 0.3, snd: 'blast'}],
      ['impact', 2.98, {freeze: 1.3, at: 'chest', splat: 30}],
      ['finale', 4.28, {confetti: 50}]
    ]});

  // ================================================================ The Highlight
  // Runs at the camera, plants both feet and goes over backward, slowed right down at the top; lands it and dabs (the freeze); then both palms up:
  // too easy
  const RUN = {T: 0.2, s: 8.4, n: 4, lift: 2.8, swagger: 1, drop: 1.0}, RUN_END = gait(1e9, RUN).y, RUNT = RUN.T * RUN.n;
  film('flipRun', {name: 'Highlight: the run', len: RUNT, base: ['stand', {both: {at: [11.4, 3.2, 21.2], elbow: [0.8, -1, -0.3], hand: 'fist'}, torso: {bend: 14}, head: {nod: -8}, feet: {at: [0.3, 0], turn: 2}, visor: 0.3}], follow: {head: 0.05},
    add: t => { const w = gait(t, RUN), o = {}; for (const k of ['Ff', 'Fu', 'Fp', 'Gf', 'Gu', 'Gp', 'drop', 'sx', 'hs', 'ht', 'cs', 'ct', 'nt']) o[k] = w[k]; return Object.assign(o, {y: w.y - RUN_END, lf: -5 * w.lead, rf: 5 * w.lead, lu: 1.6 * Math.max(0, -w.lead), ru: 1.6 * Math.max(0, w.lead)}); }});
  const LOAD = {hips: {drop: 2.6, bend: 10}, torso: {bend: 16}, head: {nod: -8}, both: {at: [11.6, -6, 17], elbow: [0.5, -1, 0], hand: 'fist'}, feet: {at: [1.0, 0], turn: 8}, visor: 0.4};
  const UPGO = {torso: {bend: -8}, head: {nod: -10}, both: {at: [12.8, 4.4, 33.0], elbow: [0.9, -0.2, -0.6], palm: 'fwd', hand: 'open'}, feet: {at: [1.0, 0], turn: 8}, visor: 0.5}, BALL = {torso: {bend: 22}, head: {nod: 16}, both: {at: [12.6, 6.6, 20.4], elbow: [1, -0.2, 0], palm: 'in', hand: 'cup'}, feet: {at: [1.0, 0], turn: 8}, visor: 0.7};
  const DAB = {hips: {drop: 1.6, shift: 1.2, lean: 5, bend: 3}, torso: {bend: -3, lean: 13, turn: 2}, head: {nod: 25, turn: 16, tilt: 14}, left: {at: [4.4, 11.1, 29.4], elbow: [1, 0.5, 0.2], palm: 'down', knuckles: [-0.8, 0.2, 0.6], shrug: 14, reach: 16, hand: 'flat'}, right: {at: [16.0, 1.4, 32.6], elbow: [0.4, -0.6, -0.8], palm: 'fwd', knuckles: [0.8, 0, 0.6], hand: 'flat'}, feet: {at: [2.0, 0], turn: 8}, visor: 0.5};
  const SOWHAT = {hips: {drop: 0.8, shift: 1.2, lean: 6}, torso: {bend: -5, lean: -6, puff: 0.5}, head: {nod: -5, tilt: 11, turn: -6}, both: {at: [13.6, 5.4, 21.6], elbow: [0.9, -0.6, -0.5], palm: 'up', knuckles: [0.8, 0.5, 0.1], shrug: 8, hand: 'open'}, feet: {at: [2.0, 0], turn: 8}, visor: 0.45};
  film('flipOver', {name: 'Highlight: over and dab', len: 6, hits: [1.02, 1.3], base: 'stand', follow: {head: 0.05, wrists: 0.05},
    keys: [[0, N.sample('flipRun', RUNT)], [0.16, LOAD, 'io'], [0.2, LOAD], [0.34, UPGO, 'out'], [0.56, BALL, 'io'], [0.78, BALL], [1.0, also(LOAD, {hips: {drop: 0.6, bend: 0}, torso: {bend: 2}, head: {nod: 0}, both: {at: [14.4, 4.4, 23], elbow: [0.8, -0.6, -0.6], palm: 'down', hand: 'open'}, feet: {at: [2.0, 0], turn: 8}}), 'io'], [1.14, also(DAB, {hips: {drop: 2.0, shift: 0, lean: 0}, torso: {bend: -2, lean: 0}, head: {nod: 0, turn: 0, tilt: 0}, both: {at: [13.4, 5.4, 24.0], elbow: [0.8, -0.5, -0.8], palm: 'fwd', hand: 'open'}}), 'io'], [1.32, DAB, 'in'], [1.8, DAB, 'settle'], [2.1, SOWHAT, 'io'], [6, SOWHAT]],
    jumps: [[0.22, 0.78, 14, {crouch: 0, land: 1.6, tuck: 0.3, flip: -1}]], layers: [alive(2.1)], add: t => ({lu: 0.5 * bump(t, 2.6, 0.5, 0.15), ru: 0.5 * bump(t, 2.6, 0.5, 0.15), lcu: 0.2 * bump(t, 2.6, 0.5, 0.15), rcu: 0.2 * bump(t, 2.6, 0.5, 0.15), nt: 0.12 * S((t - 2.2) * 1.3) * sstep(2.2, 3, t)})});

  LFCine.add({id: 'highlight', name: 'The Highlight', short: 'Highlight', rarity: 'rare', unlock: {via: ['case']}, desc: 'Runs. Flips. Dabs.',
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.5 12a7.5 7.5 0 1 1-2.6-5.7"/><path d="M19.8 2.8v4.4h-4.4"/><path d="M10.2 9v6l5-3z"/></svg>',
    layers: {stage: {room: true}, burst: {paint: 'burst', par: 0.12, focus: [0.5, 0.42]}},
    len: 4.5, wait: 1, orbit: -0.07,
    tracks: {
      act: [[0, 'flipRun', {speed: 0.02}], [0.3, 'flipRun', {blend: 0}], [0.3 + RUNT, 'flipOver', {blend: 0}]],
      time: [[1.5, 0.28, 0.12], [2.25, 1, 0.12]],
      cam: [
        [0, {at: [0, 0, 20], h: 48, az: -0.75, el: 0.0, roll: -0.24, fov: 50, cy: 0.54, free: true}],
        [0.55, {at: [0, 0, 20], h: 62, az: -0.2, el: -0.03, roll: -0.12, fov: 50, cy: 0.54, free: true}, 'fly'],
        [1.1, {at: [0, 0, 22], h: 84, az: 0.5, el: -0.05, roll: 0.08, fov: 48, cy: 0.54}, 'fly'],
        [1.5, {at: 'pelvis', off: [0, 0, 3], h: 120, az: 1.5, el: -0.02, roll: 0.16, fov: 46, cy: 0.5}, 'fly'],
        [1.95, {at: 'pelvis', off: [0, 0, 3], h: 112, az: 3.1, el: 0.08, roll: 0.06, fov: 46, cy: 0.5}, 'fly'],
        [2.4, {at: [0, 0, 28], h: 116, az: 4.75, el: 0.12, roll: -0.14, fov: 46, cy: 0.5}, 'fly'],
        [2.75, {at: 'chest', off: [0, 0, 5], h: 124, az: 5.75, el: 0.0, roll: -0.16, fov: 44, cy: 0.5}, 'fly'],
        [3.02, {at: 'chest', off: [0, 0, 5], h: 80, az: 6.223, el: -0.14, roll: 0.06, fov: 38, cy: 0.5, cx: 0.48}, 'fly'],
        [4.32, {at: 'chest', off: [0, 0, 5], h: 150, az: 1.6, el: 0.2, roll: 0.22, fov: 44, cy: 0.47, cx: 0.52}, 'cut'],
        [4.62, {at: 'chest', off: [0, 0, 5], h: 94, az: 0.54, el: -0.01, roll: 0.06, fov: 36, cy: 0.46, cx: 0.56}, 'fly'],
        [5.27, {at: 'chest', off: [0, 0, 5], h: 84, az: 0.2, el: -0.08, roll: 0, fov: 34, cy: 0.46, cx: 0.57}, 'fly']
      ],
      light: [[0, {key: 'gold', glow: 0}], [1.5, {glow: 0.3}, 'io', 0.4]],
      shake: [[2.68, 7, 0.4]],
      sfx: [[0.21, 'st-highlight'], [1.33, 'jump'], [1.9, 'flip'], [2.66, 'land'], [2.93, 'swish1'], [4.88, 'rustle']],   // (its music goes dull while the flip is in slow motion)
      fx: [[1.33, 'dust', {at: 'feet', n: 12}], [1.33, 'ring', {at: 'root', r1: 40, col: '#ffffff88'}], [2.68, 'dust', {at: 'feet', n: 18}], [2.68, 'ring', {at: 'root', r1: 60}]]
    },
    beats: [
      ['intro', 0, {}],
      ['steps', 0.3, {times: [0.25, 0.45, 0.65, 0.8], run: true}],
      ['whoosh', 2.3, {ang: 0.5}],
      ['impact', 3.02, {freeze: 1.3, at: 'handR'}],
      ['finale', 4.32, {}]
    ]});
})();
