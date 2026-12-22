// The arena's light effects, drawn in the 3D scene as light rather than as drawings (built into js/arena3d.js with arena3d.mjs).
//
// Everything here is a shader: the laser's beam is a ribbon of light (a white-hot core in a crimson glow, energy running along it,
// lighting the floor under it); lightning is a jagged, branching ribbon of the same kind, flickering as it crackles; water a
// battery or a crawler left on the floor is a real liquid (its shape the sum of all its puddles, so puddles that touch run
// together; its surface ripples, mirrors the room, glints in the window's sun and throws caustics on the floor; ionized, it glows
// and crackles); acid glows from within, bubbles and lights the floor round it; a battery pulses rings of electricity out to
// the edge of its reach; and the sparks, droplets, crystals of salt, puffs of steam and flashes of the game's effects are
// particles of light (or of water, acid or salt) at their true height in the scene, in front of or behind the models as they are.
//
// The floor itself is drawn on the 2D canvas under the scene's (see arena3d.mjs: never uploaded). So light is drawn with
// premultiplied colour: what a shader adds with no alpha brightens what is under it (the floor, or a model), as light does,
// and its alpha tints it (a bright floor under a red glow turns red, which light alone could not do: white plus red is white).
// Smoke and a scorch darken: little light, much alpha.
//
// What the game gives each frame (LFArena3D.draw's frame.fx; board units: x across, y down the board, z up off the floor):
//   q:  Float32Array, QN floats a particle: x, y, z, size, r, g, b, a, kind, turn, p0, p1, vx, vy, vz, p2   (nq of them)
//       kind (Q below): its look. Those of 20 and up lie flat on the floor (size: its radius); the others face the camera.
//   lq: Float32Array, LN floats a blob of liquid: x, y, r, kind (0 water, 1 acid), amount (0-1), ionized (0-1), zapped (0-1), seed  (nl of them)
//   rb: [{k (RIB below), pts: [x, y, z, ...] (a line through them), w: half its width, c: [r, g, b], a, heat, seed}]
//   bolts: [{a: [x, y, z], b: [x, y, z], w, c: [r, g, b], a, seed, fork (0-1: how much it branches)}]: lightning, jagged here
import {
  Mesh, Scene, Group, BufferGeometry, BufferAttribute, InstancedBufferGeometry, InstancedBufferAttribute, ShaderMaterial,
  WebGLRenderTarget, HalfFloatType, UnsignedByteType, LinearFilter, ClampToEdgeWrapping, CustomBlending, AddEquation,
  OneFactor, OneMinusSrcAlphaFactor, DynamicDrawUsage, DoubleSide, Vector3, Vector4
} from 'three';

export const QN = 16, LN = 8;
export const Q = { ember: 1, crystal: 2, droplet: 3, acid: 4, steam: 5, bubble: 6, flare: 7, orb: 8, frost: 9, fire: 10, smoke: 11, dust: 12, pebble: 13, mist: 14, flake: 15, leaf: 16, flame: 17,
  ring: 20, field: 21, pool: 22, arc: 23, caustic: 24, ripple: 25, scorch: 26, rift: 27, vortex: 28, implode: 29, hole: 30 };
export const RIB = { beam: 0, bolt: 1, spill: 2, trail: 3, fan: 4, fanUp: 5 };   // (a fan, on the floor and in the air: a slice of a disco ball's spread, quad: its corners [x, y, z] x 4 (near left, near right, far left, far right), s: [how far out its near and its far edge are], u: [where across the whole fan its left and right sides are, 0-1], far: how far the fan reaches)

const NOISE = /* glsl */`
float lfH(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float lfN(vec2 p) { vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f);
  return mix(mix(lfH(i), lfH(i + vec2(1.0, 0.0)), u.x), mix(lfH(i + vec2(0.0, 1.0)), lfH(i + vec2(1.0, 1.0)), u.x), u.y); }
float lfF(vec2 p) { return 0.5 * lfN(p) + 0.25 * lfN(p * 2.03 + 17.1) + 0.125 * lfN(p * 4.01 + 41.7); }
`;
const PREMUL = { transparent: true, depthWrite: false, depthTest: true, blending: CustomBlending, blendEquation: AddEquation,
  blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, blendSrcAlpha: OneFactor, blendDstAlpha: OneMinusSrcAlphaFactor };

