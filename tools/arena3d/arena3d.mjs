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
// How it moves, where it has moving parts (the crawler's legs, jaws and swelling abdomen), is its rig below. A new card's model needs only those two.
//
//   LFArena3D.start(canvas, models)   models: {name: base64 GLB, ..., crawlerRig: {...}} (js/arena-models.js); resolves when ready
//   LFArena3D.draw(frame)             frame: {cam (js/camera.js, a perspective one), px: [w, h] canvas pixels,
//                                       floor: {cv, x, y, w, h} the floor's picture and the board rect it covers,
//                                       bg: {cv, key} or null, a picture behind it all (the chamber), things: [thing, ...],
//                                       light: {lamp: [x, y, z up] where the window's light comes from (board units), board: [W, H]},
//                                       mood: [r, g, b, k] or null: the club's lights, the colour the models are lit toward (k of the way),
//                                       club: the club's stage lights or null (js/club.js's LFClub.rig: four spotlights, glows, a flash),
//                                       blast: [x, y, z up, how bright, how far it reaches, [r, g, b]] or null: a bomb going off or an egg hatching, its light on
//                                       the models round it (rgb: its colour, linear; a bomb's fire when left out),
//                                       myc: the mycelium over the floor (mycelium.mjs) or null,
//                                       still: true when the camera stands still (a battle): a modular room's still parts are drawn once (SNAP)}
//   LFArena3D.lightMask(img)          the map of the sunny patches on the board's floor (white in full sun), once for each room
//   LFArena3D.lab                     the lab's customizing screen: the room seen through a camera the player moves (showroom.mjs)
//   thing: {key (anything, the same object each frame), m: model name, x, y, z, yaw (radians, clockwise seen from above, 0 = facing
//           up the board), pitch (its front tipped up), roll (leaning to its right), s: scale (board units per model unit) or
//           sc: [sx, sy, sz] (across, up, front to back), pose: the rig's own (the cannon's: build, its parts as it builds itself up,
//           see cannonCut), tint: [r, g, b, a] (its colour drawn toward rgb by a),
//           glow: [r, g, b] added light, light: how bright its own lights are (1 as made), seam: how bright its glowing parts are,
//           alpha: 0-1}
//   Some things are made here rather than loaded: an arm (a rubber hand's stretchy arm: pts, its curve's four control points in
//   board units [x, y, z], and r, its thickness), a socket (the metal ring it comes out of), a cap (the round of floor a rubber
//   hand pops off as it comes up: x, y, z its middle, yaw, pitch its tumble, s, top: a canvas of the floor's picture its top shows,
//   topKey changing when it does) and the gate (the striped wall across
//   the middle as a match starts: x, y the middle of its foot's front edge, w, h, d its size standing, up how far out of the floor,
//   face and top: canvases its front and top show (the game paints them; faceKey changes when the face does), siren, spin, flash:
//   its siren lights, see MADE.gate).
//   A dais is the round platform a player's robot stands on, in the middle of that player's end (x, y its middle, s its size: 1 is
//   DAIS_R across its radius, col: [r, g, b] its glowing rings, flash 0-1). A bot is that player's robot (js/avatar.js's own mesh,
//   skeleton and look, once LFArena3D.figure has it): x, y where it stands, z how high (the dais's top), yaw (0: facing up the
//   board), s: board units per robot unit (it is 50 tall), bones: LFAvatar.bones(pose), glow (its visor), tint: [r, g, b] its
//   visor's colour or null, suit: {col, fin} or null (LFAvatar.suit), rim: [r, g, b] the light round its edge, flash 0-1, burst: what a
//   Quantum Graffiti suit's wave of spray is doing (LFAvatar.burst), once LFArena3D.wear has its things.
//   A tongue is a croaker's (the frog card's) tongue: pts, its curve's four control points in board units [x, y, z] (its mouth first,
//   its tip last), r its thickness, tip the size of the sticky blob at its end. The frog itself is the owner's model (frog: pose
//   {gape 0-1 its jaw dropped open, gulp 0-1 its throat swollen}). The Hazard Puffs bag is the owner's too (puffs: pose {open 0-1 its mouth torn open}), with the
//   strip torn off its top (pufftop) and its puffs (puff).
//   The DJ in the top right corner (index.html places him): a djdesk (his booth: x, y, yaw, s as the bot's, sec, b, k, e, sc, col, wing, fin: see MADE.djdesk), a speaker
//   (x, y, yaw, s, k, col, fin) and phones (the headphones on a bot: its x, y, z, yaw, s, at: its head joint's 4x4 (LFRig.matrixOf), col, k).
import {
  WebGLRenderer, Scene, Camera, Object3D, Box3, Mesh, Points, PlaneGeometry, MeshBasicMaterial, ShadowMaterial, CanvasTexture,
  SpotLight, PointLight, HemisphereLight, PMREMGenerator, DataTexture, Texture, Vector2, NoColorSpace, Matrix4, Vector3, Vector4, RepeatWrapping, Quaternion, Color, SRGBColorSpace, LinearFilter, LinearMipmapLinearFilter,
  ClampToEdgeWrapping, NeutralToneMapping, PCFShadowMap, DoubleSide, FrontSide, BackSide, BufferGeometry, BufferAttribute,
  MeshStandardMaterial, MeshPhysicalMaterial, CylinderGeometry, TorusGeometry, Group, BoxGeometry, SphereGeometry, ShaderChunk,
  ShaderMaterial, MeshDepthMaterial, ConeGeometry, Sprite, SpriteMaterial, CustomBlending, AddEquation, OneFactor, ZeroFactor, OneMinusSrcAlphaFactor, OrthographicCamera,
  WebGLRenderTarget, DepthTexture, DepthFormat, UnsignedIntType, LessEqualCompare, FramebufferTexture, RedFormat, AlwaysDepth, NoBlending, Euler
} from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { makeFx } from './fx.mjs';
import { makeMycelium } from './mycelium.mjs';
import { makeCrawler, aboutM } from './crawler.mjs';
import { makeGround, stone, stoneShadow, stoneShape, stoneTop, freshEat, setEat } from './stone.mjs';
import { TREE, treeInfo, loadTree } from './tree.mjs';
import { LIT, SUNLIT, WORLD_VERT, lit, litAll, aimCamera, RIG } from './look.mjs';
import { makeRoom, applyLighting, EYE } from './room.mjs';
import { tideSettings } from './quantum-graffiti-void.mjs';
import { makeShowroom } from './showroom.mjs';
import { casesStage, backdrop } from './cases/index.mjs';
import { homeCaseStage } from './cases/home.mjs';
import { kitStage } from './kit.mjs';
import { picsStay, painted, repaint } from './lost.mjs';

// The window's light and its sunny patches (LIT, lit), the colour after toning (POP) and the battle camera (aimCamera) live in
// look.mjs, shared with the arena editor so both see an arena alike.
const RIG_UNIT = new Matrix4().set(1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 0, 0, 1);   // a rig's own axes (x right, y forward, z up) to the scene's
const RIG_UNIT_INV = RIG_UNIT.clone().invert();
const TIME = { value: 0 };             // seconds, for what twinkles (the salt star's glints)

let R = null, env = null, err = null, ready = false, back = true, lostN = 0;   // back: false once the phone has taken its graphics and given them back, until they are made again (restore)
const scene = new Scene(), eye = new Camera();
eye.matrixAutoUpdate = false; eye.matrixWorldAutoUpdate = false;
const tpl = {};                       // name: {root, rig}
const live = new Map();               // thing.key: an instance in the scene
let blastL = null;                    // a bomb going off: its light on everything round it (always in the scene, dark till then: no shader built mid-match)
let floor = null, shade = null, sun = null, hemi = null, HEMI0 = null, SUN0 = null, moodOn = false, rigs = {}, FX = null, fxLast = null, MYC = null, mycLast = null;   // FX: the light effects (fx.mjs)
let ROOM = null, roomOn = false, roomErr = null, roomT = 0;   // the modular arena (room.mjs): the room round the playfield built from an arena config, when one is set

function texFor(cv, old) {            // a canvas as a texture, made again only when it changes size
  if (old && old.image === cv && old.w === cv.width && old.h === cv.height) { old.needsUpdate = true; return old; }
  if (old) old.dispose();
  const t = new CanvasTexture(cv);
  t.colorSpace = SRGBColorSpace; t.minFilter = LinearFilter; t.magFilter = LinearFilter; t.generateMipmaps = false;
  t.wrapS = t.wrapT = ClampToEdgeWrapping; t.anisotropy = R.capabilities.getMaxAnisotropy();
  t.w = cv.width; t.h = cv.height;
  return t;
}

function surround() {                 // soft reflections of a bright room, for the painted models
  const g = new PMREMGenerator(R); env = g.fromScene(new RoomEnvironment(), 0.04).texture; g.dispose();
  scene.environment = env; if (pScene) pScene.environment = env;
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
  scene.add(floor, shade, snapMesh());
  hemi = new HemisphereLight(0xf2f7ff, 0x8a8078, 0.72); HEMI0 = hemi.color.clone();   // less flat fill and a stronger sun than the first look: each model's shape reads, its colour stays deep
  scene.add(hemi);
  blastL = new PointLight(0xffb066, 0, 150, 0); scene.add(blastL);   // (decay 0: falling off smoothly to nothing at its reach)
  sun = new SpotLight(0xfff6ea, 2.3, 0, 1, 0, 0); SUN0 = sun.color.clone();   // the window's light (decay 0: as bright all over the board as a sun)
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 100; sun.shadow.camera.far = 3000;
  sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.6; sun.shadow.radius = 2.5;
  sun.shadow.map = shadowMap(2048);   // (made here, not left to three.js: shadowMap)
  scene.add(sun, sun.target);
  LIT.mask.value = new DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); LIT.mask.value.needsUpdate = true;   // no sunny patches until the map comes
  surround(); scene.environmentIntensity = 0.85;   // and brighter reflections: glossy things shine
  FX = makeFx(R, scene, eye, LIT.lamp, TIME);   // the light effects: beams, lightning, liquids, a battery's charge, the particles
  MYC = makeMycelium(R, scene, TIME);           // a Foxfire Fungus's mycelium over the floor
  clubBuild();
  ROOM = makeRoom({ lit: m => shadeRoom(lit(m)), env: () => scene.environment, fit: h => LFArenaKit.layoutFit(h), around: LFArenaKit.AROUND, cam: h => LFArenaKit.camFor(h), world: () => Object.assign({ animated: window.LFArenaKit ? LFArenaKit.BUDGET.animated : 8 }, window.LFArenaKit && LFArenaKit.WORLD), tide: () => TIDE.own });
  ROOM.group.visible = false; ROOM.bake.visible = false;   // (the playfield's floor is drawn into the floor's picture, never live: roomBake)
  scene.add(ROOM.group);
}
// The lab's customizing screen (showroom.mjs): the same renderer, scene, room and light, seen through a camera the player moves.
// While it is open the battle draws nothing (it owns the canvas); closing it hands the canvas back.
const LAB = makeShowroom({ R: () => R, scene, eye, room: () => ROOM, draw: f => draw(f), set: (spec, o) => roomSet(spec, o), floor: () => floor, shade: () => shade, sunTarget: () => sun && sun.target });

function b64(s) { const b = atob(s), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return u.buffer; }

let warmFirst = [];
async function start(canvas, models, o = {}) {      // o.first: the models to get ready before the others (warm)
  warmFirst = o.first || [];
  try {
    R = new WebGLRenderer({ canvas, alpha: true, antialias: true, premultipliedAlpha: true, powerPreference: 'high-performance' });
    R.setPixelRatio(1); R.outputColorSpace = SRGBColorSpace; R.toneMapping = NeutralToneMapping; R.toneMappingExposure = 1.1;   // a touch brighter; the models' highlights roll off instead of burning white (the floor is left exactly as drawn)
    R.shadowMap.enabled = true; R.shadowMap.type = PCFShadowMap;
    R.setClearColor(0x000000, 0);
    canvas.addEventListener('webglcontextrestored', () => { lostN++; back = false; });   // (three.js is ready again by now: the game says when the rest may be, restore())
    build();
    rigs = { crawler: models.crawlerRig };
    const loader = picsStay(new GLTFLoader());
    await Promise.all(Object.entries(models).filter(([k, v]) => typeof v === 'string').map(([name, data]) =>
      loader.parseAsync(b64(data), '').then(g => { tpl[name] = prepare(name, g.scene); })).concat(models.tree ? loadTree(models.tree) : []));
    ready = true;
    if (!navigator.webdriver || /[?&]a3\b/.test(location.search)) warming = wait(0).then(warm);   // (headless test runs build shaders in software, slowly: only those that ask for the 3D arena warm it up)
  } catch (e) { err = e; ready = false; throw e; }
}

async function add(name, data) {     // a model that comes later, on its own (the Sandbox's test dummy: js/arena-dummy.js), once the arena has started
  if (tpl[name]) return true;
  if (!R) return false;
  const g = await picsStay(new GLTFLoader()).parseAsync(b64(data), '');
  if (!tpl[name]) { tpl[name] = prepare(name, g.scene); if (ready) warmOne(name); }
  return true;
}

function prepare(name, root) {        // a model as loaded: cast and catch shadows; the crawler's glow seam made to light up; its surface's look
  let top = null;
  const edged = [];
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
    if (LOOK[name]) o.material = LOOK[name](o.material);
    if (EDGE[name]) edged.push(o);
  });
  for (const o of edged) o.add(outline(o.geometry, EDGE[name]));
  if (name === 'cannon') cannonCut(root);
  if (name === 'bomb') bombCut(root);
  if (name === 'egg') eggCut(root);
  if (name === 'ridge') stoneShape(root);
  return { root, size: [size.x, size.y, size.z], top };
}

// ---------------------------------------------------------------- the Laser Cannon's parts, for building itself up out of the floor
// The cannon is one Meshy mesh. So that it can build itself up as it is set down (index.html: CANNONUP), it is cut here into the
// parts it is made of, each triangle going to the part its middle lies in: the two halves of its plinth, the deck on them, a hose
// on each side, the pillar, the turret, and its barrel's three sections (the coil, the sleeve and the muzzle), each section held
// by the one behind it so that the barrel telescopes out of the turret. Each part turns about its own middle. While it builds,
// the parts are drawn in place of the whole (pose.build: one [dx, dy, dz, turn, light] for each part, in model units, in the frame
// of what holds it, turn clockwise seen from above); built, the whole mesh again: one draw instead of ten.
const CANNON_PARTS = ['plinthL', 'plinthR', 'deck', 'hoseL', 'hoseR', 'pillar', 'turret', 'coil', 'sleeve', 'muzzle'];
const CANNON_HELD = { coil: 'turret', sleeve: 'coil', muzzle: 'sleeve' };
function cannonPart(x, y, z) {        // which part a point of the model is in (x across, y up, z toward its back; its muzzle at z = -32)
  if (y < 3.6) return x < 0 ? 0 : 1;                              // the plinth: a slab on the floor, in two halves
  if (Math.abs(x) > 8.8 && y < 21) return x < 0 ? 3 : 4;          // the hoses arching up each side
  if (y < 7.5) return 2;                                          // the deck
  if (y > 11 && z < -2.8) return z < -25.5 ? 9 : z < -16 ? 8 : 7; // the barrel, out in front of the turret
  if (y < 12.5) return 5;                                         // the pillar the turret sits on
  return 6;
}
function cannonCut(root) {
  let mesh = null; root.traverse(o => { if (o.isMesh && !mesh) mesh = o; });
  if (!mesh) return;
  const g = mesh.geometry, P = g.attributes.position, ix = g.index, n = ix ? ix.count : P.count, at = i => ix ? ix.getX(i) : i;
  const tris = CANNON_PARTS.map(() => []), lo = CANNON_PARTS.map(() => [1e9, 1e9, 1e9]), hi = CANNON_PARTS.map(() => [-1e9, -1e9, -1e9]);
  for (let i = 0; i + 2 < n; i += 3) {
    const v = [at(i), at(i + 1), at(i + 2)], c = [0, 1, 2].map(d => v.reduce((s, k) => s + P.getComponent(k, d), 0) / 3), k = cannonPart(c[0], c[1], c[2]);
    tris[k].push(...v);
    for (const q of v) for (let d = 0; d < 3; d++) { const u = P.getComponent(q, d); if (u < lo[k][d]) lo[k][d] = u; if (u > hi[k][d]) hi[k][d] = u; }
  }
  const build = new Group(); build.name = 'cannon:build'; build.visible = false;
  build.position.copy(mesh.position); build.quaternion.copy(mesh.quaternion); build.scale.copy(mesh.scale);
  mesh.parent.add(build); mesh.name = 'cannon:whole';
  const piv = CANNON_PARTS.map((name, k) => {
    const sub = new BufferGeometry();
    for (const [a, attr] of Object.entries(g.attributes)) sub.setAttribute(a, attr);   // the same vertices (one copy on the GPU), only its own triangles
    sub.setIndex(tris[k]);
    const mid = tris[k].length ? [0, 1, 2].map(d => (lo[k][d] + hi[k][d]) / 2) : [0, 0, 0];
    const m = new Mesh(sub, mesh.material); m.name = 'cannon:part'; m.position.set(-mid[0], -mid[1], -mid[2]);
    m.castShadow = m.receiveShadow = true; m.frustumCulled = false;
    const p = new Object3D(); p.name = 'cannon:' + name; p.userData.mid = mid; p.add(m);
    return p;
  });
  CANNON_PARTS.forEach((name, k) => {
    const h = CANNON_PARTS.indexOf(CANNON_HELD[name]), p = piv[k], m = p.userData.mid, o = h >= 0 ? piv[h].userData.mid : [0, 0, 0];
    p.userData.rest = [m[0] - o[0], m[1] - o[1], m[2] - o[2]];   // where it sits in what holds it
    (h >= 0 ? piv[h] : build).add(p);
  });
}
function cannonPose(inst, p) {        // building (p.build): its parts, each where the game has it; built: the whole mesh
  let B = inst.cannon;
  if (!B) {
    const by = name => { let f = null; inst.root.traverse(o => { if (o.name === name && !f) f = o; }); return f; };
    B = inst.cannon = { whole: by('cannon:whole'), build: by('cannon:build'), parts: CANNON_PARTS.map(name => by('cannon:' + name)) };
  }
  if (!B.whole || !B.build) return;
  const on = Array.isArray(p.build);
  B.whole.visible = !on; B.build.visible = on;
  if (!on) return;
  B.parts.forEach((P, k) => {
    if (!P) return;
    const q = p.build[k] || [], r = P.userData.rest;
    P.position.set(r[0] + (q[0] || 0), r[1] + (q[1] || 0), r[2] + (q[2] || 0)); P.rotation.set(0, -(q[3] || 0), 0);
    P.children[0].userData.lk = q[4] == null ? 1 : q[4];   // how bright its lights are (off until it locks into place)
  });
}

