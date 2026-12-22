// The Foxfire Fungus's mycelium in the 3D arena (built into js/arena3d.js with arena3d.mjs). Whose ground is whose is the game's (js/mycelium.js): this only
// shows it, as a mould growing over a dish, in the mushroom's own pink and cream (the owner, 2026-12-19: "fungus texture, like fuzziness, and like you can tell
// that it's spreading", not roots, not green). It is a surface, not models:
//   the mat    a web of fine hairs the floor shows through (thick felt until 2026-12-20: the owner, "less dominant and present"), rose where it is old, with the rings a colony leaves as it grows. Its front is cream and thin: single threads feeling
//              their way out over the bare floor, then down, then felt
//   the fluff  tufts of cotton standing up out of the old mat, so it has a height and a soft outline
//   the down   the same tufts closing round what it has got hold of: a player's platform, the foot of anything wearing down in it
// Where it is lost it dies before your eyes: a pale flash, then grey, then it falls to holes and is gone. The game takes it outward from where its mushroom stood.
// Every hair is drawn once, in three pictures made as the arena is built (felt(), threads(), tufts()): real hairs lying over each other, lit from the upper left.
//
// What the game gives each frame (LFArena3D.draw's frame.myc, or nothing):
//   {W, H: the arena; nx, ny, own: Uint8Array (1 yours, 2 theirs), mind: Int32Array or null (null: a duel's guest, told only whose ground it is), rev: changes
//    when the ground does; solid: 0-1 how much of what is under it it hides (1: thick felt); caps: [{id, col: its colony (what mind says), own, x, y, size 0-1, fed 0-1, seed}] its mushrooms;
//    vines: [{x, y, own, s: how far round it the down grows (board units), z: how high, k: 0-1 how far up it has got, seed}];
//    lit: Float32Array or null, when each cell burnt (the game's clock), now: that clock, litT: when the last one did, charT: how long it stays charred}
// Burnt, it doesn't die the grey way: a front of flame creeps through it (the owner, 2026-12-21: "a flame edge that keeps creeping"), the hairs behind it glow and go
// black, embers die out in the char, and the ash falls to holes
import {
  Mesh, Group, BufferGeometry, BufferAttribute, InstancedBufferGeometry, InstancedBufferAttribute, ShaderMaterial, DataTexture, RGBAFormat, UnsignedByteType,
  LinearFilter, LinearMipmapLinearFilter, RepeatWrapping, ClampToEdgeWrapping, CustomBlending, AddEquation, OneFactor, OneMinusSrcAlphaFactor, DynamicDrawUsage,
  Vector2, Vector4, NoColorSpace
} from 'three';

