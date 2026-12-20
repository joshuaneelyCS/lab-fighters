// Imported arena assets at run time: a GLB (from Meshy, Blender or anything that writes glTF) made ready to stand in an arena.
// Shared by the battle renderer (room.mjs) and the arena editor, so a model looks the same in both.
//
// A model is made to fit by its metadata (js/arena-kit.js validateAsset; ARENA_ASSET_GUIDE.md), never by hand:
//   rotate  [x, y, z] degrees, applied first (a model made lying down, or facing the wrong way)
//   fit     {axis: height | width | depth | max, size}: scaled so that its extent along axis is size board units (1 unit = 1 cm)
//   pivot   bottom-center (default: the middle of its foot at its origin), center, or origin (as made)
//   ground  true (default): its lowest point on the floor
//   offset  [x, y, z] board units (across, up, front to back), after all that
//   anim    {clip, loop, speed} plays one of its own animations; {type: spin | bob | pulse | blink, node, axis, speed, amp} moves
//           a part of it (node: the name of the part; all of it if none)
// Its materials are kept (glTF's metallic-roughness: base colour, metal/rough, normal, emissive, occlusion, alpha), made to cast and
// catch shadows, their textures shrunk to the quality's size if they are bigger, and lit by the window like everything else.
// Its parts that don't move are merged (merge below): one draw for each material, and one for all its plain colours that share a
// finish, so a model made of many coloured parts costs a phone a few draws, not one for every part.
import { Group, Box3, Vector3, Euler, Quaternion, AnimationMixer, LoopRepeat, LoopOnce, SRGBColorSpace, CanvasTexture, Mesh, Matrix4,
  BufferGeometry, BufferAttribute } from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { clone as cloneSkinned } from 'three/examples/jsm/utils/SkeletonUtils.js';
import { picsStay, painted } from './lost.mjs';

const D2R = Math.PI / 180;
export function b64buf(s) {           // base64 (or a data: URL) to an ArrayBuffer
  const b = atob(String(s).replace(/^data:[^,]*,/, '')), u = new Uint8Array(b.length);
  for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
  return u.buffer;
}
let loader = null;
function gltfLoader() {
  if (!loader) { loader = picsStay(new GLTFLoader()); loader.setMeshoptDecoder(MeshoptDecoder); }   // (meshopt-compressed models load too; Draco and KTX2 need decoders the game doesn't carry)
  return loader;
}
export class AssetError extends Error {}

// A model's measurements: triangles, vertices, draws, materials, textures and their sizes, bones, animations
export function inspect(root, clips = []) {
  const mats = new Set(), texs = new Map();
  let tris = 0, verts = 0, meshes = 0, skinned = false, bones = 0;
  root.traverse(o => {
    if (o.isBone) bones++;
    if (!o.isMesh) return;
    meshes++; if (o.isSkinnedMesh) skinned = true;
    const g = o.geometry, n = g.index ? g.index.count : g.attributes.position ? g.attributes.position.count : 0;
    tris += Math.floor(n / 3); verts += g.attributes.position ? g.attributes.position.count : 0;
    for (const m of [].concat(o.material)) {
      if (!m) continue; mats.add(m);
      for (const k of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'aoMap', 'alphaMap']) {
        const t = m[k], im = t && t.image;
        if (im && !texs.has(t)) texs.set(t, [im.width || 0, im.height || 0]);
      }
    }
  });
  return { tris, verts, meshes, materials: mats.size, textures: [...texs.values()], skinned, bones, clips: clips.map(c => c.name) };
}

// The box round a model as it is now (its skinned parts in their resting pose)
function boxOf(root) {
  root.updateMatrixWorld(true);
  const box = new Box3(), b = new Box3();
  root.traverse(o => {
    if (!o.isMesh || !o.geometry.attributes.position) return;
    if (!o.geometry.boundingBox) o.geometry.computeBoundingBox();
    b.copy(o.geometry.boundingBox).applyMatrix4(o.matrixWorld);
    box.union(b);
  });
  return box;
}

