#!/usr/bin/env node
// Lets a model or picture into the arena catalogue: checks it, measures it, and writes it with its metadata to
// arena-assets/<kind>s/<id>.<ext> + <id>.json. Then `node tools/arena-kit/pack.mjs` puts the catalogue into js/arena-assets.js,
// which the game and the editor read. Nothing in the renderer changes for a new asset.
//
//   node tools/arena-kit/import.mjs <model.glb> --id chem-drum --fit height:44 [--name "Chem drum"] [--rotate 0,180,0]
//        [--pivot bottom-center|center|origin] [--offset 0,0,0] [--no-ground] [--anim clip:Spin|spin:1|bob:1:2|pulse:1|blink:2]
//        [--node NodeName] [--tags lab,metal] [--slots bench,corner] [--source "Meshy"] [--dry]
//   node tools/arena-kit/import.mjs <picture.png|.webp|.jpg> --id my-splat --kind decal|banner [--w 100 --h 30 (banners)]
//   node tools/arena-kit/import.mjs <picture.png> --kind floor --id neon-court --name "Neon Court" [--desc "Few words."] [--rarity common|rare|epic|legendary]
//        [--thumbAt 0 (the inventory's small picture from its far end: 0, the middle: 0.5, or your end: 1)]
//        a painted floor: one picture of the whole playfield, seen from straight above, its far end at the top, twice as long as it
//        is wide. It is fitted to that shape (stretched a little, the rest cut off evenly), shrunk to what a battle shows and
//        written as WebP. Needs sharp, from the node_modules folder the 3D arena is built with (tools/arena3d/build.mjs).
//   node tools/arena-kit/import.mjs <picture.png> --kind ground --id yard-concrete
//        the ground round an arena: one seamless square (shrunk to 1024), laid over and over. --id: the deck it is for (DECKS in
//        js/arena-kit.js). Says so if its edges don't meet.
//   node tools/arena-kit/import.mjs <picture.png> --kind around --id yard-concrete
//        one big picture laid round the arena once, over its ground: 1:2 like a painted floor (1024x2048), the arena standing on the
//        middle of it (AROUND in js/arena-kit.js; the template is arena-assets/guides/around-template.png). See-through parts stay so.
//   node tools/arena-kit/import.mjs --meta arena-assets/props/chem-drum.json [<new file>]   re-measure with the same metadata
//   node tools/arena-kit/import.mjs --all                                                    re-measure everything in arena-assets/
//
// A model that is too heavy, needs a decoder the game doesn't carry (Draco, KTX2) or has separate texture files is refused,
// with what to do about it. Shrink one first with Blender: tools/blender/arena_prep.py.
import fs from 'node:fs';
import os from 'node:os';
import { createRequire } from 'node:module';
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
    if (meta.kind === 'prop') throw new Error('a picture is a decal, a banner or a floor, not a prop');
    const wh = imageSize(bytes);
    if (!wh) throw new Error('could not read the picture\'s size: is it really a PNG, WebP or JPEG?');
    meta.stats = { textures: [wh], bytes: bytes.length };
    if (meta.kind !== 'floor' && Math.max(...wh) > K.BUDGET.asset.tex) throw new Error(`${wh[0]}x${wh[1]} is over ${K.BUDGET.asset.tex}x${K.BUDGET.asset.tex}: make it smaller`);
    if (meta.kind === 'banner' && !(meta.w > 0)) { meta.w = 100; meta.h = +(100 * wh[1] / wh[0]).toFixed(1); }
  } else throw new Error(`${ext || 'no extension'}: the arena takes .glb models and .png, .webp or .jpg pictures`);
  meta.file = meta.id + (ext === '.gltf' ? '.glb' : ext === '.jpeg' ? '.jpg' : ext);
  const v = K.validateAsset(meta);
  if (!v.ok) throw new Error(v.errors.join('; '));
  return { meta, warnings: v.warnings };
}

