// The 3D arena: a real scene the arena is drawn in, seen through a real camera (built into js/arena3d.js by tools/arena3d/build.mjs).
//
// The game itself stays on its flat board (x across, y down the board toward your end, z up off the floor). Here that board lies on
// the floor of a three.js scene: board x is the scene's x, board z (up) its y, board y its z. The board's flat drawings (ink, marks,
// pools, what's whose) are the floor's own picture, so they lie on it in true perspective; everything that stands on the floor or
// flies over it is its own 3D model, placed where the board says, lit by one sun that casts real shadows, and in front of or behind
// the others as it really is. The camera is js/camera.js's own (the same eye, angle and lens), so what's drawn, where a touch lands
// and where the game's tags float all agree; changing the view is only ever changing that camera.
//
// A model is a GLB made by tools/blender/arena_models.py (its front -Z, up +Y, its foot on y = 0, in its own unit) and a size here.
// How it moves, where it has moving parts (the crawler's legs), is its rig below. A new card's model needs only those two.
//
//   LFArena3D.start(canvas, models)   models: {name: base64 GLB, ..., crawlerRig: {...}} (js/arena-models.js); resolves when ready
//   LFArena3D.draw(frame)             frame: {cam (js/camera.js, a perspective one), px: [w, h] canvas pixels,
//                                       floor: {cv, x, y, w, h} the floor's picture and the board rect it covers,
//                                       bg: {cv, key} or null, a picture behind it all (the chamber), things: [thing, ...]}
//   thing: {key (anything, the same object each frame), m: model name, x, y, z, yaw (radians, clockwise seen from above, 0 = facing
//           up the board), s: scale (board units per model unit) or sc: [sx, sy, sz], pose: the rig's own, tint: [r, g, b, a] (its
//           colour drawn toward rgb by a), glow: [r, g, b] added light, alpha: 0-1}
import {
  WebGLRenderer, Scene, Camera, Object3D, Box3, Mesh, PlaneGeometry, MeshBasicMaterial, ShadowMaterial, CanvasTexture,
  DirectionalLight, HemisphereLight, PMREMGenerator, Matrix4, Vector3, Quaternion, Color, SRGBColorSpace, LinearFilter,
  ClampToEdgeWrapping, NeutralToneMapping, PCFShadowMap, DoubleSide
} from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';

const SUN = new Vector3(-0.3, 1, -0.4).normalize();   // toward the sun: shadows fall down the board and to the right, as the game's always have
const RIG_UNIT = new Matrix4().set(1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 0, 0, 1);   // a rig's own axes (x right, y forward, z up) to the scene's
const RIG_UNIT_INV = RIG_UNIT.clone().invert();

let R = null, env = null, err = null, ready = false;
const scene = new Scene(), eye = new Camera();
eye.matrixAutoUpdate = false; eye.matrixWorldAutoUpdate = false;
const tpl = {};                       // name: {root, rig}
const live = new Map();               // thing.key: an instance in the scene
let floor = null, shade = null, sun = null, bgTex = null, bgKey = null, rigs = {};

function texFor(cv, old) {            // a canvas as a texture, made again only when it changes size
  if (old && old.image === cv && old.w === cv.width && old.h === cv.height) { old.needsUpdate = true; return old; }
  if (old) old.dispose();
  const t = new CanvasTexture(cv);
  t.colorSpace = SRGBColorSpace; t.minFilter = LinearFilter; t.magFilter = LinearFilter; t.generateMipmaps = false;
  t.wrapS = t.wrapT = ClampToEdgeWrapping; t.anisotropy = R.capabilities.getMaxAnisotropy();
  t.w = cv.width; t.h = cv.height;
  return t;
}

function build() {
  // the floor: the board's picture, unlit, so its colours are exactly the game's; over it, the shadows things cast on it
  floor = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ transparent: true, toneMapped: false, depthWrite: true }));
  floor.rotation.x = -Math.PI / 2; floor.renderOrder = -2;
  shade = new Mesh(new PlaneGeometry(1, 1), new ShadowMaterial({ color: 0x1c2a31, opacity: 0.3, depthWrite: false }));
  shade.rotation.x = -Math.PI / 2; shade.position.y = 0.05; shade.receiveShadow = true; shade.renderOrder = -1;
  shade.material.polygonOffset = true; shade.material.polygonOffsetFactor = -1; shade.material.polygonOffsetUnits = -1;
  scene.add(floor, shade);
  scene.add(new HemisphereLight(0xffffff, 0x7d878e, 0.85));
  sun = new DirectionalLight(0xfff8ee, 1.75);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  const sc = sun.shadow.camera; sc.left = -700; sc.right = 700; sc.top = 700; sc.bottom = -700; sc.near = 10; sc.far = 3000;
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.6; sun.shadow.radius = 2.5;
  scene.add(sun, sun.target);
  env = new PMREMGenerator(R).fromScene(new RoomEnvironment(), 0.04).texture;   // soft reflections of a bright room, for the painted models
  scene.environment = env; scene.environmentIntensity = 0.4;
}

