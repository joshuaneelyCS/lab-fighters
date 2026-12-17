// Pictures the progression cases are made of, painted once on small canvases as the screen opens: brushed and scuffed gunmetal, the
// dim lab behind the glass (soft because it is painted tiny and stretched), and the spray paint on the cases' back walls.
import { CanvasTexture, SRGBColorSpace, NoColorSpace, RepeatWrapping, LinearFilter } from 'three';

export const seeded = n => () => (n = (n * 9301 + 49297) % 233280) / 233280;
const sheet = (w, h = w) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; };
export function tex(cv, color, rep) {
  const t = new CanvasTexture(cv); t.colorSpace = color ? SRGBColorSpace : NoColorSpace; t.anisotropy = 4;
  if (rep) { t.wrapS = t.wrapT = RepeatWrapping; t.repeat.set(rep, rep); }
  return t;
}

// worn gunmetal: {map, rough}: mottled, brushed one way, scuffed and nicked where hands and tools have been
export function metal(seed = 3) {
  const n = 512, [M, m] = sheet(n), [R, r] = sheet(n), rnd = seeded(seed * 977 + 11);
  m.fillStyle = '#b9bdc4'; m.fillRect(0, 0, n, n); r.fillStyle = 'rgb(128,128,128)'; r.fillRect(0, 0, n, n);
  for (let i = 0; i < 260; i++) {          // mottling, large and soft
    const x = rnd() * n, y = rnd() * n, q = 14 + rnd() * 70, d = rnd() > 0.5, g = m.createRadialGradient(x, y, 0, x, y, q), c = d ? '255,255,255' : '12,18,24';
    g.addColorStop(0, `rgba(${c},${0.05 + 0.07 * rnd()})`); g.addColorStop(1, `rgba(${c},0)`); m.fillStyle = g; m.fillRect(x - q, y - q, q * 2, q * 2);
    const h = r.createRadialGradient(x, y, 0, x, y, q); h.addColorStop(0, `rgba(${d ? '70,70,70' : '215,215,215'},.16)`); h.addColorStop(1, 'rgba(128,128,128,0)'); r.fillStyle = h; r.fillRect(x - q, y - q, q * 2, q * 2);
  }
  for (let i = 0; i < 900; i++) {          // brushed
    const y = rnd() * n, x = rnd() * n, l = 30 + rnd() * 160; m.fillStyle = `rgba(${rnd() > 0.5 ? '255,255,255' : '0,6,12'},${0.02 + 0.05 * rnd()})`; m.fillRect(x, y, l, 1);
  }
  for (let i = 0; i < 70; i++) {           // scratches, bright and smooth
    const x = rnd() * n, y = rnd() * n, a = rnd() * 6.28, l = 8 + rnd() * 52; m.strokeStyle = `rgba(255,255,255,${0.1 + 0.24 * rnd()})`; m.lineWidth = 0.6 + rnd();
    m.beginPath(); m.moveTo(x, y); m.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); m.stroke();
    r.strokeStyle = 'rgba(40,40,40,.5)'; r.lineWidth = 1; r.beginPath(); r.moveTo(x, y); r.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); r.stroke();
  }
  for (let i = 0; i < 60; i++) { m.fillStyle = `rgba(8,12,16,${0.18 + 0.3 * rnd()})`; m.beginPath(); m.ellipse(rnd() * n, rnd() * n, 1 + rnd() * 4, 0.8 + rnd() * 2, rnd() * 3, 0, 7); m.fill(); }
  return { map: tex(M, true, 1), rough: tex(R, false, 1) };
}

