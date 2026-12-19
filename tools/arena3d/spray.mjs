// Spray paint and brush strokes, drawn on a canvas: what the Quantum Graffiti arena's own parts are painted with (room.mjs), beside
// the floor, which is the owner's picture. The striped tape across each end, the line across the middle, and the paint on the pipes
// down the sides. Everything is drawn in board units (the caller scales the canvas) from a seed, so it comes out the same every time.
const { PI, cos, sin, min, max, abs, hypot } = Math, TAU = PI * 2;
export function rng(seed) { let s = (seed >>> 0) || 1; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
const cvs = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };

// a splash of paint: a ragged blob size across its middle, long by its way along (sy), with drops thrown out round it and a mist of specks
function splash(g, x, y, size, r, sy = 1) {
  const n = 18 + (r() * 10 | 0), pts = [];
  for (let i = 0; i < n; i++) { const a = i / n * TAU, spike = i % 2 ? 1 + r() * r() * 0.9 : 0.55 + r() * 0.25; pts.push([x + cos(a) * size * spike, y + sin(a) * size * spike * sy]); }
  g.beginPath();
  for (let i = 0; i < n; i++) { const p = pts[i], q = pts[(i + 1) % n], m = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2]; i ? g.quadraticCurveTo(p[0], p[1], m[0], m[1]) : g.moveTo(m[0], m[1]); }
  g.quadraticCurveTo(pts[0][0], pts[0][1], (pts[0][0] + pts[1][0]) / 2, (pts[0][1] + pts[1][1]) / 2); g.fill();
  for (let i = 0; i < 26; i++) { const a = r() * TAU, d = 1 + r() * r() * 2.2, rad = size * (0.2 - d * 0.05) * (0.3 + r()); if (rad > 0.04) { g.beginPath(); g.arc(x + cos(a) * size * d, y + sin(a) * size * d * sy, rad, 0, TAU); g.fill(); } }
  for (let i = 0; i < 46; i++) { const a = r() * TAU, d = 1 + r() * 2.6; g.globalAlpha = 0.35 + r() * 0.5; g.beginPath(); g.arc(x + cos(a) * size * d, y + sin(a) * size * d * sy, 0.06 + r() * 0.13, 0, TAU); g.fill(); }
  g.globalAlpha = 1;
}
// one stroke of a dry flat brush: bristles side by side from (x0, y0) to (x1, y1), w wide along (wx, wy) (a unit vector: which way
// the brush lies). Each bristle starts and stops where it likes, the outer ones soonest, and here and there one runs dry on the way.
function brush(g, x0, y0, x1, y1, w, wx, wy, r, o = {}) {
  const step = o.step || 0.22, n = Math.round(w / step), dry = o.dry == null ? 1 : o.dry, rag = o.rag == null ? 0.12 : o.rag;
  g.lineCap = 'butt';
  let wob = 0;
  for (let i = 0; i < n; i++) {
    const u = (i + 0.5) / n, edge = min(u, 1 - u) * 2, out = max(0, 1 - edge * 3.2);   // out: 1 at the stroke's very edge, 0 inside it
    wob = wob * 0.8 + (r() - 0.5) * 0.4;
    if (r() < 0.02 * dry + out * 0.42 * dry) continue;
    const a = max(0, rag * (0.25 + wob + r() * 0.5 + out * r() * 2)), b = 1 - max(0, rag * (0.3 - wob + r() * 0.6 + out * r() * 3)), d = (u - 0.5) * w;
    const at = t => [x0 + (x1 - x0) * t + wx * d, y0 + (y1 - y0) * t + wy * d];
    const runs = r() < (0.1 + out * 0.5) * dry ? (() => { const m = a + (b - a) * (0.3 + r() * 0.6), k = 0.03 + r() * 0.14; return [[a, m], [m + k, b]]; })() : [[a, b]];
    g.lineWidth = step * (1.15 + r() * 0.5); g.globalAlpha = 0.86 + r() * 0.14;
    for (const [s, e] of runs) if (e > s) { const p = at(s), q = at(e); g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.stroke(); }
  }
  g.globalAlpha = 1;
}
const ink = (g, c) => { g.fillStyle = c; g.strokeStyle = c; };

