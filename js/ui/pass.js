// The Bad Pass's gold pass, in its rubber hand. On Home a long rubber arm comes down out of the top left corner, dips, humps up and
// drops into its hand, which holds the pass up to you: a button. A tap pushes it at you and opens the pass's own screen
// (js/ui/badpass.js), where the same hand comes down from the top and holds it there. A number on its corner, on Home, counts the
// rewards waiting. Its words are cut into the gold: BAD PASS, and UNLOCKED for a moment when you buy it (say()).
//   It is live (its own small WebGL canvas), from the owner's Meshy model (tools/bad_pass, js/pass-model.js): the fingers, the
//   loop and the thumb are the model's; the arm is a tube bent afresh each frame along a chain of springs, so it sways, lags and
//   wobbles as rubber would; the plaque is a slab with the model's face on it.
//   FIGHT           it lets itself be snapped back off the screen before the tube comes down, and stretches in again when Home is yours.
//                   It watches for the search's layer (#mm) itself, as the Lab Assistant does (js/ui/assistant.js).
//   Chemical X      what a match adds to it goes in under it, when you are back on Home (js/ui/passfill.js).
//   Customize       the same: out of the way while the robot's arms are up (js/ui/station.js).
// Units ("u"): the model's own. x right, y away from you, z up, from the middle of the plaque, which is 1.53 u wide.
LFUI.add('pass', (() => {
  const U = LFUI;
  const AT = [269, 437], SIZE = 180, LOWER = 0.1;                                // the plaque's middle in Home's painting, and one u there, in the painting's px
  const TOP = 1.62, LOW = 0.74, RIGHT = 1.02, D = 7;                 // how far the picture runs round the middle; the camera's distance
  const UNDER = 0.54;                                               // how far under your badge its middle hangs
  const HUMP = 1.27, LEFT = 1.0;                                    // how high the arm's hump stands, and how far left the hand reaches
  const YAW = -0.23, PITCH = 0.05, ROLL = 0.045;                     // how it is held: its right side turned a little to you
  const HOLD = [1, 1, 1, 1, 1, 1, 0.98, 0.91, 0.78, 0.6, 0.42, 0.26, 0.14, 0.06, 0.02, 0];   // how much of the hand's own movement each point of the arm has
  const RINGS = [3, 3, 4, 7, 9, 9, 9, 9, 9, 9, 9, 8, 8, 9, 6], SEG = 18;       // the tube: rings from each point to the next (closest where it bends), and round it
  const FINGERS = [[-0.355, 0.05, 0.37], [-0.12, 0.05, 0.37], [0.125, 0.05, 0.37], [0.37, 0.05, 0.37]];   // where they shade the arm
  const VS = `
attribute vec3 aP, aN, aK;             // aK: how open to the light (0-1), which part (finger 1-4, thumb 5, loop 6; plaque: 7 its face, 8 its walls), how much of that part
uniform mat4 uV, uM; uniform vec4 uF; uniform vec4 uT;   // the fingers lifted; the thumb's turn, the loop's push (x, z), -
varying vec3 vN, vP; varying float vA, vM;
void main() {
  vec3 p = aP, n = aN; float k = floor(aK.y + 0.5), w = aK.z;
  if (k > 0.5 && k < 4.5) {            // a finger: hinged where it comes over the top
    float a = -w * (k < 1.5 ? uF.x : k < 2.5 ? uF.y : k < 3.5 ? uF.z : uF.w), c = cos(a), s = sin(a); vec2 q = p.yz - vec2(0.06, 0.355);
    p.yz = vec2(q.x * c - q.y * s, q.x * s + q.y * c) + vec2(0.06, 0.355); n.yz = vec2(n.y * c - n.z * s, n.y * s + n.z * c);
  } else if (k > 4.5 && k < 5.5) {
    float a = w * uT.x, c = cos(a), s = sin(a); vec2 q = p.xz - vec2(0.015, -0.475);
    p.xz = vec2(q.x * c - q.y * s, q.x * s + q.y * c) + vec2(0.015, -0.475); n.xz = vec2(n.x * c - n.z * s, n.x * s + n.z * c);
  } else if (k > 5.5 && k < 6.5) p.xz += w * uT.yz;
  vP = aP; vA = aK.x; vM = k;
  vN = mat3(uM[0].xyz, uM[1].xyz, uM[2].xyz) * n;
  gl_Position = uV * (uM * vec4(p, 1.0));
}`;
  const FS = `
precision highp float;
uniform sampler2D uPaint, uForm, uBalls, uWords; uniform mat4 uM; uniform vec3 uS;   // uS: where the shine is, how bright; where the words change over
uniform vec2 uW;                       // which words are on either side of that
varying vec3 vN, vP; varying float vA, vM;
// the light of the room on a ball of rubber and on one of metal, as rendered: looked up by which way a spot faces
vec3 ball(vec3 n, float i) { vec2 q = n.xz * 0.488; float l = length(q); if (n.y > 0.0 || l > 0.484) q *= 0.484 / max(l, 1e-4); return texture2D(uBalls, vec2((q.x + 0.5 + i) * 0.5, 0.5 - q.y)).rgb; }
void main() {
  vec3 n = normalize(vN), c;
  if (vM < 6.5) {
    c = ball(n, 0.0);
    float a = smoothstep(0.0, 0.8, vA), e = 1.0 - clamp(-n.y, 0.0, 1.0);
    c *= mix(vec3(0.46, 0.20, 0.17), vec3(1.0), a);
    c += vec3(0.02, 0.20, 0.26) * e * e * e * (0.35 + 0.65 * smoothstep(-0.2, 0.7, -n.z)) * a;      // the lab's cyan round its lower edge
  } else if (vM < 7.5) {
    vec2 t = vec2(vP.x / 1.548 + 0.5, (0.361 - vP.z) / 0.722 * (478.0 / 512.0));
    vec3 p = texture2D(uPaint, t).rgb, f = texture2D(uForm, t).rgb, w = vec3(0.502); vec2 b = (f.xy - 0.502) * 2.0;
    float d = vP.x + vP.z * 0.45; vec2 q = vec2(vP.x / 1.20 + 0.5, (0.117 - vP.z) / 0.30);            // its words, cut into the gold: which way each spot of the cut faces, and how deep in shadow it is
    if (q.x > 0.0 && q.x < 1.0 && q.y > 0.0 && q.y < 1.0) w = texture2D(uWords, vec2(q.x, (clamp(q.y, 0.01, 0.99) + (d < uS.z ? uW.x : uW.y)) * 0.5)).rgb;
    b = clamp(b + (w.xy - 0.502) * 1.7, -0.95, 0.95); float cut = w.z * 1.992;
    vec3 m = normalize(mat3(uM[0].xyz, uM[1].xyz, uM[2].xyz) * vec3(b.x, -sqrt(max(0.05, 1.0 - dot(b, b))), b.y));
    float gold = smoothstep(0.10, 0.42, p.r - p.b) * smoothstep(0.30, 0.55, p.g / max(p.r, 0.02));
    vec3 l = ball(normalize(m + vec3(vP.x * 0.42, 0.0, vP.z * 0.5)), 1.0);                            // (a flat face this near shows more than one light: it sees a little of the room across it)
    float g = dot(l, vec3(0.333)), side = 0.70 + 0.32 * dot(m, normalize(vec3(-0.45, -0.75, 0.6)));
    c = p * side * mix(1.0, 0.74 + 0.52 * g, gold) + gold * p * vec3(1.0, 0.86, 0.55) * 0.42 * smoothstep(0.66, 1.0, g) + (1.0 - gold) * 0.10 * smoothstep(0.6, 1.0, g);
    float k = max(1.0 - cut, 0.0); c = c * max(vec3(1.0) - k * vec3(0.80, 1.20, 1.65), 0.0) + max(cut - 1.0, 0.0) * vec3(0.75, 0.66, 0.38);   // (gold in shadow is brown, never green)
    float s = uS.y * exp(-pow((d - uS.x) / 0.075, 2.0)) + uS.y * 0.5 * exp(-pow((d - uS.x + 0.19) / 0.025, 2.0));
    c += s * (0.45 * p + 0.30);
    c *= mix(vec3(0.34, 0.20, 0.20), vec3(1.0), smoothstep(0.05, 1.0, f.b));                           // the fingers' shadow
  } else {
    vec3 p = texture2D(uPaint, vec2((0.355 - vP.z) / 0.708, (480.5 + 31.0 * clamp((0.133 - vP.y) / 0.23, 0.0, 1.0)) / 512.0)).rgb;
    float g = dot(ball(normalize(n + vec3(0.0, 0.0, vP.z * 0.6)), 1.0), vec3(0.333));
    c = p * (0.72 + 0.62 * g) + 0.05 * g;
  }
  gl_FragColor = vec4(min(c, 1.0), 1.0);
}`;

  let el = null, cv, btn, R = null, loading = null, raf = 0, last = 0, t = 0, frames = 0;
  let here = false, away = true, u = 80, ox = 0, oy = 0, cw = 0, ch = 0, edge = -1.5, asked = 0, going = false, num = null, waiting = 0; const timers = new Set();
  let at = 'home';                                                  // whose page it is on: 'home', or 'pass' (its own screen)
  const HOST = {home: 'pgHome', pass: 'pgPass'}, page = k => U.$(HOST[k]), is = (k, c) => !!page(k) && page(k).classList.contains(c);
  const sin = Math.sin, cos = Math.cos, rnd = (a, b) => a + Math.random() * (b - a), reduce = () => U.reduce();
  // everything that moves is a weight on a spring: [where it is, how fast, where it wants to be, stiffness, drag]
  const sp = (k, c, x = 0) => ({x, v: 0, to: x, k, c});
  const H = {slide: sp(78, 12.5), x: sp(80, 8), z: sp(70, 7), size: sp(170, 13, 1), yaw: sp(70, 7), pitch: sp(80, 8), roll: sp(75, 6.5), lx: sp(90, 6), lz: sp(80, 6), thumb: sp(150, 13)};
  const F = [0, 1, 2, 3].map(() => sp(420, 26));
  let arm = [];                                                     // the arm's points: each {x, z, vx, vz}, how far it is from its rest
  const S = {next: 3.5, shine: 9, bright: 0, wipe: 9, from: 0, to: 0, down: false};

  // ---------- the picture ----------
  const unpack = async s => new Response(new Blob([Uint8Array.from(atob(s), c => c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer();
  const pic = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = no; i.src = src; });
  function slab() {                                                 // the plaque: its outline, once round, at four depths
    const px = [[555, 152], [712, 152], [728, 177], [1642, 177], [1658, 152], [1815, 152], [1951, 283], [1951, 715], [1815, 858], [555, 858], [419, 715], [419, 283]];
    const o = px.map(([x, y]) => [(x - 1185) / 1000, (505 - y) / 1000]), n = o.length, V = [], I = [];
    const inn = o.map((b, i) => { const a = o[(i + n - 1) % n], c = o[(i + 1) % n], e = (p, q) => { const x = q[0] - p[0], z = q[1] - p[1], l = Math.hypot(x, z); return [z / l, -x / l]; }, [ax, az] = e(a, b), [bx, bz] = e(b, c), k = 0.011 / (1 + ax * bx + az * bz); return [b[0] + (ax + bx) * k, b[1] + (az + bz) * k]; });
    const add = (p, y, N, k) => V.push(p[0], y, p[1], ...N, 1, k, 0) / 9 - 1;
    const quad = (a, b, c, d) => I.push(a, b, c, a, c, d);
    const f = inn.map(p => add(p, -0.1, [0, -1, 0], 7)); for (const [a, b, c] of [[0, 1, 2], [3, 4, 5], [0, 2, 11], [3, 5, 6], [2, 3, 11], [3, 6, 11], [11, 6, 7], [11, 7, 10], [10, 7, 8], [10, 8, 9]]) I.push(f[a], f[b], f[c]);
    for (let i = 0; i < n; i++) {
      const a = o[i], b = o[(i + 1) % n], x = b[0] - a[0], z = b[1] - a[1], l = Math.hypot(x, z), N = [-z / l, 0, x / l], B = [N[0] * 0.6, -0.8, N[2] * 0.6];
      quad(add(inn[i], -0.1, B, 7), add(inn[(i + 1) % n], -0.1, B, 7), add(b, -0.078, B, 7), add(a, -0.078, B, 7));
      quad(add(a, -0.078, N, 8), add(b, -0.078, N, 8), add(b, 0.133, N, 8), add(a, 0.133, N, 8));
    }
    return {V: new Float32Array(V), I: new Uint16Array(I)};
  }
  let got = null;                                                   // the canvas's WebGL, once it had any
  function ears(c) {
    c.addEventListener('webglcontextlost', e => { if (c !== cv) return; e.preventDefault(); R = null; loading = null; if (here) hide(); setTimeout(sync, 2500); });   // (given back by then as a rule; if not, load() takes a fresh canvas)
    c.addEventListener('webglcontextrestored', () => { if (c === cv) sync(); });
  }
  async function renderer(M) {
    const [buf, ...pics] = await Promise.all([unpack(M.mesh), pic(M.paint), pic(M.form), pic(M.balls), pic(M.words)]);
    const gl = cv.getContext('webgl2', {alpha: true, antialias: true, depth: true}) || cv.getContext('webgl', {alpha: true, antialias: true, depth: true});
    if (!gl) throw new Error('no WebGL'); got = gl;
    const p = gl.createProgram();
    for (const [type, src] of [[gl.VERTEX_SHADER, VS], [gl.FRAGMENT_SHADER, FS]]) { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); }
    ['aP', 'aN', 'aK'].forEach((n, i) => gl.bindAttribLocation(p, i, n)); gl.linkProgram(p); gl.useProgram(p);
    const at = {}; for (const n of ['uV', 'uM', 'uF', 'uT', 'uS', 'uW', 'uPaint', 'uForm', 'uBalls', 'uWords']) at[n] = gl.getUniformLocation(p, n);
    pics.forEach((im, i) => {
      gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, i === 2 ? gl.LINEAR : gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      gl.uniform1i(at[['uPaint', 'uForm', 'uBalls', 'uWords'][i]], i);
    });
    // the hand: its numbers are kept by kind (all x, all y...), its triangles as steps from one corner to the next
    const n = M.verts, P = new Int16Array(buf, 0, n * 3), N = new Int8Array(buf, n * 6, n * 3), K = new Uint8Array(buf, n * 9, n * 3), dI = new DataView(buf, n * 12), hv = new Float32Array(n * 9), hi = new Uint16Array(M.idx);
    for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) { hv[i * 9 + k] = P[k * n + i] / M.q; hv[i * 9 + 3 + k] = N[k * n + i] / 127; hv[i * 9 + 6 + k] = K[k * n + i] / (k === 1 ? 40 : 255); }
    for (let i = 0, a = 0; i < M.idx; i++) hi[i] = a = (a + dI.getInt16(i * 2, true)) & 65535;
    const rows = RINGS.reduce((a, b) => a + b, 1), tv = new Float32Array(rows * SEG * 9), ti = [];
    for (let i = 0; i < rows - 1; i++) for (let j = 0; j < SEG; j++) { const a = i * SEG + j, b = i * SEG + (j + 1) % SEG; ti.push(a, b, b + SEG, a, b + SEG, a + SEG); }
    const mesh = (V, I, live) => { const v = gl.createBuffer(), i = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, v); gl.bufferData(gl.ARRAY_BUFFER, V, live ? gl.DYNAMIC_DRAW : gl.STATIC_DRAW); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, i); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, I, gl.STATIC_DRAW); return {v, i, n: I.length}; };
    const s = slab(), parts = {hand: mesh(hv, hi), slab: mesh(s.V, s.I), tube: mesh(tv, new Uint16Array(ti), true)};
    gl.enable(gl.DEPTH_TEST); gl.clearColor(0, 0, 0, 0); for (let i = 0; i < 3; i++) gl.enableVertexAttribArray(i);
    const draw = m => { gl.bindBuffer(gl.ARRAY_BUFFER, m.v); if (m === parts.tube) gl.bufferSubData(gl.ARRAY_BUFFER, 0, tv); for (let i = 0; i < 3; i++) gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 36, i * 12); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, m.i); gl.drawElements(gl.TRIANGLES, m.n, gl.UNSIGNED_SHORT, 0); };
    return {gl, path: M.path, tv, draw(view, m) {
      gl.viewport(0, 0, cv.width, cv.height); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.uniformMatrix4fv(at.uV, false, view); gl.uniformMatrix4fv(at.uM, false, m);
      gl.uniform4f(at.uF, ...F.map(f => f.x)); gl.uniform4f(at.uT, H.thumb.x, H.lx.x, H.lz.x, 0); gl.uniform3f(at.uS, S.shine, S.bright, S.wipe); gl.uniform2f(at.uW, S.to, S.from);
      draw(parts.slab); draw(parts.hand); gl.uniformMatrix4fv(at.uM, false, ONE); draw(parts.tube);
    }};
  }
  const ONE = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
  function hold() {                                                 // where the hand is, as a matrix: turned, sized, and put there
    const a = YAW + H.yaw.x, b = PITCH + H.pitch.x, r = ROLL + H.roll.x, k = H.size.x, ca = cos(a), sa = sin(a), cb = cos(b), sb = sin(b), cr = cos(r), sr = sin(r);
    // roll (in the picture), then pitch (its top toward you), then yaw (about the upright)
    const turn = ([x, y, z]) => { let X = x * ca - y * sa, Y = x * sa + y * ca, Z = z; [Y, Z] = [Y * cb - Z * sb, Y * sb + Z * cb]; return [(X * cr - Z * sr) * k, Y * k, (X * sr + Z * cr) * k]; };
    const X = turn([1, 0, 0]), Y = turn([0, 1, 0]), Z = turn([0, 0, 1]);
    return [...X, 0, ...Y, 0, ...Z, 0, H.slide.x + H.x.x, -(k - 1) * 1.2, H.z.x, 1];
  }
  function tube(m) {                                                // the arm, bent along its points: the first are in the hand, the last past the edge of the screen
    const path = R.path, n = path.length, P = [], V = R.tv, up = at === 'pass';
    const e = edge - 0.12, dip = up ? n : n - 4, bend = up ? 0 : (path[dip][0] + e) / 2;   // (from its dip it rises to the edge of the screen, however far that is)
    for (let i = 0; i < n; i++) {
      let [x, y, z, r] = path[i]; if (i > dip) x = bend - (i - dip - 1) * (bend - e);
      if (up && i > 6) { const k = i - 6; x = path[6][0] - 0.05 * k + 0.06 * sin(k * 0.9); z = path[6][2] + 0.22 * k; }   // (on its own screen it comes straight down from the top)
      const h = HOLD[i], q = arm[i], hx = m[0] * x + m[4] * y + m[8] * z + m[12], hy = m[1] * x + m[5] * y + m[9] * z + m[13], hz = m[2] * x + m[6] * y + m[10] * z + m[14];
      P.push([hx * h + (x + q.x) * (1 - h), hy * h + y * (1 - h), hz * h + (z + q.z) * (1 - h), r]);
    }
    const tip = FINGERS.map(([x, y, z]) => [m[0] * x + m[4] * y + m[8] * z + m[12], m[1] * x + m[5] * y + m[9] * z + m[13], m[2] * x + m[6] * y + m[10] * z + m[14]]);
    const C = [], far = (a, b) => Math.sqrt(Math.hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2])) || 0;                           // a smooth line through the points, however far apart they are (centripetal)
    for (let i = 0; i < n - 1; i++) { const a = P[Math.max(i - 1, 0)], b = P[i], c = P[i + 1], d = P[Math.min(i + 2, n - 1)], N = RINGS[i], k1 = far(b, c), k0 = far(a, b) || k1, k2 = far(c, d) || k1;
      const m0 = b.map((v, k) => k1 * ((v - a[k]) / k0 - (c[k] - a[k]) / (k0 + k1)) + c[k] - v), m1 = c.map((v, k) => k1 * ((d[k] - v) / k2 - (d[k] - b[k]) / (k1 + k2)) + v - b[k]);
      for (let j = 0; j < N + (i === n - 2 ? 1 : 0); j++) { const s = j / N, s2 = s * s, s3 = s2 * s; C.push(b.map((v, k) => (2 * s3 - 3 * s2 + 1) * v + (s3 - 2 * s2 + s) * m0[k] + (3 * s2 - 2 * s3) * c[k] + (s3 - s2) * m1[k])); } }
    let nx = 0, ny = 1, nz = 0, len = 0, o = 0, px = 0, py = 0, pz = 0;
    for (let i = 0; i < C.length; i++) {
      const a = C[Math.max(i - 1, 0)], c = C[i], b = C[Math.min(i + 1, C.length - 1)];
      let tx = b[0] - a[0], ty = b[1] - a[1], tz = b[2] - a[2]; const tl = Math.hypot(tx, ty, tz) || 1; tx /= tl; ty /= tl; tz /= tl;
      const st = i ? Math.hypot(c[0] - a[0], c[1] - a[1], c[2] - a[2]) : 0; len += st;
      let d = nx * tx + ny * ty + nz * tz; nx -= d * tx; ny -= d * ty; nz -= d * tz; d = Math.hypot(nx, ny, nz) || 1; nx /= d; ny /= d; nz /= d;
      const bx = ty * nz - tz * ny, by = tz * nx - tx * nz, bz = tx * ny - ty * nx;
      // which way it bends, and how hard: rubber folds on the inside of a bend
      const kx = i ? (tx - px) / (tl / 2) : 0, ky = i ? (ty - py) / (tl / 2) : 0, kz = i ? (tz - pz) / (tl / 2) : 0; px = tx; py = ty; pz = tz;
      for (let j = 0; j < SEG; j++) {
        const g = j / SEG * 2 * Math.PI, cg = cos(g), sg = sin(g), ux = nx * cg + bx * sg, uy = ny * cg + by * sg, uz = nz * cg + bz * sg;
        const f = Math.min(1, Math.max(0, (ux * kx + uy * ky + uz * kz - 1.5) / 4)), w = len * 125, r = c[3] * (1 - 0.055 * f * (0.5 + 0.5 * sin(w))), sl = 0.26 * f * cos(w);
        const X = c[0] + ux * r, Y = c[1] + uy * r, Z = c[2] + uz * r; let lit = 1 - 0.3 * f * (0.5 + 0.5 * sin(w));
        for (const s of tip) { const dx = s[0] - X, dy = s[1] - Y, dz = s[2] - Z, l = Math.hypot(dx, dy, dz), q = 0.135 / Math.max(l, 0.135); lit *= 1 - 0.75 * q * q * Math.max(0, 0.25 + 0.75 * (dx * ux + dy * uy + dz * uz) / l); }
        V[o] = X; V[o + 1] = Y; V[o + 2] = Z; V[o + 3] = ux + tx * sl; V[o + 4] = uy + ty * sl; V[o + 5] = uz + tz * sl; V[o + 6] = lit; V[o + 7] = 0; V[o + 8] = 0; o += 9;
      }
    }
  }
  function draw() {
    if (!R || !cw || R.gl.isContextLost()) return;
    const m = hold(), n = 3, f = 12, A = (f + n) / (f - n), B = -2 * f * n / (f - n), sx = 2 * u * D / cw, sz = 2 * u * D / ch, qx = 2 * ox / cw - 1, qz = 1 - 2 * oy / ch;
    tube(m); R.draw([sx, 0, 0, 0, qx, qz, A, 1, 0, sz, 0, 0, qx * D, qz * D, A * D + B, D], m); frames++;
    if (waiting && at === 'home') {                                 // the number rides on the pass's top right corner
      const [X, Y, Z] = [0, 1, 2].map(k => m[k] * 0.70 - m[4 + k] * 0.1 + m[8 + k] * 0.31 + m[12 + k]), q = u * D / (D + Y);
      num.style.transform = `translate(${(ox + X * q).toFixed(1)}px,${(oy - Z * q).toFixed(1)}px) translate(-50%,-50%)`;
    }
  }

  // ---------- how it moves ----------
  const go = (s, dt) => { s.v += (s.k * (s.to - s.x) - s.c * s.v) * dt; s.x += s.v * dt; };
  function drum() { [3, 2, 1, 0].forEach((i, n) => { after(n * 85, () => { F[i].to = 0.42; after(95, () => { F[i].to = 0; }); }); }); }   // its fingers, one after another
  function shine() { S.shine = -1.15; S.bright = 1; }
  function show() { H.yaw.v += 1.5; H.roll.v -= 1.0; H.size.v += 0.9; H.lx.v -= 0.7; shine(); }                                         // "look at this": a shake and a shine
  function act() { const r = Math.random(); if (r < 0.45) { drum(); after(420, shine); } else if (r < 0.8) show(); else { H.thumb.to = -0.16; after(170, () => { H.thumb.to = 0.03; after(160, () => { H.thumb.to = 0; }); }); } }
  function move(dt) {
    t += dt;
    if (!away && (S.next -= dt) <= 0) { S.next = rnd(4.2, 7.5); act(); }
    H.x.to = 0.022 * sin(t * 0.83 + 1); H.z.to = 0.034 * sin(t * 1.55) + 0.010 * sin(t * 2.7 + 2);
    H.yaw.to = 0.085 * sin(t * 0.92) ; H.pitch.to = 0.04 * sin(t * 1.21 + 0.7) + (S.down ? -0.10 : 0); H.roll.to = 0.030 * sin(t * 1.55 - 0.9); H.size.to = S.down ? 0.93 : 1;
    H.lx.to = -0.016 * sin(t * 1.55 - 1.1) - 0.10 * H.slide.v * 0.2; H.lz.to = -0.022 * sin(t * 1.55 - 0.8) - Math.min(Math.max(0.12 * H.z.v, -0.07), 0.07);
    for (const k in H) go(H[k], dt); for (const f of F) { go(f, dt); if (f.x < 0) { f.x = 0; f.v = 0; } }
    if (S.bright) { S.shine += dt * 2.6; if (S.shine > 1.5) S.bright = 0; }
    if (S.from !== S.to) { S.wipe = S.shine; if (!S.bright) { S.from = S.to; S.wipe = 9; } }
    // the arm: each point hangs on its own spring and on its neighbours', so what the hand does runs back along it
    const n = arm.length;
    for (let i = 0; i < n; i++) { const a = arm[i], p = arm[Math.max(i - 1, 0)], q = arm[Math.min(i + 1, n - 1)], far = i / (n - 1), h = HOLD[i];
      const tx = H.slide.x, tz = h * H.z.x + 0.030 * sin(t * 1.55 - (n - i) * 0.62) * (1 - h) * (i < n - 1 ? 1 : 0);
      a.vx += (190 * (tx - a.x) + 60 * (p.x + q.x - 2 * a.x) - 15 * a.vx) * dt; a.vz += ((70 + 60 * far) * (tz - a.z) + 160 * (p.z + q.z - 2 * a.z) - 6.5 * a.vz - 0.55 * (1 - h) * H.slide.v) * dt; }
    for (const a of arm) { a.x += a.vx * dt; a.z += a.vz * dt; }
  }
  function step(dt) { const n = Math.max(1, Math.ceil(dt / 0.006)); for (let i = 0; i < n; i++) move(dt / n); }
  const shown = () => here && !document.hidden && !U.$('shell').hidden && (is(at, 'on') || is(at, 'peek'));
  function frame(now) {
    raf = 0; if (!R || !shown()) return;
    step(Math.min(Math.max(now - last, 0) / 1000, 0.05)); last = now; draw();      // (after a long wait a frame's time can be from before it was asked for)
    if (away && H.slide.x < edge - 1.3) return hide();
    raf = requestAnimationFrame(frame);
  }
  function wake() { if (raf || !R || !shown()) return; if (reduce()) { draw(); return; } last = performance.now(); raf = requestAnimationFrame(frame); }

  // ---------- where it is ----------
  function size(left, top) {                                        // its canvas, at left, top on the page, cw by ch; its button over the pass
    const k = Math.min(devicePixelRatio || 1, 3), w = Math.round(cw * k), h = Math.round(ch * k);
    el.style.left = left.toFixed(2) + 'px'; el.style.top = top.toFixed(2) + 'px'; cv.style.width = cw.toFixed(2) + 'px'; cv.style.height = ch.toFixed(2) + 'px'; if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    Object.assign(btn.style, {left: (ox - 0.82 * u).toFixed(1) + 'px', top: (oy - 0.5 * u).toFixed(1) + 'px', width: (1.62 * u).toFixed(1) + 'px', height: (1.04 * u).toFixed(1) + 'px'});
    return true;
  }
  function placeUp() {                                              // on its own screen: in the space the screen keeps for it (.bp-hero), from the top of the page down
    const box = page('pass').querySelector('.bp-hero'), r = box && box.getBoundingClientRect(), p = page('pass').getBoundingClientRect(); if (!r || !r.width || !r.height) return false;
    u = Math.min(r.width / 1.80, r.height / 1.10); const x = r.left - p.left + r.width / 2 + 0.05 * u; oy = r.top - p.top + r.height / 2 - 0.02 * u;
    ox = 1.24 * u; cw = ox + 1.06 * u; ch = oy + 1.35 * u; edge = -9;                // (room at the sides for when it comes at you, and below for how far it bounces as it drops in)
    return size(x - ox, 0);
  }
  function spot() {                                                 // on Home: left of the Lab Assistant, where the painting says: clear of it, of the screen's edge and of the bar along the top
    const g = typeof HOMEBOT !== 'undefined' && HOMEBOT.geo ? HOMEBOT.geo() : null, pg = page('home'); if (!g) return null;
    let k = SIZE * g.s, x = g.ox + AT[0] * g.s, y = g.oy + AT[1] * g.s;
    const la = document.getElementById('labAst'), tap = la && la.querySelector('.la-tap'), wall = tap ? parseFloat(la.style.left) + parseFloat(tap.style.left) - 0.14 * k : NaN;   // (a narrow screen moves the assistant in)
    const right = Math.min(x + 0.8 * k, wall || 1e4); k = Math.min(k, right / (0.8 + LEFT)); x = right - 0.8 * k;
    const bar = U.$('resbar'), r = bar && bar.getBoundingClientRect(); if (r && r.height) y = Math.max(y, r.bottom - pg.getBoundingClientRect().top + 2 + HUMP * k);
    const tag = document.querySelector('#homeName .nm-n'); if (tag && tag.offsetHeight) y = Math.max(y, tag.parentElement.offsetTop + tag.offsetTop + tag.offsetHeight + UNDER * k);      // (and under your researcher badge)
    return {k, x, y: y + LOWER * k};      // (and a smudge lower than all that: the owner, 2026-12-21)
  }
  let stood = null; const stands = () => here && at === 'home' && stood || spot();      // (where it was put, or would be)
  const foot = () => { const s = stands(); return s ? s.y + 0.51 * s.k : null; };   // how far down Home it reaches: the rank flask hangs from there down (js/ui/ranktube.js)
  function place() {
    if (at === 'pass') return placeUp();
    const s = spot(); if (!s) return false; u = s.k; ox = s.x; oy = s.y; const was = stood; stood = s; if (here && !(was && Math.abs(was.y - s.y) + Math.abs(was.k - s.k) < 0.3)) requestAnimationFrame(() => { if (U.ranktube) U.ranktube.moved(); });
    const top = oy - TOP * u; edge = -ox / u; cw = ox + RIGHT * u; ch = (TOP + LOW) * u; oy = TOP * u;
    return size(0, top);
  }
  const after = (ms, f) => { const i = setTimeout(() => { timers.delete(i); f(); }, ms); timers.add(i); };
  const stop = () => { timers.forEach(clearTimeout); timers.clear(); for (const f of F) f.to = 0; H.thumb.to = 0; };
  function rest() { for (const k in H) { H[k].x = H[k].to = k === 'size' ? 1 : 0; H[k].v = 0; } arm = R.path.map(() => ({x: 0, z: 0, vx: 0, vz: 0})); S.from = S.to = 0; S.wipe = 9; S.bright = 0; S.down = false; }
  function load() {                                                 // the model is fetched the first time Home is yours
    return loading || (loading = (window.PASSMODEL ? Promise.resolve() : new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'js/pass-model.js?v=3'; s.async = true; s.onload = ok; s.onerror = no; document.head.appendChild(s); }))
      .then(() => { if (got && got.isContextLost()) { cv = LFGL.anew(cv); got = null; ears(cv); } return renderer(window.PASSMODEL); }).then(r => { if (got.isContextLost()) throw new Error('its graphics were taken'); R = r; asked = 0; }).catch(e => { loading = null; asked++; here = false; if (el) el.hidden = true; console.warn('Bad Pass: ' + (e && e.message || 'its model did not load')); }));
  }
  function arrive() {
    if (at === 'pass') { const z = oy / u + 0.75; H.z.x = z; H.z.v = -4; H.roll.x = 0.2; for (const [i, a] of arm.entries()) a.z = HOLD[i] * z; return; }   // dropped in from above
    H.slide.x = edge - 1.35; H.slide.v = 3; for (const a of arm) a.x = H.slide.x; H.roll.x = -0.25;
  }
  function come() {                                                 // the arm shoots in from the side and stretches past before it settles
    if (here && !away) return;
    if (!R) { if (asked < 2) load().then(() => { if (R) sync(); }); return; }
    const turning = here; here = true; away = going = false; stop(); count(); el.hidden = false; btn.disabled = false;
    if (!place()) { here = false; away = true; el.hidden = true; return; }
    if (!turning) { rest(); S.next = 2.2; if (!reduce()) arrive(); } else say(0);
    H.slide.to = 0; H.slide.k = 78; H.slide.c = 12.5; if (!reduce()) after(620, shine); draw(); wake(); warm();
  }
  function leave() {                                                // snapped back by its own elastic
    if (!here || away) return;
    away = true; btn.disabled = true; stop(); if (reduce() || !shown()) return hide();
    H.slide.to = 0.16; H.slide.k = 160; H.slide.c = 16; H.roll.v -= 1.2; H.size.v += 0.8; for (const a of arm) a.vx -= 3.4;   // the arm is pulled first; the hand holds on a moment
    after(95, () => { H.slide.to = edge - 2.6; H.slide.k = 62; H.slide.c = 1.5; H.roll.v += 5; H.yaw.v -= 3; });
    after(700, () => { if (away) hide(); }); wake();
  }
  let warmed = false;
  function warm() { if (warmed || at !== 'home') return; warmed = true; setTimeout(() => { if (U.badpass) U.badpass.warm(); }, 1500); }   // the screen's pictures, so that it opens whole
  function hide() { stop(); here = false; away = true; going = false; el.hidden = true; cancelAnimationFrame(raf); raf = 0; cv.width = cv.height = 1; }   // (its canvas's memory goes back)

  // ---------- the button ----------
  function open() {                                                 // on Home: it comes at you, then its screen opens. On that screen: it just plays
    if (!here || away || going) return;
    if (U.H) { U.H.unlock(); U.H.buzz(10); }
    stop(); thrust(); if (at === 'pass') { S.next = 5; drum(); shine(); if (reduce()) draw(); return; }
    going = true; if (U.H.wake) U.H.wake('pass'); if (reduce()) return U.H.page('pass');
    after(170, () => { going = false; if (ready()) U.H.page('pass'); });
  }
  function thrust() { H.size.v += 3.6; H.roll.v += 1.6; H.yaw.v -= 1.2; H.z.v += 0.5; H.lx.v -= 1.4; }
  function unlocked() { if (!here || away) return; stop(); thrust(); S.next = 6; drum(); say(1); after(2600, () => say(0)); if (reduce()) draw(); }   // bought: the gold says so
  function count() {                                                // what waits to be claimed
    waiting = Math.max(0, LFPass.ready(LFProgress.pro) - (U.passfill ? U.passfill.held() : 0)); num.hidden = !waiting || at !== 'home'; U.setText(num, waiting > 9 ? '9+' : waiting);
    btn.setAttribute('aria-label', waiting && at === 'home' ? `Bad Pass: ${waiting} to claim` : 'Bad Pass');
  }
  function say(i) { if (S.to === i && S.from === i) return; S.from = S.to; S.to = i; if (reduce()) { S.from = i; draw(); return; } shine(); S.wipe = S.shine; }

  const ready = () => { const h = U.$('hub'); return !!h && !h.hidden && LFProgress.tutorialDone() && !document.getElementById('mm') && !(U.station && U.station.busy) && !U.$('shell').hidden && is('home', 'on'); };
  function sync() {
    if (!el) return;
    if (U.$('shell').hidden || document.body.classList.contains('scov') || !LFProgress.tutorialDone() || U.$('hub').hidden) { if (here) hide(); return; }   // (scov: a scene fills the screen, the versus or the results)
    const want = is('pass', 'on') ? 'pass' : is('home', 'on') ? 'home' : at;
    if (want !== at && !is(at, 'peek')) { if (here) hide(); at = want; page(at).appendChild(el); }   // the page it was on has slid away: over to the other
    if (at === 'pass') { if (is('pass', 'on')) come(); return wake(); }
    if (document.getElementById('mm') || U.station && U.station.busy) return leave();
    if (ready()) come();
    if (here) count();
    wake();
  }
  function init() {
    const pg = U.$('pgHome'); if (!pg || typeof DecompressionStream === 'undefined') return;
    el = U.el('<div id="passHand" hidden><canvas aria-hidden="true"></canvas><button type="button" aria-label="Bad Pass"></button><b class="ph-n" aria-hidden="true" hidden></b></div>'); pg.appendChild(el);
    cv = el.querySelector('canvas'); btn = el.querySelector('button'); num = el.querySelector('.ph-n');
    btn.addEventListener('click', open);
    const down = v => () => { S.down = v; }; btn.addEventListener('pointerdown', down(true)); for (const e of ['pointerup', 'pointercancel', 'pointerleave']) btn.addEventListener(e, down(false));
    ears(cv); LFGL.spare(() => { if (here || !R) return null; R = null; loading = null; return got; });   // (as the flask's: js/ui/ranktube.js)
    new ResizeObserver(() => { if (here && place()) draw(); }).observe(pg);
    const eyes = new MutationObserver(sync);
    for (const k in HOST) if (page(k)) eyes.observe(page(k), {attributes: true, attributeFilter: ['class']}); eyes.observe(U.$('shell'), {attributes: true, attributeFilter: ['hidden']}); eyes.observe(U.$('hub'), {attributes: true, attributeFilter: ['hidden'], childList: true});
    new MutationObserver(l => { if (l.some(m => [...m.addedNodes, ...m.removedNodes].some(n => n.id === 'mm'))) sync(); }).observe(document.body, {childList: true});
    document.addEventListener('visibilitychange', wake);
    if (U.onCover) U.onCover(sync);
    sync();
  }
  function cheer(k) { if (!here || away || reduce()) return; S.next = 5; if (k) { stop(); thrust(); drum(); shine(); } else { H.z.v += 0.35; H.roll.v -= 0.5; } wake(); }   // Chemical X goes into it (js/ui/passfill.js): a nudge, and a shake as it reaches a tier (k)
  return {init, refresh: sync, open, leave, unlocked, count, foot, cheer, spot: stands,
    // for the tests: what it is doing, and time stepped by hand
    state: () => ({at, here, away, waiting, ready: !!R, shown: !!el && !el.hidden, running: !!raf, frames, unit: u, slide: H.slide.x, lift: H.z.x, turn: H.yaw.x, size: H.size.x, words: S.to, fingers: F.map(f => f.x)}),
    step(dt) { step(dt); draw(); }, act: {drum, shine, show}, arrive, pause() { cancelAnimationFrame(raf); raf = -1; }, resume() { raf = 0; wake(); }};
})());
