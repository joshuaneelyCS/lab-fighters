// The Plasma Wall, as in the owner's picture of it (2027-01-01: "Here is the laser wall. I want you to make that the card, and then also... create the asset in game. Make it look really nice, kind of like the card"):
// two dark steel towers, each with a chrome ring on top, two bands of cyan light round it, orange trim and a lit foot, and between them lines of violet lightning, one over the other, that wander, cross, fork and
// strike sparks where they meet the steel. Set close to another of its side's, arcs run from tower to tower across the gap (the owner, the same day: "instead of it combining into one... just arcs connecting the two
// walls"): those are the same lightning with no towers of its own. Nothing here is a picture: each line is worked out afresh every frame along its path, so it can be any length, at any slant.
//
// t (index.html's softs3d): x, y (its middle on the board), pose: {t: its clock (s), seed, path: [[x, y], ...] from the middle of one tower to the middle of the other (any number of points), posts: [[x, y, up 0-1,
// -1 or 1: which end of the wall it is], ...] the towers, lean: how far all of it leans back for each unit it is high, arc: only an arc between two walls, k: its health 0-1, up: 0-1 how far it has struck across, out: 0-1 how far it has gone out, flash: 0-1 just hit}
import { Group, Mesh, BufferGeometry, BufferAttribute, DynamicDrawUsage, ShaderMaterial, MeshStandardMaterial, MeshBasicMaterial, CylinderGeometry, RingGeometry, LatheGeometry, ShapeGeometry, Shape, Vector2, CustomBlending, OneFactor, OneMinusSrcAlphaFactor, AddEquation, DoubleSide, Color, SRGBColorSpace } from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), lerp = (a, b, k) => a + (b - a) * k, srgb = h => new Color().setStyle(h, SRGBColorSpace);
const rnd = n => { const v = Math.sin(n * 127.1 + 311.7) * 43758.5453; return v - Math.floor(v); };
const noise = (x, s) => { const i = Math.floor(x), f = x - i, k = f * f * (3 - 2 * f); return lerp(rnd(i + s * 57), rnd(i + 1 + s * 57), k) * 2 - 1; };   // smooth, -1 to 1
const jag = (x, s) => { const i = Math.floor(x), f = x - i; return lerp(rnd(i + s * 57), rnd(i + 1 + s * 57), f) * 2 - 1; };                              // with corners

