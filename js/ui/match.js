// Finding an opponent. From FIGHT on Home the camera rushes through the lab's doors into their gold light (js/ui/launch.js)
// and the search goes on in the battlefield beyond them (js/ui/mystic.js: rendered light, fog and embers, nothing drawn),
// under one line, "Searching for opponent", and a small Cancel that is there from the press, all through the camera move
// (cancel any time: nothing is lost; before the light peaks the camera runs back out of the doorway). No sounds of its own.
// The search starts on the press, under the cinematic; an opponent found before it's over waits for it to finish. Then the
// versus screen (js/present.js): each panel races in, each camera in tight on a robot's visor pulls back into its entrance
// pose, the panels slam together and VS punches in.
LFUI.add('match', (() => {
  const U = LFUI;
  let busy = false, job = null, ov = null, cine = null, early = null;
  const M = () => U.mystic;
  function close(el, fade = true) {   // the screen fades (or, under the versus, just goes); the rendered light goes with it
    if (!el) return; if (fade) el.classList.add('out');
    setTimeout(() => { el.remove(); if (M() && M().owner === el) M().unmount(); }, 300);
  }
  function start(o = {}) {
    if (busy || U.busy()) return false;   // one search at a time: presses during the cinematic or the search do nothing
    busy = true; early = null;
    ov = U.el(`<div class="ov" id="mm" role="dialog" aria-modal="true" aria-labelledby="mmT">
      <i class="mm-bg" aria-hidden="true"></i>
      <h2 class="mm-h sp sp-flat" id="mmT"><span class="mm-w">Searching for opponent</span><span class="dots" aria-hidden="true"></span></h2>
      <button class="mm-x" type="button" data-act="cancel">Cancel</button>
    </div>`);
    document.body.appendChild(ov);
    const gl = !!M() && M().mount(ov, ov.querySelector('.mm-h'));   // the light, the smoke and the battlefield, rendered
    ov.classList.toggle('gl', gl);
    cine = null;
    if (o.cine && LFUI.launch && LFUI.launch.can()) try { cine = LFUI.launch.play({gl}); } catch (err) { console.error(err); cine = null; }
    ov.classList.add(cine ? 'lc-wait' : 'in');   // over Home while the camera rushes in, or simply fading in
    if (!cine && gl) M().arrive({flood: 0, rush: U.reduce() ? 0 : 0.4});
    if (!cine) artwork();
    ov.querySelector('[data-act="cancel"]').addEventListener('click', () => cancel());
    job = LFMatchmaking.find(LFProgress.findRequest());   // the search starts now, while the cinematic plays
    const mine = job, me = ov;
    job.promise.then(opp => { if (job !== mine) return; if (!cine) return found(opp); early = opp; ov.querySelector('[data-act="cancel"]').disabled = true; }, err => { if (job === mine && !err.cancelled) { console.error(err); cancel({quick: true}); H().toast('No opponent found. Try again.'); } });
    if (cine) {
      const c = cine;
      c.white.then(() => { if (ov !== me || cine !== c) return; ov.classList.replace('lc-wait', 'lc-arrive'); if (gl) M().arrive({flood: 1, rush: 1}); artwork(); });   // the light peaks: through the doors, into the battlefield
      c.done.then(r => { if (cine !== c) return; cine = null; if (r.aborted || ov !== me) return; const opp = early; early = null; if (opp && job === mine) found(opp); });   // finished: one found meanwhile goes on to the versus now
    }
    return true;
  }
  const H = () => U.H;
  // the versus screen's artwork (js/present-cards.js), loaded while the search runs: once the light has arrived, never
  // under the cinematic (decoding a painting would stall it)
  function artwork() {
    const p = LFProgress.pro, go = () => { if (window.LFCards) LFCards.ready([(p.look && p.look.card) || 'lab', 'lab']); };
    setTimeout(() => window.requestIdleCallback ? requestIdleCallback(go, {timeout: 1500}) : go(), 700);
  }
  function cancel(o = {}) {            // nothing was started, so nothing is lost. o.quick: Home straight back (a failed search)
    if (!busy || !ov || ov.classList.contains('back')) return;
    if (job) job.cancel();
    const me = ov, c = cine;
    job = null; early = null; cine = null;
    me.querySelector('[data-act="cancel"]').disabled = true;
    if (c && !c.peaked && !o.quick) {   // still rushing in: the camera runs back out of the doorway, then Home is as it was
      me.classList.add('back');
      c.rewind().then(() => { if (ov === me) { ov = null; busy = false; } me.remove(); if (M() && M().owner === me) M().unmount(); });
    } else {
      if (c && !c.peaked) c.abort();   // (a failed search before the light peaked: the home goes straight back as it was)
      else if (LFUI.launch) LFUI.launch.back();   // the camera backs out of the lab as this screen fades
      close(me); ov = null; busy = false;
    }
    if (!o.quick) H().toast('Search cancelled');
  }
  function found(opp) {
    job = null;
    ov.querySelector('.mm-w').textContent = 'Opponent found!'; ov.querySelector('.dots').remove();
    ov.querySelector('[data-act="cancel"]').disabled = true;
    ov.classList.add('found'); H().buzz(25);
    if (M() && M().owner === ov) M().found();   // the beacon flares and the gold fills the screen
    if (window.LFCards && opp.card) LFCards.ready([opp.card]);
    setTimeout(() => versus(opp), 520);
  }
  // The versus screen: js/present.js (LFPresent.versus) stages it. Each player as it shows them: their details, their
  // constructs, and their presentation choices (Title Card, entrance, victory move); a bot's come from js/core/matchmaking.js
  const KINDS = ['crawler', 'hand', 'ball', 'laser', 'mirror', 'bear'];
  function players(opp) {
    const H = U.H, p = LFProgress.pro, A = window.LFAvatar, look = p.look || {};
    const P = LF_CONFIG.difficulty.personalities[opp.personality] || {label: 'Balanced', blurb: ''};
    const foe = {side: 'foe', name: opp.name, icon: opp.icon, rp: opp.rp, ai: !!opp.ai, level: opp.level || 0,
      title: opp.ai ? P.label + (P.blurb ? ' · ' + P.blurb : '') : 'Online now · a real player',
      deck: ['spear', 'wall'].concat(KINDS.filter(k => opp.deck && opp.deck[k])),
      card: opp.card, entrance: opp.entrance, victory: opp.cele, skin: opp.skin, tint: A && A.rgb ? A.rgb(U.icon(opp.icon).c) : null};
    const you = {side: 'you', name: H.name || 'Researcher', icon: p.icon, rp: p.rp, level: LFProgress.level().level, title: look.title || '',
      deck: ['spear', 'wall'].concat(KINDS.filter(k => H.ob && H.ob.own && H.ob.own[k])),
      card: look.card, entrance: look.entrance, victory: p.cele, skin: p.skin, tint: null};
    return {foe, you};
  }
  function versus(opp, o = {}) {      // o.preview: just the screen (developer tools), no match after it; o.foe / o.you: change what it shows
    const H = U.H, old = ov; ov = null; close(old, false);   // (the search's gold stays under the versus as it comes in)
    const pl = players(opp);
    Object.assign(pl.foe, o.foe || {}); Object.assign(pl.you, o.you || {});
    let gone = false;
    const go = () => {                 // into the arena (a preview: just away)
      if (gone) return; gone = true;
      busy = false;
      if (!o.preview) H.startRanked(opp);
      sc.stop(); close(sc.el);
    };
    const sc = LFPresent.versus({foe: pl.foe, you: pl.you, length: LF_CONFIG.matchmaking.versus, onDone: go});
    if (o.over) sc.el.style.zIndex = 80;   // (sheets sit at 70)
    document.body.appendChild(sc.el);
    sc.start();
    const shown = performance.now();
    sc.el.addEventListener('pointerdown', () => { if (performance.now() - shown > 400) sc.out(true); });   // a tap: straight in
    cur = sc;
    return sc;
  }
  let cur = null;
  function preview(o = {}) {           // the versus screen against a made-up opponent, nothing started (developer tools, the
    if (busy || (!o.over && U.busy())) return false;   // profile's VS; o: as versus's, and o.over: over a sheet that is open)
    busy = true; versus(LFMatchmaking.makeOpponent(LFProgress.findRequest()), Object.assign({preview: true}, o));
    return true;
  }
  return {start, cancel, preview, players, get busy() { return busy; }, get scene() { return cur; }};
})());
