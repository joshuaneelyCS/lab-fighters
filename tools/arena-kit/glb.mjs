// Reads a GLB's own description (no 3D engine needed): its triangles, vertices, meshes, materials, pictures and their sizes,
// animations, bones, the extensions it needs, and the box round it as its nodes place it. The import tool (import.mjs) measures
// every model with this before it is let into the arena; the editor runs it on a dropped file before three.js reads it.
//
//   readGLB(bytes)  {json, bin}             throws GLBError with a plain message for anything that isn't a readable GLB
//   stats(json, bin) {tris, verts, meshes, materials, textures: [[w, h]], animations: [names], skins, bones, box: {min, max},
//                     extensionsUsed, extensionsRequired}
//   problems(json)  [messages]               what would stop the game reading it (extensions it doesn't carry, missing bounds)
export class GLBError extends Error {}
const SUPPORTED = new Set(['KHR_materials_emissive_strength', 'KHR_materials_clearcoat', 'KHR_materials_ior', 'KHR_materials_specular', 'KHR_materials_transmission',
  'KHR_materials_volume', 'KHR_materials_sheen', 'KHR_materials_iridescence', 'KHR_materials_unlit', 'KHR_texture_transform', 'KHR_mesh_quantization',
  'EXT_meshopt_compression', 'EXT_texture_webp', 'KHR_materials_anisotropy', 'KHR_materials_dispersion', 'KHR_lights_punctual']);
const NEEDS_DECODER = { KHR_draco_mesh_compression: 'Draco (re-export without Draco, or with meshopt: gltfpack -cc)', KHR_texture_basisu: 'KTX2/Basis textures (export PNG, JPEG or WebP textures instead)' };

export function readGLB(bytes) {
  const u8 = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes.buffer ? bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength) : bytes);
  if (u8.length < 20) throw new GLBError('too short to be a GLB');
  const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength);
  if (dv.getUint32(0, true) !== 0x46546c67) {
    if (u8[0] === 0x7b) throw new GLBError('this is a .gltf (JSON) file: export it as a single binary .glb (Blender: glTF Binary)');
    throw new GLBError('not a GLB (a GLB starts with "glTF")');
  }
  const ver = dv.getUint32(4, true);
  if (ver !== 2) throw new GLBError(`glTF version ${ver}: only glTF 2.0 is read`);
  let off = 12, json = null, bin = null;
  while (off + 8 <= u8.length) {
    const len = dv.getUint32(off, true), type = dv.getUint32(off + 4, true), body = u8.subarray(off + 8, off + 8 + len);
    if (type === 0x4e4f534a) json = JSON.parse(new TextDecoder().decode(body));
    else if (type === 0x004e4942) bin = body;
    off += 8 + len;
  }
  if (!json) throw new GLBError('no JSON chunk: the file is damaged');
  return { json, bin };
}

// ---- small matrix helpers (column-major 4x4, as glTF stores them)
const ident = () => [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1];
function mul(a, b) { const o = new Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; }
function trs(n) {
  if (n.matrix) return n.matrix.slice();
  const [x, y, z, w] = n.rotation || [0, 0, 0, 1], [sx, sy, sz] = n.scale || [1, 1, 1], [tx, ty, tz] = n.translation || [0, 0, 0];
  return [(1 - 2 * (y * y + z * z)) * sx, 2 * (x * y + z * w) * sx, 2 * (x * z - y * w) * sx, 0,
    2 * (x * y - z * w) * sy, (1 - 2 * (x * x + z * z)) * sy, 2 * (y * z + x * w) * sy, 0,
    2 * (x * z + y * w) * sz, 2 * (y * z - x * w) * sz, (1 - 2 * (x * x + y * y)) * sz, 0, tx, ty, tz, 1];
}
const apply = (m, p) => [m[0] * p[0] + m[4] * p[1] + m[8] * p[2] + m[12], m[1] * p[0] + m[5] * p[1] + m[9] * p[2] + m[13], m[2] * p[0] + m[6] * p[1] + m[10] * p[2] + m[14]];

// a picture's size from its first bytes (PNG, JPEG, WebP)
export function imageSize(b) {
  if (!b || b.length < 30) return null;
  if (b[0] === 0x89 && b[1] === 0x50) return [(b[16] << 24 | b[17] << 16 | b[18] << 8 | b[19]) >>> 0, (b[20] << 24 | b[21] << 16 | b[22] << 8 | b[23]) >>> 0];
  if (b[0] === 0xff && b[1] === 0xd8) {
    let i = 2;
    while (i + 9 < b.length) {
      if (b[i] !== 0xff) { i++; continue; }
      const m = b[i + 1], len = b[i + 2] << 8 | b[i + 3];
      if (m >= 0xc0 && m <= 0xc3) return [b[i + 7] << 8 | b[i + 8], b[i + 5] << 8 | b[i + 6]];
      i += 2 + len;
    }
    return null;
  }
  if (b[0] === 0x52 && b[1] === 0x49 && b[8] === 0x57 && b[9] === 0x45) {
    const f = String.fromCharCode(b[12], b[13], b[14], b[15]);
    if (f === 'VP8 ') return [(b[26] | b[27] << 8) & 0x3fff, (b[28] | b[29] << 8) & 0x3fff];
    if (f === 'VP8L') { const v = b[21] | b[22] << 8 | b[23] << 16 | b[24] << 24; return [(v & 0x3fff) + 1, ((v >> 14) & 0x3fff) + 1]; }
    if (f === 'VP8X') return [1 + (b[24] | b[25] << 8 | b[26] << 16), 1 + (b[27] | b[28] << 8 | b[29] << 16)];
  }
  return null;
}

