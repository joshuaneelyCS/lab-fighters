// The match presentation: the versus screen before a ranked match and the victory / defeat screen after it, built as
// one layered, timed scene in a comic-book style. js/ui/match.js and js/ui/results.js decide what happens (matchmaking,
// rewards: nothing here changes a save); this only shows it. PRESENTATION_GUIDE.md explains how to extend it.
//
// The layers, back to front, each its own element so each can be driven on its own:
//   .half (one per player)    the player's Title Card (js/present-cards.js): .px-bg its painted backdrop, .px-glow the light
//                             behind the robot, .px-lines the focus lines, .pfx the animated effects
//   .px-3d                    both robots, drawn by js/avatar.js on one WebGL canvas, each masked to its own panel, each with
//                             its own camera (CAMS: presets), lighting (rim, key light, how brightly lit) and move
//   .px-div                   the jagged black divider between the panels
//   .px-fg                    foreground comic effects: impact strokes, the freeze-frame's splash
//   .who                      each player's details; .px-vs the VS (the owner's art); .px-word the big words (VICTORY,
//                             DEFEAT); .px-flash; .px-trans
// One clock (run) drives everything: the panels' slides and the screen's shake are set from it each frame, the robots are
// drawn from it, and the timeline's cues (classes that start CSS animations, sounds) fire from it. Skipping jumps the clock
// to the end and fires every cue at once (.px-skip turns their animations off), so the end state is always the same.
// Without WebGL (or the robot's mesh) every layer but the robots is the same, and each panel shows its player's icon.
//
//   LFPresent.versus(o)          the versus scene: {el, start(), skip(), stop(), length}. o: {foe, you, length (s), preview,
//                                onDone()}. A player: {name, icon, rp, ai, live, level, hp, title, blurb, deck, card,
//                                entrance, skin, tint}
//   LFPresent.result(o)          the victory / defeat scene: {el, start(), skip(), stop(), ...}. o: {result, top, bot (players,
//                                with victory or defeat), body (the details' markup per panel), word}
//   LFPresent.CAMS               the camera presets: {at: [x, y, z] (model units: the robot is 50 tall, Z up), h (how many
//                                units of height the frame takes in), az (round to the robot's left, radians, mirrored for a
//                                robot on the left), el (up), fov (degrees), roll}
//   LFPresent.ENTRANCES, VICTORIES, DEFEATS
//                                how each enters, wins and loses: its move (LFAvatar.pose), its camera keys
//                                ([[seconds, preset or camera, ease]]), and for a victory the moment to freeze on
//   LFPresent.SOUNDS, sound(name, fn), on(name, fn)
//                                the sound cues (entrance, collide, vs, victory, defeat, freeze, thud, reward, count, toBattle):
//                                each a function (H, info) playing it; replace one with sound(). on() listens to every cue
//   LFPresent.loadout(who)       a player's presentation choices with defaults filled in (card, entrance, victory, title)
//   LFPresent.speed              the clock's speed (developer tools: slow motion)
window.LFPresent = (() => {
  const AV = () => (window.LFAvatar && LFAvatar.ok ? LFAvatar : null);
  const UI = () => window.LFUI;
  const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, lerp = (a, b, k) => a + (b - a) * k;
  const E = {lin: k => k, out: k => 1 - (1 - k) ** 3, out5: k => 1 - (1 - k) ** 5, in: k => k ** 3, io: k => k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2,
    back: k => 1 + 2.70158 * (k - 1) ** 3 + 1.70158 * (k - 1) ** 2, snap: k => k >= 1 ? 1 : 1 - Math.pow(2, -10 * k)};
  const reduced = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const P = {speed: 1};
  // the seam between the panels: where it meets the left and right edges, and how wide the divider is (fractions of the height)
  const SEAM = {l: 0.555, r: 0.455, w: 0.05};
  const seamAt = x => SEAM.l + (SEAM.r - SEAM.l) * x;

  // ---------- cameras ----------
  const CAMS = {
    visor: {at: [0, -6, 40], h: 15, az: 0.18, el: 0.03, fov: 24, roll: 0.1},     // right in on the glass
    helmet: {at: [0, -2, 38], h: 27, az: 0.24, el: 0.04, fov: 26, roll: 0.05},   // the head and shoulders
    bust: {at: [0, 0, 32], h: 42, az: 0.3, el: 0.02, fov: 30},                   // the upper body
    power: {at: [0, 0, 29], h: 57, az: 0.34, el: -0.1, fov: 34},                 // the whole robot from a touch below: bigger, imposing
    full: {at: [0, 0, 26], h: 62, az: 0.28, el: 0.02, fov: 32},                  // all of it
    heroWide: {at: [0, 0, 28], h: 112, az: 0.62, el: 0.12, fov: 34},             // the winner, far off (the zoom starts here)
    hero: {at: [0, 0, 25], h: 62, az: 0.22, el: -0.2, fov: 36},                  // the winner from low down: heroic
    punch: {at: [0, 0, 27], h: 53, az: 0.2, el: -0.22, fov: 36},                 // ...pushed in on the freeze
    heroHigh: {at: [-1.5, 0, 14], h: 70, az: 0.16, el: -0.14, fov: 36},           // ...standing higher in the frame: a move whose hands would be behind the big word
    heroBack: {at: [0, 0, 21], h: 64, az: -0.28, el: -0.04, fov: 34},            // the wiggle (its back to us), from its other side
    highWide: {at: [0, 0, 18], h: 90, az: 0.5, el: 0.5, fov: 30},                // the loser, from high and far
    high: {at: [0, 0, 19], h: 56, az: 0.5, el: 0.24, fov: 30},                   // ...settled: looking down on it a little, from its side
    clap: {at: [0, 0, 25], h: 64, az: 0.28, el: 0.06, fov: 30}                   // a draw: each applauding, level
  };
  const camOf = k => typeof k === 'string' ? (CAMS[k] || CAMS.full) : k;
  // the camera t seconds along a list of keys [[t, preset, ease]]; then a slow creep inward (o.creep of its height, over o.over s)
  function shot(keys, t, o = {}) {
    const K = keys.map(k => [k[0], camOf(k[1]), k[2] || 'io']);
    let c;
    if (t <= K[0][0]) c = K[0][1];
    else {
      c = K[K.length - 1][1];
      for (let i = 1; i < K.length; i++) if (t <= K[i][0]) { const a = K[i - 1], b = K[i]; c = mixCam(a[1], b[1], E[b[2]](clamp((t - a[0]) / (b[0] - a[0])))); break; }
    }
    const last = K[K.length - 1][0], cr = (o.creep || 0) * E.io(clamp((t - last) / (o.over || 3)));
    return Object.assign({}, c, {h: c.h * (1 - cr)});
  }
  const mixCam = (a, b, k) => ({at: a.at.map((v, i) => lerp(v, b.at[i], k)), h: lerp(a.h, b.h, k), az: lerp(a.az, b.az, k), el: lerp(a.el, b.el, k), fov: lerp(a.fov, b.fov, k), roll: lerp(a.roll || 0, b.roll || 0, k)});
  const lens = (c, side, sh = {}) => AV().orbit(c.at, c.h * (sh.zoom || 1), c.az * side, c.el, c.fov, (c.roll || 0) * side + (sh.roll || 0));

  // ---------- how each player enters, wins and loses ----------
  // an entrance: its move, its camera (in close on the helmet, then pulling back into the pose), when the move starts
  const ENTRANCES = {
    point: {name: 'Point', move: 'point', at: 0.1, shot: [[0.3, 'visor'], [0.9, 'power', 'snap']]},
    guard: {name: 'Guard', move: 'fists', at: 0.25, shot: [[0.35, 'visor'], [0.95, 'power', 'snap']]},
    beckon: {name: 'Come on', move: 'beckon', at: 0.2, shot: [[0.3, 'helmet'], [0.95, 'bust', 'snap']]},
    flex: {name: 'Flex', move: 'flex', at: 0.05, shot: [[0.3, 'helmet'], [1.0, 'full', 'snap']]}
  };
  // a victory (one for each celebration, LFAvatar.CELEBRATIONS): the camera zooms in from far off to the low hero shot;
  // freeze: the move's strongest moment, held as a splash panel
  const VICTORIES = {
    flex: {freeze: 0.92, shot: [[0.05, 'heroWide'], [0.95, 'hero', 'snap']]},
    wiggle: {freeze: 2.38, shot: [[0.05, 'heroWide'], [0.95, 'heroBack', 'snap']]},
    dance: {freeze: 0.6, shot: [[0.05, 'heroWide'], [0.95, 'hero', 'snap']]},
    gangnam: {freeze: 1.55, shot: [[0.05, 'heroWide'], [0.95, 'hero', 'snap']]},
    fistpump: {freeze: 1.06, shot: [[0.05, 'heroWide'], [0.95, 'hero', 'snap']]},
    leap: {freeze: 0.8, shot: [[0.05, 'heroWide'], [0.85, 'hero', 'snap']]},
    cheerup: {freeze: 1.12, shot: [[0.05, 'heroWide'], [0.95, 'hero', 'snap']]},
    wave: {freeze: 0.88, shot: [[0.05, 'heroWide'], [0.95, {at: [-4, 0, 21], h: 64, az: 0.16, el: -0.18, fov: 36}, 'snap']]},
    crossed: {freeze: 1.0, shot: [[0.05, 'heroWide'], [0.95, 'heroHigh', 'snap']]},
    _: {freeze: 0.9, shot: [[0.05, 'heroWide'], [0.95, 'hero', 'snap']]}
  };
  // a defeat: its move, and the camera looking down on it; its beats (the kneel's fist on the floor: a thud and a shake) are the clip's own events
  const DEFEATS = {
    kneel: {name: 'Kneel', move: 'kneel', shot: [[0.1, 'highWide'], [1.2, 'high', 'io']]},
    slump: {name: 'Slump', move: 'slump', shot: [[0.1, 'highWide'], [1.2, 'high', 'io']]},
    shrug: {name: 'Why?!', move: 'shrug', shot: [[0.1, 'highWide'], [1.2, 'high', 'io']]}
  };
  // a clip's events as this screen's beats: a sound that is one of its cues, and how hard the picture shakes at that moment
  const beatsOf = move => { const ev = window.LFAnim ? LFAnim.events(move, -1, 4) : []; return ev.filter(e => e.kind === 'sound' && SOUNDS[e.id]).map(e => { const c = ev.find(x => x.kind === 'camera' && x.id === 'shake' && Math.abs(x.t - e.t) < 0.02); return {at: e.t, cue: e.id, shake: c ? c.data.k || 3 : 0}; }); };
  const TITLES = ['Researcher', 'Lab Rat', 'Mad Scientist', 'Acid Ace', 'Reactor Chief', 'Bond Breaker', 'Glass Cannon', 'Chain Reactor'];
  const hash = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
  const pickBy = (list, seed) => list[hash(seed) % list.length];
  // a player's choices, with the defaults filled in. who.side: 'you' or 'foe' (the defaults differ, so two default players
  // never wear the same card)
  function loadout(who = {}) {
    const C = (window.LF_CONFIG && LF_CONFIG.present) || {}, d = (C.defaults || {})[who.side === 'you' ? 'you' : 'foe'] || {};
    const card = window.LFCards && LFCards.has(who.card) ? who.card : d.card || 'lab';
    const entrance = ENTRANCES[who.entrance] ? who.entrance : d.entrance || 'point';
    const A = AV(), victory = A && A.has(who.victory) ? who.victory : A ? (who.side === 'you' ? 'flex' : pickBy(A.CELEBRATIONS.map(c => c.id), who.name || '')) : 'flex';
    const defeat = DEFEATS[who.defeat] ? who.defeat : pickBy(Object.keys(DEFEATS), (who.name || '') + 'd');
    return {card, entrance, victory, defeat, title: who.title || ''};
  }

  // ---------- sound cues ----------
  // each is played through the game's own sounds (index.html: sfx, and smp for the recorded ones); swap any with sound()
  const H = () => UI() && UI().H;
  // The versus cards' swoosh is the owner's: it builds for SWOOSHAT s, so it starts that long before the cards are at their quickest
  // (RUSH s into their slide). swoosh(s): the versus screen will start in s seconds (js/ui/match.js, as the opponent is found);
  // a versus nobody announced starts it partway in
  const SWOOSHAT = 0.67, RUSH = 0.12;
  let coming = 0;
  function swoosh(s = 0) { const h = H(), at = s + RUSH - SWOOSHAT; if (!h) return; h.play('swoosh', {at, rise: at < 0 ? 0.06 : 0}); coming = performance.now() + s * 1000 + 1500; }
  const SOUNDS = {
    entrance: (h, o) => { if (!o.both) return h.sfx('pxWhoosh', o.i || 0); if (performance.now() > coming) swoosh(); coming = 0; },   // (both: the versus screen's two cards, together)
    collide: h => { h.play('collide'); h.buzz([24, 40, 30]); },
    vs: h => { h.smp('kohit', 1.12); h.play('vs'); },                    // the thud (the knockout's impact), and the owner's VS over it
    victory: (h, o) => h.sfx(o.you === false ? 'pxSlam' : 'pxVictory'),   // the fanfare is for your own win; theirs just lands
    defeat: (h, o) => h.sfx(o.you === false ? 'pxThud' : 'pxDefeat'),
    draw: h => h.sfx('pxDraw'),
    freeze: h => { h.sfx('pxFreeze'); h.buzz(18); },
    thud: h => { h.sfx('pxThud'); h.buzz(12); },
    reward: (h, o) => h.sfx('pxReward', o.i || 0),
    count: (h, o) => h.sfx('kitCount', o.k || 0),
    toBattle: h => h.sfx('pxToBattle')
  };
  const ears = [];
  function cue(name, info = {}) {
    for (const f of ears) try { f(name, info); } catch (e) {}
    if (info.quiet) return;
    const h = H(), f = SOUNDS[name];
    if (h && f) try { f(h, info); } catch (e) { console.warn(e); }
  }

  // ---------- the layers ----------
  // a player's name in the game's graffiti lettering (css/present.css .px-name), sized to its length
  // The big lettering (names, VICTORY, DEFEAT) as pictures, painted once. Its letters are pictures themselves (the Drip font) and
  // each shadow under them is all of them again, so as text a name took 40 ms to paint, and it was painted again whenever anything
  // near it changed, the moment of the freeze-frame included. The text stays where it was, unseen: it holds the place, and what it
  // says is the element's label. Called again (a new size, the font arriving) it paints them afresh.
  const letGo = c => { c.width = c.height = 1; };   // (Safari keeps the pixels of a canvas that's off the page: LFUI.drop)
  function flat(root) {
    for (const e of root.querySelectorAll('.px-name,.px-word')) try {
      const name = e.classList.contains('px-name');
      let t = e.querySelector(':scope>span'), c = e.querySelector(':scope>canvas');
      if (c) { c.remove(); letGo(c); }
      if (!t) { t = document.createElement('span'); t.textContent = e.textContent; e.textContent = ''; e.appendChild(t); }
      t.style.visibility = ''; t.style.position = 'relative';
      const txt = t.textContent, s = getComputedStyle(t), fs = parseFloat(s.fontSize), w = t.offsetWidth, h = t.offsetHeight;
      if (!txt.trim() || !w || t.scrollWidth > t.clientWidth + 1 && name) continue;   // (a name cut short with an ellipsis stays text)
      const at = document.createElement('i'); at.style.cssText = 'display:inline-block;width:0;height:0';   // where the text starts, and its baseline
      t.insertBefore(at, t.firstChild); const x = at.offsetLeft, y = at.offsetTop; at.remove();
      const m = name ? 0 : Math.ceil(fs * 0.6), k = Math.min(3, devicePixelRatio || 1);   // (a name's box cuts it off at its edge; the words' drips and glow hang past theirs)
      const cv = () => { const q = document.createElement('canvas'); q.width = Math.ceil((w + 2 * m) * k); q.height = Math.ceil((h + 2 * m) * k); return [q, q.getContext('2d')]; };
      const [word, g] = cv(), sw = parseFloat(s.webkitTextStrokeWidth) || 0;
      g.scale(k, k); g.font = `${s.fontWeight} ${s.fontSize} ${s.fontFamily}`; if ('letterSpacing' in g) g.letterSpacing = s.letterSpacing === 'normal' ? '0px' : s.letterSpacing;
      if (sw) { g.lineWidth = sw; g.lineJoin = 'round'; g.strokeStyle = s.webkitTextStrokeColor; g.strokeText(txt, m + x, m + y); }
      g.fillStyle = s.color; g.fillText(txt, m + x, m + y);
      const [pic, p] = cv();
      const shadows = [...s.textShadow.matchAll(/([a-z]+\([^)]*\)) (-?[\d.]+)px (-?[\d.]+)px (-?[\d.]+)px/g)].reverse();   // (the first one listed lies on top)
      for (const [, col, dx, dy, blur] of shadows) {
        const [sh, q] = cv(); q.drawImage(word, 0, 0); q.globalCompositeOperation = 'source-in'; q.fillStyle = col; q.fillRect(0, 0, sh.width, sh.height);
        p.save(); if (+blur) { p.shadowColor = col; p.shadowBlur = blur * k; p.shadowOffsetX = sh.width * 2; p.drawImage(sh, dx * k - sh.width * 2, dy * k); } else p.drawImage(sh, dx * k, dy * k); p.restore(); letGo(sh);
      }
      p.drawImage(word, 0, 0); letGo(word);
      pic.style.cssText = `position:absolute;left:${t.offsetLeft - m}px;top:${t.offsetTop - m}px;width:${pic.width / k}px;height:${pic.height / k}px;max-width:none;pointer-events:none`;
      pic.setAttribute('aria-hidden', 'true'); t.style.visibility = 'hidden'; e.setAttribute('aria-label', txt); e.appendChild(pic);
    } catch (err) { console.warn(err); }
  }
  const letters = (root, on) => { flat(root); if (document.fonts && document.fonts.ready) (window.LFSpray ? LFSpray.ready : Promise.resolve()).then(() => document.fonts.ready).then(() => { if (root.isConnected && (!on || on())) flat(root); }); };
  // where a layer is drawn, set only when it changes and never taken away (gaining or losing a transform paints it all again)
  const move = (e, tr) => { if (e._tr !== tr) { e.style.transform = tr; e._tr = tr; } };
  const nameTag = name => { const n = String(name || ''); return `<b class="px-name" style="--n:${Math.max(6, [...n].length)}"><span>${esc(n)}</span></b>`; };
  const lit = c => `--c-base:${c.pal.base};--c-deep:${c.pal.deep};--c-hi:${c.pal.hi};--c-ink:${c.pal.ink};--c-glow:${c.pal.glow}`;
  function panel(where, who, card) {
    return `<div class="half ${where} ${who.side}" data-card="${card.id}" style="${lit(card)}"><div class="px-box">
      <canvas class="px-bg" aria-hidden="true"></canvas><div class="px-glow"></div><canvas class="px-lines" aria-hidden="true"></canvas>${window.LFCards ? LFCards.fx(card) : ''}</div></div>`;
  }
  // the divider: a black band along the seam with torn, jagged edges, drawn for the screen's own size (its svg is only the
  // strip the seam crosses, DIV of the height: css/present.css .px-div)
  const DIV = [0.38, 0.24];
  function divider(svg) {
    const W = svg.clientWidth || innerWidth, Hh = svg.parentNode.clientHeight || innerHeight, R = rnd(7), w = SEAM.w * Hh;
    const y = x => seamAt(x / W) * Hh, pts = [];
    const edge = side => {             // along the band's edge: small zigzags, now and then a big tear
      const out = [];
      for (let x = -20; x <= W + 20; x += 9 + R() * 20) {
        const big = R() < 0.14 ? 1.8 + R() * 1.6 : 1, d = (w / 2) * (0.78 + R() * 0.35) + side * 0 + (R() < 0.5 ? 1 : -1) * R() * 5 * big;
        out.push([x, y(x) + side * d]);
      }
      return out;
    };
    const top = edge(-1), bot = edge(1).reverse();
    for (const p of top.concat(bot)) pts.push(p.map(v => v.toFixed(1)).join(','));
    const hi = edge(-1).map((p, i) => (i ? 'L' : 'M') + p[0].toFixed(1) + ',' + (p[1] + 2.5).toFixed(1)).join('');
    svg.setAttribute('viewBox', `0 ${Hh * DIV[0]} ${W} ${Hh * DIV[1]}`);
    svg.innerHTML = `<polygon class="px-div-ink" points="${pts.join(' ')}"/><path class="px-div-hi" d="${hi}"/>`;
  }
  function rnd(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
  // the VS: the owner's art, cut into layers by tools/vs_art.py (media/present), each on the same square, centred on the
  // burst: its paint and its loose drops (hidden until it lands, then splattering out from behind it), and the badge itself
  const VSART = '<img class="px-vs-paint" alt="" src="media/present/vs-paint.webp"><img class="px-vs-drops" alt="" src="media/present/vs-drops.webp">' +
    '<img class="px-vs-badge" alt="" src="media/present/vs.webp">';
  // the impact strokes from where the panels meet: tapered ink and white wedges flying out
  const STROKES = (() => {
    const R = rnd(11); let s = '';
    for (let i = 0; i < 16; i++) {
      const a = i / 16 * 6.2832 + R() * 0.25, r0 = 26 + R() * 8, r1 = 62 + R() * 36, w = 0.05 + R() * 0.05;
      const p = [[Math.cos(a - w) * r0, Math.sin(a - w) * r0], [Math.cos(a) * r1, Math.sin(a) * r1], [Math.cos(a + w) * r0, Math.sin(a + w) * r0]].map(q => q.map(v => (100 + v).toFixed(1)).join(',')).join(' ');
      s += `<polygon class="${i % 3 ? 'w' : 'k'}" points="${p}"/>`;
    }
    return `<svg class="px-hit" viewBox="0 0 200 200" aria-hidden="true">${s}</svg>`;
  })();
  // the logo, for the cut into the arena: the boot screen's two layers (index.html, tools/logo.py), read before #boot goes
  const LOGO = (() => { const c = document.getElementById('btChem'), b = document.getElementById('btBadPic'); return {chem: c ? c.src : '', bad: b ? b.src : ''}; })();
  // paints each panel's still layers for its size now (the backdrop and the focus lines: once, never per frame)
  // (each panel's box: the full width and PANEL of the height, from the top or from the bottom: css/present.css .px-box)
  const PANEL = 0.6;
  const boxFocus = (where, x, y) => [x, where === 'top' ? y / PANEL : (y - (1 - PANEL)) / PANEL];
  function paintPanels(el, list, again) {
    if (!window.LFCards) return;
    const ids = list.map(q => q.card);
    if (again !== false && !LFCards.loaded(ids)) LFCards.ready(ids).then(() => { if (el.isConnected && !el.classList.contains('px-gone')) paintPanels(el, list, false); });
    const k = Math.min(devicePixelRatio || 1, 1.5), W = (el.clientWidth || innerWidth) * k, Hh = (el.clientHeight || innerHeight) * PANEL * k;
    for (const q of list) {
      const half = el.querySelector('.half.' + q.where), card = LFCards.get(q.card), bg = half.querySelector('.px-bg'), ln = half.querySelector('.px-lines');
      const src = LFCards.paint(card, Math.round(W), Math.round(Hh), {focus: q.focus, dim: q.dim || 0, seed: q.where === 'top' ? 1 : 2});
      bg.width = src.width; bg.height = src.height; bg.getContext('2d').drawImage(src, 0, 0); src.width = src.height = 1;
      const L = LFCards.lines(card, Math.round(W * 0.6), Math.round(Hh * 0.6), {focus: q.focus, gold: q.gold});
      ln.width = L.width; ln.height = L.height; ln.getContext('2d').drawImage(L, 0, 0); L.width = L.height = 1;
      half.style.setProperty('--fx', (q.focus[0] * 100).toFixed(1) + '%'); half.style.setProperty('--fy', (q.focus[1] * 100).toFixed(1) + '%');
    }
  }

  // ---------- the clock ----------
  // S: {el, len (s, the clock's end), still (s: the frame shown with reduced motion), cues: [{at, f}], frame(t) (the DOM's
  // moving parts and the robots, each frame), stage (LFAvatar's, or null), scene(t)}
  function run(S) {
    let raf = 0, t0 = 0, t = 0, on = false, i = 0;
    const cues = S.cues.slice().sort((a, b) => a.at - b.at), still = reduced();
    const fire = (upTo, instant) => { while (i < cues.length && cues[i].at <= upTo) { const c = cues[i++]; try { c.f(instant); } catch (e) { console.error(e); } } };
    const draw = () => { try { S.frame(t); if (S.stage && S.stage.live) S.stage.draw(S.scene(t)); } catch (e) { console.warn(e); } };
    function tick(now) {
      raf = 0; if (!on) return;
      if (!S.el.isConnected) return stop();
      if (!t0) t0 = now;
      t = (now - t0) / 1000 * P.speed;
      fire(t, false);
      draw();
      raf = requestAnimationFrame(tick);
    }
    function start() {
      if (on) return; on = true;
      if (still) { jump(S.still != null ? S.still : S.len, S.len); return; }
      const go = () => { if (on && !raf) raf = requestAnimationFrame(tick); };
      if (S.stage) S.stage.ready.then(go); go();
    }
    function jump(to, cuesTo = to) {  // to a moment, every cue before it fired at once (their animations off: .px-skip)
      S.el.classList.add('px-skip');
      fire(Math.max(to, cuesTo), true);
      t = to; t0 = performance.now() - to * 1000 / P.speed;
      draw();
      if (S.stage && !S.stage.live) S.stage.ready.then(() => { if (on) draw(); });
      if (still) { cancelAnimationFrame(raf); raf = 0; }
    }
    function stop() { on = false; cancelAnimationFrame(raf); raf = 0; if (S.stage) S.stage.destroy(); }
    const redraw = () => { if (on) draw(); };
    return {start, stop, skip: () => jump(Math.max(t, S.skipTo != null ? S.skipTo : S.len), S.len), redraw, get t() { return t; }, get on() { return on; }, still,
      add(c) {                        // a cue added once running: fired now if its moment has passed
        if (c.at <= t && i) { try { c.f(S.el.classList.contains('px-skip')); } catch (e) { console.error(e); } return; }
        let k = i; while (k < cues.length && cues[k].at <= c.at) k++;
        cues.splice(k, 0, c);
      }};
  }
  // the shake: a few knocks, each dying away ({at, amp px, dur})
  function shakeAt(knocks, t) {
    let x = 0, y = 0, r = 0;
    for (const [j, k] of knocks.entries()) {
      const u = (t - k.at) / (k.dur || 0.36); if (u < 0 || u >= 1) continue;
      const d = (1 - u) ** 2 * k.amp;
      x += d * Math.sin(u * 47 + j); y += d * Math.cos(u * 59 + j * 2); r += d * 0.0018 * Math.sin(u * 37 + j);
    }
    return {x, y, r};
  }
  // a panel's slide in from its side: how far it still has to come (fractions of the width), t s after it starts, over d s
  const slideIn = (t, t0, d) => 1 - E.out5(clamp((t - t0) / d));
  // the panels' masks for the robots, as each panel now sits (dx, dy: its offset, fractions of the screen)
  const maskTop = (dx, dy) => [[dx - 0.02, -0.02 + dy], [1.02 + dx, -0.02 + dy], [1.02 + dx, seamAt(1) + dy], [dx - 0.02, seamAt(0) + dy]];
  const maskBot = (dx, dy) => [[dx - 0.02, seamAt(0) + dy], [1.02 + dx, seamAt(1) + dy], [1.02 + dx, 1.02 + dy], [dx - 0.02, 1.02 + dy]];
  // a frame for the camera: its centre (cx, cy) and height h in fractions of the canvas
  const frameRect = (cx, cy, h, W, Hh) => { const w = h * Hh / W; return [cx - w / 2, cy - h / 2, w, h]; };
  function figure(who, pose, o = {}) {
    const A = AV();
    return {pose, tint: who.tint || null, suit: A.suit(who.skin), rim: o.rim || who.rim, flash: o.flash || 0, shadow: false, lit: o.lit, key: o.key};
  }

  // ---------- the versus scene ----------
  // Phase A: both panels race in at once, each from its side (theirs from the left, yours from the right), a gap of dark between them,
  // each camera tight on the robot's visor, then pulling back into its entrance pose. Phase B: the panels slam together
  // with impact strokes and the divider slashes across; then VS comes at the screen huge, hangs there a moment, and slams
  // down onto the seam (land): a flash, a shake, and its paint splatters out from behind it. Phase C: each player's
  // details slide in under the robots; the finished picture holds; then an ink wipe with the logo cuts to the arena.
  // (land - vs: keep in step with pxVsIn in css/present.css, which slams it down 0.34 s in)
  const VS = {slide: 0.42, gap: 0.05, collide: 1.18, vs: 1.24, land: 1.58, infoTop: 1.68, infoBot: 1.82, out: 0.42};
  function versus(o) {
    const U = UI(), foe = o.foe, you = o.you, lf = loadout(foe), ly = loadout(you);
    const len = Math.max(3.2, o.length || 4.4);
    // each player's details: their name in the game's graffiti lettering and their lab clearance, nothing else (the opponent's
    // marked AI or LIVE); --n, the name's length, sizes the lettering to fit
    const info = (where, w, card) => `<div class="who ${where}" style="${lit(card)}">${U.picon(w.icon, 'lg px-big')}
      ${nameTag(w.name)}
      <small class="px-rp">${U.clearance(w.rp)}${w.side === 'foe' ? ' ' + (w.ai ? '<span class="aitag" title="A computer opponent">AI</span>' : '<span class="aitag live" title="A real player, online now">LIVE</span>') : ''}</small></div>`;
    const cf = LFCards.get(lf.card), cy = LFCards.get(ly.card);
    const el = U.el(`<div class="ov in px px-vsx" id="vs" role="dialog" aria-modal="true" aria-label="${esc(foe.name)} versus you">
      <div class="px-stage">
        <div class="px-gap" aria-hidden="true"></div>
        ${panel('top', foe, cf)}${panel('bot', you, cy)}
        <canvas class="vs3d px-3d" aria-hidden="true"></canvas>
        <svg class="px-div" aria-hidden="true"></svg>
        <div class="px-fg" aria-hidden="true">${STROKES}</div>
        ${info('top', foe, cf)}${info('bot', you, cy)}
        <div class="px-vs" aria-hidden="true">${VSART}</div>
        <div class="px-flash"></div>
      </div>
      <div class="px-trans" aria-hidden="true"><i class="px-wipe"></i>${LOGO.chem ? `<span class="px-logo"><img alt="" src="${LOGO.bad}"><img alt="" src="${LOGO.chem}"></span>` : ''}</div>
    </div>`);
    const stageEl = el.querySelector('.px-stage'), tops = el.querySelector('.half.top'), bots = el.querySelector('.half.bot');
    for (const i of el.querySelectorAll('.px-vs img')) if (i.decode) i.decode().catch(() => {});   // ready before it slams down
    const A = AV();
    let st = null;
    const ent = {top: ENTRANCES[lf.entrance], bot: ENTRANCES[ly.entrance]};
    const FR = {top: [0.7, 0.305, 0.45], bot: [0.3, 0.8, 0.44]};   // where each robot stands, and how much of the height its frame takes
    const cfg = {top: {who: foe, card: cf, side: 1, t0: 0}, bot: {who: you, card: cy, side: -1, t0: 0}};
    const dxOf = (k, t) => (k === 'top' ? -1.08 : 1.08) * slideIn(t, cfg[k].t0, VS.slide);
    // Phase A leaves a gap between the panels; at the collision they slam shut, overshoot and settle
    const dyOf = (k, t) => {
      const s = k === 'top' ? -1 : 1, u = t - VS.collide;
      if (u < -0.09) return s * VS.gap;
      if (u < 0) return s * VS.gap * (1 - E.in((u + 0.09) / 0.09));
      return -s * 0.012 * Math.exp(-u * 13) * Math.sin(u * 42);
    };
    const knocks = [{at: VS.collide, amp: 11, dur: 0.42}, {at: VS.land, amp: 10, dur: 0.36}];
    function frame(t) {
      const sh = reduced() ? {x: 0, y: 0, r: 0} : shakeAt(knocks, t);
      move(stageEl, `translate3d(${sh.x.toFixed(1)}px,${sh.y.toFixed(1)}px,0px) rotate(${(sh.r * 57.3).toFixed(2)}deg)`);
      for (const [k, e] of [['top', tops], ['bot', bots]]) move(e, `translate3d(${(dxOf(k, t) * 100).toFixed(2)}%,${(dyOf(k, t) * 100).toFixed(2)}%,0px)`);
    }
    function scene(t) {
      const W = st ? st.size()[0] : 1, Hh = st ? st.size()[1] : 1, sh = reduced() ? {r: 0} : shakeAt(knocks, t), views = [];
      for (const k of ['top', 'bot']) {
        const c = cfg[k], e = ent[k], dx = dxOf(k, t), dy = dyOf(k, t), f = FR[k];
        const cm = shot(e.shot, t - c.t0, {creep: 0.07, over: 3});
        const flash = Math.max(0, 1 - Math.abs(t - c.t0 - 0.12) / 0.1) * 0.5 + (t > VS.land ? Math.max(0, 1 - (t - VS.land) / 0.12) * 0.35 : 0);
        views.push({mask: k === 'top' ? maskTop(dx, dy) : maskBot(dx, dy), rect: frameRect(f[0] + dx, f[1] + dy, f[2], W, Hh), cam: lens(cm, c.side, {roll: sh.r * 2}),
          figs: [figure(c.who, A.place(A.pose(e.move, t - c.t0 - e.at), 0, 0, -c.side * 0.08), {rim: c.card.pal.rim, flash})]});
      }
      return {views};
    }
    const cues = [
      {at: 0, f: q => cue('entrance', {both: true, quiet: q})},
      {at: VS.collide, f: q => { el.classList.add('px-hit-on'); cue('collide', {quiet: q}); }},
      {at: VS.vs, f: () => el.classList.add('px-vs-on')},
      {at: VS.land, f: q => { el.classList.add('px-vs-land'); cue('vs', {quiet: q}); }},
      {at: VS.infoTop, f: () => el.querySelector('.who.top').classList.add('in')},
      {at: VS.infoBot, f: () => el.querySelector('.who.bot').classList.add('in')}
    ];
    const S = {el, len, still: len - VS.out - 0.05, skipTo: len - VS.out - 0.05, cues, frame, scene, stage: null};
    let R = null, outT = 0, ended = false;
    function setup() {
      divider(el.querySelector('.px-div'));
      paintPanels(el, [{where: 'top', card: lf.card, focus: boxFocus('top', FR.top[0], FR.top[1])}, {where: 'bot', card: ly.card, focus: boxFocus('bot', FR.bot[0], FR.bot[1])}]);
    }
    return {
      el, length: len, loadouts: {foe: lf, you: ly},
      start() {
        setup(); letters(el);
        if (A) { st = A.stage(el.querySelector('.px-3d')); if (st) { el.classList.add('three'); S.stage = st; } }
        R = run(S); R.start();
        // the cut into the arena: VS.out s before the end (a preview just fades)
        outT = setTimeout(() => this.out(), (len - VS.out) * 1000 / P.speed);
        addEventListener('resize', onResize);
      },
      out(now) {                       // the ink wipe and the logo, then onDone (once)
        if (ended) return; ended = true; clearTimeout(outT);
        cue('toBattle');
        if (now || reduced()) { finish(); return; }
        el.classList.add('px-out');
        setTimeout(finish, VS.out * 1000);
      },
      skip() { if (R) R.skip(); },
      stop() { el.classList.add('px-gone'); clearTimeout(outT); ended = true; if (R) R.stop(); setTimeout(() => U.drop(el), 320); removeEventListener('resize', onResize); },   // (its pictures go once it has faded away)
      get t() { return R ? R.t : 0; }, get three() { return !!S.stage; }
    };
    function finish() { removeEventListener('resize', onResize); if (o.onDone) o.onDone(); }
    function onResize() { setup(); flat(el); if (R) R.redraw(); }
  }

  // ---------- the victory / defeat scene ----------
  // The winner's panel on top, the loser's below (a draw: theirs on top, as on the versus screen). The panels race in; the
  // winner's camera zooms in from far off to a low, heroic angle as their victory move plays, VICTORY slams in with gold
  // rays, and at the move's strongest moment the picture freezes for a beat (a splash panel: flash, halftone, an ink frame).
  // The loser, lit dimmer in a greyer panel, acts out their defeat under a camera looking down on them. Then each reward
  // counts up in turn (js/ui/results.js). o.result: 'win', 'loss' or 'draw' (yours); o.top, o.bot: the players, each with
  // .you (is it you) and .body (their details' markup); o.words: {top, bot} (the big words, h1 for yours)
  const RS = {slide: 0.3, botAt: 0.1, word: 0.5, word2: 0.78, info: 0.85, freezeFor: 0.55};
  function result(o) {
    const U = UI(), res = o.result, draw = res === 'draw', A = AV();
    const top = o.top, bot = o.bot, lt = loadout(top), lb = loadout(bot);
    const ct = LFCards.get(lt.card), cb = LFCards.get(lb.card);
    const vic = VICTORIES[lt.victory] || VICTORIES._, def = DEFEATS[lb.defeat] || DEFEATS.slump;
    const word = (where, txt, mine) => mine ? `<h1 id="resH" class="px-word ${where}">${txt}</h1>` : `<div class="px-word ${where}" aria-hidden="true">${txt}</div>`;
    const mineTop = !!top.you, wTop = draw ? '' : 'VICTORY', wBot = draw ? '' : 'DEFEAT';
    const el = U.el(`<div class="ov in px px-res ${res}" id="res" role="dialog" aria-modal="true" aria-labelledby="resH">
      <div class="px-stage">
        ${panel('top', Object.assign({side: top.you ? 'you' : 'foe'}, top), ct)}${panel('bot', Object.assign({side: bot.you ? 'you' : 'foe'}, bot), cb)}
        <canvas class="res3d px-3d" aria-hidden="true"></canvas>
        <div class="fig top">${U.picon(top.icon, 'lg')}</div><div class="fig bot">${U.picon(bot.icon, 'lg')}</div>
        <svg class="px-div" aria-hidden="true"></svg>
        <div class="px-fg" aria-hidden="true">${STROKES}<i class="px-splash"></i><i class="px-frame"></i></div>
        ${draw ? `<h1 id="resH" class="px-word mid">DRAW</h1>` : word('top', wTop, mineTop) + word('bot', wBot, !mineTop)}
        <div class="who top" style="${lit(ct)}">${top.body || ''}</div><div class="who bot" style="${lit(cb)}">${bot.body || ''}</div>
        ${o.over || ''}
        <div class="px-flash"></div>
      </div>
      ${o.low || ''}
    </div>`);
    const stageEl = el.querySelector('.px-stage'), tops = el.querySelector('.half.top'), bots = el.querySelector('.half.bot');
    let st = null;
    const FR = {top: [0.665, 0.272, 0.42], bot: [0.3, 0.708, 0.34]};
    const F0 = vic.freeze + 0.05;      // when the winner's freeze starts (scene time: its move starts at 0.05)
    // the winner's own clock: held still through the freeze
    const wt = t => draw || t < F0 ? t : t < F0 + RS.freezeFor ? F0 : t - RS.freezeFor;
    const dxOf = (k, t) => (k === 'top' ? -1.08 : 1.08) * slideIn(t, k === 'top' ? 0 : RS.botAt, RS.slide);
    const dyOf = (k, t) => { const s = k === 'top' ? -1 : 1, u = t - 0.36; return u < 0 ? 0 : -s * 0.008 * Math.exp(-u * 13) * Math.sin(u * 42); };
    const beats = draw ? [] : beatsOf(def.move), knocks = [{at: 0.36, amp: 5, dur: 0.3}, {at: RS.word, amp: draw ? 4 : 10, dur: 0.38}];
    if (!draw) knocks.push({at: F0, amp: 6, dur: 0.3});
    for (const b of beats) if (b.shake) knocks.push({at: b.at + 0.12, amp: b.shake, dur: 0.3});
    const gold = [1, 0.78, 0.34];
    function frame(t) {
      const sh = reduced() ? {x: 0, y: 0, r: 0} : shakeAt(knocks, t);
      move(stageEl, `translate3d(${sh.x.toFixed(1)}px,${sh.y.toFixed(1)}px,0px) rotate(${(sh.r * 57.3).toFixed(2)}deg)`);
      for (const [k, e] of [['top', tops], ['bot', bots]]) move(e, `translate3d(${(dxOf(k, t) * 100).toFixed(2)}%,${(dyOf(k, t) * 100).toFixed(2)}%,0px)`);
    }
    function scene(t) {
      const [W, Hh] = st.size(), sh = reduced() ? {r: 0} : shakeAt(knocks, t), views = [];
      // the winner (or, in a draw, them), on top
      {
        const dx = dxOf('top', t), dy = dyOf('top', t), f = FR.top, tw = wt(t), frz = !draw && t >= F0 && t < F0 + RS.freezeFor;
        const keys = draw ? [[0.05, 'heroWide'], [0.9, 'clap', 'snap']] : vic.shot;
        const cm = shot(keys, tw, {creep: draw ? 0.04 : 0.06, over: 4});
        const punch = frz ? 1 - 0.1 * E.out(clamp((t - F0) / 0.08)) : 1;
        const flash = (frz ? Math.max(0, 1 - (t - F0) / 0.14) * 0.55 : 0) + Math.max(0, 1 - Math.abs(t - 0.12) / 0.1) * 0.4;
        views.push({mask: maskTop(dx, dy), rect: frameRect(f[0] + dx, f[1] + dy, f[2], W, Hh), cam: lens(cm, 1, {zoom: punch, roll: sh.r * 2}),
          floor: [{at: [0, 0], r: 16, col: draw ? [0.5, 0.8, 0.95, 0.25] : [1, 0.82, 0.4, 0.4], ring: 0.6}],
          figs: [figure(top, A.place(A.pose(draw ? 'clap' : lt.victory, tw - 0.05), 0, 0, lt.victory === 'wiggle' ? -0.25 : 0.22), {rim: ct.pal.rim, flash, key: draw ? null : gold})]});
      }
      // the loser (or you, in a draw), below
      {
        const dx = dxOf('bot', t), dy = dyOf('bot', t), f = FR.bot;
        const cm = shot(draw ? [[0.15, 'heroWide'], [1.0, 'clap', 'snap']] : def.shot, t, {creep: 0.04, over: 4});
        views.push({mask: maskBot(dx, dy), rect: frameRect(f[0] + dx, f[1] + dy, f[2], W, Hh), cam: lens(cm, -1, {roll: sh.r * 2}),
          floor: [{at: [0, 0], r: 15, col: [0.45, 0.6, 0.75, draw ? 0.25 : 0.14], ring: draw ? 0.5 : 0.25}],
          figs: [figure(bot, A.place(A.pose(draw ? 'clap' : def.move, t - 0.15), 0, 0, -0.25), {rim: cb.pal.rim.map(v => v * (draw ? 1 : 0.55)), lit: draw ? 1 : 0.74})]});
      }
      return {views};
    }
    const cues = [
      {at: 0, f: q => cue('entrance', {i: 0, quiet: q})},
      {at: 0.36, f: () => el.classList.add('px-div-on')},
      {at: RS.word, f: q => { el.classList.add('px-word-on'); cue(draw ? 'draw' : 'victory', {quiet: q, you: mineTop}); }},
      {at: RS.word2, f: q => { el.classList.add('px-word2-on'); if (!draw) cue('defeat', {quiet: q, you: !mineTop}); }},
      {at: RS.info, f: () => el.classList.add('px-info-on')}
    ];
    if (!draw) {
      cues.push({at: F0, f: q => { el.classList.add('px-freeze'); cue('freeze', {quiet: q}); }});
      cues.push({at: F0 + RS.freezeFor, f: () => el.classList.remove('px-freeze')});
      for (const b of beats) cues.push({at: b.at + 0.15, f: q => cue(b.cue, {quiet: q})});
    }
    for (const c of o.cues || []) cues.push(c);
    const S = {el, len: Math.max(...cues.map(c => c.at)) + 0.2, still: Math.max(F0 + RS.freezeFor + 0.6, 2.4), cues, frame, scene, stage: null};
    let R = null;
    function setup() {
      divider(el.querySelector('.px-div'));
      paintPanels(el, [{where: 'top', card: lt.card, focus: boxFocus('top', FR.top[0], FR.top[1]), gold: !draw}, {where: 'bot', card: lb.card, focus: boxFocus('bot', FR.bot[0], FR.bot[1]), dim: draw ? 0 : 1}]);
    }
    const onResize = () => { setup(); flat(el); if (R) R.redraw(); };
    return {
      el, loadouts: {top: lt, bot: lb}, freezeAt: draw ? 0 : F0, freezeFor: draw ? 0 : RS.freezeFor,
      // another cue on the scene's clock (f(skipped): skipped is true when it fires as part of a skip or with reduced motion)
      at(t, f) { const c = {at: t, f}; S.len = Math.max(S.len, t + 0.2); if (R) R.add(c); else cues.push(c); return this; },
      start(o2 = {}) {
        setup(); letters(el);
        if (A && !o2.noRobots) { st = A.stage(el.querySelector('.px-3d')); if (st) { el.classList.add('three'); S.stage = st; } }
        R = run(S); R.start();
        addEventListener('resize', onResize);
        return R;
      },
      skip() { if (R) R.skip(); },
      redraw() { if (R) R.redraw(); },
      stop() { el.classList.add('px-gone'); if (R) R.stop(); removeEventListener('resize', onResize); },
      get t() { return R ? R.t : 0; }, get three() { return !!S.stage; }
    };
  }

  // ---------- the camera viewer (developer tools): a robot under each preset in turn ----------
  // o: {cam (the preset to start on), move (LFAvatar's), card}. Arrows step through CAMS; the preset's numbers show below.
  function viewer(o = {}) {
    const U = UI(), A = AV(), keys = Object.keys(CAMS), card = LFCards.get(o.card || 'lab');
    let i = Math.max(0, keys.indexOf(o.cam)), move = o.move || 'flex', side = 1, run = null, st = null;
    const moves = [...Object.values(ENTRANCES).map(e => e.move), ...(A ? A.CELEBRATIONS.map(c => c.id) : []), ...Object.values(DEFEATS).map(d => d.move), 'clap'];
    const el = U.el(`<div class="ov in px px-cam" role="dialog" aria-modal="true" aria-label="Camera presets">
      <canvas class="px-bg" aria-hidden="true"></canvas><canvas class="px-3d" aria-hidden="true"></canvas>
      <div class="px-camui">
        <div class="r"><button class="pbtn glass" type="button" data-c="prev" aria-label="Previous preset">&lsaquo;</button><b></b><button class="pbtn glass" type="button" data-c="next" aria-label="Next preset">&rsaquo;</button></div>
        <code></code>
        <div class="r"><select aria-label="Move">${[...new Set(moves)].map(m => `<option${m === move ? ' selected' : ''}>${m}</option>`).join('')}</select>
          <button class="pbtn glass" type="button" data-c="side">Mirror</button><button class="pbtn orange" type="button" data-c="close">Close</button></div>
      </div></div>`);
    const label = () => { const c = CAMS[keys[i]]; el.querySelector('.px-camui b').textContent = keys[i]; el.querySelector('.px-camui code').textContent = JSON.stringify(c).replace(/"/g, '').replace(/,/g, ', '); };
    const paint = () => {
      const bg = el.querySelector('.px-bg'), k = Math.min(devicePixelRatio || 1, 1.5);
      const c = LFCards.paint(card, Math.round(innerWidth * k), Math.round(innerHeight * k), {focus: [0.5, 0.42]});
      bg.width = c.width; bg.height = c.height; bg.getContext('2d').drawImage(c, 0, 0);
    };
    const scene = t => { const [W, Hh] = st.size(); return {views: [{rect: frameRect(0.5, 0.42, 0.6, W, Hh), cam: lens(CAMS[keys[i]], side), floor: [{at: [0, 0], r: 15, col: [1, 1, 1, 0.18], ring: 0.5}],
      figs: [figure({}, A.place(A.pose(move, t), 0, 0, 0), {rim: card.pal.rim})]}]}; };
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-c]'); if (!b) return;
      const c = b.dataset.c;
      if (c === 'close') { if (run) run.stop(); el.remove(); return; }
      if (c === 'side') side = -side; else i = (i + (c === 'next' ? 1 : keys.length - 1)) % keys.length;
      label(); if (run) run.redraw();
    });
    el.querySelector('select').addEventListener('change', e => { move = e.target.value; if (run) run.redraw(); });
    document.body.appendChild(el);
    label(); paint();
    LFCards.ready([card.id]).then(paint);
    if (A) { st = A.stage(el.querySelector('.px-3d')); if (st) { el.classList.add('three'); run = A.play(st, scene, {still: 1.2}); } }
    return el;
  }

  return {versus, result, swoosh, viewer, loadout, nameTag, letters, cue, sound(name, f) { SOUNDS[name] = f; }, on(f) { ears.push(f); return () => { const i = ears.indexOf(f); if (i >= 0) ears.splice(i, 1); }; },
    CAMS, ENTRANCES, VICTORIES, DEFEATS, TITLES, SOUNDS, SEAM, shot, get speed() { return P.speed; }, set speed(v) { P.speed = Math.max(0.05, Math.min(2, +v || 1)); }};
})();
