// The test chamber round the arena (camera playtest): the board is the floor of a recessed chamber, RIM deep, with glass
// containment standing on its rim and lab equipment on the deck outside. Everything here is drawn in board units through
// the arena camera (js/camera.js), so a tilted camera shows the walls' inner faces and the equipment's fronts, and the
// overhead camera, looking straight down at the board alone, shows only the floor (its seams, and the shade of the recess).
window.LFChamber = (() => {
  const RIM = 30, LEDGE = 14, GLASS = 6, GH = 38, POST = 100;   // rim height; the ledge's depth; the glass's inset from the wall and its height; posts apart
  const FAR = [-GLASS, RIM + GH];   // the top of the far glass: the camera keeps it in view (the equipment beyond may crop)
  const DECK = '#e1e8eb', EDGE = '#9fb0b8';
  const you = '242,100,15', bot = '122,76,240';

  // ---------- the floor: white tiles, panel seams, the recess's shade at its edges ----------
  function floor(f, W, H) {        // f: a 2D context already scaled to board units
    const c = H / 2, T = 50, P = 100;
    f.fillStyle = '#f5f8f9'; f.fillRect(0, 0, W, H);
    let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647;
    for (let y = c % T - T; y < H; y += T) for (let x = 0; x < W; x += T) { const v = r(); if (v < 0.35) { f.fillStyle = `rgba(40,70,85,${(0.01 + v * 0.04).toFixed(3)})`; f.fillRect(x + 1, y + 1, T - 2, T - 2); } }
    f.strokeStyle = '#e0e7ea'; f.lineWidth = 1; f.beginPath();           // tile joints
    for (let x = T; x < W; x += T) { f.moveTo(x, 0); f.lineTo(x, H); }
    for (let y = c % T; y < H; y += T) { f.moveTo(0, y); f.lineTo(W, y); }
    f.stroke();
    const xs = [], ys = [];                                                  // panel seams, every two tiles: a groove and its lit lip
    for (let x = P; x < W; x += P) xs.push(x);
    for (let y = c % P; y < H; y += P) if (y > 0) ys.push(y);
    for (const [col, w, o] of [['#c6d1d6', 1.7, 0], ['rgba(255,255,255,.9)', 1, 1.3]]) {
      f.strokeStyle = col; f.lineWidth = w; f.beginPath();
      for (const x of xs) { f.moveTo(x + o, 0); f.lineTo(x + o, H); }
      for (const y of ys) { f.moveTo(0, y + o); f.lineTo(W, y + o); }
      f.stroke();
    }
    for (const x of xs) for (const y of ys) {                               // a bolt where the seams cross
      f.fillStyle = '#cdd7dc'; f.beginPath(); f.arc(x, y, 3.2, 0, 6.2832); f.fill();
      f.fillStyle = '#eef3f5'; f.beginPath(); f.arc(x - 0.6, y - 0.6, 1.4, 0, 6.2832); f.fill();
    }
    let g = f.createLinearGradient(0, 0, 0, c); g.addColorStop(0, `rgba(${bot},.07)`); g.addColorStop(1, `rgba(${bot},0)`); f.fillStyle = g; f.fillRect(0, 0, W, c);
    g = f.createLinearGradient(0, H, 0, c); g.addColorStop(0, `rgba(${you},.07)`); g.addColorStop(1, `rgba(${you},0)`); f.fillStyle = g; f.fillRect(0, c, W, H - c);
    for (const [y, col] of [[0, '#7a4cf0'], [H - 9, '#f2640f']]) {          // hazard tape at each end
      f.save(); f.beginPath(); f.rect(0, y, W, 9); f.clip(); f.fillStyle = '#2a3640'; f.fillRect(0, y, W, 9); f.fillStyle = col;
      for (let x = -20; x < W + 20; x += 16) { f.beginPath(); f.moveTo(x, y + 9); f.lineTo(x + 8, y + 9); f.lineTo(x + 17, y); f.lineTo(x + 9, y); f.closePath(); f.fill(); }
      f.restore();
    }
    for (const [x, y] of [[W * 0.18, c * 0.52], [W * 0.82, c + (H - c) * 0.48]]) {   // floor drains
      f.fillStyle = '#e4eaed'; f.beginPath(); f.arc(x, y, 13, 0, 6.2832); f.fill();
      f.strokeStyle = '#c3ced4'; f.lineWidth = 1.5; f.stroke();
      f.strokeStyle = '#b8c4ca'; f.lineWidth = 2; f.beginPath();
      for (let i = -2; i <= 2; i++) { f.moveTo(x - 8, y + i * 4); f.lineTo(x + 8, y + i * 4); }
      f.stroke();
    }
    const A = 26;                                                            // the recess: the floor darkens toward the walls round it
    for (const [x0, y0, x1, y1, rx, ry, rw, rh] of [[0, 0, A, 0, 0, 0, A, H], [W, 0, W - A, 0, W - A, 0, A, H], [0, 0, 0, A, 0, 0, W, A], [0, H, 0, H - A, 0, H - A, W, A]]) {
      g = f.createLinearGradient(x0, y0, x1, y1); g.addColorStop(0, 'rgba(28,42,49,.15)'); g.addColorStop(0.35, 'rgba(28,42,49,.05)'); g.addColorStop(1, 'rgba(28,42,49,0)');
      f.fillStyle = g; f.fillRect(rx, ry, rw, rh);
    }
  }

  // ---------- a little 3D: faces, boxes and cylinders through the camera ----------
  const P = (cam, x, y, z) => cam.project(x, y, z);
  function poly(g, cam, pts, fill, line, lw = 1) {
    g.beginPath();
    pts.forEach(([x, y, z], i) => { const p = P(cam, x, y, z); i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y); });
    g.closePath();
    if (fill) { g.fillStyle = fill; g.fill(); }
    if (line) { g.strokeStyle = line; g.lineWidth = lw; g.lineJoin = 'round'; g.stroke(); }
  }
  function box(g, cam, x0, x1, y0, y1, z0, z1, c) {   // c: top, front (+y, facing you), side (either end), back; edge
    const F = [
      [[0, 0, 1], [x0, y0, z1], [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], c.top],
      [[0, 1, 0], [x0, y1, z0], [[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], c.front],
      [[0, -1, 0], [x0, y0, z0], [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], c.back || c.side],
      [[-1, 0, 0], [x0, y0, z0], [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], c.sideL || c.side],
      [[1, 0, 0], [x1, y0, z0], [[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], c.sideR || c.side]
    ];
    for (const [n, q, pts, col] of F) if (cam.facing(n[0], n[1], n[2], q[0], q[1], q[2])) poly(g, cam, pts, col, c.edge, 0.8);
  }
  function hull(ps) {               // convex hull of screen points (monotone chain)
    const a = ps.slice().sort((p, q) => p.x - q.x || p.y - q.y), cr = (o, p, q) => (p.x - o.x) * (q.y - o.y) - (p.y - o.y) * (q.x - o.x);
    const lo = [], hi = [];
    for (const p of a) { while (lo.length > 1 && cr(lo[lo.length - 2], lo[lo.length - 1], p) <= 0) lo.pop(); lo.push(p); }
    for (let i = a.length - 1; i >= 0; i--) { const p = a[i]; while (hi.length > 1 && cr(hi[hi.length - 2], hi[hi.length - 1], p) <= 0) hi.pop(); hi.push(p); }
    return lo.slice(0, -1).concat(hi.slice(0, -1));
  }
  function cyl(g, cam, x, y, z0, z1, r, body, cap, o = {}) {   // a standing cylinder: its body, lit from the left, and its cap
    const N = 22, ring = z => Array.from({length: N}, (_, i) => P(cam, x + Math.cos(i / N * 6.2832) * r, y + Math.sin(i / N * 6.2832) * r, z));
    const b = ring(z0), t = ring(z1), h = hull(b.concat(t));
    const L = P(cam, x - r, y, (z0 + z1) / 2), R = P(cam, x + r, y, (z0 + z1) / 2), gr = g.createLinearGradient(L.x, L.y, R.x, R.y);
    gr.addColorStop(0, body[0]); gr.addColorStop(0.32, body[1]); gr.addColorStop(1, body[2]);
    g.beginPath(); h.forEach((p, i) => i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)); g.closePath(); g.fillStyle = gr; g.fill();
    if (o.edge) { g.strokeStyle = o.edge; g.lineWidth = 0.8; g.stroke(); }
    for (const [zb, col] of o.bands || []) { const q = ring(zb); g.beginPath(); q.forEach((p, i) => i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)); g.closePath(); g.strokeStyle = col; g.lineWidth = 1.6; g.stroke(); }
    g.beginPath(); t.forEach((p, i) => i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)); g.closePath(); g.fillStyle = cap; g.fill();
    if (o.edge) { g.strokeStyle = o.edge; g.lineWidth = 0.8; g.stroke(); }
  }
  function pipe(g, cam, x, y0, y1, z, r, col, hi) {   // a pipe lying along the board, beside it
    poly(g, cam, [[x - r, y0, z], [x - r, y1, z], [x + r, y1, z], [x + r, y0, z]], col);
    poly(g, cam, [[x - r * 0.45, y0, z + r], [x - r * 0.45, y1, z + r], [x - r * 0.1, y1, z + r], [x - r * 0.1, y0, z + r]], hi);
    for (let y = y0 + 30; y < y1; y += 120) poly(g, cam, [[x - r - 1.5, y, z], [x - r - 1.5, y + 5, z], [x + r + 1.5, y + 5, z], [x + r + 1.5, y, z]], '#56656d');   // clamps
  }

  // ---------- the chamber, as the tilted camera sees it (drawn once per camera; the board is drawn over its floor) ----------
  function scene(g, cam, W, H) {
    const cw = cam.cw, ch = cam.ch;
    let gr = g.createLinearGradient(0, 0, 0, ch); gr.addColorStop(0, '#d5dee2'); gr.addColorStop(0.25, DECK); gr.addColorStop(1, '#e4eaed');
    g.fillStyle = gr; g.fillRect(0, 0, cw, ch);
    g.strokeStyle = 'rgba(150,168,176,.35)'; g.lineWidth = 1;               // the deck's plates
    for (const y of [-40, -90, -150, -230]) { const a = P(cam, -400, y, RIM), b = P(cam, W + 400, y, RIM); g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); }
    for (const x of [-60, -120, W + 60, W + 120, 100, 200, 300]) { const a = P(cam, x, -400, RIM), b = P(cam, x, x > 0 && x < W ? -LEDGE : H + 60, RIM); g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); }

    // equipment on the deck, furthest first
    const items = [];
    const add = (y, x, fn) => items.push({d: cam.project(x, y, RIM).d, fn});
    add(-44, 55, () => {             // gas cylinders in a rack, far left: oxygen, chlorine, nitrogen
      box(g, cam, 14, 98, -62, -56, RIM, RIM + 50, {top: '#8d9ba2', front: '#6f7d84', side: '#5d6a70', edge: '#47535a'});
      [[30, ['#1d5f93', '#3f9be0', '#164a72']], [56, ['#2c6b0d', '#55b51f', '#20500a']], [82, ['#6a767c', '#b7c2c8', '#56636a']]].forEach(([x, col]) => {
        cyl(g, cam, x, -46, RIM, RIM + 58, 10, col, col[1], {edge: '#1c2a3155', bands: [[RIM + 40, '#e8eef1']]});
        cyl(g, cam, x, -46, RIM + 58, RIM + 64, 3.6, ['#3a464d', '#8d9ba2', '#2a3640'], '#b7c2c8');   // its valve
      });
      box(g, cam, 14, 98, -36, -34, RIM + 28, RIM + 32, {top: '#a7b3b9', front: '#56656d', side: '#46535a'});   // the strap
    });
    add(-45, 200, () => {            // the chamber's console, far middle
      box(g, cam, 140, 260, -62, -30, RIM, RIM + 26, {top: '#cfd8dc', front: '#9eadb4', side: '#8796a0', edge: '#6b7a82'});
      box(g, cam, 160, 240, -58, -52, RIM + 26, RIM + 64, {top: '#46535a', front: '#2a3640', side: '#3a464d', edge: '#1c2a31'});
      poly(g, cam, [[164, -52, RIM + 31], [236, -52, RIM + 31], [236, -52, RIM + 60], [164, -52, RIM + 60]], '#0c2a36');   // its screen
      g.save(); g.strokeStyle = '#3ee0f5'; g.lineWidth = 1.2; g.beginPath();
      for (let i = 0; i <= 36; i++) { const x = 168 + i * 64 / 36, z = RIM + 42 + Math.sin(i * 0.9) * 5 * Math.sin(i * 0.23 + 1); const p = P(cam, x, -52, z); i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y); }
      g.stroke(); g.restore();
      [[176, '#f2640f'], [196, '#7a4cf0'], [216, '#5fae1c'], [236, '#f2b705']].forEach(([x, c]) => cyl(g, cam, x, -38, RIM + 26, RIM + 29, 3.2, [c, c, c], '#fff8'));
    });
    add(-46, 335, () => {            // a bench of flasks, far right: acid, water, battery yellow
      box(g, cam, 290, 386, -58, -32, RIM + 22, RIM + 26, {top: '#e9eef0', front: '#b6c3c9', side: '#a2b0b7', edge: '#7d8d95'});
      for (const [x, y] of [[294, -55], [382, -55], [294, -35], [382, -35]]) box(g, cam, x - 1.5, x + 1.5, y - 1.5, y + 1.5, RIM, RIM + 22, {top: '#7d8d95', front: '#5b6b73', side: '#4b5960'});
      [[306, -46, 9, 22, ['#3f7d12', '#7fd23a', '#2c5c0a']], [328, -42, 7, 30, ['#0b5fae', '#4fb0ff', '#0a4a86']], [350, -48, 8, 18, ['#9a7400', '#ffd23f', '#7a5c00']], [370, -42, 5, 26, ['#3f7d12', '#7fd23a', '#2c5c0a']]].forEach(([x, y, r, h, col]) => {
        cyl(g, cam, x, y, RIM + 26, RIM + 26 + h * 0.55, r, col, col[1], {edge: '#ffffff99'});
        cyl(g, cam, x, y, RIM + 26 + h * 0.55, RIM + 26 + h, r * 0.42, ['#dfe9ee', '#ffffff', '#c8d5db'], '#f5fafc', {edge: '#ffffffaa'});
      });
    });
    add(-30, W + 40, () => {         // an instrument rack, far right corner, its lamps facing you
      box(g, cam, W + 22, W + 60, -70, -24, RIM, RIM + 58, {top: '#a7b3b9', front: '#7d8d95', side: '#66757d', edge: '#3d494f'});
      for (let i = 0; i < 4; i++) poly(g, cam, [[W + 26, -24, RIM + 10 + i * 12], [W + 56, -24, RIM + 10 + i * 12], [W + 56, -24, RIM + 18 + i * 12], [W + 26, -24, RIM + 18 + i * 12]], '#2a3640');
    });
    add(200, W + 30, () => pipe(g, cam, W + 30, -20, H + 80, RIM + 4, 3.5, '#56656d', '#a7b3b9'));   // a cable run along the right
    add(240, -30, () => pipe(g, cam, -30, -70, H + 80, RIM + 7, 6, '#9fb0b8', '#eef3f5'));   // pipes along the left
    add(240, -46, () => pipe(g, cam, -46, -70, H + 80, RIM + 5, 4, '#c0a060', '#f6e7c2'));
    items.sort((a, b) => b.d - a.d).forEach(o => o.fn());

    // the ledge round the top of the chamber
    const L = LEDGE;
    poly(g, cam, [[-L, -L, RIM], [W + L, -L, RIM], [W, 0, RIM], [0, 0, RIM]], '#f3f6f7', EDGE, 0.8);
    poly(g, cam, [[-L, -L, RIM], [0, 0, RIM], [0, H + L, RIM], [-L, H + L, RIM]], '#eef3f5', EDGE, 0.8);
    poly(g, cam, [[W + L, -L, RIM], [W + L, H + L, RIM], [W, H + L, RIM], [W, 0, RIM]], '#f5f8f9', EDGE, 0.8);

    // the chamber's inner walls (the far one and the two sides; the near one faces away from the camera)
    const wall = (pts, base, n, lit) => {
      if (!cam.facing(n[0], n[1], 0, pts[0][0], pts[0][1], RIM / 2)) return;
      poly(g, cam, pts, base);
      const a = pts[0], b = pts[1];                                           // the shade where wall meets floor, darkest at the bottom
      poly(g, cam, [a, b, [b[0], b[1], 9], [a[0], a[1], 9]], 'rgba(28,42,49,.10)');
      poly(g, cam, [a, b, [b[0], b[1], 3.5], [a[0], a[1], 3.5]], '#2a3640');   // a dark kick plate
      poly(g, cam, [[a[0], a[1], RIM - 1.2], [b[0], b[1], RIM - 1.2], [b[0], b[1], RIM], [a[0], a[1], RIM]], lit);   // its lit top lip
    };
    wall([[0, 0, 0], [W, 0, 0], [W, 0, RIM], [0, 0, RIM]], '#d2dbe0', [0, 1], '#ffffff');
    wall([[0, H, 0], [0, 0, 0], [0, 0, RIM], [0, H, RIM]], '#c3ced4', [1, 0], '#f4f8f9');
    wall([[W, 0, 0], [W, H, 0], [W, H, RIM], [W, 0, RIM]], '#dde5e9', [-1, 0], '#ffffff');
    for (let y = 50; y < H; y += 50) for (const x of [0, W]) { const a = P(cam, x, y, 4), b = P(cam, x, y, RIM - 2); g.strokeStyle = 'rgba(120,140,150,.35)'; g.lineWidth = 0.8; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); }
    for (let x = 50; x < W; x += 50) { const a = P(cam, x, 0, 4), b = P(cam, x, 0, RIM - 2); g.strokeStyle = 'rgba(120,140,150,.35)'; g.lineWidth = 0.8; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); }
    // a strip light along each wall, in the colours of the half it runs along
    const strip = (pts, col) => poly(g, cam, pts, `rgba(${col},.85)`);
    strip([[0, 0, 6], [W, 0, 6], [W, 0, 8], [0, 0, 8]], bot);
    strip([[0, 0, 6], [0, H / 2, 6], [0, H / 2, 8], [0, 0, 8]], bot); strip([[0, H / 2, 6], [0, H, 6], [0, H, 8], [0, H / 2, 8]], you);
    strip([[W, 0, 6], [W, H / 2, 6], [W, H / 2, 8], [W, 0, 8]], bot); strip([[W, H / 2, 6], [W, H, 6], [W, H, 8], [W, H / 2, 8]], you);

    // the glass containment, standing on the ledge
    const G = GLASS, z0 = RIM, z1 = RIM + GH;
    const pane = pts => {
      const lo = P(cam, pts[0][0], pts[0][1], z0), hi = P(cam, pts[0][0], pts[0][1], z1), tint = g.createLinearGradient(lo.x, lo.y, hi.x, hi.y);
      tint.addColorStop(0, 'rgba(150,212,236,.42)'); tint.addColorStop(1, 'rgba(214,240,250,.20)');
      poly(g, cam, pts, tint);
      const [a, b] = pts;                                                     // a reflection running across it
      for (const [t0, t1] of [[0.12, 0.2], [0.55, 0.59]]) {
        const q = k => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k];
        const p0 = q(t0), p1 = q(t1), p2 = q(t1 + 0.08), p3 = q(t0 + 0.08);
        poly(g, cam, [[p0[0], p0[1], z0 + 2], [p1[0], p1[1], z0 + 2], [p2[0], p2[1], z1 - 2], [p3[0], p3[1], z1 - 2]], 'rgba(255,255,255,.42)');
      }
      poly(g, cam, [[a[0], a[1], z1 - 2.2], [b[0], b[1], z1 - 2.2], [b[0], b[1], z1], [a[0], a[1], z1]], '#e9f0f3', 'rgba(93,110,118,.7)', 0.7);   // its top rail
      poly(g, cam, [[a[0], a[1], z0], [b[0], b[1], z0], [b[0], b[1], z0 + 2.5], [a[0], a[1], z0 + 2.5]], 'rgba(90,110,120,.55)');   // its seal
    };
    const span = (x0, y0, x1, y1) => {                                        // panes between posts, then the posts
      const n = Math.max(1, Math.round(Math.hypot(x1 - x0, y1 - y0) / POST)), pts = [];
      for (let i = 0; i < n; i++) { const a = i / n, b = (i + 1) / n; pane([[x0 + (x1 - x0) * a, y0 + (y1 - y0) * a, z0], [x0 + (x1 - x0) * b, y0 + (y1 - y0) * b, z0], [x0 + (x1 - x0) * b, y0 + (y1 - y0) * b, z1], [x0 + (x1 - x0) * a, y0 + (y1 - y0) * a, z1]]); }
      for (let i = 0; i <= n; i++) pts.push([x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n]);
      return pts;
    };
    const posts = span(-G, -G, W + G, -G).concat(span(-G, -G, -G, H + 30), span(W + G, -G, W + G, H + 30));
    posts.sort((a, b) => cam.project(b[0], b[1], z0).d - cam.project(a[0], a[1], z0).d);
    for (const [x, y] of posts) box(g, cam, x - 2, x + 2, y - 2, y + 2, z0, z1 + 3, {top: '#9aabb3', front: '#6c7c84', side: '#56656d', edge: '#3d494f'});
    gr = g.createLinearGradient(0, 0, 0, ch * 0.25); gr.addColorStop(0, 'rgba(28,42,49,.10)'); gr.addColorStop(1, 'rgba(28,42,49,0)');   // the room's light falls off beyond the chamber
    g.fillStyle = gr; g.fillRect(0, 0, cw, ch * 0.25);
  }

  function lights(g, cam, W, t) {  // what moves: the warning beacons on the far corners, the console's lamp
    for (const [x, ph] of [[-GLASS, 0], [W + GLASS, 0.5]]) {
      const on = ((t * 0.9 + ph) % 1) < 0.5, p = cam.project(x, -GLASS, RIM + GH + 9);
      cyl(g, cam, x, -GLASS, RIM + GH + 3, RIM + GH + 10, 3.4, on ? ['#c77800', '#ffc23d', '#a86400'] : ['#7a5a20', '#a8874a', '#5c4418'], on ? '#ffe08a' : '#b39a66');
      if (on) { const r = 16 * p.k + 4, gr = g.createRadialGradient(p.x, p.y, 0, p.x, p.y, r); gr.addColorStop(0, 'rgba(255,194,61,.55)'); gr.addColorStop(1, 'rgba(255,194,61,0)'); g.fillStyle = gr; g.fillRect(p.x - r, p.y - r, r * 2, r * 2); }
    }
  }

  return {RIM, FAR, floor, scene, lights};
})();