// the dim lab behind the glass: shelves of bottles, a lamp or two, all out of focus. w x h small; whoever shows it stretches it.
export function lab(cv, seed = 1, o = {}) {
  const w = cv.width, h = cv.height, [S, g] = sheet(w, h), rnd = seeded(seed * 613 + 5), px = w / 100;
  const b = g.createLinearGradient(0, 0, 0, h); b.addColorStop(0, o.top || '#0d3a37'); b.addColorStop(0.55, o.mid || '#0a2e2e'); b.addColorStop(1, o.low || '#051c1e'); g.fillStyle = b; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 5; i++) { g.fillStyle = `rgba(${rnd() > 0.5 ? '20,70,66' : '2,12,14'},.4)`; const x = rnd() * w; g.fillRect(x, 0, (3 + rnd() * 9) * px, h); }   // panels of the far wall
  const shelf = (x0, x1, y, hue) => {
    g.fillStyle = 'rgba(40,96,92,.5)'; g.fillRect(x0, y, x1 - x0, 1.3 * px); g.fillStyle = 'rgba(0,8,9,.6)'; g.fillRect(x0, y + 1.3 * px, x1 - x0, 2 * px);
    for (let x = x0 + 2 * px; x < x1 - 5 * px; x += (6 + rnd() * 5) * px) {
      const bw = (3.4 + rnd() * 2.6) * px, bh = (8 + rnd() * 9) * px, c = hue || (rnd() < 0.55 ? '214,26,150' : rnd() < 0.5 ? '96,30,190' : '40,190,170');
      g.fillStyle = 'rgba(70,130,126,.3)'; g.fillRect(x, y - bh, bw, bh); g.fillRect(x + bw * 0.3, y - bh * 1.28, bw * 0.4, bh * 0.3);
      g.fillStyle = `rgba(${c},${0.42 + 0.3 * rnd()})`; g.fillRect(x, y - bh * (0.4 + 0.3 * rnd()), bw, bh * 0.45);
    }
  };
  for (const s of o.shelves || [[-0.05, 0.24, 0.34], [0.78, 1.06, 0.5], [-0.05, 0.2, 0.62]]) shelf(s[0] * w, s[1] * w, s[2] * h);
  const lamp = (x, y, l, a, c) => { g.save(); g.translate(x * w, y * h); g.rotate(a); g.fillStyle = `rgba(${c},.85)`; g.fillRect(-l * px / 2, -0.8 * px, l * px, 1.6 * px); g.restore(); };
  for (const l of o.lamps || [[0.1, 0.16, 13, -0.06, '255,30,170'], [0.9, 0.24, 12, -0.5, '214,22,140']]) lamp(...l);
  // out of focus: shrunk and stretched back, twice over
  const x = cv.getContext('2d'); x.imageSmoothingEnabled = true; x.imageSmoothingQuality = 'high';
  let from = S; for (const k of o.soft || [5, 9]) { const [T, t] = sheet(Math.max(4, Math.round(w / k)), Math.max(4, Math.round(h / k))); t.imageSmoothingQuality = 'high'; t.drawImage(from, 0, 0, T.width, T.height); const [B, e] = sheet(w, h); e.imageSmoothingQuality = 'high'; e.drawImage(T, 0, 0, w, h); if (k !== (o.soft || [5, 9])[0]) e.globalAlpha = 0.5; from = B; }
  x.drawImage(from, 0, 0); x.globalAlpha = 0.4; x.drawImage(S, 0, 0); x.globalAlpha = 0.55; x.drawImage(from, 0, 0); x.globalAlpha = 1;
  return cv;
}