function b64(s) { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u.buffer; }

async function start(canvas, models) {
  try {
    R = new WebGLRenderer({ canvas, alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: 'high-performance' });
    R.setPixelRatio(1); R.outputColorSpace = SRGBColorSpace; R.toneMapping = NeutralToneMapping;   // the models' highlights roll off instead of burning white (the floor is left exactly as drawn)
    R.shadowMap.enabled = true; R.shadowMap.type = PCFShadowMap;
    R.setClearColor(0x000000, 0);
    build();
    rigs = { crawler: models.crawlerRig };
    const loader = new GLTFLoader();
    await Promise.all(Object.entries(models).filter(([k, v]) => typeof v === 'string').map(([name, data]) =>
      loader.parseAsync(b64(data), '').then(g => { tpl[name] = prepare(name, g.scene); })));
    ready = true;
  } catch (e) { err = e; ready = false; throw e; }
}

function prepare(name, root) {        // a model as loaded: cast and catch shadows; the crawler's glow seam made to light up
  let top = null;
  root.updateMatrixWorld(true);
  const box = new Box3().setFromObject(root), size = box.getSize(new Vector3());
  root.traverse(o => {
    if (o.isMesh && !o.isSkinnedMesh) {   // its highest point (the bomb's fuse cap)
      const P = o.geometry.attributes.position, v = new Vector3();
      for (let i = 0; i < P.count; i++) { v.fromBufferAttribute(P, i).applyMatrix4(o.matrixWorld); if (!top || v.y > top.y) top = v.clone(); }
    }
  });
  root.traverse(o => {
    if (!o.isMesh) return;
    o.castShadow = true; o.receiveShadow = true;
    o.frustumCulled = false;          // skinned: its bones move it beyond its resting bounds
    const m = o.material;
    if (o.geometry.attributes._em) {
      m.side = DoubleSide;
      m.onBeforeCompile = sh => {
        sh.uniforms.uSeam = m.userData.seam = m.userData.seam || { value: new Color(0, 0, 0) };
        sh.vertexShader = 'attribute float _em;\nvarying float vEm;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvEm = _em;');
        sh.fragmentShader = 'uniform vec3 uSeam;\nvarying float vEm;\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += uSeam * vEm;');
      };
      m.customProgramCacheKey = () => 'seam';
    }
  });
  return { root, size: [size.x, size.y, size.z], top };
}

function instance(name) {            // a copy of a model of its own (its own materials, so it can be tinted or fade alone)
  const t = tpl[name]; if (!t) return null;
  const root = cloneSkinned(t.root), mats = [];
  root.traverse(o => {
    if (!o.isMesh) return;
    const m0 = o.material, m = m0.clone();
    if (m0.userData.seam !== undefined || o.geometry.attributes._em) { m.onBeforeCompile = m0.onBeforeCompile; m.customProgramCacheKey = m0.customProgramCacheKey; m.userData = { seam: { value: new Color(0, 0, 0) } }; }
    o.material = m; mats.push({ m, color: m.color.clone(), emissive: m.emissive ? m.emissive.clone() : null });
  });
  const hold = new Object3D(); hold.add(root);
  const inst = { name, hold, root, mats, bones: null, seen: 0 };
  if (name === 'crawler') inst.bones = rigBones(root);
  scene.add(hold);
  return inst;
}

// ---------------------------------------------------------------- the rigs: how each model's moving parts move
function rigBones(root) {            // each bone as it rests, in the space of what it hangs from
  root.updateMatrixWorld(true);
  const toRoot = root.matrixWorld.clone().invert(), B = {};
  root.traverse(o => {
    if (!o.isBone) return;
    const par = o.parent.matrixWorld.clone().premultiply(toRoot);   // its parent, in the model's own space
    B[o.name] = { bone: o, rest: o.matrix.clone(), par, parInv: par.clone().invert() };
    o.matrixAutoUpdate = false;
  });
  return B;
}
const _m = new Matrix4(), _a = new Matrix4(), _q = new Quaternion(), _v = new Vector3();
function setBone(B, name, Drig) {     // move a bone by Drig, a change in the rig's own space (x right, y forward, z up)
  const b = B[name]; if (!b) return;
  _m.copy(RIG_UNIT).multiply(Drig).multiply(RIG_UNIT_INV);          // the same change in the model's space
  _a.copy(b.parInv).multiply(_m).multiply(b.par);                     // and in its parent's
  b.bone.matrix.copy(_a).multiply(b.rest);
  b.bone.matrixWorldNeedsUpdate = true;
}
const T = (x, y, z) => new Matrix4().makeTranslation(x, y, z);
const about = (p, M) => T(p[0], p[1], p[2]).multiply(M).multiply(T(-p[0], -p[1], -p[2]));
const RX = a => new Matrix4().makeRotationX(a), RY = a => new Matrix4().makeRotationY(a), RZ = a => new Matrix4().makeRotationZ(a);

