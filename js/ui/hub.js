// The Battle page once training is done, laid out like a game's home: three resource tubes along the top (your level
// and RP, your credits, your Platinum Credits with a + into the Shop; credits open it too), your robot in the middle, and a FIGHT button
// on the floor between its feet and the bar. (Your lab is changed from the Sandbox: its Edit Lab button, js/ui/customize.js.)
// Under the tubes, at the top left, your researcher badge hangs by its snap from behind them: your robot in its photo, in the colour it wears, and your
// name (#homeName, the card itself media/home/badge.webp from tools/home_badge). It drops in and swings as Home first shows; a tap opens your profile. It is in a layer of its own, over the Bad Pass's arm.
// Every lab clearance has a better badge than the one before (the owner, 2027-01-01): the new one comes on Home, before your eyes, once its clearance has been granted (upgrade).
// Under the Bad Pass a clamp holds your flask of Chemical X, how much you have on the clamp's screen, as full as you are far toward your next lab clearance, the next reward marked on it (js/ui/ranktube.js).
// Under that, on the floor at the bottom left, the mystery crate of your clearance, whose lock that liquid fills (js/ui/crate.js).
// The tubes are a bar of their own (#resbar) that stays pinned at the top over Home, the Lab and the Shop; the level tube opens
// your profile. The flask opens your clearances and their rewards (js/ui/exhibits.js) and counts those waiting; the present on the
// floor (js/ui/gift.js) opens the daily gifts. Your robot opens nothing. Practice and
// Duel a friend are on the Social tab (js/ui/social.js). Few words: pictures and numbers say it.
// All through training it is the same Home with less on it: the robot, and FIGHT with the training's six sections over it (js/ui/guide.js).
LFUI.add('hub', (() => {
  const U = LFUI;
  let el = null, tag = null, was = '', named = '', clr = 0, turning = 0;   // clr: the clearance whose badge is shown
  function init() {
    el = U.$('hub'); tag = U.$('homeName');
    const act = e => {
      const b = e.target.closest('[data-act]'); if (!b) return;
      const a = b.dataset.act;
      U.H.unlock(); if (a === 'battle') U.H.rumble(120); else U.H.buzz(8);   // FIGHT: a little buzz (and its own sound, GOSND)
      if (a === 'profile') LFUI.profile.open();
      else if (a === 'shop') { U.H.page('shop'); requestAnimationFrame(() => U.shop.focus(b.dataset.to)); }   // a currency's tube: straight to where it's sold
      else if (a === 'battle' && !LFProgress.tutorialDone()) LFUI.guide.fight();   // training: the same tube, and into the lesson you're at
      else if (a === 'battle') LFUI.match.start({quiet: true, cine: true});   // the glass tube drops over your robot and shoots it down through the floor (js/ui/launch.js)
    };
    el.addEventListener('click', act); U.$('resbar').addEventListener('click', act); tag.addEventListener('click', act); LFProgress.on(() => { if (named) name(); });      // (a new colour of robot: a new photo)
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
  const card = n => `media/home/badge${n > 1 ? '-' + n : ''}.webp?v=1`;   // (tools/home_badge/looks.py; css/progression.css shows them)
  function name() {                   // your badge: your robot, your name, on the card of your clearance (a new one's comes with upgrade)
    const have = LFProgress.pro.labMax; if (!clr || clr > have) clr = Math.max(1, Math.min(have, ...LFProgress.pro.promo.map(n => n - 1)));
    const n = U.esc(U.H.name || 'Researcher'), first = !named, html = `
        <button class="nm-n${clr > 3 ? ' dk' : ''}" data-clr="${clr}" type="button" data-act="profile" aria-label="${n}. Your profile"><i class="nm-bot"><img src="media/social/bot-${U.bust()}.webp?v=2" alt="" draggable="false"></i><b><span>${n}</span></b></button>`;
    if (html === named) return; tag.innerHTML = named = html; fit();
    if (first && !U.reduce()) { const i = new Image(), b = tag.firstElementChild; b.style.visibility = 'hidden'; i.src = card(clr); i.decode().catch(() => {}).then(() => { tag.firstElementChild.style.visibility = ''; tag.firstElementChild.classList.add('in'); }); }      // (whole, or not yet)
  }
  // a clearance further than the badge says, and nothing else going on: it shakes, flashes in the new clearance's colour and is the better one, swinging from it
  function upgrade() {
    const to = LFProgress.pro.labMax; if (turning || !clr || to <= clr || LFProgress.pro.promo.length) return;
    const free = () => U.H.scr === 'home' && !el.hidden && !document.hidden && !U.busy() && !(U.pour && U.pour.on), b = () => tag.querySelector('.nm-n'), col = LFLabs.byN(to).liquid;
    const on = () => { clr = LFProgress.pro.labMax; name(); }, i = new Image(); i.src = card(to); turning = 1;
    i.decode().catch(() => {}).then(() => new Promise(r => setTimeout(r, 700))).then(() => {      // (on the way from "Clearance granted" to the Lab: it waits until you are on Home again)
      if (!free()) { turning = 0; return; }
      if (U.reduce()) { on(); turning = 0; return; }
      tag.style.setProperty('--up', col); b().classList.remove('in'); b().classList.add('up'); U.H.sfx('scan');
      setTimeout(() => {
        on(); const e = b(), r = e.getBoundingClientRect(); e.classList.add('new'); U.H.sfx('up'); U.H.buzz([20, 40, 30]);
        if (r.width && free()) U.burst(r.left + r.width / 2, r.top + r.height / 2, {n: 46, rx: r.width * .8, ry: r.height * .5, v0: 60, v1: 340, g: 420, colors: ['#ffffff', col, LFLabs.byN(to).glow]});
        setTimeout(() => { e.classList.remove('new'); turning = 0; }, 1500);
      }, 620);
    });
  }
  function fit() {                    // a long name is set smaller until it fits its line, and the longest a little narrower too; never cut
    const s = tag && tag.querySelector('.nm-n span'); if (!s || !tag.clientWidth) return;
    s.style.cssText = ''; const k = s.parentElement.clientWidth / s.offsetWidth, f = parseFloat(getComputedStyle(s).fontSize), q = k < .62 ? .8 : 1; if (k < 1) s.style.cssText = `font-size:${Math.floor(f * k / q * 10) / 10}px${q < 1 ? `;transform:scaleX(${q})` : ''}`;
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
    else if (!(U.pour && U.pour.due) && !(U.passfill && U.passfill.on)) U.afterMatch(() => { upgrade(); U.openLeft(); });      // (what you won is poured into the flask first, and into the Bad Pass: a new clearance is granted once it is in)
  }
  return {init, render, bar, upgrade, get badge() { return clr; }, refresh() { if (el && !el.hidden) render(); else bar(); }};
})());
