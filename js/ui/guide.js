// The training's guide: Dr. Sky, and the hand that shows what to press.
// She slides in from the left, big, and says one line at a time. Every line stays until you tap: her plate has a button that says so, and a tap
// anywhere does it too (the owner, 2026-12-21: nothing in the training scrolls on by itself). Then the hand shows what comes next: the
// screen goes dark but for the one thing to press, and nothing else can be pressed. That is what makes the training go one way
// (the FIGHT button always says FIGHT). What comes next is worked out from the save and the screen you are on (want), so the game
// can be closed at any moment and carries on from there; only what she has said is remembered for as long as the game is open.
// In the arena the battle waits while she talks (say); then the line of words at the centre (#coach, index.html) keeps the move in
// sight and the hand draws it (tip, from drawGuide). Her face is only ever at the bottom, with what she says: beside those words it covered the battle (the owner, 2026-12-20).
// Who she is: a scientist who has been out in the field and has seen it all, warm, a little snarky, and on your side. Keep her like that, and
// call them constructs, never cards. The bar above FIGHT counts training's three battles, ticked off as each is won (the owner, 2026-12-21), and nothing
// else. A construct she hands over comes up over her as she names it (card); so does the picture of what the rarities are (fig).
// At the end she says goodbye (step 'bye'): the Sandbox, your researcher name (form), and a present (index.html: farewell).
// Once training is done none of this runs, but for her and the hand in the later cards' lessons, and once more on Home: the look that
// her present gave you (js/core/looks.js) goes on your robot, with her showing where, so a new player knows what cases are for (dress).
LFUI.add('guide', (() => {
  const U = LFUI, $ = id => document.getElementById(id), ART = 'media/guide/', POSES = ['talk', 'arms', 'cheer', 'shock'], N = 3;
  const LAB = '.nv[data-go="build"]', FIGHTTAB = '.nv[data-go="home"]', FIGHT = '#hub .hbattle';
  let root = null, dim = null, ring = null, box = null, txt = null, hand = null, next = null, iv = 0;
  const OUTMS = 240;                  // how long she takes to slide out
  let cur = null, said = new Set(), talk = [], after = null, fighting = false, busyTill = 0, was = null, tipOn = false, told = 0;

  const on = () => !LFProgress.tutorialDone();
  const due = () => LFProgress.pro.looks.tip;
  const dressing = () => !on() && !!due() && !!U.station && U.station.works;   // (where Customize can't be drawn there is no lesson in it)
  const esc = t => U.esc(t).replace(/\^/g, '<i class="gd-g">^</i>').replace(/…/g, '...');      // the star's stroke, drawn: the letters' own ^ is a speck

  // ---------- the three battles ----------
  const done = () => on() ? Math.min(N, U.H.ob.won) : N;   // how many are won
  const TICK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.800l4.800 4.800L19.200 7.200"/></svg>';
  function bar(n = was == null ? done() : was) {
    let h = ''; for (let i = 0; i < N; i++) h += `<li class="${i < n ? 'ok' : i === n ? 'on' : ''}"><b>${i + 1}</b>${TICK}</li>`;
    return `<div class="trb" role="img" aria-label="Training: ${n} of ${N} battles won"><span>Training battles</span><ol>${h}</ol></div>`;
  }
  function fill(el, from, to) {       // battles from+1 to to are ticked off on this bar
    const li = el.querySelectorAll('li'); el.setAttribute('aria-label', `Training: ${to} of ${N} battles won`);
    for (let i = from; i < to; i++) setTimeout(() => { if (!li[i].isConnected) return; li[i].classList.remove('on'); li[i].classList.add('ok', 'new'); U.H.sfx('claim'); U.H.buzz(20); }, 380 + (i - from) * 220);
    if (li[to]) setTimeout(() => li[to].classList.add('on'), 700 + (to - from) * 220);
  }
  function sections() {               // a battle was just won? shown; true while nothing else may come up
    const n = done(), H = U.H, now = performance.now();
    if (was == null || n < was) { was = n; return false; }
    if (n === was) return now < busyTill;
    if (H.kitOn() || document.querySelector('.ov,.sh') || fighting) return false;
    const el = H.scr === 'home' && document.querySelector('#hub .trb'); if (!el) return false;   // (it is ticked off on Home, once you are back there)
    fill(el, was, n); was = n; busyTill = now + 1150; return true;
  }

  // ---------- what comes next: her line, then what the hand points at ----------
  // {id, say, pose: her line (said once) | none: straight to the hand; at: what to press then (a selector) | none: just talk; lit: what is lit
  //  while she says it; wait: ms before it comes; bare: the hand alone, nothing dark (there is just the one button); go: what her button says; act: done
  //  as you tap it; form: your name, asked for; fig: the picture over her}
  const STEPS = ['spear', 'curve', 'wall', 'hand', 'match', 'chest', 'upgrade', 'create', 'crawl', 'ball', 'match2', 'create2', 'laser', 'bear', 'match3', 'bye'];
  const says = (id, say, pose, o) => said.has(id) ? null : Object.assign({id, say, pose}, o);
  const recipe = k => { const n = U.H.CARDS[k].need, l = Object.keys(n).map(m => `${n[m]} ${U.H.mats[m]}`); return l.length > 1 ? l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1] : l[0]; };
  const MADE = {crawler: ['It’s alive! The Acid Crawler eats walls for lunch. Don’t name it. You’ll get attached.', 'cheer'], ball: ['Two new constructs in one day! My first one took me a month.', 'cheer'],
    battery: ['Charged and ready. Please don’t lick it.', 'cheer'], laser: ['A real Laser Cannon! Don’t look into the shiny end.', 'shock'], mirror: ['Ooh, shiny. And yes, you look great.', 'cheer'], bear: ['Look at that little face! Four new constructs, and you built every one of them.', 'cheer']};
  const BUILD = {crawler: 'Now the fun part. A blueprint is the design for a new construct, and atoms are what you build your first one from.', ball: 'One blueprint to go: the Bouncy Bomb. And yes, it’s exactly what it sounds like.',
    battery: 'Four blueprints to go! First the Lithium Battery: a little lithium, tucked into carbon.', laser: 'Next, the Laser Cannon. It runs on that battery you just made.', mirror: 'Now the Mirror. It’s pure silver.', bear: 'Last one: the Water Bear. I bet you can guess what it’s made of.'};
  const formula = k => `<div class="gd-rec">${Object.entries(U.H.CARDS[k].need).map(([m, n]) => `<span>${U.H.atile(m)}<b>×${n}</b></span>`).join('<i>+</i>')}<i>=</i>${U.H.cardIcon(k)}</div>`;   // what one of it takes, as a picture
  function rarities() {               // the four of them, a construct of each, and how many levels an upgrade gives it (js/balance.js: RARITIES)
    const EG = {Standard: 'spear', Variant: 'hand', Prime: 'laser', Hyper: 'well'}, R = U.H.rarities;
    return `<div class="gd-rar">${Object.keys(EG).map((r, i) => `<div style="--rc:${R[r].col};--i:${i}">${U.H.cardIcon(EG[r])}<b>${R[r].name}</b><span class="n">+${R[r].step}<small>level${R[r].step > 1 ? 's' : ''}</small></span></div>`).join('')}</div>`;
  }
  function want() {
    const H = U.H, o = H.ob, G = H.training, s = o.step, boot = $('boot');
    if (fighting || window.LFIntro && LFIntro.on || boot && !boot.classList.contains('out') || !STEPS.includes(s)) return null;
    if (H.kitOn()) return $('kitGo').hidden || $('kit').classList.contains('out') ? null : {id: 'collect', at: '#kitGo', bare: true, wait: 250};
    if (G.forge || document.querySelector('.ov,.sh,.hl')) return null;   // (.hl: what a case held is on its way in)
    if (H.scr === 'home') {
      if (s === 'spear') return says('hi', 'Welcome to Bad Chemistry! I’m Dr. Sky.', 'cheer', {wait: 450})
        || says('hi2', 'This is a world of science, where researchers make breakthroughs beyond human comprehension.', 'talk')
        || says('hi3', 'And here, you don’t just play your fighters. You DRAW them.', 'arms')
        || says('hi4', 'You’ll battle real players online, unlock new constructs, and work your way up to the strongest lab there is.', 'talk')
        || says('hi5', 'I’ve been out in the field for years. I’ve seen things melt that really shouldn’t melt. Stick with me and you’ll be fine.', 'arms')
        || {id: 'fight', say: 'Come on, let’s get you into the lab. I’ll show you how it works.', pose: 'cheer', at: FIGHT};
      if (['curve', 'wall', 'hand', 'match', 'ball', 'match2', 'bear'].includes(s)) return {id: 'fight1', say: 'There you are! Let’s pick up where we left off.', pose: 'talk', at: FIGHT, wait: 300};
      if (s === 'chest') return says('case' + o.won, 'You left your briefcase behind! Lucky for you, I went back for it.', 'arms', {wait: 300, go: 'Open it', act: () => H.openTraining()});
      if (s === 'upgrade') return {id: 'lab', say: 'Nice haul! Atoms, credits, and two blueprints. Come on, I’ll show you the Laboratory.', pose: 'cheer', at: LAB, wait: 300};
      if (s === 'create') return {id: 'lab2', say: 'You’ve still got something to build. Back to the Laboratory!', pose: 'arms', at: LAB, wait: 300};
      if (s === 'crawl') return {id: 'fight2', say: 'Time to see what your new constructs can do.', pose: 'arms', at: FIGHT, wait: 300};
      if (s === 'create2') return says('new4', 'Blueprints for a Laser Cannon, a Mirror, a Lithium Battery and a Water Bear? That’s my whole wish list.', 'shock', {wait: 300})
        || {id: 'lab3', say: 'And the atoms to build all four! To the Laboratory.', pose: 'cheer', at: LAB};
      if (s === 'laser') return {wait: 300, id: 'fight3', say: 'One battle to go. But first, let me show you how these four work. This is where it gets good.', pose: 'cheer', at: FIGHT};
      if (s === 'match3') return {id: 'fight4', say: 'One rival to go!', pose: 'arms', at: FIGHT, wait: 300};
      if (s === 'bye') return bye();
      return null;
    }
    if (H.scr === 'build') {
      if (G.busy) return {id: 'busy', hold: 1};
      const c = G.card, p = G.panel;
      if (c && c.act === 'create') {     // short of cards for its first upgrade: the Creation Lab, where atoms make them (index.html: LABT)
        const nm = H.CARDS[c.k].name;
        if (p) return p !== c.k ? {id: 'x-' + p, at: '#dpX', wait: 300} : !G.mk ? {id: 'sw', at: '#dpSw', wait: 300}
          : says('cr3', `Here’s what one takes: ${recipe(p)}. That recipe never changes. The more atoms you have, the more you can create.`, 'cheer', {fig: () => formula(p), wait: 350}) || {id: 'crgo', at: '#dpNew', wait: 250};
        if (G.tab === 'make') return {id: 'crcell', say: `Every construct you have is in here. Let’s make a few more of the ${nm}.`, pose: 'cheer', at: `#makeL .hcell[data-k="${c.k}"] .hex`, wait: 350};
        return says('cr1', 'Constructs level up, and every level makes them stronger. But to level one up, you need more of it.', 'talk', {wait: 350})
          || {id: 'crtab', say: 'Need extras you haven’t gotten from a briefcase? Don’t wait around. Come over to the Creation Lab!', pose: 'cheer', at: '#labMake'};
      }
      if (c && !p && G.tab === 'make') return {id: 'tocards', at: '#labCards', wait: 300};
      if (c && p === c.k && G.mk) return {id: 'crdone', say: 'Fresh out of the lab! Now let’s use them to level it up.', pose: 'cheer', at: '#dpSw', wait: 500};
      if (c && !p) return {id: 'cell-' + c.k, say: c.act === 'up' ? 'You’ve got everything you need. Let’s level this one up.' : BUILD[c.k], pose: 'talk', at: `.hcell[data-k="${c.k}"] .hex`, wait: 350};
      if (c && p === c.k && c.act === 'up') return says('up1', `See this bar? Your constructs fill it up. This time it takes ${G.cost}, and you’ve got them. Each upgrade takes more than the one before.`, 'cheer', {lit: '#dpBar', wait: 350})
        || {id: 'up', at: '#dpUp', wait: 250};
      if (c && p === c.k) return {id: 'make-' + p, at: '#dpMake', wait: 250};
      if (c) return H.ob.lvl[p] > 1 && !MADE[p] ? {id: 'x-' + p, say: `Level ${H.ob.lvl[p]}! See? Stronger already.`, pose: 'cheer', at: '#dpX', wait: 1500} : {id: 'x-' + p, say: (MADE[p] || ['Good as new!'])[0], pose: 'cheer', at: '#dpX', wait: 800};
      if (s === 'crawl') return says('made', (MADE[p] || MADE.ball)[0], 'cheer', {wait: 800})
        || says('rar1', 'One more thing before we go. Constructs come in four rarities, and each one is harder to come by than the last.', 'cheer', {fig: rarities})
        || says('rar2', `The rarer it is, the more levels every upgrade gives it: ${['Standard', 'Variant', 'Prime'].map(r => H.rarities[r].step).join(', ')}, or a whopping ${H.rarities.Hyper.step}.`, 'cheer', {fig: rarities, figs: 'steps'})
        || {id: 'tab', say: 'Okay, class dismissed. Let’s go break something.', pose: 'arms', at: FIGHTTAB};
      if (s === 'laser' && p) return says('made2', (MADE[p] || MADE.bear)[0], 'cheer', {wait: 800}) || {id: 'tab2', at: FIGHTTAB};
      if (s !== 'upgrade') return {id: 'tab2', at: FIGHTTAB};
    }
    return null;                      // (nothing to point at: never a screen you can't get out of)
  }
  function bye() {                    // training is over. What she says before she lets you go: the Sandbox, your name, and a present
    const H = U.H, me = H.name || 'Researcher';
    return says('bye1', 'You did it! Three rivals down, nine constructs learned, and only one small fire.', 'cheer', {wait: 700})
      || says('bye2', 'You know, I’ve trained a lot of researchers. Most of them learn the shapes and stop there.', 'talk')
      || says('bye3', 'You’re different. You see how it all fits together. You’ve got something other people just don’t have.', 'arms')
      || says('bye4', 'If you ever forget a construct, or want to try out a new reaction, use the Sandbox. Draw anything, test everything, no rival.', 'talk', {lit: '.nv[data-go="sandbox"]', up: true})
      || says('bye5', 'And do practice! Training’s over, so the cheat sheet’s gone. Becoming the best is up to you now.', 'arms')
      || says('name', 'One last thing: it’s time to pick your research name. Make it a good one, it goes on the door.', 'cheer', {form: true, go: 'That’s me'})
      || says('bye6', `${me}… Yeah. I’m going to be hearing that name a lot.`, 'cheer')
      || says('bye7', `I believe in you, ${me}. Go make the breakthroughs the rest of us missed.`, 'arms')
      || says('bye8', 'Oh, and I got you a little something. Don’t tell the others.', 'cheer', {go: 'Open it', act: () => H.farewell()});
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
        <div id="gdSky" aria-hidden="true"><div>${POSES.map(p => `<img class="p-${p}" src="${ART}${p}.webp?v=2" alt="" draggable="false">`).join('')}</div></div>
        <div id="gdSay"><b class="gd-tag">Dr. Sky</b><p id="gdT"></p>
          <input id="gdName" aria-label="Your research name" maxlength="16" autocomplete="nickname" autocapitalize="words" spellcheck="false" enterkeyhint="done" placeholder="Your name" hidden>
          <button id="gdGo" class="gd-go" type="button" tabindex="-1">Next</button></div>
      </div>
      <button id="gdNext" type="button" aria-label="Continue"></button>
    </div>`);
    document.body.append(root); handUp();
    dim = $('gdDim'); ring = $('gdRing'); box = $('gdBox'); txt = $('gdT'); next = $('gdNext');
    box.querySelectorAll('img').forEach(i => i.decode && i.decode().catch(() => {}));   // (ready before she first slides in)
    dim.addEventListener('pointerdown', nudge);
    next.addEventListener('click', () => { U.H.unlock(); go(true); });
    const nm = $('gdName'); $('gdGo').addEventListener('click', () => { U.H.unlock(); if (cur && cur.form) named(); else go(true); });
    nm.addEventListener('input', () => $('gdGo').classList.toggle('off', !tidy(nm.value)));
    nm.addEventListener('keydown', e => { e.stopPropagation(); if (e.key === 'Enter') { e.preventDefault(); named(); } });
    if (window.visualViewport) visualViewport.addEventListener('resize', lift);
  }
  // your research name: it is on the badge on Home, and what other players see (index.html: setName)
  const tidy = v => v.replace(/\s+/g, ' ').trim().slice(0, 16);
  function named() {
    const nm = $('gdName'), v = tidy(nm.value); if (!v) { reset($('gdSay'), 'no'); U.H.buzz(20); nm.focus(); return; }
    nm.blur(); U.H.setName(v); U.refresh(); U.H.sfx('claim'); go(true);
  }
  function lift() {                   // (the phone's keyboard is up: she and the name stay above it)
    const v = window.visualViewport; if (!root || !v) return;
    root.style.setProperty('--kb', (cur && cur.form ? Math.max(0, Math.round(innerHeight - v.height - v.offsetTop)) : 0) + 'px');
  }
  function handUp() { if (!hand) document.body.append(hand = U.el(`<div id="gdHand" aria-hidden="true" hidden><i></i><b></b><span><img src="${ART}hand.webp?v=1" alt="" draggable="false"></span></div>`)); }
  const reset = (e, c) => { e.classList.remove(c); void e.offsetWidth; e.classList.add(c); };
  function nudge() {                  // pressed somewhere else: the hand and the ring say where again
    if (!cur || cur.at0 !== 'point') return;
    reset(ring, 'nudge'); reset(hand, 'nudge'); U.H.buzz(8);
  }
  const next1 = () => talk.length ? talk[0] : on() ? want() : dressing() ? dress() : null;
  function go(tap) {                  // a tap: her next line, or out she slides
    if (!cur || cur.at0 !== 'talk' || performance.now() - cur.came < 350) return;   // (a second tap of the same press doesn't skip a line)
    const was = cur; said.add(cur.id); if (cur.free) talk.shift();
    if (tap) { U.H.sfx('tick'); U.H.buzz(8); }
    if (cur.act) { cur = null; hide(); return was.act(); }
    if (cur.free && !talk.length && after) { const f = after; after = null; U.H.hold(false); f(); if (cur !== was) return; }   // the last of them said: on with the lesson (which may have her say more)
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
    const W = innerWidth, H = innerHeight, q0 = cur.at0 === 'talk' && cur.lit || cur.at, small = r.width < 100, p = q0.startsWith('.nv') ? 2 : 8, x = r.left - p, y = r.top - p, w = r.width + 2 * p, h = r.height + 2 * p, q = Math.min(20, h / 2, w / 2);
    if (!cur.bare) {
      const hole = (x, y, w, h, q) => { const a = `a${q} ${q} 0 0 1 `; return `M${x + q} ${y}h${w - 2 * q}${a}${q} ${q}v${h - 2 * q}${a}${-q} ${q}h${2 * q - w}${a}${-q} ${-q}v${2 * q - h}${a}${q} ${-q}Z`; };
      const t = cur.at === FIGHT && rectOf('#hub .trb');       // (FIGHT: the training's bar over it stays lit too)
      dim.style.clipPath = `path(evenodd,"M0 0H${W}V${H}H0Z${hole(x, y, w, h, q)}${t ? hole(t.left - 8, t.top - 5, t.width + 16, y - t.top + 1, 14) : ''}")`;
      Object.assign(ring.style, {left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px', borderRadius: q + 'px'});
    }
    if (cur.at0 === 'talk') { root.classList.add('g-lit'); return; }   // (just lit, while she talks about it: there is nothing to press yet)
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2, down = r.bottom > H - 70, flip = cx > W * 0.64;
    point(cx + (small ? 0 : r.width * (flip ? -0.2 : 0.2)), cy + (down ? -r.height * 0.04 : small ? 4 : r.height * 0.14), 'tap', flip, down);
  }
  function speak(stays) {             // in she slides, with her line
    const d = cur; d.at0 = 'talk'; d.came = performance.now();
    txt.innerHTML = esc(d.say); txt.classList.toggle('lg', d.say.length > 50);
    root.className = `g-on g-talk${d.free ? ' g-free' : ''}${d.up ? ' g-up' : ''}${d.form ? ' g-form' : ''}${d.card ? ' g-card' : ''} is-${d.pose || 'talk'}`; dim.style.clipPath = ''; root.hidden = false; point(null); document.body.classList.add('sky-on');   // (the arena's own words wait under hers)
    reset(box, stays ? 'turn' : 'in');
    const cd = $('gdCard'), had = cd.dataset.k || '', k = d.card || (d.fig ? 'fig' : ''); cd.dataset.k = k;   // a construct she hands you, or a picture: up it comes, over her (and stays there, if her next line is about it too)
    if (k !== had || !cd.firstChild) { cd.innerHTML = d.card ? U.H.cardIcon(d.card) : d.fig ? d.fig() : ''; if (k) { reset(cd, 'in'); U.H.sfx('claim'); U.H.buzz(25); } }
    cd.classList.toggle('steps', d.figs === 'steps');
    $('gdGo').textContent = d.go || (d.free ? talk.length > 1 || after : !d.at) ? d.go || 'Next' : 'Got it';
    const nm = $('gdName'); nm.hidden = !d.form; $('gdGo').classList.toggle('off', !!d.form && !tidy(U.H.name));
    if (d.form) { nm.value = U.H.name; if (matchMedia('(pointer:fine)').matches) nm.focus({preventScroll: true}); }   // (a phone's keyboard comes up when you tap it)
    lift();
    const q = d.lit || d.free && d.at, r = q && rectOf(q); if (r) aim(r);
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
    if (cur.at0 === 'talk') return;   // (she waits for your tap)
    if (cur.at0 !== 'point' && now - cur.t0 < (cur.at0 === 'in' || !cur.say ? cur.wait || 0 : 0)) return;
    if (cur.at0 === 'in') return speak();
    if (!cur.at) return;
    const r = rectOf(cur.at), k = r ? [r.left, r.top, r.width, r.height].join() : '';
    if (cur.at0 === 'point') { if (!r) { cur = null; hide(); } else if (k !== cur.r) { cur.r = k; aim(r); } return; }
    if (!r) { if (now - cur.t0 > 2500) hide(); return; }   // (its button isn't there: nothing is held back for it)
    if (k !== cur.r) { cur.r = k; return; }
    if (cur.at.includes('.hcell') && !cur.seek && (r.bottom > innerHeight - 110 || r.top < 60)) { cur.seek = true; document.querySelector(cur.at).scrollIntoView({block: 'center', behavior: 'instant'}); cur.r = ''; return; }   // (a small phone: the card is further down)
    cur.at0 = 'point'; root.className = `g-on ${cur.bare ? 'g-bare' : 'g-press'}`; aim(r);
  }
  function stop() { if (iv) clearInterval(iv); iv = 0; cur = null; talk = []; after = null; fighting = false; hide(); if (root) { root.remove(); root = null; } }
  function sync() {                   // the screen changed (index.html: navUI and the rest)
    if (!U.H || !U.H.ob) return;
    if (U.H.scr !== 'arena') tip(null);
    if (!on() && !talk.length && !dressing()) return root && !cur ? stop() : undefined;
    build(); if (!iv) iv = setInterval(step, 100);
    step();
  }

  // ---------- the arena ----------
  function tell(list, then = null) {  // her lines over a battle, which waits, and what happens once the last is tapped away (then). at: what is lit as she says it; up: she stands higher, clear of the bottom
    after = then; talk = list.map((d, i) => Object.assign({id: 'talk' + ++told, pose: 'talk', free: true}, d));
    U.H.hold(true); if (cur && cur.at0 === 'talk' && cur.free && iv) { cur = Object.assign({}, talk[0]); return speak(true); }   // (she is there already: she just goes on)
    cur = null; sync();
  }
  function clear() { after = null; if (talk.length || cur && cur.free) { talk = []; cur = null; hide(); U.H.hold(false); } tip(null); sync(); }
  function skip() {                   // everything she has to say, said: on to what comes after it (the tests play the lessons through with this)
    for (let g = 0; talk.length && g < 40; g++) { const f = after; talk = []; after = null; cur = null; hide(); U.H.hold(false); if (f) f(); }
    sync();
  }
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
      if (!cur || cur.bare || document.querySelector('.sh') || cur.free && cur.at0 !== 'talk') return;
      if (e.key === 'Escape') { e.stopPropagation(); e.preventDefault(); }
      else if ((e.key === 'Enter' || e.key === ' ') && cur.at0 === 'talk' && !cur.form) { e.stopPropagation(); e.preventDefault(); go(true); }
    }, true);
    addEventListener('resize', () => { if (cur && cur.at0 === 'point') { cur.r = ''; step(); } });
    sync();
  }
  return {init, sync, bar, done, say: tell, skip, get lines() { return talk.map(d => d.say); }, clear, tip, fight, rich: esc, get on() { return !!cur && !cur.free && !cur.bare; }, get now() { return cur && Object.assign({}, cur); }, get talking() { return !!(talk.length || cur && cur.free); }, get flying() { return fighting; }};
})());
