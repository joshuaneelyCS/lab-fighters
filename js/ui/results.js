// After a ranked match, split like the versus screen: the winner's half on top, doing its victory move (yours is
// LFProgress.pro.cele; the robots are js/avatar.js), the other player's below, applauding; a draw has both applauding.
// Your half shows what the match gave you (Research Points and credits counting up, the credits flying to your balance)
// and anything it unlocked sits over the Done button, which goes home. Everything was already saved when the match was
// settled; this only shows it, so a tap skips the counting. Also the lab promotion ("Clearance granted") and the end of
// training.
LFUI.add('results', (() => {
  const U = LFUI;
  let cur = null;                      // the results on screen: {el, timers, counters, done}
  // ---------- the two robots, each in its own half (the same seam as the versus screen) ----------
  // {stop()}, or null without WebGL (the halves then show each player's icon, as the versus screen does)
  function cinema(el, rec) {
    const A = window.LFAvatar;
    if (!A || !A.ok || rec.abandoned) return null;
    const st = A.stage(el.querySelector('.res3d'));
    if (!st) return null;
    el.classList.add('three');
    const opp = rec.opp || {}, res = rec.result, draw = res === 'draw';
    const me = {tint: null, suit: A.suit(LFProgress.pro.skin), cele: A.has(LFProgress.pro.cele) ? LFProgress.pro.cele : 'flex', rim: [1, 0.55, 0.2]};
    const them = {tint: A.rgb(U.icon(opp.icon).c), suit: A.suit(opp.skin), cele: A.has(opp.cele) ? opp.cele : A.pick(), rim: [0.62, 0.42, 1]};
    const top = res === 'win' ? me : them, bot = res === 'win' ? them : me;
    const ease = A.EASE, clamp = v => v < 0 ? 0 : v > 1 ? 1 : v, lerp = (a, b, k) => a + (b - a) * k;
    const slide = t => 1 - ease.out(clamp(t / 0.5));   // as the halves' slide (resTop / resBot, 0.5 s)
    // each robot turned a little towards the middle of the screen; the wiggle keeps most of its own turn (its back to you)
    const fig = (who, move, t, t0, side) => ({pose: A.place(A.pose(move, t - t0), 0, 0, move === 'wiggle' ? -0.3 : side * 0.35),
      tint: who.tint, suit: who.suit, rim: who.rim, flash: Math.max(0, 1 - Math.abs(t - t0 - 0.1) / 0.12) * 0.6, shadow: false});
    const shot = (t, t0, side) => {     // one half's camera: far off, whipping in at t0, then settling on the whole robot
      const k = ease.snap(clamp((t - t0) / 0.34)), creep = clamp((t - t0 - 0.34) / 3);
      return A.orbit([0, 0, lerp(24, 16.8, k)], lerp(150, 64, k) * (1 - 0.04 * creep), side * lerp(0.7, 0.28, k), lerp(0.02, 0.1, k), 26, side * lerp(0.25, 0, k));
    };
    const foot = el.querySelector('.low');
    const pool = (col, k) => [{at: [0, 0], r: 15, col: [...col, 0.3 * k], ring: 0.5}];
    const gold = [1, 0.8, 0.38], cool = [0.45, 0.75, 0.9];
    const scene = t => {
      const a = slide(t) * 0.5, H = el.clientHeight || 1, low = Math.min(1, foot.getBoundingClientRect().top / H - 0.01);
      return {views: [
        {mask: [[0, -a], [1, -a], [1, 0.44 - a], [0, 0.5 - a]], rect: [0.28, 0.07 - a, 0.72, 0.39], cam: shot(t, 0.08, -1),
          floor: pool(draw ? cool : gold, 1), figs: [fig(top, draw ? 'clap' : top.cele, t, 0.06, -1)]},
        {mask: [[0, 0.56 + a], [1, 0.5 + a], [1, 1 + a], [0, 1 + a]], rect: [0, 0.57 + a, 0.64, Math.max(0.12, low - 0.57)], cam: shot(t, 0.3, 1),
          floor: pool(cool, draw ? 1 : 0.5), figs: [fig(bot, 'clap', t, 0.28, 1)]}
      ]};
    };
    const run = A.play(st, scene, {still: 1.6});
    if (window.ResizeObserver) new ResizeObserver(() => run.redraw()).observe(foot);   // a still frame follows the unlocks as they arrive
    return {stop() { run.stop(); }};
  }
  // one player's half: the winner's ribbon, their icon and name, and in your own half what you got
  function half(where, who, gain) {
    return `<div class="who ${where}">${who.win ? '<span class="wtag">WINNER</span>' : ''}<b>${U.picon(who.icon, 'sm')}<span>${U.esc(who.name)}</span>${who.ai ? '<span class="aitag dk">AI</span>' : ''}</b>${gain || ''}</div>
      <div class="fig ${where}">${U.picon(who.icon, 'lg')}</div>`;
  }
  function show(rec, o = {}) {
    if (cur) close(true);
    const H = U.H, res = rec.result, win = res === 'win', loss = res === 'loss';
    const head = win ? 'VICTORY' : loss ? 'DEFEAT' : 'DRAW', d = rec.rp.delta, coins = rec.coins.earned + rec.coins.promo;
    const unl = [];
    for (const n of rec.promoted) unl.push(`<div class="u">${U.ic('lab')}<span><b>Lab ${n} clearance</b>${U.esc(LFLabs.byN(n).name)} · +${LF_CONFIG.coins.promotion} credits</span></div>`);
    for (const n of rec.promoted) for (const sk of LFProgress.skinsAt(n)) unl.push(`<div class="u"><span class="rwic skw" style="--sk:${sk.col}"></span><span><b>New colour: ${U.esc(sk.name)}</b>Pick it on your profile.</span></div>`);
    for (const id of rec.reached) { const m = LFMilestones.byId(id), dd = LFMilestones.describe(m.reward); unl.push(`<div class="u">${U.rwIcon(m.reward)}<span><b>${U.esc(dd.title)}</b>Tap your robot to claim it.</span></div>`); }
    const opp = rec.opp || {name: 'Opponent', icon: ''}, p = LFProgress.pro;
    const mine = {name: H.name || 'Researcher', icon: p.icon, win}, theirs = {name: opp.name || 'Opponent', icon: opp.icon, ai: opp.ai, win: loss};
    const gain = `<span class="gain"><span class="g rp${d < 0 ? ' down' : ''}" aria-label="Research Points">${U.ic('rp')}<span data-n="rp">0</span></span><span class="g co" aria-label="Credits">${U.ic('coin')}<span data-n="co">0</span></span></span>`;
    const [T, B] = loss ? [theirs, mine] : win ? [mine, theirs] : [theirs, mine];   // the winner on top; a draw keeps the versus order
    const el = U.el(`<div class="ov in ${res}" id="res" role="dialog" aria-modal="true" aria-labelledby="resH">
      <div class="half top ${T === mine ? 'you' : 'foe'}"><div class="grid"></div></div><div class="half bot ${B === mine ? 'you' : 'foe'}"><div class="grid"></div></div>
      <canvas class="res3d" aria-hidden="true"></canvas>
      <span class="bal">${U.coinChip('dark')}</span>
      ${half('top', T, T === mine ? gain : '')}${half('bot', B, B === mine ? gain : '')}
      <h1 id="resH">${head}</h1>
      <div class="low">
        ${rec.abandoned ? '<p class="note">You left the match, so it counted as a defeat.</p>' : ''}
        <div class="unl"></div>
        <button class="pbtn orange" type="button" data-act="home">DONE</button>
      </div></div>`);
    document.body.appendChild(el);
    const timers = [], counters = [], C = {el, timers, counters, done: false, rec, cine: null};
    cur = C;
    const at = (ms, f) => timers.push(setTimeout(f, U.reduce() ? 0 : ms));
    const chip = el.querySelector('.bal .cchip');
    U.hold(coins); U.chips();          // the balance shows what you had until the coins land
    const coinB = chip.querySelector('b'); coinB.textContent = U.fmt(rec.coins.after - coins);
    if (win) { H.sfx('win'); at(650, () => U.confetti()); } else H.sfx(loss ? 'lose' : 'tick');
    C.cine = cinema(el, rec);          // the two robots (null without them: each half shows its player's icon)
    void el.offsetWidth; el.classList.add('go');
    at(900, () => counters.push(U.count(el.querySelector('[data-n="rp"]'), 0, d, 900, {sign: true, fmt: v => (v > 0 ? '+' : v < 0 ? '−' : '') + U.fmt(Math.abs(v)), tick: () => H.sfx('tick')})));
    at(1500, () => {
      counters.push(U.count(el.querySelector('[data-n="co"]'), 0, coins, 700, {fmt: v => '+' + U.fmt(v)}));
      const r = el.querySelector('.gain .co').getBoundingClientRect();
      counters.push(U.flyCoins({x: r.left + r.width / 2, y: r.top + r.height / 2}, chip, coins, {n: Math.min(12, Math.max(4, Math.round(coins / 10))), base: rec.coins.after - coins, done: () => { U.hold(0); }}));
    });
    const unlEl = el.querySelector('.unl');
    unl.forEach((h, i) => at(2300 + i * 350, () => { unlEl.insertAdjacentHTML('beforeend', h); H.sfx('claim'); const r = unlEl.lastElementChild.getBoundingClientRect(); U.burst(r.left + 30, r.top + r.height / 2, {n: 22}); }));
    at(2300 + unl.length * 350, () => { C.done = true; });
    el.addEventListener('pointerdown', e => { if (!e.target.closest('button')) skip(); });
    el.querySelector('[data-act="home"]').addEventListener('click', () => { H.unlock(); leave(() => H.goHome()); });
    try { el.querySelector('[data-act="home"]').focus({preventScroll: true}); } catch (err) {}
    return el;
  }
  function skip() {                    // the counting to its end at once
    const C = cur; if (!C || C.done) return;
    for (const t of C.timers) clearTimeout(t);
    C.timers.length = 0;
    const el = C.el, rec = C.rec, d = rec.rp.delta, coins = rec.coins.earned + rec.coins.promo;
    for (const c of C.counters) try { c.finish(); } catch (err) {}
    el.querySelector('[data-n="rp"]').textContent = (d > 0 ? '+' : d < 0 ? '−' : '') + U.fmt(Math.abs(d));
    el.querySelector('[data-n="co"]').textContent = '+' + U.fmt(coins);
    U.hold(0); U.chips();
    const unlEl = el.querySelector('.unl');
    if (!unlEl.children.length) {
      for (const n of rec.promoted) unlEl.insertAdjacentHTML('beforeend', `<div class="u">${U.ic('lab')}<span><b>Lab ${n} clearance</b>${U.esc(LFLabs.byN(n).name)} · +${LF_CONFIG.coins.promotion} credits</span></div>`);
      for (const id of rec.reached) { const m = LFMilestones.byId(id), dd = LFMilestones.describe(m.reward); unlEl.insertAdjacentHTML('beforeend', `<div class="u">${U.rwIcon(m.reward)}<span><b>${U.esc(dd.title)}</b>Tap your robot to claim it.</span></div>`); }
    }
    C.done = true;
  }
  function close(now) {
    const C = cur; if (!C) return;
    cur = null;
    for (const t of C.timers) clearTimeout(t);
    for (const c of C.counters) try { c.finish(); } catch (err) {}
    if (C.cine) C.cine.stop();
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
          <span class="gets"><span>${U.ic('coin')}+${LF_CONFIG.coins.promotion} credits</span><span>${U.ic('rp')}You can't drop below ${U.fmt(L.min)} RP now</span>${o.preview ? '<span>Preview only: nothing was changed</span>' : ''}</span>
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
            <div>${U.ic('coin')}<span><b>+${LF_CONFIG.coins.tutorial} credits</b>Spend them on upgrades and in the shop</span></div>
            <div><span style="color:${L.tint}">${U.ic('lab')}</span><span><b>Lab 1 unlocked</b>${U.esc(L.name)}</span></div>
            <div><span style="color:#8ff3ff">${U.ic('rp')}</span><span><b>Research Points: 0</b>Win ranked battles to climb to Lab 2 at ${LFLabs.byN(2).min} RP</span></div>
            <div><span style="color:#ffd56a">${U.ic('gift')}</span><span><b>Rewards, Sandbox and Shop unlocked</b>Tap your robot for rewards</span></div>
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
