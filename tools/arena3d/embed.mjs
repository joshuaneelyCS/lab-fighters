// Writes js/arena-models.js: the 3D arena's models (GLBs from tools/blender/arena_models.py) inside a plain script, so the page can
// read them anywhere (file:// included, where a fetch or a loose picture would be refused or taint the canvas).
//
//   node tools/arena3d/embed.mjs [models dir]          (default: ~/lab-fighters/source_assets/arena)
//   node tools/arena3d/embed.mjs [models dir] --dummy  only js/arena-dummy.js: the Sandbox's test dummy, which only the Sandbox loads
//   node tools/arena3d/embed.mjs <dir> --cases     only js/case-models.js: the specimen cases that open on screen (tools/blender/case_glb.py) and the
//                                                  room they open in (tools/shop/art.py room, packed): briefcase.glb, toolbox.glb, crate.glb and room*.webp in <dir>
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
if (args.includes('--cases')) {
  const b = f => fs.readFileSync(f).toString('base64'), pic = n => 'data:image/webp;base64,' + b(path.join(dir, n + '.webp')), T = { small: 'briefcase', large: 'toolbox', advanced: 'crate' }, out = path.join(root, 'js/case-models.js');
  fs.writeFileSync(out, `// The specimen cases that open on screen, and the room they open in (LFArena3D.kit: tools/arena3d/kit.mjs), packed by tools/arena3d/embed.mjs --cases. Don't edit: rebuild.\n` +
    `window.LFCaseModels = ${JSON.stringify({ ...Object.fromEntries(Object.entries(T).map(([k, n]) => [k, b(path.join(dir, n + '.glb'))])), room: pic('room'), lit: Object.fromEntries(Object.keys(T).map(k => [k, pic('room-' + k)])) })};\n`);
  console.log('wrote', path.relative(root, out), fs.statSync(out).size, 'bytes'); process.exit(0);
}
const names = ['bomb', 'star', 'ridge', 'crawler', 'cannon', 'battery', 'mirror', 'hand', 'bear', 'egg', 'frog', 'fungus', 'puffs', 'pufftop', 'puff', 'crayon', 'springtail', 'duplicator', 'elytra', 'octo', 'strider', 'disco', 'bulb', 'piranha', 'kangaroo', 'brick'];
const facts = ['cannon', 'battery', 'mirror', 'hand', 'bear', 'frog', 'fungus', 'puffs', 'springtail', 'duplicator', 'elytra', 'octo', 'strider', 'disco', 'bulb', 'piranha', 'kangaroo', 'brick'];   // the points the game needs on each (its <name>.json)
const parts = names.map(n => `  ${n}: '${fs.readFileSync(path.join(dir, n + '.glb')).toString('base64')}'`);
const rig = JSON.parse(fs.readFileSync(path.join(dir, 'crawler.json'), 'utf8'));
const known = Object.fromEntries(facts.map(n => [n, JSON.parse(fs.readFileSync(path.join(dir, n + '.json'), 'utf8'))]));
known.duplicator.pane = 'data:image/webp;base64,' + fs.readFileSync(path.join(dir, 'duplicator_pane.webp')).toString('base64');   // its hologram's face (duplicator.mjs)
const out = path.join(root, 'js/arena-models.js');
fs.writeFileSync(out, `// The 3D arena's models (tools/blender/arena_models.py, packed by tools/arena3d/embed.mjs): GLBs, base64, and the Tree Wall's six ages (tools/tree/). Don't edit: rebuild.\n` +
  `window.LFArenaModels = {\n${parts.join(',\n')},\n  tree: ${fs.readFileSync(path.join(dir, 'tree.json'), 'utf8')},\n  crawlerRig: ${JSON.stringify(rig)},\n  facts: ${JSON.stringify(known)}\n};\n`);
console.log('wrote', path.relative(root, out), fs.statSync(out).size, 'bytes:', names.map(n => n + ' ' + fs.statSync(path.join(dir, n + '.glb')).size).join(', '));
