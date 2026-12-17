// Your level on screen (js/core/level.js holds the rules): a badge with the number and a slim bar of Research Points (RP: pro.xp in the save) on the Battle
// page's profile button, a block in your profile, and, after each card upgrade, the RP it earned in a banner at the top.
// Reaching a level gets a bigger banner with the health it adds. Nothing here blocks play: the banner lets taps through
// and goes by itself.
LFUI.add('level', (() => {
  const U = LFUI;
  let rib = null, ribT = 0;
  const heart = '<svg class="lvheart" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21.2 3.6 13A5.3 5.3 0 0 1 12 6.1a5.3 5.3 0 0 1 8.4 6.9z"/></svg>';
  const nextHp = L => L.max ? null : LFLevel.hp(L.level + 1);
  // the number in a small hexagon, to sit on a profile icon
  function badge(cls = '') {
    const L = LFProgress.level();
    return `<span class="lvb ${cls}" data-lv aria-hidden="true">${L.level}</span>`;
  }
  // a slim bar: the RP into this level, toward the next
  function bar(cls = '', L = LFProgress.level()) {
    return `<span class="lvbar ${cls}" data-lvbar style="--k:${L.k.toFixed(4)}" role="progressbar" aria-label="${L.max ? 'Top level' : `Research Points toward level ${L.level + 1}`}" aria-valuemin="0" aria-valuemax="${L.span || 1}" aria-valuenow="${L.max ? L.span || 1 : L.into}"><i></i></span>`;
  }
  const xpLine = L => L.max ? 'Top level reached' : `${U.fmt(L.into)} / ${U.fmt(L.span)} RP to level ${L.level + 1}`;
  // your profile's block: level, RP to the next, and your health in battle
  function card() {
    const L = LFProgress.level(), nx = nextHp(L);
    return `<div class="pf-lv" data-lvcard>
        <span class="lvhex" aria-hidden="true"><b>${L.level}</b><small>Level</small></span>
        <span class="pf-lv-mid"><b>Level ${L.level}</b>${bar('lg', L)}<small>${xpLine(L)}</small></span>
        <span class="pf-lv-hp">${heart}<b>${LFLevel.hp(L.level)}</b><small>Health${nx ? `<br>${nx} at level ${L.level + 1}` : ''}</small></span>
      </div>
      <p class="pf-lv-how">Upgrade cards to earn Research Points (RP). Each level adds ${LF_CONFIG.player.hpPerLevel} health.</p>`;
  }
  // every badge and bar on screen shows your level now
  function refresh() {
    const L = LFProgress.level();
    for (const b of document.querySelectorAll('[data-lv]')) b.textContent = L.level;
    for (const b of document.querySelectorAll('[data-lvbar]')) { b.style.setProperty('--k', L.k.toFixed(4)); b.setAttribute('aria-valuemax', L.span || 1); b.setAttribute('aria-valuenow', L.max ? L.span || 1 : L.into); }
  }
  // after a card upgrade: the RP it earned, from level `before`; past a level, that level and its health
  function gained(xp, before) {
    const H = U.H, L = LFProgress.level(), up = L.level > before;
    if (!xp && !up) return;
    if (rib) rib.remove();
    clearTimeout(ribT);
    const was = up ? 0 : Math.max(0, (L.into - xp) / (L.span || 1));   // the bar fills from where it was
    rib = U.el(`<div class="lvrib${up ? ' up' : ''}" role="status" aria-live="polite">
        <span class="lvb big" aria-hidden="true">${L.level}</span>
        <span class="tx"><b>${up ? `Level ${L.level}!` : `+${xp} RP`}</b><small>${up ? `${heart}Health ${LFLevel.hp(before)} → ${LFLevel.hp(L.level)}` : xpLine(L)}</small>
        ${bar('', Object.assign({}, L, {k: was}))}</span>
      </div>`);
    document.body.appendChild(rib);
    const el = rib, b = el.querySelector('.lvbar');
    requestAnimationFrame(() => requestAnimationFrame(() => { el.classList.add('in'); b.style.setProperty('--k', L.k.toFixed(4)); }));
    if (up && H) {
      setTimeout(() => { H.sfx('promo'); H.buzz([30, 50, 30, 50, 60]); }, 260);
      if (!U.reduce()) setTimeout(() => { const r = el.getBoundingClientRect(); U.burst(r.left + 34, r.top + r.height / 2, {n: 26, v0: 120, v1: 320, colors: ['#ffd56a', '#ff8a45', '#ffffff', '#7dfca6']}); }, 240);
    }
    ribT = setTimeout(() => { el.classList.remove('in'); el.classList.add('out'); setTimeout(() => { el.remove(); if (rib === el) rib = null; }, 320); }, up ? 3400 : 2200);
    refresh();
  }
  return {badge, bar, card, gained, refresh};
})());
