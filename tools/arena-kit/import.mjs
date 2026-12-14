#!/usr/bin/env node
// Lets a model or picture into the arena catalogue: checks it, measures it, and writes it with its metadata to
// arena-assets/<kind>s/<id>.<ext> + <id>.json. Then `node tools/arena-kit/pack.mjs` puts the catalogue into js/arena-assets.js,
// which the game and the editor read. Nothing in the renderer changes for a new asset.
//
//   node tools/arena-kit/import.mjs <model.glb> --id chem-drum --fit height:44 [--name "Chem drum"] [--rotate 0,180,0]
//        [--pivot bottom-center|center|origin] [--offset 0,0,0] [--no-ground] [--anim clip:Spin|spin:1|bob:1:2|pulse:1|blink:2]
//        [--node NodeName] [--tags lab,metal] [--slots bench,corner] [--source "Meshy"] [--dry]
//   node tools/arena-kit/import.mjs <picture.png|.webp|.jpg> --id my-splat --kind decal|banner [--w 100 --h 30 (banners)]
//   node tools/arena-kit/import.mjs --meta arena-assets/props/chem-drum.json [<new file>]   re-measure with the same metadata
//   node tools/arena-kit/import.mjs --all                                                    re-measure everything in arena-assets/
//
// A model that is too heavy, needs a decoder the game doesn't carry (Draco, KTX2) or has separate texture files is refused,
// with what to do about it. Shrink one first with Blender: tools/blender/arena_prep.py.
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { readGLB, stats as glbStats, problems, fitted, imageSize, GLBError } from './glb.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
export const ASSETS = path.join(ROOT, 'arena-assets');

export function kit() {               // the game's own rules (js/arena-kit.js), read the way the page reads them
  if (!globalThis.LFArenaKit) {
    globalThis.window = globalThis;
    for (const f of ['js/camera.js', 'js/arena-kit.js']) vm.runInThisContext(fs.readFileSync(path.join(ROOT, f), 'utf8'), { filename: f });
  }
  return globalThis.LFArenaKit;
}

const num3 = s => { const v = String(s).split(',').map(Number); if (v.length !== 3 || v.some(x => !isFinite(x))) throw new Error(`"${s}" is not three numbers like 0,90,0`); return v; };
function parseAnim(s) {
  if (!s || s === 'none') return null;
  const [kind, a, b] = String(s).split(':');
  if (kind === 'clip') return { clip: a };
  if (!['spin', 'bob', 'pulse', 'blink'].includes(kind)) throw new Error(`--anim ${s}: clip:<name>, spin:<turns a second>, bob:<times a second>:<height>, pulse:<speed> or blink:<speed>`);
  const o = { type: kind };
  if (a) o.speed = +a;
  if (b) o.amp = +b;
  return o;
}

// measure one asset: returns {meta, warnings} or throws with the reasons it can't come in
export function measure(file, meta) {
  const K = kit(), bytes = fs.readFileSync(file), ext = path.extname(file).toLowerCase();
  meta = Object.assign({ format: K.ASSET_FORMAT }, meta);
  if (ext === '.glb' || ext === '.gltf') {
    meta.kind = meta.kind || 'prop';
    if (meta.kind !== 'prop') throw new Error(`a model is a prop, not a ${meta.kind}`);
    let g;
    try { g = readGLB(bytes); } catch (e) { throw new Error(e instanceof GLBError ? e.message : 'could not read it: ' + e.message); }
    const bad = problems(g.json);
    if (bad.length) throw new Error(bad.join('; '));
    const s = glbStats(g.json, g.bin);
    if (!s.box) throw new Error('could not find its size (no mesh bounds)');
    meta.fit = meta.fit || { axis: 'max', size: 40 };
    const f = fitted(s.box, meta.rotate, meta.fit);
    meta.stats = { tris: s.tris, verts: s.verts, meshes: s.meshes, materials: s.materials, textures: s.textures, clips: s.animations,
      bones: s.bones, bytes: bytes.length, size: f.size, scale: +f.scale.toPrecision(5), native: f.native,
      extensions: s.extensionsUsed };
    if (s.bones > K.BUDGET.asset.bones) throw new Error(`${s.bones} bones (at most ${K.BUDGET.asset.bones})`);
  } else if (['.png', '.webp', '.jpg', '.jpeg'].includes(ext)) {
    meta.kind = meta.kind || 'decal';
    if (meta.kind === 'prop') throw new Error('a picture is a decal or a banner, not a prop');
    const wh = imageSize(bytes);
    if (!wh) throw new Error('could not read the picture\'s size: is it really a PNG, WebP or JPEG?');
    meta.stats = { textures: [wh], bytes: bytes.length };
    if (Math.max(...wh) > K.BUDGET.asset.tex) throw new Error(`${wh[0]}x${wh[1]} is over ${K.BUDGET.asset.tex}x${K.BUDGET.asset.tex}: make it smaller`);
    if (meta.kind === 'banner' && !(meta.w > 0)) { meta.w = 100; meta.h = +(100 * wh[1] / wh[0]).toFixed(1); }
  } else throw new Error(`${ext || 'no extension'}: the arena takes .glb models and .png, .webp or .jpg pictures`);
  meta.file = meta.id + (ext === '.gltf' ? '.glb' : ext === '.jpeg' ? '.jpg' : ext);
  const v = K.validateAsset(meta);
  if (!v.ok) throw new Error(v.errors.join('; '));
  return { meta, warnings: v.warnings };
}

