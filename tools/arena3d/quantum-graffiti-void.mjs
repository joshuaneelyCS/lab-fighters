// QuantumGraffitiVoid: "Quantum Tide", a living ocean of spray paint in a black void, under and round an arena that floats over it.
// Any arena's outer floor can be this in place of a ground (js/arena-kit.js: a deck with a `tide`; the Quantum Graffiti arena's has one):
// room.mjs builds it then, and nothing else in the game knows about it.
//
//   const V = new QuantumGraffitiVoid({most: 60000})
//   group.add(V.group)
//   V.arena([x0, y0, x1, y1])          the arena it lies under, its edge included (board units): nothing of it is ever seen over that
//   V.set({density: 1.2, ...})         any of PARAMS (what is left out stays); V.reset({...}) starts again from the defaults
//   V.look(camera, still)              each frame, before drawing: still: a battle's camera, that stands still
//   V.update(seconds since the last frame, half the canvas's height in pixels)
//   V.dispose()
//
// How it works. Nothing is kept or moved here from frame to frame: each particle is four random numbers, and the graphics chip works out
// where it is from those and from the tide's phases (uP), so the CPU's share is a dozen additions a frame, whatever their number.
//   where     The numbers pick a point of what the camera sees round the arena (uF, uHole), carried on down its line of sight to the
//             sheet of paint below. So all of them are where they can be seen, on a phone as on a tablet, and none is wasted under the
//             arena. The number drawn follows the size of that (drawRange); a camera that moves gets a fixed, wide sea instead.
//   the tide  Four long eddies bend the sheet, storms in places tear at it, and five swells cross it, each its own way and at its
//             own speed. A swell gathers the paint at its crest (as water does: Gerstner's waves) so far that it folds over itself, and
//             the folds are the bright veils. Every wave is a phase that turns, so there is no loop and nothing ever starts over.
//   currents  Each particle also drifts along the eddies for its life (8-16 s), and fades in and out at the ends of it, each at its own time.
//   kinds     powder and flecks (a few big ones, ragged like splattered paint), a deeper sheet, seen through the gaps; spray puffs (a can's burst: a dense middle,
//             a speckled edge); paint that breaks away, floats up and dissolves; and a few glowing motes. Under them lies the paint's body: the
//             sheet itself as a grid, its finest powder worked out for each pixel (MIST).
//   blending  Paint covers what is under it a little, mist and glow only add light. Colours are the screen's own (no tone mapping).
import { Group, Mesh, Points, BufferGeometry, BufferAttribute, ShaderMaterial, Vector3, Vector4, Color, Sphere, Matrix4, CustomBlending, AddEquation, OneFactor, OneMinusSrcAlphaFactor, ZeroFactor, SRGBColorSpace, DoubleSide } from 'three';

const TAU = Math.PI * 2;
// what can be set, for the developer's panel (js/ui/dev.js) and an arena's own entry (js/arena-kit.js: DECKS). [default, least, most, step]
export const PARAMS = {
  density: { name: 'Particle density', v: [1, 0.1, 2.5, 0.05] },
  size: { name: 'Particle size', v: [1, 0.4, 2.5, 0.05] },
  amplitude: { name: 'Wave amplitude', v: [1, 0, 2.5, 0.05] },
  frequency: { name: 'Wave frequency', v: [1, 0.4, 2.5, 0.05] },
  speed: { name: 'Wave speed', v: [1, 0, 3, 0.05] },
  turbulence: { name: 'Turbulence', v: [1, 0, 2.5, 0.05] },
  glow: { name: 'Glow', v: [1, 0, 2.5, 0.05] },
  pulse: { name: 'Pulsation speed', v: [1, 0, 3, 0.05] },
  darkness: { name: 'Background darkness', v: [0.94, 0, 1, 0.01] },
  depth: { name: 'Depth', v: [120, 40, 400, 5] },            // how far under the arena the sheet lies (board units)
  opacity: { name: 'Opacity', v: [1, 0, 1.5, 0.05] },
  palette: { name: 'Colours', v: ['#17d9f2', '#7a2cf0', '#ff27b4', '#ff8a1e', '#a6f011'] }   // cyan, violet, magenta, a little orange, acid green: poured into each other in this order, round and round
};
const DEFAULTS = Object.fromEntries(Object.entries(PARAMS).map(([k, p]) => [k, k === 'palette' ? p.v : p.v[0]]));
const hex = s => typeof s === 'string' && /^#[0-9a-f]{6}$/i.test(s);
export function tideValues(o = {}, from = DEFAULTS) {        // checked values: numbers kept within their range, what is missing or wrong as it was
  const out = {};
  for (const [k, p] of Object.entries(PARAMS)) {
    const v = o && o[k];
    if (k === 'palette') out[k] = Array.isArray(v) && v.length === p.v.length && v.every(hex) ? v.map(s => s.toLowerCase()) : from[k].slice();
    else out[k] = typeof v === 'number' && isFinite(v) ? Math.max(p.v[1], Math.min(p.v[2], v)) : from[k];
  }
  return out;
}

