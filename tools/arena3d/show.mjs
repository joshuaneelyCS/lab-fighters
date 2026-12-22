// The arena's light show, drawn: the song that is on, in light round the arena (js/show.js says what plays when, and why it comes from one
// end of the board; built into js/arena3d.js with arena3d.mjs). Never on the field: what is on the floor of a fight is the fight (the owner,
// 2026-12-22: light on it was "too much for the eyes").
//
// Two draws, both light laid over what is there (premultiplied, as fx.mjs's):
//   the ground   round the arena, behind the far wall and out along both sides: the song's bands standing away from the walls, in the shape
//                of the song's look: checks (stacks of lit blocks), ice (shards), venom (drips, a drop leaving each), waves (one soft swell).
//                Behind the far wall the low notes are in the middle; along a side they are nearest the Aux player's end. Nothing in front,
//                where your cards are
//   the walls    the light tubes at their foot beating with the kick, a glint running up them, and over them the song's bands standing in
//                the glass as columns of light, the low ones nearest the Aux player's end
//
// draw(s, B): s is the frame's show (index.html: show3d) or null: {look, col, col2 [r, g, b], kick, snare, hat, lift, build, dropped, reach, beat,
// bands (6), from (1: your end, 0: the far one), k (how bright, all told), around (of that, the ground's),
// hit: [how far, how strong], calm (less motion asked for: a steady glow)}; B: {W, H, curb, rail (its height), style, day (a white floor in daylight round it)}
import { Mesh, Group, BufferGeometry, BufferAttribute, ShaderMaterial,
  CustomBlending, AddEquation, OneFactor, OneMinusSrcAlphaFactor, DoubleSide, Vector2, Vector3, Vector4 } from 'three';

const LIGHT = { transparent: true, depthWrite: false, depthTest: true, side: DoubleSide, blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, blendSrcAlpha: OneFactor, blendDstAlpha: OneMinusSrcAlphaFactor };
const MODE = { checks: 0, ice: 1, venom: 2, waves: 3 };
const OUT = { back: 150, side: 90 };     // how far from the walls the ground's light goes (board units)

