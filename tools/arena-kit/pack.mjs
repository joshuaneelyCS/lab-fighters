#!/usr/bin/env node
// Puts the arena catalogue (arena-assets/) into js/arena-assets.js, the one file the game and the editor load: every asset's
// metadata with its model (glb) or picture (img) inside as base64, so it works from file:// and in the iPhone app alike.
// Every asset is checked again (tools/arena-kit/import.mjs measure) and anything wrong stops the pack, so the game never gets
// an asset it would refuse. The file is only loaded when the modular arena is on.
//
// Painted floors (arena-assets/floors/) go apart, since the game must know them from the start but only needs the picture of the
// one that is on: js/arena-floors.js lists them (name, rarity, small picture), and js/arena-floors/<id>.js holds each picture.
// The grounds that are pictures (arena-assets/grounds/<deck>.webp, and <deck>-around.webp for one big picture laid on it) go the same way, into js/arena-floors/ground-<deck>.js.
// index.html's link to the list is stamped with its contents, so browsers fetch it again when a floor is added.
//
//   node tools/arena-kit/pack.mjs          check and write js/arena-assets.js, js/arena-floors.js and js/arena-floors/
//   node tools/arena-kit/pack.mjs --check  check only
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { all, measure, kit, ASSETS } from './import.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const OUT = path.join(ROOT, 'js/arena-assets.js');
const FLOORS = path.join(ROOT, 'js/arena-floors.js'), PICS = path.join(ROOT, 'js/arena-floors'), PAGE = path.join(ROOT, 'index.html');
const sha = s => crypto.createHash('sha256').update(s).digest('hex').slice(0, 10);
const PACK_WARN = 2.5 * 1024 * 1024;
const MIME = { '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg' };

export function pack() {
  const assets = {}, floors = {}, errors = [], warnings = [];
  let bytes = 0;
  for (const j of all()) {
    let meta;
    try { meta = JSON.parse(fs.readFileSync(j, 'utf8')); } catch (e) { errors.push(`${path.relative(ROOT, j)}: not JSON: ${e.message}`); continue; }
    const file = path.join(path.dirname(j), meta.file || '');
    if (!meta.file || !fs.existsSync(file)) { errors.push(`${meta.id}: its file ${meta.file} is missing`); continue; }
    if (assets[meta.id] || floors[meta.id]) { errors.push(`${meta.id}: two assets have this id`); continue; }
    try {
      const r = measure(file, meta);
      if (JSON.stringify(r.meta.stats) !== JSON.stringify(meta.stats)) warnings.push(`${meta.id}: its stats were out of date (re-measured; run import.mjs --all to save them)`);
      r.warnings.forEach(w => warnings.push(`${meta.id}: ${w}`));
      const b = fs.readFileSync(file);
      if (r.meta.kind === 'floor') { floors[meta.id] = { meta: r.meta, img: `data:${MIME[path.extname(file)]};base64,${b.toString('base64')}`, v: sha(b), bytes: b.length }; continue; }
      bytes += b.length;
      const e = Object.assign({}, r.meta);
      if (e.kind === 'prop') e.glb = b.toString('base64');
      else e.img = `data:${MIME[path.extname(file)]};base64,${b.toString('base64')}`;
      assets[e.id] = e;
    } catch (e) { errors.push(`${meta.id}: ${e.message}`); }
  }
  if (bytes > PACK_WARN) warnings.push(`the catalogue is ${(bytes / 1048576).toFixed(1)} MB: the arena waits for all of it`);
  return { assets, floors, errors, warnings, bytes };
}

function main() {
  kit();
  const r = pack(), ids = Object.keys(r.assets);
  for (const w of r.warnings) console.log('! ' + w);
  if (r.errors.length) { for (const e of r.errors) console.error('x ' + e); console.error(`not packed: ${r.errors.length} asset(s) need fixing`); process.exit(1); }
  console.log(`${ids.length} assets, ${(r.bytes / 1024).toFixed(0)} KB: ${ids.join(', ')}`);
  const fl = Object.values(r.floors);
  console.log(`${fl.length} painted floors${fl.length ? `, ${(fl.reduce((a, f) => a + f.bytes, 0) / 1024).toFixed(0)} KB: ${Object.keys(r.floors).join(', ')}` : ''}`);
  if (process.argv.includes('--check')) return;
  const body = '// Made by tools/arena-kit/pack.mjs from arena-assets/: do not edit (import with tools/arena-kit/import.mjs, then pack again).\n' +
    `window.LFArenaAssets = {v: 1, assets: ${JSON.stringify(r.assets)}};\n`;
  fs.writeFileSync(OUT, body);
  console.log(`-> js/arena-assets.js (${(body.length / 1024).toFixed(0)} KB)`);
  const made = '// Made by tools/arena-kit/pack.mjs from arena-assets/floors/: do not edit (import with tools/arena-kit/import.mjs, then pack again).\n';
  const gd = path.join(ASSETS, 'grounds'), grounds = (fs.existsSync(gd) ? fs.readdirSync(gd) : []).filter(f => f.endsWith('.webp')).sort().map(f => { const b = fs.readFileSync(path.join(gd, f)); return { id: f.slice(0, -5), v: sha(b), img: `data:image/webp;base64,${b.toString('base64')}` }; });
  const list = fl.map(f => ({ id: f.meta.id, name: f.meta.name, desc: f.meta.desc, rarity: f.meta.rarity, rough: f.meta.rough, metal: f.meta.metal, gloss: f.meta.gloss, col: f.meta.col, v: f.v, thumb: f.meta.thumb }));
  const fbody = made + `LFArenaKit.addFloors([${list.map(m => '\n  ' + JSON.stringify(m)).join(',')}${list.length ? '\n' : ''}]);\n` + (grounds.length ? `LFArenaKit.addGrounds(${JSON.stringify([...new Set(grounds.map(g => g.id.replace(/-around$/, '')))].map(id => ({ id, v: (grounds.find(g => g.id === id) || {}).v, around: (grounds.find(g => g.id === id + '-around') || {}).v })))});\n` : '');
  fs.writeFileSync(FLOORS, fbody);
  fs.rmSync(PICS, { recursive: true, force: true });
  if (fl.length || grounds.length) fs.mkdirSync(PICS, { recursive: true });
  for (const g of grounds) fs.writeFileSync(path.join(PICS, 'ground-' + g.id + '.js'), made + `(window.LFFloorPics = window.LFFloorPics || {})[${JSON.stringify('ground-' + g.id)}] = ${JSON.stringify(g.img)};\n`);
  for (const f of fl) fs.writeFileSync(path.join(PICS, f.meta.id + '.js'), made + `(window.LFFloorPics = window.LFFloorPics || {})[${JSON.stringify(f.meta.id)}] = ${JSON.stringify(f.img)};\n`);
  const page = fs.readFileSync(PAGE, 'utf8'), tag = /(<script src="js\/arena-floors\.js\?v=)[^"]*(")/;
  if (!tag.test(page)) throw new Error('index.html: no <script src="js/arena-floors.js?v=..."> to stamp');
  const next = page.replace(tag, (m, a, b) => a + sha(fbody) + b);
  if (next !== page) fs.writeFileSync(PAGE, next);
  console.log(`-> js/arena-floors.js (${(fbody.length / 1024).toFixed(0)} KB)${fl.length ? ` and ${fl.length} pictures in js/arena-floors/` : ''}`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
