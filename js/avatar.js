// The player's avatar on screen: the hazmat robot of the home screen (LUMENBOT: the user's Meshy "Lumen Bot", made by
// tools/blender/lumen_bot.py, painted to the rig by tools/rig/skin.mjs) drawn wherever it acts: the close-ups on the versus
// screen, the results, the winners' films. This file only draws. What the body can do is the rig's (js/rig.js), what it does
// is a clip (js/anim.js plays them, js/moves.js and js/cine-wins.js hold them): ANIMATION_GUIDE.md. Lit like the home robot
// (its matcaps), with each player's visor colour and a rim light.
//   LFAvatar.ok                  the mesh is here and this browser can unpack it (without it the screens look as before)
//   LFAvatar.load()              unpacks the mesh once (a promise: {buf, off, mc}); stage() waits for it by itself
//   LFAvatar.stage(canvas)       a renderer on that canvas: {draw(scene), ready, destroy()}; null without WebGL
//   LFAvatar.pose(move, t)       a clip's pose t seconds in (LFAnim.sample)
//   LFAvatar.CELEBRATIONS        what a winner can do, [{id, name}]; yours is LFProgress.pro.cele
//   LFAvatar.suit(skinId)        a figure's suit for one of LF_CONFIG.skins (null: the robot's own white); LFAvatar.SUIT its shader
//   LFAvatar.bones(pose), FS     a pose's palette (LFRig.bones; LFRig.SKIN reads it) and the robot's look, for the 3D arena
//                                (js/arena3d.js), where each player's robot stands on its platform: the same mesh, rig and look
//   LFAvatar.dj(since, e)        the DJ's pose, rocking out to the match's music (since: beats since its drop; e: how loud now)
//   LFAvatar.cheer(since, e, i)  the club crowd's
//   LFAvatar.act(base, kind, t, o), actLen(kind), ACTS
//                                a robot on its platform acting out a card its player casts (a gesture over its own pose, eased
//                                in and out), how long it lasts, and the gestures' names; blend(a, b, k) from one pose to another
//   LFAvatar.joints(pose)        where a posed robot's head, chest, pelvis, hands and feet are (model units): cameras that follow it
//   LFAvatar.project(cam, rect, W, H, p)
//                                a point's place on a canvas W x H px seen by cam framing rect: [x, y, depth] (js/cine.js's effects)
//   LFAvatar.addMove(id, f), KIT  a move from outside: a clip (LFAnim.clip's fields) or just f(t), its pose t s in; KIT: LFAnim.KIT
// A scene: {views: [{rect, mask, cam: {eye, at, fov, roll}, ground, floor, figs: [{pose, tint, suit, rim, flash, shadow}]}]}, rect and
// mask in fractions of the canvas (x right, y down): the camera frames rect (its centre and height), mask (a polygon)
// clips the view. ground: {img (a square canvas, power-of-two sided, sent to the GPU once), r (its half-size, model units),
// at [x, y], fade (where its edge starts fading, 0..1 of r), a (how opaque), tint [r, g, b]}: a painted floor under everything. Model units: the robot is 50 tall, Z up, facing -Y; +X is its own left (your right, facing it).
window.LFAvatar = (() => {
  const LB = typeof LUMENBOT !== 'undefined' ? LUMENBOT : null, M = LB && LB.meta, RG = window.LFRig, AN = window.LFAnim, MV = window.LFMoves || {};
  // (headless test browsers draw WebGL in software, slowly: there it waits for ?av, as the 3D arena waits for ?a3)
  const ok = !!(M && M.layout === 2 && typeof DecompressionStream !== 'undefined') && !(navigator.webdriver && !/[?&]av\b/.test(location.search));
  const {sub, add, sc, dot, cross, nrm} = RG.M, PI = Math.PI, full = RG.full, bones = RG.bones;

  // ---------- the mesh ----------
  let unpacked = null;
  function load() {
    if (!ok) return Promise.reject(new Error('avatar: no mesh'));
    if (!unpacked) unpacked = (async () => {
      const raw = Uint8Array.from(atob(LB.mesh), c => c.charCodeAt(0));
      const buf = await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer();
      const n = M.verts, t = M.tris; let o = 0;
      const take = l => (o += l) - l;
      const off = {pos: take(n * 6), idx: take(t * 6), nrm: take(n * 3), mat: take(n * 2), ao: take(n), uv: take(n * 2), bone: take(n * 4), w: take(n * 4)};
      if (o !== buf.byteLength) throw new Error('avatar: mesh is ' + buf.byteLength + ' bytes, not ' + o);
      const mc = new Image(); mc.src = LB.mc; await mc.decode();
      return {buf, off, mc};
    })();
    return unpacked;
  }

  // ---------- drawing ----------
  const VS = `
attribute vec3 aP; attribute vec3 aN; attribute vec2 aM; attribute float aO; attribute vec2 aU;
uniform mat4 uV; uniform mat4 uPr; uniform vec3 uQc; uniform vec3 uQh;
varying vec3 vN; varying vec2 vM; varying float vO; varying vec2 vU;
${RG.SKIN}
void main() {
  vec3 p = uQc + aP * uQh, n = aN;
  lfSkin(p, n);
  vM = aM; vO = aO; vU = aU * 1.27;
  vN = (uV * vec4(n, 0.0)).xyz;
  gl_Position = uPr * uV * vec4(p, 1.0);
}`;
  // the suit's colour (LF_CONFIG.skins; the home robot uses it too): its white plastic, m0 from the plastic's matcap,
  // recoloured uSuit (uSa: 0 leaves it white) with a finish uFin: 0 plastic (the colour lit as the white was, its shine and
  // the lab's coloured lights kept), 1 metal (the chrome's reflections m2, coloured), 2 glow (lit from inside at its edges,
  // breathing with the visor's uGlow), 3 shimmer (metal whose colour turns with the surface). n: the view-space normal
  const SUIT = `
uniform vec3 uSuit; uniform float uSa; uniform float uFin;
vec3 suit(vec3 m0, vec3 m2, vec3 n, float glow) {
  if (uSa < 0.5) return m0;
  float L = dot(m0, vec3(0.299, 0.587, 0.114)), C = dot(m2, vec3(0.299, 0.587, 0.114));
  vec3 lights = m0 - vec3(L);
  float edge = pow(1.0 - clamp(n.z, 0.0, 1.0), 2.0);
  if (uFin > 2.5) {
    vec3 hue = 0.5 + 0.5 * cos(6.2832 * (n.x * 0.32 - n.y * 0.22 + edge * 0.5 + vec3(0.0, 0.33, 0.67)));
    return mix(uSuit, hue, 0.5) * (0.22 + C * 1.05) + vec3(pow(C, 6.0) * 0.7);
  }
  float lit = 0.12 + 0.95 * smoothstep(0.2, 1.0, L), shine = pow(max(L - 0.82, 0.0) / 0.18, 2.0) * 0.42;
  if (uFin > 1.5) return uSuit * lit * 0.9 + lights * 0.5 + vec3(shine) + uSuit * edge * (1.0 + glow * 2.0);
  if (uFin > 0.5) return uSuit * (0.2 + C * 1.1) + vec3(pow(C, 6.0) * 0.75);
  return uSuit * lit + lights * 0.7 + vec3(shine);
}`;
  // the home robot's look (white plastic, chrome rim, the glass dome glowing from below), its suit coloured (SUIT), its
  // glass recoloured for a player (uTint, uTa: how much), a rim of coloured light round its edge (uRim) and a white flash
  const FS = `
precision mediump float;
uniform sampler2D uMc; uniform float uGlow; uniform vec3 uTint; uniform float uTa; uniform vec3 uRim; uniform float uFlash;
varying vec3 vN; varying vec2 vM; varying float vO; varying vec2 vU;
vec3 mc(float i, vec2 uv) { return texture2D(uMc, vec2((i + uv.x) / 3.0, uv.y)).rgb; }
${SUIT}
void main() {
  vec3 n = normalize(vN);
  vec2 uv = vec2(n.x * 0.48 + 0.5, 0.5 - n.y * 0.48);
  float g = clamp(vM.x, 0.0, 1.0), r = clamp(vM.y, 0.0, 1.0), pl = max(1.0 - g - r, 0.0);
  float k = length(vU), lift = smoothstep(0.15, -0.75, vU.y);
  vec3 deep = mix(vec3(0.015, 0.07, 0.2), uTint * 0.16, uTa), lo = mix(vec3(0.05, 0.33, 0.55), uTint * 0.5, uTa), hi = mix(vec3(0.13, 0.52, 0.86), uTint * 1.05, uTa);
  vec3 gc = mix(lo, hi * (1.0 + uGlow), lift);
  gc = mix(gc, deep, smoothstep(0.5, 1.0, k) * 0.9 + smoothstep(0.25, 0.95, vU.y) * 0.45);
  vec2 wq = (vU - vec2(-0.12, 0.56)) / vec2(0.36, 0.13);
  gc += vec3(0.5, 0.8, 0.98) * 0.95 * (1.0 - smoothstep(0.55, 1.0, max(abs(wq.x), abs(wq.y))));
  gc += vec3(0.75, 0.9, 1.0) * max(dot(mc(1.0, uv), vec3(0.5, 0.35, 0.15)) - 0.42, 0.0) * 2.2;
  vec3 c = suit(mc(0.0, uv), mc(2.0, uv), n, uGlow) * pl + gc * g + mc(2.0, uv) * r;
  c *= mix(1.0, vO, 0.7 * (1.0 - 0.6 * (g + r)));
  c += uRim * pow(1.0 - clamp(n.z, 0.0, 1.0), 2.6) * (1.0 - g);
  gl_FragColor = vec4(mix(c, vec3(1.0), uFlash), 1.0);
}`;
  // the screens' own variant of the look (the 3D arena keeps FS as it is): uLit, how brightly it is lit (the loser on the
  // results, under 1); uKey, a coloured key light from uKeyD (view space: KEYDIR, high on the left), as the winner's gold
  const FSL = FS.replace('uniform float uFlash;', 'uniform float uFlash; uniform float uLit; uniform vec3 uKey; uniform vec3 uKeyD;')
    .replace('gl_FragColor = vec4(mix(c, vec3(1.0), uFlash), 1.0);', 'c = c * uLit + uKey * pow(max(dot(n, uKeyD), 0.0), 2.5) * (1.0 - 0.6 * g); gl_FragColor = vec4(mix(c, vec3(1.0), uFlash), 1.0);');
  const KEYDIR = nrm([-0.55, 0.62, 0.56]);
  // the floor: a pool of light (or a soft shadow) on z = 0, centre uC, radii uR
  const FVS = 'attribute vec2 aQ; uniform mat4 uV; uniform mat4 uPr; uniform vec3 uC; uniform vec2 uR; varying vec2 vT; void main() { vT = aQ; gl_Position = uPr * uV * vec4(uC.xy + aQ * uR, uC.z, 1.0); }';
  const FFS = 'precision mediump float; uniform vec4 uCol; uniform float uRing; varying vec2 vT; void main() { float d = length(vT); float a = uCol.a * pow(max(1.0 - d, 0.0), 1.6) + uRing * exp(-pow((d - 0.78) / 0.035, 2.0)); a = clamp(a, 0.0, 1.0); gl_FragColor = vec4(uCol.rgb * a, a); }';
  // the ground: a painted floor (a square texture) on z = 0, fading out at its edge into whatever is behind
  const GVS = 'attribute vec2 aQ; uniform mat4 uV; uniform mat4 uPr; uniform vec3 uC; uniform float uR; varying vec2 vT; void main() { vT = aQ; gl_Position = uPr * uV * vec4(uC.xy + aQ * uR, 0.0, 1.0); }';
  const GFS = 'precision mediump float; uniform sampler2D uT; uniform float uA; uniform float uFade; uniform vec3 uTint; varying vec2 vT; void main() { vec4 c = texture2D(uT, vT * 0.5 + 0.5); float a = uA * c.a * (1.0 - smoothstep(uFade, 1.0, length(vT))); gl_FragColor = vec4(c.rgb * uTint * a, a); }';
  // a mask, in the canvas's fractions (into the stencil only)
  const MVS = 'attribute vec2 aQ; void main() { gl_Position = vec4(aQ.x * 2.0 - 1.0, 1.0 - aQ.y * 2.0, 0.0, 1.0); }';
  const MFS = 'precision mediump float; void main() { gl_FragColor = vec4(0.0); }';

  function look(eye, tg, roll = 0) {
    const f = nrm(sub(tg, eye)); let r = nrm(cross(f, [0, 0, 1])), u = cross(r, f);
    if (roll) { const c = Math.cos(roll), s = Math.sin(roll), r2 = add(sc(r, c), sc(u, s)); u = add(sc(u, c), sc(r, -s)); r = r2; }
    return [r[0], u[0], -f[0], 0, r[1], u[1], -f[1], 0, r[2], u[2], -f[2], 0, -dot(r, eye), -dot(u, eye), dot(f, eye), 1];
  }
  // a perspective that puts the camera's axis at the middle of rect (canvas px) and fits fov (degrees) to rect's height
  function persp(W, H, rect, fov, n, f) {
    const [rx, ry, rw, rh] = rect, p = 2 * n * Math.tan(fov * PI / 360) / rh, mx = rx + rw / 2, my = ry + rh / 2;
    const l = -mx * p, r = (W - mx) * p, t = my * p, b = -(H - my) * p;
    return [2 * n / (r - l), 0, 0, 0, 0, 2 * n / (t - b), 0, 0, (r + l) / (r - l), (t + b) / (t - b), -(f + n) / (f - n), -1, 0, 0, -2 * f * n / (f - n), 0];
  }

  function stage(cv) {
    if (!ok) return null;
    const gl = cv.getContext('webgl', {alpha: true, premultipliedAlpha: true, antialias: true, depth: true, stencil: true});
    if (!gl) return null;
    let R = null, dead = false, err = null;
    const prog = (vs, fs) => {
      const p = gl.createProgram();
      for (const [type, src] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) {
        const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s);
        if (!gl.getShaderParameter(s, gl.COMPILE_STATUS) && !gl.isContextLost()) throw new Error('avatar: ' + gl.getShaderInfoLog(s));
        gl.attachShader(p, s);
      }
      gl.linkProgram(p);
      if (!gl.getProgramParameter(p, gl.LINK_STATUS) && !gl.isContextLost()) throw new Error('avatar: ' + gl.getProgramInfoLog(p));
      return p;
    };
    const ready = load().then(mesh => {
      if (dead) return false;
      const bot = prog(VS, FSL), flo = prog(FVS, FFS), msk = prog(MVS, MFS), gnd = prog(GVS, GFS);
      const U = {}; for (const k of ['uB', 'uV', 'uPr', 'uQc', 'uQh', 'uMc', 'uGlow', 'uTint', 'uTa', 'uRim', 'uFlash', 'uSuit', 'uSa', 'uFin', 'uLit', 'uKey', 'uKeyD']) U[k] = gl.getUniformLocation(bot, k);
      const FU = {}; for (const k of ['uV', 'uPr', 'uC', 'uR', 'uCol', 'uRing']) FU[k] = gl.getUniformLocation(flo, k);
      const GU = {}; for (const k of ['uV', 'uPr', 'uC', 'uR', 'uT', 'uA', 'uFade', 'uTint']) GU[k] = gl.getUniformLocation(gnd, k);
      const vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, mesh.buf, gl.STATIC_DRAW);
      const ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
      gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(mesh.buf, mesh.off.idx, M.tris * 3), gl.STATIC_DRAW);
      const qb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, qb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const mb = gl.createBuffer();
      const ATT = [['aP', 3, gl.SHORT, true, 'pos'], ['aN', 3, gl.BYTE, true, 'nrm'], ['aM', 2, gl.UNSIGNED_BYTE, true, 'mat'], ['aO', 1, gl.UNSIGNED_BYTE, true, 'ao'],
        ['aB', 4, gl.UNSIGNED_BYTE, false, 'bone'], ['aW', 4, gl.UNSIGNED_BYTE, true, 'w'], ['aU', 2, gl.BYTE, true, 'uv']].map(([name, ...a]) => [gl.getAttribLocation(bot, name), ...a]);
      const fQ = gl.getAttribLocation(flo, 'aQ'), mQ = gl.getAttribLocation(msk, 'aQ'), gQ = gl.getAttribLocation(gnd, 'aQ');
      const mcT = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, mcT);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, mesh.mc);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      R = {bot, flo, msk, gnd, U, FU, GU, vb, ib, qb, mb, ATT, fQ, mQ, gQ, mcT, off: mesh.off, tex: new Map()};
      return true;
    }).catch(e => { err = e; console.warn(e.message || e); return false; });
    const off = () => { for (const [l] of R.ATT) if (l >= 0) gl.disableVertexAttribArray(l); gl.disableVertexAttribArray(R.fQ); gl.disableVertexAttribArray(R.mQ); if (R.gQ >= 0) gl.disableVertexAttribArray(R.gQ); };
    function texOf(img) {               // a ground's picture on the GPU: sent once (never each frame), mipmapped when it can be
      let t = R.tex.get(img); if (t) return t;
      t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img);
      const pot = v => v > 0 && (v & (v - 1)) === 0, mip = pot(img.width) && pot(img.height);
      if (mip) gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, mip ? gl.LINEAR_MIPMAP_LINEAR : gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      R.tex.set(img, t); return t;
    }
    function size() {                  // the canvas's pixels follow its size on screen (up to 2x)
      const r = cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.round(r.width * dpr)), h = Math.max(1, Math.round(r.height * dpr));
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      return [w, h];
    }
    function draw(scene) {
      if (!R || dead || gl.isContextLost()) return false;
      const [W, H] = size();
      gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clearStencil(0);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT | gl.STENCIL_BUFFER_BIT);
      gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      (scene.views || []).forEach((v, vi) => {
        const id = vi + 1;
        if (v.mask) {                  // this view only inside its polygon
          off(); gl.useProgram(R.msk); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE);
          gl.enable(gl.STENCIL_TEST); gl.stencilFunc(gl.ALWAYS, id, 0xff); gl.stencilOp(gl.KEEP, gl.KEEP, gl.REPLACE); gl.colorMask(false, false, false, false);
          const pts = []; for (let i = 1; i + 1 < v.mask.length; i++) pts.push(...v.mask[0], ...v.mask[i], ...v.mask[i + 1]);
          gl.bindBuffer(gl.ARRAY_BUFFER, R.mb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(pts), gl.STREAM_DRAW);
          gl.enableVertexAttribArray(R.mQ); gl.vertexAttribPointer(R.mQ, 2, gl.FLOAT, false, 0, 0);
          gl.drawArrays(gl.TRIANGLES, 0, pts.length / 2);
          gl.colorMask(true, true, true, true); gl.stencilFunc(gl.EQUAL, id, 0xff); gl.stencilOp(gl.KEEP, gl.KEEP, gl.KEEP);
        } else gl.disable(gl.STENCIL_TEST);
        const c = v.cam, rect = v.rect || [0, 0, 1, 1];
        const pr = persp(W, H, [rect[0] * W, rect[1] * H, rect[2] * W, rect[3] * H], c.fov || 30, c.near || 8, c.far || 900);
        const vw = look(c.eye, c.at, c.roll || 0);
        // a painted ground under everything (no depth)
        if (v.ground && v.ground.img && R.gQ >= 0) {
          const G = v.ground;
          off(); gl.useProgram(R.gnd); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE);
          gl.uniformMatrix4fv(R.GU.uPr, false, pr); gl.uniformMatrix4fv(R.GU.uV, false, vw);
          gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, texOf(G.img)); gl.uniform1i(R.GU.uT, 0);
          gl.uniform3f(R.GU.uC, (G.at || [0, 0])[0], (G.at || [0, 0])[1], 0); gl.uniform1f(R.GU.uR, G.r || 160);
          gl.uniform1f(R.GU.uA, G.a == null ? 1 : G.a); gl.uniform1f(R.GU.uFade, G.fade == null ? 0.55 : G.fade); gl.uniform3fv(R.GU.uTint, G.tint || [1, 1, 1]);
          gl.bindBuffer(gl.ARRAY_BUFFER, R.qb); gl.enableVertexAttribArray(R.gQ); gl.vertexAttribPointer(R.gQ, 2, gl.FLOAT, false, 0, 0);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        }
        // the floor first (no depth): pools of light, then each figure's shadow
        off(); gl.useProgram(R.flo); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE);
        gl.uniformMatrix4fv(R.FU.uPr, false, pr); gl.uniformMatrix4fv(R.FU.uV, false, vw);
        gl.bindBuffer(gl.ARRAY_BUFFER, R.qb); gl.enableVertexAttribArray(R.fQ); gl.vertexAttribPointer(R.fQ, 2, gl.FLOAT, false, 0, 0);
        const quad = (cx, cy, rx, ry, col, ring = 0) => {
          gl.uniform3f(R.FU.uC, cx, cy, 0.02); gl.uniform2f(R.FU.uR, rx, ry); gl.uniform4fv(R.FU.uCol, col); gl.uniform1f(R.FU.uRing, ring);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        };
        for (const f of v.floor || []) quad(f.at[0], f.at[1], f.r, f.r, f.col, f.ring || 0);
        for (const fg of v.figs) if (fg.shadow !== false) { const p = full(fg.pose); quad(p.x, p.y, 15 / (1 + p.z * 0.04), 10 / (1 + p.z * 0.04), [0, 0, 0, 0.42 / (1 + p.z * 0.06)]); }
        // the figures
        off(); gl.useProgram(R.bot); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK);
        gl.clear(gl.DEPTH_BUFFER_BIT);
        gl.bindBuffer(gl.ARRAY_BUFFER, R.vb);
        for (const [l, sz, type, norm, key] of R.ATT) if (l >= 0) { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, sz, type, norm, 0, R.off[key]); }
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, R.ib);
        gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, R.mcT); gl.uniform1i(R.U.uMc, 0);
        gl.uniformMatrix4fv(R.U.uPr, false, pr); gl.uniformMatrix4fv(R.U.uV, false, vw);
        gl.uniform3fv(R.U.uQc, M.q.c); gl.uniform3fv(R.U.uQh, M.q.h);
        for (const fg of v.figs) {
          const p = full(fg.pose);
          gl.uniform4fv(R.U.uB, bones(p));
          gl.uniform1f(R.U.uGlow, p.glow);
          gl.uniform3fv(R.U.uTint, fg.tint || [0, 0, 0]); gl.uniform1f(R.U.uTa, fg.tint ? 1 : 0);
          gl.uniform3fv(R.U.uRim, fg.rim || [0, 0, 0]); gl.uniform1f(R.U.uFlash, fg.flash || 0);
          gl.uniform1f(R.U.uLit, fg.lit == null ? 1 : fg.lit); gl.uniform3fv(R.U.uKey, fg.key || [0, 0, 0]); gl.uniform3fv(R.U.uKeyD, fg.keyDir || KEYDIR);
          gl.uniform3fv(R.U.uSuit, fg.suit ? fg.suit.col : [1, 1, 1]); gl.uniform1f(R.U.uSa, fg.suit ? 1 : 0); gl.uniform1f(R.U.uFin, fg.suit ? fg.suit.fin : 0);
          gl.drawElements(gl.TRIANGLES, M.tris * 3, gl.UNSIGNED_SHORT, 0);
        }
      });
      gl.disable(gl.STENCIL_TEST);
      return true;
    }
    function destroy() {               // its pictures and pixels go now, while the context can still let them go: Safari never hands
      if (dead) return; dead = true;   // back the buffers of a lost one, and every match makes two of these
      try {
        if (R) { for (const t of [R.mcT, ...R.tex.values()]) gl.deleteTexture(t); for (const b of [R.vb, R.ib, R.qb, R.mb]) gl.deleteBuffer(b); for (const p of [R.bot, R.flo, R.msk, R.gnd]) gl.deleteProgram(p); }
        cv.width = cv.height = 1; gl.clear(gl.COLOR_BUFFER_BIT); gl.flush();
      } catch (e) {}
      R = null;
      // the last picture shown is only let go once a new one is: so the canvas, one clear pixel now, stays on the page a few frames more
      cv.removeAttribute('class'); cv.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;pointer-events:none'; cv.setAttribute('aria-hidden', 'true');
      if (document.body) document.body.append(cv);
      let n = 0; const k = setInterval(() => {
        try { gl.clear(gl.COLOR_BUFFER_BIT); gl.flush(); } catch (e) {}
        if (++n < 4) return;
        clearInterval(k); cv.remove();
        try { const x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); } catch (e) {}
      }, 40);
    }
    return {ready, draw, destroy, size, get error() { return err; }, get live() { return !!R && !dead; }, gl};
  }

  // a camera seeing h units of height round point tg, from azimuth az (0: straight in front, + from its left) and elevation el
  function orbit(tg, h, az = 0, el = 0.1, fov = 28, roll = 0) {
    const D = h / (2 * Math.tan(fov * PI / 360));
    return {eye: [tg[0] + D * Math.sin(az) * Math.cos(el), tg[1] - D * Math.cos(az) * Math.cos(el), tg[2] + D * Math.sin(el)], at: tg, fov, roll};
  }
  // draws scene(t) on a stage every frame, t in seconds from now, until stop() or the canvas leaves the page (then the
  // stage is let go); with reduced motion, one frame at o.still seconds. o.done: called once it stops
  function play(st, scene, o = {}) {
    let raf = 0, on = true, t0 = 0, t = 0;
    const cv = st.gl.canvas, still = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    const stop = () => { if (!on) return; on = false; cancelAnimationFrame(raf); st.destroy(); if (o.done) o.done(); };
    const frame = now => {
      raf = 0;
      if (!on) return;
      if (!cv.isConnected) return stop();
      if (!t0) t0 = now;
      t = still ? (o.still || 0) : (now - t0) / 1000;
      try { st.draw(scene(t)); } catch (e) { console.warn(e); return stop(); }
      if (!still) raf = requestAnimationFrame(frame);
    };
    st.ready.then(r => { if (r && on) raf = requestAnimationFrame(frame); else if (!r) stop(); });
    return {stop, still, get on() { return on; }, get t() { return t; }, redraw() { if (still && on && st.live) frame(performance.now()); }};
  }
  // a figure's pose placed: the whole move turned by yaw about where it started (a dance that steps about steps the same
  // way round), then moved by x, y
  const place = (p, x = 0, y = 0, yaw = 0) => {
    const c = Math.cos(yaw), s = Math.sin(yaw), px = p.x || 0, py = p.y || 0;
    return Object.assign({}, p, {x: c * px - s * py + x, y: s * px + c * py + y, yaw: (p.yaw || 0) + yaw});
  };
  // a colour as "#rrggbb" to [r, g, b] 0..1
  const rgb = hex => { const h = String(hex || '').replace('#', ''); const v = parseInt(h.length === 3 ? h.split('').map(c => c + c).join('') : h, 16); return isNaN(v) ? null : [(v >> 16 & 255) / 255, (v >> 8 & 255) / 255, (v & 255) / 255]; };
  // a skin's suit for a figure: {col, fin}, or null for the first skin (the robot as it was made) and any it doesn't know
  const FIN = {plastic: 0, metal: 1, glow: 2, shimmer: 3};
  function suit(id) {
    const S = (window.LF_CONFIG && LF_CONFIG.skins) || [], i = S.findIndex(s => s.id === id);
    return i > 0 ? {col: rgb(S[i].col) || [1, 1, 1], fin: FIN[S[i].finish] || 0} : null;
  }
  // where a posed robot's parts are, in model units: the middle of its helmet, its chest, its pelvis, each glove, each boot,
  // and the root (the floor under its middle). For cameras that follow it and effects that come off it (js/cine.js)
  const joints = p => RG.parts(RG.solve(p));
  // where point p lands on a W x H canvas seen by cam framing rect (fractions): [x px, y px, its depth in front of the camera]
  function project(cam, rect, W, H, p) {
    const r = rect || [0, 0, 1, 1], pr = persp(W, H, [r[0] * W, r[1] * H, r[2] * W, r[3] * H], cam.fov || 30, cam.near || 8, cam.far || 900), vw = look(cam.eye, cam.at, cam.roll || 0);
    const v = [0, 1, 2, 3].map(i => vw[i] * p[0] + vw[4 + i] * p[1] + vw[8 + i] * p[2] + vw[12 + i]);
    const c = [0, 1, 3].map(i => pr[i] * v[0] + pr[4 + i] * v[1] + pr[8 + i] * v[2] + pr[12 + i] * v[3]);
    return [(c[0] / c[2] * 0.5 + 0.5) * W, (0.5 - c[1] / c[2] * 0.5) * H, -v[2]];
  }
  // a move from outside (js/cine-wins.js): a clip, or just f(t), its pose t s in. Celebrations stay as LF_CONFIG lists them
  function addMove(id, f) { try { AN.clip(id, typeof f === 'function' ? {move: f, base: 'rest', len: 60} : f); } catch (e) { console.warn(e.message); } return AN.has(id); }
  const CELEBRATIONS = ((window.LF_CONFIG && LF_CONFIG.celebrations) || [{id: 'flex', name: 'Flex'}, {id: 'wiggle', name: 'Wiggle'}, {id: 'dance', name: 'Dance'}]).filter(c => AN.has(c.id));
  return {ok, load, stage, pose: AN.sample, bones, joints, project, addMove, KIT: AN.KIT, has: id => CELEBRATIONS.some(c => c.id === id), hasMove: AN.has, dj: MV.dj, cheer: MV.cheer, act: MV.act, actLen: MV.actLen, blend: AN.mix, ACTS: MV.ACTS || [],
    headBone: RG.IX.head, rgb, orbit, play, place, suit, SUIT, FS, CELEBRATIONS, get MOVES() { return AN.list().map(c => c.id); }, DEF: RG.DEF, EASE: AN.EASE,
    pick: () => CELEBRATIONS[Math.floor(Math.random() * CELEBRATIONS.length)].id};
})();