// A painted floor from a picture as it was drawn (any size, PNG, JPEG or WebP): {bytes: the WebP the game gets, col: its average
// colour, thumb: the inventory's small picture, notes: what was done to it}. Throws if it isn't a floor's shape.
export async function floorPicture(file, o = {}) {
  const K = kit(), L = K.LAYOUT, NM = process.env.LF_NODE_MODULES || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules');
  let sharp; try { sharp = createRequire(path.join(NM, 'x.js'))('sharp'); } catch (e) { throw new Error(`a floor needs sharp to prepare its picture (not found in ${NM}; set LF_NODE_MODULES)`); }
  const raw = await sharp(file).rotate().flatten({ background: '#808080' }).removeAlpha().toColourspace('srgb').png({ compressionLevel: 1 }).toBuffer({ resolveWithObject: true });
  const w0 = raw.info.width, h0 = raw.info.height, r = h0 / w0, notes = [], warnings = [];
  if (r < 1.4 || r > 3) throw new Error(`${w0}x${h0}: a floor is one tall picture, ${L.ratio} times as long as it is wide (${L.w}x${L.h})`);
  // its shape: the part of it that fills 1:2, stretched a little
  const f = K.cover(L.ratio, r), x = Math.round(f.u[0] * w0), y = Math.round(f.v[0] * h0), w = Math.round((f.u[1] - f.u[0]) * w0), h = Math.round((f.v[1] - f.v[0]) * h0);
  if (w < w0 - 1) warnings.push(`${w0}x${h0} is wider than a floor for its length: ${((1 - w / w0) * 50).toFixed(0)}% cut off each side`);
  if (h < h0 - 1) warnings.push(`${w0}x${h0} is longer than a floor for its width: ${((1 - h / h0) * 50).toFixed(0)}% cut off each end`);
  const W = Math.min(L.w, Math.round(Math.min(w, h / L.ratio) / 2) * 2), H = W * L.ratio;
  const pic = await sharp(raw.data).extract({ left: x, top: y, width: Math.min(w, w0 - x), height: Math.min(h, h0 - y) }).resize(W, H, { fit: 'fill', kernel: 'lanczos3' }).png({ compressionLevel: 1 }).toBuffer();
  notes.push(`${w0}x${h0} -> ${W}x${H}`);
  let bytes, q = 90;
  do { bytes = await sharp(pic).webp({ quality: q, effort: 6, smartSubsample: true }).toBuffer(); q -= 6; } while (bytes.length > K.BUDGET.asset.bytes * 0.75 && q >= 60);
  const px = await sharp(pic).resize(1, 1, { fit: 'fill', kernel: 'cubic' }).raw().toBuffer(), hex = '#' + [...px.subarray(0, 3)].map(v => v.toString(16).padStart(2, '0')).join('');
  const thumb = 'data:image/webp;base64,' + (await sharp(pic).extract({ left: 0, top: Math.round((H - W) * (o.thumbAt == null ? 0.5 : o.thumbAt)), width: W, height: W }).resize(160, 160).webp({ quality: 72, effort: 6 }).toBuffer()).toString('base64');   // (its middle, square)
  const g = await sharp(pic).resize(50, 100, { fit: 'fill' }).greyscale().raw().toBuffer(), mean = g.reduce((a, b) => a + b, 0) / g.length / 255;
  if (mean < 0.22) warnings.push(`very dark (${(mean * 100).toFixed(0)}% bright): check the cards' ink and shadows still read on it`);
  return { bytes, col: hex, thumb, notes, warnings };
}

// A ground from a picture: {bytes: the WebP the game gets, seam: how much more its edges differ where they meet than neighbours do inside}
export async function groundPicture(file) {
  const NM = process.env.LF_NODE_MODULES || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules');
  let sharp; try { sharp = createRequire(path.join(NM, 'x.js'))('sharp'); } catch (e) { throw new Error(`a ground needs sharp to prepare its picture (not found in ${NM}; set LF_NODE_MODULES)`); }
  const raw = await sharp(file).rotate().flatten({ background: '#808080' }).removeAlpha().toColourspace('srgb').png({ compressionLevel: 1 }).toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = raw.info; if (Math.abs(w / h - 1) > 0.02) throw new Error(`${w}x${h}: a ground is a square that repeats`);
  const n = Math.min(1024, w), pic = await sharp(raw.data).resize(n, n, { fit: 'fill', kernel: 'lanczos3' }).png({ compressionLevel: 1 }).toBuffer(), d = await sharp(pic).greyscale().raw().toBuffer();
  const gap = (a, b) => { let s = 0; for (let i = 0; i < n; i++) s += Math.abs(d[i * n + a] - d[i * n + b]) + Math.abs(d[a * n + i] - d[b * n + i]); return s / n / 2; };
  let mid = 0; for (let k = 1; k < 32; k++) mid += gap(Math.round(n * k / 32) - 1, Math.round(n * k / 32)) / 31;
  return { bytes: await sharp(pic).webp({ quality: 80, effort: 6, smartSubsample: true }).toBuffer(), seam: gap(n - 1, 0) / Math.max(0.5, mid), size: n };
}

