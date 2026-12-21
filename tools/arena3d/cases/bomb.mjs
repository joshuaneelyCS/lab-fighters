// The Bouncy Bomb for the glass cases: a ball of see-through jelly with a live charge glowing in it, bubbles hanging inside, an inky face on its
// skin, a gunmetal collar and a burning rope fuse (the owner, 2026-12-21: "the rubber bomb should look different", and hit the glass like a blob
// of goo). It never keeps still: every point of its skin is worked out each frame from how it is pressed, so it can lie flat against a pane,
// sag, be pulled out to a point, and quiver. It keeps its volume whatever is done to it: thinner is wider.
//   Its middle at the origin, its radius 1, its face toward +Z, its collar up.
import { Group, Mesh, MeshPhysicalMaterial, MeshStandardMaterial, ShaderMaterial, PlaneGeometry, LatheGeometry, BufferGeometry, BufferAttribute, DynamicDrawUsage, AdditiveBlending, Color, Vector2, Vector3, Vector4, Matrix3, Matrix4, Quaternion } from 'three';

const FN = 18, FM = 14, FLEN = 1.0, FR = 0.125;    // the fuse: lengthwise, round, how long and how thick
function makeFuse(y0) {                // y0: how far over its foot it comes out of the collar
  const n = (FN + 1) * (FM + 1), g = new BufferGeometry(), P = new Float32Array(n * 3), N = new Float32Array(n * 3), C = new Float32Array(n * 3), ix = [], tip = new Vector3();
  for (let i = 0; i < FN; i++) for (let j = 0; j < FM; j++) { const a = i * (FM + 1) + j, b = a + FM + 1; ix.push(a, a + 1, b, b, a + 1, b + 1); }
  const strand = (i, j) => Math.abs(Math.cos(1.5 * (j / FM * Math.PI * 2 - i / FN * 11)));   // three strands, twisted
  for (let i = 0; i <= FN; i++) for (let j = 0; j <= FM; j++) { const k = (i * (FM + 1) + j) * 3, s = 0.35 + 0.65 * strand(i, j), burnt = Math.max(0, (i - FN + 3) / 3); C[k] = 0.80 * s * (1 - 0.8 * burnt); C[k + 1] = 0.64 * s * s * (1 - 0.88 * burnt); C[k + 2] = 0.42 * s * s * (1 - 0.9 * burnt); }
  for (const [a, v] of [['position', P], ['normal', N], ['color', C]]) g.setAttribute(a, new BufferAttribute(v, 3)); g.setIndex(ix);
  const m = new Mesh(g, new MeshStandardMaterial({ vertexColors: true, roughness: 0.85, metalness: 0 })); m.frustumCulled = false; m.castShadow = true;
  function pose(bx, bz) {              // bent by bx to its right and bz toward you (radians over its length), the bend growing toward its loose end
    let x = 0, y = y0, z = 0; const st = FLEN / FN;
    for (let i = 0; i <= FN; i++) {
      const u = i / FN, w = u * (0.45 + 0.55 * u), ax = bx * w, az = bz * w, tx = Math.sin(ax), tz = Math.sin(az), ty = Math.sqrt(Math.max(0.02, 1 - tx * tx * 0.98 - tz * tz * 0.98)) * (Math.abs(ax) > 1.57 ? -1 : 1), l = Math.hypot(tx, ty, tz);
      if (i) { x += tx / l * st; y += ty / l * st; z += tz / l * st; }
      const t = [tx / l, ty / l, tz / l], q = [t[1], -t[0], 0], ql = Math.hypot(q[0], q[1]) || 1; q[0] /= ql; q[1] /= ql; const s = [-t[2] * q[1], t[2] * q[0], t[0] * q[1] - t[1] * q[0]];
      for (let j = 0; j <= FM; j++) {
        const a = j / FM * Math.PI * 2, c = Math.cos(a), sn = Math.sin(a), r = FR * (0.8 + 0.2 * strand(i, j)) * (i === FN ? 0.12 : 1), k = (i * (FM + 1) + j) * 3;
        const nx = q[0] * c + s[0] * sn, ny = q[1] * c + s[1] * sn, nz = q[2] * c + s[2] * sn; P[k] = x + nx * r; P[k + 1] = y + ny * r; P[k + 2] = z + nz * r; N[k] = nx; N[k + 1] = ny; N[k + 2] = nz;
      }
    }
    g.attributes.position.needsUpdate = true; g.attributes.normal.needsUpdate = true; return tip.set(x, y, z);
  }
  return { mesh: m, pose };
}

