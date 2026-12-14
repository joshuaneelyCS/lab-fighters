// The bottom bar's rendered light and glass (#nav, css/progression.css): the glass cards, the pool of light under them, its
// rings, the beams, the open card's bloom and the dust in the light; and the same glass for the top bar (#resbar): the
// capsules and the round level badge. Each is a GLSL shader rendered once, here, in headless
// Chrome (no window), not on the phone: light falls off nonlinearly and is tone-mapped (a hot core turns white, its edges
// keep their colour), edges are lit by the room above and the pool below, and noise keeps lines from looking drawn. The page
// only stacks the finished pictures and moves them with transforms and opacity, adding the light ones (plus-lighter).
//
//   node tools/holo_nav.mjs            render every texture into source_assets/nav/holo/<name>.png, then embed them
//   node tools/holo_nav.mjs render     only render (all, or the names given after it)
//   node tools/holo_nav.mjs embed      only embed: source_assets/nav/holo/<name>.png (or .webp) → index.html, as
//                                      --hn-<name> in <style id="holoNavArt">
//
// Externally rendered textures (Blender, an artist's picture) replace any file in source_assets/nav/holo/ and need only
// `embed`: a PNG or WebP at any resolution, in the aspect TEX gives (w × h). Light is light on black or on transparent: the
// page adds it to what's behind (plus-lighter). The ones marked add: true are embedded on black, without alpha, which makes
// them several times smaller; black adds nothing only over something solid, so the page keeps them on the bar's opaque floor.
// The rest (the glass, and the light that rises above the floor: haze, dust, the open card's bloom) keep straight alpha.
import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';
import zlib from 'zlib';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || '/Users/joshuaneely/Desktop/umigo-2.0/node_modules/playwright-core');
const EXE = path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const DIR = path.join(ROOT, 'source_assets/nav/holo');
const HTML = path.join(ROOT, 'index.html');

// ---------- the shaders: shared helpers ----------
const PRE = `#version 300 es
precision highp float;
uniform vec2 R;        // render size, px
uniform float U;       // render px per design px
out vec4 o;
#define PI 3.14159265
const vec3 PINK = vec3(1., .40, .90), VIOLET = vec3(.58, .28, 1.), BLUE = vec3(.24, .40, 1.), CYAN = vec3(.32, .82, 1.);
float h21(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float h11(float n) { return h21(vec2(n, n * 1.618 + 4.7)); }
float vnoise(vec2 p) { vec2 i = floor(p), f = fract(p), u = f * f * (3. - 2. * f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), u.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), u.x), u.y); }
float fbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 5; i++) { s += a * vnoise(p); p = mat2(1.6, 1.2, -1.2, 1.6) * p + 7.3; a *= .5; } return s / .97; }
vec3 tone(vec3 c) { return 1. - exp(-max(c, 0.)); }   // filmic: bright light saturates towards white
vec4 light(vec3 c) { c = tone(c); float a = max(c.r, max(c.g, c.b)); return a < 1e-5 ? vec4(0) : vec4(c / a, a); }   // light on transparent
vec4 tex(vec2 p);
void main() {
  vec2 p = vec2(gl_FragCoord.x, R.y - gl_FragCoord.y) / U;   // design px, y down
  vec4 c = tex(p);
  float n = (h21(gl_FragCoord.xy * 1.37 + 9.1) - .5) / 255.;   // dither the colour (not the alpha, which must stay smooth to stay small): no banding in the soft falloffs
  o = c.a > 1.5 / 255. ? vec4(clamp(c.rgb + n, 0., 1.), c.a) : vec4(0);   // and nothing at all where it's all but invisible
}
`;

// a floor ring/spoke pattern seen at the bar's tilt: circles on the floor look K times as tall as wide
const FLOOR = `const float K = .27;
vec2 floorAt(vec2 q) { return vec2(q.x, q.y / K); }
float gradR(vec2 F, float r) { return length(vec2(F.x / r, F.y / r / K)); }   // |screen gradient of r|: lines keep their on-screen width
`;

