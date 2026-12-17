// Chain Reaction: the Rubber Hand plays catch with the Bouncy Bomb, by itself, off the inside of the case's right wall. Everything is
// worked out from the time in the loop alone (no state carried from frame to frame), so it loops without a seam, can stop and start
// anywhere, and can be looked at one moment at a time (tests/exhibits.test.mjs does).
//
//   0.00 it holds the bomb    0.22 draws back    0.95 whips    1.10 lets go    1.46 the wall    2.20 catches it, gives, springs
//   back, settles by 3.1, drums its fingers on it once (3.35), and round again at 4.00
//
// The hand's own moves are keys (KEYS) joined by smooth curves, with springs laid over them (ring) that have died away before the loop
// comes round. The bomb is in the hand while held; in the air it is one throw: the same gravity out and back, the wall only turning it
// round (and flattening it for a moment, as long as it takes to stop and spring off).
import { Group, Vector3, Quaternion, Euler } from 'three';
import { makeHand, makeArm } from './hand.mjs';
import { makeBomb } from './bomb.mjs';
import { GLASS } from './case.mjs';

export const LOOP = 4.0, T = { let: 1.10, wall: 1.46, off: 1.54, catch: 2.20 };
const HS = 1.7, BR = 10.6, GRAV = 135, PED = { x: -17, z: -25, r: 17.5, h: 6.2 }, REST = 15;   // the hand's size, the bomb's radius, gravity (case units a second, a second), where the hand stands, its arm's length at rest
const SEAT = [0.6, 15.2, 0];            // the middle of the bomb in the hand (hand units; z worked out from its size)
const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t;

// time, wrist x and y (from the pedestal's top, its middle), lean (degrees, + to the left), yaw (+ the palm turned to the right), grip (0 open, 1 round the bomb), splay
const KEYS = [
  [0.00, -0.6, 15.0, 5, 34, 1, 0],
  [0.22, -0.7, 15.1, 5, 34, 1, 0],
  [0.80, -3.0, 8.8, 18, 25, 1.03, 0],
  [0.95, -3.2, 8.0, 19, 25, 1.04, 0],
  [1.10, -0.2, 15.2, 4, 47, 0.5, 0.2],
  [1.24, 2.6, 18.0, -15, 60, -0.22, 0.8],
  [1.38, 3.9, 18.0, -26, 62, -0.3, 1],
  [1.72, -0.6, 14.0, 1, 48, 0.12, 0.6],
  [2.00, 4.0, 18.4, -13, 50, -0.14, 1],
  [2.20, 1.8, 16.4, -7, 45, 0.16, 0.8],
  [2.38, -3.2, 11.2, 16, 34, 1.0, 0],
  [2.64, -1.2, 14.8, 6, 34, 1, 0],
  [3.10, -0.6, 15.0, 5, 34, 1, 0],
];
function curve(c) {                    // channel c as a smooth closed curve through its keys (each key's slope from its neighbours, flat at a turning point)
  const n = KEYS.length, t = i => KEYS[((i % n) + n) % n][0] + LOOP * Math.floor(i / n), v = i => KEYS[((i % n) + n) % n][c];
  const slope = KEYS.map((_, i) => { const a = (v(i) - v(i - 1)) / (t(i) - t(i - 1)), b = (v(i + 1) - v(i)) / (t(i + 1) - t(i)); return a * b <= 0 ? 0 : 2 * a * b / (a + b) * 1.12; });
  return x => { x = ((x % LOOP) + LOOP) % LOOP; let i = n - 1; while (i > 0 && KEYS[i][0] > x) i--; const a = t(i), b = t(i + 1), h = b - a, u = (x - a) / h, m0 = slope[i] * h, m1 = slope[(i + 1) % n] * h, u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * v(i) + (u3 - 2 * u2 + u) * m0 + (3 * u2 - 2 * u3) * v(i + 1) + (u3 - u2) * m1; };
}
const CH = [1, 2, 3, 4, 5, 6].map(curve);
const ring = (t, at, f, die, end) => { const a = t - at; return a < 0 || a > end ? 0 : Math.sin(a * f * Math.PI * 2) * Math.exp(-a * die) * (1 - ss(end * 0.6, end, a)); };   // a spring let go at `at`: f swings a second, dying away, gone by `end`

