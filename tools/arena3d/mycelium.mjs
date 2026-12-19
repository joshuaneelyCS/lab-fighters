// The Foxfire Fungus's mycelium in the 3D arena (built into js/arena3d.js with arena3d.mjs). Whose ground is whose is the game's (js/mycelium.js): this only
// shows it, as living things, never as drawn lines:
//   the film   a thin mossy skin over the floor it holds, fine glowing threads all through it, its creeping edge lit in its side's colour
//   the roots  real round roots, one tree of them for each mushroom, branching out from its foot over the floor; light runs along them, outward as it
//              grows and back to the mushroom as it feeds
//   the vines  roots that climb what they have got hold of: a player's platform, the foot of anything wearing down in it
// The roots are one tree, grown once (tree()), that every mushroom shares, turned its own way. How much of it shows is read in the vertex shader from a map of the
// ground, 50 x 100 texels: a root is as thick as the ground under it has been held for a moment, so roots push out, and are cut, eaten and wither, with the ground.
//
// What the game gives each frame (LFArena3D.draw's frame.myc, or nothing):
//   {W, H: the arena; nx, ny, own: Uint8Array (1 yours, 2 theirs), mind: Int32Array or null (null: a duel's guest, told only whose ground it is), rev: changes
//    when the ground does; caps: [{id, own, x, y, size 0-1, fed 0-1, wet 0-1, seed}] its mushrooms; col: {1: [r, g, b], 2: ...} each side's colour;
//    vines: [{x, y, s: how far round it they climb (board units), z: how high, k: 0-1 how far up they have got, seed}]}
import {
  Mesh, Group, BufferGeometry, BufferAttribute, InstancedBufferGeometry, InstancedBufferAttribute, ShaderMaterial, DataTexture, RGBAFormat, UnsignedByteType,
  LinearFilter, LinearMipmapLinearFilter, RepeatWrapping, ClampToEdgeWrapping, CustomBlending, AddEquation, OneFactor, OneMinusSrcAlphaFactor, DynamicDrawUsage,
  Vector2, Vector3, Vector4, NoColorSpace
} from 'three';

const NX = 50, NY = 100, N = NX * NY, REACH = 620, MOST = 14, VINES = 28;
const rng = s => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };

