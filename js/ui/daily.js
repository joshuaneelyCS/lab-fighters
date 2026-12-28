// The daily gifts: the box the present on Home opens into (js/ui/gift.js), over Home and not a page of its own. Nine pockets in a square,
// one a day along a path (there, back, and there again) from something small to the big one at the end (LF_CONFIG.daily). Each shows just
// its item, standing on the Shop's floor in the Shop's thin border (its pictures, its keys: css/shop.css): the ones you have are ticked,
// with the way behind you lit; today's is lit, with Claim on it; tomorrow's says how long till midnight. Claimed, it jumps, bursts, and
// what was in it falls into your balance or opens in the reveal.
// The rules: js/core/daily.js. The box itself is a picture: tools/gift/box.py, into media/gift.
LFUI.add('daily', (() => {
  const U = LFUI, ART = ['box', 'way', 'panel', 'panel-g'].map(n => `media/gift/${n}.webp?v=1`);
  const PAPER = ['#ffffff', '#ff5fc4', '#ff2f9f', '#5fe8ff', '#28b4ec'];   // the present's pink paper and its cyan ribbon, in pieces
  let S = null, snap = null, busy = false, was = null, timer = 0, warmed = null;      // S: the box while it's open
  const look = () => { const p = LFProgress.pro; return {at: LFDaily.at(p), ready: LFProgress.dailyReady()}; };
  const spot = i => { const r = Math.floor(i / 3), c = i % 3; return [r % 2 ? 2 - c : c, r]; };           // the path: along, down, back, down, along
  const name = r => r.bucks ? `${r.bucks} ${LF_CONFIG.premium}` : LFMilestones.describe(r).title;
  const pic = r => r.case ? 'c-' + r.case : r.cats ? 'x-' + Object.keys(r.cats)[0] : r.bundle ? 'p-mix' : r.bucks ? 'pc-stack' : r.coins < 50 ? 'cr-s' : 'cr-m';      // what it looks like: the Shop's picture of it, with its own shade and reflection
  function left() {                                               // until the next one: hours, then minutes
    const m = Math.max(1, Math.ceil((LFDaily.next(LFProgress.pro) - Date.now()) / 6e4)), h = Math.floor(m / 60);
    return h ? {s: h + 'h', say: h === 1 ? '1 hour' : h + ' hours'} : {s: m + 'm', say: m === 1 ? '1 minute' : m + ' minutes'};
  }

  // ---------- the box ----------
  function pocket(r, i, all) {
    const st = i < snap.at ? 'done' : i > snap.at ? '' : snap.ready ? 'now' : 'wait', q = U.rwQty(r), [c, l] = spot(i), big = i === all.length - 1, art = pic(r), t = st === 'wait' && left();
    const cls = `gb-t ${st}${big ? ' end' : ''}`, at = `style="--c:${c};--r:${l}"`, say = `Day ${i + 1}: ${U.esc(name(r))}`;
    const in_ = `<small>${i + 1}</small><span class="it"><img class="${art}" src="media/shop/${art}.webp?v=2" alt="" draggable="false">${q ? `<b>${q}</b>` : ''}</span>`;
    return st === 'now' ? `<button class="${cls}" ${at} type="button" data-daily aria-label="Claim today's gift. ${say}">${in_}<span class="key g"><b>Claim</b></span></button>`
      : `<span class="${cls}" ${at} role="img" aria-label="${say}${st === 'done' ? ', claimed' : t ? `, in ${t.say}` : ''}">${in_}${st === 'done' ? `<i>${U.ic('check')}</i>` : t ? `<span class="key d">${U.ic('clock')}<b>${t.s}</b></span>` : ''}</span>`;
  }
  function inside() {
    if (!busy || !snap) snap = look();                            // (while one bursts, the box stays as it was)
    const all = LF_CONFIG.daily.gifts;
    return all.slice(1).map((r, i) => { const [a, b] = spot(i), [c, d] = spot(i + 1); return `<i class="gb-a${i < snap.at ? ' on' : ''}" style="--c:${(a + c) / 2};--r:${(b + d) / 2};--i:${i}" aria-hidden="true"></i>`; }).join('') + all.map(pocket).join('');
  }
  function draw() { if (S) S.in.innerHTML = inside(); goals(); }

  // ---------- today's goals, three under the gifts (js/core/goals.js) ----------
  const SAY = {fight: () => 'Fight', win: () => 'Win', block: () => 'Block shots', mix: g => 'Different constructs in a match', strong: () => 'Win with half your health', draw: g => 'Draw ' + U.H.nameAt(g.c, U.H.ob.lvl[g.c])};
  function goal(g, i) {
    const done = LFGoals.done(g), say = U.esc(SAY[g.k](g)), pay = `<span class="gl-c"><img src="media/shop/cr-s.webp?v=2" alt="" draggable="false">${U.fmt(LFProgress.pays(g.coins))}</span>`;
    const in_ = `<b class="gl-t">${say}</b>${g.paid ? `<i>${U.ic('check')}</i>` : done ? `${pay}<span class="key g"><b>Claim</b></span>` : `${pay}<span class="gl-b"><u style="width:${Math.round(g.at / g.n * 100)}%"></u><em>${g.at}/${g.n}</em></span>`}`;
    return done && !g.paid ? `<button type="button" class="gl-g now" data-goal="${i}" aria-label="Claim: ${say}">${in_}</button>` : `<div class="gl-g${g.paid ? ' done' : ''}" role="img" aria-label="${say}: ${g.paid ? 'claimed' : `${g.at} of ${g.n}`}">${in_}</div>`;
  }
  function goals() { if (S) S.el.querySelector('.gl').innerHTML = LFProgress.goals().map(goal).join(''); }
  function claimGoal(b) {
    if (busy) return;
    const H = U.H, r = b.querySelector('.gl-c').getBoundingClientRect(), out = LFProgress.claimGoal(+b.dataset.goal); H.sfx('tick'); if (!out) return goals();
    U.hold(out.coins, 0); U.chips(); H.buzz([15, 30, 15]); goals(); H.navUI();
    const at = {x: r.left + r.width / 2, y: r.top + r.height / 2}, chip = document.querySelector('#resbar [data-coin]'), quiet = () => { busy = false; U.hold(0); U.chips(); };
    U.burst(at.x, at.y, {n: 26, v0: 100, v1: 380, g: 620, confetti: true, colors: PAPER});
    if (!chip || U.reduce()) return quiet();
    busy = true; U.flyCoins(at, chip, out.coins, {n: 6, base: LFProgress.coins() - out.coins, done: quiet});
  }
  const warm = () => warmed || (warmed = Promise.all([...ART, ...new Set([...LF_CONFIG.daily.gifts.map(r => pic(r) + '.webp?v=2'), ...['cap-g', 'cap-g-m', 'cap-d', 'cap-d-m'].map(n => n + '.webp?v=1')].map(n => `media/shop/${n}`))].map(src => new Promise(ok => { const i = new Image(); i.onload = i.onerror = ok; i.src = src; }))));      // its pictures, fetched before you ask for it (js/ui/gift.js)

  function open(from) {                                           // from: where the present stands, {x, y} on the screen: it opens out of it
    if (S || !LFProgress.tutorialDone()) return;
    const el = U.el(`<div id="giftBox" class="stx dusk" role="dialog" aria-modal="true" aria-label="Daily gifts" tabindex="-1"><div class="gb"><img class="gb-bg" src="${ART[0]}" alt="" aria-hidden="true" draggable="false"><div class="gb-in"></div>
      <button class="gb-x" type="button" aria-label="Close">${U.ic('x')}</button></div><div class="gl" role="group" aria-label="Today's goals"></div></div>`), sh = U.$('shell'), me = S = {el, box: el.querySelector('.gb'), in: el.querySelector('.gb-in'), from, shut: false};
    draw(); sh.appendChild(el); sh.classList.add('gbm'); for (const n of ['pages', 'nav']) U.$(n).inert = true;
    el.addEventListener('click', e => { U.H.unlock(); const q = e.target.closest('[data-goal]'); if (e.target.closest('[data-daily]')) claim(); else if (q) claimGoal(q); else if (e.target === el || e.target.closest('.gb-x')) { U.H.buzz(6); close(); } });
    me.key = e => { if (e.key === 'Escape' && !U.busy()) { e.stopPropagation(); close(); } }; addEventListener('keydown', me.key, true);
    me.eye = new MutationObserver(() => { if (sh.hidden || !U.$('pgHome').classList.contains('on')) close(true); });      // (Home is left: it goes with it)
    me.eye.observe(sh, {attributes: true, attributeFilter: ['hidden']}); me.eye.observe(U.$('pgHome'), {attributes: true, attributeFilter: ['class']});
    const show = () => { if (S !== me || me.on) return; me.on = true; el.classList.add('on'); fly(me, false); el.focus({preventScroll: true}); };
    const img = el.querySelector('.gb-bg'); (img.decode ? img.decode() : Promise.resolve()).then(show, show); setTimeout(show, 500);
    if (U.credits) setTimeout(U.credits.warm, 400); U.H.warmCase();                                                     // (what paying out and opening need, got ready)
  }
  function fly(me, back) {                                        // out of the present, or back into it
    if (U.reduce()) return 0;
    const r = me.box.getBoundingClientRect(), f = me.from || {x: r.left + r.width / 2, y: r.top + r.height / 2}, small = `translate(${(f.x - r.left - r.width / 2).toFixed(1)}px,${(f.y - r.top - r.height / 2).toFixed(1)}px) scale(.2)`;
    if (back) { me.box.animate([{transform: 'none', opacity: 1}, {opacity: 1, offset: 0.7}, {transform: small, opacity: 0}], {duration: 190, easing: 'cubic-bezier(.5,0,.8,.5)', fill: 'both'}); return 190; }
    me.box.animate([{transform: small + ' rotate(-14deg)', opacity: 0, easing: 'cubic-bezier(.2,.7,.3,1)'}, {opacity: 1, offset: 0.2}, {transform: 'scale(1.05) rotate(1.5deg)', offset: 0.62, easing: 'ease-in-out'}, {transform: 'scale(.985)', offset: 0.82, easing: 'ease-in-out'}, {transform: 'none', opacity: 1}], {duration: 460});
    U.burst(f.x, f.y, {n: 22, v0: 140, v1: 420, g: 620, confetti: true, colors: PAPER}); return 460;
  }
  function close(now) {
    const me = S; if (!me) return; S = null; me.eye.disconnect(); removeEventListener('keydown', me.key, true); U.$('shell').classList.remove('gbm'); for (const n of ['pages', 'nav']) U.$(n).inert = false;
    const ms = now === true || !me.on ? 0 : fly(me, true); if (!ms) { me.el.remove(); return; }
    me.el.classList.add('out'); setTimeout(() => me.el.remove(), ms); if (U.gift) U.gift.back();
  }

  // ---------- opening one: paid and saved at once, then shown ----------
  function claim() {
    if (busy) return;
    const H = U.H, out = LFProgress.claimDaily(), rw = out && out.reward;
    H.sfx('tick'); if (!out) return draw();
    busy = true; was = false;
    U.hold(rw.coins ? out.got.coins : 0, rw.bucks || 0); U.chips();              // your balance shows the old number until it lands
    H.buzz(12);
    const b = S && S.in.querySelector('[data-daily]'), p = b && b.querySelector('.it');
    if (!p || U.reduce()) return land(out);
    b.classList.add('go'); b.disabled = true;
    p.animate([{transform: 'none', easing: 'ease-out'}, {transform: 'scale(1.12,.8)', offset: 0.18, easing: 'cubic-bezier(.2,.8,.4,1)'}, {transform: 'translateY(-10%) scale(1.3) rotate(-6deg)', offset: 0.44}, {transform: 'translateY(-11%) scale(1.36) rotate(6deg)', offset: 0.6},
      {transform: 'translateY(-11%) scale(1.42) rotate(-6deg)', offset: 0.76}, {transform: 'translateY(-11%) scale(1.3)', offset: 0.88}, {transform: 'translateY(-12%) scale(1.7)', opacity: 0}], {duration: 520, fill: 'both'});
    setTimeout(() => land(out), 470);
  }
  function land(out) {
    const H = U.H, rw = out.reward, r = S && S.in.querySelector('.now') && S.in.querySelector('.now').getBoundingClientRect();
    busy = false; snap = null;
    const quiet = () => { U.hold(0); U.chips(); };
    if (!r) { quiet(); H.navUI(); U.openLeft(); return; }         // you closed the box meanwhile: it's yours already (and a case opens over Home)
    const at = {x: r.left + r.width / 2, y: r.top + r.height / 2};
    H.buzz([15, 30, 15]);
    U.burst(at.x, at.y, {n: 46, v0: 120, v1: 520, g: 620, confetti: true, colors: PAPER});
    draw(); H.navUI();
    if (!U.reduce()) {                                            // the tick stamped on it, and the arrow to the next one lit
      const t = S.in.querySelectorAll('.gb-t')[out.i], a = S.in.querySelectorAll('.gb-a')[out.i], tick = t.querySelector('i');
      if (tick) tick.animate([{transform: 'scale(2.6)', opacity: 0, easing: 'cubic-bezier(.5,0,.9,.6)'}, {transform: 'scale(.86)', opacity: 1, offset: 0.6}, {transform: 'none'}], {duration: 320, delay: 160, fill: 'backwards'});
      if (a && a.classList.contains('on')) a.animate([{opacity: 0, transform: 'scale(.5)'}, {opacity: 1, transform: 'scale(1.5)', offset: 0.5}, {opacity: 1, transform: 'none'}], {duration: 420, delay: 360, fill: 'backwards', easing: 'ease-out'});
    }
    if (rw.coins || rw.bucks) {
      const bk = !rw.coins, v = bk ? rw.bucks : out.got.coins, chip = document.querySelector(`#resbar [data-${bk ? 'bucks' : 'coin'}]`);
      if (!chip || U.reduce()) return quiet();
      U.flyCoins(at, chip, v, {n: bk ? 5 : 8, bucks: bk, base: (bk ? LFProgress.bucks() : LFProgress.coins()) - v, done: quiet});
    } else if (rw.cats) U.haul.deal(Object.entries(out.got.cats).map(([k, n]) => ({kind: 'atom', k, n})), () => { U.refresh(); H.navUI(); });
    else if (rw.bundle) H.reveal({mats: out.got.mats, bp: [], coins: 0}, {title: 'Daily gift'}, () => { U.refresh(); H.navUI(); });
    else if (out.case) U.openCase(out.case.id, () => H.navUI());
  }

  // ---------- midnight: the next one is there, whatever you are looking at ----------
  function tick() {
    clearTimeout(timer); timer = 0; if (document.hidden) return;
    timer = setTimeout(tick, 60050 - Date.now() % 6e4);           // once a minute, on the minute
    if (busy || U.$('shell').hidden || !LFProgress.tutorialDone()) return;       // (in a match it waits: Home counts again when you are back)
    if (LFDaily.mend(LFProgress.pro)) LFProgress.save();
    const now = look(), fresh = LFGoals.today(LFProgress.pro, LFProgress.mine()); if (fresh) { LFProgress.save(); U.H.navUI(); U.chips(); }
    if (now.ready !== was) { was = now.ready; U.H.navUI(); }      // (null, the first time: counted again, to be sure)
    if (S && (fresh || !snap || snap.at !== now.at || snap.ready !== now.ready)) return draw();      // what is drawn is no longer so
    const b = S && S.in.querySelector('.wait'); if (b) { const t = left(); U.setText(b.querySelector('.key b'), t.s); b.setAttribute('aria-label', `Day ${now.at + 1}: ${name(LF_CONFIG.daily.gifts[now.at])}, in ${t.say}`); }
  }
  function init() { document.addEventListener('visibilitychange', tick); tick(); }
  return {init, open, close, warm, claim, tick, refresh: () => { if (S && !busy) draw(); }, state: () => ({open: !!S, on: !!S && !!S.on, busy, was, due: !!timer})};
})());
