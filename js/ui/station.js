// Customize your robot, on Home. The owner's spray-can arm reaches in from the right of the screen; tap it and it pulls back out,
// the floor opens behind the platform, two pods come up, and two robot arms unfold out of them and get to work on your robot
// while the panel slides up: its colour, its dance, your music, your Title Card, your entrance, your victories. The arms do
// something for every pick: they spray the robot in its new colour (the right one holds the can), snap along to its dance, bob to the song, pull the
// card up behind it, cheer. Picks are kept the moment they are tapped. What you haven't got is tried on by a tap, just as if it were yours, and a
// key with its price in Platinum Credits comes up beside Done (the owner, 2026-12-21: tryOn, buy). Look at something else and it is off again.
// Its sounds are the owner's recordings (index.html SMP, played by LFUI.H.play), and it is timed to them: the arms lock as theirs does
// (ARMSLOCK), the panel gets there on its latch (PANELLATCH), the platform stops on its clunk, the backdrop is up on its thud.
// js/ui/station-gl.js draws it, js/ui/station-rig.js moves the arms, css/station.css dresses the panel; this file says what happens.
//   LFUI.station.can()           can it open here and now?     .works   has this phone shown it can draw it? (js/ui/profile.js asks)
// Tapping on the way in hurries it, and the next tap cuts straight to the panel (the owner, 2026-12-19: tapped()).
//   LFUI.station.open(tab)       from Home (tab: one of TABS' ids)      .close()   back to Home, running it all in reverse
//   for the tests: .state(), .hold(on) and .step(seconds) (time by hand), .tap(kind, id)
LFUI.add('station', (() => {
  const U = LFUI, A = window.LFAnim, GL = () => U.stationGL, RG = () => U.stationRig;
  const cl = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, S = Math.sin, TAU = Math.PI * 2, mix = (a, b, k) => a + (b - a) * k;
  const ss = (a, b, t) => { const k = cl((t - a) / (b - a)); return k * k * (3 - 2 * k); }, go = (a, b, t) => cl((t - a) / (b - a)), out3 = k => 1 - (1 - k) ** 3;
  const back = k => 1 + 2.2 * (k - 1) ** 3 + 1.2 * (k - 1) ** 2, rnd = (a, b) => a + Math.random() * (b - a), hump = (t, at, w) => Math.exp(-(((t - at) / w) ** 2));
  const rgb = h => { const n = parseInt(h.slice(1), 16); return [(n >> 16) / 255, (n >> 8 & 255) / 255, (n & 255) / 255]; };
  const calm = () => U.reduce();

  // ---------- the pictures on the buttons ----------
  const I = (p, x = '') => `<svg viewBox="0 0 24 24" aria-hidden="true"${x}>${p}</svg>`;
  const IC = {
    ok: I('<path d="m5 12.500 4.500 4.500L19 7"/>')
  };
  const bluish = col => { const [r, g, b] = rgb(col); return b > .6 && b - r > .25; };   // (a robot that would be lost on the blue behind it)
  const look = () => U.profile.look ? U.profile.look() : {card: 'concrete', entrance: 'guard'};
  const skins = () => LF_CONFIG.skins || [], skinOf = id => skins().find(s => s.id === id) || skins()[0], songOf = id => (LF_CONFIG.songs || []).find(s => s.id === id) || null;
  const TABS = [
    {id: 'colour', name: 'Colour', has: () => skins().length > 0},
    {id: 'music', name: 'Music', has: () => LFProgress.songs().length > 0},
    {id: 'card', name: 'Card', has: () => !!window.LFCards},
    {id: 'entrance', name: 'Entrance', has: () => !!(window.LFPresent && LFPresent.ENTRANCES)},
    {id: 'victory', name: 'Victory', has: () => !!(window.LFCine && LFCine.can() && LFCine.list().length)},
    {id: 'dance', name: 'Dance', has: () => !!(window.LFAvatar && LFAvatar.CELEBRATIONS.length)}
  ];

  // ---------- your robot, in the panel's pictures ----------
  // Each tile shows the robot itself, drawn by the station's own graphics (station-gl.js: portraits): a colour on its head and shoulders,
  // and a dance, an entrance or a film as you'd do it, in your colour. A new one needs nothing: it is taken at its strongest moment
  // (LFPresent.VICTORIES' tile or freeze, or FREEZE here), and the camera frames whatever the body does.
  const FREEZE = {point: 1.1, fists: 1.2, beckon: 1.0, flex: .92, dab: .75, shh: .95, salute: .8, tpose: 1.2, heroland: 1.75, warmup: .95, powerup: 1.4}, FILMPOSE = {showoff: ['point', 1.1], superhero: ['heroSky', .8], smooth: ['moonwalk', 3.4], highlight: ['dab', .75], overload: ['loadOff', .5], eureka: ['cheerup', 1.12], punk: ['fists', 2.2], chill: ['crossed', 1.6], ninja: ['ninja', 1.1]}, PICS = new Map(), PW = 80, PH = 73, PLAIN = {willReadFrequently: true};   // (PLAIN: painted with the page around it, not a graphics layer for every tile)
  function portrait(kind, id, skin) {                  // {pose, suit, cam}: what to draw for this tile
    const AV = LFAvatar, mine = AV.suit(skin);
    if (kind === 'colour') return {pose: AV.pose('flex', .02), suit: AV.suit(id), lit: 1.12, rim: [.2, .3, .4], cam: AV.orbit([0, -2, 37.5], 33, .36, .05, 26)};
    const ent = kind === 'entrance' || kind === 'card' ? LFPresent.ENTRANCES[kind === 'card' ? 'guard' : id] : null, v = kind === 'dance' ? LFPresent.VICTORIES[id] : null;
    const [mv, at] = ent ? [ent.move, FREEZE[ent.move] || 1.1] : kind === 'victory' ? FILMPOSE[id] || ['cheerup', 1.12] : [id, v ? v.tile || v.freeze : FREEZE[id] || .9], pose = AV.pose(mv, at); return {pose, suit: mine, lit: 1.12, rim: [.26, .38, .48], cam: frame(pose, ent ? .34 : .26)};
  }
  function frame(pose, az) {                           // the camera that holds all of it, the head, the gloves and the boots, from where you see its face
    const J = LFAvatar.joints(pose), to = Math.atan2(J.visor[0] - J.head[0], J.head[1] - J.visor[1]); az = to - cl(to - az, -.6, .6);
    const c = Math.cos(az), n = Math.sin(az), Q = [['head', LFRig.HEAD.r], ['handL', 4.5], ['handR', 4.5], ['footL', 8], ['footR', 8], ['chest', 8]].map(([k, r]) => { const q = J[k]; return {x: q[0] * c + q[1] * n, z: q[2], y: q[0] * n - q[1] * c + (k[0] === 'f' ? 6.5 : 0), r, b: k[0] === 'f' ? 3.5 : r}; });   // (across, up, towards you, a boot by its toes; b: how far it goes down)
    let x = 0, z = 25, h = 60; for (let i = 0; i < 4; i++) {    // (what's nearer is bigger, and the middle and the size depend on each other: a few rounds settle it)
      const D = h / (2 * Math.tan(28 * Math.PI / 360)), lo = [1e9, 1e9], hi = [-1e9, -1e9]; for (const q of Q) { const k = D / (D - q.y); lo[0] = Math.min(lo[0], (q.x - q.r - x) * k); hi[0] = Math.max(hi[0], (q.x + q.r - x) * k); lo[1] = Math.min(lo[1], (q.z - q.b - z) * k); hi[1] = Math.max(hi[1], (q.z + q.r - z) * k); }
      x += (lo[0] + hi[0]) / 2; z += (lo[1] + hi[1]) / 2; h = Math.max(hi[1] - lo[1], (hi[0] - lo[0]) * PH / PW) * 1.07;
    }
    return LFAvatar.orbit([x * c, x * n, z], h, az, .03, 28);
  }

  // ================================================================ the arm on Home
  // It reaches in once Home is yours (the Lab Assistant keeps the same hours), hangs there like something alive, gives its can a
  // shake now and then, and pulls back out of the way of a search, or when it's tapped.
  const AT = {x: 46.5, y: -5, z: 32};                  // where it hangs (the robot's units): clear of the robot, its can under the Lab Assistant's panel. Its size: SK in station-rig.js
  let btn = null, wait = 0, raf = 0, works = false, jobs = false, held = false;
  const SHAKE = [45, 75];                              // seconds from one shake to the next while nobody touches it: now and then, never a habit (the owner, 2026-12-17: it was 7 to 13)
  const M = {out: 0, v: 0, want: 0, t: 0, shake: -9, next: 25, last: 0, drawn: 0, press: 0, pressTo: 0, kick: 0};
  const home = () => { const h = U.$('hub'), pg = U.$('pgHome'); return !!h && !h.hidden && !!pg && pg.classList.contains('on') && !U.$('shell').hidden && LFProgress.tutorialDone() && !document.getElementById('mm'); };
  const covered = () => document.hidden || document.body.classList.contains('scov');
  function armPose() {
    const t = M.t, sh = t - M.shake, r = sh >= 0 && sh < 0.75 ? Math.sin(sh * 46) * (1 - sh / 0.75) ** 0.7 * ss(0, 0.08, sh) : 0, p = M.press, q = calm() ? 0 : 1;
    return {at: [AT.x, AT.y, AT.z], out: M.out, x: 0.35 * S(t * 0.83) * q + 1.5 * p - M.kick, z: (0.75 * S(t * 1.07 + 1) + 0.3 * S(t * 2.3)) * q + 1.5 * r, roll: (0.035 * S(t * 0.9 + 2) + 0.05 * r) * 1, yaw: -0.12 + 0.03 * S(t * 0.61) * q,
      e1: (0.045 * S(t * 0.83 + 0.6)) * q - 0.05 * p + 0.04 * r, e2: (0.07 * S(t * 1.07 + 2.1)) * q + 0.10 * p - 0.20 * r};
  }
  function armStep(dt) {
    M.t += dt; const w = M.want ? 7.5 : 11, z = M.want ? 0.72 : 1; M.v += ((M.want - M.out) * w * w - 2 * z * w * M.v) * dt; M.out += M.v * dt;
    M.press += (M.pressTo - M.press) * Math.min(1, dt * 22);
    if (M.want && !calm() && (M.next -= dt) <= 0) { M.next = rnd(...SHAKE); M.shake = M.t; rattle(.6, .3); }      // (a rattle of its can, softly: nobody asked)
  }
  // the can shaken: the first s seconds of the owner's recording (a shake every .17 s or so), this loud
  let rattling = 0;
  function rattle(s, vol = 1) { const H = U.H, me = H && H.play('shake', {vol}); clearTimeout(rattling); if (me) rattling = setTimeout(() => H.hush(me, .03), s * 1000); return me; }
  const armDraw = () => GL().drawArm({arm: {m: RG().spray(armPose())}});
  function armLoop(now) {
    raf = 0; if (cur || held) return;
    if (!GL().mounted) { M.out = M.v = 0; btn.hidden = true; setTimeout(sync, 600); return; }   // (the graphics were taken away: it comes back)
    if (covered()) { GL().rest(); M.last = 0; return; }
    const dt = M.last ? Math.min(0.1, (now - M.last) / 1000) : 0; M.last = now; armStep(dt);
    const fast = Math.abs(M.v) > 0.15 || M.t - M.shake < 0.8 || Math.abs(M.press - M.pressTo) > 0.02;
    if (!M.want && M.out < 0.01) { GL().unmount(); M.out = M.v = 0; btn.hidden = true; return; }
    if (now - M.drawn > (fast ? 10 : 30)) { M.drawn = now; armDraw(); }                          // (at rest it sways at 30 pictures a second)
    if (calm() && M.out > 0.999 && Math.abs(M.v) < 0.001) return;                               // (less motion: it hangs still)
    raf = requestAnimationFrame(armLoop);
  }
  const wake = () => { if (!raf && !cur && !held && GL().mounted && !covered()) { M.last = 0; raf = requestAnimationFrame(armLoop); } };
  function place() {                                          // the button over it: from the can to the edge of the screen
    const a = GL().where({}, [AT.x - 28.5, AT.y, AT.z + 13]), b = GL().where({}, [AT.x, AT.y, AT.z - 12]); if (!a || !b) return;
    const W = U.$('pgHome').clientWidth; Object.assign(btn.style, {left: a[0].toFixed(0) + 'px', top: a[1].toFixed(0) + 'px', width: Math.max(44, W - a[0]).toFixed(0) + 'px', height: (b[1] - a[1]).toFixed(0) + 'px'});
  }
  function sync() {                                           // Home is yours: it's there. A search, a match, another page: it isn't
    if (cur) { if (!home()) cur.drop(); return; }
    if (!home()) {
      M.want = 0;
      if (GL().mounted && (U.$('shell').hidden || U.$('hub').hidden)) { GL().unmount(); M.out = M.v = 0; btn.hidden = true; }
      if (document.getElementById('mm') || U.$('shell').hidden) { if (GL().ready) fought = true; GL().letGo(); }                 // (a match is coming: its memory goes to that, and it isn't made again until the can is pressed)
      btn.disabled = true; return wake();
    }
    if (!GL().possible) return;
    if (!GL().armReady) return soon();
    if (!GL().mounted && !GL().mount(U.$('pgHome'), U.$('botTap'))) return;
    M.want = 1; btn.hidden = false; btn.disabled = false; badge(); place(); armDraw(); wake(); prime();
  }
  function badge() { const n = btn && btn.querySelector('.st-n'), v = LFLooks.fresh(); if (n) { n.hidden = !v; n.textContent = v; } }   // how many new things wait in it
  // made ready in idle moments: the arm a moment after Home first shows, the rest once it's in
  const idle = f => (window.requestIdleCallback || (g => setTimeout(g, 400)))(f, {timeout: 4000});
  function soon() {
    if (jobs || navigator.webdriver && !/[?&]station=1/.test(location.search)) return; jobs = true;                                       // (the tests that aren't about it: no arm)
    setTimeout(() => idle(() => { if (window.LFIntro && LFIntro.on) { jobs = false; return setTimeout(sync, 1500); } GL().prepareArm().then(ok => { works = ok; jobs = false; if (ok) sync(); }); }), 900);
  }
  // Only until the first match: 58 MB of graphics for a room few open after every fight, and after matches is where an iPhone ends the page (testers, 2026-12-23).
  // From then on it is made as the can is pressed
  let fought = false;
  function prime() { if (wait || fought || window.LFBox && LFBox.now().n > 0 || GL().ready || window.LFLight && LFLight.on) return; wait = setTimeout(() => idle(() => { wait = 0; if (home() && !cur && !covered()) GL().prepare().then(ok => { if (ok && !cur && GL().mounted) { try { GL().warm(Object.assign({}, GL().STATE, first())); } catch (e) {} if (!cur) armDraw(); } }); }), 3500); }
  const first = () => { const a = RG().arm(), R = {}; arms0(a, R); return {bot: {pose: HOMEBOT.rig(), turn: 0.49, suit: null, old: null, front: 20}, arms: {m: [a.bones(0), a.bones(0)], clip: 0}, can: {m: new Float32Array(RG().can(a).m), col: [1, 1, 1], metal: 0}, pod: {up: 1, open: 1, gear: 0, hole: 1, amber: 1}, puffs: new Float32Array(12), n: 1}; };
  const arms0 = a => { a.aim(restR()); a.snap(); a.bones(0); };
  // An iPhone short of memory takes the arm's graphics away under a 3D screen (the clearances, a case opening) and can say no once to new
  // ones as Home comes back: whenever Home is yours and the arm isn't there, it is tried again (station-gl.js gives up only on a phone
  // that keeps saying no). It also catches Home becoming yours with nothing on the page changing (training just finished)
  function heal() { if (!cur && !held && !covered() && home() && GL().possible && !(GL().mounted && M.want)) sync(); }

  // ================================================================ the station
  // The arms' places, all for the right arm (the left one mirrors it). w: where the wrist goes, or at: where its palm is; f: where the fingers point, p: where the palm faces, c: how the fingers bend.
  // The right hand holds the can, so it's told where that is: at, up (its top) and dir (where it sprays)
  const CAN = o => RG().hold(Object.assign({yaw: 0}, o)), PALM = o => RG().put(Object.assign({yaw: 0}, o), RG().PALM), EDGE = o => RG().put(Object.assign({yaw: 0}, o), RG().PADS);
  const add = (a, b) => a.map((v, i) => v + b[i]);
  const restR = (d = [0, 0, 0], o = {}) => CAN(Object.assign({at: add([23.5, 16, 41], d), up: [-.20 + d[0] * .03, -.10, 1], dir: [-.60, -.80, 0], k: 17, d: .8}, o));
  const restL = (d = [0, 0, 0], o = {}) => PALM(Object.assign({at: add([24.5, 18.5, 42.5], d), f: [-.68, -.34, -.38 + d[2] * .03], p: [-.28, .62, -.70], c: 'rest', k: 17, d: .8}, o));
  const STOW = {j: [0, -.62, -1.92], f: [.05, -.3, -1], p: [-1, .1, 0], k: 26, d: 1, drag: 0};   // folded up, to fit through its pod: the forearm down along the beam
  const ARMSLOCK = 1.88, PANELLATCH = 0.88, CARDUP = .72;                   // how far into their recordings the arms lock, the panel latches (css/station.css: the panel takes that long), and the backdrop thuds into place
  const T = {hole: 0, pod: 0.14, flap: 0.5, arm: 0.72, unfold: 1.28, panel: ARMSLOCK - PANELLATCH, lock: ARMSLOCK, show: 2.1, end: 2.5};   // the way in, in seconds from the floor opening
  const OUT = 1.15;                                           // the way out
  const HURRY = 3.2, DEAF = 350;                              // after one tap on the way in, how many times faster it goes; after the tap that skips it, how long (ms) the panel takes no more of them: they were meant for the way in
  let cur = null;
  const others = () => { for (const m of [U.assistant, U.pass, U.ranktube, U.crate, U.gift]) if (m && m.refresh) m.refresh(); };   // the Lab Assistant, the Bad Pass's hand, the rank flask's arm, the mystery crate and the present: out of the way while it's open, and back

  function slide(on) {                                        // Home's bars and buttons out of the way, and back
    const L = [], put = (sel, kf, ms, d = 0) => { const e = document.querySelector(sel); if (e && !e.hidden) L.push(e.animate(calm() ? [{opacity: 1}, {opacity: 0}] : kf, {duration: ms, delay: d, fill: 'both', easing: 'cubic-bezier(.5,0,.7,.35)'})); };
    put('#hub', [{opacity: 1, transform: 'none'}, {opacity: 0, transform: 'translateY(24px)'}], 260); put('#homeName', [{opacity: 1}, {opacity: 0}], 160); put('#homeKeys', [{opacity: 1}, {opacity: 0}], 160); put('#botTap', [{opacity: 1}, {opacity: 0}], 120);
    put('#nav', [{transform: 'none', opacity: 1}, {transform: 'translateY(150%)', opacity: 1, offset: .98}, {transform: 'translateY(150%)', opacity: 0}], 320, 40);
    put('#resbar', [{transform: 'none', opacity: 1}, {transform: 'translateY(-150%)', opacity: 1, offset: .98}, {transform: 'translateY(-150%)', opacity: 0}], 300, 40); return L;
  }
  const can = () => !cur && home() && !covered() && GL().possible && GL().armReady && typeof HOMEBOT !== 'undefined' && !!HOMEBOT.geo && !!HOMEBOT.geo() && HOMEBOT.state().ready;

  function open(tab) {
    if (!can()) return false;
    const H = U.H, pg = U.$('pgHome'), list = TABS.filter(t => t.has()), still = calm();
    let t = -1, over = false, leaving = -1, tabNow = null, bars = slide(), loop = 0, last = 0, since = 0, ready = GL().ready, paced = 0, aid = 0, fast = 1, skipped = false, mute = 0;
    const R = RG().arm(), L = RG().arm(); R.aim(STOW); L.aim(Object.assign({}, STOW, {c: 'fist'})); R.aim({c: 'can'}); R.snap(); L.snap();
    const P = LFProgress.pro, suitOf = id => LFAvatar.suit(id);
    const B = {turn: HOMEBOT.geo().turn, spin: 0, skin: P.skin, worn: 0, old: undefined, front: 60, wet: 0, flash: 0, mv: null};   // (worn: how long the colour it is in has been on)
    const C = {col: canCol(P.skin), to: canCol(P.skin), metal: metal(P.skin), spray: 0};
    const E = {ring: 0, ringc: [.16, .92, 1], ringTo: null, stain: null, glow: null, card: null, cardZ: -60, cardTo: -60, cardAt: 0, gear: 0, gearV: 0, jolt: 0, dim: 0};
    const fx = [], vb = new Float32Array(12 * 420); let act = null, dy = 0, zoom = 1, fid = rnd(4, 7), noted = {};
    function canCol(id) { const s = skinOf(id); return id === 'classic' ? [.93, .95, .96] : rgb(s.spray || s.col); }
    function metal(id) { return skinOf(id).finish === 'metal' ? 1 : 0; }

    // ---------- the panel ----------
    const el = U.el(`<div class="stn" id="station" role="dialog" aria-label="Customize your robot"><div class="st-dr">
      <div class="st-tabs" role="tablist">${list.map(x => `<button type="button" role="tab" class="st-tab t-${x.id}" data-tab="${x.id}" aria-selected="false" aria-label="${x.name}"><span class="st-tk"></span><i>${x.name}</i></button>`).join('')}</div>
      <div class="st-items" role="radiogroup"></div>
      <div class="st-foot stx dusk"><button type="button" class="donekey st-done" data-done><span>Done</span></button><button type="button" class="st-buy" data-buy hidden></button></div><span class="st-sh" aria-hidden="true"></span></div></div>`);
    document.body.appendChild(el); const items = el.querySelector('.st-items'), foot = el.querySelector('.st-foot'), price = el.querySelector('.st-buy');
    const tile = (o) => `<button type="button" role="${o.multi ? 'checkbox' : 'radio'}" class="st-it ${o.cls || ''}${o.lock ? ' lk' : ''}" data-kind="${o.kind}" data-id="${o.id}" aria-checked="${!!o.on}" aria-label="${U.esc(o.name)}${o.lock ? ', ' + U.esc(o.lock) : ''}"${o.kind === 'victory' ? ' aria-description="Hold to watch"' : ''}${o.css ? ` style="${o.css}"` : ''}><span class="st-pic">${o.pic || ''}</span><b>${U.esc(o.short || o.name)}</b>${o.lock ? `<span class="st-lk">${o.lockN ? `<em>${o.lockN}</em>` : ''}</span>` : ''}${o.nw ? '<span class="st-nw" aria-label="New">New!</span>' : ''}<span class="st-ok" aria-hidden="true">${IC.ok}</span></button>`;
    // a song is its record, the owner's vinyl (tools/vinyl): its cover lies on the label, behind the record's picture, which has a window there with the light still on it
    const record = U.looks.record;
    // what comes out of cases (js/core/looks.js): yours, or locked with a case on it; won and not seen here yet: New!. Yours stand first
    const K = LFLooks, box = `<img class="st-ci" src="${H.caseIcon('small')}" alt="">`, boxed = (k, id) => K.has(k, id) ? {} : {lock: 'comes out of cases', lockN: box}, nw = (k, id) => ({nw: K.isFresh(k, id)});
    const costs = x => { const d = x.lock && LFProgress.lookOffer(kindOf[x.kind], x.id); if (d && !d.pass) x.lock += `, or ${U.fmt(d.n)} ${LF_CONFIG.premium}`; return x; };
    const mine = L => [...L.filter(x => !x.lock), ...L.filter(x => x.lock)].map(x => tile(costs(x)));
    const FILL = {
      colour: () => mine(skins().filter(s => !(s.dev || s.tester) || LFProgress.hasSkin(s.id)).map(s => { const own = LFProgress.hasSkin(s.id), of = s.pass || s.shop || s.lab ? 0 : boxed('skin', s.id); return Object.assign({kind: 'colour', id: s.id, name: s.name, short: s.short, on: P.skin === s.id, cls: 'c f-' + (s.finish || 'plastic') + (bluish(s.col) ? ' st-warm' : ''), lock: own ? '' : s.pass ? 'won on the Bad Pass' : s.shop ? 'in the Shop' : `unlocks at Clearance ${s.lab}`, lockN: own ? '' : s.pass ? U.ic('pass') : s.shop ? U.ic('bucks') : 'Clr ' + s.lab}, of, nw('skin', s.id)); })),
      dance: () => mine(LFAvatar.CELEBRATIONS.map(c => Object.assign({kind: 'dance', id: c.id, name: c.name, on: P.cele === c.id, cls: 'd'}, boxed('dance', c.id), nw('dance', c.id)))),
      music: () => [tile({kind: 'music', id: '', name: 'Shuffle', on: !P.song, cls: 'm', pic: record('media/vinyl/shuffle.webp?v=1')})].concat(mine((LF_CONFIG.songs || []).filter(s => LFProgress.songs().includes(s.id) || K.inPool('song', s.id)).map(s => Object.assign({kind: 'music', id: s.id, name: s.name, short: s.short, on: P.song === s.id, cls: 'm', pic: record(s.cover)}, boxed('song', s.id), nw('song', s.id))))),
      card: () => mine(LFCards.list().map(c => Object.assign({kind: 'card', id: c.id, name: c.name, short: c.short, on: look().card === c.id, cls: 'k', css: `--sk:${c.pal.base}`, pic: '<canvas class="st-art" aria-hidden="true"></canvas>'}, boxed('card', c.id), nw('card', c.id)))),
      entrance: () => mine(Object.entries(LFPresent.ENTRANCES).map(([id, e]) => Object.assign({kind: 'entrance', id, name: e.name, on: look().entrance === id, cls: 'e'}, boxed('entrance', id), nw('entrance', id)))),
      victory: () => { const on = LFCine.worn(); return mine(LFCine.list().map(d => { const lk = LFCine.lock(d.id); return Object.assign({kind: 'victory', id: d.id, name: d.name, short: d.short, on: on.includes(d.id), multi: true, cls: 'v r-' + d.rarity, lock: lk ? (lk === 'level' ? `unlocks at level ${(d.unlock || {}).level}` : lk === 'shop' ? 'in the shop soon' : 'locked') : '', lockN: lk === 'level' ? 'Lvl ' + (d.unlock || {}).level : ''}, boxed('victory', d.id), nw('victory', d.id)); })); }
    };
    // the robot into each tile that is waiting for it: those seen before at once, the rest drawn together
    async function bots() {
      if (!ready || over) return; const want = []; if (PICS.of !== P.skin) { for (const k of [...PICS.keys()]) if (!k.startsWith('colour')) PICS.delete(k); PICS.of = P.skin; }   // (only the colour you're in is kept)
      for (const b of items.querySelectorAll('.st-it:not(.m)')) {
        const {kind, id} = b.dataset, key = kind === 'colour' ? kind + id : kind === 'card' ? 'card' + P.skin : kind + id + P.skin, pic = b.querySelector('.st-pic'); if (pic.querySelector('.st-bot')) continue;
        if (PICS.has(key)) put(pic, PICS.get(key)); else want.push({key, kind, id, pic});
      }
      const L = want.filter((q, i) => want.findIndex(o => o.key === q.key) === i); if (!L.length) return; const k = Math.min(3, Math.max(1, devicePixelRatio || 1));
      const got = await GL().portraits(L.map(q => portrait(q.kind, q.id, P.skin)), Math.round(PW * k), Math.round(PH * k)); if (!got) return;
      L.forEach((q, i) => PICS.set(q.key, got[i])); if (!over) for (const q of want) if (q.pic.isConnected) put(q.pic, PICS.get(q.key), true);
    }
    function put(pic, src, fade) { const c = document.createElement('canvas'); c.className = 'st-bot' + (fade && t >= T.panel ? ' in' : ''); c.width = src.width; c.height = src.height; c.getContext('2d', PLAIN).drawImage(src, 0, 0); pic.querySelector('.st-bot') || pic.appendChild(c); }
    function names() {                                         // a long name is set a little smaller, to stay on its plate
      const L = [...items.querySelectorAll('.st-it b')].map(b => [b, b.scrollWidth, b.clientWidth]); for (const [b, w, room] of L) if (w > room) b.style.fontSize = Math.max(8, Math.floor(12.5 * room / w * 10) / 10 - .2) + 'px';
    }
    function thumbs() {                                       // the Title Cards' little pictures (again once their artwork is in)
      const dpr = Math.min(2, devicePixelRatio || 1), paint = () => { for (const b of items.querySelectorAll('.st-it.k')) { const c = b.querySelector('.st-art'), w = PW, h = PH, src = LFCards.paint(LFCards.get(b.dataset.id), w * dpr, h * dpr, {focus: [.5, .55], ink: false, tile: true}); c.width = src.width; c.height = src.height; c.getContext('2d', PLAIN).drawImage(src, 0, 0); } };
      paint(); const ids = LFCards.list().map(c => c.id); if (!LFCards.loaded(ids)) LFCards.ready(ids).then(() => { if (!over && tabNow === 'card') paint(); });
    }
    function show(id, quiet) {
      if (tabNow === id || !list.some(x => x.id === id)) return; const was = tabNow; tabNow = id; takeOff();
      for (const b of el.querySelectorAll('.st-tab')) b.setAttribute('aria-selected', String(b.dataset.tab === id));
      items.setAttribute('aria-label', TABS.find(x => x.id === id).name); items.setAttribute('role', id === 'victory' ? 'group' : 'radiogroup');
      items.innerHTML = FILL[id]().join(''); items.scrollLeft = 0; names(); bots(); items.classList.remove('in'); void items.offsetWidth; items.classList.add('in');
      const on = items.querySelector('[aria-checked="true"]'); if (on) items.scrollLeft = Math.max(0, on.offsetLeft - items.clientWidth / 2 + on.offsetWidth / 2);
      fresh(id); if (was === 'music') song(null); if (was === 'card') dropCard(); if (was) move(null);
      if (id === 'card') { thumbs(); if (!quiet) begin('card', look().card); }
      else if (!quiet) begin('hello', id);
    }
    const kindOf = {colour: 'skin', dance: 'dance', music: 'song', card: 'card', entrance: 'entrance', victory: 'victory'};
    function fresh(id) {                                       // what is new here has been seen now (its New! stays till you look at another tab); a dot on the tabs that still have some
      if (K.seen(kindOf[id])) LFProgress.save(); badge();
      for (const b of el.querySelectorAll('.st-tab')) b.classList.toggle('nw', K.fresh(kindOf[b.dataset.tab]) > 0);
    }
    function dropCard() { if (E.card && E.cardTo === 0) H.play('bgdn'); E.cardTo = -60; }   // the backdrop let down, if it's up
    const tick = k => { for (const b of items.querySelectorAll('.st-it')) b.setAttribute('aria-checked', String(Array.isArray(k) ? k.includes(b.dataset.id) : b.dataset.id === k)); };
    function pick(kind, id) {                                 // a tile tapped: kept at once, and the arms get on with it
      if (over || leaving >= 0 || t < T.panel && !skipped) return false; const b = items.querySelector(`[data-id="${id}"]`);
      if (b && !still) { b.classList.remove('hit'); void b.offsetWidth; b.classList.add('hit'); }
      const of = kindOf[kind], deal = LFProgress.lookOffer(of, id); if (deal) return tryOn(kind, id, deal);
      const no = msg => { H.sfx('deny'); H.buzz(20); H.toast(msg); begin('no'); return false; };
      if (!K.has(of, id)) return no(`${b ? b.getAttribute('aria-label').split(',')[0] : 'It'} comes out of cases`);
      if (kind === 'colour') {
        const s = skinOf(id); if (!LFProgress.hasSkin(id)) return no(s.pass ? `${s.name} is on the Bad Pass` : s.shop ? `${s.name} is in the Shop` : `${s.name} unlocks at Clearance ${s.lab}`);
        tried = null; sale(); if (id === P.skin && id === B.skin) { H.sfx('tick'); if (!(act && act.kind === 'spray')) begin('thumb'); return true; }   // (it's yours, or going on already)
        wear(kind, id); H.buzz(8); spray(id); return true;
      }
      H.buzz(6);
      if (kind !== 'victory') { tried = null; sale(); wear(kind, id); H.sfx('tick'); ACTOUT[kind](id); }
      else {
        const lk = LFCine.lock(id), d = LFCine.get(id); if (lk) return no(lk === 'level' ? `Unlocks at level ${(d.unlock || {}).level}` : lk === 'shop' ? 'In the shop soon' : 'Locked');
        const on = LFCine.worn(), want = on.includes(id) ? on.filter(x => x !== id) : on.concat(id); if (!want.length) { H.sfx('deny'); begin('no'); return false; }   // (one always stays on)
        tried = null; sale(); LFCine.wear(want); H.sfx('tick'); tick(LFCine.worn()); if (want.includes(id)) { move('cheerup', 2.4); begin('cheer'); } else begin('thumb');
      }
      return true;
    }
    const wear = (kind, id) => { ({colour: LFProgress.setSkin, dance: LFProgress.setCele, music: LFProgress.setSong, card: v => LFProgress.setLook('card', v), entrance: v => LFProgress.setLook('entrance', v), victory: v => LFCine.wear(LFCine.worn().concat(v))})[kind](id); tick(kind === 'victory' ? LFCine.worn() : id); };
    const ACTOUT = {dance: id => { move(id, true); begin('snap'); }, music: id => { song(id || pickSong()); begin('deck'); }, card: id => begin('card', id), entrance: id => { move(LFPresent.ENTRANCES[id].move, 2.6); begin('intro'); }, victory: id => film(id)};   // what a pick looks like, yours or only tried on

    // ---------- what you haven't got: tried on, and its price ----------
    // tried: {kind, id, deal: LFProgress.lookOffer's}. It is on you, dancing, playing, but nothing is kept: something of yours tapped, another tab, or Done, and it is
    // off again (a colour runs off the robot: wash). The key beside Done buys it, and it stays on. from: the key takes no tap in its first moment, which
    // was meant for what was there before
    let tried = null, from = 0, purse = null, purseT = 0;
    function tryOn(kind, id, deal) {
      if (!tried) from = performance.now() + 300; tried = {kind, id, deal}; sale(); H.buzz(6);
      if (kind !== 'colour') { H.sfx('tick'); ACTOUT[kind](id); }
      else if (id !== B.skin) spray(id); else { H.sfx('tick'); if (!(act && act.kind === 'spray')) begin('thumb'); }
      return true;
    }
    function takeOff() { if (!tried) return; tried = null; sale(); if (B.skin !== P.skin) wash(); }
    function sale() {                                          // the key, and your Platinum Credits at the top of the screen, as long as something is tried on
      const d = tried && tried.deal, was = price.hidden;
      for (const b of items.querySelectorAll('.st-it')) b.classList.toggle('try', !!d && b.dataset.id === tried.id);
      price.hidden = !d; foot.classList.toggle('sale', !!d); el.classList.toggle('trying', !!d); if (!d) return purseUp(false);
      const name = LFLooks.item({kind: kindOf[tried.kind], id: tried.id}).name; price.classList.toggle('poor', P.bucks < d.n);
      price.setAttribute('aria-label', d.claim ? `${name}: claim it on the Bad Pass` : `${name}: ${d.pass ? 'with the Bad Pass, ' : ''}${U.fmt(d.n)} ${LF_CONFIG.premium}`);
      price.innerHTML = U.key(d.claim ? 'g' : 'p', (d.pass ? U.ic('pass', 'st-ps') : '') + (d.claim ? '<b>Claim</b>' : U.price('bucks', d.n)));
      if (was && !still) price.animate([{transform: 'scale(.6)', opacity: 0}, {transform: 'none', opacity: 1}], {duration: 240, easing: 'cubic-bezier(.2,1.6,.4,1)'}); purseUp(true);
    }
    function purseUp(on, ms = 0) {
      clearTimeout(purseT); if (on && !purse) { purse = U.el(`<div class="st-purse">${U.bucksChip('dark')}</div>`); document.body.appendChild(purse); void purse.offsetWidth; }
      if (on) purse.classList.add('on'); else if (purse) purseT = setTimeout(() => { if (purse) purse.classList.remove('on'); }, ms);
    }
    const away = (page, f) => { drop(); H.page(page); if (f) requestAnimationFrame(f); };   // off to where it is sold
    function buy() {
      if (!tried || over || leaving >= 0 || performance.now() < from) return; const {kind, id, deal: d} = tried;
      if (d.pass) { H.sfx('tick'); return away('pass', d.claim ? null : () => setTimeout(() => { if (H.scr === 'pass') U.badpass.buy(); }, still ? 0 : 340)); }   // (the pass slides in, then what is in it)
      const was = P.bucks, tileOf = items.querySelector('.st-it.try');
      if (was < d.n) { H.sfx('tick'); H.buzz(30); H.toast(`${U.fmt(d.n - was)} more ${LF_CONFIG.premium} needed`); return away('shop', () => U.shop.focus('bucks')); }
      if (!LFProgress.buyLook(kindOf[kind], id)) return H.sfx('tick');
      H.play('buy', {own: true}); H.buzz([20, 40, 30]); mute = performance.now() + DEAF;   // (Done comes back to the middle: a second tap isn't for it)
      tried = null; sale(); purseUp(true); U.count(purse.querySelector('b'), was, P.bucks, 520); purseUp(false, 1700);
      wear(kind, id);
      if (tileOf) { const k = tileOf.querySelector('.st-lk'), r = tileOf.getBoundingClientRect(); tileOf.classList.remove('lk'); tileOf.setAttribute('aria-label', tileOf.querySelector('b').textContent); U.burst(r.left + r.width / 2, r.top + r.height / 2, {n: 26, colors: U.BUCKS});
        if (k) { const gone = () => k.remove(); if (still) gone(); else k.animate([{transform: 'none', opacity: 1}, {transform: 'translateY(-9px) scale(1.25)', opacity: 1, offset: .4}, {transform: 'translateY(26px) rotate(24deg) scale(.7)', opacity: 0}], {duration: 460, easing: 'ease-in', fill: 'forwards'}).onfinish = gone; } }
      E.ring = 1.3; if (kind === 'colour' || kind === 'card' || kind === 'victory') move('cheerup', 2.4);
      begin('cheer'); if (act.kind === 'cheer') act.then = kind === 'dance' ? ['snap'] : kind === 'music' ? ['deck'] : null;   // (and back to the beat)
    }
    function wash() {                                          // the paint that was only tried runs off, from the helmet down, and your own is under it
      const a = act && act.kind === 'spray' ? act : null, on = a && a.a < a.pre + a.on * .45 ? B.old : suitOf(B.skin);
      if (a) { paintHush(); act = null; C.spray = 0; } E.glow = E.stain = null;
      B.skin = P.skin; C.to = canCol(P.skin); C.metal = metal(P.skin); if (still || t < 0) { B.old = undefined; C.col = C.to; return; }
      B.old = on; B.front = 64; B.wet = .5; B.wash = 0; steam(0, 0, 12, {r: 13, z: 1, a: .42});
    }
    const pickSong = () => { const L = LFProgress.songs(); return L[Math.floor(Math.random() * L.length)] || null; };
    function song(id) { E.song = id || null; if (H.song) H.song.demo(id || null); E.ringTo = id ? rgb(songOf(id).col) : null; el.classList.toggle('playing', !!id); }
    function film(id) {                                       // a victory, as a win of yours plays it
      H.sfx('tick'); H.unlock(); song(null); me.film = true;
      LFCine.play({id, preview: true, over: true, onDone: () => { me.film = false; run(); }, who: {name: H.name || 'Researcher', skin: P.skin, card: look().card}});
    }
    // a victory's card held down plays its film, any of them, worn or not, locked or not. Let go sooner it's a tap, moved it's a swipe along the row;
    // once the film is on, the finger coming up does nothing more (lp.on)
    const HOLD = 420, lp = {b: null, t: 0, x: 0, y: 0, on: false};
    const letGo = () => { clearTimeout(lp.t); if (lp.b) lp.b.classList.remove('hold'); lp.b = null; };
    el.addEventListener('pointerdown', e => {
      letGo(); lp.on = false; const b = e.isPrimary && !e.button && e.target.closest('.st-it[data-kind="victory"]'); if (!b || over || leaving >= 0 || t < T.panel && !skipped) return;
      Object.assign(lp, {b, x: e.clientX, y: e.clientY}); b.classList.add('hold');
      lp.t = setTimeout(() => { letGo(); if (over || leaving >= 0 || me.film || !b.isConnected) return; lp.on = true; H.noTap(); H.buzz(14); const d = LFProgress.lookOffer('victory', b.dataset.id); if (d) tryOn('victory', b.dataset.id, d); else film(b.dataset.id); }, HOLD);
    });
    el.addEventListener('pointermove', e => { if (lp.b && Math.hypot(e.clientX - lp.x, e.clientY - lp.y) > 10) letGo(); });
    for (const k of ['pointerup', 'pointercancel', 'pointerleave']) el.addEventListener(k, letGo);
    el.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || over || lp.on && e.detail) return; H.unlock();
      if (b.dataset.tab) { H.buzz(5); show(b.dataset.tab); }   // (its sound: BTNSND in index.html)
      else if (b.dataset.kind) pick(b.dataset.kind, b.dataset.id);
      else if ('buy' in b.dataset) buy();
      else if ('done' in b.dataset) { H.buzz(8); close(); }
    });
    const key = e => { if (e.key === 'Escape') close(); }; addEventListener('keydown', key);

    // ---------- what the robot does ----------
    // (LFAnim.mover takes it from one move to the next and back to standing, turns and jumps finished, feet stepping. It moves in the room:
    // facing Home's way at rest and you in a move, where B.turn, which its shadow goes by, only follows)
    const mover = A.mover(() => LFAvatar.place(HOMEBOT.rig(), 0, 0, HOMEBOT.geo().turn), {face: .1}); mover.go(null, 0);
    function move(id, long, at) {
      if ((B.mv && B.mv.id) === (id || null) && long !== true && !long || !id && !B.mv) return;
      B.mv = id ? {id, till: long === true ? 1e9 : since + (long || 2), heard: at || 0, pull: 0, says: still ? null : LFPresent.hear(id)} : null; mover.go(id, since, {at: at || 0});
    }
    function feet() {                                         // it lands from a jump: its boots on the platform (and what the move says, if it has a voice: the YUH's)
      const m = B.mv; if (!m) return; const a = mover.time(since);
      for (const l of A.landings(m.id, m.heard, a)) if (a - l.t < .1) H.play('land', {vol: cl(.45 + l.high * .055, 0, 1), rate: rnd(.95, 1.05)});
      m.heard = a; if (m.says && leaving < 0) m.says(a);
    }
    const botPose = () => LFAvatar.place(mover.pose(since), 0, 0, -B.turn);
    // the dance kept on the song's beat (m: where that is): it starts where the song is, and then a hair faster or slower is all it takes,
    // never a jump in the middle of a step. It goes round with the song's sixteens; the song itself going back to another of its beats,
    // it crosses over to the step that belongs there
    const BEAT = .48, ROUND = 16 * BEAT;
    function onBeat(m, dt) {
      const q = B.mv; if (!q || q.id !== 'dance' || !m.on) return;
      const want = ((m.since % 16 + 16) % 16) * BEAT, off = want - mover.time(since), bar = 4 * BEAT, by = off - Math.round(off / bar) * bar;   // by: how far it is from the song, to the bar
      if (!q.on || Math.abs(by) > .3 && since - q.on > 1) { const first = !q.on; q.on = since; q.pull = 0; if (first ? Math.abs(off - Math.round(off / ROUND) * ROUND) > .1 : true) { move('dance', true, want + ROUND); B.mv.on = since; } return; }
      q.pull = cl(q.pull + by * dt * 2.5, -.35, .35); mover.nudge(cl(q.pull + by * 3, -.4, .4) * dt);
    }
    // ---------- what is in the air ----------
    const puff = o => { if (fx.length < 420) fx.push(Object.assign({age: 0, life: 1, vx: 0, vy: 0, vz: 0, drag: 2, s0: 2, s1: 8, a: .5, seed: Math.random() * 9, spin: rnd(0, 6), turn: rnd(-.8, .8), c: [.86, .93, .96], kind: 0, fall: 0, swirl: 0}, o)); };
    function steam(x, y, n, o = {}) { if (still) return; for (let i = 0; i < n; i++) { const a = i / n * TAU + rnd(0, .5), s = rnd(14, 26) * (o.v || 1); puff({x: x + S(a) * (o.r || 8), y: y + Math.cos(a) * (o.r || 8), z: (o.z == null ? -8 : o.z) + rnd(0, 2), vx: S(a) * s, vy: Math.cos(a) * s * .8, vz: rnd(4, 14), s0: 3, s1: rnd(10, 16) * (o.s || 1), life: rnd(.7, 1.3), a: o.a || .5, drag: 2.6}); } }
    function sparks(x, y, z, n, c, v = 34) { if (still) return; for (let i = 0; i < n; i++) { const a = rnd(0, TAU), e = rnd(-.3, 1.2); puff({x, y, z, vx: S(a) * Math.cos(e) * v * rnd(.4, 1), vy: Math.cos(a) * Math.cos(e) * v * rnd(.2, .7), vz: S(e) * v * rnd(.5, 1.1) + 8, s0: rnd(.9, 1.9), s1: .3, life: rnd(.4, .95), a: 1, drag: 1.4, fall: 46, kind: 1, c}); } }
    function air(dt) {
      for (let i = fx.length - 1; i >= 0; i--) {
        const p = fx[i]; p.age += dt; if (p.age >= p.life) { fx.splice(i, 1); continue; }
        const d = Math.exp(-p.drag * dt); p.vx *= d; p.vy *= d; p.vz = p.vz * d - p.fall * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; p.spin += p.turn * dt;
        if (p.swirl) { const a = p.swirl * dt, x = p.x, y = p.y; p.x = x * Math.cos(a) - y * S(a); p.y = x * S(a) + y * Math.cos(a); }
      }
      fx.sort((a, b) => b.y - a.y); let n = 0;
      for (const p of fx) { const u = p.age / p.life, k = p.kind ? 1 - u * u : ss(0, p.fadeIn || .12, u) * (1 - ss(.35, 1, u)), o = n++ * 12; vb[o] = p.x; vb[o + 1] = p.y; vb[o + 2] = p.z; vb[o + 3] = mix(p.s0, p.s1, out3(u)); vb[o + 4] = p.a * k; vb[o + 5] = p.seed; vb[o + 6] = p.age; vb[o + 7] = p.spin; vb[o + 8] = p.c[0]; vb[o + 9] = p.c[1]; vb[o + 10] = p.c[2]; vb[o + 11] = p.kind; if (n >= 420) break; }
      return n;
    }

    // ---------- what the arms do ----------
    // each act: from its age (s), where both arms should be (one it doesn't mention rests); in: how long they take to swing into it; ends says when they go back to rest. cue(name, at, f) does f once, as the act passes at
    const up2 = (a, b, t) => back(go(a, b, t)), wave = (a, hz) => S(a * hz * TAU);
    const ACTS = {
      hello: {in: .22, ends: .75, f: a => ({l: restL([0, -2, 2.5], {c: a < .42 ? 'wide' : 'open', f: [-.62, -.30, .30]}), r: restR([.5, -2, 2.5], {up: [.12, -.10, 1]})})},
      // a thumb up: the fist drawn back a touch, then held out, the thumb last
      thumb: {in: .2, ends: 1.2, f: a => ({l: {at: add([23, 12, 35], [1.5 * (1 - ss(.10, .26, a)), 0, -3 * (1 - up2(.12, .42, a))]), f: [-.55, -.80, .08], p: [-.82, .55, 0], c: a < .16 ? 'fist' : 'thumb', k: 22, d: .72}, r: restR([1, 0, .8 * up2(.12, .42, a)])})},
      // no, no: one finger up, wagging from the wrist; the other hand keeps its can to itself
      no: {in: .2, ends: 1.15, f: a => { const w = S((a - .16) * 16.5) * ss(.14, .24, a) * (1 - ss(.85, 1.08, a)); return {l: {at: [25 - 1.2 * w, 11, 36], f: [.10, -.12, 1], p: [.10, -1, -.10], c: 'point', k: 22, x: {d: [0, 0, 0], r: [0, -.36 * w, 0]}}, r: restR([3.5, 4, -3], {up: [.30, .10, 1]})}; }},
      // snapping along: cocked as the beat comes, and on it the finger is off, the wrist dropping with it
      snap: {in: .26, ends: 1e9, beat: .48, f: a => { const b = a / .48, k = (b % 1 + 1) % 1, hit = Math.exp(-k * 4) * (1 - ss(.6, .9, k)), cock = ss(.50, .90, k), sway = S(b * Math.PI * .5); return {
        l: {at: [25 + 1.2 * sway, 11 - 2.5 * hit, 36.5 + 4 * cock - 3 * hit], f: [-.06 - .50 * hit, -.08 - .42 * hit, 1 - .45 * hit], p: [.60 - .15 * hit, -.80, -.20 * hit], c: k < .5 ? 'snap' : 'cock', k: 32, d: .7},
        r: restR([1.2 * sway, -1, 1.6 * Math.abs(S(b * Math.PI))], {up: [-.20 + .24 * sway, -.10, 1], k: 26})}; }},
      // a song: the can is its shaker, the free hand rides the beat, and every other two bars it throws the horns up
      deck: {in: .3, ends: 1e9, f: a => { const m = beat(), b = (m.since % 1 + 1) % 1, hit = Math.exp(-b * 4.2) * (b > 0) , lift = ss(.45, .95, b), side = S(m.since * Math.PI * .5), horns = m.on && m.since >= 8 && Math.floor(m.since / 8) % 2 === 1; return {
        l: horns ? {at: [23.2 + 1.2 * side, 12, 36 + 5 * lift - 2.5 * hit], f: [-.10 - .18 * side, -.10, 1], p: [-.18, -1, 0], c: 'horns', k: 28, d: .74}
          : {at: [24.5 + 1.2 * side, 14, 39.5 + 3.5 * lift - 2 * hit], f: [-.75, -.30, .50 * lift - .55 * hit], p: [-.40, .30, -.85], c: 'open', k: 28, d: .7},
        r: restR([1.6 * side, -2, 4.6 * lift - 2.4 * hit], {up: [-.12 + .30 * side, -.10, 1], k: 28, d: .74})}; }},
      // the Title Card: down for it, its corner caught as it comes up, and hauled the rest of the way till it locks; then let go
      card: {in: .3, ends: 1.5, f: a => { const z = E.cardZ, c = a < .36 ? -60 : z, pull = Math.max(-20, c), shut = c > -25 && a < 1.2, free = ss(1.2, 1.42, a); return {
        l: EDGE({at: [24.5 + 2.5 * free, 30.2 - 4 * free - (shut ? 0 : 1.4), pull + 46], f: [-.82, .23, .52], p: [-.07, .86, -.50], c: shut ? 'edge' : a < 1.1 ? 'wide' : 'open', yaw: 0, k: 30, d: .95, drag: .3}),
        r: CAN({at: [24.5, 15, 26 + 15 * cl((pull + 20) / 20)], up: [.05 - .25 * cl((pull + 20) / 20), -.12, 1], dir: [-.60, -.80, 0], yaw: 0, k: 24, d: .8})}; }},
      // an entrance: both hands drawn in, then swept open on you: here they are!
      intro: {in: .18, ends: 1.95, f: a => { const o = up2(.16, .52, a), s = ss(.14, .4, a), h = wave(a, .8) * .5 * ss(.6, .9, a); return {
        l: {at: [mix(25, 27, s), mix(14, 9, s), mix(37, 34, o) + h], f: [mix(-.10, -.92, s), mix(-.20, -.30, s), mix(1, .15, s)], p: [mix(-.6, .10, s), mix(-.8, -.30, s), mix(0, .95, s)], c: a < .2 ? 'fist' : 'open', k: 23, d: .74},
        r: restR([mix(2, .5, s), -3, mix(-5, 4, o) + h], {up: [mix(.25, -.32, o), -.10, 1], k: 23, d: .74})}; }},
      // a victory: the fist pumped three times, the can held high and let off, then the hand flung open
      cheer: {in: .2, ends: 2.3, f: a => { const n = a * 2.65, b = n % 1, on = 1 - ss(1.2, 1.4, a), u = Math.sin(Math.PI * Math.min(1, b * 1.15)) ** 1.3 * on, w = wave(a, 5) * ss(1.45, 1.6, a) * (1 - ss(1.95, 2.2, a)); return {
        l: on > .4 ? {at: [23.5, 12, 33 + 9 * u], f: [-.10, -.12, 1], p: [.55, -.83, 0], c: 'fist', k: 27, d: .74} : {at: [24, 11, 41], f: [.10, -.12, 1], p: [-.15, -1, 0], c: 'wide', k: 24, d: .7, x: {d: [0, 0, 0], r: [0, .20 * w, 0]}},
        r: restR([1.5, -3, 1 + 7 * (on > .4 ? u : 1)], {up: [.04, -.05, 1], k: 26, d: .76, c: a > .2 && a < 1.7 ? 'press' : 'can'})}; }},
      shake: {in: .2, ends: .95, f: a => { const e = ss(.08, .2, a) * (1 - ss(.7, .88, a)), w = S((a - .08) * 37) * e; return {r: restR([.5, -2, 1.5], {up: [-.05, -.10, 1], x: {d: [.5 * w, 0, 2.5 * w], r: [0, .16 * w, 0]}})}; }},
      drum: {in: .25, ends: 1.4, f: a => { const c = RG().flat(RG().HANDS.open), e = ss(.1, .25, a) * (1 - ss(1.1, 1.35, a)); for (let f = 0; f < 4; f++) { const v = Math.max(0, S(a * 12 - f * .85)) * e; c[f * 3] += .62 * v; c[f * 3 + 1] += .35 * v; } return {l: restL([0, -1.5, .5], {c, f: [-.80, -.30, -.12]})}; }},
      crack: {in: .25, ends: 1.35, f: a => ({l: restL([-1, -4, a < .62 ? -1.5 : 2], {c: a < .62 ? 'fist' : a < 1.05 ? 'wide' : 'open', f: [-.60, -.40, a < .62 ? .25 : .60], p: [-.35, .55, -.60], k: 20, d: .7})})},
      spray: {in: .24, f: sprayF}
    };
    const beat = () => { const b = H.song && E.song ? H.song.beat() : null; return b || {since: since * 2, k: .7 * Math.exp(-((since * 2) % 1) * 5), on: false}; };
    const SERVO = {hello: ['small'], thumb: ['mid'], no: ['mid', .8], snap: ['mid'], deck: ['mid'], card: ['big'], intro: ['big'], cheer: ['big'], drum: ['small', .6], crack: ['small', .6]};   // how big a move of the arms each is, and how loud
    const servo = (size, vol = 1) => H.armSnd(size, vol);
    function begin(kind, id) { if (kind !== 'spray' && act && act.kind === 'spray' && act.a < act.len - .25 && kind !== 'card') { act.then = [kind, id]; return; } if (act && act.kind === 'spray' && kind !== 'spray') dry(); act = {kind, id, a: 0, did: {}, n: ++aid}; if (SERVO[kind]) servo(...SERVO[kind]); if (kind === 'shake') rattle(.7, .6); fid = rnd(7, 12); }
    function dry() { if (act.a < act.pre + act.on) paintHush(); B.old = undefined; B.wet = .12; E.glow = E.stain = null; C.spray = 0; }   // a spraying cut short: the new colour's on, and the cloud's gone
    const cue = (n, at, f) => { if (act && act.a >= at && !act.did[n]) { act.did[n] = true; f(); } };

    // ---- the spraying: the can shaken; the paint going on from the helmet to the boots as the platform turns the robot round; the cloud; and out of it, the new one ----
    const DUR = {pre: .62, on: 1.45, settle: 1.15};           // (pre: four shakes of the can)
    const facing = a => TAU * Math.ceil((a + Math.PI) / TAU);   // where a turn from here ends: facing you, half a turn on at least. (However often a colour is tapped, it never stops anywhere else)
    let paintSnd = []; const inSnd = [], paintHush = () => { for (const q of paintSnd) H.hush(q, .04); paintSnd = []; };
    function spray(id) {
      const a = act && act.kind === 'spray' && act.a < act.pre + act.on ? act : null, quick = !!a; B.wash = null;
      if (a) B.old = a.a > a.pre + a.on * .45 ? suitOf(a.id) : B.old;                           // (another colour while one is going on: over whatever there's most of, inside the cloud)
      else B.old = suitOf(B.skin);
      B.skin = id; C.to = canCol(id); C.metal = metal(id); B.front = 64;
      if (still) { B.old = undefined; C.col = C.to; H.play('chime'); return; }
      begin('spray', id); act.pre = quick ? .16 : DUR.pre; act.on = DUR.on; act.len = act.pre + DUR.on + DUR.settle; act.from = B.spin; act.turnTo = facing(B.spin); act.em = 0; move(null); B.wet = 0;
      paintHush(); if (quick) servo('mid'); else paintSnd.push(rattle(DUR.pre));
    }
    // the can is shaken, then comes round in front and works down you: it's always pointed at where the paint is going on, its strokes
    // swinging across you, the finger down on its button. The free hand gives you the spin, keeps well out of the cloud, and has its thumb up for the one who comes out
    const square = (up, d) => { const k = up[0] * d[0] + up[1] * d[1] + up[2] * d[2]; return up.map((v, i) => v - d[i] * k); }, toward = (a, b) => { const d = b.map((v, i) => v - a[i]), l = Math.hypot(...d); return d.map(v => v / l); };
    function sprayF(a) {
      const p = act.pre, u = go(p, p + act.on, a), sw = S((a - p) * 13.5), end = a - p - act.on; let r, l;
      if (a < p - .10) { const e = ss(.04, .14, a) * (1 - ss(p - .22, p - .12, a)), w = S(a * 37) * e; r = restR([1.5, -5, 0], {up: [-.02, -.10, 1], k: 24, x: {d: [.5 * w, 0, 2.6 * w], r: [0, .18 * w, 0]}}); }
      else if (end < .02) {                                   // (its middle goes down with the paint, a little behind it, and swings with the wrist)
        const h = mix(41, 17, ss(0, 1, u)), at = [25 - 1.2 * S(u * Math.PI), 5 + 2.2 * sw, h], to = act.to = [0, -2 + 5.5 * sw, cl(B.front + 3, 5, 46)], dir = toward([at[0], at[1], at[2] + 8], [to[0], to[1] - 1.5, Math.max(to[2], at[2] - 1)]);
        r = CAN({at, dir, up: square([0, -.06 + .10 * sw, 1], dir), c: u > 0 && u < 1 ? 'press' : 'can', k: 25, d: .88, drag: .35});
      } else r = restR([1.5 - 1.5 * ss(.3, .7, end), -2, 2.5 * hump(end, .42, .2)], {up: [mix(.42, -.20, ss(.22, .62, end)), -.10, 1], k: 18, d: .78});   // (off the button, and its nose up with a flourish)
      const n = since * 5, fling = ss(p - .12, p + .26, a);
      if (a < p - .12) l = PALM({at: [22, 15, 30], f: [-.75, -.55, .30], p: [-.60, .70, -.10], c: 'open', k: 22});                                     // a hand at your shoulder, from behind
      else if (a < p + .34) l = PALM({at: [21.5 + 4 * S(fling * Math.PI), mix(15, -7, fling), 30 + 2 * fling], f: [-.60 - .3 * (1 - fling), mix(-.30, -.85, fling), .12], p: [mix(-.5, -.85, fling), mix(.8, -.25, fling), 0], c: fling < .5 ? 'open' : 'wide', k: 24, d: .8});   // ... and round it goes
      else if (end < .02) l = PALM({at: [27 + .7 * S(n), 13, 37 + Math.cos(n * .8)], f: [-.22, -.30, .95], p: [-.95, -.25, -.20], c: 'wide', k: 14, d: .85});   // (out of the cloud, palm to it)
      else l = ACTS.thumb.f(Math.max(0, end - .12)).l;
      return {r, l, seg: a < p - .12 ? 0 : a < p + .34 ? 1 : end < .02 ? 2 : 3, rseg: a < p - .10 ? 0 : end < .02 ? 1 : 2};
    }
    const wide = h => mix(mix(13, 7, ss(1, 15, h)), mix(12.5, 4.5, ss(38, 49, h)), ss(17, 30, h));   // how far out the cloud stands at a height: out over the platform, in at the waist, round the head
    function paint(dt) {                                      // each frame of it: the paint and the cloud
      const a = act, p = a.pre, u = go(p, p + a.on, a.a), c = C.to, pale = c.map(v => mix(v, 1, .1)), settle = a.a - p - a.on;
      cue('turn', p - .1, () => { paintSnd.push(H.play('spin')); servo('mid', .8); }); cue('hiss', p - .02, () => { paintSnd.push(a.hiss = H.play('spray')); H.rumble(90); });
      cue('off', p + a.on - .04, () => { H.hush(a.hiss, .05); servo('small'); });
      B.spin = a.from + (a.turnTo - a.from) * ss(p - .1, p + a.on + .1, a.a);
      B.front = mix(60, -11, u < 1 ? ss(.04, .97, u) * .35 + .65 * go(.06, .95, u) : 1); if (a.a < p) B.front = 64;
      B.wet = a.a < p ? 0 : Math.max(B.wet, ss(.1, .5, u)) * (settle > 0 ? 1 - .75 * ss(.1, 1, settle) : 1);
      E.glow = [...c, .85 * ss(0, .15, u) * (1 - ss(0, .6, settle))];
      E.stain = [...c, .85 * ss(.15, .8, u) * (1 - ss(.2, .95, settle))]; C.spray = u > 0 && u < 1 ? 1 : 0;
      if (u > 0 && u < 1 && can0) {
        a.em += dt * 120;
        for (; a.em > 0; a.em--) {                            // out of the nozzle: fast, fine, spreading
          const n = can0.nozzle, core = Math.random() < .55, w = core ? 2.2 : 6, g = act.to || [0, -2, cl(B.front + 3, 5, 46)], aim = [g[0] - n[0] + rnd(-w, w), g[1] - n[1] + rnd(-w, w), g[2] - n[2] + rnd(-w, w)], d = Math.hypot(...aim), v = core ? rnd(96, 124) : rnd(60, 90), k = rnd(0, .02);
          puff({x: n[0] + aim[0] / d * v * k, y: n[1] + aim[1] / d * v * k, z: n[2] + aim[2] / d * v * k, vx: aim[0] / d * v, vy: aim[1] / d * v, vz: aim[2] / d * v, drag: core ? 1.8 : 3, s0: core ? .45 : .7, s1: core ? rnd(3, 4.6) : rnd(5, 8.5), life: core ? rnd(.2, .28) : rnd(.32, .5), a: core ? .95 : .55, c: pale, fadeIn: .02});
        }
        a.em2 = (a.em2 || 0) + dt * (70 + 90 * ss(.6, .85, u));
        for (; a.em2 > 0; a.em2--) {                          // and billowing round the robot where it lands
          const q = rnd(0, TAU), h = u > .62 ? rnd(2, 49) : cl(B.front + rnd(-9, 10), 2, 49), w = wide(h); puff({x: S(q) * w, y: Math.cos(q) * w * .9 - (h > 28 ? 7 : 3), z: h, vx: S(q) * rnd(2, 12), vy: Math.cos(q) * rnd(0, 8) - 3, vz: rnd(-3, 9), drag: 1.6, s0: rnd(4, 6), s1: rnd(8, 14), life: rnd(.75, 1.15), a: rnd(.7, .95), c: pale.map(v => cl(v * rnd(.9, 1.08))), swirl: rnd(1.2, 2.8), fadeIn: .1});
        }
      }
      cue('burst', p + a.on * .93, () => { for (let i = 0; i < 38; i++) { const q = rnd(0, TAU), h = 2 + (i + .5) / 38 * 46, w = wide(h); puff({x: S(q) * w * .8, y: -5 - rnd(0, 6) - (h > 28 ? 5 : 0), z: h, vx: S(q) * w * rnd(.4, 2.6), vy: rnd(-6, 2), vz: rnd(-2, 10), drag: 2.4, s0: 6, s1: rnd(9, 14.5), life: rnd(.62, .95), a: .95, c: pale.map(v => cl(v * rnd(.92, 1.08))), swirl: rnd(1, 2.4), fadeIn: .1}); }
        for (let i = 0; i < 16; i++) { const q = i / 16 * TAU + rnd(0, .3); puff({x: S(q) * 9, y: Math.cos(q) * 9 - 2, z: rnd(2, 5), vx: S(q) * rnd(26, 44), vy: Math.cos(q) * rnd(18, 30), vz: rnd(1, 5), drag: 2.8, s0: 5, s1: rnd(8, 12), life: rnd(.7, 1), a: .85, c: pale.map(v => cl(v * rnd(.9, 1.05))), fadeIn: .08}); } });   // all of it in the cloud, which rolls out over the platform
      cue('new', p + a.on + .34, () => { sparks(0, -8, 30, 26, c.map(v => mix(v, 1, .45)), 46); E.ringTo = null; E.ring = 1.3; H.play('chime'); H.buzz(14); move(['flex', 'fistpump', 'cheerup'][aid % 3], 1.9); B.flash = .22; });
      if (settle > .3 && B.old !== undefined) B.old = undefined;
      if (a.a >= a.len) { E.glow = E.stain = null; B.wet = .12; const n = a.then; act = null; if (n) begin(...n); }
    }
    let can0 = null;

    const doing = {r: 'rest', l: 'rest'}, turnTo = (A, side, key, s) => { if (doing[side] !== key) { doing[side] = key; A.go(s); } };
    function aims(dt) {
      since += dt; const bob = [.5 * S(since * 1.1), .35 * S(since * .9 + 1), .65 * S(since * 1.35 + .6)], bo2 = [.5 * S(since * .97 + 2), .3 * S(since * 1.2), .7 * S(since * 1.2 + 3)];
      let r = null, l = null, sr = 0, sl = 0;
      if (act) {
        act.a += dt; const X = ACTS[act.kind], o = X.f(act.a) || {}; r = o.r; l = o.l && !o.l.w ? PALM(o.l) : o.l; sr = o.rseg || 0; sl = o.seg || 0;
        const key = act.kind + ':' + act.n, ms = X.in || .3;                                 // (a new move, or the next part of this one: they ease over to it)
        turnTo(R, 'r', r ? key + sr : 'rest', r ? (sr ? .24 : ms) : .4); turnTo(L, 'l', l ? key + sl : 'rest', l ? (sl ? .22 : ms) : .4);
        if (act.kind === 'spray') paint(dt); else if (act.kind === 'card') cardWork();
        else if (act.kind === 'cheer') { cue('pop', .3, () => { for (const c of [[1, .8, .25], [.35, .9, 1], [1, .35, .7]]) sparks(rnd(-12, 12), 4, 54, 12, c, 40); H.sfx('stShine'); }); }
        else if (act.kind === 'intro') cue('in', .02, () => { steam(0, 0, 14, {r: 17, z: 1, a: .42}); E.ring = 1.2; });
        else if (act.kind === 'no') { HOMEBOT.look([.2, .02, 0], .6); }
        else if (act.kind === 'snap') { const b = Math.floor(act.a / .48); if (b !== act.b && act.a > .3) { act.b = b; E.ring = Math.max(E.ring, .8); } }   // (the platform answers each snap)
        if (act && X.ends && act.a > X.ends) { if (['thumb', 'no', 'intro', 'cheer'].includes(act.kind)) servo('small', .7); const n = act.then; act = null; if (n) begin(...n); }   // (back to where they rest, or to what it was in the middle of)
      } else if (t > T.end && leaving < 0 && !still && (fid -= dt) <= 0) begin(Math.random() < .12 ? 'shake' : Math.random() < .5 ? 'drum' : 'crack');   // (left alone, the hands fidget; the can is shaken only about every minute and a half)
      if (!act) { turnTo(R, 'r', 'rest', .46); turnTo(L, 'l', 'rest', .5); }
      if (!l) { const c = RG().flat(RG().HANDS.rest); if (!still) for (let f = 0; f < 4; f++) c[f * 3] += .07 * S(since * 1.25 - f * .55); l = restL(bo2, {c}); }   // (at rest it breathes: the hand drifts, a ripple goes through its fingers)
      return {r: r || restR(bob), l};
    }
    function cardWork() {                                     // down for it, and up it comes
      cue('old', 0, dropCard);
      cue('paint', .2, () => { const c = LFCards.get(act.id), W = Math.round(512 * 1.02), draw = () => { if (!over) GL().setCard(LFCards.paint(c, W, 512, {focus: [.5, .52], tile: true}), rgb6(c.pal.rim)); }; draw(); E.card = act.id; const id = act.id; if (!LFCards.loaded([id])) LFCards.ready([id]).then(() => { if (!over && E.card === id) draw(); }); });
      cue('up', .36, () => { E.cardZ = -60; E.cardTo = 0; E.cardAt = since; H.play('bgup'); steam(0, 32, 10, {r: 14, a: .35}); HOMEBOT.look([-.9, .05, .04], .9); });
    }
    const rgb6 = v => typeof v === 'string' ? rgb(v) : v;

    // ---------- in a hurry ----------
    // Tapping while it all comes in: the first tap hurries it (its sounds start further in, so that they still lock and latch with it), the next
    // cuts to the end: the panel is there at once, and the robot and the arms with it, as soon as they can be drawn. Once the arms have locked
    // a tap is only a tap. Before any of that a tap on the panel, as it comes up, is a pick
    const sooner = left => fast > 1 ? {at: left / fast - left} : undefined;                                  // a sound whose point is that many seconds in, started so far in that it comes as soon as this does
    const flips = k => { for (const a of el.getAnimations({subtree: true})) if (a.effect.getComputedTiming().endTime < 1e6) k ? a.updatePlaybackRate(k) : a.finish(); };   // the panel's own: that many times faster, or done (0)
    function there() {                                        // where the way in ends
      t = T.end; R.aim(restR()); L.aim(restL()); R.snap(); L.snap(); el.classList.add('on'); if (!still) { flips(0); E.ring = 1; E.jolt = 1; HOMEBOT.look([-.4875, .03, 0], .25); }
      H.play('armsup', {at: .04 - ARMSLOCK}); if (tabNow === 'card') begin('card', look().card);
    }
    function tapped(e) {
      const now = performance.now(); if (!e.isPrimary || over || me.film || e.target.closest && e.target.closest('.ov,.sh')) return;
      if (now < mute) { mute = now + DEAF; return e.stopPropagation(); }
      if (still || skipped || leaving >= 0 || t >= T.lock || fast === 1 && t >= T.panel && el.contains(e.target)) return; e.stopPropagation(); mute = 0;
      if (fast === 1) {
        fast = HURRY; H.buzz(8); for (const a of bars) a.updatePlaybackRate(HURRY); quiet(); if (t < 0) return;
        inSnd.push(H.play('armsup', {at: (ARMSLOCK - t) / fast - ARMSLOCK})); if (t >= T.panel) { flips(fast); inSnd.push(H.play('pnup', {at: (ARMSLOCK - t) / fast - PANELLATCH})); } return;
      }
      skipped = true; fast = 1; mute = now + DEAF; H.buzz(20); quiet(); H.hush(canIn, .05); for (const a of bars) a.finish(); el.classList.add('on'); flips(0); if (t >= 0) there(); run();
    }
    const quiet = () => { for (const q of inSnd.splice(0)) H.hush(q, .05); };
    const clicked = e => { if (performance.now() < mute) { e.stopPropagation(); e.preventDefault(); } };     // (and the click each of those taps makes)
    addEventListener('pointerdown', tapped, true); addEventListener('click', clicked, true);

    // ---------- one step of it all ----------
    function aimDy() { const g = HOMEBOT.geo(), top = innerHeight - el.querySelector('.st-dr').offsetHeight, foot = g.oy + 1226 * g.s, headTop = g.oy + (g.feet[1] - 63 * g.k) * g.s, roof = 18 + (parseFloat(getComputedStyle(el).getPropertyValue('--sat')) || 0);
      const room = top - 12 - roof, need = foot - headTop, z = cl(room / need, .72, 1.03); return {zoom: z, dy: (top - 12) - (g.H / 2 + (foot - g.H / 2) * z), full: g}; }
    let frameTo = null;
    function step(dt) {
      if (over) return;
      HOMEBOT.step(dt, true);
      if (t < 0) {                                            // the arm is on its way out; the floor opens once it's clear and everything is ready
        armStep(dt); if (skipped) M.out = M.v = 0; if (M.out < .1 && ready) { t = 0; HOMEBOT.hold(true); if (still || skipped) there(); }
        if (t < 0) return;
      }
      const tw = t; t += dt; if (leaving >= 0) leaving += dt; if (t >= T.lock) fast = 1;
      const at = (n, when, f) => { if (leaving < 0 && tw <= when && t > when && !noted[n]) { noted[n] = 1; f(); } };
      const px = GL().POD[0], py = GL().POD[1];
      at('hole', 0, () => { inSnd.push(H.play('armsup', sooner(ARMSLOCK))); H.rumble(110); E.ring = .8; }); at('pod', T.pod, () => { for (const s of [1, -1]) steam(s * px, py, 13, {a: .6}); HOMEBOT.look([-.95, .02, 0], .5); });
      at('look', .9, () => HOMEBOT.look([.5, .08, 0], .6)); at('arm', T.arm, () => { for (const s of [1, -1]) steam(s * px, py, 9, {z: 3, r: 5, a: .5, s: .8}); });
      at('panel', T.panel, () => { el.classList.add('on'); flips(fast); inSnd.push(H.play('pnup', sooner(PANELLATCH))); }); at('lock', T.lock, () => { H.rumble(60); E.jolt = 1; }); at('you', T.show - .1, () => HOMEBOT.look([-.4875, .03, 0], 1.6)); at('show', T.show, () => { if (tabNow === 'card') return begin('card', look().card); if (act) return; begin('shake'); });
      // the arms: what they should be doing, then their joints
      const w = aims(dt);
      if (!(act && act.kind === 'spray')) { const u = TAU * Math.round(B.spin / TAU); B.spin += (u - B.spin) * Math.min(1, dt * 7); if (Math.abs(u - B.spin) < .002) B.spin = 0; }   // (a turn cut short: round to you)
      if (leaving < 0 && t < T.show) {                        // (they unfold in time to lock as their sound does, the left a moment behind; its fingers flex as it gets there)
        const g = (A, n, at) => { if (t >= at && !noted[n]) { noted[n] = 1; A.go(ARMSLOCK - at); } return t >= at; };
        R.aim(Object.assign(g(R, 'ur', T.unfold) ? restR([0, 0, 0], {drag: .5}) : Object.assign({}, STOW), {k: 26, d: .62, c: 'can'}));
        L.aim(Object.assign(g(L, 'ul', T.unfold + .06) ? restL([0, 0, 0], {drag: .5}) : Object.assign({}, STOW), {k: 26, d: .62, c: t < T.unfold + .2 ? 'fist' : t < T.show - .1 ? 'wide' : 'rest'}));
      }
      else if (leaving >= 0) { if (!noted.fold) { noted.fold = 1; R.go(.32); L.go(.32); } R.aim(Object.assign({}, STOW, {c: 'can'})); L.aim(Object.assign({}, STOW, {c: 'fist'})); }
      else { R.aim(w.r); L.aim(w.l); }
      R.step(dt); L.step(dt);
      E.rise = leaving >= 0 ? -56 * ss(.22, .78, leaving) : still ? 0 : -56 * (1 - out3(go(T.arm, T.arm + .76, t)));
      // the pods
      const D = leaving >= 0 ? leaving : 0; E.hole = leaving >= 0 ? 1 - ss(.92, 1.12, D) : still ? 1 : ss(0, .26, t);
      E.up = leaving >= 0 ? 1 - ss(.72, .98, D) : still ? 1 : back(go(T.pod, T.pod + .46, t)); E.open = leaving >= 0 ? 1 - ss(.5, .8, D) : still ? 1 : back(go(T.flap, T.flap + .42, t));
      const gv = leaving >= 0 ? -7 * hump(D, .5, .3) : 9 * hump(t, 1.05, .55); E.gear += gv * dt + .035 * (R.v[0] + L.v[0]) * dt * 8;
      if (leaving >= 0) { const c = (n, when, f) => { if (leaving >= when && !noted[n]) { noted[n] = 1; f(); } }; c('o2', .74, () => { for (const s of [1, -1]) steam(s * px, py, 8, {a: .45}); }); c('o3', .97, () => H.rumble(60)); }
      // the robot, its colour, the lights
      if (B.wash != null) { const u = go(0, .55, B.wash += dt); B.front = mix(60, -11, u); if (u >= 1) { B.wash = null; B.old = undefined; B.wet = .12; } }
      C.col = C.col.map((v, i) => v + (C.to[i] - v) * Math.min(1, dt * 9)); B.flash = Math.max(0, B.flash - dt * 2.2); B.worn = B.old !== undefined ? 0 : B.worn + dt; E.ring += (.28 * (leaving < 0) * ss(T.panel, T.end, t) - E.ring) * Math.min(1, dt * 2.6); E.jolt *= Math.exp(-dt * 8);
      if (E.song) { const m = beat(); E.ring = Math.max(E.ring, .15 + 1.05 * m.k); if (!B.mv && t > T.end) move('dance', true); onBeat(m, dt); }
      const rc = E.ringTo || [.16, .92, 1]; E.ringc = E.ringc.map((v, i) => v + (rc[i] - v) * Math.min(1, dt * 6));
      feet(); if (B.mv && since > B.mv.till && (mover.steady(since) || since > B.mv.till + 1.2)) move(null);   // (never in the middle of a jump or a turn)
      const face = leaving < 0 && B.mv ? .1 : HOMEBOT.geo().turn; B.turn += (face - B.turn) * Math.min(1, dt * 5);
      if (E.cardTo < -1) E.cardZ += (E.cardTo - E.cardZ) * Math.min(1, dt * 9); else { const u = since - E.cardAt, k = cl((u - .06) / (CARDUP - .06)), q = u - CARDUP; E.cardZ = -60 * (1 - k * k * k * (k * (6 * k - 15) + 10)) + (q > 0 ? .9 * S(q * 30) * Math.exp(-q * 13) : 0); } 
      // the camera
      if (!frameTo) frameTo = aimDy(); const k = still ? 1 : leaving >= 0 ? 1 - ss(.15, .95, D) : ss(.12, 1.6, t); E.k = k; zoom = mix(1, frameTo.zoom, k); dy = frameTo.dy * k;
      if (leaving >= OUT || still && leaving >= 0) finish();
    }
    function scene(dt) {
      const m = [R.bones(E.rise), L.bones(E.rise)]; can0 = RG().can(R); const n = air(dt), sp = B.spin % TAU;
      const pose = botPose(), j = E.jolt * 3;
      return {cam: {zoom, dx: j * S(since * 70), dy: dy + j * S(since * 83 + 1), px: .5, py: .5}, vig: 1 - .35 * E.k, dim: .42 * E.k, ring: Math.max(0, E.ring), ringc: E.ringc, spin: sp, stain: E.stain, glow: E.glow,
        pod: {up: E.up, open: E.open, gear: E.gear, hole: E.hole, amber: .85 + .25 * S(since * 3) + E.jolt}, arms: t >= T.arm - .02 || still ? {m, clip: E.rise < -.4 ? .55 : -9.9} : null, can: {m: new Float32Array(can0.m), col: lin(C.col), metal: C.metal}, card: E.card && E.cardZ > -59 ? {z: E.cardZ, a: 1} : null,
        bot: {pose, turn: B.turn + sp, z: 0, suit: suitOf(B.skin), wear: B.worn, old: B.old, front: B.front, wet: B.wet, wetc: C.to, lit: 1, flash: B.flash}, puffs: vb, n};
    }
    const lin = c => c.map(v => Math.pow(v, 2.2) * .86);
    function draw(dt) {
      if (t < 0) return armDraw();
      if (!GL().draw(scene(dt))) return lost();
    }
    const lost = () => { if (!GL().mounted && !over) drop(); };
    function frame(now) {
      loop = 0; if (over || me.hand) return;
      if (covered() || me.film) { if (!document.hidden && GL().mounted) GL().rest(); last = 0; return; }   // (under a film, or out of sight: nothing is drawn)
      const ms = last ? now - last : 16; last = now; const d = Math.min(.05, ms / 1000) * fast, n = Math.ceil(d / .051) || 1, h = d / n;
      for (let i = 0; i < n; i++) { step(h); if (over) return; if (i < n - 1 && t >= 0) air(h); } draw(h); if (paced++ > 8) GL().pace(ms);
      loop = requestAnimationFrame(frame);
    }
    const run = () => { if (!loop && !over && !me.hand) { last = 0; loop = requestAnimationFrame(frame); } };

    // ---------- the ways out ----------
    function tidy() {                                         // whatever happens: nothing of it left running
      over = true; cancelAnimationFrame(loop); removeEventListener('keydown', key); removeEventListener('resize', fit); removeEventListener('pointerdown', tapped, true); removeEventListener('click', clicked, true); paintHush(); song(null); document.body.classList.remove('st-on'); clearTimeout(purseT); if (purse) purse.remove(); purse = null; HOMEBOT.hold(false); HOMEBOT.draw(); cur = null;
    }
    function finish() {                                       // Home again: its bars slide back in, and the arm reaches in with its can
      tidy(); el.remove(); for (const a of bars) { a.onfinish = () => a.cancel(); a.playbackRate = 1; a.reverse(); }
      M.out = M.v = 0; M.next = rnd(...SHAKE); if (GL().mounted) armDraw(); others(); setTimeout(sync, 120);
    }
    function drop() { tidy(); el.remove(); for (const a of bars) a.cancel(); GL().unmount(); M.out = M.v = M.want = 0; btn.hidden = true; others(); setTimeout(sync, 60); }   // (a match, another page, the graphics taken away: at once)
    function close() {
      if (over || leaving >= 0) return; if (t < 0) { if (!ready) return drop(); t = 0; }
      dropCard(); paintHush(); for (const q of inSnd) H.hush(q, .08); leaving = 0; act = null; move(null); B.old = undefined; E.glow = E.stain = null; B.wet = 0; tried = null; sale(); if (B.skin !== P.skin) wash(); song(null); el.classList.remove('on'); el.classList.add('out'); H.play('armsdn'); H.play('pndn'); run();
    }
    const fit = () => { frameTo = null; }; addEventListener('resize', fit);

    const me = cur = {drop, close, run, step: dt => { for (let k = dt * fast; k > 1e-6 && !over; k -= 1 / 60) { const h = Math.min(k, 1 / 60); step(h); if (!over && t >= 0) { last = h; const s = k - h > 1e-6; if (s) air(h); } } if (!over) draw(0); },
      pick, show, hand: held, state: () => ({t, leaving, fast, skipped, on: el.classList.contains('on'), tab: tabNow, tried: tried && tried.id, act: act && act.kind, age: act && act.a, move: B.mv && B.mv.id, skin: B.skin, painting: B.old !== undefined, front: B.front, puffs: fx.length, song: E.song, card: E.card, cardZ: E.cardZ, can: C.to, up: E.up, rise: E.rise, zoom, dy, wrist: [R.w, L.w], spin: B.spin, nozzle: act && act.to && can0 ? {at: can0.nozzle, dir: can0.dir, to: act.to} : null})};
    document.body.classList.add('st-on'); others();
    H.unlock(); const canIn = H.play('canin', {own: true}); H.buzz(12); M.want = 0; M.pressTo = 0; btn.disabled = true; HOMEBOT.look([.42, .02, 0], 1.1);
    const news = list.find(x => K.fresh(kindOf[x.id]));          // (something new: it opens there)
    show(tab && list.some(x => x.id === tab) ? tab : (news || list[0]).id, true);
    if (!ready) { const t0 = performance.now(); GL().prepare().then(ok => { if (over) return; if (!ok) return drop(); ready = true; bots(); run(); }); setTimeout(() => { if (!ready && !over && performance.now() - t0 > 7900) drop(); }, 8000); }
    run(); return true;
  }

  function init() {
    const pg = U.$('pgHome'); if (!pg || !GL() || !GL().possible) return;
    btn = U.el('<button id="stArm" type="button" aria-label="Customize your robot" hidden><span class="st-n" hidden></span></button>'); pg.insertBefore(btn, U.$('botTap'));
    btn.addEventListener('click', () => { M.pressTo = 0; open(); });
    btn.addEventListener('pointerdown', () => { M.pressTo = 1; M.shake = M.t; wake(); if (!GL().ready) GL().prepare(); }); for (const e of ['pointerup', 'pointercancel', 'pointerleave']) btn.addEventListener(e, () => { M.pressTo = 0; });
    new ResizeObserver(() => { if (GL().mounted && !cur && home()) { place(); armDraw(); } }).observe(pg);
    const eyes = new MutationObserver(sync); eyes.observe(pg, {attributes: true, attributeFilter: ['class']}); eyes.observe(U.$('shell'), {attributes: true, attributeFilter: ['hidden']}); eyes.observe(U.$('hub'), {attributes: true, attributeFilter: ['hidden'], childList: true});
    new MutationObserver(l => { if (l.some(m => [...m.addedNodes, ...m.removedNodes].some(n => n.id === 'mm'))) sync(); }).observe(document.body, {childList: true});
    const back_ = () => { if (covered()) return; if (cur) cur.run(); else { wake(); if (!GL().mounted) sync(); else if (!document.hidden && M.want) prime(); } };
    new MutationObserver(back_).observe(document.body, {attributes: true, attributeFilter: ['class']}); document.addEventListener('visibilitychange', back_);
    addEventListener('lf-away', () => { if (!cur && !held) GL().letGo(); });   // (the app was put away: only the arm on Home is kept; the rest is made again, in an idle moment, by prime)
    setInterval(heal, 2500);
    sync();
  }
  return {init, can, open, close: () => cur && cur.close(), refresh: sync, TABS, get there() { return GL().mounted && !!M.want && M.out > .96 && can(); },
    get works() { return works && GL().armReady; }, get busy() { return !!cur; },
    async ready(all) { const ok = await GL().prepareArm(); works = ok; if (ok) sync(); return ok && all ? GL().prepare() : ok; },
    hold(on) { held = !!on; if (cur) { cur.hand = held; if (!held) cur.run(); } else if (!held) wake(); },
    step(dt) { if (cur) cur.step(dt); else { for (let k = dt; k > 1e-6; k -= 1 / 60) armStep(Math.min(k, 1 / 60)); if (GL().mounted) armDraw(); } },
    tap: (k, id) => cur ? cur.pick(k, id) : false, tab: id => cur && cur.show(id),
    state: () => Object.assign({here: GL().mounted && !cur, out: M.out, want: M.want, open: !!cur, works}, cur ? cur.state() : {})};
})());
