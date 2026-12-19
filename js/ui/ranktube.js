// Your flask of Chemical X on Home: a glass flask under the Bad Pass, held by a clamp on an arm out of the left wall. How full it is,
// is how far you are toward your next lab clearance (LFLabs.progress: LF_CONFIG.labs, each with its `liquid` colour). Win and it
// rises; reach the next clearance and it fills to the top, flashes, and starts again in the new colour. A tap opens your
// clearances and their rewards (js/ui/exhibits.js).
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
  const R = 44, CAP = [-58, -56, 116, 68], CLAMP = [-240, 0, 332, 60];   // the glass's radius and the cap's and the clamp's pictures (left, top, size), in the painting's px (tools/rank_tube/metal.py: WIN)
  const LID = 49.2, ROUND = 0.94, SIDE = 1.95, OVER = 2.8, UNDER = 1.95, PAST = 0.4;   // how high the cap stands over the glass (the painting's px); how deep the round bottom is; how far the canvas runs: to the right of the axis, over where the glass starts, past its bottom's middle, and past the screen's left edge
  const PIN = 29 / R, GRIP = 1.1, HINGE = [-1.16, -0.16], WIDE_OPEN = 1.92;   // where the cap's hinge is, and how far over it goes (rad); the middle of the clamp, which the flask swings on, and its lower edge
  const FULL = 1.36, DRY = 0.30, MARKS = 20, FALL = 17;             // where the surface is when full (from the top) and when empty (past the round bottom's middle: there is always a little in it); the marks up its side; how fast a stream falls through it, a second
  const EYE = [583.6, 2024];                                        // the painting's camera: its horizon, and how far off things are (in the painting's px)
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
uniform vec3 uRun;                     // what is being poured in: half its width, and from where down to where it falls
uniform float uPx, uL, uLevel, uTilt, uStir, uTime, uFlash, uPic1;   // a pixel; the round bottom's middle; the surface, its slant and its chop; a flash; is the painting there?
const float RI = 0.885, RB = ${ROUND.toFixed(3)};
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { return 0.55 * noise(p) + 0.29 * noise(p * 2.03 + 7.1) + 0.16 * noise(p * 4.1 + 3.7); }
float line(float d, float w) { return clamp(0.5 + (w - abs(d)) / uPx, 0.0, 1.0); }
float band(float x, float c, float w, float s) { return 1.0 - smoothstep(w, w + s, abs(x - c)); }
// the liquid's surface at x, w away from you: how far down it is
float top(float x, float w) { return uLevel + uTilt * x + 0.014 * sin(x * 3.1 + uTime * 1.7) + 0.012 * sin(w * 3.7 - uTime * 1.25 + x * 2.0) + uStir * (0.075 * sin(x * 5.2 + uTime * 8.0) + 0.05 * sin(w * 6.1 - uTime * 9.3 + x * 2.6)); }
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
    l *= pulse; l += uC * uFlash * 0.5;
    // its surface, seen from above: w is how far away this spot of it is
    float w = clamp((top(p.x, 0.0) - p.y) / t, -ci, ci), edge = length(vec2(p.x, w)) / RI;
    vec3 s = mix(uB * 0.72 + uA * 0.2, uC, 0.30 + 0.30 * smoothstep(0.55, 1.0, edge)) * (0.86 + 0.28 * noise(vec2(p.x * 3.0 + uTime * 0.6, w * 2.6 - uTime * 0.4)));
    s += vec3(0.75, 0.9, 1.0) * 0.34 * smoothstep(0.55, 0.05, length(vec2(p.x + 0.36, (w - 0.25) * 0.8)));
    s = s * pulse + uC * 0.6 * band(edge, 0.97, 0.015, 0.05);
    g = mix(g, s, open * in1);
    if (uRun.x > 0.0) {                                                                                               // ---- the stream, down its middle into it
      float at = min(uRun.z, uLevel + 0.05), hw = uRun.x * (1.0 + 0.10 * sin(p.y * 4.3 - uTime * 23.0) + 0.06 * sin(p.y * 9.1 - uTime * 37.0)), x = (p.x - 0.045 * sin(p.y * 1.7 - uTime * 6.0)) / hw, on = clamp((1.0 - abs(x)) * hw / uPx + 0.5, 0.0, 1.0) * smoothstep(uRun.y - 0.02, uRun.y + 0.10, p.y) * (1.0 - smoothstep(at - 0.06, at + 0.02, p.y)), z = sqrt(max(1.0 - x * x, 0.0));
      g += uB * 0.42 * exp(-max(abs(p.x) - uRun.x, 0.0) * 4.5) * step(uRun.y, p.y) * step(p.y, at);                      // its light on the glass round it
      vec3 q = mix(mix(uB, uA, 0.35), uB, z); q = mix(q, uC, 0.20 + 0.55 * noise(vec2(x * 2.0, p.y * 1.5 - uTime * 15.0)) * z); q += 0.75 * smoothstep(0.22, 0.02, abs(x + 0.42)); g = mix(g, min(q, 1.0), on);
      float hit = step(uLevel - 0.05, uRun.z) * exp(-pow((p.y - uLevel) / 0.13, 2.0)), ring = fract(uTime * 2.6); g += (uC * 0.9 + 0.25) * hit * (exp(-p.x * p.x / 0.10) + 0.55 * (1.0 - ring) * smoothstep(0.16, 0.0, abs(abs(p.x) - 0.2 - ring * 0.6))); }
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
  gl_FragColor = vec4(min(c, vec3(max(a, 0.0001))), a);
}`;

  let el = null, cv, btn, mk, num, G = null, loading = null, raf = 0, last = 0, t = 3, frames = 0, odd = false;
  let here = false, gone = true, going = false, r = 22, L = 7, X0 = -3, cw = 0, ch = 0, map = null, far = -200; const timers = new Set();
  const spring = (k, c, x = 0) => ({x, v: 0, to: x, k, c}), go = (s, dt) => { s.v += (s.k * (s.to - s.x) - s.c * s.v) * dt; s.x += s.v * dt; };
  const M = {x: spring(80, 17), turn: spring(120, 3.4), size: spring(230, 15, 1), tilt: spring(150, 4.2), lid: spring(210, 15)};   // how far out the arm is (CSS px), how the flask hangs in the clamp, the size of it all; the liquid's slant; how open the cap is
  const S = {level: 0, stir: 0, flash: 0, col: null, down: false, pour: 0, run: [0, 0, 0]};   // what it shows: how full (0..1), how choppy, a flash, its colour; is it being poured into, and the stream in it (its half width, from where down to where)
  let next = null, size = 0, waiting = 0;                           // the reward it points at, and how big its bubble is; how many wait
  let shown = null, legs = [];                                      // the clearance and how far, as last shown; what it has still to do to get there: [{to, ms, col, flash}]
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
  async function renderer() {
    const [cap, clamp] = await Promise.all(['cap.webp?v=2', 'clamp.webp?v=1'].map(f => pic('media/ranktube/' + f))), gl = cv.getContext('webgl', {alpha: true, antialias: false, depth: false, premultipliedAlpha: true}); if (!gl) throw new Error('no WebGL');
    const p = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); }
    gl.linkProgram(p); gl.useProgram(p); const at = {}; for (const n of ['uBox', 'uPic', 'uCap', 'uClamp', 'uMap', 'uCapBox', 'uClampBox', 'uTurn', 'uA', 'uB', 'uC', 'uT', 'uPx', 'uL', 'uLevel', 'uTilt', 'uStir', 'uTime', 'uFlash', 'uPic1', 'uLid', 'uRun']) at[n] = gl.getUniformLocation(p, n);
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
    if (G.plain) { const c = (S.col || now().col).map(v => Math.round(v * 255)).join(), y = deep(S.level); el.style.transform = `translate3d(${M.x.x.toFixed(2)}px,0,0) scale(${M.size.x.toFixed(4)})`; frames++;
      return Object.assign(G.plain.style, {left: ((-X0 - 1) * r).toFixed(1) + 'px', width: (2 * r).toFixed(1) + 'px', top: (OVER * r).toFixed(1) + 'px', height: (L * r).toFixed(1) + 'px', background: `linear-gradient(90deg,#ffffff2e,#fff0 30% 70%,#ffffff3d),linear-gradient(#0a1230b3 ${(y * r).toFixed(1)}px,rgb(${c}) ${(y * r + 1).toFixed(1)}px)`}); }
    if (G.gl.isContextLost()) return;
    const {gl, at} = G, B = S.col || now().col, y = deep(S.level);
    gl.viewport(0, 0, cv.width, cv.height);
    gl.uniform4f(at.uBox, X0, -OVER, SIDE - X0, L + OVER + UNDER); const a = clamp(M.turn.x, -0.07, 0.07); gl.uniform2f(at.uTurn, Math.cos(a), Math.sin(a)); gl.uniform4f(at.uMap, ...map.v); gl.uniform1f(at.uPic1, map.on); gl.uniform2f(at.uT, ...map.t);
    gl.uniform3f(at.uA, ...mix(B, [0.02, 0.0, 0.10], 0.74)); gl.uniform3f(at.uB, ...B); gl.uniform3f(at.uC, ...mix(B, [1, 0.93, 1], 0.52));
    gl.uniform1f(at.uPx, (SIDE - X0) / cv.width); gl.uniform1f(at.uL, L); gl.uniform1f(at.uLevel, y); gl.uniform1f(at.uTilt, clamp(M.tilt.x, -0.42, 0.42)); gl.uniform1f(at.uStir, clamp(S.stir, 0, 1)); gl.uniform1f(at.uTime, t % 600); gl.uniform1f(at.uFlash, S.flash);
    const o = clamp(M.lid.x, 0, 1.15), w = o * WIDE_OPEN; gl.uniform4f(at.uLid, Math.cos(w), Math.sin(w), clamp(o * 3, 0, 1), S.pour); gl.uniform3f(at.uRun, ...S.run);
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); frames++;
    el.style.transform = `translate3d(${M.x.x.toFixed(2)}px,0,0) scale(${M.size.x.toFixed(4)})`;
  }

  // ---------- how it moves ----------
  function move(dt) {
    t += dt; const v0 = M.x.v;
    M.turn.to = 0.007 * Math.sin(t * 0.9); M.size.to = S.down ? 0.97 : 1;
    for (const k of ['x', 'turn', 'size']) go(M[k], dt);
    const lv = M.lid.v; go(M.lid, dt); if (M.lid.x < 0) { M.lid.x = 0; M.lid.v = 0; if (lv < -2) { M.size.v += 0.7; M.turn.v += 0.16; } }      // (it shuts with a knock)
    S.pour += ((S.on ? 1 : 0) - S.pour) * Math.min(1, dt * 12); const R0 = S.run, foot = deep(S.level) + 0.05;
    if (S.on) { R0[1] = -0.1; R0[2] = Math.min(foot, R0[2] + dt * FALL); R0[0] += (0.25 - R0[0]) * Math.min(1, dt * 14); S.stir = Math.max(S.stir, R0[2] >= foot ? 0.62 : 0); M.tilt.v += (Math.sin(t * 9.1) + Math.sin(t * 14.3)) * dt * 1.6; }
    else if (R0[0]) { R0[1] += dt * FALL; R0[0] = Math.max(0.05, R0[0] - dt * 0.5); if (R0[1] > foot) { R0[0] = R0[1] = R0[2] = 0; M.tilt.v += 0.7; } }
    M.turn.v += (M.x.v - v0) / r * 0.022;                             // the arm moves, and the flask hangs back
    M.tilt.v += (M.x.v - v0) / r * 0.42; go(M.tilt, dt);              // pushed one way, the liquid piles up on the other side
    S.stir += (Math.min(Math.abs(M.tilt.v) * 0.10, 0.6) - S.stir) * Math.min(1, dt * 2.2); S.flash = Math.max(0, S.flash - dt * 1.6);
    const g = legs[0]; if (!g) return;
    if (g.t == null) { g.t = 0; g.from = S.level; g.c0 = S.col; if (g.flash) { S.flash = 1; S.stir = 1; } }
    g.t += dt * 1000; const k = clamp(g.t / g.ms, 0, 1), s = k < 0.5 ? 2 * k * k : 1 - 2 * (1 - k) * (1 - k); S.level = g.from + (g.to - g.from) * s; if (g.col) S.col = mix(g.c0, g.col, Math.min(1, s * 1.6));
    S.stir = Math.max(S.stir, 0.55 * Math.sin(Math.PI * k) * Math.min(1, Math.abs(g.to - g.from) * 5)); if (k >= 1) { legs.shift(); M.tilt.v += 0.5; if (!legs.length) point(); }
  }
  function step(dt) { const n = Math.max(1, Math.ceil(dt / 0.008)); for (let i = 0; i < n; i++) move(dt / n); }
  const calm = () => !legs.length && !S.down && !S.on && !S.run[0] && S.pour < 0.01 && !M.lid.x && S.flash < 0.01 && S.stir < 0.08 && Math.abs(M.x.v) < 2 && Math.abs(M.size.x - 1) < 0.004;
  const seen = () => here && !document.hidden && !U.$('shell').hidden && (U.$('pgHome').classList.contains('on') || U.$('pgHome').classList.contains('peek'));
  function frame(at) {
    raf = 0; if (!G || !seen()) return; raf = requestAnimationFrame(frame);
    odd = !odd; if (odd && calm()) return;                            // at rest, every other frame is plenty
    step(Math.min(Math.max(at - last, 0) / 1000, 0.05)); last = at; draw(); if (gone && M.x.x < far + 4) hide();
  }
  function wake() { if (raf || !G || !seen()) return; if (reduce()) { draw(); return; } last = performance.now(); raf = requestAnimationFrame(frame); }

  // ---------- what it shows ----------
  const ms = (a, b) => 500 + 1300 * Math.abs(a - b);
  const way = (was, p, from) => p.n > was.n ? [{to: 1, ms: ms(from, 1)}, {to: 1, ms: 260, flash: true}, {to: 0, ms: 620, col: p.col}, {to: p.k, ms: ms(0, p.k)}]   // the next clearance: full, a flash, and its own liquid from the bottom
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
  function takes(d) { const a = now(d.from), b = now(d.to), l = way(a, b, a.k); return clamp(sum(l), l.length > 1 ? 2300 : 1150 + 4 * Math.min(d.to - d.from, 200), 3200); }   // how long it runs, ms
  function pour(ms) { const p = now(), was = shown || p; shown = p; legs = way(was, p, S.level); const k = ms / sum(legs); for (const g of legs) g.ms *= k; wake(); }

  // ---------- the next reward ----------
  const picture = r => {                                            // what it is, as small as it goes: a clearance is the card it opens, or its robot
    if (!r.lab) return U.rwIcon(r) + (U.rwQty(r) ? `<b>${U.rwQty(r)}</b>` : '');
    const lab = LFLabs.byN(r.lab), card = lab.cards[0], bot = LFProgress.skinsAt(r.lab)[0];
    return U.secret(lab) ? U.secretCard : card ? U.H.cardIcon(card) : bot ? `<span class="rwic"><img src="media/social/bot-${bot.id}.webp?v=2" alt=""></span>` : U.rwIcon({coins: r.coins});
  };
  function say(p) {
    const m = LFMilestones.next(LFProgress.pro), d = m && LFMilestones.describe(m.reward);
    btn.setAttribute('aria-label', `Lab clearance ${p.n}, ${p.last ? 'the highest' : Math.round(p.k * 100) + '% of the way to the next'}${m ? `. Next reward: ${d.title}, at ${m.rp} Chemical X` : ''}${waiting ? `. ${waiting} to claim` : ''}`);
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
      btn.style.left = f(Math.min(bx, ax - Math.max(1.35 * r, 23))) + 'px';
    }
    Object.assign(num.style, {left: (ax + (CAP[0] + CAP[2]) / R * r - 11).toFixed(1) + 'px', top: ((OVER + CAP[1] / R) * r - 11).toFixed(1) + 'px'});
  }
  function count(n) {                                               // the rewards to claim and the cases to open (index.html's navUI says)
    waiting = n; if (!el || !btn) return; num.hidden = !n; U.setText(num, n > 9 ? '9+' : n); say(now());
  }

  // ---------- where it is ----------
  // Down Home's left side, under the Bad Pass: the cap's top is where the neon rank frame's top once was (on the owner's word: level with
  // your robot's face), and it stands where the middle of that was. WIDE, TALL: the frame's size, at most and at least; SHAPE: its shape
  const RIGHT = 346, WIDE = [136, 240], SHAPE = 560 / 179, MARGIN = 10, FACE = [622, 690], SPACE = [12, 80], LONG = 8, GLASS = 35, THIN = [13.5, 33];   // (the painting's px, but for 136, 12, MARGIN and THIN, the screen's; LONG: the flask's height in radii; GLASS: its radius, THIN: at least and at most. Its size is these two)
  function spot(g) {                  // g: HOMEBOT.geo(). In Home's px: the flask's middle, its top and bottom, its radius
    const pg = U.$('pgHome'), f = pg.querySelector('.hbattle'), foot = U.pass && U.pass.foot(); if (!f || foot == null) return null;
    const right = g.ox + RIGHT * g.s, w = Math.min(Math.max(WIDE[0], WIDE[1] * g.s), right - MARGIN), h = w / SHAPE, r = clamp(GLASS * g.s, ...THIN);
    const floor = f.getBoundingClientRect().top - pg.getBoundingClientRect().top, gap = clamp((floor - foot - h - LONG * r) / 3, SPACE[0], SPACE[1] * g.s);
    const top = clamp(foot + gap, g.oy + FACE[0] * g.s - h / 2, g.oy + FACE[1] * g.s - h / 2);
    return {x: right - w / 2, top, bottom: Math.min(floor - SPACE[0], top + LONG * r), r};
  }
  function place() {
    const g = typeof HOMEBOT !== 'undefined' && HOMEBOT.geo ? HOMEBOT.geo() : null, c = g && spot(g); if (!c) return false;
    r = c.r; X0 = -c.x / r - PAST; const top = c.top + LID / R * r, end = c.bottom - ROUND * r; L = Math.max((end - top) / r, 2.2);   // (the cap's top, and the round bottom's lowest point)
    cw = (SIDE - X0) * r; ch = (L + OVER + UNDER) * r; far = -cw;
    const k = Math.min(devicePixelRatio || 1, 3), w = Math.round(cw * k), h = Math.round(ch * k); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    Object.assign(el.style, {left: (-PAST * r).toFixed(2) + 'px', top: (top - OVER * r).toFixed(2) + 'px', width: cw.toFixed(2) + 'px', height: ch.toFixed(2) + 'px', transformOrigin: `${(PAST * r).toFixed(1)}px ${((OVER + PIN) * r).toFixed(1)}px`});
    const b = Math.max(1.35 * r, 23);                                  // (half the button's width: never too thin for a finger)
    Object.assign(btn.style, {left: (-X0 * r - b).toFixed(1) + 'px', right: (SIDE * r - b).toFixed(1) + 'px', top: ((OVER - 1.2) * r).toFixed(1) + 'px', bottom: ((UNDER - 1.2) * r).toFixed(1) + 'px'});
    behind(g, c.x, top); const y0 = (top - g.oy) / g.s; map.t = [Math.max((y0 - EYE[0]) / EYE[1], 0.02), r / g.s / EYE[1]];
    aim(); return true;
  }
  const after = (ms, f) => { const i = setTimeout(() => { timers.delete(i); f(); }, ms); timers.add(i); };
  const stop = () => { timers.forEach(clearTimeout); timers.clear(); };
  const load = () => loading || (loading = Promise.all([renderer(), (i => i && i.decode ? i.decode().catch(() => {}) : 0)(document.getElementById('hmBg'))]).then(([g]) => { G = g; cv.hidden = false; el.querySelector('.rt-p')?.remove(); }).catch(e => { G = plain(); console.warn('Chemical X flask: ' + (e && e.message || 'its picture did not load')); }));
  function plain() { cv.hidden = true; const i = U.el('<i class="rt-p" aria-hidden="true"></i>'); el.querySelector('.rt-p')?.remove(); cv.after(i); return {plain: i}; }      // (its glass can't be drawn here: a plain one, for the only way to what Chemical X gives you)
  function come() {
    if (here && !gone) return; if (!btn) return;
    if (!G) { load().then(() => { if (G) sync(); }); return; }
    const turning = here; here = true; gone = going = false; stop(); el.hidden = false; btn.disabled = false;
    if (!place()) { here = false; gone = true; el.hidden = true; return; }
    if (!turning) { for (const k in M) { M[k].x = k === 'size' ? 1 : 0; M[k].v = 0; } S.down = S.on = false; S.stir = S.pour = 0; S.run = [0, 0, 0]; if (!reduce()) M.x.x = far; }
    M.x.to = 0; M.x.k = 80; M.x.c = 17; fill(); draw(); wake();
  }
  function leave() {
    if (!here || gone) return; gone = true; btn.disabled = true; stop(); if (reduce() || !seen()) return hide();
    M.x.to = far * 1.6; M.x.k = 70; M.x.c = 6; after(800, () => { if (gone) hide(); }); wake();
  }
  function hide() { stop(); here = false; gone = true; going = false; el.hidden = true; cancelAnimationFrame(raf); raf = 0; cv.width = cv.height = 1; cw = 0; S.on = false; S.pour = 0; S.run = [0, 0, 0]; M.lid.x = M.lid.v = M.lid.to = 0; if (legs.length) { const l = legs[legs.length - 1]; S.level = l.to; S.col = now().col; legs = []; point(); } }   // (its canvas's memory goes back)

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
    if (ready()) { come(); if (here && !gone) fill(); }
    wake();
  }
  function init() {
    const pg = U.$('pgHome'); if (!pg) return;
    el = U.el('<div id="rankTube" hidden><canvas aria-hidden="true"></canvas><div class="rt-mk" aria-hidden="true" hidden><svg><path/><path/><path/></svg><span class="rt-b"></span></div><b class="rt-n" aria-hidden="true" hidden></b><button type="button"></button></div>'); pg.appendChild(el); cv = el.querySelector('canvas'); btn = el.querySelector('button'); mk = el.querySelector('.rt-mk'); num = el.querySelector('.rt-n'); count(waiting);
    btn.addEventListener('click', open);
    const down = v => () => { S.down = v; }; btn.addEventListener('pointerdown', down(true)); for (const e of ['pointerup', 'pointercancel', 'pointerleave']) btn.addEventListener(e, down(false));
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); G = null; loading = null; if (here) hide(); }); cv.addEventListener('webglcontextrestored', sync);
    new ResizeObserver(() => { if (here && place()) draw(); }).observe(pg);
    const eyes = new MutationObserver(sync);
    eyes.observe(pg, {attributes: true, attributeFilter: ['class']}); eyes.observe(U.$('shell'), {attributes: true, attributeFilter: ['hidden']}); eyes.observe(U.$('hub'), {attributes: true, attributeFilter: ['hidden'], childList: true});
    new MutationObserver(l => { if (l.some(m => [...m.addedNodes, ...m.removedNodes].some(n => n.id === 'mm'))) sync(); }).observe(document.body, {childList: true});
    document.addEventListener('visibilitychange', wake); sync();
  }
  return {init, refresh: sync, count, open, leave, pour, takes,
    mouth: () => here && !gone && cw && G && !G.plain ? {x: (-X0 - PAST) * r, y: parseFloat(el.style.top) + OVER * r, r} : null,   // where its mouth is, in Home's px
    settled: () => here && !gone && !!cw && !going && !legs.length && Math.abs(M.x.x) < 2 && Math.abs(M.x.v) < 30, color: () => S.col,
    lid(v) { if (!cw && v) return; M.lid.to = v ? 1 : 0; M.lid.k = v ? 210 : 260; M.lid.c = v ? 13 : 18; wake(); }, stream(v) { if (!!v === !!S.on) return; S.on = !!v; if (v) S.run = [0.06, -0.1, -0.1]; wake(); },
    moved() { if (here && place()) draw(); },
    // for the tests: what it is doing, and time stepped by hand
    state: () => ({here, gone, ready: !!G, plain: !!(G && G.plain), shown: !!el && !el.hidden, running: !!raf, frames, level: S.level, color: S.col && S.col.slice(), legs: legs.length, lab: shown && shown.n, x: M.x.x, tilt: M.tilt.x, turn: M.turn.x, r, long: L, axis: -X0 * r, over: OVER, lid: M.lid.x, run: S.run.slice(), next: next && next.id, waiting, mark: next && cw ? (OVER + deep(high(next))) * r : null}),
    step(dt) { step(dt); draw(); }, place, spot, set(o) { Object.assign(S, o); draw(); }, pause() { cancelAnimationFrame(raf); raf = -1; }, resume() { raf = 0; wake(); }};
})());