// the glass: a slab of smoked glass, w × h (the bar's tiles are 72 × 70), an even rectangle with every corner rounded alike
// (rad) and a rounded bevel round its face, seen a little from above so its front face shows under its foot; drawn with a
// 16 px margin for its halo. Closed, it is cool blue and clear, its edges lit cyan-white by the room. Open, it isn't filled:
// the pool's light (tint: the bar's magenta, or the XP bar's cyan) shines up into it, through its foot and along its edges,
// and its middle stays dark and clear. dense: thicker smoked glass, so what is behind it hardly shows through.
const f2 = v => Number(v).toFixed(2);
const GLASS = ({ on = false, w = 72, h = 70, rad = 10, tint = 'pink', dense = false } = {}) => `
const float ON = ${on ? '1.' : '0.'};
const float RAD = ${f2(rad)};   // every corner rounded alike
const vec2 SZ = vec2(${f2(w)}, ${f2(h)}), HS = SZ * .5;
const vec3 HOT = ${tint === 'cyan' ? 'mix(CYAN, BLUE, .25)' : 'mix(PINK, VIOLET, .3)'};   // the pool's light when open
const vec3 BODY0 = ${tint === 'cyan' ? 'vec3(.02, .07, .16)' : 'vec3(.05, .06, .17)'}, BODY1 = ${tint === 'cyan' ? 'vec3(.06, .20, .36)' : 'vec3(.17, .10, .34)'};
const vec3 SIDE1 = ${tint === 'cyan' ? 'vec3(.04, .12, .24)' : 'vec3(.13, .05, .24)'}, HALO1 = ${tint === 'cyan' ? 'mix(BLUE, CYAN, .6)' : 'mix(VIOLET, PINK, .5)'};
float sdCard(vec2 p) {   // signed distance to the tile's outline, a rounded rectangle (negative inside)
  vec2 q = abs(p - HS) - HS + RAD;
  return length(max(q, 0.)) + min(max(q.x, q.y), 0.) - RAD;
}
float seg(vec2 p, vec2 a, vec2 b) { vec2 pa = p - a, ba = b - a; return length(pa - ba * clamp(dot(pa, ba) / dot(ba, ba), 0., 1.)); }
vec4 tex(vec2 p) {
  vec2 cp = p - 16.;
  const float T = 2.4, W = 3.4;   // the slab's thickness (its front face, under the foot) and its bevel's width
  float px = 1. / U, e = .35, d = sdCard(cp), dS = sdCard(cp - vec2(0., T));
  vec2 n = normalize(vec2(sdCard(cp + vec2(e, 0)) - sdCard(cp - vec2(e, 0)), sdCard(cp + vec2(0, e)) - sdCard(cp - vec2(0, e))) + 1e-6);   // outward, y down
  float inside = smoothstep(px * .8, -px * .8, d), sideM = smoothstep(px * .8, -px * .8, dS) * (1. - inside);
  float x = clamp(cp.x / SZ.x, 0., 1.), y = clamp(cp.y / SZ.y, 0., 1.), din = max(-d, 0.);   // (clamped: pow() of a negative is NaN)
  float top = max(0., -n.y), bot = max(0., n.y), side = abs(n.x);
  vec3 keyC = vec3(.78, .95, 1.), poolC = ON > .5 ? HOT : mix(VIOLET, CYAN, .4);

  // wear: smudges that dim the reflections unevenly, and a few fine scratches that only show where they catch the light
  float smudge = .62 + .7 * fbm(cp * .07 + 3.), scr = 0.;
  for (int i = 0; i < 7; i++) {
    float fi = float(i), an = h11(fi * 7.3 + 3.) * PI, ln = 5. + 15. * h11(fi * 2.9 + 4.);
    vec2 c = vec2(10. + (SZ.x - 20.) * h11(fi * 3.1 + 1.), 8. + (SZ.y - 16.) * h11(fi * 5.7 + 2.)), dir = vec2(cos(an), sin(an)) * ln * .5;
    float sd = seg(cp, c - dir, c + dir);
    scr += exp(-sd * sd / .04) * (.35 + .65 * h11(fi + 9.));
  }

  // the body: cool smoked glass, thicker and so denser and lighter towards its rim, darkest and clearest in the middle
  float rim = exp(-din / 6.5);
  vec3 body = ON > .5 ? mix(BODY0, BODY1, rim) : mix(vec3(.03, .09, .19), vec3(.09, .22, .40), rim);
  body *= .92 + .14 * fbm(cp * .25);
  float ba = inside * mix(${dense ? '.8, .9' : '.38, .72'}, rim) * (.96 + .08 * fbm(cp * .5 + 2.));
  vec3 sideBody = ON > .5 ? SIDE1 : vec3(.04, .08, .15);   // the front face: glass seen edge-on, dark
  float sa = sideM * .86;

  vec3 L = vec3(0);
  // the bevel: a rounded edge, its surface turning from facing you to facing out, lit by the room above and the pool below
  float t = clamp(din / W, 0., 1.), bev = inside * (1. - smoothstep(W - .6, W + .4, din));
  vec3 N = normalize(vec3(n * 1.7 * pow(1. - t, 1.5), 1.)), V = vec3(0, 0, 1);
  vec3 Lk = normalize(vec3(-.45, -.85, .5)), Lp = normalize(vec3(0., .95, .3));   // above and a little left (y is down); straight below
  float specK = pow(max(dot(N, normalize(Lk + V)), 0.), 34.), difK = max(dot(N, Lk), 0.);
  float specP = pow(max(dot(N, normalize(Lp + V)), 0.), 16.), difP = max(dot(N, Lp), 0.);
  L += keyC * (1.5 * specK + .2 * difK) * bev * mix(.55, 1.15, smudge);
  L += poolC * (ON > .5 ? 1.6 : .55) * (specP + .25 * difP) * bev;
  // a crisp bright line right on the outer edge and a fainter one where the bevel meets the face: the glass's thickness
  vec3 edgeC = mix(keyC, poolC, clamp(bot * (ON > .5 ? 1. : .4) + ON * .3, 0., 1.));
  L += edgeC * exp(-pow((d + .45) / .36, 2.)) * (.5 + .75 * top + .3 * side + (ON > .5 ? .9 : .45) * bot) * (.5 + .5 * smudge) * 1.25;
  L += edgeC * exp(-pow((din - W) / .32, 2.)) * inside * (.08 + .3 * top + .1 * side + (ON > .5 ? .45 : .16) * bot);
  L += keyC * .07 * exp(-pow((din - W - 4.) / .6, 2.)) * inside * (top + .4 * bot);   // the rim, faintly reflected inside the glass
  // the face: the room reflected in its top, two specular streaks across it, scratches catching the light
  float face = inside * smoothstep(W - .5, W + 1.5, din), bd = x * .55 + y - .40, bd2 = bd - .12;
  L += keyC * .09 * pow(1. - y, 5.) * face;
  L += vec3(.86, .94, 1.) * (.12 * exp(-bd * bd / .0022) + .045 * exp(-bd * bd / .02)) * smoothstep(.9, .2, y) * face * smudge;
  L += vec3(.86, .94, 1.) * .06 * exp(-bd2 * bd2 / .00035) * smoothstep(.75, .25, y) * face * smudge;
  L += keyC * .05 * scr * face * (1.5 - y);
  // the pool's light coming up through the glass: in at the foot and along the edges, fading fast, so the middle stays dark
  float below = exp(-(1. - y) / (ON > .5 ? .24 : .12)), edges = exp(-din / (ON > .5 ? 4.5 : 2.8));
  L += poolC * inside * (ON > .5 ? 1.05 * below + .6 * edges * (.3 + .7 * y) : .2 * below + .07 * edges * y);
  // the front face: lit through by the pool, brightest along its lower edge
  L += poolC * (ON > .5 ? 1.5 : .5) * (.9 * exp(-pow((dS + .45) / .4, 2.)) * (sideM + exp(-pow(max(dS, 0.) / .5, 2.)) * (1. - inside)) + .3 * sideM);
  // glints where the corners' curves face the light: brightest at the top left
  for (int k = 0; k < 4; k++) {
    vec2 sg = vec2(k == 1 || k == 3 ? 1. : -1., k < 2 ? -1. : 1.), nc = sg * .7071;
    vec2 c = HS + (HS - RAD) * sg + nc * (RAD - .5), tc = vec2(-nc.y, nc.x), g = cp - c;
    float w = k == 0 ? 1. : k == 1 ? .7 : (ON > .5 ? .5 : .22);
    L += (k < 2 ? vec3(1., .97, 1.) : edgeC) * w * (.9 * exp(-dot(g, g) / .9) + .16 * exp(-abs(dot(g, nc)) / .3 - abs(dot(g, tc)) / 3.5));
  }
  // round it: light scattered off the glass, falling off fast and then slowly; open, it pools under the foot
  float out_ = max(min(d, dS), 0.);
  vec3 haloC = ON > .5 ? HALO1 : vec3(.30, .70, 1.);
  float hs = ON > .5 ? mix(.5, 1.6, smoothstep(.15, 1., y)) : mix(.75, .5, y);
  L += haloC * hs * (.3 * exp(-out_ / 2.2) + .13 * exp(-out_ / 7.)) * (1. - inside) * (1. - sideM) * smoothstep(15.5, 7., out_);

  vec3 Lt = tone(L);
  float B = clamp(ba + sa, 0., 1.), la = max(Lt.r, max(Lt.g, Lt.b)), A = clamp(B + la * (1. - B), 0., 1.);
  return A < 1e-5 ? vec4(0) : vec4(clamp((body * ba + sideBody * sa + Lt) / A, 0., 1.), A);
}`;

