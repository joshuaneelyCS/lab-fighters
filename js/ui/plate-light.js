// The light of your name plate on Home, live (js/ui/plate.js makes it and tells it when): one small WebGL canvas over the projector and
// its glass. All of it starts at the lens, in the projector's front:
//   The beam        smoky air lit in moving shafts, split a little into its colours at their edges, from the lens out to the glass's corners,
//                   and on, faintly, inside the sheet. A soft sheet of light sweeps through it, up and down: what draws the glass.
//   The lens        burns: a white core, its bloom on the housing and the wall, a wide flare across it and a faint ring round it.
//   Dust            drifts out through the beam and is only seen where a shaft finds it.
//   Pulses          every few seconds light runs from the projector along both edges of the glass and meets at its tip.
//   The glitch      every so often the projection slips: the glass and its words, redrawn here from a picture of them, tear into bands that
//                   jump sideways, split into red and blue, drop out and roll, while the lens surges; then it locks on again.
// It only adds light (it hides nothing), except in a glitch, when the plate's own glass stands aside for this one. Without WebGL2, or
// with reduced motion, there is none of this and the plate keeps its still picture of the beam (media/plate/beam.webp).
// Units: the plate's (js/ui/plate.js): a CSS pixel on a 393-wide phone, from the screen's left edge and the plate's top.
window.LFPlateLight = (() => {
  const BOX = [-6, -30, 306, 98];                                 // what the canvas covers
  const FS = `#version 300 es
precision highp float; out vec4 o; uniform vec4 uBox, uGl; uniform float uK, uH, uT, uOn, uPow, uG, uN, uRoll, uSync, uPulse; uniform sampler2D uTex;
const vec3 VIO = vec3(.58, .18, 1.), MAG = vec3(1., .16, .86), CYA = vec3(.14, .86, 1.);
const vec2 L = vec2(14.6, 31.2); const float LH = 12.4;    // the lens: its middle, and how far the slit runs up and down from it
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { return noise(p) * .56 + noise(p * 2.07 + 17.) * .29 + noise(p * 4.3 + 5.) * .15; }
float seg(vec2 p, vec2 a, vec2 b) { vec2 w = p - a, e = b - a; return length(w - e * clamp(dot(w, e) / dot(e, e), 0., 1.)); }
float at(float x) { return LH + min(x, 38.) * .483; }      // half the beam's height, x out from the lens: open to the glass's corners, then inside the sheet
float shaft(float v, float t, float fine) { float n = noise(vec2(v * 3.7 + t * .13, t * .24)) * .52 + noise(vec2(v * 8.6 - t * .19, t * .43 + 7.)) * mix(.16, .33, fine) + noise(vec2(v * 21. + t * .24, t * .8 + 3.)) * .15 * fine + (1. - fine) * .16; return smoothstep(.34, .72, n); }
// the glass's two long edges: how far p is from one, and how far along it from the projector (0 to 1 at the tip)
vec2 edge(vec2 p, vec2 a, vec2 b, vec2 c) { vec2 e = b - a, f = c - b; float l = length(e), m = length(f), s = clamp(dot(p - a, e) / (l * l), 0., 1.), q = clamp(dot(p - b, f) / (m * m), 0., 1.);
  float d = length(p - a - e * s), g = length(p - b - f * q); return d < g ? vec2(d, s * l / (l + m)) : vec2(g, (l + q * m) / (l + m)); }
vec3 light(vec2 p, out float fog) {
  fog = 0.;
  float t = uT; vec2 r = p - L; float x = max(r.x, 0.), h = at(x), v = r.y / h; vec3 c = vec3(0.);
  float front = smoothstep(-1., 5., r.x), sheet = smoothstep(52., 34., x), inside = smoothstep(1.05, .80, abs(v));
  // the beam
  if (r.x > -1.) {
    float fine = smoothstep(70., 24., x); vec3 s = vec3(shaft(v * .955 + .02, t, fine), shaft(v, t, fine), shaft(v * 1.045 - .02, t, fine)), base = mix(vec3(1., .20, .84), VIO, smoothstep(10., 64., x));
    float warp = fbm(p * .055 + vec2(-t * .16, t * .05)), smoke = fbm(p * vec2(.075, .10) + vec2(-t * .42, t * .06) + warp * 1.7); smoke = .46 + 1.15 * smoothstep(.24, .76, smoke);
    float fall = exp(-x / 27.) * 1.30 + exp(-x / 92.) * mix(.085, .42, sheet); vec3 beam = base * mix(vec3(.20), vec3(1.9), s) * smoke * fall * inside * front;
    c += beam + vec3(1., .80, 1.) * pow(s.g, 2.) * exp(-x / 13.) * .75 * inside * front; fog = clamp((.42 + .58 * s.g) * smoke * exp(-x / 34.) * 1.15, 0., .80) * inside * front * smoothstep(58., 30., x);
    float out_ = max(abs(v) - .92, 0.); c += base * exp(-out_ * out_ * 26.) * step(.0001, out_) * exp(-x / 26.) * .46 * front * smoke;     // what spills past the glass
    float sw = sin(t * 1.12) * .90 + sin(t * .47) * .06, z = (v - sw) * h; vec3 sc = mix(vec3(1., .74, 1.), mix(VIO, CYA, smoothstep(60., 210., x)), smoothstep(0., 46., x));
    c += sc * (exp(-z * z / 1.5) * .50 + exp(-abs(z) / 4.2) * .20) * (exp(-x / 30.) * .9 + .16 * smoothstep(272., 120., x)) * inside * front;     // the sheet of light that draws it
    // what the light does inside the glass: slow, bright ripples, strongest at the beam's end
    float w = 1. - abs(2. * noise(p * vec2(.085, .13) + vec2(-t * .55, t * .12) + warp) - 1.); c += mix(MAG, VIO, .6) * pow(w, 7.) * .22 * inside * smoothstep(30., 46., x) * smoothstep(170., 60., x);
  }
  // dust: each grain drifts out along the beam, and shows by the shaft it is in
  if (r.x > -2. && r.x < 100. && abs(r.y) < 36.) for (int i = 0; i < 22; i++) {
    float f = float(i), a = hash(vec2(f, 3.1)), b = hash(vec2(f, 9.7)), e = hash(vec2(f, 21.3)), k = fract(b + t * (.014 + .030 * a)), mx = 3. + k * 84., mv = (e * 2. - 1.) * .86 + .10 * sin(t * (.5 + a) + f * 1.7);
    vec2 m = p - L - vec2(mx, mv * at(mx) + 1.4 * sin(t * .8 + f)); float z = dot(m, m); bool big = i % 7 == 0; float R = big ? 1.75 : .40 + .34 * a;
    float lit = sin(k * 3.1416) * (.22 + 1.1 * shaft(mv, t, 1.)) * (.62 + .38 * sin(t * (2. + 3. * a) + f * 2.4)) * exp(-mx / 74.);
    c += mix(vec3(1., .66, 1.), vec3(.72, .84, 1.), b) * lit * (big ? smoothstep(R * R, R * R * .55, z) * .20 : exp(-z / (R * R)) * 1.7 + exp(-sqrt(z) / 1.6) * .16);
  }
  // the lens
  float d = seg(p, vec2(13.4, 19.6), vec2(13.4, 42.8)), br = .88 + .24 * noise(vec2(t * 2.3, 4.)), q = length((p - vec2(13.4, 31.2)) * vec2(1., .74));
  c += (vec3(1., .86, 1.) * exp(-d * d / 2.6) * (.55 + .5 * noise(vec2(p.y * .42, t * 2.6))) + MAG * exp(-d / 4.6) * .80 + mix(MAG, VIO, .45) * exp(-d / 15.) * .46 + VIO * exp(-d / 34.) * .16) * br;
  float fy = p.y - 31.2, fx = abs(p.x - 13.4); c += mix(vec3(1., .70, 1.), VIO, smoothstep(4., 50., fx)) * (exp(-fy * fy / 2.2) * .42 + exp(-abs(fy) / 6.) * .16) * exp(-fx / 27.) * br;
  float an = atan(fy, fx); c += mix(MAG, vec3(1., .8, 1.), .4) * exp(-q / 12.) * .30 * smoothstep(.35, .95, noise(vec2(an * 2.6 + 9., t * .33))) * smoothstep(-4., 9., fx);      // the star the bare slit throws
  vec3 ring = vec3(q) - vec3(25.6, 24.4, 23.2); c += exp(-ring * ring / 2.6) * .11 * (.4 + .9 * noise(vec2(atan(fy, p.x - 13.4) * 3., t * .5)));
  // light running out along the glass's edges, to its tip
  if (uPulse >= 0.) { vec2 A = edge(p, vec2(24., 18.), vec2(53., 1.7), vec2(284., 4.4)), B = edge(p, vec2(24., 44.), vec2(54., 63.3), vec2(258.2, 62.4));
    if (p.x > 271.) { vec2 T = edge(p, vec2(53., 1.7), vec2(284., 4.4), vec2(294., 15.4)); if (T.x < A.x) A = vec2(T.x, .955 + .045 * smoothstep(284., 294., p.x)); else A.y *= .955; } else A.y *= .955;
    vec2 C = edge(p, vec2(54., 63.3), vec2(258.2, 62.4), vec2(294., 15.4)); if (C.x < B.x && p.x > 60.) B = vec2(C.x, .12 + .88 * C.y); else B.y *= .80;
    for (int i = 0; i < 2; i++) { vec2 e = i == 0 ? A : B; float g = uPulse - e.y, tail = g < 0. ? exp(g * 90.) : exp(-g * 11.); vec3 k = mix(MAG, CYA, smoothstep(.25, .85, e.y));
      c += (mix(k, vec3(1.), .55) * exp(-e.x * e.x / .9) * 1.1 + k * exp(-e.x / 3.4) * .42) * tail * smoothstep(1.35, 1., uPulse); }
    float tip = length(p - vec2(293., 15.4)), f = uPulse - .98; c += CYA * exp(-tip / 6.) * .9 * (f < 0. ? exp(f * 40.) : exp(-f * 9.)); }
  return c;
}
vec4 tex(vec2 p) { vec2 q = (p - uGl.xy) / uGl.zw; return q.x < 0. || q.y < 0. || q.x > 1. || q.y > 1. ? vec4(0.) : texture(uTex, q); }
void main() {
  vec2 p = uBox.xy + vec2(gl_FragCoord.x, uH - gl_FragCoord.y) / uK; vec4 g = vec4(0.); float n = uN, bright = uPow, fog;
  vec3 c = light(p, fog) * uOn * bright; fog *= min(uOn * bright, 1.);      // (lit smoke also hides a little of what is behind it)
  if (uG >= 0.) {                                          // ---- slipping: the glass from its picture, torn
    vec2 q = p; q.y += uRoll; float big = floor(q.y / (7. + 9. * hash(vec2(n, 1.))) + hash(vec2(n, 2.)) * 5.), small = floor(q.y / 2.1), x = 0.;
    if (hash(vec2(big, n + .3)) > 1. - .62 * uG) x += (hash(vec2(big, n + 5.1)) - .5) * 34. * uG;
    if (hash(vec2(small, n + .7)) > 1. - .30 * uG) x += (hash(vec2(small, n + 8.3)) - .5) * 15. * uG;
    x += (noise(vec2(q.y * .9, n * 3.1)) - .5) * 2.4 * uG; q.x += x;
    float s = (.7 + 3.4 * hash(vec2(n, 6.))) * uG + abs(x) * .06; vec4 R = tex(q + vec2(s, 0.)), G = tex(q), B = tex(q - vec2(s, 0.));
    g = vec4(R.r, G.g, B.b, max(G.a, max(R.a, B.a) * .8));
    float drop = hash(vec2(big, n + 12.)) < .20 * uG ? .10 : 1.; drop *= hash(vec2(small, n + 15.)) < .10 * uG ? .25 : 1.; g *= drop;      // bands that lose the signal
    g.rgb *= mix(1., .60 + .62 * hash(vec2(n, 3.)), uG); g *= 1. - uG * .30 * (.5 + .5 * sin(p.y * 4.2 + uT * 46.));      // the picture's lines, rolling
    vec2 cell = floor(vec2(q.x / 15., q.y / 3.4)); if (hash(cell + n * 1.7) > 1. - .030 * uG && tex(p).a > .3) { vec3 k = hash(cell + n) > .5 ? CYA : MAG; g = mix(g, vec4(k * .9, .9), .62); }      // a block that comes out wrong
    g.rgb += (hash(gl_FragCoord.xy * .013 + n) - .5) * .20 * uG * g.a;
    if (uSync >= 0.) { float y = mix(-4., 68., uSync), z = p.y - y, w = smoothstep(20., 60., p.x) * smoothstep(298., 262., p.x) * smoothstep(-2., 4., p.y) * smoothstep(66., 60., p.y); c += (vec3(.9, .85, 1.) * exp(-z * z / 1.2) * .8 + VIO * exp(-abs(z) / (z < 0. ? 13. : 2.)) * .40) * w; }      // and locks on again, from the top down
  }
  // where the power dips, the lens itself goes dim
  float dim = clamp((.72 - bright) * 1.5, 0., .8) * smoothstep(2.6, 1.4, seg(p, vec2(13.4, 18.4), vec2(13.4, 44.))) * step(.001, uOn);
  vec2 e = smoothstep(vec2(0.), vec2(7., 8.), min(p - uBox.xy + vec2(99., 0.), uBox.xy + uBox.zw - p)); c = (1. - exp(-c * 1.12)) * e.x * e.y;
  c += (hash(gl_FragCoord.xy * .017) - .5) / 255. * step(.004, max(c.r, c.b));
  g *= 1. - fog * .5; dim = max(dim, fog * e.x * e.y); o = vec4(g.rgb * (1. - dim) + max(c, 0.), g.a + dim * (1. - g.a));        // (light with little or no alpha of its own: the page adds it)
}`;
  const lerp = (ks, t) => { let i = 1; while (i < ks.length - 1 && t > ks[i][0]) i++; const [a, x] = ks[i - 1], [b, y] = ks[i]; return x + (y - x) * Math.min(1, Math.max(0, (t - a) / (b - a || 1))); };
  // its light as it strikes (ms, power), and as it goes out
  const STRIKE = [[0, 0], [50, 1.5], [110, .15], [170, 1.1], [240, .5], [330, 1.9], [620, 1.35], [1000, 1]], OUT = [[0, 1], [70, 1.5], [200, 0]];
  // a glitch: its steps (ms, how far it slips, the power, how far the picture has rolled)
  const SLIP = {
    big: [[50, .45, .7, 0], [60, 0, 1, 0], [55, .9, 1.7, 0], [60, .7, .45, 3], [55, 1, 1.25, -9], [65, .8, .6, 14], [55, 1, 1.6, 0], [60, .55, .8, 0], [90, .08, 1, 0], [50, .85, .5, 0], [50, .5, 1.5, 0], [240, .12, 1.15, 0, 'lock']],
    small: [[45, .5, 1.35, 0], [45, 0, 1, 0], [50, .75, .55, 0], [45, .35, 1.3, 0], [60, .06, 1, 0]]
  };

  function make(cv, o) {                                           // o.awake(): is it being looked at; o.slip(on): the plate's own glass stands aside, or is back
    const gl = cv.getContext('webgl2', {alpha: true, premultipliedAlpha: true, antialias: false, depth: false, stencil: false}); if (!gl) return null;
    let P = null, N = null, T = null, raf = 0, last = 0, t = Math.random() * 60, u = 1, dpr = 1, on = null, off = null, seed = 0, gx = null, next = 0, pulse = 2600, has = false, frames = 0, lost = false;
    const sh = (k, s) => { const z = gl.createShader(k); gl.shaderSource(z, s); gl.compileShader(z); gl.attachShader(P, z); };
    P = gl.createProgram(); sh(gl.VERTEX_SHADER, '#version 300 es\nvoid main(){vec2 v=vec2(gl_VertexID%2,gl_VertexID/2)*4.-1.;gl_Position=vec4(v,0.,1.);}'); sh(gl.FRAGMENT_SHADER, FS); gl.linkProgram(P);
    const up = () => {                                             // (asked only when it is first needed: the phone compiles it meanwhile)
      if (N) return true; if (!gl.getProgramParameter(P, gl.LINK_STATUS)) { if (!lost) console.warn('Name plate: its light did not compile. ' + gl.getProgramInfoLog(P)); lost = true; return false; }
      N = {}; for (const n of ['uBox', 'uGl', 'uK', 'uH', 'uT', 'uOn', 'uPow', 'uG', 'uN', 'uRoll', 'uSync', 'uPulse', 'uTex']) N[n] = gl.getUniformLocation(P, n);
      T = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, T); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, null); for (const [a, b] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, a, b);
      return true;
    };
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); lost = true; stop(); o.lost(); });

    function size(unit) {
      u = unit; dpr = Math.min(devicePixelRatio || 1, 3); const w = Math.round((BOX[2] - BOX[0]) * u * dpr), h = Math.round((BOX[3] - BOX[1]) * u * dpr);
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; if (on !== null && !lost) draw(); }
    }
    // the glass and its words, as a picture, for the next glitch
    function picture(c, box) { if (lost || !up()) return; gl.bindTexture(gl.TEXTURE_2D, T); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, true); try { gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); } catch (e) { return; }   // (a page opened straight from a file may not read its own pictures: it does without glitches)
      gl.useProgram(P); gl.uniform4f(N.uGl, box[0], box[1], box[2] - box[0], box[3] - box[1]); has = true; }
    function draw() {
      if (lost || !up()) return; frames++;
      let p = off !== null ? lerp(OUT, off) : on === null ? 0 : lerp(STRIKE, on), g = -1, pw = 1, roll = 0, sync = -1;
      if (gx) { const s = gx.steps[gx.i]; [, g, pw, roll] = s; if (s[4]) { sync = gx.t / s[0]; g *= 1 - sync; } }
      gl.viewport(0, 0, cv.width, cv.height); gl.useProgram(P); gl.uniform4f(N.uBox, BOX[0], BOX[1], BOX[2] - BOX[0], BOX[3] - BOX[1]); gl.uniform1f(N.uK, u * dpr); gl.uniform1f(N.uH, cv.height);
      gl.uniform1f(N.uT, t); gl.uniform1f(N.uOn, p); gl.uniform1f(N.uPow, pw); gl.uniform1f(N.uG, g); gl.uniform1f(N.uN, seed); gl.uniform1f(N.uRoll, roll); gl.uniform1f(N.uSync, sync); gl.uniform1f(N.uPulse, pulse < 0 ? 1.35 * Math.min(1, -pulse / 1500) : -1); gl.uniform1i(N.uTex, 0);
      gl.bindTexture(gl.TEXTURE_2D, T); gl.drawArrays(gl.TRIANGLES, 0, 3);
    }
    function move(ms) {                                            // time passes
      t += ms / 1000; if (on !== null) on += ms; if (off !== null) { off += ms; if (off > 220) return stop(); }
      pulse -= ms; if (pulse < -1500) pulse = 4200 + Math.random() * 3600;
      if (gx) { gx.t += ms; while (gx && gx.t >= gx.steps[gx.i][0]) { gx.t -= gx.steps[gx.i][0]; seed = (seed + 1 + Math.floor(Math.random() * 7)) % 97; if (++gx.i >= gx.steps.length) { gx = null; o.slip(false); } } }
      else if (off === null && on > 1400 && (next -= ms) < 0) { glitch(Math.random() < .68 ? 'big' : 'small'); }
    }
    function glitch(kind = 'big') { if (gx || off !== null || on === null || lost || !o.slip(true) || !has) return false; gx = {steps: SLIP[kind], i: 0, t: 0}; next = 8000 + Math.random() * 9000; seed = Math.floor(Math.random() * 97); return true; }
    const quick = () => gx || off !== null || on !== null && on < 1100 || pulse < 0;
    function frame(now) {
      raf = 0; if (lost || on === null || !o.awake()) { if (gx) { gx = null; o.slip(false); } return; }
      raf = requestAnimationFrame(frame); const dt = now - last; if (!quick() && dt < 30) return;      // (30 pictures a second is plenty for drifting smoke)
      last = now; move(Math.min(Math.max(dt, 0), 60)); if (on !== null) draw();
    }
    function wake() { if (raf || lost || on === null || !o.awake()) return; last = performance.now(); raf = requestAnimationFrame(frame); }
    function stop() { cancelAnimationFrame(raf); raf = 0; on = off = null; if (gx) { gx = null; o.slip(false); } if (!lost) { gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); } }
    return {size, picture, glitch, wake, stop, strike(delay = 0) { stop(); if (lost) return; on = -delay; next = 4200 + Math.random() * 3000; pulse = 1500; wake(); }, out() { if (on === null) return; if (gx) { gx = null; o.slip(false); } off = 0; wake(); },
      get lost() { return lost; },
      // for the tests and pictures: what it is doing, and time moved by hand
      state: () => ({on: on !== null, going: off !== null, running: raf > 0, slipping: !!gx, next, frames, picture: has}), hold() { cancelAnimationFrame(raf); raf = -1; }, go() { raf = 0; wake(); }, step(ms, s) { if (s !== undefined) seed = s; move(ms); if (on !== null) draw(); }};
  }
  return {BOX, make};
})();
