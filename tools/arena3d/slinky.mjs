// The Slinky (kinetic_beast): a spring that walks end over end, as they do down stairs. It is a stack of loose rings; as it walks, the ring on top goes first, over in an arch, and the others
// follow it one after another until the whole spring stands where that one landed. One step for every STEP units walked; standing still (walk at a whole step) it is a stack that sways.
//
// pose: {t, seed, walk: how far it has walked (13: right in the middle of a step), go, flash, bite: 0-1 it springs forward, fast: 0-1 it stretches out as it runs}
import { Group, Mesh, InstancedMesh, TorusGeometry, SphereGeometry, MeshStandardMaterial, MeshPhysicalMaterial, Matrix4, Quaternion, Vector3, Color } from 'three';
import { Kit, ball, ring, sin, cos, PI, TAU, clamp, lerp, ramp, mix, eye2, dress, live } from './basics-kit.mjs';

export const STEP = 26;
const LOOK = [
  { n: 22, r: 7.2, w: 0.62, h: 13.5, col: ['#5a2be0', '#a56bff', '#ff6ad0', '#ffb04a'], metal: 0.25, rough: 0.25 },          // a toy one, of bright plastic
  { n: 24, r: 7.6, w: 0.64, h: 15, col: ['#7d86a6', '#f4f6ff', '#aab2d0', '#ffffff'], metal: 0.95, rough: 0.16 },
  { n: 26, r: 8.0, w: 0.68, h: 16.5, col: ['#1c1a34', '#6a35ff', '#e24aff', '#1c1a34'], metal: 0.7, rough: 0.18, lit: '#ff7bf2' },
  { n: 30, r: 8.4, w: 0.72, h: 18.5, col: ['#ff4f6a', '#ffb02e', '#ffef5a', '#4fe08a', '#3fb8ff', '#8f5bff', '#ff5ad0'], metal: 0.55, rough: 0.14, lit: '#fff0b0' }
];
let TORUS = null; const X = new Vector3(1, 0, 0), _m = new Matrix4(), _q = new Quaternion(), _p = new Vector3(), _s = new Vector3(), _c = new Color(), sm = x => x * x * (3 - 2 * x);
// where the ring f of the way down the spring is, u of the way through a step: [forward, up, how far it has turned over], for a spring h tall that reaches `long` and arches `high`
function at(f, u, h, long, high, wide) {
  const k = clamp((u * (1 + wide) - f * wide) / 1, 0, 1), s = sm(k), a = PI * s;
  return [lerp(-u, 1 - u, (1 - cos(a)) / 2) * long, lerp((1 - f) * h, f * h, s) + sin(a) * high, a];
}
export const SLINKY = s => ({
  lazy: true,
  make() {
    const L = LOOK[s]; TORUS = TORUS || new TorusGeometry(1, 0.092, 7, 30).rotateX(PI / 2);
    const g = new Group(), K = new Kit(); for (const e of ['front', 'back']) { const p = K.part(e); eye2(p, 3.0, 0, 0, 2.5, '#160a2c'); if (s === 3) p.add(ball(1), 'glow', '#fff0b0', [0, 2.9, 1.6], 1); }
    const root = K.done(), D = dress(root, 9), m = new MeshPhysicalMaterial({ roughness: L.rough, metalness: L.metal, clearcoat: 1, clearcoatRoughness: 0.05, envMapIntensity: 1.4 }), rings = new InstancedMesh(TORUS, m, L.n);
    rings.castShadow = rings.receiveShadow = true; rings.frustumCulled = false; for (let i = 0; i < L.n; i++) { const f = i / (L.n - 1); rings.setColorAt(i, L.lit && (i % 6 === 2) ? new Color(L.lit) : ramp(L.col, f)); }
    root.add(rings); D.M.push(m); D.rings = rings; g.add(root); g.userData = D; return g;
  },
  pose(I, t) {
    const D = I.root.userData, L = LOOK[s], p = t.pose || t, c = (p.t || 0) + (p.seed || 0), fast = clamp(p.fast || 0, 0, 1), go = p.go || 0, b = p.bite || 0, P = D.P; live(I, t, D, c, p);
    const w = (p.walk == null ? 0 : p.walk) / STEP, u = b > 0 ? 0.5 * sin(b * PI) : w - Math.floor(w), h = L.h * (1 + 0.05 * sin(c * 3) * (1 - go)), high = (7.5 + s * 0.8) * (1 + 0.25 * fast + 0.3 * b), wide = 0.85 + 0.5 * fast, long = STEP * (1 + 0.16 * fast);
    const lean = (1 - go) * sin(PI * u) < 0.05 ? 1 : 0;
    for (let i = 0; i < L.n; i++) {
      const f = i / (L.n - 1), [z, y, a] = at(f, u, h, long, high, wide), top = u < 0.02 ? (1 - f) : 0, sway = 1.5 * top * top * sin(c * 2.1) * lean;
      _p.set(sway, y + L.w, -z - 1.2 * top * top * sin(c * 1.6) * lean); _q.setFromAxisAngle(X, -a); const r = L.r * (1 - 0.05 * sin(PI * clamp(a / PI, 0, 1))); _s.set(r, r * (1 + 0.5 * fast * sin(a)), r); D.rings.setMatrixAt(i, _m.compose(_p, _q, _s));
    }
    D.rings.instanceMatrix.needsUpdate = true;
    // its eyes: on the end that goes first, until that is over the top and going down; then on the other end, as it comes up
    const front = u < 0.64, eye = (o, f, on) => { const [z, y, a] = at(f, u, h, long, high, wide), k = o === P.front ? a : PI - a, sg = o === P.front ? 1 : -1; o.visible = on > 0.02; if (!o.visible) return; const nf = sin(k) * sg, nu = cos(k), up = lerp(0.60, 1.06, clamp(k / 2.4, 0, 1)), tall = lerp(1.2, 3.4, clamp((k - 1.6) / 1.4, 0, 1));
      o.position.set(0, y + Math.max(0, nu) * 1.6 + tall, -(z + nf * 1.8 + up * L.r)); o.rotation.x = 0.35 * nu - 0.5 * nf; o.scale.setScalar(on * (sin(c * 0.9 + s) > 0.985 ? 0.8 : 1)); };
    eye(P.front, 0, front ? clamp((0.64 - u) * 10, 0, 1) : 0); eye(P.back, 1, front ? 0 : clamp((u - 0.64) * 8, 0, 1));
  }
});
