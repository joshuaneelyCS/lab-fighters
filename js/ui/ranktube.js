// Your Chemical X on Home, under the Bad Pass: a glass flask of it, held by an arm out of the left wall, and how much you have on the screen of the
// clamp that holds it (amount(v) while a barrel still pours it in, js/ui/pour.js). How full it is, is how far you are toward your next lab clearance
// (LFLabs.progress: LF_CONFIG.labs, each with its `liquid` colour). Win and it
// rises; reach the next clearance and it fills to the top, flashes, goes down into the lid of the mystery crate under it and empties into its lock (key()), and starts
// again in the new colour. It hangs halfway between the Bad Pass and the crate (spot()). A tap opens your
// clearances and their rewards (js/ui/exhibits.js). Under it stands the mystery crate of the clearance you are on (js/ui/crate.js), whose lock fills with it: shows().
//   Round the glass, a ring of light at the mark the next reward takes, and beside it the reward (LFMilestones.next; a clearance
//   shows the card it opens). The liquid reaches it, it pops, and the next one takes its place. On the cap, how many wait to be
//   claimed or opened. In the last clearance the top of the glass is the last reward there is.
//   It is live (its own small WebGL canvas, with two pictures in it: the cap and the clamp, media/ranktube, tools/rank_tube). The glass
//   is worked out for every pixel: it bends the painting behind it, reflects the lab's lamps, and is thick at its round bottom. The
//   liquid has a surface you see from above, as the painting's camera sees everything. The flask swings a little in its clamp, and the
//   liquid with it.
//   FIGHT, Customize     the arm draws it back into the wall, and holds it out again when Home is yours.
//   What a match won     is poured in by a barrel (js/ui/pour.js): until it does, the flask stays as it was. Its cap flips open, the stream
//                        falls through the glass into what is there, and it rises for just as long as the stream runs.
// Units: 1 = the glass's radius. x from its axis, y down from where the glass starts, under the cap.
LFUI.add('ranktube', (() => {
  const U = LFUI;
  const R = 44, CAP = [-58, -56, 116, 68], CLAMP = [-240, 0, 344, 92];   // the glass's radius and the cap's and the clamp's pictures (left, top, size), in the painting's px (tools/rank_tube/metal.py: WIN)
  const SCREEN = [-76, 15.5, 152, 53];                              // the clamp's dark screen, where the number goes, in the same px (left, top, size)
  const LID = 49.2, ROUND = 0.94, SIDE = 2.45, OVER = 2.8, UNDER = 1.95, PAST = 0.4;   // how high the cap stands over the glass (the painting's px); how deep the round bottom is; how far the canvas runs: to the right of the axis, over where the glass starts, past its bottom's middle, and past the screen's left edge
  const PIN = 42 / R, GRIP = 86 / R, HINGE = [-1.16, -0.16], WIDE_OPEN = 1.92;   // where the cap's hinge is, and how far over it goes (rad); the middle of the clamp, which the flask swings on, and its lower edge
  const FULL = 2.1, DRY = 0.30, MARKS = 20;                        // where the surface is when full (from the top) and when empty (past the round bottom's middle: there is always a little in it); the marks up its side
  const EYE = [583.6, 2024];                                        // the painting's camera: its horizon, and how far off things are (in the painting's px)
  // What is poured falls as one stream, drawn by two canvases: in the air by js/ui/pour.js, and in here through the glass. So how it falls, how thick it is and how
  // it looks is said once, for both (JS and GLSL side by side). j: {x, y} the lip it runs over (from the middle of the mouth); V, c: how it leaves it sideways, and how soon that is spent;
  // v, g: how it falls; w: half its width; t: the clock, from when it starts to run; D: for how long it runs; l: how far it has come round the lip. An age a is how long ago a bit of it left the lip: it did so at t - a
  const DRIPS = [[.050, .150], [.115, .125], [.205, .100]];         // the last drops off the lip: how long after the rest, and how big
  const J = {
    x: (j, a) => j.x - j.V * (a > 0 ? (1 - Math.exp(-j.c * a)) / j.c : a), y: (j, a) => j.y + (a > 0 ? j.v * a + j.g * a * a / 2 : 0), age: (j, y) => y <= j.y ? 0 : (Math.sqrt(j.v * j.v + 2 * j.g * (y - j.y)) - j.v) / j.g,
    half(j, a) {                                                    // half its width: thinner the faster it falls, a fat drop at its head, drawn out to a thread at its end
      const e = j.t - a, v = j.v + j.g * Math.max(a, 0) + j.V * Math.exp(-j.c * Math.max(a, 0)), ss = (p, q, x) => { const k = Math.min(1, Math.max(0, (x - p) / (q - p))); return k * k * (3 - 2 * k); }; if (e <= 0 || e >= j.D) return 0;
      let h = j.w * (1 / Math.sqrt(1 + Math.max(a, 0) * 6) + .30 * Math.exp(-Math.max(a, 0) * 26)) * Math.sqrt((.42 + .58 * ss(0, .16, e)) * (1 - .80 * ss(j.D - .46, j.D, e))) * (1 + .42 * Math.exp(-((e / .020) ** 2)));
      h *= 1 + Math.min(Math.max(a, 0) * 5, 1) * (.060 * Math.sin(e * 61) + .045 * Math.sin(e * 103 + 1.3)); const p = Math.min(1, e * v / (h * 1.5)), q = Math.min(1, (j.D - e) * v / (j.w * 9));
      return h * Math.sqrt(p * (2 - p)) * Math.pow(q * (2 - q), .8);
    }};
  const LIQUID = `
float sq(float v) { return v * v; }
// the stream's skin. x: across it (-1..1), e: when this bit of it left the lip, s: half its width in pixels (a thread of it shows no finer lines than there are pixels for). Clear, coloured, round: dark where it turns away, the lamp on its left, and that lamp's light gathered inside it on the other side
vec3 jet(float x, float e, float s, vec3 A, vec3 B, vec3 C) {
  float z = sqrt(max(1.0 - x * x, 0.0)), n1 = noise(vec2(x * 0.9 + 2.0, e * 15.0)), n2 = noise(vec2(x * 1.9 - 4.0, e * 34.0 + 7.0)), b = x + ((n1 - 0.5) * 0.62 + (n2 - 0.5) * 0.26) * z;
  vec3 c = mix(A, B, 0.30 + 0.70 * smoothstep(0.05, 0.72, z)); c = mix(c, A, 0.42 * exp(-sq((b + 0.08) / 0.17)) * z);
  c = mix(c, C, 0.78 * exp(-sq((b - 0.40) / 0.20)) + 0.22 * smoothstep(0.58, 0.85, n2) * z);
  float w = 0.7 / max(s, 0.5); c += vec3(0.94, 0.97, 1.0) * smoothstep(0.17 + w, 0.05, abs(b + 0.50)) * (0.50 + 0.60 * n1) * 0.17 / (0.17 + w * 0.7) + C * 0.34 * smoothstep(0.09 + w, 0.0, abs(x - 0.82)) * 0.09 / (0.09 + w * 0.7);
  return min(c, 1.0); }
// a drop of it. q: from its middle, 1 at its edge
vec3 bead(vec2 q, vec3 A, vec3 B, vec3 C) { float d = length(q); vec3 c = mix(B, A, 0.75 * smoothstep(0.45, 1.0, d)); c = mix(c, C, 0.75 * smoothstep(0.75, 0.05, length(q - vec2(0.26, 0.36)))); return min(c + vec3(0.94, 0.97, 1.0) * smoothstep(0.36, 0.14, length(q + vec2(0.34, 0.38))), 1.0); }`;
  const VS = 'attribute vec2 aQ; uniform vec4 uBox; varying vec2 vP; void main() { vP = uBox.xy + vec2(aQ.x, 1.0 - aQ.y) * uBox.zw; gl_Position = vec4(aQ * 2.0 - 1.0, 0.0, 1.0); }';
  const FS = `
precision highp float;
varying vec2 vP;
uniform sampler2D uPic, uCap, uClamp;
uniform vec4 uMap, uCapBox, uClampBox; // where the painting, the cap's picture and the clamp's lie
uniform vec2 uTurn;                    // how far the flask has swung in its clamp (cos, sin)
uniform vec3 uA, uB, uC;               // the liquid: in its depths, its own colour, where it is brightest
uniform vec2 uT;                       // how steeply the camera looks down, at y 0 and for each 1 down
uniform vec4 uLid;                     // the cap, flipped open on its hinge at the left (cos, sin), how open it is (0..1), and the light out of the mouth
uniform vec4 uJa, uJb;                 // what is being poured in (J, above): its lip and how it leaves it sideways (x, y, V, c), and how it falls, its clock and for how long it runs (v, g, t, D)
uniform vec4 uHit;                     // half the stream's width; where it lands, how hard, and how much is foaming there
uniform float uPx, uL, uLevel, uTilt, uStir, uTime, uFlash, uPic1;   // a pixel; the round bottom's middle; the surface, its slant and its chop; a flash; is the painting there?
uniform vec2 uCut;                     // gone into the crate's lid (js/ui/crate.js): the slot's middle (y), and is it? Under the near edge of the slot nothing of it shows
const float RI = 0.885, RB = ${ROUND.toFixed(3)};
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { return 0.55 * noise(p) + 0.29 * noise(p * 2.03 + 7.1) + 0.16 * noise(p * 4.1 + 3.7); }
float line(float d, float w) { return clamp(0.5 + (w - abs(d)) / uPx, 0.0, 1.0); }
float band(float x, float c, float w, float s) { return 1.0 - smoothstep(w, w + s, abs(x - c)); }
${LIQUID}
float ss(float a, float b, float x) { float k = clamp((x - a) / (b - a), 0.0, 1.0); return k * k * (3.0 - 2.0 * k); }
float jetY(float a) { return uJa.y + uJb.x * a + uJb.y * a * a * 0.5; }
float jetX(float a) { return uJa.x - uJa.z * (1.0 - exp(-uJa.w * a)) / uJa.w; }
float jetHalf(float a) { float e = uJb.z - a, v = uJb.x + uJb.y * a + uJa.z * exp(-uJa.w * a); if (e <= 0.0 || e >= uJb.w) return 0.0;
  float h = uHit.x * (inversesqrt(1.0 + a * 6.0) + 0.30 * exp(-a * 26.0)) * sqrt((0.42 + 0.58 * ss(0.0, 0.16, e)) * (1.0 - 0.80 * ss(uJb.w - 0.46, uJb.w, e))) * (1.0 + 0.42 * exp(-sq(e / 0.020)));
  h *= 1.0 + min(a * 5.0, 1.0) * (0.060 * sin(e * 61.0) + 0.045 * sin(e * 103.0 + 1.3)); float p = min(1.0, e * v / (h * 1.5)), q = min(1.0, (uJb.w - e) * v / (uHit.x * 9.0)); return h * sqrt(p * (2.0 - p)) * pow(q * (2.0 - q), 0.8); }
// the liquid's surface at x, w away from you: how far down it is. (Pushed in where the stream lands, with rings running out from there)
float top(float x, float w) { float d = length(vec2(x - uHit.y, w)); return uHit.z * (0.085 * exp(-d * d * 14.0) + 0.042 * sin(d * 11.0 - uTime * 24.0) * exp(-d * 1.1)) + uLevel + uTilt * x + 0.014 * sin(x * 3.1 + uTime * 1.7) + 0.012 * sin(w * 3.7 - uTime * 1.25 + x * 2.0) + uStir * (0.075 * sin(x * 5.2 + uTime * 8.0) + 0.05 * sin(w * 6.1 - uTime * 9.3 + x * 2.6)); }
// bubbles: one to a cell of a grid that rises, some cells empty. x: their bright edge and glint; y: the dark inside
vec2 bubbles(vec2 p, float n, float up, float seed, float many) {
  vec2 g = vec2(p.x, p.y + uTime * up) * n, c = floor(g), o = vec2(0.0); float h = hash(c + seed); if (h > many) return o;
  vec2 m = vec2(0.5) + 0.24 * vec2(sin(uTime * (1.1 + h * 3.0) + h * 40.0), h * 2.0 - 1.0); float r = 0.09 + 0.17 * hash(c + seed + 9.0), d = length(fract(g) - m) / r, px = uPx * n / r;
  vec2 q = (fract(g) - m) / r;
  o.x = line(d - 0.86, 0.13) * (0.45 + 0.55 * smoothstep(-0.6, 0.9, q.y + 0.5 * q.x)) + 1.3 * smoothstep(0.30 + px, 0.10, length(q - vec2(-0.34, -0.38)));
  o.y = clamp(0.5 + (0.86 - d) / px, 0.0, 1.0);
  return o;
}
vec3 room(vec2 p) { return mix(vec3(0.03, 0.11, 0.20), texture2D(uPic, uMap.xy + p * uMap.zw).rgb, uPic1); }
void main() {
  vec2 p = vec2(0.0, ${PIN.toFixed(4)}) + mat2(uTurn.x, -uTurn.y, uTurn.y, uTurn.x) * (vP - vec2(0.0, ${PIN.toFixed(4)})); float t = uT.x + uT.y * p.y;                          // (a line of sight at height p.y on the axis is at p.y + w * t, w beyond it)
  float low = max(p.y - uL, 0.0) / RB; vec2 q = vec2(p.x, low); float rr = length(q), sd = rr - 1.0, mouth = uT.x * sqrt(max(1.0 - p.x * p.x, 0.0)), in0 = clamp(0.5 - sd / uPx, 0.0, 1.0) * mix(step(-0.12, p.y), clamp(0.5 + (p.y + mouth) / uPx, 0.0, 1.0), step(0.02, uLid.z));
  float wet = smoothstep(uLevel - 0.7, uLevel + 0.5, p.y), pulse = 1.0 + 0.06 * sin(uTime * 1.9) + uFlash * 1.2;
  // its light on the air round it
  vec3 c = uB * exp(-max(sd, 0.0) * 4.2) * 0.34 * wet * pulse * smoothstep(0.92, 0.30, sd); float a = 0.0;
  c += uB * 0.20 * pulse * exp(-max(sd, 0.0) * 6.0) * exp(-abs(p.y + 0.32) * 1.8) * smoothstep(0.92, 0.30, sd);
  c *= smoothstep(uL + ${UNDER.toFixed(2)}, uL + 1.2, p.y) * smoothstep(-1.50, -0.8, p.y); a = max(c.r, max(c.g, c.b)) * 0.55;
  if (in0 > 0.0) {
    rr = min(rr, 0.9995); float nz = sqrt(1.0 - rr * rr), e = smoothstep(0.52, 1.0, rr); vec3 n = vec3(q.x, nz, low);   // which way the glass faces: right, at you, down
    // ---- the room, through empty glass: bent in toward the middle near the edges
    vec3 g = room(p - vec2(q.x, low) * e * e * 0.46) * mix(vec3(0.84, 0.93, 1.0), vec3(0.26, 0.38, 0.52), e * e) + vec3(0.010, 0.026, 0.046);
    g += vec3(0.05, 0.12, 0.18) * band(rr, 0.955, 0.02, 0.05);
    float yc = uL - 0.10, il = max(p.y - yc, 0.0) / RB, ir = length(vec2(p.x, il)), ci = sqrt(max(RI * RI - ir * ir, 0.0)), path = ci / RI, in1 = clamp(0.5 + (RI - ir) / uPx, 0.0, 1.0);
    float above = max(uLevel - p.y, 0.0); g += uB * 0.34 * pulse * exp(-above * 1.25) * (0.30 + 0.70 * e);          // the liquid's light in the glass above it
    // ---- the liquid
    float sf = top(p.x, -ci), sb = top(p.x, ci), df = p.y - ci * t - sf, db = p.y + ci * t - sb;                      // how far under the surface the near wall is here, and the far one
    float body = clamp(0.5 + df / uPx, 0.0, 1.0), open = clamp(0.5 + db / uPx, 0.0, 1.0) * (1.0 - body);
    float deep = clamp((p.y - uLevel) / max(uL + 0.8 - uLevel, 0.3), 0.0, 1.0), th = asin(clamp(p.x / RI, -1.0, 1.0));
    vec2 f = vec2(th * 0.85, p.y * 0.62 + uTime * 0.10); float wr = fbm(f * 1.5 + vec2(0.0, uTime * 0.05)), sw = fbm(f * vec2(2.1, 1.5) + wr * 2.6), st = pow(1.0 - abs(2.0 * sw - 1.0), 7.0);
    float s2 = fbm(vec2(-th * 1.1 + 4.0, p.y * 0.9 + uTime * 0.16) * 2.0 + wr * 1.8), st2 = pow(1.0 - abs(2.0 * s2 - 1.0), 9.0);
    vec3 l = mix(uA, uB, 0.06 + 0.74 * pow(path, 0.8) * (0.50 + 0.62 * sw) * mix(0.80, 1.0, deep));
    l += room(vec2(-p.x * 0.7, p.y)) * uB * 0.55 * path;                                                              // (the room behind it, turned round, as a full flask shows it)
    l += (uB * 0.75 + uC * 0.30) * (st * 0.55 + st2 * 0.35) * path;
    l = mix(l, mix(uB, uC, 0.72), 0.80 * pow(deep, 3.2) * (0.15 + 0.85 * path) + 0.24 * exp(-max(df, 0.0) * 2.4) * path);    // lit from its bottom, and a little under the surface
    l *= 1.0 - 0.34 * smoothstep(0.10, 0.95, p.x) * (1.0 - 0.6 * deep);                                             // (the side away from the lamps)
    l += uB * 0.42 * band(ir, RI - 0.030, 0.010, 0.045);
    vec2 b1 = bubbles(p + vec2(0.2, 0.0), 1.9, 0.34, 1.0, 0.46), b2 = bubbles(p * 1.0 + vec2(0.7, 0.3), 3.3, 0.52, 5.0, 0.36 + 0.5 * uStir), b3 = bubbles(p + 0.4, 5.6, 0.78, 8.0, 0.26 + 0.6 * uStir);
    float bf = smoothstep(0.0, 0.22, df) * smoothstep(0.05, 0.5, path);
    l = mix(l, l * 0.80 + uA * 0.12, bf * max(b1.y, b2.y)); l += (uC * 0.85 + 0.12) * bf * (b1.x * 0.80 + b2.x * 0.70 + b3.x * 0.55);
    if (uHit.z + uHit.w > 0.0) {                                                                                      // ---- under where the stream lands: it goes on down, full of air, and that comes up again
      float pd = p.y - uLevel, wide = 0.17 + 0.26 * max(pd, 0.0), pl = exp(-sq((p.x - uHit.y * exp(-max(pd, 0.0))) / wide)) * exp(-max(pd, 0.0) * 0.95) * smoothstep(0.0, 0.16, df) * max(uHit.z, uHit.w * 0.75), pn = fbm(vec2((p.x - uHit.y) * 3.0 + 3.0, p.y * 1.6 - uTime * 4.6));
      l = mix(l, mix(uB, uC, 0.25 + 1.1 * pn), pl * (0.30 + 0.70 * smoothstep(0.34, 0.66, pn)));
      vec2 b4 = bubbles(p + vec2(0.31, 0.13), 4.4, 1.15, 12.0, 0.85), b5 = bubbles(p + vec2(0.77, 0.43), 7.0, 1.7, 17.0, 0.80); float air = min(1.0, exp(-sq((p.x - uHit.y * 0.5) / (wide + 0.22))) * exp(-max(pd, 0.0) * 0.62) * uHit.w * 1.5) * smoothstep(0.02, 0.2, df);
      l = mix(l, l * 0.82 + uA * 0.10, air * b4.y); l += (uC * 0.85 + 0.15) * air * (b4.x * 0.80 + b5.x * 0.40); }
    l *= pulse; l += uC * uFlash * 0.5;
    // its surface, seen from above: w is how far away this spot of it is
    float w = clamp((top(p.x, 0.0) - p.y) / t, -ci, ci), edge = length(vec2(p.x, w)) / RI;
    vec3 s = mix(uB * 0.72 + uA * 0.2, uC, 0.30 + 0.30 * smoothstep(0.55, 1.0, edge)) * (0.86 + 0.28 * noise(vec2(p.x * 3.0 + uTime * 0.6, w * 2.6 - uTime * 0.4)));
    s += vec3(0.75, 0.9, 1.0) * 0.34 * smoothstep(0.55, 0.05, length(vec2(p.x + 0.36, (w - 0.25) * 0.8)));
    s = s * pulse + uC * 0.6 * band(edge, 0.97, 0.015, 0.05);
    if (uHit.z + uHit.w > 0.0) { float d = length(vec2(p.x - uHit.y, w)), ring = fract(uTime * 2.3), r2 = fract(uTime * 2.3 + 0.5);      // (foam round where the stream goes in, and rings running out)
      s += (uC * 0.7 + 0.35) * (uHit.w * smoothstep(0.15, 0.0, abs(d - 0.27 - 0.05 * noise(vec2(atan(w, p.x - uHit.y) * 2.0, uTime * 9.0)))) * (0.5 + 0.5 * noise(vec2(p.x, w) * 9.0 + uTime * 5.0)) + uHit.z * 0.55 * ((1.0 - ring) * smoothstep(0.10, 0.0, abs(d - 0.24 - ring * 0.8)) + (1.0 - r2) * smoothstep(0.10, 0.0, abs(d - 0.24 - r2 * 0.8)))); }
    g = mix(g, s, open * in1);
    if (uHit.x > 0.0) {                                                                                               // ---- the stream, falling through the glass into it
      float a0 = (sqrt(max(uJb.x * uJb.x + 2.0 * uJb.y * max(p.y - uJa.y, 0.0), 0.0)) - uJb.x) / uJb.y, e = uJb.z - a0, hw = max(jetHalf(a0), 0.0001), x = (p.x - jetX(a0)) / hw, z = sqrt(max(1.0 - x * x, 0.0)), foot = uLevel + 0.06 * uHit.z + hw * z * t;
      float run = step(0.0, e) * step(e, uJb.w) * step(p.y, uLevel + 0.1), on = clamp((1.0 - abs(x)) * hw / uPx + 0.5, 0.0, 1.0) * min(1.0, hw / uPx) * clamp(0.5 + (foot - p.y) / uPx, 0.0, 1.0) * run;
      g += uB * (0.34 * exp(-max(abs(p.x - jetX(a0)) - hw, 0.0) * 4.5) * run + 0.50 * uHit.z * exp(-abs(p.y - uLevel) * 3.2) * step(p.y, uLevel + 0.4));      // its light on the glass round it, and from where it lands
      g = mix(g, jet(clamp(x, -1.0, 1.0), e, hw / uPx, uA, uB, uC), on * 0.95);
      for (int i = 0; i < 3; i++) { vec2 k = i == 0 ? vec2(${DRIPS[0].join(', ')}) : i == 1 ? vec2(${DRIPS[1].join(', ')}) : vec2(${DRIPS[2].join(', ')}); float ad = uJb.z - uJb.w - k.x; if (ad > 0.0) { vec2 q = (p - vec2(jetX(ad), jetY(ad))) / vec2(k.y * 0.9, k.y * 1.2); g = mix(g, bead(q, uA, uB, uC), clamp((1.0 - length(q)) * k.y / uPx + 0.5, 0.0, 1.0) * step(p.y, uLevel + 0.05)); } }
    }
    if (uHit.w > 0.0) for (int i = 0; i < 6; i++) {                                                                   // ---- what splashes up, and falls back in
      float f = float(i), u = uTime * (1.9 + 0.23 * f) + f * 0.37, k = fract(u), h1 = hash(vec2(floor(u), f + 3.0)), h2 = hash(vec2(f + 11.0, floor(u))), dr = 0.050 + 0.040 * h2; vec2 q = (p - vec2(uHit.y + (h1 - 0.5) * (0.5 + 0.9 * k), uLevel + 0.05 - (0.30 + 0.75 * h2) * 4.0 * k * (1.0 - k))) / dr;
      g = mix(g, bead(q, uA, uB, uC), clamp((1.0 - length(q)) * dr / uPx + 0.5, 0.0, 1.0) * smoothstep(0.35, 0.8, uHit.w)); }
    g = mix(g, l, body * in1);
    g += (uC * 0.85 + 0.15) * in1 * (band(df, 0.012, 0.012, 0.03) * 0.95 + 0.45 * band(db, 0.0, 0.006, 0.022) * (1.0 - body)) * pulse;   // where it meets the glass, all round
    // ---- the thick glass round it, full of its light where it is wet
    float wall = 1.0 - in1, foot = smoothstep(0.0, 0.75, low);
    vec3 k = mix(g, uB * 0.50 + uA * 0.30, 0.62); k += uC * 0.85 * foot * band(rr, 0.965, 0.012, 0.045) + uC * 0.30 * foot * band(ir, RI + 0.05, 0.01, 0.05);
    g = mix(g, k * pulse, wall * smoothstep(-0.10, 0.25, df));
    // ---- the marks up its side, on the near wall
    float hf = p.y - nz * t, d = (uL + ${DRY.toFixed(2)} - ${FULL.toFixed(2)}) / ${MARKS.toFixed(1)}, m = (hf - ${FULL.toFixed(2)}) / d, id = floor(m + 0.5), big = 1.0 - step(0.5, mod(id, 2.0)), five = 1.0 - step(0.5, mod(id, 10.0));
    float mk = line((m - id) * d, 0.020 + 0.008 * five) * step(-0.5, id) * step(hf, uL - 0.06) * smoothstep(0.865, 0.85, p.x) * smoothstep(0.0, 0.015, p.x - mix(0.56, mix(0.36, 0.20, five), big));
    g = mix(g, vec3(0.93, 0.97, 1.0), mk * 0.88);
    // ---- what the glass reflects: the lab's lamps, as they would lie on it
    vec3 v = normalize(vec3(0.0, 1.0, -t)), r = 2.0 * dot(n, v) * n - v; float az = atan(r.x, r.y), el = r.z, F = 0.045 + 0.955 * pow(1.0 - max(dot(n, v), 0.0), 5.0), dn = 1.0 - smoothstep(0.10, 0.72, el);
    float fade = mix(1.0, 0.62, clamp(p.y / uL, 0.0, 1.0));
    vec3 h = vec3(0.88, 0.96, 1.0) * ((0.46 + 0.36 * smoothstep(-1.10, -1.34, az)) * band(az, -1.22, 0.12, 0.035) * fade + 0.22 * band(az, -0.86, 0.04, 0.035)) * dn;                   // a tall window, high on the left, and its other pane
    h += vec3(0.62, 0.86, 1.0) * 0.20 * band(az, 1.34, 0.10, 0.10) * dn * fade;
    h += vec3(1.0, 0.60, 0.24) * 0.40 * band(az, 1.96, 0.07, 0.07) * dn * band(p.y, uL * 0.42, uL * 0.20, 0.5);      // the orange lamp by the door
    h += F * (vec3(0.16, 0.72, 1.0) * 1.35 * band(abs(az), 2.55, 0.30, 0.30) + vec3(0.30, 0.45, 0.62));            // the wall's cyan, round its edges
    h += vec3(0.90, 0.97, 1.0) * 0.80 * band(rr, 0.735, 0.030, 0.060) * smoothstep(0.34, 0.06, abs(atan(low, -q.x) - 0.80)) * step(0.001, low);             // a glint low on its round
    g = 1.0 - (1.0 - min(g, 1.0)) * (1.0 - min(h, 1.0));
    g *= (1.0 - 0.45 * (1.0 - uLid.z) * exp(-max(p.y + 0.02, 0.0) * 7.0)) * (1.0 - 0.62 * exp(-max(vP.y - ${GRIP.toFixed(2)}, 0.0) * 6.5));   // the cap's shadow, and the clamp's
    c = mix(c, g, in0); a = mix(a, 1.0, in0);
  }
  if (uLid.z > 0.0) {                                                                                                 // ---- its open mouth: the glass's thick lip, and the light that comes up out of it
    float el = length(vec2(p.x, p.y / max(uT.x, 0.03))), dl = (el - 0.945) * max(uT.x, 0.03) / max(length(vec2(p.x * uT.x, p.y / max(uT.x, 0.03))) / max(el, 0.001), 0.10), rim = clamp(0.5 + (0.045 - abs(dl)) / uPx, 0.0, 1.0) * step(abs(p.x), 1.02);
    vec3 z = mix(vec3(0.62, 0.80, 0.92), vec3(1.0), smoothstep(0.35, -0.75, p.x) * 0.8) * (0.62 + 0.38 * step(0.0, p.y)) + uB * (0.25 + 0.6 * uLid.w); c = mix(c, min(z, 1.0), rim * uLid.z); a = mix(a, 1.0, rim * uLid.z);
    float up = exp(-max(-p.y, 0.0) * 1.5) * smoothstep(1.25 + 0.35 * max(-p.y, 0.0), 0.0, abs(p.x)) * (1.0 - smoothstep(0.0, 0.25, p.y)) * uLid.z * (0.20 + 0.60 * uLid.w); c += uB * up * (1.0 - a * 0.5); a = max(a, up * 0.35);
  }
  // ---- the cap, with the flask's light on it
  vec2 h0 = vec2(${HINGE.map(v => v.toFixed(3)).join(', ')}), cp = h0 + mat2(uLid.x, uLid.y, -uLid.y, uLid.x) * (p - h0), k = (cp - uCapBox.xy) / uCapBox.zw;
  if (k.x > 0.002 && k.x < 0.998 && k.y > 0.0 && k.y < 1.0) {
    vec4 m = texture2D(uCap, vec2(k.x * 0.5, k.y)); vec3 lit = texture2D(uCap, vec2(0.5 + k.x * 0.5, k.y)).rgb;
    float near = exp(-max(uLevel, 0.0) * 0.5), shade = 0.80 + 0.20 * sqrt(max(1.0 - p.x * p.x / 1.21, 0.0));
    vec3 z = m.rgb * 1.12 + mix(uB, uC, 0.35 + 0.45 * shade) * lit.r * (0.92 * shade + 0.5 * uFlash) + uB * lit.g * (0.7 + 2.2 * near);
    z += uB * 0.30 * exp(-abs(cp.y + 0.32) * 5.5) * (1.0 - lit.r) * (0.4 + m.r);                                      // the ring's light on the metal either side
    c = mix(c, min(z, 1.0), m.a); a = mix(a, 1.0, m.a);
  }
  // ---- the clamp, in front of the glass. (It stands still, and past its picture's left edge the arm just goes on)
  k = (vP - uClampBox.xy) / uClampBox.zw;
  if (k.x < 0.998 && k.y > 0.0 && k.y < 1.0) {
    k.x = max(k.x, 0.002); vec4 m = texture2D(uClamp, vec2(k.x * 0.5, k.y)); vec3 lit = texture2D(uClamp, vec2(0.5 + k.x * 0.5, k.y)).rgb;
    vec3 z = m.rgb * 1.12 + mix(uB, uC, 0.45) * lit.r * (1.0 + 0.5 * uFlash) + uB * lit.g * (0.45 + 2.0 * exp(-max(uLevel - ${GRIP.toFixed(2)}, 0.0) * 0.7)) * pulse;
    c = mix(c, min(z, 1.0), m.a); a = mix(a, 1.0, m.a);
  }
  c += uB * 0.16 * pulse * (1.0 - uLid.z) * exp(-abs(p.y + 0.32) * 4.5) * smoothstep(1.5, 1.0, abs(p.x)) * step(0.001, a);              // and its glow in front of it all
  if (uCut.y > 0.5) { float sy = uCut.x + (uT.x + uT.y * uCut.x) * 1.08 * sqrt(max(1.0 - sq(vP.x / 1.08), 0.0)), k = clamp(0.5 + (sy - vP.y) / uPx, 0.0, 1.0); c *= k; a *= k; }
  gl_FragColor = vec4(min(c, vec3(max(a, 0.0001))), a);
}`;

  let el = null, cv, btn, mk, num, kn, held = null, G = null, loading = null, raf = 0, last = 0, t = 3, frames = 0, odd = false;
  let here = false, gone = true, going = false, r = 22, L = 7, X0 = -3, cw = 0, ch = 0, map = null, far = -200, bot = 0, span = null; const timers = new Set();      // (bot: the lowest point of the glass, in Home's px)
  const spring = (k, c, x = 0) => ({x, v: 0, to: x, k, c}), go = (s, dt) => { s.v += (s.k * (s.to - s.x) - s.c * s.v) * dt; s.x += s.v * dt; };
  const M = {x: spring(80, 17), y: spring(95, 15), turn: spring(120, 3.4), size: spring(230, 15, 1), tilt: spring(150, 4.2), lid: spring(210, 15)};   // how far out the arm is and how far down it has let the flask (CSS px), how the flask hangs in the clamp, the size of it all; the liquid's slant; how open the cap is
  const S = {level: 0, stir: 0, flash: 0, col: null, down: false, pour: 0, jet: null, run: [0, 0, 0], hit: [0, 0, 0], wet: false, cut: null};   // what it shows: how full (0..1), how choppy, a flash, its colour; is it being poured into, the stream (J) and what of it is in the glass (its half width, from where down to where), and where it lands, how hard, and how it foams there
  let next = null, size = 0, waiting = 0;                           // the reward it points at, and how big its bubble is; how many wait
  let shown = null, legs = [];                                      // the clearance and how far, as last shown; what it has still to do to get there: [{to, ms, col, flash}]
  let said = '';                                                    // what its screen says. (held: the Chemical X it says while that is still being poured)
  const reduce = () => U.reduce(), clamp = (x, a, b) => Math.min(b, Math.max(a, x));

  // ---------- its colour ----------
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), mix = (a, b, k) => a.map((v, i) => v + (b[i] - v) * k);
  const end = q => q.next ? q.to : LFMilestones.all().reduce((a, m) => Math.max(a, m.rp), q.from);      // what the top of the glass stands for: the next clearance, or the last reward
  const part = (v, q = LFLabs.progress(LFProgress.pro.rp)) => end(q) > q.from ? clamp((v - q.from) / (end(q) - q.from), 0, 1) : 1;   // how high an amount stands in it, 0..1
  const now = (v = LFProgress.pro.rp) => { const q = LFLabs.progress(v); return {n: q.lab.n, k: part(v, q), last: !q.next, col: rgb(q.lab.liquid || '#b02bff')}; };
  const high = m => part(m.rp, LFLabs.progress(Math.max(m.rp - 1, 0)));   // and a reward's mark: in the clearance you earn it in
  const deep = k => L + DRY + (FULL - L - DRY) * k;                 // and how far down the glass that is

  // ---------- the picture ----------
  const pic = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  let got = null, tries = 0;                                        // the canvas's WebGL, once it had any; how often in a row a fresh canvas has been asked for
  function ears(c) {
    c.addEventListener('webglcontextlost', e => { if (c !== cv) return; e.preventDefault(); G = null; loading = null; if (here) hide(); setTimeout(sync, 2500); });   // (given back by then as a rule; if not, load() takes a fresh canvas)
    c.addEventListener('webglcontextrestored', () => { if (c === cv) sync(); });
  }
  async function renderer() {
    const [cap, clamp] = await Promise.all(['cap.webp?v=2', 'clamp.webp?v=2'].map(f => pic('media/ranktube/' + f))), gl = cv.getContext('webgl', {alpha: true, antialias: false, depth: false, premultipliedAlpha: true}); if (!gl) throw new Error('no WebGL'); got = gl;
    const p = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); }
    gl.linkProgram(p); gl.useProgram(p); const at = {}; for (const n of ['uBox', 'uPic', 'uCap', 'uClamp', 'uMap', 'uCapBox', 'uClampBox', 'uTurn', 'uA', 'uB', 'uC', 'uT', 'uPx', 'uL', 'uLevel', 'uTilt', 'uStir', 'uTime', 'uFlash', 'uPic1', 'uLid', 'uJa', 'uJb', 'uHit', 'uCut']) at[n] = gl.getUniformLocation(p, n);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW); const q = gl.getAttribLocation(p, 'aQ'); gl.enableVertexAttribArray(q); gl.vertexAttribPointer(q, 2, gl.FLOAT, false, 0, 0);
    const tex = i => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); for (const k of ['TEXTURE_WRAP_S', 'TEXTURE_WRAP_T']) gl.texParameteri(gl.TEXTURE_2D, gl[k], gl.CLAMP_TO_EDGE); for (const k of ['TEXTURE_MIN_FILTER', 'TEXTURE_MAG_FILTER']) gl.texParameteri(gl.TEXTURE_2D, gl[k], gl.LINEAR); };
    const put = im => gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
    tex(0); tex(1); put(cap); tex(2); put(clamp); ['uPic', 'uCap', 'uClamp'].forEach((n, i) => gl.uniform1i(at[n], i)); gl.uniform4f(at.uCapBox, ...CAP.map(v => v / R)); gl.uniform4f(at.uClampBox, ...CLAMP.map(v => v / R));
    return {gl, at, back(im) { gl.activeTexture(gl.TEXTURE0); put(im); }};
  }
  function behind(g, x, y) {                                        // the bit of the painting that is behind it, for the glass to bend: kept a little bigger than the flask
    const img = document.getElementById('hmBg'), k = r / g.s, w = Math.ceil(2.6 * k), h = Math.ceil((L + 3) * k), px = (x - g.ox) / g.s, py = (y - g.oy) / g.s, sx = Math.round(px - w / 2), sy = Math.round(py - k);
    map = {on: 0, v: [0, 0, 1, 1]}; if (!G || G.plain || !img || !img.complete || !img.naturalWidth || LF_CONFIG.home.tint || LF_CONFIG.home.shade) return;
    const o = document.createElement('canvas'); o.width = w; o.height = h; const c = o.getContext('2d'); c.fillStyle = '#071a2c'; c.fillRect(0, 0, w, h); c.drawImage(img, -sx, -sy, img.naturalWidth, img.naturalHeight);
    G.back(o); o.width = o.height = 1; map = {on: 1, v: [(px - sx) / w, (py - sy) / h, k / w, k / h]};
  }
  function draw() {
    if (!G || !cw) return;
    if (G.plain) { const c = (S.col || now().col).map(v => Math.round(v * 255)).join(), y = deep(S.level); el.style.transform = `translate3d(${M.x.x.toFixed(2)}px,${M.y.x.toFixed(2)}px,0) scale(${M.size.x.toFixed(4)})`; frames++;
      return Object.assign(G.plain.style, {left: ((-X0 - 1) * r).toFixed(1) + 'px', width: (2 * r).toFixed(1) + 'px', top: (OVER * r).toFixed(1) + 'px', height: (L * r).toFixed(1) + 'px', background: `linear-gradient(90deg,#ffffff2e,#fff0 30% 70%,#ffffff3d),linear-gradient(#0a1230b3 ${(y * r).toFixed(1)}px,rgb(${c}) ${(y * r + 1).toFixed(1)}px)`}); }
    if (G.gl.isContextLost()) return;
    const {gl, at} = G, B = S.col || now().col, y = deep(S.level);
    gl.viewport(0, 0, cv.width, cv.height);
    gl.uniform4f(at.uBox, X0, -OVER, SIDE - X0, L + OVER + UNDER); const a = clamp(M.turn.x, -0.07, 0.07); gl.uniform2f(at.uTurn, Math.cos(a), Math.sin(a)); gl.uniform4f(at.uMap, ...map.v); gl.uniform1f(at.uPic1, map.on); gl.uniform2f(at.uT, ...map.t);
    gl.uniform3f(at.uA, ...mix(B, [0.02, 0.0, 0.10], 0.74)); gl.uniform3f(at.uB, ...B); gl.uniform3f(at.uC, ...mix(B, [1, 0.93, 1], 0.52));
    gl.uniform1f(at.uPx, (SIDE - X0) / cv.width); gl.uniform1f(at.uL, L); gl.uniform1f(at.uLevel, y); gl.uniform1f(at.uTilt, clamp(M.tilt.x, -0.42, 0.42)); gl.uniform1f(at.uStir, clamp(S.stir, 0, 1)); gl.uniform1f(at.uTime, t % 600); gl.uniform1f(at.uFlash, S.flash);
    const o = clamp(M.lid.x, 0, 1.15), w = o * WIDE_OPEN; gl.uniform4f(at.uLid, Math.cos(w), Math.sin(w), clamp(o * 3, 0, 1), S.pour); const j = S.jet; gl.uniform4f(at.uJa, ...j ? [j.x, j.y, j.V, j.c] : [0, 0, 0, 1]); gl.uniform4f(at.uJb, ...j ? [j.v, j.g, j.t, j.D] : [0, 1, 0, 0]); gl.uniform4f(at.uHit, j ? j.w : 0, S.hit[0], S.hit[1], S.hit[2]);
    gl.uniform2f(at.uCut, S.cut == null ? 0 : (S.cut - (parseFloat(el.style.top) + OVER * r + M.y.x)) / r, S.cut == null ? 0 : 1);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); frames++;
    el.style.transform = `translate3d(${M.x.x.toFixed(2)}px,${M.y.x.toFixed(2)}px,0) scale(${M.size.x.toFixed(4)})`;
  }

  // ---------- how it moves ----------
  const dry = () => { S.jet = null; S.run = [0, 0, 0]; S.hit = [0, 0, 0]; S.wet = false; };
  function move(dt) {
    t += dt; const v0 = M.x.v;
    M.turn.to = 0.007 * Math.sin(t * 0.9); M.size.to = S.down ? 0.97 : 1;
    for (const k of ['x', 'y', 'turn', 'size']) go(M[k], dt);
    const lv = M.lid.v; go(M.lid, dt); if (M.lid.x < 0) { M.lid.x = 0; M.lid.v = 0; if (lv < -2) { M.size.v += 0.7; M.turn.v += 0.16; } }      // (it shuts with a knock)
    S.pour += ((S.on ? 1 : 0) - S.pour) * Math.min(1, dt * 12);
    const lands = S.jet && S.run[0] > 0 && S.run[2] >= deep(S.level) - 0.01, [, hit, foam] = S.hit;                   // the stream is landing in it
    S.hit[1] = Math.max(0, hit + ((lands ? Math.min(1, S.run[0] / 0.2) : 0) - hit) * Math.min(1, dt * 11) - (lands ? 0 : dt * 0.02)); S.hit[2] = Math.max(0, foam + ((lands ? 1 : 0) - foam) * Math.min(1, dt * (lands ? 9 : 2.6)) - (lands ? 0 : dt * 0.06));
    if (lands) { S.stir = Math.max(S.stir, 0.34 * hit); M.tilt.v += (Math.sin(t * 9.1) + Math.sin(t * 14.3)) * dt * 0.9 * hit; if (!S.wet) { S.wet = true; M.tilt.v -= 1.1; M.size.v += 0.12; } } else if (S.wet) { S.wet = false; M.tilt.v += 0.8; }
    M.turn.v += (M.x.v - v0) / r * 0.022;                             // the arm moves, and the flask hangs back
    M.tilt.v += (M.x.v - v0) / r * 0.42; go(M.tilt, dt);              // pushed one way, the liquid piles up on the other side
    S.stir += (Math.min(Math.abs(M.tilt.v) * 0.10, 0.6) - S.stir) * Math.min(1, dt * 2.2); S.flash = Math.max(0, S.flash - dt * 1.6);
    const g = legs[0]; if (!g) return; if (g.key) return key(g, dt);
    if (g.t == null) { g.t = 0; g.from = S.level; g.c0 = S.col; if (g.flash) { S.flash = 1; S.stir = 1; } }
    g.t += dt * 1000; const k = clamp(g.t / g.ms, 0, 1), s = k < 0.5 ? 2 * k * k : 1 - 2 * (1 - k) * (1 - k); S.level = g.from + (g.to - g.from) * s; if (g.col) S.col = mix(g.c0, g.col, Math.min(1, s * 1.6));
    S.stir = Math.max(S.stir, 0.55 * Math.sin(Math.PI * k) * Math.min(1, Math.abs(g.to - g.from) * 5)); if (k >= 1) { legs.shift(); M.tilt.v += 0.5; if (!legs.length) point(); }
  }
  // Full, it is the crate's key (the owner, 2026-12-21: "the vial goes in, fills in the lock, and then it opens up"): the arm lets it down into the lid of the crate under it,
  // all of it runs into the lock, and up it comes, empty, for the next clearance's. Where the crate can't take it (not there, still, being opened) it empties where it is
  const KEY = {down: 0.5, run: 1.2, up: 0.45, sink: 1.55};          // s: down into the lid, emptying, back up; and how far under the slot's middle its lowest point goes (radii)
  function key(g, dt) {
    if (g.t == null) { const s = !reduce() && cw && U.crate && U.crate.slot ? U.crate.slot(old) : null; g.t = 0; g.from = S.level; g.slot = s ? s.y : null; g.dy = s ? Math.max(0, s.y + KEY.sink * r - bot) : 0; g.drained = 0; if (s) U.H.sfx('vialKey'); }
    g.t += dt; const e = u => u * u * (3 - 2 * u);
    if (g.slot == null) { const k = clamp(g.t / 0.62, 0, 1); S.level = g.from * (1 - e(k)); g.drained = e(k); if (k >= 1) emptied(g); return; }
    const run = clamp((g.t - KEY.down) / KEY.run, 0, 1), was = g.drained; M.y.to = g.t < KEY.down + KEY.run ? g.dy : 0;
    S.cut = parseFloat(el.style.top) + (OVER + L + ROUND) * r + M.y.x > g.slot ? g.slot : null;                                   // (in under the lid, it is cut off at the slot)
    if (g.t < KEY.down && M.y.x > g.dy * 0.92 && !g.in) { g.in = true; M.size.v += 0.35; M.tilt.v += 1.4; S.stir = Math.max(S.stir, 0.5); U.H.buzz(14); }      // (it goes in with a knock)
    S.level = g.from * (1 - e(run)); g.drained = e(run); if (g.drained > was) S.stir = Math.max(S.stir, 0.45 * Math.sin(Math.PI * run));
    if (g.t >= KEY.down + KEY.run + KEY.up && Math.abs(M.y.x) < 1 && Math.abs(M.y.v) < 25) { S.cut = null; M.y.x = M.y.v = 0; emptied(g); }
  }
  function emptied(g) { g.drained = 1; legs.shift(); M.tilt.v += 0.5; if (!legs.length) point(); }
  function step(dt) { const n = Math.max(1, Math.ceil(dt / 0.008)); for (let i = 0; i < n; i++) move(dt / n); }
  const calm = () => !legs.length && Math.abs(M.y.x) < 0.5 && !S.down && !S.on && !S.hit[2] && S.pour < 0.01 && !M.lid.x && S.flash < 0.01 && S.stir < 0.08 && Math.abs(M.x.v) < 2 && Math.abs(M.size.x - 1) < 0.004;
  const seen = () => here && !document.hidden && !U.$('shell').hidden && (U.$('pgHome').classList.contains('on') || U.$('pgHome').classList.contains('peek'));
  function frame(at) {
    raf = 0; if (!G || !seen()) return; raf = requestAnimationFrame(frame);
    odd = !odd; if (odd && calm()) return;                            // at rest, every other frame is plenty
    step(Math.min(Math.max(at - last, 0) / 1000, 0.05)); last = at; draw(); if (gone && M.x.x < far + 4) hide();
  }
  function wake() { if (raf || !G || !seen()) return; if (reduce()) { draw(); return; } last = performance.now(); raf = requestAnimationFrame(frame); }

  // ---------- what it shows ----------
  const ms = (a, b) => 500 + 1300 * Math.abs(a - b);
  let old = 0;                                                      // (the clearance whose liquid still stands in it while the next one's is on its way)
  const way = (was, p, from) => p.n > was.n ? (old = was.n, [{to: 1, ms: ms(from, 1)}, {to: 1, ms: 260, flash: true}, {key: true, own: true}, {to: 0, ms: 1, col: p.col, own: true}, {to: p.k, ms: ms(0, p.k), own: true}])   // the next clearance: full, a flash, into the crate's lock (key), and its own liquid from the bottom. (own: a barrel's pour doesn't time it)
    : [{to: p.k, ms: ms(from, p.k), col: p.n === was.n ? null : p.col}];
  function fill() {                                                 // to where you are now, from what it last showed
    const p = now(), due = U.pour && U.pour.due; say(p);
    if (due) { if (!shown || !legs.length && !S.on) { shown = now(due.from); S.level = shown.k; S.col = shown.col; if (!next) point(due.from); } return U.pour.go(); }   // (a barrel is on its way with it: as it was, till then)
    if (U.passfill && U.passfill.due && !U.passfill.on) U.pour.go();      // (you lost as much as you won: no barrel, but the Bad Pass kept what you won)
    if (U.pour) U.pour.drop();
    if (shown && shown.n === p.n && shown.k === p.k) { if (!legs.length) point(); return; }
    const was = shown; shown = p;
    if (reduce()) { legs = []; S.level = p.k; S.col = p.col; point(); return draw(); }
    if (!was) { S.level = 0; S.col = p.col; legs = [{to: 0, ms: 420}, {to: p.k, ms: ms(0, p.k)}]; }
    else legs = way(was, p, S.level);
  }
  // ---- poured into (js/ui/pour.js)
  const sum = l => l.reduce((a, g) => a + g.ms, 0);
  function takes(d) { const a = now(d.from), b = now(d.to), l = way(a, b, a.k); return l.some(g => g.key) ? clamp(sum(l.filter(g => !g.own)), 1500, 2600) : clamp(sum(l), 1150 + 4 * Math.min(d.to - d.from, 200), 3200); }   // how long it runs, ms
  function pour(ms) { const p = now(), was = shown || p; shown = p; legs = way(was, p, S.level); const k = ms / sum(legs.filter(g => !g.own)); for (const g of legs) if (!g.own) g.ms *= k; wake(); }

  // ---------- the number ----------
  const light = (p, k) => p.map(v => Math.round((v + (1 - v) * k) * 255)).join();
  function tell() {                                                 // how much, on the clamp's screen, in the liquid's light: as big as it goes, smaller past five figures
    const v = U.fmt(held == null ? LFProgress.pro.rp : held); if (v !== said) { said = v; kn.textContent = v; kn.style.setProperty('--k', Math.min(1, 4.1 / (v.length - .55 * (v.match(/\D/g) || []).length)).toFixed(3)); say(now()); }
    el.style.setProperty('--lq', `rgb(${light(now(held == null ? undefined : held).col, .25)})`);
  }
  function amount(v) {                                              // so much of it so far, or (null) what you have
    if (v === held) return; const up = v != null && held != null && v > held; held = v; if (!kn) return; tell();
    if (up && !reduce() && !kn.getAnimations().length) kn.animate([{transform: 'none'}, {transform: 'scale(1.16)', offset: .35}, {transform: 'none'}], {duration: 190, easing: 'ease-out'});
  }

  // ---------- the next reward ----------
  const picture = r => {                                            // what it is, as small as it goes: a clearance is the card it opens, or the mystery crate on Home (js/ui/crate.js)
    if (!r.lab) return U.rwIcon(r) + (U.rwQty(r) ? `<b>${U.rwQty(r)}</b>` : '');
    const lab = LFLabs.byN(r.lab), card = LFLabs.cards(lab)[0];
    return U.secret(lab) ? U.secretCard : card ? U.H.cardIcon(card) : U.crateIcon;
  };
  function say(p) {
    const m = LFMilestones.next(LFProgress.pro), d = m && LFMilestones.describe(m.reward);
    btn.setAttribute('aria-label', `Chemical X: ${said}. Lab clearance ${p.n}, ${p.last ? 'the highest' : Math.round(p.k * 100) + '% of the way to the next'}${m ? `. Next reward: ${d.title}, at ${m.rp} Chemical X` : ''}${waiting ? `. ${waiting} to claim` : ''}`);
  }
  function point(v) {                                               // at the next one: the one it pointed at pops first
    const m = LFMilestones.next(v == null ? LFProgress.pro : {...LFProgress.pro, best: v, rp: v, labMax: LFLabs.of(v).n}); if (!mk || (m && m.id) === (next && next.id)) return;
    const was = next, b = mk.querySelector('.rt-b'), fresh = () => {
      mk.hidden = !next; if (!next) return; b.innerHTML = picture(next.reward); b.className = 'rt-b' + (next.reward.case ? ' case' : next.reward.lab ? ' door' : ''); aim();
      if (!reduce()) for (const [e, d] of [[b, 0], [mk.querySelector('svg'), 120]]) e.animate([{opacity: 0, transform: e === b ? 'scale(.4)' : 'none'}, {opacity: 1, transform: e === b ? 'scale(1.1)' : 'none', offset: 0.6}, {opacity: 1, transform: 'none'}], {duration: 340, delay: d, fill: 'backwards', easing: 'ease-out'});
    };
    next = m; if (!was || mk.hidden || reduce() || !seen()) return fresh();
    mk.animate([{opacity: 1}, {opacity: 0}], {duration: 260, fill: 'backwards', easing: 'ease-in'});
    b.animate([{transform: 'none'}, {transform: 'scale(1.35)'}], {duration: 260, easing: 'ease-out'}).onfinish = fresh;
  }
  function aim() {                                                  // the ring at its height, its bubble as near to that as the arm over it leaves room for, and a line between the two
    if (!mk || !cw) return; const ax = -X0 * r, left = PAST * r;      // (the glass's middle and the screen's edge, in this element's px)
    if (next) {
      const y = deep(high(next)), ty = (OVER + y) * r, low = Math.max(y - L, 0) / ROUND, rx = r * Math.sqrt(Math.max(1 - low * low, 0.2)) * 1.05, ry = rx * (map.t[0] + map.t[1] * y), x0 = ax - rx;
      size = clamp(x0 - left - 12, 26, 46); const bx = x0 - 8 - size, top = Math.max(ty - size / 2, (OVER + GRIP) * r + 5), by = clamp(ty, top + 9, top + size - 9), f = v => v.toFixed(1);
      mk.style.setProperty('--s', f(size) + 'px'); Object.assign(mk.querySelector('.rt-b').style, {left: f(bx) + 'px', top: f(top) + 'px'});
      const arc = s => `M${f(x0)} ${f(ty)}A${f(rx)} ${f(ry)} 0 0 ${s} ${f(ax + rx)} ${f(ty)}`, line = `M${f(bx + size)} ${f(by)}L${f(x0)} ${f(ty)}`, p = mk.querySelectorAll('path');
      p[0].setAttribute('d', arc(1)); for (const i of [1, 2]) p[i].setAttribute('d', line + arc(0));
      btn.style.left = f(Math.min(bx, ax - Math.max(2.15 * r, 23))) + 'px';
    }
    Object.assign(num.style, {left: (ax + (CAP[0] + CAP[2]) / R * r - 11).toFixed(1) + 'px', top: ((OVER + CAP[1] / R) * r - 11).toFixed(1) + 'px'});
  }
  function count(n) {                                               // the rewards to claim and the cases to open (index.html's navUI says)
    waiting = n; if (!el || !btn) return; num.hidden = !n; U.setText(num, n > 9 ? '9+' : n); say(now());
  }

  // ---------- where it is ----------
  // Down Home's left side: under the Bad Pass the flask, its cap with room to flip open; at the bottom, on the floor, the mystery crate (js/ui/crate.js), as big as the present across the
  // room. The flask is as long as it likes over it; on a short screen it is shorter, then smaller.
  // The flask stands where the middle of the neon rank frame once was. WIDE: that frame's size, at most and at least
  // It hangs halfway between the two, as much room over it as under it (the owner, 2026-12-21: "center it between the clearance thing and the bad pass")
  const RIGHT = 346, WIDE = [136, 240], MARGIN = 10, LONG = [6, 8], GLASS = 35, THIN = [13.5, 33];   // (the painting's px, but for 136, MARGIN and THIN, the screen's; LONG: the flask's height in radii, at least and at most; GLASS: its radius, THIN: at least and at most)
  function spot(g) {                  // g: HOMEBOT.geo(). In Home's px: the flask's middle, its top and bottom, its radius
    const pg = U.$('pgHome'), f = pg.querySelector('.hbattle'), foot = U.pass && U.pass.foot(); if (!f || foot == null) return null;
    const right = g.ox + RIGHT * g.s, w = Math.min(Math.max(WIDE[0], WIDE[1] * g.s), right - MARGIN), x = right - w / 2, roof = U.crate && U.crate.roof();
    const room = (roof == null ? f.getBoundingClientRect().top - pg.getBoundingClientRect().top - 120 : roof) - foot - 14, r = Math.min(clamp(GLASS * g.s, ...THIN), room / LONG[0]), long = clamp(room / r - 0.6, ...LONG);
    const top = foot + Math.max((room + 14 - long * r) / 2, 5); return {x, top, bottom: top + long * r, r};
  }
  function place() {
    const g = typeof HOMEBOT !== 'undefined' && HOMEBOT.geo ? HOMEBOT.geo() : null, c = g && spot(g); if (!c) return false;
    r = c.r; bot = c.bottom; span = [c.top, c.bottom]; X0 = -c.x / r - PAST; const top = c.top + LID / R * r, end = c.bottom - ROUND * r; L = Math.max((end - top) / r, 2.2);   // (the cap's top, and the round bottom's lowest point)
    cw = (SIDE - X0) * r; ch = (L + OVER + UNDER) * r; far = -cw;
    const k = Math.min(devicePixelRatio || 1, 3), w = Math.round(cw * k), h = Math.round(ch * k); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    Object.assign(el.style, {left: (-PAST * r).toFixed(2) + 'px', top: (top - OVER * r).toFixed(2) + 'px', width: cw.toFixed(2) + 'px', height: ch.toFixed(2) + 'px', transformOrigin: `${(PAST * r).toFixed(1)}px ${((OVER + PIN) * r).toFixed(1)}px`});
    const b = Math.max(2.15 * r, 23);                                  // (half the button's width: as the clamp's screen, and never too thin for a finger)
    Object.assign(btn.style, {left: (-X0 * r - b).toFixed(1) + 'px', right: (SIDE * r - b).toFixed(1) + 'px', top: ((OVER - 1.2) * r).toFixed(1) + 'px', bottom: ((UNDER - 1.2) * r).toFixed(1) + 'px'});
    const q = SCREEN.map(v => v / R * r), p = v => v.toFixed(2) + 'px'; Object.assign(kn.style, {left: p(-X0 * r + q[0]), top: p(OVER * r + q[1]), width: p(q[2]), height: p(q[3])}); kn.style.setProperty('--u', p(r / R)); tell();
    behind(g, c.x, top); const y0 = (top - g.oy) / g.s; map.t = [Math.max((y0 - EYE[0]) / EYE[1], 0.02), r / g.s / EYE[1]];
    aim(); return true;
  }
  const after = (ms, f) => { const i = setTimeout(() => { timers.delete(i); f(); }, ms); timers.add(i); };
  const stop = () => { timers.forEach(clearTimeout); timers.clear(); };
  // (the browser may have taken its graphics while it was out of sight, for good: drawn on, that canvas is a white square)
  const load = () => loading || (loading = Promise.all([(got && got.isContextLost() && (cv = LFGL.anew(cv), got = null, tries++, ears(cv)), renderer()), (i => i && i.decode ? i.decode().catch(() => {}) : 0)(document.getElementById('hmBg'))]).then(([g]) => { if (g.gl.isContextLost()) throw new Error('its graphics were taken'); G = g; tries = 0; cv.hidden = false; el.querySelector('.rt-p')?.remove(); }).catch(e => { if (tries && tries < 5 || got && got.isContextLost()) { loading = null; tries++; if (tries < 9) return void setTimeout(sync, 2000); } G = plain(); console.warn('Chemical X flask: ' + (e && e.message || 'its picture did not load')); }));
  function plain() { cv.hidden = true; const i = U.el('<i class="rt-p" aria-hidden="true"></i>'); el.querySelector('.rt-p')?.remove(); cv.after(i); return {plain: i}; }      // (its glass can't be drawn here: a plain one, for the only way to what Chemical X gives you)
  function come() {
    if (here && !gone) return; if (!btn) return;
    if (!G) { load().then(() => { if (G) sync(); }); return; }
    const turning = here; here = true; gone = going = false; stop(); el.hidden = false; btn.disabled = false;
    if (!place()) { here = false; gone = true; el.hidden = true; return; }
    if (!turning) { for (const k in M) { M[k].x = k === 'size' ? 1 : 0; M[k].v = 0; } S.down = S.on = false; S.stir = S.pour = 0; dry(); if (!reduce()) M.x.x = far; }
    M.x.to = 0; M.x.k = 80; M.x.c = 17; fill(); draw(); wake();
  }
  function leave() {
    if (!here || gone) return; gone = true; btn.disabled = true; stop(); if (reduce() || !seen()) return hide();
    M.x.to = far * 1.6; M.x.k = 70; M.x.c = 6; after(800, () => { if (gone) hide(); }); wake();
  }
  function hide() { stop(); here = false; gone = true; going = false; el.hidden = true; cancelAnimationFrame(raf); raf = 0; cv.width = cv.height = 1; cw = 0; S.on = false; S.pour = 0; S.cut = null; dry(); M.lid.x = M.lid.v = M.lid.to = 0; M.y.x = M.y.v = M.y.to = 0; if (legs.length) { const l = legs[legs.length - 1]; S.level = l.to; S.col = now().col; legs = []; point(); } }   // (its canvas's memory goes back)

  // ---------- the button ----------
  const opens = () => U.exhibits.open();                            // the progression screen (js/ui/exhibits.js)
  function open() {
    if (!here || gone || going) return; U.H.unlock(); U.H.buzz(10);
    if (reduce()) return opens();
    going = true; M.size.v += 0.9; M.turn.v += 0.55; M.tilt.v += 2.4; S.stir = 1; S.flash = Math.max(S.flash, 0.45);
    after(170, () => { going = false; if (ready()) opens(); });
  }
  const ready = () => { const h = U.$('hub'); return !!h && !h.hidden && LFProgress.tutorialDone() && !document.getElementById('mm') && !(U.station && U.station.busy) && !U.$('shell').hidden && U.$('pgHome').classList.contains('on'); };
  function sync() {
    if (!el || !btn) return;
    if (U.$('shell').hidden || !LFProgress.tutorialDone() || U.$('hub').hidden) { if (here) hide(); return; }
    if (document.getElementById('mm') || U.station && U.station.busy) return leave();
    tell();
    if (ready()) { come(); if (here && !gone) fill(); }
    wake();
  }
  function init() {
    const pg = U.$('pgHome'); if (!pg) return;
    el = U.el('<div id="rankTube" hidden><canvas aria-hidden="true"></canvas><div class="rt-mk" aria-hidden="true" hidden><svg><path/><path/><path/></svg><span class="rt-b"></span></div><b class="rt-x" aria-hidden="true"></b><b class="rt-n" aria-hidden="true" hidden></b><button type="button"></button></div>'); pg.appendChild(el); cv = el.querySelector('canvas'); btn = el.querySelector('button'); mk = el.querySelector('.rt-mk'); num = el.querySelector('.rt-n'); kn = el.querySelector('.rt-x'); tell(); count(waiting);
    const down = v => () => { S.down = v; }; btn.addEventListener('click', open); btn.addEventListener('pointerdown', down(true)); for (const e of ['pointerup', 'pointercancel', 'pointerleave']) btn.addEventListener(e, down(false));
    ears(cv); LFGL.spare(() => { if (here || !G || G.plain) return null; const g = G.gl; G = null; loading = null; return g; });   // (out of sight, it gives its place to what is on the screen)
    new ResizeObserver(() => { if (here && place()) draw(); }).observe(pg);
    const eyes = new MutationObserver(sync);
    eyes.observe(pg, {attributes: true, attributeFilter: ['class']}); eyes.observe(U.$('shell'), {attributes: true, attributeFilter: ['hidden']}); eyes.observe(U.$('hub'), {attributes: true, attributeFilter: ['hidden'], childList: true});
    new MutationObserver(l => { if (l.some(m => [...m.addedNodes, ...m.removedNodes].some(n => n.id === 'mm'))) sync(); }).observe(document.body, {childList: true});
    document.addEventListener('visibilitychange', wake); sync();
  }
  return {init, refresh: sync, count, amount, open, leave, pour, takes,
    mouth: () => here && !gone && cw && G && !G.plain ? {x: (-X0 - PAST) * r, y: parseFloat(el.style.top) + OVER * r, r} : null,   // where its mouth is, in Home's px
    shows: () => { if (!shown || !here || gone) return null; const i = legs.findIndex(g => g.key); return {n: i >= 0 ? old : shown.n, k: S.level, key: i === 0 ? legs[0].drained || 0 : 0}; },   // which clearance's liquid is in it, how high, and how much of it has run into the crate's lock (js/ui/crate.js)
    keyed: () => legs.some(g => g.key),   // it has yet to empty into the crate's lock, or is doing it
    nudge() { if (!here || gone || reduce()) return; M.size.v += 0.9; M.turn.v += 0.55; M.tilt.v += 2.4; S.stir = 1; S.flash = Math.max(S.flash, 0.45); wake(); },   // look here (js/ui/crate.js: a tap on the crate while it is locked)
    settled: () => here && !gone && !!cw && !going && !legs.length && Math.abs(M.x.x) < 2 && Math.abs(M.x.v) < 30, color: () => S.col,
    lid(v) { if (!cw && v) return; el.classList.toggle('pours', !!v); M.lid.to = v ? 1 : 0; M.lid.k = v ? 210 : 260; M.lid.c = v ? 13 : 18; wake(); },
    // what a barrel pours in, as it is now (J, above), in the glass's radii from the middle of its mouth; null once the last of it has landed. (S.run: what of it is in the glass)
    stream(j) {
      S.on = !!j && J.y(j, j.t) > 0; S.jet = j ? {...j} : null; const y = deep(S.level); if (!S.on) S.run = [0, 0, 0]; else { const a1 = J.age(j, y), a0 = Math.max(0, j.t - j.D), end = Math.min(a1, j.t); S.run = [J.half(j, Math.max(a0, end - .012)), Math.max(0, J.y(j, a0)), Math.min(y, J.y(j, Math.max(0, j.t)))]; if (a0 >= a1) S.run[0] = 0; S.hit[0] = J.x(j, a1); } wake();
    }, jet: J, liquid: LIQUID, drips: DRIPS, depth: () => deep(S.level),
    moved() { if (here && place()) draw(); },
    // for the tests: what it is doing, and time stepped by hand
    state: () => ({span, here, gone, ready: !!G, plain: !!(G && G.plain), shown: !!el && !el.hidden, running: !!raf, frames, level: S.level, color: S.col && S.col.slice(), legs: legs.length, key: legs.some(g => g.key), dy: M.y.x, cut: S.cut, lab: shown && shown.n, x: M.x.x, tilt: M.tilt.x, turn: M.turn.x, r, long: L, axis: -X0 * r, over: OVER, lid: M.lid.x, run: S.run.slice(), hit: S.hit.slice(), next: next && next.id, waiting, mark: next && cw ? (OVER + deep(high(next))) * r : null}),
    step(dt) { step(dt); draw(); }, place, spot, set(o) { Object.assign(S, o); draw(); }, pause() { cancelAnimationFrame(raf); raf = -1; }, resume() { raf = 0; wake(); }};
})());
