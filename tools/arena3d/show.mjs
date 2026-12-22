// The arena's light show, drawn: the song that is on, in light round the arena (js/show.js says what plays when, and why it comes from one
// end of the board; built into js/arena3d.js with arena3d.mjs). Never on the field: what is on the floor of a fight is the fight (the owner,
// 2026-12-22: light on it was "too much for the eyes").
//
// Two draws, both light laid over what is there (premultiplied, as fx.mjs's):
//   the ground   round the arena, behind the far wall and out along both sides: the song's bands standing away from the walls, in the shape
//                of the song's look: checks (stacks of glass blocks), ice (crystals), venom (flames), liquid (a sloshing tank, beads
//                leaping out of it and falling back), waves (silk ribbons). Behind the far wall the low notes are in the middle; along a side they are nearest the Aux player's end. In the
//                chorus (heat) they leap about, come loose and throw sparks, and the song's three colours turn round through them.
//                Nothing in front, where your cards are
//   the walls    the light tubes at their foot beating with the kick, a glint running up them, and over them the song's bands standing in
//                the glass as columns of light, the low ones nearest the Aux player's end
//
// draw(s, B): s is the frame's show (index.html: show3d) or null: {look, col, col2, col3 [r, g, b], heat (0-1), turn, kick, snare, hat, lift, build, dropped, reach, beat,
// bands (6), from (1: your end, 0: the far one), k (how bright, all told), around (of that, the ground's),
// hit: [how far, how strong], calm (less motion asked for: a steady glow)}; B: {W, H, curb, rail (its height), style, day (a white floor in daylight round it)}
import { Mesh, Group, BufferGeometry, BufferAttribute, ShaderMaterial,
  CustomBlending, AddEquation, OneFactor, OneMinusSrcAlphaFactor, DoubleSide, Vector2, Vector3, Vector4 } from 'three';

const LIGHT = { transparent: true, depthWrite: false, depthTest: true, side: DoubleSide, blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, blendSrcAlpha: OneFactor, blendDstAlpha: OneMinusSrcAlphaFactor };
const MODE = { checks: 0, ice: 1, venom: 2, waves: 3, liquid: 4 };
const OUT = { back: 150, side: 90 };     // how far from the walls the ground's light goes (board units)

