// The Dimension Rift (the 'rift' card, 2026-12-22), after the owner's picture: panes of black glass, broken, with violet light at every edge.
//   riftshard  the shard a star sets down: a jagged five-pointed star of black glass, cut to a ridge down each point, splinters turning round it
//   riftglass  the broken floor round the hole: panes knocked up out of it, some black, some clear violet, hanging in the air and slowly turning
// (The hole itself lies flat on the floor: fx.mjs, kind 30.)
//
// t (index.html's dimRift3d): x, y, z, s (the shard's radius, or the hole's), yaw, pose: riftshard {t: its clock, hot: 0-1 how far it is pulled}, riftglass {t, seed, up: 0-1 how far the panes
// have flown up, seal: 0-1 how far the hole has closed (they settle lower)}
import { Mesh, Group, BufferGeometry, BufferAttribute, MeshPhysicalMaterial, MeshBasicMaterial, Color, DoubleSide, SRGBColorSpace } from 'three';

const rgb = (r, g, b) => new Color().setRGB(r, g, b, SRGBColorSpace);
const black = () => new MeshPhysicalMaterial({ color: rgb(0.06, 0.03, 0.11), roughness: 0.08, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.5, emissive: rgb(0.16, 0.03, 0.34), emissiveIntensity: 0.55, flatShading: true, side: DoubleSide });
const violet = () => new MeshPhysicalMaterial({ color: rgb(0.5, 0.2, 0.95), roughness: 0.06, clearcoat: 1, clearcoatRoughness: 0.03, envMapIntensity: 1.4, emissive: rgb(0.45, 0.12, 0.95), emissiveIntensity: 0.6, flatShading: true, side: DoubleSide, transparent: true, opacity: 0.8 });
const light = () => new MeshBasicMaterial({ color: rgb(0.86, 0.6, 1), toneMapped: false });
const geo = tris => { const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array(tris.flat(2)), 3)); g.computeVertexNormals(); return g; };
const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], unit = a => { const l = Math.hypot(...a) || 1; return a.map(v => v / l); };
function bar(T, a, b, w) {             // a thin bar of light from a to b
  const d = unit(sub(b, a)), u = unit(cross(d, Math.abs(d[1]) > 0.9 ? [1, 0, 0] : [0, 1, 0])), v = cross(d, u), at = (p, i) => { const c = Math.cos(i * 2.0944) * w, s = Math.sin(i * 2.0944) * w; return [p[0] + u[0] * c + v[0] * s, p[1] + u[1] * c + v[1] * s, p[2] + u[2] * c + v[2] * s]; };
  for (let i = 0; i < 3; i++) { const p = at(a, i), q = at(a, i + 1), r = at(b, i), s = at(b, i + 1); T.push([p, q, r], [q, s, r]); }
}
function pane(P, hi, lo, w, tri, edge) {   // a pane cut to a ridge: its outline P [[x, z]...], its top hi above the middle, its edge lo thick; the light along its outline and ridges
  const n = P.length, cx = P.reduce((s, p) => s + p[0], 0) / n, cz = P.reduce((s, p) => s + p[1], 0) / n, top = [cx, hi, cz], bot = [cx, -hi * 0.5, cz];
  for (let i = 0; i < n; i++) {
    const a = P[i], b = P[(i + 1) % n], A = [a[0], lo, a[1]], B = [b[0], lo, b[1]], C = [a[0], -lo, a[1]], D = [b[0], -lo, b[1]];
    tri.push([top, B, A], [bot, C, D], [A, B, D], [A, D, C]); bar(edge, A, B, w); if (!(i % 2)) bar(edge, top, A, w * 0.45);
  }
}
const H = n => { const v = Math.sin(n * 127.1 + 3.7) * 43758.5453; return v - Math.floor(v); };
function mesh(tris, m, shadow) { const o = new Mesh(geo(tris), m); o.castShadow = !!shadow; o.receiveShadow = false; o.frustumCulled = false; return o; }
export const SHARD = {
  make() {
    const g = new Group(), star = new Group(), tri = [], edge = [], P = [];
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5 + (H(i) - 0.5) * 0.14, r = i % 2 ? 0.46 + 0.06 * H(i + 20) : 0.94 + 0.12 * (H(i + 40) - 0.5); P.push([Math.cos(a) * r, Math.sin(a) * r]); }
    pane(P, 0.3, 0.05, 0.034, tri, edge); star.add(mesh(tri, black(), true), mesh(edge, light())); g.add(star);
    const bits = [];
    for (let i = 0; i < 5; i++) { const t = [], e = [], s = 0.13 + 0.08 * H(i + 60); pane([[-s, -s * 0.5], [s * 0.3, -s], [s * 1.1, s * 0.4], [-s * 0.2, s * 0.9]], s * 0.3, 0.02, 0.013, t, e); const b = new Group(); b.add(mesh(t, i % 2 ? black() : violet()), mesh(e, light())); g.add(b); bits.push(b); }
    g.userData = { star, bits }; return g;
  },
  pose(I, t) {
    const U = I.root.userData, p = t.pose || {}, c = (p.t || 0) % 600, hot = p.hot || 0;
    I.hold.position.set(t.x || 0, t.z || 0, t.y || 0); I.hold.rotation.set(0, 0, 0); I.hold.scale.setScalar(t.s || 1);
    U.star.rotation.set(0.2 + 0.1 * Math.sin(c * 1.3), -(t.yaw || 0), 0.1 * Math.sin(c * 1.7 + 1));
    U.bits.forEach((b, i) => { const a = i * 1.2566 + c * (0.55 + 1.6 * hot) + (t.yaw || 0) * 0.3, r = 1.12 - 0.2 * hot + 0.07 * Math.sin(c * 1.9 + i * 2); b.position.set(Math.cos(a) * r, 0.12 * Math.sin(c * 2.3 + i * 1.7), Math.sin(a) * r); b.rotation.set(c * 0.9 + i, c * 0.7 + i * 2, 0.4 * i); });
  }
};
const PANES = 11;
export const GLASS = {
  make() {
    const g = new Group(), L = [];
    for (let i = 0; i < PANES; i++) {
      const t = [], e = [], s = 0.13 + 0.15 * H(i + 7), k = 0.45 + 0.3 * H(i + 90);
      pane([[-s * k, s * (0.5 + 0.3 * H(i))], [-s * k * 0.7, -s * 0.5], [s * 0.2 * H(i + 3), -s * 1.2], [s * k, -s * 0.2], [s * k * 0.6, s * 0.7]], s * 0.1, 0.012, 0.008, t, e);
      const b = new Group(); b.add(mesh(t, i % 3 === 1 ? violet() : black(), true), mesh(e, light())); g.add(b); L.push(b);
    }
    g.userData = { L }; return g;
  },
  pose(I, t) {
    const p = t.pose || {}, c = (p.t || 0) % 600, up = p.up || 0, seal = p.seal || 0;
    I.hold.position.set(t.x || 0, t.z || 0, t.y || 0); I.hold.rotation.set(0, 0, 0); I.hold.scale.setScalar(t.s || 1);
    I.root.userData.L.forEach((b, i) => {
      const a = i * 6.2832 / PANES + 0.4 * (H(i + 31) - 0.5) + (p.seed || 0) + 0.03 * Math.sin(c * 0.7 + i), r = (0.94 + 0.2 * H(i + 51)) * (0.7 + 0.3 * up), tip = (0.35 + 0.35 * H(i + 71)) * (1 - 0.45 * seal);
      b.visible = up > 0.02; b.scale.setScalar(Math.max(0.01, up)); b.position.set(Math.cos(a) * r, (0.1 + 0.16 * H(i + 11)) * up * (1 - 0.4 * seal) + 0.02 * Math.sin(c * 1.4 + i * 2.1), Math.sin(a) * r);
      b.rotation.order = 'YXZ'; b.rotation.set(tip + 0.08 * Math.sin(c * 1.1 + i), -a - Math.PI / 2 + 0.1 * Math.sin(c * 0.6 + i * 3), 0.12 * Math.sin(c * 0.9 + i * 1.3));   // (each one's point toward the middle, its back tipped up)
    });
  }
};