export function stats(json, bin) {
  const A = json.accessors || [], meshes = json.meshes || [], nodes = json.nodes || [];
  let tris = 0, verts = 0, prims = 0;
  for (const m of meshes) for (const p of m.primitives || []) {
    prims++;
    const pos = A[p.attributes && p.attributes.POSITION], n = p.indices != null && A[p.indices] ? A[p.indices].count : pos ? pos.count : 0, mode = p.mode == null ? 4 : p.mode;
    if (pos) verts += pos.count;
    tris += mode === 4 ? Math.floor(n / 3) : mode === 5 || mode === 6 ? Math.max(0, n - 2) : 0;
  }
  // the box round it: each mesh's bounds (its POSITION min/max) carried through the nodes that place it
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  const scene = (json.scenes || [])[json.scene || 0];
  const roots = scene ? scene.nodes || [] : nodes.map((_, i) => i).filter(i => !nodes.some(n => (n.children || []).includes(i)));
  const walk = (i, parent, depth) => {
    const n = nodes[i]; if (!n || depth > 64) return;
    const w = mul(parent, trs(n));
    if (n.mesh != null && meshes[n.mesh]) for (const p of meshes[n.mesh].primitives || []) {
      const a = A[p.attributes && p.attributes.POSITION]; if (!a || !a.min || !a.max) continue;
      for (let c = 0; c < 8; c++) {
        const q = apply(w, [c & 1 ? a.max[0] : a.min[0], c & 2 ? a.max[1] : a.min[1], c & 4 ? a.max[2] : a.min[2]]);
        for (let k = 0; k < 3; k++) { if (q[k] < min[k]) min[k] = q[k]; if (q[k] > max[k]) max[k] = q[k]; }
      }
    }
    for (const c of n.children || []) walk(c, w, depth + 1);
  };
  for (const r of roots) walk(r, ident(), 0);
  // pictures, as big as they really are
  const textures = (json.images || []).map(im => {
    if (im.bufferView != null && bin) { const v = json.bufferViews[im.bufferView]; return imageSize(bin.subarray(v.byteOffset || 0, (v.byteOffset || 0) + v.byteLength)); }
    if (im.uri && im.uri.startsWith('data:')) { const a = atob(im.uri.split(',')[1]), b = new Uint8Array(a.length); for (let i = 0; i < a.length; i++) b[i] = a.charCodeAt(i); return imageSize(b); }
    return null;
  }).filter(Boolean);
  return {
    tris, verts, meshes: meshes.length, primitives: prims, materials: (json.materials || []).length, textures,
    animations: (json.animations || []).map((a, i) => a.name || 'animation' + i), skins: (json.skins || []).length,
    bones: (json.skins || []).reduce((s, k) => s + (k.joints || []).length, 0),
    box: isFinite(min[0]) ? { min, max } : null,
    extensionsUsed: json.extensionsUsed || [], extensionsRequired: json.extensionsRequired || []
  };
}

export function problems(json) {
  const out = [];
  for (const e of json.extensionsRequired || []) {
    if (NEEDS_DECODER[e]) out.push(`it needs ${NEEDS_DECODER[e]}, which the game doesn't carry`);
    else if (!SUPPORTED.has(e)) out.push(`it needs the glTF extension ${e}, which the game can't read`);
  }
  for (const b of json.buffers || []) if (b.uri && !b.uri.startsWith('data:')) out.push(`it points at a separate file (${b.uri}): export a single .glb with everything inside`);
  for (const im of json.images || []) if (im.uri && !im.uri.startsWith('data:')) out.push(`its picture ${im.uri} is a separate file: export a single .glb with the pictures inside`);
  const A = json.accessors || [];
  for (const m of json.meshes || []) for (const p of m.primitives || []) {
    const a = A[p.attributes && p.attributes.POSITION];
    if (!a) out.push(`mesh "${m.name || '?'}" has a part with no positions`);
    else if (!a.min || !a.max) out.push(`mesh "${m.name || '?'}" has no bounds (POSITION min/max): re-export it`);
  }
  if (!(json.meshes || []).length) out.push('it has no meshes');
  return out;
}

// the size it will be in the arena: its box turned by rotate (degrees, XYZ, as assets.mjs turns it) and scaled so its extent along
// fit.axis is fit.size. Returns {size: [x, y, z] board units, scale, native: [x, y, z] its own units}
export function fitted(box, rotate = [0, 0, 0], fit = { axis: 'max', size: 40 }) {
  const r = rotate.map(d => d * Math.PI / 180), [cx, cy, cz] = r.map(Math.cos), [sx, sy, sz] = r.map(Math.sin);
  // R = Rx * Ry * Rz applied as three.js Euler 'XYZ' (the matrix is Rx Ry Rz)
  const R = [[cy * cz, -cy * sz, sy], [cx * sz + sx * sy * cz, cx * cz - sx * sy * sz, -sx * cy], [sx * sz - cx * sy * cz, sx * cz + cx * sy * sz, cx * cy]];
  const lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
  for (let c = 0; c < 8; c++) {
    const p = [c & 1 ? box.max[0] : box.min[0], c & 2 ? box.max[1] : box.min[1], c & 4 ? box.max[2] : box.min[2]];
    for (let k = 0; k < 3; k++) { const v = R[k][0] * p[0] + R[k][1] * p[1] + R[k][2] * p[2]; if (v < lo[k]) lo[k] = v; if (v > hi[k]) hi[k] = v; }
  }
  const native = [0, 1, 2].map(k => hi[k] - lo[k]);
  const along = { width: native[0], height: native[1], depth: native[2], max: Math.max(...native) }[fit.axis] || Math.max(...native);
  const scale = along > 0 ? fit.size / along : 1;
  return { size: native.map(v => +(v * scale).toFixed(2)), scale, native: native.map(v => +v.toFixed(4)) };
}
