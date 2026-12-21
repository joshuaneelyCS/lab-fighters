// The arena editor (developers only: arena-editor/index.html, never in the app). Builds an arena from the same parts, the same
// room builder (room.mjs) and the same imported-asset code (assets.mjs) as a battle, so what it shows is what a battle draws, and
// checks every change with the game's own rules (js/arena-kit.js validate). Built into arena-editor/editor.js by
// tools/arena3d/build.mjs. Everything it makes is a plain arena config (JSON): saved here, exported to a file, or set as this
// device's home arena; later the same JSON is what a player's account keeps.
//
// The view: orbit round the room, or look through the battle camera exactly as the reference phone frames it (the HUD's bands
// shaded). Click a prop, decal or banner to select it; drag it (snapped to the grid and to the slots), turn it, size it, or set its
// numbers. A model or picture dropped on the page is checked and measured as tools/arena-kit/import.mjs would (the same code,
// glb.mjs), shown in a preview, and can be used in this editor at once (kept in this browser) or downloaded with its metadata to be
// imported for the game.
import {
  WebGLRenderer, Scene, PerspectiveCamera, HemisphereLight, SpotLight, PMREMGenerator, SRGBColorSpace, NeutralToneMapping, PCFShadowMap,
  Raycaster, Vector2, Vector3, Group, Mesh, LineSegments, LineLoop, BufferGeometry, Float32BufferAttribute, LineBasicMaterial, LineDashedMaterial,
  MeshBasicMaterial, PlaneGeometry, GridHelper, RingGeometry, Color, DataTexture, Sprite, SpriteMaterial, CanvasTexture, DoubleSide, Box3, EdgesGeometry, BoxGeometry
} from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { TransformControls } from 'three/examples/jsm/controls/TransformControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { makeRoom, applyLighting, EYE } from './room.mjs';
import { LIT, lit, RIG, aimCamera } from './look.mjs';
import { load as loadAsset } from './assets.mjs';
import { tideSettings } from './quantum-graffiti-void.mjs';
import { readGLB, stats as glbStats, problems as glbProblems, fitted, imageSize } from '../arena-kit/glb.mjs';

const K = window.LFArenaKit, CAM = window.LFCamera;
const W = K.WORLD.W, D2R = Math.PI / 180;
const $ = id => document.getElementById(id);
const el = (tag, attrs = {}, ...kids) => { const e = document.createElement(tag); for (const [k, v] of Object.entries(attrs)) { if (k === 'on') for (const [ev, f] of Object.entries(v)) e.addEventListener(ev, f); else if (k in e && k !== 'list') e[k] = v; else e.setAttribute(k, v); } for (const c of kids.flat()) if (c != null) e.append(c); return e; };
const clone = o => JSON.parse(JSON.stringify(o));
const round = (v, k = 1) => Math.round(v / k) * k;

// ---------------------------------------------------------------- this browser's own assets (imported here, not yet in the game's pack)
const DB = { db: null };
function idb() {
  if (DB.db) return Promise.resolve(DB.db);
  return new Promise((res, rej) => { const r = indexedDB.open('lf-arena-editor', 1); r.onupgradeneeded = () => r.result.createObjectStore('assets'); r.onsuccess = () => res(DB.db = r.result); r.onerror = () => rej(r.error); });
}
const tx = (mode, f) => idb().then(db => new Promise((res, rej) => { const t = db.transaction('assets', mode), s = t.objectStore('assets'), r = f(s); t.oncomplete = () => res(r && r.result); t.onerror = () => rej(t.error); }));
const localAll = () => idb().then(db => new Promise((res) => { const out = {}, r = db.transaction('assets').objectStore('assets').openCursor(); r.onsuccess = () => { const c = r.result; if (c) { out[c.key] = c.value; c.continue(); } else res(out); }; r.onerror = () => res(out); })).catch(() => ({}));
const localPut = a => tx('readwrite', s => s.put(a, a.id)).catch(() => null);
const localDel = id => tx('readwrite', s => s.delete(id)).catch(() => null);

const TIDE = tideSettings(() => room);   // Quantum Tide's settings on this device (tideUI)
const S = {
  cfg: null, v: null, spec: null, H: 0, Href: 0, mode: 'orbit', guides: true, grid: true, snapSlots: true, snapGrid: true, quality: K.quality(),
  pack: (window.LFArenaAssets && window.LFArenaAssets.assets) || {}, local: {}, sel: null, busy: null, again: false, imp: null, stats: null
};
const assets = () => Object.assign({}, S.pack, S.local);

// ---------------------------------------------------------------- the scene
let R, scene, orbitCam, battleCam, orbit, gizmo, room, hemi, sun, guides, grid, slotMarks, footprint, selBox, ghosts;
function build3d() {
  const cv = $('view3d');
  R = new WebGLRenderer({ canvas: cv, antialias: true, powerPreference: 'high-performance', preserveDrawingBuffer: true });
  R.setPixelRatio(Math.min(2, devicePixelRatio || 1)); R.outputColorSpace = SRGBColorSpace; R.toneMapping = NeutralToneMapping; R.toneMappingExposure = RIG.exposure;
  R.shadowMap.enabled = true; R.shadowMap.type = PCFShadowMap;
  scene = new Scene();
  scene.environment = new PMREMGenerator(R).fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = RIG.env;
  hemi = new HemisphereLight(RIG.hemi.sky, RIG.hemi.ground, RIG.hemi.k); scene.add(hemi);
  sun = new SpotLight(RIG.sun.col, RIG.sun.k, 0, 1.2, 0, 0); sun.castShadow = true; sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.camera.near = 100; sun.shadow.camera.far = 3000; sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.6; sun.shadow.radius = 2.5;
  scene.add(sun, sun.target);
  LIT.mask.value = new DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); LIT.mask.value.needsUpdate = true;
  room = makeRoom({ lit, env: () => scene.environment, fit: h => K.layoutFit(h), around: K.AROUND, cam: h => K.camFor(h), world: () => Object.assign({ animated: K.BUDGET.animated }, K.WORLD), tide: () => TIDE.own });
  scene.add(room.group);
  orbitCam = new PerspectiveCamera(38, 1, 5, 8000);
  battleCam = new PerspectiveCamera(30, 1, 5, 8000); battleCam.matrixAutoUpdate = false; battleCam.matrixWorldAutoUpdate = false;
  orbit = new OrbitControls(orbitCam, cv); orbit.enableDamping = true; orbit.maxPolarAngle = Math.PI * 0.495;
  gizmo = new TransformControls(orbitCam, cv); gizmo.setSize(0.8);
  gizmo.addEventListener('dragging-changed', e => { orbit.enabled = !e.value; if (!e.value) dropped(); });
  scene.add(gizmo.getHelper());
  guides = new Group(); guides.name = 'guides'; scene.add(guides);
  ghosts = new Group(); ghosts.name = 'ghosts'; scene.add(ghosts);   // props the checks refused, where they were put: red, to be dragged back out
  grid = new GridHelper(2000, 100, 0x5a6b85, 0x3a4658); grid.position.set(W / 2, 0.35, 0); grid.material.transparent = true; grid.material.opacity = 0.35; grid.material.depthWrite = false; scene.add(grid);
  selBox = new LineSegments(new EdgesGeometry(new BoxGeometry(1, 1, 1)), new LineBasicMaterial({ color: 0xffd34d, depthTest: false, transparent: true })); selBox.renderOrder = 20; selBox.visible = false; scene.add(selBox);
}