const NX = 50, NY = 100, N = NX * NY, MOST = 16, VINES = 40, ROUND = 11, GX = 25, GY = 52;   // MOST: patches shown at once; ROUND: tufts round one thing; GX, GY: the fluff's grid
const OLD = 1 / 7, DIES = 1.05;       // how fast ground grows old (1: felt, rose), and how long what is lost takes to fall apart (s)
const HEAT = 0.9;                     // how long a cell burns bright after the fire gets to it (s): the flame front is this deep
const rng = s => () => { s = (s + 0x6D2B79F5) | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

// ---------------------------------------------------------------- the three pictures
const LX = -0.55, LY = -0.62, LZ = 0.56;   // the light: from the upper left
// One hair laid into a picture: pts [x, y, height, half its width], a round thread lit from the upper left; whatever lies higher covers what is under it. Z: heights, L: light, and what else it writes
function hair(P, pts, put, wrapX = true, wrapY = true) {
  const { w, h, Z } = P;
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1], b = pts[i], dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1e-6, tx = dx / len, ty = dy / len, n = Math.max(1, Math.ceil(len / 0.7));
    for (let q = 0; q < n; q++) {
      const t = q / n, x = a[0] + dx * t, y = a[1] + dy * t, z = a[2] + (b[2] - a[2]) * t, r = a[3] + (b[3] - a[3]) * t, R = Math.ceil(r + 0.5), u = (i - 1 + t) / (pts.length - 1);
      for (let j = -R; j <= R; j++) for (let k = -R; k <= R; k++) {
        const px = Math.floor(x) + k, py = Math.floor(y) + j, ox = px + 0.5 - x, oy = py + 0.5 - y, c = (ox * -ty + oy * tx) / r, al = Math.abs(ox * tx + oy * ty); if (c < -1 || c > 1 || al > 1) continue;
        let X = px, Y = py; if (wrapX) X = ((X % w) + w) % w; else if (X < 0 || X >= w) continue; if (wrapY) Y = ((Y % h) + h) % h; else if (Y < 0 || Y >= h) continue;
        const up = Math.sqrt(1 - c * c), at = Y * w + X, zz = z + up * r * 0.5; if (zz <= Z[at]) continue;
        Z[at] = zz; put(at, Math.max(0, -ty * c * LX + tx * c * LY + up * LZ), u, up);
      }
    }
  }
}
function wander(rnd, x, y, a, len, step, curl, z0, z1, r0, r1) { const p = [], n = Math.max(3, Math.round(len / step)); let c = (rnd() - 0.5) * curl; for (let i = 0; i <= n; i++) { const t = i / n; p.push([x, y, z0 + (z1 - z0) * Math.sin(t * Math.PI), r0 + (r1 - r0) * t]); c += (rnd() - 0.5) * curl * 0.5; c *= 0.96; a += c; x += Math.cos(a) * step; y += Math.sin(a) * step; } return p; }
function waves(rnd, n, most) { const W = Array.from({ length: n }, () => [Math.round((rnd() * 2 - 1) * most), Math.round((rnd() * 2 - 1) * most), rnd() * 6.28]); return (u, v) => { let g = 0; for (const [a, b, c] of W) g += Math.sin(6.2832 * (a * u + b * v) + c); return clamp(0.5 + g / (n * 1.15), 0, 1); }; }   // slow unevenness that repeats
const picture = (d, w, h, wrap) => { const t = new DataTexture(d, w, h, RGBAFormat, UnsignedByteType); t.wrapS = t.wrapT = wrap; t.magFilter = LinearFilter; t.minFilter = LinearMipmapLinearFilter; t.generateMipmaps = true; t.colorSpace = NoColorSpace; t.needsUpdate = true; return t; };
function felt() {                     // hairs tangled every way, in clumps. r: light, g: how high it stands, b: how far out of the gaps, a: slow unevenness
  const S = 384, rnd = rng(7), P = { w: S, h: S, Z: new Float32Array(S * S).fill(-9) }, L = new Float32Array(S * S), T = new Float32Array(S * S), clump = waves(rnd, 9, 7), slow = waves(rnd, 8, 3);
  for (let i = 0; i < 5200; i++) {
    const x = rnd() * S, y = rnd() * S, k = clump(x / S, y / S), top = i / 5200, z = top * 5 + k * 9 + rnd() * 2, big = rnd() < 0.2;
    hair(P, wander(rnd, x, y, rnd() * 6.2832, 16 + 34 * rnd(), 3, 0.5, z, z + 3.5 * rnd(), big ? 1.5 : 0.95, 0.5), (at, l, u) => { L[at] = l * (0.72 + 0.28 * Math.sin(u * 3.14)); T[at] = top; });
  }
  let lo = 1e9, hi = -1e9; for (const z of P.Z) if (z > -5) { lo = Math.min(lo, z); hi = Math.max(hi, z); }
  const d = new Uint8Array(S * S * 4);
  for (let i = 0; i < S * S; i++) { const u = (i % S) / S, v = Math.floor(i / S) / S, z = P.Z[i] > -5 ? (P.Z[i] - lo) / (hi - lo) : 0; d[i * 4] = 255 * clamp(L[i] * (0.35 + 0.9 * z), 0, 1); d[i * 4 + 1] = 255 * clamp(clump(u, v), 0, 1); d[i * 4 + 2] = 255 * clamp(z * 1.15, 0, 1); d[i * 4 + 3] = 255 * slow(u, v); }
  return picture(d, S, S, RepeatWrapping);
}
function threads() {                  // threads running outward (down the picture), forking as they go. r: light, g: how far behind the furthest ones each ends (0 to 1), b: where there is a thread
  const w = 256, h = 512, rnd = rng(21), P = { w, h, Z: new Float32Array(w * h).fill(-9) }, L = new Float32Array(w * h), G = new Float32Array(w * h), B = new Float32Array(w * h), n = 15;
  const run = (x, y, a, len, r, rank, z, deep) => {
    const p = [], step = 4; let c = 0, s = rnd() < 0.5 ? 1 : -1, since = 8 + rnd() * 20;
    for (let t = 0; t <= len; t += step) {
      p.push([x, y, z, r * (1 - 0.6 * t / len)]);
      c += (rnd() - 0.5) * 0.09 - (a - 1.5708) * 0.035; c *= 0.9; a += c; x += Math.cos(a) * step; y += Math.sin(a) * step; since -= step;
      if (since < 0 && deep < 3 && t < len * 0.9) { since = (deep ? 14 : 18) + rnd() * 26; run(x, y, a + s * (0.45 + 0.35 * rnd()), (deep ? 34 : 70) * (0.5 + rnd()), Math.max(0.75, r * 0.68), Math.min(1, rank + 0.06 + 0.16 * rnd()), z - 1.2, deep + 1); s = -s; }
    }
    if (p.length > 1) hair(P, p, (at, l, u, up) => { L[at] = l; G[at] = rank; B[at] = 0.55 + 0.45 * up; });
  };
  for (let k = 0; k < 2; k++) for (let i = 0; i < n; i++) run((i + 0.5 * k + 0.6 * (rnd() - 0.5)) / n * w, rnd() * h, 1.5708, h * 1.02, k ? 1.15 : 2.0, clamp(0.12 + 0.62 * rnd() + (k ? 0.15 : 0), 0, 1), k ? 2 : 6, k);
  const d = new Uint8Array(w * h * 4);
  let R = G; for (let pass = 0; pass < 5; pass++) { const q = new Float32Array(R); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const i = y * w + x; if (B[i] || q[i]) continue; const l = R[y * w + (x + w - 1) % w], r = R[y * w + (x + 1) % w]; q[i] = l || r; } R = q; }   // (a thread's rank spreads to the pixels beside it, so its edge has no seam when it is made smaller)
  for (let i = 0; i < w * h; i++) { d[i * 4] = 255 * clamp(L[i] * 1.05, 0, 1); d[i * 4 + 1] = 255 * (R[i] || 0.9); d[i * 4 + 2] = 255 * clamp(B[i], 0, 1); d[i * 4 + 3] = 255; }
  return picture(d, w, h, RepeatWrapping);
}
function tufts() {                    // four balls of cotton, side by side: r: light, g: how far out along its hairs (0 its heart, 1 the tips), a: how thick
  const S = 128, d = new Uint8Array(S * S * 16), w = 2 * S;
  for (let v = 0; v < 4; v++) {
    const rnd = rng(40 + v), P = { w: S, h: S, Z: new Float32Array(S * S).fill(-99) }, L = new Float32Array(S * S), G = new Float32Array(S * S), A = new Float32Array(S * S), c = S / 2, R = 45;
    for (let i = 0; i < 820; i++) {   // hairs out of its heart in every direction, drooping at their ends
      const z = rnd() * 1.5 - 0.5, a = rnd() * 6.2832, q = Math.sqrt(Math.max(0, 1 - z * z)), len = R * (0.62 + 0.42 * rnd() * (0.7 + 0.5 * rnd())), bend = (rnd() - 0.5) * 1.3, p = [], n = 12;
      for (let k = 0; k <= n; k++) { const t = k / n, e = a + bend * t * t, f = len * (0.12 + 0.88 * t); p.push([c + Math.cos(e) * q * f, c + Math.sin(e) * q * f * 0.94 + 5 * t * t, z * f, 1.25 - 0.75 * t]); }
      const sh = 0.60 + 0.40 * Math.max(0, Math.cos(a) * q * LX + Math.sin(a) * q * LY + z * LZ + 0.25);
      hair(P, p, (at, l, u) => { L[at] = (0.35 + 0.65 * l) * sh * (0.72 + 0.4 * u); G[at] = u; A[at] = Math.max(A[at], u > 0.82 ? 1 - (u - 0.82) / 0.26 : 1); }, false, false);
    }
    const ox = (v & 1) * S, oy = (v >> 1) * S;
    for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) { const i = y * S + x, o = ((y + oy) * w + x + ox) * 4; d[o] = 255 * clamp(L[i] * 1.1, 0, 1); d[o + 1] = 255 * clamp(G[i], 0, 1); d[o + 2] = 0; d[o + 3] = 255 * clamp(A[i], 0, 1); }
  }
  return picture(d, w, w, ClampToEdgeWrapping);
}

