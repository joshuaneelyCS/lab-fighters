// Alpha 2.0's constructs that ARE the game's own: its Sentient Slime, Water Bear, Bouncy Bomb, Tree Wall, Acid Crawler, Silica Wall and Salt Ninja Star, just as the arena has them, under a basic's name
// and asked for as the other basics are. The first look is the model as it comes; the later ones are the same model in richer stuff (regrade: basics-kit.mjs), with something more on it.
import { Group, Box3, Vector3 } from 'three';
import { Kit, PI, TAU, sin, cos, clamp, lerp, rnd, mix, ramp, ball, ico, cyl, cone, box, ring, chip, lump, tube, zig, sheet, xtal, round, fire, hot, dress, live, regrade } from './basics-kit.mjs';

const WORN = new Map();
// H: {inst(name): a copy of a model, pose: POSE, eat(q, t): bites out of the wall's stone} from arena3d.mjs. o: {m: the model, fit: how it sits, looks: [null or [dark, middle, light, how much]] by stage, wear(K, s), move(I (the model's own), p, c, s, D, t)}
function own(H, id, s, o) {
  return {
    lazy: true,
    make() {
      const g = new Group(), k = id + '-' + s; if (!WORN.has(k)) { const K = new Kit(); if (o.wear) o.wear(K, s); WORN.set(k, K.done()); }
      const worn = WORN.get(k).clone(true), D = dress(worn, o.size || 12), inside = new Group(), it = H.inst(o.m); g.add(worn, inside); D.it = it; D.inside = inside;
      if (it) { inside.add(it.hold); if (o.fit) o.fit(inside, it, s); const L = o.looks && o.looks[s], seen = new Set(); if (L) it.root.traverse(q => { if (q.isMesh) for (const m of [].concat(q.material)) if (m.isMeshStandardMaterial && !seen.has(m)) { seen.add(m); regrade(m, ...L); } }); }
      g.userData = D; return g;
    },
    pose(I, t) { const D = I.root.userData, p = t.pose || t, c = (p.t || 0) + (p.seed || 0); live(I, t, D, c, p); if (D.it) o.move(D.it, p, c, s, D, t); const f = p.flash || 0; if (D.it) for (const q of D.it.mats) if (q.emissive) q.m.emissive.copy(q.emissive).addScalar(f * 0.7); }
  };
}
const boxOf = it => { it.hold.updateMatrixWorld(true); const b = new Box3().setFromObject(it.root); return { b, size: b.getSize(new Vector3()), mid: b.getCenter(new Vector3()) }; };
const WIDE = 7, WX = i => (i - 3) * 14.3;

