// How the customize station's right hand holds its spray can, measured on the models themselves (js/station-model.js) with the hand's
// own joints (js/ui/station-rig.js). No browser.
//   node tools/station_grip.mjs                                   → how far each part of the hand is from the can now
//   node tools/station_grip.mjs solve '{"v":0.06,"s":0.24}' → closes the hand round the can lying there (GRIP's own numbers where
//                                                             none are given), and prints HANDS.can and HANDS.press for it
// Run solve again after a new can, a new hand or another GRIP, and paste what it prints into station-rig.js.
// Distances are in the model's units (the can is .24 long from its middle to its end); under 0 is inside the can.
import fs from 'fs';
import path from 'path';
import vm from 'vm';
import zlib from 'zlib';
import { fileURLToPath } from 'url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const PALM = 4, NAMES = ['first', 'middle', 'ring', 'little'], bone = (f, k) => 5 + f * 3 + k, THUMB = [17, 18];   // the arm's bones: 4 the palm, 5-16 the fingers, 17 and 18 the thumb

export function load(root = ROOT) {
  const w = {}, ui = {add(n, m) { this[n] = m; }}, run = (f, g) => vm.runInNewContext(fs.readFileSync(path.join(root, f), 'utf8'), g);
  run('js/station-model.js', {window: w}); run('js/ui/station-rig.js', {LFUI: ui, Math, Float32Array, Array, Object});
  const R = ui.stationRig, {pt, dot, add, norm} = R.math, arm = unpack(w.LFStationModel.arm), can = unpack(w.LFStationModel.can);

  // the can's outline: how wide it is at each height (the bits with no points in them drawn straight between)
  const wide = []; for (const p of can.P) { const k = Math.round((p[2] + 1) * 50); wide[k] = Math.max(wide[k] || 0, Math.hypot(p[0], p[1])); }
  for (let k = 0; k < 101; k++) if (!wide[k]) { let j = k; while (j < 101 && !wide[j]) j++; const b = j < 101 ? wide[j] : 0, a = wide[k - 1] ?? b; wide[k] = k < 3 || k > 97 ? 0 : a + (b - a) / (j - k + 1); }
  const width = z => { const x = (z + 1) * 50, k = Math.floor(x); return k < 0 || k >= 100 ? 0 : wide[k] + (wide[k + 1] - wide[k]) * (x - k); };
  // the points that go with each bone
  const V = {}; arm.P.forEach((_, i) => { const s = arm.S[i], b = s[2] > .5 ? s[1] : s[0]; if (b >= PALM) (V[b] = V[b] || []).push(i); });
  for (const b in V) V[b] = V[b].filter((_, k) => k % (V[b].length > 600 ? 5 : 2) === 0);

  const skin = (F, i) => { const s = arm.S[i], p = arm.P[i], at = b => b < 5 ? p : pt(F[b - 5], p); const a = at(s[0]); if (s[2] === 0) return a; const b = at(s[1]); return a.map((v, k) => v + (b[k] - v) * s[2]); };
  function lying(G) {                                         // the can where G says: how far anything in the hand's frame is from it
    const m = R.inHand(G), s = Math.hypot(m[0], m[1], m[2]), ax = [0, 4, 8].map(i => [m[i] / s, m[i + 1] / s, m[i + 2] / s]), c = [m[12], m[13], m[14]];
    const loc = p => { const q = add(p, c, -1); return ax.map(a => dot(q, a) / s); };
    const dist = p => {
      const q = loc(p), r = Math.hypot(q[0], q[1]); if (Math.abs(q[2]) > .955) return Math.hypot(Math.max(0, r - .15 - (q[2] < 0 ? .28 : 0)), Math.abs(q[2]) - .955) * s;
      let d = r - width(q[2]); if (d < 0 && q[2] > .4) d = Math.max(d, q[2] - .955); else if (d < 0 && q[2] < -.8) d = Math.max(d, -(q[2] + .955)); return d * s;
    };
    return {m, c, loc, dist, up: ax[2]};
  }
  const near = (F, C, b) => { let m = 9; for (const i of V[b]) m = Math.min(m, C.dist(b === PALM ? arm.P[i] : skin(F, i))); return m; };
  const pad = (F, C, gap = 0) => { const p = pt(F[2], R.hp(-.158, -.185, -.040)), b = pt(F[2], R.hp(-.158, -.185, 0)), top = add(pt(C.m, [0, 0, .955]), C.up, gap); return {off: Math.hypot(...add(p, top, -1)), press: -dot(norm(add(p, b, -1)), C.up)}; };   // the first finger's pad: how far from the button, and how squarely down on it
  return {R, arm, can, V, skin, lying, near, pad};
}
function unpack(M) {                                          // a model as js/ui/station-gl.js has it: P its points, S their bones (one, the other, how much of the other)
  const b = zlib.inflateSync(Buffer.from(M.mesh, 'base64')), {verts: n, tris: t, c, h} = M.meta, P = [], S = []; let o = n * 10 + t * 6 + n * 3;
  for (let i = 0; i < n; i++) { P.push([0, 1, 2].map(k => c[k] + Math.max(-1, b.readInt16LE(i * 6 + k * 2) / 32767) * h[k])); S.push([b[o + i * 3], b[o + i * 3 + 1], b[o + i * 3 + 2] / 255]); }
  return {P, S};
}

