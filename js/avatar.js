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
//   LFAvatar.stage(canvas, {size}) a renderer in that canvas's place (its own canvas, .cv, has the place, id and classes: js/core/gl.js): {draw(scene), ready, cv, destroy()}; null without WebGL. size: its pixels, if they shouldn't follow the page
//   LFAvatar.pose(move, t)       a clip's pose t seconds in (LFAnim.sample)
//   LFAvatar.CELEBRATIONS        what a winner can do, [{id, name}]; yours is LFProgress.pro.cele
//   LFAvatar.suit(skinId)        a figure's suit for one of LF_CONFIG.skins: {col, fin}, or null for the robot's own white
//   LFAvatar.wear(skinId)        fetches what that skin needs beyond the robot itself (a promise; nothing for most): the Quantum Graffiti
//                                suit's own sheets, gear and spray. A figure wearing it without them is plain dark plastic until they are in
//   LFAvatar.burst(t), BURST     where that suit's wave of spray is t seconds after it was put on, and its timing; WAVE and SPRAY are its
//                                shaders, GEAR and DROPS how its points are laid out, for the 3D arena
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
// A scene: {views: [{rect, mask, cam: {eye, at, fov, roll}, under, floor, figs: [{pose, tint, suit, rim, flash, shadow}], solid, glass, over}]}, rect and
// mask in fractions of the canvas (x right, y down): the camera frames rect (its centre and height), mask (a polygon)
// clips the view. floor: [{at: [x, y], r, ry (its depth, if not round), col [r, g, b, a], ring, add (1: light, added to what is there, so the floor's grain shows through it)}], pools of light and shadows on it. under(o), over(o): a room
// of the caller's own drawn before the figures, and what flies about after them, on this same canvas (js/cine-room.js): o {pr, vw (the camera, column-major 4x4s), cam, W, H, mirror() (under only:
// draws the figures' mirror images in the floor)}. Model units: the robot is 50 tall, Z up, facing -Y; +X is its own left (your right, facing it).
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
  // a picture, ready to draw. (A phone short of memory may refuse to decode one ahead of time; once it has loaded it can be drawn all the same)
  const picture = src => new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => no(new Error('avatar: a picture')); im.src = src; }).then(im => im.decode().then(() => im, () => im));
  // the skin's sheets as pictures for the GPU, no bigger than they need to be there (size: 1024, 512): a robot across the
  // screen wants every pixel, one on its platform a quarter of them. Made anew for each canvas and let go once they are sent (free)
  async function sheets(size) {
    const out = {}, made = [];
    for (const [k, want] of [['col', size], ['nrm', size], ['orm', size], ['env', 0]]) {
      const im = await picture(SK[k]); out[k] = im;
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
  // ---------- the Quantum Graffiti suit (the Bad Pass's; made by tools/quantum_graffiti/ into js/bot-graffiti.js, fetched when one is worn) ----------
  // Not a colour over the robot's own sheets but sheets of its own: ripstop cloth, a hard shell of a helmet, rubber gloves and boots, spray
  // paint over the lot. And gear, a second mesh on the same joints with sheets of its own: steel armour on its forearms and shins, the boots'
  // soles. And spray: thousands of droplets, and puffs of mist, each the colour of the suit where it starts. Some are always on their way
  // up off it; every BURST.every seconds a wave runs up the whole of it, lifting the paint off as it comes, rolling it along and laying it down again
  const HEAD = RG.HEAD, v3 = a => 'vec3(' + a.map(x => (+x).toFixed(4)).join(', ') + ')';
  const BURST = {every: 4, first: 1.1, cross: 1.5, up: 0.15, hang: 0.40, back: 0.26};   // seconds: one wave this often, the first this long after it is put on; how long one takes from its boots to its crown, and what a drop does as it passes: up, rolling on it, back
  const WEAVE = 48;                    // how many times the cloth's square repeats over the sheets
  const WAVELEN = BURST.cross + 0.14 + BURST.up + BURST.hang + BURST.back;
  const burst = t => { const u = t < BURST.first ? -1 : (t - BURST.first) % BURST.every; return {t: u < WAVELEN ? u : -1, clock: t}; };      // t seconds after it was put on: {t: how far into a wave (-1: none), clock}
  // the points of the gear and of the spray, as they are packed. The spray's: where it starts (aP, aN), its colour, and its size, its luck,
  // whether it is a puff, whether it is one of those always rising (aS)
  const GEAR = [['aP', 3], ['aN', 3], ['aT', 2], ['aG', 3], ['aB', 4], ['aW', 4]], DROPS = [['aP', 3], ['aN', 3], ['aC', 3], ['aS', 4], ['aB', 4], ['aW', 4]];
  // the developer's suit glitching (uGl: x how hard, 0 not at all; y which slices of it, coarse or fine; z how far its colours split; w the
  // whole of it jolted sideways): which slice of it a height at rest is in, as a number 0-1 of its own
  const BAND = `float lfBand(float h, vec4 g) { float b = floor(h * (g.y > 0.5 ? 0.55 : 0.21) + g.y * 37.0); return fract(sin(b * 12.9898 + g.y * 78.233) * 43758.5453); }`;
  const WAVE = `
uniform float uT; uniform vec4 uGl;
${BAND}
float lfJump(float h, vec4 g) { if (g.x <= 0.0) return 0.0; float s = lfBand(h, g) * 2.0 - 1.0; return g.w + g.x * s * 3.8 * step(0.42, abs(s)); }      // how far that slice of it jumps sideways (its own units)
float lfFront(vec3 p) { return clamp(0.5 + dot(p - vec3(0.5, 0.0, 25.0), vec3(0.34, -0.10, 0.935)) * 0.0172 + 0.030 * sin(p.x * 0.42 + p.y * 0.3) + 0.016 * sin(p.z * 0.9 + p.x * 0.5), 0.0, 1.0); }      // when the wave comes by: 0 at one heel, 1 at the crown
float lfCrest(vec3 p) { return 0.5 + 0.5 * sin(6.2832 * (lfFront(p) * 5.0 - uT * 1.9)); }                                       // its own ripples, running on through it
float lfWave(vec3 p) { float t = uT - lfFront(p) * ${BURST.cross.toFixed(2)}; return smoothstep(0.0, 0.07, t) * (1.0 - smoothstep(0.07, 0.62, t)) * (0.45 + 0.55 * lfCrest(p)); }      // how brightly the paint it is passing under shines`;
  const SPRAY = {
    vs: `
attribute vec3 aC; attribute vec4 aS; uniform float uClock, uOut; varying vec4 vC; varying vec3 vS;
// p, n: the drop where it lies, on the posed suit; home: where that is at rest. -> where it is now, its size; vC: its colour and how much of it there is
float lfDrop(vec3 home, inout vec3 p, vec3 n) {
  float a = fract(aS.y * 7.31), b = fract(aS.y * 91.7), c = fract(aS.y * 413.3), size = aS.x, here = 0.0; vec3 side = vec3(sin(a * 6.2832), cos(a * 6.2832), 0.0);
  if (aS.w > 0.5) {                      // always on its way: off the suit, up, swaying, thinning out
    float k = fract(uClock / (3.2 + 2.4 * b) + aS.y * 17.0), up = mix(2.2, 7.5, c * c); here = smoothstep(0.0, 0.10, k) * (1.0 - smoothstep(0.45, 1.0, k));
    p += n * (0.25 + 1.5 * sqrt(k)) + vec3(0.0, 0.0, up * k * (0.35 + 0.65 * k)) + vec3(sin(k * 5.0 + a * 6.2832), cos(k * 4.0 + c * 6.2832), 0.0) * 0.75 * k; size *= aS.z > 0.5 ? 0.75 + 0.6 * k : 1.0 - 0.45 * k;
  } else {
    float t = uT - lfFront(home) * ${BURST.cross.toFixed(2)} - b * 0.14, up = clamp(t / ${BURST.up.toFixed(2)}, 0.0, 1.0), back = clamp((t - ${(BURST.up + BURST.hang).toFixed(2)}) / ${BURST.back.toFixed(2)}, 0.0, 1.0); if (uT < 0.0) up = 0.0;
    up = 1.0 - (1.0 - up) * (1.0 - up); back = 1.0 - back * back; float e = up * back, crest = lfCrest(home), on = clamp(t / ${(BURST.up + BURST.hang).toFixed(2)}, 0.0, 1.0); here = smoothstep(0.02, 0.30, e);
    p += (n * (0.30 + (0.3 + 3.4 * crest) * (0.55 + 0.45 * c) + 4.2 * pow(a, 7.0)) + vec3(0.30, -0.05, 0.95) * (1.0 + 1.9 * b) * on + side * 0.55 * on) * e + vec3(normalize(home.xy - vec2(${HEAD.c[0].toFixed(3)}, ${HEAD.c[1].toFixed(3)}) + 0.001), 0.0) * uOut * e * (0.45 + 0.55 * crest);      // it lies along the wave: high on its crests, low between, carried on the way it runs
    size *= (0.65 + 0.55 * crest) * (aS.z > 0.5 ? 0.6 + 0.6 * on : 1.0);
  }
  vC = vec4(mix(aC, vec3(1.0), 0.16 * here * (1.0 - aS.z)), here * (aS.z > 0.5 ? 0.80 : 1.0)); vS = vec3(aS.z, aS.y, 0.0); return size * step(0.004, here);
}`,
    fs: `precision highp float;
uniform vec2 uBl; varying vec4 vC; varying vec3 vS;   // uBl: how brightly the robot is lit, the flash of a hit; vS: a puff?, its luck, how big it is on screen (px)
float lfH(vec2 p) { p = fract(p * vec2(0.1031, 0.1030) + vS.y * 13.7); p += dot(p, p.yx + 33.33); return fract((p.x + p.y) * p.y); }
void main() {
  vec2 q = gl_PointCoord * 2.0 - 1.0; float r = length(q), a; vec3 c = vC.rgb;
  if (vS.x < 0.5) { a = 1.0 - smoothstep(1.0 - min(2.4 / vS.z, 0.6), 1.0, r); c *= 0.84 + 0.30 * clamp(0.5 - 0.5 * (q.x * 0.6 + q.y * 0.8), 0.0, 1.0); c += 0.5 * smoothstep(0.42, 0.10, length(q - vec2(-0.32, -0.36))) * smoothstep(5.0, 11.0, vS.z); }      // a wet drop
  else {                                 // a puff: what a can puts out, fine specks thick in the middle and thin at the edge (too small to see one by one: a haze of them)
    float m = 13.0, s = sin(vS.y * 40.0), k = cos(vS.y * 40.0); vec2 g = (mat2(k, s, -s, k) * q * 0.72 + 1.0) * m * 0.5, i = floor(g), f = fract(g); float h = lfH(i), w = mix(0.14, 0.46, pow(lfH(i + 17.0), 2.0)), thick = exp(-r * r * 2.6) * 1.15;
    float one = (1.0 - smoothstep(w * 0.72, w, length(f - 0.5 - (vec2(lfH(i + 5.0), lfH(i + 9.0)) - 0.5) * (1.0 - 2.0 * w)))) * step(h, thick); a = mix(thick * 0.26, one + thick * 0.07, smoothstep(1.3, 2.8, vS.z / m)) * (1.0 - smoothstep(0.86, 1.0, r));
  }
  a = clamp(a, 0.0, 1.0) * vC.a; gl_FragColor = vec4(mix(min(c, 1.0) * min(uBl.x, 1.0), vec3(1.0), uBl.y) * a, a);
}`};
  const VS = `
attribute vec3 aP; attribute vec3 aN; attribute vec2 aU; attribute vec2 aT; attribute vec3 aG;
uniform mat4 uV; uniform mat4 uPr; uniform mat4 uMo; uniform vec3 uQc; uniform vec3 uQh; uniform float uUp;
varying vec3 vN; varying vec3 vG; varying vec2 vT; varying vec2 vU; varying vec3 vP; varying vec4 vH; varying vec3 vW; varying float vK; varying vec3 vR; varying vec3 vRN;
${RG.SKIN}
${WAVE}
void main() {
  vec3 p = uQc + aP * uQh, n = aN; vK = lfWave(p); vR = p; vRN = n;
  lfSkin(p, n);
  vT = aT; vU = aU * 1.27;
  mat4 m = uV * uMo; vec4 w = uMo * vec4(p, 1.0); vW = w.xyz;
  vN = (m * vec4(n, 0.0)).xyz; vG = (m * vec4(lfAlong(aG), 0.0)).xyz;
  vP = (uV * w).xyz; vH = vec4((m * vec4(lfCarry(${RG.IX.head}, ${v3(HEAD.c)}), 1.0)).xyz, ${HEAD.r.toFixed(3)});
  w.z *= uUp; vec4 e = uV * w; e.x += lfJump(vR.z, uGl) * length(m[0].xyz); gl_Position = uPr * e;   // uUp -1: its mirror image in the floor, lit as it is
}`;
  const DVS = `attribute vec3 aP; attribute vec3 aN; uniform mat4 uV; uniform mat4 uPr; uniform mat4 uMo; uniform float uUp, uTall;
${RG.SKIN}
${WAVE}
${SPRAY.vs}
void main() {
  vec3 p = aP, n = aN; lfSkin(p, n); float size = lfDrop(aP, p, n); vec4 w = uMo * vec4(p, 1.0); w.z *= uUp; gl_Position = uPr * uV * w;
  vS.z = size * length(uMo[0].xyz) * uPr[1][1] * uTall / gl_Position.w; gl_PointSize = vS.z = size > 0.0 ? max(vS.z, 1.6) : 0.0; vec2 e = abs(gl_Position.xy / gl_Position.w); vC.a *= 1.0 - smoothstep(0.88, 1.0, max(e.x, e.y));      // (gone before its canvas ends)
  if (size <= 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}`;
  const HERE = (document.currentScript && document.currentScript.src || 'js/avatar.js').replace(/[^/]*$/, '');
  let sewn = null;
  function graffiti() {                // the suit's things, fetched once: {pics: {col, nrm, orm: its own sheets; gcol, gnrm, gorm: its gear's; fab: the cloth's weave}, gear: {n, buf, stride, idx}, spray: {n, buf, stride}: points as GEAR and DROPS lay them}
    return sewn || (sewn = (async () => {
      if (!window.LFGraffiti) await new Promise((res, rej) => { const s = document.createElement('script'); s.src = HERE + 'bot-graffiti.js?v=3'; s.onload = res; s.onerror = () => rej(new Error('avatar: no graffiti')); document.head.appendChild(s); });
      const G = window.LFGraffiti, pics = {}; await Promise.all(Object.keys(G.pics).map(async k => { pics[k] = await picture(G.pics[k]); }));
      const points = async (g, as) => {  // (packed one column after another, each in 16 bits)
        const b = await inflate(g.data), n = g.n, S = as.reduce((a, q) => a + q[1], 0), q = new Int16Array(b, 0, n * S), buf = new Float32Array(n * S);
        let o = 0; for (const [k, l] of as) { const z = g.scale[k] / 32767; for (let j = 0; j < l; j++, o++) for (let i = 0; i < n; i++) buf[i * S + o] = q[o * n + i] * z; }
        return {n, buf, stride: S, idx: g.idx ? new Uint16Array(b, n * S * 2, g.idx) : null};
      };
      return {pics, gear: await points(G.gear, GEAR), spray: await points(G.spray, DROPS)};
    })().catch(e => { sewn = null; throw e; }));
  }
  let marked = null;
  function subject() {                 // the Test Subject suit's two pictures, fetched once: {sub: its seams, how rough, how worn (laid out as the robot's own sheets); det: the cracks in its visor, its patch}
    return marked || (marked = (async () => {
      if (!window.LFSubject) await new Promise((res, rej) => { const s = document.createElement('script'); s.src = HERE + 'bot-subject.js?v=1'; s.onload = res; s.onerror = () => rej(new Error('avatar: no subject')); document.head.appendChild(s); });
      const pics = {}; await Promise.all(Object.keys(LFSubject.pics).map(async k => { pics[k] = await picture(LFSubject.pics[k]); })); return pics;
    })().catch(e => { marked = null; throw e; }));
  }
  const smaller = (im, want) => { if (want >= im.width) return im; const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = c.height = want; g.imageSmoothingQuality = 'high'; g.drawImage(im, 0, 0, want, want); return c; };      // a sheet no bigger than it will be seen
  const wear = id => { const s = suit(id); return s && has && s.fin === FIN.graffiti ? graffiti().then(() => true) : s && has && s.fin === FIN.subject ? subject().then(() => true) : Promise.resolve(true); };
  const calm = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)');
  // what a figure's suit is doing: f.wear (seconds since it was put on) if it says, or since its painter first drew it (theirs, the one with
  // a colour on its goggles, out of step with yours); f.still, or reduced motion: at rest
  // The developer's suit (finish 'dev', the game's maker's alone: LF_CONFIG.skins): a hologram of the robot. Light and nothing else: a
  // clear shell that gives back only a glassy sheen of the room, lit from inside, brightest where you look along it (its edges), its
  // seams and panels picked out, fine lines across it rolling up, and it flickers as projected light does. Through it, its far side.
  // Over it, the lines of a grid laid through the robot where it stands at rest, as an editor shows a model; data runs up them, and every
  // DEV.every seconds a sheet of light scans it from its boots to its crown, leaving the lines it has passed brighter for a moment. And
  // it glitches (glitch(), at random, now and then hard): slices of it jump sideways, some go, some blow out, its colours split at its
  // edges. Whoever draws it draws it over what is behind it (the painter, the arena: see-through). Nothing of its own to fetch
  const v3c = h => 'vec3(' + [1, 3, 5].map(i => (parseInt(h.slice(i, i + 2), 16) / 255).toFixed(4)).join(', ') + ')';
  const DEV = {every: 5, first: 0.8, cross: 1.4, grid: 2.4, line: 0.065, lo: '#7b3dff', hi: '#19e3ff', data: '#ff3ca8', eye: '#ff2a96', slot: 1.4, often: 0.8, big: 0.18};
  DEV.look = `
      float far = gl_FrontFacing ? 0.0 : 1.0, fz = 1.0 - abs(dot(n, V)), rim_ = fz * fz, h = vR.z, mt = metal;      // (far: its far side, seen through it)
      float cloth = smoothstep(0.29, 0.34, r) * suit;
      col = vec3(0.0); metal = 0.0; r = mix(0.07, 0.30, cloth); coat = (1.0 - cloth) * (1.0 - far); hS = 1.0 - far;      // clear: only a sheen on it, its shell's like glass
      vec2 tilt = nr.xy * 2.0 - 1.0; float fine = smoothstep(0.16, 0.5, length(tilt));      // (its seams and panels, where its normal sheet leans hard)
      vec3 gq = vR / ${DEV.grid.toFixed(2)}, ax = abs(normalize(vRN)), wt = 1.0 - smoothstep(0.62, 0.93, ax);      // (a line only where the surface crosses it: along a face that turns its way it would smear)
      float lx = lfLine(gq.x, ${DEV.line.toFixed(3)}) * wt.x, ly = lfLine(gq.y, ${DEV.line.toFixed(3)}) * wt.y, lz = lfLine(gq.z, ${DEV.line.toFixed(3)}) * wt.z, grid = max(max(lx, ly), lz);
      float halo = max(max(lfLine(gq.x, 0.30) * wt.x, lfLine(gq.y, 0.30) * wt.y), lfLine(gq.z, 0.30) * wt.z);      // (the soft light round each line, as neon has)
      float run = max(lx * pow(fract(gq.z * 0.22 - uClock * 0.45 + lfHash(floor(gq.x + 0.5) + 7.0)), 14.0), ly * pow(fract(gq.z * 0.22 - uClock * 0.45 + lfHash(floor(gq.y + 0.5) + 31.0)), 14.0));      // data running up the upright lines, each at its own place
      // the scan: a ring of light from its boots to its crown; the lines it has passed blaze and cool, those ahead of it wait dimmer
      float on = step(0.0, uT), at = uT / ${DEV.cross.toFixed(2)} * 62.0 - 6.0, d = h - at, band = on * exp(-d * d / 2.4), past = on * smoothstep(0.5, -1.0, d) * exp(max(-d, 0.0) * -0.09);
      vec3 hue = mix(lin(${v3c(DEV.lo)}), lin(${v3c(DEV.hi)}), smoothstep(6.0, 48.0, h)), hot = mix(lin(${v3c(DEV.hi)}), vec3(1.0), 0.45);
      // fine lines across it, rolling up, and a brighter swell climbing it now and then
      float sl = lfLine(h * 1.15 - uClock * 0.55, 0.42), swell = pow(0.5 + 0.5 * sin(h * 0.19 - uClock * 2.1), 10.0);
      float body = (0.035 + 1.5 * rim_ + 0.30 * fine + 0.26 * swell) * (1.0 - 0.62 * sl) * (0.35 + 0.65 * ao), lit_ = 1.0 - 0.65 * glass;      // (lit_: its lines fainter over its goggles, so its eyes read)
      own = hue * (body + (grid * (1.05 + 1.6 * past - 0.35 * on * step(0.0, d)) + halo * 0.12) * lit_ + mt * 0.14) + lin(${v3c(DEV.data)}) * run * 2.6 + hot * band * (1.25 + 3.4 * grid) + hue * past * 0.14;
      hA = (0.08 + 0.62 * pow(fz, 1.6) + 0.22 * fine + 0.25 * mt) * (1.0 - 0.55 * sl) + 0.75 * grid * lit_ + 0.7 * band;      // how much of what is behind it it hides
      if (uGl.x > 0.0) {                  // glitching: slices of it gone, slices blown out
        float k = lfBand(h, uGl), gone = step(0.80, k) * step(0.25, uGl.x), blown = step(k, 0.11) * uGl.x;
        own = own * (1.0 - 0.85 * gone) * (1.0 + 0.35 * uGl.x) + mix(lin(${v3c(DEV.data)}), vec3(1.0), 0.3) * blown * (0.35 + rim_);
        hA = hA * (1.0 - 0.8 * gone) + 0.25 * blown;
      }
      own += (vec3(1.0, 0.06, 0.30) * max(-g.x, 0.0) + vec3(0.08, 0.50, 1.0) * max(g.x, 0.0)) * pow(fz, 1.4) * uGl.z * 2.2;      // its colours split at its edges, red one way and blue the other
      hF = (0.93 + 0.07 * fract(sin(floor(uClock * 22.0) * 91.17) * 437.58)) * mix(1.0, 0.38, far); hA *= mix(1.0, 0.34, far); hB = far;      // (its flicker; its far side fainter)`;
  DEV.eye = v3c(DEV.eye);
  // The Test Subject suit (finish 'subject', the testers' own: LF_CONFIG.skins): a black hazmat suit that came through the early experiments.
  // The robot's own sheets with one more over them (js/bot-subject.js, made by tools/test_subject/suit.py, fetched when one is worn): its
  // seams glow green and light the cloth beside them, and a surge climbs them from its boots to its crown every few seconds, never quite
  // evenly; it is scuffed and scorched; its visor has been hit once, and each shard mirrors the room its own way; and on its chest is its
  // patch. The visor and the patch are laid on from where each point is at rest. VISOR, PATCH, REACH: as the tool has them
  const SUBJECT = {col: '#54ff1f', reach: 1.2, line: 0.115, every: 3.4, speed: 30, visor: {c: [0.0867, -7.2594, 39.9432], x: [0.9886, 0.0209, 0.1493], y: [-0.1507, 0.1099, 0.9825], half: 8.6}, patch: {c: [3.75, -3.6, 24.2], x: [0.955, 0.296, 0.02], y: [-0.07, 0.17, 0.983], half: 1.75}};
  SUBJECT.look = `
      vec3 sb = texture2D(uFab, vT).rgb, neon = lin(${v3c(SUBJECT.col)}); float cloth = suit * (1.0 - glass), d = (1.0 - sb.r) * ${SUBJECT.reach.toFixed(2)};
      float scuff = max(sb.b * 2.0 - 1.0, 0.0), burnt = max(1.0 - sb.b * 2.0, 0.0);
      col = mix(col, w * s * (1.0 - 0.45 * burnt) + 0.05 * scuff, cloth); r = mix(r, clamp(sb.g + 0.22 * burnt + 0.12 * scuff, 0.05, 1.0), cloth); coat = mix(coat, smoothstep(0.42, 0.34, sb.g) * (1.0 - burnt) * 0.8, cloth);
      col = mix(col, vec3(0.055, 0.060, 0.062), (1.0 - suit) * (1.0 - glass));      // (its visor's frame: gunmetal)
      // its patch, sewn on: a thread's height of its own
      vec3 at = vR - ${v3(SUBJECT.patch.c)}; vec2 pq = vec2(dot(at, ${v3(SUBJECT.patch.x)}), dot(at, ${v3(SUBJECT.patch.y)})) / ${SUBJECT.patch.half.toFixed(3)};
      vec2 ed = abs(pq) - vec2(0.812, 0.437); float out_ = length(max(ed, 0.0)) + min(max(ed.x, ed.y), 0.0) - 0.1875, soft = uPx > 0.0 ? uPx * 0.6 : clamp(lfWide(out_), 0.004, 0.2), on = smoothstep(soft, -soft, out_) * step(vRN.y, -0.2) * cloth;
      vec3 px = texture2D(uDet, vec2(0.5 + 0.4 * clamp(pq.x, -1.0, 1.0), 0.75 - 0.4 * clamp(pq.y, -0.62, 0.62))).rgb;
      ao *= 1.0 - 0.55 * (1.0 - on) * smoothstep(0.11, 0.0, out_) * step(vRN.y, -0.2);
      col = mix(col, lin(px), on); r = mix(r, 0.82, on); coat *= 1.0 - on;
      // its seams: a line of light let into the cloth, a dark lip either side, and its light on what is next to it
      float px_ = uPx > 0.0 ? uPx : clamp(0.5 * (lfWide(vR.x) + lfWide(vR.y) + lfWide(vR.z)), 0.001, 0.3), hw = max(${SUBJECT.line.toFixed(3)}, px_ * 1.1), core = smoothstep(hw + px_, hw - px_, d) * min(1.0, ${SUBJECT.line.toFixed(3)} / hw + 0.45) * cloth * (1.0 - on), lip = smoothstep(0.34, 0.16, d) * cloth * (1.0 - on);
      float k0 = floor((uClock - vR.z / ${SUBJECT.speed.toFixed(1)}) / ${SUBJECT.every.toFixed(1)}), sg = (uClock - vR.z / ${SUBJECT.speed.toFixed(1)}) - k0 * ${SUBJECT.every.toFixed(1)}, surge = step(0.0, k0) * smoothstep(0.0, 0.10, sg) * exp(-2.6 * sg) * (0.7 + 0.5 * lfHash(k0 + 3.0));
      float beat = 0.80 + 0.07 * sin(uClock * 2.3) + 2.6 * surge;
      col = mix(col, vec3(0.004), lip * 0.85); coat *= 1.0 - lip;
      own = (neon * core * 1.7 + mix(neon, vec3(1.0), 0.75) * core * smoothstep(hw * 0.8, 0.0, d) * 0.9) * beat + neon * cloth * (0.35 + 0.65 * ao) * beat * (0.30 * exp(-d * 5.5) + 0.05 * exp(-d * 1.8)) * smoothstep(0.0, 0.35, sb.r) * (1.0 - core) * (1.0 - 0.6 * on);`;
  // its visor (glass): what its own light, the room and the shards make of it. in_: what is behind the glass; c: all of it
  SUBJECT.glass = `
    vec3 va = vR - ${v3(SUBJECT.visor.c)}; vec2 vq = vec2(dot(va, ${v3(SUBJECT.visor.x)}), dot(va, ${v3(SUBJECT.visor.y)})) / ${SUBJECT.visor.half.toFixed(2)};
    vec3 cr = texture2D(uDet, vec2(0.5 + 0.499 * clamp(vq.x, -1.0, 1.0), 0.25 - 0.5 * clamp(vq.y, -0.49, 0.49))).rgb; float line = smoothstep(0.02, 0.45, cr.b) * (1.0 - smoothstep(0.55, 0.9, cr.b)), gone = smoothstep(0.55, 0.9, cr.b); vec2 tip = (cr.rg * 2.0 - 1.0);`;
  const subT = t => ({t: -1, clock: t});
  // where its scan is t seconds after it was put on: {t: how far into one (-1: none), clock}
  // its glitches, t seconds after it was put on: [how hard (0: none), which slices, how far its colours split, how far the whole of it jolts
  // (its own units)]. Time runs in slots of DEV.slot seconds; in some (DEV.often) it glitches once, at a random moment, for a blink or
  // (DEV.big of them) a stutter of nearly half a second, its slices new 30 times a second and now and then a beat with none
  const NONE = [0, 0, 0, 0], hash = n => { const x = Math.sin(n * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
  const glitch = t => {
    if (!(t > 0)) return NONE;
    const k = Math.floor(t / DEV.slot), u = t - k * DEV.slot;
    if (hash(k) > DEV.often) return NONE;
    const big = hash(k + 0.37) < DEV.big, len = big ? 0.44 : 0.06 + 0.15 * hash(k + 0.71), at = 0.2 + (DEV.slot - len - 0.4) * hash(k + 0.13);
    if (u < at || u > at + len) return NONE;
    const f = Math.floor((u - at) * 30), e = hash(k * 7.13 + f * 0.61);
    if (big && e < 0.18) return NONE;
    const a = (big ? 0.75 + 0.25 * e : 0.4 + 0.4 * hash(k + 0.29)) * (f === 0 ? 1 : 0.55 + 0.45 * e);
    return [a, hash(k * 3.31 + f * 1.73), a * (big ? 1 : 0.55), (hash(k + f * 0.93) - 0.5) * a * (big ? 2.4 : 0.8)];
  };
  const scan = t => { const u = t < DEV.first ? -1 : (t - DEV.first) % DEV.every; return {t: u < DEV.cross + 0.3 ? u : -1, clock: t, g: glitch(t)}; };
  const scanning = (f, since) => scan(f.still || calm && calm.matches ? 0 : f.wear != null ? f.wear : performance.now() / 1000 - since - (f.tint ? 1.3 : 0));
  const beating = (f, since) => subT(f.still || calm && calm.matches ? 0 : f.wear != null ? f.wear : performance.now() / 1000 - since + (f.tint ? 1.3 : 0));      // the Test Subject's: {t: -1, clock}
  const wearing = (f, since) => burst(f.still || calm && calm.matches ? 0 : f.wear != null ? f.wear : performance.now() / 1000 - since - (f.tint ? 1.7 : 0));

  // The robot's look, on every screen and in the 3D arena. Its skin's sheets say what each bit of it is (see tools/robot_skin.py); the
  // light is the lab round it (uEnv), as sharp or as soft as each surface is rough, a window high on the left that the helmet
  // throws a soft shadow from, and a clear coat over the painted parts.
  //   uSuit, uSa, uFin  the suit's colour (LF_CONFIG.skins; uSa 0 leaves it white) and its finish: 0 plastic (paint and coated
  //                     cloth in that colour), 1 metal, 2 glow (lit from inside at its edges, breathing with uGlow), 3 shimmer
  //                     (metal whose colour turns with the surface), 4 graffiti (above: its sheets stand in for the robot's own, uFab is
  //                     its cloth's weave, vK how brightly the wave is passing). The goggles' frame stays silver
  //                     5 the developer's, 6 the Test Subject's (above: SUBJECT; uFab is its seams, uDet its cracks and its patch; uPx how big
  //                     a pixel is on it, for the arena, whose robots are too small to measure that on: their triangles are finer than its pixels. 0: measured)
  //   uTint, uTa        a player's colour for the goggles; uGlow how brightly the goggles breathe
  //   uRim, uKey, uKeyD coloured light round its edge; a coloured light from uKeyD (the winner's gold); uLit how brightly it is
  //                     lit (the loser's is under 1); uFlash white as it is hit; uSoft blurs its shine when it is small
  const E = SK ? SK.meta.env : {w: 1, h: 1, levels: []}, at = i => { const [, x, y, s] = E.levels[i] || [0, 0, 0, 1]; return `vec4(${[(x + 1) / E.w, (y + 1) / E.h, (s - 2) / E.w, (s - 2) / E.h].map(q => q.toFixed(7)).join(', ')})`; };
  // the room it is lit by, for anything drawn with it (js/cine-props.js): uEnv its picture, envAt(way, ENV_ALL) the light from all round there, shine(way, how rough) what it mirrors
  const SHINE = `vec3 lin(vec3 c) { return c * (c * (c * 0.305306011 + 0.682171111) + 0.012522878); }
#define ENV_ALL ${at(4)}
vec3 envAt(vec3 d, vec4 r) {
  d /= abs(d.x) + abs(d.y) + abs(d.z); float t = max(-d.z, 0.0);
  vec2 q = d.xy + vec2(d.x >= 0.0 ? t : -t, d.y >= 0.0 ? t : -t); vec3 c = texture2D(uEnv, r.xy + (q * 0.5 + 0.5) * r.zw).rgb; return c * c * ${(SK ? SK.meta.envMax : 1).toFixed(1)};
}
vec3 shine(vec3 d, float r) {
  if (r < 0.22) return mix(envAt(d, ${at(0)}), envAt(d, ${at(1)}), clamp((r - 0.07) / 0.15, 0.0, 1.0));
  if (r < 0.42) return mix(envAt(d, ${at(1)}), envAt(d, ${at(2)}), (r - 0.22) / 0.20);
  return mix(envAt(d, ${at(2)}), envAt(d, ${at(3)}), clamp((r - 0.42) / 0.28, 0.0, 1.0));
}
`;
  const FS = `
precision highp float;
uniform sampler2D uCol; uniform sampler2D uNrm; uniform sampler2D uOrm; uniform sampler2D uEnv;
uniform float uGlow; uniform vec3 uTint; uniform float uTa; uniform vec3 uRim; uniform float uFlash;
uniform vec3 uSuit; uniform float uSa; uniform float uFin; uniform float uLit; uniform vec3 uKey; uniform vec3 uKeyD; uniform float uSoft;
uniform sampler2D uFab; uniform sampler2D uDet; uniform float uPx; uniform float uT; uniform float uClock; uniform vec4 uGl;
varying vec3 vN; varying vec3 vG; varying vec2 vT; varying vec2 vU; varying vec3 vP; varying vec4 vH; varying float vK; varying vec3 vR; varying vec3 vRN;
${SHINE}const vec3 SUN = vec3(-0.5846, 0.6600, 0.4714);
// the developer's suit: a line every unit of x, w of a unit wide; how much of this pixel it covers, the same however small it is drawn (far off, a faint haze of it)
float lfLine(float x, float w) {
  float g = 1.0 - abs(fract(x) * 2.0 - 1.0);
#if defined(GL_OES_standard_derivatives) || __VERSION__ >= 300
  float dx = max(fwidth(x), 1e-5), dw = clamp(w, dx, 0.5), aa = dx * 1.5;
  return mix((1.0 - smoothstep(dw - aa, dw + aa, g)) * clamp(w / dw, 0.0, 1.0), w, clamp(dx * 2.0 - 1.0, 0.0, 1.0));
#else
  return 1.0 - smoothstep(w * 0.5, w * 1.5, g);
#endif
}
float lfWide(float x) {               // how much x changes from one pixel to the next
#if defined(GL_OES_standard_derivatives) || __VERSION__ >= 300
  return fwidth(x);
#else
  return 0.03;
#endif
}
float lfHash(float n) { return fract(sin(n * 12.9898) * 43758.5453); }
${BAND}
/*MORE*/
void main() {
  /*FIRST*/
  vec3 g = normalize(vN), V = normalize(-vP), t = normalize(vG - g * dot(vG, g));
  vec3 col = lin(texture2D(uCol, vT).rgb), nr = texture2D(uNrm, vT).rgb, orm = texture2D(uOrm, vT).rgb;
  vec2 q = nr.xy * 2.0 - 1.0; vec3 n = normalize(t * q.x + cross(g, t) * ${(SK ? SK.meta.hand : 1).toFixed(1)} * q.y + g * sqrt(max(1.0 - dot(q, q), 0.05)));
  float glass = smoothstep(0.35, 0.65, orm.b), suit = smoothstep(0.66, 0.90, nr.b), metal = 1.0 - smoothstep(0.12, 0.38, nr.b);
  float ao = orm.r, r = clamp(orm.g, 0.05, 1.0), nv = clamp(dot(n, V), 0.02, 1.0), gv = clamp(dot(g, V), 0.02, 1.0), edge = pow(1.0 - gv, 2.0);
  // the suit's own colour and finish
  vec3 own = vec3(0.0); float coat = smoothstep(0.50, 0.30, r) * (1.0 - metal), hA = 1.0, hS = 1.0, hF = 1.0, hB = 0.0;      // (h*: the developer's hologram: how much it hides, its sheen, its light, its far side)
  if (uSa > 0.5) {
    vec3 s = lin(uSuit), w = col * 1.28;
    if (uFin > 2.5 && uFin < 3.5) { vec3 hue = 0.5 + 0.5 * cos(6.2832 * (g.x * 0.32 - g.y * 0.22 + edge * 0.5 + vec3(0.0, 0.33, 0.67))); s = mix(s, hue * hue, 0.45) * 1.25; }
    if (uFin < 3.5) col = mix(col, w * s, suit);
    if (uFin > 5.5) {                  // the Test Subject's: SUBJECT.look
      ${SUBJECT.look}
    }
    else if (uFin > 4.5) {                  // the developer's: DEV_LOOK below
      ${DEV.look}
    }
    else if (uFin > 3.5) {                  // graffiti: every part of it as its own sheets have it. Where they say cloth, its weave; where they say paint, colour that all but glows, and does as the wave goes by
      float ink = clamp(orm.b * 4.0, 0.0, 1.0) * (1.0 - glass); vec3 th = texture2D(uFab, vT * ${WEAVE.toFixed(1)}).rgb; vec2 lean = (th.rg * 2.0 - 1.0) * suit * (1.0 - 0.5 * ink);
      n = normalize(n + (t * lean.x + cross(g, t) * ${(SK ? SK.meta.hand : 1).toFixed(1)} * lean.y) * 0.9); nv = clamp(dot(n, V), 0.02, 1.0); col *= mix(1.0, 0.62 + 0.86 * th.b, suit * (1.0 - 0.45 * ink));
      own = col * ink * (0.16 + 1.5 * vK) * (0.35 + 0.65 * ao);
    }
    else if (uFin > 2.5 || (uFin > 0.5 && uFin < 1.5)) { metal = max(metal, suit * 0.92); r = mix(r, 0.16 + r * 0.42, suit); }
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
  c += sp * (1.0 - glass) * hS;
  vec3 cn = normalize(mix(g, n, 0.55)), CR = reflect(-V, cn); float cf = (0.045 + 0.955 * pow(1.0 - clamp(dot(cn, V), 0.0, 1.0), 5.0)) * coat * (1.0 - glass);
  c = c * (1.0 - cf) + shine(CR, max(0.09, uSoft)) * cf * so;
  // the goggles: a dome of tinted glass over a dark visor that glows low down (it breathes: uGlow), the lab lying on it
  if (glass > 0.0) {
    vec2 w = vU - g.xy * vec2(0.16, 0.20); float kk = length(w), lift = smoothstep(0.35, -0.85, w.y), rim = smoothstep(0.80, 0.93, length(vU)) * smoothstep(1.0, 0.95, length(vU));
    bool sub = uFin > 5.5; float ta = uTa; vec3 tl = lin(uTint); if (uFin > 4.5 && uTa < 0.5) { tl = sub ? lin(${v3c(SUBJECT.col)}) * 0.55 : lin(${DEV.eye}); ta = 1.0; }
    vec3 deep = mix(vec3(0.0012, 0.0065, 0.030), tl * 0.035, ta), lo = mix(vec3(0.004, 0.075, 0.27), tl * 0.30, ta), hi = mix(vec3(0.018, 0.30, 0.92), tl * 1.05, ta);
    vec3 in_ = mix(lo * 0.55, hi * (1.0 + uGlow * 1.6), lift * lift); in_ = mix(in_, deep, smoothstep(0.35, 1.05, kk) * 0.92 + smoothstep(0.0, 0.95, w.y) * 0.30);
    in_ += hi * rim * (0.12 + 0.35 * lift);
    if (uFin > 4.5 && !sub) in_ *= 0.78 + 0.32 * smoothstep(-0.4, 0.9, sin(vU.y * 70.0 + uClock * 5.0));      // (the developer's: a screen, its lines rolling)
    vec3 gg = g;
    if (sub) {                         // cracked: each shard leaning its own way, light caught in the cracks, and the dark behind the piece that is gone
      ${SUBJECT.glass}
      gg = normalize(g + (t * tip.x + cross(g, t) * tip.y) * 0.55); in_ *= 0.42 * (1.0 + 0.7 * (tip.x + tip.y)); in_ = mix(in_, hi * 0.10 * lift, gone);
      in_ = mix(in_, hi * 0.75 + vec3(0.42), line * (0.55 + 0.45 * lift));
    }
    vec3 GR = reflect(-V, gg); float f = 0.055 + 0.945 * pow(1.0 - gv, 5.0);
    c = mix(c, in_ * mix(0.12, 1.0, ao) + shine(GR, max(r, 0.05)) * (f + 0.035) * ao * ao, glass);
  }
  if (uFin > 3.5 && uFin < 4.5) c = mix(c, vec3(0.75 * dot(c, vec3(0.30, 0.59, 0.11))), step(orm.g, 0.13));      // (the graffiti suit's goggles are the only thing on it that smooth: black glass, and what lies on it without its colour)
  c += own; c *= hF;
  // the coloured lights on it. A surface gives them back in its own colour, a white suit all of it (added as they come, the winner's
  // gold turned a black suit gold and the Eureka film's green turned it green); right at its edge any surface is a mirror: a thin line of the light itself
  vec3 back = mix(min(col * 1.28, 1.0), vec3(1.0), glass);
  c += uRim * uRim * 1.5 * mix(back, vec3(1.0), pow(1.0 - gv, 3.0)) * pow(1.0 - gv, 2.4) * (1.0 - glass) * (0.15 + 0.85 * ao) * hS;
  c = c * pow(uLit, 1.7) + uKey * uKey * 1.5 * back * pow(max(dot(n, uKeyD), 0.0), 2.5) * (1.0 - 0.6 * glass) * (0.4 + 0.6 * ao);
  c *= 0.74; c = clamp(c * (2.51 * c + 0.03) / (c * (2.43 * c + 0.59) + 0.14), 0.0, 1.0);                                                          // as film takes it: the brightest parts ease off instead of burning out
  c = max(1.055 * pow(c, vec3(0.4167)) - 0.055, 0.0);
  float al = 1.0;
  /*LAST*/
  vec3 o_ = mix(c, vec3(1.0), uFlash);
  if (uFin > 4.5 && uFin < 5.5 && uSa > 0.5) al = clamp(max(mix(hA, 0.96 * mix(1.0, 0.34, hB), glass) + uFlash * 0.5, max(o_.r, max(o_.g, o_.b))), 0.0, 1.0);      // the hologram: as much of what is behind it hidden as there is of it (premultiplied: drawn over it)
  gl_FragColor = vec4(o_, al);
}`;
  const KEYDIR = nrm([-0.55, 0.62, 0.56]), UNI = ['uB', 'uV', 'uPr', 'uQc', 'uQh', 'uCol', 'uNrm', 'uOrm', 'uEnv', 'uGlow', 'uTint', 'uTa', 'uRim', 'uFlash', 'uSuit', 'uSa', 'uFin', 'uLit', 'uKey', 'uKeyD', 'uSoft', 'uMo', 'uUp', 'uFab', 'uDet', 'uT', 'uClock', 'uGl'], STILL = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1], UNIT = 8;   // UNIT: where the graffiti suit's weave is bound, clear of a room's own pictures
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
  // the same for either WebGL, a varying taken inside each surface
  const both = (gl, vs, fs) => typeof WebGL2RenderingContext !== 'undefined' && gl instanceof WebGL2RenderingContext ? program(gl, '#version 300 es\n#define attribute in\n#define varying centroid out\n' + vs, '#version 300 es\n#define varying centroid in\n#define texture2D texture\n#define gl_FragColor lfOut\n' + fs.replace('precision highp float;', 'precision highp float; out vec4 lfOut;'))
    : program(gl, vs, (gl.getExtension('OES_standard_derivatives') ? '#extension GL_OES_standard_derivatives : enable\n' : '') + fs);
  // a canvas to draw the robot on: WebGL 2 where there is one. Its edges are smoothed from samples kept inside each surface
  // (centroid, below); WebGL 1 takes some from just past it, which puts stray dots along a thin edge (the goggles' frame)
  const context = (cv, o) => { const q = {alpha: true, premultipliedAlpha: true, antialias: true, depth: true, ...o}; return cv.getContext('webgl2', q) || cv.getContext('webgl', q); };
  // the robot on a WebGL canvas of anyone's (the stage below, the home screen's HOMEBOT), its sheets size pixels a side:
  //   {begin(pr, vw): the camera (column-major 4x4s), figure({bones, glow, tint, suit, rim, flash, lit, key, keyDir, at, up}): one robot
  //   (at: where it is put, a 4x4; up -1: its mirror image in the floor, z = 0), end(), free(): its pictures and buffers let go, U: where the shader's uniforms are}
  // more: GLSL of a room's own, {decl, first, last, uni}: its uniforms (uni: their names), what goes before everything else, and what
  // is done to the finished colour c (as seen, 0..1) and its alpha al. There: g the surface's lean (view space), suit, glass and
  // metal what it is, ao how much light gets in, vW where it is (model units, as put)
  async function painter(gl, size = 1024, {alive = () => true, more = {}, blend = false} = {}) {      // blend: robots are drawn there with blending on (ONE, ONE_MINUS_SRC_ALPHA), and it stays so; or off, and off it stays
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
    const points = () => { gl.bindBuffer(gl.ARRAY_BUFFER, vb); for (const [l, sz, type, norm, key] of ATT) if (l >= 0) { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, sz, type, norm, 0, me.off[key]); } gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ib); };
    // the graffiti suit's own sheets and its gear, made when a figure first wears it
    let Y = null, asked = null, freed = false, since = 0, cam = null, tall = 0; const born = performance.now() / 1000;
    const dress = () => asked || (asked = sew().catch(e => { asked = null; throw e; }));
    async function sew() {
      const w = await graffiti(); if (freed || !alive() || gl.isContextLost()) return;
      if (gl.bindVertexArray) gl.bindVertexArray(null);
      const dp = two ? program(gl, '#version 300 es\n#define attribute in\n#define varying out\n' + DVS, '#version 300 es\n#define varying in\n#define gl_FragColor lfOut\n' + SPRAY.fs.replace('precision highp float;', 'precision highp float; out vec4 lfOut;')) : program(gl, DVS, SPRAY.fs), u = {}, t = {};
      for (const k of ['uB', 'uV', 'uPr', 'uMo', 'uUp', 'uT', 'uClock', 'uOut', 'uTall', 'uBl']) u[k] = gl.getUniformLocation(dp, k);
      const sent = (m, as, p) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, m.buf, gl.STATIC_DRAW); let o = 0; return {b, n: m.n, stride: m.stride * 4, at: as.map(([k, n]) => { const r = [gl.getAttribLocation(p, k), n, o * 4]; o += n; return r; }).filter(a => a[0] >= 0)}; };
      // (how tall a picture it draws in, for the size of a drop: told by whoever sets it, as asking the GPU each frame holds Safari up)
      tall = gl.getParameter(gl.VIEWPORT)[3]; const vp = gl.viewport; gl.viewport = function (x, y, w, h) { tall = h; vp.call(gl, x, y, w, h); };
      const G = sent(w.gear, GEAR, pr), D = sent(w.spray, DROPS, dp), i = gl.createBuffer(); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, i); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, w.gear.idx, gl.STATIC_DRAW);
      for (const [k, im] of Object.entries(w.pics)) {
        const c = k === 'fab' ? im : smaller(im, im.width * size / 1024);
        const wrap = k === 'fab' ? gl.REPEAT : gl.CLAMP_TO_EDGE; t[k] = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t[k]); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, c); gl.generateMipmap(gl.TEXTURE_2D); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.BROWSER_DEFAULT_WEBGL); if (c !== im) c.width = c.height = 0;
        if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(k === 'fab' ? 8 : 4, gl.getParameter(an.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, wrap); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, wrap);
      }
      since = performance.now() / 1000; Y = {G, D, i, dp, u, t, n: w.gear.idx.length};
    }
    // the Test Subject's two, made when a figure first wears it
    let Q = null, called = null;
    const mark = () => called || (called = subject().then(p => {
      if (freed || !alive() || gl.isContextLost()) return; const t = {};
      for (const [k, im] of Object.entries(p)) {
        t[k] = gl.createTexture(); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, t[k]); gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false); gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.NONE);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, im); gl.generateMipmap(gl.TEXTURE_2D); gl.pixelStorei(gl.UNPACK_COLORSPACE_CONVERSION_WEBGL, gl.BROWSER_DEFAULT_WEBGL);
        if (an) gl.texParameterf(gl.TEXTURE_2D, an.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(4, gl.getParameter(an.MAX_TEXTURE_MAX_ANISOTROPY_EXT)));
        gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      }
      Q = t;
    }).catch(e => { called = null; throw e; }));
    const bind = l => { l.forEach((t, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); }); gl.activeTexture(gl.TEXTURE0); };
    const laid = (g, on) => { gl.bindBuffer(gl.ARRAY_BUFFER, g.b); for (const [l, n, o] of g.at) if (on) { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, n, gl.FLOAT, false, g.stride, o); } else gl.disableVertexAttribArray(l); };
    function gear(f, B) {              // over the figure just drawn, in the same light and pose, and the spray in the air round it. Everything is left as it was
      for (const [l] of ATT) if (l >= 0) gl.disableVertexAttribArray(l); if (ATT[2][0] >= 0) gl.vertexAttrib4f(ATT[2][0], 0, 0, 0, 0);
      laid(Y.G, true); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, Y.i); bind([Y.t.gcol, Y.t.gnrm, Y.t.gorm]); gl.drawElements(gl.TRIANGLES, Y.n, gl.UNSIGNED_SHORT, 0); laid(Y.G, false); if (f.bare) return points();      // (bare: nothing in the air round it, as while it is being painted)
      const u = Y.u;
      gl.useProgram(Y.dp); laid(Y.D, true); gl.uniform4fv(u.uB, f.bones); gl.uniformMatrix4fv(u.uPr, false, cam[0]); gl.uniformMatrix4fv(u.uV, false, cam[1]); gl.uniformMatrix4fv(u.uMo, false, f.at || STILL); gl.uniform1f(u.uUp, f.up || 1); gl.uniform1f(u.uT, B.t); gl.uniform1f(u.uClock, B.clock); gl.uniform1f(u.uOut, 0); gl.uniform1f(u.uTall, tall); gl.uniform2f(u.uBl, f.lit == null ? 1 : f.lit, f.flash || 0);
      gl.depthMask(false); gl.enable(gl.BLEND); if (more.solid) gl.blendFuncSeparate(gl.ONE, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE); else gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
      gl.drawArrays(gl.POINTS, 0, Y.D.n); gl.depthMask(true); if (!blend) gl.disable(gl.BLEND); laid(Y.D, false); gl.useProgram(pr); points();
    }
    return {U, env: tex[3],
      begin(proj, view) {
        cam = [proj, view];
        gl.useProgram(pr); gl.enable(gl.DEPTH_TEST); gl.depthFunc(gl.LEQUAL); gl.enable(gl.CULL_FACE); gl.cullFace(gl.BACK);
        points();
        tex.forEach((t, i) => { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(U[['uCol', 'uNrm', 'uOrm', 'uEnv'][i]], i); }); gl.activeTexture(gl.TEXTURE0);
        gl.uniformMatrix4fv(U.uPr, false, proj); gl.uniformMatrix4fv(U.uV, false, view); gl.uniform3fv(U.uQc, M.q.c); gl.uniform3fv(U.uQh, M.q.h); gl.uniform1f(U.uSoft, 0);
      },
      figure(f) {
        gl.uniform4fv(U.uB, f.bones); gl.uniform1f(U.uGlow, f.glow || 0); c1(U.uTint, f.tint, Z); gl.uniform1f(U.uTa, f.tint ? 1 : 0); c1(U.uRim, f.rim, Z); gl.uniform1f(U.uFlash, f.flash || 0);
        gl.uniform1f(U.uLit, f.lit == null ? 1 : f.lit); c1(U.uKey, f.key, Z); c1(U.uKeyD, f.keyDir, KEYDIR); c1(U.uSuit, f.suit && f.suit.col, W); gl.uniform1f(U.uSa, f.suit ? 1 : 0); gl.uniform1f(U.uFin, f.suit ? f.suit.fin : 0);
        gl.uniformMatrix4fv(U.uMo, false, f.at || STILL); gl.uniform1f(U.uUp, f.up || 1);
        let own = f.suit && f.suit.fin === FIN.graffiti, B = null;
        const holo = f.suit && f.suit.fin === FIN.dev, D = holo ? scanning(f, born) : null; gl.uniform4fv(U.uGl, D ? D.g : NONE);
        if (D) { gl.uniform1f(U.uT, D.t); gl.uniform1f(U.uClock, D.clock); }
        if (own) {
          if (!Y && !asked) dress().catch(e => { asked = Promise.resolve(); console.warn(e.message || e); });
          if (Y) { B = wearing(f, since); gl.uniform1f(U.uT, B.t); gl.activeTexture(gl.TEXTURE0 + UNIT); gl.bindTexture(gl.TEXTURE_2D, Y.t.fab); gl.uniform1i(U.uFab, UNIT); bind([Y.t.col, Y.t.nrm, Y.t.orm]); } else { own = false; gl.uniform1f(U.uFin, 0); }      // (until its things are here: a plain one in its colour)
        }
        if (f.suit && f.suit.fin === FIN.subject) {
          if (!Q && !called) mark().catch(e => { called = Promise.resolve(); console.warn(e.message || e); });
          if (Q) { const S = beating(f, born); gl.uniform1f(U.uT, S.t); gl.uniform1f(U.uClock, S.clock); [['uFab', Q.sub], ['uDet', Q.det]].forEach(([k, t], i) => { gl.activeTexture(gl.TEXTURE0 + UNIT + i); gl.bindTexture(gl.TEXTURE_2D, t); gl.uniform1i(U[k], UNIT + i); }); gl.activeTexture(gl.TEXTURE0); } else gl.uniform1f(U.uFin, 0);      // (until they are here: plain black)
        }
        if (f.up < 0) gl.frontFace(gl.CW);
        if (holo) {                    // the hologram, over what is behind it: its far side, then the near side's depth, then the near side (only its nearest).
          // Where alpha is how much a room blooms (more.solid), over that room (up 1) it leaves it as it was; on its own (a mirror image, a portrait) alpha is how much of it there is
          gl.enable(gl.BLEND); if (more.solid && f.up > 0) gl.blendFuncSeparate(gl.ONE, gl.ONE_MINUS_SRC_ALPHA, gl.ZERO, gl.ONE); else gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
          gl.depthMask(false); gl.cullFace(gl.FRONT); gl.drawElements(gl.TRIANGLES, me.tris * 3, gl.UNSIGNED_SHORT, 0);
          gl.colorMask(false, false, false, false); gl.depthMask(true); gl.cullFace(gl.BACK); gl.drawElements(gl.TRIANGLES, me.tris * 3, gl.UNSIGNED_SHORT, 0);
          gl.colorMask(true, true, true, true); gl.depthMask(false); gl.drawElements(gl.TRIANGLES, me.tris * 3, gl.UNSIGNED_SHORT, 0);
          gl.depthMask(true); if (!blend) gl.disable(gl.BLEND);
        } else gl.drawElements(gl.TRIANGLES, me.tris * 3, gl.UNSIGNED_SHORT, 0);
        if (own) { gear(f, B); bind(tex.slice(0, 3)); }
        if (f.up < 0) gl.frontFace(gl.CCW);
      },
      end() { for (const [l] of ATT) if (l >= 0) gl.disableVertexAttribArray(l); },
      dressed: s => s && s.fin === FIN.graffiti ? dress() : s && s.fin === FIN.subject ? mark() : Promise.resolve(),   // (what that suit needs, ready to draw: ahead of its first picture, or one taken once)
      free() { freed = true; if (Q) { Object.values(Q).forEach(t => gl.deleteTexture(t)); Q = null; } if (Y) { Object.values(Y.t).forEach(t => gl.deleteTexture(t)); for (const b of [Y.G.b, Y.D.b, Y.i]) gl.deleteBuffer(b); gl.deleteProgram(Y.dp); Y = null; } tex.forEach(t => gl.deleteTexture(t)); gl.deleteBuffer(vb); gl.deleteBuffer(ib); gl.deleteProgram(pr); }
    };
  }
  // the floor: a pool of light (or a soft shadow) on z = 0, centre uC, radii uR
  const FVS = 'attribute vec2 aQ; uniform mat4 uV; uniform mat4 uPr; uniform vec3 uC; uniform vec2 uR; varying vec2 vT; void main() { vT = aQ; gl_Position = uPr * uV * vec4(uC.xy + aQ * uR, uC.z, 1.0); }';
  const FFS = 'precision mediump float; uniform vec4 uCol; uniform float uRing, uAdd; varying vec2 vT; void main() { float d = length(vT); float a = uCol.a * pow(max(1.0 - d, 0.0), 1.6) + uRing * exp(-pow((d - 0.78) / 0.035, 2.0)); a = clamp(a, 0.0, 1.0); gl_FragColor = vec4(uCol.rgb * a, a * (1.0 - uAdd)); }';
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

  function stage(cv, o = {}) {
    if (!ok) return null;
    const got = LFGL.take('stage', {alpha: true, premultipliedAlpha: true, antialias: true, depth: true, stencil: true}, cv);   // (the stages' one canvas, in cv's place: js/core/gl.js)
    if (!got) return null;
    const gl = got.gl; cv = got.cv;
    let R = null, dead = false, err = null, turn = 0, seen = null;
    const build = () => { const me = ++turn, here = () => !dead && me === turn && !gl.isContextLost(); return painter(gl, 1024, {blend: true, alive: here}).then(bot => {
      if (!here() || !bot) return false;
      const prog = (vs, fs) => program(gl, vs, fs), flo = prog(FVS, FFS), msk = prog(MVS, MFS);
      const FU = {}; for (const k of ['uV', 'uPr', 'uC', 'uR', 'uCol', 'uRing', 'uAdd']) FU[k] = gl.getUniformLocation(flo, k);
      const qb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, qb); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
      const mb = gl.createBuffer(), fQ = gl.getAttribLocation(flo, 'aQ'), mQ = gl.getAttribLocation(msk, 'aQ');
      R = {bot, flo, msk, FU, qb, mb, fQ, mQ};
      return true;
    }).catch(e => { err = e; console.warn(e.message || e); return false; }); };
    const ready = build();
    // the phone took the graphics back (the app left for a while): the robots are made again once it gives them, and stand where they stood. They used to stay gone
    cv.addEventListener('webglcontextlost', e => { if (dead) return; e.preventDefault(); turn++; R = null; });
    cv.addEventListener('webglcontextrestored', () => { if (!dead) build().then(ok => { if (ok && seen) draw(seen); }); });
    const off = () => { R.bot.end(); gl.disableVertexAttribArray(R.fQ); gl.disableVertexAttribArray(R.mQ); };
    function size() {                  // the canvas's pixels follow its size on screen (up to 2x), or are o.size's [w, h] (one that grows and shrinks as it moves)
      if (o.size) { const [w, h] = o.size; if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } return o.size; }
      const r = cv.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1, 2, Math.sqrt(2.4e6 / Math.max(1, r.width * r.height)));   // (an iPad's big screen: no more pixels than it can keep)
      const w = Math.max(1, Math.round(r.width * dpr)), h = Math.max(1, Math.round(r.height * dpr));
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      return [w, h];
    }
    function draw(scene) {
      seen = scene; if (!R || dead || gl.isContextLost()) return false;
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
        const draw1 = (fg, up) => { const p = full(fg.pose); R.bot.figure({bones: bones(p), glow: p.glow, tint: fg.tint, suit: fg.suit, rim: fg.rim, flash: fg.flash, lit: fg.lit, key: fg.key, keyDir: fg.keyDir, wear: fg.wear, still: fg.still, up}); };
        if (v.under) {
          off(); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE);
          v.under({pr, vw, cam: c, W, H, mirror() { gl.clear(gl.DEPTH_BUFFER_BIT); if (v.solid) v.solid({pr, vw, up: -1}); R.bot.begin(pr, vw); for (const fg of v.figs) draw1(fg, -1); R.bot.end(); if (v.glass) v.glass({pr, vw, up: -1}); }});
        }
        // the floor first (no depth): pools of light, then each figure's shadow
        off(); gl.useProgram(R.flo); gl.disable(gl.DEPTH_TEST); gl.disable(gl.CULL_FACE);
        gl.uniformMatrix4fv(R.FU.uPr, false, pr); gl.uniformMatrix4fv(R.FU.uV, false, vw);
        gl.bindBuffer(gl.ARRAY_BUFFER, R.qb); gl.enableVertexAttribArray(R.fQ); gl.vertexAttribPointer(R.fQ, 2, gl.FLOAT, false, 0, 0);
        const quad = (cx, cy, rx, ry, col, ring = 0, add = 0) => {
          gl.uniform3f(R.FU.uC, cx, cy, 0.02); gl.uniform2f(R.FU.uR, rx, ry); gl.uniform4fv(R.FU.uCol, col); gl.uniform1f(R.FU.uRing, ring); gl.uniform1f(R.FU.uAdd, add);
          gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4);
        };
        for (const f of v.floor || []) quad(f.at[0], f.at[1], f.r, f.ry || f.r, f.col, f.ring || 0, f.add || 0);
        for (const fg of v.figs) if (fg.shadow !== false) {   // a soft one under its body, and a close, dark one under each boot: they let go as it leaves the floor
          const p = full(fg.pose), J = joints(p);
          if (fg.suit && fg.suit.fin === FIN.dev) { quad(p.x, p.y, 17 / (1 + p.z * 0.04), 12 / (1 + p.z * 0.04), [0.30, 0.40, 1.0, 0.34 / (1 + p.z * 0.06)], 0, 1); continue; }      // (a hologram casts none: a faint pool of its own light)
          quad(p.x, p.y, 16 / (1 + p.z * 0.04), 11 / (1 + p.z * 0.04), [0, 0, 0, 0.36 / (1 + p.z * 0.06)]);
          for (const b of [J.footL, J.footR]) { const z = Math.max(0, b[2] - BOOT), k = 1 / (1 + z * 0.22); quad(b[0], b[1], 9.5 * (1 + z * 0.06), 8.5 * (1 + z * 0.06), [0, 0, 0, 0.6 * k * k]); }
        }
        // the figures
        off(); gl.clear(gl.DEPTH_BUFFER_BIT); if (v.solid) v.solid({pr, vw, up: 1});
        R.bot.begin(pr, vw);
        for (const fg of v.figs) draw1(fg, 1);
        if (v.glass) { off(); v.glass({pr, vw, up: 1}); }
        if (v.over) { off(); v.over({pr, vw, cam: c, W, H}); }
      });
      gl.disable(gl.STENCIL_TEST);
      return true;
    }
    function destroy() {               // its pictures and pixels go now, and its canvas waits for the next stage
      if (dead) return; dead = true;
      try { if (R) R.bot.free(); } catch (e) {}
      R = null; LFGL.give(cv);
    }
    return {ready, draw, destroy, size, cv, get error() { return err; }, get live() { return !!R && !dead; }, get env() { return R && R.bot.env; }, gl};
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
  const FIN = {plastic: 0, metal: 1, glow: 2, shimmer: 3, graffiti: 4, dev: 5, subject: 6};
  function suit(id) {
    const S = (window.LF_CONFIG && LF_CONFIG.skins) || [], i = S.findIndex(s => s.id === id);
    return i > 0 ? {col: rgb(S[i].col) || [1, 1, 1], fin: FIN[S[i].finish] || 0} : null;
  }
  // where a posed robot's parts are, in model units: the middle of its helmet, its chest, its pelvis, each glove, each boot,
  // and the root (the floor under its middle). For cameras that follow it and effects that come off it (js/cine.js)
  const joints = p => RG.parts(RG.solve(p)), BOOT = joints(AN.sample('rest', 0)).footL[2];   // (BOOT: how high a boot's middle is when it stands)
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
    headBone: RG.IX.head, rgb, orbit, look, persp, play, place, suit, FS, SHINE, program: both, wear, graffiti, subject, beating, SUBJECT, burst, smaller, wearing, scan, scanning, glitch, DEV, FIN, BURST, WAVELEN, GEAR, DROPS, WAVE, SPRAY, WEAVE, CELEBRATIONS, get MOVES() { return AN.list().map(c => c.id); }, DEF: RG.DEF, EASE: AN.EASE,
    pick: () => CELEBRATIONS[Math.floor(Math.random() * CELEBRATIONS.length)].id};
})();