// A developer's own settings, for the panels that change them (js/ui/tide.js in the game, the arena editor): kept on this device only, and
// laid over what the arena sets for itself (js/arena-kit.js: DECKS). room: the room that has the ocean (room.mjs), if there is one yet
export function tideSettings(room) {
  const KEY = 'lf.tide'; let own = {};
  try { own = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) {}
  const keep = () => { try { if (Object.keys(own).length) localStorage.setItem(KEY, JSON.stringify(own)); else localStorage.removeItem(KEY); } catch (e) {} if (room()) room().retide(); };
  return {
    PARAMS, get own() { return Object.assign({}, own); }, get on() { return !!(room() && room().tide); }, get values() { return room() && room().tide ? room().tide.values : tideValues(own); },
    set(v) { const all = tideValues(v, this.values); for (const k in v) if (k in PARAMS) own[k] = all[k]; keep(); return this.values; },
    reset() { own = {}; keep(); return this.values; }
  };
}

// how fast each phase turns, radians a second: 0-3 the eddies, 4-5 where the storms are, 6-8 the storms' own, 9-12 and 16 the swells, 13 the colours'
// slow wandering, 14-15 the gaps. Different speeds and both ways round, so it is never twice the same
const SPIN = [0.21, -0.17, 0.26, -0.31, 0.13, -0.11, 0.62, -0.74, 0.88, 0.62, 0.79, -0.94, 1.18, 0.045, 0.16, -0.12, 1.42];

