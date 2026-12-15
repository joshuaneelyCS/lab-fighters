// Writes js/arena-models.js: the 3D arena's models (GLBs from tools/blender/arena_models.py) inside a plain script, so the page can
// read them anywhere (file:// included, where a fetch or a loose picture would be refused or taint the canvas).
//
//   node tools/arena3d/embed.mjs [models dir]          (default: ~/lab-fighters/source_assets/arena)
//   node tools/arena3d/embed.mjs [models dir] --dummy  only js/arena-dummy.js: the Sandbox's test dummy, which only the Sandbox loads
import os from 'os'; import path from 'path'; import fs from 'fs';
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const args = process.argv.slice(2), dir = args.find(a => !a.startsWith('--')) || path.join(os.homedir(), 'lab-fighters/source_assets/arena');
if (args.includes('--dummy')) {
  const glb = fs.readFileSync(path.join(dir, 'dummy.glb')), facts = JSON.parse(fs.readFileSync(path.join(dir, 'dummy.json'), 'utf8'));
  const out = path.join(root, 'js/arena-dummy.js');
  fs.writeFileSync(out, `// The Sandbox's test dummy for the 3D arena (tools/blender/arena_models.py dummy, packed by tools/arena3d/embed.mjs --dummy): a GLB, base64. Don't edit: rebuild.\n` +
    `window.LFArenaDummy = {glb: '${glb.toString('base64')}', facts: ${JSON.stringify(facts)}};\n`);
  console.log('wrote', path.relative(root, out), fs.statSync(out).size, 'bytes: dummy', glb.length);
  process.exit(0);
}
const names = ['bomb', 'star', 'ridge', 'crawler', 'cannon', 'battery', 'mirror', 'hand', 'bear', 'egg'];
const facts = ['cannon', 'battery', 'mirror', 'hand', 'bear'];   // the points the game needs on each (its <name>.json)
const parts = names.map(n => `  ${n}: '${fs.readFileSync(path.join(dir, n + '.glb')).toString('base64')}'`);
const rig = JSON.parse(fs.readFileSync(path.join(dir, 'crawler.json'), 'utf8'));
const out = path.join(root, 'js/arena-models.js');
fs.writeFileSync(out, `// The 3D arena's models (tools/blender/arena_models.py, packed by tools/arena3d/embed.mjs): GLBs, base64. Don't edit: rebuild.\n` +
  `window.LFArenaModels = {\n${parts.join(',\n')},\n  crawlerRig: ${JSON.stringify(rig)},\n  facts: ${JSON.stringify(Object.fromEntries(facts.map(n => [n, JSON.parse(fs.readFileSync(path.join(dir, n + '.json'), 'utf8'))])))}\n};\n`);
console.log('wrote', path.relative(root, out), fs.statSync(out).size, 'bytes:', names.map(n => n + ' ' + fs.statSync(path.join(dir, n + '.glb')).size).join(', '));