// ---------------------------------------------------------------- the Bouncy Bomb bursting as it goes off
// It is one Meshy mesh. So that it can be seen to come apart for a moment as it goes off (index.html: BOOMAT, boomLook), it is cut here into
// BURST_N pieces of its shell, each triangle going to the piece whose way out from the bomb's middle is nearest its own (ways spread evenly
// round it, each nudged a little). Bursting (pose.burst: how far each piece has gone out, in the bomb's radius; pose.bits: their size), the
// pieces are drawn in place of the whole, each pushed out its own way and tumbling, their insides showing; otherwise the whole mesh: one draw.
const BURST_N = 9;
function bombCut(root) {
  const meshes = []; root.traverse(o => { if (o.isMesh) meshes.push(o); });
  root.updateMatrixWorld(true);
  const box = new Box3().setFromObject(root), mid0 = box.getCenter(new Vector3()), ways = [];
  for (let i = 0; i < BURST_N; i++) {   // a golden spiral over a sphere
    const y = 1 - 2 * (i + 0.5) / BURST_N, r = Math.sqrt(1 - y * y), a = i * 2.39996 + 0.6 * Math.sin(i * 12.9898);
    ways.push(new Vector3(Math.cos(a) * r, y, Math.sin(a) * r).normalize());
  }
  for (const mesh of meshes) {
    const g = mesh.geometry, P = g.attributes.position, ix = g.index, n = ix ? ix.count : P.count, at = i => ix ? ix.getX(i) : i;
    const mid = mesh.worldToLocal(mid0.clone()), v = new Vector3(), c = new Vector3(), dir = new Vector3();
    let rad = 0; for (let i = 0; i < P.count; i++) rad = Math.max(rad, v.fromBufferAttribute(P, i).distanceTo(mid));
    const tris = ways.map(() => []), cen = ways.map(() => new Vector3());
    for (let i = 0; i + 2 < n; i += 3) {
      const t = [at(i), at(i + 1), at(i + 2)];
      c.set(0, 0, 0); for (const q of t) c.add(v.fromBufferAttribute(P, q)); c.divideScalar(3);
      dir.copy(c).sub(mid).normalize(); let best = 0, bd = -2;
      ways.forEach((w, k) => { const d = w.dot(dir); if (d > bd) { bd = d; best = k; } });
      tris[best].push(...t); cen[best].add(c);
    }
    const m0 = mesh.material, inside = m0.clone(); inside.side = DoubleSide;   // its pieces: their insides show
    inside.onBeforeCompile = m0.onBeforeCompile; inside.customProgramCacheKey = m0.customProgramCacheKey;
    const burst = new Group(); burst.name = 'bomb:burst'; burst.visible = false;
    burst.position.copy(mesh.position); burst.quaternion.copy(mesh.quaternion); burst.scale.copy(mesh.scale);
    mesh.parent.add(burst);
    ways.forEach((w, k) => {
      if (!tris[k].length) return;
      const sub = new BufferGeometry();
      for (const [a, attr] of Object.entries(g.attributes)) sub.setAttribute(a, attr);   // the same vertices (one copy on the GPU), only its own triangles
      sub.setIndex(tris[k]);
      const m = cen[k].divideScalar(tris[k].length / 3), pc = new Mesh(sub, inside);
      pc.name = 'bomb:piece'; pc.position.set(-m.x, -m.y, -m.z); pc.castShadow = pc.receiveShadow = true; pc.frustumCulled = false;
      const p = new Object3D(); p.name = 'bomb:bit'; p.position.copy(m); p.add(pc);
      const ax = new Vector3(w.z, 0.6, -w.x).normalize();   // it tumbles about a line across its way out
      p.userData = { mid: [m.x, m.y, m.z], way: [w.x, w.y, w.z], rad, axis: [ax.x, ax.y, ax.z], spin: 2.2 + 1.6 * ((k * 0.618) % 1) };
      burst.add(p);
    });
  }
}
// ---------------------------------------------------------------- the Acid Crawler's egg, hatching
// Its shell (tools/blender/crawler_egg.py) comes as one mesh already broken along its cracks: each vertex says which piece it is in (_shard).
// Here every piece is given its thickness: an inside, and the broken edge between the two. Standing, the shell is drawn whole, one mesh; from
// the first big crack its pieces are drawn in its place, each on its own (eggPose), round a core of glowing acid (egg:core).
const EGGT = 0.065;                   // how thick the shell is (the egg is 2 long)
function eggCut(root) {
  let mesh = null, goo = null; root.traverse(o => { if (o.isMesh) { if (o.geometry.attributes._shard) mesh = o; else goo = o; } });
  if (!mesh) return;
  const g = mesh.geometry, P = g.attributes.position, N = g.attributes.normal, U = g.attributes.uv, S = g.attributes._shard, ix = g.index, n = P.count;
  let count = 0; for (let i = 0; i < n; i++) count = Math.max(count, Math.round(S.getX(i)) + 1);
  const pos = [], nor = [], uv = [], ins = [], v = new Vector3(), w = new Vector3();
  const put = (p, q, u, k) => { pos.push(p.x, p.y, p.z); nor.push(q.x, q.y, q.z); uv.push(u[0], u[1]); ins.push(k); return ins.length - 1; };
  for (let i = 0; i < n; i++) put(v.fromBufferAttribute(P, i), w.fromBufferAttribute(N, i), [U.getX(i), U.getY(i)], 0);
  for (let i = 0; i < n; i++) { w.fromBufferAttribute(N, i); put(v.fromBufferAttribute(P, i).addScaledVector(w, -EGGT), w.negate(), [U.getX(i), U.getY(i)], 1); }
  const ids = new Map(), weld = [];   // the same point twice in a piece (the map's seam runs through it) is one point
  for (let i = 0; i < n; i++) { const k = [S.getX(i), P.getX(i).toFixed(4), P.getY(i).toFixed(4), P.getZ(i).toFixed(4)].join(); if (!ids.has(k)) ids.set(k, i); weld.push(ids.get(k)); }
  const tris = Array.from({ length: count }, () => []), edge = new Map();
  for (let i = 0; i < ix.count; i += 3) {
    const t = [ix.getX(i), ix.getX(i + 1), ix.getX(i + 2)], k = Math.round(S.getX(t[0]));
    tris[k].push(...t);
    for (let j = 0; j < 3; j++) { const a = weld[t[j]], b = weld[t[(j + 1) % 3]], q = Math.min(a, b) + ':' + Math.max(a, b); if (edge.has(q)) edge.set(q, null); else edge.set(q, [t[j], t[(j + 1) % 3], k]); }
  }
  const outer = [].concat(...tris), A = new Vector3(), B = new Vector3(), C = new Vector3();
  for (const T of tris) for (let i = 0, m = T.length; i < m; i += 3) T.push(T[i] + n, T[i + 2] + n, T[i + 1] + n);   // its inside, facing in
  for (const e of edge.values()) {    // its broken edge: a strip from the outside to the inside wherever it meets another piece
    if (!e) continue;
    const [a, b, k] = e;
    A.fromArray(pos, a * 3); B.fromArray(pos, b * 3); C.fromArray(pos, (a + n) * 3);
    w.copy(C).sub(A).cross(v.copy(B).sub(A)).normalize();
    const q = [a, b, b + n, a + n].map(i => put(v.fromArray(pos, i * 3), w, [uv[i * 2], uv[i * 2 + 1]], 0.5));
    tris[k].push(q[0], q[2], q[1], q[0], q[3], q[2]);
  }
  const at = { position: new BufferAttribute(new Float32Array(pos), 3), normal: new BufferAttribute(new Float32Array(nor), 3), uv: new BufferAttribute(new Float32Array(uv), 2), _in: new BufferAttribute(new Float32Array(ins), 1) };
  const geo = idx => { const q = new BufferGeometry(); for (const [a, b] of Object.entries(at)) q.setAttribute(a, b); q.setIndex(idx); return q; };   // the same vertices for them all (one copy on the GPU)
  const add = (o, name, idx) => { const m = new Mesh(geo(idx), mesh.material); m.name = name; m.castShadow = m.receiveShadow = true; m.frustumCulled = false; o.add(m); return m; };
  const body = new Object3D(), bits = new Group(); body.name = 'egg:body'; bits.name = 'egg:bits'; bits.visible = false;
  add(body, 'egg:whole', outer); body.add(bits);
  tris.forEach((T, k) => {
    const mid = new Vector3(); for (let i = 0; i < T.length; i++) mid.add(v.fromArray(pos, T[i] * 3)); mid.divideScalar(T.length);
    const b = new Object3D(), way = mid.clone().normalize(); b.name = 'egg:bit'; b.position.copy(mid);
    add(b, 'egg:piece', T).position.copy(mid).negate();
    // lying on the floor, its back up or its hollow up: how high its middle is then
    const lie = s => { const q = new Quaternion().setFromUnitVectors(way, _v.set(0, s, 0)); let lo = 0; for (const i of T) lo = Math.min(lo, v.fromArray(pos, i * 3).sub(mid).applyQuaternion(q).y); return -lo; };
    let r = 0; for (const i of T) r = Math.max(r, v.fromArray(pos, i * 3).distanceTo(mid));
    b.userData = { k, mid: mid.toArray(), way: way.toArray(), dome: lie(1), bowl: lie(-1), r };
    bits.add(b);
  });
  const core = add(bits, 'egg:core', outer); core.geometry = core.geometry.clone();   // the acid in it: the shell's own shape, smaller, all light
  { const p = core.geometry.attributes.position; for (let i = 0; i < p.count; i++) p.setXYZ(i, p.getX(i) * 0.84, p.getY(i) * 0.84, p.getZ(i) * 0.84); core.geometry.attributes._in.array.fill(2); }
  core.castShadow = core.receiveShadow = false;
  const low = a => { const s = Math.sin(a), c = Math.cos(a); let lo = 0, z = 0; for (let i = 0; i < n; i++) { const y = pos[i * 3 + 1] * c + pos[i * 3 + 2] * s; if (y < lo) { lo = y; z = -pos[i * 3 + 1] * s + pos[i * 3 + 2] * c; } } return [-lo, z]; };
  body.userData = { low: Array.from({ length: 33 }, (_, i) => low(-i / 32 * Math.PI / 2)) };   // leaning back this far (0 to 90 degrees): how high its middle is over the floor, and where it touches it
  const par = mesh.parent; par.remove(mesh); par.add(body);
  if (goo) goo.name = 'egg:goo';
}
function instance(name, add = true) {   // a copy of a model of its own (its own materials, so it can be tinted or fade alone)
  if (MADE[name]) { const root = MADE[name].make(), hold = new Object3D(); litAll(root); hold.add(root); if (add) scene.add(hold); return { name, hold, root, mats: [], seen: 0, made: MADE[name] }; }
  const t = tpl[name]; if (!t) return null;
  const root = cloneSkinned(t.root), mats = [];
  root.traverse(o => {
    if (!o.isMesh) return;
    const m0 = o.material, m = m0.clone();
    m.onBeforeCompile = m0.onBeforeCompile; m.customProgramCacheKey = m0.customProgramCacheKey;   // (a clone loses its shader's changes: the crawler's seam, the jelly, the crystal)
    if (m0.userData.seam !== undefined || o.geometry.attributes._em) m.userData = { seam: { value: new Color(0, 0, 0) } };
    if (m0.userData.fill) m.userData.fill = { value: 0 };   // (the crawler's: how full it is, acid())
    if (m0.userData.egg) m.userData.egg = eggUniforms();     // (the egg's: how bright inside, how far its cracks have run)
    if (m0.userData.eat) { m.userData.eat = freshEat(); o.customDepthMaterial = stoneShadow(m); }   // (the wall's: what has been eaten out of it, and of its shadow)
    lit(m);
    o.material = m; mats.push({ m, o, color: m.color.clone(), emissive: m.emissive ? m.emissive.clone() : null, ei: m.emissiveIntensity == null ? 1 : m.emissiveIntensity, tr: m.transparent, op: m.opacity });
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
let warmed = false, warming = Promise.resolve(), lastDraw = -1e9;   // warming: done (the loading screen waits for it)
const pend = [];                      // one-pixel passes waiting for the next frame of a match
function onePixel(Is) {               // a draw into one pixel with these copies in the scene: builds the shadow pass's shaders too (only drawing builds those)
  for (const I of Is) { scene.add(I.hold); I.hold.traverse(o => { o.frustumCulled = false; }); }
  R.setScissorTest(true); R.setScissor(0, 0, 1, 1); R.setViewport(0, 0, 1, 1);
  R.render(scene, eye);
  R.setScissorTest(false); R.setViewport(0, 0, R.domElement.width, R.domElement.height);
  for (const I of Is) scene.remove(I.hold);
  darkSoon();
}
// in a match, just before its next frame, which then draws the whole canvas again (so nothing flickers); with no match being drawn, at once (or after
// 300 ms at the most, should the last frame have been the match's last)
function pixelPass(Is) {
  if (performance.now() - lastDraw > 300) { onePixel(Is); return Promise.resolve(); }
  return new Promise(ok => { let done = false; const go = () => { if (done) return; done = true; onePixel(Is); ok(); }; pend.push(go); setTimeout(go, 300); });
}
// The phone took the page's graphics and gave them back (lost.mjs): everything made on them made again, before the next picture is drawn.
// o: {pics, wear}: the robots' sheets and the Quantum Graffiti suit's, as figure() and wear() had them, when those were canvases
// (the page can't tell which pictures survive: it makes them again). Nothing is drawn from the loss until this has run.
function restore(o = {}) {
  if (!R || R.getContext().isContextLost()) return false;
  back = true;
  for (const [T, pics] of [[FIG && FIG.tex, o.pics], [WEAR.tex, o.wear]]) if (T && pics) for (const k in pics) if (T[k]) { T[k].image = pics[k]; T[k].needsUpdate = true; }
  if (o.wear && WEAR.fab.value && o.wear.fab) { WEAR.fab.value.image = o.wear.fab; WEAR.fab.value.needsUpdate = true; }
  for (const [img, t] of MASKS) t.needsUpdate = true;
  repaint();
  const was = env; surround();
  ROOM.group.traverse(o => { for (const m of [].concat(o.material || [])) if (m.envMap === was) m.envMap = env; });   // (the room's surfaces hold the reflections themselves)
  for (const I of live.values()) I.topKey = I.faceKey = null;   // the pictures the game paints: sent up again
  rsKey.fill(NaN); SNAP.key.fill(NaN); SNAP.prev.fill(NaN); snapUse(false);
  if (SNAP.tex) { SNAP.tex.dispose(); SNAP.rt.depthTexture.dispose(); SNAP.rt.dispose(); SNAP.tex = SNAP.rt = null; }
  return true;
}
const wait = ms => new Promise(ok => setTimeout(ok, ms));
const keep = [];                      // the copies built while warming stay (unseen), so their shaders are never let go
function warmUp(name) {                // one model brought in to be warmed: a copy of it, its pictures on the GPU
  const tiny = document.createElement('canvas'); tiny.width = tiny.height = 4;
  const I = instance(name, false); if (!I) return null;
  keep.push(I);
  const U = I.root.userData || {}, mats = new Set();
  I.root.traverse(o => { if (o.name === 'bomb:burst' || o.name === 'egg:bits') o.visible = true; });   // the bomb's pieces as it bursts, the egg's as it hatches: their shaders too
  if (U.face) U.face.map = U.top.map = texFor(tiny, null);   // the striped gate: its pictures, as in a match
  else if (U.top) U.top.map = texFor(tiny, null);            // a hand's floor cap: its picture
  I.hold.traverse(o => { if (o.isMesh) for (const m of [].concat(o.material)) mats.add(m); });
  for (const m of mats) for (const k of ['map', 'emissiveMap', 'metalnessMap', 'roughnessMap', 'normalMap', 'bumpMap', 'aoMap', 'alphaMap']) if (m[k] && m[k].isTexture) R.initTexture(m[k]);
  return {I, U, mats: [...mats], was: [...mats].map(m => m.transparent)};
}
const LOOKS = [[false, false], [true, false], [true, true]];   // solid; see-through; and (the robot) as the developer's hologram
function look(W, [tr, holo]) {         // a warmed copy in one of its looks; false: it hasn't got that one
  if (holo && !W.U.holo) return false;
  W.mats.forEach(m => { m.transparent = tr; m.needsUpdate = true; });
  if (holo) { W.solid = W.U.mesh.material; W.U.mesh.material = W.U.holo; }
  return true;
}
const unlook = W => { if (W.solid) { W.U.mesh.material = W.solid; W.solid = null; } };
async function built() {               // every shader asked for so far is there (asked one by one: a question holds the page up until the phone answers, so never while the loading screen's title is being sprayed on)
  if (window.LOAD) await LOAD.calm;
  for (const p of R.info.programs.slice()) for (let n = 0; n < 400 && !p.isReady(); n++) await wait(15);
}
async function warmOne(name) { await warmAll([name]); }   // one that comes later, on its own (add, figure)
// A group's shaders are asked for together, so the phone's compiler works on many of them side by side (one model after the other took
// twice as long, 2026-12-20), then each model is drawn once in each look, into one pixel: that builds its shadow's shaders too
async function warmAll(names) {
  const all = [];
  for (const n of names) { try { const W = warmUp(n); if (W) all.push(W); } catch (e) {} await wait(0); }
  for (const l of LOOKS) for (const W of all) { try { if (look(W, l)) { R.compile(W.I.hold, eye, scene); unlook(W); } } catch (e) {} }
  await built();
  for (const l of LOOKS) for (const W of all) { try { if (look(W, l)) { await pixelPass([W.I]); unlook(W); await wait(0); } } catch (e) {} }
  for (const W of all) W.mats.forEach((m, i) => { m.transparent = W.was[i]; m.needsUpdate = true; });
}
// first: the models wanted most (the player's own constructs), before the others. While the loading screen is up they go in groups, as fast
// as they can; once it has gone, whatever is left is done one at a time with room between, so the menus and a match stay smooth
const under = () => !!window.LOAD && LOAD.slow && !LOAD.done;
async function warm() {
  const top = warmFirst.filter(n => tpl[n] || MADE[n]), names = [...new Set([...top, ...Object.keys(tpl), ...Object.keys(MADE)])];
  while (names.length) { await warmAll(names.splice(0, under() ? 5 : 1)); if (!under()) await wait(60); }
  try { for (const o of [club.pool, club.beams[0], club.glows[0]]) R.compile(o, eye, scene); await built(); } catch (e) {}   // the club's lights (all its beams share one program, its glows another)
  try { await pixelPass(keep); } catch (e) {}   // and all of them at once, as in a busy match (the shadow pass shares its materials between things)
  if (FX) await FX.warm(() => pixelPass([]));   // and the light effects' shaders
  if (MYC) await MYC.warm(eye, () => pixelPass([]));
  warmed = true;
}

// The shaders of the room itself, as a match draws it: on the screen, and into its still picture's depth (that one isn't toned: snapTake),
// built side by side before its first picture, which used to build them one by one with the page held up (the Sandbox's first opening).
async function roomReady() {
  if (!ready || !back) return;
  const rt = new WebGLRenderTarget(1, 1);
  try { if (roomOn) snapUse(false); R.compile(scene, eye); if (roomOn) { R.setRenderTarget(rt); R.compile(scene, eye); } } finally { R.setRenderTarget(null); rt.dispose(); }
  await built();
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
const _m = new Matrix4(), _a = new Matrix4(), _q = new Quaternion(), _v = new Vector3(), _eu = new Euler();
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

// The Acid Crawler, alive: crawler.mjs (how it carries itself over the ground), on ground that is the floor and the walls on it (stone.mjs)
const GROUND = makeGround();
const crawlerPose = makeCrawler({ time: TIME, setBone, rig: () => rigs.crawler, ground: GROUND });

// The Bouncy Bomb: pose {track: true, it rolls as far as it moves (the way it moves, without slipping), or dir: the way it is rolled
// (radians, board: 0 is +x, 90° is +y) and roll: how far (radians); sq: 0-1 squashed against what it bounced off, n: [nx, ny] that thing's normal;
// burst: bursting as it goes off, how far its pieces have gone out (in its radius), bits: their size (bombCut)}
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
  let B = inst.bits;                  // bursting: its pieces in place of the whole (bombCut)
  if (!B) { B = inst.bits = { whole: [], burst: [], bits: [], on: null }; r.traverse(o => { if (o.name === 'bomb:burst') B.burst.push(o); else if (o.name === 'bomb:bit') B.bits.push(o); else if (o.isMesh && o.name !== 'bomb:piece') B.whole.push(o); }); }
  const on = p.burst != null;
  if (on !== B.on) { B.on = on; for (const o of B.whole) o.visible = !on; for (const o of B.burst) o.visible = on; }
  if (on) for (const P of B.bits) {
    const u = P.userData, k = p.burst;
    P.position.set(u.mid[0] + u.way[0] * u.rad * k, u.mid[1] + u.way[1] * u.rad * k, u.mid[2] + u.way[2] * u.rad * k);
    P.quaternion.setFromAxisAngle(_v.set(u.axis[0], u.axis[1], u.axis[2]), k * u.spin); P.scale.setScalar(p.bits == null ? 1 : Math.max(0.001, p.bits));
  }
}

// The egg: pose {lean: how far it leans back (its tip up the board; radians), spin: turned about its own length, rock: [over forward, over to the
// right] (radians, about where it touches the floor), rise: how far up out of the floor it has come (0-1), glow: how bright the acid in it is, crack: how far its cracks have run from where it was struck
// (0-2, all round it), gap: how far its pieces have come apart (0-1; over 0 its pieces are drawn, not the whole), flash: a crack's burst of light,
// emb: how clearly what is inside shows against the light, out: s since it burst (or null), seed, cool: how far its pieces have cooled (0-1),
// melt: how far they have melted away (0-1), goo: the slime it stands in, how far it has spread (0-1)}
const EGGG = 24;                      // how fast its pieces fall (egg units a second a second)
const _e1 = new Vector3(), _e2 = new Vector3(), _eq = new Quaternion(), _er = new Quaternion(), _et = new Quaternion(), _eF = new Vector3(), _em = new Matrix4();
const rnd1 = (a, b) => { const x = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return x - Math.floor(x); };
function eggPose(inst, p) {
  let E = inst.egg;
  if (!E) { const by = n => { let f = null; inst.root.traverse(o => { if (o.name === 'egg:' + n && !f) f = o; }); return f; }; E = inst.egg = { body: by('body'), whole: by('whole'), core: by('core'), goo: by('goo'), pieces: by('bits') }; E.bits = E.pieces.children.filter(o => o.name === 'egg:bit'); }
  const out = p.out != null, seed = p.seed || 0, lean = p.lean || 0;
  const L = E.body.userData.low, f = Math.min(31.999, lean / (Math.PI / 2) * 32), i = f | 0, u = f - i, up = L[i][0] + (L[i + 1][0] - L[i][0]) * u, foot = L[i][1] + (L[i + 1][1] - L[i][1]) * u;
  // standing: leaning back on its slime, rocking about where it touches the floor
  const Q = E.body.quaternion.setFromAxisAngle(_e1.set(1, 0, 0), -lean).multiply(_eq.setFromAxisAngle(_e1.set(0, 1, 0), p.spin || 0));
  E.body.position.set(0, up - 0.05 - 1.9 * (1 - (p.rise == null ? 1 : p.rise)), 0);
  const R = p.rock; if (R && (R[0] || R[1])) { _er.setFromEuler(_eu.set(-R[0], 0, -R[1])); E.body.position.sub(_e1.set(0, 0, foot)).applyQuaternion(_er).add(_e1); Q.premultiply(_er); }
  E.whole.visible = !out && !(p.gap > 0); E.pieces.visible = !E.whole.visible; E.core.visible = !out;
  if (E.goo) { const k = p.goo == null ? 1 : p.goo; E.goo.visible = k > 0.01; E.goo.scale.set(k, Math.max(0.01, k * k), k); }
  const from = _eF.set(0, 0.62, 0.78).normalize().applyQuaternion(_et.copy(Q).invert());   // struck from inside, on the side toward the eye
  for (const b of E.bits) {
    const d = b.userData, k = d.k, way = _e1.fromArray(d.way);
    const open = p.gap > 0 ? Math.min(1, Math.max(0, ((p.crack || 0) - 1.25 * way.distanceTo(from) + 0.5) / 0.5)) * p.gap : 0;   // the pieces the cracks have reached heave apart
    b.position.fromArray(d.mid).addScaledVector(way, open * (0.1 + 0.07 * rnd1(k, seed + 1)));
    b.quaternion.setFromAxisAngle(_e2.set(way.z, 0.3, -way.x).normalize(), open * 0.22 * (rnd1(k, seed + 2) - 0.5)); b.scale.setScalar(1);
    if (!out) continue;
    // burst: each piece flung out its own way, tumbling, down onto the floor, a bounce, and rocking still on its back or its hollow. The big ones at the
    // foot only fall open. (Worked out in the arena's own space, then back into the egg's.)
    const t = p.out, a = _e1.fromArray(d.way).applyQuaternion(Q), big = d.r > 0.62 ? 0.55 : 1, r1 = rnd1(k, seed + 3), r2 = rnd1(k, seed + 4), r3 = rnd1(k, seed + 5);
    const flat = Math.hypot(a.x, a.z) || 1, an = Math.atan2(a.x, a.z) + (r3 - 0.5) * 0.7, far = big * (1.5 + 1.1 * r1) * (0.65 + 0.35 * flat), vy = (2.4 + 2.2 * Math.max(0, a.y) + 2 * r2) * big;
    const P0 = _e2.copy(b.position).applyQuaternion(Q).add(E.body.position), bowl = r2 < 0.36, rest = bowl ? d.bowl : d.dome;
    const tl = (vy + Math.sqrt(vy * vy + 2 * EGGG * Math.max(0.01, P0.y - rest))) / EGGG, vb = 0.26 * (EGGG * tl - vy), tb = 2 * vb / EGGG, tt = t - tl;
    const y = tt < 0 ? P0.y + vy * t - EGGG / 2 * t * t : tt < tb ? rest + vb * tt - EGGG / 2 * tt * tt : rest;
    const go = far * (1 - Math.exp(-8 * Math.min(t, tl + tb))) / (1 - Math.exp(-8 * (tl + tb)));   // (fast at first: clear of what leaps out)
    const q0 = _eq.copy(Q).multiply(b.quaternion), tum = _er.setFromAxisAngle(_v.set(Math.cos(an), 0.35 * (r1 - 0.5), -Math.sin(an)).normalize(), Math.min(t, tl) * (5 + 7 * r3) * big).multiply(q0);
    const lie = _et.setFromUnitVectors(a, _v.set(0, bowl ? -1 : 1, 0)).multiply(q0);
    const s = Math.min(1, Math.max(0, (t - 0.55 * tl) / (0.45 * tl + 0.1))), e = s * s * (3 - 2 * s);
    b.quaternion.copy(tum).slerp(lie, e);
    if (tt > 0) { const j = 0.3 * Math.exp(-tt * 6) * Math.sin(tt * 26 + r1 * 6); b.quaternion.premultiply(_er.setFromAxisAngle(_v.set(Math.cos(an + 1), 0, -Math.sin(an + 1)), j)); }
    const m = p.melt ? Math.min(1, Math.max(0, p.melt * 1.35 - 0.35 * r1)) : 0;
    b.position.set(P0.x + Math.sin(an) * go, y - m * (rest * 1.6 + 0.12), P0.z + Math.cos(an) * go); b.scale.setScalar((1 - 0.16 * Math.min(1, t / 0.3)) * (1 - 0.35 * m));
    d.at = [b.position.x, b.position.y, b.position.z, t > tl ? 1 : 0, m];
    b.position.sub(E.body.position).applyQuaternion(_et.copy(Q).invert()); b.quaternion.premultiply(_et);   // (its place in the egg)
  }
  for (const q of inst.mats) {
    const w = q.m.userData.egg; if (!w) continue;
    w.uEgg.value.set(p.glow || 0, p.crack || 0, p.flash || 0, p.emb || 0); w.uEgg2.value.set(out ? 1 : 0, p.cool || 0, seed, p.gap || 0); w.uFrom.value.copy(from);
  }
}
function bits(key) {                  // a burst egg's pieces as last drawn (board units: x, y, z up, whether it has landed, how far it has melted), for the game's light and the tests
  const I = live.get(key); if (!I || !I.egg || !I.egg.pieces.visible) return null;
  I.hold.updateMatrixWorld(true);
  return I.egg.bits.map(b => { const a = b.userData.at; b.getWorldPosition(_tf); return [_tf.x, _tf.z, _tf.y, a ? a[3] : 0, a ? a[4] : 0]; });
}

// The Rubber Hand: pose {fist: 0-1 its fingers closed, spread: 0-1 splayed wide, ws, wc: the idle wriggle (sin and cos of its phase)}
function handPose(inst, p) {
  const m = inst.morph; if (!m) return;
  const d = m.morphTargetDictionary, w = m.morphTargetInfluences;
  w[d.fist] = p.fist || 0; w[d.spread] = p.spread || 0; w[d.wig_s] = p.ws || 0; w[d.wig_c] = p.wc || 0;
}

// The Croaker: pose {gape: 0-1 its jaw dropped open (its tongue comes out between its lips), gulp: 0-1 its throat swollen}
function frogPose(inst, p) {
  const m = inst.morph; if (!m) return;
  const d = m.morphTargetDictionary, w = m.morphTargetInfluences;
  w[d.gape] = p.gape || 0; w[d.gulp] = p.gulp || 0;
}

// The Hazard Puffs bag: pose {open: 0 sealed, as it came - 1 its mouth torn open and rounded out}
function bagPose(inst, p) {
  const m = inst.morph; if (m) m.morphTargetInfluences[m.morphTargetDictionary.open] = p.open || 0;
}

const POSE = { crawler: crawlerPose, bomb: bombPose, hand: handPose, cannon: cannonPose, egg: eggPose, frog: frogPose, puffs: bagPose };

// ---------------------------------------------------------------- things made here: the rubber hand's arm, socket and floor cap
const HANDTEX = {};
function handTex(k) {                 // the rubber hand's socket and cap pictures, painted once: colour, bumps (light = raised), roughness
  if (HANDTEX[k]) return HANDTEX[k];
  let P = null, n = 0;                 // (the three are painted together, and again together should the phone lose them)
  const tex = (i, color) => { const t = painted(() => { if (!P || n === 3) { P = handPaint(k); n = 0; } n++; return P[i]; }); t.colorSpace = color ? SRGBColorSpace : NoColorSpace; t.anisotropy = 4; return t; };
  return HANDTEX[k] = { map: tex(0, true), bump: tex(1, false), rough: tex(2, false) };
}
function handPaint(k) {               // [colour, bumps, roughness]: the same each time
  const n = 256, mk = () => { const c = document.createElement('canvas'); c.width = c.height = n; return c; };
  const M = mk(), B = mk(), Rf = mk(), m = M.getContext('2d'), b = B.getContext('2d'), r = Rf.getContext('2d'), h = n / 2;
  let sd = k.length * 7.31; const rnd = () => (sd = (sd * 9301 + 49297) % 233280) / 233280;
  const grey = (g, v) => { const c = Math.round(v * 255); g.fillStyle = `rgb(${c},${c},${c})`; };
  const ring = (g, R, w, style) => { g.strokeStyle = style; g.lineWidth = w; g.beginPath(); g.arc(h, h, R, 0, Math.PI * 2); g.stroke(); };
  if (k === 'sockTop' || k === 'capUnder') {   // round, its middle the cap's middle (a cylinder's ends map the picture's circle on to it)
    const steel = k === 'sockTop' ? [0.62, 0.64, 0.67] : [0.42, 0.45, 0.5];
    m.fillStyle = `rgb(${steel.map(v => Math.round(v * 255)).join(',')})`; m.fillRect(0, 0, n, n); grey(b, 0.5); b.fillRect(0, 0, n, n); grey(r, 0.45); r.fillRect(0, 0, n, n);
    for (let R = 4; R < h; R += 1.6) {        // turned on a lathe: fine rings, each a little lighter or darker, rougher or smoother
      const v = rnd(); ring(m, R, 1.2, `rgba(${v > 0.5 ? '255,255,255' : '20,24,30'},${0.05 + 0.08 * rnd()})`); ring(r, R, 1.2, `rgba(${v > 0.5 ? '0,0,0' : '255,255,255'},${0.12 * rnd()})`);
    }
    if (k === 'sockTop') {
      const hole = n * 0.235;                  // the hole the arm comes up through: dark, deep, a bright chamfer round its lip
      const g = m.createRadialGradient(h, h, 0, h, h, hole); g.addColorStop(0, '#050506'); g.addColorStop(0.75, '#101114'); g.addColorStop(1, '#2b2e33');
      m.fillStyle = g; m.beginPath(); m.arc(h, h, hole, 0, Math.PI * 2); m.fill(); ring(m, hole + 3, 3, 'rgba(235,240,245,.85)'); ring(m, hole + 6, 1.5, 'rgba(20,22,26,.6)');
      grey(b, 0.15); b.beginPath(); b.arc(h, h, hole, 0, Math.PI * 2); b.fill(); ring(b, hole + 3, 3, 'rgb(200,200,200)');
      grey(r, 0.9); r.beginPath(); r.arc(h, h, hole, 0, Math.PI * 2); r.fill(); ring(r, hole + 3, 3, 'rgb(40,40,40)');
      ring(m, h * 0.86, 4, 'rgba(18,20,24,.45)'); ring(b, h * 0.86, 4, 'rgb(70,70,70)');   // a groove under the rim
    } else {                                   // a hatch: a raised ring and four ribs from a hub, rivets round its edge, grime in the corners
      for (const [R, w] of [[h * 0.92, 7], [h * 0.55, 6]]) { ring(m, R, w, 'rgba(255,255,255,.22)'); ring(m, R + w * 0.6, 2, 'rgba(10,12,16,.45)'); ring(b, R, w, 'rgb(225,225,225)'); ring(r, R, w, 'rgb(70,70,70)'); }
      for (let i = 0; i < 4; i++) {
        const a = i * Math.PI / 2 + Math.PI / 4, c = Math.cos(a), s2 = Math.sin(a);
        for (const [g, st, w] of [[m, 'rgba(255,255,255,.2)', 9], [b, 'rgb(225,225,225)', 9], [r, 'rgb(70,70,70)', 9], [m, 'rgba(10,12,16,.35)', 2]]) {
          g.strokeStyle = st; g.lineWidth = w; g.lineCap = 'round'; g.beginPath(); g.moveTo(h + c * h * 0.18, h + s2 * h * 0.18); g.lineTo(h + c * h * 0.88, h + s2 * h * 0.88); g.stroke();
        }
      }
      for (const [g, st] of [[m, 'rgba(255,255,255,.28)'], [b, 'rgb(235,235,235)'], [r, 'rgb(60,60,60)']]) { g.fillStyle = st; g.beginPath(); g.arc(h, h, h * 0.2, 0, Math.PI * 2); g.fill(); }
      for (let i = 0; i < 4; i++) {            // grime settled between the ribs
        const a = i * Math.PI / 2, gr = m.createRadialGradient(h + Math.cos(a) * h * 0.4, h + Math.sin(a) * h * 0.4, 0, h + Math.cos(a) * h * 0.4, h + Math.sin(a) * h * 0.4, h * 0.4);
        gr.addColorStop(0, 'rgba(60,48,36,.22)'); gr.addColorStop(1, 'rgba(60,48,36,0)'); m.fillStyle = gr; m.fillRect(0, 0, n, n);
      }
    }
    const nb = k === 'sockTop' ? 0 : 12, br = h * 0.8;   // rivets round the hatch's edge (the socket's bolts are real ones)
    for (let i = 0; i < nb; i++) {
      const a = i / nb * Math.PI * 2, x = h + Math.cos(a) * br, y = h + Math.sin(a) * br;
      const g = m.createRadialGradient(x - 1.5, y - 1.5, 0, x, y, 5); g.addColorStop(0, '#f4f6f8'); g.addColorStop(0.6, '#9aa1a9'); g.addColorStop(1, '#3a3f45');
      m.fillStyle = g; m.beginPath(); m.arc(x, y, 5, 0, Math.PI * 2); m.fill();
      grey(b, 0.95); b.beginPath(); b.arc(x, y, 5, 0, Math.PI * 2); b.fill(); grey(r, 0.25); r.beginPath(); r.arc(x, y, 5, 0, Math.PI * 2); r.fill();
    }
    for (let i = 0; i < 18; i++) {             // scuffs
      const R = h * (0.3 + 0.62 * rnd()), a = rnd() * 6.28, l = 0.15 + 0.4 * rnd();
      m.strokeStyle = `rgba(255,255,255,${0.08 + 0.12 * rnd()})`; m.lineWidth = 1; m.beginPath(); m.arc(h, h, R, a, a + l); m.stroke();
    }
  } else if (k === 'sockSide') {               // knurled: fine upright ribs all round, a bright chamfer at its top edge, darker toward the floor
    const g = m.createLinearGradient(0, 0, 0, n); g.addColorStop(0, '#9aa0a7'); g.addColorStop(0.12, '#e8ecef'); g.addColorStop(0.2, '#6d737a'); g.addColorStop(1, '#3c4147');
    m.fillStyle = g; m.fillRect(0, 0, n, n); grey(b, 0.5); b.fillRect(0, 0, n, n); grey(r, 0.4); r.fillRect(0, 0, n, n);
    for (let x = 0; x < n; x += 4) {
      m.fillStyle = 'rgba(255,255,255,.16)'; m.fillRect(x, n * 0.22, 1.5, n * 0.7); m.fillStyle = 'rgba(0,0,0,.22)'; m.fillRect(x + 2, n * 0.22, 1.5, n * 0.7);
      grey(b, 0.85); b.fillRect(x, n * 0.22, 2, n * 0.7); grey(b, 0.2); b.fillRect(x + 2, n * 0.22, 2, n * 0.7);
    }
    m.fillStyle = 'rgba(20,22,26,.5)'; m.fillRect(0, n * 0.92, n, n * 0.08); grey(b, 0.3); b.fillRect(0, n * 0.92, n, n * 0.08);
  } else {                                      // capEdge: the floor's cut edge, round the cap: its tile on top, a line of grout, concrete with stones in it
    m.fillStyle = '#b9b6b1'; m.fillRect(0, 0, n, n); grey(b, 0.5); b.fillRect(0, 0, n, n); grey(r, 0.85); r.fillRect(0, 0, n, n);
    const tile = n * 0.3;
    const tg = m.createLinearGradient(0, 0, 0, tile); tg.addColorStop(0, '#ffffff'); tg.addColorStop(1, '#dcdde3'); m.fillStyle = tg; m.fillRect(0, 0, n, tile);
    grey(r, 0.2); r.fillRect(0, 0, n, tile); grey(b, 0.62); b.fillRect(0, 0, n, tile);
    m.fillStyle = '#8d8a85'; m.fillRect(0, tile, n, n * 0.05); grey(b, 0.3); b.fillRect(0, tile, n, n * 0.05);
    for (let i = 0; i < 520; i++) {           // the aggregate: little stones, light and dark, bumps of their own
      const x = rnd() * n, y = tile + n * 0.06 + rnd() * (n - tile - n * 0.06), s2 = 1 + rnd() * 3.2, v = rnd();
      m.fillStyle = v > 0.55 ? `rgba(225,222,216,${0.5 + 0.4 * rnd()})` : `rgba(96,92,86,${0.4 + 0.4 * rnd()})`; m.beginPath(); m.ellipse(x, y, s2, s2 * (0.6 + 0.4 * rnd()), rnd() * 3, 0, Math.PI * 2); m.fill();
      grey(b, v > 0.55 ? 0.7 : 0.35); b.beginPath(); b.arc(x, y, s2 * 0.9, 0, Math.PI * 2); b.fill();
    }
  }
  return [M, B, Rf];
}
const ARM_N = 20, ARM_M = 10;           // lengthwise and round
function tubeGeo(N, M) {                // a tube's mesh, N rings of M + 1 points, placed each frame by bend()
  const n = (N + 1) * (M + 1), g = new BufferGeometry(), idx = [];
  g.setAttribute('position', new BufferAttribute(new Float32Array(n * 3), 3));
  g.setAttribute('normal', new BufferAttribute(new Float32Array(n * 3), 3));
  for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) {
    const a = i * (M + 1) + j, b = a + M + 1;
    idx.push(a, b, a + 1, b, b + 1, a + 1);
  }
  g.setIndex(idx);
  return g;
}
const _bq = [new Vector3(), new Vector3(), new Vector3(), new Vector3()], _bc = new Vector3(), _bc2 = new Vector3(), _bt = new Vector3(), _bs = new Vector3(), _bu = new Vector3(), _br = new Vector3();
function bend(g, pts, N, M, rad) {      // a tube's mesh along the curve through pts (four control points, board units), rad(u) thick at u (0 to 1 along it)
  const q = pts.map((p, i) => _bq[i].set(p[0], p[2], p[1])), P = g.attributes.position.array, Nn = g.attributes.normal.array;
  const at = (u, o) => { const v = 1 - u; return o.set(0, 0, 0).addScaledVector(q[0], v * v * v).addScaledVector(q[1], 3 * v * v * u).addScaledVector(q[2], 3 * v * u * u).addScaledVector(q[3], u * u * u); };
  const c = _bc, c2 = _bc2, tan = _bt, side = _bs, up = _bu, ref = _br;
  for (let i = 0; i <= N; i++) {
    const u = i / N;
    at(u, c); at(Math.min(1, u + 0.01), c2); tan.subVectors(c2, c); if (u >= 1) { at(0.99, c2); tan.subVectors(c, c2); }
    if (tan.lengthSq() < 1e-12) tan.set(0, 0, -1);
    tan.normalize();
    ref.set(0, 1, 0); if (Math.abs(tan.y) > 0.9) ref.set(1, 0, 0);
    side.crossVectors(tan, ref).normalize(); up.crossVectors(side, tan).normalize();
    const r = rad(u);
    for (let j = 0; j <= M; j++) {
      const a = j / M * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a), k = (i * (M + 1) + j) * 3;
      const nx = side.x * ca + up.x * sa, ny = side.y * ca + up.y * sa, nz = side.z * ca + up.z * sa;
      Nn[k] = nx; Nn[k + 1] = ny; Nn[k + 2] = nz;
      P[k] = c.x + nx * r; P[k + 1] = c.y + ny * r; P[k + 2] = c.z + nz * r;
    }
  }
  g.attributes.position.needsUpdate = true; g.attributes.normal.needsUpdate = true;
}
const TONGUE_N = 18, TONGUE_M = 10;
function wetPink() {                    // a frog's tongue: wet, glossy pink, a little light coming through it so it stays pink in the shade
  const p = new MeshPhysicalMaterial({ color: new Color().setRGB(1, 0.36, 0.6, SRGBColorSpace), roughness: 0.28, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.06,
    sheen: 0.5, sheenRoughness: 0.4, sheenColor: new Color().setRGB(1, 0.7, 0.85, SRGBColorSpace), envMapIntensity: 1.2 });
  p.emissive.setRGB(0.55, 0.08, 0.22, SRGBColorSpace); p.emissiveIntensity = 0.22;
  return p;
}
const MADE = {
  tree: TREE,                         // the Tree Wall: tree.mjs
  tongue: {
    make() {                        // a tube from its mouth to the tip, and the sticky blob on the end
      const grp = new Group(), m = wetPink();
      const body = new Mesh(tubeGeo(TONGUE_N, TONGUE_M), m); body.name = 'tongue:body';
      const tip = new Mesh(new SphereGeometry(1, 18, 12), m); tip.name = 'tongue:tip';
      for (const o of [body, tip]) { o.castShadow = o.receiveShadow = true; o.frustumCulled = false; grp.add(o); }
      grp.userData = { body, tip };
      return grp;
    },
    pose(I, t) {                    // along t.pts (its mouth first), t.r thick, swelling into the blob (t.tip across) at its end
      const U = I.root.userData, r = t.r || 2, e = t.pts[3];
      bend(U.body.geometry, t.pts, TONGUE_N, TONGUE_M, u => r * (1 + 0.25 * u));
      U.tip.position.set(e[0], e[2], e[1]); U.tip.scale.set(t.tip || r * 1.5, (t.tip || r * 1.5) * 0.85, t.tip || r * 1.5);
    },
  },
  arm: {
    make() {
      const g = tubeGeo(ARM_N, ARM_M);
      const mesh = new Mesh(g, rubber(new MeshStandardMaterial({ color: new Color().setRGB(0.97, 0.58, 0.12, SRGBColorSpace) })));
      mesh.castShadow = mesh.receiveShadow = true; mesh.frustumCulled = false;
      return mesh;
    },
    pose(I, t) {                    // a tube along the curve through t.pts (board units), t.r thick, thinning a little toward the hand
      bend(I.root.geometry, t.pts, ARM_N, ARM_M, u => t.r * (1.12 - 0.22 * u));
    },
  },
  socket: {
    make() {                        // a machined steel collar on the floor: its top turned on a lathe, a dark hole with a rubber seal round it and
      // bolts round that, its side knurled, under a polished rim (pictures painted once, with bumps so they catch the light)
      const grp = new Group(), top = handTex('sockTop'), side = handTex('sockSide');
      const steel = (T, rough, extra) => new MeshStandardMaterial(Object.assign({ color: 0xffffff, map: T.map, bumpMap: T.bump, bumpScale: 1.2, roughnessMap: T.rough, metalness: 0.72, roughness: rough }, extra));
      const body = new Mesh(new CylinderGeometry(8.5, 10, 3.2, 40), [steel(side, 1, {}), steel(top, 1, {}), new MeshStandardMaterial({ color: 0x2a2d31 })]); body.position.y = 1.6;
      const rim = new Mesh(new TorusGeometry(8.2, 1.15, 12, 40), new MeshStandardMaterial({ color: new Color().setRGB(0.86, 0.88, 0.9, SRGBColorSpace), metalness: 0.95, roughness: 0.16 }));
      rim.rotation.x = Math.PI / 2; rim.position.y = 3.2;
      const seal = new Mesh(new TorusGeometry(3.9, 0.55, 8, 32), new MeshStandardMaterial({ color: new Color().setRGB(0.09, 0.09, 0.1, SRGBColorSpace), roughness: 0.55, metalness: 0 }));
      seal.rotation.x = Math.PI / 2; seal.position.y = 3.25;
      const boltM = new MeshStandardMaterial({ color: new Color().setRGB(0.78, 0.8, 0.83, SRGBColorSpace), metalness: 0.9, roughness: 0.26 }), boltG = new CylinderGeometry(0.62, 0.62, 0.55, 6);
      for (const o of [body, rim, seal]) { o.castShadow = o.receiveShadow = true; grp.add(o); }
      for (let i = 0; i < 6; i++) { const a = i / 6 * Math.PI * 2 + 0.26, b = new Mesh(boltG, boltM); b.position.set(Math.cos(a) * 5.75, 3.42, Math.sin(a) * 5.75); b.rotation.y = a; b.castShadow = true; grp.add(b); }
      return grp;
    },
  },
  cap: {
    make() {                        // a round of the floor, 10 across and 2.4 thick: its top the floor's own picture (given), its cut edge and underside bare
      const E = handTex('capEdge'), U = handTex('capUnder');   // its cut edge: the tile and the concrete under it; under it: a ribbed steel hatch
      const edge = new MeshStandardMaterial({ map: E.map, bumpMap: E.bump, bumpScale: 1, roughnessMap: E.rough, roughness: 1, metalness: 0 });
      const top = new MeshStandardMaterial({ roughness: 0.5 }), under = new MeshStandardMaterial({ map: U.map, bumpMap: U.bump, bumpScale: 1.4, roughnessMap: U.rough, roughness: 1, metalness: 0.65 });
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
  well: {
    make() {                        // the Gravity 8 Ball: a plain, smooth ball of glossy black, 10 in radius, with a flat white circle and its 8 on one side
      // (the owner, 2026-12-18: a normal sphere with an 8 on it, no raised 8, no painting). Its picture is painted once; pulling, it glows faintly violet
      const map = painted(eightTex); map.colorSpace = SRGBColorSpace; map.anisotropy = 4;
      const glass = new MeshPhysicalMaterial({ map, emissive: new Color(0.42, 0.14, 0.85), emissiveIntensity: 0, roughness: 0.12, metalness: 0, clearcoat: 1, clearcoatRoughness: 0.03 });
      const ball = new Mesh(new SphereGeometry(10, 48, 32), glass); ball.castShadow = ball.receiveShadow = true;
      const spin = new Group(); spin.position.y = 10; spin.rotation.y = -Math.PI / 2; spin.add(ball);   // its 8 toward the camera to begin with
      const grp = new Group(); grp.add(spin); grp.userData = { glass, spin };
      return grp;
    },
    pose(I, t) {                    // where it is, how big (it swells into being), rolled over as it really rolls (the way it goes, as far as it went), and its glow
      const s = Math.max(0.001, t.s == null ? 1 : t.s), U = I.root.userData;
      I.hold.position.set(t.x, t.z || 0, t.y); I.hold.scale.setScalar(s); I.hold.rotation.set(0, 0, 0);
      const r0 = I.rl == null ? t.roll || 0 : I.rl, d = (t.roll || 0) - r0; I.rl = t.roll || 0;
      if (d > 1e-4 && d < 200) { const a = t.ra || 0; W8A.set(Math.sin(a), 0, -Math.cos(a)); U.spin.quaternion.premultiply(W8Q.setFromAxisAngle(W8A, d / 10)); }   // rolling without slipping: a turn of its radius for each 10 it goes
      U.glass.emissiveIntensity = 0.05 * Math.max(0, (t.light == null ? 1 : t.light) - 0.6);
    },
  },
};
const W8Q = new Quaternion(), W8A = new Vector3();
function eightTex() {                 // the 8 Ball's picture, wrapped round it: glossy black, a white circle with a bold black 8 on one side (drawn as it should look on the ball's middle)
  const W = 512, H = 256, c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d'), cx = W * 0.5, cy = H / 2, R = 40;
  g.fillStyle = '#050407'; g.fillRect(0, 0, W, H);
  g.fillStyle = '#f4f3f1'; g.beginPath(); g.ellipse(cx, cy, R, R * 1.02, 0, 0, Math.PI * 2); g.fill();
  g.fillStyle = '#060508'; g.font = '900 62px Exo, "Arial Black", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('8', cx, cy + 3);
  return c;
}
// The striped wall across the middle as a match starts (the owner's design, 2026-12-14): a bar of concrete with hazard tape along
// its top (the game paints both pictures: face, top), a steel post at each end with a yellow siren light spinning on it while the
// wall stands. When it drops it sinks into the floor (the floor hides what is under it), its taped top coming down to lie where
// the game's own copy of the tape stays on the floor. Each siren is an amber dome lit from inside, the hot spot of its two beams
// turning round it, a glow round it that flares as a beam swings toward you, and the two beams sweeping round through the air
// (cones of light, as the club's). Their light lands on what is round them as light does: on the floor (a pool worked out from
// both lamps, dimming with distance to nothing long before its edges, so it never shows a shape of its own) and on the wall and
// its posts (their own colours lit amber, brightest where a beam is pointing).
//   thing: x, y the middle of its foot's front edge; w, h, d its size standing; up how far out of the floor (0-1, a little over as
//   it pops up); face, top its pictures (faceKey changes when they do); siren 0-1 how bright its lights; spin how far round they
//   have turned (radians); flash 0-1 a beat of the countdown (the lights flare)
const SIREN_COL = [1.0, 0.68, 0.08];   // (as the screen shows it)
const SIREN_REACH = 300;               // how far a siren's light reaches over the floor (board units: nothing left by then)
const SIREN_LAMP = `uniform vec3 uS[2]; uniform vec2 uDir[2]; uniform float uK;
float sirenBeam(vec2 d, vec2 dir) { vec2 u = d / max(length(d), 0.001); return smoothstep(0.84, 0.99, abs(dot(u, dir))); }   // in one beam or the other (they point opposite ways)
`;
const SPOOL_V = `varying vec3 vW; varying vec2 vUv;
void main() { vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
const SIREN_F = SIREN_LAMP + `uniform vec3 uCol;
varying vec3 vW; varying vec2 vUv;
void main() {
  vec3 e = vec3(0.0);
  for (int i = 0; i < 2; i++) {
    vec2 d = vW.xz - uS[i].xz; float r = length(d);
    float fade = 1.0 - smoothstep(${(SIREN_REACH * 0.3).toFixed(1)}, ${SIREN_REACH.toFixed(1)}, r);   // dimmer farther off, and nothing at all by its reach
    float fall = fade / (1.0 + r * r / 2600.0);
    float beam = sirenBeam(d, uDir[i]) * smoothstep(5.0, 22.0, r);   // (out from under the lamp)
    float near = exp(-r * r / 900.0);                                 // the lamp's own light round its foot, all ways
    e += uCol * (beam * fall * 1.6 + near * 0.55 + fall * 0.08);
  }
  e *= smoothstep(0.0, 0.07, vUv.x) * smoothstep(1.0, 0.93, vUv.x);   // (fading out where the floor meets the side walls)
  e = vec3(1.0) - exp(-1.5 * e * uK);
  e += vec3(max(0.0, dot(e, vec3(0.3333)) - 0.42) * 0.6);            // where it is strongest it burns toward white, as bright light does
  gl_FragColor = vec4(e, dot(e, vec3(0.3333)) * 0.72);              // (its colour tints the floor)
}`;
const SDOME_V = `varying vec3 vN; varying vec3 vVN; varying vec3 vV;
void main() { vN = normal; vVN = normalize(normalMatrix * normal); vec4 v = modelViewMatrix * vec4(position, 1.0); vV = v.xyz; gl_Position = projectionMatrix * v; }`;
const SDOME_F = `uniform vec3 uCol; uniform vec2 uAim; uniform float uK;
varying vec3 vN; varying vec3 vVN; varying vec3 vV;
void main() {
  vec3 n = normalize(vN);
  float c = dot(normalize(n.xz + vec2(0.0001)), uAim) * sqrt(max(0.0, 1.0 - n.y * n.y));   // facing along a beam (less up at its crown)
  float hot = pow(max(c, 0.0), 7.0) + pow(max(-c, 0.0), 7.0);
  float rim = 1.0 - abs(dot(normalize(vVN), normalize(-vV)));
  hot += pow(max(n.y, 0.0), 5.0) * 0.55;                                       // (and the lamp glaring through its crown)
  vec3 off = uCol * (0.36 + 0.3 * rim);                                         // unlit: deep amber plastic
  vec3 on = uCol * (0.82 + 0.3 * rim) + vec3(0.0, 0.3, 0.62) * (0.25 + 0.75 * hot) + vec3(0.0, 0.05, 0.1) * hot;   // lit from inside: hottest (toward white) where a beam comes out
  gl_FragColor = vec4(min(vec3(1.0), mix(off, on, min(uK, 1.0)) + vec3(0.0, 0.2, 0.4) * hot * max(0.0, uK - 1.0)), 1.0);
}`;
const SHALO_V = `varying vec2 vP;
void main() {                          // a picture always facing the eye, a little in front of the lamp (so it lies over the dome)
  vP = position.xy * 2.0;
  vec4 v = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0);
  v.xy += position.xy * vec2(length(modelMatrix[0].xyz), length(modelMatrix[1].xyz)); v.z += 9.0;
  gl_Position = projectionMatrix * v;
}`;
const SHALO_F = `uniform vec3 uCol; uniform float uK; uniform float uFace;
varying vec2 vP;
void main() {
  float r = length(vP);
  float halo = exp(-r * r * 11.0) * 1.1 + exp(-r * 4.5) * 0.4;                  // the glow in the air round it
  float core = exp(-r * r * 260.0) * (0.35 + 1.3 * uFace);                        // its hot middle, blinding as a beam faces you
  float flare = exp(-vP.y * vP.y * 1400.0) * pow(max(0.0, 1.0 - abs(vP.x)), 2.0) * uFace * 1.1;   // and a streak across it
  vec3 e = (uCol * (halo * (0.7 + 0.6 * uFace) + flare) + vec3(1.0, 0.95, 0.8) * core) * uK * (1.0 - smoothstep(0.6, 1.0, r));
  e = vec3(1.0) - exp(-1.6 * e);
  gl_FragColor = vec4(e, dot(e, vec3(0.3333)) * 0.55);
}`;
const SWALL = SIREN_LAMP + `uniform vec3 uColL;
vec3 sirenOn(vec3 w) {                 // the sirens' light on the wall and its posts: brightest close by and where a beam points
  vec3 e = vec3(0.0);
  for (int i = 0; i < 2; i++) { vec3 d = w - uS[i]; float r2 = dot(d, d); e += uColL * (sirenBeam(d.xz, uDir[i]) * 2.6 + 0.6) * (1.0 / (1.0 + r2 / 900.0)); }
  return e * uK;
}
`;
const OVERB = { blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, blendSrcAlpha: OneFactor, blendDstAlpha: OneMinusSrcAlphaFactor };   // light that tints what is under it (the floor is nearly white: light only added onto it barely shows)
const SBEAM_F = () => BEAM_F.replace('gl_FragColor = vec4(uCol * (uK * core * along * haze), 0.0);',
  'float k = uK * core * along * haze; vec3 c = uCol + vec3(0.0, 0.25, 0.5) * smoothstep(0.4, 0.0, vT);   // (whiter close to the lamp)\n' +
  '  vec3 e = vec3(1.0) - exp(-1.6 * k * c); gl_FragColor = vec4(e, min(1.0, k) * 0.42);');
MADE.gate = {
  make() {
    const grp = new Group(), lift = new Group(), srgb = (r, g, b) => new Color().setRGB(r, g, b, SRGBColorSpace);
    const SU = { uS: { value: [new Vector3(), new Vector3()] }, uDir: { value: [new Vector2(1, 0), new Vector2(1, 0)] }, uCol: { value: new Vector3(...SIREN_COL) }, uK: { value: 0 },
      uColL: { value: new Vector3(...new Color().setRGB(...SIREN_COL, SRGBColorSpace).toArray()) } };
    const onWall = m => {                // a material of the wall's lit by the sirens too (its own colour, so the tape's black stays black; lit() gives it vLfW, where it is)
      m.onBeforeCompile = sh => {
        Object.assign(sh.uniforms, { uS: SU.uS, uDir: SU.uDir, uK: SU.uK, uColL: SU.uColL });
        sh.fragmentShader = SWALL + sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n  totalEmissiveRadiance += diffuseColor.rgb * sirenOn(vLfW);');
      };
      m.customProgramCacheKey = () => 'gate|siren'; return m;
    };
    const face = onWall(new MeshStandardMaterial({ roughness: 0.92 })), top = onWall(new MeshStandardMaterial({ roughness: 0.6 }));
    top.polygonOffset = true; top.polygonOffsetFactor = -2; top.polygonOffsetUnits = -2;   // (sunk all the way, it lies on the floor's depth: it stays in front)
    const side = onWall(new MeshStandardMaterial({ color: srgb(0.42, 0.43, 0.46), roughness: 0.92 })), dark = new MeshStandardMaterial({ color: srgb(0.2, 0.2, 0.21), roughness: 0.8 });
    const body = new Mesh(new BoxGeometry(1, 1, 1), [side, side, top, dark, face, face]); body.name = 'body';
    const steel = onWall(new MeshStandardMaterial({ color: srgb(0.3, 0.33, 0.36), metalness: 0.55, roughness: 0.38 }));
    const posts = [0, 1].map(() => new Mesh(new BoxGeometry(1, 1, 1), steel));
    for (const o of [body, ...posts]) { o.castShadow = o.receiveShadow = true; lift.add(o); }
    const sirens = [0, 1].map(() => {   // a siren: a steel base and an amber dome lit from inside, round the lamp at its heart
      const s = new Group(); s.scale.setScalar(2.3);   // (big enough to read from the camera, at the arena's edge)
      const base = new Mesh(new CylinderGeometry(3.4, 3.8, 2.2, 20), steel); base.position.y = 1.1; base.castShadow = true;
      const domeM = new ShaderMaterial({ uniforms: { uCol: { value: new Vector3(...SIREN_COL) }, uAim: { value: new Vector2(1, 0) }, uK: { value: 0 } }, vertexShader: SDOME_V, fragmentShader: SDOME_F });
      const dome = new Mesh(new SphereGeometry(3.2, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), domeM); dome.position.y = 4.2;
      const collar = new Mesh(new CylinderGeometry(3.2, 3.2, 2.0, 24, 1, true), domeM); collar.position.y = 3.2;
      const heart = new Object3D(); heart.position.y = 4.0;
      const beams = [0, 1].map(() => {
        const g = new ConeGeometry(1, 1, 24, 1, true); g.translate(0, -0.5, 0);   // its tip at the lamp, opening down -y
        const m = new ShaderMaterial(Object.assign({ uniforms: { uCol: { value: new Vector3(...SIREN_COL) }, uK: { value: 0 }, uTime: CLUBT }, vertexShader: BEAM_V, fragmentShader: SBEAM_F(), transparent: true, depthWrite: false, side: FrontSide }, OVERB));
        const b = new Mesh(g, m); b.frustumCulled = false; b.renderOrder = 5; b.position.y = 4.0; return b;
      });
      s.add(base, collar, dome, heart, ...beams);
      s.userData = { domeM, heart, beams };
      lift.add(s); return s;
    });
    const halos = [0, 1].map(() => {
      const h = new Mesh(new PlaneGeometry(1, 1), new ShaderMaterial(Object.assign({ uniforms: { uCol: { value: new Vector3(...SIREN_COL) }, uK: { value: 0 }, uFace: { value: 0 } }, vertexShader: SHALO_V, fragmentShader: SHALO_F, transparent: true, depthWrite: false }, OVERB)));
      h.renderOrder = 6; h.frustumCulled = false; grp.add(h); return h;
    });
    const pool = new Mesh(new PlaneGeometry(1, 1), new ShaderMaterial(Object.assign({ uniforms: SU, vertexShader: SPOOL_V, fragmentShader: SIREN_F, transparent: true, depthWrite: false }, OVERB)));
    pool.rotation.x = -Math.PI / 2; pool.renderOrder = 4; pool.frustumCulled = false;
    grp.add(lift, pool);
    grp.userData = { body, posts, sirens, halos, pool, SU, lift, face, top, side, dark, steel };
    return grp;
  },
  pose(I, t) {
    const U = I.root.userData, h = t.h, up = t.up == null ? 1 : t.up, k = t.siren || 0, f = t.flash || 0, L = k * (1 + 0.8 * f);
    I.hold.position.set(t.x, 0, t.y); I.hold.rotation.set(0, 0, 0); I.hold.scale.setScalar(1);
    U.lift.position.y = (up - 1) * h;  // sinking (or not yet up): the rest of it is under the floor
    U.body.scale.set(t.w, h * 1.45, t.d); U.body.position.set(0, h - h * 1.45 / 2, -t.d / 2);   // (deeper than it stands, so its foot never shows as it overshoots popping up)
    if (I.faceKey !== t.faceKey) { U.face.map = texFor(t.face, U.face.map); U.face.needsUpdate = !I.faceKey; I.faceKey = t.faceKey; }
    if (!U.top.map || U.top.map.image !== t.top) { U.top.map = texFor(t.top, null); U.top.needsUpdate = true; }
    _ep.setFromMatrixPosition(eye.matrixWorld);
    U.posts.forEach((p, i) => {
      const sx = (i ? 1 : -1) * (t.w / 2 - 16), py = h + 4;   // (in from the arena's side walls, so the whole siren shows)
      p.scale.set(11, py * 1.4, t.d + 2); p.position.set(sx, py - py * 1.4 / 2, -t.d / 2);
      const s = U.sirens[i], S = s.userData, a = (t.spin || 0) + i * 1.7;   // the two spin out of step
      s.position.set(sx, py, -t.d / 2); s.visible = up > 0.05;
      S.domeM.uniforms.uK.value = L; S.domeM.uniforms.uAim.value.set(Math.cos(a), Math.sin(a));
      S.beams.forEach((b, j) => {
        const ang = a + j * Math.PI, len = 66, w = Math.tan(0.22) * len;
        _ld.set(Math.cos(ang), -0.16, Math.sin(ang)).normalize();
        b.quaternion.setFromUnitVectors(DOWN, _ld); b.scale.set(w, len, w);
        b.material.uniforms.uK.value = 1.3 * L; b.visible = L > 0.01;
      });
      s.updateMatrixWorld();
      _lp.setFromMatrixPosition(S.heart.matrixWorld);
      U.SU.uS.value[i].copy(_lp); U.SU.uDir.value[i].set(Math.cos(a), Math.sin(a));
      const g = U.halos[i], toEye = _ld.copy(_ep).sub(_lp).setY(0).normalize(), face = Math.abs(Math.cos(a) * toEye.x + Math.sin(a) * toEye.z);
      g.visible = L > 0.01 && s.visible; g.position.set(sx, py + 4.0 * s.scale.y + U.lift.position.y, -t.d / 2); g.scale.setScalar(96 * (0.9 + 0.1 * Math.min(1, L)));   // (where the lamp is, in the wall's own place)
      g.material.uniforms.uK.value = L; g.material.uniforms.uFace.value = Math.pow(face, 8);
    });
    U.pool.visible = L > 0.01; U.pool.scale.set(t.w + 60, SIREN_REACH * 2 + 20, 1); U.pool.position.set(0, 0.12, -t.d / 2);
    U.SU.uK.value = L;
  },
};
// ---------------------------------------------------------------- each player's platform, and the robot on it
// The dais: a low round steel platform with a glowing ring round its top and a fainter one inside it (a target), and lamps
// round its foot, all in that player's colour. Made DAIS_R across its radius and DAIS_H high; scaled by s. fin: its finish in the
// modular arena (js/arena-kit.js PLATFORMS: {skirt, deck, metal, rough}), or none for the steel it was made in.
const DAIS_R = 20, DAIS_H = 5;
MADE.dais = {
  make() {
    const grp = new Group(), srgb = (r, g, b) => new Color().setRGB(r, g, b, SRGBColorSpace);
    const steel = new MeshStandardMaterial({ color: srgb(0.27, 0.3, 0.34), metalness: 0.6, roughness: 0.34 });
    const deck = new MeshStandardMaterial({ color: srgb(0.5, 0.54, 0.58), metalness: 0.45, roughness: 0.32 });   // darker than the robot, so it stands out on it
    const glow = new MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), soft = new MeshBasicMaterial({ color: 0xffffff, toneMapped: false, transparent: true, opacity: 0.55 });
    const skirt = new Mesh(new CylinderGeometry(DAIS_R, DAIS_R + 1.6, DAIS_H - 1.2, 48), steel); skirt.position.y = (DAIS_H - 1.2) / 2;
    const top = new Mesh(new CylinderGeometry(DAIS_R - 0.9, DAIS_R - 0.4, 1.2, 48), deck); top.position.y = DAIS_H - 0.6;
    const ring = new Mesh(new TorusGeometry(DAIS_R - 0.95, 0.62, 8, 72), glow); ring.rotation.x = Math.PI / 2; ring.position.y = DAIS_H;
    const inner = new Mesh(new TorusGeometry(DAIS_R * 0.6, 0.36, 6, 56), soft); inner.rotation.x = Math.PI / 2; inner.position.y = DAIS_H + 0.02;
    const lamps = [];
    for (let i = 0; i < 10; i++) {    // little lamps round its foot
      const a = (i + 0.5) / 10 * Math.PI * 2, l = new Mesh(new SphereGeometry(0.9, 10, 6), glow);
      l.position.set(Math.cos(a) * (DAIS_R + 0.95), 1.6, Math.sin(a) * (DAIS_R + 0.95)); lamps.push(l);
    }
    for (const o of [skirt, top]) { o.castShadow = o.receiveShadow = true; grp.add(o); }
    grp.add(ring, inner, ...lamps);
    grp.userData = { glow, soft, steel, deck, made: { skirt: steel.color.clone(), deck: deck.color.clone(), sm: steel.metalness, sr: steel.roughness, dm: deck.metalness, dr: deck.roughness }, fin: null };
    return grp;
  },
  pose(I, t) {
    I.hold.position.set(t.x, t.z || 0, t.y); I.hold.rotation.set(0, 0, 0); I.hold.scale.setScalar(t.s || 1);
    const U = I.root.userData, c = t.col || [1, 1, 1], f = t.flash || 0, fin = t.fin || null, fk = fin ? fin.id || JSON.stringify(fin) : '';
    if (U.fin !== fk) {               // its finish, set only when it changes
      U.fin = fk; const M = U.made;
      if (fin) {
        U.steel.color.setStyle(fin.skirt, SRGBColorSpace); U.deck.color.setStyle(fin.deck, SRGBColorSpace);
        U.steel.metalness = fin.metal; U.steel.roughness = fin.rough; U.deck.metalness = fin.metal * 0.8; U.deck.roughness = fin.rough;
      } else { U.steel.color.copy(M.skirt); U.deck.color.copy(M.deck); U.steel.metalness = M.sm; U.steel.roughness = M.sr; U.deck.metalness = M.dm; U.deck.roughness = M.dr; }
    }
    U.glow.color.setRGB(c[0], c[1], c[2], SRGBColorSpace).lerp(_c.setRGB(1, 1, 1), f * 0.7).multiplyScalar(1 + f);
    U.soft.color.setRGB(c[0], c[1], c[2], SRGBColorSpace); U.soft.opacity = 0.45 + 0.5 * f;
  },
};
// The robot: js/avatar.js's mesh (LFAvatar.load: its vertices packed as the home robot's are), moved by the one character rig
// (js/rig.js: a pose's palette, LFAvatar.bones, read by its own GLSL, LFRig.SKIN, handed over by figure()) and drawn with its own
// look (LFAvatar.FS and its painted skin's sheets, so it looks as it does on the versus screen and at home, in each player's colours). It casts a
// shadow like everything else (its depth drawn through the same skinning). Its own axes: z up, facing -y, 50 tall; turned here to face
// up the board at yaw 0, as every model does.
const BOT_VS = (skin, head, bone, wave) => /* glsl */`
attribute vec3 aN; attribute vec2 aU; attribute vec2 aT; attribute vec3 aG;
varying vec3 vN; varying vec3 vG; varying vec2 vT; varying vec2 vU; varying vec3 vP; varying vec4 vH; varying float vK; varying vec3 vR; varying vec3 vRN;
${skin}
${wave}
void main() {
  vec3 p = position, n = aN; vK = lfWave(p); vR = p; vRN = n; float rz = p.z;      // (vR, vRN: where it is at rest, for the developer's suit's grid)
  lfSkin(p, n);
  vT = aT; vU = aU * 1.27;
  vN = normalize(normalMatrix * n); vG = normalMatrix * lfAlong(aG);
  vec4 e = modelViewMatrix * vec4(p, 1.0);
  vP = e.xyz; vH = vec4((modelViewMatrix * vec4(lfCarry(${bone}, vec3(${head.c.map(x => x.toFixed(4)).join(', ')})), 1.0)).xyz, ${head.r.toFixed(3)} * length(modelViewMatrix[0].xyz));
  e.x += lfJump(rz, uGl) * length(modelViewMatrix[0].xyz);      // (the developer's suit glitching: a slice of it jumps sideways)
  gl_Position = projectionMatrix * e;
}`;
const BOT_AXES = new Matrix4().set(-1, 0, 0, 0, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 1);   // its x (its own left) to the scene's -x, its z up to y, its front (-y) up the board (-z)
const LITE_PX = 5;                    // the lighter robot is for one up to this big (canvas pixels to a model unit, 250 px tall; a match's are 135 to 205 on the sharpest iPhone). A bigger one is the full mesh
let FIG = null, liteOn = true;
function figure(F) {                 // F: {buf, off, verts, tris, lite: LFAvatar.lite's or null, q: {c, h}, skin: LFRig.SKIN, rest: a palette at rest, pics: LFAvatar.sheets', fs, wave: LFAvatar.WAVE, head: {c, r}, headBone}: the robot's mesh as js/avatar.js unpacks it
  if (FIG) return true;
  const n = F.verts, B = F.buf, o = F.off, q = F.q, P16 = new Int16Array(B, o.pos, n * 3), pos = new Float32Array(n * 3);
  for (let i = 0; i < n * 3; i++) pos[i] = q.c[i % 3] + Math.max(-1, P16[i] / 32767) * q.h[i % 3];
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(pos, 3));
  g.setAttribute('aN', new BufferAttribute(new Int8Array(B, o.nrm, n * 3), 3, true));
  g.setAttribute('aT', new BufferAttribute(new Uint16Array(B, o.at, n * 2), 2, true));
  g.setAttribute('aG', new BufferAttribute(new Int8Array(B, o.tan, n * 3), 3, true));
  g.setAttribute('aB', new BufferAttribute(new Uint8Array(B, o.bone, n * 4), 4, false));
  g.setAttribute('aW', new BufferAttribute(new Uint8Array(B, o.w, n * 4), 4, true));
  g.setAttribute('aU', new BufferAttribute(new Int8Array(B, o.uv, n * 2), 2, true));
  g.setIndex(new BufferAttribute(new Uint16Array(B, o.idx, F.tris * 3), 1));
  g.computeBoundingSphere();
  // the lighter robot (js/bot-lod.js: F.lite = {pts, idx, shadow, tris}): its own points only, its shadow's triangles first and then its own. A match draws up to nine robots
  let lite = null;
  if (F.lite) {
    const L = F.lite, k = L.pts.length; lite = new BufferGeometry(); lite.userData = { shadow: [0, L.shadow * 3], body: [L.shadow * 3, L.tris * 3] };
    for (const name in g.attributes) { const a = g.attributes[name], d = a.itemSize, to = new a.array.constructor(k * d); for (let i = 0; i < k; i++) for (let j = 0, at = L.pts[i] * d; j < d; j++) to[i * d + j] = a.array[at + j]; lite.setAttribute(name, new BufferAttribute(to, d, a.normalized)); }
    lite.setIndex(new BufferAttribute(L.idx, 1)); lite.boundingSphere = g.boundingSphere; lite.setDrawRange(...lite.userData.body);
  }
  const tex = {};
  for (const k of ['col', 'nrm', 'orm', 'env']) {
    const t = tex[k] = new Texture(F.pics[k]); t.flipY = false; t.colorSpace = NoColorSpace; t.magFilter = LinearFilter; t.minFilter = k === 'env' ? LinearFilter : LinearMipmapLinearFilter; t.generateMipmaps = k !== 'env'; t.needsUpdate = true;
  }
  const inside = s => s.replace(/\bvarying /g, 'centroid varying ');   // (its edges smoothed from samples inside each surface: js/avatar.js, context)
  FIG = { g, lite, tex, fs: inside(F.fs), skin: F.skin, rest: F.rest, vs: inside(BOT_VS(F.skin, F.head, F.headBone, F.wave)), head: F.head || null, q };   // head: {c, r} its head, a ball (for the DJ's headphones)
  MADE.bot = BOT;
  if (ready) warmOne('bot');
  return true;
}
const BOT = {
  make() {
    const U = { uB: { value: new Float32Array(FIG.rest) }, uCol: { value: FIG.tex.col }, uNrm: { value: FIG.tex.nrm }, uOrm: { value: FIG.tex.orm }, uEnv: { value: FIG.tex.env }, uSoft: { value: 0.2 }, uLit: { value: 1 }, uKey: { value: new Vector3() }, uKeyD: { value: new Vector3(0, 0, 1) }, uGlow: { value: 0.1 }, uTint: { value: new Vector3() }, uTa: { value: 0 },
      uRim: { value: new Vector3() }, uFlash: { value: 0 }, uSuit: { value: new Vector3(1, 1, 1) }, uSa: { value: 0 }, uFin: { value: 0 }, uFab: WEAR.fab, uT: { value: -1 }, uClock: { value: 0 }, uGl: { value: new Vector4() }, uOut: { value: 5.5 }, uTall: { value: 1 }, uBl: { value: new Vector2(1, 0) } };      // (uOut: seen from above, the spray goes out sideways too)
    const mesh = new Mesh(FIG.lite || FIG.g, botLook(U));
    mesh.matrixAutoUpdate = false; mesh.matrix.copy(BOT_AXES);
    mesh.castShadow = true; mesh.receiveShadow = false; mesh.frustumCulled = false;
    mesh.onBeforeShadow = (r, o, c, sc, geo) => { if (geo === FIG.lite) geo.setDrawRange(...geo.userData.shadow); };   // (the lighter robot's shadow has triangles of its own)
    mesh.onAfterShadow = (r, o, c, sc, geo) => { if (geo === FIG.lite) geo.setDrawRange(...geo.userData.body); };
    const dm = new MeshDepthMaterial();   // its shadow: its depth, through its joints
    dm.onBeforeCompile = sh => {
      sh.uniforms.uB = U.uB;
      sh.vertexShader = `attribute vec3 aN;\n${FIG.skin}\n` + sh.vertexShader.replace('#include <begin_vertex>', `
  vec3 transformed = position, lfN = aN;
  lfSkin(transformed, lfN);`);
    };
    dm.customProgramCacheKey = () => 'lf-bot-depth';
    mesh.customDepthMaterial = dm;
    const grp = new Group(); grp.add(mesh); grp.userData = { U, mesh, solid: mesh.material, holo: holoLook(U) };
    return grp;
  },
  pose(I, t) {
    I.hold.position.set(t.x, t.z || 0, t.y); I.hold.rotation.set(0, -(t.yaw || 0), 0); I.hold.scale.setScalar(t.s || 1);
    if (FIG.lite) I.root.userData.mesh.geometry = !liteOn || R.domElement.height / 2 * eye.projectionMatrix.elements[5] * (t.s || 1) / _te.setFromMatrixPosition(eye.matrixWorld).distanceTo(I.hold.position) > LITE_PX ? FIG.g : FIG.lite;   // canvas pixels to one of its units
    const U = I.root.userData.U, v3 = (u, a, d) => { const c = a || d; u.value.set(c[0], c[1], c[2]); };
    if (t.bones) U.uB.value.set(t.bones);
    U.uGlow.value = t.glow == null ? 0.1 : t.glow; U.uFlash.value = t.flash || 0;
    v3(U.uTint, t.tint, [0, 0, 0]); U.uTa.value = t.tint ? 1 : 0;
    v3(U.uRim, t.rim, [0, 0, 0]);
    const W = I.root.userData, own = t.suit && t.suit.fin === 4, B = own && WEAR.on && t.burst || null, tx = B ? WEAR.tex : FIG.tex;
    v3(U.uSuit, t.suit && t.suit.col, [1, 1, 1]); U.uSa.value = t.suit ? 1 : 0; U.uFin.value = !t.suit || own && !B ? 0 : t.suit.fin;      // (until its things are here, plain, in its colour)
    const D = t.suit && t.suit.fin === 5 && t.burst || null;      // the developer's suit: where its scan is and how it glitches (LFAvatar.scanning)
    const body = W.mesh, m = t.suit && t.suit.fin === 5 ? W.holo : W.solid; if (body.material !== m) { body.material = m; body.castShadow = m === W.solid; }      // (a hologram, see-through, casts no shadow)
    if (D && D.g) U.uGl.value.fromArray(D.g); else U.uGl.value.set(0, 0, 0, 0);
    U.uCol.value = tx.col; U.uNrm.value = tx.nrm; U.uOrm.value = tx.orm; U.uT.value = B ? B.t : D ? D.t : -1; U.uClock.value = B ? B.clock : D ? D.clock : 0; U.uTall.value = R.domElement.height; U.uBl.value.set(1, t.flash || 0);
    if (B && !W.worn) I.root.add(...W.worn = WEAR.put(I.root));
    if (W.worn) for (const m of W.worn) m.visible = !!B;
  },
};
const botLook = U => new ShaderMaterial({ uniforms: U, vertexShader: FIG.vs, fragmentShader: FIG.fs });
// the developer's suit: a hologram (js/avatar.js, DEV), drawn over what is behind it, its far side first (three draws a see-through
// two-sided material back then front)
const holoLook = U => new ShaderMaterial({ uniforms: U, vertexShader: FIG.vs, fragmentShader: FIG.fs, transparent: true, side: DoubleSide, depthWrite: true,
  blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, blendSrcAlpha: OneFactor, blendDstAlpha: OneMinusSrcAlphaFactor });
// The Quantum Graffiti suit (js/avatar.js): its own sheets in place of the robot's; its gear, a second mesh on the same joints in the
// same look; and the spray that lifts off it, points of light on those joints too
const WEAR = {
  on: false, fab: { value: null }, tex: {}, gear: null, spray: null, mat: null,
  put(root) {                          // the two of them, for the robot in root
    const U = root.userData.U, T = WEAR.tex, body = root.children[0], m = new Mesh(WEAR.gear, botLook({ ...U, uCol: { value: T.gcol }, uNrm: { value: T.gnrm }, uOrm: { value: T.gorm } })), p = new Points(WEAR.spray, new ShaderMaterial({ uniforms: U, ...WEAR.mat }));
    m.castShadow = true; m.receiveShadow = false; m.customDepthMaterial = body.customDepthMaterial; p.renderOrder = 3;
    for (const o of [m, p]) { o.matrixAutoUpdate = false; o.matrix.copy(BOT_AXES); o.frustumCulled = false; }
    return [m, p];
  }
};
async function wear(W) {               // W: LFAvatar.graffiti()'s {pics, gear, spray}, with how their points lie (gearAt, sprayAt: LFAvatar.GEAR, DROPS) and the spray's shaders (wave, vs, fs: LFAvatar.WAVE, SPRAY)
  if (WEAR.on || !FIG) return;
  for (const [k, im] of Object.entries(W.pics)) {
    const t = new Texture(im); t.flipY = false; t.colorSpace = NoColorSpace; t.magFilter = LinearFilter; t.minFilter = LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; if (k === 'fab') { t.wrapS = t.wrapT = RepeatWrapping; WEAR.fab.value = t; } else WEAR.tex[k] = t; t.needsUpdate = true;
  }
  const q = FIG.q, made = (P, at, full) => {
    const g = new BufferGeometry(), n = P.n, S = P.stride; let o = 0;
    for (const [k, l] of at) { const a = new Float32Array(n * l); for (let i = 0; i < n; i++) for (let j = 0; j < l; j++) a[i * l + j] = full && k === 'aP' ? q.c[j] + P.buf[i * S + o + j] * q.h[j] : P.buf[i * S + o + j]; o += l; g.setAttribute(k === 'aP' ? 'position' : k, new BufferAttribute(a, l)); }
    if (P.idx) g.setIndex(new BufferAttribute(P.idx, 1)); return g;
  };
  WEAR.gear = made(W.gear, W.gearAt, true); WEAR.spray = made(W.spray, W.sprayAt);
  WEAR.mat = { transparent: true, depthWrite: false, blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, fragmentShader: W.fs, vertexShader: `attribute vec3 aN; uniform float uTall;
${FIG.skin}
${W.wave}
${W.vs}
void main() {
  vec3 p = position, n = aN; lfSkin(p, n); float size = lfDrop(position, p, n) * 1.7; gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
  vS.z = size * length(modelViewMatrix[0].xyz) * projectionMatrix[1][1] * uTall / gl_Position.w; gl_PointSize = vS.z = size > 0.0 ? max(vS.z, 1.5) : 0.0; if (size <= 0.0) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
}` };
  try {                                // its pictures on the GPU and its shaders built now, not in the middle of a match
    for (const t of [WEAR.fab.value, ...Object.values(WEAR.tex)]) R.initTexture(t);
    const I = instance('bot', false); I.root.add(...WEAR.put(I.root)); I.hold.scale.setScalar(0.001); keep.push(I);
    await R.compileAsync(I.hold, eye, scene); await pixelPass([I]);
  } catch (e) {}
  WEAR.on = true;
}
// ---------------------------------------------------------------- the DJ at the far end: his booth, the speakers, his headphones
// The DJ plays the match's music (index.html: whoever is on Aux). His booth holds two turntables and a mixer; speaker cabinets
// push their cones out on the kicks; the robot (MADE.bot) stands behind the booth in a pair of headphones. The booth is built in
// the robot's own units (scaled with him by s), so his hands land on the records and the mixer: he stands DESK.dj behind its
// middle. It faces down the board (+z, toward the player). What the game says each frame: sec, where the song is (seconds);
// b, beats since its first bar; k, how hard the kick is now (0-1); e, how loud the music is round now (0-1); sc, how far his
// hand has pushed the record on his scratching deck (radians); col: [r, g, b], the song's colour (the record labels, the lights);
// wing: how far the desk reaches out past each deck (robot units; the club's booth, with a laptop on its right wing at 8 or more).
const DESK = { w: 44, d: 12.7, top: 17, dj: 12.85, deck: 10.5, dz: -0.35, pr: 5.5 };
const srgb = (r, g, b) => new Color().setRGB(r, g, b, SRGBColorSpace);
const neonCol = (m, c, k) => m.color.setRGB(c[0], c[1], c[2], SRGBColorSpace).multiplyScalar(k);
function discTex(draw) {               // a round picture (a record's face, its label), drawn once
  const t = painted(() => { const n = 128, cv = document.createElement('canvas'); cv.width = cv.height = n; draw(cv.getContext('2d'), n / 2); return cv; });
  t.colorSpace = SRGBColorSpace; return t;
}
let GROOVES = null, LABEL = null;
function grooves() {                   // black vinyl, its grooves catching the light in rings
  return GROOVES || (GROOVES = discTex((g, c) => {
    g.fillStyle = '#0c0c10'; g.fillRect(0, 0, c * 2, c * 2);
    for (let r = c * 0.38; r < c - 1; r += 1.5) { g.strokeStyle = `rgba(165,172,190,${0.06 + 0.1 * Math.abs(Math.sin(r * 0.43))})`; g.lineWidth = 0.7; g.beginPath(); g.arc(c, c, r, 0, Math.PI * 2); g.stroke(); }
  }));
}
function label() {                     // a record's label: white (the song's colour tints it), with a dark stripe so you can see it spin
  return LABEL || (LABEL = discTex((g, c) => {
    g.fillStyle = '#fff'; g.fillRect(0, 0, c * 2, c * 2);
    g.fillStyle = '#26262e'; g.fillRect(c * 0.15, c * 0.82, c * 1.7, c * 0.36);
    g.beginPath(); g.arc(c, c, c * 0.12, 0, Math.PI * 2); g.fill();
  }));
}
// a finish over a model's own materials (t.fin from the lab's DJ booth and speakers: LFArenaKit's booths, {id, body, plate, trim,
// metal, rough}), set only when it changes; null puts its own back. mats: {body, plate, trim} -> the materials painted with each
function finish(U, fin, mats) {
  const fk = fin ? fin.id || JSON.stringify(fin) : '';
  if (U.fin === fk) return;
  U.fin = fk;
  if (!U.made) { U.made = {}; for (const [k, m] of Object.entries(mats)) if (m) U.made[k] = { c: m.color.clone(), m: m.metalness, r: m.roughness }; }
  for (const [k, m] of Object.entries(mats)) {
    if (!m) continue;
    const o = U.made[k];
    if (fin && fin[k]) { m.color.setStyle(fin[k], SRGBColorSpace); m.metalness = k === 'trim' ? Math.max(0.6, fin.metal) : fin.metal; m.roughness = k === 'trim' ? Math.min(0.32, fin.rough) : fin.rough; }
    else { m.color.copy(o.c); m.metalness = o.m; m.roughness = o.r; }
  }
}
MADE.djdesk = {
  make() {
    const grp = new Group(), D = DESK, U = { recs: [], eq: [], led: [], neon: [] };
    const body = new MeshStandardMaterial({ color: srgb(0.1, 0.11, 0.14), metalness: 0.35, roughness: 0.42 });
    const plate = new MeshStandardMaterial({ color: srgb(0.2, 0.22, 0.27), metalness: 0.55, roughness: 0.32 });
    const steel = new MeshStandardMaterial({ color: srgb(0.74, 0.77, 0.81), metalness: 0.85, roughness: 0.26 });
    const vinyl = new MeshStandardMaterial({ color: 0xffffff, map: grooves(), metalness: 0.25, roughness: 0.28 });
    const lab = new MeshStandardMaterial({ color: 0xffffff, map: label(), emissive: 0xffffff, emissiveMap: label(), emissiveIntensity: 0.45, roughness: 0.4 });
    const neon = new MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), cyan = new MeshBasicMaterial({ color: srgb(0.25, 0.95, 1), toneMapped: false });
    const add = (m, x, y, z, shadow) => { m.position.set(x, y, z); if (shadow) m.castShadow = true; m.receiveShadow = true; grp.add(m); return m; };
    const h = D.top - 1.4;
    add(new Mesh(new BoxGeometry(D.w, h, D.d), body), 0, h / 2, 0, true);                    // the booth
    add(new Mesh(new BoxGeometry(D.w + 1.6, 1.4, D.d + 1.4), plate), 0, D.top - 0.7, 0, true);   // its top
    add(new Mesh(new BoxGeometry(D.w - 3, 0.9, 0.5), neon), 0, h - 1.4, D.d / 2 + 0.26);        // a strip of the song's colour across its front
    add(new Mesh(new BoxGeometry(D.w - 3, 0.7, 0.5), cyan), 0, 1.6, D.d / 2 + 0.26);
    for (let i = 0; i < 7; i++) {      // a level meter across its front: bars jumping with the music
      const m = new MeshBasicMaterial({ color: new Color().setHSL(0.52 + i / 6 * 0.36, 1, 0.58, SRGBColorSpace), toneMapped: false });
      const bar = add(new Mesh(new BoxGeometry(3, 1, 0.5), m), (i - 3) * 5, 4, D.d / 2 + 0.26);
      U.eq.push(bar);
    }
    for (const s of [-1, 1]) {         // the turntables: a plinth, a steel platter, the record (its label tinted), a tone arm
      const x = s * D.deck, z = D.dz, y0 = D.top;
      add(new Mesh(new BoxGeometry(D.pr * 2 + 2.6, 1, D.pr * 2 + 1.6), plate), x, y0 + 0.5, z, false);
      add(new Mesh(new CylinderGeometry(D.pr, D.pr, 1, 40), steel), x, y0 + 1.5, z, false);
      const rec = new Group(); rec.position.set(x, y0 + 2, z);
      const v = new Mesh(new CylinderGeometry(D.pr - 0.3, D.pr - 0.3, 0.4, 40), vinyl); v.position.y = 0.2; v.receiveShadow = true;
      const l = new Mesh(new CylinderGeometry(1.75, 1.75, 0.46, 24), lab); l.position.y = 0.22;
      rec.add(v, l); grp.add(rec); U.recs.push(rec);
      const arm = add(new Mesh(new BoxGeometry(0.55, 0.5, D.pr * 1.5), steel), x + s * (D.pr + 0.4), y0 + 2.6, z - 0.6, false);
      arm.rotation.y = s * 0.32;
      add(new Mesh(new CylinderGeometry(0.9, 0.9, 1.4, 12), steel), x + s * (D.pr + 0.8), y0 + 1.8, z - D.pr * 0.75, false);   // its pivot
    }
    const mx = add(new Mesh(new BoxGeometry(7.2, 1.4, D.pr * 2 + 0.6), plate), 0, D.top + 0.7, D.dz, false);   // the mixer: knobs, two meters, the crossfader
    mx.receiveShadow = true;
    const knob = new MeshStandardMaterial({ color: srgb(0.85, 0.87, 0.9), metalness: 0.6, roughness: 0.3 });
    for (const kx of [-2, 2]) for (const kz of [-4, -2.2, -0.4]) add(new Mesh(new CylinderGeometry(0.62, 0.7, 0.9, 10), knob), kx, D.top + 1.85, D.dz + kz, false);
    for (const kx of [-1.1, 1.1]) for (let i = 0; i < 5; i++) {
      const m = new MeshBasicMaterial({ color: i < 3 ? srgb(0.3, 1, 0.45) : i < 4 ? srgb(1, 0.85, 0.2) : srgb(1, 0.25, 0.3), toneMapped: false });
      U.led.push(add(new Mesh(new BoxGeometry(0.75, 0.3, 0.6), m), kx, D.top + 1.5, D.dz + 3.4 - i * 0.85, false));
    }
    U.fader = add(new Mesh(new BoxGeometry(1.8, 0.9, 1), knob), 0, D.top + 1.85, D.dz + 4.6, false);
    U.wings = [];                      // the desk carried out past the decks on each side (the club's booth: t.wing robot units each side; none in the lab)
    for (const sd of [-1, 1]) {
      const w = new Group(); w.position.x = sd * D.w / 2; w.visible = false; grp.add(w);   // scaled along x by how far it reaches
      const parts = [[new BoxGeometry(1, h, D.d), body, h / 2, 0, true], [new BoxGeometry(1, 1.4, D.d + 1.4), plate, D.top - 0.7, 0, true],
        [new BoxGeometry(1, 0.9, 0.5), neon, h - 1.4, D.d / 2 + 0.26], [new BoxGeometry(1, 0.7, 0.5), cyan, 1.6, D.d / 2 + 0.26]];
      for (const [g, m, y, z, sh] of parts) { const o = new Mesh(g, m); o.position.set(sd * 0.5, y, z); o.receiveShadow = true; if (sh) o.castShadow = true; w.add(o); }
      U.wings.push(w);
    }
    {                                  // a laptop on the right wing, its screen to the crowd, a level meter jumping on it
      const lap = new Group(); lap.visible = false; grp.add(lap); U.lap = lap;
      const shell = new MeshStandardMaterial({ color: srgb(0.16, 0.17, 0.2), metalness: 0.7, roughness: 0.3 });
      const base = new Mesh(new BoxGeometry(8, 0.5, 5.6), shell); base.position.set(0, D.top + 0.25, 0.3); lap.add(base);
      const lid = new Group(); lid.position.set(0, D.top + 0.5, -2.4); lid.rotation.x = -0.32; lap.add(lid);
      const scr = new Mesh(new BoxGeometry(8, 5.4, 0.35), shell); scr.position.set(0, 2.7, 0); scr.castShadow = true; lid.add(scr);
      const glowM = new MeshBasicMaterial({ color: srgb(0.04, 0.07, 0.16), toneMapped: false });
      const face = new Mesh(new PlaneGeometry(7.2, 4.6), glowM); face.position.set(0, 2.75, 0.19); lid.add(face);
      U.lapBars = [];
      for (let i = 0; i < 9; i++) {
        const m = new MeshBasicMaterial({ color: new Color().setHSL(0.5 + i / 8 * 0.35, 1, 0.6, SRGBColorSpace), toneMapped: false });
        const bar = new Mesh(new PlaneGeometry(0.55, 1), m); bar.position.set(-3.1 + i * 0.775, 1.0, 0.2); lid.add(bar); U.lapBars.push(bar);
      }
    }
    const glass = new MeshStandardMaterial({ color: srgb(0.45, 1, 0.2), emissive: srgb(0.35, 1, 0.1), emissiveIntensity: 0.6, transparent: true, opacity: 0.82, roughness: 0.08, metalness: 0 });
    U.flask = add(new Mesh(new CylinderGeometry(0.9, 3, 5, 16), glass), -D.w / 2 + 3.2, D.top + 2.5, -3.2, false);   // a glowing flask on the corner: it's a lab
    add(new Mesh(new CylinderGeometry(0.85, 0.9, 2.4, 12), glass), -D.w / 2 + 3.2, D.top + 6.2, -3.2, false);
    Object.assign(U, { neon, glass, body, plate, steel, fin: '' });
    grp.userData = U;
    return grp;
  },
  pose(I, t) {
    I.hold.position.set(t.x, 0, t.y); I.hold.rotation.set(0, -(t.yaw || 0) + Math.PI, 0); I.hold.scale.setScalar(t.s || 1);
    const U = I.root.userData, k = t.k || 0, e = t.e == null ? 0.7 : t.e, b = t.b || 0, c = t.col || [1, 0.25, 0.8];
    finish(U, t.fin || null, { body: U.body, plate: U.plate, trim: U.steel });
    U.recs.forEach((r, i) => { r.rotation.y = -(t.sec || 0) * 3.49 + (i ? 0.9 : 0) + (i === 1 ? t.sc || 0 : 0); });   // 33⅓ turns a minute; the scratched one pushed to and fro
    U.eq.forEach((m, i) => { const v = Math.max(0.08, Math.min(1, e * (0.62 + 0.38 * Math.sin(b * 3.1 + i * 1.9)) + k * 0.35 - Math.abs(i - 3) * 0.05)); m.scale.y = 1 + v * 9; m.position.y = 2.4 + m.scale.y / 2; });
    const lv = Math.min(1, e * 0.75 + k * 0.4);
    U.led.forEach((m, i) => { m.visible = (i % 5) < Math.round(lv * 5 + (i >= 5 ? -0.4 : 0)); });
    U.fader.position.x = 2.3 * Math.sin(b * Math.PI / 8);
    neonCol(U.neon, c, 0.75 + 0.8 * k);
    U.glass.emissiveIntensity = 0.45 + 0.6 * k;
    const wg = t.wing || 0;
    for (const w of U.wings) { w.visible = wg > 0; if (wg > 0) w.scale.x = wg; }
    U.lap.visible = wg >= 8;
    if (wg >= 8) {
      U.lap.position.x = DESK.w / 2 + wg * 0.55;
      U.lapBars.forEach((m, i) => { const v = Math.max(0.1, Math.min(1, e * (0.55 + 0.45 * Math.sin(b * 2.7 + i * 1.3)) + k * 0.3)); m.scale.y = 0.4 + v * 3.6; m.position.y = 0.5 + m.scale.y / 2; });
    }
    const lm = U.recs[0].children[1].material; lm.color.setRGB(c[0], c[1], c[2], SRGBColorSpace); lm.emissive.setRGB(c[0], c[1], c[2], SRGBColorSpace);
  },
};
MADE.speaker = {
  make() {                            // a cabinet (24 wide, 42 tall, 16 deep) with a woofer whose cone pumps, a tweeter, and rings of light
    const grp = new Group(), W = 24, Hc = 42, D = 16, U = {};
    const cab = new MeshStandardMaterial({ color: srgb(0.085, 0.09, 0.11), metalness: 0.2, roughness: 0.58 });
    const rubber = new MeshStandardMaterial({ color: srgb(0.04, 0.04, 0.05), roughness: 0.7 });
    const cone = new MeshStandardMaterial({ color: srgb(0.17, 0.18, 0.21), metalness: 0.35, roughness: 0.38, side: DoubleSide });
    const trim = new MeshStandardMaterial({ color: srgb(0.62, 0.65, 0.7), metalness: 0.85, roughness: 0.28 });
    const ring = new MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
    const box = new Mesh(new BoxGeometry(W, Hc, D), cab); box.position.y = Hc / 2; box.castShadow = box.receiveShadow = true; grp.add(box);
    const driver = (y, r, pumps) => {
      const g = new Group(); g.position.set(0, y, D / 2);
      const sur = new Mesh(new TorusGeometry(r, r * 0.11, 8, 32), rubber); g.add(sur);
      const tr = new Mesh(new TorusGeometry(r * 1.13, r * 0.06, 6, 32), trim); g.add(tr);
      const moving = new Group();
      const c = new Mesh(new CylinderGeometry(r * 0.92, r * 0.3, r * 0.42, 28, 1, true), cone); c.rotation.x = Math.PI / 2; c.position.z = -r * 0.21;
      const cap = new Mesh(new SphereGeometry(r * 0.3, 14, 7, 0, Math.PI * 2, 0, Math.PI / 2), rubber); cap.rotation.x = Math.PI / 2; cap.position.z = -r * 0.42;
      moving.add(c, cap); g.add(moving); grp.add(g);
      if (pumps) U.pump = moving;
      return g;
    };
    driver(14, 8.4, true); driver(33.5, 3.4, false);
    Object.assign(U, { ring, cab, trim, fin: '' });
    const lr = new Mesh(new TorusGeometry(10.4, 0.45, 6, 40), ring); lr.position.set(0, 14, D / 2 + 0.3); grp.add(lr);
    const top = new Mesh(new BoxGeometry(W - 3, 0.7, 0.5), ring); top.position.set(0, Hc - 2, D / 2 + 0.26); grp.add(top);
    grp.userData = U;
    return grp;
  },
  pose(I, t) {
    I.hold.position.set(t.x, 0, t.y); I.hold.rotation.set(0, -(t.yaw || 0) + Math.PI, 0); I.hold.scale.setScalar(t.s || 1);
    const U = I.root.userData, k = t.k || 0;
    finish(U, t.fin || null, { body: U.cab, trim: U.trim });
    U.pump.position.z = k * 1.6;     // the cone out on the kick
    neonCol(U.ring, t.col || [0.25, 0.95, 1], 0.35 + 1.25 * k);
  },
};
// The headphones: in the robot's own units and axes (x its left, y its back, z up), round its head (a ball FIG.head.r round
// FIG.head.c), and carried by its head joint: t is the DJ as the bot is placed (x, y, z, yaw, s), at his head joint's move from rest (a 4x4),
// col their lights' colour, k the kick.
const _hm = new Matrix4(), _hb = new Matrix4(), _hp = new Vector3(), _hq = new Quaternion(), _hs = new Vector3(), _up = new Vector3(0, 1, 0);
MADE.phones = {
  make() {
    const hd = (FIG && FIG.head) || { c: [0.06, 2.24, 39.11], r: 11.16 }, R = hd.r + 0.7, grp = new Group(), on = new Group();
    const shell = new MeshStandardMaterial({ color: srgb(0.07, 0.07, 0.09), metalness: 0.45, roughness: 0.3 });
    const pad = new MeshStandardMaterial({ color: srgb(0.16, 0.16, 0.19), roughness: 0.8 });
    const ring = new MeshBasicMaterial({ color: 0xffffff, toneMapped: false });
    const band = new Mesh(new TorusGeometry(R, 1.05, 8, 30, Math.PI), shell); band.rotation.x = Math.PI / 2; on.add(band);   // over the top, side to side
    for (const s of [-1, 1]) {
      const cup = new Mesh(new CylinderGeometry(4.3, 4.3, 3.4, 24), shell); cup.rotation.z = Math.PI / 2; cup.position.set(s * (R + 1.2), 0, -1.2);
      const cu = new Mesh(new TorusGeometry(3.3, 1.1, 8, 20), pad); cu.rotation.y = Math.PI / 2; cu.position.set(s * (R - 0.6), 0, -1.2);
      const lr = new Mesh(new TorusGeometry(2.9, 0.42, 6, 24), ring); lr.rotation.y = Math.PI / 2; lr.position.set(s * (R + 2.95), 0, -1.2);
      for (const o of [cup, cu, lr]) on.add(o);
      cup.castShadow = true;
    }
    on.position.set(hd.c[0], hd.c[1], hd.c[2]);
    grp.add(on); grp.userData = { ring };
    return grp;
  },
  pose(I, t) {
    _hm.compose(_hp.set(t.x, t.z || 0, t.y), _hq.setFromAxisAngle(_up, -(t.yaw || 0)), _hs.setScalar(t.s || 1)).multiply(BOT_AXES);
    if (t.at) _hm.multiply(_hb.fromArray(t.at));
    I.hold.matrixAutoUpdate = false; I.hold.matrix.copy(_hm); I.hold.matrixWorldNeedsUpdate = true;
    neonCol(I.root.userData.ring, t.col || [1, 0.25, 0.8], 0.6 + 0.9 * (t.k || 0));
  },
};
const SEAM = { crawler: [0.55, 0.95, 0.12], bear: [0.5, 0.88, 1.0], fungus: [1.0, 0.60, 0.48] };

// ---------------------------------------------------------------- how each model's surface looks (over what its GLB says)
// glossy, deep colours that pop: a lacquered rubber hand that glows a little through, a salt star of shining crystal facets
// that glint, a jelly bear that shines. A colour multiplier ([r, g, b], linear) deepens a painted colour.
function physical(m, o) {             // the same model drawn with three's physical surface (a clear coat, a thin film's rainbow)
  const p = new MeshPhysicalMaterial({ vertexColors: m.vertexColors, map: m.map, color: m.color.clone(), roughness: m.roughness, metalness: m.metalness,
    emissive: m.emissive ? m.emissive.clone() : new Color(0, 0, 0), emissiveMap: m.emissiveMap, normalMap: m.normalMap, side: m.side, name: m.name });
  return Object.assign(p, o);
}
function rubber(m) {                  // the Rubber Hand (and its arm): bright orange rubber, lacquer-glossy, light glowing through its edges
  const p = physical(m, { roughness: 0.3, clearcoat: 1, clearcoatRoughness: 0.12, envMapIntensity: 1.1, sheen: 0.6, sheenRoughness: 0.35 });
  p.color.multiply(new Color(1, 0.72, 0.4));
  p.sheenColor.setRGB(1, 0.62, 0.25, SRGBColorSpace);
  p.emissive.setRGB(0.95, 0.28, 0.02, SRGBColorSpace); p.emissiveIntensity = 0.16;   // light through the rubber: its shaded side stays orange, never brown
  p.onBeforeCompile = sh => {
    sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
totalEmissiveRadiance += vec3(1.0, 0.42, 0.04) * pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.5) * 0.45;`);
  };
  p.customProgramCacheKey = () => 'rubber';
  return p;
}
function wetSkin(m) {                 // the Croaker: its own paint, wet and glossy as a poison frog's skin; the band between its lips (_lip) the dark
                                      // pink inside of its mouth, so that opening it (gape) shows its mouth, and shut, a dark line where its lips meet
  const p = physical(m, { roughness: 0.34, metalness: 0, clearcoat: 0.85, clearcoatRoughness: 0.12, envMapIntensity: 1.15 });
  p.onBeforeCompile = sh => {
    sh.vertexShader = 'attribute float _lip;\nvarying float vLip;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvLip = _lip;');
    sh.fragmentShader = 'varying float vLip;\n' + sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\ndiffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.22, 0.02, 0.07), clamp(vLip, 0.0, 1.0) * 0.92);');
  };
  p.customProgramCacheKey = () => 'frogskin';
  return p;
}
function mushroom(m) {                // the Foxfire Fungus: soft, velvety flesh with light coming through it (pink at its thin edges), its foot glowing a little (_em)
  const p = physical(m, { roughness: 0.55, metalness: 0, clearcoat: 0.22, clearcoatRoughness: 0.35, sheen: 0.25, sheenRoughness: 0.5, sheenColor: new Color().setRGB(1, 0.55, 0.65, SRGBColorSpace), envMapIntensity: 0.6 });
  p.side = DoubleSide; p.userData.seam = { value: new Color(0, 0, 0) };
  p.onBeforeCompile = function (sh) {
    sh.uniforms.uSeam = this.userData.seam; sh.uniforms.uTime = TIME;
    sh.vertexShader = 'attribute float _em;\nvarying float vEm;\nvarying vec3 vRest;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvEm = _em; vRest = position;');
    sh.fragmentShader = 'uniform vec3 uSeam;\nuniform float uTime;\nvarying float vEm;\nvarying vec3 vRest;\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
float lfRim = pow(1.0 - abs(dot(normalize(normal), normalize(vViewPosition))), 2.0);
totalEmissiveRadiance += diffuseColor.rgb * (0.03 + 0.28 * lfRim) * (1.0 - vEm);
totalEmissiveRadiance += uSeam * vEm * (0.16 + 0.75 * lfRim) * (0.85 + 0.15 * sin(uTime * 2.2 + vRest.x * 9.0 + vRest.z * 5.0));`);
  };
  p.customProgramCacheKey = () => 'mushroom';
  return p;
}
const CHUNK = 4;                      // the salt star's crystal chunks: this many across one unit of its model
function crystal(m) {                 // the Salt Ninja Star: clear white salt crystal. Its many small flat facets each sit at their own slant and
                                      // shade a little lighter or darker, so as it spins they catch the sun and flash white; a bright rim where it
                                      // turns away, a faint rainbow sheen on its faces, and a cool pale grey only deep in its creases
  const p = physical(m, { roughness: 0.07, clearcoat: 1, clearcoatRoughness: 0.02, envMapIntensity: 0.6, flatShading: true,
    iridescence: 0.3, iridescenceIOR: 1.3, iridescenceThicknessRange: [200, 400] });
  p.emissive.setRGB(0.9, 0.95, 1.0, SRGBColorSpace); p.emissiveIntensity = 0.05;   // glows a little from within: white, never grey
  p.onBeforeCompile = sh => {
    sh.uniforms.uTime = TIME;
    sh.vertexShader = 'varying vec3 vSalt;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvSalt = position;');
    sh.fragmentShader = `uniform float uTime;
varying vec3 vSalt;
vec3 lfHash3(vec3 p) { return fract(sin(vec3(dot(p, vec3(127.1, 311.7, 74.7)), dot(p, vec3(269.5, 183.3, 246.1)), dot(p, vec3(113.5, 271.9, 124.6)))) * 43758.5453); }
vec3 lfChunk(vec3 p, out float seam) {   // which crystal chunk this point is in (cells of irregular shape round scattered points), and how near its edge
  vec3 ip = floor(p), fp = fract(p), id = ip; float f1 = 8.0, f2 = 8.0;
  for (int z = -1; z <= 1; z++) for (int y = -1; y <= 1; y++) for (int x = -1; x <= 1; x++) {
    vec3 g = vec3(float(x), float(y), float(z)), r = g + lfHash3(ip + g) - fp; float d = dot(r, r);
    if (d < f1) { f2 = f1; f1 = d; id = ip + g; } else if (d < f2) f2 = d;
  }
  float e = sqrt(f2) - sqrt(f1); seam = 1.0 - smoothstep(0.0, max(fwidth(e) * 1.5, 0.02), e);
  return id;
}
` + sh.fragmentShader
      .replace('#include <color_fragment>', `#include <color_fragment>
float lfSeam; vec3 lfJ = lfHash3(lfChunk(vSalt * ${CHUNK.toFixed(2)}, lfSeam) * 1.37 + 3.1);   // fixed to the star: the chunks turn with it
float lfOpen = smoothstep(0.2, 0.75, dot(diffuseColor.rgb, vec3(0.333)));
diffuseColor.rgb = mix(vec3(0.3, 0.32, 0.36), vec3(0.56, 0.58, 0.61), lfOpen) * (0.8 + 0.35 * lfJ.z) * (1.0 - 0.3 * lfSeam);`)
      .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
normal = normalize(normal + (lfJ - 0.5) * 1.1);`)
      .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
