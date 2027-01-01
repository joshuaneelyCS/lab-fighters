// The Lab Assistant: the owner's Meshy robot ("Neon Joybot") hovering beside your robot on Home, throwing a hologram that runs like a
// sports broadcast: the LEADERBOARD for a while (the players with the most Chemical X, from the accounts server: /account/top), then a
// couple of TOP PLAYS (real plays filmed from the game as holograms: tools/highlights, js/highlights.js), then the leaderboard again.
// Your own line is lit; if you aren't among the best yet, the last line is yours with your place. No leaderboard to show (no connection,
// or nobody on it): only the plays. How long each is on: LF_CONFIG.assistant.
//   Tap the robot   it's pleased to see you, and folds the hologram away (or opens it again); it remembers which.
//   Tap the panel   over to the other one.
//   FIGHT           the hologram folds and it darts out of the way, off the right of the screen, before anything comes down over
//                   your robot; it flies back in when Home is yours again. It watches for the search's layer (#mm) itself,
//                   so js/ui/match.js and js/ui/launch.js need to know nothing about it.
// The pictures are rendered (tools/lab_assistant, into media/assistant): the robot turned 13 ways with its screen dark, its flame,
// the hologram, and their light on the room. Its face is live, drawn here onto the curve of its screen; so is what is on the
// hologram. Everything is in the home painting's own perspective, so it goes wherever HOMEBOT.geo says the painting is.
// The video is let go whenever the hologram is put away, so a match has the phone's memory to itself.
LFUI.add('assistant', (() => {
  const U = LFUI;
  const SAVE = 'lf_assistant';                                    // 'shut' once you have folded the hologram away
  const KEEP = 'lf_top';                                          // the last leaderboard seen, to show at once next time
  const CF = Object.assign({board: 9, plays: 2, rows: 5, fresh: 120}, window.LF_CONFIG && LF_CONFIG.assistant), HL = () => (window.LF_HIGHLIGHTS || []).filter(h => !h.cards || h.cards.every(LFLabs.here));   // (none with a construct in it that is switched off)
  // ---------- the art, in its own units ("u"): 4 to a CSS pixel on a 440-wide phone; KU to a pixel of the painting, whose x starts at U0 ----------
  const KU = 2.28708, U0 = -196.07;
  const BOT = {box: [820, 760, 1256, 1216], n: 13, cols: 5, yaw: 2, by: 1.6};          // the robot's turns: the first, and each one's step (degrees)
  const FLAME = {box: [983, 1164, 1115, 1346], n: 14, cols: 7};
  const HOLO = {box: [1072, 504, 1848, 1384], quad: [[1203.9, 656.5], [1712.4, 610.5], [1730.1, 1246.9], [1220.8, 1264]], lens: [1094, 998]};   // its glass (from the top left, clockwise) and where its beam starts
  const LIGHT = {box: [400, 320, 2000, 1664]};
  const CV = [820, 760, 1256, 1470];                              // the robot's canvas: itself and its flame at its longest
  const TAP = [836, 770, 1240, 1330], MID = [1034, 985];          // what you tap, and its middle
  const REST = 13;                                                // how it stands: turned a little toward its hologram
  // the camera and the robot's place in it (as rendered), to put its face on its screen
  const CAM = {f: 4629.053, x: 878.856, y: 1334.741}, AT = [0.75173, 22.42943, 1.71885], TILT = [7, -6];
  // ---------- its face: strokes of 7 points, x and z on the screen; its depth follows the screen's curve ----------
  const eye = (x, p) => p.map(([a, b]) => [x + a, b]);
  const ARC = [[-0.099, -0.345], [-0.063, -0.25], [-0.029, -0.19], [0, -0.17], [0.029, -0.19], [0.063, -0.25], [0.099, -0.345]];     // ^
  const LINE = [[-0.1, -0.268], [-0.066, -0.275], [-0.033, -0.28], [0, -0.282], [0.033, -0.28], [0.066, -0.275], [0.1, -0.268]];     // shut: a blink
  const RING = [[-0.012, -0.36], [-0.073, -0.31], [-0.073, -0.2], [0, -0.152], [0.073, -0.2], [0.073, -0.31], [0.012, -0.36]];       // wide open
  const SMILE = [[-0.113, -0.43], [-0.095, -0.468], [-0.056, -0.499], [0, -0.51], [0.052, -0.499], [0.089, -0.468], [0.108, -0.43]];
  const OH = [[-0.01, -0.425], [-0.047, -0.445], [-0.047, -0.49], [0, -0.515], [0.047, -0.49], [0.047, -0.445], [0.01, -0.425]];
  const GRIN = SMILE.map(([x, z], i) => [x * 1.22, -0.415 + (z + 0.43) * 1.35]);
  const EX = [-0.229, 0.222];                                     // where its eyes are
  const depth = (x, z) => -0.643 + 0.5573 * x * x + 0.4485 * z + 0.8084 * z * z - 0.2615 * x * x * z + 0.8066 * x ** 4;

  let el = null, fly, bob, holo, plane, tap, cv, cx, light, pic = null, loading = null;
  let k = 0, dpr = 1, raf = 0, last = 0, drawn = 0, frames = 0, t = 0;
  let here = false, gone = false, open = true, first = true, anims = [], timers = [];
  const reduce = () => U.reduce();
  const ease = x => x * x * (3 - 2 * x), clamp = (v, a, b) => v < a ? a : v > b ? b : v, rnd = (a, b) => a + Math.random() * (b - a);
  const S = {yaw: REST, vy: 0, aim: REST, look: 3, shut: 0, blink: 2.2, wink: 0, wow: 0, wowTo: 0, grin: 0, grinTo: 0, push: 0, pushTo: 0, hop: 9, air: 0, va: 0};

  // ---------- it stands where the painting says ----------
  // a point of the hologram's glass (268 x 316 of its units, from the top left) on screen, and which way its x and its y run there.
  // Each word and each row is laid on the glass by a flat matrix of its own from this: they are small, so it fits the perspective
  // to a hair, and type under a flat matrix stays sharp (a perspective one is redrawn softer, and not at all in a screen capture)
  function persp(q) {                                             // a square (0 to 1 both ways) onto four corners
    const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q, dx1 = x1 - x2, dx2 = x3 - x2, sx = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, sy = y0 - y1 + y2 - y3;
    const d = dx1 * dy2 - dx2 * dy1, g = (sx * dy2 - dx2 * sy) / d, h = (dx1 * sy - sx * dy1) / d;
    return {a: x1 - x0 + g * x1, b: x3 - x0 + h * x3, c: y1 - y0 + g * y1, e: y3 - y0 + h * y3, g, h, x0, y0};
  }
  function glass(q) {
    const {a, b, c, e, g, h, x0, y0} = persp(q);
    return (u, v) => { u /= 268; v /= 316; const w = g * u + h * v + 1, X = (a * u + b * v + x0) / w, Y = (c * u + e * v + y0) / w;
      return [X, Y, (a - g * X) / w / 268, (c - g * Y) / w / 268, (b - h * X) / w / 316, (e - h * Y) / w / 316]; };
  }
  // lay n on the glass: the spot (ax, ay) of it, in its own px, at (x, y); one of its px is 1 / unit there; (cx, cy): its middle, where the matrix is exact
  let G = null, unit = 1;
  function lay(n, x, y, ax, ay, cx, cy, sx = 1, skew = 0) {
    const [X, Y, a, b, c, d] = G(cx, cy), m = [a * sx / unit, b * sx / unit, (c + a * skew) / unit, (d + b * skew) / unit];
    const ex = X + a * (x - cx) + c * (y - cy), ey = Y + b * (x - cx) + d * (y - cy);
    n.style.transform = `matrix(${[...m, ex - m[0] * ax - m[2] * ay, ey - m[1] * ax - m[3] * ay].map(v => +v.toFixed(5)).join(',')})`;
  }
  function warp(n, u0, v0, u1, v1) {                              // n's whole box onto the glass from (u0, v0) to (u1, v1), in true perspective: a moving picture, which a flat matrix would leave crooked
    const w = (u1 - u0) * unit, h = (v1 - v0) * unit, q = persp([[u0, v0], [u1, v0], [u1, v1], [u0, v1]].map(p => G(...p)));
    n.style.width = w.toFixed(2) + 'px'; n.style.height = h.toFixed(2) + 'px';
    n.style.transform = `matrix3d(${[q.a / w, q.c / w, 0, q.g / w, q.b / h, q.e / h, 0, q.h / h, 0, 0, 1, 0, q.x0, q.y0, 0, 1].map(v => +v.toFixed(7)).join(',')})`;
  }
  function spot() {
    const g = typeof HOMEBOT !== 'undefined' && HOMEBOT.geo ? HOMEBOT.geo() : null; if (!g || !el) return null;
    const k = g.s / KU; let x = g.ox - U0 * k, y = g.oy;
    // on a narrow or a short screen it moves in, to stay clear of the edge and of the bar along the top
    const rb = U.$('resbar'), r = rb && rb.getBoundingClientRect(), pg = el.parentNode.getBoundingClientRect(), hk = U.$('homeKeys'), n = hk && hk.getBoundingClientRect();
    x -= Math.max(0, x + HOLO.quad[2][0] * k - (g.W - 5));
    const top = n && n.height ? n.bottom - pg.top : (r && r.height ? r.bottom - pg.top : 60) + 4;      // (and of News and Settings under it)
    y += Math.max(0, top - (y + HOLO.quad[1][1] * k));
    return {k, x, y};
  }
  function place() {
    const p = spot(); if (!p) return false;
    k = p.k; const {x, y} = p;
    const box = (n, b, o = [0, 0]) => Object.assign(n.style, {left: (b[0] * k - o[0]).toFixed(2) + 'px', top: (b[1] * k - o[1]).toFixed(2) + 'px', width: ((b[2] - b[0]) * k).toFixed(2) + 'px', height: ((b[3] - b[1]) * k).toFixed(2) + 'px'});
    el.style.left = x.toFixed(2) + 'px'; el.style.top = y.toFixed(2) + 'px';
    box(light, LIGHT.box); box(holo, HOLO.box); box(cv, CV); box(tap, TAP);
    fly.style.transformOrigin = bob.style.transformOrigin = `${(MID[0] * k).toFixed(1)}px ${(MID[1] * k).toFixed(1)}px`;
    holo.style.transformOrigin = `${((HOLO.lens[0] - HOLO.box[0]) * k).toFixed(1)}px ${((HOLO.lens[1] - HOLO.box[1]) * k).toFixed(1)}px`;
    const xs = HOLO.quad.map(p => p[0]), ys = HOLO.quad.map(p => p[1]), pb = [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)];
    box(plane, pb, [HOLO.box[0] * k, HOLO.box[1] * k]); G = glass(HOLO.quad.map(p => [(p[0] - pb[0]) * k, (p[1] - pb[1]) * k])); unit = 2 * k; type();
    dpr = Math.min(devicePixelRatio || 1, 3);
    const w = Math.max(1, Math.round((CV[2] - CV[0]) * k * dpr)), h = Math.max(1, Math.round((CV[3] - CV[1]) * k * dpr));
    if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
    return true;
  }

  function type() {                                               // the words, the lines and the screen on the glass; each word as wide as it was drawn, whatever this phone's own type is like
    const ws = [...plane.querySelectorAll('.la-w')];
    for (const b of ws) { b.style.transform = ''; b.style.fontSize = (b.dataset.n * unit).toFixed(2) + 'px'; }
    const ls = ws.map(b => b.offsetWidth / unit);
    ws.forEach((b, i) => { const {y, n, w, a} = b.dataset, l = ls[i] || 1, sx = w > 0 ? w / l : Math.min(1, -w / l), x = a ? b.dataset.x - l * sx : +b.dataset.x;      // (w: its width, or below zero the most it may be; a: x is its right end)
      lay(b, x, +y, 0, 0.856 * n * unit, x + l * sx / 2, y - n * 0.36, sx, b.classList.contains('it') ? -0.123 : 0); });
    for (const b of plane.querySelectorAll('.la-p')) { const {x, y, w, h} = b.dataset; b.style.width = (w * unit).toFixed(2) + 'px'; b.style.height = (h * unit).toFixed(2) + 'px'; lay(b, +x, +y, 0, 0, +x + w / 2, +y + h / 2); }
    warp(tv, ...TV); warp(go, 8, 8, 260, 308);
  }

  // ---------- what is on the hologram ----------
  const TV = [17, 57, 251, 298], TOP = 60, NEXT = 48;             // the screen, and the leaderboard's lines, on the glass
  // a word on the glass: its left end (or its right one: a) and baseline, its size, and how wide it runs (below zero: at most)
  const T = (x, y, n, w, s, c = '', a = '') => `<b class="la-w ${c}" data-x="${x}" data-y="${y}" data-n="${n}" data-w="${w}"${a && ' data-a="r"'}>${s}</b>`;
  const P = (x, y, w, h, c = '') => `<i class="la-p ${c}" data-x="${x}" data-y="${y}" data-w="${w}" data-h="${h}"></i>`;
  const V = {on: 'board', left: CF.board, turning: false, i: -1, n: 0, t: 0, still: false, went: false, cued: -1, again: false, hung: 0};      // on: which of the two is up; i: the play; n: how many of them this time; t: seconds into it; still: its picture, where a phone won't play it; hung: seconds its video has stood still
  let tv, go, vid = null, top = null, topT = 0, asking = false;
  const has = () => !!(top && top.top.length);
  function lines() {                                              // who is on it: the best, and you (last, with your place, if you aren't one of them)
    const you = top.me && {name: U.H.name || 'Researcher', rp: LFProgress.pro.rp, me: true};      // (your own name and Chemical X as this phone has them: what is at the top of the screen)
    const all = top.top.filter(p => !p.me).map(p => ({name: p.name || 'Researcher', rp: p.rp, me: false})); if (you) { const i = all.findIndex(p => p.rp < you.rp); if (i >= 0 || all.length < top.top.length || all.length < 10) all.splice(i < 0 ? all.length : i, 0, you); }
    const l = all.map((p, i) => ({n: i + 1, ...p})).slice(0, CF.rows);
    if (you && !l.some(p => p.me)) { const i = all.indexOf(you); if (l.length >= CF.rows) l.length = CF.rows - 1; l.push({n: i < 0 ? top.me.n : i + 1, ...you}); }
    return l;
  }
  let said = '';
  function fresh() { const w = has() ? JSON.stringify(lines()) : ''; if (w !== said) board(); }      // (a new name, or more Chemical X: your line follows)
  function board() {
    const l = has() ? lines() : [], box = plane.querySelector('.la-board');
    box.querySelector('.la-rows').innerHTML = l.map((p, i) => P(17, TOP + i * NEXT, 234, 43, `${p.me ? 'me' : ''} r${p.n}`)).join('');
    box.querySelector('.la-names').innerHTML = l.map((p, i) => { const y = TOP + i * NEXT + 30; return T(27, y, 24, -34, p.n, 'rk r' + p.n) + T(p.n > 99 ? 68 : 54, y - .5, 23, p.n > 99 ? -108 : -122, U.esc(p.name), p.me ? 'me' : '') + T(242, y - .5, 21, -62, U.short(p.rp, 6), 'rp', 'r'); }).join('');
    said = has() ? JSON.stringify(l) : ''; say(); if (G) type();
  }
  function say() {                                                // for a screen reader
    const b = V.on === 'board'; go.setAttribute('aria-label', b ? 'Show top plays' : has() ? 'Show the leaderboard' : 'Next play');
    plane.setAttribute('aria-label', b && has() ? 'Leaderboard: ' + lines().map(p => `${p.n}, ${p.me ? 'you' : p.name}, ${U.fmt(p.rp)}`).join('; ') : 'Top plays: ' + ((HL()[V.i] || {}).name || '').toLowerCase());
  }
  const good = d => !!d && Array.isArray(d.top);
  function ask() {                                                // the leaderboard as it is now; the last one stays up until it comes
    if (asking || !window.LFAccount || !LFAccount.top || performance.now() - topT < CF.fresh * 1000 && topT) return;
    asking = true; topT = performance.now();
    LFAccount.top().then(d => { asking = false; if (!good(d)) { topT = performance.now() - (CF.fresh - 20) * 1000; return; } try { localStorage.setItem(KEEP, JSON.stringify(d)); } catch (err) {} put(d); }, () => { asking = false; });      // (no answer: again in 20 s)
  }
  function put(d) { top = good(d) ? d : null; if (!el) return; board(); if (!has() && V.on === 'board' && here) turn('plays'); }
  function screen() {                                             // the one screen, made when it is first needed
    if (vid) return vid;
    vid = document.createElement('video'); vid.muted = vid.defaultMuted = true; vid.playsInline = true; vid.preload = 'auto'; vid.poster = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';   // (nothing: Android has a play button there till the first picture)
    for (const a of ['muted', 'playsinline', 'webkit-playsinline', 'disablepictureinpicture', 'disableremoteplayback']) vid.setAttribute(a, '');
    vid.addEventListener('playing', () => { V.went = true; tv.classList.add('run'); });
    vid.addEventListener('error', () => { if (vid && vid.getAttribute('src')) V.still = true; });
    tv.appendChild(vid); return vid;
  }
  function off() {                                                // the screen let go, and its memory with it
    if (vid) { vid.pause(); vid.removeAttribute('src'); vid.load(); vid.remove(); vid = null; }
    if (tv) { tv.classList.remove('run'); tv.firstElementChild.removeAttribute('src'); } V.cued = -1; V.went = false;
  }
  function cue(i) {                                               // a play made ready: its video on its way, its picture up till then
    const h = HL()[i]; if (!h || V.cued === i) return; V.cued = i; V.went = false; V.still = false;
    tv.classList.remove('run'); tv.firstElementChild.src = h.still; if (!reduce()) { screen().src = h.src; vid.load(); }
  }
  const after1 = i => HL().length ? (i < 0 ? Math.floor(Math.random() * HL().length) : (i + 1) % HL().length) : -1;
  let soonI = -1; const coming = () => soonI < 0 ? (soonI = after1(V.i)) : soonI;
  function roll() {                                               // the next play, from its start
    const i = coming(), h = HL()[i]; if (!h) return; soonI = -1; V.i = i; V.n++; V.t = V.hung = 0; V.again = false; cue(i); plane.querySelector('.la-plays').classList.remove('again');
    const nm = plane.querySelector('.la-play'); nm.textContent = h.name; type(); say();
    if (!reduce()) go1();
  }
  function go1() { const v = vid; if (!v || V.still) return; const p = v.play(); if (p) p.catch(err => { if (v === vid && err && err.name === 'NotAllowedError') V.still = true; }); }      // (Low Power Mode plays no video by itself: its picture, then)
  function next() { if (V.n >= CF.plays && has()) turn('board'); else { flick(); roll(); } }
  function flick() { if (!reduce()) tv.animate([{opacity: 1}, {opacity: .25}, {opacity: .9}, {opacity: .5}, {opacity: 1}], {duration: 220}); }
  function turn(to) {                                             // over to the other one: the picture collapses to a line of light, and the next opens out of it
    if (to === 'board' && !has()) to = 'plays'; if (to === 'plays' && !HL().length) to = 'board';
    const was = plane.querySelector('.la-' + V.on), now = plane.querySelector('.la-' + to); if (to === 'plays') V.n = 0;
    const set = () => { V.on = to; V.left = CF.board; plane.dataset.on = to; if (to === 'plays') roll(); else { if (vid) vid.pause(); soonI = -1; V.cued = -1; ask(); } say(); };
    if (was === now || reduce() || !el.classList.contains('open')) { V.turning = false; set(); if (reduce()) draw(); return; }
    V.turning = true; S.aim = 19; S.look = 1.5;
    play(was, [{transform: 'none', opacity: 1}, {transform: 'translateX(2px)', opacity: .5, offset: .25}, {transform: 'translateX(-3px)', opacity: .95, offset: .45}, {transform: 'scaleY(.015)', opacity: 1}], 190, 'ease-in', {done: () => {
      set(); play(now, [{transform: 'scaleY(.015)', opacity: 1}, {transform: 'scaleY(1.03)', opacity: .8, offset: .55}, {transform: 'translateX(2px)', opacity: .55, offset: .7}, {transform: 'none', opacity: 1}], 260, 'ease-out', {done: () => { V.turning = false; }});
    }});
  }
  function show(dt) {                                             // the broadcast, on the same clock as the robot: it waits while Home is out of sight
    if (V.turning || !el.classList.contains('open') || !plane.dataset.on) return;
    if (V.on === 'board') { if (!has()) return turn('plays'); V.left -= dt; if (V.left < 3 && HL().length) cue(coming()); if (V.left <= 0 && HL().length) turn('plays'); return; }
    const h = HL()[V.i]; if (!h) return;
    if (V.went && !V.still) {                                     // (looked at on every frame rather than told by its events: one that comes while the panel turns over would be missed, and it would stand there for good)
      if (vid.ended) return next();
      V.hung = vid.currentTime === V.t ? V.hung + dt : 0; V.t = vid.currentTime; if (V.hung > 4) return next(); if (vid.paused && V.hung > .3) go1();      // (held while Home was out of sight, or by the phone: on it goes)
    } else { V.t += dt; if (!V.still && V.t > 4) V.still = true; if (V.still && V.t > 3.4) return next(); }
    const again = V.went && h.replay != null && V.t >= h.replay; if (again !== V.again) { V.again = again; plane.querySelector('.la-plays').classList.toggle('again', again); if (again) { S.wowTo = 1; S.aim = 20; S.look = 1.6; after(620, () => { S.wowTo = 0; S.grinTo = 1; }); after(1900, () => { S.grinTo = 0; }); } }
  }
  function rest() { if (vid && !vid.paused) vid.pause(); }        // out of sight: the play holds where it is
  function flip() {                                               // a tap on the panel
    if (!here || gone || V.turning) return; buzz(6); seen = true; S.wink = 1.5; hop(34);
    if (V.on === 'plays' && !has()) { flick(); roll(); } else turn(V.on === 'board' ? 'plays' : 'board');
  }

  // ---------- the robot ----------
  const rad = Math.PI / 180, [ca, sa, cb, sb] = [Math.cos(TILT[0] * rad), Math.sin(TILT[0] * rad), Math.cos(TILT[1] * rad), Math.sin(TILT[1] * rad)];
  function on(x, z, yaw) {                                        // a point of its screen, on the canvas
    const y = depth(x, z), y1 = y * ca - z * sa, z1 = y * sa + z * ca, c = Math.cos(yaw * rad), s = Math.sin(yaw * rad);
    const x2 = x * c - y1 * s, y2 = x * s + y1 * c, X = AT[0] + x2 * cb + z1 * sb, Z = AT[2] - x2 * sb + z1 * cb, Y = AT[1] + y2;
    return [CAM.x + CAM.f * X / Y - CV[0], CAM.y - CAM.f * Z / Y - CV[1]];
  }
  const mix = (a, b, u) => a.map((p, i) => [p[0] + (b[i][0] - p[0]) * u, p[1] + (b[i][1] - p[1]) * u]);
  function stroke(pts, yaw) {
    const q = pts.map(p => on(p[0], p[1], yaw)), n = q.length - 1; cx.moveTo(...q[0]);
    for (let i = 1; i < n - 1; i++) cx.quadraticCurveTo(...q[i], (q[i][0] + q[i + 1][0]) / 2, (q[i][1] + q[i + 1][1]) / 2);
    cx.quadraticCurveTo(...q[n - 1], ...q[n]);
  }
  function draw() {
    if (!pic || !k || !cv.width) return;
    const s = cv.width / (CV[2] - CV[0]), f = clamp(Math.round((S.yaw - BOT.yaw) / BOT.by), 0, BOT.n - 1), yaw = BOT.yaw + f * BOT.by;
    cx.setTransform(s, 0, 0, s, 0, 0); cx.clearRect(0, 0, CV[2] - CV[0], CV[3] - CV[1]);
    const cell = (im, A, i) => { const w = im.naturalWidth / A.cols, h = im.naturalHeight / Math.ceil(A.n / A.cols); return [im, i % A.cols * w, Math.floor(i / A.cols) * h, w, h]; };
    // the flame, one picture melting into the next; longer when it pushes
    const q = t * 15, i = Math.floor(q) % FLAME.n, u = q % 1, [fx, fy, fX, fY] = FLAME.box, len = (fY - fy) * (1 + 0.3 * S.push + 0.04 * Math.sin(t * 5.3)), wide = (fX - fx) * (1 - 0.06 * S.push), x0 = (fx + fX - wide) / 2 - CV[0];
    cx.drawImage(...cell(pic.flame, FLAME, i), x0, fy - CV[1], wide, len);
    cx.globalAlpha = u; cx.drawImage(...cell(pic.flame, FLAME, (i + 1) % FLAME.n), x0, fy - CV[1], wide, len); cx.globalAlpha = 1;
    cx.drawImage(...cell(pic.robot, BOT, f), BOT.box[0] - CV[0], BOT.box[1] - CV[1], BOT.box[2] - BOT.box[0], BOT.box[3] - BOT.box[1]);
    // its face: light on the screen, under the glass and what the glass reflects
    const face = side => { let e = mix(ARC, RING, S.wow); return eye(EX[side], mix(e, LINE, Math.max(S.shut, side ? 0 : Math.min(1, S.wink)))); };
    cx.globalCompositeOperation = 'screen'; cx.lineCap = cx.lineJoin = 'round';
    cx.beginPath(); stroke(face(0), yaw); stroke(face(1), yaw); stroke(mix(mix(SMILE, GRIN, S.grin), OH, S.wow), yaw);
    cx.shadowColor = '#12d8ff'; cx.shadowBlur = 9 * s; cx.strokeStyle = '#12c9d6'; cx.lineWidth = 11.2; cx.stroke();
    cx.shadowBlur = 0; cx.strokeStyle = '#2bf0f0'; cx.lineWidth = 8.4; cx.stroke();
    cx.globalCompositeOperation = 'source-over';
    frames++;
  }
  function step(dt) {
    t += dt;
    // where it looks: at you, over at its hologram, and back
    if (!gone) show(dt);
    if ((S.look -= dt) <= 0) { const r = Math.random(); S.aim = r < 0.4 ? REST : r < 0.7 ? rnd(2, 6) : rnd(17, 21); S.look = S.aim === REST ? rnd(2.5, 5) : rnd(1.2, 2.4); }
    S.vy += (60 * (S.aim - S.yaw) - 11 * S.vy) * dt; S.yaw += S.vy * dt;
    if ((S.blink -= dt) <= 0) S.blink = Math.random() < 0.2 ? 0.32 : rnd(2.4, 5.2);
    S.shut = S.blink < 0.15 ? ease(1 - Math.abs(S.blink / 0.075 - 1)) : 0;
    for (const [a, b, r] of [['wow', 'wowTo', 16], ['grin', 'grinTo', 12], ['push', 'pushTo', 9]]) S[a] += (S[b] - S[a]) * Math.min(1, r * dt);
    if (S.wink > 0) S.wink = Math.max(0, S.wink - dt * 2.4);
    // a small hop now and then, to catch your eye; it comes less often once you have met
    if ((S.hop -= dt) <= 0) { S.hop = seen ? rnd(16, 26) : rnd(7, 10); if (!anims.length) hop(60); }
    S.va += (-95 * S.air - 9 * S.va) * dt; S.air += S.va * dt; S.pushTo = clamp(S.va / 60, 0, 1) + (busyFly ? 1 : 0);
  }
  let seen = false, busyFly = false;
  const hop = v => { S.va += v; };
  function pose() {                                               // it hovers, and its hologram with it, a moment behind
    const z = k * 4, a = Math.sin(t * 1.75), b = Math.sin(t * 1.75 - 0.55);
    bob.style.transform = `translate3d(0,${((a * 2.4 - S.air) * z).toFixed(2)}px,0)`;
    cv.style.transform = `rotate(${(Math.sin(t * 1.1 + 1) * 1.1).toFixed(2)}deg)`;
    holo.style.translate = `0 ${((b - a) * 1.1 * z).toFixed(2)}px`;
  }
  const showing = () => here && !gone && !document.hidden && !U.$('shell').hidden && /\b(on|peek)\b/.test(U.$('pgHome').className);
  function frame(now) {
    raf = 0; if (!pic || !showing()) return rest();
    const dt = Math.min((now - last) / 1000, 0.05); last = now; step(dt); pose();
    if (now - drawn > 38 || busyFly) { drawn = now; draw(); }     // (its flame flickers at 24 a second; it glides at the screen's own rate)
    raf = requestAnimationFrame(frame);
  }
  function wake() { if (!showing()) rest(); if (raf || !pic || !showing()) return; if (reduce()) { draw(); return; } last = performance.now(); raf = requestAnimationFrame(frame); }

  // ---------- coming and going ----------
  const stop = () => { for (const a of anims) a.cancel(); anims = []; for (const i of timers) clearTimeout(i); timers = []; };
  const after = (ms, f) => timers.push(setTimeout(f, ms));
  function play(n, kf, ms, easing, o = {}) { const a = n.animate(kf, {duration: ms, easing, fill: 'both', ...o}); anims.push(a); a.onfinish = () => { anims = anims.filter(b => b !== a); if (o.keep) return; a.cancel(); if (o.done) o.done(); }; return a; }
  const SHUT = {transform: 'scale(.12,.03)', opacity: 0};
  function holoUI(on) {
    holo.classList.toggle('off', !on); plane.inert = !on; light.classList.toggle('low', !on); el.classList.toggle('open', on);
    tap.setAttribute('aria-expanded', String(on));
  }
  function unfold(wait = 0) {                                     // the beam strikes, a line of light, and the panel opens out of it
    holoUI(true); ask(); V.turning = false; for (const v of plane.querySelectorAll('.la-v')) v.getAnimations().forEach(a => a.cancel());
    V.on = has() ? 'board' : 'plays'; V.n = 0; V.left = CF.board; plane.dataset.on = V.on; say(); if (V.on === 'plays') roll(); if (reduce()) return;
    play(holo, [SHUT, {transform: 'scale(.5,.03)', opacity: 1, offset: 0.18}, {transform: 'scale(1.02,.06)', opacity: 0.75, offset: 0.4, easing: 'cubic-bezier(.2,.9,.3,1.15)'}, {transform: 'none', opacity: 1, offset: 0.82}, {opacity: 0.72, offset: 0.87}, {transform: 'none', opacity: 1}], 520, 'ease-out', {delay: wait});
  }
  function fold(ms = 220) {
    if (reduce() || !el.classList.contains('open')) { off(); return holoUI(false); }
    play(holo, [{transform: 'none', opacity: 1}, {transform: 'scale(1,.05)', opacity: 1, offset: 0.55}, SHUT], ms, 'ease-in', {done: () => {}}); light.classList.add('low'); plane.inert = true;
    after(ms - 10, () => { holoUI(false); off(); });
  }
  function come() {                                               // it flies in from the right, brakes, and opens its hologram
    if (here || !ready()) return;
    here = true; gone = false; stop(); el.hidden = false;
    if (!place()) { here = false; el.hidden = true; return; }
    if (!pic) { el.hidden = true; load().then(() => { if (here && !gone) { here = false; come(); } }); return; }
    S.yaw = REST; S.vy = 0; S.air = S.va = 0; holoUI(false); draw(); pose();
    light.classList.remove('gone');
    if (reduce()) { if (open) unfold(); return wake(); }
    const z = k * 4; busyFly = true; S.aim = 4; S.look = 0.8; S.wow = S.wowTo = 0;
    play(fly, [{transform: `translate3d(${260 * z}px,${-64 * z}px,0) rotate(20deg)`, easing: 'cubic-bezier(.2,.65,.35,1)'}, {transform: `translate3d(${-11 * z}px,${4 * z}px,0) rotate(-9deg)`, offset: 0.7, easing: 'ease-in-out'}, {transform: 'none'}], first ? 900 : 720, 'linear', {done: () => { busyFly = false; }});
    after(first ? 560 : 430, () => { busyFly = false; if (open) unfold(); });
    first = false; wake();
  }
  function leave() {                                              // out of the way, now: the hologram snaps shut and it darts off to the right
    if (!here || gone) return;
    gone = true; stop();
    const end = () => { if (!gone) return; off(); here = false; busyFly = false; el.hidden = true; cancelAnimationFrame(raf); raf = 0; for (const a of anims) a.cancel(); anims = []; };
    if (reduce() || !pic || el.hidden || document.hidden) return end();
    const z = k * 4, at = performance.now(); fold(130); light.classList.add('gone'); S.wow = S.wowTo = 1; S.aim = 20; busyFly = true;
    play(fly, [{transform: 'none', easing: 'ease-out'}, {transform: `translate3d(${-7 * z}px,${5 * z}px,0) rotate(-8deg)`, offset: 0.24, easing: 'cubic-bezier(.5,0,.9,.6)'}, {transform: `translate3d(${270 * z}px,${-58 * z}px,0) rotate(24deg)`}], 340, 'linear', {keep: true});
    const go = now => { if (!gone || now - at > 360) return; step(1 / 60); draw(); requestAnimationFrame(go); }; requestAnimationFrame(go);
    after(350, end);
  }
  // ---------- taps ----------
  const buzz = n => { if (U.H) { U.H.unlock(); U.H.buzz(n); } };
  function toggle() {
    if (!here || gone) return;
    buzz(8); seen = true; open = !open;
    try { if (open) localStorage.removeItem(SAVE); else localStorage.setItem(SAVE, 'shut'); } catch (err) {}
    stop(); busyFly = false;
    S.wowTo = 1; S.aim = 3; S.look = 1.6; hop(78); after(170, () => { S.wowTo = 0; S.grinTo = 1; }); after(1300, () => { S.grinTo = 0; });
    if (open) unfold(60); else fold();
    if (reduce()) draw();
  }

  // ---------- Home ----------
  const ready = () => { const h = U.$('hub'); return !!h && !h.hidden && LFProgress.tutorialDone() && !document.getElementById('mm') && !(U.station && U.station.busy) && !U.$('shell').hidden && U.$('pgHome').classList.contains('on'); };
  function load() {
    const get = n => new Promise((ok, no) => { const i = new Image(); i.onload = () => (i.decode ? i.decode().then(() => ok(i), () => ok(i)) : ok(i)); i.onerror = no; i.src = `media/assistant/${n}.webp?v=1`; });
    return loading || (loading = Promise.all([get('robot'), get('flame'), get('holo'), get('light')]).then(([robot, flame]) => {
      holo.querySelector('img').src = 'media/assistant/holo.webp?v=2'; light.src = 'media/assistant/light.webp?v=1'; pic = {robot, flame};
    }).catch(err => { loading = null; here = false; el.hidden = true; console.warn('Lab Assistant: its pictures did not load'); }));
  }
  function sync() {                                               // Home is yours: it's here. A search is on, or a match: it isn't
    if (!el) return; fresh();
    if (document.getElementById('mm') || U.station && U.station.busy) return leave();   // (or your robot is being customized)
    if (U.$('shell').hidden || !LFProgress.tutorialDone() || U.$('hub').hidden) { if (here) { stop(); off(); gone = true; here = false; busyFly = false; el.hidden = true; } return; }
    if (ready()) {
      if (gone && here) { stop(); here = false; }
      if (!here) come();
    }
    wake();
  }
  function init() {
    const pg = U.$('pgHome'); if (!pg) return;
    try { open = localStorage.getItem(SAVE) !== 'shut'; } catch (err) {}
    try { top = JSON.parse(localStorage.getItem(KEEP) || 'null'); if (!good(top)) top = null; } catch (err) {}
    el = U.el(`<div id="labAst" hidden>
      <img class="la-light" alt="" aria-hidden="true">
      <div class="la-fly"><div class="la-bob">
        <div class="la-holo off"><img alt="" aria-hidden="true">
          <div class="la-plane" role="group" aria-label="Lab Assistant">
            <div class="la-v la-board" aria-hidden="true"><div class="la-rows"></div><div class="la-words">${T(20, 41, 29.5, 196, 'LEADERBOARD', 'it')}<div class="la-names"></div></div></div>
            <div class="la-v la-plays" aria-hidden="true"><div class="la-tv"><img alt=""></div><div class="la-words">${T(20, 41, 29.5, 150, 'TOP PLAYS', 'it')}</div>${P(17, 262, 234, 36, 'cap')}${T(27, 289, 25, -206, '', 'it la-play')}${P(176, 64, 69, 25, 'tag')}${T(183, 83.5, 16.5, 55, 'REPLAY', 'la-re')}</div>
            <button type="button" class="la-go" aria-label=""></button>
          </div>
        </div>
        <canvas class="la-cv" aria-hidden="true"></canvas>
        <button type="button" class="la-tap" aria-label="Lab Assistant" aria-expanded="false"></button>
      </div></div></div>`);
    pg.appendChild(el);
    light = el.querySelector('.la-light'); fly = el.querySelector('.la-fly'); bob = el.querySelector('.la-bob'); holo = el.querySelector('.la-holo'); plane = el.querySelector('.la-plane');
    tv = el.querySelector('.la-tv'); go = el.querySelector('.la-go'); cv = el.querySelector('.la-cv'); cx = cv.getContext('2d'); tap = el.querySelector('.la-tap');
    tap.addEventListener('click', toggle);
    go.addEventListener('click', flip); board();
    new ResizeObserver(() => { if (here && place()) { draw(); } }).observe(pg);
    const eyes = new MutationObserver(sync);
    eyes.observe(pg, {attributes: true, attributeFilter: ['class']}); eyes.observe(U.$('shell'), {attributes: true, attributeFilter: ['hidden']}); eyes.observe(U.$('hub'), {attributes: true, attributeFilter: ['hidden'], childList: true});
    new MutationObserver(l => { if (l.some(m => [...m.addedNodes, ...m.removedNodes].some(n => n.id === 'mm'))) sync(); }).observe(document.body, {childList: true});
    document.addEventListener('visibilitychange', wake); if (document.fonts) document.fonts.addEventListener('loadingdone', () => { if (here && G) type(); });
    sync();
  }
  return {init, refresh: sync, leave, toggle, flip, put,
    // for the tests: what it is doing, and time stepped by hand
    state: () => ({here, gone, open, shown: !!el && !el.hidden, ready: !!pic, running: !!raf, frames, unit: k, yaw: S.yaw, wow: S.wow, shut: S.shut, out: !!el && el.classList.contains('open'),
      on: V.on, left: V.left, turning: V.turning, play: (HL()[V.i] || {}).id || null, n: V.n, t: V.t, still: V.still, went: V.went, again: V.again, video: !!vid, lines: has() ? lines() : []}),
    step(dt) { step(dt); if (k) { pose(); draw(); } }, look(yaw, hold = 9) { S.aim = yaw; S.look = hold; }, blink(v) { S.blink = v; }};
})());
