// Home's name plate, 2: the sheet of neon glass and the light that throws it, drawn by a shader (exact shapes, every edge lit by its
// distance), and the projector's picture packed beside them: media/plate/{glass,beam,projector}.webp, for js/ui/plate.js.
//   node tools/home_plate/plate.mjs projector.png      (projector.png: tools/home_plate/projector.py). Headless, no windows.
// Everything is in the plate's own units: a CSS pixel on a 393-wide phone, from the screen's left edge and the plate's top.
import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const OUT = path.join(path.dirname(fileURLToPath(import.meta.url)), '../../media/plate'); fs.mkdirSync(OUT, { recursive: true });
const K = 3.5, BOX = [0, -22, 322, 88];                    // pixels to a unit, and the picture's box: the plate and the room its glow needs (GLASS in js/ui/plate.js)

const FS = `#version 300 es
precision highp float; out vec4 o; uniform vec4 uBox; uniform float uK, uLayer;
const vec3 VIO = vec3(.66, .16, 1.), MAG = vec3(1., .12, .86), CYA = vec3(.10, .88, 1.), ICE = vec3(.80, .98, 1.);
float poly(vec2 p, vec2 v[8], int n) {                     // how far p is from the shape's edge: below zero inside it
  float d = dot(p - v[0], p - v[0]), s = 1.; for (int i = 0, j = n - 1; i < n; j = i, i++) { vec2 e = v[j] - v[i], w = p - v[i], b = w - e * clamp(dot(w, e) / dot(e, e), 0., 1.); d = min(d, dot(b, b));
    bvec3 c = bvec3(p.y >= v[i].y, p.y < v[j].y, e.x * w.y > e.y * w.x); if (all(c) || all(not(c))) s = -s; } return s * sqrt(d); }
float seg(vec2 p, vec2 a, vec2 b) { vec2 w = p - a, e = b - a; return length(w - e * clamp(dot(w, e) / dot(e, e), 0., 1.)); }
float hash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float line(float d, float w) { float a = .5 / uK; return smoothstep(w + a, w - a, abs(d)); }
vec4 over(vec4 a, vec4 b) { return vec4(a.rgb * a.a + b.rgb * b.a * (1. - a.a), a.a + b.a * (1. - a.a)) / vec2(max(a.a + b.a * (1. - a.a), 1e-5), 1.).xxxy; }
const vec2 LENS = vec2(19.5, 31.); const float LH = 12.6;   // the light leaves the lens here, this far up and down
void main() {
  vec2 p = uBox.xy + vec2(gl_FragCoord.x, uBox.w * uK - gl_FragCoord.y) / uK; vec3 c = vec3(0.); float a = 0.;
  // the sheet, rounded a little: its left end is where the light becomes glass
  vec2 v[8]; v[0] = vec2(52., 1.6); v[1] = vec2(284., 4.4); v[2] = vec2(294.4, 15.4); v[3] = vec2(258.2, 62.4); v[4] = vec2(54., 63.4); v[5] = vec2(22., 43.); v[6] = vec2(22., 19.); v[7] = v[6];
  const float R = 2.4; vec2 q[8]; q[0] = v[0] + vec2(1., R); q[1] = v[1] + vec2(-R * .42, R); q[2] = v[2] + vec2(-R * 1.18, R * .06); q[3] = v[3] + vec2(-R * .5, -R); q[4] = v[4] + vec2(R * .4, -R); q[5] = v[5] + vec2(R, -R * .5); q[6] = v[6] + vec2(R, R * .5); q[7] = q[6];
  float d = poly(p, q, 7) - R, far = smoothstep(150., 280., p.x), near = smoothstep(120., 22., p.x), born = smoothstep(24., 78., p.x);
  if (uLayer < .5) {                                       // ---- the glass
    float in_ = smoothstep(.5 / uK, -.5 / uK, d), low = clamp(p.y / 64., 0., 1.);
    // dark, deep violet glass, clearer toward its middle; the right end lit violet from inside, the left by the beam
    vec3 body = mix(vec3(.050, .030, .135), vec3(.030, .050, .130), far); float k = .60;
    float e = exp(d / 9.), e2 = exp(d / 3.2); vec3 rim = mix(VIO, mix(VIO, CYA, .62), far);
    body += rim * e * mix(.16, .30, far) + vec3(.30, .10, .95) * .42 * exp(-length((p - vec2(262., 46.)) * vec2(.034, .05)) * 1.5); k += .16 * e;
    body += mix(MAG, VIO, .55) * near * .26;
    // what it reflects of the room: two soft bars of light crossing it at a slant, and a sheen under its top edge
    float s = p.x + p.y * .62; body += vec3(.55, .72, 1.) * (.060 * smoothstep(196., 201., s) * smoothstep(232., 214., s) + .034 * smoothstep(237., 239., s) * smoothstep(247., 244., s));
    body += vec3(.62, .60, 1.) * .10 * smoothstep(17., 0., p.y - 2.) * smoothstep(40., 130., p.x);
    // projected light: hair-fine scan lines, a little grain
    body *= 1. + .05 * sin(p.y * 3.14159 * 1.0); body += (noise(p * 3.1) - .5) * .012;
    a = in_ * k * mix(.0, 1., born); c = body;
    // the glass has a thickness: a second, fainter edge inside the first
    vec3 neon = mix(mix(MAG, VIO, smoothstep(20., 110., p.x)), CYA, smoothstep(120., 236., p.x + (p.y - 32.) * .5));
    float str = mix(.40, 1., smoothstep(150., 262., p.x)) * smoothstep(18., 60., p.x) ; str = max(str, .34 * smoothstep(20., 60., p.x));
    float inner = line(d + 3.1, .28) * .30 * str * born; vec4 L = vec4(neon, inner);
    // the neon itself: a hot core, its colour, its halo inside and out
    float hot = line(d, .34), tube = line(d, .80), halo = exp(-abs(d) / 1.9) * .60 + exp(-abs(d) / 6.2) * .26;
    vec4 col = vec4(c, a); col = over(L, col); col = over(vec4(neon, halo * str * (d > 0. ? .92 : .62)), col); col = over(vec4(mix(neon, vec3(1.), .16), tube * (.42 + .58 * str) * smoothstep(20., 56., p.x)), col); col = over(vec4(mix(neon, ICE, .78), hot * str * str), col);
    // the corners that catch the light
    for (int i = 0; i < 2; i++) { vec2 g = i == 0 ? vec2(292.8, 15.5) : vec2(257.2, 61.2); float r = length(p - g); col = over(vec4(mix(CYA, vec3(1.), .55), (.85 * exp(-r * r / 3.2) + .26 * exp(-r / 4.2)) * (i == 0 ? 1. : .72)), col); }
    // the level's badge: its own small pane with cut corners
    vec2 b[8]; b[0] = vec2(207.6, 10.); b[1] = vec2(251., 10.); b[2] = vec2(256.6, 15.4); b[3] = vec2(256.6, 22.6); b[4] = vec2(251., 28.); b[5] = vec2(207.6, 28.); b[6] = vec2(202., 22.6); b[7] = vec2(202., 15.4);
    vec2 bc[8]; for (int i = 0; i < 8; i++) { vec2 m = vec2(229.3, 19.); bc[i] = b[i] + (m - b[i]) * vec2(.055, .15); } float bd = poly(p, bc, 8) - 1.4;
    col = over(vec4(mix(vec3(.02, .10, .17), CYA * .55, smoothstep(26., 8., p.y) * .30), smoothstep(.15, -.15, bd) * .58), col); col = over(vec4(CYA, exp(-abs(bd) / 1.5) * .42 + exp(-abs(bd) / 4.5) * .13), col); col = over(vec4(mix(CYA, ICE, .35), line(bd, .52) * .95), col);
    // the track the progress runs in (js/ui/plate.js: BAR)
    vec2 t = p - vec2(clamp(p.x, 68., 246.), 38.6); float td = length(t) - 3.3; vec3 tc = mix(MAG, VIO, smoothstep(90., 240., p.x));
    col = over(vec4(vec3(.018, .008, .05), smoothstep(.15, -.15, td) * .74), col); col = over(vec4(tc, exp(-abs(td) / 1.7) * .22), col); col = over(vec4(mix(tc, vec3(1.), .18), line(td, .34) * .80), col);
    float gone = smoothstep(0., 5., min(min(p.x - uBox.x + 99., uBox.x + uBox.z - p.x), min(p.y - uBox.y, uBox.y + uBox.w - p.y))); col.a *= gone * smoothstep(.45, 1., smoothstep(14., 46., p.x)); o = col;
  } else {                                                 // ---- the light: out of the lens, fanning into the glass, in shafts, with the dust it finds
    vec2 r = p - LENS; float x = max(r.x, 0.), half_ = LH + x * .56, y = r.y / half_, w = smoothstep(1.02, .80, abs(y));
    float ang = atan(r.y, r.x + 17.), sh = .0; sh += .55 * noise(vec2(ang * 13., 1.7)) + .45 * noise(vec2(ang * 31., 5.1)); sh = smoothstep(.22, .92, sh);
    float fall = exp(-x / 25.) * .95 + exp(-x / 70.) * .20, beam = w * fall * mix(.42, 1.25, sh) * smoothstep(-1.5, 2.5, r.x);
    // it spills past the glass above and below in a few thin rays
    float ray = 0.; for (int i = 0; i < 5; i++) { float g = i == 0 ? -.64 : i == 1 ? -.50 : i == 2 ? -.33 : i == 3 ? .55 : .41; float z = ang - g * 1.28; ray += exp(-z * z / (i % 2 == 0 ? .0011 : .00042)) * (i < 3 ? 1. : .62); } ray *= exp(-x / 22.) * smoothstep(2., 12., x);
    beam += ray * .55; float core = exp(-length(r * vec2(.17, .075)) * 1.25) * .95 + exp(-length(r * vec2(.07, .042)) * 1.3) * .42;
    vec3 col = mix(mix(MAG, VIO, smoothstep(4., 62., x)), vec3(1., .80, 1.), clamp(core * .62 - .10, 0., .85)); a = 1. - exp(-(beam * 1.05 + core * step(-30., r.x)));
    for (int i = 0; i < 26; i++) { vec2 h = vec2(hash(vec2(float(i), 3.)), hash(vec2(float(i), 9.))), g = LENS + vec2(6. + h.x * 62., 0.); g.y += (h.y * 2. - 1.) * (LH + (g.x - LENS.x) * .52); float z = length(p - g), q_ = .30 + .42 * hash(vec2(float(i), 21.)); float m = exp(-z * z / (q_ * q_)) * (.85 - .7 * h.x); col = mix(col, vec3(1., .88, 1.), m); a = max(a, m); }
    a *= smoothstep(0., 9., uBox.x + uBox.z - p.x) * smoothstep(0., 6., min(p.y - uBox.y, uBox.y + uBox.w - p.y)); o = vec4(col, clamp(a, 0., 1.) * .92);
  }
  o.rgb = clamp(o.rgb, 0., 1.); o.rgb += (hash(gl_FragCoord.xy) - .5) / 255.;
}`;
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const page = await browser.newPage();
const save = (name, url) => { const b = Buffer.from(url.split(',')[1], 'base64'); fs.writeFileSync(path.join(OUT, name), b); console.log(name, b.length); };
for (const [i, name, q] of [[0, 'glass', .94], [1, 'beam', .90]]) {
  const r = await page.evaluate(([fs, box, K, layer, q]) => {
    const [x, y, X, Y] = box, w = Math.round((X - x) * K), h = Math.round((Y - y) * K), c = document.createElement('canvas'); c.width = w; c.height = h;
    const gl = c.getContext('webgl2', { premultipliedAlpha: false, preserveDrawingBuffer: true, antialias: false }), p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, '#version 300 es\nvoid main(){vec2 v=vec2(gl_VertexID%2,gl_VertexID/2)*4.-1.;gl_Position=vec4(v,0.,1.);}'], [gl.FRAGMENT_SHADER, fs]]) { const z = gl.createShader(t); gl.shaderSource(z, s); gl.compileShader(z); if (!gl.getShaderParameter(z, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(z)); gl.attachShader(p, z); }
    gl.linkProgram(p); gl.useProgram(p); gl.viewport(0, 0, w, h); gl.uniform4f(gl.getUniformLocation(p, 'uBox'), x, y, X - x, Y - y); gl.uniform1f(gl.getUniformLocation(p, 'uK'), K); gl.uniform1f(gl.getUniformLocation(p, 'uLayer'), layer);
    gl.drawArrays(gl.TRIANGLES, 0, 3); return [w, h, c.toDataURL('image/webp', q)];
  }, [FS, i ? [BOX[0], BOX[1], 161, BOX[3]] : BOX, K, i, q]);
  console.log(name, r[0] + 'x' + r[1]); save(name + '.webp', r[2]);
}
if (process.argv[2]) save('projector.webp', await page.evaluate(async ([b, k]) => {
  const i = new Image(); i.src = 'data:image/png;base64,' + b; await i.decode(); const c = document.createElement('canvas'); c.width = Math.round(i.naturalWidth * k); c.height = Math.round(i.naturalHeight * k);
  const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(i, 0, 0, c.width, c.height); return c.toDataURL('image/webp', .92);
}, [fs.readFileSync(process.argv[2]).toString('base64'), .4]));
await browser.close();
