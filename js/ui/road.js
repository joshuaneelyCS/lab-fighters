// The Rewards page: your unopened specimen cases, and the research road, every milestone from Lab 1 up through the
// labs, with where you are on it. Tap a milestone to see what it holds; claim the ones you've reached.
LFUI.add('road', (() => {
  const U = LFUI;
  let el = null, body = null;
  function init() {
    el = U.$('rwS'); body = null;
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-m],[data-case]'); if (!b) return;
      U.H.unlock(); U.H.buzz(6);
      if (b.dataset.case) return openCase(b.dataset.case);
      preview(b.dataset.m);
    });
  }
  const stateCls = (m, p) => { const s = LFMilestones.stateOf(m, p); return s === 'locked' ? (m.lab <= p.labMax ? 'upcoming' : 'locked') : s; };
  function nodeHTML(m, p) {
    const s = stateCls(m, p), d = LFMilestones.describe(m.reward);
    const tag = s === 'claimed' ? `${U.ic('check')}Claimed` : s === 'ready' ? '<span class="pbtn sm orange" style="pointer-events:none">Claim</span>' : s === 'locked' ? `${U.ic('lock')}Lab ${m.lab}` : `${U.fmt(m.rp - p.rp)} RP to go`;
    return `<button class="rnode ${s}" type="button" data-m="${m.id}" aria-label="${U.esc(d.title)} at ${m.rp} RP: ${s}"><span class="rp">${U.fmt(m.rp)}</span><span class="dot"></span><span class="box">${U.rwIcon(m.reward)}<span class="t"><b>${U.esc(d.title)}</b><small>${U.esc(d.lines.slice(0, 2).join(' · '))}</small></span><span class="tag">${tag}</span></span></button>`;
  }
  function labHTML(L, p) {
    const open = p.labMax >= L.n, cur = LFLabs.of(p.rp).n === L.n;
    return `<div class="rlab${open ? '' : ' locked'}" style="${U.labVars(L)}" data-lab="${L.n}"><span class="ln">LAB<b>${L.n}</b></span><span class="lt"><b>${U.esc(L.name)}</b><small>${open ? (cur ? 'You are here' : 'Clearance granted') : `Reach ${U.fmt(L.min)} RP for clearance`}${L.n > 1 ? ` · +${LF_CONFIG.coins.promotion} coins` : ''}</small></span><span class="lr">${open ? U.ic('check') : U.ic('lock', 'lk')}<br>${U.fmt(L.min)} RP</span></div>`;
  }
  function render() {
    if (!el) return;
    const p = LFProgress.pro, ms = LFMilestones.all().slice().reverse(), ready = LFMilestones.ready(p).length;
    const parts = [];
    let you = false;
    for (const m of ms) {               // highest first: you scroll up the road as you climb
      if (!you && m.rp <= p.rp) { you = true; parts.push(`<div class="you-mk" id="youMk"><span class="pill">${U.picon(p.icon)}You · ${U.fmt(p.rp)} RP</span></div>`); }
      parts.push(m.kind === 'lab' ? labHTML(LFLabs.byN(m.lab), p) : nodeHTML(m, p));
    }
    const shelf = p.cases.length ? `<section class="panel"><h2>Specimen cases · ${p.cases.length}</h2><div class="shelf">${p.cases.map(c => `<button class="cs" type="button" data-case="${c.id}" aria-label="Open your ${U.esc(LF_CONFIG.cases[c.tier].name)}"><span class="rwic">${U.caseImg(c.tier)}</span>${U.esc(LF_CONFIG.cases[c.tier].short)}<span class="pbtn sm cyan">Open</span></button>`).join('')}</div></section>` : '';
    const top = body ? body.scrollTop : null;
    el.innerHTML = `<div class="phead"><div><h1>Research Road</h1><span class="sub">Lab ${LFLabs.of(p.rp).n} · ${U.fmt(p.rp)} RP · best ${U.fmt(p.best)}${ready ? ` · <b style="color:#e0560c">${ready} to claim</b>` : ''}</span></div>${U.coinChip()}</div>
      <div class="pbody" id="rwB">${shelf}<div class="road" id="road"><span class="fill"></span>${parts.join('')}</div><p class="road-end">Rewards you reach stay claimable even if your RP drops. Each one can be claimed once.</p></div>`;
    body = U.$('rwB');
    requestAnimationFrame(() => {      // the line fills up to where you are
      const road = U.$('road'), mk = U.$('youMk'); if (!road || !mk) return;
      road.querySelector('.fill').style.height = Math.max(0, road.clientHeight - mk.offsetTop) + 'px';
      if (top != null) body.scrollTop = top; else body.scrollTop = Math.max(0, mk.offsetTop - body.clientHeight * 0.55);
    });
  }
  function preview(id) {
    const p = LFProgress.pro, m = LFMilestones.byId(id); if (!m) return;
    const s = stateCls(m, p), d = LFMilestones.describe(m.reward), rec = p.claimed[id];
    const caseLeft = rec && rec.case && p.cases.find(c => c.id === rec.case);
    const pill = s === 'claimed' ? '<span class="pv-st claimed">Claimed</span>' : s === 'ready' ? '<span class="pv-st ready">Ready to claim</span>' : s === 'locked' ? `<span class="pv-st">${U.ic('lock')}Needs Lab ${m.lab} clearance</span>` : `<span class="pv-st">${U.fmt(m.rp - p.rp)} RP to go</span>`;
    const btn = s === 'ready' ? `<button class="pbtn orange" type="button" data-act="claim">Claim</button>` : caseLeft ? `<button class="pbtn cyan" type="button" data-act="open">Open case</button>` : `<button class="pbtn glass" type="button" data-act="ok">OK</button>`;
    const sh = U.sheet(`${pill}<h2>${U.esc(d.title)}</h2><div class="pv">${U.rwIcon(m.reward)}<ul>${d.lines.map(l => `<li>${U.esc(l)}</li>`).join('')}</ul></div><p>Reached at ${U.fmt(m.rp)} Research Points.</p><div class="acts">${btn}</div>`);
    const b = sh.el.querySelector('[data-act]');
    b.addEventListener('click', () => {
      if (b.dataset.act === 'ok') return sh.close();
      if (b.dataset.act === 'open') { sh.close(); return openCase(caseLeft.id); }
      claim(id, sh);
    });
  }
  function claim(id, sh) {
    const H = U.H, out = LFProgress.claim(id);
    if (!out) { H.sfx('deny'); return sh.close(); }
    H.sfx('claim'); H.buzz([15, 30, 15]);
    const from = sh.el.querySelector('.rwic').getBoundingClientRect(), pt = {x: from.left + from.width / 2, y: from.top + from.height / 2};
    sh.close();
    const rw = out.reward;
    if (rw.coins) {
      U.burst(pt.x, pt.y, {n: 30});
      U.hold(rw.coins); U.chips();
      U.flyCoins(pt, el.querySelector('[data-coin]'), rw.coins, {n: 10, done: () => { U.hold(0); U.chips(); }});
      setTimeout(() => { U.hold(0); render(); H.navUI(); }, U.reduce() ? 0 : 1300);
    } else if (rw.bundle) {
      H.reveal({mats: out.got.mats, bp: [], coins: 0}, {title: LFMilestones.describe(rw).title, sub: `${LFRewards.count(out.got)} elements added: ${U.matsLine(out.got.mats)}.`}, () => { U.refresh(); H.navUI(); });
    } else if (rw.case) {
      render(); H.navUI();
      const K = LF_CONFIG.cases[rw.case];
      const s2 = U.sheet(`<h2>${U.esc(K.name)}</h2><div class="pv"><span class="rwic">${U.caseImg(rw.case)}</span><ul>${LFMilestones.describe(rw).lines.map(l => `<li>${U.esc(l)}</li>`).join('')}</ul></div><p>It's on your shelf. Open it now, or keep it for later.</p><div class="acts two"><button class="pbtn glass" type="button" data-v="0">Later</button><button class="pbtn cyan" type="button" data-v="1">Open now</button></div>`, {mid: true});
      for (const b of s2.el.querySelectorAll('[data-v]')) b.addEventListener('click', () => { s2.close(); if (b.dataset.v === '1') openCase(out.case.id); });
    }
  }
  function openCase(id) { U.openCase(id, () => { render(); U.H.navUI(); }); }
  return {init, render, refresh() { if (el && U.H.scr === 'rewards') render(); }, claim: id => { const sh = {el: document.createElement('div'), close() {}}; sh.el.innerHTML = '<span class="rwic"></span>'; claim(id, sh); }, openCase};
})());
