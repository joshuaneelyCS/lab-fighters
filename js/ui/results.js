// After a ranked match: the victory / defeat scene (js/present.js, LFPresent.result) stages it: the winner's panel on top,
// zooming in on their victory move to a freeze-frame, the loser's below acting out their defeat (a draw: both applauding).
// Then what the match gave you counts up, one reward at a time (Chemical X, the credits, flying to your balance, then the same Chemical X into the Bad Pass),
// and anything it unlocked arrives over the Done button, which goes home. Everything was already saved when the match was
// settled; this only shows it, so a tap skips to the end with every reward shown. Also a new lab clearance ("Clearance
// granted") and the end of training.
LFUI.add('results', (() => {
  const U = LFUI;
  let cur = null;                      // the results on screen: {el, sc (the scene), counters, done, rec}
  const CROWN = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M2.5 7.5 7.4 11 12 3.5l4.6 7.5 4.9-3.5L20 18H4zM4 19.5h16V21H4z"/></svg>';
  // what the match unlocked, as rows over the Done button
  function unlocks(rec) {
    const out = [];
    for (const n of rec.promoted) out.push(`<div class="u">${U.ic('lab')}<span><b>Clearance ${n}</b>${U.esc(LFLabs.byN(n).name)} · +${LF_CONFIG.coins.promotion} credits</span></div>`);
    if (rec.cards && rec.cards.length) out.push(`<div class="u cds"><span class="ucs">${rec.cards.map(k => U.H.cardIcon(k)).join('')}</span><span><b>${rec.cards.length > 1 ? 'New cards' : 'New card'}</b></span></div>`);
    for (const n of rec.promoted) for (const sk of LFProgress.skinsAt(n)) out.push(`<div class="u"><span class="rwic skw" style="--sk:${sk.col}"></span><span><b>New colour: ${U.esc(sk.name)}</b>Pick it on your profile.</span></div>`);
    if (rec.pass && rec.pass.to > rec.pass.from) out.push(`<div class="u ps"><span class="rwic">${U.ic('pass')}</span><span><b>Bad Pass tier ${rec.pass.to}</b></span></div>`);
    for (const id of rec.reached) { const m = LFMilestones.byId(id), dd = LFMilestones.describe(m.reward); out.push(`<div class="u">${U.rwIcon(m.reward)}<span><b>${U.esc(dd.title)}</b>Tap your robot to claim it.</span></div>`); }
    return out;
  }
  // one player's details: the winner's ribbon, their name (nothing else), and in your own panel what you got
  const body = (w, gain) => `${w.win ? `<span class="wtag">${CROWN}WINNER</span>` : ''}${LFPresent.nameTag(w.name)}${gain || ''}`;
  // the players as the scene shows them (the same as on the versus screen: js/ui/match.js), o: changes for a preview
  function players(rec, o = {}) {
    const opp = rec.opp || {name: 'Opponent', icon: ''}, pl = U.match.players(opp);
    const mine = Object.assign(pl.you, {you: true, win: rec.result === 'win'}, o.you || {});
    const theirs = Object.assign(pl.foe, {name: opp.name || 'Opponent', win: rec.result === 'loss'}, o.foe || {});
    return {mine, theirs};
  }
  // o (developer tools): {you, foe} changes to each player (victory, defeat, card...), preview: nothing about the save shown
  function show(rec, o = {}) {
    if (cur) close(true);
    const H = U.H, res = rec.result, win = res === 'win', loss = res === 'loss', draw = !win && !loss;
    const d = rec.rp.delta, coins = rec.coins.earned + rec.coins.promo, unl = unlocks(rec), pp = rec.pass ? rec.pass.gained : 0, rU = pp ? 0.45 : 0;   // rU: what went into the Bad Pass comes in before the unlocks
    const {mine, theirs} = players(rec, o);
    const gain = `<span class="gain"><span class="g rp${d < 0 ? ' down' : ''}" aria-label="Chemical X">${U.ic('drop')}<span data-n="rp">0</span></span><span class="g co" aria-label="Credits">${U.ic('coin')}<span data-n="co">0</span></span>${pp ? `<span class="g pa" aria-label="Into the Bad Pass">${U.ic('pass')}<span>+${pp}</span></span>` : ''}</span>`;
    const [T, B] = loss ? [theirs, mine] : win ? [mine, theirs] : [theirs, mine];   // the winner on top; a draw keeps the versus order
    T.body = body(T, T === mine ? gain : ''); B.body = body(B, B === mine ? gain : '');
    const sc = LFPresent.result({result: res, top: T, bot: B,
      over: `<span class="bal">${U.coinChip('dark')}</span>`,
      low: `<div class="low">
        ${rec.abandoned ? '<p class="note">You left the match, so it counted as a defeat.</p>' : ''}
        <div class="unl"></div>
        <button class="pbtn orange" type="button" data-act="home">DONE</button>
      </div>`});
    const el = sc.el;
    document.body.appendChild(el);
    U.cover(el, 300);                  // (once it has faded in)
    const C = {el, sc, counters: [], done: false, rec, unl}; if (U.credits) U.credits.warm();
    cur = C;
    const chip = el.querySelector('.bal .cchip');
    U.hold(coins); U.chips();          // the balance shows what you had until the credits land
    U.setText(chip.querySelector('b'), U.fmt(rec.coins.after - coins));
    // the rewards, one after another on the scene's clock (after the winner's freeze-frame, if it comes early);
    // q: skipped (or reduced motion), so straight to the end
    const fz = sc.freezeAt + sc.freezeFor, rA = !draw && sc.freezeAt < 2.2 ? Math.max(1.15, fz + 0.08) : 1.15;
    const rpEl = el.querySelector('[data-n="rp"]'), coEl = el.querySelector('[data-n="co"]');
    const fmtRp = v => (v > 0 ? '+' : v < 0 ? '\u2212' : '') + U.fmt(Math.abs(v));
    // each counting number in a box of its final size (.boxed): one that grows as it counts lays the whole scene out again
    const box = (e, txt) => { const was = e.textContent; U.setText(e, txt); e.style.cssText = ''; e.classList.remove('boxed'); const w = e.offsetWidth, h = e.offsetHeight; U.setText(e, was); if (w) { e.style.cssText = `width:${w + 1}px;height:${h}px`; e.classList.add('boxed'); } };
    const boxes = () => { box(rpEl, fmtRp(d)); box(coEl, '+' + U.fmt(coins)); };
    const pop = (sel, i, q) => { const g = el.querySelector(sel); g.classList.add('on'); if (!q) LFPresent.cue('reward', {i}); return g; };
    const ding = g => { g.classList.remove('ding'); void g.offsetWidth; g.classList.add('ding'); };
    sc.at(rA, q => {
      const g = pop('.g.rp', 0, q);
      if (q) { U.setText(rpEl, fmtRp(d)); return; }
      C.counters.push(U.count(rpEl, 0, d, 800, {fmt: fmtRp, tick: v => LFPresent.cue('count', {k: Math.abs(v / (d || 1))}), done: () => ding(g)}));
    });
    // your credits: where they can fall, they do so last of all, once there is nothing else left to see, and then the number is there
    const rain = coins > 0 && !!U.credits && U.credits.likely(), tEnd = rA + 1.7 + rU + unl.length * 0.35; C.rain = rain;
    sc.at(rain ? tEnd + 0.15 : rA + 0.85, q => {
      if (rain && (!q || C.tap)) {
        C.counters.push(U.flyCoins({x: innerWidth / 2, y: innerHeight * 0.6}, chip, coins, {base: rec.coins.after - coins, done: () => { C.done = true; U.hold(0); U.chips(); if (cur !== C) return; U.setText(coEl, '+' + U.fmt(coins)); ding(pop('.g.co', 1)); }}));
        return;
      }
      const g = pop('.g.co', 1, q);
      if (q) { U.setText(coEl, '+' + U.fmt(coins)); U.hold(0); U.chips(); return; }
      C.counters.push(U.count(coEl, 0, coins, 700, {fmt: v => '+' + U.fmt(v), done: () => ding(g)}));
      const r = g.getBoundingClientRect();
      C.counters.push(U.flyCoins({x: r.left + r.width / 2, y: r.top + r.height / 2}, chip, coins, {n: Math.min(12, Math.max(4, Math.round(coins / 10))), base: rec.coins.after - coins, done: () => { U.hold(0); }}));
    });
    if (pp) sc.at(rA + 1.55, q => { pop('.g.pa', 2, q); });
    const unlEl = el.querySelector('.unl');
    unl.forEach((h, i) => sc.at(rA + 1.6 + rU + i * 0.35, q => {
      unlEl.insertAdjacentHTML('beforeend', h);
      if (q) return;
      H.sfx('claim'); const r = unlEl.lastElementChild.getBoundingClientRect(); U.burst(r.left + 30, r.top + r.height / 2, {n: 22});
      sc.redraw();
    }));
    if (win) sc.at(fz, q => { if (!q) U.confetti(); });   // confetti as the freeze-frame lets go
    sc.at(tEnd, () => { if (!rain) C.done = true; });
    sc.start({noRobots: !!rec.abandoned});
    boxes(); if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => { if (cur === C) boxes(); });   // (again in the game's own letters, if they came late)
    el.addEventListener('pointerdown', e => { if (!e.target.closest('button')) skip(true); });
    el.querySelector('[data-act="home"]').addEventListener('click', () => { H.unlock(); leave(() => H.goHome()); });
    try { el.querySelector('[data-act="home"]').focus({preventScroll: true}); } catch (err) {}
    return el;
  }
  // After a knockout or the clock running out: the winner's victory cinematic first (js/cine.js; yours, or theirs if they won),
  // then the results. Not after a draw or a match you left, nor where the robot can't be drawn (then straight to the results).
  let film = null;
  function after(rec, o = {}) {
    const Cn = window.LFCine, cf = (window.LF_CONFIG && LF_CONFIG.cine) || {}, win = rec.result === 'win', loss = rec.result === 'loss';
    if (film) { film.stop(); film = null; }
    if (!Cn || cf.on === false || !Cn.can() || rec.abandoned || (!win && !loss) || (loss && cf.onLoss === false)) return show(rec, o);
    const {mine, theirs} = players(rec, o), W = win ? mine : theirs, L = window.LFPresent ? LFPresent.loadout(Object.assign({side: win ? 'you' : 'foe'}, W)) : {card: W.card};
    const id = Cn.forWinner(win ? {you: true} : {name: W.name, vic: (rec.opp || {}).vic});
    let went = false;
    const on = () => { if (went) return; went = true; film = null; show(rec, o); };
    film = Cn.play({id, who: {name: W.name, skin: W.skin, tint: W.tint, card: L.card}, onDone: on});
    if (!film) on();
    return film ? film.el : (cur && cur.el);
  }
  function skip(tap) {                 // to the end at once: every reward shown, the counting finished (the robots go on). A tap brings your credits on: they still fall
    const C = cur; if (!C || C.done || C.tap) return;
    C.tap = tap === true && C.rain;
    for (const c of C.counters) try { c.finish(); } catch (err) {}
    C.sc.skip(); if (C.tap) return;
    U.hold(0); U.chips();
    C.done = true;
  }
  function close(now) {
    const C = cur; if (!C) return;
    cur = null;
    for (const c of C.counters) try { c.finish(); } catch (err) {}
    C.sc.stop(); U.uncover(C.el);
    U.hold(0); U.chips();
    const off = () => { C.el.remove(); U.drop(C.el); };
    if (now) off(); else { C.el.classList.add('out'); setTimeout(off, 300); }
  }
  function leave(next) {               // off the results: any lab promotion's celebration first, then on
    skip(); close(true);
    U.afterMatch(next);
  }

  // ---------- Clearance granted: a new lab clearance, and the cards it opened for you (none: you had them already, or it has none yet) ----------
  function promo(n, done, o = {}) {
    const H = U.H, L = LFLabs.byN(n), cards = L.cards.filter(k => o.preview || H.stOf(k) === 'bp');
    const el = U.el(`<div class="ov in${LF_CONFIG.home.tint ? ' tint' : ''}" id="promo" role="dialog" aria-modal="true" aria-labelledby="prNo" style="${U.labVars(L)}">
      <div class="grid"></div>
      <div class="door l"></div><div class="door r"></div><div class="stamp" aria-hidden="true">CLEARANCE GRANTED</div><div class="scanl"></div>
      <div class="wrap">
        <div class="plab">
          <span class="cl">LAB CLEARANCE</span>
          <span class="no" id="prNo" aria-label="Lab clearance ${n}">${n}</span>
          <span class="nm">${U.esc(L.name)}</span>
          ${cards.length ? `<div class="cds">${cards.map(k => `<span class="cd">${H.cardIcon(k)}<b>${U.esc(H.CARDS[k].name)}</b></span>`).join('')}</div>` : `<span class="art"><img src="${H.homePic()}" alt=""></span>`}
          <span class="gets"><span>${U.ic('coin')}+${LF_CONFIG.coins.promotion} credits</span>${o.preview ? '<span>Preview only: nothing was changed</span>' : ''}</span>
        </div>
        <div class="foot"><button class="pbtn orange" type="button" data-act="go" style="width:100%;min-height:58px;font-size:25px">${cards.length > 1 ? 'GET YOUR CARDS' : cards.length ? 'GET YOUR CARD' : 'CONTINUE'}</button></div>
      </div></div>`);
    document.body.appendChild(el); U.cover(el, 300);
    void el.offsetWidth; el.classList.add('open');
    H.sfx('scan'); H.buzz([30, 80, 30]);
    const ts = [setTimeout(() => H.sfx('versus'), 160), setTimeout(() => { H.sfx('promo'); U.confetti(); }, U.reduce() ? 0 : 1700)];
    let fast = false, gone = false;
    el.addEventListener('pointerdown', e => { if (!e.target.closest('button') && !fast) { fast = true; el.classList.add('fast'); } });
    el.querySelector('[data-act="go"]').addEventListener('click', () => {
      if (gone) return; gone = true; H.unlock();
      for (const t of ts) clearTimeout(t);
      U.uncover(el); el.classList.add('out'); setTimeout(() => el.remove(), 300);
      U.refresh();
      if (done) done();
      if (cards.length && !o.preview) setTimeout(() => { if (H.scr === 'home' && ![...document.querySelectorAll('#promo')].some(e => e !== el)) H.page('build'); }, U.reduce() ? 0 : 320);   // to the Lab, where their blueprints wait
    });
    return el;
  }

  // ---------- training complete: your first clearance, your first coins, and the progression unlocked ----------
  function welcome(done) {
    const H = U.H, L = LFLabs.byN(1);
    if (document.getElementById('tdone')) return;
    if (U.credits) U.credits.warm();
    // your first credits: they fall as you come into the lab
    const first = () => {
      const n = LF_CONFIG.coins.tutorial, chip = document.querySelector('#resbar [data-coin]'); if (!n || !chip || H.scr !== 'home' || !U.credits || !U.credits.likely() || LFProgress.coins() < n) return;
      U.hold(n); U.chips(); setTimeout(() => U.flyCoins({x: innerWidth / 2, y: innerHeight * 0.6}, chip, n, {base: LFProgress.coins() - n, done: () => { U.hold(0); U.chips(); }}), 260);
    };
    const el = U.el(`<div class="ov in" id="tdone" role="dialog" aria-modal="true" aria-labelledby="tdH" style="${U.labVars(L)}">
      <div class="grid"></div>
      <div class="wrap">
        <div class="mid">
          <span class="tk">TRAINING COMPLETE</span>
          <h1 id="tdH">You're a researcher!</h1>
          <div class="gl">
            <div>${U.ic('coin')}<span><b>+${LF_CONFIG.coins.tutorial} credits</b>Spend them on upgrades and in the shop</span></div>
            <div><span style="color:${L.tint}">${U.ic('lab')}</span><span><b>Lab clearance 1</b>${U.esc(L.name)}</span></div>
            <div>${U.ic('drop')}<span><b>Chemical X: 0</b>Win battles. ${LFLabs.byN(2).min} opens Clearance 2 and its cards</span></div>
            <div><span style="color:#ffd56a">${U.ic('gift')}</span><span><b>Rewards, Sandbox and Shop unlocked</b>Open the present for rewards</span></div>
          </div>
        </div>
        <div class="foot"><button class="pbtn orange" type="button" data-act="go">ENTER THE LAB</button></div>
      </div></div>`);
    document.body.appendChild(el);
    H.sfx('promo'); setTimeout(() => U.confetti(), U.reduce() ? 0 : 300);
    el.querySelector('[data-act="go"]').addEventListener('click', () => {
      H.unlock();
      el.classList.add('out'); setTimeout(() => el.remove(), 300);
      U.refresh(); H.navUI(); first();
      if (done) done();
    });
  }
  return {show, after, skip, close, promo, welcome, get open() { return !!cur; }, get scene() { return cur && cur.sc; }, get film() { return film; }};
})());
