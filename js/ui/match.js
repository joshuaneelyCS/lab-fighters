// Finding an opponent: the lab's scanner sweeps while the matchmaking service searches (cancel any time: nothing is
// lost), then the versus screen, then the arena. From FIGHT on Home, the camera first rushes through the lab's doors into
// the light (js/ui/launch.js) and this screen comes up out of it; the search starts on the press, under the cinematic, and
// an opponent found before it's over waits for it to finish. Then the versus screen (js/present.js): each panel races in, each
// camera in tight on a robot's visor pulls back into its entrance pose, the panels slam together and VS punches in.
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
    if (!cine) { scanner(!o.quiet); artwork(); }
    ov.querySelector('[data-act="cancel"]').addEventListener('click', cancel);
    job = LFMatchmaking.find(LFProgress.findRequest());   // the search starts now, while the cinematic plays
    const mine = job, me = ov;
    job.promise.then(opp => { if (job !== mine) return; if (!cine) return found(opp); early = opp; ov.querySelector('[data-act="cancel"]').disabled = true; }, err => { if (job === mine && !err.cancelled) { console.error(err); cancel(); H.toast('No opponent found. Try again.'); } });
    if (cine) {
      const c = cine;
      c.white.then(() => { if (ov !== me || cine !== c) return; ov.classList.replace('lc-wait', 'lc-arrive'); scanner(true); artwork(); });   // the light peaks: the screen is there under it
      c.done.then(r => { if (cine !== c) return; cine = null; if (r.aborted || ov !== me) return; const opp = early; early = null; if (opp && job === mine) found(opp); });   // finished: one found meanwhile goes on to the versus now
    }
    return true;
  }
  // the versus screen's artwork (js/present-cards.js), loaded while the search runs: after the cinematic's light has
  // peaked, never under the cinematic itself (decoding a painting would stall it)
  function artwork() { const p = LFProgress.pro; if (window.LFCards) setTimeout(() => LFCards.ready([(p.look && p.look.card) || 'lab', 'lab']), 120); }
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
    const H = U.H, old = ov; ov = null; close(old);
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
    document.body.appendChild(sc.el);
    sc.start();
    const shown = performance.now();
    sc.el.addEventListener('pointerdown', () => { if (performance.now() - shown > 400) sc.out(true); });   // a tap: straight in
    cur = sc;
    return sc;
  }
  let cur = null;
  function preview(o = {}) {           // the versus screen against a made-up opponent, nothing started (developer tools; o: as versus's)
    if (busy || U.busy()) return false;
    busy = true; versus(LFMatchmaking.makeOpponent(LFProgress.findRequest()), Object.assign({preview: true}, o));
    return true;
  }
  return {start, cancel, preview, players, get busy() { return busy; }, get scene() { return cur; }};
})());
