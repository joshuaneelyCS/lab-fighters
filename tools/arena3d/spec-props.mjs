// What two of the specialization wheel's characters (js/ui/spec.js) have with them: the Reactive one its flask (the outline of the owner's own "Green Chemistry Flask",
// js/flask-model.js), the Biotic one a watering can and the plant it is so proud of. Made of three.js's own surfaces, a few draw calls each, and only once the wheel wants them.
//
//   spec-flask, spec-can    held: x, y, z, yaw, s: the ROBOT's place (as the bot's); at: a 4x4 in the robot's own units and axes (x its left, y its back, z up), from the thing's own to where
//                           its hand has it (js/ui/spec.js: the hand's joint and LFProps.seat). Their own axes: z the way the thumb points, -y away from the hand.
//       flask: {t, fill: 0-1, hot: 0-1 about to go, pop: seconds since it went off (or null)}     can: {t, pour: 0-1}
//   spec-plant              x, y, z, yaw, s: its pot's foot; {t, grow: 0-1, bloom: 0-1, happy: 0-1}
import { Group, Mesh, InstancedMesh, LatheGeometry, SphereGeometry, TubeGeometry, CatmullRomCurve3, CylinderGeometry, MeshStandardMaterial, MeshBasicMaterial, Vector2, Vector3, Matrix4, Quaternion, DoubleSide } from 'three';

const clamp = (v, a, b) => Math.min(b, Math.max(a, v)), ramp = (a, b, t) => { const k = clamp((t - a) / (b - a), 0, 1); return k * k * (3 - 2 * k); }, V = (...a) => new Vector3(...a);
const UP = V(0, 1, 0), _m = new Matrix4(), _q = new Quaternion(), _p = V(0, 0, 0), _s = V(1, 1, 1), _d = V(0, 0, 0), Z = V(0, 0, 1);
const PROF = [[0, -0.998], [0.80, -0.995], [0.8848, -0.943], [0.9006, -0.865], [0.8987, -0.826], [0.876, -0.76], [0.7675, -0.52], [0.6604, -0.28], [0.5536, -0.04], [0.4454, 0.2], [0.3358, 0.44], [0.2634, 0.6], [0.2388, 0.6632], [0.2293, 0.7264], [0.2306, 0.7896], [0.2342, 0.8528], [0.2564, 0.916], [0.2897, 0.9792]];
const LEVEL = 0.02, upZ = g => g.rotateX(Math.PI / 2);          // (a lathe turns round y: here z is up)
const lathe = (L, n = 28) => upZ(new LatheGeometry(L.map(([r, h]) => new Vector2(r, h)), n)), std = o => new MeshStandardMaterial(o), lit = c => new MeshBasicMaterial({ color: c, toneMapped: false });
const mesh = (g, m, shade = true) => { const o = new Mesh(g, m); o.castShadow = shade; o.receiveShadow = shade; return o; };
const many = (g, m, n) => { const o = new InstancedMesh(g, m, n); o.frustumCulled = false; return o; };
const tube = (P, r, n = 24, k = 10) => new TubeGeometry(new CatmullRomCurve3(P.map(p => V(...p))), n, r, k);

