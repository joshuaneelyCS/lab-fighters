// After a ranked match: the result, Research Points and coins counting up, the coins flying to your balance, the lab
// bar moving, and anything it unlocked. Everything was already saved when the match was settled; this only shows it,
// so a tap skips straight to the end. Also the lab promotion ("Clearance granted") and the end of training.
LFUI.add('results', (() => {
  const U = LFUI;
  let cur = null;                      // the results on screen: {el, timers, counters, done}
  const ease = k => 1 - Math.pow(1 - k, 3);
  function barTo(bar, labEl, rpEl, from, to, ms, done) {   // the lab bar from one rating to another, crossing into the next lab if it must
    const t0 = performance.now(), A = LFLabs.progress(from), B = LFLabs.progress(to), cross = B.lab.n !== A.lab.n;
    let raf = 0, end = false;
    const paint = rp => {
      const pr = LFLabs.progress(rp);
      bar.style.setProperty('--k', pr.k.toFixed(4));
      bar.parentElement.style.cssText = U.labVars(pr.lab);
      labEl.textContent = `Lab ${pr.lab.n} · ${pr.lab.name}`;
      rpEl.textContent = U.fmt(rp) + (pr.next ? ` / ${U.fmt(pr.to)}` : '');
    };
    const finish = () => { if (end) return; end = true; cancelAnimationFrame(raf); paint(to); if (done) done(); };
    const step = now => {
      const k = Math.min(1, (now - t0) / ms), rp = Math.round(from + (to - from) * ease(k));
      paint(rp);
      if (k < 1) raf = requestAnimationFrame(step); else finish();
    };
    paint(from);
    if (U.reduce() || from === to) finish(); else raf = requestAnimationFrame(step);
    return {finish, cross};
  }
  function show(rec, o = {}) {
    if (cur) close(true);
    const H = U.H, res = rec.result, win = res === 'win', loss = res === 'loss';
    const head = win ? 'VICTORY' : loss ? 'DEFEAT' : 'DRAW', d = rec.rp.delta, coins = rec.coins.earned + rec.coins.promo;
    const unl = [];
    for (const n of rec.promoted) unl.push(`<div class="u">${U.ic('lab')}<span><b>Lab ${n} clearance</b>${U.esc(LFLabs.byN(n).name)} · +${LF_CONFIG.coins.promotion} coins</span></div>`);
    for (const id of rec.reached) { const m = LFMilestones.byId(id), dd = LFMilestones.describe(m.reward); unl.push(`<div class="u">${U.rwIcon(m.reward)}<span><b>${U.esc(dd.title)}</b>Unlocked at ${U.fmt(m.rp)} RP. Claim it on the Research Road.</span></div>`); }
    const note = rec.abandoned ? 'You left the match, so it counted as a defeat.' : rec.rp.floored && loss ? `Lab ${LFLabs.of(rec.rp.after).n} protects you: you can't drop below ${U.fmt(rec.rp.floor)} RP.` : rec.rp.beginner && loss ? 'Beginner protection: your first ranked losses cost less.' : rec.rp.beginner && win ? `First ranked matches: ${Math.max(0, LF_CONFIG.rating.beginnerMatches - LFProgress.pro.stats.matches)} protected losses left.` : '';
    const el = U.el(`<div class="ov in ${res}" id="res" role="dialog" aria-modal="true" aria-labelledby="resH">
      <div class="grid"></div>
      <span class="bal">${U.coinChip('dark')}</span>
      <div class="wrap">
        <div class="head"><h1 id="resH">${head}</h1>
          <div class="vs">vs ${rec.opp ? U.picon(rec.opp.icon, 'sm') : ''}<b>${U.esc(rec.opp ? rec.opp.name : 'Opponent')}</b>${rec.opp && rec.opp.ai ? '<span class="aitag dk">AI</span>' : ''}</div>
        </div>
        <div class="body">
          <div class="rows">
            <div class="row rp${d < 0 ? ' down' : ''}"><span class="l">Research Points</span><span class="v">${U.ic('rp')}<span data-n="rp">0</span></span><span class="n">${U.fmt(rec.rp.before)} → ${U.fmt(rec.rp.after)}</span></div>
            <div class="row co"><span class="l">Coins</span><span class="v">${U.ic('coin')}<span data-n="co">0</span></span><span class="n">${rec.coins.promo ? `Includes ${rec.coins.promo} for your promotion` : win ? 'For the win' : loss ? 'For taking part' : 'For the draw'}</span></div>
          </div>
          <div class="prog"><div class="pt"><span data-n="lab"></span><b data-n="rpv"></b></div><span class="lbar"><i></i></span></div>
          ${note ? `<p class="mm-sub" style="margin:0;color:#cfe6ee;font:600 14px/1.35 Barlow,system-ui,sans-serif">${U.esc(note)}</p>` : ''}
          <div class="unl"></div>
        </div>
        <div class="foot">
          <button class="pbtn orange" type="button" data-act="again">BATTLE AGAIN</button>
          <button class="pbtn glass" type="button" data-act="home">${U.ic('home')}Return home</button>
          <span class="skip">Tap to skip</span>
        </div>
      </div></div>`);
    document.body.appendChild(el);
    const timers = [], counters = [], C = {el, timers, counters, done: false, rec};
    cur = C;
    const at = (ms, f) => timers.push(setTimeout(f, U.reduce() ? 0 : ms));
    const chip = el.querySelector('.bal .cchip');
    U.hold(coins); U.chips();          // the balance shows what you had until the coins land
    const coinB = chip.querySelector('b'); coinB.textContent = U.fmt(rec.coins.after - coins);
    if (win) { H.sfx('win'); at(250, () => U.confetti()); } else H.sfx(loss ? 'lose' : 'tick');
    at(500, () => counters.push(U.count(el.querySelector('[data-n="rp"]'), 0, d, 900, {sign: true, fmt: v => (v > 0 ? '+' : v < 0 ? '−' : '') + U.fmt(Math.abs(v)), tick: () => H.sfx('tick')})));
    at(1150, () => {
      counters.push(U.count(el.querySelector('[data-n="co"]'), 0, coins, 700, {fmt: v => '+' + U.fmt(v)}));
      const r = el.querySelector('.row.co .v').getBoundingClientRect();
      counters.push(U.flyCoins({x: r.left + r.width / 2, y: r.top + r.height / 2}, chip, coins, {n: Math.min(12, Math.max(4, Math.round(coins / 10))), base: rec.coins.after - coins, done: () => { U.hold(0); }}));
    });
    at(1500, () => counters.push(barTo(el.querySelector('.lbar i'), el.querySelector('[data-n="lab"]'), el.querySelector('[data-n="rpv"]'), rec.rp.before, rec.rp.after, 1100, () => { if (rec.lab.after > rec.lab.before) { H.sfx('promo'); const b = el.querySelector('.lbar').getBoundingClientRect(); U.burst(b.right - 20, b.top + b.height / 2, {n: 40, colors: ['#7af5c9', '#ffffff', '#8ff3ff']}); } })));
    const bar0 = barTo(el.querySelector('.lbar i'), el.querySelector('[data-n="lab"]'), el.querySelector('[data-n="rpv"]'), rec.rp.before, rec.rp.before, 0);
    void bar0;
    const unlEl = el.querySelector('.unl');
    unl.forEach((h, i) => at(2700 + i * 350, () => { unlEl.insertAdjacentHTML('beforeend', h); H.sfx('claim'); const r = unlEl.lastElementChild.getBoundingClientRect(); U.burst(r.left + 30, r.top + r.height / 2, {n: 22}); }));
    at(2700 + unl.length * 350, () => { C.done = true; el.querySelector('.skip').style.visibility = 'hidden'; });
    el.addEventListener('pointerdown', e => { if (!e.target.closest('button')) skip(); });
    el.querySelector('[data-act="again"]').addEventListener('click', () => { H.unlock(); leave(() => { H.goHome(); LFUI.match.start(); }); });
    el.querySelector('[data-act="home"]').addEventListener('click', () => { H.unlock(); leave(() => H.goHome()); });
    try { el.querySelector('[data-act="again"]').focus({preventScroll: true}); } catch (err) {}
    return el;
  }
  function skip() {                    // everything to its end at once
    const C = cur; if (!C || C.done) return;
    for (const t of C.timers) clearTimeout(t);
    C.timers.length = 0;
    const el = C.el, rec = C.rec, d = rec.rp.delta, coins = rec.coins.earned + rec.coins.promo;
    for (const c of C.counters) try { c.finish(); } catch (err) {}
    el.querySelector('[data-n="rp"]').textContent = (d > 0 ? '+' : d < 0 ? '−' : '') + U.fmt(Math.abs(d));
    el.querySelector('[data-n="co"]').textContent = '+' + U.fmt(coins);
    barTo(el.querySelector('.lbar i'), el.querySelector('[data-n="lab"]'), el.querySelector('[data-n="rpv"]'), rec.rp.after, rec.rp.after, 0);
    U.hold(0); U.chips();
    const unlEl = el.querySelector('.unl');
    if (!unlEl.children.length) {
      for (const n of rec.promoted) unlEl.insertAdjacentHTML('beforeend', `<div class="u">${U.ic('lab')}<span><b>Lab ${n} clearance</b>${U.esc(LFLabs.byN(n).name)} · +${LF_CONFIG.coins.promotion} coins</span></div>`);
      for (const id of rec.reached) { const m = LFMilestones.byId(id), dd = LFMilestones.describe(m.reward); unlEl.insertAdjacentHTML('beforeend', `<div class="u">${U.rwIcon(m.reward)}<span><b>${U.esc(dd.title)}</b>Unlocked at ${U.fmt(m.rp)} RP. Claim it on the Research Road.</span></div>`); }
    }
    C.done = true; el.querySelector('.skip').style.visibility = 'hidden';
  }
  function close(now) {
    const C = cur; if (!C) return;
    cur = null;
    for (const t of C.timers) clearTimeout(t);
    for (const c of C.counters) try { c.finish(); } catch (err) {}
    U.hold(0); U.chips();
    if (now) C.el.remove(); else { C.el.classList.add('out'); setTimeout(() => C.el.remove(), 300); }
  }
  function leave(next) {               // off the results: any lab promotion's celebration first, then on
    skip(); close(true);
    U.afterMatch(next);
  }

  // ---------- Clearance granted: reaching a new lab ----------
  function promo(n, done, o = {}) {
    const H = U.H, L = LFLabs.byN(n);
    const el = U.el(`<div class="ov in" id="promo" role="dialog" aria-modal="true" aria-labelledby="prNo" style="${U.labVars(L)}">
      <div class="grid"></div>
      <div class="door l"></div><div class="door r"></div><div class="stamp" aria-hidden="true">CLEARANCE GRANTED</div><div class="scanl"></div>
      <div class="wrap">
        <div class="plab">
          <span class="cl">CLEARANCE GRANTED</span>
          <span class="no" id="prNo">LAB ${n}</span>
          <span class="nm">${U.esc(L.name)}</span>
          <span class="art"><img src="${H.homePic()}" alt=""></span>
          <p class="bl">${U.esc(L.blurb)}</p>
          <span class="gets"><span>${U.ic('coin')}+${LF_CONFIG.coins.promotion} coins</span><span>${U.ic('rp')}You can't drop below ${U.fmt(L.min)} RP now</span>${o.preview ? '<span>Preview only: nothing was changed</span>' : ''}</span>
        </div>
        <div class="foot"><button class="pbtn orange" type="button" data-act="go" style="width:100%;min-height:58px;font-size:25px">ENTER LAB ${n}</button></div>
      </div></div>`);
    document.body.appendChild(el);
    void el.offsetWidth; el.classList.add('open');
    H.sfx('scan'); H.buzz([30, 80, 30]);
    const ts = [setTimeout(() => H.sfx('versus'), 160), setTimeout(() => { H.sfx('promo'); U.confetti(); }, U.reduce() ? 0 : 1700)];
    let fast = false, gone = false;
    el.addEventListener('pointerdown', e => { if (!e.target.closest('button') && !fast) { fast = true; el.classList.add('fast'); } });
    el.querySelector('[data-act="go"]').addEventListener('click', () => {
      if (gone) return; gone = true; H.unlock();
      for (const t of ts) clearTimeout(t);
      el.classList.add('out'); setTimeout(() => el.remove(), 300);
      U.refresh();
      if (done) done();
    });
    return el;
  }

  // ---------- training complete: Lab 1, your first coins, and the progression unlocked ----------
  function welcome(done) {
    const H = U.H, L = LFLabs.byN(1);
    if (document.getElementById('tdone')) return;
    const el = U.el(`<div class="ov in" id="tdone" role="dialog" aria-modal="true" aria-labelledby="tdH" style="${U.labVars(L)}">
      <div class="grid"></div>
      <div class="wrap">
        <div class="mid">
          <span class="tk">TRAINING COMPLETE</span>
          <h1 id="tdH">You're a researcher!</h1>
          <div class="gl">
            <div>${U.ic('coin')}<span><b>+${LF_CONFIG.coins.tutorial} coins</b>Spend them on upgrades and in the shop</span></div>
            <div><span style="color:${L.tint}">${U.ic('lab')}</span><span><b>Lab 1 unlocked</b>${U.esc(L.name)}</span></div>
            <div><span style="color:#8ff3ff">${U.ic('rp')}</span><span><b>Research Points: 0</b>Win ranked battles to climb to Lab 2 at ${LFLabs.byN(2).min} RP</span></div>
            <div><span style="color:#ffd56a">${U.ic('gift')}</span><span><b>Rewards and Shop unlocked</b>Claim milestones on the Research Road</span></div>
          </div>
        </div>
        <div class="foot"><button class="pbtn orange" type="button" data-act="go">ENTER THE LAB</button></div>
      </div></div>`);
    document.body.appendChild(el);
    H.sfx('promo'); setTimeout(() => U.confetti(), U.reduce() ? 0 : 300);
    el.querySelector('[data-act="go"]').addEventListener('click', () => {
      H.unlock();
      el.classList.add('out'); setTimeout(() => el.remove(), 300);
      U.refresh(); H.navUI();
      if (done) done();
    });
  }
  return {show, skip, close, promo, welcome, get open() { return !!cur; }};
})());
