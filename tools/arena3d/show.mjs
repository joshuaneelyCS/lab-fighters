// The arena's light show, drawn: the song that is on, in light on the floor and up the walls (js/show.js says what plays when, and why
// it comes from one end of the board; built into js/arena3d.js with arena3d.mjs).
//
// Two draws, both light laid over what is there (premultiplied, as fx.mjs's), under everything that stands or lies on the board:
//   the floor   the song's pattern (tiles, cracked ice, venom running in veins, slow waves) lit piece by piece by the song's bands; a low wave
//               rolling up from the Aux player's end with each kick; the sweep of a drop; the roll of a hit. Strongest along the walls and
//               faint down the middle, where the fight is.
//   the walls   the light tubes at their foot beating with the kick, a glint running up them, and over them the song's bands standing in
//               the glass as columns of light, the low ones nearest the Aux player's end
// The pattern is worked out once for each song, into a small picture (R: which piece, G: how far from its edge, B: where it is in the
// pattern's own order), so the floor costs one look at it a pixel, whatever the pattern.
//
// draw(s, B): s is the frame's show (index.html: show3d) or null: {look, col, col2 [r, g, b], kick, snare, hat, lift, build, dropped, reach, beat,
// bands (6), waves (3 x how far, how strong), from (1: your end, 0: the far one), k (how bright, all told), floor (of that, the floor's),
// hit: [how far, how strong], calm (less motion asked for: a steady glow)}; B: {W, H, curb, rail (its height), style}
import { Mesh, Group, BufferGeometry, BufferAttribute, ShaderMaterial, DataTexture, RGBAFormat, UnsignedByteType, LinearFilter, ClampToEdgeWrapping, NoColorSpace,
  CustomBlending, AddEquation, OneFactor, OneMinusSrcAlphaFactor, DoubleSide, Vector2, Vector3, Vector4 } from 'three';

const LIGHT = { transparent: true, depthWrite: false, depthTest: true, side: DoubleSide, blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, blendSrcAlpha: OneFactor, blendDstAlpha: OneMinusSrcAlphaFactor };
const MODE = { checks: 0, ice: 1, venom: 2, waves: 3 }, STEP = 2;   // STEP: board units a pixel of the pattern

// ---------------------------------------------------------------- the patterns
const rnd = (i, j, s) => { let h = Math.imul(i * 374761393 + j * 668265263 + s * 1274126177, 1103515245); h ^= h >>> 13; h = Math.imul(h, 1540483477); return ((h ^ h >>> 15) >>> 0) / 4294967296; };
const noise = (x, y, s) => { const i = Math.floor(x), j = Math.floor(y), f = x - i, g = y - j, u = f * f * (3 - 2 * f), v = g * g * (3 - 2 * g), m = (a, b, t) => a + (b - a) * t; return m(m(rnd(i, j, s), rnd(i + 1, j, s), u), m(rnd(i, j + 1, s), rnd(i + 1, j + 1, s), u), v); };
function cells(x, y, s, wob) {         // the nearest of points strewn over a grid: [its number, how far (x, y) is from the line to the next]
  const i = Math.floor(x), j = Math.floor(y); let d1 = 9, d2 = 9, id = 0;
  for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) {
    const dx = i + a + 0.5 + (rnd(i + a, j + b, s) - 0.5) * wob - x, dy = j + b + 0.5 + (rnd(i + a, j + b, s + 1) - 0.5) * wob - y, d = Math.hypot(dx, dy);
    if (d < d1) { d2 = d1; d1 = d; id = rnd(i + a, j + b, s + 2); } else if (d < d2) d2 = d;
  }
  return [id, d2 - d1];
}
const PAINT = {
  checks: (x, y) => { const T = 50, i = Math.floor(x / T), j = Math.floor(y / T), u = Math.abs((x / T) % 1 - 0.5), v = Math.abs(((y / T) % 1 + 1) % 1 - 0.5); return [rnd(i, j, 3), (0.5 - Math.max(u, v)) * 5, (i + j) & 1 ? 0.75 : 0.25]; },
  ice: (x, y) => { const w = (noise(x / 40, y / 40, 5) - 0.5) * 0.35, [id, e] = cells(x / 66 + w, y / 82 + w, 11, 0.95); return [id, e * 2.4, id * 7.3 % 1]; },
  venom: (x, y) => { const w = noise(x / 90, y / 90, 21), v = noise(x / 60 + w * 2.4, y / 130 + w * 1.6, 22), r = Math.abs(v - 0.5) * 2; return [noise(x / 110, y / 160, 23), Math.max(0, 1 - r * 5), w]; },
  waves: (x, y) => { const w = noise(x / 160, y / 120, 31); return [w, 1, (y / 260 + w * 0.5) % 1]; }
};
function paint(look, W, H) {
  const w = Math.round(W / STEP), h = Math.round(H / STEP), d = new Uint8Array(w * h * 4), f = PAINT[look];
  for (let j = 0, q = 0; j < h; j++) for (let i = 0; i < w; i++, q += 4) { const [a, b, c] = f((i + 0.5) * STEP, (j + 0.5) * STEP - H / 2 + 4000); d[q] = a * 255; d[q + 1] = Math.min(1, Math.max(0, b)) * 255; d[q + 2] = c * 255; d[q + 3] = 255; }
  const t = new DataTexture(d, w, h, RGBAFormat, UnsignedByteType);
  t.colorSpace = NoColorSpace; t.minFilter = t.magFilter = LinearFilter; t.wrapS = t.wrapT = ClampToEdgeWrapping; t.generateMipmaps = false; t.needsUpdate = true;
  return t;
}

