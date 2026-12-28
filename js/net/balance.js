// The balance that is out (js/balance.js has every number and what it starts as; server/src/balance.js keeps what was published from
// the Balance Lab). As the game starts it plays with the one it heard of last, kept on the phone; it asks the server for a newer one in the
// background, as you come back to it after a while, and before every match (fresh: below). Without an answer, or with no server, it goes on with that one, or the numbers built in.
// A match on is never touched: a newer balance goes in with the next board (index.html: balanceSet).
//
// Trying the Balance Lab's testing numbers on a phone: the Lab's picture scanned with its camera (a link that opens the app: …/add/test-CODE), its code typed
// in the developer tools (js/ui/dev.js), or opened as ?balance=CODE. They are for practice and the Sandbox only; a ranked match or a duel always has the published
// ones. The code can only read. From then on this phone looks for newer ones every few seconds while the game is on the screen, so what is changed in the Lab is in
// the game a moment later, on the board being played (index.html: tuneNow). LOOK: the server takes 20 of these a minute from one place (server/src/balance.js).
window.LFBalanceNet = (() => {
  const KEY = 'lf.balance', TRY = 'lf.balance.try', WAIT = 8000, AGAIN = 5 * 60000, LOOK = 3500, SLOW = 8000;
  let use = null, live = null, test = null, code = '', asked = 0, busy = null, lookT = 0, looking = false, linked = '';
  const base = () => { const u = window.LFOnline && LFOnline.url; return u ? u.replace(/^ws/, 'http').replace(/\/ws(\?.*)?$/, '') + '/balance/' : null; };
  const get = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (err) { return null; } };
  const put = (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (err) {} };
  const good = r => !!r && typeof r === 'object' && !!r.pack && typeof r.pack === 'object' && !Array.isArray(r.pack);
  const ask = async path => { const r = await fetch(base() + path, {signal: AbortSignal.timeout(WAIT), cache: 'no-store'}); return r.ok || r.status === 404 ? r.json() : null; };
  const clean = c => String(c || '').toUpperCase().replace(/[^0-9A-Z]/g, '');
  function take(r) {                  // what is out, as the server (or the phone) says it
    live = {v: r.v | 0, t: +r.t || 0, name: String(r.name || '').slice(0, 60), pack: r.pack};
    use('live', {cfg: LFBalance.heard(live), src: live.v && LFBalance.ours(live.pack) ? 'version ' + live.v : 'built in'});   // (one from before the eight classes isn't for this game)
  }
  function trying(r) { test = r ? {name: String(r.name || '').slice(0, 60), pack: r.pack} : null; use('test', test && {cfg: LFBalance.heard(test), src: 'test'}); }
  async function refresh() {
    if (busy) return busy;
    if (!base()) return null;
    asked = Date.now();
    return busy = (async () => {
      try {
        const r = await ask('live');
        if (good(r) && (!live || r.v !== live.v || JSON.stringify(r.pack) !== JSON.stringify(live.pack))) { take(r); put(KEY, live); }
      } catch (err) {}               // (no answer: as it was)
      busy = null;
      return live;
    })();
  }
  // Before a match, so that what was just published is in it also on a phone that has had the game open all along (the owner, 2026-12-20: minutes after they had stopped the
  // rubber hand growing, they met a level 6 one that was bigger than theirs). FIGHT asks as the search starts and a duel as each round's versus does (js/ui/match.js): both take
  // seconds, so the answer is there when the board is made. Nothing waits for it: one that comes too late is for the match after. Practice and the Sandbox start at once, so a
  // menu page asks as it opens (index.html: showScr), unless the phone asked in the last `ms`
  function fresh(ms = 0) { if (use && Date.now() - asked >= ms) refresh(); }
  async function look() {            // the testing numbers as they are in the Lab now, and again in a moment. True: it heard
    clearTimeout(lookT);
    if (!code || looking || document.hidden || !base()) return false;
    looking = true; const c = code; let q = null, t = 0;
    try { q = await ask('try?code=' + c); } catch (err) {}   // (no answer: as it was)
    looking = false;
    if (c === code) {
      if (good(q)) { t = LOOK; if (!test || q.name !== test.name || JSON.stringify(q.pack) !== JSON.stringify(test.pack)) { trying(q); put(TRY, {code, name: test.name, pack: test.pack}); } }
      else if (q && q.e === 'code') stop();   // (a code that was changed: no more of it)
      else t = SLOW;
    } else t = LOOK;
    clearTimeout(lookT); if (code && t) lookT = setTimeout(look, t);
    return good(q);
  }
  async function trial(c) {          // try the testing numbers: true if the code is good
    c = clean(c); if (c.length !== 10 || !base()) return false;
    try { const q = await ask('try?code=' + c); if (!good(q)) return false; code = c; trying(q); put(TRY, {code, name: test.name, pack: test.pack}); clearTimeout(lookT); lookT = setTimeout(look, LOOK); return true; } catch (err) { return false; }
  }
  function stop() { clearTimeout(lookT); code = ''; put(TRY, null); trying(null); }
  function links() {                 // the app was opened by the Lab's picture (js/app/native.js puts the link in LF_LINKS): takes that one, leaves a friend's (js/ui/social.js)
    const L = window.LF_LINKS || [];
    for (let i = L.length - 1; i >= 0; i--) { const m = /\/add\/test-([0-9a-z]{10})(?:[/?#]|$)/i.exec(String(L[i])); if (m) { linked = linked || m[1]; L.splice(i, 1); } }
    if (linked && use) { const c = linked; linked = ''; trial(c).then(ok => LFUI.H.toast(ok ? 'Testing numbers on: practice and the Sandbox' : 'That test code doesn\u2019t work', 4000)); }
  }
  addEventListener('lf-link', links);
  function start(to) {               // to(kind, {cfg, src}): index.html's balanceSet
    use = to;
    const k = get(KEY), q = get(TRY);
    if (good(k)) take(k);
    if (good(q) && clean(q.code).length === 10) { code = clean(q.code); trying(q); }
    let c = ''; try { c = clean(new URLSearchParams(location.search).get('balance')); } catch (err) {}
    refresh().then(() => { if (c) trial(c); else look(); links(); });
    document.addEventListener('visibilitychange', () => { if (document.hidden) return; look(); if (Date.now() - asked > AGAIN) refresh(); });
  }
  return {start, refresh, fresh, look, links, trial, stop, get live() { return live; }, get test() { return test && Object.assign({code}, test); }};
})();
