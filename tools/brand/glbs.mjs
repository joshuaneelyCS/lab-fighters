// The constructs' models as GLB files, straight out of the game (js/arena-models.js), for tools/brand/constructs_render.py.
//   node tools/brand/glbs.mjs <out dir>
import fs from 'fs'; import path from 'path'; import { fileURLToPath } from 'url';
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '../..'), out = process.argv[2];
const window = {}; new Function('window', fs.readFileSync(path.join(root, 'js/arena-models.js'), 'utf8'))(window);
fs.mkdirSync(out, { recursive: true });
let n = 0; for (const [k, v] of Object.entries(window.LFArenaModels)) if (typeof v === 'string') { fs.writeFileSync(path.join(out, k + '.glb'), Buffer.from(v, 'base64')); n++; }
console.log(n, 'models in', out);