// ---------------------------------------------------------------- the light
// what both share: d is how far from the Aux player's end a point is (0-1)
const HEAD = /* glsl */`
precision highp float;
uniform vec3 uC, uD, uE; uniform vec4 uN;   // the song's colours, and the one its chorus burns in; its notes: kick, snare, hat, lift
uniform vec2 uQ;                         // the heat: how wild the song is (0-1), and how many turns its colours have made
uniform vec4 uP;                         // build, how far a drop's sweep has got (over 2: none), reach, beat
uniform vec2 uB[6];                      // the bands (x)
uniform vec2 uH, uK; uniform float uFrom, uCalm;   // a hit's roll: how far, how strong; how bright: the walls, the ground
float held(float d) { float z = uP.z * 1.28; return 1.0 - smoothstep(z - 0.22, z + 0.06, d); }            // the part of the arena the song has
float front(float d, float at, float w) { float e = d - at; return e > 0.0 ? exp(-e * e / (w * w * 0.12)) : exp(e / w); }   // a wave's: sharp ahead, a tail behind
float band(float f) { float x = clamp(f, 0.0, 0.9999) * 6.0; return x < 1.0 ? uB[0].x : x < 2.0 ? uB[1].x : x < 3.0 ? uB[2].x : x < 4.0 ? uB[3].x : x < 5.0 ? uB[4].x : uB[5].x; }
float sweep(float d) { return uP.y > 1.9 ? 0.0 : front(d, uP.y, 0.16) * (1.0 - 0.35 * d); }
float roll(float d) { return uH.y * front(d, uH.x, 0.14); }
// the song's colour at t: its own to its second, and as it heats up its third comes in and they all turn round
vec3 pal(float t) {
  vec3 cool = mix(uC, uD, clamp(t, 0.0, 1.0)); float x = fract(t * 0.6 + uQ.y / 3.0) * 3.0, f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(cool, x < 1.0 ? mix(uC, uD, f) : x < 2.0 ? mix(uD, uE, f) : mix(uE, uC, f), clamp(uQ.x * 1.5, 0.0, 1.0));
}
`;
// the ground: aU: how far along its wall (0-1), how far out from it (0-1), which (0 behind the far wall, 1 a side), how long the wall is
const GROUND_V = `attribute vec4 aU; varying vec4 vU; void main() { vU = aU; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const GROUND_F = HEAD + /* glsl */`
uniform int uMode; uniform float uDay; varying vec4 vU;
float h1(float n) { return fract(sin(n * 12.9898 + 4.1) * 43758.5453); }
float h2(float a, float b) { return fract(sin(a * 127.1 + b * 311.7) * 43758.5453); }
float n1(float x) { float i = floor(x), t = x - i; t = t * t * (3.0 - 2.0 * t); return mix(h1(i), h1(i + 1.0), t); }
float swell(float f) { float x = clamp(f, 0.0, 1.0) * 5.0, i = floor(x), t = x - i; t = t * t * (3.0 - 2.0 * t); return mix(band((i + 0.5) / 6.0), band((i + 1.5) / 6.0), t); }   // (the bands run together, for a curve)
bool back; float len, deep, push0;      // which wall; how long it is, and how far out its light goes (board units)
float where(float x) { float at = clamp(x / len, 0.0, 1.0); return back ? uFrom : mix(at, 1.0 - at, uFrom); }   // how far from the Aux player's end
// how tall the light stands at x along the wall (board units), id: whose (each has its own way of moving). It rides the bands, a ripple runs
// through it from the middle out, and in the heat some leap by themselves, others the next half beat
float tall(float x, float id) {
  float at = clamp(x / len, 0.0, 1.0), d = where(x), mid = back ? abs(at - 0.5) * 2.0 : d, odd = h1(id), own = back ? max(held(d), 0.5) : held(d), go = 1.0 - uCalm;
  float v = mix(swell(mid), 0.35 + 0.1 * uN.w, uCalm);
  float run = sin(6.2832 * (mid * 1.6 - uP.w * 0.25) + odd * 1.5) * 0.07 * go;
  float t = uP.w * 2.0, i = floor(t), q = t - i, leap = mix(pow(h2(id, i), 4.0), pow(h2(id, i + 1.0), 4.0), q * q * (3.0 - 2.0 * q)) * uQ.x * go;
  float h = (0.1 + (v + run) * (0.5 + 0.34 * uN.w) * (0.7 + 0.3 * odd) * (back ? 1.0 - 0.3 * mid : 0.9)) * own * (0.86 + 0.2 * uQ.x) + leap * 0.36 * own + push0 * 0.45;
  return clamp(h, 0.03, 0.9) * deep;
}
vec3 col; float cov;                    // what has been laid so far: its colour, and how much of what is behind it hides
void lay(vec3 c, float a) { a = clamp(a, 0.0, 1.0); col = mix(col, c, a); cov = a + cov * (1.0 - a); }