// ---------------------------------------------------------------- how it is coloured (as shown on screen)
const PINKS = /* glsl */`
const vec3 CREAM = vec3(1.00, 0.945, 0.890), BLUSH = vec3(1.000, 0.700, 0.700), ROSE = vec3(0.930, 0.445, 0.515), DEEP = vec3(0.560, 0.160, 0.255), ASH = vec3(0.300, 0.240, 0.235);
vec3 kin(vec3 c, float theirs) { return mix(c, c * vec3(0.90, 0.66, 0.70), theirs); }                  // theirs is a darker rose than yours
`;
const FILM_V = /* glsl */`varying vec2 vP; uniform vec2 uBoard;
void main() { vP = position.xy * uBoard; gl_Position = projectionMatrix * viewMatrix * vec4(vP.x, 0.03, vP.y, 1.0); }`;
const FILM_F = /* glsl */`uniform sampler2D uMap; uniform sampler2D uFire; uniform sampler2D uFelt; uniform sampler2D uThr; uniform vec2 uBoard; uniform float uTime; uniform float uSolid; uniform vec4 uHub[${MOST}]; uniform vec4 uKin[${MOST}];
varying vec2 vP;
${PINKS}
void main() {
  float s1 = texture2D(uFelt, vP / 230.0).a, s2 = texture2D(uFelt, vP.yx / 190.0 + 0.37).a;
  vec2 bent = (vec2(s1, s2) - 0.5), q = vP + bent * 24.0;                       // its edge wanders: no cells to be seen
  vec3 m = texture2D(uMap, q / uBoard).rgb * 2.0; vec2 up = vec2(0.0), fb = texture2D(uFire, q / uBoard).rg * 2.0;
  for (int i = 0; i < 6; i++) { float n = float(i) * 1.0472 + 0.3; vec2 o = vec2(cos(n), sin(n)); vec3 s = texture2D(uMap, (q + o * 12.0) / uBoard).rgb; m += s; up += o * s.r; fb += texture2D(uFire, (q + o * 9.0) / uBoard).rg; }
  m /= 8.0; fb /= 8.0; float e = m.r, gone = m.g, under = texture2D(uMap, (q + vec2(-5.0, -8.0)) / uBoard).r;
  if (max(max(e, gone), max(under, fb.r + fb.g)) < 0.015) discard;
  float age = clamp(m.b / max(e, 0.06), 0.0, 1.0), foot = smoothstep(0.70, 0.95, age); age = min(1.0, age / 0.7);   // (b: 0.7 of it age, the rest how near a mushroom)
  int id = int(texelFetch(uMap, ivec2(clamp(q / uBoard, 0.0, 0.9999) * vec2(${NX}.0, ${NY}.0)), 0).a * 255.0 + 0.5); id = max(id - 1, 0);
  vec4 hub = uHub[id], kn = uKin[id];
  // the threads: out from where it started, twice as many each time it is twice as far
  vec2 v = vP + bent * 15.0 - hub.xy; float r = length(v), th = atan(v.y, v.x) / 6.28318 + hub.z;
  float oct = log2(max(r, 9.0) / 18.0), k = floor(oct), half2 = smoothstep(0.45, 1.0, oct - k), K = exp2(k) * 2.0;
  vec4 t = mix(textureLod(uThr, vec2(th * K, r / 150.0), 0.6), textureLod(uThr, vec2(th * K * 2.0 + 0.37, r / 150.0 + 0.5), 0.6), half2);
  vec4 f1 = texture2D(uFelt, vP / 118.0), f2 = texture2D(uFelt, vP / 61.0 + 0.41);
  float lit = f1.r * 0.62 + f2.r * 0.38, high = f1.g;
  // how much of it there is: single threads at the front, each reaching as far as it reaches, feeling about; behind them down, then felt
  float feel = 0.035 * sin(uTime * 1.6 + t.g * 31.0 + s1 * 9.0), thr = mix(0.02, 0.50, t.g) + feel;
  float line1 = t.b * smoothstep(thr, thr + 0.09, e), mat = smoothstep(0.34, 0.80, e + (high - 0.5) * 0.42 + (f2.b - 0.5) * 0.30), down = smoothstep(0.10, 0.62, e) * (0.25 + 0.75 * f1.b);
  float old = smoothstep(0.12, 0.85, age + (high - 0.5) * 0.35), ring = 0.5 + 0.5 * sin((r + (s1 + s2) * 40.0) * 0.125);   // (the rings a colony leaves as it grows)
  vec3 body = mix(mix(BLUSH, CREAM, 0.55), mix(ROSE, BLUSH, 0.62 * ring * ring), old);
  body = mix(body * mix(vec3(0.80, 0.62, 0.62), DEEP / ROSE, old), body, smoothstep(-0.08, 0.50, lit));   // the gaps between its hairs are deep rose
  body = mix(body, mix(CREAM, BLUSH, old * 0.45), smoothstep(0.50, 0.95, lit) * (0.60 - 0.30 * old));    // and the hairs on top catch the light
  float slope = dot(up, vec2(0.60, 0.80)) / 3.0; body *= 1.0 + clamp(slope * 0.95, -0.42, 0.30);           // thick: its edges round down, light on one side
  body *= 0.86 + 0.28 * high; body = mix(body, body * vec3(0.66, 0.46, 0.52), foot);
  // it lives: a slow swell runs outward through the threads; fed, quick bright ones run back in
  float swell = pow(0.5 + 0.5 * sin(r * 0.045 - uTime * 1.5 + s1 * 3.0), 6.0), fed = pow(0.5 + 0.5 * sin(r * 0.060 + uTime * 7.0), 8.0) * hub.w;
  vec3 tc = mix(CREAM, BLUSH, 0.25 * old) * (0.80 + 0.36 * t.r); float show = line1 * mix(0.95, 0.20 + 0.30 * swell + 0.6 * fed, smoothstep(0.35, 0.9, mat * (0.35 + 0.65 * old)));
  vec3 c = mix(body, tc, show); c += (vec3(0.16, 0.09, 0.08) * swell + vec3(0.34, 0.20, 0.17) * fed) * mat * lit;
  // thin (uSolid, the game's: 1 is the thick felt, which hid the floor and all that went on over it): a web of pale hairs with the floor showing between them, thinnest where it
  // is old, a little thicker at its creeping edge and round a mushroom's foot, so it is plain where it is without taking the picture over
  float thin = 1.0 - smoothstep(0.30, 1.0, uSolid), hairs = smoothstep(0.14, 0.62, lit), edge = 1.0 - smoothstep(0.35, 0.95, e * (0.45 + 0.55 * old)), near = max(edge, foot);
  vec3 pink = mix(vec3(1.0, 0.600, 0.620), vec3(1.0, 0.410, 0.560), kn.x), pale = mix(pink * 0.80, mix(CREAM, pink, 0.68), hairs) * (0.94 + 0.12 * high); pale = mix(pale, mix(tc, pink, 0.50), line1 * 0.7);
  float veil = uSolid * (0.34 + 1.05 * hairs) * mix(0.85, 1.40, near), web = uSolid * mix(1.15, 2.30, near);
  c = mix(kin(c, kn.x), pale, thin);              // (thin, whose it is shows in the pink itself: darkened over a dark floor it turned to mud)
  float a = clamp(max(max(mat * 0.97, down * 0.66) * mix(1.0, veil, thin), line1 * 0.97 * mix(1.0, web, thin)), 0.0, 0.97);
  // what is dying: a pale flash, then ash, then holes
  if (gone > 0.02) {
    float g = gone / max(max(e, gone), 0.05), left = smoothstep(0.0, 0.22, gone * 1.25 - (f2.b * 0.55 + (1.0 - high) * 0.40) * (1.0 - gone)) , flash = smoothstep(0.60, 0.92, gone);
    vec3 dead = mix(ASH * (0.45 + 1.0 * lit), kin(BLUSH, kn.x) * (0.5 + 0.7 * lit), smoothstep(0.35, 0.85, gone)); dead = mix(dead, vec3(1.0, 0.95, 0.90) * (0.85 + 0.35 * lit), flash * 0.92);
    float da = left * smoothstep(0.02, 0.35, gone) * mix(0.95, min(0.95, uSolid * 1.5), thin); float w = da * (1.0 - smoothstep(0.35, 0.75, e)); c = mix(c, dead, clamp(w / max(a + w, 0.001) * 1.6, 0.0, 1.0)); a = max(a, w);
  }
  // what is burning (fb: r how hot, g how charred): the flame front, ragged, brightest where it has just got to; behind it the hairs glow, go black, embers die out in them,
  // and the ash goes grey and falls to holes. The floor under it is left sooty until it is gone
  vec3 glow = vec3(0.0); float heat = fb.r, ch = fb.g;
  if (heat + ch > 0.004) {
    float nA = texture2D(uFelt, vP / 41.0 + vec2(0.0, uTime * 0.22)).a, nB = texture2D(uFelt, vP.yx / 27.0 + vec2(uTime * 0.31, 0.17)).g;
    float flick = 0.78 + 0.22 * sin(uTime * 21.0 + nA * 31.0) * sin(uTime * 12.7 + nB * 23.0);
    float hold = smoothstep(0.0, 0.3, ch - (f2.b * 0.5 + (1.0 - high) * 0.4) * (1.0 - ch) * 0.9);                    // (as it goes, it breaks up into holes)
    vec3 soot = mix(vec3(0.030, 0.024, 0.022), vec3(0.30, 0.285, 0.27), smoothstep(0.55, 0.92, lit) * (0.30 + 0.70 * (1.0 - ch)));   // black hairs, their tips gone to ash
    float ca = hold * smoothstep(0.02, 0.22, ch) * max(clamp(0.30 + 0.75 * hairs, 0.0, 0.9) * mix(0.55, 1.0, uSolid), 0.34);
    c = (c * a * (1.0 - ca) + soot * ca) / max(a * (1.0 - ca) + ca, 0.001); a = a * (1.0 - ca) + ca;
    float emb = smoothstep(0.62, 0.95, lit * (0.55 + 0.9 * nB)) * hold * clamp(heat * 1.6 + ch * ch * 0.4, 0.0, 1.0);   // embers in the char, dying out as it cools
    float band = smoothstep(0.04, 0.55, heat + (nA - 0.5) * 0.45), front = smoothstep(0.55, 0.95, heat + (nA - 0.5) * 0.35);
    vec3 fire = mix(vec3(1.0, 0.30, 0.04), vec3(1.0, 0.80, 0.38), front);
    glow = (fire * (band * (0.50 + 0.50 * hairs) * 0.85 + front * 0.55) + vec3(1.0, 0.40, 0.07) * emb * 1.2) * flick;
  }
  float shade = smoothstep(0.10, 0.75, max(under, gone * 0.6)) * mix(0.42, 0.30 * uSolid, thin) * (1.0 - a);                         // and it casts a shadow on the floor beside it
  gl_FragColor = vec4(c * a + glow, a + shade);
}`;
// A tuft stands up facing the camera. aQ: its corner; iA: where (x, z), how high its foot is, how big; iB: which of the four, how grown (under 0: as the ground under it is), its seed, whose
const TUFT_V = /* glsl */`attribute vec2 aQ; attribute vec4 iA; attribute vec4 iB; uniform sampler2D uMap; uniform sampler2D uFelt; uniform vec2 uBoard; uniform float uTime; uniform float uSolid; uniform vec4 uKin[${MOST}];
varying vec2 vU; varying vec4 vC; varying float vA;
void main() {
  float k = iB.y, gone = 0.0, old = 1.0, theirs = iB.w, thin = 1.0 - smoothstep(0.30, 1.0, uSolid); vec2 at = iA.xy; vA = 1.0 - 0.25 * thin;
  if (k < 0.0) {
    if (thin > 0.5 && texture2D(uMap, iA.xy).b < 0.76) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }   // (thin, only round its mushrooms: strewn over bare floor they looked like drops of blood)
    vA = mix(1.0, min(1.0, uSolid * 1.4), thin);
    at *= uBoard; vec2 uv = iA.xy; vec4 m = texture2D(uMap, uv); gone = m.g * (1.0 - m.r); old = m.b; k = smoothstep(0.22 + 0.28 * fract(iB.z * 7.3), 0.70, m.b) * m.r;
    k = max(k, smoothstep(0.50, 0.95, gone) * step(0.22 + 0.28 * fract(iB.z * 7.3), 0.45));                                  // (dying, they shrink away first)
    int id = int(texelFetch(uMap, ivec2(uv * vec2(${NX}.0, ${NY}.0)), 0).a * 255.0 + 0.5); theirs = uKin[max(id - 1, 0)].x; k *= smoothstep(0.50, 0.80, texture2D(uFelt, at / 118.0).g);                  // (only where the felt is thick)
  }
  if (k < 0.02) { gl_Position = vec4(2.0, 2.0, 2.0, 1.0); return; }
  float s = iA.w * k * (1.0 + 0.03 * sin(uTime * 1.3 + iB.z * 9.0)), fl = fract(iB.z * 3.7) < 0.5 ? -1.0 : 1.0;
  vec4 p = viewMatrix * vec4(at.x, iA.z + s * 0.42, at.y, 1.0); p.xy += vec2(aQ.x, aQ.y * (1.0 - 0.35 * gone)) * s;
  vU = (vec2(aQ.x * fl, -aQ.y) * 0.5 + 0.5) * 0.5 + vec2(mod(iB.x, 2.0), floor(iB.x / 2.0)) * 0.5; vC = vec4(old, gone, theirs, fract(iB.z * 5.1));
  gl_Position = projectionMatrix * p;
}`;
const TUFT_F = /* glsl */`uniform sampler2D uTuft; varying vec2 vU; varying vec4 vC; varying float vA;
${PINKS}
void main() {
  vec4 t = texture2D(uTuft, vU); if (t.a < 0.02) discard;
  vec3 c = mix(mix(ROSE, BLUSH, 0.35 + vC.w * 0.5), mix(BLUSH, CREAM, 0.25 + 0.55 * vC.w), smoothstep(0.25, 0.95, t.g)) * (0.62 + 0.50 * t.r);
  c = kin(c, vC.z); c = mix(c, vec3(0.93, 0.84, 0.80) * (0.55 + 0.55 * t.r), smoothstep(0.1, 0.6, vC.y));
  float a = t.a * 0.96 * vA; gl_FragColor = vec4(c * a, a);
}`;