const order = ['format', 'id', 'kind', 'name', 'file', 'source', 'tags', 'slots', 'fit', 'rotate', 'pivot', 'ground', 'offset', 'anim', 'w', 'h', 'notes', 'stats'];
const tidy = m => Object.fromEntries(Object.keys(m).sort((a, b) => (order.indexOf(a) + 1 || 99) - (order.indexOf(b) + 1 || 99)).map(k => [k, m[k]]));
const dirOf = kind => path.join(ASSETS, kind + 's');

export function write(file, meta) {
  const d = dirOf(meta.kind); fs.mkdirSync(d, { recursive: true });
  const to = path.join(d, meta.file);
  if (path.resolve(file) !== path.resolve(to)) fs.copyFileSync(file, to);
  fs.writeFileSync(path.join(d, meta.id + '.json'), JSON.stringify(tidy(meta), null, 2) + '\n');
  return to;
}

export function all() {               // every asset's metadata file in arena-assets/
  const out = [];
  if (!fs.existsSync(ASSETS)) return out;
  for (const k of fs.readdirSync(ASSETS)) {
    const d = path.join(ASSETS, k); if (!fs.statSync(d).isDirectory()) continue;
    for (const f of fs.readdirSync(d)) if (f.endsWith('.json')) out.push(path.join(d, f));
  }
  return out.sort();
}

function args(argv) {
  const o = { _: [] };
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith('--no-')) o[a.slice(5)] = false;
    else if (a.startsWith('--')) { const k = a.slice(2), n = argv[i + 1]; if (n == null || n.startsWith('--')) o[k] = true; else { o[k] = n; i++; } }
    else o._.push(a);
  }
  return o;
}

function report(meta, warnings, to) {
  const s = meta.stats;
  const what = meta.kind === 'prop'
    ? `${s.tris} triangles, ${s.materials} materials, textures ${s.textures.map(t => t.join('x')).join(' ') || 'none'}, ${(s.bytes / 1024).toFixed(0)} KB; in the arena ${s.size.map(v => v.toFixed(1)).join(' x ')} (w x h x d)${s.clips.length ? ', animations ' + s.clips.join(', ') : ''}`
    : `${s.textures[0].join('x')} picture, ${(s.bytes / 1024).toFixed(0)} KB${meta.kind === 'banner' ? `, ${meta.w} x ${meta.h} on the wall` : ''}`;
  console.log(`${meta.id} (${meta.kind}): ${what}${to ? '\n  -> ' + path.relative(ROOT, to) : ''}`);
  for (const w of warnings) console.log('  ! ' + w);
}

function main() {
  const o = args(process.argv.slice(2));
  if (o.all) {
    let bad = 0;
    for (const j of all()) {
      const meta = JSON.parse(fs.readFileSync(j, 'utf8')), file = path.join(path.dirname(j), meta.file);
      try { const r = measure(file, meta); write(file, r.meta); report(r.meta, r.warnings); }
      catch (e) { bad++; console.error(`${meta.id}: ${e.message}`); }
    }
    process.exit(bad ? 1 : 0);
  }
  let meta = {}, file = o._[0];
  if (o.meta) { meta = JSON.parse(fs.readFileSync(o.meta, 'utf8')); if (!file) file = path.join(path.dirname(o.meta), meta.file); }
  if (!file) { console.error('usage: node tools/arena-kit/import.mjs <model.glb|picture.png> --id <id> [--fit height:44] ... (see the top of this file)'); process.exit(2); }
  if (o.id) meta.id = String(o.id);
  if (!meta.id) meta.id = kit().slug(path.basename(file).replace(/\.[^.]+$/, ''));
  if (o.kind) meta.kind = o.kind;
  if (o.name) meta.name = o.name;
  if (o.source) meta.source = o.source;
  if (o.tags) meta.tags = String(o.tags).split(',').filter(Boolean);
  if (o.slots) meta.slots = String(o.slots).split(',').filter(Boolean);
  if (o.fit) { const [axis, size] = String(o.fit).split(':'); meta.fit = { axis, size: +size }; }
  if (o.rotate) meta.rotate = num3(o.rotate);
  if (o.pivot) meta.pivot = o.pivot;
  if (o.offset) meta.offset = num3(o.offset);
  if (o.ground === false) meta.ground = false;
  if (o.anim !== undefined) { const a = parseAnim(o.anim); if (a) { if (o.node) a.node = o.node; meta.anim = a; } else delete meta.anim; }
  if (o.w) meta.w = +o.w;
  if (o.h) meta.h = +o.h;
  if (o.notes) meta.notes = o.notes;
  try {
    const r = measure(file, meta);
    const to = o.dry ? null : write(file, r.meta);
    report(r.meta, r.warnings, to);
    if (!o.dry) console.log('now run: node tools/arena-kit/pack.mjs');
  } catch (e) { console.error(`${meta.id}: not imported: ${e.message}`); process.exit(1); }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
