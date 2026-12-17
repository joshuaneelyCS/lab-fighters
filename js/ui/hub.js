// The Battle page once training is done, laid out like a game's home: three resource tubes along the top (your level
// and RP, your credits, your Platinum Credits with a + into the Shop; credits open it too), your robot in the middle, and a FIGHT button
// on the floor between its feet and the bar. (Your lab is changed from the Sandbox: its Edit Lab button, js/ui/customize.js.)
// Under the tubes, at the top left, is your name, and next to it your Chemical X by its barrel (#homeName: a tap on the name opens your
// profile, on the barrel your lab clearances, as the flask does). While a barrel pours what you won into the flask, it counts up with it (js/ui/pour.js). It is in a layer of its own, over the Bad Pass's arm.
// Beside it, under the Bad Pass, a clamp on the wall holds your flask of Chemical X, as full as you are far toward your next lab clearance, the next reward marked on it (js/ui/ranktube.js).
// The tubes are a bar of their own (#resbar) that stays pinned at the top over Home, the Lab and the Shop; the level tube opens
// your profile. The flask opens your clearances and their rewards (js/ui/exhibits.js) and counts those waiting; the present on the
// floor (js/ui/gift.js) opens the daily gifts. Your robot opens nothing. Practice and
// Duel a friend are on the Social tab (js/ui/social.js). Few words: pictures and numbers say it.
// All through training it is the same Home with less on it: the robot, and FIGHT with the training's six sections over it (js/ui/guide.js).
LFUI.add('hub', (() => {
  const U = LFUI;
  let el = null, tag = null, was = '', named = '', held = null;       // held: the Chemical X it says, while that is still being poured
  function init() {
    el = U.$('hub'); tag = U.$('homeName');
    const act = e => {
      const b = e.target.closest('[data-act]'); if (!b) return;
      const a = b.dataset.act;
      U.H.unlock(); if (a === 'battle') U.H.rumble(120); else U.H.buzz(8);   // FIGHT: a little buzz (and its own sound, GOSND)
      if (a === 'profile') LFUI.profile.open();
      else if (a === 'clearances') LFUI.exhibits.open();
      else if (a === 'shop') { U.H.page('shop'); requestAnimationFrame(() => U.shop.focus(b.dataset.to)); }   // a currency's tube: straight to where it's sold
      else if (a === 'battle' && !LFProgress.tutorialDone()) LFUI.guide.fight();   // training: the same tube, and into the lesson you're at
      else if (a === 'battle') LFUI.match.start({quiet: true, cine: true});   // the glass tube drops over your robot and shoots it down through the floor (js/ui/launch.js)
    };
    el.addEventListener('click', act); U.$('resbar').addEventListener('click', act); tag.addEventListener('click', act);
    new ResizeObserver(fit).observe(tag); if (document.fonts) { document.fonts.ready.then(fit); document.fonts.addEventListener('loadingdone', fit); }
  }
  function bar() {                    // the resource tubes, pinned over Home, the Lab and the Shop while the pages slide under them (index.html's navUI shows and hides them)
    const rb = U.$('resbar'); if (!rb) return;
    const L = LFProgress.level(), xp = L.max ? 'MAX' : `${U.fmt(L.into)}/${U.fmt(L.span)}`;   // inside the level tube; past 7 characters the bar alone says it
    const html = `
        <div class="hub-res">
          <button class="tube lv pfbtn" type="button" data-act="profile" aria-label="Your profile, level ${L.level}">
            <span class="lvorb" data-lv aria-hidden="true">${L.level}</span>
            <span class="tube-in">${LFUI.level.bar('tb', L)}${xp.length <= 7 ? `<b>${xp}</b>` : ''}</span>
          </button>
          <button class="tube cr" type="button" data-act="shop" data-to="credits" data-coin aria-label="Credits: ${U.fmt(LFProgress.coins())}. Open the Shop">${U.ic('coin')}${U.crGlint}<b data-short="6">${U.short(LFProgress.coins(), 6)}</b></button>
          <button class="tube bk" type="button" data-act="shop" data-to="bucks" data-bucks aria-label="${LF_CONFIG.premium}: ${U.fmt(LFProgress.bucks())}. Open the Shop">${U.ic('bucks')}${U.crGlint}<b data-short="5">${U.short(LFProgress.bucks(), 5)}</b><span class="tube-plus" aria-hidden="true">${U.ic('plus')}</span></button>
        </div>`;
    if (html !== was) rb.innerHTML = was = html;      // (drawn again only when it says something new)
    U.chips();                         // a balance still flying in shows what it was until it lands
  }
  function name() {                   // your name and your Chemical X
    const n = U.H.name || 'Researcher', x = U.fmt(held == null ? LFProgress.pro.rp : held), html = `
        <button class="nm-n" type="button" data-act="profile" aria-label="${U.esc(n)}. Your profile"><span>${U.esc(n)}</span></button>
        <button class="nm-x" type="button" data-act="clearances" aria-label="Chemical X: ${x}. Your lab clearances">${U.ic('chemx')}<b>${x}</b></button>`;
    if (html !== named) { tag.innerHTML = named = html; fit(); }
  }
  function fit() {                    // a long name is set smaller until the two fit on one line; never cut
    const b = tag && tag.querySelector('.nm-n'), s = b && b.firstElementChild; if (!b || !tag.clientWidth) return;
    b.style.fontSize = ''; const room = b.clientWidth - parseFloat(getComputedStyle(b).paddingLeft) - parseFloat(getComputedStyle(b).paddingRight), w = s.offsetWidth;
    if (w > room) b.style.fontSize = (Math.floor(parseFloat(getComputedStyle(b).fontSize) * room / w * 10) / 10) + 'px';
  }
  function render() {
    if (!el) return;
    const tr = !LFProgress.tutorialDone(), lab = LFLabs.progress(LFProgress.pro.rp).lab;
    const pg = U.$('pgHome'); pg.style.setProperty('--lt', lab.tint); pg.style.setProperty('--lg', lab.glow); pg.classList.toggle('tint', LF_CONFIG.home.tint && lab.n > 1);
    el.innerHTML = `
      <div class="hub-res-sp" aria-hidden="true"></div>
      <div class="hub-mid"></div>
      <div class="hub-bot">${tr ? LFUI.guide.bar() : ''}
        <button class="hbattle" type="button" data-act="battle" aria-label="Fight: find an opponent"><span>FIGHT</span></button>
      </div>`;
    bar(); name();
    if (tr) return;                  // (training: Dr. Sky has the say here, js/ui/guide.js)
    if (LFProgress.takeWelcome()) setTimeout(() => LFUI.results.welcome(), 60);
    else if (!(U.pour && U.pour.due) && !(U.passfill && U.passfill.on)) U.afterMatch(U.openLeft);      // (what you won is poured into the flask first, and into the Bad Pass: a new clearance is granted once it is in)
  }
  function count(v) {                 // what it says: so much of it so far (js/ui/pour.js), or what you have (null)
    if (v === held) return; const up = v != null && held != null && v > held; held = v; name(); if (!up || U.reduce()) return;
    const i = tag.querySelector('.nm-x .ico'); if (i && !i.getAnimations().length) i.animate([{transform: 'none'}, {transform: 'scale(1.22) rotate(-7deg)', offset: .35}, {transform: 'none'}], {duration: 190, easing: 'ease-out'});
  }
  return {init, render, bar, count, refresh() { if (el && !el.hidden) render(); else bar(); }};
})());
