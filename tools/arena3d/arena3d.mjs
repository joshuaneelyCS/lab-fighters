// The 3D arena: a real scene the arena is drawn in, seen through a real camera (built into js/arena3d.js by tools/arena3d/build.mjs).
//
// The game itself stays on its flat board (x across, y down the board toward your end, z up off the floor). Here that board lies on
// the floor of a three.js scene: board x is the scene's x, board z (up) its y, board y its z. The board's flat drawings (ink, marks,
// pools, what's whose) are the floor's own picture, so they lie on it in true perspective; everything that stands on the floor or
// flies over it is its own 3D model, placed where the board says, lit by one light that casts real shadows (the sun through a window
// off the left wall, see LIT), and in front of or behind
// the others as it really is. The camera is js/camera.js's own (the same eye, angle and lens), so what's drawn, where a touch lands
// and where the game's tags float all agree; changing the view is only ever changing that camera.
//
// A model is a GLB made by tools/blender/arena_models.py (its front -Z, up +Y, its foot on y = 0, in its own unit) and a size here.
// How it moves, where it has moving parts (the crawler's legs), is its rig below. A new card's model needs only those two.
//
//   LFArena3D.start(canvas, models)   models: {name: base64 GLB, ..., crawlerRig: {...}} (js/arena-models.js); resolves when ready
//   LFArena3D.draw(frame)             frame: {cam (js/camera.js, a perspective one), px: [w, h] canvas pixels,
//                                       floor: {cv, x, y, w, h} the floor's picture and the board rect it covers,
//                                       bg: {cv, key} or null, a picture behind it all (the chamber), things: [thing, ...],
//                                       light: {lamp: [x, y, z up] where the window's light comes from (board units), board: [W, H]}}
//   LFArena3D.lightMask(img)          the map of the sunny patches on the board's floor (white in full sun), once
//   thing: {key (anything, the same object each frame), m: model name, x, y, z, yaw (radians, clockwise seen from above, 0 = facing
//           up the board), pitch (its front tipped up), roll (leaning to its right), s: scale (board units per model unit) or
//           sc: [sx, sy, sz] (across, up, front to back), pose: the rig's own, tint: [r, g, b, a] (its colour drawn toward rgb by a),
//           glow: [r, g, b] added light, light: how bright its own lights are (1 as made), seam: how bright its glowing parts are,
//           alpha: 0-1}
//   Some things are made here rather than loaded: an arm (a rubber hand's stretchy arm: pts, its curve's four control points in
//   board units [x, y, z], and r, its thickness), a socket (the metal ring it comes out of), a cap (the round of floor a rubber
//   hand pops off as it comes up: x, y, z its middle, yaw, pitch its tumble, s, top: a canvas of the floor's picture its top shows,
//   topKey changing when it does) and the gate (the striped wall across
//   the middle as a match starts: x, y the middle of its foot's front edge, w, h, d its size, face and top: canvases its front and
//   top show (the game paints them; faceKey changes when the face does), lamp: [r, g, b] its warning lamps, alpha).
import {
  WebGLRenderer, Scene, Camera, Object3D, Box3, Mesh, PlaneGeometry, MeshBasicMaterial, ShadowMaterial, CanvasTexture,
  SpotLight, HemisphereLight, PMREMGenerator, DataTexture, Texture, Vector2, NoColorSpace, Matrix4, Vector3, Quaternion, Color, SRGBColorSpace, LinearFilter,
  ClampToEdgeWrapping, NeutralToneMapping, PCFShadowMap, DoubleSide, FrontSide, BufferGeometry, BufferAttribute,
  MeshStandardMaterial, CylinderGeometry, TorusGeometry, Group, BoxGeometry, SphereGeometry
} from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';