const TIDE = /* glsl */`
uniform float uP[17];
uniform vec4 uF, uHole;               // what the camera sees of the floor's plane, and the arena in it (x0, y0, x1, y1)
uniform vec3 uEye;                    // where it is seen from: x, up, down the board
uniform vec4 uW;                      // the swell's height, how close the waves are, turbulence, how deep the sheet lies
uniform vec4 uL;                      // glow, opacity, how dark the void is, how far a pulse has come (radians)
uniform vec3 uC[5];

vec2 dirOf(float a) { return vec2(cos(a), sin(a)); }
// one wave's push: k: which way it runs and how close its crests are; turn: 0 it gathers along its way, 1 it slides across it (a current)
vec2 shove(vec2 p, vec2 k, float ph, float turn) {
  float t = dot(p, k) + ph; vec2 d = normalize(k);
  return mix(d * cos(t), vec2(-d.y, d.x) * sin(t), turn);
}
vec2 eddies(vec2 p, float f) {
  p += shove(p, vec2(0.0143, 0.0044) * f, uP[0], 0.86) * (30.0 / f);
  p += shove(p, vec2(-0.0070, 0.0205) * f, uP[1], 0.80) * (23.0 / f);
  p += shove(p, vec2(0.0226, 0.0290) * f, uP[2], 0.74) * (17.0 / f);
  p += shove(p, vec2(0.0480, -0.0350) * f, uP[3], 0.70) * (11.0 / f);
  return p;
}
void swell(inout vec3 o, vec2 k, float a, float ph) {
  float t = dot(o.xy, k) + ph, s = length(k);
  o.xy += k / s * (a * 1.9 * cos(t)); o.z += a * sin(t);
}
// where the paint resting at q is now: across, down the board, and how high over the sheet; storm: how rough it is there (0-1)
vec3 tide(vec2 q, float rough, out float storm) {
  float f = uW.y;
  vec2 p = eddies(q, f);
  storm = smoothstep(0.42, 0.95, 0.5 + 0.5 * sin(p.x * 0.0127 * f + uP[4] + 1.6 * sin(p.y * 0.0104 * f + uP[5])));
  float b = uW.z * rough * (0.22 + storm);
  p += shove(p, vec2(0.061, 0.083) * f, uP[6], 0.55) * (7.2 * b / f);
  p += shove(p, vec2(-0.151, 0.067) * f, uP[7], 0.60) * (4.4 * b / f);
  p += shove(p, vec2(0.118, -0.243) * f, uP[8], 0.65) * (2.6 * b / f);
  vec3 o = vec3(p, 0.0); float a = uW.x * rough;
  float e = sin(p.x * 0.0089 * f - p.y * 0.0063 * f + uP[5]), g = sin(p.x * 0.0051 * f + p.y * 0.0107 * f - uP[4]);   // each swell rises and dies down in places, so the crests never make a grid
  swell(o, vec2(0.0274, 0.0073) * f, 12.5 * a * (0.75 + 0.45 * e), uP[9]);
  swell(o, vec2(0.0082, 0.0386) * f, 8.6 * a * (0.72 - 0.48 * e), uP[10]);
  swell(o, vec2(0.0382, -0.0410) * f, 6.6 * a * (0.72 + 0.5 * g), uP[11]);
  swell(o, vec2(0.0529, 0.0587) * f, 4.6 * a * (0.7 - 0.5 * g), uP[12]);
  swell(o, vec2(-0.0709, 0.0815) * f, 3.0 * a * (0.75 + 0.45 * e * g), uP[16]);
  return o;
}
// the paint's colour at c, once round from 0 to 1: broad bands that pour into each other, the fourth (orange) a narrow one
vec3 paint(float c) {
  c = fract(c);
  float at[6]; at[0] = 0.0; at[1] = 0.23; at[2] = 0.46; at[3] = 0.655; at[4] = 0.765; at[5] = 1.0;
  vec3 o = uC[0];
  for (int i = 0; i < 5; i++) {
    float t = smoothstep(0.08, 0.92, clamp((c - at[i]) / (at[i + 1] - at[i]), 0.0, 1.0));
    o = mix(o, i == 4 ? uC[0] : uC[i + 1], t);
  }
  return o;
}
float bands(vec2 q) {                 // which colour the sheet has at q
  return 0.12 + q.x * 0.00138 - q.y * 0.00104 + 0.085 * sin(q.x * 0.0117 + q.y * 0.0062 + uP[14]) + 0.06 * sin(q.y * 0.0193 - q.x * 0.0071 + uP[15]) + uP[13] / ${TAU.toFixed(7)};
}
float gaps(vec2 p) {                  // where the sheet has worn thin and the deep shows through: 0 a hole, 1 thick paint
  float n = sin(p.x * 0.0217 + uP[14] + 1.3 * sin(p.y * 0.0171 + uP[15])) + sin(p.y * 0.0262 - p.x * 0.0093 - uP[14] * 1.0) + 0.6 * sin(p.x * 0.043 + p.y * 0.037 + uP[15]);
  return smoothstep(-1.5, 1.15, n);
}
float pulse(float c, float ph) { return 1.0 + 0.15 * sin(uL.w + c * 12.566 + ph) + 0.06 * sin(uL.w * 2.0 - c * 18.85); }
vec2 onFloor(vec3 p) { return uEye.xz + (p.xz - uEye.xz) * uEye.y / max(1.0, uEye.y - p.y); }   // where the battle's eye sees it against the floor's plane
float past(vec2 f) { vec2 d = max(uHole.xy - f, f - uHole.zw); return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); }   // how far out from the arena (under it: less than 0)
vec2 carry(vec2 f, float y) { return uEye.xz + (f - uEye.xz) * (uEye.y - y) / uEye.y; }        // a point of the floor's plane, down (or up) its line of sight to the height y
`;