// ---------------------------------------------------------------- particles: one instanced quad each, every look in one draw
const QCAP = 1400;
const Q_VS = /* glsl */`
attribute vec4 iA; attribute vec4 iB; attribute vec4 iC; attribute vec4 iD;
varying vec2 vUv; varying vec4 vCol; varying vec4 vPar; varying float vStr; varying float vKind;
void main() {
  float k = iC.x, s = iA.w; vec2 c = position.xy;
  vKind = k; vCol = iB; vPar = vec4(iC.z, iC.w, iD.w, iC.y); vUv = c; vStr = 1.0;
  if (k > 19.5) {                     // flat on the floor, turned by its turn
    float cr = cos(iC.y), sr = sin(iC.y); vec2 o = vec2(c.x * cr - c.y * sr, c.x * sr + c.y * cr) * s;
    gl_Position = projectionMatrix * viewMatrix * vec4(iA.x + o.x, iA.y, iA.z + o.y, 1.0);
    return;
  }
  vec4 cv = viewMatrix * vec4(iA.xyz, 1.0);
  vec2 off; vec2 vv = (viewMatrix * vec4(iD.xyz, 0.0)).xy; float sp = length(vv);
  if (k < 1.5 && sp > 1e-3) {         // a hot spark: drawn out behind it the way it flies (a few hundredths of a second of its way)
    vec2 dir = vv / sp, nrm = vec2(-dir.y, dir.x); float L = min(sp * 0.03, s * 7.0);
    vStr = (s + 0.5 * L) / s; cv.xy -= dir * 0.5 * L;
    off = dir * c.x * (s + 0.5 * L) + nrm * c.y * s;
  } else { float cr = cos(iC.y), sr = sin(iC.y); off = vec2(c.x * cr - c.y * sr, c.x * sr + c.y * cr) * s; }
  gl_Position = projectionMatrix * vec4(cv.xyz + vec3(off, 0.0), 1.0);
}`;
const Q_FS = /* glsl */`
uniform float uTime;
varying vec2 vUv; varying vec4 vCol; varying vec4 vPar; varying float vStr; varying float vKind;
${NOISE}
float lfCaustic(vec2 p, float t) {    // light through rippling water, focused into bright wandering lines
  vec2 q = p;
  for (int n = 0; n < 3; n++) { float fn = float(n); q += vec2(sin(q.y * 1.7 + t * 0.9 + fn * 2.1), cos(q.x * 1.5 - t * 0.7 + fn * 1.3)) * 0.45; }
  float v = sin(q.x * 2.0) * sin(q.y * 2.0);
  return pow(1.0 - abs(v), 7.0);
}
void main() {
  float k = vKind; vec2 c = vUv; float d = length(c); vec3 col = vCol.rgb; float a = vCol.a;
  vec4 o = vec4(0.0);
  if (k < 1.5) {                      // ember: a white-hot spark in a coloured glow, drawn out as it flies
    vec2 p = vec2(c.x * vStr, c.y); p.x = max(abs(p.x) - (vStr - 1.0), 0.0);
    float r = length(p), core = exp(-r * r * 16.0), halo = exp(-r * 3.4) * (1.0 - smoothstep(0.6, 1.0, r));
    o = vec4((vec3(1.0) * core * 1.3 + col * halo) * a, halo * 0.3 * a);
  } else if (k < 2.5) {               // a crystal of salt: a tumbling cube, three faces lit as they turn to the light, flashing when one mirrors it
    vec2 p = c * 2.6; float tum = vPar.x + uTime * vPar.y;
    p.y /= 0.55 + 0.45 * abs(cos(tum * 0.7));
    vec2 ap = abs(p); float hex = max(ap.x * 0.866 + ap.y * 0.5, ap.y);
    float inside = 1.0 - smoothstep(0.92, 1.0, hex);
    float ang = atan(p.y, p.x) + 1.5708; float face = floor(mod(ang + 0.5236, 6.2832) / 2.0944);
    float lit = 0.55 + 0.45 * cos(tum + face * 2.0944);
    float flash = pow(max(0.0, cos(tum * 1.3 + face * 2.0944 + vPar.z)), 28.0);
    float edge = inside * smoothstep(0.7, 0.96, hex);
    vec3 body = mix(vec3(0.74, 0.84, 0.95), vec3(1.0), lit) * col;
    float ab = inside * 0.82 * a;
    float spike = (exp(-abs(c.y) * 26.0) * exp(-abs(c.x) * 2.4) + exp(-abs(c.x) * 26.0) * exp(-abs(c.y) * 2.4)) * flash;
    o = vec4(body * ab + vec3(1.0) * (edge * 0.35 + flash * inside * 0.8) * a + vec3(0.9, 0.96, 1.0) * (spike * 0.9 + exp(-d * 5.0) * flash * 0.6) * a, ab);
  } else if (k < 3.5) {               // a drop of water: clear, darker round its edge where it bends the light, a bright glint and a soft one
    float r = d / 0.75; if (r > 1.0) discard;
    float ab = (0.22 + 0.55 * pow(r, 3.0)) * a;
    float g1 = exp(-dot(c - vec2(-0.24, 0.26), c - vec2(-0.24, 0.26)) * 70.0), g2 = smoothstep(0.55, 0.95, r) * smoothstep(0.0, 0.6, dot(normalize(c + 1e-5), vec2(0.6, -0.8)));
    o = vec4(vec3(0.07, 0.33, 0.72) * ab + (vec3(1.0) * g1 * 1.2 + vec3(0.55, 0.85, 1.0) * g2 * 0.5) * a, ab);
  } else if (k < 4.5) {               // a drop of acid: glowing green, hot yellow-green at its heart
    float core = exp(-d * d * 22.0), halo = exp(-d * 3.6) * (1.0 - smoothstep(0.65, 1.0, d));
    o = vec4((vec3(0.85, 1.0, 0.45) * core + vec3(0.35, 0.95, 0.08) * halo * 0.9) * a, (halo * 0.35 + core * 0.4) * a);
  } else if (k < 5.5) {               // steam: a soft, wispy puff
    float n = lfF(c * 1.6 + vPar.x * 7.0 + vec2(0.0, uTime * 0.6));
    float ab = (1.0 - smoothstep(0.25, 1.0, d)) * (0.45 + 0.55 * n) * 0.6 * a;
    o = vec4(vec3(0.96, 0.98, 1.0) * ab, ab);
  } else if (k < 6.5) {               // a bubble of acid: a glowing dome, its skin brighter where it's seen edge-on, a window of light on it
    float body = 1.0 - smoothstep(0.55, 0.95, d), skin = smoothstep(0.2, 0.85, d) * body;
    float hl = exp(-dot(c - vec2(-0.28, 0.3), c - vec2(-0.28, 0.3)) * 40.0);
    float ab = body * 0.18 * a;
    o = vec4(vec3(0.25, 0.7, 0.08) * ab + (vec3(0.6, 1.0, 0.3) * skin * 0.45 + vec3(1.0) * hl * 0.9) * a, ab);
  } else if (k < 7.5) {               // a flare: a burst of light, its rays and a streak across it as a lens would show it
    float core = exp(-d * d * 30.0), glow = exp(-d * 3.2) * (1.0 - smoothstep(0.7, 1.0, d));
    float an = atan(c.y, c.x) + vPar.x;
    float rays = pow(abs(cos(an * 3.0)), 50.0) * exp(-d * 2.4) * (1.0 - smoothstep(0.75, 1.0, d));
    float streak = exp(-abs(c.y) * 34.0) * exp(-abs(c.x) * 1.9);
    o = vec4((vec3(1.0) * core * 1.6 + col * glow + mix(col, vec3(1.0), 0.45) * (rays * 0.7 + streak * 0.55)) * a, glow * 0.3 * a);
  } else if (k < 8.5) {               // an orb of soft light
    float g = exp(-d * d * 3.5) * (1.0 - smoothstep(0.75, 1.0, d));
    o = vec4(col * g * 1.2 * a, g * 0.28 * a);
  } else if (k < 9.5) {               // frost: a breath of cold mist, glittering
    float n = lfF(c * 1.4 + vPar.x * 5.0 - vec2(0.0, uTime * 0.4));
    float ab = (1.0 - smoothstep(0.2, 1.0, d)) * (0.35 + 0.65 * n) * 0.4 * a;
    vec2 cell = floor(c * 5.0 + vPar.x * 31.0); float h = lfH(cell);
    float tw = step(0.82, h) * pow(max(0.0, sin(uTime * (5.0 + 7.0 * h) + h * 40.0)), 12.0) * (1.0 - smoothstep(0.3, 0.9, d));
    o = vec4(vec3(0.72, 0.87, 1.0) * ab * 0.95 + vec3(1.0) * tw * 0.9 * a, ab);
  } else if (k < 10.5) {              // fire: a rolling ball of flame, white-hot at its heart while it's young, cooling through yellow and orange to
                                      // deep red, its edge licking and eaten away as it burns out, going sooty (p0: how far through its life, p1: its seed)
    float age = vPar.x, sd = vPar.y, tt = uTime * 1.7 + sd * 13.0;
    vec2 q = c * 1.7 + vec2(sd * 3.7, sd * 1.9);
    vec2 wq = vec2(lfF(q * 1.1 + vec2(0.0, -tt)), lfF(q * 1.1 + vec2(5.2, 1.3 - tt * 0.8)));
    float n = lfF(q * 1.9 + (wq - 0.5) * 2.2 + vec2(0.0, -tt * 1.4));
    float body = 1.0 - smoothstep(0.42, 0.98, d + (n - 0.5) * (0.5 + 0.4 * age) + age * age * 0.35);
    if (body <= 0.0) discard;
    float heat = body * (0.55 + 0.65 * n) * (1.35 - 1.15 * age) + (1.0 - smoothstep(0.0, 0.6, d)) * 0.6 * (1.0 - age) * (1.0 - age);
    vec3 f = mix(vec3(0.45, 0.04, 0.01), vec3(1.0, 0.36, 0.04), smoothstep(0.1, 0.45, heat));
    f = mix(f, vec3(1.0, 0.74, 0.22), smoothstep(0.45, 0.8, heat));
    f = mix(f, vec3(1.0, 0.97, 0.85), smoothstep(0.85, 1.25, heat));
    float soot = smoothstep(0.35, 1.0, age) * body * (1.0 - smoothstep(0.3, 0.7, heat));
    o = vec4(f * clamp(heat, 0.0, 1.4) * 1.5 * (1.0 - soot) * a, (body * 0.3 + soot * 0.6) * a);
  } else if (k < 11.5) {              // smoke: a dark billow rolling as it rises, lit warm from under while the fire still burns (p0: its age, p1: its seed,
                                      // p2: the fire's light on it)
    float sd = vPar.y, tt = uTime * 0.45 + sd * 9.0;
    vec2 q = c * 1.5 + vec2(sd * 2.3, sd * 4.1);
    float n = lfF(q + vec2(lfF(q * 1.3 + tt), lfF(q * 0.8 - tt + 3.0)) * 1.4 + vec2(0.0, -tt));
    float body = 1.0 - smoothstep(0.25, 1.0, d + (n - 0.5) * 0.65);
    float ab = body * (0.4 + 0.6 * n) * a * 0.8;
    vec3 lit = vec3(1.0, 0.45, 0.12) * vPar.z * body * (1.0 - smoothstep(-0.6, 0.6, c.y));
    o = vec4(vec3(0.085, 0.08, 0.075) * ab + lit * a * 0.9, ab);
  } else if (k < 12.5) {              // dust: a soft cloud of grit kicked up off the floor, rolling as it rises and spreads, its top in the light
                                      // (p0: how far through its life, p1: its seed)
    float age = vPar.x, sd = vPar.y, tt = uTime * 0.35 + sd * 7.0;
    vec2 q = c * 1.4 + vec2(sd * 3.1, sd * 1.7 - age * 0.6);
    float n = lfF(q + vec2(lfF(q * 1.2 + tt), lfF(q * 0.9 - tt + 5.0)) * 1.1);
    float body = 1.0 - smoothstep(0.2, 1.0, d + (n - 0.5) * 0.7);
    float ab = body * (0.3 + 0.7 * n) * a * 0.62;
    float lit = 0.74 + 0.32 * clamp(c.y * 0.9 + 0.35, 0.0, 1.0) + 0.25 * (n - 0.5);   // its top in the light, its underside and folds in shade
    o = vec4(col * lit * ab, ab);
  } else if (k < 13.5) {              // a chunk of rock: a broken lump of stone tumbling, its outline ragged, its faces lit as they face the light
                                      // (p0: its turn, p1: how fast it tumbles, p2: its shape)
    float sh = vPar.z, tum = vPar.x + uTime * vPar.y, cs = cos(tum), sn = sin(tum);
    vec2 p = mat2(cs, -sn, sn, cs) * c;
    float an = atan(p.y, p.x), rr = length(p);
    float R = 0.68 + 0.06 * sin(an * 2.0 + sh * 5.0) + 0.07 * sin(an * 5.0 + sh * 11.0) + 0.05 * sin(an * 7.0 + sh * 3.0) + 0.03 * sin(an * 11.0 + sh);
    float inside = 1.0 - smoothstep(R - 0.07, R, rr);
    if (inside <= 0.001) discard;
    float fa = floor((an + 3.1416) / 1.2566 + sh * 4.0);   // five broken faces round a top
    vec2 L2 = normalize(vec2(-0.55, 0.65));                  // the light: up and to the left on the screen
    float rim = smoothstep(0.25, 0.85, rr / R);
    float face = 0.62 + 0.38 * dot(normalize(c + 1e-4), L2) * rim + 0.22 * (lfH(vec2(fa, sh * 17.0)) - 0.5) * rim;
    float lit = 1.12 * mix(1.05, face, rim) * (0.8 + 0.3 * lfN(p * 7.0 + sh * 9.0)) * (0.82 + 0.18 * dot(normalize(c + 1e-4), L2) * 0.5 + 0.09);
    float edgeDark = smoothstep(R - 0.22, R, rr) * 0.3;
    o = vec4(col * (lit - edgeDark) * inside * a, inside * a);
  } else if (k < 14.5) {              // mist: a wispy breath of vapour the colour it is given, lit from within, curling as it rises (p0: how far through its
                                      // life, p1: its seed, p2: how much light is in it)
    float sd = vPar.y, tt = uTime * 0.6 + sd * 11.0;
    vec2 q = c * 1.5 + vec2(sd * 4.3, sd * 2.1 - tt * 0.5);
    float n = lfF(q + (vec2(lfF(q * 1.3 + tt), lfF(q * 1.1 - tt + 4.0)) - 0.4) * 1.7);
    float body = (1.0 - smoothstep(0.1, 1.0, d + (n - 0.45) * 0.8)) * smoothstep(0.22, 0.6, n + 0.25 * (1.0 - d));
    float ab = body * 0.6 * a;
    o = vec4(col * (0.55 + 0.6 * n) * ab + col * body * vPar.z * a * 0.7, ab);
  } else if (k < 15.5) {              // a flake of eggshell: a curved chip with a ragged edge, flipping over as it flies, its wet pale inside flashing
                                      // between its coloured back (p0: its turn, p1: how fast it flips, p2: its shape)
    float sh = vPar.z, flip = cos(vPar.x + uTime * vPar.y), tum = vPar.x * 2.0 + uTime * vPar.y * 0.4, cs = cos(tum), sn = sin(tum);
    vec2 p = mat2(cs, -sn, sn, cs) * c; p.y = p.y / max(0.18, abs(flip)) + 0.3 * p.x * p.x * sign(flip);
    float an = atan(p.y, p.x), rr = length(p);
    float R = 0.68 / max(0.62, cos(mod(an + sh, 1.2566) - 0.6283)) * (0.86 + 0.14 * sin(an * 2.0 + sh * 7.0));   // a chip: straight broken sides, no two alike
    float inside = 1.0 - smoothstep(R - 0.09, R, rr);
    if (inside <= 0.001) discard;
    float lit = 0.75 + 0.35 * p.y / R + 0.25 * abs(flip), gl = exp(-dot(p - vec2(-0.2, 0.25), p - vec2(-0.2, 0.25)) * 18.0);
    vec3 b = flip > 0.0 ? col * lit : mix(col, vec3(0.8, 1.0, 0.5), 0.7) * (lit + 0.25);
    o = vec4((b + vec3(1.0) * gl * 0.55) * inside * a, inside * a);
  } else if (k < 16.5) {              // a leaf falling, turning over and over: pointed at both ends, a fold down its middle, its back paler (turn: which way it lies, p0: its turn, p1: how fast)
    float flip = cos(vPar.x + uTime * vPar.y); vec2 p = c; p.y /= max(0.2, abs(flip));
    float w = 0.46 * (1.0 - pow(abs(p.x), 1.7)) * (1.0 - 0.18 * p.x), inside = (1.0 - smoothstep(w - 0.09, w, abs(p.y))) * step(abs(p.x), 1.0);
    if (inside <= 0.001) discard;
    float vein = exp(-abs(p.y) * 22.0), lit = 0.86 + 0.3 * (p.y > 0.0 ? 1.0 : -0.4) * flip + 0.14 * abs(flip);
    vec3 b = (flip > 0.0 ? col : mix(col, vec3(0.9, 0.95, 0.6), 0.28)) * lit; b = mix(b, b * 1.35, vein * 0.6);
    o = vec4(b * inside * a, inside * a);
  } else if (k < 17.5) {              // a tongue of flame: wide and white-yellow at its foot, thinning and reddening to a tip that whips about and tears off
                                      // (p0: how high it burns, 0-1; p1: its seed, and 1 more for a round foot: a flame low on the floor by itself). Its foot is at the bottom of its square
    float sd = vPar.y * 17.0, hi = max(0.15, vPar.x), tt = uTime * 2.4 + sd;
    float h = (c.y + 0.92 - (vPar.y >= 1.0 ? 0.9 * c.x * c.x : 0.0)) / (1.84 * hi); if (h < 0.0 || h > 1.0) discard;
    float sway = (lfF(vec2(c.y * 1.1 - tt * 1.2, sd)) - 0.44) * 1.5 * h + sin(tt * 2.1 - h * 4.0) * 0.1 * h;
    float x = c.x - sway, n = lfF(vec2(c.x * 2.6 + sd, c.y * 1.9 - tt * 1.9));
    float w = 0.58 * pow(1.0 - h, 0.75) * smoothstep(-0.12, 0.2, h) * (0.72 + 0.8 * n);
    float body = (1.0 - smoothstep(0.45, 1.0, abs(x) / max(w, 1e-3))) * (1.0 - smoothstep(0.72, 1.0, h + (n - 0.4) * 0.6));
    if (body <= 0.003) discard;
    float heat = body * (1.35 - 1.0 * h) * (0.6 + 0.7 * n);
    vec3 f = mix(vec3(0.75, 0.07, 0.01), vec3(1.0, 0.33, 0.03), smoothstep(0.08, 0.4, heat));
    f = mix(f, vec3(1.0, 0.68, 0.14), smoothstep(0.4, 0.72, heat));
    f = mix(f, vec3(1.0, 0.95, 0.72), smoothstep(0.78, 1.1, heat));
    float ab = smoothstep(0.0, 0.35, body);
    o = vec4(f * ab * 1.12 * a, ab * 0.8 * a);
  } else if (k < 20.5) {              // a shockwave on the floor: a ring of light swelling out
    float w = max(vPar.y, 0.004), e = d - vPar.x;
    float band = e > 0.0 ? exp(-e / (w * 0.6)) : exp(e / (w * 2.4)), core = exp(-pow(e / (w * 0.35), 2.0));
    band *= 1.0 - smoothstep(0.92, 1.0, d);
    o = vec4((col * band * 0.8 + vec3(1.0) * core * 0.3) * a, band * 0.32 * a);
  } else if (k < 21.5) {              // a battery's charge: rings of electricity pulsing out to the edge of its reach, crackling as they go
    float seed = vPar.x, hot = vPar.y, R0 = 0.9;
    float ang = atan(c.y, c.x), per = mix(1.3, 0.55, hot);
    vec3 cc = vPar.z > 0.5 ? vec3(0.4, 1.0, 0.62) : vec3(1.0, 0.76, 0.16);
    vec3 acc = vec3(0.0); float al = 0.0;
    for (int i = 0; i < 3; i++) {
      float fi = float(i), ph = fract(uTime / per + fi / 3.0 + seed);
      float rr = R0 * (1.0 - pow(1.0 - ph, 2.0)), fade = smoothstep(0.0, 0.1, ph) * pow(1.0 - ph, 1.2);
      if (abs(d - rr) > 0.14 + 0.12 * rr) continue;   // (nothing of this ring reaches here: most of the disc, most of the time. Worth it: three batteries' rings took as long to draw as the whole arena)
      float st = floor(uTime * 26.0 + fi * 7.0);
      float j = (lfN(vec2(ang * 4.0 + seed * 20.0 + fi * 3.0, st * 0.37)) - 0.5) * 0.16 + (lfN(vec2(ang * 11.0 - fi, st * 0.91 + 3.0)) - 0.5) * 0.07;
      float dd = abs(d - rr * (1.0 + j));
      float gap = smoothstep(0.22, 0.5, lfN(vec2(ang * 2.6 + seed * 9.0 + fi * 5.0, st * 0.11)));
      float core = exp(-dd * 190.0), glow = exp(-dd * 34.0);
      acc += (vec3(1.0) * core * 1.2 + cc * glow * (0.85 + 0.6 * hot)) * fade * gap;
      al += glow * 0.34 * fade * gap;
    }
    float edge = exp(-abs(d - R0) * 80.0) * 0.16 * step(0.55, lfN(vec2(ang * 9.0 + seed, floor(uTime * 12.0))));
    acc += cc * edge;
    acc *= 1.0 - smoothstep(0.95, 1.0, d);
    o = vec4(acc * a, al * a);
  } else if (k < 22.5) {              // a pool of light on the floor
    float g = exp(-d * d * 4.5) * (1.0 - smoothstep(0.8, 1.0, d));
    o = vec4(col * g * a, g * (0.38 + vPar.x) * a);   // (p0: how much deeper it colours the floor)
  } else if (k < 23.5) {              // the time left on a pool of acid: a glowing band round it, running down clockwise from the top
    float th = atan(c.x, -c.y), u = fract(th / 6.2832 + 1.0), on = step(u, vPar.x);
    float w = max(vPar.z, 0.004), dd = abs(d - vPar.y), band = exp(-dd / w) * on, core = exp(-pow(dd / (w * 0.45), 2.0)) * on;
    o = vec4((col * band + vec3(1.0) * core * 0.6) * a, band * 0.45 * a);
  } else if (k < 24.5) {              // light through a body of water: caustics wandering over the floor under it
    float m = 1.0 - smoothstep(0.35, 1.0, d);
    float cs = lfCaustic(c * 2.6 + vPar.x * 9.0, uTime * 1.3);
    o = vec4((col * 0.35 * m + vec3(0.75, 0.92, 1.0) * cs * m * 0.9) * a, m * 0.16 * a);
  } else if (k < 25.5) {             // a ripple spreading over water: a bright crest with a soft trough inside it
    float ph = vPar.x, f = 1.0 - ph;
    float r1 = 0.18 + 0.8 * (1.0 - f * f), r2 = r1 * 0.62;
    float c1 = exp(-pow((d - r1) / 0.035, 2.0)), c2 = exp(-pow((d - r2) / 0.03, 2.0)) * 0.6, tr = exp(-pow((d - r1 + 0.06) / 0.05, 2.0));
    float k1 = (c1 + c2) * f * f, ab = tr * 0.18 * f * a;
    o = vec4(vec3(0.85, 0.95, 1.0) * k1 * 0.8 * a + vec3(0.03, 0.15, 0.32) * ab, ab);
  } else if (k < 26.5) {             // a scorch: the floor blackened where a bomb went off, its edge ragged, embers in it glowing and going out
                                      // (p0: its seed, p1: how hot it still is)
    float sd = vPar.x, heat = vPar.y;
    float n = lfF(c * 2.6 + sd * 7.0), n2 = lfF(c * 8.0 + sd * 3.0 + 11.0);
    float r = d + (n - 0.5) * 0.45, burn = 1.0 - smoothstep(0.2, 0.9, r), ab = burn * (0.5 + 0.4 * n2) * a;
    float emb = smoothstep(0.6, 0.75, n2) * (1.0 - smoothstep(0.15, 0.75, r)) * heat, rim = exp(-pow((r - 0.62) / 0.1, 2.0)) * heat * 0.5;
    o = vec4(vec3(1.0, 0.42, 0.07) * (emb * 1.6 + rim) * a + vec3(0.03, 0.022, 0.016) * ab, min(1.0, ab * 1.05));
  } else if (k > 27.5 && k < 28.5) {  // a Gravity 8 Ball's field: the floor darkening toward its middle (little light, much alpha), dark violet arms spiralling
                                      // in and turning, a thin bright ring where light is swallowed (its core's edge), and a faint flickering edge where its reach
                                      // ends: visible, never in the way (p0: its seed, p1: how strong it is now, 0-1, p2: its core, as a share of its radius)
    float on = vPar.y, core = max(vPar.z, 0.05), sd = vPar.x;
    if (d > 1.0) discard;
    float ang = atan(c.y, c.x), lr = log(max(d, 0.015));
    float arms = 0.5 + 0.5 * sin(ang * 3.0 + lr * 5.5 + uTime * 2.4 + sd * 6.0);   // three arms of a log spiral, winding in as they turn
    float n = lfF(vec2(ang * 1.6 + sd * 9.0 + lr * 2.0, d * 5.0 - uTime * 1.3));
    float deep = 1.0 - smoothstep(0.0, 1.0, d), dark = deep * deep * (0.5 + 0.5 * arms * (0.55 + 0.45 * n));
    float edge = exp(-pow((d - 0.965) / 0.022, 2.0)) * (0.55 + 0.45 * sin(ang * 7.0 - uTime * 2.6 + sd * 3.0));
    float rim = exp(-pow((d - core) / 0.03, 2.0)), inside = 1.0 - smoothstep(core * 0.8, core, d);
    vec3 lit = col * (arms * deep * 0.5 * (0.45 + n)) + col * edge * 0.4 + mix(col, vec3(1.0), 0.55) * rim * 0.85;
    o = vec4(lit * on * a, (dark * 0.8 + inside * 0.15 + rim * 0.15) * on * a);
  } else if (k > 29.5) {              // a Dimension Rift: the floor broken like a pane of glass, and the hole in it, violet light at every edge (its colour's red: how far the cracks have run,
                                      // 0-1, its green: its seed; p0: how wide the hole is, 0-1, p1: how far black glass has closed over it, 0-1, p2: the share of its time left: the ring round it)
    const float E = 0.588; float crack = vCol.r, sd = vCol.g * 9.0, open = vPar.x, seal = vPar.y, left = vPar.z;
    if (d > 1.0) discard;
    float ang = atan(c.y, c.x), f = (ang + 3.14159265) / 6.2831853 * 14.0, id = floor(f), near = 9.0, side = 1.0;
    for (int j = -1; j <= 1; j++) { float i0 = mod(id + float(j) + 14.0, 14.0), i1 = mod(i0 + 1.0, 14.0);   // the hole's edge: a jagged star, straight from point to point
      float a0 = i0 / 14.0 * 6.2831853 - 3.14159265, a1 = a0 + 0.4487990;
      float r0 = E * open * (mod(i0, 2.0) < 0.5 ? 0.9 + 0.12 * lfH(vec2(i0, sd)) : 0.62 + 0.16 * lfH(vec2(i0, sd))), r1 = E * open * (mod(i1, 2.0) < 0.5 ? 0.9 + 0.12 * lfH(vec2(i1, sd)) : 0.62 + 0.16 * lfH(vec2(i1, sd)));
      vec2 A = vec2(cos(a0), sin(a0)) * r0, B = vec2(cos(a1), sin(a1)) * r1, e = B - A, w = c - A;
      near = min(near, length(w - e * clamp(dot(w, e) / max(dot(e, e), 1e-6), 0.0, 1.0)));
      if (j == 0) side = dot(w, vec2(e.y, -e.x)) > 0.0 ? 1.0 : -1.0; }
    float hole = open > 0.01 ? smoothstep(0.004, -0.004, near * side) : 0.0;
    float fr = fract(f), ln = 0.0, pn = 0.0;                                       // the cracks: out from each point, wandering, with others across between them
    for (int j = 0; j <= 1; j++) { float i0 = mod(id + float(j), 14.0), a0 = i0 / 14.0 * 6.2831853 - 3.14159265 + (lfN(vec2(d * 7.0, i0 * 3.1 + sd)) - 0.5) * 0.34 * smoothstep(E * open, 1.0, d);
      float da = abs(mod(ang - a0 + 3.14159265, 6.2831853) - 3.14159265) * d, far = crack * (0.62 + 0.38 * lfH(vec2(i0 + 5.0, sd)));
      ln = max(ln, exp(-pow(da / (0.009 * (1.25 - d)), 2.0)) * smoothstep(far, far - 0.12, d)); }
    float q0 = mix(0.66, 0.86, lfH(vec2(id, sd + 2.0))), q1 = mix(0.66, 0.86, lfH(vec2(id + 1.0, sd + 7.0))), qd = abs(d - mix(q0, q1, fr));
    float far = crack * 0.92; ln = max(ln, 0.8 * exp(-pow(qd / 0.006, 2.0)) * smoothstep(far, far - 0.1, d));
    pn = lfH(vec2(id, sd + (d > mix(q0, q1, fr) ? 11.0 : 3.0)));                    // the panes between them: some catch the light
    float lost = smoothstep(crack * 0.95, crack * 0.4, d), sheen = pn * pn * (0.6 + 0.4 * sin(uTime * 0.9 + pn * 20.0));
    vec3 lit = vec3(0.55, 0.16, 1.0) * (sheen * 0.32 * lost); float dark = (0.34 + 0.3 * pn) * lost;
    lit += (vec3(0.62, 0.2, 1.0) * 0.9 + vec3(0.55) * ln) * ln; dark = max(dark, ln * 0.5);
    vec2 sp = c / E; float sl = length(sp), tw = uTime * 0.35 + 1.9 / (0.35 + sl), cw = cos(tw), sw = sin(tw); vec2 sv = vec2(sp.x * cw - sp.y * sw, sp.x * sw + sp.y * cw);   // down in it: nearly nothing, violet clouds drawn round and in, and splinters far below that catch the light
    float cloud = smoothstep(0.34, 0.75, lfF(sv * 2.6 + sd)), dust = 0.0;
    for (int j = 0; j < 2; j++) { float z = 5.0 + 4.0 * float(j); vec2 q = sp * z + vec2(sd, uTime * 0.12 * (1.0 + float(j))), qi = floor(q), at = 0.2 + 0.6 * vec2(lfH(qi + 3.1), lfH(qi + 8.7)); float h = lfH(qi + 5.0);
      dust += step(0.55, h) * exp(-dot(fract(q) - at, fract(q) - at) * 260.0) * (0.55 + 0.45 * sin(uTime * (1.0 + 3.0 * h) + h * 40.0)); }
    vec3 deep = vec3(0.34, 0.06, 0.78) * cloud * 0.8 * smoothstep(0.05, 0.85, sl) + vec3(0.8, 0.6, 1.0) * dust;
    vec2 cell = floor(sp * 2.4 + vec2(lfN(sp * 1.3 + sd), lfN(sp * 1.3 - sd)) * 1.6); float face = lfH(cell + sd);   // black glass over it: its faces catch a little light, a glint going across
    float glint = exp(-pow((sp.x * 0.8 + sp.y * 0.6 - mod(uTime * 0.55, 4.5) + 2.2) / 0.16, 2.0));
    vec3 shut = vec3(0.10, 0.03, 0.22) * (0.65 + 0.9 * face) + deep * 0.5 + vec3(0.6, 0.35, 1.0) * glint * 0.16;
    lit = mix(lit, mix(deep, shut, seal), hole); dark = mix(dark, mix(0.985, 0.95, seal), hole);
    float rim = open > 0.01 ? exp(-near / 0.012) : 0.0, halo = open > 0.01 ? exp(-near / 0.075) * (side > 0.0 ? 1.0 : 0.6) : 0.0, live = 0.82 + 0.18 * lfN(vec2(ang * 4.0, uTime * 3.0));
    lit += (vec3(0.66, 0.24, 1.0) * (rim * 1.1 + halo * 0.42) + vec3(1.0) * exp(-near / 0.0045) * (open > 0.01 ? 0.75 : 0.0)) * live; dark = max(dark, max(rim * 0.7, halo * 0.3));
    if (left > 0.0) { float R = 0.655, on = step(mod(atan(c.x, -c.y) + 6.2831853, 6.2831853) / 6.2831853, left), rg = smoothstep(0.022, 0.015, abs(d - R)), gl = exp(-abs(d - R) / 0.03);   // its time, running down round it
      lit = mix(lit, mix(vec3(0.10, 0.03, 0.2), vec3(0.93, 0.8, 1.0), on), rg); dark = max(dark, rg * 0.95); lit += vec3(0.62, 0.2, 1.0) * gl * on * 0.5; }
    o = vec4(lit * a, dark * a);
  } else if (k > 28.5) {              // an 8 Ball imploding: its whole field rushing in to its middle, a bright violet front with darkness closing behind it,
                                      // gone in a blink (p0: how far through, 0-1)
    float ph = vPar.x, R = max(0.0, 1.0 - pow(ph, 0.65));
    if (d > 1.0) discard;
    float e = d - R, front = exp(-pow(e / (0.04 + 0.05 * (1.0 - ph)), 2.0)), wake = e > 0.0 ? exp(-e / 0.16) * (1.0 - ph) : 0.0;
    float inner = (1.0 - smoothstep(R * 0.55, R + 0.02, d)) * (1.0 - ph);
    o = vec4((col * (front * 1.25 + wake * 0.35) + vec3(1.0) * front * 0.35 * ph) * a, (inner * 0.55 + front * 0.2) * a);
  } else {                            // a rift: the floor over a wall coming up out of it. While the rock rumbles under it, the crust swells and fine
                                      // cracks run out along the seam; as the rock breaks through, the crust round its foot breaks into slabs, each
                                      // tipped up and lit as it faces the window, dark gaps between them and grit spilt along the seam; then it fades.
                                      // (p0: how far the cracks have run, 0-1; p1: how far it has broken open, 0-1; p2: its seed. The wall runs
                                      // across the quad, 0.8 of it each way.)
    float reach = vPar.x, open = vPar.y, sd = vPar.z;
    vec2 p = c; const float HL = 0.8;
    vec3 Lt = normalize(vec3(-0.45, -0.6, 1.0));            // toward the window's light (left, up the board, above)
    float ext = HL * (0.25 + 0.85 * reach);                 // how far along it the cracks have run
    float seamY = (lfN(vec2(p.x * 5.0 + sd * 17.0, sd * 5.0)) - 0.5) * 0.05 + (lfN(vec2(p.x * 23.0, sd * 2.0)) - 0.5) * 0.014;
    float along = 1.0 - smoothstep(ext * 0.8, ext, abs(p.x) + (lfN(vec2(p.y * 9.0, sd)) - 0.5) * 0.1);
    float bx = abs(p.x) / HL, by = p.y / 0.16;              // the swell over the rock before it breaks through: a gentle rise
    float B = exp(-pow(bx, 6.0) - by * by) * (1.0 - open) * (0.3 + 0.7 * reach);
    vec2 gB = vec2(-6.0 * pow(bx, 5.0) * sign(p.x) / HL, -2.0 * by / 0.16) * B;
    float hv = dot(-gB * 0.025, Lt.xy);                     // lighter where it rises toward the light, in shade beyond
    vec2 sc = vec2(13.0, 15.0), g = p * sc + sd * 3.7, gi = floor(g), gf = fract(g);   // the crust broken into slabs (cells)
    float d1 = 9.0, d2 = 9.0; vec2 id = gi, fp = gi;
    for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
      vec2 o2 = vec2(float(i), float(j)), h = vec2(lfH(gi + o2), lfH(gi + o2 + 37.0)), r = o2 + h - gf; float dd = dot(r, r);
      if (dd < d1) { d2 = d1; d1 = dd; id = gi + o2; fp = gi + o2 + h; } else if (dd < d2) d2 = dd;
    }
    float edge = sqrt(d2) - sqrt(d1);                       // (in cells: 0 on the crack between two slabs)
    vec2 pc = (fp - sd * 3.7) / sc;                         // this slab's middle
    float sideC = pc.y - (lfN(vec2(pc.x * 5.0 + sd * 17.0, sd * 5.0)) - 0.5) * 0.05;
    float nearC = exp(-abs(sideC) * 3.0) * (1.0 - smoothstep(ext * 0.8, ext, abs(pc.x)));
    float broke = nearC * (0.12 * reach * (1.0 - open) + open);
    vec2 tip = vec2((lfH(id + 3.0) - 0.5) * 0.8, sign(sideC) * (0.5 + 0.5 * lfH(id + 9.0)));   // tipped up along its edge by the seam
    vec3 n = normalize(vec3(tip * broke * 1.4, 1.0));
    float shade = dot(n, Lt) - Lt.z;
    float cracked = smoothstep(0.18, 0.42, nearC) * (open + (1.0 - open) * smoothstep(0.55, 0.9, nearC) * reach * step(0.4, lfH(id * 1.3 + 5.0)));
    float gw = (0.07 + 0.16 * open * nearC) * (0.55 + 0.9 * lfN(p * 17.0 + sd));
    float gap = (1.0 - smoothstep(gw * 0.45, gw, edge)) * cracked;
    float dS = abs(p.y - seamY), sw = (0.006 + 0.032 * open) * (0.55 + 0.9 * lfN(vec2(p.x * 13.0, sd * 3.0)));
    float seam = (1.0 - smoothstep(sw, sw + 0.008, dS)) * along;
    float dark = max(gap * 0.85, seam);
    float slab = smoothstep(0.18, 0.42, nearC) * open * (1.0 - dark);
    float lift = max(0.0, shade) * slab, sink = max(0.0, -shade) * slab;
    float grit = smoothstep(0.62, 0.8, lfN(p * 70.0 + sd * 9.0)) * exp(-dS * 14.0) * open * along * (1.0 - seam);
    float ao = exp(-dS * 18.0) * along * (0.08 * reach + 0.22 * open);   // the floor dimmer right by the seam
    float ab = dark * 0.85 + sink * 1.5 + max(0.0, -hv) + grit * 0.5 + ao * (1.0 - dark);
    vec3 rgb = vec3(0.07, 0.05, 0.035) * dark * 0.85 + vec3(1.0, 0.97, 0.92) * (lift * 1.2 + max(0.0, hv) * 0.9) + vec3(0.92, 0.82, 0.72) * grit * 0.5;
    o = vec4(rgb * a, min(1.0, ab) * a);
  }
  gl_FragColor = o;
}`;

