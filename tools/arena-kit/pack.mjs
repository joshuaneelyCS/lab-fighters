#!/usr/bin/env node
// Puts the arena catalogue (arena-assets/) into js/arena-assets.js, the one file the game and the editor load: every asset's
// metadata with its model (glb) or picture (img) inside as base64, so it works from file:// and in the iPhone app alike.
// Every asset is checked again (tools/arena-kit/import.mjs measure) and anything wrong stops the pack, so the game never gets
// an asset it would refuse. The file is only loaded when the modular arena is on.
//
//   node tools/arena-kit/pack.mjs          check and write js/arena-assets.js
//   node tools/arena-kit/pack.mjs --check  check only
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { all, measure, kit } from './import.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const OUT = path.join(ROOT, 'js/arena-assets.js');
const PACK_WARN = 2.5 * 1024 * 1024;
const MIME = { '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg' };

export function pack() {
  const assets = {}, errors = [], warnings = [];
  let bytes = 0;
  for (const j of all()) {
    let meta;
    try { meta = JSON.parse(fs.readFileSync(j, 'utf8')); } catch (e) { errors.push(`${path.relative(ROOT, j)}: not JSON: ${e.message}`); continue; }
    const file = path.join(path.dirname(j), meta.file || '');
    if (!meta.file || !fs.existsSync(file)) { errors.push(`${meta.id}: its file ${meta.file} is missing`); continue; }
    if (assets[meta.id]) { errors.push(`${meta.id}: two assets have this id`); continue; }
    try {
      const r = measure(file, meta);
      if (JSON.stringify(r.meta.stats) !== JSON.stringify(meta.stats)) warnings.push(`${meta.id}: its stats were out of date (re-measured; run import.mjs --all to save them)`);
      r.warnings.forEach(w => warnings.push(`${meta.id}: ${w}`));
      const b = fs.readFileSync(file);
      bytes += b.length;
      const e = Object.assign({}, r.meta);
      if (e.kind === 'prop') e.glb = b.toString('base64');
      else e.img = `data:${MIME[path.extname(file)]};base64,${b.toString('base64')}`;
      assets[e.id] = e;
    } catch (e) { errors.push(`${meta.id}: ${e.message}`); }
  }
  if (bytes > PACK_WARN) warnings.push(`the catalogue is ${(bytes / 1048576).toFixed(1)} MB: the arena waits for all of it`);
  return { assets, errors, warnings, bytes };
}

function main() {
  kit();
  const r = pack(), ids = Object.keys(r.assets);
  for (const w of r.warnings) console.log('! ' + w);
  if (r.errors.length) { for (const e of r.errors) console.error('x ' + e); console.error(`not packed: ${r.errors.length} asset(s) need fixing`); process.exit(1); }
  console.log(`${ids.length} assets, ${(r.bytes / 1024).toFixed(0)} KB: ${ids.join(', ')}`);
  if (process.argv.includes('--check')) return;
  const body = '// Made by tools/arena-kit/pack.mjs from arena-assets/: do not edit (import with tools/arena-kit/import.mjs, then pack again).\n' +
    `window.LFArenaAssets = {v: 1, assets: ${JSON.stringify(r.assets)}};\n`;
  fs.writeFileSync(OUT, body);
  console.log(`-> js/arena-assets.js (${(body.length / 1024).toFixed(0)} KB)`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
