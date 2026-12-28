// Alpha 2.0's traps: flat on the floor, waiting, about 25 out from their middle; shut (pose.shut) they stand about 12 round whatever stepped in. Feet at 0.
import { PI, TAU, sin, cos, clamp, lerp, rnd, mix, ramp, wob, hot, ball, ico, cyl, cone, box, ring, chip, lump, tube, zig, sheet, geo, xtal, lathe, cut, coil, skew, round, fire } from './basics-kit.mjs';
import { SphereGeometry } from 'three';
const R90 = PI / 2, sm = (a, b, x) => { const t = clamp((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
// n jaws round a middle, each hinged on the floor, R out from it: lying open (open: how far over, radians) they point outward, shut they stand up and lean in over what is caught.
// make(j, i) builds one standing up from its hinge at 0, its outside facing +z
const jaws = (K, n, R, y, open, shut, make, turn = 0, tag = '') => { for (let i = 0; i < n; i++) { const a = turn + i / n * TAU, h = K.part('hinge' + tag + i).at(sin(a) * R, y, cos(a) * R); h.o.rotation.y = a; const j = K.part('jaw' + tag + i, h); j.o.userData.open = open; j.o.userData.shut = shut; make(j, i); } };
const snap = (P, c, p, tag = '', k = p.shut || 0, w = p.chew || 0) => { for (let i = 0; i < 16; i++) { const j = P['jaw' + tag + i]; if (!j) break; const u = j.userData; j.rotation.x = lerp(u.open, u.shut, k) + (1 - k) * 0.05 * sin(c * 2.2 + i * 1.7) + k * (0.03 * sin(c * 9 + i) + w * 0.34 * sin(w * PI)); } };

export const TRAPS = {
  // ------------------------------------------------ kinetic: a plate on a great spring. shut: pressed down; pose.fling: the spring let go
  kinetic: {
    make(K, s) {
      const paint = ['#8f5bff', '#7a48f0', '#46327e', '#2a2140'][s], lit = ['#f2e8ff', '#e2ccff', '#c08cff', '#ffe08a'][s], b = K.part('base'), dark = '#2a2e42', trim = s === 3 ? '#ffcf5a' : '#c4c9de';
      b.add(cyl(8, 0.93), 'metal', dark, [0, 1, 0], [17, 2, 17], [0, PI / 8, 0]); b.add(ring(0.07, TAU, 40), 'metal', trim, [0, 2, 0], 15, [R90, 0, 0]);
      round(4, 18.4, (x, z, a) => { b.add(chip(8.4, 2.6, 8.4, 0.3), 'gloss', paint, [x, 1.3, z], 1, [0, a, 0]); for (const q of [-2, 1.4]) b.add(chip(8.5, 0.5, 1.5, 0.2), 'matte', s === 3 ? '#ffcf5a' : '#ffffff', [x + sin(a) * q, 2.6, z + cos(a) * q], 1, [0, a + 0.5, 0]); }, PI / 4);
      if (s >= 1) round(4, 13.4, (x, z) => b.add(cyl(12), 'metal', '#59607e', [x, 3.4, z], [2.1, 5, 2.1]));
      K.part('spring').at(0, 2, 0).add(coil(13, 9.4, 10, 3.2, 1.05 + s * 0.08, 18, 7), 'metal', s === 3 ? '#ffd98a' : '#e6e9f8');
      const p = K.part('plate').at(0, 11, 0); p.add(cyl(28, 0.94), s > 1 ? 'metal' : 'gloss', paint, [0, 0, 0], [10.6, 2.2, 10.6]); p.add(ring(0.12, TAU, 36), 'metal', trim, [0, 0.7, 0], 10.2, [R90, 0, 0]);
      for (let i = 0; i < 2 + (s > 1); i++) { const z = 3.6 - i * 3.6 + (s > 1 ? 1.4 : 0); for (const q of [-1, 1]) p.add(chip(6.6, 0.9, 2, 0.3), 'glow', lit, [q * 2.3, 1.2, z], 1, [0, -q * 0.75, 0]); }                     // arrows: this way out
      if (s >= 1) round(4, 13.4, (x, z) => { p.add(cyl(10), 'metal', trim, [x, -5, z], [1.1, 10, 1.1]); p.add(ball(1), 'metal', trim, [x, 0.6, z], 2); p.add(chip(4.2, 1.6, 2.6, 0.3), 'metal', dark, [x * 0.86, 0, z * 0.86], 1, [0, Math.atan2(x, z) + R90, 0]); });
      if (s >= 2) { p.add(ring(0.05, TAU, 40), 'glow', lit, [0, 1.3, 0], 8.6, [R90, 0, 0]); b.add(ring(0.05, TAU, 40), 'glow', lit, [0, 2.2, 0], 16.4, [R90, 0, 0]); } if (s === 3) { round(8, 16, (x, z, a) => b.add(cone(4), 'metal', '#ffcf5a', [x, 1.4, z], [1.4, 6, 1.4], [0.9 * cos(a), 0, -0.9 * sin(a)])); p.add(ball(2), 'aura', '#b07aff', [0, 0, 0], [15, 7, 15]); }
    },
    move(P, c, p) { const k = p.shut || 0, f = clamp(p.fling || 0, 0, 1), h = lerp(lerp(8.4 + 0.35 * sin(c * 2.4), 2.6 + 0.2 * sin(c * 31) * k, k), 23, f); P.spring.scale.set(1 - 0.10 * f, h / 10, 1 - 0.10 * f); P.plate.position.y = 2 + h; P.plate.rotation.set(0.05 * sin(c * 1.7) * (1 - k), 0, 0.05 * sin(c * 2.1) * (1 - k)); }
  },

  // ------------------------------------------------ fluid: a whirlpool. shut: it spins up round what it holds
  fluid: {
    make(K, s) {
      const deep = [['#062f7a', '#1f8ef0', '#a8e6ff'], ['#052a70', '#1a84ea', '#9ce8ff'], ['#041f58', '#1468d4', '#84ecff'], ['#02123c', '#0f4cc0', '#66f4f0']][s], arms = 3 + (s > 1), R = 19 + s * 0.8, w = K.part('pool'), h = (r, a) => { const u = r / R; return 0.5 + 5.2 * sm(0.12, 0.72, u) * (1 - sm(0.80, 1, u)) + 0.7 * sin(a * arms + 7 * Math.log(0.12 + u)) * sm(0.1, 0.5, u) * (1 - sm(0.86, 1, u)); };
      w.add(sheet((u, v) => { const a = v * TAU, r = R * (1 + 0.04 * sin(a * 5)) * u; return [cos(a) * r, Math.max(0.15, h(R * u, a)), -sin(a) * r]; }, 22, 60), 'water', (x, y, z) => { const r = Math.hypot(x, z) / R, a = Math.atan2(-z, x), q = sin(a * arms + 7 * Math.log(0.12 + r)); return q > 0.80 - 0.05 * s && r > 0.14 && r < 0.97 ? '#ffffff' : ramp(deep, r * 1.05 + 0.12 * q); });
      w.add(ball(2), 'gloss', '#02122e', [0, 0.4, 0], [3, 0.5, 3]);
      const R0 = rnd(7 + s); for (let j = 0; j < 22 + s * 5; j++) { const u = lerp(0.35, 0.98, R0()), a = -(7 * Math.log(0.12 + u)) / arms + (j % arms) / arms * TAU + R90 / arms; w.add(ball(1), 'gloss', j % 3 ? '#ffffff' : '#c8efff', [cos(a) * R * u, h(R * u, a) + 0.3, -sin(a) * R * u], lerp(0.7, 1.5, R0())); }
      const t = K.part('twist'); for (let q = 0; q < 4 + s; q++) t.add(sheet((u, v) => { const a = q / (4 + s) * TAU + u * 3.3, r = lerp(14.5, 11.5, u) - 1.2 * v * sin(u * PI), y = u * (17 + s * 1.5); return [cos(a) * r, y + v * 6.2 * sin(u * PI) ** 0.6, -sin(a) * r]; }, 20, 5), 'water', (x, y) => ramp([deep[1], deep[2], '#ffffff'], y / 22)); for (let j = 0; j < 14; j++) { const a = j * 2.4; t.add(ball(1), 'gloss', '#ffffff', [cos(a) * 12.4, 17 + 3 * sin(j * 3), sin(a) * 12.4], 1.1); }
      if (s >= 2) { const f = K.part('rim'); f.add(ring(0.045, TAU, 50), 'metal', s === 3 ? '#ffd98a' : '#a8c4e0', [0, 1, 0], R + 1.6, [R90, 0, 0]); round(8, R + 1.6, (x, z, a) => f.add(s === 3 ? cone(4) : ball(1), 'metal', s === 3 ? '#ffd98a' : '#dfeefc', [x, 1, z], s === 3 ? [1.5, 5, 1.5] : 1.6, s === 3 ? [0.8 * cos(a), 0, -0.8 * sin(a)] : [0, 0, 0])); if (s === 3) f.add(ball(2), 'glow', '#7ffff0', [0, 0.7, 0], [2.2, 0.7, 2.2]); }
    },
    move(P, c, p, D) { const k = p.shut || 0; P.pool.rotation.y = D.turn = (D.turn || 0) + (D.was == null ? 0 : clamp(c - D.was, 0, 0.1)) * (1.6 + 7 * k); D.was = c; P.pool.scale.set(1 - 0.16 * k, 1 + 0.35 * k + 0.05 * sin(c * 3), 1 - 0.16 * k); P.twist.visible = k > 0.02; P.twist.scale.set(1.15 - 0.15 * k, Math.max(0.02, k), 1.15 - 0.15 * k); P.twist.rotation.y = P.pool.rotation.y * 1.4; }
  },

  // ------------------------------------------------ thermal: a vent in the ground. shut: it erupts
  thermal: {
    make(K, s) {
      const b = K.part('base'), R = rnd(17 + s), H = 5 + s * 0.7, big = 17 + s; b.add(skew(lathe([[big, 0], [big * 0.93, 1.2], [big * 0.72, H * 0.62], [11, H], [9.8, H * 0.96], [9, H * 0.5], [8.6, 0.6]], 36), (x, y, z) => { const a = Math.atan2(x, z), k = 1 + 0.10 * sin(a * 5 + s) + 0.06 * sin(a * 9); return [x * k, y * (1 + 0.16 * sin(a * 4 + 1)), z * k]; }), 'lava', (x, y, z) => hot(0.55 * sm(0.55, 1, y / H) * (Math.hypot(x, z) < 13 ? 1 : 0) + 0.04, 0.12 + 0.3 * wob(x, y, z, 0.4, s)));
      round(9 + s, big * 0.92, (x, z, a, i) => b.add(lump(1, 0.3, 3, i, true), 'lava', hot(0.02, 0.05 + 0.4 * R()), [x, 0.8, z], [lerp(1.8, 3.4, R()), lerp(1.4, 2.8, R()), lerp(1.8, 3.2, R())], [0, a, 0]));
      if (s >= 1) round(5 + s, 11.6, (x, z, a, i) => b.add(cone(5), 'lava', (x2, y) => hot(0.7 * y ** 3, 0.3), [x, H * 0.7, z], [1.9, 5 + s * 1.3 + (i % 2) * 1.6, 1.9], [0.42 * cos(a), 0, -0.42 * sin(a)]));                                                    // fangs of rock round its mouth
      const q = K.part('pool').at(0, 2, 0); q.add(cyl(26), 'glow', (x, y, z) => fire(0.02 + 0.62 * Math.hypot(x, z) + 0.10 * sin(x * 7 + z * 5)), [0, 0, 0], [9.3, 1, 9.3]); round(6, 5.4, (x, z, a, i) => q.add(ball(1), 'glow', fire(0.04 + 0.08 * (i % 3)), [x, 0.5, z], [lerp(1, 2, R()), 0.7, lerp(1, 2, R())]));
      round(5, 6, (x, z, a, i) => q.add(cone(8), 'flame', (x2, y) => fire(0.05 + 0.88 * y), [x, 0.2, z], [1.8, 5 + (i % 2) * 2 + s, 1.8]));
      const e = K.part('erupt').at(0, 2, 0); round(9, 8.4, (x, z, a, i) => { e.add(cone(8), 'flame', (x2, y) => fire(0.02 + 0.85 * y), [x, 0, z], [3, 17 + (i % 3) * 3 + s, 3], [0.16 * cos(a), 0, -0.16 * sin(a)]); e.add(tube([[x * 0.9, 0, z * 0.9], [x * 1.05, 11 + (i % 3) * 2, z * 1.05], [x * 1.55, 14 + (i % 3) * 2, z * 1.55], [x * 1.9, 7, z * 1.9]], 1.15, 14, 6, u => 1.25 - 0.7 * u), 'glow', (x2, y) => fire(0.05 + 0.35 * Math.hypot(x2, z) / 20)); });
      for (let i = 0; i < 12 + s * 3; i++) { const a = i * 2.4, r = lerp(7, 17, R()); e.add(lump(1, 0.25, 3, i, true), i % 2 ? 'glow' : 'lava', i % 2 ? fire(0.2 + 0.2 * R()) : hot(0.5, 0.4), [cos(a) * r, lerp(9, 22, R()), sin(a) * r], lerp(0.8, 1.7, R())); }
      if (s === 3) round(7, 19, (x, z, a, i) => { b.add(cone(5), 'lava', (x2, y) => hot(0.9 * y ** 2, 0.2), [x, 0.4, z], [2.4, 11 + (i % 2) * 4, 2.4], [0.5 * cos(a), 0, -0.5 * sin(a)]); }, 0.25);     // and a crown of peaks round it all
    },
    move(P, c, p, D) { const k = p.shut || 0; P.pool.position.y = 2 + 0.3 * sin(c * 2.6) + 1.2 * k; P.pool.rotation.y = c * 0.5; P.erupt.visible = k > 0.03; P.erupt.scale.set(0.7 + 0.3 * k, Math.max(0.03, k * (1 + 0.10 * sin(c * 13))), 0.7 + 0.3 * k); P.erupt.rotation.y = c * 0.9; if (D.mat.lava) D.mat.lava.userData.U.uA.value = 0.4 + 0.6 * k; }
  },

  // ------------------------------------------------ cryogenic: a freezing plate. shut: clear ice closes round what stands on it
  cryogenic: {
    make(K, s) {
      const b = K.part('base'), steel = ['#b8cfe0', '#a4c0d8', '#5f7fa8', '#2c4a80'][s], lit = ['#bff2ff', '#a4f0ff', '#8af0ff', '#d8ffff'][s];
      b.add(cyl(6, 0.93), 'metal', steel, [0, 1, 0], [19, 2, 19]); b.add(cyl(6, 0.95), 'ice', '#7fd6f7', [0, 2.3, 0], [15.6, 1.2, 15.6]);
      for (let i = 0; i < 3; i++) b.add(ring(0.07, TAU, 6), 'metal', '#eaf6ff', [0, 2.2, 0], 17.6 - i * 0.1, [R90, 0, 0]);
      for (let i = 0; i < 6; i++) { const a = i / 6 * TAU, d = r => [sin(a) * r, 3, cos(a) * r]; b.add(box(), 'glow', lit, d(6.6), [1.3, 0.5, 12.6], [0, a, 0]); for (const q of [-1, 1]) for (const r of [6, 9.6]) { const e = a + q * 0.85, m = d(r); b.add(box(), 'glow', lit, [m[0] + sin(e) * 1.7, 3, m[2] + cos(e) * 1.7], [0.95, 0.5, 3.8], [0, e, 0]); } }   // a snowflake, lit up
      round(6, 17.6, (x, z, a, i) => { b.add(cyl(10), 'metal', '#dfeefa', [x, 2.4, z], [2.3, 3, 2.3]); b.add(lump(1, 0.2, 3, i), 'matte', '#f4fcff', [x, 3.9, z], [2.6, 1.2, 2.6]); if (s) for (let j = 0; j < 1 + s; j++) { const e = a + (j - s / 2) * 0.42; b.add(xtal(6, 0.6), 'gem', (x2, y) => ramp(['#2a8fdc', '#8fe2ff', '#ffffff'], y), [sin(e) * 18, 1.5, cos(e) * 18], [1.7, 5.5 + s * 1.2 + (j % 2) * 2, 1.7], [0.5 * cos(e), 0, -0.5 * sin(e)]); } }, PI / 6);
      jaws(K, 6, 13.5, 1.6, 1.32, -0.20, (j, i) => { j.add(xtal(6, 0.7), 'gem', (x, y) => ramp(['#2a93e0', '#86dcfa', '#f4feff'], y), [0, -0.5, 0], [3, 16 + s, 2.6]); j.add(xtal(5, 0.6), 'gem', (x, y) => ramp(['#4ab0ee', '#c8f4ff'], y), [3, -0.5, 0.6], [1.9, 10 + s, 1.8], [0, 0, -0.18]); }, PI / 6);
      const k = K.part('block'); k.add(chip(21, 23 + s, 21, 0.14), 'glass', '#a8e6ff', [0, 11.5 + s / 2, 0], 1, [0, 0.35, 0]); k.add(lump(2, 0.14, 2.6, s), 'matte', '#ffffff', [0, 23 + s, 0], [9.5, 1.4, 9.5]); round(5, 10, (x, z, a, i) => k.add(xtal(5, 0.6), 'gem', '#d2f6ff', [x, 0, z], [1.7, 8 + (i % 2) * 5, 1.7], [0.14 * cos(a), a, -0.14 * sin(a)]), 0.3);
      if (s >= 2) round(5, 8, (x, z, a, i) => b.add(ball(2), 'haze', '#dff6ff', [x * 1.4, 3.5, z * 1.4], [6, 2.6, 6])); if (s === 3) { b.add(ring(0.05, TAU, 50), 'glow', '#eaffff', [0, 3, 0], 21.5, [R90, 0, 0]); b.add(ball(2), 'aura', '#7fe8ff', [0, 3, 0], [23, 10, 23]); }
    },
    move(P, c, p) { const k = p.shut || 0; snap(P, 0, { shut: k }); P.block.visible = k > 0.04; const g = sm(0.15, 1, k); P.block.scale.set(0.55 + 0.45 * g, Math.max(0.02, g), 0.55 + 0.45 * g); if (p.chew) P.block.rotation.z = 0.06 * sin(c * 40) * p.chew; else P.block.rotation.z = 0; }
  },

  // ------------------------------------------------ biotic: a Venus flytrap, bigger and with more heads the more it has eaten (pose.grow)
  biotic: {
    make(K, s) {
      const leaf = ['#6cd04e', '#48b84a', '#2f9c46', '#1f8a52'][s], pale = '#d8ff9a', inn = ['#ff5f8a', '#ff3f74', '#e81c50', '#c80f7a'][s], b = K.part('base'), tooth = s === 3 ? '#ffd86a' : '#f6ffd8';
      const blade = (p, a, r, l, w, y, col) => p.add(sheet((u, v) => { const x = (v - 0.5) * 2 * w * sin(Math.min(1, u * 1.08) * PI) ** 0.7, z = r + l * u; return [x * cos(a) + z * sin(a), y + 1.1 * sin(u * PI) - 0.6 * u + 0.5 * Math.abs(v - 0.5) * 2, -x * sin(a) + z * cos(a)]; }, 8, 4), 'gloss', (x, y2, z) => mix(col, pale, 0.12 + 0.55 * (1 - Math.min(1, Math.hypot(x, z) / 26))));
      for (let i = 0; i < 9 + s; i++) blade(b, i / (9 + s) * TAU + 0.2, 4, 15.5 + (i % 2) * 4, 3.6 + (i % 2), 0.4 + (i % 3) * 0.35, i % 2 ? leaf : mix(leaf, '#1f6a2a', 0.35)); b.add(ball(2), 'gloss', leaf, [0, 1.4, 0], [4.6, 2.2, 4.6]);
      const head = (host, R, tag, nt, y0) => jawsIn(K, host, tag, y0, 1.08, 0.13, j => {
        const lobe = (z, k) => sheet((u, v) => { const a = lerp(0.05, PI - 0.05, u), r = v * R * k * (1 + 0.05 * sin(a * 2 - R90)); return [cos(a) * r, sin(a) * r * 0.98, z * R / 13 + R * 0.28 * sin(v * PI * 0.70)]; }, 20, 7);
        j.add(lobe(0.7, 1), 'gloss', (x, y) => mix(leaf, pale, Math.hypot(x, y) / R * 0.6)); j.add(lobe(-0.25, 0.975), 'gloss', (x, y) => { const d = Math.hypot(x, y) / R; return d > 0.90 ? '#ffe9a8' : mix(inn, d < 0.55 ? '#6a0628' : '#ff9ab0', d < 0.55 ? 0.6 * (1 - d / 0.55) : 0.5 * (d - 0.55) / 0.35); });
        for (let i = 0; i < nt; i++) { const a = (i + 0.5) / nt * (PI - 0.16) + 0.08, L = R * (0.46 + (i % 2) * 0.07), q = r => [cos(a) * r, sin(a) * r * 0.98]; j.add(tube([[...q(R * 0.96), R * 0.19], [...q(R + L * 0.55), R * 0.16], [...q(R + L), -R * 0.10]], R * 0.075, 8, 5, u => 1.25 - 1.05 * u), s === 3 ? 'metal' : 'gloss', tooth); }
        for (let i = 0; i < 3; i++) j.add(cone(5), 'gloss', '#fff0f6', [(i - 1) * R * 0.3, R * (0.42 + (i === 1 ? 0.18 : 0)), R * 0.17], [R * 0.035, R * 0.22, R * 0.035], [-R90, 0, 0]);
        if (s >= 2) for (let i = 0; i < 5; i++) j.add(ball(1), 'glow', s === 3 ? '#fff0a0' : '#ffb0e0', [(i - 2) * R * 0.26, R * (0.70 - Math.abs(i - 2) * 0.13), R * 0.2], R * 0.05);
      });
      head(null, 13 + s * 0.7, '', 9 + s, 5.2); b.add(tube([[0, 0, 0], [0, 3, 0], [0, 5.6, 0]], 2.8, 6, 10), 'gloss', leaf);
      const more = [[15.5, 0.6], [-14.5, 2.5], [12, -2.2], [-15, -0.75], [3, 3.1]]; more.slice(0, 3 + (s > 1) + (s > 2)).forEach(([r, a], i) => {   // the heads it grows
        const x = sin(a) * Math.abs(r), z = cos(a) * Math.abs(r), g = K.part('more' + i); g.add(tube([[0, 1, 0], [x * 0.5, 7, z * 0.5], [x * 0.95, 5.4, z * 0.95]], 1.3, 14, 7), 'gloss', leaf); const h = K.part('mh' + i, g).at(x, 5, z); h.o.rotation.y = a + 0.6; head(h, 6.4, 'm' + i + '_', 6, 0);
      });
      const f = K.part('leaves'); for (let i = 0; i < 8; i++) blade(f, i / 8 * TAU + 0.55, 8, 16.5, 4.4, 0.9, mix(leaf, '#17602c', 0.25 + 0.3 * (i % 2)));
      if (s >= 1) round(2 + s, 17, (x, z, a, i) => { for (let j = 0; j < 5; j++) b.add(ball(1), 'gloss', s === 3 ? '#ffd24a' : i % 2 ? '#ffffff' : '#ffb0d0', [x + cos(j / 5 * TAU) * 1.7, 3.2, z + sin(j / 5 * TAU) * 1.7], [1.4, 0.8, 1.4]); b.add(ball(1), 'glow', '#fff0a0', [x, 3.8, z], 1.1); }, 0.9); if (s === 3) b.add(ball(2), 'aura', '#c8ff8a', [0, 4, 0], [22, 11, 22]);
    },
    move(P, c, p) { const g = clamp(p.grow || 0, 0, 1), n = ['more0', 'more1', 'more2', 'more3', 'more4'].filter(k => P[k]).length; snap(P, c, p); for (let i = 0; i < n; i++) { const o = P['more' + i], k = sm(i / n * 0.85, i / n * 0.85 + 0.3, g); o.visible = k > 0.01; o.scale.setScalar(Math.max(0.01, k)); o.rotation.y = 0.06 * sin(c * 1.4 + i * 2); snap(P, c + i, p, 'm' + i + '_', 0.25 + 0.6 * (0.5 + 0.5 * sin(c * 1.3 + i * 1.9)), 0); } P.leaves.visible = g > 0.05; P.leaves.scale.setScalar(Math.max(0.01, sm(0, 0.7, g))); }
  },

  // ------------------------------------------------ reactive: a pot of mutagen with a toothed lid in two halves
  reactive: {
    make(K, s) {
      const iron = [['#3f4a3c', '#7f9074'], ['#38443c', '#86a08a'], ['#2c2840', '#6e6894'], ['#1a1630', '#5a4f9a']][s], goo = ['#f0ff8a', '#a3e812', '#4f9a0a'], b = K.part('base'), m = (x, y, z) => mix(iron[0], iron[1], 0.42 + 0.5 * wob(x, y, z, 0.5, 2)), R = 13.4;
      b.add(lathe([[9, 0], [14.6, 0.8], [16.4, 4], [15.8, 7.4], [16.6, 8.6], [15.4, 9.4], [13.6, 8.8], [13.2, 6], [12, 2.4]], 36), 'metal', m); b.add(cyl(30), 'glow', (x, y, z) => ramp(goo, Math.hypot(x, z) + 0.12 * sin(x * 9 + z * 6)), [0, 4.2, 0], [13.2, 1, 13.2]);
      round(6, 16.4, (x, z, a, i) => { b.add(ball(1), 'metal', s === 3 ? '#ffcf5a' : '#c4d0b0', [x, 4.2, z], 1.3); }); for (const q of [-1, 1]) { b.add(ring(0.2, TAU, 20), 'metal', s === 3 ? '#ffcf5a' : iron[1], [0, 5, q * 18.4], [3.2, 3.2, 4], [0.5 * q, 0, 0]); }
      round(7 + s * 2, 15.6, (x, z, a, i) => { const l = 3 + (i * 7 % 5); b.add(ball(1), 'gloss', '#a3e812', [x, 9.2, z], [2.3, 1.1, 2.3]); b.add(ball(1), 'gloss', '#a3e812', [x * 1.05, 8.6 - l / 2, z * 1.05], [1, l / 2 + 0.4, 1]); b.add(ball(1), 'gloss', '#d8ff5a', [x * 1.06, 8.4 - l, z * 1.06], [1.3, 1.6, 1.3]); }, 0.4);
      const q = K.part('pool').at(0, 5, 0); round(6, 7, (x, z, a, i) => q.add(ball(2), 'glass', '#f4ffb0', [x, 0.4, z], 1.4 + (i % 3) * 0.7)); round(4, 3, (x, z, a, i) => q.add(ball(2), 'glass', '#fbffd8', [x, 0.6, z], 1.1 + (i % 2) * 0.8), 0.5);
      jaws(K, 2, 14, 9, 1.72, -0.02, j => {    // a half dome, standing on its hinge at the pot's rim: its edge toothed, glass between its ribs
        const dome = (k, a0, a1, n) => sheet((u, v) => { const a = lerp(a0, a1, u), e = v * R90; return [cos(a) * cos(e) * R * k, sin(e) * R * 0.86 * k, sin(a) * cos(e) * R * k - 14]; }, n, 8);
        j.add(dome(1, 0.02, PI - 0.02, 16), 'glass', '#d8ff7a'); for (let i = 0; i < 5; i++) { const a = lerp(0.02, PI - 0.02, i / 4); j.add(tube(Array.from({ length: 7 }, (_, q2) => { const e = q2 / 6 * R90; return [cos(a) * cos(e) * R * 1.02, sin(e) * R * 0.88, sin(a) * cos(e) * R * 1.02 - 14]; }), 0.95, 12, 6), 'metal', m); }
        for (let i = 0; i < 6 + s; i++) { const e = (i + 0.5) / (6 + s) * PI; j.add(cone(5), 'metal', s === 3 ? '#ffe08a' : '#eef6d8', [cos(e) * R * 0.98, sin(e) * R * 0.84, -13.6], [1.2, 5.4, 1.2], [-R90, 0, 0]); }
        j.add(cyl(12), 'metal', m, [0, 0, 0], [1.5, 9, 1.5], [0, 0, R90]); if (s >= 2) j.add(ball(2), 'glow', '#d8ff3a', [0, R * 0.62, -3.6], [2.3, 1.7, 1.4], [0.7, 0, 0]);
      }, 0);
      if (s >= 1) for (const x of [-1, 1]) { b.add(cyl(14), 'glass', '#eaffc0', [x * 20, 6, 0], [3, 10, 3]); b.add(cyl(14), 'glow', '#a8f01a', [x * 20, 4.8, 0], [2.4, 7, 2.4]); b.add(cyl(14), 'metal', iron[1], [x * 20, 11.4, 0], [3.3, 1.4, 3.3]); b.add(cyl(14), 'metal', iron[1], [x * 20, 0.8, 0], [3.6, 1.6, 3.6]); b.add(tube([[x * 20, 12, 0], [x * 19, 14.6, 0], [x * 16.6, 13, 0], [x * 15.6, 9.4, 0]], 0.95, 12, 6), 'metal', iron[1]); }
      if (s === 3) { b.add(ball(2), 'aura', '#c8ff3a', [0, 6, 0], [23, 13, 23]); round(8, 16.4, (x, z, a) => b.add(cone(4), 'metal', '#ffcf5a', [x, 2.6, z], [1.4, 6, 1.4], [1.1 * cos(a), 0, -1.1 * sin(a)]), 0.4); }
    },
    move(P, c, p) { snap(P, c, p); const k = p.shut || 0; P.pool.rotation.y = c * 0.6; P.pool.children.forEach(o => { o.position.y = 0.5 * sin(c * 4) + k * (0.8 + 0.8 * sin(c * 11)); }); P.pool.scale.setScalar(1 + 0.06 * sin(c * 5) + 0.12 * k); }
  },

  // ------------------------------------------------ charge: a capacitor: two plates, and five lamps that say how full it is
  charge: {
    make(K, s) {
      const dark = ['#3b4258', '#333c5e', '#242f5a', '#161c44'][s], cop = ['#f0935a', '#ffa066', '#ffcf5a', '#ffe07a'][s], bolt = s > 1 ? '#a8f2ff' : '#ffe96a', b = K.part('base');
      b.add(cyl(30, 0.94), 'metal', dark, [0, 1.1, 0], [18, 2.2, 18]); b.add(ring(0.06, TAU, 44), 'metal', cop, [0, 2.2, 0], 16.4, [R90, 0, 0]); b.add(ring(0.08, TAU, 40), 'metal', cop, [0, 2.3, 0], 11, [R90, 0, 0]);
      b.add(cut([[0.6, 5.6], [-3.4, -0.7], [-0.5, -0.4], [-1, -5.6], [3.4, 0.9], [0.4, 0.6]], 0.5, 0.15), 'glow', bolt, [0, 2.7, -0.6], 1, [-R90, 0, 0]);   // the sign on it
      b.add(chip(27, 4.6, 6.4, 0.24), 'metal', dark, [0, 2.6, 18.6]); b.add(chip(27.6, 1.2, 7, 0.3), 'metal', cop, [0, 0.9, 18.6]);
      for (let i = 0; i < 5; i++) { const x = (i - 2) * 5; b.add(cyl(14), 'metal', cop, [x, 5.1, 18.6], [2.3, 0.9, 2.3]); K.part('dim' + i).at(x, 6, 18.6).add(ball(2), 'gloss', '#5a5236', [0, 0, 0], [1.9, 1.7, 1.9]); K.part('lamp' + i).at(x, 6, 18.6).add(ball(2), 'glow', s > 1 ? '#d8fbff' : '#fff3a0', [0, 0, 0], [2.05, 1.85, 2.05]).add(ball(2), 'aura', bolt, [0, 0.4, 0], 4.4); }
      jaws(K, 2, 13.4, 2, 0.72, -0.10, (j, i) => {   // its plates: copper, curved, leaning back; they stand up as it lets go
        const plate = (z, k) => sheet((u, v) => { const a = lerp(-0.95, 0.95, u); return [sin(a) * 13 * k, v * (14 + s) * k, cos(a) * 13 - 13 + z]; }, 14, 4); j.add(plate(0, 1), 'metal', (x, y) => mix(cop, '#fff0d8', 0.1 + y / 22)); j.add(plate(1.7, 1.03), 'metal', dark);
        for (let q = 0; q < 5; q++) { const a = (q - 2) * 0.42; j.add(cyl(10), 'gloss', '#fbf4e6', [sin(a) * 13.6, 3.4, cos(a) * 13.6 - 12], [1.2, 5, 1.2]); if (s) j.add(ball(1), 'metal', '#ffffff', [sin(a) * 13, 14.4 + s, cos(a) * 13 - 13], 1.3 + s * 0.15); } if (s >= 2) j.add(tube(Array.from({ length: 7 }, (_, q) => { const a = lerp(-0.95, 0.95, q / 6); return [sin(a) * 13.2, 15 + s, cos(a) * 13.2 - 12.6]; }), 0.7, 18, 6), 'glow', bolt);
      }, R90);
      if (s >= 1) for (const x of [-1, 1]) { b.add(cyl(16), 'gloss', s === 3 ? '#7a4bff' : '#2f6fe0', [x * 11, 4.8, -16], [3.6, 6, 3.6]); b.add(cyl(16), 'metal', '#eef2fa', [x * 11, 8, -16], [3.2, 0.8, 3.2]); b.add(ring(0.12, TAU, 18), 'metal', cop, [x * 11, 6.4, -16], 3.7, [R90, 0, 0]); }
      for (let k = 0; k < 3; k++) { const a = K.part('arc' + k), g = K.part('dis' + k); for (let i = 0; i < 2 + s; i++) { const q = (i + k / 3) / (2 + s) * TAU; a.add(zig([sin(q) * 13, 3, cos(q) * 12], [sin(q + 2.4) * 13, 5 + s, cos(q + 2.4) * 12], i * 5 + k, 0.42, 8, 0.10), 'glow', i % 2 ? '#ffffff' : bolt); } for (let i = 0; i < 6 + s; i++) { const h = lerp(4, 16, (i * 0.37 + k * 0.3) % 1), x = i % 2 ? 1 : -1; g.add(zig([x * 13, h, (i % 3 - 1) * 5], [x * 1.5, 9, 0], i * 7 + k * 3, 0.6, 7, 0.18), 'glow', i % 3 ? bolt : '#ffffff'); } }
      if (s === 3) b.add(ball(2), 'aura', '#7fb8ff', [0, 5, 0], [22, 13, 22]);
    },
    move(P, c, p) { const q = clamp(p.charge == null ? 0.6 : p.charge, 0, 1), k = p.shut || 0; snap(P, c, { shut: k, chew: 0 }); for (let i = 0; i < 5; i++) { const on = q * 5 > i + 0.02 && !(k > 0.2 && Math.floor(c * 18 + i) % 3 === 0); P['lamp' + i].visible = on; P['dim' + i].visible = !on; } const f = Math.floor(c * 15); for (let i = 0; i < 3; i++) { P['arc' + i].visible = q > 0.35 && f % (q > 0.9 ? 3 : q > 0.7 ? 5 : 9) === i; P['dis' + i].visible = k > 0.15 && f % 3 === i; } }
  },

  // ------------------------------------------------ mineral: a geode in two halves, their crystals up. shut: a whole stone
  mineral: {
    make(K, s) {
      const rock = [['#6b4a30', '#c08a58'], ['#5f4638', '#b08a70'], ['#4a4440', '#9a8f86'], ['#2c2830', '#6e6474']][s], gem = [['#d9480f', '#ff9a4a', '#fff0d0'], ['#0f8f9a', '#4fe0e0', '#f0ffff'], ['#5a5f6a', '#c4ccd8', '#ffffff'], ['#0f8a4a', '#3fe08a', '#f0ffd8']][s], R = 11.6 + s * 0.5, b = K.part('base'), Rn = rnd(91 + s);
      round(9, 6, (x, z, a, i) => b.add(lump(1, 0.3, 3, i, true), 'matte', (x2, y) => mix(rock[0], rock[1], 0.4 + 0.5 * y), [x * lerp(0.4, 1.9, Rn()), 0.6, z * lerp(0.4, 1.6, Rn())], lerp(1, 2, Rn())));
      jaws(K, 2, 1, 1.6, 1.50, 0.02, (j, side) => {
        const at = (th, ph, k, w = 0) => { const n = k * (1 + w * (0.06 * sin(th * 3 + ph * 4) + 0.05 * sin(th * 7 + 1) * cos(ph * 5))); return [cos(th) * sin(ph) * R * n, R + sin(th) * sin(ph) * R * n, cos(ph) * R * 0.92 * n]; };
        j.add(sheet((u, v) => at(v * TAU, u * R90, 1, 1), 9, 26), 'matte', (x, y, z) => mix(rock[0], rock[1], 0.45 + 0.6 * wob(x, y, z, 0.45, s)), [0, 0, 0], 1, [0, 0, 0], true); j.add(sheet((u, v) => { const a = v * TAU, r = lerp(0.82, 1, u); return [cos(a) * R * r, R + sin(a) * R * r, 0.15]; }, 3, 34), 'gem', (x, y) => ramp([gem[1], '#fff4e6', rock[1]], (Math.hypot(x, y - R) / R - 0.82) / 0.17));   // its rim: banded, as they are cut open
        j.add(sheet((u, v) => { const q = at(v * TAU, u * R90, 0.82); return [q[0], q[1], Math.max(0.1, q[2])]; }, 6, 22), 'gem', gem[0], [0, 0, 0], 1, [0, 0, 0], true);
        const n = 26 + s * 5; for (let i = 0; i < n; i++) { const u = Math.sqrt((i + 0.5) / n), a = i * 2.39996 + side, r = u * 0.80 * R, x = cos(a) * r, y = R + sin(a) * r, z = Math.sqrt(Math.max(0, 1 - u * u * 0.66)) * R * 0.74, l = lerp(4.6, 7.8, Rn()) * (1 - 0.32 * u) + s * 0.5, w = lerp(1.2, 1.95, Rn()); j.add(xtal(6, 0.6), 'gem', (x2, y2) => ramp(gem, y2), [x, y, z], [w, l, w], [-R90 - sin(a) * u * 0.5, 0, cos(a) * u * 0.5]); }
        if (s >= 1) for (let i = 0; i < 6 + s; i++) { const a = (i + 0.5) / (6 + s) * TAU; j.add(xtal(5, 0.6), 'gem', (x2, y2) => ramp(gem, y2), [cos(a) * R * 0.98, R + sin(a) * R * 0.98, 1.5], [1.2, 4.4 + s, 1.2], [0.25, 0, a - R90]); }
        if (s === 3) { j.add(ball(3), 'gloss', '#fff6d0', [0, R, R * 0.40], [4.2, 4.2, 2.6]); j.add(ball(2), 'glow', '#8aff5a', [0, R, R * 0.40 - 1.9], [2.6, 2.6, 1]); j.add(ball(1), 'gloss', '#0a120c', [0, R, R * 0.40 - 2.8], [0.6, 2.2, 0.5]); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU + 0.3; j.add(tube([[cos(a) * R * 0.9, R + sin(a) * R * 0.9, 3], [cos(a) * R * 1.2, R + sin(a) * R * 1.2, 4.6], [cos(a + 0.22) * R * 1.42, R + sin(a + 0.22) * R * 1.42, 1.5], [cos(a - 0.05) * R * 1.6, R + sin(a - 0.05) * R * 1.6, -1.6]], 1.15, 18, 7, u => 1.2 - 0.5 * u), 'gloss', (x, y) => mix('#1f7a44', '#9cf07a', 0.5 + 0.5 * sin(x * 1.9 + y * 1.7))); j.add(ball(1), 'gloss', '#9cf07a', [cos(a - 0.05) * R * 1.62, R + sin(a - 0.05) * R * 1.62, -2], [1.6, 1.6, 1.9]); } }   // a gorgon: an eye to meet, and snakes round it
      });
      if (s === 3) b.add(ball(2), 'aura', '#7dffa0', [0, 4, 0], [22, 11, 22]);
    },
    move(P, c, p) { snap(P, 0, { shut: p.shut || 0, chew: p.chew || 0 }); }
  }
};
// two jaws standing on a part of their own (a flytrap's heads)
function jawsIn(K, host, tag, y, open, shut, make) { for (let i = 0; i < 2; i++) { const h = K.part('hinge' + tag + i, host).at(sin(i * PI) * 0.9, y, cos(i * PI) * 0.9); h.o.rotation.y = i * PI; const j = K.part('jaw' + tag + i, h); j.o.userData.open = open; j.o.userData.shut = shut; make(j, i); } }