// ---------------------------------------------------------------- ribbons: beams, lightning, the light they throw on the floor
const RCAP = 2600;                    // quads
const R_VS = /* glsl */`
attribute vec4 aL; attribute vec4 aK; attribute vec4 aP;
varying vec4 vL; varying vec4 vK; varying vec4 vP;
void main() { vL = aL; vK = aK; vP = aP; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.0); }`;
const R_FS = /* glsl */`
uniform float uTime;
varying vec4 vL; varying vec4 vK; varying vec4 vP;
${NOISE}
void main() {
  if (vK.x > 3.5) {                   // a disco ball's fan: every colour side by side, violet to red, brightest by the ball, dying away softly where it can't reach further
    float s = vL.x, u = clamp(vL.y, 0.0, 1.0), f = s / max(vL.z, 1.0), a4 = vP.x, h4 = vP.y;
    float hz = 0.80 * u - 0.01;                                                      // red on its left, through yellow, green and blue, to violet on its right (as in the picture)
    vec3 c4 = clamp(abs(fract(hz + vec3(0.0, 0.6667, 0.3333)) * 6.0 - 3.0) - 1.0, 0.0, 1.0); c4 = mix(c4, c4 * c4 * (3.0 - 2.0 * c4), 0.5); c4 += vec3(0.03, 0.02, 0.05);
    float side = smoothstep(0.0, 0.07, u) * smoothstep(1.0, 0.93, u), end = 1.0 - smoothstep(0.72, 1.0, f);
    float ray = 0.72 + 0.38 * lfN(vec2(u * 46.0, vP.z)) + 0.22 * (lfN(vec2(u * 150.0, vP.z + 3.0)) - 0.5);                 // finer rays in it
    float go = 0.86 + 0.34 * lfN(vec2(s * 0.045 - uTime * 11.0, u * 9.0));                                          // light running out along it
    float I4 = side * end * ray * go * (0.55 + 0.45 * h4) * mix(1.25, 0.62, smoothstep(0.0, 0.9, f));
    float hot = exp(-s / 15.0);
    gl_FragColor = vK.x < 4.5 ? vec4((c4 * I4 * 0.92 + vec3(1.0) * hot * side * 0.5) * a4, I4 * 0.62 * a4) : vec4((c4 * I4 * 0.42 + vec3(1.0) * hot * side * 0.6) * a4, I4 * 0.10 * a4);
    return;
  }
  float al = vL.x, ac = vL.y, L = vL.z, hw = vL.w;
  float d = length(vec2(max(max(-al, al - L), 0.0), ac)) / hw;
  if (d > 1.0) discard;
  float k = vK.x; vec3 col = vK.yzw; float a = vP.x, heat = vP.y, seed = vP.z;
  vec4 o;
  if (k < 0.5) {                      // a laser beam: a thin white-hot core in a crimson glow, energy surging along it
    float f1 = lfN(vec2(al * 0.06 - uTime * 16.0, seed * 7.0)), f2 = lfN(vec2(al * 0.19 - uTime * 27.0, seed * 3.0 + 5.0));
    float fl = 0.8 + 0.45 * f1 * f2 + 0.08 * sin(uTime * 61.0);
    float core = exp(-d * d * 70.0), inner = exp(-d * d * 12.0), halo = exp(-d * 3.6) * (1.0 - d);
    o = vec4((vec3(1.0) * core * 1.7 + mix(col, vec3(1.0, 0.85, 0.88), 0.45) * inner * 0.9 * fl + col * halo * 0.75 * fl) * a, (halo * 0.42 + inner * 0.2) * a);
  } else if (k < 1.5) {               // lightning: white-hot, in a glow of its colour
    float core = exp(-d * d * 90.0), inner = exp(-d * d * 16.0), halo = exp(-d * 3.4) * (1.0 - d);
    o = vec4((vec3(1.0) * core * 1.4 + mix(col, vec3(0.86, 0.93, 1.0), 0.5) * inner * 0.45 + col * halo * 0.42) * a, (halo * 0.26 + inner * 0.08) * a);
  } else if (k < 2.5) {               // the light a beam throws on the floor under it
    float g = exp(-d * d * 3.2) * (1.0 - d);
    float fl = 0.85 + 0.25 * lfN(vec2(al * 0.05 - uTime * 10.0, seed));
    o = vec4(col * g * fl * a, g * 0.34 * a);
  } else {                            // a frosty trail of light behind a salt star, fading toward its tail
    float u = clamp(al / max(L, 1e-3), 0.0, 1.0);
    float mist = 0.5 + 0.9 * lfF(vec2(al * 0.12, ac * 0.3) + seed * 7.0 + vec2(uTime * 0.6, 0.0));
    float g = exp(-d * d * 4.0) * (1.0 - d) * u, gm = exp(-d * d * 3.0) * (1.0 - d) * (0.2 + 0.8 * u) * mist;
    vec2 cl = floor(vec2(al * 0.45, ac * 0.7) + seed * 13.0); float h = lfH(cl);
    float tw = step(0.8, h) * pow(max(0.0, sin(uTime * (8.0 + 9.0 * h) + h * 50.0)), 8.0);
    o = vec4((vec3(0.6, 0.86, 1.0) * gm * 0.8 + vec3(1.0) * tw * (g + 0.3 * gm) * 1.6) * a, min(gm * 0.8, 0.9) * a);
  }
  gl_FragColor = o;
}`;

