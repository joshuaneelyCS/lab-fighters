// What you collect, going where it is kept (the owner, 2026-12-19: "I buy 40 bouncy bombs and then I get the animation of like these 40 bouncy
// bombs going into my laboratory... so it feels like I'm actually collecting them rather than just clicking a button", and then: "for
// everything. It just shows it collecting into your bank, into your whatever"). Cards pour down onto a pile one by one as their number
// climbs, then fly into the Laboratory one by one; atoms the same, all kinds at once; something to wear or do goes to Customize, an arena to
// the Sandbox. Credits have their own fall (js/ui/credits.js), and Platinum Credits fly to their balance (LFUI.flyCoins).
//   LFUI.haul.deal(things, done)       bought or handed over: down onto a pile in front of you, and in. A tap hurries it, the next skips the rest
//   LFUI.haul.send(things, done, o)    in front of you already: straight in from where each stands (its `at`: a DOMRect). It never holds you up.
//                                      o.over: the menu's bar is out of sight (another case is about to open over it); o.quiet: not a sound
//       What deal() shows is bought or claimed, and those have their one sound already (the purchase, or the button's click: the owner, 2026-12-17), so
//       it is only felt. send() sounds like the case it came out of: a tick for each, a landing.
//       things: {kind: 'card', k: a construct, n, bp: still a blueprint} | {kind: 'atom', k: a class or a Catalyst's size, n} | {kind: 'look', pic: its picture, to: 'style' | 'arena'}
//       done(): they are in (at once on a phone set to less motion)
//   LFUI.haul.snap(el)                 a picture of el as it is now (its canvases and images), for a look
//   LFUI.haul.purse('coin' | 'bucks', o)   the balance in sight, to fly to: {chip, bye()}; one of its own comes in at the top if there is none
// Where each thing goes: the bar's own tile (Laboratory, Sandbox) or the spray can on Home, if you can see it; a tile of its own comes up
// at the foot of the screen if you can't. All of it is drawn on one canvas, each card and atom from one small picture made as it starts.
LFUI.add('haul', (() => {
  const U = LFUI, MOST = 48;                                   // the most cards and atoms in the air: for more than that, each stands for a few
  const T = {lead: 0.05, rise: 0.36, first: 0.1, hold: 0.4, lone: 0.5, fly: 0.46, spread: 0.85, rest: 0.55, out: 0.22, hurry: 3.2};   // seconds; hurry: how many times faster after a tap
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v, lerp = (a, b, k) => a + (b - a) * k, out3 = u => 1 - (1 - u) ** 3, rnd = (a, b) => a + Math.random() * (b - a);
  const HEX = [[0.5, 0], [1, 0.25], [1, 0.75], [0.5, 1], [0, 0.75], [0, 0.25]], TALL = 1.1547, EDGE = 0.035;   // a card: its height for its width, and how thick one is
  const PLACES = {lab: {go: 'build', say: 'Laboratory', ic: '<svg aria-hidden="true"><use href="#n-lab"/></svg>'}, arena: {go: 'sandbox', say: 'Sandbox', ic: '<svg aria-hidden="true"><use href="#n-sandbox"/></svg>'}, style: {say: 'Customize', ic: '<img src="media/station/tab-colour.webp?v=1" alt="">'}};
  let cur = null, hold = false;

  // ---------- one picture of each thing ----------
  const canvas = (w, h) => { const c = document.createElement('canvas'); c.width = Math.max(1, Math.round(w)); c.height = Math.max(1, Math.round(h)); return c; };
  const load = src => { const i = new Image(); i.src = src; return (i.decode ? i.decode() : new Promise((ok, no) => { i.onload = ok; i.onerror = no; })).then(() => i, () => null); };
  const hexPath = (x, w, h, y = 0) => {                       // the card's outline: its frame's, the corners rounded (r: 10.3 of the card's 100 across), never a point
    const P = HEX.map(([a, b]) => [a * w, y + b * h]), r = w * 0.103; x.beginPath(); x.moveTo((P[5][0] + P[0][0]) / 2, (P[5][1] + P[0][1]) / 2);
    P.forEach((p, i) => x.arcTo(p[0], p[1], P[(i + 1) % 6][0], P[(i + 1) % 6][1], r)); x.closePath();
  };
  const rgbOf = c => { const v = parseInt(String(c).replace('#', ''), 16) || 0; return [v >> 16 & 255, v >> 8 & 255, v & 255]; }, mix = (c, to, k) => `rgb(${c.map((v, i) => Math.round(v * k + to[i] * (1 - k))).join(',')})`;
  function slope(x, w, h, deg, stops) {                        // CSS's linear-gradient(deg, ...)
    const a = deg * Math.PI / 180, l = Math.abs(w * Math.sin(a)) + Math.abs(h * Math.cos(a)), dx = Math.sin(a) * l / 2, dy = -Math.cos(a) * l / 2, g = x.createLinearGradient(w / 2 - dx, h / 2 - dy, w / 2 + dx, h / 2 + dy);
    for (const [at, c] of stops) g.addColorStop(at, c); return g;
  }
  // the same card as hexCard's (index.html: .hx): its picture, and its frame in its rarity's colour (.hx.rar::before and its mask); or a blueprint's blue
  const FRAME = [['M46.0 5.1Q50.0 2.8 54.0 5.1L93.6 27.9Q97.6 30.3 97.6 34.9L97.6 80.6Q97.6 85.2 93.6 87.5L54.0 110.4Q50.0 112.7 46.0 110.4L6.4 87.5Q2.4 85.2 2.4 80.6L2.4 34.9Q2.4 30.3 6.4 27.9Z', 4.8, 1],
    ['M47.2 8.5Q50.0 6.9 52.8 8.5L91.2 30.7Q94.0 32.3 94.0 35.5L94.0 80.0Q94.0 83.1 91.2 84.7L52.8 107.0Q50.0 108.5 47.3 107.0L8.8 84.7Q6.0 83.1 6.0 80.0L6.0 35.5Q6.0 32.3 8.7 30.7Z', 2.6, 0.75]];
  // the rarer frames' tints (index.html, .hx.rar.r-variant / r-prime): a tone for each side, from the top right one clockwise, lit from the top left; the Hyper's is the crystal's facets
  const SIDES = {variant: ['#64b8fd', '#2a8ee8', '#1368cc', '#2283e0', '#4aa8f8', '#c9eaff'], prime: ['#ffe9a6', '#f5c64e', '#e0a632', '#c98d22', '#e8b23c', '#fff3c8']};
  function sides(x, w, h, tones) {                            // CSS's conic-gradient(from -4deg, a side's tone 8deg short of each corner)
    if (!x.createConicGradient) return null;
    const g = x.createConicGradient((-94) * Math.PI / 180, w / 2, h / 2);
    tones.forEach((c, i) => { g.addColorStop((i * 60 + (i ? 4 : 0)) / 360, c); g.addColorStop((i * 60 + 56) / 360, c); }); g.addColorStop(1, tones[0]); return g;
  }
  let facetPic = null;
  const facets = () => facetPic || (facetPic = (() => {        // the Hyper's crystal, from the page's own CSS, so the two never differ
    const e = U.el('<span class="hx rar r-hyper" style="position:absolute;visibility:hidden"></span>'); document.body.appendChild(e);
    const m = /url\("?(data:image\/svg\+xml[^")]+)"?\)/.exec(getComputedStyle(e, '::before').backgroundImage); e.remove(); return m ? load(m[1]) : Promise.resolve(null);
  })());
  async function card(k, w, bp) {                              // w: its width in the canvas's own pixels. Under its face, its edge: that is what makes a pile of them
    const box = document.createElement('div'); box.innerHTML = U.H.hexCard(k, 'own'); const src = (box.querySelector('.hx-pic') || {}).src, img = src ? await load(src) : null;
    const h = w * TALL, e = Math.max(1, w * EDGE), c = canvas(w, h + e), x = c.getContext('2d'), col = bp ? [60, 170, 235] : rgbOf(LFRarity.of(k).col);
    hexPath(x, w, h, e); x.fillStyle = mix(col, [0, 0, 0], 0.42); x.fill();
    x.save(); hexPath(x, w, h); x.clip(); x.fillStyle = mix(col, [10, 8, 24], 0.4); x.fillRect(0, 0, w, h); if (img) x.drawImage(img, 0, 0, w, h);
    if (bp) {
      x.globalCompositeOperation = 'color'; x.fillStyle = slope(x, w, h, 160, [[0, '#6fdcff'], [1, '#1f86dc']]); x.fillRect(0, 0, w, h);
      x.globalCompositeOperation = 'source-over'; x.fillStyle = slope(x, w, h, 160, [[0, '#2aaeea59'], [1, '#0b5fb37a']]); x.fillRect(0, 0, w, h); x.fillStyle = '#dff8ff47';
      for (let i = 0; i <= 8; i++) x.fillRect(w * i / 8, 0, Math.max(1, w / 130), h); for (let i = 0; i <= 10; i++) x.fillRect(0, h * i / 10, w, Math.max(1, w / 130));
    } else {
      const f = canvas(w, h), y = f.getContext('2d'); y.save(); y.scale(w / 100, h / 115.47); y.strokeStyle = '#000'; for (const [d, t, a] of FRAME) { y.lineWidth = t; y.globalAlpha = a; y.stroke(new Path2D(d)); } y.restore();
      const rk = U.H.rarKey(k), pic = rk === 'hyper' && await facets(), tint = SIDES[rk] && sides(y, w, h, SIDES[rk]);
      y.globalCompositeOperation = 'source-in'; if (pic) y.drawImage(pic, 0, 0, w, h); else { y.fillStyle = tint || slope(y, w, h, 155, [[0, mix(col, [255, 255, 255], 0.55)], [0.38, mix(col, col, 1)], [0.62, mix(col, [0, 0, 0], 0.7)], [0.84, mix(col, col, 1)]]); y.fillRect(0, 0, w, h); }
      x.globalCompositeOperation = 'hard-light'; x.drawImage(f, 0, 0); f.width = f.height = 1;
    }
    x.restore(); return c;
  }
  function atom(m, w) {                                        // the atom itself, alive (js/ui/atoms.js): drawn again every frame (alive, below)
    if (LF_CONFIG.catalysts[m]) { const c = canvas(w * LFAtoms.REACH, w * LFAtoms.REACH), z = w * 1.15; load(`media/shop/xi-${m}.webp?v=1`).then(i => { if (i && c.width > 1) c.getContext('2d').drawImage(i, (c.width - z) / 2, (c.height - z) / 2, z, z); }); return c; }   // (a Catalyst: its picture)
    const c = canvas(w * LFAtoms.REACH, w * LFAtoms.REACH); c.__m = m; c.__s = Math.random(); aliveOne(c); return c;
  }
  function aliveOne(c) { const x = c.getContext('2d'), w = c.width; x.clearRect(0, 0, w, w); LFAtoms.draw(x, w / 2, w / 2, w / 2 / LFAtoms.REACH, c.__m, performance.now() / 1000, {seed: c.__s, px: Math.min(3, devicePixelRatio || 1)}); }
  const alive = C => { for (const p of C.piles) if (p.kind === 'atom' && p.pic && p.pic.__m) aliveOne(p.pic); };
  function glow(rgb) { const c = canvas(128, 128), x = c.getContext('2d'), g = x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, `rgba(${rgb},.95)`); g.addColorStop(0.35, `rgba(${rgb},.36)`); g.addColorStop(1, `rgba(${rgb},0)`); x.fillStyle = g; x.fillRect(0, 0, 128, 128); return c; }
  function snap(el) {
    const r = el && el.getBoundingClientRect(); if (!r || !r.width) return null; const d = Math.min(2, devicePixelRatio || 1), c = canvas(r.width * d, r.height * d), x = c.getContext('2d'); x.scale(d, d); let any = false;
    for (const e of el.querySelectorAll('canvas,img')) {
      const b = e.getBoundingClientRect(), s = getComputedStyle(e), nw = e.naturalWidth || e.width, nh = e.naturalHeight || e.height; if (b.width < 2 || nw < 2 || s.visibility === 'hidden' || +s.opacity < 0.05) continue;
      let w = b.width, h = b.height; if (e.tagName === 'IMG' && s.objectFit === 'contain') { const k = Math.min(w / nw, h / nh); w = nw * k; h = nh * k; }
      x.save(); if (/50%|9{2,}px/.test(s.borderRadius)) { x.beginPath(); x.ellipse(b.left - r.left + b.width / 2, b.top - r.top + b.height / 2, b.width / 2, b.height / 2, 0, 0, 7); x.clip(); }
      try { x.drawImage(e, b.left - r.left + (b.width - w) / 2, b.top - r.top + (b.height - h) / 2, w, h); any = true; } catch (err) {} x.restore();
    }
    return any ? c : null;
  }

  // ---------- where it goes ----------
  const seen = e => { const r = e && e.getBoundingClientRect(); return r && r.width > 4 && r.top < innerHeight && r.bottom > 0 && r.left < innerWidth && r.right > 0 ? r : null; };
  const shut = () => { const s = U.$('shell'); return !s || s.hidden || s.classList.contains('passm') || s.classList.contains('gbm') || document.body.classList.contains('xb-on') || U.H.scr === 'arena'; };   // the menu's bar can't be seen: a match, the Bad Pass, the daily gifts, the clearances
  function place(C, to) {
    if (C.to[to]) return C.to[to]; const D = C.to[to] = {to, el: null, own: false, n: 0, got: 0, hot: 0, tick: 0, x: 0, y: 0, top: 0, groups: {}}, P = PLACES[to];
    let e = C.o.over || shut() ? null : P.go ? document.querySelector(`#nav .nv[data-go="${P.go}"]`) : U.H.scr === 'home' && !document.body.classList.contains('st-on') ? U.$('stArm') : null;
    if (e && !e.hidden && seen(e)) { const ic = P.go && e.querySelector('.nvcard svg') || e, r = ic.getBoundingClientRect(), q = (P.go && e.querySelector('.nvcard') || e).getBoundingClientRect(); Object.assign(D, {el: e, card: P.go && e.querySelector('.nvcard'), x: r.left + r.width / 2, y: r.top + r.height / 2, top: q.top, size: Math.min(34, r.width * 0.8)}); return D; }
    if (!C.dock) { C.dock = U.el('<div class="hl-dock"></div>'); const nav = !C.o.over && !shut() && seen(U.$('nav')); if (nav) { C.dock.classList.add('up'); C.dock.style.bottom = innerHeight - nav.top + 16 + 'px'; } C.el.appendChild(C.dock); }
    D.own = true; D.el = U.el(`<span class="hl-d" data-to="${to}">${P.ic}<b>${P.say}</b></span>`); C.dock.appendChild(D.el); return D;
  }
  function settle(C) {                                         // the tiles of its own, once all of them are there: where they stand
    for (const D of Object.values(C.to)) if (D.own) { const q = D.el.getBoundingClientRect(), r = D.el.firstElementChild.getBoundingClientRect(); Object.assign(D, {x: r.left + r.width / 2, y: r.top + r.height / 2, top: q.top, size: 34}); }
    if (C.dock) C.dock.animate([{transform: 'translateY(70px)', opacity: 0}, {transform: 'none', opacity: 1}], {duration: 200, easing: 'cubic-bezier(.2,.9,.3,1.2)'});
    for (const D of Object.values(C.to)) {                     // how many have gone in, over the tile: a line for the cards, a line for the atoms
      const L = Object.entries(D.groups); if (!L.length) continue;
      D.pill = U.el(`<div class="hl-p" aria-hidden="true">${L.map(([g, o]) => `<span><i>${g === 'card' ? U.cdi(o.k, o.bp ? 'bp' : 'own') : U.H.atile(o.k)}</i><b class="gfx">+0</b></span>`).join('')}</div>`); C.el.appendChild(D.pill);
      L.forEach(([, o], i) => { o.b = D.pill.children[i].lastElementChild; }); const w = D.pill.offsetWidth; D.pill.style.left = clamp(D.x, w / 2 + 8, innerWidth - w / 2 - 8) + 'px'; D.pill.style.top = D.top - 8 + 'px';
    }
  }
  function purse(kind, o = {}) {
    const sel = kind === 'bucks' ? '[data-bucks]' : '[data-coin]', all = o.over || document.body.classList.contains('xb-on') ? [] : U.H.scr === 'pass' ? document.querySelectorAll('#bpS ' + sel) : document.querySelectorAll('#resbar.on ' + sel), e = [...all].find(seen);
    if (e) return {chip: e, bye() {}};
    const el = U.el(`<div class="hl-bal" aria-hidden="true">${kind === 'bucks' ? U.bucksChip('dark') : U.coinChip('dark')}</div>`); (o.host || document.body).appendChild(el); void el.offsetWidth; el.classList.add('on');
    return {chip: el.firstElementChild, own: true, bye(ms = 900) { setTimeout(() => { el.classList.remove('on'); setTimeout(() => el.remove(), 260); }, ms); }};
  }

  // ---------- the show ----------
  function start(mode, things, o, done) {
    things = (things || []).filter(t => t && (t.n == null || t.n > 0)); if (cur) end(cur);
    const no = () => { if (done) done(); return {finish() {}}; }; if (!things.length || U.reduce() || document.hidden || !U.H) return no();
    const el = U.el(`<div class="hl${mode === 'deal' ? ' deal' : ''}"><i class="hl-bg"></i><canvas class="hl-cv" aria-hidden="true"></canvas></div>`); document.body.appendChild(el);
    const C = cur = {mode, o, done, el, cv: el.querySelector('canvas'), t: 0, last: 0, late: 0, raf: 0, speed: 1, phase: mode === 'deal' ? 'deal' : 'rest', t1: 0, to: {}, dock: null, piles: [], bits: [], rings: [], pics: [], snd: 0, buzz: 0, taps: 0, over: false, ready: false};
    C.finish = () => end(C); C.dpr = Math.min(devicePixelRatio || 1, 2); size(C);
    const room = things.reduce((a, t) => a + (t.n || 1), 0);
    C.piles = things.map((t, j) => ({t, j, kind: t.kind, n: t.n || 1, m: t.kind === 'look' ? 1 : Math.min(t.n || 1, room <= MOST ? MOST : Math.max(3, Math.round((t.n || 1) / room * MOST)))}));
    lay(C);
    for (const p of C.piles) { const D = p.D = place(C, p.kind === 'look' ? p.t.to || 'style' : 'lab'); D.n += p.m; if (p.kind !== 'look') { const gk = LF_CONFIG.catalysts[p.t.k] ? 'cat' : p.kind, g = D.groups[gk] || (D.groups[gk] = {k: p.t.k, bp: p.t.bp, got: 0}); if (p.kind === 'card' && LFRarity.of(p.t.k).rank > LFRarity.of(g.k).rank) g.k = p.t.k; p.g = g; } }
    settle(C); schedule(C);
    if (mode === 'deal') el.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); hurry(C); });
    el.addEventListener('click', e => e.stopPropagation()); requestAnimationFrame(() => el.classList.add('on'));
    setTimeout(() => { if (!hold) end(C); }, 9000);            // (whatever goes wrong, it never stays up: it lies over the whole screen)
    const d = C.dpr; Promise.all(C.piles.map(async p => { p.pic = p.kind === 'card' ? await card(p.t.k, p.w * d, p.t.bp) : p.kind === 'atom' ? atom(p.t.k, p.s * d) : p.t.pic; p.glow = glow(p.rgb); C.pics.push(p.pic.getContext ? p.pic : null, p.glow); }))
      .then(() => { if (C.over) return drop(C); C.white = glow('255,255,255'); C.pics.push(C.white); C.ready = true; if (!hold) C.raf = requestAnimationFrame(t => frame(C, t)); }, () => end(C));
    return {finish: C.finish, el};
  }
  function size(C) { C.W = innerWidth; C.H = innerHeight; C.cv.width = Math.round(C.W * C.dpr); C.cv.height = Math.round(C.H * C.dpr); }
  // where each pile stands, how big it is, and how its cards lie on it
  function lay(C) {
    const n = C.piles.length, W = C.W, H = C.H, cols = n <= 3 ? n : n === 4 ? 2 : Math.min(4, Math.ceil(n / 2)), rows = Math.ceil(n / cols), cw = Math.min(n === 1 ? 150 : 128, (W - 36) / cols - 14, H * 0.5 / rows / 1.5), ch = cw * 1.72;
    C.piles.forEach((p, j) => {
      const row = Math.floor(j / cols), inRow = Math.min(cols, n - row * cols), a = p.t.at; p.rgb = p.kind === 'card' ? p.t.bp ? '111,220,255' : rgbOf(LFRarity.of(p.t.k).col).join(',') : p.kind === 'atom' ? U.H.light(p.t.k) : '214,184,255';
      if (C.mode === 'send' && a) { p.x = a.left + a.width / 2; p.y = a.top + a.height / 2; p.w = clamp(a.width, 24, 170); p.h = a.height; }
      else { p.x = W / 2 + (j % cols - (inRow - 1) / 2) * (cw + 14); p.y = H * 0.44 + (row - (rows - 1) / 2) * ch - cw * 0.1; p.w = p.kind === 'atom' ? cw * 0.92 : cw; }
      p.s = p.kind === 'atom' ? C.mode === 'send' ? p.w : p.w * clamp(0.82 / Math.sqrt(p.m), 0.3, 0.8) : p.w;   // (how big each one is)
      const still = C.mode === 'send', lift = Math.min(p.w * EDGE, p.w * 0.55 / p.m);
      p.bits = Array.from({length: p.m}, (_, i) => {
        if (p.kind === 'atom') { const r = still ? 0 : p.w * 0.4 * Math.sqrt((i + 0.35) / p.m) * (p.m > 1 ? 1 : 0), q = i * 2.39996 + j; return {x: Math.cos(q) * r, y: Math.sin(q) * r * 0.82, r: rnd(-0.5, 0.5), side: rnd(-1, 1), spin: rnd(-3, 3), home: false, down: still, i}; }
        return {x: still ? 0 : rnd(-1, 1) * p.w * 0.045, y: still ? 0 : p.m * lift * 0.5 - i * lift, r: still || p.kind === 'look' ? 0 : i === p.m - 1 ? 0 : rnd(-0.13, 0.13), side: rnd(-1, 1), spin: rnd(-0.9, 0.9), home: false, down: still, i};
      });
      p.sunk = 0; p.sv = 0; p.in = 0; p.got = 0;
      if (C.mode === 'deal') { p.lb = U.el(`<b class="hl-n" aria-hidden="true"><span class="gfx">×${p.n}</span></b>`); p.lb.style.cssText = `left:${p.x}px;top:${p.y + p.w * (p.kind === 'atom' ? 0.66 : 0.8) + (p.kind === 'card' ? p.m * lift * 0.5 : 0)}px;--z:${clamp(p.w * 0.36, 21, 50).toFixed(1)}px`; C.el.appendChild(p.lb); p.lt = p.lb.firstElementChild; }
    });
  }
  // when each is dealt (the first few by themselves, then faster and faster), and how far apart they leave
  function schedule(C) {
    let end_ = 0; C.all = C.piles.reduce((a, p) => a + p.m, 0);
    for (const p of C.piles) { let t = T.lead + p.j * 0.04; const least = clamp(0.8 / p.m, 0.013, 0.06); for (let i = 0; i < p.m; i++) { p.bits[i].at = t; t += Math.max(least, T.first * 0.74 ** i); } end_ = Math.max(end_, p.bits[p.m - 1].at + T.rise); }
    C.dealt = C.mode === 'deal' ? end_ : 0; C.hold = C.mode === 'deal' ? C.all === C.piles.length ? T.lone : T.hold : C.dock ? 0.16 : 0.04;
    for (const p of C.piles) p.gap = p.m > 1 ? Math.min(0.05, T.spread / p.m) : 0;
  }
  function hurry(C) {                                          // a tap: faster; the next: they are in, and on to whatever is next (the owner, 2026-12-19, of the credits: js/ui/credits.js)
    if (C.over) return;
    if (C.taps++) { C.el.classList.add('cut'); play(C, 'kland', {vol: 0.7, rate: 2 ** (-3 / 12)}); U.H.buzz(20); for (const D of Object.values(C.to)) (D.card || D.el).animate({scale: [1, 1.16, 0.97, 1]}, {duration: 360, easing: 'ease-out'}); return end(C); }
    if (C.phase === 'deal') C.speed = T.hurry; else if (C.phase === 'rest') go(C); else C.speed = 2;
  }
  const play = (C, k, o) => { if (C.mode !== 'deal' && !C.o.quiet && U.H.play) U.H.play(k, o); }, tick = (C, f, vol = 1, low = 0) => { if (C.t - C.snd < 0.045 * C.speed) return; C.snd = C.t; play(C, 'ktick', {rate: 2 ** ((7 * f - low) / 12), vol}); }, tap = (C, ms) => { const n = performance.now(); if (n - C.buzz < 55) return; C.buzz = n; U.H.buzz(ms); };
  function spark(C, x, y, n, p, v = 1) { for (let i = 0; i < n && C.bits.length < 150; i++) { const a = Math.random() * 6.283, s = rnd(60, 300) * v; C.bits.push({x, y, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 60 * v, t: 0, life: rnd(0.25, 0.6), s: rnd(5, 14), g: Math.random() < 0.35 ? C.white : p.glow}); } }
  function landed(C, p, b) {                                   // one on its pile
    b.down = true; p.in++; const f = p.in / p.m; U.setText(p.lt, '×' + U.fmt(p.in >= p.m ? p.n : Math.max(1, Math.round(p.n * f)))); p.lb.classList.add('on'); p.sv += 190 * Math.min(1, 1.6 / Math.sqrt(p.in)); p.pop = 1;
    tick(C, f, 0.9); tap(C, 8); spark(C, p.x + b.x, p.y + b.y, p.m > 20 ? 1 : 3, p, 0.8);
    if (p.in < p.m) return; C.rings.push({x: p.x, y: p.y, t: 0, r: p.w, p}); spark(C, p.x, p.y, 20, p, 1.5); p.sv += 260; play(C, 'kland', {vol: 0.9}); U.H.buzz(p.m > 4 ? 40 : 20);
    p.lt.animate([{transform: `scale(${C.piles.length > 3 ? 1.3 : C.piles.length > 1 ? 1.5 : 1.75}) rotate(-8deg)`}, {transform: 'scale(.9) rotate(-2deg)', offset: 0.5}, {transform: 'rotate(-4deg)'}], {duration: 340, easing: 'ease-out'});
  }
  function go(C) { if (C.phase === 'go') return; C.phase = 'go'; C.t1 = C.t; C.speed = 1; C.el.classList.add('go'); play(C, 'kfly'); U.H.buzz(12); }
  function home(C, p, b) {                                     // one is in: its tile takes the knock, and counts it
    b.home = true; p.got++; const D = p.D, g = p.g, f = ++D.got / D.n, last = D.got === D.n; D.hot = Math.min(1.5, D.hot + (last ? 1 : 0.3)); D.rgb = p.glow;
    if (g) { const v = Math.round(p.n * p.got / p.m); g.got += v - (p.paid || 0); p.paid = v; U.setText(g.b, '+' + U.fmt(g.got)); g.b.parentElement.classList.add('on'); D.pill.classList.add('on'); }
    spark(C, D.x, D.y, last ? 18 : C.all > 24 ? 1 : 3, p, last ? 1.2 : 0.7); tick(C, f, 0.65, 5); tap(C, 6);
    if (last || C.t - D.tick > 0.09) { D.tick = C.t; (D.card || D.el).animate({scale: last ? [1, 1.16, 0.97, 1] : [1, 1.06, 1]}, {duration: last ? 360 : 130, easing: 'ease-out'}); }      // (the bar's tile: its card only, by `scale`. The button round it has light that is black until it is added up)
    if (!last) return; C.rings.push({x: D.x, y: D.y, t: 0, r: 46, p}); play(C, 'kland', {vol: 0.7, rate: 2 ** (-3 / 12)}); U.H.buzz(26);
    if (D.pill) D.pill.animate([{transform: 'translate(-50%,-100%) scale(1)'}, {transform: 'translate(-50%,-100%) scale(1.22)', offset: 0.4}, {transform: 'translate(-50%,-100%) scale(1)'}], {duration: 320, easing: 'ease-out'});
  }
  function step(C, dt) {
    C.t += dt * (C.phase === 'rest' ? 1 : C.speed); const t = C.t;
    if (C.phase === 'deal') { for (const p of C.piles) for (const b of p.bits) if (!b.down && t >= b.at + T.rise) landed(C, p, b); if (C.piles.every(p => p.in === p.m)) { C.phase = 'rest'; C.t1 = t; C.speed = 1; } }
    else if (C.phase === 'rest') { if (t - C.t1 >= C.hold) go(C); }
    else {
      let left = 0; for (const p of C.piles) for (const b of p.bits) { if (b.home) continue; left++; if (t >= C.t1 + p.j * 0.05 + (p.m - 1 - b.i) * p.gap + T.fly) { home(C, p, b); left--; } }
      if (!left && C.tEnd == null) C.tEnd = t; if (C.tEnd != null && t - C.tEnd > T.rest) return end(C);
      if (p_gone(C)) return end(C);
    }
    for (const p of C.piles) { p.sv -= (p.sunk * 620 + p.sv * 24) * dt; p.sunk += p.sv * dt; p.pop = Math.max(0, (p.pop || 0) - dt * 6); }
    for (const D of Object.values(C.to)) D.hot *= Math.exp(-dt * 5);
    for (const q of C.bits) { q.t += dt; q.vy += 420 * dt; q.vx *= 1 - 1.6 * dt; q.x += q.vx * dt; q.y += q.vy * dt; } C.bits = C.bits.filter(q => q.t < q.life); for (const r of C.rings) r.t += dt; C.rings = C.rings.filter(r => r.t < 0.5);
  }
  const p_gone = C => Object.values(C.to).some(D => !D.own && (D.to !== 'style' && shut() || !D.el.isConnected));   // (a match began, or the bar went: they are in all the same)
  // one card or atom at this moment: where, how big, how turned
  function where(C, p, b, u2) {                                // u2: that much earlier on its way in (its trail)
    const t = C.t, lx = p.x + b.x, ly = p.y + b.y + p.sunk * 0.06;
    if (C.phase === 'deal' && !b.down) {
      const u = (t - b.at) / T.rise; if (u <= 0) return null; const e = clamp(u, 0, 1) * (0.45 + 0.55 * clamp(u, 0, 1)), far = 1 - e;      // (they gather speed as they fall, so they are well apart as they land)
      return {x: lx + b.side * p.w * 0.5 * far, y: lerp(-p.w, ly, e), s: 1 + 0.28 * far, r: b.r + b.spin * 1.5 * far, w: p.kind === 'card' ? Math.max(0.1, Math.abs(Math.cos(Math.PI * (b.i % 2 ? 1 : 2) * far))) : 1, a: 1};
    }
    if (C.phase !== 'go') return {x: lx, y: ly, s: 1 + 0.05 * (p.pop || 0) * (b.i === p.in - 1 ? 1 : 0), r: b.r, w: 1, a: 1};
    const u = clamp((t - C.t1 - p.j * 0.05 - (p.m - 1 - b.i) * p.gap) / T.fly - (u2 || 0), 0, 1); if (u <= 0) return u2 ? null : {x: lx, y: ly, s: 1, r: b.r, w: 1, a: 1};
    const D = p.D, e = u * (0.3 + 0.7 * u), up = Math.min(C.H * 0.12, 90), cx = lerp(lx, D.x, 0.25) + b.side * C.W * 0.2, cy = Math.min(ly, D.y) - up * (0.5 + 0.5 * Math.abs(b.side)), k = 1 - e;   // up and off the pile, a little to one side, then down into its tile, faster and faster
    return {x: k * k * lx + 2 * k * e * cx + e * e * D.x, y: k * k * ly + 2 * k * e * cy + e * e * D.y, s: lerp(1, D.size / p.s, Math.pow(u, 1.25)), r: b.r + b.spin * e * 1.5, w: p.kind === 'card' ? Math.max(0.12, Math.abs(Math.cos(Math.PI * 2 * e * (0.5 + 0.5 * Math.abs(b.side))))) : 1, a: u2 ? 0.28 * (1 - u2 * 4) * Math.sin(Math.PI * u) : u > 0.9 ? (1 - u) * 10 : 1, out: true};
  }
  function put(x, p, q) { const z = p.kind === 'atom' ? LFAtoms.REACH : 1, w = p.s * q.s * q.w * z, h = p.s * q.s * z * (p.pic.height / p.pic.width); x.save(); x.globalAlpha = q.a; x.translate(q.x, q.y); if (q.r) x.rotate(q.r); x.drawImage(p.pic, -w / 2, -h / 2, w, h); x.restore(); }
  const light = (x, g, X, Y, s, a) => { if (a <= 0.01) return; x.globalAlpha = Math.min(1, a); x.drawImage(g, X - s / 2, Y - s / 2, s, s); };
  function paint(C) {
    alive(C); const x = C.cv.getContext('2d'), t = C.t; x.setTransform(C.dpr, 0, 0, C.dpr, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.clearRect(0, 0, C.W, C.H);
    const fly = [];
    x.globalCompositeOperation = 'lighter';
    for (const p of C.piles) { const left = p.bits.some(b => !b.home) ? 1 - (C.phase === 'go' ? clamp((t - C.t1) / 0.5, 0, 1) : 0) : 0, k = C.mode === 'deal' ? clamp(p.in / Math.min(p.m, 6), 0, 1) * left : 0; light(x, p.glow, p.x, p.y, p.w * 3.1, 0.34 * k + 0.16 * (p.pop || 0) * k); }
    x.globalCompositeOperation = 'source-over';
    for (const p of C.piles) {
      const on = []; for (const b of p.bits) { if (b.home) continue; const q = where(C, p, b); if (!q) continue; if (q.out || C.phase === 'deal' && !b.down) fly.push([p, b, q]); else on.push([b, q]); }
      if (on.length && C.mode === 'deal') { x.globalAlpha = 0.5; x.fillStyle = '#03020c'; x.beginPath(); x.ellipse(p.x, p.y + p.w * (p.kind === 'atom' ? 0.42 : 0.52) + p.m * 0.1, p.w * 0.5, p.w * 0.13, 0, 0, 7); x.fill(); }
      if (p.kind === 'atom') on.sort((a, b) => a[1].y - b[1].y); for (const [, q] of on) put(x, p, q);
    }
    x.globalCompositeOperation = 'lighter'; const dim = Math.min(0.4, 1.6 / (fly.length || 1)); for (const [p, , q] of fly) light(x, p.glow, q.x, q.y, p.s * q.s * 1.9, dim * q.a);      // (many at once add up)
    x.globalCompositeOperation = 'source-over'; if (C.phase === 'go' && C.all <= 40) for (const [p, b] of fly) for (const back of [0.11, 0.055]) { const q = where(C, p, b, back); if (q) put(x, p, q); }
    for (const [p, , q] of fly) put(x, p, q);
    x.globalCompositeOperation = 'lighter';
    for (const D of Object.values(C.to)) if (D.rgb) light(x, D.rgb, D.x, D.y, 110 + 40 * D.hot, 0.5 * D.hot);
    for (const q of C.bits) { const u = q.t / q.life; light(x, q.g, q.x, q.y, q.s * (1.6 - 0.6 * u), Math.sin(Math.PI * Math.min(1, 0.25 + u * 0.75))); }
    for (const r of C.rings) { const u = r.t / 0.5; x.globalAlpha = (1 - u) ** 2 * 0.8; x.strokeStyle = `rgb(${r.p.rgb})`; x.lineWidth = 5 * (1 - u) + 1; x.beginPath(); x.arc(r.x, r.y, r.r * (0.5 + 0.9 * out3(u)), 0, 7); x.stroke(); }
    x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
  }
  function frame(C, now) {
    if (C.over) return; const gone = C.last ? Math.max(0, (now - C.last) / 1000) : 1 / 60, dt = Math.min(gone, 0.05); C.last = now; C.late += Math.min(gone - dt, 0.4);
    if (C.late > 1.5 && !hold) return end(C);                  // (a phone that can't keep up: they are in, rather than a show that drags on)
    if (!hold) { if (C.W !== innerWidth || C.H !== innerHeight) size(C); step(C, dt); if (!C.over) paint(C); } if (!C.over) C.raf = requestAnimationFrame(t => frame(C, t));
  }
  const drop = C => { for (const c of C.pics) if (c) c.width = c.height = 1; C.pics = []; C.cv.width = C.cv.height = 1; };   // (their memory let go at once: Safari would keep it a while)
  function end(C) {
    if (C.over) return; C.over = true; cancelAnimationFrame(C.raf); if (cur === C) cur = null; C.el.classList.remove('on'); C.el.classList.add('out'); for (const D of Object.values(C.to)) for (const g of Object.values(D.groups)) if (g.b) U.setText(g.b, '+' + U.fmt(C.piles.filter(p => p.g === g).reduce((a, p) => a + p.n, 0)));
    if (C.ready) drop(C); else C.cv.width = C.cv.height = 1; setTimeout(() => C.el.remove(), T.out * 1000 + 40); if (C.done) C.done();
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden && cur) end(cur); });      // (put away meanwhile: all of it is in when you are back)
  return {deal: (things, done) => start('deal', things, {}, done), send: (things, done, o = {}) => start('send', things, o, done), snap, purse, T, MOST, get cur() { return cur; }, card, hurry: () => { if (cur) hurry(cur); },
    get hold() { return hold; }, set hold(v) { hold = !!v; }, step(sec, fps = 60) { for (let i = 0, n = Math.round(sec * fps); i < n && cur; i++) step(cur, 1 / fps); if (cur) paint(cur); }};   // tests: its clock stopped, and moved on by hand
})());