const BEAM = (on) => `
vec4 tex(vec2 p) {
  float v = p.y / 128., u = p.x / 64. - .5;
  float w = mix(.5, .1, pow(v, .8));                           // it narrows into the pool
  float x = u / w;
  float prof = exp(-x * x * 2.6) * smoothstep(1.05, .75, abs(x));   // a soft shaft, densest in its middle
  float streak = .55 + .6 * fbm(vec2(x * 3.2 + 11., v * 1.4));     // light shafts along its length
  float I = .26 + .95 * pow(v, 2.3) + .4 * exp(-v / .05);          // strongest where it leaves the pool, a touch where it meets the card
  vec3 col = ${on ? 'mix(PINK, VIOLET, .25 + .4 * (1. - v))' : 'mix(CYAN, mix(VIOLET, PINK, .5), smoothstep(.45, 1., v))'};
  return light(col * prof * streak * I * ${on ? '1.7' : '1.25'} * smoothstep(0., .05, v));
}`;

const TEX = {
  // the floor round the pool: rings and spokes lit by it (inverse-square, with a long faint tail), uneven with wear
  floor: { w: 900, h: 240, scale: 2, q: .86, add: true, glsl: FLOOR + `
vec4 tex(vec2 p) {
  vec2 F = floorAt(p - vec2(450., 120.)); float r = length(F) + 1e-3, gr = gradR(F, r);
  float th = atan(F.y, F.x), gth = length(vec2(-F.y, F.x / K)) / (r * r);
  float rr = mod(r - 96., 36.), dr = min(rr, 36. - rr) / gr;            // screen px to the nearest ring
  float st = PI / 12., ds = abs(mod(th + st * .5, st) - st * .5) / gth; // and to the nearest spoke
  float rings = r > 84. ? exp(-dr * dr / .5) : 0., spokes = exp(-ds * ds / .4) * smoothstep(60., 110., r);
  float glow = (r > 84. ? exp(-dr * dr / 10.) : 0.) + exp(-ds * ds / 8.) * smoothstep(60., 110., r);
  float L = 1.4 / (1. + pow(r / 90., 2.)) + .16 * exp(-r / 380.);
  float wear = .5 + .55 * fbm(F * .03 + 3.1);
  vec3 tint = mix(PINK, CYAN * .9, smoothstep(70., 300., r));
  vec3 c = tint * (max(rings * .75, spokes) * 1.15 + glow * .16) * L * wear;
  c += VIOLET * .14 / (1. + pow(r / 70., 2.));                          // the floor itself, washed with the pool's light
  return light(c * smoothstep(470., 240., r));
}` },
  // the emitter: a disc of light, white at its heart, with energy ripples, a bright uneven rim and an inner ring
  disc: { w: 420, h: 120, scale: 2.4, q: .88, add: true, glsl: FLOOR + `
vec4 tex(vec2 p) {
  vec2 F = floorAt(p - vec2(210., 60.)); float r = length(F) + 1e-3, gr = gradR(F, r), th = atan(F.y, F.x);
  vec3 c = mix(PINK, VIOLET, smoothstep(0., 70., r)) * (2.5 * exp(-pow(r / 14., 2.)) + .6 / (1. + pow(r / 30., 2.)));
  c += VIOLET * .2 * (.5 + .5 * sin(r * .42 - 1.)) * smoothstep(80., 24., r) * smoothstep(8., 24., r);
  float d1 = abs(r - 62.) / gr, seg = .55 + .45 * fbm(vec2(th * 3.2, 1.7)), gap = mix(.3, 1., smoothstep(.16, .26, vnoise(vec2(th * 9., 4.))));
  c += mix(PINK, vec3(1., .78, 1.), .3) * (1.3 * exp(-d1 * d1 / .8) + .24 * exp(-d1 / 5.)) * seg * gap;
  float d2 = abs(r - 38.) / gr;
  c += CYAN * (.8 * exp(-d2 * d2 / .55) + .14 * exp(-d2 / 4.)) * (.55 + .45 * fbm(vec2(th * 5., 9.)));
  return light(c * smoothstep(118., 76., r));
}` },
  // a ring of ticks with a broken arc inside it, seen from above (the page flattens and turns it)
  ringa: { w: 340, h: 340, scale: 2.4, q: .86, add: true, glsl: `
vec4 tex(vec2 p) {
  vec2 q = p - 170.; float r = length(q) + 1e-3, th = atan(q.y, q.x), t = th / (2. * PI) + .5;
  float a = t * 90., idx = floor(a), big = step(mod(idx, 6.), .5), w = abs(fract(a) - .5) * (2. * PI * r / 90.);
  float len = mix(5., 11., big), inR = smoothstep(150. - len - .8, 150. - len, r) * smoothstep(150.8, 150., r);
  float tx = .6 + .45 * fbm(vec2(th * 6., 3.));
  vec3 c = CYAN * (1.25 * exp(-w * w / .45) + .14 * exp(-w * w / 5.)) * inR * tx;
  float ar = abs(r - 128.), seg = fract(t * 3. + .08), arcs = smoothstep(.0, .03, seg) * smoothstep(.55, .52, seg);
  c += mix(CYAN, VIOLET, .45) * (1. * exp(-ar * ar / 1.) + .14 * exp(-ar / 5.)) * arcs * tx;
  return light(c);
}` },
  // a dashed ring outside and four short arcs inside: it turns the other way
  ringb: { w: 400, h: 400, scale: 2.2, q: .86, add: true, glsl: `
vec4 tex(vec2 p) {
  vec2 q = p - 200.; float r = length(q) + 1e-3, th = atan(q.y, q.x), t = th / (2. * PI) + .5;
  float dash = smoothstep(.0, .06, fract(t * 64.)) * smoothstep(.62, .56, fract(t * 64.)), dr = abs(r - 186.);
  vec3 c = mix(PINK, VIOLET, .5) * (.8 * exp(-dr * dr / .7) + .1 * exp(-dr / 5.)) * dash * (.55 + .45 * fbm(vec2(th * 4., 2.)));
  float seg = fract(t * 4.), arcs = smoothstep(.0, .02, seg) * smoothstep(.22, .2, seg), ar = abs(r - 100.);
  c += CYAN * (.9 * exp(-ar * ar / .8) + .12 * exp(-ar / 4.)) * arcs * (.6 + .4 * fbm(vec2(th * 7., 5.)));
  return light(c);
}` },
  // the ripple that leaves the emitter's rim and fades
  ripple: { w: 200, h: 200, scale: 2, q: .86, add: true, glsl: `
vec4 tex(vec2 p) {
  vec2 q = p - 100.; float r = length(q), th = atan(q.y, q.x), d = abs(r - 62.);
  return light(mix(PINK, VIOLET, .35) * (1.1 * exp(-d * d / 1.4) + .25 * exp(-d / 6.)) * (.55 + .45 * fbm(vec2(th * 4., 1.))));
}` },
  // the heart of the pool: a hot core with a long soft falloff and a faint anamorphic streak
  flare: { w: 240, h: 80, scale: 2.4, q: .88, add: true, glsl: `
vec4 tex(vec2 p) {
  vec2 q = p - vec2(120., 40.); float rad = length(q * vec2(1., 2.3));
  vec3 c = mix(vec3(1., .82, 1.), PINK, .45) * (2.2 * exp(-pow(rad / 6.5, 2.)) + .55 / (1. + pow(rad / 14., 2.)));
  c += vec3(.72, .6, 1.) * .45 * exp(-abs(q.y) / 1.2) * exp(-abs(q.x) / 50.);
  return light(c * smoothstep(120., 70., length(q * vec2(1., 3.))));
}` },
  // the light rising off the pool into the air: a widening column with faint rays, scattered by the haze
  haze: { w: 360, h: 220, scale: 1, q: .8, glsl: `
vec4 tex(vec2 p) {
  vec2 q = p - vec2(180., 212.); float h = max(-q.y, 0.), spread = 38. + h * .9, x = q.x / spread;
  float body = exp(-x * x * 2.2) * exp(-h / 68.) * smoothstep(-8., 12., h);
  float ang = atan(q.x, h + 34.), rays = (.5 + .5 * fbm(vec2(ang * 15., h * .004))) * (.8 + .2 * vnoise(vec2(ang * 42., 1.)));
  vec3 col = mix(PINK * .9, mix(VIOLET, BLUE, .5), smoothstep(0., 150., h));
  float edge = smoothstep(180., 140., abs(q.x));
  return light(col * body * rays * .95 * edge);
}` },
  // dust and motes caught in the light (it tiles: the page lets it drift up through the light)
  dust: { w: 180, h: 180, scale: 2, q: .8, glsl: `
vec4 tex(vec2 p) {
  vec3 c = vec3(0);
  for (int i = 0; i < 34; i++) {
    float f = float(i) + .5;
    vec2 d = p - vec2(h11(f * 3.1), h11(f * 7.7)) * 180.; d -= 180. * floor(d / 180. + .5);   // the tile wraps round
    float sz = mix(.45, 1.9, pow(h11(f * 1.3), 3.)), b = mix(.2, 1., h11(f * 5.9)), dd = length(d);
    float m = exp(-pow(dd / sz, 2.)) + .22 * exp(-dd / (sz * 2.6));
    if (h11(f * 9.1) > .9) m = smoothstep(4.2, 3.4, dd) * .14 + exp(-pow((dd - 3.6) / .6, 2.)) * .2;   // a few out of focus
    float hue = h11(f * 2.3);
    c += (hue < .45 ? CYAN : hue < .8 ? PINK : vec3(1)) * m * b * 1.5;
  }
  return light(c);
}` },
  // the open card's light: behind the glass, and pooled on the floor beneath it
  bloom: { w: 200, h: 250, scale: 1.2, q: .8, glsl: `
vec4 tex(vec2 p) {   // the open card's light: round its rim and pooled under it, not behind its clear middle
  vec2 a = (p - vec2(100., 112.)) / vec2(64., 60.), b = (p - vec2(100., 226.)) / vec2(80., 15.);
  float r = length(a);
  vec3 c = mix(VIOLET, PINK, .45) * (.34 * exp(-pow((r - 1.02) / .3, 2.)) + .12 / (1. + r * r * 2.5) * smoothstep(.55, 1., r)) * mix(.25, 1., smoothstep(-.9, .4, a.y)) + PINK * (.8 * exp(-dot(b, b) * 1.3) + .22 / (1. + dot(b, b) * 2.2));
  c *= smoothstep(100., 66., abs(p.x - 100.)) * smoothstep(0., 40., p.y) * smoothstep(250., 234., p.y);   // nothing reaches its edges
  return light(c);
}` },
  // the pool's light catching the foot of a card
  lit: { w: 80, h: 22, scale: 3, q: .86, glsl: `
vec4 tex(vec2 p) {
  vec2 q = p - vec2(40., 13.);
  vec3 c = mix(PINK, VIOLET, .3) * (1.1 * exp(-pow(q.y / 2., 2.)) * smoothstep(40., 24., abs(q.x)) + .3 * exp(-abs(q.y) / 4.5) * smoothstep(40., 8., abs(q.x)));
  return light(c);
}` },
  // a soft highlight that slides across the open card now and then
  glint: { w: 40, h: 140, scale: 2, q: .86, glsl: `
vec4 tex(vec2 p) {
  float d = abs(p.x - 20. + (p.y - 70.) * .32);
  return light(vec3(1., .92, 1.) * (.55 * exp(-d * d / 9.) + .15 * exp(-d / 6.)) * smoothstep(0., 30., p.y) * smoothstep(140., 110., p.y));
}` },
  card: { w: 104, h: 102, scale: 3, q: .88, glsl: GLASS() },
  cardon: { w: 104, h: 102, scale: 3, q: .88, glsl: GLASS({ on: true }) },
  // the same glass at the top of Home, the Lab and the Shop (#resbar): the capsules your level's XP, credits and U-Bucks sit in
  // (100 × 32, stretched to each one's width by its middle: border-image, so its rounded ends keep their shape), and the round
  // badge your level sits in, lit from inside with the XP bar's cyan
  pill: { w: 132, h: 64, scale: 3, q: .88, glsl: GLASS({ w: 100, h: 32, rad: 11 }) },
  orb: { w: 76, h: 76, scale: 3, q: .88, glsl: GLASS({ on: true, tint: 'cyan', w: 44, h: 44, rad: 22, dense: true }) },
  beam: { w: 64, h: 128, scale: 2, q: .84, add: true, glsl: BEAM(false) },
  beamon: { w: 64, h: 128, scale: 2, q: .84, add: true, glsl: BEAM(true) },
};

