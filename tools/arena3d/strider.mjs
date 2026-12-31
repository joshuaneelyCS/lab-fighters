// The Spore Strider (the 'strider' card, 2026-12-29): the owner's own Meshy model, the Glowcap Sproutbot (source_assets/strider/strider.blend), made light by tools/blender/arena_models.py
// strider and packed in js/arena-models.js. It comes as one solid skin; here it is hung on bones (made at load: strider.json says where its joints are) and moved:
//   it stands upright on the floor and faces the way it goes, so a match, seen from almost straight above, sees its cap and the feet that reach out from under it, and hardly ever its face
//   (the owner, 2026-12-30: "animate him as if he is actually on the playing field"). The bare back of its jar never shows from up there. Its feet, its arms and its cap: "How it moves", below
// and the spore it leaves where a wall stood: a small toadstool, that same cap on a stem over that same foot's roots.
//
// t (index.html's striderLook, things3d): x, y, z (the floor under it), s (how tall it is), pose: {dir: the way it faces (radians on the board: 0 is +x, 90 degrees is +y), t: its clock (s), seed,
// up: 0-1 how far it has come up, stride: how far a cycle of its legs takes it, bite: -1 (drawn back) to 1 (its cap down on what it eats), eat: 0-1 at a wall, air: 1 held or thrown, ow: 1 as it is hit,
// then dying away, show: 1 for its picture}. How it runs is worked out from where it is, frame by frame
// The spore's t (fungus3d): x, y, z, sc: its size each way, roll, seam: how bright it glows, alpha, tint: [r, g, b, how much]
import { Mesh, SkinnedMesh, Skeleton, Bone, Group, Vector3, Matrix4, Color, BufferGeometry, Uint16BufferAttribute, Float32BufferAttribute, LatheGeometry, Vector2, MeshStandardMaterial, SRGBColorSpace } from 'three';

