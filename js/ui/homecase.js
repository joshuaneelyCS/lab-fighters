// The glass case on Home, bottom left, on the floor under your flask of Chemical X (js/ui/ranktube.js): your lab clearance. Its nameplate says which one you are on, and inside,
// behind real glass, an exhibit plays in a loop: for now the Rubber Hand playing catch with the Bouncy Bomb, whichever clearance it is (LF_CONFIG.exhibits.home, one of EXHIBITS in
// tools/arena3d/cases/index.mjs; the owner, 2026-12-21, to see what it looks like). A tap opens your clearances, as the flask does (js/ui/exhibits.js).
//   It is live 3D (LFArena3D.homeCase, tools/arena3d/cases/home.mjs), on a small canvas of its own. It is drawn only while Home is yours and nothing covers it, every
//   other frame while nothing flies. Its place, with the flask's, is worked out by LFUI.ranktube.spot().
//   FIGHT, Customize     it slides off the left of the screen, and back in after.
//   A match, the clearances, the app put away: all its memory goes back (free()), and it is built again on Home.
//   Tests draw WebGL in software, far too slowly for it: they have it only with ?case=1 in the address.
LFUI.add('homecase', (() => {
  const U = LFUI, POSSIBLE = !navigator.webdriver || /[?&]case\b/.test(location.search);
  const FLIES = [0.75, 5.0];                                      // the part of the loop that is drawn at full speed (from the throw to the catch)
  let el = null, cv, name, btn, st = null, making = null, tries = 0, raf = 0, last = 0, t = 0, odd = false, frames = 0, said = 0, unit = 1;
  let here = false, gone = true, going = false, anim = null, box = null; const timers = new Set();
  const reduce = () => U.reduce(), after = (ms, f) => { const i = setTimeout(() => { timers.delete(i); f(); }, ms); timers.add(i); }, stop = () => { timers.forEach(clearTimeout); timers.clear(); if (anim) { anim.onfinish = null; anim.cancel(); anim = null; } };
  const lab = () => LFLabs.byN(LFProgress.pro.labMax);

  // ---------- the 3D ----------
  function make() {                                               // the engine and its models (the arena's, fetched once), the hand up close, and the case built with every shader; resolves to whether it can be shown
    if (st) return Promise.resolve(true); if (making) return making; if (!POSSIBLE || tries > 2) return Promise.resolve(false);
    const me = making = (async () => {
      await Promise.all([U.H.engine3d(), window.LFCaseHand ? 0 : U.H.load('js/case-hand.js?v=1')]); if (making !== me) return false;
      const b = spot(); if (!b) return false;
      const g = LFGL.take('homecase', {alpha: true, antialias: false, depth: false, stencil: false, premultipliedAlpha: true, powerPreference: 'high-performance'}, cv); if (!g) throw new Error('no WebGL'); cv = g.cv;
      let s; try { s = await LFArena3D.homeCase({canvas: cv, hand: LFCaseHand, models: LFArenaModels, exhibit: LF_CONFIG.exhibits.home, pixels: Math.min(Math.max(devicePixelRatio || 1, 2), 3)}); box = s.layout(b); await s.ready(); } catch (e) { if (s) s.close(); else LFGL.give(cv); fresh(); throw e; }
      if (making !== me) { s.close(); return false; }             // (let go meanwhile)
      const c = cv; c.addEventListener('webglcontextlost', () => { if (c === cv && st) { free(); setTimeout(sync, 400); } });      // the phone took the graphics away: all of it again
      st = s; tries = 0; return true;
    })().catch(e => { tries++; console.warn('The case on Home: ' + (e && e.message || e)); return false; }).finally(() => { if (making === me) making = null; });
    return me;
  }
  function fresh() { const c = document.createElement('canvas'); c.setAttribute('aria-hidden', 'true'); el.prepend(c); cv = c; }      // (the canvas it had went back to the pool, js/core/gl.js)
  function free() {                                               // all its memory back
    making = null; hide(); if (!st) return; const s = st; st = null; s.close(); fresh();
  }

  // ---------- where it is ----------
  function spot() { const g = typeof HOMEBOT !== 'undefined' && HOMEBOT.geo ? HOMEBOT.geo() : null, c = g && U.ranktube && U.ranktube.spot(g); return c && c.box.w > 30 ? c.box : null; }
  function place() {
    const b = spot(); if (!b || !st) return false; box = st.layout(b); unit = b.w / 100;
    const px = v => v.toFixed(2) + 'px', q = box.plate; Object.assign(el.style, {left: px(box.x), top: px(box.y), width: px(box.w), height: px(box.h)});
    Object.assign(name.style, {left: px(q.x - box.x), top: px(q.y - box.y), width: px(q.w), height: px(q.h), fontSize: px(q.h * 0.92)});
    Object.assign(btn.style, {left: px(b.x - box.x), top: px(b.y - box.y), width: px(b.w), height: px(b.h)}); fit(); return true;
  }
  function fit() { const s = name.firstElementChild; s.style.transform = ''; const k = name.clientWidth * .94 / s.offsetWidth; if (k < 1) s.style.transform = `scale(${k.toFixed(4)})`; }      // (its words as big as the plate has room for)
  function say() {
    const L = lab(); if (!name || said === L.n) return; const first = !said; said = L.n; name.firstElementChild.textContent = `Clearance ${L.n}`; btn.setAttribute('aria-label', `Lab clearance ${L.n}. Your clearances and their rewards`); fit();
    if (!first && seen() && !reduce()) name.animate([{transform: 'none', filter: 'brightness(1)'}, {transform: 'scale(1.12)', filter: 'brightness(1.8)', offset: .3}, {transform: 'none', filter: 'brightness(1)'}], {duration: 620, easing: 'ease-out'});
  }

  // ---------- each frame ----------
  const seen = () => here && !document.hidden && !U.$('shell').hidden && !document.body.classList.contains('scov') && (U.$('pgHome').classList.contains('on') || U.$('pgHome').classList.contains('peek'));
  const draw = () => { if (st) { st.draw(t); frames++; } };
  function frame(at) {
    raf = 0; if (!st || !seen()) return; raf = requestAnimationFrame(frame);
    const k = t % st.loop(); odd = !odd; if (odd && (k < FLIES[0] || k > FLIES[1])) return;
    t += Math.min(Math.max(at - last, 0) / 1000, 0.06); last = at; draw();
  }
  function wake() { if (raf || !st || !seen()) return; if (reduce()) return draw(); last = performance.now(); raf = requestAnimationFrame(frame); }

  // ---------- coming and going ----------
  const off = () => `translate3d(${-(box ? box.x + box.w + 12 : 200).toFixed(1)}px,0,0)`;
  function come() {
    if (here && !gone) return; if (!st) { make().then(ok => { if (ok) sync(); }); return; }
    const turning = here; stop(); here = true; gone = going = false; el.hidden = false; btn.disabled = false; if (!place()) return hide();
    draw(); wake(); if (reduce()) return;
    anim = el.animate(turning ? [{transform: off()}, {transform: 'none'}] : [{transform: off(), easing: 'cubic-bezier(.16,.8,.3,1)'}, {transform: `translate3d(${(unit * 3).toFixed(1)}px,0,0)`, offset: .72, easing: 'ease-in-out'}, {transform: 'none'}], {duration: 720}); anim.onfinish = () => { anim = null; };
  }
  function leave() {                                              // out of the way, now
    if (!here || gone) return; gone = true; btn.disabled = true; stop(); if (reduce() || !seen()) return hide();
    anim = el.animate([{transform: 'none', easing: 'ease-out'}, {transform: `translate3d(${(unit * 3).toFixed(1)}px,0,0)`, offset: .25, easing: 'cubic-bezier(.5,0,.9,.5)'}, {transform: off()}], {duration: 360, fill: 'both'}); anim.onfinish = () => { if (gone) hide(); };
  }
  function hide() { stop(); here = false; gone = true; going = false; if (el) el.hidden = true; cancelAnimationFrame(raf); raf = 0; }

  // ---------- Home ----------
  function open() {
    if (!here || gone || going) return; U.H.unlock(); U.H.buzz(10); if (reduce()) return U.exhibits.open();
    going = true; el.animate([{transform: 'none'}, {transform: 'scale(.965)', offset: .4}, {transform: 'none'}], {duration: 200, easing: 'ease-out'}); after(170, () => { going = false; if (ready()) U.exhibits.open(); });
  }
  const ready = () => { const h = U.$('hub'); return !!h && !h.hidden && LFProgress.tutorialDone() && !document.getElementById('mm') && !(U.station && U.station.busy) && !U.$('shell').hidden && U.$('pgHome').classList.contains('on'); };
  function sync() {
    if (!el) return;
    if (U.$('shell').hidden) return free();
    if (!LFProgress.tutorialDone() || U.$('hub').hidden) { if (here) hide(); return; }
    if (document.getElementById('mm') || U.station && U.station.busy) return leave();
    say(); if (ready()) come(); wake();
  }
  function init() {
    const pg = U.$('pgHome'); if (!pg || !POSSIBLE) return;
    el = U.el('<div id="homeCase" hidden><canvas aria-hidden="true"></canvas><b class="hc-n" aria-hidden="true"><span></span></b><button type="button"></button></div>'); pg.insertBefore(el, U.$('hub'));      // (under the hub, as the present is: FIGHT is in front of it)
    cv = el.querySelector('canvas'); name = el.querySelector('.hc-n'); btn = el.querySelector('button'); btn.addEventListener('click', open); if (document.fonts) document.fonts.ready.then(fit);
    const eyes = new MutationObserver(sync);
    eyes.observe(pg, {attributes: true, attributeFilter: ['class']}); eyes.observe(U.$('shell'), {attributes: true, attributeFilter: ['hidden']}); eyes.observe(U.$('hub'), {attributes: true, attributeFilter: ['hidden'], childList: true});
    new MutationObserver(l => { if (l.some(m => [...m.addedNodes, ...m.removedNodes].some(n => n.id === 'mm'))) sync(); }).observe(document.body, {childList: true});
    document.addEventListener('visibilitychange', () => { if (document.hidden) { cancelAnimationFrame(raf); raf = 0; } else sync(); }); addEventListener('lf-away', free); if (U.onCover) U.onCover(on => { if (!on) wake(); });
    sync();
  }
  return {init, refresh: sync, leave, free, prepare: make, possible: POSSIBLE, moved() { if (here && !gone && place()) draw(); },
    state: () => ({here, gone, built: !!st, shown: !!el && !el.hidden, moving: !!anim, running: !!raf, frames, t, box, says: name && name.textContent, info: st && st.info()}),
    at(v) { cancelAnimationFrame(raf); raf = -1; t = v; draw(); }, go() { raf = 0; wake(); }};      // (the tests: stopped at a moment of its loop, and on again)
})());
