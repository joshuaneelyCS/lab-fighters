// Who comes back: the phone's side (server/src/count.js keeps it, npm run numbers reads it). It says that the game was opened today,
// that the start is done (the training was; since 2026-12-28 the specialization is chosen), and how many ranked matches were against people and against bots. Nothing else, and with
// LF_CONFIG.count.on off nothing at all: nothing is kept on the phone either. It draws nothing, and nothing waits for it.
//
// This phone's part, localStorage 'lf.count': {id, first, old, trained, account, days: {day: [people, bots]}, said}
//   days   the days the server hasn't got whole yet (a day played with no connection is told later); today's stays, it may still grow
//   old    not a new player: this phone had a game on it before it was first counted, or its account was signed out of or deleted
//   said   the last message that arrived, so the same one isn't sent again
window.LFCount = (() => {
  const KEY = 'lf.count', MOST = 14;
  const get = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (err) { return null; } };
  const write = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (err) {} };
  let st = null, going = false, busy = false, timer = 0, fails = 0;
  const today = () => { const d = new Date(); return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); };   // by the phone's own calendar
  function base() {
    const u = window.LFOnline && LFOnline.url; if (!u) return null;
    let own = false; try { own = !!localStorage.getItem('lf.online.url'); } catch (err) {}
    if (!own && (location.protocol === 'http:' || navigator.webdriver)) return null;   // the game on the workbench, or filmed: not a player (the apps are capacitor:// and https:, the site https:)
    return u.replace(/^ws/, 'http').replace(/\/ws(\?.*)?$/, '') + '/count/in';
  }
  const can = () => !!(window.LF_CONFIG && LF_CONFIG.count && LF_CONFIG.count.on && base());
  const begun = () => LFProgress.begun();   // the start is behind them
  const app = () => { const C = window.Capacitor; return C && C.isNativePlatform && C.isNativePlatform() ? (C.getPlatform && C.getPlatform() === 'android' ? 'android' : 'ios') : 'web'; };
  const rid = () => Array.from(crypto.getRandomValues(new Uint8Array(24)), b => 'abcdefghijklmnopqrstuvwxyz234567'[b % 32]).join('');

  function open() {                   // the game is in front of somebody today
    const d = today(), p = LFSave.pro;
    if (!st || !st.id) st = {id: rid(), first: d, old: !!(st && st.old) || begun() || p.stats.matches > 0, trained: null, account: null, days: {}, said: ''};
    if (!st.days[d]) st.days[d] = [0, 0];
    for (const k of Object.keys(st.days).sort((a, b) => a - b).slice(0, -MOST)) delete st.days[k];
    note();
  }
  function note() { if (begun() && !st.trained && !st.old) st.trained = today(); write(); plan(1500); }
  function plan(ms) { clearTimeout(timer); timer = setTimeout(send, ms); }
  async function send() {
    if (busy || !st || !can()) return;
    if (begun() && !st.trained && !st.old) st.trained = today();
    const a = get('lf.account'), link = a && a.key && a.id !== st.account ? a : null;   // (an account not told of yet)
    const m = {id: st.id, first: st.first, app: app(), old: !!st.old, trained: st.trained, days: Object.entries(st.days).map(([d, n]) => [+d, ...n])};
    const now = JSON.stringify(m), mine = st; if (now === st.said && !link) return;
    busy = true; let again = 0;
    try {
      const r = await fetch(base(), {method: 'POST', body: JSON.stringify(link ? Object.assign({key: link.key}, m) : m), keepalive: true});
      if (r.status >= 500 || r.status === 429) throw new Error('count ' + r.status);
      const j = await r.json();
      if (st === mine) {              // (not forgotten meanwhile)
        if (j.linked) st.account = link.id;
        for (const [d, ...n] of m.days) if (d < today() && st.days[d] && st.days[d].join() === n.join()) delete st.days[d];
        st.said = now; write();
      }
      fails = 0;
    } catch (err) { again = Math.min(600000, 15000 * 2 ** Math.min(fails++, 6)); }   // no connection: later, or the next time the game is opened
    busy = false; if (again) plan(again);
  }
  async function start() {            // once the game is up
    if (going || !can()) return; going = true;
    if (window.LFAccount) await Promise.race([LFAccount.settled, new Promise(r => setTimeout(r, 15000))]);   // a phone whose account still has to bring its game isn't a new player's: the page starts again with it first
    st = get(KEY); open();
    document.addEventListener('visibilitychange', () => { if (document.hidden) send(); else open(); });
    LFSave.on(() => { if (st && !st.old && !st.trained && begun() || st && !st.account && get('lf.account')) plan(5000); });
  }
  function match(ai) {                // a ranked match is settled (js/core/ranked.js)
    if (!st || !st.id) return;
    const d = today(); (st.days[d] = st.days[d] || [0, 0])[ai ? 1 : 0]++; write(); plan(3000);
  }
  // the account is signed out of or deleted, and its numbers with it: whoever plays on here is nobody new
  function forget() { clearTimeout(timer); if (!st && !get(KEY)) return; st = {old: true}; write(); }
  return {start, match, forget, get on() { return can(); }, get state() { return st; }};
})();
