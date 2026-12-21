// The Bouncy Bomb for the glass cases: the battle's own (js/arena-models.js), its shape, its paint and its material just as they are in a match (the
// owner, 2026-12-21: "use the actual bouncy bomb asset"). Never repaint it and never make another. Only here it is rubber right through: every point
// of it is moved each frame by how it is pressed, so it can lie flat against a pane, sag, be pulled out to a point, and quiver. It keeps its volume
// whatever is done to it: thinner is wider. Its fuse cap is metal, and only goes along.
//   Its middle at the origin, its radius 1, its smile toward +Z, its cap up.
import { Group, Mesh, ShaderMaterial, PlaneGeometry, BufferGeometry, BufferAttribute, DynamicDrawUsage, AdditiveBlending, Vector3, Matrix4, Quaternion } from 'three';

// ---------- its shape ----------
// Along the way it is pressed (axis, a unit vector) it reaches front one way and back the other (in radii: 1 is a ball); how round its front is, is form: 2 a ball, 8 a flat
// disc with a soft edge, 1.3 drawn out to a point. How wide it is follows from its volume.
const HALF = Array.from({ length: 120 }, (_, i) => { const p = 1 + i * 0.1; let s = 0; for (let k = 0; k < 400; k++) { const r = (k + 0.5) / 400; s += 2 * r * (1 - r ** p) ** (1 / p) / 400; } return s; });   // (the volume of a front half of each form, over that of the cylinder round it)
const half = p => { const x = Math.min(118.99, Math.max(0, (p - 1) * 10)), i = Math.floor(x); return HALF[i] + (HALF[i + 1] - HALF[i]) * (x - i); };
export const wide = s => Math.sqrt(4 / 3 / (s.front * half(s.form) + s.back * 2 / 3));
export const REST = () => ({ axis: new Vector3(0, 0, 1), front: 1, back: 1, form: 2, sag: 0, rag: 0, jig: 0, pane: 9, spin: new Quaternion() });