// board (x across, y toward your end, z up) to the scene (x, y up, z)
const toScene = (x, y, z = 0) => new Vector3(x, z, y);
function line(pts, col, o = {}) {
  const g = new BufferGeometry(); g.setAttribute('position', new Float32BufferAttribute(pts.flatMap(p => [p[0], p[2] || 0.6, p[1]]), 3));
  const m = o.dash ? new LineDashedMaterial({ color: col, dashSize: 8, gapSize: 6, depthTest: false, transparent: true }) : new LineBasicMaterial({ color: col, depthTest: !o.top, transparent: true });
  const l = new (o.loop ? LineLoop : LineSegments)(g, m); if (o.dash) l.computeLineDistances(); l.renderOrder = 10; return l;
}
function rect(x0, y0, x1, y1, col, o) { return line([[x0, y0], [x1, y0], [x1, y1], [x0, y1]], col, Object.assign({ loop: true }, o)); }
function label(text, col = '#ffffff') {
  const c = document.createElement('canvas'), g = c.getContext('2d'); c.width = 256; c.height = 64;
  g.font = 'bold 30px system-ui, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.lineWidth = 6; g.strokeStyle = 'rgba(0,0,0,.75)'; g.strokeText(text, 128, 32); g.fillStyle = col; g.fillText(text, 128, 32);
  const t = new CanvasTexture(c); t.colorSpace = SRGBColorSpace;
  const s = new Sprite(new SpriteMaterial({ map: t, depthTest: false, transparent: true })); s.scale.set(48, 12, 1); s.renderOrder = 12; return s;
}
function drawGuides() {
  for (const c of [...guides.children]) { guides.remove(c); c.traverse(x => { if (x.geometry) x.geometry.dispose(); if (x.material) { if (x.material.map) x.material.map.dispose(); x.material.dispose(); } }); }
  const H = S.H, k = K.WORLD.keepOut, Wd = K.WORLD;
  guides.add(rect(0, 0, W, H, 0x4dffb8, { top: true }), rect(-k, -k, W + k, H + k, 0x4dffb8, { dash: true }));
  // nothing taller than nearCap within 60 behind your end
  const cap = new Mesh(new BoxGeometry(W + 2 * Wd.curb.side + 120, Wd.nearCap, 60), new MeshBasicMaterial({ color: 0xff8a3d, transparent: true, opacity: 0.12, depthWrite: false, side: DoubleSide }));
  cap.position.copy(toScene(W / 2, H + 30, Wd.nearCap / 2)); guides.add(cap);
  const capL = label('max ' + Wd.nearCap + ' tall', '#ffb27a'); capL.position.copy(toScene(W / 2, H + 30, Wd.nearCap + 8)); guides.add(capL);
  for (const r of Wd.reserved) {
    const y0 = K.at({ at: [0, r.y[0]], from: r.from }, H)[1], y1 = K.at({ at: [0, r.y[1]], from: r.from }, H)[1];
    const q = new Mesh(new PlaneGeometry(r.x[1] - r.x[0], y1 - y0), new MeshBasicMaterial({ color: 0xb36bff, transparent: true, opacity: 0.22, depthWrite: false, side: DoubleSide }));
    q.rotation.x = -Math.PI / 2; q.position.copy(toScene((r.x[0] + r.x[1]) / 2, (y0 + y1) / 2, 0.7)); guides.add(q);
    const L = label(r.id, '#d9b3ff'); L.position.copy(toScene((r.x[0] + r.x[1]) / 2, (y0 + y1) / 2, 14)); guides.add(L);
  }
  // the slots
  slotMarks = [];
  for (const [id, s] of Object.entries(K.SLOTS)) {
    const p = K.at(s, H), ring = new Mesh(new RingGeometry(6, 8.5, 24), new MeshBasicMaterial({ color: s.banner ? 0xffd34d : 0x4dd2ff, transparent: true, opacity: 0.85, depthTest: false, side: DoubleSide }));
    ring.renderOrder = 11;
    if (s.banner) { ring.position.copy(toScene(p[0], p[1] + 2, p[2])); }
    else { ring.rotation.x = -Math.PI / 2; ring.position.copy(toScene(p[0], p[1], p[2] + 0.8)); }
    ring.userData.slot = id; guides.add(ring); slotMarks.push(ring);
    const L = label(id, s.banner ? '#ffe49a' : '#9fe6ff'); L.position.copy(toScene(p[0], p[1], p[2] + (s.banner ? 22 : 12))); L.scale.multiplyScalar(0.7); guides.add(L);
  }
  // what the battle camera sees of the floor on the reference phone
  const c = K.camFor(H);
  if (c) {
    const pts = [[0, 0], [c.cw, 0], [c.cw, c.ch], [0, c.ch]].map(([u, v]) => { const f = c.unproject(u, v); return [f.x, f.y, 0.9]; });
    footprint = line(pts, 0xffffff, { loop: true, dash: true }); guides.add(footprint);
  }
}

// ---------------------------------------------------------------- the config: every change goes through here
function ensureIds(cfg) {
  const used = new Set();
  for (const [list, p] of [[cfg.props, 'p'], [cfg.decals, 'd'], [cfg.banners, 'b']]) (list || []).forEach((it, i) => {
    let id = it.id && K.slug(it.id); if (!id || used.has(id)) { let n = i + 1; while (used.has(p + n)) n++; id = p + n; }
    it.id = id; used.add(id);
  });
  return cfg;
}
function expand(cfg) {                // a config with its theme's parts written out, so each can be edited
  const v = K.validate(cfg, { assets: assets() }), c = clone(v.config || K.validate(K.preset('lab')).config);
  const T = K.THEMES[c.theme];
  for (const k of ['props', 'decals', 'banners']) if (!Array.isArray(cfg[k])) c[k] = clone(T[k] || []);
  // keep items the checks refused (on the playfield...), so they can be moved back out rather than vanishing
  for (const k of ['props', 'decals', 'banners']) if (Array.isArray(cfg[k])) c[k] = clone(cfg[k]);
  return ensureIds(c);
}
function setCfg(cfg, o = {}) { S.cfg = expand(cfg); if (!o.keepSel) select(null); return rebuild(); }
function change(f) { f(S.cfg); return rebuild(); }

