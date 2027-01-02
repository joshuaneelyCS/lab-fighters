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
// On the way she lets you choose who you are, one of three each (PICK): a colour after the first battle, a soundtrack after the second (and who hosts, who plays
// the music), a celebration after the third. Then she shows you your lab and how to change it (lab), and her send-off is the last thing of all: your researcher
// name (form) and goodbye (bye; index.html: farewell). After that none of this runs, but for the later cards' lessons.
LFUI.add('guide', (() => {
  const U = LFUI, $ = id => document.getElementById(id), ART = 'media/guide/', POSES = ['talk', 'arms', 'cheer', 'shock'], N = 3;
  const LAB = '.nv[data-go="build"]', FIGHTTAB = '.nv[data-go="home"]', FIGHT = '#hub .hbattle';
  let root = null, dim = null, ring = null, box = null, txt = null, hand = null, next = null, iv = 0;
  const OUTMS = 240;                  // how long she takes to slide out
  let cur = null, said = new Set(), talk = [], after = null, fighting = false, busyTill = 0, was = null, tipOn = false, told = 0;

  const on = () => !LFProgress.tutorialDone();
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
  const STEPS = ['spear', 'curve', 'wall', 'hand', 'match', 'chest', 'upgrade', 'create', 'crawl', 'ball', 'match2', 'create2', 'laser', 'bear', 'swap', 'match3', 'bye'];
  const says = (id, say, pose, o) => said.has(id) ? null : Object.assign({id, say, pose}, o);
  const recipe = k => { const n = U.H.CARDS[k].need, l = Object.keys(n).map(m => `${n[m]} ${U.H.mats[m]}`); return l.length > 1 ? l.slice(0, -1).join(', ') + ' and ' + l[l.length - 1] : l[0]; };
  const MADE = {crawler: ['It’s alive! The Acid Crawler eats walls for lunch. Don’t name it. You’ll get attached.', 'cheer'], ball: ['Two new constructs in one day! My first one took me a month.', 'cheer'],
    battery: ['Charged and ready. Please don’t lick it.', 'cheer'], laser: ['A real Laser Cannon! Don’t look into the shiny end.', 'shock'], mirror: ['Ooh, shiny. And yes, you look great.', 'cheer'], bear: ['Look at that little face! Four new constructs, and you built every one of them.', 'cheer']};
  const BUILD = {crawler: 'Now the fun part. A blueprint is the design for a new construct, and atoms are what you build your first one from.', ball: 'One blueprint to go: the Bouncy Bomb. And yes, it’s exactly what it sounds like.',
    battery: 'Four blueprints to go! First the Lithium Battery: a little lithium, tucked into carbon.', laser: 'Next, the Laser Cannon. It runs on that battery you just made.', mirror: 'Now the Mirror. It’s pure silver.', bear: 'Last one: the Water Bear. I bet you can guess what it’s made of.'};
  const formula = k => `<div class="gd-rec">${Object.entries(U.H.CARDS[k].need).map(([m, n]) => `<span>${U.H.atile(m)}<b>×${n}</b></span>`).join('<i>+</i>')}<i>=</i>${U.H.cardIcon(k)}</div>`;   // what one of it takes, as a picture
  function rarities() {               // the four of them, a construct of each, and the level it starts at (js/balance.js: RARITIES)
    const EG = {Standard: 'spear', Variant: 'hand', Prime: 'laser', Hyper: 'well'}, R = U.H.rarities;
    return `<div class="gd-rar">${Object.keys(EG).map((r, i) => `<div style="--rc:${R[r].col};--i:${i}">${U.H.cardIcon(EG[r])}<b>${R[r].name}</b><span class="n">${R[r].start}<small>level</small></span></div>`).join('')}</div>`;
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
      if (s === 'upgrade') return missing('skin') || chose('skin', 'col2', 'Oh, now THAT is a look. I’d be scared of you.', 'cheer') || {id: 'lab', say: 'Nice haul! Atoms, credits, and two blueprints. Come on, I’ll show you the Laboratory.', pose: 'cheer', at: LAB, wait: 300};
      if (s === 'create') return {id: 'lab2', say: 'You’ve still got something to build. Back to the Laboratory!', pose: 'arms', at: LAB, wait: 300};
      if (s === 'crawl') return {id: 'fight2', say: 'Time to see what your new constructs can do.', pose: 'arms', at: FIGHT, wait: 300};
      if (s === 'create2') return tunes()
        || says('new4', 'Now, blueprints for a Laser Cannon, a Mirror, a Lithium Battery and a Water Bear? That’s my whole wish list.', 'shock', {wait: 300})
        || {id: 'lab3', say: 'And the atoms to build all four! To the Laboratory.', pose: 'cheer', at: LAB};
      if (s === 'laser') return tunes() || {wait: 300, id: 'fight3', say: 'One battle to go. But first, let me show you how these four work. This is where it gets good.', pose: 'cheer', at: FIGHT};
      if (s === 'swap') return says('six1', 'One rival left, and this is where it gets interesting. You know nine constructs. You’ve got six slots.', 'talk', {wait: 500})
        || {id: 'lab4', say: 'So before the last fight, you choose your six. To the Laboratory!', pose: 'cheer', at: LAB};
      if (s === 'match3') return {id: 'fight4', say: 'One rival to go! And you’ve got just the six for it.', pose: 'arms', at: FIGHT, wait: 300, bare: true};   // (bare: the Lab is open too, so that a six that lost can be changed)
      if (s === 'bye') return bye();
      return null;
    }
    if (s === 'bye' && (H.scr === 'lab' || H.scr === 'arena' && H.sandboxed())) return lab();   // (js/ui/customize.js: 'lab')
    if (H.scr === 'build') {
      if (G.busy) return {id: 'busy', hold: 1};
      const c = G.card, p = G.panel;
      if (s === 'swap' || s === 'match3') return six(s, G);
      const here = k => `#build .hcell.here[data-k="${k}"] .hex`;
      if (c && c.act === 'create') {     // short of cards for its first upgrade: atoms make them, in its panel (index.html: mkHTML)
        if (p) return p !== c.k ? {id: 'x-' + p, at: '#dpX', wait: 300} : !G.mk ? {id: 'sw', say: 'Need extras you haven’t gotten from a briefcase? Don’t wait around. Make your own!', pose: 'cheer', at: '#dpSw', wait: 300}
          : says('cr3', `Here’s what one takes: ${recipe(p)}. That recipe never changes. The more atoms you have, the more you can create.`, 'cheer', {fig: () => formula(p), wait: 350}) || {id: 'crgo', at: '#dpNew', wait: 250};
        return says('cr1', 'Constructs level up, and every level makes them stronger. But to level one up, you need more of it.', 'talk', {wait: 350})
          || {id: 'crcell', say: `Let’s make a few more of the ${H.CARDS[c.k].name}.`, pose: 'cheer', at: here(c.k), wait: 350};
      }
      if (c && p === c.k && G.mk) return {id: 'crdone', say: 'Fresh out of the lab! Now let’s use them to level it up.', pose: 'cheer', at: '#dpSw', wait: 500};
      if (c && !p) return {id: 'cell-' + c.k, say: c.act === 'up' ? 'You’ve got everything you need. Let’s level this one up.' : BUILD[c.k], pose: 'talk', at: here(c.k), wait: 350};
      if (c && p === c.k && c.act === 'up') return says('up1', `See this bar? Your constructs fill it up. This time it takes ${G.cost}, and you’ve got them. Each upgrade takes more than the one before.`, 'cheer', {lit: '#dpBar', wait: 350})
        || {id: 'up', at: '#dpUp', wait: 250};
      if (c && p === c.k) return {id: 'make-' + p, at: '#dpMake', wait: 250};
      if (c) return H.ob.lvl[p] > 1 && !MADE[p] ? {id: 'x-' + p, say: `Level ${H.ob.lvl[p]}! See? Stronger already.`, pose: 'cheer', at: '#dpX', wait: 1500} : {id: 'x-' + p, say: (MADE[p] || ['Good as new!'])[0], pose: 'cheer', at: '#dpX', wait: 800};
      if (s === 'crawl') return says('made', (MADE[p] || MADE.ball)[0], 'cheer', {wait: 800})
        || says('rar1', 'One more thing before we go. Constructs come in four rarities, and each one is harder to come by than the last.', 'cheer', {fig: rarities})
        || says('rar2', `The rarer it is, the higher the level it starts at: ${['Standard', 'Variant', 'Prime'].map(r => H.rarities[r].start).join(', ')}, or a whopping ${H.rarities.Hyper.start}. From there they all go up one level at a time.`, 'cheer', {fig: rarities, figs: 'steps'})
        || {id: 'tab', say: 'Okay, class dismissed. Let’s go break something.', pose: 'arms', at: FIGHTTAB};
      if (s === 'laser' && p) return says('made2', (MADE[p] || MADE.bear)[0], 'cheer', {wait: 800}) || {id: 'tab2', at: FIGHTTAB};
      if (s !== 'upgrade') return {id: 'tab2', at: FIGHTTAB};
    }
    return null;                      // (nothing to point at: never a screen you can't get out of)
  }
  // ---------- your own six ----------
  // Before the last battle (the owner said yes to it, 2027-01-01): nine constructs, six slots. What Core and Special are, one swap by the hand (the Rubber Hand back under its L, in the
  // Laser Cannon's place), and then the Lab is yours: nothing is dark, and the hand only says where to go on. That first swap moves the save on (index.html: putIn), so the lesson is
  // never asked for twice; the six go into the battle, and stay yours after it
  function six(s, G) {
    const p = G.panel;
    if (s === 'swap') {
      if (p) return p === 'hand' && !G.mk ? {id: 'six-use', at: '#dpUse', wait: 300} : {id: 'x-' + p, at: '#dpX', wait: 300};
      if (G.pick) return {id: 'six-slot', at: `#deckL .hcell[data-slot="${LFSlots.home('hand')}"] .hex`, wait: 250};
      if (G.tab !== 'special') return says('six2', 'These three are Core: one wall, one projectile, one specimen. They only trade places with their own kind.', 'talk', {lit: '#deckL', wait: 350})
        || {id: 'six-tab', say: 'The other three are Special, and they’ll take anything. Let’s put your Rubber Hand back in.', pose: 'cheer', at: '#labSpec'};
      return {id: 'six-hand', at: '#build .hcell.here[data-k="hand"] .hex', wait: 300};
    }
    if (p || G.pick) return null;     // (busy with one: the hand keeps away)
    return (said.has('six-tab') ? says('six3', 'Swapped! An L makes your Rubber Hand again, and the Laser Cannon waits here until you want it.', 'cheer', {lit: '#deckL', wait: 600}) : null)
      || says('six4', 'Now make it yours. Open a construct, press Use, and build the six you’d bet on.', 'arms', {wait: 350})
      || {id: 'six-go', at: FIGHTTAB, bare: true, wait: 2500};
  }
  // ---------- who you are: three to choose from, now and then (LF_CONFIG.looks.picks) ----------
  // A line of hers with d.pick, a kind of look: the three stand over her, alive, a tap puts one on trial, and her button takes it. What is chosen is in the
  // save (pro.looks.picked), so a training left halfway asks only for what is still missing
  const PICK = {
    skin: () => says('col1', 'One win and you’re already famous! Well, I’ve heard of you. But nobody makes history in factory white.', 'shock', {wait: 500})
      || says('pick-skin', 'Let’s get you suited up. Which one’s you?', 'cheer', {pick: 'skin', go: 'That’s me'}),
    song: () => says('song1', 'Two down! You know what every great researcher has? Their own soundtrack.', 'arms', {wait: 500})
      || says('pick-song', 'Tap one to hear it. Take the one that makes you want to break something.', 'cheer', {pick: 'song', go: 'That’s mine'}),
    victory: () => says('gift1', 'Oh, and I got you a little something. Don’t tell the others.', 'arms', {wait: 300})
      || says('pick-victory', 'Your own celebration! Win, and they have to stand there and watch it. Pick one.', 'cheer', {pick: 'victory', go: 'That’s mine'})
  };
  const missing = (...ks) => { for (const k of ks) if (!LFLooks.picked(k)) return PICK[k](); return null; };
  const chose = (k, id, say, pose) => said.has('pick-' + k) ? says(id, say, pose) : null;   // (what she makes of it: only right after)
  const tunes = () => missing('skin', 'song')   // your soundtrack, and what it is for
    || chose('song', 'host1', 'Good taste! Here’s how it works: the higher ranked player hosts, so you battle in their lab. The other one gets the aux.', 'talk')
    || chose('song', 'host2', 'So it’s either your lab or your music. Every single time.', 'arms');
  const NAMES = {skin: id => LF_CONFIG.skins.find(s => s.id === id).name, song: id => LF_CONFIG.songs.find(s => s.id === id).name, victory: id => LFLooks.item({kind: 'victory', id}).name};
  let P = null;                        // the three on show: {kind, at: the one on trial, list: [{id, el, live}], raf}
  function offer(kind, into) {
    putAway(); const S = P = {kind, at: null, list: [], raf: 0, t0: performance.now()}, w = Math.min(126, (Math.min(innerWidth, 430) - 40) / 3);
    into.innerHTML = `<div class="gd-pick p-${kind}" role="radiogroup"></div>`; const row = into.firstChild; row.style.setProperty('--pw', w + 'px');
    S.list = LFLooks.offer(kind).map(id => {
      const b = U.el(`<button type="button" role="radio" aria-checked="false" data-id="${id}"><span class="gd-pic"></span><b>${U.esc(NAMES[kind](id))}</b></button>`), pic = b.firstChild, o = {id, b, live: null}; row.append(b);
      if (kind === 'song') { const s = LF_CONFIG.songs.find(s => s.id === id); b.style.setProperty('--sc', s.col); pic.innerHTML = U.looks.record(s.cover); if (U.H.song) U.H.song.load(id); }
      else { o.live = U.looks.live({kind, id}, w * .8); pic.append(o.live.el); }
      b.addEventListener('click', () => { if (P !== S || !cur || cur.pick !== kind || S.at === id) return; S.at = id; o.t0 = performance.now(); U.H.unlock(); U.H.sfx('tick'); U.H.buzz(12);
        for (const q of S.list) { q.b.classList.toggle('on', q === o); q.b.setAttribute('aria-checked', q === o); }
        $('gdGo').classList.remove('off'); if (kind === 'song' && U.H.song) U.H.song.demo(id); });
      return o;
    });
    const loop = 3.4, tick = () => { if (P !== S) return; S.raf = requestAnimationFrame(tick); const n = performance.now(); for (const o of S.list) if (o.live) { const t = (n - (o.t0 || S.t0)) / 1000; o.live.draw(.72 + t % loop); } };   // (each at its move, over and over; the one you tap starts it afresh)
    if (S.list[0].live) { if (U.reduce()) setTimeout(() => { if (P === S) for (const o of S.list) o.live.draw(1.6); }, 600); else tick(); }
  }
  function putAway() { const S = P; P = null; if (!S) return; cancelAnimationFrame(S.raf); for (const o of S.list) if (o.live) o.live.stop(); if (S.kind === 'song' && U.H.song) U.H.song.demo(null); }
  function choose() {                  // her button: the one on trial is yours, and on
    if (!P || !P.at) { reset($('gdSay'), 'no'); return U.H.buzz(20); }
    const l = {kind: P.kind, id: P.at}; LFProgress.pickLook(l); U.H.sfx('claim'); U.H.buzz([20, 30, 40]); go(true); putAway(); $('gdCard').innerHTML = ''; $('gdCard').dataset.k = ''; U.refresh();
  }

  // ---------- the end ----------
  // The battles are won: your celebration, then your lab and how to change it, played for real (the Sandbox, Edit Lab, a mood, Done), and her send-off, the
  // last thing of all (the owner, 2026-12-22)
  const SANDBOX = '.nv[data-go="sandbox"]', shown = () => LFLooks.picked('lab'), labShown = () => { if (!shown()) { LFProgress.pro.looks.picked.push('lab'); LFProgress.save(); } };
  function bye() {
    const me = U.H.name || 'Researcher';
    return says('bye1', 'You did it! Three rivals down, nine constructs learned, and only one small fire.', 'cheer', {wait: 700})
      || missing('skin', 'song', 'victory')
      || chose('victory', 'fit', 'I’m going to pretend I’m not a little jealous.', 'arms')
      || (shown() ? null : says('lab-1', 'One more thing. When you outrank them, they come to your lab. So let’s make it worth the trip.', 'talk')
        || {id: 'lab-go', at: SANDBOX, wait: 200})
      || says('bye2', 'You know, I’ve trained a lot of researchers. Most of them learn the shapes and stop there.', 'talk', {wait: 400})
      || says('bye3', 'You’re different. You see how it all fits together. You’ve got something other people just don’t have.', 'arms')
      || says('bye5', 'Now practice! Training’s over, and becoming the best is up to you.', 'arms')
      || says('name', 'One last thing: it’s time to pick your research name. Make it a good one, it goes on the door.', 'cheer', {form: true, go: 'That’s me'})
      || says('bye6', `${me}… Yeah. I’m going to be hearing that name a lot.`, 'cheer')
      || says('bye7', `I believe in you, ${me}. Go make the breakthroughs the rest of us missed.`, 'arms', {go: 'Let’s go', act: () => U.H.farewell()});
  }
  let asked = 0, mood = null;          // when Edit Lab was pressed; the mood she has you tap
  function lab() {                     // in the Sandbox, and in your lab
    const C = U.customize, back = {id: 'lab-home', say: 'That’s your lab now. Change it any time, right here.', pose: 'cheer', at: FIGHTTAB, wait: 500};
    if (shown()) return back;
    if (C.isOpen) {
      const S = C.state(), it = [...document.querySelectorAll('#myLab .ml-card')]; asked = 1;
      if (document.querySelector('#myLab.loading,#myLab.out')) return {id: 'busy', hold: 1};
      if (!said.has('lab-3')) return says('lab-3', 'See yourself down there? That’s your platform. Floors, walls, lights: it’s all yours to change. Try the mood.', 'arms', {wait: 2200, go: 'Next'});
      if (S.dirty) return {id: 'lab-done', at: '#myLab .ml-done', wait: 900};
      if (S.cat !== 'mood') return {id: 'lab-tab', at: '#myLab .ml-tab[data-cat="mood"]', wait: 150};
      if (!mood) mood = (it.find(b => !b.classList.contains('on')) || {dataset: {}}).dataset.id;
      return {id: 'lab-mood', at: `#myLab .ml-card[data-id="${mood}"]`, wait: 500};
    }
    if (C.busy) { asked = asked || performance.now(); return {id: 'busy', hold: 1}; }
    if (asked) { asked = 0; mood = null; labShown(); return back; }   // (Done; or it couldn't open on this phone: on without it)
    return says('lab-2', 'This is the Sandbox. No rival, no rules: test any construct, try any reaction. And it’s where you change your lab.', 'talk', {wait: 700})
      || {id: 'lab-edit', at: '#sbEdit', wait: 150};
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
    const nm = $('gdName'); $('gdGo').addEventListener('click', () => { U.H.unlock(); if (cur && cur.form) named(); else if (cur && cur.pick) choose(); else go(true); });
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
  const next1 = () => talk.length ? talk[0] : on() ? want() : null;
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
    root.className = `g-on g-talk${d.free ? ' g-free' : ''}${d.up ? ' g-up' : ''}${d.form ? ' g-form' : ''}${d.pick ? ' g-pick g-card' : ''}${d.card ? ' g-card' : ''} is-${d.pose || 'talk'}`; dim.style.clipPath = ''; root.hidden = false; point(null); document.body.classList.add('sky-on');   // (the arena's own words wait under hers)
    reset(box, stays ? 'turn' : 'in');
    const cd = $('gdCard'), had = cd.dataset.k || '', k = d.card || (d.fig ? 'fig' : d.pick ? 'pick' : ''); cd.dataset.k = k;   // a construct she hands you, or a picture: up it comes, over her (and stays there, if her next line is about it too)
    if (k !== had || !cd.firstChild) { putAway(); cd.innerHTML = d.card ? U.H.cardIcon(d.card) : d.fig ? d.fig() : ''; if (d.pick) offer(d.pick, cd); if (k) { reset(cd, 'in'); U.H.sfx('claim'); U.H.buzz(25); } }
    cd.classList.toggle('steps', d.figs === 'steps');
    $('gdGo').textContent = d.go || (d.free ? talk.length > 1 || after : !d.at) ? d.go || 'Next' : 'Got it';
    const nm = $('gdName'); nm.hidden = !d.form; $('gdGo').classList.toggle('off', !!d.form && !tidy(U.H.name) || !!d.pick && !(P && P.at));
    if (d.form) { nm.value = U.H.name; if (matchMedia('(pointer:fine)').matches) nm.focus({preventScroll: true}); }   // (a phone's keyboard comes up when you tap it)
    lift();
    const q = d.lit || d.free && d.at, r = q && rectOf(q); if (r) aim(r);
  }
  // runs ten times a second through the training (nothing is drawn unless something changed)
  function step() {
    if (!root) return;
    const tick = on() && sections(), now = performance.now(), d = talk.length || cur && cur.free && cur.at0 === 'out' ? talk[0] || cur : !on() ? null : tick ? {id: 'busy', hold: 1} : want();
    if (cur && cur.at0 === 'out') {   // on her way out
      if (now - cur.t0 < OUTMS) return;
      if (cur.free) { cur = null; hide(); if (!on()) return stop(); return; }
      cur.at0 = 'find'; cur.t0 = now; root.className = 'g-hold';
    }
    if (!d) { if (cur) { cur = null; hide(); } return on() ? undefined : stop(); }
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
  function stop() { putAway(); if (iv) clearInterval(iv); iv = 0; cur = null; talk = []; after = null; fighting = false; hide(); if (root) { root.remove(); root = null; } }
  function sync() {                   // the screen changed (index.html: navUI and the rest)
    if (!U.H || !U.H.ob) return;
    if (U.H.scr !== 'arena') tip(null);
    if (!on() && !talk.length) return root && !cur ? stop() : undefined;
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
      else if ((e.key === 'Enter' || e.key === ' ') && cur.at0 === 'talk' && !cur.form && !cur.pick) { e.stopPropagation(); e.preventDefault(); go(true); }
    }, true);
    addEventListener('resize', () => { if (cur && cur.at0 === 'point') { cur.r = ''; step(); } });
    sync();
  }
  return {init, sync, bar, done, say: tell, skip, get lines() { return talk.map(d => d.say); }, clear, tip, fight, rich: esc, get on() { return !!cur && !cur.free && !cur.bare; }, get now() { return cur && Object.assign({}, cur); }, get talking() { return !!(talk.length || cur && cur.free); }, get flying() { return fighting; }};
})());
