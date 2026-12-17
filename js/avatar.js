// The player's avatar on screen: the hazmat robot of the home screen (LUMENBOT: the user's Meshy "Lumen Bot", made by
// tools/blender/lumen_bot.py, painted to the rig by tools/rig/skin.mjs) drawn wherever it acts: the close-ups on the versus
// screen, the results, the winners' films. This file only draws. What the body can do is the rig's (js/rig.js), what it does
// is a clip (js/anim.js plays them, js/moves.js and js/cine-wins.js hold them): ANIMATION_GUIDE.md. What it is made of (its
// white coated suit, polished helmet, silver frame and glass) is its skin, js/bot-skin.js (BOTSKIN, made by tools/robot_skin.py); how
// the light falls on it is FS below, the same on every screen, with each player's suit and goggles in their colours.
//   LFAvatar.ok                  the mesh is here and this browser can unpack it (without it the screens look as before)
//   LFAvatar.load()              unpacks the mesh once (a promise: {buf, off, verts, tris}); stage() waits for it by itself. mesh() is
//                                the same without asking ok (the home robot's, which test browsers draw too: has); sheets(size) its skin's;
//                                lite() a lighter copy for the 3D arena
//   LFAvatar.painter(gl, size)   the robot on any WebGL canvas (a promise): {begin(proj, view), figure({bones, glow, suit, ...}), end()}
//   LFAvatar.stage(canvas)       a renderer on that canvas: {draw(scene), ready, destroy()}; null without WebGL
//   LFAvatar.pose(move, t)       a clip's pose t seconds in (LFAnim.sample)
//   LFAvatar.CELEBRATIONS        what a winner can do, [{id, name}]; yours is LFProgress.pro.cele
//   LFAvatar.suit(skinId)        a figure's suit for one of LF_CONFIG.skins: {col, fin}, or null for the robot's own white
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
// clips the view. floor: [{at: [x, y], r, ry (its depth, if not round), col [r, g, b, a], ring}], pools of light and shadows on it. ground: {img (a square canvas, power-of-two sided, sent to the GPU once), r (its half-size, model units),
// at [x, y], fade (where its edge starts fading, 0..1 of r), a (how opaque), tint [r, g, b]}: a painted floor under everything. Model units: the robot is 50 tall, Z up, facing -Y; +X is its own left (your right, facing it).
window.LFAvatar = (() => {
  const LB = typeof LUMENBOT !== 'undefined' ? LUMENBOT : null, M = LB && LB.meta, RG = window.LFRig, AN = window.LFAnim, MV = window.LFMoves || {};
  // (headless test browsers draw WebGL in software, slowly: there it waits for ?av, as the 3D arena waits for ?a3)
  const ok = !!(M && M.layout === 2 && typeof BOTSKIN !== 'undefined' && BOTSKIN.meta.base === M.verts && typeof DecompressionStream !== 'undefined') && !(navigator.webdriver && !/[?&]av\b/.test(location.search));
  const {sub, add, sc, dot, cross, nrm} = RG.M, PI = Math.PI, full = RG.full, bones = RG.bones;

  // ---------- the mesh, cut along its skin's charts (js/bot-skin.js: BOTSKIN, made by tools/robot_skin.py) ----------
  const SK = typeof BOTSKIN !== 'undefined' ? BOTSKIN : null, has = !!(M && M.layout === 2 && SK && SK.meta.base === M.verts && typeof DecompressionStream !== 'undefined');
  const inflate = async s => new Response(new Blob([Uint8Array.from(atob(s), c => c.charCodeAt(0))]).stream().pipeThrough(new DecompressionStream('deflate'))).arrayBuffer();
  // Which way the surface leans, finer than the mesh says (it keeps 127 steps, which shows as grain in a mirror like the goggles'
  // glass): each point's is evened out with its neighbours' as far as that rounding allows. On the goggles' frame, whose edges turn
  // in less than a pixel and broke up into dots, the light is let roll a hair onto its outer face; the flat wall inside, down to the glass,
  // stays as it is, so it keeps its edge. No point moves: the shape is the model's
  function leans(n, t, pos, idx, nrm, mat) {
    const N0 = new Float32Array(n * 3), E = t * 3, W = new Float32Array(E), q = M.q.h, rim = new Uint8Array(n);
    for (let i = 0; i < n * 3; i++) N0[i] = nrm[i] / 127;
    for (let i = 0; i < n; i++) rim[i] = mat[i * 2 + 1] > 8 && mat[i * 2] < 128 ? 1 : 0;
    const wall = new Uint8Array(n); for (let k = 0; k < E; k++) { const a = idx[k], b = idx[k % 3 === 2 ? k - 2 : k + 1]; if (rim[a] && mat[b * 2] > 127) wall[a] = 1; if (rim[b] && mat[a * 2] > 127) wall[b] = 1; }
    for (let g = 0; g < 2; g++) { const was = rim.slice(); for (let k = 0; k < E; k++) { const a = idx[k], b = idx[k % 3 === 2 ? k - 2 : k + 1]; if (was[a] && mat[b * 2] < 8) rim[b] = 1; if (was[b] && mat[a * 2] < 8) rim[a] = 1; } }   // (and the helmet just round its foot)
    for (let k = 0; k < E; k++) {
      const a = idx[k] * 3, b = idx[k % 3 === 2 ? k - 2 : k + 1] * 3; let d = 0; for (let j = 0; j < 3; j++) { const e = (pos[a + j] - pos[b + j]) / 32767 * q[j]; d += e * e; }
      W[k] = rim[a / 3] || rim[b / 3] ? Math.exp(-d / (2 * ROLL * ROLL)) : 1;
    }
    let A = N0.slice(), B = new Float32Array(n * 3);
    for (let pass = 0; pass < 5; pass++) {
      B.set(A);
      for (let k = 0; k < E; k++) { const a = idx[k] * 3, b = idx[k % 3 === 2 ? k - 2 : k + 1] * 3, w = W[k]; for (let j = 0; j < 3; j++) { B[a + j] += A[b + j] * w; B[b + j] += A[a + j] * w; } }
      for (let i = 0; i < n; i++) {
        const o = i * 3, l = 1 / (Math.hypot(B[o], B[o + 1], B[o + 2]) || 1);
        for (let j = 0; j < 3; j++) { const v = B[o + j] * l, c = N0[o + j]; B[o + j] = wall[i] ? c : !rim[i] ? Math.max(c - 0.005, Math.min(c + 0.005, v)) : pass < 3 ? v : A[o + j]; }
      }
      [A, B] = [B, A];
    }
    return Int16Array.from(A, v => Math.round(Math.max(-1, Math.min(1, v)) * 32767));
  }
  const ROLL = 0.07;                   // how wide (model units)
  let unpacked = null;
  function mesh() {                    // {buf, off: where each part starts, verts, tris}: LUMENBOT's vertices, one for each chart it is on, with where that is and its tangent
    if (!has) return Promise.reject(new Error('avatar: no mesh'));
    return unpacked || (unpacked = (async () => {
      const [a, b] = await Promise.all([inflate(LB.mesh), inflate(SK.mesh)]);
      const n0 = M.verts, n = SK.meta.verts, t = SK.meta.tris, A = new Uint8Array(a), B = new Uint8Array(b), src = new Uint16Array(b, 0, n);
      let o = 0; const take = l => (o += l) - l;
      const old = {pos: take(n0 * 6), idx: take(M.tris * 6), nrm: take(n0 * 3), mat: take(n0 * 2), ao: take(n0), uv: take(n0 * 2), bone: take(n0 * 4), w: take(n0 * 4)};
      if (o !== a.byteLength) throw new Error('avatar: mesh is ' + a.byteLength + ' bytes, not ' + o);
      if (b.byteLength !== n * 2 + t * 6 + n * 4 + n * 3) throw new Error('avatar: skin is ' + b.byteLength + ' bytes');
      o = 0;
      const off = {pos: take(n * 6), idx: take(t * 6), at: take(n * 4), lean: take(n * 6), nrm: take(n * 3), uv: take(n * 2), bone: take(n * 4), w: take(n * 4), tan: take(n * 3)}, C = new Uint8Array(o);
      for (const [k, l] of [['pos', 6], ['nrm', 3], ['uv', 2], ['bone', 4], ['w', 4]]) for (let i = 0, d = off[k]; i < n; i++) for (let j = 0, f = old[k] + src[i] * l; j < l; j++) C[d++] = A[f + j];
      const fine = leans(n0, M.tris, new Int16Array(a, old.pos, n0 * 3), new Uint16Array(a, old.idx, M.tris * 3), new Int8Array(a, old.nrm, n0 * 3), A.subarray(old.mat, old.mat + n0 * 2)), to = new Int16Array(C.buffer, off.lean, n * 3);
      for (let i = 0; i < n; i++) for (let j = 0; j < 3; j++) to[i * 3 + j] = fine[src[i] * 3 + j];
      C.set(B.subarray(n * 2, n * 2 + t * 6), off.idx); C.set(B.subarray(n * 2 + t * 6, n * 6 + t * 6), off.at); C.set(B.subarray(n * 6 + t * 6), off.tan);
      return {buf: C.buffer, off, verts: n, tris: t};
    })());
  }
  // the same robot lighter, for the 3D arena (js/bot-lod.js, made by tools/rig/lod.mjs): {pts: which of mesh()'s points it uses, idx: its
  // shadow's triangles and then its own, shadow, tris: how many of each}. Null without it, or if the mesh has been made again since (the arena then draws the full one)
  async function lite() {
    const D = typeof BOTLOD !== 'undefined' ? BOTLOD : null, m = D && D.meta;
    if (!has || !D || m.of[0] !== LB.mesh.slice(-12) || m.of[1] !== SK.mesh.slice(-12)) return null;
    const B = new Uint8Array(await inflate(D.mesh)), n = B.length / 2, v = m.verts, pts = new Uint16Array(v), idx = new Uint16Array(n - v);
    for (let i = 0; i < v; i++) pts[i] = B[i] | B[n + i] << 8;
    for (let i = v, next = 0; i < n; i++) { const d = B[i] | B[n + i] << 8; idx[i - v] = next - d; if (!d) next++; }
    return {pts, idx, shadow: m.shadow, tris: m.tris};
  }
  // the skin's sheets as pictures for the GPU, no bigger than they need to be there (size: 1024, 512): a robot across the
  // screen wants every pixel, one on its platform a quarter of them. Made anew for each canvas and let go once they are sent (free)
  async function sheets(size) {
    const out = {}, made = [];
    for (const [k, want] of [['col', size], ['nrm', size], ['orm', size], ['env', 0]]) {
      const im = new Image(); im.src = SK[k]; await im.decode(); out[k] = im;
      if (want && want < im.width) {
        const c = document.createElement('canvas'); c.width = c.height = im.width / 2; let from = im;                   // halved step by step: every pixel counts
        for (let q = im.width / 2; ; q /= 2) { const d = q === im.width / 2 ? c : document.createElement('canvas'); d.width = d.height = q; const x = d.getContext('2d'); x.imageSmoothingQuality = 'high'; x.drawImage(from, 0, 0, q, q); if (from !== im) from.width = from.height = 0; from = d; if (q <= want) break; }
        out[k] = from; made.push(from);
      }
    }
    out.free = () => { for (const c of made) c.width = c.height = 0; };
    return out;
  }
  const load = () => ok ? mesh() : Promise.reject(new Error('avatar: no mesh'));

  // ---------- drawing ----------
  const HEAD = RG.HEAD, v3 = a => 'vec3(' + a.map(x => (+x).toFixed(4)).join(', ') + ')';
  const VS = `
attribute vec3 aP; attribute vec3 aN; attribute vec2 aU; attribute vec2 aT; attribute vec3 aG;
uniform mat4 uV; uniform mat4 uPr; uniform mat4 uMo; uniform vec3 uQc; uniform vec3 uQh; uniform float uUp;
varying vec3 vN; varying vec3 vG; varying vec2 vT; varying vec2 vU; varying vec3 vP; varying vec4 vH; varying vec3 vW;
${RG.SKIN}
void main() {
  vec3 p = uQc + aP * uQh, n = aN;
  lfSkin(p, n);
  vT = aT; vU = aU * 1.27;
  mat4 m = uV * uMo; vec4 w = uMo * vec4(p, 1.0); vW = w.xyz;
  vN = (m * vec4(n, 0.0)).xyz; vG = (m * vec4(lfAlong(aG), 0.0)).xyz;
  vP = (uV * w).xyz; vH = vec4((m * vec4(lfCarry(${RG.IX.head}, ${v3(HEAD.c)}), 1.0)).xyz, ${HEAD.r.toFixed(3)});
  w.z *= uUp; gl_Position = uPr * uV * w;   // uUp -1: its mirror image in the floor, lit as it is
}`;
  // The robot's look, on every screen and in the 3D arena. Its skin's sheets say what each bit of it is (see tools/robot_skin.py); the
  // light is the lab round it (uEnv), as sharp or as soft as each surface is rough, a window high on the left that the helmet
  // throws a soft shadow from, and a clear coat over the painted parts.
  //   uSuit, uSa, uFin  the suit's colour (LF_CONFIG.skins; uSa 0 leaves it white) and its finish: 0 plastic (paint and coated
  //                     cloth in that colour), 1 metal, 2 glow (lit from inside at its edges, breathing with uGlow), 3 shimmer
  //                     (metal whose colour turns with the surface). The goggles' frame stays silver
  //   uTint, uTa        a player's colour for the goggles; uGlow how brightly the goggles breathe
  //   uRim, uKey, uKeyD coloured light round its edge; a coloured light from uKeyD (the winner's gold); uLit how brightly it is
  //                     lit (the loser's is under 1); uFlash white as it is hit; uSoft blurs its shine when it is small
  const E = SK ? SK.meta.env : {w: 1, h: 1, levels: []}, at = i => { const [, x, y, s] = E.levels[i] || [0, 0, 0, 1]; return `vec4(${[(x + 1) / E.w, (y + 1) / E.h, (s - 2) / E.w, (s - 2) / E.h].map(q => q.toFixed(7)).join(', ')})`; };
  const FS = `
precision highp float;
uniform sampler2D uCol; uniform sampler2D uNrm; uniform sampler2D uOrm; uniform sampler2D uEnv;
uniform float uGlow; uniform vec3 uTint; uniform float uTa; uniform vec3 uRim; uniform float uFlash;
uniform vec3 uSuit; uniform float uSa; uniform float uFin; uniform float uLit; uniform vec3 uKey; uniform vec3 uKeyD; uniform float uSoft;
varying vec3 vN; varying vec3 vG; varying vec2 vT; varying vec2 vU; varying vec3 vP; varying vec4 vH;
vec3 lin(vec3 c) { return c * (c * (c * 0.305306011 + 0.682171111) + 0.012522878); }
vec3 envAt(vec3 d, vec4 r) {
  d /= abs(d.x) + abs(d.y) + abs(d.z); float t = max(-d.z, 0.0);
  vec2 q = d.xy + vec2(d.x >= 0.0 ? t : -t, d.y >= 0.0 ? t : -t); vec3 c = texture2D(uEnv, r.xy + (q * 0.5 + 0.5) * r.zw).rgb; return c * c * ${(SK ? SK.meta.envMax : 1).toFixed(1)};
}
vec3 shine(vec3 d, float r) {
  if (r < 0.22) return mix(envAt(d, ${at(0)}), envAt(d, ${at(1)}), clamp((r - 0.07) / 0.15, 0.0, 1.0));
  if (r < 0.42) return mix(envAt(d, ${at(1)}), envAt(d, ${at(2)}), (r - 0.22) / 0.20);
  return mix(envAt(d, ${at(2)}), envAt(d, ${at(3)}), clamp((r - 0.42) / 0.28, 0.0, 1.0));
}
const vec3 SUN = vec3(-0.5846, 0.6600, 0.4714);
/*MORE*/
void main() {
  /*FIRST*/
  vec3 g = normalize(vN), V = normalize(-vP), t = normalize(vG - g * dot(vG, g));
  vec3 col = lin(texture2D(uCol, vT).rgb), nr = texture2D(uNrm, vT).rgb, orm = texture2D(uOrm, vT).rgb;
  vec2 q = nr.xy * 2.0 - 1.0; vec3 n = normalize(t * q.x + cross(g, t) * ${(SK ? SK.meta.hand : 1).toFixed(1)} * q.y + g * sqrt(max(1.0 - dot(q, q), 0.05)));
  float glass = smoothstep(0.35, 0.65, orm.b), suit = smoothstep(0.66, 0.90, nr.b), metal = 1.0 - smoothstep(0.12, 0.38, nr.b);
  float ao = orm.r, r = clamp(orm.g, 0.05, 1.0), nv = clamp(dot(n, V), 0.02, 1.0), gv = clamp(dot(g, V), 0.02, 1.0), edge = pow(1.0 - gv, 2.0);
  // the suit's own colour and finish
  vec3 own = vec3(0.0); float coat = smoothstep(0.50, 0.30, r) * (1.0 - metal);
  if (uSa > 0.5) {
    vec3 s = lin(uSuit), w = col * 1.28;
    if (uFin > 2.5) { vec3 hue = 0.5 + 0.5 * cos(6.2832 * (g.x * 0.32 - g.y * 0.22 + edge * 0.5 + vec3(0.0, 0.33, 0.67))); s = mix(s, hue * hue, 0.45) * 1.25; }
    col = mix(col, w * s, suit);
    if (uFin > 2.5 || (uFin > 0.5 && uFin < 1.5)) { metal = max(metal, suit * 0.92); r = mix(r, 0.16 + r * 0.42, suit); }
    else if (uFin > 1.5) own = s * suit * (0.10 + edge * (0.9 + uGlow * 2.5)) * (0.4 + 0.6 * ao);
  }
  r = max(r, uSoft);
#if defined(GL_OES_standard_derivatives) || __VERSION__ >= 300
  vec3 dx = dFdx(n), dy = dFdy(n); r = sqrt(sqrt(min(r * r * r * r + (dot(dx, dx) + dot(dy, dy)) * 1.5, 1.0)));      // a curve too tight for the pixels it has scatters its light over them: no sparkling edges
#endif
  // the window's light, with the helmet's soft shadow on whatever is under it
  vec3 hc = vH.xyz - vP; ao *= 1.0 - 0.6 * smoothstep(1.10, 1.0, length(hc) / vH.w) * smoothstep(0.0, 0.6, dot(normalize(hc), g));      // (the collar, tucked under the helmet)
  float along = dot(hc, SUN), away = sqrt(max(dot(hc, hc) - along * along, 0.0)), pen = max(along * 0.34, 0.001);
  float sun = mix(1.0, smoothstep(vH.w - pen, vH.w + pen, away), smoothstep(0.0, vH.w * 0.35, along)), nl = dot(n, SUN), lit = clamp(nl * 0.94 + 0.06, 0.0, 1.0) * sun;
  vec3 base = col * (1.0 - metal) * (1.0 - glass);
  vec3 amb = envAt(n, ${at(4)}), c = base * (amb * 0.78 * ao * mix(ao, 1.0, 0.5) + vec3(1.72, 1.67, 1.58) * lit * mix(1.0, ao, 0.6));
  // its shine
  vec3 R = reflect(-V, n), f0 = mix(vec3(0.045), col, metal); vec4 k = r * vec4(-1.0, -0.0275, -0.572, 0.022) + vec4(1.0, 0.0425, 1.04, -0.04);
  float a4 = min(k.x * k.x, exp2(-9.28 * nv)) * k.x + k.y, so = clamp(pow(nv + ao, exp2(-12.0 * r - 1.0)) - 1.0 + ao, 0.0, 1.0);
  float up = dot(hc, R), by = sqrt(max(dot(hc, hc) - up * up, 0.0)); so *= mix(1.0, 0.22 + 0.78 * smoothstep(vH.w * 0.80, vH.w * 1.12 + up * r, by), smoothstep(0.0, vH.w * 0.35, up) * smoothstep(vH.w * 1.04, vH.w * 1.25, length(hc)));      // (what would shine on it from behind the helmet doesn't)
  vec3 sp = shine(R, r) * (f0 * (-1.04 * a4 + k.z) + vec3(1.04 * a4 + k.w)) * so;
  c += sp * (1.0 - glass);
  vec3 cn = normalize(mix(g, n, 0.55)), CR = reflect(-V, cn); float cf = (0.045 + 0.955 * pow(1.0 - clamp(dot(cn, V), 0.0, 1.0), 5.0)) * coat * (1.0 - glass);
  c = c * (1.0 - cf) + shine(CR, max(0.09, uSoft)) * cf * so;
  // the goggles: a dome of tinted glass over a dark visor that glows low down (it breathes: uGlow), the lab lying on it
  if (glass > 0.0) {
    vec2 w = vU - g.xy * vec2(0.16, 0.20); float kk = length(w), lift = smoothstep(0.35, -0.85, w.y), rim = smoothstep(0.80, 0.93, length(vU)) * smoothstep(1.0, 0.95, length(vU));
    vec3 tl = lin(uTint), deep = mix(vec3(0.0012, 0.0065, 0.030), tl * 0.035, uTa), lo = mix(vec3(0.004, 0.075, 0.27), tl * 0.30, uTa), hi = mix(vec3(0.018, 0.30, 0.92), tl * 1.05, uTa);
    vec3 in_ = mix(lo * 0.55, hi * (1.0 + uGlow * 1.6), lift * lift); in_ = mix(in_, deep, smoothstep(0.35, 1.05, kk) * 0.92 + smoothstep(0.0, 0.95, w.y) * 0.30);
    in_ += hi * rim * (0.12 + 0.35 * lift);
    vec3 GR = reflect(-V, g); float f = 0.055 + 0.945 * pow(1.0 - gv, 5.0);
    c = mix(c, in_ * mix(0.12, 1.0, ao) + shine(GR, max(r, 0.05)) * (f + 0.035) * ao * ao, glass);
  }
  c += own;
  // the coloured lights on it. A surface gives them back in its own colour, a white suit all of it (added as they come, the winner's
  // gold turned a black suit gold and the Eureka film's green turned it green); right at its edge any surface is a mirror: a thin line of the light itself
  vec3 back = mix(min(col * 1.28, 1.0), vec3(1.0), glass);
  c += uRim * uRim * 1.5 * mix(back, vec3(1.0), pow(1.0 - gv, 3.0)) * pow(1.0 - gv, 2.4) * (1.0 - glass) * (0.15 + 0.85 * ao);
  c = c * pow(uLit, 1.7) + uKey * uKey * 1.5 * back * pow(max(dot(n, uKeyD), 0.0), 2.5) * (1.0 - 0.6 * glass) * (0.4 + 0.6 * ao);
  c *= 0.74; c = clamp(c * (2.51 * c + 0.03) / (c * (2.43 * c + 0.59) + 0.14), 0.0, 1.0);                                                          // as film takes it: the brightest parts ease off instead of burning out
  c = max(1.055 * pow(c, vec3(0.4167)) - 0.055, 0.0);
  float al = 1.0;
  /*LAST*/
  gl_FragColor = vec4(mix(c, vec3(1.0), uFlash), al);
}`;
  const KEYDIR = nrm([-0.55, 0.62, 0.56]), UNI = ['uB', 'uV', 'uPr', 'uQc', 'uQh', 'uCol', 'uNrm', 'uOrm', 'uEnv', 'uGlow', 'uTint', 'uTa', 'uRim', 'uFlash', 'uSuit', 'uSa', 'uFin', 'uLit', 'uKey', 'uKeyD', 'uSoft', 'uMo', 'uUp'], STILL = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
  const program = (gl, vs, fs) => {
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
  // a canvas to draw the robot on: WebGL 2 where there is one. Its edges are smoothed from samples kept inside each surface
  // (centroid, below); WebGL 1 takes some from just past it, which puts stray dots along a thin edge (the goggles' frame)
  const context = (cv, o) => { const q = {alpha: true, premultipliedAlpha: true, antialias: true, depth: true, ...o}; return cv.getContext('webgl2', q) || cv.getContext('webgl', q); };
  // the robot on a WebGL canvas of anyone's (the stage below, the home screen's HOMEBOT), its sheets size pixels a side:
  //   {begin(pr, vw): the camera (column-major 4x4s), figure({bones, glow, tint, suit, rim, flash, lit, key, keyDir, at, up}): one robot
  //   (at: where it is put, a 4x4; up -1: its mirror image in the floor, z = 0), end(), free(): its pictures and buffers let go, U: where the shader's uniforms are}
  // more: GLSL of a room's own, {decl, first, last, uni}: its uniforms (uni: their names), what goes before everything else, and what
  // is done to the finished colour c (as seen, 0..1) and its alpha al. There: g the surface's lean (view space), suit, glass and
  // metal what it is, ao how much light gets in, vW where it is (model units, as put)
  async function painter(gl, size = 1024, {alive = () => true, more = {}} = {}) {
    const FS1 = FS.replace('/*MORE*/', () => (more.decl || '') + '\nvarying vec3 vW;').replace('/*FIRST*/', () => more.first || '').replace('/*LAST*/', () => more.last || '');
    const me = await mesh(); if (!alive()) return null;
    const two = typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext;
    const pr = two ? program(gl, '#version 300 es\n#define attribute in\n#define varying centroid out\n' + VS, '#version 300 es\n#define varying centroid in\n#define texture2D texture\n#define gl_FragColor lfOut\n' + FS1.replace('precision highp float;', 'precision highp float; out vec4 lfOut;'))
      : program(gl, VS, (gl.getExtension('OES_standard_derivatives') ? '#extension GL_OES_standard_derivatives : enable\n' : '') + FS1), U = {}; for (const k of UNI.concat(more.uni || [])) U[k] = gl.getUniformLocation(pr, k);
    const vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, vb); gl.bufferData(gl.ARRAY_BUFFER, me.buf, gl.STATIC_DRAW);
    const ib = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(me.buf, me.off.idx, me.tris * 3), gl.STATIC_DRAW);
    const ATT = [['aP', 3, gl.SHORT, true, 'pos'], ['aN', 3, gl.SHORT, true, 'lean'], ['aU', 2, gl.BYTE, true, 'uv'], ['aT', 2, gl.UNSIGNED_SHORT, true, 'at'], ['aG', 3, gl.BYTE, true, 'tan'],
      ['aB', 4, gl.UNSIGNED_BYTE, false, 'bone'], ['aW', 4, gl.UNSIGNED_BYTE, true, 'w']].map(([name, ...a]) => [gl.getAttribLocation(pr, name), ...a]);
    const pics = await sheets(size); if (!alive()) { pics.free(); return null; }
    const an = gl.getExtension('EXT_texture_filter_anisotropic') || gl.getExtension('WEBKIT_EXT_texture_filter_anisotropic');
    const tex = ['col', 'nrm', 'orm', 'env'].map(k => {
      const t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
      gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, pics[k]);
      if (k !== 'env') { gl.generateMipmap(gl.TEXTURE_2D); if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(4, gl.getParameter(an.MAX_TEXTURE_MAX_ANISOTROPY_EXT))); }
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, k === 'env' ? gl.LINEAR : gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); return t;
    });
    gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.BROWSER_DEFAULT_WEBGL); pics.free();
    const c1 = (l, a, d) => gl.uniform3fv(l, a || d), Z = [0, 0, 0], W = [1, 1, 1];
    return {U,
      begin(proj, view) {
        gl.useProgram(pr); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK);
        gl.bindBuffer(gl.ARRAY_BUFFER, vb); for (const [l, sz, type, norm, key] of ATT) if (l >= 0) { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, sz, type, norm, 0, me.off[key]); }
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib);
        tex.forEach((t, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(U[['uCol', 'uNrm', 'uOrm', 'uEnv'][i]], i); }); gl.activeTexture(gl.TEXTURE0);
        gl.uniformMatrix4fv(U.uPr, false, proj); gl.uniformMatrix4fv(U.uV, false, view); gl.uniform3fv(U.uQc, M.q.c); gl.uniform3fv(U.uQh, M.q.h); gl.uniform1f(U.uSoft, 0);
      },
      figure(f) {
        gl.uniform4fv(U.uB, f.bones); gl.uniform1f(U.uGlow, f.glow || 0); c1(U.uTint, f.tint, Z); gl.uniform1f(U.uTa, f.tint ? 1 : 0); c1(U.uRim, f.rim, Z); gl.uniform1f(U.uFlash, f.flash || 0);
        gl.uniform1f(U.uLit, f.lit == null ? 1 : f.lit); c1(U.uKey, f.key, Z); c1(U.uKeyD, f.keyDir, KEYDIR); c1(U.uSuit, f.suit && f.suit.col, W); gl.uniform1f(U.uSa, f.suit ? 1 : 0); gl.uniform1f(U.uFin, f.suit ? f.suit.fin : 0);
        gl.uniformMatrix4fv(U.uMo, false, f.at || STILL); gl.uniform1f(U.uUp, f.up || 1);
        if (f.up < 0) gl.frontFace(gl.CW);
        gl.drawElements(gl.TRIANGLES, me.tris * 3, gl.UNSIGNED_SHORT, 0);
        if (f.up < 0) gl.frontFace(gl.CCW);
      },
      end() { for (const [l] of ATT) if (l >= 0) gl.disableVertexAttribArray(l); },
      free() { tex.forEach(t => gl.deleteTexture(t)); gl.deleteBuffer(vb); gl.deleteBuffer(ib); gl.deleteProgram(pr); }
    };
  }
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
    const gl = context(cv, {stencil: true});
    if (!gl) return null;
    let R = null, dead = false, err = null;
    const ready = painter(gl, 1024, {alive: () => !dead}).then(bot => {
      if (dead || !bot) return false;
      const prog = (vs, fs) => program(gl, vs, fs), flo = prog(FVS, FFS), msk = prog(MVS, MFS), gnd = prog(GVS, GFS);
      const FU = {}; for (const k of ['uV', 'uPr', 'uC', 'uR', 'uCol', 'uRing']) FU[k] = gl.getUniformLocation(flo, k);
      const GU = {}; for (const k of ['uV', 'uPr', 'uC', 'uR', 'uT', 'uA', 'uFade', 'uTint']) GU[k] = gl.getUniformLocation(gnd, k);
      const qb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, qb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const mb = gl.createBuffer(), fQ = gl.getAttribLocation(flo, 'aQ'), mQ = gl.getAttribLocation(msk, 'aQ'), gQ = gl.getAttribLocation(gnd, 'aQ');
      R = {bot, flo, msk, gnd, FU, GU, qb, mb, fQ, mQ, gQ, tex: new Map()};
      return true;
    }).catch(e => { err = e; console.warn(e.message || e); return false; });
    const off = () => { R.bot.end(); gl.disableVertexAttribArray(R.fQ); gl.disableVertexAttribArray(R.mQ); if (R.gQ >= 0) gl.disableVertexAttribArray(R.gQ); };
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
        for (const f of v.floor || []) quad(f.at[0], f.at[1], f.r, f.ry || f.r, f.col, f.ring || 0);
        for (const fg of v.figs) if (fg.shadow !== false) { const p = full(fg.pose); quad(p.x, p.y, 15 / (1 + p.z * 0.04), 10 / (1 + p.z * 0.04), [0, 0, 0, 0.42 / (1 + p.z * 0.06)]); }
        // the figures
        off(); gl.clear(gl.DEPTH_BUFFER_BIT);
        R.bot.begin(pr, vw);
        for (const fg of v.figs) { const p = full(fg.pose); R.bot.figure({bones: bones(p), glow: p.glow, tint: fg.tint, suit: fg.suit, rim: fg.rim, flash: fg.flash, lit: fg.lit, key: fg.key, keyDir: fg.keyDir}); }
      });
      gl.disable(gl.STENCIL_TEST);
      return true;
    }
    function destroy() {               // its pictures and pixels go now, while the context can still let them go: Safari never hands
      if (dead) return; dead = true;   // back the buffers of a lost one, and every match makes two of these
      try {
        if (R) { R.bot.free(); for (const t of R.tex.values()) gl.deleteTexture(t); for (const b of [R.qb, R.mb]) gl.deleteBuffer(b); for (const p of [R.flo, R.msk, R.gnd]) gl.deleteProgram(p); }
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
  return {ok, has, load, mesh, lite, sheets, painter, context, stage, pose: AN.sample, bones, joints, project, addMove, KIT: AN.KIT, has: id => CELEBRATIONS.some(c => c.id === id), hasMove: AN.has, dj: MV.dj, cheer: MV.cheer, act: MV.act, actLen: MV.actLen, blend: AN.mix, ACTS: MV.ACTS || [],
    headBone: RG.IX.head, rgb, orbit, look, persp, play, place, suit, FS, CELEBRATIONS, get MOVES() { return AN.list().map(c => c.id); }, DEF: RG.DEF, EASE: AN.EASE,
    pick: () => CELEBRATIONS[Math.floor(Math.random() * CELEBRATIONS.length)].id};
})();