async function rebuild() {
  if (S.busy) { S.again = true; return S.busy; }
  S.busy = (async () => {
    do {
      S.again = false;
      const A = assets();
      S.v = K.validate(S.cfg, { assets: A });
      S.spec = K.resolve(S.cfg, { assets: A });
      try { S.stats = await room.set(S.spec, { W, H: S.H, quality: K.QUALITY[S.quality], assets: A }); }
      catch (e) { S.v.errors.push('building it failed: ' + (e && e.message || e)); }
      for (const e of room.errors) S.v.errors.push('asset: ' + e);
      lighting(); drawGhosts(A);
    } while (S.again);
    S.busy = null;
    reselect(); ui();
  })();
  return S.busy;
}
function lighting() {
  const L = S.spec.lighting;
  applyLighting({ hemi, sun, scene, renderer: R, LIT }, L, RIG);
  const p = L.key.pos, lamp = toScene(p[0], p[1] * S.H, p[2]);
  sun.position.copy(lamp); sun.target.position.copy(toScene(W / 2, S.H / 2, 0)); sun.angle = 1.2;
  sun.castShadow = K.QUALITY[S.quality].shadows;
  LIT.lamp.value.copy(lamp); LIT.board.value.set(W, S.H);
  scene.background = new Color(L.void || '#20242c');
}
function drawGhosts(A) {
  for (const g of [...ghosts.children]) { ghosts.remove(g); g.geometry.dispose(); }
  (S.cfg.props || []).forEach((p, i) => {
    if (!S.v.errors.some(e => e.startsWith(`props[${i}]`)) || !A[p.asset]) return;
    const q = p.slot ? Object.assign({ at: K.SLOTS[p.slot].at, from: K.SLOTS[p.slot].from, yaw: K.SLOTS[p.slot].face }, p) : p;
    if (!q.at) return;
    const b = K.propBox(q, A[p.asset], S.H), g = new BoxGeometry(b.x1 - b.x0, b.z1 - b.z0, b.y1 - b.y0); g.translate(0, (b.z1 - b.z0) / 2, 0);
    const m = new Mesh(g, ghostMat || (ghostMat = new MeshBasicMaterial({ color: 0xff4d4d, transparent: true, opacity: 0.35, depthWrite: false })));
    m.position.copy(toScene((b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2, b.z0)); m.userData.sel = { kind: 'prop', id: p.id }; m.name = 'ghost:' + p.asset;
    ghosts.add(m);
  });
}
let ghostMat = null;
function setH(H) { S.H = H; drawGuides(); room.resize(H); placeCams(); return rebuild(); }

// ---------------------------------------------------------------- selecting and moving
function objOf(sel) {
  if (!sel) return null;
  const m = room.made.find(x => x.kind === sel.kind && x.id === sel.id); if (m) return m.obj;
  return ghosts.children.find(g => g.userData.sel.kind === sel.kind && g.userData.sel.id === sel.id) || null;
}
function itemOf(sel) { if (!sel) return null; const L = S.cfg[sel.kind + 's'] || []; return L.find(x => x.id === sel.id) || null; }
function select(sel) {
  S.sel = sel && itemOf(sel) ? sel : null;
  reselect(); inspector(); lists();
}
function reselect() {
  const o = S.mode === 'orbit' ? objOf(S.sel) : null;
  if (o) {
    gizmo.attach(o);
    gizmo.setTranslationSnap(S.snapGrid ? 5 : null); gizmo.setRotationSnap(S.snapGrid ? 15 * D2R : null);
    if (S.sel.kind !== 'prop' && gizmo.mode === 'rotate') gizmo.setMode('translate');
    // along the floor for props and floor decals; along the wall (across and up) for banners and wall decals; turning: round the up axis only
    const wallish = S.sel.kind === 'banner' || (S.sel.kind === 'decal' && itemOf(S.sel).on === 'wall');
    if (gizmo.mode === 'rotate') { gizmo.showX = false; gizmo.showY = true; gizmo.showZ = false; }
    else { gizmo.showX = true; gizmo.showY = wallish; gizmo.showZ = !wallish; }
  } else gizmo.detach();
  const so = objOf(S.sel);
  if (so) { const b = new Box3().setFromObject(so); if (!b.isEmpty()) { b.getCenter(selBox.position); b.getSize(selBox.scale).addScalar(2); selBox.visible = true; } else selBox.visible = false; }
  else selBox.visible = false;
}
function pick(ev) {
  const cv = $('view3d'), r = cv.getBoundingClientRect(), p = new Vector2(((ev.clientX - r.left) / r.width) * 2 - 1, -((ev.clientY - r.top) / r.height) * 2 + 1);
  const ray = new Raycaster(); ray.setFromCamera(p, cam());
  const objs = room.made.map(m => m.obj).concat(ghosts.children);
  const hit = ray.intersectObjects(objs, true)[0];
  if (!hit) return null;
  if (hit.object.userData.sel) return Object.assign({}, hit.object.userData.sel);
  for (let o = hit.object; o; o = o.parent) { const m = room.made.find(x => x.obj === o); if (m) return { kind: m.kind, id: m.id }; }
  return null;
}
// the gizmo let go: the object's place becomes the item's placement (snapped to a slot near it)
function dropped() {
  const o = gizmo.object, it = itemOf(S.sel); if (!o || !it) return;
  if (gizmo.mode === 'rotate' && S.sel.kind === 'prop') return change(() => { it.yaw = round(-o.rotation.y / D2R, 1); });
  return placeAt(o.position.x, o.position.z, o.position.y);
}
function placeAt(x, y, z) {           // the selected item to there (board units), snapped to a slot near it
  const it = itemOf(S.sel); if (!it) return Promise.resolve();
  const H = S.H, kind = S.sel.kind;
  let snap = null;
  if (S.snapSlots && kind !== 'decal') {
    let best = 24;
    for (const [id, s] of Object.entries(K.SLOTS)) {
      if (!!s.banner !== (kind === 'banner')) continue;
      const p = K.at(s, H), d = Math.hypot(p[0] - x, p[1] - y, kind === 'banner' ? p[2] - z : 0);
      if (d < best) { best = d; snap = id; }
    }
  }
  return change(() => {
    if (snap) { it.slot = snap; delete it.at; delete it.from; if (it.slot !== S.sel.slotWas) delete it.yaw; }
    else {
      const from = kind === 'banner' || it.on === 'wall' ? 'far' : y > H / 2 ? 'near' : 'far';
      const zz = kind === 'decal' && it.on !== 'wall' ? 0 : z;
      const g = S.snapGrid ? 1 : 0.1, a = K.fromBoard(x, y, Math.max(0, zz), H, from); it.at = [round(a[0], g), round(a[1], g), round(a[2], 0.5)]; it.from = from; delete it.slot;
    }
  });
}

// ---------------------------------------------------------------- the cameras
function cam() { return S.mode === 'battle' ? battleCam : orbitCam; }
function placeCams() {
  orbit.target.set(W / 2, 0, S.H / 2 - 60);
  if (!placeCams.done) { orbitCam.position.set(W / 2 - 520, 620, S.H + 420); placeCams.done = true; }
  orbit.update();
  const c = K.camFor(S.H); if (c) { aimCamera(battleCam, c); battleCam.matrix.copy(battleCam.matrixWorld); battleCam.matrix.decompose(battleCam.position, battleCam.quaternion, battleCam.scale); }
}
function resize() {
  const box = $('viewbox'), w = box.clientWidth, h = box.clientHeight, cv = $('view3d');
  let cw = w, ch = h;
  if (S.mode === 'battle') { const a = K.WORLD.camera.phone[0] / K.WORLD.camera.phone[1]; if (w / h > a) cw = Math.floor(h * a); else ch = Math.floor(w / a); }
  R.setSize(cw, ch, false); cv.style.width = cw + 'px'; cv.style.height = ch + 'px';
  orbitCam.aspect = cw / ch; orbitCam.updateProjectionMatrix();
  const hud = $('hud'); hud.style.display = S.mode === 'battle' ? 'block' : 'none'; hud.style.width = cw + 'px'; hud.style.height = ch + 'px';
  const k = ch / K.WORLD.camera.phone[1], hb = K.WORLD.camera.hud || [38, 74];
  $('hudTop').style.height = (hb[0] * k) + 'px'; $('hudBot').style.height = (hb[1] * k) + 'px';
}
function setMode(m) {
  S.mode = m; orbit.enabled = m === 'orbit';
  resize(); reselect(); ui();
}

// ---------------------------------------------------------------- importing a model or picture
async function importFile(file) {
  const buf = new Uint8Array(await file.arrayBuffer());
  return importBytes(file.name, buf);
}
async function importBytes(name, buf) {
  const ext = (name.match(/\.[^.]+$/) || [''])[0].toLowerCase(), base = K.slug(name.replace(/\.[^.]+$/, '')) || 'asset';
  const I = { name, ext, buf, errors: [], warnings: [], meta: { format: K.ASSET_FORMAT, id: base, name: name.replace(/\.[^.]+$/, '').replace(/[-_]+/g, ' ') } };
  S.imp = I;
  if (ext === '.glb') {
    I.meta.kind = 'prop'; I.meta.fit = { axis: 'height', size: 40 };
    try {
      const g = readGLB(buf), bad = glbProblems(g.json);
      I.glb = g; I.raw = glbStats(g.json, g.bin);
      if (bad.length) I.errors.push(...bad);
      if (!I.raw.box) I.errors.push('could not find its size (no mesh bounds)');
    } catch (e) { I.errors.push(e.message); }
  } else if (['.png', '.webp', '.jpg', '.jpeg'].includes(ext)) {
    I.meta.kind = 'decal'; const wh = imageSize(buf);
    if (!wh) I.errors.push('could not read the picture\'s size: is it really a PNG, WebP or JPEG?');
    I.wh = wh;
  } else I.errors.push(`${ext || 'no extension'}: the arena takes .glb models and .png, .webp or .jpg pictures (a .gltf? export it as one .glb)`);
  await measureImport();
  return I;
}
const b64 = u8 => { let s = ''; for (let i = 0; i < u8.length; i += 0x8000) s += String.fromCharCode.apply(null, u8.subarray(i, i + 0x8000)); return btoa(s); };
const MIME = { '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg' };
async function measureImport() {
  const I = S.imp; if (!I) return;
  const m = I.meta, B = K.BUDGET.asset;
  I.check = { errors: I.errors.slice(), warnings: I.warnings.slice() };
  m.file = m.id + (I.ext === '.jpeg' ? '.jpg' : I.ext);
  if (m.kind === 'prop' && I.raw && I.raw.box) {
    const f = fitted(I.raw.box, m.rotate, m.fit);
    m.stats = { tris: I.raw.tris, verts: I.raw.verts, meshes: I.raw.meshes, materials: I.raw.materials, textures: I.raw.textures, clips: I.raw.animations, bones: I.raw.bones,
      bytes: I.buf.length, size: f.size, scale: +f.scale.toPrecision(5), native: f.native, extensions: I.raw.extensionsUsed };
    if (I.raw.bones > B.bones) I.check.errors.push(`${I.raw.bones} bones (at most ${B.bones})`);
  } else if (m.kind !== 'prop' && I.wh) {
    m.stats = { textures: [I.wh], bytes: I.buf.length };
    if (Math.max(...I.wh) > B.tex) I.check.errors.push(`${I.wh[0]}x${I.wh[1]} is over ${B.tex}x${B.tex}`);
    if (m.kind === 'banner' && !(m.w > 0)) { m.w = 100; m.h = +(100 * I.wh[1] / I.wh[0]).toFixed(1); }
    m.img = `data:${MIME[I.ext]};base64,${b64(I.buf)}`;
  }
  if (!m.kind) { impUI(); return; }   // (not a file the arena takes: that is all there is to say)
  const v = K.validateAsset(m);
  I.check.errors.push(...v.errors); I.check.warnings.push(...v.warnings);
  if (S.pack[m.id]) I.check.warnings.push(`the game's pack already has an asset "${m.id}": this one would replace it here`);
  impUI();
  if (m.kind === 'prop' && !I.check.errors.length) await preview();
}
let PR = null, PS = null, PC = null, previewT = null;
async function preview() {
  const I = S.imp, cv = $('impView');
  if (!PR) {
    PR = new WebGLRenderer({ canvas: cv, antialias: true, preserveDrawingBuffer: true }); PR.outputColorSpace = SRGBColorSpace; PR.toneMapping = NeutralToneMapping; PR.toneMappingExposure = RIG.exposure;
    PS = new Scene(); PS.background = new Color('#1b212b'); PS.environment = new PMREMGenerator(PR).fromScene(new RoomEnvironment(), 0.04).texture; PS.environmentIntensity = RIG.env;
    PS.add(new HemisphereLight(RIG.hemi.sky, RIG.hemi.ground, 1)); const s = new SpotLight(RIG.sun.col, 2.2, 0, 1, 0, 0); s.position.set(-200, 400, 300); PS.add(s);
    PC = new PerspectiveCamera(32, 1, 1, 5000);
  }
  PR.setSize(cv.clientWidth || 260, cv.clientHeight || 200, false);
  if (previewT) { PS.remove(previewT.root); previewT = null; }
  try {
    const T = await loadAsset(I.meta, I.buf, { tex: K.QUALITY.high.tex, shadows: false });
    previewT = T; PS.add(T.root);
    const g = new GridHelper(200, 20, 0x56657a, 0x323c4a); g.name = 'pg'; const old = PS.getObjectByName('pg'); if (old) PS.remove(old); PS.add(g);
    const [sx, sy, sz] = T.size, r = Math.max(sx, sy, sz);
    PC.position.set(r * 1.3, sy * 0.9 + r * 0.5, r * 1.9); PC.lookAt(0, sy * 0.45, 0); PC.aspect = (cv.clientWidth || 260) / (cv.clientHeight || 200); PC.updateProjectionMatrix();
    I.three = { tris: T.stats.tris, draws: T.stats.drawsMerged ? T.stats.drawsMerged.after : T.stats.meshes, size: T.size.map(v => +v.toFixed(1)) };
    PR.render(PS, PC);
  } catch (e) { I.check.errors.push(String(e && e.message || e)); }
  impUI();
}
async function keepImport(add) {
  const I = S.imp; if (!I || I.check.errors.length) return false;
  const a = Object.assign({}, I.meta);
  if (a.kind === 'prop') a.glb = b64(I.buf);
  S.local[a.id] = a; await localPut(a);
  if (add) await addItem(a.kind, a.id);
  else await rebuild();
  assetUI();
  return true;
}
function download(name, data, type) {
  const a = el('a', { href: URL.createObjectURL(new Blob([data], { type })), download: name }); document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
}
function cliFor(m) {                   // the command that imports it for the game
  const q = s => /^[\w.,:/-]+$/.test(s) ? s : JSON.stringify(s);
  const parts = ['node tools/arena-kit/import.mjs', q(m.file), '--id', m.id];
  if (m.name) parts.push('--name', q(m.name));
  if (m.kind !== 'prop') parts.push('--kind', m.kind); else parts.push('--fit', `${m.fit.axis}:${m.fit.size}`);
  if (m.rotate && m.rotate.some(Boolean)) parts.push('--rotate', m.rotate.join(','));
  if (m.pivot && m.pivot !== 'bottom-center') parts.push('--pivot', m.pivot);
  if (m.anim) parts.push('--anim', m.anim.clip ? 'clip:' + m.anim.clip : m.anim.type + (m.anim.speed ? ':' + m.anim.speed : ''));
  if (m.kind === 'banner') parts.push('--w', m.w, '--h', m.h);
  return parts.join(' ') + '\nnode tools/arena-kit/pack.mjs';
}

// ---------------------------------------------------------------- adding, duplicating, removing
function freeSlot(kind) {
  const taken = new Set((S.cfg[kind + 's'] || []).map(x => x.slot).filter(Boolean));
  return Object.keys(K.SLOTS).find(id => !!K.SLOTS[id].banner === (kind === 'banner') && !taken.has(id) && (kind !== 'prop' || !/^corner-n/.test(id)));
}
function addItem(kind, what) {
  let it;
  if (kind === 'prop') { const s = freeSlot('prop'); it = s ? { asset: what, slot: s } : { asset: what, at: [-60, 120, 0], from: 'far' }; }
  else if (kind === 'decal') it = { decal: what, on: 'deck', at: [-60, 60, 0], from: 'far', size: 60, rot: 0 };
  else { const s = freeSlot('banner'); it = s ? { banner: what, slot: s } : { banner: what, at: [W / 2, K.WORLD.wallY + 1, 60], from: 'far' }; }
  const L = S.cfg[kind + 's'] = S.cfg[kind + 's'] || [];
  L.push(it); ensureIds(S.cfg);
  S.sel = { kind, id: it.id };
  return rebuild().then(() => { inspector(); return it; });
}
function duplicateSel() {
  const it = itemOf(S.sel); if (!it) return;
  const c = clone(it); delete c.id;
  const p = c.slot ? K.at(K.SLOTS[c.slot], S.H) : K.at(c, S.H);
  delete c.slot; c.from = p[1] > S.H / 2 ? 'near' : 'far'; c.at = K.fromBoard(p[0] + 30, p[1] + (S.sel.kind === 'banner' ? 0 : 20), p[2], S.H, c.from);
  if (S.sel.kind === 'prop' && it.slot && c.yaw == null) c.yaw = K.SLOTS[it.slot].face;
  S.cfg[S.sel.kind + 's'].push(c); ensureIds(S.cfg); S.sel = { kind: S.sel.kind, id: c.id }; rebuild().then(inspector);
}
function removeSel() { if (!S.sel) return; const k = S.sel.kind + 's'; S.cfg[k] = S.cfg[k].filter(x => x.id !== S.sel.id); select(null); rebuild(); }

// ---------------------------------------------------------------- the panels
function options(sel, list, cur) { sel.replaceChildren(...list.map(([v, t]) => el('option', { value: v, textContent: t, selected: v === cur }))); }
const entries = table => Object.entries(table).map(([id, e]) => [id, e.name || id]);
function ui() {
  const c = S.cfg, A = assets();
  options($('theme'), Object.entries(K.THEMES).map(([id, t]) => [id, t.name]), c.theme);
  $('name').value = c.name;
  options($('floor'), entries(K.CATALOG.floors), c.floor);
  options($('markings'), entries(K.CATALOG.markings), c.markings);
  options($('deck'), entries(K.CATALOG.decks), c.deck);
  options($('curb'), entries(K.CATALOG.curbs), c.curb);
  options($('railing'), entries(K.CATALOG.railings), c.railing.style); options($('lights'), entries(K.CATALOG.lights), c.lights);
  options($('walls'), entries(K.CATALOG.walls), c.walls);
  options($('lighting'), entries(K.CATALOG.lighting), c.lighting.preset);
  options($('ambience'), entries(K.CATALOG.ambience), c.audio.ambience);
  $('lightK').value = c.lighting.k || 1; $('lightKv').textContent = (+(c.lighting.k || 1)).toFixed(2);
  for (const [id, v] of [['lightTint', c.lighting.tint]]) { $(id).value = v || '#ffffff'; $(id).dataset.set = v ? '1' : ''; $(id + 'X').disabled = !v; }
  options($('addProp'), Object.values(A).filter(a => a.kind === 'prop').map(a => [a.id, (a.name || a.id) + (S.pack[a.id] ? '' : ' (here only)')]));
  options($('addDecal'), [...entries(K.CATALOG.decals), ...Object.values(A).filter(a => a.kind === 'decal').map(a => [a.id, (a.name || a.id) + (S.pack[a.id] ? '' : ' (here only)')])]);
  options($('addBanner'), [...entries(K.CATALOG.banners), ...Object.values(A).filter(a => a.kind === 'banner').map(a => [a.id, (a.name || a.id) + (S.pack[a.id] ? '' : ' (here only)')])]);
  $('mOrbit').classList.toggle('on', S.mode === 'orbit'); $('mBattle').classList.toggle('on', S.mode === 'battle');
  $('len').min = K.WORLD.H_MIN; $('len').max = K.WORLD.H_MAX; $('len').value = S.H; $('lenV').textContent = Math.round(S.H) + (Math.abs(S.H - S.Href) < 0.5 ? ' (reference phone)' : '');
  options($('quality'), Object.keys(K.QUALITY).map(q => [q, q]), S.quality);
  for (const [id, k] of [['gGuides', 'guides'], ['gGrid', 'grid'], ['gSlots', 'snapSlots'], ['gSnap', 'snapGrid']]) $(id).checked = S[k];
  guides.visible = S.guides; grid.visible = S.grid && S.mode === 'orbit';
  status(); lists(); inspector(); library(); assetUI();
}
function status() {
  const v = S.v, st = S.stats || {}, B = K.BUDGET, sp = S.spec;
  const local = (S.cfg.props || []).filter(p => S.local[p.asset] && !S.pack[p.asset]).map(p => p.asset);
  const warn = v.warnings.slice(); if (local.length) warn.push(`only in this editor (not in the game's pack yet): ${[...new Set(local)].join(', ')}: import them with tools/arena-kit/import.mjs`);
  $('errs').replaceChildren(...v.errors.map(e => el('div', { className: 'err', textContent: e })), ...warn.map(w => el('div', { className: 'warn', textContent: w })));
  if (!v.errors.length && !warn.length) $('errs').append(el('div', { className: 'ok', textContent: 'Ready for a battle: no problems found.' }));
  const over = (n, m) => n > m ? ' over' : '';
  $('budget').innerHTML = `<span class="${over(sp.props.length, B.props)}">props ${sp.props.length}/${B.props}</span> <span class="${over(sp.decals.length, B.decals)}">decals ${sp.decals.length}/${B.decals}</span> <span class="${over(sp.banners.length, B.banners)}">banners ${sp.banners.length}/${B.banners}</span> <span class="${over(st.calls, B.calls)}">draws ${st.calls || 0}/${B.calls}</span> <span class="${over(st.tris, B.tris)}">tris ${(st.tris || 0).toLocaleString()}</span> <span>animated ${st.animated || 0}/${B.animated}</span>`;
}
function lists() {
  const bad = new Set(S.v ? S.v.errors.map(e => (e.match(/^(props|decals|banners)\[(\d+)\]/) || []).slice(1, 3).join(':')).filter(Boolean) : []);
  for (const kind of ['prop', 'decal', 'banner']) {
    const L = S.cfg[kind + 's'] || [];
    $(kind + 'List').replaceChildren(...L.map((it, i) => el('div', {
      className: 'item' + (S.sel && S.sel.kind === kind && S.sel.id === it.id ? ' sel' : '') + (bad.has(kind + 's:' + i) ? ' bad' : ''),
      textContent: `${it.asset || it.decal || it.banner}  ·  ${it.slot || (it.from + ' ' + it.at.slice(0, 2).map(v => Math.round(v)).join(', '))}`,
      on: { click: () => select({ kind, id: it.id }) }
    })));
  }
}
function field(label, input) { return el('label', { className: 'f' }, el('span', { textContent: label }), input); }
function num(v, step, f) { return el('input', { type: 'number', value: v, step, on: { change: e => f(+e.target.value) } }); }
// the ocean under an arena that floats (a deck with a tide): a slider for each of its settings. They stay on this device; Copy gives them as
// text, for that deck's tide in js/arena-kit.js
function tideUI() {
  if (!S.spec || !S.spec.deck.tide) return [];
  const v = TIDE.values, P = TIDE.PARAMS;
  return [el('h3', { textContent: 'Quantum Tide' }),
    ...Object.keys(P).filter(k => k !== 'palette').map(k => { const out = el('b', { textContent: ' ' + v[k] }), f = field(P[k].name, el('input', { type: 'range', min: P[k].v[1], max: P[k].v[2], step: P[k].v[3], value: v[k], on: { input: e => { out.textContent = ' ' + TIDE.set({ [k]: +e.target.value })[k]; } } })); f.firstChild.append(out); return f; }),
    el('div', { className: 'btns' }, ...v.palette.map((c, i) => el('input', { type: 'color', value: c, on: { input: e => { const p = TIDE.values.palette.slice(); p[i] = e.target.value; TIDE.set({ palette: p }); } } }))),
    el('div', { className: 'btns' }, el('button', { textContent: 'Reset', on: { click: () => { TIDE.reset(); inspector(); } } }), el('button', { textContent: 'Copy', on: { click: () => navigator.clipboard.writeText(JSON.stringify(TIDE.own)) } }))];
}
function inspector() {
  const box = $('insp'), it = itemOf(S.sel);
  if (!it) { box.replaceChildren(el('div', { className: 'hint', textContent: 'Click a prop, decal or banner in the view (or in a list) to select it.' }), ...tideUI()); return; }
  const kind = S.sel.kind, A = assets(), H = S.H, kids = [el('h3', { textContent: kind + ': ' + (it.asset || it.decal || it.banner) })];
  const slots = Object.entries(K.SLOTS).filter(([, s]) => !!s.banner === (kind === 'banner')).map(([id]) => [id, id]);
  if (kind !== 'decal') {
    const ss = el('select', { on: { change: e => change(() => { const v = e.target.value; if (v) { it.slot = v; delete it.at; delete it.from; delete it.yaw; } else { const p = K.at(K.SLOTS[it.slot], H); it.from = 'far'; it.at = K.fromBoard(p[0], p[1], p[2], H, 'far'); if (kind === 'prop') it.yaw = K.SLOTS[it.slot].face; delete it.slot; } }) } });
    options(ss, [['', 'free (x, y, z)'], ...slots], it.slot || ''); kids.push(field('slot', ss));
  }
  if (!it.slot) {
    const fs = el('select', { on: { change: e => change(() => { const p = K.at(it, H); it.from = e.target.value; it.at = K.fromBoard(p[0], p[1], p[2], H, it.from); }) } });
    options(fs, [['far', 'from the far end'], ['near', 'from your end'], ['mid', 'from the middle']], it.from || 'far'); kids.push(field('measured', fs));
    kids.push(el('div', { className: 'row3' }, field('x', num(it.at[0], 1, v => change(() => { it.at[0] = v; }))), field('y', num(it.at[1], 1, v => change(() => { it.at[1] = v; }))), field('z', num(it.at[2] || 0, 0.5, v => change(() => { it.at[2] = v; })))));
  }
  if (kind === 'prop') {
    const as = el('select', { on: { change: e => change(() => { it.asset = e.target.value; }) } }); options(as, Object.values(A).filter(a => a.kind === 'prop').map(a => [a.id, a.name || a.id]), it.asset); kids.push(field('model', as));
    const face = it.yaw != null ? it.yaw : it.slot ? K.SLOTS[it.slot].face : 0;
    kids.push(field('turn °', num(face, 15, v => change(() => { it.yaw = v; }))), field('scale', num(it.scale || 1, 0.05, v => change(() => { it.scale = v; }))));
    if (A[it.asset] && A[it.asset].anim) kids.push(field('animated', el('input', { type: 'checkbox', checked: it.anim !== false, on: { change: e => change(() => { if (e.target.checked) delete it.anim; else it.anim = false; }) } })));
  } else if (kind === 'decal') {
    const ds = el('select', { on: { change: e => change(() => { it.decal = e.target.value; }) } }); options(ds, [...entries(K.CATALOG.decals), ...Object.values(A).filter(a => a.kind === 'decal').map(a => [a.id, a.name || a.id])], it.decal); kids.push(field('picture', ds));
    const os = el('select', { on: { change: e => change(() => { it.on = e.target.value; if (it.on === 'wall' && it.at) { it.at[1] = K.WORLD.wallY + 0.5; it.at[2] = it.at[2] || 60; it.from = 'far'; } else if (it.at) it.at[2] = 0; }) } });
    options(os, [['floor', 'playfield floor'], ['deck', 'deck'], ['wall', 'back wall']], it.on || 'floor'); kids.push(field('on', os));
    kids.push(field('size', num(it.size || 60, 5, v => change(() => { it.size = v; }))), field('turn °', num(it.rot || 0, 15, v => change(() => { it.rot = v; }))), field('opacity', num(it.opacity == null ? 0.85 : it.opacity, 0.05, v => change(() => { it.opacity = v; }))));
  } else {
    const bs = el('select', { on: { change: e => change(() => { it.banner = e.target.value; }) } }); options(bs, [...entries(K.CATALOG.banners), ...Object.values(A).filter(a => a.kind === 'banner').map(a => [a.id, a.name || a.id])], it.banner); kids.push(field('sign', bs));
    kids.push(field('scale', num(it.scale || 1, 0.1, v => change(() => { it.scale = v; }))));
  }
  kids.push(el('div', { className: 'btns' },
    el('button', { textContent: 'Duplicate', on: { click: duplicateSel } }),
    kind === 'prop' && !it.slot ? el('button', { textContent: 'To the floor', on: { click: () => change(() => { it.at[2] = 0; }) } }) : null,
    el('button', { className: 'danger', textContent: 'Delete', on: { click: removeSel } })));
  if (kind === 'prop' && S.mode === 'orbit') kids.push(el('div', { className: 'btns' },
    el('button', { textContent: 'Move (W)', className: gizmo.mode === 'translate' ? 'on' : '', on: { click: () => { gizmo.setMode('translate'); reselect(); inspector(); } } }),
    el('button', { textContent: 'Turn (E)', className: gizmo.mode === 'rotate' ? 'on' : '', on: { click: () => { gizmo.setMode('rotate'); reselect(); inspector(); } } })));
  box.replaceChildren(...kids);
}
function library() {
  const L = K.library();
  $('lib').replaceChildren(...(L.length ? L.map(c => el('div', { className: 'item' + (c.id === S.cfg.id ? ' sel' : ''), textContent: c.name + '  ·  ' + c.theme, on: { click: () => setCfg(c) } })) : [el('div', { className: 'hint', textContent: 'Nothing saved yet.' })]));
  const home = K.home();
  $('homeNow').textContent = `This device's home arena: ${home.name}${K.enabled() ? '' : ' (the modular arena is off in the game: turn it on in DEV, or open the game with ?arena=modular)'}`;
}
function assetUI() {
  const L = Object.values(S.local);
  $('localList').replaceChildren(...(L.length ? L.map(a => el('div', { className: 'item' }, el('span', { textContent: `${a.name || a.id} (${a.kind})` }),
    el('button', { className: 'mini', textContent: '.json', on: { click: () => { const m = Object.assign({}, a); delete m.glb; delete m.img; download(a.id + '.json', JSON.stringify(m, null, 2), 'application/json'); } } }),
    el('button', { className: 'mini danger', textContent: '×', on: { click: async () => { delete S.local[a.id]; await localDel(a.id); rebuild(); } } }))) : [el('div', { className: 'hint', textContent: 'Drop a .glb, .png, .webp or .jpg on the page, or pick one above.' })]));
}
function impUI() {
  const I = S.imp, box = $('imp');
  if (!I) { box.hidden = true; return; }
  box.hidden = false;
  const m = I.meta, kids = [el('h3', { textContent: 'Import: ' + I.name })];
  const re = f => () => { f(); measureImport(); };
  kids.push(field('id', el('input', { value: m.id, on: { change: e => { m.id = K.slug(e.target.value); measureImport(); } } })), field('name', el('input', { value: m.name || '', on: { change: e => { m.name = e.target.value; measureImport(); } } })));
  if (m.kind === 'prop') {
    const ax = el('select', { on: { change: e => re(() => { m.fit.axis = e.target.value; })() } }); options(ax, [['height', 'height'], ['width', 'width'], ['depth', 'depth'], ['max', 'longest side']], m.fit.axis);
    kids.push(el('div', { className: 'row3' }, field('fit', ax), field('to (cm)', num(m.fit.size, 1, v => re(() => { m.fit.size = v; })()))));
    const r = m.rotate || [0, 0, 0];
    kids.push(el('div', { className: 'row3' }, ...[0, 1, 2].map(i => field('turn ' + 'xyz'[i], num(r[i], 90, v => re(() => { const q = (m.rotate || [0, 0, 0]).slice(); q[i] = v; m.rotate = q.some(Boolean) ? q : undefined; if (!m.rotate) delete m.rotate; })())))));
    const pv = el('select', { on: { change: e => re(() => { if (e.target.value === 'bottom-center') delete m.pivot; else m.pivot = e.target.value; })() } }); options(pv, [['bottom-center', 'middle of its foot'], ['center', 'its middle'], ['origin', 'as made']], m.pivot || 'bottom-center'); kids.push(field('pivot', pv));
    const clips = (I.raw && I.raw.animations) || [];
    const an = el('select', { on: { change: e => re(() => { const v = e.target.value; if (!v) delete m.anim; else if (v.startsWith('clip:')) m.anim = { clip: v.slice(5) }; else m.anim = { type: v, speed: v === 'spin' ? 0.6 : 1 }; })() } });
    options(an, [['', 'still'], ...clips.map(c => ['clip:' + c, 'play ' + c]), ['spin', 'spin'], ['bob', 'bob'], ['pulse', 'pulse its glow'], ['blink', 'blink its glow']], m.anim ? (m.anim.clip ? 'clip:' + m.anim.clip : m.anim.type) : ''); kids.push(field('animation', an));
  } else {
    const kd = el('select', { on: { change: e => re(() => { m.kind = e.target.value; delete m.w; delete m.h; })() } }); options(kd, [['decal', 'decal (floor, deck or wall)'], ['banner', 'banner (a sign)']], m.kind); kids.push(field('kind', kd));
  }
  const s = m.stats;
  if (s) kids.push(el('div', { className: 'stats', textContent: m.kind === 'prop'
    ? `${s.tris.toLocaleString()} triangles · ${s.materials} materials · ${(s.bytes / 1024).toFixed(0)} KB · textures ${s.textures.map(t => t.join('×')).join(' ') || 'none'} · in the arena ${s.size.map(v => v.toFixed(1)).join(' × ')} cm (w × h × d)${s.clips.length ? ' · animations ' + s.clips.join(', ') : ''}${I.three ? ` · ${I.three.draws} draws once merged` : ''}`
    : `${s.textures[0].join('×')} picture · ${(s.bytes / 1024).toFixed(0)} KB${m.kind === 'banner' ? ` · ${m.w} × ${m.h} cm` : ''}` }));
  kids.push(el('div', {}, ...I.check.errors.map(e => el('div', { className: 'err', textContent: e })), ...I.check.warnings.map(w => el('div', { className: 'warn', textContent: w }))));
  const ok = !I.check.errors.length;
  kids.push(el('div', { className: 'btns' },
    el('button', { textContent: 'Use here', disabled: !ok, on: { click: () => keepImport(true) } }),
    el('button', { textContent: 'Download .json', disabled: !ok, on: { click: () => { const mm = Object.assign({}, m); delete mm.img; download(m.id + '.json', JSON.stringify(mm, null, 2), 'application/json'); } } }),
    el('button', { textContent: 'Download file', disabled: !ok, on: { click: () => download(m.file, I.buf, m.kind === 'prop' ? 'model/gltf-binary' : MIME[I.ext]) } }),
    el('button', { textContent: 'Close', on: { click: () => { S.imp = null; impUI(); } } })));
  if (ok) kids.push(el('pre', { className: 'cli', textContent: 'For the game, save the file into a folder and run:\n' + cliFor(m) }));
  $('impForm').replaceChildren(...kids);
  $('impView').hidden = m.kind !== 'prop';
}

function wire() {
  const set = (id, f) => $(id).addEventListener('change', e => change(c => f(c, e.target.value, e.target)));
  set('theme', (c, v) => { c.theme = v; });
  $('resetTheme').onclick = () => setCfg(Object.assign(K.preset(S.cfg.theme), { name: S.cfg.name, id: S.cfg.id }));
  set('name', (c, v) => { c.name = v; });
  for (const k of ['floor', 'markings', 'deck', 'curb', 'walls', 'lights']) set(k, (c, v) => { c[k] = v; });
  set('railing', (c, v) => { c.railing.style = v; });
  set('lighting', (c, v) => { c.lighting.preset = v; });
  set('ambience', (c, v) => { c.audio.ambience = v; });
  $('lightK').addEventListener('input', e => { $('lightKv').textContent = (+e.target.value).toFixed(2); });
  set('lightK', (c, v) => { c.lighting.k = +v; if (Math.abs(c.lighting.k - 1) < 0.001) delete c.lighting.k; });
  for (const [id, path] of [['lightTint', ['lighting', 'tint']]]) {
    set(id, (c, v) => { c[path[0]][path[1]] = v; });
    $(id + 'X').onclick = () => change(c => { delete c[path[0]][path[1]]; });
  }
  $('mOrbit').onclick = () => setMode('orbit'); $('mBattle').onclick = () => setMode('battle');
  $('len').addEventListener('input', e => { $('lenV').textContent = Math.round(+e.target.value); });
  $('len').addEventListener('change', e => setH(+e.target.value));
  $('lenRef').onclick = () => setH(S.Href);
  $('quality').onchange = e => { S.quality = e.target.value; rebuild(); };
  for (const [id, k] of [['gGuides', 'guides'], ['gGrid', 'grid'], ['gSlots', 'snapSlots'], ['gSnap', 'snapGrid']]) $(id).onchange = e => { S[k] = e.target.checked; ui(); reselect(); };
  $('addPropB').onclick = () => $('addProp').value && addItem('prop', $('addProp').value);
  $('addDecalB').onclick = () => addItem('decal', $('addDecal').value);
  $('addBannerB').onclick = () => addItem('banner', $('addBanner').value);
  $('save').onclick = () => { const v = K.save(S.cfg); msg(v.config ? `Saved "${v.config.name}".` : 'Not saved: ' + v.errors.join('; ')); library(); };
  $('saveCopy').onclick = () => { const c = K.duplicate(K.validate(S.cfg).config, S.cfg.name + ' copy'); K.save(c); setCfg(Object.assign(c, { props: S.cfg.props, decals: S.cfg.decals, banners: S.cfg.banners })); msg(`Saved a copy: "${c.name}".`); };
  $('del').onclick = () => { K.remove(S.cfg.id); msg(`Removed "${S.cfg.name}" from the saved arenas.`); library(); };
  $('export').onclick = () => { const c = K.validate(S.cfg, { assets: assets() }).config; download((c.id || 'arena') + '.arena.json', JSON.stringify(c, null, 2), 'application/json'); };
  $('importCfg').onchange = async e => { const f = e.target.files[0]; if (!f) return; try { const c = JSON.parse(await f.text()); const v = K.validate(c, { assets: assets() }); await setCfg(c); msg(v.errors.length ? `Loaded with ${v.errors.length} problem(s): see below.` : `Loaded "${v.config.name}".`); } catch (err) { msg('Not an arena file: ' + err.message); } e.target.value = ''; };
  $('home').onclick = () => { const v = K.validate(S.cfg, { assets: S.pack }); if (!v.ok) { msg('Not set: fix the problems first (models only in this editor count as problems for the game).'); return; } K.setHome(S.cfg); K.setEnabled(true); msg(`"${v.config.name}" is this device's home arena; the game uses it for practice and Sandbox.`); library(); };
  $('assetFile').onchange = e => { const f = e.target.files[0]; if (f) importFile(f); e.target.value = ''; };
  const vb = document.body;
  vb.addEventListener('dragover', e => { e.preventDefault(); vb.classList.add('drop'); });
  vb.addEventListener('dragleave', e => { if (e.target === vb) vb.classList.remove('drop'); });
  vb.addEventListener('drop', e => { e.preventDefault(); vb.classList.remove('drop'); const f = e.dataTransfer.files[0]; if (f) importFile(f); });
  const cv = $('view3d'); let down = null;
  cv.addEventListener('pointerdown', e => { down = [e.clientX, e.clientY]; });
  cv.addEventListener('pointerup', e => { if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 4 || gizmo.dragging) return; const s = pick(e); if (s && S.sel && s.kind === S.sel.kind && s.id === S.sel.id) return; select(s); if (s) S.sel.slotWas = (itemOf(s) || {}).slot; });
  addEventListener('keydown', e => {
    if (/INPUT|SELECT|TEXTAREA/.test(document.activeElement.tagName)) return;
    if (e.key === 'w') { gizmo.setMode('translate'); reselect(); inspector(); }
    else if (e.key === 'e' && S.sel && S.sel.kind === 'prop') { gizmo.setMode('rotate'); reselect(); inspector(); }
    else if ((e.key === 'Delete' || e.key === 'Backspace') && S.sel) removeSel();
    else if (e.key === 'd' && S.sel) duplicateSel();
    else if (e.key === 'Escape') select(null);
  });
  addEventListener('resize', resize);
}
function msg(t) { $('msg').textContent = t; clearTimeout(msg.t); msg.t = setTimeout(() => { $('msg').textContent = ''; }, 6000); }