// The light: the sun through a window off the left wall (the painted arena's sunny patches, js: ARENAPIC.lamp and .light). It
// shines from one spot, LIT.lamp (x across, up, z down the board), so every shadow falls straight away from it, as the window's
// bars do in the painting. And what passes through the sunny patches on the floor is lit warmer and brighter: each point of a
// model is followed along the light's way down to the floor, and the map of the patches (LIT.mask, over the board, LIT.board
// long) says how much sun falls there. Shadows are a little darker in the patches, where they block more light.
const LIT = { mask: { value: null }, lamp: { value: new Vector3(-200, 650, 300) }, board: { value: new Vector2(400, 800) }, k: { value: 0.7 } };
const SUNLIT = /* glsl */`
uniform sampler2D uLfMask; uniform vec3 uLfLamp; uniform vec2 uLfBoard; uniform float uLfK;
varying vec3 vLfW;
float lfSun(vec2 f) {                 // how much sun falls on the floor at f (board units)
  vec2 uv = f / uLfBoard;
  if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) return 0.0;
  return texture2D(uLfMask, uv).r;
}
float lfPatch(vec3 p) {               // the sun on p: where the light through p lands on the floor
  vec3 d = p - uLfLamp;
  if (d.y > -0.01) return 0.0;
  return lfSun((uLfLamp + d * (uLfLamp.y / -d.y)).xz);
}
`;
const WORLD_VERT = /* glsl */`
{ vec4 lw = vec4(transformed, 1.0);
#ifdef USE_BATCHING
  lw = batchingMatrix * lw;
#endif
#ifdef USE_INSTANCING
  lw = instanceMatrix * lw;
#endif
  vLfW = (modelMatrix * lw).xyz; }`;
