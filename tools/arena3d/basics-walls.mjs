// Alpha 2.0's walls, class by class, each in its four looks (basics.mjs has how big they are and how they are asked for). In seven pieces along x (seg0..6), so that a bite takes only its own stretch.
// The battle camera looks down on them from almost straight above: what a wall is shows on its top as well as on its front.
import { PI, TAU, sin, cos, clamp, lerp, rnd, mix, ramp, wob, hot, ball, ico, cyl, cone, box, ring, chip, lump, tube, zig, sheet, xtal, lathe, coil, fire } from './basics-kit.mjs';

export const N = 7, WX = i => (i - 3) * 14.3;                             // a wall's seven pieces
const R90 = PI / 2, both = f => { f(1); f(-1); };                            // its front and its back

// how all of them give way: what has been bitten out of them, and how battered they are
export function bitten(P, p, low = 0.72) {
  const k = p.k == null ? 1 : p.k, len = (p.len || 100) / 100;
  for (let i = 0; i < N; i++) {
    const o = P['seg' + i]; if (!o) continue; let e = 0;
    for (const b of p.bites || []) { const x = (p.wx || 0) + WX(i) * len, d = Math.abs(b[0] - x) - b[2] * 0.6, w = len * 9; if (d < w) e = Math.max(e, clamp(1 - d / w, 0, 1) * clamp(b[3] == null ? 0.7 : b[3] / 20, 0, 0.92)); }
    o.scale.y = Math.max(0.06, (1 - e) * (low + (1 - low) * k)); o.rotation.z = (1 - k) * 0.16 * sin(i * 2.7 + 1); o.rotation.x = (1 - k) * 0.12 * sin(i * 1.9);
  }
}
const swell = (o, k, min = 0.001) => { if (o) { o.visible = k > 0.01; o.scale.setScalar(Math.max(min, k)); } };

