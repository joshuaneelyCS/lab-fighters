// What you won, going into the Bad Pass too. As the barrel of Chemical X leaves your flask (js/ui/pour.js), the pass's own bar comes out under
// the gold pass on Home (js/ui/pass.js) as it was before, the barrel's last drops jump into it, and it fills. Past a tier it flashes, the
// number in its flask goes up, the hand shakes the pass at you and its badge counts what that tier gives; then it starts again from empty.
//   add(rec)     a settled match's part of it (rec.pass, js/core/pass.js), kept until you are Home (js/ui/pour.js)
//   go(at, f)    show it, if there is any. at: {x, y} on Home its drops leave from (the flask's mouth, half a second later, if not given: there was no barrel). f: called when it is done, or at once
//   held()       how many rewards its tiers will still bring up: the pass's badge leaves them out until then
// FIGHT, or leaving Home, calls it off: it is all in already, it was saved when the match was. Nothing here can be touched. Less motion: it just is.
LFUI.add('passfill', (() => {
  const U = LFUI, DROPS = 7, T = {drop: .10, gap: .06, fly: .36, hold: .85, out: .24}, FIRST = T.drop + T.fly;   // s: the first drop leaves, the next ones, how long one is in the air; how long it stays, full; gone
  const cl = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), mix = (a, b, k) => a + (b - a) * k, at = (t, a, b) => cl((t - a) / (b - a)), io = k => k * k * (3 - 2 * k), back = k => 1 + 2.4 * (k - 1) ** 3 + 1.4 * (k - 1) ** 2;
  const pro = () => LFProgress.pro, C = () => LF_CONFIG.pass, NOW = () => pro().pass.xp;
  let due = null, S = null, then = [];                                 // due: {from}, how much was in it before what you have not seen go in; S: the one on screen
  const tier = xp => Math.min(C().tiers.length, 1 + Math.floor(xp / C().need)), into = xp => tier(xp) >= C().tiers.length ? C().need : xp - (tier(xp) - 1) * C().need;
  function held() {
    if (!due) return 0; let k = 0; const p = pro();
    for (let n = (S ? S.tier : tier(due.from)) + 1; n <= tier(NOW()); n++) for (const l of ['f', 'b']) if (LFPass.reward(l, n) && LFPass.stateOf(p, l, n) === 'ready') k++;
    return k;
  }
  function add(rec) { const n = rec.pass && rec.pass.gained; if (!(n > 0) || U.reduce()) return; const a = Math.max(0, NOW() - n); due = {from: due ? Math.min(due.from, a) : a}; }
  const done = () => { const L = then; then = []; for (const f of L) f(); };
  function stop() { const s = S; S = null; due = null; if (s) { cancelAnimationFrame(s.raf); s.el.remove(); } U.pass.count(); done(); }

  function go(p, f) {
    if (f) then.push(f); if (S) return; if (!due) return done();
    const h = U.pass.spot(), fits = U.pour.fits(); if (!fits) return done();                                  // (not on Home: it waits for the next time)
    if (due.from >= NOW() || !h || U.reduce()) return stop();
    const w = Math.min(h.k * 1.36, 190), x = h.x - w / 2 + 12, y = h.y + h.k * .51 + 4, n = U.ranktube.mouth(), from = p || (n ? {x: n.x, y: n.y} : {x: x + w / 2, y: y + 70}), dur = cl(.45 + (NOW() - due.from) / C().need * .55, .6, 1.9);
    const el = U.el(`<div id="passFill" aria-hidden="true" style="--liq:${LFLabs.of(pro().rp).liquid};left:${x.toFixed(1)}px;top:${y.toFixed(1)}px;width:${w.toFixed(1)}px"><span class="pf-t"><i></i></span><span class="pf-f"><b></b></span><b class="pf-x"></b>${'<u></u>'.repeat(DROPS)}</div>`); U.$('pgHome').append(el);
    const q = s => el.querySelector(s); S = {el, bar: q('.pf-t'), liq: q('.pf-t i'), no: q('.pf-f b'), fl: q('.pf-f'), x: q('.pf-x'), u: [...el.querySelectorAll('u')], w, from: {x: from.x - x, y: from.y - y}, a: due.from, b: NOW(), dur, end: FIRST + dur, xp: due.from, tier: tier(due.from), up: -9, did: {}, frames: 0, t: p ? 0 : -.5, last: performance.now(), raf: 0};
    S.hits = S.u.map((_, i) => FIRST + i * T.gap); draw(); S.raf = requestAnimationFrame(frame);
  }
  const cue = (n, t, f) => { if (S && S.t >= t && !S.did[n]) { S.did[n] = 1; f(); } };
  function step(dt) {
    S.t += dt; const t = S.t, H = U.H; S.xp = mix(S.a, S.b, io(at(t, FIRST, S.end)));
    cue('drops', T.drop, () => H.sfx('cxDrops'));
    cue('in', FIRST, () => { H.sfx('cxFill', S.dur); U.pass.cheer(0); });
    for (; S.tier < tier(S.xp);) {                                       // into the next tier
      S.tier++; S.up = t; H.sfx('cxTier'); H.buzz([15, 30, 15]); U.pass.cheer(1); U.pass.count();
      const r = S.el.getBoundingClientRect(); U.burst(r.left + 10, r.top + 11, {n: 22, colors: ['#ffffff', '#ffd84a', getComputedStyle(S.el).getPropertyValue('--liq').trim()], v0: 70, v1: 260, g: 160, life: .4});
    }
  }
  function draw() {
    const t = S.t, s = S, k = into(s.xp) / C().need, a = at(t, 0, .12) * (1 - at(t, s.end + T.hold, s.end + T.hold + T.out)), pop = Math.exp(-Math.max(0, t - s.up) * 7) * (s.up > 0 ? 1 : 0); let hit = 0; for (const h of s.hits) if (t >= h) hit = Math.max(hit, Math.exp(-(t - h) * 16));
    s.el.style.opacity = a.toFixed(3); s.el.style.transform = `translateY(${(-10 * io(at(t, s.end + T.hold, s.end + T.hold + T.out))).toFixed(1)}px) scale(${(mix(.6, 1, back(at(t, 0, .22))) * (1 + .07 * pop)).toFixed(3)},${(mix(.6, 1, back(at(t, 0, .22))) * (1 + .07 * pop + .05 * hit)).toFixed(3)})`;
    s.liq.style.transform = `translateX(${(-100 + 100 * k).toFixed(2)}%)`; s.fl.style.transform = `scale(${(1 + .30 * pop).toFixed(3)})`; s.bar.style.setProperty('--fl', (.85 * pop).toFixed(3));
    U.setText(s.no, s.tier); U.setText(s.x, `${Math.round(into(s.xp))}/${C().need}`);
    const bx = s.w * .30, by = 10;                                       // the drops: up out of where they come from, over and down into the bar
    s.u.forEach((d, i) => { const q = (t - T.drop - i * T.gap) / T.fly; if (q <= 0 || q >= 1) { d.style.opacity = 0; return; } const tx = bx + s.w * .09 * (i % 5), x = mix(s.from.x, tx, q), y = mix(s.from.y, by, q) - Math.sin(Math.PI * q) * (26 + 9 * (i % 3)), z = mix(1.15, .8, q) * (1 - .18 * (i % 3)); d.style.opacity = 1; d.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0) scale(${z.toFixed(2)})`; });
    s.frames++;
  }
  function frame(now) {
    if (!S) return; S.raf = requestAnimationFrame(frame); if (document.hidden) { S.last = now; return; }
    const dt = Math.min(.05, Math.max(0, (now - S.last) / 1000)); S.last = now; if (!U.pour.fits()) return stop(); step(dt); if (!S) return; if (S.t >= S.end + T.hold + T.out) return stop(); draw();
  }
  return {add, go, stop, held, get on() { return !!S; }, get due() { return !!due; },
    // for the tests: a moment of it, standing still
    at(t) { if (!S) return null; cancelAnimationFrame(S.raf); while (S && S.t < t - 1e-6) step(Math.min(1 / 60, t - S.t)); draw(); return this.state(); }, state: () => S && {t: S.t, end: S.end, first: FIRST, xp: S.xp, tier: S.tier, k: into(S.xp) / C().need, text: S.x.textContent, no: S.no.textContent, frames: S.frames}};
})());