// ---------- a straight-alpha PNG writer (the canvas would premultiply and lose the faint edges of the light) ----------
const CRC = new Int32Array(256).map((_, n) => { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xedb88320 ^ (c >>> 1) : c >>> 1; return c; });
const crc = b => { let c = -1; for (const x of b) c = CRC[(c ^ x) & 255] ^ (c >>> 8); return (c ^ -1) >>> 0; };
const chunk = (t, d) => { const l = Buffer.alloc(4); l.writeUInt32BE(d.length); const td = Buffer.concat([Buffer.from(t), d]); const c = Buffer.alloc(4); c.writeUInt32BE(crc(td)); return Buffer.concat([l, td, c]); };
function png(w, h, rgba) {
  const raw = Buffer.alloc((w * 4 + 1) * h);
  for (let y = 0; y < h; y++) { raw[y * (w * 4 + 1)] = 0; Buffer.from(rgba.buffer, rgba.byteOffset + y * w * 4, w * 4).copy(raw, y * (w * 4 + 1) + 1); }
  const ih = Buffer.alloc(13); ih.writeUInt32BE(w, 0); ih.writeUInt32BE(h, 4); ih[8] = 8; ih[9] = 6;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', ih), chunk('IDAT', zlib.deflateSync(raw, { level: 9 })), chunk('IEND', Buffer.alloc(0))]);
}

