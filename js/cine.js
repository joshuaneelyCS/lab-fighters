// Victory cinematics: after a knockout in a real fight (ranked), the winner's robot gets a short film of its own before the
// results screen: a cut through ink and the logo, a moving camera on the robot doing its thing, a hit that freezes the
// picture into a comic panel with the name slammed on, then the hero pose held, alive, until you tap on. Each cinematic is
// data (js/cine-wins.js holds the first ones; CINEMATICS_GUIDE.md explains how to write more): this is the engine that plays
// any of them. Nothing here changes a save or the match: it only shows what already happened, and a tap skips it.
//
// A cinematic: {id, name, short, rarity, unlock, icon, word, layers, ground, start, len, wait, creep, tracks, beats, props}
//   layers   the backdrops it cuts between, painted once before it starts: {id: {paint, par, ...painter options}}
//   ground   the floor the robot stands on (a painted texture in the 3D scene): {paint, ...options}
//   len      when the action is over and the final pose holds (s); wait: how long that holds before going on to the results
//   tracks   timed keys, each list sorted by its first number (s, screen time, from the moment the scene is revealed):
//     act    [t, move, {from, speed, blend}]  the robot's moves (LFAvatar.pose), each blended in from the one before over blend s;
//                                              a move's own time runs on the story clock (time), so slow motion slows it
//     pos    [t, {x, y, yaw}, ease]           where the robot stands and faces (story clock)
//     cam    [t, {at, off, h, w, az, el, fov, roll, cx, cy}, ease]
//                                              the camera: at a point or a part of the robot it follows ('head', 'chest', 'handR'...,
//                                              off from it), seeing h units of height (at least w wide), from round its left az and
//                                              above el, the robot's middle cx, cy across and down the screen. ease 'cut': a hard cut
//     time   [t, rate, ramp]                  the story clock's speed from t (0: a freeze frame; 0.3: slow motion), reached over ramp s
//     shake  [t, amp, dur]                    the camera knocked, dying away over dur
//     zoom   [t, amount, attack, hold, release]  a punch in (amount of the height) on top of the camera's own move
//     light  [t, {rim, key, keyDir, lit, glow, floor, dim, wash}, ease]  the robot's lighting and the backdrop's (each one eased
//                                              from where that one was); colours are [r, g, b] or names: 'card' (the winner's Title Card)
//     pulse  [t, {prop, col, hz, dur}]        a light flickering (an alarm)
//     flash  [t, amount, decay]               a white flash
//     bg     [t, layer, transition]           the backdrop: 'cut', 'fade', 'flash', 'slam'
//     fx     [t, effect, options]             particles (FX below), from a part of the robot or a point
//     ui     [t, what]                        'name', 'word', 'frame', 'unframe', 'next', 'card', 'cardOut'
//     sfx    [t, sound, options]              a sound (SOUNDS below)
//   beats    components: [name, t, options], each laid out into the tracks (COMP below: 'intro', 'impact', 'finale', 'whoosh',
//            'steps', 'boom', 'spray', 'groove'), so a cinematic says "an impact here" rather than every key that makes one
//   props    [{kind, at, from, to, off, size}]  things in the robot's hands (a flask), drawn on it while from <= t < to
//
//   LFCine.add(def), get(id), list(), has(id), remove(id)   the registry
//   LFCine.play(o)                                  plays one: o {id, who: {name, skin, tint, card}, preview, onDone(why)};
//                                                   returns {el, skip(), next(), stop(), t, phase}. null if it can't (no robot)
//                                                   o.manual: the clock moves only by step(dt) (the tests); o.stay: hold until tapped
//   LFCine.can()                                    whether this phone can play them (the robot can be drawn)
//   LFCine.forWinner(who)                           which one a winner plays: who.vic if it's real, else (yours) one of those you
//                                                   wear at random, else one that always goes with their name
//   LFCine.worn(), wear(ids), owned(id), lock(id), grant(id, how), roll()
//                                                   the cosmetics: the ones you wear (the game picks one at random each win),
//                                                   whether you have one, why not, handing one out, the pick for your next win
//   LFCine.sample(id, t, o)                         the robot's pose, joints and camera t s in (pure: the tests' composition checks)
//   LFCine.SOUNDS, sound(name, f), on(f), COMP, FX, PAINTERS, speed
window.LFCine = (() => {
  const AV = () => (window.LFAvatar && LFAvatar.ok ? LFAvatar : null);
  const UI = () => window.LFUI;
  const HOST = () => UI() && UI().H;
  const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, lerp = (a, b, k) => a + (b - a) * k;
  const PI = Math.PI, S = Math.sin, C = Math.cos;
  const E = {lin: k => k, out: k => 1 - (1 - k) ** 3, out5: k => 1 - (1 - k) ** 5, in: k => k ** 3, io: k => k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2,
    back: k => 1 + 2.70158 * (k - 1) ** 3 + 1.70158 * (k - 1) ** 2, snap: k => k >= 1 ? 1 : 1 - Math.pow(2, -10 * k),
    whip: k => k < 0.5 ? 16 * k ** 5 : 1 - (-2 * k + 2) ** 5 / 2, cut: k => k >= 1 ? 1 : 0};
  const reduced = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const hash = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
  const rng = seed => { let s = (seed >>> 0) || 0x9e3779b9; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; };
  const fr = (R, a, b) => a + (b - a) * R();
  const sub = (a, b) => [a[0] - b[0], a[1] - b[1], a[2] - b[2]], vadd = (a, b) => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
  const dot = (a, b) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2], cross = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const nrm = a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
  const mixv = (a, b, k) => a.map((v, i) => lerp(v, b[i], k));
  const P = {speed: 1};
  // the logo, for the card between the knockout and the film: the boot screen's two layers (index.html), read before #boot goes
  const LOGO = (() => { const c = document.getElementById('btChem'), b = document.getElementById('btBadPic'); return {chem: c ? c.src : '', bad: b ? b.src : ''}; })();

  // ================================================================ the registry
  const REG = new Map();
  let live = 0;                        // films on screen (the arena under one needn't be drawn: index.html's frame)
  const RARITY = ['common', 'rare', 'epic', 'legendary'];
  function add(def) {
    if (!def || !/^[a-z][a-z0-9-]{1,23}$/.test(def.id || '')) throw new Error('LFCine.add: an id of 2-24 lowercase letters, digits or -');
    const d = Object.assign({name: def.id, short: def.name || def.id, rarity: 'common', unlock: {starter: true}, word: 'WINS!', layers: {}, start: 'stage', len: 4.5, wait: 2.6, creep: 0.05, tracks: {}, beats: [], props: []}, def);
    if (!RARITY.includes(d.rarity)) d.rarity = 'common';
    if (!d.layers.stage) d.layers = Object.assign({stage: {paint: 'stage'}}, d.layers);
    REG.set(d.id, d);
    cosmetic(d);
    return d;
  }
  const get = id => REG.get(id) || null, has = id => REG.has(id), list = () => [...REG.values()];
  function remove(id) { const K = owner(); if (K && K.unregister) K.unregister('victory:' + id); return REG.delete(id); }

  // ================================================================ components: one beat of a cinematic, laid out into its tracks
  // Each returns {track: [keys]} for the keys it adds; a cinematic lists them in beats as [name, t, options].
  const COMP = {
    // the reveal: the logo card (up since before the clock started) blown away by a flash, a bass hit under it
    intro: (t, o) => ({ui: [[t, 'card'], [t + (o.out || 0.28), 'cardOut']], flash: [[t + (o.out || 0.28), 0.85, 0.22]], sfx: [[t + (o.out || 0.28) - 0.02, 'reveal']]}),
    // the hit: the picture freezes (time 0) for o.freeze s into a comic panel: the burst backdrop, the robot inked dark with a
    // hot rim, a punch in, a shake, a flash, the name slammed on and the stinger; then (o.back) the stage again for the hold
    impact: (t, o) => {
      const f = o.freeze || 1.1, b = o.bg || 'burst';
      const k = {time: [[t, 0], [t + f, o.after == null ? 1 : o.after, o.ramp || 0]], shake: [[t, o.shake || 13, 0.5]], zoom: [[t, o.punch || 0.12, 0.07, f - 0.07, 0], [t + 0.07, o.drift || 0.05, f - 0.07, 0, 0]],
        flash: [[t, 0.75, 0.13]], bg: [[t, b, 'cut']], ui: [[t + 0.05, 'name'], [t + 0.16, 'word'], [t, 'frame'], [t + f, 'unframe']],
        light: [[t, {lit: o.lit || 0.34, rim: o.rim || [1.5, 1.42, 1.25], key: 'cardHot', dim: 0}, 'cut'], [t + f, {lit: 1, rim: 'card', key: o.key || 'gold', dim: 0}, 'cut']],
        sfx: [[t, 'impact', o.impactSnd || {}], [t, 'bass'], [t + 0.04, 'stinger', {style: o.style || 'hero'}], [t + 0.06, 'slam']],
        fx: [[t, 'splatter', {at: o.at || 'chest', n: o.splat == null ? 26 : o.splat, pre: 0.11}], [t, 'streaks', {n: 10, ang: o.ang == null ? -0.42 : o.ang, scr: true, pre: 0.12}]]};
      if (o.back !== false) k.bg.push([t + f, o.back || 'stage', 'cut']);
      return k;
    },
    // the hold: the final pose, alive; the accent that says it's done; the way on
    finale: (t, o) => ({ui: [[t + (o.nextAt || 0.5), 'next']], sfx: [[t, 'pose', {style: o.style}], [t + 0.25, 'glint']], fx: [[t + 0.22, 'glint', {at: 'visor'}]].concat(o.confetti === false ? [] : [[t, 'confetti', {n: o.confetti || 46}]]),
      light: [[t, {floor: o.floor || 'cardPool'}, 'io']]}),
    // the camera rushing round: a whoosh and paint streaks across the backdrop
    whoosh: (t, o) => ({sfx: [[t, 'whoosh', {len: o.len || 0.35, up: o.up}]], fx: o.streaks === false ? [] : [[t, 'streaks', {n: o.n || 7, ang: o.ang == null ? -0.35 : o.ang, scr: true}]]}),
    // footsteps: o.times (s), each a thump and a puff of dust from the boot that lands (alternating, from o.foot)
    steps: (t, o) => {
      const k = {sfx: [], fx: []};
      (o.times || []).forEach((u, i) => { const ft = (i + (o.first === 'R' ? 1 : 0)) % 2 ? 'footR' : 'footL'; k.sfx.push([t + u, 'step', {i}]); k.fx.push([t + u, 'dust', {at: ft, n: 4}]); });
      return k;
    },
    // something going off: fire, smoke, chunks and sparks at o.at, its light on the robot from that side, a shake, a boom
    boom: (t, o) => ({fx: [[t, 'explosion', {at: o.at || [0, 90, 0], big: o.big || 1, col: o.col}]], shake: [[t + 0.02, o.shake || 7, 0.45]], flash: [[t, (o.flash == null ? 0.35 : o.flash), 0.18]],
      sfx: [[t, 'boom', {big: o.big || 1}]], light: [[t, {key: o.light || [1.4, 0.6, 0.2], keyDir: [0, 0.3, -1]}, 'cut'], [t + (o.fade || 0.9), {key: o.keyAfter || 'gold', keyDir: null}, 'out']]}),
    // a tag sprayed onto the backdrop: the hiss, then the paint
    spray: (t, o) => ({sfx: [[t, 'spray', {len: o.len || 0.3}]], fx: [[t + 0.05, 'tag', o]]}),
    // a beat under it: kicks, snares, hats from t for o.beats beats at o.bpm (an electronic bed, timed with the moves)
    groove: (t, o) => {
      const B = 60 / (o.bpm || 128), n = o.beats || 8, k = {sfx: []}, pat = o.pat || 'four';
      for (let i = 0; i < n; i++) {
        const u = t + i * B;
        if (pat === 'four' || i % 2 === 0) k.sfx.push([u, 'kick', {v: o.v || 1}]);
        if (i % 2 === 1) k.sfx.push([u, 'snare', {v: o.v || 1}]);
        k.sfx.push([u + B / 2, 'hat', {v: (o.v || 1) * 0.8}]);
        if (o.chords && i % (o.every || 1) === 0) k.sfx.push([u, 'chord', {i, root: o.root || 82.4, v: o.v || 1}]);
      }
      return k;
    }
  };

  // ================================================================ a cinematic made ready: its keys sorted, its clocks built
  const TRACKS = ['act', 'pos', 'cam', 'time', 'shake', 'zoom', 'light', 'pulse', 'flash', 'bg', 'fx', 'ui', 'sfx'];
  function build(d) {
    const T = {};
    for (const k of TRACKS) T[k] = (d.tracks[k] || []).map(x => x.slice());
    for (const b of d.beats || []) {
      const f = COMP[b[0]]; if (!f) { console.warn('LFCine: no component ' + b[0]); continue; }
      const out = f(b[1], b[2] || {}, d);
      for (const k in out) if (T[k]) T[k].push(...out[k]);
    }
    for (const k of TRACKS) T[k].sort((a, b) => a[0] - b[0]);
    for (const b of T.bg) if (b[2] === 'flash') T.flash.push([b[0], 0.9, 0.16]);
    T.flash.sort((a, b) => a[0] - b[0]);
    // the story clock: how far the robot's own time has run by each moment of screen time (a table, 1/240 s apart)
    const end = d.len + d.wait + 30, dt = 1 / 240, n = Math.ceil(end / dt) + 2, tab = new Float32Array(n);
    let rate = 1, from = 1, ki = 0, s = 0;
    const keys = T.time;
    for (let i = 0; i < n; i++) {
      const t = i * dt;
      while (ki < keys.length && keys[ki][0] <= t) { from = rate; ki++; }
      const k = ki ? keys[ki - 1] : null;
      rate = k ? (k[2] ? lerp(from, k[1], clamp((t - k[0]) / k[2])) : k[1]) : 1;
      tab[i] = s; s += rate * dt;
    }
    const story = t => { if (t <= 0) return t; const f = t / dt, i = Math.floor(f); if (i >= n - 1) return tab[n - 1] + (t - (n - 1) * dt); return tab[i] + (tab[i + 1] - tab[i]) * (f - i); };
    return {d, T, story};
  }

  // ================================================================ the robot: its moves blended, placed
  function poseAt(B, t) {
    const A = AV(), st = B.story(t), acts = B.T.act;
    if (!acts.length) return A.pose('idle', st);
    let i = 0; while (i + 1 < acts.length && acts[i + 1][0] <= t) i++;
    const local = (k, s) => { const a = acts[k], o = a[2] || {}; return (s - B.story(a[0])) * (o.speed == null ? 1 : o.speed) + (o.from || 0); };
    let p = A.pose(acts[i][1], local(i, st));
    const o = acts[i][2] || {}, since = st - B.story(acts[i][0]);
    if (i > 0 && o.blend && since < o.blend) p = A.blend(A.pose(acts[i - 1][1], local(i - 1, st)), p, E.io(clamp(since / o.blend)));
    // where it stands (pos keys, on the story clock)
    const K = B.T.pos;
    let x = 0, y = 0, yaw = 0;
    if (K.length) {
      let j = 0; while (j + 1 < K.length && K[j + 1][0] <= t) j++;
      const a = K[j][1], b = K[j + 1] ? K[j + 1][1] : null;
      let k = 0;
      if (b && t >= K[0][0]) { const s0 = B.story(K[j][0]), s1 = B.story(K[j + 1][0]); k = (E[K[j + 1][2] || 'io'] || E.io)(clamp((st - s0) / Math.max(1e-6, s1 - s0))); }
      const f = (n, def) => lerp(a[n] == null ? def : a[n], b ? (b[n] == null ? (a[n] == null ? def : a[n]) : b[n]) : (a[n] == null ? def : a[n]), k);
      x = f('x', 0); y = f('y', 0); yaw = f('yaw', 0);
      if (t < K[0][0]) { x = K[0][1].x || 0; y = K[0][1].y || 0; yaw = K[0][1].yaw || 0; }
    }
    return A.place(p, x, y, yaw);
  }

  // ================================================================ the camera
  const CAM0 = {h: 60, w: 0, az: 0, el: 0.05, fov: 32, roll: 0, cx: 0.5, cy: 0.44};
  const anchor = (a, J) => Array.isArray(a) ? a : !J ? [0, 0, 25] : a === 'feet' ? mixv(J.footL, J.footR, 0.5) : J[a] || J.chest;
  function camKeyAt(B, t, J) {
    const K = B.T.cam;
    const res = c => Object.assign({}, CAM0, c, {at: vadd(anchor(c.at || 'chest', J), c.off || [0, 0, 0]), guard: c.free ? 0 : 1});
    if (!K.length) return res({});
    if (t <= K[0][0]) return res(K[0][1]);
    let i = 0; while (i + 1 < K.length && K[i + 1][0] <= t) i++;
    if (i + 1 >= K.length) {      // after the last key: a slow creep inward
      const c = res(K[i][1]), u = t - K[i][0];
      c.h *= 1 - (B.d.creep || 0) * E.io(clamp(u / 5));
      return c;
    }
    const a = res(K[i][1]), b = res(K[i + 1][1]), k = (E[K[i + 1][2] || 'io'] || E.io)(clamp((t - K[i][0]) / Math.max(1e-6, K[i + 1][0] - K[i][0])));
    const o = {at: mixv(a.at, b.at, k)};
    for (const n of ['h', 'w', 'az', 'el', 'fov', 'roll', 'cx', 'cy', 'guard']) o[n] = lerp(a[n], b[n], k);
    return o;
  }
  // the knocks: a jolt that dies away (each [t, amp, dur]); in camera terms (az, el, roll) and in pixels (for the flat layers)
  function shakeAt(K, t) {
    let x = 0, y = 0, r = 0;
    for (let j = 0; j < K.length; j++) {
      const [t0, amp, dur] = K[j], u = (t - t0) / (dur || 0.4); if (u < 0 || u >= 1) continue;
      const d = (1 - u) ** 2 * amp;
      x += d * S(u * 47 + j); y += d * C(u * 59 + j * 2); r += d * S(u * 37 + j * 3);
    }
    return {x, y, r};
  }
  function zoomAt(K, t) {
    let m = 1;
    for (const [t0, amt, at = 0.06, hold = 0, rel = 0] of K) {
      const u = t - t0; if (u < 0) continue;
      let e = u < at ? E.out(u / at) : u < at + hold ? 1 : rel > 0 && u < at + hold + rel ? 1 - E.io((u - at - hold) / rel) : rel > 0 ? 0 : (u < at + hold + 1e-3 ? 1 : 0);
      m *= 1 - amt * e;
    }
    return m;
  }
  // the camera for the renderer: where it is, what it looks at, kept out of the robot (never inside its suit or under the floor)
  function lens(c, J, W, Hh, sh) {
    const fov = clamp(c.fov, 16, 62), h = Math.max(c.h, (c.w || 0) * Hh / Math.max(1, W));
    const el = clamp(c.el + sh.y * 0.0016, -1.2, 1.2), az = c.az + sh.x * 0.0016, D = h / (2 * Math.tan(fov * PI / 360));
    const at = c.at;
    let eye = [at[0] + D * S(az) * C(el), at[1] - D * C(az) * C(el), at[2] + D * S(el)];
    const R = J ? J.root : [0, 0, 0], dx = eye[0] - R[0], dy = eye[1] - R[1], r = Math.hypot(dx, dy), MIN = 21;
    if (eye[2] < 56 && r < MIN) { const k = MIN / Math.max(0.01, r); eye = [R[0] + dx * k, R[1] + dy * k, eye[2]]; }
    if (eye[2] < 1.2) eye[2] = 1.2;
    const cam = {eye, at, fov, roll: c.roll + sh.r * 0.0011, cx: c.cx, cy: c.cy, near: 6, far: 2400};
    const g = c.guard == null ? 1 : c.guard;
    if (!J || g <= 0) return cam;
    const G = frameGuard(Object.assign({}, cam), J, W, Hh);
    return g >= 1 ? G : Object.assign(cam, {eye: mixv(cam.eye, G.eye, g), cx: lerp(cam.cx, G.cx, g), cy: lerp(cam.cy, G.cy, g)});
  }
  // the winner always in the picture: the top of its head below the top edge (clear of SKIP), its middle not off the sides.
  // A key's own framing wins wherever it already does that; otherwise the picture moves (cx, cy), then widens (the camera
  // backs off along its own line). A key with free: true is left alone (an extreme close-up on purpose).
  const HEAD_M = 0.075, SIDE_M = 0.16;
  function frameGuard(cam, J, W, Hh) {
    const lim = Hh * HEAD_M;
    for (let it = 0; it < 5; it++) {
      const pr = projector(cam, W, Hh), top = pr(vadd(J.top, [0, 0, 1.5])), mid = pr(J.chest);
      if (!top || !mid) return cam;
      let moved = false;
      if (top[1] < lim - 0.5) {
        const room = Math.max(0, 0.66 - cam.cy), need = (lim - top[1]) / Hh;
        if (room > 0.002) cam.cy += Math.min(need, room);
        else {                         // no room left to move it down: back off along the camera's own line until it fits
          const my = cam.cy * Hh, k = clamp((my - top[1]) / Math.max(1, my - lim), 1, 1.6);
          cam.eye = vadd(cam.at, sub(cam.eye, cam.at).map(v => v * k));
          if (cam.eye[2] < 1.2) cam.eye[2] = 1.2;
        }
        moved = true;
      }
      const mx = mid[0] / W;
      if (mx < SIDE_M) { cam.cx += SIDE_M - mx; moved = true; } else if (mx > 1 - SIDE_M) { cam.cx -= mx - (1 - SIDE_M); moved = true; }
      if (!moved) break;
    }
    return cam;
  }
  // a camera's own projection, for the particles: a point's [x px, y px, depth, px per unit at that depth]
  function projector(cam, W, Hh) {
    const f = nrm(sub(cam.at, cam.eye)); let r = nrm(cross(f, [0, 0, 1])), u = cross(r, f);
    if (cam.roll) { const c = C(cam.roll), s = S(cam.roll), r2 = vadd(r.map(v => v * c), u.map(v => v * s)); u = vadd(u.map(v => v * c), r.map(v => -v * s)); r = r2; }
    const fpx = Hh / (2 * Math.tan(cam.fov * PI / 360)), mx = cam.cx * W, my = cam.cy * Hh, e = cam.eye;
    return p => { const q = [p[0] - e[0], p[1] - e[1], p[2] - e[2]], z = dot(f, q); if (z < 1) return null; return [mx + dot(r, q) / z * fpx, my - dot(u, q) / z * fpx, z, fpx / z]; };
  }

  // ================================================================ lighting
  const LIGHTS = ['rim', 'key', 'keyDir', 'lit', 'glow', 'floor', 'dim', 'wash'];
  function lightAt(B, t, pal) {
    const out = {rim: pal.rim.map(v => v * 0.85), key: [0.42, 0.33, 0.16], keyDir: null, lit: 1, glow: 0, floor: pal.pool, dim: 0, wash: [0, 0, 0, 0]};
    if (!B.LT) {                       // each light's keys on its own: [t, value, ease, over (s)]
      B.LT = {};
      for (const [t0, v, e, dur] of B.T.light) for (const n in v) if (LIGHTS.includes(n)) (B.LT[n] = B.LT[n] || []).push([t0, v[n], e || 'io', dur == null ? 0.3 : dur]);
    }
    const val = (n, v) => typeof v === 'string' ? (pal[v] || out[n]) : v;
    for (const n in B.LT) {
      const K = B.LT[n]; if (t < K[0][0]) continue;
      let i = 0; while (i + 1 < K.length && K[i + 1][0] <= t) i++;
      // where this light was when its key came (the one before it, eased all the way), then on toward the key's value
      let prev = out[n];
      for (let j = 0; j < i; j++) { const v = val(n, K[j][1]); prev = v; }
      const cur = val(n, K[i][1]), k = K[i][2] === 'cut' ? 1 : (E[K[i][2]] || E.io)(clamp((t - K[i][0]) / Math.max(0.01, K[i][3])));
      if (cur == null) { out[n] = k >= 1 ? null : prev; continue; }
      out[n] = prev == null ? cur : Array.isArray(cur) ? mixv(prev, cur, k) : lerp(prev, cur, k);
    }
    for (const [t0, o] of B.T.pulse) {
      const u = t - t0; if (u < 0 || u > (o.dur || 1)) continue;
      const w = (0.5 + 0.5 * S(u * PI * 2 * (o.hz || 2) - PI / 2)) * (o.amt || 1), n = o.prop || 'rim', col = val(n, o.col) || [1, 0, 0];
      if (Array.isArray(out[n])) out[n] = out[n].map((v, i) => i < 3 ? v + col[i] * w : Math.min(1, v + (col[3] || 0.3) * w));
    }
    return out;
  }

  // ================================================================ the backdrops, painted once
  const PAINTERS = {
    // the winner's Title Card, painted big (it shifts as the camera moves), darker toward the floor
    stage(g, W, Hh, pal, R, o) {
      const card = window.LFCards ? LFCards.get(o.card) : null;
      if (card) { try { const c = LFCards.paint(card, W, Hh, {focus: o.focus || [0.5, 0.4], seed: 3}); g.drawImage(c, 0, 0); c.width = c.height = 1; } catch (e) { gradientBg(g, W, Hh, pal); } }
      else gradientBg(g, W, Hh, pal);
      const v = g.createLinearGradient(0, Hh * 0.45, 0, Hh); v.addColorStop(0, '#0000'); v.addColorStop(1, pal.deep + 'e6');
      g.fillStyle = v; g.fillRect(0, 0, W, Hh);
      vignette(g, W, Hh, 0.55);
    },
    // the comic burst behind the frozen hit: rays out from the robot in the card's colours, ink wedges, halftone, splatter
    burst(g, W, Hh, pal, R, o) {
      const [fx, fy] = (o.focus || [0.5, 0.42]).map((v, i) => v * (i ? Hh : W)), Rr = Math.hypot(W, Hh);
      g.fillStyle = pal.deep; g.fillRect(0, 0, W, Hh);
      const n = 44, cols = o.ink ? [pal.ink, '#fff', pal.base, pal.ink] : [pal.base, pal.hi, pal.ink, pal.base, '#fff'];
      for (let i = 0; i < n; i++) {
        const a = i / n * PI * 2 + fr(R, -0.03, 0.03), w = fr(R, 0.02, 0.075);
        g.fillStyle = cols[Math.floor(R() * cols.length)];
        g.beginPath(); g.moveTo(fx + C(a) * Rr * 0.04, fy + S(a) * Rr * 0.04); g.lineTo(fx + C(a - w) * Rr, fy + S(a - w) * Rr); g.lineTo(fx + C(a + w) * Rr, fy + S(a + w) * Rr); g.fill();
      }
      const glow = g.createRadialGradient(fx, fy, 0, fx, fy, Rr * 0.32); glow.addColorStop(0, '#fff'); glow.addColorStop(0.35, pal.hi + 'cc'); glow.addColorStop(1, '#fff0');
      g.fillStyle = glow; g.fillRect(0, 0, W, Hh);
      halftone(g, W, Hh, fx, fy, pal.ink, 0.5);
      splats(g, W, Hh, R, [pal.ink, pal.base, '#fff'], 18, Math.min(W, Hh) * 0.05);
      vignette(g, W, Hh, 0.7);
    },
    // a brick wall in the lab's basement, tagged with graffiti (more lands on it during the film: FX tag)
    graffiti(g, W, Hh, pal, R, o) {
      g.fillStyle = '#1a1220'; g.fillRect(0, 0, W, Hh);
      const bw = W / 7.5, bh = bw * 0.42;
      for (let y = 0, row = 0; y < Hh; y += bh, row++) for (let x = (row % 2) * -bw / 2; x < W; x += bw) {
        const l = 14 + R() * 10; g.fillStyle = `hsl(${(285 + R() * 40) % 360} ${18 + R() * 16}% ${l}%)`; g.fillRect(x + 2, y + 2, bw - 4, bh - 4);
      }
      const words = o.words || ['BAD', 'CHEM', 'LAB RATS', 'NaCl', 'BOOM', 'H2O', 'MELTDOWN', '!!'];
      for (let i = 0; i < 9; i++) sprayWord(g, words[i % words.length], fr(R, 0.05, 0.95) * W, fr(R, 0.08, 0.62) * Hh, Math.min(W, Hh) * fr(R, 0.06, 0.13), [pal.base, pal.hi, '#7dff3a', '#ff3cc8', '#3cc8ff'][i % 5], R, fr(R, -0.3, 0.2), 0.75);
      const v = g.createLinearGradient(0, Hh * 0.5, 0, Hh); v.addColorStop(0, '#0000'); v.addColorStop(1, '#05030ae0');
      g.fillStyle = v; g.fillRect(0, 0, W, Hh);
      vignette(g, W, Hh, 0.6);
    },
    // the lab in trouble: the stage, washed red, hazard tape across the top
    alarm(g, W, Hh, pal, R, o) {
      PAINTERS.stage(g, W, Hh, pal, R, o);
      g.fillStyle = '#ff1f1f30'; g.fillRect(0, 0, W, Hh);
      const y = Hh * 0.08, th = Math.min(W, Hh) * 0.035;
      g.save(); g.translate(0, y); g.rotate(-0.06); g.fillStyle = '#ffcf1f'; g.fillRect(-W * 0.1, 0, W * 1.3, th);
      g.fillStyle = '#111'; for (let x = -W * 0.1; x < W * 1.2; x += th * 2) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + th, 0); g.lineTo(x + th * 0.4, th); g.lineTo(x - th * 0.6, th); g.fill(); }
      g.restore();
    },
    // the paper the logo is sprayed on
    paper(g, W, Hh, pal, R) { g.fillStyle = '#f6f1ea'; g.fillRect(0, 0, W, Hh); splats(g, W, Hh, R, [pal.base + '40', pal.hi + '30'], 10, Math.min(W, Hh) * 0.08); },
    ink(g, W, Hh, pal, R) { g.fillStyle = pal.ink; g.fillRect(0, 0, W, Hh); splats(g, W, Hh, R, [pal.base, pal.deep], 14, Math.min(W, Hh) * 0.06); halftone(g, W, Hh, W / 2, Hh * 0.42, pal.base, 0.35); }
  };
  function gradientBg(g, W, Hh, pal) { const v = g.createLinearGradient(0, 0, 0, Hh); v.addColorStop(0, pal.deep); v.addColorStop(0.55, pal.base); v.addColorStop(1, pal.ink); g.fillStyle = v; g.fillRect(0, 0, W, Hh); }
  function vignette(g, W, Hh, k) { const v = g.createRadialGradient(W / 2, Hh * 0.45, Math.min(W, Hh) * 0.3, W / 2, Hh * 0.45, Math.hypot(W, Hh) * 0.62); v.addColorStop(0, '#0000'); v.addColorStop(1, `rgba(0,0,0,${k})`); g.fillStyle = v; g.fillRect(0, 0, W, Hh); }
  function halftone(g, W, Hh, fx, fy, col, k) {
    const step = Math.max(7, Math.min(W, Hh) / 70), Rr = Math.hypot(W, Hh) / 2; g.fillStyle = col; g.globalAlpha = k;
    for (let y = 0; y < Hh; y += step) for (let x = (Math.round(y / step) % 2) * step / 2; x < W; x += step) { const d = Math.hypot(x - fx, y - fy) / Rr, r = step * 0.5 * clamp((d - 0.35) * 1.6); if (r > 0.4) { g.beginPath(); g.arc(x, y, r, 0, PI * 2); g.fill(); } }
    g.globalAlpha = 1;
  }
  function blobPath(g, x, y, r, R, k = 0.25) {
    const n = 14, a0 = R() * 6.28, w = [...Array(n)].map(() => 1 + k * (R() * 2 - 1));
    g.beginPath(); for (let i = 0; i <= n; i++) { const a = a0 + i / n * 6.283, rr = r * w[i % n]; i ? g.lineTo(x + C(a) * rr, y + S(a) * rr) : g.moveTo(x + C(a) * rr, y + S(a) * rr); } g.closePath();
  }
  function splats(g, W, Hh, R, cols, n, size) {
    for (let i = 0; i < n; i++) {
      const x = R() * W, y = R() * Hh, r = size * fr(R, 0.3, 1.2); g.fillStyle = cols[i % cols.length];
      blobPath(g, x, y, r, R, 0.3); g.fill();
      for (let j = 0; j < 7; j++) { const a = R() * 6.28, d = r * fr(R, 1.2, 2.6), rr = r * fr(R, 0.06, 0.2); g.beginPath(); g.arc(x + C(a) * d, y + S(a) * d, rr, 0, 6.29); g.fill(); }
    }
  }
  // a graffiti word: the game's lettering (Drip, which keeps its own paint; the outline and colour show on Knewave's gap
  // characters), drips
  function sprayWord(g, txt, x, y, size, col, R, rot = 0, alpha = 1) {
    g.save(); g.globalAlpha = alpha; g.translate(x, y); g.rotate(rot);
    g.font = `${Math.round(size)}px 'Drip', 'Knewave', 'Barlow Condensed', system-ui, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.lineJoin = 'round'; g.lineWidth = size * 0.16; g.strokeStyle = '#0c0614'; g.strokeText(txt, 0, 0);
    g.fillStyle = col; g.fillText(txt, 0, 0);
    const w = g.measureText(txt).width;
    for (let i = 0; i < 3 + Math.floor(R() * 3); i++) { const dx = fr(R, -w / 2, w / 2), len = size * fr(R, 0.3, 1.1); g.fillRect(dx, size * 0.25, size * 0.07, len); g.beginPath(); g.arc(dx + size * 0.035, size * 0.25 + len, size * 0.07, 0, 6.29); g.fill(); }
    g.restore();
  }
  // the floor the robot stands on, square (sent to the GPU once): poured concrete, the card's colour in the cracks, hazard
  // stripes round a ring, old paint splats and a drain
  const GROUNDS = {
    concrete(g, N, pal, R, o) {
      g.fillStyle = o.base || '#3b3540'; g.fillRect(0, 0, N, N);
      for (let i = 0; i < 2600; i++) { const v = 40 + R() * 40; g.fillStyle = `rgba(${v},${v - 4},${v + 6},${fr(R, 0.05, 0.25)})`; g.fillRect(R() * N, R() * N, fr(R, 2, 9), fr(R, 2, 9)); }
      g.strokeStyle = '#1a161e'; g.lineWidth = 3;
      for (let i = 0; i < 9; i++) { g.beginPath(); let x = R() * N, y = R() * N; g.moveTo(x, y); for (let j = 0; j < 7; j++) { x += fr(R, -60, 60); y += fr(R, -60, 60); g.lineTo(x, y); } g.stroke(); }
      const c = N / 2;
      g.strokeStyle = pal.glow + '55'; g.lineWidth = N * 0.012; g.beginPath(); g.arc(c, c, N * 0.16, 0, 6.29); g.stroke();
      if (o.hazard !== false) {         // hazard stripes round a ring
        const r0 = N * 0.25, r1 = N * 0.28, n = 48;
        for (let i = 0; i < n; i++) { const a = i / n * 6.283, b = (i + 1) / n * 6.283; g.fillStyle = i % 2 ? '#ffcf1f' : '#141014'; g.beginPath(); g.arc(c, c, r1, a, b); g.arc(c, c, r0, b, a, true); g.fill(); }
      }
      splats(g, N, N, R, [pal.base + 'aa', '#7dff3a88', '#ff3cc888', pal.hi + '88'], o.splats || 12, N * 0.035);
      g.fillStyle = '#0a080c'; for (let i = 0; i < 6; i++) g.fillRect(c + N * 0.34, c - N * 0.08 + i * N * 0.03, N * 0.08, N * 0.012);   // a drain
      const v = g.createRadialGradient(c, c, N * 0.1, c, c, N * 0.5); v.addColorStop(0, '#0000'); v.addColorStop(1, '#000a'); g.fillStyle = v; g.fillRect(0, 0, N, N);
    },
    // the basement's floor: darker, wet, tagged
    street(g, N, pal, R, o) {
      GROUNDS.concrete(g, N, pal, R, Object.assign({base: '#26222c', hazard: false, splats: 22}, o));
      for (let i = 0; i < 5; i++) sprayWord(g, ['BAD', 'CHEM', 'X', '!!', 'LAB'][i], fr(R, 0.15, 0.85) * N, fr(R, 0.15, 0.85) * N, N * fr(R, 0.05, 0.09), ['#ff3cc8', '#7dff3a', pal.base, '#3cc8ff', '#fff'][i], R, R() * 6.28, 0.55);
    }
  };

  // ================================================================ particles: world points seen through the camera, in front of the
  // robot or behind it (by depth), plus flat ones on the screen. They run on the story clock, so a freeze holds them in the air.
  const SPRITES = new Map();
  function sprite(kind, col) {         // a soft puff or a paint blob in one colour, drawn once
    const key = kind + col; let c = SPRITES.get(key); if (c) return c;
    c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
    if (kind === 'puff') { const r = g.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, col); r.addColorStop(0.55, col.length === 7 ? col + '88' : col); r.addColorStop(1, col.length === 7 ? col + '00' : 'rgba(0,0,0,0)'); g.fillStyle = r; g.fillRect(0, 0, 64, 64); }
    else { const R = rng(hash(key)); g.fillStyle = col; blobPath(g, 32, 32, 24, R, 0.22); g.fill(); g.fillStyle = '#ffffff55'; g.beginPath(); g.ellipse(24, 22, 7, 4, -0.6, 0, 6.29); g.fill(); }
    SPRITES.set(key, c); return c;
  }
  const BOMBPIC = (() => { let c = null; return () => { if (c) return c; c = document.createElement('canvas'); c.width = c.height = 96; const g = c.getContext('2d');
    g.fillStyle = '#16121c'; g.beginPath(); g.arc(48, 54, 32, 0, 6.29); g.fill(); g.strokeStyle = '#000'; g.lineWidth = 4; g.stroke();
    g.fillStyle = '#ff3cc8'; g.beginPath(); g.arc(48, 54, 32, -0.4, 0.4); g.lineTo(48, 54); g.fill();
    g.fillStyle = '#ffffff55'; g.beginPath(); g.ellipse(36, 42, 10, 6, -0.6, 0, 6.29); g.fill();
    g.fillStyle = '#3a3440'; g.fillRect(40, 16, 16, 10); g.strokeStyle = '#c8a46a'; g.lineWidth = 3; g.beginPath(); g.moveTo(48, 16); g.quadraticCurveTo(54, 4, 64, 8); g.stroke(); return c; }; })();
  const FLASKPIC = (() => { let c = null; return () => { if (c) return c; c = document.createElement('canvas'); c.width = 64; c.height = 96; const g = c.getContext('2d');
    const body = () => { g.beginPath(); g.moveTo(24, 6); g.lineTo(40, 6); g.lineTo(40, 34); g.lineTo(58, 82); g.quadraticCurveTo(60, 90, 50, 90); g.lineTo(14, 90); g.quadraticCurveTo(4, 90, 6, 82); g.lineTo(24, 34); g.closePath(); };
    g.save(); body(); g.clip(); g.fillStyle = '#dff8ff40'; g.fillRect(0, 0, 64, 96); const lq = g.createLinearGradient(0, 50, 0, 90); lq.addColorStop(0, '#9dff5a'); lq.addColorStop(1, '#2fcf5f'); g.fillStyle = lq; g.fillRect(0, 52, 64, 44);
    g.fillStyle = '#ffffffaa'; for (const [x, y, r] of [[22, 70, 4], [36, 62, 3], [42, 78, 5], [28, 82, 2.5]]) { g.beginPath(); g.arc(x, y, r, 0, 6.29); g.fill(); } g.restore();
    body(); g.lineWidth = 4; g.strokeStyle = '#0c0614'; g.stroke(); g.fillStyle = '#0c0614'; g.fillRect(20, 2, 24, 7); g.fillStyle = '#ffffff99'; g.fillRect(28, 12, 4, 20); return c; }; })();

  // the punk's guitar (there is no guitar model: a painted one held between its hands, like the flask)
  const GUITARPIC = (() => { let c = null; return () => { if (c) return c; c = document.createElement('canvas'); c.width = 256; c.height = 110; const g = c.getContext('2d');
    g.lineJoin = 'round'; g.lineWidth = 5; g.strokeStyle = '#0c0614';
    g.fillStyle = '#3a2418'; g.beginPath(); g.rect(14, 47, 160, 13); g.fill(); g.stroke();                 // the neck
    g.fillStyle = '#d8d0c0'; for (let x = 30; x < 170; x += 14 + (170 - x) * 0.05) g.fillRect(x, 48, 2, 11);   // frets
    g.fillStyle = '#ff2fae'; g.beginPath(); g.moveTo(2, 36); g.lineTo(26, 44); g.lineTo(26, 63); g.lineTo(4, 74); g.lineTo(12, 54); g.closePath(); g.fill(); g.stroke();   // the headstock
    const body = () => { g.beginPath(); g.moveTo(150, 30); g.quadraticCurveTo(176, 22, 196, 34); g.lineTo(250, 6); g.quadraticCurveTo(236, 44, 252, 56); g.quadraticCurveTo(238, 70, 250, 104);
      g.lineTo(198, 78); g.quadraticCurveTo(176, 92, 150, 80); g.quadraticCurveTo(158, 55, 150, 30); g.closePath(); };
    body(); const gr = g.createLinearGradient(150, 0, 256, 110); gr.addColorStop(0, '#ff3cc8'); gr.addColorStop(1, '#a21bff'); g.fillStyle = gr; g.fill(); g.lineWidth = 6; g.stroke();
    g.fillStyle = '#7dff3a'; g.beginPath(); g.moveTo(208, 44); g.lineTo(226, 34); g.lineTo(218, 52); g.lineTo(232, 50); g.lineTo(204, 74); g.lineTo(212, 56); g.lineTo(198, 58); g.closePath(); g.fill(); g.lineWidth = 3; g.stroke();   // a bolt
    g.fillStyle = '#0c0614'; g.fillRect(170, 44, 10, 20); g.fillRect(188, 46, 6, 16);                    // pickups, the bridge
    g.strokeStyle = '#f0ecff'; g.lineWidth = 1; for (let i = 0; i < 4; i++) { g.beginPath(); g.moveTo(20, 50 + i * 2.6); g.lineTo(192, 50 + i * 2.6); g.stroke(); }
    g.fillStyle = '#ffffff55'; g.beginPath(); g.ellipse(170, 40, 12, 4, -0.3, 0, 6.29); g.fill(); return c; }; })();

  function particles() {
    const L = [], streams = [];
    const push = p => { if (L.length > 520) L.splice(0, 30); L.push(Object.assign({t: 0, life: 1, size: 3, size1: null, vx: 0, vy: 0, vz: 0, g: 0, drag: 0, rot: 0, vr: 0, a: 1}, p)); };
    function step(dt) {
      if (dt <= 0) return;
      for (const s of streams) if (s.left > 0) { s.acc += dt * s.rate; while (s.acc >= 1) { s.acc--; s.f(); } s.left -= dt; }
      for (let i = L.length - 1; i >= 0; i--) {
        const p = L[i]; p.t += dt; if (p.t >= p.life) { L.splice(i, 1); continue; }
        const dr = Math.exp(-p.drag * dt); p.vx *= dr; p.vy *= dr; p.vz = p.vz * dr - p.g * dt;
        p.x += p.vx * dt; p.y += p.vy * dt; p.z = (p.z || 0) + p.vz * dt; p.rot += p.vr * dt;
        if (p.bounce && !p.scr && p.z < p.r0) { p.z = p.r0; p.vz = Math.abs(p.vz) * p.bounce; if (p.onBounce) p.onBounce(p); }
        else if (!p.scr && p.z < 0 && p.floor !== false) { p.z = 0; p.vz = 0; p.vx *= 0.6; p.vy *= 0.6; }
      }
    }
    function draw(gb, gf, pr, W, Hh, depthR) {
      for (const p of L) {
        const k = p.t / p.life, a = p.a * (p.fadeIn ? clamp(p.t / p.fadeIn) : 1) * (1 - clamp((k - (p.hold || 0.6)) / (1 - (p.hold || 0.6))));
        if (a <= 0.01) continue;
        let x, y, sc, g;
        if (p.scr) { x = p.x * W; y = p.y * Hh; sc = Math.min(W, Hh) / 100; g = p.front ? gf : gb; }
        else { const q = pr([p.x, p.y, p.z]); if (!q) continue; [x, y] = q; sc = q[3]; g = p.layer === 'front' ? gf : p.layer === 'back' ? gb : q[2] > depthR + 4 ? gb : gf; }
        const sz = (p.size1 == null ? p.size : lerp(p.size, p.size1, E.out(k))) * sc;
        if (sz < 0.3 && p.k !== 'streak') continue;
        g.globalAlpha = a;
        switch (p.k) {
          case 'puff': case 'blob': { const c = sprite(p.k === 'puff' ? 'puff' : 'blob', p.col); g.globalCompositeOperation = p.add ? 'lighter' : 'source-over'; g.save(); g.translate(x, y); g.rotate(p.rot); g.drawImage(c, -sz, -sz, sz * 2, sz * 2); g.restore(); g.globalCompositeOperation = 'source-over'; break; }
          case 'spark': { const q2 = p.scr ? [x - p.vx * 0.03 * W, y - p.vy * 0.03 * Hh] : pr([p.x - p.vx * 0.035, p.y - p.vy * 0.035, p.z - p.vz * 0.035]); if (!q2) break; g.globalCompositeOperation = 'lighter'; g.strokeStyle = p.col; g.lineWidth = Math.max(1, sz); g.lineCap = 'round'; g.beginPath(); g.moveTo(q2[0], q2[1]); g.lineTo(x, y); g.stroke(); g.globalCompositeOperation = 'source-over'; break; }
          case 'drop': { const sp = Math.hypot(p.vx, p.vy, p.vz) * 0.012 + 1; g.fillStyle = p.col; g.save(); g.translate(x, y); g.rotate(p.scr ? Math.atan2(p.vy, p.vx) : Math.atan2(-p.vz, p.vx) ); g.beginPath(); g.ellipse(0, 0, sz * Math.min(3, sp), sz, 0, 0, 6.29); g.fill(); g.restore(); break; }
          case 'bubble': { g.strokeStyle = p.col; g.lineWidth = Math.max(1, sz * 0.18); g.beginPath(); g.arc(x, y, sz, 0, 6.29); g.stroke(); g.fillStyle = '#ffffffaa'; g.beginPath(); g.arc(x - sz * 0.35, y - sz * 0.35, sz * 0.22, 0, 6.29); g.fill(); break; }
          case 'flake': { g.fillStyle = p.col; g.save(); g.translate(x, y); g.rotate(p.rot); g.scale(C(p.rot * 1.7), 1); g.fillRect(-sz, -sz * 0.55, sz * 2, sz * 1.1); g.restore(); break; }
          case 'chunk': { g.fillStyle = p.col; g.save(); g.translate(x, y); g.rotate(p.rot); g.beginPath(); g.moveTo(-sz, -sz * 0.6); g.lineTo(sz * 0.8, -sz); g.lineTo(sz, sz * 0.7); g.lineTo(-sz * 0.5, sz); g.fill(); g.restore(); break; }
          case 'glint': { g.globalCompositeOperation = 'lighter'; g.fillStyle = p.col; const s2 = sz * (1 + 0.6 * S(k * PI)); g.save(); g.translate(x, y); g.rotate(p.rot); g.beginPath(); for (let i = 0; i < 8; i++) { const rr = i % 2 ? s2 * 0.18 : s2, an = i / 8 * 6.283; g.lineTo(C(an) * rr, S(an) * rr); } g.fill(); g.restore(); g.globalCompositeOperation = 'source-over'; break; }
          case 'ring': { const pts = []; for (let i = 0; i <= 20; i++) { const an = i / 20 * 6.283, rr = lerp(p.size, p.size1, E.out(k)); const q2 = pr([p.x + C(an) * rr, p.y + S(an) * rr, p.z || 0.3]); if (q2) pts.push(q2); } if (pts.length < 3) break; g.strokeStyle = p.col; g.lineWidth = Math.max(1.5, p.w * sc); g.beginPath(); pts.forEach((q2, i) => i ? g.lineTo(q2[0], q2[1]) : g.moveTo(q2[0], q2[1])); g.stroke(); break; }
          case 'streak': { const len = (p.len || 40) * sc, an = p.ang; g.save(); g.translate(x, y); g.rotate(an); const gr = g.createLinearGradient(-len, 0, 0, 0); gr.addColorStop(0, '#0000'); gr.addColorStop(1, p.col); g.fillStyle = gr; g.beginPath(); g.moveTo(-len, 0); g.lineTo(0, -p.w * sc); g.lineTo(len * 0.12, 0); g.lineTo(0, p.w * sc); g.fill(); g.restore(); break; }
          case 'drip': { g.fillStyle = p.col; const len = (p.y - p.y0) * Hh; g.fillRect(x - sz / 2, p.y0 * Hh, sz, len); g.beginPath(); g.arc(x, y, sz * 0.75, 0, 6.29); g.fill(); break; }
          case 'bomb': { const c = BOMBPIC(); g.save(); g.translate(x, y); g.rotate(p.rot); g.drawImage(c, -sz, -sz * 1.1, sz * 2, sz * 2); g.restore(); if (S(p.t * 40) > 0) { g.globalCompositeOperation = 'lighter'; g.fillStyle = '#ffd23f'; g.beginPath(); g.arc(x + sz * 0.33, y - sz * 0.95, sz * 0.18, 0, 6.29); g.fill(); g.globalCompositeOperation = 'source-over'; } break; }
          case 'flask': { const c = FLASKPIC(); g.save(); g.translate(x, y); g.rotate(p.rot); g.drawImage(c, -sz * 0.66, -sz, sz * 1.33, sz * 2); g.restore(); break; }
        }
      }
      g = null;
      gb.globalAlpha = 1; gf.globalAlpha = 1;
    }
    // the particles from index i on, moved dt s ahead on their own (an effect fired into a freeze: already flung out)
    function advance(i, dt) {
      const keep = L.slice(0, i), rest = L.slice(i); L.length = 0; L.push(...rest);
      const ss = streams.splice(0); for (let k = 0; k < 6; k++) step(dt / 6); streams.push(...ss);
      L.unshift(...keep);
    }
    return {L, streams, push, step, draw, advance, clear() { L.length = 0; streams.length = 0; }};
  }

  // the effects: each throws particles (o.at: a part of the robot or a point; o.scr: flat on the screen)
  const FX = {
    dust(P, o, ctx) { const p = ctx.at(o.at || 'feet'), R = ctx.R; for (let i = 0; i < (o.n || 6); i++) { const a = R() * 6.28, v = fr(R, 6, 18); P.push({k: 'puff', x: p[0], y: p[1], z: 0.5, vx: C(a) * v, vy: S(a) * v, vz: fr(R, 1, 4), drag: 3, life: fr(R, 0.4, 0.8), size: fr(R, 1.8, 3), size1: fr(R, 5, 8), col: o.col || '#cbbba8', a: 0.55}); } },
    sparks(P, o, ctx) { const p = ctx.at(o.at || 'chest'), R = ctx.R; for (let i = 0; i < (o.n || 14); i++) { const a = R() * 6.28, b = fr(R, -0.4, 1.2), v = fr(R, 40, 110) * (o.v || 1); P.push({k: 'spark', x: p[0], y: p[1], z: p[2], vx: C(a) * C(b) * v, vy: S(a) * C(b) * v, vz: S(b) * v, g: 90, drag: 1.5, life: fr(R, 0.3, 0.7), size: fr(R, 0.25, 0.5), col: o.col || '#ffe08a', layer: o.layer}); } },
    glint(P, o, ctx) { const p = ctx.at(o.at || 'visor'); P.push({k: 'glint', x: p[0] - 3, y: p[1] - 3, z: p[2] + 4, life: 0.55, size: o.size || 5, col: '#ffffff', rot: 0.2, vr: 1.5, layer: 'front', hold: 0.4}); },
    // a ring of light across the floor
    ring(P, o, ctx) { const p = ctx.at(o.at || 'root'); P.push({k: 'ring', x: p[0], y: p[1], z: 0.3, life: o.life || 0.6, size: o.r0 || 6, size1: o.r1 || 60, w: o.w || 1.2, col: o.col || '#ffffffcc', layer: 'back', floor: false}); },
    // paint flung out radially from the robot (the hit, the punk's landing)
    splatter(P, o, ctx) {
      const p = ctx.at(o.at || 'chest'), R = ctx.R, cols = o.cols || [ctx.pal.base, ctx.pal.hi, '#ffffff', '#7dff3a', '#ff3cc8'];
      for (let i = 0; i < (o.n || 24); i++) { const a = R() * 6.28, b = fr(R, -0.5, 1.0), v = fr(R, 110, 230) * (o.v || 1); P.push({k: i % 3 ? 'drop' : 'blob', x: p[0], y: p[1] + 4, z: p[2], vx: C(a) * C(b) * v, vy: S(a) * C(b) * v * 0.5 + 30, vz: S(b) * v, g: 120, drag: 1.6, life: fr(R, 0.7, 1.2), size: fr(R, 0.45, 1.15), col: cols[i % cols.length], rot: R() * 6, vr: fr(R, -6, 6), layer: i % 4 ? 'back' : null}); }
    },
    // the experiment going off behind: a towering column of foam in toxic colours, drops raining out, a ring across the floor
    eruption(P, o, ctx) {
      const p = ctx.at(o.at || [0, 80, 0]), R = ctx.R, cols = o.cols || ['#7dff3a', '#c6ff5a', '#ff3cc8', ctx.pal.hi, '#3cc8ff', '#ffffff'];
      for (let i = 0; i < 46; i++) { const a = R() * 6.28, v = fr(R, 4, 26), up = fr(R, 40, 170); P.push({k: 'puff', x: p[0] + C(a) * 4, y: p[1] + S(a) * 4, z: fr(R, 0, 10), vx: C(a) * v, vy: S(a) * v, vz: up, g: 55, drag: 1.4, life: fr(R, 1.6, 3.2), size: fr(R, 6, 11), size1: fr(R, 16, 30), col: cols[i % cols.length], a: 0.95, hold: 0.7}); }
      for (let i = 0; i < 36; i++) { const a = R() * 6.28, b = fr(R, 0.4, 1.3), v = fr(R, 60, 150); P.push({k: i % 2 ? 'drop' : 'blob', x: p[0], y: p[1], z: 20, vx: C(a) * C(b) * v, vy: S(a) * C(b) * v, vz: S(b) * v, g: 110, drag: 0.6, life: fr(R, 1.2, 2.2), size: fr(R, 1.2, 3), col: cols[i % cols.length], rot: R() * 6, vr: fr(R, -5, 5), hold: 0.8}); }
      P.push({k: 'ring', x: p[0], y: p[1], z: 0.3, life: 0.8, size: 10, size1: 150, w: 2.2, col: '#c6ff5acc', floor: false});
    },
    // something blowing up: a fireball, smoke after it, chunks and sparks
    explosion(P, o, ctx) {
      const p = ctx.at(o.at || [0, 100, 0]), R = ctx.R, k = o.big || 1;
      for (let i = 0; i < 16 * k; i++) { const a = R() * 6.28, b = fr(R, 0, 1.3), v = fr(R, 20, 70) * k; P.push({k: 'puff', x: p[0], y: p[1], z: p[2] + 8, vx: C(a) * C(b) * v, vy: S(a) * C(b) * v, vz: S(b) * v, drag: 2.5, life: fr(R, 0.4, 0.8), size: 6 * k, size1: fr(R, 14, 24) * k, col: ['#fff3c0', '#ffd23f', '#ff8a1a', '#ff3b1a'][i % 4], add: true}); }
      for (let i = 0; i < 12 * k; i++) { const a = R() * 6.28, v = fr(R, 8, 26) * k; P.push({k: 'puff', x: p[0], y: p[1], z: p[2] + 14, vx: C(a) * v, vy: S(a) * v, vz: fr(R, 20, 45), drag: 1.2, life: fr(R, 1.4, 2.4), size: 8 * k, size1: fr(R, 22, 36) * k, col: ['#6b6170', '#857a88', '#4f4756'][i % 3], a: 0.42, fadeIn: 0.35}); }
      for (let i = 0; i < 12 * k; i++) { const a = R() * 6.28, b = fr(R, 0.2, 1.3), v = fr(R, 50, 120) * k; P.push({k: 'chunk', x: p[0], y: p[1], z: p[2] + 6, vx: C(a) * C(b) * v, vy: S(a) * C(b) * v, vz: S(b) * v, g: 140, drag: 0.4, life: fr(R, 0.9, 1.5), size: fr(R, 0.8, 2) * k, col: '#1c1820', rot: R() * 6, vr: fr(R, -9, 9)}); }
      FX.sparks(P, {at: p, n: 18 * k, v: 1.4 * k, col: '#ffd08a'}, ctx);
      P.push({k: 'ring', x: p[0], y: p[1], z: 0.3, life: 0.6, size: 8, size1: 90 * k, w: 2, col: '#ffb45acc', floor: false});
    },
    // fire burning for a while at a point (a stream)
    fire(P, o, ctx) {
      const p = ctx.at(o.at || [40, 110, 0]), R = ctx.R;
      P.streams.push({rate: o.rate || 22, left: o.dur || 4, acc: 0, f: () => { const a = R() * 6.28; P.push({k: 'puff', x: p[0] + C(a) * fr(R, 0, 9), y: p[1] + S(a) * fr(R, 0, 6), z: fr(R, 0, 4), vx: fr(R, -4, 4), vy: fr(R, -2, 2), vz: fr(R, 18, 40), drag: 1, life: fr(R, 0.5, 1.0), size: fr(R, 4, 7), size1: 1.5, col: ['#ffd23f', '#ff8a1a', '#ff3b1a'][Math.floor(R() * 3)], add: true});
        if (R() < 0.35) P.push({k: 'puff', x: p[0], y: p[1], z: 18, vx: fr(R, -5, 5), vy: fr(R, -3, 3), vz: fr(R, 14, 26), drag: 0.8, life: fr(R, 1.4, 2.4), size: 7, size1: 20, col: '#6b6170', a: 0.35, fadeIn: 0.3}); }});
    },
    // bubbles rising from a part (the flask)
    bubbles(P, o, ctx) {
      const R = ctx.R;
      P.streams.push({rate: o.rate || 14, left: o.dur || 1, acc: 0, f: () => { const p = ctx.at(o.at || 'handR'); P.push({k: 'bubble', x: p[0] + fr(R, -1.5, 1.5), y: p[1] + fr(R, -1.5, 1.5), z: p[2] + 5, vx: fr(R, -3, 3), vy: fr(R, -3, 3), vz: fr(R, 10, 22), drag: 1, life: fr(R, 0.5, 1), size: fr(R, 0.5, 1.2), col: o.col || '#c6ff5a', layer: 'front'}); }});
    },
    // paint flecks raining down round the robot
    confetti(P, o, ctx) {
      const R = ctx.R, J = ctx.J, cols = o.cols || [ctx.pal.base, ctx.pal.hi, '#7dff3a', '#ff3cc8', '#3cc8ff', '#ffd23f', '#ffffff'];
      for (let i = 0; i < (o.n || 40); i++) P.push({k: 'flake', x: J.root[0] + fr(R, -45, 45), y: J.root[1] + fr(R, -40, 50), z: fr(R, 62, 120), vx: fr(R, -6, 6), vy: fr(R, -6, 6), vz: fr(R, -12, -2), g: 14, drag: 1.3, life: fr(R, 2.6, 4.2), size: fr(R, 0.7, 1.3), col: cols[i % cols.length], rot: R() * 6, vr: fr(R, -7, 7), hold: 0.85});
    },
    // paint streaks across the backdrop (the camera rushing): flat, behind the robot
    streaks(P, o, ctx) {
      const R = ctx.R, an = o.ang == null ? -0.35 : o.ang, cols = o.cols || [ctx.pal.base, ctx.pal.hi, '#ffffff'];
      for (let i = 0; i < (o.n || 8); i++) { const v = fr(R, 220, 360), y = fr(R, 0.05, 0.95), x = fr(R, -0.3, 0.6); P.push({k: 'streak', scr: true, x, y, vx: C(an) * v / 100, vy: S(an) * v / 100, life: fr(R, 0.35, 0.6), len: fr(R, 40, 90), w: fr(R, 0.6, 1.6), ang: an, col: cols[i % cols.length], a: 0.85, front: !!o.front}); }
    },
    // paint running down the screen (the punk's hold)
    drips(P, o, ctx) {
      const R = ctx.R, cols = o.cols || [ctx.pal.base, '#7dff3a', '#ff3cc8'];
      for (let i = 0; i < (o.n || 7); i++) { const y0 = -0.02; P.push({k: 'drip', scr: true, front: true, x: fr(R, 0.03, 0.97), y: y0, y0, vy: fr(R, 0.03, 0.09), life: fr(R, 3, 5), size: fr(R, 1, 2.2), col: cols[i % cols.length], a: 0.9, hold: 0.85}); }
    },
    // a graffiti tag sprayed onto the backdrop's own picture (it stays there)
    tag(P, o, ctx) {
      const cv = ctx.layer(o.layer || ctx.cur()); if (!cv) return;
      const g = cv.getContext('2d'), R = ctx.R, W = cv.width, Hh = cv.height, x = (o.x == null ? fr(R, 0.15, 0.85) : o.x) * W, y = (o.y == null ? fr(R, 0.12, 0.5) : o.y) * Hh;
      const col = o.col || [ctx.pal.base, '#7dff3a', '#ff3cc8', '#3cc8ff', '#ffd23f'][Math.floor(R() * 5)];
      g.fillStyle = col; g.globalAlpha = 0.9; blobPath(g, x, y, Math.min(W, Hh) * 0.07, R, 0.35); g.fill();
      for (let j = 0; j < 12; j++) { const a = R() * 6.28, d = Math.min(W, Hh) * fr(R, 0.08, 0.16); g.beginPath(); g.arc(x + C(a) * d, y + S(a) * d, fr(R, 2, 6), 0, 6.29); g.fill(); }
      g.globalAlpha = 1;
      if (o.word) sprayWord(g, o.word, x, y, Math.min(W, Hh) * (o.size || 0.11), o.wcol || '#ffffff', R, fr(R, -0.25, 0.15));
    },
    // a bouncy bomb bouncing across behind the robot, from o.from to o.to (points), a bounce at each landing
    bomb(P, o, ctx) {
      const a = o.from || [-90, 120, 30], b = o.to || [110, 90, 0], T = o.dur || 1.6;
      P.push({k: 'bomb', x: a[0], y: a[1], z: a[2], vx: (b[0] - a[0]) / T, vy: (b[1] - a[1]) / T, vz: 20, g: 160, life: T, size: o.size || 7, r0: 6, bounce: 0.78, vr: 4, layer: 'back', hold: 0.9, onBounce: () => ctx.sfx('boing', {v: 0.7})});
    },
    // the flask thrown over its shoulder: spinning off from the hand to o.to
    toss(P, o, ctx) {
      const a = ctx.at(o.at || 'handR'), b = o.to || [10, 85, 0], T = o.dur || 0.5, g = 260;
      P.push({k: 'flask', x: a[0], y: a[1], z: a[2] + 3, vx: (b[0] - a[0]) / T, vy: (b[1] - a[1]) / T, vz: (b[2] - a[2]) / T + g * T / 2, g, life: T, size: o.size || 5, vr: 14, layer: 'auto', floor: false, hold: 0.95});
    }
  };

  // ================================================================ sound: each a function playing it now (o: its options)
  // Placeholders made in code until recorded ones replace them (sound(name, f), or REC: a recording the game already has).
  // SOUNDS_TO_MAKE.md, section 7, says what each should be.
  let AUD = null;                      // the sound playing for the film on screen: {ac, out, nodes}
  const syn = {
    t: at => AUD.ac.currentTime + (at || 0),
    keep(n) { if (AUD) AUD.nodes.push(n); return n; },
    tone(type, f0, f1, dur, vol, at = 0, pan = 0) {
      const ac = AUD.ac, t = syn.t(at), o = ac.createOscillator(), g = ac.createGain();
      o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.01); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      o.connect(g); syn.out(g, pan); o.start(t); o.stop(t + dur + 0.05); syn.keep(o);
    },
    noise(dur, vol, f0, f1, type = 'bandpass', q = 1, at = 0, attack = 0.01, pan = 0) {
      const ac = AUD.ac, t = syn.t(at), s = ac.createBufferSource(), bq = ac.createBiquadFilter(), g = ac.createGain();
      s.buffer = AUD.noise; s.loop = true; bq.type = type; bq.Q.value = q; bq.frequency.setValueAtTime(f0, t); bq.frequency.exponentialRampToValueAtTime(Math.max(30, f1), t + dur);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + Math.max(0.005, attack)); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      s.connect(bq); bq.connect(g); syn.out(g, pan); s.start(t); s.stop(t + dur + 0.05); syn.keep(s);
    },
    // a distorted chord (power chords, stabs): sawtooths through a soft clipper and a closing filter
    stab(freqs, dur, vol, at = 0, cut = 2400, drive = 3) {
      const ac = AUD.ac, t = syn.t(at), sh = ac.createWaveShaper(), lp = ac.createBiquadFilter(), g = ac.createGain(), n = 512, curve = new Float32Array(n);
      for (let i = 0; i < n; i++) { const x = i / (n - 1) * 2 - 1; curve[i] = Math.tanh(x * drive); }
      sh.curve = curve; lp.type = 'lowpass'; lp.frequency.setValueAtTime(cut, t); lp.frequency.exponentialRampToValueAtTime(Math.max(200, cut * 0.25), t + dur);
      g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      sh.connect(lp); lp.connect(g); syn.out(g);
      for (const f of freqs) for (const d of [-6, 6]) { const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = f; o.detune.value = d; o.connect(sh); o.start(t); o.stop(t + dur + 0.05); syn.keep(o); }
    },
    out(node, pan) { const ac = AUD.ac; if (pan && ac.createStereoPanner) { const p = ac.createStereoPanner(); p.pan.value = pan; node.connect(p); p.connect(AUD.out); } else node.connect(AUD.out); },
    rec(k, rate = 1) { const h = HOST(); return !!(h && h.smp && h.smp(k, rate)); }
  };
  const NOTE = n => 440 * Math.pow(2, (n - 69) / 12);
  const SOUNDS = {
    reveal: () => { syn.noise(0.5, 0.18, 400, 7000, 'bandpass', 0.8, -0.2, 0.45); syn.tone('sine', 110, 38, 0.7, 0.55); syn.noise(0.4, 0.22, 5200, 2600, 'highpass', 0.7); },   // a rush up, a deep hit, a hiss of spray
    whoosh: o => { const L = o.len || 0.35; syn.noise(L + 0.15, 0.28, o.up ? 500 : 3800, o.up ? 5200 : 420, 'bandpass', 1.1, 0, L * 0.7, o.pan || 0); syn.tone('sawtooth', 130, 55, L, 0.035); },
    impact: o => { if (!syn.rec(o.rec || 'lhit', o.rate || 0.82)) { syn.tone('sine', 120, 32, 0.6, 0.7); syn.noise(0.4, 0.5, 2600, 120, 'lowpass', 0.8); } syn.tone('square', 1800, 260, 0.05, 0.06); syn.noise(0.2, 0.3, 9000, 3000, 'highpass', 0.7); },
    bass: () => { syn.tone('sine', 72, 30, 1.1, 0.6); syn.tone('triangle', 144, 60, 0.5, 0.18); },
    step: o => { syn.tone('sine', 150 + (o.i % 2) * 18, 62, 0.09, 0.32); syn.noise(0.05, 0.12, 1800, 600, 'bandpass', 1.2); },
    // the victory sting, electronic, each in its own style: hero (rising, major), rock (power chords), lab (bubbly arps), chill (lazy sevenths)
    stinger: o => {
      const st = o.style || 'hero';
      if (st === 'rock') { [[40, 47, 52], [43, 50, 55], [45, 52, 57]].forEach((c, i) => syn.stab(c.map(NOTE), i === 2 ? 1.2 : 0.22, 0.14, i * 0.16, 2600, 4)); syn.noise(1.2, 0.18, 7000, 3000, 'highpass', 0.6, 0.32); return; }
      if (st === 'chill') { [57, 60, 64, 67, 71].forEach((n, i) => syn.tone('triangle', NOTE(n), NOTE(n), 1.1, 0.07, i * 0.05)); syn.tone('sine', NOTE(45), NOTE(45), 1.2, 0.2); return; }
      const root = st === 'lab' ? 62 : 60, seq = st === 'lab' ? [0, 7, 12, 16, 19, 24, 28, 31] : [0, 4, 7, 12, 16, 19, 24];
      syn.stab([NOTE(root - 12), NOTE(root - 5), NOTE(root)], 0.9, 0.09, 0, 3800, 1.6);
      seq.forEach((n, i) => syn.tone(st === 'lab' ? 'square' : 'triangle', NOTE(root + n), NOTE(root + n), 0.22, st === 'lab' ? 0.035 : 0.07, 0.05 + i * 0.055));
      syn.tone('sine', NOTE(root + 24), NOTE(root + 24) * 1.01, 0.9, 0.05, 0.45);
    },
    pose: o => { syn.noise(1.4, 0.2, 9000, 4000, 'highpass', 0.5); const r = o.style === 'rock' ? 52 : o.style === 'chill' ? 57 : 60; [0, 4, 7, 12].forEach((n, i) => syn.tone('triangle', NOTE(r + n), NOTE(r + n), 0.8, 0.05, i * 0.012)); syn.tone('sine', 90, 45, 0.5, 0.35); },
    glint: () => { syn.tone('sine', 2637, 2637, 0.35, 0.06); syn.tone('sine', 3951, 3951, 0.25, 0.04, 0.05); },
    ding: () => { syn.tone('sine', 1760, 1760, 0.9, 0.1); syn.tone('sine', 2637, 2637, 0.6, 0.05); },
    slam: () => { const h = HOST(); if (h) h.sfx('pxSlam'); },
    spray: o => { const L = o.len || 0.3; syn.tone('square', 900, 900, 0.03, 0.03); syn.tone('square', 1200, 1200, 0.03, 0.03, 0.06); syn.noise(L, 0.2, 4200, 5600, 'bandpass', 0.9, 0.1, 0.04); },
    scratch: () => { syn.tone('sawtooth', 300, 1400, 0.12, 0.08); syn.tone('sawtooth', 1400, 200, 0.16, 0.08, 0.12); syn.noise(0.3, 0.2, 2500, 900, 'bandpass', 2); },
    chord: o => { const prog = [[40, 47, 52], [40, 47, 52], [43, 50, 55], [38, 45, 50]]; syn.stab(prog[(o.i || 0) % 4].map(NOTE), 0.24, 0.07 * (o.v || 1), 0, 2200, 4); },
    kick: o => { syn.tone('sine', 150, 42, 0.22, 0.6 * (o.v || 1)); syn.tone('square', 900, 200, 0.015, 0.05); },
    snare: o => { syn.noise(0.16, 0.3 * (o.v || 1), 1800, 900, 'bandpass', 0.7); syn.tone('triangle', 220, 160, 0.08, 0.12); },
    hat: o => syn.noise(0.04, 0.09 * (o.v || 1), 9000, 8000, 'highpass', 0.6),
    crash: () => syn.noise(1.6, 0.22, 8000, 3500, 'highpass', 0.5),
    boom: o => { if (!syn.rec('bboom', 0.95 + Math.random() * 0.1)) { syn.tone('sine', 90, 28, 1, 0.7); syn.noise(0.8, 0.5, 1800, 80, 'lowpass', 0.7); } if ((o.big || 1) > 1) syn.tone('sine', 60, 25, 1.4, 0.5); },
    fizz: o => { for (let i = 0; i < (o.n || 14); i++) syn.tone('sine', 500 + Math.random() * 1200, 900 + Math.random() * 1600, 0.05, 0.03, i * 0.05); },
    glass: () => { [2200, 3310, 5120].forEach((f, i) => syn.tone('sine', f, f, 0.25 - i * 0.05, 0.05)); },
    boing: o => { const h = HOST(); if (h && h.sfx) h.sfx('boing'); else syn.tone('sine', 180, 520, 0.25, 0.1 * (o.v || 1)); },
    uhoh: () => { if (!syn.rec('bl4', 1)) { syn.tone('triangle', 520, 520, 0.16, 0.08); syn.tone('triangle', 390, 390, 0.22, 0.08, 0.18); } },
    whistle: () => [[76, 0, 0.2], [79, 0.22, 0.18], [83, 0.42, 0.5]].forEach(([n, at, d]) => syn.tone('sine', NOTE(n), NOTE(n) * 1.005, d, 0.05, at)),
    alarm: o => { for (let i = 0; i < (o.n || 4); i++) syn.tone('square', 660, 880, 0.3, 0.025, i * 0.5); },
    slide: o => o.down ? syn.tone('sine', 1400, 300, 0.5, 0.07) : syn.tone('sine', 300, 1400, 0.5, 0.07),
    yawn: () => { syn.tone('sawtooth', 320, 180, 0.8, 0.03); syn.noise(0.8, 0.05, 900, 500, 'bandpass', 3); },
    riser: o => syn.noise(o.len || 0.8, 0.2, 300, 6000, 'bandpass', 1, 0, (o.len || 0.8) * 0.9),
    rumble: () => syn.noise(1.2, 0.3, 300, 60, 'lowpass', 0.7, 0, 0.2),
    next: () => { const h = HOST(); if (h) h.sfx('notch'); }
  };
  const ears = [];
  function cue(name, o = {}) {
    for (const f of ears) try { f(name, o); } catch (e) {}
    if (o.quiet || !AUD) return;
    const f = SOUNDS[name]; if (!f) return;
    try { f(o); } catch (e) { console.warn(e); }
  }
  function audioOn() {
    const h = HOST(); let a = null;
    try { a = h && h.audio ? h.audio() : null; } catch (e) {}
    AUD = a && a.ac ? {ac: a.ac, out: a.out, noise: a.noise, nodes: []} : null;
  }
  function audioOff() { if (!AUD) return; const t = AUD.ac.currentTime; for (const n of AUD.nodes) try { n.stop(t + 0.02); } catch (e) {} AUD = null; }

  // ================================================================ the cosmetics: which you have, which you wear
  const owner = () => window.LFCosmetics && LFCosmetics.register ? LFCosmetics : null;
  function cosmetic(d) {               // each cinematic is a cosmetic item too ('victory:<id>'), kept with the lab's (js/core/cosmetics.js)
    const K = owner(); if (!K) return;
    try { K.register({id: 'victory:' + d.id, part: 'victory', ref: d.id, name: d.name, desc: d.desc || '', rarity: d.rarity, unlock: d.unlock, price: d.price || null}); } catch (e) {}
  }
  const pro = () => (window.LFProgress && LFProgress.pro) || null;
  const level = () => { try { return LFLevel.of((pro() || {}).xp || 0).level; } catch (e) { return 1; } };
  function lock(id) {                  // why you can't wear it yet: null if you can
    const d = get(id); if (!d) return 'unknown';
    const u = d.unlock || {};
    if (u.starter) return null;
    const K = owner(); if (K && K.owned('victory:' + id)) return null;
    if (u.level && level() >= u.level) return null;
    return u.level ? 'level' : u.price ? 'shop' : 'locked';
  }
  const owned = id => has(id) && !lock(id);
  function grant(id, how = 'gift') { const K = owner(); return !!(K && has(id) && K.grant('victory:' + id, how)); }
  function worn() {                    // the ones you wear ('' or none saved: the first one you have)
    const L = ((pro() || {}).look || {}).wins;
    const ids = (Array.isArray(L) ? L : []).filter(owned);
    if (ids.length) return ids;
    const first = list().find(d => owned(d.id));
    return first ? [first.id] : [];
  }
  function wear(ids) {
    const p = pro(); if (!p) return false;
    const L = [...new Set((ids || []).filter(owned))].slice(0, 12);
    if (!L.length) return false;
    try {
      if (window.LFProgress && LFProgress.host) LFProgress.setLook('wins', L);
      else { p.look = Object.assign({}, p.look, {wins: L}); if (window.LFSave && LFSave.persist) LFSave.persist(); }
    } catch (e) { console.warn(e); }
    return true;
  }
  let nextPick = null;
  const roll = () => { const L = worn(); nextPick = L.length ? L[Math.floor(Math.random() * L.length)] : (list()[0] || {}).id || null; return nextPick; };   // the one your next win plays (sent online, so they see it too)
  function forWinner(who = {}) {
    if (who.vic && has(who.vic)) return who.vic;
    if (who.you) { const id = nextPick && worn().includes(nextPick) ? nextPick : roll(); nextPick = null; return id; }
    const L = list(); return L.length ? L[hash(who.name || '') % L.length].id : null;
  }

  // ================================================================ playing one
  const can = () => !!(AV() && window.WebGLRenderingContext && REG.size);
  function palOf(card) {
    const c = window.LFCards ? LFCards.get(card) : null, pal = Object.assign({base: '#ff7a1a', deep: '#2a0a02', hi: '#ffd9a0', ink: '#140301', glow: '#ffb02e', rim: [1, 0.55, 0.2]}, c ? c.pal : {});
    const rgb = h => { const A = AV(); return (A && A.rgb(h)) || [1, 1, 1]; };
    const g = rgb(pal.glow);
    return Object.assign(pal, {card: pal.rim, gold: [0.85, 0.66, 0.28], white: [1.3, 1.3, 1.3], cardHot: g.map(v => v * 1.3), pool: [...g, 0.34], cardPool: [...g, 0.5], none: [0, 0, 0], red: [1.4, 0.15, 0.1], toxic: [0.5, 1.4, 0.2]});
  }
  function play(o = {}) {
    const A = AV(), U = UI();
    const d = get(o.id) || list()[0];
    if (!A || !d || !U) return null;
    const B = build(d), who = o.who || {}, pal = palOf(who.card || 'concrete'), R = rng(hash(d.id + (who.name || '')));
    const name = who.name || 'Winner';
    const el = U.el(`<div class="ov cine" id="cine" role="dialog" aria-modal="true" aria-label="${esc(name)} wins">
      <div class="cn-stage">
        <div class="cn-bg" aria-hidden="true">${Object.keys(d.layers).map(k => `<canvas data-l="${k}"></canvas>`).join('')}</div>
        <div class="cn-dim" aria-hidden="true"></div>
        <canvas class="cn-back" aria-hidden="true"></canvas>
        <canvas class="cn-3d" aria-hidden="true"></canvas>
        <canvas class="cn-front" aria-hidden="true"></canvas>
        <div class="cn-wash" aria-hidden="true"></div>
        <div class="cn-tone" aria-hidden="true"></div><div class="cn-frame" aria-hidden="true"></div>
        <div class="cn-who" style="--c-base:${pal.base};--c-hi:${pal.hi};--c-deep:${pal.deep}"><span class="cn-word" aria-hidden="true"></span>${window.LFPresent ? LFPresent.nameTag(name) : `<b class="px-name"><span>${esc(name)}</span></b>`}</div>
        <div class="cn-flash" aria-hidden="true"></div>
      </div>
      <div class="cn-card on" aria-hidden="true"><i class="cn-splat"></i>${LOGO.chem ? `<span class="cn-logo"><img alt="" src="${LOGO.bad}"><img alt="" src="${LOGO.chem}"></span>` : '<b class="cn-logo sp">BAD CHEMISTRY</b>'}</div>
      <button type="button" class="cn-skip" data-act="skip" aria-label="Skip">SKIP</button>
      <button type="button" class="pbtn orange cn-next" data-act="next">NEXT</button>
    </div>`);
    const $ = s => el.querySelector(s);
    const stageEl = $('.cn-stage'), bgs = {}, flashEl = $('.cn-flash'), dimEl = $('.cn-dim'), washEl = $('.cn-wash');
    for (const c of el.querySelectorAll('.cn-bg canvas')) bgs[c.dataset.l] = c;
    const cvB = $('.cn-back'), cvF = $('.cn-front'), gB = cvB.getContext('2d'), gF = cvF.getContext('2d');
    const PT = particles();
    const wordEl = $('.cn-word');
    const paintWord = () => {
      if (!d.word) return;
      try {
        if (!window.LFSpray || !LFSpray.paint) throw 0;
        const c = LFSpray.paint(d.word, {size: 44, fill: ['#ffffff', pal.hi], splat: pal.base, drips: 2, seed: hash(d.id)});
        c.style.width = c.cssW + 'px'; c.style.height = c.cssH + 'px'; c.style.margin = `${-(c.cy - 28).toFixed(0)}px 0 ${-(c.cssH - c.cy - 30).toFixed(0)}px ${-(c.cssW * 0.12).toFixed(0)}px`;
        wordEl.textContent = ''; wordEl.appendChild(c); wordEl.classList.add('painted');
      } catch (e) { wordEl.textContent = d.word; }
    };
    if (window.LFSpray && LFSpray.ready) LFSpray.ready.then(paintWord); else paintWord();
    let st = null, raf = 0, t = 0, last = 0, on = true, ready = false, phase = 'prep', iCue = 0, done = false, ground = null, SJ = null, curBg = d.start || 'stage', bgFrom = null, bgAt = -9, bgHow = 'cut', lastSt = 0, holdAt = 0;
    const still = reduced(), washes = JSON.stringify([B.T.light, B.T.pulse]).includes('"wash"'); let drawn = true;
    if (!washes) washEl.classList.add('off');
    document.body.appendChild(el); live++;
    if (!o.over) U.cover(el);          // (it hides everything from its first frame)
    if (window.LFPresent && LFPresent.letters) LFPresent.letters(el);   // the name as a picture, painted before the film starts
    if (o.over) el.classList.add('cn-over');
    audioOn();
    // every keyed moment that fires once (ui, sfx, fx, bg), in order
    const CUES = [];
    for (const [t0, what, x] of B.T.ui) CUES.push({at: t0, f: q => uiCue(what, x, q)});
    for (const [t0, s, x] of B.T.sfx) CUES.push({at: t0, f: q => cue(s, Object.assign({}, x || {}, {quiet: q}))});
    for (const [t0, k, x] of B.T.fx) CUES.push({at: t0, fx: true, f: q => { if (!q || k === 'tag') fire(k, x || {}); }});
    for (const [t0, l, how] of B.T.bg) CUES.push({at: t0, f: () => { bgFrom = curBg; curBg = l; bgAt = t0; bgHow = how || 'cut'; }});
    CUES.sort((a, b) => a.at - b.at);
    const J0 = () => SJ || A.joints(poseAt(B, t));
    const ctx = {R, pal, get J() { return J0(); }, at: a => anchor(a, J0()), layer: k => bgs[k], cur: () => curBg, sfx: (n, x) => cue(n, x)};
    function fire(k, x) { const f = FX[k], n0 = PT.L.length; if (still && k !== 'tag') return; if (f) try { f(PT, x, ctx); if (x.pre) PT.advance(n0, x.pre); } catch (e) { console.warn(e); } }
    function uiCue(what, x, q) {
      const cls = {name: 'cn-name-on', word: 'cn-word-on', frame: 'cn-frame-on', next: 'cn-next-on', card: 'cn-card-on'}[what];
      if (cls) el.classList.add(cls);
      if (what === 'unframe') el.classList.remove('cn-frame-on');
      if (what === 'cardOut') $('.cn-card').classList.remove('on');
      if (what === 'next' && !q) cue('next', {});
    }
    // the still layers, painted once: each backdrop (a little bigger than the screen: it moves with the camera), the floor
    function paintAll() {
      const k = Math.min(devicePixelRatio || 1, 1.5), W = Math.round((el.clientWidth || innerWidth) * k * 1.36), Hh = Math.round((el.clientHeight || innerHeight) * k * 1.2);
      for (const [id, L] of Object.entries(d.layers)) {
        const cv = bgs[id], f = PAINTERS[L.paint || id] || PAINTERS.stage; cv.width = W; cv.height = Hh;
        try { f(cv.getContext('2d'), W, Hh, pal, rng(hash(d.id + id)), Object.assign({card: who.card || 'concrete'}, L)); } catch (e) { console.warn(e); }
      }
      const N = 1024, gc = document.createElement('canvas'); gc.width = gc.height = N;
      const G = d.ground || {}, gf = GROUNDS[G.paint || 'concrete'] || GROUNDS.concrete;
      try { gf(gc.getContext('2d'), N, pal, rng(hash(d.id + 'g')), G); } catch (e) { console.warn(e); }
      ground = {img: gc, r: G.r || 150, fade: G.fade == null ? 0.42 : G.fade, a: 1, tint: [1, 1, 1]};
    }
    function size() {
      const k = Math.min(devicePixelRatio || 1, 1.5), w = Math.round(el.clientWidth * k), h = Math.round(el.clientHeight * k);
      for (const c of [cvB, cvF]) if (c.width !== w || c.height !== h) { c.width = w; c.height = h; }
      return [w, h];
    }
    // ---- one frame ----
    function frame(dt) {
      const prevT = t; t += dt;
      while (iCue < CUES.length && CUES[iCue].at <= t) { const c = CUES[iCue++]; try { c.f(false); } catch (e) { console.error(e); } }
      if (phase === 'play' && t >= d.len) { phase = 'hold'; holdAt = t; el.classList.add('cn-hold'); }
      if (phase === 'hold' && !o.stay && t - holdAt >= (still ? 3.5 : d.wait) && !o.preview) finish('auto');
      if (phase === 'hold' && o.preview && t - holdAt >= d.wait + 1.2) finish('auto');
      const sNow = B.story(t), dts = Math.max(0, sNow - lastSt); lastSt = sNow;
      if (!still) PT.step(Math.min(0.08, dts));
      void prevT;
      draw(dt);
    }
    function draw(dt = 0) {
      if (!st || !st.live) return;
      const [W, Hh] = st.size(), pose = poseAt(B, t), J = A.joints(pose);
      if (!SJ || dt <= 0 || dt > 0.2) SJ = J;
      else { const k = 1 - Math.exp(-dt * 16), o2 = {}; for (const n in J) o2[n] = mixv(SJ[n], J[n], k); SJ = o2; }
      const sh = still ? {x: 0, y: 0, r: 0} : shakeAt(B.T.shake, t), ck = camKeyAt(B, t, SJ);
      ck.h *= zoomAt(B.T.zoom, t);
      const cam = lens(ck, J, W, Hh, sh), L = lightAt(B, t, pal);
      const fl = Math.min(1, B.T.flash.reduce((s, [t0, amt, dec]) => t >= t0 ? s + amt * Math.exp(-(t - t0) / (dec || 0.15)) : s, 0));
      st.draw({views: [{rect: [cam.cx - 0.5, cam.cy - 0.5, 1, 1], cam, ground, floor: L.floor ? [{at: [J.root[0], J.root[1]], r: 22, col: L.floor, ring: 0.4}] : [],
        figs: [{pose, tint: who.tint || null, suit: A.suit(who.skin), rim: L.rim, key: L.key, keyDir: L.keyDir || undefined, lit: L.lit, flash: Math.min(0.7, fl * 0.55), shadow: true}].map(f => (f.pose = Object.assign({}, f.pose, {glow: (f.pose.glow || 0.1) + L.glow}), f))}]});
      // the flat layers follow the camera: the backdrop slides as it turns, rises as it lifts, grows as it closes in, tilts as it rolls
      const sw = el.clientWidth, shh = el.clientHeight;
      for (const [id, cv] of Object.entries(bgs)) {
        const vis = id === curBg ? (bgHow === 'fade' ? clamp((t - bgAt) / 0.35) : 1) : id === bgFrom && bgHow === 'fade' && t - bgAt < 0.35 ? 1 : 0;
        const par = d.layers[id].par == null ? 1 : d.layers[id].par;
        const az0 = d.layers[id].az0 || 0, x = -(ck.az - az0) * 0.3 * sw * par + sh.x, y = (ck.el * 0.32 * shh) * par + sh.y;
        const s = (1 + par * (clamp(Math.pow(62 / Math.max(10, ck.h), 0.16), 0.9, 1.3) - 1)) * (bgHow === 'slam' && id === curBg ? 1 + 0.08 * (1 - E.out(clamp((t - bgAt) / 0.3))) : 1);
        const tr = `translate(-50%,-50%) translate(${x.toFixed(1)}px,${y.toFixed(1)}px) rotate(${(-cam.roll * 57.3 * par).toFixed(2)}deg) scale(${s.toFixed(3)})`;
        if (cv._tr !== tr) { cv.style.transform = tr; cv._tr = tr; }
        const op = String(vis); if (cv._op !== op) { cv.style.opacity = op; cv._op = op; }
      }
      const so = (e, k, v) => { if (e['_' + k] !== v) { e.style[k] = v; e['_' + k] = v; } };
      so(flashEl, 'opacity', fl.toFixed(3)); so(dimEl, 'opacity', String(clamp(L.dim))); if (washes) so(washEl, 'background', `rgba(${L.wash.slice(0, 3).map(v => Math.round(clamp(v) * 255)).join(',')},${clamp(L.wash[3] || 0).toFixed(3)})`);
      so(stageEl, 'transform', `translate3d(${(sh.x * 0.35).toFixed(1)}px,${(sh.y * 0.35).toFixed(1)}px,0px)`);   // (never taken away: gaining or losing a transform repaints the whole picture, just as the hit lands)
      // the particles and the props in the robot's hands
      const [w2, h2] = size(), pr = projector(Object.assign({}, cam, {fov: cam.fov}), w2, h2), cd = pr(J.chest);
      const busy = PT.L.length || (d.props || []).length;   // (left alone while there is nothing on them: a canvas drawn on, even with nothing, is sent to the screen again)
      if (busy || drawn) { gB.clearRect(0, 0, w2, h2); gF.clearRect(0, 0, w2, h2); }
      drawn = !!busy;
      if (!still) PT.draw(gB, gF, pr, w2, h2, cd ? cd[2] : 100);
      const sNow = B.story(t);
      for (const p of d.props || []) {
        if (t < (p.from || 0) || t >= (p.to == null ? 1e9 : p.to)) continue;
        if (p.kind === 'guitar') {     // held between two parts: its body at b (the strumming hand), its neck through a
          const qa = pr(anchor(p.a || 'handL', J)), qb = pr(vadd(anchor(p.b || 'handR', J), p.off || [0, 0, 0])); if (!qa || !qb) continue;
          const pic = GUITARPIC(), dx = qa[0] - qb[0], dy = qa[1] - qb[1], L = Math.hypot(dx, dy), k = Math.max(0.2, L / 150), g = (qa[2] + qb[2]) / 2 > (cd ? cd[2] : 100) + 3 ? gB : gF;
          g.save(); g.translate(qb[0], qb[1]); g.rotate(Math.atan2(dy, dx) + PI); g.scale(k, k * (p.thick || 1)); g.drawImage(pic, -200, -55); g.restore();
          continue;
        }
        const q = pr(vadd(anchor(p.at || 'handR', J), p.off || [0, -1.5, 4])); if (!q) continue;
        const pic = p.kind === 'bomb' ? BOMBPIC() : FLASKPIC(), sz = (p.size || 5) * q[3], g = q[2] > (cd ? cd[2] : 100) + 2 ? gB : gF;
        g.save(); g.translate(q[0], q[1]); g.rotate((p.rot || 0) + (p.wob || 0) * S(sNow * (p.hz || 20))); g.drawImage(pic, -sz * 0.66, -sz, sz * 1.33, sz * 2); g.restore();
      }
    }
    function tick(now) {
      raf = 0; if (!on) return;
      if (!el.isConnected) return stop();
      const dt = last ? Math.min(0.1, (now - last) / 1000) * P.speed : 0; last = now;
      if (ready && phase !== 'prep' && !o.manual) { try { frame(dt); } catch (e) { console.warn(e); } }
      raf = requestAnimationFrame(tick);
    }
    // ---- the way in: the logo card is up at once (over the arena); the backdrops paint behind it; then the clock starts ----
    const go = () => {
      if (!on || ready) return; ready = true; phase = 'play';
      el.classList.add('cn-live');
      if (still) jump(d.len, true);
      last = 0; raf = raf || requestAnimationFrame(tick);
    };
    el.classList.add('cn-in');
    cue('riser', {len: 0.55});
    requestAnimationFrame(() => {
      if (!on) return;
      const t0 = performance.now(), cards = window.LFCards && who.card ? LFCards.ready([who.card]).catch(() => null) : Promise.resolve();
      Promise.race([cards, new Promise(r => setTimeout(r, 700))]).then(() => {
        if (!on) return;
        try { paintAll(); } catch (e) { console.warn(e); }
        st = A.stage($('.cn-3d'));
        if (!st) { finish('nogl'); return; }
        st.ready.then(ok => {
          if (!ok) { finish('nogl'); return; }
          const wait = Math.max(0, (o.fast ? 0 : 520) - (performance.now() - t0));   // the card stays at least this long
          setTimeout(() => { if (!on) return; size(); draw(0); go(); }, wait);
        });
      });
    });
    // ---- skipping: to the held pose at once, every moment before it done silently (the robot goes on) ----
    function jump(to, quiet = true) {
      el.classList.add('cn-skip-on');
      while (iCue < CUES.length && CUES[iCue].at <= to) { const c = CUES[iCue++]; try { c.f(quiet); } catch (e) { console.error(e); } }
      t = to; lastSt = B.story(t); PT.clear(); SJ = null;
      $('.cn-card').classList.remove('on'); el.classList.remove('cn-frame-on');
      phase = 'hold'; holdAt = t; el.classList.add('cn-hold', 'cn-name-on', 'cn-word-on', 'cn-next-on');
      if (!quiet) cue('pose', {style: (B.T.sfx.find(s => s[1] === 'stinger') || [0, 0, {}])[2].style});
      draw(0);
    }
    function skip() { if (!ready) { o.fast = true; return; } if (phase === 'play') { audioOff(); audioOn(); jump(d.len, true); cue('pose', {}); } else if (phase === 'hold') finish('next'); }
    function finish(why) {
      if (done) return; done = true;
      const on2 = () => { if (o.onDone) try { o.onDone(why); } catch (e) { console.error(e); } };
      if (o.over) { on2(); el.classList.add('out'); setTimeout(stop, 320); return; }
      // a quick fade to black, and the film's pictures let go before what comes next (the results) makes its own: the two
      // together were the most the game ever held, and on the phone that could get it closed
      el.classList.add('cn-cut');
      setTimeout(() => { shut(); setTimeout(() => { on2(); el.classList.add('out'); setTimeout(stop, 320); }, 50); }, 140);
    }
    let shutD = false;
    function shut() {                  // the film's pictures let go; the dark behind them stays
      if (shutD) return; shutD = true;
      on = false; cancelAnimationFrame(raf); raf = 0; audioOff(); if (st) st.destroy(); st = null;
      U.drop(el); if (ground) ground.img.width = ground.img.height = 1; ground = null; stageEl.remove();
    }
    let gone = false;
    function stop() { if (!gone) { gone = true; live = Math.max(0, live - 1); } shut(); U.uncover(el); if (el.isConnected) el.remove(); if (!done) { done = true; if (o.onDone) try { o.onDone('stopped'); } catch (e) {} } }
    el.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; skip(); });
    $('[data-act="skip"]').addEventListener('click', () => { if (!ready) { o.fast = true; } finish('skip'); });
    $('[data-act="next"]').addEventListener('click', () => finish('next'));
    raf = requestAnimationFrame(tick);
    const api = {el, def: d, skip, next: () => finish('next'), stop, jump: x => jump(x, true),
      step(dt, n = 1) { for (let i = 0; i < n; i++) if (ready && phase !== 'prep') frame(dt); },   // o.manual (the tests): the clock moves only by this
      get t() { return t; }, get phase() { return phase; }, get ready() { return ready; }, get parts() { return PT.L.length; },
      sample: () => { const pose = poseAt(B, t), J = A.joints(pose), ck = camKeyAt(B, t, J); return {t, pose, J, cam: ck}; }};
    return api;
  }

  // the robot and camera t s into a cinematic, without playing it (the tests check composition and clipping from this)
  function sample(id, t, o = {}) {
    const A = AV(), d = get(id); if (!A || !d) return null;
    const B = build(d), pose = poseAt(B, t), J = A.joints(pose), ck = camKeyAt(B, t, J);
    ck.h *= zoomAt(B.T.zoom, t);
    const W = o.W || 390, Hh = o.H || 844, cam = lens(ck, J, W, Hh, {x: 0, y: 0, r: 0}), pr = projector(cam, W, Hh);
    const pts = {}; for (const n in J) pts[n] = pr(J[n]);
    return {t, story: B.story(t), pose, J, cam, pts, eyeR: Math.hypot(cam.eye[0] - J.root[0], cam.eye[1] - J.root[1]), len: d.len};
  }

  return {add, remove, get, has, list, play, can, sample, forWinner, worn, wear, owned, lock, grant, roll, cue, build,
    sound(name, f) { SOUNDS[name] = f; }, on(f) { ears.push(f); return () => { const i = ears.indexOf(f); if (i >= 0) ears.splice(i, 1); }; },
    component(name, f) { COMP[name] = f; }, effect(name, f) { FX[name] = f; }, painter(name, f) { PAINTERS[name] = f; },
    SOUNDS, COMP, FX, PAINTERS, GROUNDS, RARITY, E, get busy() { return live > 0; }, get speed() { return P.speed; }, set speed(v) { P.speed = Math.max(0.05, Math.min(2, +v || 1)); }};
})();