// how a hand (one of HANDS) lies on the can: the gap under the palm, each finger's three bones, the thumb's two, and the first finger's pad on the button
export function touch(M, hand, grip) {
  const {R} = M, C = M.lying(grip), F = R.fingers(R.flat(hand)), gap = b => +M.near(F, C, b).toFixed(4), p = M.pad(F, C), out = {palm: gap(PALM)};
  NAMES.forEach((n, f) => { out[n] = [0, 1, 2].map(k => gap(bone(f, k))); }); out.thumb = THUMB.map(gap); out.button = {off: +p.off.toFixed(4), press: +p.press.toFixed(3)}; return out;
}

// ---------- closing the hand round it ----------
function solve(M, G, o = {}) {
  const {R, near, lying, pad} = M, {pt, dot, add} = R.math, {hp} = R, C = lying(G), c = R.flat(R.HANDS.flat).map(() => 0); c[14] = o.spread ?? 0;
  let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  // the three fingers: each joint, from the knuckle out, bends till something past it touches
  const MAX = [1.5, 1.6, 1.15];
  for (const f of [1, 2, 3]) for (let k = 0; k < 3; k++) { const j = f * 3 + k; c[j] = k ? 0 : -.2; for (let a = c[j]; a < MAX[k]; a += .02) { c[j] = a; const F = R.fingers(c); if ([0, 1, 2].slice(k).some(q => near(F, C, bone(f, q)) < -.003)) { c[j] = a - .02; break; } } }
  // the first finger on the button and the thumb round the other side are looked for: clear of the can, and of each other
  const LINE = [[[-.075, .03], [-.103, -.062], [-.138, -.138], [-.175, -.23]], [[.005, .005], [-.018, -.078], [-.052, -.158], [-.09, -.255]]], THUMB_LINE = [[-.13, .115], [-.195, .03], [-.25, -.06]];
  const line = (F, f) => { const J = f < 4 ? LINE[f] : THUMB_LINE; return J.slice(1).map((p, k) => { const T = F[f * 3 + k]; return [pt(T, hp(...J[k])), pt(T, hp(...p))]; }); };
  const between = ([a, b], [p, q]) => { let m = 9; for (let i = 0; i <= 6; i++) for (let j = 0; j <= 6; j++) m = Math.min(m, Math.hypot(...add(add(a, add(b, a, -1), i / 6), add(p, add(q, p, -1), j / 6), -1))); return m; };
  const past = (x, L) => x.reduce((e, v, i) => e + 40 * Math.max(0, L[i][0] - v, v - L[i][1]), 0);
  const search = (f, L, from, n = 1500) => { let best = null; for (const x0 of from) { let x = x0.slice(), e = f(x), st = L.map(l => (l[1] - l[0]) * .2); for (let i = 0; i < n; i++) { const y = x.map((v, k) => v + st[k] * (rnd() * 2 - 1) * (rnd() < .5 ? 1 : .15)), g = f(y); if (g < e) { x = y; e = g; } if (i % 120 === 119) st = st.map(v => v * .72); } if (!best || e < best.e) best = {x, e}; } return best; };
  const LI = [[-.35, 1.45], [0, 1.5], [0, 1.1], [-.1, .95], [-1.3, 1.3]], first = x => { const d = c.slice(); [d[0], d[1], d[2], d[15], d[16]] = x; return d; };
  const firstCost = (x, gap = 0) => {
    const F = R.fingers(first(x)), p = pad(F, C, gap), a = line(F, 0), b = line(F, 1); let e = 90 * p.off + 1.6 * (1 - p.press) + past(x, LI);
    for (let k = 0; k < 3; k++) e += 260 * Math.max(0, (k === 2 ? -.004 : .002) - near(F, C, bone(0, k)));
    for (const s of a.slice(1)) for (const q of b) e += 60 * Math.max(0, .078 - between(s, q)); e += 60 * Math.max(0, .07 - between(a[0], b[1]));
    return e + .10 * Math.abs(x[4]) + .12 * Math.abs(x[3]) + .25 * Math.max(0, -x[0]);
  };
  const press = search(firstCost, LI, [[.6, .9, .5, .5, .8], [.2, 1, .8, .7, .4], [.6, .9, .5, .5, -.8], [.3, .6, .4, .2, 0]]); Object.assign(c, first(press.x));
  const LT = [[-.5, 1.1], [-.2, 1.2], [-1.4, 1.4], [-1.6, 1.6]], thumb = x => { const d = c.slice(); [d[12], d[13], d[17], d[18]] = x; return d; }, HV = [0, .825, .5651], HN = [0, -.5651, .825];
  const thumbCost = x => {
    const F = R.fingers(thumb(x)), q = pt(F[13], hp(-.245, -.045)), r = add(q, C.c, -1), end = near(F, C, THUMB[1]), t = line(F, 4); let e = 120 * Math.max(0, -.003 - end) + 25 * Math.max(0, end) + 200 * Math.max(0, -.002 - near(F, C, THUMB[0])) + past(x, LT);
    e += 1.1 * Math.abs(Math.atan2(dot(r, HV), -dot(r, HN)) - (o.round ?? .75)) + 2.2 * Math.abs(C.loc(q)[2] - (o.high ?? .12));   // (round: how far round the can its end goes; high: and how high up it)
    for (const f of [0, 1]) for (const s of line(F, f)) for (const z of t) e += 50 * Math.max(0, (f ? .08 : .082) - between(s, z)); return e + .12 * Math.abs(x[2]) + .12 * Math.abs(x[3]);
  };
  const now = R.HANDS.can; Object.assign(c, thumb(search(thumbCost, LT, [[...now.t, ...now.to]]).x));               // (from where it is now: under the can's shoulder, in sight. Folded away behind the hand touches as well, and looks broken)
  const rest = search(x => firstCost(x, o.lift ?? .02) + .3 * x.reduce((s, v, i) => s + Math.abs(v - press.x[i]), 0), LI, [press.x], 900);   // resting: the same finger just off the button
  const hand = d => { const r = d.map(v => +v.toFixed(2)); return {i: r.slice(0, 3), m: r.slice(3, 6), r: r.slice(6, 9), p: r.slice(9, 12), t: r.slice(12, 14), s: r[14], io: r.slice(15, 17), to: r.slice(17, 19)}; };
  return {can: hand(first(rest.x)), press: hand(first(press.x))};
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  const M = load(), show = (n, h, g) => { console.log(`${n}:`); for (const [k, v] of Object.entries(touch(M, h, g))) console.log(`  ${k.padEnd(7)}${Array.isArray(v) ? v.join('  ') : typeof v === 'object' ? `${v.off} away, ${v.press} square on (1 is straight down)` : v}`); };
  if (process.argv[2] === 'solve') { const g = Object.assign({}, M.R.GRIP, JSON.parse(process.argv[3] || '{}')), r = solve(M, g, JSON.parse(process.argv[4] || '{}')); console.log('GRIP ' + JSON.stringify(g)); for (const n of ['can', 'press']) { console.log(n + ' ' + JSON.stringify(r[n])); show(n, r[n], g); } }
  else for (const n of ['can', 'press']) show(n, M.R.HANDS[n]);
}
