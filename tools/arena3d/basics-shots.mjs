// Alpha 2.0's projectiles, those that are made here (the slime, the bomb and the star are the game's own: basics-own.mjs). Each has its middle at 0, is 1 across the radius and flies toward -z;
// only the wave is in board units: 100 across, its foot on the floor, in five slices.
import { PI, TAU, sin, cos, clamp, lerp, rnd, mix, ramp, wob, ball, ico, cyl, cone, box, ring, chip, lump, tube, zig, sheet, xtal, cut, spread, out } from './basics-kit.mjs';

// ---------------------------------------------------------------- the wave
const SL = 5, WIDE = 20, LOOK = [{ h: 13, d: 11, curl: 0.75 }, { h: 16, d: 12.5, curl: 1 }, { h: 20, d: 14.5, curl: 1.1 }, { h: 24, d: 17, curl: 1.2 }];
const rise = (x, s) => 1 + 0.07 * sin(x * 0.13 + 1) + 0.05 * sin(x * 0.31 + s), sway = x => 1.1 * sin(x * 0.17 + 0.6);
function face(x, u, L, s) {           // a wave cut across at x: u from its back foot (0), up over the crest (about 0.55), round the curl and back under it to its front foot (1)
  const h = L.h * rise(x, s), d = L.d, c = L.curl, w = sway(x);
  const P = [[d, 0], [d * 0.72, h * 0.16], [d * 0.34, h * 0.56], [d * 0.02, h * 0.90], [-d * 0.36, h * 1.0], [-d * (0.62 + 0.14 * c), h * 0.90], [-d * (0.72 + 0.18 * c), h * (0.80 - 0.16 * c)], [-d * (0.60 + 0.06 * c), h * (0.74 - 0.14 * c)], [-d * 0.34, h * 0.62], [-d * 0.24, h * 0.34], [-d * 0.40, h * 0.10], [-d * 0.66, 0]];
  const t = clamp(u, 0, 1) * (P.length - 1), i = Math.min(P.length - 2, Math.floor(t)), f = t - i, q = j => P[clamp(j, 0, P.length - 1)], cr = a => { const [p0, p1, p2, p3] = [q(i - 1)[a], q(i)[a], q(i + 1)[a], q(i + 2)[a]]; return 0.5 * (2 * p1 + (p2 - p0) * f + (2 * p0 - 5 * p1 + 4 * p2 - p3) * f * f + (3 * p1 - p0 - 3 * p2 + p3) * f * f * f); };
  return [x, Math.max(0, cr(1)), cr(0) + w];
}
export const WAVE = {
  make(K, s) {
    const L = LOOK[s], deep = [['#0a5ac4', '#1f8ef0', '#7fd6ff'], ['#0a4cb0', '#1c84ea', '#74dcff'], ['#083a94', '#1670d8', '#5fe0f8'], ['#061f66', '#1054c4', '#4ff0f0']][s];
    for (let i = 0; i < SL; i++) {
      const x0 = -50 + i * WIDE, p = K.part('seg' + i), R = rnd(31 + i * 7 + s);
      const skin = sheet((v, u) => face(x0 + v * WIDE, u, L, s), 9, 36);
      p.add(skin, 'water', (x, y, z) => { const k = y / (L.h * rise(x, s)), front = z - sway(x) < -L.d * 0.30, lace = sin(x * 0.9 + 2.2 * sin(z * 0.5)) + sin(x * 0.37 + z * 0.8 + 1); return front && k > 0.52 && k < 0.80 || k > 0.965 ? '#ffffff' : k > 0.78 && lace > 0.9 || lace > 1.45 ? '#eefaff' : ramp(deep, front ? 0.15 + k * 0.95 : k * 1.02); });
      for (let j = 0; j < 11 + s * 2; j++) { const x = x0 + lerp(1.2, 18.8, (j + 0.5) / (11 + s * 2)), q = face(x, lerp(0.53, 0.61, R()), L, s); p.add(ball(1), 'gloss', j % 3 ? '#ffffff' : '#d6f2ff', [x, q[1], q[2]], lerp(0.8, 1.7, R()) * (1 + s * 0.12)); }                 // foam on its crest,
      for (let j = 0; j < 7; j++) { const x = x0 + lerp(1.5, 18.5, (j + 0.5) / 7); p.add(ball(1), 'gloss', j % 2 ? '#ffffff' : '#c4ecff', [x, 0.5, sway(x) - L.d * lerp(0.62, 0.80, R())], [lerp(1.1, 2.0, R()), 0.8, 1.2]); }                                                       // foam it pushes ahead of it,
      for (let j = 0; j < 3 + s * 2; j++) { const x = x0 + lerp(1, 19, R()); p.add(ball(1), 'gloss', '#e8faff', [x, L.h * lerp(1.0, 1.28, R()), sway(x) - L.d * lerp(0.3, 1.05, R())], lerp(0.35, 0.8, R()) * (1 + s * 0.2)); }                                                           // and spray
      if (s >= 2) for (let j = 0; j < 2; j++) p.add(ball(2), 'haze', '#dff6ff', [x0 + 5 + j * 10, L.h * 0.92, sway(x0 + 5 + j * 10) - L.d * 0.75], [7, 4.6, 5]);
      if (s === 3) p.add(tube([[x0, 0, 0], [x0 + 5, 0, 0], [x0 + 10, 0, 0], [x0 + 15, 0, 0], [x0 + 20, 0, 0]].map(q => { const f = face(q[0], 0.30, L, s); return [q[0], f[1] + 0.5, f[2] + 0.4]; }), 0.7, 16, 6), 'glow', '#b8fff4');
      for (const e of [0, 1]) {       // where it has been broken off: the cut end, boiling
        const c = K.part(`cap${i}${e ? 'r' : 'l'}`, p), x = x0 + e * WIDE, n = 22, pts = Array.from({ length: n + 1 }, (_, j) => face(x, j / n, L, s)), mid = [x, L.h * 0.34, sway(x) + L.d * 0.12];
        c.add(sheet((u, v) => { const a = pts[Math.round(v * n)]; return [x + (e ? 1 : -1) * 1.6 * sin(u * PI / 2) * (1 - 0.2 * sin(v * 20)), lerp(a[1], mid[1], u), lerp(a[2], mid[2], u)]; }, 4, n), 'water', (x2, y) => ramp([deep[1], deep[2], '#f4fcff'], y / L.h));
        for (let j = 0; j < 20; j++) { const a = pts[Math.floor(R() * n)], k = R() ** 0.7; c.add(ball(1), 'gloss', j % 3 ? '#ffffff' : '#cdeeff', [x + (e ? 1 : -1) * lerp(0.2, 2.2, R()), lerp(mid[1], a[1], k), lerp(mid[2], a[2], k)], lerp(0.9, 2.1, R()) * (1 + s * 0.1)); }
      }
    }
  },
  move(P, c, p) {
    const on = i => i >= 0 && i < SL && (!p.mask || p.mask[i] !== false), off = i => p.off && p.off[i] || 0;
    for (let i = 0; i < SL; i++) {
      const o = P['seg' + i]; o.visible = on(i); if (!o.visible) continue; o.position.z = off(i); o.scale.y = 1 + 0.03 * sin(c * 5 + i * 0.6);
      const l = P[`cap${i}l`], r = P[`cap${i}r`]; l.visible = !on(i - 1) || Math.abs(off(i) - off(i - 1)) > 2.5; r.visible = !on(i + 1) || Math.abs(off(i) - off(i + 1)) > 2.5; l.scale.y = r.scale.y = 1 + 0.05 * sin(c * 13 + i);
    }
  }
};

