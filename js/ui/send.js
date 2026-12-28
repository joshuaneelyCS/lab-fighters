// Gifts (js/core/gifts.js says what one holds and how it gets into a save).
//   Sending, on the owner's phone only (the server says which phone may: LFOnline.social.giver): Send on a friend's card on the Social
//   tab opens a sheet of everything that can be given, each a picture. A tap picks it, or takes its amount up a step; past the last
//   step it is back to none. Send, and it waits on the server until they next open the game.
//   Receiving: a gift waits until the player is on a menu with nothing over it, then comes up as one panel: who it is from and what
//   it is. Collect: Credits and Platinum Credits fly to the bar, cases open, and the server is told it's in (once the account has it).
LFUI.add('send', (() => {
  const U = LFUI, S = () => window.LFOnline && LFOnline.social, G = () => LFGifts;
  const STEP = {coins: [500, 1000, 5000, 10000, 50000], bucks: [100, 500, 1000, 5000], cards: [1, 5, 20], cases: [1, 3, 5]};
  let queue = [], showing = null, timer = 0, sending = null;   // gifts waiting to be shown; the one up; your gift on its way {code, name}

  function init() {
    const s = S(); if (!s) return;
    s.onGift(m => {
      if (!G().isId(m.id) || queue.some(q => q.id === m.id) || showing && showing.id === m.id) return;
      if (G().had(m.id)) return confirm(m.id);   // (in already: the server only needs to hear it)
      if (G().newer(m.g)) return;   // (something newer than this copy of the game: the server keeps it, and it comes whole once the game has updated)
      if (G().empty(m.g)) return s.took(m.id);    // (nothing in it at all)
      queue.push({id: m.id, from: m.from && typeof m.from === 'object' ? m.from : {}, g: m.g}); look();
    });
    s.onGave(m => {
      const w = sending; if (!w || w.code !== m.to) return;
      clearTimeout(w.timer); sending = null; if (m.t === 'gave' && w.tester) LFTester.given(w.code, w.tester);
      if (m.t === 'gave') { U.H.sfx('claim'); U.H.toast(`Sent to ${w.name}`); } else { U.H.sfx('deny'); U.H.toast('Not sent'); }
    });
  }

  // ---------- receiving ----------
  const agreed = () => { const A = window.LFAccount; return !A || !A.can || ['saved', 'offline'].includes(A.info.state); };   // (a newer game may be on its way from another phone)
  const calm = () => LFProgress.tutorialDone() && agreed() && ['home', 'shop', 'pass', 'social', 'build'].includes(U.H.scr) && !document.hidden && !U.$('shell').hidden && !U.busy() && !U.H.busy()
    && !(window.LFIntro && LFIntro.on) && !document.querySelector('#boot,#mm,#giftBox,#dpWrap:not([hidden])') && !(U.exhibits && U.exhibits.on) && !(U.station && U.station.busy) && ![U.pour, U.passfill].some(f => f && (f.due || f.on));
  function look() {
    clearTimeout(timer); timer = 0;
    if (showing || !queue.length) return;
    if (!calm()) { timer = setTimeout(look, 700); return; }
    show(queue.shift());
  }
  // the server forgets a gift once the account has it too: a save that came back from the account without it would get it again
  function confirm(id) {
    const s = S(), A = window.LFAccount;
    if (!A || !A.can) return s && s.took(id);
    A.sync().then(() => { if (A.info.state === 'saved' && s) s.took(id); });
  }
  const img = (src, cls = '') => `<img class="${cls}" src="${src}" alt="" draggable="false" decoding="async">`;
  const PIC = {coins: 'media/shop/cr-m.webp?v=2', bucks: 'media/shop/pc-stack.webp?v=2', skin: id => `media/social/bot-${id}.webp?v=2`, kase: t => `media/shop/c-${t}.webp?v=2`, song: 'media/vinyl/record.webp?v=1'};
  const nameOf = {
    skin: id => (LF_CONFIG.skins.find(s => s.id === id) || {}).name || id,
    song: id => ((LF_CONFIG.songs || []).find(s => s.id === id) || {}).name || id,
    card: k => (U.H.CARDS[k] || {}).name || k,
    kase: t => LF_CONFIG.cases[t].name
  };
  // a picture and its amount
  const tile = (pic, n, label, cls = '') => `<span class="gf-t ${cls}" role="img" aria-label="${U.esc(label)}">${pic}${n ? `<b>${n}</b>` : ''}</span>`;
  function tiles(g) {
    const o = [];
    if (g.coins) o.push(tile(img(PIC.coins), U.fmt(g.coins), `${U.fmt(g.coins)} Credits`));
    if (g.bucks) o.push(tile(img(PIC.bucks), U.fmt(g.bucks), `${U.fmt(g.bucks)} ${LF_CONFIG.premium}`));
    if (g.pass) o.push(tile(U.ic('pass'), '', 'Bad Pass', 'pass'));
    if (g.tester) o.push(tile(`<span class="gf-ts">${LFTester.tag(g.tester)}</span>`, '', `Founding Tester ${g.tester}`, 'ts'));
    for (const id of g.skins || []) o.push(tile(img(PIC.skin(id), 'hd'), '', nameOf.skin(id), 'sk'));
    for (const id of g.songs || []) o.push(tile(img(PIC.song), '', nameOf.song(id), 'song'));
    for (const [t, n] of Object.entries(g.cases || {})) o.push(tile(img(PIC.kase(t)), '×' + n, `${n} ${nameOf.kase(t)}`));
    for (const [k, n] of Object.entries(g.cards || {})) o.push(tile(U.cdi(k, 'own'), '×' + n, `${n} ${nameOf.card(k)}`));
    return o.join('');
  }
  function show(q) {
    const got = G().apply(q.id, q.g); U.H.relab();   // (the Laboratory, if that's what you are looking at, has them at once)
    if (!got) { confirm(q.id); return look(); }   // (it came in meanwhile)
    showing = q; confirm(q.id);
    const g = G().clean(q.g), from = String(q.from.name || '').slice(0, 16) || 'Bad Chemistry';
    U.hold(got.coins, got.bucks); U.chips();     // your balance shows the old number until they land
    const sk = LF_CONFIG.skins.some(s => s.id === q.from.skin) ? q.from.skin : 'classic';
    const sh = U.sheet(`<div class="gf-from">${img(PIC.skin(sk))}${U.ic('gift', 'gi')}</div><h2>${U.esc(from)}</h2>
      <div class="gf-g got n${Math.min(4, (tiles(g).match(/class="gf-t/g) || []).length)}">${tiles(g)}</div>
      <div class="ka2 one"><button class="key g" type="button" data-v="ok">Collect</button></div>`, {mid: true, x: false, dismiss: false, cls: 'shsh dusk soc-sh gf-sh gf-in'});
    U.H.sfx('stage'); if (!navigator.userActivation || navigator.userActivation.hasBeenActive) U.H.buzz([15, 30, 15]);   // (a phone not yet touched since it opened may not buzz)
    const r = sh.el.querySelector('.gf-from').getBoundingClientRect();
    U.burst(r.left + r.width / 2, r.top + r.height / 2, {n: 40, v0: 120, v1: 480, g: 600, confetti: true, colors: ['#ffd56a', '#ff2a96', '#d6b8ff', '#ffffff', '#9dff2b']});
    sh.el.querySelector('[data-v="ok"]').addEventListener('click', () => {
      U.H.unlock(); U.H.buzz(10);
      const at = sh.el.querySelector('.gf-g').getBoundingClientRect(), from = {x: at.left + at.width / 2, y: at.top + at.height / 2}, R = e => e.getBoundingClientRect();
      const cards = [...sh.el.querySelectorAll('.gf-t .hx')].map((e, i) => { const [k, n] = Object.entries(g.cards || {})[i]; return {kind: 'card', k, n, at: R(e)}; }), looks = [...sh.el.querySelectorAll(':is(.gf-t.sk,.gf-t.song)')].map(e => ({kind: 'look', pic: U.haul.snap(e), at: R(e)})).filter(l => l.pic);
      sh.close(); U.haul.send([...cards, ...looks], () => collect(got, from));      // (each where it is kept: js/ui/haul.js)
    }, {once: true});
  }
  function collect(got, at) {
    let left = 0;
    const fin = () => { if (--left > 0) return; U.hold(0); U.chips(); U.refresh(); U.H.navUI(); showing = null; if (got.cases.length) U.openLeft(); setTimeout(look, 400); };
    for (const k of ['coins', 'bucks']) {
      const v = got[k], chip = v && document.querySelector(`#resbar [data-${k === 'bucks' ? 'bucks' : 'coin'}]`);
      if (!v) continue;
      left++;
      if (!chip || U.reduce()) { setTimeout(fin, 0); continue; }
      U.flyCoins(at, chip, v, {n: k === 'bucks' ? 6 : 10, bucks: k === 'bucks', base: (k === 'bucks' ? LFProgress.bucks() : LFProgress.coins()) - v, done: fin});
    }
    if (!left) { left = 1; fin(); }
  }

  // ---------- sending (the owner's phone) ----------
  const can = () => { const s = S(); return !!(s && s.giver); };
  function open(code, name) {
    if (!can()) return U.H.toast('Offline');
    const no = LFTester.numberFor(code), pick = {coins: 0, bucks: 0, pass: false, skins: [], cards: {}, cases: {}};
    const next = (list, n) => { const i = list.indexOf(n); return i < 0 ? list[0] : i + 1 < list.length ? list[i + 1] : 0; };
    const btn = (k, v, pic, label, cls = '') => `<button class="gf-t ${cls}" type="button" data-k="${k}" data-v="${v}" aria-label="${U.esc(label)}">${pic}<b></b></button>`;
    const all = [btn('coins', '', img(PIC.coins), 'Credits'), btn('bucks', '', img(PIC.bucks), LF_CONFIG.premium), btn('pass', '', U.ic('pass'), 'Bad Pass', 'pass')].concat(LFTester.ok(no) ? btn('tester', no, `<span class="gf-ts">${LFTester.tag(no)}</span>`, 'Founding Tester ' + no, 'ts') : [])
      .concat(G().cases().map(t => btn('cases', t, img(PIC.kase(t)), nameOf.kase(t))))
      .concat(G().skins().map(s => btn('skins', s.id, img(PIC.skin(s.id), 'hd'), s.name, 'sk')))
      .concat(G().songs().map(s => btn('songs', s.id, img(PIC.song), s.name, 'song')));   // (no constructs: since 2026-12-28 everyone has the four of their class, and copies of one do nothing. One sent before still arrives)
    const sh = U.sheet(`<h2>${U.esc(name)}</h2><div class="gf-g">${all.join('')}</div>
      <div class="ka2 one gf-go"><button class="key g" type="button" data-v="send" disabled>${U.ic('gift')}Send</button></div>`, {mid: true, cls: 'shsh dusk soc-sh gf-sh gf-out'});
    const go = sh.el.querySelector('[data-v="send"]');
    const draw = () => {
      for (const b of sh.el.querySelectorAll('.gf-t')) {
        const k = b.dataset.k, v = b.dataset.v;
        const n = k === 'coins' || k === 'bucks' ? pick[k] : k === 'pass' ? +pick.pass : k === 'tester' ? +!!pick.tester : k === 'skins' || k === 'songs' ? +(pick[k] || []).includes(v) : pick[k][v] || 0;
        b.classList.toggle('on', !!n);
        U.setText(b.querySelector('b'), !n || k === 'pass' || k === 'tester' || k === 'skins' || k === 'songs' ? '' : k === 'coins' || k === 'bucks' ? U.fmt(n) : '×' + n);
      }
      go.disabled = G().empty(pick);
    };
    sh.el.querySelector('.gf-g').addEventListener('click', e => {
      const b = e.target.closest('.gf-t'); if (!b) return;
      U.H.unlock(); U.H.buzz(6);
      const k = b.dataset.k, v = b.dataset.v;
      if (k === 'coins' || k === 'bucks') pick[k] = next(STEP[k], pick[k]);
      else if (k === 'pass') pick.pass = !pick.pass;
      else if (k === 'tester') pick.tester = pick.tester ? 0 : +v;
      else if (k === 'skins' || k === 'songs') { const l = pick[k] || (pick[k] = []); const i = l.indexOf(v); if (i < 0) l.push(v); else l.splice(i, 1); }
      else { const n = next(STEP[k], pick[k][v] || 0); if (n) pick[k][v] = n; else delete pick[k][v]; }
      draw();
    });
    go.addEventListener('click', () => {
      U.H.unlock(); U.H.buzz(10);
      const g = G().clean(pick); if (G().empty(g)) return;
      const s = S(); if (!can() || !s.give(code, G().wire(g))) return U.H.toast('Offline');
      if (sending) clearTimeout(sending.timer);
      sending = {code, name, tester: g.tester || 0, timer: setTimeout(() => { if (sending && sending.code === code) { sending = null; U.H.toast('Not sent'); } }, 8000)};
      sh.close();
    });
    draw();
  }
  return {init, open, can, calm, get queue() { return queue.slice(); }, get showing() { return showing; }, look};
})());
