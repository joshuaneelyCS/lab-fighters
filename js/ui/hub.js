// The Battle page once training is done, laid out like a game's home: three resource tubes along the top (your level
// and XP, your credits, your U-Bucks with a + into the Shop; credits open it too), your robot in the middle, and a FIGHT button
// on the floor between its feet and the bar, and My Lab (your lab, to customize: js/ui/customize.js) under the tubes on the left.
// Over your robot, on the ceiling's ring of light: your name and your level, in line with its platform (.hub-id; fit() sizes the name).
// The tubes are a bar of their own (#resbar) that stays pinned at the top over Home, the Lab and the Shop; the level tube opens
// your profile. Your rewards open from your robot (#botTap, which shows a gift over its head when some are waiting). Practice and
// Duel a friend are on the Social tab (js/ui/social.js). Few words: pictures and numbers say it.
LFUI.add('hub', (() => {
  const U = LFUI;
  let el = null, notice = null;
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
      else if (a === 'mylab') LFUI.customize.open();   // your lab, to make your own (js/ui/customize.js)
      else if (a === 'notice') { notice = null; render(); }
    };
    el.addEventListener('click', act); U.$('resbar').addEventListener('click', act);
    new ResizeObserver(fit).observe(el);                              // (also when Home first shows: until then there is nothing to measure)
    if (document.fonts) document.fonts.addEventListener('loadingdone', fit);
  }
  function bar() {                    // the resource tubes, pinned over Home, the Lab and the Shop while the pages slide under them (index.html's navUI shows and hides them)
    const rb = U.$('resbar'); if (!rb) return;
    const L = LFProgress.level(), xp = L.max ? 'MAX' : `${U.fmt(L.into)}/${U.fmt(L.span)}`;   // inside the level tube; past 7 characters the bar alone says it
    rb.innerHTML = `
        <div class="hub-res">
          <button class="tube lv pfbtn" type="button" data-act="profile" aria-label="Your profile, level ${L.level}">
            <span class="lvorb" data-lv aria-hidden="true">${L.level}</span>
            <span class="tube-in">${LFUI.level.bar('tb', L)}${xp.length <= 7 ? `<b>${xp}</b>` : ''}</span>
          </button>
          <button class="tube cr" type="button" data-act="shop" data-to="credits" data-coin aria-label="Credits: ${U.fmt(LFProgress.coins())}. Open the Shop">${U.ic('coin')}${U.crGlint}<b data-short="6">${U.short(LFProgress.coins(), 6)}</b></button>
          <button class="tube bk" type="button" data-act="shop" data-to="bucks" data-bucks aria-label="U-Bucks: ${U.fmt(LFProgress.bucks())}. Open the Shop">${U.ic('bucks')}<b data-short="5">${U.short(LFProgress.bucks(), 5)}</b><span class="tube-plus" aria-hidden="true">${U.ic('plus')}</span></button>
        </div>`;
    U.chips();                         // a balance still flying in shows what it was until it lands
  }
  // your name and level, centred over the platform wherever the painting puts it. The name is as big as fits beside My Lab, the same
  // either side of that middle, so a long one is smaller and never cut or moved over; its level is always the smaller of the two.
  // In a squat window (a browser's, on a small phone: never the app's) the Lab Assistant comes up beside it: it keeps clear of the
  // hologram, and goes when the robot's antenna needs its place
  const BIG = 28, WIDE = 220, GAP = 9;                               // the name's size, the widest it may be, and its least distance from My Lab (px)
  const HOLO = [612, 267, 332];                                     // the hologram's left and top and the antenna's tip, in the painting's px (js/ui/assistant.js)
  function fit() {
    const id = el && el.querySelector('.hub-id'), W = el ? el.clientWidth : 0; if (!id || !W) return;
    const g = typeof HOMEBOT !== 'undefined' && HOMEBOT.geo ? HOMEBOT.geo() : null, lab = el.querySelector('.hub-lab'), name = id.firstElementChild, lv = id.lastElementChild;
    const mid = g ? g.ox + g.feet[0] * g.s - el.offsetLeft : W / 2, top = id.offsetTop; let side = Math.min(mid - lab.offsetLeft - lab.offsetWidth, W - 14 - mid) - GAP, room = true;
    if (g) {
      const y = Math.max(g.oy + HOLO[1] * g.s, top - 8);             // (the assistant keeps that far below the tubes)
      if (y < top + name.offsetHeight) side = Math.min(side, g.ox + HOLO[0] * g.s - el.offsetLeft - mid - 6);
      room = y + (HOLO[2] - HOLO[1]) * g.s >= top + id.offsetHeight;
    }
    id.style.left = mid.toFixed(1) + 'px'; id.style.visibility = room ? '' : 'hidden'; name.style.fontSize = BIG + 'px'; lv.style.fontSize = '';
    const w = name.offsetWidth, size = BIG * Math.min(1, Math.min(WIDE, 2 * side) / w); if (size === BIG) return;
    name.style.fontSize = size.toFixed(2) + 'px'; if (size < 19) lv.style.fontSize = Math.max(10.5, size * 0.78).toFixed(2) + 'px';
  }
  function render() {
    if (!el) return;
    const lab = LFLabs.progress(LFProgress.pro.rp).lab;
    const n = LFProgress.takeNotice(); if (n) notice = n;
    const pg = U.$('pgHome'); pg.style.setProperty('--lt', lab.tint); pg.style.setProperty('--lg', lab.glow); pg.classList.toggle('tint', lab.n > 1);
    el.innerHTML = `
      <div class="hub-res-sp" aria-hidden="true"></div>
      <div class="hub-id"><b dir="auto">${U.esc(U.H.name || 'Researcher')}</b><span>Level <i data-lv>${LFProgress.level().level}</i></span></div>
      <div class="hub-mid">
        <button class="hub-lab" type="button" data-act="mylab" aria-label="Customize your lab"><svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="15" height="6" rx="2"/><path d="M18 6h2.5v5.5H11v3"/><rect x="9" y="14.5" width="4" height="7" rx="1.3"/></svg><span>My Lab</span></button>
        ${notice ? `<p id="hubNotice" data-act="notice" role="status">${U.esc(notice)}</p>` : ''}
      </div>
      <div class="hub-bot">
        <button class="hbattle" type="button" data-act="battle" aria-label="Fight: find a ranked opponent"><span>FIGHT</span></button>
      </div>`;
    fit(); bar();
    if (LFProgress.takeWelcome()) setTimeout(() => LFUI.results.welcome(), 60);
    else U.afterMatch(() => {});
  }
  return {init, render, bar, refresh() { if (el && !el.hidden) render(); else bar(); }};
})());
