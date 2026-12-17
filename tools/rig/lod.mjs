// The robot for the 3D arena, lighter: js/bot-lod.js (BOTLOD), made from its full mesh (LUMENBOT in index.html, cut along its
// skin by js/bot-skin.js). In a match a robot is a centimetre tall, up to nine at once, and each is drawn twice (itself and its
// shadow): 55,000 triangles each time were a million a frame, most of them far smaller than a pixel.
//
//   node tools/rig/lod.mjs        run it again after tools/rig/skin.mjs or tools/robot_skin.py
//
// Both lists use only the full mesh's own points, so its skin, joints and light stay what they were:
//   the robot     the goggles (glass and frame) whole; the rest within ERR model units of the full one (under a sixth of a pixel on
//                 the sharpest iPhone, tests/robot-lod.test.mjs), keeping how it leans, where it is painted and what moves it
//   its shadow    the outline only, within SHADE: the shadow's soft edge is many times that
// Anything bigger on the screen than that was made for gets the full mesh (arena3d.mjs, BOT.pose), and so do all the close-ups (js/avatar.js).
// meshoptimizer comes from a node_modules folder: LF_NODE_MODULES, or ~/Desktop/umigo-2.0/node_modules.
import fs from 'fs'; import zlib from 'zlib'; import os from 'os'; import path from 'path'; import { fileURLToPath, pathToFileURL } from 'url';
import { read } from './mesh.mjs';
const ERR = 0.04, SHADE = 0.1;
const NM = process.env.LF_NODE_MODULES || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules'), lib = f => import(pathToFileURL(path.join(NM, 'meshoptimizer', f)));
const { MeshoptSimplifier: S } = await lib('meshopt_simplifier.js'), { MeshoptEncoder: O } = await lib('meshopt_encoder.js'); await S.ready; await O.ready;
const JS = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..', 'js');
const m = read(), skin = fs.readFileSync(path.join(JS, 'bot-skin.js'), 'utf8'), s64 = skin.match(/mesh: '([^']+)'/)[1], K = JSON.parse(skin.match(/meta: (\{.*?\}), mesh: '/)[1]);
const n = K.verts, t = K.tris, b = Uint8Array.from(zlib.inflateSync(Buffer.from(s64, 'base64'))).buffer;
const src = new Uint16Array(b, 0, n), idx = Uint32Array.from(new Uint16Array(b, n * 2, t * 3)), at = new Uint16Array(b, n * 2 + t * 6, n * 2);
// what each point is besides a place: its normal, its place on the skin, and how much of it each joint moves (32 numbers at most: a hand's fingers as one, the collarbones with the chest)
const joint = m.names.map(x => /^(f|i)tip|^index|^fing|^thumb/.test(x) ? 'fingers' + x.slice(-1) : /^clav/.test(x) ? 'chest' : x), J = [...new Set(joint)], of = joint.map(x => J.indexOf(x));
const NA = 5 + J.length, P = new Float32Array(n * 3), A = new Float32Array(n * NA), whole = new Uint8Array(n);
for (let i = 0; i < n; i++) {
  const s = src[i], o = i * NA;
  for (let j = 0; j < 3; j++) { P[i * 3 + j] = m.P[s * 3 + j]; A[o + j] = m.N[s * 3 + j]; }
  A[o + 3] = at[i * 2] / 65535; A[o + 4] = at[i * 2 + 1] / 65535;
  for (let k = 0; k < 4; k++) A[o + 5 + of[m.bone[s * 4 + k]]] += m.w[s * 4 + k];
  whole[i] = m.part.mat[s * 2] > 8 || m.part.mat[s * 2 + 1] > 8 ? 1 : 0;
}
const fewer = (err, lean, paint, move, keep) => S.simplifyWithAttributes(idx, P, 3, A, NA, [lean, lean, lean, paint, paint, ...J.map(() => move)], keep, 0, err, ['ErrorAbsolute'])[0];
const order = l => { const x = l.slice(), [map, k] = O.reorderMesh(x, true, false), back = new Uint32Array(k); map.forEach((to, from) => { if (to !== 0xffffffff) back[to] = from; }); return x.map(i => back[i]); };   // triangles that share points one after the other
const shade = order(fewer(SHADE, 0, 0, 0.5, null)), body = order(fewer(ERR, 0.3, 2, 1, whole)), all = [...shade, ...body];
const num = new Map(), pts = []; const list = Uint16Array.from(all, i => { if (!num.has(i)) { num.set(i, pts.length); pts.push(i); } return num.get(i); });
// packed: the points (their numbers in the full mesh), then the triangles (how far below the next new point each corner is), low bytes then high
const v = pts.length, words = new Uint16Array(v + list.length); words.set(pts); let next = 0; list.forEach((i, k) => { words[v + k] = next - i; if (i === next) next++; });
const raw = Buffer.alloc(words.length * 2); words.forEach((w, k) => { raw[k] = w & 255; raw[words.length + k] = w >> 8; });
const meta = { of: [m.b64.slice(-12), s64.slice(-12)], verts: v, shadow: shade.length / 3, tris: body.length / 3 };   // of: the ends of the two meshes it was made from (their checksums)
const out = path.join(JS, 'bot-lod.js');
fs.writeFileSync(out, `// The hazmat robot, lighter, for the 3D arena (made by tools/rig/lod.mjs; not edited by hand): which of its mesh's points and triangles a match draws.\nconst BOTLOD = {meta: ${JSON.stringify(meta)}, mesh: '${zlib.deflateSync(raw, { level: 9 }).toString('base64')}'};\n`);
console.log(`wrote js/bot-lod.js: ${meta.tris} triangles and ${meta.shadow} for its shadow (of ${t}), ${v} points (of ${n}), ${fs.statSync(out).size} bytes`);
