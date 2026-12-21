// Getting credits: they fall, one solid plate for each, onto a floor you can't see, and you feel the weight of them (the owner,
// 2026-12-16: "30 credits fall... the weight of each of these metallic rose gold bars falling down is what's going to be satisfying").
// Then a light passes over the heap, and it flies into your balance. Anything that pays credits out gets it, through
// LFUI.flyCoins (common.js); a specimen case, through its credits beat (index.html: kitNext).
//   LFUI.credits.can()                      can it be shown here? (a phone with no WebGL2, or one set to less motion: no; flyCoins does it the old way)
//   LFUI.credits.drop(n, {chip, base, done})    n credits. chip: the balance they fly to (none: they leave by the top), base: what it
//                                           showed before; away: what they sound like as they go (a case has its own); done: once it all is there. Returns {finish()}: straight to the end
//   .warm()                                 gets it ready ahead of time, without holding anything up; .likely(): can(), without waiting to be sure
// A tap hurries them along (on the heap lying there: takes it), and the next one skips the rest, your balance right at once, and on to whatever
// comes next (the owner, 2026-12-19: "if someone's quickly tapping, the next tap should skip the animation of the coins entirely"). How they fall: js/core/heap.js; how they look:
// js/ui/credits-gl.js; what happens when, the sound and the taps in your hand: here. They sound like the owner's
// click, made into many (knock()), all at one pitch: each blow is its own by how hard it was, what overlaps it, on the floor or on metal, left or right.
LFUI.add('credits', (() => {
  const U = LFUI, MOST = 100;                                  // the most plates at once: for more credits than that, each stands for a few
  const T = {lead: 0.12, hold: 0.62, sweep: 0.6, fly: 0.44, spread: 0.42, fade: 0.2, hurry: 3.4};   // seconds; hurry: how many times faster after a tap
  const ROSE = [1, 0.62, 0.46], HOT = [1, 0.84, 0.7];
  const G = () => U.creditsGL, clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  let cur = null, off = false, hold = false, tired = false;    // tired: this phone couldn't keep up, so it isn't asked again (until the app is next opened)

  // ---------- sound: the owner's click (two metal bars touching), made into a set of hits ----------
  // tools/credit_clicks.py takes their one recording apart into 23: their recording and nothing else, all at its own pitch (they are all the same metal), each with the bars touching its own way. They come one
  // after another in one sound (CREDITHITS in index.html), SLOT seconds each: on other credits, on the floor, settling, and the last one's slam
  const SLOT = 0.5, KIT = {metal: 12, floor: 4, tick: 6, slam: 1}, LOUD = {heap: 1.9, last: 1.1}, ROOM = {wet: 1, s: 0.75, dies: 0.13, late: 0.009};   // ROOM: a touch of echo round them (the owner, 2026-12-21: "increase the reverb just a tiny bit"): how much, how long, how soon it dies away, how late it comes
  const SND = {ac: null, kit: null, was: {}, bus: null, big: null, live: 0, last: 0};
  const recorded = () => U.H && U.H.buf ? U.H.buf('credit') : null;   // (null: not there yet, and on its way)
  function sounds(A) {                                         // cut apart, once; false until the recording is there
    if (SND.ac === A.ac) return true; const all = recorded(); if (!all) return false;
    const ac = A.ac, sr = all.sampleRate, d = all.getChannelData(0), kit = {}; let t0 = 0, n = 0; while (t0 < d.length && Math.abs(d[t0]) < 0.12) t0++;   // (where the first begins: a decoder may put a little silence before it)
    for (const [k, many] of Object.entries(KIT)) kit[k] = Array.from({length: many}, () => {
      const from = Math.max(0, Math.round(t0 + n++ * SLOT * sr - sr * 0.001)); let to = Math.min(d.length, from + Math.round((SLOT - 0.012) * sr)); while (to > from + sr * 0.05 && Math.abs(d[to - 1]) < 0.003) to--;   // (no longer than it can be heard, so many can overlap)
      const b = ac.createBuffer(1, to - from, sr), o = b.getChannelData(0), ease = sr * 0.0005, out = sr * 0.01; o.set(d.subarray(from, to)); for (let i = 0; i < ease; i++) o[i] *= i / ease; for (let i = 0; i < out; i++) o[o.length - 1 - i] *= i / out; return b;
    });
    const c = ac.createDynamicsCompressor(); c.threshold.value = -15; c.knee.value = 10; c.ratio.value = 5; c.attack.value = 0.002; c.release.value = 0.09;   // (many at once stay one sound, no louder than the game's others; the last one's weight goes past it)
    const g = ac.createGain(), big = ac.createGain(); g.gain.value = LOUD.heap; c.connect(g); g.connect(A.out); big.gain.value = LOUD.last; big.connect(A.out);
    const room = ac.createConvolver(), wet = ac.createGain(), wait = ac.createDelay(0.1); room.buffer = echo(ac); wet.gain.value = ROOM.wet; wait.delayTime.value = ROOM.late; g.connect(wait); big.connect(wait); wait.connect(room); room.connect(wet); wet.connect(A.out);
    Object.assign(SND, {ac, kit, was: {}, bus: c, big, room, wet, live: 0}); return true;
  }
  function echo(ac) {                                          // a small hard room, as a convolver hears it: their own clicks thrown back from its walls, duller the later they come, and never twice the same left and right. It has no sound of its own
    const sr = ac.sampleRate, n = Math.round(ROOM.s * sr), b = ac.createBuffer(2, n, sr);
    for (let c = 0; c < 2; c++) { const d = b.getChannelData(c); let v = 0; for (let i = 0; i < n; i++) { const t = i / sr, k = 0.75 * Math.exp(-t / 0.2); v += ((Math.random() * 2 - 1) - v) * (0.12 + k); d[i] = v * Math.exp(-t / ROOM.dies) * Math.min(1, t / 0.004) * Math.min(1, (n - i) / (0.05 * sr)); } }
    return b;
  }
  function pick(k) {                                           // one of a set: any but the ones heard last, so no two alike come close together
    const set = SND.kit[k], was = SND.was[k] || (SND.was[k] = []), left = set.map((_, i) => i).filter(i => !was.includes(i)), i = left[Math.floor(Math.random() * left.length)];
    was.push(i); if (was.length > set.length * 0.6 || was.length >= set.length) was.shift(); return set[i];
  }
  function play(buf, vol, pan, o = {}) {                       // o.soft: 0-1, a little duller the softer it was struck; o.at: s from now; o.must: heard even in a crowd. Never faster or slower: every credit is the same bar, so they all have the one pitch (the owner)
    const ac = SND.ac, to = o.to || SND.bus, soft = o.soft || 0; if (SND.live > (o.must ? 44 : 26) && to === SND.bus) return; const s = ac.createBufferSource(), g = ac.createGain(); s.buffer = buf; g.gain.value = vol;
    let end = g; if (soft > 0.25) { const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.Q.value = 0.3; f.frequency.value = 16000 * Math.pow(0.45, soft); s.connect(f); f.connect(g); } else s.connect(g);
    if (ac.createStereoPanner) { end = ac.createStereoPanner(); end.pan.value = clamp(pan, -0.7, 0.7); g.connect(end); } end.connect(to); SND.live++; s.onended = () => { SND.live--; end.disconnect(); }; const t = ac.currentTime + (o.at || 0); s.start(o.at ? t : 0);
    if (o.short) { g.gain.setValueAtTime(vol, t + 0.07); g.gain.setTargetAtTime(0, t + 0.07, 0.045); s.stop(t + 0.3); }   // (many at once would ring on as one long note)
  }
  // one blow. What makes each its own is how loud it is, and what sounds over it: most land on a credit that shifts against the next, so one
  // or two softer ones follow so close that they overlap
  function knock(C, e, last) {
    const A = U.H && U.H.audio && U.H.audio(); if (!A || !sounds(A)) return; const now = A.ac.currentTime, k = clamp(e.v / 19, 0, 1), soft = !e.first, pan = e.x / C.heap.a * 0.6;
    if (soft && (k < 0.07 || now - SND.last < 0.012)) return; SND.last = now;
    if (last) return play(SND.kit.slam[0], 1, 0, {to: SND.big});
    const few = C.heap.landed < 4, hard = few ? 0.75 + Math.random() * 0.35 : 0.28 + 0.92 * Math.pow(Math.random(), 1.2);   // (the first few, by themselves, all land well; then some hard, most less so)
    const set = soft && k < 0.45 ? 'tick' : e.floor ? 'floor' : 'metal', vol = (soft ? 0.4 : 0.62) * Math.pow(k, soft ? 1.1 : 0.8) * hard / (1 + C.heap.up * 0.035), dull = 1 - k * Math.min(1, hard + 0.15);
    const short = C.heap.up > 10 || soft; play(pick(set), vol, pan, {soft: dull, must: !soft, short});
    if (soft || C.heap.landed < 2) return; let at = 0, v = vol; const room = C.heap.up > 14 ? 0.45 : 1;   // (in a downpour they overlap by themselves)
    for (let i = Math.random() < 0.35 * room ? 2 : Math.random() < 0.8 * room ? 1 : 0; i > 0; i--) { at += 0.008 + Math.random() * 0.04; v *= 0.3 + Math.random() * 0.4; play(pick(Math.random() < 0.5 ? 'metal' : 'tick'), v, pan + (Math.random() - 0.5) * 0.5, {soft: Math.min(1, dull + 0.25), at, short}); }
  }
  function clink() {                                           // one landing in your balance: a light touch of the same bars. (There were chimes as the light passes over the heap, and a beep for each here: "I still hear the toned sound", the owner, 2026-12-17. No notes in any of this: only their recording)
    const A = U.H && U.H.audio && U.H.audio(); if (A && sounds(A)) play(pick('tick'), 0.16 + Math.random() * 0.2, (Math.random() - 0.5) * 0.4, {soft: Math.random() * 0.5, short: true});
  }

  // ---------- the show ----------
  const can = () => { try { return !off && !tired && !U.reduce() && !!window.LFHeap && G().possible && !document.hidden && G().prepare(); } catch (err) { return false; } };
  const likely = () => !off && !tired && !U.reduce() && !!window.LFHeap && G().possible && !G().failed;   // can(), as far as can be told without waiting for anything
  const warm = () => { if (likely()) { G().warm(); recorded(); } };
  function drop(n, o = {}) {
    if (cur) cur.finish(); recorded(); n = Math.max(1, Math.round(n)); const m = Math.min(n, MOST), el = U.el(`<div class="ct" role="status" aria-label="${U.fmt(n)} Credits"><i class="ct-bg"></i></div>`);
    document.body.appendChild(el);
    if (!G().mount(el)) { el.remove(); if (o.done) o.done(); return {finish() {}}; }
    const r = LFHeap.room(m), v = G().size(r.a, r.b), C = cur = {n, m, o, el, t: 0, last: 0, acc: 0, raf: 0, speed: 1, phase: 'fall', t1: 0, heap: LFHeap.make({n: m, a: r.a, b: r.b, top: v.top, seed: o.seed || 1 + Math.floor(Math.random() * 1e6)}), pop: 1, popV: 0, sy: 0, sv: 0, sx: 0, buzz: 0, rings: [], bits: [], stars: [], off: null, shown: 0, got: 0, taps: 0, over: false};
    C.finish = () => end(C); requestAnimationFrame(() => el.classList.add('on'));
    el.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); hurry(C); });
    el.addEventListener('click', e => e.stopPropagation());
    if (!hold) C.raf = requestAnimationFrame(t => frame(C, t));
    return {finish: C.finish, el};
  }
  function hurry(C) {
    if (C.over) return; if (C.taps++) return cut(C); if (C.phase === 'fall') { if (C.heap.landed < C.m) C.speed = T.hurry; else lift(C); } else if (C.phase === 'rest') lift(C); else C.speed = 2;
  }
  function cut(C) {                                            // a second tap: they are in (its layer takes one more quick tap as it fades, so that none falls on what is under it)
    C.el.classList.add('cut'); end(C); if (C.chip && C.chip.isConnected) { U.bump(C.chip); clink(); } if (U.H) U.H.buzz(15);
  }
  const count = (C, k) => k >= C.m ? C.n : Math.round(C.n * k / C.m);
  function hit(C, e) {                                         // a blow: heard, felt and seen, all by how hard it was
    const last = e.first && C.heap.landed === C.m && C.m > 4, k = clamp(e.v / 19, 0, 1), H = U.H, now = performance.now();
    knock(C, e, last);
    if (e.first) {
      C.popV += last ? 5.5 : 2.2; C.sv += (last ? 260 : 70 + 60 / Math.sqrt(C.heap.landed)) * k * C.size; C.sx += (Math.random() - 0.5) * (last ? 7 : 2.2) * k;
      if (H && (last || now - C.buzz > 55)) { C.buzz = now; H.buzz(last ? 70 : k > 0.75 && C.heap.landed < 6 ? 28 : 12); }
      if (e.floor || last) { C.rings.push([e.x, e.z, 0, last ? 1 : 0.5 * k]); if (C.rings.length > 6) C.rings.shift(); }
    }
    if (k > 0.35) {
      if (C.stars.length < 14) C.stars.push({x: e.x, y: e.y + 0.02, z: e.z, t: 0, life: last ? 0.34 : 0.2, s: (last ? 1.5 : 0.75) * k, r: Math.random() * 0.8});
      for (let i = Math.round((last ? 26 : 4) * k); i > 0 && C.bits.length < 120; i--) { const a = Math.random() * 6.283, s = (1 + Math.random() * 3.4) * (last ? 1.4 : 1); C.bits.push({p: [e.x, e.y + 0.03, e.z], v: [Math.cos(a) * s, 1.5 + Math.random() * 4.2, Math.sin(a) * s], t: 0, life: 0.22 + Math.random() * 0.3, s: 0.035 + Math.random() * 0.04}); }
    }
  }
  function step(C, dt) {                                       // dt: seconds gone by
    const h = C.heap; C.t += dt; C.size = clamp(G().view.px / 120, 0.6, 1.3);
    if (C.t > T.lead && C.phase !== 'fly') { C.acc = Math.min(C.acc + dt * C.speed, 0.12); while (C.acc >= LFHeap.DT && !h.still) { C.acc -= LFHeap.DT; h.step(); for (const e of h.hits) hit(C, e); } if (h.still) C.acc = LFHeap.DT; }
    if (C.phase === 'fall' && h.landed === C.m && (h.still || h.t - h.last > 0.55)) { C.phase = 'rest'; C.t1 = C.t; C.speed = 1; }
    else if (C.phase === 'rest' && C.t - C.t1 > T.hold + 0.12) lift(C);
    else if (C.phase === 'fly') fly(C, dt);
    for (let left = dt; left > 0; left -= 1 / 240) { const q = Math.min(left, 1 / 240); C.sv -= (C.sy * 900 + C.sv * 26) * q; C.sy += C.sv * q; C.popV -= ((C.pop - 1) * 420 + C.popV * 24) * q; C.pop += C.popV * q; } C.sx *= Math.exp(-dt * 14);
    for (const g of C.rings) g[2] += dt; C.rings = C.rings.filter(g => g[2] < 0.5);
    for (const b of C.bits) { b.t += dt; b.v[1] -= 13 * dt; for (let i = 0; i < 3; i++) b.p[i] += b.v[i] * dt; if (b.p[1] < 0.02 && b.v[1] < 0) { b.p[1] = 0.02; b.v[1] *= -0.35; } } C.bits = C.bits.filter(b => b.t < b.life);
    for (const s of C.stars) s.t += dt; C.stars = C.stars.filter(s => s.t < s.life);
  }
  function paint(C) {
    const g = G(), h = C.heap, k = clamp(C.acc / LFHeap.DT, 0, 1), f = C.phase === 'fly' ? clamp(1 - (C.t - C.t1) / 0.3, 0, 1) : clamp(C.t / 0.25, 0, 1); g.size(h.a, h.b);
    if (C.phase === 'fall') for (const B of h.bodies) if (B.in && !B.down && B.v[1] < -6) { const p = B.p0, q = B.p; g.put('streak', p[0] + (q[0] - p[0]) * k, p[1] + (q[1] - p[1]) * k + 0.62, p[2] + (q[2] - p[2]) * k, 1.3, {c: ROSE, a: clamp((-B.v[1] - 6) / 60, 0, 0.16), w: 0.36}); }
    for (const b of C.bits) { const a = 1 - b.t / b.life; g.put('glow', b.p[0], b.p[1], b.p[2], b.s * (0.6 + a), {c: HOT, a: a * 1.3}); }
    for (const s of C.stars) { const u = s.t / s.life, a = (1 - u) * (1 - u); g.put('star', s.x, s.y, s.z, s.s * (0.55 + 0.6 * u), {c: HOT, a, rot: s.r}); g.put('glow', s.x, s.y, s.z, s.s * 0.8, {c: ROSE, a: a * 0.5}); }
    if (C.trail) for (const t of C.trail) g.put('glow', t.p[0], t.p[1], t.p[2], t.s, {c: ROSE, a: t.a});
    const sw = C.phase === 'rest' ? -1.25 + 2.5 * clamp((C.t - C.t1 - 0.04) / T.sweep, 0, 1) : -3, say = C.phase === 'fly' ? C.n : count(C, h.landed);
    g.draw({heap: h, k, off: C.off, shake: [C.sx, C.sy], text: say ? '+' + U.fmt(say) : '', pop: C.pop * (C.phase === 'fly' ? 0.7 + 0.3 * f : 1), a: C.phase === 'fly' ? f : 1, floor: f, rings: C.rings, sweep: sw});
  }
  // ---------- into your balance ----------
  const qmul = (p, q) => [p[3] * q[0] + p[0] * q[3] + p[1] * q[2] - p[2] * q[1], p[3] * q[1] - p[0] * q[2] + p[1] * q[3] + p[2] * q[0], p[3] * q[2] + p[0] * q[1] - p[1] * q[0] + p[2] * q[3], p[3] * q[3] - p[0] * q[0] - p[1] * q[1] - p[2] * q[2]];
  const FACE = (a => [Math.sin(a / 2), 0, 0, Math.cos(a / 2)])((90 - 42) * Math.PI / 180);   // a plate turned to face you
  function purse(C) {                                          // the balance they go to, and what it showed before
    if (C.chip !== undefined) return; C.chip = C.o.chip && C.o.chip.isConnected && C.o.chip.getBoundingClientRect().width ? C.o.chip : null; C.b = C.chip && C.chip.querySelector('b'); C.base = C.o.base != null ? C.o.base : C.b ? +C.b.textContent.replace(/[^0-9]/g, '') || 0 : 0;
  }
  function lift(C) {                                           // the heap lets go of the floor: the top ones first, one after another
    if (C.over || C.phase === 'fly') return; C.phase = 'fly'; C.t1 = C.t; C.speed = 1; C.el.classList.add('go'); C.trail = []; purse(C);
    const r = C.chip && C.chip.getBoundingClientRect(), v = G().view; C.to = r ? {x: r.left + Math.min(18, r.width / 2), y: r.top + r.height / 2} : {x: v.w / 2, y: -60}; const d = v.far * 0.86; C.end = G().back(C.to.x, C.to.y, d); C.endS = r ? 24 / (v.f / d) : 0.5;
    const order = C.heap.bodies.map(B => B).sort((p, q) => q.p[1] - p.p[1]), gap = Math.min(0.03, T.spread / C.m); C.off = [];
    order.forEach((B, i) => { B.in = true; C.off[B.i] = {p: B.p.slice(), q: B.q.slice(), s: 1, from: B.p.slice(), q0: B.q.slice(), at: i * gap, side: (Math.random() - 0.5) * 1.1, spin: (Math.random() < 0.5 ? -1 : 1) * (1 + Math.random()) * Math.PI, home: false}; });
    const H = U.H; if (H) { if (C.o.away) C.o.away(); else if (H.sfx) H.sfx('kitOut'); H.buzz(15); }
  }
  function fly(C, dt) {
    const t = (C.t - C.t1) * C.speed; C.trail.length = 0; let left = 0;
    for (const o of C.off) {
      if (!o || o.home) continue; const u = clamp((t - o.at) / T.fly, 0, 1); left++;
      const e = u * u * (2.2 - 1.2 * u), up = Math.sin(Math.PI * Math.min(1, u * 1.15)) * 0.5, s = 1 + (C.endS - 1) * Math.pow(u, 1.5), w = Math.min(1, u * 1.6), q = [0, 1, 2, 3].map(i => o.q0[i] * (1 - w) + FACE[i] * w * (o.q0[0] * FACE[0] + o.q0[3] * FACE[3] < 0 ? -1 : 1)), a = o.spin * u * (1 - u) * 1.2;
      for (let i = 0; i < 3; i++) o.p[i] = o.from[i] + (C.end[i] - o.from[i]) * e; o.p[0] += o.side * Math.sin(Math.PI * u); o.p[1] += up * (1 - u); o.q = qmul(q, [0, Math.sin(a / 2), 0, Math.cos(a / 2)]); o.s = s;
      if (u > 0.25) C.trail.push({p: o.p.slice(), s: 0.9 * s, a: 0.16 * Math.sin(Math.PI * u)});
      if (u >= 1) { o.home = true; o.s = 0; left--; arrive(C); }
    }
    if (!left) end(C);
  }
  function arrive(C) {                                         // one is in: your balance goes up by what it stands for
    C.got++; const now = performance.now(), v = count(C, C.got); if (C.b && C.b.isConnected) U.setText(C.b, C.b.dataset.short ? U.short(C.base + v, +C.b.dataset.short) : U.fmt(C.base + v));
    if (now - (C.tick || 0) < 45 && C.got < C.m) return; C.tick = now; if (C.chip) { U.bump(C.chip); U.burst(C.to.x, C.to.y, {n: 5, v0: 50, v1: 190, g: 160, life: 0.2, s0: 4, s1: 10, colors: U.CREDIT}); } if (C.chip) clink();
  }
  function end(C) {
    if (C.over) return; C.over = true; cancelAnimationFrame(C.raf); if (cur === C) cur = null; G().unmount(); C.el.classList.remove('on'); C.el.classList.add('out'); setTimeout(() => C.el.remove(), 220);
    purse(C); if (C.b && C.b.isConnected) U.setText(C.b, C.b.dataset.short ? U.short(C.base + C.n, +C.b.dataset.short) : U.fmt(C.base + C.n)); if (C.o.done) C.o.done();
  }
  function frame(C, now) {
    if (C.over) return; const gone = C.last ? Math.max(0, (now - C.last) / 1000) : 1 / 60, dt = Math.min(gone, 0.1); C.last = now;
    C.slow = C.t > 0.3 && dt > 0.024 ? (C.slow || 0) + 1 : Math.max(0, (C.slow || 0) - 0.25); if (C.slow > 8) { C.slow = 0; G().ease(); }   // (it can't keep up: a little less sharp)
    C.late = (C.late || 0) + Math.min(gone - dt, 0.4); if (C.late > 1.5 && !hold) { tired = true; return end(C); }   // (nor then: yours at once, rather than a fall that drags on)
    if (G().lost) return end(C);                               // (the phone took the graphics away: the credits are yours all the same)
    if (!hold) { step(C, dt); if (!C.over) paint(C); } if (!C.over) C.raf = requestAnimationFrame(t => frame(C, t));
  }
  document.addEventListener('visibilitychange', () => { if (document.hidden && cur) end(cur); });   // put away meanwhile: it is all there when you are back
  return {can, likely, warm, drop, T, MOST, get cur() { return cur; }, set off(v) { off = !!v; }, get off() { return off; }, get tired() { return tired; }, hurry: () => { if (cur) hurry(cur); },
    get hold() { return hold; }, set hold(v) { hold = !!v; }, step(sec, fps = 60) { for (let i = 0, n = Math.round(sec * fps); i < n && cur; i++) step(cur, 1 / fps); if (cur) paint(cur); },   // tests: its clock stopped, and moved on by hand
    sounds: A => { sounds(A); return SND; }, knock, clink};
})());