// The Acid Crawler, moving as its sprite sheet was drawn (tools/sprites/crawler-render.mjs): pose {walk: 0-1 through a stride or null
// standing, chew 0-1 jaws closing, yaw/nod/roll: the head looking round, swell: the abdomen's size (1 empty)}
function crawlerPose(inst, p) {
  const G = rigs.crawler, B = inst.bones, walking = p.walk != null, ph = (p.walk || 0) * 2 * Math.PI, bob = walking ? Math.sin(ph * 2) * 0.8 : 0;
  G.limbs.forEach((l, k) => {
    let D;
    if (l.jaw) D = about(l.hip, RZ(-Math.sign(l.hip[0]) * (p.chew || 0) * 0.45));   // mandibles swing in toward the middle and back
    else if (walking) {               // legs swing about their hips, lifted while they swing forward
      const s = Math.sin(ph + l.phase), lift = Math.max(0, Math.cos(ph + l.phase)) * 7;
      D = T(0, 0, lift).multiply(about(l.hip, RZ(s * 0.34 * (l.side === 'L' ? 1 : -1))));
    } else D = new Matrix4();
    setBone(B, 'L' + k, D);
  });
  setBone(B, 'body', T(0, 0, bob));
  setBone(B, 'head', T(0, 0, bob).multiply(about(G.neck, RZ(-(p.yaw || 0)).multiply(RX(-(p.nod || 0))).multiply(RY(-(p.roll || 0))))));
  const s = p.swell || 1, sway = walking ? Math.sin(ph * 2 + 0.6) * 0.6 : 0;
  setBone(B, 'abd', T(0, sway, bob * 1.6).multiply(about(G.ped, new Matrix4().makeScale(s, s, s))));
}

// The Bouncy Bomb: pose {track: true, it rolls as far as it moves (the way it moves, without slipping), or dir: the way it is rolled
// (radians, board: 0 is +x, 90° is +y) and roll: how far (radians); sq: 0-1 squashed against what it bounced off, n: [nx, ny] that thing's normal}
function bombPose(inst, p, t) {
  const r = inst.root;
  if (p.track) {
    const last = inst.last; inst.last = { x: t.x, y: t.y };
    inst.q = inst.q || new Quaternion();
    if (last) {
      const dx = t.x - last.x, dy = t.y - last.y, d = Math.hypot(dx, dy);
      if (d > 1e-6 && d < 80) inst.q.premultiply(_q.setFromAxisAngle(new Vector3(dy / d, 0, -dx / d), d / (t.s || 1)));   // about the floor's line across its way
    }
    r.quaternion.copy(inst.q);
  } else {
    inst.last = null;
    _v.set(Math.cos(p.dir || 0), 0, Math.sin(p.dir || 0));
    r.quaternion.setFromAxisAngle(new Vector3(0, 1, 0).cross(_v).normalize(), p.roll || 0);
  }
  const k = p.sq || 0;
  if (k > 0 && p.n) {                 // squashed along the normal of what it hit, bulging the other ways
    const a = Math.atan2(p.n[1], p.n[0]);
    inst.squash = inst.squash || new Object3D();
    if (r.parent !== inst.squash) { inst.hold.remove(r); inst.squash.add(r); inst.hold.add(inst.squash); }
    inst.squash.matrixAutoUpdate = false;
    const Ry = new Matrix4().makeRotationY(-a), Ri = new Matrix4().makeRotationY(a);
    inst.squash.matrix.copy(Ry).multiply(new Matrix4().makeScale(1 - 0.32 * k, 1 + 0.16 * k, 1 + 0.16 * k)).multiply(Ri);
  } else if (inst.squash) inst.squash.matrix.identity();
}

const POSE = { crawler: crawlerPose, bomb: bombPose };

// ---------------------------------------------------------------- the camera: js/camera.js's own
function aim(c) {
  const th = c.deg * Math.PI / 180, sn = Math.sin(th), cs = Math.cos(th), P = c.eye;
  const m = new Matrix4().makeBasis(new Vector3(1, 0, 0), new Vector3(0, sn, -cs), new Vector3(0, cs, sn)).setPosition(P.x, P.z, P.y);
  eye.matrixWorld.copy(m); eye.matrixWorldInverse.copy(m).invert();
  const dist = Math.hypot(P.x - c.W / 2, P.y - c.H / 2, P.z), n = dist * 0.2, f = dist * 3, F = c.F;
  eye.projectionMatrix.makePerspective(-n * c.cx / F, n * (c.cw - c.cx) / F, n * c.cy / F, n * (c.cy - c.ch) / F, n, f);
  eye.projectionMatrixInverse.copy(eye.projectionMatrix).invert();
  const mid = new Vector3(c.W / 2, 0, c.H / 2);                     // the sun's shadow box, round the board
  sun.target.position.copy(mid); sun.position.copy(mid).addScaledVector(SUN, 1500); sun.target.updateMatrixWorld(); sun.updateMatrixWorld();
}