// ---------------------------------------------------------------- a tower: its sizes in the arena's units, its foot on the floor at 0. Made for the wall's right end: the lightning comes from -x (the left one is its mirror image)
const FOOT = 6.2, NECK = 24.5, BALL = 28.3, wideAt = y => lerp(4.7, 2.9, clamp((y - FOOT) / (NECK - FOOT), 0, 1));   // where its column starts and ends, the middle of its ring, and half how wide the column is at a height
const STEEL = '#3d3b48', EDGE = '#625f74', DARK = '#1b1922', ORANGE = '#ff8f1a', CYAN = '#1fc4ff', HOT = '#c4fbff';
let TOWER = null;
function tower() {
  if (TOWER) return TOWER;
  const dye = (g, c) => { g = g.index ? g.toNonIndexed() : g; for (const n of Object.keys(g.attributes)) if (n !== 'position' && n !== 'normal') g.deleteAttribute(n); const n = g.attributes.position.count, a = new Float32Array(n * 3), q = srgb(c); for (let i = 0; i < n; i++) a.set([q.r, q.g, q.b], i * 3); g.setAttribute('color', new BufferAttribute(a, 3)); return g; };
  const ringAt = (h, c) => [[h, c - h], [h, h - c], [h - c, h], [c - h, h], [-h, h - c], [-h, c - h], [c - h, -h], [h - c, -h]];   // a square with its corners cut: wide faces, narrow ones between them
  const loft = (L, face, edge, lid) => {   // L: [height, half its width, how much of each corner is cut], from the bottom up; flat faces
    const A = [[], []]; for (let l = 0; l < L.length - 1; l++) { const a = ringAt(L[l][1], L[l][2]), b = ringAt(L[l + 1][1], L[l + 1][2]), y0 = L[l][0], y1 = L[l + 1][0]; for (let i = 0; i < 8; i++) { const j = (i + 1) % 8, p = [a[i][0], y0, a[i][1]], q = [a[j][0], y0, a[j][1]], r = [b[j][0], y1, b[j][1]], s = [b[i][0], y1, b[i][1]]; A[i & 1].push(...p, ...s, ...q, ...q, ...s, ...r); } }
    if (lid !== false) { const z = L[L.length - 1], b = ringAt(z[1], z[2]); for (let i = 1; i < 7; i++) A[1].push(b[0][0], z[0], b[0][1], b[i + 1][0], z[0], b[i + 1][1], b[i][0], z[0], b[i][1]); }
    return A.map((v, i) => { const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(v), 3)); g.computeVertexNormals(); return dye(g, i ? edge : face); });
  };
  const plate = (pts, c, lift, turn) => {   // a flat shape on one of the column's faces: pts [across, height]
    const g = new ShapeGeometry(new Shape(pts.map(p => new Vector2(...p)))), P = g.attributes.position; for (let i = 0; i < P.count; i++) P.setZ(i, wideAt(P.getY(i)) + lift);
    g.computeVertexNormals(); g.rotateY(turn * Math.PI / 2); return dye(g, c);
  };
  const steel = [], light = [], col = y => wideAt(y);
  steel.push(dye(new CylinderGeometry(9.6, 10.2, 0.7, 36).translate(0, 0.35, 0), DARK));
  steel.push(...loft([[0.6, 6.9, 2.5], [3.3, 6.7, 2.4], [FOOT, 5.1, 1.7], [FOOT + 0.01, 4.7, 1.5]], STEEL, EDGE));
  steel.push(...loft([[FOOT, col(FOOT), 1.45], [NECK, col(NECK), 0.95]], STEEL, EDGE)); steel.push(...loft([[NECK, 2.3, 0.8], [BALL - 1.6, 2.3, 0.8]], DARK, DARK, false));
  for (const [a, b, c] of [[8.0, 8.5, CYAN], [8.5, 9.1, HOT], [9.1, 9.6, CYAN]]) light.push(dye(new RingGeometry(a, b, 40).rotateX(-Math.PI / 2).translate(0, 0.76, 0), c));
  for (const y of [15.6, 18.7]) { steel.push(...loft([[y - 0.45, col(y) + 0.22, 1.25], [y + 1.55, col(y + 1.1) + 0.22, 1.2]], DARK, DARK)); for (const [a, b, c] of [[0, 0.4, CYAN], [0.4, 0.85, HOT], [0.85, 1.3, CYAN]]) light.push(...loft([[y + a, col(y + a) + 0.62, 1.3], [y + b, col(y + b) + 0.62, 1.3]], c, c)); }   // its two bands of light, each in a groove
  light.push(dye(new CylinderGeometry(3.0, 2.7, 0.7, 24).translate(0, NECK + 0.5, 0), CYAN));                       // the light under its ring
  light.push(...loft([[22.4, col(22.4) + 0.3, 1.05], [23.4, col(23.4) + 0.3, 1.0]], ORANGE, ORANGE));             // its collar
  for (let f = 0; f < 4; f++) {
    steel.push(plate([[-0.7, 6.9], [1.5, 13.4], [3.3, 13.4], [3.9, 6.9]], DARK, 0.10, f)); light.push(plate([[0.1, 7.2], [1.9, 12.9], [3.3, 12.9], [3.35, 11.6], [2.75, 11.6], [1.6, 7.2]], ORANGE, 0.22, f));   // the slanting stripe, in its dark panel
    const a = Math.PI / 4 + f * Math.PI / 2, foot = loft([[0.5, 2.2, 0.5], [2.9, 2.0, 0.5], [4.2, 1.35, 0.4]], STEEL, EDGE), lamp = new BufferGeometry();   // its four feet, a lamp on each
    lamp.setAttribute('position', new BufferAttribute(new Float32Array([-0.95, 0.9, 2.34, 0.95, 0.9, 2.34, 0.8, 3.0, 2.16, -0.95, 0.9, 2.34, 0.8, 3.0, 2.16, -0.8, 3.0, 2.16, -0.8, 3.0, 2.16, 0.8, 3.0, 2.16, 0.6, 4.1, 1.55, -0.8, 3.0, 2.16, 0.6, 4.1, 1.55, -0.6, 4.1, 1.55]), 3)); lamp.computeVertexNormals();
    for (const g of [...foot, dye(lamp, ORANGE)]) { g.translate(0, 0, 7.0); g.rotateY(a); (g === foot[0] || g === foot[1] ? steel : light).push(g); }
  }
  const P = []; for (let i = 0; i <= 18; i++) { const a = -Math.PI / 2 + Math.PI * i / 18, c = Math.cos(a), s = Math.sin(a); P.push(new Vector2(6.6 * Math.pow(Math.max(0, c), 0.72), 2.75 * Math.sign(s) * Math.pow(Math.abs(s), 0.92))); }   // the chrome ring: wide, low, full at the rim
  return TOWER = { steel: mergeGeometries(steel), light: mergeGeometries(light), ball: new LatheGeometry(P, 40).translate(0, BALL, 0) };
}
const BIG = 1.32, THIN = 0.84 * BIG;     // how many times those sizes it stands, and how wide (a little slimmer)
function steelIn(m, U, rim, under) {     // what the lightning lights on it: the side that faces the wall, and (rim) its outline; under: the cyan light from below
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U); sh.vertexShader = 'varying vec3 vOn, vOp;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvOn = normal; vOp = position;');
    sh.fragmentShader = 'varying vec3 vOn, vOp; uniform float uLit;\n' + sh.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
