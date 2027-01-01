// The highlights (film.mjs films them), in the order the hologram shows them: each a little action-film scene (the owner, 2026-12-21:
// "more animated, more action, think action movie"): a hero shot, a camera that chases what flies, a speed ramp into slow motion at the
// hit with a shake and a flash, the hit again from another side (the REPLAY), and a last beat. Board units: 400 across, y from their
// end (0, their robot at 22) to yours (about 800, your robot at 796), up from the floor; a robot is about 75 tall. Each play:
//   id, name      media/highlights/<id>.mp4, and the name shown over it
//   cards         the constructs in it: it isn't played while one of them is switched off in the balance
//   seed, secs    the arena's random seed; how long the play is run
//   skins         what the two robots wear: yours, theirs (LF_CONFIG.skins)
//   setup(G, LF)  the board before it starts; script: [second, (G, LF) => a move] the moves, through the game's own hooks (these two run
//                 in the game, so they use nothing from outside themselves)
//   track(G, LF)  more for the first pass to follow, as {name: [x, y, up]} (it already follows me, foe: your and their thrown things;
//                 P, B: the robots' heads; and the first hand, frog, bear, well, crawler, laser, mirror and egg on the board)
//   marks         the moments the shots are cut to: each a test on the game's log (its first match)
//   shake, flash  the moments (marks => a second) every shot shakes ({at, amp, decay}) or flashes white at, unless a shot says otherwise
//   shots         one after another: from and to (marks => a second of the game), speed (game seconds a screen second: a number, or
//                 (t, marks) => a number, as ramp() makes), replay (the REPLAY tag comes on), cut (how it cuts in: 'tear', the
//                 hologram's glitch, 'flash', a blink, or 'hard'), and cam(s): the camera now, {at, to: [x, y, up], fov, roll}, from
//                 s = {u: 0 to 1 over the shot on screen, q: 0 to 1 over its game time, t: the game's second, m: marks,
//                 k(name, t, smooth): where a tracked thing was}. These run here, in Node, knowing the whole play.
//   still         the second of the video its still picture is (a phone that won't play a video by itself shows it); without one,
//                 just after the first hit
import { ease, mix, add, cam, path, around, ramp, clamp } from './camera.mjs';

const B = [200, 22], P = [200, 796];                                  // where the robots stand
const tw = (a, b, u, e = ease.inOut) => mix(a, b, e(u));               // from a to b over u
const ramps = (...rs) => (t, m) => Math.min(...rs.map(r => r(t, m)));  // several slow moments in one shot
const hitB = e => e.type === 'hit' && e.target === 'b';
// a camera chasing something that moves: behind it (back units, up high), looking past it (ahead units), the way it is going
function chase(k, name, t, { back = 80, up = 26, ahead = 90, side = 0, look = 8, w = 0.12 } = {}) {
  const p = k(name, t, 0.04), a = k(name, t - 0.08, w), b = k(name, t + 0.08, w);
  let dx = b[0] - a[0], dy = b[1] - a[1]; const l = Math.hypot(dx, dy); if (l < 1e-3) { dx = 0; dy = -1; } else { dx /= l; dy /= l; }
  return { at: [p[0] - dx * back - dy * side, p[1] - dy * back + dx * side, up], to: [p[0] + dx * ahead, p[1] + dy * ahead, look] };
}