// ---------------------------------------------------------------- merging what doesn't move
// The meshes under root (not skinned, not instanced, not moved by an animation, not refused by o.skip) become one mesh for each
// material. With o.colors, plain materials (no pictures) that differ only in colour become one material with the colours carried
// on the vertices instead. Pieces keep where they were (their transforms baked in). Returns {before, after} draws. The merged
// geometries are passed to o.keep (to be let go with the room); o.drop gets the originals no longer drawn.
const MAPS = ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'aoMap', 'alphaMap', 'bumpMap', 'lightMap', 'displacementMap', 'clearcoatMap',
  'clearcoatNormalMap', 'clearcoatRoughnessMap', 'transmissionMap', 'thicknessMap', 'sheenColorMap', 'sheenRoughnessMap', 'specularIntensityMap',
  'specularColorMap', 'iridescenceMap', 'iridescenceThicknessMap', 'anisotropyMap', 'envMap'];
const q2 = v => (v == null ? '' : Math.round(v * 20) / 20);
function finish(m) {                  // what a material looks like apart from its colour (two that match can share one, colours on the vertices)
  if (!m || !m.isMeshStandardMaterial || MAPS.some(k => m[k]) || m.userData.lfOwn) return null;
  return [m.type, q2(m.roughness), q2(m.metalness), m.emissive ? m.emissive.getHexString() : '', q2(m.emissiveIntensity), m.transparent ? q2(m.opacity) : 1, m.side,
    m.alphaTest, m.depthWrite, m.flatShading, q2(m.transmission), q2(m.clearcoat), q2(m.iridescence), q2(m.sheen), q2(m.ior), q2(m.thickness)].join('|');
}
function slice(g, start, count, M, flip) {    // part of a geometry as plain triangles, moved by M
  const idx = g.index, out = new BufferGeometry();
  for (const name of ['position', 'normal', 'uv', 'color']) {
    const a = g.attributes[name]; if (!a) continue;
    const n = name === 'color' ? 3 : a.itemSize, arr = new Float32Array(count * n);
    for (let i = 0; i < count; i++) {
      const r = i % 3, j = start + i + (flip ? (r === 1 ? 1 : r === 2 ? -1 : 0) : 0), v = idx ? idx.getX(j) : j;
      arr[i * n] = a.getX(v); if (n > 1) arr[i * n + 1] = a.getY(v); if (n > 2) arr[i * n + 2] = a.getZ(v);
    }
    out.setAttribute(name, new BufferAttribute(arr, n));
  }
  out.applyMatrix4(M);
  return out;
}
export function merge(root, o = {}) {
  root.updateMatrixWorld(true);
  const inv = new Matrix4().copy(root.matrixWorld).invert(), moving = new Set(o.moving || []);
  const moved = x => { for (let p = x; p && p !== root; p = p.parent) if (moving.has(p.name) || moving.has(p.uuid)) return true; return false; };
  const list = [];
  root.traverse(x => { if (x.isMesh && !x.isSkinnedMesh && !x.isInstancedMesh && !x.morphTargetInfluences && x.geometry && x.geometry.attributes.position && !(o.skip && o.skip(x)) && !moved(x)) list.push(x); });
  const buckets = new Map();
  let before = 0;
  for (const x of list) {
    const g = x.geometry, mats = [].concat(x.material), M = new Matrix4().multiplyMatrices(inv, x.matrixWorld), flip = M.determinant() < 0;
    const groups = Array.isArray(x.material) && g.groups.length ? g.groups : [{ start: 0, count: g.index ? g.index.count : g.attributes.position.count, materialIndex: 0 }];
    before += groups.length;
    for (const gr of groups) {
      const m = mats[gr.materialIndex]; if (!m) continue;
      const f = o.colors ? finish(m) : null, key = (f ? 'c:' + f : 'm:' + m.uuid) + '|' + x.castShadow + '|' + x.receiveShadow + '|' + x.renderOrder + '|' + x.visible;
      if (!buckets.has(key)) buckets.set(key, { pieces: [], mats: new Set(), src: new Set(), colors: !!f, mesh: x, m });
      const b = buckets.get(key);
      b.pieces.push({ x, gr, M, flip, m }); b.mats.add(m); b.src.add(x);
    }
  }
  let after = 0;
  const gone = new Set();
  for (const b of buckets.values()) {
    // one piece of one single-material mesh: left as it is
    if (b.pieces.length === 1 && !Array.isArray(b.pieces[0].x.material) && b.mats.size === 1) { after++; continue; }
    const geos = b.pieces.map(p => {
      const s = slice(p.x.geometry, Math.min(p.gr.start, Infinity), Math.min(p.gr.count, (p.x.geometry.index ? p.x.geometry.index.count : p.x.geometry.attributes.position.count) - p.gr.start), p.M, p.flip);
      const n = s.attributes.position.count;
      if (!s.attributes.normal) s.computeVertexNormals();
      if (!s.attributes.uv) s.setAttribute('uv', new BufferAttribute(new Float32Array(n * 2), 2));
      if (b.colors) {               // its colour onto its vertices (times any colours it had)
        const c = s.attributes.color ? s.attributes.color.array : new Float32Array(n * 3).fill(1), k = p.m.color;
        for (let i = 0; i < n; i++) { c[i * 3] *= k.r; c[i * 3 + 1] *= k.g; c[i * 3 + 2] *= k.b; }
        s.setAttribute('color', new BufferAttribute(c, 3));
      } else if (s.attributes.color && !b.m.vertexColors) s.deleteAttribute('color');
      return s;
    });
    const want = new Set(geos.flatMap(g => Object.keys(g.attributes)));
    for (const g of geos) for (const k of want) if (!g.attributes[k]) g.setAttribute(k, new BufferAttribute(new Float32Array(g.attributes.position.count * (k === 'uv' ? 2 : 3)).fill(k === 'color' ? 1 : 0), k === 'uv' ? 2 : 3));
    const geo = mergeGeometries(geos, false);
    for (const g of geos) g.dispose();
    if (!geo) { after += b.pieces.length; continue; }
    let mat = b.m;
    if (b.colors) { mat = b.m.clone(); mat.color.setRGB(1, 1, 1); mat.vertexColors = true; mat.name = 'merged:' + [...b.mats].map(m => m.name).filter(Boolean).slice(0, 4).join('+'); if (o.keep) o.keep(mat); }
    const m = new Mesh(geo, mat);
    m.castShadow = b.mesh.castShadow; m.receiveShadow = b.mesh.receiveShadow; m.renderOrder = b.mesh.renderOrder; m.visible = b.mesh.visible;
    m.name = 'merged:' + (b.mesh.name || 'mesh');
    root.add(m); if (o.keep) o.keep(geo);
    for (const x of b.src) gone.add(x);
    after++;
  }
  for (const x of gone) {
    // a mesh all of whose pieces went into merged meshes is taken out (its children, if any, stay where they were)
    const parent = x.parent; if (!parent) continue;
    for (const c of [...x.children]) { parent.attach(c); }
    parent.remove(x);
    if (o.drop) o.drop(x);
  }
  return { before, after };
}