const POINT_V = /* glsl */`
attribute float aT;                   // when its life began (and position: where in what is seen, across and out, and which kind it is)
attribute vec4 aB;                    // how big, its colour's own turn, and two more
uniform float uBig; uniform vec4 uCut; uniform vec4 uN;   // uBig: how big they all are; uCut: how much of the sea is past the far end, past yours, left and right (up to 1); uN: pixels a unit at a unit's distance, the lives gone by, how much more of it lies near the arena, the biggest a point may be
varying vec4 vC; varying vec4 vK;     // vK (what the fragment shader makes of it): 0 powder, 1 a fleck, 2 a mote; its shape's seed; how far it has dissolved; how long it is drawn out
varying vec2 vR;
${TIDE}
vec2 place(vec2 r) {                  // a point round the arena: evenly over the four strips
  const float IN = 26.0;              // (and a little in under its edge, so the tide comes out from beneath it)
  vec4 h = uHole + vec4(IN, IN, -IN, -IN);
  float u = r.x, v = pow(r.y, uN.z);
  if (u < uCut.x) { u /= uCut.x; return vec2(mix(uF.x, uF.z, u), mix(h.y, uF.y, v)); }
  if (u < uCut.y) { u = (u - uCut.x) / (uCut.y - uCut.x); return vec2(mix(uF.x, uF.z, u), mix(h.w, uF.w, v)); }
  if (u < uCut.z) { u = (u - uCut.y) / (uCut.z - uCut.y); return vec2(mix(h.x, uF.x, v), mix(h.y, h.w, u)); }
  u = (u - uCut.z) / (1.0 - uCut.z); return vec2(mix(h.z, uF.z, v), mix(h.y, h.w, u));
}
float rnd(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
void main() {
  float kind = position.z, rate = 0.75 + 0.25 * floor(aB.w * 3.999), turn = aT + uN.y * rate, age = fract(turn), life = floor(mod(turn, 16.0));
  float look = 0.0, big = aB.x * aB.x, size = 0.85 + 0.6 * aB.z, lum = 1.0, a = smoothstep(0.0, 0.16, age) * smoothstep(1.0, 0.8, age), y0 = -uW.w, rough = 1.0, up = 0.0, hue = (aB.y - 0.5) * 0.09, gone = 0.0, along = 1.0;
  vec2 r = position.xy, off = vec2(0.0);
  if (aB.y > 0.955) hue = (aB.y - 0.955) * 22.0;                                  // a few of any colour among the rest
  if (aB.x > 0.9) { look = 1.0; size = mix(1.9, 5.4, pow((aB.x - 0.9) * 10.0, 3.0)); along = mix(0.42, 1.0, aB.z); }   // flecks, a few of them big
  if (kind < 0.16) {                  // the deeper sheets
    y0 *= 2.1 + 2.6 * aB.z; rough = 1.5; lum = 0.42 - 0.22 * aB.z; hue += 0.17;
  } else if (kind < 0.24) {           // a spray can's puff: those of one puff share its place, new each life
    float id = floor(r.x * 26.0), at = age; rate = 0.75 + 0.25 * floor(rnd(id) * 3.999); turn = rnd(id + 7.0) + uN.y * rate; age = fract(turn); life = floor(mod(turn, 16.0));
    float g = sqrt(-2.0 * log(max(0.0009, r.y))), th = aT * ${TAU.toFixed(5)}, open = 1.0 - pow(1.0 - age, 3.0);
    r = vec2(rnd(id * 3.1 + life * 1.7), rnd(id * 5.3 + life * 2.9)); off = dirOf(th) * g * mix(4.0, 14.0 + 9.0 * rnd(id + 3.0), open);
    a = smoothstep(0.0, 0.07, age) * pow(1.0 - age, 1.3); lum = 1.35; hue = 0.33 * (rnd(id + 11.0) - 0.5) + (aB.y - 0.5) * 0.05; up = 10.0 + 14.0 * open;
    if (g > 1.7) size *= 1.5;         // (overspray: coarser at its edge)
  } else if (kind < 0.29) {           // broken away: up out of the sheet, drifting, coming apart
    up = age * (50.0 + 0.9 * uW.w * aB.z + 40.0 * aB.z); a = smoothstep(0.0, 0.1, age) * smoothstep(1.0, 0.45, age); gone = age * age; lum = 1.2; size *= 1.0 + 0.5 * age;
    off = vec2(sin(age * 7.0 + aB.y * 40.0), cos(age * 6.0 + aB.x * 31.0)) * 13.0 * age;
  } else if (kind < 0.302) { look = 2.0; size = mix(8.0, 17.0, big); up = 5.0; }   // a mote
  vec2 f = place(r), q = carry(f, y0) + off;
  float storm;
  q += (eddies(q, uW.y) - q) * (age - 0.5) * 0.85;                                 // carried along by the currents
  vec3 o = tide(q, rough, storm);
  vec3 p = vec3(o.x, min(y0 + o.z + up, 46.0), o.y);
  float crest = o.z / max(1.0, 22.0 * uW.x * rough), c = bands(q) + hue, thick = gaps(q);
  lum *= mix(0.4, 1.18, smoothstep(-0.9, 0.95, crest)) * mix(0.16, 1.0, thick) * (1.0 + 0.3 * storm);
  if (look > 1.5) { float b = 0.5 + 0.5 * sin(uL.w * (0.7 + 0.25 * floor(aB.z * 4.0)) + aB.y * 40.0); lum = (0.25 + 0.75 * b * b) * mix(0.4, 1.0, thick) * 1.15 * uL.x; }
  else lum *= pulse(c, aB.z * 1.2);
  // never over the arena: what has floated up above the floor goes out before this frame's eye would see it against the arena
  if (p.y > -4.0) { vec2 g = cameraPosition.xz + (p.xz - cameraPosition.xz) * cameraPosition.y / max(1.0, cameraPosition.y - p.y); float r = 0.5 * size * uBig; a *= smoothstep(r + 3.0, r + 13.0, past(g)); }
  // the arena stands in its own light: the paint is darker along its edge, and out at the rim of the sea it thins away
  vec2 s = onFloor(p); lum *= mix(0.4, 1.0, smoothstep(-8.0, 24.0, past(s)));
  if (uN.z > 1.01) { vec2 e = min(f - uF.xy, uF.zw - f); a *= smoothstep(0.0, 260.0, min(e.x, e.y)); }
  vec4 mv = viewMatrix * vec4(p, 1.0);
  float px = size * uBig * uN.x / max(1.0, -mv.z);
  if (look > 1.5) px = min(px, uN.w * 2.0); else px = min(px, uN.w);
  if (px < 1.25) { a *= px / 1.25; px = 1.25; }                                    // too small for the screen: as big as it can be, and fainter
  if (px < 3.2 && look > 0.5 && look < 1.5) look = 0.0;                            // (a fleck that small has no shape)
  vec3 col = paint(c);
  col = mix(col, vec3(1.0), look > 1.5 ? 0.3 : 0.16 * smoothstep(0.5, 1.2, crest));
  if (look > 0.5 && look < 1.5) col *= 0.82 + 0.36 * aB.w;                         // paint, not light: each fleck a shade of its own
  vC = vec4(col * lum, a * uL.y); vK = vec4(look, aB.y * 6.0 + aT, gone, along); vR = dirOf(aB.w * 6.2831 + 0.4 * age);
  gl_Position = a <= 0.003 ? vec4(2.0, 2.0, 2.0, 1.0) : projectionMatrix * mv; gl_PointSize = px;
}`;

