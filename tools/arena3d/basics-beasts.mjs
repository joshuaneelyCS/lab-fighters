// Alpha 2.0's specimens that are made here (the bear and the crawler are the game's own: basics-own.mjs; the Slinky: slinky.mjs; the Lab Bot: joybot.mjs). About 13 round the middle, feet at 0,
// looking along -z. pose for all of them: {t, seed, walk: how far it has walked, go: 0-1 on its way, flash, bite: 0-1}, and what each has of its own.
import { Bone, Skeleton, SkinnedMesh, Group, BufferGeometry, BufferAttribute, Matrix4, Color, SRGBColorSpace } from 'three';
import { Kit, MK, PI, TAU, sin, cos, clamp, lerp, rnd, mix, ramp, wob, hot, ball, ico, cyl, cone, box, ring, chip, lump, tube, zig, sheet, xtal, crust, lathe, spread, out, round, fire, eye2, dress, live } from './basics-kit.mjs';
import { ROO, PENGUIN } from './basics-mesh.mjs';

// ---------------------------------------------------------------- one skin over a few joints (tools/basics/sculpt.mjs)
const bytes = s => { const b = atob(s), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a.buffer; }, GEO = new Map();
function skinGeo(M, paint) {
  if (GEO.has(M)) return GEO.get(M); const p = new Int16Array(bytes(M.pos)), n = new Int8Array(bytes(M.nor)), si = new Uint8Array(bytes(M.si)), sw = new Uint8Array(bytes(M.sw)), c = new Uint8Array(bytes(M.col)), N = p.length / 3, d = c.length / N, g = new BufferGeometry(), I = new Uint16Array(N * 4), W = new Float32Array(N * 4), C = new Float32Array(N * 3);
  for (let i = 0; i < N; i++) { I[i * 4] = si[i * 2]; I[i * 4 + 1] = si[i * 2 + 1]; W[i * 4] = sw[i] / 255; W[i * 4 + 1] = 1 - sw[i] / 255; const q = paint(c, i * d, p[i * 3] / 8000, p[i * 3 + 1] / 8000, p[i * 3 + 2] / 8000); C[i * 3] = q.r; C[i * 3 + 1] = q.g; C[i * 3 + 2] = q.b; }
  g.setAttribute('position', new BufferAttribute(Float32Array.from(p, v => v / 8000), 3)); g.setAttribute('normal', new BufferAttribute(Float32Array.from(n, v => v / 127), 3)); g.setAttribute('color', new BufferAttribute(C, 3)); g.setAttribute('skinIndex', new BufferAttribute(I, 4)); g.setAttribute('skinWeight', new BufferAttribute(W, 4)); g.setIndex(new BufferAttribute(new Uint16Array(bytes(M.ix)), 1)); GEO.set(M, g); return g;
}
// M over its bones, and what it wears (worn: parts named after the joint they hang on, made where they sit on it) -> {turn, bones by name, body, D}
function creature(M, paint, mat, worn, size, scale) {
  const J = M.joints, B = {}, bones = J.map(([n]) => { const b = new Bone(); b.name = 'j:' + n; B[n] = b; return b; }), body = new SkinnedMesh(skinGeo(M, paint), mat); J.forEach(([, up, at], i) => { const o = up < 0 ? [0, 0, 0] : J[up][2]; bones[i].position.set(at[0] - o[0], at[1] - o[1], at[2] - o[2]); if (up >= 0) bones[up].add(bones[i]); });
  body.add(bones[0]); bones[0].updateMatrixWorld(true); body.bind(new Skeleton(bones, J.map(([, , at]) => new Matrix4().makeTranslation(-at[0], -at[1], -at[2]))), new Matrix4()); body.castShadow = true; body.receiveShadow = true; body.frustumCulled = false;
  const D = dress(worn, size), turn = new Group(), root = new Group(); for (const o of [...worn.children]) { const j = J.find(q => q[0] === o.name.split(':')[0]); o.position.x -= j[2][0]; o.position.y -= j[2][1]; o.position.z -= j[2][2]; B[j[0]].add(o); }
  if (mat.userData.U) mat.userData.U.uK.value = size; D.M.push(mat); D.skin = mat; turn.rotation.y = PI / 2; turn.add(body); const lie = new Group(); lie.add(turn); lie.scale.setScalar(scale); root.add(lie); Object.assign(D, { lie, turn, B, body }); D.rest = Object.fromEntries(J.map(([n], i) => [n, bones[i].position.clone()])); root.userData = D; return root;
}