async function browser() {
  for (const args of [['--enable-gpu', '--use-angle=metal'], ['--use-angle=swiftshader', '--enable-unsafe-swiftshader']]) {
    try { const b = await chromium.launch({ executablePath: EXE, headless: true, args }); const p = await b.newPage(); if (await p.evaluate(() => !!document.createElement('canvas').getContext('webgl2'))) return { b, p }; await b.close(); } catch (e) {}
  }
  throw new Error('no WebGL2 in headless Chrome');
}

async function render(names) {
  fs.mkdirSync(DIR, { recursive: true });
  const { b, p } = await browser();
  for (const name of names) {
    const t = TEX[name], W = Math.round(t.w * t.scale), H = Math.round(t.h * t.scale);
    const out = await p.evaluate(({ src, W, H, U }) => {
      const c = document.createElement('canvas'); c.width = W; c.height = H;
      const g = c.getContext('webgl2', { premultipliedAlpha: false, preserveDrawingBuffer: true, antialias: false });
      const sh = (type, s) => { const x = g.createShader(type); g.shaderSource(x, s); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(x)); return x; };
      const pr = g.createProgram(); g.attachShader(pr, sh(g.VERTEX_SHADER, '#version 300 es\nin vec2 a; void main() { gl_Position = vec4(a, 0, 1); }')); g.attachShader(pr, sh(g.FRAGMENT_SHADER, src)); g.linkProgram(pr); g.useProgram(pr);
      g.bindBuffer(g.ARRAY_BUFFER, g.createBuffer()); g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), g.STATIC_DRAW);
      const a = g.getAttribLocation(pr, 'a'); g.enableVertexAttribArray(a); g.vertexAttribPointer(a, 2, g.FLOAT, false, 0, 0);
      g.uniform2f(g.getUniformLocation(pr, 'R'), W, H); g.uniform1f(g.getUniformLocation(pr, 'U'), U);
      g.viewport(0, 0, W, H); g.disable(g.BLEND); g.drawArrays(g.TRIANGLES, 0, 3);
      const px = new Uint8Array(W * H * 4); g.readPixels(0, 0, W, H, g.RGBA, g.UNSIGNED_BYTE, px);
      const flip = new Uint8Array(W * H * 4); for (let y = 0; y < H; y++) flip.set(px.subarray((H - 1 - y) * W * 4, (H - y) * W * 4), y * W * 4);
      let s = ''; for (let i = 0; i < flip.length; i += 0x8000) s += String.fromCharCode.apply(null, flip.subarray(i, i + 0x8000)); return btoa(s);
    }, { src: PRE + t.glsl, W, H, U: t.scale });
    fs.writeFileSync(path.join(DIR, name + '.png'), png(W, H, new Uint8Array(Buffer.from(out, 'base64'))));
    console.log(`rendered ${name}  ${W}×${H}`);
  }
  await b.close();
}