vec3 lfV = normalize(vViewPosition);
vec3 lfR = inverseTransformDirection(reflect(-lfV, normal), viewMatrix);   // what it mirrors, as glass does: bright sky above, a dim room round the horizon, a window of light
float lfSky = smoothstep(-0.15, 0.85, lfR.y);
vec3 lfEnv = mix(vec3(0.16, 0.18, 0.22), vec3(0.95, 0.97, 1.0), lfSky) + vec3(1.4) * smoothstep(0.92, 0.985, dot(lfR, normalize(vec3(-0.45, 0.8, 0.4))));
totalEmissiveRadiance += (lfEnv * (0.4 + 0.6 * pow(1.0 - max(dot(normal, lfV), 0.0), 2.0)) * 0.75 * lfOpen + lfEnv * 0.2 * (1.0 - lfOpen)) * (1.0 - 0.5 * lfSeam);
totalEmissiveRadiance += vec3(0.95, 0.98, 1.0) * pow(1.0 - abs(dot(normalize(nonPerturbedNormal), lfV)), 3.0) * 0.45;   // the bright rim
#if NUM_SPOT_LIGHTS > 0
float lfSp = pow(max(0.0, dot(reflect(-lfV, normal), normalize(spotLights[0].position + vViewPosition))), 70.0);   // a facet turned to mirror the window's light into the eye flashes
totalEmissiveRadiance += vec3(1.0) * lfSp * 2.4;
#endif
float lfH = fract(lfJ.x * 17.0 + lfJ.y * 31.0);
float lfTw = pow(max(0.0, sin(uTime * (2.0 + 3.0 * lfH) + lfH * 40.0)), 16.0);   // and now and then one twinkles of its own
totalEmissiveRadiance += vec3(1.0) * step(0.65, lfH) * lfTw * 2.4;`);
  };
  p.customProgramCacheKey = () => 'salt';
  return p;
}
function acid(m) {                    // the Acid Crawler: its chitin and armour lacquered (a clear coat over its own paint), and the acid in it
                                      // glowing. Its emissive map is not a colour but masks: R the acid sac and its veins, G the acid showing round
                                      // its armour's edges. They glow the colour the game gives it (uSeam: SEAM.crawler, or electric when it is
                                      // charged), brighter the fuller it is (uFill, set by crawlerPose); the sac glows most where it faces you,
                                      // as light comes through more of it there, with a rim of light round it
  const p = new MeshPhysicalMaterial({ map: m.map, normalMap: m.normalMap, normalScale: m.normalScale.clone(), roughnessMap: m.roughnessMap, metalnessMap: m.metalnessMap,
    roughness: m.roughness, metalness: m.metalness, emissiveMap: m.emissiveMap, emissive: new Color(0, 0, 0), name: m.name,
    clearcoat: 0.6, clearcoatRoughness: 0.2, envMapIntensity: 1.15 });
  if (p.emissiveMap) p.emissiveMap.colorSpace = NoColorSpace;
  p.userData.seam = { value: new Color(0, 0, 0) }; p.userData.fill = { value: 0 };
  p.onBeforeCompile = function (sh) {   // (a function, not an arrow: each crawler's copy of it lights by its own uniforms)
    sh.uniforms.uSeam = this.userData.seam; sh.uniforms.uFill = this.userData.fill;
    sh.fragmentShader = 'uniform vec3 uSeam;\nuniform float uFill;\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>', `