// ---------------------------------------------------------------- ice: a small one; the game sends six of them (pose.six: all six in one picture)
const SIX = [[0, 0, -0.55, 0.62], [-0.62, 0.28, 0.02, 0.50], [0.60, -0.18, -0.10, 0.52], [-0.26, -0.42, 0.62, 0.46], [0.36, 0.42, 0.50, 0.48], [0.02, 0.16, 1.04, 0.40]];
const FLURRY = {
  make(K, s) {
    const one = (p, k, at, turn) => {
      const g = [xtal(6, 0.62, 0.55), xtal(6, 0.5, 0.3), xtal(5, 0.42, 0.25), xtal(6, 0.45, 0.2)][s], col = [['#58bdf0', '#bff0ff', '#ffffff'], ['#3aa6ea', '#a6e8ff', '#ffffff'], ['#2386e0', '#7fe0ff', '#ffffff'], ['#1454c8', '#54d8ff', '#ffffff']][s], P = (v, r = 0) => [at[0] + v[0] * k, at[1] + v[1] * k, at[2] + v[2] * k];
      p.add(g, 'gem', (x, y) => ramp(col, y), P([0, 0, 0.45]), [0.44 * k, 1.5 * k, 0.44 * k], [-PI / 2, turn, 0]); p.add(xtal(6, 0.3, 0.9), 'gem', col[0], P([0, 0, 0.42]), [0.40 * k, 0.62 * k, 0.40 * k], [PI / 2, turn, 0]);                                                    // a splinter, its point to the front
      if (s >= 1) for (let j = 0; j < 3 + s; j++) { const a = j / (3 + s) * TAU + turn; p.add(xtal(5, 0.5), 'gem', (x, y) => ramp(col, 0.3 + 0.7 * y), P([cos(a) * 0.24, sin(a) * 0.24, 0.32]), [0.17 * k, (0.72 + s * 0.08) * k, 0.17 * k], out([cos(a) * 0.75, sin(a) * 0.75, -0.55 - 0.1 * s])); }
      p.add(ball(1), 'gloss', '#f4fdff', P([0, 0.06, 0.5]), [0.34 * k, 0.28 * k, 0.3 * k]);
      if (s >= 2) p.add(xtal(6, 0.5), 'glow', '#eaffff', P([0, 0, 0.5]), [0.13 * k, 1.75 * k, 0.13 * k], [-PI / 2, turn, 0]);
      p.add(cone(9), 'haze', '#cdf3ff', P([0, 0, 0.5]), [0.42 * k, (1.3 + 0.2 * s) * k, 0.42 * k], [PI / 2, 0, 0]);
    };
    one(K.part('spin'), 1, [0, 0, 0], 0); const six = K.part('six'); SIX.forEach(([x, y, z, k], i) => one(K.part('fl' + i, six), k * 1.12, [x, y, z], i * 1.1));
    if (s >= 2) for (const n of ['spin', 'six']) { const h = K.part('snow' + n, K.parts.find(p => p.o.name === n)); for (const q of spread(14, 1, 3)) h.add(ico(0), 'glow', '#ffffff', [q[0] * 1.05, q[1] * 0.8, q[2] * 1.05], 0.035 + 0.01 * s); }
  },
  move(P, c, p) { const six = !!p.six; P.spin.visible = !six; P.six.visible = six; P.spin.rotation.z = (p.spin == null ? c : p.spin) * 4 * (p.go == null ? 1 : p.go); for (let i = 0; i < 6; i++) { const o = P['fl' + i]; o.position.set(0.05 * sin(c * 3 + i * 2), 0.05 * sin(c * 3.7 + i), 0.05 * sin(c * 2.6 + i * 3)); } }
};

