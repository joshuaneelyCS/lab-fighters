// Chain Reaction: the Rubber Hand plays catch with the Bouncy Bomb, by itself, and the bomb takes the long way back: off the right wall, SPLAT on
// the front of the tank with its face against the glass, down it slowly, peeling off until it lets go, onto the floor, and one big hop back into
// the hand. Everything is worked out from the time in the loop alone (no state carried from frame to frame), so it loops without a seam, can
// stop and start anywhere, and can be looked at one moment at a time (tests/exhibits.test.mjs does).
//
//   0.00 it holds the bomb    0.22 draws back    0.95 whips    then T, below: lets go, the wall, the glass, it starts to peel, lets go of the glass,
//   lands, leaps, is caught; the hand gives, springs back, settles, drums its fingers on it once, and round again at LOOP
//
// The hand's own moves are keys (KEYS) joined by smooth curves, with springs laid over them (ring) that have died away before the loop
// comes round. In the air the bomb falls as anything does; what it touches presses it out of shape (bomb.mjs), and it quivers after.
// It plays in any tank, tall (the one on Home) or low and wide (the clearances'): in units of its own, k of the case's to one of its, the floor at 0.
import { Group, Vector3, Quaternion, Euler } from 'three';
import { makeHand, makeArm } from './hand.mjs';
import { makeBomb, REST as ROUND } from './bomb.mjs';
import { GLASS, DEPTH } from './case.mjs';

export const T = { let: 1.10, wall: 1.44, off: 1.58, glass: 2.00, peel: 3.02, snap: 3.30, land: 3.62, leap: 3.90, catch: 4.70 }, LOOP = 6.5;
const HS = 1.7, BR = 10.6, GRAV = 135, PED = { r: 17.5, h: 6.2 }, REST = 15, NEED = 72;   // the hand's size, the bomb's radius, gravity (units a second, a second), what the hand stands on, its arm's length at rest, and the height all of it takes
const SEAT = [0.6, 15.2, 0];            // the middle of the bomb in the hand (hand units; z worked out from its size)
const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const mix = (a, b, t) => a + (b - a) * t, C = T.catch;

// how it is all laid out in a tank with this much room under its roof (in the case's units)
const room = high => { const k = Math.min(1, high / NEED), half = GLASS / k, deep = DEPTH / k, more = half - GLASS; return { k, half, x: -17 - more * 0.42, z: -25 - (deep - DEPTH) * 0.2, hit: 17 + more * 0.36, low: high / k }; };

// time, wrist x and y (from the pedestal's top, its middle), lean (degrees, + to the left), yaw (+ the palm turned to the right), grip (0 open, 1 round the bomb), splay
const KEYS = [
  [0.00, -0.6, 15.0, 5, 34, 1, 0],
  [0.22, -0.7, 15.1, 5, 34, 1, 0],
  [0.80, -3.0, 8.8, 18, 25, 1.03, 0],
  [0.95, -3.2, 8.0, 19, 25, 1.04, 0],
  [1.10, -0.2, 15.2, 4, 47, 0.5, 0.2],
  [1.24, 2.6, 18.0, -15, 60, -0.22, 0.8],
  [1.38, 3.9, 18.0, -26, 62, -0.3, 1],
  [1.80, -0.6, 14.0, 1, 48, 0.12, 0.6],
  [2.14, -4.2, 11.6, 17, 40, 0.34, 0.1],       // it shrinks back from the splat,
  [2.62, -2.0, 13.4, 8, 42, 0.16, 0.6],
  [3.20, 1.6, 15.6, -9, 52, 0.02, 0.8],        // leans in to look,
  [3.66, -0.8, 13.2, 3, 48, 0.2, 0.4],
  [C - 0.22, 3.6, 18.4, -12, 50, -0.14, 1],    // and reaches for it
  [C, 1.8, 16.4, -7, 45, 0.16, 0.8],
  [C + 0.18, -3.2, 11.2, 16, 34, 1.0, 0],
  [C + 0.44, -1.2, 14.8, 6, 34, 1, 0],
  [C + 0.90, -0.6, 15.0, 5, 34, 1, 0],
];
function curve(c) {                    // channel c as a smooth closed curve through its keys (each key's slope from its neighbours, flat at a turning point)
  const n = KEYS.length, t = i => KEYS[((i % n) + n) % n][0] + LOOP * Math.floor(i / n), v = i => KEYS[((i % n) + n) % n][c];
  const slope = KEYS.map((_, i) => { const a = (v(i) - v(i - 1)) / (t(i) - t(i - 1)), b = (v(i + 1) - v(i)) / (t(i + 1) - t(i)); return a * b <= 0 ? 0 : 2 * a * b / (a + b) * 1.12; });
  return x => { x = ((x % LOOP) + LOOP) % LOOP; let i = n - 1; while (i > 0 && KEYS[i][0] > x) i--; const a = t(i), b = t(i + 1), h = b - a, u = (x - a) / h, m0 = slope[i] * h, m1 = slope[(i + 1) % n] * h, u2 = u * u, u3 = u2 * u; return (2 * u3 - 3 * u2 + 1) * v(i) + (u3 - 2 * u2 + u) * m0 + (3 * u2 - 2 * u3) * v(i + 1) + (u3 - u2) * m1; };
}
const CH = [1, 2, 3, 4, 5, 6].map(curve);
const ring = (t, at, f, die, end) => { const a = t - at; return a < 0 || a > end ? 0 : Math.sin(a * f * Math.PI * 2) * Math.exp(-a * die) * (1 - ss(end * 0.6, end, a)); };   // a spring let go at `at`: f swings a second, dying away, gone by `end`

