// What you won, poured into your flask. After a match, or three or four with FIGHT AGAIN, the moment you are back on Home: the barrel of
// Chemical X turns in the middle of the room with how much you won under it, floats over to your flask (js/ui/ranktube.js), the flask's
// cap flips open, the barrel's lid pops off, and it pours all of it in. The flask rises as the stream lands in it, and the number on the
// showcase over it counts up with it. Then both close again and the barrel is gone.
//   hold(ms)     not before then: Home is only passed through, on the way to the next match (FIGHT AGAIN)
//   add(rec)     a settled match's Chemical X, kept until you are Home (js/ui/results.js)      go()    the flask hangs there: pour it, if there is any (js/ui/ranktube.js)
//   Nothing to pour (you lost as much as you won, or more), less motion, or no WebGL: the flask just goes to where you are.
//   FIGHT, or leaving Home, calls it off at once: not begun to pour, it all waits for the next time; begun, it is all in. A tap goes through to
//   whatever is under it: nothing here can be touched, and nothing waits for it. All of it was saved when the match was.
// The barrel is the owner's Meshy model made light (tools/chemx: js/chemx-model.js, media/chemx), drawn live on one WebGL canvas that is
// there only while it pours. The liquid is your clearance's colour, as the flask has it.
LFUI.add('pour', (() => {
  const U = LFUI, EL = 8 * Math.PI / 180, TALL = 1.904, FALL = 2.35, OVER = [1.95, .86, .42, 1.68], HEAD = .15;   // the camera looks down on it a little, as the painting's does; the barrel's height in its own units; how high over the flask's mouth the lip is that it runs over (the flask's radii), and how far to the right of it: at least, or past the end of the showcase's number (half a digit for each, and as wide as its plaque lets it); how deep it runs over it (the barrel's units)
  const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k, at = (t, a, b) => cl((t - a) / (b - a));
  const io = k => k * k * (3 - 2 * k), out = k => 1 - (1 - k) ** 3, back = k => 1 + 2.4 * (k - 1) ** 3 + 1.4 * (k - 1) ** 2;
  const T = {fly: .62, there: 1.42, cap: 1.24, pop: 1.56, tip: 1.80, tipped: 2.26, flow: 2.10, shut: .58, gone: 1.16};   // s: it sets off, hangs over the flask; the flask's cap, its own lid; it tips, and runs. shut, gone: after the last of it has run
  const CX = () => LFProgress.pro.rp;
  let held = 0, due = null, S = null, G = null, loading = null, tries = 0, waits = false;      // due: {from, to}, what is still to be poured (to is always what you have); S: the one being poured

  // ---------- its picture ----------
  const VB = `attribute vec3 aP, aN; attribute vec2 aU; attribute float aM; uniform mat3 uR; uniform vec4 uAt; uniform vec2 uView, uE; uniform vec3 uSq; varying vec3 vN, vO, vW; varying vec2 vU; varying float vM;
void main() { vO = aP; vN = aN; vU = vec2(aU.x, 1.0 - aU.y); vM = aM; vec3 w = uR * (aP * uSq); vW = w; vec3 v = vec3(w.x, w.y * uE.x - w.z * uE.y, w.y * uE.y + w.z * uE.x);
  vec2 p = uAt.xy + vec2(v.x, -v.y) * uAt.z; gl_Position = vec4(p.x / uView.x * 2.0 - 1.0, 1.0 - p.y / uView.y * 2.0, -(v.z + uAt.w) * 0.2, 1.0); }`;
  const FB = `precision highp float; varying vec3 vN, vO, vW; varying vec2 vU; varying float vM; uniform sampler2D uNrm, uMat; uniform mat3 uR; uniform vec2 uE; uniform vec3 uB, uC, uLamp; uniform float uLit, uLiq, uLip, uMouth, uA1, uTime;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
// the lab it hangs in: lamps high on the left, the cyan of the wall on the right, a dark floor. r: how blurred it is seen
vec3 room(vec3 d, float r) { float s = 0.05 + 0.55 * r;
  vec3 c = mix(vec3(0.05, 0.07, 0.13), vec3(0.26, 0.35, 0.52), smoothstep(-0.7, 0.25, d.y)); c = mix(c, vec3(0.62, 0.74, 0.95), smoothstep(0.25, 1.0, d.y) * 0.75);
  vec2 k = vec2(atan(d.x, d.z), asin(clamp(d.y, -1.0, 1.0)));
  float a = smoothstep(0.34 + s, 0.34 - s * 0.5, abs(k.x + 0.82)) * smoothstep(0.42 + s, 0.42 - s * 0.5, abs(k.y - 0.48)); c += vec3(1.0, 0.98, 0.94) * 2.5 * a * (1.0 - 0.55 * r);
  c += vec3(0.30, 0.78, 1.0) * 1.5 * smoothstep(0.16 + s, 0.0, abs(k.x - 1.36)) * smoothstep(1.2, 0.2, abs(k.y - 0.1)) * (1.0 - 0.5 * r);
  return c; }
void main() {
  vec3 n, alb; float ao = 1.0, ro = 0.4, black = 0.0;
  if (vM < 0.5) { vec3 m = texture2D(uMat, vU).rgb; n = normalize(texture2D(uNrm, vU).rgb * 2.0 - 1.0); alb = pow(vec3(m.r), vec3(2.2)) * vec3(0.975, 0.985, 1.02); ao = m.g; ro = clamp(m.b, 0.16, 0.8); black = smoothstep(0.42, 0.28, m.r); }
  else { n = normalize(vN); if (vM < 1.5) { alb = vec3(0.07, 0.075, 0.09); ro = 0.34; } else { alb = vec3(0.05, 0.052, 0.06); ro = 0.5; ao = 0.8; } }
  vec3 w = normalize(uR * n), N = vec3(w.x, w.y * uE.x - w.z * uE.y, w.y * uE.y + w.z * uE.x); if (N.z < 0.0 && vM > 0.5) N = -N;
  vec3 V = vec3(0.0, 0.0, 1.0), L = normalize(vec3(-0.52, 0.56, 0.64)), R = reflect(-V, N); float nl = max(dot(N, L) * 0.82 + 0.18, 0.0), nv = max(N.z, 0.0);
  vec3 sky = mix(vec3(0.13, 0.14, 0.24), vec3(0.46, 0.56, 0.76), N.y * 0.5 + 0.5);
  vec3 c = alb * (sky * ao + vec3(1.0, 0.97, 0.93) * 0.92 * nl * mix(0.55, 1.0, ao) + vec3(0.22, 0.60, 0.95) * 0.34 * max(dot(N, normalize(vec3(0.95, 0.05, 0.25))), 0.0) * ao);
  float F = 0.04 + 0.96 * pow(1.0 - nv, 5.0) * (1.0 - 0.6 * ro); c += room(R, ro) * F * mix(0.35, 1.0, ao);
  // ---- the light of what is in it
  vec3 to = uLamp - vW; float d2 = dot(to, to); to /= sqrt(d2); vec3 W = vM < 0.5 ? w : normalize(uR * normalize(vN)); c += uB * uLit * (alb + 0.03) * max(dot(W, to) * 0.7 + 0.3, 0.0) * 0.55 / (0.12 + d2);
  float rad = length(vO.xy);
  if (vM > 0.5 && vM < 1.5 && rad < uMouth + 0.004 && vO.z < uLip - 0.008) {                       // the inside: steel, full of it as far as it stands
    float deep = clamp((uLip - vO.z) * 0.8, 0.0, 1.0); c = c * mix(1.0, 0.35, deep) + uB * uLit * 0.30 * (1.0 - 0.5 * deep);
    // what is in it, seen through its mouth: its level surface from a little above, and where it comes out over the lip, the liquid itself
    vec3 ax = uR * vec3(0.0, 0.0, 1.0), eye = vec3(0.0, uE.y, uE.x); float h = uLiq - vW.y, lq = smoothstep(-0.010, 0.010, h), sm = (uLip - dot(vW, ax)) / max(dot(eye, ax), 0.05), sl = max(h, 0.0) / uE.y, front = smoothstep(-0.05, 0.05, sl - sm);
    vec3 p = vW + eye * min(sl, sm); float wv = noise(vec2(p.x * 7.0 + uTime * 3.2, p.z * 9.0)), hh = uLiq - p.y;
    vec3 top = mix(uB, uC, 0.30 + 0.75 * smoothstep(0.35, 0.8, wv)) * 1.05, body = mix(uB * 0.62, uB * 1.05, smoothstep(0.30, 0.0, hh)); body = mix(body, uC, 0.55 * smoothstep(0.55, 0.85, noise(vec2(p.x * 8.0 + uTime * 4.0, p.y * 14.0)))); body += (uC * 0.6 + 0.5) * smoothstep(0.030, 0.0, hh);
    vec3 q = mix(top, body, front); q += (uC * 0.5 + 0.30) * smoothstep(0.030, 0.0, h);
    c = mix(c, q, lq * step(0.001, uLit)); }
  float win = black * step(abs(vO.z + 0.06), 0.36) * step(0.575, rad) * smoothstep(0.02, 0.10, uLit);   // and through the dark glass of its X
  if (win > 0.0) { float h = uLiq - vW.y, lq = smoothstep(-0.03, 0.03, h); c = mix(c, c + (mix(uC, uB, smoothstep(0.0, 0.5, h)) * 1.05 * lq + uB * 0.10) * uLit, win); }
  c = c / (1.0 + max(max(c.r, max(c.g, c.b)) - 0.82, 0.0) * 0.75); gl_FragColor = vec4(pow(clamp(c, 0.0, 1.0), vec3(1.0 / 2.2)), 1.0) * uA1; }`;
  const VQ = 'attribute vec4 aP; attribute vec4 aC; uniform vec2 uView; varying vec2 vQ; varying vec4 vC; void main() { vQ = aP.zw; vC = aC; gl_Position = vec4(aP.x / uView.x * 2.0 - 1.0, 1.0 - aP.y / uView.y * 2.0, 0.0, 1.0); }';
  // aC.x says what it is: 0 the stream (aP.zw: how far from its middle, px, and when it left the lip: U.ranktube.jet), 1 a drop, 2 a puff of vapour, 3 a glint. aC.y: how much of it shows, aC.z: of its own, aC.w: half its width, px
  const FQ = () => `precision highp float; varying vec2 vQ; varying vec4 vC; uniform vec3 uA, uB, uC; uniform float uTime, uPx;
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }${U.ranktube.liquid}
void main() { float k = vC.x;
  if (k < 0.5) { float e = clamp((vC.w - abs(vQ.x)) / uPx + 0.5, 0.0, 1.0); gl_FragColor = vec4(jet(clamp(vQ.x / vC.w, -1.0, 1.0), vQ.y, vC.w / uPx, uA, uB, uC), 1.0) * e * min(1.0, vC.w / uPx) * vC.y; }
  else if (k < 1.5) { float e = clamp((1.0 - length(vQ)) * vC.w / uPx + 0.5, 0.0, 1.0); gl_FragColor = vec4(bead(vQ, uA, uB, uC), 1.0) * e * vC.y; }
  else if (k < 2.5) { float d = length(vQ), n = noise(vQ * 1.7 + vC.z * 37.0 + uTime * 0.5) * 0.65 + noise(vQ * 4.1 - vC.z * 19.0 + uTime * 0.8) * 0.35, a = smoothstep(1.0, 0.15, d + (n - 0.5) * 0.9) * vC.y; gl_FragColor = vec4(mix(uB, uC, 0.35 + 0.5 * n) * a, a * 0.35); }
  else { float d = length(vQ), a = (0.06 / (0.03 + d * d * 2.2) + 0.5 * exp(-abs(vQ.x) * 22.0) * exp(-abs(vQ.y) * 2.4) + 0.5 * exp(-abs(vQ.y) * 22.0) * exp(-abs(vQ.x) * 2.4)) * smoothstep(1.0, 0.3, d) * vC.y; gl_FragColor = vec4(mix(uC, vec3(1.0), 0.5) * a, 0.0); } }`;
  const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0)).buffer, pic = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error(src)); i.src = src; });
  async function build() {
    const [nrm, mat] = await Promise.all([pic('media/chemx/nrm.webp?v=1'), pic('media/chemx/mat.webp?v=1'), window.LFChemX ? 0 : U.H.load('js/chemx-model.js?v=1')]);
    const cv = U.el('<canvas id="pourCv" aria-hidden="true"></canvas>'), gl = cv.getContext('webgl', {alpha: true, antialias: true, depth: true, premultipliedAlpha: true}); if (!gl) throw new Error('no WebGL');
    try { return made(cv, gl, nrm, mat); } catch (e) { free({cv, gl, lost: gl.getExtension('WEBGL_lose_context')}); throw e; }   // (not made after all: nothing of it is kept)
  }
  function made(cv, gl, nrm, mat) {
    const prog = (vs, fs, names, attrs) => {
      const p = gl.createProgram(); for (const [k, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const s = gl.createShader(k); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error(gl.getShaderInfoLog(s)); gl.attachShader(p, s); }
      attrs.forEach((n, i) => gl.bindAttribLocation(p, i, n)); gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error(gl.getProgramInfoLog(p)); const u = {p}; for (const n of names) u[n] = gl.getUniformLocation(p, n); return u;
    };
    const A = prog(VB, FB, ['uR', 'uAt', 'uView', 'uE', 'uSq', 'uNrm', 'uMat', 'uB', 'uC', 'uLamp', 'uLit', 'uLiq', 'uLip', 'uMouth', 'uA1', 'uTime'], ['aP', 'aN', 'aU', 'aM']), Q = prog(VQ, FQ(), ['uView', 'uA', 'uB', 'uC', 'uTime', 'uPx'], ['aP', 'aC']);
    const tex = (i, im) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, gl.createTexture()); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); for (const k of ['TEXTURE_WRAP_S', 'TEXTURE_WRAP_T']) gl.texParameteri(gl.TEXTURE_2D, gl[k], gl.CLAMP_TO_EDGE); };
    tex(0, nrm); tex(1, mat); gl.useProgram(A.p); gl.uniform1i(A.uNrm, 0); gl.uniform1i(A.uMat, 1);
    const buf = (k, d, how = gl.STATIC_DRAW) => { const b = gl.createBuffer(); gl.bindBuffer(k, b); gl.bufferData(k, d, how); return b; }, parts = {};
    for (const [k, p] of Object.entries(LFChemX.parts)) parts[k] = {v: buf(gl.ARRAY_BUFFER, b64(p.v)), t: buf(gl.ELEMENT_ARRAY_BUFFER, b64(p.t)), n: p.n};
    cv.addEventListener('webglcontextlost', e => { e.preventDefault(); if (!G || G.cv !== cv) return; G = loading = null; if (S) stop(); });   // (one let go already says so too, a moment later: not the next one's business)
    return {cv, gl, A, Q, parts, quads: buf(gl.ARRAY_BUFFER, 4, gl.DYNAMIC_DRAW), lost: gl.getExtension('WEBGL_lose_context')};
  }
  function load() {                    // (let go while it was still being built: that one goes as soon as it is there, and never takes the next one's place)
    if (loading) return loading; const p = loading = build().then(g => { if (loading !== p) return free(g); return (G = g); }, e => { console.warn('Chemical X pour: ' + (e && e.message || e)); if (loading === p) loading = null; tries++; throw e; }); return p;
  }
  function letGo() {                   // its memory goes back. Safari lets the last picture shown go only once a new one is: so the canvas, one clear pixel now, stays on the page a few frames more (as js/avatar.js)
    const g = G; G = loading = null; if (g) free(g);
  }
  function free({cv, gl, lost}) {
    const clear = () => { if (!gl.isContextLost()) { gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT); gl.flush(); } };
    cv.width = cv.height = 1; clear(); cv.removeAttribute('id'); cv.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;opacity:.01;pointer-events:none'; document.body.appendChild(cv);
    let n = 0; const k = setInterval(() => { clear(); if (++n < 4) return; clearInterval(k); cv.remove(); if (lost) lost.loseContext(); }, 40);
  }

  // ---------- how it stands ----------
  // tip: how far over to the left (rad), spin: round its own axis, face: its mouth turned toward you, nod: end over end. In its own space it stands along z, its X toward -y
  function pose(tip, spin = 0, face = 0, nod = 0) {
    const mul = (a, b) => a.map((r, i) => r.map((_, j) => a[i][0] * b[0][j] + a[i][1] * b[1][j] + a[i][2] * b[2][j])), [ct, st, cs, ss, cf, sf, cn, sn] = [tip, spin, face, nod].flatMap(v => [Math.cos(v), Math.sin(v)]);
    return mul(mul(mul([[cf, 0, sf], [0, 1, 0], [-sf, 0, cf]], [[ct, -st, 0], [st, ct, 0], [0, 0, 1]]), [[1, 0, 0], [0, cn, -sn], [0, sn, cn]]), mul([[cs, 0, ss], [0, 1, 0], [-ss, 0, cs]], [[1, 0, 0], [0, 0, 1], [0, -1, 0]]));
  }
  const turn = (m, v) => m.map(r => r[0] * v[0] + r[1] * v[1] + r[2] * v[2]), seen = w => [w[0], -(w[1] * Math.cos(EL) - w[2] * Math.sin(EL))];   // a point of it as it stands, and where that is on the screen (its units)
  function lowest(m) {                                                 // the lowest point of its mouth: where it runs out
    let best = null; for (let i = 0; i < 48; i++) { const a = i / 48 * 2 * Math.PI, w = turn(m, [LFChemX.mouth * Math.sin(a), LFChemX.mouth * Math.cos(a), LFChemX.lip]); if (!best || w[1] < best[1]) best = w; } return best;
  }
  function place() {                                                   // where everything is on Home, in the page's px
    const pg = U.$('pgHome'), M = U.ranktube.mouth(); if (!M) return false; const W = pg.clientWidth, H = pg.clientHeight, s1 = cl(M.r * 4.7, 62, 118) / TALL, s0 = Math.min(H * .25, W * .52, 250) / TALL;
    const tip = 1.62, P = {W, H, M, s0, s1, tip, more: .20, a: [W * .5, H * .43], lip: [M.x + M.r * Math.max(OVER[0], OVER[1] + Math.min(OVER[2] * String(due.to).length, OVER[3])), M.y - M.r * FALL]}, m = pose(tip, 0, .42), o = seen(lowest(m));   // tipped: its lip is over the flask's mouth, and just so far to the right of it that the number on the showcase can be read as it counts up. It tips `more` as it empties, and turns round its lip
    P.c = [P.lip[0] - o[0] * s1, P.lip[1] - o[1] * s1]; P.b = [P.c[0] + s1 * .16, P.c[1] - s1 * .10];
    const top = Math.max(0, Math.min(P.b[1] - s1 * 2.7, P.a[1] - s0 * 1.3)), end = Math.min(H, Math.max(P.a[1] + s0 * 1.35, M.y + M.r * 2)), right = Math.min(W, P.a[0] + s0 * 1.0);
    P.box = [0, top, right, end - top]; return P;
  }
  // where it is t seconds in, and how it stands
  function where(t) {
    const P = S.P, k = io(at(t, T.fly, T.there)), e = S.end, q = io(at(t, T.tip, T.tipped)) * (1 - io(at(t, e + .02, e + .46))), bob = Math.sin(t * 2.3), arc = Math.sin(Math.PI * k), bye = at(t, e + T.gone - .34, e + T.gone);
    let x = mix(P.a[0], P.b[0], k), y = mix(P.a[1], P.b[1], k) - arc * P.H * .045, s = mix(P.s0, P.s1, k) * mix(.35, 1, back(at(t, 0, .42))) * (1 - .75 * io(bye));
    const over = P.tip + P.more * io(at(t, S.flow0, e)), hold = seen(lowest(pose(over * q, 0, .42 * q))), held = io(at(t, T.tip, S.flow0)) * (1 - io(at(t, e + .12, e + .50))); x = mix(x, P.lip[0] - hold[0] * P.s1, held); y = mix(y, P.lip[1] - hold[1] * P.s1, held) + bob * mix(3.2, .9, k) * (1 - q) - io(bye) * S.P.s1 * .9;
    const pre = at(t, T.pop - .16, T.pop - .02) * (1 - at(t, T.pop - .02, T.pop + .02)), kick = Math.exp(-Math.max(0, t - T.pop) * 11) * (t >= T.pop ? Math.cos((t - T.pop) * 34) : 0), clack = t > e + T.shut ? Math.exp(-(t - e - T.shut) * 14) : 0;
    const spin = -1.7 * Math.PI * (1 - out(at(t, 0, .46))) + 2 * Math.PI * io(at(t, T.fly - .06, T.there - .04)) + .10 * Math.sin(t * 1.3) * (1 - q), lean = arc * .26 * Math.cos(Math.PI * k * .9) - .05 * bob * (1 - k);
    const sq = -.07 * pre + .09 * kick - .07 * clack; y += (kick * .05 - clack * -.04) * s;
    return {x, y, s, m: pose(over * q + lean, spin, .42 * q), sq: [1 - sq * .5, 1 - sq * .5, 1 + sq], a: at(t, 0, .10) * (1 - at(t, e + T.gone - .14, e + T.gone)), q, tipped: over * q + lean};
  }
  function lid(t, w) {                                                 // the lid: on it; then up, end over end, hanging there beside it; then back on
    const e = S.end, home = {x: w.x, y: w.y, m: w.m, s: w.s, sq: w.sq}; if (t < T.pop || t >= e + T.shut) return home;
    const u = t - T.pop, up = out(at(u, 0, .42)), b = io(at(t, e + .20, e + T.shut)), P = S.P, s = w.s, c = LFChemX.cut + .24;         // (c: the middle of the lid, on its axis)
    const hx = P.b[0] + s * (.92 + .05 * Math.sin(t * 1.9)), hy = P.b[1] - s * (1.62 + .06 * Math.sin(t * 2.6)), ax = seen(turn(w.m, [0, 0, c]));
    const x0 = P.b[0], y0 = P.b[1] - s * c, fx = mix(mix(x0, hx, up), w.x + ax[0] * s, b), fy = mix(mix(y0, hy, back(at(u, 0, .55))), w.y + ax[1] * s, b) - Math.sin(Math.PI * b) * s * .42;
    const m = pose(mix(mix(0, -.34, up), w.tipped, b), up * .9 * (1 - b), 0, 2 * Math.PI * out(at(u, 0, .72)) + .12 * Math.sin(t * 2.1) * up * (1 - b)), off = seen(turn(m, [0, 0, c])); return {x: fx - off[0] * s, y: fy - off[1] * s, m, s, sq: [1, 1, 1]};
  }

  // ---------- what flies about ----------
  const rnd = (a, b) => a + Math.random() * (b - a);
  function vapour(x, y, s) { for (let i = 0; i < 9; i++) S.bits.push({k: 2, x: x + rnd(-.3, .3) * s, y: y + rnd(-.05, .1) * s, vx: rnd(-.7, .7) * s, vy: -rnd(.6, 2.2) * s, g: -.3 * s, drag: 2.6, r: rnd(.24, .42) * s, grow: rnd(.5, .9) * s, life: rnd(.5, .95), z: Math.random(), a: .55}); S.bits.push({k: 3, x, y, vx: 0, vy: 0, g: 0, drag: 0, r: 1.7 * s, grow: 0, life: .26, z: 0, a: 1}); }
  function fly(dt) { for (const b of S.bits) { b.t = (b.t || 0) + dt; b.vy += b.g * dt; const f = Math.exp(-b.drag * dt); b.vx *= f; b.vy *= f; b.x += b.vx * dt; b.y += b.vy * dt; b.r += b.grow * dt; } S.bits = S.bits.filter(b => b.t < b.life); }

  // ---------- each picture ----------
  function draw() {
    const g = G, t = S.t, P = S.P, {gl, A, Q} = g, w = where(t), l = lid(t, w), B = S.col, C = B.map((v, i) => mix(v, [1, .93, 1][i], .52)), D = B.map((v, i) => mix(v, [.02, 0, .10][i], .62)), lin = c => c.map(v => v ** 2.2);
    const [bx, by, bw, bh] = P.box, open = at(t, T.pop, T.pop + .10) * (1 - at(t, S.end + T.shut - .08, S.end + T.shut)), ran = cl((t - S.flow0) / Math.max(.2, S.end - S.flow0));
    const low = lowest(w.m), stand = mix(LFChemX.floor, LFChemX.lip, .80), lit = open * (1 - .85 * at(ran, .8, 1)) * (1 + 1.5 * Math.exp(-Math.max(0, t - T.pop) * 7));
    const liq = t < S.flow0 ? mix(stand, low[1], io(at(t, T.tip, S.flow0))) : low[1] + HEAD * S.flow - .5 * at(t, S.end, S.end + .3) ** 2;      // (level whichever way it is tipped: it comes up to the lip, runs over it, and what is left sinks back)
    S.w = w; S.lip = [w.x + seen(low)[0] * w.s, w.y + seen(low)[1] * w.s];
    gl.viewport(0, 0, g.cv.width, g.cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.disable(gl.BLEND); gl.enable(gl.DEPTH_TEST); gl.useProgram(A.p);
    gl.uniform2f(A.uView, bw, bh); gl.uniform2f(A.uE, Math.cos(EL), Math.sin(EL)); gl.uniform3f(A.uB, ...lin(B)); gl.uniform3f(A.uC, ...lin(C)); gl.uniform1f(A.uLip, LFChemX.lip); gl.uniform1f(A.uMouth, LFChemX.mouth); gl.uniform1f(A.uA1, w.a); gl.uniform1f(A.uTime, t); gl.uniform1f(A.uLit, lit); gl.uniform1f(A.uLiq, liq);
    for (let i = 0; i < 4; i++) gl.enableVertexAttribArray(i);
    for (const [k, o, z] of [['body', w, 0], ['lid', l, t > T.pop && t < S.end + T.shut ? -.9 : 0]]) {
      const p = g.parts[k], m = o.m, lamp = turn(w.m, [0, 0, LFChemX.lip + .12]).map((v, i) => v + (i < 2 ? (i ? -1 : 1) * (([w.x, w.y][i] - [o.x, o.y][i]) / o.s) : 0)); gl.bindBuffer(gl.ARRAY_BUFFER, p.v); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, p.t);
      gl.vertexAttribPointer(0, 3, gl.SHORT, true, 14, 0); gl.vertexAttribPointer(1, 3, gl.BYTE, true, 14, 6); gl.vertexAttribPointer(2, 2, gl.UNSIGNED_SHORT, true, 14, 10); gl.vertexAttribPointer(3, 1, gl.UNSIGNED_BYTE, false, 14, 9);
      gl.uniformMatrix3fv(A.uR, false, [m[0][0], m[1][0], m[2][0], m[0][1], m[1][1], m[2][1], m[0][2], m[1][2], m[2][2]]); gl.uniform4f(A.uAt, o.x - bx, o.y - by, o.s, z); gl.uniform3f(A.uSq, ...o.sq); gl.uniform3f(A.uLamp, ...lamp); gl.drawElements(gl.TRIANGLES, p.n, gl.UNSIGNED_SHORT, 0);
    }
    // ---- the stream, and what flies about
    const v = [], add = (a, b, c, d) => { for (const q of [a, b, c, c, b, d]) v.push(...q); };
    const j = S.j; if (j) {
      const J = U.ranktube.jet, M = P.M, r = M.r, a0 = Math.max(-.014, j.t - j.D), a1 = Math.min(j.t, J.age(j, .07)), n = 40, rows = [], px = a => [M.x + J.x(j, a) * r, M.y + J.y(j, a) * r];       // (from just inside the barrel down into the flask's mouth: from there the glass shows it)
      if (a1 > a0) for (let i = 0; i <= n; i++) {
        const a = mix(a0, a1, .5 - .5 * Math.cos(Math.PI * i / n)), [x, y] = px(a), [x1, y1] = px(a + .002), d = Math.hypot(x1 - x, y1 - y) || 1, h = J.half(j, a) * r, up = -h * .55 * Math.exp(-((Math.max(a, 0) / .05) ** 2));     // (over the lip it lies on it, not round it)
        rows.push([(y1 - y) / d * h, -(x1 - x) / d * h, x, y + up, j.t - a, h, (a < 0 ? 1 - a / -.014 : 1) * (1 - at((y - M.y) / r, -.01, .06))]);
      }
      for (let i = 0; i < rows.length - 1; i++) { const [p, q] = [rows[i], rows[i + 1]], pt = (o, s) => { const h = Math.max(.15, o[5]), k = (h + .7) / h; return [o[2] - bx - o[0] * s * k, o[3] - by - o[1] * s * k, -s * (h + .7), o[4], 0, w.a * o[6], 0, h]; }; add(pt(p, -1), pt(p, 1), pt(q, -1), pt(q, 1)); }
      for (const [late, size] of U.ranktube.drips) { const a = j.t - j.D - late; if (a < 0) continue; const [x, y] = px(a), k = size * r, f = 1 - at((y - M.y) / r, -.02, .08), pt = (i, l) => [x - bx + i * k * 1.1, y - by + l * k * 1.4, i * 1.2, l * 1.2, 1, f * w.a, 0, k]; if (f > 0) add(pt(-1, -1), pt(1, -1), pt(-1, 1), pt(1, 1)); }
    }
    for (const b of S.bits) { const a = b.a * Math.min(1, b.t / .03) * (1 - b.t / b.life) ** 1.3, z = b.r, pt = (i, j) => [b.x - bx + i * z, b.y - by + j * z, i, j, b.k, a, b.z, z]; add(pt(-1, -1), pt(1, -1), pt(-1, 1), pt(1, 1)); }
    if (v.length) {
      gl.disable(gl.DEPTH_TEST); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); gl.useProgram(Q.p); for (let i = 2; i < 4; i++) gl.disableVertexAttribArray(i);
      gl.bindBuffer(gl.ARRAY_BUFFER, g.quads); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(v), gl.DYNAMIC_DRAW); gl.vertexAttribPointer(0, 4, gl.FLOAT, false, 32, 0); gl.vertexAttribPointer(1, 4, gl.FLOAT, false, 32, 16);
      gl.uniform2f(Q.uView, bw, bh); gl.uniform3f(Q.uA, ...D); gl.uniform3f(Q.uB, ...B); gl.uniform3f(Q.uC, ...C); gl.uniform1f(Q.uTime, t); gl.uniform1f(Q.uPx, 1 / S.px); gl.drawArrays(gl.TRIANGLES, 0, v.length / 8);
    }
    S.n.style.transform = `translate3d(${(w.x + 16 * w.q).toFixed(1)}px,${(w.y + (TALL / 2 * mix(1, .74, w.q) + .16) * w.s).toFixed(1)}px,0) translate(-50%,0) scale(${mix(1, .62, io(at(t, T.fly, T.there))).toFixed(3)})`; S.n.style.opacity = (at(t, .18, .34) * (1 - at(t, S.end - .12, S.end + .06))).toFixed(3); S.frames++;
  }

  // ---------- what happens when ----------
  const cue = (n, t, f) => { if (S && S.t >= t && !S.did[n]) { S.did[n] = 1; f(); } };
  function step(dt) {
    const F = U.ranktube, H = U.H, P = S.P; S.t += dt; const t = S.t;
    cue('in', 0, () => { H.sfx('cxIn'); U.burst(P.a[0] + S.off[0], P.a[1] + S.off[1], {n: 26, colors: S.spark, v0: 90, v1: 330, g: 120, life: .35}); });
    cue('fly', T.fly + .05, () => H.sfx('cxFly'));
    cue('cap', T.cap, () => { F.lid(true); H.sfx('cxCap'); });
    cue('pop', T.pop, () => { const w = where(t), q = seen(turn(w.m, [0, 0, LFChemX.lip])); vapour(w.x + q[0] * w.s, w.y + q[1] * w.s, w.s); H.sfx('cxPop'); H.buzz(18); });
    cue('flow', S.flow0, () => { H.sfx('cxPour', S.end - S.flow0); H.rumble(Math.round((S.end - S.flow0) * 1000)); });
    S.flow = io(at(t, S.flow0, S.flow0 + .20)) * (1 - .62 * io(at(t, S.end - .46, S.end))) * (1 - io(at(t, S.end, S.end + .10))) * (1 + .05 * Math.sin(t * 13) + .03 * Math.sin(t * 29));       // how much runs over the lip
    S.j = t > S.flow0 && t < S.end + .8 ? jet(t) : null; if (S.j || S.run) F.stream(S.j);
    cue('land', S.flow0 + S.drop, () => { F.pour(S.ms); S.run = true; });                                 // it reaches what is in the flask: from here it rises
    cue('pass', S.end + T.gone - .36, () => { if (U.passfill) U.passfill.go({x: S.w.x, y: S.w.y}); });
    cue('shut', S.end + .42, () => F.lid(false)); cue('lid', S.end + T.shut, () => { H.sfx('cxShut'); H.buzz(12); });
    const q = F.color(); if (q && S.run) S.col = q;       // (past a clearance the flask starts again in the next one's colour, and so does this)
    if (S.run) { const k = cl((t - S.flow0 - S.drop) / (S.ms / 1000)), v = Math.round(mix(due.from, due.to, k)); if (v !== S.num) { S.num = v; U.ranktube.amount(v); } }
    if (t > S.flow0) U.setText(S.n, '+' + U.fmt(Math.round(mix(due.to - due.from, 0, cl((t - S.flow0) / (S.ms / 1000))))));                  // (what is still in the barrel; the showcase counts what has landed)
    fly(dt);
  }
  // the stream as it runs now (js/ui/ranktube.js: jet), in the flask's radii from its mouth: off the barrel's lip in a bow, and by the flask's mouth all but straight down
  function jet(t) {
    const {M, lip} = S.P, m = t < S.end ? S.mouth = lipAt(t) : S.mouth, x = (m[0] - M.x) / M.r, y = (m[1] - M.y) / M.r, j = {x, y, v: 2.5, g: 100, c: 1, V: 0, w: .34, t: t - S.flow0, D: S.end - S.flow0}, a = U.ranktube.jet.age(j, 0);
    j.c = 1.55 / a; j.V = (x - .10) * j.c / (1 - Math.exp(-1.55)); return j;
  }
  const lipAt = t => { const w = where(t), q = seen(lowest(w.m)); return [w.x + q[0] * w.s, w.y + q[1] * w.s]; };     // where its lip is
  function frame(now) {
    if (!S) return; S.raf = requestAnimationFrame(frame); if (document.hidden) { S.last = now; return; }
    const dt = Math.min(.05, Math.max(0, (now - S.last) / 1000)); S.last = now; if (!fits()) return stop(!S.run); step(dt); if (S.t > S.end + T.gone) return stop(); draw();
  }
  const home = () => U.H.scr === 'home' && !U.$('shell').hidden && !document.getElementById('mm');
  const fits = () => performance.now() >= held && home() && U.$('pgHome').classList.contains('on') && !U.busy() && !(U.exhibits && U.exhibits.on) && !(U.station && U.station.busy);   // Home is yours, with nothing over it, and not only passed through (held: FIGHT AGAIN)
  function stop(keep) {                                                // done, or called off: the flask is where you are, and everything goes back. keep: it had not begun to pour, so all of it waits
    const s = S, F = U.ranktube; S = null; if (!keep) due = null; if (s) { cancelAnimationFrame(s.raf); s.n.remove(); } if (F.stream) { F.stream(0); F.lid(false); } letGo(); U.ranktube.amount(keep ? due.from : null); if (!keep) passes(after); else if (home()) return go(); F.refresh();
  }
  const after = () => { if (home() && U.$('pgHome').classList.contains('on') && !U.busy()) U.afterMatch(U.openLeft); };      // (a new clearance is granted once it is full)
  const passes = f => U.passfill ? U.passfill.go(null, f) : f();      // the same Chemical X goes into the Bad Pass, as the barrel leaves (js/ui/passfill.js)
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255);
  function begin() {
    const P = place(); if (!P) return stop(); const pg = U.$('pgHome'), cv = G.cv, [x, y, w, h] = P.box, px = Math.min(devicePixelRatio || 1, 2), r = pg.getBoundingClientRect();
    cv.width = Math.round(w * px); cv.height = Math.round(h * px); Object.assign(cv.style, {left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px'});
    const n = U.el(`<b class="pour-n" aria-hidden="true">+${U.fmt(due.to - due.from)}</b>`), col = rgb(LFLabs.of(due.from).liquid); pg.append(cv, n); n.style.setProperty('--liq', LFLabs.of(due.from).liquid);
    const J = U.ranktube.jet, drop = J.age({y: -FALL, v: 2.5, g: 100}, U.ranktube.depth()), ms = U.ranktube.takes(due);     // ms: how long the flask takes to rise
    S = {P, px, n, col, t: 0, ms, drop, j: null, mouth: P.lip, flow0: T.flow, end: T.flow + ms / 1000, flow: 0, bits: [], did: {}, off: [r.left, r.top], spark: ['#ffffff', LFLabs.of(due.from).liquid, '#e9f4ff'], frames: 0, num: due.from, run: false, last: performance.now(), raf: 0};
    S.raf = requestAnimationFrame(frame);
  }
  // The flask hangs there: once nothing is over Home, it starts. Not within a few seconds (something else came up): the flask just rises. Off to a match: it all waits
  function go() {
    if (S || waits) return; if (!due) { if (fits()) passes(after); return; } const t0 = Math.max(performance.now(), held); waits = true; if (due.to <= due.from || U.reduce() || tries > 1) { waits = false; return stop(); }
    const wait = () => {
      if (!due || S) { waits = false; return; } if (!home()) { waits = false; letGo(); return; } if (!G) load().catch(() => {});
      if (G && performance.now() >= held && fits() && U.ranktube.settled()) { waits = false; return begin(); } if (performance.now() - t0 > 6000 || tries > 1) { waits = false; return stop(); } setTimeout(wait, 60);
    }; wait();
  }
  function add(rec) {                                                  // (its own net: three matches in a row are one pour)
    if (U.passfill) U.passfill.add(rec); const a = due ? due.from : rec.rp.before; due = {from: a, get to() { return CX(); }}; const up = due.to > due.from && !U.reduce() && tries < 2; U.ranktube.amount(up ? due.from : null);   // (its picture is made back on Home, not now: the results and the film are when a phone is shortest of memory)
  }
  function drop() { if (due && !S && due.to <= due.from && home() && performance.now() >= held) due = null; }   // Home showed the flask go down: that is seen, and the next win pours all it gives (not while Home is only passed through)
  return {add, go, stop, drop, load, fits, hold(ms) { held = performance.now() + ms; }, get due() { return due && due.to > due.from && !U.reduce() ? due : null; }, get on() { return !!S; },
    // for the tests: a moment of it, drawn and standing still
    at(t) { if (!S) return null; cancelAnimationFrame(S.raf); while (S.t < t - 1e-6) step(Math.min(1 / 60, t - S.t)); draw(); return {t: S.t, end: S.end, lip: S.lip, mouth: S.P.M, box: S.P.box, w: {x: S.w.x, y: S.w.y, s: S.w.s, q: S.w.q}, text: S.n.textContent, j: S.j && {...S.j}}; }, state: () => S && {t: S.t, end: S.end, flow0: S.flow0, frames: S.frames, did: Object.keys(S.did), box: S.P.box, mouth: S.P.M, num: S.num}, T};
})());
