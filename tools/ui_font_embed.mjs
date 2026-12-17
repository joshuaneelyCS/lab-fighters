#!/usr/bin/env node
// Puts the game's clean typeface into css/type.css as data, so it works offline in the app and on file://. It is Exo, in three
// weights: 700, 800 and 900 (Copyright (c) 2011 Natanael Gama, SIL Open Font License 1.1, its licence in css/fonts/Exo-OFL.txt).
// The fonts go in whole: only packed as woff2, which loses nothing, so they may keep their reserved name.
// One sign is ours: Exo's × is so small it reads as an asterisk beside a number (×2), so a little font with nothing but a × as
// tall as it should be, one for each weight, stands in front of it for that character alone (cross(), unicode-range in type.css).
//
//   node tools/ui_font_embed.mjs [folder]     (the folder with Exo-Bold.otf, Exo-ExtraBold.otf and Exo-Black.otf; by default
//                                              source_assets/fonts, which is not in git)
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';
import { fileURLToPath } from 'url';

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), DIR = process.argv[2] || path.join(ROOT, 'source_assets/fonts'), CSS = path.join(ROOT, 'css/type.css');
const KNOWN = ['cmap', 'head', 'hhea', 'hmtx', 'maxp', 'name', 'OS/2', 'post', 'cvt ', 'fpgm', 'glyf', 'loca', 'prep', 'CFF ', 'VORG', 'EBDT', 'EBLC', 'gasp', 'hdmx', 'kern', 'LTSH', 'PCLT', 'VDMX', 'vhea', 'vmtx', 'BASE', 'GDEF', 'GPOS', 'GSUB'];
const b128 = n => { const o = [n & 127]; while (n >>>= 7) o.unshift(n & 127 | 128); return Buffer.from(o); };

function woff2(b) {                  // an .otf with PostScript outlines (CFF): its tables one after another, packed with Brotli
  if (b.toString('latin1', 0, 4) !== 'OTTO') throw new Error('not an OpenType font with CFF outlines');
  const T = [];
  for (let i = 0; i < b.readUInt16BE(4); i++) { const o = 12 + i * 16, tag = b.toString('latin1', o, o + 4); if (tag !== 'DSIG') T.push({tag, d: Buffer.from(b.subarray(b.readUInt32BE(o + 8), b.readUInt32BE(o + 8) + b.readUInt32BE(o + 12)))}); }   // (a signature doesn't hold for a repacked font)
  const head = T.find(t => t.tag === 'head').d; head.writeUInt16BE(head.readUInt16BE(16) | 0x800, 16);   // "repacked without loss"
  const dir = Buffer.concat(T.map(t => { const k = KNOWN.indexOf(t.tag); return Buffer.concat([Buffer.from([k < 0 ? 63 : k]), k < 0 ? Buffer.from(t.tag, 'latin1') : Buffer.alloc(0), b128(t.d.length)]); }));
  const raw = Buffer.concat(T.map(t => t.d)), data = zlib.brotliCompressSync(raw, {params: {[zlib.constants.BROTLI_PARAM_MODE]: zlib.constants.BROTLI_MODE_FONT, [zlib.constants.BROTLI_PARAM_QUALITY]: 11, [zlib.constants.BROTLI_PARAM_LGWIN]: 22, [zlib.constants.BROTLI_PARAM_SIZE_HINT]: raw.length}});
  const h = Buffer.alloc(48), end = 48 + dir.length + data.length, pad = (4 - end % 4) % 4;
  h.write('wOF2', 0, 'latin1'); h.write('OTTO', 4, 'latin1'); h.writeUInt32BE(end + pad, 8); h.writeUInt16BE(T.length, 12);
  h.writeUInt32BE(12 + 16 * T.length + T.reduce((s, t) => s + (t.d.length + 3 & ~3), 0), 16); h.writeUInt32BE(data.length, 20); h.writeUInt16BE(1, 24);
  return Buffer.concat([h, dir, data, Buffer.alloc(pad)]);
}

