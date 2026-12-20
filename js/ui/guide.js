// The training's guide: Dr. Sky, and the hand that shows what to press.
// She slides in from the left, big, and says one line; a tap (or a moment) and she slides back out. Then the hand shows it: the
// screen goes dark but for the one thing to press, and nothing else can be pressed. That is what makes the training go one way
// (the FIGHT button always says FIGHT). What comes next is worked out from the save and the screen you are on (want), so the game
// can be closed at any moment and carries on from there; only what she has said is remembered for as long as the game is open.
// In the arena the battle waits while she talks (say); then the line of words at the centre (#coach, index.html) keeps the move in
// sight and the hand draws it (tip, from drawGuide). Her face is only ever at the bottom, with what she says: beside those words it covered the battle (the owner, 2026-12-20).
// The training has six sections, on a bar above FIGHT: 1 the star, 2 the wall and the hand, 3 the first match, 4 the chest, an upgrade
// and the crawler, 5 its lesson, the bomb and the second match, 6 the laser, the bear and the last match. Each is ticked off as it is
// done: on Home on the bar itself, elsewhere the bar drops in for a moment (flash). A card she hands over comes up over her as she names it (card).
// Once training is done none of this runs, but for her and the hand in the later cards' lessons, and once more on Home: the look that
// training's last chest gave you (js/core/looks.js) goes on your robot, with her showing where, so a new player knows what cases are for (dress).
LFUI.add('guide', (() => {
  const U = LFUI, $ = id => document.getElementById(id), ART = 'media/guide/', POSES = ['talk', 'arms', 'cheer', 'shock'], N = 6;
  const LAB = '.nv[data-go="build"]', FIGHTTAB = '.nv[data-go="home"]', FIGHT = '#hub .hbattle';
  let root = null, dim = null, ring = null, box = null, txt = null, hand = null, next = null, iv = 0;
  const OUTMS = 240;                  // how long she takes to slide out
  let cur = null, said = new Set(), talk = [], fighting = false, busyTill = 0, was = null, tipOn = false, told = 0;

  const on = () => !LFProgress.tutorialDone();
  const due = () => LFProgress.pro.looks.tip;
  const dressing = () => !on() && !!due() && !!U.station && U.station.works;   // (where Customize can't be drawn there is no lesson in it)
  const esc = t => U.esc(t).replace(/\^/g, '<i class="gd-g">^</i>');      // the star's stroke, drawn: the letters' own ^ is a speck

  // ---------- the six sections ----------
  function done() {                   // how many are done
    const o = U.H.ob, s = o.step;
    if (!on()) return N;
    if (s === 'chest') return o.opened ? N : 3;
    const n = {spear: 0, curve: 0, wall: 1, hand: 1, match: 2, upgrade: 3, create: 3, crawl: 4, ball: 4, match2: 4, laser: 5, bear: 5, match3: 5}[s];
    return n == null ? 0 : n;
  }
  const TICK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.800l4.800 4.800L19.200 7.200"/></svg>';
  function bar(n = was == null ? done() : was) {
    let h = ''; for (let i = 0; i < N; i++) h += `<li class="${i < n ? 'ok' : i === n ? 'on' : ''}"><b>${i + 1}</b>${TICK}</li>`;
    return `<div class="trb" role="img" aria-label="Training: ${n} of ${N} done"><span>Training</span><ol>${h}</ol></div>`;
  }
  function fill(el, from, to) {       // sections from+1 to to are ticked off on this bar
    const li = el.querySelectorAll('li'); el.setAttribute('aria-label', `Training: ${to} of ${N} done`);
    for (let i = from; i < to; i++) setTimeout(() => { if (!li[i].isConnected) return; li[i].classList.remove('on'); li[i].classList.add('ok', 'new'); U.H.sfx('claim'); U.H.buzz(20); }, 380 + (i - from) * 220);
    if (li[to]) setTimeout(() => li[to].classList.add('on'), 700 + (to - from) * 220);
  }
  function sections() {               // a section was just done? shown; true while nothing else may come up
    const n = done(), H = U.H, now = performance.now();
    if (was == null || n < was) { was = n; return false; }
    if (n === was) return now < busyTill;
    const G = H.training;
    if (H.kitOn() || G.forge || G.busy || document.querySelector('.ov,.sh') || fighting) return false;
    if (H.scr === 'arena') { if (!$('over').hidden) return false; }        // (won a match: it is ticked off on Home)
    else if (H.scr === 'home') {
      const el = document.querySelector('#hub .trb'); if (!el) return false;
      fill(el, was, n); was = n; busyTill = now + 1150; return true;
    }
    const f = U.el(`<div id="gdFlash" class="${H.scr === 'arena' ? 'ar' : ''}">${bar(was)}</div>`);
    document.body.appendChild(f); fill(f.firstElementChild, was, n); was = n;
    setTimeout(() => { f.classList.add('out'); setTimeout(() => f.remove(), 260); }, 1750);
    if (H.scr !== 'arena') busyTill = now + 1800;
    return H.scr !== 'arena';
  }

  // ---------- what comes next: her line, then what the hand points at ----------
  // {id, say, pose: her line (said once) | none: straight to the hand; at: what to press then (a selector) | none: just talk, till a
  //  tap; wait: ms before it comes; bare: the hand alone, nothing dark (there is just the one button)}
  const STEPS = ['spear', 'curve', 'wall', 'hand', 'match', 'chest', 'upgrade', 'create', 'crawl', 'ball', 'match2', 'laser', 'bear', 'match3'];
  const says = (id, say, pose, o) => said.has(id) ? null : Object.assign({id, say, pose}, o);
  function want() {
    const H = U.H, o = H.ob, G = H.training, s = o.step, boot = $('boot');
    if (fighting || window.LFIntro && LFIntro.on || boot && !boot.classList.contains('out') || !STEPS.includes(s)) return null;
    if (H.kitOn()) return $('kitGo').hidden || $('kit').classList.contains('out') ? null : {id: 'collect', at: '#kitGo', bare: true, wait: 250};
    if (G.forge || document.querySelector('.ov,.sh')) return null;
    if (H.scr === 'home') {
      if (s === 'spear') return says('hi', 'Welcome to Bad Chemistry! I’m Dr. Sky.', 'talk', {wait: 450})
        || says('hi2', 'In our world, anything you draw comes to life!', 'talk')
        || {id: 'fight', say: 'But rival labs want to take us down. Let’s get you ready to fight!', pose: 'arms', at: FIGHT};
      if (['curve', 'wall', 'hand', 'match', 'ball', 'match2', 'bear'].includes(s)) return {id: 'fight1', say: 'Back to training!', pose: 'talk', at: FIGHT, wait: 300};
      if (s === 'chest') return o.opened ? {id: 'chest2', say: 'You did it! Open your last chest.', pose: 'cheer', at: '#crate', wait: 300} : {id: 'chest1', say: 'You won a chest! Let’s see what’s in it.', pose: 'cheer', at: '#crate', wait: 300};
      if (s === 'upgrade') return {id: 'lab', say: 'Atoms! They make your cards stronger. To the Laboratory!', pose: 'talk', at: LAB, wait: 300};
      if (s === 'create') return {id: 'lab2', say: 'There’s a new card to build in the Laboratory!', pose: 'arms', at: LAB, wait: 300};
      if (s === 'crawl') return {id: 'fight2', say: 'Time to try your new card!', pose: 'arms', at: FIGHT, wait: 300};
      if (s === 'laser') return {id: 'fight3', say: 'You’re getting good. Now for my favorite part!', pose: 'cheer', at: FIGHT, wait: 300};
      if (s === 'match3') return {id: 'fight4', say: 'One rival to go!', pose: 'arms', at: FIGHT, wait: 300};
      return null;
    }
    if (H.scr === 'build') {
      if (G.busy) return {id: 'busy', hold: 1};
      const c = G.card, p = G.panel;
      if (c && !p) return c.act === 'up' ? {id: 'cell-' + c.k, say: 'Upgrade a card and it hits harder. Start with your star!', pose: 'talk', at: `.hcell[data-k="${c.k}"] .hex`, wait: 350} : {id: 'cell-' + c.k, say: 'You found a blueprint! Let’s build it.', pose: 'talk', at: `.hcell[data-k="${c.k}"] .hex`, wait: 250};
      if (c && p === c.k) return c.act === 'up' ? {id: 'up', at: '#dpUp', wait: 250} : {id: 'make', at: '#dpMake', wait: 250};
      if (c) return {id: 'x', say: `Level ${o.lvl[p]}! Every upgrade makes a card stronger.`, pose: 'arms', at: '#dpX', wait: 1500};
      if (STEPS.indexOf(s) >= STEPS.indexOf('crawl')) return says('made', 'The Acid Crawler! It eats walls for lunch.', 'talk', {wait: 800})
        || {id: 'tab', say: 'Every card has a counter. Learn them all and nobody beats you!', pose: 'arms', at: FIGHTTAB};
      if (s !== 'upgrade') return {id: 'tab2', at: FIGHTTAB};
    }
    return null;                      // (nothing to point at: never a screen you can't get out of)
  }

  // ---------- after training: your first look of your own, put on ----------
  // The arm on Home, the new one in its panel, and Done. It waits for a clear Home, and gives up rather than be in the way: the panel closed
  // or gone, or nothing to point at, and it is over
  let opened = false;
  const over = () => { opened = false; LFProgress.pro.looks.tip = ''; LFProgress.save(); return null; };
  const wearing = (k, id) => { const p = LFProgress.pro, L = p.look; return ({skin: p.skin, dance: p.cele, song: p.song, card: L.card, entrance: L.entrance}[k] || (L.wins || [])[0]) === id; };
  function dress() {
    const H = U.H, [k, id] = due().split(':'), S = U.station.state(), boot = $('boot');
    if (S.open) {
      opened = true; if (S.leaving >= 0) return over();
      const on_ = wearing(k, id), tile = document.querySelector(`.st-it[data-id="${id}"]`); if (!tile && !on_) return over();
      if (!document.querySelector('.stn.on') || S.act === 'spray') return {id: 'busy', hold: 1};
      return on_ ? {id: 'worn', say: 'Looking good! Cases can hold more: colours, dances, records...', pose: 'arms', at: '.st-done', wait: 500} : {id: 'wear', at: `.st-it[data-id="${id}"]`, wait: 350};
    }
    if (opened) return over();
    if (H.scr !== 'home' || window.LFIntro && LFIntro.on || boot && !boot.classList.contains('out') || H.kitOn() || document.querySelector('.ov,.sh,#mm,#giftBox') || U.credits && U.credits.cur || LFProgress.pro.welcome || !U.station.there) return null;
    return {id: 'arm', say: `You won a new ${LFLooks.name(k).toLowerCase()}! Let’s put it on.`, pose: 'cheer', at: '#stArm', wait: 500};
  }

  // ---------- on the screen ----------
  function build() {
    if (root) return;
    root = U.el(`<div id="gd" hidden>
      <div id="gdDim"></div><div id="gdRing"></div>
      <div id="gdCard" aria-hidden="true"></div>
      <div id="gdBox" role="status" aria-live="polite">
        <div id="gdSky" aria-hidden="true"><div>${POSES.map(p => `<img class="p-${p}" src="${ART}${p}.webp?v=1" alt="" draggable="false">`).join('')}</div></div>
        <div id="gdSay"><b class="gd-tag">Dr. Sky</b><p id="gdT"></p><i class="gd-more" aria-hidden="true"></i></div>
      </div>
      <button id="gdNext" type="button" aria-label="Continue"></button>
    </div>`);
    document.body.append(root); handUp();
    dim = $('gdDim'); ring = $('gdRing'); box = $('gdBox'); txt = $('gdT'); next = $('gdNext');
    box.querySelectorAll('img').forEach(i => i.decode && i.decode().catch(() => {}));   // (ready before she first slides in)
    dim.addEventListener('pointerdown', nudge);
    next.addEventListener('click', () => { U.H.unlock(); U.H.buzz(8); go(); });
  }
  function handUp() { if (!hand) document.body.append(hand = U.el(`<div id="gdHand" aria-hidden="true" hidden><i></i><b></b><span><img src="${ART}hand.webp?v=1" alt="" draggable="false"></span></div>`)); }
  const reset = (e, c) => { e.classList.remove(c); void e.offsetWidth; e.classList.add(c); };
  function nudge() {                  // pressed somewhere else: the hand and the ring say where again
    if (!cur || cur.at0 !== 'point') return;
    reset(ring, 'nudge'); reset(hand, 'nudge'); U.H.buzz(8);
  }
  const next1 = () => talk.length ? talk[0] : on() ? want() : dressing() ? dress() : null;
  function go() {                     // a tap, or she has been there long enough: her next line, or out she slides
    if (!cur || cur.at0 !== 'talk' || performance.now() - cur.came < 200) return;
    said.add(cur.id); if (cur.free) talk.shift();
    const d = next1();
    if (d && d.say && !said.has(d.id) && d.id !== cur.id && !d.wait) { cur = Object.assign({}, d); return speak(true); }   // (she stays: just her pose and her words change)
    cur.at0 = 'out'; cur.t0 = performance.now(); root.classList.add('g-away'); document.body.classList.remove('sky-on');
    if (cur.free && !talk.length) { U.H.hold(false); }
  }
  function hide() { document.body.classList.remove('sky-on'); if (root) { root.hidden = true; root.className = ''; } point(null); }
  function point(x, y, kind, flip, down) {   // the hand, its fingertip at (x, y) on the screen: 'tap' presses there over and over, 'draw' is moved by whoever calls
    if (!hand) return;
    if (x == null) { if (!hand.hidden) { hand.hidden = true; hand.className = ''; } return; }
    const c = kind + (flip ? ' fl' : '') + (down ? ' dn' : '');
    if (!hand.className.startsWith(c) || hand.className.replace(' nudge', '') !== c) hand.className = c;
    hand.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px)`; hand.hidden = false;
  }
  const rectOf = q => { const e = document.querySelector(q); if (!e) return null; const r = e.getBoundingClientRect(); return r.width > 4 && r.height > 4 ? r : null; };
  function aim(r) {                   // the light, the ring and the hand at what to press
    const W = innerWidth, H = innerHeight, small = r.width < 100, p = cur.at.startsWith('.nv') ? 2 : 8, x = r.left - p, y = r.top - p, w = r.width + 2 * p, h = r.height + 2 * p, q = Math.min(20, h / 2, w / 2);
    if (!cur.bare) {
      const hole = (x, y, w, h, q) => { const a = `a${q} ${q} 0 0 1 `; return `M${x + q} ${y}h${w - 2 * q}${a}${q} ${q}v${h - 2 * q}${a}${-q} ${q}h${2 * q - w}${a}${-q} ${-q}v${2 * q - h}${a}${q} ${-q}Z`; };
      const t = cur.at === FIGHT && rectOf('#hub .trb');       // (FIGHT: the training's bar over it stays lit too)
      dim.style.clipPath = `path(evenodd,"M0 0H${W}V${H}H0Z${hole(x, y, w, h, q)}${t ? hole(t.left - 8, t.top - 5, t.width + 16, y - t.top + 1, 14) : ''}")`;
      Object.assign(ring.style, {left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px', borderRadius: q + 'px'});
    }
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2, down = r.bottom > H - 70, flip = cx > W * 0.64;
    point(cx + (small ? 0 : r.width * (flip ? -0.2 : 0.2)), cy + (down ? -r.height * 0.04 : small ? 4 : r.height * 0.14), 'tap', flip, down);
  }
  function speak(stays) {             // in she slides, with her line
    const d = cur; d.at0 = 'talk'; d.came = performance.now();
    txt.innerHTML = esc(d.say); txt.classList.toggle('lg', d.say.length > 50);
    root.className = `g-on g-talk${d.free ? ' g-free' : ''}${d.up ? ' g-up' : ''} is-${d.pose || 'talk'}`; dim.style.clipPath = ''; root.hidden = false; point(null); document.body.classList.add('sky-on');   // (the arena's own words wait under hers)
    reset(box, stays ? 'turn' : 'in');
    const cd = $('gdCard'); cd.innerHTML = d.card ? U.H.cardIcon(d.card) : '';   // a card she hands you: up it comes, over her
    if (d.card) { reset(cd, 'in'); U.H.sfx('claim'); U.H.buzz(25); }
    d.till = d.at || d.free ? d.came + 1500 + d.say.length * 55 : Infinity;   // (what she only tells you waits for a tap)
    if (d.free && d.at) { const r = rectOf(d.at); if (r) aim(r); }
  }
  // runs ten times a second through the training (nothing is drawn unless something changed)
  function step() {
    if (!root) return;
    const tick = on() && sections(), now = performance.now(), d = talk.length || cur && cur.free && cur.at0 === 'out' ? talk[0] || cur : !on() ? dressing() ? dress() : null : tick ? {id: 'busy', hold: 1} : want();
    if (cur && cur.at0 === 'out') {   // on her way out
      if (now - cur.t0 < OUTMS) return;
      if (cur.free) { cur = null; hide(); if (!on() && !dressing()) return stop(); return; }
      cur.at0 = 'find'; cur.t0 = now; root.className = 'g-hold';
    }
    if (!d) { if (cur) { cur = null; hide(); } return on() || dressing() ? undefined : stop(); }
    if (!cur || cur.id !== d.id) {    // something new: the old goes, every press waits, and it comes up once its button stands still
      cur = Object.assign({}, d, {t0: now, r: '', at0: d.say && !said.has(d.id) ? 'in' : 'find'}); point(null);
      root.className = 'g-hold' + (d.free || d.bare ? ' g-thru' : ''); root.hidden = false; dim.style.clipPath = '';
    }
    if (cur.hold) return;
    if (cur.at0 === 'talk') { if (now > cur.till) go(); return; }
    if (cur.at0 !== 'point' && now - cur.t0 < (cur.at0 === 'in' || !cur.say ? cur.wait || 0 : 0)) return;
    if (cur.at0 === 'in') return speak();
    if (!cur.at) return;
    const r = rectOf(cur.at), k = r ? [r.left, r.top, r.width, r.height].join() : '';
    if (cur.at0 === 'point') { if (!r) { cur = null; hide(); } else if (k !== cur.r) { cur.r = k; aim(r); } return; }
    if (!r) { if (now - cur.t0 > 2500) hide(); return; }   // (its button isn't there: nothing is held back for it)
    if (k !== cur.r) { cur.r = k; return; }
    if (cur.at.startsWith('.hcell') && !cur.seek && (r.bottom > innerHeight - 110 || r.top < 60)) { cur.seek = true; document.querySelector(cur.at).scrollIntoView({block: 'center', behavior: 'instant'}); cur.r = ''; return; }   // (a small phone: the card is further down)
    cur.at0 = 'point'; root.className = `g-on ${cur.bare ? 'g-bare' : 'g-press'}`; aim(r);
  }
  function stop() { if (iv) clearInterval(iv); iv = 0; cur = null; talk = []; fighting = false; hide(); if (root) { root.remove(); root = null; } }
  function sync() {                   // the screen changed (index.html: navUI and the rest)
    if (!U.H || !U.H.ob) return;
    if (U.H.scr !== 'arena') tip(null);
    if (!on() && !talk.length && !dressing()) return root && !cur ? stop() : undefined;
    build(); if (!iv) iv = setInterval(step, 100);
    step();
  }

  // ---------- the arena ----------
  function tell(list) {               // her lines over a battle, which waits. A tap goes on, and a move drawn right away is drawn. at: what is lit as she says it; up: she stands higher, clear of the bottom
    talk = list.map((d, i) => Object.assign({id: 'talk' + ++told, pose: 'talk', free: true}, d));
    U.H.hold(true); cur = null; sync();
  }
  function clear() { if (talk.length || cur && cur.free) { talk = []; cur = null; hide(); U.H.hold(false); } tip(null); sync(); }
  function tip(x, y, a = 1, word = '') {   // the hand draws a move: its fingertip is here (drawGuide, every frame). word: what it is doing (a throw: HOLD, SLIDE, LET GO)
    if (x == null) { if (tipOn) { tipOn = false; point(null); if (hand) hand.style.opacity = ''; } return; }
    if (cur && cur.free) return tip(null);   // (once she has gone)
    handUp(); tipOn = true; point(x, y, 'draw'); hand.style.opacity = a < 1 ? a.toFixed(2) : '';
    const w = hand.children[1]; if (w.textContent !== word) { w.textContent = word; if (word) reset(w, 'wd'); }   // (beside the finger)
  }

  // ---------- FIGHT: the glass tube takes your robot to the arena, as it always does ----------
  function fight() {
    if (fighting) return;
    const L = U.launch && U.launch.can() ? U.launch.play({still: U.reduce()}) : null, t0 = performance.now();
    if (!L) return U.H.train();
    fighting = true; step();
    const w = setInterval(() => {
      if (!(L.t >= 2.98 || performance.now() - t0 > 6000) && fighting) return;
      clearInterval(w); if (!fighting) return;
      const c = U.el('<div id="gdCut"></div>'); document.body.appendChild(c);
      setTimeout(() => { fighting = false; U.H.train(); L.close(); c.classList.add('out'); setTimeout(() => c.remove(), 420); }, U.reduce() ? 0 : 190);
    }, 30);
  }

  function init() {
    addEventListener('click', e => {  // nothing but what she points at (her own talk, the account's way in and a sheet that is open aside)
      if (!cur || cur.free || cur.bare || !e.isTrusted || !e.target.closest || e.target.closest('#gd,#acIn,.sh')) return;
      const a = cur.at0 === 'point' && document.querySelector(cur.at); if (a && a.contains(e.target)) return;
      e.stopPropagation(); e.preventDefault(); nudge();
    }, true);
    addEventListener('keydown', e => {
      if (!cur || cur.free || cur.bare || document.querySelector('.sh')) return;
      if (e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); }
      else if ((e.key === 'Enter' || e.key === ' ') && cur.at0 === 'talk') { e.stopPropagation(); e.preventDefault(); go(); }
    }, true);
    addEventListener('pointerdown', () => { if (cur && cur.free) setTimeout(go, 0); }, true);
    addEventListener('resize', () => { if (cur && cur.at0 === 'point') { cur.r = ''; step(); } });
    sync();
  }
  return {init, sync, bar, done, say: tell, clear, tip, fight, rich: esc, get on() { return !!cur && !cur.free && !cur.bare; }, get now() { return cur && Object.assign({}, cur); }, get talking() { return !!(talk.length || cur && cur.free); }, get flying() { return fighting; }};
})());
