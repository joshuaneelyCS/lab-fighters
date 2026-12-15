// The FIGHT cinematic: pressing FIGHT on Home sends the camera rushing through the lab's doors (behind your robot, in the
// painting) into a blinding light, and the matchmaking screen comes up out of that light. One continuous camera move:
//   0–150 ms     FIGHT punches out and a shockwave rings off it, on a deep boom (sfx 'launch', under the button's own sound)
//   150–1000 ms  the camera speeds up toward the doors. Everything on screen is a layer at its own distance, so the nearer
//                it is (the bottom bar, FIGHT, the tubes, your robot) the faster it grows and flies out past
//                the edges; the robot slides by on the left as the camera passes it. Speed streaks and a little blur sell it
//   300–750 ms   the doors slide apart (the painted door itself, cut down the middle and clipped to the opening, so its halves slide into the frame)
//                on a gold light that spills over the floor and walls and grows as the camera closes in, and smoke rolls
//                out of the doorway round it, lit gold from behind, with rays of the light streaming through it
//   750–1000 ms  through the doorway: the gold light fills the screen
//   then         the light settles away and the battlefield beyond the doors is there, where the search goes on
// The light, the smoke, the gold that fills the screen and the battlefield are rendered (js/ui/mystic.js, one WebGL
// shader, on a canvas in the search screen over all of this); without WebGL the old CSS light does it, in gold.
// Only transform, opacity and a little blur animate, as Web Animations, so the compositor runs them even while the page is
// busy. play() returns {white, done, abort, rewind}: white resolves at the peak of the light (swap what's under it then), done
// once the light has gone; abort() puts everything back at once, rewind() runs the camera back out to where it stood (Cancel).
// The camera's path is cam(t): how far it has gone toward the doors' wall (0: where it stands, 1: the wall); a layer at
// distance D then looks D / (D - cam) times its size.
LFUI.add('launch', (() => {
  const U = LFUI;
  // the doorway in the home painting's pixels (HOMEPIC, 941×1672): its opening, how much its top corners are cut off across and
  // down, where the camera aims. A new home painting needs these measured again.
  const DOOR = {x0: 367.5, x1: 573.5, y0: 681, y1: 904.5, cut: [32, 31]}, AIM = [470.5, 796];
  const GO = 150, END = 1000, DOORS = [300, 750], WHITE = [620, END], SETTLE = 700, TRAVEL = 0.86, STEP = 1000 / 60, REW = 1.7;
  // the home's pieces and how far each stands from the camera (the doors' wall is 1): the nearer, the sooner it's past
  const LAYERS = [['#nav', 0.5], ['#hub .hub-bot', 0.38], ['#resbar', 0.6], ['#hubNotice', 0.5]];
  const ROBOT = 0.78, SWEEP = [1250, 440];   // the robot: its distance, and how far it slides by (screen px per unit of travel × parallax)
  const clamp = v => v < 0 ? 0 : v > 1 ? 1 : v;
  const cam = t => TRAVEL * clamp((t - GO) / (END - GO)) ** 1.7;   // still, then faster and faster
  const near = (D, t) => { const m = cam(t); return m < D * 0.94 ? D / (D - m) : 1 / 0.06; };
  const f3 = v => +v.toFixed(3);
  const bez = (x1, y1, x2, y2) => x => {   // a CSS cubic-bezier easing, to follow the doors' own in the rendered light
    let u = x; for (let i = 0; i < 6; i++) { const f = 3 * x1 * u * (1 - u) ** 2 + 3 * x2 * u * u * (1 - u) + u ** 3 - x, d = 3 * x1 * (1 - u) ** 2 + 6 * (x2 - x1) * u * (1 - u) + 3 * (1 - x2) * u * u; if (Math.abs(d) < 1e-6) break; u = clamp(u - f / d); }
    return 3 * y1 * u * (1 - u) ** 2 + 3 * y2 * u * u * (1 - u) + u ** 3; };
  const slide = bez(0.42, 0, 0.2, 1);
  const opened = t => { const u = clamp((t - DOORS[0]) / (DOORS[1] - DOORS[0])); return u < 0.11 ? 0.05 * (u / 0.11) ** 2 : 0.05 + 0.97 * slide((u - 0.11) / 0.89); };
  const smoke = t => clamp((t - DOORS[0] - 50) / (END - DOORS[0] - 50)) ** 0.75;   // the smoke rolls out once the doors crack
  const flood = t => clamp((t - WHITE[0]) / (WHITE[1] - WHITE[0])) ** 2.4;
  let cur = null, streakURL = '', backs = [];

  // can it play? Only from the Home page with its hub up, on screen, motion allowed
  function can() {
    const pg = U.$('pgHome'), hub = U.$('hub');
    return !U.reduce() && !!Element.prototype.animate && document.visibilityState === 'visible' && !!pg && pg.classList.contains('on') &&
      !!hub && !hub.hidden && typeof HOMEBOT !== 'undefined' && !!HOMEBOT.geo && !!HOMEBOT.geo();
  }
  // a layer's keyframes, sampled from frame(t) every STEP ms from t0 to t1 and held either side
  function track(list, el, t0, t1, frame) {
    const kf = [];
    for (let t = t0; ; t = Math.min(t1, t + STEP)) { kf.push(Object.assign({offset: (t - t0) / (t1 - t0)}, frame(t))); if (t >= t1) break; }
    kf[kf.length - 1].offset = 1;
    const a = el.animate(kf, {duration: t1 - t0, delay: t0, fill: 'both', easing: 'linear'});
    list.push(a); return a;
  }
  function anim(list, el, kf, o) { const a = el.animate(kf, Object.assign({fill: 'both'}, o)); list.push(a); return a; }

  // one half of the door, cut from the painting (im), with a dark seam down its inner edge. w×h canvas px; side -1 left, 1 right
  function panel(cv, w, h, side, im) {
    const g = cv.getContext('2d'), half = (DOOR.x1 - DOOR.x0) / 2, k = w / half;   // canvas px per painting px
    g.drawImage(im, side < 0 ? DOOR.x0 : DOOR.x0 + half, DOOR.y0, half, DOOR.y1 - DOOR.y0, 0, 0, w, h);
    if (side < 0) { g.translate(w, 0); g.scale(-1, 1); }   // (the seam at x = 0 for both)
    const gr = g.createLinearGradient(0, 0, 14 * k, 0);
    gr.addColorStop(0, '#04161c90'); gr.addColorStop(1, '#04161c00');
    g.fillStyle = gr; g.fillRect(0, 0, 14 * k, h);
    g.fillStyle = '#04161c'; g.fillRect(0, 0, 1.4 * k, h);
    g.fillStyle = '#7fc4d055'; g.fillRect(1.4 * k, 0, 0.8 * k, h);   // the light on its edge
  }
  // speed streaks: thin lines flying out from the middle, drawn once (they only ever scale and fade)
  function streaks() {
    if (streakURL) return streakURL;
    const n = 512, cv = document.createElement('canvas'); cv.width = cv.height = n;
    const g = cv.getContext('2d'), R = n / 2;
    let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    g.translate(R, R); g.lineCap = 'round';
    for (let i = 0; i < 110; i++) {
      const a = rnd() * Math.PI * 2, r0 = R * (0.3 + rnd() * 0.32), r1 = Math.min(R * 0.98, r0 + R * (0.14 + rnd() * 0.38));
      const c = Math.cos(a), s = Math.sin(a), gr = g.createLinearGradient(c * r0, s * r0, c * r1, s * r1), al = 0.25 + rnd() * 0.6;
      gr.addColorStop(0, '#ffffff00'); gr.addColorStop(0.55, `rgba(255,228,168,${al.toFixed(2)})`); gr.addColorStop(1, '#ffffff00');
      g.strokeStyle = gr; g.lineWidth = 0.8 + rnd() * 2.2;
      g.beginPath(); g.moveTo(c * r0, s * r0); g.lineTo(c * r1, s * r1); g.stroke();
    }
    return (streakURL = cv.toDataURL('image/png'));
  }

  function play(o = {}) {               // o.gl: the search screen has the rendered light up (js/ui/mystic.js) for the doors to drive
    if (cur) cur.abort();
    for (const b of backs) if (b.live) { b.live = false; b.a.cancel(); b.el.style.transformOrigin = b.was; }   // a Cancel's camera move still running
    backs = [];
    const H = U.H, list = [], made = [], styled = [];
    const pg = U.$('pgHome'), wrap = pg.querySelector('.hm-bg'), cv = U.$('hmBot'), bg = U.$('hmBg'), G = HOMEBOT.geo();
    const wr = wrap.getBoundingClientRect();
    const px = (x, y) => [G.ox + x * G.s, G.oy + y * G.s];   // painting px → .hm-bg px
    const [fx, fy] = px(AIM[0], AIM[1]), FX = wr.left + fx, FY = wr.top + fy;   // the aim, in .hm-bg px and on screen
    const W = innerWidth, Hh = innerHeight, diag = Math.hypot(W, Hh);
    const origin = (el, x, y) => { styled.push([el, el.style.transformOrigin]); el.style.transformOrigin = `${f3(x)}px ${f3(y)}px`; };
    const add = (parent, html, before) => { const e = U.el(html); parent.insertBefore(e, before || null); made.push(e); return e; };
    // soft light is laid out small and scaled up (its keyframes multiply by the returned factor), so no layer needs a texture
    // the size of the screen at three times its pixels: w×h (h 0: square) centred on x, y (top: its top centre there), at most px across
    const small = (e, x, y, w, h, px, top) => { h = h || w; const q = Math.max(1, Math.max(w, h) / px), a = w / q, b = h / q;
      Object.assign(e.style, {left: f3(x - a / 2) + 'px', top: f3(top ? y : y - b / 2) + 'px', width: f3(a) + 'px', height: f3(b) + 'px'}); return q; };
    let timers = [], white = null, done = null, over = false, peaked = false;
    const P = {white: new Promise(r => { white = r; }), done: new Promise(r => { done = r; })};
    const M = U.mystic, gl = !!o.gl && !!M && M.live;
    // the cinematic's clock: ms since the press, held still by seek(), running back by rewind()
    const t0 = performance.now(); let held = null, rew = null;
    const clock = () => held != null ? held : rew ? Math.max(0, rew.t - (performance.now() - rew.at) * REW) : performance.now() - t0;

    // ---- the overlay, under the search screen (which takes the taps from the press: only its Cancel answers) ----
    const ov = add(document.body, `<div id="launch" aria-hidden="true"><i class="lw-ring"></i><i class="lw-ring"></i><i class="lw-flash"></i><i class="lw-streak"></i><i class="lw-streak"></i><i class="lw-glow"></i><i class="lw-white"></i></div>`);
    const [ring1, ring2, flash, st1, st2, glow, wht] = ov.children;

    // ---- 0–150 ms: FIGHT punches out ----
    const btn = pg.querySelector('.hbattle');
    if (btn) {
      const b = btn.getBoundingClientRect(), cx = b.left + b.width / 2, cy = b.top + b.height / 2, d = b.width * 1.05;
      for (const [e, sz] of [[ring1, d], [ring2, d * 0.9], [flash, d * 1.4]]) Object.assign(e.style, {left: f3(cx - sz / 2) + 'px', top: f3(cy - sz / 2) + 'px', width: f3(sz) + 'px', height: f3(sz) + 'px'});
      anim(list, btn, [{transform: 'scale(1)', filter: 'brightness(1)'}, {transform: 'scale(1.16)', filter: 'brightness(1.55)', offset: 0.36}, {transform: 'scale(1.05)', filter: 'brightness(1.15)'}], {duration: GO, easing: 'ease-out'});
      anim(list, ring1, [{transform: 'scale(.55)', opacity: 0.95}, {transform: 'scale(2.5)', opacity: 0}], {duration: 520, easing: 'cubic-bezier(.12,.7,.3,1)'});
      anim(list, ring2, [{transform: 'scale(.5)', opacity: 0.8}, {transform: 'scale(2.1)', opacity: 0}], {duration: 460, delay: 70, easing: 'cubic-bezier(.12,.7,.3,1)'});
      anim(list, flash, [{transform: 'scale(.5)', opacity: 0.9}, {transform: 'scale(1.5)', opacity: 0}], {duration: 300, easing: 'ease-out'});
    }

    // ---- 150–1000 ms: the camera. The painting (and all that's drawn on it) is the far layer ----
    origin(wrap, fx, fy);
    track(list, wrap, GO, END, t => ({transform: `scale(${f3(near(1, t))})`}));
    for (const [sel, D] of LAYERS) {
      const el = document.querySelector(sel); if (!el || !el.getClientRects().length) continue;
      const r = el.getBoundingClientRect();
      origin(el, FX - r.left, FY - r.top);
      // gone (and no longer drawn) once it has flown out past the edges
      const out = t => { const k = near(D, t); return FX + (r.left - FX) * k > W || FX + (r.right - FX) * k < 0 || FY + (r.top - FY) * k > Hh || FY + (r.bottom - FY) * k < 0; };
      track(list, el, GO, END, t => { const k = near(D, t); return {transform: `scale(${f3(k)})`, filter: `blur(${f3(Math.min(3.2, (k - 1) * 4.5))}px)`, opacity: out(t) ? 0 : 1}; });
    }
    const tap = U.$('botTap'); if (tap && !tap.hidden) anim(list, tap, [{opacity: 1}, {opacity: 0}], {duration: 140, delay: GO});

    // ---- your robot, nearer than the doors: they open behind it ----
    const inPic = b => b.map((v, i) => i % 2 ? G.oy + v * G.s : G.ox + v * G.s);   // a box in the painting, in .hm-bg px
    const box = inPic(G.box), body = inPic(G.stand), robot = !cv.hidden;   // its canvas (its reflection in the floor too), the robot itself, and whether it is up (not without WebGL)
    if (robot) {
      origin(cv, fx - box[0], fy - box[1]);
      track(list, cv, GO, END, t => {
        const kb = near(1, t), kr = near(ROBOT, t), par = cam(t) * (kr / ROBOT - kb), dx = -SWEEP[0] * par, dy = SWEEP[1] * par;   // on screen
        const right = FX + dx + kr * (box[2] - fx), top = FY + dy + kr * (box[1] - fy);
        return {transform: `translate(${f3(dx / kb)}px,${f3(dy / kb)}px) scale(${f3(kr / kb)})`, filter: `blur(${f3(Math.min(2.4, (kr / kb - 1) * 3))}px)`, opacity: right < 0 || top > Hh ? 0 : 1};
      });
    }

    // ---- 300–750 ms: the doors slide apart on the light ----
    const [dl, dt] = px(DOOR.x0, DOOR.y0), [dr, db] = px(DOOR.x1, DOOR.y1), dw = dr - dl, dh = db - dt, dpr = Math.min(devicePixelRatio || 1, 2);
    const before = cv;                  // under the robot
    const spill = add(wrap, '<i class="lc-spill"></i>', before), floor = add(wrap, '<i class="lc-floor"></i>', before), rays = gl ? null : add(wrap, '<i class="lc-rays"></i>', before);
    const dcx = (dl + dr) / 2, dcy = dt + dh * 0.5;
    const qs = small(spill, dcx, dcy, dw * 3.8, dh * 2.7, 200), qf = small(floor, dcx, db - 3, dw * 1.6, dh * 0.95, 120, true), qr = rays ? small(rays, dcx, dcy, Math.max(G.W, G.H) * 1.6, 0, 360) : 1;
    if (gl) M.door(() => {              // the rendered light and smoke, following the doorway as the camera closes in on it
      const t = clock(), k = near(1, t), at = (x, y) => [FX + (x - fx) * k, FY + (y - fy) * k];
      let bot = null;
      if (robot) {                      // your robot, in front of the doors: the smoke and the light stay behind it
        const kb = near(1, t), kr = near(ROBOT, t), par = cam(t) * (kr / ROBOT - kb), ox = FX - SWEEP[0] * par, oy = FY + SWEEP[1] * par;
        bot = [ox + kr * ((body[0] + body[2]) / 2 - fx), oy + kr * ((body[1] + body[3]) / 2 - fy), kr * (body[2] - body[0]) * 0.44, kr * (body[3] - body[1]) * 0.5];
      }
      return {door: [...at(dl, dt), ...at(dr, db)], bot, open: opened(t), smoke: smoke(t), flood: flood(t)};
    });
    if (bg.naturalWidth) {
      const door = add(wrap, `<div class="lc-door"><i class="lc-light"></i><b class="lc-pl"><canvas></canvas><i></i></b><b class="lc-pr"><canvas></canvas><i></i></b></div>`, rays || before);
      Object.assign(door.style, {left: f3(dl) + 'px', top: f3(dt) + 'px', width: f3(dw) + 'px', height: f3(dh) + 'px', clipPath: `polygon(0 ${f3(DOOR.cut[1] * G.s)}px,${f3(DOOR.cut[0] * G.s)}px 0,calc(100% - ${f3(DOOR.cut[0] * G.s)}px) 0,100% ${f3(DOOR.cut[1] * G.s)}px,100% 100%,0 100%)`});
      const [L, R] = door.querySelectorAll('b');
      for (const [half, side] of [[L, -1], [R, 1]]) {
        const c = half.firstChild; c.width = Math.max(1, Math.round(dw / 2 * dpr)); c.height = Math.max(1, Math.round(dh * dpr)); panel(c, c.width, c.height, side, bg);
        const o = DOORS[1] - DOORS[0];
        anim(list, half, [{transform: 'translateX(0)', easing: 'ease-in'}, {transform: `translateX(${side * 5}%)`, offset: 0.11, easing: 'cubic-bezier(.42,0,.2,1)'}, {transform: `translateX(${side * 102}%)`}], {duration: o, delay: DOORS[0]});   // a crack of light, then apart
        anim(list, half.lastChild, [{opacity: 0}, {opacity: 1, offset: 0.2}, {opacity: 1}], {duration: o, delay: DOORS[0]});   // the light on its leading edge
      }
      anim(list, door, [{opacity: 0}, {opacity: 1}], {duration: 70, delay: DOORS[0] - 70});
    }
    const lit = (e, kf) => anim(list, e, kf, {duration: END - DOORS[0], delay: DOORS[0], easing: 'ease-in'});
    const sc = (q, k, ky = k) => `scale(${f3(q * k)},${f3(q * ky)})`;
    lit(spill, [{opacity: 0, transform: sc(qs, 0.6)}, {opacity: 0.6, transform: sc(qs, 0.9), offset: 0.45}, {opacity: 1, transform: sc(qs, 1.15)}]);
    lit(floor, [{opacity: 0, transform: sc(qf, 1, 0.5)}, {opacity: 0.75, transform: sc(qf, 1, 0.9), offset: 0.45}, {opacity: 0.95, transform: sc(qf, 1, 1.1)}]);
    if (rays) lit(rays, [{opacity: 0, transform: `rotate(0deg) ${sc(qr, 0.8)}`}, {opacity: 0.55, transform: `rotate(4deg) ${sc(qr, 1)}`, offset: 0.45}, {opacity: 0.85, transform: `rotate(9deg) ${sc(qr, 1.2)}`}]);

    // ---- the speed: streaks rushing out from the doors, a glow growing out of them, then the gold light (rendered, or this) ----
    const q1 = small(st1, FX, FY, diag * 1.25, 0, 400), q2 = small(st2, FX, FY, diag * 1.7, 0, 400), qg = small(glow, FX, FY, diag * 0.9, 0, 300);
    st1.style.backgroundImage = st2.style.backgroundImage = `url("${streaks()}")`; st2.style.rotate = '17deg';
    anim(list, st1, [{opacity: 0, transform: sc(q1, 0.5)}, {opacity: 0.55, transform: sc(q1, 0.8), offset: 0.4}, {opacity: 0.9, transform: sc(q1, 1.35), offset: 0.8}, {opacity: 0, transform: sc(q1, 1.7)}], {duration: END - 260, delay: 260, easing: 'ease-in'});
    anim(list, st2, [{opacity: 0, transform: sc(q2, 0.4)}, {opacity: 0.35, transform: sc(q2, 0.7), offset: 0.45}, {opacity: 0.7, transform: sc(q2, 1.2), offset: 0.82}, {opacity: 0, transform: sc(q2, 1.6)}], {duration: END - 340, delay: 340, easing: 'ease-in'});
    anim(list, glow, [{opacity: 0, transform: sc(qg, 0.12)}, {opacity: 0.55, transform: sc(qg, 0.45), offset: 0.5}, {opacity: 1, transform: sc(qg, 1.6)}], {duration: END - 480, delay: 480, easing: 'cubic-bezier(.55,0,.85,.45)'});
    if (!gl) anim(list, wht, [{opacity: 0}, {opacity: 1}], {duration: WHITE[1] - WHITE[0], delay: WHITE[0], easing: 'cubic-bezier(.6,0,.9,.55)'});

    // ---- the sound and the buzz ----
    H.sfx('launch');
    timers.push(setTimeout(() => H.rumble(380), DOORS[0]));

    // ---- the peak: everything under the light goes back as it was (the matchmaking screen covers it now), then the light settles ----
    function restore() {
      for (const a of list) try { a.cancel(); } catch (err) {}
      list.length = 0;
      for (const e of made) if (e !== ov) e.remove();
      for (const [el, v] of styled) el.style.transformOrigin = v;
      styled.length = 0;
    }
    function peak() {
      if (over || peaked) return; peaked = true;
      restore();
      try { white(); } catch (err) { console.error(err); }
      const fade = [];
      if (!gl) fade.push(wht.animate([{opacity: 1}, {opacity: 0}], {duration: SETTLE, easing: 'cubic-bezier(.25,.55,.35,1)', fill: 'both'}));
      fade.push(glow.animate([{opacity: 1, transform: sc(qg, 1.6)}, {opacity: 0, transform: sc(qg, 2.4)}], {duration: SETTLE * 1.25, easing: 'cubic-bezier(.3,.5,.4,1)', fill: 'both'}));
      list.push(...fade);
      Promise.all(fade.map(a => a.finished)).catch(() => {}).then(finish);
      timers.push(setTimeout(finish, SETTLE * 1.25 + 400));   // (in case the page was hidden and the fades never ran)
    }
    function finish() {
      if (over) return; over = true;
      for (const t of timers) clearTimeout(t);
      for (const a of list) try { a.cancel(); } catch (err) {}
      ov.remove(); if (cur === me) cur = null; done({aborted: false});
    }
    timers.push(setTimeout(peak, END));
    let backT = 0;
    const me = cur = {
      white: P.white, done: P.done,
      get peaked() { return peaked; },
      abort() {                        // straight back to how it was, no light, no matchmaking screen
        if (over) return; over = true;
        for (const t of timers) clearTimeout(t);
        cancelAnimationFrame(backT);
        if (gl) M.door(null);
        restore(); for (const a of list) try { a.cancel(); } catch (err) {}
        ov.remove(); if (cur === me) cur = null;
        white(); done({aborted: true});
      },
      rewind() {                       // Cancel before the light peaks: the camera runs back out of the doorway to where it stood
        if (over || peaked) return Promise.resolve(false);
        if (rew) return rew.p;
        for (const tm of timers) clearTimeout(tm);
        timers = []; held = null;
        let fin = null; rew = {t: clock(), at: performance.now(), p: new Promise(r => { fin = r; })};
        for (const a of list) a.pause();
        const run = () => {            // every piece held at the clock's moment as it runs back
          if (over) return;
          const t = clock();
          for (const a of list) a.currentTime = t;
          if (t > 0) { backT = requestAnimationFrame(run); return; }
          me.abort(); fin(true);
        };
        run();
        timers.push(setTimeout(() => { if (!over) { me.abort(); fin(true); } }, rew.t / REW + 600));   // (a hidden page runs no frames)
        return rew.p;
      },
      seek(t) {                        // for the tests and stills: hold the cinematic at t ms after the press
        for (const tm of timers) clearTimeout(tm);
        timers = []; held = t;
        for (const a of list) { a.pause(); a.currentTime = t; }
      },
      get t() { return clock(); }
    };
    return me;
  }
  function back() {                    // Cancel on the matchmaking screen: the camera backs out of the doorway to where it stood, as that screen fades
    if ((cur && !cur.peaked) || !can()) return;
    const pg = U.$('pgHome'), wrap = pg.querySelector('.hm-bg'), G = HOMEBOT.geo(), wr = wrap.getBoundingClientRect();
    const fx = G.ox + AIM[0] * G.s, fy = G.oy + AIM[1] * G.s, FX = wr.left + fx, FY = wr.top + fy;
    const go = (el, x, y, k, fade) => {
      const b = {el, was: el.style.transformOrigin, live: true}; el.style.transformOrigin = `${f3(x)}px ${f3(y)}px`;
      b.a = el.animate([{transform: `scale(${k})`, opacity: fade ? 0 : 1}, {transform: 'none', opacity: 1}], {duration: 520, easing: 'cubic-bezier(.2,.7,.3,1)'});
      const end = () => { if (b.live) { b.live = false; el.style.transformOrigin = b.was; } }; b.a.finished.then(end, end);
      backs.push(b);
    };
    go(wrap, fx, fy, 1.22, false);
    for (const [sel] of LAYERS) {
      const el = document.querySelector(sel); if (!el || !el.getClientRects().length) continue;
      const r = el.getBoundingClientRect(); go(el, FX - r.left, FY - r.top, 1.35, true);
    }
  }
  return {can, play, back, get playing() { return cur; }, AIM, DOOR};
})());