// The tape across an end, w by h: black rubber with slanted brush strokes in the arena's colours, in a thin steel frame, a bolted plate
// at each end of it. flip: the frame's worn bright edge on the other side (the near end's)
export function sprayTape(w, h, k, cols, seed, flip) {
  const c = cvs(Math.round(w * k), Math.round(h * k)), g = c.getContext('2d'), r = rng(seed);
  g.scale(c.width / w, c.height / h);
  const f = 1.3, plate = 11, y0 = f, y1 = h - f, hh = y1 - y0;
  g.fillStyle = '#17171d'; g.fillRect(0, 0, w, h);
  for (let i = 0; i < 500; i++) { g.fillStyle = `rgba(${r() < 0.6 ? '120,122,140' : '0,0,0'},${0.04 + r() * 0.12})`; g.fillRect(r() * w, y0 + r() * hh, 0.3 + r() * 5, 0.12 + r() * 0.2); }   // scuffed
  g.save(); g.beginPath(); g.rect(plate, y0, w - plate * 2, hh); g.clip();
  const lean = hh * 1.05, sw = 21, gap = 11.5, n = Math.round((w - plate * 2 + lean) / (sw + gap)), step = (w - plate * 2 + lean) / n;
  for (let i = 0; i < n; i++) {
    const x = plate - lean * 0.45 + (i + 0.5) * step + (r() - 0.5) * 3, ww = sw * (0.88 + r() * 0.26), col = cols[[0, 1, 2, 3, 1, 2, 3][i % 7] % cols.length];
    ink(g, col);
    // a solid heart, then the dry bristles past it, then a few stray hairs of the brush either side
    const up = r() < 0.5, A = [x - lean * 0.56, y1 + hh * 0.06], B = [x + lean * 0.56, y0 - hh * 0.06], P = up ? [A, B] : [B, A];
    brush(g, P[0][0], P[0][1], P[1][0], P[1][1], ww, 1, 0, r, { rag: 0.1 });
    brush(g, P[0][0], P[0][1], P[1][0], P[1][1], ww * 0.7, 1, 0, r, { rag: 0.03, dry: 0.25 });
    for (const s of [-1, 1]) for (let q = 0; q < 4; q++) if (r() < 0.75) { const d = s * (ww / 2 + 0.6 + r() * 3.6), a = r() * 0.5, b = a + 0.2 + r() * 0.4; g.lineWidth = 0.14 + r() * 0.32; g.globalAlpha = 0.75; g.beginPath(); g.moveTo(A[0] + (B[0] - A[0]) * a + d, A[1] + (B[1] - A[1]) * a); g.lineTo(A[0] + (B[0] - A[0]) * b + d, A[1] + (B[1] - A[1]) * b); g.stroke(); }
    g.globalAlpha = 1;
    for (let q = 0; q < 12; q++) { g.beginPath(); g.arc(x + (r() - 0.5) * (ww + 13), y0 + r() * hh, 0.1 + r() * r() * 0.55, 0, TAU); g.fill(); }
  }
  g.restore();
  for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(20,20,26,${0.25 + r() * 0.5})`; g.fillRect(plate + r() * (w - plate * 2), y0 + r() * hh, 0.15 + r() * 0.9, 0.1 + r() * 0.22); }   // worn through in specks
  // the steel frame and its end plates
  const bar = (x, y, ww, hhh, up) => { const q = g.createLinearGradient(0, y, 0, y + hhh); q.addColorStop(0, up ? '#a5a8b8' : '#4d4f5b'); q.addColorStop(0.45, '#6b6d7b'); q.addColorStop(1, up ? '#3a3b45' : '#8d90a0'); g.fillStyle = q; g.fillRect(x, y, ww, hhh); };
  bar(0, 0, w, f, !flip); bar(0, h - f, w, f, flip);
  for (const [x, s] of [[0, 1], [w - plate, -1]]) {
    const q = g.createLinearGradient(x, 0, x + plate, h); q.addColorStop(0, '#63656f'); q.addColorStop(0.5, '#4b4d57'); q.addColorStop(1, '#3a3b44'); g.fillStyle = q; g.fillRect(x, 0, plate, h);
    g.strokeStyle = '#8f92a2'; g.lineWidth = 0.35; g.strokeRect(x + 0.4, 0.4, plate - 0.8, h - 0.8);
    g.fillStyle = '#0f0f14'; g.fillRect(s > 0 ? x + plate - 0.4 : x, 0, 0.5, h);
    for (const by of [h * 0.27, h * 0.73]) { g.fillStyle = '#1d1e24'; g.beginPath(); g.arc(x + plate / 2, by, 1.75, 0, TAU); g.fill(); g.fillStyle = '#9598a8'; g.beginPath(); g.arc(x + plate / 2, by, 1.3, 0, TAU); g.fill(); g.fillStyle = '#c9ccda'; g.beginPath(); g.arc(x + plate / 2 - 0.3, by - 0.35, 0.6, 0, TAU); g.fill(); }
    for (let i = 0; i < 18; i++) { g.strokeStyle = `rgba(${r() < 0.5 ? '190,194,210' : '15,15,20'},${0.15 + r() * 0.25})`; g.lineWidth = 0.12; const ax = x + r() * plate, ay = r() * h; g.beginPath(); g.moveTo(ax, ay); g.lineTo(ax + (r() - 0.5) * 5, ay + (r() - 0.5) * 2); g.stroke(); }
  }
  return c;
}
// The line across the middle, w by h (see-through round it): dashes of one colour laid down with a wide brush, their ends cut on a
// slant, overspray round them, and a dot of the second colour between each two
export function sprayLine(w, h, k, col, dots, seed) {
  const c = cvs(Math.round(w * k), Math.round(h * k)), g = c.getContext('2d'), r = rng(seed), y = h / 2, t = 3.5, n = 10, pitch = w / n, len = pitch * 0.76;
  g.scale(c.width / w, c.height / h);
  for (let i = 0; i < n; i++) {
    const l0 = len * (0.94 + r() * 0.12), x = (i + 0.5) * pitch + (r() - 0.5) * 1.6, a = x - l0 / 2, b = x + l0 / 2, s = t * 0.62, yy = y + (r() - 0.5) * 0.5;
    ink(g, col);
    g.save(); g.beginPath(); g.moveTo(a + s, yy - t); g.lineTo(b + s, yy - t); g.lineTo(b - s, yy + t); g.lineTo(a - s, yy + t); g.closePath(); g.clip();   // (its ends slant; its long edges are the bristles')
    brush(g, a - s, yy, b + s, yy + (r() - 0.5) * 0.5, t * 1.12, 0, 1, r, { step: 0.14, rag: 0.05, dry: 1.1 }); brush(g, a - s, yy, b + s, yy, t * 0.68, 0, 1, r, { step: 0.14, rag: 0.01, dry: 0.15 });
    g.restore();
    const runs = [0, 1, 0, 2, 0, 1, 1, 0, 2, 0][i % 10];
    if (runs) { const px = a + l0 * (0.2 + r() * 0.6); splash(g, px, yy + t * 0.3, 1.1 + r() * 0.8, r, 0.8);
      for (let q = 0; q < runs + 1; q++) { const dx = px + (r() - 0.5) * 3.2, l = 0.8 + r() * r() * 4.2, w = 0.35 + r() * 0.4; g.lineCap = 'round'; g.lineWidth = w; g.beginPath(); g.moveTo(dx, yy + t * 0.3); g.lineTo(dx, yy + t / 2 + l); g.stroke(); g.beginPath(); g.arc(dx, yy + t / 2 + l, w * 0.8, 0, TAU); g.fill(); } }
    for (let q = 0; q < 30; q++) { const px = a - 3 + r() * (l0 + 6), d = (r() + r() - 1) * h * 0.46; g.globalAlpha = 0.55 + r() * 0.45; g.beginPath(); g.arc(px, yy + d, 0.1 + r() * r() * 0.55 * (1 - abs(d) / h), 0, TAU); g.fill(); }
    g.globalAlpha = 1;
    if (dots && i < n - 1) { ink(g, dots); const px = (i + 1) * pitch; splash(g, px, y + (r() - 0.5), 1.15 + r() * 0.5, r); }
  }
  return c;
}
// The paint on a pipe, unrolled: round across, len along (it repeats both ways). mode 'col': its colours; 'orm': how rough and how
// metallic it is (three's green and blue), the same strokes: bare steel shines, the paint on it is matt
export function sprayPipe(round, len, pw, ph, cols, mode, seed) {
  const c = cvs(pw, ph), g = c.getContext('2d'), r = rng(seed), orm = mode === 'orm';
  g.scale(pw / round, ph / len);
  g.fillStyle = orm ? 'rgb(0,112,150)' : '#42454f'; g.fillRect(0, 0, round, len);
  for (let i = 0; i < 420; i++) {        // brushed and scuffed along its length
    const v = r(), x = r() * round, y = r() * len, l = 2 + r() * 26;
    g.fillStyle = orm ? `rgba(0,${v < 0.5 ? 78 : 175},150,.35)` : `rgba(${v < 0.4 ? '150,156,172' : '18,19,25'},${0.04 + r() * 0.14})`; g.fillRect(x, y, 0.12 + r() * 0.5, l);
  }
  for (let i = 0; i < 30; i++) {         // grime and old knocks
    const x = r() * round, y = r() * len, R = 2 + r() * 7, q = g.createRadialGradient(x, y, 0, x, y, R);
    q.addColorStop(0, orm ? 'rgba(0,200,90,.5)' : 'rgba(16,15,21,.5)'); q.addColorStop(1, orm ? 'rgba(0,200,90,0)' : 'rgba(16,15,21,0)'); g.fillStyle = q; g.fillRect(x - R, y - R, R * 2, R * 2);
  }
  // splashes, most of them on its upper side (the middle of the picture), each in a haze of its own spray, some dragged along it, dripping
  const n = 13, order = [2, 1, 0, 2, 3, 1, 2, 0, 1, 3, 2, 0, 1];
  for (let i = 0; i < n; i++) {
    const x = round * (0.5 + (r() + r() - 1) * 0.36), y = (i + 0.15 + r() * 0.7) * len / n, sz = 2.6 + r() * 2.7, sy = 1.1 + r() * 0.9, hue = cols[order[i % order.length] % cols.length], col = orm ? 'rgb(0,138,0)' : hue, sd = 1 + (r() * 1e6 | 0), drag = r() < 0.5;
    for (const ox of [-round, 0, round]) for (const oy of [-len, 0, len]) {   // (round the seam, and past the end into the start)
      const q = rng(sd), X = x + ox, Y = y + oy; if (X < -22 || X > round + 22 || Y < -40 || Y > len + 40) continue;
      const R = sz * 3.4, z = g.createRadialGradient(X, Y, 0, X, Y, R), h = orm ? '#008a00' : hue; z.addColorStop(0, h + (orm ? '90' : '78')); z.addColorStop(1, h + '00'); g.fillStyle = z; g.fillRect(X - R, Y - R, R * 2, R * 2);
      ink(g, col); splash(g, X, Y, sz, q, sy);
      if (drag) brush(g, X - 1, Y - sz * sy * 1.3, X + (q() - 0.5) * 3, Y + sz * sy * 2.6, sz * 1.9, 1, 0, q, { rag: 0.4 });
      for (let j = 0; j < 4; j++) { const dx = X + (q() - 0.5) * sz * 1.9, l = (3 + q() * 8) * sy, w = 0.45 + q() * 0.55; g.lineCap = 'round'; g.lineWidth = w; g.beginPath(); g.moveTo(dx, Y); g.lineTo(dx, Y + l); g.stroke(); g.beginPath(); g.arc(dx, Y + l, w * 0.75, 0, TAU); g.fill(); }
    }
  }
  return c;
}
