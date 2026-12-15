// The FIGHT tube, rendered: the owner's transport tube (js/tube-model.js, their Meshy "Aqua Stasis Chamber") coming down over the
// robot onto its own base, which is the platform the robot stands on in the home painting (tools/home_platform.py), and that
// platform's hatch opening under it. This file only draws: what happens when is js/ui/launch.js's.
// One WebGL2 canvas over the whole painting, seen by the same camera the painting and the robot are seen by (HOMEBOT.geo), so the
// first frame looks exactly like Home. In order, each frame:
//   the robot and the tube upside down, small     then the painting, with those as reflections in the platform and the floor, the
//   shadows, the tube's light, the open hatch     the far wall of the glass, the robot, the words, the bubbles, the metal, the hoses
//   a copy of all that                            the near wall of the glass, which bends and tints that copy, reflects the lab
//                                                 and fogs; the steam; a bloom round whatever gives off light
// The metal is the model's. The glass is this file's (a cylinder), and so are the hoses: ropes of points with weight (hose()),
// hung from the ceiling and from the tube, so they whip when it lands and sway after.
// Units are the robot's: it stands 50 tall at the origin, on the platform's top, x to the right, y away from you, z up.
//   LFUI.tube.prepare()     loads the model and builds it all once (a promise: can it draw?), done ahead in an idle moment
//   LFUI.tube.mount(host, before) / unmount()     puts the canvas on the page / takes it off and frees its buffers
//   LFUI.tube.reset(z), step(dt, z), draw(S)      the hoses at rest with the tube z up; time passing; a picture (S: see STATE)
LFUI.add('tube', (() => {
  const D = 230, EYE = 53;                                    // the camera: its distance and height (HOMEBOT's CAM)
  const SC = 66, TOPZ = 0.80, LOW = 6.7;                      // the model's size, where its base's top is in it, and how much shorter its glass is made
  const RG = 21.3, ZB = 0, ZC = 61.6;                         // the glass: its radius, where it meets the platform and the cap
  const RP = 26.6, RF = 29.6, FZ = -10.1, RH = 15.4;          // the platform: its top's radius and its foot's, the floor below its top, its hatch
  const CEIL = 190;                                           // where the hoses hang from, out of sight
  const NODES = 22, STEP = 1 / 120;
  const V = {
    add: (a, b, k = 1) => [a[0] + b[0] * k, a[1] + b[1] * k, a[2] + b[2] * k], len: a => Math.hypot(a[0], a[1], a[2]),
    nrm: a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; }, sub: (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]]
  };
  const mul = (a, b) => { const o = new Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; };
  // what a picture is made from, and how it stands with nothing going on
  const STATE = {
    z: 0, tube: 1,              // the tube: how high off the floor; whether it's there
    bot: null,                  // the robot: {pose, z, turn, stretch, lit} or null
    zoom: 1, dx: 0, dy: 0,      // the camera: closer, and shaken (CSS px)
    vig: 1, dim: 0,             // the home's dark top and bottom (1: as Home has it); the room round the tube darkened
    ring: 0, pool: 0,           // the platform's painted ring of light brighter; the tube's light on the room
    open: 0,                    // the hatch: 0 shut, 1 its halves slid right away
    amber: 1, cyan: 1,          // its own lamps
    shaft: 0, fall: 2.4,        // the light coming up out of the floor inside it, and how fast it fades with height
    frost: 0.1, pulse: 0, pz: 0,   // the fog on the glass; a band of light passing along it, and where (0 foot, 1 top)
    flow: 0, rush: 0, motes: 0, // the bubbles: how far they have drifted, how stretched they are, how many show
    way: 0, wayA: 0,            // the light running away under the floor: how far, how bright
    word: 0, wordA: 0, wordGo: 0,   // which words stand in the glass, how bright, how far they have risen into view
    flash: 0, warm: 0,          // a burst of light; the light's colour from cyan (0) to gold (1)
    puffs: null, t: 0           // the steam: [{x, y, z, size, a, seed, age, spin}]; the time
  };

  // ---------- shaders ----------
  const H = '#version 300 es\nprecision highp float;\n';
  const CYAN = 'vec3(.16, .92, 1.)', GOLD = 'vec3(1., .74, .26)';
  // the lab as the metal and the rubber see it: a few soft lights (each blurred by how rough the surface is), worked out, no picture needed
  const LIT = `
uniform vec3 uEye; uniform float uPool; uniform float uWarm;
vec3 lamp(vec3 r, vec3 d, float sharp, float rough, vec3 c) { float k = 2. / max(rough * rough * rough * rough, 1e-4), l = sharp * k / (sharp + k); return c * exp(l * (dot(r, normalize(d)) - 1.)) * l / sharp; }
vec3 lab(vec3 r, float g) {
  vec3 c = mix(vec3(.016, .022, .034), vec3(.030, .075, .120), smoothstep(-.6, .9, r.z));
  c += lamp(r, vec3(-.55, -.62, .56), 10., g, vec3(1.02, 1.22, 1.42));           // a big cool light, high on the left
  c += lamp(r, vec3(.62, -.6, .42), 16., g, vec3(.40, .60, .76));
  c += lamp(r, vec3(.90, -.12, .34), 22., g, vec3(1.9, .86, .28));               // the two orange lamps
  c += lamp(r, vec3(-.90, -.12, .34), 22., g, vec3(1.7, .76, .25));
  c += lamp(r, vec3(-.80, .46, .22), 11., g, vec3(.10, 1.15, 1.45));             // the wall's cyan lights, round the edges
  c += lamp(r, vec3(.80, .46, .22), 11., g, vec3(.10, 1.15, 1.45));
  c += lamp(r, vec3(-.70, -.50, -.55), 12., g, vec3(.42, .10, .62));             // the violet and the blue in the floor
  c += lamp(r, vec3(.1, -.55, -.80), 6., g, vec3(.06, .24, .36));
  return c;
}
vec3 wash(vec3 n) {                                                              // the same, for a matt surface
  vec3 c = mix(vec3(.060, .075, .110), vec3(.12, .24, .33), n.z * .5 + .5);
  c += vec3(.66, .80, .94) * pow(max(dot(n, normalize(vec3(-.5, -.62, .6))), 0.), 1.2);
  c += vec3(.56, .27, .10) * pow(max(dot(n, normalize(vec3(.9, -.2, .25))), 0.), 1.8) + vec3(.40, .19, .07) * pow(max(dot(n, normalize(vec3(-.9, -.2, .25))), 0.), 1.8);
  c += vec3(.10, .03, .16) * pow(max(dot(n, normalize(vec3(-.7, -.5, -.5))), 0.), 1.5);
  return c;
}
vec3 glowc() { return mix(${CYAN}, ${GOLD}, uWarm); }
vec3 film(vec3 x) { x = max(x, 0.); x = x * (2.51 * x + .03) / (x * (2.43 * x + .59) + .14); return pow(clamp(x, 0., 1.), vec3(1. / 2.2)); }
`;
  const QUAD = H + 'in vec2 aQ; out vec2 vT; void main() { vT = aQ; gl_Position = vec4(aQ * 2. - 1., 0., 1.); }';

  // the painting, with what the tube does to the room. Two planes in it: the platform's top (z 0) and the floor (z FZ)
  const BG = H + `in vec2 vT; out vec4 o;
uniform sampler2D uPic, uRef, uBot; uniform vec2 uRes, uPicS; uniform vec3 uMap; uniform vec4 uCam; uniform float uPx;
uniform float uVig, uDim, uRing, uPool, uWarm, uRefA, uFlash, uOpen, uShaft, uStand; uniform vec2 uSh, uWay, uRim; uniform vec3 uFeet; uniform vec4 uSole[2];
vec2 plane(vec2 p, float z) { float dep = uCam.z * (${EYE}. - z) / max(p.y - uCam.y, .5); return vec2((p.x - uCam.x) * dep / uCam.z, dep - ${D}.); }   // where the line of sight through p meets height z
float under(vec2 f, vec4 s) {          // the shadow under one boot: as HOMEBOT's
  vec2 q = f - s.xy; float l = length(vec2(q.x * s.z + q.y * s.w, q.y * s.z - q.x * s.w) / vec2(7.2, 5.4));
  return .62 * (1. - smoothstep(.88, 1.3, l)) + .3 * exp(-1.7 * max(l - .9, 0.));
}
void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y), t = plane(p, 0.), w = plane(p, ${FZ});
  vec3 G = mix(${CYAN}, ${GOLD}, uWarm);
  float down = step(uCam.y + 1., p.y), rt = length(t), r = length(w), px = 1.5 * ${D}. / uCam.z;                    // px: a pixel or so, in units
  float top = down * (1. - smoothstep(${(RP - 0.4).toFixed(1)}, ${(RP + 0.4).toFixed(1)}, rt)), plat = top;
  for (int i = 1; i <= 4; i++) { float k = float(i) / 4., R = mix(${RP}, ${RF}, k); plat = max(plat, down * (1. - smoothstep(R - .3, R + .3, length(plane(p, ${FZ} * k))))); }
  float fl = smoothstep(172., 150., w.y) * down * (1. - plat);
  // the hatch: its two halves slide apart from the seam painted down its middle, under the ring of light
  float lid = top * (1. - smoothstep(${RH} - px, ${RH} + px, rt)) * step(.0005, uOpen), gap = uOpen * ${(RH + 0.4).toFixed(1)};
  float hole = lid * (1. - smoothstep(gap - px, gap + px, abs(t.x)));
  vec2 from = p; if (lid > .01) from.x -= sign(t.x) * gap * uCam.z / (t.y + ${D}.);
  vec3 c = texture(uPic, (p - uMap.xy) * uMap.z / uPicS).rgb;
  if (lid > 0.) c = mix(c, texture(uPic, (from - uMap.xy) * uMap.z / uPicS).rgb * mix(1., .55, exp(-max(abs(t.x) - gap, 0.) / 1.6) * smoothstep(0., .08, uOpen)), lid);
  // the painted ring of light
  float ringy = top * smoothstep(uRim.x - 1., uRim.x + .4, rt);
  c += (c * 1.1 + .06 * G) * ringy * smoothstep(.10, .34, c.b - c.r) * uRing;
  c = mix(c, c.bgr * vec3(1., .84, .42), ringy * uWarm * .85);
  // under the robot: its shadow and its mirror image in the polished top
  if (uStand > 0. && rt < uRim.y + 1.) {
    float sh = 1. - (1. - under(t, uSole[0])) * (1. - under(t, uSole[1])), d = max((p.y - uFeet.y) / uFeet.z, 0.), ry = 4. + .34 * d, rx = .8 + .07 * d, n = 0.; vec4 m = vec4(0.);
    for (int i = -5; i <= 5; i++) for (int j = -1; j <= 1; j++) { float a = float(i) / 5., b = float(j), g = exp(-2.2 * a * a - .9 * b * b); vec2 u = (p + vec2(b * rx + a * rx * .5, a * ry) * uFeet.z) / uRes; m += g * texture(uBot, vec2(u.x, 1. - u.y)); n += g; }
    m /= n; float k = .78 * exp(-d / 95.) * (1. - smoothstep(130., 215., d)), tp = (1. - smoothstep(uRim.y, uRim.y + .8, rt)) * (1. - hole), rg = smoothstep(uRim.x - 1.2, uRim.x + .4, rt);
    m *= k * (1. - .85 * rg) * tp; sh *= (1. - .8 * rg) * tp * uStand;
    vec4 q = vec4(m.rgb * vec3(.8, .95, 1.) + vec3(0., .035, .05) * sh * (1. - m.a), m.a + sh * (1. - m.a)); c = c * (1. - q.a) + q.rgb;
  }
  float y = p.y / uRes.y;
  float a = y < .2 ? mix(.878, .549, y / .2) : y < .42 ? mix(.549, 0., (y - .2) / .22) : y < .66 ? 0. : mix(0., .6, (y - .66) / .34);
  c = mix(c, vec3(.0235, .1333, .1686), a * uVig);
  float far = length((p - vec2(uCam.x, uCam.y + ${EYE - 47}.0 * uPx)) / uPx / vec2(34., 58.));      // how far from the tube, seen flat
  c *= 1. - uDim * smoothstep(.75, 2.6, far) * .50;
  // the tube over it: the shadow it throws, and the dark line where the glass stands
  c *= 1. - (fl * .6 + plat) * uSh.x * (1. - smoothstep(${RG} * (1. - uSh.y), ${RG} * (1. + uSh.y * 1.4), mix(r, rt, plat)));
  c *= 1. - top * uRefA * .55 * exp(-abs(rt - ${(RG + 1.2).toFixed(1)}) / 1.3);
  float lum = dot(c, vec3(.3, .55, .15));
  c += G * uPool * (fl * (lum * .62 + .022) * exp(-max(r - ${RF}, 0.) / 24.) + top * (lum * .75 + .035) * (1. - hole) * (rt < ${RG} ? 1. : exp(-(rt - ${RG}) / 3.5)));
  c += G * uPool * (1. - fl) * (1. - plat) * (lum * .62 + .010) * exp(-far * far * .55);
  // down the hatch: the shaft's far wall, rings of light going down it, and the light it is full of
  if (hole > 0.) {
    vec3 v = normalize(vec3(t.x, t.y + ${D}., -${EYE}.)); float A = dot(v.xy, v.xy), B = dot(t, v.xy), C = dot(t, t) - ${(RH * RH).toFixed(2)}, q = (-B + sqrt(max(B * B - A * C, 0.))) / A, dp = -v.z * q;
    vec3 s = vec3(.012, .030, .044) + vec3(.10, .16, .20) * exp(-dp * 1.5) + G * (exp(-pow((dp - 3.1) / .55, 2.)) * .95 + exp(-pow((dp - 6.2) / .6, 2.)) * .8) * (.25 + .75 * min(uShaft + .2, 1.));
    s += (G * .85 + .15) * uShaft * (.22 + .085 * dp) + uFlash * (G * .5 + .5) * .6;
    c = mix(c, s, hole);
  }
  c += G * lid * (1. - hole) * exp(-max(abs(t.x) - gap, 0.) / 1.1) * uShaft * .35;                                  // its light catching the halves' edges
  // the light running away under the floor, toward you: the polished tiles over it glow
  vec2 q = vec2(w.x / (8. + uWay.x * .03), (w.y + ${RF} + uWay.x) / (20. - uWay.x * .04));
  float way = exp(-dot(q, q)) * uWay.y * fl;
  c += (G * .75 + .25) * way * (lum * 2.6 + .10);
  if (uRefA > 0. && p.y > uCam.y) {                                                        // the tube in the floor's polish, softer the further down
    float d = max(p.y - uCam.y - ${(EYE - FZ).toFixed(1)} * uPx, 0.) / uPx, s = uPx * (.7 + d * .17); vec4 f = vec4(0.);
    for (int i = 0; i < 16; i++) { float a = float(i) * 2.39996, q = sqrt((float(i) + .5) / 16.) * s; f += texture(uRef, (vec2(gl_FragCoord.x, gl_FragCoord.y) + vec2(cos(a), sin(a) * 1.5) * q) / uRes); }
    f /= 16.; float k = uRefA * fl * .58 * exp(-d / 34.);
    c = c * (1. - f.a * k * .8) + f.rgb * k;
  }
  c += G * uFlash * .16 * exp(-far * far * .35);
  o = vec4(c, way * .3 + ringy * uRing * .16 + hole * (.12 + .42 * uShaft));
}`;

  // the tube's metal, in the owner's own paint
  const MVS = H + `in vec3 aP; in vec2 aU; in vec3 aN; uniform mat4 uVP; uniform vec3 uC, uS; uniform float uZ, uMir;
out vec3 vP, vN; out vec2 vU; out float vH;
void main() { vec3 p = (uC + aP * uS) * ${SC}. + vec3(0., 0., ${(TOPZ * SC - LOW).toFixed(2)}); vH = p.z; p.z += uZ; if (uMir < 0.) p.z = ${(2 * FZ).toFixed(2)} - p.z; vP = p; vN = aN * vec3(1., 1., uMir); vU = aU; gl_Position = uVP * vec4(p, 1.); }`;
  const MFS = H + `in vec3 vP, vN; in vec2 vU; in float vH; out vec4 o; uniform sampler2D uCol, uNrm, uOrm; uniform float uAmber, uCyan, uShaft, uMir;
${LIT}
void main() {
  vec3 base = texture(uCol, vU).rgb; base = clamp(mix(vec3(dot(base, vec3(.3, .55, .15))), base, 1.06) * vec3(.94, .93, 1.), 0., 1.); vec3 m = texture(uOrm, vU).rgb, N = normalize(vN);
  vec3 v = normalize(uEye - vP);
  if (uMir > 0.) {                                                                         // (its own fine relief; not in the reflection)
    vec3 t = texture(uNrm, vU).xyz * 2. - 1.; vec3 a = dFdx(vP), b = dFdy(vP); vec2 c = dFdx(vU), d = dFdy(vU);
    vec3 bp = cross(b, N), ap = cross(N, a), T = bp * c.x + ap * d.x, B = bp * c.y + ap * d.y; float k = inversesqrt(max(max(dot(T, T), dot(B, B)), 1e-20));
    N = normalize(mat3(T * k, B * k, N) * vec3(t.xy * .85, max(t.z, .3)));
  }
  if (dot(N, v) < 0.) N = normalize(N - v * dot(N, v) * 1.02);
  vec3 alb = pow(base, vec3(2.2)); float ro = clamp(m.g * .78, .16, .9), me = m.b, ao = mix(.35, 1., m.r), nv = max(dot(N, v), 0.);
  // its lamps and its glowing seal, told by their colour
  float am = smoothstep(.62, .9, base.r) * smoothstep(.18, .4, base.r - base.b), cy = smoothstep(.62, .95, base.b) * smoothstep(.18, .42, base.b - base.r);
  vec3 F = mix(vec3(.045), alb * 1.5 + .02, me); F += (max(vec3(1. - ro), F) - F) * pow(1. - nv, 5.);
  vec3 R = reflect(-v, N);
  vec3 c = alb * wash(N) * (1. - me * .35) * 1.32 * ao + lab(R, ro) * F * mix(ao, 1., .3);
  float down = max(-N.z * uMir, 0.);
  c += glowc() * (alb * 2. + .02) * uPool * (smoothstep(${ZC + 12}, ${ZC}, vH) * .18 + down * .8 * ao);   // lit by the glass it holds
  vec3 e = base * base * (am * uAmber * vec3(2.3, 1.75, 1.2)) + glowc() * (cy * uCyan * .85);
  c = film(c * 1.12) * (1. - am * min(uAmber, 1.) * .6) + e * .62;
  o = vec4(c, clamp(am * uAmber * .62 + cy * uCyan * .30, 0., 1.));
}`;

  // turned parts (the rings the glass sits in, the inside of the base and the cap) and the hoses' ends
  const TVS = H + `in vec3 aP, aN; in vec4 aC; uniform mat4 uVP; uniform float uZ; out vec3 vP, vN; out vec4 vC;
void main() { vP = aP + vec3(0., 0., uZ); vN = aN; vC = aC; gl_Position = uVP * vec4(vP, 1.); }`;
  const TFS = H + `in vec3 vP, vN; in vec4 vC; out vec4 o; uniform float uCyan, uShaft, uZ;
${LIT}
void main() {
  vec3 v = normalize(uEye - vP), N = normalize(vN); if (dot(N, v) < 0.) N = -N;
  float nv = max(dot(N, v), 0.); vec3 F = vC.rgb + (1. - vC.rgb) * pow(1. - nv, 5.) * .6;
  vec3 c = vC.rgb * wash(N) * .8 + lab(reflect(-v, N), .30) * F * 1.1;
  float gl = vC.a;
  c += glowc() * uPool * (vC.rgb + .02) * (3.2 * max(dot(N.xy, -normalize(vP.xy)), 0.) + .25);   // lit from inside the glass
  c = film(c) + glowc() * gl * (uCyan * .34 + uShaft * .45);
  o = vec4(c, gl * .55 * min(uCyan + uShaft, 1.));
}`;

  // a hose: its points in, a ribbed rubber tube out, a steel cuff with a lamp round it where it goes into the machine
  const RVS = H + `in vec2 aQ; uniform mat4 uVP; uniform vec3 uN[${NODES}]; uniform vec4 uR; out vec3 vP, vN, vT; out float vS, vW;
vec3 at(int i) { return uN[clamp(i, 0, ${NODES - 1})]; }
void main() {
  float s = aQ.x * float(${NODES - 1}); int i = int(min(floor(s), float(${NODES - 2}))); float f = s - float(i);
  vec3 a = at(i - 1), b = at(i), c = at(i + 1), d = at(i + 2);
  vec3 p = .5 * (2. * b + (c - a) * f + (2. * a - 5. * b + 4. * c - d) * f * f + (3. * b - a - 3. * c + d) * f * f * f);
  vec3 T = normalize(.5 * ((c - a) + (4. * a - 10. * b + 8. * c - 2. * d) * f + (9. * b - 3. * a - 9. * c + 3. * d) * f * f) + vec3(0., 0., 1e-5));
  vec3 X = cross(T, vec3(0., 1., 0.)); X = length(X) < .05 ? vec3(1., 0., 0.) : normalize(X); vec3 Y = cross(X, T);
  vec3 n = X * cos(aQ.y) + Y * sin(aQ.y);
  float L = aQ.x * uR.y, cuff = step(L, uR.z), rib = cos(L / uR.w * 6.2832);
  float r = uR.x * mix(1. + .055 * rib, 1.34 - .10 * smoothstep(uR.z * .55, uR.z, L), cuff);
  vP = p + n * r; vN = n; vT = T; vS = L; vW = uR.z; gl_Position = uVP * vec4(vP, 1.);
}`;
  const RFS = H + `in vec3 vP, vN, vT; in float vS, vW; out vec4 o; uniform vec4 uR; uniform float uAmber;
${LIT}
void main() {
  vec3 v = normalize(uEye - vP); float ph = vS / uR.w * 6.2832, rib = cos(ph), cuff = step(vS, vW);
  vec3 N = normalize(vN + vT * mix(sin(ph) * .62, 0., cuff)); float nv = max(dot(N, v), 0.);
  vec3 alb = mix(vec3(.010, .015, .019), vec3(.035, .062, .075), cuff); float ro = mix(.44, .30, cuff);
  vec3 F = mix(vec3(.05), vec3(.22, .34, .38), cuff); F += (1. - F) * pow(1. - nv, 5.) * .5;
  float ao = mix(.45 + .55 * smoothstep(-1., .5, rib), 1., cuff);
  vec3 c = film((alb * wash(N) * 1.6 + lab(reflect(-v, N), ro) * F * mix(vec3(.62, .92, 1.06), vec3(1.), cuff)) * ao * 1.1);
  float band = cuff * smoothstep(.30, .36, vS / vW) * (1. - smoothstep(.62, .68, vS / vW));
  c = mix(c, vec3(1., .70, .26) * (.5 + .5 * nv), band * min(uAmber, 1.)) + band * max(uAmber - 1., 0.) * vec3(.3, .18, .05);
  o = vec4(c, band * .55 * uAmber);
}`;

  // the glass
  const CVS = H + 'in vec2 aQ; uniform mat4 uVP; uniform float uZ, uMir; out vec3 vP; void main() { vP = vec3(sin(aQ.x) * ' + RG + ', -cos(aQ.x) * ' + RG + `, (mix(${ZB}., ${ZC}, aQ.y) + uZ)); if (uMir < 0.) vP.z = ${(2 * FZ).toFixed(2)} - vP.z; gl_Position = uVP * vec4(vP, 1.); }`;
  const GLC = `
uniform vec3 uEye; uniform float uZ, uWarm;
float band(float x, float a, float b, float s) { return smoothstep(a - s, a + s, x) * (1. - smoothstep(b - s, b + s, x)); }
vec3 glowc() { return mix(${CYAN}, ${GOLD}, uWarm); }
// the lab's tall lights in the glass: az is the way the reflection looks, 0 back at you, + to your right
vec3 sheen(float az) {
  return vec3(.80, .95, 1.) * (band(az, -1.95, -1.30, .07) + band(az, -1.12, -1.00, .045) * .5) + vec3(1., .80, .56) * band(az, 1.52, 1.80, .10) * .55 + vec3(.5, .9, 1.) * band(az, 2.05, 2.5, .16) * .5;
}`;
  // its far wall: only its shine, seen from inside
  const CBFS = H + `in vec3 vP; out vec4 o; uniform float uMir, uPool, uShade, uShaft, uFall, uT; uniform sampler2D uNoi;
${GLC}
void main() {
  vec2 n = normalize(vP.xy), v = normalize(uEye.xy - vP.xy); float c = abs(dot(n, v)), z = ((uMir < 0. ? ${(2 * FZ).toFixed(2)} - vP.z : vP.z) - uZ) / ${(ZC - ZB).toFixed(2)};
  float e = pow(1. - c, 2.6), ends = smoothstep(.0, .10, z) * smoothstep(1., .9, z);
  if (uMir < 0.) { float g = (.10 + e * .5) + uPool * .22 * exp(-z * 1.6); o = vec4(glowc() * g, .25 + e * .3); return; }   // (in the floor's reflection: all it needs)
  float az = 2. * asin(clamp(n.x * v.y - n.y * v.x, -1., 1.));
  float deep = sqrt(max(1. - pow(n.x * v.y - n.y * v.x, 2.) * 1.12, 0.)), beam = uShaft * deep * (exp(-max(z, 0.) * uFall) * .85 + .05) * (.72 + .5 * texture(uNoi, vec2(az * .25, z * .6 - uT * .22)).r);
  vec3 s = sheen(-az * .9) * .10 * ends + glowc() * (e * .16 + uPool * .02) + glowc() * beam * .52 + beam * beam * .20;   // (and the light standing in it, behind whatever floats there)
  o = vec4(s, e * .16 + uShade * .74 * smoothstep(0., .30, z) * smoothstep(1., .62, z) * smoothstep(1., .55, abs(az) / 3.1416));
}`;
  // its near wall: what's behind it bent, split a little into colours and tinted where the glass is thick, the lab reflected, the fog
  const CFFS = H + `in vec3 vP; out vec4 o; uniform sampler2D uScn, uBlr, uNoi, uPic; uniform vec3 uMap; uniform vec2 uPicS; uniform vec2 uRes; uniform float uPx, uFrost, uPulse, uPz, uShaft, uFall, uPool, uFlash, uT;
${GLC}
void main() {
  vec2 s = gl_FragCoord.xy / uRes, n = normalize(vP.xy), v = normalize(uEye.xy - vP.xy);
  float c = clamp(dot(n, v), 0., 1.), b = n.y * v.x - n.x * v.y, ab = abs(b), z = (vP.z - uZ) / ${(ZC - ZB).toFixed(2)};
  b = -b;
  float wall = smoothstep(.78, 1., ab), off = -.055 * b - sign(b) * (.10 * wall + .52 * wall * wall * wall);
  float k = off * ${RG} * uPx / uRes.x, sp = .035 + .10 * wall;
  vec3 col = vec3(texture(uScn, vec2(s.x + k * (1. - sp), s.y)).r, texture(uScn, vec2(s.x + k, s.y)).g, texture(uScn, vec2(s.x + k * (1. + sp), s.y)).b);
  vec2 cu = vec2(atan(n.x, -n.y) * 1.2, z * 1.7);
  float n1 = texture(uNoi, cu * .55 + vec2(uT * .006, -uT * .004)).r, n2 = texture(uNoi, cu * 2.1 + 3.7).r;
  float edge = smoothstep(.16, .0, z) * .8 + smoothstep(.90, 1., z) * .6;                  // always a breath of fog where it meets the metal
  float fr = clamp(uFrost * smoothstep(.25, .75, n1 * .7 + n2 * .3 + uFrost * .45) + edge * (.35 + .4 * n1) * (.25 + uFrost), 0., .94);
  vec3 blr = texture(uBlr, vec2(s.x + k, s.y)).rgb;
  col = mix(col, blr * .86 + vec3(.15, .20, .21) + glowc() * uPool * .05, fr);
  float thick = smoothstep(.15, .62, min(1. / max(c, .1), 7.) / 7.);
  col *= mix(mix(vec3(.90, .99, 1.), vec3(1., .86, .66), uWarm), mix(vec3(.26, .64, .74), vec3(.80, .52, .22), uWarm), thick);
  // the light standing in it, deepest where there is most of it to look through
  float deep = sqrt(max(1. - ab * ab * 1.12, 0.));
  float beam = uShaft * deep * (exp(-max(z, 0.) * uFall) * .85 + .05) * (.72 + .5 * texture(uNoi, vec2(cu.x * .4, cu.y * .35 - uT * .22)).r);
  vec3 add = glowc() * beam * .17 + vec3(1.) * beam * beam * .02 + glowc() * uPool * deep * .02;   // (this side of what's inside it; the rest of it stands behind: its far wall)
  add += (glowc() * .8 + .2) * uPulse * exp(-pow((z - uPz) / .085, 2.)) * (.30 * deep + .55 * wall + .10);
  // reflections: the lab's tall lights, the room itself, and the light the edge of a glass always catches
  float az = 2. * asin(clamp(b, -1., 1.)), fres = .04 + .96 * pow(1. - c, 5.), ends = smoothstep(.01, .13, z) * smoothstep(.995, .86, z);
  vec2 rp = vec2(uRes.x * (.5 - .62 * sin(az)), uRes.y * (1. - s.y) - 10. * uPx); vec3 room = textureLod(uPic, (rp - uMap.xy) * uMap.z / uPicS, 3.2).rgb; room *= room;
  vec3 re = sheen(az + .02 * sin(z * 5.)) * (.50 + .6 * fres) * ends * (1. - fr * .75) * (.55 + .45 * z) + room * (.30 + fres * .60) * smoothstep(.45, 1.1, abs(az));   // (not straight ahead: that is you)
  re += (glowc() * .55 + .45) * band(ab, .895, .955, .028) * (.16 + .22 * uPool) * (1. - fr * .5);
  col = col * (1. - .55 * band(ab, .965, 1.05, .016)) + re + add + (glowc() * .6 + .4) * uFlash * (.25 + .5 * deep) * exp(-max(z, 0.) * 1.4);
  o = vec4(col, clamp(dot(add, vec3(.33)) * .75 + uFlash * .5, 0., 1.));
}`;

  // the bubbles in it, the words in it, the steam round it
  const PVS = H + `in vec2 aQ; in vec4 aI; uniform mat4 uVP; uniform float uFlow, uRush, uMotes, uZ, uT; out vec2 vQ; out float vA;
void main() {
  float u = fract(aI.x + uFlow * (.55 + .9 * aI.y)), a = aI.z * 6.2832 + uT * .25 * (aI.y - .5), r = ${(RG - 3).toFixed(1)} * sqrt(aI.w);
  vec3 p = vec3(sin(a) * r + sin(uT * 1.7 + aI.x * 40.) * .35, cos(a) * r, mix(.4, ${ZC}, u) + uZ);
  float s = .28 + .62 * aI.y * aI.y; vQ = aQ; vA = step(aI.w * .5 + aI.y * .5, uMotes) * smoothstep(0., .12, u) * smoothstep(1., .85, u) * (.35 + .65 * aI.y);
  gl_Position = uVP * vec4(p + vec3(aQ.x * s, -1., aQ.y * s * (1. + uRush * 16.)), 1.);
}`;
  const PFS = H + `in vec2 vQ; in float vA; out vec4 o; uniform float uWarm, uRush, uShaft;
void main() { float d = length(vQ); if (d > 1.) discard; vec3 G = mix(${CYAN}, ${GOLD}, uWarm);
  float ball = smoothstep(1., .72, d) * (.16 + .75 * smoothstep(.35, .95, d)) + .9 * smoothstep(.34, .0, length(vQ - vec2(-.34, .38)));   // a bubble: its rim, and the light in it
  float a = mix(ball, exp(-d * d * 3.5) * .8, clamp(uRush * 2., 0., 1.)) * vA * (.45 + .4 * uShaft); o = vec4((G * .75 + .25) * a, a * .25); }`;
  const WVS = H + `in vec2 aQ; uniform mat4 uVP; uniform float uZ, uGo; uniform vec4 uBox; out vec2 vT; out float vX;
void main() { vT = aQ; float x = (aQ.x - .5) * 2.; vX = x; gl_Position = uVP * vec4(x * uBox.x, -7. + x * x * 5., uBox.y + (aQ.y - .5) * 2. * uBox.z + uZ - (1. - uGo) * 9., 1.); }`;
  const WFS = H + `in vec2 vT; in float vX; out vec4 o; uniform sampler2D uW; uniform float uA, uWarm, uT;
void main() { vec4 c = texture(uW, vT); vec3 G = mix(${CYAN}, ${GOLD}, uWarm); float g = textureLod(uW, vT, 4.2).a * smoothstep(1., .8, abs(vX)), br = .95 + .05 * sin(uT * 3.2);
  vec3 ink = min(c.rgb * 1.10, c.a) * mix(vec3(1.), G * .25 + .80, uWarm);                                          // the lettering in its own colours, lit from inside
  o = vec4((ink * br + G * (1. - c.a) * g * .42) * uA, (c.a + (1. - c.a) * g * .42) * uA); }`;
  const SVS = H + `in vec2 aQ; uniform mat4 uVP; uniform vec4 uP, uA; uniform vec3 uX, uY; out vec2 vQ; void main() { vQ = aQ; gl_Position = uVP * vec4(uP.xyz + (uX * aQ.x + uY * aQ.y) * uP.w, 1.); }`;
  const SFS = H + `in vec2 vQ; out vec4 o; uniform sampler2D uNoi; uniform vec4 uP, uA; uniform float uWarm, uPool;
void main() {
  float d = length(vQ), se = uA.y; vec2 u = vQ * .21 + vec2(se * .37, se * .71);
  float n = texture(uNoi, u + vec2(0., -uA.z * .10)).r, m = texture(uNoi, u * 2.3 + vec2(uA.z * .06, .3) + (n - .5) * .25).r;
  float f = smoothstep(1., .15, d + (n - .5) * .7) * smoothstep(.12, .75, n * .55 + m * .55), a = f * uA.x;
  vec3 c = mix(vec3(.30, .42, .46), vec3(.86, .95, .97), smoothstep(-.7, .8, vQ.y + (m - .5) * 1.2)) + mix(${CYAN}, ${GOLD}, uWarm) * uPool * .12;
  o = vec4(c * a, a * uA.w); }`;

  // the copy made smaller and softer, the bloom, and the last pass
  const DOWN = H + `in vec2 vT; out vec4 o; uniform sampler2D uS; uniform vec2 uD; uniform float uKey;
void main() { vec4 c = texture(uS, vT + uD) + texture(uS, vT - uD) + texture(uS, vT + vec2(uD.x, -uD.y)) + texture(uS, vT + vec2(-uD.x, uD.y)); c *= .25; o = uKey > .5 ? vec4(c.rgb * c.a, 1.) : vec4(c.rgb, 1.); }`;
  const UP = H + `in vec2 vT; out vec4 o; uniform sampler2D uS; uniform vec2 uD; uniform float uK;
void main() { vec3 c = texture(uS, vT).rgb * 4.; c += (texture(uS, vT + vec2(uD.x, 0.)).rgb + texture(uS, vT - vec2(uD.x, 0.)).rgb + texture(uS, vT + vec2(0., uD.y)).rgb + texture(uS, vT - vec2(0., uD.y)).rgb) * 2.;
  c += texture(uS, vT + uD).rgb + texture(uS, vT - uD).rgb + texture(uS, vT + vec2(uD.x, -uD.y)).rgb + texture(uS, vT + vec2(-uD.x, uD.y)).rgb; o = vec4(c / 16. * uK, 1.); }`;
  const LAST = H + `in vec2 vT; out vec4 o; uniform sampler2D uS, uB; uniform float uBl; uniform vec2 uRes; uniform vec4 uTint;
void main() { vec3 c = texture(uS, vT).rgb, b = texture(uB, vT).rgb * uBl; c = 1. - (1. - clamp(c, 0., 1.)) * (1. - clamp(b, 0., 1.));
  if (uTint.a > 0.) { const vec3 L = vec3(.3, .59, .11); float l = dot(c, L); vec3 k = uTint.rgb + l - dot(uTint.rgb, L); float m = min(k.r, min(k.g, k.b)), x = max(k.r, max(k.g, k.b));   // the lab you have reached tints the room (css: #pgHome.tint)
    if (m < 0.) k = l + (k - l) * l / (l - m); if (x > 1.) k = l + (k - l) * (1. - l) / (x - l); c = mix(c, k, uTint.a); }
  float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5; o = vec4(c + n * step(.0001, dot(b, vec3(1.))) / 255., 1.); }`;

  // ---------- the hoses: points on a string, with weight ----------
  // o: a(z), b(z): its two ends [place, the way it leaves] with the tube z up (no way: it hangs free there); len; r: its radius;
  // stiff: how much it resists bending; keep: how near the tube's middle it may come
  function hose(o) {
    const n = NODES, seg = o.len / (n - 1), p = new Float64Array(n * 3), q = new Float64Array(n * 3), out = new Float32Array(n * 3);
    let acc = 0;
    function ends(z) {
      for (const [f, i, d] of [[o.a, 0, 1], [o.b, n - 1, -1]]) {
        const [at, dir] = f(z);
        for (let k = 0; k < 3; k++) { const j = i * 3 + k; p[j] = at[k]; if (dir) { const m = (i + d) * 3 + k; p[m] = at[k] + dir[k] * seg; } }
      }
    }
    const pull = (i, j, want, k, less) => {
      const a = i * 3, b = j * 3, x = p[b] - p[a], y = p[b + 1] - p[a + 1], z = p[b + 2] - p[a + 2], l = Math.sqrt(x * x + y * y + z * z) || 1e-6;
      if (less && l > want) return; const f = (l - want) / l * 0.5 * k; p[a] += x * f; p[a + 1] += y * f; p[a + 2] += z * f; p[b] -= x * f; p[b + 1] -= y * f; p[b + 2] -= z * f;
    };
    let T = 0, zs = 0;
    const held = i => o.loop ? 1 : Math.max(0, 1 - i / (n * 0.45)) ** 1.5;   // how much of it goes with the tube
    function tick(z) {
      zs = z; T += STEP; const g = 330 * STEP * STEP, w = 14 * STEP * STEP * Math.sin(T * 1.3 + o.seed * 5) + 8 * STEP * STEP * Math.sin(T * 2.9 + o.seed * 11);
      for (let i = 1; i < n - 1; i++) {
        const a = i * 3;
        for (let k = 0; k < 3; k++) { const v = Math.max(-5, Math.min(5, (p[a + k] - q[a + k]) * o.keepv)); q[a + k] = p[a + k]; p[a + k] += v; }
        p[a + 2] -= g; p[a] += w;
      }
      ends(z);
      for (let it = 0; it < (o.its || 14); it++) {
        for (let i = 0; i < n - 1; i++) pull(i, i + 1, seg, 1);
        for (let i = 0; i < n - 2; i++) pull(i, i + 2, seg * 1.97, o.stiff, true);
        if (o.keep) for (let i = 2; i < n - 2; i++) {      // it lies against the machine, never through it
          const a = i * 3, r = o.keep(p[a + 2] - z) + o.r, l = Math.hypot(p[a], p[a + 1]) || 1e-6; if (l < r) { p[a] *= r / l; p[a + 1] *= r / l; }
        }
        ends(z);
      }
    }
    return {
      r: o.r, len: o.len, cuff: o.cuff, p,
      reset(z) { const a = o.a(z)[0], b = o.b(z)[0]; for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) { const u = i / (n - 1); p[i * 3 + k] = q[i * 3 + k] = a[k] + (b[k] - a[k]) * u - (k === 2 ? Math.sin(u * Math.PI) * o.len * 0.2 : 0); } for (let i = 0; i < 260; i++) tick(z); for (let i = 0; i < p.length; i++) q[i] = p[i]; acc = 0; },
      step(dt, z0, z1) { acc += Math.min(dt, 0.1); const m = Math.floor(acc / STEP); for (let i = 1; i <= m; i++) tick(z0 + (z1 - z0) * i / m); acc -= m * STEP; },
      out(z) { for (let i = 0; i < n; i++) { const k = i * 3; out[k] = p[k]; out[k + 1] = p[k + 1]; out[k + 2] = p[k + 2] + (z - zs) * held(i); } return out; }   // (the tube can be a step further on than the rope: its ends stay on it)
    };
  }
  function hang(M) {                                          // all of them, from where the model had its own (js/tube-model.js: hoses)
    const up = m => [m[0] * SC, m[1] * SC, (m[2] + TOPZ) * SC - LOW], list = [];
    const prof = z => z < 60 ? RG + 1 : z < 80 ? 28 : z < 82.4 ? 23 : 12.7;   // how wide the tube is at this height
    for (const s of [-1, 1]) {
      const c = M.hoses['collar' + (s > 0 ? 'R' : 'L')], at = up(c.at), ax = V.nrm(c.axis), l = M.hoses['loop' + (s > 0 ? 'R' : 'L')];
      // a pair out of each collar: one nearly taut, one with slack to swing
      [[-1.55, 1.04, 30, 14, 2.05, 0], [1.55, 1.62, 33, -6, 1.75, 1]].forEach(([dx, slack, cx, cy, r, i]) => {
        const a = V.add(at, [dx * ax[2] * s, i ? -1 : 1, -dx * ax[0]]), b = [s * cx, cy, CEIL], len = V.len(V.sub(b, a)) * slack;
        list.push(hose({a: z => [[a[0], a[1], a[2] + z], ax], b: () => [b, null], len, r, stiff: 0.22, keepv: 0.990, keep: prof, seed: i + s * 0.3, cuff: 3.4}));
      });
      const f = up(l.from), t = up(l.to), out = V.nrm([s * 0.85, -0.4, -0.12]);   // a loop from the dome round to its back
      list.push(hose({a: z => [[f[0], f[1] + 0.6, f[2] + z], out], b: z => [[t[0], t[1], t[2] + z], V.nrm([s * 0.75, 0.5, 0.1])], len: 36, r: 1.45, stiff: 0.12, its: 26, loop: true, keepv: 0.965, keep: z => z > 72 && z < 110 ? 12.3 : 0, seed: 3 + s, cuff: 2}));
    }
    // the one that holds it up, out of the top of the dome
    list.push(hose({a: z => [[0, 0, 108.6 + z], [0, 0, 1]], b: () => [[4, 16, CEIL], null], len: 87, r: 3.1, stiff: 0.3, keepv: 0.990, seed: 9, cuff: 5}));
    return list;
  }

  // ---------- the machinery ----------
  let cv = null, gl = null, G = null, R = null, hoses = null, zAt = 0, mounted = false, job = null, dead = false, err = null, scale = 2, slow = 0, frames = 0, tint = [0, 0, 0, 0];
  const possible = () => typeof WebGL2RenderingContext !== 'undefined' && typeof DecompressionStream !== 'undefined' && typeof LUMENBOT !== 'undefined' && !!window.LFRig && !!window.LFAvatar && !dead;
  const script = src => window.LFTubeModel ? Promise.resolve() : new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('tube: ' + src)); document.head.appendChild(s); });
  const picture = src => { const im = new Image(); im.src = src; return im.decode().then(() => im); };
  const inflate = async b => new Response(new Blob([Uint8Array.from(atob(b), c => c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer();

  function prog(vs, fs) {
    const p = gl.createProgram(), S = [];
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s); S.push(s); }
    gl.linkProgram(p); return {p, S, u: {}, a: {}};
  }
  function check(P) {                                         // (asked only once all are on their way, so the driver compiles them side by side)
    if (!gl.getProgramParameter(P.p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error('tube: ' + P.S.map(s => gl.getShaderInfoLog(s)).join(' ') + gl.getProgramInfoLog(P.p));
    for (let i = gl.getProgramParameter(P.p, gl.ACTIVE_UNIFORMS) - 1; i >= 0; i--) { const n = gl.getActiveUniform(P.p, i).name.replace('[0]', ''); P.u[n] = gl.getUniformLocation(P.p, n); }
    for (let i = gl.getProgramParameter(P.p, gl.ACTIVE_ATTRIBUTES) - 1; i >= 0; i--) { const n = gl.getActiveAttrib(P.p, i).name; P.a[n] = gl.getAttribLocation(P.p, n); }
  }
  function tex(src, o = {}) {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, !!o.flip); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !!o.pre);
    if (src.data) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, src.w, src.h, 0, gl.RGBA, gl.UNSIGNED_BYTE, src.data); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, src);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    if (o.mip !== false) gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, o.mip !== false ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    const w = o.wrap ? gl.REPEAT : gl.CLAMP_TO_EDGE; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, w);
    return t;
  }
  const buf = (data, kind) => { const b = gl.createBuffer(); gl.bindBuffer(kind || gl.ARRAY_BUFFER, b); gl.bufferData(kind || gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); return b; };
  // a vertex array: at: {name: [buffer, size, type, normalized, stride, offset, divisor]}
  function vao(P, at, idx) {
    const v = gl.createVertexArray(); gl.bindVertexArray(v);
    for (const n in at) { const l = P.a[n]; if (l == null || l < 0) continue; const [b, size, type, norm, stride, off, div] = at[n]; gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, type, !!norm, stride || 0, off || 0); if (div) gl.vertexAttribDivisor(l, div); }
    if (idx) gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idx);
    gl.bindVertexArray(null); return v;
  }
  function grid(nx, ny, f) {                                  // a sheet of nx × ny cells: f(u, v) its corner's numbers
    const a = [], ix = []; for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) a.push(...f(i / nx, j / ny));
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) { const k = j * (nx + 1) + i; ix.push(k, k + 1, k + nx + 1, k + 1, k + nx + 2, k + nx + 1); }
    return {v: buf(new Float32Array(a)), i: buf(new Uint16Array(ix), gl.ELEMENT_ARRAY_BUFFER), n: ix.length};
  }
  // noise for the fog and the steam: four sizes of soft blotches, tiling
  function noise() {
    const n = 256, d = new Uint8Array(n * n * 4); let s = 9; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647, L = [];
    for (const c of [8, 16, 32, 64]) L.push([c, Float32Array.from({length: c * c}, rnd)]);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      let v = 0, a = 0.5;
      for (const [c, g] of L) { const fx = x / n * c, fy = y / n * c, i = fx | 0, j = fy | 0; let u = fx - i, w = fy - j; u = u * u * (3 - 2 * u); w = w * w * (3 - 2 * w); const A = g[j % c * c + i % c], B = g[j % c * c + (i + 1) % c], C = g[(j + 1) % c * c + i % c], E = g[(j + 1) % c * c + (i + 1) % c]; v += a * (A + (B - A) * u + (C - A) * w + (A - B - C + E) * u * w); a *= 0.5; }
      const k = (y * n + x) * 4; d[k] = d[k + 1] = d[k + 2] = Math.max(0, Math.min(255, (v / 0.9375 - 0.5) * 1.5 * 255 + 127)); d[k + 3] = 255;
    }
    return {data: d, w: n, h: n};
  }
  // the words that stand in the glass, in the game's own lettering: one picture each, drawn once
  const WORDS = [['Searching', 'for', 'opponent'], ['Opponent', 'found!']];
  async function words(lines) {
    const W = 768, Hh = 768, c = document.createElement('canvas'); c.width = W; c.height = Hh; const g = c.getContext('2d');
    const fam = getComputedStyle(document.documentElement).getPropertyValue('--spray') || "'Drip','Knewave',sans-serif", face = px => `400 ${px}px ${fam}`;
    try { await document.fonts.load(face(60), 'Searching for opponent found!'); } catch (e) {}
    g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillStyle = '#fff'; g.lineJoin = 'round';
    let px = 200; g.font = face(px); const wide = Math.max(...lines.map(l => g.measureText(l.toUpperCase()).width)); px *= W * 0.9 / wide; px = Math.min(px, 225); g.font = face(px);
    const gap = px * 1.06; lines.forEach((l, i) => { const y = Hh / 2 + (i - (lines.length - 1) / 2) * gap; g.fillText(l.toUpperCase(), W / 2, y); });
    return c;
  }

  async function build() {
    cv = document.createElement('canvas'); cv.id = 'fightTube'; cv.setAttribute('aria-hidden', 'true');
    gl = cv.getContext('webgl2', {alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance'});
    const who = gl && gl.getExtension('WEBGL_debug_renderer_info'), soft = who && /swiftshader|llvmpipe|software|basic render/i.test(gl.getParameter(who.UNMASKED_RENDERER_WEBGL));   // (no graphics chip at work: a second a picture, so not at all)
    if (!gl || soft) {                                        // (nothing of it is kept)
      dead = true; const why = gl ? 'tube: no graphics chip' : 'tube: no WebGL2', x = gl && gl.getExtension('WEBGL_lose_context');
      cv.width = cv.height = 1; if (x) x.loseContext(); gl = cv = null; throw new Error(why);
    }
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); R = null; G = null; job = null; mounted = false; cv.remove(); });   // (the phone took the graphics back: js/ui/launch.js sees it is off the page)
    await script('js/tube-model.js?v=1');
    const M = window.LFTubeModel, LB = LUMENBOT;
    const [mesh, bot, col, nrm, orm, home, mc] = await Promise.all([inflate(M.mesh), inflate(LB.mesh), picture(M.col), picture(M.nrm), picture(M.orm), picture(HOMEPIC), picture(LB.mc)]);
    const said = []; for (const w of WORDS) said.push(await words(w));
    // (the robot's look is the avatar's, js/avatar.js, in Home's light as HOMEBOT has it, with the light from under it; below the platform's top it is seen only through the open hatch)
    const BV = `attribute vec3 aP; attribute vec3 aN; attribute vec2 aM; attribute float aO; attribute vec2 aU; uniform mat4 uV, uPr, uMo; uniform vec3 uQc, uQh; varying vec3 vN; varying vec2 vM; varying float vO; varying vec2 vU; varying vec3 vW; uniform float uUp;
${LFRig.SKIN}
void main() { vec3 p = uQc + aP * uQh, n = aN; lfSkin(p, n); vM = aM; vO = aO; vU = aU * 1.27; vN = (uV * uMo * vec4(n, 0.0)).xyz; vec4 w = uMo * vec4(p, 1.0); vW = w.xyz; w.z *= uUp; gl_Position = uPr * uV * w; }`;
    const BF = LFAvatar.FS.replace('precision mediump float;', 'precision highp float;').replace('uniform float uFlash;', 'uniform float uFlash; uniform float uOpen, uUp, uShade, uVig; uniform vec3 uUnd; varying vec3 vW;').replace('vec3 n = normalize(vN);', `if (vW.z < 0.0) { vec2 q = vec2(0.0, -${D}.0) + (vW.xy + vec2(0.0, ${D}.0)) * ${EYE}.0 / (${EYE}.0 - vW.z); if (length(q) > ${RH} || abs(q.x) > uOpen * ${RH + 0.4}) discard; } vec3 n = normalize(vN);`)
      .replace('gl_FragColor = vec4(mix(c, vec3(1.0), uFlash), 1.0);', 'c *= mix(vec3(1.0), vec3(0.92, 0.97, 1.0), pl); c += vec3(0.0, 0.34, 0.46) * clamp(0.42 - 0.75 * n.y, 0.0, 1.0) * exp(-max(vW.z, 0.0) / 7.5) * (1.0 - g) * mix(0.5, 1.0, vO); float und = pow(clamp(0.45 - n.y * 0.75, 0.0, 1.0), 2.2); c += uUnd * und * (0.35 + 0.65 * dot(c, vec3(0.33))) * (1.0 - 0.5 * g); if (uUp > 0.0) { float y = gl_FragCoord.y * uShade; c = mix(c, vec3(.0235, .1333, .1686), uVig * clamp((y - .58) / .22, 0.0, 1.0) * .549); } gl_FragColor = vec4(mix(c, vec3(1.0), uFlash), uUp < 0.0 ? 1.0 : 0.10 * und * length(uUnd) + uFlash * 0.4);');
    const P = {bg: prog(QUAD, BG), metal: prog(MVS, MFS), turned: prog(TVS, TFS), hose: prog(RVS, RFS), back: prog(CVS, CBFS), glass: prog(CVS, CFFS), mote: prog(PVS, PFS), word: prog(WVS, WFS), puff: prog(SVS, SFS), down: prog(QUAD, DOWN), up: prog(QUAD, UP), last: prog(QUAD, LAST), bot: prog(BV, BF)};
    for (const k in P) check(P[k]);
    const q = buf(new Float32Array([0, 0, 1, 0, 0, 1, 1, 1])), q2 = buf(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]));
    // the metal
    const n = M.meta.verts, t = M.meta.tris, mb = buf(mesh); let o = 0; const take = l => (o += l) - l, oP = take(n * 6), oU = take(n * 4), oI = take(t * 6), oN = take(n * 3);
    const mi = buf(new Uint16Array(mesh.slice(oI, oI + t * 6)), gl.ELEMENT_ARRAY_BUFFER);
    const metal = {v: vao(P.metal, {aP: [mb, 3, gl.SHORT, true, 0, oP], aU: [mb, 2, gl.UNSIGNED_SHORT, true, 0, oU], aN: [mb, 3, gl.BYTE, true, 0, oN]}, mi), n: t * 3};
    // the turned parts: [radius, height] profiles spun round, each with its colour and how much of it glows
    const tv = [], ti = [], STEEL = [0.060, 0.078, 0.105], DARK = [0.025, 0.04, 0.055], N = 72;
    const spin = (pts, c, glow = () => 0) => {
      for (let i = 0; i + 1 < pts.length; i++) {
        const [r0, z0] = pts[i], [r1, z1] = pts[i + 1], l = Math.hypot(r1 - r0, z1 - z0) || 1, nr = (z1 - z0) / l, nz = -(r1 - r0) / l, b = tv.length / 10;
        for (let k = 0; k <= N; k++) { const a = k / N * 2 * Math.PI, s = Math.sin(a), e = -Math.cos(a); for (const [r, z, w] of [[r0, z0, i], [r1, z1, i + 1]]) tv.push(s * r, e * r, z, s * nr, e * nr, nz, ...c, glow(w / (pts.length - 1))); }
        for (let k = 0; k < N; k++) { const j = b + k * 2; ti.push(j, j + 1, j + 2, j + 1, j + 3, j + 2); }
      }
    };
    const round = (R0, z, w, h) => Array.from({length: 11}, (_, i) => { const a = i / 10 * 2 * Math.PI; return [R0 + Math.cos(a) * w, z + Math.sin(a) * h]; });
    spin([[RG - 1.0, 2.0], [RG - 1.0, 0.3], [RG - 0.6, 0], [RG + 1.5, 0], [RG + 1.9, 0.4], [RG + 1.9, 1.9], [RG + 1.4, 2.5], [RG + 0.1, 2.7]], STEEL);   // the ring at the foot of the glass,
    spin([[RG - 1.05, 0.55], [RG - 1.15, 1.1], [RG - 1.05, 1.65]], DARK, () => 1);                               // a line of light inside it
    spin(round(RG + 0.2, ZC + 0.1, 1.35, 1.1), STEEL);                                                            // and the one at its head
    spin([[RG + 1, ZC + 0.8], [RG - 3, ZC + 2.8], [RG - 5.5, ZC + 2.8], [RG - 8.8, ZC + 3.7], [0.01, ZC + 3.7]], DARK, u => u > 0.2 && u < 0.6 ? 1 : 0);          // up inside the cap
    const tb = buf(new Float32Array(tv)), turned = {v: vao(P.turned, {aP: [tb, 3, gl.FLOAT, 0, 40, 0], aN: [tb, 3, gl.FLOAT, 0, 40, 12], aC: [tb, 4, gl.FLOAT, 0, 40, 24]}, buf(new Uint16Array(ti), gl.ELEMENT_ARRAY_BUFFER)), n: ti.length};
    const cyl = grid(72, 1, (u, v) => [u * 2 * Math.PI, v]), rope = grid(300, 11, (u, v) => [u, v * 2 * Math.PI]), sheet = grid(16, 1, (u, v) => [u, v]);
    const seeds = []; let sd = 5; const rnd = () => (sd = sd * 16807 % 2147483647) / 2147483647; for (let i = 0; i < 90; i++) seeds.push(rnd(), rnd(), rnd(), rnd()); const sb = buf(new Float32Array(seeds));
    const F2 = b => ({aQ: [b, 2, gl.FLOAT]});
    // the robot
    const BM = LB.meta, bn = BM.verts, bt = BM.tris; o = 0; const bo = {pos: take(bn * 6), idx: take(bt * 6), nrm: take(bn * 3), mat: take(bn * 2), ao: take(bn), uv: take(bn * 2), bone: take(bn * 4), w: take(bn * 4)}, bb = buf(bot);
    const robot = {v: vao(P.bot, {aP: [bb, 3, gl.SHORT, true, 0, bo.pos], aN: [bb, 3, gl.BYTE, true, 0, bo.nrm], aM: [bb, 2, gl.UNSIGNED_BYTE, true, 0, bo.mat], aO: [bb, 1, gl.UNSIGNED_BYTE, true, 0, bo.ao], aB: [bb, 4, gl.UNSIGNED_BYTE, false, 0, bo.bone], aW: [bb, 4, gl.UNSIGNED_BYTE, true, 0, bo.w], aU: [bb, 2, gl.BYTE, true, 0, bo.uv]}, buf(new Uint16Array(bot.slice(bo.idx, bo.idx + bt * 6)), gl.ELEMENT_ARRAY_BUFFER)), n: bt * 3, M: BM};
    const T = {pic: tex(home), col: tex(col, {flip: true}), nrm: tex(nrm, {flip: true}), orm: tex(orm, {flip: true}), mc: tex(mc, {mip: false}), noi: tex(noise(), {wrap: true}), say: said.map(s => tex(s, {flip: true, pre: true}))};
    for (const s of said) s.width = s.height = 1;
    const VA = {};
    for (const k of ['bg', 'down', 'up', 'last']) VA[k] = vao(P[k], F2(q));
    VA.puff = vao(P.puff, F2(q2)); VA.back = vao(P.back, F2(cyl.v), cyl.i); VA.glass = vao(P.glass, F2(cyl.v), cyl.i); VA.hose = vao(P.hose, F2(rope.v), rope.i); VA.word = vao(P.word, F2(sheet.v), sheet.i);
    VA.mote = vao(P.mote, {aQ: [q2, 2, gl.FLOAT], aI: [sb, 4, gl.FLOAT, 0, 0, 0, 1]});
    G = {P, T, VA, metal, turned, robot, n: {cyl: cyl.n, rope: rope.n, sheet: sheet.n, motes: seeds.length / 4}, pic: [home.naturalWidth, home.naturalHeight], samples: Math.min(4, gl.getParameter(gl.MAX_SAMPLES))};
    hoses = hang(M);
    window.LFTubeModel = {meta: M.meta, hoses: M.hoses, used: true};   // (its pictures are on the GPU now: let the text go)
    await new Promise(r => setTimeout(r, 30)); reset(126);              // (its hoses at rest up there, where it waits)
    await new Promise(r => setTimeout(r, 30));
    if (!mounted) { mounted = true; draw({bot: {pose: LFAnim.sample('idle', 0), z: 0, turn: 0}, wordA: 1, motes: 1, puffs: [{x: 0, y: 0, z: 9, size: 9, a: 1, seed: 1, age: 1, spin: 1}]}, true); mounted = false; drop(); cv.width = cv.height = 1; gl.flush(); }   // a first picture, tiny and unseen: the driver has made everything it needs before FIGHT is pressed
    return true;
  }
  function prepare() {
    if (G && !gl.isContextLost()) return Promise.resolve(true);
    if (!possible()) return Promise.resolve(false);
    if (window.LFTubeModel && window.LFTubeModel.used) { window.LFTubeModel = null; document.querySelectorAll('script[src^="js/tube-model.js"]').forEach(s => s.remove()); }
    if (!job) job = build().catch(e => { err = e; G = null; job = null; console.warn(e.message || e); return false; });
    return job;
  }

  // ---------- its buffers, only while it is on the page ----------
  function targets(w, h) {
    if (R && R.w === w && R.h === h) return;
    drop();
    const T = (W, Hh, lin = true) => { const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.RGBA8, W, Hh); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, lin ? gl.LINEAR : gl.NEAREST); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0); return {t, f, w: W, h: Hh}; };
    const rb = (fmt, W, Hh, s) => { const b = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, b); if (s) gl.renderbufferStorageMultisample(gl.RENDERBUFFER, s, fmt, W, Hh); else gl.renderbufferStorage(gl.RENDERBUFFER, fmt, W, Hh); return b; };
    const ms = gl.createFramebuffer(), c = rb(gl.RGBA8, w, h, G.samples), d = rb(gl.DEPTH_COMPONENT24, w, h, G.samples);
    gl.bindFramebuffer(gl.FRAMEBUFFER, ms); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, c); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, d);
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE && !gl.isContextLost()) throw new Error('tube: its buffers were refused');
    const q = (k, m = 4) => [Math.max(m, Math.round(w / k)), Math.max(m, Math.round(h / k))];
    const ref = T(...q(4)), rd = rb(gl.DEPTH_COMPONENT16, ref.w, ref.h); gl.bindFramebuffer(gl.FRAMEBUFFER, ref.f); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, rd);
    const bot = T(...q(2)), bd = rb(gl.DEPTH_COMPONENT16, bot.w, bot.h); gl.bindFramebuffer(gl.FRAMEBUFFER, bot.f); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, bd);
    R = {w, h, ms, rbs: [c, d, rd, bd], one: T(w, h), ref, bot, soft: [T(...q(4)), T(...q(8)), T(...q(16))], bloom: [T(...q(4)), T(...q(8)), T(...q(16)), T(...q(32))]};
  }
  function drop() {
    if (!R) return;
    for (const b of R.rbs) gl.deleteRenderbuffer(b); gl.deleteFramebuffer(R.ms);
    for (const t of [R.one, R.ref, R.bot, ...R.soft, ...R.bloom]) { gl.deleteTexture(t.t); gl.deleteFramebuffer(t.f); }
    R = null;
  }
  function mount(host, before) {
    if (!G || gl.isContextLost()) return false;
    const h = /^#([0-9a-f]{6})$/i.exec(getComputedStyle(host).getPropertyValue('--lt').trim()), n = h ? parseInt(h[1], 16) : 0;
    tint = h && host.classList.contains('tint') ? [(n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255, 0.38] : [0, 0, 0, 0];
    clearInterval(going); going = 0; cv.id = 'fightTube'; cv.style.cssText = '';
    host.insertBefore(cv, before || null); mounted = true; slow = 0; return true;
  }
  // Safari lets the last picture shown go only once a new one is: so the canvas, one clear pixel now, stays on the page a few frames more
  let going = 0;
  function unmount() {
    if (!mounted) return; mounted = false;
    if (!gl || gl.isContextLost()) return cv.remove();
    const clear = () => { if (gl.isContextLost()) return; gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.clearColor(0, 0, 0, 1); gl.clear(gl.COLOR_BUFFER_BIT); gl.flush(); };
    drop(); cv.width = cv.height = 1; clear();
    cv.removeAttribute('id'); cv.className = ''; cv.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;opacity:.01;pointer-events:none'; document.body.appendChild(cv);
    let n = 0; clearInterval(going); going = setInterval(() => { clear(); if (++n < 4) return; clearInterval(going); going = 0; cv.remove(); }, 40);
  }
  function reset(z) { zAt = z; if (hoses) for (const h of hoses) h.reset(z); }
  function step(dt, z) { if (hoses) for (const h of hoses) h.step(dt, zAt, z); zAt = z; }

  // ---------- a picture ----------
  let cur = null;
  function use(P) { gl.useProgram(P.p); cur = P.u; }
  const f1 = (n, v) => { if (cur[n]) gl.uniform1f(cur[n], v); }, f2 = (n, x, y) => { if (cur[n]) gl.uniform2f(cur[n], x, y); }, f3 = (n, x, y, z) => { if (cur[n]) gl.uniform3f(cur[n], x, y, z); }, f4 = (n, x, y, z, w) => { if (cur[n]) gl.uniform4f(cur[n], x, y, z, w); }, m4 = (n, m) => { if (cur[n]) gl.uniformMatrix4fv(cur[n], false, m); };
  const tx = (n, t, i) => { if (cur[n]) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(cur[n], i); } };
  const quad = (P, to, set) => { gl.bindFramebuffer(gl.FRAMEBUFFER, to ? to.f : null); gl.viewport(0, 0, to ? to.w : cv.width, to ? to.h : cv.height); use(G.P[P]); gl.bindVertexArray(G.VA[P]); set(); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };
  const suit = () => window.LFProgress && LFProgress.pro ? LFAvatar.suit(LFProgress.pro.skin) : null;

  function draw(st, tiny) {
    const geo = HOMEBOT.geo(); if (!mounted || !G || !geo || gl.isContextLost()) return false;
    const S = Object.assign({}, STATE, st);
    const dpr = tiny ? 0.2 : Math.min(devicePixelRatio || 1, scale), w = Math.max(2, Math.round(geo.W * dpr)), h = Math.max(2, Math.round(geo.H * dpr));
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    targets(w, h);
    // the camera: the painting's own, closer by zoom about the tube's middle, and shaken
    const cx = w / 2, cy = h * 0.42, Z = S.zoom, X = v => (v * dpr - cx) * Z + cx + S.dx * dpr, Y = v => (v * dpr - cy) * Z + cy + S.dy * dpr;
    const px = geo.k * geo.s * dpr * Z, u0 = X(geo.ox + geo.feet[0] * geo.s), feet = Y(geo.oy + geo.feet[1] * geo.s), v0 = feet - px * EYE, kD = px * D;
    const nr = 60, fr = 520, l = -u0 / kD * nr, r = (w - u0) / kD * nr, t = v0 / kD * nr, b = (v0 - h) / kD * nr;
    const pr = [2 * nr / (r - l), 0, 0, 0, 0, 2 * nr / (t - b), 0, 0, (r + l) / (r - l), (t + b) / (t - b), -(fr + nr) / (fr - nr), -1, 0, 0, -2 * fr * nr / (fr - nr), 0];
    const vw = [1, 0, 0, 0, 0, 0, -1, 0, 0, 1, 0, 0, 0, -EYE, -D, 1], vp = mul(pr, vw), T = G.T, P = G.P;
    const lit = () => { f3('uEye', 0, -D, EYE); f1('uPool', S.pool); f1('uWarm', S.warm); m4('uVP', vp); f1('uZ', S.z); f1('uMir', 1); f1('uCyan', S.cyan); f1('uAmber', S.amber); f1('uShaft', S.shaft); f1('uT', S.t); };
    const metal = mir => { use(P.metal); lit(); f1('uMir', mir); const c = window.LFTubeModel.meta; f3('uC', ...c.c); f3('uS', ...c.h); tx('uCol', T.col, 0); tx('uNrm', T.nrm, 1); tx('uOrm', T.orm, 2); gl.bindVertexArray(G.metal.v); gl.drawElements(gl.TRIANGLES, G.metal.n, gl.UNSIGNED_SHORT, 0); };
    const robot = up => {              // (up -1: its mirror image in the platform)
      const o = S.bot, c = Math.cos(o.turn), s = Math.sin(o.turn), k = o.stretch || 1, j = 1 / Math.sqrt(k), U = G.robot, su = suit();
      gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK); gl.frontFace(up < 0 ? gl.CW : gl.CCW);
      use(P.bot); m4('uV', vw); m4('uPr', pr); m4('uMo', [c * j, s * j, 0, 0, -s * j, c * j, 0, 0, 0, 0, k, 0, 0, 0, o.z + (o.up || 0) * (1 - k), 1]); f3('uQc', ...U.M.q.c); f3('uQh', ...U.M.q.h); tx('uMc', T.mc, 0);
      f1('uGlow', o.pose.glow == null ? 0.1 : o.pose.glow); f3('uTint', 0, 0, 0); f1('uTa', 0); f1('uFlash', o.flash || 0); f1('uUp', up); f1('uOpen', S.open); f1('uShade', 1 / h); f1('uVig', S.vig);
      const G3 = S.warm ? [1, 0.74, 0.26] : [0.16, 0.92, 1], e = (o.lit || 0); f3('uRim', G3[0] * e * 0.45, G3[1] * e * 0.45, G3[2] * e * 0.45); f3('uUnd', G3[0] * e * 0.62, G3[1] * e * 0.62, G3[2] * e * 0.62);
      const uc = su ? su.col : [1, 1, 1]; f3('uSuit', ...uc); f1('uSa', su ? 1 : 0); f1('uFin', su ? su.fin : 0);
      gl.uniform4fv(cur.uB, LFRig.bones(o.pose)); gl.bindVertexArray(U.v); gl.drawElements(gl.TRIANGLES, U.n, gl.UNSIGNED_SHORT, 0); gl.frontFace(gl.CCW); gl.disable(gl.CULL_FACE);
    };
    const map = [X(geo.ox), Y(geo.oy), 1 / (geo.s * dpr * Z)];
    const stand = S.bot && S.bot.z < 40 && S.bot.z > -3 ? 1 : 0;        // it is over the platform: seen in it
    const near = S.tube ? Math.max(0, 1 - S.z / 60) : 0;

    gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE); gl.depthMask(true); gl.depthFunc(gl.LEQUAL);
    if (stand) { gl.bindFramebuffer(gl.FRAMEBUFFER, R.bot.f); gl.viewport(0, 0, R.bot.w, R.bot.h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); robot(-1); }
    if (near > 0) {                    // the tube upside down, for the floor
      gl.bindFramebuffer(gl.FRAMEBUFFER, R.ref.f); gl.viewport(0, 0, R.ref.w, R.ref.h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.enable(gl.DEPTH_TEST); gl.colorMask(true, true, true, false); metal(-1); gl.colorMask(false, false, false, true);
      gl.colorMask(true, true, true, true); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); use(P.back); lit(); f1('uMir', -1); gl.depthMask(false); gl.bindVertexArray(G.VA.back); gl.drawElements(gl.TRIANGLES, G.n.cyl, gl.UNSIGNED_SHORT, 0); gl.depthMask(true); gl.disable(gl.BLEND);
    }

    // the room
    gl.bindFramebuffer(gl.FRAMEBUFFER, R.ms); gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.disable(gl.DEPTH_TEST);
    use(P.bg); gl.bindVertexArray(G.VA.bg); tx('uPic', T.pic, 0); tx('uRef', R.ref.t, 1); tx('uBot', R.bot.t, 2); f2('uRes', w, h); f2('uPicS', ...G.pic); f3('uMap', ...map); f4('uCam', u0, v0, kD, EYE); f1('uPx', px);
    f1('uVig', S.vig); f1('uDim', S.dim); f1('uRing', S.ring); f1('uPool', S.pool); f1('uWarm', S.warm); f1('uRefA', near * near); f1('uFlash', S.flash); f2('uSh', S.tube ? (0.42 - 0.20 * near) * Math.max(0, 1 - S.z / 130) : 0, 0.06 + Math.min(0.9, S.z / 90)); f2('uWay', S.way, S.wayA);
    f1('uOpen', S.open); f1('uShaft', S.shaft); f2('uRim', ...geo.ring); f3('uFeet', X(geo.ox + geo.feet[0] * geo.s), feet, geo.s * dpr * Z); f1('uStand', stand ? Math.max(0, 1 - S.bot.z / 7) : 0);
    if (stand) { const e = S.bot.turn, c = Math.cos(e), s = Math.sin(e); gl.uniform4fv(cur.uSole, geo.soles.flatMap(([x, y, a]) => [x * c - y * s, x * s + y * c, Math.cos(a + e), Math.sin(a + e)])); }
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
    gl.enable(gl.DEPTH_TEST);

    if (S.tube) {                      // the far side of it
      use(P.turned); lit(); gl.bindVertexArray(G.turned.v); gl.drawElements(gl.TRIANGLES, G.turned.n, gl.UNSIGNED_SHORT, 0);
      gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.ONE, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE); gl.depthMask(false); gl.enable(gl.CULL_FACE); gl.cullFace(gl.FRONT);
      use(P.back); lit(); f1('uShade', S.wordA); f1('uFall', S.fall); tx('uNoi', T.noi, 0); gl.bindVertexArray(G.VA.back); gl.drawElements(gl.TRIANGLES, G.n.cyl, gl.UNSIGNED_SHORT, 0); gl.depthMask(true); gl.disable(gl.BLEND);
    }
    if (S.bot) {                       // the robot
      robot(1);
    }
    gl.disable(gl.CULL_FACE);
    if (S.tube) {
      metal(1);
      use(P.hose); lit(); gl.bindVertexArray(G.VA.hose);
      for (const q of hoses) { gl.uniform3fv(cur.uN, q.out(S.z)); f4('uR', q.r, q.len, q.cuff, q.r * 0.62 + 0.28); gl.drawElements(gl.TRIANGLES, G.n.rope, gl.UNSIGNED_SHORT, 0); }
      gl.enable(gl.BLEND); gl.depthMask(false);
      if (S.wordA > 0.003) {           // the words, inside the glass
        gl.blendColor(0, 0, 0, 0.42); gl.blendFuncSeparate(gl.ONE, gl.ONE_MINUS_SRC_ALPHA, gl.CONSTANT_ALPHA, gl.ONE); use(P.word); lit(); tx('uW', T.say[S.word] || T.say[0], 0); f1('uA', S.wordA); f1('uGo', S.wordGo); f4('uBox', 20, 35 + Math.sin(S.t * 1.5) * 0.5, 18.4, 0); gl.bindVertexArray(G.VA.word); gl.drawElements(gl.TRIANGLES, G.n.sheet, gl.UNSIGNED_SHORT, 0);
      }
      if (S.motes > 0.01) { gl.blendFunc(gl.ONE, gl.ONE); use(P.mote); lit(); f1('uFlow', S.flow); f1('uRush', S.rush); f1('uMotes', S.motes); gl.bindVertexArray(G.VA.mote); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, G.n.motes); }
      gl.depthMask(true); gl.disable(gl.BLEND);
    }
    const copy = () => { gl.bindFramebuffer(gl.READ_FRAMEBUFFER, R.ms); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, R.one.f); gl.blitFramebuffer(0, 0, w, h, 0, 0, w, h, gl.COLOR_BUFFER_BIT, gl.NEAREST); };
    const shrink = (from, to, key) => quad('down', to, () => { tx('uS', from.t, 0); f2('uD', 0.5 / from.w * (from.w / to.w) * 0.5, 0.5 / from.h * (from.h / to.h) * 0.5); f1('uKey', key); });
    const puffs = S.puffs && S.puffs.length;
    if (S.tube) {                      // the near side of the glass, over a copy of everything so far
      copy(); gl.disable(gl.DEPTH_TEST); let a = R.one; for (const s of R.soft) { shrink(a, s, 0); a = s; }
      gl.bindFramebuffer(gl.FRAMEBUFFER, R.ms); gl.viewport(0, 0, w, h); gl.enable(gl.DEPTH_TEST); gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK); gl.depthMask(false);
      use(P.glass); lit(); tx('uScn', R.one.t, 0); tx('uBlr', R.soft[1].t, 1); tx('uNoi', T.noi, 2); tx('uPic', T.pic, 3); f3('uMap', ...map); f2('uPicS', ...G.pic); f2('uRes', w, h); f1('uPx', px); f1('uFrost', S.frost); f1('uPulse', S.pulse); f1('uPz', S.pz); f1('uFall', S.fall); f1('uFlash', S.flash);
      gl.bindVertexArray(G.VA.glass); gl.drawElements(gl.TRIANGLES, G.n.cyl, gl.UNSIGNED_SHORT, 0); gl.disable(gl.CULL_FACE); gl.depthMask(true);
    }
    if (puffs) {                       // the steam
      gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.ONE, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false); use(P.puff); lit(); tx('uNoi', T.noi, 0); gl.bindVertexArray(G.VA.puff);
      for (const q of S.puffs) { const c = Math.cos(q.spin), s = Math.sin(q.spin); f4('uP', q.x, q.y, q.z, q.size); f4('uA', q.a, q.seed, q.age, 1); f3('uX', c, 0, s * 0.8); f3('uY', -s, 0, c * 0.8); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
      gl.depthMask(true); gl.disable(gl.BLEND);
    }
    copy(); gl.disable(gl.DEPTH_TEST);
    let a = R.one; R.bloom.forEach((s, i) => { shrink(a, s, i ? 0 : 1); a = s; });
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    for (let i = R.bloom.length - 1; i > 0; i--) quad('up', R.bloom[i - 1], () => { const s = R.bloom[i]; tx('uS', s.t, 0); f2('uD', 1 / s.w, 1 / s.h); f1('uK', 0.95); });
    gl.disable(gl.BLEND);
    quad('last', null, () => { tx('uS', R.one.t, 0); tx('uB', R.bloom[0].t, 1); f1('uBl', 0.62); f2('uRes', w, h); f4('uTint', ...tint); });
    gl.bindVertexArray(null); frames++;
    return true;
  }
  // called once a frame with how long it took: too slow for a while, and it draws at fewer pixels
  function pace(ms) { slow = ms > 24 ? slow + (ms > 90 ? 3 : 1) : Math.max(0, slow - 0.5); if (slow > 14 && scale > 1) { scale = Math.max(1, scale - 0.4); slow = 0; } }

  return {prepare, mount, unmount, reset, step, draw, pace, RG, RH, ZC,
    get possible() { return possible(); }, get ready() { return !!G && !!gl && !gl.isContextLost(); }, get mounted() { return mounted; }, get canvas() { return cv; }, get at() { return zAt; },
    state: () => ({ready: !!G, mounted, frames, scale, size: cv ? [cv.width, cv.height] : null, err: err && String(err.message || err), buffers: !!R}),
    hoses: () => hoses ? hoses.map(h => ({r: h.r, len: h.len, p: Array.from(h.p)})) : []};
})());