// a TrueType font of one glyph: a × made of two crossed bars, t thick, its middle halfway up the figures. r: from its middle to the ends of its bars
function cross(t, r = 285, mid = 345, side = 46) {
  const h = t / 2, q = Math.SQRT1_2, R = r * q + h * q, cx = side + R, adv = Math.round(2 * R + 2 * side);
  const P = [[h, r], [h, h], [r, h], [r, -h], [h, -h], [h, -r], [-h, -r], [-h, -h], [-r, -h], [-r, h], [-h, h], [-h, r]].map(([x, y]) => [Math.round(cx + (x - y) * q), Math.round(mid + (x + y) * q)]).reverse();
  const turn = P.reduce((s, [x, y], i) => { const [a, b] = P[(i + 1) % 12]; return s + x * b - a * y; }, 0); if (turn > 0) P.reverse();   // (clockwise: filled)
  const x0 = Math.min(...P.map(p => p[0])), x1 = Math.max(...P.map(p => p[0])), y0 = Math.min(...P.map(p => p[1])), y1 = Math.max(...P.map(p => p[1]));
  const w16 = (...a) => { const b = Buffer.alloc(a.length * 2); a.forEach((v, i) => b.writeUInt16BE(v & 0xffff, i * 2)); return b; }, w32 = (...a) => { const b = Buffer.alloc(a.length * 4); a.forEach((v, i) => b.writeUInt32BE(v >>> 0, i * 4)); return b; };
  const deltas = k => w16(...P.map((p, i) => p[k] - (i ? P[i - 1][k] : 0)));
  let glyf = Buffer.concat([w16(1, x0, y0, x1, y1, 11, 0), Buffer.alloc(12, 1), deltas(0), deltas(1)]); if (glyf.length % 4) glyf = Buffer.concat([glyf, Buffer.alloc(4 - glyf.length % 4)]);
  const name = 'Bad Chemistry Cross', nm = Buffer.from(name, 'utf16le').swap16(), ids = [1, 4, 6];
  const T = {
    'OS/2': Buffer.concat([w16(4, adv, 900, 5, 0, 650, 700, 0, 140, 650, 700, 0, 480, 50, 300, 0), Buffer.alloc(10), w32(2, 0, 0, 0), Buffer.from('BCHM'), w16(0x40, 0xd7, 0xd7, 750, -250, 0, 950, 250), w32(1, 0), w16(500, 700, 0, 0xd7, 1)]),
    cmap: Buffer.concat([w16(0, 1, 3, 1), w32(12), w16(4, 32, 0, 4, 4, 1, 0, 0xd7, 0xffff, 0, 0xd7, 0xffff, (1 - 0xd7) & 0xffff, 1, 0, 0)]),
    glyf, head: Buffer.concat([w32(0x10000, 0x10000, 0, 0x5f0f3cf5), w16(3, 1000), Buffer.alloc(16), w16(x0, y0, x1, y1, 0, 8, 2, 1, 0)]),
    hhea: Buffer.concat([w32(0x10000), w16(950, -250, 0, adv, x0, adv - x1, x1, 1, 0, 0, 0, 0, 0, 0, 0, 2)]), hmtx: w16(adv, 0, adv, x0), loca: w32(0, 0, glyf.length),
    maxp: Buffer.concat([w32(0x10000), w16(2, 12, 1, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0)]), name: Buffer.concat([w16(0, 3, 42), ...ids.map(i => w16(3, 1, 0x409, i, nm.length, 0)), nm]), post: Buffer.concat([w32(0x30000, 0), w16(-100, 50), w32(0, 0, 0, 0, 0)]),
  };
  const tags = Object.keys(T).sort((a, b) => a < b ? -1 : 1), sum = b => { let s = 0; for (let i = 0; i < b.length; i += 4) s = (s + ((b[i] << 24 | (b[i + 1] || 0) << 16 | (b[i + 2] || 0) << 8 | (b[i + 3] || 0)) >>> 0)) >>> 0; return s; };
  const n = tags.length, e = Math.floor(Math.log2(n)), dir = [], body = []; let at = 12 + 16 * n;
  for (const k of tags) { const d = T[k]; dir.push(Buffer.concat([Buffer.from(k.padEnd(4)), w32(sum(d), at, d.length)])); const p = Buffer.concat([d, Buffer.alloc((4 - d.length % 4) % 4)]); body.push(p); at += p.length; }
  const font = Buffer.concat([w32(0x10000), w16(n, 16 << e, e, n * 16 - (16 << e)), ...dir, ...body]), hd = 12 + 16 * n + tags.slice(0, tags.indexOf('head')).reduce((s, k) => s + (T[k].length + 3 & ~3), 0);
  font.writeUInt32BE((0xb1b0afba - sum(font)) >>> 0, hd + 8); return font;
}

let css = fs.readFileSync(CSS, 'utf8');
for (const [file, weight] of [['Exo-Bold.otf', '100 700'], ['Exo-ExtraBold.otf', '800'], ['Exo-Black.otf', '900']]) {
  const w = woff2(fs.readFileSync(path.join(DIR, file))), pat = new RegExp(`(@font-face\\{font-family:'Exo';font-weight:${weight};[^}]*src:url\\(data:font/woff2;base64,)[^)]*(\\))`);
  if (!pat.test(css)) throw new Error(`css/type.css: no @font-face for Exo ${weight} to fill`);
  css = css.replace(pat, (m, a, z) => a + w.toString('base64') + z); console.log(`Exo ${weight}: ${w.length} bytes of woff2`);
}
for (const [weight, t] of [['100 700', 98], ['800', 112], ['900', 126]]) {
  const w = cross(t), pat = new RegExp(`(@font-face\\{font-family:'Exo';font-weight:${weight};[^}]*unicode-range:U\\+D7;src:url\\(data:font/ttf;base64,)[^)]*(\\))`);
  if (!pat.test(css)) throw new Error(`css/type.css: no @font-face for the × at ${weight} to fill`);
  css = css.replace(pat, (m, a, z) => a + w.toString('base64') + z);
}
fs.writeFileSync(CSS, css);