export function specProps(AXES) {
  // held in a robot's hand: the group is the robot's own space, `held` in it the thing's
  const inHand = (I, t) => {
    const D = I.root.userData; _m.compose(_p.set(t.x, t.z || 0, t.y), _q.setFromAxisAngle(UP, -(t.yaw || 0)), _s.setScalar(t.s || 1)).multiply(AXES);
    I.hold.matrixAutoUpdate = false; I.hold.matrix.copy(_m); I.hold.matrixWorldNeedsUpdate = true;
    D.held.visible = !!t.at; if (t.at) { D.held.matrixAutoUpdate = false; D.held.matrix.fromArray(t.at); D.held.matrixWorldNeedsUpdate = true; } return D;
  };
  const from = (D, x, y, z) => _p.set(x, y, z).applyMatrix4(D.held.matrix);

  return {
    'spec-flask': {
      lazy: true,
      make() {
        const g = new Group(), held = new Group(), glass = mesh(lathe(PROF), new MeshStandardMaterial({ color: 0xdff6ff, transparent: true, opacity: 0.3, roughness: 0.04, metalness: 0.1, envMapIntensity: 2.4, side: DoubleSide, depthWrite: false }), false);
        const rim = mesh(lathe([[0.235, 0.93], [0.30, 0.95], [0.325, 0.99], [0.30, 1.03], [0.235, 1.01]]), std({ color: 0xe9fbff, roughness: 0.08, envMapIntensity: 2 }), true), cut = PROF.filter(p => p[1] < LEVEL).map(([r, h]) => [r * 0.93, h * 0.985]); cut.push([0.52 * 0.93, LEVEL], [0, LEVEL]);
        const brew = mesh(lathe(cut), std({ color: 0x5fe01a, emissive: 0x3fb800, emissiveIntensity: 0.55, roughness: 0.18 }), true), foam = many(new SphereGeometry(1, 10, 8), std({ color: 0xd8ff9a, emissive: 0x7ddc1e, emissiveIntensity: 0.35, roughness: 0.4 }), 9);
        const drops = many(new SphereGeometry(1, 10, 8), std({ color: 0xb4ff3a, emissive: 0x74e010, emissiveIntensity: 0.9, roughness: 0.25 }), 26); glass.renderOrder = 3;
        held.add(brew, foam, rim, glass); g.add(held, drops); g.userData = { held, brew, foam, drops }; return g;
      },
      pose(I, t) {
        const D = inHand(I, t), p = t.pose || t, c = p.t || 0, hot = p.hot || 0, gone = p.pop, on = gone != null && gone >= 0 && gone < 1.5;
        D.brew.scale.z = 1; D.brew.material.emissiveIntensity = 0.5 + 1.1 * hot + 0.12 * Math.sin(c * 5); D.brew.material.emissive.setRGB(0.05 + 0.5 * hot, 0.48 + 0.2 * hot, 0);
        for (let i = 0; i < 9; i++) { const a = i * 2.4, r = 0.36 * Math.sqrt(i / 9), k = (0.10 + 0.05 * Math.sin(i * 7)) * (0.75 + 0.35 * Math.sin(c * (3 + i % 4) + i) + 1.5 * hot); D.foam.setMatrixAt(i, _m.makeScale(k, k, k).setPosition(Math.cos(a) * r, Math.sin(a) * r, LEVEL + k * 0.2 + 0.25 * hot * (1 - r))); }
        D.foam.instanceMatrix.needsUpdate = true; D.drops.visible = on;
        if (on) { const o = from(D, 0, 0, 1.02).clone(); for (let i = 0; i < 26; i++) { const rn = q => { const s = Math.sin(i * 12.99 + q * 78.23) * 43758.55; return s - Math.floor(s); }, a = i * 2.399 + rn(3), v = 3 + 24 * rn(1), up = 26 + 52 * rn(2), h = gone, k = Math.max(0.001, (0.55 + 0.75 * ((i * 0.71) % 1)) * (1 - ramp(0.55, 1.35, h))); D.drops.setMatrixAt(i, _m.makeScale(k, k, k * 1.25).setPosition(o.x + Math.cos(a) * v * h, o.y + Math.sin(a) * v * h, o.z + up * h - 72 * h * h)); } D.drops.instanceMatrix.needsUpdate = true; }
      }
    },
    'spec-can': {
      lazy: true,
      make() {
        const g = new Group(), held = new Group(), enamel = std({ color: 0x1fa863, roughness: 0.22, metalness: 0.05, envMapIntensity: 1.3 }), cream = std({ color: 0xfff3d6, roughness: 0.3 }), brass = std({ color: 0xe8b04a, roughness: 0.25, metalness: 0.85 });
        const body = mesh(lathe([[0, -4.6], [3.7, -4.6], [3.95, -4.3], [3.8, -3.8], [3.45, 2.2], [3.6, 2.5], [3.35, 2.75], [3.1, 2.4], [3.0, 1.4], [0, 1.4]], 32), enamel), band = mesh(lathe([[3.74, -1.9], [3.86, -1.75], [3.76, -0.2], [3.60, -0.05]], 32), cream); body.position.set(0, -7.2, 0); band.position.copy(body.position);
        const spout = mesh(tube([[0, -10.2, -2.9], [0, -13, -1.8], [0, -15.4, 1.0], [0, -17.6, 3.2]], 0.85), enamel), loop = mesh(tube([[0, -3.9, 1.9], [0, -1.6, 3.6], [0, 0, 2.2], [0, 0.1, -0.4], [0, -0.6, -2.8], [0, -3.5, -3.6]], 0.62), cream);
        const dir = V(0, -2.2, 2.2).normalize(), rose = mesh(new CylinderGeometry(1.9, 0.9, 1.7, 22), brass); rose.quaternion.setFromUnitVectors(UP, dir); rose.position.set(0, -18.1, 3.7);
        const drops = many(new SphereGeometry(1, 8, 6), std({ color: 0x8fdcff, emissive: 0x2f9ff0, emissiveIntensity: 0.55, roughness: 0.08 }), 30);
        held.add(body, band, spout, loop, rose); g.add(held, drops); g.userData = { held, drops }; return g;
      },
      pose(I, t) {
        const D = inHand(I, t), p = t.pose || t, c = p.t || 0, on = p.pour || 0; D.drops.visible = on > 0.02; if (!D.drops.visible) return;
        const o = from(D, 0, -18.8, 4.4).clone(), e = _d.set(0, -0.7, 0.7).transformDirection(D.held.matrix), floor = p.to == null ? 5 : p.to;
        for (let i = 0; i < 30; i++) { const u = (c * 2.6 + i / 30) % 1, h = u * 0.62, sp = 1.6 * ((i * 0.618) % 1 - 0.5), sq = 1.6 * ((i * 0.377) % 1 - 0.5), z = o.z + sq * 0.5 + e.z * 9 * h - 60 * h * h, k = z > floor && ((i * 0.77) % 1) < on ? 0.30 : 0.001; D.drops.setMatrixAt(i, _m.makeScale(k, k, k * 2.3).setPosition(o.x + sp + (e.x * 9 + sp * 1.2) * h, o.y + sq + (e.y * 9 + sq) * h, z)); }
        D.drops.instanceMatrix.needsUpdate = true;
      }
    },
    'spec-plant': {
      lazy: true,
      make() {
        const g = new Group(), clay = std({ color: 0xd9693a, roughness: 0.75 }), leaf = std({ color: 0x4fd04a, roughness: 0.45, emissive: 0x1d6a18, emissiveIntensity: 0.35, side: DoubleSide }), pink = std({ color: 0xff6fae, roughness: 0.42, emissive: 0xc02468, emissiveIntensity: 0.25 }), sun = std({ color: 0xffd23a, roughness: 0.5, emissive: 0xd08a00, emissiveIntensity: 0.4 });
        const pot = mesh(new LatheGeometry([[0, 0], [2.5, 0], [2.7, 0.2], [3.3, 3.7], [3.75, 3.75], [3.85, 4.0], [3.8, 5.0], [3.6, 5.15], [3.35, 5.0], [3.2, 4.4], [0, 4.4]].map(p => new Vector2(...p)), 30), clay), soil = mesh(new SphereGeometry(3.25, 20, 8, 0, 7, 0, 1.2), std({ color: 0x3a2116, roughness: 1 })); soil.scale.y = 0.28; soil.position.y = 4.1;
        const stem = new Group(), stalk = mesh(tube([[0, 0, 0], [0.5, 3, 0.2], [-0.3, 6.4, 0.5], [0.1, 9.2, 1.2]], 0.42), leaf), L = []; stem.position.y = 4.7; stem.add(stalk);
        const blade = new SphereGeometry(1, 14, 10); blade.translate(1, 0, 0); for (const [y, a, k] of [[1.6, 0.4, 2.9], [3.0, 2.9, 2.6], [5.4, 5.0, 2.1], [6.6, 1.5, 1.7]]) { const h = new Group(), b = mesh(blade, leaf); b.scale.set(k * 0.5, k * 0.07, k * 0.25); h.add(b); h.position.set(0, y, 0.2); h.rotation.order = 'YXZ'; h.rotation.y = a; stem.add(h); L.push(h); }
        const flower = new Group(), petal = new SphereGeometry(1, 14, 10); petal.translate(0, 0.95, 0); for (let i = 0; i < 7; i++) { const h = new Group(), b = mesh(petal, pink); b.scale.set(0.78, 1.15, 0.24); h.add(b); h.rotation.z = i / 7 * Math.PI * 2; flower.add(h); } const heart = mesh(new SphereGeometry(1.05, 16, 12), sun); heart.scale.z = 0.7; heart.position.z = 0.3; flower.add(heart); flower.position.set(0.1, 9.4, 1.4); flower.rotation.x = -0.35; stem.add(flower);
        g.add(pot, soil, stem); g.userData = { stem, L, flower }; return g;
      },
      pose(I, t) {
        const D = I.root.userData, p = t.pose || t, c = p.t || 0, g = clamp(p.grow || 0, 0, 1), b = p.bloom || 0, w = p.happy || 0;
        I.hold.position.set(t.x, t.z || 0, t.y); I.hold.rotation.set(0, -(t.yaw || 0), 0); I.hold.scale.setScalar(t.s || 1);
        D.stem.visible = g > 0.01; D.stem.scale.set(0.5 + 0.5 * g, Math.max(0.02, 0.1 + 0.9 * g), 0.5 + 0.5 * g); D.stem.rotation.z = (0.05 + 0.13 * w) * Math.sin(c * (1.7 + 4.2 * w)); D.stem.rotation.x = 0.04 * Math.sin(c * 1.3);
        D.L.forEach((h, i) => { const k = ramp(0.12 + i * 0.16, 0.42 + i * 0.18, g); h.scale.setScalar(Math.max(0.001, k)); h.rotation.z = 0.95 - 0.65 * k + 0.08 * Math.sin(c * 2 + i); });
        D.flower.visible = b > 0.01; D.flower.scale.setScalar(Math.max(0.001, b)); D.flower.rotation.z = 0.25 * w * Math.sin(c * 3.1);
      }
    }
  };
}