async function embed() {
  const { b, p } = await browser();
  let css = '';
  for (const [name, t] of Object.entries(TEX)) {
    const file = ['.png', '.webp'].map(x => path.join(DIR, name + x)).find(f => fs.existsSync(f));
    if (!file) throw new Error(`missing ${name}: render it (node tools/holo_nav.mjs render ${name}) or put source_assets/nav/holo/${name}.png there`);
    const src = `data:image/${file.endsWith('.png') ? 'png' : 'webp'};base64,` + fs.readFileSync(file).toString('base64');
    const url = await p.evaluate(async ({ src, w, h, scale, q, add }) => {   // re-encode as WebP, no bigger than this texture needs
      const im = new Image(); im.src = src; await im.decode();
      const k = Math.min(1, (w * scale) / im.naturalWidth), c = document.createElement('canvas');
      c.width = Math.round(im.naturalWidth * k); c.height = Math.round(im.naturalHeight * k);
      const x = c.getContext('2d'); x.imageSmoothingQuality = 'high';
      if (add) { x.fillStyle = '#000'; x.fillRect(0, 0, c.width, c.height); }   // light is added, so on black it needs no alpha at all: a fraction of the bytes
      x.drawImage(im, 0, 0, c.width, c.height);
      return c.toDataURL('image/webp', q);
    }, { src, w: t.w, h: t.h, scale: t.scale, q: t.q, add: !!t.add });
    css += `--hn-${name}:url(${url});`;
    console.log(`embedded ${name}  ${(url.length / 1024).toFixed(1)} KB`);
  }
  await b.close();
  const tag = `<style id="holoNavArt">:root{${css}}</style>`;
  let html = fs.readFileSync(HTML, 'utf8');
  const old = /<style id="holoNavArt">.*?<\/style>/s;
  if (old.test(html)) html = html.replace(old, () => tag);
  else {
    const at = html.indexOf('</head>');
    if (at < 0) throw new Error('no place for the textures: index.html has no </head>');
    html = html.slice(0, at) + '<!-- the bottom bar\'s rendered light and glass (tools/holo_nav.mjs) -->\n' + tag + '\n' + html.slice(at);
  }
  fs.writeFileSync(HTML, html);
  console.log(`index.html: ${(tag.length / 1024).toFixed(0)} KB of textures`);
}

const [cmd = 'all', ...rest] = process.argv.slice(2);
const names = rest.length ? rest : Object.keys(TEX);
for (const n of names) if (!TEX[n]) throw new Error('no texture called ' + n);
if (cmd === 'render' || cmd === 'all') await render(names);
if (cmd === 'embed' || cmd === 'all') await embed();
