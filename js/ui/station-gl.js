// The customize station, rendered: the owner's spray-can arm that reaches into Home from the right (js/station-arm.js), and, once it
// is tapped, their twin robot arms (js/station-model.js) coming up behind your robot to work on it. This file only draws; what
// happens when is js/ui/station.js's. One WebGL2 canvas for both:
//   'arm'   small, at the right of Home, clear round the arm: just it, seen by the same camera as the painting and the robot
//   'full'  over the whole painting, like the FIGHT tube (js/ui/tube.js): the painting, the robot, the arms, the pods they rise
//           from, their shadows and their mirror image in the floor, the paint in the air, a bloom round whatever shines
// The metal is lit by the same lab as the robot's suit (BOTSKIN's env), so they belong together.
// Units are the robot's: it stands 50 tall at the origin, on the platform's top, x to the right, y away from you, z up.
//   LFUI.stationGL.prepareArm(), prepare()   load and build (promises: can it draw?): the arm on Home; everything else
//   .mount(host, before), .unmount()   .drawArm(S), .draw(S)   a picture (S: see STATE)   .rest() its buffers let go, the picture kept
LFUI.add('stationGL', (() => {
  const D = 230, EYE = 53, RP = 26.6, RF = 29.6, FZ = -10.1, RH = 15.4;   // the camera (HOMEBOT's CAM) and the platform, as js/ui/tube.js has them
  const NB = 19, SUN = [-0.5846, -0.4714, 0.6600], POD = [20.6, 19.4], TURN = 33 * Math.PI / 180;   // where the pods stand (±x, y), and how far each is turned: its flap outward and back
  const mul = (a, b) => { const o = new Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; };
  const STATE = {
    bot: null,                    // the robot: {pose, turn, z, suit, wear, old, front, wet, lit, flash}: suit on it, wear seconds ago; old: the suit the new one is painted over, from front (a height) up
    cam: {zoom: 1, dx: 0, dy: 0, px: 0.5, py: 0.5},   // the camera: closer about a point (fractions), moved (CSS px)
    arms: null,                   // {m: [Float32Array of 19 4x4s, the same for the left (as a right arm; mirrored here)], clip: the height below which they aren't there yet}
    pod: {up: 0, open: 0, gear: 0, hole: 0, amber: 1},   // the pods: risen out of the floor, flaps open (0..1), the gears' turn, the floor open under them
    can: null,                    // the can in the right hand: {m: 4x4, col: [r, g, b], metal}
    arm: null,                    // the arm on Home: {m: Float32Array of 3 4x4s}
    card: null,                   // the backdrop: {z, a}
    vig: 1, dim: 0, ring: 0, ringc: [0.16, 0.92, 1],   // the painting's dark top and bottom (if Home has it: LF_CONFIG.home.shade); the room darkened; the platform's ring brighter, and its colour
    spin: 0,                      // the middle of the platform, turned (the robot's turntable)
    stain: null,                  // paint on the platform: [r, g, b, a]
    glow: null,                   // light the cloud of paint throws: [r, g, b, a]
    puffs: null, n: 0, t: 0       // the air: 12 numbers each, n of them: x, y, z, size, alpha, seed, age, spin, r, g, b, kind (0 paint or steam, 1 a spark)
  };

  // ---------- shaders ----------
  const H = '#version 300 es\nprecision highp float;\n';
  const E = typeof BOTSKIN !== 'undefined' ? BOTSKIN.meta.env : {w: 1, h: 1, levels: []}, at = i => { const [, x, y, s] = E.levels[i] || [0, 0, 0, 1]; return `vec4(${[(x + 1) / E.w, (y + 1) / E.h, (s - 2) / E.w, (s - 2) / E.h].map(q => q.toFixed(7)).join(', ')})`; };
  const v3 = a => `vec3(${a.map(x => x.toFixed(4)).join(', ')})`;
  const QUAD = H + 'in vec2 aP; out vec2 vT; void main() { vT = aP; gl_Position = vec4(aP * 2. - 1., 0., 1.); }';
  const SHADE = `
uniform highp sampler2D uSm; uniform mat4 uLP; uniform float uShK;
// (compared and blended here, not by the sampler: WebKit on some Apple graphics has no comparing sampler and answers "all in shadow")
float lit1(vec2 p, float z) { vec2 t = p * 1024. - .5, f = fract(t); ivec2 i = clamp(ivec2(floor(t)), ivec2(0), ivec2(1022));
  vec4 d = step(vec4(z), vec4(texelFetch(uSm, i, 0).r, texelFetch(uSm, i + ivec2(1, 0), 0).r, texelFetch(uSm, i + ivec2(0, 1), 0).r, texelFetch(uSm, i + ivec2(1, 1), 0).r)); return mix(mix(d.x, d.y, f.x), mix(d.z, d.w, f.x), f.y); }
float shade(vec3 p, float soft) {     // how much of the window's light gets to p past the arms: 1 all of it
  if (uShK < .01) return 1.;
  vec3 q = (uLP * vec4(p, 1.)).xyz * .5 + .5; if (q.x < .01 || q.x > .99 || q.y < .01 || q.y > .99 || q.z > .99) return 1.;
  float s = 0.; for (int i = 0; i < 8; i++) { float a = float(i) * 2.39996, r = sqrt((float(i) + .5) / 8.) * soft / 1024.; s += lit1(q.xy + vec2(cos(a), sin(a)) * r, q.z); }
  return mix(1., s / 8., uShK);
}`;
  // the painting, with what the station does to the room. Two planes in it: the platform's top (z 0) and the floor (z FZ)
  const BG = H + `in vec2 vT; out vec4 o;
uniform sampler2D uPic, uRef, uBot, uNoi; uniform vec2 uRes, uPicS; uniform vec3 uMap; uniform vec4 uCam; uniform float uPx;
uniform float uVig, uDim, uRing, uSpin, uHole, uAmber, uStand, uRefA; uniform vec3 uRingC; uniform vec2 uRim; uniform vec3 uFeet; uniform vec4 uSole[2], uStain, uGlow;
${SHADE}
vec2 plane(vec2 p, float z) { float dep = uCam.z * (${EYE}. - z) / max(p.y - uCam.y, .5); return vec2((p.x - uCam.x) * dep / uCam.z, dep - ${D}.); }   // where the line of sight through p meets height z
vec2 seen(vec2 f, float z) { float dep = f.y + ${D}.; return vec2(uCam.x + f.x * uCam.z / dep, uCam.y + uCam.z * (${EYE}. - z) / dep); }              // and back: where the spot f at height z is seen
float under(vec2 f, vec4 s) { vec2 q = f - s.xy; float l = length(vec2(q.x * s.z + q.y * s.w, q.y * s.z - q.x * s.w) / vec2(7.2, 5.4)); return .62 * (1. - smoothstep(.88, 1.3, l)) + .3 * exp(-1.7 * max(l - .9, 0.)); }
vec3 paint(vec2 p) { return texture(uPic, (p - uMap.xy) * uMap.z / uPicS).rgb; }
float pit(vec2 f) {                   // how far f is from the opening in the floor under a pod (under 0: inside it)
  f.x = abs(f.x); f -= vec2(${POD.map(v => v.toFixed(1)).join(', ')}); float c = ${Math.cos(TURN).toFixed(5)}, s = ${Math.sin(TURN).toFixed(5)}; vec2 q = vec2(f.x * c + f.y * s, f.y * c - f.x * s);
  vec2 b = abs(q - vec2(11., 0.)) - vec2(3.9, 4.6); return min(length(q) - 12.2, length(max(b, 0.)) + min(max(b.x, b.y), 0.) - 2.2);
}
void main() {
  vec2 p = vec2(gl_FragCoord.x, uRes.y - gl_FragCoord.y), t = plane(p, 0.), w = plane(p, ${FZ});
  float down = step(uCam.y + 1., p.y), rt = length(t), r = length(w), px = 1.5 * ${D}. / uCam.z;
  float top = down * (1. - smoothstep(${(RP - 0.4).toFixed(2)}, ${(RP + 0.4).toFixed(2)}, rt)), plat = top;
  for (int i = 1; i <= 4; i++) { float k = float(i) / 4., R = mix(${RP}, ${RF}, k); plat = max(plat, down * (1. - smoothstep(R - .3, R + .3, length(plane(p, ${FZ} * k))))); }
  float fl = (1. - smoothstep(150., 172., w.y)) * down * (1. - plat);
  vec3 c = paint(p);
  // the middle of the platform turns, the robot on it
  float disc = top * (1. - smoothstep(${RH} - px, ${RH} + px, rt)) * step(.0005, abs(uSpin));
  if (disc > 0.) { float a = -uSpin, s = sin(a), k = cos(a); c = mix(c, paint(seen(vec2(t.x * k - t.y * s, t.x * s + t.y * k), 0.)), disc); }
  // its ring of light
  float ringy = top * smoothstep(uRim.x - 1., uRim.x + .4, rt), lit = smoothstep(.10, .34, c.b - c.r); float lum = dot(c, vec3(.3, .55, .15));
  c = mix(c, uRingC * (lum * .9 + .12) + lum * .25, ringy * lit * clamp(abs(uRingC.x - .16) + abs(uRingC.y - .92) * 2., 0., 1.) * .9);
  c += (c * 1.1 + .06 * uRingC) * ringy * lit * uRing;
  // paint that fell on it
  if (uStain.a > 0. && top > 0.) { float n = texture(uNoi, t * .035).r, m = texture(uNoi, t * .19 + 3.1).r, q = (1. - smoothstep(8., 26., rt)) * smoothstep(.40, .75, n * .55 + m * .6); c = mix(c, uStain.rgb * (.35 + lum * 1.1), top * q * uStain.a); }
  // under the robot: its shadow and its mirror image in the polished top
  if (uStand > 0. && rt < uRim.y + 1.) {
    float sh = 1. - (1. - under(t, uSole[0])) * (1. - under(t, uSole[1])), d = max((p.y - uFeet.y) / uFeet.z, 0.), ry = 4. + .34 * d, rx = .8 + .07 * d, n = 0.; vec4 m = vec4(0.);
    for (int i = -5; i <= 5; i++) for (int j = -1; j <= 1; j++) { float a = float(i) / 5., b = float(j), g = exp(-2.2 * a * a - .9 * b * b); vec2 u = (p + vec2(b * rx + a * rx * .5, a * ry) * uFeet.z) / uRes; m += g * texture(uBot, vec2(u.x, 1. - u.y)); n += g; }
    m /= n; float k = .78 * exp(-d / 95.) * (1. - smoothstep(130., 215., d)), tp = 1. - smoothstep(uRim.y, uRim.y + .8, rt), rg = smoothstep(uRim.x - 1.2, uRim.x + .4, rt);
    m *= k * (1. - .85 * rg) * tp; sh *= (1. - .8 * rg) * tp * uStand;
    vec4 q = vec4(m.rgb * vec3(.8, .95, 1.) + vec3(0., .035, .05) * sh * (1. - m.a), m.a + sh * (1. - m.a)); c = c * (1. - q.a) + q.rgb;
  }
  // the arms' and the pods' shadows
  if (uShK > 0. && down > 0.) { float s = top > .5 ? shade(vec3(t, .1), 7.) : fl > 0. ? shade(vec3(w, ${FZ} + .1), 11.) : 1.; c *= 1. - (1. - s) * (top * (.52 - .34 * ringy * lit) + fl * .42); }
  float y = p.y / uRes.y, a = y < .2 ? mix(.878, .549, y / .2) : y < .42 ? mix(.549, 0., (y - .2) / .22) : y < .66 ? 0. : mix(0., .6, (y - .66) / .34);
  c = mix(c, vec3(.0235, .1333, .1686), a * uVig);
  float far = length((p - vec2(uCam.x, uCam.y + ${EYE - 30}. * uPx)) / uPx / vec2(46., 56.)); c *= 1. - uDim * smoothstep(.55, 2.2, far) * .6;
  if (uRefA > 0. && fl > 0.) {        // the pods and the arms in the floor's polish: softer and fainter the higher up what it shows
    float h = max(16. - w.y, 0.) * .27, lod = clamp(.2 + h * .16, 0., 4.), s = exp2(lod) * 3.; vec4 f = vec4(0.);
    for (int i = 0; i < 6; i++) { float q = float(i) * 1.0472 + .5; f += textureLod(uRef, (gl_FragCoord.xy + vec2(cos(q), sin(q) * 1.7) * s) / uRes, lod); }
    f /= 6.; float k = uRefA * fl * .5 * exp(-h / 17.); c = c * (1. - f.a * k * .85) + f.rgb * k;
  }
  // the floor open under the pods: dark, its edge lit amber
  if (uHole > 0. && fl > 0.) { float d = pit(w) + (1. - uHole) * 14., in_ = 1. - smoothstep(-px, px, d); vec3 am = vec3(1., .52, .10);
    c = mix(c, vec3(.010, .016, .022) + am * .22 * exp(d * .55) * uAmber, in_ * fl); c += am * (exp(-abs(d) / .34) * .85 + exp(-max(d, 0.) / 3.4) * .16 * lum * 3.) * uAmber * fl * smoothstep(0., .12, uHole); }
  if (uGlow.a > 0.) c += uGlow.rgb * uGlow.a * (top * exp(-rt * rt / 340.) * (.10 + lum * .7) + fl * exp(-max(r - ${RF}, 0.) / 16.) * (.02 + lum * .5));
  o = vec4(c, ringy * lit * uRing * .16);
}`;

  // metal: any of the models, on its bones. aS: two bones and how much of the second (a pod's: one part, and whether it's a lamp)
  const SKIN = `in vec3 aP; in vec2 aU; in vec3 aN, aS; uniform mat4 uB[${NB}]; uniform vec3 uC, uH; uniform float uMx;
vec3 skin(out vec3 n) { vec4 q = vec4(uC + aP * uH, 1.); int a = int(aS.x + .5), b = int(aS.y + .5); float w = a == b ? 0. : aS.z / 255.; vec3 p = mix((uB[a] * q).xyz, (uB[b] * q).xyz, w); n = mix(mat3(uB[a]) * aN, mat3(uB[b]) * aN, w); p.x *= uMx; n.x *= uMx; return p; }`;
  const MVS = H + SKIN + `
uniform mat4 uVP; uniform float uMir; out vec3 vP, vN, vM; out vec2 vU; out float vL, vZ;
void main() { vec3 n, p = skin(n); vZ = p.z; if (uMir < 0.) { p.z = ${(2 * FZ).toFixed(2)} - p.z; n.z = -n.z; } vP = p; vN = n; vM = uC + aP * uH; vU = aU; vL = abs(aS.x - aS.y) < .5 ? aS.z / 255. : 0.; gl_Position = uVP * vec4(p, 1.); }`;
  const SVS = H + SKIN + ' out float vZ; void main() { vec3 n, p = skin(n); vZ = p.z; gl_Position = uLP * vec4(p, 1.); }'.replace('out float vZ;', 'uniform mat4 uLP; out float vZ;');
  const SFS = H + 'in float vZ; uniform float uClip; void main() { if (vZ < uClip) discard; }';
  const MFS = H + `in vec3 vP, vN, vM; in vec2 vU; in float vL, vZ; out vec4 o; uniform sampler2D uCol, uNrm, uOrm, uEnv;
uniform vec3 uEye; uniform float uMir, uClip, uAmber, uAl, uGain; uniform vec4 uCan, uGlow; uniform float uCanM;
${SHADE}
vec3 lin(vec3 c) { return c * (c * (c * 0.305306011 + 0.682171111) + 0.012522878); }
vec3 envAt(vec3 d, vec4 r) {
  d /= abs(d.x) + abs(d.y) + abs(d.z); float t = max(-d.z, 0.); vec2 q = d.xy + vec2(d.x >= 0. ? t : -t, d.y >= 0. ? t : -t); vec3 c = texture(uEnv, r.xy + (q * .5 + .5) * r.zw).rgb; return c * c * ${(typeof BOTSKIN !== 'undefined' ? BOTSKIN.meta.envMax : 1).toFixed(1)};
}
vec3 shine(vec3 d, float r) {
  if (r < .22) return mix(envAt(d, ${at(0)}), envAt(d, ${at(1)}), clamp((r - .07) / .15, 0., 1.));
  if (r < .42) return mix(envAt(d, ${at(1)}), envAt(d, ${at(2)}), (r - .22) / .20);
  return mix(envAt(d, ${at(2)}), envAt(d, ${at(3)}), clamp((r - .42) / .28, 0., 1.));
}
vec3 eyed(vec3 w) { return vec3(w.x, w.z, -w.y); }        // the lab's light is kept as the camera sees it
float lobe(vec3 n, vec3 d, float k) { return pow(max(dot(n, normalize(d)), 0.), k); }
void main() {
  if (vZ < uClip) discard;
  vec3 base = lin(texture(uCol, vU).rgb), m = texture(uOrm, vU).rgb, g = normalize(vN), v = normalize(uEye - vP), N = g;
  if (uMir > 0.) {
    vec3 t = texture(uNrm, vU).xyz * 2. - 1.; vec3 a = dFdx(vP), b = dFdy(vP); vec2 c = dFdx(vU), d = dFdy(vU);
    vec3 bp = cross(b, g), ap = cross(g, a), T = bp * c.x + ap * d.x, B = bp * c.y + ap * d.y; float k = max(dot(T, T), dot(B, B));
    if (k > 1e-16) N = normalize(mat3(T * inversesqrt(k), B * inversesqrt(k), g) * vec3(t.xy, max(t.z, .25)));
  }
  if (dot(N, v) < 0.) N = normalize(N - v * dot(N, v) * 1.02);
  float ro = clamp(m.g, .10, 1.), me = m.b, ao = m.r, body = 0.; vec2 uw = fwidth(vU);
  if (uw.x + uw.y < 1e-7) { base = vec3(.10, .115, .13); ro = .42; me = .85; ao = 1.; }            // (what the models left hollow, filled: the drums their joints turn on, plain dark steel)
  if (uCan.a > 0.) {                                       // the can: its body in the colour it holds
    float r = length(vM.xy); body = smoothstep(-.82, -.80, vM.z) * (1. - smoothstep(.405, .425, vM.z)) * smoothstep(.385, .40, r) * uCan.a; body *= smoothstep(0., .012, abs(vM.z + .735) - .02);
    base = mix(base, uCan.rgb, body); me = mix(me, uCanM, body); ro = mix(ro, mix(.20, .30, uCanM), body);
  }
  vec3 dx = dFdx(N), dy = dFdy(N); ro = sqrt(sqrt(min(ro * ro * ro * ro + (dot(dx, dx) + dot(dy, dy)) * .9, 1.)));
  float nv = clamp(dot(N, v), .02, 1.), sun = max(dot(N, ${v3(SUN)}), 0.); sun *= shade(vP + g * .5, 2.6);
  vec3 f0 = mix(vec3(.045), base, me), amb = envAt(eyed(N), ${at(4)});
  vec3 c = base * (1. - me * .86) * (amb * .74 * ao + vec3(1.72, 1.67, 1.58) * sun * mix(1., ao, .6));
  // the room's own lights on it: the cyan of the walls behind, the two orange lamps, the ring under it
  vec3 tint = vec3(.02, .50, .62) * (lobe(N, vec3(-.8, .5, .2), 2.4) + lobe(N, vec3(.8, .5, .2), 2.4)) + vec3(.62, .26, .05) * (lobe(N, vec3(.9, .25, .05), 3.) + lobe(N, vec3(-.9, .25, .05), 3.));
  tint += vec3(.0, .46, .60) * clamp(.3 - N.z * .8, 0., 1.) * exp(-max(vZ, 0.) / 11.) * exp(-pow(max(length(vP.xy) - 21., 0.) / 12., 2.));
  if (uGlow.a > 0.) tint += uGlow.rgb * uGlow.a * lobe(N, vec3(0., -4., 26.) - vP, 1.) * exp(-dot(vP - vec3(0., 0., 26.), vP - vec3(0., 0., 26.)) / 1500.);
  c += tint * (base * 1.1 + f0 * .35) * ao;
  vec3 R = reflect(-v, N); vec4 k = ro * vec4(-1., -.0275, -.572, .022) + vec4(1., .0425, 1.04, -.04); float a4 = min(k.x * k.x, exp2(-9.28 * nv)) * k.x + k.y, so = clamp(pow(nv + ao, exp2(-12. * ro - 1.)) - 1. + ao, 0., 1.);
  c += shine(eyed(R), ro) * (f0 * (-1.04 * a4 + k.z) + vec3(1.04 * a4 + k.w)) * so * (.62 + .38 * shade(vP + g * .5, 2.6));
  if (body > 0.) { vec3 cr = shine(eyed(reflect(-v, g)), .10); c = mix(c, c * .96 + cr * (.045 + .955 * pow(1. - clamp(dot(g, v), 0., 1.), 5.)), body); }
  c *= .74 * uGain; c = clamp(c * (2.51 * c + .03) / (c * (2.43 * c + .59) + .14), 0., 1.); c = max(1.055 * pow(c, vec3(.4167)) - .055, 0.);
  float lamp = vL * step(.5, vL); c = mix(c, vec3(1., .66, .20) * (.55 + .45 * nv) * (.35 + .65 * uAmber) + vec3(.1, .08, .04) * uAmber, lamp);
  float al = uMir < 0. ? 1. : mix(lamp * .55 * uAmber, 1., uAl); o = vec4(c, al);
}`;
  // the platform, for depth alone: what stands behind it is hidden by the painting's
  const DVS = H + 'in vec3 aP; uniform mat4 uVP; void main() { gl_Position = uVP * vec4(aP, 1.); }', DFS = H + 'void main() {}';
  // the backdrop the hands pull up: the card's own picture on a panel, a lit edge round it
  const CVS = H + 'in vec2 aP; uniform mat4 uVP; uniform vec4 uBox; uniform float uMir; out vec2 vT; out float vZ; void main() { vT = aP; vZ = uBox.z + aP.y * uBox.w; float x = aP.x * 2. - 1.; vec3 p = vec3(x * uBox.x, uBox.y - x * x * 3.2, uBox.z + aP.y * uBox.w); if (uMir < 0.) p.z = ' + (2 * FZ).toFixed(2) + ' - p.z; gl_Position = uVP * vec4(p, 1.); }';
  const CFS = H + `in vec2 vT; in float vZ; out vec4 o; uniform sampler2D uT; uniform vec3 uCc; uniform float uA, uAsp;
void main() { if (vZ < ${FZ}) discard; vec2 q = vec2(vT.x, 1. - vT.y), d = min(q, 1. - q) * vec2(uAsp, 1.); float r = .035, e = min(d.x, d.y); if (d.x < r && d.y < r) e = r - length(vec2(r) - d); if (e < 0.) discard;
  vec3 c = texture(uT, (q - .5) * .97 + .5).rgb * .82; float rim = (1. - smoothstep(.010, .016, e)); c = mix(c, uCc * .75 + .25, rim); c *= .80 + .20 * smoothstep(0., .25, q.y); o = vec4(c * uA + uCc * (1. - uA) * .3, rim * .5); }`;
  // what is in the air: paint, steam, sparks. Soft where it meets anything
  const PVS = H + `in vec2 aP; in vec4 aA, aB, aC; uniform mat4 uVP; out vec2 vQ; out vec4 vB, vC; out float vD; out vec3 vN;
void main() { vQ = aP; vB = aB; vC = aC; float c = cos(aB.w), s = sin(aB.w); vec2 q = vec2(aP.x * c - aP.y * s, aP.x * s + aP.y * c) * aA.w; vec3 p = aA.xyz + vec3(q.x, 0., q.y); vD = p.y + ${D}.; vN = vec3((aA.x * .8 + q.x * .55) / 17., -.45, (aA.z - 25. + q.y * .7) / 27.); gl_Position = uVP * vec4(p, 1.); }`;
  const PFS = H + `in vec3 vN; in vec2 vQ; in vec4 vB, vC; in float vD; out vec4 o; uniform sampler2D uNoi; uniform highp sampler2D uDep; uniform vec2 uRes, uNF;
void main() {
  float d = length(vQ); if (d > 1.) discard;
  float z = texture(uDep, gl_FragCoord.xy / uRes).r * 2. - 1., there = 2. * uNF.x * uNF.y / (uNF.y + uNF.x - z * (uNF.y - uNF.x)), soft = clamp((there - vD) / max(vC.a > .5 ? .5 : 5., .01), 0., 1.);
  if (vC.a > .5) { float a = (exp(-d * d * 22.) + .5 * exp(-abs(vQ.x) * 34.) * (1. - abs(vQ.y)) + .5 * exp(-abs(vQ.y) * 34.) * (1. - abs(vQ.x))) * vB.x * soft * (1. - smoothstep(.7, 1., d)); o = vec4((vC.rgb * .6 + .4) * a, a * .8); return; }
  float se = vB.y; vec2 u = vQ * .21 + vec2(se * .37, se * .71); float n = texture(uNoi, u + vec2(0., -vB.z * .10)).r, m = texture(uNoi, u * 2.3 + vec2(vB.z * .06, .3) + (n - .5) * .25).r;
  float f = (1. - smoothstep(.15, 1., d + (n - .5) * .7)) * smoothstep(.12, .75, n * .55 + m * .55), a = f * vB.x * soft;
  float t = smoothstep(-.8, .7, vQ.y * cos(vB.w) + (m - .5) * 1.3), k = smoothstep(-.75, 1.05, dot(normalize(vN), normalize(vec3(-.45, -.35, .8))) + (n - .5) * .7);   // each puff's own light, and the whole cloud's: lit from above on the left, as the robot is
  vec3 c = vC.rgb * mix(.66, 1.1, t) * mix(vec3(.50, .47, .56), vec3(1.14), k) + (.05 * m + .16 * k * k * t) * mix(vec3(1.), vC.rgb, .4); o = vec4(c * a, 0.);
  o.a = a; }`;
  const DOWN = H + `in vec2 vT; out vec4 o; uniform sampler2D uS; uniform vec2 uD; uniform float uKey;
void main() { vec4 c = texture(uS, vT + uD) + texture(uS, vT - uD) + texture(uS, vT + vec2(uD.x, -uD.y)) + texture(uS, vT + vec2(-uD.x, uD.y)); c *= .25; o = uKey > .5 ? vec4(c.rgb * c.a, 1.) : vec4(c.rgb, 1.); }`;
  const UP = H + `in vec2 vT; out vec4 o; uniform sampler2D uS; uniform vec2 uD; uniform float uK;
void main() { vec3 c = texture(uS, vT).rgb * 4.; c += (texture(uS, vT + vec2(uD.x, 0.)).rgb + texture(uS, vT - vec2(uD.x, 0.)).rgb + texture(uS, vT + vec2(0., uD.y)).rgb + texture(uS, vT - vec2(0., uD.y)).rgb) * 2.;
  c += texture(uS, vT + uD).rgb + texture(uS, vT - uD).rgb + texture(uS, vT + vec2(uD.x, -uD.y)).rgb + texture(uS, vT + vec2(-uD.x, uD.y)).rgb; o = vec4(c / 16. * uK, 1.); }`;
  const LAST = H + `in vec2 vT; out vec4 o; uniform sampler2D uS, uBl; uniform float uBk; uniform vec4 uTint;
void main() { vec3 c = texture(uS, vT).rgb, b = texture(uBl, vT).rgb * uBk; c = 1. - (1. - clamp(c, 0., 1.)) * (1. - clamp(b, 0., 1.));
  if (uTint.a > 0.) { const vec3 L = vec3(.3, .59, .11); float l = dot(c, L); vec3 k = uTint.rgb + l - dot(uTint.rgb, L); float m = min(k.r, min(k.g, k.b)), x = max(k.r, max(k.g, k.b));   // (as js/ui/tube.js: the lab you have reached tints the room)
    if (m < 0.) k = l + (k - l) * l / (l - m); if (x > 1.) k = l + (k - l) * (1. - l) / (x - l); c = mix(c, k, uTint.a); }
  float n = fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - .5; o = vec4(c + n * step(.0001, dot(b, vec3(1.))) / 255., 1.); }`;
  // the robot (js/avatar.js's painter) with what the station adds: half of it in the new paint and half in the old, the edge between them wet
  const NOI3 = `float h3(vec3 p) { p = fract(p * .3183099 + .1); p *= 17.; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float n3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3. - 2. * f); return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y), mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + 1.), f.x), f.y), f.z); }`;
  const ROBOT = () => ({solid: true, uni: ['uPart', 'uFront', 'uWet', 'uWetC', 'uSm', 'uLP', 'uShK', 'uSide'], decl: `uniform float uPart, uFront, uWet, uSide; uniform vec3 uWetC;\n${SHADE}\n${NOI3}`,
    first: 'float edge_ = 9.; if (uPart != 0.0) { vec3 q_ = vW * vec3(1., 1., uSide); float f_ = q_.z + (n3(q_ * .34) - .5) * 13. + (n3(q_ * 1.3) - .5) * 5. - uFront; if (uPart > 0.0 ? f_ < 0.0 : f_ >= 0.0) discard; edge_ = abs(f_); }',
    last: HOMEBOT.LIGHT + ` if (uSide > 0.) { float s_ = shade(vW + vec3(0., -.6, .3), 3.5); c *= mix(1., .60, (1. - s_) * clamp(nl * 2., 0., 1.)); al = 0.; }
  float w_ = max(uWet, uPart > 0. ? .9 * exp(-edge_ * .5) : 0.) * suit; c = mix(c, uWetC * (.55 + .45 * lit), w_ * .18) + w_ * pow(1. - gv, 2.) * .30 + w_ * smoothstep(.93, .99, dot(reflect(-V, g), normalize(vec3(-.45, .72, .55)))) * .75;`});

  // ---------- the machinery ----------
  let cv = null, gl = null, G = null, K = null, R = null, A = null, mode = null, mounted = false, jobA = null, jobF = null, dead = false, refused = 0, err = null, frames = 0, scale = 2, slow = 0, tint = [0, 0, 0, 0], dusk = 0, going = 0;
  const possible = () => typeof WebGL2RenderingContext !== 'undefined' && typeof DecompressionStream !== 'undefined' && !!window.LFRig && !!window.LFAvatar && LFAvatar.has && typeof BOTSKIN !== 'undefined' && !dead;
  const script = (src, have) => have() ? Promise.resolve() : new Promise((res, rej) => { const s = document.createElement('script'); s.src = src; s.onload = res; s.onerror = () => rej(new Error('station: ' + src)); document.head.appendChild(s); });
  // a picture, ready to draw. (A phone short of memory may refuse to decode one ahead of time; once it has loaded it can be drawn all the same)
  const picture = src => new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => no(new Error('station: a picture')); im.src = src; }).then(im => im.decode().then(() => im, () => im));
  const inflate = async b => new Response(new Blob([Uint8Array.from(atob(b), c => c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer();
  const AT = {aP: 0, aU: 1, aN: 2, aS: 3, aA: 4, aB: 5, aC: 6};
  function prog(vs, fs) {
    const p = gl.createProgram(), S = [];
    for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s); S.push(s); }
    for (const n in AT) gl.bindAttribLocation(p, AT[n], n);
    gl.linkProgram(p); return {p, S, u: {}};
  }
  function check(P) {                                         // (asked only once all are on their way, so the driver compiles them side by side)
    if (!gl.getProgramParameter(P.p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error('station: ' + P.S.map(s => gl.getShaderInfoLog(s)).join(' ') + gl.getProgramInfoLog(P.p));
    for (let i = gl.getProgramParameter(P.p, gl.ACTIVE_UNIFORMS) - 1; i >= 0; i--) { const n = gl.getActiveUniform(P.p, i).name.replace('[0]', ''); P.u[n] = gl.getUniformLocation(P.p, n); }
  }
  function tex(src, o = {}) {
    const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, !!o.flip); if (o.raw) gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
    if (src.data) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, src.w, src.h, 0, gl.RGBA, gl.UNSIGNED_BYTE, src.data); else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, src);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.BROWSER_DEFAULT_WEBGL); if (o.mip !== false) gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, o.mip !== false ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
    const w = o.wrap ? gl.REPEAT : gl.CLAMP_TO_EDGE; gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, w); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, w);
    const an = o.mip !== false && gl.getExtension('EXT_texture_filter_anisotropic'); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, 4); return t;
  }
  let kept = null;                                            // what buildAll makes, for letGo: {b: buffers, v: vertex arrays}
  const buf = (data, kind) => { const b = gl.createBuffer(); if (kept) kept.b.push(b); gl.bindBuffer(kind || gl.ARRAY_BUFFER, b); gl.bufferData(kind || gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); return b; };
  function vao(at, idx) {                                     // at: [[name, buffer, size, type, normalized, stride, offset, divisor]]
    const v = gl.createVertexArray(); if (kept) kept.v.push(v); gl.bindVertexArray(v);
    for (const [n, b, size, type, norm, stride, off, div] of at) { const l = AT[n]; gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, type, !!norm, stride || 0, off || 0); if (div) gl.vertexAttribDivisor(l, div); }
    if (idx) gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, idx); gl.bindVertexArray(null); return v;
  }
  async function model(M) {                                   // a packed model (tools/station_embed.py) onto the GPU
    const [mesh, col, nrm, orm] = await Promise.all([inflate(M.mesh), picture(M.col), picture(M.nrm), picture(M.orm)]), n = M.meta.verts, t = M.meta.tris, b = buf(mesh); let o = 0; const take = l => (o += l) - l, p = take(n * 6), u = take(n * 4), i = take(t * 6), q = take(n * 3), s = take(n * 3);
    const out = {v: vao([['aP', b, 3, gl.SHORT, true, 0, p], ['aU', b, 2, gl.UNSIGNED_SHORT, true, 0, u], ['aN', b, 3, gl.BYTE, true, 0, q], ['aS', b, 3, gl.UNSIGNED_BYTE, false, 0, s]], buf(new Uint16Array(mesh.slice(i, i + t * 6)), gl.ELEMENT_ARRAY_BUFFER)), n: t * 3, meta: M.meta};
    out.col = tex(col, {flip: true}); await tick(); out.nrm = tex(nrm, {flip: true, raw: true}); await tick(); out.orm = tex(orm, {flip: true, raw: true}); return out;
  }
  const tick = () => new Promise(r => setTimeout(r, 0));
  function noise() {                                          // (as js/ui/tube.js's: four sizes of soft blotches, tiling)
    const n = 256, d = new Uint8Array(n * n * 4); let s = 9; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647, L = [];
    for (const c of [8, 16, 32, 64]) L.push([c, Float32Array.from({length: c * c}, rnd)]);
    for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
      let v = 0, a = 0.5;
      for (const [c, g] of L) { const fx = x / n * c, fy = y / n * c, i = fx | 0, j = fy | 0; let u = fx - i, w = fy - j; u = u * u * (3 - 2 * u); w = w * w * (3 - 2 * w); const A = g[j % c * c + i % c], B = g[j % c * c + (i + 1) % c], C = g[(j + 1) % c * c + i % c], F = g[(j + 1) % c * c + (i + 1) % c]; v += a * (A + (B - A) * u + (C - A) * w + (A - B - C + F) * u * w); a *= 0.5; }
      const k = (y * n + x) * 4; d[k] = d[k + 1] = d[k + 2] = Math.max(0, Math.min(255, (v / 0.9375 - 0.5) * 1.5 * 255 + 127)); d[k + 3] = 255;
    }
    return {data: d, w: n, h: n};
  }
  const lost = () => !gl || gl.isContextLost();
  // ---- first, the arm on Home: one program, one model, the lab's light ----
  async function buildArm() {
    cv = document.createElement('canvas'); cv.id = 'stationGl'; cv.setAttribute('aria-hidden', 'true');
    gl = cv.getContext('webgl2', {alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance'});
    const who = gl && gl.getExtension('WEBGL_debug_renderer_info'), soft = who && /swiftshader|llvmpipe|software|basic render/i.test(gl.getParameter(who.UNMASKED_RENDERER_WEBGL));
    if (!gl || soft) { if (soft || ++refused >= 4) dead = true; const why = gl ? 'station: no graphics chip' : 'station: no WebGL2', x = gl && gl.getExtension('WEBGL_lose_context'); cv.width = cv.height = 1; if (x) x.loseContext(); gl = cv = null; throw new Error(why); }
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); A = G = K = R = null; jobA = jobF = null; mounted = false; mode = null; e.target.remove(); });
    await script('js/station-arm.js?v=1', () => window.LFStationArm && !window.LFStationArm.used);
    const M = window.LFStationArm, P = {metal: prog(MVS, MFS)}, env = await picture(BOTSKIN.env), arm = await model(M); if (lost()) throw new Error('station: lost');
    check(P.metal); window.LFStationArm = {meta: M.meta, used: true};   // (its pictures are on the GPU now: let the text go)
    // (where no shadow falls: one texel, all light)
    const no = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, no); gl.texImage2D(gl.TEXTURE_2D, 0, gl.DEPTH_COMPONENT16, 1, 1, 0, gl.DEPTH_COMPONENT, gl.UNSIGNED_SHORT, new Uint16Array([65535])); shadowy();
    A = {P, arm, env: tex(env, {mip: false, raw: true}), no, samples: Math.min(4, gl.getParameter(gl.MAX_SAMPLES))}; refused = 0;
    return true;
  }
  const shadowy = () => { for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, gl.NEAREST); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); };
  function again(name) { if (window[name] && window[name].used) { window[name] = null; document.querySelectorAll(`script[src^="js/${name === 'LFStationArm' ? 'station-arm' : 'station-model'}.js"]`).forEach(s => s.remove()); } }
  function prepareArm() {
    if (A && !lost()) return Promise.resolve(true); if (!possible()) return Promise.resolve(false);
    if (!jobA) { again('LFStationArm'); jobA = buildArm().catch(e => { err = e; A = null; jobA = null; console.warn(e.message || e); return false; }); }
    return jobA;
  }
  // ---- then everything the station needs ----
  async function buildAll() {
    if (!await prepareArm()) return false;
    await script('js/station-model.js?v=1', () => window.LFStationModel && !window.LFStationModel.used);
    const M = window.LFStationModel, P = {bg: prog(QUAD, BG), sh: prog(SVS, SFS), dep: prog(DVS, DFS), card: prog(CVS, CFS), puff: prog(PVS, PFS), down: prog(QUAD, DOWN), up: prog(QUAD, UP), last: prog(QUAD, LAST)};
    const made = kept = {b: [], v: []};
    const arm = await model(M.arm); await tick(); const pod = await model(M.pod); await tick(); const can = await model(M.can); const home = await picture(HOMEPIC);
    const robot = await LFAvatar.painter(gl, 1024, {more: ROBOT()}); if (lost()) throw new Error('station: lost');
    for (const k in P) check(P[k]);
    const q = buf(new Float32Array([0, 0, 1, 0, 0, 1, 1, 1])), q2 = buf(new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]));
    const pl = [], pi = [], N = 64; for (let i = 0; i <= N; i++) { const a = i / N * 2 * Math.PI, s = Math.sin(a), c = Math.cos(a); pl.push(0, 0, -0.15, s * (RP - 0.2), c * (RP - 0.2), -0.15, s * RF, c * RF, FZ); if (i < N) { const k = i * 3; pi.push(k, k + 1, k + 4, k + 1, k + 2, k + 5, k + 1, k + 5, k + 4); } }
    const strip = []; for (let i = 0; i <= 24; i++) strip.push(i / 24, 0, i / 24, 1);
    const pb = gl.createBuffer(); made.b.push(pb); gl.bindBuffer(gl.ARRAY_BUFFER, pb); gl.bufferData(gl.ARRAY_BUFFER, 48 * 420, gl.DYNAMIC_DRAW);
    const sm = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, sm); gl.texStorage2D(gl.TEXTURE_2D, 1, gl.DEPTH_COMPONENT24, 1024, 1024); shadowy(); const sf = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, sf); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.TEXTURE_2D, sm, 0);
    // the window's light over them: looking down its way, a box round the station
    const z = SUN, x = (() => { const a = [-z[1], z[0], 0], l = Math.hypot(...a); return a.map(v => v / l); })(), y = [z[1] * x[2] - z[2] * x[1], z[2] * x[0] - z[0] * x[2], z[0] * x[1] - z[1] * x[0]], o = [0, 10, 22], d = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
    const LP = [x[0] / 58, y[0] / 48, -z[0] / 80, 0, x[1] / 58, y[1] / 48, -z[1] / 80, 0, x[2] / 58, y[2] / 48, -z[2] / 80, 0, -d(x, o) / 58, -d(y, o) / 48, d(z, o) / 80, 1];
    G = {P, arm, pod, can, robot, LP, sm, sf, pic: tex(home), noi: tex(noise(), {wrap: true}), picS: [home.naturalWidth, home.naturalHeight], card: null,
      quad: vao([['aP', q, 2, gl.FLOAT]]), plat: vao([['aP', buf(new Float32Array(pl)), 3, gl.FLOAT]], buf(new Uint16Array(pi), gl.ELEMENT_ARRAY_BUFFER)), platN: pi.length, strip: vao([['aP', buf(new Float32Array(strip)), 2, gl.FLOAT]]), stripN: strip.length / 2,
      puffs: vao([['aP', q2, 2, gl.FLOAT], ['aA', pb, 4, gl.FLOAT, 0, 48, 0, 1], ['aB', pb, 4, gl.FLOAT, 0, 48, 16, 1], ['aC', pb, 4, gl.FLOAT, 0, 48, 32, 1]]), pb, made}; kept = null;
    window.LFStationModel = {used: true};
    return true;
  }
  function prepare() {
    if (G && !lost()) return Promise.resolve(true); if (!possible()) return Promise.resolve(false);
    if (!jobF) { again('LFStationModel'); jobF = buildAll().catch(e => { err = e; G = kept = null; jobF = null; console.warn(e.message || e); return false; }); }
    return jobF;
  }

  // ---------- its buffers, only while they are needed ----------
  const rbuf = (fmt, w, h, s) => { const b = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, b); if (s) gl.renderbufferStorageMultisample(gl.RENDERBUFFER, s, fmt, w, h); else gl.renderbufferStorage(gl.RENDERBUFFER, fmt, w, h); return b; };
  function ms(w, h) { const f = gl.createFramebuffer(), c = rbuf(gl.RGBA8, w, h, A.samples), d = rbuf(gl.DEPTH_COMPONENT24, w, h, A.samples); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, c); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, d); return {f, rb: [c, d]}; }
  function smallTargets(w, h) { if (K && K.w === w && K.h === h) return; dropSmall(); K = {w, h, ...ms(w, h)}; }
  function dropSmall() { if (!K) return; gl.deleteFramebuffer(K.f); for (const b of K.rb) gl.deleteRenderbuffer(b); K = null; }
  function targets(w, h) {
    if (R && R.w === w && R.h === h) return; drop();
    const T = (W, Hh, fmt = gl.RGBA8, at = gl.COLOR_ATTACHMENT0, mips = 1) => { const t = gl.createTexture(), lin = fmt === gl.RGBA8; gl.bindTexture(gl.TEXTURE_2D, t); gl.texStorage2D(gl.TEXTURE_2D, mips, fmt, W, Hh); for (const k of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, k, mips > 1 && k === gl.TEXTURE_MIN_FILTER ? gl.LINEAR_MIPMAP_LINEAR : lin ? gl.LINEAR : gl.NEAREST); for (const k of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, k, gl.CLAMP_TO_EDGE); const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, at, gl.TEXTURE_2D, t, 0); return {t, f, w: W, h: Hh}; };
    const q = (k, m = 4) => [Math.max(m, Math.round(w / k)), Math.max(m, Math.round(h / k))], M = ms(w, h);
    if (gl.checkFramebufferStatus(gl.FRAMEBUFFER) !== gl.FRAMEBUFFER_COMPLETE && !lost()) throw new Error('station: its buffers were refused');
    const deep = t => { const d = rbuf(gl.DEPTH_COMPONENT16, t.w, t.h); gl.bindFramebuffer(gl.FRAMEBUFFER, t.f); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, d); return d; };
    const one = T(w, h), dep = T(w, h, gl.DEPTH_COMPONENT24, gl.DEPTH_ATTACHMENT), ref = T(...q(4, 32), gl.RGBA8, gl.COLOR_ATTACHMENT0, 5), bot = T(...q(2));
    R = {w, h, ms: M.f, rb: [...M.rb, deep(ref), deep(bot)], one, dep, ref, bot, bloom: [T(...q(4)), T(...q(8)), T(...q(16)), T(...q(32))]};
  }
  function drop() { if (!R) return; for (const b of R.rb) gl.deleteRenderbuffer(b); gl.deleteFramebuffer(R.ms); for (const t of [R.one, R.dep, R.ref, R.bot, ...R.bloom]) { gl.deleteTexture(t.t); gl.deleteFramebuffer(t.f); } R = null; }
  function mount(host, before) {
    if (!A || lost()) return false; clearInterval(going); going = 0; cv.id = 'stationGl'; cv.className = ''; if (!mounted || cv.parentNode !== host) { cv.style.cssText = ''; host.insertBefore(cv, before || null); }
    const h = /^#([0-9a-f]{6})$/i.exec(getComputedStyle(host).getPropertyValue('--lt').trim()), n = h ? parseInt(h[1], 16) : 0; tint = h && host.classList.contains('tint') ? [(n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255, 0.38] : [0, 0, 0, 0]; dusk = host.classList.contains('shade') ? 1 : 0;
    mounted = true; return true;
  }
  // off the page: one clear pixel of it stays a few frames more, so Safari lets the last picture go (as js/ui/tube.js)
  function unmount() {
    if (!mounted) return; mounted = false; mode = null; if (lost()) return cv && cv.remove();
    const clear = () => { if (lost()) return; gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.flush(); };
    drop(); dropSmall(); cv.width = cv.height = 1; clear(); cv.removeAttribute('id'); cv.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;opacity:.01;pointer-events:none'; document.body.appendChild(cv);
    let n = 0; clearInterval(going); going = setInterval(() => { clear(); if (++n < 4) return; clearInterval(going); going = 0; if (!mounted) cv.remove(); }, 40);
  }
  function rest() { if (!lost()) { drop(); dropSmall(); } }                        // (something covers it: its buffers go, and come back with the next picture)
  // what the station no longer needs once Home is back: the big models and the robot's sheets (tens of megabytes)
  function letGo() {
    if (!G || lost()) { G = null; jobF = null; return; } drop();
    for (const m of [G.arm, G.pod, G.can]) for (const k of ['col', 'nrm', 'orm']) gl.deleteTexture(m[k]);
    for (const t of [G.pic, G.noi, G.sm, G.card && G.card.t]) if (t) gl.deleteTexture(t); gl.deleteFramebuffer(G.sf); G.robot.free(); for (const k in G.P) gl.deleteProgram(G.P[k].p);
    for (const v of G.made.v) gl.deleteVertexArray(v); for (const b of G.made.b) gl.deleteBuffer(b);   // (a couple of megabytes, every time)
    G = null; jobF = null;
  }

  // ---------- a picture ----------
  let cur = null;
  const use = P => { gl.useProgram(P.p); cur = P.u; };
  const f1 = (n, v) => { if (cur[n]) gl.uniform1f(cur[n], v); }, f2 = (n, x, y) => { if (cur[n]) gl.uniform2f(cur[n], x, y); }, f3 = (n, x, y, z) => { if (cur[n]) gl.uniform3f(cur[n], x, y, z); }, f4 = (n, x, y, z, w) => { if (cur[n]) gl.uniform4f(cur[n], x, y, z, w); }, m4 = (n, m) => { if (cur[n]) gl.uniformMatrix4fv(cur[n], false, m); };
  const tx = (n, t, i) => { if (cur[n]) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(cur[n], i); } };
  const NR = 60, FR = 520;
  function camera(geo, dpr, c, w, h, x0 = 0, y0 = 0) {        // the painting's own, moved as c says, seen through a canvas of w x h px whose corner is at x0, y0 (CSS px)
    const cx = geo.W * c.px, cy = geo.H * c.py, X = v => ((v - cx) * c.zoom + cx + c.dx - x0) * dpr, Y = v => ((v - cy) * c.zoom + cy + c.dy - y0) * dpr;
    const px = geo.k * geo.s * dpr * c.zoom, u0 = X(geo.ox + geo.feet[0] * geo.s), feet = Y(geo.oy + geo.feet[1] * geo.s), v0 = feet - px * EYE, kD = px * D;
    const l = -u0 / kD * NR, r = (w - u0) / kD * NR, t = v0 / kD * NR, b = (v0 - h) / kD * NR;
    const pr = [2 * NR / (r - l), 0, 0, 0, 0, 2 * NR / (t - b), 0, 0, (r + l) / (r - l), (t + b) / (t - b), -(FR + NR) / (FR - NR), -1, 0, 0, -2 * FR * NR / (FR - NR), 0], vw = [1, 0, 0, 0, 0, 0, -1, 0, 0, 1, 0, 0, 0, -EYE, -D, 1];
    return {pr, vw, vp: mul(pr, vw), px, u0, v0, kD, feet, X, Y, map: [X(geo.ox), Y(geo.oy), 1 / (geo.s * dpr * c.zoom)], dpr};
  }
  function solid(m, bones, o = {}) {                          // one model, on its bones (a program that takes them is in use)
    f3('uC', ...m.meta.c); f3('uH', ...m.meta.h); f1('uMx', o.mx || 1); if (cur.uB) gl.uniformMatrix4fv(cur.uB, false, bones); tx('uCol', m.col, 0); tx('uNrm', m.nrm, 1); tx('uOrm', m.orm, 2);
    f1('uClip', o.clip == null ? -1e3 : o.clip); gl.bindVertexArray(m.v); gl.drawElements(gl.TRIANGLES, m.n, gl.UNSIGNED_SHORT, 0);
  }
  // the box (CSS px) the arm's small canvas covers: from its left edge to the edge of the screen
  const BOX = geo => { const k = geo.k * geo.s, x = Math.max(0, geo.ox + geo.feet[0] * geo.s + 9.5 * k), y = geo.oy + geo.feet[1] * geo.s - 60 * k; return [Math.floor(x), Math.floor(y), Math.ceil(geo.W - Math.floor(x)), Math.ceil(64 * k)]; };
  const sized = (w, h) => { if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } };
  const CALM = STATE.cam;
  function drawArm(S) {
    const geo = HOMEBOT.geo(); if (!mounted || !A || !geo || lost() || !S.arm) return false;
    const [x, y, bw, bh] = BOX(geo), dpr = Math.min(devicePixelRatio || 1, 2.5), w = Math.max(2, Math.round(bw * dpr)), h = Math.max(2, Math.round(bh * dpr)), st = cv.style, L = x + 'px', T = y + 'px';
    if (mode !== 'arm' || st.left !== L || st.top !== T || st.width !== bw + 'px') { mode = 'arm'; st.cssText = `left:${L};top:${T};width:${bw}px;height:${bh}px`; drop(); }
    sized(w, h); smallTargets(w, h); const C = camera(geo, dpr, CALM, w, h, x, y);
    gl.bindFramebuffer(gl.FRAMEBUFFER, K.f); gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clearDepth(1); gl.depthMask(true); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE);
    use(A.P.metal); m4('uVP', C.vp); f3('uEye', 0, -D, EYE); f1('uMir', 1); f1('uAl', 1); f1('uGain', 1); f1('uShK', 0); f4('uCan', 0, 0, 0, 0); f4('uGlow', 0, 0, 0, 0); f1('uAmber', 1); tx('uEnv', A.env, 3); tx('uSm', A.no, 4);
    solid(A.arm, S.arm.m);
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, K.f); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, null); gl.blitFramebuffer(0, 0, w, h, 0, 0, w, h, gl.COLOR_BUFFER_BIT, gl.NEAREST);
    gl.bindVertexArray(null); frames++; return true;
  }
  // the pods' parts, for how they stand just now: the housing, the flap (shut: over the top), the two gears
  function podBones(P) {
    const c = Math.cos(TURN), s = Math.sin(TURN), up = (1 - P.up) * -13.6, M = [c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, POD[0], POD[1], 0.35 + up, 1], o = new Float32Array(NB * 16), m = G.pod.meta;
    const about = (p, a) => { const k = Math.cos(a), q = Math.sin(a), [x, , z] = p; return [k, 0, -q, 0, 0, 1, 0, 0, q, 0, k, 0, x - k * x - q * z, 0, z + q * x - k * z, 1]; };   // (turned about an axle that lies along y)
    o.set(M, 0); o.set(mul(M, about(m.hinge, (P.open * 108 - 90) * Math.PI / 180)), 16); o.set(mul(M, about(m.g1, P.gear)), 32); o.set(mul(M, about(m.g2, -P.gear * 16 / 12 + 0.13)), 48); return o;
  }
  function setCard(c, col) {                                  // the backdrop's picture (a canvas), drawn by js/present-cards.js
    if (!G || lost()) return; if (G.card) gl.deleteTexture(G.card.t); G.card = {t: tex(c, {mip: false}), asp: c.width / c.height, col};
  }
  function draw(st, tiny) {
    const geo = HOMEBOT.geo(); if (!mounted || !G || !A || !geo || lost()) return false;
    const S = Object.assign({}, STATE, st), dpr = tiny ? 0.2 : Math.min(devicePixelRatio || 1, scale), w = Math.max(2, Math.round(geo.W * dpr)), h = Math.max(2, Math.round(geo.H * dpr)), P = G.P;
    if (mode !== 'full') { mode = 'full'; cv.style.cssText = 'left:0;top:0;width:100%;height:100%'; dropSmall(); }
    sized(w, h); targets(w, h); const C = camera(geo, dpr, S.cam, w, h), B = S.bot, pb = S.pod.up > 0 || S.pod.hole > 0 ? podBones(S.pod) : null, arms = S.arms, glow = S.glow || [0, 0, 0, 0], shk = S.pod.up > 0.02 || S.card ? 1 : 0;
    gl.disable(gl.BLEND); gl.disable(gl.CULL_FACE); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.depthFunc(gl.LEQUAL); gl.clearDepth(1);
    const ONE = new Float32Array(NB * 16);
    const all = (o = {}) => {                                 // everything of metal there is just now
      if (pb) { for (const s of [1, -1]) solid(G.pod, pb, {mx: s, clip: FZ}); }
      if (arms) arms.m.forEach((m, i) => solid(G.arm, m, {mx: i ? -1 : 1, clip: arms.clip}));
      if (S.can && arms) { ONE.set(S.can.m); f4('uCan', ...S.can.col, 1); f1('uCanM', S.can.metal || 0); solid(G.can, ONE, {clip: arms.clip}); f4('uCan', 0, 0, 0, 0); }
      if (S.arm && !o.sh) { f1('uShK', 0); solid(A.arm, S.arm.m); f1('uShK', shk); }
    };
    const cardBox = () => { const c = S.card, hh = 53, ww = hh * G.card.asp / 2; return [ww, 33, c.z, hh]; };
    // the window's light: what it meets first
    if (shk) { gl.bindFramebuffer(gl.FRAMEBUFFER, G.sf); gl.viewport(0, 0, 1024, 1024); gl.clear(gl.DEPTH_BUFFER_BIT); gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(2.2, 4); use(P.sh); m4('uLP', G.LP); all({sh: true}); gl.disable(gl.POLYGON_OFFSET_FILL); }
    const lit = mir => { use(A.P.metal); m4('uVP', C.vp); m4('uLP', G.LP); f3('uEye', 0, -D, EYE); f1('uMir', mir); f1('uAl', 0); f1('uGain', 1); f1('uShK', mir > 0 ? shk : 0); f4('uCan', 0, 0, 0, 0); f4('uGlow', ...glow); f1('uAmber', S.pod.amber); tx('uEnv', A.env, 3); tx('uSm', G.sm, 4); };
    const robot = up => {                                     // (up -1: its mirror image in the platform)
      const c = Math.cos(B.turn), s = Math.sin(B.turn), Q = G.robot, wet = B.wetc || [1, 1, 1], bones = LFRig.bones(B.pose);
      gl.bindVertexArray(null); Q.begin(C.pr, C.vw); cur = Q.U; gl.activeTexture(gl.TEXTURE6); gl.bindTexture(gl.TEXTURE_2D, G.sm); gl.uniform1i(cur.uSm, 6); m4('uLP', G.LP); f1('uShK', up > 0 ? shk : 0); f1('uSide', up); f3('uWetC', ...wet);
      const one = (suit, part) => { f1('uPart', part); f1('uFront', B.front || 0); f1('uWet', part < 0 ? 0 : B.wet || 0);
        Q.figure({bones, glow: B.pose.glow == null ? 0.1 : B.pose.glow, suit, up, wear: B.wear, still: part !== 0, bare: part !== 0, lit: B.lit || 1, flash: B.flash || 0, rim: glow[3] > 0 ? glow.slice(0, 3).map(v => v * glow[3] * 0.5) : null, at: [c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, B.z || 0, 1]}); };
      if (B.old !== undefined) { one(B.suit, 1); one(B.old, -1); } else one(B.suit, 0);
      Q.end(); gl.disable(gl.CULL_FACE);
    };
    if (B) { gl.bindFramebuffer(gl.FRAMEBUFFER, R.bot.f); gl.viewport(0, 0, R.bot.w, R.bot.h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); robot(-1); }
    const refl = pb && S.pod.up > 0.02;
    if (refl) { gl.bindFramebuffer(gl.FRAMEBUFFER, R.ref.f); gl.viewport(0, 0, R.ref.w, R.ref.h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); lit(-1); all(); gl.bindTexture(gl.TEXTURE_2D, R.ref.t); gl.generateMipmap(gl.TEXTURE_2D); }
    // the room
    gl.bindFramebuffer(gl.FRAMEBUFFER, R.ms); gl.viewport(0, 0, w, h); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.disable(gl.DEPTH_TEST);
    use(P.bg); gl.bindVertexArray(G.quad); tx('uPic', G.pic, 0); tx('uRef', R.ref.t, 1); tx('uBot', R.bot.t, 2); tx('uNoi', G.noi, 3); tx('uSm', G.sm, 4); m4('uLP', G.LP); f1('uShK', shk); f2('uRes', w, h); f2('uPicS', ...G.picS); f3('uMap', ...C.map); f4('uCam', C.u0, C.v0, C.kD, EYE); f1('uPx', C.px);
    f1('uVig', S.vig * dusk); f1('uDim', S.dim); f1('uRing', S.ring); f3('uRingC', ...S.ringc); f1('uSpin', S.spin); f1('uHole', S.pod.hole); f1('uAmber', S.pod.amber); f1('uRefA', refl ? Math.min(1, S.pod.up * 2) : 0); f4('uStain', ...(S.stain || [0, 0, 0, 0])); f4('uGlow', ...glow); f2('uRim', ...geo.ring); f3('uFeet', C.X(geo.ox + geo.feet[0] * geo.s), C.feet, geo.s * dpr * S.cam.zoom); f1('uStand', B ? Math.max(0, 1 - (B.z || 0) / 7) : 0);
    if (B) { const c = Math.cos(B.turn), s = Math.sin(B.turn); gl.uniform4fv(cur.uSole, geo.soles.flatMap(([x, y, a]) => [x * c - y * s, x * s + y * c, Math.cos(a + B.turn), Math.sin(a + B.turn)])); }
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); gl.enable(gl.DEPTH_TEST);
    gl.colorMask(false, false, false, false); use(P.dep); m4('uVP', C.vp); gl.bindVertexArray(G.plat); gl.drawElements(gl.TRIANGLES, G.platN, gl.UNSIGNED_SHORT, 0); gl.colorMask(true, true, true, true);
    if (S.card && G.card) { use(P.card); m4('uVP', C.vp); f4('uBox', ...cardBox()); f1('uMir', 1); f1('uA', S.card.a); f1('uAsp', G.card.asp); f3('uCc', ...G.card.col); tx('uT', G.card.t, 0); gl.bindVertexArray(G.strip); gl.drawArrays(gl.TRIANGLE_STRIP, 0, G.stripN); }
    lit(1); all();
    if (B) robot(1);
    const blit = (to, what) => { gl.bindFramebuffer(gl.READ_FRAMEBUFFER, R.ms); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, to); gl.blitFramebuffer(0, 0, w, h, 0, 0, w, h, what, gl.NEAREST); };
    if (S.puffs && S.n) {                                     // what is in the air
      blit(R.dep.f, gl.DEPTH_BUFFER_BIT); gl.bindFramebuffer(gl.FRAMEBUFFER, R.ms); gl.viewport(0, 0, w, h); gl.enable(gl.BLEND); gl.blendFuncSeparate(gl.ONE, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE_MINUS_SRC_ALPHA); gl.depthMask(false);
      gl.bindBuffer(gl.ARRAY_BUFFER, G.pb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, S.puffs.subarray(0, S.n * 12)); use(P.puff); m4('uVP', C.vp); f2('uRes', w, h); f2('uNF', NR, FR); tx('uNoi', G.noi, 0); tx('uDep', R.dep.t, 1); gl.bindVertexArray(G.puffs); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, S.n); gl.depthMask(true); gl.disable(gl.BLEND);
    }
    blit(R.one.f, gl.COLOR_BUFFER_BIT); gl.disable(gl.DEPTH_TEST);
    const quad = (p, to, set) => { gl.bindFramebuffer(gl.FRAMEBUFFER, to ? to.f : null); gl.viewport(0, 0, to ? to.w : w, to ? to.h : h); use(p); gl.bindVertexArray(G.quad); set(); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); };
    let a = R.one; R.bloom.forEach((s, i) => { const f = a; quad(P.down, s, () => { tx('uS', f.t, 0); f2('uD', 0.25 / s.w, 0.25 / s.h); f1('uKey', i ? 0 : 1); }); a = s; });
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); for (let i = R.bloom.length - 1; i > 0; i--) quad(P.up, R.bloom[i - 1], () => { const s = R.bloom[i]; tx('uS', s.t, 0); f2('uD', 1 / s.w, 1 / s.h); f1('uK', 0.95); }); gl.disable(gl.BLEND);
    quad(P.last, null, () => { tx('uS', R.one.t, 0); tx('uBl', R.bloom[0].t, 1); f1('uBk', 0.62); f4('uTint', ...tint); });
    gl.bindVertexArray(null); frames++; return true;
  }
  // a first picture, tiny and unseen: the driver has made everything it needs before the arm is tapped
  // your robot's portraits, for the panel's tiles: each of list ({pose, suit, cam: LFAvatar.orbit's, rim, lit}) in a picture w x h px, drawn
  // side by side by the very robot on the platform, off screen, and read back without holding up a frame. Gives a canvas for each, or null
  async function portraits(list, w, h) {
    if (!G || lost() || !list.length) return null;
    for (const v of list) await G.robot.dressed(v.suit).catch(() => {}); if (!G || lost()) return null;
    const n = Math.min(list.length, Math.max(1, Math.floor(1600 / w))), W = n * w, Hh = Math.ceil(list.length / n) * h, M = ms(W, Hh), f = gl.createFramebuffer(), c = rbuf(gl.RGBA8, W, Hh), Q = G.robot, AV = LFAvatar;
    gl.bindFramebuffer(gl.FRAMEBUFFER, M.f); gl.viewport(0, 0, W, Hh); gl.disable(gl.BLEND); gl.disable(gl.SCISSOR_TEST); gl.enable(gl.DEPTH_TEST); gl.depthMask(true); gl.depthFunc(gl.LEQUAL); gl.clearColor(0, 0, 0, 0); gl.clearDepth(1); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.SCISSOR_TEST);
    list.forEach((v, i) => {
      const x = i % n * w, y = Math.floor(i / n) * h, k = v.cam; gl.scissor(x, Hh - y - h, w, h); gl.bindVertexArray(null);
      Q.begin(AV.persp(W, Hh, [x, y, w, h], k.fov || 30, 8, 900), AV.look(k.eye, k.at, k.roll || 0)); cur = Q.U; gl.activeTexture(gl.TEXTURE6); gl.bindTexture(gl.TEXTURE_2D, G.sm); gl.uniform1i(cur.uSm, 6); m4('uLP', G.LP); f1('uShK', 0); f1('uSide', 0); f3('uWetC', 1, 1, 1); f1('uPart', 0); f1('uFront', 0); f1('uWet', 0);
      const p = v.pose; Q.figure({bones: LFRig.bones(p), glow: p.glow == null ? .1 : p.glow, suit: v.suit, still: true, lit: v.lit || 1.32, rim: v.rim || [.55, .8, 1], key: v.key, keyDir: v.keyDir}); Q.end();
    });
    gl.disable(gl.SCISSOR_TEST); gl.disable(gl.CULL_FACE);
    gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, c); gl.bindFramebuffer(gl.READ_FRAMEBUFFER, M.f); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, f); gl.blitFramebuffer(0, 0, W, Hh, 0, 0, W, Hh, gl.COLOR_BUFFER_BIT, gl.NEAREST);
    const pb = gl.createBuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, pb); gl.bufferData(gl.PIXEL_PACK_BUFFER, W * Hh * 4, gl.STREAM_READ); gl.readPixels(0, 0, W, Hh, gl.RGBA, gl.UNSIGNED_BYTE, 0); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    const at = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0); gl.flush(); gl.deleteFramebuffer(f); gl.deleteFramebuffer(M.f); for (const b of [c, ...M.rb]) gl.deleteRenderbuffer(b);
    return new Promise(res => { const t0 = performance.now(); (function poll() {
      if (lost()) return res(null); const s = gl.clientWaitSync(at, 0, 0); if (s === gl.TIMEOUT_EXPIRED && performance.now() - t0 < 1500) return setTimeout(poll, 8);
      const d = new Uint8Array(W * Hh * 4); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, pb); gl.getBufferSubData(gl.PIXEL_PACK_BUFFER, 0, d); gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null); gl.deleteBuffer(pb); gl.deleteSync(at);
      res(list.map((v, i) => { const cv = document.createElement('canvas'), g = (cv.width = w, cv.height = h, cv.getContext('2d')), im = g.createImageData(w, h), o = im.data, x = i % n * w, y = Math.floor(i / n) * h;
        for (let r = 0; r < h; r++) { let q = ((Hh - 1 - y - r) * W + x) * 4, z = r * w * 4; for (let j = 0; j < w; j++, q += 4, z += 4) { const a = d[q + 3]; if (!a) continue; const m = 255 / a; o[z] = d[q] * m; o[z + 1] = d[q + 1] * m; o[z + 2] = d[q + 2] * m; o[z + 3] = a; } }
        g.putImageData(im, 0, 0); return cv; }));
    })(); });
  }
  function warm(S) { if (!G || lost() || mode === 'full') return; const was = mounted, m = mode, c = cv.style.cssText, w = cv.width, h = cv.height; mounted = true; mode = 'full'; try { draw(S, true); } finally { drop(); mounted = was; mode = null; cv.style.cssText = c; cv.width = w; cv.height = h; } }
  // called once a frame with how long it took: too slow for a while, and it draws at fewer pixels
  function pace(ms) { slow = ms > 24 ? slow + (ms > 90 ? 3 : 1) : Math.max(0, slow - 0.5); if (slow > 14 && scale > 1.2) { scale = Math.max(1.2, scale - 0.3); slow = 0; } }
  const where = (c, p) => { const geo = HOMEBOT.geo(); if (!geo) return null; const C = camera(geo, 1, Object.assign({}, CALM, c), geo.W, geo.H), dep = p[1] + D; return [C.u0 + p[0] * C.kD / dep, C.v0 + (EYE - p[2]) * C.kD / dep, C.kD / dep]; };   // where a place is seen, in CSS px, and how big a unit is there

  return {prepareArm, prepare, mount, unmount, drawArm, draw, setCard, rest, letGo, portraits, warm, pace, where, BOX, POD, STATE, FZ,
    get possible() { return possible(); }, get armReady() { return !!A && !lost(); }, get ready() { return !!G && !lost(); }, get mounted() { return mounted; }, get canvas() { return cv; }, meta: k => k === 'spray' ? A && A.arm.meta : G && G[k].meta,
    state: () => ({arm: !!A, ready: !!G, mounted, mode, frames, scale, size: cv ? [cv.width, cv.height] : null, err: err && String(err.message || err), buffers: !!R || !!K})};
})());
