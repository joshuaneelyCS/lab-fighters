// The Bad Pass's own screen, opened from the gold pass on Home. From the top: your balances in the top bar's glass; the key art (the suit only
// this pass gives, in its arena, in front of its vault), and over its dark side the pass in its rubber hand (js/ui/pass.js, the same one as on Home,
// in .bp-hero); your tier and how full it is of Chemical X, the liquid of your flask on Home, in your lab clearance's colour, and the next tier with
// what filling the rest costs in Platinum Credits; then two columns, as in the Lab: the free rewards on the left, the Bad ones on the right, whose head
// is the key that unlocks them, and between them one glass tube that fills from tier to tier as far as you are. Each tier is a stretch of the Shop's floor whose lights
// come on when you get there. At the foot, the next big tier, whichever way you scroll; a tap takes you there. Pictures and numbers, no descriptions.
// Tapping a ready reward pays it out at once, as on the clearances screen (js/ui/exhibits.js). The menu's bar is away while this is open (css: .passm).
// What each tier gives, how much fills one and the prices: LF_CONFIG.pass. The rules: js/core/pass.js.
// The pictures are rendered, into media/badpass: tools/bad_pass (README, "The Bad Pass").
LFUI.add('badpass', (() => {
  const U = LFUI, P = () => LFPass, C = () => LF_CONFIG.pass, X = () => LF_CONFIG.chemical.name;
  const ART = 'media/badpass/', V = {hero: 6, flask: 2, empty: 2, tube: 2, 'arena-quantum-graffiti': 2}, PICS = ['hero', 'lane-on', 'lane-off', 'flask', 'empty', 'tube', 'lock', 'offer', 'bot-graffiti', 'arena-quantum-graffiti'].map(n => `${ART}${n}.webp?v=${V[n] || 1}`);
  let el = null, body = null, keepTop = null, asking = false, warm = null, rows = [], big = 0, full = 0;   // rows: where each tier is; big: the one at the foot; full: how far down the tube is full
  const skin = id => (LF_CONFIG.skins || []).find(s => s.id === id) || {id, name: id};
  const pic = n => PICS.find(p => p.includes('/' + n + '.'));
  function init() {
    el = U.$('bpS');
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-back],[data-lane],[data-buy],[data-fill],[data-big],[data-bucks]'); if (!b) return;
      U.H.unlock(); U.H.buzz(6);
      if (b.dataset.back != null) return U.H.page('home');
      if (b.dataset.bucks != null) return shop();
      if (b.dataset.buy != null) return buy();
      if (b.dataset.fill != null) return fill();
      if (b.dataset.big != null) return go(big, true);
      tap(b.dataset.lane, +b.dataset.n, b);
    });
    addEventListener('resize', () => { if (U.H && U.H.scr === 'pass') measure(); });
  }
  const shop = () => { U.H.page('shop'); requestAnimationFrame(() => U.shop.focus('bucks')); };
  // its pictures, fetched and unpacked while Home is up (js/ui/pass.js asks for them once the hand is there), so the screen opens whole
  function ready() { return warm || (warm = Promise.all(PICS.map(s => { const i = new Image(); i.src = s; return (i.decode ? i.decode() : Promise.resolve()).catch(() => {}).then(() => i); }))); }

  // ---------- the page ----------
  const prize = (lane, n) => LFProgress.passReward(lane, n), LOOKPIC = {song: 'media/vinyl/record.webp?v=1'};
  const qty = r => U.rwQty(r) || (r.skin ? U.esc(skin(r.skin).short || skin(r.skin).name) : r.look ? U.esc(LFLooks.item({kind: r.look, id: r.id}).name) : '');
  const face = r => r.skin ? `<span class="bp-bot">${r.arena ? `<img class="bp-ar" src="${pic('arena-' + r.arena)}" alt="">` : ''}<img src="${pic('bot-' + r.skin)}" alt=""></span>` : r.look ? `<span class="rwic"><img src="${LOOKPIC[r.look] || `media/social/bot-${LFProgress.pro.skin}.webp?v=2`}" alt=""></span>` : r.bucks ? `<span class="rwic bk">${U.ic('bucks')}</span>` : U.rwIcon(r);
  const icon = r => `<span class="pi">${face(r)}</span>`, num = r => { const q = qty(r); return q ? `<b class="q">${q}</b>` : ''; };   // it, standing on the floor; how many, under it
  const title = r => r.skin ? `${skin(r.skin).name} robot${r.arena ? ' and arena' : ''}` : r.look ? LFLooks.item({kind: r.look, id: r.id}).name : r.cards ? `${r.n} ${LFBalance.of(r.card).name} card${r.n > 1 ? 's' : ''}` : r.bucks ? `${U.fmt(r.bucks)} ${LF_CONFIG.premium}` : r.coins ? `${U.rwQty(r)} credits` : LFMilestones.describe(r).title;
  const SAY = {claimed: 'claimed', ready: 'ready to claim', shut: 'unlock the Bad Pass to claim', locked: 'not reached yet'};
  const star = r => !!(r && (r.skin || r.look || r.cards === 'Hyper' || r.case === 'advanced'));                  // worth a burst of gold behind it
  const flask = (n, full, cls = '') => `<span class="or${full ? ' full' : ''}${cls}"><b>${n}</b></span>`;
  function cell(lane, n, pro, own) {
    const r = prize(lane, n); if (!r) return '<span></span>';
    const s = P().stateOf(pro, lane, n), shut = lane === 'b' && !own;
    return `<button class="bpc ${lane} ${s}${r.skin ? ' sk' : ''}${star(r) ? ' star' : ''}" type="button" data-lane="${lane}" data-n="${n}" aria-label="Tier ${n}, ${lane === 'b' ? 'Bad' : 'free'}: ${U.esc(title(r))}, ${SAY[s]}">` +
      `${icon(r)}${num(r)}${s === 'ready' ? U.key('g', '<b>Claim</b>') : s === 'claimed' ? U.key('d', U.ic('check')) : ''}${shut ? '<span class="lk"></span>' : ''}</button>`;
  }
  function render(keep, o = {}) {      // keep: stay where you were scrolled (after a claim); otherwise open at where you are. o.from: how far the tube was filled, to rise from
    if (!el) return;
    const pro = LFProgress.pro, a = P().at(pro), k = keep === true, top = !k ? null : body && body.clientHeight ? body.scrollTop : keepTop, cost = P().fillCost(pro);
    ready(); el.style.setProperty('--liq', LFLabs.of(pro.rp).liquid);
    let road = '';
    for (let n = 1; n <= a.top; n++) road += `<div class="bpr${n <= a.tier ? ' in' : ''}${n === a.tier ? ' at' : ''}" data-t="${n}">${cell('f', n, pro, a.own)}${flask(n, n <= a.tier)}${cell('b', n, pro, a.own)}</div>`;
    const html = {
      top: `<button class="bp-back" type="button" data-back aria-label="Back to Battle">${U.ic('arr')}</button><h1>Bad Pass</h1><span class="tube cr" data-coin role="img" aria-label="Credits">${U.ic('coin')}<b data-short="6">${U.short(pro.coins)}</b></span><button class="tube bk" type="button" data-bucks aria-label="${LF_CONFIG.premium}. Open the Shop">${U.ic('bucks')}<b data-short="6">${U.short(pro.bucks)}</b><span class="tube-plus" aria-hidden="true">${U.ic('plus')}</span></button>`,
      bar: `${flask(a.tier, true, ' ball me')}<span class="bp-x"><em>${U.esc(X())}</em><span class="bp-fill" role="progressbar" aria-label="${U.esc(X())} to the next tier" aria-valuemin="0" aria-valuemax="${a.need}" aria-valuenow="${a.into}"><i style="width:${a.into / a.need * 100}%"></i><b>${a.max ? 'MAX' : `${a.into}/${a.need}`}</b></span></span>` +
        (a.max ? '' : `${flask(a.tier + 1, false, ' ball to')}<button class="key p" type="button" data-fill aria-label="Fill tier ${a.tier} for ${cost} ${LF_CONFIG.premium}">${U.price('bucks', cost)}</button>`),
      lanes: `<span class="f"><b>Free</b></span><span class="b">${a.own ? '<b class="bp-gold">Bad Pass</b>' : `<button class="key p" type="button" data-buy aria-label="Unlock the Bad Pass: ${C().price} ${LF_CONFIG.premium}">${CROWN}<b>Unlock</b></button>`}</span>`,
      body: `<div class="bp-road"><i class="cf"></i><i class="cb"></i><span class="ln"><i></i></span>${road}</div>`
    };
    if (!el.querySelector('.bp-hero')) {   // the frame, once: the hand hangs in it, so it stays while the rest is drawn again
      el.innerHTML = `<div class="bp-top"><img class="bp-art" src="${pic('hero')}" alt="" aria-hidden="true"><div class="bp-hero" aria-hidden="true"></div></div><div class="bp-head"></div><div class="bp-bar"></div><div class="bp-lanes"></div><div class="pbody" id="bpB"></div><button class="bp-next" type="button" data-big hidden></button>`;
      body = U.$('bpB'); body.addEventListener('scroll', () => { if (body.clientHeight) { keepTop = body.scrollTop; ahead(); } }, {passive: true});
    }
    el.querySelector('.bp-head').innerHTML = html.top; el.querySelector('.bp-bar').innerHTML = html.bar; el.querySelector('.bp-lanes').innerHTML = html.lanes; body.innerHTML = html.body;
    U.chips(); big = 0;
    if (top != null) body.scrollTop = top;
    measure(o.from);
    ahead(); if (top == null && rows[0]) { const r = rows[Math.min(a.tier, a.top - 1)]; open(r); ahead(); }
  }
  const CROWN = '<svg class="cr" viewBox="0 0 40 32" aria-hidden="true"><defs><linearGradient id="gCrown" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6b8"/><stop offset=".5" stop-color="#ffd02e"/><stop offset="1" stop-color="#f08c00"/></linearGradient></defs><path d="M4.5 9.5 12 16l8-12 8 12 7.5-6.5L32.5 28h-25z" fill="url(#gCrown)" stroke="#3a1a00" stroke-width="3" stroke-linejoin="round"/><circle cx="20" cy="21" r="3.2" fill="#ff2a96" stroke="#3a1a00" stroke-width="1.6"/><path d="M9.5 24.6h21" stroke="#fff3" stroke-width="1.6"/></svg>';
  // where it opens: the next tier whole at the foot of the list and yours over it, moved on as little as it takes for a whole tier to stand at the top, not half of one
  function open(r) { const low = r.top + r.h - (body.clientHeight - foot()), first = low <= 0 ? null : rows.find(q => q.top >= low - 2); body.scrollTop = first ? first.top : 0; }
  const foot = () => { const f = el.querySelector('.bp-next'); return f.hidden ? 0 : f.offsetHeight; };
  // the tube down the middle: full to your tier, and as far towards the next as it is full of Chemical X
  function measure(from) {
    const a = P().at(LFProgress.pro); rows = [...body.querySelectorAll('.bpr')].map(r => ({h: r.offsetHeight, top: r.offsetTop, y: r.offsetTop + r.offsetHeight / 2})); if (!rows[a.tier - 1] || !rows[0].h) return;
    const ln = body.querySelector('.ln'), i = ln.firstChild, to = full = fullTo(a); ln.style.height = rows[rows.length - 1].y + 'px';
    i.style.transition = 'none'; i.style.height = (from == null ? to : from) + 'px';
    if (from != null && from !== to) { void i.offsetHeight; i.style.transition = ''; i.style.height = to + 'px'; }
  }
  const fullTo = a => { const me = rows[a.tier - 1], nx = rows[a.tier]; return me.y + (nx ? (nx.y - me.y) * a.into / a.need : 0); };
  // the foot: the next big tier past what you can see, what it gives on both sides
  function ahead() {
    if (!rows.length || !rows[0].h) return;
    el.querySelector('.bp-lanes').classList.toggle('dry', body.scrollTop > full);
    const f = el.querySelector('.bp-next'), end = body.scrollTop + body.clientHeight; let n = 0;
    for (let i = C().big; i <= rows.length; i += C().big) if (rows[i - 1].y > end - (i === rows.length ? rows[0].h * 0.3 : f.offsetHeight || 90)) { n = i; break; }   // (the last one has nothing after it: the foot goes, and the list comes down to the edge)
    if (n === big) return; big = n; f.hidden = !n; if (!n) return;
    const one = l => { const r = prize(l, n); return `<span class="${l}${star(r) ? ' star' : ''}">${icon(r)}${num(r)}</span>`; };
    f.setAttribute('aria-label', `Tier ${n}: ${title(prize('f', n))} and ${title(prize('b', n))}`);
    f.innerHTML = `${one('f')}${flask(n, n <= P().at(LFProgress.pro).tier)}${one('b')}`;
  }
  const go = (n, smooth) => { const r = rows[n - 1]; if (r) body.scrollTo({top: r.y - (body.clientHeight - foot()) * 0.5, behavior: smooth && !U.reduce() ? 'smooth' : 'auto'}); };
  const rowOf = (lane, n) => body && body.querySelector(`[data-lane="${lane}"][data-n="${n}"]`);

  // ---------- claiming ----------
  function tap(lane, n, b) {
    const s = P().stateOf(LFProgress.pro, lane, n);
    if (s === 'ready') return claim(lane, n);
    if (s === 'claimed') return;
    if (lane === 'b' && !P().at(LFProgress.pro).own) return buy();
    U.H.sfx('tick'); b.classList.remove('no'); void b.offsetWidth; b.classList.add('no');   // not there yet: it shakes its head
  }
  function claim(lane, n) {             // paid at once, then shown: credits and bucks fly to your balance, atoms and cases open in the reveal
    const H = U.H, out = LFProgress.claimPass(lane, n);
    if (!out) { H.sfx('tick'); return render(true); }
    H.sfx('tick'); H.buzz([15, 30, 15]);
    const b = rowOf(lane, n), ic = b && b.firstElementChild, r = ic ? ic.getBoundingClientRect() : {left: innerWidth / 2, top: innerHeight / 2, width: 0, height: 0};
    const pt = {x: r.left + r.width / 2, y: r.top + r.height / 2}, rw = out.reward;
    if (rw.coins || rw.bucks) {
      const bk = !!rw.bucks, v = bk ? rw.bucks : out.got.coins;
      U.burst(pt.x, pt.y, {n: 30, colors: bk ? U.BUCKS : U.CREDIT});
      U.hold(bk ? 0 : v, bk ? v : 0); render(true);   // the chip shows the old balance until it lands
      U.flyCoins(pt, el.querySelector(bk ? '[data-bucks]' : '[data-coin]'), v, {n: bk ? 6 : 10, bucks: bk, base: (bk ? LFProgress.bucks() : LFProgress.coins()) - v, done: () => { U.hold(0); U.chips(); }});
      if (U.reduce()) { U.hold(0); U.chips(); }
    } else {
      render(true);
      if (rw.cards) U.haul.deal([{kind: 'card', k: rw.card, n: rw.n}], () => { U.refresh(); H.navUI(); });
      else if (rw.bundle) H.reveal({mats: out.got.mats, bp: [], coins: 0}, {title: LFMilestones.describe(rw).title}, () => { U.refresh(); H.navUI(); });
      else if (rw.case) U.openCase(out.case.id, () => { render(true); H.navUI(); });
      else if (rw.skin) fresh(out.skin, rw.arena);
      else if (rw.look) U.haul.send([{kind: 'look', to: 'style', pic: U.haul.snap(b) || undefined, at: r}], null, {quiet: true});
    }
    H.navUI();
  }
  const CLS = 'shsh dusk bpsh bpof', later = yes => `<div class="ka2"><button class="key d" type="button" data-v="0"><b>Later</b></button><button class="key g" type="button" data-v="1"><b>${yes}</b></button></div>`;
  function fresh(s, arena) {            // a robot colour of your own: your robot in it, showing off, and a button to wear it. arena: the one that comes with it, shown after it
    if (!s) return;
    const sh = U.sheet(`<div class="bp-new"><canvas aria-hidden="true"></canvas>${face({skin: s.id})}</div><h2>${U.esc(s.name)}</h2>${later('Wear it')}`, {mid: true, x: false, cls: CLS, onClose: () => setTimeout(() => { if (run) run.stop(); U.drop(sh.el); if (arena) ground(s, arena); }, 220)});
    const box = sh.el.querySelector('.bp-new'), A = window.LFAvatar, st = A && A.ok ? A.stage(box.querySelector('canvas')) : null; let run = null;
    if (st) {
      run = A.play(st, t => ({views: [{cam: A.orbit([0, 2, 24], 60, -0.28, 0.13, 28), floor: [{at: [0, 0], r: 23, col: [1, 0.8, 0.38, 0.3], ring: 0.45}], figs: [{pose: A.pose(LFProgress.pro.cele, t), suit: A.suit(s.id), rim: [0.45, 0.36, 0.17]}]}]}), {still: 1.4});
      st.ready.then(ok => { if (ok) box.classList.add('live'); });
    }
    U.H.sfx('promo'); U.confetti();
    for (const b of sh.el.querySelectorAll('[data-v]')) b.addEventListener('click', () => {
      if (b.dataset.v === '1' && LFProgress.setSkin(s.id)) { U.H.sfx('tick'); U.H.buzz(10); if (typeof HOMEBOT !== 'undefined') HOMEBOT.draw(); }
      else keep(pic('bot-' + s.id), box, 'style');
      sh.close();
    });
  }
  function keep(src, box, to) {         // not now: it goes where it is kept (js/ui/haul.js)
    const i = new Image(), at = box.getBoundingClientRect(), w = Math.min(at.width, at.height) * 0.8; i.src = src;
    i.decode().then(() => U.haul.send([{kind: 'look', to, pic: i, at: new DOMRect(at.left + (at.width - w) / 2, at.top + (at.height - w) / 2, w, w)}], null, {quiet: true}), () => {});
  }
  function ground(s, id) {              // the arena that comes with it, and a button to fight in it from now on (its floor puts the whole of it on: js/core/mylab.js)
    const sh = U.sheet(`<div class="bp-new land"><img src="${pic('arena-' + id)}" alt=""></div><h2>${U.esc(s.name)} Arena</h2>${later('Use it')}`, {mid: true, x: false, cls: CLS, onClose: () => setTimeout(() => U.drop(sh.el), 220)});
    U.H.sfx('promo'); U.confetti();
    for (const b of sh.el.querySelectorAll('[data-v]')) b.addEventListener('click', () => {
      if (b.dataset.v === '1') { const E = LFMyLab.session(LFArenaKit.home()); if (E.equip('floor:' + id).ok) { LFMyLab.commit(E.out()); U.H.lab.battle(); U.H.lab.done(); U.H.sfx('tick'); U.H.buzz(10); } }
      else keep(pic('arena-' + id), sh.el.querySelector('.bp-new'), 'arena');
      sh.close();
    });
  }

  // ---------- what it costs ----------
  const ask = (cls, html, price, name, list) => new Promise(res => {          // what you get, and the key with its price (Get Platinum, if you are short). The X or a tap outside puts it away. list: the rewards paid for (the odds of any cases in it are behind the small i)
    const short = LFProgress.bucks() < price;
    const s = U.sheet(`<div class="bp-in">${html}</div><div class="ka2 one"><button class="key p" type="button" data-v="1"${short ? '' : ' data-buy'} aria-label="${short ? `Get ${LF_CONFIG.premium}` : `${name}: ${price} ${LF_CONFIG.premium}`}">${short ? '<b>Get Platinum</b>' : U.price('bucks', price)}</button></div>`, {mid: true, cls: CLS + ' ' + cls, onClose: v => res(v ? short ? 'shop' : 'yes' : '')});
    const n = {}; for (const r of list) if (r && r.case) n[r.case] = (n[r.case] || 0) + 1;
    U.odds(s, s.el.querySelector('.bp-in'), n);
    s.el.querySelector('[data-v]').addEventListener('click', () => s.close(true));
  });
  async function offer(...a) { if (asking) return ''; asking = true; const v = await ask(...a); asking = false; if (v === 'shop') shop(); return v === 'yes'; }
  // the Bad lane: its picture from the top of the Shop, and all that is in it, added up, as it comes to at your level (LFPass.gives)
  async function buy() {
    if (P().at(LFProgress.pro).own) return;
    const L = C().tiers.map(t => t[1]), g = P().gives('b', LFProgress.pro), n = {}; for (const r of g.more) if (r.case) n[r.case] = (n[r.case] || 0) + 1;
    const one = (ic, q, name, cls = '') => `<span${cls ? ` class="${cls}"` : ''} role="img" aria-label="${q} ${name}">${ic}<b class="q">${q}</b></span>`;
    const sum = `${g.coins ? one(U.ic('coin'), U.fmt(g.coins), 'credits', 'w') : ''}${g.bucks ? one(U.ic('bucks'), U.fmt(g.bucks), LF_CONFIG.premium, 'w') : ''}${Object.keys(LFBalance.RARITIES).filter(k => g.cards[k]).map(k => one(`<i class="hexq" style="--rc:${LFBalance.RARITIES[k].col}"></i>`, g.cards[k], `${LFBalance.RARITIES[k].name} cards`)).join('')}${Object.keys(n).map(k => one(U.rwIcon({case: k}), '×' + n[k], 'specimen cases')).join('')}`;
    if (!await offer('all', `<div class="bp-all"><img src="${pic('offer')}" alt=""><h2 class="bp-gold">Bad Pass</h2><div class="bp-sum">${sum}</div></div>`, C().price, 'Unlock the Bad Pass', L)) return;
    if (!LFProgress.buyPass()) { U.H.sfx('tick'); return render(true); }
    U.H.play('buy', {own: true}); U.H.buzz([30, 60, 30, 60, 50]);
    render(true); U.H.navUI(); U.confetti(); U.pass.unlocked();
    const road = body.querySelector('.bp-road'); road.classList.add('just'); setTimeout(() => road.classList.remove('just'), 1500);   // the lane lights up from where you are
    go(1, true); setTimeout(() => { if (U.H.scr === 'pass' && !document.querySelector('.sh') && P().stateOf(LFProgress.pro, 'b', 1) === 'ready') claim('b', 1); }, U.reduce() ? 0 : 1300);   // and the gift for buying it: tier 1's, handed over at once
  }
  // the rest of the tier you are on: the next one, and its two rewards
  async function fill() {
    const a = P().at(LFProgress.pro), cost = P().fillCost(LFProgress.pro); if (a.max) return;
    const n = a.tier + 1, f = prize('f', n), b = prize('b', n), one = (l, r) => `<span class="${l}${star(r) ? ' star' : ''}" role="img" aria-label="${l === 'b' ? 'Bad' : 'Free'}: ${U.esc(title(r))}">${icon(r)}${num(r)}${l === 'b' && !a.own ? '<i class="lk"></i>' : ''}</span>`;
    if (!await offer('one', `<h2>Tier ${n}</h2><div class="bp-two" style="--liq:${LFLabs.of(LFProgress.pro.rp).liquid}">${one('f', f)}${flask(n, true)}${one('b', b)}</div>`, cost, `Tier ${n}`, [f, a.own ? b : null])) return;
    const from = fullTo(a), out = LFProgress.fillPass();
    if (!out) { U.H.sfx('tick'); return render(true); }
    U.H.play('buy', {own: true}); U.H.buzz([20, 40, 30]); render(true, {from: U.reduce() ? null : from}); U.H.navUI();
    go(out.to, true); const o = body.querySelector('.bpr.at .or'); if (!o) return;
    o.classList.add('pop'); setTimeout(() => o.classList.remove('pop'), 1300); setTimeout(() => { const r = o.getBoundingClientRect(); U.burst(r.left + r.width / 2, r.top + r.height / 2, {n: 34, colors: ['#ffffff', LFLabs.of(LFProgress.pro.rp).liquid, '#ffd75a']}); U.H.sfx('tick'); }, U.reduce() ? 0 : 620);
  }
  return {init, render, warm: ready, refresh() { if (el && U.H.scr === 'pass') render(true); }, claim, buy, fill, go, state: () => ({big, rows: rows.length})};
})());
