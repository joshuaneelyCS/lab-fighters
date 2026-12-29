// The training's guide: Dr. Sky, and the hand that shows what to press.
// She slides in from the left, big, and says one line at a time. Every line stays until you tap: her plate has a button that says so, and a tap
// anywhere does it too (the owner, 2026-12-21: nothing in the training scrolls on by itself). Then the hand shows what comes next: the
// screen goes dark but for the one thing to press, and nothing else can be pressed. That is what makes the training go one way
// (the FIGHT button always says FIGHT). What comes next is worked out from the save and the screen you are on (want), so the game
// can be closed at any moment and carries on from there; only what she has said is remembered for as long as the game is open.
// In the arena the battle waits while she talks (say); then the line of words at the centre (#coach, index.html) keeps the move in
// sight and the hand draws it (tip, from drawGuide). Her face is only ever at the bottom, with what she says: beside those words it covered the battle (the owner, 2026-12-20).
// Who she is: a scientist who has been out in the field and has seen it all, warm, a little snarky, and on your side. Keep her like that, and
// call them constructs, never cards; a throw is held, slid and let go, never a "flick". What the lessons themselves say is with the lessons (index.html: LESSON, tutSee). A picture can
// stand over her as she talks (fig: the loop of what beats what). Her last words are the wheel's (js/ui/spec.js: first), on Home once the battle is won: three classes to meet, then "now choose your specialization".
LFUI.add('guide', (() => {
  const U = LFUI, $ = id => document.getElementById(id), ART = 'media/guide/', POSES = ['talk', 'arms', 'cheer', 'shock'], FIGHT = '#hub .hbattle';
  let root = null, dim = null, ring = null, box = null, txt = null, hand = null, next = null, iv = 0;
  const OUTMS = 240;                  // how long she takes to slide out
  let cur = null, said = new Set(), talk = [], after = null, fighting = false, tipOn = false, told = 0;

  const on = () => !LFProgress.tutorialDone();
  const esc = t => U.esc(t).replace(/\{(\w+)\}/g, (m, id) => { const i = LFClass.SLOTS.findIndex(q => q.id === id), c = LFClass.cls(id); return c ? `<span class="gd-c" style="--cc:${c.main}">${LFClass.icon(id)}${U.esc(c.name)}</span>` : i < 0 ? m : `<i class="gd-g" role="img" aria-label="${LFClass.SLOTS[i].name.toLowerCase()}">${LFClass.glyph(i)}</i>`; }).replace(/…/g, '...');   // {tick}: the shape itself, as it stands under its construct; {kinetic}: a class, its sign and name

  // ---------- what comes next on Home: her line, then what the hand points at ----------
  // {id, say, pose: her line (said once) | none: straight to the hand; at: what to press then (a selector) | none: just talk; lit: what is lit
  //  while she says it; wait: ms before it comes; bare: the hand alone, nothing dark (there is just the one button); go: what her button says; act: done
  //  as you tap it; fig: the picture over her; on: done as she begins it; wheel: the wheel stands behind her, and is what to look at}
  const says = (id, say, pose, o) => said.has(id) ? null : Object.assign({id, say, pose}, o);
  function want() {
    const H = U.H, s = H.ob.step, boot = $('boot');
    if (fighting || window.LFIntro && LFIntro.on || boot && !boot.classList.contains('out') || H.scr !== 'home' || document.querySelector('.ov,.sh')) return null;
    if (s === 'shot') return says('hi', 'Welcome to Bad Chemistry! I’m Dr. Sky.', 'cheer', {wait: 450})
      || says('hi2', 'Here, you don’t just play your fighters. You DRAW them.', 'arms')
      || {id: 'fight', say: 'Come on, I’ll show you.', pose: 'cheer', at: FIGHT};
    return {id: 'back-' + s, say: s === 'match' ? 'There you are! One rival to go.' : 'There you are! Let’s pick up where we left off.', pose: 'talk', at: FIGHT, wait: 300};   // (closed in the middle of it)
  }

  // ---------- on the screen ----------
  function build() {
    if (root) return;
    root = U.el(`<div id="gd" hidden>
      <div id="gdDim"></div><div id="gdRing"></div>
      <div id="gdCard" aria-hidden="true"></div>
      <div id="gdBox" role="status" aria-live="polite">
        <div id="gdSky" aria-hidden="true"><div>${POSES.map(p => `<img class="p-${p}" src="${ART}${p}.webp?v=4" alt="" draggable="false">`).join('')}</div></div>
        <div id="gdSay"><b class="gd-tag">Dr. Sky</b><p id="gdT"></p>
          <button id="gdGo" class="gd-go" type="button" tabindex="-1">Next</button></div>
      </div>
      <button id="gdNext" type="button" aria-label="Continue"></button>
    </div>`);
    document.body.append(root); handUp();
    dim = $('gdDim'); ring = $('gdRing'); box = $('gdBox'); txt = $('gdT'); next = $('gdNext');
    box.querySelectorAll('img').forEach(i => i.decode && i.decode().catch(() => {}));   // (ready before she first slides in)
    dim.addEventListener('pointerdown', nudge);
    next.addEventListener('click', () => { U.H.unlock(); go(true); });
    $('gdGo').addEventListener('click', () => { U.H.unlock(); go(true); });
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
      dim.style.clipPath = `path(evenodd,"M0 0H${W}V${H}H0Z${hole(x, y, w, h, q)}")`;
      Object.assign(ring.style, {left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px', borderRadius: q + 'px'});
    }
    if (cur.at0 === 'talk') { root.classList.add('g-lit'); return; }   // (just lit, while she talks about it: there is nothing to press yet)
    const cx = r.left + r.width / 2, cy = r.top + r.height / 2, down = r.bottom > H - 70, flip = cx > W * 0.64;
    point(cx + (small ? 0 : r.width * (flip ? -0.2 : 0.2)), cy + (down ? -r.height * 0.04 : small ? 4 : r.height * 0.14), 'tap', flip, down);
  }
  function speak(stays) {             // in she slides, with her line
    const d = cur; d.at0 = 'talk'; d.came = performance.now(); if (d.on) d.on();
    txt.innerHTML = esc(d.say); txt.classList.toggle('lg', d.say.length > 50);
    root.className = `g-on g-talk${d.free ? ' g-free' : ''}${d.up ? ' g-up' : ''}${d.fig ? ' g-card' : ''}${d.wheel ? ' g-wheel' : ''} is-${d.pose || 'talk'}`; dim.style.clipPath = ''; root.hidden = false; point(null); document.body.classList.add('sky-on');   // (the arena's own words wait under hers)
    reset(box, stays ? 'turn' : 'in');
    const cd = $('gdCard'), h = d.fig ? d.fig() : '';   // a picture: up it comes, over her (and stays there, if her next line is about it too)
    if (cd.innerHTML !== h && cd.dataset.h !== h) { cd.innerHTML = h; cd.dataset.h = h; if (h) { reset(cd, 'in'); U.H.sfx('claim'); U.H.buzz(25); } }
    $('gdGo').textContent = d.go || (d.at && !d.free ? 'Got it' : 'Next');
    const q = d.lit || d.free && d.at, r = q && rectOf(q); if (r) aim(r);
  }
  // runs ten times a second through the training (nothing is drawn unless something changed)
  function step() {
    if (!root) return;
    const now = performance.now(), d = talk.length || cur && cur.free && cur.at0 === 'out' ? talk[0] || cur : on() ? want() : null;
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
    if (cur.at0 === 'talk') return;   // (she waits for your tap)
    if (cur.at0 !== 'point' && now - cur.t0 < (cur.at0 === 'in' || !cur.say ? cur.wait || 0 : 0)) return;
    if (cur.at0 === 'in') return speak();
    if (!cur.at) return;
    const r = rectOf(cur.at), k = r ? [r.left, r.top, r.width, r.height].join() : '';
    if (cur.at0 === 'point') { if (!r) { cur = null; hide(); } else if (k !== cur.r) { cur.r = k; aim(r); } return; }
    if (!r) { if (now - cur.t0 > 2500) hide(); return; }   // (its button isn't there: nothing is held back for it)
    if (k !== cur.r) { cur.r = k; return; }
    cur.at0 = 'point'; root.className = `g-on ${cur.bare ? 'g-bare' : 'g-press'}`; aim(r);
  }
  function stop() { if (iv) clearInterval(iv); iv = 0; cur = null; talk = []; after = null; fighting = false; hide(); if (root) { root.remove(); root = null; } }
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
      else if ((e.key === 'Enter' || e.key === ' ') && cur.at0 === 'talk') { e.stopPropagation(); e.preventDefault(); go(true); }
    }, true);
    addEventListener('resize', () => { if (cur && cur.at0 === 'point') { cur.r = ''; step(); } });
    sync();
  }
  return {init, sync, say: tell, skip, get lines() { return talk.map(d => d.say); }, clear, tip, fight, rich: esc, get on() { return !!cur && !cur.free && !cur.bare; }, get now() { return cur && Object.assign({}, cur); }, get talking() { return !!(talk.length || cur && cur.free); }, get flying() { return fighting; }};
})());