// ---------------------------------------------------------------- thermal: the Molten Kangaroo: black crust, lava in its cracks, and two fists it knows how to use
const ROOS = 9.4, rooWorn = [];
function rooWear(s) {                  // x is the way it faces here, as it was sculpted
  const K = new Kit(), h = K.part('head'); for (const q of [-1, 1]) { h.add(ball(2), 'glow', '#fff0a8', [1.02, 2.40, q * 0.19], [0.075, 0.095, 0.06], [0, q * 0.3, -0.3]); h.add(ball(1), 'gloss', '#1a0604', [1.075, 2.41, q * 0.205], [0.035, 0.055, 0.035]); } h.add(ball(2), 'gloss', '#120606', [1.48, 2.17, 0], [0.07, 0.06, 0.09]);
  for (const [n, q] of [['armL', -1], ['armR', 1]]) { const a = K.part(n); if (s >= 1) a.add(ring(0.2, TAU, 20), 'metal', s === 3 ? '#ffd86a' : s === 2 ? '#ff9a3a' : '#a8482a', [0.98, 1.41, q * 0.44], [0.17, 0.17, 0.26], [0, PI / 2 - q * 0.1, 0]); if (s >= 2) for (let i = 0; i < 3; i++) a.add(cone(5), s === 3 ? 'metal' : 'glow', s === 3 ? '#ffe89a' : '#ffb02e', [1.36, 1.55 - i * 0.03, q * (0.31 + i * 0.11)], [0.055, 0.20, 0.055], [0, 0, -1.4]); a.add(ball(2), 'halo', '#ff7a1a', [1.16, 1.48, q * 0.42], 0.30 + 0.05 * s); }
  if (s >= 1) { const b = K.part('body'), t = K.part('tail'); for (let i = 0; i < 4 + s; i++) { const u = i / (3 + s), x = lerp(0.12, -0.72, u), y = lerp(1.96, 1.36, u); b.add(cone(5), 'lava', (a, y2) => hot(0.25 + 0.7 * y2, 0.3), [x, y - 0.08, 0], [0.11, 0.36 + 0.07 * s - 0.05 * i * 0.6, 0.11], [0, 0, 0.75]); if (s >= 2) b.add(cone(7), 'flame', (a, y2) => fire(0.05 + 0.88 * y2), [x, y - 0.05, 0], [0.16, 0.62 + 0.12 * s, 0.16], [0, 0, 0.95]); } for (let i = 0; i < 3; i++) t.add(cone(5), 'lava', (a, y2) => hot(0.25 + 0.7 * y2, 0.3), [-0.86 - i * 0.28, 1.0 - i * 0.16, 0], [0.09, 0.30 - i * 0.04, 0.09], [0, 0, 0.7]); }
  if (s >= 1) { const t = K.part('tip'); for (let i = 0; i < 3 + s; i++) t.add(cone(7), 'flame', (a, y2) => fire(0.03 + 0.88 * y2), [-2.24 + 0.05 * (i % 2), 0.36, 0], [0.13, 0.5 + 0.10 * s, 0.13], [i * 2.1, 0, 0.5 + (i % 3) * 0.55]); }
  if (s === 3) { h.add(ring(0.09, TAU, 34), 'glow', '#ffe07a', [0.40, 2.72, 0], [0.62, 0.62, 0.62], [0, PI / 2, 0]); for (let i = 0; i < 12; i++) { const a = i / 12 * TAU; h.add(cone(4), 'glow', i % 2 ? '#fff6c0' : '#ffb02e', [0.40, 2.72 + cos(a) * 0.68, sin(a) * 0.68], [0.09, i % 2 ? 0.34 : 0.22, 0.09], [a, 0, 0]); } K.part('body:sun').add(ball(2), 'halo', '#ffa62a', [-0.1, 1.45, 0], [1.75, 1.4, 1.75]); }     // the sun behind its head
  return K.done();
}
export const KANGAROO = s => ({
  lazy: true,
  make() { const m = MK.lava(); m.userData.U.uB.value = 0.95; return creature(ROO, (c, i, x, y) => hot(c[i] / 255, 0.06 + 0.28 * wob(x * 2, y * 2, 0, 1.4, 1)), m, (rooWorn[s] || (rooWorn[s] = rooWear(s))).clone(true), 2.5, ROOS); },
  // hop: 0-1 through one hop: crouched on the floor at 0 and at 1, stretched out at the top of it at 0.5 (index.html lifts it). bite: 0-1 a one-two with its fists, off its tail
  pose(I, t) {
    const D = I.root.userData, p = t.pose || t, c = (p.t || 0) + (p.seed || 0), B = D.B, R = D.rest, h = p.hop || 0, u = h - Math.floor(h), air = sin(PI * u), up = u > 0 ? cos(PI * u) : 0, b = clamp(p.bite || 0, 0, 1), still = 1 - (p.go || 0), crouch = 1 - air; live(I, t, D, c, p);
    const br = sin(c * 3.1), jab = sin(b * PI), k2 = sin(clamp(b * 2 - 0.8, 0, 1) * PI), k1 = sin(clamp(b * 2, 0, 1) * PI);
    D.lie.position.y = 0.4 * jab; D.lie.rotation.x = -0.30 * air * up + 0.04 * air + 0.22 * jab; D.lie.scale.set(ROOS * (1 + 0.05 * crouch * (p.go || 0)), ROOS * (1 - 0.13 * crouch * (p.go || 0) + 0.05 * air + 0.012 * br * still), ROOS * (1 + 0.05 * air));
    B.body.position.set(R.body.x, R.body.y - 0.10 * crouch * (p.go || 0) + 0.10 * jab, 0); B.body.rotation.set(0, 0, -0.24 * air + 0.22 * jab + 0.02 * br * still);
    B.head.rotation.set(0.10 * sin(c * 1.2) * still, 0.18 * sin(c * 0.8) * still, 0.42 * air - 0.12 * jab); const e = 0.55 * air + 0.08 * sin(c * 2.4), f = sin(c * 1.7) > 0.94 ? 0.22 * sin(c * 42) : 0; B.earL.rotation.set(0.05 * br, 0, e + f); B.earR.rotation.set(-0.05 * br, 0, e - f * 0.6);
    const guard = 0.10 * sin(c * 5.2) * still; B.armL.rotation.set(0, 0.12 * k1, -0.55 * air + guard + 0.45 * k1 - 0.35 * k2); B.armR.rotation.set(0, -0.12 * k2, -0.55 * air - guard + 0.45 * k2 - 0.35 * k1); B.armL.position.set(R.armL.x + 0.50 * k1, R.armL.y, R.armL.z); B.armR.position.set(R.armR.x + 0.50 * k2, R.armR.y, R.armR.z);
    const push = Math.max(0, up) * air, land = Math.max(0, -up) * air; B.thigh.rotation.z = -1.05 * push + 0.62 * land - 0.35 * air + 0.55 * jab; B.shin.rotation.z = -0.65 * air + 0.75 * land - 0.35 * push; B.foot.rotation.z = -0.95 * push + 0.30 * land - 0.35 * air + 0.2 * jab;
    B.tail.rotation.set(0, 0.10 * sin(c * 1.6) * still, 0.42 * air * (0.4 + up) - 0.25 * land + 0.16 * jab); B.tip.rotation.set(0, 0.22 * sin(c * 1.6 - 0.8) * still, 0.45 * push - 0.40 * land + 0.10 * sin(c * 2.2)); D.skin.userData.U.uA.value = [0.35, 0.55, 0.72, 1][s] + 0.10 * sin(c * 4.3) + 0.4 * jab;
  }
});