const LITSET = new WeakSet();
function lit(m) {                     // a model's material, lit by the window's sunny patches too (wrapping whatever it already does to its shaders)
  if (!m || !m.isMeshStandardMaterial || LITSET.has(m)) return m;
  LITSET.add(m);
  const prev = m.onBeforeCompile, key = m.customProgramCacheKey();
  m.onBeforeCompile = (sh, r) => {
    prev.call(m, sh, r);
    Object.assign(sh.uniforms, { uLfMask: LIT.mask, uLfLamp: LIT.lamp, uLfBoard: LIT.board, uLfK: LIT.k });
    sh.vertexShader = 'varying vec3 vLfW;\n' + sh.vertexShader.replace('#include <worldpos_vertex>', '#include <worldpos_vertex>' + WORLD_VERT);
    sh.fragmentShader = SUNLIT + sh.fragmentShader.replace('#include <opaque_fragment>', `{
  vec3 lv = normalize((viewMatrix * vec4(uLfLamp - vLfW, 0.0)).xyz);   // the faces turned toward the window catch most of it
  outgoingLight *= 1.0 + uLfK * lfPatch(vLfW) * (0.3 + 0.7 * max(dot(normal, lv), 0.0)) * vec3(1.0, 0.9, 0.76);
}
#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => key + '|sunlit';
  return m;
}
const litAll = root => root.traverse(o => { if (o.isMesh) [].concat(o.material).forEach(lit); });
const RIG_UNIT = new Matrix4().set(1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 0, 0, 1);   // a rig's own axes (x right, y forward, z up) to the scene's
const RIG_UNIT_INV = RIG_UNIT.clone().invert();

let R = null, env = null, err = null, ready = false;
const scene = new Scene(), eye = new Camera();
eye.matrixAutoUpdate = false; eye.matrixWorldAutoUpdate = false;
const tpl = {};                       // name: {root, rig}
const live = new Map();               // thing.key: an instance in the scene
let floor = null, shade = null, sun = null, rigs = {};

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
  // the floor: only its depth (the game draws its picture in 2D on the canvas under this one, so it never goes up to the GPU), hiding what is under it; over it,
  // the shadows things cast on it. The canvas is clear everywhere else, so the floor shows through
  floor = new Mesh(new PlaneGeometry(1, 1), new MeshBasicMaterial({ colorWrite: false, depthWrite: true }));
  floor.rotation.x = -Math.PI / 2; floor.renderOrder = -2;
  shade = new Mesh(new PlaneGeometry(1, 1), new ShadowMaterial({ color: 0x1c2a31, opacity: 0.3, depthWrite: false }));
  shade.rotation.x = -Math.PI / 2; shade.position.y = 0.05; shade.receiveShadow = true; shade.renderOrder = -1;
  shade.material.polygonOffset = true; shade.material.polygonOffsetFactor = -1; shade.material.polygonOffsetUnits = -1;
  shade.material.onBeforeCompile = sh => {   // a shadow in the sun's patches blocks more light: darker there
    Object.assign(sh.uniforms, { uLfMask: LIT.mask, uLfLamp: LIT.lamp, uLfBoard: LIT.board, uLfK: LIT.k });
    sh.vertexShader = 'varying vec3 vLfW;\n' + sh.vertexShader.replace('#include <worldpos_vertex>', '#include <worldpos_vertex>' + WORLD_VERT);
    sh.fragmentShader = SUNLIT + sh.fragmentShader.replace('opacity * ( 1.0 - getShadowMask() )', 'opacity * (0.8 + 1.1 * uLfK * lfSun(vLfW.xz)) * ( 1.0 - getShadowMask() )');
  };
  shade.material.customProgramCacheKey = () => 'shade|sunlit';
  scene.add(floor, shade);
  scene.add(new HemisphereLight(0xffffff, 0x7d878e, 0.85));
  sun = new SpotLight(0xfff6ea, 1.75, 0, 1, 0, 0);   // the window's light (decay 0: as bright all over the board as a sun)
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 100; sun.shadow.camera.far = 3000;
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.6; sun.shadow.radius = 2.5;
  scene.add(sun, sun.target);
  LIT.mask.value = new DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); LIT.mask.value.needsUpdate = true;   // no sunny patches until the map comes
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
    if (!navigator.webdriver || /[?&]a3\b/.test(location.search)) setTimeout(warm, 200);   // (headless test runs build shaders in software, slowly: only those that ask for the 3D arena warm it up)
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
    if (name === 'bear') {            // water jelly: see-through in the middle, glowing pale toward its edges, its eyes solid and dark
      m.transparent = true; m.opacity = 0.9; m.side = FrontSide; m.roughness = 0.14; m.depthWrite = true;
      m.onBeforeCompile = sh => {
        sh.uniforms.uSeam = m.userData.seam = m.userData.seam || { value: new Color(0, 0, 0) };
        sh.vertexShader = 'attribute float _em;\nvarying float vEm;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvEm = _em;');
        sh.fragmentShader = 'uniform vec3 uSeam;\nvarying float vEm;\n' + sh.fragmentShader
          .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\nfloat rim = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.0);\ntotalEmissiveRadiance += uSeam * vEm * (0.25 + 0.75 * rim);')
          .replace('#include <alphatest_fragment>', '#include <alphatest_fragment>\nfloat rimA = pow(1.0 - abs(dot(normalize(vNormal), normalize(vViewPosition))), 2.0), a0 = diffuseColor.a;\ndiffuseColor.a = mix(min(1.0, a0 / 0.9), a0 * (0.86 + 0.14 * rimA), vEm);');
      };
      m.customProgramCacheKey = () => 'jelly';
    } else if (o.geometry.attributes._em) {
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

function instance(name, add = true) {   // a copy of a model of its own (its own materials, so it can be tinted or fade alone)
  if (MADE[name]) { const root = MADE[name].make(), hold = new Object3D(); litAll(root); hold.add(root); if (add) scene.add(hold); return { name, hold, root, mats: [], seen: 0, made: MADE[name] }; }
  const t = tpl[name]; if (!t) return null;
  const root = cloneSkinned(t.root), mats = [];
  root.traverse(o => {
    if (!o.isMesh) return;
    const m0 = o.material, m = m0.clone();
    if (m0.userData.seam !== undefined || o.geometry.attributes._em) { m.onBeforeCompile = m0.onBeforeCompile; m.customProgramCacheKey = m0.customProgramCacheKey; m.userData = { seam: { value: new Color(0, 0, 0) } }; }
    lit(m);
    o.material = m; mats.push({ m, color: m.color.clone(), emissive: m.emissive ? m.emissive.clone() : null, ei: m.emissiveIntensity == null ? 1 : m.emissiveIntensity, tr: m.transparent, op: m.opacity });
  });
  const hold = new Object3D(); hold.add(root);
  const inst = { name, hold, root, mats, bones: null, seen: 0, morph: null };
  root.traverse(o => { if (o.morphTargetDictionary && !inst.morph) inst.morph = o; });
  if (name === 'crawler') inst.bones = rigBones(root);
  if (add) scene.add(hold);
  return inst;
}

// ---------------------------------------------------------------- warming up: every shader built and every picture on the GPU before the first match
// Built when a model first shows up, or first fades (see-through is another shader), each one stalls its frame: on a phone, a visible hitch mid-match.
// So as soon as the models are in, each one is built here, a model at a time (solid and see-through), while the game is still in its menus.
let warmed = false, lastDraw = -1e9;
const pend = [];                      // one-pixel passes waiting for the next frame of a match
function onePixel(Is) {               // a draw into one pixel with these copies in the scene: builds the shadow pass's shaders too (only drawing builds those)
  for (const I of Is) { scene.add(I.hold); I.hold.traverse(o => { o.frustumCulled = false; }); }
  R.setScissorTest(true); R.setScissor(0, 0, 1, 1); R.setViewport(0, 0, 1, 1);
  R.render(scene, eye);
  R.setScissorTest(false); R.setViewport(0, 0, R.domElement.width, R.domElement.height);
  for (const I of Is) scene.remove(I.hold);
}
// in a match, just before its next frame, which then draws the whole canvas again (so nothing flickers); with no match being drawn, at once (or after
// 300 ms at the most, should the last frame have been the match's last)
function pixelPass(Is) {
  if (performance.now() - lastDraw > 300) { onePixel(Is); return Promise.resolve(); }
  return new Promise(ok => { let done = false; const go = () => { if (done) return; done = true; onePixel(Is); ok(); }; pend.push(go); setTimeout(go, 300); });
}
const wait = ms => new Promise(ok => setTimeout(ok, ms));
async function warm() {
  const tiny = document.createElement('canvas'); tiny.width = tiny.height = 4;
  const keep = [];                    // the copies built here stay (unseen), so their shaders are never let go
  for (const name of [...Object.keys(tpl), ...Object.keys(MADE)]) {
    try {
      const I = instance(name, false); if (!I) continue;
      keep.push(I);
      const U = I.root.userData || {};
      if (U.face) U.face.map = U.top.map = texFor(tiny, null);   // the striped gate: its pictures, as in a match
      else if (U.top) U.top.map = texFor(tiny, null);            // a hand's floor cap: its picture
      const mats = new Set();
      I.hold.traverse(o => { if (o.isMesh) for (const m of [].concat(o.material)) mats.add(m); });
      for (const m of mats) for (const k of ['map', 'emissiveMap', 'metalnessMap', 'roughnessMap', 'normalMap', 'aoMap', 'alphaMap']) if (m[k] && m[k].isTexture) R.initTexture(m[k]);
      const was = [...mats].map(m => m.transparent);
      for (const tr of [false, true]) {
        for (const m of mats) { m.transparent = tr; m.needsUpdate = true; }
        await R.compileAsync(I.hold, eye, scene);
        await pixelPass([I]);
        await wait(30);
      }
      [...mats].forEach((m, i) => { m.transparent = was[i]; m.needsUpdate = true; });

    } catch (e) {}
  }
  try { await pixelPass(keep); } catch (e) {}   // and all of them at once, as in a busy match (the shadow pass shares its materials between things)
  warmed = true;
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

// The Rubber Hand: pose {fist: 0-1 its fingers closed, spread: 0-1 splayed wide, ws, wc: the idle wriggle (sin and cos of its phase)}
function handPose(inst, p) {
  const m = inst.morph; if (!m) return;
  const d = m.morphTargetDictionary, w = m.morphTargetInfluences;
  w[d.fist] = p.fist || 0; w[d.spread] = p.spread || 0; w[d.wig_s] = p.ws || 0; w[d.wig_c] = p.wc || 0;
}

const POSE = { crawler: crawlerPose, bomb: bombPose, hand: handPose };

// ---------------------------------------------------------------- things made here: the rubber hand's arm, socket and floor cap
const ARM_N = 20, ARM_M = 10;           // lengthwise and round
const MADE = {
  arm: {
    make() {
      const n = (ARM_N + 1) * (ARM_M + 1), g = new BufferGeometry(), idx = [];
      g.setAttribute('position', new BufferAttribute(new Float32Array(n * 3), 3));
      g.setAttribute('normal', new BufferAttribute(new Float32Array(n * 3), 3));
      for (let i = 0; i < ARM_N; i++) for (let j = 0; j < ARM_M; j++) {
        const a = i * (ARM_M + 1) + j, b = a + ARM_M + 1;
        idx.push(a, b, a + 1, b, b + 1, a + 1);
      }
      g.setIndex(idx);
      const mesh = new Mesh(g, new MeshStandardMaterial({ color: new Color().setRGB(0.94, 0.54, 0.19, SRGBColorSpace), roughness: 0.36 }));
      mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false;
      return mesh;
    },
    pose(I, t) {                    // a tube along the curve through t.pts (board units), t.r thick, thinning a little toward the hand
      const q = t.pts.map(p => new Vector3(p[0], p[2], p[1])), g = I.root.geometry, P = g.attributes.position.array, N = g.attributes.normal.array;
      const at = (u, o) => { const v = 1 - u; return o.set(0, 0, 0).addScaledVector(q[0], v * v * v).addScaledVector(q[1], 3 * v * v * u).addScaledVector(q[2], 3 * v * u * u).addScaledVector(q[3], u * u * u); };
      const c = new Vector3(), c2 = new Vector3(), tan = new Vector3(), side = new Vector3(), up = new Vector3(), ref = new Vector3();
      for (let i = 0; i <= ARM_N; i++) {
        const u = i / ARM_N;
        at(u, c); at(Math.min(1, u + 0.01), c2); tan.subVectors(c2, c); if (u >= 1) { at(0.99, c2); tan.subVectors(c, c2); }
        tan.normalize();
        ref.set(0, 1, 0); if (Math.abs(tan.y) > 0.9) ref.set(1, 0, 0);
        side.crossVectors(tan, ref).normalize(); up.crossVectors(side, tan).normalize();
        const r = t.r * (1.12 - 0.22 * u);
        for (let j = 0; j <= ARM_M; j++) {
          const a = j / ARM_M * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a), k = (i * (ARM_M + 1) + j) * 3;
          const nx = side.x * ca + up.x * sa, ny = side.y * ca + up.y * sa, nz = side.z * ca + up.z * sa;
          N[k] = nx; N[k + 1] = ny; N[k + 2] = nz;
          P[k] = c.x + nx * r; P[k + 1] = c.y + ny * r; P[k + 2] = c.z + nz * r;
        }
      }
      g.attributes.position.needsUpdate = true; g.attributes.normal.needsUpdate = true;
    },
  },
  socket: {
    make() {                        // a dark metal collar on the floor with a bright rim
      const grp = new Group(), metal = new MeshStandardMaterial({ color: new Color().setRGB(0.23, 0.25, 0.29, SRGBColorSpace), metalness: 0.55, roughness: 0.42 });
      const body = new Mesh(new CylinderGeometry(8.5, 10, 3.2, 28), metal); body.position.y = 1.6;
      const rim = new Mesh(new TorusGeometry(8.2, 1.15, 10, 28), new MeshStandardMaterial({ color: new Color().setRGB(0.55, 0.58, 0.61, SRGBColorSpace), metalness: 0.7, roughness: 0.3 }));
      rim.rotation.x = Math.PI / 2; rim.position.y = 3.2;
      for (const o of [body, rim]) { o.castShadow = o.receiveShadow = true; grp.add(o); }
      return grp;
    },
  },
  cap: {
    make() {                        // a round of the floor, 10 across and 2.4 thick: its top the floor's own picture (given), its cut edge and underside bare
      const edge = new MeshStandardMaterial({ color: new Color().setRGB(0.74, 0.77, 0.8, SRGBColorSpace), roughness: 0.85 });
      const top = new MeshStandardMaterial({ roughness: 0.5 }), under = new MeshStandardMaterial({ color: new Color().setRGB(0.42, 0.45, 0.49, SRGBColorSpace), roughness: 0.9 });
      const m = new Mesh(new CylinderGeometry(10, 10, 2.4, 32), [edge, top, under]);   // (a cylinder's top lays its picture's across along its own z, and up along its x)
      m.castShadow = m.receiveShadow = true; m.userData = { top };
      return m;
    },
    pose(I, t) {
      I.hold.position.set(t.x, t.z || 0, t.y); I.hold.rotation.set(t.pitch || 0, -(t.yaw || 0), 0, 'YXZ'); I.hold.scale.setScalar(Math.max(0.001, t.s == null ? 1 : t.s));
      const U = I.root.userData;
      if (t.top && I.topKey !== t.topKey) { U.top.map = texFor(t.top, U.top.map); U.top.needsUpdate = true; I.topKey = t.topKey; }   // its picture goes up to the GPU once
    },
  },
};
MADE.gate = {
  make() {
    const grp = new Group(), dark = new MeshStandardMaterial({ color: new Color().setRGB(0.12, 0.12, 0.14, SRGBColorSpace), roughness: 0.6 });
    const face = new MeshStandardMaterial({ roughness: 0.55, transparent: true }), top = new MeshStandardMaterial({ roughness: 0.5, transparent: true });
    const body = new Mesh(new BoxGeometry(1, 1, 1), [dark, dark, top, dark, face, dark]); body.name = 'body';
    const steel = new MeshStandardMaterial({ color: new Color().setRGB(0.36, 0.4, 0.44, SRGBColorSpace), metalness: 0.5, roughness: 0.4, transparent: true });
    const posts = [0, 1].map(() => new Mesh(new BoxGeometry(1, 1, 1), steel));
    const lamps = [0, 1].map(() => new Mesh(new SphereGeometry(3.6, 16, 10), new MeshBasicMaterial({ transparent: true, toneMapped: false })));
    for (const o of [body, ...posts]) { o.castShadow = o.receiveShadow = true; grp.add(o); }
    lamps.forEach(o => grp.add(o));
    grp.userData = { body, posts, lamps, face, top, dark, steel };
    return grp;
  },
  pose(I, t) {
    const U = I.root.userData, a = t.alpha == null ? 1 : t.alpha, h = Math.max(0.01, t.h);
    I.hold.position.set(t.x, 0, t.y); I.hold.rotation.set(0, 0, 0); I.hold.scale.setScalar(1);
    U.body.scale.set(t.w, h, t.d); U.body.position.set(0, h / 2, -t.d / 2);
    if (I.faceKey !== t.faceKey) { U.face.map = texFor(t.face, U.face.map); U.face.needsUpdate = !I.faceKey; I.faceKey = t.faceKey; }
    if (!U.top.map) { U.top.map = texFor(t.top, null); U.top.needsUpdate = true; }
    U.posts.forEach((p, k) => { p.scale.set(12, h + 5, t.d + 2); p.position.set((k ? 1 : -1) * (t.w / 2 - 6), (h + 5) / 2, -t.d / 2); });
    U.lamps.forEach((l, k) => { l.position.set((k ? 1 : -1) * (t.w / 2 - 6), h + 8, -t.d / 2); l.material.color.setRGB(t.lamp[0], t.lamp[1], t.lamp[2], SRGBColorSpace); l.material.opacity = a; });
    for (const m of [U.face, U.top, U.dark, U.steel]) { m.transparent = a < 1; m.opacity = a; }
  },
};
const SEAM = { crawler: [0.55, 0.95, 0.12], bear: [0.5, 0.88, 1.0] };   // the colour each model's glowing parts glow

// ---------------------------------------------------------------- the camera: js/camera.js's own
const _ax = new Vector3(), _ay = new Vector3(), _az = new Vector3(), _mid = new Vector3(), _aim = new Matrix4();   // reused every frame (no garbage to collect mid-match)
function aim(c) {
  const th = c.deg * Math.PI / 180, sn = Math.sin(th), cs = Math.cos(th), P = c.eye;
  const m = _aim.makeBasis(_ax.set(1, 0, 0), _ay.set(0, sn, -cs), _az.set(0, cs, sn)).setPosition(P.x, P.z, P.y);
  eye.matrixWorld.copy(m); eye.matrixWorldInverse.copy(m).invert();
  const dist = Math.hypot(P.x - c.W / 2, P.y - c.H / 2, P.z), n = dist * 0.2, f = dist * 3, F = c.F;
  eye.projectionMatrix.makePerspective(-n * c.cx / F, n * (c.cw - c.cx) / F, n * c.cy / F, n * (c.cy - c.ch) / F, n, f);
  eye.projectionMatrixInverse.copy(eye.projectionMatrix).invert();
}
const _lt = new Vector3(), _lc = new Vector3();
function lamp(fl) {                   // the window's light where LIT.lamp has it, aimed at the middle of the floor fl, its cone just round all of it
  const L = LIT.lamp.value, mid = _mid.set(fl.x + fl.w / 2, 0, fl.y + fl.h / 2), dir = _lt.copy(mid).sub(L).normalize();
  let a = 0;
  for (const x of [fl.x, fl.x + fl.w]) for (const z of [fl.y, fl.y + fl.h]) for (const y of [0, 60]) a = Math.max(a, dir.angleTo(_lc.set(x, y, z).sub(L)));
  sun.position.copy(L); sun.target.position.copy(mid); sun.angle = Math.min(1.45, a + 0.04);
  sun.target.updateMatrixWorld(); sun.updateMatrixWorld();
}
function lightMask(img) {            // the map of the sunny patches on the floor (an image or canvas, white in full sun), once
  const t = new Texture(img); t.flipY = false; t.colorSpace = NoColorSpace;   // (its first row is the far end: uv 0, 0 its top left)
  t.minFilter = t.magFilter = LinearFilter; t.generateMipmaps = false;
  t.wrapS = t.wrapT = ClampToEdgeWrapping; t.needsUpdate = true;
  if (R) R.initTexture(t);
  LIT.mask.value = t;
}

function draw(f) {
  if (!ready) return false;
  const [w, h] = f.px;
  const cvs = R.domElement;
  if (cvs.width !== w || cvs.height !== h) R.setSize(w, h, false);
  aim(f.cam);
  if (f.light) { const l = f.light; LIT.lamp.value.set(l.lamp[0], l.lamp[2], l.lamp[1]); LIT.board.value.set(l.board[0], l.board[1]); }
  lamp(f.floor);
  lastDraw = performance.now();
  while (pend.length) pend.shift()();   // warm-up passes waiting: this frame draws over them
  const fl = f.floor;
  floor.scale.set(fl.w, fl.h, 1); floor.position.set(fl.x + fl.w / 2, 0, fl.y + fl.h / 2);
  shade.scale.set(fl.w, fl.h, 1); shade.position.set(fl.x + fl.w / 2, 0.05, fl.y + fl.h / 2);
  const stamp = (live.stamp = (live.stamp || 0) + 1);
  for (const t of f.things) {
    let I = live.get(t.key);
    if (I && I.name !== t.m) { scene.remove(I.hold); I = null; }
    if (!I) { I = instance(t.m); if (!I) continue; live.set(t.key, I); }
    I.seen = stamp; I.hold.visible = true;
    if (I.made) {                     // made here: placed by its own points
      if (I.made.pose) I.made.pose(I, t);
      else { I.hold.position.set(t.x, t.z || 0, t.y); I.hold.rotation.set(0, -(t.yaw || 0), 0); I.hold.scale.setScalar(t.s || 1); }
      continue;
    }
    I.hold.position.set(t.x, t.z || 0, t.y);
    I.hold.rotation.set(t.pitch || 0, -(t.yaw || 0), -(t.roll || 0), 'YXZ');
    if (t.sc) I.hold.scale.set(t.sc[0], t.sc[1], t.sc[2]); else I.hold.scale.setScalar(t.s || 1);
    if (POSE[t.m]) POSE[t.m](I, t.pose || {}, t);
    const sc = SEAM[t.m] || SEAM.crawler;
    for (const q of I.mats) {
      q.m.color.copy(q.color); if (t.tint && t.tint[3] > 0) q.m.color.lerp(_c.setRGB(t.tint[0], t.tint[1], t.tint[2], SRGBColorSpace), t.tint[3]);
      if (q.emissive) { q.m.emissive.copy(q.emissive); if (t.glow) q.m.emissive.add(_c.setRGB(t.glow[0], t.glow[1], t.glow[2], SRGBColorSpace)); }
      q.m.emissiveIntensity = q.ei * (t.light == null ? 1 : t.light);
      if (q.m.userData.seam) q.m.userData.seam.value.setRGB(sc[0], sc[1], sc[2], SRGBColorSpace).multiplyScalar(t.seam == null ? 0.55 : t.seam);
      const a = t.alpha == null ? 1 : t.alpha, tr = q.tr || a < 1;
      if (tr !== q.m.transparent) { q.m.transparent = tr; q.m.needsUpdate = true; }
      q.m.opacity = q.op * a;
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
function has(name) { return !!(tpl[name] || MADE[name]); }   // whether it has such a model
const _tw = new Vector3(), _tc = new Vector3(), _te = new Vector3();
function tip(key) {                  // the bomb's fuse cap where it is now (board units: x, y, z up), or null when it's round the back
  const I = live.get(key), t = I && tpl[I.name]; if (!t || !t.top) return null;
  I.hold.updateMatrixWorld(true);
  const w = _tw.copy(t.top).applyMatrix4(I.root.matrixWorld), c = _tc.setFromMatrixPosition(I.hold.matrixWorld);
  const toEye = _te.setFromMatrixPosition(eye.matrixWorld).sub(c).normalize(), x = w.x, y = w.z, z = w.y;
  return w.sub(c).normalize().dot(toEye) > -0.15 ? { x, y, z } : null;
}
function info() {
  return { ready, warmed, floorPic: !!(floor && floor.material.map), error: err && String(err), models: Object.keys(tpl), live: live.size, calls: R ? R.info.render.calls : 0, programs: R && R.info.programs ? R.info.programs.length : 0, tris: R ? R.info.render.triangles : 0,
    things: [...live.values()].map(I => I.name) };
}

window.LFArena3D = { start, draw, project, info, size, tip, has, lightMask, get ready() { return ready; }, get error() { return err; },
  get sunK() { return LIT.k.value; }, set sunK(k) { LIT.k.value = k; },   // how much the sunny patches brighten what's in them (0: not at all; the tests turn it off)
  set shadows(on) { if (sun) sun.castShadow = !!on; }, get shadows() { return !!(sun && sun.castShadow); } };   // shadows: off only to test them
