// Finding an opponent: the lab's scanner sweeps while the matchmaking service searches (cancel any time: nothing is
// lost), then the versus screen, then the arena. The service can be a real one later; this screen doesn't change.
LFUI.add('match', (() => {
  const U = LFUI;
  let busy = false, job = null, ov = null, tick = 0, scanT = 0, offStat = null;
  function close(el) { if (!el) return; el.classList.add('out'); setTimeout(() => el.remove(), 300); }
  function stop() { clearInterval(tick); clearInterval(scanT); tick = scanT = 0; if (offStat) { offStat(); offStat = null; } }
  function start(o = {}) {             // quiet: the button that started it played a sound of its own, so the scanner's first beep waits a beat
    if (busy || U.busy()) return false;
    busy = true;
    const p = LFProgress.pro, H = U.H, lab = LFLabs.of(p.rp), t0 = performance.now();
    const blips = Array.from({length: 5}, (_, i) => { const a = Math.random() * 6.28, r = 18 + Math.random() * 28; return `<i class="blip" style="left:${50 + Math.cos(a) * r}%;top:${50 + Math.sin(a) * r}%;animation-delay:${(i * 0.31).toFixed(2)}s"></i>`; }).join('');
    ov = U.el(`<div class="ov in" id="mm" role="dialog" aria-modal="true" aria-labelledby="mmT">
      <div class="grid"></div>
      <div class="wrap">
        <div><h2 id="mmT"><span class="mm-h">Finding Opponent</span><span class="dots"></span></h2><p class="mm-sub">Scanning Lab ${lab.n} for researchers near ${U.fmt(p.rp)} RP</p><p class="mm-on" aria-live="polite"></p></div>
        <div class="scan" aria-hidden="true"><span class="rg"></span><span class="rg"></span><span class="rg"></span><span class="cross"></span><span class="sweep"></span>${blips}<span class="core">${U.ic('rp')}</span></div>
        <div class="bot">
          <div class="me">${U.picon(p.icon, 'sm')}<div>${U.esc(H.name || 'Researcher')}<small>${U.fmt(p.rp)} RP · Lab ${lab.n}</small></div></div>
          <span class="mm-t" aria-live="off">0:00</span>
          <button class="pbtn ghostdk" type="button" data-act="cancel">Cancel</button>
        </div>
      </div></div>`);
    document.body.appendChild(ov);
    const tEl = ov.querySelector('.mm-t'), onEl = ov.querySelector('.mm-on');
    const online = () => {             // who else is online (js/net/online.js): a real player if one searches, else a bot
      const O = window.LFOnline; if (!O || !O.up || !onEl) return;
      const n = Math.max(0, O.stat.online - 1);
      onEl.textContent = n ? `${n} other ${n === 1 ? 'researcher' : 'researchers'} online` : 'Nobody else online: a bot will step in';
    };
    online(); offStat = window.LFOnline ? LFOnline.onStat(online) : null;
    tick = setInterval(() => { const s = Math.floor((performance.now() - t0) / 1000); tEl.textContent = `0:${String(s).padStart(2, '0')}`; }, 250);
    if (!o.quiet) H.sfx('scan');
    scanT = setInterval(() => H.sfx('scan'), 1300);
    ov.querySelector('[data-act="cancel"]').addEventListener('click', cancel);
    job = LFMatchmaking.find(LFProgress.findRequest());
    const mine = job;
    job.promise.then(opp => { if (job === mine) found(opp); }, err => { if (job === mine && !err.cancelled) { console.error(err); cancel(); H.toast('No opponent found. Try again.'); } });
    return true;
  }
  function cancel() {                  // nothing was started, so nothing is lost
    if (!busy || !ov) return;
    if (job) job.cancel();
    job = null; stop(); close(ov); ov = null; busy = false;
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
  // a fighter's level and the health it gives them
  const vlv = n => `<small class="vlv">Level ${n} · <svg class="lvheart" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.2 3.6 13A5.3 5.3 0 0 1 12 6.1a5.3 5.3 0 0 1 8.4 6.9z"/></svg>${LFLevel.hp(n)}</small>`;
  function versus(opp) {
    const H = U.H, p = LFProgress.pro, P = LF_CONFIG.difficulty.personalities[opp.personality] || {label: 'Balanced', blurb: ''};
    const deck = ['spear', 'wall'].concat(['crawler', 'hand', 'ball', 'laser', 'mirror', 'bear'].filter(k => opp.deck[k]));
    const old = ov; ov = null; close(old);
    const vs = U.el(`<div class="ov in" id="vs" role="dialog" aria-modal="true" aria-label="${U.esc(opp.name)} versus you">
      <div class="half top"><div class="grid"></div><div class="who">${U.picon(opp.icon, 'lg')}<b>${U.esc(opp.name)}</b><small>${U.fmt(opp.rp)} RP ${opp.ai ? '<span class="aitag dk" title="A computer opponent">AI</span>' : '<span class="aitag dk live" title="A real player, online now">LIVE</span>'}</small><small class="style">${opp.ai ? U.esc(P.label) + ' · ' + U.esc(P.blurb) : 'Online now · a real player'}</small>${opp.level ? vlv(opp.level) : ''}<span class="vdeck">${deck.map(k => H.cardIcon(k)).join('')}</span></div></div>
      <div class="half bot"><div class="grid"></div><div class="who">${U.picon(p.icon, 'lg')}<b>${U.esc(H.name || 'Researcher')}</b><small>${U.fmt(p.rp)} RP</small>${vlv(LFProgress.level().level)}</div></div>
      <div class="badge" aria-hidden="true">VS</div><div class="flash"></div></div>`);
    document.body.appendChild(vs);
    void vs.offsetWidth; vs.classList.add('go');
    H.sfx('versus'); H.buzz([20, 60, 40]);
    let gone = false;
    const go = () => {
      if (gone) return; gone = true;
      clearTimeout(t); busy = false;
      H.startRanked(opp);
      close(vs);
    };
    const t = setTimeout(go, LF_CONFIG.matchmaking.versus * 1000);
    vs.addEventListener('pointerdown', () => { if (performance.now() - shown > 500) go(); });
    const shown = performance.now();
  }
  return {start, cancel, get busy() { return busy; }};
})());
