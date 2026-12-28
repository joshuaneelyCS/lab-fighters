// The Shop (css/shop.css). From the top: the paid offers (the Bad Pass with its key art and what it pays, then the crate bundles); the daily
// deals (js/core/deals.js: construct cards for credits, one thing free, new at midnight); the three keepers' shops (the owner's sketch,
// 2026-12-21; LF_CONFIG.keepers, js/core/racks.js): each a sign on a shelf with its keeper behind it, moving, and shelves of things for
// Platinum Credits under it, new at midnight; specimen cases; atom kits; credits for Platinum Credits and those for money (the App Store, in the
// iPhone app: js/core/store.js). Everything stands on something: the keepers' shelves (tools/shop/keepers.py), a plain one under every other
// name, and the owner's concrete floor (tools/shop/floor.py). Tapping anything opens its sheet: a picture of it and its price.
// focus('bucks' | 'credits') scrolls to those two.
// Its sounds are the owner's (2026-12-17): their purchase sound for anything bought, and the plain button click for everything else
// (what you tap, the free deal, too little to pay with, a lock).
LFUI.add('shop', (() => {
  const U = LFUI, PV = 8, pic = n => `media/shop/${n}.webp?v=${PV}`, P = () => LFProgress.pro, C = LF_CONFIG;
  let el = null;

  function init() {
    el = U.$('shopS'); el.classList.add('stl', 'dusk');
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-deal],[data-item],[data-pack],[data-cx],[data-rack],[data-pass]'); if (!b) return;
      U.H.unlock(); const d = b.dataset;
      if (d.deal) askDeal(+d.deal); else if (d.pack) askPack(d.pack); else if (d.cx) askOffer(d.cx); else if (d.rack) askRack(d.rack); else if (d.pass) thePass(d.pass); else ask(d.item);
    });
    LFStore.start({dev: () => !!(U.dev && U.dev.on)});
    LFStore.on((what, out) => {
      if (what === 'prices') return refresh();
      if (what === 'buying') return waiting();
      if (what === 'arrived' && out) {            // a purchase finished outside the shop (on launch, or a parent approved it)
        U.H.play('buy'); U.H.toast(`Your ${out.item.name} arrived${out.bucks ? `: ${U.fmt(out.bucks)} ${LF_CONFIG.premium}` : out.coins ? `, with ${U.fmt(out.coins)} Credits` : ''}.`);
        landed(out, {x: innerWidth / 2, y: innerHeight * 0.45}, () => U.openLeft());
      }
    });
    setInterval(tick, 1000);
  }

  // ---------- what's on sale ----------
  const caseCount = it => Object.values(it.cases || {}).reduce((a, b) => a + b, 0);
  const img = (n, cls = 'pic') => `<img class="${cls}" src="${pic(n)}" alt="" draggable="false" decoding="async">`;   // a thing with its own shade and reflection: it stands on whatever floor is behind it
  const card = k => `<span class="pic crd" style="--rc:${LFRarity.of(k).col}">${U.cdi(k, 'own')}<span class="rf">${U.cdi(k, 'own')}</span></span>`;   // a construct's card, the one the Lab has, standing on the floor like everything else: its light and its reflection there (.rf) are css/shop.css's
  const gets = it => U.fmt(it.coins);    // the credits an exchange gives: the same at every level
  const shopPic = n => `media/shop/${n}.webp?v=1`;
  const goodPic = g => g.kind === 'skin' ? `media/social/stand-${g.id}.webp?v=2` : shopPic(`goods/${g.kind}-${g.id}`);
  const song = id => C.songs.find(s => s.id === id) || {};
  const good = g => g.kind === 'song' ? `<span class="pic rec" style="--sc:${song(g.id).col}">${U.looks.record((song(g.id)).cover)}</span>` : `<img class="pic g-${g.kind}" src="${goodPic(g)}" alt="" draggable="false" decoding="async">`;   // a thing on a keeper's shelf: a robot in its colour or in its move, a record, a canvas, or something for your lab (tools/shop/goods.py, goods.mjs)
  const casePic = tier => 'c-' + tier, stackPic = it => 'c-stack' + Math.min(3, caseCount(it));   // a case; and a bundle: its crates and its credits (tools/shop/floor.py, stacks)
  const packNs = it => `<b class="n">×${caseCount(it)}</b>${it.coins ? `<b class="n cn">+${U.fmt(it.coins)}</b>` : ''}`;   // how many crates, by the crates, and how many credits, by the credits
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
  const head = (t, right = '') => `<header class="sech"><img class="ledge" src="${shopPic('k-lab')}" alt="" draggable="false"><h2>${t}</h2>${right}</header>`;   // a name, standing on a shelf
  const shelf = (kind, tiles) => { let h = ''; const n = kind === 'r3' ? 3 : 2; for (let i = 0; i < tiles.length; i += n) h += `<div class="bay ${kind}">${tiles.slice(i, i + n).join('')}</div>`; return h; };   // a row of things on one stretch of floor
  const DRAW = {
    pass() {                             // the Bad Pass: its key art (tools/bad_pass/offer.py), everything it pays you as it stands in LF_CONFIG.pass, and its price
      const own = P().pass.own, g = LFPass.gives('b', P()), price = C.pass.price, one = (cls, ic, n, what, st = '') => `<span class="${cls}"${st} role="img" aria-label="${what}">${ic}<b>${n}</b></span>`;
      const list = [g.coins && one('co', U.ic('coin'), U.fmt(g.coins), U.fmt(g.coins) + ' credits'), g.bucks && one('co', U.ic('bucks'), U.fmt(g.bucks), `${U.fmt(g.bucks)} ${C.premium}`),
        g.points && one('mr', U.rwIcon({bundle: 'big'}), '×' + U.fmt(g.points), `${g.points} class points`),
        ...g.more.filter(x => !x.skin).map(x => one('mr', U.rwIcon(x), U.rwQty(x) || '', 'and more'))].filter(Boolean);
      return `<div class="ps${own ? ' own' : ''}"><button class="ps-a" type="button" data-pass="see" aria-label="Bad Pass: see everything in it"><img src="media/badpass/offer.webp?v=1" alt="" draggable="false" decoding="async"><i class="ho-l"></i></button>
        <h2>Bad Pass</h2><div class="ps-g">${list.join('')}</div>
        ${own ? `<button class="key g" type="button" data-pass="see">${glint}<b>Open</b></button>` : `<button class="key p${P().bucks < price ? ' short' : ''}" type="button" data-pass="buy" aria-label="Unlock the Bad Pass: ${price} ${C.premium}">${glint}${U.price('bucks', price)}</button>`}</div>`;
    },
    packs() {                            // the crates by the bundle, for money
      return `<div class="bay r2">${C.packs.filter(i => i.cases).map(it => `<button class="pk tl" type="button" data-pack="${it.id}" aria-label="${U.esc(it.name)}: ${caseCount(it)} cases${it.coins ? ` and ${U.fmt(it.coins)} credits` : ''}, ${says(it.id)}">${it.tag ? `<em class="rb">${U.esc(it.tag)}</em>` : ''}${img(stackPic(it))}${packNs(it)}${buyKey(it.id, '', it.tag ? glint : '')}</button>`).join('')}</div>`;
    },
    deals() {
      const c = P().coins;
      return head('Daily Deals', `<p class="tm"><span>Resets in</span> <b data-left>${ago()}</b></p>`) + shelf('r3', LFProgress.deals().map(({deal: d, gone}, i) => {
        const k = d.mats && Object.keys(d.mats)[0], n = k ? d.mats[k] : d.bundle ? LFRewards.atomsIn(d.bundle, P().xp) : d.coins ? LFProgress.pays(d.coins) : 1, free = !d.price, off = d.was ? Math.round((1 - d.price / d.was) * 100) : 0;
        const nm = k ? LFClass.cls(k).name : d.bundle ? 'Points' : 'Credits', what = k ? `${n} ${nm} points` : `${n} ${d.bundle ? 'class points' : 'credits'}`;
        return `<button class="dl tl${free ? ' free' : ''}${gone ? ' gone' : c < d.price ? ' poor' : ''}" type="button" data-deal="${i}"${gone ? ' disabled' : ''} aria-label="${what}: ${gone ? 'claimed' : free ? 'free' : U.fmt(d.price) + ' credits'}">
          ${img(k ? 'p-' + k : d.bundle ? 'p-mix' : 'cr-s')}<b class="n">${d.coins ? U.fmt(n) : '×' + n}</b>${off && !gone ? `<em class="sale">-${off}%</em>` : ''}<b class="nm${fit(nm)}">${nm}</b>
          ${gone ? U.key('d', `${U.ic('check')}<b>Claimed</b>`, 'got') : U.key(free ? 'g' : 'v', free ? glint + '<b>Free</b>' : U.price('coins', d.price), 'price')}</button>`; }));
    },
    cases() {
      const b = P().bucks;
      return head('Cases') + shelf('r3', C.shop.filter(i => i.case).map(it => `<button class="sc tl${b < it.price ? ' poor' : ''}" type="button" data-item="${it.id}" aria-label="${U.esc(it.name)}: ${it.price} ${C.premium}">
          ${img(casePic(it.case))}<b class="nm">${U.esc(C.cases[it.case].name.split(' ')[0])}</b>${U.key('p', U.price('bucks', it.price), 'price')}</button>`));
    },
    atoms() {
      const c = P().coins;
      return head('Class points') + shelf('r3', C.shop.filter(i => i.mats).map(it => { const shut = !LFProgress.kitOpen(it), n = shut ? opensAt(it) : 0;   // shut: no construct it is for is open yet
        return `<button class="kt tl${shut ? ' shut' : c < LFProgress.price(it) ? ' poor' : ''}" type="button" data-item="${it.id}" aria-label="${U.esc(it.name)}: ${U.esc(U.matsLine(LFProgress.kitMats(it)))}, ${shut ? 'opens at Clearance ' + n : U.fmt(LFProgress.price(it)) + ' credits'}">
          ${img(it.pic)}<b class="n">×${U.fmt(Object.values(it.mats).reduce((a, n) => a + n, 0))}</b><b class="nm">${U.esc(it.name)}</b>${shut ? U.key('d', `${U.ic('lock')}<b>Clr ${n}</b>`, 'price') : U.key('v', U.price('coins', LFProgress.price(it)), 'price')}</button>`; }));
    },
    cats() {                             // Catalysts: XP to pour into a card, in the Laboratory
      const c = P().coins;
      return head('Catalysts') + shelf('r3', C.shop.filter(i => i.cats).map(it => { const s = Object.keys(it.cats)[0], xp = U.fmt(LFMastery.worth(s)); return `<button class="kt kcat tl${c < LFProgress.price(it) ? ' poor' : ''}" type="button" data-item="${it.id}" aria-label="${U.esc(C.catalysts[s].name)}: ${xp} XP for a card, ${U.fmt(LFProgress.price(it))} credits">
          ${img(it.pic)}<b class="n">+${xp} XP</b><b class="nm">${U.esc(it.name)}</b>${U.key('v', U.price('coins', LFProgress.price(it)), 'price')}</button>`; }));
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
    }
  };
  for (const k of C.keepers.shops) DRAW[k.id] = () => {   // a keeper's shop: the sign on its shelf, the keeper behind it, and today's things under them
    const b = P().bucks, all = LFProgress.racks().find(x => x.id === k.id).sells, rows = []; for (let i = 0; i < all.length; i += 3) rows.push(all.slice(i, i + 3));
    return `<div class="kh ${k.side}"><h2 class="hid">${U.esc(k.name)}</h2><img class="kh-s" src="${shopPic('k-' + k.id)}" alt="" draggable="false"><img class="kh-b" data-bot="${k.id}" src="${shopPic(`k-${k.id}-still`)}" alt="" draggable="false"></div>` +
      rows.map(r => `<div class="rk" style="background-image:url(${shopPic(`k-${k.id}-row`)})">${r.map(g => `<button class="gd tl${g.own ? ' own' : b < g.price ? ' poor' : ''}" type="button" data-rack="${g.key}" aria-label="${U.esc(g.name)}, ${U.esc(kindOf(g))}: ${g.own ? 'yours' : `${g.price} ${C.premium}`}">
        ${good(g)}<b class="nm${g.name.length > 16 ? ' xs' : g.name.length > 12 ? ' sm' : ''}">${U.esc(g.name)}</b>${g.own ? U.key('d', `${U.ic('check')}<b>Owned</b>`, 'got') : U.key('p', U.price('bucks', g.price), 'price')}</button>`).join('')}</div>`).join('');
  };
  const kindOf = g => LFRacks.LAB.includes(g.kind) ? LFCosmetics.GROUPS[g.kind] || 'Arena' : LFLooks.name(g.kind);
  const ORDER = ['pass', 'packs', 'deals', ...C.keepers.shops.map(k => k.id), 'cases', 'atoms', 'cats', 'credits', 'bucks'];
  const slim = matchMedia('(max-width:359px)'); slim.addEventListener('change', () => refresh());   // too narrow for three packs side by side
  const IDS = {credits: 'shopCredits', bucks: 'shopBucks', deals: 'shopDeals'};
  function render() {
    if (!el) return;
    if (!el.querySelector('.wl')) {
      el.innerHTML = `<div class="pbody shopb"><div class="wl"><h1 class="hid">Shop</h1>${ORDER.map(k => `<section class="s-${k}"${IDS[k] ? ` id="${IDS[k]}"` : ''}></section>`).join('')}</div></div>`;
      for (const k in was) delete was[k];
    }
    for (const k of ORDER) { const h = DRAW[k](); if (h === was[k]) continue; const first = was[k] == null; was[k] = h; const s = el.querySelector('.s-' + k); s.innerHTML = h; if (first) watch(s); }
    waiting(); wake();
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
    for (const t of s.querySelectorAll('.tl')) eye.observe(t);
  }
  // the keepers move only while they can be seen: their moving picture (tools/shop/keepers_pack.py) is fetched as their shop comes near, takes the
  // still one's place, and is let go of again once they are out of sight or the Shop is left
  const near = new Set(); let look = null;
  const on = () => !!(el && U.H && U.H.scr === 'shop');
  function wake() {
    if (U.reduce() || !window.IntersectionObserver) return;
    look = look || new IntersectionObserver(list => { for (const e of list) { near[e.isIntersecting ? 'add' : 'delete'](e.target); move(e.target); } }, {root: el.querySelector('.pbody'), rootMargin: '160px 0px 160px 0px'});
    for (const b of el.querySelectorAll('[data-bot]:not([data-on])')) { b.dataset.on = '0'; look.observe(b); }
    for (const b of near) if (!b.isConnected) near.delete(b);
  }
  function move(b) {
    const go = on() && !document.hidden && near.has(b), still = shopPic(`k-${b.dataset.bot}-still`), film = shopPic(`k-${b.dataset.bot}-bot`);
    if (b.dataset.on === (go ? '1' : '0')) return; b.dataset.on = go ? '1' : '0';
    if (!go) { b.src = still; return; }
    const i = new Image(); i.onload = () => { if (b.dataset.on === '1' && b.isConnected) b.src = film; }; i.src = film;
  }
  const moving = () => { if (el) for (const b of el.querySelectorAll('[data-bot]')) move(b); };
  function tick() {                      // the clock over the daily deals; at midnight the new ones come in
    moving();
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
      const live = o.look && U.looks.live(o.look, 150), s = U.sheet(`<div class="stg${live ? ' lk' : ''}${o.ns ? ' pks' : ''}"${live ? ` style="--ar:${U.looks.W}/${U.looks.H};--sc:${song(o.look.id).col || '#fff'}"` : ''}>${live ? '' : o.good ? good(o.good) : o.card ? card(o.card) : img(o.art)}${o.ns || (o.n ? `<b class="n">${o.n}</b>` : '')}</div>
        <div class="ka2 one"><button class="key ${o.tone || 'v'}" type="button" data-v="1" data-buy>${glint}${o.yes}</button></div>`, {mid: true, cls: 'shsh dusk buy', onClose: v => { cancelAnimationFrame(run); if (live) live.stop(); res(!!v); }}); let run = 0;
      if (live) { s.el.querySelector('.stg').append(live.el); const t0 = performance.now(), go = t => { if (!s.el.isConnected) return live.stop(); live.draw((t - t0) / 1000 % 9); run = requestAnimationFrame(go); }; live.start(); run = requestAnimationFrame(go); }   // (something to wear or do: your own robot, in it or at it)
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
    const d = x.deal, k = d.mats && Object.keys(d.mats)[0], sel = `[data-deal="${i}"]`;
    if (P().coins < d.price) return poor(d.price - P().coins);
    if (d.price) {
      const n = d.mats[k], yes = await sheet({art: 'p-' + k, title: `${n} ${LFClass.cls(k).name} points`, yes: U.price('coins', d.price)});
      if (!yes) return;
    }
    const at = cardPoint(sel), out = LFProgress.takeDeal(i); if (!out) { H.sfx('tick'); return render(); }
    if (d.price) paid(); else H.sfx('tick');
    H.buzz(15);
    if (d.coins) { U.hold(out.got.coins); render(); H.navUI(); return flyTo('coin', at, out.got.coins); }
    render(); H.navUI(); gold(at);
    U.haul.deal(atoms(out.got.mats));
  }

  async function ask(id) {
    const H = U.H, it = C.shop.find(s => s.id === id); if (!it) return;
    if (!LFProgress.kitOpen(it)) return refuse(`${it.name} opens at Clearance ${opensAt(it)}`);
    const plat = it.pay === 'bucks', has = plat ? P().bucks : P().coins, cost = LFProgress.price(it);
    if (has < cost) return (plat ? poorB : poor)(cost - has);
    if (it.case) H.warmCase();
    const yes = await sheet({art: it.case ? casePic(it.case) : it.pic, n: it.cats && `+${U.fmt(LFMastery.worth(Object.keys(it.cats)[0]))} XP`, title: it.cats ? `${C.catalysts[Object.keys(it.cats)[0]].name}: ${U.fmt(LFMastery.worth(Object.keys(it.cats)[0]))} XP` : it.mats ? `${it.name}: ${U.fmt(Object.values(it.mats).reduce((a, n) => a + n, 0))} points` : it.name, yes: U.price(plat ? 'bucks' : 'coins', cost), tone: plat ? 'p' : 'v', cases: it.case && {[it.case]: 1}});
    if (!yes) return;
    const at = cardPoint(`[data-item="${id}"]`), out = LFProgress.buy(id);
    if (!out) { H.sfx('tick'); return; }
    paid(); H.buzz(15); render(); H.navUI();
    if (out.case) return opened([out.case]);
    gold(at, plat ? U.BUCKS : U.CREDIT);
    if (out.mats || out.cats) U.haul.deal(atoms(out.mats || out.cats));
  }

  // something off a keeper's shelf: yours at once, and seen going where it is kept (js/ui/haul.js)
  async function askRack(key) {
    const H = U.H, k = LFProgress.racks().find(k => k.sells.some(g => g.key === key)), g = k && k.sells.find(g => g.key === key); if (!g) return;
    const lab = LFRacks.LAB.includes(g.kind), sel = `[data-rack="${key}"]`; if (g.own) return H.sfx('tick');
    if (P().bucks < g.price) return poorB(g.price - P().bucks);
    if (!await sheet({good: g, look: lab ? null : {kind: g.kind, id: g.id}, title: `${g.name}, ${kindOf(g)}`, yes: U.price('bucks', g.price), tone: 'p'})) return;
    const b = el.querySelector(sel + ' .pic'), at = b && b.getBoundingClientRect(), out = LFProgress.takeRack(key); if (!out) { H.sfx('tick'); return render(); }
    paid(); H.buzz(15); const sn = b && (b.tagName === 'IMG' ? b.cloneNode() : U.haul.snap(b)); render(); H.navUI(); gold(cardPoint(sel), U.BUCKS);
    U.haul.send([{kind: 'look', to: lab ? 'arena' : 'style', pic: sn || undefined, at}], () => U.refresh(), {quiet: true});
  }
  function thePass(what) { U.H.sfx('tick'); U.H.page('pass'); if (what === 'buy') requestAnimationFrame(() => U.badpass.buy()); }   // its own screen; and there, what it costs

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
  // what a purchase paid out besides cases, seen going into your balance while the Shop is up; then next()
  function landed(out, at, next) {
    const c = out.coins || 0, b = out.bucks || 0, show = on() && !!(c || b);
    if (show) U.hold(c, b); refresh(); U.H.navUI();
    if (show) flyTo(c ? 'coin' : 'bucks', at, c || b, next); else next();
  }
  function flyTo(kind, at, n, next) {    // what you got flies up into its tube at the top of the screen; next: once, when it has
    let over = false; const chip = document.querySelector(`#resbar [data-${kind}]`), land = () => { if (over) return; over = true; U.hold(0); U.chips(); if (next) next(); };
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
    const buy = `<b>${U.cash(LFStore.price(id))}</b>`;
    if (!isB) H.warmCase();
    const yes = await sheet(isB ? {art: it.pic, n: U.fmt(it.bucks), title: `${U.fmt(it.bucks)} ${LF_CONFIG.premium}`, yes: buy, tone: 'g'} : {art: stackPic(it), ns: packNs(it), title: it.name, yes: buy, tone: 'g', cases: it.cases});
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
      landed(r.out, cardPoint(`[data-pack="${id}"]`), () => opened(r.out.cases));   // its credits first, then its crates open
      return;
    }
    if (r.status === 'cancelled') return;
    if (r.status === 'pending') return H.toast(`Waiting for approval. Your ${isB ? LF_CONFIG.premium : 'cases'} arrive as soon as the purchase is approved.`);
    if (r.status === 'busy') return H.toast('Finishing your last purchase…');
    H.sfx('tick'); H.buzz(30);
    H.toast(r.status === 'unavailable' ? 'The App Store isn\'t selling this right now.' : 'The purchase didn\'t go through. You weren\'t charged.');
  }
  const cardPoint = sel => { const b = el && el.querySelector(sel); if (!b) return null; const r = b.getBoundingClientRect(); return {x: r.left + r.width / 2, y: r.top + r.height * 0.35}; };

  const opened = list => U.openCases(list.map(c => c.id), () => U.H.navUI());      // cases bought: they open, there and then
  return {init, render, refresh, focus};
})());
