// Victory cinematics: after a knockout in a real fight (ranked), the winner's robot gets a short film of its own before the
// results screen: a cut through ink and the logo, a moving camera on the robot doing its thing, a hit that freezes the
// picture into a comic panel with the name slammed on, then the hero pose, held a moment, alive. Each cinematic is
// data (js/cine-wins.js holds the first ones; CINEMATICS_GUIDE.md explains how to write more): this is the engine that plays
// any of them. Nothing here changes a save or the match: it only shows what already happened. After a match it plays to its end (the
// owner, 2026-12-17: no skipping it, no NEXT), then goes straight on to the results by itself. Only a preview can be skipped.
//
// A cinematic: {id, name, short, rarity, unlock, icon, word, layers, room, start, len, wait, creep, orbit, tracks, beats, props}
//   room     the place it happens in (js/cine-room.js): black concrete in real 3D, its floor under the robot and four walls round it, seen by
//              the film's own camera, so nothing in it can slide against the robot. {wall: how far back the back one is (units), paint:
//              what is sprayed on it ('graffiti')}
//   layers   what it cuts between: {stage: {room: true}} is the room (every film has it), {id: {paint, par, ...painter options}} a flat
//              picture painted once before it starts, filling the screen (the comic burst of the freeze: no room then, only the robot on it)
//   len      when the action is over and the final pose holds (s); wait: how long that holds before going on to the results
//   creep, orbit  what the camera goes on doing after its last key: closing in (a part of the height), turning (radians a second)
//   tracks   timed keys, each list sorted by its first number (s, screen time, from the moment the scene is revealed):
//     act    [t, move, {from, speed, blend}]  the robot's moves (LFAvatar.pose), each blended in from the one before over blend s;
//                                              a move's own time runs on the story clock (time), so slow motion slows it
//     pos    [t, {x, y, yaw}, ease]           where the robot stands and faces (story clock)
//     cam    [t, {at, off, h, w, az, el, fov, roll, cx, cy}, ease]
//                                              the camera: at a point or a part of the robot it follows ('head', 'chest', 'handR'...,
//                                              off from it), seeing h units of height (at least w wide), from round its left az and
//                                              above el, the robot's middle cx, cy across and down the screen. ease 'cut': a hard cut;
//                                              'fly': keys one after another are one unbroken curve the camera flies along, never stopping at any
//                                              of them (az may run past a half turn: it goes right round). A cut may share its time with the last of them.
//                                              'stay' (with {}): the shot of the key before, kept until then; 'glide': off from a standstill, softly
//     time   [t, rate, ramp]                  the story clock's speed from t (0: a freeze frame; 0.3: slow motion), reached over ramp s
//     shake  [t, amp, dur]                    the camera knocked, dying away over dur
//     zoom   [t, amount, attack, hold, release]  a punch in (amount of the height) on top of the camera's own move
//     light  [t, {rim, key, keyDir, lit, glow, floor, room, dim, wash}, ease]  the robot's lighting and the room's (floor: the light over
//                                              it, room: one behind it, an alarm's say; rim lights the room from behind too. Each one eased
//                                              from where that one was); colours are [r, g, b] or names: 'card' (the winner's Title Card)
//     pulse  [t, {prop, col, hz, dur}]        a light flickering (an alarm)
//     flash  [t, amount, decay]               a white flash
//     bg     [t, layer, transition]           the backdrop: 'cut', 'fade', 'flash', 'slam'
//     fx     [t, effect, options]             particles (FX below), from a part of the robot or a point
//     ui     [t, what]                        'name', 'word', 'frame', 'unframe', 'card', 'cardOut'
//     sfx    [t, sound, {v, rate}]            a sound, by its name in js/cine-sounds.js (the film's own music is one of them, 'st-<id>'), or
//                                              one of SOUNDS below. The moment it is about (its hit) lands on t, so it may start a little before
//   beats    components: [name, t, options], each laid out into the tracks (COMP below: 'intro', 'impact', 'finale', 'whoosh',
//            'steps', 'boom', 'spray'), so a cinematic says "an impact here" rather than every key that makes one
//   props    [{kind, on, seat, from, to, toss, slosh}]  the real things in the robot's hands (js/cine-props.js: 'guitar', 'flask'), there while from <= t < to. on: the
//                                             joint each is fixed to; seat: where on it, in its rest pose (LFProps.seat's); toss: {to, dur, g, spin}: thrown from there at `to`
//                                             (a place, seconds, how hard it falls, turns a second); slosh: t => how far the flask's liquid leans. {kind: 'bomb', at, off, size, rot}: a painted one
//
//   LFCine.add(def), get(id), list(), has(id), remove(id)   the registry
//   LFCine.play(o)                                  plays one: o {id, who: {name, skin, tint, card}, preview, onDone(why)};
//                                                   returns {el, skip(), next(), stop(), t, phase}. null if it can't (no robot)
//                                                   o.manual: the clock moves only by step(dt) (the tests); o.stay: hold on and on. skip() and next() are for the tests and the preview
//                                                   o.word: these big words instead of the name and the film's own (a training battle: YOU WIN)
//   LFCine.can()                                    whether this phone can play them (the robot can be drawn)
//   LFCine.forWinner(who)                           which one a winner plays: who.vic if it's real, else (yours) one of those you
//                                                   wear at random, else one that always goes with their name
//   LFCine.worn(), wear(ids), owned(id), lock(id), grant(id, how), roll()
//                                                   the cosmetics: the ones you wear (the game picks one at random each win),
//                                                   whether you have one, why not, handing one out, the pick for your next win
//   LFCine.sample(id, t, o)                         the robot's pose, joints and camera t s in (pure: the tests' composition checks)
//   LFCine.warm()                                   fetches the films' sounds (js/cine-sounds.js), so they're there when one starts (a knockout does)
//   LFCine.SOUNDS, sound(name, f), on(f), COMP, FX, PAINTERS, WALLS, speed
window.LFCine = (() => {
  const AV = () => (window.LFAvatar && LFAvatar.ok ? LFAvatar : null);
  const UI = () => window.LFUI;
  const HOST = () => UI() && UI().H;
  const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, lerp = (a, b, k) => a + (b - a) * k;
  const PI = Math.PI, S = Math.sin, C = Math.cos;
  const E = {lin: k => k, out: k => 1 - (1 - k) ** 3, out5: k => 1 - (1 - k) ** 5, in: k => k ** 3, io: k => k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2,
    back: k => 1 + 2.70158 * (k - 1) ** 3 + 1.70158 * (k - 1) ** 2, snap: k => k >= 1 ? 1 : 1 - Math.pow(2, -10 * k),
    glide: k => 0.5 - 0.5 * Math.cos(PI * k), whip: k => k < 0.5 ? 16 * k ** 5 : 1 - (-2 * k + 2) ** 5 / 2, cut: k => k >= 1 ? 1 : 0};
  const reduced = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  // how round the phone's own screen corners are, in points (a page isn't told): the comic panel's frame follows them, so its white line
  // runs alongside the screen's edge all the way round, corners too. By the iPhone's screen size; square (0) anywhere else
  const CORNERS = {'375x812': 41, '414x896': 40, '390x844': 47.33, '428x926': 53.33, '393x852': 55, '430x932': 55, '402x874': 62, '420x912': 62, '440x956': 62};
  const screenCorner = () => {
    if (!/iPhone|iPod/.test(navigator.userAgent || '')) return 0;
    const a = Math.min(screen.width, screen.height), b = Math.max(screen.width, screen.height);
    return CORNERS[a + 'x' + b] || (b / a > 2 ? 47 : 0);   // (a newer phone not listed yet: a Face ID iPhone's tall screen is round; a Home button one isn't)
  };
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
    const d = Object.assign({name: def.id, short: def.name || def.id, rarity: 'common', unlock: {starter: true}, word: 'WINS', layers: {}, start: 'stage', len: 4.5, wait: 1, creep: 0.05, orbit: 0, tracks: {}, beats: [], props: []}, def);
    if (!RARITY.includes(d.rarity)) d.rarity = 'common';
    if (!d.layers.stage) d.layers = Object.assign({stage: {room: true}}, d.layers);
    REG.set(d.id, d);
    cosmetic(d);
    return d;
  }
  const get = id => REG.get(id) || null, has = id => REG.has(id), list = () => [...REG.values()];
  function remove(id) { const K = owner(); if (K && K.unregister) K.unregister('victory:' + id); return REG.delete(id); }

  // ================================================================ components: one beat of a cinematic, laid out into its tracks
  // Each returns {track: [keys]} for the keys it adds; a cinematic lists them in beats as [name, t, options].
  const WAKE = 0.24, MELT = 0.42, GLIDE = 1.15;      // out of the freeze (s): the robot's clock back up to speed, the burst melting into the room, the camera easing off to the held pose
  const COMP = {
    // the reveal: the logo card (up since before the clock started) blown away by a flash, a rush of air with it. The film's music comes in here
    intro: (t, o) => ({ui: [[t, 'card'], [t + (o.out || 0.28), 'cardOut']], flash: [[t + (o.out || 0.28), 0.85, 0.22]], sfx: [[t + (o.out || 0.28), 'card-off']]}),
    // the hit: the picture freezes (time 0) for o.freeze s into a comic panel: the burst backdrop, the robot inked dark with a
    // hot rim, a punch in, a shake, a flash, the name slammed on, and the picture being taken: one sound, the loudest in the
    // film, with the last hit of its music on it. Then the same shot carries on (the owner, 2026-12-21: no cut after the slam): the burst melts into the
    // room (o.back: another layer), the light (o.then: what differs) comes up, the robot comes back to life and the punch in eases off (o.after: how fast its clock
    // goes on, 1 unless it stays in slow motion; o.snap: how loud the picture being taken is, for a film whose music ends on a boom of its own). The camera's
    // own way on is the film's: a 'stay' key where the freeze ends, then a 'glide' to the held pose
    impact: (t, o) => {
      const f = o.freeze || 1.1, b = o.bg || 'burst';
      const k = {time: [[t, 0], [t + f, o.after == null ? 1 : o.after, o.ramp == null ? WAKE : o.ramp]], shake: [[t, o.shake || 13, 0.5]], zoom: [[t, o.punch || 0.12, 0.07, f - 0.07, GLIDE], [t + 0.07, o.drift || 0.05, f - 0.07, 0, GLIDE]],
        flash: [[t, 0.75, 0.13]], bg: [[t, b, 'cut']], ui: [[t + 0.05, 'name'], [t + 0.16, 'word'], [t, 'frame'], [t + f, 'unframe']],
        light: [[t, {lit: o.lit || 0.34, rim: o.rim || [1.5, 1.42, 1.25], key: 'cardHot', dim: 0}, 'cut'], [t + f, Object.assign({lit: 1, rim: 'card', key: 'gold', dim: 0}, o.then), 'io', MELT]],
        sfx: [[t, 'photo', {v: o.snap || 1}]],
        fx: [[t, 'splatter', {at: o.at || 'chest', n: o.splat == null ? 26 : o.splat, pre: 0.11}], [t, 'streaks', {n: 10, ang: o.ang == null ? -0.42 : o.ang, scr: true, pre: 0.12}]]};
      if (o.back !== false) k.bg.push([t + f, o.back || 'stage', 'fade']);
      return k;
    },
    // the hold: the final pose, alive. No sound of its own (the owner, 2026-12-21): the music is over, and all there is to hear is the robot
    finale: (t, o) => ({fx: [[t + 0.22, 'glint', {at: 'visor'}]].concat(o.confetti === false ? [] : [[t, 'confetti', {n: o.confetti || 46}]]),
      light: [[t, {floor: o.floor || 'cardPool'}, 'io']]}),
    // the camera rushing round: paint streaks across the backdrop (o.snd: with a sound)
    whoosh: (t, o) => ({sfx: o.snd ? [[t, o.snd]] : [], fx: [[t, 'streaks', {n: o.n || 7, ang: o.ang == null ? -0.35 : o.ang, scr: true}]]}),
    // footsteps: o.times (s), each a boot on the floor, never the same one twice running, and a puff of dust from it (alternating, from o.first; o.run: running)
    steps: (t, o) => {
      const k = {sfx: [], fx: []};
      (o.times || []).forEach((u, i) => { const ft = (i + (o.first === 'R' ? 1 : 0)) % 2 ? 'footR' : 'footL'; k.sfx.push([t + u, o.run ? 'run' + (1 + i % 4) : 'step' + (1 + i % 6), {v: o.v || 1}]); k.fx.push([t + u, 'dust', {at: ft, n: 4}]); });
      return k;
    },
    // something going off: fire, smoke, chunks and sparks at o.at, its light on the robot from that side, a shake, a boom (o.snd: which; o.v: how loud)
    boom: (t, o) => ({fx: [[t, 'explosion', {at: o.at || [0, 90, 0], big: o.big || 1, col: o.col}]], shake: [[t + 0.02, o.shake || 7, 0.45]], flash: [[t, (o.flash == null ? 0.35 : o.flash), 0.18]],
      sfx: [[t, o.snd || 'boom', {v: o.v || 1}]], light: [[t, {key: o.light || [1.4, 0.6, 0.2], keyDir: [0, 0.3, -1]}, 'cut'], [t + (o.fade || 0.9), {key: o.keyAfter || 'gold', keyDir: null}, 'out']]}),
    // a tag sprayed onto the backdrop: the hiss (o.snd: 'spray1' to 'spray3'), then the paint
    spray: (t, o) => ({sfx: [[t, o.snd || 'spray1']], fx: [[t + 0.05, 'tag', o]]})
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
    T.cam.forEach((k, i) => { if (k[2] === 'stay' && i) k[1] = T.cam[i - 1][1]; });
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
      c.h *= 1 - (B.d.creep || 0) * E.io(clamp(u / 5)); c.az += (B.d.orbit || 0) * 1.5 * (1 - Math.exp(-u / 1.5));
      return c;
    }
    if (K[i + 1][2] === 'fly') return flyAt(K, i, t, res);
    const a = res(K[i][1]), b = res(K[i + 1][1]), k = (E[K[i + 1][2] || 'io'] || E.io)(clamp((t - K[i][0]) / Math.max(1e-6, K[i + 1][0] - K[i][0])));
    const o = {at: mixv(a.at, b.at, k)};
    for (const n of ['h', 'w', 'az', 'el', 'fov', 'roll', 'cx', 'cy', 'guard']) o[n] = lerp(a[n], b[n], k);
    return o;
  }
  // between keys i and i + 1 of a flight: a smooth curve through all its keys, which passes each one still moving (and never swings out past
  // one: where a number turns back, it turns at the key). The height on a log scale, so coming in close is as quick as pulling away
  function flyAt(K, i, t, res) {
    const fly = j => !!K[j] && K[j][2] === 'fly', c = [i > 0 && fly(i) ? res(K[i - 1][1]) : null, res(K[i][1]), res(K[i + 1][1]), fly(i + 2) ? res(K[i + 2][1]) : null];
    const h1 = Math.max(1e-6, K[i + 1][0] - K[i][0]), h0 = c[0] ? Math.max(1e-6, K[i][0] - K[i - 1][0]) : 0, h2 = c[3] ? Math.max(1e-6, K[i + 2][0] - K[i + 1][0]) : 0, u = clamp((t - K[i][0]) / h1), u2 = u * u, u3 = u2 * u;
    const bend = (d0, e0, d1, e1) => d0 * d1 <= 0 ? 0 : (3 * (e0 + e1)) / ((2 * e1 + e0) / d0 + (e1 + 2 * e0) / d1);
    const at = f => { const a = f(c[1]), b = f(c[2]), d = (b - a) / h1, m0 = c[0] ? bend((a - f(c[0])) / h0, h0, d, h1) : d, m1 = c[3] ? bend(d, h1, (f(c[3]) - b) / h2, h2) : d;
      return (2 * u3 - 3 * u2 + 1) * a + (u3 - 2 * u2 + u) * h1 * m0 + (3 * u2 - 2 * u3) * b + (u3 - u2) * h1 * m1; };
    const o = {at: [0, 1, 2].map(n => at(q => q.at[n])), h: Math.exp(at(q => Math.log(q.h)))};
    for (const n of ['w', 'az', 'el', 'fov', 'roll', 'cx', 'cy', 'guard']) o[n] = at(q => q[n]);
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
    const el = clamp(c.el + sh.y * 0.0016, -1.2, 1.5), az = c.az + sh.x * 0.0016, D = h / (2 * Math.tan(fov * PI / 360));
    const at = c.at;
    let eye = [at[0] + D * S(az) * C(el), at[1] - D * C(az) * C(el), at[2] + D * S(el)];
    const R = J ? J.root : [0, 0, 0], dx = eye[0] - R[0], dy = eye[1] - R[1], r = Math.hypot(dx, dy), MIN = 21;
    if (eye[2] < 56 && r < MIN) { const k = MIN / Math.max(0.01, r); eye = [R[0] + dx * k, R[1] + dy * k, eye[2]]; }
    if (eye[2] < 2.4) eye[2] = 2.4;      // (lower, and the floor nearest the lens would be too near to draw)
    const cam = {eye, at, fov, roll: c.roll + sh.r * 0.0011, cx: c.cx, cy: c.cy, near: 2.5, far: 2400};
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
          if (cam.eye[2] < 2.4) cam.eye[2] = 2.4;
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

  // the way the camera looks through x, y (px) of the screen: [x, y, z], one unit long
  function ray(cam, W, Hh, x, y) {
    const f = nrm(sub(cam.at, cam.eye)); let r = nrm(cross(f, [0, 0, 1])), u = cross(r, f);
    if (cam.roll) { const c = C(cam.roll), s = S(cam.roll), r2 = vadd(r.map(v => v * c), u.map(v => v * s)); u = vadd(u.map(v => v * c), r.map(v => -v * s)); r = r2; }
    const k = Hh / (2 * Math.tan(cam.fov * PI / 360)); return nrm([0, 1, 2].map(i => f[i] + r[i] * (x - cam.cx * W) / k - u[i] * (y - cam.cy * Hh) / k));
  }

  // ================================================================ lighting
  const LIGHTS = ['rim', 'key', 'keyDir', 'lit', 'glow', 'floor', 'room', 'dim', 'wash'];
  function lightAt(B, t, pal) {
    const out = {rim: pal.rim.map(v => v * 0.85), key: [0.42, 0.33, 0.16], keyDir: null, lit: 1, glow: 0, floor: pal.pool, room: [0, 0, 0], dim: 0, wash: [0, 0, 0, 0]};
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

  // ================================================================ the flat pictures, painted once
  const PAINTERS = {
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
    }
  };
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
  // a graffiti word on the wall, in the game's own spray paint (LFSpray), x, y its middle, size its height; or plain lettering where there is none
  function tagWord(g, txt, x, y, size, col, R, rot = 0, alpha = 1) {
    let c = null; const key = txt + col;
    try { c = (window.LFSpray && LFSpray.paint ? LFSpray.paint(txt, {size: 110, drip: true, splat: col, seed: hash(key)}) : null); } catch (e) {}
    if (!c) return sprayWord(g, txt, x, y, size, col, R, rot, alpha);
    const k = size / 110 * c.cssW / c.width; g.save(); g.globalAlpha = alpha; g.translate(x, y); g.rotate(rot); g.scale(k, k); g.drawImage(c, -c.width / 2, -c.height / 2); g.restore(); c.width = c.height = 1;
  }
  function sprayWord(g, txt, x, y, size, col, R, rot = 0, alpha = 1) {
    g.save(); g.globalAlpha = alpha; g.translate(x, y); g.rotate(rot);
    g.font = `${Math.round(size)}px 'Drip', 'Knewave', 'Barlow Condensed', system-ui, sans-serif`; g.textAlign = 'center'; g.textBaseline = 'middle';
    g.lineJoin = 'round'; g.lineWidth = size * 0.16; g.strokeStyle = '#0c0614'; g.strokeText(txt, 0, 0);
    g.fillStyle = col; g.fillText(txt, 0, 0);
    const w = g.measureText(txt).width;
    for (let i = 0; i < 3 + Math.floor(R() * 3); i++) { const dx = fr(R, -w / 2, w / 2), len = size * fr(R, 0.3, 1.1); g.fillRect(dx, size * 0.25, size * 0.07, len); g.beginPath(); g.arc(dx + size * 0.035, size * 0.25 + len, size * 0.07, 0, 6.29); g.fill(); }
    g.restore();
  }
  // what is sprayed on the room's wall before the film starts (more lands on it during it: FX tag). On a clear canvas: the concrete shows through
  const WALLS = {
    graffiti(g, W, Hh, pal, R) {
      const cols = [pal.base, '#ff3cc8', '#7dff3a', '#3cc8ff', '#ffb02f'];
      splats(g, W, Hh, R, cols.map(c => c + 'a0'), 7, Hh * 0.05);
      [['MELTDOWN', 0.3, 0.13, 0.15], ['NaCl', 0.63, 0.14, 0.17], ['BOOM', 0.88, 0.2, 0.2], ['H2O', 0.09, 0.4, 0.17], ['LAB RATS', 0.74, 0.52, 0.14], ['X', 0.44, 0.42, 0.2], ['!!', 0.94, 0.66, 0.18], ['RIOT', 0.19, 0.72, 0.2]].forEach(([w, x, y, h], i) => tagWord(g, w, x * W, y * Hh, Hh * h, cols[i % 5], R, fr(R, -0.16, 0.06), 0.9));
    }
  };

  // ================================================================ particles: world points seen through the camera, in front of the
  // robot or behind it (by depth), plus flat ones on the screen. They run on the story clock, so a freeze holds them in the air. They are
  // drawn on the robot's own canvas, all at once (LFRoom.sprites); two kinds are light, not things: 'light' (a fire's, on the floor, the
  // wall and in the air) and 'ring' (running out over the floor).
  const RGBA = new Map();
  const rgba = c => { let v = RGBA.get(c); if (!v) { const n = parseInt((c || '#fff').slice(1).replace(/^(.)(.)(.)$/, '$1$1$2$2$3$3').padEnd(8, 'f'), 16) >>> 0; RGBA.set(c, v = [(n >>> 24) / 255, (n >>> 16 & 255) / 255, (n >>> 8 & 255) / 255, (n & 255) / 255]); } return v; };
  const BOMBPIC = (() => { let c = null; return () => { if (c) return c; c = document.createElement('canvas'); c.width = c.height = 96; const g = c.getContext('2d');
    g.fillStyle = '#16121c'; g.beginPath(); g.arc(48, 54, 32, 0, 6.29); g.fill(); g.strokeStyle = '#000'; g.lineWidth = 4; g.stroke();
    g.fillStyle = '#ff3cc8'; g.beginPath(); g.arc(48, 54, 32, -0.4, 0.4); g.lineTo(48, 54); g.fill();
    g.fillStyle = '#ffffff55'; g.beginPath(); g.ellipse(36, 42, 10, 6, -0.6, 0, 6.29); g.fill();
    g.fillStyle = '#3a3440'; g.fillRect(40, 16, 16, 10); g.strokeStyle = '#c8a46a'; g.lineWidth = 3; g.beginPath(); g.moveTo(48, 16); g.quadraticCurveTo(54, 4, 64, 8); g.stroke(); return c; }; })();
  function particles() {
    const L = [], streams = []; let count = 0;
    const push = p => { if (L.length > 520) L.splice(0, 30); L.push(Object.assign({n: count++, t: 0, life: 1, size: 3, size1: null, vx: 0, vy: 0, vz: 0, g: 0, drag: 0, rot: 0, vr: 0, a: 1}, p)); };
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
    const left = p => { const k = p.t / p.life; return p.a * (p.fadeIn ? clamp(p.t / p.fadeIn) : 1) * (1 - clamp((k - (p.hold || 0.6)) / (1 - (p.hold || 0.6)))); };
    // onto Q (LFRoom.sprites), seen by pr (projector)
    function draw(Q, pr, W, Hh) {
      for (const p of L) {
        if (p.k === 'light' || p.k === 'ring') continue;
        const k = p.t / p.life; let a = left(p); if (a <= 0.01) continue;
        let x, y, sc, d;
        if (p.scr) { x = p.x * W; y = p.y * Hh; sc = Math.min(W, Hh) / 100; d = p.front ? 0 : Infinity; }
        else { const q = pr([p.x, p.y, p.z]); if (!q) continue; [x, y, d, sc] = q; a *= clamp((d - 6) / 16); if (p.layer === 'front') d = 0; else if (p.layer === 'back') d = Infinity; }   // (gone before it touches the lens)
        const sz = (p.size1 == null ? p.size : lerp(p.size, p.size1, E.out(k))) * sc, c0 = rgba(p.col), c = [c0[0], c0[1], c0[2], c0[3] * a], v = p.n;
        if (sz < 0.3 && p.k !== 'streak') continue;
        const put = (cell, hw, hh = hw, rot = p.rot, add = 0, col = c) => Q.quad(x, y, hw, hh, rot, d, cell, col, add);
        const line = (dt, w, cell, add) => { const q2 = p.scr ? [x - p.vx * dt * W, y - p.vy * dt * Hh] : pr([p.x - p.vx * dt, p.y - p.vy * dt, p.z - p.vz * dt]); if (!q2) return; const dx = x - q2[0], dy = y - q2[1], l = Math.hypot(dx, dy); Q.quad((x + q2[0]) / 2, (y + q2[1]) / 2, l / 2 + w, w, Math.atan2(dy, dx), d, cell, c, add); };   // along the way it flies
        switch (p.k) {
          case 'puff': put('puff' + v % 4, sz * 1.3, sz * 1.3 * (p.flat || 1), p.flat ? 0 : p.rot + v, p.add ? 1 : 0); break;
          case 'foam': put('foam' + v % 3, sz * 1.15, sz * 1.15, p.rot); break;
          case 'glow': put('glow', sz, sz, 0, 1); break;
          case 'flame': put('flame' + v % 3, sz * (v % 2 ? -0.62 : 0.62), sz * 1.25, p.rot, 1); break;
          case 'blob': put('blob' + v % 3, sz * 1.4); break;
          case 'spark': line(0.035, Math.max(1, sz), 'streak', 1); break;
          case 'drop': line(0.016, sz, 'blob' + v % 3, 0); break;
          case 'bubble': put('bubble', sz * 1.2, sz * 1.2, 0); break;
          case 'flake': { const t = C(p.rot * 1.7), l = 0.72 + 0.28 * Math.abs(t); put('box', sz * Math.max(0.08, Math.abs(t)), sz * 0.55, p.rot, 0, [c[0] * l, c[1] * l, c[2] * l, c[3]]); break; }
          case 'chunk': put('chunk', sz * 1.1); break;
          case 'glint': { const s2 = sz * (1 + 0.6 * S(k * PI)); put('star', s2, s2, p.rot, 1); put('glow', s2 * 0.8, s2 * 0.8, 0, 1); break; }
          case 'streak': { const l = (p.len || 40) * sc; Q.quad(x - C(p.ang) * l * 0.44, y - S(p.ang) * l * 0.44, l * 0.56, p.w * sc * 0.6, p.ang, d, 'streak', [c[0], c[1], c[2], c[3] * 0.5], 1); break; }
          case 'drip': { const l = (p.y - p.y0) * Hh; Q.quad(x, p.y0 * Hh + l / 2, sz / 2, l / 2, 0, d, 'box', c); Q.quad(x, y, sz * 0.8, sz * 0.8, 0, d, 'disc', c); break; }
          case 'bomb': put('bomb', sz, sz * 1.05, p.rot, 0, [1, 1, 1, a]); if (S(p.t * 40) > 0) Q.quad(x + C(p.rot) * sz * 0.33 + S(p.rot) * sz * 0.95, y - C(p.rot) * sz * 0.95 + S(p.rot) * sz * 0.33, sz * 0.6, sz * 0.6, 0, d, 'glow', [1, 0.82, 0.25, a], 1); break;
        }
      }
    }
    // the light of it all on the room: the brightest few fires, the rings on the floor
    const lights = () => L.filter(p => p.k === 'light').map(p => { const k = p.t / p.life, a = (p.swell ? k * k * (0.86 + 0.14 * S(p.t * 37 + p.n)) : p.burn ? Math.min(1, p.t * 5) * Math.min(1, (p.life - p.t) * 2) * (0.78 + 0.14 * S(p.t * 23 + p.n) + 0.12 * S(p.t * 9.7 + p.n * 2)) : (1 - k) * (1 - k)); return {p: [p.x, p.y, Math.max(6, p.z)], r: p.r || 60, col: p.col.map(v => v * a)}; }).sort((a, b) => b.col[0] + b.col[1] + b.col[2] - a.col[0] - a.col[1] - a.col[2]);
    const rings = () => L.filter(p => p.k === 'ring').slice(-2).map(p => { const k = p.t / p.life, c = rgba(p.col), a = left(p) * c[3] * 5; return {x: p.x, y: p.y, r: lerp(p.size, p.size1, E.out(k)), w: p.w * 1.6 + 0.4, col: c.slice(0, 3).map(v => v * v * a)}; });
    // the particles from index i on, moved dt s ahead on their own (an effect fired into a freeze: already flung out)
    function advance(i, dt) {
      const keep = L.slice(0, i), rest = L.slice(i); L.length = 0; L.push(...rest);
      const ss = streams.splice(0); for (let k = 0; k < 6; k++) step(dt / 6); streams.push(...ss);
      L.unshift(...keep);
    }
    return {L, streams, push, step, draw, lights, rings, advance, clear() { L.length = 0; streams.length = 0; }};
  }

  // the effects: each throws particles (o.at: a part of the robot or a point; o.scr: flat on the screen)
  const FX = {
    dust(P, o, ctx) {                  // low and thin, rolling out over the concrete
      const p = ctx.at(o.at || 'feet'), R = ctx.R;
      for (let i = 0; i < (o.n || 6); i++) { const a = R() * 6.28, v = fr(R, 9, 24); P.push({k: 'puff', x: p[0] + C(a) * 3, y: p[1] + S(a) * 3, z: 0.6, vx: C(a) * v, vy: S(a) * v, vz: fr(R, 0.5, 2.5), drag: 3.4, life: fr(R, 0.5, 1), size: fr(R, 1.2, 2.2), size1: fr(R, 4, 7.5), flat: 0.5, col: o.col || '#8b8884', a: 0.3, hold: 0.15}); }
    },
    sparks(P, o, ctx) { const p = ctx.at(o.at || 'chest'), R = ctx.R; for (let i = 0; i < (o.n || 14); i++) { const a = R() * 6.28, b = fr(R, -0.4, 1.2), v = fr(R, 40, 110) * (o.v || 1); P.push({k: 'spark', x: p[0], y: p[1], z: p[2], vx: C(a) * C(b) * v, vy: S(a) * C(b) * v, vz: S(b) * v, g: 90, drag: 1.5, life: fr(R, 0.3, 0.7), size: fr(R, 0.25, 0.5), col: o.col || '#ffe08a', layer: o.layer}); } },
    glint(P, o, ctx) { const p = ctx.at(o.at || 'visor'); P.push({k: 'glint', x: p[0] - 3, y: p[1] - 3, z: p[2] + 4, life: 0.55, size: o.size || 5, col: '#ffffff', rot: 0.2, vr: 1.5, layer: 'front', hold: 0.4}); },
    // a ring of light across the floor
    ring(P, o, ctx) { const p = ctx.at(o.at || 'root'); P.push({k: 'ring', x: p[0], y: p[1], z: 0.3, life: o.life || 0.6, size: o.r0 || 6, size1: o.r1 || 60, w: o.w || 1.2, col: o.col || '#ffffffcc', floor: false}); },
    // paint flung out radially from the robot (the hit, the punk's landing)
    splatter(P, o, ctx) {
      const p = ctx.at(o.at || 'chest'), R = ctx.R, cols = o.cols || [ctx.pal.base, ctx.pal.hi, '#ffffff', '#7dff3a', '#ff3cc8'];
      for (let i = 0; i < (o.n || 24); i++) { const a = R() * 6.28, b = fr(R, -0.5, 1.0), v = fr(R, 110, 230) * (o.v || 1); P.push({k: i % 3 ? 'drop' : 'blob', x: p[0], y: p[1] + 4, z: p[2], vx: C(a) * C(b) * v, vy: S(a) * C(b) * v * 0.5 + 30, vz: S(b) * v, g: 120, drag: 1.6, life: fr(R, 0.7, 1.2), size: fr(R, 0.45, 1.15), col: cols[i % cols.length], rot: R() * 6, vr: fr(R, -6, 6)}); }
    },
    // the experiment going off behind: a towering column of foam in toxic colours, drops raining out, a ring across the floor
    eruption(P, o, ctx) {
      const p = ctx.at(o.at || [0, 80, 0]), R = ctx.R, cols = o.cols || ['#7dff3a', '#c6ff5a', '#ff3cc8', ctx.pal.hi, '#3cc8ff', '#ffffff'];
      for (let i = 0; i < 64; i++) { const a = R() * 6.28, v = fr(R, 3, 24), up = fr(R, 20, 175); P.push({k: 'foam', x: p[0] + C(a) * 4, y: p[1] + S(a) * 4, z: fr(R, 0, 10), vx: C(a) * v, vy: S(a) * v, vz: up, g: 55, drag: 1.4, life: fr(R, 1.6, 3.2), size: fr(R, 4, 8), size1: fr(R, 10, 21), col: cols[i % cols.length], rot: R() * 6, vr: fr(R, -0.6, 0.6), hold: 0.72}); }
      P.push({k: 'light', x: p[0], y: p[1] - 16, z: 34, r: 95, col: o.light || [9, 22, 3], life: 2.4, floor: false});
      for (let i = 0; i < 36; i++) { const a = R() * 6.28, b = fr(R, 0.4, 1.3), v = fr(R, 60, 150); P.push({k: i % 2 ? 'drop' : 'blob', x: p[0], y: p[1], z: 20, vx: C(a) * C(b) * v, vy: S(a) * C(b) * v, vz: S(b) * v, g: 110, drag: 0.6, life: fr(R, 1.2, 2.2), size: fr(R, 1.2, 3), col: cols[i % cols.length], rot: R() * 6, vr: fr(R, -5, 5), hold: 0.8}); }
      P.push({k: 'ring', x: p[0], y: p[1], z: 0.3, life: 0.8, size: 10, size1: 150, w: 2.2, col: '#c6ff5acc', floor: false});
    },
    // something blowing up: a fireball, smoke after it, chunks and sparks
    explosion(P, o, ctx) {
      const p = ctx.at(o.at || [0, 100, 0]), R = ctx.R, k = o.big || 1;
      P.push({k: 'light', x: p[0], y: p[1] - 10, z: p[2] + 22, r: 85 * k, col: o.light || [26, 10, 2.4], life: 1.1, floor: false});
      P.push({k: 'glow', x: p[0], y: p[1], z: p[2] + 14, life: 0.3, size: 24 * k, size1: 42 * k, col: '#ff9a48', a: 0.45, hold: 0.2, floor: false});
      for (let i = 0; i < 18 * k; i++) { const a = R() * 6.28, b = fr(R, 0, 1.3), v = fr(R, 20, 80) * k; P.push({k: 'puff', x: p[0], y: p[1], z: p[2] + 8, vx: C(a) * C(b) * v, vy: S(a) * C(b) * v, vz: S(b) * v, drag: 2.5, life: fr(R, 0.45, 0.95), size: 5 * k, size1: fr(R, 13, 23) * k, col: ['#ffd98a', '#ffac2f', '#ff6a14', '#ff3b1a'][i % 4], rot: R() * 6, vr: fr(R, -1, 1), add: true, a: 0.5, hold: 0.3}); }
      for (let i = 0; i < 14 * k; i++) { const a = R() * 6.28, v = fr(R, 8, 26) * k; P.push({k: 'puff', x: p[0], y: p[1] + 4, z: p[2] + 14, vx: C(a) * v, vy: S(a) * v, vz: fr(R, 20, 45), drag: 1.2, life: fr(R, 1.4, 2.6), size: 8 * k, size1: fr(R, 20, 34) * k, col: ['#4a4340', '#37322f', '#5d524a'][i % 3], a: 0.62, rot: R() * 6, vr: fr(R, -0.4, 0.4), fadeIn: 0.25}); }
      for (let i = 0; i < 12 * k; i++) { const a = R() * 6.28, b = fr(R, 0.2, 1.3), v = fr(R, 50, 120) * k; P.push({k: 'chunk', x: p[0], y: p[1], z: p[2] + 6, vx: C(a) * C(b) * v, vy: S(a) * C(b) * v, vz: S(b) * v, g: 140, drag: 0.4, life: fr(R, 0.9, 1.5), size: fr(R, 0.8, 2) * k, col: '#5a534e', rot: R() * 6, vr: fr(R, -9, 9)}); }
      FX.sparks(P, {at: p, n: 18 * k, v: 1.4 * k, col: '#ffd08a'}, ctx);
      P.push({k: 'ring', x: p[0], y: p[1], z: 0.3, life: 0.6, size: 8, size1: 90 * k, w: 2, col: '#ffb45acc', floor: false});
    },
    // energy drawn into a part (o.at) from all round it, thin at first and thicker and faster to the end of o.dur; o.r: how far out it comes from
    gather(P, o, ctx) {
      const R = ctx.R, dur = o.dur || 2, st = {rate: o.rate || 80, left: dur, acc: 0, f: () => {
        const u = 1 - st.left / dur; if (R() > 0.3 + 0.7 * u) return;
        const p = ctx.at(o.at || 'chest'), a = R() * 6.28, b = fr(R, -0.45, 1.1), d = (o.r || 44) * fr(R, 0.7, 1.15), life = fr(R, 0.3, 0.46) * (1 - 0.4 * u), s = [C(a) * C(b) * d, S(a) * C(b) * d, S(b) * d];
        P.push({k: 'spark', x: p[0] + s[0], y: p[1] + s[1], z: p[2] + s[2], vx: -s[0] / life, vy: -s[1] / life, vz: -s[2] / life, life, size: fr(R, 0.5, 0.95), col: R() < 0.35 ? '#ffffff' : o.col || '#9dff3a', fadeIn: 0.06, hold: 0.85, floor: false});
      }};
      P.streams.push(st);
    },
    // a light swelling inside a part (the chest) to the end of o.dur, bigger, brighter, flickering; its light on the room too
    core(P, o, ctx) {
      const R = ctx.R, dur = o.dur || 2, st = {rate: 48, left: dur, acc: 0, f: () => {
        const u = 1 - st.left / dur, p = ctx.at(o.at || 'chest'), s = lerp(o.r0 || 2, o.r1 || 13, u * u) * fr(R, 0.8, 1.2);
        P.push({k: 'glow', x: p[0], y: p[1], z: p[2], life: 0.09, size: s, col: o.col || '#7dff3a', a: 0.2 + 0.3 * u, hold: 0.2, layer: 'front', floor: false});
        P.push({k: 'glow', x: p[0], y: p[1], z: p[2], life: 0.09, size: s * 0.42, col: '#ffffff', a: 0.25 + 0.35 * u, hold: 0.2, layer: 'front', floor: false});
      }};
      P.streams.push(st);
      const p = ctx.at(o.at || 'chest'); P.push({k: 'light', x: p[0], y: p[1] - 8, z: p[2], r: o.lr || 80, col: o.light || [4, 12, 2], life: dur, swell: 1, floor: false});
    },
    // energy going off out of the robot itself (o.at): a flash swallowing it, its light on the whole room, a wave over the floor from its feet,
    // streaks and green smoke flung out of it, the dust and bits of the floor under it kicked out
    blast(P, o, ctx) {
      const p = ctx.at(o.at || 'chest'), f = ctx.at('root'), R = ctx.R, k = o.big || 1, cols = o.cols || ['#ffffff', '#eaffc4', '#c6ff5a', '#7dff3a'];
      P.push({k: 'light', x: p[0], y: p[1] - 8, z: p[2], r: 150 * k, col: o.light || [16, 34, 7], life: 1.3, floor: false});
      P.push({k: 'glow', x: p[0], y: p[1], z: p[2], life: 0.45, size: 8 * k, size1: 64 * k, col: '#ffffff', a: 0.9, hold: 0.25, layer: 'back', floor: false});      // (all round it, the robot against it)
      P.push({k: 'glow', x: p[0], y: p[1], z: p[2], life: 0.22, size: 4 * k, size1: 16 * k, col: '#f4ffe0', a: 0.8, hold: 0.2, layer: 'front', floor: false});      // (and out of its chest, where it was gathering)
      P.push({k: 'glow', x: p[0], y: p[1], z: p[2], life: 0.8, size: 12 * k, size1: 95 * k, col: '#7dff3a', a: 0.45, hold: 0.3, floor: false});
      P.push({k: 'ring', x: f[0], y: f[1], z: 0.3, life: 0.8, size: 6, size1: 220 * k, w: 3, col: '#e8ffc4ff', floor: false});
      for (let i = 0; i < 48 * k; i++) { const a = R() * 6.28, b = fr(R, -0.6, 1.2), v = fr(R, 150, 330) * k; P.push({k: 'spark', x: p[0], y: p[1], z: p[2], vx: C(a) * C(b) * v, vy: S(a) * C(b) * v, vz: S(b) * v, drag: 2.4, life: fr(R, 0.4, 0.8), size: fr(R, 0.35, 0.8), col: cols[i % cols.length], floor: false}); }
      for (let i = 0; i < 16 * k; i++) { const a = R() * 6.28, b = fr(R, -0.3, 1.0), v = fr(R, 50, 130) * k; P.push({k: 'puff', x: p[0], y: p[1], z: p[2], vx: C(a) * C(b) * v, vy: S(a) * C(b) * v, vz: S(b) * v, drag: 2.8, life: fr(R, 0.5, 1.0), size: 4 * k, size1: fr(R, 12, 22) * k, col: cols[1 + i % 3], add: true, a: 0.26, rot: R() * 6, vr: fr(R, -1, 1), hold: 0.3}); }
      for (let i = 0; i < 18 * k; i++) { const a = R() * 6.28, v = fr(R, 60, 140) * k; P.push({k: 'puff', x: f[0] + C(a) * 4, y: f[1] + S(a) * 4, z: 1, vx: C(a) * v, vy: S(a) * v, vz: fr(R, 2, 10), drag: 2.4, life: fr(R, 0.8, 1.5), size: 2.5, size1: fr(R, 9, 15), flat: 0.5, col: '#8b8884', a: 0.4, hold: 0.3}); }
      for (let i = 0; i < 10 * k; i++) { const a = R() * 6.28, v = fr(R, 30, 80) * k; P.push({k: 'chunk', x: f[0] + C(a) * 5, y: f[1] + S(a) * 5, z: 1, vx: C(a) * v, vy: S(a) * v, vz: fr(R, 40, 95), g: 140, drag: 0.4, life: fr(R, 0.9, 1.4), size: fr(R, 0.7, 1.6), col: '#5a534e', rot: R() * 6, vr: fr(R, -9, 9)}); }
    },
    // fire burning for a while at a point (a stream)
    fire(P, o, ctx) {
      const p = ctx.at(o.at || [40, 110, 0]), R = ctx.R;
      P.push({k: 'light', x: p[0], y: p[1] - 12, z: 16, r: 62, col: o.light || [13, 4.6, 0.9], life: o.dur || 4, burn: true, floor: false});
      P.streams.push({rate: o.rate || 26, left: o.dur || 4, acc: 0, f: () => { const a = R() * 6.28, b = fr(R, 0, 10), l = 1 - b / 16; P.push({k: 'flame', x: p[0] + C(a) * b, y: p[1] + S(a) * b * 0.6, z: 5 * l, vx: fr(R, -2, 2), vy: 0, vz: fr(R, 10, 26) * l, life: fr(R, 0.45, 0.85), size: fr(R, 7, 12) * l, size1: fr(R, 3, 5), col: ['#ffb02f', '#ff7a1a', '#ff4a12'][Math.floor(R() * 3)], rot: fr(R, -0.16, 0.16), a: 0.8, fadeIn: 0.1, hold: 0.25, floor: false});
        if (R() < 0.3) P.push({k: 'spark', x: p[0] + fr(R, -6, 6), y: p[1], z: 8, vx: fr(R, -8, 8), vy: fr(R, -3, 3), vz: fr(R, 26, 60), drag: 0.6, life: fr(R, 0.6, 1.3), size: 0.22, col: '#ffb35a'});
        if (R() < 0.4) P.push({k: 'puff', x: p[0] + fr(R, -5, 5), y: p[1], z: 22, vx: fr(R, -5, 5), vy: fr(R, -3, 3), vz: fr(R, 14, 26), drag: 0.8, life: fr(R, 1.6, 2.8), size: 7, size1: 21, col: '#3d3835', a: 0.5, rot: R() * 6, vr: fr(R, -0.4, 0.4), fadeIn: 0.4}); }});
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
    // a graffiti tag sprayed on the room's wall (it stays there), where x, y of the screen looks at it as it lands
    tag(P, o, ctx) {
      const w = ctx.wall && ctx.wall(o.x == null ? 0.5 : o.x, o.y == null ? 0.3 : o.y); if (!w) return;
      const {g, x, y, k} = w, R = ctx.R, u = k * (o.size || 0.24), col = o.col || [ctx.pal.base, '#7dff3a', '#ff3cc8', '#3cc8ff', '#ffd23f'][Math.floor(R() * 5)];
      g.fillStyle = col; g.globalAlpha = 0.85; blobPath(g, x, y, u * 0.8, R, 0.35); g.fill();
      for (let j = 0; j < 16; j++) { const a = R() * 6.28, d = u * fr(R, 0.85, 1.9); g.beginPath(); g.arc(x + C(a) * d, y + S(a) * d, u * fr(R, 0.015, 0.07), 0, 6.29); g.fill(); }
      g.globalAlpha = 1;
      if (o.word) tagWord(g, o.word, x, y, u, o.wcol || '#ffffff', R, fr(R, -0.25, 0.15));
      w.done();
    },
    // a bouncy bomb bouncing across behind the robot, from o.from to o.to (points), a bounce at each landing
    bomb(P, o, ctx) {
      const a = o.from || [-90, 120, 30], b = o.to || [110, 90, 0], T = o.dur || 1.6;
      P.push({k: 'bomb', x: a[0], y: a[1], z: a[2], vx: (b[0] - a[0]) / T, vy: (b[1] - a[1]) / T, vz: 20, g: 160, life: T, size: o.size || 7, r0: 6, bounce: 0.78, vr: 4, layer: 'back', hold: 0.9, onBounce: () => ctx.sfx('boing', {v: 0.7})});
    },
  };

  // ================================================================ sound
  // Recordings, made with ElevenLabs for these films: js/cine-sounds.js, which tools/sfx/victory.mjs makes. Each film has its own piece
  // of music (one sound, 'st-<id>'): it builds for about three seconds, its last hit lands on the freeze, and it has rung away by the time the
  // robot holds its pose. The rest is what you see: boots, arms, what blows up, and the picture being taken ('photo').
  // The file is fetched once a film is near (warm), and a film's own few sounds are decoded while its logo card is up, and let go with it.
  // SOUNDS: the ones that aren't in that file, each a function playing it now: the owner's own recordings the game already has, and any added from
  // outside (sound(name, f)).
  const BANK = 'js/cine-sounds.js?v=3';
  let bank = null;                     // the file on its way, or here
  const banked = () => window.LFCineSounds || null;
  function warm() {
    if (!bank) bank = banked() ? Promise.resolve(banked()) : new Promise(ok => {
      const s = document.createElement('script'); s.src = BANK; s.async = true;
      s.onload = () => ok(banked()); s.onerror = () => { bank = null; s.remove(); ok(null); }; document.head.appendChild(s);
    });
    return bank;
  }
  let AUD = null;                      // the sound of the film on screen: {ac, out (its own way out), buf (its sounds, decoded), nodes (playing), song}
  // loud things together never crackle: the film goes out through a curve that is straight up to 1.2 and eases off above it
  const EASE = (() => { const n = 1025, c = new Float32Array(n); for (let i = 0; i < n; i++) { const x = (i / (n - 1) * 2 - 1) * 3, a = Math.abs(x); c[i] = Math.sign(x) * (a < 1.2 ? a : 1.2 + 0.7 * Math.tanh((a - 1.2) / 0.7)) / 3; } return c; })();
  function audioOn() {
    const h = HOST(); let a = null;
    try { a = h && h.audio ? h.audio() : null; } catch (e) {}
    AUD = null; if (!a || !a.ac) return;
    const ac = a.ac, out = ac.createGain(), sh = ac.createWaveShaper(), up = ac.createGain();
    out.gain.value = 1 / 3; sh.curve = EASE; up.gain.value = 3; out.connect(sh); sh.connect(up); up.connect(a.out);
    AUD = {ac, out, end: up, buf: {}, nodes: new Set(), song: null};
  }
  // the sounds this film uses, decoded (names: from its tracks)
  function audioLoad(names) {
    const me = AUD; if (!me) return Promise.resolve();
    return warm().then(B => Promise.all([...new Set(names)].filter(n => B && B[n]).map(n => new Promise(ok => {
      try { const b = atob(B[n].src.slice(B[n].src.indexOf(',') + 1)), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); me.ac.decodeAudioData(u.buffer, q => { me.buf[n] = q; ok(); }, () => ok()); } catch (e) { ok(); }
    }))));
  }
  const early = name => { const d = (banked() || {})[name]; return d ? d.at || 0 : 0; };   // how long before its moment a sound starts
  function hit(name, o) {              // a recording, from o.late s in (its start is past already)
    const d = banked()[name], b = AUD.buf[name]; if (!b) return;
    const ac = AUD.ac, s = ac.createBufferSource(), g = ac.createGain(), song = name.startsWith('st-'), late = Math.max(0, o.late || 0), nodes = AUD.nodes;
    s.buffer = b; s.playbackRate.value = (o.rate || 1) * (song ? P.speed : 1); g.gain.value = (d.vol || 1) * (o.v == null ? 1 : o.v);
    s.connect(g); g.connect(AUD.out); if (late >= b.duration) return;
    s.start(ac.currentTime, late); nodes.add(s); s.onended = () => { nodes.delete(s); g.disconnect(); };
    if (song) AUD.song = {at: ac.currentTime - late, t: o.t || 0, len: b.duration};
  }
  const SOUNDS = {
    boing: () => { const h = HOST(); if (h && h.smp) h.smp('bounce', 1); },   // (the owner's Bouncy Bomb, coming off something)
    uhoh: () => { const h = HOST(); if (h && h.smp) h.smp('bl4', 1); }    // (the owner's Bouncy Bomb, saying so)
  };
  const ears = [];
  function cue(name, o = {}) {
    for (const f of ears) try { f(name, o); } catch (e) {}
    if (o.quiet || !AUD) return;
    try { if (SOUNDS[name]) SOUNDS[name](o); else if ((banked() || {})[name]) hit(name, o); } catch (e) { console.warn(e); }
  }
  // how far behind its music the film is (s): a phone that stopped to think for a moment catches up, so the freeze still lands on the last hit
  function behind(t) { const g = AUD && AUD.song; if (!g || P.speed !== 1 || AUD.ac.state !== 'running') return 0; const u = AUD.ac.currentTime - g.at, d = g.t + u - t; return u < g.len && d > 0.05 && d < 1.5 ? d : 0; }
  function audioHush() { if (!AUD) return; const t = AUD.ac.currentTime; for (const n of AUD.nodes) try { n.stop(t + 0.02); } catch (e) {} AUD.nodes.clear(); AUD.song = null; }
  function audioFade() { if (!AUD) return; const t = AUD.ac.currentTime, g = AUD.end.gain; try { g.cancelScheduledValues(t); g.setValueAtTime(g.value, t); g.linearRampToValueAtTime(0, t + 0.12); } catch (e) {} }   // (whatever still rings goes as the picture fades)
  function audioOff() { if (!AUD) return; const a = AUD; audioHush(); AUD = null; setTimeout(() => { try { a.end.disconnect(); } catch (e) {} }, 80); }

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
    if (window.LFLooks && LFLooks.inPool('victory', id)) return pro() && LFLooks.has('victory', id) ? null : 'case';   // (won out of a case: js/core/looks.js)
    const u = d.unlock || {};
    if (u.starter) return null;
    const K = owner(); if (K && K.owned('victory:' + id)) return null;
    if (u.level && level() >= u.level) return null;
    return u.level ? 'level' : u.price ? 'shop' : 'locked';
  }
  const owned = id => has(id) && !lock(id);
  function grant(id, how = 'gift') {
    if (window.LFLooks && LFLooks.inPool('victory', id)) { const ok = !!pro() && LFLooks.win(pro(), {kind: 'victory', id}); if (ok && LFProgress.host) LFProgress.save(); return ok; }
    const K = owner(); return !!(K && has(id) && K.grant('victory:' + id, how));
  }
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
    const name = who.name || 'Winner', word = o.word || d.word;
    const el = U.el(`<div class="ov cine" id="cine" role="dialog" aria-modal="true" aria-label="${o.word ? esc(o.word) : esc(name) + ' wins'}" style="--cn-r:${screenCorner()}px">
      <div class="cn-stage">
        <div class="cn-bg" aria-hidden="true">${Object.keys(d.layers).filter(k => !d.layers[k].room).map(k => `<canvas data-l="${k}"></canvas>`).join('')}</div>
        <div class="cn-dim" aria-hidden="true"></div>
        <canvas class="cn-3d" aria-hidden="true"></canvas>
        <div class="cn-wash" aria-hidden="true"></div>
        <div class="cn-tone" aria-hidden="true"></div>
        <div class="cn-who" style="--c-base:${pal.base};--c-hi:${pal.hi};--c-deep:${pal.deep}"><b class="cn-nm"><span>${o.word ? '' : esc(name) + (window.LFTester ? LFTester.tag(who.tester) : '')}</span></b>${word ? `<span class="cn-word" aria-hidden="true">${window.LFPresent ? LFPresent.word(word, {dust: true}) : esc(word)}</span>` : ''}</div>
      </div>
      <div class="cn-frame" aria-hidden="true"></div><div class="cn-flash" aria-hidden="true"></div>
      <div class="cn-card on" aria-hidden="true"><i class="cn-splat"></i>${LOGO.chem ? `<span class="cn-logo"><img alt="" src="${LOGO.bad}"><img alt="" src="${LOGO.chem}"></span>` : '<b class="cn-logo sp">BAD CHEMISTRY</b>'}</div>
      ${o.preview ? '<button type="button" class="cn-skip" data-act="skip" aria-label="Skip">SKIP</button>' : ''}
    </div>`);
    const $ = s => el.querySelector(s);
    const stageEl = $('.cn-stage'), bgs = {}, flashEl = $('.cn-flash'), dimEl = $('.cn-dim'), washEl = $('.cn-wash');
    for (const c of el.querySelectorAll('.cn-bg canvas')) bgs[c.dataset.l] = c;
    const PT = particles();
    let st = null, raf = 0, t = 0, last = 0, on = true, ready = false, phase = 'prep', iCue = 0, done = false, room = null, air = null, wallCv = null, cueT = 0, SJ = null, curBg = d.start || 'stage', bgFrom = null, bgAt = -9, bgHow = 'cut', lastSt = 0, holdAt = 0;
    const still = reduced(), washes = JSON.stringify([B.T.light, B.T.pulse]).includes('"wash"'); 
    if (!washes) washEl.classList.add('off');
    document.body.appendChild(el); live++;
    if (!o.over) U.cover(el);          // (it hides everything from its first frame)
    const nm = $('.cn-nm'), fit = () => { nm.style.fontSize = ''; const w = nm.firstChild.offsetWidth, room = nm.parentNode.clientWidth; if (w > room) nm.style.fontSize = Math.max(9, Math.floor(parseFloat(getComputedStyle(nm).fontSize) * (room - 2) / w * 10) / 10) + 'px'; }; fit();   // (a long name: as big as the screen takes)
    if (o.over) el.classList.add('cn-over');
    audioOn();
    const heard = audioLoad(['card'].concat(B.T.sfx.map(s => s[1])));
    dispatchEvent(new Event('lf-film'));   // (the menu's music makes way for it: index.html)
    // every keyed moment that fires once (ui, sfx, fx, bg), in order. A sound's is when it starts: known once the file of them is here, so they're lined up as the clock starts
    const CUES = [];
    const lineUp = () => { for (const c of CUES) if (c.snd) c.at = c.t0 - early(c.snd); CUES.sort((a, b) => a.at - b.at); };
    for (const [t0, what, x] of B.T.ui) CUES.push({at: t0, f: q => uiCue(what, x, q)});
    for (const [t0, s, x] of B.T.sfx) { const c = {at: t0, t0, snd: s, f: q => cue(s, Object.assign({}, x || {}, {quiet: q, t, at: c.at, late: c.at < 0 ? t - c.at : 0}))}; CUES.push(c); }
    for (const [t0, k, x] of B.T.fx) CUES.push({at: t0, fx: true, f: q => { cueT = t0; if (!q || k === 'tag') fire(k, x || {}); }});
    for (const [t0, l, how] of B.T.bg) CUES.push({at: t0, f: () => { bgFrom = curBg; curBg = l; bgAt = t0; bgHow = how || 'cut'; }});
    lineUp();
    const J0 = () => SJ || A.joints(poseAt(B, t));
    const ctx = {R, pal, get J() { return J0(); }, at: a => anchor(a, J0()), layer: k => bgs[k], cur: () => curBg, sfx: (n, x) => cue(n, x), wall: wallAt};
    // where the film's camera sees the room's wall at x, y of the screen, as the effect comes: {g (what is painted on it), x, y there, k: how many of its pixels one screen's width is, done()}
    function wallAt(x, y) {
      if (!wallCv || !room) return null;
      const D = LFRoom.DECAL, W = el.clientWidth || innerWidth, Hh = el.clientHeight || innerHeight, J = A.joints(poseAt(B, cueT)), cam = lens(camKeyAt(B, cueT, J), J, W, Hh, {x: 0, y: 0, r: 0}), at = [];
      for (const u of [x, x + 0.02]) { const q = ray(cam, W, Hh, u * W, y * Hh), s = (room.wall - cam.eye[1]) / q[1]; if (!(q[1] > 0.02)) return null; at.push([(cam.eye[0] + q[0] * s - D.x0) / (D.x1 - D.x0) * wallCv.width, (1 - (cam.eye[2] + q[2] * s - D.z0) / (D.z1 - D.z0)) * wallCv.height]); }
      return {g: wallCv.getContext('2d'), x: at[0][0], y: at[0][1], k: Math.hypot(at[1][0] - at[0][0], at[1][1] - at[0][1]) * 50, done: () => room.tagged()};
    }
    function fire(k, x) { const f = FX[k], n0 = PT.L.length; if (still && k !== 'tag') return; if (f) try { f(PT, x, ctx); if (x.pre) PT.advance(n0, x.pre); } catch (e) { console.warn(e); } }
    function uiCue(what, x, q) {
      const cls = {name: 'cn-name-on', word: 'cn-word-on', frame: 'cn-frame-on', card: 'cn-card-on'}[what];
      if (cls) el.classList.add(cls);
      if (what === 'unframe') el.classList.remove('cn-frame-on');
      if (what === 'cardOut') $('.cn-card').classList.remove('on');
    }
    // what is painted once: each flat picture (a little bigger than the screen: it moves with the camera), and what is sprayed on the room's wall
    function paintAll() {
      const k = Math.min(devicePixelRatio || 1, 1.5), W = Math.round((el.clientWidth || innerWidth) * k * 1.36), Hh = Math.round((el.clientHeight || innerHeight) * k * 1.2);
      for (const [id, L] of Object.entries(d.layers)) {
        if (L.room) continue;
        const cv = bgs[id], f = PAINTERS[L.paint || id] || PAINTERS.burst; cv.width = W; cv.height = Hh;
        try { f(cv.getContext('2d'), W, Hh, pal, rng(hash(d.id + id)), Object.assign({card: who.card || 'concrete'}, L)); } catch (e) { console.warn(e); }
      }
      const w = WALLS[(d.room || {}).paint];
      if (w) { wallCv = document.createElement('canvas'); wallCv.width = LFRoom.DECAL.w; wallCv.height = LFRoom.DECAL.h; try { w(wallCv.getContext('2d'), wallCv.width, wallCv.height, pal, rng(hash(d.id + 'wall'))); } catch (e) { console.warn(e); } }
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
      const cam = lens(ck, J, W, Hh, sh), L = lightAt(B, t, pal), pr = projector(cam, W, Hh);
      const fl = Math.min(1, B.T.flash.reduce((s, [t0, amt, dec]) => t >= t0 ? s + amt * Math.exp(-(t - t0) / (dec || 0.15)) : s, 0));
      const inRoom = !!(d.layers[curBg] || {}).room && !!room, pool = L.floor || [0, 0, 0, 0], sNow = B.story(t), show = bgHow === 'fade' ? clamp((t - bgAt) / MELT) : 1;   // (show: how far the room has come up through the burst)
      const mine = carried(pose), light = {rim: L.rim, key: L.key, keyDir: L.keyDir || undefined, lit: L.lit, flash: Math.min(0.7, fl * 0.55)};
      st.draw({views: [{rect: [cam.cx - 0.5, cam.cy - 0.5, 1, 1], cam, solid: mine.length ? v => things.solid(v, mine, light) : null, glass: mine.length ? v => things.glass(v, mine, light) : null,
        under: inRoom ? v => room.under(v, {show, at: [J.root[0], J.root[1]], key: [0, 1, 2].map(i => 0.75 + pool[i] * pool[3] * 1.5), back: L.rim.map(v => 0.35 + v * 0.9), tube: L.rim.map(v => 0.1 + v * 0.8), amb: [0.035, 0.037, 0.04], dim: clamp(L.dim),
          lights: PT.lights().slice(0, 2).concat(L.room[0] + L.room[1] + L.room[2] > 0 ? [{p: [J.root[0], Math.min(70, room.wall - 10), 92], r: 120, col: L.room}] : [],
            room.wall < 120 ? [{p: [J.root[0], room.wall - 44, 26], r: 120, col: L.rim.map(v => 0.35 + v * 2.3)}] : []), rings: PT.rings()}) : null,
        over: v => { air.begin(W, Hh, cam); props(pr, J, sNow); if (!still) { if (inRoom) motes(cam, pr, W, Hh, J, L.rim.map(v => v * show), dt, sNow); PT.draw(air, pr, W, Hh); } air.draw(); },
        figs: [{pose, tint: who.tint || null, suit: A.suit(who.skin), ...light, shadow: inRoom}].map(f => (f.pose = Object.assign({}, f.pose, {glow: (f.pose.glow || 0.1) + L.glow}), f))}]});
      // the flat layers follow the camera: the backdrop slides as it turns, rises as it lifts, grows as it closes in, tilts as it rolls
      const sw = el.clientWidth, shh = el.clientHeight;
      for (const [id, cv] of Object.entries(bgs)) {
        const vis = id === curBg ? (bgHow === 'fade' ? clamp((t - bgAt) / MELT) : 1) : id === bgFrom && bgHow === 'fade' && t - bgAt < MELT ? 1 : 0;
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
    }
    // the dust hanging in the light all round the robot: it hardly moves by itself, so when the camera flies it streams past, each speck drawn as
    // long as the way it went across the picture while the shutter was open. (A cut isn't a flight: nothing streams then)
    let motePr = null, moteCam = null;
    const MOTES = (() => { const R = rng(hash(d.id) ^ 0x5bd1e995); return Array.from({length: 110}, () => { const a = R() * PI * 2, r = 15 + 150 * R() ** 0.8; return {x: r * C(a), y: r * S(a), z: 3 + 92 * R() ** 1.3, s: 0.16 + 0.3 * R() ** 3, a: 0.25 + 0.75 * R(), n: R() * 6.28}; }); })();
    function motes(cam, pr, W, Hh, J, rim, dt, s) {
      const was = motePr, f = nrm(sub(cam.at, cam.eye)), jump = !was || dt <= 0 || dot(f, moteCam.f) < 0.82 || Math.abs(Math.log(moteCam.d / Math.hypot(...sub(cam.at, cam.eye)))) > 0.5, sh = jump ? 0 : Math.min(1, 0.02 / dt), m = Math.max(0.3, ...rim), wall = Math.min(room.wall, 150) - 4;
      const lit = Math.min(1, Math.max(...rim) * 2), c = rim.map(v => (0.45 + 0.55 * v / m) * lit), bx = J.root[0], by = J.root[1];
      for (const p of MOTES) {
        const y = Math.min(wall, p.y + 1.5 * C(s * 0.5 + p.n)), P3 = [bx + p.x + 1.5 * S(s * 0.6 + p.n), by + y, p.z + 1.2 * S(s * 0.8 + p.n * 2)], q = pr(P3); if (!q || q[2] < 14) continue;
        const q0 = sh ? was(P3) : null, dx = q0 ? (q[0] - q0[0]) * sh : 0, dy = q0 ? (q[1] - q0[1]) * sh : 0, l = Math.hypot(dx, dy); if (q[0] < -l - 20 || q[0] > W + l + 20 || q[1] < -l - 20 || q[1] > Hh + l + 20) continue;
        const r = Math.max(0.9, p.s * q[3]), a = p.a * clamp((q[2] - 14) / 20) * Math.exp(-(p.x * p.x + y * y) / 16000) * (r > 5 ? 5 / r : 1) * 0.9 / Math.pow(1 + l / (r * 6), 0.55);
        air.quad(q[0] - dx / 2, q[1] - dy / 2, r * 2.2 + l / 2, r * 2.2, l > 0.5 ? Math.atan2(dy, dx) : 0, q[2], 'glow', [c[0], c[1], c[2], a], 1);
      }
      motePr = pr; moteCam = {f, d: Math.hypot(...sub(cam.at, cam.eye))};
    }
    // the things in the robot's hands: the real ones (js/cine-props.js), each on the joint that holds it, or on its way through the air; and a painted bomb
    const REAL = (d.props || []).filter(p => p.seat); let things = null;
    const tossed = p => { const m = p._m || (p._m = held(p, LFRig.solve(poseAt(B, p.to)))), q = p.toss, u = (t - p.to) / q.dur, c0 = LFProps.to(m, [0, 0, 0]), a = u * q.dur * (q.spin || 2) * PI * 2, c = C(a), s = S(a), at = c0.map((v, i) => v + (q.to[i] - v) * u); at[2] += (q.g || 160) * q.dur * q.dur / 2 * u * (1 - u);
      return LFProps.mul([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, at[0], at[1], at[2], 1], LFProps.mul([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, -c0[0], -c0[1], -c0[2], 1], m)); };      // (end over end, away from you)
    const held = (p, R1) => { const q = R1.p, k = 1 + clamp(q.squash, -0.3, 0.3), w = 1 / Math.sqrt(k), m = LFProps.mul(LFRig.matrix(R1, p.on), LFProps.seat(p.seat)); return q.squash ? LFProps.mul([w, 0, 0, 0, 0, w, 0, 0, 0, 0, k, 0, q.x * (1 - w), q.y * (1 - w), q.z * (1 - k), 1], m) : m; };
    function carried(pose) {
      if (!things) return []; const now = REAL.filter(p => t >= (p.from || 0) && t < (p.to == null ? 1e9 : p.to + (p.toss ? p.toss.dur : 0))); if (!now.length) return [];
      const R1 = LFRig.solve(pose), H = R1.hand, mid = (a, b) => a.map((v, i) => (v + b[i]) / 2), shade = [[...LFRig.place(R1, 'head', LFRig.HEAD.c), LFRig.HEAD.r], [...H.R.at, 2.7], [...mid(H.R.wrist, H.R.elbow), 2.2], [...H.R.elbow, 2.2], [...H.L.at, 2.7]];
      return now.map(p => ({kind: p.kind, m: p.to != null && t >= p.to ? tossed(p) : held(p, R1), shade, slosh: p.slosh ? p.slosh(t) : null}));
    }
    function props(pr, J, sNow) {
      for (const p of d.props || []) {
        if (p.seat || t < (p.from || 0) || t >= (p.to == null ? 1e9 : p.to)) continue;
        const q = pr(vadd(anchor(p.at || 'handR', J), p.off || [0, -1.5, 4])); if (!q) continue;
        const sz = (p.size || 5) * q[3], r = (p.rot || 0) + (p.wob || 0) * S(sNow * (p.hz || 20));
        air.quad(q[0], q[1], sz, sz, r, q[2] - 1, 'bomb', [1, 1, 1, 1]);
      }
    }
    function tick(now) {
      raf = 0; if (!on) return;
      if (!el.isConnected) return stop();
      if (st && st.gl.isContextLost()) return finish('nogl');   // (the phone took the film's pictures: on to the results)
      let dt = last ? Math.min(0.1, (now - last) / 1000) * P.speed : 0; last = now;
      if (phase === 'play' && !o.manual) dt += behind(t + dt);
      if (ready && phase !== 'prep' && !o.manual) { try { frame(dt); } catch (e) { console.warn(e); } }
      raf = requestAnimationFrame(tick);
    }
    // ---- the way in: the logo card is up at once (over the arena); the backdrops paint behind it; then the clock starts ----
    const go = () => {
      if (!on || ready) return; ready = true; phase = 'play'; lineUp();
      el.classList.add('cn-live');
      if (still) jump(d.len, true);
      last = 0; raf = raf || requestAnimationFrame(tick);
    };
    el.classList.add('cn-in');
    const up0 = performance.now(); heard.then(() => { if (on && performance.now() - up0 < 450) cue('card'); });   // (the logo hits the screen: heard, if it's in time)
    requestAnimationFrame(() => {
      if (!on) return;
      const t0 = performance.now(), pic = window.LFRoom ? LFRoom.load().catch(() => null) : Promise.resolve(null); let stone = null, gear = null; pic.then(p => { stone = p; });
      const kit = REAL.length && window.LFProps ? LFProps.load(REAL.map(p => p.kind)).then(g => { gear = g; }, e => console.warn(e)) : null;
      Promise.race([Promise.all([pic, kit]), new Promise(r => setTimeout(r, 2000))]).then(() => {
        if (!on) return;
        try { paintAll(); } catch (e) { console.warn(e); }
        st = A.stage($('.cn-3d'));
        if (!st) { finish('nogl'); return; }
        st.ready.then(ok => {
          if (!ok || !window.LFRoom) { finish('nogl'); return; }
          try {
            air = LFRoom.sprites(st.gl, {bomb: BOMBPIC});
            if (gear) try { things = LFProps.make(st.gl, gear, st.env); } catch (e) { console.warn(e); }      // (without them it plays the air)
            if (stone) room = LFRoom.make(st.gl, stone, {wall: (d.room || {}).wall, paint: wallCv});
          } catch (e) { console.warn(e); if (!air) { finish('nogl'); return; } }
          const wait = Math.max(0, (o.fast ? 0 : 520) - (performance.now() - t0));   // the card stays at least this long
          const after = ms => new Promise(r => setTimeout(r, ms));
          Promise.all([after(wait), Promise.race([heard, after(Math.max(100, 1200 - (performance.now() - t0)))])]).then(() => { if (!on) return; draw(0); go(); });   // (never kept waiting for its sounds for long)
        });
      });
    });
    // ---- skipping: to the held pose at once, every moment before it done silently (the robot goes on) ----
    function jump(to, quiet = true) {
      el.classList.add('cn-skip-on');
      while (iCue < CUES.length && CUES[iCue].at <= to) { const c = CUES[iCue++]; try { c.f(quiet); } catch (e) { console.error(e); } }
      t = to; lastSt = B.story(t); PT.clear(); SJ = null; bgHow = 'cut';
      $('.cn-card').classList.remove('on'); el.classList.remove('cn-frame-on');
      phase = 'hold'; holdAt = t; el.classList.add('cn-hold', 'cn-name-on', 'cn-word-on');
      draw(0);
    }
    function skip() { if (!ready) { o.fast = true; return; } if (phase === 'play') { audioHush(); jump(d.len, true); } else if (phase === 'hold') finish('next'); }
    function finish(why) {
      if (done) return; done = true;
      const on2 = () => { if (o.onDone) try { o.onDone(why); } catch (e) { console.error(e); } };
      if (o.over) { on2(); el.classList.add('out'); setTimeout(stop, 320); return; }
      // a quick fade to black, and the film's pictures let go before what comes next (the results) makes its own: the two
      // together were the most the game ever held, and on the phone that could get it closed
      el.classList.add('cn-cut'); audioFade();
      setTimeout(() => { shut(); setTimeout(() => { on2(); el.classList.add('out'); setTimeout(stop, 320); }, 50); }, 140);
    }
    let shutD = false;
    function shut() {                  // the film's pictures let go; the dark behind them stays
      if (shutD) return; shutD = true;
      on = false; cancelAnimationFrame(raf); raf = 0; audioOff(); try { if (room) room.free(); if (air) air.free(); if (things) things.free(); } catch (e) {} room = air = things = null; if (wallCv) wallCv.width = wallCv.height = 1; wallCv = null; if (st) st.destroy(); st = null;
      U.drop(el); stageEl.remove();
    }
    let gone = false;
    function stop() { if (!gone) { gone = true; live = Math.max(0, live - 1); dispatchEvent(new Event('lf-film')); } shut(); U.uncover(el); if (el.isConnected) el.remove(); if (!done) { done = true; if (o.onDone) try { o.onDone('stopped'); } catch (e) {} } }
    if (o.preview) {                   // (a match's film takes no taps: it is watched to its end)
      el.addEventListener('pointerdown', e => { if (e.target.closest('button')) return; skip(); });
      $('[data-act="skip"]').addEventListener('click', () => { if (!ready) { o.fast = true; } finish('skip'); });
    } else setTimeout(() => { if (on && !ready) finish('late'); }, 9000);   // it never got going: nobody is left sitting in front of it
    raf = requestAnimationFrame(tick);
    const api = {el, def: d, skip, next: () => finish('next'), stop, jump: x => jump(x, true),
      step(dt, n = 1) { for (let i = 0; i < n; i++) if (ready && phase !== 'prep') frame(dt); },   // o.manual (the tests): the clock moves only by this
      get t() { return t; }, get phase() { return phase; }, get ready() { return ready; }, get parts() { return PT.L.length; }, get wall() { return wallCv; },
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

  return {add, remove, get, has, list, play, can, sample, forWinner, worn, wear, owned, lock, grant, roll, cue, build, warm,
    get audio() { return AUD ? {song: AUD.song, have: Object.keys(AUD.buf), playing: AUD.nodes.size} : null; },   // (the tests)
    sound(name, f) { SOUNDS[name] = f; }, on(f) { ears.push(f); return () => { const i = ears.indexOf(f); if (i >= 0) ears.splice(i, 1); }; },
    component(name, f) { COMP[name] = f; }, effect(name, f) { FX[name] = f; }, painter(name, f) { PAINTERS[name] = f; },
    SOUNDS, COMP, FX, PAINTERS, WALLS, RARITY, E, get busy() { return live > 0; }, get speed() { return P.speed; }, set speed(v) { P.speed = Math.max(0.05, Math.min(2, +v || 1)); }};
})();
