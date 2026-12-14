// The Battle page once training is done, laid out like a game's home: three resource tubes along the top (your level
// and XP, your credits, your U-Bucks with a + into the Shop; credits open it too), your nameplate under them (icon, name, lab, and your trophies in gold),
// your robot in the middle, then the road to the next lab and a FIGHT button, centred on the floor between its feet and the bar.
// The tubes are a bar of their own (#resbar) that stays pinned at the top over Home, the Lab and the Shop. Your rewards open from
// your robot (#botTap, which shows a gift over its head when some are waiting) and from the lab road. Practice and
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
      else if (a === 'road' || a === 'rewards') U.H.page('rewards');
      else if (a === 'shop') { U.H.page('shop'); requestAnimationFrame(() => U.shop.focus(b.dataset.to)); }   // a currency's tube: straight to where it's sold
      else if (a === 'battle') LFUI.match.start({quiet: true, cine: true});   // the camera rushes through the lab's doors (js/ui/launch.js)
      else if (a === 'notice') { notice = null; render(); }
    };
    el.addEventListener('click', act); U.$('resbar').addEventListener('click', act);
  }
  function ticks(pr) {                 // a mark on the bar for each milestone in this lab
    if (!pr.next) return '';
    const p = LFProgress.pro;
    return LFMilestones.all().filter(m => m.kind === 'step' && m.rp > pr.from && m.rp < pr.to)
      .map(m => `<span class="tk${p.best >= m.rp ? ' got' : ''}" style="left:calc(10px + (100% - 20px) * ${((m.rp - pr.from) / (pr.to - pr.from)).toFixed(4)})"></span>`).join('');
  }
  const short = name => name.replace(/ Laboratory$/, ' Lab');
  const hex = (L, cls = '') => `<span class="lbadge ${cls}" style="${U.labVars(L)}"><small>Lab</small> <b>${L.n}</b></span>`;
  function bar() {                    // the resource tubes, pinned over Home, the Lab and the Shop while the pages slide under them (index.html's navUI shows and hides them)
    const rb = U.$('resbar'); if (!rb) return;
    const L = LFProgress.level(), xp = L.max ? 'MAX' : `${U.fmt(L.into)}/${U.fmt(L.span)}`;   // inside the level tube; past 7 characters the bar alone says it
    rb.innerHTML = `
        <div class="hub-res">
          <button class="tube lv pfbtn" type="button" data-act="profile" aria-label="Your profile, level ${L.level}">
            <span class="lvorb" data-lv aria-hidden="true">${L.level}</span>
            <span class="tube-in">${LFUI.level.bar('tb', L)}${xp.length <= 7 ? `<b>${xp}</b>` : ''}</span>
          </button>
          <button class="tube cr" type="button" data-act="shop" data-to="credits" data-coin aria-label="Credits: ${U.fmt(LFProgress.coins())}. Open the Shop">${U.ic('coin')}<b data-short="6">${U.short(LFProgress.coins(), 6)}</b></button>
          <button class="tube bk" type="button" data-act="shop" data-to="bucks" data-bucks aria-label="U-Bucks: ${U.fmt(LFProgress.bucks())}. Open the Shop">${U.ic('bucks')}<b data-short="5">${U.short(LFProgress.bucks(), 5)}</b><span class="tube-plus" aria-hidden="true">${U.ic('plus')}</span></button>
        </div>`;
    U.chips();                         // a balance still flying in shows what it was until it lands
  }
  function render() {
    if (!el) return;
    const p = LFProgress.pro, H = U.H, pr = LFLabs.progress(p.rp), lab = pr.lab, L = LFProgress.level(), name = H.name || 'Researcher';
    const n = LFProgress.takeNotice(); if (n) notice = n;
    const pg = U.$('pgHome'); pg.style.setProperty('--lt', lab.tint); pg.style.setProperty('--lg', lab.glow); pg.classList.toggle('tint', lab.n > 1);
    el.innerHTML = `
      <div class="hub-top">
        <div class="hub-res-sp" aria-hidden="true"></div>
        <button class="plate" type="button" data-act="profile" style="${U.labVars(lab)}" aria-label="Your profile: ${U.esc(name)}, ${U.esc(lab.name)}, ${U.fmt(p.rp)} trophies">
          ${U.picon(p.icon)}
          <span class="tx"><b>${U.esc(name)}</b><small>${U.esc(short(lab.name))}</small></span>
          <span class="troph" data-rp aria-hidden="true">${U.ic('trophy')}<b>${U.fmt(p.rp)}</b></span>
        </button>
      </div>
      <div class="hub-mid">
        ${notice ? `<p id="hubNotice" data-act="notice" role="status">${U.esc(notice)}</p>` : ''}
      </div>
      <div class="hub-bot">
        <button class="labbar" type="button" data-act="road" aria-label="Lab ${lab.n}, ${U.esc(lab.name)}: ${U.fmt(p.rp)} trophies${pr.next ? `, Lab ${pr.next.n} at ${U.fmt(pr.to)}` : ''}. Open your rewards">
          ${hex(lab)}
          <span class="lbar" style="--k:${pr.k.toFixed(4)}" role="progressbar" aria-label="Progress to the next lab" aria-valuemin="${pr.from}" aria-valuemax="${pr.to || p.rp}" aria-valuenow="${p.rp}">${ticks(pr)}<i></i><b>${pr.next ? `${U.fmt(p.rp)} / ${U.fmt(pr.to)}` : U.fmt(p.rp)}</b></span>
          ${pr.next ? hex(pr.next, 'nx') : ''}
        </button>
        <button class="hbattle" type="button" data-act="battle" aria-label="Fight: find a ranked opponent"><span>FIGHT</span></button>
      </div>`;
    bar();
    if (LFProgress.takeWelcome()) setTimeout(() => LFUI.results.welcome(), 60);
    else U.afterMatch(() => {});
  }
  return {init, render, bar, refresh() { if (el && !el.hidden) render(); else bar(); }};
})());