// Fit a model to its metadata (see the top): returns the holder it now hangs in and its size in board units
export function normalize(root, meta = {}) {
  const hold = new Group(); hold.name = 'asset:' + (meta.id || '?');
  const inner = new Group(); inner.add(root); hold.add(inner);
  const r = meta.rotate || [0, 0, 0];
  inner.quaternion.setFromEuler(new Euler(r[0] * D2R, r[1] * D2R, r[2] * D2R, 'XYZ'));
  let box = boxOf(hold);
  if (box.isEmpty() || ![box.min.x, box.min.y, box.min.z, box.max.x, box.max.y, box.max.z].every(isFinite))
    throw new AssetError(`${meta.id || 'model'}: has no geometry to measure (empty, or its points are not numbers)`);
  const size = box.getSize(new Vector3()), f = meta.fit || { axis: 'max', size: 40 };
  const along = { height: size.y, width: size.x, depth: size.z, max: Math.max(size.x, size.y, size.z) }[f.axis] || Math.max(size.x, size.y, size.z);
  if (!(along > 1e-6)) throw new AssetError(`${meta.id || 'model'}: is flat along ${f.axis}: it can't be scaled to a ${f.axis} of ${f.size}`);
  const k = (f.size || 40) / along;
  inner.scale.setScalar(k);
  box = boxOf(hold);
  const c = box.getCenter(new Vector3()), piv = meta.pivot || 'bottom-center';
  const at = piv === 'origin' ? new Vector3() : new Vector3(c.x, piv === 'center' ? c.y : box.min.y, c.z);
  if (meta.ground !== false && piv !== 'center') at.y = box.min.y;   // standing on the floor
  inner.position.sub(at);
  const o = meta.offset || [0, 0, 0];
  inner.position.add(new Vector3(o[0], o[1], o[2]));
  box = boxOf(hold);
  const s = box.getSize(new Vector3());
  return { hold, size: [s.x, s.y, s.z], scale: k, native: [size.x, size.y, size.z] };   // native: its size as made (after rotate), in its own units
}

