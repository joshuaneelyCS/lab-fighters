// The Battle page once training is done: your profile, coins and rating along the top; your lab, its progress bar and
// the next reward in the middle (tap it for the research road); the big BATTLE button at the bottom.
LFUI.add('hub', (() => {
  const U = LFUI;
  let el = null, notice = null;
  function init() {
    el = U.$('hub');
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-act]'); if (!b) return;
      U.H.unlock(); U.H.buzz(8);
      const a = b.dataset.act;
      if (a === 'profile') LFUI.profile.open();
      else if (a === 'road' || a === 'rewards') U.H.page('rewards');
      else if (a === 'battle') LFUI.match.start();
      else if (a === 'duel') U.H.page('duel');
      else if (a === 'practice') U.H.practice();
      else if (a === 'notice') { notice = null; render(); }
    });
  }
  function ticks(pr) {                 // a mark on the bar for each milestone in this lab
    if (!pr.next) return '';
    const p = LFProgress.pro;
    return LFMilestones.all().filter(m => m.kind === 'step' && m.rp > pr.from && m.rp < pr.to)
      .map(m => `<span class="tk${p.best >= m.rp ? ' got' : ''}" style="left:calc(2px + (100% - 4px) * ${((m.rp - pr.from) / (pr.to - pr.from)).toFixed(4)})"></span>`).join('');
  }
  function render() {
    if (!el) return;
    const p = LFProgress.pro, H = U.H, pr = LFLabs.progress(p.rp), lab = pr.lab, nx = LFMilestones.next(p), ready = LFMilestones.ready(p).length, cases = p.cases.length;
    const n = LFProgress.takeNotice(); if (n) notice = n;
    const pg = U.$('pgHome'); pg.style.setProperty('--lt', lab.tint); pg.style.setProperty('--lg', lab.glow); pg.classList.toggle('tint', lab.n > 1);
    const alert = ready ? `${U.ic('gift')}${ready} ${ready === 1 ? 'reward' : 'rewards'} to claim` : cases ? `${U.ic('gift')}${cases} specimen ${cases === 1 ? 'case' : 'cases'} to open` : '';
    const d = nx && LFMilestones.describe(nx.reward);
    el.innerHTML = `
      <div class="hub-top">
        <button class="pfbtn" type="button" data-act="profile" aria-label="Your profile, level ${LFProgress.level().level}"><span class="lvwrap">${U.picon(p.icon)}${LFUI.level.badge()}</span><span class="tx"><b>${U.esc(H.name || 'Researcher')}</b><small>Lab ${lab.n} · <span data-rp><b>${U.fmt(p.rp)}</b></span> RP</small>${LFUI.level.bar()}</span></button>
        <div class="hub-cur">${U.coinChip('dark')}</div>
      </div>
      <div class="hub-mid">
        <button class="labcard" type="button" data-act="road" style="${U.labVars(lab)}" aria-label="Lab ${lab.n}, ${U.esc(lab.name)}: ${p.rp} Research Points. Open the research road">
          <span class="lc-top"><span class="lc-no">LAB ${lab.n}</span><span class="lc-road">Research road${U.ic('arr')}</span></span>
          <span class="lc-nm">${U.esc(lab.name)}</span>
          <span class="lc-rp"><b>${U.fmt(p.rp)}</b>RP</span>
          <span class="lbar" style="--k:${pr.k.toFixed(4)}" role="progressbar" aria-label="Progress to the next lab" aria-valuemin="${pr.from}" aria-valuemax="${pr.to || p.rp}" aria-valuenow="${p.rp}">${ticks(pr)}<i></i></span>
          <span class="lc-ends"><span>${U.fmt(pr.from)}</span><span>${pr.next ? `<b>Lab ${pr.next.n}</b> at ${U.fmt(pr.to)} RP` : 'Top lab reached'}</span></span>
          ${nx ? `<span class="lc-next">${U.rwIcon(nx.reward)}<span>Next reward at <b>${U.fmt(nx.rp)} RP</b><br>${U.esc(d.title)}</span></span>` : ''}
        </button>
        <button class="hub-alert" type="button" data-act="rewards"${alert ? '' : ' hidden'}>${alert}</button>
        ${notice ? `<p id="hubNotice" data-act="notice" role="status">${U.esc(notice)}</p>` : ''}
      </div>
      <div class="hub-bot">
        <button class="hbattle" type="button" data-act="battle" aria-label="Battle: find a ranked opponent"><span>BATTLE</span><small>Ranked · Lab ${lab.n}</small></button>
        <div class="hub-row">
          <button class="pbtn glass sm" type="button" data-act="practice">${U.ic('g-bot')}Practice</button>
          <button class="pbtn glass sm" type="button" data-act="duel">${U.ic('duel')}Duel a friend</button>
        </div>
      </div>`;
    if (LFProgress.takeWelcome()) setTimeout(() => LFUI.results.welcome(), 60);
    else U.afterMatch(() => {});
  }
  return {init, render, refresh() { if (el && !el.hidden) render(); }};
})());