// ice: one clean row of tall crystals, a short one in front of each gap, all upright and evenly set, fanning out a little from the middle.
// Flat faces, thin bright edges and one smooth run of colour from foot to point: nothing in them, nothing showing through (the owner,
// 2026-12-22: the first ones, leaning over each other in three rows, looked messy)
void ice(float X, float Y) {
  float n = floor(len / 27.0), w = len / n, go = 1.0 - uCalm;
  for (int k = 0; k < 2; k++) {
    float K = float(k), s = X / w + K * 0.5, i0 = floor(s);
    for (int j = -1; j <= 1; j++) {
      float i = i0 + float(j), cx = (i + 0.5 - K * 0.5) * w; if (cx < 0.0 || cx > len) continue;
      float side = back ? (cx / len - 0.5) * 2.0 : 0.0, r = h1(i + K * 57.0 + 3.0), H0 = tall(cx, i + K * 57.0) * 1.15 + 8.0, H = (H0 < 60.0 || !back ? H0 : 60.0 + 48.0 * (1.0 - exp((60.0 - H0) / 48.0))) * (1.0 - 0.5 * K), hw = w * (0.31 + 0.11 * r - 0.10 * K) * smoothstep(0.0, 30.0, H + 6.0), tip = min(hw * 2.1, H * 0.6);
      float x0 = X - cx - Y * (side * 0.26 + (r - 0.5) * 0.10), e = clamp((Y - H + tip) / tip, 0.0, 1.0), off = (r - 0.5) * 0.9 * hw * e, x = x0 - off, W = hw * (0.8 + 0.2 * clamp(Y / max(H - tip, 1.0), 0.0, 1.0)) * (1.0 - e), sd = (W - abs(x)) * mix(1.0, 0.9, step(0.001, e));
      vec3 base = pal(Y / max(H, 1.0) * 0.75 + 0.08 * K); float out1 = length(vec2(max(-sd, 0.0), max(Y - H, 0.0)));
      lay(base * (1.0 - uDay * 0.2), exp(-out1 * 0.3) * 0.16 * (1.0 - uDay * 0.7) * (1.0 - K));      // its glow
      float in1 = Y > H ? 0.0 : smoothstep(-0.5, 0.5, sd); if (in1 <= 0.0) continue;
      float q = x / max(W, 0.01), f1 = smoothstep(-0.5, 0.5, x + W * 0.34), f2 = smoothstep(-0.5, 0.5, x - W * 0.34), up = smoothstep(-0.5, 0.5, Y - (H - tip) - (abs(q) < 0.34 ? 0.0 : (abs(q) - 0.34) * hw * 0.55));   // which face: left, middle, right; the shaft or the point
      float face = mix(mix(0.50, 0.95, f1), 0.68, f2) * mix(1.0, 1.28, up), run = Y / max(H, 1.0);
      float edge = max(exp(-pow((x + W * 0.34) / 0.55, 2.0)), exp(-pow((x - W * 0.34) / 0.55, 2.0))), rim = exp(-pow((sd - 0.7) / 0.6, 2.0));
      float sweepUp = exp(-pow((run - fract(uP.w * 0.25) * 1.5 + 0.25) / 0.09, 2.0)) * (0.12 + 0.4 * uN.y) * go;         // a soft light rising through all of them together
      vec3 cc = base * face * (0.45 + 0.75 * run + 0.35 * uN.x * go * (1.0 - run)) + mix(base, vec3(1.0), 0.7) * (edge * 0.22 + rim * 0.38 + sweepUp * face + 0.30 * up * f1 * (1.0 - f2));
      lay(cc * (K > 0.5 ? 0.92 : 1.0), in1 * 0.97);
    }
  }
}
// blocks: thick glass, each lit from inside, a lid that hangs over the stack and sinks; in the heat some break loose
void blocks(float X, float Y) {
  float w = len / floor(len / 15.0), i = floor(X / w), cx = (i + 0.5) * w, bh = 9.5, H = tall(cx, i), k = floor(Y / bh), r = h2(i, k), n = H / bh;
  for (int j = 1; j >= 0; j--) {        // (the block above is looked at too: its side hangs down over this one)
    float kk = k + float(j), on = clamp(n - kk, 0.0, 1.0), rr = h2(i, kk); on = on * on * (3.0 - 2.0 * on);
    float loose = uQ.x * (1.0 - uCalm) * step(0.72, h2(i + 3.0, kk + floor(uP.w * 2.0) * 7.0)) * smoothstep(0.35, 0.9, kk / max(n, 1.0)); float q = fract(uP.w * 2.0);
    vec2 p = vec2(X - cx - loose * (rr - 0.5) * 9.0 * sin(q * 3.1416), Y - (kk + 0.5) * bh - loose * 4.0 * sin(q * 3.1416)), b = vec2(w * 0.5 - 1.3, bh * 0.5 - 1.1) * (0.55 + 0.45 * on);
    vec2 o = abs(p) - b + 1.5; float sd = length(max(o, 0.0)) + min(max(o.x, o.y), 0.0) - 1.5;
    vec2 o2 = abs(p + vec2(0.0, 1.6)) - b + 1.5; float sd2 = length(max(o2, 0.0)) + min(max(o2.x, o2.y), 0.0) - 1.5;
    vec3 base = pal(kk * bh / deep * 0.9 + 0.1 * rr + (loose > 0.0 ? 0.33 : 0.0)); float top = smoothstep(1.6, 0.0, n - kk);
    lay(base * (1.0 - uDay * 0.2), exp(-max(sd, 0.0) * 0.55) * 0.26 * on * (1.0 - uDay * 0.6));
    lay(base * 0.3, (1.0 - smoothstep(-0.4, 0.4, sd2)) * on * 0.9);                  // its thickness
    float in1 = 1.0 - smoothstep(-0.4, 0.4, sd), lamp = exp(-dot(p / b, p / b) * 1.1), bev = exp(-abs(sd + 1.1) / 0.7);
    float lit = bev * (0.5 + 0.5 * clamp(p.y / b.y - p.x / b.x * 0.5, -1.0, 1.0));      // light on its upper left edge
    vec3 cc = base * (0.42 + 0.85 * lamp + 0.6 * top) * (0.78 + 0.35 * rr * uQ.x + 0.3 * uN.x * (1.0 - uCalm)) + mix(base, vec3(1.0), 0.7) * (lit * 0.55 + lamp * top * 0.5);
    lay(cc, in1 * on * 0.94);
  }
  float lid = H + 5.0 + 6.0 * (1.0 - uN.x) + 3.0 * h1(i); vec2 p = vec2(X - cx, Y - lid); float a = (1.0 - smoothstep(w * 0.5 - 2.2, w * 0.5 - 1.2, abs(p.x))) * exp(-p.y * p.y / 1.4);
  lay(mix(pal(0.9), vec3(1.0), 0.45), a * 0.9);
}
// venom: flames, near enough: a thick liquid drawn up in tongues that lick and throw drops off. (The owner, 2026-12-22: "flames look great", keep them.) liq: how far inside it a point is
float smin(float a, float b, float k) { float h = max(k - abs(a - b), 0.0) / k; return min(a, b) - h * h * k * 0.25; }
float liq(vec2 p) {
  float w = 19.0, i0 = floor(p.x / w), go = 1.0 - uCalm, sd = p.y - 5.0 - 2.2 * sin(p.x * 0.11 + uP.w * 0.7854 * go) - 1.6 * sin(p.x * 0.23 - uP.w * 1.5708 * go) - 4.0 * uN.x * go;
  for (int j = -1; j <= 1; j++) {
    float id = i0 + float(j), r = h1(id + 9.0), cx = (id + 0.5 + (r - 0.5) * 0.35) * w, H = tall(cx, id + 9.0), R = w * (0.17 + 0.1 * r);
    float sway = sin(p.y * 0.045 - uP.w * 1.5708 + r * 6.2832) * (1.5 + 5.0 * uQ.x) * go * min(p.y / 60.0, 1.0), x = p.x - cx - sway;
    float up1 = clamp(p.y / max(H, 1.0), 0.0, 1.0), neck = R * (1.75 * (1.0 - up1) * (1.0 - up1) + 0.62 * (1.0 - up1) + 0.13 + 0.12 * sin(p.y * 0.13 - uP.w * 3.1416 + r * 9.0) * go * (1.0 - up1));   // (a spout: broad at its foot, drawn out to a fine tip)
    sd = smin(sd, length(vec2(x, max(p.y - H, 0.0))) - neck, 11.0);
    float t = uP.w * 0.5 + r, q = fract(t), z = h2(id, floor(t)), up = (52.0 + 40.0 * uQ.x) * q * (1.0 - 0.45 * q), rd = R * (0.5 + 0.3 * z) * (1.0 - q * q) * go * step(0.35 - 0.35 * uQ.x, z);   // a drop thrown off, slowing as it rises
    sd = smin(sd, length(vec2(x - (z - 0.5) * 30.0 * q * uQ.x, p.y - H - up - 2.0)) - rd, 4.0);
  }
  return sd;
}
void drips(float X, float Y) {
  vec2 p = vec2(X, Y); float sd = liq(p), e = 0.8; vec3 base = pal(Y / deep * 0.8 + 0.1 * sin(X * 0.03));
  lay(base * (1.0 - uDay * 0.25), exp(-max(sd, 0.0) * 0.26) * 0.24 * (1.0 - uDay * 0.6)); if (sd > 0.6) return;
  vec2 g = vec2(liq(p + vec2(e, 0.0)) - sd, liq(p + vec2(0.0, e)) - sd) / e; float in1 = clamp(-sd / 4.2, 0.0, 1.0), z = sqrt(in1 * (2.0 - in1)); vec3 N = normalize(vec3(g * (1.0 - z), z + 0.08));   // (round, as deep as it is far from its edge)
  float spec = pow(max(dot(N, normalize(vec3(-0.45, 0.6, 0.8))), 0.0), 38.0), soft = pow(max(dot(N, normalize(vec3(0.5, -0.3, 0.7))), 0.0), 7.0), rim = pow(1.0 - z, 2.0), lamp = 0.5 + 0.5 * N.y;
  float bub = 0.0; { vec2 b = vec2(X / 5.5, Y / 8.0 - uP.w * 0.5 * (1.0 - uCalm)); vec2 c = floor(b); float q = h2(c.x, c.y); vec2 f = (fract(b) - 0.5 - (vec2(q, fract(q * 7.7)) - 0.5) * 0.5) * vec2(5.5, 8.0); float R = 0.7 + q; bub = step(0.62, q) * exp(-pow((length(f) - R) / 0.35, 2.0)) * in1; }
  vec3 cc = base * (0.30 + 0.5 * lamp * z + 0.6 * soft + 0.35 * uN.x * exp(-Y / 45.0) * (1.0 - uCalm)) + pal(Y / deep * 0.8 + 0.3) * rim * 0.75 + mix(base, vec3(1.0), 0.5) * bub * 0.4 + vec3(1.0) * spec * 0.95;
  lay(cc, (1.0 - smoothstep(-0.7, 0.4, sd)) * 0.95);
}
// liquid: a tank of it sloshing to the song. Its face is one smooth line, swelling in round humps where a note pushes up; beads are thrown clear,
// arc over and fall back in; light plays through it from above. (Nothing pointed: that is the flames' way, "venom")
float face(float x) {
  float go = 1.0 - uCalm, T = uP.w * 1.5708 * go, h = tall(x, 5.0) * 0.5 + 9.0;
  h += (sin(x * 0.021 + T * 0.5) * 5.0 + sin(x * 0.047 - T) * 3.2 + sin(x * 0.09 + T * 1.5) * 1.3) * (0.7 + 0.9 * uQ.x) * go;
  float w = 46.0, i0 = floor(x / w); for (int j = -1; j <= 1; j++) {
    float i = i0 + float(j), t = uP.w + h1(i + 40.0), n = floor(t), q = t - n, z = h2(i, n + 5.0), c = (i + 0.5 + (z - 0.5) * 0.5) * w, u = (x - c) / (w * (0.24 + 0.08 * z));
    h += exp(-u * u) * sin(3.1416 * sqrt(q)) * (6.0 + 30.0 * z * (0.35 + 0.65 * uQ.x)) * (0.3 + uB[0].x) * go; }
  return h;
}
float pool(vec2 p) {
  float sd = (p.y - face(p.x)) * 0.8, w = 30.0, i0 = floor(p.x / w);
  for (int j = -1; j <= 1; j++) {
    float i = i0 + float(j), r = h1(i + 71.0), t = uP.w * 0.5 + r, n = floor(t), q = t - n, z = h2(i + 11.0, n), on = step(0.62 - 0.55 * uQ.x, z) * (1.0 - uCalm);
    if (on < 0.5) continue;
    float a = (i + 0.5 + (r - 0.5) * 0.6) * w, x = a + (h2(n, i) - 0.5) * 34.0 * q, y = mix(face(a), face(x), q) - 5.0 + 4.0 * q * (1.0 - q) * (26.0 + 44.0 * z * (0.5 + 0.5 * uQ.x));
    vec2 v = p - vec2(x, y); sd = smin(sd, length(v * vec2(1.0, 0.86)) - (2.6 + 3.2 * z), 7.0);
    v = p - vec2(x - (x - a) * 0.25, y - 9.0 * (1.0 - 2.0 * q)); sd = smin(sd, length(v) - (1.2 + 1.4 * z) * step(q, 0.92), 4.0);   // (a small one after it)
  }
  return sd;
}
void liquid(float X, float Y) {
  vec2 p = vec2(X, Y); float sd = pool(p), e = 0.8, go = 1.0 - uCalm; float back1 = face(X * 0.8 + 130.0) + 9.0 - Y;   // (behind it, the far side of the tank)
  vec3 base = pal(Y / deep * 1.1), hi = mix(pal(Y / deep * 1.1 + 0.25), vec3(1.0), 0.55);
  lay(base * 0.5, smoothstep(-0.6, 0.6, back1) * 0.6); lay(hi * 0.8, exp(-back1 * back1 / 1.4) * 0.45);
  lay(base, exp(-max(sd, 0.0) * 0.3) * 0.2 * (1.0 - uDay * 0.7)); if (sd > 0.6) return;
  vec2 g = vec2(pool(p + vec2(e, 0.0)) - sd, pool(p + vec2(0.0, e)) - sd) / e; float in1 = clamp(-sd / 6.0, 0.0, 1.0), z = sqrt(in1 * (2.0 - in1)), dep = clamp(-sd / 45.0, 0.0, 1.0);
  vec3 N = normalize(vec3(g * (1.0 - z), z + 0.06)); float spec = pow(max(dot(N, normalize(vec3(-0.4, 0.75, 0.6))), 0.0), 46.0), sky = smoothstep(0.1, 0.9, N.y) * (1.0 - z);
  vec2 c = p * 0.075; float T = uP.w * 0.7854 * go; for (int k = 0; k < 3; k++) c += vec2(sin(c.y * 1.3 + T + float(k) * 1.9), cos(c.x * 1.2 - T * 0.8 + float(k))) * 0.62;   // light through a moving face: bright threads
  float net = pow(1.0 - abs(sin(c.x + c.y)), 5.0) * smoothstep(0.03, 0.25, dep) * (1.0 - 0.6 * dep);
  vec2 b = vec2(X / 13.0, Y / 17.0 - uP.w * 0.35 * go), f = floor(b); float q = h2(f.x, f.y), R = 1.0 + 1.5 * q; vec2 o = (fract(b) - 0.5 - (vec2(q, fract(q * 7.7)) - 0.5) * 0.6) * vec2(13.0, 17.0);
  float L = length(o), bub = step(0.55, q) * z * (exp(-pow((L - R) / 0.4, 2.0)) * 0.7 + exp(-dot(o - vec2(-0.35, 0.4) * R, o - vec2(-0.35, 0.4) * R) / 0.25));
  vec3 cc = base * (0.95 - 0.55 * dep + 0.3 * uN.x * go * (1.0 - dep)) + hi * (net * (0.35 + 0.35 * uN.y) + sky * 0.75 + bub * 0.55) + vec3(1.0) * spec * 0.95;
  lay(cc, (1.0 - smoothstep(-0.6, 0.5, sd)) * 0.96);
}
// waves: silk ribbons of light, one behind another, threads running down them; in the heat they part and whip
void ribbons(float X, float Y) {
  float go = 1.0 - uCalm, T = uP.w * 0.7854 * go;
  for (int k = 0; k < 5; k++) {
    float K = float(k), a = X * (0.012 + 0.004 * K), t = T * (0.5 + 0.17 * K);
    float whip = (sin(a * 2.0 + t * 2.0 + K * 1.7) + 0.6 * sin(a * 4.7 - t * 3.0 + K) + uQ.x * 0.7 * sin(a * 9.0 + t * 8.0 + K * 2.6)) * (4.0 + 12.0 * uQ.x);
    float H = tall(X, 3.0 + K) * (1.0 - 0.15 * K) + whip + 6.0 * uN.x * go * sin(a * 6.0 + K), y = H - Y;
    float thick = 20.0 + 16.0 * sin(a * 1.3 + t + K * 2.0), thread = 0.45 + 0.55 * n1(X * 0.42 + Y * 0.05 * sin(a * 3.0 + K) + K * 31.0 + T * 2.0), fold = 0.6 + 0.4 * sin(a * 5.0 + Y * 0.03 - t * 2.0);
    float body = smoothstep(-0.8, 1.2, y) * exp(-max(y, 0.0) / thick) * thread * fold, line = exp(-y * y / 1.6), halo = exp(-abs(y) / 6.0) * 0.22;
    vec3 base = pal(K * 0.17 + X / len * 0.35 + Y / deep * 0.3);
    lay(base * mix(1.15, 0.95, uDay), min(1.0, body * mix(0.72, 1.35, uDay)) + halo * (1.0 - uDay * 0.6)); lay(mix(base * 1.1, vec3(1.0), 0.6 - 0.5 * uDay), line * (0.75 - 0.08 * K + 0.2 * uDay));
  }
}
// sparks thrown up off the lights: a few as the song fills, a storm of them in the heat
float sparks(float X, float Y) {
  float a = 0.0; for (int k = 0; k < 3; k++) {
    float K = float(k), w = 17.0 - 3.0 * K, s = X / w + K * 0.4, i = floor(s), r = h1(i + K * 91.0), t = uP.w * (0.25 + 0.2 * r) + r * 7.0, n = floor(t), q = t - n, z = h2(i + K * 13.0, n);
    float x = (fract(s) - 0.5) * w - (z - 0.5) * w * 0.7 - sin(q * 7.0 + z * 6.0) * 1.8, y = Y - (0.15 + 0.8 * q * (1.6 - 0.6 * q)) * deep * (0.6 + 0.4 * z);
    a += step(1.0 - 0.75 * uQ.x, z) * exp(-(x * x + y * y * 0.35) / (0.7 + 0.9 * r)) * (1.0 - q) * smoothstep(0.0, 0.08, q);
  }
  return a * (1.0 - uCalm) * uQ.x;
}
void main() {
  back = vU.z < 0.5; len = vU.w; deep = back ? 150.0 : 90.0; float X = vU.x * len, Y = vU.y * deep, d = where(X), own = back ? max(held(d), 0.5) : held(d);
  push0 = max(sweep(d), roll(d)); col = pal(vU.y * 0.8); cov = 0.0;
  if (uMode == 0) blocks(X, Y); else if (uMode == 1) ice(X, Y); else if (uMode == 2) drips(X, Y); else if (uMode == 4) liquid(X, Y); else ribbons(X, Y);
  float sp = sparks(X, Y); lay(mix(pal(0.7), vec3(1.0), 0.6 * (1.0 - uDay)), sp);
  float far = 1.0 - smoothstep(0.72, 1.0, vU.y), ends = back ? 1.0 : smoothstep(0.0, 0.05, vU.x), go = 1.0 - uCalm;
  float k = max(own * (0.55 + 0.45 * uN.w), push0) * (0.8 + 0.2 * uN.x * go) * (0.92 + 0.18 * uQ.x) * far * ends * uK.y;
  float wash = (exp(-vU.y * 5.0) * own * (0.1 + 0.2 * uN.x * go) + push0 * exp(-vU.y * 2.5) * 0.35) * ends * uK.y;   // the walls' tubes, on the ground at their foot
  float a = min(cov * k, 1.0); vec3 c = col * mix(1.3 + 0.25 * uQ.x, 0.96, uDay);     // (on a white floor by day the colour itself has to show, so it is laid on more and shines less)
  gl_FragColor = vec4(c * a + pal(0.1) * wash * (1.0 - a), a * mix(0.86, 0.95, uDay) + wash * 0.6 * (1.0 - a));   // (its alpha colours a bright ground, which light alone can't)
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
  vec3 c = pal(along * 0.7 + white * 0.3);
  gl_FragColor = vec4(c * a * 0.95 + vec3(1.0) * white * a, max(hold, a * (vU.z < 0.5 ? 0.86 : 0.42)));   // (over the tubes, the song's colour in place of the arena's own)
}`;

export function makeShow(scene) {
  const group = new Group(); group.name = 'show'; scene.add(group); group.visible = false;
  const U = { uC: { value: new Vector3() }, uD: { value: new Vector3() }, uE: { value: new Vector3() }, uQ: { value: new Vector2() }, uN: { value: new Vector4() }, uP: { value: new Vector4(0, 9, 0, 0) }, uB: { value: Array.from({ length: 6 }, () => new Vector2()) }, 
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
    U.uC.value.fromArray(s.col); U.uD.value.fromArray(s.col2); U.uE.value.fromArray(s.col3); U.uQ.value.set(s.calm ? 0 : s.heat, s.calm ? 0 : s.turn); U.uN.value.set(s.kick, s.snare, s.hat, s.lift);
    U.uP.value.set(s.build, s.dropped < 1.6 ? s.dropped / 0.85 * 1.15 : 9, s.reach, s.beat);
    for (let i = 0; i < 6; i++) U.uB.value[i].x = s.bands[i];
    U.uH.value.set(s.hit[0], s.hit[1]); U.uK.value.set(s.k, s.k * s.around); U.uFrom.value = s.from; U.uCalm.value = s.calm ? 1 : 0;
    ground.visible = s.around > 0.01;
    return { look, k: s.k, reach: s.reach, heat: s.heat, draws: ground.visible ? 2 : 1 };
  }
  // its shaders built before a match
  async function warm(pass) { build({ W: 400, H: 800, curb: { side: 12, far: 12, near: 12, h: 5, hNear: 1.5 }, rail: 30, style: 'glass' }); const v = group.visible; group.visible = true; try { await pass(); } finally { group.visible = v; } }
  return { group, draw, warm };
}
