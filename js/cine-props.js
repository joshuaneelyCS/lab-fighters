// The real things in a robot's hands in the winners' films (js/cine.js): the Punk's guitar and the flask of Experiment Gone Right, solid, on the same canvas as the robot
// and in the same light, so a hand is in front of a string or behind the glass because it is there. Both are the owner's Meshy models: the guitar made light
// (tools/cine/guitar.py), the flask's outline and scale read off its STL (flask.py) and its glass and liquid made here. Their data comes in when a film needs it.
//   LFProps.seat({at, neck, front, size, deep})   a place for one: a 4x4 from its own units to wherever at is given (a joint's rest pose, mostly). neck: the way its long axis
//                               points (the guitar's neck, the flask's mouth); front: the way its strings (or its scale) face; size: units to one of its own (they are 2 long); deep: its depth, a share
//   LFProps.to(m, p)            one of its own points through such a 4x4; mul(a, b): one after another
//   LFProps.load(kinds)         their data (a promise); make(gl, data, env): {solid(o, list, look), glass(o, list, look), free()}: solid things before the robot, glass after it.
//                               o: {pr, vw, up (-1: the mirror image in the floor)}, list: [{kind, m, shade: [[x, y, z, r]...] (balls that keep the light off it), slosh: [x, y]}],
//                               look: {rim, key, keyDir, lit, flash}, as the robot's (js/avatar.js), whose light this is (LFAvatar.SHINE, env: its picture of the room)
window.LFProps = (() => {
  const nrm = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); }, dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const mul = (a, b) => { const o = new Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) o[c * 4 + r] = a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3]; return o; };
  const to = (m, p) => [0, 1, 2].map(i => m[i] * p[0] + m[4 + i] * p[1] + m[8 + i] * p[2] + m[12 + i]);
  function seat({at, neck, front, size, deep = 1, pin = [0, 0, 0]}) {      // (pin: the point of it that goes at `at`)
    const z = nrm(neck), f0 = nrm(front), d = dot(f0, z), y = nrm(f0.map((v, i) => -(v - d * z[i]))), x = cross(y, z), m = [...x.map(v => v * size), 0, ...y.map(v => v * size * deep), 0, ...z.map(v => v * size), 0, 0, 0, 0, 1], p = to(m, pin);
    for (let i = 0; i < 3; i++) m[12 + i] = at[i] - p[i];
    return m;
  }
  // ---------- their data ----------
  const SRC = {guitar: ['js/guitar-model.js?v=1', 'LFGuitarModel'], flask: ['js/flask-model.js?v=1', 'LFFlaskModel']}, got = {};
  const script = src => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => { s.remove(); no(new Error(src)); }; document.head.appendChild(s); });
  const pic = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => (i.decode ? i.decode().catch(() => {}) : Promise.resolve()).then(() => ok(i)); i.onerror = () => no(new Error('a picture')); i.src = src; });
  const b64 = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const one = k => got[k] || (got[k] = (window[SRC[k][1]] ? Promise.resolve() : script(SRC[k][0])).then(async () => {
    const M = window[SRC[k][1]];
    if (k === 'guitar') { const [col, nrmp, mat] = await Promise.all([M.pics.col, M.pics.nrm, M.pics.mat].map(pic)); return {v: b64(M.v), t: b64(M.t), n: M.n, pics: [col, nrmp, mat]}; }
    return {prof: M.prof, at: M.at, pics: [await pic(M.marks)]};
  }).catch(e => { got[k] = null; throw e; }));
  const load = kinds => Promise.all([...new Set(kinds)].map(k => one(k).then(d => [k, d]))).then(Object.fromEntries);

  // ---------- shaders ----------
  const VS = `attribute vec3 aP; attribute vec3 aN; attribute vec2 aU; uniform mat4 uM, uV, uPr; uniform float uUp; varying vec3 vP, vN, vL; varying vec2 vT;
void main() { vec4 w = uM * vec4(aP, 1.0); vec3 n = vec3(dot(uM[0].xyz, uM[0].xyz), dot(uM[1].xyz, uM[1].xyz), dot(uM[2].xyz, uM[2].xyz)); n = mat3(uM) * (aN / n);
  w.z *= uUp; n.z *= uUp; vec4 v = uV * w; vP = v.xyz; vN = mat3(uV) * n; vL = aP; vT = aU; gl_Position = uPr * v; }`;
  const HEAD = () => `precision highp float; uniform sampler2D uEnv; uniform vec3 uRim, uKey, uKeyD; uniform float uLit, uFlash; varying vec3 vP, vN, vL; varying vec2 vT;
${LFAvatar.SHINE}
const vec3 SUN = vec3(-0.5846, 0.6600, 0.4714);
vec3 film(vec3 c) { c *= 0.74; c = clamp(c * (2.51 * c + 0.03) / (c * (2.43 * c + 0.59) + 0.14), 0.0, 1.0); return max(1.055 * pow(c, vec3(0.4167)) - 0.055, 0.0); }
vec2 bend(float nv, float r) { vec4 k = r * vec4(-1.0, -0.0275, -0.572, 0.022) + vec4(1.0, 0.0425, 1.04, -0.04); float a = min(k.x * k.x, exp2(-9.28 * nv)) * k.x + k.y; return vec2(-1.04, 1.04) * a + k.zw; }
`;
  // the guitar: its own pictures, in the robot's light. What is near it keeps the light off it (uO: the helmet over it, the arm and the hand in front of the strings), so they sit on it
  const GFS = () => HEAD() + `uniform sampler2D uCol, uNrm, uMat; uniform vec4 uO[5];
void main() {
  vec3 g = normalize(vN), V = normalize(-vP), a = dFdx(vP), b = dFdy(vP); vec2 s = dFdx(vT), t = dFdy(vT); float d = s.x * t.y - t.x * s.y; d = abs(d) < 1e-12 ? 1e-12 : d;
  vec3 T = (a * t.y - b * s.y) / d, B = (a * t.x - b * s.x) / d; T = normalize(T - g * dot(T, g) + 1e-6); B = normalize(B - g * dot(B, g) + 1e-6);
  vec3 q = texture2D(uNrm, vT).rgb * 2.0 - 1.0, n = normalize(T * q.x + B * q.y + g * max(q.z, 0.2)), col = lin(texture2D(uCol, vT).rgb); vec2 m = texture2D(uMat, vT).rg;
  float r = clamp(m.r, 0.08, 1.0), metal = m.g; vec3 dx = dFdx(n), dy = dFdy(n); r = sqrt(sqrt(min(r * r * r * r + (dot(dx, dx) + dot(dy, dy)) * 1.5, 1.0)));
  float ao = 1.0, sun = 1.0;
  for (int i = 0; i < 5; i++) { vec4 o = uO[i]; if (o.w <= 0.0) continue; vec3 h = o.xyz - vP; float l = max(length(h), o.w * 0.8), al = dot(h, SUN), aw = sqrt(max(dot(h, h) - al * al, 0.0)), pen = o.w * 0.35 + max(al, 0.0) * 0.12;
    ao *= 1.0 - 0.85 * clamp(dot(g, h / l) * 0.8 + 0.2, 0.0, 1.0) * o.w * o.w / (l * l); sun *= mix(1.0, smoothstep(o.w - pen, o.w + pen, aw), smoothstep(0.0, o.w * 0.6, al)); }
  float nv = clamp(dot(n, V), 0.02, 1.0), gv = clamp(dot(g, V), 0.02, 1.0), lit = clamp(dot(n, SUN) * 0.94 + 0.06, 0.0, 1.0) * sun;
  vec3 f0 = mix(vec3(0.045), col, metal), c = col * (1.0 - metal) * (envAt(n, ENV_ALL) * 0.78 * ao + vec3(1.72, 1.67, 1.58) * lit); vec2 e = bend(nv, r); c += shine(reflect(-V, n), r) * (f0 * e.x + e.y) * ao * mix(0.55, 1.0, sun);
  c += uRim * uRim * 1.5 * mix(min(col * 1.6 + 0.04, 1.0), vec3(1.0), pow(1.0 - gv, 3.0)) * pow(1.0 - gv, 2.4) * (0.15 + 0.85 * ao);
  c = c * pow(uLit, 1.7) + uKey * uKey * 1.5 * min(col * 1.4 + 0.02, 1.0) * pow(max(dot(n, uKeyD), 0.0), 2.5) * (0.4 + 0.6 * ao);
  gl_FragColor = vec4(mix(film(c), vec3(1.0), uFlash), 1.0);
}`;
  // the flask's glass (uK 0: its far side, 1: the near one, with the scale on it) and what is in it (2: its far wall, seen from above as the liquid's top; 3: the near one)
  const LFS = () => HEAD() + `uniform sampler2D uMarks; uniform vec4 uWhere; uniform vec3 uLean; uniform float uK, uLevel;
void main() {
  vec3 g = normalize(vN), V = normalize(-vP); if (dot(g, V) < 0.0) g = -g; float nv = clamp(dot(g, V), 0.02, 1.0), edge = pow(1.0 - nv, 2.2), dimmed = pow(uLit, 1.7);
  if (uK > 1.5) {
    float h = vL.z - uLevel - dot(uLean.xy, vL.xy); if (h > 0.0) discard; float up = clamp((vL.z + 0.95) / (uLevel + 0.95), 0.0, 1.0), foam = smoothstep(-0.085, -0.01, h);
    vec3 deep = vec3(0.004, 0.085, 0.003), hot = vec3(0.13, 0.95, 0.012), pale = vec3(0.42, 1.10, 0.16), c;
    if (uK < 2.5) c = mix(hot, pale, 0.55); else { c = mix(deep, hot, 0.12 + 0.88 * pow(nv, 1.4) * (0.22 + 0.78 * up)); c = mix(c, pale, foam * 0.6) + min(shine(reflect(-V, g), 0.16), vec3(5.0)) * (0.02 + 0.10 * edge); }
    gl_FragColor = vec4(mix(film(c * mix(0.45, 1.0, dimmed)), vec3(1.0), uFlash), 1.0) * 0.94; return;
  }
  float f = 0.045 + 0.955 * pow(1.0 - nv, 5.0); vec3 c = min(shine(reflect(-V, g), 0.05), vec3(7.0)) * f * 0.75 + uRim * uRim * 0.35 * pow(1.0 - nv, 3.0) + vec3(0.05, 0.085, 0.08) * edge; float a = 0.04 + 0.46 * edge;
  if (uK < 0.5) { c *= 0.5; a *= 0.55; }
  c = film(c * dimmed + uKey * uKey * 0.5 * pow(max(dot(g, uKeyD), 0.0), 2.5));
  if (uK > 0.5) { vec2 q = vec2((vT.x - uWhere.x) / (uWhere.y - uWhere.x), 1.0 - (vL.z - uWhere.z) / (uWhere.w - uWhere.z)); vec2 k = step(vec2(0.0), q) * step(q, vec2(1.0)); float w = texture2D(uMarks, clamp(q, 0.0, 1.0)).r * k.x * k.y * smoothstep(0.05, 0.3, nv) * 0.92; c = mix(c, vec3(0.95, 1.0, 0.95) * mix(0.35, 1.0, dimmed), w); a = max(a, w); }
  gl_FragColor = vec4(mix(c, vec3(1.0) * max(a, 0.5), uFlash), mix(a, 1.0, uFlash * 0.5));
}`;

  // ---------- drawing ----------
  const NAMES = ['uM', 'uV', 'uPr', 'uUp', 'uEnv', 'uRim', 'uKey', 'uKeyD', 'uLit', 'uFlash', 'uCol', 'uNrm', 'uMat', 'uO', 'uMarks', 'uWhere', 'uLean', 'uK', 'uLevel'];
  const SEG = 56, WALL = 0.945, LEVEL = 0.04;            // the flask: round in so many steps; the liquid's radius, a share of the glass's; how high it stands, at rest
  function round(prof, shut) {                         // an outline turned round its axis: [where, which way it faces, its angle] a point
    const v = [], t = [], n = prof.length, st = SEG + 1;
    prof.forEach(([r, z], i) => { const a = prof[Math.max(0, i - 1)], b = prof[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, nr = (b[1] - a[1]) / l, nz = -(b[0] - a[0]) / l; for (let k = 0; k <= SEG; k++) { const q = -Math.PI + k / SEG * Math.PI * 2; v.push(r * Math.cos(q), r * Math.sin(q), z, nr * Math.cos(q), nr * Math.sin(q), nz, q, z); } });
    for (let i = 0; i + 1 < n; i++) for (let k = 0; k < SEG; k++) { const a = i * st + k, b = a + 1, c = a + st, d = c + 1; t.push(a, b, d, a, d, c); }
    return {v: new Float32Array(v), t: new Uint16Array(t)};
  }
  function make(gl, data, env) {
    const kill = [], buf = (k, d) => { const b = gl.createBuffer(); gl.bindBuffer(k, b); gl.bufferData(k, d, gl.STATIC_DRAW); kill.push(() => gl.deleteBuffer(b)); return b; };
    const prog = fs => { const p = LFAvatar.program(gl, VS, fs), U = {}; for (const n of NAMES) U[n] = gl.getUniformLocation(p, n); kill.push(() => gl.deleteProgram(p)); return {p, U, a: ['aP', 'aN', 'aU'].map(n => gl.getAttribLocation(p, n))}; };
    const tex = im => { const t = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.BROWSER_DEFAULT_WEBGL);
      gl.generateMipmap(gl.TEXTURE_2D); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const an = gl.getExtension('EXT_texture_filter_anisotropic') || gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic'); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(4, gl.getParameter(an.MAX_TEXTURE_MAX_ANISOTROPY_EXT))); kill.push(() => gl.deleteTexture(t)); return t; };
    const F = [gl.FLOAT, false, 32, [0, 12, 24]], shape = m => ({v: buf(gl.ARRAY_BUFFER, m.v), t: buf(gl.ELEMENT_ARRAY_BUFFER, m.t), n: m.t.length, how: F}), G = data.guitar, K = data.flask; let A = null, B = null;
    if (G) A = Object.assign(prog(GFS()), {v: buf(gl.ARRAY_BUFFER, G.v), t: buf(gl.ELEMENT_ARRAY_BUFFER, G.t), n: G.n, pics: G.pics.map(tex)});
    if (K) { const P = K.prof, neck = P.findIndex(q => q[1] > 0.85), top = P[P.length - 1];
      B = Object.assign(prog(LFS()), {glass: shape(round([[0, -0.965], [0.6, -0.985], ...P, [top[0] - 0.05, 1.0], [0.20, 0.975], [0.186, 0.90], [0.186, 0.70]])), wet: shape(round([[0, -0.93], ...P.slice(4, neck).map(([r, z]) => [Math.max(0.05, r * WALL - 0.012), Math.max(-0.93, z)])])), pics: K.pics.map(tex), where: K.at}); }
    const NO = [0, 0, 0], KD = [-0.55, 0.62, 0.56];
    function set(g, o, L) {
      const U = g.U; gl.useProgram(g.p); gl.uniformMatrix4fv(U.uV, false, o.vw); gl.uniformMatrix4fv(U.uPr, false, o.pr); gl.uniform1f(U.uUp, o.up || 1); gl.uniform3fv(U.uRim, L.rim || NO); gl.uniform3fv(U.uKey, L.key || NO); gl.uniform3fv(U.uKeyD, L.keyDir || KD); gl.uniform1f(U.uLit, L.lit == null ? 1 : L.lit); gl.uniform1f(U.uFlash, L.flash || 0);
      [...g.pics, env].forEach((t, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); }); gl.activeTexture(gl.TEXTURE0); gl.uniform1i(U.uEnv, g.pics.length);
      gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK); if (o.up < 0) gl.frontFace(gl.CW);
    }
    const lay = (g, v, t, [type, norm, stride, at], on = true) => { if (on) { gl.bindBuffer(gl.ARRAY_BUFFER, v); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, t); } g.a.forEach((l, i) => { if (l < 0) return; if (!on) return gl.disableVertexAttribArray(l); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, i === 2 ? 2 : 3, Array.isArray(type) ? type[i] : type, norm, stride, at[i]); }); };
    const SHORT = [[gl.SHORT, gl.BYTE, gl.UNSIGNED_SHORT], true, 14, [0, 6, 10]], seen = (o, [x, y, z]) => { z *= o.up || 1; return [0, 1, 2].map(i => o.vw[i] * x + o.vw[4 + i] * y + o.vw[8 + i] * z + o.vw[12 + i]); };
    return {
      solid(o, list, L) {
        const mine = list.filter(p => p.kind === 'guitar'); if (!A || !mine.length) return;
        set(A, o, L); gl.uniform1i(A.U.uCol, 0); gl.uniform1i(A.U.uNrm, 1); gl.uniform1i(A.U.uMat, 2); lay(A, A.v, A.t, SHORT);
        for (const p of mine) { const s = new Float32Array(20); (p.shade || []).slice(0, 5).forEach((q, i) => s.set([...seen(o, q), q[3]], i * 4)); gl.uniform4fv(A.U.uO, s); gl.uniformMatrix4fv(A.U.uM, false, p.m); gl.drawElements(gl.TRIANGLES, A.n, gl.UNSIGNED_SHORT, 0); }
        lay(A, 0, 0, SHORT, false); gl.frontFace(gl.CCW);
      },
      glass(o, list, L) {
        const mine = list.filter(p => p.kind === 'flask'); if (!B || !mine.length) return;
        set(B, o, L); const U = B.U; gl.uniform1i(U.uMarks, 0); gl.uniform4fv(U.uWhere, B.where); gl.uniform1f(U.uLevel, LEVEL); gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
        for (const p of mine) {
          gl.uniformMatrix4fv(U.uM, false, p.m); const w = p.slosh || [0, 0], d = [2, 6, 10].map(i => p.m[i]), up = Math.max(0.35, d[2] / (Math.hypot(...d) || 1)), l = Math.hypot(...d) || 1; gl.uniform3f(U.uLean, w[0] - d[0] / l / up, w[1] - d[1] / l / up, 0);      // (its top stays level however the flask is held)
          const go = (g, k, far, deep) => { lay(B, g.v, g.t, g.how); gl.uniform1f(U.uK, k); gl.cullFace(far ? gl.FRONT : gl.BACK); gl.depthMask(deep); gl.drawElements(gl.TRIANGLES, g.n, gl.UNSIGNED_SHORT, 0); };
          go(B.glass, 0, true, false); go(B.wet, 2, true, false); go(B.wet, 3, false, false); go(B.glass, 1, false, true);
        }
        lay(B, 0, 0, F, false); gl.cullFace(gl.BACK); gl.frontFace(gl.CCW); gl.depthMask(true);
      },
      free() { kill.forEach(f => f()); kill.length = 0; A = B = null; }};
  }
  return {seat, to, mul, load, make};
})();