export function makeCatch(K) {          // K: {floor, rubber, models: {hand, bomb}, struck(side, y, z, age, hard)} (see index.mjs)
  const hand = makeHand(K.hand, K.rubber), arm = makeArm(hand, K.rubber), bomb = makeBomb(K.bomb), g = new Group(), hold = new Group();
  hand.mesh.scale.setScalar(HS); hold.add(hand.mesh); g.add(hold, arm.mesh, bomb.group);
  const r = BR / HS, palm = 3.1; SEAT[2] = palm + r * 0.93;
  const flat = [0.12, 0.1, 0.1, 0.12, 0.1], shut = hand.grip(SEAT, r, [0, 0, 0, 0, 0]), top = K.floor + PED.h, foot = new Vector3(PED.x, top + 0.6, PED.z);
  const q = new Quaternion(), e = new Euler(), v = new Vector3(), at = new Vector3();

  function wrist(t) {                   // where the hand is and how it is turned
    const x = CH[0](t) + 1.7 * ring(t, T.let + 0.16, 3.1, 4.6, 0.8) * 0.5 + 1.5 * ring(t, T.catch + 0.22, 3.0, 3.6, 1.3), y = CH[1](t) + 1.6 * ring(t, T.catch + 0.2, 3.4, 3.8, 1.3) + 0.35 * Math.sin(t / LOOP * Math.PI * 4);
    const lean = CH[2](t) + 5 * ring(t, T.catch + 0.24, 2.9, 3.2, 1.4) + 0.8 * Math.sin(t / LOOP * Math.PI * 4 + 1), yaw = CH[3](t);
    return { x: PED.x + x, y: top + y, z: PED.z, lean: lean * Math.PI / 180, yaw: yaw * Math.PI / 180 };
  }
  const turn = (w, o) => o.setFromEuler(e.set(0.06, w.yaw, 0, 'YXZ')).premultiply(_l.setFromAxisAngle(_z, w.lean)), _l = new Quaternion(), _z = new Vector3(0, 0, 1);
  const seat = (t, o) => { const w = wrist(t); turn(w, _q); return o.set(SEAT[0], SEAT[1], SEAT[2]).multiplyScalar(HS).applyQuaternion(_q).add(_v.set(w.x, w.y, w.z)); }, _q = new Quaternion(), _v = new Vector3();   // where the bomb's middle sits in the hand then

  // the throw: out from the hand, back to it
  const A = seat(T.let, new Vector3()), B = seat(T.catch, new Vector3()), wallX = GLASS - BR, air = T.catch - T.let, vy = (B.y - A.y) / air + GRAV * air / 2;
  const vOut = (wallX - A.x) / (T.wall - T.let), vIn = (wallX - B.x) / (T.catch - T.off), touch = T.off - T.wall, t1 = touch * vIn / (vIn + vOut), deep = vOut * t1 * 2 / Math.PI;   // (it stops and springs off as a spring does: in over t1, out over the rest, no jump in its speed)
  function fly(t, o) {
    const s = t - T.let, y = A.y + vy * s - GRAV * s * s / 2, z = mix(A.z, B.z, ss(0, 1, s / air));
    const x = t < T.wall ? A.x + vOut * s : t < T.off ? wallX + deep * (t - T.wall < t1 ? Math.sin((t - T.wall) / t1 * Math.PI / 2) : Math.cos((t - T.wall - t1) / (touch - t1) * Math.PI / 2)) : wallX - vIn * (t - T.off);
    return o.set(x, y, z);
  }
  const hit = { y: A.y + vy * (T.wall - T.let) - GRAV * (T.wall - T.let) ** 2 / 2, z: mix(A.z, B.z, ss(0, 1, (T.wall - T.let) / air)) };

  const HELD = -0.7;                    // how the bomb sits in the hand: its fuse out past the thumb
  function roll(t) {                    // which way up the bomb is (radians, anticlockwise): with the hand while held; a little backspin going out (its face comes upright for the wall), a full tumble coming back
    const w = wrist(t).lean, out = wrist(T.let).lean + HELD, back = wrist(T.catch).lean + HELD + Math.PI * 2;
    if (t <= T.let || t >= T.catch) return w + HELD;
    if (t < T.wall) return mix(out, 0.02, 1 - (1 - (t - T.let) / (T.wall - T.let)) ** 1.15); if (t < T.off) return mix(0.02, 0.2, (t - T.wall) / touch);
    const u = (t - T.off) / (T.catch - T.off); return mix(0.2, back, u * (1.08 - 0.08 * u));
  }
  const curl = [0, 0, 0, 0, 0], side = [0, 0, 0, 0, 0], LAG = [0.0, 0.012, 0.028, 0.045, -0.012], FAN = [0.14, 0.02, -0.12, -0.2, 0.16];
  const st = { t: 0, ball: new Vector3(), held: true, curl, squash: 1, lean: 0 };

  function at_(t) {                     // everything as it is at t seconds into the loop
    t = ((t % LOOP) + LOOP) % LOOP;
    const w = wrist(t); turn(w, q); hold.position.set(w.x, w.y, w.z); hold.quaternion.copy(q); arm.pose(foot, hold.position, q, HS, REST);
    // the fingers: each follows the hand a moment behind the one before; they trail when it whips, and spring a little when they close
    const spd = (seat(t + 0.02, v).x - seat(t - 0.02, at).x) / 0.04, jig = 0.1 * ring(t, T.catch + 0.12, 6, 7, 0.7) + 0.16 * ring(t, T.let + 0.1, 5, 6, 0.6);
    for (let j = 0; j < 5; j++) {
      const k = CH[4](t - LAG[j]), open = flat[j], drag = (1 - Math.min(1, Math.max(0, k))) * Math.max(-0.35, Math.min(0.5, -spd * 0.0016));
      const tap = j < 4 ? ss(0, 0.11, t - 3.3 - (3 - j) * 0.085) * (1 - ss(0.12, 0.2, t - 3.3 - (3 - j) * 0.085)) : 0;   // little finger first, round to the index
      curl[j] = open + (shut[j] - open) * k + drag * (j === 4 ? 0.4 : 1) + jig * (j === 4 ? 0.5 : 1) - 0.42 * tap; side[j] = FAN[j] * CH[5](t - LAG[j]);
    }
    hand.pose(curl, side);
    // the bomb
    const free = t > T.let && t < T.catch, b = st.ball; if (free) fly(t, b); else seat(t, b);
    let sq = 1, dir = 0;                // squashed along dir (radians round from the x across): sq of its size that way, swelling the others
    if (t >= T.wall && t <= T.off) sq = Math.max(0.5, (GLASS - b.x) / BR);
    else if (t > T.off && t < T.off + 0.5 && free) sq = 1 + 0.13 * Math.sin((t - T.off) * Math.PI * 2 * 7.5) * Math.exp(-(t - T.off) * 8);
    else if (t > T.let && t < T.wall) { sq = 1 + 0.07 * ss(T.let, T.let + 0.08, t) * (1 - ss(T.wall - 0.06, T.wall, t)); dir = Math.atan2(vy - GRAV * (t - T.let), vOut); }
    else if (t >= T.catch) { const a = t - T.catch; sq = 1 - 0.2 * Math.sin(Math.min(1, a / 0.16) * Math.PI) * (a < 0.16 ? 1 : 0) + 0.07 * ring(t, T.catch + 0.16, 6, 7, 0.7); dir = 0.5; }
    const fat = 1 / Math.sqrt(sq), spin = roll(t);
    bomb.group.position.copy(b); bomb.group.rotation.set(0, 0, dir); bomb.group.scale.set(BR * sq, BR * fat, BR * fat);
    bomb.spin.rotation.set(0, 0.16, spin - dir, 'ZYX');
    // its fuse trails behind its spin and swings when it is stopped
    const ws = (roll(t - 0.03) - roll(t - 0.06)) / 0.03, w2 = Math.abs(ws) > 30 ? 0 : ws, lag = Math.max(-1.1, Math.min(1.1, w2 * 0.085));
    bomb.fuse.pose(0.85 + lag + 0.5 * ring(t, T.wall + 0.02, 5, 5, 0.6) + 0.55 * ring(t, T.catch + 0.03, 4.2, 4.5, 1.1), 0.25 + 0.3 * ring(t, T.catch + 0.05, 3.4, 4, 1.2));
    K.struck(1, hit.y, hit.z, t - T.wall, 1);
    st.t = t; st.held = !free; st.squash = sq; st.lean = w.lean; return st;
  }
  // for the tests: how far the hand and the arm reach at t (case units: [least x, most x, least z, most z, highest y])
  function reach(t) {
    at_(t); const o = [1e9, -1e9, 1e9, -1e9, -1e9]; g.updateMatrixWorld(true);
    for (const m of [hand.mesh, arm.mesh]) { const P = m.geometry.attributes.position; for (let i = 0; i < P.count; i += 3) { v.fromBufferAttribute(P, i).applyMatrix4(m.matrixWorld); o[0] = Math.min(o[0], v.x); o[1] = Math.max(o[1], v.x); o[2] = Math.min(o[2], v.z); o[3] = Math.max(o[3], v.z); o[4] = Math.max(o[4], v.y); } } return o;
  }
  // and the smallest gap between the bomb and the hand's digits at t (case units; under 0: sunk in), and where the fingertips are
  function gaps(t) {
    at_(t); const out = []; for (let j = 0; j < 5; j++) { let m = 1e9; for (let s = 0.2; s <= 1.001; s += 0.1) { const p = hand.along(j, curl[j], side[j], s); v.set(p[0], p[1], p[2]).multiplyScalar(HS).applyQuaternion(hold.quaternion).add(hold.position); m = Math.min(m, v.distanceTo(st.ball)); } out.push(m - BR - hand.digits[j].r * HS * 0.82); } return out;
  }
  return { group: g, loop: LOOP, at: at_, gaps, reach, marks: T, r: BR, seat: t => seat(t, new Vector3()).toArray(), fly: t => fly(t, new Vector3()).toArray(), speed: { out: [vOut, vy], back: [-vIn, vy - GRAV * air] }, shut, drop() { bomb.drop(); hand.mesh.geometry.dispose(); } };
}
makeCatch.pedestals = [PED, { x: 26, z: -25, r: 14, h: 5.2 }];
