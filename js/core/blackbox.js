// The black box: what the game was doing when it last stopped, kept on this phone only (2026-12-20: "my game still crashes randomly"; iOS ends
// the page without a word, so nothing on the page can tell, and the phone's own reports don't say what was on screen). One short line a run:
// when it began and was last seen alive, the screen, in front or put away, matches played, 3D canvases lost, the errors it met. Read from a Mac with the phone
// plugged in: node tools/memory/crashes.mjs.
//
// How a run ended is worked out as the next one begins:
//   'again'   the page was loaded again (an update, signing in, the game itself: why)
//   'killed'  iOS ended the page while the app went on: what a player calls a crash. front: it was on the screen
//   'closed'  the app itself went: swiped away, or ended by iOS while it was put away. front: it was still on the screen, so that one is a crash too
//
//   LFBox.why(text)   said just before the game loads itself again
//   LFBox.ret(r)      the last time you came back to it (js/core/back.js): {away (s), ok, why}. ok null: it hadn't been found well by the time the run ended
//   LFBox.list()      the runs kept, newest first (this one is now())
//   LFLight.on        the lighter game (below): on for a day after the phone ended the page twice in a row, on the screen both times
window.LFLight = {on: false, fresh: false};
window.LFBox = (() => {
  const KEY = 'lf.box', NOW = KEY + '.now', RUN = 'lf.box.run', KEEP = 40, BEAT = 10000;
  const get = (s, k) => { try { return JSON.parse(s.getItem(k)); } catch (e) { return null; } }, put = (s, k, v) => { try { s.setItem(k, JSON.stringify(v)); } catch (e) {} };
  let ls = null, ss = null; try { ls = localStorage; ss = sessionStorage; } catch (e) {}
  let runs = ls && get(ls, KEY), was = ls && get(ls, NOW); if (!Array.isArray(runs)) runs = [];
  if (was && was.id) {                 // the run before this one (the page view's own storage outlives a page that iOS ended, not the app)
    was.how = was.end ? 'again' : ss && get(ss, RUN) === was.id ? 'killed' : 'closed'; delete was.end;
    runs = [was, ...runs].slice(0, KEEP); if (ls) put(ls, KEY, runs);
  }
  // A phone short of memory ends the page, the game starts again as heavy as it was, and is ended again: over and over (testers, 2026-12-23). So after
  // the second time in a row (within SOON of now, and on the screen) the game is a lighter one for a day: no FIGHT tube, cases opened in 2D, no menus got ready
  // ahead. The arena stays the 3D one (the owner, 2026-12-24). fresh: this start is the one that turned it on (it is said once). An Android phone keeps no word of its page (killed reads as closed): there it is a
  // start within QUICK of the last sign of life, which nobody who closed the game themself manages twice
  const LIGHT = 'lf.light', DAY = 86400000, SOON = 1200000, QUICK = 14000;
  const ended = (r, next) => !!r && !!r.front && (r.how === 'killed' || r.how === 'closed' && /Android/.test(navigator.userAgent) && next - r.t < QUICK);
  { const now = Date.now(), until = ls ? +get(ls, LIGHT) || 0 : 0, [a, b] = runs;
    if (now < until && until - now <= DAY) LFLight.on = true;
    else if (ended(a, now) && ended(b, a.t0) && now - b.t < SOON) { LFLight.on = LFLight.fresh = true; if (ls) put(ls, LIGHT, now + DAY); } }
  const me = {id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), t0: Date.now(), t: Date.now(), web: '', at: 'start', front: !document.hidden, n: 0, gone: 0, err: 0, said: []}; if (LFLight.on) me.light = 1;
  if (ss) put(ss, RUN, me.id);
  function where() {                   // the screen, in a word or three: the match or the page, then what is open over it
    const L = window.LF, b = document.body; if (!L || !b) return 'start';
    const pg = L.scr === 'arena' ? (L.prog && L.prog.SB ? 'sandbox' : 'match') : ((document.querySelector('.pg.on') || {}).id || L.scr || ''), over = [...b.children].filter(e => !/^(app|shell|devBtn)$/.test(e.id) && !/SCRIPT|STYLE|TEMPLATE|svg/i.test(e.tagName) && e.offsetWidth > 200).pop();
    return pg + (over ? ' + ' + (over.id || String(over.className).split(' ').slice(0, 2).join('.')) : '');
  }
  function mark() {
    const was = me.at; me.t = Date.now(); me.front = !document.hidden; me.web = me.web || (window.LF_APP || {}).web || ''; try { me.at = where(); } catch (e) {}
    if (/^match/.test(me.at) && !/^match/.test(was)) me.n++;
    if (ls) put(ls, NOW, me); }
  const oops = m => { me.err++; m = String(m).slice(0, 160); if (me.said.length < 4 && !me.said.includes(m)) me.said.push(m); mark(); };
  addEventListener('error', e => { if (e.message) oops(e.message + ' ' + String(e.filename || '').split('/').pop() + ':' + (e.lineno || 0)); });
  addEventListener('unhandledrejection', e => oops(e.reason && e.reason.message || e.reason));
  addEventListener('webglcontextlost', e => { me.gone++; me.lost = (e.target && (e.target.id || e.target.className)) || '?'; mark(); }, true);
  document.addEventListener('visibilitychange', mark);
  addEventListener('pagehide', () => { me.end = 1; mark(); }); addEventListener('pageshow', e => { if (e.persisted) { delete me.end; mark(); } });
  setInterval(() => { if (!document.hidden) mark(); }, BEAT); mark();
  return {why(s) { me.why = s; mark(); }, ret(r) { if (r && r.ok == null) me.rets = (me.rets || 0) + 1; me.ret = r; mark(); }, list: () => runs, now: () => me, mark};
})();
