// The Shop (css/shop.css): everything in it stands on one dark concrete floor, lit magenta from behind (the owner's floor and concept
// art; the pictures are tools/shop/floor.py's). The offer with its key art at the top; the daily deals (js/core/deals.js: construct cards
// for credits, one thing free, new at midnight); specimen cases for Platinum Credits, and a bundle of them; atom kits; credits for
// Platinum Credits and those for money (the App Store, in the iPhone app: js/core/store.js); and the Market, still to come
// (LF_CONFIG.market). Tapping anything opens its sheet: a picture of it and its price.
// focus('bucks' | 'credits') scrolls to those two.
// Its sounds are the owner's (2026-12-17): their purchase sound for anything bought, and the plain button click for everything else
// (what you tap, the free deal, too little to pay with, a lock).
LFUI.add('shop', (() => {
  const U = LFUI, PV = 6, pic = n => `media/shop/${n}.webp?v=${PV}`, P = () => LFProgress.pro, C = LF_CONFIG;
  let el = null;

  function init() {
    el = U.$('shopS'); el.classList.add('stl', 'dusk');
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-deal],[data-item],[data-pack],[data-cx],[data-soon]'); if (!b) return;
      U.H.unlock(); const d = b.dataset;
      if (d.deal) askDeal(+d.deal); else if (d.pack) askPack(d.pack); else if (d.cx) askOffer(d.cx); else if (d.soon) soon(b); else ask(d.item);
    });
    LFStore.start({dev: () => !!(U.dev && U.dev.on)});
    LFStore.on((what, out) => {
      if (what === 'prices') return refresh();
      if (what === 'buying') return waiting();
      if (what === 'arrived' && out) {            // a purchase finished outside the shop (on launch, or a parent approved it)
        U.H.play('buy'); U.H.toast(`Your ${out.item.name} arrived${out.bucks ? `: ${U.fmt(out.bucks)} ${LF_CONFIG.premium}` : ''}.`);
        const n = out.bucks || 0; if (n && on()) U.hold(0, n); refresh(); U.H.navUI(); if (n && on()) flyTo('bucks', {x: innerWidth / 2, y: innerHeight * 0.45}, n); U.openLeft();
      }
    });
    setInterval(tick, 1000);
  }

  // ---------- what's on sale ----------
  const tierOf = it => Object.keys(it.cases || {})[0] || 'small', caseCount = it => Object.values(it.cases || {}).reduce((a, b) => a + b, 0);
  const img = (n, cls = 'pic') => `<img class="${cls}" src="${pic(n)}" alt="" draggable="false" decoding="async">`;   // a thing with its own shade and reflection: it stands on whatever floor is behind it
  const card = k => `<span class="pic crd" style="--rc:${LFRarity.of(k).col}">${U.cdi(k, 'own')}<span class="rf">${U.cdi(k, 'own')}</span></span>`;   // a construct's card, the one the Lab has, standing on the floor like everything else: its light and its reflection there (.rf) are css/shop.css's
  const gets = it => U.fmt(it.coins);    // the credits an exchange gives: the same at every level
  const casePic = (tier, n = 1) => n > 2 && tier === 'small' ? 'c-trio' : n > 1 && tier === 'large' ? 'c-duo' : 'c-' + tier;
  const counts = mats => `<span class="qs n${Object.keys(mats).length}">${Object.values(mats).map(n => `<b>${n}</b>`).join('')}</span>`;   // how many of each atom, under it
  const glint = '<i class="gl"></i>', name = k => U.H.CARDS[k].name, fit = t => t.length > 12 ? ' sm' : '';
  const priceLabel = (st, pr) => ({ok: pr, loading: '···', web: 'In the app', old: 'Update app'}[st] || 'Soon');
  const buyKey = (id, cls = '', gl = '') => { const st = LFStore.state(id); return `<span class="pk-buy key ${st === 'ok' ? 'g' : 'd'} ${cls}">${st === 'ok' ? gl : ''}<b>${st === 'ok' ? U.cash(LFStore.price(id)) : priceLabel(st)}</b></span>`; };
  const says = (id) => U.esc(priceLabel(LFStore.state(id), LFStore.price(id)));
  const ago = () => { const s = Math.ceil(LFDeals.left() / 1000), h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60; return h ? `${h}h ${m}m` : m ? `${m}m ${s % 60}s` : `${s}s`; };   // until the next deals

  // ---------- the page ----------
  // Each section is drawn again only when something in it has changed: building the whole page on every visit, as fast tab switching
  // does, was more than an iPhone could take.
  const was = {};
  const head = (t, right = '') => `<header class="sech"><h2>${t}</h2>${right}</header>`;
  const shelf = (kind, tiles) => { let h = ''; const n = kind === 'r3' ? 3 : 2; for (let i = 0; i < tiles.length; i += n) h += `<div class="bay ${kind}">${tiles.slice(i, i + n).join('')}</div>`; return h; };   // a row of things on one stretch of floor
  const DRAW = {
    hero() {
      const it = C.packs.find(i => i.hero && i.cases); if (!it) return '';
      return `<button class="pk ho" type="button" data-pack="${it.id}" aria-label="${U.esc(it.name)}: ${caseCount(it)} cases, ${says(it.id)}">${img('hero', 'ho-a')}<i class="ho-l"></i>${'<i class="mo"></i>'.repeat(6)}
        <span class="ho-f"><span class="ho-n">${it.tag ? `<em class="rb">${U.esc(it.tag)}</em>` : ''}<b>${U.esc(it.name)}</b></span>${buyKey(it.id, '', glint)}</span></button>`;
    },
    deals() {
      const c = P().coins;
      return head('Daily Deals', `<p class="tm"><span>Resets in</span> <b data-left>${ago()}</b></p>`) + shelf('r3', LFProgress.deals().map(({deal: d, gone}, i) => {
        const k = d.cards && Object.keys(d.cards)[0], n = k ? d.cards[k] : d.bundle ? LFRewards.atomsIn(d.bundle, P().xp) : d.coins ? LFProgress.pays(d.coins) : 1, free = !d.price, off = d.was ? Math.round((1 - d.price / d.was) * 100) : 0;
        const nm = k ? name(k) : d.bundle ? 'Atoms' : 'Credits', what = k ? `${n} ${name(k)} card${n > 1 ? 's' : ''}` : `${n} ${d.bundle ? 'atoms' : 'credits'}`;
        return `<button class="dl tl${free ? ' free' : ''}${gone ? ' gone' : c < d.price ? ' poor' : ''}" type="button" data-deal="${i}"${gone ? ' disabled' : ''} aria-label="${what}: ${gone ? 'claimed' : free ? 'free' : U.fmt(d.price) + ' credits'}">
          ${k ? card(k) : img(d.bundle ? 'a-mix' : 'cr-s')}<b class="n">${d.coins ? U.fmt(n) : '×' + n}</b>${off && !gone ? `<em class="sale">-${off}%</em>` : ''}<b class="nm${fit(nm)}"${k ? ` style="color:${LFRarity.of(k).col}"` : ''}>${nm}</b>
          ${gone ? U.key('d', `${U.ic('check')}<b>Claimed</b>`, 'got') : U.key(free ? 'g' : 'v', free ? glint + '<b>Free</b>' : U.price('coins', d.price), 'price')}</button>`; }));
    },
    cases() {
      const b = P().bucks, packs = C.packs.filter(i => i.cases && !i.hero);
      return head('Cases') + shelf('r2', C.shop.filter(i => i.case).map(it => `<button class="sc tl${b < it.price ? ' poor' : ''}" type="button" data-item="${it.id}" aria-label="${U.esc(it.name)}: ${it.price} ${C.premium}">
          ${img(casePic(it.case))}<b class="nm">${U.esc(C.cases[it.case].short)}</b>${U.key('p', U.price('bucks', it.price), 'price')}</button>`)) +
        packs.map(it => `<div class="bay r1"><button class="pk tl" type="button" data-pack="${it.id}" aria-label="${U.esc(it.name)}: ${caseCount(it)} cases, ${says(it.id)}">${img(casePic(tierOf(it), caseCount(it)))}<b class="n">×${caseCount(it)}</b><span class="ft"><b class="nm">${U.esc(it.name)}</b>${buyKey(it.id)}</span></button></div>`).join('');
    },
    atoms() {
      const c = P().coins;
      return head('Atoms') + shelf('r3', C.shop.filter(i => i.mats).map(it => { const n = opensAt(it), shut = !LFProgress.kitOpen(it);   // shut: no construct it is for is open yet
        return `<button class="kt tl${shut ? ' shut' : c < LFProgress.price(it) ? ' poor' : ''}" type="button" data-item="${it.id}" aria-label="${U.esc(it.name)}: ${U.esc(U.matsLine(LFProgress.kitMats(it)))}, ${shut ? 'opens at Clearance ' + n : U.fmt(LFProgress.price(it)) + ' credits'}">
          ${img(it.pic)}${counts(LFProgress.kitMats(it))}<b class="nm">${U.esc(it.name)}</b>${shut ? U.key('d', `${U.ic('lock')}<b>Clr ${n}</b>`, 'price') : U.key('v', U.price('coins', LFProgress.price(it)), 'price')}</button>`; }));
    },
    credits() {
      const b = P().bucks;
      return head('Credits') + shelf('r3', C.exchange.map(it => `<button class="cx tl${b < it.bucks ? ' poor' : ''}" type="button" data-cx="${it.id}" aria-label="${gets(it)} credits: ${U.fmt(it.bucks)} ${C.premium}">
          ${img(it.pic)}<b class="nm amt">${gets(it)}</b>${U.key('p', U.price('bucks', it.bucks), 'price')}</button>`));
    },
    bucks() {
      const list = C.packs.filter(i => i.bucks && !i.cases), long = Math.max(...list.map(it => LFStore.state(it.id) === 'ok' ? LFStore.price(it.id).length : 0));   // how long the longest price is, in the player's own currency
      return head(C.premium) + shelf(slim.matches || long > 10 ? 'r2' : 'r3', list.map(it => `<button class="bkp tl${long > 7 ? ' lp' : ''}" type="button" data-pack="${it.id}" aria-label="${U.esc(it.name)}: ${U.fmt(it.bucks)} ${C.premium}, ${says(it.id)}">
          <b class="nm amt">${U.fmt(it.bucks)}</b>${img(it.pic)}<b class="nm${it.name.length > 14 ? ' xs' : fit(it.name)}">${U.esc(it.name)}</b>${buyKey(it.id)}</button>`));
    },
    market() {
      return head('Market', '<p class="tm"><span>Coming soon</span></p>') + `<div class="mks">${C.market.map(m => `<button class="mk" type="button" data-soon="${m.id}" aria-label="${U.esc(m.name)}: coming soon">${img('p-' + m.id, 'mk-a')}<b class="nm">${U.esc(m.name)}</b>${U.ic('lock')}</button>`).join('')}</div>`;
    }
  };
  const slim = matchMedia('(max-width:359px)'); slim.addEventListener('change', () => refresh());   // too narrow for three packs side by side
  const IDS = {credits: 'shopCredits', bucks: 'shopBucks', deals: 'shopDeals', market: 'shopMarket'};
  function render() {
    if (!el) return;
    if (!el.querySelector('.wl')) {
      el.innerHTML = `<div class="pbody shopb"><div class="wl"><h1 class="hid">Shop</h1>${Object.keys(DRAW).map(k => `<section class="s-${k}"${IDS[k] ? ` id="${IDS[k]}"` : ''}></section>`).join('')}</div></div>`;
      for (const k in was) delete was[k];
    }
    for (const k in DRAW) { const h = DRAW[k](); if (h === was[k]) continue; const first = was[k] == null; was[k] = h; const s = el.querySelector('.s-' + k); s.innerHTML = h; if (first) watch(s); }
    waiting();
  }
  // what costs money can't be bought while the App Store isn't selling it (a tap says why), nor while another purchase is open: the one being bought turns, the rest wait
  function waiting() {
    const now = LFStore.buying; if (!el) return;
    for (const b of el.querySelectorAll('[data-pack]')) { const id = b.dataset.pack; b.disabled = !!now; b.classList.toggle('pk-wait', id === now); b.setAttribute('aria-busy', id === now); b.setAttribute('aria-disabled', !!now || LFStore.state(id) !== 'ok'); }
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

  // ---------- sheets: the thing on its floor, how much of it, and its price. The X or a tap outside puts it away ----------
  // o: {art: its picture, or card: a construct, n: how many, title: what it is (said, not written: the picture shows it), tone: its key's colour, yes, cases: {tier: n} if it
  // sells cases (their odds are behind the small i)}; resolves true when its key is pressed
  function sheet(o) {
    return new Promise(res => {
      const s = U.sheet(`<div class="stg">${o.card ? card(o.card) : img(o.art, 'pic' + (/^c-(trio|duo)/.test(o.art) ? ' wide' : ''))}${o.n ? `<b class="n">${o.n}</b>` : ''}</div>
        <div class="ka2 one"><button class="key ${o.tone || 'v'}" type="button" data-v="1" data-buy>${glint}${o.yes}</button></div>`, {mid: true, cls: 'shsh dusk buy', onClose: v => res(!!v)});
      if (o.cases) U.odds(s, s.el.querySelector('.stg'), o.cases);
      s.el.setAttribute('aria-label', o.title); s.el.querySelector('[data-v]').addEventListener('click', () => s.close(true));
      const a = s.el.querySelector('.stg .pic'); if (a && !U.reduce()) a.animate([{transform: 'translateY(-16px) scale(1.06)', opacity: 0}, {transform: 'none', opacity: 1}], {duration: 320, easing: 'cubic-bezier(.3,.9,.3,1)', fill: 'backwards'});
    });
  }
  const refuse = t => { const H = U.H; H.sfx('tick'); H.buzz(30); H.toast(t); };
  // too little to pay with: it takes you to where more is sold (credits are paid for in Platinum Credits: without enough for any, to those)
  const poor = n => { refuse(`${U.fmt(n)} more credits needed`); focus(C.exchange.some(x => x.bucks <= P().bucks) ? 'credits' : 'bucks'); };
  const poorB = n => { refuse(`${U.fmt(n)} more ${C.premium} needed`); focus('bucks'); };
  const paid = () => U.H.play('buy', {own: true});   // the price pressed, and it's yours
  const gold = (at, colors = U.CREDIT) => { if (at) U.burst(at.x, at.y, {n: 22, colors}); };

  const atoms = mats => Object.entries(mats).map(([k, n]) => ({kind: 'atom', k, n}));   // into the Laboratory (js/ui/haul.js), as a deal's cards do
  async function askDeal(i) {
    const H = U.H, x = LFProgress.deals()[i]; if (!x || x.gone) return;
    const d = x.deal, k = d.cards && Object.keys(d.cards)[0], sel = `[data-deal="${i}"]`;
    if (P().coins < d.price) return poor(d.price - P().coins);
    if (d.price) {
      const n = d.cards[k], yes = await sheet({card: k, n: '×' + n, title: `${n} ${name(k)} card${n > 1 ? 's' : ''}`, yes: U.price('coins', d.price)});
      if (!yes) return;
    }
    const at = cardPoint(sel), out = LFProgress.takeDeal(i); if (!out) { H.sfx('tick'); return render(); }
    if (d.price) paid(); else H.sfx('tick');
    H.buzz(15);
    if (d.coins) { U.hold(out.got.coins); render(); H.navUI(); return flyTo('coin', at, out.got.coins); }
    render(); H.navUI(); gold(at);
    U.haul.deal(k ? [{kind: 'card', k, n: d.cards[k]}] : atoms(out.got.mats));
  }

  async function ask(id) {
    const H = U.H, it = C.shop.find(s => s.id === id); if (!it) return;
    if (!LFProgress.kitOpen(it)) return refuse(`${it.name} opens at Clearance ${opensAt(it)}`);
    const plat = it.pay === 'bucks', has = plat ? P().bucks : P().coins, cost = LFProgress.price(it);
    if (has < cost) return (plat ? poorB : poor)(cost - has);
    if (it.case) H.warmCase();
    const yes = await sheet({art: it.case ? casePic(it.case) : it.pic, title: it.mats ? `${it.name}: ${U.matsLine(LFProgress.kitMats(it))}` : it.name, yes: U.price(plat ? 'bucks' : 'coins', cost), tone: plat ? 'p' : 'v', cases: it.case && {[it.case]: 1}});
    if (!yes) return;
    const at = cardPoint(`[data-item="${id}"]`), out = LFProgress.buy(id);
    if (!out) { H.sfx('tick'); return; }
    paid(); H.buzz(15); render(); H.navUI();
    if (out.case) return opened([out.case]);
    gold(at, plat ? U.BUCKS : U.CREDIT);
    if (out.mats) U.haul.deal(atoms(out.mats));
  }

  // credits for Platinum Credits: never the other way round
  async function askOffer(id) {
    const H = U.H, it = C.exchange.find(s => s.id === id), p = P(); if (!it) return;
    if (p.bucks < it.bucks) return poorB(it.bucks - p.bucks);
    if (!await sheet({art: it.pic, n: gets(it), title: `${gets(it)} Credits`, yes: U.price('bucks', it.bucks), tone: 'p'})) return;
    const at = cardPoint(`[data-cx="${id}"]`), out = LFProgress.exchange(id);
    if (!out) { H.sfx('tick'); return; }
    paid(); H.buzz(15);
    U.hold(out.coins); render(); H.navUI();      // the credits chip shows the old balance until they land
    flyTo('coin', at, out.coins);
  }
  function flyTo(kind, at, n) {          // what you got flies up into its tube at the top of the screen
    const chip = document.querySelector(`#resbar [data-${kind}]`), land = () => { U.hold(0); U.chips(); };
    if (at && chip && n) U.flyCoins(at, chip, n, {n: Math.min(12, Math.max(5, Math.round(n / 100))), bucks: kind === 'bucks', done: land}); else land();
    if (U.reduce()) land();
  }

  const LEAD = 450;                      // ms of the purchase sound heard before Apple's sheet is asked for: the sheet fades the game's sound out
  async function askPack(id) {
    const H = U.H, it = LFStore.pack(id);
    if (!it) return;
    const isB = !!it.bucks && !it.cases;          // Platinum Credits, not cases
    const st = LFStore.state(id);
    if (st === 'web') { H.sfx('tick'); return H.toast('Sold in the iPhone app'); }
    if (st === 'old') { H.sfx('tick'); return H.toast('Update the app in TestFlight'); }
    if (st === 'loading') { LFStore.load(); return H.toast('Getting prices from the App Store…'); }
    if (st !== 'ok') { LFStore.load(true); H.sfx('tick'); return H.toast('The App Store isn\'t selling this right now. Try again in a little while.'); }
    if (LFStore.busy) return H.toast('Finishing your last purchase…');
    const tier = tierOf(it), n = caseCount(it), buy = `<b>${U.cash(LFStore.price(id))}</b>`;
    if (!isB) H.warmCase();
    const yes = await sheet(isB ? {art: it.pic, n: U.fmt(it.bucks), title: `${U.fmt(it.bucks)} ${LF_CONFIG.premium}`, yes: buy, tone: 'g'} : {art: casePic(tier, n), n: n > 1 ? '×' + n : '', title: it.name, yes: buy, tone: 'g', cases: it.cases});
    if (!yes) return;
    const r = await LFStore.buy(id, paid() ? LEAD : 0);   // the purchase sound, then Apple's sheet (its key turns meanwhile: waiting())
    if (r.status === 'ok' && r.out) {
      if (r.out.dup) { refresh(); return; }
      H.buzz(20);                                // (heard already, as the price was pressed)
      if (isB) {                                 // they fly into their chip
        const at = cardPoint(`[data-pack="${id}"]`), got = r.out.bucks || 0;
        U.hold(0, got); render(); H.navUI(); U.confetti();
        flyTo('bucks', at, got);
        return;
      }
      render(); H.navUI(); opened(r.out.cases);
      return;
    }
    if (r.status === 'cancelled') return;
    if (r.status === 'pending') return H.toast(`Waiting for approval. Your ${isB ? LF_CONFIG.premium : 'cases'} arrive as soon as the purchase is approved.`);
    if (r.status === 'busy') return H.toast('Finishing your last purchase…');
    H.sfx('tick'); H.buzz(30);
    H.toast(r.status === 'unavailable' ? 'The App Store isn\'t selling this right now.' : 'The purchase didn\'t go through. You weren\'t charged.');
  }
  function soon(b) {                     // not here yet: its lock rattles, and holds
    U.H.sfx('tick'); U.H.buzz(8); if (U.reduce()) return;
    b.querySelector('.ico').animate([0, -14, 11, -8, 5, 0].map(r => ({transform: `rotate(${r}deg)`})), {duration: 380, easing: 'ease-out'});
  }
  const cardPoint = sel => { const b = el && el.querySelector(sel); if (!b) return null; const r = b.getBoundingClientRect(); return {x: r.left + r.width / 2, y: r.top + r.height * 0.35}; };

  const opened = list => U.openCases(list.map(c => c.id), () => U.H.navUI());      // cases bought: they open, there and then
  return {init, render, refresh, focus};
})());
