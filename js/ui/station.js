// Customize your robot, on Home. The owner's spray-can arm reaches in from the right of the screen; tap it and it pulls back out,
// the floor opens behind the platform, two pods come up, and two robot arms unfold out of them and get to work on your robot
// while the panel slides up: its colour, its dance, your music, your Title Card, your entrance, your victories. The arms do
// something for every pick: they spray the robot in its new colour (the right one holds the can), snap along to its dance, bob to the song, pull the
// card up behind it, cheer. Picks are kept the moment they are tapped.
// Its sounds are the owner's recordings (index.html SMP, played by LFUI.H.play), and it is timed to them: the arms lock as theirs does
// (ARMSLOCK), the panel gets there on its latch (PANELLATCH), the platform stops on its clunk, the backdrop is up on its thud.
// js/ui/station-gl.js draws it, js/ui/station-rig.js moves the arms, css/station.css dresses the panel; this file says what happens.
//   LFUI.station.can()           can it open here and now?     .works   has this phone shown it can draw it? (js/ui/profile.js asks)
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
    shuffle: I('<path d="M3 7h3.200c1.800 0 3 .8 4 2.500l3 5c1 1.700 2.200 2.500 4 2.500H21"/><path d="M3 17h3.200c1.300 0 2.300-.5 3.100-1.500M14 8.500C14.800 7.500 15.800 7 17.200 7H21"/><path d="M18.500 4.500 21 7l-2.500 2.500M18.500 14.500 21 17l-2.500 2.500"/>'),
    play: I('<path d="M7.500 4.500v15l12-7.500z" fill="currentColor"/>'), ok: I('<path d="m5 12.500 4.500 4.500L19 7"/>')
  };
  const bluish = col => { const [r, g, b] = rgb(col); return b > .6 && b - r > .25; };   // (a robot that would be lost on the blue behind it)
  const look = () => U.profile.look ? U.profile.look() : {card: 'lab', entrance: 'guard'};
  const skins = () => LF_CONFIG.skins || [], skinOf = id => skins().find(s => s.id === id) || skins()[0], songOf = id => (LF_CONFIG.songs || []).find(s => s.id === id) || null;
  const TABS = [
    {id: 'colour', name: 'Colour', has: () => skins().length > 0},
    {id: 'dance', name: 'Dance', has: () => !!(window.LFAvatar && LFAvatar.CELEBRATIONS.length)},
    {id: 'music', name: 'Music', has: () => LFProgress.songs().length > 0},
    {id: 'card', name: 'Card', has: () => !!window.LFCards},
    {id: 'entrance', name: 'Entrance', has: () => !!(window.LFPresent && LFPresent.ENTRANCES)},
    {id: 'victory', name: 'Victory', has: () => !!(window.LFCine && LFCine.can() && LFCine.list().length)}
  ];

  // ---------- your robot, in the panel's pictures ----------
  // Each tile shows the robot itself, drawn by the station's own graphics (station-gl.js: portraits): a colour on its head and shoulders,
  // and a dance, an entrance or a film as you'd do it, in your colour. A new one needs nothing: it is taken at its strongest moment
  // (LFPresent.VICTORIES' freeze, or FREEZE here), and the camera frames whatever the body does.
  const FREEZE = {point: 1.1, fists: 1.2, beckon: 1.0, flex: .92}, FILMPOSE = {showoff: ['point', 1.1], eureka: ['cheerup', 1.12], punk: ['fists', 2.2], chill: ['crossed', 1.6]}, PICS = new Map(), PW = 80, PH = 76, PLAIN = {willReadFrequently: true};   // (PLAIN: painted with the page around it, not a graphics layer for every tile)
  function portrait(kind, id, skin) {                  // {pose, suit, cam}: what to draw for this tile
    const AV = LFAvatar, mine = AV.suit(skin);
    if (kind === 'colour') return {pose: AV.pose('flex', .02), suit: AV.suit(id), lit: 1.12, rim: [.2, .3, .4], cam: AV.orbit([0, -2, 37.5], 33, .36, .05, 26)};
    const ent = kind === 'entrance' || kind === 'card' ? LFPresent.ENTRANCES[kind === 'card' ? 'guard' : id] : null, v = kind === 'dance' ? LFPresent.VICTORIES[id] : null;
    const [mv, at] = ent ? [ent.move, FREEZE[ent.move] || 1.1] : kind === 'victory' ? FILMPOSE[id] || ['cheerup', 1.12] : [id, v ? v.freeze : FREEZE[id] || .9], pose = AV.pose(mv, at); return {pose, suit: mine, cam: frame(pose, ent ? .34 : .26)};
  }
  function frame(pose, az) {                           // the camera that holds all of it: the head, the gloves and the boots
    const J = LFAvatar.joints(pose), lo = [1e9, 1e9], hi = [-1e9, -1e9], c = Math.cos(az), n = Math.sin(az);
    for (const [k, rr] of [['head', LFRig.HEAD.r], ['handL', 4.5], ['handR', 4.5], ['footL', 7], ['footR', 7], ['chest', 8]]) { const q = J[k], x = q[0] * c + q[1] * n; lo[0] = Math.min(lo[0], x - rr); hi[0] = Math.max(hi[0], x + rr); lo[1] = Math.min(lo[1], q[2] - (k[0] === 'f' ? 2.5 : rr)); hi[1] = Math.max(hi[1], q[2] + rr); }
    const x = (lo[0] + hi[0]) / 2; return LFAvatar.orbit([x * c, x * n, (lo[1] + hi[1]) / 2], Math.max(hi[1] - lo[1], (hi[0] - lo[0]) * PH / PW) * 1.03, az, .03, 28);
  }

  // ================================================================ the arm on Home
  // It reaches in once Home is yours (the Lab Assistant keeps the same hours), hangs there like something alive, gives its can a
  // shake now and then, and pulls back out of the way of a search, or when it's tapped.
  const AT = {x: 46.5, y: -5, z: 32};                  // where it hangs (the robot's units): clear of the robot, its can under the Lab Assistant's panel. Its size: SK in station-rig.js
  let btn = null, wait = 0, raf = 0, works = false, jobs = false, held = false;
  const M = {out: 0, v: 0, want: 0, t: 0, shake: -9, next: 4, last: 0, drawn: 0, press: 0, pressTo: 0, kick: 0};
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
    if (M.want && !calm() && (M.next -= dt) <= 0) { M.next = rnd(7, 13); M.shake = M.t; rattle(.6, .3); }      // (a rattle of its can, softly: nobody asked)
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
      if (document.getElementById('mm') || U.$('shell').hidden) GL().letGo();                 // (a match is coming: its memory goes to that; it's made again in an idle moment)
      btn.disabled = true; return wake();
    }
    if (!GL().possible) return;
    if (!GL().armReady) return soon();
    if (!GL().mounted && !GL().mount(U.$('pgHome'), U.$('botTap'))) return;
    M.want = 1; btn.hidden = false; btn.disabled = false; place(); armDraw(); wake(); prime();
  }
  // made ready in idle moments: the arm a moment after Home first shows, the rest once it's in
  const idle = f => (window.requestIdleCallback || (g => setTimeout(g, 400)))(f, {timeout: 4000});
  function soon() {
    if (jobs || navigator.webdriver && !/[?&]station=1/.test(location.search)) return; jobs = true;                                       // (the tests that aren't about it: no arm)
    setTimeout(() => idle(() => { if (window.LFIntro && LFIntro.on) { jobs = false; return setTimeout(sync, 1500); } GL().prepareArm().then(ok => { works = ok; jobs = false; if (ok) sync(); }); }), 900);
  }
  function prime() { if (wait || GL().ready) return; wait = setTimeout(() => idle(() => { wait = 0; if (home() && !cur && !covered()) GL().prepare().then(ok => { if (ok && !cur && GL().mounted) { try { GL().warm(Object.assign({}, GL().STATE, first())); } catch (e) {} if (!cur) armDraw(); } }); }), 3500); }
  const first = () => { const a = RG().arm(), R = {}; arms0(a, R); return {bot: {pose: HOMEBOT.rig(), turn: 0.49, suit: null, old: null, front: 20}, arms: {m: [a.bones(0), a.bones(0)], clip: 0}, can: {m: new Float32Array(RG().can(a).m), col: [1, 1, 1], metal: 0}, pod: {up: 1, open: 1, gear: 0, hole: 1, amber: 1}, puffs: new Float32Array(12), n: 1}; };
  const arms0 = a => { a.aim(REST.r); a.snap(); a.bones(0); };

  // ================================================================ the station
  // The arms' places. w: where the wrist goes, f: where the fingers point, p: where the palm faces; all for the right arm, the left one mirrors it
  const REST = {r: {w: [28, 23, 38.5], f: [-.25, -.95, 0], p: [-1, .1, 0], c: 'can', yaw: 0, k: 8}, l: {w: [27.5, 24.5, 41], f: [-.35, -.9, -.2], p: [-.75, .2, -.6], c: 'rest', yaw: 0, k: 8}};
  const STOW = {j: [0, -.62, -1.92], f: [.05, -.3, -1], p: [-1, .1, 0], k: 8};   // folded up, to fit through its pod: the forearm down along the beam
  const off = (a, o) => Object.assign({}, a, o, o.d ? {w: a.w.map((v, i) => v + o.d[i]), d: undefined} : {});
  const ARMSLOCK = 1.88, PANELLATCH = 0.88;                   // how far into their recordings the arms lock, and the panel latches (css/station.css: the panel takes that long)
  const T = {hole: 0, pod: 0.14, flap: 0.5, arm: 0.72, unfold: 1.28, panel: ARMSLOCK - PANELLATCH, lock: ARMSLOCK, show: 2.1, end: 2.5};   // the way in, in seconds from the floor opening
  const OUT = 1.15;                                           // the way out
  let cur = null;
  const others = () => { for (const m of [U.assistant, U.pass, U.ranktube, U.plate, U.gift]) if (m && m.refresh) m.refresh(); };   // the Lab Assistant, the Bad Pass's hand, the rank flask's arm, your name plate and the present: out of the way while it's open, and back

  function slide(on) {                                        // Home's bars and buttons out of the way, and back
    const L = [], put = (sel, kf, ms, d = 0) => { const e = document.querySelector(sel); if (e && !e.hidden) L.push(e.animate(calm() ? [{opacity: 1}, {opacity: 0}] : kf, {duration: ms, delay: d, fill: 'both', easing: 'cubic-bezier(.5,0,.7,.35)'})); };
    put('#hub', [{opacity: 1, transform: 'none'}, {opacity: 0, transform: 'translateY(24px)'}], 260); put('#botTap', [{opacity: 1}, {opacity: 0}], 120);
    put('#nav', [{transform: 'none', opacity: 1}, {transform: 'translateY(150%)', opacity: 1, offset: .98}, {transform: 'translateY(150%)', opacity: 0}], 320, 40);
    put('#resbar', [{transform: 'none', opacity: 1}, {transform: 'translateY(-150%)', opacity: 1, offset: .98}, {transform: 'translateY(-150%)', opacity: 0}], 300, 40); return L;
  }
  const can = () => !cur && home() && !covered() && GL().possible && GL().armReady && typeof HOMEBOT !== 'undefined' && !!HOMEBOT.geo && !!HOMEBOT.geo() && HOMEBOT.state().ready;

  function open(tab) {
    if (!can()) return false;
    const H = U.H, pg = U.$('pgHome'), list = TABS.filter(t => t.has()), still = calm();
    let t = -1, over = false, leaving = -1, tabNow = null, bars = slide(), loop = 0, last = 0, since = 0, ready = GL().ready, paced = 0, aid = 0;
    const R = RG().arm(), L = RG().arm(); R.aim(STOW); L.aim(Object.assign({}, STOW, {c: 'fist'})); R.aim({c: 'can'}); R.snap(); L.snap();
    const P = LFProgress.pro, suitOf = id => LFAvatar.suit(id);
    const B = {turn: HOMEBOT.geo().turn, spin: 0, skin: P.skin, old: undefined, front: 60, wet: 0, flash: 0, mv: null, was: null};
    const C = {col: canCol(P.skin), to: canCol(P.skin), metal: metal(P.skin), shake: -9, spray: 0};
    const E = {ring: 0, ringc: [.16, .92, 1], ringTo: null, stain: null, glow: null, card: null, cardZ: -60, cardTo: -60, gear: 0, gearV: 0, jolt: 0, dim: 0};
    const fx = [], vb = new Float32Array(12 * 420); let act = null, dy = 0, zoom = 1, fid = rnd(4, 7), noted = {};
    function canCol(id) { const s = skinOf(id); return id === 'classic' ? [.93, .95, .96] : rgb(s.col); }
    function metal(id) { return skinOf(id).finish === 'metal' ? 1 : 0; }

    // ---------- the panel ----------
    const el = U.el(`<div class="stn" id="station" role="dialog" aria-label="Customize your robot"><div class="st-dr">
      <div class="st-tabs" role="tablist">${list.map(x => `<button type="button" role="tab" class="st-tab t-${x.id}" data-tab="${x.id}" aria-selected="false" aria-label="${x.name}"><span class="st-tk"></span><i>${x.name}</i></button>`).join('')}</div>
      <div class="st-items" role="radiogroup"></div>
      <div class="st-foot"><button type="button" class="st-play" data-play hidden>${IC.play}<span>Watch</span></button><button type="button" class="st-done" data-done>${IC.ok}<span>Done</span></button></div><span class="st-sh" aria-hidden="true"></span></div></div>`);
    document.body.appendChild(el); const items = el.querySelector('.st-items'), play = el.querySelector('[data-play]');
    const tile = (o) => `<button type="button" role="${o.multi ? 'checkbox' : 'radio'}" class="st-it ${o.cls || ''}${o.lock ? ' lk' : ''}" data-kind="${o.kind}" data-id="${o.id}" aria-checked="${!!o.on}" aria-label="${U.esc(o.name)}${o.lock ? ', ' + U.esc(o.lock) : ''}"${o.css ? ` style="${o.css}"` : ''}><span class="st-pic">${o.pic || ''}</span><b>${U.esc(o.short || o.name)}</b>${o.lock ? `<span class="st-lk">${o.lockN ? `<em>${o.lockN}</em>` : ''}</span>` : ''}<span class="st-ok" aria-hidden="true">${IC.ok}</span></button>`;
    const FILL = {
      colour: () => skins().map(s => { const own = LFProgress.hasSkin(s.id); return tile({kind: 'colour', id: s.id, name: s.name, on: P.skin === s.id, cls: 'c f-' + (s.finish || 'plastic') + (bluish(s.col) ? ' bl' : ''), lock: own ? '' : s.pass ? 'won on the Bad Pass' : `unlocks at Lab ${s.lab}`, lockN: own ? '' : s.pass ? U.ic('pass') : 'Lab ' + s.lab}); }),
      dance: () => LFAvatar.CELEBRATIONS.map(c => tile({kind: 'dance', id: c.id, name: c.name, on: P.cele === c.id, cls: 'd'})),
      music: () => [tile({kind: 'music', id: '', name: 'Shuffle', on: !P.song, cls: 'm sf', pic: '<span class="st-mix"></span>' + IC.shuffle})].concat(LFProgress.songs().map(id => { const s = songOf(id); return tile({kind: 'music', id, name: s.name, short: s.short, on: P.song === id, cls: 'm', css: `--sk:${s.col}`, pic: '<i class="st-disc"></i><i class="st-slv"></i>'}); })),
      card: () => LFCards.list().map(c => tile({kind: 'card', id: c.id, name: c.name, short: c.short, on: look().card === c.id, cls: 'k', css: `--sk:${c.pal.base}`, pic: '<canvas class="st-art" aria-hidden="true"></canvas>'})),
      entrance: () => Object.entries(LFPresent.ENTRANCES).map(([id, e]) => tile({kind: 'entrance', id, name: e.name, on: look().entrance === id, cls: 'e'})),
      victory: () => { const on = LFCine.worn(); return LFCine.list().map(d => { const lk = LFCine.lock(d.id); return tile({kind: 'victory', id: d.id, name: d.name, short: d.short, on: on.includes(d.id), multi: true, cls: 'v r-' + d.rarity, lock: lk ? (lk === 'level' ? `unlocks at level ${(d.unlock || {}).level}` : lk === 'shop' ? 'in the shop soon' : 'locked') : '', lockN: lk === 'level' ? 'Lvl ' + (d.unlock || {}).level : ''}); }); }
    };
    // the robot into each tile that is waiting for it: those seen before at once, the rest drawn together
    async function bots() {
      if (!ready || over) return; const want = []; if (PICS.of !== P.skin) { for (const k of [...PICS.keys()]) if (!k.startsWith('colour')) PICS.delete(k); PICS.of = P.skin; }   // (only the colour you're in is kept)
      for (const b of items.querySelectorAll('.st-it:not(.m)')) {
        const {kind, id} = b.dataset, key = kind === 'colour' ? kind + id : kind === 'card' ? 'card' + P.skin : kind + id + P.skin, pic = b.querySelector('.st-pic'); if (pic.querySelector('.st-bot')) continue;
        if (PICS.has(key)) put(pic, PICS.get(key)); else want.push({key, kind, id, pic});
      }
      const L = want.filter((q, i) => want.findIndex(o => o.key === q.key) === i); if (!L.length) return; const k = Math.min(2.5, Math.max(1, devicePixelRatio || 1));
      const got = await GL().portraits(L.map(q => portrait(q.kind, q.id, P.skin)), Math.round(PW * k), Math.round(PH * k)); if (!got) return;
      L.forEach((q, i) => PICS.set(q.key, got[i])); if (!over) for (const q of want) if (q.pic.isConnected) put(q.pic, PICS.get(q.key), true);
    }
    function put(pic, src, fade) { const c = document.createElement('canvas'); c.className = 'st-bot' + (fade && t >= T.panel ? ' in' : ''); c.width = src.width; c.height = src.height; c.getContext('2d', PLAIN).drawImage(src, 0, 0); pic.querySelector('.st-bot') || pic.appendChild(c); }
    function names() {                                         // a long name is set a little smaller, to stay on its plate
      const L = [...items.querySelectorAll('.st-it b')].map(b => [b, b.scrollWidth, b.clientWidth]); for (const [b, w, room] of L) if (w > room) b.style.fontSize = Math.max(8, Math.floor(12.5 * room / w * 10) / 10 - .2) + 'px';
    }
    function thumbs() {                                       // the Title Cards' little pictures (again once their artwork is in)
      const dpr = Math.min(2, devicePixelRatio || 1), paint = () => { for (const b of items.querySelectorAll('.st-it.k')) { const c = b.querySelector('.st-art'), w = PW, h = PH, src = LFCards.paint(LFCards.get(b.dataset.id), w * dpr, h * dpr, {focus: [.5, .55]}); c.width = src.width; c.height = src.height; c.getContext('2d', PLAIN).drawImage(src, 0, 0); } };
      paint(); const ids = LFCards.list().map(c => c.id); if (!LFCards.loaded(ids)) LFCards.ready(ids).then(() => { if (!over && tabNow === 'card') paint(); });
    }
    function show(id, quiet) {
      if (tabNow === id || !list.some(x => x.id === id)) return; const was = tabNow; tabNow = id;
      for (const b of el.querySelectorAll('.st-tab')) b.setAttribute('aria-selected', String(b.dataset.tab === id));
      items.setAttribute('aria-label', TABS.find(x => x.id === id).name); items.setAttribute('role', id === 'victory' ? 'group' : 'radiogroup');
      items.innerHTML = FILL[id]().join(''); items.scrollLeft = 0; names(); bots(); items.classList.remove('in'); void items.offsetWidth; items.classList.add('in');
      const on = items.querySelector('[aria-checked="true"]'); if (on) items.scrollLeft = Math.max(0, on.offsetLeft - items.clientWidth / 2 + on.offsetWidth / 2);
      play.hidden = id !== 'victory';
      if (was === 'music') song(null); if (was === 'card') dropCard(); if (was) move(null);
      if (id === 'card') { thumbs(); if (!quiet) begin('card', look().card); }
      else if (!quiet) begin('hello', id);
    }
    function dropCard() { if (E.card && E.cardTo === 0) H.play('bgdn'); E.cardTo = -60; }   // the backdrop let down, if it's up
    const tick = k => { for (const b of items.querySelectorAll('.st-it')) b.setAttribute('aria-checked', String(Array.isArray(k) ? k.includes(b.dataset.id) : b.dataset.id === k)); };
    function pick(kind, id) {                                 // a tile tapped: kept at once, and the arms get on with it
      if (over || leaving >= 0 || t < T.panel) return false; const b = items.querySelector(`[data-id="${id}"]`);
      if (b && !still) { b.classList.remove('hit'); void b.offsetWidth; b.classList.add('hit'); }
      const no = msg => { H.sfx('deny'); H.buzz(20); H.toast(msg); begin('no'); return false; };
      if (kind === 'colour') {
        const s = skinOf(id); if (!LFProgress.hasSkin(id)) return no(s.pass ? `${s.name} is on the Bad Pass` : `${s.name} unlocks at Lab ${s.lab}`);
        if (id === P.skin && !(act && act.kind === 'spray')) { H.sfx('tick'); begin('thumb'); return true; }
        LFProgress.setSkin(id); tick(id); H.buzz(8); spray(id); return true;
      }
      H.buzz(6);
      if (kind === 'dance') { LFProgress.setCele(id); tick(id); H.sfx('tick'); move(id, true); begin('snap'); }
      else if (kind === 'music') { LFProgress.setSong(id); tick(id); H.sfx('tick'); song(id || pickSong()); begin('deck'); }
      else if (kind === 'card') { LFProgress.setLook('card', id); tick(id); H.sfx('tick'); begin('card', id); }
      else if (kind === 'entrance') { LFProgress.setLook('entrance', id); tick(id); H.sfx('tick'); move(LFPresent.ENTRANCES[id].move, 2.6); begin('intro'); }
      else if (kind === 'victory') {
        const lk = LFCine.lock(id), d = LFCine.get(id); if (lk) return no(lk === 'level' ? `Unlocks at level ${(d.unlock || {}).level}` : lk === 'shop' ? 'In the shop soon' : 'Locked');
        const on = LFCine.worn(), want = on.includes(id) ? on.filter(x => x !== id) : on.concat(id); if (!want.length) { H.sfx('deny'); begin('no'); return false; }   // (one always stays on)
        LFCine.wear(want); H.sfx('tick'); tick(LFCine.worn()); if (want.includes(id)) { E.film = id; move('cheerup', 2.4); begin('cheer'); } else begin('thumb');
      }
      return true;
    }
    const pickSong = () => { const L = LFProgress.songs(); return L[Math.floor(Math.random() * L.length)] || null; };
    function song(id) { E.song = id || null; if (H.song) H.song.demo(id || null); E.ringTo = id ? rgb(songOf(id).col) : null; el.classList.toggle('playing', !!id); }
    function film() {                                         // the victory, as a win of yours plays it
      const on = LFCine.worn(), id = on.includes(E.film) ? E.film : on[Math.floor(Math.random() * on.length)]; H.sfx('tick'); H.unlock(); song(null); me.film = true;
      LFCine.play({id, preview: true, over: true, onDone: () => { me.film = false; run(); }, who: {name: H.name || 'Researcher', skin: P.skin, card: look().card}});
    }
    el.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || over) return; H.unlock();
      if (b.dataset.tab) { H.buzz(5); show(b.dataset.tab); }   // (its sound: BTNSND in index.html)
      else if (b.dataset.kind) pick(b.dataset.kind, b.dataset.id);
      else if ('play' in b.dataset) film();
      else if ('done' in b.dataset) { H.buzz(8); close(); }
    });
    const key = e => { if (e.key === 'Escape') close(); }; addEventListener('keydown', key);

    // ---------- what the robot does ----------
    function move(id, long) { if ((B.mv && B.mv.id) === id && long !== true && !long) return; B.was = {pose: botPose(), at: since}; B.mv = id ? {id, at: since, till: long === true ? 1e9 : since + (long || 2), heard: 0} : null; }
    function feet() {                                         // it lands from a jump: its boots on the platform
      const m = B.mv; if (!m) return; const a = since - m.at; if (a < m.heard) m.heard = a;
      for (const l of A.landings(m.id, m.heard, a)) if (a - l.t < .1) H.play('land', {vol: cl(.45 + l.high * .055, 0, 1), rate: rnd(.95, 1.05)});
      m.heard = a;
    }
    function botPose() {
      let p = HOMEBOT.rig(); const m = B.mv;
      if (m) p = A.sample(m.id, Math.max(0, since - m.at));
      if (B.was) { const k = ss(0, 0.32, since - B.was.at); if (k >= 1) B.was = null; else p = A.blend(B.was.pose, p, k); }
      return p;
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
    // each act: from its age (s), where both arms should be; ends says when the arms go back to rest. cue(name, at, f) does f once, as the act passes at
    const ACTS = {
      hello: {ends: .8, f: (a) => ({l: off(REST.l, {d: [0, -2, 2 * hump(a, .25, .2)], c: a < .4 ? 'wide' : 'rest'}), r: off(REST.r, {d: [0, -1, 3 * hump(a, .25, .18)]})})},
      thumb: {ends: 1.15, f: a => ({l: {w: [29, 14, 34 + 2 * back(go(.05, .4, a))], f: [-.25, -.95, .12], p: [-1, .1, 0], c: 'thumb', yaw: -.3, k: 12}})},
      no: {ends: 1.1, f: a => ({l: {w: [30.5, 9, 32], f: [.02 + .42 * S(a * 17) * (1 - ss(.75, 1.05, a)), -.3, 1], p: [-.25, -1, -.2], c: 'point', yaw: -.3, k: 14}, r: off(REST.r, {d: [1.5, 1, -2]})})},
      snap: {ends: 1e9, f: a => { const b = a / .48, k = b % 1, up = hump(k, .12, .14) + hump(k, 1.12, .14); return {
        l: {w: [29, 20, 38 + 3.4 * up], f: [-.5, -.8, .35], p: [-.7, -.2, -.7], c: k > .02 && k < .42 ? 'fist' : 'pinch', yaw: 0, k: 15}, r: off(REST.r, {d: [0, 0, 2.6 * hump((b + .5) % 1, .5, .16)], k: 15})}; }, beat: .48},
      deck: {ends: 1e9, f: a => { const m = beat(), b = (m.since % 1 + 1) % 1, up = hump(b, .06, .2) + hump(b, 1.06, .2), side = S(m.since * Math.PI * .5); return {                 // the song: raising the roof, the can shaken to it
        l: {w: [28.5 + side, 18, 36.5 + 4.6 * up], f: [-.62, -.62, .3], p: [.25, .3, 1], c: 'flat', yaw: 0, k: 17}, r: off(REST.r, {d: [side * 1.2, -1, 4.6 * up - 1], k: 17})}; }},
      card: {ends: 1.2, f: a => { const z = E.cardZ; return a < .34 ? {l: {w: [26, 25, 16], f: [-.3, .5, -.8], p: [-.6, -.5, -.2], c: 'wide', yaw: 0, k: 15}, r: {w: [27, 25, 15], f: [-.35, .3, -.8], p: [-.8, -.3, 0], c: 'can', yaw: 0, k: 15}}
        : {l: {w: [25, 25, mix(14, 41, cl((z + 60) / 60))], f: [-.5, .55, .6], p: [-.5, -.6, .2], c: 'hold', yaw: 0, k: 20}, r: {w: [26, 24.500, mix(14, 40, cl((z + 60) / 60))], f: [-.4, .3, .7], p: [-.9, -.2, 0], c: 'can', yaw: 0, k: 20}}; }},
      intro: {ends: 1.9, f: a => ({l: {w: [29, 14, 34], f: [-.9, -.4, .12], p: [-.2, .4, -.9], c: a > .9 ? 'fist' : 'point', yaw: -.3, k: 13}, r: off(REST.r, {d: [1, 0, 4 * back(go(.8, 1.1, a)) * (a > .8)]})})},
      cheer: {ends: 2.3, f: a => { const u = Math.abs(S(a * 8.2)); return {l: {w: [29, 20, 41 + 4 * u], f: [-.2, -.5, .85], p: [-.4, -.85, -.3], c: 'fist', yaw: 0, k: 15}, r: off(REST.r, {d: [1, 0, 3 + 4 * u], k: 15})}; }},
      shake: {ends: .85, f: a => ({r: off(REST.r, {d: [0, -2, 2 + 3 * S(a * 40) * ss(0, .12, a) * (1 - ss(.55, .8, a))], k: 24})})},
      drum: {ends: 1.3, f: a => { const h = RG().HANDS.rest, c = RG().flat(h); for (let f = 0; f < 4; f++) c[f * 3] += .55 * Math.max(0, S(a * 13 - f * .9)) * ss(0, .1, a) * (1 - ss(1, 1.25, a)); return {l: off(REST.l, {d: [0, -1, 1], c})}; }},
      crack: {ends: 1.1, f: a => ({l: off(REST.l, {d: [-1, -3, 1], c: a < .5 ? 'fist' : 'wide', k: 11})})},
      spray: {f: sprayF}
    };
    const beat = () => { const b = H.song && E.song ? H.song.beat() : null; return b || {since: since * 2, k: .7 * Math.exp(-((since * 2) % 1) * 5), on: false}; };
    const SERVO = {hello: ['small'], thumb: ['mid'], no: ['mid', .8], snap: ['mid'], deck: ['mid'], card: ['big'], intro: ['big'], cheer: ['big'], drum: ['small', .6], crack: ['small', .6]};   // how big a move of the arms each is, and how loud
    const servo = (size, vol = 1) => H.armSnd(size, vol);
    function begin(kind, id) { if (kind !== 'spray' && act && act.kind === 'spray' && act.a < act.len - .25 && kind !== 'card') { act.then = [kind, id]; return; } act = {kind, id, a: 0, did: {}}; aid++; if (SERVO[kind]) servo(...SERVO[kind]); if (kind === 'shake') rattle(.7, .6); fid = rnd(5, 9); }
    const cue = (n, at, f) => { if (act && act.a >= at && !act.did[n]) { act.did[n] = true; f(); } };

    // ---- the spraying: the can shaken; the paint going on from the helmet to the boots as the platform turns the robot round; the cloud; and out of it, the new one ----
    const DUR = {pre: .62, on: 1.45, settle: 1.15};           // (pre: four shakes of the can)
    let paintSnd = []; const inSnd = [], paintHush = () => { for (const q of paintSnd) H.hush(q, .04); paintSnd = []; };
    function spray(id) {
      const a = act && act.kind === 'spray' && act.a < act.pre + act.on ? act : null, quick = !!a;
      if (a) B.old = a.a > a.pre + a.on * .45 ? suitOf(a.id) : B.old;                           // (another colour while one is going on: over whatever there's most of, inside the cloud)
      else B.old = suitOf(B.skin);
      B.skin = id; C.to = canCol(id); C.metal = metal(id); B.front = 64;
      if (still) { B.old = undefined; C.col = C.to; H.play('chime'); return; }
      begin('spray', id); act.pre = quick ? .16 : DUR.pre; act.on = DUR.on; act.len = act.pre + DUR.on + DUR.settle; act.from = B.spin; act.turnTo = B.spin + TAU * (quick ? 1 : 1); act.em = 0; move(null); B.wet = 0;
      paintHush(); if (quick) servo('mid'); else { paintSnd.push(rattle(DUR.pre)); C.shake = since; }
    }
    function sprayF(a) {
      const p = act.pre, u = go(p, p + act.on, a), on = a >= p && u < 1, z = mix(1, 0, ss(0, 1, u)), sw = S((a - p) * 15.5);   // z: 1 at the helmet, 0 at the boots; sw: the wrist's strokes
      const r = a < p ? {w: [30, 8, 37 + 3.2 * S(a * 44) * ss(.02, .1, a) * (1 - ss(p - .12, p, a))], f: [-.4, -.9, .05], p: [-1, .1, 0], c: 'can', yaw: -.9, k: 18}
        : u < 1 ? {w: [30.5 - 1.2 * S(u * Math.PI), 1 + 2.4 * sw, mix(20.5, 35.5, z)], f: [-.42 + .12 * sw, -.9, mix(-.30, .14, z)], p: [-1, .28 + .18 * sw, mix(-.42, -.02, z)], c: 'press', yaw: -1.1, k: 17}
        : off(REST.r, {d: [1.5, -3, 1], k: 9});
      const q = since * 7, l = a < p + act.on * .96 ? {w: [25 + 1.6 * S(q), 18 + 1.6 * Math.cos(q), 45], f: [-.75, -.15, -.65], p: [.1, .9, -.4], c: 'point', yaw: 0, k: 13}
        : {w: [29, 13, 34 + 2.4 * back(go(p + act.on, p + act.on + .4, a))], f: [-.25, -.95, .12], p: [-1, .1, 0], c: a > p + act.on + .22 ? 'thumb' : 'fist', yaw: -.3, k: 12};
      return {r, l};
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
          const n = can0.nozzle, core = Math.random() < .55, w = core ? 2.2 : 6, aim = [-n[0] + rnd(-w, w), -n[1] - 2 + rnd(-w, w), cl(B.front + 3, 5, 46) - n[2] + rnd(-w, w)], d = Math.hypot(...aim), v = core ? rnd(96, 124) : rnd(60, 90), k = rnd(0, .02);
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

    function aims(dt) {
      since += dt; const bob = [.5 * S(since * 1.1), .35 * S(since * .9 + 1), .65 * S(since * 1.35 + .6)], bo2 = [.5 * S(since * .97 + 2), .3 * S(since * 1.2), .7 * S(since * 1.2 + 3)];
      let r = off(REST.r, {d: bob}), l = off(REST.l, {d: bo2});
      if (act) {
        act.a += dt; const X = ACTS[act.kind], o = X.f(act.a) || {}; if (o.r) r = o.r; if (o.l) l = o.l;
        if (act.kind === 'spray') paint(dt); else if (act.kind === 'card') cardWork();
        else if (act.kind === 'cheer') { cue('pop', .3, () => { for (const c of [[1, .8, .25], [.35, .9, 1], [1, .35, .7]]) sparks(rnd(-12, 12), 4, 54, 12, c, 40); H.sfx('stShine'); }); }
        else if (act.kind === 'intro') cue('in', .02, () => { steam(0, 0, 14, {r: 17, z: 1, a: .42}); E.ring = 1.2; });
        else if (act.kind === 'shake') cue('r', .02, () => { C.shake = since; });
        else if (act.kind === 'no') { HOMEBOT.look([.2, .02, 0], .6); }
        if (act && X.ends && act.a > X.ends) { if (['thumb', 'no', 'intro', 'cheer'].includes(act.kind)) servo('small', .7); act = null; }   // (back to where they rest)
      } else if (t > T.end && leaving < 0 && !still && (fid -= dt) <= 0) begin(['shake', 'drum', 'crack'][Math.floor(Math.random() * 3)]);
      return {r, l};
    }
    function cardWork() {                                     // down for it, and up it comes
      cue('old', 0, dropCard);
      cue('paint', .2, () => { const c = LFCards.get(act.id), W = Math.round(512 * 1.02), draw = () => { if (!over) GL().setCard(LFCards.paint(c, W, 512, {focus: [.5, .52]}), rgb6(c.pal.rim)); }; draw(); E.card = act.id; const id = act.id; if (!LFCards.loaded([id])) LFCards.ready([id]).then(() => { if (!over && E.card === id) draw(); }); });
      cue('up', .36, () => { E.cardZ = -60; E.cardTo = 0; H.play('bgup'); steam(0, 32, 10, {r: 14, a: .35}); HOMEBOT.look([-.9, .05, .04], .9); });
    }
    const rgb6 = v => typeof v === 'string' ? rgb(v) : v;

    // ---------- one step of it all ----------
    function aimDy() { const g = HOMEBOT.geo(), top = innerHeight - el.querySelector('.st-dr').offsetHeight, foot = g.oy + 1226 * g.s, headTop = g.oy + (g.feet[1] - 63 * g.k) * g.s, roof = 18 + (parseFloat(getComputedStyle(el).getPropertyValue('--sat')) || 0);
      const room = top - 12 - roof, need = foot - headTop, z = cl(room / need, .72, 1.03); return {zoom: z, dy: (top - 12) - (g.H / 2 + (foot - g.H / 2) * z), full: g}; }
    let frameTo = null;
    function step(dt) {
      if (over) return;
      HOMEBOT.step(dt, true);
      if (t < 0) {                                            // the arm is on its way out; the floor opens once it's clear and everything is ready
        armStep(dt); if (M.out < .1 && ready) { t = still ? T.end : 0; HOMEBOT.hold(true); if (still) { R.aim(REST.r); L.aim(REST.l); R.snap(); L.snap(); el.classList.add('on'); H.play('armsup', {at: .04 - ARMSLOCK}); if (tabNow === 'card') begin('card', look().card); } }
        if (t < 0) return;
      }
      const tw = t; t += dt; if (leaving >= 0) leaving += dt;
      const at = (n, when, f) => { if (leaving < 0 && tw <= when && t > when && !noted[n]) { noted[n] = 1; f(); } };
      const px = GL().POD[0], py = GL().POD[1];
      at('hole', 0, () => { inSnd.push(H.play('armsup')); H.rumble(110); E.ring = .8; }); at('pod', T.pod, () => { for (const s of [1, -1]) steam(s * px, py, 13, {a: .6}); HOMEBOT.look([-.95, .02, 0], .5); });
      at('look', .9, () => HOMEBOT.look([.5, .08, 0], .6)); at('arm', T.arm, () => { for (const s of [1, -1]) steam(s * px, py, 9, {z: 3, r: 5, a: .5, s: .8}); });
      at('panel', T.panel, () => { el.classList.add('on'); inSnd.push(H.play('pnup')); }); at('lock', T.lock, () => { H.rumble(60); E.jolt = 1; }); at('you', T.show - .1, () => HOMEBOT.look([-.4875, .03, 0], 1.6)); at('show', T.show, () => { if (tabNow === 'card') return begin('card', look().card); if (act) return; begin('shake'); });
      // the arms: what they should be doing, then their joints
      const w = aims(dt);
      if (leaving < 0 && t < T.show) { const k = t < T.unfold ? 0 : 1; if (!k) { R.aim(STOW); R.aim({c: 'can'}); L.aim(STOW); L.aim({c: 'fist'}); } else { R.aim(Object.assign({}, REST.r, {k: 9, d: .74})); L.aim(Object.assign({}, REST.l, {k: 8.4, d: .74, c: t < T.show - .12 ? 'wide' : 'rest'})); } }
      else if (leaving >= 0) { R.aim(Object.assign({}, STOW, {k: 12, d: 1})); R.aim({c: 'can'}); L.aim(Object.assign({}, STOW, {k: 12, d: 1, c: 'fist'})); }
      else { R.aim(Object.assign({d: .84}, w.r)); L.aim(Object.assign({d: .84}, w.l)); }
      R.step(dt); L.step(dt);
      E.rise = leaving >= 0 ? -56 * ss(.22, .78, leaving) : still ? 0 : -56 * (1 - out3(go(T.arm, T.arm + .76, t)));
      // the pods
      const D = leaving >= 0 ? leaving : 0; E.hole = leaving >= 0 ? 1 - ss(.92, 1.12, D) : still ? 1 : ss(0, .26, t);
      E.up = leaving >= 0 ? 1 - ss(.72, .98, D) : still ? 1 : back(go(T.pod, T.pod + .46, t)); E.open = leaving >= 0 ? 1 - ss(.5, .8, D) : still ? 1 : back(go(T.flap, T.flap + .42, t));
      const gv = leaving >= 0 ? -7 * hump(D, .5, .3) : 9 * hump(t, 1.05, .55); E.gear += gv * dt + .035 * (R.v[0] + L.v[0]) * dt * 8;
      if (leaving >= 0) { const c = (n, when, f) => { if (leaving >= when && !noted[n]) { noted[n] = 1; f(); } }; c('o2', .74, () => { for (const s of [1, -1]) steam(s * px, py, 8, {a: .45}); }); c('o3', .97, () => H.rumble(60)); }
      // the robot, its colour, the lights
      C.col = C.col.map((v, i) => v + (C.to[i] - v) * Math.min(1, dt * 9)); B.flash = Math.max(0, B.flash - dt * 2.2); E.ring += (.28 * (leaving < 0) * ss(T.panel, T.end, t) - E.ring) * Math.min(1, dt * 2.6); E.jolt *= Math.exp(-dt * 8);
      if (E.song) { const m = beat(); E.ring = Math.max(E.ring, .15 + 1.05 * m.k); if (!B.mv && t > T.end) move('dance', true); if (B.mv && B.mv.id === 'dance' && m.on) B.mv.at = since - ((m.since % 16 + 16) % 16) * .48; }
      const rc = E.ringTo || [.16, .92, 1]; E.ringc = E.ringc.map((v, i) => v + (rc[i] - v) * Math.min(1, dt * 6));
      feet(); if (B.mv && since > B.mv.till) move(null);
      const face = leaving < 0 && B.mv ? .1 : HOMEBOT.geo().turn; B.turn += (face - B.turn) * Math.min(1, dt * 5);
      E.cardZ += (E.cardTo - E.cardZ) * Math.min(1, dt * (E.cardTo < -1 ? 9 : 5.4)); 
      // the camera
      if (!frameTo) frameTo = aimDy(); const k = still ? 1 : leaving >= 0 ? 1 - ss(.15, .95, D) : ss(.12, 1.6, t); E.k = k; zoom = mix(1, frameTo.zoom, k); dy = frameTo.dy * k;
      if (leaving >= OUT || still && leaving >= 0) finish();
    }
    function scene(dt) {
      const m = [R.bones(E.rise), L.bones(E.rise)], sh = cl(1 - (since - C.shake) / .5) * S(since * 52); can0 = RG().can(R, {u: RG().GRIP.u + .012 * sh}); const n = air(dt), sp = B.spin % TAU;
      const pose = botPose(), j = E.jolt * 3;
      return {cam: {zoom, dx: j * S(since * 70), dy: dy + j * S(since * 83 + 1), px: .5, py: .5}, vig: 1 - .35 * E.k, dim: .42 * E.k, ring: Math.max(0, E.ring), ringc: E.ringc, spin: sp, stain: E.stain, glow: E.glow,
        pod: {up: E.up, open: E.open, gear: E.gear, hole: E.hole, amber: .85 + .25 * S(since * 3) + E.jolt}, arms: t >= T.arm - .02 || still ? {m, clip: E.rise < -.4 ? .55 : -9.9} : null, can: {m: new Float32Array(can0.m), col: lin(C.col), metal: C.metal}, card: E.card && E.cardZ > -59 ? {z: E.cardZ, a: 1} : null,
        bot: {pose, turn: B.turn + sp, z: 0, suit: suitOf(B.skin), old: B.old, front: B.front, wet: B.wet, wetc: C.to, lit: 1, flash: B.flash}, puffs: vb, n};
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
      const ms = last ? now - last : 16; last = now; step(Math.min(.05, ms / 1000)); if (over) return; draw(Math.min(.05, ms / 1000)); if (paced++ > 8) GL().pace(ms);
      loop = requestAnimationFrame(frame);
    }
    const run = () => { if (!loop && !over && !me.hand) { last = 0; loop = requestAnimationFrame(frame); } };

    // ---------- the ways out ----------
    function tidy() {                                         // whatever happens: nothing of it left running
      over = true; cancelAnimationFrame(loop); removeEventListener('keydown', key); removeEventListener('resize', fit); paintHush(); song(null); document.body.classList.remove('st-on'); HOMEBOT.hold(false); HOMEBOT.draw(); cur = null;
    }
    function finish() {                                       // Home again: its bars slide back in, and the arm reaches in with its can
      tidy(); el.remove(); for (const a of bars) { a.onfinish = () => a.cancel(); a.reverse(); }
      M.out = M.v = 0; M.next = rnd(6, 10); if (GL().mounted) armDraw(); others(); setTimeout(sync, 120);
    }
    function drop() { tidy(); el.remove(); for (const a of bars) a.cancel(); GL().unmount(); M.out = M.v = M.want = 0; btn.hidden = true; others(); setTimeout(sync, 60); }   // (a match, another page, the graphics taken away: at once)
    function close() {
      if (over || leaving >= 0) return; if (t < 0) { if (!ready) return drop(); t = 0; }
      dropCard(); paintHush(); for (const q of inSnd) H.hush(q, .08); leaving = 0; act = null; move(null); B.old = undefined; E.glow = E.stain = null; B.wet = 0; song(null); el.classList.remove('on'); el.classList.add('out'); H.play('armsdn'); H.play('pndn'); run();
    }
    const fit = () => { frameTo = null; }; addEventListener('resize', fit);

    const me = cur = {drop, close, run, step: dt => { for (let k = dt; k > 1e-6 && !over; k -= 1 / 60) { const h = Math.min(k, 1 / 60); step(h); if (!over && t >= 0) { last = h; const s = k - h > 1e-6; if (s) air(h); } } if (!over) draw(0); },
      pick, show, hand: held, state: () => ({t, leaving, tab: tabNow, act: act && act.kind, age: act && act.a, move: B.mv && B.mv.id, skin: B.skin, painting: B.old !== undefined, front: B.front, puffs: fx.length, song: E.song, card: E.card, cardZ: E.cardZ, can: C.to, up: E.up, rise: E.rise, zoom, dy, wrist: [R.w, L.w], spin: B.spin})};
    document.body.classList.add('st-on'); others();
    H.unlock(); H.play('canin', {own: true}); H.buzz(12); M.want = 0; M.pressTo = 0; btn.disabled = true; HOMEBOT.look([.42, .02, 0], 1.1);
    show(tab && list.some(x => x.id === tab) ? tab : list[0].id, true);
    if (!ready) { const t0 = performance.now(); GL().prepare().then(ok => { if (over) return; if (!ok) return drop(); ready = true; bots(); run(); }); setTimeout(() => { if (!ready && !over && performance.now() - t0 > 7900) drop(); }, 8000); }
    run(); return true;
  }

  function init() {
    const pg = U.$('pgHome'); if (!pg || !GL() || !GL().possible) return;
    btn = U.el('<button id="stArm" type="button" aria-label="Customize your robot" hidden></button>'); pg.insertBefore(btn, U.$('botTap'));
    btn.addEventListener('click', () => { M.pressTo = 0; open(); });
    btn.addEventListener('pointerdown', () => { M.pressTo = 1; M.shake = M.t; wake(); if (!GL().ready) GL().prepare(); }); for (const e of ['pointerup', 'pointercancel', 'pointerleave']) btn.addEventListener(e, () => { M.pressTo = 0; });
    new ResizeObserver(() => { if (GL().mounted && !cur && home()) { place(); armDraw(); } }).observe(pg);
    const eyes = new MutationObserver(sync); eyes.observe(pg, {attributes: true, attributeFilter: ['class']}); eyes.observe(U.$('shell'), {attributes: true, attributeFilter: ['hidden']}); eyes.observe(U.$('hub'), {attributes: true, attributeFilter: ['hidden'], childList: true});
    new MutationObserver(l => { if (l.some(m => [...m.addedNodes, ...m.removedNodes].some(n => n.id === 'mm'))) sync(); }).observe(document.body, {childList: true});
    const back_ = () => { if (covered()) return; if (cur) cur.run(); else { wake(); if (!GL().mounted) sync(); } };
    new MutationObserver(back_).observe(document.body, {attributes: true, attributeFilter: ['class']}); document.addEventListener('visibilitychange', back_);
    sync();
  }
  return {init, can, open, close: () => cur && cur.close(), refresh: sync, TABS,
    get works() { return works && GL().armReady; }, get busy() { return !!cur; },
    async ready(all) { const ok = await GL().prepareArm(); works = ok; if (ok) sync(); return ok && all ? GL().prepare() : ok; },
    hold(on) { held = !!on; if (cur) { cur.hand = held; if (!held) cur.run(); } else if (!held) wake(); },
    step(dt) { if (cur) cur.step(dt); else { for (let k = dt; k > 1e-6; k -= 1 / 60) armStep(Math.min(k, 1 / 60)); if (GL().mounted) armDraw(); } },
    tap: (k, id) => cur ? cur.pick(k, id) : false, tab: id => cur && cur.show(id),
    state: () => Object.assign({here: GL().mounted && !cur, out: M.out, want: M.want, open: !!cur, works}, cur ? cur.state() : {})};
})());
