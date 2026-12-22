// The victory cinematics (js/cine.js plays them; CINEMATICS_GUIDE.md explains every field). Each is data: its moves (clips
// on the one rig, as any other: ANIMATION_GUIDE.md), its camera, its clocks, its backdrops, its effects and sounds.
// Built from what makes a fighting game's victory shots land (the guide's section 1): a moving camera close on the robot
// during the action, one hit where the picture freezes into a comic panel with the name slammed on, then the pose held, alive.
// The camera is one unbroken flight: in close from behind or the side, right round the robot and far out on a tilt, then a rush in as the
// picture is taken ('fly' keys; the owner, 2026-12-21: "more dramatic swooping"). After the picture the same shot carries on, with no cut ('stay', then
// 'glide'; the owner, the same day), and eases off until the whole robot is in it.
// Each has its own short piece of music, which ends on that hit; its boots, arms and explosions are heard too; the held pose is
// silent but for the robot (the owner, 2026-12-21). The sounds' names are tools/sfx/victory.mjs's, where the music is lined up with the film:
// move a freeze here and it has to move there too (M), and the file be made again.
//
//   showoff  The Showoff: strolls in, the camera coming round from behind it, points at you, and snaps into the hero pose
//   eureka   The Experiment Gone Right: shakes a glass flask, tosses it over its shoulder; it erupts; the camera swings round and
//            back to show it, then rushes in on the robot's leap for joy
//   punk     The Punk: a red electric guitar (a real one: js/cine-props.js) in the basement, three swoops cut together on the beat, tags sprayed on the wall, a windmill, a jump into
//            a power stance
//   chill    The Unbothered: checks its nails while the lab blows up behind it; one lazy thumbs up
//   superhero  The Superhero: drops in from above onto a knee and a fist, then shoots up off the floor, a fist to the sky
//   smooth   The Smooth One: moonwalks in from the side, spins, stops dead on its toes; a tip of the helmet
//   overload The Overload: the lab's energy pours into it as it crouches, shaking; it goes off out of its own chest and lifts it off the floor, hanging in the air
//   highlight  The Highlight: runs at the camera, a backflip (worked out as a body does one), the camera on its face all the way over in slow motion, lands it and dabs
//   ninja    The Ninja: drops into a low stance, punches, kicks, and leaps into a turning kick that hangs in the air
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
  // A stroll toward the camera, in no hurry (the owner, 2026-12-21: "confidently just like strolling in", the quick strut before it was "a waddle"):
  // five long slow steps, heel first. What waddles is short quick steps and a body that rocks from side to side, so this one hardly rocks: the hips turn with
  // the leg going forward, the shoulders the other way, the arms swing loose from them a little late, and the head stays level, looking ahead.
  // (Then, 2026-12-22, the owner: "the walk is still unnatural": it walked bent at the knees, its arms out like a monkey's. Now it is tall, its strides long,
  // its knees come up, and its arms hang loose by its sides, swinging a little.)
  // It ends standing where the next move starts (the walk's own distance taken off)
  const STROLL = {T: 0.45, s: 15.6, n: 5, lift: 3.0, swagger: 0.55, drop: 0.2}, STROLL_END = gait(1e9, STROLL).y, STROLLT = STROLL.T * STROLL.n;
  film('showStroll', {name: 'Showoff: stroll', len: 2.4, base: ['stand', {hips: {bend: 3}, both: {at: [11.3, 0.4, 14.6], elbow: [0.35, -1, 0], hand: 'loose'}, torso: {bend: 1, puff: 0.8}, head: {nod: -4}, feet: {at: [-2.7, 0], turn: -7}, visor: 0.3}], follow: {wrists: 0.07},
    add: t => {
      const w = gait(t, STROLL), k = w.lead, a = gait(Math.max(0, t - 0.06), STROLL).lead, o = {}; for (const n of ['Ff', 'Fu', 'Fp', 'Gf', 'Gu', 'Gp', 'drop', 'sx']) o[n] = w[n];
      const arm = v => ({f: 0.6 * Math.abs(v) + 5.6 * v, u: 0.3 * Math.abs(v) + (v > 0 ? 2.0 * v * v : 0.9 * v * v), o: v > 0 ? -0.9 * v * v : 0.4 * v * v}), L = arm(-a), R = arm(a);      // (forward further than back, the elbow closing on the way up)
      return Object.assign(o, {y: w.y - STROLL_END, ht: -0.16 * k, ct: 0.30 * a, nt: -0.14 * a, hs: 0.03 * w.side, cs: -0.03 * w.side, nb: 0.03 * Math.abs(w.side), lf: L.f, lu: L.u, lo: L.o, rf: R.f, ru: R.u, ro: R.o});
    }});
  // the poses, out of its last step: the right hand drawn back, then thrown out pointing straight down the lens; then the arm shoots up, index to the
  // sky, the left fist on its hip, its hip popped: the hero pose, held
  const POINT = {hips: {drop: 1.1, turn: 10, fwd: 0.6, bend: 3}, torso: {bend: 3, turn: 14, lean: -6, puff: 0.4}, head: {turn: -27, tilt: 7, nod: -3}, right: {at: [13.6, 8.6, 27.8], elbow: [1, -0.4, -0.8], palm: 'down', knuckles: [0.7, 0.72, 0.12], hand: 'point'}, left: 'hip', leftFoot: {at: [1.6, -0.8], turn: 14}, rightFoot: {at: [1.3, 1.8], turn: 4}, visor: 0.45};
  const HERO = {hips: {drop: 1.0, shift: 1.5, lean: 8, turn: 4, bend: -2}, torso: {bend: -10, lean: -4, turn: 6, puff: 0.9}, head: {nod: -15, turn: -8, tilt: -6}, right: {at: [14.0, 1.8, 33.6], elbow: [1, -0.1, -0.7], turn: 5, hand: 'point'}, left: 'hip', leftFoot: {at: [1.0, 0], turn: 8}, rightFoot: {at: [2.4, 1.4], turn: 24}, visor: 0.55};   // (the arm out past the big head, so it reads)
  const DRAWN = {hips: {drop: 1.5, turn: -10, bend: 3}, torso: {bend: 1, turn: -20, puff: 0.5}, head: {turn: 14, nod: -2}, right: {at: [11.6, -2.6, 20.4], elbow: [0.6, -1, 0.1], hand: 'point'}, left: {at: [13.8, -0.4, 18.4], elbow: [1, -0.8, 0], hand: 'loose'}, leftFoot: {at: [0.6, -0.4], turn: 8}, rightFoot: {at: [0.4, 1.4], turn: 2}, visor: 0.4};
  film('showHero', {name: 'Showoff: the point', len: 4, hits: [0.9], base: 'stand', follow: {head: 0.05, wrists: 0.05},
    keys: [[0, Object.assign({}, N.sample('showStroll', STROLLT), {y: 0})], [0.18, DRAWN, 'out'], [0.38, POINT, 'back'], [0.74, POINT], [0.9, also(POINT, {hips: {drop: 2.2, turn: -4, fwd: 0.2, bend: 8}, torso: {bend: 14, turn: -6, lean: 0}, head: {turn: 0, nod: 8, tilt: 0}, right: {at: [10.8, 5.8, 19.6], elbow: [0.7, -0.8, -0.3], hand: 'point'}}), 'io'], [1.06, also(HERO, {hips: {drop: 0.2, shift: 1.2, lean: 6, turn: 4, bend: -4}, torso: {bend: -15, lean: -4, turn: 6, puff: 1}}), 'out'], [1.32, HERO, 'io'], [4, HERO]],
    layers: [alive(1.25), ['sway', {k: 0.4, from: 1.35}]],
    add: t => ({rf: 0.5 * S((t - 0.38) * 14) * (t > 0.38 ? Math.exp(-(t - 0.38) * 6) : 0)})});

  LFCine.add({id: 'showoff', name: 'The Showoff', short: 'Showoff', rarity: 'common', unlock: {starter: true}, desc: 'Strolls in. Points.',
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.8l2.6 5.5 6 .7-4.5 4.1 1.3 5.9L12 16.1 6.6 19l1.3-5.9-4.5-4.1 6-.7z"/></svg>',
    layers: {stage: {room: true}, burst: {paint: 'burst', par: 0.12, focus: [0.5, 0.4]}},
    len: 4.5, wait: 1, orbit: 0.07,
    tracks: {
      act: [[0, 'showStroll'], [STROLLT, 'showHero', {blend: 0}]],
      cam: [
        [0, {at: 'pelvis', off: [0, 0, 4], h: 60, az: 2.6, el: 0.0, roll: -0.18, fov: 46, cy: 0.56, free: true}],
        [0.6, {at: 'pelvis', off: [0, 0, 5], h: 68, az: 1.75, el: -0.04, roll: -0.12, fov: 44, cy: 0.54, free: true}, 'fly'],
        [1.25, {at: 'chest', off: [0, 0, 3], h: 82, az: 0.8, el: -0.06, roll: 0.1, fov: 44, cy: 0.5}, 'fly'],
        [2.0, {at: 'chest', off: [0, 0, 6], h: 142, az: 0.05, el: 0.12, roll: 0.2, fov: 46, cy: 0.5}, 'fly'],
        [2.6, {at: 'chest', off: [0, 0, 4], h: 104, az: -0.45, el: -0.02, roll: 0.1, fov: 44, cy: 0.5}, 'fly'],
        [2.98, {at: 'chest', off: [0, 0, 4], h: 104, az: -0.62, el: -0.08, roll: -0.04, fov: 42, cy: 0.5}, 'fly'],
        [3.32, {at: 'chest', off: [0, 0, 7], h: 82, az: -0.3, el: -0.22, roll: 0.05, fov: 38, cy: 0.5, cx: 0.57}, 'fly'],
        [4.47, {}, 'stay'],
        [5.62, {at: 'chest', off: [0, 0, 5], h: 84, az: -0.12, el: -0.13, fov: 36, cy: 0.46, cx: 0.56}, 'glide']
      ],
      light: [[0, {key: 'gold', glow: 0}], [2.5, {glow: 0.25}, 'io', 0.6]],
      sfx: [[0.3, 'st-showoff'], [2.58, 'swish1'], [3.18, 'swish2']]
    },
    beats: [
      ['intro', 0, {}],
      ['steps', 0, {times: [1, 2, 3, 4, 5].map(i => i * STROLL.T)}],
      ['whoosh', 2.52, {ang: -0.2}],
      ['impact', 3.32, {freeze: 1.15, at: 'chest'}],
      ['finale', 4.47, {}]
    ]});

  // ================================================================ The Experiment Gone Right
  // shaking a flask in front of its visor, its other hand under it; holds it up to peek
  const SQUAT = {hips: {drop: 1.8, bend: 4}, torso: {bend: 8}, feet: {at: [1.6, 0], turn: 14}};
  // the flask (js/cine-props.js) is held by its neck, in the fist: along the way its thumb points, a little out from the palm
  const GRIP = (() => { const A = LFRig.ARM.R, g = LFRig.AT.R.grip; return {size: 5.3, pin: [0, 0, 0.76], at: g.map((v, i) => v + A.p[i] * 0.9 + A.d[i] * 0.2), neck: A.f, front: A.d}; })();
  const FLASK = {at: [2.6, 8.7, 26.4], elbow: [1, -0.1, -0.6], palm: 'in', knuckles: [-0.25, 1, 0], hand: 'grip'}, UNDER = {at: [3.4, 7.6, 17.7], elbow: [1, 0, -0.2], palm: 'up', hand: 'cup'};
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
    props: [{kind: 'flask', on: 'handR', seat: GRIP, to: 1.62, toss: {to: [6, 88, 2], dur: 0.4, g: 560, spin: 2.6}, slosh: t => { const k = t < 1 ? 1 : Math.exp(-(t - 1) * 3.2); return [0.34 * k * S(t * 31 - 1.1), 0.22 * k * S(t * 31 + 0.6)]; }}],
    tracks: {
      act: [[0, 'labShake'], [1.4, 'labToss', {blend: 0.1}]],
      cam: [
        [0, {at: 'handR', off: [0, 0, 2], h: 40, az: 1.75, el: 0.3, roll: 0.2, fov: 40, cy: 0.5, cx: 0.34, free: true}],
        [0.6, {at: 'handR', off: [0, 0, 3], h: 36, az: 0.85, el: 0.12, roll: 0.06, fov: 38, cy: 0.5, cx: 0.4, free: true}, 'fly'],
        [1.2, {at: 'chest', off: [0, 0, 5], h: 60, az: 0.05, el: 0.0, roll: -0.12, fov: 38, cy: 0.5}, 'fly'],
        [1.75, {at: 'chest', off: [-4, 14, 10], h: 102, az: -0.5, el: 0.03, roll: -0.18, fov: 42, cy: 0.5}, 'fly'],
        [2.08, {at: 'chest', off: [0, 20, 8], h: 132, az: -0.62, el: 0.02, roll: -0.1, fov: 44, cy: 0.5}, 'fly'],
        [2.5, {at: [0, 45, 50], h: 186, az: -0.12, el: 0.13, roll: 0.1, fov: 46, cy: 0.5}, 'fly'],
        [2.84, {at: [0, 34, 46], h: 160, az: 0.18, el: 0.06, roll: 0.14, fov: 44, cy: 0.5}, 'fly'],
        [3.12, {at: 'chest', off: [0, 0, 8], h: 74, az: -0.14, el: -0.28, roll: -0.08, fov: 38, cy: 0.52, cx: 0.55}, 'fly'],
        [4.22, {}, 'stay'],
        [5.37, {at: 'chest', off: [0, 0, 5], h: 86, az: -0.32, el: -0.15, fov: 36, cy: 0.46, cx: 0.55}, 'glide']
      ],
      light: [[0, {key: [0.5, 0.75, 0.3], glow: 0}], [2.02, {rim: [0.6, 1.6, 0.35], key: [0.5, 1.5, 0.3], keyDir: [0, 0.55, -0.83], dim: 0}, 'cut'], [3.1, {rim: 'card', key: [0.5, 0.9, 0.3], keyDir: null}, 'io', 0.5]],
      pulse: [[2.02, {prop: 'rim', col: [0.4, 0.6, 0.1], hz: 6, dur: 1.0}]],
      sfx: [[0, 'shake'], [0.12, 'st-eureka'], [1.57, 'toss'], [1.83, 'pat'], [1.98, 'smash'], [2.32, 'land-soft'], [2.92, 'jump'], [4.82, 'land'], [5.0, 'step2', {v: 0.6}], [5.15, 'step3', {v: 0.6}]],
      fx: [[0.1, 'bubbles', {at: 'handR', dur: 1.5, rate: 12}], [2.02, 'eruption', {at: [4, 88, 0]}], [2.32, 'eruption', {at: [-14, 96, 0]}], [2.6, 'bubbles', {at: [0, 90, 20], dur: 1.2, rate: 20, col: '#ff8ae6'}]]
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
  // its guitar (js/cine-props.js) hangs in front of its belly, fixed to its chest as its hands are, so they stay where they are put on it however it moves. Where they go
  // is said on the guitar itself: x across it (- the top edge as it is held), y out of its strings (- toward you), z along it (+ up the neck)
  const AXE = {size: 16.7, pin: [0, -0.056, -0.40], at: [-4.0, -6.65, 21.5], neck: [1, 0, 0.57], front: [-0.6, -1, 0.31]}, AXM = LFProps.seat(AXE), GLOVE = 3.7;      // (GLOVE: from the middle of its strumming glove to the ends of its fingers, which brush the strings)
  const onAxe = (side, x, out, z) => { const p = LFProps.to(AXM, [x, -0.056 - out / AXE.size, z]); return [side * (p[0] - 1.05), -0.2 - p[1], p[2]]; };      // (out: units in front of the strings)
  const FRETS = {at: onAxe(1, 0.08, -0.9, 0.24), elbow: [0.6, -0.3, -1], palm: [-0.2, -0.5, 1], knuckles: [-0.3, 1, 0.3], hand: 'grip'}, PICK = {elbow: [1, -0.26, 1], palm: 'back', knuckles: [-1, 0.5, -1], reach: 18, shrug: 6.5, hand: {fc: -0.4, th: -0.05}}      // (measured: every point of its glove and sleeve in front of the guitar, none of it in the wood, and the arm long enough: tests/victory-cinematic);
  const strum = (x, out = GLOVE, z = -0.40) => onAxe(-1, x, out, z), S0 = strum(0), STRUM = Object.assign({at: S0}, PICK), off = q => ({ro: q[0] - S0[0], rf: q[1] - S0[1], ru: q[2] - S0[2]});      // (off: from the strings, to add to a pose that has its hand there)
  const STANCE = {hips: {drop: 2.2, bend: 2}, torso: {turn: 9, bend: 5}, left: FRETS, right: STRUM, feet: {at: [2.8, 0], turn: 18}, visor: 0.3};
  // the riff: a wide stance, the left hand on the neck, sliding along it on each bar, the right strumming eighths across the strings, always in front of
  // them, a little further out on its way back up; headbanging on every beat, knees pumping
  film('punkRiff', {name: 'Punk: riff', loop: true, len: B * 8, base: 'stand', follow: {head: 0.04}, keys: [[0, STANCE], [B * 8, STANCE]],
    add: t => {
      const n = t / B, bang = beat(n % 1), a = n * PI * 4, x = -0.03 - 0.10 * C(a), side = S(n * PI), f = 0.05 * S(n * PI * 0.5), N = onAxe(1, 0.08, -0.9, 0.24 + f), N0 = FRETS.at;   // (x: its strumming hand across the strings, twice a beat: down on the beat)
      return Object.assign(off(strum(x, GLOVE + 0.5 * Math.max(0, -S(a)))), {lo: N[0] - N0[0], lf: N[1] - N0[1], lu: N[2] - N0[2], drop: 0.8 * bang, cb: 0.16 * bang, nb: 0.1 + 0.3 * bang - 0.12 * (1 - bang), hb: 0.05 * bang, sx: 0.7 * side, hs: 0.05 * side, cs: -0.06 * side, ns: 0.06 * side, glow: 0.45 * bang, rwb: 0.22 * C(a), Gp: 0.22 * Math.max(0, side), Fp: 0.22 * Math.max(0, -side)});
    }});
  // the windmill: the strumming arm thrown right round, once a beat: over the top beside its helmet, down in front, across the strings, off them and out over the
  // top edge of the guitar, and up again. (Its arms are too short to go round the end of it.) The way is a closed curve through these places: when in the round, where (out, forward, up)
  const WHEEL = [[0, S0], [0.08, strum(0.09, GLOVE + 0.4, -0.43)], [0.20, [9.4, 9.2, 26.0]], [0.36, [13.8, 5.0, 27.6]], [0.52, [15.0, 1.6, 31.4]], [0.68, [13.4, 3.0, 34.6]], [0.82, [10.4, 7.8, 31.0]], [0.93, strum(-0.24, GLOVE + 1.0, -0.40)]];
  const wheel = u => { u = ((u % 1) + 1) % 1; const n = WHEEL.length, at = i => { const k = Math.floor(i / n), w = WHEEL[i - k * n]; return [w[0] + k, w[1]]; }; let i = 0; while (i < n && at(i + 1)[0] <= u) i++;
    const [a, b, c, d] = [-1, 0, 1, 2].map(j => at(i + j)), h = c[0] - b[0], k = (u - b[0]) / h; return [0, 1, 2].map(j => { const m0 = (c[1][j] - a[1][j]) / (c[0] - a[0]) * h, m1 = (d[1][j] - b[1][j]) / (d[0] - b[0]) * h; return b[1][j] * (1 + 2 * k) * (1 - k) ** 2 + m0 * k * (1 - k) ** 2 + c[1][j] * k * k * (3 - 2 * k) + m1 * k * k * (k - 1); }); };
  const SWING = also(STANCE, {torso: {turn: 12, bend: -2}, head: {nod: -10}, right: STRUM});
  film('punkMill', {name: 'Punk: windmill', loop: true, len: B * 2, base: 'stand', follow: {head: 0.05}, keys: [[0, SWING], [B * 2, SWING]],
    add: (u, o, t) => {
      const w = t / B - 0.5, q = wheel(w), k = sstep(0, 0.1, t), on = Math.max(0, 1 - Math.hypot(...q.map((v, i) => v - S0[i])) / 7), bang = beat(((w % 1) + 1) % 1);   // (it crosses the strings on the half beat: 2.2 and 2.6 s into the film)
      return Object.assign(off(q.map((v, i) => S0[i] + (v - S0[i]) * k)), {rqw: -k * (1 - on), rkw: -k * (1 - on), rpw: -0.75 * k * (1 - on), rfc: 0.75 * k * (1 - on), rcf: -0.25 * k * (1 - on), cs: -0.05 * S(w * PI * 2) * k, ct: 0.08 * S(w * PI * 2) * k, drop: 0.6 * bang, nb: 0.3 * bang, cb: 0.08 * bang, glow: 0.2 + 0.5 * bang});
    }});
  // the jump and the landing, its guitar with it: a crouch, up with the fist raised and the knees tucked, down hard into a deep, wide power stance with the last
  // chord struck as it lands, head down; then the fist that struck it flies up and its head snaps back (the freeze lands there), nodding on the beat
  const AFTER = also(STRUM, {at: strum(0.09, GLOVE + 0.4, -0.43)}), WOUND = {at: wheel(0.5), elbow: [1, -0.1, -0.4], hand: 'fist'};      // (WOUND: up where the windmill leaves it)
  const POWER = {hips: {drop: 4.2, bend: 8, turn: 6}, torso: {bend: 9, turn: 4, puff: 0.6}, head: {nod: 20}, right: AFTER, left: FRETS, feet: {at: [3.4, 0], turn: 26}, visor: 0.3}, FIST = {at: [12.9, 2.4, 31.4], elbow: [1, -0.1, -0.6], turn: 5, shrug: 4, reach: 0, hand: 'tight'};
  const SNAP = also(POWER, {torso: {bend: -5, turn: 4, puff: 1}, head: {nod: -13, turn: -7, tilt: 8}, right: FIST, visor: 0.95});
  film('punkLand', {name: 'Punk: power stance', len: 4, hits: [0.46, 0.7], base: 'stand', follow: {head: 0.04},
    keys: [[0, also(STANCE, {right: WOUND})], [0.12, also(STANCE, {hips: {drop: 3.4, bend: 7}, torso: {bend: 8, turn: 0}, head: {nod: 8}, right: {at: [15.0, 0.4, 27.6], elbow: [1, -0.4, -0.4], hand: 'fist'}}), 'out'],
      [0.3, {hips: {drop: 0.6}, torso: {bend: -7}, head: {nod: -9}, right: {at: [13.2, 2.4, 34], elbow: [1, 0, -0.5], hand: 'tight'}, left: FRETS, feet: {at: [2.4, 0], turn: 18}, visor: 0.5}, 'out'], [0.39, {hips: {drop: 1.6}, torso: {bend: 0}, head: {nod: 4}, right: {at: [10.2, 8.2, 30.0], elbow: [1, -0.1, 0.4], hand: 'fist'}, left: FRETS, feet: {at: [2.9, 0], turn: 22}, visor: 0.4}, 'soft'],
      [0.455, also(POWER, {hips: {drop: 4.6, bend: 10}, right: STRUM}), 'in'], [0.51, POWER, 'out'], [0.54, POWER], [0.72, SNAP, 'swing'], [4, SNAP]],
    jumps: [[0.12, 0.33, 6.5, {crouch: 0, land: 0.8, tuck: 0.35}]],
    add: t => { if (t < 0.7) return {}; const k = sstep(0.95, 1.2, t), nod = beat(((t - 0.7) % B) / B) * k; return {nb: 0.12 * nod, ru: 0.8 * nod, drop: 0.3 * nod, cb: 0.03 * nod, glow: 0.3 * nod - 0.25 * k}; }});

  LFCine.add({id: 'punk', name: 'The Punk', short: 'Punk', rarity: 'epic', unlock: {via: ['case']}, desc: 'A guitar, hard cuts, a power stance.',
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.2 2 4.5 13.6h6.6L10 22l9.5-12.4h-6.8z"/></svg>',
    room: {wall: 62, paint: 'graffiti'}, layers: {stage: {room: true}, burst: {paint: 'burst', ink: true, par: 0.1, focus: [0.5, 0.42]}},
    len: 4.55, wait: 1, orbit: 0.07, word: 'ROCKS',
    props: [{kind: 'guitar', on: 'chest', seat: AXE}],
    tracks: {
      act: [[0, 'punkRiff'], [2.0, 'punkMill', {blend: 0.08}], [2.8, 'punkLand', {blend: 0.06}]],
      cam: [
        [0, {at: 'pelvis', off: [0, -4, 2], h: 40, az: 1.25, el: -0.04, roll: 0.34, fov: 48, cy: 0.52, free: true}],
        [0.4, {at: 'chest', off: [0, 0, 0], h: 60, az: 0.55, el: -0.16, roll: 0.24, fov: 46, cy: 0.5}, 'fly'],
        [0.8, {at: 'chest', off: [0, 0, 4], h: 112, az: -0.3, el: -0.1, roll: -0.05, fov: 46, cy: 0.5}, 'fly'],
        [0.8, {at: 'chest', off: [-3, -5, 0], h: 40, az: -1.2, el: 0.14, roll: -0.32, fov: 42, cy: 0.52, free: true}, 'cut'],
        [1.2, {at: 'chest', off: [0, 0, 4], h: 58, az: -0.45, el: 0.2, roll: -0.12, fov: 42, cy: 0.48}, 'fly'],
        [1.6, {at: 'chest', off: [0, 0, 2], h: 108, az: 0.55, el: 0.34, roll: 0.22, fov: 46, cy: 0.5}, 'fly'],
        [1.6, {at: 'chest', off: [1, -5, -1], h: 42, az: 1.12, el: 0.16, roll: 0.3, fov: 44, cy: 0.52, free: true}, 'cut'],
        [2.0, {at: 'chest', off: [0, 0, 3], h: 64, az: 0.6, el: -0.2, roll: 0.2, fov: 46, cy: 0.5}, 'fly'],
        [2.45, {at: 'chest', off: [0, 0, 4], h: 96, az: -0.25, el: -0.24, roll: -0.2, fov: 46, cy: 0.5}, 'fly'],
        [2.95, {at: 'chest', off: [0, 0, 4], h: 134, az: -0.75, el: -0.1, roll: -0.3, fov: 46, cy: 0.5}, 'fly'],
        [3.24, {at: 'chest', off: [0, 0, 3], h: 118, az: -0.6, el: -0.16, roll: -0.16, fov: 44, cy: 0.5}, 'fly'],
        [3.48, {at: 'chest', off: [0, 0, 6], h: 72, az: -0.26, el: -0.28, roll: 0.12, fov: 40, cy: 0.52, cx: 0.55}, 'fly'],
        [4.52, {}, 'stay'],
        [5.67, {at: 'chest', off: [0, 0, 5], h: 86, az: -0.08, el: -0.17, fov: 36, cy: 0.46, cx: 0.55}, 'glide']
      ],
      light: [[0, {rim: [1.4, 0.25, 1.1], key: [0.7, 0.2, 0.6], dim: 0}], [0.8, {rim: [0.35, 1.4, 0.45], key: [0.3, 0.8, 0.3]}, 'cut'], [1.2, {rim: [0.3, 0.8, 1.5], key: [0.2, 0.5, 0.9]}, 'cut'],
        [1.6, {rim: [1.5, 0.9, 0.2], key: [0.8, 0.5, 0.1]}, 'cut'], [2.0, {rim: [1.4, 0.25, 1.1], key: [0.7, 0.2, 0.6]}, 'cut']],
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
    len: 4.3, wait: 1, orbit: -0.07,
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
        [4.27, {}, 'stay'],
        [5.42, {at: 'chest', off: [0, 0, 5], h: 84, az: -0.28, el: -0.06, fov: 36, cy: 0.46, cx: 0.55}, 'glide']
      ],
      light: [[0, {key: [0.6, 0.35, 0.2], glow: 0}]],
      pulse: [[2.02, {prop: 'room', col: [9, 0.3, 0.15], hz: 1.3, dur: 30}], [2.02, {prop: 'rim', col: [0.9, 0.05, 0.02], hz: 1.3, dur: 30}]],
      sfx: [[0.12, 'st-chill'], [1.25, 'uhoh'], [1.36, 'buff'], [2.1, 'alarm'], [2.16, 'yawn'], [3.05, 'swish1', {v: 0.7}], [5.1, 'rustle']],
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
    len: 4.45, wait: 1, orbit: 0.07,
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
        [4.22, {}, 'stay'],
        [5.37, {at: 'chest', off: [0, 0, 5], h: 86, az: 0.0, el: -0.14, fov: 36, cy: 0.46, cx: 0.56}, 'glide']
      ],
      light: [[0, {glow: 0}], [2.0, {glow: 0.3}, 'io', 0.5]],
      shake: [[0.86, 12, 0.5], [2.74, 5, 0.3]],
      sfx: [[0.49, 'st-superhero'], [0.82, 'fall'], [0.85, 'fist'], [1.9, 'visor'], [2.44, 'servo'], [2.5, 'rustle'], [2.74, 'launch'], [4.74, 'land'], [4.96, 'glove']],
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
  const TIP = {hips: {drop: 0.9, shift: 1.3, lean: 7, turn: 0}, torso: {bend: -4, lean: -5, puff: 0.4}, head: {nod: 12, tilt: -6, turn: -6}, right: {at: [10.6, 7.4, 33.0], elbow: [1, -0.1, -0.3], palm: 'in', knuckles: [-0.3, 0.35, 0.9], shrug: 10, hand: 'open'}, left: 'hip', leftFoot: {at: [0.8, 0], turn: 10}, rightFoot: {at: [1.4, 1.6], turn: 18}, visor: 0.5};
  const EASY = also(TIP, {head: {nod: -5, tilt: 6, turn: 6}, right: {at: [12.0, 1.0, 17.0], palm: 'in', knuckles: [0, 0.2, -1], elbow: [0.9, -0.6, 0], shrug: 0, hand: 'relaxed'}, visor: 0.4});
  film('smoothGlide', {name: 'Smooth: the glide', len: 2.95, base: 'stand', hits: [2.9], move: t => { const p = N.sample('moonwalk', 0.5 + t); return Object.assign({}, p, {x: (p.x || 0) + 4.6, yaw: (p.yaw || 0) - PI * 2}); }});   // (it ends on its mark, its spin already counted: nothing left to undo as it comes off its toes)
  film('smoothTip', {name: 'Smooth: a tip of the helmet', len: 5, base: 'stand', follow: {head: 0.07},
    keys: [[0, TIP], [0.5, TIP], [0.72, also(EASY, {head: {nod: 4, tilt: 0, turn: 0}, right: {at: [15.4, 5.4, 25.4], knuckles: [0.6, 0.6, 0.2]}}), 'in'], [1.0, EASY, 'out'], [5, EASY]], layers: [alive(0.2)], add: t => { const k = Math.abs(S((t - 1) * PI * 1.1)) * sstep(1, 1.4, t); return {Gk: 0.16 * k, Gp: 0.16 * k, drop: 0.25 * k, nb: 0.07 * k}; }});

  LFCine.add({id: 'smooth', name: 'The Smooth One', short: 'Smooth', rarity: 'epic', unlock: {via: ['case']}, desc: 'Glides in backward. Spins. Stops.',
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 13.5c3.5 2.2 14.5 2.2 18 0"/><path d="M6.5 14.8 7.8 6.2c.2-1 1-1.6 2-1.3l2.2.7 2.2-.7c1-.3 1.8.3 2 1.3l1.3 8.6"/><path d="M7.2 11.2c3 1.2 6.6 1.2 9.6 0"/><path d="M8 19.5h8"/></svg>',
    layers: {stage: {room: true}, burst: {paint: 'burst', par: 0.12, focus: [0.5, 0.42]}},
    len: 4.4, wait: 1, orbit: 0.07,
    tracks: {
      act: [[0, 'smoothGlide'], [4.31, 'smoothTip', {blend: 0.5}]],
      pos: [[0, {x: 12.4}], [2.3, {x: 0}, 'lin']],
      cam: [
        [0, {at: 'feet', off: [0, 0, 4], h: 40, az: -0.04, el: 0.03, roll: 0.06, fov: 40, cy: 0.56, free: true}],      // (side on, the owner, 2026-12-22: "I want to see that side profile of him actually moonwalking": along with it, low, its boots sliding)
        [0.75, {at: 'pelvis', off: [0, 0, 2], h: 66, az: -0.15, el: 0.04, roll: 0.03, fov: 42, cy: 0.52, free: true}, 'fly'],
        [1.5, {at: 'pelvis', off: [0, 0, 4], h: 80, az: -0.06, el: 0.07, roll: -0.05, fov: 44, cy: 0.5}, 'fly'],
        [2.05, {at: 'chest', off: [0, 0, 6], h: 146, az: 0.85, el: 0.2, roll: -0.22, fov: 46, cy: 0.5}, 'fly'],
        [2.55, {at: 'chest', off: [0, 0, 5], h: 116, az: -0.75, el: 0.06, roll: -0.1, fov: 44, cy: 0.5}, 'fly'],
        [2.8, {at: 'chest', off: [0, 0, 4], h: 98, az: -0.85, el: -0.02, roll: 0.02, fov: 42, cy: 0.5}, 'fly'],
        [3.06, {at: 'chest', off: [0, 0, 6], h: 70, az: -0.42, el: -0.14, roll: 0.1, fov: 36, cy: 0.5, cx: 0.52}, 'fly'],
        [4.31, {}, 'stay'],
        [5.46, {at: 'chest', off: [0, 0, 5], h: 84, az: -0.22, el: -0.08, fov: 36, cy: 0.46, cx: 0.54}, 'glide']
      ],
      light: [[0, {key: 'gold', glow: 0}], [2.9, {glow: 0.25}, 'io', 0.4]],
      sfx: [[0.285, 'st-smooth'], [0.05, 'slide1'], [0.51, 'slide2'], [0.98, 'slide3'], [1.43, 'slide1', {rate: 0.93}], [1.89, 'slide2', {rate: 1.06}],
        [0.43, 'step1', {v: 0.4}], [0.9, 'step3', {v: 0.4}], [1.37, 'step5', {v: 0.4}], [1.83, 'step2', {v: 0.4}], [2.28, 'step4', {v: 0.5}],   // (each boot dragged back, then the other set down)
        [2.56, 'spin'], [2.9, 'squeak'], [4.46, 'land-soft', {v: 0.5}], [5.08, 'rustle']],
      fx: [[2.9, 'ring', {at: 'root', r1: 44, col: '#ffffff88'}], [2.9, 'dust', {at: 'feet', n: 6}]]
    },
    beats: [
      ['intro', 0, {}],
      ['whoosh', 2.4, {ang: 0.15}],
      ['impact', 3.06, {freeze: 1.25, at: 'chest', splat: 22}],
      ['finale', 4.31, {}]
    ]});

  // ================================================================ The Overload
  // It is the bomb (the owner, 2026-12-22: "it's not really clear that the explosion is coming from him"). It plants itself, sinks into a crouch, fists by its hips, and
  // the energy of the lab streams into it from all round, a light swelling in its chest, the floor's rings pulled in to its feet, shaking harder and harder; then it
  // throws its arms and head back and it all goes off out of its chest: a flash that swallows it, a wave over the floor from its feet, streaks and smoke flung out
  // of it, and it is lifted off the floor by its own blast (the freeze, as the music stops); it sinks back and hangs just over the floor, humming.
  // It is cut to the owner's song "Gotcha Boss" (115 beats a minute): in on a snare, the crouch on the first beat, a ring pulled in on each beat after, the last bar's
  // stutter as it curls up tight, and the blast on the drop.
  {
  const OB = 60 / 114.98, OB0 = 0.016, BOOM = OB0 + 2.624, FREEZE = BOOM + 0.16, FIN = FREEZE + 1.3;      // (the snare the song comes in on; the drop, 2.624 s on; the picture as the song stops)
  // (its fists' palms face in to its body as it charges, knuckles forward: turned out, they looked wrong way round. Its fists hang low by its hips,
  // the arms nearly straight, the elbows close: bent sharply, they stuck out behind it, and the swelled muscle caved the biceps in: the owner, 2026-12-22)
  const CHG = {hips: {drop: 3.0, bend: 6}, torso: {bend: 12, puff: 0.6}, head: {nod: 6}, both: {at: [12.6, 1.8, 17.6], elbow: [0.4, -1, -0.4], palm: [-1, 0, 0.15], knuckles: [0.2, 0.6, -0.8], hand: 'tight', muscle: 0.25}, feet: {at: [3.0, 0], turn: 14}, visor: 0.2};
  const PLANT = also(CHG, {hips: {drop: 0.8, bend: 2}, torso: {bend: 3, puff: 0.2}, head: {nod: -2}, both: {at: [12.4, 1.4, 18.0], elbow: [0.4, -1, -0.4], palm: [-1, 0, 0.15], knuckles: [0.2, 0.6, -0.8], hand: 'fist', muscle: 0.1}, visor: 0});
  const CURL = also(CHG, {hips: {drop: 4.6, bend: 10}, torso: {bend: 25, puff: 0.9}, head: {nod: 18}, both: {at: [12.8, 2.6, 17.2], elbow: [0.4, -1, -0.4], palm: [-1, 0, 0.15], knuckles: [0.2, 0.6, -0.8], hand: 'tight', muscle: 0.35}, visor: 0.95});
  const BLOWN = {hips: {drop: 0.2, bend: -4}, torso: {bend: -16, puff: 1}, head: {nod: -10}, both: {at: [16.6, 0.4, 28.6], elbow: [0.8, -0.7, -0.5], palm: [0.15, 1, 0.1], knuckles: [1, 0, 0.45], hand: 'spread', muscle: 0.8}, feet: {at: [2.2, -0.6, 0], air: 1, square: 1, turn: 14, heel: 22}, visor: 1};
  // (arms out, palms to the front, fingers spread outward and up; 'fwd' alone left the palms turned in to its body, fingers pointing at the
  // camera, so they looked inside out: the owner, 2026-12-22)
  const HANG = {hips: {drop: 0.3}, torso: {bend: -6, puff: 0.9}, head: {nod: -8}, both: {at: [15.2, 2.2, 20.6], elbow: [0.9, -0.7, 0], palm: [0.15, 1, 0.1], knuckles: [1, 0, 0.35], hand: 'open', muscle: 0.5}, feet: {at: [1.0, 0, 0], air: 1, square: 1, turn: 10, heel: 14}, visor: 0.9};
  film('loadUp', {name: 'Overload: it builds', len: BOOM, base: 'stand',
    keys: [[0, PLANT], [OB0 + 0.5, CHG, 'out'], [OB0 + 4 * OB, also(CHG, {hips: {drop: 3.8, bend: 8}, torso: {bend: 18}, visor: 0.7}), 'in'], [BOOM - 0.04, CURL, 'io']],
    add: t => { const k = sstep(OB0 + 0.4, BOOM - 0.15, t) ** 1.3, s = S(t * 71), r = S(t * 63 + 1); return {sx: 0.26 * s * k, cs: 0.02 * r * k, lu: 0.3 * r * k, ru: 0.3 * s * k, ns: 0.015 * s * k, glow: 0.4 * k * (0.5 + 0.5 * S(t * t * 9))}; }});
  film('loadOff', {name: 'Overload: it goes off', loop: {from: 1.6}, len: 5.6, hits: [0], base: 'stand', follow: {head: 0.05, wrists: 0.06},
    keys: [[0, N.sample('loadUp', BOOM)], [0.14, BLOWN, 'out'], [0.6, BLOWN], [1.6, HANG, 'io'], [5.6, HANG]],
    add: t => { const z = 11 * EASE.out(cl(t / 0.22, 0, 1)) - 7.6 * EASE.io(cl((t - 0.6) / 1.0, 0, 1)), b = S((t - 1.6) * PI / 2) * sstep(1.2, 1.6, t); return {z: z + 0.8 * b, glow: 0.2 * b, puff: 0.2 * b, lu: 0.5 * b, ru: 0.5 * b, Fp: 0.1 * b, Gp: -0.1 * b}; }});

  LFCine.add({id: 'overload', name: 'The Overload', short: 'Overload', rarity: 'epic', unlock: {via: ['case']}, desc: 'It builds. It shakes. It goes off.',
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3.4"/><path d="M12 2v3.6M12 18.4V22M2 12h3.6M18.4 12H22M4.9 4.9l2.6 2.6M16.5 16.5l2.6 2.6M19.1 4.9l-2.6 2.6M7.5 16.5l-2.6 2.6"/></svg>',
    layers: {stage: {room: true}, burst: {paint: 'burst', par: 0.12, focus: [0.5, 0.42]}},
    len: FIN + 0.07, wait: 1, orbit: 0.07,
    tracks: {
      act: [[0, 'loadUp'], [BOOM, 'loadOff', {blend: 0}]],
      cam: [      // (from high behind it and to one side, spiralling down and round to low in front of it, closing in as it charges, its whole chest in the picture; thrown back by the blast)
        [0, {at: 'chest', off: [0, 0, 6], h: 215, az: 2.3, el: 0.5, roll: -0.2, fov: 48, cy: 0.5}],
        [0.9, {at: 'chest', off: [0, 0, 4], h: 150, az: 1.3, el: 0.24, roll: -0.12, fov: 46, cy: 0.5}, 'fly'],
        [1.75, {at: 'chest', off: [0, 0, 2], h: 88, az: 0.15, el: 0.04, roll: 0.06, fov: 44, cy: 0.5}, 'fly'],
        [BOOM - 0.02, {at: 'chest', off: [0, 0, 0], h: 82, az: -0.55, el: -0.06, roll: 0.12, fov: 42, cy: 0.56}, 'fly'],
        [BOOM, {at: 'chest', off: [0, 0, 0], h: 82, az: -0.55, el: -0.06, roll: 0.12, fov: 42, cy: 0.56}],
        [FREEZE, {at: 'chest', off: [0, 0, 4], h: 150, az: -0.3, el: -0.1, roll: -0.08, fov: 46, cy: 0.5}, 'out5'],
        [FREEZE + 0.3, {at: 'chest', off: [0, 0, 5], h: 118, az: -0.18, el: -0.12, roll: -0.04, fov: 42, cy: 0.5, cx: 0.53}, 'in'],
        [FIN, {}, 'stay'],
        [FIN + 1.15, {at: 'chest', off: [0, 0, 5], h: 90, az: 0.02, el: -0.12, fov: 36, cy: 0.46, cx: 0.55}, 'glide']
      ],
      light: [[0, {key: [0.3, 0.5, 0.3], rim: [0.2, 0.6, 0.25], glow: 0, dim: 0.25}], [BOOM - 0.05, {key: [0.6, 1.4, 0.4], rim: [0.7, 1.8, 0.5], glow: 0.55, dim: 0.5}, 'in'],
        [BOOM, {key: [2.2, 3.2, 1.6], rim: [1.6, 2.6, 1.2], glow: 1, dim: 0}, 'cut'], [BOOM + 0.8, {key: [0.6, 1.0, 0.4], rim: [0.5, 1.2, 0.4], glow: 0.3}, 'out']],
      pulse: [[1.2, {prop: 'rim', col: [0.4, 0.9, 0.2], hz: 7, dur: BOOM - 1.2}]],
      flash: [[BOOM, 0.5, 0.1]],
      shake: [[1.1, 1.5, 0.5], [1.6, 2.6, 0.55], [2.12, 4, 0.5], [BOOM + 0.01, 12, 0.5]],
      sfx: [[0, 'st-overload'], [BOOM, 'charge'], [BOOM, 'blast'], [FIN + 0.02, 'hover']],
      fx: [[0.3, 'gather', {dur: BOOM - 0.3}], [0.3, 'core', {dur: BOOM - 0.3}],
        ...[1, 2, 3, 4].map(i => [OB0 + i * OB, 'ring', {at: 'root', r0: 70, r1: 5, life: 0.5, w: 1.6, col: '#c6ff5a99'}]),
        [1.5, 'sparks', {at: 'chest', n: 6, col: '#c6ff5a'}], [2.0, 'sparks', {at: 'handR', n: 8, col: '#c6ff5a'}], [2.3, 'sparks', {at: 'handL', n: 8, col: '#eaffc4'}], [2.47, 'sparks', {at: 'chest', n: 10, col: '#ffffff'}],
        [BOOM, 'blast', {at: 'chest'}], [FIN + 0.4, 'sparks', {at: 'chest', n: 5, v: 0.5, col: '#c6ff5a'}], [FIN + 1.1, 'sparks', {at: 'handL', n: 4, v: 0.5, col: '#c6ff5a'}]]
    },
    beats: [
      ['intro', 0, {}],
      ['impact', FREEZE, {freeze: 1.3, at: 'chest', splat: 30, then: {key: [0.5, 0.9, 0.3], glow: 0.2}}],
      ['finale', FIN, {confetti: 50}]
    ]});
  }

  // ================================================================ The Highlight
  // Runs at the camera, hops onto both feet, sits into it with the arms swung back, and goes up and over backward; lands on its feet, its knees
  // taking its weight, and dabs (the freeze); then both palms up: too easy.
  // In the air nothing can push it, and the flip keeps to that: its weight goes along the arc of a thrown thing, and it turns as fast as its shape lets
  // it. Long off the floor, slowly; tucked into a ball, over twice as fast; opened out again to land, slowly. So it is only posed (the keys of
  // flipOver); how high it is and how far round are worked out from those (`over`), and a change to a pose changes the turn with it.
  const RUN = {T: 0.18, s: 8.0, n: 4, lift: 2.8, swagger: 1, drop: 1.0}, RUN_END = gait(1e9, RUN).y, RUNT = RUN.T * RUN.n, HOP = 0.17, UP = 0.4, AIR = 0.82, DOWN = UP + AIR, PULL = 250;      // (HOP: the hop onto both feet; UP, DOWN: off the floor, and on it again; PULL: gravity, for a robot 50 tall)
  const PARTS = (() => { const A = LFRig.AT; return [['head', LFRig.HEAD.c, 0.26, 50], ['chest', [1, 0.5, 25], 0.28, 16], ['pelvis', [1, -0.2, 18.5], 0.2, 12], ['handL', A.L.grip, 0.035, 3], ['handR', A.R.grip, 0.035, 3], ['shinL', A.L.knee, 0.05, 4], ['shinR', A.R.knee, 0.05, 4], ['footL', [8.8, 0.8, 2], 0.045, 6], ['footR', [-8.5, -0.3, 2], 0.045, 6]]; })();   // what weighs what (as LFRig.balance has it), and how hard each is to turn
  const over = (() => {
    const HZ = 120, MZ = 22; let T = null, busy = false;      // (the rig tumbles a body about its middle, 22 up, and measures from there; it is weighed 9 off the floor, where no foot holds it)
    const work = () => {
      busy = true; const n = Math.round(AIR * HZ), c = [], w = [0];
      for (let i = 0; i <= n; i++) {
        const Z = LFRig.solve(Object.assign({}, N.sample('flipOver', UP + AIR * i / n), {x: 0, y: 0, z: 9, yaw: 0, pitch: 0})), at = PARTS.map(([j, p, m, own]) => [LFRig.place(Z, j, p), m, own]);
        let y = 0, z = 0, I = 0; for (const [p, m] of at) { y += p[1] * m; z += p[2] * m; } for (const [p, m, own] of at) I += m * ((p[1] - y) ** 2 + (p[2] - z) ** 2 + own);
        c.push([y, z - 9, 1 / I]); if (i) w.push(w[i - 1] + (c[i - 1][2] + c[i][2]) / 2);
      }
      busy = false; return {n, c, w};
    };
    const f = t => {
      if (busy || t <= UP) return {}; if (t >= DOWN) return {pitch: -2 * PI};
      T = T || work(); const x = (t - UP) / AIR * T.n, i = Math.min(T.n - 1, Math.floor(x)), k = x - i, mix = (a, b) => a + (b - a) * k, s = t - UP, A = T.c[0], B = T.c[T.n];
      const cy = mix(T.c[i][0], T.c[i + 1][0]), cz = mix(T.c[i][1], T.c[i + 1][1]), pitch = -2 * PI * mix(T.w[i], T.w[i + 1]) / T.w[T.n], v = (B[1] - A[1]) / AIR + PULL * AIR / 2;
      const ty = A[0] + (B[0] - A[0]) * s / AIR, tz = A[1] + v * s - PULL * s * s / 2, dy = cy, dz = cz - MZ;      // where its weight has to be, and where it is about the middle it tumbles round
      return {pitch, y: ty - (dy * C(pitch) - dz * S(pitch)), z: tz - MZ - (dy * S(pitch) + dz * C(pitch))};
    };
    f.ready = () => { if (!T && !busy && N.has('flipOver')) T = work(); return T; }; return f;
  })();
  film('flipRun', {name: 'Highlight: the run', len: RUNT, base: ['stand', {both: {at: [11.4, 3.2, 21.2], elbow: [0.8, -1, -0.3], hand: 'fist'}, torso: {bend: 14}, head: {nod: -8}, feet: {at: [0.3, 0], turn: 2}, visor: 0.3}], follow: {head: 0.05},
    add: t => { const w = gait(t, RUN), o = {}; for (const k of ['Ff', 'Fu', 'Fp', 'Gf', 'Gu', 'Gp', 'drop', 'sx', 'hs', 'ht', 'cs', 'ct', 'nt']) o[k] = w[k]; over.ready(); return Object.assign(o, {y: w.y - RUN_END + RUN.s / RUN.T * HOP, lf: -5 * w.lead, rf: 5 * w.lead, lu: 1.6 * Math.max(0, -w.lead), ru: 1.6 * Math.max(0, w.lead)}); }});      // (the flip is worked out in the run's first frame, under the logo)
  const FEET = {at: [0.8, 3.4], turn: 6}, PLANT = {hips: {drop: 2.0, bend: 4, fwd: -2.4}, torso: {bend: 6}, head: {nod: -4}, both: {at: [12.6, -5.4, 18.4], elbow: [0.5, -1, 0], hand: 'fist'}, feet: FEET, visor: 0.4};      // both feet down ahead of it: what stops the run is what tips it back
  const SIT = {hips: {drop: 5.8, bend: 17, fwd: -2.8}, torso: {bend: 25}, head: {nod: -18}, both: {at: [11.2, -8.4, 21.2], elbow: [0.5, -1, 0.3], hand: 'loose'}, feet: FEET, visor: 0.45}, DRIVE = {hips: {drop: 2.9, bend: 0, fwd: -0.6}, torso: {bend: 2}, head: {nod: -12}, both: {at: [11.4, 7.6, 22.0], elbow: [0.8, -0.6, -0.4], palm: 'in', hand: 'flat'}, feet: also(FEET, {heel: 14}), visor: 0.5};
  const REACH = {hips: {drop: -1.0, bend: -8, fwd: 1.0}, torso: {bend: -13}, head: {nod: -14}, both: {at: [9.4, 5.0, 34.0], elbow: [0.8, 0.3, -0.6], palm: 'in', hand: 'flat'}, feet: also(FEET, {heel: 46}), visor: 0.55};
  const LIFT = also(REACH, {hips: {drop: 0, bend: -4, fwd: 0.6}, torso: {bend: -10}, head: {nod: -10}, both: {at: [9.8, 7.4, 32.0]}, feet: {at: [1.0, 3.8, 2.2], square: 1, heel: 24}});      // still long: the arms up, the toes only just gone
  const BALL = {hips: {drop: 0, bend: 26}, torso: {bend: 31}, head: {nod: 2}, both: {at: [7.4, 9.4, 24.6], elbow: [1, -0.1, 0.1], palm: 'in', knuckles: [-0.3, 1, -0.2], hand: 'grip'}, feet: {at: [1.5, 2, 9], turn: 3, knee: 20, air: 1, square: 1, heel: 12}, visor: 0.7}, KNEES = also(BALL, {hips: {bend: 13}, torso: {bend: 12}, head: {nod: -4}, both: {at: [8.4, 11.1, 27.3], hand: 'open'}, feet: {at: [1.4, 3, 6.4], heel: 18}}), SPOT = also(BALL, {head: {nod: -12}, both: {at: [5, 10.5, 28], hand: 'open'}});      // knees coming up, to the chest, a glove on each shin; then the head goes back to find the floor, and the hands let go
  const OPEN = {hips: {drop: 0, bend: 10}, torso: {bend: 18}, head: {nod: -4}, both: {at: [13.4, 9.0, 26.0], elbow: [0.9, -0.4, -0.4], palm: 'down', hand: 'open'}, feet: {at: [2.0, 2.4, 0.6], turn: 8, heel: 10, air: 1, square: 1}, visor: 0.6};
  const TOUCH = {hips: {drop: 1.4, bend: 12, fwd: -1.2}, torso: {bend: 18}, head: {nod: -6}, both: {at: [13.6, 8.6, 27.0], elbow: [0.9, -0.5, -0.4], palm: 'down', hand: 'open'}, feet: {at: [2.0, 0], turn: 8}, visor: 0.5}, SOAK = also(TOUCH, {hips: {drop: 5.4, bend: 18, fwd: -2.0}, torso: {bend: 28}, head: {nod: -16}, both: {at: [14.0, 8.4, 24.6], elbow: [0.8, -0.7, -0.2]}});
  const DAB = {hips: {drop: 1.6, shift: 1.2, lean: 5, bend: 3}, torso: {bend: -3, lean: 13, turn: 2}, head: {nod: 25, turn: 16, tilt: 14}, left: {at: [4.4, 11.1, 29.4], elbow: [1, 0.5, 0.2], palm: 'down', knuckles: [-0.8, 0.2, 0.6], shrug: 14, reach: 16, hand: 'flat'}, right: {at: [16.0, 1.4, 32.6], elbow: [0.4, -0.6, -0.8], palm: 'fwd', knuckles: [0.8, 0, 0.6], hand: 'flat'}, feet: {at: [2.0, 0], turn: 8}, visor: 0.5};
  const SOWHAT = {hips: {drop: 0.8, shift: 1.2, lean: 6}, torso: {bend: -5, lean: -6, puff: 0.5}, head: {nod: -5, tilt: 11, turn: -6}, both: {at: [13.6, 5.4, 21.6], elbow: [0.9, -0.6, -0.5], palm: 'up', knuckles: [0.8, 0.5, 0.1], shrug: 8, hand: 'open'}, feet: {at: [2.0, 0], turn: 8}, visor: 0.45};
  const PUSH = k => k * k, GIVE = k => 1 - (1 - k) ** 2;      // legs pushing off: faster and faster till the toes leave; legs taking a landing: from its full speed down to nothing
  film('flipOver', {name: 'Highlight: over and dab', len: 6, hits: [DOWN, DOWN + 0.39], base: 'stand', follow: {head: 0.05, wrists: 0.05},
    keys: [[0, Object.assign({}, N.sample('flipRun', RUNT), {y: 0})], [HOP, PLANT, 'io'], [UP - 0.12, SIT, GIVE], [UP - 0.05, DRIVE, PUSH], [UP, REACH, k => 0.7 * k + 0.3 * k * k], [UP + 0.09, LIFT, 'lin'], [UP + 0.2, KNEES, k => 0.35 * k + 0.65 * k * k], [UP + 0.3, BALL, GIVE], [UP + 0.42, BALL], [UP + 0.5, SPOT, 'soft'], [UP + 0.73, OPEN, 'soft'], [DOWN, TOUCH, 'lin'],
      [DOWN + 0.13, SOAK, GIVE], [DOWN + 0.16, SOAK], [DOWN + 0.3, also(DAB, {hips: {drop: 2.0, shift: 0, lean: 0}, torso: {bend: 2, lean: 0}, head: {nod: 0, turn: 0, tilt: 0}, both: {at: [13.4, 5.4, 24.0], elbow: [0.8, -0.5, -0.8], palm: 'fwd', hand: 'open'}}), 'io'], [DOWN + 0.39, DAB, 'in'], [DOWN + 0.91, DAB, 'settle'], [DOWN + 1.21, SOWHAT, 'io'], [6, SOWHAT]],
    jumps: [[0.02, HOP - 0.02, 1.4, {crouch: 0, land: 0, tuck: 0.2}], [UP, AIR, 1e-4, {crouch: 0, land: 0, tuck: 0, stretch: 0}]], layers: [alive(DOWN + 1.2)],      // (the second is only for its feet, which are off the floor: `over` does the rest)
    add: t => { const x = t - DOWN - 1.78, k = bump(t, DOWN + 1.78, 0.5, 0.15), o = over(t); return Object.assign(o, {lu: 0.5 * k, ru: 0.5 * k, lcu: 0.2 * k, rcu: 0.2 * k, nt: 0.12 * S((x + 0.4) * 1.3) * sstep(-0.4, 0.4, x)}, t < HOP ? {y: RUN.s / RUN.T * (HOP - t)} : 0); }});

  LFCine.add({id: 'highlight', name: 'The Highlight', short: 'Highlight', rarity: 'rare', unlock: {via: ['case']}, desc: 'Runs. Flips. Dabs.',
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.5 12a7.5 7.5 0 1 1-2.6-5.7"/><path d="M19.8 2.8v4.4h-4.4"/><path d="M10.2 9v6l5-3z"/></svg>',
    layers: {stage: {room: true}, burst: {paint: 'burst', par: 0.12, focus: [0.5, 0.42]}},
    len: 5.36, wait: 1, orbit: 0.07,
    // The shot (the owner, 2026-12-21: "like in an action movie... the camera follows them and zooms on their face in slow motion while they're flying backwards"): it chases
    // the run from behind, comes round in front, goes up with the robot as it leaves the floor and closes in on its face, over it as it goes over backward, all in
    // slow motion; then lets go: out to its side and right back as it comes round and lands, and in again on the dab.
    tracks: {
      act: [[0, 'flipRun', {speed: 0.02}], [0.3, 'flipRun', {blend: 0}], [0.3 + RUNT, 'flipOver', {blend: 0}]],
      time: [[1.5, 0.153, 0.14], [2.92, 1, 0.16]],      // (slow from just off the floor until its face goes over backward: the push off and the landing are at their own speed. It lands at 3.45)
      cam: [
        [0, {at: 'pelvis', off: [0, 0, -3], h: 42, az: -2.9, el: 0.02, roll: 0.24, fov: 50, cy: 0.54, free: true}],
        [0.55, {at: 'pelvis', off: [0, 0, 0], h: 54, az: -2.3, el: -0.03, roll: 0.16, fov: 50, cy: 0.54, free: true}, 'fly'],
        [1.02, {at: 'pelvis', off: [0, 0, 4], h: 84, az: -1.15, el: -0.05, roll: 0.02, fov: 48, cy: 0.52, free: true}, 'fly'],
        [1.4, {at: 'chest', off: [0, 0, 2], h: 104, az: -0.3, el: 0.0, roll: -0.12, fov: 48, cy: 0.5, free: true}, 'fly'],
        [1.66, {at: 'head', off: [0, 0, 0], h: 76, az: -0.14, el: 0.55, roll: -0.1, fov: 44, cy: 0.5, free: true}, 'fly'],
        [2.0, {at: 'head', off: [0, 0, 0], h: 54, az: -0.11, el: 0.8, roll: -0.05, fov: 40, cy: 0.5, free: true}, 'fly'],
        [2.4, {at: 'head', off: [0, 0, 0], h: 47, az: -0.12, el: 1.02, roll: 0.0, fov: 38, cy: 0.5, free: true}, 'fly'],
        [2.7, {at: 'head', off: [0, 0, 0], h: 45, az: -0.13, el: 1.26, roll: 0.05, fov: 38, cy: 0.5, free: true}, 'fly'],
        [2.93, {at: 'head', off: [0, 0, 0], h: 49, az: -0.2, el: 1.44, roll: 0.08, fov: 40, cy: 0.5, free: true}, 'fly'],
        [3.17, {at: 'pelvis', off: [0, 0, 6], h: 108, az: -1.05, el: 0.56, roll: 0.14, fov: 46, cy: 0.5, free: true}, 'fly'],
        [3.46, {at: [0, 0, 24], h: 146, az: -0.8, el: 0.08, roll: 0.16, fov: 48, cy: 0.5}, 'fly'],
        [3.877, {at: 'chest', off: [0, 0, 5], h: 80, az: -0.06, el: -0.14, roll: 0.06, fov: 38, cy: 0.5, cx: 0.48}, 'fly'],
        [5.177, {}, 'stay'],
        [6.327, {at: 'chest', off: [0, 0, 5], h: 86, az: 0.137, el: -0.09, fov: 36, cy: 0.46, cx: 0.53}, 'glide']
      ],
      light: [[0, {key: 'gold', glow: 0}], [1.5, {glow: 0.45}, 'io', 0.5], [3.1, {glow: 0.3}, 'io', 0.3]],
      shake: [[3.46, 7, 0.4]],
      sfx: [[0.352, 'st-highlight'], [1.18, 'land-soft', {v: 0.9}], [1.4, 'jump'], [1.95, 'flip'], [3.04, 'fall', {v: 0.8}], [3.44, 'land'], [3.78, 'swish1'], [5.85, 'rustle']],   // (its music builds through the flip, falls silent as he comes down, and its last hit is the dab)
      fx: [[1.19, 'dust', {at: 'feet', n: 8}], [1.42, 'dust', {at: 'feet', n: 14}], [1.42, 'ring', {at: 'root', r1: 40, col: '#ffffff88'}], [3.46, 'dust', {at: 'feet', n: 18}], [3.46, 'ring', {at: 'root', r1: 60}]]
    },
    beats: [
      ['intro', 0, {}],
      ['steps', 0.3, {times: [0.18, 0.36, 0.54, 0.72], run: true}],
      ['whoosh', 1.5, {ang: -1.4}],
      ['whoosh', 3.08, {ang: 1.4}],
      ['impact', 3.877, {freeze: 1.3, at: 'handR'}],
      ['finale', 5.177, {}]
    ]});

  // ================================================================ The Ninja
  // Drops in out of the air into a low stance, a hand out in front; a punch, a high kick; then it coils and leaps, turns right round in the air (slowly, its back to you), and
  // the kick shoots out: the freeze is on that, off the floor, and after it the robot hangs there, still kicking, in slow motion (the owner, 2026-12-21).
  // It is cut to its music, the owner's song (140 beats a minute, B1 its first): down on the second beat, the punch on the fourth, the high kick as the chorus comes in, off the floor on the
  // sixth, and the flying kick on the last one, its boom. One clip for all of it, on the film's own clock until the leap. It is a side kick with its left leg: it turns to its own left, looking over that shoulder, 285 degrees of it.
  {
  const BEAT = 60 / 140, B1 = 0.216, FALLEN = B1 + BEAT, HITP = B1 + 3 * BEAT, HITK = B1 + 4 * BEAT, OFF = B1 + 5 * BEAT, SLAM = B1 + 8 * BEAT, ALOFT = 0.76, WHIP = 0.38, G = PULL;      // on the floor; the punch and the kick land; off the floor, how long for, and how far into that the last kick is out
  const LOW = {leftFoot: {at: [5.6, 1.0], turn: 20}, rightFoot: {at: [3.9, 0], turn: 22}}, NEXT = {root: {y: -3.4}, leftFoot: {at: [0.4, 4.6], turn: 18}, rightFoot: {at: [3.9, -3.4], turn: 14, heel: 32}};      // (it steps forward out of its stance by its left foot: the right one stays where it stands)
  const DROP = {hips: {bend: 14}, torso: {bend: 16, turn: 10}, head: {nod: 8}, left: {at: [13.4, 3.0, 28.0], elbow: [1, -0.4, -0.4], palm: 'down', hand: 'flat'}, right: {at: [13.6, -1.6, 29.0], elbow: [1, -0.5, -0.4], palm: 'down', hand: 'flat'}, leftFoot: {at: [3.0, 2.4, 3.4], turn: 12, heel: 20}, rightFoot: {at: [1.6, -0.6, 4.4], turn: 12, heel: 26}, visor: 0.1};
  const STANCE = also({hips: {drop: 9.4, shift: -3.0, lean: -6, bend: 12, turn: -14}, torso: {bend: 16, turn: 24, lean: 8}, head: {nod: -20, turn: -8, tilt: -4}, left: {at: [10.8, 6.4, 24.2], elbow: [1, -0.4, -0.6], reach: 12, palm: 'fwd', knuckles: [0, 0, 1], hand: 'flat'}, right: {at: [14.4, -3.0, 29.6], elbow: [0.8, -0.8, -0.1], palm: 'down', knuckles: [0.6, 0.6, 0.1], hand: 'flat'}, visor: 0.9}, LOW);
  const DOWNED = also(STANCE, {hips: {drop: 7.0, shift: -2.6, bend: 8}, torso: {bend: 8, turn: 16, lean: 4}, head: {nod: 2}}, LOW), SUNKIN = also(STANCE, {hips: {drop: 10.0, bend: 10}, torso: {bend: 21}, head: {nod: 0, turn: -4}, visor: 0.3}, LOW);
  const COCKED = also({hips: {drop: 3.4, fwd: -0.6, bend: 6, turn: -16, shift: 0.6}, torso: {bend: 7, turn: -24}, head: {nod: -6, turn: 34}, left: {at: [9.6, 8.8, 25.6], elbow: [1, -0.4, -0.5], hand: 'fist'}, right: {at: [12.2, -4.2, 21.6], elbow: [0.5, -1, 0], hand: 'tight'}, visor: 0.9}, NEXT);
  const STRIKE = also({hips: {drop: 3.6, fwd: 1.0, bend: 4, turn: 20}, torso: {bend: 7, turn: 34, lean: -3}, head: {nod: -4, turn: -62}, right: {at: [6.2, 12, 27], elbow: [1, -0.2, -0.4], shrug: 10, reach: 16, palm: 'down', knuckles: [0, 1, 0], hand: 'tight'}, left: {at: [12.4, -3.6, 20], elbow: [0.5, -1, 0], hand: 'tight'}, visor: 0.9}, NEXT);
  const STAND = {at: [0.4, 4.6], turn: 18};
  const ON = {root: {y: -3.4}}, KNEE = {root: ON.root, hips: {drop: 0.8, shift: 5.0, fwd: 4.2, bend: -12, lean: 9, turn: 10}, torso: {bend: 4, turn: -8}, head: {nod: -4}, leftFoot: STAND, rightFoot: {at: [0, 5, 8.0], air: 1, square: 1, heel: 16, turn: 17, knee: 20}, left: {at: [10.0, 7.6, 25.0], elbow: [1, -0.5, -0.4], hand: 'fist'}, right: {at: [12.4, 2.6, 21.0], elbow: [0.8, -0.9, 0], hand: 'fist'}, visor: 0.9};
  const KICK = {root: ON.root, hips: {drop: 0.8, shift: 5.0, fwd: 3.6, bend: -21, lean: 12, turn: 14}, torso: {bend: -6, turn: -16, lean: 6}, head: {nod: 14}, leftFoot: also(STAND, {turn: 22}), rightFoot: {at: [0.9, 11.0, 11.4], air: 1, square: 1, heel: -8, turn: 17, knee: 0}, left: {at: [10.6, 7.2, 25.0], elbow: [1, -0.5, -0.4], hand: 'fist'}, right: {at: [14, -2, 19], elbow: [0.8, -1, 0], hand: 'fist'}, visor: 1};
  const COIL = {root: ON.root, hips: {drop: 5.4, shift: 1.6, fwd: 3.6, bend: 13, turn: -18}, torso: {bend: 18, turn: -28}, head: {nod: -10, turn: 40}, leftFoot: STAND, rightFoot: {at: [2.6, 3.6], turn: 12}, left: {at: [10.2, 7.4, 21.0], elbow: [0.9, -0.7, -0.2], hand: 'tight'}, right: {at: [13.0, -3.8, 20.0], elbow: [0.6, -1, 0], hand: 'tight'}, visor: 0.9};
  const SPRING = {root: ON.root, hips: {drop: 1.6, shift: 1.6, fwd: 3.8, bend: -2, turn: 16}, torso: {bend: -4, turn: 26}, head: {nod: -8, turn: 10}, leftFoot: also(STAND, {heel: 34}), rightFoot: {at: [2.6, 3.6], turn: 12, heel: 40}, left: {at: [13.4, 3.0, 24.6], elbow: [1, -0.6, -0.2], hand: 'tight'}, right: {at: [12.6, 2.4, 23.6], elbow: [1, -0.7, -0.2], hand: 'tight'}, visor: 0.9};
  const WHIRL = {root: ON.root, hips: {bend: 10, turn: 8}, torso: {bend: 12, turn: 22}, head: {turn: 40, nod: -2}, leftFoot: {at: [1.8, 5.2, 7.2], air: 1, square: 1, heel: 16}, rightFoot: {at: [0.4, 2.8, 6.4], air: 1, square: 1, heel: 24}, left: {at: [9.2, 7.6, 23.6], elbow: [1, -0.5, -0.4], hand: 'tight'}, right: {at: [8.6, 8.0, 25.0], elbow: [1, -0.5, -0.4], hand: 'tight'}, visor: 0.9};      // in close, so it turns fast
  const CHAMBER = {root: ON.root, hips: {lean: -12, bend: 6, turn: 4}, torso: {bend: 20, turn: 14, lean: 2}, head: {turn: 40, nod: 4, tilt: 6}, leftFoot: {at: [5, 4, 11], air: 1, square: 1, heel: 4, knee: -40}, rightFoot: {at: [-0.6, 0.5, 10], air: 1, square: 1, heel: 34}, left: {at: [9.4, 8, 23.5], elbow: [1, -0.5, -0.4], hand: 'tight'}, right: {at: [8.8, 8.4, 25], elbow: [1, -0.6, -0.3], hand: 'tight'}, visor: 0.95};      // balled up, its knee in and its boot aimed: a kick is a thrust from there, not a swing up from the floor
  const FLYING = {root: {y: -3.4, roll: 5}, hips: {lean: -30}, torso: {lean: -8, turn: 25}, head: {turn: 36, tilt: 24, nod: 8}, leftFoot: {at: [12, 0.4, 11.5], air: 1, square: 1, heel: -8}, rightFoot: {at: [-1.5, -3.5, 10.5], air: 1, square: 1, heel: 38}, left: {at: [12.5, 6.5, 25], elbow: [1, -0.4, -0.5], hand: 'tight'}, right: {at: [16.5, -4, 21], elbow: [0.8, -1, -0.2], hand: 'tight'}, visor: 1};      // (the flying side kick: the boots go with their legs, 'square', or the ankles fold)
  const LANDED = also(STANCE, ON, {hips: {drop: 6.9, shift: -2.4, turn: -10}, torso: {bend: 12, turn: 18, lean: 4}, head: {nod: -14}});
  film('ninja', {name: 'Ninja: the fight', len: 6, hits: [FALLEN, HITP, HITK, OFF + WHIP, OFF + ALOFT], base: 'stand', follow: {head: 0.04, wrists: 0.03},
    keys: [[0, DROP], [FALLEN - 0.12, DROP], [FALLEN, DOWNED, 'in'], [FALLEN + 0.12, SUNKIN, 'out'], [FALLEN + 0.3, STANCE, 'io'], [HITP - 0.3, STANCE], [HITP - 0.2, also(COCKED, {root: {y: -1.7}, hips: {drop: 6.0, shift: -1.4, fwd: 0, turn: -14}, torso: {bend: 12, turn: 0}, head: {nod: -12, turn: 14}, leftFoot: {at: [3.0, 2.8, 1.6]}, rightFoot: {at: [3.9, -1.7], heel: 12}}), 'in'], [HITP - 0.09, COCKED, 'out'], [HITP, STRIKE, 'in'], [HITP + 0.16, also(STRIKE, {hips: {fwd: 0.8}, torso: {turn: 31}})], [HITK - 0.12, KNEE, 'io'], [HITK, KICK, 'in'], [HITK + 0.09, KICK], [OFF - 0.12, COIL, 'io'], [OFF, SPRING, 'io'],
      [OFF + 0.15, WHIRL, 'soft'], [OFF + WHIP - 0.17, WHIRL], [OFF + WHIP - 0.07, CHAMBER, 'io'], [OFF + WHIP, FLYING, 'in'], [OFF + 0.58, FLYING], [OFF + ALOFT, LANDED, 'io'], [OFF + ALOFT + 0.14, also(STANCE, ON), 'out'], [6, also(STANCE, ON)]],
    layers: [alive(OFF + ALOFT + 0.4)],
    add: t => {
      const s = t - OFF, up = s > 0 && s < ALOFT;
      return {z: t < FALLEN ? G / 2 * (FALLEN * FALLEN - t * t) : up ? G / 2 * s * (ALOFT - s) : 0,
        yaw: (285 * EASE.soft(cl(s / WHIP, 0, 1)) + 8 * sstep(WHIP, 0.58, s) + 67 * sstep(0.56, ALOFT, s)) * PI / 180};
    }});

  LFCine.add({id: 'ninja', name: 'The Ninja', short: 'Ninja', rarity: 'rare', unlock: {via: ['case']}, desc: 'Punch. Kick. Flying kick.',
    icon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5l2.6 6.9 6.9 2.6-6.9 2.6-2.6 6.9-2.6-6.9L2.5 12l6.9-2.6z"/><circle cx="12" cy="12" r="1.7"/></svg>',
    layers: {stage: {room: true}, burst: {paint: 'burst', par: 0.12, focus: [0.55, 0.4]}},
    len: SLAM + 1.19, wait: 1, orbit: 0.05,
    tracks: {
      act: [[0, 'ninja']],
      time: [[OFF + 0.1, 0.163, 0.08], [SLAM - 0.114, 1, 0.07]],      // (slow while it turns, its back to you; at full speed as the kick goes out, which is on the boom. After the picture: `impact`'s after)
      cam: [
        [0, {at: [0, 0, 20], h: 74, az: 2.35, el: 0.02, roll: 0.22, fov: 52, cy: 0.54, free: true}],
        [0.6, {at: [0, 0, 18], h: 96, az: 1.2, el: -0.02, roll: 0.15, fov: 50, cy: 0.56, free: true}, 'fly'],
        [0.88, {at: 'chest', off: [0, 0, 3], h: 82, az: 0.34, el: 0.0, roll: 0.02, fov: 46, cy: 0.52, free: true}, 'fly'],
        [1.2, {at: 'head', off: [0, 0, -2], h: 50, az: 0.02, el: -0.03, roll: -0.09, fov: 40, cy: 0.47, free: true}, 'fly'],     // (in on its eyes, over its guard)
        [HITP, {at: 'chest', off: [0, 0, 1], h: 82, az: -0.38, el: -0.06, roll: -0.12, fov: 50, cy: 0.5}, 'fly'],
        [HITK, {at: 'chest', off: [0, 0, 2], h: 98, az: -0.9, el: -0.07, roll: 0.06, fov: 48, cy: 0.52}, 'fly'],
        [OFF, {at: 'chest', off: [0, 0, 4], h: 136, az: -1.62, el: 0.0, roll: 0.2, fov: 48, cy: 0.54}, 'fly'],
        [2.95, {at: 'chest', off: [0, 0, 1], h: 96, az: -1.72, el: -0.1, roll: 0.15, fov: 48, cy: 0.5}, 'fly'],
        [3.36, {at: 'chest', off: [0, 0, 1], h: 90, az: -1.32, el: -0.12, roll: 0.02, fov: 48, cy: 0.5}, 'fly'],
        [SLAM, {at: 'chest', off: [5, -2, 0], h: 118, az: -0.88, el: -0.12, roll: -0.26, fov: 46, cy: 0.45, cx: 0.54}, 'fly'],
        [SLAM + 1.15, {}, 'stay'],
        [SLAM + 2.3, {at: 'chest', off: [5, -2, 0], h: 118, az: -0.76, el: -0.08, roll: -0.2, fov: 42, cy: 0.45, cx: 0.54}, 'glide']
      ],
      light: [[0, {glow: 0}], [0.8, {glow: 0.35}, 'io', 0.3]],
      shake: [[FALLEN, 11, 0.45], [HITP, 5, 0.25], [HITK, 8, 0.3]],
      zoom: [[HITP, 0.05, 0.03, 0.05, 0.25], [HITK, 0.06, 0.03, 0.05, 0.3]],
      sfx: [[B1, 'st-ninja'], [FALLEN - 0.04, 'fall'], [FALLEN, 'land'], [0.9, 'visor', {v: 0.6}], [HITP - 0.1, 'step2', {v: 0.8}], [HITP, 'punch'], [HITK, 'kick'], [OFF - 0.17, 'step4', {v: 0.8}], [OFF, 'jump'], [2.95, 'flip', {v: 0.8}], [SLAM - 0.04, 'spinkick']],
      fx: [[FALLEN, 'dust', {at: 'root', n: 22}], [FALLEN, 'ring', {at: 'root', r1: 70, w: 2}], [HITP + 0.05, 'sparks', {at: 'handR', n: 9}], [HITK + 0.06, 'sparks', {at: 'footR', n: 14}], [OFF, 'dust', {at: 'feet', n: 16}], [OFF, 'ring', {at: 'root', r1: 50, col: '#ffffff99'}]]
    },
    beats: [
      ['intro', 0, {}],
      ['whoosh', HITP - 0.05, {ang: -0.1, n: 5}],
      ['whoosh', HITK - 0.05, {ang: 0.2, n: 5}],
      ['whoosh', SLAM - 0.1, {ang: 0.5}],
      ['impact', SLAM, {freeze: 1.15, at: 'footL', ang: 0.35, after: 0.12, ramp: 0.02, snap: 0.5}],
      ['finale', SLAM + 1.15, {}]
    ]});
  }
})();