const TAU = Math.PI * 2, mix = (a, b, k) => a + (b - a) * k, cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), sm = (a, b, x) => { const t = cl((x - a) / (b - a)); return t * t * (3 - 2 * t); }, V = a => new Vector3(...a);
const LEVEL = 0.40;                      // how far its cap is brought forward: in the owner's model it is pushed back off its face, on the field it sits level
let KIT = null;
function kit(tpl) {                      // the model with its bones worked out: which move each point of its skin, and how much. Bones: 0 its jar, 1 its cap, 2 and 3 its feet, 4 and 5 its arms, 6 and 7 its ankles, which go with its feet but never turn (so its legs don't twist)
  if (KIT) return KIT;
  let m = null; tpl.traverse(o => { if (o.isMesh) m = o; }); m.updateWorldMatrix(true, false);
  const g = m.geometry.clone(), J = window.LFArenaModels.facts.strider, W = g.attributes._part, A = g.attributes._along, n = g.attributes.position.count, si = new Uint16Array(n * 4), sw = new Float32Array(n * 4), at = g.attributes.position;
  for (let i = 0; i < n; i++) {
    const k = Math.round(W.getX(i)), a = k ? cl(A.getX(i)) : 0, o = i * 4, leg = k === 2 || k === 3, f = !leg ? 1 : k === 2 ? 1 - sm(0.055, 0.10, at.getY(i)) : sm(0.235, 0.31, at.getX(i));
    si[o] = 0; si[o + 1] = k; si[o + 2] = leg ? k + 4 : 0; sw[o] = 1 - a; sw[o + 1] = a * f; sw[o + 2] = a * (1 - f);
  }
  const cut = (geo, keep, about) => {    // some of its triangles, as a mesh of their own, measured from a point
    const ix = geo.index, P = geo.attributes.position, N = geo.attributes.normal, T = geo.attributes.uv, at = new Map(), p = [], q = [], t = [], I = [];
    for (let i = 0; i < ix.count; i += 3) { const f = [ix.getX(i), ix.getX(i + 1), ix.getX(i + 2)]; if (!f.every(keep)) continue; for (const v of f) { if (!at.has(v)) { at.set(v, p.length / 3); p.push(P.getX(v) - about[0], P.getY(v) - about[1], P.getZ(v) - about[2]); q.push(N.getX(v), N.getY(v), N.getZ(v)); t.push(T.getX(v), T.getY(v)); } I.push(at.get(v)); } }
    const o = new BufferGeometry(); o.setAttribute('position', new Float32BufferAttribute(p, 3)); o.setAttribute('normal', new Float32BufferAttribute(q, 3)); o.setAttribute('uv', new Float32BufferAttribute(t, 2)); o.setIndex(I); return o;
  };
  const P = g.attributes.position, cap = cut(g, v => Math.round(W.getX(v)) === 1, [J.neck[0], J.neck[1], J.neck[2]]), root = cut(g, v => Math.round(W.getX(v)) === 2 && P.getY(v) < 0.085 && P.getX(v) < -0.03, [J.feet[0][0], 0, J.feet[0][2]]);
  g.setAttribute('skinIndex', new Uint16BufferAttribute(si, 4)); g.setAttribute('skinWeight', new Float32BufferAttribute(sw, 4)); g.deleteAttribute('_part'); g.deleteAttribute('_along');
  const rest = [V(J.hip), V(J.neck), V(J.feet[0]), V(J.feet[1]), V(J.arms[0]), V(J.arms[1]), V(J.feet[0]), V(J.feet[1])];
  return KIT = { g, rest, cap, root, mat: m.material, inv: rest.map(p => new Matrix4().makeTranslation(-p.x, -p.y, -p.z)) };
}
function skin(K, U) {                    // its own paint, wet and glossy as Meshy has it, with the light the owner's picture gives its gills and the drops on its toes
  const m = K.mat.clone(); m.metalness = 0; m.metalnessMap = null; m.envMapIntensity = 1; if (m.map) { m.emissiveMap = m.map; m.emissive.setScalar(0.04); m.emissiveIntensity = 1; m.color.setRGB(0.74, 0.74, 0.74); }   // (deeper than its picture: the arena's light is bright)
  m.onBeforeCompile = sh => { sh.uniforms.uGills = U; sh.fragmentShader = 'uniform float uGills;\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n{ vec3 q = diffuseColor.rgb; float warm = smoothstep(0.015, 0.085, q.g - q.b) * smoothstep(0.10, 0.30, q.r); totalEmissiveRadiance += (q * 0.35 + vec3(0.30, 0.085, 0.0)) * warm * uGills; }'); };
  m.customProgramCacheKey = () => 'strider'; return m;
}
const _v = new Vector3();
// How it moves (2026-12-30, the owner: "He looks really janky", "I was imagining he'd be a smaller guy"). Nothing swings on a clock of its own:
//   its feet    stand on the floor: each is set down on a spot and stays on it, turned the way it was put, whatever its body does, until its next step carries it to the next. It steps as fast as it
//               really goes, whoever moves it
//   its body    faces where it goes; it rocks from foot to foot and twists with each step, dips as each lands, leans into its run and into a turn, and draws back before every bite
//   its cap and arms  ride on springs: they lag, overshoot and settle when it starts, stops, bites, lands or is hit
//   standing    it breathes, rocks a little and looks about
const spring = () => ({ x: 0, v: 0 }), go = (S, to, hz, z, dt) => { const w = hz * TAU, n = Math.max(1, Math.ceil(dt * 200)), h = dt / n; for (let i = 0; i < n; i++) { S.v += (w * w * (to - S.x) - 2 * z * w * S.v) * h; S.x += S.v * h; } return S.x; };
const ease = w => w * w * (3 - 2 * w), fr1 = x => ((x % 1) + 1) % 1;
const DUTY = 0.48;                       // how much of each of its steps a foot is down
const turnTo = (a, b) => Math.atan2(Math.sin(b - a), Math.cos(b - a)), dice = (n, k) => fr1(Math.sin(n * 127.1 + k * 311.7) * 43758.5);
export const STRIDER = {
  glb: 'strider',                        // (it is made from this model: tpl)
  make(tpl) {
    const K = kit(tpl), g = new Group(), turn = new Group(), U = { value: 0.8 }, bones = K.rest.map(p => { const b = new Bone(); b.position.copy(p); return b; });
    const o = new SkinnedMesh(K.g, skin(K, U)); o.castShadow = true; o.frustumCulled = false; for (const b of bones) o.add(b);
    o.bind(new Skeleton(bones, K.inv), new Matrix4()); turn.add(o); g.add(turn);
    g.userData = { turn, o, bones, K, U, yaw: 0, w: 0, ph: 0, gait: 0, vx: 0, vy: 0, ow: 0, up: 1, air: 0, bit: 0, feet: [0, 1].map(() => ({ x: 0, y: 0, r: 0, fx: 0, fy: 0, fr: 0, sw: false, lift: 0, u: 0.3 })), q: spring(), lx: spring(), lz: spring(), cx: spring(), cz: spring(), ch: spring(), look: spring(), a: [spring(), spring()], b: [spring(), spring()] };
    return g;
  },
  pose(I, t) {
    const D = I.root.userData, K = D.K, B = D.bones, p = t.pose || t, s = t.s || 1, c = p.t || 0, sd = p.seed || 0, up = p.up == null ? 1 : Math.max(0.02, p.up), bite = p.bite || 0, eat = p.eat || 0, air = p.air || 0, dir = p.dir || 0, X = t.x || 0, Y = t.y || 0;
    const new_ = D.t == null || c < D.t - 1e-6 || c - D.t > 0.3, dt = new_ ? 0 : Math.min(0.05, c - D.t); D.t = c;
    // how it really goes over the floor
    const px = D.X, py = D.Y; D.X = X; D.Y = Y; let kx = 0, ky = 0;
    if (new_) { D.vx = D.vy = D.gait = D.w = 0; for (const k of ['q', 'lx', 'lz', 'cx', 'cz', 'ch', 'look']) D[k].x = D[k].v = 0; }
    else if (dt > 1e-5) { const vx = (X - px) / dt, vy = (Y - py) / dt, far = Math.hypot(X - px, Y - py) > 16, k = 1 - Math.exp(-dt * 22), wx = D.vx, wy = D.vy; if (!far) { D.vx += (vx - D.vx) * k; D.vy += (vy - D.vy) * k; } else for (const f of D.feet) { f.x += X - px; f.y += Y - py; f.fx += X - px; f.fy += Y - py; } kx = (D.vx - wx) / s; ky = (D.vy - wy) / s; }
    const sp = Math.hypot(D.vx, D.vy), moves = sp > 7 && !air; D.gait += ((moves ? cl(sp / 60, 0.35, 1) : 0) - D.gait) * (1 - Math.exp(-dt * 13)); const G = D.gait, calm = (1 - G) * (1 - eat) * (1 - air);
    // the way it faces: where it goes; standing, it looks about (its body: its feet stay where they are)
    const face = Math.PI / 2 - dir, beat = Math.floor((c + sd) / 1.15), way = dice(beat, 3 + sd), glance = beat % 3 === 0 ? 0 : (beat % 3 === 1 ? 1 : -1) * (sd % 2 < 1 ? 1 : -1) * (0.45 + 0.5 * way);   // (ahead, one way, the other)
   
    if (new_) D.face = face; if (dt > 1e-5) D.w += (turnTo(D.face, face) / dt - D.w) * (1 - Math.exp(-dt * 14)); D.face = face; go(D.look, glance * calm, 1.9, 0.55, dt);
    const sF = Math.sin(face), cF = Math.cos(face), side = (x, y) => x * cF - y * sF, ahead = (x, y) => x * sF + y * cF;   // (a way over the board, as it sees it: to its side, before it)
    const rest = i => { const x = K.rest[2 + i].x * (1 + 0.04 * G) * s * up, z = (K.rest[2 + i].z + 0.03) * s * up; return [x * cF + z * sF, z * cF - x * sF]; };
    // its feet
    const ST = p.stride || 0.74 * s, off = D.feet.some((f, i) => { const r = rest(i); return f.sw || Math.hypot(f.x - X - r[0], f.y - Y - r[1]) > 0.09 * s || Math.abs(turnTo(f.r, face)) > 0.45; }), rate = moves ? Math.max(1.3, sp / ST) : off ? 2.6 : 0;
    if (new_ || air || up < 1 && !moves) { D.ph = p.ph && !air ? 0 : 0.24; D.feet.forEach((f, i) => { const r = rest(i); f.x = f.fx = X + r[0]; f.y = f.fy = Y + r[1]; f.r = f.fr = face; f.sw = false; f.lift = 0; f.u = 0.3; }); }
    else {
      const far = moves ? D.feet.reduce((v, f, i) => { const r = rest(i); return f.sw ? v : Math.max(v, Math.hypot(f.x - X - r[0], f.y - Y - r[1]) / s); }, 0) : 0;
      D.ph += dt * rate * (1 + 30 * cl(far - 0.25, 0, 0.12));   // (a leg stretched too far behind it steps the sooner)
      D.feet.forEach((f, i) => {
        const u = fr1(D.ph + i * 0.5), r = rest(i), lead = rate ? DUTY / rate / 2 : 0, tx = X + r[0] + (moves ? D.vx * lead : 0), ty = Y + r[1] + (moves ? D.vy * lead : 0); f.u = u;
        if (u < DUTY || !rate) { if (f.sw) { f.sw = false; f.x = tx; f.y = ty; f.r = face; } f.lift = 0; }
        else { if (!f.sw) { f.sw = true; f.fx = f.x; f.fy = f.y; f.fr = f.r; } const w = (u - DUTY) / (1 - DUTY), e = ease(w); f.x = mix(f.fx, tx, e); f.y = mix(f.fy, ty, e); f.r = f.fr + turnTo(f.fr, face) * e; f.lift = Math.sin(w * Math.PI) * (moves ? 0.6 + 0.4 * G : 0.6); }
        const ox = f.x - X - r[0], oy = f.y - Y - r[1], l = Math.hypot(ox, oy), m = 0.40 * s; if (l > m) { f.x = X + r[0] + ox * m / l; f.y = Y + r[1] + oy * m / l; }   // (no leg is longer than that)
      });
    }
    // what it feels: a start, a stop, a landing, a hit
    const kick = Math.hypot(kx, ky), ks = side(kx, ky), ka = ahead(kx, ky); D.q.v -= kick * 1.3; D.cz.v += ks * 2.4; D.cx.v -= ka * 2.4; for (const i of [0, 1]) { D.a[i].v += ks * (2.2 + i); D.b[i].v -= ka * (2 + i); }
    const ow = p.ow || 0; if (ow > D.ow + 0.3) { D.q.v -= 6; D.cz.v += (sd % 2 < 1 ? 5 : -5); D.lz.v += (sd % 2 < 1 ? -3 : 3); } D.ow = ow;
    if (D.up < 1 && up >= 1 || D.air && !air) { D.q.v -= 5; D.ch.v -= 5; } D.up = up; D.air = air;
    const hit = Math.max(0, bite) * eat, wind = Math.max(0, -bite) * eat; if (hit > 0.9 && !D.bit) { D.ch.v -= 4.5; D.q.v -= 2; } D.bit = hit > 0.9 ? 1 : 0;
    // its body, as it sees itself (roll: + tips it to its -x side; pitch: + tips it forward)
    const w1 = TAU * (D.ph - DUTY / 2), rock = Math.cos(w1), dip = Math.cos(2 * (TAU * D.ph) - 0.9), br = Math.sin(c * 3.1 + sd), perk = fr1((c + sd * 0.7) / 3.4) * 3.4, hopk = perk < 0.56 ? Math.abs(Math.sin(perk / 0.28 * Math.PI)) * calm : 0;
    go(D.lz, cl(-0.045 * D.w * G, -0.28, 0.28), 3, 0.42, dt); go(D.lx, 0.15 * G, 3, 0.42, dt); go(D.q, 0, 4.4, 0.32, dt);
    const roll = D.lz.x + 0.19 * G * rock + calm * (0.09 * Math.sin(c * 1.25 + sd) + 0.02 * Math.sin(c * 2.9 + sd)) + 0.22 * air * Math.sin(c * 7), pitch = D.lx.x + 0.05 * G * dip + 0.50 * hit - 0.30 * wind + 0.22 * air + 0.03 * calm * br;
    go(D.cz, roll, 3.4, 0.27, dt); go(D.cx, pitch, 3.4, 0.27, dt); const Q = cl(D.q.x - 0.075 * G * dip + 0.022 * br * calm + 0.09 * hopk + 0.10 * hit - 0.15 * wind, -0.32, 0.34); go(D.ch, Q * 1.2, 4.2, 0.26, dt);
    if (new_) { D.cz.x = roll; D.cx.x = pitch; }
    I.hold.position.set(X, t.z || 0, Y); I.hold.scale.setScalar(s * up); D.turn.rotation.set(0, face, 0);
    const b = B[0]; b.position.set(-0.05 * G * rock, K.rest[0].y - 0.022 * G * dip + 0.07 * hopk + 0.05 * air, -0.05 * G + 0.16 * hit - 0.10 * wind);
    b.rotation.set(pitch, D.look.x + 0.17 * G * Math.sin(w1), roll, 'YXZ'); b.scale.set(1 - 0.5 * Q, 1 + Q, 1 - 0.5 * Q); b.updateMatrix();
    const hang = (i, x, y, z) => { const o = B[i]; o.rotation.set(x, y, z); o.position.copy(_v.subVectors(K.rest[i], K.rest[0]).applyMatrix4(b.matrix)); o.quaternion.setFromEuler(o.rotation).premultiply(b.quaternion); return o; };   // (what rides on its jar)
    const lagZ = cl((D.cz.x - roll) * 1.5, -0.5, 0.5), lagX = cl((D.cx.x - pitch) * 1.4, -0.45, 0.45), H = cl(D.ch.x, -0.3, 0.32);
    hang(1, (p.show ? -0.10 : LEVEL) + lagX + 0.12 * hit - 0.10 * wind, 0, lagZ).scale.set(1 - 0.42 * H, 1 + H, 1 - 0.42 * H);
    for (const i of [0, 1]) { const A = D.a[i], C2 = D.b[i]; go(A, roll * 1.3 + 0.13 * G * Math.cos(w1 * 2 - 0.8 - i), 2.5 + 0.5 * i, 0.24, dt); go(C2, pitch + 0.12 * G * Math.sin(w1 * 2 - i * 1.4), 2.2 + 0.4 * i, 0.26, dt); const w = c * (2.1 + i * 0.5) + sd + i * 1.9, f = air * Math.sin(c * 17 + i * 2);
      hang(4 + i, cl((C2.x - pitch) * 1.8, -0.7, 0.7) + 0.10 * Math.sin(w * 0.8), 0.14 * Math.sin(w * 0.7 + 1), cl((A.x - roll) * 2.1, -0.8, 0.8) + (i ? -0.14 : 0.10) + 0.09 * Math.sin(w) + 0.45 * f - 0.35 * hit + 0.3 * wind); }
    // its feet, where they stand; the lifted one of the model is laid flat (show: as the model stands, one foot up, for its picture)
    for (const i of [0, 1]) {
      const o = B[2 + i], r = K.rest[2 + i], f = D.feet[i], flat = i && !p.show ? 1 : 0, land = f.u < DUTY ? Math.exp(-f.u / 0.07) * G : 0, kickz = air ? Math.sin(c * 15 + i * Math.PI) : 0, tap = i ? calm * (perk > 1.7 && perk < 2.4 ? Math.max(0, Math.sin((perk - 1.7) / 0.35 * Math.PI)) : 0) : 0, gx = f.x - X, gy = f.y - Y;
      const lx = p.show ? r.x : side(gx, gy) / (s * up) + 0.07 * tap, lz = p.show ? r.z + 0.05 : ahead(gx, gy) / (s * up) + 0.20 * kickz * air + 0.22 * tap;   // (tap: it feels the floor before it with its toes)
      const L = Math.max(f.lift, 0.5 * tap, 0.7 * air); o.position.set(lx, r.y + 0.17 * f.lift + 0.05 * tap + 0.10 * air - 0.055 * flat, lz); B[6 + i].position.copy(o.position);
      o.rotation.set(flat ? -1.15 + 0.35 * f.lift : 0.30 * f.lift + 0.25 * kickz * air, p.show ? 0 : turnTo(face, f.r), (i ? 1 : -1) * 0.22 * L - 0.10 * flat, 'YXZ'); o.scale.setScalar((1 - 0.24 * L + 0.13 * land) * (flat ? 1.18 : 1));
    }
    D.U.value = 0.75 + 0.12 * Math.sin(c * 2.3 + sd) + 0.45 * eat;
  }
};
export const SPORE = {
  glb: 'strider',
  make(tpl) {
    const K = kit(tpl), U = { value: 0.8 }, g = new Group(), turn = new Group(), lean = new Group(), m = skin(K, U), cream = new MeshStandardMaterial({ color: new Color().setRGB(0.66, 0.43, 0.31, SRGBColorSpace), roughness: 0.6, metalness: 0, emissive: new Color(0.03, 0.01, 0.0) });
    const add = (geo, mat, to) => { const o = new Mesh(geo, mat); o.castShadow = true; o.frustumCulled = false; to.add(o); return o; };
    const cap = add(K.cap, m, lean); cap.scale.setScalar(1.0); cap.position.set(0, 0.36, 0); add(new LatheGeometry([[0.17, 0], [0.12, 0.06], [0.095, 0.16], [0.10, 0.26], [0.14, 0.34], [0.20, 0.40]].map(q => new Vector2(...q)), 20), cream, lean); lean.rotation.x = -0.60;
    const root = add(K.root, m, turn); root.scale.setScalar(1.05); turn.add(lean); g.add(turn); g.userData = { turn, U, M: [m, cream], was: [m.color.clone(), cream.color.clone()], tint: new Color() };
    return g;
  },
  pose(I, t) {
    const D = I.root.userData, sc = t.sc || [t.s || 1, t.s || 1, t.s || 1], a = t.alpha == null ? 1 : t.alpha;
    I.hold.position.set(t.x || 0, t.z || 0, t.y || 0); I.hold.scale.set(sc[0], sc[1], sc[2]); D.turn.rotation.set(0, 0, t.roll || 0);
    D.M.forEach((m, i) => { m.color.copy(D.was[i]); if (t.tint) m.color.lerp(D.tint.setRGB(t.tint[0], t.tint[1], t.tint[2], SRGBColorSpace), t.tint[3]); if (m.transparent !== a < 1) { m.transparent = a < 1; m.needsUpdate = true; } m.opacity = a; });
    D.U.value = (t.seam == null ? 0.8 : t.seam) * a;
  }
};