export const WALLS = {
  // ------------------------------------------------ kinetic: two long bumpers held apart by springs, and what it has been hit with glowing between them
  kinetic: {
    make(K, s) {
      const paint = ['#6c34e6', '#5a28cc', '#33235f', '#241a38'][s], pale = ['#b594ff', '#b89cff', '#9a70ff', '#ffcf5a'][s], steel = (x, y) => mix('#8d92ac', '#f2f4ff', y + 0.5), dark = '#262a3d', q = s > 1 ? 'metal' : 'gloss';
      for (let i = 0; i < N; i++) {
        const p = K.part('seg' + i).at(WX(i), 0, 0), H = 24 + s * 1.6, even = i % 2 === 0;
        p.add(chip(14.2, 3, 14, 0.2), 'metal', dark, [0, 1.5, 0]);
        both(z => {
          p.add(chip(14.35, 6.4, 3.4, 0.32), q, paint, [0, 8.4, z * 6.4]); p.add(chip(14.35, 6.4, 3.4, 0.32), q, paint, [0, 16.4, z * 6.4]); p.add(box(), 'metal', dark, [0, 12.4, z * 6], [14.3, 3, 2.2]);
          p.add(chip(14.35, 4.4, 4.2, 0.34), q, (x, y) => mix(paint, pale, 0.35 + 0.5 * y / 2.2), [0, H - 0.6, z * 6.6]);                                    // the top rail, the one seen from above
          for (const x of [-3.6, 3.6]) p.add(chip(2.6, 4.9, 4.8, 0.2), 'matte', s === 3 ? '#1a1526' : '#ffffff', [x + z * 0.6, H - 0.6, z * 6.6], 1, [0, z * 0.5, 0]);   // striped, as a crash barrier is
          p.add(cyl(10), 'metal', steel, [even ? -7 : 7, 12, z * 5.4], [1.3, 24, 1.3]);
          if (s >= 1) { p.add(ball(2), 'metal', s === 3 ? '#ffcf5a' : '#dfe3f2', [0, 12.4, z * 8.6], [3.1, 3.1, 2.4]); p.add(ring(0.2, TAU, 14), 'metal', dark, [0, 12.4, z * 8], 3.3); }
          if (s >= 2) p.add(box(), 'glow', s === 3 ? '#ffd98a' : '#c08cff', [0, H - 3.4, z * 8.3], [14.3, 0.8, 0.5]);
          if (s === 3) p.add(cone(4), 'metal', '#ffcf5a', [0, H, z * 7.6], [2, 6.4, 2], [z * 0.9, 0, 0]);
        });
        const S = s ? [-3.6, 3.6] : [0], w = s ? 2.7 : 3.8;                                                                                              // the springs that take the blow, lying across it
        for (const x of S) { p.add(coil(w, w, 10.4, 3.5, s ? 0.72 : 0.95, s ? 9 : 12, s ? 5 : 6), 'metal', s === 3 ? '#ffd98a' : '#e9ecfa', [x, H - 1.6, -5.2], 1, [R90, 0, 0]); p.add(cyl(10), 'metal', '#59607e', [x, H - 1.6, 0], [w * 0.36, 11, w * 0.36], [R90, 0, 0]); }
        if (s >= 2 && even) { p.add(cyl(14, 0.8), 'metal', '#3a3f58', [0, H + 1, 0], [3.2, 4.4, 3.2]); p.add(ball(2), 'glow', s === 3 ? '#fff0c0' : '#d9b8ff', [0, H + 3.6, 0], 2.3); }
        const c = K.part('core' + i, p).at(0, 8, 0); c.add(chip(14.3, 9, 8.6, 0.3), 'glow', (x, y) => ramp(['#5a1fe0', '#a066ff', '#f6e6ff'], y / 9), [0, 4.5, 0]); const l = K.part('lamp' + i, p).at(0, 12.4, 0); both(z => l.add(box(), 'glow', '#d2a8ff', [0, 0, z * 7.3], [14.4, 2.5, 0.5]));     // what it has soaked up: rising between its rails, and running along the gap down each side K.part('burst' + i, p).at(0, H - 2, 0).add(ball(2), 'haze', '#b07aff', [0, 0, 0], [10, 8, 9]);
      }
      if (s === 3) { const p = K.part('ringA').at(0, 31, 0); p.add(ring(0.1, TAU, 40), 'metal', '#ffcf5a', [0, 0, 0], 9, [R90, 0, 0]); p.add(ring(0.05, TAU, 40), 'glow', '#d9b8ff', [0, 0, 0], 10.4, [R90, 0, 0]); for (let j = 0; j < 4; j++) p.add(cone(4), 'metal', '#ffcf5a', [cos(j * R90) * 9, 0, sin(j * R90) * 9], [1.4, 5, 1.4], [0, -j * R90, -R90]); }
    },
    move(P, c, p, D) {
      bitten(P, p); const k = clamp(p.charge || 0, 0, 1), beat = 1 + 0.10 * k * sin(c * (6 + 16 * k));
      for (let i = 0; i < N; i++) { const o = P['core' + i], b = P['burst' + i], w = beat * (1 + 0.05 * sin(c * 9 + i * 2)); o.scale.set(1, (0.5 + 1.2 * k) * w, 1); const l = P['lamp' + i], f = clamp(k * (N + 1) / 2 - Math.abs(i - 3), 0, 1); l.visible = f > 0.02; l.scale.set(1, 0.4 + 0.6 * f, 1); swell(b, (k > 0.03 ? 0.35 + 0.95 * k : 0) * w); }
      if (D.mat.glow) D.mat.glow.uniforms.uGain.value = 0.55 + 1.25 * k; if (P.ringA) { P.ringA.rotation.y = c * (0.8 + 4 * k); P.ringA.position.y = 31 + sin(c * 2) + 2 * k; }
    }
  },

  // ------------------------------------------------ fluid: ONE of its four sections, 30 across: standing water in a slim frame
  fluid: {
    make(K, s) {
      const H = 24 + s * 1.8, W = 29.6, D = 8.4 + s * 0.6, deep = [['#0b5fc8', '#1f8ef0', '#6cc6ff'], ['#0a54bc', '#1c86ea', '#62d0ff'], ['#083f9c', '#1570d8', '#4fd0f4'], ['#06246e', '#1259c8', '#3fe0f0']][s], rail = ['#e4eef8', '#e4eef8', '#9fb4cc', '#ffd98a'][s], R = rnd(21 + s);
      const b = K.part('frame'); b.add(chip(30, 3.2, D * 2 + 3, 0.3), 'metal', ['#8fa9c4', '#7f9cbc', '#46607e', '#2a3c5e'][s], [0, 1.6, 0]);
      for (const x of [-14.2, 14.2]) both(z => { b.add(cyl(10), 'metal', rail, [x, H * 0.46, z * D * 0.86], [0.85, H * 0.92, 0.85]); b.add(ball(1), 'metal', rail, [x, H * 0.93, z * D * 0.86], 1.4 + s * 0.15); });
      for (const x of [-14.2, 14.2]) b.add(cyl(8), 'metal', rail, [x, H * 0.90, 0], [0.7, D * 1.7, 0.7], [R90, 0, 0]);
      const w = K.part('water').at(0, 2.4, 0), top = (x, z) => H - 2.6 + 1.5 * sin(x * 0.42 + 0.7) * cos(z * 0.35) + 0.9 * sin(x * 0.63 * 1.7 + 2) + (s ? (1.2 + s * 0.7) * Math.max(0, cos(z / D * 1.4)) : 0);
      const body = sheet((u, v) => { const a = u * TAU, x = lerp(-W / 2, W / 2, v), cx = Math.abs(cos(a)) ** 0.5 * Math.sign(cos(a)), sy = Math.abs(sin(a)) ** 0.5 * Math.sign(sin(a)), z = cx * D, y = (sy + 1) / 2; return [x, y * top(x, z), z * (1 - 0.16 * y)]; }, 30, 16);
      w.add(body, 'water', (x, y, z) => { const k = y / H; return k > 0.965 - s * 0.015 && sin(x * 1.1 + z * 0.8) + 0.6 * sin(x * 2.7) > 0.25 ? '#f4fcff' : ramp(deep, k); });
      const c = K.part('crest', w); for (let j = 0; j < 12 + s * 5; j++) { const x = lerp(-13, 13, (j + 0.5) / (12 + s * 5)), z = lerp(-0.62, 0.62, R()) * D; c.add(ball(1), 'gloss', j % 3 ? '#ffffff' : '#cdeeff', [x, top(x, z) - 0.2, z], lerp(0.8, 1.7, R()) * (1 + s * 0.12)); }
      if (s >= 1) both(z => { const g = sheet((u, v) => { const x = lerp(-W / 2, W / 2, v), a = u * 3.6, r = 3.4 + s * 0.8 + 0.7 * sin(x * 0.5); return [x, H - 3.4 + sin(a) * r * 0.75 + 1, z * (D * 0.55 + (1 - cos(a)) * r * 0.62)]; }, 9, 18); w.add(g, 'water', (x, y) => ramp([deep[1], deep[2], '#f4fcff'], (y - H + 6) / 7)); });   // it curls over on both sides
      for (let j = 0; j < 5 + s * 2; j++) w.add(ball(1), 'glass', '#e8faff', [lerp(-12, 12, R()), lerp(3, H * 0.75, R()), (j % 2 ? 1 : -1) * D * 0.96], lerp(0.5, 1.2, R()));
      if (s >= 2) { const q = K.part('swirl', w); for (let j = 0; j < 2; j++) q.add(tube(Array.from({ length: 13 }, (_, i) => { const u = i / 12, a = u * 9 + j * PI; return [cos(a) * (3 + 6 * u), H - 5 + u * 7, sin(a) * (2.4 + 3.4 * u)]; }), 1.0, 40, 6, u => 0.5 + 0.9 * sin(u * PI)), 'gloss', (x, y) => ramp([deep[2], '#ffffff'], (y - H + 5) / 7)); }
      if (s === 3) { b.add(box(), 'glow', '#7ff0ff', [0, 3.4, 0], [29, 0.6, D * 2 + 2.2]); for (const x of [-14.2, 14.2]) both(z => b.add(cone(4), 'metal', rail, [x, H * 0.95, z * D * 0.86], [1.4, 7, 1.4])); }
    },
    move(P, c, p) { const k = p.k == null ? 1 : p.k, w = P.water; w.scale.set(1, 0.34 + 0.66 * k + 0.012 * sin(c * 2.3), 1); P.crest.position.y = 0.4 * sin(c * 3.1); if (P.swirl) P.swirl.rotation.y = c * 2.4; }
  },

  // ------------------------------------------------ thermal: a smelter; the trough along its top fills with molten metal
  thermal: {
    make(K, s) {
      const R = rnd(11 + s), iron = ['#4a4550', '#3c3843', '#5a5560', '#2a1814'][s];
      for (let i = 0; i < N; i++) {
        const p = K.part('seg' + i).at(WX(i), 0, 0), H = 23 + s * 1.4, even = i % 2 === 0;
        if (s === 3) {                                                                          // mountains
          const h = H + 5 - 2.2 * Math.abs(i - 3), g = lathe([[8.8, 0], [8.2, 3], [6.6, h * 0.45], [5, h * 0.8], [4.5, h], [3.4, h - 1.4], [2.6, h - 5]], 12); p.add(g, 'lava', (x, y, z) => hot(0.10 + 0.55 * (y / h) ** 5, 0.5 + 0.5 * wob(x, y, z, 0.4, i)), [0, 0, 0], [1, 1, 0.98]); p.add(lump(1, 0.3, 3, i, true), 'lava', hot(0.05, 0.4), [7, 3, 4 * (even ? 1 : -1)], [4.6, 4.4, 4.4]);
          for (let j = 0; j < 3; j++) p.add(cone(8), 'flame', (x, y) => fire(0.04 + 0.9 * y), [lerp(-2, 2, R()), h - 3, lerp(-2, 2, R())], [2.6, lerp(8, 14, R()), 2.6]);
          const m = K.part('melt' + i, p).at(0, h - 4, 0); m.add(cyl(14), 'glow', (x, y, z) => fire(0.02 + 0.4 * Math.hypot(x, z)), [0, 0, 0], [4.3, 1.4, 4.3]); m.o.userData.lo = h - 5; m.o.userData.hi = h - 0.3;
        } else {
          if (s === 0) { for (let r = 0; r < 4; r++) for (let b = 0; b < 2; b++) both(z => p.add(chip(1, 1, 1, 0.1), 'matte', mix('#5a2214', '#a84c2a', R()), [(b - 0.5) * 7.3 + (r % 2 ? 1.7 : -1.7) * 0.8, 2.8 + r * 5.5, z * 5.9], [6.7, 4.9, 3.6])); p.add(box(), 'matte', '#5a2a1c', [0, 9, 0], [14.2, 18, 9]); }
          else { p.add(chip(14.2, H - 3, 13, 0.1), 'metal', (x, y) => mix(iron, '#7a7482', 0.3 + y / H), [0, H / 2 - 1, 0]); both(z => { for (const x of [-5.8, 5.8]) for (const y of [2.6, 9.4, 16.4]) p.add(ball(1), 'metal', s === 2 ? '#ffc060' : '#b9b2c4', [x, y, z * 6.6], 0.95); }); }
          both(z => { p.add(chip(14.35, 4.6, 3.4, 0.28), 'metal', s === 2 ? '#c98a3a' : iron, [0, H - 0.4, z * 6]);                                                  // the trough's two iron lips
            const a = s === 0 ? !even : true; if (a) { p.add(cyl(18), 'metal', s === 2 ? '#c98a3a' : '#2f2b36', [0, 9.6, z * 7], [5.6, 2.2, 6.6], [R90, 0, 0]); p.add(cyl(18), 'glow', (x, y, z2) => fire(0.20 + 0.55 * Math.hypot(x, z2)), [0, 9.6, z * 7.6], [4.2, 1.8, 5.1], [R90, 0, 0]); if (s >= 1) for (const x of [-2, 0.2, 2.4]) p.add(box(), 'metal', '#1d1a22', [x, 9.6, z * 8.7], [0.7, 9.4, 0.7]); } });   // its glowing mouths
          if (s === 1 && even) { p.add(cyl(12, 0.8), 'metal', '#3c3843', [0, H + 3.4, 0], [3.6, 8, 3.6]); p.add(ring(0.24, TAU, 18), 'metal', '#b06a3a', [0, H + 7, 0], 3.1, [R90, 0, 0]); p.add(cone(8), 'flame', (x, y) => fire(0.04 + 0.9 * y), [0, H + 6.4, 0], [2.5, 8.5, 2.5]); }
          if (s === 2 && even) { p.add(lathe([[2.4, 0], [4.8, 1.6], [6, 6], [6.3, 9], [5.4, 9], [5, 6]], 20), 'metal', (x, y) => mix('#5a5560', '#d8a060', y / 9), [0, H - 2, 0]); p.add(cyl(18), 'glow', (x, y, z) => fire(0.02 + 0.45 * Math.hypot(x, z)), [0, H + 5.6, 0], [5.3, 1, 5.3]); p.add(cone(8), 'flame', (x, y) => fire(0.04 + 0.9 * y), [0, H + 5, 0], [2.6, 7, 2.6]); }
          if (s === 2) both(z => p.add(tube([[2, H + 1, z * 6], [2.2, H - 1, z * 8.4], [2.4, 9, z * 8.8], [2.2, 1, z * 8.6]], 1.15, 14, 6), 'glow', (x, y) => fire(0.08 + 0.4 * (1 - y / H))));   // poured over the side
          const m = K.part('melt' + i, p); m.add(chip(14.35, 4, 9, 0.12), 'glow', (x, y, z) => fire(0.10 + 0.30 * Math.abs(z) / 4.5 + 0.16 * sin(x * 0.9 + i * 2) * sin(z * 1.1)), [0, 0, 0]); for (let j = 0; j < 3; j++) m.add(ball(1), 'glow', '#fff3b8', [lerp(-5, 5, R()), 1.8, lerp(-2.6, 2.6, R())], [lerp(0.9, 1.7, R()), 0.6, lerp(0.8, 1.4, R())]);
          m.o.userData.lo = H - 7.5; m.o.userData.hi = H + 0.2;
        }
        const d = K.part('spill' + i, p); both(z => { for (let j = 0; j < 2; j++) { const x = lerp(-5, 5, R()), y0 = s === 3 ? H + 1 - 2.2 * Math.abs(i - 3) : H + 1.2, l = lerp(7, 15, R()), zz = s === 3 ? 6 : 8.1; d.add(tube([[x, y0, z * (s === 3 ? 3.5 : 5.6)], [x, y0 - 1.2, z * zz * (s === 3 ? 0.8 : 1)], [x + 0.4, y0 - l, z * (zz + (s === 3 ? 1 : 0))]], 1.1, 10, 6, u => 0.8 + 0.5 * u), 'glow', (a, y) => fire(0.05 + 0.03 * (y0 - y))); } });
      }
    },
    move(P, c, p, D) { bitten(P, p); const k = clamp(p.charge || 0, 0, 1); for (let i = 0; i < N; i++) { const o = P['melt' + i], u = o.userData; o.position.y = lerp(u.lo, u.hi, k) + 0.25 * sin(c * 2.2 + i * 1.7); const d = P['spill' + i]; d.visible = k > 0.8; } if (D.mat.glow) D.mat.glow.uniforms.uGain.value = 0.9 + 0.35 * k + 0.05 * sin(c * 7); if (D.mat.lava) D.mat.lava.userData.U.uA.value = 0.15 + 0.5 * k; }
  },

  // ------------------------------------------------ cryogenic: blocks of ice, frost on their tops
  cryogenic: {
    make(K, s) {
      const R = rnd(41 + s), blue = [['#2f9fe0', '#7fd6f7'], ['#1f86d0', '#6cd2f8'], ['#1a6fc4', '#74dcf8'], ['#0f3fa0', '#46c8f8']][s];
      for (let i = 0; i < N; i++) {
        const p = K.part('seg' + i).at(WX(i), 0, 0), h = lerp(20, 25, R()) + s * 1.2, ice = (x, y, z) => mix(blue[0], blue[1], 0.45 + 0.05 * y + 0.35 * wob(x, y, z, 0.5, i));
        if (s === 0) { p.add(chip(13.8, 11.4, 12, 0.13), 'ice', ice, [0, 5.7, 0], 1, [0, 0.06 * (R() - 0.5), 0]); for (const x of [-3.6, 3.6]) p.add(chip(6.7, h - 11, 11, 0.15), 'ice', ice, [x, 11 + (h - 11) / 2, 0], 1, [0, 0.12 * (R() - 0.5), 0.05 * (R() - 0.5)]); }
        else p.add(chip(14.2, h * 0.72, 12.5, 0.14), 'ice', ice, [0, h * 0.36, 0], 1, [0, 0.10 * (R() - 0.5), 0]);
        p.add(lump(2, 0.14, 2.6, i), 'matte', (x, y) => mix('#bfe6f6', '#ffffff', 0.6 + 0.5 * y), [lerp(-1, 1, R()), s ? h * 0.72 : h, 0], [7.4, 1.9, 5.6]); p.add(lump(1, 0.2, 2, i + 9), 'matte', '#eefaff', [lerp(-4, 4, R()), 0.5, 6.4], [4.6, 1.5, 2.6]); p.add(lump(1, 0.2, 2, i + 5), 'matte', '#eefaff', [lerp(-4, 4, R()), 0.5, -6.4], [4.6, 1.5, 2.6]);   // drifts of snow
        both(z => { for (let j = 0; j < 3 + s; j++) p.add(cone(6), 'gem', (x, y) => mix('#e8faff', '#7fd2f4', y), [lerp(-6, 6, R()), (s ? h * 0.72 : h) + 0.4, z * 5.9], [lerp(0.7, 1.2, R()), lerp(5, 10, R()), lerp(0.7, 1.2, R())], [PI, 0, 0]); });   // icicles off its lip
        if (s >= 1) for (let j = 0; j < 3 + s; j++) { const big = j === 0, x = big ? 0 : lerp(-6, 6, R()), z = big ? 0 : lerp(-4.4, 4.4, R()); p.add(xtal(6, 0.62), 'gem', (a, y) => ramp([blue[0], blue[1], '#f2fdff'], y), [x, h * 0.62, z], big ? [3.9, 17 + s * 2.6 - (s === 3 ? Math.abs(i - 3) * 1.6 : 0), 3.9] : [lerp(1.6, 2.6, R()), lerp(9, 14, R()), lerp(1.6, 2.6, R())], [z * 0.09, R() * 3, -x * 0.075]); }
        if (s >= 2) for (let j = 0; j < 2; j++) p.add(ball(2), 'haze', '#e6f8ff', [lerp(-5, 5, R()), lerp(16, 26, R()), (j ? 1 : -1) * 6], [7, 4, 4.6]);
        if (s === 3) { p.add(xtal(6, 0.5), 'glow', '#e8ffff', [0, h * 0.5, 0], [1.5, 24, 1.5]); both(z => p.add(chip(14.4, 2.4, 2, 0.3), 'metal', '#dff2ff', [0, 3, z * 7])); }
      }
      if (s >= 2) { const p = K.part('snow').at(0, 22, 0), n = 26 + s * 8; for (let j = 0; j < n; j++) p.add(ico(0), 'glow', '#ffffff', [lerp(-48, 48, R()), lerp(-10, 14, R()), lerp(-9, 9, R())], lerp(0.35, 0.75, R())); }
    },
    move(P, c, p) { bitten(P, p); if (P.snow) { P.snow.position.x = 2.4 * sin(c * 1.4); P.snow.position.y = 22 + 1.6 * sin(c * 2.1); P.snow.position.z = 2 * cos(c * 1.7); } }
  },

  // ------------------------------------------------ reactive: acid behind glass, in metal it has long been eating at
  reactive: {
    make(K, s) {
      const R = rnd(61 + s), rust = s < 2 ? ['#5a3420', '#b8703a'] : s === 2 ? ['#2f3a34', '#6f8a6a'] : ['#1d1a2c', '#5a5478'], metal = (x, y, z) => mix(rust[0], rust[1], 0.42 + 0.6 * wob(x, y, z, 0.6, 3)), goo = [['#4f8a06', '#a3dc12', '#e4ff6a'], ['#3f8a06', '#98e010', '#ecff7a'], ['#2f8a10', '#7cf01a', '#e8ff8a'], ['#1fa01a', '#9cff1a', '#fbffb0']][s];
      for (let i = 0; i < N; i++) {
        const p = K.part('seg' + i).at(WX(i), 0, 0), H = 24 + s * 1.4, q = s === 0 ? 'matte' : 'metal';
        p.add(chip(14.3, 5, 13.4, 0.16), q, metal, [0, 2.5, 0]);
        p.add(cyl(20), 'glass', '#e6ffc0', [0, H * 0.52, 0], [6.5, H * 0.78, 6.5]); p.add(cyl(20), 'glow', (x, y) => ramp(goo, 0.45 + 0.5 * y), [0, H * 0.46, 0], [5.6, H * 0.66, 5.6]);
        p.add(cyl(18), 'glow', (x, y, z) => ramp([goo[2], goo[1]], Math.hypot(x, z)), [0, H * 0.80, 0], [5.7, 0.8, 5.7]);                                                  // open at the top: a pool of it, seen from above
        p.add(ring(0.17, TAU, 20), q, metal, [0, H * 0.93, 0], [6.7, 6.7, 9], [R90, 0, 0]); p.add(ring(0.13, TAU, 20), q, metal, [0, H * 0.5, 0], [6.7, 6.7, 7], [R90, 0, 0]);
        for (const x of [-7.1]) both(z => { p.add(chip(2.6, H * 0.96, 2.6, 0.2), q, metal, [x, H * 0.48, z * 5.6]); p.add(ball(0), 'metal', s > 1 ? '#c8d0a0' : '#c89058', [x, H * 0.9, z * 7], 0.9); });
        const y = H * 0.9; both(z => { if (s || z > 0) p.add(tube([[-7.2, y - 2, z * 5.2], [-3, y + 2, z * 6.8], [3, y + 2, z * 6.8], [7.2, y - 2, z * 5.2]], 1.25, 9, 6), 'metal', s === 3 ? '#8f86c0' : '#7f9a5a'); });                    // pipes from tank to tank
        for (let j = 0; j < 5; j++) p.add(ball(0), 'glow', '#fbffc0', [lerp(-3, 3, R()), lerp(7, H * 0.7, R()), 5.4 * (j % 2 ? 1 : -1)], lerp(0.5, 1.1, R()));
        for (let j = 0; j < 2 + s; j++) { const a = R() * TAU, l = lerp(5, 13, R()), x = cos(a) * 6.9, z = sin(a) * 6.9; p.add(ball(0), 'gloss', goo[1], [x, H * 0.92, z], [2, 1.5, 2]); p.add(ball(0), 'gloss', goo[1], [x, H * 0.92 - l / 2, z * 1.04], [0.95, l / 2, 0.95]); p.add(ball(0), 'gloss', goo[2], [x, H * 0.92 - l, z * 1.04], [1.35, 1.7, 1.35]); }   // running over
        both(z => p.add(ball(0), 'gloss', goo[1], [lerp(-3, 3, R()), 0.4, z * 7.2], [4.4, 0.9, 3]));
        if (s >= 2 && i % 2) both(z => { p.add(cyl(3), 'matte', '#ffd21f', [0, 9.6, z * 7.2], [4.4, 0.7, 4.4], [R90, z > 0 ? PI : 0, 0]); p.add(ball(0), 'matte', '#1c2128', [0, 9.4, z * 7.6], [1.1, 1.5, 0.5]); });
        if (s >= 1 && i % 2 === 0) { p.add(ring(0.16, TAU, 18), 'metal', s === 3 ? '#ffcf5a' : '#c8402a', [7.1, H * 0.7, 8], 2.4); for (let j = 0; j < 2; j++) p.add(box(), 'metal', '#c8402a', [7.1, H * 0.7, 8], [4.6, 0.6, 0.6], [0, 0, j * R90]); }
        if (s === 3) { p.add(ball(2), 'haze', '#c8ff4a', [0, H + 3, 0], [6, 5, 6]); for (let j = 0; j < 3; j++) { const a = j / 3 * TAU + i; p.add(xtal(5, 0.55), 'gem', (x, y2) => ramp(['#3f8a06', '#b8ff2a', '#fbffd0'], y2), [cos(a) * 6.8, H * 0.92, sin(a) * 6.8], [1.5, 8, 1.5], [sin(a) * 0.4, 0, -cos(a) * 0.4]); } }
      }
      const b = K.part('bubbles').at(0, 0, 0); for (let i = 0; i < N; i++) for (let j = 0; j < 3; j++) b.add(ball(0), 'glass', '#f6ffc8', [WX(i) + lerp(-3.4, 3.4, R()), (24 + s * 1.4) * 0.83, lerp(-3.4, 3.4, R())], lerp(0.9, 1.8, R()));
    },
    move(P, c, p) { bitten(P, p); P.bubbles.position.y = 0.5 * sin(c * 3.1); P.bubbles.visible = !(p.bites && p.bites.length) && (p.k == null || p.k > 0.6); }
  },

  // ------------------------------------------------ charge: a long copper winding between porcelain insulators; linked, it is alive from end to end
  charge: {
    make(K, s) {
      const R = rnd(51 + s), cop = (x, y) => mix('#a4501f', '#ffb27a', 0.5 + 0.5 * y), gold = (x, y) => mix('#c98a10', '#ffe58a', 0.5 + 0.5 * y), wire = s === 3 ? gold : cop, bolt = ['#fff2a0', '#fff2a0', '#c8f6ff', '#c8f6ff'][s], H = 22 + s * 1.4;
      for (let i = 0; i < N; i++) {
        const p = K.part('seg' + i).at(WX(i), 0, 0), post = i % 2 === 0;
        p.add(chip(14.3, 4, 12.6, 0.2), 'metal', ['#4a4f60', '#3b4250', '#2f3a5a', '#1c2446'][s], [0, 2, 0]); both(z => p.add(box(), 'glow', s > 1 ? '#7fe4ff' : '#ffc91f', [0, 2.6, z * 6.4], [14.3, 0.8, 0.3]));
        if (post) {                                                                             // a porcelain insulator, ribbed, with a copper cap
          const rib = []; for (let j = 0; j < 5; j++) rib.push([3, 4 + j * (H - 8) / 5], [5.4 - j * 0.28, 5 + j * (H - 8) / 5], [5.2 - j * 0.28, 5.9 + j * (H - 8) / 5], [2.8, 6.6 + j * (H - 8) / 5]); p.add(lathe([[3, 2.5], ...rib, [2.6, H - 3]], 22), 'gloss', s === 1 ? '#f0e6d2' : s === 0 ? '#fbf4e6' : '#e8f0ff');
          if (s < 2) p.add(ball(2), 'metal', wire, [0, H + 0.6, 0], [4.2 + s * 0.5, 3.7 + s * 0.4, 4.2 + s * 0.5]); else { p.add(ring(0.3, TAU, 30), 'metal', wire, [0, H + 1.4, 0], [5.6 + (s === 3) * 0.6, 5.6 + (s === 3) * 0.6, 7], [R90, 0, 0]); p.add(ball(2), 'metal', '#f4f7ff', [0, H + 1.8, 0], [3.4, 2.6, 3.4]); }
          if (s === 3) { p.add(cone(6), 'metal', '#ffe58a', [0, H + 3, 0], [1.3, 8, 1.3]); p.add(ball(2), 'glow', '#e8fbff', [0, H + 11, 0], 1.5); }
        } else {                                                                               // and the winding between two of them, lying along the wall
          const n = 6 + s, r = 5.4 + s * 0.35; for (let j = 0; j < n; j++) p.add(ring(0.17, TAU, 22), 'metal', wire, [lerp(-7.6, 7.6, (j + 0.5) / n), 13.4 + s * 0.5, 0], r, [0, R90, 0]); p.add(cyl(14), 'matte', ['#5a3a24', '#4a3a34', '#28304a', '#1a2040'][s], [0, 13.4 + s * 0.5, 0], [r * 0.82, 20, r * 0.82], [0, 0, R90]);
          both(z => p.add(chip(3, 9, 2.4, 0.2), 'metal', '#59607e', [0, 6, z * 3.6])); if (s >= 1) p.add(box(), 'glow', bolt, [0, 13.4 + s * 0.5 + r * 0.9, 0], [16, 0.6, 1.4]);
        }
        if (!post) for (let j = 0; j < 3; j++) { K.part('arc' + j + '_' + i, p).add(zig([-14.3, H + 1, 0], [14.3, H + 1, 0], i * 9 + j * 5, 0.42, 9, 0.05), 'glow', j ? bolt : '#ffffff'); const L = K.part('link' + j + '_' + i, p); for (let q = 0; q < 2 + s; q++) L.add(zig([-14.3, H + lerp(-4, 3, R()), lerp(-4, 4, R())], [14.3, H + lerp(-4, 3, R()), lerp(-4, 4, R())], i * 7 + j * 11 + q * 3, 0.62, 9, 0.09), 'glow', q % 2 ? '#ffffff' : s > 1 ? '#7fe4ff' : '#ffe14a'); }
      }
      for (let j = 0; j < 3; j++) { const L = K.part('link' + j + '_e'); for (const x of [-1, 1]) for (let q = 0; q < 3 + s; q++) { const a = q / (3 + s) * TAU + j; L.add(zig([x * 43, H + 1, 0], [x * lerp(50, 57, R()), H * 0.6 + sin(a) * 13, cos(a) * 11], j * 13 + q * 5 + x, 0.6, 7, 0.14), 'glow', q % 2 ? '#ffffff' : s > 1 ? '#7fe4ff' : '#ffe14a'); } }
      const e = K.part('ends'); for (const x of [-1, 1]) e.add(ball(2), 'aura', s > 1 ? '#7fe4ff' : '#ffd84a', [x * 46, H * 0.75, 0], [15, 16, 14]);
    },
    move(P, c, p) { bitten(P, p); const k = clamp(p.link || 0, 0, 1), f = Math.floor(c * 17); for (const n in P) if (n.startsWith('link')) P[n].visible = k > 0.02 && (f + (n.charCodeAt(6) || 0)) % 3 === +n[4] && (k > 0.6 || f % 2 === 0); P.ends.visible = k > 0.02; if (k) for (const m of P.ends.children) if (m.material.uniforms) m.material.uniforms.uOp.value = 0.5 * k * (0.8 + 0.2 * sin(c * 31)); }
  }
};
