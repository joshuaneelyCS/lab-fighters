// FIGHT on Home: a glass tube drops out of the ceiling over your robot and onto its platform, seals it in, floats it up, and shoots
// it down through the platform's open hatch; then it stands there, "Searching for opponent" in its glass, till one is found. No other screen: it all
// happens in the lab you are standing in. js/ui/tube.js draws it; this file is the clock (seconds since the press):
//   0      FIGHT goes in; the bars and buttons slide away
//   .06    the tube's foot comes down into sight and jolts to a stop on its hoses: the robot looks up
//   .44    it drops. .66 it slams down round the robot: the room shakes, steam bursts from under it, the hoses whip
//   1.08   its first lock bites: a band of light runs down the glass, frost breathes over it and clears. 1.24 the second
//   1.32   the robot floats up off its feet and turns to you; 1.40 the hatch under it slides open and light pours up, brighter as it charges
//   2.62   it is drawn up; 2.79 shot down the tube and through the hatch; its light runs away under the floor toward you
//   3.09   the words rise in the glass. 3.42 all done: from here it waits
// It is timed to the owner's two recordings (index.html SMP: tfall, tshoot): the tube's fall starts on the slam, its two locks
// TUBELOCKS s into it; the charge starts so that its blast, TUBEBLAST s in, is the shot.
// Everything in the picture is worked out from the clock alone (at(t)), so it can be held at any moment (seek: tests, stills) and
// Cancel simply runs it backwards: the robot shoots back up, the tube lifts off it, Home is as it was. Only the hoses have a life
// of their own (js/ui/tube.js: points with weight), stepped in real time whichever way the clock runs.
//   LFUI.launch.init()          gets the tube ready in an idle moment on Home, and lets it go in matches
//   LFUI.launch.play({still, again, lost})   starts it; again: FIGHT AGAIN, the robot already sent off: the tube stands there searching, as still, and Home's buttons never show; null if it can't play here. still: no drop, just the tube and its words, faded in;
//     lost(): called if the phone takes the graphics away partway (Home is back as it was by then). It gives back:
//     .up (a promise: did it come up?), .done (a promise: the robot is away), .rewind() (a promise), .found(), .rest(ms) (no more
//     frames, and off the page after ms), .close() (Home as it was, at once), .seek(t), .t
LFUI.add('launch', (() => {
  const U = LFUI, A = window.LFAnim, TB = () => U.tube;
  const T = {look: 0.06, stop: 0.34, drop: 0.44, slam: 0.66, seal: 1.08, lock: 1.24, lift: 1.32, open: 1.40, wind: 2.62, shot: 2.79, gone: 3.00, words: 3.09, end: 3.42};
  const TUBELOCKS = [0.44, 0.60], TUBEBLAST = 1.83;           // (T.seal and T.lock are T.slam and these, less the 0.02 s its slam takes to hit)
  const TOP = 126, PEEK = 82, HIGH = 6.2, BACK = 2.8;         // the tube out of sight, and peeking in; how high the robot floats; how much faster Cancel runs
  const cl = v => v < 0 ? 0 : v > 1 ? 1 : v, S = Math.sin, X = Math.exp;
  const ss = (a, b, t) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); };
  const go = (a, b, t) => cl((t - a) / (b - a)), out3 = k => 1 - (1 - k) ** 3, mix = (a, b, k) => a + (b - a) * k;
  const hump = (t, at, w) => X(-(((t - at) / w) ** 2)), ring = (t, at, d, f) => t < at ? 0 : X(-(t - at) * d) * S((t - at) * f);
  let cur = null;

  // the steam, worked out once: each puff's birth, where it starts, where it goes
  const PUFFS = (() => {
    let s = 11; const r = () => (s = s * 16807 % 2147483647) / 2147483647, L = [];
    const round = (n, born, spread, o) => { for (let i = 0; i < n; i++) { const a = (i + r() * 0.8) / n * Math.PI * 2; L.push(Object.assign({born: born + r() * 0.05, a, spread: spread * (0.7 + r() * 0.6), life: 1.0 + r() * 0.7, seed: r() * 9, spin: r() * 6, turn: (r() - 0.5) * 1.6, r0: 23, z0: 1.5, rise: 5 + r() * 6, s0: 6, s1: 15 + r() * 6, k: 0.95}, o)); } };
    round(26, T.slam - 0.01, 30, {});                                                              // out from under it as it lands
    round(6, T.seal + 0.12, 15, {z0: 2.5, r0: 23.5, rise: 8, s0: 3.5, s1: 11, k: 0.75});                // its seals letting go of their air
    round(8, T.lock + 0.04, 9, {z0: 65, r0: 25, rise: 2, s0: 3, s1: 10, k: 0.6});
    round(14, T.gone - 0.08, 20, {rise: 6, s1: 16, k: 0.8});                                        // and as the robot is shot away
    return L;
  })();
  function steam(t) {
    const L = [];
    for (const p of PUFFS) {
      const age = t - p.born; if (age <= 0 || age >= p.life) continue;
      const u = age / p.life, d = p.r0 + p.spread * (1 - X(-age * 4.2)), a = p.a;
      L.push({x: S(a) * d, y: -Math.cos(a) * d * 0.9, z: p.z0 + p.rise * age, size: mix(p.s0, p.s1, out3(u)), a: p.k * ss(0, 0.06, u) * (1 - u) ** 1.6, seed: p.seed, age, spin: p.spin + p.turn * age});
    }
    return L.sort((a, b) => b.y - a.y);                         // (the far ones first)
  }

  // ---------- the whole thing at one moment ----------
  const tubeZ = t => {
    if (t < T.drop) return mix(TOP, PEEK, out3(go(T.look, T.stop, t))) - 2.6 * ring(t, T.stop - 0.06, 14, 34);
    if (t < T.slam) return PEEK * (1 - go(T.drop, T.slam, t) ** 2.1);
    const u = t - T.slam;                                       // it is heavy: one short hop, and down; another as it kicks
    return (u < 0.13 ? 1.5 * S(u / 0.13 * Math.PI) : 0) + (t > T.gone - 0.06 && t < T.gone + 0.12 ? 1.1 * S((t - T.gone + 0.06) / 0.18 * Math.PI) : 0);
  };
  const botZ = t => {
    const up = HIGH * ss(T.lift, T.wind - 0.1, t) + 0.5 * S((t - T.lift) * 3.1) * ss(T.lift + 0.2, T.lift + 0.7, t);
    const high = up + 1.6 * out3(go(T.wind, T.shot, t));
    return t < T.shot ? high : high - 84 * go(T.shot, T.gone, t) ** 2.1;
  };
  function pose(t, P0) {                                       // its moves are clips of js/moves.js (tube-...), one into the next
    const a = t - 0.08; let p = a < 0 ? P0 : A.sample('tube-alarm', Math.min(a, 1.5)); if (a >= 0 && a < 0.16) p = A.blend(P0, p, ss(0, 0.16, a));
    if (t > T.lift) p = A.mix(p, A.sample('tube-float', t - T.lift), ss(T.lift, T.lift + 0.5, t));
    if (t > T.wind) p = A.mix(p, A.sample('tube-shoot', Math.min(t - T.wind, 0.6)), ss(T.wind, T.wind + 0.07, t));
    return p;
  }
  // w: seconds it has been waiting (past the end); f: seconds since an opponent was found (or -1)
  function at(t, P0, turn, still) {
    const w = Math.max(0, t - T.end), z = still ? 0 : tubeZ(t), open = ss(T.open, T.open + 0.4, t), gone = t - T.gone, idle = ss(T.gone, T.gone + 0.6, t), beat = 0.5 + 0.5 * S(w * 2.1 - 1.57);
    const shake = 7 * X(-Math.max(0, t - T.slam) * 9) * (t > T.slam) + 4.5 * X(-Math.max(0, t - T.gone + 0.05) * 9) * (t > T.gone - 0.05) + (1.8 * X(-Math.max(0, t - T.seal) * 14) * (t > T.seal) + 2.2 * X(-Math.max(0, t - T.lock) * 14) * (t > T.lock)) + 1.1 * ss(T.open + 0.3, T.shot, t) ** 2 * (t < T.gone);
    const scan = (w % 2.8) / 1.25;                              // while it waits, a band of light climbs the glass now and then
    const o = {
      z, t, zoom: 1 + 0.045 * ss(0.3, 1.5, t) - 0.02 * ss(T.gone, T.end + 0.5, t) + 0.014 * X(-Math.max(0, t - T.slam) * 8) * (t > T.slam), dx: shake * S(t * 91), dy: shake * S(t * 73 + 1.3) * 0.8,
      vig: 1 - 0.5 * ss(0, 0.5, t), dim: 0.55 * ss(0.4, 1.3, t) - 0.1 * idle,
      open,
      ring: 0.85 * X(-Math.max(0, t - T.slam) * 3) * (t > T.slam) + 0.9 * open * (1 - idle) + idle * (0.30 + 0.12 * beat),
      pool: mix(0.28 * (1 - cl(z / 60)) + 0.10 * (t > T.slam), 0.80, open) * (1 - idle) + idle * (0.40 + 0.06 * beat),
      amber: 1 + 0.5 * X(-Math.max(0, t - T.stop + 0.1) * 5) * (t > T.stop - 0.1) + 0.6 * X(-Math.max(0, t - T.slam) * 5) * (t > T.slam) + 0.6 * X(-Math.max(0, t - T.lock) * 6) * (t > T.lock), cyan: 0.7 + 0.5 * ss(T.seal, T.seal + 0.3, t),
      shaft: (open * 0.75 + 0.55 * ss(T.open, T.shot, t)) * (1 - idle) + idle * (0.24 + 0.05 * beat) + 0.5 * hump(t, T.gone, 0.09), fall: mix(1.3, 2.6, idle),
      frost: 0.10 + 0.62 * ss(T.slam, T.seal + 0.14, t) * (1 - ss(T.seal + 0.2, T.open + 0.55, t)) + 0.22 * ss(T.gone - 0.05, T.gone + 0.1, t) * (1 - ss(T.gone + 0.1, T.gone + 0.9, t)),
      motes: open, flow: 0.34 * Math.max(0, Math.min(t, T.wind) - T.open) - 1.5 * Math.max(0, Math.min(t, T.gone) - T.wind) + 0.11 * Math.max(0, t - T.gone), rush: hump(t, T.shot + 0.1, 0.13),
      way: 175 * cl(gone / 0.6) ** 0.8, wayA: gone > 0 ? 1.15 * ss(0, 0.05, gone) * (1 - cl(gone / 0.62)) : 0,
      wordA: ss(T.words, T.words + 0.3, t), wordGo: out3(go(T.words, T.words + 0.42, t)),
      flash: 0.45 * X(-Math.max(0, t - T.slam) * 10) * (t > T.slam) + 0.95 * X(-Math.max(0, t - T.gone + 0.07) * 8) * (t > T.gone - 0.07),
      pulse: 0, pz: 0, warm: 0, word: 0, puffs: still ? null : steam(t), bot: null
    };
    if (t > T.seal && t < T.seal + 0.42) { o.pulse = 0.85; o.pz = mix(1.12, -0.12, go(T.seal, T.seal + 0.42, t)); }
    else if (t > T.shot - 0.08 && t < T.gone + 0.05) { o.pulse = 1.25; o.pz = mix(1.15, -0.2, go(T.shot - 0.08, T.gone + 0.05, t)); }
    else if (w > 0 && scan < 1) { o.pulse = 0.5 * S(scan * Math.PI); o.pz = mix(-0.1, 1.1, scan); }
    if (!still && t < T.gone + 0.02) {
      const k = ss(T.shot, T.gone, t);
      o.bot = {pose: pose(t, P0), z: botZ(t), turn: mix(turn, 0.06, ss(T.lift, T.lift + 0.75, t)) + 0.05 * S((t - T.lift) * 1.7) * open, lit: 0.95 * open, stretch: 1 + 0.42 * k, up: 0};
    }
    return o;
  }

  // ---------- Home ----------
  // A match hides the menus, and the Sandbox's arena stands where Home was: the tube can't be seen there, so all its memory goes back (js/ui/tube.js: free), and it is made again back on
  // Home, once the Chemical X has been poured (js/ui/pour.js) and nothing is over it. FIGHT pressed before then: it comes when it can (play)
  function init() {
    const sh = U.$('shell'), auto = !navigator.webdriver || /[?&]tube=1\b/.test(location.search); let nap = 0, wait = 0, home = 0, was = null;
    const off = () => sh.hidden || sh.classList.contains('sbm');   // (sbm: the Sandbox)
    const away = () => { clearTimeout(nap); if (!off() || !TB()) return; if (cur || TB().mounted) { nap = setTimeout(away, 1000); return; } TB().free(); };
    const prime = () => {
      const pg = U.$('pgHome'), P = U.pour; if (!TB() || !TB().possible || TB().ready) return;
      if (window.LOAD && LOAD.slow && !LOAD.done) return later(1500);                        // (the loading screen has it made in its turn: index.html, getReady)
      if (off() || !pg || !pg.classList.contains('on')) return later(4000);
      if (!home) home = performance.now();
      if (document.body.classList.contains('scov') || U.busy() || (P && (P.on || (P.due && performance.now() - home < 15000)))) return later(1500);
      TB().prepare();
    };
    const later = ms => { clearTimeout(wait); wait = setTimeout(() => (window.requestIdleCallback || (f => setTimeout(f, 600)))(prime, {timeout: 5000}), ms); };
    if (sh) new MutationObserver(() => { const o = off(); if (o === was) return; was = o; if (o) { home = 0; clearTimeout(wait); away(); } else if (auto) later(1200); }).observe(sh, {attributes: true, attributeFilter: ['hidden', 'class']});
    addEventListener('lf-away', () => { if (!cur && TB() && TB().ready && !TB().mounted) { TB().free(); clearTimeout(wait); } });       // (the app was put away: the tube too goes back, and is made again once you are)
    document.addEventListener('visibilitychange', () => { if (!document.hidden && auto && !off()) later(1000); });
    if (!auto) return;                                         // (the tests that aren't about it, without ?tube=1: it is made when FIGHT is pressed)
    later(1200);
  }
  // can it play? Only from the Home page with its hub up, on screen
  function can() {
    const pg = U.$('pgHome'), hub = U.$('hub');
    return !!TB() && TB().possible && !!A && document.visibilityState === 'visible' && !!pg && pg.classList.contains('on') && !!hub && !hub.hidden && typeof HOMEBOT !== 'undefined' && !!HOMEBOT.geo && !!HOMEBOT.geo();
  }

  function play(o = {}) {
    if (!can()) return null;
    if (cur) cur.close();
    const still = !!(o.still || o.again), pg = U.$('pgHome'), H = U.H, anims = [], timers = [];
    let cut = false, P0 = null, turn = 0.49, up = null, done = null, over = false, on = false, held = null, back = null, t0 = 0, last = 0, raf = 0, paced = 0, resting = false, hit = -1, stopped = false, was = -1;
    const P = {up: new Promise(r => { up = r; }), done: new Promise(r => { done = r; })};
    const now = () => performance.now() / 1000;
    const clock = () => held != null ? held : back ? Math.max(0, back.t - (now() - back.at) * BACK) : on ? (now() - t0) + (still ? T.end : 0) : 0;

    // FIGHT goes in, and Home's bars and buttons slide away (the compositor's work; held to the clock when it runs back)
    const slide = (sel, kf, at, ms) => { const e = document.querySelector(sel); if (!e || e.hidden) return; const a = e.animate(kf, {duration: ms, delay: at, fill: 'both', easing: 'cubic-bezier(.5,0,.8,.4)'}); anims.push(a); };   // (they go on the press itself, not once the tube is ready: a tube still being made left FIGHT standing there with CANCEL over it, the owner, 2026-12-22)
    const fade = [{opacity: 1}, {opacity: 0}];
    if (still) for (const s of ['#nav', '#resbar', '#hub', '#homeName', '#homeKeys', '#botTap']) slide(s, fade, 0, o.again ? 1 : 150);
    else {
      slide('#hub .hbattle', [{transform: 'none', filter: 'brightness(1)'}, {transform: 'scale(.9)', filter: 'brightness(1.5)', offset: 0.45}, {transform: 'scale(.94) translateY(20%)', filter: 'brightness(1)'}], 0, 190);
      slide('#hub', [{opacity: 1}, {opacity: 1, offset: 0.35}, {opacity: 0}], 0, 180); slide('#homeName', fade, 0, 160); slide('#homeKeys', fade, 0, 160); slide('#botTap', fade, 0, 120);
      slide('#nav', [{transform: 'none', opacity: 1}, {transform: 'translateY(150%)', opacity: 1, offset: 0.98}, {transform: 'translateY(150%)', opacity: 0}], 60, 300); slide('#resbar', [{transform: 'none', opacity: 1}, {transform: 'translateY(-130%)', opacity: 1}], 40, 280);
    }
    // what is heard and felt, each once, as the clock passes it
    const heard = [], play = (k, at) => () => { const q = H.play(k, {at: clock() > at ? at - clock() : 0}); if (q) heard.push(q); };   // (a late frame: it starts that far in, so its beats stay on the picture's)
    const cues = still ? [] : [[T.slam - 0.02, play('tfall', T.slam - 0.02)], [T.slam, () => H.rumble(220)], [T.shot - TUBEBLAST, play('tshoot', T.shot - TUBEBLAST)], [T.lock, () => H.rumble(60)], [T.shot + 0.06, () => H.rumble(300)]];

    function frame() {
      raf = 0; if (over || !on) return;
      const t = clock(), n = now(), dt = Math.min(0.1, Math.max(0, n - last)); last = n;
      if (held == null && !back && !cut) for (const c of cues) if (was < c[0] && t >= c[0]) { if (t - c[0] < 0.3) try { c[1](); } catch (e) {} }
      if (!TB().mounted) { const f = back && back.fin; close(); if (f) f(true); else if (o.lost) o.lost(); return; }
      was = t; show(t, dt);
      if (paced++ > 4) TB().pace(dt * 1000);
      if (back && t <= 0) { const f = back.fin; close(); f(true); return; }
      if (t >= T.end) done(true);
      if (!resting && held == null) raf = requestAnimationFrame(frame);
    }
    function show(t, dt) {
      if (!still && (back || held != null)) for (const a of anims) { a.pause(); a.currentTime = Math.min(t * 1000, 600); }
      const s = at(t, P0, turn, still);
      if (hit >= 0) {                                          // an opponent: the light in the glass turns to gold
        const f = now() - hit; s.warm = ss(0, 0.16, f); s.word = f > 0.07 ? 1 : 0; s.wordA *= f < 0.07 ? 1 - f / 0.07 : ss(0.07, 0.15, f); s.wordGo = 1 + 0.05 * ring(f, 0.07, 9, 26);
        s.flash += 0.85 * X(-f * 6); s.shaft += 0.7 * X(-f * 3) + 0.3; s.pool += 0.35; s.pulse = 1.1 * cl(1 - f / 0.45); s.pz = mix(-0.1, 1.15, cl(f / 0.4)); s.ring = 0.9;
      }
      TB().step(dt, s.z); TB().draw(s);
    }
    function begin(ok) {
      if (over) return;
      if (!ok || !TB().mount(pg, U.$('botTap'))) { up(false); done(false); close(); return; }
      const g = HOMEBOT.geo(); P0 = (HOMEBOT.rig && HOMEBOT.rig()) || A.sample('idle', 0); turn = g ? g.turn : turn;
      if (TB().at !== (still ? 0 : TOP)) TB().reset(still ? 0 : TOP);
      on = true; t0 = last = now(); TB().canvas.classList.toggle('fade', still);
      show(clock(), 0); HOMEBOT.hold(true); up(true);
      raf = requestAnimationFrame(frame);
      timers.push(setTimeout(() => done(true), (still ? 0.3 : T.end) * 1000 + 250));   // (a hidden page runs no frames)
    }
    // Home exactly as it was
    function close() {
      if (over) return; over = true; stopped = true; cancelAnimationFrame(raf); timers.forEach(clearTimeout);
      for (const a of anims) a.cancel();
      if (on) { HOMEBOT.hold(false); TB().unmount(); const tb = TB(); setTimeout(() => { if (!tb.mounted && tb.ready) tb.reset(TOP); }, 300); }   // (its hoses back at rest up there, ready for next time)
      if (cur === me) cur = null; up(false); done(false);
    }
    function rewind() {                                        // Cancel: the clock runs back to the press
      if (over) return Promise.resolve(false); if (back) return back.p;
      if (!on || still || resting) {                           // (it isn't up yet, or nothing fell: just away)
        if (on) TB().canvas.classList.add('away');
        for (const a of anims) if (still) a.reverse();
        return new Promise(r => setTimeout(() => { close(); r(true); }, on ? 200 : 0));
      }
      let fin = null; const t = Math.min(clock(), T.end); held = null; back = {t, at: now(), p: new Promise(r => { fin = r; })}; back.fin = fin;
      for (const q of heard) H.hush(q, 0.05);
      if (t > T.slam) H.sfx('tubeBack');
      if (!raf) raf = requestAnimationFrame(frame);
      timers.push(setTimeout(() => { if (!over) { close(); fin(true); } }, t / BACK * 1000 + 900));
      return back.p;
    }
    const me = cur = {
      up: P.up, done: P.done, rewind, close, still,
      found() { if (over || !on || hit >= 0) return; hit = now(); if (!raf && !resting) raf = requestAnimationFrame(frame); },
      cut() { if (cut || over) return; cut = true; for (const q of heard) H.hush(q, 0.12); },   // the versus comes up before the robot is away: the rest of it isn't heard
      rest(ms) { resting = true; cancelAnimationFrame(raf); raf = 0; timers.push(setTimeout(() => { if (!over && on) TB().unmount(); }, ms)); },   // (under the versus: the last picture stays till its panels have closed over it, then its memory goes back)
      seek(t) { if (!on) return; held = t; cancelAnimationFrame(raf); raf = 0; TB().reset(tubeZ(0)); for (let k = 0; k < t; k += 1 / 60) TB().step(1 / 60, still ? 0 : tubeZ(k)); show(t, 0); },   // (tests and stills: held at t, the hoses as they would be)
      get t() { return clock(); }, get on() { return on; }, get backing() { return !!back; }
    };
    if (TB().ready) begin(true);
    else { let w = setTimeout(() => { w = 0; begin(false); }, 4000); TB().prepare().then(ok => { if (w) { clearTimeout(w); begin(ok); } }); }
    return me;
  }
  return {init, can, play, T, TUBELOCKS, TUBEBLAST, at, get playing() { return cur; }};
})());