// ---------------------------------------------------------------- a burr: thorns on a knot of green wood (pose.grow: how long they have grown)
const THORN = {
  make(K, s) {
    const wood = [['#2f7a2c', '#7ec84a'], ['#2a6a2a', '#66b83c'], ['#4a3a1c', '#7aa83a'], ['#3a2a18', '#5fae3c']][s], tip = ['#e6f7b0', '#ffe9b0', '#ffd0a0', '#ff8ab8'][s], n = [26, 34, 42, 50][s], p = K.part('spin'), t = K.part('thorns', p), R = rnd(81 + s);
    p.add(lump(3, 0.10, 3.2, s + 4), 'matte', (x, y, z) => mix(wood[0], wood[1], 0.5 + 0.7 * wob(x, y, z, 6, 1)), [0, 0, 0], 0.66);
    for (let j = 0; j < 4 + s; j++) { const a = j * 1.3, b = j * 2.1; p.add(ring(0.12, TAU, 26), 'matte', (x, y, z) => mix(mix(wood[0], '#5a3a1a', 0.5), wood[1], 0.4 + 0.4 * sin(x * 9 + y * 7)), [0, 0, 0], [0.65, 0.65, 0.65], [a, b, 0]); }   // woody stems wound round it
    spread(n, 1, s).forEach((q, i) => { const l = lerp(0.42, 0.56, R()) + s * 0.02, w = 0.125; t.add(cone(6), 'gloss', (x, y) => y > 0.55 ? mix(wood[1], tip, (y - 0.55) * 2.6) : mix('#4a3a1a', wood[1], y * 1.7), [q[0] * 0.56, q[1] * 0.56, q[2] * 0.56], [w, l, w], out(q)); });
    if (s >= 1) spread(5 + s * 2, 1, 2).forEach((q, i) => p.add(ball(1), 'gloss', mix('#3fae3a', '#b6f07a', (i % 3) / 2), [q[0] * 0.72, q[1] * 0.72, q[2] * 0.72], [0.19, 0.30, 0.05], out(q)));
    if (s >= 2) spread(5 + (s - 2) * 3, 1, 5).forEach((q, i) => { const e = out(q), f = (a, r, h) => { const g = [cos(a) * r, h, sin(a) * r]; return g; }; const b = K.part('bloom' + i, p).at(q[0] * 0.72, q[1] * 0.72, q[2] * 0.72); b.o.rotation.set(...e); for (let j = 0; j < 5; j++) b.add(ball(1), 'gloss', s === 3 ? '#ff4fa0' : '#ffd9ec', f(j / 5 * TAU, 0.12, 0.08), [0.10, 0.045, 0.10]); b.add(ball(1), 'glow', '#fff0a0', [0, 0.11, 0], 0.06); });
    if (s === 3) p.add(ball(2), 'halo', '#8aff7a', [0, 0, 0], 1.4);
  },
  move(P, c, p) { const go = p.go == null ? 1 : p.go, sp = p.spin == null ? c : p.spin; P.spin.rotation.set(-sp * 3.2 * go - c * 0.2, c * 0.4, 0); P.thorns.scale.setScalar(lerp(0.82, 1.34, clamp(p.grow == null ? 0.35 : p.grow, 0, 1))); }
};