// ---------------------------------------------------------------- the tree of roots, grown once
// Tips creep out from the middle, wander, and send out side roots wherever there is room for one; a tip that runs into another root joins it. So they fill the
// floor evenly, however far out, as mycelium does. Returns its roots: [{p: [x, y, r, way along it], ...}]
function tree(seed = 5) {
  const rnd = rng(seed), CELL = 8, near = new Map(), key = (x, y) => Math.floor(x / CELL) + ',' + Math.floor(y / CELL), roots = [];
  const put = (x, y, id) => { const k = key(x, y); if (!near.has(k)) near.set(k, []); near.get(k).push([x, y, id]); };
  const free = (x, y, d, id) => {     // nothing but itself within d
    const n = Math.ceil(d / CELL), cx = Math.floor(x / CELL), cy = Math.floor(y / CELL);
    for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) for (const q of near.get((cx + i) + ',' + (cy + j)) || []) if (q[2] !== id && (q[0] - x) ** 2 + (q[1] - y) ** 2 < d * d) return false;
    return true;
  };
  const tips = []; let ids = 0;
  const start = (x, y, a, r, way) => { const o = { id: ids++, x, y, a, r, way, p: [[x, y, r, way]], w: rnd() * 6.28, f: 0.03 + 0.03 * rnd(), side: rnd() < 0.5 ? 1 : -1, last: 0 }; roots.push(o); tips.push(o); return o; };
  for (let i = 0; i < 9; i++) { const a = (i + 0.5 * rnd()) / 9 * 6.2832; start(Math.cos(a) * 5, Math.sin(a) * 5, a, 2.5 + 0.8 * rnd(), 5); }
  const STEP = 8;
  while (tips.length) {
    tips.sort((a, b) => a.way - b.way); const o = tips.shift();
    const R = Math.hypot(o.x, o.y), out = Math.atan2(o.y, o.x); let turn = out - o.a; while (turn > Math.PI) turn -= 6.2832; while (turn < -Math.PI) turn += 6.2832;
    o.a += turn * 0.07 + 0.2 * Math.sin(o.way * o.f + o.w) + (rnd() - 0.5) * 0.28;
    const x = o.x + Math.cos(o.a) * STEP, y = o.y + Math.sin(o.a) * STEP; o.r = Math.max(0.62, o.r * (o.r > 1.5 ? 0.975 : 0.988));
    if (Math.hypot(x, y) > REACH) continue;
    const meets = o.p.length > 2 && !free(x, y, 4.2, o.id);
    o.x = x; o.y = y; o.way += STEP; o.p.push([x, y, o.r, o.way]); put(x, y, o.id);
    if (meets) { o.p[o.p.length - 1][2] *= 0.5; continue; }
    if (o.way - o.last > 10 && rnd() < 0.7) {
      for (const s of [o.side, -o.side]) {
        const b = o.a + s * (0.6 + 0.5 * rnd()), gap = 8.5 + 4 * rnd(); if (!free(o.x + Math.cos(b) * gap * 1.5, o.y + Math.sin(b) * gap * 1.5, gap, -1)) continue;
        o.side = -s; o.last = o.way; const c = start(o.x, o.y, b, Math.max(0.62, o.r * (0.6 + 0.2 * rnd())), o.way); c.last = o.way + 6; break;
      }
    }
    tips.push(o);
  }
  return roots;
}
function treeGeo() {                  // ...as a mesh: half round, its flat side on the floor, its pieces in order outward from the mushroom
  const C = [], S = [], P = [], segs = [];
  for (const o of tree()) {
    const p = o.p, n = p.length; if (n < 2) continue;
    const base = C.length / 2;
    for (let i = 0; i < n; i++) {
      const a = p[Math.max(0, i - 1)], b = p[Math.min(n - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1, tip = Math.min(1, (n - 1 - i) / 3 + 0.12);
      for (const l of [-1, 0, 1]) { C.push(p[i][0], p[i][1]); S.push(-dy / L, dx / L); P.push(l, p[i][2] * tip, p[i][3]); }
      if (i) { const v = base + i * 3, u = v - 3; segs.push([Math.hypot(p[i][0], p[i][1]), [u, u + 1, v, v, u + 1, v + 1, u + 1, u + 2, v + 1, v + 1, u + 2, v + 2]]); }
    }
  }
  segs.sort((a, b) => a[0] - b[0]);
  const ix = new Uint32Array(segs.length * 12); segs.forEach((s, i) => ix.set(s[1], i * 12));
  return { C: new BufferAttribute(new Float32Array(C), 2), S: new BufferAttribute(new Float32Array(S), 2), P: new BufferAttribute(new Float32Array(P), 3), ix: new BufferAttribute(ix, 1), far: segs.map(s => s[0]), n: C.length / 2 };
}
function vineGeo() {                  // roots climbing something round, 1 across its radius: from the floor outside it, up over its edge and round its middle (y: 0 the floor, 1 as high as they climb)
  const M = 5, K = 14, V = [], T = [], ix = [], rnd = rng(11);
  for (let i = 0; i < 11; i++) {
    const a0 = (i + 0.4 * rnd()) / 11 * 6.2832, curl = (rnd() < 0.5 ? -1 : 1) * (0.5 + 1.1 * rnd()), r1 = 0.42 + 0.35 * rnd(), top = i % 3 ? 0.35 + 0.3 * rnd() : 0.8 + 0.2 * rnd(), th = 0.062 + 0.04 * rnd(), pts = [];
    for (let k = 0; k <= K; k++) {
      const u = k / K, up = u < 0.28 ? 0 : (u - 0.28) / 0.72, a = a0 + curl * u * u + 0.14 * Math.sin(u * 9 + i), r = u < 0.28 ? 1.5 - 0.42 * u / 0.28 : 1.08 - (1.08 - r1) * Math.min(1, Math.max(0, (up - 0.18) / 0.5)) ** 0.8;
      const y = u < 0.28 ? 0.02 : 0.02 + top * (0.42 * Math.min(1, up / 0.22) + 0.58 * Math.max(0, (up - 0.35) / 0.65));
      pts.push(new Vector3(Math.cos(a) * r, y, Math.sin(a) * r));
    }
    const base = V.length / 3;
    for (let k = 0; k <= K; k++) for (let j = 0; j < M; j++) { V.push(pts[k].x, pts[k].y, pts[k].z); const q = j / M * 6.2832; T.push(Math.cos(q), Math.sin(q), th * (1 - 0.75 * k / K), k / K); }
    for (let k = 0; k < K; k++) for (let j = 0; j < M; j++) { const a = base + k * M + j, b = base + k * M + (j + 1) % M; ix.push(a, a + M, b, b, a + M, b + M); }
  }
  return { V: new BufferAttribute(new Float32Array(V), 3), T: new BufferAttribute(new Float32Array(T), 4), ix };
}
function threads() {                  // the film's own picture, repeating: r: a web of threads, g: slow unevenness, b: finer threads, a: where threads meet. Worked out once
  const S = 256, d = new Uint8Array(S * S * 4), rnd = rng(3), net = n => { const p = []; for (let i = 0; i < n * n; i++) p.push([(i % n + 0.1 + 0.8 * rnd()) / n, (Math.floor(i / n) + 0.1 + 0.8 * rnd()) / n]); return { n, p }; };
  const A = net(7), B = net(17), waves = Array.from({ length: 7 }, () => [Math.round(rnd() * 6 - 3), Math.round(rnd() * 6 - 3), rnd() * 6.28]);
  const edge = ({ n, p }, x, y) => {   // how near a point is to the line between its two nearest neighbours
    const cx = Math.floor(x * n), cy = Math.floor(y * n); let a = 9, b = 9, c = 9;
    for (let j = -1; j <= 1; j++) for (let i = -1; i <= 1; i++) { const u = cx + i, v = cy + j, q = p[((v + n) % n) * n + (u + n) % n], ox = q[0] + Math.floor(u / n), oy = q[1] + Math.floor(v / n), r = Math.hypot(ox - x, oy - y) * n; if (r < a) { c = b; b = a; a = r; } else if (r < b) { c = b; b = r; } else if (r < c) c = r; }
    return [b - a, c - a];
  };
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) {
    let u = x / S, v = y / S, g = 0; for (const [a, b, c] of waves) g += Math.sin(6.2832 * (a * u + b * v) + c); g = 0.5 + g / 9;
    u += 0.018 * Math.sin(6.2832 * 3 * v + 1) + 0.008 * Math.sin(6.2832 * 9 * v); v += 0.018 * Math.sin(6.2832 * 3 * u) + 0.008 * Math.sin(6.2832 * 8 * u + 2); u -= Math.floor(u); v -= Math.floor(v);
    const o = (y * S + x) * 4; const [e1, e3] = edge(A, u, v); d[o] = 255 * Math.exp(-((e1 / 0.10) ** 1.2)); d[o + 1] = 255 * Math.min(1, Math.max(0, g)); d[o + 2] = 255 * Math.exp(-((edge(B, u, v)[0] / 0.16) ** 1.2)); d[o + 3] = 255 * Math.exp(-((e3 / 0.11) ** 2));
  }
  const t = new DataTexture(d, S, S, RGBAFormat, UnsignedByteType); t.wrapS = t.wrapT = RepeatWrapping; t.magFilter = LinearFilter; t.minFilter = LinearMipmapLinearFilter; t.generateMipmaps = true; t.colorSpace = NoColorSpace; t.needsUpdate = true;
  return t;
}

const FILM_V = /* glsl */`varying vec2 vP; uniform vec2 uBoard;
void main() { vP = position.xy * uBoard; gl_Position = projectionMatrix * viewMatrix * vec4(vP.x, 0.03, vP.y, 1.0); }`;
const FILM_F = /* glsl */`uniform sampler2D uMap; uniform sampler2D uWeb; uniform vec2 uBoard; uniform vec3 uYou; uniform vec3 uThem; uniform float uTime;
varying vec2 vP;
void main() {
  vec4 w1 = texture2D(uWeb, vP / 112.0), w2 = texture2D(uWeb, vP.yx / 63.0 + 0.37);
  vec2 q = vP + (vec2(w1.g, w2.g) - 0.5) * 16.0;                       // its edge wanders: no cells to be seen
  vec2 m = texture2D(uMap, q / uBoard).rg * 2.0;
  for (int i = 0; i < 6; i++) { float n = float(i) * 1.0472 + 0.3; m += texture2D(uMap, (q + vec2(cos(n), sin(n)) * 13.0) / uBoard).rg; }
  m /= 8.0; float a = max(m.r, m.g);
  if (a < 0.015) discard;
  float core = smoothstep(0.22, 0.85, a), out1 = smoothstep(0.02, 0.45, a);   // thick in the middle; at its edge only threads, creeping out, thinner and thinner
  float web = smoothstep(0.80 - 0.62 * out1, 1.05 - 0.25 * out1, w1.r), fine = (w2.r * 0.55 + w1.b * 0.5) * core, knot = w1.a * out1;
  float breath = 0.80 + 0.20 * sin(uTime * 1.2 + w1.g * 11.0 + vP.y * 0.02), wink = 0.55 + 0.45 * sin(uTime * 2.3 + w2.g * 40.0);
  vec3 side = m.r >= m.g ? uYou : uThem;
  vec3 moss = mix(vec3(0.0, 0.165, 0.125), vec3(0.075, 0.400, 0.160), w2.g * 1.2 - 0.1);
  float veil = core * (0.58 + 0.16 * w1.g) + 0.25 * out1 * (1.0 - core);
  vec3 light = vec3(0.10, 0.74, 0.42) * (web * 0.34 + fine * 0.15) * breath + vec3(0.40, 1.0, 0.58) * knot * 0.62 * wink;
  float front = out1 * (1.0 - smoothstep(0.35, 0.95, a));
  light = light * (1.0 - 0.85 * front) + side * front * (0.14 + 0.80 * web);                           // the creeping edge in its side's colour: lit threads, and a soft glow off them
  gl_FragColor = vec4(moss * moss * veil + light, veil + 0.35 * front * web);
}`;
const GLOW = /* glsl */`
vec3 rootLight(vec3 n, float pulse, float young, vec3 side) {           // a root's own light: pale along its back, deeper at its sides, the pulse running through it
  float up = 0.5 + 0.5 * dot(normalize(n), normalize(vec3(-0.45, 0.85, 0.3)));
  vec3 c = mix(vec3(0.015, 0.36, 0.22), vec3(0.22, 0.92, 0.52), up * up);
  c = mix(c, mix(side, vec3(1.0), 0.35), young * 0.55);
  return c + vec3(0.62, 0.45, 0.5) * pulse;
}`;
const ROOT_V = /* glsl */`attribute vec2 aC; attribute vec2 aS; attribute vec3 aP;
uniform sampler2D uMap; uniform vec2 uBoard; uniform vec2 uAt; uniform vec2 uTurn; uniform float uPatch; uniform float uBig;
varying vec3 vN; varying float vWay; varying float vYoung;
vec2 turn(vec2 p) { return vec2(p.x * uTurn.x - p.y * uTurn.y, p.x * uTurn.y + p.y * uTurn.x); }
void main() {
  vec2 c = uAt + turn(aC), s = turn(aS), uv = c / uBoard;
  float v = 0.0;
  if (uv.x > 0.0 && uv.y > 0.0 && uv.x < 1.0 && uv.y < 1.0) {
    ivec2 at = ivec2(uv * vec2(${NX}.0, ${NY}.0)); vec4 q = texelFetch(uMap, at, 0);
    if (abs(q.a * 255.0 - uPatch) < 0.5) v = q.b * smoothstep(0.1, 0.6, texture2D(uMap, uv).b);
  }
  if (v < 0.03) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float r = aP.y * uBig * v;
  vN = vec3(s.x * aP.x, 1.0 - abs(aP.x) * 0.85, s.y * aP.x); vWay = aP.z; vYoung = 1.0 - smoothstep(0.35, 1.0, v);
  gl_Position = projectionMatrix * viewMatrix * vec4(c.x + s.x * aP.x * r, 0.04 + (1.0 - abs(aP.x)) * r * 1.1, c.y + s.y * aP.x * r, 1.0);
}`;
const ROOT_F = /* glsl */`uniform float uTime; uniform float uFed; uniform vec3 uSide;
varying vec3 vN; varying float vWay; varying float vYoung;
${GLOW}
void main() {
  float out1 = pow(0.5 + 0.5 * sin(vWay * 0.050 - uTime * 2.1), 14.0) * 0.5, in1 = pow(0.5 + 0.5 * sin(vWay * 0.062 + uTime * 7.0), 8.0);   // outward as it grows; fed, quick and bright, back to the mushroom
  gl_FragColor = vec4(rootLight(vN, mix(out1, in1, uFed), vYoung, uSide), 1.0);
}`;
const VINE_V = /* glsl */`attribute vec4 aT; attribute vec4 iA; attribute vec4 iB;
varying vec3 vN; varying float vWay;
void main() {                         // iA: where (x, z), how far round, how high; iB: how far up they have got, turned
  float k = iB.x * 1.15 - aT.w;
  if (k < 0.0) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float c = cos(iB.y), s = sin(iB.y); vec3 p = vec3(position.x * c - position.z * s, position.y, position.x * s + position.z * c);
  vec3 o = normalize(vec3(p.x, 0.0, p.z)), n = normalize(o * aT.x + vec3(0.0, 1.0, 0.0) * aT.y);
  float r = aT.z * iA.z * smoothstep(0.0, 0.12, k); vN = n; vWay = aT.w * 90.0;
  gl_Position = projectionMatrix * viewMatrix * vec4(iA.x + p.x * iA.z + n.x * r, p.y * iA.w + max(0.0, n.y) * r + 0.1, iA.y + p.z * iA.z + n.z * r, 1.0);
}`;
const VINE_F = /* glsl */`uniform float uTime; varying vec3 vN; varying float vWay;
${GLOW}
void main() { gl_FragColor = vec4(rootLight(vN, pow(0.5 + 0.5 * sin(vWay * 0.07 - uTime * 3.2), 10.0) * 0.55, 0.0, vec3(1.0)), 1.0); }`;

export function makeMycelium(R, scene, TIME) {
  const group = new Group(); group.name = 'mycelium'; scene.add(group);
  let built = false, film, vines, va, G0 = null, map = null, px = null, V = null, W2 = null, D = null, want = null, wantP = null, rev = null, busy = false, last = 0;
  const trees = [], gone = new Map();   // each patch's tree of roots, by its number in the map (1 up); mushrooms gone a moment ago: their roots are still dying back
  const U = { uMap: { value: null }, uWeb: { value: null }, uBoard: { value: new Vector2(400, 800) }, uTime: TIME, uYou: { value: new Vector3(0.95, 0.4, 0.06) }, uThem: { value: new Vector3(0.48, 0.3, 0.94) } };
  function build() {
    if (built) return; built = true;
    px = new Uint8Array(N * 4); V = new Float32Array(N * 2); W2 = new Float32Array(N); D = new Uint8Array(N); want = new Uint8Array(N); wantP = new Uint8Array(N);
    map = new DataTexture(px, NX, NY, RGBAFormat, UnsignedByteType); map.magFilter = map.minFilter = LinearFilter; map.wrapS = map.wrapT = ClampToEdgeWrapping; map.generateMipmaps = false; map.colorSpace = NoColorSpace; map.needsUpdate = true;
    U.uMap.value = map; U.uWeb.value = threads();
    const fg = new BufferGeometry(); fg.setAttribute('position', new BufferAttribute(new Float32Array([0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0]), 3)); fg.setIndex([0, 2, 1, 0, 3, 2]);
    film = new Mesh(fg, new ShaderMaterial({ uniforms: U, vertexShader: FILM_V, fragmentShader: FILM_F, transparent: true, depthWrite: false, blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, blendSrcAlpha: OneFactor, blendDstAlpha: OneMinusSrcAlphaFactor, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }));
    film.frustumCulled = false; film.renderOrder = -1.2; film.name = 'myc:film';   // (under the shadows on the floor, puddles and marks)
    G0 = treeGeo();
    for (let i = 0; i < MOST; i++) {
      const g = new BufferGeometry(); g.setAttribute('aC', G0.C); g.setAttribute('aS', G0.S); g.setAttribute('aP', G0.P); g.setIndex(G0.ix); g.setDrawRange(0, 0);
      const m = new Mesh(g, new ShaderMaterial({ uniforms: Object.assign({}, U, { uAt: { value: new Vector2() }, uTurn: { value: new Vector2(1, 0) }, uPatch: { value: i + 1 }, uBig: { value: 1 }, uFed: { value: 0 }, uSide: { value: new Vector3(1, 1, 1) } }), vertexShader: ROOT_V, fragmentShader: ROOT_F }));
      m.frustumCulled = false; m.visible = false; m.name = 'myc:roots'; group.add(m); trees.push({ m, id: null, far: 0, seen: 0 });
    }
    const v = vineGeo(), vg = new InstancedBufferGeometry(); vg.setAttribute('position', v.V); vg.setAttribute('aT', v.T); vg.setIndex(v.ix);
    va = ['iA', 'iB'].map(n => { const a = new InstancedBufferAttribute(new Float32Array(VINES * 4), 4); a.setUsage(DynamicDrawUsage); vg.setAttribute(n, a); return a; }); vg.instanceCount = 0;
    vines = new Mesh(vg, new ShaderMaterial({ uniforms: { uTime: TIME }, vertexShader: VINE_V, fragmentShader: VINE_F })); vines.frustumCulled = false; vines.visible = false; vines.name = 'myc:vines';
    group.add(film, vines); film.visible = false;
  }
  function patches(f) {               // each mushroom's number in the map, and which cell is whose patch
    const caps = f.caps.slice(0, MOST);
    for (const c of caps) { gone.delete(c.id); let t = trees.find(q => q.id === c.id) || trees.find(q => q.id == null) || null; if (!t) continue; if (t.id !== c.id) { t.id = c.id; t.far = 0; } t.cap = c; }
    const on = trees.filter(t => t.id != null), by = new Map(on.map((t, i) => [t.id, trees.indexOf(t) + 1])), far = new Map();
    for (let i = 0; i < N; i++) {
      const o = f.own[i]; want[i] = o; let p = 0;
      if (o) {
        p = f.mind ? by.get(f.mind[i]) || 0 : 0;
        if (!p) { let bd = 1e9; const x = (i % NX + 0.5) * f.W / NX, y = (Math.floor(i / NX) + 0.5) * f.H / NY; for (const t of on) if (t.cap.own === o) { const d = (t.cap.x - x) ** 2 + (t.cap.y - y) ** 2; if (d < bd) { bd = d; p = trees.indexOf(t) + 1; } } }   // (a guest isn't told whose patch, and a patch dying back may have no mushroom: the nearest one's)
        if (p) { const t = trees[p - 1], x = (i % NX + 0.5) * f.W / NX, y = (Math.floor(i / NX) + 0.5) * f.H / NY; far.set(p, Math.max(far.get(p) || 0, (t.cap.x - x) ** 2 + (t.cap.y - y) ** 2)); }
      }
      wantP[i] = p || D[i];
    }
    const live = new Set(caps.map(c => c.id));
    trees.forEach((t, i) => { if (t.id == null) return; const d = far.get(i + 1); if (d) t.far = Math.max(t.far, Math.sqrt(d) + 14); t.empty = !d && !live.has(t.id); });
  }
  function clear() { if (!built) return; V.fill(0); W2.fill(0); D.fill(0); px.fill(0); map.needsUpdate = true; for (const t of trees) { t.id = null; t.m.visible = false; } film.visible = vines.visible = false; rev = null; busy = false; }
  function draw(f, t) {
    const dt = Math.min(0.1, Math.max(0, t - last)); last = t;
    if (!f) { if (built && (film.visible || vines.visible)) clear(); return null; }
    build();
    U.uBoard.value.set(f.W, f.H); U.uYou.value.set(...f.col[1]); U.uThem.value.set(...f.col[2]);
    if (f.key !== map.key) { clear(); map.key = f.key; }   // another match's ground
    for (const c of f.caps) { const q = trees.find(o => o.id === c.id); if (q) q.cap = c; }
    const sig = f.rev + ':' + f.caps.map(c => c.id).join();
    if (sig !== rev) { patches(f); rev = sig; busy = true; }
    if (busy && dt > 0) {             // what shows eases after what is: ground taken comes up, ground lost goes quickly
      const up = dt * 1.7, dn = dt * 4.2; let more = false;
      for (let i = 0; i < N; i++) {
        const a = want[i] === 1 ? 1 : 0, b = want[i] === 2 ? 1 : 0, o = i * 4; let v = V[i * 2], w = V[i * 2 + 1], r = W2[i];
        v = a > v ? Math.min(1, v + up) : Math.max(a, v - dn); w = b > w ? Math.min(1, w + up) : Math.max(b, w - dn);
        if (D[i] !== wantP[i] && r > 0) r = Math.max(0, r - dn); else { D[i] = wantP[i]; r = want[i] ? Math.min(1, r + dt * 1.1) : Math.max(0, r - dn); }
        if (v !== a || w !== b || r !== (want[i] ? 1 : 0)) more = true;
        V[i * 2] = v; V[i * 2 + 1] = w; W2[i] = r; px[o] = v * 255; px[o + 1] = w * 255; px[o + 2] = r * 255; px[o + 3] = D[i];
      }
      map.needsUpdate = true; busy = more;
      if (!more) for (const q of trees) if (q.id != null && q.empty) { q.id = null; q.m.visible = false; }
    }
    let any = false;
    for (const q of trees) {
      const c = q.id != null && q.cap; q.m.visible = !!c; if (!c) continue; any = true;
      const u = q.m.material.uniforms; u.uAt.value.set(c.x, c.y); const a = c.seed * 2.4; u.uTurn.value.set(Math.cos(a), Math.sin(a)); u.uBig.value = 0.8 + 0.5 * (c.size || 0);
      u.uFed.value += ((c.fed || 0) - u.uFed.value) * Math.min(1, dt * 5); u.uSide.value.set(...f.col[c.own]);
      let lo = 0, hi = G0.far.length; while (lo < hi) { const m = lo + hi >> 1; if (G0.far[m] <= q.far) lo = m + 1; else hi = m; }
      q.m.geometry.setDrawRange(0, lo * 12);
    }
    film.visible = any || busy;
    const vs = (f.vines || []).slice(0, VINES), [A, B] = va.map(a => a.array);
    vs.forEach((q, i) => { A.set([q.x, q.y, q.s, q.z], i * 4); B.set([q.k, q.seed || 0, 0, 0], i * 4); });
    vines.geometry.instanceCount = vs.length; vines.visible = vs.length > 0;
    if (vs.length) for (const a of va) { a.clearUpdateRanges(); a.addUpdateRange(0, vs.length * 4); a.needsUpdate = true; }
    return { roots: trees.filter(q => q.m.visible).map(q => q.m.geometry.drawRange.count / 3), vines: vs.length, busy };
  }
  async function warm(eye, pass) {    // its shaders and its tree, made before a match
    build(); for (const o of group.children) o.visible = true;
    trees[0].m.geometry.setDrawRange(0, 12); vines.geometry.instanceCount = 1;
    try { R.initTexture(U.uWeb.value); R.initTexture(map); await R.compileAsync(group, eye, scene); if (pass) await pass(); } catch (e) {}
    trees[0].m.geometry.setDrawRange(0, 0); vines.geometry.instanceCount = 0; for (const o of group.children) o.visible = false;
  }
  return { draw, warm, group, get tris() { return G0 ? G0.far.length * 4 : 0; } };
}