// ---------------------------------------------------------------- cryogenic: a penguin that would rather slide
const PENS = 11.6, penWorn = [];
function penWear(s) {
  const K = new Kit(), h = K.part('head'), b = K.part('body'), ice = (x, y) => ramp(['#2a93e0', '#86dcfa', '#ffffff'], y); for (const q of [-1, 1]) { h.add(ball(2), 'gloss', '#10131f', [0.475, 1.86, q * 0.185], [0.05, 0.085, 0.07], [0, q * 0.35, 0]); h.add(ball(1), 'glow', '#ffffff', [0.515, 1.90, q * 0.20], 0.022); }
  if (s >= 1) { b.add(ring(0.24, TAU, 30), 'matte', s === 1 ? '#ff4f5f' : s === 2 ? '#2f7fe0' : '#ffd24a', [0.02, 1.46, 0], [0.47, 0.47, 0.44], [PI / 2, 0, 0]); if (s < 3) { b.add(chip(0.12, 0.52, 0.20, 0.3), 'matte', s === 1 ? '#ff4f5f' : '#2f7fe0', [0.50, 1.20, -0.24], 1, [0.1, 0, 0.05]); } }     // a scarf
  if (s >= 1) for (let i = 0; i < 3 + s; i++) h.add(xtal(6, 0.55), 'gem', ice, [0.02 - i * 0.12, 2.18 - i * i * 0.012, 0], [0.085, 0.30 + 0.06 * s - i * 0.03, 0.085], [0, 0, 0.25 + i * 0.22]);
  if (s >= 2) for (let i = 0; i < 9 + s * 3; i++) { const a = PI + ((i % 3) - 1) * 0.55, y = 1.38 - Math.floor(i / 3) * 0.24; b.add(xtal(6, 0.55), 'gem', ice, [cos(a) * 0.50 - 0.02, y, sin(a) * 0.50], [0.13, 0.42 + 0.05 * s, 0.13], [-sin(a) * 1.0, 0, 1.0]); }     // a cloak of ice down its back
  if (s === 3) { for (let i = 0; i < 7; i++) { const a = i / 7 * TAU; h.add(cone(4), 'metal', '#ffd24a', [0.02 + cos(a) * 0.26, 2.12, sin(a) * 0.26], [0.075, 0.34, 0.075], [sin(a) * 0.25, 0, -cos(a) * 0.25]); } h.add(ring(0.2, TAU, 26), 'metal', '#ffd24a', [0.02, 2.13, 0], [0.28, 0.28, 0.35], [PI / 2, 0, 0]); K.part('body:cold').add(ball(2), 'halo', '#7fe8ff', [0, 1.2, 0], [1.6, 1.15, 1.6]); }
  return K.done();
}
export const PENGUINS = s => ({
  lazy: true,
  make() { const m = MK.gloss(); m.roughness = 0.42; m.clearcoat = 0.6; return creature(PENGUIN, (c, i) => new Color().setRGB(c[i] / 255, c[i + 1] / 255, c[i + 2] / 255, SRGBColorSpace), m, (penWorn[s] || (penWorn[s] = penWear(s))).clone(true), 1.6, PENS); },
  // slide: 0-1 down on its belly. walk: it waddles, one step every 9 units
  pose(I, t) {
    const D = I.root.userData, p = t.pose || t, c = (p.t || 0) + (p.seed || 0), B = D.B, k = clamp(p.slide || 0, 0, 1), go = (p.go || 0) * (1 - k), w = (p.walk == null ? c * 20 : p.walk) / 9 * PI, b = p.bite || 0, st = sin(w); live(I, t, D, c, p);
    D.lie.rotation.set(-1.50 * k - 0.35 * b * (1 - k), 0, 0.17 * go * st); D.lie.position.set(0, 6.0 * k + 0.7 * go * Math.abs(cos(w)), 8.5 * k - 4 * b); D.lie.scale.set(PENS, PENS * (1 + 0.012 * sin(c * 3) * (1 - k)), PENS);
    B.head.rotation.set(0.08 * sin(c * 1.1) * (1 - k), 0.25 * sin(c * 0.8) * (1 - go) * (1 - k), 1.05 * k - 0.30 * b); const f = 0.18 + 0.20 * go * Math.abs(st) + 0.30 * b * sin(c * 30); B.flipL.rotation.set(f + 0.95 * k, 0, 0.75 * k); B.flipR.rotation.set(-f - 0.95 * k, 0, 0.75 * k); B.footL.rotation.set(0, 0, go * 0.45 * st - 1.2 * k); B.footR.rotation.set(0, 0, -go * 0.45 * st - 1.2 * k);
  }
});