// ---------------------------------------------------------------- liquids: the shape of all the water and acid, then its surface
// Each blob is splatted into a map over the board (water in red, acid in green, how ionized the water is in blue, a shock running
// through it in alpha), adding up, so blobs near each other run together; the surface is where the sum passes LQT.
const LQCAP = 1600, LQT = 0.3086;     // (a blob reaches 1.5 its radius; the sum is LQT at its radius alone)
const S_VS = /* glsl */`
uniform vec4 uRect;
attribute vec4 iC; attribute vec4 iW;
varying vec2 vUv; varying vec4 vW; varying float vKind;
void main() { vUv = position.xy; vW = iW; vKind = iC.w;
  vec2 b = iC.xy + position.xy * iC.z * 1.5;
  gl_Position = vec4((b - uRect.xy) / uRect.zw * 2.0 - 1.0, 0.0, 1.0); }`;
const S_FS = /* glsl */`
varying vec2 vUv; varying vec4 vW; varying float vKind;
void main() { float f = max(0.0, 1.0 - dot(vUv, vUv)); f *= f * vW.x;
  gl_FragColor = vKind < 0.5 ? vec4(f, 0.0, f * vW.y, f * vW.z) : vec4(0.0, f, 0.0, 0.0); }`;
const L_VS = /* glsl */`
uniform vec4 uBox;
varying vec3 vW;
void main() { vW = vec3(uBox.x + position.x * uBox.z, 0.09, uBox.y + position.y * uBox.w); gl_Position = projectionMatrix * viewMatrix * vec4(vW, 1.0); }`;
const L_FS = /* glsl */`
uniform sampler2D uField; uniform vec4 uRect; uniform float uTime; uniform vec3 uLamp;
varying vec3 vW;
${NOISE}
vec4 fld(vec2 b) { return texture2D(uField, (b - uRect.xy) / uRect.zw); }
vec2 ripples(vec2 b, float t) {       // the slope of small waves moving over it
  vec2 g = vec2(0.8, 0.6) * cos(dot(b, vec2(0.8, 0.6)) * 0.55 + t * 2.1) * 0.08
         + vec2(-0.5, 0.86) * cos(dot(b, vec2(-0.5, 0.86)) * 0.83 - t * 2.7) * 0.06
         + vec2(0.97, -0.24) * cos(dot(b, vec2(0.97, -0.24)) * 1.31 + t * 3.3) * 0.04;
  return g + (vec2(lfN(b * 0.3 + t * 0.6), lfN(b * 0.3 - t * 0.5 + 5.0)) - 0.5) * 0.22;
}
float caustic(vec2 p, float t) {
  vec2 q = p;
  for (int n = 0; n < 3; n++) { float fn = float(n); q += vec2(sin(q.y * 1.7 + t * 0.9 + fn * 2.1), cos(q.x * 1.5 - t * 0.7 + fn * 1.3)) * 0.45; }
  float v = sin(q.x * 2.0) * sin(q.y * 2.0);
  return pow(1.0 - abs(v), 7.0);
}
float bubbles(vec2 b, float t, out float pops) {   // bubbles welling up in acid: domes swelling, their skin and a glint catching the light, a flash as they pop
  vec2 p = b / 8.0, ip = floor(p), fp = fract(p); float v = 0.0; pops = 0.0;
  for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec2 g = vec2(float(x), float(y)), id = ip + g; float h = lfH(id);
    if (h < 0.52) continue;
    vec2 cc = g + vec2(lfH(id + 3.1), lfH(id + 7.7)) * 0.6 + 0.2 - fp;
    float life = fract(t * (0.22 + 0.4 * h) + h * 13.0), r = (0.05 + 0.2 * life) * (0.6 + 0.7 * h), dd = length(cc);
    float on = smoothstep(0.0, 0.12, life) * (1.0 - smoothstep(0.86, 0.9, life));
    float body = 1.0 - smoothstep(r * 0.6, r, dd), skin = smoothstep(r * 0.3, r, dd) * body;
    vec2 gp = cc + vec2(0.34, 0.4) * r; float gl = exp(-dot(gp, gp) / (r * r * 0.05 + 1e-5));
    v += (skin * 0.4 + gl) * on;
    float pp = clamp((life - 0.88) / 0.12, 0.0, 1.0);
    pops += step(0.88, life) * exp(-dd * dd / (r * r * (0.8 + 3.0 * pp) + 1e-5)) * (1.0 - pp);
  }
  return v;
}
void main() {
  vec2 b = vW.xz;
  vec2 bw = b + (vec2(lfN(b * 0.11 + 1.7), lfN(b * 0.11 + 9.2)) - 0.5) * 5.0;   // edges a little uneven, as a real puddle's are
  vec4 F = fld(bw);
  if (F.r < LQT - 0.14 && F.g < 0.004) discard;
  float ds = 1.6;
  vec4 gx = (fld(bw + vec2(ds, 0.0)) - fld(bw - vec2(ds, 0.0))) / (2.0 * ds), gz = (fld(bw + vec2(0.0, ds)) - fld(bw - vec2(0.0, ds))) / (2.0 * ds);
  vec3 V = normalize(cameraPosition - vW), Ld = normalize(uLamp - vW), Hh = normalize(Ld + V);
  vec2 rip = ripples(b, uTime);
  vec3 col = vec3(0.0); float al = 0.0;
  // water: clear and a little blue, deeper in its middle; it mirrors the room and the window, glints in the sun, throws caustics
  float ew = F.r - LQT, mw = clamp(ew / max(fwidth(ew), 1e-4) + 0.5, 0.0, 1.0);
  if (F.r > LQT - 0.14) {
    float dep = clamp(ew / 0.5, 0.0, 1.0);
    vec3 N = normalize(vec3(-gx.r * 9.0 + rip.x, 1.0, -gz.r * 9.0 + rip.y));
    float spec = pow(max(dot(N, Hh), 0.0), 240.0) * 2.6;
    vec3 Rr = reflect(-V, N);
    float fres = 0.05 + 0.95 * pow(1.0 - max(dot(N, V), 0.0), 5.0);
    vec3 sky = mix(vec3(0.58, 0.66, 0.76), vec3(1.0), smoothstep(0.35, 1.0, Rr.y)) + vec3(1.0, 0.95, 0.86) * pow(max(dot(Rr, Ld), 0.0), 28.0) * 0.9;
    float ab = (0.17 + 0.3 * dep) * mw;
    vec3 wc = vec3(0.07, 0.36, 0.78) * ab;
    wc += vec3(0.62, 0.86, 1.0) * caustic(b * 0.17, uTime) * 0.22 * mw * (0.35 + 0.65 * dep);
    wc += sky * fres * mw * 0.8 + vec3(1.0) * spec * mw;
    float rim = mw * (1.0 - smoothstep(0.0, 0.07, ew));
    wc += vec3(0.8, 0.93, 1.0) * rim * 0.32;
    float ion = clamp(F.b / max(F.r, 1e-3), 0.0, 1.0), zap = clamp(F.a / max(F.r, 1e-3), 0.0, 1.0);
    if (ion > 0.01 || zap > 0.01) {   // ionized: it glows and crackles with electricity; a shock through it lights every thread of it
      float st = floor(uTime * (18.0 + 12.0 * zap));
      float n1 = lfN(b * 0.085 + vec2(st * 0.61, st * 0.37)), n2 = lfN(b * 0.19 + vec2(-st * 0.43, st * 0.71) + 4.0);
      float ex = mix(22.0, 9.0, zap), fil = pow(1.0 - abs(2.0 * n1 - 1.0), ex) + 0.6 * pow(1.0 - abs(2.0 * n2 - 1.0), ex * 1.4);
      wc += ion * mw * vec3(0.13, 0.83, 0.93) * (0.28 + 0.1 * sin(uTime * 9.0 + b.x * 0.1));
      wc += max(ion, zap) * mw * vec3(0.8, 0.97, 1.0) * fil * (1.4 + 1.6 * zap) + zap * mw * vec3(0.2, 0.75, 1.0) * 0.4;
      ab += (ion * 0.08 + zap * 0.12) * mw;
    }
    float out1 = (1.0 - mw) * (1.0 - smoothstep(0.0, 0.05, -ew)), wet = (1.0 - mw) * (1.0 - smoothstep(0.0, 0.14, -ew));
    wc += vec3(0.02, 0.07, 0.13) * (out1 * 0.22 + wet * 0.06);
    col += wc; al += ab + out1 * 0.22 + wet * 0.06;
  }
  // acid: glowing toxic green, currents of brighter acid flowing in it, bubbling, glossy, lighting the floor round it
  if (F.g > 0.004) {
    float ea = F.g - LQT, ma = clamp(ea / max(fwidth(ea), 1e-4) + 0.5, 0.0, 1.0), da = clamp(ea / 0.5, 0.0, 1.0);
    vec2 ga = vec2(gx.g, gz.g);
    vec3 Na = normalize(vec3(-ga.x * 6.0 + rip.x * 0.22, 1.0, -ga.y * 6.0 + rip.y * 0.22));   // (thick: it barely ripples)
    vec2 fp = b * 0.03, wq = vec2(lfF(fp + vec2(uTime * 0.07, 0.0)), lfF(fp + vec2(5.2, -uTime * 0.06)));
    float sw = lfF(fp * 1.7 + wq * 2.2 + vec2(uTime * 0.05, -uTime * 0.04)), vein = pow(1.0 - abs(2.0 * sw - 1.0), 5.0);
    vec3 glo = vec3(0.42, 1.0, 0.1);
    float aa = (0.6 + 0.26 * da) * ma;
    vec3 ac = vec3(0.05, 0.24, 0.012) * aa + glo * (0.13 + 0.2 * da) * (0.7 + 0.6 * sw) * ma;
    ac += vec3(0.72, 1.0, 0.32) * vein * (0.14 + 0.2 * da) * ma;
    float pops, bb = bubbles(b, uTime, pops);
    ac += vec3(0.82, 1.0, 0.55) * bb * ma * 0.75 + vec3(0.7, 1.0, 0.35) * pops * ma * 0.6;
    vec3 Ra = reflect(-V, Na); float fa = 0.04 + 0.96 * pow(1.0 - max(dot(Na, V), 0.0), 5.0);
    ac += mix(vec3(0.5, 0.66, 0.45), vec3(0.95, 1.0, 0.9), smoothstep(0.35, 1.0, Ra.y)) * fa * 0.5 * ma;
    // the lamp in it: a soft sheen, and glints where its slow swell catches it
    vec3 Ns = normalize(vec3(-ga.x * 6.0 + rip.x * 0.8, 1.0, -ga.y * 6.0 + rip.y * 0.8));
    ac += mix(glo, vec3(1.0), 0.45) * pow(max(dot(Na, Hh), 0.0), 150.0) * 0.22 * ma + vec3(0.92, 1.0, 0.85) * pow(max(dot(Ns, Hh), 0.0), 900.0) * 0.75 * ma;
    float rimA = ma * (1.0 - smoothstep(0.0, 0.05, ea));
    ac += (glo * 0.8 + vec3(0.3, 0.3, 0.15)) * rimA;
    float dOut = max(-ea, 0.0) / max(length(ga), 1e-3), spill = (1.0 - ma) * exp(-dOut / 8.0);
    ac += glo * spill * 0.45; aa += spill * 0.12;
    col += ac; al += aa;
  }
  gl_FragColor = vec4(col, min(al, 1.0));
}`.replace(/LQT/g, LQT.toFixed(4));