const POINT_F = /* glsl */`
varying vec4 vC; varying vec4 vK; varying vec2 vR;
void main() {
  vec2 p = gl_PointCoord * 2.0 - 1.0; float a, cover;
  if (vK.x < 0.5) { a = smoothstep(1.05, 0.25, dot(p, p)) * 0.62; cover = 0.35; }
  else if (vK.x < 1.5) {              // a fleck of paint: ragged, drawn out one way, with a drop or two flung off it; it comes apart from its edge
    p = vec2(dot(p, vR), dot(p, vec2(-vR.y, vR.x))); vec2 d = p - vec2(0.72, 0.2 * sin(vK.y * 9.0)); p.x += 0.12; p.y /= vK.w;
    float t = atan(p.y, p.x), r = length(p), s = vK.y;
    float edge = 0.62 + 0.13 * sin(t * 3.0 + s * 7.0) + 0.09 * sin(t * 5.0 - s * 11.0) + 0.06 * sin(t * 9.0 + s * 17.0) - vK.z * (0.55 + 0.4 * sin(t * 7.0 + s * 23.0));
    a = max(smoothstep(edge + 0.1, edge - 0.14, r), smoothstep(0.17, 0.08, length(d)) * step(vK.z, 0.3)) * 0.92; cover = 0.95;
  } else {                            // a mote: a small bright middle in a soft halo
    float r = dot(p, p); a = exp(-r * 46.0) + 0.2 * exp(-r * 5.0) * (1.0 - r) * step(r, 1.0); cover = 0.0;
  }
  a *= vC.a; gl_FragColor = vec4(vC.rgb * a, a * cover);
}`;

