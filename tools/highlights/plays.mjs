// The highlights (film.mjs films them), in the order the hologram shows them. Board units: 400 across, y from their end (0) to yours
// (about 800), up from the floor; a robot is about 75 tall. Each play:
//   id, name      media/highlights/<id>.mp4, and the name shown over it
//   seed, secs    the arena's random seed; how long the play is run
//   skins         what the two robots wear: yours, theirs (LF_CONFIG.skins)
//   setup(G, LF)  the board before it starts; script: [second, (G, LF) => a move] the moves, through the game's own hooks
//   marks         the moments the shots are cut to: each a test on the game's log (its first match)
//   shots         one after another: from and to (the marks => a second), speed (1: as it happened), replay (the REPLAY tag comes on),
//   still         the second of the video its still picture is (a phone that won't play a video by itself shows it)
//                 cam(G, LF, u, marks, v): the camera now: {at, to: [x, y, up], fov, roll}; u runs 0 to 1 over the shot, v is the play's own scratch
const shotOf = "(G.shots.find(s => s.own === 'p') || v.s || { x: 200, y: 60 })";   // (inside a cam: your star or bomb, or where it was last)
const cam = s => new Function('G', 'LF', 'u', 'm', 'v', s);
const hitB = e => e.type === 'hit' && e.target === 'b';

