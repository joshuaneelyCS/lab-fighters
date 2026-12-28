// Your account: the saved game, kept on the server as well as on this phone (server/src/accounts.js says what it can be asked).
// Nobody is asked to sign up. Once training is done the phone makes an account by itself and keeps its key, and from then on
// every change reaches the account a few seconds later. The phone's own save always comes first: with no connection the game
// plays on as ever and catches up later. The account is how a game comes back, to a new phone or after the app was deleted:
//   - the iPhone app keeps the key in the Keychain, which outlives the app: installed again, it finds its game by itself. The Android
//     app keeps it where Google's backup finds it: the same, with that backup on
//   - Sign in with Apple (in the app), or a code read off a phone that is in (anywhere), bring another phone into the account
// Two phones on one account take turns: a phone names the save it built on (rev), and the server turns it away if there is a
// newer one. A phone with nothing new of its own then simply loads the newer one. If both were played on, the player picks; the
// one not picked is kept on the server, and what was bought with real money in it is handed over (pro.buys).
//
// This phone's part of it, localStorage 'lf.account': {key, id, apple, rev, print, sent, t, fresh, old}
//   rev, print   the save the server and this phone last agreed on: its number, and its fingerprint (print())
//   sent         fingerprints of saves sent without hearing back: if the server's newest is one of them, it is ours
//   fresh        a save was just loaded: what the game makes of it at the start counts as unchanged
//   old          the account this phone had before it came into this one: signed out of once the player has chosen
// Nothing here draws: js/ui/account.js does (choose: which of two games to keep).
window.LFAccount = (() => {
  const KEY = 'lf.account', OWED = 'lf.account.owed', SAID = 'lf.account.said', CID = 'lf.online.id';
  const ALONG = ['lf.arena.home', 'lf.arena.modular'];   // what is kept beside the save and goes with it: your lab, and that it is yours
  const SOON = 4000, MOST = 20000, LOOK = 60000;         // ms: a change is sent this long after the last one, and no later than that; how often to ask for news
  const log = (...a) => { try { if (LF_CONFIG.online.debug) console.log('[account]', ...a); } catch (err) {} };
  const get = k => { try { return localStorage.getItem(k); } catch (err) { return null; } };
  const set = (k, v) => { try { v == null ? localStorage.removeItem(k) : localStorage.setItem(k, v); } catch (err) {} };
  const base = () => { const u = window.LFOnline && LFOnline.url; return u ? u.replace(/^ws/, 'http').replace(/\/ws(\?.*)?$/, '') + '/account/' : null; };
  let settle = null; const settled = new Promise(r => { settle = r; });   // a phone with no game of its own yet has heard whether an account has one for it (js/app/native.js and the loading screen wait for this)
  let st = null, state = 'none', running = null, timer = 0, first = 0, lookT = -1e9, choosing = false, fails = 0, choose = null, started = false;
  const subs = new Set(), tell = () => { for (const f of subs) try { f(); } catch (err) { console.error(err); } };
  const read = () => { try { const s = JSON.parse(get(KEY) || 'null'); st = s && typeof s.key === 'string' ? Object.assign({rev: 0, print: '', sent: []}, s) : null; } catch (err) { st = null; } return st; };
  const write = () => set(KEY, st && JSON.stringify(st));

  // ---------- the apps' part: the Keychain and Sign in with Apple (ios/App/App/AccountPlugin.swift); on Android the key alone, in the phone's backup (AccountPlugin.java) ----------
  const C = window.Capacitor, built = !!(C && C.isNativePlatform && C.isNativePlatform() && (C.PluginHeaders || []).some(h => h && h.name === 'Account'));
  const appled = built && !(C.getPlatform && C.getPlatform() === 'android');
  let P = null; if (built) try { P = C.Plugins && C.Plugins.Account || C.registerPlugin('Account'); } catch (err) {}
  const chain = {                      // (never in the way: a Keychain that doesn't answer is one without a key)
    get: async () => { try { return P ? (await P.key()).key || null : null; } catch (err) { return null; } },
    put: async k => { try { if (P) await P.keep({key: k}); } catch (err) {} },
    drop: async () => { try { if (P) await P.forget(); } catch (err) {} }
  };

  async function call(what, body, o = {}) {   // {status, ok, ...}; throws when there was no answer to speak of
    const stop = new AbortController(), t = setTimeout(() => stop.abort(), 15000), text = JSON.stringify(body || {});
    try {
      const r = await fetch(base() + what, {method: 'POST', body: text, signal: stop.signal, keepalive: !!o.last && text.length < 60000});   // last: the app is being put away, and this still goes
      const j = await r.json();
      if (!j || typeof j !== 'object' || r.status >= 500 || r.status === 429) throw new Error(what + ' ' + r.status);
      return Object.assign(j, {status: r.status});
    } finally { clearTimeout(t); }
  }

  // ---------- the game as it travels ----------
  const pro = () => LFSave.pro;
  const blank = () => !LFProgress.begun() && !pro().stats.matches;     // nobody has started here: nothing to keep
  const along = () => { const o = {}; for (const k of ALONG) o[k] = get(k); return o; };
  function pack() {
    const keys = along();
    return {format: 'lf-account', v: 1, t: Date.now(), level: LFProgress.level().level, cid: LFOnline.id, save: LFSave.doc(), keys};
  }
  function hash(s) {                  // a fingerprint (cyrb53): for telling saves apart, not for secrets
    let a = 0xdeadbeef, b = 0x41c6ce57;
    for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677); }
    a = Math.imul(a ^ a >>> 16, 2246822507) ^ Math.imul(b ^ b >>> 13, 3266489909); b = Math.imul(b ^ b >>> 16, 2246822507) ^ Math.imul(a ^ a >>> 13, 3266489909);
    return (b >>> 0).toString(36) + (a >>> 0).toString(36);
  }
  function print(d) {                 // what a player would call their game: not what changes by itself (the day's deals, friends' news, a celebration still to show)
    const s = d.save, p = Object.assign({}, s.pro); for (const k of ['deals', 'recent', 'live', 'welcome', 'promo']) delete p[k];
    p.friends = (p.friends || []).map(f => f.code);
    return hash(JSON.stringify([s.rec, s.name, s.ob, p, d.keys]));
  }
  // the save as it was left last time, read before the game has touched it (this file loads first): a new version of the game may
  // change a save by itself when it starts (a card it opens, say), and that isn't playing. Not with a match left unfinished: that one counts
  const left = (() => { try { const s = JSON.parse(get(LF_CONFIG.save.key) || 'null'); return s && s.pro && !s.pro.live ? print({save: s, keys: along()}) : ''; } catch (err) { return ''; } })();
  // what a save says about itself, for choosing between two
  function sum(d, t) {
    const p = d.save.pro || {};
    return {name: d.save.name || 'Researcher', skin: p.skin || 'classic', level: d.level || 1, lab: LFLabs.of(p.rp || 0).n, coins: p.coins || 0, bucks: p.bucks || 0, matches: (p.stats || {}).matches || 0, t};
  }

  // ---------- keeping the two in step ----------
  const calm = () => blank() || !LFUI.busy() && !LFUI.H.busy() && !(LFUI.station && LFUI.station.busy) && !['arena', 'lab'].includes(LFUI.H.scr);   // on a menu with nothing going on
  function plan(ms = SOON, most = MOST) {
    if (!base() || !started) return;
    const now = performance.now(); if (!timer) first = now;
    clearTimeout(timer); timer = setTimeout(() => { timer = 0; sync(); }, Math.max(0, Math.min(ms, first + most - now)));
  }
  function sync(o = {}) {
    if (!base() || choosing) return Promise.resolve();
    if (running) return running.then(() => sync(o));
    clearTimeout(timer); timer = 0;
    running = turn(o).then(() => { fails = 0; }, err => {   // no connection, or the server isn't well: again in a while
      log('failed', err && err.message || err); state = 'offline'; fails++;
      plan(Math.min(300000, 8000 * 2 ** Math.min(fails, 6)), Infinity);
    }).then(() => { running = null; tell(); });
    return running;
  }
  async function turn(o) {
    read();
    if (!st && !await begin()) return;
    for (let i = 0; i < 4; i++) {
      const d = pack(), p = print(d), mine = !blank() && p !== st.print;
      let r;
      if (mine) {
        if (pro().live) return;        // (in the middle of a ranked match: once it is settled)
        state = 'saving'; st.sent = st.sent.filter(x => x !== p).concat(p).slice(-8); write();
        r = await call('save', {key: st.key, base: st.rev, sum: p, doc: d}, o);
        if (r.ok) { Object.assign(st, {rev: r.rev, print: p, sent: [], t: Date.now()}); write(); return agreed(); }
      } else {
        if (!o.look && performance.now() - lookT < LOOK && state === 'saved') return;
        r = await call('load', {key: st.key, rev: st.rev});
        if (r.ok && r.rev === st.rev) { if (st.apple !== r.apple) { st.apple = r.apple; write(); } return agreed(); }
      }
      if (r.status === 401) return lost();
      if (!r.ok && r.e !== 'old') throw new Error(r.e);
      if (st.sent.includes(r.sum)) { Object.assign(st, {rev: r.rev, print: r.sum, sent: []}); write(); continue; }   // it had arrived after all
      if (blank() || p === st.print) return take(r);
      return clash(r);
    }
  }
  async function agreed() {
    state = 'saved'; lookT = performance.now();
    if (st.old) { const k = st.old; delete st.old; write(); await call('out', {key: k}).catch(() => {}); }
    if (!blank() && print(pack()) !== st.print) plan();   // (more was played while it was on its way)
  }
  async function begin() {            // no account on this phone yet: the Keychain's, or a new one once there is something to keep
    const key = await chain.get();
    if (key) {
      const r = await call('load', {key});
      if (r.ok) { st = {key, id: r.id, apple: r.apple, rev: 0, print: '', sent: []}; write(); if (r.doc) { if (blank()) await take(r); else await clash(r); return false; } return true; }
      if (r.status !== 401) throw new Error(r.e);
      await chain.drop();
    }
    if (blank()) return false;
    const r = await call('new'); if (!r.ok) throw new Error(r.e);
    st = {key: r.key, id: r.id, apple: false, rev: 0, print: '', sent: []}; write(); chain.put(r.key);
    return true;
  }
  async function lost() {             // this key opens nothing any more (the account was deleted on another phone): the game here goes on, in an account of its own
    st = null; write(); state = 'none'; await chain.drop(); if (!blank()) plan();
  }
  // the account's save takes this one's place, and the page starts again with it
  async function take(r) {
    if ((r.doc.save.sv || 0) > LF_CONFIG.save.version) { state = 'update'; return; }   // saved by a newer copy of the game than this one: it waits for the update
    if (window.LFIntro && LFIntro.on) await LFIntro.done;   // (the owner's clip plays out first)
    if (!calm()) { plan(1500); return; }
    put(r);
  }
  function put(r) {
    const s = Object.assign({}, r.doc.save, {muted: LFUI.H.muted}), K = r.doc.keys || {};   // (whether there is sound is this phone's own)
    if (!LFSave.replace(s)) { choosing = false; state = 'offline'; return; }
    for (const k of ALONG) set(k, typeof K[k] === 'string' ? K[k] : null);
    if (/^[a-z0-9]{16,40}$/.test(r.doc.cid || '')) set(CID, r.doc.cid);   // who you are to other players: your friend code comes along
    Object.assign(st, {rev: r.rev, print: r.sum, sent: [], apple: !!r.apple, t: r.t, fresh: true}); write();
    try { sessionStorage.setItem(SAID, s.name || ' '); } catch (err) {}
    log('loaded', r.rev); again();
  }
  // the page starts again with it. In the app's first minute a newer version of the game may be on its way too: both go in at once (js/app/native.js)
  const again = () => { settle(true); if (window.LFNative && LFNative.restart) LFNative.restart(); else location.reload(); };
  const bought = d => Array.isArray((d.save.pro || {}).buys) ? d.save.pro.buys : [], paid = d => new Set((d.save.pro || {}).iap || []);
  // both were played on: the player says which game it is (js/ui/account.js), when there's a moment for it
  async function clash(r) {
    if (!choose) { state = 'offline'; return; }
    if ((r.doc.save.sv || 0) > LF_CONFIG.save.version) { state = 'update'; return; }
    choosing = true; state = 'choose'; tell();
    (async () => {
      const d = window.LOAD && !LOAD.done ? 600 : 0; if (d) await new Promise(f => setTimeout(f, d));
      while (!calm()) await new Promise(f => setTimeout(f, 700));
      for (;;) {
        const mine = pack(), pick = await choose(sum(mine, Date.now()), sum(r.doc, r.t));
        try {
          if (pick === 'theirs') {
            const q = await call('other', {key: st.key, doc: mine}); if (!q.ok) throw new Error(q.e);
            const had = paid(r.doc), owed = bought(mine).filter(b => !had.has(b[0])); if (owed.length) set(OWED, JSON.stringify(owed));
            return put(r);
          }
          for (const [tx, id] of bought(r.doc)) LFProgress.grantPack(id, tx);   // (what is paid for already gives nothing)
          const now = pack(); if (r.doc.cid) now.cid = r.doc.cid;
          const p = print(now), q = await call('save', {key: st.key, base: r.rev, sum: p, doc: now, keep: true});
          if (q.status === 409) { r = q; continue; }   // it changed while they were thinking
          if (!q.ok) throw new Error(q.e);
          const me = LFOnline.id; Object.assign(st, {rev: q.rev, print: p, sent: [], t: Date.now()}); write();
          if (now.cid !== me) { set(CID, now.cid); LFSave.hold(); location.reload(); return; }
          choosing = false; await agreed(); tell(); return;
        } catch (err) { log('choice failed', err && err.message || err); LFUI.H.toast('No connection'); await new Promise(f => setTimeout(f, 900)); }
      }
    })().catch(err => { console.error(err); choosing = false; state = 'offline'; tell(); });
  }

  // ---------- what the account screen asks for: each resolves to 'ok', or what went wrong ----------
  const tried = f => async (...a) => { try { if (running) await running; read(); return await f(...a); } catch (err) { log(err && err.message || err); return 'offline'; } };
  function enter(r) {                 // into another account, from a code or Apple
    if (st && st.id === r.id) { const k = st.key; Object.assign(st, {key: r.key, apple: r.apple}); write(); chain.put(r.key); call('out', {key: k}).catch(() => {}); plan(0); return 'ok'; }
    const was = st && st.key;
    st = {key: r.key, id: r.id, apple: r.apple, rev: 0, print: '', sent: []}; if (was) st.old = was;
    write(); chain.put(r.key);
    if (!r.doc) plan(0); else if (blank() || print(pack()) === r.sum) put(r); else clash(r);
    return 'ok';
  }
  const code = tried(async () => {     // {code, until}
    if (!st || state !== 'saved') { await sync({look: true}); read(); }
    if (!st) return 'offline';
    const r = await call('code', {key: st.key}); return r.ok ? {code: r.code, until: r.until} : 'offline';
  });
  const join = tried(async c => { const r = await call('join', {code: c}); return r.ok ? enter(r) : r.e === 'code' ? 'code' : 'offline'; });
  const apple = tried(async () => {
    if (!P || !appled) return 'none';
    const raw = Array.from(crypto.getRandomValues(new Uint8Array(32)), b => b.toString(16).padStart(2, '0')).join('');
    const h = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(raw))), b => b.toString(16).padStart(2, '0')).join('');
    const a = await P.apple({nonce: h}); if (!a || a.status !== 'ok') return a && a.status || 'failed';
    const r = await call('apple', {key: st ? st.key : undefined, jwt: a.jwt, nonce: raw});
    if (!r.ok) return r.e === 'linked' ? 'linked' : 'failed';
    if (r.linked) { st.apple = true; write(); tell(); return 'ok'; }
    return enter(r);
  });
  function clear() {                  // this phone as new
    if (window.LFCount) LFCount.forget(); if (window.LFNotes) LFNotes.forget();
    st = null; write(); for (const k of ALONG.concat(CID, OWED)) set(k, null); LFDrawn.wipe(); LFSave.wipe(); LFSave.hold(); location.reload();
  }
  const out = tried(async () => {      // signed out: the game stays in the account
    if (!st || !st.apple) return 'none';
    await sync({look: true}); read(); if (state !== 'saved' || !blank() && print(pack()) !== st.print) return 'offline';
    const r = await call('out', {key: st.key}); if (!r.ok && r.status !== 401) return 'offline';
    await chain.drop(); clear(); return 'ok';
  });
  const remove = tried(async () => {
    if (st) { const r = await call('delete', {key: st.key}); if (!r.ok && r.status !== 401) return 'offline'; }
    await chain.drop(); clear(); return 'ok';
  });
  async function leave() {            // (developer tools: the save is about to be wiped, and mustn't come back by itself)
    read(); if (!base() || !st) return;
    if (window.LFCount) LFCount.forget(); if (window.LFNotes) LFNotes.forget();
    const k = st.key; st = null; write(); await Promise.race([Promise.all([call('out', {key: k}).catch(() => {}), chain.drop()]), new Promise(r => setTimeout(r, 2500))]);
  }

  // the leaderboard (the Lab Assistant's hologram on Home): {top: [{name, rp, skin, me?}], me: {n, rp} or null}; null: no answer
  async function top() {
    if (!base()) return null; read();
    try { const r = await call('top', st ? {key: st.key} : {}); return r.ok && Array.isArray(r.top) ? {top: r.top, me: r.me || null} : null; } catch (err) { return null; }
  }

  function start(o = {}) {            // once the game is up
    choose = o.choose || null; started = true; read();
    let owed = []; try { owed = JSON.parse(get(OWED) || '[]'); } catch (err) {}
    if (st && (st.fresh || left && left === st.print)) { delete st.fresh; st.print = print(pack()); write(); }
    if (st) chain.put(st.key);         // (an account from before the app had its Keychain part: kept there from now on)
    for (const b of Array.isArray(owed) ? owed : []) if (Array.isArray(b)) LFProgress.grantPack(b[1], b[0]);   // bought in the game that wasn't chosen
    set(OWED, null);
    if (!base()) return settle(false);
    LFSave.on(() => plan());
    document.addEventListener('visibilitychange', () => { if (document.hidden) { if (timer || state === 'offline') sync({last: true}); } else if (performance.now() - lookT > LOOK) sync({look: true}); });
    addEventListener('online', () => { if (state === 'offline') sync(); });
    const bare = blank() && !!P; sync({look: true}).then(() => settle(false));   // (take() waits for the owner's clip to end: so does this)
    if (bare && window.LOAD) LOAD.hold(Promise.race([settled.then(on => on ? new Promise(() => {}) : 0), new Promise(r => setTimeout(r, 12000))]));   // the app on a phone with no game on it: the loading screen stays until it is known whose game this is, and until the page starts again with it
  }
  return {start, settled, sync, code, join, apple, out, remove, leave, top, pack, print, on: f => { subs.add(f); return () => subs.delete(f); },
    get can() { return !!base(); }, get hasApple() { return !!P && appled; }, get blank() { return blank(); },
    get info() { return {on: !!st, id: st && st.id, apple: !!(st && st.apple), rev: st ? st.rev : 0, state, t: st && st.t || 0}; },
    get said() { let s = null; try { s = sessionStorage.getItem(SAID); sessionStorage.removeItem(SAID); } catch (err) {} return s; }};
})();
