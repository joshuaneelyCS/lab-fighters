// After a ranked match: the victory / defeat scene (js/present.js, LFPresent.result) stages it: you on the top stage, whoever won, your
// opponent on the bottom one, the winner celebrating, the loser acting out their defeat (a draw: both applauding). Beside your robot, under
// your name, is what the match gave you, one thing after another: the credits, the Chemical X (counting up), and a specimen case
// if that Chemical X reached one. The credits only count up: none fall here (the owner, 2026-12-17: after every match it got
// repetitive). Nothing else is said here either: what else it unlocked waits on Home. Two buttons, the owner's art: FIGHT AGAIN goes Home and straight into the next search, OKAY goes Home, where a barrel pours the Chemical X into your flask (js/ui/pour.js). Everything
// was already saved when the match was settled; this only shows it, so a tap skips to the end with every reward shown. Also a new lab
// clearance ("Clearance granted") and the end of training.
LFUI.add('results', (() => {
  const U = LFUI;
  let cur = null, fed = null;          // the results on screen: {el, sc (the scene), counters, done, rec}; the last match given to the flask
  const PIC = {co: 'media/present/credits.webp', rp: 'media/present/chem-x.webp', again: 'media/present/again.webp', okay: 'media/present/okay.webp'};   // (chem-x: the owner's barrel, tools/chemx)
  const TIERS = Object.keys(LF_CONFIG.cases), stepOf = id => LFMilestones.byId(id).reward;
  const casesOf = rec => rec.reached.map(id => stepOf(id).case).filter(Boolean);
  // the players as the scene shows them (the same as on the versus screen: js/ui/match.js), o: changes for a preview
  function players(rec, o = {}) {
    const opp = rec.opp || {name: 'Opponent', icon: ''}, pl = U.match.players(opp);
    const mine = Object.assign(pl.you, {you: true, win: rec.result === 'win'}, o.you || {});
    const theirs = Object.assign(pl.foe, {name: opp.name || 'Opponent', win: rec.result === 'loss'}, o.foe || {});
    return {mine, theirs};
  }
  // The cards you used and the XP each of them earned (rec.xp: index.html gainUse), plain to read (the owner, 2026-12-28: "a clear thing about how much XP was gained"): how much,
  // and its bar filling up from where it was, with what it has and needs; green once it can go up a level. Over them, whose beating made it more (rec.beat)
  function used(rec) {
    const H = U.H, L = Object.entries(rec.xp || {}).filter(([k, n]) => H.CARDS[k] && n > 0).sort((a, b) => b[1] - a[1]); if (!L.length) return '';
    const B = rec.beat && rec.beat.up > 0 ? `<p class="px-beat">Beat Lv ${rec.beat.level}<b>+${rec.beat.up}% XP</b></p>` : '';
    return `<div class="px-xp">${B}<div class="px-cards">${L.map(([k, n], i) => { const need = H.upCost(k), have = H.upHave(k), up = H.canUp(k), at = v => (need ? Math.max(0, Math.min(1, v / need)) : 1).toFixed(3);
      return `<span style="--i:${i};--a:${at(have - n)};--b:${at(have)}"${up ? ' class="up"' : ''} role="img" aria-label="${U.esc(H.nameAt(k, H.ob.lvl[k]))}, level ${H.ob.lvl[k]}: ${n} XP${need ? `, ${have} of ${need}` : ''}${up ? ', ready for its next level' : ''}"><i>${H.hexCard(k, 'own')}</i><b>+${U.fmt(n)}<em>XP</em></b><u><s>${up ? 'Level up' : need ? `${U.fmt(have)}/${U.fmt(need)}` : 'Max'}</s></u></span>`; }).join('')}</div></div>`;
  }
  // o (developer tools): {you, foe} changes to each player (victory, defeat, card...), preview: nothing about the save shown
  function show(rec, o = {}) {
    if (cur) close(true); if (!o.preview && !rec.duel && rec.id !== fed && U.pour) { fed = rec.id; U.pour.add(rec); }
    const H = U.H, d = rec.rp.delta, coins = rec.coins.earned + rec.coins.promo, cases = casesOf(rec), top = cases.slice().sort((a, b) => TIERS.indexOf(b) - TIERS.indexOf(a))[0];
    const {mine, theirs} = players(rec, o), g = (cls, label, pic, num) => `<span class="g ${cls}" aria-label="${label}"><span class="pic">${pic}</span>${num}</span>`;
    const D = rec.duel, won = n => `<span class="px-tally">${n} ${n === 1 ? 'win' : 'wins'}</span>`;   // D: a round with a friend (index.html: DU): nothing is won by it, and after the first the rounds are counted
    if (D) { if (D.you + D.foe > 1) { mine.body = won(D.you); theirs.body = won(D.foe); } }
    else mine.body = `<span class="px-gain">${g('co', 'Credits', `<img src="${PIC.co}" alt="">`, '<b data-n="co">0</b>')}${g('rp' + (d < 0 ? ' down' : ''), 'Chemical X', `<img src="${PIC.rp}" alt="">`, '<b data-n="rp">0</b>')}${top ? g('ch', 'Specimen case', U.caseImg(top), `<b>\u00d7${cases.length}</b>`) : ''}</span>`;
    const btn = (act, pic, label) => `<button class="px-btn" type="button" data-act="${act}" aria-label="${label}"><img src="${pic}" alt="" draggable="false"></button>`;
    const sc = LFPresent.result({result: rec.result, top: mine, bot: theirs,
      low: `<div class="low">
        ${D ? '' : used(rec)}
        ${D ? '<p class="note" role="status" hidden></p>' : ''}${rec.abandoned ? '<p class="note">You left the match, so it counted as a defeat.</p>' : ''}
        <div class="btns">${btn('again', PIC.again, 'Fight again')}${btn('home', PIC.okay, 'Okay')}</div>
      </div>`});
    const el = sc.el;
    document.body.appendChild(el);
    U.cover(el, 300);                  // (once it has faded in)
    const C = {el, sc, counters: [], done: false, rec};
    cur = C; if (D) { C.done = true; return duel(C, D); }
    // the rewards, one after another on the scene's clock; q: skipped (or reduced motion), so straight to the end
    const rA = 1.15, rpEl = el.querySelector('[data-n="rp"]'), coEl = el.querySelector('[data-n="co"]');
    const fmtRp = v => (v > 0 ? '+' : v < 0 ? '\u2212' : '') + U.fmt(Math.abs(v));
    // each counting number in a box of its final size (.boxed): one that grows as it counts lays the whole scene out again
    const box = (e, txt) => { const was = e.textContent; U.setText(e, txt); e.style.cssText = ''; e.classList.remove('boxed'); const w = e.offsetWidth, h = e.offsetHeight; U.setText(e, was); if (w) { e.style.cssText = `width:${w + 2}px;height:${h}px`; e.classList.add('boxed'); } };
    const boxes = () => { box(rpEl, fmtRp(d)); box(coEl, U.fmt(coins)); };
    const pop = (sel, i, q) => { const e = el.querySelector(sel); e.classList.add('on'); if (!q) LFPresent.cue('reward', {i}); return e; };
    const ding = e => { e.classList.remove('ding'); void e.offsetWidth; e.classList.add('ding'); };
    sc.at(rA, q => {
      const e = pop('.g.co', 0, q);
      if (q) { U.setText(coEl, U.fmt(coins)); return; }
      C.counters.push(U.count(coEl, 0, coins, 700, {done: () => ding(e)}));
    });
    sc.at(rA + 0.35, q => {
      const e = pop('.g.rp', 1, q);
      if (q) { U.setText(rpEl, fmtRp(d)); return; }
      C.counters.push(U.count(rpEl, 0, d, 800, {fmt: fmtRp, tick: v => LFPresent.cue('count', {k: Math.abs(v / (d || 1))}), done: () => ding(e)}));
    });
    if (top) sc.at(rA + 0.95, q => { pop('.g.ch', 2, q); });
    sc.at(rA + 1.1, () => { const e = el.querySelector('.px-xp'); if (e) e.classList.add('on'); });   // what each card learnt from it
    sc.at(rA + 1.5 + (top ? 0.35 : 0), () => { C.done = true; });
    sc.start({noRobots: !!rec.abandoned});
    boxes();
    el.addEventListener('pointerdown', e => { if (!e.target.closest('button')) skip(); });
    el.querySelector('[data-act="home"]').addEventListener('click', () => { H.unlock(); leave(() => H.goHome(), true); });
    // FIGHT AGAIN: Home, and the search there at once. New cards come first: then it only goes Home, to them
    el.querySelector('[data-act="again"]').addEventListener('click', () => { H.unlock(); H.rumble(120); const fresh = rec.cards && rec.cards.length; leave(() => { if (!fresh && U.pour) U.pour.hold(5000); H.goHome(); if (!fresh) refight(); }, fresh); });
    el.classList.add('px-tap'); el.addEventListener('keydown', () => el.classList.remove('px-tap'));   // (no ring round OKAY till a key is used: Safari shows it otherwise)
    try { el.querySelector('[data-act="home"]').focus({preventScroll: true, focusVisible: false}); } catch (err) {}
    return el;
  }
  // a round with a friend: the same scene with nothing won. FIGHT AGAIN asks them for another (its versus comes once they have asked too), OKAY leaves
  function duel(C, D) {
    const H = U.H, {el, sc} = C;
    sc.start(); C.D = D; duelUI();
    el.addEventListener('pointerdown', e => { if (!e.target.closest('button')) sc.skip(); });
    el.querySelector('[data-act="home"]').addEventListener('click', () => { H.unlock(); D.leave(); });
    el.querySelector('[data-act="again"]').addEventListener('click', () => { H.unlock(); H.buzz(25); D.again(); });
    el.classList.add('px-tap'); el.addEventListener('keydown', () => el.classList.remove('px-tap'));
    return el;
  }
  function duelUI() {                  // who is waiting for whom, or that they have gone
    const C = cur, D = C && C.D; if (!D) return;
    const s = D.state(), n = C.el.querySelector('.low .note'), b = C.el.querySelector('[data-act="again"]');
    if (n.textContent !== (s.text || '')) { n.textContent = s.text || ''; n.hidden = !s.text; }
    if (b.disabled !== !!s.off) b.disabled = !!s.off;
  }
  // FIGHT as soon as Home stands there ready (its button in place, nothing over it); not if something else has come up by then
  function refight() {
    const H = U.H, t0 = performance.now(), hold = ms => U.pour && U.pour.hold(ms);
    const go = () => {
      if (H.scr !== 'home' || cur) return hold(0);
      const b = document.querySelector('#hub .hbattle');
      if (b && b.offsetParent && !U.busy()) { U.match.start({quiet: true, cine: true, again: true}); hold(0); }   // (straight to the search: the tube is there already, no drop and no shot: the owner, 2026-12-22)
      else if (performance.now() - t0 < 4000) setTimeout(go, 60); else hold(0);
    };
    requestAnimationFrame(() => requestAnimationFrame(go));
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
    film = Cn.play({id, who: {name: W.name, tester: W.tester, skin: W.skin, tint: W.tint, card: L.card}, onDone: on});
    if (!film) on();
    return film ? film.el : (cur && cur.el);
  }
  // a training battle won: the Showoff, everyone's own film, with YOU WIN where the name goes, and then on to what comes next (the win card)
  function cheer(done) {
    const Cn = window.LFCine, p = LFProgress.pro || {}, L = window.LFPresent ? LFPresent.loadout({side: 'you', you: true}) : {};
    if (film) { film.stop(); film = null; }
    let went = false;
    const on = () => { if (went) return; went = true; film = null; done(); };
    if (!Cn || !Cn.can() || ((window.LF_CONFIG && LF_CONFIG.cine) || {}).on === false) return on();
    film = Cn.play({id: 'showoff', word: 'YOU WIN', who: {name: '', skin: p.skin, card: L.card}, onDone: on});
    if (!film) on();
  }
  function skip() {                    // to the end at once: every reward shown, the counting finished (the robots go on)
    const C = cur; if (!C || C.done) return;
    for (const c of C.counters) try { c.finish(); } catch (err) {}
    C.sc.skip();
    C.done = true;
  }
  function close(now) {
    const C = cur; if (!C) return;
    cur = null;
    for (const c of C.counters) try { c.finish(); } catch (err) {}
    C.sc.stop(); U.uncover(C.el);
    const off = () => { C.el.remove(); U.drop(C.el); };
    if (now) off(); else { C.el.classList.add('out'); setTimeout(off, 300); }
  }
  function leave(next, home) {         // off the results: any lab promotion's celebration first, then on. home: Home it is, and there what you won is poured into the flask before a clearance is granted (js/ui/hub.js)
    skip(); close(true);
    if (home && U.pour && U.pour.due) next(); else U.afterMatch(next);
  }

  // ---------- Clearance granted: a new lab clearance, and the cards it opened for you (none: you had them already, or it has none yet) ----------
  // o.won: not a clearance, but constructs won on the way through yours, on the same screen: them alone, large
  const won = (cards, done) => promo(LFProgress.pro.labMax, done, {won: cards});
  function promo(n, done, o = {}) {
    const H = U.H, L = LFLabs.byN(n), cards = o.won ? o.won : U.secret(L) ? [] : L.cards.filter(k => H.CRAFT.includes(k) && (o.preview || L.n > 1 && H.stOf(k) === 'own'));
    const el = U.el(`<div class="ov in${LF_CONFIG.home.tint ? ' tint' : ''}${o.won ? ' won' : ''}" id="promo" role="dialog" aria-modal="true" aria-labelledby="prNo" style="${U.labVars(L)}">
      <div class="grid"></div>
      <div class="door l"></div><div class="door r"></div><div class="stamp" aria-hidden="true">${o.won ? 'NEW CONSTRUCT' : 'CLEARANCE GRANTED'}</div><div class="scanl"></div>
      <div class="wrap">
        <div class="plab">
          ${o.won ? '<span class="cl" id="prNo">NEW CONSTRUCT</span>' : `<span class="cl">LAB CLEARANCE</span>
          <span class="no" id="prNo" aria-label="Lab clearance ${n}">${n}</span>
          <span class="nm">${U.esc(L.name)}</span>`}
          ${U.secret(L) ? `<div class="cds"><span class="cd">${U.secretCard}</span></div>` : cards.length ? `<div class="cds">${cards.map(k => `<span class="cd">${H.cardIcon(k)}<b>${U.esc(H.CARDS[k].name)}</b></span>`).join('')}</div>` : `<span class="art"><img src="${H.homePic()}" alt=""></span>`}
          ${o.won ? '' : `<span class="gets"><span>${U.ic('coin')}+${U.fmt((LFProgress.pro.claimed['lab' + n] || {}).coins || LFProgress.pays(LF_CONFIG.coins.promotion))} credits</span>${o.preview ? '<span>Preview only: nothing was changed</span>' : ''}</span>`}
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
      const got = [...el.querySelectorAll('.cds .hx')].map((e, i) => ({kind: 'card', k: cards[i], n: 1, at: e.getBoundingClientRect()}));
      U.uncover(el); el.classList.add('out'); setTimeout(() => el.remove(), 300);
      U.refresh(); if (!o.preview) U.haul.send(got);      // (into the Laboratory, where you are about to be: js/ui/haul.js)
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
          <h1 id="tdH">${U.esc(H.name || 'Researcher')}</h1>
          ${U.guide.bar(3)}
          <div class="td-sky" aria-hidden="true"><img src="media/guide/arms.webp?v=1" alt="" draggable="false"></div>
          <p class="td-say"><b class="gd-tag">Dr. Sky</b>You’ve got everything you need. Now go make some bad chemistry!</p>
          <div class="gl">
            <div>${U.ic('coin')}<b>+${LF_CONFIG.coins.tutorial}</b></div>
            <div><i style="background-image:url(media/gift/present.webp?v=2)"></i><b>Rewards</b></div>
            <div><svg aria-hidden="true"><use href="#n-sandbox"/></svg><b>Sandbox</b></div>
            <div><svg aria-hidden="true"><use href="#n-shop"/></svg><b>Shop</b></div>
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
  return {show, after, cheer, skip, close, duelUI, promo, won, welcome, get open() { return !!cur; }, get scene() { return cur && cur.sc; }, get film() { return film; }};
})());
