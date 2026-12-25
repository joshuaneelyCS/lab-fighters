// The mystery crate on Home, bottom left, the present's opposite number: a black crate in chains, for the clearance you are on. Its lock is a keyhole of glass, and Chemical X is the
// key: its lock stays empty while the flask over it fills (js/ui/ranktube.js), and once that is full the flask goes down into its lid and all of it runs into the lock (the owner,
// 2026-12-21). Full, the chains fall off, the clasps drop, light pours out from under the lid and it says COLLECT. A tap throws the lid open and what was in it comes up out of
// it, over Home (LF_CONFIG.crates; LFMilestones.crate; the chest reveal's film without its case: H.reveal's `from`). Then it jumps away, and the next clearance's drops in, locked.
//   Locked, it won't say what it holds: something in it knocks about now and then, the more the fuller the flask. A tap makes it rattle, says to fill the flask, and the flask jiggles.
//   FIGHT, Customize     it jumps off the left of the screen, as the present does off the right, and back in after.
//   A match, the app put away: its memory goes back (free()), and its pictures are loaded again on Home.
// Its pictures are rendered by the home painting's own camera (tools/crate, into media/crate): the crate sealed, unlocked and open, and, apart, the light that leaks out of it, the light
// of its lock and what both do to the floor, so that they take the liquid's colour here, on one small WebGL canvas. The liquid, the haze and the words on its plate are drawn live.
// It stands where the present does, seen in a mirror: LFUI.gift.stand(). Without WebGL its plain picture stands there, and does the same.
//   Tests draw WebGL in software: there it stands still, and changes at once, unless ?crate=1 is in the address.
LFUI.add('crate', (() => {
  const U = LFUI, LIVE = !navigator.webdriver || /[?&]crate\b/.test(location.search), DIR = 'media/crate/', V = '?v=1';
  // in the painting's px (tools/crate/crate.py prints them: meta.json): the pictures' box, the crate in it, the middle of its foot; the keyhole's square; and in each of its states the plate, and the corners that catch the light
  const BOX = [-40, 960, 390, 370], BODY = [71, 1081, 243, 1267], FOOT = [160, 1252];
  const KEY = [[159.15, 1185.55], [192.03, 1180.93], [192.03, 1230.66], [159.15, 1235.67]], LOCK = [176, 1207];
  const PLATE = {a: [[124.38, 1129.68], [221.78, 1117.36], [221.78, 1139.38], [124.38, 1152.21]], b: [[123.26, 1117.73], [220.53, 1105.7], [221.26, 1128.09], [123.91, 1140.65]]};      // (open, its plate is turned away)
  const LOW = [[240.4, 1168.4], [103.1, 1242.4], [200.2, 1181.5]], GLINTS = {a: [[241.8, 1112.7], [102.4, 1130.3], [196.7, 1081.6], ...LOW], b: [[240.5, 1101.2], [101.3, 1118.3], [195.3, 1079.9], ...LOW]};
  const T = {fill: .55, bang: .55, end: 1.5, wind: .16, open: .62, out: .3, hint: 2.6};       // s: unlocking (its lock brims, everything lets go, it settles); opening (it crouches); how long FILL THE VIAL stays
  const SLOT = 1094, HINT = 'Fill the vial to open it';            // the middle of its lid's top, where the flask goes in (the painting's px); what a tap on it says while it is locked
  let el = null, cv, btn, tag, tip, G = null, loading = null, tries = 0, raf = 0, last = 0, t = 0, odd = false, frames = 0, k = 1, left = 0, top = 0, timers = new Set(), anims = [];
  let here = false, gone = true, busy = false, cur = null, said = '', knock = 3, quiet = 0;      // cur: the crate that stands there, {n, id, ready}; busy: it is being opened
  const S = {st: 'a', lv: 0, v: 0, tilt: 0, tv: 0, stir: 0, seam: .5, flash: 0, rays: 0, un: -1, op: -1, x: 0, y: 0, a: 0, sx: 1, sy: 1, floor: 1, shake: 0, sweep: -1, gl: -1, gk: 0};      // as it is drawn (un, op: s since it began to unlock, to open)
  const reduce = () => U.reduce(), still = () => reduce() || !LIVE, cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ss = (a, b, x) => { const q = cl((x - a) / (b - a)); return q * q * (3 - 2 * q); }, rnd = (a, b) => a + Math.random() * (b - a);
  const after = (ms, f) => { const i = setTimeout(() => { timers.delete(i); f(); }, ms); timers.add(i); }, stop = () => { timers.forEach(clearTimeout); timers.clear(); for (const a of anims) { a.onfinish = null; a.cancel(); } anims = []; };
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255), mix = (a, b, q) => a.map((v, i) => v + (b[i] - v) * q), lin = c => c.map(v => v ** 2.2);
  const color = n => rgb(LFLabs.byN(n).liquid || '#b02bff');

  // ---------- which one, and how full its lock is ----------
  function shows() {                                               // what the flask shows just now: {n, k}. (While a barrel is on its way, or still pours, that is less than you have)
    const f = U.ranktube && U.ranktube.shows(); if (f) return f; const p = LFLabs.progress(U.pour && U.pour.due ? U.pour.due.from : LFProgress.pro.rp); return {n: p.lab.n, k: p.k};
  }
  function want() {
    const c = LFMilestones.crate(LFProgress.pro), f = shows(); if (c.ready && f.n > c.n) return {n: c.n, id: c.id, ready: true, k: 1, vial: 1};
    return {n: c.n, id: c.id, ready: false, k: c.last ? 0 : f.n === c.n ? f.key || 0 : f.n > c.n ? 1 : 0, vial: f.n === c.n ? f.k : 1};      // k: its lock, which only the flask fills, pouring itself in; vial: how full that is. (The last clearance's has no key yet: Construct X)
  }

  // ---------- the picture ----------
  const VS = 'attribute vec2 aQ; varying vec2 vP; uniform vec4 uBox; void main() { vP = uBox.xy + vec2(aQ.x, 1.0 - aQ.y) * uBox.zw; gl_Position = vec4(aQ * 2.0 - 1.0, 0.0, 1.0); }';
  const FS = `
precision highp float;
varying vec2 vP;                       // where on the painting, in its px
uniform sampler2D uPic, uLit, uFl, uFlLit, uSay;
uniform vec4 uBox, uMove;              // the pictures' box; how far it has moved, and the way it is turned (x, y, cos, sin)
uniform vec2 uFoot, uSize;             // the middle of its foot; and how it is squashed
uniform mat3 uKey, uPlate;             // from the painting to the keyhole's square, and to the plate
uniform vec3 uA, uB, uC, uInk;         // the liquid: in its depths, its own colour, where it is brightest; the plate's letters. (Light, not colour: linear)
uniform vec4 uGlow;                    // the light that leaks out, the light of the lock, a flash, the rays out of it open
uniform vec4 uLiq;                     // how high the liquid stands (0..1), its slant, its chop; the clock
uniform vec4 uGlint;                   // a glint: where, how big, how bright
uniform vec3 uHow;                     // a sheen going over it (-1: none); the floor under it; the letters
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p) { return 0.55 * noise(p) + 0.29 * noise(p * 2.03 + 7.1) + 0.16 * noise(p * 4.1 + 3.7); }
float sq(float v) { return v * v; }
vec3 tone(vec3 x) { float m = max(max(x.r, x.g), max(x.b, 1e-5)), t = m > 0.6 ? 0.6 + 0.4 * (1.0 - exp(-(m - 0.6) / 0.4)) : m; vec3 y = x * t / m; return y + (1.0 - y) * clamp((m - 1.1) / 6.0, 0.0, 0.6); }
vec3 show(vec3 x) { return pow(tone(max(x, 0.0)), vec3(1.0 / 2.2)); }
float lit(sampler2D s, vec2 uv, float i, float n) { float v = texture2D(s, vec2(uv.x, (clamp(uv.y, 0.003, 0.997) + i) / n)).r; return 3.0 * v * v; }
// the liquid at k in the keyhole's square (0..1 both ways, y down), a: how much of it is liquid here
vec3 liquid(vec2 k, out float a) {
  float t = uLiq.w, s = mix(0.945, 0.08, uLiq.x) - 0.20 * smoothstep(0.97, 1.0, uLiq.x) + uLiq.y * (k.x - 0.5) + (0.006 + 0.030 * uLiq.z) * sin(k.x * 9.0 + t * (2.1 + 5.0 * uLiq.z)) + 0.005 * sin(k.x * 17.0 - t * 3.1), back = s - 0.052;      // its waterline on the glass; and the far edge of its surface, which you look down on
  a = smoothstep(back - 0.008, back + 0.008, k.y) * smoothstep(0.0, 0.012, uLiq.x); float body = smoothstep(s - 0.007, s + 0.007, k.y), d = max(k.y - s, 0.0);
  float n = fbm(vec2(k.x * 3.4 + 0.25 * sin(t * 0.33), k.y * 4.6 - t * 0.17)), m = fbm(vec2(k.x * 6.5 - t * 0.11, k.y * 7.5 - t * 0.29 + 3.0));
  float side = smoothstep(0.50, 0.12, abs(k.x - 0.5)); vec3 c = mix(uA, uB, 0.35 + 0.75 * smoothstep(0.25, 0.75, n) * (0.45 + 0.55 * side));
  c = mix(c, uC, 0.34 * smoothstep(0.52, 0.80, m) * side) + uC * 0.55 * exp(-d * 16.0); c *= 1.25 - 0.45 * d;
  for (int i = 0; i < 6; i++) { float f = float(i), v = fract(t * (0.085 + 0.022 * f) + f * 0.37), r = 0.014 + 0.010 * hash(vec2(f, 3.0)); vec2 q = vec2(0.5 + 0.26 * sin(f * 2.4 + v * 5.0 + f), mix(1.02, s, v)), e = (k - q) * vec2(0.69, 1.0); float l = length(e); c += uC * (0.9 * smoothstep(r, r * 0.6, l) * smoothstep(r * 0.25, r * 0.95, l) + 0.8 * smoothstep(r * 0.4, 0.0, length(e + r * vec2(0.35, 0.35)))) * smoothstep(1.0, 0.94, v); }      // bubbles
  vec3 lid = mix(uB, uC, 0.45 + 0.35 * m) * 1.35;                      // its surface
  c = mix(lid, c, body) + uC * 0.9 * smoothstep(0.012, 0.0, abs(k.y - s)); return c; }
void main() {
  vec2 e = vP - uFoot - uMove.xy, q = vec2(uMove.z * e.x + uMove.w * e.y, -uMove.w * e.x + uMove.z * e.y) / uSize + uFoot, uv = (q - uBox.xy) / uBox.zw, fu = (vP - uBox.xy) / uBox.zw; float t = uLiq.w;
  float in_ = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0); vec4 b = texture2D(uPic, uv) * in_; float a = b.a;
  vec3 c = pow(b.rgb / max(a, 0.004), vec3(2.2)); float leak = lit(uLit, uv, 0.0, 3.0) * in_, key = lit(uLit, uv, 1.0, 3.0) * in_, hole = texture2D(uLit, vec2(uv.x, (uv.y + 2.0) / 3.0)).r * in_;
  float lum = dot(c, vec3(0.3, 0.5, 0.2)), alive = 0.80 + 0.40 * fbm(vec2(q.x * 0.045, q.y * 0.03 - t * 0.55));      // the light inside it is never still
  c += uB * leak * uGlow.x * alive + uB * key * uGlow.y * (1.0 - hole);
  vec3 h = uKey * vec3(q, 1.0); vec2 k = h.xy / h.z;
  if (hole > 0.003) { float w; vec3 l = liquid(k, w); float mist = fbm(vec2(k.x * 2.6 + t * 0.10, k.y * 3.2 + t * 0.35)); vec3 dark = c * 0.55 + uB * 0.50 * smoothstep(0.38, 0.85, mist) * (0.4 + 0.6 * uGlow.x);      // empty, a mist glimmers behind the glass
    c = mix(c, mix(dark * 0.75, l + c * 0.18, w), hole); }
  h = uPlate * vec3(q, 1.0); k = h.xy / h.z; if (uHow.z > 0.0 && k.x > 0.0 && k.x < 1.0 && k.y > 0.0 && k.y < 1.0) { vec4 s = texture2D(uSay, k); c += (uInk * s.r * 1.15 + uB * s.b * 0.85) * uHow.z; }
  float band = uHow.x < 0.0 ? 0.0 : exp(-sq((q.x - uBox.x + (q.y - uBox.y) * 0.55 - uHow.x) / 11.0)); c += (c * 2.6 + lum * 1.2 + 0.012) * band * (1.0 - hole);
  c += (c * 2.2 + uB * 0.55 + uC * 0.25 * (0.35 + lum)) * uGlow.z * uGlow.z;
  // off the crate: the haze round its light, drifting up like breath, and the rays out of it open
  float fog = 0.55 + 0.90 * fbm(vec2(vP.x * 0.022 + 4.0, vP.y * 0.030 + t * 0.42)); vec3 air = uB * (leak * uGlow.x + key * uGlow.y) * fog * 4.2 + uB * exp(-1.5 * dot((vP - vec2(156.0, 1160.0)) / vec2(108.0, 100.0), (vP - vec2(156.0, 1160.0)) / vec2(108.0, 100.0))) * fog * fog * uGlow.x * 0.20;
  if (uGlow.w > 0.0) { vec2 r = vP - vec2(158.0, 1142.0); float l = length(r), an = atan(r.x, -r.y), f = fbm(vec2(an * 5.0 + 9.0, t * 0.8)) * 0.7 + fbm(vec2(an * 11.0, 3.0 - t * 0.6)) * 0.5; air += (uB * 1.5 + uC * 0.5) * uGlow.w * smoothstep(0.35, 0.95, f) * smoothstep(1.75, 0.5, abs(an)) * exp(-l * 0.0085) * smoothstep(8.0, 40.0, l) + uC * uGlow.w * 0.9 * exp(-l * 0.045); }
  vec2 g = vP - uGlint.xy - uMove.xy; float z = uGlint.z; vec3 star = vec3(0.0); if (uGlint.w > 0.0) { float x = exp(-dot(g, g) / (z * z * 0.10)) + 0.85 * exp(-abs(g.x) / (z * 0.50) - sq(g.y / (z * 0.055))) + 0.85 * exp(-abs(g.y) / (z * 0.50) - sq(g.x / (z * 0.055))); star = (uC * 0.6 + 0.6) * x * uGlint.w; }
  vec4 f = texture2D(uFl, fu); vec3 fl = uB * (lit(uFlLit, fu, 0.0, 2.0) * uGlow.x * alive + lit(uFlLit, fu, 1.0, 2.0) * uGlow.y) * 1.2; f = vec4(f.rgb + pow(tone(fl), vec3(1.0 / 2.2)) * (1.0 - f.a * 0.35), min(1.0, f.a + 0.4 * max(fl.r, max(fl.g, fl.b)))) * uHow.y;      // the floor: its shadow, its reflection, its light
  vec3 hz = pow(tone(air), vec3(1.0 / 2.2)) * smoothstep(0.0, 0.14, max(air.r, max(air.g, air.b))) * smoothstep(0.0, 0.06, min(min(fu.x, 1.0 - fu.x), min(fu.y, 1.0 - fu.y)));
  vec4 o = vec4(show(c) * a, a); o += f * (1.0 - a); o.rgb = o.rgb + (1.0 - o.rgb) * hz * mix(0.85, 0.12, a) * (1.0 - hole); o.a = max(o.a, 0.75 * max(hz.r, max(hz.g, hz.b))); star = pow(min(star, 1.0), vec3(1.0 / 2.2)) * smoothstep(0.0, 0.02, max(star.r, star.b)); o.rgb = o.rgb + (1.0 - o.rgb) * star; o.a = max(o.a, max(star.r, star.b));
  gl_FragColor = vec4(min(o.rgb, vec3(o.a)), o.a); }`;
  // from four corners (from the top left, clockwise) to the unit square, as a matrix WebGL takes
  function square(p) {
    const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = p, dx1 = x1 - x2, dx2 = x3 - x2, sx = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, sy = y0 - y1 + y2 - y3, d = dx1 * dy2 - dx2 * dy1, g = (sx * dy2 - dx2 * sy) / d, h = (dx1 * sy - sx * dy1) / d;
    const [a, b, c, e, f, i] = [x1 - x0 + g * x1, x3 - x0 + h * x3, x0, y1 - y0 + g * y1, y3 - y0 + h * y3, y0], A = f - i * h, B = i * g - e, C = e * h - f * g, D = c * h - b, E = a - c * g, F = b * g - a * h, H = b * i - c * f, I = c * e - a * i, J = a * f - b * e;
    return new Float32Array([A, B, C, D, E, F, H, I, J].map(v => v / J));
  }
  const pic = f => new Promise((ok, no) => { const i = new Image(); i.onload = () => (i.decode ? i.decode().catch(() => {}) : Promise.resolve()).then(() => ok(i)); i.onerror = () => no(new Error(f)); i.src = DIR + f + '.webp' + V; });
  async function make() {
    const imgs = await Promise.all(['a', 'a-l', 'floor', 'floor-l'].map(pic)), got = LFGL.take('crate', {one: true, alpha: true, antialias: false, depth: false, stencil: false, premultipliedAlpha: true}, cv); if (!got) throw new Error('no WebGL');
    cv = got.cv; const gl = got.gl, p = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); }
    gl.linkProgram(p); gl.useProgram(p); const at = {}; for (const n of ['uPic', 'uLit', 'uFl', 'uFlLit', 'uSay', 'uBox', 'uMove', 'uFoot', 'uSize', 'uKey', 'uPlate', 'uA', 'uB', 'uC', 'uInk', 'uGlow', 'uLiq', 'uGlint', 'uHow']) at[n] = gl.getUniformLocation(p, n);
    gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), gl.STATIC_DRAW); const q = gl.getAttribLocation(p, 'aQ'); gl.enableVertexAttribArray(q); gl.vertexAttribPointer(q, 2, gl.FLOAT, false, 0, 0);
    const g = {gl, at, tex: {}, st: '', say: null, put(name, im, grey) {      // a picture, kept under its name
      const x = gl.createTexture(); gl.activeTexture(gl.TEXTURE7); gl.bindTexture(gl.TEXTURE_2D, x); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !grey); const f = grey ? gl.LUMINANCE : gl.RGBA; gl.texImage2D(gl.TEXTURE_2D, 0, f, f, gl.UNSIGNED_BYTE, im);
      for (const [a, b] of [['TEXTURE_WRAP_S', 'CLAMP_TO_EDGE'], ['TEXTURE_WRAP_T', 'CLAMP_TO_EDGE'], ['TEXTURE_MIN_FILTER', 'LINEAR'], ['TEXTURE_MAG_FILTER', 'LINEAR']]) gl.texParameteri(gl.TEXTURE_2D, gl[a], gl[b]); if (g.tex[name]) gl.deleteTexture(g.tex[name]); g.tex[name] = x; },
      bind(i, name) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, g.tex[name]); }};
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); g.put('a', imgs[0]); g.put('a-l', imgs[1], true); g.put('floor', imgs[2]); g.put('floor-l', imgs[3], true); ['uPic', 'uLit', 'uFl', 'uFlLit', 'uSay'].forEach((n, i) => gl.uniform1i(at[n], i)); g.bind(2, 'floor'); g.bind(3, 'floor-l');
    gl.uniform4f(at.uBox, ...BOX); gl.uniform2f(at.uFoot, ...FOOT); gl.uniformMatrix3fv(at.uKey, false, square(KEY));
    const c = cv; c.addEventListener('webglcontextlost', () => { if (c === cv && G && G.gl) { free(); setTimeout(sync, 400); } });      // the phone took the graphics away: all of it again
    return g;
  }
  // unlocked and open: loaded only once there is something to open. resolves once they can be drawn
  function rest() { if (!G || G.plain || G.tex.c) return Promise.resolve(); const g = G; return g.more || (g.more = Promise.all(['b', 'b-l', 'c', 'c-l'].map(pic)).then(l => { if (G !== g) return; ['b', 'b-l', 'c', 'c-l'].forEach((n, i) => g.put(n, l[i], n.length > 1)); }).catch(e => { g.more = null; console.warn('The crate: ' + (e && e.message)); })); }
  function plain() { const i = U.el(`<div class="cr-p" aria-hidden="true"><img src="${DIR}a.webp${V}" alt=""><b></b></div>`); cv.hidden = true; el.querySelector('.cr-p')?.remove(); cv.after(i); return {plain: i}; }      // (it can't be drawn here: its plain picture, as what is in it has no other way to you)
  function back() { if (!LFGL.give(cv)) return; cv = document.createElement('canvas'); cv.setAttribute('aria-hidden', 'true'); el.prepend(cv); }      // its canvas given back (js/core/gl.js), a plain one in its place: also when it couldn't be made, or every try would keep one more
  function load() {
    return loading || (loading = make().then(g => { G = g; cv.hidden = false; el.querySelector('.cr-p')?.remove(); tries = 0; }).catch(e => { tries++; console.warn('The mystery crate: ' + (e && e.message || e)); back(); G = plain(); }).finally(() => { loading = null; }));
  }
  function write() {                                               // what its plate says: its letters (red), and their light (blue)
    if (!cur) return; const say = `Clearance ${cur.n}`; if (G.plain) { G.plain.querySelector('b').textContent = say; return; } if (G.say === say) return; G.say = say;
    const c = document.createElement('canvas'), x = c.getContext('2d'), W = c.width = 512, H = c.height = 118, f = getComputedStyle(document.documentElement).getPropertyValue('--text') || 'sans-serif'; let s = 84; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.lineJoin = 'round';
    const word = say.toUpperCase(); x.font = `900 ${s}px ${f}`; s = Math.min(s, s * W * .93 / x.measureText(word).width); x.font = `900 ${s}px ${f}`; const y = H / 2 + s * .355; x.fillStyle = '#000'; x.fillRect(0, 0, W, H); x.globalCompositeOperation = 'lighter';
    x.shadowColor = '#00f'; x.shadowBlur = 20; x.fillStyle = '#00f'; x.fillText(word, W / 2, y); x.shadowBlur = 0; x.fillStyle = '#f00'; x.fillText(word, W / 2, y); G.put('say', c); G.bind(4, 'say'); c.width = c.height = 1;
  }
  function draw() {
    if (!G || !here || !cur) return; frames++;
    if (G.plain) { G.plain.classList.toggle('lit', cur.ready); return; } if (G.gl.isContextLost() || !G.say) return;
    const {gl, at} = G, st = G.tex[S.st] ? S.st : 'a', B = color(cur.n); if (G.st !== st) { G.st = st; G.bind(0, st); G.bind(1, st + '-l'); gl.uniformMatrix3fv(at.uPlate, false, square(PLATE[st] || PLATE.a)); }
    if (G.col !== cur.n) { G.col = cur.n; gl.uniform3f(at.uA, ...lin(mix(B, [.02, 0, .10], .62))); gl.uniform3f(at.uB, ...lin(B)); gl.uniform3f(at.uC, ...lin(mix(B, [1, .93, 1], .52))); gl.uniform3f(at.uInk, ...lin(mix(B, [1, 1, 1], .72))); }
    const w = S.a, sh = S.shake; gl.viewport(0, 0, cv.width, cv.height);
    gl.uniform4f(at.uMove, S.x + sh * 2.2 * Math.sin(t * 71), S.y - sh * 1.1 * Math.abs(Math.sin(t * 53)), Math.cos(w + sh * .016 * Math.sin(t * 63)), Math.sin(w + sh * .016 * Math.sin(t * 63))); gl.uniform2f(at.uSize, S.sx, S.sy);
    gl.uniform4f(at.uGlow, S.seam, .10 + .42 * S.lv, S.flash, S.rays); gl.uniform4f(at.uLiq, S.lv, cl(S.tilt, -.3, .3), cl(S.stir), t % 900);
    const g = S.gl >= 0 && GLINTS[st] ? GLINTS[st][S.gk] : null, q = g ? Math.sin(Math.PI * cl(S.gl / .55)) : 0; gl.uniform4f(at.uGlint, g ? g[0] : 0, g ? g[1] : 0, 15 * (.6 + .4 * q), q * q);
    gl.uniform3f(at.uHow, S.sweep, S.floor, S.st === 'c' ? 0 : 1); gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
  }

  // ---------- how it moves ----------
  function hop(o, u, high) {                                       // u: 0..1 through a hop: it crouches, jumps, lands heavily and settles
    const h = 30 * high, up = u < .18 || u > .62 ? 0 : 1 - sqr((u - .40) / .22), land = u > .62 ? Math.exp(-(u - .62) * 13) * Math.cos((u - .62) * 30) : 0, down = u < .18 ? Math.sin(Math.PI * u / .18) : 0;
    o.y = -h * Math.max(up, 0); o.a = .05 * high * Math.max(up, 0); o.sy = 1 - .10 * high * down - .11 * high * land + .04 * high * Math.max(up, 0); o.sx = 1 + .06 * high * down + .07 * high * land - .02 * high * Math.max(up, 0); o.floor = 1 - .45 * high * Math.max(up, 0);
  }
  const sqr = v => v * v; let jump = -1, tall = 0;                 // a hop under way (s), and how high
  function move(dt) {
    t += dt; const w = want(), k0 = S.lv; S.stir = Math.max(0, S.stir - dt * .9); S.flash = Math.max(0, S.flash - dt * 2.6); S.shake = Math.max(0, S.shake - dt * 2.2);
    S.tv += (-S.tilt * 90 - S.tv * 3.4) * dt; S.tilt += S.tv * dt;
    if (S.un < 0 && S.op < 0 && !cur.ready && w.ready && w.n === cur.n && !U.busy()) { S.un = 0; rest(); }                                                 // full: it lets go
    if (w.k > 0 && w.k < 1 && !cur.ready && S.un < 0) { S.shake = Math.max(S.shake, .3); S.seam = Math.max(S.seam, .7 + .9 * w.k); }                // (the flask runs into it: it hums with it)
    S.vial = w.vial;
    const to = S.un >= 0 || cur.ready ? 1 : w.n === cur.n ? w.k : S.lv; S.lv += (to - S.lv) * (1 - Math.exp(-dt * (S.un >= 0 ? 7 : 9))); if (Math.abs(to - S.lv) < .0005) S.lv = to; if (S.lv !== k0) { S.stir = Math.min(1, Math.max(S.stir, Math.abs(S.lv - k0) / dt * .9)); }
    if (S.un >= 0) {                                               // it unlocks
      const a = S.un; S.un += dt; S.shake = Math.max(S.shake, .9 * ss(0, T.fill, S.un) * (S.un < T.bang ? 1 : 0)); if (S.un < T.bang) S.seam = .55 + 1.1 * ss(0, T.bang, S.un);
      if (a < T.bang && S.un >= T.bang) { if (G && !G.plain && !G.tex.b) S.un = a; else { S.st = 'b'; S.flash = 1; S.seam = 2.6; jump = 0; tall = 1; cur.ready = true; tell(); U.H.sfx('crateUnlock'); U.H.buzz([20, 40, 60]); burst(26); pop(); } }
      if (S.un >= T.end) S.un = -1;
    }
    if (S.op >= 0) { S.op += dt; const o = S.op - T.wind; if (o < 0) { const q = Math.sin(Math.PI / 2 * S.op / T.wind); S.sy = 1 - .13 * q; S.sx = 1 + .08 * q; } else { const q = Math.exp(-o * 9) * Math.cos(o * 26); S.sy = 1 + .12 * q * ss(0, .05, o); S.sx = 1 - .07 * q * ss(0, .05, o); S.rays = 1.25 * ss(0, .22, o); S.seam = 1.3 + .5 * ss(0, .2, o); } return; }
    if (jump >= 0) { jump += dt / .72; if (jump >= 1) { jump = -1; Object.assign(S, {y: 0, a: 0, sx: 1, sy: 1, floor: 1}); } else hop(S, jump, tall); }
    const rest_ = cur.ready ? 1.25 + .35 * Math.sin(t * 2.6) : .68 + .20 * Math.sin(t * 1.15) + 1.9 * S.shake; S.seam += (rest_ - S.seam) * Math.min(1, dt * (cur.ready ? 2.2 : 7));
    knock -= dt; if (knock <= 0 && S.un < 0) {                                       // the next thing it does by itself: something in it knocks about; or, unlocked, it hops to be opened
      if (cur.ready) { jump = 0; tall = .8; knock = rnd(3.2, 5.2); } else { const v = S.vial || 0; S.shake = .55 + .45 * v; S.tv += rnd(.8, 1.6) * (Math.random() < .5 ? -1 : 1); if (Math.random() < .5) after(330, () => { S.shake = Math.max(S.shake, .4 + .4 * v); }); knock = rnd(5.5, 9.5) - 3 * v; }
      S.sweep = 0; }
    if (S.sweep >= 0) { S.sweep += dt * 430; if (S.sweep > 560) S.sweep = -1; }
    if (S.gl >= 0) { S.gl += dt; if (S.gl > .55) S.gl = -1; } else if (Math.random() < dt * (cur.ready ? 1.5 : .55)) { S.gl = 0; S.gk = Math.random() * 6 | 0; }
  }
  function burst(n) { const r = btn.getBoundingClientRect(); U.burst(r.left + r.width / 2, r.top + r.height * .45, {n, colors: ['#ffffff', LFLabs.byN(cur.n).liquid, '#e9d8ff']}); }
  const seen = () => here && !document.hidden && !U.$('shell').hidden && !document.body.classList.contains('scov') && !U.H.kitOn() && (U.$('pgHome').classList.contains('on') || U.$('pgHome').classList.contains('peek'));
  const lively = () => S.un >= 0 || S.op >= 0 || jump >= 0 || S.shake > 0 || S.flash > 0 || S.sweep >= 0;
  function frame(at) {
    raf = 0; if (!G || G.plain || !seen()) return; raf = requestAnimationFrame(frame); odd = !odd; if (odd && !lively()) return;      // at rest, every other frame is plenty
    const dt = Math.min(Math.max(at - last, 0) / 1000, .05); last = at; for (let i = 0, n = Math.max(1, Math.ceil(dt / .017)); i < n; i++) move(dt / n); draw();
  }
  function settle() {                                              // as it is, at once: nothing moves here
    const w = want(); if (w.ready && w.n === cur.n && !cur.ready) { cur.ready = true; tell(); pop(); } Object.assign(S, {lv: cur.ready ? 1 : w.k, st: cur.ready ? 'b' : 'a', seam: cur.ready ? 1.4 : .7, un: -1, x: 0, y: 0, a: 0, sx: 1, sy: 1, floor: 1, shake: 0, flash: 0, sweep: -1, gl: -1}); if (cur.ready && !busy) pop(); if (cur.ready && G && !G.plain && !G.tex.b) rest().then(draw); draw();
  }
  let later = 0;                                                   // (nothing moves, but the flask still has to fill first: look again until it has)
  function wake() { if (raf || !G || !seen() || !cur) return; if (still() || G.plain) { settle(); clearTimeout(later); if (!cur.ready && LFMilestones.crate(LFProgress.pro).ready) later = setTimeout(wake, 400); return; } last = performance.now(); raf = requestAnimationFrame(frame); }

  // ---------- where it is ----------
  // as big as the present and on the same line of the floor, as far from the other side of the screen
  function stand() {
    const s = U.gift && U.gift.stand(); if (!s) return null; const q = s.w / (BODY[2] - BODY[0]), right = Math.max(s.edge + s.w, s.left - 14);
    return {k: q, x: right - BODY[2] * q, y: s.y + (BODY[3] - 990) * s.k - BODY[3] * q};      // where the painting's (0, 0) would be, in Home's px. (990: the top of the present's pictures on it)
  }
  function place() {
    const s = stand(); if (!s) return false; k = s.k; left = s.x + BOX[0] * k; top = s.y + BOX[1] * k; const px = v => v.toFixed(2) + 'px', X = v => px((v - BOX[0]) * k), Y = v => px((v - BOX[1]) * k), W = BOX[2] * k, H = BOX[3] * k, d = Math.min(devicePixelRatio || 1, 3);
    Object.assign(el.style, {left: px(left), top: px(top), width: px(W), height: px(H)}); el.style.setProperty('--k', k.toFixed(4)); const w = Math.round(W * d), h = Math.round(H * d); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    Object.assign(btn.style, {left: X(BODY[0]), top: Y(BODY[1]), width: px((BODY[2] - BODY[0]) * k), height: px((BODY[3] - BODY[1]) * k)}); const f = document.querySelector('#hub .hbattle').getBoundingClientRect().top - U.$('pgHome').getBoundingClientRect().top - top;      // (COLLECT, on its lock: all of it over FIGHT)
    const hh = 2 * Math.max(12, 19 * k) * 1.15 + 13; Object.assign(tip.style, {left: px((BODY[2] - BODY[0]) / 2 * k), top: px(Math.min((LOCK[1] - 6 - BOX[1]) * k, f - 6 - hh / 2) - (BODY[1] - BOX[1]) * k)});      // (FILL THE VIAL: over its lock, all of it over FIGHT)
    Object.assign(tag.style, {left: px((LOCK[0] - 8 - BODY[0]) * k), top: px(Math.min((LOCK[1] - 11 - BOX[1]) * k, f - 6 - 24 * k) - (BODY[1] - BOX[1]) * k)}); return true;
  }
  const roof = () => { const s = stand(); return s ? s.y + BODY[1] * s.k : null; };      // how high it reaches (js/ui/ranktube.js: the flask hangs over it)
  // where the flask goes into its lid (js/ui/ranktube.js), in Home's px: null if this one can't take it now (another clearance's, open, being opened, standing still, not drawn)
  const slot = n => here && !gone && !busy && cur && cur.n === n && !cur.ready && S.un < 0 && S.op < 0 && !still() && G && !G.plain ? {y: top + (SLOT - BOX[1]) * k} : null;
  function mouth() { const r = el.getBoundingClientRect(), q = r.width / BOX[2]; return {x: r.left + ((BODY[0] + BODY[2]) / 2 - BOX[0]) * q, y: r.top + (BODY[1] + 18 - BOX[1]) * q, w: (BODY[2] - BODY[0]) * q}; }   // its open mouth, on the screen

  // ---------- coming and going ----------
  const go = (kf, ms, o = {}) => { const a = el.animate(kf, {duration: ms, fill: 'backwards', ...o}); anims.push(a); a.onfinish = () => { if (o.fill !== 'both') anims = anims.filter(b => b !== a); if (o.done) o.done(); }; return a; };
  function fresh() {                                               // the crate that stands there now
    const w = want(); cur = {n: w.n, id: w.id, ready: w.ready}; Object.assign(S, {st: w.ready ? 'b' : 'a', lv: still() || w.ready ? w.k : 0, un: -1, op: -1, rays: 0, flash: 0, shake: 0, x: 0, y: 0, a: 0, sx: 1, sy: 1, floor: 1, sweep: -1, gl: -1, seam: .6}); jump = -1; knock = w.ready ? 1.6 : 3.2; if (w.ready) rest(); tell();
  }
  function come() {
    if (here && !gone || busy) return; if (!G) { if (!loading) load().then(() => { if (G) sync(); }); return; }
    stop(); here = true; gone = false; el.hidden = false; btn.disabled = false; if (!place()) return hide(); fresh(); write(); if (still()) return settle();
    const up = (top + BOX[3] * k) * .55; draw(); wake(); S.floor = 0; jump = -1;      // it drops in, lands and settles
    go([{transform: `translateY(${-up}px)`, opacity: 0, easing: 'cubic-bezier(.5,0,.9,.6)'}, {opacity: 1, offset: .25}, {transform: 'none', opacity: 1}], 430, {done: () => { jump = .62; tall = 1.25; S.shake = .5; S.tv = 2.4; U.H.buzz(8); if (cur && cur.ready) pop(); }});
  }
  function leave() {                                               // out of the way, now: one jump, off to the left
    if (!here || gone) return; gone = true; btn.disabled = true; stop(); tag.hidden = true; tip.hidden = true; if (still() || document.hidden || busy) return hide();
    const w = (BODY[2] + 40) * k; go([{transform: 'none', easing: 'ease-out'}, {transform: 'translateX(3px) scale(1.06,.9)', offset: .28, easing: 'cubic-bezier(.4,0,.8,.7)'}, {transform: `translate(${-w * 1.35}px,${-w * .35}px) rotate(-26deg)`}], 330, {fill: 'both', done: () => { if (gone) hide(); }}); el.style.transformOrigin = '50% 80%';
  }
  function hide() { stop(); here = false; gone = true; busy = false; if (el) { el.hidden = true; tag.hidden = true; tip.hidden = true; el.style.transform = ''; } cancelAnimationFrame(raf); raf = 0; }
  function free() {                                                // all its memory back
    hide(); if (!G) return; const g = G; G = null; if (!g.plain) back();
  }

  // ---------- Home ----------
  function tell() { const L = LFLabs.byN(cur.n), v = cur.ready ? `Mystery crate, clearance ${cur.n}: unlocked. Collect` : `Mystery crate, clearance ${cur.n}: locked${LFLabs.next(L) ? `, opens at ${LFLabs.next(L).min} Chemical X` : ''}`; if (v !== said) { said = v; btn.setAttribute('aria-label', v); } el.classList.toggle('ready', cur.ready); el.style.setProperty('--lq', L.liquid); if (!cur.ready) tag.hidden = true; }
  function pop() { if (!tag.hidden) return; tag.hidden = false; if (!still()) tag.animate([{transform: 'translate(-50%,-50%) scale(.2)', opacity: 0}, {transform: 'translate(-50%,-50%) scale(1.14)', opacity: 1, offset: .6}, {transform: 'translate(-50%,-50%)'}], {duration: 360, delay: 260, fill: 'backwards', easing: 'ease-out'}); }
  function press() {
    if (!here || gone || busy || S.un >= 0 && !cur.ready) return; U.H.unlock();
    if (!cur.ready) { U.H.buzz(10); hint(); if (U.ranktube.nudge) U.ranktube.nudge(); if (still()) return; S.shake = 1; S.tv += 2.2; S.seam += .8; S.sweep = 0; return; }
    busy = true; tag.hidden = true; tip.hidden = true; U.H.buzz([15, 30, 15]); U.H.sfx('tick'); const id = cur.id, give = () => {              // (paid only now: gone from Home meanwhile, it all waits)
      if (!ready()) { busy = false; hide(); return sync(); } const out = LFProgress.claim(id); if (!out || !out.case) { busy = false; hide(); return sync(); }
      U.openCase(out.case.id, () => { busy = false; U.H.navUI(); away(() => { sync(); if (ready() && !U.busy() && !(U.pour && U.pour.due) && !(U.passfill && U.passfill.on)) U.afterMatch(U.openLeft); }); },      // (the clearance itself, if it hasn't been granted yet)
        {title: 'Mystery Crate', from: mouth()});      // (no case of its own: what was in it comes up out of this one)
    };
    if (still()) return give(); rest().then(() => { if (!busy) return; S.op = 0; S.un = jump = -1; Object.assign(S, {x: 0, y: 0, a: 0, floor: 1}); after(T.wind * 1000, () => { S.st = 'c'; S.flash = 1; burst(44); give(); }); });
  }
  function away(then) {                                            // opened and emptied: off it jumps, and the next one drops in
    if (still() || !here || gone || document.hidden) { hide(); return then(); }
    gone = true; btn.disabled = true; const w = (BODY[2] + 40) * k; el.style.transformOrigin = '50% 80%';
    go([{transform: 'none', easing: 'ease-out'}, {transform: 'translateX(3px) scale(1.06,.9)', offset: .28, easing: 'cubic-bezier(.4,0,.8,.7)'}, {transform: `translate(${-w * 1.35}px,${-w * .35}px) rotate(-26deg)`}], 330, {fill: 'both', done: () => { stop(); hide(); then(); }});
  }
  let hinted = 0;
  function hint() {                                                // FILL THE VIAL, on its lock for a moment
    clearTimeout(hinted); tip.hidden = false; hinted = setTimeout(() => { tip.hidden = true; }, T.hint * 1000);
    tip.style.marginLeft = '0px'; const r = tip.getBoundingClientRect(), pg = U.$('pgHome').getBoundingClientRect(); const m = 4 + r.width * .05; tip.style.marginLeft = Math.max(0, pg.left + m - r.left) - Math.max(0, r.right - pg.right + m) + 'px';      // (all of it on the screen, as it pops up too)
    if (!still()) tip.animate([{transform: 'translate(-50%,-50%) scale(.3)', opacity: 0}, {transform: 'translate(-50%,-50%) scale(1.08)', opacity: 1, offset: .6}, {transform: 'translate(-50%,-50%)'}], {duration: 300, easing: 'ease-out'});
  }
  const ready = () => { const h = U.$('hub'); return !!h && !h.hidden && LFProgress.tutorialDone() && !document.getElementById('mm') && !(U.station && U.station.busy) && !U.$('shell').hidden && U.$('pgHome').classList.contains('on'); };
  function sync() {
    if (!el) return;
    if (U.$('shell').hidden) return busy ? 0 : free();
    if (!LFProgress.tutorialDone() || U.$('hub').hidden) { if (here && !busy) hide(); return; }
    if (document.getElementById('mm') || U.station && U.station.busy) return leave();
    if (ready()) { if (here && !gone && !busy && cur) { const w = want(); if (w.n !== cur.n && S.un < 0 || cur.ready && !w.ready) { fresh(); write(); draw(); } } come(); } wake();
  }
  function init() {
    const pg = U.$('pgHome'); if (!pg) return;
    el = U.el(`<div id="homeCrate" hidden><canvas aria-hidden="true"></canvas><button type="button"><b class="cr-c" hidden>Collect</b><b class="cr-h" role="status" hidden>${HINT}</b></button></div>`); pg.insertBefore(el, U.$('hub'));      // (under the hub, as the present is: FIGHT is in front of it)
    cv = el.querySelector('canvas'); btn = el.querySelector('button'); tag = el.querySelector('.cr-c'); tip = el.querySelector('.cr-h'); btn.addEventListener('click', press); if (document.fonts) document.fonts.ready.then(() => { if (G && cur) { G.say = null; write(); draw(); } });
    new ResizeObserver(() => requestAnimationFrame(() => { if (here && place()) draw(); })).observe(pg);      // (after FIGHT has found its own place)
    const eyes = new MutationObserver(sync);
    eyes.observe(pg, {attributes: true, attributeFilter: ['class']}); eyes.observe(U.$('shell'), {attributes: true, attributeFilter: ['hidden']}); eyes.observe(U.$('hub'), {attributes: true, attributeFilter: ['hidden'], childList: true});
    new MutationObserver(l => { if (l.some(m => [...m.addedNodes, ...m.removedNodes].some(n => n.id === 'mm'))) sync(); }).observe(document.body, {childList: true});
    document.addEventListener('visibilitychange', () => { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else sync(); }); addEventListener('lf-away', () => { if (!busy) free(); }); if (U.onCover) U.onCover(on => { if (!on) wake(); });
    sync();
  }
  return {init, refresh: sync, leave, free, press, roof, slot, opening: () => S.un >= 0 || busy, prepare: () => G ? Promise.resolve() : load(),
    state: () => ({here, gone, busy, built: !!G, plain: !!(G && G.plain), shown: !!el && !el.hidden, moving: anims.length, running: !!raf, frames, t, n: cur && cur.n, ready: !!(cur && cur.ready), says: G && (G.plain ? G.plain.textContent : G.say), collect: !!tag && !tag.hidden, hint: !!tip && !tip.hidden, level: S.lv, st: S.st, un: S.un, op: S.op, box: el && !el.hidden ? {x: left, y: top, k} : null, body: BODY.map((v, i) => (i % 2 ? top + (v - BOX[1]) * k : left + (v - BOX[0]) * k)), key: KEY.map(p => [left + (p[0] - BOX[0]) * k, top + (p[1] - BOX[1]) * k])}),
    pause() { cancelAnimationFrame(raf); raf = -1; }, resume() { raf = 0; wake(); }, step(dt) { for (let i = 0, n = Math.ceil(dt / .017 - 1e-6); i < n; i++) move(dt / n); draw(); }, set(o) { Object.assign(S, o); draw(); }};      // (the tests: stopped, and stepped by hand)
})());
