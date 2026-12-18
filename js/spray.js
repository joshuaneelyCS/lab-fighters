// The game's lettering, painted big. css/type.css has the faces (Exo for words, the owner's drip alphabet for buttons) and the
// palette, and type.html shows them; this paints a word for the big moments (the countdown's 3, 2, 1, FIGHT! and the knockout
// lines: index.html, countFx, koFx): Exo at its heaviest, white with a thick ink outline and a hard ink shadow under it, and a
// burst of purple splatter behind that can burst on its own. With drip: true it is graffiti, in the owner's drip letters, for the
// walls of the victory films (js/cine.js). Everyday text uses the fonts straight from css/type.css.
//
//   LFSpray.ready              resolves once the font is loaded (a canvas paints text in whatever font is loaded right then)
//   LFSpray.paint(text, o)     a canvas with the word painted on it, in capitals. o, all optional:
//     size    the font size, CSS px (120): capitals stand about 0.7 of it         px     canvas pixels to a CSS px (2)
//     ink     the outline and the shadow (Ink)
//     drip    true: graffiti, in the owner's drip letters (their own ink, drips and splatter already on them)
//     splat   the burst's colour, or null for none (Splat Purple)
//     apart   true: the burst on a canvas of its own, the same size (.splat), so it can burst on its own; without it, the
//             letters' own splatter only
//     seed    any number: the same word with the same seed paints the same every time (by default, from the word)
//   The canvas also says .cssW, .cssH (its size, CSS px), .tw (the word's width, CSS px) and .cx, .cy (the middle of the
//   word's capitals in it, CSS px: the drips hang below).
window.LFSpray = (() => {
  const FONT = 'Exo', CAP = 0.68;   // (a capital's height, in em, for the drip letters; Exo's is measured)
  const v = (n, d) => { try { return getComputedStyle(document.documentElement).getPropertyValue(n).trim() || d; } catch (e) { return d; } };
  const ready = (document.fonts && document.fonts.load ? Promise.all([document.fonts.load(`900 100px '${FONT}'`, 'FIGHT!321'), document.fonts.load("100px 'Drip'", 'FIGHT!321')]).catch(() => null) : Promise.resolve()).then(() => true);
  const has = () => !document.fonts || !document.fonts.check || document.fonts.check(`900 100px '${FONT}'`, 'FIGHT');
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
  function paint(text, o = {}) {
    text = String(text).toUpperCase();
    const size = o.size || 120, px = o.px || 2, R = rng(o.seed != null ? o.seed : hash(text));
    const ink = o.ink || v('--sp-ink', '#0c0614'), splatC = !o.apart || o.splat === null ? null : o.splat || v('--sp-splat', '#8a2be2');
    const drip = !!o.drip, font = drip ? `${size}px 'Drip', 'Knewave', 'Barlow Condensed', system-ui, sans-serif` : `900 ${size}px '${FONT}', 'Barlow Condensed', system-ui, sans-serif`;
    const mg = document.createElement('canvas').getContext('2d'); mg.font = font;
    const cap = drip ? CAP : (mg.measureText('H').actualBoundingBoxAscent || size * 0.7) / size, line = drip ? 0 : size * 0.13;   // line: the ink outline, half of it outside the letters
    const mt = mg.measureText(text), asc = mt.actualBoundingBoxAscent || size * 0.8, desc = mt.actualBoundingBoxDescent || size * 0.2;
    const left = mt.actualBoundingBoxLeft || 0, right = mt.actualBoundingBoxRight || mt.width, tw = left + right, th = asc + desc;
    const drop = size * 0.05, sx = splatC ? size * 0.5 : 0, sy = splatC ? size * 0.32 : 0;   // (the letters' pictures already hold their drips and splatter)
    const padX = size * 0.04 + line / 2 + sx, padT = size * 0.04 + line / 2 + sy, padB = drop + size * 0.04 + line / 2 + sy;
    const W = Math.ceil(tw + 2 * padX), H = Math.ceil(th + padT + padB), x0 = padX + left, y0 = padT + asc;
    const [cv, g] = canvas(W, H, px);
    let sc = null;
    if (splatC) { const [c2, g2] = canvas(W, H, o.splatPx || px);   // (splatPx: its own sharpness; soft paint needs fewer pixels than letters)
      splatter(g2, {x: padX, y: y0 - size * cap, w: tw, h: size * cap}, size * 0.8, splatC, R, text.length); sc = c2; }
    const [hc, hg] = canvas(W, H, px);   // the hard shadow: the word's shape in ink, a little below it
    hg.font = font; hg.lineJoin = 'round'; hg.lineWidth = line; hg.fillText(text, x0, y0 + drop); if (line) hg.strokeText(text, x0, y0 + drop);
    hg.setTransform(1, 0, 0, 1, 0, 0); hg.globalCompositeOperation = 'source-in'; hg.fillStyle = ink; hg.fillRect(0, 0, hc.width, hc.height);
    g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(hc, 0, 0); g.scale(px, px); hc.width = hc.height = 1;   // (its pixels go now, not when Safari next tidies up)
    g.font = font; g.textBaseline = 'alphabetic'; g.textAlign = 'left';
    if (line) {                        // the outline, then the letters: white, going a little lavender toward the foot
      g.lineJoin = 'round'; g.lineWidth = line; g.strokeStyle = ink; g.strokeText(text, x0, y0);
      const f = g.createLinearGradient(0, y0 - size * cap, 0, y0); f.addColorStop(0, '#ffffff'); f.addColorStop(0.55, v('--sp-paint', '#f7f3ff')); f.addColorStop(1, v('--sp-shade', '#cdbdf0')); g.fillStyle = f;
    }
    g.fillText(text, x0, y0);
    return Object.assign(cv, {cssW: W, cssH: H, tw, cx: x0 - left + tw / 2, cy: y0 - size * cap / 2, splat: sc, fontOk: has()});
  }
  return {ready, paint, has, FONT};
})();