// ---------------------------------------------------------------- running
let last = performance.now(), t0 = last;
function frame(now) {
  const dt = Math.min(0.1, (now - last) / 1000); last = now;
  if (S.mode === 'orbit') orbit.update();
  room.update((now - t0) / 1000, dt, R.domElement.height / 2, cam(), S.mode === 'battle');
  if (selBox.visible && gizmo.object) { const b = new Box3().setFromObject(gizmo.object); if (!b.isEmpty()) { b.getCenter(selBox.position); b.getSize(selBox.scale).addScalar(2); } }
  EYE.value.setFromMatrixPosition(cam().matrixWorld);   // (the floor's shine)
  R.render(scene, cam());
  requestAnimationFrame(frame);
}
async function start() {
  build3d();
  const c = K.WORLD.camera;
  S.Href = CAM.fitLen(W, c.phone[0], c.phone[1], { far: c.far, fill: c.fill, top: c.top, pad: c.pad, deg: c.deg, dist: c.dist }, K.WORLD.H_MIN, K.WORLD.H_MAX);
  S.H = S.Href;
  S.local = await localAll();
  wire(); drawGuides(); placeCams(); resize();
  const q = new URLSearchParams(location.search), first = q.get('theme') ? K.preset(q.get('theme')) : K.home();
  if (q.get('battle') != null) S.mode = 'battle';
  await setCfg(first);
  setMode(S.mode);
  requestAnimationFrame(frame);
  window.LFEditor.ready = true;
}
// for the headless test (tests/arena-editor.test.mjs) and the console
window.LFEditor = {
  ready: false, S, get cfg() { return S.cfg; }, get validation() { return S.v; }, get stats() { return S.stats; }, get room() { return room; },
  setCfg, change: f => change(f), addItem, select, setMode, setH, importBytes, keepImport, rebuild, dropped,
  moveSel(x, y, z) { const o = objOf(S.sel); return placeAt(x, y, z == null ? (o ? o.position.y : 0) : z); },
  config: () => K.validate(S.cfg, { assets: assets() }).config, pick: (sx, sy) => pick({ clientX: sx, clientY: sy }),
  look(eye, at) { orbitCam.position.set(eye[0], eye[2], eye[1]); orbit.target.set(at[0], at[2], at[1]); orbit.update(); },   // board coordinates
  shot: () => { EYE.value.setFromMatrixPosition(cam().matrixWorld); R.render(scene, cam()); return R.domElement.toDataURL('image/png'); }
};
start().catch(e => { console.error('[editor]', e); $('errs').textContent = 'The editor failed to start: ' + (e && e.message || e); });
