// Choosing your specialization (Alpha 2.0): a wheel of eight characters, one for each class (js/core/classes.js), and you swipe it round to the one that is you. In front stands the
// lab's own white robot in that class's aura, its specimen beside it, the two of them busy with something only they would do; under them its name, a line about it, the four
// constructs it starts with (one the owner hasn't designed yet has a strip of tape across it: MISSING) and CHOOSE.
//
//   LFUI.spec.first()     a new player, who hasn't one yet: it comes up as the first thing on Home. Dr. Sky introduces three of them (LF_CONFIG.school.meet), each coming round to the front as
//                         she does, and says to choose (js/ui/hub.js asks, each time Home is drawn). There is no
//                         way past it but choosing. In a test's browser only with ?spec in the address.
//   LFUI.spec.open()      again later, from the Specialization key at the top of the Lab: with a way out
//
// The wheel is drawn by the 3D arena's own renderer (LFArena3D.wheel: tools/arena3d/wheel.mjs), its canvas borrowed while this is open: never a second one. Without 3D (or until it is
// ready) the robot's portrait stands in the class's light, and everything else works the same. What the characters do is js/moves.js's 'spec-<class>'; what their specimens, props and auras do
// meanwhile is SCENES here, on the same clock.
LFUI.add('spec', (() => {
  const U = LFUI, L = window.LFClass ? LFClass.CLASSES : [], N = L.length, S = Math.sin, PI = Math.PI, cl = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mod = (v, n) => ((v % n) + n) % n;
  const ramp = (a, b, t) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); }, mixn = (a, b, k) => a + (b - a) * k;
  const hit = (t, at, len, rise = 0.06) => t < at || t > at + len ? 0 : t < at + rise ? (t - at) / rise : (1 - (t - at - rise) / (len - rise)) ** 2;      // up at once, away over len
  const arc = (t, at, len, h) => t > at && t < at + len ? 4 * h * ((t - at) / len) * (1 - (t - at) / len) : 0;                                           // a hop h high
  const LINES = {kinetic: 'Hit first. Shrug later.', fluid: 'Go with the flow.', thermal: 'This is fine. Mostly.', cryogenic: 'Never breaks a sweat.', biotic: 'Be kind. Grow teeth.', reactive: 'What’s the worst that could happen?', charge: 'Eight coffees in.', mineral: 'Unmoved. Flawless.'};

  // what Dr. Sky says of each, should she be the one to introduce it: what it does that the others don't ({kinetic}: its sign and name)
  const MEET = {kinetic: '{kinetic} gives back every hit it takes.', fluid: '{fluid} is hard to stop. It flows on round you.', thermal: 'Break a {thermal} wall, and out hops a Molten Kangaroo.', cryogenic: '{cryogenic} slows them down, then freezes them.',
    biotic: '{biotic} grows. Leave it alone and you’ll be sorry.', reactive: '{reactive} plays dirty. Acid, stolen powers, mutations...', charge: '{charge} is fast. Its bolts jump from one target to the next.', mineral: '{mineral} is the hardest of all to break.'};

  // ---------- what goes on round each of them: t is where its robot is in its clip ----------
  // pal: its specimen (x: to the right, y: toward you, z: up, on a round floor 26 across the radius; yaw π: facing you); aura: {k: how strong, flare}; things(t, hold): what it holds or has by it;
  // yes: the clip it answers with when it is chosen; still: the moment shown to somebody who wants no movement
  const BX = -8, AT = Math.PI * -0.78;      // where the robot stands; a specimen at its left, turned half to it and half to you
  const SCENES = {
    kinetic: {yes: 'fistpump', still: 6.8, aura: t => ({k: 1, flare: 0.75 * hit(t, 4.9, 0.9) + 0.3 * hit(t, 2.68, 0.5)}),
      pal(t) {                               // the Slinky, shoved over by nothing but air: a flip toward you, a turn on the spot, and a flip back
        const s = 0.8, step = 26 * s, a = ramp(4.98, 5.75, t), b = ramp(7.35, 8.1, t), y = -9 + step * (a - b), n = (1 - ramp(1.7, 2, t)) * Math.pow(Math.max(0, S((t / 0.6) * PI)), 2);
        return {x: 15.5, y, yaw: a < 1 ? PI * ramp(0.1, 0.7, t) : PI + PI * ramp(6.1, 6.8, t), roll: 0.05 * S(t * PI / 0.6) * n, s, pose: {walk: 26 * (a < 1 ? a : b), go: a > 0 && a < 1 || b > 0 && b < 1 ? 1 : 0, fast: 0.5}};
      }},
    fluid: {yes: 'bow', still: 8.6, aura: t => ({k: 1, flare: 0.35 * ramp(6.9, 7.8, t) * (1 - ramp(10.2, 11.2, t))}),
      pal(t) {                               // the Water Bear does as its teacher does: sways, bows, and is lifted off the floor too
        const c = 1 - ramp(3, 3.8, t) + ramp(11.4, 12, t), up = ramp(7.0, 7.9, t) * (1 - ramp(10.3, 11.1, t)), w = Math.cos(t * PI / 1.5);
        return {x: 15.5 + 1.6 * w * c, y: 5, z: up * (5.5 + 0.8 * S((t - 7.9) * PI * 2 / 2.9)), yaw: AT, roll: 0.16 * w * c, pitch: -0.5 * ramp(4.75, 5.2, t) * (1 - ramp(5.7, 6.2, t)), s: 0.84, pose: {walk: 0}};
      }},
    thermal: {yes: 'powerup', still: 7.6, aura: t => ({k: t < 2.4 ? 0.9 : t < 8.42 ? mixn(0.95, 0.12, ramp(2.5, 4.6, t)) : mixn(0.12, 0.9, ramp(8.42, 8.6, t)), flare: 0.8 * hit(t, 1.7, 1.2) + 0.9 * hit(t, 8.46, 0.9)}),
      pal(t) {                               // the Molten Kangaroo has seen this before: two hops round for a better look, and a few helpful slaps
        const h = [[2.35, 0.55], [2.95, 0.55], [8.6, 0.5]].find(([a, l]) => t >= a && t < a + l), k = ramp(2.35, 2.9, t) * 0.5 + ramp(2.95, 3.5, t) * 0.5, b = 1 - ramp(6.4, 7.0, t);
        return {x: 16 - 2.5 * k * b, y: 2 + 8 * k * b, z: h ? arc(t, h[0], h[1], 6) : 0, yaw: AT + 0.55 * k * b, s: 0.84, pose: {hop: h ? (t - h[0]) / h[1] : 0, go: h ? 1 : 0, bite: t > 3.6 && t < 4.7 ? mod((t - 3.6) / 0.55, 1) : 0}};
      }},
    cryogenic: {yes: 'dab', still: 7.8, aura: t => ({k: 1, flare: 0.3 * [3.75, 4.75, 5.55].reduce((v, a) => v + hit(t, a, 0.5), 0)}),
      pal(t) {                               // the penguin slides past in front as if it were nothing, stands about, and slides home
        const a = ramp(6.05, 7.35, t), b = ramp(8.75, 9.8, t), k = a - b, sl = ramp(5.95, 6.15, t) * (1 - ramp(7.25, 7.55, t)) + ramp(8.65, 8.85, t) * (1 - ramp(9.7, 9.95, t)), on = a > 0 && a < 1 || b > 0 && b < 1;
        const yaw = t < 7.45 ? mixn(AT, -PI / 2, ramp(5.7, 6.05, t)) : t < 9.75 ? mixn(-PI / 2, -PI * 1.62, ramp(7.45, 7.9, t)) : mixn(-PI * 1.62, AT - 0, ramp(9.75, 10, t));
        return {x: mixn(15.5, -16, k), y: 5 + 12 * S(PI * cl(k)) + 6 * k, yaw, s: 0.8, pose: {slide: cl(sl), go: on ? 1 : 0, walk: 0}};
      }},
    biotic: {yes: 'cheerup', still: 5.7, aura: t => ({k: 1, flare: 0.7 * hit(t, 5.05, 1.6, 0.25)}),
      pal(t) { const w = ramp(7.3, 7.6, t) * (1 - ramp(9.1, 9.4, t)); return {x: 15.5, y: 3, z: arc(t, 5.42, 0.36, 4) + arc(t, 5.88, 0.36, 4), yaw: AT, roll: 0.13 * S(t * PI * 3) * w, s: 0.86, pose: {walk: 6 * S(t * PI * 3) * w, go: w, bite: 0.35 * w * Math.max(0, S(t * PI * 1.5))}}; },
      things(t, hand) {                      // the can: in its hand while it waters, let go of (4.7) and stood beside it, and taken up again (9.9); the plant it is all for
        const down = t > 4.7 && t < 10.1 ? cl((t - 4.7) / 0.24) ** 2 * (1 - ramp(9.84, 10.1, t)) : 0, held = down && t < 9 ? letGo() : hand('R', CAN), g = ramp(0.55, 1.0, t) * 0.34 + ramp(2.1, 4.4, t) * 0.36 + ramp(4.4, 5.0, t) * 0.3, gone = ramp(9.7, 10.3, t);
        const at = held && down ? held.map((v, i) => mixn(v, FLOOR[i], down)) : held;
        return [{key: 'can', m: 'spec-can', at, pose: {t, pour: ramp(2.0, 2.2, t) * (1 - ramp(4.1, 4.3, t)), to: 5}}, {key: 'plant', m: 'spec-plant', x: 2.6, y: 18.8, s: 0.98, own: true, pose: {t, grow: g * (1 - gone), bloom: (ramp(4.55, 5.05, t) + 0.22 * S(PI * ramp(4.9, 5.4, t))) * (1 - ramp(9.6, 10.0, t)), happy: hit(t, 4.8, 2.4, 0.3)}}];
      }},
    reactive: {yes: 'leap', still: 5.8, aura: t => ({k: 1, flare: 1 * hit(t, 3.7, 1.5)}),
      pal(t) { const l = ramp(4.6, 4.9, t) * (1 - ramp(8.2, 8.5, t)); return {x: 15.5, y: 4, z: arc(t, 3.74, 0.46, 8) + 0.9 * Math.abs(S(t * PI * 3.7)) * l, yaw: AT, roll: 0.10 * S(t * PI * 7.4) * l + (mod(t, 1.3) < 0.12 ? 0.12 * S(t * 90) : 0), s: 0.86, pose: {walk: 4 * S(t * PI * 3.7) * l, go: l, bite: l * Math.max(0, S(t * PI * 3.7)), flash: 0.5 * hit(t, 3.72, 0.4)}}; },
      things: (t, hand) => [{key: 'flask', m: 'spec-flask', at: hand('R', FLASK), pose: {t, hot: ramp(2.2, 3.66, t) * (1 - ramp(3.7, 4.0, t)), pop: t > 3.7 ? t - 3.7 : null}}]},
    charge: {yes: 'jump', still: 5.2, aura: t => ({k: 1, flare: hit(t, 2.3, 1.3) + 0.7 * hit(t, 6.38, 0.8)}),
      pal(t) {                               // the Lab Bot did it: charges up, lets go, is quite pleased, and comes up for its high five
        const z = ramp(1.7, 2.3, t) * (1 - ramp(3.2, 3.6, t)), f = ramp(5.7, 6.36, t) * (1 - ramp(6.5, 7.2, t)), spin = ramp(6.55, 7.35, t);
        return {x: 16.5 + 1.2 * S(t * 1.7) * (1 - f) + 0.6 * f, y: 3 + 2.5 * f, z: 4 + 1.6 * S(t * 2.9) + 13 * f, yaw: AT - 0.35 * f - 2 * PI * spin, roll: -0.35 * hit(t, 6.38, 0.5), s: 0.84, pose: {zap: z, go: 0.3, bite: 0.6 * hit(t, 6.3, 0.35), flash: 0.6 * hit(t, 6.4, 0.3)}};
      }},
    mineral: {yes: 'flex', still: 1, aura: t => ({k: 1, flare: 0.25 * (S(PI * ramp(2, 3.4, t)) + S(PI * ramp(6.6, 8, t)) + S(PI * ramp(10, 11.4, t)))}),
      pal(t) { const look = ramp(4.7, 4.95, t) * (1 - ramp(5.75, 6.05, t)); return {x: 15.5, y: 4, yaw: AT + 0.5 * ramp(2, 3.4, t) - 1.0 * ramp(6.6, 8, t) + 0.5 * ramp(10, 11.4, t) - 0.75 * look, z: 0, s: 0.86, pose: {t: 0, walk: 0, shell: 1}}; }}
  };
  // held in a fist, the thumb's way up: the flask by its neck, the can by the bar of its handle (LFProps.seat's); and the can stood on the floor at its right
  const RIG = () => window.LFRig && window.LFProps && LFRig.ARM && LFRig.ARM.R ? LFRig : null, seats = new Map(), FLASK = {size: 5.6, pin: [0, 0, 0.76]}, CAN = {size: 0.94, pin: [0, 0.1, 0.2]};
  const FLOOR = [0.72, 0.6, 0, 0, -0.6, 0.72, 0, 0, 0, 0, 0.94, 0, -16, -4, 4.35, 1]; let let0 = null; const letGo = () => let0 = let0 || holder(LFAvatar.bones(LFAvatar.pose('spec-biotic', 4.7)))('R', CAN);
  const seat = p => { if (!seats.has(p)) { const R = RIG(), A = R.ARM.R, g = R.AT.R.grip; seats.set(p, LFProps.seat({...p, at: g.map((v, i) => v + A.p[i] * 0.9 + A.d[i] * 0.2), neck: A.f, front: A.d})); } return seats.get(p); };
  const holder = bones => (side, p) => RIG() ? LFProps.mul(LFRig.matrixOf(bones, LFRig.IX['hand' + side]), seat(p)) : null;

  const rgb = L.map(c => c.main.match(/\w\w/g).map(v => parseInt(v, 16) / 255));
  const clipOf = i => 'spec-' + L[i].id, palOf = i => { const id = L[i].id + '_beast'; return id + '-0'; };
  const NEED = i => ['aura-' + L[i].id, palOf(i), ...({biotic: ['spec-can', 'spec-plant'], reactive: ['spec-flask']}[L[i].id] || [])];

  let W = null;                       // {el, host, first, turn, vel, to, drag, at: the one in front, T0: when each one's clip began, got: its models that are ready, picked, on3d, raf}

  // ---------- the stand of one of them, as the stage wants it ----------
  function stand(i, now) {
    const c = L[i], sc = SCENES[c.id], still = U.reduce(), yes = W.picked && W.picked.i === i ? now - W.picked.at : -1, len = LFAnim.len(clipOf(i));
    const t = still ? sc.still : mod(now - W.T0[i], len), pose = yes >= 0 && !still ? W.picked.mover.pose(now) : LFAvatar.pose(clipOf(i), t), bones = LFAvatar.bones(pose), au = sc.aura(t), got = m => W.got.has(m) && LFArena3D.has(m);
    const burst = yes >= 0 ? hit(yes, 0.05, 2.2, 0.12) : 0, k = yes >= 0 ? mixn(au.k, 1.15, ramp(0, 0.25, yes)) : au.k, col = rgb[i], out = [];
    out.push({key: 'bot', m: 'bot', x: BX, y: 0, z: 0, yaw: PI, s: 1, bones, glow: pose.glow, rim: col.map(v => v * (1.3 + 1.2 * burst))});
    if (got('aura-' + c.id)) out.push({key: 'aura', m: 'aura-' + c.id, x: BX + 1.5, y: 0, z: 0, s: 1, k, flare: Math.min(1, au.flare + burst), far: false});
    if (got(palOf(i))) { const p = sc.pal(t), up = yes >= 0 && !still ? arc(yes, 0.25, 0.4, 6) + arc(yes, 0.72, 0.4, 6) : 0; out.push(Object.assign({key: 'pal', m: palOf(i), far: false}, p, {z: (p.z || 0) + up, pose: Object.assign({t: still ? 1 : now, seed: i}, p.pose, up ? {go: 1} : null)})); }
    if (sc.things && !(yes >= 0)) for (const q of sc.things(t, holder(bones))) if (got(q.m) && (q.own || q.at)) out.push(Object.assign({far: false}, q.own ? null : {x: BX, y: 0, z: 0, yaw: PI, s: 1}, q));
    return {col, flash: burst * 0.6, things: out};
  }

  // ---------- the wheel under your finger ----------
  const near = () => mod(Math.round(W.turn), N), wide = () => Math.max(150, Math.min(W.el.clientWidth, 560) * 0.52);      // how far a finger goes for one stand
  const turnTo = id => { if (!W) return; let d = mod(L.findIndex(c => c.id === id) - Math.round(W.to), N); if (d > N / 2) d -= N; W.to = Math.round(W.to) + d; };      // (the short way round)
  function go(n) { if (!W || W.picked || W.busy) return; W.to = n; W.vel = W.vel || 0; }
  function step(dt) {
    if (W.drag) return;
    if (U.reduce()) { W.turn = W.to; W.vel = 0; return; }
    const w = 9.5, x = W.turn - W.to, a = -w * w * x - 1.72 * w * W.vel; W.vel += a * dt; W.turn += W.vel * dt; if (Math.abs(W.turn - W.to) < 0.0006 && Math.abs(W.vel) < 0.004) { W.turn = W.to; W.vel = 0; }
  }
  function down(e) {
    if (!W || W.picked || W.busy || W.drag || e.button > 0) return; if (e.target.closest('.sz-b button,.sz-x')) return;
    W.drag = {id: e.pointerId, x: e.clientX, y: e.clientY, turn: W.turn, t: performance.now(), far: 0, L: [[performance.now(), e.clientX]], tap: e.target.closest('.sz-s')}; W.vel = 0;
    try { W.host.setPointerCapture(e.pointerId); } catch (err) {}
  }
  function move(e) {
    const d = W && W.drag; if (!d || e.pointerId !== d.id) return;
    const x = e.clientX - d.x; d.far = Math.max(d.far, Math.abs(x), Math.abs(e.clientY - d.y)); if (d.far < 6) return;
    W.turn = d.turn - x / wide(); d.L.push([performance.now(), e.clientX]); while (d.L.length > 2 && d.L[d.L.length - 1][0] - d.L[0][0] > 90) d.L.shift();
  }
  function up(e) {
    const d = W && W.drag; if (!d || e.pointerId !== d.id) return; W.drag = null; W.tapAt = performance.now();
    if (d.far < 10 && e.type !== 'pointercancel') {      // a tap: on one at the side, that one comes; on the one in front, nothing moves
      W.turn = d.turn; const r = W.host.getBoundingClientRect(), x = (e.clientX - r.left) / r.width; W.to = Math.round(W.turn) + (x < 0.27 ? -1 : x > 0.73 ? 1 : 0); return;
    }
    const a = d.L[0], b = d.L[d.L.length - 1], v = b[0] > a[0] && performance.now() - b[0] < 80 ? -(b[1] - a[1]) / (b[0] - a[0]) * 1000 / wide() : 0;      // stands a second
    const base = Math.round(d.turn); let to = Math.round(W.turn + cl(v, -14, 14) * 0.24); if (to === base && Math.abs(v) > 0.7 && Math.abs(W.turn - d.turn) > 0.05) to += Math.sign(v);      // (a flick always gets one on)
    W.vel = cl(v, -12, 12); W.to = to;
  }

  // ---------- what is under it ----------
  const say = i => { const c = L[i], el = W.el; el.style.setProperty('--sc', c.main); el.style.setProperty('--sd', c.dark || c.main); el.querySelector('.sz-n').innerHTML = `${LFClass.icon(c.id)}<span>${U.esc(c.name)}</span>`; el.querySelector('.sz-l').textContent = LINES[c.id];
    for (const b of el.querySelectorAll('.sz-d button')) { const on = +b.dataset.i === i; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); }
    const b = el.querySelector('.sz-go'), mine = !W.first && U.H.spec.mine === c.id; b.disabled = mine; b.firstElementChild.textContent = mine ? 'Yours' : 'Choose'; b.setAttribute('aria-label', mine ? `${c.name} is your specialization` : `Choose ${c.name}`); };
  function cards(i) {
    const k = W.el.querySelector('.sz-k'); if (k.dataset.of === L[i].id) return; k.dataset.of = L[i].id;
    k.innerHTML = LFClass.kitOf(L[i].id).map(id => { const b = LFClass.basic(id); return `<div class="sz-c${b.todo ? ' todo' : ''}" data-k="${id}" role="img" aria-label="${U.esc(b.names[0])}${b.todo ? ', missing' : ''}"><span class="sz-a">${U.H.hexCard(id, 'own')}${b.todo ? '<i class="tdo">Missing</i>' : ''}</span><b>${U.esc(b.names[0])}</b></div>`; }).join('');
    if (!U.reduce() && W.shown) k.animate([{opacity: 0, transform: 'translateY(8px)'}, {opacity: 1, transform: 'none'}], {duration: 180, easing: 'ease-out'});
    W.shown = true;
  }

  // ---------- each frame ----------
  function frame() {
    if (!W) return; if (!W.el.isConnected) return end(W);      // (taken off the page by somebody else)
    W.raf = requestAnimationFrame(frame);
    const ms = performance.now(), dt = Math.min(0.04, (ms - (W.ms || ms)) / 1000), now = ms / 1000, was = W.at; gone = ms - (W.ms || ms); W.ms = ms;
    for (let i = 0, n = Math.max(1, Math.ceil(dt / 0.008)); i < n; i++) step(dt / n);
    const i = near(); if (i !== was) { W.at = i; say(i); if (was != null) { U.H.sfx('mirror-tick'); U.H.buzz(5); } }
    if (Math.abs(W.turn - Math.round(W.turn)) < 0.3 && Math.abs(W.vel) < 2.5) cards(i);
    if (!W.on3d) { W.el.querySelector('.sz-flat').style.transform = `translateX(${(-(W.turn - Math.round(W.turn)) * 60).toFixed(1)}%)`; return; }
    if (W.got.size === W.all) W.slow = Math.max(0, W.slow + (gone > 24 ? 1 : -0.5)); if (W.slow > 45 && W.sharp > 1.5 && LFArena3D.wheel.sharp) { W.sharp = 1.5; LFArena3D.wheel.sharp(1.5); }      // (a phone that can't keep up: a little less sharp)
    const p = W.picked, y = p ? now - p.at : 0;
    const ok = LFArena3D.wheel.draw({turn: W.turn, wide: 85, flare: p ? hit(y, 0.05, 2.2, 0.12) : 0, box: W.box, stands: k => stand(k, now)}); W.el.classList.toggle('sz-3d', !!ok);
  }
  function fit() { if (!W) return; const b = W.el.querySelector('.sz-b'), r = b.getBoundingClientRect(), H = W.el.clientHeight; W.box = {top: Math.min(64, H * 0.07) + (parseFloat(getComputedStyle(W.el).paddingTop) || 0), bottom: Math.max(0, H - r.top - 4)}; }

  const pics = i => { const q = document.createElement('template'); q.innerHTML = LFClass.kitOf(L[i].id).map(id => U.H.hexCard(id, 'own')).join(''); for (const m of q.content.querySelectorAll('img')) new Image().src = m.src; };      // its cards' pictures, there before it is
  // the arena's renderer, borrowed as soon as it and the robot are there; first the three you can see, then the rest one by one
  async function stage() {
    const me = W; try { await U.H.arena3d(); } catch (e) { return; }
    for (let i = 0; i < 100 && W === me; i++) { if (window.LFArena3D && LFArena3D.wheel && LFArena3D.has('bot')) break; if (!window.LFArena3D || !(window.LFAvatar && LFAvatar.ok)) return; await new Promise(r => setTimeout(r, 100)); }
    if (W !== me || !LFArena3D.wheel || !LFArena3D.has('bot')) return;
    if (!LFArena3D.wheel.open(me.host, {n: N, dpr: me.sharp})) return;
    const at = near(), order = [...new Set([at, ...(me.first ? MET().map(id => L.findIndex(c => c.id === id)) : []), ...[1, -1, 2, -2, 3, -3, 4].map(d => mod(at + d, N))])];
    for (const [j, i] of order.entries()) { for (const m of NEED(i)) { if (W !== me) return; if (LFArena3D.has(m)) await LFArena3D.wheel.ready([m]); me.got.add(m); } if (j === 2) { const t = performance.now() / 1000; me.T0 = me.T0.map((v, k) => k === near() ? t : v); me.on3d = true; } if (j > 1) pics(i); }
  }

  // ---------- coming and going ----------
  function open(o = {}) {
    if (W || !N || !LFClass.FEW) return false;
    const H = U.H, first = !!o.first, mine = H.spec.mine, at = Math.max(0, L.findIndex(c => c.id === (mine || o.at)));
    const el = U.el(`<div class="ov sz${o.first ? '' : ' in'}" id="spec" role="dialog" aria-modal="true" aria-label="Choose your specialization">
      <div class="sz-w"><div class="sz-flat" aria-hidden="true"><img src="media/social/bot-classic.webp?v=2" alt="" draggable="false"></div></div>
      <button class="sz-s l" type="button" aria-label="Previous"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="M15.5 4 7.5 12l8 8"/></svg></button><button class="sz-s r" type="button" aria-label="Next"><svg aria-hidden="true" viewBox="0 0 24 24"><path d="m8.5 4 8 8-8 8"/></svg></button>
      ${first ? '' : `<button class="sz-x" type="button" aria-label="Close">${U.ic('x')}</button>`}
      <div class="sz-b"><div class="sz-d" role="group" aria-label="Specializations">${L.map((c, i) => `<button type="button" data-i="${i}" aria-label="${U.esc(c.name)}" style="--cc:${c.main}">${LFClass.icon(c.id)}</button>`).join('')}</div>
        <h2 class="sz-n" aria-live="polite"></h2><p class="sz-l"></p><div class="sz-k"></div><button class="pbtn sz-go" type="button"><span>Choose</span></button></div></div>`);
    const now = performance.now() / 1000; document.body.appendChild(el);
    W = {el, host: el.querySelector('.sz-w'), first, turn: at, vel: 0, to: at, drag: null, at: null, T0: L.map((_, i) => now - i * 1.7), got: new Set(), picked: null, on3d: false, slow: 0, all: new Set(L.flatMap((_, i) => NEED(i))).size, sharp: Math.min(2, window.devicePixelRatio || 1), box: {top: 40, bottom: 300}, busy: false};
    el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move); el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up);
    el.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || !W || W.picked || W.busy) return; H.unlock();
      if (b.matches('.sz-go')) choose(); else if (b.matches('.sz-x')) close(); else if (b.dataset.i != null) { let d = mod(+b.dataset.i - Math.round(W.to), N); if (d > N / 2) d -= N; go(Math.round(W.to) + d); }
      else if (e.detail === 0 && b.matches('.sz-s') && !(performance.now() - W.tapAt < 900)) go(Math.round(W.to) + (b.matches('.l') ? -1 : 1));      // (from a keyboard or a screen reader: a finger's tap is heard by the wheel itself, and index.html's tapActs() may press the arrow after it)
    });
    W.keys = e => { if (!W || W.busy || W.picked) return; if (e.key === 'ArrowLeft') go(Math.round(W.to) - 1); else if (e.key === 'ArrowRight') go(Math.round(W.to) + 1); else if (e.key === 'Escape' && !W.first) close(); };
    addEventListener('keydown', W.keys); W.ro = new ResizeObserver(fit); W.ro.observe(el); W.ro.observe(el.querySelector('.sz-b'));
    say(at); W.at = at; cards(at); fit(); U.cover(el, first ? 0 : 260); stage(); frame();
    return true;
  }
  function choose() {
    const i = near(), c = L[i]; W.to = Math.round(W.turn); W.drag = null; const now = performance.now() / 1000;
    if (!U.H.spec.pick(c.id)) return;                 // (kept at once: whatever happens to the page now, it is yours)
    const mover = LFAnim.mover(); mover.go(clipOf(i), now, {at: mod(now - W.T0[i], LFAnim.len(clipOf(i)))}); mover.go(SCENES[c.id].yes, now);
    W.picked = {i, at: now, mover}; W.el.classList.add('sz-yes'); U.H.sfx('forge-burst'); U.H.buzz([18, 40, 60]); U.H.rumble && U.H.rumble(120);
    setTimeout(() => { if (W && W.picked) close(); }, U.reduce() ? 900 : 2300);
  }
  function close() {
    if (!W) return; const me = W, first = me.first, el = me.el; me.busy = true; el.classList.add('out');
    setTimeout(() => { if (W !== me) return; end(me); if (first) U.H.goHome(); }, U.reduce() ? 60 : 280);
  }
  function end(me) {                  // everything given back
    W = null; cancelAnimationFrame(me.raf); removeEventListener('keydown', me.keys); me.ro.disconnect(); if (window.LFArena3D && LFArena3D.wheel) LFArena3D.wheel.close();
    U.uncover(me.el); me.el.remove();
  }
  // A new player: the end of the training (the owner, 2026-12-28: "now choose your specialization"). Its battle won, Home asks for this before anything else on it.
  let talked = false; const MET = () => LF_CONFIG.school.meet.filter(id => MEET[id] && L.some(c => c.id === id));
  function first() {
    if (W) return true;
    if (!N || !U.H.spec.due || navigator.webdriver && !/[?&](spec|train)\b/.test(location.search)) return false;
    const meet = MET(); if (!open({first: true, at: talked ? null : meet[0]})) return false; const me = W; me.busy = true;
    const talk = () => {
      if (W !== me) return; if (window.LFIntro && LFIntro.on || document.querySelector('#boot:not(.out)')) return setTimeout(talk, 120);
      if (talked) { me.busy = false; return; } talked = true; me.el.classList.add('sz-meet');
      setTimeout(() => { if (W === me) U.guide.say([{say: `Good work, researcher! We have ${['no', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'][N] || N} specializations here. Meet ${meet.length === 3 ? 'three' : 'some'} of them.`, pose: 'cheer'},
        ...meet.map((id, i) => ({say: MEET[id], pose: ['talk', 'shock', 'arms'][i % 3], on: () => turnTo(id)})), {say: 'Now choose your specialization.', pose: 'cheer', go: 'Let’s go'}].map(d => ({...d, wheel: true})), () => { me.busy = false; me.el.classList.remove('sz-meet'); }); }, 350);
    };
    talk(); return true;
  }
  // the key at the top of the Lab: your class, and the way back here
  const key = () => { const c = LFClass.cls(U.H.spec.mine); return !LFClass.FEW ? '' : `<button class="spkey" type="button" data-spec style="--cc:${c ? c.main : '#8a7bb4'}" aria-label="Specialization${c ? ': ' + U.esc(c.name) : ''}">${c ? LFClass.icon(c.id) : ''}<span>Specialization</span></button>`; };
  function init() { document.addEventListener('click', e => { const b = e.target.closest('[data-spec]'); if (!b || W) return; U.H.unlock(); U.H.buzz(8); open(); }); }
  return {init, open, first, close, key, says: id => MEET[id], get on() { return !!W; }, get at() { return W ? L[near()].id : null; }, get state() { return W && {turn: W.turn, to: W.to, on3d: W.on3d, busy: W.busy, first: W.first, picked: !!W.picked, got: [...W.got], sharp: W.sharp}; }, SCENES,
    show(id, t) { if (!W) return; const i = L.findIndex(c => c.id === id); W.turn = W.to = i; W.vel = 0; if (t != null) W.T0[i] = performance.now() / 1000 - t; }};      // (tests and pictures: that one in front, that far into its loop)
})());