// the body of the paint: the sheet as a grid, its powder worked out for every pixel from where the paint there came from, so it moves,
// gathers, stretches and folds with it (where it has folded over itself the layers add up: the veils). Drawn twice, the deeper sheet first
const MIST_V = /* glsl */`
varying vec3 vC; varying vec3 vD; varying vec3 vQ;            // vC, vD: its two colours; vQ: where the paint came from, and how thick it is
uniform float uWide; uniform vec4 uGrid; uniform vec4 uSheet; // uGrid: how the grid's rows are shared out (past the far end, beside the arena, past yours); uSheet: how deep it lies (shares of the depth), how bright, how rough, its colours' turn
${TIDE}
void main() {
  vec2 g = position.xy, lo = uF.xy - 46.0, hi = uF.zw + 46.0;
  float y = g.y < uGrid.x ? mix(lo.y, uHole.y + 30.0, g.y / uGrid.x) : g.y < uGrid.y ? mix(uHole.y + 30.0, uHole.w - 30.0, (g.y - uGrid.x) / (uGrid.y - uGrid.x)) : mix(uHole.w - 30.0, hi.y, (g.y - uGrid.y) / (1.0 - uGrid.y));
  float y0 = -uW.w * uSheet.x, st, s2;
  vec2 f = vec2(mix(lo.x, hi.x, g.x), y), q = carry(f, y0) + 370.0 * (uSheet.x - 1.0);
  vec3 o = tide(q, uSheet.z, st), ox = tide(q + vec2(4.0, 0.0), uSheet.z, s2), oy = tide(q + vec2(0.0, 4.0), uSheet.z, s2);
  vec2 dx = (ox.xy - o.xy) * 0.25, dy = (oy.xy - o.xy) * 0.25;
  float thin = abs(dx.x * dy.y - dx.y * dy.x), dense = clamp(0.95 / (0.3 + thin), 0.3, 2.2), c = bands(q) + uSheet.w, thick = gaps(q);   // thin: how far the sheet is stretched there
  vec3 p = vec3(o.x, min(y0 + o.z - 4.0, -5.0), o.y) - vec3(370.0 * (uSheet.x - 1.0), 0.0, 370.0 * (uSheet.x - 1.0));   // (however high the waves are set, the sheet stays under the arena)
  float crest = smoothstep(-20.0, 22.0, o.z), lum = uSheet.y * dense * mix(0.03, 1.0, thick) * mix(0.42, 1.2, crest) * (1.0 + 0.25 * st) * pulse(c, 0.0) * uL.y;
  lum *= mix(0.4, 1.0, smoothstep(-8.0, 24.0, past(onFloor(p))));
  if (uWide > 0.5) { vec2 e = min(f - uF.xy, uF.zw - f); lum *= smoothstep(-20.0, 300.0, min(e.x, e.y)); }
  vC = mix(paint(c), vec3(1.0), 0.10 * smoothstep(1.3, 2.2, dense)) * lum; vD = paint(c + 0.085) * lum;
  vQ = vec3(q, clamp(dense * mix(0.15, 1.0, thick) * mix(0.6, 1.1, crest), 0.0, 2.0)); gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.0);
}`;
const MIST_F = /* glsl */`
varying vec3 vC; varying vec3 vD; varying vec3 vQ;
uniform vec4 uL; uniform float uBig;
vec3 hash3(vec2 p) { vec3 q = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); q += dot(q, q.yxz + 33.33); return fract((q.xxy + q.yzz) * q.zyx); }
float speck(vec2 p, float share, out float h) {   // one grain of powder to a square, somewhere in it, of its own size; share: how many of the squares have one
  vec2 i = floor(p); vec3 r = hash3(i); h = r.z; float w = 0.5 * (fwidth(p.x) + fwidth(p.y)), s = mix(0.2, 0.44, r.z * r.z);
  return smoothstep(s + w, s - w * 0.6, length(p - i - 0.3 - 0.4 * r.xy)) * step(fract(r.x * 7.0 + r.y * 13.0), share);
}
float powder(vec2 q, float px, float share, out float h) {   // powder whose grains are about px pixels apart however far the sheet is stretched: between two sizes, each twice the other
  vec2 a = dFdx(q), b = dFdy(q); float l = -log2(max(1e-4, sqrt(abs(a.x * b.y - a.y * b.x)) + 0.12 * (length(a) + length(b))) * px), i = floor(l), k = exp2(i), h2;
  float u = speck(q * k + i * 13.7, share, h), v = speck(q * k * 2.0 + (i + 1.0) * 13.7, share, h2), t = l - i;
  h = mix(h, h2, t); return mix(u, v, smoothstep(0.25, 0.75, t));
}
void main() {
  float h1, h2, t = vQ.z;
  float a = powder(vQ.xy, 2.7 * uBig, 0.24 + 0.42 * t, h1), b = powder(vQ.yx + 40.0, 6.0 * uBig, 0.03 + 0.09 * t, h2);
  vec3 c = vC * 0.24 * uL.x + mix(vC, vD, h1) * a * (0.55 + 0.75 * h1) + mix(vD, vC, h2) * b * 1.5;
  c = 1.0 - exp(-c * 1.15);                                                                       // (never burnt out, however gathered)
  c += (hash3(gl_FragCoord.xy).x - 0.5) / 255.0 * step(0.003, max(c.r, max(c.g, c.b)));           // (finer than the screen's own steps, so the darkest mist shows no bands)
  gl_FragColor = vec4(max(c, vec3(0.0)), 0.0);
}`;

const DARK_V = /* glsl */`
uniform vec4 uF; uniform vec4 uL; uniform vec4 uW; uniform vec3 uC[5]; uniform float uWide; varying vec3 vC;
void main() {
  vec2 g = position.xy, e = min(g, 1.0 - g); float rim = uWide > 0.5 ? smoothstep(0.0, 0.3, min(e.x, e.y)) : 1.0;
  vC = mix(uC[1], uC[0], 0.2) * (1.0 - uL.z) * 0.3 * rim;
  gl_Position = projectionMatrix * viewMatrix * vec4(mix(uF.x - 300.0, uF.z + 300.0, g.x), -uW.w * 3.6, mix(uF.y - 300.0, uF.w + 300.0, g.y), 1.0);
}`;
const DARK_F = 'varying vec3 vC; void main() { gl_FragColor = vec4(vC, 0.0); }';