export function makeCatch(K) {          // K: {floor, roof, rubber, hand, struck(side, y, z, age, hard)} (see index.mjs)
  const hand = makeHand(K.hand, K.rubber), arm = makeArm(hand, K.rubber), bomb = makeBomb(), g = new Group(), hold = new Group(), L = room(K.roof - K.floor), k = L.k;
  g.scale.setScalar(k); g.position.y = K.floor; hand.mesh.scale.setScalar(HS); hold.add(hand.mesh); g.add(hold, arm.mesh, bomb.group); bomb.group.scale.setScalar(BR);
  const r = BR / HS, palm = 3.1; SEAT[2] = palm + r * 0.93;
  const flat = [0.12, 0.1, 0.1, 0.12, 0.1], shut = hand.grip(SEAT, r, [0, 0, 0, 0, 0]), top = PED.h, foot = new Vector3(L.x, top + 0.6, L.z);
  const q = new Quaternion(), e = new Euler(), v = new Vector3(), at = new Vector3();

  function wrist(t) {                   // where the hand is and how it is turned
    const x = CH[0](t) + 1.7 * ring(t, T.let + 0.16, 3.1, 4.6, 0.8) * 0.5 + 1.5 * ring(t, C + 0.22, 3.0, 3.6, 1.3), y = CH[1](t) + 1.6 * ring(t, C + 0.2, 3.4, 3.8, 1.3) + 0.35 * Math.sin(t / LOOP * Math.PI * 6);
    const lean = CH[2](t) + 5 * ring(t, C + 0.24, 2.9, 3.2, 1.4) + 2.2 * ring(t, T.glass + 0.06, 5, 5, 0.7) + 0.8 * Math.sin(t / LOOP * Math.PI * 6 + 1), yaw = CH[3](t);
    return { x: L.x + x, y: top + y, z: L.z, lean: lean * Math.PI / 180, yaw: yaw * Math.PI / 180 };
  }
  const turn = (w, o) => o.setFromEuler(e.set(0.06, w.yaw, 0, 'YXZ')).premultiply(_l.setFromAxisAngle(_z, w.lean)), _l = new Quaternion(), _z = new Vector3(0, 0, 1);
  const seat = (t, o) => { const w = wrist(t); turn(w, _q); return o.set(SEAT[0], SEAT[1], SEAT[2]).multiplyScalar(HS).applyQuaternion(_q).add(_v.set(w.x, w.y, w.z)); }, _q = new Quaternion(), _v = new Vector3();   // where the bomb's middle sits in the hand then

  // ---------- the bomb's way round ----------
  const A = seat(T.let, new Vector3()), B = seat(C, new Vector3()), wallX = L.half - BR, hitY = Math.min(54, L.low * 0.62), wallY = hitY + 1, SLIDE = 13;   // (hitY: where it hits the front; SLIDE: how far it slips down it)
  const W = new Vector3(wallX, wallY, mix(A.z, -BR * 1.6, 0.42)), G = new Vector3(L.hit, hitY, -BR), PULL = 2.15, HANG = 1.25;                                                              // the wall, the front; how far it is drawn out as it peels, and how much lower than where it sticks
  const arc = (a, b, t0, t1) => { const d = t1 - t0, vy = (b.y - a.y) / d + GRAV * d / 2; return { vy, x: (b.x - a.x) / d, at: (t, o) => { const s = t - t0; return o.set(mix(a.x, b.x, s / d), a.y + vy * s - GRAV * s * s / 2, mix(a.z, b.z, s / d)); }, way: (t, o) => o.set((b.x - a.x) / d, vy - GRAV * (t - t0), (b.z - a.z) / d).normalize() }; };
  const slid = t => { const u = Math.min(1, Math.max(0, (t - T.glass - 0.26) / (T.snap - T.glass - 0.26))); return hitY - SLIDE * (u * u * (3 - 2 * u) + 0.022 * Math.sin(u * Math.PI * 6)); };                                      // down the glass, sticking and slipping
  const s = ROUND(), face = [0, 0], tip = t => { const a = HANG * ss(T.peel, T.snap, t); return s.axis.set(a * 0.3, a, 1).normalize(); };
  function onGlass(t) {                 // how it lies on the front
    const a = t - T.glass, u = Math.min(1, Math.max(0, (t - T.peel) / (T.snap - T.peel))), lie = 0.19 + 0.17 * ss(T.glass + 0.35, T.peel, t), w = Math.exp(-6.5 * a);
    s.front = u > 0 ? mix(0.36, PULL, u * u * (0.65 + 0.35 * u)) : Math.max(0.11, lie + (1 - lie) * w * (Math.cos(20 * a) - 0.38 * Math.sin(20 * a)));
    const b = Math.max(0, a - 0.035); s.back = mix(0.27 + 0.73 * Math.exp(-17 * b) + 0.09 * Math.exp(-4.5 * b) * Math.sin(17 * b) + 0.17 * ss(T.glass + 0.4, T.peel, t), 0.9, u);
    s.form = 1 / mix(mix(1 / 2, 1 / 8, ss(0, 0.05, a)), 1 / 1.28, ss(0, 0.9, u)); s.rag = 0.17 * ss(0, 0.06, a) * (1 - 0.7 * ss(0.12, 0.8, a)) * (1 - u); s.sag = 0.34 * ss(0.2, 1.0, a) * (1 - 0.6 * u); return tip(t);
  }
  const stuck = (t, o) => { const a = onGlass(t); return o.set(L.hit, slid(t), 0).addScaledVector(a, -s.front * BR); };
  const off = stuck(T.snap - 1e-6, new Vector3()).clone(), D = new Vector3(mix(L.hit, B.x, 0.22), BR, Math.min(-BR * 2, L.z * 0.8));                                                      // where it lets go, and where it lands
  const one = arc(A, W, T.let, T.wall), W2 = new Vector3(wallX, wallY + 1.5, W.z - 0.6), two = arc(W2, G, T.off, T.glass), three = arc(off, D, T.snap, T.land), four = arc(D, B, T.leap, C);
  const shake = (a, f, die) => a < 0 ? 0 : Math.exp(-a * die) * Math.sin(a * f * Math.PI * 2);

  function fly(t, o) {                  // where the middle of the bomb is while it is loose, and (in s) what shape it is
    s.front = s.back = 1; s.form = 2; s.sag = s.rag = s.jig = 0;
    if (t < T.wall) { one.at(t, o); one.way(t, s.axis); s.front = s.back = 1 + 0.16 * ss(T.let, T.let + 0.08, t) * (1 - ss(T.wall - 0.07, T.wall, t)); return o; }                                                                  // drawn out along its way
    if (t < T.off) { const u = (t - T.wall) / (T.off - T.wall), p = Math.sin(Math.PI * u); s.axis.set(1, 0, 0); s.front = 1 - 0.62 * p; s.back = 1 - 0.30 * Math.sin(Math.PI * Math.min(1, u * 1.08)); s.form = 2 + 3.5 * p; s.rag = 0.05 * p; return o.set(L.half - s.front * BR, mix(wallY, W2.y, u), mix(W.z, W2.z, u)); }
    if (t < T.glass) { const a = t - T.off, q = 1 - ss(T.glass - 0.09, T.glass, t); two.at(t, o); s.axis.set(1, 0, 0); s.front = s.back = 1 + 0.26 * shake(a, 5.2, 4.6) * q; s.jig = 0.10 * shake(a, 8, 5) * q; return o; }                  // quivering from the wall
    if (t < T.snap) return stuck(t, o);
    if (t < T.land) { const a = t - T.snap, q = 1 - ss(T.land - 0.06, T.land, t); three.at(t, o); tip(T.snap); s.front = 1 + (PULL - 1) * Math.exp(-13 * a) * Math.cos(5.4 * Math.PI * 2 * a) * q; s.back = 1 - 0.14 * Math.exp(-9 * a) * Math.cos(5 * Math.PI * 2 * a) * q; s.form = 1 / mix(1 / 1.28, 1 / 2, ss(0, 0.05, a)); s.jig = 0.14 * shake(a, 7, 6) * q; return o; }      // it lets go, and what was drawn out snaps back
    if (t < T.leap) { const u = (t - T.land) / (T.leap - T.land), p = Math.sin(Math.PI * u ** 0.82); s.axis.set(0, -1, 0); s.front = 1 - 0.60 * p; s.back = 1 - 0.34 * p; s.form = 2 + 2.5 * p; return o.set(D.x, s.front * BR, D.z); }          // flat on the floor, gathering itself
    const a = t - T.leap; four.at(t, o); four.way(t, s.axis); s.front = s.back = 1 + 0.24 * Math.min(1, a / 0.07) * Math.exp(-4.5 * a) + 0.10 * shake(a - 0.12, 5, 5); return o;
  }

  const HELD = -0.7, TAU = Math.PI * 2; // how the bomb sits in the hand: its fuse out past the thumb
  function roll(t) {                    // which way up it is (radians, anticlockwise): with the hand while held; its face upright for the wall and the glass, a tumble between them and another on the way home
    const w = wrist(t).lean, m = (a, b, x) => mix(a, b, Math.min(1, Math.max(0, x)));
    if (t <= T.let || t >= C) return w + HELD;
    if (t < T.wall) return m(wrist(T.let).lean + HELD, 0.06, 1 - (1 - (t - T.let) / (T.wall - T.let)) ** 1.15); if (t < T.off) return m(0.06, 0.28, (t - T.wall) / (T.off - T.wall));
    if (t < T.glass) return m(0.28, TAU - 0.20, ((t - T.off) / (T.glass - T.off)) ** 0.85); if (t < T.snap) return TAU + mix(-0.20, 0.16, ss(T.glass + 0.2, T.snap, t));
    if (t < T.land) return TAU + m(0.16, 0, (t - T.snap) / (T.land - T.snap)); if (t < T.leap) return TAU; const u = (t - T.leap) / (C - T.leap); return m(TAU, wrist(C).lean + HELD + TAU * 2, u * (0.86 + 0.14 * u));
  }
  const blink = (t, a, b, i = 0.05, o = 0.12) => ss(a - i, a, t) * (1 - ss(b, b + o, t));
  const curl = [0, 0, 0, 0, 0], side = [0, 0, 0, 0, 0], LAG = [0.0, 0.012, 0.028, 0.045, -0.012], FAN = [0.14, 0.02, -0.12, -0.2, 0.16];
  const st = { t: 0, ball: new Vector3(), held: true, curl, squash: 1, wide: 1, lean: 0, face, on: '' };

  function at_(t) {                     // everything as it is at t seconds into the loop
    t = ((t % LOOP) + LOOP) % LOOP;
    const w = wrist(t); turn(w, q); hold.position.set(w.x, w.y, w.z); hold.quaternion.copy(q); arm.pose(foot, hold.position, q, HS, REST);
    // the fingers: each follows the hand a moment behind the one before; they trail when it whips, and spring a little when they close
    const spd = (seat(t + 0.02, v).x - seat(t - 0.02, at).x) / 0.04, jig = 0.1 * ring(t, C + 0.12, 6, 7, 0.7) + 0.16 * ring(t, T.let + 0.1, 5, 6, 0.6);
    for (let j = 0; j < 5; j++) {
      const h = CH[4](t - LAG[j]), open = flat[j], drag = (1 - Math.min(1, Math.max(0, h))) * Math.max(-0.35, Math.min(0.5, -spd * 0.0016)), d = t - C - 1.1 - (3 - j) * 0.085;
      const tap = j < 4 ? ss(0, 0.11, d) * (1 - ss(0.12, 0.2, d)) : 0;   // little finger first, round to the index
      curl[j] = open + (shut[j] - open) * h + drag * (j === 4 ? 0.4 : 1) + jig * (j === 4 ? 0.5 : 1) - 0.42 * tap; side[j] = FAN[j] * CH[5](t - LAG[j]);
    }
    hand.pose(curl, side);
    // the bomb: where it is, its shape, its face
    const free = t > T.let && t < C, b = st.ball;
    if (free) fly(t, b); else { seat(t, b); s.form = 2; s.sag = s.rag = 0; const a = t - C, c = t >= C ? (a < 0.16 ? -0.26 * Math.sin(a / 0.16 * Math.PI) : 0) + 0.10 * ring(t, C + 0.16, 5, 5, 1.0) : 0.05 * Math.sin(Math.PI * ss(0.55, 1.0, t)); s.axis.set(0.88, 0.48, 0); s.front = s.back = 1 + c; s.jig = t >= C ? 0.05 * ring(t, C + 0.1, 7, 5, 0.9) : 0; }
    s.spin.setFromEuler(e.set(0, free && t > T.off && t < T.leap ? 0.16 * (1 - ss(T.off, T.off + 0.2, t)) : 0.16, roll(t), 'ZYX'));
    face[0] = Math.max(0.9 * blink(t, T.wall, T.off + 0.02), blink(t, T.glass, T.glass + 0.62, 0.02, 0.16), 0.85 * blink(t, T.peel + 0.12, T.snap, 0.1), blink(t, T.land, T.leap - 0.12), 0.8 * blink(t, C, C + 0.12));
    face[1] = Math.max(blink(t, T.glass - 0.02, T.land - 0.02, 0.08, 0.12), 0.7 * blink(t, T.wall, T.off + 0.1));
    s.pane = -b.z / BR;                 // (however it hangs, it goes flat on the front glass, never through it)
    // its fuse trails behind its spin and swings when it is stopped
    const ws = (roll(t - 0.03) - roll(t - 0.06)) / 0.03, w2 = Math.abs(ws) > 40 ? 0 : ws, lag = Math.max(-1.1, Math.min(1.1, w2 * 0.06));
    bomb.pose(s, face, 0.6 + lag + 0.6 * ring(t, T.wall + 0.02, 5, 5, 0.5) + 0.7 * ring(t, T.glass, 4.6, 4.2, 1.0) + 0.55 * ring(t, T.snap, 5, 5, 0.6) + 0.55 * ring(t, C + 0.03, 4.2, 4.5, 1.1), 0.25 - 0.5 * ring(t, T.glass, 3.7, 4, 1.0) + 0.3 * ring(t, C + 0.05, 3.4, 4, 1.2), t, 0.9 + 0.1 * Math.sin(t / LOOP * Math.PI * 16) + 0.7 * ring(t, T.glass, 2, 5, 0.8));
    bomb.group.position.copy(b);
    K.struck(1, K.floor + wallY * k, W.z * k, t - T.wall, 1); K.struck(0, K.floor + hitY * k, L.hit * k, t - T.glass, 1);
    st.t = t; st.held = !free; st.squash = s.front; st.wide = bomb.wide; st.lean = w.lean; st.on = !free ? 'hand' : t >= T.wall && t <= T.off ? 'wall' : t >= T.glass && t <= T.snap ? 'glass' : t >= T.land && t <= T.leap ? 'floor' : ''; return st;
  }
  // for the tests, in the case's units: how far the hand and the arm reach at t, and the bomb: [least x, most x, least z, most z, highest y, lowest y]
  const over = (list, o = [1e9, -1e9, 1e9, -1e9, -1e9, 1e9]) => { g.updateMatrixWorld(true); for (const m of list) { const P = m.geometry.attributes.position; for (let i = 0; i < P.count; i += 3) { v.fromBufferAttribute(P, i).applyMatrix4(m.matrixWorld); o[0] = Math.min(o[0], v.x); o[1] = Math.max(o[1], v.x); o[2] = Math.min(o[2], v.z); o[3] = Math.max(o[3], v.z); o[4] = Math.max(o[4], v.y); o[5] = Math.min(o[5], v.y); } } return o; };
  const reach = t => { at_(t); return over([hand.mesh, arm.mesh]); }, skin = t => { at_(t); return over([bomb.ball]); };
  // and the smallest gap between the bomb and the hand's digits at t (its own units; under 0: sunk in), and where the fingertips are
  function gaps(t) {
    at_(t); const out = []; for (let j = 0; j < 5; j++) { let m = 1e9; for (let n = 0.2; n <= 1.001; n += 0.1) { const p = hand.along(j, curl[j], side[j], n); v.set(p[0], p[1], p[2]).multiplyScalar(HS).applyQuaternion(hold.quaternion).add(hold.position); m = Math.min(m, v.distanceTo(st.ball)); } out.push(m - BR - hand.digits[j].r * HS * 0.82); } return out;
  }
  return { group: g, loop: LOOP, at: at_, gaps, reach, skin, marks: T, r: BR, k, drop() { bomb.drop(); hand.mesh.geometry.dispose(); arm.mesh.geometry.dispose(); } };
}
makeCatch.pedestals = high => { const L = room(high); return [{ x: L.x * L.k, z: L.z * L.k, r: PED.r * L.k, h: PED.h * L.k }]; };