// ---------------------------------------------------------------- the light
// what both share: d is how far from the Aux player's end a point is (0-1)
const HEAD = /* glsl */`
precision highp float;
uniform vec3 uC, uD; uniform vec4 uN;   // the song's colours; its notes: kick, snare, hat, lift
uniform vec4 uP;                         // build, how far a drop's sweep has got (over 2: none), reach, beat
uniform vec2 uB[6]; uniform vec2 uW[3];  // the bands (x), the kicks' waves: how far, how strong
uniform vec2 uH, uK; uniform float uFrom, uCalm;   // a hit's roll: how far, how strong; how bright: the walls, the floor
float held(float d) { return 1.0 - smoothstep(uP.z - 0.22, uP.z + 0.06, d); }            // the part of the arena the song has
float front(float d, float at, float w) { float e = d - at; return e > 0.0 ? exp(-e * e / (w * w * 0.12)) : exp(e / w); }   // a wave's: sharp ahead, a tail behind
float band(float f) { float x = clamp(f, 0.0, 0.9999) * 6.0; return x < 1.0 ? uB[0].x : x < 2.0 ? uB[1].x : x < 3.0 ? uB[2].x : x < 4.0 ? uB[3].x : x < 5.0 ? uB[4].x : uB[5].x; }
float sweep(float d) { return uP.y > 1.9 ? 0.0 : front(d, uP.y, 0.16) * (1.0 - 0.35 * d); }
float roll(float d) { return uH.y * front(d, uH.x, 0.14); }
`;
const FLOOR_V = `varying vec2 vF; void main() { vF = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const FLOOR_F = HEAD + /* glsl */`
uniform sampler2D uT; uniform vec2 uS; uniform int uMode; varying vec2 vF;
void main() {
  vec2 uv = vF / uS; float d = mix(uv.y, 1.0 - uv.y, uFrom), x = abs(uv.x - 0.5) * 2.0;
  float side = 0.3 + 0.7 * x * x * x;                                        // faint down the middle, where the fight is
  vec3 t = texture2D(uT, uv).rgb; float own = held(d), lit, line = 0.0;
  if (uMode == 0) {                       // tiles: every other one, the other half on the next beat, each as bright as its own band
    float on = step(0.5, fract(t.b + floor(uP.w) * 0.5 + 0.25)); on = mix(on, 0.5, uCalm);
    float v = band(t.r); v = v * v * step(0.35, fract(t.r * 13.7 + floor(uP.w) * 0.29));
    lit = smoothstep(0.1, 0.3, t.g) * on * v * (0.35 + 0.65 * exp(-t.g * 1.6)) * 1.1; line = exp(-pow((t.g - 0.2) / 0.12, 2.0)) * on * v * 1.5;   // (lit from its edges in, as a pane of glass with lamps round it)
  } else if (uMode == 1) {                // ice: facets catching the light one by one, the cracks between them glinting on the snare
    float a = band(t.r); lit = a * a * step(0.4, fract(t.b + floor(uP.w) * 0.381)) * (0.3 + 0.7 * exp(-t.g * 2.2)) * 1.0;
    line = exp(-t.g * t.g * 70.0) * (0.45 + 1.0 * uN.y) * (0.35 + 0.65 * smoothstep(0.3, 0.7, fract(t.b * 3.1 + d * 2.0 - uP.w * 0.125)));   // (the glint wanders along the cracks)
  } else if (uMode == 2) {                // venom: veins, and pulses of it pumped along them from its owner's end
    float run = fract(d * 2.6 + t.b * 0.7 - uP.w * 0.25 * (1.0 - uCalm)); float pump = exp(-pow((run - 0.5) / 0.17, 2.0));
    float v = t.g * t.g; lit = v * (0.25 + 0.9 * pump) * (0.4 + 0.6 * uB[1].x); line = smoothstep(0.8, 1.0, t.g) * pump * 0.55;
  } else {                                // slow waves
    float w = 0.5 + 0.5 * sin(6.2832 * (t.b * 2.0 - uP.w * 0.0625)); lit = w * w * (0.35 + 0.5 * uB[2].x);
  }
  float kick = 0.0; for (int i = 0; i < 3; i++) kick += uW[i].y * front(d, uW[i].x * 0.42 - 0.04, 0.10) * max(0.0, 1.0 - uW[i].x * 0.42);
  kick *= 1.0 - uCalm;
  float sw = sweep(d), rl = roll(d), end = exp(-d * 9.0);                    // (their own end always glows a little)
  float near = pow(x, 10.0);                                                // the light the walls' tubes throw on the floor's edge
  float a = own * side * (lit * (0.35 + 0.65 * uN.w) + kick * (0.25 + 0.75 * max(lit, line)) * 0.7 + line * 0.55 * uN.w)
    + end * (0.16 + 0.22 * uN.x * (1.0 - uCalm) + 0.3 * uP.x) + near * own * (0.12 + 0.3 * uN.x * (1.0 - uCalm))
    + (sw * 1.0 + rl * 0.75) * (0.35 + 0.65 * side) * (0.4 + 0.6 * max(lit, line));
  a = 1.0 - exp(-a * 1.3); a *= uK.y;
  vec3 c = mix(uC, uD, clamp(t.r * 0.55 + sw * 0.4 + line * 0.5, 0.0, 1.0));
  gl_FragColor = vec4(c * a * 0.95 + vec3(1.0) * line * a * 0.22, a * 0.46);   // (its alpha colours a bright floor, which light alone can't)
}`;
// the walls: aU: how far along its wall (0-1, down the board for a side), how high (0-1), which part (0 the tube's light, 1 the glass above it), 1 a side, 0 an end
const WALL_V = `attribute vec4 aU; varying vec4 vU; varying vec2 vF; void main() { vU = aU; vF = position.xz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const WALL_F = HEAD + /* glsl */`
uniform vec2 uS; varying vec4 vU; varying vec2 vF;
void main() {
  float d = clamp(mix(vF.y / uS.y, 1.0 - vF.y / uS.y, uFrom), 0.0, 1.0), own = held(d), sw = sweep(d), rl = roll(d), a, white = 0.0, hold = 0.0;
  float along = vU.w > 0.5 ? d : abs(vU.x - 0.5) * 2.0;
  if (vU.z < 0.5) {                       // over the tube: it swells on the kick, and a glint runs up it from their end, two beats to a wall
    float q = vU.y * 2.0 - 1.0, body = exp(-q * q * 5.0) * (1.0 - smoothstep(0.7, 1.0, abs(q)));
    float g = fract(uP.w * 0.5) * 1.25 - 0.1, glint = vU.w > 0.5 ? front(d, g, 0.09) * (1.0 - uCalm) : 0.0; hold = body * max(own, max(sw, rl)) * 0.8 * min(1.0, uK.x);
    a = body * (own * (0.34 + 0.3 * uN.w + 0.6 * uN.x * (1.0 - uCalm) + glint * 0.8 * uN.w) + (sw + rl) * 1.2 + exp(-d * 9.0) * (0.35 + 0.5 * uP.x));
    white = exp(-q * q * 40.0) * (glint * own * uN.w + sw + rl) * 0.5;
  } else {                                // in the glass: columns of light, one to a slot, as high as its band is loud
    float n = vU.w > 0.5 ? 36.0 : 24.0, s = vU.x * n, f = abs(fract(s) - 0.5) * 2.0, at = (floor(s) + 0.5) / n;
    float da = vU.w > 0.5 ? mix(at, 1.0 - at, uFrom) : abs(at - 0.5) * 2.0;
    float v = band(fract(da * (vU.w > 0.5 ? 2.0 : 1.0))), h = clamp(v * (0.55 + 0.45 * uN.w), 0.0, 1.0) * (0.8 + 0.2 * fract(at * 17.3));
    h = max(h * own, max(sw, rl) * 0.95);
    float col = (1.0 - smoothstep(0.55, 0.85, f)) * (1.0 - smoothstep(h - 0.06, h + 0.01, vU.y)), cap = (1.0 - smoothstep(0.55, 0.85, f)) * exp(-pow((vU.y - h) / 0.045, 2.0)) * step(0.05, h);
    a = col * (0.55 - 0.25 * vU.y) + cap * 0.7; a *= max(own * (0.4 + 0.6 * uN.w), max(sw, rl)); white = cap * 0.25;
  }
  a = min(a, 1.0) * uK.x;
  vec3 c = mix(uC, uD, clamp(along * 0.7 + white, 0.0, 1.0));
  gl_FragColor = vec4(c * a * 0.95 + vec3(1.0) * white * a, max(hold, a * (vU.z < 0.5 ? 0.86 : 0.42)));   // (over the tubes, the song's colour in place of the arena's own)
}`;

export function makeShow(scene) {
  const group = new Group(); group.name = 'show'; scene.add(group); group.visible = false;
  const U = { uC: { value: new Vector3() }, uD: { value: new Vector3() }, uN: { value: new Vector4() }, uP: { value: new Vector4(0, 9, 0, 0) }, uB: { value: Array.from({ length: 6 }, () => new Vector2()) }, uW: { value: Array.from({ length: 3 }, () => new Vector2()) },
    uH: { value: new Vector2() }, uK: { value: new Vector2() }, uFrom: { value: 1 }, uCalm: { value: 0 }, uS: { value: new Vector2(400, 800) } };
  const T = { value: null }, mode = { value: 0 };
  const fm = new ShaderMaterial(Object.assign({ uniforms: { ...U, uT: T, uMode: mode }, vertexShader: FLOOR_V, fragmentShader: FLOOR_F }, LIGHT));
  const wm = new ShaderMaterial(Object.assign({ uniforms: U, vertexShader: WALL_V, fragmentShader: WALL_F }, LIGHT));
  const floor = new Mesh(new BufferGeometry(), fm), walls = new Mesh(new BufferGeometry(), wm);
  floor.name = 'show:floor'; walls.name = 'show:walls'; floor.renderOrder = -0.6; walls.renderOrder = 2.8;   // (the floor's under the liquids and all that lies there)
  for (const m of [floor, walls]) { m.frustumCulled = false; group.add(m); }
  let size = '', pic = '';
  function build(B) {                     // the board's own size, and its walls'
    const k = [B.W, B.H, B.rail, B.style].join(); if (k === size) return; size = k; U.uS.value.set(B.W, B.H);
    const W = B.W, H = B.H, c = B.curb, P = [], A = [], I = [];
    const quad = (p, u) => { const v = P.length / 3; for (const q of p) P.push(q[0], q[2], q[1]); for (const q of u) A.push(...q); I.push(v, v + 1, v + 2, v, v + 2, v + 3); };
    const y0 = -c.far, y1 = H + c.near, side = c.side - 9.5;
    for (const [x, s] of [[-side, 1], [W + side, -1]]) {
      quad([[x - 8, y0, c.h + 1.6], [x + 8, y0, c.h + 1.6], [x + 8, y1, c.h + 1.6], [x - 8, y1, c.h + 1.6]], [[0, 0, 0, 1], [0, 1, 0, 1], [1, 1, 0, 1], [1, 0, 0, 1]]);
      if (B.style !== 'pipes') { const gx = x - s * 4; quad([[gx, y0, c.h], [gx, y1, c.h], [gx, y1, c.h + B.rail], [gx, y0, c.h + B.rail]], [[0, 0, 1, 1], [1, 0, 1, 1], [1, 1, 1, 1], [0, 1, 1, 1]]); }
    }
    for (const [y, z] of [[-c.far + 9, c.h], [H + c.near - 9, c.hNear]]) quad([[0, y - 7, z + 1.6], [W, y - 7, z + 1.6], [W, y + 7, z + 1.6], [0, y + 7, z + 1.6]], [[0, 0, 0, 0], [1, 0, 0, 0], [1, 1, 0, 0], [0, 1, 0, 0]]);
    if (B.style !== 'pipes') quad([[0, -c.far + 5.4, c.h], [W, -c.far + 5.4, c.h], [W, -c.far + 5.4, c.h + B.rail], [0, -c.far + 5.4, c.h + B.rail]], [[0, 0, 1, 0], [1, 0, 1, 0], [1, 1, 1, 0], [0, 1, 1, 0]]);
    const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setAttribute('aU', new BufferAttribute(new Float32Array(A), 4)); g.setIndex(I); walls.geometry.dispose(); walls.geometry = g;
    const f = new BufferGeometry(); f.setAttribute('position', new BufferAttribute(new Float32Array([0, 0.08, 0, W, 0.08, 0, W, 0.08, H, 0, 0.08, H]), 3)); f.setIndex([0, 2, 1, 0, 3, 2]); floor.geometry.dispose(); floor.geometry = f;
  }
  function draw(s, B) {
    group.visible = !!s && !!B; if (!group.visible) return null;
    build(B);
    const look = s.look in MODE ? s.look : 'waves', key = look + '|' + Math.round(B.H);
    if (key !== pic) { if (T.value) T.value.dispose(); T.value = paint(look, B.W, B.H); pic = key; mode.value = MODE[look]; }   // (once a song)
    U.uC.value.fromArray(s.col); U.uD.value.fromArray(s.col2); U.uN.value.set(s.kick, s.snare, s.hat, s.lift);
    U.uP.value.set(s.build, s.dropped < 1.6 ? s.dropped / 0.85 * 1.15 : 9, s.reach, s.beat);
    for (let i = 0; i < 6; i++) U.uB.value[i].x = s.bands[i];
    for (let i = 0; i < 3; i++) U.uW.value[i].set(s.waves[i * 2], s.waves[i * 2 + 1]);
    U.uH.value.set(s.hit[0], s.hit[1]); U.uK.value.set(s.k, s.k * s.floor); U.uFrom.value = s.from; U.uCalm.value = s.calm ? 1 : 0;
    floor.visible = s.floor > 0.01;
    return { look, k: s.k, reach: s.reach, draws: floor.visible ? 2 : 1 };
  }
  // its shaders built, and its pictures' maker run in, before a match
  async function warm(pass) { build({ W: 400, H: 800, curb: { side: 12, far: 12, near: 12, h: 5, hNear: 1.5 }, rail: 30, style: 'glass' }); if (!T.value) T.value = paint('waves', 64, 64); const v = group.visible; group.visible = true; try { await pass(); } finally { group.visible = v; } }
  return { group, draw, warm, dispose() { if (T.value) T.value.dispose(); pic = ''; T.value = null; } };
}
