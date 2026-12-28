// Alpha 2.0: the 32 basic constructs (js/core/classes.js): eight classes, each a wall, a projectile, a trap and a specimen (and, only in the game of eight, a reflector), and each of those in four looks:
// as it comes, and evolved once, twice and three times. Their names in the arena are '<class>_<form>-<0 to 3>' (MADE in arena3d.mjs), and each is built the first time it is wanted.
//
//   a wall        100 long, 30 tall, its foot at 0, in seven pieces.              t: x, y, z, sc, yaw 0, pose: {t, k: its health 0-1, flash, bites: [[x, y, r]] on the board, len, wx, wy}
//                 (fluid's is ONE of four sections: 30 long)
//   a projectile  its middle at 0, 1 across the radius.                          t: x, y, z, s, yaw, pose: {t: its clock, spin, go, flash: 0-1 just hit}
//                 (fluid's is a wave in board units: 100 across, its foot at 0)
//   a trap        about 25 out from its middle lying open, 12 round shut. Feet at 0. t: x, y, z, yaw, s,  pose: {t, shut: 0 open - 1 shut, chew: 0-1 as it bites, flash}
//   a specimen    about 13 round its middle, its feet at 0, looking up the board. t: x, y, z, yaw, roll, sc, pose: {t, walk: how far it has walked, go: 0-1, flash, bite: 0-1}
//   a reflector   100 wide, MIRH tall, its glass facing both ways along z.        t: x, y, sc, yaw, pitch, roll, pose: {t, flash}
//
// And what one of them has of its own in pose:
//   kinetic_wall charge 0-1 · thermal_wall charge 0-1 · charge_wall link 0-1 · charge_trap charge 0-1 (its five lamps) · kinetic_trap fling 0-1 · biotic_trap grow 0-1 · biotic_shot grow 0-1 · cryogenic_shot six
//   fluid_shot mask [5], off [5] · kinetic_beast fast 0-1 · thermal_beast hop 0-1 · cryogenic_beast slide 0-1 · charge_beast zap 0-1 · mineral_beast shell 0-1 · biotic_wall grow 0-1
//
// The game's own models among them are in basics-own.mjs; the three effects in basics-fx.mjs. What the rest are made with: basics-kit.mjs.
import { Kit, dress, live } from './basics-kit.mjs';
import { WALLS, bitten } from './basics-walls.mjs';
import { SHOTS } from './basics-shots.mjs';
import { TRAPS } from './basics-traps.mjs';
import { BEASTS, KANGAROO, PENGUINS } from './basics-beasts.mjs';
import { MIRRORS, MIRH } from './basics-mirrors.mjs';
import { SLINKY } from './slinky.mjs';
import { JOYBOT } from './joybot.mjs';
import { ownBasics } from './basics-own.mjs';
import { EFFECTS } from './basics-fx.mjs';
export { MIRH };

const CLASSES = ['kinetic', 'fluid', 'thermal', 'cryogenic', 'biotic', 'reactive', 'charge', 'mineral'], FORM = { wall: WALLS, shot: SHOTS, trap: TRAPS, beast: BEASTS, mirror: MIRRORS };
const SIZE = { shot: 1, wall: 11, mirror: 11, beast: 9, trap: 11, wave: 14 }, TPL = new Map();
function basic(cls, form, s) {         // one made of parts: design = {make(K, s): puts it together, move(P: its parts by name, c: its clock, p: pose, D)}
  const design = FORM[form][cls], k = `${cls}_${form}-${s}`;
  return {
    lazy: true,                       // (built, and its shaders got ready, only once a fight wants it)
    make() {
      if (!TPL.has(k)) { const K = new Kit(); design.make(K, s); const root = K.done(); root.traverse(o => { if (o.name) { o.userData.y = o.position.y; o.userData.z = o.position.z; } }); TPL.set(k, root); }
      const root = TPL.get(k).clone(true); root.userData = dress(root, k.startsWith('fluid_shot') ? SIZE.wave : SIZE[form]); return root;
    },
    pose(I, t) { const D = I.root.userData, p = t.pose || t, c = (p.t || 0) + (p.seed || 0); live(I, t, D, c, p); design.move(D.P, c, p, D); }
  };
}
// all of them, by their names in the arena. H: what the game's own models need from the arena (basics-own.mjs)
export function makeBasics(H) {
  const own = ownBasics(Object.assign({ bitten }, H)), other = { kinetic_beast: SLINKY, thermal_beast: KANGAROO, cryogenic_beast: PENGUINS, charge_beast: JOYBOT }, all = {};
  for (const cls of CLASSES) for (const form in FORM) for (let s = 0; s < 4; s++) { const id = `${cls}_${form}`, f = own[id] || other[id]; all[`${id}-${s}`] = f ? f(s) : basic(cls, form, s); }
  return Object.assign(all, EFFECTS);
}