export const PLAYS = [
  {
    id: 'knockout', still: 2.3, name: 'KNOCKOUT', seed: 3, secs: 4.7, skins: ['classic', 'red'],
    setup: G => { G.b.hp = 12; },
    script: [[0.2, (G, LF) => LF.shoot('p', 200, 560, 0, -1)]],
    marks: { hit: hitB },
    shots: [
      { from: m => m.hit - 1.05, to: m => m.hit + 0.12, cam: cam(`const d = v.s = ${shotOf}; return { at: [222, d.y + 62, 34], to: [199, d.y - 60, 24], fov: 54, roll: -4 };`) },
      { from: m => m.hit - 0.2, to: m => m.hit + 0.75, speed: 0.32, replay: true, cam: cam('const r = LF.robot("b"); return { at: [272 - 26 * u, r.y + 74 - 12 * u, 20], to: [194, r.y + 4, 37], fov: 50, roll: 3 };') }
    ]
  },
  {
    id: 'croaker', still: 2.4, name: 'CROAKER', seed: 3, secs: 4.2, skins: ['green', 'gold'],
    setup: (G, LF) => { LF.bear('b', 200, 300); LF.send('b', 0, 1); },
    script: [[0.1, (G, LF) => LF.frog('p', 200, 540)], [2.2, (G, LF) => LF.lick('p', 0, -1)]],
    marks: { lick: e => e.type === 'lick', eat: e => e.type === 'eat' },
    shots: [
      { from: m => m.lick - 0.5, to: m => m.eat + 0.55, cam: cam('return { at: [228 - 8 * u, 598, 36], to: [198, 480, 12], fov: 52, roll: -3 };') },
      { from: m => m.lick - 0.02, to: m => m.eat + 0.65, speed: 0.28, replay: true, cam: cam('return { at: [262 - 12 * u, 498 + 8 * u, 20], to: [194, 514 + 16 * u, 14], fov: 60, roll: 2 };') }
    ]
  },
  {
    id: 'bomb', still: 3, name: 'BOUNCY BOMB', seed: 3, secs: 8.8, skins: ['blue', 'toxic'],
    script: [[0.1, (G, LF) => LF.cast('p', 'ball', 200, 560)], [2, (G, LF) => LF.launch('p', 0.83, -0.56)]],
    marks: { bank: e => e.type === 'rebound', boom: e => e.type === 'boom' },
    shots: [
      { from: m => m.boom - 1.35, to: m => m.boom + 0.1, cam: cam(`const d = v.s = ${shotOf}; return { at: [d.x * .8 + 18, d.y + 74, 34], to: [d.x * .75 + 50, d.y - 30, 22], fov: 54, roll: 3 };`) },
      { from: m => m.boom - 0.12, to: m => m.boom + 0.7, speed: 0.28, replay: true, cam: cam('const r = LF.robot("b"); return { at: [128 + 10 * u, r.y + 84 + 10 * u, 22], to: [206, r.y + 6, 36], fov: 54, roll: -3 };') }
    ]
  },
  {
    id: 'hand', still: 3.7, name: 'RUBBER HAND', seed: 3, secs: 6.2, skins: ['quantum', 'yellow'],
    script: [[0.1, (G, LF) => LF.shoot('b', 200, 130, 0, 1)], [1.2, (G, LF) => LF.hand('p', 200, 560)]],
    marks: { grab: e => e.type === 'grab', fling: e => e.type === 'fling', hit: hitB },
    shots: [
      { from: m => m.grab - 0.4, to: m => m.fling + 0.3, cam: cam('return { at: [276 - 14 * u, 604, 34], to: [198, 530, 24], fov: 54 };') },
      { from: m => m.fling - 0.3, to: m => m.fling + 0.2, speed: 0.28, replay: true, cam: cam('return { at: [222, 466, 16], to: [199, 556, 26], fov: 58, roll: 3 };') },
      { from: m => m.hit - 0.25, to: m => m.hit + 0.4, speed: 0.5, cam: cam('const r = LF.robot("b"); return { at: [262, r.y + 78, 22], to: [196, r.y + 6, 36], fov: 50, roll: 2 };') }
    ]
  },
  {
    id: 'well', still: 3.4, name: 'GRAVITY 8 BALL', seed: 3, secs: 11, skins: ['black', 'frost'],
    setup: (G, LF) => { LF.crawl('b', 150, 250, null); LF.bear('b', 260, 260); LF.castWall('b', 'wall', 200, 170); LF.step(2.5); },
    script: [[0.1, (G, LF) => LF.well('p', 200, 520)], [1, (G, LF) => LF.roll('p', 0, -1)]],
    marks: { roll: e => e.type === 'roll', drag: e => e.type === 'drag', gone: e => e.type === 'wellgone' },
    shots: [
      { from: m => m.roll + 0.2, to: m => m.roll + 1.9, cam: cam('const w = G.wells[0] || { x: 200, y: 300 }; return { at: [w.x + 66 - 30 * u, w.y + 92, 44], to: [w.x - 4, w.y - 22, 18], fov: 54, roll: -3 };') },
      { from: m => m.gone - 0.6, to: m => m.gone + 0.35, speed: 0.35, replay: true, cam: cam('const w = G.wells[0] || v.w || { x: 200, y: 260 }; v.w = { x: w.x, y: w.y }; return { at: [w.x - 64, w.y + 66, 32], to: [w.x + 6, w.y, 17], fov: 56, roll: 3 };') }
    ]
  },
  {
    id: 'mirror', still: 2.6, name: 'MIRROR', seed: 3, secs: 3.6, skins: ['chrome', 'splat'],
    setup: (G, LF) => { LF.battery('b', 262, 118); LF.laser('b', 200, 140); LF.aim('b', 0, 1); LF.step(3.2); },
    script: [[0.3, (G, LF) => LF.mirror('p', 200, 520)]],
    marks: { fire: e => e.type === 'fire', hit: hitB },
    shots: [
      { from: m => m.fire - 0.6, to: m => m.fire + 0.8, cam: cam('return { at: [296 - 14 * u, 372 + 10 * u, 46], to: [196, 506, 24], fov: 54, roll: 3 };') },
      { from: m => m.fire - 0.05, to: m => m.fire + 0.8, speed: 0.36, replay: true, cam: cam('return { at: [126 + 12 * u, 142, 24], to: [206, 44, 38], fov: 56, roll: -3 };') }
    ]
  }
];
