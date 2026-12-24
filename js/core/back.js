// Back in the game after it was left (another app, the phone locked), it has to be as it was, or start again by itself: the owner came back to
// pictures gone and buttons that did nothing, and had to close the app (2026-12-22). iOS puts the page to sleep where it stands, and three things
// can be wrong when it wakes:
//   - a finger that was on the screen as you left (leaving is itself a swipe) may never be heard to lift. A page half swiped aside then stayed so,
//     its buttons dead, and no other swipe was taken. So as you leave, every finger still down is let go of here (pointercancel).
//   - pictures: some of what the page had painted may be gone. They are looked at (index.html, gpuLook) and the page is painted again.
//   - the page may not have woken at all: no frames, asleep with the app in front, or 3D that never came back. Then the game starts again, into the
//     match it was in (index.html, "back into a match"); once in AGAIN at most, so that it never goes round and round.
// Back on a menu after a good while, the app starts afresh anyway: js/app/native.js (LF_CONFIG.back).
// What it found is kept in the black box (js/core/blackbox.js, ret): a run that ends before its last return was found well was stuck.
//   LFBack.last   {away (s), ok, why}: the last return (the tests)
window.LFBack = (() => {
  const AGAIN = 120000, FRAMES = 3000, PICS = 6500, down = new Map(), lost = new Set(), KEY = 'lf.back';
  let left = 0, turn = 0, last = null, asleep = 0;

  // ---------- fingers ----------
  addEventListener('pointerdown', e => { down.set(e.pointerId, e); }, true);
  for (const n of ['pointerup', 'pointercancel']) addEventListener(n, e => down.delete(e.pointerId), true);
  function letGo() {
    for (const [id, e] of [...down]) {
      down.delete(id); const at = e.target && e.target.isConnected ? e.target : document.body;
      try { at.dispatchEvent(new PointerEvent('pointercancel', {pointerId: id, pointerType: e.pointerType, isPrimary: e.isPrimary, clientX: e.clientX, clientY: e.clientY, bubbles: true, cancelable: false})); } catch (err) { console.warn(err); }
    }
  }

  // ---------- 3D canvases the phone took ----------
  addEventListener('webglcontextlost', e => lost.add(e.target), true); addEventListener('webglcontextrestored', e => lost.delete(e.target), true);
  const dark = () => { for (const c of [...lost]) if (!c.isConnected) lost.delete(c); return [...lost].find(c => { const r = c.getBoundingClientRect(); return !c.hidden && r.width > 8 && r.height > 8 && getComputedStyle(c).visibility !== 'hidden'; }); };

  // ---------- back ----------
  const tell = () => { if (window.LFBox && LFBox.ret) LFBox.ret(last); };
  function bad(why) {
    last = Object.assign({away: 0}, last, {ok: false, why}); tell();
    if (navigator.webdriver) return;
    let was = 0; try { was = +sessionStorage.getItem(KEY) || 0; if (Date.now() - was > AGAIN) sessionStorage.setItem(KEY, Date.now()); } catch (err) {}
    if (Date.now() - was > AGAIN) { if (window.LFBox) LFBox.why('back: ' + why); if (window.LF && LF.resume) LF.resume.again(); location.reload(); }
  }
  function check(away) {
    const me = ++turn, on = () => me === turn && !document.hidden; let n = 0;
    last = {away: Math.round(away / 1000), ok: null}; tell();
    (function frame() { requestAnimationFrame(() => { n++; if (n < 3 && on()) frame(); }); })();
    if (window.LF && LF.gpuLook) LF.gpuLook();
    setTimeout(() => { if (!on() || n) return; setTimeout(() => { if (on() && !n) bad('no frames'); }, 1000); }, FRAMES);   // (a second look: a busy phone runs its timers late too)
    setTimeout(() => { if (!on() || last.ok === false || !n) return; const c = dark(); if (c && window.LFGL && LFGL.crowded()) LFGL.revive(c); else if (c) return bad('no graphics: ' + (c.id || c.className || '?')); last.ok = true; tell(); }, PICS);
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { left = Date.now(); turn++; letGo(); return; }
    clearTimeout(asleep); letGo(); if (left) check(Date.now() - left); left = 0;
  });
  // the app's own word that it is in front (js/app/native.js), and the page still asleep
  addEventListener('lf-active', e => {
    clearTimeout(asleep); if (!e.detail) return;
    asleep = setTimeout(() => { if (document.hidden) bad('still asleep'); }, 5000);
  });
  return {get last() { return last; }, get down() { return down.size; }};
})();