const LIGHT = { transparent: true, depthWrite: false, depthTest: true, blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, blendSrcAlpha: ZeroFactor, blendDstAlpha: OneFactor };
const EVERYWHERE = new Sphere(new Vector3(), Infinity);   // (the shaders place it all: nothing here to cull by)
const _m = new Matrix4(), _v = new Vector3(), _w = new Vector3();

export class QuantumGraffitiVoid {
  // most: the most particles it may draw (a phone's quality setting); eye: the battle's camera for an arena, [x, y down the board, z up]
  constructor({ most = 60000, seed = 7 } = {}) {
    this.most = most; this.values = tideValues(); this.calm = 1;   // (calm: how fast all of it goes, under 1 for somebody who asked their phone for less motion)
    this.group = new Group(); this.group.name = 'quantum-tide'; this.group.userData.moves = true;   // (never in the room's still picture: arena3d.mjs, SNAP)
    let s = seed >>> 0 || 1; const rnd = () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    this.phase = SPIN.map(() => rnd() * TAU); this.lives = 0; this.beat = 0;
    const U = this.U = { uP: { value: this.phase }, uF: { value: new Vector4(-60, -170, 460, 960) }, uHole: { value: new Vector4(-12, -12, 412, 812) }, uEye: { value: new Vector3(200, 1570, 820) },
      uW: { value: new Vector4(1, 1, 1, 120) }, uL: { value: new Vector4(1, 1, 0.94, 0) }, uC: { value: DEFAULTS.palette.map(() => new Vector3()) },
      uBig: { value: 1 }, uCut: { value: new Vector4(0.25, 0.5, 0.75, 1) }, uN: { value: new Vector4(1000, 0, 1, 40) }, uWide: { value: 0 }, uGrid: { value: new Vector4(0.36, 0.64, 0, 0) } };
    const A = new Float32Array(most * 3).map(rnd), T = new Float32Array(most).map(rnd), B = new Uint8Array(most * 4).map(() => rnd() * 256);
    const g = this.geo = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(A, 3)); g.setAttribute('aT', new BufferAttribute(T, 1)); g.setAttribute('aB', new BufferAttribute(B, 4, true)); g.boundingSphere = EVERYWHERE;
    this.paint = new Points(g, new ShaderMaterial({ name: 'quantum-tide:paint', uniforms: U, vertexShader: POINT_V, fragmentShader: POINT_F, ...LIGHT }));
    this.paint.name = 'quantum-tide:paint'; this.paint.renderOrder = -4; this.paint.frustumCulled = false;
    const net = (nx, ny) => {
      const G = new Float32Array((nx + 1) * (ny + 1) * 3), I = [], h = new BufferGeometry();
      for (let j = 0, k = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { G[k++] = i / nx; G[k++] = j / ny; k++; if (i < nx && j < ny) { const a = j * (nx + 1) + i, b = a + nx + 1; I.push(a, b, a + 1, a + 1, b, b + 1); } }
      h.setIndex(I); h.setAttribute('position', new BufferAttribute(G, 3)); h.boundingSphere = EVERYWHERE; this.nets.push(h); return h;
    };
    this.nets = [];
    // [how deep (shares of the depth), how bright, how rough, its colours' turn]: the sheet far below, then the one the arena floats over
    this.mist = [[3.1, 0.2, 1.25, 0.3], [1, 0.62, 1, 0]].map((v, i) => {
      const m = new Mesh(i ? net(96, 160) : net(44, 72), new ShaderMaterial({ name: 'quantum-tide:mist', uniforms: { ...U, uSheet: { value: new Vector4(...v) } }, vertexShader: MIST_V, fragmentShader: MIST_F, side: DoubleSide, ...LIGHT }));
      m.name = 'quantum-tide:mist'; m.renderOrder = -6 + i; m.frustumCulled = false; return m;
    });
    // the void itself: black, or (darkness under 1) a breath of the paint's violet
    this.dark = new Mesh(net(10, 10), new ShaderMaterial({ name: 'quantum-tide:void', uniforms: U, vertexShader: DARK_V, fragmentShader: DARK_F, side: DoubleSide, ...LIGHT })); this.dark.name = 'quantum-tide:void'; this.dark.renderOrder = -7; this.dark.frustumCulled = false;
    for (const m of [this.dark, ...this.mist, this.paint]) { m.userData.moves = true; m.castShadow = m.receiveShadow = false; this.group.add(m); }
    this.set({}); this.frame(null);
  }
  // ---------- what a developer sets ----------
  set(o) {
    const v = this.values = tideValues(o, this.values), U = this.U;
    U.uW.value.set(v.amplitude, v.frequency, v.turbulence, v.depth); U.uL.value.set(v.glow, v.opacity, v.darkness, this.beat); U.uBig.value = v.size;
    const c = new Color(); v.palette.forEach((s, i) => { c.setStyle(s, SRGBColorSpace); const h = c.getHex(SRGBColorSpace); U.uC.value[i].set((h >> 16 & 255) / 255, (h >> 8 & 255) / 255, (h & 255) / 255); });
    this.count(); return this.values;
  }
  reset(o = {}) { this.values = tideValues(); return this.set(o); }
  // ---------- where it is ----------
  arena(rect, eye) {                  // the arena it lies under, and the battle's own camera for it: {x, y, z} board units
    this.U.uHole.value.set(...rect); if (eye) this.home = [eye.x, eye.z, eye.y];
    this.frame(null);
  }
  frame(f, eye) {                     // f: what is seen of the floor's plane, [x0, y0, x1, y1]; none: a wide sea, for a camera that moves
    const U = this.U, h = U.uHole.value, wide = !f, F = f || [h.x - 560, h.y - 680, h.z + 560, h.w + 520], e = eye || this.home;
    this.seen = f; U.uF.value.set(...F); if (e) U.uEye.value.set(...e);
    const w = F[2] - F[0], IN = 26, strips = [w * Math.max(1, h.y + IN - F[1]), w * Math.max(1, F[3] - h.w + IN), Math.max(1, h.x + IN - F[0]) * (h.w - h.y - 2 * IN), Math.max(1, F[2] - h.z + IN) * (h.w - h.y - 2 * IN)];
    const all = this.area = strips.reduce((a, b) => a + b); U.uCut.value.set(strips[0] / all, (strips[0] + strips[1]) / all, 1 - strips[3] / all, 1);
    U.uN.value.z = wide ? 1.5 : 1; U.uWide.value = wide ? 1 : 0;
    const L = Math.sqrt(strips[0]), M = Math.sqrt(strips[2] + strips[3]), E = Math.sqrt(strips[1]), T = L + M + E; U.uGrid.value.set(L / T, (L + M) / T, 0, 0);
    this.count();
  }
  count() { this.n = Math.min(this.most, Math.round((this.U.uWide.value ? this.most * 0.8 : this.area * 0.2) * this.values.density)); this.geo.setDrawRange(0, this.n); }
  look(cam, still) {
    if (!still) { if (this.seen) this.frame(null); return; }
    // the corners of the screen on the floor's plane, from this camera
    _m.copy(cam.projectionMatrixInverse).premultiply(cam.matrixWorld); _w.setFromMatrixPosition(cam.matrixWorld);
    let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9;
    for (const [x, y] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      _v.set(x, y, 0.5).applyMatrix4(_m).sub(_w); if (_v.y > -1e-4) return this.look(cam, false);
      const t = -_w.y / _v.y, a = _w.x + _v.x * t, b = _w.z + _v.z * t; x0 = Math.min(x0, a); x1 = Math.max(x1, a); y0 = Math.min(y0, b); y1 = Math.max(y1, b);
    }
    if (x1 - x0 > 2600 || y1 - y0 > 3200) return this.look(cam, false);
    const P = 34, S = this.seen, f = [x0 - P, y0 - P, x1 + P, y1 + P];   // (P: over the edge, so what drifts in from there isn't seen beginning)
    if (S && S.every((v, i) => Math.abs(v - f[i]) < 9)) return;           // (the same, give or take a shake)
    this.frame(f, [_w.x, _w.y, _w.z]);
  }
  // ---------- each frame ----------
  update(dt, half, cam) {
    const v = this.values, d = Math.max(0, Math.min(0.1, dt || 0)) * this.calm, P = this.phase;
    for (let i = 0; i < P.length; i++) P[i] = (P[i] + SPIN[i] * d * (i === 13 ? Math.min(1, v.speed) : v.speed) + TAU) % TAU;
    this.lives = (this.lives + d * 0.085 * Math.max(0.35, v.speed)) % 64;   // (64: every rate comes out whole there, so its going back to 0 can't be seen)
    this.beat = (this.beat + d * 0.85 * v.pulse) % (TAU * 20);
    this.U.uL.value.w = this.beat; const N = this.U.uN.value; N.y = this.lives; if (half && cam) { N.x = half * cam.projectionMatrix.elements[5]; N.w = Math.max(10, half * 0.022); }
  }
  dispose() { this.geo.dispose(); for (const h of this.nets) h.dispose(); for (const m of this.group.children) m.material.dispose(); if (this.group.parent) this.group.parent.remove(this.group); }
}
QuantumGraffitiVoid.PARAMS = PARAMS; QuantumGraffitiVoid.DEFAULTS = DEFAULTS;
