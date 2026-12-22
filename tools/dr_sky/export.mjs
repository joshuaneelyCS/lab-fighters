// node export.mjs <folder of the fixed PNGs> <out folder>: every pose waist up in one frame (her head and belt in the same place in
// each, cut flat along the bottom, where her speech plate covers it), and the hand, as WebP
import { run, data } from './lib.mjs'; import fs from 'fs';
const [,, dir, out] = process.argv; fs.mkdirSync(out, { recursive: true });
const BIG = { w: 1020, h: 1234, x: 60, y: 5, names: ['talk', 'arms'], body: ['cheer', 'shock'] };   // (the owner's picture's px; the fixed PNGs are 2x)
const r = await run(async ({ BIG, big, hand, body }) => {
  const load = async s => { const i = new Image(); i.src = s; await i.decode(); return i; };
  const mk = (w, h) => { const c = document.createElement('canvas'); c.width = Math.round(w); c.height = Math.round(h); const g = c.getContext('2d'); g.imageSmoothingQuality = 'high'; return [c, g]; }, o = {};
  for (const k in big) { const i = await load(big[k]), [c, g] = mk(BIG.w, BIG.h); g.drawImage(i, -BIG.x, -BIG.y, i.width / 2, i.height / 2); o[k] = c.toDataURL('image/webp', 0.92); }
  for (const k in body) { const i = await load(body[k]), [c, g] = mk(BIG.w, BIG.h); g.drawImage(i, 0, 0, BIG.w, BIG.h); o[k] = c.toDataURL('image/webp', 0.92); }   // (in that frame already)
  { const i = await load(hand), w = 300, [c, g] = mk(w, i.height * w / i.width); g.drawImage(i, 0, 0, w, c.height); o.hand = c.toDataURL('image/webp', 0.93); }
  return o;
}, { BIG, body: Object.fromEntries(BIG.body.map(k => [k, data(dir + k + '-body.png')])), big: Object.fromEntries(BIG.names.map(k => [k, data(dir + k + '.png')])), hand: data(dir + 'hand.png') });
for (const k in r) { const b = Buffer.from(r[k].split(',')[1], 'base64'); fs.writeFileSync(out + k + '.webp', b); console.log(k, b.length); }
