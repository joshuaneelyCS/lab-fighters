// The atoms, drawn live (the owner, 2026-12-22: they looked "like marble balls"; "make them look like energy"): a glowing nucleus of
// protons and neutrons that never sits still, plasma boiling round it, and electrons streaking round on tilted orbits, in front of it
// and behind it. Every atom on screen is a small canvas of its own (<canvas class="apic" data-m="Na">): put one in the page and it runs.
//   LFAtoms.draw(x, cx, cy, R, m, t, o)   one atom into a 2D canvas: middle, the radius of its box, element, time in seconds
//                                         (o.seed: so two of the same don't move as one; o.px: device pixels to one CSS pixel)
//   LFAtoms.has(m)                        is there a look for this element (else it is drawn as a lettered tile, index.html)
//   LFAtoms.stats                         {drawn, live, ms}: atoms drawn in the last frame, awake ones, and what that frame took (tests)
// A canvas reaches REACH times its box, so the orbits can pass round it (css: .apic). Only atoms you can see are drawn; the rest
// let their pixels go. On a phone set to less motion each is drawn once and stands still.
(() => {
  const REACH = 1.5, FPS = 40, TAU = Math.PI * 2;
  // p, n: protons' and neutrons' colour; hot: the light in the middle; glow: the plasma and the halo; e: the electrons.
  // k: particles in the nucleus; orbits: [tilt of the ellipse on screen, how open it is, turns a second, electrons on it]
  const LOOKS = {
    // Alpha 2.0: the eight classes' points (js/core/classes.js), each in its class's colour
    thermal: {p: [255, 132, 44], n: [176, 34, 10], hot: [255, 242, 204], glow: [255, 84, 20], e: [255, 206, 140], k: 11, orbits: [[-0.4, 0.3, 0.6, 2], [0.75, 0.3, -0.48, 2]]},
    fluid: {p: [74, 170, 255], n: [20, 72, 190], hot: [220, 244, 255], glow: [34, 142, 255], e: [170, 224, 255], k: 11, orbits: [[0, 0.3, 0.55, 2], [1.047, 0.3, -0.5, 1], [-1.047, 0.3, 0.44, 1]]},
    kinetic: {p: [186, 146, 255], n: [88, 44, 196], hot: [246, 238, 255], glow: [143, 91, 255], e: [220, 202, 255], k: 11, orbits: [[-0.9, 0.3, 0.9, 2], [0.9, 0.3, -0.8, 2]]},
    cryogenic: {p: [170, 238, 255], n: [40, 134, 196], hot: [255, 255, 255], glow: [72, 208, 246], e: [226, 250, 255], k: 11, orbits: [[0, 0.3, 0.4, 1], [1.047, 0.3, 0.4, 1], [-1.047, 0.3, 0.4, 1]]},
    biotic: {p: [120, 226, 120], n: [22, 112, 56], hot: [236, 255, 226], glow: [46, 196, 100], e: [196, 255, 190], k: 11, orbits: [[-0.62, 0.32, 0.55, 2], [0.62, 0.32, -0.48, 2]]},
    reactive: {p: [200, 246, 60], n: [84, 116, 12], hot: [250, 255, 214], glow: [166, 226, 24], e: [234, 255, 150], k: 11, orbits: [[-0.2, 0.3, 0.6, 2], [0.85, 0.28, -0.52, 2]]},
    charge: {p: [255, 220, 70], n: [178, 116, 0], hot: [255, 252, 220], glow: [255, 198, 20], e: [255, 240, 150], k: 11, orbits: [[0.4, 0.26, 0.8, 2], [-0.85, 0.3, -0.7, 2]]},
    mineral: {p: [226, 176, 108], n: [118, 76, 34], hot: [255, 244, 220], glow: [206, 142, 66], e: [255, 230, 186], k: 11, orbits: [[0.52, 0.3, 0.46, 2], [1.57, 0.3, -0.42, 1], [-0.52, 0.3, 0.5, 2]]},
    H:  {p: [255, 226, 130], n: [255, 190, 90], hot: [255, 250, 226], glow: [255, 214, 120], e: [255, 246, 205], k: 1, orbits: [[-0.5, 0.36, 0.62, 1]]},
    Li: {p: [255, 82, 112], n: [150, 26, 62], hot: [255, 214, 214], glow: [255, 52, 92], e: [255, 178, 190], k: 6, orbits: [[-0.62, 0.3, 0.6, 2], [0.75, 0.34, -0.42, 1]]},
    C:  {p: [128, 142, 164], n: [44, 51, 66], hot: [226, 238, 255], glow: [84, 102, 150], e: [190, 208, 246], k: 9, orbits: [[-0.95, 0.27, 0.55, 2], [0.95, 0.27, -0.47, 2]]},
    O:  {p: [84, 168, 255], n: [26, 74, 190], hot: [222, 244, 255], glow: [46, 138, 255], e: [176, 226, 255], k: 10, orbits: [[0, 0.3, 0.58, 2], [1.047, 0.3, -0.5, 1], [-1.047, 0.3, 0.44, 1]]},
    F:  {p: [226, 255, 74], n: [120, 158, 16], hot: [252, 255, 214], glow: [196, 240, 30], e: [240, 255, 160], k: 10, orbits: [[0.4, 0.26, 0.78, 2], [-0.85, 0.32, -0.66, 2]]},
    Na: {p: [255, 176, 44], n: [196, 92, 8], hot: [255, 240, 200], glow: [255, 146, 24], e: [255, 216, 140], k: 12, orbits: [[-0.35, 0.28, 0.5, 2], [0.7, 0.3, -0.44, 2], [1.75, 0.34, 0.38, 1]]},
    Si: {p: [60, 236, 255], n: [48, 62, 170], hot: [226, 255, 255], glow: [30, 206, 236], e: [170, 250, 255], k: 12, orbits: [[0.52, 0.3, 0.46, 2], [1.57, 0.3, -0.42, 1], [-0.52, 0.3, 0.5, 2]]},
    Cl: {p: [112, 240, 84], n: [18, 118, 52], hot: [232, 255, 214], glow: [58, 220, 66], e: [190, 255, 160], k: 13, orbits: [[-0.2, 0.3, 0.6, 2], [0.85, 0.28, -0.52, 2], [-1.25, 0.32, 0.45, 2]]},
    Ag: {p: [244, 248, 255], n: [138, 152, 176], hot: [255, 255, 255], glow: [150, 166, 196], e: [240, 246, 255], k: 14, orbits: [[0, 0.24, 0.55, 2], [0.785, 0.24, -0.5, 1], [1.571, 0.24, 0.46, 2], [-0.785, 0.24, -0.42, 1]]}
  };
  const STREAK = [[1, 0.2, 0.024], [0.78, 0.24, 0.034], [0.56, 0.3, 0.046], [0.36, 0.4, 0.06], [0.17, 0.6, 0.076]];   // how long, how bright, how wide
  const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${a})`, mix = (a, b, k) => a.map((v, i) => Math.round(v + (b[i] - v) * k));
  const canvas = s => { const c = document.createElement('canvas'); c.width = c.height = s; return c; };
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  // ---------- each element's pictures, painted once, the first time it is seen ----------
  let grid = null;
  function noise(x, y) {                                       // smooth noise, 0 to 1
    if (!grid) { grid = new Float32Array(4096); let s = 7; for (let i = 0; i < 4096; i++) { s = (s * 16807) % 2147483647; grid[i] = s / 2147483647; } }
    const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v), g = (p, q) => grid[((q & 63) << 6) | (p & 63)];
    return (g(i, j) * (1 - a) + g(i + 1, j) * a) * (1 - b) + (g(i, j + 1) * (1 - a) + g(i + 1, j + 1) * a) * b;
  }
  function plasma(L, off) {                                    // wisps of light swirling out of the middle, thinning to nothing at the rim
    const S = 128, c = canvas(S), x = c.getContext('2d'), im = x.createImageData(S, S), d = im.data;
    for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) {
      const u = (i + 0.5) / S * 2 - 1, v = (j + 0.5) / S * 2 - 1, r = Math.hypot(u, v); if (r >= 1) continue;
      const w = 2.4 * r, cs = Math.cos(w), sn = Math.sin(w), a = (u * cs - v * sn) * 3 + off, b = (u * sn + v * cs) * 3 + off * 1.7;
      const q = noise(a + 9, b + 4) * 1.6, n1 = 1 - Math.abs(noise(a + q, b - q) * 2 - 1), n2 = 1 - Math.abs(noise(a * 2.1 - q, b * 2.1 + q) * 2 - 1);
      const f = (n1 ** 5 * 0.95 + n2 ** 6 * 0.5) * (1 - r * r) ** 1.3 * Math.min(1, 0.35 + r * 1.6), h = Math.min(1, f * f * 1.1), k = (j * S + i) * 4;
      for (let z = 0; z < 3; z++) d[k + z] = L.glow[z] + (L.hot[z] - L.glow[z]) * h;
      d[k + 3] = Math.min(255, f * 300);
    }
    x.putImageData(im, 0, 0); return c;
  }
  function light(stops) { const c = canvas(96), x = c.getContext('2d'), g = x.createRadialGradient(48, 48, 0, 48, 48, 48); for (const [k, s] of stops) g.addColorStop(k, s); x.fillStyle = g; x.fillRect(0, 0, 96, 96); return c; }
  function bead(col, L) {                                      // one particle of the nucleus: lit from inside, its rim burning
    const c = canvas(64), x = c.getContext('2d'), g = x.createRadialGradient(27, 24, 0, 32, 32, 30);
    g.addColorStop(0, rgba(mix(col, L.hot, 0.92), 1)); g.addColorStop(0.3, rgba(mix(col, L.hot, 0.35), 1)); g.addColorStop(0.68, rgba(col, 1)); g.addColorStop(0.9, rgba(mix(col, [0, 0, 0], 0.4), 1)); g.addColorStop(1, rgba(mix(col, L.glow, 0.6), 1));
    x.fillStyle = g; x.beginPath(); x.arc(32, 32, 30, 0, TAU); x.fill(); return c;
  }
  const art = {};
  function artOf(m) {
    if (art[m]) return art[m]; const L = LOOKS[m], beads = [];
    for (let i = 0; i < L.k; i++) {                            // packed round the middle, evenly over a ball (a few in its heart)
      const inner = L.k > 8 && i < 1, n = L.k, y = n === 1 ? 0 : 1 - (i + 0.5) * 2 / n, r = Math.sqrt(1 - y * y), a = i * 2.39996;
      beads.push({x: n === 1 ? 0 : inner ? 0 : Math.cos(a) * r, y: inner ? 0 : y, z: n === 1 ? 0 : inner ? 0 : Math.sin(a) * r, p: i % 2 === 0});
    }
    return art[m] = {L, beads, size: L.k === 1 ? 0.27 : L.k < 8 ? 0.17 : 0.155, spread: L.k === 1 ? 0 : L.k < 8 ? 0.17 : L.k < 11 ? 0.2 : 0.225, a: plasma(L, 3.1), b: plasma(L, 17.6), P: bead(L.p, L), N: bead(L.n, L),
      halo: light([[0, rgba(L.glow, 0.62)], [0.34, rgba(L.glow, 0.27)], [0.7, rgba(L.glow, 0.07)], [1, rgba(L.glow, 0)]]),
      core: light([[0, rgba(L.hot, 0.95)], [0.25, rgba(L.hot, 0.45)], [0.6, rgba(L.glow, 0.2)], [1, rgba(L.glow, 0)]]),
      spark: light([[0, 'rgba(255,255,255,1)'], [0.2, 'rgba(255,255,255,.95)'], [0.34, rgba(L.e, 0.75)], [0.62, rgba(L.glow, 0.25)], [1, rgba(L.glow, 0)]])};
  }

  // ---------- one atom ----------
  function draw(x, cx, cy, R, m, t, o = {}) {
    const A = artOf(m), L = A.L, seed = o.seed || 0, px = o.px || 1, small = R < 17 * px, T = t + seed * 7.3, O = R * (small ? 1.12 : 1.22), min = 0.7 * px;
    const put = (img, r, a, rot) => { x.globalAlpha = a; if (rot) { x.save(); x.rotate(rot); x.drawImage(img, -r, -r, r * 2, r * 2); x.restore(); } else x.drawImage(img, -r, -r, r * 2, r * 2); };
    x.save(); x.translate(cx, cy); x.lineCap = 'round';
    const beat = 0.5 + 0.3 * Math.sin(T * 3.1) + 0.2 * Math.sin(T * 7.7 + 1.3);         // how hot it burns just now
    x.globalCompositeOperation = 'lighter';
    put(A.halo, R * (1.26 + 0.1 * beat), 0.78 + 0.22 * beat);
    const orbit = front => { for (let i = 0; i < L.orbits.length; i++) {               // the half of each orbit behind the nucleus, or the half in front
      const [tilt, open, speed, n] = L.orbits[i], rot = tilt + 0.1 * Math.sin(T * 0.5 + i * 2), ry = O * open, cs = Math.cos(rot), sn = Math.sin(rot);
      const at = a => { const u = Math.cos(a) * O, v = Math.sin(a) * ry; return [u * cs - v * sn, u * sn + v * cs]; };
      x.strokeStyle = rgba(L.glow, 1); x.globalAlpha = front ? 0.42 : 0.22; x.lineWidth = Math.max(min, R * 0.026); x.beginPath(); x.ellipse(0, 0, O, ry, rot, front ? 0 : Math.PI, front ? Math.PI : TAU); x.stroke();
      const dir = Math.sign(speed), SEG = small ? 8 : 18, long = small ? 1.2 : 1.65;
      for (let e = 0; e < n; e++) {
        const a0 = T * speed * TAU + e * TAU / n + i * 1.9; x.strokeStyle = rgba(L.e, 1);
        for (const [len, al, wd] of STREAK) {                  // the streak it leaves: one line over another, each shorter, wider and brighter
          x.beginPath(); let on = false;
          for (let s = 0; s <= SEG; s++) { const a = a0 - dir * long * len * s / SEG, is = (Math.sin(a) > 0) === front; if (is) { const p = at(a); on ? x.lineTo(p[0], p[1]) : x.moveTo(p[0], p[1]); } on = is; }
          x.globalAlpha = al * (front ? 1 : 0.5); x.lineWidth = Math.max(min, R * wd); x.stroke();
        }
        const near = Math.sin(a0); if ((near > 0) !== front) continue;
        const p = at(a0), r = R * (small ? 0.27 : 0.21) * (1 + 0.22 * near); x.globalAlpha = front ? 1 : 0.72; x.drawImage(A.spark, p[0] - r, p[1] - r, r * 2, r * 2);
      }
    } };
    orbit(false);
    put(A.a, R * (0.86 + 0.05 * beat), 0.9, T * 0.9); put(A.b, R * (0.8 - 0.05 * beat), 0.85, -T * 1.25);
    // the nucleus: turning in space, every particle trembling, light breaking out between them
    x.globalCompositeOperation = 'source-over';
    const N = small ? 1.2 : 1, ca = Math.cos(T * 0.8), sa = Math.sin(T * 0.8), cb = Math.cos(0.5 + 0.3 * Math.sin(T * 0.6)), sb = Math.sin(0.5 + 0.3 * Math.sin(T * 0.6)), br = R * A.spread * N * (1 + 0.07 * beat);
    put(A.core, R * 0.56 * N, 0.8);
    const list = A.beads.map((b, i) => { const u = b.x * ca + b.z * sa, w = b.z * ca - b.x * sa, v = b.y * cb - w * sb, z = b.y * sb + w * cb, j = R * 0.014; return {x: u * br + j * Math.sin(T * 23 + i * 5), y: v * br + j * Math.cos(T * 19 + i * 3), z, img: b.p ? A.P : A.N}; }).sort((a, b) => a.z - b.z);
    x.globalAlpha = 1; for (const b of list) { const r = R * A.size * N * (1 + 0.13 * b.z); x.drawImage(b.img, b.x - r, b.y - r, r * 2, r * 2); }
    x.globalCompositeOperation = 'lighter';
    put(A.core, R * (0.4 + 0.1 * beat) * N, 0.3 + 0.26 * beat); put(A.b, R * 0.62, 0.42, T * 1.7);
    orbit(true);
    x.restore();
  }

  // ---------- every atom in the page ----------
  const all = document.getElementsByClassName('apic'), stats = {drawn: 0, live: 0, ms: 0}; let last = 0, looked = 0, count = 0;
  function look(e) {                                           // can it be seen? then it has pixels, as many as it is big
    const r = e.getBoundingClientRect(), on = r.width > 3 && r.bottom > 0 && r.right > 0 && r.top < innerHeight && r.left < innerWidth && (!e.checkVisibility || e.checkVisibility({visibilityProperty: true, checkVisibilityCSS: true}));
    if (!on) { if (e.__on) { e.width = e.height = 1; e.__on = false; } return; }
    const d = Math.min(3, devicePixelRatio || 1), s = Math.min(420, Math.max(8, Math.round(e.offsetWidth * d))); if (e.width !== s || !e.__on) { e.width = e.height = s; e.__still = false; }
    e.__on = true; e.__px = d; if (e.__seed == null) e.__seed = (++count * 0.618) % 1;
  }
  function frame(now) {
    requestAnimationFrame(frame); if (!all.length) { stats.live = stats.drawn = 0; return; }
    if (now - last < 1000 / FPS - 4) return; last = now;
    const t0 = performance.now(), again = now - looked > 250; if (again) looked = now;
    for (const e of all) if (again || e.__on == null) { look(e); if (e.__on == null) e.__on = false; }     // (all the measuring first, then the drawing)
    let n = 0, live = 0;
    for (const e of all) {
      if (!e.__on) continue; live++; if (reduce.matches && e.__still) continue;
      const w = e.width, x = e.__x || (e.__x = e.getContext('2d')); x.clearRect(0, 0, w, w); draw(x, w / 2, w / 2, w / 2 / REACH, e.dataset.m, reduce.matches ? 1 : now / 1000, {seed: e.__seed, px: e.__px}); e.__still = true; n++;
    }
    stats.drawn = n; stats.live = live; stats.ms = performance.now() - t0;
  }
  requestAnimationFrame(frame);
  window.LFAtoms = {draw, has: m => !!LOOKS[m], REACH, stats};
})();