const CAP = [0.90, 0.955], ss = (a, b, x) => { const u = Math.min(1, Math.max(0, (x - a) / (b - a))); return u * u * (3 - 2 * u); };   // how far up its cap begins (as the height of the way there), and from where on it is all metal
export function makeBomb(gltf) {        // gltf: the battle's bomb as its GLB loads
  let src = null; gltf.scene.updateMatrixWorld(true); gltf.scene.traverse(o => { if (o.isMesh && !src) src = o; });
  const g = new Group(), geo = src.geometry.clone().applyMatrix4(src.matrixWorld), n = geo.attributes.position.count, P0 = geo.attributes.position.array.slice(), N0 = geo.attributes.normal.array.slice();
  const P = new Float32Array(P0), N = new Float32Array(N0), D = new Float32Array(n * 5), T = new Float32Array(n * 6), tip = new Vector3(0, -9, 0), v = new Vector3(), a = new Vector3(), b = new Vector3(), H = 0.03;
  const pa = new BufferAttribute(P, 3), na = new BufferAttribute(N, 3); pa.setUsage(DynamicDrawUsage); na.setUsage(DynamicDrawUsage); geo.setAttribute('position', pa); geo.setAttribute('normal', na);
  const way = (x, y, z, o, k) => { const l = Math.hypot(x, y, z) || 1; o[k] = x / l; o[k + 1] = y / l; o[k + 2] = z / l; o[k + 3] = l; o[k + 4] = ss(CAP[0], CAP[1], y / l); };       // a point of it: which way it is from the middle, how far, and how much it is cap
  for (let i = 0, k = 0; i < n; i++, k += 3) {     // and two short steps along its skin, to see which way that faces once it is pressed
    way(P0[k], P0[k + 1], P0[k + 2], D, i * 5); if (P0[k + 1] > tip.y) tip.set(P0[k], P0[k + 1], P0[k + 2]);
    v.set(N0[k], N0[k + 1], N0[k + 2]).normalize(); a.set(Math.abs(v.y) < 0.9 ? 0 : 1, Math.abs(v.y) < 0.9 ? 1 : 0, 0).cross(v).normalize(); b.crossVectors(v, a); T.set([a.x, a.y, a.z, b.x, b.y, b.z], i * 6);
  }
  const ball = new Mesh(geo, src.material); ball.castShadow = ball.receiveShadow = true; ball.frustumCulled = false;
  // Its skin is some 460 patches with hairline gaps between them: nothing in a match, where it is small, but up close, pressed flat, they showed dark across its smile. So just
  // under it lies a smooth skin with the same paint on it (its picture goes round it as a map does a globe), pressed as it is.
  const NU = 44, NV = 30, un = (NU + 1) * (NV + 1), uP = new Float32Array(un * 3), uN = new Float32Array(un * 3), uD = new Float32Array(un * 5), uv = new Float32Array(un * 2), ix = [], ug = new BufferGeometry();
  for (let j = 0, i = 0; j <= NV; j++) for (let k = 0; k <= NU; k++, i++) {
    const th = Math.PI * Math.min(0.9995, Math.max(0.0005, j / NV)), ph = (k / NU - 0.5) * Math.PI * 2, y = Math.cos(th), l = 0.978 - 0.032 * ss(0.45, 0.85, y) - 0.012 * ss(-0.4, -0.95, y);
    uD.set([Math.sin(th) * Math.sin(ph), y, Math.sin(th) * Math.cos(ph), l, 0], i * 5); uv.set([k / NU, th / Math.PI], i * 2); if (j < NV && k < NU) ix.push(i, i + NU + 1, i + 1, i + 1, i + NU + 1, i + NU + 2);
  }
  const ua = new BufferAttribute(uP, 3), ub = new BufferAttribute(uN, 3); ua.setUsage(DynamicDrawUsage); ub.setUsage(DynamicDrawUsage); ug.setAttribute('position', ua); ug.setAttribute('normal', ub); ug.setAttribute('uv', new BufferAttribute(uv, 2)); ug.setIndex(ix);
  const um = Object.assign(src.material.clone(), { polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 8 }), under = new Mesh(ug, um); under.receiveShadow = true; under.frustumCulled = false;
  // its fuse is lit, as in a match: a spark at the end of its cap, never twice the same
  const uTime = { value: 0 }, spark = new Mesh(new PlaneGeometry(1.5, 1.5), new ShaderMaterial({ transparent: true, premultipliedAlpha: true, depthWrite: false, blending: AdditiveBlending, uniforms: { uTime }, vertexShader: 'varying vec2 p; void main() { p = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `varying vec2 p; uniform float uTime; float h(float n) { return fract(sin(n * 91.345) * 47453.5453); }
void main() { float d = length(p), a = atan(p.y, p.x), k = 0.0, f = floor(uTime * 15.0);
  for (int i = 0; i < 7; i++) { float s = f + float(i) * 7.3, w = abs(mod(a - h(s) * 6.2832 + 3.1416, 6.2832) - 3.1416) * d, l = 0.35 + 0.6 * h(s + 2.0); k += exp(-w * w * 900.0) * smoothstep(l, l * 0.25, d); }
  float glow = exp(-d * d * 22.0) * (0.8 + 0.25 * h(f)) + 0.09 * exp(-d * d * 6.0) * smoothstep(1.0, 0.4, d); gl_FragColor = vec4(vec3(1.0, 0.62, 0.20) * (glow + k * 0.75) + vec3(1.0, 0.9, 0.7) * exp(-d * d * 90.0) * 2.2, 0.0); }` })); spark.renderOrder = 6;
  g.add(ball, under, spark);

  const M = new Matrix4(), o = [0, 0, 0], q = new Float32Array(5), X = new Vector3(), Y = new Vector3(), Z = new Vector3(), top = new Matrix4();
  let R = 1, S = null, e = null, c = null, still = false;
  function put(x, y, z) {              // where the skin that is this way from its middle goes
    const A = S.axis, wx = e[0] * x + e[4] * y + e[8] * z, wy = e[1] * x + e[5] * y + e[9] * z, wz = e[2] * x + e[6] * y + e[10] * z, a = wx * A.x + wy * A.y + wz * A.z, r = Math.sqrt(Math.max(0, 1 - a * a)), p = S.form;
    const f = a < 0 ? S.back * a : p === 2 ? S.front * a : S.front * Math.pow(Math.max(0, 1 - Math.pow(r, p)), 1 / p);
    const tx = wx - a * A.x, ty = wy - a * A.y, tz = wz - a * A.z; let k = R;
    if (S.rag && r > 0.01) { const w = Math.atan2(ty, Math.abs(A.z) > 0.7 ? tx : tz); k *= 1 + S.rag * r * r * r * (0.50 * Math.cos(6 * w + 1.2) + 0.42 * Math.cos(4 * w - 0.6) + 0.34 * Math.cos(9 * w + 2.0)); }   // a ragged edge, as goo has that has just hit
    const j = S.jig ? 1 + S.jig * (2.5 * a * a * a - 1.5 * a) : 1;
    o[0] = (A.x * f + tx * k) * j; o[1] = (A.y * f + ty * k) * j; o[2] = (A.z * f + tz * k) * j;
    if (S.sag) { const low = 0.5 - 0.5 * ty / Math.max(r, 0.05); o[0] += tx * k * S.sag * (low - 0.55) * 0.55; o[1] -= S.sag * R * r * r * low * 0.62; }   // it hangs: lower down it is wider, and further down
    if (o[2] > S.pane) o[2] = S.pane; return o;
  }
  function move(d, k, out, i) {         // where a point of it goes (d[k…]: way())
    const l = d[k + 3], m = d[k + 4]; put(d[k], d[k + 1], d[k + 2]); let x = o[0] * l, y = o[1] * l, z = o[2] * l;
    if (m > 0) { const px = d[k] * l, py = d[k + 1] * l - 1, pz = d[k + 2] * l; x += (c[0] * px + c[4] * py + c[8] * pz + c[12] - x) * m; y += (c[1] * px + c[5] * py + c[9] * pz + c[13] - y) * m; z += (c[2] * px + c[6] * py + c[10] * pz + c[14] - z) * m; }
    out[i] = x; out[i + 1] = y; out[i + 2] = Math.min(z, S.pane);
  }
  const f1 = [0, 0, 0], f2 = [0, 0, 0];
  function lining() {                   // the skin under its skin, and which way that faces (from the points beside each)
    for (let i = 0; i < un; i++) { move(uD, i * 5, uP, i * 3); uP[i * 3 + 2] = Math.min(uP[i * 3 + 2], S.pane - 0.012); }
    for (let j = 0, i = 0; j <= NV; j++) for (let k = 0; k <= NU; k++, i++) {
      const l = (k ? i - 1 : i + NU - 1) * 3, r = (k < NU ? i + 1 : i - NU + 1) * 3, t = (j ? i - NU - 1 : i) * 3, w = (j < NV ? i + NU + 1 : i) * 3, m = i * 3;
      const ux = uP[r] - uP[l], uy = uP[r + 1] - uP[l + 1], uz = uP[r + 2] - uP[l + 2], vx = uP[t] - uP[w], vy = uP[t + 1] - uP[w + 1], vz = uP[t + 2] - uP[w + 2], x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, q = Math.hypot(x, y, z) || 1;
      uN[m] = x / q; uN[m + 1] = y / q; uN[m + 2] = z / q;
    }
    ua.needsUpdate = ub.needsUpdate = true;
  }
  // s: its shape (REST() and so on); time (s)
  function pose(s, time) {
    S = s; R = wide(s); e = M.makeRotationFromQuaternion(s.spin).elements; still = s.form === 2 && Math.abs(s.front - 1) < 1e-4 && Math.abs(s.back - 1) < 1e-4 && !s.sag && !s.rag && Math.abs(s.jig) < 1e-4 && s.pane > 1.3;
    // its cap stands on the skin over its top, whichever way that has gone
    put(0.25, 0.968, 0); X.set(o[0], o[1], o[2]); put(-0.25, 0.968, 0); X.x -= o[0]; X.y -= o[1]; X.z -= o[2]; put(0, 0.968, 0.25); Z.set(o[0], o[1], o[2]); put(0, 0.968, -0.25); Z.x -= o[0]; Z.y -= o[1]; Z.z -= o[2];
    X.normalize(); Y.crossVectors(Z, X).normalize(); Z.crossVectors(X, Y).normalize(); put(0, 1, 0); c = top.makeBasis(X, Y, Z).setPosition(o[0], o[1], o[2]).elements;
    if (still) for (let k = 0; k < n * 3; k += 3) {      // at rest it only turns
      const x = P0[k], y = P0[k + 1], z = P0[k + 2], u = N0[k], w = N0[k + 1], t = N0[k + 2];
      P[k] = e[0] * x + e[4] * y + e[8] * z; P[k + 1] = e[1] * x + e[5] * y + e[9] * z; P[k + 2] = e[2] * x + e[6] * y + e[10] * z; N[k] = e[0] * u + e[4] * w + e[8] * t; N[k + 1] = e[1] * u + e[5] * w + e[9] * t; N[k + 2] = e[2] * u + e[6] * w + e[10] * t;
    } else for (let i = 0, k = 0, j = 0; i < n; i++, k += 3, j += 6) {
      move(D, i * 5, P, k);
      way(P0[k] + T[j] * H, P0[k + 1] + T[j + 1] * H, P0[k + 2] + T[j + 2] * H, q, 0); move(q, 0, f1, 0); way(P0[k] + T[j + 3] * H, P0[k + 1] + T[j + 4] * H, P0[k + 2] + T[j + 5] * H, q, 0); move(q, 0, f2, 0);
      const ux = f1[0] - P[k], uy = f1[1] - P[k + 1], uz = f1[2] - P[k + 2], vx = f2[0] - P[k], vy = f2[1] - P[k + 1], vz = f2[2] - P[k + 2], x = uy * vz - uz * vy, y = uz * vx - ux * vz, z = ux * vy - uy * vx, l = Math.hypot(x, y, z);
      if (l > 1e-9) { N[k] = x / l; N[k + 1] = y / l; N[k + 2] = z / l; }
    }
    lining(); pa.needsUpdate = na.needsUpdate = true; uTime.value = time; spark.position.set(tip.x, tip.y - 0.97, tip.z).applyMatrix4(top); spark.position.z = Math.min(spark.position.z + 0.16, Math.max(spark.position.z, s.pane));      // (just in front of the cap, so the cap doesn't cut it in half)
  }
  return { group: g, ball, pose, get wide() { return R; }, drop() { geo.dispose(); ug.dispose(); um.dispose(); spark.geometry.dispose(); spark.material.dispose(); src.material.dispose(); if (src.material.map) src.material.map.dispose(); } };      // (its picture stays in the page: it is sent up again if it is wanted again)
}