export const PLAYS = [
  {
    id: 'knockout', cards: ['spear'], name: 'KNOCKOUT', seed: 3, secs: 4.9, skins: ['classic', 'red'],
    setup: G => { G.b.hp = 12; },
    script: [[0.2, (G, LF) => LF.shoot('p', 200, 560, 0, -1)]],
    marks: { throw: e => e.type === 'spear', hit: hitB },
    shake: [{ at: m => m.hit, amp: 1.3 }], flash: [m => m.hit],
    shots: [
      // your robot throws: low, in front of it, pushing in
      { from: m => m.throw - 0.15, to: m => m.throw + 0.5, cut: 'tear', cam: ({ u }) => cam(around(P, tw(120, 92, u, ease.out), tw(212, 196, u), tw(10, 18, u)), [200, 796, tw(40, 46, u)], tw(46, 36, u, ease.out), tw(-8, -3, u)) },
      // the star on its way: the camera right behind it, low and fast
      { from: m => m.throw + 0.45, to: m => m.hit - 0.5, speed: 1.6, cut: 'flash', cam: ({ t, k, u }) => { const c = chase(k, 'me', t, { back: tw(70, 54, u), up: tw(34, 20, u), ahead: 120, side: 14 * Math.sin(u * 3), look: 10 }); return cam(c.at, c.to, 60, 6 * Math.sin(u * 2.4)); } },
      // their side: it comes straight at them, the world slows, the hit
      { from: m => m.hit - 0.5, to: m => m.hit + 0.22, cut: 'flash', speed: ramp(m => m.hit, { slow: 0.125, pre: 0.16, hold: 0.08, rise: 0.14, after: 0.5 }),
        cam: ({ t, k, m, q }) => { const s = k('me', Math.min(t, m.hit - 0.01)), w = clamp((t - (m.hit - 0.3)) / 0.3); return cam(around(B, tw(112, 86, q), tw(38, -18, q), tw(24, 30, q)), mix([s[0], s[1], 16], [200, 22, 40], ease.inOut(w)), tw(48, 40, q), tw(4, -6, q)); } },
      // and down they go: the camera rises away
      { from: m => m.hit + 0.24, to: m => m.hit + 1.05, cut: 'flash', shake: false, flash: [], cam: ({ u }) => cam(around(B, tw(70, 150, u), tw(18, 30, u), tw(22, 96, u)), [200, 22, tw(34, 18, u)], tw(44, 50, u), 0) },
      // the replay: round the side of them, in slow motion
      { from: m => m.hit - 0.1, to: m => m.hit + 0.2, speed: 0.25, replay: true, cut: 'tear', flash: [], shake: [{ at: m => m.hit, amp: 0.8 }],
        cam: ({ u }) => cam(around(B, tw(78, 66, u), tw(104, 62, u), tw(18, 30, u)), [200, 24, tw(36, 42, u)], tw(40, 33, u), tw(-10, 2, u)) }
    ]
  },
  {
    id: 'croaker', cards: ['frog', 'bear'], name: 'CROAKER', seed: 3, secs: 4, skins: ['green', 'gold'],
    setup: (G, LF) => { LF.bear('b', 200, 300); LF.send('b', 0, 1); },
    script: [[0.1, (G, LF) => LF.frog('p', 200, 540)], [2.2, (G, LF) => LF.lick('p', 0, -1)]],
    marks: { lick: e => e.type === 'lick', eat: e => e.type === 'eat' },
    shake: [{ at: m => m.eat, amp: 1 }], flash: [m => m.eat],
    shots: [
      // their Water Bear marches in: the camera low beside it, moving with it
      { from: m => m.lick - 1.25, to: m => m.lick - 0.5, cut: 'tear', cam: ({ t, k, u }) => { const b = k('bear', t, 0.1); return cam([b[0] + tw(78, 60, u), b[1] + tw(10, 46, u), 12], [b[0], b[1] + 8, 14], 46, -5); } },
      // over the frog's shoulder: it sees it coming
      { from: m => m.lick - 0.5, to: m => m.lick - 0.08, cut: 'flash', cam: ({ t, k, u }) => { const b = k('bear', t, 0.1); return cam([tw(250, 238, u), tw(650, 626, u), tw(44, 34, u)], [b[0], b[1], 10], tw(46, 36, u, ease.out), 3); } },
      // the tongue: side on, in slow motion as it lands
      { from: m => m.lick - 0.08, to: m => m.eat + 0.3, cut: 'flash', speed: ramp(m => m.eat, { slow: 0.125, pre: 0.05, hold: 0.06, rise: 0.15, after: 0.6 }),
        cam: ({ q }) => cam([tw(330, 312, q), tw(500, 476, q), tw(26, 20, q)], [200, tw(494, 520, q), 12], tw(50, 42, q), tw(-6, 4, q)) },
      // and the frog, pleased with itself: round it, close
      { from: m => m.eat + 0.25, to: m => m.eat + 1.05, cut: 'flash', shake: false, flash: [], cam: ({ u }) => cam(around([200, 540], tw(84, 62, u), tw(212, 160, u), tw(16, 26, u)), [200, 540, 14], tw(40, 34, u), 0) },
      // the replay, from where the bear was: the tongue comes straight at us
      { from: m => m.lick - 0.03, to: m => m.eat + 0.22, speed: 0.25, replay: true, cut: 'tear', flash: [], shake: [{ at: m => m.eat, amp: 0.7 }],
        cam: ({ u }) => cam([tw(226, 214, u), tw(392, 420, u), tw(16, 20, u)], [200, 540, 14], tw(42, 34, u), tw(8, -4, u)) }
    ]
  },
  {
    id: 'bomb', cards: ['ball'], name: 'BOUNCY BOMB', seed: 3, secs: 8, skins: ['blue', 'toxic'],
    script: [[0.1, (G, LF) => LF.cast('p', 'ball', 200, 560)], [2, (G, LF) => LF.launch('p', 0.83, -0.56)]],
    marks: { go: e => e.type === 'ball', bank: e => e.type === 'rebound', boom: e => e.type === 'boom' },
    shake: [{ at: m => m.boom, amp: 1.7, decay: 0.35 }], flash: [m => m.boom],
    shots: [
      // the launch: low behind it, and away it goes
      { from: m => m.go - 0.2, to: m => m.go + 0.32, cut: 'tear', speed: ramp(m => m.go, { slow: 0.375, pre: 0.1, hold: 0.04, rise: 0.15 }),
        cam: ({ t, k, u }) => { const b = k('me', t, 0.03); return cam([tw(170, 150, u), tw(628, 610, u), tw(16, 22, u)], [b[0] + 24, b[1] - 30, 8], tw(50, 56, u), tw(-6, 4, u)); } },
      // off the wall: from outside the board, it bounces right at us
      { from: m => m.bank - 0.3, to: m => m.bank + 0.25, cut: 'flash', speed: ramp(m => m.bank, { slow: 0.25, pre: 0.12, hold: 0.06, rise: 0.12 }),
        cam: ({ q }) => cam([tw(470, 456, q), tw(470, 420, q), tw(30, 22, q)], [388, 434, 8], tw(44, 38, q), 6) },
      // the long way across, fast: the camera right behind it, swinging round the second wall
      { from: m => m.bank + 0.25, to: m => m.boom - 0.42, speed: 2.6, cut: 'flash', cam: ({ t, k, u }) => { const c = chase(k, 'me', t, { back: 46, up: tw(20, 15, u), ahead: 100, look: 6, w: 0.25 }); return cam(c.at, c.to, 60, 8 * Math.sin(u * 4)); } },
      // their side: slow, slower, BOOM
      { from: m => m.boom - 0.42, to: m => m.boom + 0.3, cut: 'flash', speed: ramp(m => m.boom, { slow: 0.125, pre: 0.15, hold: 0.1, rise: 0.15, after: 0.6 }),
        cam: ({ t, k, m, q }) => { const s = k('me', Math.min(t, m.boom - 0.01)), w = clamp((t - (m.boom - 0.28)) / 0.28); return cam(around(B, tw(118, 92, q), tw(-36, -64, q), tw(20, 28, q)), mix([s[0], s[1], 10], [200, 22, 30], ease.inOut(w)), tw(50, 44, q), tw(-4, 6, q)); } },
      // the replay: swooping down on it from above
      { from: m => m.boom - 0.08, to: m => m.boom + 0.22, speed: 0.25, replay: true, cut: 'tear', flash: [], shake: [{ at: m => m.boom, amp: 1 }],
        cam: ({ u }) => cam(around(B, tw(150, 84, u), tw(30, 70, u), tw(130, 46, u)), [200, 26, tw(10, 26, u)], tw(46, 40, u), tw(-8, 0, u)) }
    ]
  },
  {
    id: 'hand', cards: ['hand', 'spear'], name: 'RUBBER HAND', seed: 3, secs: 5.9, skins: ['quantum', 'yellow'],
    script: [[0.1, (G, LF) => LF.shoot('b', 200, 130, 0, 1)], [1.2, (G, LF) => LF.hand('p', 200, 560)]],
    marks: { grab: e => e.type === 'grab', fling: e => e.type === 'fling', hit: hitB },
    shake: [{ at: m => m.hit, amp: 1.3 }], flash: [m => m.hit],
    shots: [
      // their star comes for you: low behind your hand, the star rushing in
      { from: m => m.grab - 0.6, to: m => m.grab - 0.14, cut: 'tear', cam: ({ t, k, u }) => { const s = k('foe', t, 0.04); return cam([tw(226, 214, u), tw(650, 626, u), tw(18, 24, u)], mix([s[0], s[1], 14], [200, 556, 22], ease.in(u)), tw(46, 40, u), -4); } },
      // the catch and the wind-up: side on, slow at the grab, slow again at the throw
      { from: m => m.grab - 0.14, to: m => m.fling + 0.1, cut: 'flash', shake: [{ at: m => m.grab, amp: 0.6 }, { at: m => m.fling, amp: 0.8 }], speed: ramps(ramp(m => m.grab, { slow: 0.25, pre: 0.08, hold: 0.05, rise: 0.12, after: 1.7 }), ramp(m => m.fling, { slow: 0.125, pre: 0.12, hold: 0.06, rise: 0.1, fast: 1.7 })),
        cam: ({ q }) => cam([tw(330, 300, q), tw(600, 548, q), tw(34, 26, q)], [200, tw(548, 556, q), 24], tw(52, 44, q), tw(5, -3, q)) },
      // back the way it came, faster: right behind it
      { from: m => m.fling + 0.1, to: m => m.hit - 0.4, speed: 2.2, cut: 'flash', cam: ({ t, k, u }) => { const c = chase(k, 'me', t, { back: 64, up: tw(26, 20, u), ahead: 120, side: -10, look: 10 }); return cam(c.at, c.to, 60, -6 * Math.sin(u * 3)); } },
      // home: slow motion into their robot, and the camera rises off it
      { from: m => m.hit - 0.4, to: m => m.hit + 0.4, cut: 'flash', speed: ramp(m => m.hit, { slow: 0.125, pre: 0.16, hold: 0.08, rise: 0.15, after: 0.8 }),
        cam: ({ t, k, m, q }) => { const s = k('me', Math.min(t, m.hit - 0.01)), w = clamp((t - (m.hit - 0.26)) / 0.26); return cam(around(B, tw(104, 120, q), tw(36, 8, q), tw(22, 60, q)), mix([s[0], s[1], 14], [200, 22, 34], ease.inOut(w)), tw(46, 46, q), tw(-5, 0, q)); } },
      // the replay of the throw: in front of the hand, the star flies past us
      { from: m => m.fling - 0.2, to: m => m.fling + 0.12, speed: 0.25, replay: true, cut: 'tear', flash: [], shake: [{ at: m => m.fling, amp: 0.8 }],
        cam: ({ u }) => cam([tw(150, 162, u), tw(478, 494, u), tw(14, 18, u)], [200, 552, tw(26, 22, u)], tw(44, 38, u), tw(-8, 2, u)) }
    ]
  },
  {
    id: 'well', cards: ['well', 'crawler', 'bear', 'wall'], name: 'GRAVITY 8 BALL', seed: 3, secs: 7.8, skins: ['black', 'frost'],
    setup: (G, LF) => { LF.crawl('b', 150, 250, null); LF.bear('b', 260, 260); LF.castWall('b', 'wall', 200, 170); LF.step(2.5); },
    script: [[0.1, (G, LF) => LF.well('p', 200, 520)], [1, (G, LF) => LF.roll('p', 0, -1)]],
    marks: { roll: e => e.type === 'roll', rest: e => e.type === 'rest', gone: e => e.type === 'wellgone' },
    shake: [{ at: m => m.gone, amp: 1.5, decay: 0.4 }], flash: [m => m.gone],
    shots: [
      // it rolls: the camera low behind it, racing after it
      { from: m => m.roll - 0.1, to: m => m.roll + 0.75, cut: 'tear', cam: ({ t, k, u }) => { const c = chase(k, 'well', t, { back: tw(52, 70, u), up: tw(14, 26, u), ahead: 140, look: 6 }); return cam(c.at, c.to, tw(54, 62, u), 5 * Math.sin(u * 3)); } },
      // the pull: round the 8 Ball as it drags their things in
      { from: m => m.roll + 0.5, to: m => m.rest + 0.5, speed: 0.6, cut: 'flash', shake: [{ at: m => m.rest, amp: 0.5 }],
        cam: ({ u }) => cam(around([200, 226], tw(150, 112, u), tw(48, -20, u), tw(64, 44, u)), [205, 234, 8], tw(48, 42, u), tw(-6, 4, u)) },
      // seven seconds on: low and close, it caves in
      { from: m => m.gone - 0.4, to: m => m.gone + 0.3, cut: 'tear', speed: ramp(m => m.gone, { slow: 0.125, pre: 0.15, hold: 0.07, rise: 0.2, after: 0.6 }),
        cam: ({ q }) => cam(around([200, 215], tw(130, 88, q, ease.out), tw(-48, -76, q), tw(24, 32, q)), [204, 210, tw(12, 16, q)], tw(46, 40, q), tw(5, -3, q)) },
      // the replay: straight down on it, turning
      { from: m => m.gone - 0.12, to: m => m.gone + 0.26, speed: 0.25, replay: true, cut: 'tear', flash: [], shake: [{ at: m => m.gone, amp: 0.9 }],
        cam: ({ u }) => cam(around([200, 215], tw(70, 40, u), tw(0, 140, u), tw(150, 110, u)), [200, 216, 0], tw(52, 46, u), tw(0, 30, u)) }
    ]
  },
  {
    id: 'mirror', cards: ['mirror', 'laser', 'battery'], name: 'MIRROR', seed: 3, secs: 4.4, skins: ['chrome', 'splat'],
    // their cannon off to one side, firing down its lane; your mirror, angled, banks the beam across into their robot
    setup: (G, LF) => { LF.battery('b', 362, 118); LF.laser('b', 300, 140); LF.aim('b', 0, 1); LF.step(3.2); },
    script: [[0.3, (G, LF) => { LF.mirror('p', 300, 520); const m = G.mirrors.find(q => q.own === 'p'); if (m) LF.turnMirror(m, -5.3 * Math.PI / 180); }]],
    marks: { place: e => e.type === 'mirror', fire: e => e.type === 'fire', bounce: e => e.type === 'reflect', hit: e => (e.type === 'hit' || e.type === 'zap') && e.target === 'b' },
    shake: [{ at: m => m.bounce, amp: 0.6 }, { at: m => m.hit, amp: 1.2 }], flash: [m => m.hit],
    shots: [
      // your mirror lands: low, pushing in on it
      { from: m => m.place + 0.1, to: m => m.place + 0.75, cut: 'tear', cam: ({ u }) => cam(around([300, 520], tw(300, 240, u, ease.out), tw(150, 196, u), tw(40, 30, u)), [300, 520, 30], tw(42, 38, u), tw(-6, 2, u)) },
      // their cannon wakes: in front of its muzzle, the world slows as it fires
      { from: m => m.fire - 0.5, to: m => m.fire + 0.06, cut: 'flash', speed: ramp(m => m.fire, { slow: 0.25, pre: 0.2, hold: 0.06, rise: 0.1 }),
        cam: ({ q }) => cam([tw(330, 316, q), tw(250, 220, q), tw(16, 20, q)], [300, 142, 16], tw(44, 36, q, ease.out), 5) },
      // the beam strikes the mirror and turns: in front of its face, both beams meeting on the glass, in slow motion
      { from: m => m.bounce - 0.03, to: m => m.bounce + 0.18, cut: 'flash', speed: ramp(m => m.bounce, { slow: 0.125, pre: 0.02, hold: 0.06, rise: 0.1 }),
        cam: ({ q }) => cam(around([300, 520], tw(230, 186, q), tw(148, 164, q), tw(84, 62, q)), [tw(296, 290, q), tw(500, 490, q), 22], tw(48, 44, q), tw(-4, 4, q)) },
      // into their robot
      { from: m => m.bounce + 0.18, to: m => m.hit + 0.35, cut: 'flash', speed: ramp(m => m.hit, { slow: 0.125, pre: 0.1, hold: 0.06, rise: 0.15, after: 0.7 }),
        cam: ({ q }) => cam(around(B, tw(110, 88, q), tw(-40, -70, q), tw(20, 30, q)), [tw(214, 200, q), tw(70, 24, q), 34], tw(48, 42, q), tw(6, -4, q)) },
      // the replay: along the whole bank, from the mirror to them
      { from: m => m.bounce - 0.04, to: m => m.hit + 0.15, speed: 0.375, replay: true, cut: 'tear', flash: [], shake: [{ at: m => m.hit, amp: 0.8 }],
        cam: ({ u }) => cam(path([[420, 720, 120], [350, 440, 90], [270, 190, 60], [250, 110, 44]], ease.inOut(u)), path([[300, 520, 10], [260, 330, 14], [220, 120, 24], [200, 22, 34]], ease.inOut(u)), tw(50, 42, u), tw(-6, 4, u)) }
    ]
  }
];