export function makeMycelium(R, scene, TIME) {
  const group = new Group(); group.name = 'mycelium'; scene.add(group);
  let built = false, film, fluff, down, da, map = null, fire = null, fp = null, burning = 0, px = null, V = null, A = null, X = null, F = null, D = null, want = null, wantP = null, rev = null, busy = false, last = 0, cells = 0;
  const slots = Array.from({ length: MOST }, () => ({ id: null, cap: null, at: new Vector4(0, 0, 0, 0), kin: new Vector4(0, 0, 0, 0), n: 0 }));   // each patch's number in the map (1 up): where it began, and whose it is
  const U = { uMap: { value: null }, uFire: { value: null }, uFelt: { value: null }, uThr: { value: null }, uTuft: { value: null }, uBoard: { value: new Vector2(400, 800) }, uTime: TIME, uSolid: { value: 0.35 }, uHub: { value: slots.map(s => s.at) }, uKin: { value: slots.map(s => s.kin) } };
  const over = { transparent: true, depthWrite: false, blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, blendSrcAlpha: OneFactor, blendDstAlpha: OneMinusSrcAlphaFactor };
  function tuftGeo(n, usage) {
    const g = new InstancedBufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(12), 3)); g.setAttribute('aQ', new BufferAttribute(new Float32Array([-1, -1, 1, -1, 1, 1, -1, 1]), 2)); g.setIndex([0, 1, 2, 0, 2, 3]);
    const a = ['iA', 'iB'].map(k => { const q = new InstancedBufferAttribute(new Float32Array(n * 4), 4); if (usage) q.setUsage(usage); g.setAttribute(k, q); return q; }); g.instanceCount = n; return [g, a];
  }
  function build() {
    if (built) return; built = true;
    px = new Uint8Array(N * 4); V = new Float32Array(N); A = new Float32Array(N); X = new Float32Array(N); F = new Float32Array(N); D = new Uint8Array(N); want = new Uint8Array(N); wantP = new Uint8Array(N);
    map = new DataTexture(px, NX, NY, RGBAFormat, UnsignedByteType); map.magFilter = map.minFilter = LinearFilter; map.wrapS = map.wrapT = ClampToEdgeWrapping; map.generateMipmaps = false; map.colorSpace = NoColorSpace; map.needsUpdate = true;
    fp = new Uint8Array(N * 4); fire = new DataTexture(fp, NX, NY, RGBAFormat, UnsignedByteType); fire.magFilter = fire.minFilter = LinearFilter; fire.wrapS = fire.wrapT = ClampToEdgeWrapping; fire.generateMipmaps = false; fire.colorSpace = NoColorSpace; fire.needsUpdate = true;
    U.uMap.value = map; U.uFire.value = fire; U.uFelt.value = felt(); U.uThr.value = threads(); U.uTuft.value = tufts();
    const fg = new BufferGeometry(); fg.setAttribute('position', new BufferAttribute(new Float32Array([0, 0, 0, 1, 0, 0, 1, 1, 0, 0, 1, 0]), 3)); fg.setIndex([0, 2, 1, 0, 3, 2]);
    film = new Mesh(fg, new ShaderMaterial({ uniforms: U, vertexShader: FILM_V, fragmentShader: FILM_F, ...over, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }));
    film.renderOrder = -1.2; film.name = 'myc:film';   // (under the shadows on the floor, puddles and marks)
    const [g, [a, b]] = tuftGeo(GX * GY), rnd = rng(9); let i = 0;   // the fluff: a tuft in each space of a loose grid, the far ones first
    for (let y = 0; y < GY; y++) { const row = Array.from({ length: GX }, (_, x) => [(x + 0.1 + 0.8 * rnd()) / GX, (y + 0.1 + 0.8 * rnd()) / GY]).sort((p, q) => p[1] - q[1]); for (const [u, v] of row) { const s = rnd(); a.setXYZW(i, u, v, -1.2, 5 + 9 * s * s + 2 * rnd()); b.setXYZW(i++, Math.floor(rnd() * 4), -1, rnd(), 0); } }
    fluff = new Mesh(g, new ShaderMaterial({ uniforms: U, vertexShader: TUFT_V, fragmentShader: TUFT_F, ...over })); fluff.renderOrder = -0.6; fluff.name = 'myc:fluff';
    const [vg, va] = tuftGeo(VINES * ROUND, DynamicDrawUsage); da = va; vg.instanceCount = 0;
    down = new Mesh(vg, fluff.material); down.renderOrder = 0.6; down.name = 'myc:down';
    for (const m of [film, fluff, down]) { m.frustumCulled = false; m.visible = false; group.add(m); }
  }
  function patches(f) {               // each colony's number in the map, and which cell is whose patch
    const caps = new Map(); for (const c of f.caps) { const id = c.col == null ? c.id : c.col; if (!caps.has(id)) caps.set(id, c); }
    for (const [id, c] of caps) {
      let t = slots.find(q => q.id === id); if (t) { t.cap = c; continue; }
      t = slots.find(q => q.id == null); if (!t) continue;
      t.id = id; t.cap = c; t.kin.x = c.own === 2 ? 1 : 0; t.at.set(c.x, c.y, (c.seed || 0) * 0.37 % 1, 0);
      if (f.mind) {                   // cut off from another: its threads go on as they were, out from where that one began
        const n = new Map(); for (let i = 0; i < N; i++) if (f.mind[i] === id && f.own[i] && D[i] && V[i] > 0.3) n.set(D[i], (n.get(D[i]) || 0) + 1);
        let b = 0, bn = 12; for (const [p, k] of n) if (k > bn) { b = p; bn = k; } if (b) { const o = slots[b - 1]; t.at.x = o.at.x; t.at.y = o.at.y; t.at.z = o.at.z; }
      }
    }
    for (let i = 0; i < N; i++) { const x = (i % NX + 0.5) * f.W / NX, y = (Math.floor(i / NX) + 0.5) * f.H / NY; let k = 0; for (const c of f.caps) k = Math.max(k, 1 - Math.hypot(c.x - x, c.y - y) / 46); F[i] = k; }   // how near a mushroom: the felt lies deep and dark round its foot
    const by = new Map(), on = []; slots.forEach((t, i) => { t.n = 0; if (t.id != null) { by.set(t.id, i + 1); on.push(i + 1); } }); cells = 0;
    for (let i = 0; i < N; i++) {
      const o = f.own[i]; want[i] = o; if (!o) { wantP[i] = 0; continue; }
      let p = f.mind ? by.get(f.mind[i]) || 0 : 0; cells++;
      if (!p && D[i] && slots[D[i] - 1].id != null && slots[D[i] - 1].kin.x === o - 1) p = D[i];
      if (!p) { let bd = 1e9; const x = (i % NX + 0.5) * f.W / NX, y = (Math.floor(i / NX) + 0.5) * f.H / NY; for (const j of on) { const t = slots[j - 1]; if (t.kin.x !== o - 1) continue; const d = (t.at.x - x) ** 2 + (t.at.y - y) ** 2; if (d < bd) { bd = d; p = j; } } }   // (a guest isn't told whose patch, and a patch dying may have no mushroom: the nearest one's)
      wantP[i] = p || 1; slots[wantP[i] - 1].n++;
    }
    for (let pass = 0; pass < 3; pass++) { const was = wantP.slice(); for (let i = 0; i < N; i++) if (!was[i]) { const x = i % NX; wantP[i] = (x && was[i - 1]) || (x < NX - 1 && was[i + 1]) || was[i - NX] || was[i + NX] || 0; } }   // the bare floor beside it is numbered too, for the threads feeling out over it
    const live = new Set(caps.keys()); for (const t of slots) t.empty = t.id != null && !live.has(t.id) && !t.n;
  }
  function clear() { if (!built) return; V.fill(0); A.fill(0); X.fill(0); D.fill(0); px.fill(0); map.needsUpdate = true; fp.fill(0); fire.needsUpdate = true; burning = 0; for (const t of slots) { t.id = null; t.cap = null; } for (const m of [film, fluff, down]) m.visible = false; rev = null; busy = false; }
  function draw(f, t) {
    const dt = Math.min(0.1, Math.max(0, t - last)); last = t;
    if (!f) { if (built && (film.visible || down.visible)) clear(); return null; }
    build();
    U.uBoard.value.set(f.W, f.H); U.uSolid.value = f.solid == null ? 0.35 : clamp(f.solid, 0, 1);
    if (f.key !== map.key) { clear(); map.key = f.key; }   // another match's ground
    const sig = f.rev + ':' + f.caps.map(c => c.id).join();
    if (sig !== rev) { patches(f); rev = sig; busy = true; }
    let dying = 0; const Lit = f.lit && f.lit.length === N ? f.lit : null, now = f.now || 0, CT = Math.max(0.1, f.charT == null ? 4 : f.charT);
    if (Lit && (burning || now - (f.litT == null ? -1e9 : f.litT) < CT + HEAT + 0.2)) {   // burning: how hot each cell is now, and how charred (from when it burnt)
      let n = 0;
      for (let i = 0; i < N; i++) {
        const age = now - Lit[i], o = i * 4;
        if (!(age >= 0 && age < CT + HEAT)) { if (fp[o] || fp[o + 1]) fp[o] = fp[o + 1] = 0; continue; }
        const heat = age < HEAT ? 1 - age / HEAT : 0, ch = want[i] && age > HEAT ? 0 : clamp(age / 0.35, 0, 1) * (1 - clamp((age - CT * 0.55) / (CT * 0.45 + HEAT), 0, 1));   // (grown over again: no char under it)
        fp[o] = heat * 255; fp[o + 1] = ch * 255; if (heat || ch) n++;
      }
      if (n || burning) fire.needsUpdate = true; burning = n;
    }
    if (busy && dt > 0) {             // what shows comes after what is: ground taken comes up and grows old; ground lost flashes, greys and falls apart
      const up = dt * 1.5, dn = dt * 6, old = dt * OLD, die = dt / DIES; let more = false;
      for (let i = 0; i < N; i++) {
        const w = want[i], o = i * 4; let v = V[i], a = A[i], x = X[i];
        if (w) { v = Math.min(1, v + up); a = Math.min(1, a + old); if (x) x = Math.max(0, x - die * 2); D[i] = wantP[i]; }
        else if (Lit && now - Lit[i] < CT + HEAT && now >= Lit[i]) { x = 0; v = Math.max(0, v - dt * 1.4); if (!v) a = 0; }   // (burnt: it glows and chars, uFire, instead of going grey)
        else { if (v > 0.35 && x < v) x = v; else if (x) x = Math.max(0, x - die); v = Math.max(0, v - dn); if (!v) { a = 0; if (!x) D[i] = wantP[i]; } }
        if (x) dying++; if (w ? v < 1 || a < 1 || x : v || x) more = true;
        V[i] = v; A[i] = a; X[i] = x; px[o] = v * 255; px[o + 1] = x * 255; px[o + 2] = (a * 0.7 + 0.3 * F[i]) * v * 255; px[o + 3] = D[i];
      }
      map.needsUpdate = true; busy = more;
    }
    for (const c of f.caps) { const q = slots.find(s => s.id === (c.col == null ? c.id : c.col)); if (q) q.fed = Math.max(q.fed2 || 0, c.fed || 0), q.fed2 = q.fed; }
    let any = false; for (const q of slots) { if (q.id == null) continue; any = true; q.at.w += ((q.fed || 0) - q.at.w) * Math.min(1, dt * 5); q.fed = q.fed2 = 0; if (q.empty && !busy) q.id = null; }
    film.visible = any || busy || burning > 0; fluff.visible = any || busy;
    const vs = (f.vines || []).slice(0, VINES); let n = 0;
    for (const q of vs) for (let i = 0; i < ROUND; i++) {   // the down round what it has hold of: thick at its foot, thinner as it climbs
      const a = (q.seed || 0) + i * 2.39996, h = (i * 0.618) % 1, up = h * h * q.k, s = (0.55 - 0.22 * h) * (q.s * 0.42 + 3.2) * Math.min(1, Math.max(0, q.k * 1.6 - h)), rr = q.s * (1.02 - 0.16 * h);
      da[0].setXYZW(n, q.x + Math.cos(a) * rr, q.y + Math.sin(a) * rr, up * q.z - 1, s * 1.5); da[1].setXYZW(n++, i % 4, s > 0.2 ? 1 : 0, (a * 0.31) % 1, q.own === 2 ? 1 : 0);
    }
    down.geometry.instanceCount = n; down.visible = n > 0;
    if (n) for (const a of da) { a.clearUpdateRanges(); a.addUpdateRange(0, n * 4); a.needsUpdate = true; }
    return { patches: slots.filter(q => q.id != null && q.n).length, cells, dying, burning, vines: vs.length, busy };
  }
  async function warm(eye, pass) {    // its shaders and its pictures, made before a match
    build(); for (const o of group.children) o.visible = true; down.geometry.instanceCount = 1;
    try { for (const t of [U.uFelt.value, U.uThr.value, U.uTuft.value, map, fire]) R.initTexture(t); await R.compileAsync(group, eye, scene); if (pass) await pass(); } catch (e) {}
    down.geometry.instanceCount = 0; for (const o of group.children) o.visible = false;
  }
  return { draw, warm, group, get tris() { return built ? 2 + GX * GY * 2 : 0; } };
}