${rim ? 'diffuseColor.rgb *= mix(0.55, 1.15, smoothstep(0.0, 0.85, length(vOp.xz) / 6.6));' : 'diffuseColor.rgb *= mix(0.62, 1.3, smoothstep(2.0, 24.0, vOp.y)) * (1.0 - 0.45 * smoothstep(1.6, 0.0, abs(vOp.y - 7.4)) * step(vOp.y, 14.0));'}`).replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
vec3 on = normalize(vOn); float fc = clamp(-on.x, 0.0, 1.0), fr = pow(1.0 - clamp(abs(dot(normal, normalize(vViewPosition))), 0.0, 1.0), 2.2);
totalEmissiveRadiance += vec3(0.46, 0.07, 1.0) * uLit * (pow(fc, 1.6) * ${rim ? '0.55' : '0.42'} + fr * ${rim ? '0.9' : '0.16'}) + vec3(0.03, 0.55, 1.0) * ${(under || 0).toFixed(2)} * pow(clamp(-on.y, 0.0, 1.0), 1.5);`);
  };
  m.customProgramCacheKey = () => 'plasma-steel' + (rim ? 1 : 0); return m;
}

// ---------------------------------------------------------------- the lightning: ribbons that always face the eye
const LINES = 7, SEG = 44, FORKS = 8, FSEG = 9, LOW = 4.2 * BIG, TOP = BALL * BIG, TALL = TOP - LOW, MID = 15.5 * BIG;
const PARTS = [[1, 20], [FORKS, FSEG], [LINES, SEG], [LINES * 2, 1]];   // the haze behind it all, the forks, the lines, the sparks at their ends: how many of each, and of how many pieces
const START = []; let NV = 0, NI = 0; for (const [n, s] of PARTS) { START.push(NV); NV += n * (s + 1) * 2; NI += n * s * 6; }
const THICK = [1.2, 0.78, 1.12, 0.72, 1.16, 0.8, 1.05], ORDER = [6, 2, 4, 0, 5, 1, 3];   // (some are stronger than others; which are the last to go as it is hurt)
const VERT = /* glsl */`
attribute vec3 dir; attribute vec4 look; varying vec2 vUv; varying float vA, vKind;
void main() {              // look: which edge (-1, 1), half its width, how bright, 0 a line / 1 the haze / 2 a spark
  vec4 mv = modelViewMatrix * vec4(position, 1.0); vec3 d = (modelViewMatrix * vec4(dir, 0.0)).xyz, n = cross(d, mv.xyz); float l = length(n);
  mv.xyz += (l > 1e-5 ? n / l : vec3(0.0)) * look.x * look.y * length(modelMatrix[0].xyz); vUv = vec2(uv.x, look.x); vA = look.z; vKind = look.w; gl_Position = projectionMatrix * mv;
}`;
const FRAG = /* glsl */`
varying vec2 vUv; varying float vA, vKind; uniform float uT, uFlash;
float h(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float n2(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), f.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), f.x), f.y); }
void main() {
  float v = abs(vUv.y); vec3 deep = vec3(0.30, 0.03, 1.0), vio = vec3(0.62, 0.10, 1.0), hot = vec3(1.0, 0.90, 1.0), c; float a, add;
  if (vKind > 1.5) {       // where a line strikes the steel: a white-hot point with rays
    vec2 p = vUv; float r = length(p), ray = max(exp(-abs(p.y) * 15.0) , exp(-abs(p.x) * 15.0)) + 0.7 * max(exp(-abs(p.x + p.y) * 14.0), exp(-abs(p.x - p.y) * 14.0)), fall = pow(max(0.0, 1.0 - r), 1.7);
    float core = exp(-r * r * 46.0); a = clamp(core * 1.2 + fall * (0.30 + 0.75 * ray), 0.0, 1.0) * vA; c = mix(vio, hot, clamp(core * 1.3 + fall * ray * 0.45, 0.0, 1.0)); add = 0.75;
  } else if (vKind > 0.5) { // the haze they hang in: dark violet, so that the lines show on a bright floor as they do in the dark
    float f = n2(vec2(vUv.x * 0.09 - uT * 1.5, vUv.y * 1.6 + uT * 0.5)) * 0.6 + n2(vec2(vUv.x * 0.21 + uT * 2.3, vUv.y * 3.2 - uT)) * 0.4, body = pow(1.0 - v, 0.9);
    a = body * (0.58 + 0.34 * f) * vA; c = mix(vec3(0.05, 0.004, 0.16), vec3(0.24, 0.02, 0.72), f * 0.75); add = 0.0;
  } else {                 // a line: white-hot, in a violet glow
    float core = (1.0 - smoothstep(0.06, 0.19, v)) * smoothstep(0.12, 0.6, vA), near = exp(-v * v * 19.0), far = pow(1.0 - v, 2.4);
    a = clamp(core + near * 0.95 + far * 0.40, 0.0, 1.0) * vA; c = mix(mix(deep, vio, clamp(near * 1.5 + far * 0.25, 0.0, 1.0)), hot, core); add = 0.30 + 0.45 * core;
  }
  c = mix(c, vec3(1.0), uFlash * (vKind > 0.5 && vKind < 1.5 ? 0.25 : 0.6)); gl_FragColor = vec4(c, 1.0);
  #include <colorspace_fragment>
  gl_FragColor = vec4(c * a, a * (1.0 - 0.5 * add));   // (part of it is light laid over what is behind it, part of it covers that: on a bright floor light alone would be lost)
}`;
let IDX = null;
const index = () => { if (!IDX) { IDX = new Uint16Array(NI); let o = 0; PARTS.forEach(([n, s], p) => { for (let j = 0; j < n; j++) for (let i = 0; i < s; i++) { const a = START[p] + (j * (s + 1) + i) * 2; IDX.set([a, a + 1, a + 2, a + 2, a + 1, a + 3], o); o += 6; } }); } return IDX; };
const reach = h => (h > (NECK + 1.5) * BIG ? 6.0 : wideAt(h / BIG) + 0.1) * THIN;   // how far from a tower's middle its steel is, at a height: where a line ends