function shrink(t, max) {             // a texture no bigger than max pixels across (drawn smaller once)
  const im = t && t.image, w = im && (im.width || 0), h = im && (im.height || 0);
  if (!im || Math.max(w, h) <= max || typeof document === 'undefined') return t;
  const k = max / Math.max(w, h), n = painted(() => {
    const cv = document.createElement('canvas'); cv.width = Math.max(1, Math.round(w * k)); cv.height = Math.max(1, Math.round(h * k));
    cv.getContext('2d').drawImage(im, 0, 0, cv.width, cv.height); return cv;
  });
  n.colorSpace = t.colorSpace; n.flipY = t.flipY; n.wrapS = t.wrapS; n.wrapT = t.wrapT; n.channel = t.channel;
  n.offset.copy(t.offset); n.repeat.copy(t.repeat); n.rotation = t.rotation; n.center.copy(t.center);
  return n;
}
// its surfaces made ready: shadows, the window's light, textures no bigger than the quality allows
export function prepare(root, o = {}) {
  const max = o.tex || 1024, done = new Set();
  root.traverse(x => {
    if (!x.isMesh) return;
    x.castShadow = o.shadows !== false; x.receiveShadow = true;
    if (x.isSkinnedMesh) x.frustumCulled = false;
    for (const m of [].concat(x.material)) {
      if (!m || done.has(m)) continue; done.add(m);
      for (const k of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap', 'aoMap', 'alphaMap']) if (m[k]) m[k] = shrink(m[k], max);
      if (m.map) m.map.colorSpace = SRGBColorSpace;
      if (m.emissiveMap) m.emissiveMap.colorSpace = SRGBColorSpace;
      if (o.lit) o.lit(m);
    }
  });
}

// A model from its bytes and metadata, made to fit: {meta, root (its holder), size, stats, clips}
export async function load(meta, data, o = {}) {
  const buf = typeof data === 'string' ? b64buf(data) : data instanceof ArrayBuffer ? data : data && data.buffer ? data.buffer.slice(data.byteOffset, data.byteOffset + data.byteLength) : null;
  if (!buf || buf.byteLength < 20) throw new AssetError(`${meta.id || 'model'}: no model data`);
  const head = new Uint8Array(buf, 0, 4);
  const glb = head[0] === 0x67 && head[1] === 0x6c && head[2] === 0x54 && head[3] === 0x46;   // 'glTF'
  if (!glb && head[0] !== 0x7b) throw new AssetError(`${meta.id || 'model'}: not a GLB or glTF file (it starts ${[...head].map(v => v.toString(16).padStart(2, '0')).join(' ')})`);
  let g;
  try { g = await gltfLoader().parseAsync(buf, o.path || ''); }
  catch (e) { throw new AssetError(`${meta.id || 'model'}: could not be read as glTF: ${e && e.message || e}`); }
  const root = g.scene || (g.scenes && g.scenes[0]);
  if (!root) throw new AssetError(`${meta.id || 'model'}: the file has no scene`);
  const stats = inspect(root, g.animations || []);
  if (!stats.meshes) throw new AssetError(`${meta.id || 'model'}: has no meshes`);
  // its parts that never move merged (those its animations move, or the part anim.node names, stay apart)
  if (o.merge !== false && !stats.skinned) {
    const moving = new Set((g.animations || []).flatMap(c => c.tracks.map(t => t.name.split('.')[0])));
    if (meta.anim && meta.anim.node) root.traverse(x => { if (x.name === meta.anim.node || (x.name && x.name.split('.')[0] === meta.anim.node)) moving.add(x.name); });
    stats.drawsMerged = merge(root, { colors: true, moving: [...moving] });
  }
  prepare(root, o);
  const n = normalize(root, meta);
  return { meta, root: n.hold, size: n.size, scale: n.scale, stats, clips: g.animations || [] };
}

// A copy of a loaded model to stand in the scene: shares its geometry and materials (skinned ones get their own skeleton). Its
// animation, if any, runs through tick(t, dt).
export function instance(T, o = {}) {
  const skinned = T.stats.skinned, obj = skinned ? cloneSkinned(T.root) : T.root.clone(true);
  obj.userData.asset = T.meta.id;
  const a = T.meta.anim, I = { obj, tick: null, mixer: null };
  if (!a || o.anim === false) return I;
  if (a.clip) {
    const clip = T.clips.find(c => c.name === a.clip);
    if (clip) {
      const mx = new AnimationMixer(obj), act = mx.clipAction(clip);
      act.setLoop(a.loop === false ? LoopOnce : LoopRepeat, Infinity); act.timeScale = a.speed || 1; act.play();
      I.mixer = mx; I.tick = (t, dt) => mx.update(dt);
    }
  } else if (a.type) {
    let node = obj;
    if (a.node) obj.traverse(x => { if (x.name === a.node || (x.name && x.name.split('.')[0] === a.node)) node = node === obj ? x : node; });
    const ax = a.axis || 'y', sp = a.speed == null ? 1 : a.speed, amp = a.amp == null ? 2 : a.amp;
    const p0 = node.position.clone(), r0 = node.rotation.clone(), mats = [];
    node.traverse(x => { if (x.isMesh) for (const m of [].concat(x.material)) if (m && m.emissive) mats.push([m, m.emissiveIntensity]); });
    if (a.type === 'spin') I.tick = t => { node.rotation[ax] = r0[ax] + t * sp; };
    else if (a.type === 'bob') I.tick = t => { node.position[ax] = p0[ax] + Math.sin(t * sp * 2 * Math.PI) * amp; };
    else if (a.type === 'pulse') I.tick = t => { const k = 0.55 + 0.45 * Math.sin(t * sp * 2 * Math.PI); for (const [m, e] of mats) m.emissiveIntensity = e * k; };
    else if (a.type === 'blink') I.tick = t => { const on = (t * sp) % 1 < 0.5; for (const [m, e] of mats) m.emissiveIntensity = on ? e : e * 0.08; };
  }
  return I;
}

// A picture (data: URL) as a texture, for imported decals and banners. loadImage first (the room waits for its pictures before it
// builds, so the playfield's floor is never drawn into its picture without them); a picture not loaded yet still comes, late.
// A painted floor's picture (LFArenaKit addFloors: {id, src or img}). src is a script that sets LFFloorPics[id] to the picture (a script,
// not an image file, so it can be drawn in WebGL from file:// and in the app alike), fetched the first time the floor is put on. Only
// the last few are kept, so trying on one floor after another doesn't fill the phone's memory. null: it can't be had (tried again next time).
const FLOORPICS = new Map(), FLOORPICS_KEPT = 4;
export function loadLayout(l) {
  if (!l || typeof Image === 'undefined') return Promise.resolve(null);
  const k = l.src || l.id + '|' + String(l.img).length + String(l.img).slice(-40);
  let p = FLOORPICS.get(k);
  if (p) { FLOORPICS.delete(k); FLOORPICS.set(k, p); return p; }
  p = (l.img ? Promise.resolve(l.img) : new Promise((ok, no) => {
    const s = document.createElement('script'); s.src = l.src; s.async = true;
    s.onload = () => { const all = window.LFFloorPics || {}, v = all[l.id]; delete all[l.id]; s.remove(); v ? ok(v) : no(new Error(l.src + ' has no picture')); };
    s.onerror = () => { s.remove(); no(new Error('could not load ' + l.src)); };
    document.head.appendChild(s);
  })).then(src => new Promise((ok, no) => { const im = new Image(); im.onload = () => ok(im); im.onerror = () => no(new Error(l.id + ': not a picture')); im.src = src; }))
    .catch(e => { console.warn('[arena] floor:', String(e && e.message || e)); FLOORPICS.delete(k); return null; });
  FLOORPICS.set(k, p);
  for (const old of FLOORPICS.keys()) { if (FLOORPICS.size <= FLOORPICS_KEPT) break; FLOORPICS.delete(old); }
  return p;
}
const READY = new Map(), LOADING = new Map();
export function loadImage(src) {
  if (!LOADING.has(src)) LOADING.set(src, new Promise(res => {
    if (typeof Image === 'undefined') return res(null);
    const im = new Image(); im.onload = () => { READY.set(src, im); res(im); }; im.onerror = () => res(null); im.src = src;
  }));
  return LOADING.get(src);
}
export function imageTexture(src) {
  if (typeof Image === 'undefined') return null;
  const im = READY.get(src), t = new CanvasTexture(im || document.createElement('canvas'));
  t.colorSpace = SRGBColorSpace;
  if (!im) loadImage(src).then(i => { if (i) { t.image = i; t.needsUpdate = true; } });
  return t;
}
