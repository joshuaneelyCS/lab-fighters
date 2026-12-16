// The Bad Pass's own screen, opened from the gold pass on Home. The hand comes down from the top with the pass (js/ui/pass.js, the
// same one as on Home, in .bp-hero); under it your tier and its points; then every tier, one under the other: the free reward on
// the left, the Bad one on the right, the line down the middle filled as far as you are. Pictures and numbers, no descriptions.
// Tapping a ready one pays it out at once, as on the road (js/ui/road.js). The gold button unlocks the Bad lane for U-Bucks.
// What each tier gives, what a match earns and the price: LF_CONFIG.pass. The rules: js/core/pass.js.
LFUI.add('badpass', (() => {
  const U = LFUI, P = () => LFPass, C = () => LF_CONFIG.pass;
  let el = null, body = null, keepTop = null, asking = false;
  const skin = id => (LF_CONFIG.skins || []).find(s => s.id === id) || {id, name: id};
  function init() {
    el = U.$('bpS');
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-back],[data-lane],[data-buy],[data-bucks]'); if (!b) return;
      U.H.unlock(); U.H.buzz(6);
      if (b.dataset.back != null) return U.H.page('home');
      if (b.dataset.bucks != null) return shop();
      if (b.dataset.buy != null) return buy();
      tap(b.dataset.lane, +b.dataset.n, b);
    });
  }
  const shop = () => { U.H.page('shop'); requestAnimationFrame(() => U.shop.focus('bucks')); };

  // ---------- the page ----------
  const qty = r => r.coins ? U.fmt(r.coins) : r.bucks ? U.fmt(r.bucks) : r.bundle ? '×' + (LF_CONFIG.bundles[r.bundle] || LF_CONFIG.bundles.elements) : r.skin ? U.esc(skin(r.skin).name) : '';
  const icon = r => r.skin ? `<span class="bp-bot ${r.skin}"></span>` : r.bucks ? `<span class="rwic bk">${U.ic('bucks')}</span>` : U.rwIcon(r);
  const title = r => r.skin ? `${skin(r.skin).name} robot` : r.bucks ? `${r.bucks} U-Bucks` : LFMilestones.describe(r).title;
  const SAY = {claimed: 'claimed', ready: 'ready to claim', shut: 'unlock the Bad Pass to claim', locked: 'not reached yet'};
  function cell(lane, n, pro) {
    const r = P().reward(lane, n); if (!r) return '<span></span>';
    const s = P().stateOf(pro, lane, n), q = qty(r);
    return `<button class="bpc ${lane} ${s}${r.skin ? ' sk' : ''}" type="button" data-lane="${lane}" data-n="${n}" aria-label="Tier ${n}, ${lane === 'b' ? 'Bad' : 'free'}: ${U.esc(title(r))}, ${SAY[s]}">` +
      `${icon(r)}<span class="tx">${q ? `<b>${q}</b>` : ''}${s === 'ready' ? '<i class="cl">Claim</i>' : ''}</span>${s === 'ready' ? '' : `<span class="st">${U.ic(s === 'claimed' ? 'check' : 'lock')}</span>`}</button>`;
  }
  function render(keep) {              // keep: stay where you were scrolled (after a claim); otherwise open at where you are
    if (!el) return;
    const pro = LFProgress.pro, a = P().at(pro), rows = [], k = keep === true, top = !k ? null : body && body.clientHeight ? body.scrollTop : keepTop;
    for (let n = 1; n <= a.top; n++) rows.push(`<div class="bpr${n <= a.tier ? ' in' : ''}${n === a.tier ? ' at' : ''}" data-t="${n}">${cell('f', n, pro)}<span class="or">${n}</span>${cell('b', n, pro)}</div>`);
    const chip = (kind, v, name) => `<span class="cchip ${kind}" data-${kind}${kind === 'bucks' ? ' role="button" tabindex="0"' : ''} aria-label="${name}">${U.ic(kind)}<b data-short="6">${U.short(v)}</b></span>`;
    const html = {
      top: `<button class="rw-back" type="button" data-back aria-label="Back to Battle">${U.ic('arr')}</button><h1>Bad Pass</h1><span class="bp-cash">${chip('coin', pro.coins, 'Credits')}${chip('bucks', pro.bucks, 'U-Bucks. Open the Shop')}</span>`,
      bar: `<span class="or">${a.tier}</span><span class="bp-fill" role="progressbar" aria-label="Points to the next tier" aria-valuemin="0" aria-valuemax="${a.need}" aria-valuenow="${a.into}"><i style="width:${a.into / a.need * 100}%"></i><b>${a.max ? 'MAX' : `${a.into}/${a.need}`}</b></span><span class="or nx">${a.max ? U.ic('check') : a.tier + 1}</span>`,
      body: `<div class="bp-road${a.own ? ' own' : ''}"><span class="ln"><i></i></span>${rows.join('')}</div>`,
      buy: a.own ? '' : `<button class="bp-buy" type="button" data-buy aria-label="Unlock the Bad Pass: ${C().price} U-Bucks"><span>Unlock</span><span class="pr">${U.ic('bucks')}${U.fmt(C().price)}</span></button>`
    };
    if (!el.querySelector('.bp-hero')) {   // the frame, once: the hand hangs in it, so it stays while the rest is drawn again
      el.innerHTML = `<div class="bp-top"><div class="bp-head"></div><div class="bp-hero" aria-hidden="true"></div></div><div class="bp-bar"></div><div class="bp-lanes" aria-hidden="true"><span class="f">Free</span><span class="b">${U.ic('pass')}Bad</span></div><div class="pbody" id="bpB"></div><div class="bp-foot"></div>`;
      body = U.$('bpB'); body.addEventListener('scroll', () => { if (body.clientHeight) keepTop = body.scrollTop; }, {passive: true});
    }
    el.classList.toggle('own', a.own);
    el.querySelector('.bp-head').innerHTML = html.top; el.querySelector('.bp-bar').innerHTML = html.bar; body.innerHTML = html.body; el.querySelector('.bp-foot').innerHTML = html.buy;
    U.chips();
    if (top != null) body.scrollTop = top;
    // the line down the middle: full to your tier, and as far towards the next as your points
    const R = [...body.querySelectorAll('.bpr')], me = R[a.tier - 1], nx = R[a.tier]; if (!me) return;
    const mid = r => r.offsetTop + r.offsetHeight / 2, y0 = mid(R[0]), ln = body.querySelector('.ln');
    ln.style.top = y0 + 'px'; ln.style.height = mid(R[R.length - 1]) - y0 + 'px';
    ln.firstChild.style.height = mid(me) - y0 + (nx ? (mid(nx) - mid(me)) * a.into / a.need : 0) + 'px';
    if (top == null) {               // your tier in the middle of what can be seen of the list: above the gold button, or the bar
      const foot = el.querySelector('.bp-buy') || U.$('nav'), see = foot.getBoundingClientRect().top - body.getBoundingClientRect().top;
      body.scrollTop = a.tier < 3 ? 0 : mid(me) - see / 2;
    }
  }
  const rowOf = (lane, n) => body && body.querySelector(`[data-lane="${lane}"][data-n="${n}"]`);

  // ---------- claiming ----------
  function tap(lane, n, b) {
    const s = P().stateOf(LFProgress.pro, lane, n);
    if (s === 'ready') return claim(lane, n);
    if (s === 'claimed') return;
    if (lane === 'b' && !P().at(LFProgress.pro).own) return buy();
    U.H.sfx('deny'); b.classList.remove('no'); void b.offsetWidth; b.classList.add('no');   // not there yet: it shakes its head
  }
  function claim(lane, n) {             // paid at once, then shown: credits and bucks fly to your balance, elements and cases open in the reveal
    const H = U.H, out = LFProgress.claimPass(lane, n);
    if (!out) { H.sfx('deny'); return render(true); }
    H.sfx('claim'); H.buzz([15, 30, 15]);
    const b = rowOf(lane, n), ic = b && b.firstElementChild, r = ic ? ic.getBoundingClientRect() : {left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0};
    const pt = {x: r.left + r.width / 2, y: r.top + r.height / 2}, rw = out.reward;
    if (rw.coins || rw.bucks) {
      const bk = !!rw.bucks, v = rw.coins || rw.bucks;
      U.burst(pt.x, pt.y, {n: 30, colors: bk ? U.BUCKS : U.CREDIT});
      U.hold(bk ? 0 : v, bk ? v : 0); render(true);   // the chip shows the old balance until it lands
      U.flyCoins(pt, el.querySelector(bk ? '[data-bucks]' : '[data-coin]'), v, {n: bk ? 6 : 10, bucks: bk, base: (bk ? LFProgress.bucks() : LFProgress.coins()) - v, done: () => { U.hold(0); U.chips(); }});
      if (U.reduce()) { U.hold(0); U.chips(); }
    } else {
      render(true);
      if (rw.bundle) H.reveal({mats: out.got.mats, bp: [], coins: 0}, {title: LFMilestones.describe(rw).title, sub: `${LFRewards.count(out.got)} elements`}, () => { U.refresh(); H.navUI(); });
      else if (rw.case) U.openCase(out.case.id, () => { render(true); H.navUI(); });
      else if (rw.skin) fresh(out.skin);
    }
    H.navUI();
  }
  function fresh(s) {                   // a robot colour of your own: your robot in it, showing off, and a button to wear it
    if (!s) return;
    const sh = U.sheet(`<div class="bp-new" style="--sk:${s.col}"><span class="rays"></span><canvas aria-hidden="true"></canvas><span class="bp-bot ${s.id}"></span></div><h2>${U.esc(s.name)}</h2>
      <div class="acts two"><button class="pbtn glass" type="button" data-v="0">Later</button><button class="pbtn orange" type="button" data-v="1">Wear it</button></div>`, {mid: true, x: false, cls: 'bpsh', onClose: () => setTimeout(() => { if (run) run.stop(); U.drop(sh.el); }, 220)});
    const box = sh.el.querySelector('.bp-new'), A = window.LFAvatar, st = A && A.ok ? A.stage(box.querySelector('canvas')) : null; let run = null;
    if (st) {
      run = A.play(st, t => ({views: [{cam: A.orbit([0, 2, 24], 60, -0.28, 0.13, 28), floor: [{at: [0, 0], r: 23, col: [1, 0.8, 0.38, 0.3], ring: 0.45}], figs: [{pose: A.pose(LFProgress.pro.cele, t), suit: A.suit(s.id), rim: [0.45, 0.36, 0.17]}]}]}), {still: 1.4});
      st.ready.then(ok => { if (ok) box.classList.add('live'); });
    }
    U.H.sfx('promo'); U.confetti();
    for (const b of sh.el.querySelectorAll('[data-v]')) b.addEventListener('click', () => {
      if (b.dataset.v === '1' && LFProgress.setSkin(s.id)) { U.H.sfx('tick'); U.H.buzz(10); if (typeof HOMEBOT !== 'undefined') HOMEBOT.draw(); }
      sh.close();
    });
  }

  // ---------- the Bad lane ----------
  // What the lane's cases can hold, and how likely: shown before any U-Bucks are spent, or bought, on it (the App Store asks for
  // that wherever what you pay for is drawn at random). Straight from LF_CONFIG.cases, which the cases themselves are drawn from.
  function odds() {
    const n = {}, K = LF_CONFIG.cases, r = a => `${a[0]}–${a[1]}`, pc = p => `${Math.round(p * 100)}<u>%</u>`;   // (u: the game's letters have no % of their own)
    for (const t of C().tiers) { const c = t[1] && t[1].case; if (c) n[c] = (n[c] || 0) + 1; }
    const L = Object.keys(K).filter(k => n[k]); if (!L.length) return '';
    const head = [[U.ic('coin'), 'Credits'], [U.H.atile('Na'), 'Elements'], [U.ic('bp'), 'Blueprint'], [U.ic('bucks'), 'U-Bucks']];
    return `<table class="bp-odds"><caption>Case odds</caption><thead><tr><td></td>${head.map(([i, t]) => `<th scope="col">${i}<span>${t}</span></th>`).join('')}</tr></thead><tbody>${L.map(k => { const c = K[k];
      return `<tr data-case="${k}"><th scope="row" aria-label="${n[k]} × ${U.esc(c.name)}">${U.caseImg(k)}<i>×${n[k]}</i></th><td>${r(c.coins)}</td><td>${r(c.elements)}</td><td>${c.bp ? pc(c.bp) : '–'}</td><td>${c.bucks ? `${pc(c.bucks.p)}<small>${r(c.bucks.n)}</small>` : '–'}</td></tr>`; }).join('')}</tbody></table>
      <p class="bp-fine">No blueprint left? Elements instead.</p>`;
  }
  const ask = short => new Promise(res => {
    const s = U.sheet(`<h2>Unlock the Bad Pass?</h2><p class="bp-cost" aria-label="${C().price} U-Bucks">${U.ic('bucks')}${U.fmt(C().price)}</p>${odds()}
      <div class="acts two"><button class="pbtn glass" type="button" data-v="0">Not now</button><button class="pbtn orange" type="button" data-v="1">${short ? 'Get U-Bucks' : 'Unlock'}</button></div>`, {mid: true, x: false, cls: 'bpsh', onClose: v => res(!!v)});
    for (const b of s.el.querySelectorAll('[data-v]')) b.addEventListener('click', () => s.close(b.dataset.v === '1'));
  });
  async function buy() {
    if (asking || P().at(LFProgress.pro).own) return;
    const short = LFProgress.bucks() < C().price; asking = true;
    const yes = await ask(short); asking = false;
    if (!yes) return;
    if (short) return shop();
    if (!LFProgress.buyPass()) { U.H.sfx('deny'); return render(true); }
    U.H.sfx('promo'); U.H.buzz([30, 60, 30, 60, 50]);
    render(true); U.H.navUI(); U.confetti(); U.pass.unlocked();
    const road = body.querySelector('.bp-road'); road.classList.add('just'); setTimeout(() => road.classList.remove('just'), 1500);   // a shine runs over the lane as it opens
  }
  return {init, render, refresh() { if (el && U.H.scr === 'pass') render(true); }, claim, buy};
})());