// ---------------------------------------------------------------- made of loose parts
const legs = (K, n, x, z0, dz, len, mat, col, w = 1) => { for (let i = 0; i < n; i++) for (const q of [-1, 1]) K.part(`leg${i}${q < 0 ? 'l' : 'r'}`).at(q * x, len * 0.62, z0 + i * dz).add(tube([[0, 0, 0], [q * len * 0.5, len * 0.28, 0], [q * len * 0.95, -len * 0.62, 0]], 1.05 * w, 10, 6, u => 1.25 - 0.6 * u), mat, col); };
function crawl(P, c, p) {              // how the ones with a head, legs, gills and a tail move
  const g = p.go || 0, w = p.walk == null ? c * 9 : p.walk, ph = w * 0.42, b = p.bite || 0, idle = sin(c * 2.4);
  for (let i = 0; i < 6; i++) { const o = P['tail' + i]; if (o) { o.position.x = (0.8 + i * 0.75) * sin((g ? ph : c * 2) - i * 0.6); o.position.y = o.userData.y + 0.4 * i * sin((g ? ph : c * 2) * 0.7 - i * 0.5); } for (const [q, s] of [['l', -1], ['r', 1]]) { const l = P['leg' + i + q]; if (l) { const a = ph * 1.6 + i * 1.7 + (s > 0 ? PI : 0); l.rotation.set(g * 0.55 * sin(a), 0, s * g * 0.28 * Math.max(0, cos(a))); } } }
  for (let i = 0; i < 3; i++) for (const [q, s] of [['l', -1], ['r', 1]]) { const o = P['gill' + i + q]; if (o) o.rotation.set(0.12 * sin(c * 3 + i), s * 0.2 * sin(c * 2.6 + i), s * 0.14 * sin(c * 3.4 + i * 0.8)); }
  if (P.head) { P.head.position.z = P.head.userData.z - b * 4; P.head.rotation.set(-0.06 * idle - b * 0.25, 0.1 * sin(c * 1.3), 0); } if (P.body) { P.body.position.y = P.body.userData.y + 0.35 * idle; P.body.position.z = P.body.userData.z - b * 1.5; }
}
const PLATES = 8;
export const BEASTS = {
  // ------------------------------------------------ mineral: a beetle of stone, a geode grown open on its back (pose.shell: how much of its armour is left, 0-1)
  mineral: {
    make(K, s) {
      const rock = [['#6b4a30', '#c79460'], ['#6a5c58', '#cfc0b8'], ['#17141f', '#4a4358'], ['#3a5a7a', '#a8d8f0']][s], gem = [['#d9480f', '#ff9a4a', '#fff0d0'], ['#d06a94', '#ffc4dc', '#ffffff'], ['#5a1fd0', '#a56bff', '#f0dcff'], ['#2f9fe8', '#a8ecff', '#ffffff']][s], q0 = s === 2 ? 'gem' : 'matte', gold = s === 3 ? '#ffd24a' : s === 2 ? '#8a7aa8' : '#8a6a48', R = rnd(71 + s), p = K.part('body').at(0, 0, 0), paint = (x, y, z) => mix(rock[0], rock[1], 0.45 + 0.4 * y + 0.35 * wob(x, y, z, 4));
      p.add(lump(2, 0.06, 3, s, true), 'matte', (x, y, z) => mix('#2a2024', rock[0], 0.4 + 0.5 * y), [0, 4.6, 3], [9.4, 5.6, 11.4]); p.add(ball(2), 'gem', gem[0], [0, 7.2, 3.4], [7.2, 4.4, 9]);
      const n = 24 + s * 5; for (let i = 0; i < n; i++) { const u = Math.sqrt((i + 0.5) / n), a = i * 2.39996, x = cos(a) * u * 6.2, z = 3.4 + sin(a) * u * 8.2, l = lerp(4.2, 7, R()) * (1.12 - 0.42 * u) + s * 0.7, w = lerp(1.1, 1.8, R()); p.add(xtal(6, 0.6), 'gem', (x2, y) => ramp(gem, y), [x, 9.6 - 3.4 * u * u, z], [w, l, w], [sin(a) * u * 0.75, 0, -cos(a) * u * 0.75]); }     // the crystals on its back
      for (let i = 0; i < PLATES; i++) { const a = (i + 0.5) / PLATES * TAU, c0 = K.part('plate' + i, p).at(sin(a) * 8.6, 6.4, 3.2 + cos(a) * 10.2); c0.o.rotation.y = a; c0.add(lump(1, 0.16, 2.4, i + s, true), q0, paint, [0, 0, 0], [4.9, 4.2, 2.7], [-0.45, 0, 0]); if (s) c0.add(xtal(5, 0.55), 'gem', (x, y) => ramp(gem, y), [0, 1.4, 0.8], [1.1, 3 + s, 1.1], [0.7, 0, 0]); if (s === 3) c0.add(ball(1), 'metal', gold, [0, -1.2, 2.5], 1); }     // and the stone it has broken out of, a ring of plates that go one by one
      const h = K.part('head').at(0, 4.8, -9.8); h.add(lump(2, 0.06, 3, 5, true), q0, paint, [0, 0, 0], [5.4, 4.3, 4.4]); eye2(h, 3.3, 2.3, -2.2, 1.95, '#1a0c06', s === 2 ? '#e2ccff' : '#ffffff'); for (const q of [-1, 1]) h.add(tube([[q * 2.6, -0.6, -2.6], [q * (5.6 + s * 0.4), -0.3, -6.4 - s * 0.5], [q * 1.8, 0, -10 - s]], 1.35, 14, 7, u => 1.3 - 0.85 * u), s ? 'metal' : 'gloss', s === 0 ? '#5a3a22' : gold);
      if (s >= 1) h.add(xtal(6, 0.5), 'gem', (x, y) => ramp(gem, y), [0, 2.4, -1.4], [1.4, 5 + s * 1.5, 1.4], [-0.75, 0, 0]); if (s === 3) { h.add(ring(0.2, TAU, 22), 'metal', gold, [0, 2.8, -1.8], 1.9, [-0.75 + PI / 2, 0, 0]); p.add(ball(2), 'halo', '#8ae6ff', [0, 8, 1], [18, 7.8, 18]); }
      legs(K, 3, 7.4, -4.6, 6.4, 7.6, s === 2 ? 'gem' : 'matte', s === 3 ? '#4a6a8a' : s === 2 ? '#2a2436' : mix(rock[0], '#2a1c14', 0.4), 1.4);
    },
    move(P, c, p) { crawl(P, c, p); const k = p.shell == null ? 1 : clamp(p.shell, 0, 1), n = k * PLATES; for (let i = 0; i < PLATES; i++) { const j = (i * 3) % PLATES, w = clamp(n - j, 0, 1), o = P['plate' + i]; o.visible = w > 0.02; o.scale.setScalar(Math.max(0.02, w)); } }
  },
  // ------------------------------------------------ biotic: an axolotl, more of a crown on it each time
  biotic: {
    make(K, s) {
      const pal = [['#ffe4ee', '#ffb0cc', '#ff7aa8'], ['#ffd8e8', '#ff8ab8', '#e0508c'], ['#e8d8ff', '#ff8ad0', '#a048c0'], ['#fff0d0', '#ff8ac0', '#8a48e0']][s], skin = (x, y, z) => ramp(pal, 0.35 - 0.3 * y + 0.12 * wob(x, y, z, 5)), gill = ['#ff4f86', '#ff3a7a', '#ff5ae0', '#ffb82e'][s], p = K.part('body').at(0, 6, 0);
      p.add(ball(3), 'gloss', skin, [0, 0, 3], [5.6, 4.9, 8.6]); p.add(ball(2), 'gloss', '#fff0f4', [0, -1.6, 2], [4.8, 3.8, 7.6]);
      const h = K.part('head').at(0, 7, -7.4); h.add(ball(3), 'gloss', skin, [0, 0, 0], [8, 5.4, 6.2]); eye2(h, 5.2, 2.4, -3, 1.6, '#201024', '#201024'); h.add(ring(0.1, PI * 0.8, 20), 'gloss', '#c03a6a', [0, 0.4, -5.7], [2.6, 1.7, 2], [0.2, 0, PI * 1.1]); for (const q of [-1, 1]) h.add(ball(1), 'gloss', '#ff8ab0', [q * 5.4, 0, -4.1], [1.4, 0.9, 0.6]);
      for (const q of [-1, 1]) for (let i = 0; i < 3; i++) { const g = K.part(`gill${i}${q < 0 ? 'l' : 'r'}`, h).at(q * 6.6, 1.6 + i * 1.3, 1.6 + i * 0.6), l = 8.4 + s * 1.3 - i, a = [0.05, 0.6, 1.1][i]; g.add(tube([[0, 0, 0], [q * cos(a) * l * 0.6, sin(a) * l * 0.6, 1], [q * cos(a) * l, sin(a) * l + 1, 3]], 1.15, 12, 6, u => 1.3 - 0.75 * u), 'gloss', gill); for (let j = 1; j < 7; j++) for (const w of [-1, 1]) { const u = j / 7; g.add(ball(0), 'gloss', mix(gill, '#ffffff', 0.15 + 0.3 * u), [q * cos(a + w * 0.26) * l * u, sin(a + w * 0.26) * l * u + u, 0.6 + 2.6 * u], [1.5, 1, 0.8]); } }
      for (let i = 0; i < 4; i++) K.part('tail' + i).at(0, 6, 10 + i * 3.8).add(ball(2), 'gloss', skin, [0, 0, 0], [3.4 - i * 0.6, 3.4 - i * 0.5, 3.2]).add(ball(2), 'glass', pal[1], [0, 0.6, 0.6], [0.9, 6 - Math.abs(i - 1) * 0.8, 3.6]);
      legs(K, 2, 4.6, -1.5, 8.4, 5, 'gloss', pal[1], 1.35);
      if (s >= 1) for (let i = 0; i < 6; i++) p.add(ball(1), s >= 2 ? 'glow' : 'gloss', s >= 2 ? '#a8fff0' : '#fff0f6', [(i % 2 ? 1 : -1) * 2.6, 4.2 - (i > 3 ? 0.5 : 0), -1 + i * 1.7], [1.1, 0.7, 1.1]);
      if (s >= 2) for (let i = 0; i < 5; i++) { const b = (i - 2) * 0.62; for (let j = 0; j < 5; j++) h.add(ball(0), 'gloss', s === 3 ? '#ffd24a' : ['#ff7ab4', '#ffd84a', '#ffffff'][i % 3], [sin(b) * 5 + cos(j / 5 * TAU) * 1.4, 5.4 + cos(b) * 0.7, -1 - cos(b) * 1.4 + sin(j / 5 * TAU) * 1.4], [1.1, 0.7, 1.1]); h.add(ball(1), 'glow', '#fff0a0', [sin(b) * 5, 6 + cos(b) * 0.7, -1 - cos(b) * 1.4], 0.9); }
      if (s === 3) { for (let i = 0; i < 5; i++) { const b = (i - 2) * 0.55; h.add(cone(5), 'metal', '#ffcf3a', [sin(b) * 4.6, 5.4, 0.6 - cos(b) * 2], [1.5, 6.4 - Math.abs(i - 2), 1.5], [0, 0, -b * 0.5]); } h.add(ring(0.16, TAU, 26), 'metal', '#ffcf3a', [0, 5.4, -0.2], [5, 3.4, 5], [PI / 2, 0, 0]); p.add(ball(2), 'halo', '#ffb0e0', [0, 0.5, 0], [17, 6.4, 17]); }
    },
    move(P, c, p) { crawl(P, c, p); }
  }
};