export function makeFx(R, scene, eye, lamp, TIME) {
  const group = new Group(); group.name = 'fx'; scene.add(group);
  const time = TIME;

  // particles
  const qg = new InstancedBufferGeometry();
  qg.setAttribute('position', new BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3));
  qg.setIndex([0, 1, 2, 0, 2, 3]);
  const qa = ['iA', 'iB', 'iC', 'iD'].map(n => { const a = new InstancedBufferAttribute(new Float32Array(QCAP * 4), 4); a.setUsage(DynamicDrawUsage); qg.setAttribute(n, a); return a; });
  qg.instanceCount = 0;
  const qm = new ShaderMaterial(Object.assign({ uniforms: { uTime: time }, vertexShader: Q_VS, fragmentShader: Q_FS, side: DoubleSide }, PREMUL));
  const quads = new Mesh(qg, qm); quads.frustumCulled = false; quads.renderOrder = 6; quads.name = 'fx:quads';
  // the flat ones under everything that stands (a second copy of the same geometry, drawn before the models' see-through parts)
  const fm = qm;
  const flats = new Mesh(new InstancedBufferGeometry(), fm); flats.frustumCulled = false; flats.renderOrder = -0.4; flats.name = 'fx:flats';
  flats.geometry.setAttribute('position', qg.attributes.position); flats.geometry.setIndex(qg.index);
  const fa = ['iA', 'iB', 'iC', 'iD'].map(n => { const a = new InstancedBufferAttribute(new Float32Array(QCAP * 4), 4); a.setUsage(DynamicDrawUsage); flats.geometry.setAttribute(n, a); return a; });
  flats.geometry.instanceCount = 0;

  // ribbons
  const rg = new BufferGeometry();
  const rpos = new Float32Array(RCAP * 4 * 3), rL = new Float32Array(RCAP * 4 * 4), rK = new Float32Array(RCAP * 4 * 4), rP = new Float32Array(RCAP * 4 * 4);
  const ra = [['position', rpos, 3], ['aL', rL, 4], ['aK', rK, 4], ['aP', rP, 4]].map(([n, arr, k]) => { const a = new BufferAttribute(arr, k); a.setUsage(DynamicDrawUsage); rg.setAttribute(n, a); return a; });
  const IX = RCAP * 4 > 65535 ? new Uint32Array(RCAP * 6) : new Uint16Array(RCAP * 6);
  for (let i = 0; i < RCAP; i++) { const v = i * 4, o = i * 6; IX[o] = v; IX[o + 1] = v + 1; IX[o + 2] = v + 2; IX[o + 3] = v + 1; IX[o + 4] = v + 3; IX[o + 5] = v + 2; }
  rg.setIndex(new BufferAttribute(IX, 1));
  rg.setDrawRange(0, 0);
  const rm = new ShaderMaterial(Object.assign({ uniforms: { uTime: time }, vertexShader: R_VS, fragmentShader: R_FS, side: DoubleSide }, PREMUL));
  const ribbons = new Mesh(rg, rm); ribbons.frustumCulled = false; ribbons.renderOrder = 5; ribbons.name = 'fx:ribbons';
  // floor light under beams, drawn with the flat things (before the models' see-through parts)
  const sg = new BufferGeometry();
  const spos = new Float32Array(600 * 4 * 3), sL = new Float32Array(600 * 16), sK = new Float32Array(600 * 16), sP = new Float32Array(600 * 16);
  const sa = [['position', spos, 3], ['aL', sL, 4], ['aK', sK, 4], ['aP', sP, 4]].map(([n, arr, k]) => { const a = new BufferAttribute(arr, k); a.setUsage(DynamicDrawUsage); sg.setAttribute(n, a); return a; });
  sg.setIndex(new BufferAttribute(IX.slice(0, 600 * 6), 1)); sg.setDrawRange(0, 0);
  const spill = new Mesh(sg, rm); spill.frustumCulled = false; spill.renderOrder = -0.45; spill.name = 'fx:spill';

  // liquids
  const half = R.extensions.has('EXT_color_buffer_float') || R.extensions.has('EXT_color_buffer_half_float');
  const rt = new WebGLRenderTarget(320, 640, { type: half ? HalfFloatType : UnsignedByteType, depthBuffer: false, stencilBuffer: false, magFilter: LinearFilter, minFilter: LinearFilter, generateMipmaps: false, wrapS: ClampToEdgeWrapping, wrapT: ClampToEdgeWrapping });
  const lg = new InstancedBufferGeometry();
  lg.setAttribute('position', qg.attributes.position); lg.setIndex(qg.index);
  const la = ['iC', 'iW'].map(n => { const a = new InstancedBufferAttribute(new Float32Array(LQCAP * 4), 4); a.setUsage(DynamicDrawUsage); lg.setAttribute(n, a); return a; });
  lg.instanceCount = 0;
  const RECT = { value: new Vector4(0, 0, 1, 1) };
  const sm = new ShaderMaterial({ uniforms: { uRect: RECT }, vertexShader: S_VS, fragmentShader: S_FS, depthTest: false, depthWrite: false, transparent: true,
    blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneFactor, blendSrcAlpha: OneFactor, blendDstAlpha: OneFactor });
  const splats = new Mesh(lg, sm); splats.frustumCulled = false;
  const sscene = new Scene(); sscene.add(splats);
  const lqGeo = new BufferGeometry();
  lqGeo.setAttribute('position', new BufferAttribute(new Float32Array([0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0]), 3)); lqGeo.setIndex([0, 2, 1, 0, 3, 2]);
  const BOX = { value: new Vector4(0, 0, 1, 1) };
  const lm = new ShaderMaterial(Object.assign({ uniforms: { uField: { value: rt.texture }, uRect: RECT, uBox: BOX, uTime: time, uLamp: lamp }, vertexShader: L_VS, fragmentShader: L_FS }, PREMUL));
  lm.side = DoubleSide;
  const liquid = new Mesh(lqGeo, lm); liquid.frustumCulled = false; liquid.renderOrder = -0.5; liquid.name = 'fx:liquid';

  group.add(liquid, spill, flats, ribbons, quads);
  for (const o of group.children) o.visible = false;

  const cam = new Vector3(), _a = new Vector3(), _b = new Vector3(), _d = new Vector3(), _s = new Vector3(), _v = new Vector3(), _p = new Vector3(), _n = new Vector3();
  const up = new Vector3(0, 1, 0);
  let nr = 0, ns = 0;                  // ribbon quads written this frame (upright, and flat on the floor)

  // a ribbon through the points P (world, flat [x, y, z, ...], n of them), hw half wide, its ends rounded; flat: lying on the floor
  function ribbon(P, n, hw, flat, k, c, a, heat, seed) {
    if (n < 2) return;
    const pos = flat ? spos : rpos, L4 = flat ? sL : rL, K4 = flat ? sK : rK, P4 = flat ? sP : rP, cap = flat ? 600 : RCAP;
    let total = 0; for (let i = 1; i < n; i++) total += Math.hypot(P[i * 3] - P[i * 3 - 3], P[i * 3 + 1] - P[i * 3 - 2], P[i * 3 + 2] - P[i * 3 - 1]);
    if (total < 1e-3) return;
    let along = 0, prevL = null, prevR = null, prevA = 0;
    for (let i = 0; i < n; i++) {
      _p.set(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]);
      const i0 = Math.max(0, i - 1), i1 = Math.min(n - 1, i + 1);
      _a.set(P[i0 * 3], P[i0 * 3 + 1], P[i0 * 3 + 2]); _b.set(P[i1 * 3], P[i1 * 3 + 1], P[i1 * 3 + 2]);
      _d.subVectors(_b, _a).normalize();
      _v.copy(flat ? up : _n.subVectors(cam, _p).normalize());
      _s.crossVectors(_d, _v); if (_s.lengthSq() < 1e-8) _s.set(1, 0, 0); _s.normalize();
      let m = 1;
      if (i > 0 && i < n - 1) {        // a mitred joint: the strip keeps its width round the bend
        _n.set(P[i * 3] - _a.x, P[i * 3 + 1] - _a.y, P[i * 3 + 2] - _a.z).normalize(); const s0 = _n.cross(_v).normalize();
        m = 1 / Math.max(0.35, Math.abs(s0.dot(_s)));
      }
      if (i > 0) along += Math.hypot(P[i * 3] - P[i * 3 - 3], P[i * 3 + 1] - P[i * 3 - 2], P[i * 3 + 2] - P[i * 3 - 1]);
      let ax = along;
      if (i === 0) { _p.addScaledVector(_d, -hw); ax = -hw; }
      if (i === n - 1) { _p.addScaledVector(_d, hw); ax = total + hw; }
      const Lx = _p.x - _s.x * hw * m, Ly = _p.y - _s.y * hw * m, Lz = _p.z - _s.z * hw * m, Rx = _p.x + _s.x * hw * m, Ry = _p.y + _s.y * hw * m, Rz = _p.z + _s.z * hw * m;
      if (i > 0) {
        const q = flat ? ns : nr; if (q >= cap) return;
        const v = q * 4, put = (j, x, y, z, al, acr) => {
          pos[(v + j) * 3] = x; pos[(v + j) * 3 + 1] = y; pos[(v + j) * 3 + 2] = z;
          L4.set([al, acr, total, hw], (v + j) * 4); K4.set([k, c[0], c[1], c[2]], (v + j) * 4); P4.set([a, heat, seed, 0], (v + j) * 4);
        };
        put(0, prevL[0], prevL[1], prevL[2], prevA, -hw); put(1, prevR[0], prevR[1], prevR[2], prevA, hw);
        put(2, Lx, Ly, Lz, ax, -hw); put(3, Rx, Ry, Rz, ax, hw);
        if (flat) ns++; else nr++;
      }
      prevL = [Lx, Ly, Lz]; prevR = [Rx, Ry, Rz]; prevA = ax;
    }
  }
  // lightning from A to B (world): jagged by halving its way again and again, each middle pushed aside, with a branch or two
  const BOLT = new Float32Array(3 * 70);
  function jag(A, B, rough, depth, out, at) {
    out[at * 3] = A[0]; out[at * 3 + 1] = A[1]; out[at * 3 + 2] = A[2];
    const n = 1 << depth;
    for (let i = 1; i <= n; i++) { const f = i / n; out[(at + i) * 3] = A[0] + (B[0] - A[0]) * f; out[(at + i) * 3 + 1] = A[1] + (B[1] - A[1]) * f; out[(at + i) * 3 + 2] = A[2] + (B[2] - A[2]) * f; }
    for (let step = n; step > 1; step >>= 1) {
      for (let i = step / 2; i < n; i += step) {
        const i0 = i - step / 2, i1 = i + step / 2, L = Math.hypot(out[(at + i1) * 3] - out[(at + i0) * 3], out[(at + i1) * 3 + 1] - out[(at + i0) * 3 + 1], out[(at + i1) * 3 + 2] - out[(at + i0) * 3 + 2]);
        for (let d = 0; d < 3; d++) out[(at + i) * 3 + d] = (out[(at + i0) * 3 + d] + out[(at + i1) * 3 + d]) / 2 + (Math.random() * 2 - 1) * L * rough * (d === 1 ? 0.5 : 1);
      }
    }
    return n + 1;
  }
  function bolt(o) {
    const A = [o.a[0], o.a[2], o.a[1]], B = [o.b[0], o.b[2], o.b[1]], len = Math.hypot(B[0] - A[0], B[1] - A[1], B[2] - A[2]);
    if (len < 0.5) return;
    const depth = len > 60 ? 5 : len > 25 ? 4 : len > 8 ? 3 : 2, n = jag(A, B, 0.34, depth, BOLT, 0), w = o.w || 1, c = o.c, a = o.a2 == null ? 1 : o.a2;
    ribbon(BOLT, n, 2.2 + w * 1.9, false, RIB.bolt, c, a, 0, o.seed || 0);
    const forks = Math.random() < (o.fork == null ? 0.6 : o.fork) * Math.min(1, len / 30) ? 1 + (Math.random() < 0.4 ? 1 : 0) : 0;
    for (let f = 0; f < forks; f++) {   // a branch off it, thinner and shorter
      const i = 1 + Math.floor(Math.random() * (n - 2)), S = [BOLT[i * 3], BOLT[i * 3 + 1], BOLT[i * 3 + 2]];
      const bl = len * (0.2 + Math.random() * 0.25), dx = B[0] - A[0], dz = B[2] - A[2], an = Math.atan2(dz, dx) + (Math.random() < 0.5 ? -1 : 1) * (0.4 + Math.random() * 0.6);
      const E = [S[0] + Math.cos(an) * bl, Math.max(0.3, S[1] + (Math.random() - 0.5) * bl * 0.4), S[2] + Math.sin(an) * bl];
      const P2 = new Float32Array(3 * 20), m = jag(S, E, 0.38, Math.max(2, depth - 2), P2, 0);
      ribbon(P2, m, 1.6 + w * 1.2, false, RIB.bolt, c, a * 0.7, 0, (o.seed || 0) + f + 1);
    }
  }

  const WPT = new Float32Array(3 * 64);
  function draw(fx, fl) {
    nr = 0; ns = 0;
    cam.setFromMatrixPosition(eye.matrixWorld);
    // particles: flat ones and upright ones into their own meshes
    let nu = 0, nf = 0;
    const q = fx && fx.q, nq = fx ? fx.nq || 0 : 0;
    const [A, B, C, D] = qa.map(a => a.array), [FA, FB, FC, FD] = fa.map(a => a.array);
    for (let i = 0; i < nq; i++) {
      const o = i * QN, flat = q[o + 8] > 19.5;
      if (flat ? nf >= QCAP : nu >= QCAP) continue;
      const j = (flat ? nf++ : nu++) * 4, a = flat ? FA : A, b = flat ? FB : B, c = flat ? FC : C, d = flat ? FD : D;
      a[j] = q[o]; a[j + 1] = q[o + 2] + (flat ? 0.12 : 0); a[j + 2] = q[o + 1]; a[j + 3] = q[o + 3];
      b[j] = q[o + 4]; b[j + 1] = q[o + 5]; b[j + 2] = q[o + 6]; b[j + 3] = q[o + 7];
      c[j] = q[o + 8]; c[j + 1] = q[o + 9]; c[j + 2] = q[o + 10]; c[j + 3] = q[o + 11];
      d[j] = q[o + 12]; d[j + 1] = q[o + 14]; d[j + 2] = q[o + 13]; d[j + 3] = q[o + 15];
    }
    for (const [arr, n, g] of [[qa, nu, qg], [fa, nf, flats.geometry]]) {
      g.instanceCount = n;
      if (n) for (const at of arr) { at.clearUpdateRanges(); at.addUpdateRange(0, n * 4); at.needsUpdate = true; }
    }
    quads.visible = nu > 0; flats.visible = nf > 0;

    // ribbons
    for (const r of (fx && fx.rb) || []) if (r.quad) {   // a slice of a fan: four corners as they are
      const flat = r.k === RIB.fan, i = flat ? ns : nr; if (i >= (flat ? 600 : RCAP)) continue;
      const pos = flat ? spos : rpos, L4 = flat ? sL : rL, K4 = flat ? sK : rK, P4 = flat ? sP : rP;
      for (let j = 0; j < 4; j++) { const v = i * 4 + j, q = r.quad[j]; pos[v * 3] = q[0]; pos[v * 3 + 1] = q[2] + (flat ? 0.17 : 0); pos[v * 3 + 2] = q[1]; L4.set([r.s[j >> 1], r.u[j & 1], r.far, 0], v * 4); K4.set([r.k, 0, 0, 0], v * 4); P4.set([r.a, r.heat || 0, r.seed || 0, 0], v * 4); }
      if (flat) ns++; else nr++;
    }
    for (const r of (fx && fx.rb) || []) if (!r.quad) {   // (points on top of the last one left out: a strip can't turn on the spot)
      const m = r.pts.length / 3 | 0; let n = 0;
      for (let i = 0; i < m && n < 64; i++) {
        const x = r.pts[i * 3], y = r.pts[i * 3 + 2] + (r.k === RIB.spill ? 0.14 : 0), z = r.pts[i * 3 + 1];
        if (n && Math.abs(x - WPT[n * 3 - 3]) + Math.abs(y - WPT[n * 3 - 2]) + Math.abs(z - WPT[n * 3 - 1]) < 0.05) continue;
        WPT[n * 3] = x; WPT[n * 3 + 1] = y; WPT[n * 3 + 2] = z; n++;
      }
      ribbon(WPT, n, r.w, r.k === RIB.spill, r.k, r.c, r.a == null ? 1 : r.a, r.heat || 0, r.seed || 0);
    }
    for (const o of (fx && fx.bolts) || []) bolt(o);
    for (const [arr, n, g, m] of [[ra, nr, rg, ribbons], [sa, ns, sg, spill]]) {
      g.setDrawRange(0, n * 6); m.visible = n > 0;
      if (n) for (const at of arr) { at.clearUpdateRanges(); at.addUpdateRange(0, n * 4 * at.itemSize); at.needsUpdate = true; }
    }

    // liquids: splat the blobs into the map, then draw the surface over the part of the floor they cover
    const lq = fx && fx.lq, nl = fx ? Math.min(LQCAP, fx.nl || 0) : 0;
    liquid.visible = nl > 0;
    if (nl) {
      const [IC, IW] = la.map(a => a.array);
      let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
      for (let i = 0; i < nl; i++) {
        const o = i * LN, j = i * 4, r = lq[o + 2], m = lq[o + 3] > 0.5 ? 2.2 : 1.6;
        IC[j] = lq[o]; IC[j + 1] = lq[o + 1]; IC[j + 2] = r; IC[j + 3] = lq[o + 3];
        IW[j] = lq[o + 4]; IW[j + 1] = lq[o + 5]; IW[j + 2] = lq[o + 6]; IW[j + 3] = lq[o + 7];
        x0 = Math.min(x0, lq[o] - r * m); x1 = Math.max(x1, lq[o] + r * m); y0 = Math.min(y0, lq[o + 1] - r * m); y1 = Math.max(y1, lq[o + 1] + r * m);
      }
      lg.instanceCount = nl;
      for (const at of la) { at.clearUpdateRanges(); at.addUpdateRange(0, nl * 4); at.needsUpdate = true; }
      RECT.value.set(fl.x, fl.y, fl.w, fl.h);
      const pw = Math.round(clamp(fl.w / 1.25, 64, 512)), ph = Math.round(clamp(fl.h / 1.25, 64, 1024));
      if (rt.width !== pw || rt.height !== ph) rt.setSize(pw, ph);
      const was = R.getRenderTarget(), ac = R.autoClear;
      R.setRenderTarget(rt); R.autoClear = true; R.render(sscene, eye); R.setRenderTarget(was); R.autoClear = ac;
      BOX.value.set(Math.max(fl.x, x0), Math.max(fl.y, y0), Math.min(fl.x + fl.w, x1) - Math.max(fl.x, x0), Math.min(fl.y + fl.h, y1) - Math.max(fl.y, y0));
      if (BOX.value.z <= 0 || BOX.value.w <= 0) liquid.visible = false;
    }
    return { quads: nu, flats: nf, ribbons: nr, spill: ns, liquids: nl };
  }
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

  async function warm(pass) {         // every shader built before a match: each drawn once, into one pixel
    for (const o of group.children) o.visible = true;
    qg.instanceCount = 1; flats.geometry.instanceCount = 1; lg.instanceCount = 1; rg.setDrawRange(0, 6); sg.setDrawRange(0, 6);
    try {
      R.compile(sscene, eye);
      await R.compileAsync(group, eye, scene);
      const was = R.getRenderTarget(); R.setRenderTarget(rt); R.render(sscene, eye); R.setRenderTarget(was);
      if (pass) await pass();
    } catch (e) {}
    qg.instanceCount = 0; flats.geometry.instanceCount = 0; lg.instanceCount = 0; rg.setDrawRange(0, 0); sg.setDrawRange(0, 0);
    for (const o of group.children) o.visible = false;
  }
  return { draw, warm, group, half };
}
