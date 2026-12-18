// The balance that is out (js/balance.js has every number and what it starts as; server/src/balance.js keeps what was published from
// the Balance Lab). As the game starts it plays with the one it heard of last, kept on the phone; it asks the server for a newer one in the
// background, and now and then as you come back to it. Without an answer, or with no server, it goes on with that one, or the numbers built in.
// A match on is never touched: a newer balance goes in with the next board (index.html: balanceSet).
//
// Trying the Balance Lab's testing numbers on a phone: its code, typed in the developer tools (js/ui/dev.js) or opened as ?balance=CODE. They are
// for practice and the Sandbox only; a ranked match or a duel always has the published ones. The code can only read.
window.LFBalanceNet = (() => {
  const KEY = 'lf.balance', TRY = 'lf.balance.try', WAIT = 8000, AGAIN = 5 * 60000;
  let use = null, live = null, test = null, code = '', asked = 0, busy = null;
  const base = () => { const u = window.LFOnline && LFOnline.url; return u ? u.replace(/^ws/, 'http').replace(/\/ws(\?.*)?$/, '') + '/balance/' : null; };
  const get = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (err) { return null; } };
  const put = (k, v) => { try { if (v == null) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); } catch (err) {} };
  const good = r => !!r && typeof r === 'object' && !!r.pack && typeof r.pack === 'object' && !Array.isArray(r.pack);
  const ask = async path => { const r = await fetch(base() + path, {signal: AbortSignal.timeout(WAIT)}); return r.ok || r.status === 404 ? r.json() : null; };
  const clean = c => String(c || '').toUpperCase().replace(/[^0-9A-Z]/g, '');
  function take(r) {                  // what is out, as the server (or the phone) says it
    live = {v: r.v | 0, t: +r.t || 0, name: String(r.name || '').slice(0, 60), pack: r.pack};
    use('live', {cfg: LFBalance.unpack(live.pack, live.name), src: live.v ? 'version ' + live.v : 'built in'});
  }
  function trying(r) { test = r ? {name: String(r.name || '').slice(0, 60), pack: r.pack} : null; use('test', test && {cfg: LFBalance.unpack(test.pack, test.name), src: 'test'}); }
  async function refresh() {
    if (busy) return busy;
    if (!base()) return null;
    asked = Date.now();
    return busy = (async () => {
      try {
        const r = await ask('live');
        if (good(r) && (!live || r.v !== live.v || JSON.stringify(r.pack) !== JSON.stringify(live.pack))) { take(r); put(KEY, live); }
        if (code) { const q = await ask('try?code=' + code); if (good(q)) { trying(q); put(TRY, {code, name: test.name, pack: test.pack}); } else if (q && q.e === 'code') stop(); }   // (a code that was changed: no more of it)
      } catch (err) {}               // (no answer: as it was)
      busy = null;
      return live;
    })();
  }
  async function trial(c) {          // try the testing numbers: true if the code is good
    c = clean(c); if (c.length !== 10 || !base()) return false;
    try { const q = await ask('try?code=' + c); if (!good(q)) return false; code = c; trying(q); put(TRY, {code, name: test.name, pack: test.pack}); return true; } catch (err) { return false; }
  }
  function stop() { code = ''; put(TRY, null); trying(null); }
  function start(to) {               // to(kind, {cfg, src}): index.html's balanceSet
    use = to;
    const k = get(KEY), q = get(TRY);
    if (good(k)) take(k);
    if (good(q) && clean(q.code).length === 10) { code = clean(q.code); trying(q); }
    let c = ''; try { c = clean(new URLSearchParams(location.search).get('balance')); } catch (err) {}
    refresh().then(() => { if (c) trial(c); });
    document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - asked > AGAIN) refresh(); });
  }
  return {start, refresh, trial, stop, get live() { return live; }, get test() { return test && Object.assign({code}, test); }};
})();
