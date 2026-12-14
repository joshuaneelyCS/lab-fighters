// Title Cards: the backdrop behind a player's robot on the versus screen and on the victory / defeat screen (js/present.js).
// Each player wears one (LFProgress.pro.look.card; bots get one from their personality). A card is plain data in the
// registry below, so a new one is a new entry: no change to the screens. PRESENTATION_GUIDE.md says how to add one.
//
//   LFCards.add(def)             adds (or replaces) a card. def:
//     id, name, short            its id (a-z, 0-9, -), the name a player sees, and a word for its tile on the profile
//     pal                        its colours: base (the panel's own colour), deep (shadows), hi (light), tone (what the
//                                artwork is recoloured to), ink (outlines, halftone), glow (the light behind the robot),
//                                rim (the robot's rim light, [r, g, b] 0..1)
//     art                        optional illustrated artwork: {src, crop: [x0, y0, x1, y1] (fractions of the picture),
//                                flip, color (0..1: how far it is recoloured to pal.tone), light (0..1: its contrast pass)}.
//                                src: a file ('media/present/cards/frozen.webp'), a data: URL, or 'builtin:lab' (the home
//                                screen's painting of the lab with its painted robot taken out). Missing or failing art
//                                falls back to the painted background alone.
//     paint                      the painted details drawn over (or instead of) the art: a list of PAINTERS ids, e.g.
//                                ['molecules', 'hazard']
//     halftone                   {ink, light}: how strong its two dot screens are (0..1)
//     fx                         the animated effects behind the robot, a list of FX ids: 'bubbles', 'embers', 'snow',
//                                'stars', 'beams', 'motes', 'drips', 'sparks'
//     lines                      the focus lines behind the robot: 0..1 (0: none)
//   LFCards.get(id), list()      a card (unknown ids get the default), every card
//   LFCards.paint(card, W, H, o) the card's still backdrop on a canvas of W x H device px (art, recolouring, painted details,
//                                halftone, ink strokes, vignette): painted once per screen, never per frame.
//                                o: {focus: [x, y] (fractions: where the robot stands), flip, dim (0..1, the loser's)}
//   LFCards.lines(card, W, H, o) the focus lines on a canvas of their own (they turn slowly, so they are a separate layer)
//   LFCards.fx(card)             the animated effects' markup (CSS animates them: no drawing per frame)
//   LFCards.ready(ids)           a promise once those cards' artwork is loaded (a screen paints without it, then again with
//                                it); LFCards.loaded(ids): has it
window.LFCards = (() => {
  const CARDS = {}, ORDER = [];
  const DEF = 'lab';
  const hex = h => { const v = parseInt(String(h).replace('#', ''), 16); return [(v >> 16) & 255, (v >> 8) & 255, v & 255]; };
  const rgba = (h, a) => { const [r, g, b] = hex(h); return `rgba(${r},${g},${b},${a})`; };
  function rng(seed) { let s = (seed >>> 0) || 0x9e3779b9; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
  const hash = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
  const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };

  function add(def) {
    if (!def || !/^[a-z0-9-]{1,24}$/.test(def.id || '')) throw new Error('LFCards.add: a card needs an id (a-z, 0-9, -)');
    const c = Object.assign({name: def.id, paint: [], fx: [], lines: 0.6, halftone: {ink: 0.5, light: 0.35}}, def);
    c.pal = Object.assign({base: '#5a2fd0', deep: '#14093a', hi: '#d9c8ff', tone: '#6b3cf0', ink: '#0c0614', glow: '#b58cff', rim: [0.62, 0.42, 1]}, def.pal || {});
    if (!CARDS[c.id]) ORDER.push(c.id);
    CARDS[c.id] = c;
    return c;
  }
  const get = id => CARDS[id] || CARDS[DEF];
  const list = () => ORDER.map(id => CARDS[id]);

  // ---------- artwork ----------
  const ART = {};                      // src -> promise of something drawable (an image or a canvas), or null
  const pic = src => new Promise(res => { const im = new Image(); im.onload = () => res(im); im.onerror = () => res(null); im.src = src; });
  const BUILTIN = {
    // the home screen's painting of the lab, its painted robot replaced by the patch of the painting without it
    // (tools/home_patch.py: LUMENBOT.patch covers BOX 300,560 to 650,1060 of the 941 x 1672 painting)
    async lab() {
      if (typeof HOMEPIC === 'undefined') return null;
      const im = await pic(HOMEPIC); if (!im) return null;
      const c = canvas(im.naturalWidth, im.naturalHeight), g = c.getContext('2d');
      g.drawImage(im, 0, 0);
      const patch = typeof LUMENBOT !== 'undefined' && LUMENBOT.patch ? await pic(LUMENBOT.patch) : null;
      if (patch) g.drawImage(patch, 300, 560, 350, 500);
      return c;
    }
  };
  function art(src) {
    if (!src) return Promise.resolve(null);
    if (!ART[src]) ART[src] = (src.startsWith('builtin:') ? (BUILTIN[src.slice(8)] || (async () => null))() : pic(src)).catch(() => null);
    return ART[src];
  }
  const done = {};                     // src -> what it loaded (once it has)
  const loaded = ids => ids.every(id => { const c = get(id), s = c.art && c.art.src; return !s || s in done; });
  function ready(ids) {
    return Promise.all([...new Set(ids)].map(id => { const c = get(id), s = c.art && c.art.src; return s ? art(s).then(a => { done[s] = a; }) : null; }));
  }

  // ---------- the still backdrop ----------
  // the art over the panel, cropped to its crop and covering W x H; the robot's side flips it if the card says so
  function cover(g, im, crop, W, H, flip) {
    const iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height;
    let [x0, y0, x1, y1] = crop || [0, 0, 1, 1];
    let sx = x0 * iw, sy = y0 * ih, sw = (x1 - x0) * iw, sh = (y1 - y0) * ih;
    const want = W / H;                // keep the crop's middle, trim it to the panel's shape
    if (sw / sh > want) { const n = sh * want; sx += (sw - n) / 2; sw = n; } else { const n = sw / want; sy += (sh - n) * 0.35; sh = n; }
    g.save();
    if (flip) { g.translate(W, 0); g.scale(-1, 1); }
    g.drawImage(im, sx, sy, sw, sh, 0, 0, W, H);
    g.restore();
  }
  function paint(card, W, H, o = {}) {
    const c = canvas(W, H), g = c.getContext('2d'), P = card.pal, R = rng(hash(card.id) ^ (o.seed || 0));
    const fx = (o.focus || [0.5, 0.5])[0] * W, fy = (o.focus || [0.5, 0.5])[1] * H, S = Math.min(W, H);
    // the card's own colour, light from the robot's side
    let gr = g.createLinearGradient(fx, 0, W - fx, H);
    gr.addColorStop(0, P.base); gr.addColorStop(0.65, P.deep); gr.addColorStop(1, P.deep);
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    // the artwork, recoloured to the card while keeping its own light and shade
    const a = card.art && done[card.art.src];
    if (a) {
      g.globalAlpha = card.art.alpha == null ? 1 : card.art.alpha;
      cover(g, a, card.art.crop, W, H, !!card.art.flip !== !!o.flip);
      g.globalAlpha = 1;
      g.globalCompositeOperation = 'color'; g.globalAlpha = card.art.color == null ? 0.72 : card.art.color;
      g.fillStyle = P.tone; g.fillRect(0, 0, W, H);
      g.globalCompositeOperation = 'soft-light'; g.globalAlpha = card.art.light == null ? 0.85 : card.art.light;
      gr = g.createRadialGradient(fx, fy, S * 0.05, fx, fy, Math.max(W, H) * 0.9);
      gr.addColorStop(0, P.hi); gr.addColorStop(0.5, P.base); gr.addColorStop(1, P.ink);
      g.fillStyle = gr; g.fillRect(0, 0, W, H);
      g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
    }
    // the card's painted details (chemistry doodles, hazard tape, frost, stars...)
    for (const id of card.paint || []) if (PAINTERS[id]) { g.save(); PAINTERS[id](g, W, H, P, R, {fx, fy, S, art: !!a}); g.restore(); }
    // depth: everything toward the edges and the far side sinks into the card's shadow colour
    gr = g.createRadialGradient(fx, fy, S * 0.15, fx, fy, Math.hypot(W, H) * 0.75);
    gr.addColorStop(0, rgba(P.deep, 0)); gr.addColorStop(1, rgba(P.deep, 0.78));
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    // the comic screens: ink dots, heavier away from the light; light dots round the robot
    const ht = card.halftone || {};
    if (ht.ink) halftone(g, W, H, S * 0.024, P.ink, ht.ink * 0.55, (x, y) => Math.min(1, Math.hypot(x - fx, y - fy) / (Math.max(W, H) * 0.85)) ** 1.4, 'multiply');
    if (ht.light) halftone(g, W, H, S * 0.03, P.hi, ht.light * 0.5, (x, y) => Math.max(0, 1 - Math.hypot(x - fx, y - fy) / (S * 0.75)) ** 1.6, 'screen', 0.4);
    // dry-brush ink strokes along the far edges, as a comic's panel is inked
    ink(g, W, H, P.ink, R, fx < W / 2);
    // the loser's: everything dimmer and greyer (painted in, so it costs nothing to show)
    if (o.dim) {
      g.globalCompositeOperation = 'saturation'; g.globalAlpha = 0.55 * o.dim; g.fillStyle = '#808080'; g.fillRect(0, 0, W, H);
      g.globalCompositeOperation = 'multiply'; g.globalAlpha = 0.45 * o.dim; g.fillStyle = '#3a3f58'; g.fillRect(0, 0, W, H);
      g.globalCompositeOperation = 'source-over'; g.globalAlpha = 1;
    }
    return c;
  }
  // a screen of dots on a 45-degree grid, each as big as k(x, y) (0..1) says, in col
  function halftone(g, W, H, step, col, alpha, k, op = 'source-over', floor = 0) {
    g.save(); g.globalCompositeOperation = op; g.globalAlpha = alpha; g.fillStyle = col;
    const c = Math.SQRT1_2, n = Math.ceil(Math.hypot(W, H) / step) + 2;
    g.beginPath();
    for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) {
      const u = i * step, v = j * step, x = W / 2 + (u - v) * c, y = H / 2 + (u + v) * c;
      if (x < -step || y < -step || x > W + step || y > H + step) continue;
      const r = step * 0.5 * Math.max(0, k(x, y) - floor) / (1 - floor);
      if (r < 0.35) continue;
      g.moveTo(x + r, y); g.arc(x, y, r, 0, 6.2832);
    }
    g.fill(); g.restore();
  }
  // a dry-brush stroke: many thin lines along one path, each a little off, some breaking up
  function brush(g, pts, w, col, alpha, R) {
    g.save(); g.strokeStyle = col; g.lineCap = 'round';
    const n = 26;
    for (let i = 0; i < n; i++) {
      const off = (i / (n - 1) - 0.5) * w, jit = () => (R() - 0.5) * w * 0.08;
      g.globalAlpha = alpha * (0.35 + 0.65 * R()); g.lineWidth = w / n * (1 + R() * 2.2);
      g.beginPath();
      const a0 = R() * 0.12, a1 = 1 - R() * 0.25;
      for (let k = 0; k <= 12; k++) {
        const t = a0 + (a1 - a0) * k / 12, q = along(pts, t), nn = q.n;
        const x = q.x + nn[0] * off + jit(), y = q.y + nn[1] * off + jit();
        if (k) g.lineTo(x, y); else g.moveTo(x, y);
      }
      g.stroke();
    }
    g.restore();
  }
  function along(pts, t) {             // a point t of the way along a polyline, and its normal
    const L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const d = t * L[L.length - 1]; let i = 1; while (i < L.length - 1 && L[i] < d) i++;
    const k = (d - L[i - 1]) / ((L[i] - L[i - 1]) || 1), a = pts[i - 1], b = pts[i], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy) || 1;
    return {x: a[0] + dx * k, y: a[1] + dy * k, n: [-dy / l, dx / l]};
  }
  function ink(g, W, H, col, R, left) {
    const s = left ? 1 : -1, x0 = left ? W : 0;
    brush(g, [[x0 + s * 0.08 * W, -0.05 * H], [x0 - s * 0.05 * W, 0.4 * H], [x0 + s * 0.06 * W, 1.05 * H]], W * 0.16, col, 0.55, R);
    brush(g, [[-0.1 * W, H * 1.02], [0.5 * W, H * 0.9], [1.1 * W, H * 1.05]], H * 0.12, col, 0.5, R);
    brush(g, [[x0 - s * 0.45 * W, -0.04 * H], [x0 + s * 0.1 * W, 0.08 * H]], H * 0.08, col, 0.45, R);
  }

  // ---------- painted details: each draws over the backdrop. (g, W, H, pal, random, {fx, fy, S, art}) ----------
  const font = (px, w = 700) => `${w} ${px}px 'Drip', 'Knewave', 'Barlow Condensed', system-ui, sans-serif`;
  const PAINTERS = {
    // chalk-line chemistry in the empty corners: benzene rings with their groups written on, a chain of atoms
    molecules(g, W, H, P, R, o) {
      g.strokeStyle = rgba(P.hi, 0.42); g.fillStyle = rgba(P.hi, 0.5); g.lineWidth = Math.max(1.2, o.S * 0.005); g.lineJoin = 'round';
      const far = o.fx > W / 2 ? 0.2 : 0.8;
      ring(g, W * far, H * 0.16, o.S * 0.075, ['NH₂', null, null, 'H₃C', null, null], o.S, P);
      ring(g, W * (1 - far * 0.25 - 0.1), H * 0.82, o.S * 0.06, [null, 'OH', null, null, 'O', null], o.S, P);
      chain(g, W * (far > 0.5 ? 0.62 : 0.08), H * 0.5, o.S * 0.06, R, P, o.S);
    },
    // a strip of hazard tape across a bottom corner, and a faded radiation sign
    hazard(g, W, H, P, R, o) {
      g.save(); g.translate(o.fx > W / 2 ? W * 0.05 : W * 0.95, H * 0.93); g.rotate(o.fx > W / 2 ? -0.18 : 0.18);
      const w = W * 0.75, h = o.S * 0.07;
      g.beginPath(); g.rect(-w / 2, -h / 2, w, h); g.clip();
      g.fillStyle = 'rgba(246,194,26,.55)'; g.fillRect(-w / 2, -h / 2, w, h);
      g.fillStyle = rgba(P.ink, 0.7);
      for (let x = -w / 2 - h; x < w / 2 + h; x += h * 1.4) { g.beginPath(); g.moveTo(x, h / 2); g.lineTo(x + h * 0.7, h / 2); g.lineTo(x + h * 1.4, -h / 2); g.lineTo(x + h * 0.7, -h / 2); g.fill(); }
      g.restore();
      trefoil(g, o.fx > W / 2 ? W * 0.16 : W * 0.84, H * 0.22, o.S * 0.11, rgba(P.hi, 0.18));
    },
    // goo running down from the top edge, a drop on each end
    drips(g, W, H, P, R) {
      g.fillStyle = rgba(P.hi, 0.35);
      g.fillRect(0, 0, W, H * 0.02);
      for (let i = 0; i < 9; i++) {
        const x = W * (0.04 + 0.92 * R()), w = W * (0.012 + R() * 0.02), l = H * (0.04 + R() * 0.16);
        g.beginPath(); g.moveTo(x - w, 0); g.lineTo(x - w * 0.6, l); g.arc(x, l, w * 0.75, Math.PI, 0, true); g.lineTo(x + w, 0); g.fill();
        g.beginPath(); g.arc(x, l + w * 2.2, w * 0.55, 0, 6.2832); g.fill();
      }
      biohazard(g, W * 0.82, H * 0.2, Math.min(W, H) * 0.09, rgba(P.hi, 0.16));
    },
    // frost creeping in from the corners: branching ice crystals
    frost(g, W, H, P, R) {
      g.strokeStyle = 'rgba(235,250,255,.5)'; g.lineCap = 'round';
      const branch = (x, y, a, l, d) => {
        if (d > 4 || l < 3) return;
        const x2 = x + Math.cos(a) * l, y2 = y + Math.sin(a) * l;
        g.lineWidth = Math.max(0.8, 3.2 - d * 0.6); g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke();
        for (let k = 0; k < 3; k++) branch(x + (x2 - x) * (0.35 + k * 0.25), y + (y2 - y) * (0.35 + k * 0.25), a + (k % 2 ? 0.75 : -0.75) + (R() - 0.5) * 0.3, l * 0.42, d + 1);
        branch(x2, y2, a + (R() - 0.5) * 0.5, l * 0.7, d + 1);
      };
      const S = Math.min(W, H);
      for (const [x, y, a] of [[0, 0, 0.8], [W, 0, 2.35], [0, H, -0.8], [W, H, -2.35]]) for (let k = 0; k < 3; k++) branch(x, y, a + (k - 1) * 0.45, S * (0.1 + R() * 0.08), 0);
    },
    // deep space: a nebula, a ringed planet, the stars (the art-less cards)
    space(g, W, H, P, R, o) {
      for (let i = 0; i < 4; i++) {
        const x = W * R(), y = H * R(), r = Math.max(W, H) * (0.25 + R() * 0.3), gr = g.createRadialGradient(x, y, 0, x, y, r);
        gr.addColorStop(0, rgba(i % 2 ? P.glow : P.hi, 0.22)); gr.addColorStop(1, rgba(P.glow, 0));
        g.fillStyle = gr; g.fillRect(0, 0, W, H);
      }
      for (let i = 0; i < 160; i++) { g.fillStyle = `rgba(255,255,255,${0.25 + R() * 0.6})`; const r = R() < 0.92 ? 0.6 + R() * 0.9 : 1.6 + R() * 1.4; g.beginPath(); g.arc(W * R(), H * R(), r * W / 400, 0, 6.2832); g.fill(); }
      const px = o.fx > W / 2 ? W * 0.18 : W * 0.82, py = H * 0.26, pr = o.S * 0.13;
      let gr = g.createRadialGradient(px - pr * 0.4, py - pr * 0.4, pr * 0.1, px, py, pr);
      gr.addColorStop(0, P.hi); gr.addColorStop(0.6, P.base); gr.addColorStop(1, P.deep);
      g.fillStyle = gr; g.beginPath(); g.arc(px, py, pr, 0, 6.2832); g.fill();
      g.strokeStyle = rgba(P.hi, 0.7); g.lineWidth = pr * 0.08; g.beginPath(); g.ellipse(px, py, pr * 1.75, pr * 0.42, -0.35, 0, 6.2832); g.stroke();
      g.lineWidth = pr * 0.05; g.strokeStyle = P.ink; g.beginPath(); g.arc(px, py, pr, 0, 6.2832); g.stroke();
    },
    // a comic's explosion: a big spiky burst behind the robot, ray upon ray
    burst(g, W, H, P, R, o) {
      const n = 22, rr = Math.hypot(W, H);
      for (let i = 0; i < n; i++) {
        const a0 = i / n * 6.2832, a1 = a0 + 6.2832 / n * 0.5;
        g.fillStyle = i % 2 ? rgba(P.hi, 0.42) : rgba(P.glow, 0.3);
        g.beginPath(); g.moveTo(o.fx, o.fy); g.lineTo(o.fx + Math.cos(a0) * rr, o.fy + Math.sin(a0) * rr); g.lineTo(o.fx + Math.cos(a1) * rr, o.fy + Math.sin(a1) * rr); g.fill();
      }
      g.strokeStyle = P.ink; g.lineWidth = o.S * 0.012; g.lineJoin = 'miter'; g.fillStyle = P.hi;
      g.beginPath();
      for (let i = 0; i <= 28; i++) { const a = i / 28 * 6.2832, r = o.S * (i % 2 ? 0.26 : 0.4) * (0.85 + R() * 0.3); g[i ? 'lineTo' : 'moveTo'](o.fx + Math.cos(a) * r, o.fy + Math.sin(a) * r); }
      g.globalAlpha = 0.5; g.fill(); g.globalAlpha = 0.8; g.stroke();
    },
    // manga: white paper, ink speed lines raking in toward the robot
    manga(g, W, H, P, R, o) {
      g.fillStyle = P.ink;
      for (let i = 0; i < 120; i++) {
        const a = R() * 6.2832, r0 = o.S * (0.32 + R() * 0.25), r1 = Math.hypot(W, H), w = 0.004 + R() * 0.012;
        g.globalAlpha = 0.5 + R() * 0.5;
        g.beginPath(); g.moveTo(o.fx + Math.cos(a) * r0, o.fy + Math.sin(a) * r0); g.lineTo(o.fx + Math.cos(a - w) * r1, o.fy + Math.sin(a - w) * r1); g.lineTo(o.fx + Math.cos(a + w) * r1, o.fy + Math.sin(a + w) * r1); g.fill();
      }
      g.globalAlpha = 1;
    },
    // the club: coloured beams from the lights above, a lit floor
    beams(g, W, H, P, R) {
      g.globalCompositeOperation = 'screen';
      for (let i = 0; i < 5; i++) {
        const x = W * (0.1 + i * 0.2), a = (R() - 0.5) * 0.7, l = H * 1.2, w = W * 0.1, col = i % 2 ? P.glow : P.hi;
        const gr = g.createLinearGradient(x, 0, x + Math.sin(a) * l, l);
        gr.addColorStop(0, rgba(col, 0.42)); gr.addColorStop(1, rgba(col, 0));
        g.fillStyle = gr; g.beginPath(); g.moveTo(x - 3, 0); g.lineTo(x + 3, 0); g.lineTo(x + Math.sin(a) * l + w, l); g.lineTo(x + Math.sin(a) * l - w, l); g.fill();
      }
      g.globalCompositeOperation = 'source-over';
    },
    // a reactor's glow: concentric warning rings and a big faded trefoil
    reactor(g, W, H, P, R, o) {
      trefoil(g, o.fx > W / 2 ? W * 0.2 : W * 0.8, H * 0.3, o.S * 0.2, rgba(P.hi, 0.2));
      g.strokeStyle = rgba(P.hi, 0.18);
      for (let i = 1; i < 6; i++) { g.lineWidth = o.S * 0.006 * i; g.beginPath(); g.arc(o.fx, o.fy, o.S * 0.16 * i, 0, 6.2832); g.stroke(); }
    }
  };
  function ring(g, x, y, r, groups, S, P) {   // a benzene ring (alternate double bonds) with its groups
    const pts = [...Array(6)].map((_, i) => [x + Math.cos(i * Math.PI / 3 - Math.PI / 6) * r, y + Math.sin(i * Math.PI / 3 - Math.PI / 6) * r]);
    g.beginPath(); pts.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...p)); g.closePath(); g.stroke();
    for (let i = 0; i < 6; i += 2) { const a = pts[i], b = pts[(i + 1) % 6], k = 0.2; g.beginPath(); g.moveTo(a[0] + (x - a[0]) * k, a[1] + (y - a[1]) * k); g.lineTo(b[0] + (x - b[0]) * k, b[1] + (y - b[1]) * k); g.stroke(); }
    g.font = font(Math.round(S * 0.045)); g.textAlign = 'center'; g.textBaseline = 'middle';
    groups.forEach((t, i) => {
      if (!t) return;
      const p = pts[i], dx = p[0] - x, dy = p[1] - y, e = [p[0] + dx * 0.55, p[1] + dy * 0.55];
      g.beginPath(); g.moveTo(...p); g.lineTo(e[0], e[1]); g.stroke();
      g.fillText(t, p[0] + dx * 0.95, p[1] + dy * 0.95);
    });
  }
  function chain(g, x, y, r, R, P, S) {   // a little ball-and-stick molecule
    const at = [[x, y]];
    for (let i = 1; i < 4; i++) { const a = -0.6 + R() * 1.2 + (i % 2 ? 0.5 : -0.5); at.push([at[i - 1][0] + Math.cos(a) * r * 1.4, at[i - 1][1] + Math.sin(a) * r * 1.4]); }
    g.beginPath(); at.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](...p)); g.stroke();
    for (const [i, p] of at.entries()) { g.beginPath(); g.arc(p[0], p[1], r * (i % 2 ? 0.28 : 0.38), 0, 6.2832); g.globalAlpha = 0.5; g.fill(); g.globalAlpha = 1; g.stroke(); }
  }
  function trefoil(g, x, y, r, col) {
    g.fillStyle = col;
    for (let i = 0; i < 3; i++) { const a = -Math.PI / 2 + i * 2.0944; g.beginPath(); g.moveTo(x, y); g.arc(x, y, r, a - 0.52, a + 0.52); g.closePath(); g.fill(); }
    g.beginPath(); g.arc(x, y, r * 0.18, 0, 6.2832); g.fill();
    g.globalCompositeOperation = 'destination-out'; g.beginPath(); g.arc(x, y, r * 0.26, 0, 6.2832); g.lineWidth = r * 0.06; g.stroke(); g.globalCompositeOperation = 'source-over';
  }
  function biohazard(g, x, y, r, col) {
    g.strokeStyle = col; g.lineWidth = r * 0.16;
    for (let i = 0; i < 3; i++) { const a = -Math.PI / 2 + i * 2.0944; g.beginPath(); g.arc(x + Math.cos(a) * r * 0.45, y + Math.sin(a) * r * 0.45, r * 0.5, 0, 6.2832); g.stroke(); }
    g.beginPath(); g.arc(x, y, r * 0.55, 0, 6.2832); g.stroke();
  }

  // ---------- the focus lines: wedges raking out from behind the robot (a layer of their own: they turn) ----------
  function lines(card, W, H, o = {}) {
    const c = canvas(W, H), g = c.getContext('2d'), P = card.pal, R = rng(hash(card.id + 'l'));
    const fx = (o.focus || [0.5, 0.5])[0] * W, fy = (o.focus || [0.5, 0.5])[1] * H, rr = Math.hypot(W, H), S = Math.min(W, H);
    g.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 64; i++) {
      const a = R() * 6.2832, w = 0.006 + R() * 0.02, r0 = S * (0.18 + R() * 0.2);
      g.fillStyle = rgba(o.gold ? '#ffd23a' : P.hi, (0.05 + R() * 0.12) * (card.lines || 0));
      g.beginPath(); g.moveTo(fx + Math.cos(a) * r0, fy + Math.sin(a) * r0); g.lineTo(fx + Math.cos(a - w) * rr, fy + Math.sin(a - w) * rr); g.lineTo(fx + Math.cos(a + w) * rr, fy + Math.sin(a + w) * rr); g.fill();
    }
    return c;
  }

  // ---------- the animated effects: a handful of elements each, moved by CSS (css/present.css, .pfx-*) ----------
  const FX = {
    bubbles: 12, embers: 16, snow: 18, stars: 14, motes: 12, sparks: 10, beams: 3, drips: 6
  };
  function fx(card) {
    const R = rng(hash(card.id + 'fx'));
    return (card.fx || []).filter(k => FX[k]).map(k => `<div class="pfx pfx-${k}" aria-hidden="true">${Array.from({length: FX[k]}, (_, i) =>
      `<i style="--x:${(R() * 100).toFixed(1)}%;--y:${(R() * 100).toFixed(1)}%;--s:${(0.5 + R()).toFixed(2)};--d:${(2.4 + R() * 3.6).toFixed(2)}s;--w:${(-R() * 6).toFixed(2)}s;--k:${(R() * 2 - 1).toFixed(2)}"></i>`).join('')}</div>`).join('');
  }

  // ---------- the cards ----------
  // the lab painting's crops: its left side (a tube tower, the bench with its flasks and microscope), its right side (the
  // other tower, the robot arm), and the dome above
  const LEFT = [0, 0.03, 0.66, 0.6], RIGHT = [0.34, 0.03, 1, 0.6], DOME = [0.08, 0, 0.92, 0.42];
  add({id: 'lab', name: 'Experimental Lab', short: 'Lab', pal: {base: '#6a35e6', deep: '#170a45', hi: '#e2d4ff', tone: '#7a46ff', ink: '#0c0614', glow: '#b58cff', rim: [0.62, 0.42, 1]},
    art: {src: 'builtin:lab', crop: LEFT, color: 0.7, light: 0.8}, paint: ['molecules'], fx: ['bubbles', 'motes'], lines: 0.7});
  add({id: 'furnace', name: 'Industrial Furnace', short: 'Furnace', pal: {base: '#f2620e', deep: '#3d1203', hi: '#ffe0b0', tone: '#ff6a16', ink: '#1a0702', glow: '#ffb35a', rim: [1, 0.55, 0.2]},
    art: {src: 'builtin:lab', crop: RIGHT, color: 0.78, light: 0.8}, paint: ['hazard', 'molecules'], fx: ['embers', 'sparks'], lines: 0.7});
  add({id: 'club', name: 'Chemical Nightclub', short: 'Nightclub', pal: {base: '#c21fd6', deep: '#16052a', hi: '#7ff6ff', tone: '#d02ee8', ink: '#08030f', glow: '#ff4fe0', rim: [1, 0.3, 0.9]},
    art: {src: 'builtin:lab', crop: DOME, color: 0.6, light: 0.9}, paint: ['beams'], fx: ['beams', 'motes', 'sparks'], lines: 0.5, halftone: {ink: 0.45, light: 0.5}});
  add({id: 'toxic', name: 'Toxic Wasteland', short: 'Toxic', pal: {base: '#5fbf12', deep: '#0d2205', hi: '#e8ff8a', tone: '#7ad61a', ink: '#061003', glow: '#c6ff3a', rim: [0.6, 1, 0.25]},
    art: {src: 'builtin:lab', crop: RIGHT, flip: true, color: 0.75, light: 0.85}, paint: ['drips', 'hazard'], fx: ['drips', 'bubbles'], lines: 0.6});
  add({id: 'reactor', name: 'Nuclear Reactor', short: 'Reactor', pal: {base: '#e3c20c', deep: '#1f1a02', hi: '#fff6b0', tone: '#f2d214', ink: '#0d0b02', glow: '#d7ff4a', rim: [0.85, 1, 0.3]},
    art: {src: 'builtin:lab', crop: DOME, flip: true, color: 0.72, light: 0.9}, paint: ['reactor', 'hazard'], fx: ['motes', 'sparks'], lines: 0.6});
  add({id: 'frozen', name: 'Frozen Lab', short: 'Frozen', pal: {base: '#3aa6e8', deep: '#061c33', hi: '#f0fbff', tone: '#59b9ff', ink: '#03101c', glow: '#bdf0ff', rim: [0.6, 0.9, 1]},
    art: {src: 'builtin:lab', crop: LEFT, flip: true, color: 0.62, light: 0.9}, paint: ['frost', 'molecules'], fx: ['snow'], lines: 0.5});
  add({id: 'space', name: 'Outer Space', short: 'Space', pal: {base: '#2a2f9e', deep: '#04051a', hi: '#c9d6ff', tone: '#3b46d8', ink: '#02020a', glow: '#8a7dff', rim: [0.55, 0.6, 1]},
    paint: ['space'], fx: ['stars'], lines: 0.4, halftone: {ink: 0.3, light: 0.2}});
  add({id: 'comic', name: 'Comic Explosion', short: 'Comic', pal: {base: '#ff3b2f', deep: '#5a0a06', hi: '#ffe14a', tone: '#ff3b2f', ink: '#120202', glow: '#ffd23a', rim: [1, 0.8, 0.3]},
    paint: ['burst'], fx: ['sparks'], lines: 0.9, halftone: {ink: 0.7, light: 0.6}});
  add({id: 'manga', name: 'Minimal Manga', short: 'Manga', pal: {base: '#f4f1ea', deep: '#b9b4a8', hi: '#ffffff', tone: '#f4f1ea', ink: '#0b0b0b', glow: '#ffffff', rim: [0.9, 0.9, 0.9]},
    paint: ['manga'], fx: [], lines: 0, halftone: {ink: 0.6, light: 0}});

  return {add, get, list, paint, lines, fx, art, ready, loaded, PAINTERS, FX, DEF, has: id => !!CARDS[id]};
})();
