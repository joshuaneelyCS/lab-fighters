// Finding an opponent. From FIGHT on Home the camera rushes through the lab's doors into their gold light (js/ui/launch.js)
// and the search goes on in the battlefield beyond them (js/ui/mystic.js: rendered light, fog and embers, nothing drawn),
// under one line, "Searching for opponent", and a small Cancel that is there from the press, all through the camera move
// (cancel any time: nothing is lost; before the light peaks the camera runs back out of the doorway). No sounds of its own.
// The search starts on the press, under the cinematic; an opponent found before it's over waits for it to finish. Then the
// versus screen: the camera whips in close on each player's robot (js/avatar.js: the opponent's visor in their colour,
// pointing at you; yours with its fists up), then VS slams in.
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
    ov.querySelector('[data-act="cancel"]').addEventListener('click', () => cancel());
    job = LFMatchmaking.find(LFProgress.findRequest());   // the search starts now, while the cinematic plays
    const mine = job, me = ov;
    job.promise.then(opp => { if (job !== mine) return; if (!cine) return found(opp); early = opp; ov.querySelector('[data-act="cancel"]').disabled = true; }, err => { if (job === mine && !err.cancelled) { console.error(err); cancel({quick: true}); H().toast('No opponent found. Try again.'); } });
    if (cine) {
      const c = cine;
      c.white.then(() => { if (ov !== me || cine !== c) return; ov.classList.replace('lc-wait', 'lc-arrive'); if (gl) M().arrive({flood: 1, rush: 1}); });   // the light peaks: through the doors, into the battlefield
      c.done.then(r => { if (cine !== c) return; cine = null; if (r.aborted || ov !== me) return; const opp = early; early = null; if (opp && job === mine) found(opp); });   // finished: one found meanwhile goes on to the versus now
    }
    return true;
  }
  const H = () => U.H;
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
    setTimeout(() => versus(opp), 520);
  }
  // The versus close-ups: one canvas over both halves, each half its own camera behind a mask the shape of that half.
  // The opponent's robot stands on the right of the top half, yours on the left of the bottom; each camera starts far
  // off and whips in to the head and shoulders (theirs first), with a twist that settles, then creeps closer. The halves
  // slide in as they always did; the masks slide with them. Without the robots (no WebGL) the screen is as it was.
  function closeups(vs, opp) {
    const A = window.LFAvatar;
    if (!A || !A.ok) return null;
    const st = A.stage(vs.querySelector('.vs3d'));
    if (!st) return null;
    vs.classList.add('three');
    const tint = A.rgb(U.icon(opp.icon).c), mine = A.suit(LFProgress.pro.skin), theirs = A.suit(opp.skin), ease = A.EASE, clamp = v => v < 0 ? 0 : v > 1 ? 1 : v, lerp = (a, b, k) => a + (b - a) * k;
    const slide = t => 1 - ease.out(clamp(t / 0.5));   // as the halves' slide (vsTop / vsBot, 0.5 s)
    const shot = (t, t0, side) => {     // one half's camera: far off, whipping in at t0, then creeping closer
      const k = ease.snap(clamp((t - t0) / 0.34)), creep = clamp((t - t0 - 0.34) / 2.4);
      const h = lerp(160, 53, k) * (1 - 0.07 * creep);
      return A.orbit([0, 0, lerp(24, 33.5, k)], h, side * lerp(0.75, 0.3, k), lerp(0.02, 0.07, k), 26, side * lerp(0.3, 0.05, k));
    };
    const scene = t => {
      const a = slide(t) * 0.5;          // how far each half still has to come (fraction of the screen)
      return {views: [
        {mask: [[0, -a], [1, -a], [1, 0.44 - a], [0, 0.5 - a]], rect: [0.42, -a, 0.58, 0.5], cam: shot(t, 0.08, -1),
          figs: [{pose: A.place(A.pose('point', t - 0.1), 0, 0, -0.4), tint, suit: theirs, rim: [0.62, 0.42, 1], flash: Math.max(0, 1 - Math.abs(t - 0.2) / 0.12) * 0.6, shadow: false}]},
        {mask: [[0, 0.56 + a], [1, 0.5 + a], [1, 1 + a], [0, 1 + a]], rect: [0.04, 0.5 + a, 0.58, 0.5], cam: shot(t, 0.32, 1),
          figs: [{pose: A.place(A.pose('fists', t - 0.3), 0, 0, 0.4), tint: null, suit: mine, rim: [1, 0.55, 0.2], flash: Math.max(0, 1 - Math.abs(t - 0.44) / 0.12) * 0.6, shadow: false}]}
      ]};
    };
    return A.play(st, scene, {still: 1.4});
  }
  // a fighter's level and the health it gives them
  const vlv = n => `<small class="vlv">Level ${n} · <svg class="lvheart" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.2 3.6 13A5.3 5.3 0 0 1 12 6.1a5.3 5.3 0 0 1 8.4 6.9z"/></svg>${LFLevel.hp(n)}</small>`;
  function versus(opp, o = {}) {      // o.preview: just the screen (developer tools), no match after it
    const H = U.H, p = LFProgress.pro, P = LF_CONFIG.difficulty.personalities[opp.personality] || {label: 'Balanced', blurb: ''};
    const deck = ['spear', 'wall'].concat(['crawler', 'hand', 'ball', 'laser', 'mirror', 'bear'].filter(k => opp.deck[k]));
    const old = ov; ov = null; close(old, false);   // (the search's gold stays under the versus as it comes in)
    const vs = U.el(`<div class="ov in" id="vs" role="dialog" aria-modal="true" aria-label="${U.esc(opp.name)} versus you">
      <div class="half top"><div class="grid"></div><i class="zoom"></i></div><div class="half bot"><div class="grid"></div><i class="zoom"></i></div>
      <canvas class="vs3d" aria-hidden="true"></canvas>
      <div class="who top">${U.picon(opp.icon, 'lg')}<b>${U.picon(opp.icon, 'sm')}<span>${U.esc(opp.name)}</span></b><small>${U.fmt(opp.rp)} RP ${opp.ai ? '<span class="aitag dk" title="A computer opponent">AI</span>' : '<span class="aitag dk live" title="A real player, online now">LIVE</span>'}</small><small class="style">${opp.ai ? U.esc(P.label) + ' · ' + U.esc(P.blurb) : 'Online now · a real player'}</small>${opp.level ? vlv(opp.level) : ''}<span class="vdeck">${deck.map(k => H.cardIcon(k)).join('')}</span></div>
      <div class="who bot">${U.picon(p.icon, 'lg')}<b>${U.picon(p.icon, 'sm')}<span>${U.esc(H.name || 'Researcher')}</span></b><small>${U.fmt(p.rp)} RP</small>${vlv(LFProgress.level().level)}</div>
      <div class="badge" aria-hidden="true">VS</div><div class="flash"></div></div>`);
    document.body.appendChild(vs);
    const cine = closeups(vs, opp);
    void vs.offsetWidth; vs.classList.add('go');
    H.sfx('versus'); H.buzz([20, 60, 40]);
    if (cine) setTimeout(() => { if (!gone) { H.sfx('found'); H.buzz(30); } }, U.reduce() ? 0 : 640);   // VS lands
    let gone = false;
    const go = () => {
      if (gone) return; gone = true;
      clearTimeout(t); busy = false;
      if (!o.preview) H.startRanked(opp);
      close(vs);
    };
    const t = setTimeout(go, LF_CONFIG.matchmaking.versus * 1000);
    vs.addEventListener('pointerdown', () => { if (performance.now() - shown > 500) go(); });
    const shown = performance.now();
  }
  function preview() {                 // the versus screen against a made-up opponent, nothing started (developer tools)
    if (busy || U.busy()) return false;
    busy = true; versus(LFMatchmaking.makeOpponent(LFProgress.findRequest()), {preview: true});
    return true;
  }
  return {start, cancel, preview, get busy() { return busy; }};
})());