// One big picture round the arena: {bytes, w, h, notes}. Keeps what is see-through
export async function aroundPicture(file) {
  const A = kit().AROUND, NM = process.env.LF_NODE_MODULES || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules');
  let sharp; try { sharp = createRequire(path.join(NM, 'x.js'))('sharp'); } catch (e) { throw new Error(`it needs sharp to prepare its picture (not found in ${NM}; set LF_NODE_MODULES)`); }
  const raw = await sharp(file).rotate().toColourspace('srgb').png({ compressionLevel: 1 }).toBuffer({ resolveWithObject: true }), { width: w, height: h } = raw.info;
  if (Math.abs(h / w / (A.h / A.w) - 1) > 0.04) throw new Error(`${w}x${h}: the picture round an arena is ${A.w}x${A.h}, the template's shape`);
  const W = Math.min(A.w, w), H = Math.round(W * A.h / A.w);
  return { bytes: await sharp(raw.data).resize(W, H, { fit: 'fill', kernel: 'lanczos3' }).webp({ quality: 84, alphaQuality: 90, effort: 6, smartSubsample: true }).toBuffer(), w: W, h: H };
}

const order = ['format', 'id', 'kind', 'name', 'desc', 'rarity', 'file', 'source', 'tags', 'slots', 'fit', 'rotate', 'pivot', 'ground', 'offset', 'anim', 'w', 'h', 'rough', 'metal', 'gloss', 'notes', 'stats', 'col', 'thumb'];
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

async function main() {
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
  if (meta.kind === 'around') {
    if (!kit().CATALOG.decks[meta.id]) { console.error(`${meta.id}: no deck has this id (DECKS in js/arena-kit.js)`); process.exit(1); }
    const p = await aroundPicture(file), to = path.join(ASSETS, 'grounds', meta.id + '-around.webp');
    console.log(`${meta.id} (around): ${p.w}x${p.h}, ${(p.bytes.length / 1024).toFixed(0)} KB${o.dry ? '' : '\n  -> ' + path.relative(ROOT, to)}`);
    if (!o.dry) { fs.mkdirSync(path.dirname(to), { recursive: true }); fs.writeFileSync(to, p.bytes); console.log('now run: node tools/arena-kit/pack.mjs'); }
    return;
  }
  if (meta.kind === 'ground') {
    if (!kit().CATALOG.decks[meta.id]) { console.error(`${meta.id}: no deck has this id (DECKS in js/arena-kit.js)`); process.exit(1); }
    const p = await groundPicture(file), to = path.join(ASSETS, 'grounds', meta.id + '.webp');
    console.log(`${meta.id} (ground): ${p.size}x${p.size}, ${(p.bytes.length / 1024).toFixed(0)} KB${o.dry ? '' : '\n  -> ' + path.relative(ROOT, to)}`);
    if (p.seam > 1.8) console.log(`  ! its edges don't meet (${p.seam.toFixed(1)} times the difference inside it): lines will show where it repeats`);
    if (!o.dry) { fs.mkdirSync(path.dirname(to), { recursive: true }); fs.writeFileSync(to, p.bytes); console.log('now run: node tools/arena-kit/pack.mjs'); }
    return;
  }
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
  for (const k of ['desc', 'rarity']) if (o[k]) meta[k] = String(o[k]);
  for (const k of ['rough', 'metal', 'gloss']) if (o[k]) meta[k] = +o[k];
  let tmp = null;
  try {
    let extra = [];
    if (meta.kind === 'floor' && !(o.meta && !o._[0])) {   // (--meta alone: the picture is as it was) prepared first: what goes into the catalogue is the WebP the game gets
      const p = await floorPicture(file, { thumbAt: o.thumbAt == null ? null : +o.thumbAt });
      tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lf-floor-')); file = path.join(tmp, meta.id + '.webp'); fs.writeFileSync(file, p.bytes);
      meta.col = p.col; meta.thumb = p.thumb; extra = p.warnings;
      if (!meta.rarity) meta.rarity = 'rare';
      console.log(p.notes.join('; '));
    }
    const r = measure(file, meta);
    r.warnings.push(...extra);
    const to = o.dry ? null : write(file, r.meta);
    report(r.meta, r.warnings, to);
    if (!o.dry) console.log('now run: node tools/arena-kit/pack.mjs');
  } catch (e) { console.error(`${meta.id}: not imported: ${e.message}`); process.exitCode = 1; }
  finally { if (tmp) fs.rmSync(tmp, { recursive: true, force: true }); }
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