// ---------------------------------------------------------------- the Inhibitor: a dark core shut in a cage of a molecule, with the sign for "off" on both its faces
const OFF = (() => { const a0 = 0.62, o = [], n = 26; for (let i = 0; i <= n; i++) { const a = PI / 2 + a0 + (TAU - a0 * 2) * i / n; o.push([cos(a) * 0.46, sin(a) * 0.46]); } for (let i = n; i >= 0; i--) { const a = PI / 2 + a0 + (TAU - a0 * 2) * i / n; o.push([cos(a) * 0.31, sin(a) * 0.31]); } return o; })();
const INHIBITOR = {
  make(K, s) {
    const lime = ['#b8f01a', '#c4ff2a', '#d0ff3a', '#eaff6a'][s], steel = ['#6a7a58', '#8a94a0', '#4a5264', '#ffcf5a'][s], p = K.part('body'), g = K.part('cage'), n = 6;
    p.add(ball(3), 'gloss', (x, y) => mix('#07090c', '#232a2e', 0.3 + 0.5 * y), [0, 0, 0], [0.62, 0.50, 0.62]); p.add(ball(3), 'aura', s === 3 ? '#e8ff3a' : '#5a7a10', [0, 0, 0], [0.84, 0.70, 0.84]);
    const sign = cut(OFF, 0.10, 0.02); for (const q of [1, -1]) { p.add(sign, 'glow', lime, [0, q * 0.50, 0.02], [0.98, 0.98, 1], [-q * PI / 2, 0, 0]); p.add(chip(0.15, 0.10, 0.36, 0.3), 'glow', lime, [0, q * 0.52, -0.30]); }
    for (let i = 0; i < n; i++) {     // a ring of atoms round it, each bound to the next and to the core
      const a = (i + 0.5) / n * TAU, b = a + TAU / n, r = 0.86, A = [cos(a) * r, 0, sin(a) * r], B = [cos(b) * r, 0, sin(b) * r];
      g.add(tube([A, [(A[0] + B[0]) / 2, 0, (A[2] + B[2]) / 2], B], 0.075, 6, 8), 'metal', steel); if (s >= 1) g.add(tube([[A[0] * 0.88, 0, A[2] * 0.88], [(A[0] + B[0]) * 0.44, 0, (A[2] + B[2]) * 0.44], [B[0] * 0.88, 0, B[2] * 0.88]], 0.035, 6, 6), 'metal', steel);
      g.add(ball(2), i % 2 ? 'glow' : 'gloss', i % 2 ? lime : '#1a2024', A, i % 2 ? 0.17 : 0.20); if (i % 2) g.add(ball(2), 'glass', '#f2ffd0', A, 0.215);
      for (const q of [1, -1]) { g.add(tube([A, [A[0] * 0.92, q * 0.36, A[2] * 0.92], [A[0] * 0.50, q * 0.62, A[2] * 0.50]], 0.05, 10, 6), 'metal', steel); }
    }
    for (const q of [1, -1]) g.add(ring(0.10, TAU, 30), 'metal', steel, [0, q * 0.58, 0], [0.56, 0.56, 0.7], [PI / 2, 0, 0]);
    if (s >= 2) { const o = K.part('ringA'); o.add(ring(0.045, TAU, 40), 'glow', lime, [0, 0, 0], 1.08); for (const q of [-1, 1]) o.add(ball(2), 'gloss', '#1a2024', [q * 1.08, 0, 0], 0.13); }
    if (s === 3) { const o = K.part('ringB'); o.add(ring(0.045, TAU, 40), 'glow', '#8affc8', [0, 0, 0], 1.16); for (const q of [-1, 1]) o.add(ball(2), 'metal', steel, [0, q * 1.16, 0], 0.12); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; g.add(cone(4), 'metal', steel, [cos(a) * 0.84, 0, sin(a) * 0.84], [0.10, 0.36, 0.10], [0, -a, -PI / 2]); } }
  },
  move(P, c, p, D) { P.cage.rotation.y = c * 1.5; P.body.rotation.set(0.10 * sin(c * 2.1), 0, 0.10 * sin(c * 1.7)); if (P.ringA) P.ringA.rotation.set(1.2 + 0.4 * sin(c), c * 2.0, 0); if (P.ringB) P.ringB.rotation.set(0.5, -c * 1.6, 0.9); if (D.mat.glow) D.mat.glow.uniforms.uGain.value = 0.72 + 0.42 * (sin(c * 5) > -0.2 ? 1 : 0.2); }
};

