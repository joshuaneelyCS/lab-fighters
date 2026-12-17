// The robot's mesh (LUMENBOT in index.html) and its skeleton's joints as plain arrays, for tools/blender/robot_unwrap.py and
// tools/robot_skin.py:  node tools/rig/dump.mjs <dir>
import '../../js/rig.js'; import fs from 'fs'; import path from 'path'; import { read } from './mesh.mjs';
const D = process.argv[2], m = read(); fs.mkdirSync(D, { recursive: true });
const w = (n, a) => fs.writeFileSync(path.join(D, n), Buffer.from(a.buffer, a.byteOffset, a.byteLength));
w('P.f32', m.P); w('N.f32', m.N); w('T.u16', m.T); w('bone.u8', m.bone); w('w.f32', m.w); w('mat.u8', m.part.mat); w('uv.i8', m.part.uv);
fs.writeFileSync(path.join(D, 'names.json'), JSON.stringify({ names: m.names, verts: m.n, tris: m.t }));
fs.writeFileSync(path.join(D, 'at.json'), JSON.stringify({ AT: LFRig.AT, HEAD: LFRig.HEAD })); console.log('wrote', D, m.n, 'vertices');
