// The Battle page once training is done, laid out like a game's home: three resource tubes along the top (your level
// and XP, your credits, your U-Bucks with a + into the Shop; credits open it too), your robot in the middle, and a FIGHT button
// on the floor between its feet and the bar. (Your lab is changed from the Sandbox: its Edit Lab button, js/ui/customize.js.)
// Over your robot, on the ceiling's ring of light: your name and your level, in line with its platform (.hub-id; fit() sizes the name).
// Beside its face, under the Bad Pass: your rank, in its neon frame (.hub-rank, js/ui/rank.js).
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
  // your name and level, centred over the platform wherever the painting puts it, right under the tubes. The name is as big as fits
  // there between the Bad Pass's arm (LFUI.pass.side says how far over it comes) and the Lab Assistant's hologram, the same either side
  // of that middle: a long name is smaller, never cut or moved over, and its level is always the smaller of the two. In a window too
  // squat for both (a browser's, on a small phone: never the app's) it goes when the assistant's antenna needs its place. A notice has
  // the space first
  const BIG = 28, SMALL = 8, WIDE = 210, GAP = 7;                     // the name's size at most and at least, the widest it may be, and how far it keeps from what is beside it (px)
  const HOLO = [612, 267, 332];                                     // the hologram's left and top and the antenna's tip, in the painting's px (js/ui/assistant.js)
  function fit() {
    const id = el && el.querySelector('.hub-id'), W = el ? el.clientWidth : 0; if (!id || !W) return;
    const g = typeof HOMEBOT !== 'undefined' && HOMEBOT.geo ? HOMEBOT.geo() : null, name = id.firstElementChild, lv = id.lastElementChild, off = el.offsetLeft;
    const mid = g ? g.ox + g.feet[0] * g.s - off : W / 2, top = id.offsetTop, holo = g ? Math.max(g.oy + HOLO[1] * g.s, top - 4) : 1e4;   // (the assistant keeps that far below the tubes)
    const arm = y => U.pass && U.pass.side ? U.pass.side(y) - off : -1e4;
    const room = y => Math.min(WIDE / 2, mid - arm(y + 2) - GAP, y < holo ? 1e4 : g.ox + HOLO[0] * g.s - off - mid - GAP);   // either side of the middle, for letters that end at y
    name.style.fontSize = BIG + 'px'; const half = name.offsetWidth / 2 / BIG; let f = BIG;
    while (f > SMALL && half * f > room(top + 0.85 * f)) f -= 0.25;
    name.style.fontSize = f + 'px'; id.style.left = mid.toFixed(1) + 'px';
    let l = Math.min(15, Math.max(10.5, f * 0.78)); lv.style.fontSize = l + 'px'; lv.style.setProperty('--ln', '0px');
    const end = top + id.offsetHeight - 2, side = room(end), words = lv.offsetWidth / 2 - 8, ln = Math.min(24, side - words - 8);          // its lines of light take what is left beside it, and go if that is nothing
    if (words > side) lv.style.fontSize = Math.max(9, l * side / words).toFixed(2) + 'px';
    lv.style.setProperty('--ln', ln >= 8 ? ln.toFixed(1) + 'px' : '0px'); lv.classList.toggle('bare', ln < 8);
    id.style.visibility = !g || holo + (HOLO[2] - HOLO[1]) * g.s >= end ? '' : 'hidden';
    const rank = el.querySelector('.hub-rank'); rank.hidden = !g; if (g) U.rank.place(rank, g, off);
  }
  function render() {
    if (!el) return;
    const lab = LFLabs.progress(LFProgress.pro.rp).lab;
    const n = LFProgress.takeNotice(); if (n) notice = n;
    const pg = U.$('pgHome'); pg.style.setProperty('--lt', lab.tint); pg.style.setProperty('--lg', lab.glow); pg.classList.toggle('tint', lab.n > 1);
    el.innerHTML = `
      <div class="hub-res-sp" aria-hidden="true"></div>
      ${notice ? '' : `<div class="hub-id"><b dir="auto">${U.esc(U.H.name || 'Researcher')}</b><span><em>Level <i data-lv>${LFProgress.level().level}</i></em></span></div>${U.rank.html(LFProgress.pro.rp)}`}
      <div class="hub-mid">
        ${notice ? `<p id="hubNotice" data-act="notice" role="status">${U.esc(notice)}</p>` : ''}
      </div>
      <div class="hub-bot">
        <button class="hbattle" type="button" data-act="battle" aria-label="Fight: find a ranked opponent"><span>FIGHT</span></button>
      </div>`;
    fit(); bar();
    if (LFProgress.takeWelcome()) setTimeout(() => LFUI.results.welcome(), 60);
    else U.afterMatch(() => {});
  }
  return {init, render, bar, fit, refresh() { if (el && !el.hidden) render(); else bar(); }};
})());