export const PLASMA = {
  make() {
    const g = new BufferGeometry(), att = (n, size) => { const a = new BufferAttribute(new Float32Array(NV * size), size); a.setUsage(DynamicDrawUsage); g.setAttribute(n, a); return a; };
    const pos = att('position', 3), dir = att('dir', 3), look = att('look', 4), uv = att('uv', 2); g.setIndex(new BufferAttribute(index(), 1));
    const U = { uT: { value: 0 }, uFlash: { value: 0 } }, L = { uLit: { value: 1 } }, light = new Mesh(g, new ShaderMaterial({ uniforms: U, vertexShader: VERT, fragmentShader: FRAG, transparent: true, depthWrite: false, side: DoubleSide, blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, toneMapped: false }));
    light.frustumCulled = false; light.renderOrder = 5; light.name = 'plasma:light';
    const M = { steel: steelIn(new MeshStandardMaterial({ vertexColors: true, roughness: 0.36, metalness: 0.62, envMapIntensity: 1.25, side: DoubleSide }), L, false, 0), ball: steelIn(new MeshStandardMaterial({ color: '#a79fc6', roughness: 0.16, metalness: 1, envMapIntensity: 1.0 }), L, true, 0.9), light: new MeshBasicMaterial({ vertexColors: true, toneMapped: false, side: DoubleSide }) };
    const root = new Group(), posts = [0, 1].map(() => { const q = new Group(); q.matrixAutoUpdate = false; for (const k in M) { const m = new Mesh(tower()[k], M[k]); m.castShadow = k !== 'light'; m.receiveShadow = k !== 'light'; m.frustumCulled = false; q.add(m); } root.add(q); return q; });
    root.add(light); root.userData = { U, L, pos, dir, look, uv, light, posts, M }; return root;
  },
  pose(I, t) {
    const D = I.root.userData, p = t.pose || {}, T = p.t || 0, seed = p.seed || 0, up = p.up == null ? 1 : p.up, out = p.out || 0, k = p.k == null ? 1 : p.k, fl = p.flash || 0, lean = p.lean || 0, arc = !!p.arc;
    I.hold.position.set(t.x || 0, t.z || 0, t.y || 0); I.hold.rotation.set(0, -(t.yaw || 0), 0); I.hold.scale.setScalar(t.s || 1);
    D.posts.forEach((q, i) => { const o = p.posts && p.posts[i], h = o ? clamp(o[2], 0, 1) : 0; q.visible = h > 0.01; if (q.visible) { const y = -(TOP + 6) * (1 - h); q.matrix.set((o[3] || (i ? 1 : -1)) * THIN, 0, 0, o[0], 0, BIG, 0, y, 0, -lean * BIG, THIN, o[1] - lean * y, 0, 0, 0, 1); q.matrixWorldNeedsUpdate = true; } });
    const flick = 0.86 + 0.14 * noise(T * 13, seed + 3); D.L.uLit.value = (flick * (0.45 + 0.55 * k) + 1.6 * fl) * up * (1 - out); D.M.light.color.setScalar((0.35 + 0.65 * up) * (1 - 0.85 * out) * (0.95 + 0.05 * Math.sin(T * 5 + seed)) + 0.5 * fl);
    // the path as evenly spaced points
    const P = p.path || [[-40, 0], [40, 0]], L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]));
    const len = Math.max(1, L[L.length - 1]), at = d => { let j = 0; while (j < P.length - 2 && L[j + 1] < d) j++; const a = P[j], b = P[j + 1], n = Math.max(1e-6, L[j + 1] - L[j]), f = clamp((d - L[j]) / n, 0, 1); return [lerp(a[0], b[0], f), lerp(a[1], b[1], f), (b[0] - a[0]) / n, (b[1] - a[1]) / n]; };
    const pa = D.pos.array, da = D.dir.array, la = D.look.array, ua = D.uv.array, lines = arc ? 4 : LINES, alive = arc ? lines : Math.max(2, Math.round(lines * (0.3 + 0.7 * k))), hit = 1 + 0.5 * fl;
    const put = (o, x, y, z, wide, bright, kind, u) => { z -= lean * y; for (let e = 0; e < 2; e++, o++) { pa[o * 3] = x; pa[o * 3 + 1] = y; pa[o * 3 + 2] = z; la[o * 4] = e ? 1 : -1; la[o * 4 + 1] = wide; la[o * 4 + 2] = bright; la[o * 4 + 3] = kind; ua[o * 2] = u; ua[o * 2 + 1] = e; } };
    const along = (o, n) => { for (let i = 0; i <= n; i++) { const b = (o + Math.min(n, i + 1) * 2) * 3, a = (o + Math.max(0, i - 1) * 2) * 3, q = (o + i * 2) * 3; for (let c = 0; c < 3; c++) da[q + c] = da[q + 3 + c] = pa[b + c] - pa[a + c]; } };
    const lit = u => clamp((up * 1.15 - Math.min(u, 1 - u) * 2) / 0.12, 0, 1), gone = (1 - out) ** 0.8;     // (it strikes in from both towers, and meets in the middle)
    { const n = PARTS[0][1], o = START[0]; for (let i = 0; i <= n; i++) { const u = i / n, q = at(u * len); put(o + i * 2, q[0], MID, q[1], arc ? 12 : 21, (arc ? 0.55 : 1) * (0.55 + 0.45 * k) * lit(u) * clamp(Math.min(u, 1 - u) * len / 7 - 0.1, 0, 1) * (1 - out) ** 2, 1, u * len); } along(o, n); }
    for (let s = 0; s < LINES; s++) {
      const on = s < lines && (arc || ORDER[s] < alive), o = START[2] + s * (SEG + 1) * 2, rate = 0.8 + 0.9 * rnd(s * 5 + seed), c = T * rate + rnd(s * 3 + seed + 1), beat = Math.floor(c), ph = c - beat, sd = s * 7.3 + seed * 1.3 + (beat % 997) * 1.7;   // (each strikes afresh about once a second, a little brighter at first)
      const of = lines - 1, row = (s + 0.5) / lines, to = clamp(s + (ph < 2 ? Math.floor(rnd(sd) * 3) - 1 : 0), 0, of), h0 = LOW + TALL * (arc ? 0.18 + 0.82 * row : s / of), h1 = LOW + TALL * (arc ? 0.18 + 0.82 * ((to + 0.5) / lines) : to / of);   // from its own place on the one tower to its own or the next one up or down on the other: so they cross
      const r0 = Math.min(len * 0.45, reach(h0)), r1 = Math.min(len * 0.45, reach(h1)), span = len - r0 - r1, seen = on ? (0.80 + 0.45 * Math.exp(-ph * 7)) * (0.9 + 0.1 * rnd(Math.floor(T * 22) + s * 9)) * gone : 0, w = (arc ? 3.1 : 3.7) * THICK[s] * hit * (1 - 0.5 * out), tick = Math.floor(T * 14) % 4096, loose = 1 + 2.2 * out + 0.7 * fl, ends = [];
      for (let i = 0; i <= SEG; i++) {
        const u = i / SEG, d = r0 + span * u, q = at(d), env = Math.min(1, Math.sin(u * Math.PI) * 1.9), sm = u * u * (3 - 2 * u);
        const wave = noise(d / 15 + T * 0.5 * (s & 1 ? 1 : -1), sd) * 3.2 + jag(d / 5.6, sd + 4) * 2.3 + jag(d / 2.1, sd + 8 + (tick % 7) * 0.37) * 1.15, deep = noise(d / 13 - T * 0.6, sd + 20) * 2.8 + jag(d / 4.4, sd + 24) * 1.7 + jag(d / 2.1, sd + 28 + (tick % 5) * 0.41) * 0.8;
        const h = Math.max(1.4, lerp(h0, h1, sm) + (wave + (arc ? 5 * Math.sin(u * Math.PI) * (rnd(sd + 2) - 0.3) : 0)) * env * loose), z = (deep - (lerp(h0, h1, sm) - MID) * 0.16) * env * loose;   // (the higher lines hang a little further back: seen from above, as in a match, they stay apart)
        put(o + i * 2, q[0] - q[3] * z, h, q[1] + q[2] * z, w, seen * lit(u), 0, d); if (i === 0 || i === SEG) ends.push([q[0] + (i ? -1.1 : 1.1) * q[2], h, q[1] + (i ? -1.1 : 1.1) * q[3]]);
      }
      along(o, SEG);
      for (let e = 0; e < 2; e++) { const q = START[3] + (s * 2 + e) * 4, E = ends[e], z = (arc ? 3.2 : 4.4) * (0.75 + 0.5 * rnd(Math.floor(T * 17) + s * 5 + e * 11)) * (0.8 + 0.3 * THICK[s]) * hit, b = seen * lit(e) * (up > 0.05 ? 1 : 0); for (let i = 0; i < 2; i++) { put(q + i * 2, E[0] + (i ? z : -z), E[1], E[2] + 0.5, z, b, 2, i ? 1 : -1); } for (let i = 0; i < 4; i++) { da[(q + i) * 3] = 1; da[(q + i) * 3 + 1] = da[(q + i) * 3 + 2] = 0; } }
    }
    for (let f = 0; f < FORKS; f++) {        // a fork leaves its line, runs beside it, further and further off, and thins out
      const s = f % lines, c = T * (1.6 + 1.3 * rnd(f * 3 + seed)) + rnd(f + 9), beat = Math.floor(c) % 997, ph = c - Math.floor(c), sd = f * 11.3 + beat * 2.3 + seed, o = START[1] + f * (FSEG + 1) * 2, way = rnd(sd + 1) < 0.5 ? -1 : 1, n = 9 + Math.floor(rnd(sd + 2) * 7), from = Math.floor(lerp(n * (way < 0 ? 1 : 0) + 3, SEG - 3 - n * (way > 0 ? 1 : 0), rnd(sd + 3))), off = (rnd(sd + 4) < 0.5 ? -1 : 1) * (3 + 3 * rnd(sd + 5)), base = START[2] + s * (SEG + 1) * 2, far = 1.6 * (rnd(sd + 6) - 0.5);
      for (let i = 0; i <= FSEG; i++) {
        const v = i / FSEG, q = clamp(from + way * v * n, 0, SEG), a = Math.floor(q), b = Math.min(SEG, a + 1), m = q - a, A = (base + a * 2) * 3, B = (base + b * 2) * 3, g = v ** 0.8;
        put(o + i * 2, lerp(pa[A], pa[B], m), Math.max(1, lerp(pa[A + 1], pa[B + 1], m) + off * g + jag(v * 5, sd + 7) * 1.1 * g), lerp(pa[A + 2], pa[B + 2], m) + lean * lerp(pa[A + 1], pa[B + 1], m) + far * g * 3, 1.7 * (1 - 0.55 * v) * hit, la[(base + a * 2) * 4 + 2] * (1 - v) ** 0.7 * (0.35 + 0.65 * Math.exp(-ph * 2)), 0, v * 10);
      }
      along(o, FSEG);
    }
    for (const a of [D.pos, D.dir, D.look, D.uv]) a.needsUpdate = true; D.U.uT.value = T % 600; D.U.uFlash.value = fl;
  }
};