// ---------------------------------------------------------------- a bolt of lightning, point first
const ZAP = [[0.10, -1.30], [-0.50, 0.10], [-0.10, 0.02], [-0.44, 0.98], [0.52, -0.30], [0.10, -0.20], [0.46, -0.98]];   // x, z
const BOLT = {
  make(K, s) {
    const gold = [['#ffb400', '#fff08a'], ['#ffae00', '#fff4a8'], ['#ffc21a', '#ffffff'], ['#8a5bff', '#ffffff']][s], hotc = ['#fff8d0', '#fffbe0', '#dffaff', '#fff0ff'][s], arc = ['#ffe14a', '#ffe14a', '#7fe4ff', '#b48aff'][s], p = K.part('bolt'), g = cut(ZAP.map(([x, z]) => [x, -z]), 0.22, 0.07);
    p.add(g, 'gloss', (x, y) => mix(gold[0], gold[1], 0.35 + 0.35 * y), [0, 0, 0], [1, 1, 1], [-PI / 2, 0, 0]); p.add(cut(ZAP.map(([x, z]) => [x * 0.62, -z * 0.80]), 0.40, 0.02), 'glow', hotc, [0.01, 0, -0.02], [0.92, 0.92, 1], [-PI / 2, 0, 0]);
    p.add(ball(2), 'halo', arc, [0, 0, -0.1], [1.05, 0.7, 1.5]);
    if (s >= 1) for (const q of [-1, 1]) for (let i = 0; i < s; i++) p.add(cut(ZAP.map(([x, z]) => [x * 0.42, -z * 0.42]), 0.12, 0.03), 'gloss', gold[1], [q * (0.66 + i * 0.26), 0, 0.5 + i * 0.42], 1 - i * 0.18, [-PI / 2, 0, -q * 0.22]);   // more of them beside it
    if (s >= 2) { p.add(ball(3), 'glow', hotc, [0, 0, -0.12], 0.34); const r = K.part('ringA').at(0, 0, -0.1); r.add(ring(0.05, TAU, 36), 'glow', arc, [0, 0, 0], 0.86); if (s === 3) { r.add(ring(0.05, TAU, 36), 'glow', '#fff08a', [0, 0, 0], 1.04, [PI / 2, 0, 0]); } }
    for (let j = 0; j < 3; j++) { const a = K.part('arc' + j); for (let i = 0; i < 3 + s; i++) { const b = i / (3 + s) * TAU + j; a.add(zig([cos(b) * 0.25, sin(b) * 0.2, 0.3], [cos(b) * 0.7, sin(b) * 0.45, lerp(1.5, 2.2, (i % 3) / 2)], i * 5 + j * 3, 0.034 + 0.005 * s, 7, 0.13), 'glow', i % 2 ? '#ffffff' : arc); } }
  },
  move(P, c, p) { P.bolt.rotation.z = 0.30 * sin(c * 9); P.bolt.scale.setScalar(1 + 0.05 * sin(c * 27)); if (P.ringA) P.ringA.rotation.set(0.5 * sin(c * 3), c * 5, 0); for (let j = 0; j < 3; j++) P['arc' + j].scale.z = Math.max(0.15, p.go == null ? 1 : p.go); }
};
export const SHOTS = { fluid: WAVE, cryogenic: FLURRY, biotic: THORN, reactive: INHIBITOR, charge: BOLT };