// ---------------------------------------------------------------- the light
// what both share: d is how far from the Aux player's end a point is (0-1)
const HEAD = /* glsl */`
precision highp float;
uniform vec3 uC, uD; uniform vec4 uN;   // the song's colours; its notes: kick, snare, hat, lift
uniform vec4 uP;                         // build, how far a drop's sweep has got (over 2: none), reach, beat
uniform vec2 uB[6];                      // the bands (x)
uniform vec2 uH, uK; uniform float uFrom, uCalm;   // a hit's roll: how far, how strong; how bright: the walls, the ground
float held(float d) { float z = uP.z * 1.28; return 1.0 - smoothstep(z - 0.22, z + 0.06, d); }            // the part of the arena the song has
float front(float d, float at, float w) { float e = d - at; return e > 0.0 ? exp(-e * e / (w * w * 0.12)) : exp(e / w); }   // a wave's: sharp ahead, a tail behind
float band(float f) { float x = clamp(f, 0.0, 0.9999) * 6.0; return x < 1.0 ? uB[0].x : x < 2.0 ? uB[1].x : x < 3.0 ? uB[2].x : x < 4.0 ? uB[3].x : x < 5.0 ? uB[4].x : uB[5].x; }
float sweep(float d) { return uP.y > 1.9 ? 0.0 : front(d, uP.y, 0.16) * (1.0 - 0.35 * d); }
float roll(float d) { return uH.y * front(d, uH.x, 0.14); }
`;
// the ground: aU: how far along its wall (0-1), how far out from it (0-1), which (0 behind the far wall, 1 a side), how long the wall is
const GROUND_V = `attribute vec4 aU; varying vec4 vU; void main() { vU = aU; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const GROUND_F = HEAD + /* glsl */`
uniform int uMode; uniform float uDay; varying vec4 vU;
float swell(float f) { float x = clamp(f, 0.0, 1.0) * 5.0, i = floor(x), t = x - i; t = t * t * (3.0 - 2.0 * t); return mix(band((i + 0.5) / 6.0), band((i + 1.5) / 6.0), t); }   // (the bands run together, for a curve)
void main() {
  bool back = vU.z < 0.5; float wide = uMode == 1 ? 15.0 : uMode == 2 ? 17.0 : 14.0, n = floor(vU.w / wide), s = vU.x * n, f = (fract(s) - 0.5) * 2.0, at = (floor(s) + 0.5) / n, y = vU.y;
  if (uMode == 3) at = vU.x;
  float d = back ? 1.0 : mix(at, 1.0 - at, uFrom); if (back) d = uFrom;            // (the far wall is all at one end)
  float mid = back ? abs(at - 0.5) * 2.0 : d, own = back ? max(held(d), 0.5) : held(d), push = max(sweep(d), roll(d));
  float odd = uMode == 3 ? 0.5 : fract(sin(floor(s) * 12.9898 + (back ? 0.0 : 4.1)) * 43758.5453);
  float v = swell(mid); v = mix(v, 0.35 + 0.1 * uN.w, uCalm);
  float h = clamp((0.1 + v * (0.56 + 0.46 * uN.w) * (0.72 + 0.28 * odd) * (back ? 1.0 - 0.3 * mid : 0.9)) * own + push * 0.55, 0.0, 0.96), a = 0.0, white = 0.0;
  if (uMode == 0) {                       // blocks, stacked: the top one bright
    float m = back ? 13.0 : 8.0, r = y * m, g = abs(fract(r) - 0.5) * 2.0, top = floor(h * m), k = floor(r);
    float cell = (1.0 - smoothstep(0.66, 0.8, abs(f))) * (1.0 - smoothstep(0.6, 0.8, g));
    a = cell * step(k, top) * (k == top ? 1.0 : 0.62); white = cell * (k == top ? 0.3 : 0.0);
  } else if (uMode == 1) {                // shards: a point, one face lit more than the other, a bright ridge
    float w = 0.92 * (1.0 - y / max(h, 0.01)), in1 = smoothstep(0.0, 0.12, w - abs(f + (odd - 0.5) * 0.5 * y / max(h, 0.01)));
    a = in1 * (f < 0.0 ? 0.95 : 0.55); white = in1 * exp(-f * f * 90.0) * (0.25 + 0.5 * uN.y);
  } else if (uMode == 2) {                // drips: round at the end, and a drop that leaves on the beat
    float L = back ? 150.0 : 90.0, px = f * wide * 0.5, r = wide * 0.3, py = y * L - h * L + r;
    a = (1.0 - smoothstep(r - 1.4, r, length(vec2(px, max(py, 0.0))))) * 0.8;
    float go = fract(uP.w * 0.5 + odd), dy = y * L - h * L - go * 34.0; a += (1.0 - smoothstep(r * 0.45, r * 0.62, length(vec2(px, dy)))) * (1.0 - go) * (1.0 - uCalm) * step(0.2, v);
    white = exp(-pow((px + r * 0.4) / 1.3, 2.0)) * a * 0.35;
  } else {                                // one soft swell, its edge a line of light
    h *= 0.9; a = (1.0 - smoothstep(h - 0.02, h + 0.02, y)) * 0.42; white = exp(-pow((y - h) / 0.022, 2.0)) * 0.5; a += white;
  }
  float far = 1.0 - smoothstep(0.55, 1.0, y), ends = back ? 1.0 : smoothstep(0.0, 0.06, vU.x);
  float wash = exp(-y * 5.0) * own * (0.1 + 0.2 * uN.x * (1.0 - uCalm)) + push * exp(-y * 2.5) * 0.35;   // the walls' tubes, on the ground at their foot
  a = a * max(own * (0.5 + 0.5 * uN.w), push) * (0.72 + 0.28 * uN.x * (1.0 - uCalm)) * far + wash;
  a = min(a * ends, 1.0) * uK.y; white *= uK.y * far * ends * own;
  vec3 c = mix(uC, uD, clamp(y * 1.1 + mid * 0.25, 0.0, 1.0));
  float hot = 0.85 + 0.75 * clamp(y / max(h, 0.05), 0.0, 1.0); hot = mix(hot * hot, 0.62 + 0.3 * hot, uDay);   // (hotter towards its tip; on a white floor by day the colour itself has to show, so it is laid on more and shines less)
  gl_FragColor = vec4(c * a * hot + vec3(1.0) * white * mix(0.7, 0.3, uDay), a * mix(0.8, 0.97, uDay));   // (its alpha colours a bright ground, which light alone can't)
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
  const U = { uC: { value: new Vector3() }, uD: { value: new Vector3() }, uN: { value: new Vector4() }, uP: { value: new Vector4(0, 9, 0, 0) }, uB: { value: Array.from({ length: 6 }, () => new Vector2()) }, 
    uH: { value: new Vector2() }, uK: { value: new Vector2() }, uFrom: { value: 1 }, uCalm: { value: 0 }, uS: { value: new Vector2(400, 800) } };
  const mode = { value: 0 }, day = { value: 0 };
  const gm = new ShaderMaterial(Object.assign({ uniforms: { ...U, uMode: mode, uDay: day }, vertexShader: GROUND_V, fragmentShader: GROUND_F }, LIGHT));
  const wm = new ShaderMaterial(Object.assign({ uniforms: U, vertexShader: WALL_V, fragmentShader: WALL_F }, LIGHT));
  const ground = new Mesh(new BufferGeometry(), gm), walls = new Mesh(new BufferGeometry(), wm);
  ground.name = 'show:ground'; walls.name = 'show:walls'; ground.renderOrder = -0.6; walls.renderOrder = 2.8;   // (the ground's under all that stands there)
  for (const m of [ground, walls]) { m.frustumCulled = false; group.add(m); }
  let size = '';
  function build(B) {                     // the board's own size, and its walls'
    const k = [B.W, B.H, B.rail, B.style].join(); if (k === size) return; size = k; U.uS.value.set(B.W, B.H);
    const W = B.W, H = B.H, c = B.curb; let P = [], A = [], I = [];
    const quad = (p, u) => { const v = P.length / 3; for (const q of p) P.push(q[0], q[2], q[1]); for (const q of u) A.push(...q); I.push(v, v + 1, v + 2, v, v + 2, v + 3); };
    const y0 = -c.far, y1 = H + c.near, side = c.side - 9.5;
    for (const [x, s] of [[-side, 1], [W + side, -1]]) {
      quad([[x - 8, y0, c.h + 1.6], [x + 8, y0, c.h + 1.6], [x + 8, y1, c.h + 1.6], [x - 8, y1, c.h + 1.6]], [[0, 0, 0, 1], [0, 1, 0, 1], [1, 1, 0, 1], [1, 0, 0, 1]]);
      if (B.style !== 'pipes') { const gx = x - s * 4; quad([[gx, y0, c.h], [gx, y1, c.h], [gx, y1, c.h + B.rail], [gx, y0, c.h + B.rail]], [[0, 0, 1, 1], [1, 0, 1, 1], [1, 1, 1, 1], [0, 1, 1, 1]]); }
    }
    for (const [y, z] of [[-c.far + 9, c.h], [H + c.near - 9, c.hNear]]) quad([[0, y - 7, z + 1.6], [W, y - 7, z + 1.6], [W, y + 7, z + 1.6], [0, y + 7, z + 1.6]], [[0, 0, 0, 0], [1, 0, 0, 0], [1, 1, 0, 0], [0, 1, 0, 0]]);
    if (B.style !== 'pipes') quad([[0, -c.far + 5.4, c.h], [W, -c.far + 5.4, c.h], [W, -c.far + 5.4, c.h + B.rail], [0, -c.far + 5.4, c.h + B.rail]], [[0, 0, 1, 0], [1, 0, 1, 0], [1, 1, 1, 0], [0, 1, 1, 0]]);
    const done = m => { const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setAttribute('aU', new BufferAttribute(new Float32Array(A), 4)); g.setIndex(I); m.geometry.dispose(); m.geometry = g; P = []; A = []; I = []; };
    done(walls);
    const z = 0.9, l = -c.side - 2, r = W + c.side + 2, b0 = y0 - 2, n = r - l, m = y1 - y0;   // (round the arena's outside: nothing inside it, nothing in front)
    quad([[l, b0, z], [r, b0, z], [r, b0 - OUT.back, z], [l, b0 - OUT.back, z]], [[0, 0, 0, n], [1, 0, 0, n], [1, 1, 0, n], [0, 1, 0, n]]);
    for (const [x, o] of [[l, -OUT.side], [r, OUT.side]]) quad([[x, y0, z], [x, y1, z], [x + o, y1, z], [x + o, y0, z]], [[0, 0, 1, m], [1, 0, 1, m], [1, 1, 1, m], [0, 1, 1, m]]);
    done(ground);
  }
  function draw(s, B) {
    group.visible = !!s && !!B; if (!group.visible) return null;
    build(B);
    const look = s.look in MODE ? s.look : 'waves'; mode.value = MODE[look]; day.value = B.day ? 1 : 0;
    U.uC.value.fromArray(s.col); U.uD.value.fromArray(s.col2); U.uN.value.set(s.kick, s.snare, s.hat, s.lift);
    U.uP.value.set(s.build, s.dropped < 1.6 ? s.dropped / 0.85 * 1.15 : 9, s.reach, s.beat);
    for (let i = 0; i < 6; i++) U.uB.value[i].x = s.bands[i];
    U.uH.value.set(s.hit[0], s.hit[1]); U.uK.value.set(s.k, s.k * s.around); U.uFrom.value = s.from; U.uCalm.value = s.calm ? 1 : 0;
    ground.visible = s.around > 0.01;
    return { look, k: s.k, reach: s.reach, draws: ground.visible ? 2 : 1 };
  }
  // its shaders built before a match
  async function warm(pass) { build({ W: 400, H: 800, curb: { side: 12, far: 12, near: 12, h: 5, hNear: 1.5 }, rail: 30, style: 'glass' }); const v = group.visible; group.visible = true; try { await pass(); } finally { group.visible = v; } }
  return { group, draw, warm };
}
