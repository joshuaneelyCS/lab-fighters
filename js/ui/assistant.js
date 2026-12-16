// The Lab Assistant: the owner's Meshy robot ("Neon Joybot") hovering beside your robot on Home, throwing a hologram that says
// what's coming. Its place is kept for later: Events, News, Promotions and Updates are only names for now, with nothing behind them.
//   Tap the robot   it's pleased to see you, and folds the hologram away (or opens it again); it remembers which.
//   Tap the panel   COMING SOON lights up.
//   A notice        while Home shows one (#hubNotice), the hologram stays folded and the robot waits below it.
//   FIGHT           the hologram folds and it darts out of the way, off the right of the screen, before anything comes down over
//                   your robot; it flies back in when Home is yours again. It watches for the search's layer (#mm) itself,
//                   so js/ui/match.js and js/ui/launch.js need to know nothing about it.
// The pictures are rendered (tools/lab_assistant, into media/assistant): the robot turned 13 ways with its screen dark, its flame,
// the hologram, and their light on the room. Its face is live, drawn here onto the curve of its screen; so are the hologram's
// words. Everything is in the home painting's own perspective, so it goes wherever HOMEBOT.geo says the painting is.
LFUI.add('assistant', (() => {
  const U = LFUI;
  const SAVE = 'lf_assistant';                                    // 'shut' once you have folded the hologram away
  const ROWS = ['Events', 'News', 'Promotions', 'Updates'];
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
  function glass(q) {
    const [[x0, y0], [x1, y1], [x2, y2], [x3, y3]] = q, dx1 = x1 - x2, dx2 = x3 - x2, sx = x0 - x1 + x2 - x3, dy1 = y1 - y2, dy2 = y3 - y2, sy = y0 - y1 + y2 - y3;
    const d = dx1 * dy2 - dx2 * dy1, g = (sx * dy2 - dx2 * sy) / d, h = (dx1 * sy - sx * dy1) / d;
    const a = x1 - x0 + g * x1, b = x3 - x0 + h * x3, c = y1 - y0 + g * y1, e = y3 - y0 + h * y3;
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
  const note = () => document.getElementById('hubNotice');        // a notice on Home (js/ui/hub.js) has the space first: the hologram stays folded till it's read
  function spot() {
    const g = typeof HOMEBOT !== 'undefined' && HOMEBOT.geo ? HOMEBOT.geo() : null; if (!g || !el) return null;
    const k = g.s / KU; let x = g.ox - U0 * k, y = g.oy;
    // on a narrow or a short screen it moves in, to stay clear of the edge and of the bar along the top
    const rb = U.$('resbar'), r = rb && rb.getBoundingClientRect(), pg = el.parentNode.getBoundingClientRect(), top = (r && r.height ? r.bottom - pg.top : 60) + 4;
    x -= Math.max(0, x + HOLO.quad[2][0] * k - (g.W - 5)); y += Math.max(0, top - (y + HOLO.quad[1][1] * k));
    return {k, x, y, pg};
  }
  const corner = () => { const p = spot(); return p && [p.x + HOLO.quad[0][0] * p.k, p.y + HOLO.quad[0][1] * p.k]; };   // the hologram's near corner, in the page's px: your name plate (js/ui/plate.js) keeps clear of it
  function place() {
    const p = spot(); if (!p) return false;
    k = p.k; let {x, y, pg} = p;
    const n = note(); if (n) y += Math.max(0, n.getBoundingClientRect().bottom - pg.top + 3 - (y + TAP[1] * k));   // (a notice on Home: it waits just below it)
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

  function type() {                                               // the words and the rows on the glass; each word as wide as it was drawn, whatever this phone's own type is like
    const ws = [...plane.querySelectorAll('.la-w')];
    for (const b of ws) { b.style.transform = ''; b.style.fontSize = (b.dataset.n * unit).toFixed(2) + 'px'; }
    const ls = ws.map(b => b.offsetWidth / unit);
    ws.forEach((b, i) => { const {x, y, n, w} = b.dataset, l = ls[i] || 1, sx = w > 0 ? w / l : Math.min(1, -w / l);
      lay(b, +x, +y, 0, 0.856 * n * unit, +x + l * sx / 2, y - n * 0.36, sx, b.classList.contains('it') ? -0.123 : 0); });
    for (const b of plane.querySelectorAll('.la-go,.la-hit')) row(b, +b.dataset.i || 0);
    const [x, y] = G(30, 96); plane.querySelector('.la-soon').style.transformOrigin = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
  }
  function row(b, i) { b.style.width = (234 * unit).toFixed(2) + 'px'; b.style.height = (45 * unit).toFixed(2) + 'px'; lay(b, 17, 112.5 + i * 47, 0, 0, 134, 135 + i * 47); }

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
  let seen = false, busyFly = false, noted = false;
  const hop = v => { S.va += v; };
  function pose() {                                               // it hovers, and its hologram with it, a moment behind
    const z = k * 4, a = Math.sin(t * 1.75), b = Math.sin(t * 1.75 - 0.55);
    bob.style.transform = `translate3d(0,${((a * 2.4 - S.air) * z).toFixed(2)}px,0)`;
    cv.style.transform = `rotate(${(Math.sin(t * 1.1 + 1) * 1.1).toFixed(2)}deg)`;
    holo.style.translate = `0 ${((b - a) * 1.1 * z).toFixed(2)}px`;
  }
  const showing = () => here && !gone && !document.hidden && !U.$('shell').hidden && /\b(on|peek)\b/.test(U.$('pgHome').className);
  function frame(now) {
    raf = 0; if (!pic || !showing()) return;
    const dt = Math.min((now - last) / 1000, 0.05); last = now; step(dt); pose();
    if (now - drawn > 38 || busyFly) { drawn = now; draw(); }     // (its flame flickers at 24 a second; it glides at the screen's own rate)
    raf = requestAnimationFrame(frame);
  }
  function wake() { if (raf || !pic || !showing()) return; if (reduce()) { draw(); return; } last = performance.now(); raf = requestAnimationFrame(frame); }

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
    holoUI(true); if (reduce()) return;
    play(holo, [SHUT, {transform: 'scale(.5,.03)', opacity: 1, offset: 0.18}, {transform: 'scale(1.02,.06)', opacity: 0.75, offset: 0.4, easing: 'cubic-bezier(.2,.9,.3,1.15)'}, {transform: 'none', opacity: 1, offset: 0.82}, {opacity: 0.72, offset: 0.87}, {transform: 'none', opacity: 1}], 520, 'ease-out', {delay: wait});
  }
  function fold(ms = 220) {
    if (reduce() || !el.classList.contains('open')) return holoUI(false);
    play(holo, [{transform: 'none', opacity: 1}, {transform: 'scale(1,.05)', opacity: 1, offset: 0.55}, SHUT], ms, 'ease-in', {done: () => {}}); light.classList.add('low'); plane.inert = true;
    after(ms - 10, () => holoUI(false));
  }
  function come() {                                               // it flies in from the right, brakes, and opens its hologram
    if (here || !ready()) return;
    here = true; gone = false; stop(); el.hidden = false;
    if (!place()) { here = false; el.hidden = true; return; }
    if (!pic) { el.hidden = true; load().then(() => { if (here && !gone) { here = false; come(); } }); return; }
    noted = !!note(); S.yaw = REST; S.vy = 0; S.air = S.va = 0; holoUI(false); draw(); pose();
    light.classList.remove('gone');
    if (reduce()) { if (open && !note()) holoUI(true); return wake(); }
    const z = k * 4; busyFly = true; S.aim = 4; S.look = 0.8; S.wow = S.wowTo = 0;
    play(fly, [{transform: `translate3d(${260 * z}px,${-64 * z}px,0) rotate(20deg)`, easing: 'cubic-bezier(.2,.65,.35,1)'}, {transform: `translate3d(${-11 * z}px,${4 * z}px,0) rotate(-9deg)`, offset: 0.7, easing: 'ease-in-out'}, {transform: 'none'}], first ? 900 : 720, 'linear', {done: () => { busyFly = false; }});
    after(first ? 560 : 430, () => { busyFly = false; if (open && !note()) unfold(); });
    first = false; wake();
  }
  function leave() {                                              // out of the way, now: the hologram snaps shut and it darts off to the right
    if (!here || gone) return;
    gone = true; stop();
    const end = () => { if (!gone) return; here = false; busyFly = false; el.hidden = true; cancelAnimationFrame(raf); raf = 0; for (const a of anims) a.cancel(); anims = []; };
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
  function soon(b) {                                              // a row: nothing behind it yet, and it says so
    buzz(6); seen = true; S.wink = 1.5; S.aim = 18; S.look = 1.1; hop(34);
    if (reduce()) return;
    const w = plane.querySelector('.la-soon'), g = plane.querySelector('.la-hit'); row(g, +b.dataset.i);
    w.animate([{transform: 'none', filter: 'none'}, {transform: 'scale(1.07)', filter: 'brightness(1.5)', offset: 0.25}, {transform: 'none', filter: 'none'}, {transform: 'scale(1.035)', filter: 'brightness(1.3)', offset: 0.7}, {transform: 'none', filter: 'none'}], {duration: 620, easing: 'ease-out'});
    g.animate([{opacity: 0.85}, {opacity: 0}], {duration: 460, easing: 'ease-out'});
  }

  // ---------- Home ----------
  const ready = () => { const h = U.$('hub'); return !!h && !h.hidden && LFProgress.tutorialDone() && !document.getElementById('mm') && !(U.station && U.station.busy) && !U.$('shell').hidden && U.$('pgHome').classList.contains('on'); };
  function load() {
    const get = n => new Promise((ok, no) => { const i = new Image(); i.onload = () => (i.decode ? i.decode().then(() => ok(i), () => ok(i)) : ok(i)); i.onerror = no; i.src = `media/assistant/${n}.webp?v=1`; });
    return loading || (loading = Promise.all([get('robot'), get('flame'), get('holo'), get('light')]).then(([robot, flame]) => {
      holo.querySelector('img').src = 'media/assistant/holo.webp?v=1'; light.src = 'media/assistant/light.webp?v=1'; pic = {robot, flame};
    }).catch(err => { loading = null; here = false; el.hidden = true; console.warn('Lab Assistant: its pictures did not load'); }));
  }
  function sync() {                                               // Home is yours: it's here. A search is on, or a match: it isn't
    if (!el) return;
    if (document.getElementById('mm') || U.station && U.station.busy) return leave();   // (or your robot is being customized)
    if (U.$('shell').hidden || !LFProgress.tutorialDone() || U.$('hub').hidden) { if (here) { stop(); gone = true; here = false; busyFly = false; el.hidden = true; } return; }
    if (ready()) {
      if (gone && here) { stop(); here = false; }
      if (!here) come(); else if (noted !== !!note()) { noted = !!note(); place(); draw(); if (!busyFly && pic) { if (noted) fold(); else if (open && !el.classList.contains('open')) unfold(); } }
    }
    wake();
  }
  function init() {
    const pg = U.$('pgHome'); if (!pg) return;
    try { open = localStorage.getItem(SAVE) !== 'shut'; } catch (err) {}
    // a word on the glass: its left end and baseline, its size, and how wide it runs (below zero: at most)
    const T = (x, y, n, w, s, c = '') => `<b class="la-w ${c}" data-x="${x}" data-y="${y}" data-n="${n}" data-w="${w}">${s}</b>`;
    el = U.el(`<div id="labAst" hidden>
      <img class="la-light" alt="" aria-hidden="true">
      <div class="la-fly"><div class="la-bob">
        <div class="la-holo off"><img alt="" aria-hidden="true">
          <div class="la-plane" role="group" aria-label="Lab Assistant: new features coming soon">
            <i class="la-hit" aria-hidden="true"></i>
            <div class="la-words" aria-hidden="true">${T(20, 41, 29.5, 214, 'LAB ASSISTANT', 'it')}${T(21, 74.5, 18.5, 142, 'NEW FEATURES', 'it la-new')}<span class="la-soon">${T(20, 101.5, 28.5, 196, 'COMING SOON', 'it la-am')}</span>
              ${ROWS.map((n, i) => T(72, 143.6 + i * 47, 25, -133, n)).join('')}</div>
            ${ROWS.map((n, i) => `<button type="button" class="la-go" data-i="${i}" aria-label="${n}: coming soon"></button>`).join('')}
          </div>
        </div>
        <canvas class="la-cv" aria-hidden="true"></canvas>
        <button type="button" class="la-tap" aria-label="Lab Assistant" aria-expanded="false"></button>
      </div></div></div>`);
    pg.appendChild(el);
    light = el.querySelector('.la-light'); fly = el.querySelector('.la-fly'); bob = el.querySelector('.la-bob'); holo = el.querySelector('.la-holo'); plane = el.querySelector('.la-plane');
    cv = el.querySelector('.la-cv'); cx = cv.getContext('2d'); tap = el.querySelector('.la-tap');
    tap.addEventListener('click', toggle);
    for (const b of plane.querySelectorAll('.la-go')) b.addEventListener('click', () => soon(b));
    new ResizeObserver(() => { if (here && place()) { draw(); } }).observe(pg);
    const eyes = new MutationObserver(sync);
    eyes.observe(pg, {attributes: true, attributeFilter: ['class']}); eyes.observe(U.$('shell'), {attributes: true, attributeFilter: ['hidden']}); eyes.observe(U.$('hub'), {attributes: true, attributeFilter: ['hidden'], childList: true});
    new MutationObserver(l => { if (l.some(m => [...m.addedNodes, ...m.removedNodes].some(n => n.id === 'mm'))) sync(); }).observe(document.body, {childList: true});
    document.addEventListener('visibilitychange', wake);
    sync();
  }
  return {init, refresh: sync, leave, toggle, corner,
    // for the tests: what it is doing, and time stepped by hand
    state: () => ({here, gone, open, shown: !!el && !el.hidden, ready: !!pic, running: !!raf, frames, unit: k, yaw: S.yaw, wow: S.wow, shut: S.shut, out: !!el && el.classList.contains('open')}),
    step(dt) { step(dt); if (k) { pose(); draw(); } }, look(yaw, hold = 9) { S.aim = yaw; S.look = hold; }, blink(v) { S.blink = v; }};
})());
