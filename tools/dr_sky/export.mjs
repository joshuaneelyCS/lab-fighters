// node export.mjs <folder of the fixed PNGs> <out folder>: the poses in one common frame (her head the same size and in the same
// place in each, cut flat along the bottom, where her speech plate covers it), the two she talks in (waist up, in one frame of their
// own), and the hand, as WebP
import { run, data } from './lib.mjs'; import fs from 'fs';
const [,, dir, out] = process.argv; fs.mkdirSync(out, { recursive: true });
// the pose, how much bigger to draw it, and where its earring is (2x picture px): that lands on the same spot of the frame
const FR = { w: 767, h: 470, ear: [255, 246] }, OUT = 900;
const BIG = { w: 1020, h: 1234, x: 60, y: 5, names: ['talk', 'arms'] };   // (the owner's picture's px; the fixed PNGs are 2x)
const BUST = { smile: ['full.png', 1.14, [497, 408]], cheer: ['cheer.png', 1, [338, 480]], shock: ['shock.png', 1.027, [489, 482]] };
const r = await run(async ({ FR, OUT, B, BIG, big, hand }) => {
  const load = async s => { const i = new Image(); i.src = s; await i.decode(); return i; };
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.round(w); c.height = Math.round(h); const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; return [c, g]; }, o = {};
  for (const k in B) { const [src, z, e] = B[k], i = await load(src), s = OUT / FR.w, [c, g] = mk(OUT, FR.h * s), q = z * s / 2; g.drawImage(i, FR.ear[0] * s - e[0] * q, FR.ear[1] * s - e[1] * q, i.width * q, i.height * q); o[k] = c.toDataURL('image/webp', 0.93); }
  for (const k in big) { const i = await load(big[k]), [c, g] = mk(BIG.w, BIG.h); g.drawImage(i, -BIG.x, -BIG.y, i.width / 2, i.height / 2); o[k] = c.toDataURL('image/webp', 0.92); }
  { const i = await load(hand), w = 300, [c, g] = mk(w, i.height * w / i.width); g.drawImage(i, 0, 0, w, c.height); o.hand = c.toDataURL('image/webp', 0.93); }
  return o;
}, { FR, OUT, B: Object.fromEntries(Object.entries(BUST).map(([k, v]) => [k, [data(dir + v[0]), v[1], v[2]]])), BIG, big: Object.fromEntries(BIG.names.map(k => [k, data(dir + k + '.png')])), hand: data(dir + 'hand.png') });
for (const k in r) { const b = Buffer.from(r[k].split(',')[1], 'base64'); fs.writeFileSync(out + k + '.webp', b); console.log(k, b.length); }
