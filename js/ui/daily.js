// The daily gift, at the top of the Rewards page: a row of the gifts to come (LF_CONFIG.daily), each just its item, ticked once it's
// yours. Today's is still wrapped: the present from Home, with Claim on it. Tapped, it swells, shakes and bursts, and what was in it
// flies to your balance or opens in the reveal. Then the next one waits there, with the hours left until midnight.
// The rules: js/core/daily.js. The page it is on: js/ui/road.js, which draws it with html().
LFUI.add('daily', (() => {
  const U = LFUI;
  const PAPER = ['#ffffff', '#ff5fc4', '#ff2f9f', '#5fe8ff', '#28b4ec'];   // the present's pink paper and its cyan ribbon, in pieces
  let snap = null, busy = false, was = null, timer = 0;
  const look = () => { const p = LFProgress.pro; return {at: LFDaily.at(p), ready: LFProgress.dailyReady()}; };
  const row = () => document.querySelector('#rwS .dg');
  const gift = '<span class="dg-p" aria-hidden="true"><img src="media/gift/present.webp?v=1" alt=""></span>';
  const qty = r => r.coins ? U.fmt(r.coins) : r.bucks ? U.fmt(r.bucks) : r.bundle ? '×' + (LF_CONFIG.bundles[r.bundle] || LF_CONFIG.bundles.elements) : '';
  const name = r => r.bucks ? `${r.bucks} U-Bucks` : LFMilestones.describe(r).title;
  function left() {                                               // until the next one: hours, then minutes
    const m = Math.max(1, Math.ceil((LFDaily.next(LFProgress.pro) - Date.now()) / 6e4)), h = Math.floor(m / 60);
    return h ? {s: h + 'h', say: h === 1 ? '1 hour' : h + ' hours'} : {s: m + 'm', say: m === 1 ? '1 minute' : m + ' minutes'};
  }
  function html() {
    if (!busy || !snap) snap = look();                            // (while one bursts, the row stays as it was)
    const t = left();
    return `<div class="dg" role="group" aria-label="Daily gift">${LF_CONFIG.daily.gifts.map((r, i) => {
      if (i === snap.at) return snap.ready ? `<button class="dg-t now" type="button" data-daily aria-label="Claim today's gift">${gift}<span class="dg-c">Claim</span></button>`
        : `<span class="dg-t now wait" role="img" aria-label="Next gift in ${t.say}">${gift}<span class="dg-c">${U.ic('clock')}<b>${t.s}</b></span></span>`;
      const done = i < snap.at, q = qty(r);
      return `<span class="dg-t${done ? ' done' : ''}" role="img" aria-label="Gift ${i + 1}: ${U.esc(name(r))}${done ? ', claimed' : ''}">${r.bucks ? `<span class="rwic">${U.ic('bucks')}</span>` : U.rwIcon(r)}${q ? `<b>${q}</b>` : ''}${done ? `<i>${U.ic('check')}</i>` : ''}</span>`;
    }).join('')}</div>`;
  }
  function draw() { const el = row(); if (el) el.replaceWith(U.el(html())); }

  // ---------- opening one: paid and saved at once, then shown ----------
  function claim() {
    if (busy) return;
    const H = U.H, out = LFProgress.claimDaily(), rw = out && out.reward;
    if (!out) { H.sfx('deny'); return draw(); }
    busy = true; was = false;
    U.hold(rw.coins || 0, rw.bucks || 0); U.chips();              // your balance shows the old number until it lands
    H.sfx('stage'); H.buzz(12);
    const b = row() && row().querySelector('[data-daily]'), p = b && b.querySelector('.dg-p');
    if (!p || U.reduce()) return land(out);
    b.classList.add('go'); b.disabled = true;
    p.animate([{transform: 'none', easing: 'ease-out'}, {transform: 'scale(1.12,.8)', offset: 0.16, easing: 'cubic-bezier(.2,.8,.4,1)'}, {transform: 'translateY(-14%) scale(1.45) rotate(-7deg)', offset: 0.42}, {transform: 'translateY(-15%) scale(1.5) rotate(7deg)', offset: 0.55},
      {transform: 'translateY(-15%) scale(1.58) rotate(-8deg)', offset: 0.68}, {transform: 'translateY(-16%) scale(1.66) rotate(7deg)', offset: 0.8}, {transform: 'translateY(-16%) scale(1.5)', offset: 0.9}, {transform: 'translateY(-18%) scale(2.1)', opacity: 0}], {duration: 620, fill: 'both'});
    setTimeout(() => land(out), 570);
  }
  function land(out) {
    const H = U.H, rw = out.reward, el = row(), b = el && el.querySelector('.dg-t.now'), r = b && b.getBoundingClientRect(), here = H.scr === 'rewards' && !!r;
    busy = false; snap = null;
    const quiet = () => { U.hold(0); U.chips(); };
    if (!here) { quiet(); H.navUI(); return; }                    // you left the page meanwhile: it's yours already (and a case is on your shelf)
    const at = {x: r.left + r.width / 2, y: r.top + r.height * 0.36};
    H.sfx('claim'); H.buzz([15, 30, 15]);
    U.burst(at.x, at.y, {n: 46, v0: 120, v1: 520, g: 620, confetti: true, colors: PAPER});
    draw(); H.navUI();
    if (rw.coins || rw.bucks) {
      const bk = !rw.coins, v = rw.coins || rw.bucks, chip = document.querySelector(`#rwS [data-${bk ? 'bucks' : 'coin'}]`);
      if (!chip || U.reduce()) return quiet();
      U.flyCoins(at, chip, v, {n: bk ? 5 : 8, bucks: bk, base: (bk ? LFProgress.bucks() : LFProgress.coins()) - v, done: quiet});
    } else if (rw.bundle) H.reveal({mats: out.got.mats, bp: [], coins: 0}, {title: 'Daily gift', sub: `${LFRewards.count(out.got)} elements`}, () => { U.refresh(); H.navUI(); });
    else if (out.case) U.road.openCase(out.case.id);
  }

  // ---------- midnight: the next one is there, whatever you are looking at ----------
  function tick() {
    clearTimeout(timer); timer = 0; if (document.hidden) return;
    timer = setTimeout(tick, 60050 - Date.now() % 6e4);           // once a minute, on the minute
    if (busy || U.$('shell').hidden || !LFProgress.tutorialDone()) return;       // (in a match it waits: Home counts again when you are back)
    if (LFDaily.mend(LFProgress.pro)) LFProgress.save();
    const now = look();
    if (now.ready !== was) { was = now.ready; U.H.navUI(); }      // (null, the first time: counted again, to be sure)
    if (row() && (!snap || snap.at !== now.at || snap.ready !== now.ready)) return draw();      // what is drawn is no longer so
    const b = row() && row().querySelector('.wait'); if (b) { const t = left(); U.setText(b.querySelector('b'), t.s); b.setAttribute('aria-label', `Next gift in ${t.say}`); }
  }
  function init() { document.addEventListener('visibilitychange', tick); tick(); }
  return {init, html, claim, tick, state: () => ({busy, was, due: !!timer})};
})());
