// The Shop (css/shop.css, on the steel of css/steel.css): the offer of the day's key art at the top; the daily deals (js/core/deals.js:
// construct cards for credits, one thing free, new at midnight); specimen cases and bundles of them; atom kits; credits for Platinum Credits and
// those for money (the App Store, in the iPhone app: js/core/store.js); and the Market's shelves still to be filled, each with its
// picture and a strip of tape over it (LF_CONFIG.market). Tapping anything opens its sheet: what it is, what is in it, its price.
// focus('bucks' | 'credits') scrolls to those two.
LFUI.add('shop', (() => {
  const U = LFUI, pic = n => `media/shop/${n}.webp?v=${/^bk-/.test(n) ? 3 : /^(cr-|hero)/.test(n) ? 2 : 1}`, P = () => LFProgress.pro, C = LF_CONFIG;
  let el = null;

  function init() {
    el = U.$('shopS'); el.classList.add('stl');
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-deal],[data-item],[data-pack],[data-cx],[data-soon]'); if (!b) return;
      U.H.unlock(); const d = b.dataset;
      if (d.deal) askDeal(+d.deal); else if (d.pack) askPack(d.pack); else if (d.cx) askOffer(d.cx); else if (d.soon) soon(b); else ask(d.item);
    });
    LFStore.start({dev: () => !!(U.dev && U.dev.on)});
    LFStore.on((what, out) => {
      if (what === 'prices') return refresh();
      if (what === 'arrived' && out) {            // a purchase finished outside the shop (on launch, or a parent approved it)
        const n = out.cases.length;
        U.H.sfx('claim'); U.H.toast(`Your ${out.item.name} arrived${n ? `: ${n} case${n === 1 ? '' : 's'} in Rewards` : out.bucks ? `: ${U.fmt(out.bucks)} ${LF_CONFIG.premium}` : ''}.`);
        refresh(); U.H.navUI();
      }
    });
    setInterval(tick, 1000);
  }

  // ---------- what's on sale ----------
  const tierOf = it => Object.keys(it.cases || {})[0] || 'small', caseCount = it => Object.values(it.cases || {}).reduce((a, b) => a + b, 0);
  const TINT = {small: 'c', large: 'a', advanced: 'v'};     // the light each case stands in
  const img = (src, cls) => `<img class="${cls}" src="${src}" alt="" draggable="false" decoding="async">`;
  const caseImg = (tier, cls = 'cs') => img(U.H ? U.H.caseIcon(tier) : '', cls);   // each tier its own case: the briefcase, the toolbox, the crate
  const fan = (tier, n, cls = '') => { const k = Math.min(n, 3); return `<span class="fan n${k} ${cls}">${Array.from({length: k}, (_, i) => caseImg(tier, 'cs f' + i)).join('')}</span>`; };   // a few of the same, one in front
  const money = it => img(pic(it.pic), 'mny');           // credits or Platinum Credits by the pile
  const atoms = (mats, cls = '') => `<span class="ats n${Object.keys(mats).length} ${cls}">${Object.entries(mats).map(([m, n]) => `<span>${U.H.atile(m)}<b>${n}</b></span>`).join('')}</span>`;
  const shadow = '<i class="gs"></i>', glint = '<i class="gl"></i>', name = k => U.H.CARDS[k].name;
  const priceLabel = (st, pr) => ({ok: pr, loading: '···', web: 'In the app', old: 'Update app'}[st] || 'Soon');
  const buyKey = (id, cls = '', gl = '') => { const st = LFStore.state(id); return `<span class="pk-buy key ${st === 'ok' ? 'green' : 'grey'} ${cls}">${st === 'ok' ? gl : ''}<b>${st === 'ok' ? U.cash(LFStore.price(id)) : priceLabel(st)}</b></span>`; };
  const says = (id) => U.esc(priceLabel(LFStore.state(id), LFStore.price(id)));
  // how far along a construct is toward its next level, as on its own panel; add: the cards about to be bought, in green
  function bar(k, add = 0) {
    const H = U.H; if (!H.ob.own[k] || H.ob.lvl[k] >= H.MAXLV) return '';
    const c = H.upCost(k), h = H.upHave(k), t = h + add, w = v => (Math.min(1, v / c) * 100).toFixed(1);
    return `<span class="pbr${h >= c ? ' up' : ''}"><i${add && t > h ? ` class="ad" style="width:${w(t)}%"` : ` style="width:${w(h)}%"`}></i>${add ? `<i style="width:${w(h)}%"></i>` : ''}<b>${t}/${c}</b></span>`;
  }
  const ago = () => { const s = Math.ceil(LFDeals.left() / 1000), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60; return h ? `${h}h ${m}m` : m ? `${m}m ${s % 60}s` : `${s}s`; };   // until the next deals

  // ---------- the page ----------
  // Each section is drawn again only when something in it has changed: building the whole page on every visit, as fast tab switching
  // does, was more than an iPhone could take.
  const was = {};
  const DRAW = {
    hero() {
      const it = C.packs.find(i => i.hero && i.cases); if (!it) return '';
      return `<button class="pk ho" type="button" data-pack="${it.id}" aria-label="${U.esc(it.name)}: ${caseCount(it)} cases, ${says(it.id)}">${img(pic('hero'), 'ho-a')}<i class="ho-l"></i>${'<i class="mo"></i>'.repeat(7)}
        <span class="ho-f"><span class="ho-n">${it.tag ? `<em class="rb">${U.esc(it.tag)}</em>` : ''}<b>${U.esc(it.name)}</b></span>${buyKey(it.id, '', glint)}</span></button>`;
    },
    deals() {
      const c = P().coins;
      return `<h2 class="bm c">Daily Deals</h2><p class="tm" aria-label="New deals in">${U.ic('clock')}<b data-left>${ago()}</b></p><div class="g3">${LFProgress.deals().map(({deal: d, gone}, i) => {
        const k = d.cards && Object.keys(d.cards)[0], n = k ? d.cards[k] : d.bundle ? C.bundles[d.bundle] : d.coins || 1, free = !d.price;
        const art = k ? `<span class="dl-c">${U.H.hexCard(k).replace(/st-\w+/, 'st-own')}</span>` : d.case ? shadow + caseImg(d.case) : d.bundle ? atoms({Na: '', Cl: '', O: ''}) : shadow + img(pic('cr-s'), 'mny');
        const what = k ? `${n} ${name(k)} card${n > 1 ? 's' : ''}` : d.case ? C.cases[d.case].name : d.bundle ? `${n} atoms` : `${n} credits`;
        const off = d.was ? Math.round((1 - d.price / d.was) * 100) : 0;
        return `<button class="dl tl t3 ${free ? 'g' : d.case ? 'v' : 'c'}${gone ? ' gone' : c < d.price ? ' poor' : ''}" type="button" data-deal="${i}"${gone ? ' disabled' : ''} aria-label="${what}: ${gone ? 'bought' : free ? 'free' : d.price + ' credits'}">
          <span class="nw">${art}${k ? bar(k) : ''}${d.case ? '' : `<b class="n">${d.coins ? '' : '×'}${n}</b>`}${off && !gone ? `<em class="sale">-${off}<u class="pc">%</u></em>` : ''}</span>
          <span class="ft">${gone ? `<span class="got">${U.ic('check')}</span>` : U.key(free ? 'green' : 'blue', free ? glint + '<b>Free</b>' : U.price('coins', d.price), 'price')}</span></button>`; }).join('')}</div>`;
    },
    cases() {
      const c = P().coins, packs = C.packs.filter(i => i.cases && !i.hero);
      return `<h2 class="bm a">Cases</h2><div class="g2">${C.shop.filter(i => i.case).map(it => `<button class="sc tl t2 ${TINT[it.case]}${c < it.price ? ' poor' : ''}" type="button" data-item="${it.id}" aria-label="${U.esc(it.name)}: ${it.price} credits">
          <span class="nw">${shadow}${caseImg(it.case)}<b class="nm">${U.esc(C.cases[it.case].short)}</b></span><span class="ft">${U.key('blue', U.price('coins', it.price), 'price')}</span></button>`).join('')}</div>
        ${packs.map(it => `<button class="pk tl t1 g" type="button" data-pack="${it.id}" aria-label="${U.esc(it.name)}: ${caseCount(it)} cases, ${says(it.id)}"><span class="nw">${shadow}${fan(tierOf(it), caseCount(it))}<b class="n">×${caseCount(it)}</b></span><span class="ft"><b class="nm">${U.esc(it.name)}</b>${buyKey(it.id)}</span></button>`).join('')}`;
    },
    atoms() {
      const c = P().coins;
      return `<h2 class="bm c">Atoms</h2><div class="g3">${C.shop.filter(i => i.mats).map(it => { const n = opensAt(it), shut = !LFProgress.kitOpen(it);   // shut: no construct it is for is open yet
        return `<button class="kt tl t3 ${it.light || 'c'}${shut ? ' shut' : c < it.price ? ' poor' : ''}" type="button" data-item="${it.id}" aria-label="${U.esc(it.name)}: ${U.esc(U.matsLine(it.mats))}, ${shut ? 'opens at Clearance ' + n : it.price + ' credits'}">
          <span class="nw">${atoms(it.mats)}<b class="nm">${U.esc(it.name)}</b></span><span class="ft">${shut ? U.key('grey', `${U.ic('lock')}<b>Clr ${n}</b>`, 'price') : U.key('blue', U.price('coins', it.price), 'price')}</span></button>`; }).join('')}</div>`;
    },
    credits() {
      const b = P().bucks;
      return `<h2 class="bm c">Credits</h2><div class="g3">${C.exchange.map(it => `<button class="cx tl t3 c${b < it.bucks ? ' poor' : ''}" type="button" data-cx="${it.id}" aria-label="${U.fmt(it.coins)} credits: ${U.fmt(it.bucks)} ${LF_CONFIG.premium}">
          <span class="nw">${shadow}${money(it)}<b class="n">${U.fmt(it.coins)}</b></span><span class="ft">${U.key('violet', U.price('bucks', it.bucks), 'price')}</span></button>`).join('')}</div>`;
    },
    bucks() {
      return `<h2 class="bm v long">${LF_CONFIG.premium}</h2><div class="g3">${C.packs.filter(i => i.bucks && !i.cases).map(it => `<button class="bkp tl t3 v" type="button" data-pack="${it.id}" aria-label="${U.esc(it.name)}: ${U.fmt(it.bucks)} ${LF_CONFIG.premium}, ${says(it.id)}">
          <span class="nw">${shadow}${money(it)}<b class="n">${U.fmt(it.bucks)}</b></span><span class="ft">${buyKey(it.id)}</span></button>`).join('')}</div>`;
    },
    market() {
      return `<h2 class="bm v">Market</h2><div class="g2 mks">${C.market.map(m => `<button class="mk" type="button" data-soon="${m.id}" aria-label="${U.esc(m.name)}: coming soon">${img(pic('p-' + m.id), 'mk-a')}<b class="nm">${U.esc(m.name)}</b><span class="tape"><b>Coming soon</b></span></button>`).join('')}</div>`;
    }
  };
  const IDS = {credits: 'shopCredits', bucks: 'shopBucks', deals: 'shopDeals', market: 'shopMarket'};
  function render() {
    if (!el) return;
    if (!el.querySelector('.wl')) {
      el.innerHTML = `<div class="pbody shopb"><div class="wl"><h1 class="hid">Shop</h1>${Object.keys(DRAW).map(k => `<section class="s-${k}"${IDS[k] ? ` id="${IDS[k]}"` : ''}></section>`).join('')}</div></div>`;
      for (const k in was) delete was[k];
    }
    for (const k in DRAW) { const h = DRAW[k](); if (h === was[k]) continue; const first = was[k] == null; was[k] = h; const s = el.querySelector('.s-' + k); s.innerHTML = h; if (first) watch(s); }
  }
  const opensAt = it => Math.min(...it.for.map(k => (LFLabs.withCard(k) || {n: 99}).n));   // the clearance a kit goes on sale at
  // the first time a shelf comes into view, what is on it steps into the light, one after the other
  let eye = null;
  function watch(s) {
    if (U.reduce() || !window.IntersectionObserver) return;
    eye = eye || new IntersectionObserver(list => { let i = 0; for (const e of list) if (e.isIntersecting) { eye.unobserve(e.target); e.target.animate([{opacity: 0, transform: 'translateY(22px) scale(.92)'}, {opacity: 1, offset: 0.5}, {opacity: 1, transform: 'none'}], {duration: 380, delay: 45 * i++, easing: 'cubic-bezier(.2,.8,.3,1.12)', fill: 'backwards'}); } }, {root: el.querySelector('.pbody'), rootMargin: '0px 0px 40px 0px'});
    for (const t of s.querySelectorAll('.tl,.mk')) eye.observe(t);
  }
  const on = () => !!(el && U.H && U.H.scr === 'shop');
  function tick() {                      // the clock over the daily deals; at midnight the new ones come in
    if (!on() || document.hidden) return;
    const b = el.querySelector('[data-left]'); if (!b) return;
    const was_ = P().deals.day; LFProgress.deals(); if (P().deals.day !== was_) { render(); U.H.navUI(); return; }
    U.setText(b, ago());
  }
  function refresh() { if (on()) render(); }
  // scroll to the Platinum Credits ('bucks') or the credits for bucks ('credits'), as the + on the Battle page's tubes do
  function focus(what) {
    const s = el && el.querySelector(what === 'credits' ? '#shopCredits' : '#shopBucks'), body = el && el.querySelector('.pbody');
    if (!s || !body) return;
    const r = s.getBoundingClientRect(), b = body.getBoundingClientRect(), k = b.height / (body.clientHeight || 1) || 1;
    body.scrollTo({top: Math.max(0, body.scrollTop + (r.top - b.top) / k - 78), behavior: U.reduce() ? 'auto' : 'smooth'});
  }

  // ---------- sheets ----------
  // o: {light, art, title, body, tone, yes, no}; resolves true when its key is pressed
  function sheet(o) {
    return new Promise(res => {
      const s = U.sheet(`<div class="sa ${o.light || 'c'}">${shadow}${o.art}</div><h2>${U.esc(o.title)}</h2>${o.body || ''}
        <div class="ka2"><button class="key grey" type="button" data-v="0">${o.no || 'Not now'}</button><button class="key ${o.tone || 'blue'}" type="button" data-v="1">${glint}${o.yes}</button></div>`, {mid: true, x: false, cls: 'shsh', onClose: v => res(!!v)});
      for (const b of s.el.querySelectorAll('[data-v]')) b.addEventListener('click', () => s.close(b.dataset.v === '1'));
      const a = s.el.querySelector('.st'); if (a && !U.reduce()) a.animate([{transform: 'translateY(14px) scale(.7)', opacity: 0}, {transform: 'none', opacity: 1}], {duration: 360, easing: 'cubic-bezier(.2,.9,.3,1.3)', fill: 'backwards'});
    });
  }
  const stand = (html, n) => `<span class="st">${html}</span>${n ? `<b class="n">${n}</b>` : ''}`;
  const poor = n => { const H = U.H; H.sfx('deny'); H.buzz(30); H.toast(`${U.fmt(n)} more credits needed`); };
  const gold = at => { if (at) U.burst(at.x, at.y, {n: 22, colors: U.CREDIT}); };

  async function askDeal(i) {
    const H = U.H, x = LFProgress.deals()[i]; if (!x || x.gone) return;
    const d = x.deal, k = d.cards && Object.keys(d.cards)[0], sel = `[data-deal="${i}"]`;
    if (P().coins < d.price) return poor(d.price - P().coins);
    if (d.price) {
      const n = k ? d.cards[k] : 1, b = k ? bar(k, n) : '';
      const yes = await sheet(k ? {light: 'c', art: stand(`<span class="dl-c">${H.hexCard(k).replace(/st-\w+/, 'st-own')}</span>`, '×' + n), title: name(k), body: b ? `<div class="sb">${b}</div>` : '', yes: U.price('coins', d.price)}
        : {light: TINT[d.case], art: stand(caseImg(d.case)), title: C.cases[d.case].name, body: U.caseInside(d.case), yes: U.price('coins', d.price)});
      if (!yes) return;
    }
    const at = cardPoint(sel), out = LFProgress.takeDeal(i); if (!out) { H.sfx('deny'); return render(); }
    H.sfx('claim'); H.buzz(15);
    if (d.coins) { U.hold(d.coins); render(); H.navUI(); return flyTo('coin', at, d.coins); }
    render(); H.navUI(); gold(at);
    if (out.case) return bought([out.case]);
    if (k) U.gain([{ic: U.cdi(k, 'own'), n: d.cards[k]}], at);
    else { H.sfx('craft'); U.gain(Object.entries(out.got.mats).map(([m, n]) => ({ic: H.atile(m), n})), at); }
  }

  async function ask(id) {
    const H = U.H, it = C.shop.find(s => s.id === id); if (!it) return;
    if (!LFProgress.kitOpen(it)) { H.sfx('deny'); H.buzz(30); H.toast(`${it.name} opens at Clearance ${opensAt(it)}`); return; }
    if (P().coins < it.price) return poor(it.price - P().coins);
    const ups = it.mats ? Object.keys(H.CARDS).filter(k => Object.keys(H.CARDS[k].need).every(m => it.mats[m])) : [];   // the constructs these atoms go into
    const yes = await sheet(it.case ? {light: TINT[it.case], art: stand(caseImg(it.case)), title: it.name, body: U.caseInside(it.case), yes: U.price('coins', it.price)}
      : {light: it.light, art: stand(atoms(it.mats, 'lg')), title: it.name, body: ups.length ? `<div class="sup" role="img" aria-label="For ${U.esc(ups.map(name).join(', '))}">${U.ic('up')}${ups.map(k => U.cdi(k)).join('')}</div>` : '', yes: U.price('coins', it.price)});
    if (!yes) return;
    const at = cardPoint(`[data-item="${id}"]`), out = LFProgress.buy(id);
    if (!out) { H.sfx('deny'); return; }
    H.sfx('claim'); H.buzz(15); render(); H.navUI(); gold(at);
    if (out.mats) { H.sfx('craft'); U.gain(Object.entries(out.mats).map(([m, n]) => ({ic: H.atile(m), n})), at); }
    if (out.case) bought([out.case]);
  }

  // credits for Platinum Credits: never the other way round
  async function askOffer(id) {
    const H = U.H, it = C.exchange.find(s => s.id === id), p = P(); if (!it) return;
    if (p.bucks < it.bucks) { H.sfx('deny'); H.buzz(30); H.toast(`${U.fmt(it.bucks - p.bucks)} more ${it.bucks - p.bucks === 1 ? LF_CONFIG.premium.slice(0, -1) : LF_CONFIG.premium} needed`); focus('bucks'); return; }
    if (!await sheet({light: 'c', art: stand(money(it)), title: `${U.fmt(it.coins)} Credits`, yes: U.price('bucks', it.bucks), tone: 'violet'})) return;
    const at = cardPoint(`[data-cx="${id}"]`), out = LFProgress.exchange(id);
    if (!out) { H.sfx('deny'); return; }
    H.sfx('claim'); H.buzz(15);
    U.hold(out.coins); render(); H.navUI();      // the credits chip shows the old balance until they land
    flyTo('coin', at, out.coins);
  }
  function flyTo(kind, at, n) {          // what you got flies up into its tube at the top of the screen
    const chip = document.querySelector(`#resbar [data-${kind}]`), land = () => { U.hold(0); U.chips(); };
    if (at && chip && n) U.flyCoins(at, chip, n, {n: Math.min(12, Math.max(5, Math.round(n / 100))), bucks: kind === 'bucks', done: land}); else land();
    if (U.reduce()) land();
  }

  async function askPack(id) {
    const H = U.H, it = LFStore.pack(id);
    if (!it) return;
    const isB = !!it.bucks && !it.cases;          // Platinum Credits, not cases
    const st = LFStore.state(id);
    if (st === 'web') { H.sfx('deny'); return H.toast('Sold in the iPhone app'); }
    if (st === 'old') { H.sfx('deny'); return H.toast('Update the app in TestFlight'); }
    if (st === 'loading') { LFStore.load(); return H.toast('Getting prices from the App Store…'); }
    if (st !== 'ok') { LFStore.load(true); H.sfx('deny'); return H.toast('The App Store isn\'t selling this right now. Try again in a little while.'); }
    if (LFStore.busy) return H.toast('Finishing your last purchase…');
    const tier = tierOf(it), n = caseCount(it), buy = `<b>${U.cash(LFStore.price(id))}</b>`;
    const yes = await sheet(isB ? {light: 'v', art: stand(money(it)), title: `${U.fmt(it.bucks)} ${LF_CONFIG.premium}`, yes: buy, tone: 'green'}
      : {light: TINT[tier], art: stand(fan(tier, n, 'lg'), n > 1 ? '×' + n : ''), title: it.name, body: U.caseInside(tier), yes: buy, tone: 'green'});
    if (!yes) return;
    const btn = el && el.querySelector(`[data-pack="${id}"]`);
    if (btn) btn.classList.add('wait');
    const r = await LFStore.buy(id);
    if (btn) btn.classList.remove('wait');
    if (r.status === 'ok' && r.out) {
      if (r.out.dup) { refresh(); return; }
      H.sfx('claim'); H.buzz(20);
      if (isB) {                                 // they fly into their chip
        const at = cardPoint(`[data-pack="${id}"]`), got = r.out.bucks || 0;
        U.hold(0, got); render(); H.navUI(); U.confetti();
        flyTo('bucks', at, got);
        return;
      }
      render(); H.navUI();
      U.confetti();
      bought(r.out.cases);
      return;
    }
    if (r.status === 'cancelled') return;
    if (r.status === 'pending') return H.toast(`Waiting for approval. Your ${isB ? LF_CONFIG.premium : 'cases'} arrive as soon as the purchase is approved.`);
    if (r.status === 'busy') return H.toast('Finishing your last purchase…');
    H.sfx('deny'); H.buzz(30);
    H.toast(r.status === 'unavailable' ? 'The App Store isn\'t selling this right now.' : 'The purchase didn\'t go through. You weren\'t charged.');
  }
  function soon(b) {                     // a shelf still to be filled: its tape is tugged, and holds
    U.H.sfx('tick'); U.H.buzz(8); if (U.reduce()) return;
    const t = b.querySelector('.tape'); t.animate([{transform: 'rotate(-9deg)'}, {transform: 'rotate(-5deg) scale(1.07)', offset: 0.25}, {transform: 'rotate(-12deg) scale(1.02)', offset: 0.5}, {transform: 'rotate(-8deg)', offset: 0.75}, {transform: 'rotate(-9deg)'}], {duration: 420, easing: 'ease-out'});
  }
  const cardPoint = sel => { const b = el && el.querySelector(sel); if (!b) return null; const r = b.getBoundingClientRect(); return {x: r.left + r.width / 2, y: r.top + r.height * 0.35}; };

  // after buying cases: they're on the shelf; open one now or later
  async function bought(list) {
    if (!list || !list.length) return;
    const n = list.length, tier = list[0].tier, K = C.cases[tier]; U.H.warmCase();
    const yes = await sheet({light: TINT[tier], art: stand(n > 1 ? fan(tier, n, 'lg') : caseImg(tier), n > 1 ? '×' + n : ''), title: n > 1 ? `${n} ${K.short}s` : K.name, tone: 'orange', yes: '<b>Open</b>', no: 'Later'});
    if (yes) U.openCase(list[0].id, () => { refresh(); U.H.navUI(); });
  }
  return {init, render, refresh, focus};
})());