#ifdef USE_EMISSIVEMAP
vec3 lfM = texture2D(emissiveMap, vEmissiveMapUv).rgb;
#else
vec3 lfM = vec3(0.0);
#endif
float lfNV = max(dot(normal, normalize(vViewPosition)), 0.0);
totalEmissiveRadiance = uSeam * (lfM.r * (0.3 + 1.3 * uFill) * (0.5 + 0.65 * lfNV) + lfM.g * (0.08 + 1.9 * uFill * uFill));
totalEmissiveRadiance += uSeam * lfM.r * pow(1.0 - lfNV, 2.0) * (0.25 + 0.75 * uFill);`);
  };
  p.customProgramCacheKey = () => 'acid';
  return p;
}
const eggUniforms = () => ({ uEgg: { value: new Vector4() }, uEgg2: { value: new Vector4() }, uFrom: { value: new Vector3(0, 1, 0) } });
function eggshell(m) {                // the crawler's egg: a glossy shell like dark glass, the acid in it glowing through where it is thin, what is inside it a
                                      // shadow curled against that light, stirring. Its cracks run out from where it is struck: a dark broken edge with
                                      // light pouring through it and into the shell round it. Its insides are wet, pale and lit, hot from the acid, cooling
                                      // once it has burst. Its emissive map is masks, not a colour: R hairline cracks, G how near a crack is, B how thin
                                      // it is. (_in: 0 the outside, 0.5 the broken edge, 1 the inside, 2 the acid itself)
  const p = new MeshPhysicalMaterial({ map: m.map, normalMap: m.normalMap, normalScale: new Vector2(0.55, 0.55), roughness: 0.42, metalness: 0, emissiveMap: m.emissiveMap, emissive: new Color(0, 0, 0), name: m.name,
    clearcoat: 1, clearcoatRoughness: 0.14, envMapIntensity: 1.1 });
  if (p.emissiveMap) p.emissiveMap.colorSpace = NoColorSpace;
  for (const t of [p.map, p.normalMap, p.emissiveMap]) if (t) t.wrapS = RepeatWrapping;
  p.userData.egg = eggUniforms();
  p.onBeforeCompile = function (sh) {
    Object.assign(sh.uniforms, this.userData.egg); sh.uniforms.uTime = TIME;
    sh.vertexShader = 'attribute float _in;\nvarying float vIn; varying vec3 vEgg; varying vec3 vEggE;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
vIn = _in; vEgg = position; vEggE = (inverse(modelMatrix) * vec4(cameraPosition, 1.0)).xyz - position;`);
    sh.fragmentShader = `uniform vec4 uEgg; uniform vec4 uEgg2; uniform vec3 uFrom; uniform float uTime;
varying float vIn; varying vec3 vEgg; varying vec3 vEggE;
float lfCap(vec3 p, vec3 a, vec3 b, float r) { vec3 q = p - a, d = b - a; return length(q - d * clamp(dot(q, d) / dot(d, d), 0.0, 1.0)) - r; }
float lfMin(float a, float b, float k) { float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0); return mix(b, a, h) - k * h * (1.0 - h); }
float lfCurl(vec3 p) {                // how far p is from the crawler curled up in there: its abdomen, body and head, its legs tucked round it, twitching
  float t = uTime * 2.3 + uEgg2.z * 9.0, j = pow(max(0.0, sin(t * 1.9)), 6.0);
  float d = length(p - vec3(0.02, -0.4, 0.0)) - 0.33;
  d = lfMin(d, lfCap(p, vec3(0.1, -0.1, 0.02), vec3(0.06, 0.3, 0.0), 0.17), 0.1);
  d = lfMin(d, length(p - vec3(-0.06 - 0.05 * j, 0.5, 0.0)) - 0.15, 0.09);
  for (int i = 0; i < 3; i++) { float f = float(i), w = 0.07 * sin(t * (1.3 + 0.4 * f) + f * 2.0) + 0.1 * j;
    vec3 k = vec3(0.46 + w * 0.3, 0.28 - 0.26 * f + w, 0.0);
    for (int s = 0; s < 2; s++) { float g = s == 0 ? 1.0 : -1.0; vec3 q = vec3(p.x * g, p.yz); d = min(d, min(lfCap(q, vec3(0.1, 0.18 - 0.16 * f, 0.0), k, 0.05), lfCap(q, k, vec3(0.3, 0.02 - 0.24 * f + w, 0.0), 0.035))); } }
  return d;
}
` + sh.fragmentShader
      .replace('#include <map_fragment>', `#include <map_fragment>
vec3 lfM = texture2D(emissiveMap, vEmissiveMapUv).rgb;
float lfFar = distance(normalize(vEgg * vec3(1.3, 1.0, 1.3)), uFrom) * 1.25, lfRun = smoothstep(0.0, 0.3, uEgg.y - lfFar + 0.14 * (lfM.b - 0.5));   // how far open the cracks are here
float lfWide = mix(0.97, 0.86, lfRun), lfLine = smoothstep(lfWide, min(1.0, lfWide + 0.06), lfM.g) * step(0.001, lfRun) * (1.0 - uEgg2.w), lfHair = lfM.r * smoothstep(0.2, 0.8, lfRun);
float lfOut = 1.0 - smoothstep(0.1, 0.4, vIn), lfInside = smoothstep(0.6, 0.9, vIn) * (1.0 - step(1.5, vIn)), lfCore = step(1.5, vIn), lfRim = (1.0 - lfOut) * (1.0 - lfInside) * (1.0 - lfCore);
vec3 lfE = normalize(vEggE), lfQ = vEgg - lfE * dot(vEgg, lfE);   // where the line of sight passes nearest its middle: there, seen flat on, the crawler's shadow, soft through the shell
float lfCurlD = uEgg.w > 0.01 ? smoothstep(-0.05, 0.09, lfCurl(vec3(dot(lfQ, normalize(cross(vec3(0.0, 1.0, 0.0), lfE))), lfQ.y / max(0.5, length(cross(vec3(0.0, 1.0, 0.0), lfE))), 0.0))) : 1.0;
diffuseColor.rgb *= mix(1.0, (0.85 - 0.5 * min(1.0, uEgg.x) * (1.0 - uEgg2.x)) * mix(1.0, 0.45 + 0.55 * lfCurlD, uEgg.w * (1.0 - uEgg2.x)), lfOut);   // (lit from within, its own paint gives way to the light coming through)
diffuseColor.rgb *= 1.0 - 0.7 * lfOut * max(smoothstep(lfWide - 0.16, lfWide, lfM.g) * lfRun, lfHair);   // the shell dark along a crack
float lfDeepIn = smoothstep(0.0, 0.75, lfM.g);               // an inside: deep wet green in its hollow, paler toward its broken edge
diffuseColor.rgb = mix(diffuseColor.rgb, mix(vec3(0.035, 0.17, 0.06), vec3(0.2, 0.42, 0.1), lfDeepIn) * (0.7 + 0.6 * lfM.b), lfInside);
diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.7, 0.86, 0.46), lfRim);
diffuseColor.rgb *= 1.0 - lfCore;`)
      .replace('#include <emissivemap_fragment>', `
float lfNV = max(dot(normalize(normal), normalize(vViewPosition)), 0.0);
vec3 lfDeep = vec3(0.1, 0.62, 0.03), lfLime = vec3(0.42, 1.0, 0.06), lfHot = vec3(0.86, 1.0, 0.36);
float lfBeat = 0.9 + 0.1 * sin(uTime * 7.0 + uEgg2.z * 5.0);
float lfThru = uEgg.x * lfBeat * (0.4 + 0.6 * lfM.b) * (0.12 + 1.0 * lfNV * lfNV) * mix(1.0, lfCurlD, uEgg.w * 0.95);
totalEmissiveRadiance = lfOut * (1.0 - uEgg2.x) * (mix(lfDeep, mix(lfLime, lfHot, 0.3), clamp(lfThru * 0.9, 0.0, 1.0)) * lfThru * 1.25
  + lfLime * pow(lfM.g, 2.6) * lfRun * (0.5 * uEgg.x + 1.3 * uEgg.z)                                   // light soaking into the shell along a crack
  + mix(lfLime, lfHot, 0.75) * (lfLine * (1.5 + 1.1 * uEgg.x + 2.0 * uEgg.z) + lfHair * (0.7 + uEgg.z)));
totalEmissiveRadiance += (lfInside * (0.2 + 0.5 * lfM.b) + lfRim * 0.7) * mix(lfLime, lfHot, 0.25) * pow(1.0 - uEgg2.y, 1.6) * (0.45 + 0.9 * uEgg.x + uEgg.z);
totalEmissiveRadiance += lfCore * mix(lfLime * 1.3, lfHot * 2.4, pow(lfNV, 1.5) * (0.6 + 0.4 * lfCurlD)) * (0.75 + 0.5 * uEgg.x + uEgg.z) * lfBeat;`);
  };
  p.customProgramCacheKey = () => 'eggshell';
  return p;
}
function slime(m) {                   // what the egg stands in: wet green slime, light soaking through it where it is thin
  const p = physical(m, { roughness: 0.16, clearcoat: 1, clearcoatRoughness: 0.06, envMapIntensity: 1.3 });
  p.color.setRGB(0.03, 0.26, 0.03);
  p.emissive.setRGB(0.12, 0.5, 0.02); p.emissiveIntensity = 0.5;
  return p;
}
// a dark outline round a model, the same width on screen whatever its size (its surface drawn again from inside, pushed out
// sideways on screen), so a pale one stands out on a pale floor as in a cartoon: EDGE[name] = [r, g, b] (not for the skinned and
// shape-changing crawler and hand)
const EDGE = {};                      // none for now: the owner asked for the outlines off (2026-12-13); e.g. { star: [0.04, 0.18, 0.52] }
const EDGE_PX = { value: 3 }, EDGE_RES = { value: new Vector3(1, 1, 0) };   // its width (canvas pixels) and the canvas's size, set as each frame is drawn
function outline(geo, [r, g, b]) {
  const m = new MeshBasicMaterial({ color: new Color().setRGB(r, g, b, SRGBColorSpace), side: BackSide });
  m.onBeforeCompile = sh => {
    sh.uniforms.uEdge = EDGE_PX; sh.uniforms.uRes = EDGE_RES;
    sh.vertexShader = 'uniform float uEdge;\nuniform vec3 uRes;\n' + sh.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
vec4 lfN = projectionMatrix * vec4(normalize(normalMatrix * normal), 0.0);
vec2 lfD = lfN.xy; float lfL = length(lfD);
if (lfL > 1e-5) gl_Position.xy += lfD / lfL * uEdge * 2.0 / uRes.xy * gl_Position.w;`);
  };
  m.customProgramCacheKey = () => 'edge';
  const o = new Mesh(geo, m); o.castShadow = false; o.receiveShadow = false; o.frustumCulled = false; o.name = 'edge';
  return o;
}
function foil(m) {                    // a snack bag: thin printed foil, a soft shine on its outside; its inside, the foil's bare silver, dulled with crumbs
  const p = physical(m, { roughness: 0.38, metalness: 0.12, clearcoat: 0.55, clearcoatRoughness: 0.3, envMapIntensity: 1.15, side: DoubleSide });
  p.onBeforeCompile = sh => {
    sh.fragmentShader = sh.fragmentShader.replace('#include <color_fragment>', '#include <color_fragment>\nif (!gl_FrontFacing) diffuseColor.rgb = vec3(0.52, 0.53, 0.56);')
      .replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nif (!gl_FrontFacing) { roughnessFactor = 0.34; metalnessFactor = 0.85; }');
  };
  p.customProgramCacheKey = () => 'foil';
  return p;
}
function puffed(m) {                  // a puff: dry puffed corn, dusted red hot, so a little of its colour glows on its own
  const p = physical(m, { roughness: 0.62, metalness: 0, clearcoat: 0.15, clearcoatRoughness: 0.5, envMapIntensity: 0.9 });
  p.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * 0.28;'); };
  p.customProgramCacheKey = () => 'puffed';
  return p;
}
const LOOK = {
  hand: rubber,
  star: crystal,
  bear: m => Object.assign(m, { roughness: 0.06, envMapIntensity: 1.5 }),
  crawler: acid,
  egg: m => m.name === 'goo' ? slime(m) : eggshell(m),
  ridge: stone,
  frog: wetSkin,
  fungus: mushroom,
  puffs: foil,
  pufftop: foil,
  puff: puffed,
};   // the colour each model's glowing parts glow

// ---------------------------------------------------------------- the camera: js/camera.js's own
const _ax = new Vector3(), _ay = new Vector3(), _az = new Vector3(), _mid = new Vector3(), _aim = new Matrix4();   // reused every frame (no garbage to collect mid-match)
function aim(c) { aimCamera(eye, c); }
const _lt = new Vector3(), _lc = new Vector3();
function lamp(fl) {                   // the window's light where LIT.lamp has it, aimed at the middle of the floor fl, its cone just round all of it
  const L = LIT.lamp.value, mid = _mid.set(fl.x + fl.w / 2, 0, fl.y + fl.h / 2), dir = _lt.copy(mid).sub(L).normalize();
  let a = 0;
  for (const x of [fl.x, fl.x + fl.w]) for (const z of [fl.y, fl.y + fl.h]) for (const y of [0, 60]) a = Math.max(a, dir.angleTo(_lc.set(x, y, z).sub(L)));
  sun.position.copy(L); sun.target.position.copy(mid); sun.angle = Math.min(1.45, a + 0.04);
  sun.target.updateMatrixWorld(); sun.updateMatrixWorld();
}
const MASKS = new Map();
function lightMask(img) {            // the map of the sunny patches on the floor (an image or canvas, white in full sun), once for each room
  let t = MASKS.get(img);
  if (!t) {
    t = new Texture(img); t.flipY = false; t.colorSpace = NoColorSpace;   // (its first row is the far end: uv 0, 0 its top left)
    t.minFilter = t.magFilter = LinearFilter; t.generateMipmaps = false;
    t.wrapS = t.wrapT = ClampToEdgeWrapping; t.needsUpdate = true;
    if (R) R.initTexture(t);
    MASKS.set(img, t);
  }
  LIT.mask.value = t;
}

// ---------------------------------------------------------------- the club's stage lights
// Four real spotlights on the club's lighting truss (js/club.js says, each frame, where each one points, its colour and how
// bright). They light the models as any light does. Their beams are cones of light through the club's haze, softest at their
// edges, the smoke drifting through them; where they land, a pool of light is worked out on the floor from the same four lights
// (the floor's picture is drawn on the canvas under this one, so the pools are light added onto it, brightest where it's hit
// square on, burning toward white where it's strongest). Glows sit on the lamps and on the painted speakers and lamps.
// The spotlights are always in the scene (dark outside the club), so the models' shaders never have to be built again for them.
const CLUB_N = 4, GLOW_N = 8;
const ADDB = { blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneFactor, blendSrcAlpha: ZeroFactor, blendDstAlpha: OneFactor };   // light added onto what is under it (the canvas keeps its own see-through-ness)
const CLUBT = { value: 0 };           // seconds, kept small (the haze's drift)
const CLUBU = { uPos: { value: [] }, uDir: { value: [] }, uCol: { value: [] }, uCos: { value: [] }, uFlash: { value: 0 } };
for (let i = 0; i < CLUB_N; i++) { CLUBU.uPos.value.push(new Vector3()); CLUBU.uDir.value.push(new Vector3(0, -1, 0)); CLUBU.uCol.value.push(new Vector3()); CLUBU.uCos.value.push(new Vector2(0.99, 1)); }
const club = { spots: [], beams: [], pool: null, glows: [], on: false };
let SUNI = RIG.sun.k, HEMII = RIG.hemi.k;   // the room's own light (an arena's lighting mood sets them; the club's show dims them)
const POOL_V = `varying vec3 vW;
void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;
const POOL_F = `uniform vec3 uPos[${CLUB_N}]; uniform vec3 uDir[${CLUB_N}]; uniform vec3 uCol[${CLUB_N}]; uniform vec2 uCos[${CLUB_N}]; uniform float uFlash;
varying vec3 vW;
void main() {
  vec3 e = vec3(0.0);
  for (int i = 0; i < ${CLUB_N}; i++) {
    vec3 l = uPos[i] - vW; l /= length(l);
    float s = smoothstep(uCos[i].x, uCos[i].y, dot(-l, uDir[i]));   // inside its cone, softening toward its edge
    e += uCol[i] * (s * sqrt(s)) * max(l.y, 0.0);                   // brightest where the floor faces the lamp
  }
  e = vec3(1.0) - exp(-1.3 * e);                                      // light on light adds up, but never past white
  e += vec3(max(0.0, dot(e, vec3(0.3333)) - 0.38) * 0.35);           // where it's strongest it burns a little toward white
  e += uFlash * vec3(0.86, 0.9, 1.0);
  gl_FragColor = vec4(e, 0.0);
}`;
const BEAM_V = `varying vec3 vV; varying vec3 vN; varying vec3 vW; varying float vT;
void main() {
  vT = -position.y;                   // 0 at the lamp, 1 at the cone's far end
  vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz;
  vec4 v = viewMatrix * w; vV = v.xyz; vN = normalize(normalMatrix * normal);
  gl_Position = projectionMatrix * v;
}`;
const BEAM_F = `uniform vec3 uCol; uniform float uK; uniform float uTime;
varying vec3 vV; varying vec3 vN; varying vec3 vW; varying float vT;
float h3(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }
float n3(vec3 x) { vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(mix(h3(i), h3(i + vec3(1, 0, 0)), f.x), mix(h3(i + vec3(0, 1, 0)), h3(i + vec3(1, 1, 0)), f.x), f.y),
             mix(mix(h3(i + vec3(0, 0, 1)), h3(i + vec3(1, 0, 1)), f.x), mix(h3(i + vec3(0, 1, 1)), h3(i + vec3(1, 1, 1)), f.x), f.y), f.z); }
void main() {
  float f = abs(dot(normalize(vN), normalize(-vV)));
  float core = f * f;                 // the most light through its middle, fading out at its edges
  float along = smoothstep(0.0, 0.05, vT) * pow(1.0 - vT, 1.5);   // strongest near the lamp, gone by its far end (no edge to it)
  vec3 p = vW * 0.02 + vec3(uTime * 0.07, uTime * 0.16, -uTime * 0.05);
  float haze = 0.35 + 1.1 * (0.62 * n3(p) + 0.38 * n3(p * 2.7 + 4.0));   // drifting smoke the light catches
  gl_FragColor = vec4(uCol * (uK * core * along * haze), 0.0);
}`;
function glowTex(streak) {           // a glow's picture (made once): bright in the middle, falling off softly; a lamp's has a faint flare across it
  const t = painted(() => glowPaint(streak)); t.colorSpace = NoColorSpace; t.minFilter = t.magFilter = LinearFilter; t.generateMipmaps = false;
  return t;
}
function glowPaint(streak) {
  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const g = cv.getContext('2d');
  g.fillStyle = '#000'; g.fillRect(0, 0, 128, 128); g.globalCompositeOperation = 'lighter';
  const r = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  [[0, 255], [0.06, 235], [0.16, 120], [0.32, 44], [0.6, 10], [1, 0]].forEach(([at, v]) => r.addColorStop(at, `rgb(${v},${v},${v})`));
  g.fillStyle = r; g.fillRect(0, 0, 128, 128);
  if (streak) {
    g.save(); g.translate(64, 64); g.scale(1, 0.05);
    const q = g.createRadialGradient(0, 0, 0, 0, 0, 64); q.addColorStop(0, 'rgb(130,130,130)'); q.addColorStop(0.5, 'rgb(30,30,30)'); q.addColorStop(1, 'rgb(0,0,0)');
    g.fillStyle = q; g.fillRect(-64, -64, 128, 128); g.restore();
  }
  return cv;
}
function clubBuild() {
  const flare = glowTex(true), glow = glowTex(false);
  for (let i = 0; i < CLUB_N; i++) {
    const L = new SpotLight(0xffffff, 0, 0, 0.2, 0.5, 0);   // (decay 0: as bright wherever it lands)
    scene.add(L, L.target); club.spots.push(L);
    const g = new ConeGeometry(1, 1, 32, 1, true); g.translate(0, -0.5, 0);   // its tip at the lamp, opening down -y
    const m = new ShaderMaterial(Object.assign({ uniforms: { uCol: { value: new Vector3() }, uK: { value: 0 }, uTime: CLUBT }, vertexShader: BEAM_V, fragmentShader: BEAM_F, transparent: true, depthWrite: false, side: FrontSide }, ADDB));
    const b = new Mesh(g, m); b.frustumCulled = false; b.visible = false; b.renderOrder = 5;
    scene.add(b); club.beams.push(b);
  }
  club.pool = new Mesh(new PlaneGeometry(1, 1), new ShaderMaterial(Object.assign({ uniforms: CLUBU, vertexShader: POOL_V, fragmentShader: POOL_F, transparent: true, depthWrite: false }, ADDB)));
  club.pool.rotation.x = -Math.PI / 2; club.pool.visible = false; club.pool.renderOrder = 4; club.pool.frustumCulled = false;
  scene.add(club.pool);
  for (let i = 0; i < GLOW_N; i++) {
    const sp = new Sprite(new SpriteMaterial(Object.assign({ map: i < CLUB_N ? flare : glow, transparent: true, depthWrite: false, depthTest: i < CLUB_N, toneMapped: false }, ADDB)));
    sp.visible = false; sp.renderOrder = 6; sp.frustumCulled = false; scene.add(sp); club.glows.push(sp);
  }
}
const _ep = new Vector3(), _lp = new Vector3(), _ld = new Vector3(), DOWN = new Vector3(0, -1, 0);
function clubSet(k, fl) {             // this frame's stage lights (k: LFClub.rig), or none
  if (!k) {
    if (!club.on) return;
    club.on = false; club.pool.visible = false;
    for (const b of club.beams) b.visible = false;
    for (const g of club.glows) g.visible = false;
    for (const L of club.spots) L.intensity = 0;
    sun.intensity = SUNI; hemi.intensity = HEMII; CLUBU.uFlash.value = 0;
    return;
  }
  club.on = true;
  CLUBT.value = (performance.now() / 1000) % 600;
  _ep.setFromMatrixPosition(eye.matrixWorld);
  club.pool.visible = true; club.pool.scale.set(fl.w, fl.h, 1); club.pool.position.set(fl.x + fl.w / 2, 0.1, fl.y + fl.h / 2);
  const up = 1 - k.Z / _ep.y;          // a lamp hangs k.Z up, along the line of sight to where the truss is painted: it is still seen there
  k.spots.forEach((s, i) => {
    const L = club.spots[i], b = club.beams[i], g = club.glows[i], [r, gr, bl] = s.col;
    _lp.set(s.x, 0, s.y).sub(_ep).multiplyScalar(up).add(_ep);
    L.position.copy(_lp); L.target.position.set(s.ax, 0, s.ay); L.angle = s.ang; L.penumbra = 0.5;
    L.color.setRGB(r, gr, bl, SRGBColorSpace); L.intensity = s.k * k.model;
    L.updateMatrixWorld(); L.target.updateMatrixWorld();
    _ld.copy(L.target.position).sub(_lp); const len = _ld.length(); _ld.divideScalar(len);
    CLUBU.uPos.value[i].copy(_lp); CLUBU.uDir.value[i].copy(_ld);
    CLUBU.uCos.value[i].set(Math.cos(s.ang), Math.cos(s.ang * 0.62));
    CLUBU.uCol.value[i].set(r, gr, bl).multiplyScalar(s.k * k.pool);
    const far = len * 1.6, w = Math.tan(s.ang) * far;   // on past the floor (the floor hides what is under it)
    b.visible = s.k > 0.01; b.position.copy(_lp); b.quaternion.setFromUnitVectors(DOWN, _ld); b.scale.set(w, far, w);
    b.material.uniforms.uCol.value.set(r, gr, bl); b.material.uniforms.uK.value = s.k * k.haze;
    g.visible = s.k > 0.01; g.position.copy(_lp); g.scale.setScalar(k.flare * (0.55 + 0.6 * s.k));
    g.material.color.setRGB(0.55 + 0.45 * r, 0.55 + 0.45 * gr, 0.55 + 0.45 * bl).multiplyScalar(Math.min(1, 0.25 + 0.75 * s.k));
  });
  for (let j = CLUB_N; j < GLOW_N; j++) {
    const q = k.glows && k.glows[j - CLUB_N], g = club.glows[j];
    g.visible = !!q && q.k > 0.01; if (!g.visible) continue;
    g.position.set(q.x, q.z || 1, q.y); g.scale.setScalar(q.r); g.material.color.setRGB(q.col[0], q.col[1], q.col[2]).multiplyScalar(q.k);
  }
  CLUBU.uFlash.value = k.flash * 0.2;
  sun.intensity = SUNI * k.sun; hemi.intensity = HEMII * k.sun + k.flash * 0.9;   // the room's own light lower, so the colours show; the flash lights it all
}

// ---------------------------------------------------------------- the modular arena
// An arena config (js/arena-kit.js resolve) built round the playfield (room.mjs), lit by its lighting mood. The playfield's own floor
// (its material, markings and decals) is drawn once into a picture (roomBake) that the game lays under the models in 2D, as it
// does a painted arena's floor; everything else stands in the scene, in front of or behind the models as it really is.
async function roomSet(spec, o = {}) {
  if (!R || !ROOM) throw new Error('the 3D arena has not started');
  const K = window.LFArenaKit, Q = K ? K.QUALITY[o.quality || K.quality()] : null;
  roomErr = null;
  try {
    await ROOM.set(spec, { W: o.W || 400, H: o.H || ROOM.H, quality: Q, assets: (window.LFArenaAssets && LFArenaAssets.assets) || {} });
  } catch (e) { roomErr = String(e && e.message || e); roomClear(); throw e; }
  const v = applyLighting({ hemi, sun, scene, renderer: R, LIT }, spec.lighting, RIG);
  SUNI = v.sun; HEMII = v.hemi; HEMI0.copy(hemi.color); SUN0.copy(sun.color);
  ROOM.group.visible = true; ROOM.bake.visible = false; roomOn = true;
  try { ROOM.live.traverse(o => { o.frustumCulled = false; }); await R.compileAsync(ROOM.group, eye, scene); ROOM.live.traverse(o => { o.frustumCulled = !o.isPoints && o.name !== 'pools' && !(o.parent && o.parent.userData.asset); }); } catch (e) {}   // its shaders built now, not mid-match
  if (o.W && o.H) { LIT.board.value.set(o.W, o.H); lamp(roomRect(o.W, o.H)); }
  try { roomShadows(); } catch (e) {}   // (its shadows' shaders too)
  darkSoon();
  return roomInfo();
}
// The room's own shadows. Its parts don't move and nor does the window's light, so what they shade never changes: their shadows are
// drawn once (roomShadows) into a map of their own, from the light, and the room's own surfaces look it up (shadeRoom: the same
// five soft taps as the light's own shadows); on the playfield they are drawn into the floor's picture (roomBake). Only the models
// (and a prop that moves) are drawn into the light's shadow map each frame.
const RS = { map: { value: null }, mat: { value: new Matrix4() }, on: { value: 0 }, size: { value: new Vector2(2048, 2048) } };
function shadowMap(n) {               // a shadow map as three.js makes one but for its colour, which nothing reads: a byte a pixel, not four (12 MB less)
  const d = new DepthTexture(n, n, UnsignedIntType); d.format = DepthFormat; d.compareFunction = LessEqualCompare; d.minFilter = d.magFilter = LinearFilter;
  return new WebGLRenderTarget(n, n, { format: RedFormat, depthTexture: d });
}
let rsRT = null, rsVer = -1, rsCast = [];
const rsKey = new Float32Array(7);
const RS_VERT = /* glsl */`
vLfS = uLfRSM * vec4(vLfW + inverseTransformDirection(transformedNormal, viewMatrix) * 0.6, 1.0);   // (pushed out along its face, as the light's own shadows are)
`;
const RS_FRAG = /* glsl */`
uniform sampler2DShadow uLfRS; uniform mat4 uLfRSM; uniform float uLfRSOn; uniform vec2 uLfRSSize; varying vec4 vLfS;
float lfRoomShadow() {                // 1 lit, 0 in the room's shadow
  if (uLfRSOn < 0.5) return 1.0;
  vec3 c = vLfS.xyz / vLfS.w; c.z -= 0.0004;
  if (c.x < 0.0 || c.x > 1.0 || c.y < 0.0 || c.y > 1.0 || c.z > 1.0) return 1.0;
  float a = fract(52.9829189 * fract(dot(gl_FragCoord.xy, vec2(0.06711056, 0.00583715)))) * 6.28318531;
  vec2 r = 2.5 / uLfRSSize; float s = 0.0;
  for (int i = 0; i < 5; i++) { float th = float(i) * 2.399963 + a; s += texture(uLfRS, vec3(c.xy + vec2(cos(th), sin(th)) * sqrt((float(i) + 0.5) / 5.0) * r, c.z)); }
  return s * 0.2;
}
`;
const RSSET = new WeakSet();
function shadeRoom(m) {               // a room material: in the room's own shadows too (on top of the light's shadow map, which has only the models in it)
  if (!m || !m.isMeshStandardMaterial || RSSET.has(m)) return m;
  RSSET.add(m);
  const prev = m.onBeforeCompile, key = m.customProgramCacheKey();
  m.onBeforeCompile = (sh, r) => {
    prev.call(m, sh, r);
    Object.assign(sh.uniforms, { uLfRS: RS.map, uLfRSM: RS.mat, uLfRSOn: RS.on, uLfRSSize: RS.size });
    sh.vertexShader = 'uniform mat4 uLfRSM; varying vec4 vLfS;\n' + sh.vertexShader.replace('#include <shadowmap_vertex>', RS_VERT + '#include <shadowmap_vertex>');
    sh.fragmentShader = RS_FRAG + sh.fragmentShader.replace('#include <lights_fragment_begin>', 'float lfRS = lfRoomShadow();\n' +
      ShaderChunk.lights_fragment_begin.replace('? getShadow( spotShadowMap[ i ]', '? lfRS * getShadow( spotShadowMap[ i ]'));   // (the window's light: the only spot that casts)
  };
  m.customProgramCacheKey = () => key + '|roomshade';
  return m;
}
const SHADOW_SIDE = { [FrontSide]: BackSide, [BackSide]: FrontSide, [DoubleSide]: DoubleSide };
const GHOST = {};
function ghost(m, depth) {            // stands in for a caster's material: depth, only its depth as the light sees it; else nothing but its shadow
  const k = m.side + '|' + m.shadowSide + '|' + depth;
  if (!GHOST[k]) GHOST[k] = depth ? new MeshBasicMaterial({ colorWrite: false, side: m.shadowSide != null ? m.shadowSide : SHADOW_SIDE[m.side] })
    : Object.assign(new MeshBasicMaterial({ colorWrite: false, depthWrite: false, side: m.side }), { shadowSide: m.shadowSide });
  return GHOST[k];
}
function roomCasters() {              // the room's parts that cast (but props that move): taken off the light's shadow map, once for each build of the room
  if (ROOM.version === rsVer) return;
  rsVer = ROOM.version; rsCast = []; rsKey.fill(NaN);
  ROOM.live.traverse(o => {
    if (!o.isMesh || !o.castShadow) return;
    for (let p = o; p; p = p.parent) if (p.userData.moves) return;
    rsCast.push(o); o.castShadow = false;
  });
}
function onlyCasters(f, depth, keep) {   // draws f() with only the room's casters in the scene (and keep), drawing nothing but (depth: their depth and) their shadows
  const vis = [], mats = [];
  for (const c of scene.children) if (c !== ROOM.group && c !== keep && !c.isLight && c !== sun.target && c.visible) { vis.push(c); c.visible = false; }
  if (ROOM.bake.visible) { vis.push(ROOM.bake); ROOM.bake.visible = false; }
  const cast = new Set(rsCast);
  ROOM.live.traverse(o => { if ((o.isMesh || o.isPoints || o.isSprite) && o.visible && !cast.has(o)) { vis.push(o); o.visible = false; } });
  for (const o of rsCast) { mats.push([o, o.material]); o.material = Array.isArray(o.material) ? o.material.map(m => ghost(m, depth)) : ghost(o.material, depth); }
  try { f(); }
  finally { for (const o of vis) o.visible = true; for (const [o, m] of mats) o.material = m; }
}
function roomShadows() {              // the room's shadows from where the light is now: drawn again only when it (or the room) has changed
  roomCasters();
  if (!rsCast.length || !sun.castShadow) { RS.on.value = 0; return; }
  sun.shadow.updateMatrices(sun);
  const P = sun.position, T = sun.target.position;
  const k = [P.x, P.y, P.z, T.x, T.y, T.z, sun.angle];
  if (k.every((v, i) => Math.abs(v - rsKey[i]) < 1e-3)) return;
  rsKey.set(k);
  const n = sun.shadow.mapSize.x;
  if (!rsRT || rsRT.width !== n) {
    if (rsRT) rsRT.dispose();
    rsRT = shadowMap(n); RS.map.value = rsRT.depthTexture; RS.size.value.set(n, n);
  }
  RS.mat.value.copy(sun.shadow.matrix);
  const was = R.getRenderTarget(), au = R.shadowMap.autoUpdate, lv = ROOM.live.visible;
  R.shadowMap.autoUpdate = false; ROOM.live.visible = true; snapUse(false);
  try { onlyCasters(() => { R.setRenderTarget(rsRT); R.clear(); R.render(scene, sun.shadow.camera); }, true); }
  finally { R.setRenderTarget(was); R.shadowMap.autoUpdate = au; ROOM.live.visible = lv; }
  RS.on.value = 1;
}
// The room's still parts as the battle camera sees them, drawn once: their colours (as the screen shows them, toned) and their depth.
// Each frame lays the two back in one draw (SNAP.mesh), before the models, so a model still stands in front of or behind them as it
// really is; the parts themselves (a few dozen draws, each lit and shadowed) aren't drawn again. Props that move stay live. What it
// gives up: the models' shadows on the room's own surfaces (the shade catches them round the playfield's edges instead, as in the
// painted rooms), and a see-through part (the railing's glass) in front of a model. Drawn again once the camera, the canvas, the light
// or the room has changed and settled; only for the game's battles (frame.still), never the editor's.
const SNAP = { tex: null, rt: null, mesh: null, key: new Float64Array(40).fill(NaN), prev: new Float64Array(40).fill(NaN), cur: new Float64Array(40), on: false, n: 0, hid: [], ok: true };
function snapMesh() {
  const g = new BufferGeometry(); g.setAttribute('position', new BufferAttribute(new Float32Array([-1, -1, 0, 3, -1, 0, -1, 3, 0]), 3));   // one triangle over the whole screen
  const m = new ShaderMaterial({ uniforms: { uC: { value: null }, uD: { value: null } }, depthTest: true, depthWrite: true, depthFunc: AlwaysDepth, blending: NoBlending, toneMapped: false,
    vertexShader: 'void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }',
    fragmentShader: 'uniform sampler2D uC; uniform sampler2D uD;\nvoid main() { ivec2 p = ivec2(gl_FragCoord.xy); gl_FragColor = texelFetch(uC, p, 0); gl_FragDepth = texelFetch(uD, p, 0).r; }' });
  SNAP.mesh = new Mesh(g, m); SNAP.mesh.frustumCulled = false; SNAP.mesh.renderOrder = -1e9; SNAP.mesh.visible = false; SNAP.mesh.name = 'room:still';
  return SNAP.mesh;
}
const snapMoves = o => { for (let p = o; p; p = p.parent) if (p.userData.moves) return true; return false; };
function snapUse(on) {                // the picture in place of the still parts, or the parts themselves
  if (SNAP.on === on) return;
  SNAP.on = on; SNAP.mesh.visible = on;
  if (on) { SNAP.hid = []; for (const o of ROOM.live.children) if (o.visible && !snapMoves(o)) { o.visible = false; SNAP.hid.push(o); } }
  else { for (const o of SNAP.hid) o.visible = true; SNAP.hid = []; }
}
function snapFrame(still, w, h) {     // each frame: the picture in use when it is still the room as this frame sees it
  if (!still || !roomOn || !SNAP.ok) return snapUse(false);
  const k = SNAP.cur, P = sun.position, T = sun.target.position;
  k.set(eye.projectionMatrix.elements, 0); k.set(eye.matrixWorldInverse.elements, 16);
  k[32] = w; k[33] = h; k[34] = ROOM.version; k[35] = sun.castShadow ? 1 : 0; k[36] = P.x + 3 * P.y + 7 * P.z; k[37] = T.x + 3 * T.y + 7 * T.z; k[38] = sun.angle; k[39] = R.toneMappingExposure;
  const same = (a, b) => { for (let i = 0; i < 40; i++) if (!(Math.abs(a[i] - b[i]) < 1e-6)) return false; return true; };
  if (!same(k, SNAP.key)) {
    const settled = same(k, SNAP.prev); SNAP.prev.set(k);
    if (!settled) return snapUse(false);   // (still moving: the parts themselves until it settles)
    try { snapTake(w, h); SNAP.key.set(k); }
    catch (e) { SNAP.ok = false; console.warn('[arena] the room is drawn live:', e); return snapUse(false); }
  }
  snapUse(true);
}
// The arena out of sight under a menu: its canvas goes down to one clear pixel and the room's still picture is let go, so a phone has
// that memory for what is on screen. The next draw sizes it again, and draws that picture again once it has settled.
function nap() {
  if (!R || LAB.isOpen()) return;
  snapUse(false); SNAP.key.fill(NaN); SNAP.prev.fill(NaN);
  if (SNAP.tex) { SNAP.tex.dispose(); SNAP.rt.depthTexture.dispose(); SNAP.rt.dispose(); SNAP.tex = SNAP.rt = null; SNAP.mesh.material.uniforms.uC.value = SNAP.mesh.material.uniforms.uD.value = null; }
  asleep = true; dark();
  R.setRenderTarget(null); R.setSize(1, 1, false); R.clear(); R.getContext().flush();
}
// Its two shadow maps, 40 MB, go too: three.js makes them again as they are next drawn into (the room's own from scratch). What is got ready
// while it sleeps (warming up, a room built or its floor drawn) draws into them for a moment, so they go again after it.
let asleep = false, darkT = 0;
// (New ones each time, and the old one's picture thrown away by hand: let go and used again, three.js now and then kept the 16 MB)
function dark() {
  if (!asleep || !R) return;
  const gl = R.getContext(), old = [sun.shadow.map, rsRT].filter(Boolean), T = old.map(t => R.properties.get(t.depthTexture).__webglTexture);
  for (const t of old) t.dispose(); for (const x of T) if (x && gl.isTexture(x)) gl.deleteTexture(x);
  if (T[0]) sun.shadow.map = shadowMap(sun.shadow.mapSize.x); rsRT = null; RS.map.value = null; RS.on.value = 0; rsKey.fill(NaN);
}
function darkSoon() { if (!asleep) return; clearTimeout(darkT); darkT = setTimeout(dark, 1200); }
function snapTake(w, h) {
  if (!SNAP.tex || SNAP.tex.image.width !== w || SNAP.tex.image.height !== h) {
    if (SNAP.tex) SNAP.tex.dispose(); if (SNAP.rt) SNAP.rt.dispose();
    SNAP.tex = new FramebufferTexture(w, h);
    SNAP.rt = new WebGLRenderTarget(w, h, { format: RedFormat, depthTexture: new DepthTexture(w, h, UnsignedIntType) });
    SNAP.mesh.material.uniforms.uC.value = SNAP.tex; SNAP.mesh.material.uniforms.uD.value = SNAP.rt.depthTexture;
  }
  snapUse(false);
  const was = scene.children.map(c => [c, c.visible]), moving = [], bl = blastL.intensity;
  for (const c of scene.children) if (c !== ROOM.group && !c.isLight && c !== sun.target) c.visible = false;
  ROOM.live.traverse(o => { if (o !== ROOM.live && o.visible && o.userData.moves) { moving.push(o); o.visible = false; } });
  blastL.intensity = 0;
  try {
    R.setRenderTarget(null); R.render(scene, eye); R.copyFramebufferToTexture(SNAP.tex);   // (read at once: the frame itself draws over it next)
    R.setRenderTarget(SNAP.rt); R.render(scene, eye);
  } finally {
    R.setRenderTarget(null); blastL.intensity = bl;
    for (const [c, v] of was) c.visible = v; for (const o of moving) o.visible = true;
  }
  SNAP.n++; ROOM.drawn();
}
function roomShow(on) {               // a room already built, shown (its light on the scene) or put away (the painted rooms' light back)
  if (!ROOM || !ROOM.spec) return;
  if (!on) return roomClear();
  const v = applyLighting({ hemi, sun, scene, renderer: R, LIT }, ROOM.spec.lighting, RIG);
  SUNI = v.sun; HEMII = v.hemi; HEMI0.copy(hemi.color); SUN0.copy(sun.color);
  ROOM.group.visible = true; ROOM.bake.visible = false; roomOn = true;
}
function roomClear() {
  if (!ROOM) return;
  ROOM.group.visible = false; roomOn = false;
  const v = applyLighting({ hemi, sun, scene, renderer: R, LIT }, null, RIG);
  SUNI = v.sun; HEMII = v.hemi; HEMI0.copy(hemi.color); SUN0.copy(sun.color);
}
function roomRect(W, H) { return { x: -120, y: -230, w: W + 240, h: H + 330 }; }   // what the window's light must reach in the modular arena: the room round the playfield as far as the camera sees
let bakeCam = null;
function roomBake(o) {                // the playfield's floor (W x H board units) drawn from straight above at k pixels a unit, lit as the scene is: a canvas
  if (!roomOn || !back || R.getContext().isContextLost()) return null;
  const { W, H } = o, k = o.k || 2, w = Math.max(16, Math.round(W * k)), h = Math.max(16, Math.round(H * k));
  if (Math.abs(ROOM.H - H) > 0.01) ROOM.resize(H);
  snapUse(false);                     // (all its parts in: the next frame puts its picture back)
  if (o.lamp) LIT.lamp.value.set(o.lamp[0], o.lamp[2], o.lamp[1]);
  LIT.board.value.set(W, H);
  lamp(roomRect(W, H));
  bakeCam = bakeCam || new OrthographicCamera(-1, 1, 1, -1, 1, 3000);
  Object.assign(bakeCam, { left: -W / 2, right: W / 2, top: H / 2, bottom: -H / 2 }); bakeCam.updateProjectionMatrix();
  bakeCam.position.set(W / 2, 1500, H / 2); bakeCam.up.set(0, 0, -1); bakeCam.lookAt(W / 2, 0, H / 2); bakeCam.updateMatrixWorld();   // (its top row is the far end)
  // drawn from straight above, but its shine is what the battle's camera sees (o.eye: where that is, [x, y, z] board units)
  const E = o.eye || (c => c && [c.eye.x, c.eye.y, c.eye.z])(window.LFArenaKit && LFArenaKit.camFor(H)); if (E) EYE.value.set(E[0], E[2], E[1]);
  roomShadows();
  const was = scene.children.map(c => [c, c.visible]);
  for (const c of scene.children) if (c !== ROOM.group && !c.isLight && c !== sun.target) c.visible = false;
  ROOM.live.visible = false; ROOM.bake.visible = true;
  const cv = R.domElement, pw = cv.width, ph = cv.height, out = document.createElement('canvas'), ac = R.autoClear;
  const sp = shade.position.clone(), ss = shade.scale.clone(), rs = RS.on.value;
  out.width = w; out.height = h;
  RS.on.value = 0;                    // (the floor's own material takes no room shadows: they go on it as the shade draws them, below)
  try {
    R.setSize(w, h, false); R.render(scene, bakeCam);
    // and the room's own shadows on it, drawn as the shadows on the playfield are (the shade over the floor), but only once
    if (rsCast.length && sun.castShadow) {
      ROOM.live.visible = true; shade.visible = true; shade.scale.set(W, H, 1); shade.position.set(W / 2, 0.05, H / 2);
      for (const o of rsCast) o.castShadow = true;
      R.autoClear = false;
      try { onlyCasters(() => R.render(scene, bakeCam), false, shade); }
      finally { for (const o of rsCast) o.castShadow = false; }
    }
    out.getContext('2d').drawImage(cv, 0, 0);   // (read at once, before anything else draws into it)
  } finally {
    R.autoClear = ac; R.setSize(pw, ph, false); RS.on.value = rs;
    shade.position.copy(sp); shade.scale.copy(ss);
    for (const [c, v] of was) c.visible = v;
    ROOM.live.visible = true; ROOM.bake.visible = false; ROOM.rest(); darkSoon();
  }
  return out;
}
function roomInfo() {
  if (!ROOM) return null;
  return { on: roomOn, id: ROOM.spec && ROOM.spec.id, H: ROOM.H, stats: ROOM.stats(), painted: ROOM.painted, ground: ROOM.ground, around: ROOM.around, errors: ROOM.errors.slice(), err: roomErr, made: ROOM.made.map(m => m.kind + ':' + (m.obj.name || '')),
    shadows: { baked: rsCast.length, live: (() => { let n = 0; ROOM.live.traverse(o => { if (o.isMesh && o.castShadow) n++; }); return n; })(), map: RS.on.value === 1 }, still: { on: SNAP.on, drawn: SNAP.n, live: ROOM.live.children.filter(o => o.visible).length },
    light: roomOn ? { sun: +sun.intensity.toFixed(2), hemi: +hemi.intensity.toFixed(2), exposure: R.toneMappingExposure, sunK: LIT.k.value } : null };
}

function draw(f) {
  asleep = false;
  if (!ready || !back) return false;   // (back: its graphics are gone, and not made again yet: nothing is better than black)
  if (LAB.isOpen() && !f.lab) return false;   // (the customizing screen has the canvas)
  const [w, h] = f.px;
  const cvs = R.domElement;
  if (cvs.width !== w || cvs.height !== h) R.setSize(w, h, false);
  if (f.aim) f.aim(eye); else aim(f.cam);
  EYE.value.setFromMatrixPosition(eye.matrixWorld);   // (what shines in a modular floor depends on where it is seen from)
  if (f.light) { const l = f.light; LIT.lamp.value.set(l.lamp[0], l.lamp[2], l.lamp[1]); LIT.board.value.set(l.board[0], l.board[1]); }
  if (roomOn && f.light) { const b = f.light.board; if (Math.abs(ROOM.H - b[1]) > 0.01) ROOM.resize(b[1]); }
  lamp(roomOn && f.light ? roomRect(f.light.board[0], f.light.board[1]) : f.floor);
  if (f.mood) { const m = f.mood; _c.setRGB(m[0], m[1], m[2], SRGBColorSpace); hemi.color.copy(HEMI0).lerp(_c, m[3]); sun.color.copy(SUN0).lerp(_c, m[3] * 0.6); moodOn = true; }   // the club's lights on the models
  else if (moodOn) { hemi.color.copy(HEMI0); sun.color.copy(SUN0); moodOn = false; }
  clubSet(f.club, f.floor);
  if (f.blast) { const b = f.blast; blastL.position.set(b[0], b[2], b[1]); blastL.intensity = b[3]; blastL.distance = b[4]; if (b[5]) blastL.color.setRGB(b[5][0], b[5][1], b[5][2]); else blastL.color.setHex(0xffb066); } else blastL.intensity = 0;
  lastDraw = performance.now();
  TIME.value = lastDraw / 1000;
  EDGE_RES.value.set(w, h, 0); EDGE_PX.value = 1.4 * (cvs.clientWidth ? w / cvs.clientWidth : 1);   // about 1.4 points wide
  while (pend.length) pend.shift()();   // warm-up passes waiting: this frame draws over them
  const fl = roomOn && f.light ? { x: 0, y: 0, w: f.light.board[0], h: f.light.board[1] } : f.floor;   // in the modular arena the room's own floor is round the playfield: its shadows fall on it
  floor.scale.set(fl.w, fl.h, 1); floor.position.set(fl.x + fl.w / 2, 0, fl.y + fl.h / 2);
  shade.scale.set(fl.w, fl.h, 1); shade.position.set(fl.x + fl.w / 2, 0.05, fl.y + fl.h / 2);
  if (roomOn) { const t = lastDraw / 1000, dt = roomT ? Math.min(0.1, t - roomT) : 0; roomT = t; ROOM.update(t, dt, h / 2, eye, f.still); roomShadows(); }
  if (roomOn && ROOM.floats) ROOM.stand(f.things.filter(t => t.m === 'djdesk' || t.m === 'speaker').map(t => t.m === 'djdesk' ? [t.x + 3, t.y - 6 * t.s, 25 * t.s, 21 * t.s, t.yaw - Math.PI] : [t.x, t.y, 15 * t.s, 13 * t.s, t.yaw - Math.PI]));   // (the DJ stands behind his desk)
  if (roomOn) { snapFrame(f.still, w, h); if (!f.still || !SNAP.ok) ROOM.drawn(); } else snapUse(false);
  if (SNAP.on) { const b = f.floor; shade.scale.set(b.w, b.h, 1); shade.position.set(b.x + b.w / 2, 0.05, b.y + b.h / 2); }   // (the models' shadows round the playfield's edges: the room's own surfaces no longer catch them)
  const stamp = (live.stamp = (live.stamp || 0) + 1);
  GROUND.set(f.things);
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
    const sc = t.seamCol || SEAM[t.m] || SEAM.crawler;   // (seamCol: a glow of another colour, a charged crawler's)
    for (const q of I.mats) {
      q.m.color.copy(q.color); if (t.tint && t.tint[3] > 0) q.m.color.lerp(_c.setRGB(t.tint[0], t.tint[1], t.tint[2], SRGBColorSpace), t.tint[3]);
      if (q.emissive) { q.m.emissive.copy(q.emissive); if (t.glow) q.m.emissive.add(_c.setRGB(t.glow[0], t.glow[1], t.glow[2], SRGBColorSpace)); }
      q.m.emissiveIntensity = q.ei * (t.light == null ? 1 : t.light) * (q.o.userData.lk == null ? 1 : q.o.userData.lk);   // (lk: a part's own lights, the cannon's as it builds)
      if (q.m.userData.eat) setEat(q.m.userData.eat, t, stoneTop());
      if (q.m.userData.seam) q.m.userData.seam.value.setRGB(sc[0], sc[1], sc[2], SRGBColorSpace).multiplyScalar(t.seam == null ? 0.55 : t.seam);
      const a = t.alpha == null ? 1 : t.alpha, tr = q.tr || a < 1;
      if (tr !== q.m.transparent) { q.m.transparent = tr; q.m.needsUpdate = true; }
      q.m.opacity = q.op * a;
    }
  }
  for (const [k, I] of live) if (I.seen !== stamp) { scene.remove(I.hold); live.delete(k); }
  if (FX) fxLast = FX.draw(f.fx, f.floor);   // (its liquids are drawn into their map first)
  if (MYC) mycLast = MYC.draw(f.myc || null, lastDraw / 1000);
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
function parts(key) {                // a cannon as it builds: whether its parts are drawn (not the whole), and where each part's middle is (board units: x, y, z up), for the tests
  const I = live.get(key), B = I && I.cannon; if (!B || !B.build) return null;
  I.hold.updateMatrixWorld(true);
  return { building: B.build.visible, whole: B.whole.visible, parts: B.parts.map((P, k) => { const w = _tw.setFromMatrixPosition(P.matrixWorld); return { name: CANNON_PARTS[k], x: w.x, y: w.z, z: w.y, lk: P.children[0].userData.lk }; }) };
}
const _tf = new Vector3();
function legs(key) {                 // a crawler's legs as last drawn (board units: x, y, z up): where each foot was asked to be, where its claw's
                                     // tip is, and whether it is on the floor; its fill (0-1, how brightly it glows), its abdomen's size (sac: 1 empty)
                                     // and its armour bands' middles (none on the Meshy model)
  const I = live.get(key), S0 = I && I.cs; if (!S0) return null;
  I.hold.updateMatrixWorld(true);
  const M = _m.copy(I.root.matrixWorld).multiply(RIG_UNIT), board = v => { _tf.copy(v).applyMatrix4(M); return [_tf.x, _tf.z, _tf.y]; };
  const fill = I.mats.find(q => q.m.userData.fill);
  return { feet: S0.foot.map(board), tips: S0.tips.map(board), down: S0.down.slice(), walking: S0.w, air: S0.air, fill: fill ? fill.m.userData.fill.value : null,
    yaw: S0.yaw, sac: S0.sac, bands: rigs.crawler.plates.map(P => { const b = I.bones[P.bone]; if (!b) return null; b.bone.updateMatrixWorld(true); _tf.setFromMatrixPosition(b.bone.matrixWorld); return [_tf.x, _tf.z, _tf.y]; }) };
}
function seen(key) {                  // a crawler as last drawn: where its middle and its jaws are, which way it faces (board units: x, y, z up), how it tips, how high the ground under it is
  const I = live.get(key), S0 = I && I.cs; if (!S0 || S0.fx == null) return null;
  const q = I.hold.position, f = _tf.set(0, 12, -66).applyQuaternion(I.hold.quaternion).multiplyScalar(S0.s).add(q);
  return { x: q.x, y: q.z, z: q.y, yaw: S0.yaw, pitch: S0.pit, roll: S0.rol, ground: S0.ground, up: S0.up, jaw: [f.x, f.z, f.y], speed: Math.hypot(S0.fxV || 0, S0.fyV || 0) };
}
// ---------------------------------------------------------------- a model on its own, for pictures of it (the 2D arena's sprite sheet and the
// Lab's picture of the crawler: tools/sprites/crawler-sprites.mjs). Drawn as in a match (its own surface and pose code) but alone, lit by the
// same fill and a sun from its upper left, on nothing. o: {m, pose (snapped), el: degrees above the floor the eye looks down from, az: degrees
// round it (0 from behind it, 180 from in front), px: [w, h], span: model units across the picture, at: the rig point [x, y, z] in its middle,
// part: 'body' (no abdomen), 'abd' (only the abdomen) or 'all', seam: how bright its acid glows (as a match's seam), fill: 0-1 (else from its
// swell)}. Returns the picture (a canvas) and a function: where a rig point lands on it (px).
let pScene = null, pCam = null, pSun = null;
const pInst = {}, _pz = new Matrix4().makeScale(1e-4, 1e-4, 1e-4), _pzm = new Matrix4();
function portrait(o) {
  if (!pScene) {
    pScene = new Scene(); pScene.environment = env; pScene.environmentIntensity = scene.environmentIntensity;
    pScene.add(new HemisphereLight(0xf2f7ff, 0x8a8078, 0.72));
    pSun = new SpotLight(0xfff6ea, 2.3, 0, 1, 0, 0); pScene.add(pSun, pSun.target);
    pCam = new OrthographicCamera(-1, 1, 1, -1, 1, 5000);
  }
  const I = pInst[o.m] || (pInst[o.m] = instance(o.m, false));
  if (I.hold.parent !== pScene) pScene.add(I.hold);
  I.cs = null;
  if (POSE[o.m]) POSE[o.m](I, Object.assign({ snap: true, time: 0 }, o.pose || {}), null);
  else if (I.made && I.made.pose && o.pose) I.made.pose(I, o.pose);   // (one made here: the Tree Wall)
  if (o.m === 'crawler' && o.part && o.part !== 'all') {   // the abdomen alone, or all but the abdomen (the 2D arena swells it itself)
    const abd = n => n === 'sac' || /^P\d$/.test(n);
    const ped = rigs.crawler.ped;      // (shrunk to nothing where it joins the body, so what it shares with the body goes there)
    for (const n of Object.keys(I.bones)) if (n !== 'root' && abd(n) !== (o.part === 'abd')) setBone(I.bones, n, aboutM(_pzm.copy(_pz), ped));
  }
  for (const q of I.mats) {
    if (q.m.userData.seam) q.m.userData.seam.value.setRGB(...SEAM[o.m] || SEAM.crawler, SRGBColorSpace).multiplyScalar(o.seam == null ? 0.55 : o.seam);
    if (q.m.userData.fill && o.fill != null) q.m.userData.fill.value = o.fill;
  }
  const el = (o.el == null ? 50 : o.el) * Math.PI / 180, az = (o.az || 0) * Math.PI / 180, at = o.at || [0, 0, 0];
  const rig = (x, y, z) => new Vector3(x, z, -y);   // a rig point in the model's own (three's) axes
  const T = rig(...at), d = rig(Math.sin(az) * Math.cos(el), -Math.cos(az) * Math.cos(el), Math.sin(el));
  const [w, h] = o.px, span = o.span || 160;
  pCam.left = -span / 2; pCam.right = span / 2; pCam.top = span * h / w / 2; pCam.bottom = -span * h / w / 2;
  pCam.position.copy(T).addScaledVector(d, 1500); pCam.up.set(0, 1, 0); pCam.lookAt(T); pCam.updateProjectionMatrix(); pCam.updateMatrixWorld();
  const right = new Vector3().setFromMatrixColumn(pCam.matrixWorld, 0);   // the sun: from the upper left of the picture, a little toward the eye
  pSun.position.copy(T).addScaledVector(right, -700).addScaledVector(new Vector3(0, 1, 0), 1100).addScaledVector(d, 350); pSun.target.position.copy(T);
  pSun.updateMatrixWorld(); pSun.target.updateMatrixWorld();
  const cv = R.domElement, size = [cv.width, cv.height], clear = R.getClearAlpha();
  R.setSize(w, h, false); R.setClearColor(0x000000, 0);
  I.hold.updateMatrixWorld(true);
  R.render(pScene, pCam);
  const out = document.createElement('canvas'); out.width = w; out.height = h; out.getContext('2d').drawImage(cv, 0, 0);
  R.setSize(size[0], size[1], false); R.setClearColor(0x000000, clear);
  const where = (x, y, z) => { const v = rig(x, y, z).project(pCam); return [(v.x + 1) / 2 * w, (1 - v.y) / 2 * h]; };
  return { cv: out, where };
}
function info() {
  return { ready, warmed, floorPic: !!(floor && floor.material.map), error: err && String(err), models: Object.keys(tpl), live: live.size, calls: R ? R.info.render.calls : 0, programs: R && R.info.programs ? R.info.programs.length : 0, tris: R ? R.info.render.triangles : 0,
    things: [...live.values()].map(I => I.name), fx: fxLast, fxHalf: FX ? FX.half : null, myc: mycLast, club: club.on ? club.spots.map(L => +L.intensity.toFixed(2)) : null, room: roomInfo() };   // (club: the stage lights' brightness, when they're on)
}

// the progression screen's glass cases (cases/index.mjs): a canvas and a renderer of their own, the same rubber and the same models as here
const RUBBER = () => rubber(new MeshStandardMaterial({ vertexColors: true, roughness: 0.34 })), CASES = casesStage({ b64, rubber: RUBBER });

const TIDE = tideSettings(() => ROOM);   // Quantum Tide's settings on this device (js/ui/tide.js, the developer's panel)
window.LFArena3D = { cases: CASES, homeCase: homeCaseStage({ b64, rubber: RUBBER }), tide: TIDE, kit: kitStage({ b64 }),   // (homeCase: the one that stands on Home, cases/home.mjs; kit: a case opening, kit.mjs)
  labPicture: backdrop, start, add, get warming() { return warming; }, roomReady, draw, nap, restore, get lostN() { return lostN; }, get whole() { return back; }, get lost() { return !!R && R.getContext().isContextLost(); }, project, info, size, tip, has, lightMask, parts, legs, seen, ground: (x, y) => GROUND.at(x, y), bits, portrait, treeInfo, rig: k => rigs[k] || null, cannonParts: CANNON_PARTS, figure, wear, fx: true, lab: LAB,
  room: { set: roomSet, show: roomShow, clear: roomClear, bake: roomBake, info: roomInfo, get on() { return roomOn; }, get built() { return !!(ROOM && ROOM.spec); }, get dbg() { return { ROOM, scene, hemi, sun, R, LIT }; } }, get ready() { return ready; }, get error() { return err; },
  get sunK() { return LIT.k.value; }, set sunK(k) { LIT.k.value = k; },   // how much the sunny patches brighten what's in them (0: not at all; the tests turn it off)
  set lite(on) { liteOn = !!on; }, get lite() { return !!(FIG && FIG.lite) && liteOn; },   // the matches' lighter robot (js/bot-lod.js): off only to test it
  set shadows(on) { if (sun) sun.castShadow = !!on; }, get shadows() { return !!(sun && sun.castShadow); },   // shadows: off only to test them
  set still(on) { SNAP.ok = !!on; }, get still() { return SNAP.ok; } };   // still: a modular room's still parts drawn once (off: drawn every frame, to compare)
