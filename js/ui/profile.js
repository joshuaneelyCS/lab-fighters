// Your profile, from the icon on the Battle page: name (editable), icon, lab and rating, record, the sound switch, and recent matches.
LFUI.add('profile', (() => {
  const U = LFUI;
  function open() {
    const H = U.H, p = LFProgress.pro, S = p.stats, lab = LFLabs.byN(LFLabs.of(p.rp).n), pct = S.matches ? Math.round(S.wins / S.matches * 100) : 0;
    const own = H.CRAFT.filter(k => H.ob.own[k]).length;
    const hist = p.history.slice(0, 10).map(h => `<div class="h ${h.res}"><span class="r">${h.res === 'win' ? 'Win' : h.res === 'loss' ? 'Loss' : 'Draw'}</span><span class="o">${U.esc(h.opp)}${h.ai ? ' <span class="aitag">AI</span>' : ''}<small>${U.fmt(h.oppRp)} RP · ${U.timeAgo(h.t)}${h.ab ? ' · left early' : ''}</small></span><span class="d">${h.d > 0 ? '+' : h.d < 0 ? '−' : '±'}${Math.abs(h.d)}</span></div>`).join('');
    const s = U.sheet(`<div class="pf-top"><button type="button" data-act="icon" aria-label="Change your icon" style="padding:0;border:0;background:none;cursor:pointer">${U.picon(p.icon, 'lg')}</button>
        <div class="pf-name"><label for="pfName">Researcher name</label><input id="pfName" maxlength="16" autocomplete="nickname" spellcheck="false" enterkeyhint="done" value="${U.esc(H.name)}" placeholder="Researcher"></div></div>
      <div class="icons" hidden>${LF_CONFIG.icons.map(i => `<button type="button" data-icon="${i.id}" aria-label="Icon ${i.id}" aria-pressed="${i.id === p.icon}">${U.picon(i.id)}</button>`).join('')}</div>
      <div class="pf-lab" style="${U.labVars(lab)}"><span><small>Lab ${lab.n}</small><b>${U.esc(lab.name)}</b></span><span class="rp"><b>${U.fmt(p.rp)} RP</b><small>Best ${U.fmt(p.best)} RP</small></span></div>
      ${LFUI.level.card()}
      <div class="stats">
        <div><b>${S.matches}</b><span>Battles</span></div><div><b>${S.wins}</b><span>Wins</span></div><div><b>${S.losses}</b><span>Losses</span></div><div><b>${pct}%</b><span>Win rate</span></div>
        <div><b>${S.draws}</b><span>Draws</span></div><div><b>${S.streak}</b><span>Win streak</span></div><div><b>${S.bestStreak}</b><span>Best streak</span></div><div><b>${own}/${H.CRAFT.length}</b><span>Cards</span></div>
      </div>
      <button type="button" class="pf-snd" data-act="snd" aria-pressed="${!H.muted}"><span>Sound</span><i aria-hidden="true"></i></button>
      <h3 style="margin:4px 0 0;font:800 13px/1 'Barlow Condensed',system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--dim)">Recent ranked battles</h3>
      <div class="hist">${hist || '<div class="none">No ranked battles yet. Tap FIGHT to find an opponent.</div>'}</div>`, {onClose: commit});
    const inp = s.el.querySelector('#pfName');
    function commit() {
      const v = inp.value.replace(/\s+/g, ' ').trim().slice(0, 16);
      if (v !== H.name) { H.setName(v); U.refresh(); }
    }
    inp.addEventListener('change', commit);
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { commit(); inp.blur(); } });
    s.el.querySelector('[data-act="snd"]').addEventListener('click', e => {
      const b = e.currentTarget, on = H.muted;   // it was off: turning it on
      H.setMuted(!on); b.setAttribute('aria-pressed', String(on));
      if (on) H.sfx('tick');
    });
    const grid = s.el.querySelector('.icons');
    s.el.querySelector('[data-act="icon"]').addEventListener('click', () => { grid.hidden = !grid.hidden; H.sfx('tick'); });
    grid.addEventListener('click', e => {
      const b = e.target.closest('[data-icon]'); if (!b) return;
      LFProgress.setIcon(b.dataset.icon); H.sfx('tick'); H.buzz(6);
      for (const x of grid.children) x.setAttribute('aria-pressed', String(x === b));
      s.el.querySelector('[data-act="icon"]').innerHTML = U.picon(b.dataset.icon, 'lg');
      U.refresh();
    });
    return s;
  }
  return {open};
})());
