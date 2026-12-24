// What testers say, kept and sent (js/ui/notes.js draws it; server/src/notes.js keeps it; npm run notes reads it). Only on the phone of a
// Founding Tester (js/core/tester.js) or of the game's maker, and only with LF_CONFIG.notes.on: on everyone else's nothing is ever written down.
//   a flag    one tap in a match: the moment as it was (the time, both healths, what stood where, the last things drawn), explained afterwards
//   a crash record   how the last runs ended, sent from Settings by the tester's own tap (crash)
//   a question  about what was just played (LF_CONFIG.notes.ask), each asked once, and at most one each time the game is opened
// localStorage 'lf.notes': {asked: {id: 1}, list: [note], hint: 1 once they know the flag}. A note: {id, k: 'flag' | 'ask', q, t, a, w, d, done, said}: a the answer picked, w their
// own words, d the moment, done: nothing more is coming, said: what the server has of it. It goes once it is whole there. A flag is sent even if it
// is never explained. No opponent's name is ever in one.
window.LFNotes = (() => {
  const KEY = 'lf.notes', MOST = 40, STROKES = 3, POINTS = 24;
  const CF = () => LF_CONFIG.notes, get = k => { try { return JSON.parse(localStorage.getItem(k) || 'null'); } catch (err) { return null; } };
  let st = null, drew = [], due = null, asked = false, busy = false, timer = 0, fails = 0;   // due: the question waiting for a quiet moment; asked: one was, this time
  const on = () => { try { return !!CF().on && LFProgress.tutorialDone() && (LFProgress.pro.tester > 0 || LFProgress.hasSkin('dev')); } catch (err) { return false; } };
  const load = () => { if (!st) { const o = get(KEY) || {}; st = {asked: o.asked && typeof o.asked === 'object' ? o.asked : {}, list: Array.isArray(o.list) ? o.list.filter(n => n && n.id && n.d) : [], hint: o.hint ? 1 : 0}; } return st; };
  const write = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (err) {} };
  const rid = () => 'n' + Array.from(crypto.getRandomValues(new Uint8Array(20)), b => 'abcdefghijklmnopqrstuvwxyz234567'[b % 32]).join('');
  const web = () => (window.LF_APP && LF_APP.web) || 'web';

  // a finished stroke and what the game made of it: a construct, 'half' (it waits for a second stroke), or why it made nothing
  function stroke(pts, g) {
    if (!on() || !g || !g.card && !g.pend && !g.bad) return;
    const n = Math.min(POINTS, pts.length), s = []; for (let i = 0; i < n; i++) { const q = pts[n < 2 ? 0 : Math.round(i * (pts.length - 1) / (n - 1))]; s.push(Math.round(q.x), Math.round(q.y)); }
    drew.push({at: performance.now(), r: String(g.card || (g.pend ? 'half' : g.bad)).slice(0, 60), s}); drew.splice(0, drew.length - STROKES);
  }
  function add(k, q, d) {
    const n = {id: rid(), k, q, t: Date.now(), a: '', w: '', d: Object.assign({v: web()}, d), done: false, said: ''};
    load().list.push(n); st.list.splice(0, st.list.length - MOST); write(); return n;
  }
  let no = 0; const boards = new WeakMap(), board = G => { if (!boards.has(G)) boards.set(G, ++no + '-' + Date.now().toString(36)); return boards.get(G); };   // practice has no match id: each board gets one
  const flags = m => load().list.filter(n => n.k === 'flag' && n.d.id === m).length;
  function flag(moment) {              // moment: LFUI.H.moment()
    if (!on() || !moment || flags(moment.id) >= CF().perMatch) return null;
    load().hint = 1; const now = performance.now(); return add('flag', '', Object.assign({}, moment, {drew: drew.map(x => ({ago: Math.round((now - x.at) / 100) / 10, r: x.r, s: x.s})).filter(x => x.ago < 20)}));
  }
  const hint = () => on() && !load().hint, hinted = () => { load().hint = 1; write(); };   // are they still to be told what the flag is for?
  const open = () => load().list.filter(n => n.k === 'flag' && !n.done);   // flags still to be explained
  function saw(q, d) { if (on() && !asked && !load().asked[q] && CF().ask.some(x => x.id === q)) due = {q, d: d || {}}; }   // something a question is about has just happened
  function ask() {                     // the question to put now, as a note to answer (null: none)
    if (!due || asked || !on()) return null;
    const n = add('ask', due.q, due.d); st.asked[due.q] = 1; asked = true; due = null; write(); return n;
  }
  const shown = () => { asked = true; due = null; };   // flags were gone through: no question on top of them, this time
  // Settings, 'Send crash record': how this phone's last runs ended (js/core/blackbox.js), only when the tester asks for it to be sent. false: nothing to say
  function crash() {
    if (!on() || !window.LFBox) return false;
    const now = LFBox.now(), all = LFBox.list().filter(r => r.how !== 'closed' || r.front || r.err || r.gone).slice(0, 12), s = (v, n) => String(v || '').slice(0, n);
    const runs = all.map(r => ({how: r.how, front: !!r.front, at: s(r.at, 40), t: r.t, s: Math.round((r.t - r.t0) / 1000), n: r.n | 0, web: s(r.web, 24), why: s(r.why, 60), gone: r.gone | 0, lost: s(r.lost, 30), light: r.light ? 1 : 0, err: r.err | 0, said: (r.said || []).slice(0, 2).map(x => s(x, 110))}));
    const os = (/\(([^)]*)\)/.exec(navigator.userAgent) || [])[1], d = {runs, phone: s(os, 80), screen: `${screen.width}x${screen.height}@${devicePixelRatio}`, light: !!(window.LFLight && LFLight.on), mine: now.gone | 0};
    while (runs.length > 1 && JSON.stringify(d).length > 5000) runs.pop();
    const n = add('ask', 'crash', d); n.a = 'sent'; n.done = true; write(); plan(100); return true;
  }
  function answer(n, a, w) { n.a = a || ''; n.w = String(w || '').replace(/\s+/g, ' ').trim().slice(0, CF().words); n.done = true; write(); plan(300); }

  // ---------- to the server ----------
  function base() {
    const u = window.LFOnline && LFOnline.url; if (!u) return null;
    let own = false; try { own = !!localStorage.getItem('lf.online.url'); } catch (err) {}
    if (!own && (location.protocol === 'http:' || navigator.webdriver)) return null;   // the game on the workbench (as js/net/count.js)
    return u.replace(/^ws/, 'http').replace(/\/ws(\?.*)?$/, '') + '/notes/in';
  }
  function plan(ms) { clearTimeout(timer); timer = setTimeout(send, ms); }
  const print = n => JSON.stringify([n.a, n.w, n.done]);
  async function send() {
    if (busy || !on() || !base()) return;
    const a = get('lf.account'), list = load().list.filter(n => n.said !== print(n)).slice(0, 5); if (!a || !a.key || !list.length) return;
    busy = true; let again = 0; const was = list.map(print), mine = st;
    try {
      const r = await fetch(base(), {method: 'POST', body: JSON.stringify({key: a.key, notes: list.map(n => ({id: n.id, k: n.k, q: n.q, t: n.t, a: n.a, w: n.w, d: n.d}))})});
      if (!r.ok) throw new Error('notes ' + r.status);
      if (st === mine) { list.forEach((n, i) => { n.said = was[i]; }); st.list = st.list.filter(n => !(n.done && n.said === print(n))); write(); }
      fails = 0; if (load().list.some(n => n.said !== print(n))) again = 500;
    } catch (err) { again = Math.min(600000, 15000 * 2 ** Math.min(fails++, 6)); }   // no connection, or the account doesn't have the badge yet: later
    busy = false; if (again) plan(again);
  }
  function start() { if (on()) plan(4000); document.addEventListener('visibilitychange', () => { if (document.hidden && on()) send(); }); }
  function forget() { clearTimeout(timer); st = {asked: {}, list: []}; due = null; try { localStorage.removeItem(KEY); } catch (err) {} }   // the account is signed out of or deleted
  return {on, board, stroke, flag, flags, hint, hinted, open, saw, ask, shown, answer, crash, start, send, forget, get due() { return due && due.q; }, get list() { return load().list; }};
})();
