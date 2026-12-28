// The animation library: what the hazmat robots do, as clips on the one rig (js/anim.js plays them, js/rig.js is the body they
// move). Every robot shares them, whatever its skin. ANIMATION_GUIDE.md says how to add one; the animation lab
// (animation-lab/index.html) plays them all. The winners' films keep theirs in js/cine-wins.js, motion capture in js/dances.js.
// Angles in the specs are degrees, places [out, forward, up] in model units (the robot is 50 tall), times seconds.
//   standing   idle, ready (on its platform in a match), crossed, walk
//   versus     fists, point, beckon, dab, shh, salute, tpose, heroland, warmup, powerup (js/present.js: ENTRANCES)
//   winning    flex, wiggle, dance (and gangnam: js/dances.js), yuh, fistpump, leap (jump, as a celebration), cheerup, wave, dab, shh, nap, cold, airspin,
//              backflip, bow
//   dances     floss, goggles, sixseven, shuffle, moonwalk, robot, aura, tubeman, kicks: our own takes on what everyone does, never a
//              named artist's or another game's choreography step for step
//   losing     clap (the other one's applause), kneel, slump, shrug; hit and down in a match
//   FIGHT      tube-alarm, tube-float, tube-shoot: the tube comes down, and takes it away (js/ui/launch.js)
//   LFMoves    act(base, kind, t, o): a card's casting gesture over a pose; dj(since, e), cheer(since, e, i): the club's
(G => {
  const A = G.LFAnim, {clip, pose, mix, plus, over, EASE, LAYERS} = A, {bump, pulse, beat, ring, quake, gait, sstep, cl, D2R} = A.KIT, PI = Math.PI, S = Math.sin;
  const P = pose;

  // ---------- standing ----------
  clip('idle', {name: 'Idle', tags: ['stand'], loop: true, len: 12, base: 'stand', layers: ['breathe', 'sway', 'look'], follow: {head: 0.12},
    add: t => { const w = S(t * PI / 3); return {lu: 0.25 * w, ru: -0.25 * w, lf: 0.35 * S(t * PI / 3 + 0.7), rf: -0.35 * S(t * PI / 3 + 0.7), lfc: 0.04 * S(t * PI / 2), rfc: 0.04 * S(t * PI / 2 + 1)}; }});

  // on its platform in a match, waiting for the next move: loose and on its toes, bobbing at the knees, its weight rocking from foot
  // to foot, glancing about; every eight seconds two quick hops, then its arms shaken out
  clip('ready', {name: 'Ready', tags: ['stand', 'match'], loop: true, len: 8, base: ['ready', {both: {at: [12.0, 3.0, 17.6]}}], follow: {head: 0.09, wrists: 0.1},
    jumps: [[4.4, 0.4, 1.7, {crouch: 0.8, land: 0.7, tuck: 0.1, pre: 0.16, post: 0.1}], [4.9, 0.4, 1.5, {crouch: 0, land: 1.1, tuck: 0.1, pre: 0.1}]],
    add: t => {
      const b = Math.abs(S(t * PI * 1.125)), w = S(t * PI / 4 * 1.25 * 2), on = 1 - sstep(4.15, 4.35, t) * (1 - sstep(5.6, 5.9, t)), sk = t > 6.1 && t < 7.3 ? S((t - 6.1) * PI * 2 * 5) * S((t - 6.1) / 1.2 * PI) : 0;
      return {drop: -0.65 * b * on, sx: 0.95 * w * on, hs: 0.055 * w * on, cs: -0.09 * w * on, ct: 0.1 * S(t * PI / 4) * on, cb: 0.03 * b, nt: 0.3 * S(t * PI / 4) + 0.1 * S(t * PI * 0.75), ns: 0.04 * w,
        lo: 0.5 * w + 0.5 * Math.abs(sk), ro: -0.5 * w + 0.5 * Math.abs(sk), lf: 0.8 * S(t * PI / 2), rf: 0.8 * S(t * PI / 2 + 1.5), lu: 0.7 * b * on + 1.3 * sk, ru: 0.7 * b * on - 1.3 * sk, lwb: 0.35 * sk, rwb: -0.35 * sk, lfc: -0.4 * Math.abs(sk), rfc: -0.4 * Math.abs(sk),
        Fp: 0.1 * Math.max(0, -w) * on, Gp: 0.1 * Math.max(0, w) * on, glow: 0.05 * b};
    }});

  // arms folded: they wind out wide and wrap in, the right over the left; then it stands its ground: the weight on one leg, a nod, a
  // slow look up and down at you, the fingers of the top hand tapping
  const FOLD = {left: {on: 'crossed', hand: 'fist'}, right: {on: 'crossed', at: [-0.2, 10.0, 23.3]}};
  clip('crossed', {name: 'Arms crossed', tags: ['stand', 'celebrate'], loop: {from: 1.2}, len: 7.2, base: {like: 'stand', feet: {at: [1.2, 0], turn: 6}}, layers: [['breathe', {k: 0.7}]], follow: {head: 0.1},
    keys: [[0, {like: 'stand'}], [0.3, {torso: {bend: -5}, head: {nod: -6}, both: {at: [15.2, 4, 24], elbow: [0.7, -0.5, -1], palm: 'fwd', hand: 'open'}, hips: {drop: 0.9}}, 'out'],
      [0.62, [FOLD, {hips: {drop: 1.1, bend: 3}, torso: {bend: 7}, head: {nod: 10}}], 'io'],
      [0.95, [FOLD, {hips: {drop: 0.6, shift: 0.9, lean: 5}, torso: {bend: -6, lean: -5, turn: 7, puff: 0.5}, head: {nod: -8, tilt: 5, turn: -8}, visor: 0.3}], 'settle'],
      [2.6, [FOLD, {hips: {drop: 0.6, shift: 0.9, lean: 5}, torso: {bend: -6, lean: -5, turn: 7, puff: 0.5}, head: {nod: -8, tilt: 5, turn: -8}, visor: 0.3}]],
      [3.0, [FOLD, {hips: {drop: 0.7, shift: 0.9, lean: 5}, torso: {bend: -3, lean: -5, turn: 7, puff: 0.5}, head: {nod: 12, tilt: 2, turn: -4}, visor: 0.4}]],
      [3.35, [FOLD, {hips: {drop: 0.6, shift: 0.9, lean: 5}, torso: {bend: -7, lean: -5, turn: 7, puff: 0.6}, head: {nod: -10, tilt: 5, turn: -6}, visor: 0.45}], 'back'],
      [4.3, [FOLD, {hips: {drop: 0.6, shift: 0.7, lean: 4}, torso: {bend: -6, lean: -4, turn: 5, puff: 0.5}, head: {nod: -8, tilt: 4, turn: -6}, visor: 0.3}]],
      [4.9, [FOLD, {hips: {drop: 0.6, shift: -0.9, lean: -5}, torso: {bend: -6, lean: 5, turn: -7, puff: 0.5}, head: {nod: -8, tilt: -5, turn: 8}, visor: 0.3}]],
      [6.5, [FOLD, {hips: {drop: 0.6, shift: -0.9, lean: -5}, torso: {bend: -6, lean: 5, turn: -7, puff: 0.5}, head: {nod: -8, tilt: -5, turn: 8}, visor: 0.3}]],
      [7.2, [FOLD, {hips: {drop: 0.6, shift: 0.9, lean: 5}, torso: {bend: -6, lean: -5, turn: 7, puff: 0.5}, head: {nod: -8, tilt: 5, turn: -8}, visor: 0.3}]]],
    add: t => { const tap = t > 1.4 && t < 2.6 || t > 5 && t < 6.4 ? Math.max(0, S(t * PI * 5)) : 0; return {rfc: -0.3 * tap}; }});

  // walking on the spot (a film or a screen moves it along: KIT.gait with n steps travels by itself)
  clip('walk', {name: 'Walk', tags: ['stand', 'move'], loop: true, len: 0.96, travel: 13 / 0.96, base: 'stand', follow: {head: 0.07, arms: 0.1},
    events: [[0.48, 'step', 'left'], [0.96, 'step', 'right']],
    move: t => { const g = gait(t, {T: 0.48, s: 13, lift: 2.6, swagger: 1}), L = g.lead; return Object.assign(g, {lo: 11.6, ro: 11.6, lf: 0.8 - 5.0 * L, rf: 0.8 + 5.0 * L, lu: 16.2 + 1.4 * Math.abs(L), ru: 16.2 + 1.4 * Math.abs(L), lfc: 0.05, rfc: 0.05, lwt: 0.2, rwt: 0.2, cs: g.cs, glow: 0.14, Fo: -1.5, Go: -1.5, Fy: -0.16, Gy: -0.16, sx: g.sx * 1.9}); }});

  // ---------- the versus screen ----------
  // drops into a guard, fists up, bouncing on its toes, and now and then two quick jabs at you
  const GUARD = {hips: {drop: 1.9, bend: 6, turn: -14, fwd: 0.4}, torso: {bend: 12, turn: -10}, head: {nod: 2, turn: 20}, both: {on: 'guard'}, left: {on: 'guard', at: [4.4, 10.2, 25.4]}, right: {on: 'guard', at: [5.6, 8.2, 24.4]},
    leftFoot: {at: [1.3, 2.6], turn: 0}, rightFoot: {at: [1.3, -2.8], turn: 14, heel: 14}, visor: 0.35};
  clip('fists', {hits: [2.1, 2.4], name: 'Guard up', tags: ['versus'], loop: {from: 0.5}, len: 4.5, base: 'stand', follow: {head: 0.06},
    keys: [[0, {hips: {drop: 0.8}}], [0.14, {hips: {drop: 3.4, bend: 12}, torso: {bend: 20}, head: {nod: 16}, both: {at: [10.5, -2, 17.5], elbow: [0.5, -1, 0], hand: 'fist'}}, 'out'], [0.42, GUARD, 'back'], [4.5, GUARD]],
    add: t => {
      if (t < 0.42) return {};
      const u = t - 0.5, b = Math.abs(S(u * PI * 2)), jb = bump(u, 1.55, 0.26, 0.08), jc = bump(u, 1.82, 0.34, 0.1);
      return {drop: -0.7 * b, sx: 0.5 * S(u * PI), lu: 0.4 * b + 0.8 * jb, ru: 0.4 * b + 1.2 * jc, lf: 0.5 * S(u * PI * 2) + 1.6 * jb, rf: -0.5 * S(u * PI * 2) + 3.2 * jc, lo: 1.2 * jb, ro: 0.4 * jc, lwt: 0.9 * jb, rwt: 0.9 * jc, ct: -0.16 * jb + 0.42 * jc, ht: 0.22 * jc, nt: 0.14 * jb - 0.4 * jc, cb: 0.05 * (jb + jc), Gp: 0.2 * jc, glow: 0.35 * Math.max(jb, jc)};
    }, events: [[0.42, 'sound', 'ready'], [2.1, 'sound', 'whoosh'], [2.4, 'sound', 'whoosh']]});

  // a finger pointed at you: wound back over its shoulder, then thrown out, the body behind it; the other fist on its hip. (The arm goes
  // out past its side, half toward you: straight at you it would be a blob in front of its chest, and no finger to be seen)
  const POINT = {hips: {drop: 0.9, turn: 8, fwd: 0.5, shift: -0.5, bend: 2}, torso: {turn: 11, bend: 3, lean: -6, puff: 0.4}, head: {turn: -23, nod: -3, tilt: 7}, right: {at: [14.4, 7.6, 28.0], elbow: [1, -0.4, -0.8], palm: 'down', knuckles: [0.8, 0.6, 0.12], hand: 'point'}, left: 'hip',
    leftFoot: {at: [1.2, -1.6], turn: 12}, rightFoot: {at: [1.0, 2.2], turn: -4}, visor: 0.35};
  clip('point', {name: 'Point', tags: ['versus', 'celebrate'], loop: {from: 0.8}, len: 4.4, base: 'stand', follow: {head: 0.07},
    keys: [[0, {}], [0.16, {hips: {drop: 1.5, turn: -14, shift: -0.6}, torso: {turn: -26, lean: -6, bend: -2}, head: {turn: 20}, right: {at: [11.6, 2.0, 27.0], elbow: [0.8, -0.8, -0.7], palm: 'in', knuckles: [0.1, 0.6, 0.8], hand: 'point'}, left: {at: [9.6, 5.5, 20], hand: 'fist'}, rightFoot: {at: [1.0, 0]}}, 'out'],
      [0.36, plusP(POINT, {right: {at: [15.0, 8.4, 28.2]}, torso: {turn: 18, bend: 6, lean: -8}}), 'in'], [0.75, POINT, 'settle'], [2.2, POINT], [2.5, plusP(POINT, {right: {at: [12.4, 6.4, 26.2]}, torso: {turn: 4, bend: 1, lean: -2}})], [2.68, plusP(POINT, {right: {at: [14.8, 8.2, 28.2]}, torso: {turn: 16, bend: 6, lean: -8}}), 'in'], [3.0, POINT, 'settle'], [4.4, POINT]],
    add: t => ({ru: 0.25 * S(t * 2.9) * sstep(0.7, 1, t), drop: 0.12 * S(t * 2.1) * sstep(0.7, 1, t)}), events: [[0.34, 'sound', 'whoosh']]});

  // "come on then": leaning back, a hand out palm up, the fingers curling in twice, a beat, again; the head cocked
  const BECK = {hips: {drop: 0.7, shift: 0.8, lean: 5, turn: 8, fwd: 0.5}, torso: {bend: -8, lean: -7, turn: 12, puff: 0.3}, head: {nod: -6, tilt: 12, turn: -16}, right: {at: [6.6, 11.2, 23.6], elbow: [0.7, -0.3, -1], palm: 'up', hand: {fc: -0.55, th: 0.45}}, left: 'hip',
    leftFoot: {at: [1.2, -0.6], turn: 10}, rightFoot: {at: [1.6, 1.6], turn: 12}, visor: 0.35};
  clip('beckon', {name: 'Beckon', tags: ['versus'], loop: {from: 0.6}, len: 3.3, base: 'stand', follow: {head: 0.09},
    keys: [[0, {}], [0.14, {hips: {drop: 1.5}, torso: {bend: 8}, right: {at: [9, 3, 19], hand: 'fist'}, head: {nod: 6}}, 'out'], [0.42, BECK, 'back'], [3.3, BECK]],
    add: t => { const u = t - 0.6, c = u < 0 ? -1 : u % 1.35, k = Math.max(bump(c, 0.06, 0.36, 0.14), bump(c, 0.44, 0.36, 0.14)); return {rfc: 1.0 * k, rix: 0, rwb: 0.5 * k, rf: -1.2 * k, ru: 0.9 * k, nb: -0.07 * k, cb: -0.03 * k, sx: 0.12 * S(t * 2.2), glow: 0.2 * k}; }});

  // ---------- winning ----------
  // a spec with some of its parts changed
  function plusP(a, b) { const o = Object.assign({}, a); for (const k in b) o[k] = typeof b[k] === 'object' && !Array.isArray(b[k]) && typeof o[k] === 'object' ? Object.assign({}, o[k], b[k]) : b[k]; return o; }

  // Flex. It coils, arms swept down across itself, then bursts up into a double biceps: chest filled, hips under it. It admires the
  // right arm, the weight rolling over that leg, then the left; drops, twists and throws a big one-arm flex with the other fist on its
  // hip; then gathers everything into a most-muscular crunch, shaking with it, and opens back out
  const DBL = {hips: {drop: 0.8, bend: -2}, torso: {bend: -9, puff: 0.8}, head: {nod: -5}, both: {on: 'flex'}, feet: {at: [2.4, 0], turn: 10}, visor: 0.4};
  const ADMIRE = s => plusP(DBL, {hips: {drop: 1.2, shift: 1.5 * s, lean: 7 * s, bend: -2, turn: 6 * s}, torso: {bend: -5, lean: -9 * s, turn: 12 * s, puff: 0.8}, head: {nod: 6, turn: 38 * s, tilt: 8 * s}, [s > 0 ? 'left' : 'right']: {on: 'flex', at: [13.2, 1.4, 31.6]}, [s > 0 ? 'right' : 'left']: {on: 'flex', at: [13.6, 0.2, 29.6]}});
  const ONEARM = {hips: {drop: 2.0, shift: -1.9, lean: -8, turn: -18}, torso: {bend: -6, lean: 14, turn: -16, puff: 0.8}, head: {nod: 4, turn: -26, tilt: -8}, right: {on: 'flex', at: [14.0, 1.6, 31.8]}, left: 'hip', leftFoot: {at: [4.2, 0.6], turn: 8}, rightFoot: {at: [2.4, 0], turn: 18}, visor: 0.45};
  const CRAB = {hips: {drop: 2.8, bend: 8}, torso: {bend: 18, puff: 1}, head: {nod: -18}, both: {at: [3.0, 8.8, 22.6], elbow: [1, 0.3, 0.6], palm: 'back', knuckles: [-1, 0.1, -0.2], hand: 'tight', shrug: 16}, feet: {at: [2.8, 0], turn: 12}, visor: 0.6};
  clip('flex', {name: 'Flex', tags: ['celebrate'], hits: [5.55], loop: {from: 0.75}, len: 7.2, base: 'stand', follow: {head: 0.1},
    keys: [[0, {}], [0.28, {hips: {drop: 3.4, bend: 8}, torso: {bend: 14}, head: {nod: 12}, both: {at: [4.6, 9.2, 21.8], elbow: [1, 0.2, 0.2], palm: 'back', hand: 'fist'}, visor: 0.2}, 'io'],
      [0.5, plusP(DBL, {hips: {drop: 0.2, bend: -5}, torso: {bend: -14, puff: 1}, both: {on: 'flex', at: [13.6, 0.4, 32.4]}}), 'swing'], [0.75, DBL],
      [1.15, ADMIRE(-1), 'back'], [1.95, ADMIRE(-1)], [2.4, ADMIRE(1), 'back'], [3.2, ADMIRE(1)],
      [3.5, {hips: {drop: 3.4, bend: 12, turn: 12}, torso: {bend: 14, turn: 14}, head: {nod: 8}, both: {at: [4.0, 9.4, 21.8], elbow: [1, 0.1, 0.2], hand: 'fist'}, leftFoot: {at: [2.4, 0], turn: 10}, rightFoot: {at: [2.4, 0], turn: 18}, visor: 0.2}, 'io'],
      [3.8, ONEARM, 'back'], [4.95, ONEARM],
      [5.25, plusP(DBL, {hips: {drop: 0.4, bend: -6}, torso: {bend: -14, puff: 1}, head: {nod: -14}, both: {at: [15.8, 1.4, 28.5], elbow: [0.6, -0.4, -1], palm: 'fwd', hand: 'open'}})], [5.55, CRAB, 'in'], [6.55, CRAB], [6.95, plusP(DBL, {torso: {bend: -13, puff: 1}}), 'back'], [7.2, DBL]],
    add: t => {   // the squeezes: a fist drawn in, the muscle swelling, the visor flaring, the knees giving a little; then the strain's tremble
      const r = Math.max(bump(t, 1.25, 0.34), bump(t, 1.6, 0.34), bump(t, 4.0, 0.4), bump(t, 4.45, 0.45)), l = Math.max(bump(t, 2.5, 0.34), bump(t, 2.85, 0.34)), c = sstep(5.5, 5.62, t) * (1 - sstep(6.4, 6.6, t)), b = sstep(0.4, 0.55, t) * (1 - sstep(0.7, 0.95, t));
      const R = Math.max(r, c, b), L = Math.max(l, c, b), q = 0.09 * c;
      return {ro: -0.9 * r, ru: 0.9 * r, lo: -0.9 * l, lu: 0.9 * l, rwb: 0.25 * r, lwb: 0.25 * l, rmu: 0.45 + 0.75 * R, lmu: 0.45 + 0.75 * L, puff: 0.3 * Math.max(r, l), drop: 0.35 * Math.max(r, l), nb: 0.06 * Math.max(r, l), glow: 0.5 * Math.max(R, L), lf: quake(t, q, 71), rf: quake(t, q, 67), ns: quake(t, 0.02 * c, 59), cs: quake(t, 0.012 * c, 63)};
    }, events: [[0.44, 'sound', 'flex'], [1.3, 'sound', 'squeeze'], [2.55, 'sound', 'squeeze'], [3.76, 'sound', 'flex'], [5.55, 'sound', 'flex'], [5.55, 'camera', 'shake', {k: 3}]]});

  // Fist pump. "Yes!": the fist drawn back and down as it coils, driven up over its head off the toes, then hauled down twice, elbow
  // and knee meeting, the whole body in each one; a last punch at the sky, held
  const REACH = {hips: {drop: 0.2, shift: 0.7, lean: 5, turn: 8}, torso: {bend: -8, lean: 8, turn: 12, puff: 0.5}, head: {nod: -16, turn: -10, tilt: 2}, right: {at: [12.6, 2.4, 35.2], elbow: [1, 0, -0.5], turn: -10, hand: 'tight'}, left: {at: [10.2, 4.0, 20.4], elbow: [0.8, -1, 0], hand: 'fist'}, leftFoot: {at: [1.8, 0.4], turn: 8}, rightFoot: {at: [1.8, -0.8], turn: 14, heel: 22}, visor: 0.6};
  const HAUL = {hips: {drop: 3.4, bend: 10, turn: -12, shift: -0.4}, torso: {bend: 22, lean: -9, turn: -18}, head: {nod: 4, turn: 10}, right: {at: [10.0, 7.4, 22.0], elbow: [0.7, -0.6, -1], turn: -60, bend: 20, hand: 'tight'}, left: {at: [10.4, 5.4, 20.2], elbow: [0.8, -1, 0], hand: 'fist'}, leftFoot: {at: [1.8, 0.4], turn: 8}, rightFoot: {at: [1.8, -0.8], turn: 14}, visor: 0.35};
  clip('fistpump', {name: 'Fist pump', tags: ['celebrate'], loop: {from: 0.62}, len: 3.6, base: 'stand', follow: {head: 0.07},
    keys: [[0, {}], [0.24, plusP(HAUL, {hips: {drop: 4.4, bend: 14, turn: -16, shift: -0.6}, right: {at: [12.4, 2.4, 18.8], elbow: [0.6, -1, 0], hand: 'tight', turn: 0, bend: 0}}), 'out'], [0.44, plusP(REACH, {right: {at: [12.4, 2.8, 36]}}), 'in'], [0.62, REACH, 'throw'],
      [0.84, HAUL, 'swing'], [1.06, REACH, 'io'], [1.28, HAUL, 'swing'], [1.5, REACH, 'io'], [1.72, HAUL, 'swing'], [2.0, plusP(REACH, {right: {at: [12.4, 2.8, 36]}, hips: {drop: -0.2}}), 'io'], [2.3, REACH, 'settle'], [3.1, REACH], [3.6, REACH]],
    jumps: [[1.86, 0.36, 3.2, {crouch: 0.6, land: 1.6, tuck: 0.2, pre: 0.12}]],
    add: t => ({rmu: 0.5 + 0.5 * pulse(t, [0.84, 1.28, 1.72], 0.2), squash: -0.03 * pulse(t, [0.84, 1.28, 1.72], 0.09), glow: 0.5 * pulse(t, [0.46, 0.84, 1.28, 1.72, 2.05], 0.15), sx: 0.1 * S((t - 0.62) / 2.98 * PI * 2)}),
    events: [[0.4, 'sound', 'whoosh'], [0.84, 'sound', 'pump'], [1.28, 'sound', 'pump'], [1.72, 'sound', 'pump'], [2.22, 'sound', 'land'], [2.22, 'particles', 'dust']]});

  // Jump. Down on its heels with the arms swept back, then off: arms thrown up, legs tucked, and a landing that goes through the
  // knees, the arms and the head one after another
  const LAUNCH = {hips: {drop: 0}, torso: {bend: -8, puff: 0.4}, head: {nod: -12}, both: {at: [13.6, 2.4, 33.6], elbow: [1, -0.1, -0.6], turn: 10, hand: 'open'}, feet: {at: [1.0, 0], turn: 6}, visor: 0.5};
  const CROUCH = {hips: {drop: 4.2, bend: 20}, torso: {bend: 20}, head: {nod: -10}, both: {at: [11.6, -5.6, 19.2], elbow: [0.5, -1, 0.1], hand: 'flat'}, feet: {at: [1.0, 0], turn: 6}};
  const OFF = [[0.36, CROUCH, 'io'], [0.54, LAUNCH, 'in'], [0.86, plusP(LAUNCH, {hips: {bend: 8}, torso: {bend: 6}, head: {nod: 2}, both: {at: [16.2, 2.6, 28.5], elbow: [0.7, -0.2, -1], turn: 10, hand: 'spread'}}), 'io'],
    [1.06, {hips: {drop: 0.6, bend: 4}, torso: {bend: 4}, both: {at: [15.4, 4.0, 25.5], elbow: [0.7, -0.2, -1], hand: 'open'}, feet: {at: [1.0, 0], turn: 6}}, 'io'], [1.2, {hips: {drop: 2.6, bend: 14}, torso: {bend: 14}, head: {nod: 8}, both: {at: [12.4, 4.6, 18.6], elbow: [0.6, -1, 0.2], hand: 'open'}, feet: {at: [1.0, 0], turn: 6}}, 'out']];
  // (its arms keep their own time: thrown up through the take-off, still rising as the feet leave, so they never stop dead at the top)
  const ARMS = [[0.36, CROUCH, 'io'], [0.66, LAUNCH, 'throw'], [0.9, OFF[2][1], 'io'], [1.08, OFF[3][1], 'io'], [1.24, OFF[4][1], 'soft']];
  const AIR = {jumps: [[0.5, 0.58, 10, {crouch: 0.01, land: 2.2, tuck: 0.45}]], events: [[0.5, 'sound', 'jump'], [1.08, 'sound', 'land'], [1.08, 'particles', 'dust'], [1.08, 'camera', 'shake', {k: 4}]]};
  const DONE = {hips: {drop: 0.1}, torso: {bend: -4, puff: 0.4}, head: {nod: -5}, both: {at: [11.6, 0.8, 16.4], hand: 'loose'}, feet: {at: [1.0, 0], turn: 6}};
  clip('jump', Object.assign({name: 'Jump', tags: ['move'], len: 2.1, base: 'stand', follow: {head: 0.07, wrists: 0.08},
    keys: [[0, {}], ...OFF, [1.6, DONE, 'io'], [2.1, {feet: {at: [1.0, 0], turn: 6}}, 'io']], tracks: {arms: [[0, {}], ...ARMS, [1.64, DONE, 'io'], [2.1, {}, 'io']]}}, AIR));
  // ...as a celebration: it comes up out of the landing with its fists on its hips, chest out, looks round at everyone, and goes again
  const PROUD = (s, o) => plusP({hips: {drop: 0.5, shift: 0.9 * s, lean: 5 * s}, torso: {bend: -9, lean: -5 * s, turn: 5 * s, puff: 0.7}, head: {nod: -8, turn: 20 * s, tilt: 5 * s}, both: 'hip', feet: {at: [1.0, 0], turn: 6}, visor: 0.45}, o || {});
  clip('leap', Object.assign({name: 'Jump', tags: ['celebrate'], loop: {from: 0.36}, len: 3.9, base: 'stand', layers: [['breathe', {k: 0.6}]], follow: {head: 0.08, wrists: 0.08},
    keys: [[0, {}], ...OFF, [1.62, PROUD(0), 'back'], [2.0, PROUD(1), 'io'], [2.6, PROUD(1)], [2.95, PROUD(-1), 'io'], [3.5, PROUD(-1)], [3.9, CROUCH, 'io']],
    tracks: {arms: [[0, {}], ...ARMS, [1.7, PROUD(0), 'swing'], [3.5, PROUD(0)], [3.9, CROUCH, 'io']]}}, AIR));

  // Both arms up and jumping for joy: three bounces, punching the sky with both fists, the last with a full turn, then the V held
  const VEE = {hips: {drop: 0.7, bend: -2}, torso: {bend: -9, puff: 0.7}, head: {nod: -10}, both: 'vee', feet: {at: [2.2, 0], turn: 10}, visor: 0.55}, GATHER = {hips: {drop: 1.8, bend: 8}, torso: {bend: 12}, head: {nod: 4}, both: {at: [7.2, 6.0, 22.4], elbow: [1, -0.4, -0.6], hand: 'fist'}, feet: {at: [2.2, 0], turn: 10}, visor: 0.3};
  clip('cheerup', {name: 'Hooray', tags: ['celebrate'], loop: {from: 0.3}, len: 4.6, base: 'stand', follow: {head: 0.08},
    keys: [[0, {}], [0.3, GATHER, 'out'], [0.52, VEE, 'throw'], [0.86, GATHER, 'io'], [1.08, VEE, 'throw'], [1.42, GATHER, 'io'], [1.62, {like: VEE, both: {at: [8.4, 6.4, 24.5], elbow: [1, 0, -0.8], hand: 'fist'}}, 'throw'], [2.1, VEE, 'swing'], [3.3, VEE], [3.75, plusP(VEE, {hips: {drop: 1.2, shift: 1.2, lean: 6}, torso: {bend: -8, lean: -10, puff: 0.7}, head: {tilt: 8, nod: -8}})], [4.2, plusP(VEE, {hips: {drop: 1.2, shift: -1.2, lean: -6}, torso: {bend: -8, lean: 10, puff: 0.7}, head: {tilt: -8, nod: -8}})], [4.6, GATHER, 'io']],
    jumps: [[0.38, 0.4, 4.6, {crouch: 1.2, tuck: 0.25}], [0.94, 0.4, 4.6, {crouch: 0.4, tuck: 0.25}], [1.5, 0.6, 8.4, {crouch: 0.8, tuck: 0.3, spin: 1}]],
    add: t => ({lu: 0.7 * Math.abs(S(t * PI * 3)) * sstep(2.1, 2.4, t) * (1 - sstep(3.2, 3.4, t)), ru: 0.7 * Math.abs(S(t * PI * 3)) * sstep(2.1, 2.4, t) * (1 - sstep(3.2, 3.4, t))}),
    events: [[0.38, 'sound', 'jump'], [0.94, 'sound', 'jump'], [1.5, 'sound', 'jump'], [2.1, 'sound', 'land'], [2.1, 'particles', 'confetti']]});
  
  // a wave: the hand up beside its head, the forearm swinging from the elbow, the body leaning into it
  const WAVE = {hips: {drop: 0.5, shift: 0.9, lean: 4}, torso: {lean: -8, turn: 6, puff: 0.2}, head: {tilt: 9, nod: -3}, right: {at: [14.0, 4.0, 32.6], elbow: [1, -0.1, -0.8], palm: 'fwd', hand: 'open'}, left: {at: [10.6, 0.4, 15.4], hand: 'relaxed'}, feet: {at: [0.8, 0], turn: 4}, visor: 0.35};
  clip('wave', {name: 'Wave', tags: ['celebrate'], loop: {from: 0.5}, len: 2.5, base: 'stand', follow: {head: 0.1, 'rwb': 0.05},
    keys: [[0, {}], [0.16, {hips: {drop: 1.2}, torso: {bend: 4}, right: {at: [10.5, 4, 17], hand: 'loose'}}, 'out'], [0.45, WAVE, 'back'], [2.5, WAVE]],
    add: t => { const k = sstep(0.35, 0.5, t), w = S((t - 0.5) * PI * 4); return {ro: 1.9 * w * k, ru: -0.5 * Math.abs(w) * k, rws: -0.3 * S((t - 0.56) * PI * 4) * k, cs: 0.03 * w * k, ns: 0.03 * w * k}; }});

  // Wiggle. A hop round to turn its back, into a wide squat with its hands on its knees and a look back over its shoulder; then its
  // hips swing side to side, the one going out rising, with a pop at each end; after three swings it sticks a hip out, slaps its own
  // seat and lets it ring
  const full = c => c * (1.35 - 0.35 * c * c);             // a swing (-1 to 1) that gets out to its ends sooner and lingers there
  const SWAY = 1.8, SHAKE = 3 / SWAY, WIG = SHAKE + 0.75, WTURN = 2.85;
  const WSET = {root: {}, hips: {drop: 4.6, bend: 30, fwd: -1.6}, torso: {bend: -14, turn: -22}, head: {turn: -62, nod: -4, tilt: -6}, both: {at: [10.2, 6.6, 13.8], with: 'floor', elbow: [1, -0.6, 0.2], turn: 70, bend: -20, hand: 'cup'}, feet: {at: [2.6, 0], turn: 20}, visor: 0.4};
  clip('wiggle', {name: 'Wiggle', tags: ['celebrate'], loop: {from: 0.62}, len: 0.62 + WIG, base: 'stand',
    keys: [[0, {}], [0.14, {hips: {drop: 1.6}, torso: {turn: -10}, both: {at: [11.6, 1, 18.5], hand: 'open'}}, 'out'], [0.3, {torso: {bend: -2, turn: 10}, both: {at: [14.5, 2.5, 27], elbow: [0.7, -0.4, -1], hand: 'open'}, feet: {at: [2.6, 0], turn: 20}, visor: 0.4}, 'io'], [0.62, WSET, 'back'], [0.62 + WIG, WSET]],
    jumps: [[0.14, 0.3, 4.4, {spin: WTURN / (PI * 2), crouch: 0.8, land: 1.2, tuck: 0.15, pre: 0.12}]],
    add: (t, o, all) => {
      const u = t - 0.62, on = all < 0.62 + WIG ? sstep(0, 0.14, u) : 1; if (u < 0) return {};
      let w = 0, sl = 0, off = 0;
      if (u < SHAKE) { const c = S(u * PI * 2 * SWAY); w = full(c) * Math.min(1, u / 0.15 + 0.3); }
      else { const v = u - SHAKE; off = EASE.io(cl(v / 0.14, 0, 1)) * (1 - EASE.io(cl((v - 0.42) / 0.3, 0, 1))); sl = bump(v, 0.16, 0.22, 0.07); w = -0.9 * EASE.out(Math.min(1, v / 0.14)) * (1 - EASE.io(cl((v - 0.35) / 0.4, 0, 1))) + 0.4 * ring(v, 0.23, 5.5, 0.13); }
      const a = Math.abs(w);
      return {sx: 2.0 * w, hs: -0.27 * w, ht: -0.06 * w, cs: 0.2 * w, ct: 0.05 * w, drop: 0.35 * on - 0.7 * a, ns: -0.04 * w, nb: u < SHAKE ? 0.05 * S(u * PI * 4 * SWAY) : 0,
        ro: (-1.2 - 1.4 * sl) * off + 3.4 * S(PI * off), rf: -15.2 * off + 2.0 * sl, ru: 1.2 * off, rsp: -off, rhp: off, rpf: -0.5 * off, rpu: -0.7 * off, rwt: -1.1 * off, rwb: 0.2 * off, rfc: -0.5 * off, glow: 0.35 * sl};
    }, events: [[0.14, 'sound', 'jump'], [0.62 + SHAKE + 0.23, 'sound', 'slap']]});

  // Dance: disco, 125 beats a minute, four bars round. Two bars of the point (up and out for two beats, the hips thrown the other way
  // and the free heel up; then down across itself for two), a bar of rolling its forearms, the hips ticking side to side, then one
  // more point up and a jump-spin with its arms drawn in
  const BEAT = 0.48;
  const DUP = pose({hips: {drop: 1.5, shift: 1.7, lean: 8, turn: 8}, torso: {bend: -6, lean: -11, turn: 8, puff: 0.4}, head: {turn: -24, nod: -13, tilt: 7}, right: {at: [15.8, 1.4, 31.8], elbow: [1, -0.2, -0.8], turn: 10, hand: 'point'}, left: {on: 'hip', at: [10.0, 1.2, 18.6]}, leftFoot: {at: [1.9, 0], turn: 10}, rightFoot: {at: [2.3, 0], turn: 14, heel: 24}, visor: 0.4});
  const DDN = pose({hips: {drop: 2.8, shift: -1.6, lean: -7, turn: 6, bend: 6}, torso: {bend: 14, lean: 8, turn: 20}, head: {turn: 14, nod: 8}, right: {at: [1.4, 9.0, 20.2], elbow: [1, 0.1, -0.2], reach: 14, turn: 20, hand: 'point'}, left: {on: 'hip', at: [10.0, 1.2, 18.6]}, leftFoot: {at: [1.9, 0], turn: 10, heel: 22}, rightFoot: {at: [2.3, 0], turn: 14}, visor: 0.3});
  const DROLL = pose({hips: {drop: 2.6, bend: 4}, torso: {bend: 10}, head: {nod: 2}, both: {at: [2.6, 8.8, 22.8], elbow: [1, 0.2, 0.3], palm: 'back', hand: 'fist'}, leftFoot: {at: [1.9, 0], turn: 10}, rightFoot: {at: [2.3, 0], turn: 14}, visor: 0.35});
  const DSPIN = pose({hips: {drop: 1.2}, torso: {bend: 4}, head: {nod: -4}, both: {at: [4.4, 9.4, 25], elbow: [1, 0, -1], palm: 'in', hand: 'fist'}, leftFoot: {at: [1.9, 0], turn: 10}, rightFoot: {at: [2.3, 0], turn: 14}, visor: 0.5});
  // [the beat it is in by, the pose, how many beats it takes, how]: each sets off a little ahead of its beat and hits on it
  const STEPS = [[0, DUP], [2, DDN], [4, DUP], [6, DDN], [8, DROLL, 0.8, EASE.io], [12, DUP], [14, DSPIN, 0.6, EASE.io], [15.4, DUP, 0.6, EASE.io]], AHEAD = 0.12, THROW = EASE.throw;
  function dancePose(n, names) {                         // n beats into the sixteen
    const m = n + AHEAD; let i = STEPS.length - 1; while (i && STEPS[i][0] > m) i--; const [at, to, k = 0.5, e = THROW] = STEPS[i], from = STEPS[(i || STEPS.length) - 1][1];
    const b = n % 1, hit = beat(b), w = Math.cos(n * PI), bounce = w * w, h = Math.floor(n + 0.16) % 16;   // h: the beat being struck (beat() is up to it before it comes)
    let p = mix(from, to, i ? e(cl((m - at) / k, 0, 1)) : 1, names);
    const roll = sstep(8, 8.6, n) * (1 - sstep(11.6, 12, n)), on = h < 14 ? 1 : 0, point = h < 8 || h >= 12 && h < 14 ? 1 : 0;
    p = plus(p, {drop: 0.9 * hit * on - 0.3 * bounce, squash: -0.02 * hit * on, ru: 0.9 * hit * point * (h % 4 < 2 ? 1 : -0.6), nb: 0.07 * hit, glow: 0.35 * hit});
    if (roll) { const th = n * PI * 3, q = full(w); p = plus(p, {lf: 1.5 * Math.cos(th) * roll, lu: 1.9 * S(th) * roll, rf: -1.5 * Math.cos(th) * roll, ru: -1.9 * S(th) * roll, sx: 1.7 * q * roll, hs: 0.13 * q * roll, cs: -0.16 * q * roll, ct: 0.22 * S(n * PI / 2) * roll, nt: -0.12 * S(n * PI / 2) * roll, Fp: 0.3 * Math.max(0, -q) * roll, Gp: 0.3 * Math.max(0, q) * roll}); }
    return p;
  }
  clip('dance', {name: 'Dance', tags: ['celebrate'], loop: true, len: BEAT * 16, base: 'stand', follow: {head: 0.07, wrists: 0.06}, travel: 0,
    move: (u, o, t, names) => { const k = t < 0.36 ? t / 0.36 : 1, p = dancePose(u / BEAT, k < 1 ? null : names); return k < 1 ? A.blend(pose('stand'), p, EASE.back(k), 0.36) : p; },
    jumps: [[BEAT * 14.35, 0.62, 5.6, {spin: 1, crouch: 1.2, land: 1.4, tuck: 0.2}]],
    events: [0, 2, 4, 6, 12].map(b => [b * BEAT + 0.05, 'sound', 'snap']).concat([[BEAT * 14.35, 'sound', 'jump'], [BEAT * 14.35 + 0.62, 'sound', 'land']])});

  // YUH: after the owner's video of it (2026-12-18), in its time: a hit a second. Both fists go up over its head, then are
  // hauled down to its ribs as a knee drives up, "yuh!"; up again as that foot comes down, and the other knee. The first comes straight up
  // in front of its chest; the second swings up and out to its left, the body thrown the other way and its head turned to look at it. The
  // knee sets off a little before the arms, as in the video, the heel peeling off the floor first. (Its feet stand close, so that neither kick
  // takes its head further to the side than the screens it is seen on have room for)
  const YFEET = {at: [-3.2, 0], turn: 0, air: 0, heel: 0, knee: 0}, YUP = {torso: {bend: -9, puff: 0.6}, left: {at: [13.2, 2.0, 35.6], elbow: [1, 0, -0.4], turn: -10, hand: 'tight'}, right: {at: [13.2, 2.0, 36.8], elbow: [1, 0, -0.4], turn: -10, hand: 'tight'}, visor: 0.4};
  const YUPR = plusP(YUP, {hips: {drop: 0.3, bend: -2, shift: 1.6, lean: 5, turn: -4}, torso: {bend: -9, lean: -7, turn: -5, puff: 0.6}, head: {nod: -10, tilt: 4, turn: 4}, leftFoot: YFEET, rightFoot: plusP(YFEET, {heel: 26})});
  const YUPL = plusP(YUP, {hips: {drop: 0.3, bend: -2, shift: -1.4, lean: -4, turn: 4}, torso: {bend: -9, lean: 5, turn: 5, puff: 0.6}, head: {nod: -10, tilt: -2, turn: -4}, right: {at: [14.2, 2.4, 35.8], elbow: [1, 0, -0.4], turn: -10, hand: 'tight'}, rightFoot: YFEET, leftFoot: plusP(YFEET, {heel: 26})});
  const YRIBS = {right: {at: [10.8, 3.0, 20.4], elbow: [0.7, -1, -0.1], palm: 'up', knuckles: [0.1, 1, 0.2], hand: 'tight'}, left: {at: [13.6, 3.2, 20.8], elbow: [0.6, -1, -0.2], palm: 'up', knuckles: [0.4, 1, 0.1], hand: 'tight'}};
  const YHITR = plusP(YRIBS, {hips: {drop: 1.5, bend: -14, shift: 3.4, lean: 7, turn: 8}, torso: {bend: 7, lean: -8, turn: -6, puff: 0.4}, head: {nod: -8, tilt: -4, turn: 0}, leftFoot: YFEET, rightFoot: {at: [-0.8, 8.2, 7.0], air: 1, turn: 0, heel: 8, knee: 10}, visor: 0.9});
  const YHITL = plusP(YRIBS, {hips: {drop: 0.7, bend: -8, shift: -1.4, lean: -13, turn: 8}, torso: {bend: 3, lean: -6, turn: 6, puff: 0.4}, head: {nod: 0, tilt: 7, turn: 20}, right: {at: [9.2, 6.2, 20.0], elbow: [0.8, -1, -0.1], palm: 'up', knuckles: [-0.2, 1, 0.2], hand: 'tight'}, left: {at: [13.2, 0.8, 22], elbow: [0.6, -1, -0.1], palm: 'up', knuckles: [0.5, 1, 0.2], hand: 'tight'},
    rightFoot: YFEET, leftFoot: {at: [5.0, 6.8, 6.9], air: 1, turn: 16, heel: -8, knee: 16}, visor: 0.9});
  const YLAND = s => ({hips: {drop: 1.8, bend: 4, shift: 0.6 * s, lean: s, turn: 0}, torso: {bend: 2, lean: 0, turn: 0, puff: 0.4}, head: {nod: 0, tilt: 0, turn: 0}, feet: YFEET, visor: 0.4});   // both feet down, the knees taking it, the weight on its way across
  const YT = 0.62, YARM = [[0.74, YUPR], [1.02, YHITR, 'throw'], [1.16, YHITR], [1.54, YUPL, 'io'], [1.76, YUPL], [2.07, YHITL, 'throw'], [2.18, YHITL], [2.56, YUPR, 'io'], [2.62, YUPR]];
  clip('yuh', {name: 'YUH', tags: ['celebrate'], loop: {from: YT}, len: YT + 2, base: 'stand', follow: {head: 0.06}, hits: [1.0, 2.0],
    keys: [[0, {}], [0.22, {hips: {drop: 2.0, bend: 8}, torso: {bend: 12}, head: {nod: 6}, feet: YFEET, visor: 0.25}, 'out'], [YT, YUPR, 'io'],
      [0.97, YHITR, 'throw'], [1.14, YHITR], [1.42, YLAND(1), 'io'], [1.6, YUPL, 'io'], [1.66, YUPL], [2.0, YHITL, 'throw'], [2.17, YHITL], [2.44, YLAND(-1), 'io'], [YT + 2, YUPR, 'io']],
    tracks: {arms: [[0, {}], [0.22, {both: {at: [10.4, 3.4, 18.6], elbow: [0.8, -1, 0], hand: 'fist'}}, 'out'], [0.56, YUPR, 'io'], ...YARM]},
    add: t => { const h = bump(t, 0.93, 0.4, 0.08) + bump(t, 1.96, 0.4, 0.08), l = bump(t, 1.35, 0.26, 0.08) + bump(t, 2.37, 0.25, 0.08); return {squash: -0.018 * h - 0.02 * l, nb: -0.08 * h, drop: 0.5 * h + 0.4 * l, rmu: 0.5 * h, lmu: 0.5 * h, glow: 0.3 * h}; },
    events: [[0.97, 'sound', 'yuh1'], [1.97, 'sound', 'yuh2']]});   // (the owner's own two shouts, where they are in the video: each begins as the knee gets there and is loudest as the fists do)

  // dances from motion capture
  for (const id in G.LF_DANCES || {}) A.capture(id, G.LF_DANCES[id], {name: {gangnam: 'Gangnam'}[id] || id});


  // ---------- the dances everyone knows ----------
  // Floss: both fists swung to one side, the far arm crossing over the hips, the hips thrown the other way; three swings with the arms
  // crossing front, back, front, then the same beginning to the other side
  const FLB = 0.27, FLW = (s, back) => { const near = {at: [15.4, 0.4, 18.4], elbow: [0.6, -1, -0.2], turn: 20, hand: 'fist'}, far = {at: back ? [7.6, -6.2, 18.6] : [3.4, 8.3, 19.6], elbow: [1, back ? -0.6 : 0.3, 0.1], turn: 20, hand: 'fist'};
    return {hips: {drop: 1.5, shift: -2.1 * s, lean: -10 * s, bend: 3, turn: -5 * s}, torso: {bend: 4, lean: 12 * s, turn: 8 * s}, head: {nod: -3, tilt: -5 * s, turn: 3 * s}, left: s > 0 ? near : far, right: s > 0 ? far : near, feet: {at: [1.3, 0], turn: 8}, visor: 0.4}; };
  clip('floss', {name: 'Floss', tags: ['celebrate', 'dance'], loop: {from: 0.4}, len: 0.4 + FLB * 6, base: 'stand', follow: {head: 0.07, wrists: 0.05},
    keys: [[0, {}], [0.2, {hips: {drop: 1.8}, torso: {bend: 6}, both: {at: [12.6, 1.5, 17], hand: 'fist'}, feet: {at: [1.3, 0], turn: 8}}, 'io'], [0.4, FLW(-1, false), 'soft'], ...[[1, false], [-1, true], [1, false], [-1, false], [1, true], [-1, false]].map(([s, b], i) => [0.4 + FLB * (i + 1), FLW(s, b), 'soft'])],
    add: t => { const b = t < 0.4 ? 0 : S((t - 0.4) / FLB * PI); return {drop: -0.5 * Math.abs(b), glow: 0.15 * Math.abs(b)}; }});

  // Goggles: the heel-tap strut. Up on one foot, the other heel tapped out in front twice, then the other side, arms swinging loose;
  // then it stops dead, a finger up either side of its goggles, and has a good look at you
  const GB = 0.24, GSWING = s => ({hips: {drop: 1.5, bend: 5, shift: 2.3 * s, lean: 5 * s, turn: -9 * s}, torso: {bend: 9, turn: 12 * s, lean: -4 * s}, head: {nod: -4, tilt: 5 * s, turn: -5 * s}, left: {at: [12.2, 1.6 + 5.4 * s, 19.6], elbow: [0.8, -1, 0], turn: 10, hand: 'loose'}, right: {at: [12.2, 1.6 - 5.4 * s, 19.6], elbow: [0.8, -1, 0], turn: 10, hand: 'loose'}, feet: {at: [0.2, 0], turn: 0}, visor: 0.3});
  const GOGG = t => ({hips: {drop: 1.9, bend: 2, shift: 1.1 * t, lean: 3 * t}, torso: {bend: -2, lean: -3 * t}, head: {nod: 22, tilt: 6 * t, turn: 4 * t}, both: {at: [9, 8.8, 29.8], elbow: [1, 0.1, -0.5], palm: 'in', knuckles: [-0.2, 0.1, 1], shrug: 16, hand: {fc: 0.02, ix: 1, th: 0.4}}, feet: {at: [0.9, 0], turn: 4}, visor: 0.9});
  clip('goggles', {name: 'Goggles', tags: ['celebrate', 'dance'], loop: {from: 0.3}, len: 0.3 + GB * 22, base: 'stand', follow: {head: 0.08, wrists: 0.07}, hits: [0.3 + GB * 16.5],
    keys: [[0, {}], [0.3, GSWING(1), 'io'], ...Array.from({length: 8}, (_, i) => [0.3 + GB * 2 * (i + 1), GSWING(i % 2 ? 1 : -1), 'soft']), [0.3 + GB * 16.8, GOGG(1), 'back'], [0.3 + GB * 18.5, GOGG(1)], [0.3 + GB * 19, GOGG(-1), 'io'], [0.3 + GB * 20.6, GOGG(-1)], [0.3 + GB * 22, GSWING(1), 'io']],
    add: t => {
      const n = (t - 0.3) / GB; if (n < 0 || n > 16.2) return {}; const on = sstep(0, 0.4, n) * (1 - sstep(15.6, 16.2, n)), i = Math.floor(n / 2), s = i % 2 ? 1 : -1, u = n % 1, tap = S(PI * u) ** 1.4, hop = Math.abs(S(n * PI));   // (s: which foot taps: twice, a beat each)
      const f = s > 0 ? 'F' : 'G', out = 1 - sstep(1.75, 2, n % 2) * 1; return {[f + 'f']: (2.6 + 3.2 * tap) * on * out * sstep(0, 0.25, n % 2), [f + 'u']: (0.5 + 1.5 * (1 - tap)) * Math.min(1, on * 6) * Math.min(1, out * 6) * sstep(0, 0.09, n % 2), [f + 'p']: -0.42 * on * out * sstep(0, 0.25, n % 2), drop: 0.5 * on - 0.9 * hop * on, nb: 0.05 * hop * on, glow: 0.12 * hop * on};
    }, events: [[0.3 + GB * 16.5, 'sound', 'snap']]});

  // 6 7: palms up, weighing the one against the other, up and down, the whole body tipping with them; then a shrug of a pause, and again
  const SVB = 0.33, SVN = s => ({hips: {drop: 1.1, shift: 0.9 * s, lean: 5 * s}, torso: {bend: -2, lean: -9 * s, turn: 5 * s}, head: {nod: -3, tilt: -8 * s, turn: 4 * s}, left: {at: [12.4, 6.0, 23.4 - 4.4 * s], elbow: [0.8, -0.8, -0.7], palm: 'up', knuckles: [0.8, 0.5, 0], hand: 'open', shrug: 4 - 8 * s}, right: {at: [12.4, 6.0, 23.4 + 4.4 * s], elbow: [0.8, -0.8, -0.7], palm: 'up', knuckles: [0.8, 0.5, 0], hand: 'open', shrug: 4 + 8 * s}, feet: {at: [1.0, 0], turn: 6}, visor: 0.4});
  clip('sixseven', {name: '6 7', tags: ['celebrate', 'dance'], loop: {from: 0.4}, len: 0.4 + SVB * 8, base: 'stand', follow: {head: 0.1, wrists: 0.05},
    keys: [[0, {}], [0.18, {hips: {drop: 1.4}, torso: {bend: 5}, both: {at: [10.6, 5.5, 18.5], palm: 'up', hand: 'cup'}, feet: {at: [1.0, 0], turn: 6}}, 'out'], [0.4, SVN(1), 'back'], ...Array.from({length: 8}, (_, i) => [0.4 + SVB * (i + 1), SVN(i % 2 ? 1 : -1), 'soft'])],
    add: t => { const b = t < 0.4 ? 0 : Math.abs(S((t - 0.4) / SVB * PI)); return {drop: 0.55 * b, nb: 0.05 * b}; }});

  // Aura: calm as you like, as if it stood at the front of a boat. One arm laid out long to the side while the other folds in, over to the other
  // side, the forearms rolled round each other, then a long slow point with a hand on its heart; the knees never stop rocking
  const AUB = 0.5, AU0 = 0.75, AUL = s => ({hips: {drop: 1.5, shift: 1.5 * s, lean: 5 * s, turn: 8 * s}, torso: {bend: -3, lean: -6 * s, turn: 14 * s, puff: 0.2}, head: {nod: -5, tilt: 4 * s, turn: 18 * s}, [s > 0 ? 'left' : 'right']: {at: [16.6, 3.0, 25.6], elbow: [0.6, -0.6, -0.9], palm: 'down', hand: 'flat'}, [s > 0 ? 'right' : 'left']: {at: [1.4, 9.4, 23.4], elbow: [1, 0, -0.1], palm: 'down', hand: 'flat'}, feet: {at: [1.4, 0], turn: 8}, visor: 0.3});
  const AUR = {hips: {drop: 2.0, bend: 3}, torso: {bend: 5}, head: {nod: -2}, both: {at: [2.8, 9.2, 23.2], elbow: [1, 0.1, 0.2], palm: 'back', hand: 'fist'}, feet: {at: [1.4, 0], turn: 8}, visor: 0.3};
  const AUP = {hips: {drop: 1.6, shift: -1.4, lean: -5, turn: -6}, torso: {bend: -5, lean: 6, turn: -8, puff: 0.4}, head: {nod: -7, tilt: -6, turn: -16}, right: {at: [15.6, 5.4, 28.6], elbow: [0.8, -0.5, -0.8], palm: 'down', knuckles: [0.9, 0.35, 0.25], hand: 'point'}, left: {on: 'heart', at: [1.2, 8.6, 23.6], hand: 'flat'}, feet: {at: [1.4, 0], turn: 8}, visor: 0.6};
  clip('aura', {name: 'Aura', tags: ['celebrate', 'dance'], loop: {from: AU0}, len: AU0 + AUB * 14, base: 'stand', follow: {head: 0.14, wrists: 0.12},
    keys: [[0, {}], [0.3, {hips: {drop: 1.6}, torso: {bend: 3}, both: {at: [13, 5.5, 19.4], palm: 'down', hand: 'flat'}, feet: {at: [1.4, 0], turn: 8}, visor: 0.2}, 'io'], [AU0, AUL(1), 'io'], [AU0 + AUB, AUL(1)], [AU0 + AUB * 2, AUL(-1), 'io'], [AU0 + AUB * 3, AUL(-1)], [AU0 + AUB * 4, AUL(1), 'io'], [AU0 + AUB * 5, AUL(1)], [AU0 + AUB * 5.8, AUR, 'io'], [AU0 + AUB * 9, AUR], [AU0 + AUB * 9.9, AUP, 'io'], [AU0 + AUB * 12.6, AUP], [AU0 + AUB * 14, AUL(1), 'io']],
    add: t => {
      const n = (t - AU0) / AUB, on = sstep(0, 0.5, n), w = S(n * PI), r = sstep(5.5, 6, n) * (1 - sstep(8.8, 9.3, n)), th = -n * PI * 1.75;
      return {drop: 0.35 * (0.5 - 0.5 * Math.cos(n * PI * 2)) * on, sx: 0.5 * w * r, cs: -0.06 * w * r, lf: 1.7 * Math.cos(th) * r, lu: 2.0 * S(th) * r, rf: -1.7 * Math.cos(th) * r, ru: -2.0 * S(th) * r, nt: 0.1 * S(n * PI / 2) * r};
    }});

  // The Robot: every move struck and stopped dead, the bend of each arm kept square: up and down like a cactus, over the other way, both
  // forearms out in front and the body turned on its spindle, then it tips forward from the hips with its arms left dangling, and jerks back up
  const RBB = 0.42, RUP = {at: [13.4, 2.6, 32.4], elbow: [1, 0.1, 0.1], palm: 'fwd', hand: 'flat'}, RDN = {at: [13.6, 2.2, 18.6], elbow: [1, -0.1, 0.5], palm: 'back', hand: 'flat'}, RFW = {at: [8.6, 8.8, 22.6], elbow: [0.6, -1, -0.5], palm: 'in', knuckles: [0, 1, 0.05], hand: 'flat'}, RFT = {at: [1.2, 0], turn: 4};
  const RBT = [
    {left: RUP, right: RDN, head: {turn: 34}, torso: {turn: 0}, hips: {drop: 0.6}}, {left: RDN, right: RUP, head: {turn: -34}, torso: {turn: 0}, hips: {drop: 0.6}},
    {left: RUP, right: RUP, head: {turn: 0}, torso: {turn: 0}, hips: {drop: 1.4}}, {both: RFW, head: {turn: 0}, torso: {turn: 0}, hips: {drop: 0.6}},
    {both: RFW, head: {turn: 0}, torso: {turn: 34}, hips: {drop: 0.8, turn: 12}}, {both: RFW, head: {turn: 0}, torso: {turn: -34}, hips: {drop: 0.8, turn: -12}}, {left: {...RFW, at: [8.6, 8.8, 26.4]}, right: {...RFW, at: [8.6, 8.2, 19.2]}, head: {turn: 0, tilt: 12}, torso: {turn: 0}, hips: {drop: 0.8}},
    {left: {...RFW, at: [8.6, 8.2, 19.2]}, right: {...RFW, at: [8.6, 8.8, 26.4]}, head: {turn: 0, tilt: -12}, torso: {turn: 0}, hips: {drop: 0.8}},
    {both: {at: [12.2, 8.6, 17.0], with: 'floor', elbow: [1, 0, 0.4], palm: 'back', hand: 'relaxed'}, head: {turn: 0, nod: 10}, torso: {bend: 32}, hips: {drop: 1.2, bend: 14, fwd: -1.4}}, {both: {at: [12.2, 8.6, 17.0], with: 'floor', elbow: [1, 0, 0.4], palm: 'back', hand: 'relaxed'}, head: {turn: 0, nod: 10, tilt: 14}, torso: {bend: 32}, hips: {drop: 1.2, bend: 14, fwd: -1.4}}
  ].map(p => ({...p, feet: RFT, visor: 0.5}));
  clip('robot', {name: 'Robot', tags: ['celebrate', 'dance'], loop: {from: 0.3}, len: 0.3 + RBB * 12, base: 'stand',
    keys: [[0, {}], [0.3, RBT[0], 'settle'], ...[0, 1, 1, 2, 3, 4, 5, 6, 7, 8, 9].flatMap((q, i, l) => i ? [[0.3 + RBB * i, RBT[l[i - 1]]], [0.3 + RBB * i + (q >= 8 ? 0.32 : 0.25), RBT[q], 'swing']] : []), [0.3 + RBB * 11, RBT[9]], [0.3 + RBB * 11.7, RBT[0], 'swing'], [0.3 + RBB * 12, RBT[0]]],
    add: t => { const n = (t - 0.3) / RBB, b = n < 0 ? 0 : beat(n % 1, 6), d = n > 9 && n < 11.2 ? S((n - 9) * PI * 2.2) * sstep(9, 9.5, n) * (1 - sstep(10.8, 11.2, n)) : 0; return {glow: 0.4 * b, lo: 1.4 * d, ro: -1.4 * d}; }});

  // Shuffle: the running man. Turned to one side, the front foot skates back as the other knee drives up and stamps down in front, a step a
  // beat, the arms pumping across; eight of them, then a hop round and eight to the other side
  const SHB = 0.26, SHT = 0.4 + SHB * 20, SHY = 36, SHA = 0.4 + SHB * 8, SHC = 0.4 + SHB * 18;
  const SHP = y => ({root: {turn: y}, hips: {drop: 1.7, bend: 4}, torso: {bend: 9}, head: {nod: -6, turn: -y * 0.6}, both: {at: [11.6, 4.0, 22.2], elbow: [0.8, -1, -0.4], turn: 10, hand: 'fist'}, visor: 0.35});
  clip('shuffle', {name: 'Shuffle', tags: ['celebrate', 'dance'], loop: {from: 0.4}, len: SHT, base: 'stand', follow: {head: 0.06, wrists: 0.05}, jumps: [[SHA + 0.02, 0.48, 3, {crouch: 0, land: 0.6, tuck: 0.3}], [SHC + 0.02, 0.48, 3, {crouch: 0, land: 0.6, tuck: 0.3}]],
    keys: [[0, {}], [0.4, SHP(SHY), 'io'], [SHA + 0.02, SHP(SHY)], [SHA + 0.5, SHP(-SHY), 'soft'], [SHC + 0.02, SHP(-SHY)], [SHT - 0.02, SHP(SHY), 'soft'], [SHT, SHP(SHY)]],
    add: t => {
      const n = (t - 0.4) / SHB, z = 3.0; if (n <= 0) { const k = sstep(0.12, 0.38, t), up = Math.min(1.3, 14 * sstep(0.02, 0.12, t)) * (1 - sstep(0.36, 0.4, t)); return {Ff: z * k, Gf: -z * k, Fu: up, Gu: up, lf: -5.2 * k, rf: 5.2 * k, lu: -1.6 * k, ru: 3 * k, ro: -2.4 * k, ct: 0.22 * k, ht: -0.12 * k}; }
      const m = n % 10, hop = m >= 8, i = hop ? (n % 20 >= 10 ? 1 : 0) : Math.floor(m) + (n % 20 >= 10 ? 1 : 0), u = hop ? (m - 8) / 2 : m % 1, a = i % 2 ? 'G' : 'F', b = i % 2 ? 'F' : 'G', g = EASE.soft(u);   // (a: the foot in front, that skates back; b: the one that drives up from behind and stamps)
      const up = S(PI * u), w = (i % 2 ? -1 : 1) * (1 - 2 * g), k = hop ? 0.3 : 1;
      return {[a + 'f']: z - 2 * z * g, [a + 'u']: 0.14 * Math.min(1, up * 5), [b + 'f']: -z + 2 * z * g + 1.2 * up * k, [b + 'u']: 5.2 * up ** 1.15 * k, [b + 'p']: 0.45 * Math.max(0, S(PI * Math.min(1, u * 1.7))) * k, drop: -0.9 * up, cb: 0.07 * up, ct: 0.22 * w, ht: -0.12 * w, lf: -5.2 * w, rf: 5.2 * w, lu: 3.0 * Math.max(0, -w) - 1.6 * Math.max(0, w), ru: 3.0 * Math.max(0, w) - 1.6 * Math.max(0, -w), lo: -2.4 * Math.max(0, -w), ro: -2.4 * Math.max(0, w), nb: 0.06 * up, glow: 0.2 * beat(u, 6)};
    }});

  // Moonwalk: side on, a hand at its brim, gliding backward one long smooth step after another, the weight always on the toe of the foot
  // that looks to be walking; a spin on the spot, a pose struck dead with the head snapped round to you, then back the other way
  // (the owner, 2026-12-22: its hands were "flipped outward" and the one at its brim "upside down": the hanging hands face its legs now, and the
  // brim hand is flat at the side of its visor, palm in, fingers up to the brim, as the Smooth One's tip of the helmet is too)
  const MW0 = 0.5, MWS = 0.46, MWN = 5, MWG = MWS * MWN, MWP = 1.5, MWH = MW0 + MWG + MWP, MWL = MW0 + (MWG + MWP) * 2, MWX = 4.6, MWA = 62;
  const MWK = {hips: {drop: 1.5, bend: 3, fwd: 0.3}, torso: {bend: 9}, head: {nod: 6, turn: 0}, both: {at: [11.6, 1.4, 18.6], elbow: [0.8, -1, 0], palm: 'in', knuckles: [0, 0.3, -1], hand: 'relaxed'}, visor: 0.25}, MWT = {...MWK, both: {at: [9, 6.5, 21], hand: 'fist'}, hips: {drop: 2.2, bend: 3}};
  const MWZ = d => ({hips: {drop: 1.2, shift: 0, bend: 2}, torso: {bend: 3, turn: -8 * d}, head: {nod: 12, turn: -46 * d, tilt: -6 * d}, [d > 0 ? 'left' : 'right']: {at: [10.2, 7.2, 32.8], elbow: [1, -0.2, -0.3], palm: 'in', knuckles: [-0.3, 0.3, 0.9], shrug: 12, hand: 'open'}, [d > 0 ? 'right' : 'left']: {at: [14.6, -2.4, 18.6], elbow: [0.8, -1, 0], palm: 'in', knuckles: [0.3, -0.2, -1], hand: 'open'}, visor: 0.75});
  const MWR = (h, d) => [[h + MWG, MWK], [h + MWG + 0.1, MWT, 'out'], [h + MWG + 0.6, MWZ(d), 'io'], [h + MWG + MWP - 0.3, MWZ(d)], [h + MWG + MWP, MWK, 'io']];
  // (it starts on its own left, facing the way it leaves; the way it is turned and where it is are in add: in the keys, its feet would step after them)
  clip('moonwalk', {name: 'Moonwalk', tags: ['celebrate', 'dance'], loop: {from: MW0}, len: MWL, base: 'stand', follow: {wrists: 0.08}, hits: [MW0 + MWG + 0.62, MWH + MWG + 0.62],
    keys: [[0, {}], [MW0, MWK, 'io'], ...MWR(MW0, -1), ...MWR(MWH, 1)],
    add: t => {
      const q = t < MW0 ? -1 : (t - MW0) % (MWG + MWP), z = 3.1, d = t >= MWH && t < MWL ? -1 : 1, o = {x: d * MWX * (1 - 2 * cl(q / MWG, 0, 1)), yaw: ((d > 0 ? 0 : 360) + d * MWA + (360 - 2 * d * MWA) * EASE.soft(cl((q - MWG - 0.08) / 0.56, 0, 1)) * (q >= MWG ? 1 : 0)) * D2R};
      if (q < 0) { const k = sstep(0.18, MW0 - 0.06, t), up = Math.min(1.3, 14 * sstep(0.04, 0.16, t)) * (1 - sstep(MW0 - 0.06, MW0, t)); return {Ff: z * k, Gf: -z * k, Gp: 0.95 * k, Fu: up, Gu: up, x: MWX * k, yaw: MWA * D2R * k}; }
      if (q >= MWG) {                                    // the spin: both feet off the floor by a hair, drawn together, apart again as it stops, up on one toe; then back to the stride it sets off with
        const v = q - MWG, f0 = z * (1 - sstep(0, 0.2, v)), P = sstep(0.36, 0.66, v) * (1 - sstep(1.08, 1.26, v)), f1 = z * sstep(1.12, 1.4, v), air = 0.2 * sstep(0, 0.06, v) * (1 - sstep(0.72, 0.8, v)) + 1.1 * bump(v, 1.02, 0.46, 0.2);
        const [A, B] = MWN % 2 ? ['G', 'F'] : ['F', 'G'], pa = 0, pb = 0.95 * (1 - sstep(0, 0.2, v)), r = {x: o.x, yaw: o.yaw, Ff: 2.2 * P + f1, Gf: -1.4 * P - f1, Fu: air, Gu: air, Fp: 0, Gp: 0.95 * Math.max(0.85 * P, sstep(1.1, 1.4, v)), glow: 0.3 * bump(v, 0.6, 0.5, 0.05)};
        r[A + 'f'] += f0; r[B + 'f'] -= f0; r[B + 'p'] += pb; return r;
      }
      const i = Math.floor(q / MWS), u = (q % MWS) / MWS, a = i % 2 ? 'G' : 'F', b = i % 2 ? 'F' : 'G', g = EASE.soft(u), h = S(PI * u), w = (i % 2 ? -1 : 1) * Math.cos(PI * u);   // (a: the flat foot, gliding from front to back; b: the one up on its toe, behind, that comes to be the front one)
      o[a + 'f'] = z - 2 * z * g; o[b + 'f'] = -z + 2 * z * g; o[a + 'u'] = o[b + 'u'] = 0.14 * Math.min(1, h * 14);
      o[b + 'p'] = 0.95 * (1 - sstep(0.7, 1, u)); o[a + 'p'] = 0.95 * sstep(0.78, 1, u);
      o.drop = 0.35 * h; o.cb = 0.05 * h; o.nb = 0.07 * S(PI * 2 * u + 0.6) - 0.04; const on = sstep(0, 0.4, q) * (1 - sstep(MWG - 0.3, MWG, q)); o.lf = -5 * w * on; o.rf = 5 * w * on; o.lu = 1.2 * Math.abs(w) * on; o.ru = 1.2 * Math.abs(w) * on; o.ct = 0.12 * w * on;
      return o;
    }});

  // Tube Man: the one outside every car lot. Its feet are nailed down and the air does the rest: thrown about from the knees up, both arms
  // whipping overhead, folded right over in the middle and blown straight again
  const TM = 4.8, TW = PI * 2 / TM;
  clip('tubeman', {name: 'Tube Man', tags: ['celebrate', 'dance'], loop: {from: 1.0}, len: 1.0 + TM, base: 'stand', follow: {head: 0.12, wrists: 0.1},
    keys: [[0, {}], [0.22, {hips: {drop: 2.4}, torso: {bend: 18}, head: {nod: 14}, both: {at: [13.2, 4.6, 17], hand: 'relaxed'}, feet: {at: [1.2, 0], turn: 6}}, 'out'], [0.5, {hips: {drop: 0.6}, torso: {bend: -4}, head: {nod: -8}, both: {at: [14.6, 1.6, 33.4], elbow: [0.9, -0.3, -0.6], hand: 'spread'}, feet: {at: [1.2, 0], turn: 6}, visor: 0.6}, 'out'], [1.0 + TM, {hips: {drop: 0.6}, torso: {bend: -4}, head: {nod: -8}, both: {at: [14.6, 1.6, 33.4], elbow: [0.9, -0.3, -0.6], hand: 'spread'}, feet: {at: [1.2, 0], turn: 6}, visor: 0.6}]],
    add: t => {
      const v = t - 0.5; if (v < 0) return {}; const on = sstep(0, 0.5, v), a = S(v * TW * 4), b = S(v * TW * 4 - 0.9), c = S(v * TW * 7 + 0.6), d = S(v * TW * 9 - 0.4), n = v % TM;
      const fold = sstep(2.0, 2.3, n) - sstep(2.5, 2.8, n), pop = bump(n, 2.8, 0.7, 0.12);   // folded over in the middle, then blown out and up again
      // (the arms whip round their shoulders: how far up each points, from just under level to nearly straight up)
      const arm = (k, w) => { const th = (0.48 + 0.4 * k * on) * (1 - fold) - 0.45 * fold, f = on * (1.6 + 2 * w) + 1.6 * fold, r = Math.sqrt(11.4 ** 2 - (f + 1.6) ** 2); return [6 + r * Math.cos(th) - 14.6, 25.5 + r * S(th) - 33.4, f]; };
      const L = arm(0.62 * c - 0.38 * b, S(v * TW * 6)), R = arm(0.62 * d + 0.38 * b, S(v * TW * 6 + 2));
      return {sx: 1.7 * a * on, hs: 0.16 * a * on, cs: (0.30 * b + 0.08 * c) * on * (1 - 0.6 * fold), ct: 0.16 * c * on, cb: on * (0.1 * S(v * TW * 5)) + 0.5 * fold - 0.1 * pop, hb: 0.16 * fold, sy: -1.5 * fold, drop: 0.5 * Math.abs(a) * on + 1.4 * fold - 0.3 * pop, ns: -0.2 * b * on, nb: 0.18 * d * on * (1 - fold) + 0.2 * fold, nt: 0.2 * c * on,
        lo: L[0] * on, lu: L[1] * on, lf: L[2], ro: R[0] * on, ru: R[1] * on, rf: R[2], lwb: 0.4 * c * on, rwb: 0.4 * d * on, lwt: 0.3 * d * on, rwt: -0.3 * c * on, glow: 0.3 * pop};
    }});

  // Kicks: down in a squat with its arms folded, hopping from foot to foot as the other leg shoots out in front; eight, then up with its
  // arms thrown wide, and down again
  const KB = 0.3, KSQ = {hips: {drop: 4.6, bend: -4}, torso: {bend: 12}, head: {nod: -2}, left: {on: 'crossed', hand: 'fist'}, right: {on: 'crossed', at: [-0.2, 10.0, 23.3]}, feet: {at: [-2.6, 0], turn: 4}, rightFoot: {at: [-3.4, 0]}, visor: 0.35};
  const KUP = {hips: {drop: 0.3}, torso: {bend: -8, puff: 0.5}, head: {nod: -8}, both: {at: [15.4, 2.4, 31], elbow: [0.6, -0.5, -0.8], palm: 'fwd', hand: 'open'}, feet: {at: [1.2, 0], turn: 10}, visor: 0.9};
  clip('kicks', {name: 'Kicks', tags: ['celebrate', 'dance'], loop: {from: 0.5}, len: 0.5 + KB * 12, base: 'stand', follow: {head: 0.07}, hits: [0.5 + KB * 9.1],
    keys: [[0, {}], [0.26, {hips: {drop: 1.6}, torso: {bend: -3}, both: {at: [14.8, 4, 23.4], elbow: [0.7, -0.5, -1], palm: 'fwd', hand: 'open'}, feet: {at: [-2.6, 0], turn: 4}, rightFoot: {at: [-3.4, 0]}}, 'out'], [0.5, KSQ, 'io'], [0.5 + KB * 8, KSQ], [0.5 + KB * 9.1, KUP, 'back'], [0.5 + KB * 10.5, KUP], [0.5 + KB * 11.3, {hips: {drop: 1.6}, torso: {bend: -3}, both: {at: [14.8, 4, 23.4], elbow: [0.7, -0.5, -1], palm: 'fwd', hand: 'open'}, feet: {at: [-2.6, 0], turn: 4}, rightFoot: {at: [-3.4, 0]}, visor: 0.5}, 'io'], [0.5 + KB * 12, KSQ, 'io']],
    add: t => {
      const n = (t - 0.5) / KB; if (n < 0 || n >= 8) return {}; const i = Math.floor(n), u = n % 1, on = Math.min(1, n * 2 + 0.2) * (1 - sstep(7.7, 8, n)), s = i % 2 ? -1 : 1, f = s > 0 ? 'F' : 'G', k = sstep(0, 0.3, u) * (1 - sstep(0.66, 1, u)), hop = S(PI * u);
      return {[f + 'f']: 7.2 * k * on, [f + 'u']: (s > 0 ? 1.8 : 2.6) * k * on + 0.6 * Math.min(1, hop * 3) * on, [f + 'o']: 3.4 * k * on, [f + 'p']: -0.5 * k * on, sx: -2.6 * s * k * on, drop: -0.9 * hop * on, cb: -0.05 * k * on, hs: 0.05 * s * k * on, cs: -0.07 * s * k * on, nt: 0.08 * s * k * on, lu: 0.4 * hop * on, ru: 0.4 * hop * on, glow: 0.2 * k * on};
    }});

  // ---------- the celebrations everyone does ----------
  // Dab: arms out as it winds up, then snapped across, the helmet dropped into the crook of one elbow and the other arm thrown up and out
  // behind it; held, up for a look, then the same to the other side
  const DAB = {hips: {drop: 1.6, shift: 1.2, lean: 5, bend: 3}, torso: {bend: -3, lean: 13, turn: 2}, head: {nod: 25, turn: 16, tilt: 14}, left: {at: [4.4, 11.1, 29.4], elbow: [1, 0.5, 0.2], palm: 'down', knuckles: [-0.8, 0.2, 0.6], shrug: 14, reach: 16, hand: 'flat'}, right: {at: [16.0, 1.4, 32.6], elbow: [0.4, -0.6, -0.8], palm: 'fwd', knuckles: [0.8, 0, 0.6], hand: 'flat'}, feet: {at: [2.0, 0], turn: 8}, visor: 0.3};
  const DAW = {hips: {drop: 1.4}, torso: {bend: -3}, head: {nod: -6}, both: {at: [14.2, 5.0, 24.6], elbow: [0.8, -0.5, -0.8], palm: 'fwd', hand: 'open'}, feet: {at: [2.0, 0], turn: 8}, visor: 0.5}, DAM = pose({right: {at: [5.4, 11.4, 28.6], shrug: 7, reach: 16}, head: {nod: 22, tilt: -12}}, A.mirror(pose(DAB)));
  clip('dab', {name: 'Dab', tags: ['versus', 'celebrate'], loop: {from: 0.55}, len: 4.4, base: 'stand', follow: {head: 0.06, wrists: 0.05}, hits: [0.4, 2.7],
    keys: [[0, {}], [0.2, DAW, 'out'], [0.4, DAB, 'in'], [0.55, DAB, 'settle'], [2.2, DAB], [2.48, DAW, 'io'], [2.7, DAM, 'in'], [2.85, DAM, 'settle'], [4.0, DAM], [4.2, DAW, 'io'], [4.4, DAB, 'in']],
    add: t => { const k = bump(t, 0.4, 0.4, 0.06) + bump(t, 2.7, 0.4, 0.06) + (t > 4 ? 0 : 0), b = Math.abs(S((t - 0.55) * PI * 1.1)) * sstep(0.7, 1, t) * (1 - sstep(1.9, 2.2, t) + sstep(3, 3.2, t) * (1 - sstep(3.7, 4, t))); return {drop: 0.7 * k + 0.35 * b, glow: 0.5 * k}; },
    events: [[0.4, 'sound', 'snap'], [2.7, 'sound', 'snap']]});

  // Ice Cold: arms wrapped round itself, knees together, shaking from head to foot; a look over each shoulder, a bigger shudder right up
  // its back, and it rubs its arms to get warm
  const ICE = {hips: {drop: 1.8, bend: 4}, torso: {bend: 8}, head: {nod: 8, tilt: 4}, left: {at: [0, 8.8, 23.5], elbow: [0.9, 0.2, -0.8], palm: 'back', reach: 16, shrug: 18, hand: 'loose'}, right: {at: [0.5, 10.0, 21.6], elbow: [0.9, 0.2, -0.8], palm: 'back', reach: 16, shrug: 18, hand: 'loose'}, feet: {at: [-1.2, 0], turn: -10}, visor: 0.1};
  clip('cold', {name: 'Ice Cold', tags: ['celebrate'], loop: {from: 0.8}, len: 5.8, base: 'stand', follow: {head: 0.1},
    keys: [[0, {}], [0.32, {hips: {drop: 0.8}, torso: {bend: -3}, head: {nod: -6}, both: {at: [14, 4.4, 24], elbow: [0.8, -0.5, -0.8], palm: 'fwd', hand: 'open'}, feet: {at: [-1.2, 0], turn: -10}}, 'out'], [0.8, ICE, 'io'], [2.0, ICE], [2.4, plusP(ICE, {head: {turn: 30, tilt: -4}, torso: {turn: 8}}), 'io'], [3.0, plusP(ICE, {head: {turn: 30, tilt: -4}, torso: {turn: 8}})], [3.5, plusP(ICE, {head: {turn: -30, tilt: -2}, torso: {turn: -8}}), 'io'], [4.1, plusP(ICE, {head: {turn: -30, tilt: -2}, torso: {turn: -8}})], [4.5, ICE, 'io'], [5.8, ICE]],
    add: t => { const on = sstep(0.55, 0.8, t), big = 1 + 1.6 * bump(t, 4.75, 0.8, 0.2), s = S(t * PI * 19.6), r = S(t * PI * 16.8 + 1), rub = sstep(0.9, 1.1, t) * (1 - sstep(1.8, 2, t)) * S((t - 0.9) * PI * 4.4);
      return {sx: 0.13 * s * on * big, cs: 0.014 * r * on * big, ns: 0.016 * s * on * big, nt: 0.012 * r * on * big, lu: 0.16 * r * on * big + 0.6 * rub, ru: 0.16 * s * on * big - 0.6 * rub, drop: 0.12 * r * on, cb: 0.05 * (big - 1) * on, lcu: 0.04 * (big - 1), rcu: 0.04 * (big - 1), hs: 0.01 * s * on * big}; }});

  // Nap Time: hands laid together under one side of its helmet, its light gone dim, rocking off to sleep; it nods too far, starts awake with
  // its light full on, sees there is nothing to worry about, and drops off again
  const NAP = {hips: {drop: 0.9, shift: 1, lean: 5}, torso: {bend: 3, lean: -8, turn: -8}, head: {nod: 10, tilt: 24, turn: 8}, left: {at: [4.6, 9.8, 27], elbow: [1, 0, -0.7], palm: 'in', knuckles: [-0.1, 0.2, 1], hand: 'flat'}, right: {at: [-0.4, 9.2, 26], elbow: [1, 0.1, -0.6], palm: 'in', knuckles: [-0.3, 0.1, 1], reach: 17, hand: 'flat'}, feet: {at: [1, 0], turn: 6}, visor: 0};
  const WAKE = {hips: {drop: 0.5}, torso: {bend: -6}, head: {nod: -6}, both: {at: [13.4, 5, 24], elbow: [0.9, -0.4, -0.7], palm: 'fwd', hand: 'spread'}, feet: {at: [1, 0], turn: 6}, visor: 1};
  clip('nap', {name: 'Nap Time', tags: ['celebrate'], loop: {from: 0.8}, len: 6.8, base: 'stand', follow: {head: 0.14}, hits: [4.25],
    keys: [[0, {}], [0.32, {hips: {drop: 0.4}, torso: {bend: -2}, both: {at: [12.4, 6.4, 22], elbow: [0.9, -0.3, -0.8], palm: 'up', hand: 'flat'}, feet: {at: [1, 0], turn: 6}}, 'io'], [0.8, NAP, 'io'], [3.0, NAP], [4.0, plusP(NAP, {head: {nod: 14, tilt: 6}, torso: {bend: 10}, hips: {drop: 0.8}}), 'in'], [4.2, WAKE, 'out'], [4.5, WAKE, 'settle'], [5.0, plusP(WAKE, {head: {turn: 26}})], [5.5, plusP(WAKE, {head: {turn: -22}, both: {at: [12.8, 6, 21]}, visor: 0.4})], [6.2, NAP, 'io'], [6.8, NAP]],
    add: t => { const z = sstep(0.8, 1.4, t) * (1 - sstep(3.8, 4.1, t)), w = S((t - 0.8) * PI * 2 / 1.6); return {cs: -0.03 * w * z, ns: 0.04 * w * z, puff: 0.35 * (0.5 + 0.5 * w) * z, cb: -0.03 * w * z, drop: -0.12 * w * z, lu: 0.2 * w * z, ru: 0.2 * w * z}; }});

  // Shh: leans in with a finger up before its visor, a slow shake of the head, and the finger wagged at you, once each way
  const SHH = {hips: {drop: 1.0, shift: 0.8, lean: 4, fwd: 0.6}, torso: {bend: -2, lean: -3, turn: 24}, head: {nod: 26, tilt: 5, turn: -24}, right: {at: [5.4, 11.2, 30.4], elbow: [1, 0, -0.5], palm: 'in', knuckles: [0.3, 0, 1], shrug: 19, reach: 14, hand: {fc: 0.42, ix: 1, th: -0.3}}, left: 'hip', feet: {at: [1.3, 0], turn: 8}, visor: 0.35};
  clip('shh', {name: 'Shh', tags: ['versus', 'celebrate'], loop: {from: 0.8}, len: 4.8, base: 'stand', follow: {head: 0.09},
    keys: [[0, {}], [0.26, {hips: {drop: 1.2, shift: -0.4}, torso: {bend: -2, turn: -8}, head: {nod: -4, turn: 8}, right: {at: [13.4, 6.4, 25], elbow: [0.9, -0.4, -0.9], palm: 'in', knuckles: [0.2, 0.4, 0.9], hand: 'point'}, left: 'hip', feet: {at: [1.3, 0], turn: 8}}, 'out'], [0.6, SHH, 'io'], [0.8, SHH, 'settle'], [2.6, SHH], [2.95, plusP(SHH, {torso: {turn: 6, bend: 2}, head: {turn: -6, nod: 4}, right: {at: [11.6, 8.6, 29.6], elbow: [0.9, -0.3, -0.9], shrug: 6, reach: 4}}), 'io'], [3.9, plusP(SHH, {torso: {turn: 6, bend: 2}, head: {turn: -6, nod: 4}, right: {at: [11.6, 8.6, 29.6], elbow: [0.9, -0.3, -0.9], shrug: 6, reach: 4}})], [4.4, SHH, 'io'], [4.8, SHH]],
    add: t => { const sh = sstep(0.9, 1.2, t) * (1 - sstep(2.1, 2.5, t)) * S((t - 0.9) * PI * 2 / 0.8), w = sstep(2.95, 3.05, t) * (1 - sstep(3.75, 3.9, t)) * S((t - 2.95) * PI * 2 / 0.46); return {nt: 0.13 * sh, rws: 0.3 * w, ro: 0.9 * w, nb: 0.03 * Math.abs(w), glow: 0.1 * Math.abs(w)}; }});

  // Air Spin: two skips up to it, a leap with a full turn in the air, and a landing with its feet planted wide, both arms flung down and back
  const ASP = {hips: {drop: 2.2, bend: -2}, torso: {bend: -7, puff: 0.9}, head: {nod: -7}, both: {at: [14.6, -2.6, 16.6], elbow: [0.8, -0.8, 0.2], palm: 'fwd', hand: 'spread', muscle: 0.5}, feet: {at: [3.4, 0], turn: 16}, visor: 1};
  clip('airspin', {name: 'Air Spin', tags: ['celebrate'], loop: {from: 0.3}, len: 4.6, base: 'stand', follow: {head: 0.06, wrists: 0.07}, hits: [1.55],
    keys: [[0, {}], [0.3, {hips: {drop: 1.2, bend: 4}, torso: {bend: 6}, both: {at: [11.4, 3, 19.6], elbow: [0.8, -1, -0.2], hand: 'fist'}, feet: {at: [1.2, 0], turn: 6}}, 'io'], [0.68, {hips: {drop: 1.8, bend: 8}, torso: {bend: 14}, head: {nod: -6}, both: {at: [11.6, -5.4, 18], elbow: [0.5, -1, 0], hand: 'fist'}, feet: {at: [1.2, 0], turn: 6}}, 'io'], [0.95, {torso: {bend: -3}, head: {nod: -6}, both: {at: [6.4, 8.4, 27.2], elbow: [0.9, -0.2, -0.8], hand: 'fist'}, feet: {at: [1.2, 0], turn: 6}, visor: 0.5}, 'out'], [1.3, {torso: {bend: -3}, head: {nod: -6}, both: {at: [8.4, 8, 28], elbow: [0.9, -0.2, -0.8], hand: 'fist'}, feet: {at: [2.8, 0], turn: 12}, visor: 0.6}], [1.58, ASP, 'out'], [2.2, ASP, 'settle'], [3.7, ASP], [3.98, {hips: {drop: 0.6}, torso: {bend: 0}, both: {at: [13.2, -0.6, 17], elbow: [0.8, -1, -0.2], hand: 'loose'}, feet: {at: [1.2, 0], turn: 6}, visor: 0.5}, 'io'], [4.6, {hips: {drop: 1.2, bend: 4}, torso: {bend: 6}, both: {at: [11.4, 3, 19.6], elbow: [0.8, -1, -0.2], hand: 'fist'}, feet: {at: [1.2, 0], turn: 6}}, 'io']],
    jumps: [[0.82, 0.7, 10, {crouch: 2.6, land: 2.0, tuck: 0.06, spin: 1, pre: 0.2}]], add: t => ({glow: 0.5 * bump(t, 1.52, 0.9, 0.05), puff: 0.3 * Math.max(0, S((t - 2.2) * PI * 1.4)) * sstep(2.2, 2.5, t) * (1 - sstep(3.4, 3.7, t))}), events: [[1.52, 'camera', 'shake', {k: 2}]]});

  // Backflip: arms swung back, up and over in a tuck, and stuck: arms straight up, then taken down in a wide, pleased bow of them
  const BFT = {torso: {bend: 22}, head: {nod: 16}, both: {at: [12.6, 6.6, 20.4], elbow: [1, -0.2, 0], palm: 'in', hand: 'cup'}, feet: {at: [1.0, 0], turn: 8}, visor: 0.5}, BFE = {hips: {drop: 0.4}, torso: {bend: -8, puff: 0.7}, head: {nod: -8}, both: {at: [13.6, 1.8, 34], elbow: [0.9, -0.2, -0.6], palm: 'fwd', hand: 'open'}, feet: {at: [1.0, 0], turn: 8}, visor: 0.9};
  clip('backflip', {name: 'Backflip', tags: ['celebrate'], loop: {from: 0.3}, len: 4.5, base: 'stand', follow: {head: 0.05, wrists: 0.06}, hits: [1.75],
    keys: [[0, {}], [0.3, {hips: {drop: 1}, torso: {bend: 3}, both: {at: [12, 3, 18.4], hand: 'loose'}, feet: {at: [1.0, 0], turn: 8}}, 'io'], [0.66, {hips: {drop: 2.4, bend: 10}, torso: {bend: 16}, head: {nod: -8}, both: {at: [11.6, -6, 17], elbow: [0.5, -1, 0], hand: 'fist'}, feet: {at: [1.0, 0], turn: 8}}, 'io'], [0.88, {torso: {bend: -8}, head: {nod: -10}, both: {at: [12.8, 4.4, 33.4], elbow: [0.9, -0.2, -0.6], palm: 'fwd', hand: 'open'}, feet: {at: [1.0, 0], turn: 8}, visor: 0.4}, 'out'], [1.14, BFT, 'io'], [1.36, BFT], [1.62, {hips: {drop: 0.4}, torso: {bend: 2}, both: {at: [14.4, 4.4, 23], elbow: [0.8, -0.6, -0.6], palm: 'down', hand: 'open'}, feet: {at: [1.0, 0], turn: 8}, visor: 0.6}, 'io'], [1.86, BFE, 'io'], [2.1, BFE], [3.0, BFE], [3.5, plusP(BFE, {torso: {bend: 4}, both: {at: [16, 3.4, 23], palm: 'fwd'}, visor: 0.5}), 'io'], [4.5, {hips: {drop: 1}, torso: {bend: 3}, both: {at: [12, 3, 18.4], hand: 'loose'}, feet: {at: [1.0, 0], turn: 8}}, 'io']],
    jumps: [[0.8, 0.82, 13, {crouch: 2.4, land: 2.2, tuck: 0.3, flip: -1, pre: 0.2}]], add: t => ({glow: 0.4 * bump(t, 1.64, 0.8, 0.05)}), events: [[1.62, 'camera', 'shake', {k: 1.6}]]});

  // Bow: a step back, one hand across its front and the other swept out behind, right down over its leg, held; then up again, and a nod
  const BOW = {hips: {drop: 1.6, bend: 18, fwd: -2.2, turn: 6}, torso: {bend: 26, turn: -6}, head: {nod: 16, turn: 2}, right: {at: [1.0, 8.4, 20.8], elbow: [1, 0, 0.1], palm: 'back', reach: 14, hand: 'flat'}, left: {at: [13.6, -6.0, 22.4], elbow: [0.6, -1, 0], palm: 'up', hand: 'open'}, leftFoot: {at: [0.6, -2.0], turn: 14}, rightFoot: {at: [0.4, 1.6], turn: 4}, visor: 0.2};
  const BOU = {hips: {drop: 0.5, turn: 4}, torso: {bend: -5, puff: 0.4, turn: -4}, head: {nod: -5}, right: {at: [1.4, 8.4, 22.4], elbow: [1, 0, 0.1], palm: 'back', reach: 14, hand: 'flat'}, left: {at: [15, 1.4, 24], elbow: [0.7, -0.8, -0.5], palm: 'fwd', hand: 'open'}, leftFoot: {at: [0.6, -2.0], turn: 14}, rightFoot: {at: [0.4, 1.6], turn: 4}, visor: 0.5};
  clip('bow', {name: 'Bow', tags: ['versus', 'celebrate'], loop: {from: 0.75}, len: 5.0, base: 'stand', follow: {head: 0.09, wrists: 0.08},
    keys: [[0, {}], [0.32, {hips: {drop: 0.8}, torso: {bend: -3}, head: {nod: -4}, right: {at: [13.4, 7, 22.5], elbow: [0.9, -0.5, -0.5], palm: 'up', hand: 'open'}, left: {at: [13.6, 3, 21], elbow: [0.9, -0.5, -0.5], palm: 'fwd', hand: 'open'}, leftFoot: {at: [0.6, -2.0], turn: 14}, rightFoot: {at: [0.4, 1.6], turn: 4}}, 'io'], [0.75, BOU, 'io'], [1.4, BOW, 'io'], [2.5, BOW], [3.2, BOU, 'io'], [3.5, plusP(BOU, {head: {nod: 10}}), 'io'], [3.8, BOU, 'io'], [5.0, BOU]],
    layers: [['breathe', {k: 0.5}]]});

  // ---------- intros ----------
  // T-Pose: arms snap straight out to the sides, and up it floats, dead still, until it has made its point
  const TPO = {hips: {drop: 0}, torso: {bend: -2, puff: 0.4}, head: {nod: 4}, both: {at: [18.6, 0.2, 26.4], elbow: [0, -1, -0.2], palm: 'down', knuckles: [1, 0, 0.04], hand: 'flat'}, feet: {at: [0, 0], turn: 0}, visor: 0.4};
  clip('tpose', {name: 'T-Pose', tags: ['versus', 'celebrate'], loop: {from: 0.9}, len: 4.9, base: 'stand', hits: [0.36],
    keys: [[0, {}], [0.2, {hips: {drop: 0.9}, torso: {bend: 5}, head: {nod: 8}, both: {at: [11.6, 3, 16.6], elbow: [0.8, -1, 0], palm: 'in', hand: 'flat'}, visor: 0.1}, 'out'], [0.4, TPO, 'back'], [4.9, TPO]],
    add: t => { const r = sstep(0.4, 0.9, t) ** 1.2, w = S((t - 0.9) * PI / 2); return {z: 3.4 * r + 0.8 * w * r, Fp: 0.5 * r, Gp: 0.5 * r, Fu: 0, Gu: 0, glow: 0.35 * (0.5 + 0.5 * w) * r + 0.5 * bump(t, 0.36, 0.5, 0.06)}; }});

  // Hero Drop: in from above onto one knee and a fist, the other arm thrown back; a moment with its head down, its light comes
  // up as it lifts its eyes to you, and it rises to its feet
  const HEL = {hips: {drop: 7.8, bend: 8, fwd: -0.4, turn: 12}, torso: {bend: 44, turn: 10, lean: -12}, head: {nod: 6, turn: -8}, right: {at: [10.4, 7.0, 4.0], with: 'floor', elbow: [0.9, 0, 0.5], palm: 'in', hand: 'tight'}, left: {at: [13.6, -6.6, 27.0], elbow: [0.6, -1, 0], palm: 'down', hand: 'spread'}, leftFoot: {at: [4.4, 4.6], turn: 15}, rightFoot: {at: [1.2, -5.6], turn: 6, heel: 62}, visor: 0};
  const HEU = {hips: {drop: 0.6, shift: 1.6, fwd: 2.4, lean: 3}, torso: {bend: -7, puff: 0.6, turn: 6}, head: {nod: -6, turn: -6}, both: {at: [12.8, 2.0, 17.6], elbow: [0.9, -0.7, 0.1], hand: 'tight', muscle: 0.4}, leftFoot: {at: [4.4, 4.6], turn: 15}, rightFoot: {at: [1.6, 0.8], turn: 10}, visor: 0.8};
  clip('heroland', {name: 'Hero Drop', tags: ['versus'], loop: {from: 2.8}, len: 6.8, base: {both: {at: [14.6, -1, 30], elbow: [0.7, -0.7, -0.5], palm: 'down', hand: 'spread'}, feet: {at: [1, 0]}}, follow: {head: 0.06}, hits: [0.5],
    keys: [[0, {hips: {drop: 1}, torso: {bend: 6}, head: {nod: 10}, both: {at: [14.6, -1, 31], elbow: [0.7, -0.7, -0.5], palm: 'down', hand: 'spread'}, leftFoot: {at: [1.4, 2], turn: 6}, rightFoot: {at: [1.2, -2.4], turn: 6, heel: 20}, visor: 0.2}], [0.38, {hips: {drop: 1.6, bend: 4}, torso: {bend: 12, turn: 4}, head: {nod: 12}, right: {at: [12.2, 5, 26], elbow: [0.8, -0.5, -0.5], palm: 'in', hand: 'tight'}, left: {at: [14.4, -3, 29.4], elbow: [0.7, -0.7, -0.3], palm: 'down', hand: 'spread'}, leftFoot: {at: [4.4, 4.6], turn: 15}, rightFoot: {at: [1.2, -5.6], turn: 6, heel: 40}, visor: 0.1}], [0.56, HEL, 'out'], [1.25, HEL], [1.55, plusP(HEL, {head: {nod: -24}, right: {at: [11.4, 5.4, 4.0]}, visor: 1}), 'io'], [1.85, plusP(HEL, {head: {nod: -24}, right: {at: [11.4, 5.4, 4.0]}, visor: 1})], [2.02, plusP(HEL, {hips: {drop: 6.4}, torso: {bend: 30, lean: -6}, head: {nod: -22}, right: {at: [13.6, 4.8, 8.4]}, visor: 1}), 'in'], [2.2, {hips: {drop: 5.4, bend: 8, shift: 1.6, fwd: 1.6}, torso: {bend: 14}, head: {nod: -8}, right: {at: [13.2, 2.8, 13.4], with: 'floor', elbow: [0.9, -0.5, 0.2], palm: 'in', hand: 'tight'}, left: {at: [13.2, -2.6, 20.4], elbow: [0.7, -1, 0], hand: 'fist'}, leftFoot: {at: [4.4, 4.6], turn: 15}, rightFoot: {at: [1.2, -5.6], turn: 6, heel: 50}, visor: 0.9}, 'lin'], [2.6, HEU, 'out'], [2.8, HEU, 'settle'], [6.8, HEU]],
    add: t => { const x = cl(t / 0.4, 0, 1); return {z: 44 * (1 - x * x), drop: 0.8 * bump(t, 0.42, 0.5, 0.08), glow: 0.2 * bump(t, 1.5, 0.9, 0.1)}; }, layers: [['breathe', {k: 0.8, from: 2.5}]], events: [[0.4, 'camera', 'shake', {k: 3}], [0.4, 'sound', 'thud']]});

  // Salute: heels together, a flat hand snapped up to the side of its visor, held, cut away, then at ease
  const SAL = {hips: {drop: 0}, torso: {bend: -4, puff: 0.7}, head: {nod: 4, turn: 4}, right: {at: [11.3, 6.6, 32.4], elbow: [1, 0, -0.2], palm: 'back', knuckles: [-0.6, 0.1, 0.8], shrug: 10, hand: 'flat'}, left: {at: [10.4, 0, 15], hand: 'fist'}, feet: {at: [-1.6, 0], turn: 8}, visor: 0.5};
  clip('salute', {name: 'Salute', tags: ['versus', 'celebrate'], loop: {from: 0.8}, len: 4.8, base: 'stand', hits: [0.5], follow: {head: 0.05},
    keys: [[0, {}], [0.24, {hips: {drop: 0.9}, torso: {bend: 3}, head: {nod: 4}, right: {at: [12.4, 5.4, 19], elbow: [1, -0.6, 0], palm: 'in', hand: 'flat'}, left: {at: [10.4, 0, 15], hand: 'fist'}, feet: {at: [-1.6, 0], turn: 8}}, 'out'], [0.5, SAL, 'back'], [2.4, SAL], [2.62, plusP(SAL, {right: {at: [14.4, 7.2, 27.4], palm: 'down', knuckles: [0.6, 0.7, 0.2], shrug: 2, elbow: [1, -0.5, -0.6]}}), 'out'], [2.95, plusP(SAL, {right: {at: [11.2, 1.0, 16.4], palm: 'in', elbow: [1, -0.6, 0], knuckles: [0, 0.2, -1], shrug: 0}}), 'io'], [3.6, plusP(SAL, {right: {at: [11.2, 1.0, 16.4], palm: 'in', elbow: [1, -0.6, 0], knuckles: [0, 0.2, -1], shrug: 0}})], [3.9, SAL, 'back'], [4.8, SAL]],
    layers: [['breathe', {k: 0.5}]]});

  // Warm Up: a punch into its palm, its neck rolled one way and the other, its shoulders shrugged loose, bouncing on its toes
  const WRM = {hips: {drop: 1.5, bend: 5}, torso: {bend: 9}, head: {nod: 2}, left: {at: [3.4, 9.4, 22.6], elbow: [1, -0.1, -0.3], palm: 'in', knuckles: [-0.2, 0.9, 0.4], hand: 'cup'}, right: {at: [2.4, 9.0, 22.6], elbow: [1, -0.1, -0.3], palm: 'in', knuckles: [-0.9, 0.5, 0], hand: 'tight'}, feet: {at: [1.8, 0], turn: 10}, visor: 0.35};
  const WRB = plusP(WRM, {torso: {turn: -16}, right: {at: [11.6, 4.2, 23], elbow: [0.9, -0.8, -0.2], knuckles: [-0.2, 0.95, 0]}}), WRN = s => plusP(WRM, {head: {nod: 12, tilt: 24 * s, turn: 14 * s}, hips: {shift: 0.9 * s, lean: 3 * s}});
  clip('warmup', {name: 'Warm Up', tags: ['versus'], loop: {from: 0.6}, len: 4.6, base: 'stand', follow: {head: 0.07}, hits: [0.5, 1.2, 4.5],
    keys: [[0, {}], [0.3, WRB, 'io'], [0.5, WRM, 'in'], [0.6, WRM], [1.0, WRB, 'io'], [1.2, WRM, 'in'], [1.5, WRM], [2.0, WRN(1), 'io'], [2.3, WRN(1)], [2.8, WRN(-1), 'io'], [3.1, WRN(-1)], [3.6, WRM, 'io'], [4.0, WRM], [4.3, WRB, 'io'], [4.5, WRM, 'in'], [4.6, WRM]],
    add: t => { const b = Math.abs(S(t * PI * 1.6)) * sstep(0.6, 0.9, t) * (1 - sstep(4.3, 4.6, t)), k = bump(t, 0.5, 0.24, 0.03) + bump(t, 1.2, 0.24, 0.03) + bump(t, 4.5, 0.24, 0.03), sh = bump(t, 3.5, 0.5, 0.2); return {drop: -0.45 * b, lu: 0.25 * b - 0.3 * k, ru: 0.25 * b - 0.3 * k, lcu: 0.35 * sh, rcu: 0.35 * sh, glow: 0.4 * k}; }, events: [[0.5, 'sound', 'whoosh'], [1.2, 'sound', 'whoosh']]});

  // Power Up: sunk in a crouch with its fists by its hips, shaking harder and harder as its light climbs; then it bursts: chest out, arms
  // flung down and wide, and stands there humming
  const PWC = {hips: {drop: 3.2, bend: 6}, torso: {bend: 14}, head: {nod: 8}, both: {at: [11.0, 3.4, 20.4], elbow: [0.9, -0.9, 0.1], turn: 60, hand: 'tight', muscle: 0.6}, feet: {at: [3.0, 0], turn: 12}, visor: 0.1};
  const PWR = {hips: {drop: 2.0, bend: -2}, torso: {bend: -10, puff: 1}, head: {nod: -10}, both: {at: [15.6, 1.4, 20.0], elbow: [1, -0.6, 0.4], palm: 'in', hand: 'tight', muscle: 1}, feet: {at: [3.0, 0], turn: 12}, visor: 1};
  clip('powerup', {name: 'Power Up', tags: ['versus'], loop: {from: 1.5}, len: 4.5, base: 'stand', follow: {head: 0.05}, hits: [1.2],
    keys: [[0, {}], [0.32, PWC, 'io'], [1.12, plusP(PWC, {hips: {drop: 3.8}, torso: {bend: 19}, visor: 0.6}), 'in'], [1.26, PWR, 'out'], [1.5, PWR, 'settle'], [4.5, PWR]],
    add: t => { const k = sstep(0.35, 1.1, t) * (1 - sstep(1.12, 1.2, t)), h = sstep(1.3, 1.6, t), s = S(t * 71), r = S(t * 63 + 1), b = S((t - 1.5) * PI * 2 / 1.5), f = S((t - 1.5) * PI * 2 * 20), g = S((t - 1.5) * PI * 2 * 18); return {sx: (0.2 * s * k) + 0.05 * f * h, cs: 0.018 * r * k + 0.004 * g * h, lu: 0.25 * r * k + 0.07 * f * h, ru: 0.25 * s * k + 0.07 * g * h, ns: 0.012 * s * k, glow: 0.35 * k * (0.5 + 0.5 * s) + 0.25 * b * h + 0.6 * bump(t, 1.2, 0.8, 0.05), puff: 0.25 * b * h, drop: 0.25 * b * h}; }, events: [[1.2, 'camera', 'shake', {k: 2}]]});

  // ---------- losing ----------
  // the other one's applause: a sigh, then it claps, fairly: flat hands meeting in front of its chest, a small nod
  const CLAPS = 1.9, CLAP = {hips: {drop: 0.5}, torso: {bend: 5}, head: {nod: 6}, both: {at: [3.4, 9.0, 23.0], elbow: [0.9, -0.2, -0.9], palm: 'in', knuckles: [0, 0.8, 0.7], hand: 'flat'}, visor: 0.2};
  clip('clap', {name: 'Applause', tags: ['lose', 'celebrate'], loop: {from: 1.3}, len: 1.3 + 12 / CLAPS, base: 'stand', follow: {head: 0.1}, layers: [['breathe', {k: 0.5}]],
    keys: [[0, {}], [0.4, {hips: {drop: 1.0}, torso: {bend: 12}, head: {nod: 22}, both: {at: [10.8, 3.2, 15.8], hand: 'relaxed'}, visor: 0.08}, 'io'], [0.85, {hips: {drop: 0.4}, torso: {bend: 4, puff: 0.4}, head: {nod: 4}, both: {at: [10.8, 3, 16], hand: 'open'}}, 'io'], [1.2, CLAP, 'io'], [1.3 + 12 / CLAPS, CLAP]],
    add: t => { const k = sstep(1.0, 1.3, t), c = 0.5 + 0.5 * Math.cos((t - 1.3) * PI * 2 * CLAPS), m = c ** 2.2; return {lo: (-1.95 * m + 2.2 * (1 - m)) * k, ro: (-1.95 * m + 2.2 * (1 - m)) * k, lf: -0.6 * (1 - m) * k, rf: -0.6 * (1 - m) * k, lu: 0.4 * m * k, ru: 0.4 * m * k, drop: 0.15 * m * k, nb: 0.05 * S(t * 1.6) * k, nt: 0.06 * S(t * 0.8) * k}; },
    events: Array.from({length: 12}, (_, i) => [1.3 + i / CLAPS, 'sound', 'clap'])});

  // On its knees, for good: both knees and shins on the floor, the boots rolled over behind it, lying on their insteps, soles up (SHINS;
  // the two sides are given apart, as the model's are). The shins lie still while it acts: the hips ride on the knees, so how far they are
  // down (drop) goes with how far forward (fwd): 8.6 at 4.4, 8.9 at 4, 9.5 at 3.2. tests/animation holds its knees to the floor
  const SHINS = {leftFoot: {at: [5.49, -8.01, 6.11], turn: -55, heel: 148, knee: -8.25}, rightFoot: {at: [3.63, -9.1, 6.29], turn: -55, heel: 148, knee: -12.7}};
  // Defeat: the legs go. A jolt, and it drops onto its knees; it throws its head back and its arms out, "nooo!", brings a fist up
  // and down on the floor (THUMP); then everything goes out of it, and it stays there on its knees, its arms hanging, its head hung,
  // its shoulders heaving, shaking its head
  const THUMP = 1.86;
  const SUNK = {...SHINS, hips: {drop: 9.45, fwd: 3.2, bend: -2}, torso: {bend: 20}, head: {nod: 31, tilt: 3}, both: {at: [10.6, 4.6, 5.2], with: 'floor', elbow: [0.8, -0.8, 0], turn: 40, shrug: -3, hand: 'relaxed'}, visor: 0.05};
  const NOO = {...SHINS, hips: {drop: 8.61, fwd: 4.4, bend: 3}, torso: {bend: -16, puff: 0.6}, head: {nod: -27}, both: {at: [14.2, 4.2, 18.5], elbow: [0.6, -0.6, -0.7], palm: 'up', hand: 'spread'}, visor: 0.7};
  const FISTS = {...SHINS, hips: {drop: 9.04, fwd: 3.4, bend: 24}, torso: {bend: 48, turn: 6, lean: -4}, head: {nod: -10}, left: {at: [8.4, 10.8, 3.9], with: 'floor', elbow: [1, -0.5, 0.3], palm: 'down', hand: 'loose'}, right: {at: [8.4, 11, 3], with: 'floor', elbow: [1, -0.5, 0.3], palm: 'in', hand: 'tight'}, visor: 0.6};
  clip('kneel', {name: 'On its knees', tags: ['lose'], len: 8.6, loop: {from: 3.2}, base: 'stand', follow: {head: 0.08},
    keys: [[0, {}], [0.14, {hips: {drop: 1.0, bend: -6}, torso: {bend: -14}, head: {nod: -20}, both: {at: [14.5, 2, 22], elbow: [0.6, -0.5, -1], hand: 'spread'}, visor: 0.6}, 'out'],
      [0.3, {hips: {drop: 4.4, fwd: 2.6, bend: 2}, torso: {bend: -2}, head: {nod: 2}, both: {at: [14.2, 2.6, 21], elbow: [0.7, -0.6, -0.8], hand: 'open'}, leftFoot: {at: [1.2, -0.8, 0.3], turn: -14, heel: 58}, rightFoot: {at: [0.9, -0.8, 0.3], turn: -14, heel: 58}, visor: 0.3}, 'in'],
      [0.46, {...SHINS, hips: {drop: 8.8, fwd: 4.1}, torso: {bend: 2}, head: {nod: 8}, both: {at: [13.6, 3.4, 18.5], elbow: [0.7, -0.7, -0.6], hand: 'open'}, visor: 0.2}, 'lin'],
      [0.62, {...SHINS, hips: {drop: 9.54, fwd: 3, bend: 4}, torso: {bend: 18}, head: {nod: 22}, both: {at: [12, 5.5, 8], with: 'floor', elbow: [0.8, -0.8, 0], turn: 30, hand: 'open'}, visor: 0.15}, 'out'],
      [1.02, NOO, 'io'], [1.34, plusP(NOO, {torso: {bend: -18, puff: 0.7}, head: {nod: -29}})],
      [1.66, {...SHINS, hips: {drop: 8.88, fwd: 4}, torso: {bend: 0, turn: -16, lean: -6}, head: {nod: 8, turn: 8}, left: {at: [10.8, 6.6, 6.4], with: 'floor', elbow: [0.8, -0.8, 0.1], palm: 'down', hand: 'cup'}, right: {on: 'flex', at: [13.6, 3.4, 31]}, visor: 0.4}, 'io'],
      [1.77, {...SHINS, hips: {drop: 8.95, fwd: 3.8, bend: 10}, torso: {bend: 26, turn: -2, lean: -5}, head: {nod: 4, turn: 4}, left: {at: [9.8, 8.6, 5.4], with: 'floor', elbow: [1, -0.6, 0.2], palm: 'down', hand: 'loose'}, right: {at: [12.2, 12.2, 17], with: 'floor', elbow: [1, -0.4, 0], palm: 'in', hand: 'tight'}, visor: 0.5}, 'in'], [THUMP, FISTS, 'lin'], [2.3, plusP(FISTS, {torso: {bend: 45, turn: 5, lean: -3}, head: {nod: 0}, visor: 0.3}), 'settle'], [3.2, SUNK, 'io'], [8.6, SUNK]],
    add: t => {   // the cry's tremble; then, over and over: a deep breath (the shoulders with it), a slow "no", and two sobs
      const no = sstep(0.9, 1.05, t) * (1 - sstep(1.3, 1.45, t)), k = sstep(2.4, 3.2, t), u = t - 3.2, b = S(u * PI * 2 / 1.8), w = ((u % 5.4) + 5.4) % 5.4, sob = k * (bump(w, 4.0, 0.34, 0.09) + 0.7 * bump(w, 4.36, 0.34, 0.09));
      return {nt: 0.05 * S(t * 40) * no + 0.3 * S(u * PI * 2 / 1.35) * S(cl(w / 2.7, 0, 1) * PI) ** 2 * k, lu: 0.35 * S(t * 37) * no, ru: 0.35 * S(t * 37 + 0.4) * no, cb: 0.05 * b * k - 0.07 * sob, puff: 0.25 * (0.5 - 0.5 * b) * k + 0.3 * sob, nb: -0.04 * b * k + 0.05 * sob, lcu: -0.05 * b * k + 0.16 * sob, rcu: -0.05 * b * k + 0.16 * sob, glow: 0.4 * pulse(t, [THUMP], 0.16)};
    },
    events: [[0.46, 'sound', 'knees'], [0.46, 'particles', 'dust'], [THUMP, 'sound', 'thud'], [THUMP, 'camera', 'shake', {k: 6}], [THUMP, 'particles', 'dust']]});

  // Defeat: a jolt, then everything sags: shoulders round, arms hanging, head down; it sighs, shakes its head, and scuffs a foot
  const SAG = {hips: {drop: 1.9, bend: 4, fwd: -0.6}, torso: {bend: 26}, head: {nod: 30, tilt: 4}, both: {at: [11.6, 4.4, 13.6], with: 'floor', elbow: [0.8, -0.8, -0.2], turn: 45, bend: 18, shrug: -6, hand: {fc: -0.2, th: 0.1}}, feet: {at: [0.3, 0], turn: 0}, visor: 0.04};
  clip('slump', {name: 'Slump', tags: ['lose'], loop: {from: 1.2}, len: 5.4, base: 'stand', follow: {head: 0.14, arms: 0.1},
    keys: [[0, {}], [0.13, {hips: {drop: 0.8}, torso: {bend: -12}, head: {nod: -18}, both: {at: [13.6, 2, 19], elbow: [0.6, -0.7, -0.8], hand: 'spread'}, visor: 0.6}, 'out'], [0.42, {hips: {drop: 0.4}, torso: {bend: -5, puff: 0.6}, head: {nod: -6}, both: {at: [12.4, 2.4, 18], elbow: [0.6, -0.8, -0.8], hand: 'open'}, visor: 0.3}], [1.1, plusP(SAG, {hips: {drop: 2.4, bend: 4, fwd: -0.6}, torso: {bend: 30}}), 'io'], [1.2, SAG], [5.4, SAG]],
    add: t => {
      const u = t - 1.2; if (u < 0) return {};
      const b = S(u * PI * 2 / 2.1), sh = u > 0.7 && u < 2.0 ? S((u - 0.7) * PI * 2 / 0.65) * S((u - 0.7) / 1.3 * PI) : 0, sc = u > 2.6 && u < 3.8 ? S((u - 2.6) / 1.2 * PI) : 0;   // breath; a slow "no"; the scuff
      return {cb: 0.05 * b, drop: 0.12 * b, puff: 0.2 * (1 - b) * 0.5, nt: 0.32 * sh, ns: 0.05 * sh, sx: 1.5 * sc, hs: 0.06 * sc, cs: -0.06 * sc, Gu: 0.35 * sc, Gf: 2.4 * sc * S((u - 2.6) / 1.2 * PI * 2), Gp: 0.5 * sc, lf: 0.3 * b, rf: 0.3 * b, lo: 1.2 * sc, ro: -0.6 * sc, ru: 1.2 * sc, lu: 0.6 * sc};
    }});

  // Defeat, for laughs: "what?!" Both arms thrown out, palms up, the shoulders up round its ears, a shake of them at you; then they
  // drop, the head goes down and shakes; now and then the arms flop up again, smaller
  const WHY = {hips: {drop: 0.5, fwd: 0.6}, torso: {bend: -10, puff: 0.5}, head: {nod: -14, tilt: 7}, both: {at: [15.0, 5.6, 26.4], elbow: [0.4, -0.5, -1], palm: 'up', shrug: 10, hand: 'spread'}, feet: {at: [1.2, 0], turn: 8}, visor: 0.5};
  const FLOP = {hips: {drop: 1.3, bend: 3}, torso: {bend: 16}, head: {nod: 22}, both: {at: [11.8, 4.0, 15.8], elbow: [0.8, -0.8, 0], turn: 30, hand: 'relaxed'}, feet: {at: [1.2, 0], turn: 8}, visor: 0.06};
  clip('shrug', {name: 'What?!', tags: ['lose'], loop: {from: 1.4}, len: 6.2, base: 'stand', follow: {head: 0.1, wrists: 0.08},
    keys: [[0, {}], [0.1, {hips: {drop: 1.5}, torso: {bend: 10}, both: {at: [9.8, 6, 18.5], hand: 'loose'}}, 'out'], [0.3, WHY, 'back'], [0.95, WHY], [1.22, plusP(FLOP, {hips: {drop: 1.8, bend: 5}, torso: {bend: 20}}), 'in'], [1.4, FLOP, 'settle'], [4.0, FLOP], [4.3, plusP(WHY, {both: {at: [14.2, 5.4, 22.6], elbow: [0.4, -0.6, -1], palm: 'up', shrug: 8, hand: 'open'}, head: {nod: 2, tilt: -7}, torso: {bend: 2}, hips: {drop: 0.8, fwd: 0.2}, visor: 0.25}), 'io'], [4.7, plusP(WHY, {both: {at: [14.2, 5.4, 22.6], elbow: [0.4, -0.6, -1], palm: 'up', shrug: 8, hand: 'open'}, head: {nod: 2, tilt: -7}, torso: {bend: 2}, hips: {drop: 0.8, fwd: 0.2}, visor: 0.25})], [5.0, FLOP, 'in'], [6.2, FLOP]],
    add: t => { const q = t > 0.3 && t < 0.95 ? 1 - EASE.in((t - 0.3) / 0.65) : 0, u = t - 1.4, sh = u > 0.4 && u < 1.8 ? S((u - 0.4) * PI * 2 / 0.56) * S((u - 0.4) / 1.4 * PI) : 0, b = S(Math.max(0, u) * PI * 2 / 2.4); return {lu: 1.2 * S(t * 34) * q, ru: 1.2 * S(t * 34 + 0.3) * q, nt: 0.07 * S(t * 17) * q + 0.34 * sh, ns: 0.05 * sh, cb: 0.035 * b, drop: 0.1 * b}; },
    events: [[0.22, 'sound', 'thud'], [0.22, 'camera', 'shake', {k: 2}], [1.22, 'sound', 'slap']]});

  // in a match: hit (a jolt back off its heels, arms flung, the visor flaring, then the knees catch it) and knocked out (its legs
  // buckle under it: down onto its knees, swaying, everything hanging, the visor going dark)
  clip('hit', {name: 'Hit', tags: ['match', 'lose'], len: 0.9, fade: [0.05, 0.4], base: ['ready', {both: {at: [12.0, 3.0, 17.6]}}], follow: {head: 0.05, wrists: 0.07},
    keys: [[0, {}], [0.07, {hips: {drop: 1.2, bend: -10, fwd: -2.0}, torso: {bend: -20, turn: -8}, head: {nod: -22, tilt: 6}, left: {at: [15.8, 4, 25], elbow: [0.5, -0.5, -1], hand: 'spread'}, right: {at: [15.4, 5, 22.6], elbow: [0.5, -0.5, -1], hand: 'spread'}, visor: 1}, 'out'],
      [0.22, {hips: {drop: 2.8, bend: 6, fwd: -1.4}, torso: {bend: 12, turn: -4}, head: {nod: 8}, left: {at: [13.8, 5.6, 19.5], elbow: [0.6, -0.6, -0.8], hand: 'open'}, right: {at: [13.6, 5.6, 18.5], elbow: [0.6, -0.6, -0.8], hand: 'open'}, visor: 0.4}, 'io'], [0.9, {}, 'io']],
    events: [[0, 'sound', 'hit'], [0, 'particles', 'spark']]});
  const KO = {...SHINS, hips: {drop: 9.6, fwd: 3}, torso: {bend: 24}, head: {nod: 33, tilt: 8}, both: {at: [10.8, 4.8, 5], with: 'floor', elbow: [0.8, -0.8, 0], turn: 40, shrug: -4, hand: 'relaxed'}, visor: 0};
  clip('down', {name: 'Knocked out', tags: ['match', 'lose'], loop: {from: 1.4}, len: 5.4, base: 'ready', follow: {head: 0.1},
    keys: [[0, {}], [0.09, {hips: {drop: 0.8, bend: -10, fwd: -1.6}, torso: {bend: -20}, head: {nod: -24}, both: {at: [15, 3, 25], elbow: [0.5, -0.5, -1], hand: 'spread'}, visor: 0.9}, 'out'], [0.34, {hips: {drop: 3.0, bend: 4, shift: 0.8}, torso: {bend: 8, lean: -8}, head: {nod: 10, tilt: 8}, both: {at: [13.4, 3, 19], elbow: [0.6, -0.8, -0.8], hand: 'open'}, visor: 0.3}, 'io'],
      [0.5, {hips: {drop: 5.2, fwd: 2.8, shift: 0.5}, torso: {bend: 4, lean: -8}, head: {nod: 8, tilt: 9}, both: {at: [13.8, 3, 19], elbow: [0.6, -0.8, -0.8], hand: 'open'}, leftFoot: {at: [1.4, -0.8, 0.3], turn: -14, heel: 58}, rightFoot: {at: [1.1, -0.8, 0.3], turn: -14, heel: 58}, visor: 0.2}, 'in'],
      [0.66, {...SHINS, hips: {drop: 8.72, fwd: 4.2}, torso: {bend: 4, lean: -5}, head: {nod: 12, tilt: 8}, both: {at: [13, 3.4, 14], with: 'floor', elbow: [0.8, -0.8, 0], turn: 40, hand: 'relaxed'}, visor: 0.12}, 'lin'],
      [0.98, {...KO, hips: {drop: 9.74, fwd: 2.8, bend: 4}, torso: {bend: 32}, head: {nod: 34, tilt: 6}}, 'io'], [1.4, KO, 'io'], [5.4, KO]],
    add: t => { const k = sstep(0.9, 1.6, t), u = t - 1.4; return {sx: 0.4 * S(u * PI * 2 / 4) * k, cs: 0.06 * S(u * PI * 2 / 4 + 0.6) * k, ns: 0.05 * S(u * PI * 2 / 4 + 1) * k, cb: 0.03 * S(u * PI) * k}; },
    events: [[0, 'sound', 'hit'], [0.66, 'sound', 'knees'], [0.66, 'particles', 'dust']]});

  // ---------- in the FIGHT tube (js/ui/launch.js puts it there, lifts it and drops it: here it only acts, round its own spot) ----------
  //   tube-alarm   it looks up, throws its arms over its helmet, takes the slam in its knees (TUBE.slam), then peeks out left and right
  //   tube-float   hanging in the light, weightless: limbs drifting, each in its own time
  //   tube-shoot   drawn up into a ball (TUBE.wind), then pulled down by the feet, its arms trailing up over it
  // Its arms stay inside the glass (19.5 from its middle).
  const ADRIFT = {hips: {drop: 0.6, bend: 5}, torso: {bend: -5, puff: 0.3}, head: {nod: -5}, left: {at: [13.0, 4.6, 24.4], elbow: [0.7, -0.6, -0.6], palm: 'down', hand: 'open'}, right: {at: [13.2, 3.4, 22.4], elbow: [0.7, -0.6, -0.6], palm: 'down', hand: 'open'},
    leftFoot: {at: [0.2, 0.6, 2.2], heel: 16, turn: 4}, rightFoot: {at: [0.3, -1.6, 1.4], heel: 34, turn: 6}, visor: 0.5};
  clip('tube-alarm', {name: 'Tube: look out', tags: ['tube'], len: 1.5, base: 'stand', follow: {head: 0.04}, hits: [0.6],
    keys: [[0, {}], [0.2, {hips: {drop: 0.5, bend: -4}, torso: {bend: -10}, head: {nod: -22}, both: {at: [13.4, 4, 19.5], elbow: [0.6, -0.8, -0.8], palm: 'fwd', hand: 'spread'}, visor: 0.9}, 'out'],
      [0.42, {hips: {drop: 2.6, bend: 4}, torso: {bend: 2}, head: {nod: -16}, both: {at: [13.6, 5.4, 32.5], elbow: [1, 0, -0.5], palm: 'up', hand: 'spread'}, visor: 0.9}, 'io'],
      [0.58, {hips: {drop: 4.6, bend: 10}, torso: {bend: 16}, head: {nod: 14}, both: {at: [13.2, 6, 30.5], elbow: [1, 0, -0.5], palm: 'up', hand: 'spread'}, visor: 0.2}, 'in'],
      [0.8, {hips: {drop: 3.0, bend: 7}, torso: {bend: 10}, head: {nod: 4}, both: {at: [13.2, 6.2, 27.5], elbow: [0.9, -0.2, -0.8], palm: 'fwd', hand: 'open'}, visor: 0.3}, 'settle'],
      [1.06, {hips: {drop: 1.4, bend: 4}, torso: {bend: 4, turn: 8}, head: {nod: -4, turn: 24}, both: {at: [13.4, 5.0, 22.5], elbow: [0.7, -0.6, -0.7], palm: 'down', hand: 'open'}, visor: 0.5}, 'io'],
      [1.5, {hips: {drop: 0.8, bend: 2}, torso: {bend: 1, turn: -6}, head: {nod: 8, turn: -16}, both: {at: [13.2, 4.2, 21], elbow: [0.7, -0.6, -0.7], palm: 'down', hand: 'open'}, visor: 0.5}, 'io']]});
  clip('tube-float', {name: 'Tube: afloat', tags: ['tube'], loop: true, len: 4.8, base: ADRIFT, follow: {head: 0.12, wrists: 0.12},
    add: t => { const w = t * PI * 2 / 4.8; return {lf: 0.7 * S(w), rf: 0.7 * S(w + 1.9), lu: 1.1 * S(w + 0.4), ru: 1.1 * S(w + 2.6), Ff: 0.7 * S(w + 1), Gf: 0.8 * S(w + 3.4), Fu: 0.5 * S(w + 0.2), Gu: 0.5 * S(w + 2), hs: 0.05 * S(w), cs: -0.07 * S(w + 0.5), ct: 0.08 * S(w + 1.2), nt: 0.16 * S(w + 2), ns: 0.05 * S(w + 0.8), nb: 0.04 * S(w * 2)}; }});
  const ARROW = {root: {z: 3}, hips: {drop: 0, bend: -3}, torso: {bend: -8}, head: {nod: -22}, both: {at: [12.8, 2.4, 35.5], elbow: [1, 0, -0.2], palm: 'fwd', hand: 'spread'}, feet: {at: [-4.2, 0, -1], heel: 30, turn: -10}, visor: 1};
  clip('tube-shoot', {name: 'Tube: whoosh', tags: ['tube'], len: 0.6, base: ADRIFT, hits: [0.26],
    keys: [[0, {}], [0.17, {hips: {drop: 1.6, bend: 9}, torso: {bend: 11}, head: {nod: 10}, both: {at: [12.2, 7.2, 22.5], elbow: [0.9, -0.5, -0.6], palm: 'down', hand: 'fist'}, leftFoot: {at: [0.2, 1.4, 3.8], heel: 20}, rightFoot: {at: [0.2, 1.0, 3.2], heel: 24}, visor: 0.8}, 'out'],
      [0.28, ARROW, 'in'], [0.6, ARROW]]});

  // ---------- casting: in a match, a robot on its platform acts out each card its player casts ----------
  // Clips of their own ('cast-wall'...), laid by act() over whatever it was doing and eased in and out of it (fade). Written for the
  // right hand: act mirrors them for the left (o.arm), and turns the body toward the card (o.a: how far round to its own left it is,
  // radians, 0 straight ahead). fx: light on the gesture's beats (index.html lights its rim in the card's colour).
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
  //   fungus   presses its palms into the floor, then coaxes the growth up and out with spread fingers
  //   tree     plants a seed, pressing it into the floor, then grows up out of its knees with its arms for boughs, swaying in the wind
  //   puffs    pinches a bag at its chest, strains, and rips it open as the bag's top tears off (BAG.rip: from 0.3 s)
  //   slime    heaves it up out of the floor with both hands, against its own weight
  //   crayon   scribbles it in the air, a hand going round and round as if colouring, then a stab to set it alight
  //   springtail  coaxes it up with two fingers low over the floor, then snaps its hand up like a tail
  //   elytra      both arms crossed on the chest, then swept up and out wide, as its wings open
  //   duplicator  both hands together, then pulled apart: one becomes two
  //   bunny       both hands up by its head for ears, a crouch, a hop in place, and down with a stamp of heat
  //   rift     both hands take hold of the air in front of it and tear it open, then one hand slams the floor
  //   octo     sways its hand up off the floor and back like a tentacle, wrist rolling, then reaches out and closes it on something
  //   disco    turns a ball between its hands before its face, then a hip out and a finger up at the lights
  //   throw    whips a star, a crayon or a springtail away, sidearm (a flick); lob: bowls a bomb or a slime, underarm; send: points a crawler, a bear or a cannon's
  //            aim the way it goes (its arm on that side)
  const seq = (t, ks) => { if (t <= ks[0][0]) return ks[0][1]; for (let i = 1; i < ks.length; i++) if (t <= ks[i][0]) return mix(ks[i - 1][1], ks[i][1], A.ease(ks[i][2] || 'io', (t - ks[i - 1][0]) / (ks[i][0] - ks[i - 1][0]))); return ks[ks.length - 1][1]; };
  const C = spec => pose(['ready', spec]);               // a gesture's pose: the feet stay where 'ready' has them
  const cast = (kind, def) => clip('cast-' + kind, Object.assign({name: 'Cast: ' + kind, tags: ['cast', 'match'], base: 'ready'}, def));
  const REST = 'hip';                                    // what the other hand does: on its hip
  {
    const L = [1.06, 1.29, 1.63, 1.9, 2.02, 2.14];
    const grip = C({hips: {drop: 5.2, bend: 22}, torso: {bend: 24}, head: {nod: -28}, both: {at: [10.8, 9.2, 11.4], with: 'floor', elbow: [1, -0.4, 0], palm: 'up', knuckles: [0, 1, -0.4], hand: 'cup'}, visor: 0.25});
    const heave = C({hips: {drop: 1.4, bend: -2, fwd: 0.8}, torso: {bend: -8, puff: 0.5}, head: {nod: -14}, both: {at: [13.4, 7.2, 25.4], elbow: [0.8, -0.3, -1], palm: 'up', hand: 'cup'}, visor: 0.6});
    const vee = C({hips: {drop: 0.4, bend: -4, fwd: 0.8}, torso: {bend: -14, puff: 0.9}, head: {nod: -18}, both: {at: [13.4, 2.6, 34.0], elbow: [1, -0.1, -0.6], palm: 'up', hand: 'open', shrug: 6}, visor: 0.85});
    cast('wall', {len: 2.9, fade: [0.24, 0.4], follow: {head: 0.06}, jumps: [[0.55, 0.3, 1.4, {crouch: 0, land: 0.7, tuck: 0.1}]],
      move: t => {
        if (t < 0.55) { const g = t / 0.55; return plus(grip, {drop: 0.5 * g, lu: quake(t, 0.35 * g), ru: quake(t + 0.05, 0.35 * g), cs: quake(t, 0.02 * g, 37), rmu: 0.5 * g, lmu: 0.5 * g}); }
        if (t < 0.7) return mix(plus(grip, {drop: 0.5}), heave, EASE.out((t - 0.55) / 0.15));
        let k = 0; for (const b of L) k += EASE.out(cl((t - b) / 0.09, 0, 1));
        const st = t < 2.14 ? 0.3 : 0; return plus(mix(heave, vee, k / L.length), {drop: 0.8 * pulse(t, L, 0.07), lu: quake(t, st), ru: quake(t + 0.03, st), rmu: 0.6, lmu: 0.6});
      }, fx: t => Math.max(pulse(t, [0.55], 0.3), 0.45 * pulse(t, L.slice(0, -1), 0.12), 0.85 * pulse(t, [2.14], 0.3))});
  }
  {
    const h = (o, f, u, k = 'flat') => ({at: [o, f, u], elbow: [1, -0.2, -0.8], palm: 'fwd', hand: k});
    const top0 = C({hips: {drop: 0.2}, torso: {bend: -5}, head: {nod: -12}, both: h(4.6, 9.2, 28), visor: 0.35}), top1 = C({hips: {drop: 0.2}, torso: {bend: -6}, head: {nod: -12}, both: h(15.6, 4.6, 29.4), visor: 0.35});
    const bot1 = C({hips: {drop: 3.4, bend: 4}, torso: {bend: 4}, head: {nod: -8}, both: h(14.4, 5.8, 19.6), visor: 0.35}), bot0 = C({hips: {drop: 3.4, bend: 4}, torso: {bend: 5}, head: {nod: -6}, both: h(4.6, 9.0, 21), visor: 0.35});
    const show = C({hips: {drop: 1.4, bend: 2, fwd: 0.4}, torso: {bend: 4, puff: 0.3}, head: {nod: -12}, both: {at: [8.8, 10.2, 22.6], elbow: [0.9, -0.2, -1], palm: 'up', hand: 'open'}, visor: 0.6});
    cast('mirror', {len: 1.3, fade: [0.08, 0.38], follow: {head: 0.05}, keys: [[0, top0], [0.06, top0], [0.27, top1, 'flow'], [0.44, bot1, 'flow'], [0.61, bot0, 'flow'], [0.84, show, 'back'], [1.3, show]], fx: t => Math.max(0.5 * pulse(t, [0.06], 0.15), pulse(t, [0.61], 0.3)), add: t => ({glow: 0.4 * pulse(t, [0.61], 0.25)})});
  }
  {
    const wide = C({hips: {drop: 1.4}, torso: {bend: -10, puff: 0.6}, head: {nod: -8}, both: {at: [16.6, 3.0, 25.6], elbow: [0.4, -0.6, -1], palm: 'fwd', hand: 'spread'}, visor: 0.35});
    const clap = C({hips: {drop: 2.4, bend: 4}, torso: {bend: 8}, head: {nod: -8}, both: {at: [1.45, 9.6, 23.0], elbow: [1, 0.1, -0.5], reach: 10, palm: 'in', knuckles: [0, 0.9, 0.5], hand: 'flat'}, visor: 0.4});
    const zap = C({hips: {drop: 3.8, bend: 14}, torso: {bend: 18}, head: {nod: -18}, both: {at: [11.0, 8.6, 20.4], elbow: [0.9, -0.3, -0.4], palm: 'down', knuckles: [0, 1, -0.5], hand: 'spread'}, visor: 0.4});
    cast('battery', {hits: [0.15, 0.62], len: 1.15, fade: [0.07, 0.35], keys: [[0, wide], [0.07, wide], [0.15, clap, 'in'], [0.55, clap], [0.7, zap, 'back'], [1.15, zap]],
      add: t => { const live = t > 0.15 && t < 0.58 ? 1 : 0; return {drop: 0.9 * pulse(t, [0.15], 0.1) + 1.0 * pulse(t, [0.7], 0.12), lu: quake(t, 0.5 * live, 71), ru: quake(t, 0.5 * live, 67), lf: quake(t, 0.4 * live, 53), rf: quake(t, 0.4 * live, 59), cs: quake(t, 0.03 * live, 41), glow: live * 0.5 * Math.abs(S(t * 47))}; }, fx: t => Math.max(pulse(t, [0.15], 0.35), 0.7 * pulse(t, [0.7], 0.2))});
  }
  {
    const LOCK = [0.68, 0.94, 1.42, 1.5], RAT = [2.665, 2.76, 2.88], STEP = [3.575, 3.705, 3.83, 3.96, 4.09];
    const k0 = C({hips: {drop: 0.3}, torso: {bend: -10}, head: {nod: -14}, both: {at: [12.6, 5.0, 33], elbow: [1, -0.2, -0.6], palm: 'fwd', hand: 'flat'}, visor: 0.35});   // hands up...
    const k1 = C({hips: {drop: 5.0, bend: 20}, torso: {bend: 22}, head: {nod: -26}, both: {at: [9.8, 9.8, 13.2], with: 'floor', elbow: [1, -0.3, 0.3], palm: 'down', knuckles: [0, 1, 0.2], hand: 'flat'}, visor: 0.45});   // ...slammed down, palms down
    const k2 = C({hips: {drop: 4.6, bend: 18}, torso: {bend: 20}, head: {nod: -22}, both: {at: [10.0, 9.6, 13.0], with: 'floor', elbow: [1, -0.4, -0.2], palm: 'up', knuckles: [0, 1, 0], hand: 'cup'}, visor: 0.4});   // palms up under the turret
    const k3 = C({hips: {drop: 1.2, bend: -2, fwd: 0.6}, torso: {bend: -10, puff: 0.6}, head: {nod: -16}, both: {at: [12.8, 6.4, 29.6], elbow: [0.9, -0.2, -1], palm: 'up', hand: 'cup'}, visor: 0.5});   // lifted it up
    const k4 = C({hips: {drop: 2.0, bend: 3}, torso: {bend: 8}, head: {nod: -6}, both: {at: [5.0, 11.0, 23], elbow: [1, -0.2, -0.8], turn: 0, hand: 'tight'}, visor: 0.35});   // fists on the barrel
    const k5 = C({hips: {drop: 3.2, bend: 4, fwd: -0.8}, torso: {bend: 4, puff: 0.5}, head: {nod: -6}, both: {at: [11.2, 1.6, 20.6], elbow: [0.6, -1, -0.2], turn: 0, hand: 'tight'}, visor: 0.35});   // pulled it out: fists at its sides
    const k6 = C({hips: {drop: 0.8, bend: -4, fwd: 0.8}, torso: {bend: -15, puff: 1}, head: {nod: -18}, both: {at: [16.4, 3.0, 28.4], elbow: [0.5, -0.4, -1], palm: 'fwd', hand: 'spread'}, visor: 0.9});   // power!
    cast('laser', {hits: [0.24, 2.57, 2.69, 2.78, 2.9], len: 4.6, fade: [0.05, 0.45], follow: {head: 0.05}, jumps: [[3.575, 0.3, 2, {crouch: 0, land: 0.8, tuck: 0.1}]],
      keys: [[0, k0], [0.05, k0], [0.26, k1, 'in'], [1.5, k1], [1.64, k2], [2.5, k3], [2.62, k4, 'io'], [2.665, k4], [2.71, mix(k4, k5, 1 / 3), 'out'], [2.76, mix(k4, k5, 1 / 3)], [2.81, mix(k4, k5, 2 / 3), 'out'], [2.88, mix(k4, k5, 2 / 3)], [2.94, k5, 'out'], [3.5, plus(k5, {drop: 0.9})], [3.7, k6, 'back'], [4.6, k6]],
      add: t => { const grind = t > 1.64 && t < 2.5 ? 0.35 : 0, ch = t > 2.94 && t < 3.575 ? (t - 2.94) / 0.635 : 0, q = grind + 0.45 * ch; return {drop: 0.8 * pulse(t, [0.26], 0.1) + (t < 1.62 ? 0.7 * pulse(t, LOCK, 0.08) : 0), lu: quake(t, q), ru: quake(t + 0.04, q), rmu: 0.5 * (ch + (grind ? 1 : 0)), lmu: 0.5 * (ch + (grind ? 1 : 0)), glow: 0.45 * ch + 0.5 * (t >= 3.575 ? pulse(t, STEP, 0.1) : 0)}; },
      fx: t => Math.max(pulse(t, [0.26], 0.3), 0.35 * pulse(t, LOCK, 0.1), 0.45 * pulse(t, [2.55], 0.15), 0.3 * pulse(t, RAT, 0.06), pulse(t, [3.575], 0.3), 0.5 * pulse(t, STEP.slice(1), 0.12))});
  }
  {
    const RISE = [[0.34, 0], [0.55, 0.12], [0.72, 0.2], [0.86, 0.42], [0.94, 0.37], [1, 0.52], [1.06, 0.49], [1.14, 0.68], [1.21, 0.65], [1.37, 0.9], [1.43, 1]];
    const riseAt = t => { if (t <= RISE[0][0]) return 0; for (let i = 1; i < RISE.length; i++) if (t <= RISE[i][0]) { const [a, p] = RISE[i - 1], [b, q] = RISE[i]; return p + (q - p) * (t - a) / (b - a); } return 1; };
    const low = C({hips: {drop: 4.4, bend: 14, lean: -6, shift: -0.6}, torso: {bend: 18, lean: -8}, head: {nod: -20}, right: {at: [13.6, 7.2, 12.4], with: 'floor', elbow: [1, -0.5, 0], palm: 'up', hand: 'cup'}, left: REST, visor: 0.25});
    const high = C({hips: {drop: 1.4, shift: 0.4}, torso: {bend: -4, lean: -2}, head: {nod: -14}, right: {at: [14.2, 5.4, 27.4], elbow: [0.8, -0.3, -1], palm: 'up', hand: 'cup'}, left: REST, visor: 0.45});
    const top = C({hips: {drop: 0.4, shift: 0.8, lean: 4}, torso: {bend: -10, lean: 4, puff: 0.5}, head: {nod: -18}, right: {at: [12.8, 2.6, 35.2], elbow: [1, -0.1, -0.6], palm: 'fwd', hand: 'spread'}, left: REST, visor: 0.6});
    cast('hand', {len: 2.6, fade: [0.22, 0.4], follow: {head: 0.06}, jumps: [[1.43, 0.32, 2, {crouch: 0, land: 0.7, tuck: 0.1}]],
      move: t => { if (t < 1.43) { const k = riseAt(t); return plus(mix(low, high, k), {ru: quake(t, t > 0.34 ? 0.4 : 0), rmu: 0.5}); } const k = EASE.back(cl((t - 1.43) / 0.14, 0, 1)), w = t > 1.62 ? S((t - 1.62) * 11) * cl((t - 1.62) / 0.12, 0, 1) : 0; return plus(mix(high, top, k), {ro: 1.7 * w, rws: -0.25 * w, cs: 0.05 * w, ns: -0.08 * w, glow: 0.4 * pulse(t, [1.43], 0.3)}); },
      fx: t => Math.max(pulse(t, [1.43], 0.35), 0.25 * pulse(t, [0.34], 0.12))});
  }
  {
    const F = 0.68, seal = C({hips: {drop: 2.6, bend: 4}, torso: {bend: 8}, head: {nod: 10}, both: {at: [1.45, 9.0, 24.0], elbow: [1, 0, -0.7], palm: 'in', knuckles: [0, 0.7, 0.8], hand: 'flat'}, visor: 0.3});   // head bowed over its hands
    const burst = C({hips: {drop: 0.6, bend: -4, fwd: 0.6}, torso: {bend: -14, puff: 0.8}, head: {nod: -16}, both: {at: [17.0, 1.8, 26.4], elbow: [0.4, -0.6, -1], palm: 'fwd', hand: 'spread'}, visor: 0.9});
    cast('spear', {hits: [0.7], len: 1.3, fade: [0.16, 0.35], follow: {head: 0.05}, jumps: [[F, 0.28, 1.4, {crouch: 0, land: 0.6, tuck: 0.1}]],
      move: t => { const g = cl((t - 0.16) / (F - 0.16), 0, 1); return t < F ? plus(seal, {lu: quake(t, 0.35 * g), ru: quake(t + 0.02, 0.35 * g), drop: 0.9 * g, cb: 0.06 * g, glow: 0.3 * g}) : mix(plus(seal, {drop: 0.9}), burst, EASE.back(cl((t - F) / 0.13, 0, 1))); }, fx: [[F, 1, 0.35]]});
  }
  {
    const D = [0.14, 0.42], b = {hips: {drop: 2.0, bend: 6}, torso: {bend: 10, lean: -4, turn: -8}, head: {nod: -12, turn: -6}, left: REST, visor: 0.3};
    const hi = C(plusP(b, {right: {at: [12.6, 8.4, 24.4], elbow: [0.9, -0.4, -0.8], palm: 'down', hand: 'spread'}})), lo = C(plusP(b, {hips: {drop: 2.6, bend: 10}, torso: {bend: 16, lean: -6, turn: -8}, right: {at: [12.6, 7.4, 18.8], elbow: [0.9, -0.4, -0.3], palm: 'down', hand: 'flat'}}));
    const cup = C({hips: {drop: 1.2}, torso: {bend: 4}, head: {nod: -6}, both: {at: [4.6, 10.6, 22.4], elbow: [1, -0.2, -0.8], palm: [-0.7, 0, 0.7], hand: 'cup'}, visor: 0.35});
    cast('ball', {len: 1.1, fade: [0.08, 0.32], follow: {head: 0.05}, keys: [[0, hi], [0.14, lo, 'in'], [0.28, hi, 'out'], [0.42, lo, 'in'], [0.6, hi, 'out'], [0.8, cup, 'io'], [1.1, cup]], add: t => ({drop: 0.8 * pulse(t, D, 0.1), glow: 0.4 * pulse(t, D, 0.12)}), fx: t => 0.8 * pulse(t, D, 0.18)});
  }
  {                                                      // scribbles the crayon: one hand held out like it grips one, going round and round, then a jab at the floor
    const b = {hips: {drop: 1.8, bend: 5}, torso: {bend: 9, lean: -3, turn: -6}, head: {nod: -10, turn: -6}, left: REST, visor: 0.35};
    const at = (x, z) => C(plusP(b, {right: {at: [x, 9.4, z], elbow: [0.9, -0.4, -0.6], palm: 'down', hand: 'cup'}})), L = at(8.0, 22.4), U = at(10.2, 25.0), R = at(12.4, 22.4), D = at(10.2, 20.0);
    const jab = C(plusP(b, {hips: {drop: 2.2, bend: 8}, torso: {bend: 12, lean: -4, turn: -6}, right: {at: [10.4, 9.0, 20.4], elbow: [0.9, -0.3, -0.4], palm: 'down', hand: 'cup'}, visor: 0.8}));
    cast('crayon', {len: 1.4, fade: [0.12, 0.34], follow: {head: 0.05, wrists: 0.04}, keys: [[0, L], [0.12, U], [0.22, R], [0.32, D], [0.42, L], [0.52, U], [0.62, R], [0.72, D], [0.82, U], [0.98, jab, 'in'], [1.1, jab], [1.4, plus(jab, {drop: -0.4})]], fx: t => Math.max(pulse(t, [0.98], 0.3), 0.3 * pulse(t, [0.22, 0.42, 0.62], 0.1))});
  }
  {                                                      // calls the octopus up: both arms sway up from the floor like tentacles, wrists rolling, then a hand reaches out and closes on something
    const b = {hips: {drop: 2.6, bend: 8, lean: -2}, torso: {bend: 10, lean: -3}, head: {nod: -13}, visor: 0.4};
    const down = C(plusP(b, {right: {at: [12.4, 8.2, 20.2], elbow: [0.9, -0.3, -0.2], palm: 'down', hand: 'open'}, left: REST})), up = C({hips: {drop: 1.0, bend: 0}, torso: {bend: -3, turn: -6, puff: 0.3}, head: {nod: -10}, right: {at: [14.6, 5.4, 25.8], elbow: [1, -0.4, -0.5], palm: 'down', hand: 'open'}, left: REST, visor: 0.6});
    const roll = C({hips: {drop: 1.6, bend: 4}, torso: {bend: 4, turn: 5}, head: {nod: -12}, right: {at: [11.8, 7.4, 22.4], elbow: [1, -0.3, -0.4], palm: 'up', hand: 'open'}, left: REST, visor: 0.6}), grab = C({hips: {drop: 1.4, bend: 6, fwd: 0.4}, torso: {bend: 9, turn: 8}, head: {nod: -13}, right: {at: [10.4, 10.0, 21.4], elbow: [0.9, -0.5, -0.4], palm: 'down', hand: 'fist'}, left: REST, visor: 0.8});
    cast('octo', {len: 1.3, fade: [0.12, 0.34], follow: {head: 0.05, wrists: 0.09}, keys: [[0, down], [0.26, up, 'io'], [0.5, roll, 'io'], [0.72, up, 'io'], [0.92, grab, 'out'], [1.3, grab]], fx: t => Math.max(0.5 * pulse(t, [0.26, 0.72], 0.2), pulse(t, [0.9], 0.3))});
  }
  {                                                      // tears the air open: both hands meet in front of its chest, haul apart, then a hand comes down on the floor
    const grip = C({hips: {drop: 1.8, bend: 4}, torso: {bend: 10}, head: {nod: 6}, both: {at: [2.2, 9.8, 23.6], elbow: [1, -0.1, -0.5], palm: 'in', knuckles: [0, 0.8, 0.5], hand: 'grip'}, visor: 0.3}), strain = plus(grip, {drop: 0.8});
    const rip = C({hips: {drop: 1.0, bend: -2, fwd: 0.4}, torso: {bend: -9, puff: 0.7}, head: {nod: -12}, both: {at: [16.2, 4.6, 26.2], elbow: [0.5, -0.5, -1], palm: 'fwd', hand: 'grip'}, visor: 0.9});
    const slam = C({hips: {drop: 5.6, bend: 24}, torso: {bend: 25, lean: -4, turn: 4}, head: {nod: -28}, right: {at: [10.6, 10.0, 11.2], with: 'floor', elbow: [1, -0.4, 0.2], palm: 'down', knuckles: [0, 1, 0.2], hand: 'flat'}, left: {at: [12.0, 7.0, 20.6], elbow: [1, -0.4, -0.2], palm: 'down', hand: 'open'}, visor: 0.9});
    cast('rift', {hits: [0.94], len: 1.4, fade: [0.12, 0.36], follow: {head: 0.05, wrists: 0.04}, keys: [[0, grip], [0.2, grip], [0.4, strain], [0.56, rip, 'out'], [0.72, rip], [0.94, slam, 'in'], [1.4, slam]], fx: t => Math.max(pulse(t, [0.54], 0.3), pulse(t, [0.94], 0.3), 0.3 * pulse(t, [0.22, 0.38], 0.12))});
  }
  {                                                      // coaxes the springtail out of the mycelium: a hand low over the floor, two little taps, a crouch, then the whole hand snaps up, as its tail will
    const b = {hips: {drop: 3.2, bend: 11, lean: -3}, torso: {bend: 14, lean: -5, turn: -8}, head: {nod: -16, turn: -5}, left: REST, visor: 0.35};
    const low = C(plusP(b, {right: {at: [11.4, 8.4, 15.6], elbow: [0.9, -0.4, -0.2], palm: 'down', hand: 'point'}})), tap = C(plusP(b, {right: {at: [11.4, 9.2, 13.8], elbow: [0.9, -0.4, -0.2], palm: 'down', hand: 'point'}}));
    const coil = C(plusP(b, {hips: {drop: 4.4, bend: 15, lean: -3}, torso: {bend: 18, lean: -6, turn: -10}, right: {at: [10.6, 8.6, 14.0], elbow: [1, -0.4, -0.1], palm: 'up', hand: 'fist'}})), snap = C({hips: {drop: 0.8, bend: -2, fwd: 0.4}, torso: {bend: -6, turn: 4, puff: 0.4}, head: {nod: -13}, right: {at: [12.8, 5.6, 28.6], elbow: [0.9, -0.3, -0.9], palm: 'up', hand: 'open'}, left: REST, visor: 0.75});
    cast('springtail', {len: 1.25, fade: [0.12, 0.34], follow: {head: 0.05, wrists: 0.05}, keys: [[0, low], [0.12, tap, 'in'], [0.22, low, 'out'], [0.32, tap, 'in'], [0.44, low, 'out'], [0.62, coil, 'io'], [0.76, snap, 'out'], [1.25, snap]], fx: t => Math.max(pulse(t, [0.74], 0.28), 0.35 * pulse(t, [0.12, 0.32], 0.1))});
  }
  {                                                      // stands the Duplicator up, and shows what it does: both hands together in front, then drawn apart, one thing becoming two
    const one = C({hips: {drop: 2.2, bend: 7}, torso: {bend: 11}, head: {nod: -12}, both: {at: [2.4, 9.8, 20.6], elbow: [1, -0.2, -0.5], palm: [-1, 0, 0.1], hand: 'flat'}, visor: 0.35});
    const lift = C({hips: {drop: 1.2, bend: 1}, torso: {bend: 1}, head: {nod: -12}, both: {at: [2.6, 9.4, 27.6], elbow: [1, -0.2, -0.6], palm: [-1, 0, 0.1], hand: 'flat'}, visor: 0.55});
    const two = C({hips: {drop: 1.0, bend: -1, fwd: 0.3}, torso: {bend: -5, puff: 0.5}, head: {nod: -12}, both: {at: [14.2, 7.4, 26.4], elbow: [0.8, -0.3, -0.8], palm: [-0.8, 0.2, 0.4], hand: 'open'}, visor: 0.8});
    cast('duplicator', {len: 1.3, fade: [0.12, 0.36], follow: {head: 0.05, wrists: 0.05}, keys: [[0, one], [0.14, one], [0.4, lift, 'out'], [0.52, lift], [0.72, two, 'out'], [1.3, two]], fx: t => Math.max(pulse(t, [0.7], 0.26), 0.4 * pulse(t, [0.36], 0.14))});
  }
  {                                                      // calls the Molten Bunny: two hands up beside its head for ears, they bob twice, a crouch, a little spring onto its toes, and both hands come down on the floor's heat
    const E = (y, z, x = 6.4) => ({at: [x, y, z], elbow: [1, 0.1, -0.5], palm: [0, -1, 0.1], hand: 'flat'});
    const ears = C({hips: {drop: 1.4, bend: 2}, torso: {bend: 1, puff: 0.2}, head: {nod: -8}, both: E(5.6, 33.6, 7.0), visor: 0.5}), bob = C({hips: {drop: 2.6, bend: 5}, torso: {bend: 5}, head: {nod: -10}, both: E(7.6, 31.0, 7.4), visor: 0.4});
    const coil = C({hips: {drop: 4.4, bend: 13}, torso: {bend: 14}, head: {nod: -18}, both: E(9.4, 24.0, 7.2), visor: 0.35}), hop = C({hips: {drop: 0.4, bend: -2, fwd: 0.4}, torso: {bend: -5, puff: 0.6}, head: {nod: -12}, both: E(5.2, 34.2, 7.0), visor: 0.85});
    const land = C({hips: {drop: 3.0, bend: 9}, torso: {bend: 12}, head: {nod: -14}, both: {at: [10.2, 8.6, 20.4], elbow: [1, -0.3, -0.3], palm: 'down', hand: 'open'}, visor: 0.7});
    cast('bunny', {len: 1.35, fade: [0.12, 0.36], follow: {head: 0.05, wrists: 0.05}, keys: [[0, ears], [0.12, bob], [0.24, ears], [0.36, bob], [0.5, coil], [0.68, hop, 'out'], [0.78, hop], [0.94, land, 'in'], [1.35, land]], fx: t => Math.max(pulse(t, [0.94], 0.3), 0.35 * pulse(t, [0.68], 0.16))});
  }
  {                                                      // opens the Elytra Shield: crouched over it, both forearms shut in front like wing cases, then swept up and out wide, chest first
    const shut = C({hips: {drop: 3.4, bend: 12}, torso: {bend: 16}, head: {nod: -14}, both: {at: [2.8, 9.8, 22.8], elbow: [1, -0.5, 0.1], palm: [0, -1, 0.2], hand: 'fist'}, visor: 0.3});
    const rise = C({hips: {drop: 1.6, bend: 2}, torso: {bend: 2, puff: 0.3}, head: {nod: -12}, both: {at: [7.6, 9.0, 29.2], elbow: [1, -0.4, -0.3], palm: [0, -1, 0.3], hand: 'flat'}, visor: 0.6});
    const wide = C({hips: {drop: 0.8, bend: -3, fwd: 0.4}, torso: {bend: -8, puff: 0.7}, head: {nod: -10}, both: {at: [15.4, 5.6, 29.6], elbow: [0.9, -0.3, -0.7], palm: [0.2, -1, 0.3], hand: 'open'}, visor: 0.9});
    cast('elytra', {len: 1.3, fade: [0.12, 0.36], follow: {head: 0.05, wrists: 0.05}, keys: [[0, shut], [0.2, shut], [0.42, rise, 'out'], [0.64, wide, 'out'], [1.3, wide]], fx: t => Math.max(pulse(t, [0.6], 0.3), 0.35 * pulse(t, [0.3], 0.14))});
  }
  {                                                      // the disco ball: turned between both hands before its face, then the pose: a hip out, one finger up at the lights
    const over = {hips: {drop: 0.8, bend: -1}, torso: {bend: -6, puff: 0.4}, head: {nod: -20}, visor: 0.5};
    const T1 = C({...over, right: {at: [6.6, 6.4, 33.4], elbow: [1, -0.2, -0.4], palm: 'in', hand: 'cup'}, left: {at: [6.6, 9.4, 31.4], elbow: [1, -0.2, -0.4], palm: 'in', hand: 'cup'}}), T2 = C({...over, right: {at: [6.6, 9.4, 31.4], elbow: [1, -0.2, -0.4], palm: 'in', hand: 'cup'}, left: {at: [6.6, 6.4, 33.4], elbow: [1, -0.2, -0.4], palm: 'in', hand: 'cup'}});
    const fever = C({hips: {drop: 1.6, shift: 1.5, lean: 7, turn: 6}, torso: {bend: -5, lean: -9, turn: 6, puff: 0.5}, head: {turn: -18, nod: -12, tilt: 6}, right: {at: [15.4, 2.4, 31.6], elbow: [1, -0.2, -0.8], hand: 'point'}, left: {on: 'hip', at: [10.0, 1.2, 18.6]}, visor: 0.9});
    cast('disco', {len: 1.4, fade: [0.12, 0.36], follow: {head: 0.06, wrists: 0.04}, keys: [[0, T1], [0.16, T1], [0.34, T2], [0.52, T1], [0.78, fever, 'back'], [1.4, fever]], fx: t => Math.max(pulse(t, [0.74], 0.3), 0.35 * pulse(t, [0.16, 0.34, 0.52], 0.1))});
  }
  {                                                      // calls the slime up out of the floor: hands low and wide, heaving it up against its own weight as it stretches, then a shove to set it wobbling
    const dip = C({hips: {drop: 4.6, bend: 17}, torso: {bend: 20}, head: {nod: -22}, both: {at: [11.0, 9.8, 13.4], with: 'floor', elbow: [1, -0.3, 0.1], palm: 'up', knuckles: [0, 1, -0.1], hand: 'cup'}, visor: 0.3});
    const heave = C({hips: {drop: 2.6, bend: 6}, torso: {bend: 6}, head: {nod: -12}, both: {at: [9.6, 10.2, 21.6], elbow: [1, -0.2, -0.6], palm: 'up', hand: 'cup'}, visor: 0.45}), up = C({hips: {drop: 0.8, bend: -2, fwd: 0.4}, torso: {bend: -8, puff: 0.6}, head: {nod: -14}, both: {at: [13.4, 5.6, 29.0], elbow: [1, -0.2, -0.7], palm: 'up', hand: 'open'}, visor: 0.75});
    cast('slime', {len: 1.35, fade: [0.12, 0.36], follow: {head: 0.06, wrists: 0.06}, keys: [[0, dip], [0.16, dip], [0.42, heave, 'in'], [0.66, up, 'out'], [0.84, heave], [1.02, up], [1.35, up]], fx: t => Math.max(pulse(t, [0.62], 0.25), 0.4 * pulse(t, [1.0], 0.16))});
  }
  {
    const B3 = [0.2, 0.5, 0.8], out = C({hips: {drop: 2.0, bend: 3}, torso: {bend: 6, turn: 10}, head: {nod: -8, tilt: 10}, right: {at: [11.2, 8.8, 22], elbow: [0.8, -0.3, -1], palm: 'up', hand: 'flat'}, left: REST, visor: 0.3});
    const back = C({hips: {drop: 1.4, bend: -2}, torso: {bend: -9, turn: -4}, head: {nod: -14, tilt: 10}, right: {at: [10.4, 4.6, 26.4], elbow: [0.9, -0.5, -1], palm: 'back', knuckles: 'up', hand: 'cup'}, left: REST, visor: 0.5});
    cast('crawler', {len: 1.25, fade: [0.12, 0.32], follow: {head: 0.06, wrists: 0.04}, move: t => { let k = 0; for (const c of B3) if (t >= c - 0.12 && t < c + 0.18) k = Math.max(k, S(PI * (t - c + 0.12) / 0.3)); return mix(out, back, k); }, fx: t => 0.5 * pulse(t, B3.map(c => c + 0.03), 0.15)});
  }
  {
    const low = C({hips: {drop: 4.8, bend: 18}, torso: {bend: 22}, head: {nod: -22}, both: {at: [10.4, 9.4, 12.4], with: 'floor', elbow: [1, -0.4, 0], palm: 'up', knuckles: [0, 1, -0.2], hand: 'cup'}, visor: 0.3});
    const up = C({hips: {drop: 0.4, bend: -4, fwd: 0.6}, torso: {bend: -13, puff: 0.8}, head: {nod: -18}, both: {at: [13.0, 3.6, 34.0], elbow: [1, -0.1, -0.6], palm: 'up', hand: 'open'}, visor: 0.7}), wav = C({hips: {drop: 1.6, bend: 2}, torso: {bend: 4}, head: {nod: -10}, both: {at: [11.2, 9.4, 27.4], elbow: [0.9, -0.2, -1], palm: 'up', hand: 'open'}, visor: 0.45});
    cast('bear', {len: 1.55, fade: [0.12, 0.38], follow: {head: 0.06, wrists: 0.05}, jumps: [[0.32, 0.32, 1.6, {crouch: 0, land: 0.8, tuck: 0.1}]], keys: [[0, low], [0.15, low], [0.42, up, 'out'], [0.62, wav], [0.8, up], [0.98, wav], [1.15, up], [1.55, up]], fx: t => Math.max(pulse(t, [0.38], 0.3), 0.4 * pulse(t, [0.62, 0.98], 0.15))});
  }
  {                                                      // kneels into the floor, palms down, then coaxes it up and out
    const sow = C({hips: {drop: 5.0, bend: 20}, torso: {bend: 23}, head: {nod: -26}, both: {at: [8.6, 10.0, 13.0], with: 'floor', elbow: [1, -0.3, 0.2], palm: 'down', knuckles: [0, 1, 0.2], hand: 'spread'}, visor: 0.3});
    const rise = C({hips: {drop: 2.4, bend: 5}, torso: {bend: 7}, head: {nod: -14}, both: {at: [9.4, 10.6, 21.5], elbow: [1, -0.2, -0.6], palm: 'up', hand: 'spread'}, visor: 0.5});
    const spread = C({hips: {drop: 1.4, bend: 0, fwd: 0.4}, torso: {bend: -5, puff: 0.5}, head: {nod: -14}, both: {at: [16.8, 5.2, 24.6], elbow: [0.9, -0.3, -0.8], palm: 'up', hand: 'spread'}, visor: 0.75});
    cast('fungus', {len: 1.9, fade: [0.14, 0.4], follow: {head: 0.06, wrists: 0.05}, keys: [[0, sow], [0.34, sow], [0.86, rise], [1.4, spread], [1.9, spread]],
      add: t => { const w = cl((t - 0.34) / 0.3, 0, 1) * cl((1.9 - t) / 0.4, 0, 1); return {drop: 0.7 * pulse(t, [0.16], 0.14), lu: 0.05 * w * Math.sin(t * 9), ru: -0.05 * w * Math.sin(t * 9 + 0.8), cs: 0.03 * w * Math.sin(t * 5)}; }, fx: t => Math.max(0.9 * pulse(t, [0.18], 0.3), 0.6 * pulse(t, [1.36], 0.35))});
  }
  {
    const hold = C({hips: {drop: 2.6, bend: 8}, torso: {bend: 10, turn: -10}, head: {nod: -14}, right: {at: [12.2, 8.0, 24.0], elbow: [0.9, -0.5, -0.4], palm: 'down', hand: 'grip'}, left: REST, visor: 0.25});
    const sow = C({hips: {drop: 5.6, bend: 24}, torso: {bend: 25, lean: -4, turn: 4}, head: {nod: -28}, right: {at: [10.6, 10.0, 11.2], with: 'floor', elbow: [1, -0.4, 0.2], palm: 'down', knuckles: [0, 1, 0.2], hand: 'flat'}, left: {at: [12.0, 7.0, 20.6], elbow: [1, -0.4, -0.2], palm: 'down', hand: 'open'}, visor: 0.3});
    const sprout = C({hips: {drop: 3.4, bend: 6}, torso: {bend: 6}, head: {nod: -10}, both: {at: [9.0, 8.8, 22.6], elbow: [1, -0.2, -0.6], palm: 'up', hand: 'cup'}, visor: 0.45});
    const boughs = C({hips: {drop: 0.5, bend: -3, fwd: 0.5}, torso: {bend: -10, puff: 0.8}, head: {nod: -17}, both: {at: [16.2, 2.8, 31.6], elbow: [1, -0.3, -0.4], palm: 'up', hand: 'spread', shrug: 4}, visor: 0.8});
    cast('tree', {hits: [0.22], len: 2.3, fade: [0.12, 0.42], follow: {head: 0.06, wrists: 0.06}, keys: [[0, hold], [0.06, hold], [0.22, sow, 'in'], [0.5, sow], [0.95, sprout], [1.5, boughs, 'out'], [2.3, boughs]],
      add: t => { const w = cl((t - 1.25) / 0.35, 0, 1) * cl((2.3 - t) / 0.3, 0, 1), a = Math.sin((t - 1.25) * 4.6); return {drop: 0.9 * pulse(t, [0.22], 0.12), cs: 0.06 * w * a, lo: 1.1 * w * a, ro: -1.1 * w * a, lu: 0.8 * w * Math.sin((t - 1.25) * 4.6 + 0.9), ru: -0.8 * w * Math.sin((t - 1.25) * 4.6 + 0.9)}; },
      fx: t => Math.max(0.6 * pulse(t, [0.22], 0.25), 0.95 * pulse(t, [1.45], 0.4))});
    const F = 0.32, pinch = C({hips: {drop: 1.8, bend: 4}, torso: {bend: 10}, head: {nod: 6}, both: {at: [2.2, 9.8, 23.6], elbow: [1, -0.1, -0.5], palm: 'in', knuckles: [0, 0.8, 0.5], hand: 'grip'}, visor: 0.3});
    const rip = C({hips: {drop: 1.0, bend: -2, fwd: 0.4}, torso: {bend: -9, puff: 0.7}, head: {nod: -12}, both: {at: [16.2, 4.6, 26.2], elbow: [0.5, -0.5, -1], palm: 'fwd', hand: 'grip'}, visor: 0.8});
    cast('puffs', {hits: [F + 0.02], len: 1.1, fade: [0.1, 0.35], follow: {head: 0.05},
      move: t => { const g = cl((t - 0.1) / (F - 0.1), 0, 1); return t < F ? plus(pinch, {lu: quake(t, 0.4 * g), ru: quake(t + 0.03, 0.4 * g), drop: 0.8 * g}) : mix(plus(pinch, {drop: 0.8}), rip, EASE.back(cl((t - F) / 0.12, 0, 1))); }, fx: [[F + 0.04, 1, 0.35]]});
  }
  {                                                      // the right arm whips across from its own side, the whole body turning into it
    const back = C({hips: {drop: 2.0, turn: -14, shift: -0.9}, torso: {bend: 2, turn: -38}, head: {turn: 42, nod: -6}, right: {at: [16.4, -0.6, 26.4], elbow: [0.5, -0.8, -0.5], palm: 'fwd', hand: 'grip'}, left: {at: [8.0, 9.4, 23.4], elbow: [0.9, -0.2, -1], hand: 'open'}, visor: 0.3});
    const fwd = C({hips: {drop: 2.8, turn: 12, shift: 0.9, bend: 5}, torso: {bend: 10, turn: 28}, head: {turn: -30, nod: -12}, right: {at: [4.4, 11.4, 23.8], elbow: [0.9, 0, -0.9], palm: 'down', hand: 'flat'}, left: {at: [13.2, -1.4, 20], elbow: [0.6, -1, -0.2], hand: 'open'}, visor: 0.5});
    const thru = plus(fwd, {ct: 0.16, cb: 0.06, ro: -2.4, rf: -1.2, ru: -1.6});   // and on through
    cast('throw', {len: 0.75, fade: [0.04, 0.32], keys: [[0, back], [0.05, back], [0.16, fwd, 'in'], [0.3, thru, 'out'], [0.75, fwd]], fx: [[0.14, 0.6, 0.15]]});
  }
  {
    const back = C({hips: {drop: 3.4, bend: 12, turn: -8}, torso: {bend: 14, turn: -18}, head: {nod: -20, turn: 20}, right: {at: [11.8, -5.8, 18.0], elbow: [0.5, -1, 0], palm: 'fwd', hand: 'cup'}, left: {at: [9.4, 9.0, 22.6], elbow: [0.9, -0.2, -1], hand: 'open'}, visor: 0.3});
    const rel = C({hips: {drop: 2.6, bend: 6, turn: 4}, torso: {bend: 8, turn: 6}, head: {nod: -18, turn: -6}, right: {at: [9.4, 9.2, 20], elbow: [0.8, -0.4, -1], palm: 'up', hand: 'open'}, left: {at: [12.6, 0.6, 20], elbow: [0.6, -1, -0.2], hand: 'open'}, visor: 0.5});
    const fwd = C({hips: {drop: 0.8, bend: -2, turn: 8}, torso: {bend: -7, turn: 12}, head: {nod: -16, turn: -14}, right: {at: [7.6, 9.2, 29.4], elbow: [0.9, 0, -1], palm: 'up', hand: 'open'}, left: {at: [12.6, 0, 19], elbow: [0.6, -1, -0.2], hand: 'open'}, visor: 0.5});
    cast('lob', {len: 0.8, fade: [0.05, 0.32], jumps: [[0.17, 0.28, 1, {crouch: 0, land: 0.5, tuck: 0.1}]], keys: [[0, back], [0.05, back], [0.16, rel, 'in'], [0.26, fwd, 'out'], [0.8, fwd]], fx: [[0.17, 0.6, 0.15]]});
  }
  cast('send', {hits: [0.13], len: 0.9, fade: [0.05, 0.32], move: (t, o) => {   // pointing with the arm on the side it goes (what the chest's turn doesn't cover, the arm does)
    const ph = Math.abs(o.a || 0) * 0.55, wind = C({hips: {drop: 1.4}, torso: {bend: -6, turn: -14}, head: {nod: -8, turn: 12}, right: {at: [12.4, 2.4, 28.6], elbow: [0.9, -0.5, -0.8], hand: 'point'}, left: {at: [10, 5.6, 20.5], elbow: [0.8, -0.8, -0.4], hand: 'fist'}, visor: 0.3});
    const aim = C({hips: {drop: 2.2, bend: 4, fwd: 0.6}, torso: {bend: 7, turn: 10}, head: {nod: -12, turn: -10}, right: {at: [6.0 + 8.6 * S(ph), -2.3 + 12.8 * Math.cos(ph), 25.4], elbow: [0.8, 0, -1], turn: 30, hand: 'point'}, left: {at: [12.8, -0.6, 19.6], elbow: [0.6, -1, -0.2], hand: 'fist'}, visor: 0.55});
    return seq(t, [[0, wind], [0.04, wind], [0.13, plus(aim, {cb: 0.05, ct: 0.08}), 'in'], [0.3, aim, 'settle']]);
  }, fx: [[0.13, 0.6, 0.15]]});

  const ACTS = ['wall', 'mirror', 'battery', 'laser', 'hand', 'spear', 'ball', 'crawler', 'bear', 'tree', 'puffs', 'slime', 'crayon', 'springtail', 'duplicator', 'elytra', 'bunny', 'octo', 'disco', 'rift', 'throw', 'lob', 'send'];
  const actLen = k => A.len('cast-' + k);
  function act(base, kind, t, o = {}) {
    const id = 'cast-' + kind, d = A.get(id); if (!d || !(t >= 0) || t >= d.len) return base;
    const left = o.arm !== 'r', a = cl(o.a || 0, -1.1, 1.1), w = Math.min(EASE.out(Math.min(1, t / d.fade[0])), EASE.io(Math.min(1, (d.len - t) / d.fade[1])));
    const g = A.sample(id, t, {mirror: left, a}), fx = g.fx || 0; delete g.fx;
    const p = mix(base, plus(g, {ht: 0.15 * a, ct: 0.45 * a, nt: 0.35 * a}), w);   // turned toward it
    for (const k of ['x', 'y', 'yaw']) p[k] = base[k] || 0;   // it stays where it stands
    p.fx = fx * w; return p;
  }

  // ---------- the club: the DJ and the crowd ----------
  // The DJ in the top right corner of a match (index.html), rocking out behind his decks to the song: since, beats since its drop
  // (negative in its intro; a beat is 1, a bar 4); e, how loud it is round now (0-1). Feet planted, knees bouncing down on every
  // beat, head nodding, leaning over the decks; each two bars a move: both hands up for the drop, then hands on the decks (his
  // left scratching the record, his right on the mixer), a fist pumped on every beat, a hand to his headphones, a hand waved
  // over the crowd. In the intro, a hand on his headphones, cueing up. Hands on the decks are placed in the floor's frame (the
  // decks don't bob with him): his table's top at 17, the records 20 up, 10.5 either side of him (arena3d's DESK). sc: how far
  // his left hand has pushed its record (radians), for the booth.
  const DJ_ORDER = ['mix', 'pump', 'mix', 'cup', 'mix', 'wave', 'pump', 'mix'];
  const DECK = pose({left: {at: [9.0, 8.4, 20.2], with: 'floor', elbow: [1, -0.2, -0.3], palm: 'down', knuckles: [0.1, 1, -0.1], hand: {fc: -0.45, th: 0.3}}}), MIXER = pose({right: {at: [3.4, 9.0, 20.0], with: 'floor', elbow: [1, -0.1, -0.3], palm: 'down', knuckles: [-0.2, 1, -0.1], hand: {fc: -0.3, th: 0.2}}});
  const DHYPE = pose({both: {at: [12.8, 4.6, 32.4], elbow: [1, -0.2, -0.6], palm: 'fwd', hand: 'spread'}}), DPUMP = pose({right: {at: [12.6, 4.4, 31.6], elbow: [1, -0.2, -0.6], turn: 0, hand: 'tight'}}), DWAVE = pose({right: {at: [13.2, 3.6, 33], elbow: [1, -0.1, -0.6], palm: 'fwd', hand: 'flat'}}), DCUP = pose({right: {on: 'cheek', at: [11.9, 2.4, 32.4]}});
  function djHands(mode, b, E) {
    const hit = beat(b - Math.floor(b));
    switch (mode) {
      case 'hype': return plus(DHYPE, {lu: 2.6 * hit * E, ru: 2.6 * hit * E, glow: 0.3 + 0.5 * hit, sc: 0});
      case 'mix': { const s = S(b * PI * 4) * E; return plus(Object.assign({}, DECK, MIXER), {lf: 0.9 * s, ro: 0.8 * S(b * PI / 2), rfc: 0.15 * S(b * PI), sc: 0.55 * s}); }   // twice a beat
      case 'pump': return plus(Object.assign({}, DECK, DPUMP), {ru: 3.4 * hit * E, rf: 0.8 * hit, rmu: 0.5 * hit, cs: 0.07 * hit, sc: 0});
      case 'wave': return plus(Object.assign({}, DECK, DWAVE), {ro: 2.0 * S(b * PI / 2), rws: 0.3 * Math.cos(b * PI / 2), cs: 0.05 * S(b * PI / 2), sc: 0});
      default: return plus(Object.assign({}, DECK, DCUP), {lf: 0.4 * S(b * PI), ns: -0.14, sc: 0});   // 'cup': a hand to his headphones
    }
  }
  const DJBASE = pose({hips: {bend: 5}, torso: {bend: 9}, head: {nod: 4}, feet: {at: [1.3, 0], turn: 12}});
  function dj(since, e = 0.8) {
    const E = 0.35 + (0.1 + 0.55 * cl(e, 0, 1)) * sstep(-1, 0.1, since), down = 0.5 + 0.5 * Math.cos(since * PI * 2), sway = S(since * PI / 2), ph = since - Math.floor(since);
    const base = plus(DJBASE, {drop: 0.7 + 1.5 * E * down, cb: 0.05 * E * down, nb: 0.17 * E * down, sx: 0.9 * E * sway, hs: 0.05 * sway, cs: -0.05 * sway, ct: 0.09 * S(since * PI / 4), nt: 0.08 * S(since * PI / 8)}); base.glow = 0.22 + 0.35 * E * Math.exp(-ph * 5);
    const sec = Math.floor(since / 8), u = since - sec * 8, mode = s => s < 0 ? 'cup' : s === 0 ? 'hype' : DJ_ORDER[(s - 1) % DJ_ORDER.length];
    const hands = s => { const h = djHands(mode(s), since, E), o = {}; for (const n in h) if (A.PART.arms.includes(n) || n === 'sc' || n === 'cs' || n === 'ns' || n === 'glow') o[n] = h[n]; return o; };
    let h = hands(sec);
    if (u > 7 && mode(sec + 1) !== mode(sec)) { const k = EASE.io(u - 7), n = hands(sec + 1), sc = h.sc + (n.sc - h.sc) * k; h = mix(h, n, k); h.sc = sc; }   // into the next move over the last beat
    const p = Object.assign({}, base); for (const n in h) p[n] = n === 'cs' || n === 'ns' ? (p[n] || 0) + h[n] : n === 'glow' ? Math.max(p.glow, h.glow) : h[n];
    return p;
  }
  clip('dj', {name: 'DJ', tags: ['club'], loop: {from: 8}, len: 40, move: t => { const p = dj(t * 2 - 8, 0.9); delete p.sc; return p; }});

  // The crowd on the club's stage (index.html), going wild to the song behind the railing: since, beats since its drop (negative
  // in its intro); e, how loud it is round now (0-1); i, which of them (each has its own order of moves and is a little off the
  // beat from the next). In the intro they nod along, some clapping. On the drop they all jump with both arms up; then every two
  // bars each moves on to its next: jumping with both fists high, one fist pumped on every beat, both arms swung side to side
  // over their heads, clapping over their heads, bouncing hard with hands on hips. Knees always bounce on the beat.
  const CHEER = ['jump', 'pump', 'wave', 'clap', 'pump', 'bounce', 'wave', 'jump'];
  const CV = pose({both: {at: [13.2, 2.8, 33.0], elbow: [1, -0.1, -0.6], turn: 0, hand: 'fist'}}), CH = pose({both: 'hip'}), CP = pose({right: {at: [12.8, 4.2, 30.6], elbow: [1, -0.2, -0.7], turn: 0, hand: 'tight'}, left: 'hip'}), CW = pose({both: {at: [13.0, 3.0, 32.4], elbow: [1, -0.1, -0.6], palm: 'fwd', hand: 'open'}});
  const CC = pose({both: {at: [4.4, 10.4, 26.6], elbow: [1, -0.1, -0.8], palm: 'in', knuckles: [0, 0.6, 1], hand: 'flat'}}), CN = pose({both: {at: [11.6, 3.2, 17.0], elbow: [0.8, -0.9, -0.2], hand: 'loose'}}), CPL = A.mirror(CP);
  function cheerHands(mode, b, ph, E, i) {
    const hit = beat(ph), air = S(PI * ph), side = i % 2 ? -1 : 1;
    switch (mode) {
      case 'jump': { const a = cl((ph - 0.14) / 0.72, 0, 1), up = 4 * a * (1 - a); return plus(CV, {z: 4.6 * E * up, drop: 2.0 * E * (1 - Math.min(1, up * 4)), lu: 1.2 * up, ru: 1.2 * up, Fp: 0.6 * Math.min(1, up * 1.3) * (1 - a), Gp: 0.6 * Math.min(1, up * 1.3) * (1 - a)}); }
      case 'pump': return plus(side > 0 ? CP : CPL, {[side > 0 ? 'ru' : 'lu']: 4.0 * hit * E, cs: 0.05 * side * hit, sx: 0.7 * side * hit});
      case 'wave': { const w = S(b * PI / 2 + i); return plus(CW, {lo: 2.2 * w, ro: -2.2 * w, lu: -1.0 * w, ru: 1.0 * w, cs: -0.16 * w, hs: 0.06 * w, sx: 1.2 * w}); }   // over two beats: both arms to one side, then the other
      case 'clap': case 'nodclap': { const c = Math.max(0, Math.cos(ph * PI * 2)) ** 2, k = mode === 'clap' ? 0 : -5.2; return plus(CC, {lo: -2.95 * c + 1.6 * (1 - c), ro: -2.95 * c + 1.6 * (1 - c), lu: k + 0.8 * c, ru: k + 0.8 * c}); }   // the hands meet on the beat
      case 'bounce': return plus(CH, {drop: 2.6 * E * (0.5 + 0.5 * Math.cos(ph * PI * 2)), nb: 0.2 * hit});
      default: return plus(CN, {lf: 0.6 * S(b * PI), rf: -0.6 * S(b * PI)});   // 'nod': arms loose, just the head
    }
  }
  function cheer(since, e = 0.8, i = 0) {
    const E = 0.4 + (0.2 + 0.4 * cl(e, 0, 1)) * sstep(-1, 0.1, since), b = since - ((i * 0.37) % 1) * 0.16, ph = b - Math.floor(b), down = 0.5 + 0.5 * Math.cos(b * PI * 2), sway = S(b * PI / 2 + i * 1.7);
    const base = {drop: 0.6 + 1.2 * E * down, cb: 0.04, nb: 0.16 * E * down - 0.12, sx: 0.9 * E * sway, hs: 0.05 * sway, cs: -0.06 * sway, ct: 0.16 * S(b * PI / 4 + i * 1.3), nt: 0.28 * S(b * PI / 8 + i * 2.1), ns: 0.05 * sway, Fo: 1.4, Go: 1.4, Fy: 0.2, Gy: 0.2, glow: 0.2 + 0.45 * E * Math.exp(-ph * 5)};
    const sec = Math.floor(since / 8), u = since - sec * 8, mode = s => s < 0 ? (i % 2 ? 'nodclap' : 'nod') : s === 0 ? 'jump' : CHEER[(s + i * 3) % CHEER.length];
    let h = cheerHands(mode(sec), b, ph, E, i);
    if (u > 7 && mode(sec + 1) !== mode(sec)) h = mix(h, cheerHands(mode(sec + 1), b, ph, E, i), EASE.io(u - 7));   // into the next over the last beat
    const o = Object.assign({}, base); for (const n in h) o[n] = ['cs', 'hs', 'sx', 'nb'].includes(n) ? (o[n] || 0) + h[n] : h[n];
    if (h.drop != null) o.drop = Math.max(base.drop * 0.5, h.drop);   // (a jump's own crouch and lift)
    return o;
  }
  clip('cheer', {name: 'Crowd', tags: ['club'], loop: {from: 6}, len: 38, move: (t, o) => cheer(t * 2 - 4, 0.9, o.i || 0)});

  // ---------- the eight specializations (js/ui/spec.js: the wheel) ----------
  // Each class's own loop, 'spec-<class>', beside its specimen, which stands at its left (js/ui/spec.js has what the specimen, the things in
  // its hands and its aura do meanwhile, on the same clock: SCENES there). Seconds matter to both: change them together.
  const STEPS2 = (t, a, b, n) => t > a && t < b ? S(cl((t - a) / Math.min(0.3, (b - a) / 3), 0, 1) * PI / 2) * S(cl((b - t) / Math.min(0.3, (b - a) / 3), 0, 1) * PI / 2) * n : 0;   // n, eased in after a and out before b

  // Kinetic, who couldn't care less: slouched on one leg, a fist at its belt, nodding to something only it can hear. It kicks at nothing, shrugs
  // it off, shoves the air (and the air goes), and points at the ceiling, one hand on its hip, rocking to it
  const KIS = {hips: {drop: 1.1, shift: -1.9, lean: -8, turn: 6, fwd: 0.6}, torso: {bend: 9, lean: 9, turn: 4}, head: {nod: 2, tilt: 9, turn: 8}, left: {on: 'belt', at: [6.9, 5.2, 17.8]}, right: {at: [11.6, 1.6, 15.2], hand: 'loose'}, leftFoot: {at: [1.9, 0.8], turn: 14}, rightFoot: {at: [1.2, 0], turn: 8}, visor: 0.2};
  const KIF = {hips: {drop: 1.0, shift: 3.4, lean: 5, turn: 0}, torso: {bend: 4, lean: -5, turn: -3}, head: {nod: 13, tilt: -3, turn: -4}, left: {on: 'belt', at: [6.9, 5.2, 17.8]}, right: {at: [13.0, 0.6, 18.4], elbow: [0.7, -0.8, -0.3], hand: 'loose'}, leftFoot: {at: [1.9, 0.8], turn: 14}, visor: 0.2};
  const KIW = {hips: {drop: 0.6, shift: 0.4, lean: 2, turn: 0}, torso: {bend: -4, lean: 2, turn: 0}, head: {nod: -6, tilt: 13, turn: 0}, both: {at: [14.2, 5.4, 22.6], elbow: [0.4, -0.6, -1], palm: 'up', shrug: 9, hand: 'open'}, leftFoot: {at: [1.9, 0.8], turn: 14}, rightFoot: {at: [1.2, 0], turn: 8}, visor: 0.15};
  const KIP = {hips: {drop: 2.0, bend: 6, fwd: 1.4, turn: -8, shift: 0}, torso: {bend: 8, turn: -16}, head: {nod: 0, turn: 16, tilt: 0}, right: {at: [7.8, 9.2, 24.6], elbow: [0.8, -0.2, -0.7], palm: 'fwd', knuckles: [0, 0.2, 1], reach: 16, shrug: 4, hand: 'spread'}, left: {at: [11.4, -2.4, 18.6], elbow: [0.6, -1, 0], hand: 'fist'}, leftFoot: {at: [1.9, 0.8], turn: 14}, rightFoot: {at: [1.2, 0], turn: 8}, visor: 0.8};
  const KIR = {hips: {drop: 1.0, shift: 0.9, lean: 5, turn: 8, bend: -3}, torso: {bend: -11, lean: -3, turn: 6, puff: 0.4}, head: {nod: -13, tilt: 7, turn: 4}, right: {at: [14.8, 3.6, 34.0], elbow: [1, 0, -0.6], palm: 'fwd', hand: {fc: 0.42, ix: 1, th: 0.8}}, left: 'hip', leftFoot: {at: [1.9, 0.8], turn: 14}, rightFoot: {at: [1.2, 0], turn: 8}, visor: 0.75};
  clip('spec-kinetic', {name: 'Specialization: Kinetic', tags: ['spec'], loop: true, len: 8.4, base: 'stand', follow: {head: 0.12, wrists: 0.1}, hits: [2.7, 4.95],
    keys: [[0, KIS], [1.9, KIS], [2.3, plusP(KIF, {hips: {shift: 2.2}, rightFoot: {at: [1.4, -4.4, 0.6], turn: 6, heel: 34}}), 'io'], [2.6, plusP(KIF, {hips: {bend: -8}, torso: {bend: 2}, rightFoot: {at: [0.6, 9.4, 3.4], turn: 6, square: 1, heel: 12}}), 'throw'], [2.8, plusP(KIF, {hips: {bend: -8}, torso: {bend: 2}, rightFoot: {at: [0.6, 9.2, 3.0], turn: 6, square: 1, heel: 12}})], [3.2, plusP(KIW, {both: {at: [13, 4, 19.4]}, head: {tilt: 4}}), 'io'], [3.5, KIW, 'back'], [4.2, KIW],
      [4.6, plusP(KIP, {hips: {turn: 14, fwd: -0.6, drop: 1.6}, torso: {turn: 18, bend: 4}, head: {turn: -14}, right: {at: [9.4, 3.2, 23.6], elbow: [0.7, -1, -0.4]}, left: {at: [10.6, 4.8, 21.6]}}), 'io'], [4.9, KIP, 'throw'], [5.35, KIP], [5.95, plusP(KIR, {right: {at: [12.6, 4.8, 24]}, left: {at: [13.0, 0.4, 18.6]}, torso: {bend: 4}, head: {nod: 6}}), 'io'], [6.3, KIR, 'back'], [7.4, KIR], [8.4, KIS, 'io']],
    add: t => {
      const n = STEPS2(t, -0.5, 1.95, 1) + STEPS2(t, 7.9, 8.9, 1), b = beat((t / 0.6) % 1), r = STEPS2(t, 6.3, 7.5, 1) * Math.abs(S((t - 6.3) * PI / 0.3)), w = bump(t, 3.72, 0.4) ;
      return {nb: 0.19 * b * n + 0.16 * r, drop: 0.35 * b * n + 0.5 * r + 0.8 * bump(t, 4.92, 0.4, 0.05), cb: 0.04 * b * n, rfc: -0.25 * b * n, Fp: 0.2 * b * n, lcu: 0.06 * w, rcu: 0.06 * w, ru: 0.7 * r, glow: 0.35 * bump(t, 4.92, 0.6, 0.04)};
    }});

  // Fluid, who has all the time there is: hands parting clouds, the weight poured from one leg to the other; palms together, a bow to the Water Bear
  // (which bows back); then its feet leave the floor, its legs fold up under it, and it hangs there, breathing
  const FUW = s => ({hips: {drop: 3.0, shift: 2.0 * s, lean: 3 * s, turn: 16 * s}, torso: {bend: 1, lean: -3 * s, turn: 14 * s}, head: {nod: 3, tilt: -2 * s, turn: 8 * s}, [s > 0 ? 'left' : 'right']: {at: [11.2, 6.0, 27.2], elbow: [1, -0.2, -0.7], palm: [0.2, 0.7, -0.6], knuckles: [-0.3, 0.5, 0.9], reach: 12, hand: 'flat'}, [s > 0 ? 'right' : 'left']: {at: [5.8, 7.0, 20.6], elbow: [1, -0.1, 0.1], palm: 'up', knuckles: [-0.9, 0.4, 0], reach: 10, hand: 'flat'}, feet: {at: [2.4, 0], turn: 8}, visor: 0.2});
  const FUB = {hips: {drop: 0.8, bend: 2, shift: 0, lean: 0, turn: 0}, torso: {bend: 1, turn: 0, lean: 0}, head: {nod: 4, turn: 0, tilt: 0}, both: {at: [1.05, 8.6, 23.6], elbow: [1, 0, -0.35], palm: 'in', knuckles: [0, 0.35, 1], hand: 'flat'}, feet: {at: [2.4, 0], turn: 8}, visor: 0.15};
  const FUO = {root: {z: 9.5}, hips: {drop: 7.6, fwd: 4, bend: -4, shift: 0, lean: 0, turn: 0}, torso: {bend: -3, turn: 0, lean: 0, puff: 0.3}, head: {nod: 6, turn: 0, tilt: 0}, both: {at: [11.2, 4.2, 17.4], with: 'hips', elbow: [1, -0.5, 0.2], palm: 'up', knuckles: [0.35, 0.9, 0], hand: {fc: -0.4, th: -0.1}},
    leftFoot: {at: [5.49, -8.01, 6.11], turn: -55, heel: 148, knee: 8}, rightFoot: {at: [3.63, -9.1, 6.29], turn: -55, heel: 148, knee: 0}, visor: 0.45};   // (knees apart, its shins under it: as SHINS, off the floor)
  const FUM = palm => ({root: {z: 4.4}, hips: {drop: 3.6, fwd: 2.2, bend: 0}, torso: {bend: 0, puff: 0.2}, head: {nod: 6}, both: {at: [11.4, 4.4, 17.8], with: 'hips', elbow: [1, -0.5, 0], palm, knuckles: [0.35, 0.9, 0], hand: 'flat'}, leftFoot: {at: [1.8, -2.4, 0.8], turn: -20, heel: 70}, rightFoot: {at: [1.4, -2.4, 0.8], turn: -20, heel: 70}, visor: 0.3});   // on its way up, or down
  clip('spec-fluid', {name: 'Specialization: Fluid', tags: ['spec'], loop: true, len: 12, base: 'stand', follow: {head: 0.16, wrists: 0.12},
    keys: [[0, FUW(1)], [1.5, FUW(-1), 'soft'], [3.0, FUW(1), 'soft'], [4.2, FUB, 'io'], [4.5, FUB], [5.0, plusP(FUB, {hips: {bend: 14, fwd: -1.2, drop: 1.0}, torso: {bend: 22}, head: {nod: 14}}), 'io'], [5.5, plusP(FUB, {hips: {bend: 14, fwd: -1.2, drop: 1.0}, torso: {bend: 22}, head: {nod: 14}})], [6.1, FUB, 'io'], [6.5, plusP(FUB, {hips: {drop: 2.6}, both: {at: [9.6, 5.8, 20.4], palm: 'in', knuckles: [0, 0.9, 0.3]}}), 'io'], [7.05, FUM('up'), 'in'], [7.7, FUO, 'out'], [10.2, FUO], [10.75, FUM('down'), 'in'], [11.3, plusP(FUB, {hips: {drop: 2.0}, both: {at: [9.6, 5.6, 20.6], palm: 'down'}, feet: {at: [2.4, 0], turn: 8}}), 'io'], [12, FUW(1), 'io']],
    add: t => { const h = STEPS2(t, 6.9, 10.9, 1), c = 1 - sstep(3.0, 3.8, t) + sstep(11.4, 12, t), w = S(t * PI * 2 / 3); return {z: 0.8 * S((t - 7.5) * PI * 2 / 2.9) * h, puff: 0.25 * S((t - 7.5) * PI * 2 / 2.9) * h, drop: -0.5 * Math.abs(Math.cos(t * PI / 1.5)) * c + 0.3 * c, lu: 0.35 * w * c, ru: -0.35 * w * c, nb: 0.02 * S((t - 7.5) * PI * 2 / 2.9) * h}; }});

  // Thermal, who is on fire again: standing there quite happy; a sniff, a look down; and the panic: hopping, slapping at its chest, its hips, its
  // other hip. Out. A long breath, a hand across the visor, a thumb up at you. And there it goes again
  const THN = {hips: {drop: 0.5, shift: 0.8, lean: 3}, torso: {bend: -3, lean: -3, puff: 0.2}, head: {nod: -4, tilt: 4, turn: 10}, both: 'hip', feet: {at: [1.3, 0], turn: 8}, visor: 0.3};
  const THL = {hips: {drop: 0.9, shift: 0.3, lean: 0, bend: 2}, torso: {bend: 10, lean: 0, turn: -14}, head: {nod: 24, tilt: -5, turn: -20}, left: 'hip', right: {at: [12.6, 0.4, 17.0], elbow: [0.6, -0.9, -0.2], palm: 'back', hand: 'open'}, feet: {at: [1.3, 0], turn: 8}, visor: 0.4};
  const THA = {hips: {drop: 0.2, shift: 0, lean: 0, bend: -3}, torso: {bend: -13, turn: 0, lean: 0, puff: 0.7}, head: {nod: -14, turn: 0, tilt: 0}, both: {at: [15.0, 2.8, 31.0], elbow: [0.7, -0.3, -0.8], palm: 'fwd', hand: 'spread'}, feet: {at: [1.3, 0], turn: 8}, visor: 1};
  const THP = (s, u = 0) => ({hips: {drop: 2.0, shift: -0.8 * s, lean: -4 * s, bend: 5, turn: 9 * s}, torso: {bend: 12, lean: 5 * s, turn: 9 * s}, head: {nod: 18 - 8 * u, turn: 14 * s, tilt: 5 * s}, [s > 0 ? 'left' : 'right']: {at: [6.4, 9.0, 22.4 - 1.4 * u], elbow: [1, 0, -0.2], palm: 'back', knuckles: [-0.9, 0.2, 0.2], hand: 'flat'}, [s > 0 ? 'right' : 'left']: {at: [12.6, 4.4 - 2.4 * u, 18.4], elbow: [1, -0.5, -0.1], palm: 'in', hand: 'flat'}, feet: {at: [1.3, 0], turn: 8}, visor: 1});
  const THW = {hips: {drop: 1.6, shift: 1.2, lean: 6, bend: 2, turn: 0}, torso: {bend: 7, lean: -8, turn: 4}, head: {nod: 12, tilt: -8, turn: -8}, right: {at: [6.8, 10.6, 29.6], elbow: [1, 0, -0.5], palm: 'back', knuckles: [-0.9, 0.1, 0.35], shrug: 16, reach: 16, hand: 'flat'}, left: {at: [11.4, 2.0, 14.8], hand: 'relaxed'}, feet: {at: [1.3, 0], turn: 8}, visor: 0.1};
  const THU = {hips: {drop: 0.7, shift: -0.8, lean: -4, turn: -6}, torso: {bend: -5, lean: 5, turn: -8, puff: 0.4}, head: {nod: -4, tilt: 7, turn: 8}, right: {at: [10.2, 9.0, 25.6], elbow: [0.9, -0.3, -0.9], palm: 'in', knuckles: [-0.3, 0.9, 0.2], hand: 'thumb'}, left: 'hip', feet: {at: [1.3, 0], turn: 8}, visor: 0.45};
  const THS = [[2.45, 1, 0], [3.1, 1, 1], [3.55, -1, 0], [4.2, -1, 1]];   // which side it is beating at, and when
  clip('spec-thermal', {name: 'Specialization: Thermal', tags: ['spec'], loop: true, len: 9.4, base: 'stand', follow: {head: 0.08, wrists: 0.05}, hits: [1.75, 8.55],
    keys: [[0, THN], [0.7, plusP(THN, {head: {turn: -8, tilt: -3}}), 'io'], [1.2, THL, 'io'], [1.55, plusP(THL, {head: {nod: 27}})], [1.75, THA, 'out'], [2.05, THA], ...THS.map(([at, s, u]) => [at, THP(s, u), 'io']), [4.6, plusP(THP(-1, 1), {hips: {drop: 1.4}, head: {nod: 22}}), 'io'], [4.9, plusP(THP(-1, 1), {hips: {drop: 1.4}, head: {nod: 24, turn: 6}})], [5.3, plusP(THW, {right: {at: [4.4, 10.8, 29.2]}, torso: {bend: 1}, head: {nod: 6}}), 'io'], [5.75, THW, 'soft'], [6.2, plusP(THW, {right: {at: [11.8, 6.0, 22.4], palm: 'back', hand: 'relaxed'}, torso: {bend: 12}, hips: {drop: 2.0}, head: {nod: 18}}), 'out'],
      [6.9, plusP(THU, {right: {at: [10.4, 5.6, 20.4]}, hips: {drop: 1.4}, torso: {bend: 3}}), 'io'], [7.2, THU, 'back'], [8.2, THU], [8.36, plusP(THU, {hips: {drop: 1.1}, head: {nod: 6}, visor: 0.9}), 'io'], [8.55, plusP(THA, {both: {at: [14.6, 4.0, 26.4]}, hips: {drop: 0}, torso: {bend: -9}}), 'out'], [8.75, plusP(THA, {both: {at: [14.2, 4.0, 24.4]}, hips: {drop: 0.6}, torso: {bend: -5}, head: {nod: 4}})], [9.4, THN, 'io']],
    jumps: [[1.72, 0.34, 2.6, {crouch: 0.6, land: 1.4, tuck: 0.3, pre: 0.1}]],
    add: t => { const p = STEPS2(t, 2.2, 4.7, 1), n = (t - 2.03) / 0.27, h = Math.abs(S(n * PI)), i = Math.floor(n) % 2 ? 1 : -1, q = STEPS2(t, 5.3, 6.9, 1), d = beat((n + 0.5) % 1, 5);
      return {drop: -0.7 * h * p + 0.5 * d * p, z: 2.4 * h * p, Fu: i > 0 ? 1.4 * h * p : 0, Gu: i < 0 ? 1.4 * h * p : 0, Fp: i > 0 ? 0.35 * h * p : 0, Gp: i < 0 ? 0.35 * h * p : 0, nt: 0.16 * S(t * PI * 7) * p, cb: -0.07 * S((t - 5.3) * PI / 0.8) * q, lf: (0.9 - 2.3 * d) * p * 0.8, rf: (0.6 - 1.4 * d) * p, lo: 1.2 * (1 - d) * p, ro: 1.4 * (1 - d) * p, puff: 0.3 * Math.max(0, S((t - 5.6) * PI / 0.65)) * q, glow: 0.1 * d * p}; }});

  // Cryogenic, who is not in a hurry: leaning back with its hands behind its helmet; a slow nod; a finger-gun from the hip, and the other, each
  // with its little kick; arms folded; and back it leans
  const CRL = {hips: {drop: 0.8, shift: 1.5, lean: 6, fwd: 1.6, bend: -7}, torso: {bend: -10, lean: -4, puff: 0.35}, head: {nod: -6, tilt: 6, turn: 6}, both: {at: [10.5, -5, 32], elbow: [1, 0, -0.3], palm: 'in', knuckles: [-0.3, -0.5, 0.8], shrug: 10, hand: 'cup'}, feet: {at: [1.6, 0], turn: 12}, visor: 0.2};
  const CRG = s => ({hips: {drop: 1.2, shift: -1.3 * s, lean: -5 * s, turn: 8 * s, fwd: 0.6}, torso: {bend: -7, lean: 6 * s, turn: 8 * s, puff: 0.3}, head: {nod: 1, tilt: -9 * s, turn: -10 * s}, [s > 0 ? 'right' : 'left']: {at: [8.0, 10.4, 24.4], elbow: [0.9, -0.4, -0.7], palm: 'in', knuckles: [0, 1, 0.1], hand: {fc: 0.38, ix: 1, th: 0.9}}, [s > 0 ? 'left' : 'right']: {on: 'belt', at: [6.9, 5.2, 17.8]}, feet: {at: [1.6, 0], turn: 12}, visor: 0.5});
  const CR2 = {hips: {drop: 1.3, shift: 0, lean: 0, turn: 0, fwd: 0.8, bend: -3}, torso: {bend: -9, lean: 0, turn: 0, puff: 0.4}, head: {nod: 4, tilt: 7, turn: 0}, both: {at: [8.2, 10.2, 24.2], elbow: [0.9, -0.4, -0.7], palm: 'in', knuckles: [0.06, 1, 0.1], hand: {fc: 0.38, ix: 1, th: 0.9}}, feet: {at: [1.6, 0], turn: 12}, visor: 0.6};
  const CRF = [FOLD, {hips: {drop: 0.7, shift: -1.2, lean: -5, fwd: 0.8, bend: -4}, torso: {bend: -8, lean: 5, turn: -6, puff: 0.4}, head: {nod: -5, tilt: -4, turn: 6}, feet: {at: [1.6, 0], turn: 12}, visor: 0.3}];
  const GUNS = [3.75, 4.75, 5.55];
  clip('spec-cryogenic', {name: 'Specialization: Cryogenic', tags: ['spec'], loop: true, len: 10, base: 'stand', follow: {head: 0.16, wrists: 0.09},
    keys: [[0, CRL], [2.4, CRL], [2.95, plusP(CRG(1), {both: {at: [13.8, 3.4, 23.4], elbow: [0.7, -0.7, -0.6], palm: 'in', hand: 'open'}, hips: {shift: 0.4}}), 'io'], [3.5, CRG(1), 'soft'], [4.1, CRG(1)], [4.55, CRG(-1), 'soft'], [5.0, CRG(-1)], [5.4, CR2, 'soft'], [6.0, CR2], [6.35, {like: 'stand', torso: {bend: -5}, head: {nod: -4}, both: {at: [14.4, 5, 23], elbow: [0.7, -0.5, -1], palm: 'fwd', hand: 'open'}, feet: {at: [1.6, 0], turn: 12}, hips: {drop: 1.0}}, 'io'], [6.75, [FOLD, {hips: {drop: 1.0}, torso: {bend: 2}, head: {nod: 4}, feet: {at: [1.6, 0], turn: 12}}], 'io'], [7.1, CRF, 'soft'], [8.7, CRF], [9.2, plusP(CRL, {both: {at: [15.4, 1.4, 27.2], elbow: [0.6, -0.5, -0.8], palm: 'fwd', hand: 'open', knuckles: [0.5, 0, 0.8]}, torso: {bend: -4}}), 'io'], [10, CRL, 'soft']],
    add: t => { const n = bump(t, 1.1, 1.1) + bump(t, 7.7, 1.1), k = GUNS.map(g => bump(t, g, 0.42, 0.05)), w = S(t * PI / 2.5); return {nb: 0.26 * n, cb: 0.03 * n, sx: 0.25 * w, ru: 2.2 * (k[0] + k[2]), rf: -1.1 * (k[0] + k[2]), lu: 2.2 * (k[1] + k[2]), lf: -1.1 * (k[1] + k[2]), cs: 0.02 * w, rwb: -0.3 * (k[0] + k[2]), lwb: -0.3 * (k[1] + k[2]), glow: 0.35 * (k[0] + k[1] + k[2])}; }});

  // Biotic, who loves every one of them: something has come up. It waters it (the can in its right hand, from 1.6 to 4.6 s), is beside itself when it
  // flowers, then crouches down to tell the Axolotl all about it
  const BIN = {hips: {drop: 1.0, shift: 0.8, lean: 3, bend: 4}, torso: {bend: 10, turn: 14, lean: -2}, head: {nod: 20, turn: 18, tilt: 5}, right: {at: [10.6, 4.4, 18.6], elbow: [0.8, -0.9, -0.1], palm: 'in', knuckles: [0, 1, -0.1], hand: 'grip'}, left: {at: [11.0, 2.4, 17.0], hand: 'relaxed'}, feet: {at: [1.8, 0], turn: 10}, visor: 0.3};
  const BIW = {hips: {drop: 1.8, shift: 1.2, lean: 4, bend: 8, turn: 6}, torso: {bend: 15, turn: 14, lean: -2}, head: {nod: 18, turn: 14, tilt: 8}, right: {at: [6.6, 10.8, 22.4], elbow: [1, -0.1, 0.1], palm: 'in', knuckles: [0.3, 0.95, -0.12], reach: 10, hand: 'grip'}, left: 'hip', feet: {at: [1.8, 0], turn: 10}, visor: 0.45};
  const BIJ = {hips: {drop: 0.6, shift: 0, lean: 0, bend: 0, turn: 0}, torso: {bend: -4, turn: 0, lean: 0, puff: 0.4}, head: {nod: -2, tilt: 9, turn: 8}, both: {at: [9.6, 8.2, 26.2], elbow: [1, -0.2, -0.8], palm: 'in', knuckles: [-0.2, 0.2, 1], hand: 'cup'}, feet: {at: [1.8, 0], turn: 10}, visor: 0.95};
  const BIC = {hips: {drop: 5.0, shift: 0.6, lean: 3, bend: 4, turn: 20, fwd: -1.0}, torso: {bend: 12, turn: 16, lean: -4}, head: {nod: 2, turn: 20, tilt: 12}, left: {at: [12.0, 5.0, 17.2], elbow: [1, -0.4, 0.4], palm: 'up', knuckles: [0.5, 0.8, 0.2], hand: 'open'}, right: {on: 'knee', at: [10.0, 6.4, 15.0]}, feet: {at: [1.8, 0], turn: 10}, visor: 0.6};
  clip('spec-biotic', {name: 'Specialization: Biotic', tags: ['spec'], loop: true, len: 10.4, base: 'stand', follow: {head: 0.12, wrists: 0.08},
    keys: [[0, BIN], [0.7, plusP(BIN, {head: {nod: 26, tilt: -4}}), 'io'], [1.0, plusP(BIN, {hips: {drop: 0.2}, torso: {bend: -2}, head: {nod: 14}, left: {at: [13.0, 5.6, 23.4], palm: 'fwd', hand: 'open'}, visor: 0.8}), 'out'], [1.9, BIW, 'io'], [4.3, plusP(BIW, {head: {tilt: 3}})], [4.9, plusP(BIN, {hips: {drop: 1.6}, torso: {bend: 6, turn: 4}, head: {turn: 10}}), 'io'], [5.3, BIJ, 'back'], [6.5, BIJ], [6.85, plusP(BIJ, {hips: {drop: 1.6}, torso: {turn: 4, bend: 2}, head: {turn: 14, nod: 6}, both: {at: [10, 4, 21]}, feet: {at: [1.8, 0], turn: 10}}), 'io'], [7.4, BIC, 'io'], [8.0, plusP(BIC, {head: {tilt: -6}}), 'soft'], [8.7, BIC, 'soft'], [9.2, plusP(BIC, {head: {tilt: -4}})], [10.4, BIN, 'io']],
    jumps: [[5.42, 0.3, 1.8, {crouch: 0.5, land: 0.8, tuck: 0.2, pre: 0.1}], [5.86, 0.3, 1.8, {crouch: 0.3, land: 0.9, tuck: 0.2, pre: 0.1}]],
    add: t => { const w = STEPS2(t, 1.9, 4.4, 1), j = STEPS2(t, 5.25, 6.6, 1), c = STEPS2(t, 7.3, 9.3, 1); return {rwt: 0.1 * S(t * PI * 2.2) * w, ru: 0.35 * S(t * PI * 2.2) * w, cs: 0.05 * S(t * PI * 1.1) * w + 0.05 * S(t * PI * 3.4) * j, ns: 0.1 * S(t * PI * 3.4) * j, lf: 0.8 * S(t * PI * 2.5) * c, lfc: 0.35 * S(t * PI * 2.5) * c, nb: 0.07 * S(t * PI * 2.5) * c}; }});

  // Reactive, who was told not to: shakes the flask, holds it up to the light, and looks in; it goes off in its face; it has never been so happy
  const REH = {hips: {drop: 1.6, bend: 5, shift: -0.6, lean: -2, turn: 6}, torso: {bend: 13, lean: 3, turn: 6}, head: {nod: 4, tilt: -8, turn: -6}, right: {at: [9.4, 9.0, 24.4], elbow: [1, -0.3, -0.4], palm: 'in', knuckles: [-0.15, 1, 0], hand: 'grip'}, left: {at: [7.2, 7.0, 19.2], elbow: [1, 0, 0], palm: 'up', knuckles: [-0.4, 0.8, 0.3], hand: {fc: 0.05, th: 0.4}}, feet: {at: [1.6, 0], turn: 8}, visor: 0.45};
  const REP = {hips: {drop: 1.0, bend: -2, shift: -1.4, lean: -6, turn: -6}, torso: {bend: -5, lean: 6, turn: -8}, head: {nod: -6, tilt: -13, turn: -22}, right: {at: [13.4, 7.4, 28.2], elbow: [0.9, -0.3, -0.9], palm: 'in', knuckles: [0.1, 1, 0.1], hand: 'grip'}, left: {on: 'hip', hand: 'loose'}, feet: {at: [1.5, 0], turn: 8}, visor: 0.35};
  const REB = {hips: {drop: 1.2, bend: -8, shift: 1.6, lean: 5, turn: 6, fwd: -1.2}, torso: {bend: -14, lean: -4, turn: 6, puff: 0.7}, head: {nod: -16, tilt: 6, turn: 10}, right: {at: [15.0, 5.4, 25.8], elbow: [0.6, -0.5, -0.9], palm: 'in', knuckles: [0.3, 0.9, 0.2], hand: 'grip'}, left: {at: [15.0, 4.0, 28.0], elbow: [0.6, -0.4, -0.9], palm: 'fwd', hand: 'spread'}, feet: {at: [1.6, 0], turn: 8}, visor: 1};
  const REL = k => ({hips: {drop: 1.8, bend: k > 0 ? -7 : 5, shift: 0, lean: 0, turn: 0, fwd: k > 0 ? 0.6 : -0.6}, torso: {bend: k > 0 ? -16 : 10, puff: 0.6, turn: 0, lean: 0}, head: {nod: k > 0 ? -22 : 2, tilt: 6 * k, turn: 0}, right: {at: [13.6, 5.8, 23.4], elbow: [0.7, -0.6, -0.9], palm: 'in', knuckles: [0.2, 1, 0.1], hand: 'grip'}, left: {at: [13.0, 6.2, 24.6], elbow: [0.6, -0.5, -1], palm: 'up', knuckles: [0.3, 0.7, 0.6], hand: {fc: 0.1, th: 0.5}}, feet: {at: [1.6, 0], turn: 8}, visor: 0.9});
  clip('spec-reactive', {name: 'Specialization: Reactive', tags: ['spec'], loop: true, len: 9.6, base: 'stand', follow: {head: 0.09, wrists: 0.03}, hits: [3.7],
    keys: [[0, REH], [1.7, REH], [2.3, REP, 'io'], [2.8, plusP(REP, {head: {nod: -2, tilt: -17}}), 'soft'], [3.5, plusP(REP, {right: {at: [12.4, 8.2, 27.8]}, head: {turn: -27, nod: -4}, hips: {bend: 0}, torso: {bend: 0}}), 'soft'], [3.7, REB, 'out'], [4.2, REB], [4.7, REL(-1), 'io'], [5.1, REL(1), 'io'], [6.5, REL(1)], [7.0, REL(-1), 'io'], [7.4, plusP(REL(1), {torso: {bend: -11}}), 'io'], [8.2, plusP(REL(1), {torso: {bend: -11}})], [9.0, REH, 'io'], [9.6, REH]],
    add: t => { const s = STEPS2(t, -0.4, 1.8, 1) + STEPS2(t, 8.9, 10, 1), sh = S(t * PI * 9.2), l = STEPS2(t, 4.6, 8.4, 1), la = S(t * PI * 7.4), j = STEPS2(t, 3.72, 4.3, 1); return {ru: 1.5 * sh * s, rf: 0.5 * sh * s, cb: 0.02 * sh * s + 0.045 * la * l, nb: 0.05 * la * l, lcu: 0.08 * la * l, rcu: 0.08 * la * l, drop: 0.15 * sh * s + 0.25 * la * l, puff: 0.2 * la * l, sx: 0.2 * S(t * 41) * j, lfc: 0.12 * S(t * PI * 3) * l, glow: 0.12 * la * l}; }});

  // Charge, eight coffees in: every part of it on a clock of its own; it glances about; ZAP: stiff as a board, shaking; it shakes it off, runs on the
  // spot because why not, and gets a high five from the Lab Bot (its left hand, at 6.4 s)
  const CHJ = {hips: {drop: 1.4, bend: 3}, torso: {bend: 6}, head: {nod: 0}, both: {at: [11.2, 5.6, 20.6], elbow: [0.8, -0.9, -0.2], palm: 'in', hand: 'open'}, feet: {at: [0.8, 0], turn: 4}, visor: 0.55};
  const CHZ = {hips: {drop: -0.1, bend: -3}, torso: {bend: -9, puff: 0.9, turn: 0, lean: 0}, head: {nod: -12, turn: 0, tilt: 0}, both: {at: [16.4, 0.6, 19.4], elbow: [0.4, -0.7, -0.4], palm: 'down', knuckles: [0.9, 0, -0.2], hand: 'spread'}, feet: {at: [0.8, 0], turn: 4}, visor: 1};
  const CHR = {hips: {drop: 1.6, bend: 7}, torso: {bend: 10}, head: {nod: -8}, both: {at: [11.0, 4.0, 21.6], elbow: [0.7, -1, -0.3], turn: 10, hand: 'fist'}, feet: {at: [0.8, 0], turn: 4}, visor: 0.6};
  const CHH = {hips: {drop: 0.4, shift: 0.6, lean: 3, turn: 10}, torso: {bend: -5, lean: -4, turn: 14, puff: 0.4}, head: {nod: -4, turn: 24, tilt: 4}, left: {at: [15.0, 4.6, 30.2], elbow: [0.8, -0.4, -0.9], palm: [0.75, 0.65, 0.1], knuckles: [0, 0, 1], shrug: 10, hand: 'flat'}, right: {at: [11.2, 1.2, 18.6], elbow: [0.6, -1, 0], hand: 'fist'}, feet: {at: [0.8, 0], turn: 4}, visor: 0.9};
  clip('spec-charge', {name: 'Specialization: Charge', tags: ['spec'], loop: true, len: 8.6, base: 'stand', follow: {head: 0.05, wrists: 0.04}, hits: [2.35, 6.4],
    keys: [[0, CHJ], [0.45, plusP(CHJ, {head: {turn: 28}, torso: {turn: 6}}), 'io'], [0.85, plusP(CHJ, {head: {turn: 28}, torso: {turn: 6}})], [1.15, plusP(CHJ, {head: {turn: -30}, torso: {turn: -8}}), 'io'], [1.55, plusP(CHJ, {head: {turn: -30}, torso: {turn: -8}})], [1.85, CHJ, 'io'], [2.2, plusP(CHJ, {head: {nod: 14}, both: {at: [10.2, 7.6, 21]}}), 'io'], [2.35, CHZ, 'out'], [3.35, CHZ], [3.65, plusP(CHJ, {hips: {drop: 2.6}, torso: {bend: 16}, head: {nod: 20}, both: {at: [12.6, 3.4, 17.2], hand: 'relaxed'}}), 'io'], [4.05, plusP(CHJ, {hips: {drop: 2.6}, torso: {bend: 16}, head: {nod: 12}, both: {at: [12.6, 3.4, 17.2], hand: 'relaxed'}})], [4.4, CHR, 'io'], [5.7, CHR], [6.1, plusP(CHH, {left: {at: [14.0, -1.0, 27.4]}, torso: {turn: 26}, hips: {turn: 16, drop: 1.6}}), 'io'], [6.4, CHH, 'throw'], [6.7, CHH], [7.2, plusP(CHJ, {right: {at: [11.6, 4.8, 24.6], hand: 'fist'}, left: {at: [11.6, 4.8, 24.6], hand: 'fist'}, head: {nod: -8}, hips: {drop: 0.8}, visor: 0.9}), 'io'], [7.7, plusP(CHJ, {right: {at: [11.6, 4.8, 24.6], hand: 'fist'}, left: {at: [11.6, 4.8, 24.6], hand: 'fist'}, head: {nod: -8}, hips: {drop: 0.8}, visor: 0.9})], [8.6, CHJ, 'io']],
    add: t => { const j = STEPS2(t, -0.4, 2.25, 1) + STEPS2(t, 7.8, 9, 1), z = STEPS2(t, 2.34, 3.4, 1), r = STEPS2(t, 4.35, 5.8, 1), d = STEPS2(t, 3.5, 4.35, 1), p = t * PI / 0.17, y = STEPS2(t, 7.1, 7.8, 1), q = S(p), up = Math.max(0, q), dn = Math.max(0, -q), a = quake(t, 1, 23), b = quake(t, 1, 31);
      return {Fu: (0.5 * Math.max(0, S(t * PI * 11)) * j + 3.4 * up * r), Gu: 3.4 * dn * r, Fp: 0.5 * up * r + 0.24 * Math.max(0, S(t * PI * 11)) * j, Gp: 0.5 * dn * r, z: 1.0 * Math.abs(q) * r, sx: 0.18 * quake(t, z, 49) - 1.6 * q * r, drop: -0.3 * Math.abs(q) * r + 0.12 * S(t * PI * 11) * j + 0.6 * Math.abs(S(t * PI * 5)) * y, lf: 2.8 * q * r + 0.3 * a * j, rf: -2.8 * q * r + 0.3 * b * j, lu: 0.35 * b * j + 0.4 * quake(t, z, 60) + 0.8 * S(t * PI * 10) * y, ru: 0.35 * a * j + 0.4 * quake(t, z, 53) + 0.8 * S(t * PI * 10) * y,
        ct: 0.1 * q * r, lfc: 0.25 * a * j, rfc: 0.25 * b * j, ns: 0.03 * a * j + 0.03 * quake(t, z, 47), nt: 0.42 * S(t * PI * 6.4) * d + 0.04 * quake(t, z, 41), cs: 0.03 * quake(t, z, 57), glow: -0.5 * z * (0.5 + 0.5 * S(t * 71)) }; }});

  // Mineral, who is a statue, and a fine one: a pose held dead still, as if carved; then, slowly, as stone would, the next. Once, only the head
  // comes round, to see that you are looking
  const MIA = {...DBL, hips: {drop: 0.8, bend: -4, shift: 0, lean: 0, turn: 0}, torso: {bend: -9, puff: 1, turn: 0, lean: 0}, head: {nod: -8, turn: 34, tilt: 0}, leftFoot: {at: [2.6, 0.7], turn: 20}, rightFoot: {at: [2.2, -0.7], turn: 14}, visor: 0.15};
  const MIB = {hips: {drop: 2.0, bend: 2, shift: -1.4, lean: -6, turn: -20}, torso: {bend: 2, lean: 8, turn: -20, puff: 1}, head: {nod: -6, turn: -26, tilt: 3}, right: {at: [13.4, 1.6, 31.6], elbow: [1, 0.1, -0.3], turn: -72, bend: 38, muscle: 1.1, hand: 'tight'}, left: {on: 'hip'}, leftFoot: {at: [2.6, 0.7], turn: 20}, rightFoot: {at: [2.2, -0.7], turn: 14}, visor: 0.15};
  const MIC = {hips: {drop: 3.0, bend: 6, shift: 2.4, lean: 5, turn: 18}, torso: {bend: 6, lean: -10, turn: 14, puff: 0.8}, head: {nod: -10, turn: 20, tilt: -4}, left: {at: [16.2, 3.4, 32.8], elbow: [0.7, -0.5, -0.8], palm: 'up', knuckles: [0.8, 0.2, 0.5], muscle: 0.7, hand: 'flat'}, right: {at: [13.6, -2.8, 21.0], elbow: [0.6, -0.8, -0.3], palm: 'down', knuckles: [0.7, -0.4, -0.3], hand: 'flat'}, leftFoot: {at: [2.6, 0.7], turn: 20}, rightFoot: {at: [2.2, -0.7], turn: 14}, visor: 0.15};
  clip('spec-mineral', {name: 'Specialization: Mineral', tags: ['spec'], loop: true, len: 11.4, base: 'stand',
    keys: [[0, MIA], [2.0, MIA], [3.4, MIB, 'soft'], [4.6, MIB], [4.95, plusP(MIB, {head: {turn: 38, nod: 2, tilt: -3}, visor: 0.6}), 'io'], [5.7, plusP(MIB, {head: {turn: 38, nod: 2, tilt: -3}, visor: 0.6})], [6.0, MIB, 'io'], [6.6, MIB], [8.0, MIC, 'soft'], [10.0, MIC], [11.4, MIA, 'soft']],
    add: t => { const g = STEPS2(t, 2.0, 3.4, 1) + STEPS2(t, 6.6, 8.0, 1) + STEPS2(t, 10.0, 11.4, 1); return {cb: 0.006 * S(t * PI * 13) * g, ns: 0.006 * S(t * PI * 11) * g}; }});   // (stone on stone: a grind you can just see)

  G.LFMoves = {ACTS, act, actLen, dj, cheer, LOSS: {thump: THUMP}};
})(typeof window !== 'undefined' ? window : globalThis);
