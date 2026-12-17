// The Battle page once training is done, laid out like a game's home: three resource tubes along the top (your level
// and RP, your credits, your Platinum Credits with a + into the Shop; credits open it too), your robot in the middle, and a FIGHT button
// on the floor between its feet and the bar. (Your lab is changed from the Sandbox: its Edit Lab button, js/ui/customize.js.)
// Your name, level and progress hang over your robot on a projected plate of glass (js/ui/plate.js).
// Beside it, under the Bad Pass, a clamp on the wall holds your flask of Chemical X, as full as you are far toward your next lab clearance (js/ui/ranktube.js).
// The tubes are a bar of their own (#resbar) that stays pinned at the top over Home, the Lab and the Shop; the level tube opens
// your profile (on Home the name plate does, and the level tube is away). Your rewards open from the present on the floor (js/ui/gift.js, which counts those waiting) and from your robot (#botTap). Practice and
// Duel a friend are on the Social tab (js/ui/social.js). Few words: pictures and numbers say it.
LFUI.add('hub', (() => {
  const U = LFUI;
  let el = null, was = '';
  function init() {
    el = U.$('hub');
    const act = e => {
      const b = e.target.closest('[data-act]'); if (!b) return;
      const a = b.dataset.act;
      U.H.unlock(); if (a === 'battle') U.H.rumble(120); else U.H.buzz(8);   // FIGHT: a little buzz (and its own sound, GOSND)
      if (a === 'profile') LFUI.profile.open();
      else if (a === 'rewards') U.H.page('rewards');
      else if (a === 'shop') { U.H.page('shop'); requestAnimationFrame(() => U.shop.focus(b.dataset.to)); }   // a currency's tube: straight to where it's sold
      else if (a === 'battle') LFUI.match.start({quiet: true, cine: true});   // the glass tube drops over your robot and shoots it down through the floor (js/ui/launch.js)
    };
    el.addEventListener('click', act); U.$('resbar').addEventListener('click', act);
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
    if (html !== was) rb.innerHTML = was = html;      // (drawn again only when it says something new: its tubes slide between Home's places and the other pages')
    U.chips();                         // a balance still flying in shows what it was until it lands
  }
  function render() {
    if (!el) return;
    const lab = LFLabs.progress(LFProgress.pro.rp).lab;
    const pg = U.$('pgHome'); pg.style.setProperty('--lt', lab.tint); pg.style.setProperty('--lg', lab.glow); pg.classList.toggle('tint', LF_CONFIG.home.tint && lab.n > 1);
    el.innerHTML = `
      <div class="hub-res-sp" aria-hidden="true"></div>
      <div class="hub-mid"></div>
      <div class="hub-bot">
        <button class="hbattle" type="button" data-act="battle" aria-label="Fight: find an opponent"><span>FIGHT</span></button>
      </div>`;
    bar();
    if (LFProgress.takeWelcome()) setTimeout(() => LFUI.results.welcome(), 60);
    else U.afterMatch(() => {});
  }
  return {init, render, bar, refresh() { if (el && !el.hidden) render(); else bar(); }};
})());
