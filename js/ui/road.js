// Rewards: the research road, every milestone from the first lab clearance up, by the Chemical X it takes, and where you are on it. Each milestone
// is just its item, and a Claim button once you've reached it: no descriptions. Claiming pays out at once (a case opens
// straight away). Over it stands the daily gift (js/ui/daily.js). You get here from the present on Home, or by tapping your
// robot there; cases bought in the Shop wait at the top.
LFUI.add('road', (() => {
  const U = LFUI;
  let el = null, body = null, keepTop = null;
  function init() {
    el = U.$('rwS'); body = null;
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-claim],[data-case],[data-back],[data-daily]'); if (!b) return;
      U.H.unlock(); U.H.buzz(6);
      if (b.dataset.back != null) return U.H.page('home');
      if (b.dataset.daily != null) return U.daily.claim();
      if (b.dataset.case) return openCase(b.dataset.case);
      claim(b.dataset.claim, b);
    });
  }
  const stateCls = (m, p) => { const s = LFMilestones.stateOf(m, p); return s === 'locked' ? (m.lab <= p.labMax ? 'upcoming' : 'locked') : s; };
  const qty = rw => rw.coins ? U.fmt(rw.coins) : rw.bundle ? '×' + (LF_CONFIG.bundles[rw.bundle] || LF_CONFIG.bundles.elements) : '';   // how much: the item's only number
  function nodeHTML(m, p) {
    const s = stateCls(m, p), q = qty(m.reward), say = s === 'ready' ? 'ready to claim' : s === 'claimed' ? 'claimed' : 'not reached yet';
    const end = s === 'ready' ? `<button class="pbtn sm orange" type="button" data-claim="${m.id}">Claim</button>`
      : `<span class="st">${U.ic(s === 'claimed' ? 'check' : 'lock')}</span>`;
    return `<div class="rnode ${s}" data-m="${m.id}" role="listitem" aria-label="${U.esc(LFMilestones.describe(m.reward).title)} at ${m.rp} Chemical X, ${say}"><span class="rp">${U.fmt(m.rp)}</span><span class="dot"></span>` +
      `<span class="box"><span class="itm">${U.rwIcon(m.reward)}${q ? `<b>${q}</b>` : ''}</span>${end}</span></div>`;
  }
  function labHTML(L, p) {             // a clearance's door on the road: its number and its promotion coins
    const open = p.labMax >= L.n;
    return `<div class="rlab${open ? '' : ' locked'}" style="${U.labVars(L)}" data-lab="${L.n}" role="listitem" aria-label="Clearance ${L.n}, ${U.esc(L.name)}, at ${L.min} Chemical X">` +
      `<span class="ln">CLEARANCE <b>${L.n}</b></span>${L.n > 1 ? `<span class="lc">${U.ic('coin')}<b>${LF_CONFIG.coins.promotion}</b></span>` : ''}<span class="lr">${U.ic(open ? 'check' : 'lock')}${U.fmt(L.min)}</span></div>`;
  }
  function render(keep) {              // keep: stay where you were scrolled (after a claim); otherwise open at where you are
    if (!el) return;
    const p = LFProgress.pro, ms = LFMilestones.all().slice().reverse(), parts = [];
    let you = false;
    for (const m of ms) {               // highest first: you scroll up the road as you climb
      if (!you && m.rp <= p.rp) { you = true; parts.push(`<div class="you-mk" id="youMk"><span class="pill">${U.picon(p.icon)}You${U.drops(p.rp)}</span></div>`); }
      parts.push(m.kind === 'lab' ? labHTML(LFLabs.byN(m.lab), p) : nodeHTML(m, p));
    }
    const shelf = p.cases.length ? `<div class="shelf" aria-label="Cases to open">${p.cases.map(c => `<button class="cs" type="button" data-case="${c.id}" aria-label="Open your ${U.esc(LF_CONFIG.cases[c.tier].name)}"><span class="rwic">${U.caseImg(c.tier)}</span><span class="pbtn sm cyan">Open</span></button>`).join('')}</div>` : '';
    const top = !keep ? null : body && body.clientHeight ? body.scrollTop : keepTop;   // (while a case opens over it the page may be hidden: then the last place you scrolled to)
    el.innerHTML = `<div class="phead rw-head"><button class="rw-back" type="button" data-back aria-label="Back to Battle">${U.ic('arr')}</button><h1>Rewards</h1>${U.coinChip()}</div>${U.daily.html()}
      <div class="pbody" id="rwB">${shelf}<div class="road" id="road" role="list"><span class="fill"></span>${parts.join('')}</div></div>`;
    body = U.$('rwB'); U.chips();
    body.addEventListener('scroll', () => { if (body.clientHeight) keepTop = body.scrollTop; }, {passive: true});
    if (top != null) body.scrollTop = top;   // at once, so a second render straight after reads it back
    requestAnimationFrame(() => {      // the line fills up to where you are
      const road = U.$('road'), mk = U.$('youMk'); if (!road || !mk) return;
      road.querySelector('.fill').style.height = Math.max(0, road.clientHeight - mk.offsetTop) + 'px';
      if (top == null) {               // you, halfway down what can be seen of the road (the bar at the bottom covers its foot)
        const y = body.getBoundingClientRect().top, see = U.$('nav').getBoundingClientRect().top - y;
        body.scrollTop = Math.max(0, body.scrollTop + mk.getBoundingClientRect().top - y - (see > 120 ? see : body.clientHeight) * 0.5);
      }
    });
  }
  function claim(id, btn) {             // paid at once: credits fly to your balance, atoms and cases open in the reveal
    const H = U.H, out = LFProgress.claim(id);
    if (!out) { H.sfx('deny'); return render(true); }
    H.sfx('claim'); H.buzz([15, 30, 15]);
    const node = btn && btn.closest('.rnode'), ic = node && node.querySelector('.rwic'), r = ic ? ic.getBoundingClientRect() : {left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0};
    const pt = {x: r.left + r.width / 2, y: r.top + r.height / 2}, rw = out.reward;
    if (rw.coins) {
      U.burst(pt.x, pt.y, {n: 30, colors: U.CREDIT});
      U.hold(rw.coins); render(true);    // the chip shows the old balance until the coins land
      U.flyCoins(pt, el.querySelector('[data-coin]'), rw.coins, {n: 10, done: () => { U.hold(0); U.chips(); }});
      H.navUI(); if (U.reduce()) { U.hold(0); U.chips(); }
    } else if (rw.bundle) {
      render(true); H.navUI();
      H.reveal({mats: out.got.mats, bp: [], coins: 0}, {title: LFMilestones.describe(rw).title}, () => { U.refresh(); H.navUI(); });
    } else if (rw.case) {
      render(true); openCase(out.case.id);
    }
  }
  function openCase(id) { U.openCase(id, () => { render(true); U.H.navUI(); }); }
  return {init, render, refresh() { if (el && U.H.scr === 'rewards') render(true); }, claim: id => claim(id, null), openCase};
})());
