// The FIGHT button's spray paint, painted. css/type.css has the font (Knewave) and the palette, and type.html shows them; this
// paints a word in that font the way the button has it: white paint shaded lavender toward the bottom of each letter, a thick
// ink outline with a hard shadow under it, drips running off the bottoms of the letters with a drop on the end, and a burst
// of purple splatter behind. For the big moments: the countdown's 3, 2, 1, FIGHT! (index.html, countFx). Everyday text uses
// css/type.css's classes.
//
//   LFSpray.ready              resolves once the font is loaded (a canvas paints text in whatever font is loaded right then)
//   LFSpray.paint(text, o)     a canvas with the word painted on it. o, all optional:
//     size    the letters' size, CSS px (120)          px     canvas pixels to a CSS px (2)
//     fill    [top, bottom]: the paint (Paint White to Lavender)          ink    the outline (Ink)
//     drips   how many (about seven for every ten letters, at least one)
//     splat   the splatter's colour, or null for none (Splat Purple)
//     apart   true: the splatter on a canvas of its own, the same size (.splat), so it can burst on its own
//     caps    false: as written (it is in capitals otherwise, as on the button)
//     seed    any number: the same word with the same seed paints the same every time (by default, from the word)
//   The canvas also says .cssW, .cssH (its size, CSS px) and .cx, .cy (the word's middle in it, CSS px).
window.LFSpray = (() => {
  const FONT = 'Knewave';
  const v = (n, d) => { try { return getComputedStyle(document.documentElement).getPropertyValue(n).trim() || d; } catch (e) { return d; } };
  const ready = (document.fonts && document.fonts.load ? document.fonts.load(`100px '${FONT}'`, 'FIGHT!321').catch(() => null) : Promise.resolve()).then(() => true);
  const has = () => !document.fonts || !document.fonts.check || document.fonts.check(`100px '${FONT}'`, 'FIGHT');
  const hash = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
  function rng(seed) {                 // a small seeded random (xorshift), 0..1
    let s = (seed >>> 0) || 0x9e3779b9;
    return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; };
  }
  const canvas = (w, h, px) => { const c = document.createElement('canvas'); c.width = Math.ceil(w * px); c.height = Math.ceil(h * px); const g = c.getContext('2d'); g.scale(px, px); return [c, g]; };

  function blob(g, x, y, r, R, k = 0.2) {   // a round splat with a wobbly edge
    const n = 16, a0 = R() * 6.283, w = [...Array(n)].map(() => 1 + k * (R() * 2 - 1));
    g.beginPath();
    for (let i = 0; i <= n; i++) {
      const a = a0 + i / n * 6.283, rr = r * w[i % n], ap = a0 + (i - 0.5) / n * 6.283, rp = r * (w[i % n] + w[(i + n - 1) % n]) / 2;
      if (!i) g.moveTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr);
      else g.quadraticCurveTo(x + Math.cos(ap) * rp * 1.08, y + Math.sin(ap) * rp * 1.08, x + Math.cos(a) * rr, y + Math.sin(a) * rr);
    }
    g.fill();
  }
  function splatter(g, box, size, col, R, n) {   // a burst of paint behind the word, as on the button: blobs along it, short spikes thrown off each one with a drop on the end, a mist of dots
    const cx = box.x + box.w / 2, cy = box.y + box.h / 2, blobs = [];
    g.save(); g.fillStyle = col;
    for (let i = 0; i < 3 + n; i++) {
      const t = (i + 0.5) / (3 + n), x = box.x + box.w * (-0.04 + 1.08 * t) + (R() - 0.5) * size * 0.3, y = cy + (R() - 0.5) * box.h * 0.6, r = size * (0.13 + 0.15 * R());
      blobs.push({x, y, r}); g.globalAlpha = 0.86 + 0.14 * R(); blob(g, x, y, r, R, 0.28);
    }
    for (const b of blobs) for (let k = 0, m = 2 + Math.floor(R() * 4); k < m; k++) {   // spikes, mostly away from the word's middle
      const a = Math.atan2((b.y - cy) * 2.2, b.x - cx) + (R() - 0.5) * 2.6, w = b.r * (0.2 + 0.2 * R()), L = size * (0.1 + 0.26 * R());
      const ca = Math.cos(a), sa = Math.sin(a), sx = b.x + ca * b.r * 0.6, sy = b.y + sa * b.r * 0.6, ex = sx + ca * (b.r * 0.4 + L), ey = sy + sa * (b.r * 0.4 + L);
      g.globalAlpha = 0.8 + 0.2 * R();
      g.beginPath(); g.moveTo(sx - sa * w, sy + ca * w); g.quadraticCurveTo((sx + ex) / 2 - sa * w * 0.3, (sy + ey) / 2 + ca * w * 0.3, ex - sa * w * 0.18, ey + ca * w * 0.18);
      g.lineTo(ex + sa * w * 0.18, ey - ca * w * 0.18); g.quadraticCurveTo((sx + ex) / 2 + sa * w * 0.3, (sy + ey) / 2 - ca * w * 0.3, sx + sa * w, sy - ca * w); g.fill();
      g.beginPath(); g.arc(ex, ey, w * (0.45 + 0.4 * R()), 0, 6.283); g.fill();
      if (R() < 0.45) { const d = size * (0.06 + 0.1 * R()); g.beginPath(); g.arc(ex + ca * d, ey + sa * d, w * (0.25 + 0.25 * R()), 0, 6.283); g.fill(); }
    }
    for (let i = 0; i < 22 + n * 6; i++) {   // the mist
      const a = R() * 6.283, d = 0.55 + 0.6 * Math.sqrt(R());
      g.globalAlpha = 0.45 + 0.55 * R();
      g.beginPath(); g.arc(cx + Math.cos(a) * (box.w * 0.5 + size * 0.2) * d, cy + Math.sin(a) * (box.h * 0.5 + size * 0.28) * d, size * (0.008 + 0.022 * R()), 0, 6.283); g.fill();
    }
    g.restore();
  }
  function dripSpots(text, font, W, H, x0, y0, size, n, R) {   // where drips run off: the bottoms of the letters, on flat stretches of paint, apart from each other
    const [mc, mg] = canvas(W, H, 1); mg.font = font; mg.fillStyle = '#000'; mg.fillText(text, x0, y0);
    const d = mg.getImageData(0, 0, mc.width, mc.height).data, w = mc.width, h = mc.height, bot = new Int32Array(w).fill(-1);
    for (let x = 0; x < w; x++) for (let y = h - 1; y >= 0; y--) if (d[(y * w + x) * 4 + 3] > 140) { bot[x] = y; break; }
    const solid = (x, y) => y >= 0 && d[(y * w + x) * 4 + 3] > 140;
    const hw = Math.max(2, Math.round(size * 0.05)), ok = [];
    for (let x = hw; x < w - hw; x++) {
      const b = bot[x]; if (b < 0 || b < y0 - size * 0.14 || b > y0 + size * 0.06) continue;   // the bottoms of letters on the baseline
      if (Math.abs(bot[x - hw] - b) > size * 0.05 || Math.abs(bot[x + hw] - b) > size * 0.05) continue;   // a flat stretch, not an edge or a point
      if (!solid(x, b - Math.round(size * 0.07))) continue;   // with paint above it to run from
      ok.push(x);
    }
    for (let i = ok.length - 1; i > 0; i--) { const j = Math.floor(R() * (i + 1)); [ok[i], ok[j]] = [ok[j], ok[i]]; }
    const gap = Math.max(size * 0.3, (W - 2 * x0) / (n + 1) * 0.55), out = [];
    for (const x of ok) { if (out.length >= n) break; if (out.every(o => Math.abs(o.x - x) >= gap)) out.push({x, y: bot[x]}); }
    return out;
  }
  function dripPath(x, yb, size, R) {  // a drip: a neck out of the letter, a run down, a round drop at its end (and sometimes one falling off it)
    const w = size * (0.06 + 0.035 * R()), L = size * (0.12 + 0.3 * R()), p = new Path2D(), top = yb - w * 0.55;
    p.moveTo(x - w * 0.95, top);
    p.quadraticCurveTo(x - w * 0.5, yb + w * 0.15, x - w * 0.42, yb + w * 0.7);
    p.lineTo(x - w * 0.4, yb + L);
    p.arc(x, yb + L, w * 0.64, Math.PI, 0, true);
    p.lineTo(x + w * 0.42, yb + w * 0.7);
    p.quadraticCurveTo(x + w * 0.5, yb + w * 0.15, x + w * 0.95, top);
    p.closePath();
    if (R() < 0.4) { const fy = yb + L + w * (1.5 + 0.8 * R()); p.moveTo(x + w * 0.36, fy); p.arc(x, fy, w * 0.36, 0, 6.283); }
    return {p, low: yb + L + w * 2.6};
  }

  function paint(text, o = {}) {
    text = o.caps === false ? String(text) : String(text).toUpperCase();   // capitals, as on the button
    const size = o.size || 120, px = o.px || 2, R = rng(o.seed != null ? o.seed : hash(text));
    const fill = o.fill || [v('--sp-paint', '#f7f3ff'), v('--sp-shade', '#cdbdf0')], ink = o.ink || v('--sp-ink', '#0c0614');
    const splatC = o.splat === null ? null : o.splat || v('--sp-splat', '#8a2be2');
    const font = `${size}px '${FONT}', 'Barlow Condensed', system-ui, sans-serif`;
    const mg = document.createElement('canvas').getContext('2d'); mg.font = font;
    const mt = mg.measureText(text), asc = mt.actualBoundingBoxAscent || size * 0.78, desc = mt.actualBoundingBoxDescent || size * 0.08;
    const left = mt.actualBoundingBoxLeft || 0, right = mt.actualBoundingBoxRight || mt.width, tw = left + right, th = asc + desc;
    const ow = size * 0.085, drop = size * 0.065, sx = splatC ? size * 0.55 : 0, sy = splatC ? size * 0.42 : 0;
    const padX = ow + size * 0.06 + sx, padT = ow + size * 0.06 + sy, padB = ow + drop + size * 0.62 + Math.max(0, sy - size * 0.45);   // (the drips hang into the bottom pad)
    const W = Math.ceil(tw + 2 * padX), H = Math.ceil(th + padT + padB), x0 = padX + left, y0 = padT + asc;
    const n = o.drips != null ? o.drips : Math.max(1, Math.round(text.replace(/\s/g, '').length * 0.7));
    const drips = n > 0 ? dripSpots(text, font, W, H, x0, y0, size, n, R).map(s => dripPath(s.x, s.y, size, R)) : [];
    const [cv, g] = canvas(W, H, px);
    const box = {x: padX, y: padT, w: tw, h: th};
    let sc = null;
    if (splatC) {
      if (o.apart) { const [c2, g2] = canvas(W, H, px); splatter(g2, box, size, splatC, R, text.length); sc = c2; }
      else splatter(g, box, size, splatC, R, text.length);
    }
    const shape = (gg, how) => {        // the word and its drips, filled or stroked
      gg.font = font; gg.textBaseline = 'alphabetic'; gg.textAlign = 'left';
      if (how === 'fill') { gg.fillText(text, x0, y0); for (const d of drips) gg.fill(d.p); }
      else { gg.strokeText(text, x0, y0); for (const d of drips) gg.stroke(d.p); }
    };
    g.lineJoin = 'round'; g.lineCap = 'round'; g.miterLimit = 2;
    g.save(); g.translate(0, drop); g.strokeStyle = g.fillStyle = ink; g.lineWidth = ow * 2; shape(g, 'stroke'); shape(g, 'fill'); g.restore();   // the hard shadow under it
    g.strokeStyle = ink; g.lineWidth = ow * 2; shape(g, 'stroke');   // the outline
    const [fc, fg] = canvas(W, H, px), low = Math.max(y0 + desc, ...drips.map(d => d.low));
    const gr = fg.createLinearGradient(0, y0 - asc, 0, low);
    gr.addColorStop(0, fill[0]); gr.addColorStop(Math.min(0.62, th / (low - y0 + asc) * 0.7), fill[0]); gr.addColorStop(1, fill[1]);
    fg.fillStyle = gr; shape(fg, 'fill');   // the paint
    const [bc, bg] = canvas(W, H, px);  // its shading: a band along the bottom of each letter, as if it were thick
    bg.setTransform(1, 0, 0, 1, 0, 0); bg.drawImage(fc, 0, 0); bg.scale(px, px);
    bg.globalCompositeOperation = 'destination-out'; bg.save(); bg.translate(size * 0.012, -size * 0.05); bg.fillStyle = '#000'; shape(bg, 'fill'); bg.restore();
    bg.globalCompositeOperation = 'source-in'; bg.fillStyle = fill[1]; bg.globalAlpha = 0.9; bg.fillRect(0, 0, W, H);
    fg.setTransform(1, 0, 0, 1, 0, 0); fg.globalCompositeOperation = 'source-atop'; fg.drawImage(bc, 0, 0);
    g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(fc, 0, 0);
    return Object.assign(cv, {cssW: W, cssH: H, cx: x0 - left + tw / 2, cy: y0 - asc + th / 2, splat: sc, fontOk: has()});
  }
  return {ready, paint, has, FONT};
})();