export const ownBasics = H => ({
  // ------------------------------------------------ kinetic: the Sentient Slime
  kinetic_shot: s => own(H, 'kinetic_shot', s, {
    m: 'slime', size: 1, looks: [null, ['#1c4fb0', '#8fd0ff', '#ffffff', 0.62], ['#2a1a8a', '#8a7bff', '#f4f0ff', 0.72], ['#3a0f86', '#a45bff', '#ffe0ff', 0.8]],
    wear(K, s) { if (s >= 2) { const r = K.part('ringA').at(0, -0.1, 0); r.add(ring(0.055, TAU, 44), 'metal', s === 3 ? '#ffcf5a' : '#d8dcf0', [0, 0, 0], 1.10, [PI / 2, 0, 0]); for (let i = 0; i < 8; i++) { const a = i / 8 * TAU; r.add(cone(5), 'metal', s === 3 ? '#ffe08a' : '#f2f4ff', [cos(a) * 1.10, 0, sin(a) * 1.10], [0.085, 0.24 + 0.06 * (s - 2), 0.085], [0, -a, -PI / 2]); } } if (s === 1) for (let i = 0; i < 12; i++) K.part('snow' + i).at(cos(i * 2.4) * 0.8, 0.45 + 0.35 * sin(i * 1.7), sin(i * 2.4) * 0.8).add(ico(0), 'glow', '#ffffff', [0, 0, 0], 0.045); if (s === 3) K.part('halo').add(ball(2), 'halo', '#b07aff', [0, 0, 0], 1.45); },
    move(I, p, c, s, D) { const go = p.go == null ? 0 : p.go; I.made.pose(I, { x: 0, y: 0, z: 0, s: 1 + 0.02 * s, pose: { t: c, dir: p.dir == null ? (p.yaw == null ? PI / 2 : p.yaw) : p.dir, roll: (p.spin || 0) * 1.4, go, up: p.up, gulp: p.gulp, ate: p.ate == null ? 1 + s : p.ate } }); if (D.P.ringA) D.P.ringA.rotation.set(0.35 + 0.1 * sin(c), c * 1.8, 0.25); }
  }),
  // ------------------------------------------------ fluid: the Water Bear
  fluid_beast: s => own(H, 'fluid_beast', s, {
    m: 'bear', looks: [null, ['#0a4fa0', '#2f9ff0', '#c4f0ff', 0.45], ['#062f7a', '#1a78d8', '#9cf0ff', 0.72], ['#0a1c5c', '#3a62d0', '#c8e4ff', 0.85]],
    fit(o, it, s) { const q = boxOf(it), k = 24 / q.size.x; o.scale.setScalar(k); o.position.set(-q.mid.x * k, -q.b.min.y * k, -q.mid.z * k); o.userData.h = q.size.y * k; },
    wear(K, s) {
      const wave = ['', '#4fd0ff', '#1f8ef0', '#6aa0ff'][s], sea = ['#0f6ad8', wave, '#ffffff']; if (s >= 1) { const R1 = 15.5 + s * 1.3, r = K.part('ringA').at(0, 0, 0); r.add(sheet((u, v) => { const a = v * TAU, q = R1 * (0.66 + 0.34 * u); return [cos(a) * q * (1 + 0.05 * sin(a * 3 + 1)), 0.4 + 2.8 * u ** 3 - 0.3 * u, sin(a) * q * (1 + 0.05 * sin(a * 3 + 1))]; }, 7, 54), 'water', (x, y, z) => { const q = Math.hypot(x, z) / R1, w = sin(Math.atan2(z, x) * 3 - q * 6.5); return q > 0.96 || q < 0.68 || w > 0.90 ? '#ffffff' : ramp(['#062f86', '#0f5fc8', wave], q); }); for (let i = 0; i < 9 + s * 3; i++) { const a = i * 2.4; r.add(ball(1), 'gloss', '#f2fcff', [cos(a) * R1 * (0.98 + 0.05 * sin(i * 3)), 2.8 + 1.6 * Math.abs(sin(i * 1.7)), sin(a) * R1 * (0.98 + 0.05 * sin(i * 3))], 0.7 + 0.3 * (i % 3)); } }     // the water it stands in, whirling
      if (s >= 2) [[4, 13, 1.05], [10, 13, 0.9], [15.5, 12.5, 0.7]].forEach(([z, y, k], i) => K.part('fin' + i).at(0, y, z).add(tube([[0, -1, 0], [0, 5.5, 0.6], [0, 9.2, 3.4], [0, 8.8, 6.8], [0, 6.6, 7.6]], 2.7, 20, 10, u => 1.25 - 0.95 * u ** 1.5), 'water', (x, y2) => ramp(sea, 0.1 + y2 / 10), [0, 0, 0], k * (s === 3 ? 1.15 : 1)));     // and waves breaking all down its back
      if (s === 3) { const r = K.part('storm').at(0, 36, -3); for (let i = 0; i < 9; i++) { const a = i / 9 * TAU; r.add(ball(2), 'matte', i % 2 ? '#5a6a94' : '#8494bc', [cos(a) * 5.4, sin(i * 2.3) * 0.6, sin(a) * 5.4], [3.3, 2.2, 3.3]); } for (let j = 0; j < 3; j++) { const z = K.part('arc' + j); for (let i = 0; i < 3; i++) { const a = i / 3 * TAU + j; z.add(zig([cos(a) * 7, 34, sin(a) * 7 - 3], [cos(a + 0.4) * 15, 10, sin(a + 0.4) * 15], i * 5 + j, 0.42, 7, 0.14), 'glow', i % 2 ? '#ffffff' : '#ffe26a'); } } }
    },
    move(I, p, c, s, D) { const go = p.go || 0, ph = (p.walk == null ? c * 20 : p.walk) / 6.5, w = sin(ph) * (go ? 1 : 0.35), q = 0.03 * w * w, h = I.hold; h.position.y = go ? Math.abs(cos(ph)) * 1.2 : 0; h.rotation.set(-0.25 * (p.bite || 0), 0, -w * 0.09, 'YXZ'); h.scale.set(1 + q, 1 - q, 1 + q); for (const m of I.mats) if (m.m.userData.seam) m.m.userData.seam.value.setRGB(0.5, 0.88, 1).multiplyScalar(0.5 + 0.12 * sin(c * 4) + 0.15 * s); if (D.P.ringA) { D.P.ringA.rotation.y = c * 1.6; D.P.ringA.scale.setScalar(1 + 0.03 * sin(c * 2.2)); } if (D.P.storm) D.P.storm.rotation.y = c * 0.6; for (let i = 0; i < 3; i++) { const f = D.P['fin' + i]; if (f) { f.rotation.set(0.12 * sin(c * 3.4 - i), 0, 0.10 * sin(c * 2.7 - i * 0.8)); f.scale.y = 1 + 0.06 * sin(c * 4.1 - i); } } }
  }),
  // ------------------------------------------------ thermal: the Bouncy Bomb
  thermal_shot: s => own(H, 'thermal_shot', s, {
    m: 'bomb', size: 1, looks: [null, ['#1c0604', '#7a2210', '#ffd9a0', 0.55], ['#240604', '#a83410', '#ffe28a', 0.78], ['#2a0a1c', '#b8420e', '#fff0a0', 0.85]],
    wear(K, s) { if (s >= 1) { const f = K.part('fire'); for (let i = 0; i < 5 + s * 2; i++) { const a = i / (5 + s * 2) * TAU; f.add(cone(8), 'flame', (x, y) => fire(0.03 + 0.88 * y), [cos(a) * 0.66, sin(a) * 0.66, 0.30], [0.27, 1.1 + 0.22 * s + 0.25 * (i % 2), 0.27], [PI / 2, 0, 0]); } } if (s >= 2) { const r = K.part('ringA'); for (let i = 0; i < 7 + (s - 2) * 3; i++) { const a = i / (7 + (s - 2) * 3) * TAU; r.add(lump(1, 0.3, 3, i, true), 'lava', hot(0.35, 0.4), [cos(a) * 1.32, 0.12 * sin(i * 2.2), sin(a) * 1.32], 0.12 + 0.05 * (i % 3)); } } if (s >= 1) K.part('halo').add(ball(2), 'halo', '#ff7a1a', [0, 0, 0], 1.25 + 0.1 * s); },
    move(I, p, c, s, D) { const go = p.go == null ? 1 : p.go; D.inside.rotation.y = p.turn || 0; H.pose.bomb(I, { dir: p.dir == null ? -PI / 2 : p.dir, roll: p.roll == null ? (p.spin || 0) * 3 * go : p.roll }, { x: 0, y: 0, s: 1 }); if (D.P.fire) { D.P.fire.rotation.z = c * 2; D.P.fire.scale.z = Math.max(0.35, go) * (1 + 0.1 * sin(c * 21)); } if (D.P.ringA) D.P.ringA.rotation.set(0.35, c * 1.9, 0.2); }
  }),
  // ------------------------------------------------ biotic: the Tree Wall, grown
  biotic_wall: s => own(H, 'biotic_wall', s, {
    m: 'tree', size: 14, looks: [null, null, ['#1a2a10', '#7a8a3a', '#e8ffa0', 0.28], ['#2a1a30', '#6aa83a', '#fff0b0', 0.38]],
    wear(K, s) { const R = rnd(19 + s), flo = ['#ff7ab4', '#ffffff', '#ffd84a']; for (let i = 0; i < [0, 9, 14, 20][s]; i++) { const x = lerp(-46, 46, (i + 0.5) / [1, 9, 14, 20][s]) + lerp(-2, 2, R()), y = lerp(24, 34, R()) + s, z = lerp(-9, 5, R()), b = K.part('bloom' + i).at(x, y, z); if (s === 3 && i % 3 === 0) { b.add(ball(2), 'glow', '#fff0a0', [0, 0, 0], 1.5); b.add(ball(2), 'aura', '#ffe06a', [0, 0, 0], 4); } else { for (let j = 0; j < 5; j++) b.add(ball(0), 'gloss', flo[(i + s) % 3], [cos(j / 5 * TAU) * 1.5, 0, sin(j / 5 * TAU) * 1.5], [1.25, 0.6, 1.25]); b.add(ball(1), 'glow', '#fff0a0', [0, 0.6, 0], 0.85); } } },
    move(I, p, c, s, D, t) { const g = p.grow == null ? [0.80, 0.9, 1, 1][s] : p.grow, k = p.k == null ? 1 : p.k; I.made.pose(I, { x: 0, y: 0, w: 106, grow: g, tall: p.tall || [34, 39, 44, 48][s] * (0.55 + 0.45 * g), up: p.up == null ? 1 : p.up, k, fire: 0, flash: p.flash || 0, clock: c, seed: p.seed || 0, how: -1, bites: (p.bites || []).map(b => [b[0] - (p.wx || 0), b[1] - (p.wy || 0), b[2], 1]) }); for (const n in D.P) if (n.startsWith('bloom')) { const o = D.P[n]; o.visible = k > 0.35 && !(p.bites && p.bites.length); o.rotation.y = 0.2 * sin(c + o.position.x); if (o.userData.y == null) o.userData.y = o.position.y; o.position.y = o.userData.y * (p.tall ? p.tall / [34, 39, 44, 48][s] : 1); } }
  }),
  // ------------------------------------------------ reactive: the Acid Crawler
  reactive_beast: s => own(H, 'reactive_beast', s, {
    m: 'crawler', looks: [null, ['#122a06', '#5a9a10', '#f0ff9a', 0.4], ['#1a1030', '#6a8a1a', '#eaff7a', 0.62], ['#140a24', '#5a3a94', '#d8ff5a', 0.8]],
    wear(K, s) { const top = K.part('top'); if (s >= 1) for (let i = 0; i < 4 + s * 2; i++) { const a = i / (4 + s * 2) * TAU; top.add(cone(6), s === 3 ? 'metal' : 'gloss', s === 3 ? '#ffcf5a' : (x, y) => mix('#4f7a0a', '#eaffa0', y), [cos(a) * 4.2, 12.6, 9 + sin(a) * 4.6], [1.0, 4.6 + s * 0.8, 1.0], [sin(a) * 0.55, 0, -cos(a) * 0.55]); } if (s >= 2) K.part('halo').add(ball(2), 'halo', '#b8ff2a', [0, 8, 5], [15, 7.9, 18]); if (s >= 2) { const b = K.part('ringA').at(0, 8, 5); for (let i = 0; i < 6 + s; i++) { const a = i / (6 + s) * TAU; b.add(ball(2), 'glow', '#d8ff4a', [cos(a) * 14, sin(i * 2) * 1.5, sin(a) * 14], 0.8 + 0.3 * (i % 3)); } } },
    move(I, p, c, s, D) { const k = 0.285; H.pose.crawler(I, p.raw ? { ...p.raw, swell: (p.raw.swell || 1) + 0.10 * s } : { snap: true, time: c, walk: p.go ? ((p.walk || 0) / 12) % 1 : 0, chew: p.bite || 0, lunge: p.bite || 0, seed: p.seed || 0, swell: 1 + 0.10 * s }, null); I.hold.scale.setScalar(k); for (const m of I.mats) { const u = m.m.userData; if (u.seam) u.seam.value.setRGB(...[[0.55, 0.95, 0.12], [0.7, 1, 0.1], [0.8, 1, 0.1], [0.9, 1, 0.2]][s]).multiplyScalar(0.55 + 0.25 * s + 0.1 * sin(c * 4)); if (u.fill) u.fill.value = 0.35 + 0.18 * s; } if (D.P.ringA) D.P.ringA.rotation.y = c * 1.4; }
  }),
  // ------------------------------------------------ mineral: the Silica Wall, then in quartz, obsidian and diamond
  mineral_wall: s => own(H, 'mineral_wall', s, {
    m: 'ridge', size: 14, looks: [null, ['#6a2c50', '#d888ae', '#fff0f6', 0.94], ['#030206', '#1c1433', '#8a6cf0', 0.97], ['#0f5ab8', '#58c4ff', '#f0fdff', 0.95]],
    fit(o, it) { const q = boxOf(it); o.userData = { sx: 108 / q.size.x, sy: 30 / q.b.max.y }; },
    wear(K, s) { if (!s) return; const gem = [0, ['#e07aa6', '#ffd0e2', '#ffffff'], ['#1a1030', '#6a3ae0', '#e0ccff'], ['#3aa8f0', '#c0f4ff', '#ffffff']][s], R = rnd(5 + s); for (let i = 0; i < WIDE; i++) { const p = K.part('seg' + i).at(WX(i), 0, 0); for (let j = 0; j < 3 + s; j++) { const x = lerp(-6, 6, R()), z = lerp(-9, 9, R()), big = j === 0; p.add(xtal(6, 0.6), 'gem', (a, y) => ramp(gem, y), [x, 21, z], [big ? 3.6 : lerp(1.6, 2.6, R()), (big ? 20 + s * 2.5 : lerp(12, 18, R())), big ? 3.6 : lerp(1.6, 2.6, R())], [z * 0.10, R() * 3, -x * 0.07]); } for (const z of [17, -17]) p.add(xtal(6, 0.6), 'gem', (a, y) => ramp(gem, y), [lerp(-5, 5, R()), lerp(5, 15, R()), z], [2.2, 9 + s * 1.5, 2.2], [z > 0 ? 1.1 : -1.1, 0, lerp(-0.5, 0.5, R())]); } },
    move(I, p, c, s, D) { const q = D.inside.userData, k = p.k == null ? 1 : p.k, h = I.hold; h.scale.set(q.sx, q.sy * (0.8 + 0.2 * k), q.sx); const len = (p.len || 100) / 100, B = (p.bites || []).map(b => [(b[0] - (p.wx || 0)) / len, (b[1] - (p.wy || 0)) / len, b[2] / len, 1]); H.eat(I, { bites: B, sc: [q.sx, q.sy, q.sx], melt: 0 }); H.bitten(D.P, p, 0.8); }
  }),
  // ------------------------------------------------ mineral: the Salt Ninja Star, then in quartz, ruby and diamond
  mineral_shot: s => own(H, 'mineral_shot', s, {
    m: 'star', size: 1, looks: [null, ['#8a2f5e', '#e884b2', '#ffe2ee', 0.95], ['#3a000c', '#c8082c', '#ff6a7c', 0.98], ['#1260c8', '#5cc8ff', '#eafdff', 0.96]],
    wear(K, s) { if (!s) return; const gem = [0, ['#e07aa6', '#ffd0e2', '#ffffff'], ['#a00020', '#ff3a5a', '#ffd0d0'], ['#3aa8f0', '#c0f4ff', '#ffffff']][s], p = K.part('spin'); p.add(xtal(6, 0.35, 0.95), 'gem', (x, y) => ramp(gem, 0.3 + 0.7 * y), [0, 0.02, 0], [0.24, 0.26 + 0.04 * s, 0.24]); if (s >= 2) p.add(ring(0.16, TAU, 26), 'metal', '#ffd86a', [0, 0.05, 0], 0.27, [PI / 2, 0, 0]);  },
    move(I, p, c, s, D) { const a = (p.spin == null ? c : p.spin) * (p.go == null ? 1 : p.go) * 6; I.hold.rotation.set(0, a, 0); if (D.P.spin) D.P.spin.rotation.y = a; }
  })
});
