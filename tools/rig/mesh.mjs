// The robot's mesh (the LUMENBOT line in index.html), read and written for the rig's tools and tests.
//   read(page)       {html, line, meta, P (rest positions), N, T (triangles), bone, w, names, raw parts...}
//   write(m, page)   the same line with the skeleton's weights as they now are
// Layout 2 (tools/rig/skin.mjs, js/rig.js's skeleton), n vertices, t triangles, one after the other:
//   pos int16 x3 (q: centre and half-size) | idx uint16 x3t | nrm int8 x3 | mat uint8 x2 (glass, chrome) | ao uint8 | uv int8 x2
//   | bone uint8 x4 | w uint8 x4 (they add up to 255)
// Layout 1 (as tools/blender/lumen_tidy.py leaves it) had the home robot's own five groups and three weights a vertex.
import fs from 'fs'; import zlib from 'zlib'; import path from 'path'; import { fileURLToPath } from 'url';
export const PAGE = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'index.html');
const L1 = n => [['pos', 6 * n], ['idx', 0], ['nrm', 3 * n], ['mat', 2 * n], ['ao', n], ['bone5', 2 * n], ['w5', n], ['uv', 2 * n], ['bone', 3 * n], ['w', 2 * n]];
const L2 = n => [['pos', 6 * n], ['idx', 0], ['nrm', 3 * n], ['mat', 2 * n], ['ao', n], ['uv', 2 * n], ['bone', 4 * n], ['w', 4 * n]];
function metaOf(line) {               // the JSON after "{meta: "
  const i = line.indexOf('{meta: ') + 7; let d = 0, q = false;
  for (let j = i; j < line.length; j++) { const c = line[j]; if (q) { if (c === '\\') j++; else if (c === '"') q = false; } else if (c === '"') q = true; else if (c === '{') d++; else if (c === '}' && !--d) return [JSON.parse(line.slice(i, j + 1)), i, j + 1]; }
  throw new Error('no meta');
}
export function read(page = PAGE) {
  const html = fs.readFileSync(page, 'utf8'), a = html.indexOf('\nconst LUMENBOT = ') + 1, b = html.indexOf('\n', a), line = html.slice(a, b);
  if (!a) throw new Error('no LUMENBOT line in ' + page);
  const [meta] = metaOf(line), b64 = line.match(/mesh: '([^']+)'/)[1], raw = zlib.inflateSync(Buffer.from(b64, 'base64')), n = meta.verts, t = meta.tris, v = meta.layout || 1, part = {};
  let o = 0; for (const [k, l] of (v === 2 ? L2 : L1)(n)) { const len = k === 'idx' ? t * 6 : l; part[k] = raw.subarray(o, o += len); }
  if (o !== raw.length) throw new Error(`the mesh is ${raw.length} bytes, not ${o}`);
  const i16 = new Int16Array(Uint8Array.from(part.pos).buffer), P = new Float32Array(n * 3), q = meta.q; for (let i = 0; i < n * 3; i++) P[i] = q.c[i % 3] + i16[i] / 32767 * q.h[i % 3];
  const T = new Uint16Array(Uint8Array.from(part.idx).buffer), i8 = new Int8Array(Uint8Array.from(part.nrm).buffer), N = new Float32Array(n * 3); for (let i = 0; i < n * 3; i++) N[i] = i8[i] / 127;
  // weights as a list per vertex: [[joint number, weight]...]
  const bone = new Uint8Array(n * 4), w = new Float32Array(n * 4);
  for (let i = 0; i < n; i++) {
    if (v === 2) for (let k = 0; k < 4; k++) { bone[i * 4 + k] = part.bone[i * 4 + k]; w[i * 4 + k] = part.w[i * 4 + k] / 255; }
    else { for (let k = 0; k < 3; k++) bone[i * 4 + k] = part.bone[i * 3 + k]; w[i * 4] = part.w[i * 2] / 255; w[i * 4 + 1] = part.w[i * 2 + 1] / 255; w[i * 4 + 2] = Math.max(0, 1 - w[i * 4] - w[i * 4 + 1]); }
  }
  return {html, a, b, line, meta, n, t, part, P, N, T, bone, w, b64, layout: v, names: v === 2 ? meta.rig.joints : meta.bones.map(x => x.name)};
}
export function write(m, page = PAGE) {
  const raw = Buffer.concat(L2(m.n).map(([k]) => Buffer.from(m.part[k]))), b64 = zlib.deflateSync(raw, {level: 9}).toString('base64');
  const [, i, j] = metaOf(m.line), line = (m.line.slice(0, i) + JSON.stringify(m.meta) + m.line.slice(j)).replace(`mesh: '${m.b64}'`, () => `mesh: '${b64}'`);
  fs.writeFileSync(page + '.tmp', m.html.slice(0, m.a) + line + m.html.slice(m.b)); fs.renameSync(page + '.tmp', page);
  return [m.line.length, line.length];
}
