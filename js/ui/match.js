// Finding an opponent: the lab's scanner sweeps while the matchmaking service searches (cancel any time: nothing is
// lost), then the versus screen, then the arena. From FIGHT on Home, the camera first rushes through the lab's doors into
// the light (js/ui/launch.js) and this screen comes up out of it; the search starts on the press, under the cinematic, and
// an opponent found before it's over waits for it to finish. On the versus screen the camera whips in close on each player's robot
// (js/avatar.js: the opponent's visor in their colour, pointing at you; yours with its fists up), then VS slams in.
LFUI.add('match', (() => {
  const U = LFUI;
  let busy = false, job = null, ov = null, tick = 0, scanT = 0, offStat = null, cine = null, early = null;
  function close(el) { if (!el) return; el.classList.add('out'); setTimeout(() => el.remove(), 300); }
  function stop() { clearInterval(tick); clearInterval(scanT); tick = scanT = 0; if (offStat) { offStat(); offStat = null; } }
  function scanner(now) { if (now) U.H.sfx('scan'); clearInterval(scanT); scanT = setInterval(() => U.H.sfx('scan'), 1300); }
  function start(o = {}) {             // quiet: the button that started it played a sound of its own, so the scanner's first beep waits a beat
    if (busy || U.busy()) return false;   // one search at a time: presses during the cinematic or the search do nothing
    busy = true; early = null;
    const p = LFProgress.pro, H = U.H, lab = LFLabs.of(p.rp), t0 = performance.now();
    const blips = Array.from({length: 5}, (_, i) => { const a = Math.random() * 6.28, r = 18 + Math.random() * 28; return `<i class="blip" style="left:${50 + Math.cos(a) * r}%;top:${50 + Math.sin(a) * r}%;animation-delay:${(i * 0.31).toFixed(2)}s"></i>`; }).join('');
    ov = U.el(`<div class="ov" id="mm" role="dialog" aria-modal="true" aria-labelledby="mmT">
      <div class="grid"></div>
      <div class="wrap">
        <div><h2 id="mmT"><span class="mm-h">Searching for opponent</span><span class="dots"></span></h2><p class="mm-sub">Scanning Lab ${lab.n} for researchers near ${U.fmt(p.rp)} RP</p><p class="mm-on" aria-live="polite"></p></div>
        <div class="scan" aria-hidden="true"><span class="rg"></span><span class="rg"></span><span class="rg"></span><span class="cross"></span><span class="sweep"></span>${blips}<span class="core">${U.ic('rp')}</span></div>
        <div class="bot">
          <div class="me">${U.picon(p.icon, 'sm')}<div>${U.esc(H.name || 'Researcher')}<small>${U.fmt(p.rp)} RP · Lab ${lab.n}</small></div></div>
          <span class="mm-t" aria-live="off">0:00</span>
          <button class="pbtn ghostdk" type="button" data-act="cancel">Cancel</button>
        </div>
      </div></div>`);
    cine = null;
    if (o.cine && LFUI.launch && LFUI.launch.can()) try { cine = LFUI.launch.play(); } catch (err) { console.error(err); cine = null; }
    ov.classList.add(cine ? 'lc-wait' : 'in');   // under the light until it peaks, or simply fading in
    document.body.appendChild(ov);
    const tEl = ov.querySelector('.mm-t'), onEl = ov.querySelector('.mm-on');
    const online = () => {             // who else is online (js/net/online.js): a real player if one searches, else a bot
      const O = window.LFOnline; if (!O || !O.up || !onEl) return;
      const n = Math.max(0, O.stat.online - 1);
      onEl.textContent = n ? `${n} other ${n === 1 ? 'researcher' : 'researchers'} online` : 'Nobody else online: a bot will step in';
    };
    online(); offStat = window.LFOnline ? LFOnline.onStat(online) : null;
    tick = setInterval(() => { const s = Math.floor((performance.now() - t0) / 1000); tEl.textContent = `0:${String(s).padStart(2, '0')}`; }, 250);
    if (!cine) scanner(!o.quiet);
    ov.querySelector('[data-act="cancel"]').addEventListener('click', cancel);
    job = LFMatchmaking.find(LFProgress.findRequest());   // the search starts now, while the cinematic plays
    const mine = job, me = ov;
    job.promise.then(opp => { if (job !== mine) return; if (!cine) return found(opp); early = opp; ov.querySelector('[data-act="cancel"]').disabled = true; }, err => { if (job === mine && !err.cancelled) { console.error(err); cancel(); H.toast('No opponent found. Try again.'); } });
    if (cine) {
      const c = cine;
      c.white.then(() => { if (ov !== me || cine !== c) return; ov.classList.replace('lc-wait', 'lc-arrive'); scanner(true); });   // the light peaks: the screen is there under it
      c.done.then(r => { if (cine !== c) return; cine = null; if (r.aborted || ov !== me) return; const opp = early; early = null; if (opp && job === mine) found(opp); });   // finished: one found meanwhile goes on to the versus now
    }
    return true;
  }
  function cancel() {                  // nothing was started, so nothing is lost
    if (!busy || !ov) return;
    if (job) job.cancel();
    if (cine && !cine.peaked) cine.abort();   // (a failed search before the light peaked: the home goes straight back as it was)
    else if (LFUI.launch) LFUI.launch.back();   // the camera backs out of the lab as this screen fades
    job = null; early = null; cine = null; stop(); close(ov); ov = null; busy = false;
    U.H.sfx('tick'); U.H.toast('Search cancelled');
  }
  function found(opp) {
    job = null; stop();
    const H = U.H;
    H.sfx('found'); H.buzz(25);
    ov.querySelector('.mm-h').textContent = 'Opponent found!'; ov.querySelector('.dots').remove();
    ov.querySelector('[data-act="cancel"]').disabled = true;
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
    const old = ov; ov = null; close(old);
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