// ---------- its shape ----------
// Along the way it is pressed (axis, a unit vector) it reaches front one way and back the other (in radii: 1 is a ball); how round its front is, is form: 2 a ball, 8 a flat
// disc with a soft edge, 1.3 drawn out to a point. How wide it is follows from its volume.
const HALF = Array.from({ length: 120 }, (_, i) => { const p = 1 + i * 0.1; let s = 0; for (let k = 0; k < 400; k++) { const r = (k + 0.5) / 400; s += 2 * r * (1 - r ** p) ** (1 / p) / 400; } return s; });   // (the volume of a front half of each form, over that of the cylinder round it)
const half = p => { const x = Math.min(118.99, Math.max(0, (p - 1) * 10)), i = Math.floor(x); return HALF[i] + (HALF[i + 1] - HALF[i]) * (x - i); };
export const wide = s => Math.sqrt(4 / 3 / (s.front * half(s.form) + s.back * 2 / 3));
export const REST = () => ({ axis: new Vector3(0, 0, 1), front: 1, back: 1, form: 2, sag: 0, rag: 0, jig: 0, pane: 9, spin: new Quaternion() });

const RN = 46, RM = 68, EDGE = `
varying vec3 vDir; varying float vPress;`;
const GEL = `
uniform mat3 uIn; uniform vec4 uFace; uniform float uThin, uTime, uHeart;
float lfSeg(vec2 p, vec2 a, vec2 b) { vec2 q = p - a, d = b - a; return length(q - d * clamp(dot(q, d) / dot(d, d), 0.0, 1.0)); }
// its face, as wide as the ink runs: under 0 is ink (f: how far round its skin from the middle of its face, in radians)
float lfInk(vec2 f) {
  vec2 e = vec2(abs(f.x) - 0.27, f.y - 0.20);
  float open = (length(e / vec2(0.092, 0.205)) - 1.0) * 0.092, shut = min(lfSeg(e, vec2(-0.12, 0.0), vec2(0.13, 0.135)), lfSeg(e, vec2(-0.12, 0.0), vec2(0.13, -0.135))) - 0.046;    // eyes: open, or screwed up tight
  vec2 m = f - vec2(0.0, 0.08); float a = clamp(atan(m.x, -m.y), -1.12, 1.12), r = 0.50; vec2 end = vec2(sin(a), -cos(a)) * r;
  float grin = length(m - end) - 0.042; grin = min(grin, lfSeg(vec2(abs(m.x), m.y), vec2(0.40, -0.19), vec2(0.50, -0.25)) - 0.032);
  vec2 o = f - vec2(0.0, -0.27); float oh = (length(o / vec2(0.135, 0.165)) - 1.0) * 0.135;           // mouth: a grin, or an O
  return min(mix(open, shut, uFace.x), mix(grin, oh, uFace.y));
}`;
export function makeBomb() {
  const g = new Group(), n = 2 + (RN - 1) * RM, P = new Float32Array(n * 3), N = new Float32Array(n * 3), D = new Float32Array(n * 3), E = new Float32Array(n), ix = [];
  D[1] = 1; D[(n - 1) * 3 + 1] = -1;   // its poles: under the collar, and its foot
  for (let i = 1; i < RN; i++) for (let j = 0; j < RM; j++) { const k = (1 + (i - 1) * RM + j) * 3, a = i / RN * Math.PI, b = j / RM * Math.PI * 2; D[k] = Math.sin(a) * Math.sin(b); D[k + 1] = Math.cos(a); D[k + 2] = Math.sin(a) * Math.cos(b); }
  const at = (i, j) => i === 0 ? 0 : i === RN ? n - 1 : 1 + (i - 1) * RM + j % RM;
  for (let i = 0; i < RN; i++) for (let j = 0; j < RM; j++) { const a = at(i, j), b = at(i + 1, j), c = at(i + 1, j + 1), d = at(i, j + 1); if (i) ix.push(a, b, d); if (i < RN - 1) ix.push(d, b, c); }
  const geo = new BufferGeometry(), skin = (v, s) => { const b = new BufferAttribute(v, s); b.setUsage(DynamicDrawUsage); return b; };
  geo.setAttribute('position', skin(P, 3)); geo.setAttribute('normal', skin(N, 3)); geo.setAttribute('aPress', skin(E, 1)); geo.setAttribute('aDir', new BufferAttribute(D, 3)); geo.setIndex(ix);
  const u = { uIn: { value: new Matrix3() }, uFace: { value: new Vector4() }, uThin: { value: 1 }, uTime: { value: 0 }, uHeart: { value: 1 } };
  const mat = new MeshPhysicalMaterial({ color: 0x1c0430, metalness: 0, roughness: 0.22, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.15, transparent: true });
  mat.onBeforeCompile = s => {
    Object.assign(s.uniforms, u);
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 aDir; attribute float aPress;' + EDGE).replace('#include <begin_vertex>', '#include <begin_vertex>\nvDir = aDir; vPress = aPress;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + EDGE + GEL)
      .replace('#include <color_fragment>', `#include <color_fragment>
vec3 lfD = normalize(vDir); float lfA = acos(clamp(lfD.z, -1.0, 1.0)); vec2 lfF = lfD.xy / max(length(lfD.xy), 1e-4) * lfA;
float lfI = lfInk(lfF), lfW = max(fwidth(lfI), 1e-4) * 0.8, lfInked = (1.0 - smoothstep(-lfW, lfW, lfI)) * step(lfA, 1.9);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.012, 0.002, 0.022), lfInked);`)
      .replace('#include <opaque_fragment>', `
{ // the light in it: a ray goes in where you look, bends, and comes out the other side; the further it goes, the more violet is left of it
  vec3 V = normalize(vViewPosition), Nn = normalize(normal), way = uIn * refract(-V, Nn, 0.80); float far = clamp(-2.0 * dot(lfD, way), 0.0, 2.0) * uThin, nv = saturate(dot(Nn, V));
  vec3 left = exp(-vec3(0.50, 1.95, 0.16) * far);
  float focus = pow(saturate(dot(Nn, normalize(vec3(0.46, -0.74, 0.34)))), 2.4), rim = pow(1.0 - nv, 2.6);          // the lamp up on the left, gathered low on the right as a ball of glass does
  vec3 gel = left * (vec3(0.42, 0.34, 0.56) + vec3(1.15, 0.62, 1.05) * focus) + vec3(0.78, 0.36, 1.0) * rim * 0.62;
  float near = max(0.0, 1.0 - dot(lfD, way) * dot(lfD, way)); gel += vec3(1.0, 0.10, 0.48) * exp(-near * 6.5) * uHeart * (0.55 + 0.45 * uThin);                                    // the charge in the middle of it
  for (int i = 0; i < 9; i++) {        // bubbles, hanging where they were caught, each at its own depth
    float k = float(i), b = 0.055 + 0.075 * fract(k * 0.618 + 0.2), h = fract(k * 0.7548) * 2.0 - 1.0, t = k * 2.4; vec3 c = vec3(cos(t) * sqrt(1.0 - h * h), h, sin(t) * sqrt(1.0 - h * h)) * (0.50 + 0.26 * fract(k * 0.37)); c.y += 0.03 * sin(uTime * 1.6 + k * 1.9);
    vec3 q = c - lfD; float s = dot(q, way), d = sqrt(max(0.0, dot(q, q) - s * s)) / b; if (s > 0.0 && d < 1.0) gel += (vec3(1.0, 0.72, 1.0) * smoothstep(0.55, 0.98, d) * 0.55 + vec3(0.10, 0.02, 0.14)) * exp(-s * 0.55) * smoothstep(1.0, 0.9, d);
  }
  gel *= 1.0 - 0.985 * lfInked;
  float lip = vPress * (1.0 - vPress) * 4.0;                                                                       // where it lies flat on glass: no shine of its own there, paler, a bright wet line round it
  outgoingLight = mix(outgoingLight, outgoingLight * 0.25 + (vec3(0.085, 0.02, 0.14) + gel * 0.22) * (1.0 - 0.9 * lfInked), vPress) + gel + vec3(0.72, 0.42, 1.0) * lip * 0.30;
  float shine = dot(outgoingLight, vec3(0.2126, 0.7152, 0.0722));
  diffuseColor.a = max(max(1.0 - exp(-0.55 - far * 1.05), lfInked), min(1.0, shine * 1.1 + rim * 0.5));
}
#include <opaque_fragment>`);
  };
  mat.customProgramCacheKey = () => 'case:jelly';
  const ball = new Mesh(geo, mat); ball.frustumCulled = false; ball.castShadow = true; ball.receiveShadow = false; ball.renderOrder = 3;
  // the collar it is stoppered with, and the fuse out of it
  const v = (x, y) => new Vector2(x, y), steel = new MeshStandardMaterial({ color: 0x767d88, metalness: 0.85, roughness: 0.34, envMapIntensity: 1.2 });
  const collar = new Mesh(new LatheGeometry([v(0.36, -0.10), v(0.385, -0.02), v(0.385, 0.05), v(0.35, 0.085), v(0.29, 0.10), v(0.275, 0.13), v(0.275, 0.24), v(0.25, 0.275), v(0.15, 0.28), v(0.14, 0.22), v(0.01, 0.22)], 36), steel), top = new Group(), fuse = makeFuse(0.2); collar.castShadow = true;
  top.add(collar, fuse.mesh);
  // and it is lit: a spark at its end, never twice the same
  const spark = new Mesh(new PlaneGeometry(1.5, 1.5), new ShaderMaterial({ transparent: true, premultipliedAlpha: true, depthWrite: false, blending: AdditiveBlending, uniforms: { uTime: u.uTime }, vertexShader: 'varying vec2 p; void main() { p = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `varying vec2 p; uniform float uTime; float h(float n) { return fract(sin(n * 91.345) * 47453.5453); }
void main() { float d = length(p), a = atan(p.y, p.x), k = 0.0, f = floor(uTime * 15.0);
  for (int i = 0; i < 7; i++) { float s = f + float(i) * 7.3, w = abs(mod(a - h(s) * 6.2832 + 3.1416, 6.2832) - 3.1416) * d, l = 0.35 + 0.6 * h(s + 2.0); k += exp(-w * w * 900.0) * smoothstep(l, l * 0.25, d); }
  float glow = exp(-d * d * 22.0) * (0.8 + 0.25 * h(f)) + 0.09 * exp(-d * d * 6.0) * smoothstep(1.0, 0.4, d); gl_FragColor = vec4(vec3(1.0, 0.62, 0.20) * (glow + k * 0.75) + vec3(1.0, 0.9, 0.7) * exp(-d * d * 90.0) * 2.2, 0.0); }` })); spark.renderOrder = 6;
  g.add(ball, top, spark);

  const M = new Matrix4(), o = [0, 0, 0, 0], T = new Vector3(), B = new Vector3(), up = new Vector3(), X = new Vector3(), Z = new Vector3();
  let R = 1, S = null, e = null;
  function put(x, y, z) {              // where the skin that is this way from its middle goes, and how flat it lies on what it is pressed to
    const A = S.axis, wx = e[0] * x + e[4] * y + e[8] * z, wy = e[1] * x + e[5] * y + e[9] * z, wz = e[2] * x + e[6] * y + e[10] * z, a = wx * A.x + wy * A.y + wz * A.z, r = Math.sqrt(Math.max(0, 1 - a * a)), p = S.form;
    const f = a < 0 ? S.back * a : p === 2 ? S.front * a : S.front * Math.pow(Math.max(0, 1 - Math.pow(r, p)), 1 / p);
    const tx = wx - a * A.x, ty = wy - a * A.y, tz = wz - a * A.z; let k = R;
    if (S.rag && r > 0.01) { const w = Math.atan2(ty, Math.abs(A.z) > 0.7 ? tx : tz); k *= 1 + S.rag * r * r * r * (0.50 * Math.cos(6 * w + 1.2) + 0.42 * Math.cos(4 * w - 0.6) + 0.34 * Math.cos(9 * w + 2.0)); }   // a ragged edge, as goo has that has just hit
    const j = S.jig ? 1 + S.jig * (2.5 * a * a * a - 1.5 * a) : 1;
    o[0] = (A.x * f + tx * k) * j; o[1] = (A.y * f + ty * k) * j; o[2] = (A.z * f + tz * k) * j;
    if (S.sag) { const low = 0.5 - 0.5 * ty / Math.max(r, 0.05); o[0] += tx * k * S.sag * (low - 0.55) * 0.55; o[1] -= S.sag * R * r * r * low * 0.62; }   // it hangs: lower down it is wider, and further down
    o[3] = a > 0 ? Math.min(1, Math.max(0, (p - 2.6) / 2)) * Math.min(1, Math.max(0, (f / S.front - 0.80) / 0.16)) : 0; if (o[2] > S.pane - 0.03) { o[3] = Math.max(o[3], Math.min(1, (o[2] - S.pane + 0.03) * 16)); o[2] = Math.min(o[2], S.pane); } return o;
  }
  // s: its shape (REST() and so on); face: [eyes screwed up, mouth an O] (0-1); fx, fz: how its fuse is bent; time (s); heart: how bright the charge is
  function pose(s, face, fx, fz, time, heart = 1) {
    S = s; R = wide(s); e = M.makeRotationFromQuaternion(s.spin).elements;
    for (let i = 0, k = 0; i < n; i++, k += 3) { put(D[k], D[k + 1], D[k + 2]); P[k] = o[0]; P[k + 1] = o[1]; P[k + 2] = o[2]; E[i] = o[3]; }
    N.fill(0);
    for (let i = 0; i < ix.length; i += 3) {
      const a = ix[i] * 3, b = ix[i + 1] * 3, c = ix[i + 2] * 3, ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2], x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx;
      N[a] += x; N[a + 1] += y; N[a + 2] += z; N[b] += x; N[b + 1] += y; N[b + 2] += z; N[c] += x; N[c + 1] += y; N[c + 2] += z;
    }
    for (let k = 0; k < n * 3; k += 3) { const l = Math.hypot(N[k], N[k + 1], N[k + 2]) || 1; N[k] /= l; N[k + 1] /= l; N[k + 2] /= l; }
    for (const a of ['position', 'normal', 'aPress']) geo.attributes[a].needsUpdate = true;
    // the collar sits on the skin over its top, whichever way that has gone
    put(0, 1, 0); top.position.set(o[0], o[1], o[2]); put(0.25, 0.968, 0); T.set(o[0], o[1], o[2]); put(-0.25, 0.968, 0); X.set(T.x - o[0], T.y - o[1], T.z - o[2]).normalize(); put(0, 0.968, 0.25); B.set(o[0], o[1], o[2]); put(0, 0.968, -0.25); Z.set(B.x - o[0], B.y - o[1], B.z - o[2]);
    up.crossVectors(Z, X).normalize(); Z.crossVectors(X, up).normalize(); top.matrixAutoUpdate = false; top.matrix.makeBasis(X, up, Z).setPosition(top.position); top.matrixWorldNeedsUpdate = true;
    spark.position.copy(fuse.pose(fx, fz)).applyMatrix4(top.matrix);
    u.uIn.value.setFromMatrix4(M).transpose(); u.uFace.value.set(face[0], face[1], 0, 0); u.uThin.value = Math.min(1.25, (s.front + s.back) / 2); u.uTime.value = time; u.uHeart.value = heart;
  }
  return { group: g, ball, pose, get wide() { return R; }, drop() { for (const m of [ball, collar, fuse.mesh, spark]) { m.geometry.dispose(); m.material.dispose(); } } };
}