// spray paint: strokes of a can held close, soft at their edges, a mist of specks round them and drips running down
function can(g, rnd, col) {
  const dot = (x, y, r, a) => { const q = g.createRadialGradient(x, y, r * 0.35, x, y, r); q.addColorStop(0, `rgba(${col},${a})`); q.addColorStop(1, `rgba(${col},0)`); g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); };
  const line = (P, r, a = 0.34) => {
    for (let i = 0; i + 1 < P.length; i++) { const [x0, y0] = P[i], [x1, y1] = P[i + 1], L = Math.hypot(x1 - x0, y1 - y0), n = Math.max(1, Math.round(L / (r * 0.28))); for (let k = 0; k <= n; k++) dot(x0 + (x1 - x0) * k / n, y0 + (y1 - y0) * k / n, r * (0.92 + 0.16 * rnd()), a); }
    for (let k = 0; k < P.length * 9; k++) { const p = P[Math.floor(rnd() * P.length)], t = rnd() * 6.28, q = r * (1 + 2.6 * rnd() * rnd()); g.fillStyle = `rgba(${col},${0.25 + 0.4 * rnd()})`; g.beginPath(); g.arc(p[0] + Math.cos(t) * q, p[1] + Math.sin(t) * q, 0.5 + rnd() * r * 0.1, 0, 7); g.fill(); }
  };
  const drip = (x, y, l, r) => { line([[x, y], [x, y + l]], r, 0.4); dot(x, y + l, r * 1.5, 0.8); };
  return { dot, line, drip };
}
const arc = (x, y, rx, ry, a0, a1, n = 28) => Array.from({ length: n + 1 }, (_, i) => { const a = a0 + (a1 - a0) * i / n; return [x + Math.cos(a) * rx, y + Math.sin(a) * ry]; });
export const TAGS = {
  skull(g, rnd) {                      // the drippy skull, crosses for eyes
    const c = can(g, rnd, '150,214,208');
    c.line([...arc(128, 96, 74, 66, Math.PI * 0.86, Math.PI * 2.14), [186, 142], [170, 158], [166, 184]], 9); c.line([[62, 122], [70, 142], [86, 158], [90, 184]], 9);
    c.line([[90, 184], [104, 176], [116, 188], [128, 177], [141, 189], [153, 177], [166, 184]], 8);
    for (const x of [99, 157]) { c.line([[x - 15, 86], [x + 15, 116]], 7); c.line([[x + 15, 86], [x - 15, 116]], 7); }
    c.line([[122, 140], [128, 130], [134, 140]], 5);
    for (const [x, l] of [[91, 34], [109, 18], [129, 46], [147, 20], [166, 30]]) c.drip(x, 186, l, 4);
  },
  anarchy(g, rnd) {                    // an A in a ring
    const c = can(g, rnd, '255,22,150');
    c.line(arc(128, 128, 78, 74, 0.2, Math.PI * 2 + 0.05, 44), 8); c.line([[74, 204], [134, 36], [176, 208]], 10); c.line([[50, 150], [204, 120]], 8);
    c.drip(92, 190, 40, 4); c.drip(168, 196, 26, 4);
  },
  bolt(g, rnd) {                       // a bolt in a ring
    const c = can(g, rnd, '196,120,255');
    c.line(arc(128, 124, 82, 80, 0.5, Math.PI * 2 + 0.2, 44), 7); c.line([[152, 40], [98, 132], [140, 128], [104, 214]], 11);
    c.drip(104, 212, 24, 4); c.drip(184, 182, 30, 4);
  },
  trefoil(g, rnd) {                    // the sign for radiation: three blades round a dot
    const c = can(g, rnd, '196,255,40');
    for (const a of [-Math.PI / 2, Math.PI / 6, Math.PI * 5 / 6]) for (const r of [44, 60, 76]) c.line(arc(128, 124, r, r, a - 0.46, a + 0.46, 14), 9);
    c.line(arc(128, 124, 9, 9, 0, Math.PI * 2, 10), 10); c.drip(88, 178, 34, 4); c.drip(170, 176, 22, 4); c.drip(128, 60, 18, 3);
  },
  eye(g, rnd) {                        // an eye that is all pupil
    const c = can(g, rnd, '90,130,255');
    c.line(arc(128, 150, 92, 78, Math.PI * 1.14, Math.PI * 1.86), 8); c.line(arc(128, 96, 92, 78, Math.PI * 0.14, Math.PI * 0.86), 8); for (const r of [8, 18, 27]) c.line(arc(128, 123, r, r, 0, Math.PI * 2, 18), 8);
    c.drip(104, 160, 44, 4); c.drip(146, 162, 26, 4);
  },
  x(g, rnd) {                          // the X on a barrel of Chemical X
    const c = can(g, rnd, '236,240,255');
    for (const d of [-9, 0, 9]) { c.line([[58 + d, 40], [198 + d, 214]], 10); c.line([[198 + d, 40], [58 + d, 214]], 10); }
    for (const [x, l] of [[60, 30], [76, 14], [190, 34], [206, 18]]) c.drip(x, 214, l, 4);
  },
};
export function tag(name) {
  const [c, g] = sheet(256); if (TAGS[name]) TAGS[name](g, seeded(name.length * 331 + 7));
  const t = tex(c, true); t.minFilter = LinearFilter; t.generateMipmaps = false; return t;
}