function draw(f) {
  if (!ready) return false;
  const [w, h] = f.px;
  const cvs = R.domElement;
  if (cvs.width !== w || cvs.height !== h) R.setSize(w, h, false);
  aim(f.cam);
  const fl = f.floor;
  floor.material.map = texFor(fl.cv, floor.material.map); floor.material.needsUpdate = floor.material.map !== floor.material._map; floor.material._map = floor.material.map;
  floor.scale.set(fl.w, fl.h, 1); floor.position.set(fl.x + fl.w / 2, 0, fl.y + fl.h / 2);
  shade.scale.set(fl.w, fl.h, 1); shade.position.set(fl.x + fl.w / 2, 0.05, fl.y + fl.h / 2);
  if (f.bg) { if (bgKey !== f.bg.key || !bgTex) { bgTex = texFor(f.bg.cv, bgTex); bgKey = f.bg.key; } scene.background = bgTex; }
  else scene.background = null;
  const stamp = (live.stamp = (live.stamp || 0) + 1);
  for (const t of f.things) {
    let I = live.get(t.key);
    if (I && I.name !== t.m) { scene.remove(I.hold); I = null; }
    if (!I) { I = instance(t.m); if (!I) continue; live.set(t.key, I); }
    I.seen = stamp; I.hold.visible = true;
    I.hold.position.set(t.x, t.z || 0, t.y);
    I.hold.rotation.set(0, -(t.yaw || 0), 0);
    if (t.sc) I.hold.scale.set(t.sc[0], t.sc[1], t.sc[2]); else I.hold.scale.setScalar(t.s || 1);
    if (POSE[t.m]) POSE[t.m](I, t.pose || {}, t);
    for (const q of I.mats) {
      q.m.color.copy(q.color); if (t.tint && t.tint[3] > 0) q.m.color.lerp(_c.setRGB(t.tint[0], t.tint[1], t.tint[2], SRGBColorSpace), t.tint[3]);
      if (q.emissive) { q.m.emissive.copy(q.emissive); if (t.glow) q.m.emissive.add(_c.setRGB(t.glow[0], t.glow[1], t.glow[2], SRGBColorSpace)); }
      if (q.m.userData.seam) q.m.userData.seam.value.setRGB(0.55, 0.95, 0.12, SRGBColorSpace).multiplyScalar(t.seam == null ? 0.55 : t.seam);
      const a = t.alpha == null ? 1 : t.alpha;
      if ((a < 1) !== q.m.transparent) { q.m.transparent = a < 1; q.m.needsUpdate = true; }
      q.m.opacity = a;
    }
  }
  for (const [k, I] of live) if (I.seen !== stamp) { scene.remove(I.hold); live.delete(k); }
  R.render(scene, eye);
  return true;
}
const _c = new Color();

function project(x, y, z = 0) {       // where a board point lands on the canvas (canvas pixels): for the tests
  const v = new Vector3(x, z, y).project(eye), c = R.domElement;
  return { x: (v.x + 1) / 2 * c.width, y: (1 - v.y) / 2 * c.height };
}
function size(name) { const t = tpl[name]; return t ? t.size : [1, 1, 1]; }   // a model's extent along x, up and z, in its own units
function tip(key) {                  // the bomb's fuse cap where it is now (board units: x, y, z up), or null when it's round the back
  const I = live.get(key), t = I && tpl[I.name]; if (!t || !t.top) return null;
  I.hold.updateMatrixWorld(true);
  const w = t.top.clone().applyMatrix4(I.root.matrixWorld), c = new Vector3().setFromMatrixPosition(I.hold.matrixWorld);
  const toEye = new Vector3().setFromMatrixPosition(eye.matrixWorld).sub(c).normalize();
  return w.clone().sub(c).normalize().dot(toEye) > -0.15 ? { x: w.x, y: w.z, z: w.y } : null;
}
function info() {
  return { ready, error: err && String(err), models: Object.keys(tpl), live: live.size, calls: R ? R.info.render.calls : 0, tris: R ? R.info.render.triangles : 0,
    things: [...live.values()].map(I => I.name) };
}

window.LFArena3D = { start, draw, project, info, size, tip, get ready() { return ready; }, get error() { return err; },
  set shadows(on) { if (sun) sun.castShadow = !!on; }, get shadows() { return !!(sun && sun.castShadow); } };   // shadows: off only to test them
