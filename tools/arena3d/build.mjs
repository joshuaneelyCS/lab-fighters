// Builds js/arena3d.js: the 3D arena (tools/arena3d/arena3d.mjs) with the parts of three.js it uses, as one plain script the page
// can load from anywhere (file:// included, where module scripts are refused). three.js is MIT-licensed; its notice is kept.
//
//   node tools/arena3d/build.mjs
//
// three and esbuild come from a node_modules folder: LF_NODE_MODULES, or ~/Desktop/umigo-2.0/node_modules (three r187).
import { createRequire } from 'module'; import os from 'os'; import path from 'path'; import fs from 'fs';
const require = createRequire(import.meta.url);
const NM = process.env.LF_NODE_MODULES || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules');
const esbuild = require(path.join(NM, 'esbuild'));
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), '../..');
const three = JSON.parse(fs.readFileSync(path.join(NM, 'three/package.json'), 'utf8')).version;
const out = path.join(root, 'js/arena3d.js');
await esbuild.build({
  entryPoints: [path.join(root, 'tools/arena3d/arena3d.mjs')], bundle: true, format: 'iife', minify: true, target: ['es2020', 'safari15'],
  outfile: out, nodePaths: [NM], legalComments: 'eof', logLevel: 'warning',
  banner: { js: `/* Lab Fighters' 3D arena, built by tools/arena3d/build.mjs from tools/arena3d/arena3d.mjs with three.js ${three} (MIT, notice at the end). Don't edit: rebuild. */` }
});
console.log('wrote', path.relative(root, out), fs.statSync(out).size, 'bytes (three ' + three + ')');
