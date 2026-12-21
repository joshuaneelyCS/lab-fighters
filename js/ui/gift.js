// The present on Home: the owner's Meshy model standing on the floor at the bottom right, in front of the platform. A tap
// opens it: the nine daily gifts, in a box over Home (js/ui/daily.js), and there is a 1 on it while today's is still to be claimed.
//   Today's waiting     it hops now and then, to be opened. Nothing: it only rocks a little, once in a while.
//   FIGHT, Customize    it jumps off the right of the screen before anything comes down over your robot, and drops back in when Home is
//                       yours again. It watches for the search's layer (#mm) itself, so js/ui/match.js needs to know nothing about it.
// Two pictures, rendered by the home painting's own camera (tools/gift, into media/gift): the present, and what it does to the floor
// (shadow, light, reflection). Everything moves by transform and opacity alone, and between hops nothing runs.
LFUI.add('gift', (() => {
  const U = LFUI;
  const BOX = [300, 360], BODY = [61.7, 86.1, 225.6, 272.8], FOOT = [143, 264];   // the pictures' size, the present in them, and the middle of its foot: the painting's pixels
  const BIG = 1.5;                                                // (the owner, 2026-12-17) times as wide as the room beside FIGHT: the rest stands behind FIGHT's corner
  const CAN = 888;                                                // the painting's height where the spray can's hand ends (js/ui/station.js): it stays under that
  const EDGE = 6;                                                 // px it keeps from the side of the screen
  let el = null, body, floor, btn, num, waiting = 0, w = 0;
  let here = false, gone = false, loaded = false, loading = null, going = false, timer = 0, hops = 0, anims = [];
  const reduce = () => U.reduce(), rnd = (a, b) => a + Math.random() * (b - a);
  const stop = () => { for (const a of anims) a.cancel(); anims = []; clearTimeout(timer); timer = 0; };
  const play = (n, kf, ms, o = {}) => { const a = n.animate(kf, {duration: ms, fill: 'backwards', ...o}); anims.push(a); a.onfinish = () => { if (o.fill !== 'both') anims = anims.filter(b => b !== a); if (o.done) o.done(); }; return a; };

  // it stands just above FIGHT's corner, at the side of the screen: as big as the room there allows. (stand: the mystery crate stands the same way across the room, js/ui/crate.js)
  function stand() {
    const pg = U.$('pgHome'), f = document.querySelector('#hub .hbattle'), p = f && f.offsetParent, W = pg.clientWidth; if (!p || !W) return null;
    const a = p.getBoundingClientRect(), b = pg.getBoundingClientRect(), right = a.left - b.left + f.offsetLeft + f.offsetWidth, top = a.top - b.top + f.offsetTop;
    let w = BIG * Math.max(72, Math.min(104, W - EDGE - right + 10));
    const g = typeof HOMEBOT !== 'undefined' && HOMEBOT.geo && HOMEBOT.geo(), sky = g ? g.oy + CAN * g.s : 0, tall = (BODY[3] - BODY[1]) / (BODY[2] - BODY[0]), fh = f.offsetHeight;
    const foot = Math.min(Math.max(top + fh * 0.3, sky + w * tall), top + fh * 0.6); w = Math.min(w, (foot - sky) / tall);      // (a short screen: further down behind FIGHT first, then smaller)
    const k = w / (BODY[2] - BODY[0]); return {w, k, x: Math.min(W - EDGE - w, right + 14) - BODY[0] * k, y: foot - BODY[3] * k, edge: EDGE, left: right - f.offsetWidth};
  }
  function place() {
    const s = stand(); if (!s) return false; w = s.w; const {k, x, y} = s, px = v => v.toFixed(1) + 'px';
    for (const n of [el, floor]) Object.assign(n.style, {left: px(x), top: px(y), width: px(BOX[0] * k), height: px(BOX[1] * k)});
    body.style.transformOrigin = floor.style.transformOrigin = `${px(FOOT[0] * k)} ${px(FOOT[1] * k)}`;
    Object.assign(btn.style, {left: px(BODY[0] * k), top: px(BODY[1] * k), width: px(w), height: px((BODY[3] - BODY[1]) * k)});
    Object.assign(num.style, {left: px(BODY[0] * k - 10), top: px((BODY[1] + 60) * k - 15)});
    return true;
  }

  // ---------- how it moves ----------
  const HIDE = {opacity: 0};
  function hop(high = 1, delay = 0) {                             // it crouches, jumps, lands heavily and settles
    const h = w * 0.2 * high, q = 0.5 + high / 2, sq = (x, y) => `scale(${1 + (x - 1) * q},${1 + (y - 1) * q})`; hops++;
    play(body, [{transform: 'none', easing: 'ease-out'}, {transform: sq(1.08, 0.88), offset: 0.18, easing: 'cubic-bezier(.2,.6,.4,1)'}, {transform: `translateY(${-h}px) rotate(${-5 * high}deg) ${sq(0.96, 1.06)}`, offset: 0.43, easing: 'cubic-bezier(.6,0,.8,.4)'},
      {transform: `rotate(${2 * high}deg) ${sq(1.02, 0.98)}`, offset: 0.62, easing: 'ease-out'}, {transform: sq(1.1, 0.86), offset: 0.71, easing: 'ease-in-out'}, {transform: sq(0.97, 1.04), offset: 0.86, easing: 'ease-in-out'}, {transform: 'none'}], 700, {delay});
    play(floor, [{opacity: 1, transform: 'none'}, {opacity: 1, transform: 'none', offset: 0.18, easing: 'ease-out'}, {opacity: 1 - 0.5 * high, transform: 'scale(.93)', offset: 0.43, easing: 'ease-in'}, {opacity: 1, transform: 'none', offset: 0.62}, {opacity: 1, transform: 'none'}], 700, {delay});
  }
  function rock() { play(body, [{transform: 'none'}, {transform: 'rotate(-3deg)', offset: 0.2}, {transform: 'rotate(2.6deg)', offset: 0.45}, {transform: 'rotate(-1.4deg)', offset: 0.7}, {transform: 'none'}], 760, {easing: 'ease-in-out'}); }
  const showing = () => here && !gone && !document.hidden && !U.$('shell').hidden && U.$('pgHome').classList.contains('on');
  function next(ms) {                                             // the next thing it does by itself
    clearTimeout(timer); timer = 0; if (!showing() || reduce()) return;
    timer = setTimeout(() => { timer = 0; if (!showing()) return; if (waiting) { hop(1); if (Math.random() < 0.5) hop(0.5, 700); } else rock(); next(); }, ms || (waiting ? rnd(3800, 6200) : rnd(12000, 20000)));
  }

  // ---------- coming and going ----------
  function load() {
    const get = i => new Promise((ok, no) => { i.onload = () => (i.decode ? i.decode().then(ok, ok) : ok()); i.onerror = no; i.src = i.dataset.src; });
    return loading || (loading = Promise.all([floor, body.querySelector('img')].map(get)).then(() => { loaded = true; setTimeout(U.daily.warm, 1200); }).catch(() => { console.warn('The present: its pictures did not load'); }));
  }
  function come() {                                               // it drops in and lands
    if (here && !gone) return;
    if (!loaded) { if (!loading) load().then(() => { if (loaded) sync(); }); return; }
    stop(); el.hidden = floor.hidden = false; here = true; gone = going = false; btn.disabled = false;
    if (!place()) { here = false; el.hidden = floor.hidden = true; return; }
    if (reduce()) return;
    const up = (parseFloat(el.style.top) || 400) * 0.55;
    play(body, [{transform: `translateY(${-up}px) rotate(-12deg)`, opacity: 0, easing: 'cubic-bezier(.5,0,.9,.6)'}, {opacity: 1, offset: 0.14}, {transform: 'rotate(2deg) scale(.97,1.05)', offset: 0.45, easing: 'ease-out'}, {transform: 'scale(1.14,.8)', offset: 0.55, easing: 'ease-out'},
      {transform: `translateY(${-w * 0.09}px) rotate(-3deg) scale(.96,1.06)`, offset: 0.7, easing: 'ease-in'}, {transform: 'scale(1.05,.94)', offset: 0.84, easing: 'ease-in-out'}, {transform: 'none', opacity: 1}], 900);
    play(floor, [{opacity: 0, transform: 'scale(.8)', easing: 'ease-in'}, {opacity: 1, transform: 'none', offset: 0.46}, {opacity: 1, transform: 'none'}], 900);
    next(2600);
  }
  function hide() { stop(); here = false; gone = true; going = false; el.hidden = floor.hidden = true; }
  function leave() {                                              // out of the way, now: one jump, off to the right
    if (!here || gone) return;
    gone = true; btn.disabled = true; stop(); if (reduce() || document.hidden) return hide();
    play(floor, [{opacity: 1}, HIDE], 150, {fill: 'both'});
    play(body, [{transform: 'none', easing: 'ease-out'}, {transform: 'translateX(-3px) scale(1.1,.84)', offset: 0.28, easing: 'cubic-bezier(.4,0,.8,.7)'}, {transform: `translate(${w * 1.7}px,${-w * 0.5}px) rotate(32deg)`}], 330, {fill: 'both', done: () => { if (gone) hide(); }});
  }

  // ---------- Home ----------
  function open() {                                               // it squashes under your finger and springs up, and the box opens out of it
    if (!here || gone || going) return;
    U.H.unlock(); U.H.buzz(10); if (reduce()) return U.daily.open(middle());
    going = true; stop(); hop(1.15); setTimeout(() => { going = false; if (ready()) U.daily.open(middle()); next(); }, 190);
  }
  const middle = () => { const r = btn.getBoundingClientRect(); return {x: r.left + r.width / 2, y: r.top + r.height / 2}; };
  const back = () => { if (showing() && !reduce()) { stop(); hop(0.8, 90); next(); } };        // the box shuts into it again (js/ui/daily.js)
  function count(n) {                                             // what is waiting (index.html's navUI says)
    const more = n > waiting; waiting = n; if (!el) return;
    num.hidden = !n; U.setText(num, n > 9 ? '9+' : n); btn.setAttribute('aria-label', n ? 'Daily gifts: one to claim' : 'Daily gifts');
    if (more && showing() && !anims.length) next(900);
  }
  const ready = () => { const h = U.$('hub'); return !!h && !h.hidden && LFProgress.tutorialDone() && !document.getElementById('mm') && !(U.station && U.station.busy) && !U.$('shell').hidden && U.$('pgHome').classList.contains('on'); };
  function sync() {
    if (!el) return;
    if (U.$('shell').hidden || !LFProgress.tutorialDone() || U.$('hub').hidden) { if (here) hide(); return; }
    if (document.getElementById('mm') || U.station && U.station.busy) return leave();
    if (ready()) { come(); if (here) place(); }
    if (showing()) { if (!timer) next(); } else { clearTimeout(timer); timer = 0; }
  }
  function init() {
    const pg = U.$('pgHome'); if (!pg) return;
    el = U.el(`<div id="homeGift" hidden><div class="hg-body"><img data-src="media/gift/present.webp?v=2" alt="" aria-hidden="true"><b class="hg-n" aria-hidden="true" hidden></b></div><button type="button" aria-label="Daily gifts"></button></div>`);
    floor = U.el('<img id="homeGiftFloor" data-src="media/gift/floor.webp?v=1" alt="" aria-hidden="true" hidden>');          // (both lie under the hub: FIGHT is in front of it)
    pg.insertBefore(floor, U.$('botTap')); pg.insertBefore(el, U.$('hub')); body = el.querySelector('.hg-body'); btn = el.querySelector('button'); num = el.querySelector('.hg-n');
    btn.addEventListener('click', open); count(waiting);
    new ResizeObserver(() => requestAnimationFrame(() => { if (here) place(); })).observe(pg);      // (after FIGHT has found its own place)
    const eyes = new MutationObserver(sync);
    eyes.observe(pg, {attributes: true, attributeFilter: ['class']}); eyes.observe(U.$('shell'), {attributes: true, attributeFilter: ['hidden']}); eyes.observe(U.$('hub'), {attributes: true, attributeFilter: ['hidden'], childList: true});
    new MutationObserver(l => { if (l.some(m => [...m.addedNodes, ...m.removedNodes].some(n => n.id === 'mm'))) sync(); }).observe(document.body, {childList: true});
    document.addEventListener('visibilitychange', sync);
    sync();
  }
  return {init, refresh: sync, count, open, back, leave, stand, state: () => ({here, gone, waiting, hops, loaded, shown: !!el && !el.hidden, moving: anims.length, due: !!timer, w})};
})());
