// Your profile, from the icon on the Battle page: name (editable), icon, lab and rating, record, your celebration (what your
// robot does when you win: js/avatar.js, shown live), the sound switch, and recent matches.
LFUI.add('profile', (() => {
  const U = LFUI;
  const CELE_IC = {
    flex: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20c1.5-4.5 4.5-7 9-7h3.5c1.5 0 2.5-1 2.5-2.5V8"/><path d="M15.5 8V6.5a2.5 2.5 0 0 1 5 0V8z"/><path d="M8.5 13.6c1.2-1.6 2.8-2.4 4.8-2.4"/></svg>',
    wiggle: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8.5c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/><path d="M3 15.5c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/></svg>',
    dance: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5.5l11-2V16"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',
    gangnam: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3.5v8a5.5 5.5 0 0 0 11 0v-8"/><path d="M4.5 3.5h4M15.5 3.5h4"/><path d="M9.5 8.5v.01M14.5 8.5v.01M10.5 14v.01M13.5 14v.01"/></svg>'
  };
  // the celebration picker (only where the robot can be drawn: without it the choice would show nowhere)
  function celeHtml() {
    const A = window.LFAvatar; if (!A || !A.ok) return '';
    const cur = LFProgress.pro.cele;
    return `<div class="pf-cele"><h3>Celebration</h3><canvas class="pf-av" aria-hidden="true"></canvas>
      <div class="pf-cl" role="radiogroup" aria-label="Celebration">${A.CELEBRATIONS.map(c => `<button type="button" role="radio" data-cele="${c.id}" aria-checked="${c.id === cur}">${CELE_IC[c.id] || ''}<span>${U.esc(c.name)}</span></button>`).join('')}</div></div>`;
  }
  function celePick(box) {
    const A = window.LFAvatar, st = A.stage(box.querySelector('.pf-av'));
    if (!st) { box.remove(); return; }
    let mv = LFProgress.pro.cele, from = 0;
    const gold = [1, 0.8, 0.38];
    const run = A.play(st, t => ({views: [{cam: A.orbit([0, 3, 23], 60, -0.28, 0.13, 28), floor: [{at: [0, 0], r: 23, col: [...gold, 0.28], ring: 0.45}],
      figs: [{pose: A.pose(mv, t - from), rim: gold.map(v => v * 0.45)}]}]}), {still: 1.4});
    st.ready.then(r => { if (!r) box.querySelector('.pf-av').remove(); });
    box.querySelector('.pf-cl').addEventListener('click', e => {
      const b = e.target.closest('[data-cele]'); if (!b) return;
      LFProgress.setCele(b.dataset.cele); U.H.sfx('tick'); U.H.buzz(6);
      for (const x of box.querySelectorAll('[data-cele]')) x.setAttribute('aria-checked', String(x === b));
      mv = b.dataset.cele; from = run.t; run.redraw();   // the robot shows it, from the start
    });
  }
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
      ${celeHtml()}
      <button type="button" class="pf-snd" data-act="snd" aria-pressed="${!H.muted}"><span>Sound</span><i aria-hidden="true"></i></button>
      <h3 style="margin:4px 0 0;font:800 13px/1 'Barlow Condensed',system-ui,sans-serif;letter-spacing:.12em;text-transform:uppercase;color:var(--dim)">Recent ranked battles</h3>
      <div class="hist">${hist || '<div class="none">No ranked battles yet. Tap FIGHT to find an opponent.</div>'}</div>`, {onClose: commit});
    const cb = s.el.querySelector('.pf-cele'); if (cb) celePick(cb);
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
