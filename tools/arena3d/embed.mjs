// Writes js/arena-models.js: the 3D arena's models (GLBs from tools/blender/arena_models.py) inside a plain script, so the page can
// read them anywhere (file:// included, where a fetch or a loose picture would be refused or taint the canvas).
//
//   node tools/arena3d/embed.mjs [models dir]     (default: ~/lab-fighters/source_assets/arena)
import os from 'os'; import path from 'path'; import fs from 'fs';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const dir = process.argv[2] || path.join(os.homedir(), 'lab-fighters/source_assets/arena');
const names = ['bomb', 'star', 'ridge', 'crawler', 'cannon', 'battery', 'mirror', 'hand', 'bear'];
const facts = ['cannon', 'battery', 'mirror', 'hand', 'bear'];   // the points the game needs on each (its <name>.json)
const parts = names.map(n => `  ${n}: '${fs.readFileSync(path.join(dir, n + '.glb')).toString('base64')}'`);
const rig = JSON.parse(fs.readFileSync(path.join(dir, 'crawler.json'), 'utf8'));
const out = path.join(root, 'js/arena-models.js');
fs.writeFileSync(out, `// The 3D arena's models (tools/blender/arena_models.py, packed by tools/arena3d/embed.mjs): GLBs, base64. Don't edit: rebuild.\n` +
  `window.LFArenaModels = {\n${parts.join(',\n')},\n  crawlerRig: ${JSON.stringify(rig)},\n  facts: ${JSON.stringify(Object.fromEntries(facts.map(n => [n, JSON.parse(fs.readFileSync(path.join(dir, n + '.json'), 'utf8'))])))}\n};\n`);
console.log('wrote', path.relative(root, out), fs.statSync(out).size, 'bytes:', names.map(n => n + ' ' + fs.statSync(path.join(dir, n + '.glb')).size).join(', '));
