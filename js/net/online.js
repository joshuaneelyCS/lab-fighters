// Playing people online. Battle asks the matchmaking server (server/src/index.js) for another player who is searching
// right now; if one turns up the ranked match is played live against them, and if not, a bot takes their place, as
// before. The game keeps one WebSocket open to the server while it's on screen: it tells the menus how many players are
// online, carries the search, and then carries the match (each phone's presence, relayed by the server to the other).
// The match itself is the link duel's (index.html, "live duels"): the phone that searched first hosts and runs it.
// The same socket carries the Social tab (js/ui/social.js): your friend code, the players near you, your friends who
// are online, and challenges between them, which the server turns into a friendly duel played the same way.
// LF_CONFIG.online: {url, wait, alone, connect}. No url: Battle only ever finds bots (the game as it was).
window.LFOnline = (() => {
  const PROTO = 3;                   // bump when an older copy of the game can no longer duel a newer one (3: the duel is in the host's arena)
  const CF = () => {                 // the config, and for testing a server of your own: localStorage 'lf.online.url'
    const c = Object.assign({}, window.LF_CONFIG && LF_CONFIG.online);
    if (location.protocol === 'file:') c.url = null;   // the headless tests open the page as a file: never the real server unless they ask
    try { const u = localStorage.getItem('lf.online.url'); if (u) c.url = u === 'off' ? null : u; } catch (err) {}
    return c;
  };
  const log = (...a) => { if (CF().debug) console.log('[online]', ...a); };
  let ws = null, up = false, tries = 0, retryT = 0, pingT = 0, wantUp = false, cid = '';
  let stat = {online: 0, searching: 0, playing: 0}, statL = [], search = null, room = null, ups = [];
  let code = '', lists = null, me = null, meSent = '', socL = [], askL = [], duelF = null;   // the Social tab's part

  function clientId() {               // a random id for this phone, kept: it lets a dropped connection back into its match
    if (cid) return cid;
    try { cid = localStorage.getItem('lf.online.id') || ''; } catch (err) {}
    if (!/^[a-z0-9]{16,40}$/.test(cid)) {
      cid = Array.from(crypto.getRandomValues(new Uint8Array(16)), b => 'abcdefghijklmnopqrstuvwxyz0123456789'[b % 36]).join('');
      try { localStorage.setItem('lf.online.id', cid); } catch (err) {}
    }
    return cid;
  }
  const send = m => { if (ws && ws.readyState === 1) { try { ws.send(typeof m === 'string' ? m : JSON.stringify(m)); return true; } catch (err) {} } return false; };

  function connect() {
    wantUp = true;
    if (!CF().url || (ws && ws.readyState <= 1)) return;
    clearTimeout(retryT);
    let s;
    try { s = new WebSocket(CF().url); } catch (err) { return retry(); }
    ws = s;
    s.onopen = () => {
      if (ws !== s) return;
      up = true; tries = 0; meSent = '';
      const hi = {t: 'hi', cid: clientId(), proto: PROTO};
      if (room && !room.over) Object.assign(hi, {mid: room.mid, side: room.me, prof: room.prof});   // back into the match
      send(hi);
      clearInterval(pingT); pingT = setInterval(() => send('ping'), 25000);
      for (const f of ups.splice(0)) f(true);
      log('connected');
    };
    s.onmessage = e => { if (ws === s && e.data !== 'pong') { let m; try { m = JSON.parse(e.data); } catch (err) { return; } on(m); } };
    s.onclose = () => {
      if (ws !== s) return;
      ws = null; up = false; clearInterval(pingT);
      for (const f of ups.splice(0)) f(false);
      if (lists) { lists = null; tellSoc(); }
      if (search) search.lost();
      if (room && !room.over) room.drop();
      log('closed');
      retry(room && !room.over ? 300 : 0);
    };
    s.onerror = () => {};
  }
  function retry(ms) {
    clearTimeout(retryT);
    if (!wantUp || !CF().url || document.hidden) return;
    retryT = setTimeout(connect, ms != null && ms > 0 ? ms : Math.min(30000, 1000 * 2 ** Math.min(5, tries++)));
  }
  function whenUp(ms) {               // resolves once connected (or rejects after ms)
    connect();
    if (up) return Promise.resolve();
    return new Promise((res, rej) => { const t = setTimeout(() => { const i = ups.indexOf(f); if (i >= 0) ups.splice(i, 1); rej(new Error('offline')); }, ms); const f = ok => { clearTimeout(t); ok ? res() : rej(new Error('offline')); }; ups.push(f); });
  }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && wantUp) connect(); });

  function on(m) {
    if (m.t === 'you' || m.t === 'soc' || m.t === 'asked' || m.t === 'unasked' || m.t === 'reply' || (m.t === 'err' && m.to)) return social(m);
    if (m.t === 'stat') { stat = {online: m.online | 0, searching: m.searching | 0, playing: m.playing | 0}; for (const f of statL) { try { f(stat); } catch (err) {} } return; }
    if (m.t === 'p' || m.t === 'away' || m.t === 'back') { if (room) room.hear(m); return; }
    if (m.t === 'gone') { if (room && (!m.mid || m.mid === room.mid)) room.gone(m.why); return; }
    if (m.t === 'match') {
      if (m.resumed) { if (room && room.mid === m.mid) room.resumed(); return; }
      if (m.duel) {                   // a challenge from the Social tab was accepted: a friendly duel (never mistaken for a ranked match)
        if (search || room || !duelF) { send({t: 'bye'}); return; }
        room = matchRoom(m, profileOf({rp: window.LFProgress ? LFProgress.pro.rp : 0}));
        if (duelF(room, {name: (m.foe && m.foe.name) || 'Researcher', icon: m.foe && m.foe.icon}) === false) room.close();
        return;
      }
      if (search) return search.match(m);
      send({t: 'bye'});               // found just after you stopped looking: the other phone is told at once
      return;
    }
    if (search) {
      if (m.t === 'queued') search.queued();
      else if (m.t === 'cancelled') search.cancelled();
      else if (m.t === 'err') search.failed(m);
    }
  }

  // ---------- a live match: the same calls as the link duel's room (presence, peers, onPeers, onConnection, close) ----------
  function matchRoom(m, prof) {
    const mine = {}, L = [], CN = [], GN = [];
    let other = null, snap = [], pend = false, timer = 0, last = 0;
    const R = {mid: m.mid, me: m.me, peer: m.peer, prof, over: false, away: false};
    const build = () => { snap = Object.freeze([Object.freeze({peer: R.me, by: null, isMe: true, sameTab: true, kind: 'viewer', guest: false, presence: Object.freeze(Object.assign({}, mine)), updatedAt: Date.now()})].concat(other ? [other] : [])); };
    const tell = () => { if (pend) return; pend = true; requestAnimationFrame(() => { pend = false; for (const f of L) { try { f({peers: snap}); } catch (err) { console.error(err); } } }); };
    const flush = () => { last = performance.now(); timer = 0; if (!R.over) send({t: 'p', p: mine}); };
    const conn = c => { for (const f of CN) { try { f(c); } catch (err) {} } };
    R.hear = x => {
      if (R.over) return;
      if (x.t === 'p') {
        if (!x.p || typeof x.p !== 'object' || Array.isArray(x.p)) return;
        other = Object.freeze({peer: R.peer, by: null, isMe: false, sameTab: false, kind: 'viewer', guest: false, presence: Object.freeze(x.p), updatedAt: Date.now()});
        build(); tell();
      } else if (x.t === 'away') R.away = true;
      else if (x.t === 'back') { R.away = false; flush(); }
    };
    R.drop = () => conn(false);       // our own connection dropped: reconnecting (the server keeps the match 15 s)
    R.resumed = () => { conn(true); flush(); };
    R.gone = why => { if (R.over) return; R.over = true; clearTimeout(timer); if (room === R) room = null; for (const f of GN) { try { f(why || 'left'); } catch (err) { console.error(err); } } };
    Object.assign(R, {
      presence(patch) {
        for (const [k, v] of Object.entries(patch)) { if (v === null) delete mine[k]; else mine[k] = v; }
        build(); tell();
        if (!timer && !R.over) timer = setTimeout(flush, Math.max(0, 33 - (performance.now() - last)));
        return Promise.resolve();
      },
      peers: () => snap,
      onPeers(f) { L.push(f); tell(); return () => {}; },
      onConnection(f) { CN.push(f); setTimeout(() => f(up), 0); return () => {}; },
      onGone(f) { GN.push(f); },
      close() {                       // the match is over for this phone: the server tells the other one
        if (R.over) return;
        R.over = true; clearTimeout(timer); send({t: 'bye'});
        if (room === R) room = null;
      }
    });
    build();
    return R;
  }

  // ---------- the matchmaking service (js/core/matchmaking.js): a real player if one is searching, else a bot ----------
  const DECK = ['crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery'];
  function profileOf(req) {
    const H = window.LFUI && LFUI.H, p = window.LFProgress && LFProgress.pro, ob = H && H.ob;
    const deck = {}; for (const k of DECK) deck[k] = !!(ob && ob.own && ob.own[k]);
    return {name: (H && H.name) || 'Researcher', icon: p ? p.icon : '', rp: req.rp | 0, lab: window.LFLabs ? LFLabs.of(req.rp).n : 1, levels: Object.assign({}, req.levels || {}), deck,
      cele: p ? p.cele : '',        // what your robot does if you win
      skin: p ? p.skin : '',        // and its colour
      card: p && p.look ? p.look.card : '', entrance: p && p.look ? p.look.entrance : '',   // its Title Card and entrance (js/present.js; '': the default)
      vic: window.LFCine ? LFCine.roll() || '' : ''};   // the victory cinematic your win would play (js/cine.js), so they see the same one
  }
  function celeOf(f) {                // their celebration if they win: the one they chose, or (an older app, or one this app doesn't have) one that always goes with their name
    const C = LF_CONFIG.celebrations || [{id: 'flex'}];
    if (C.some(c => c.id === f.cele)) return f.cele;
    let h = 7;
    for (const ch of String(f.name || '')) h = (h * 31 + ch.charCodeAt(0)) | 0;
    return C[Math.abs(h) % C.length].id;
  }
  // their robot's colour: the one they wear (an older app, or a colour this app doesn't have: the robot's own white)
  const skinOf = f => (LF_CONFIG.skins || []).some(s => s.id === f.skin) ? f.skin : 'classic';
  function opponentOf(m, prof) {
    const f = m.foe || {}, lv = {};
    for (const k of ['spear', 'wall'].concat(DECK)) lv[k] = Math.max(1, (f.levels && f.levels[k]) | 0 || 1);
    room = matchRoom(m, prof);
    return {id: 'h' + m.mid, name: f.name || 'Researcher', icon: f.icon || 'Na', rp: f.rp | 0, lab: f.lab || 1, personality: null, tier: null, skill: null,
      deck: Object.assign({}, f.deck), levels: lv, ai: false, live: {room, mid: m.mid, me: m.me, peer: m.peer}, cele: celeOf(f), skin: skinOf(f),
      card: f.card || '', entrance: f.entrance || '', vic: f.vic || ''};   // (unknown or missing: js/present.js's defaults; vic: js/cine.js picks by name)
  }
  const linkBusy = () => { try { const n = window.LF && LF.net; return !!(n && n.room); } catch (err) { return false; } };
  const OnlineService = {
    kind: 'online',
    find(req) {
      const cf = CF(), Bot = LFMatchmaking.BotService;
      if (!cf.url || linkBusy() || room) return Bot.find(req);   // offline play, or already in a link duel's room
      const t0 = performance.now(), prof = profileOf(req);
      let over = false, res0, rej0, waitT = 0, cancelT = 0, botT = 0, sent = false;
      const promise = new Promise((res, rej) => { res0 = res; rej0 = rej; });
      const stop = () => { clearTimeout(waitT); clearTimeout(cancelT); if (search === S) search = null; };
      const toBot = why => {          // nobody to play: a bot, after the usual short search
        if (over) return; over = true; stop();
        log('bot:', why);
        const [a, b] = LF_CONFIG.matchmaking.wait, ms = Math.max(0, 1000 * (a + Math.random() * (b - a)) - (performance.now() - t0));
        botT = setTimeout(() => { botT = 0; res0(LFMatchmaking.makeOpponent(req)); }, ms);
      };
      const S = search = {
        queued() {},
        match(m) { if (over) { send({t: 'bye'}); return; } over = true; stop(); log('matched', m.mid, m.me); res0(opponentOf(m, prof)); },
        cancelled() { toBot('nobody came'); },
        failed(m) { if (m.e === 'proto') { try { LFUI.H.toast('Update the game to play people online'); } catch (err) {} } toBot('refused: ' + m.e); },
        lost() { toBot('connection lost'); }
      };
      whenUp(1000 * (cf.connect || 2.5)).then(() => {
        if (over) return;
        sent = send({t: 'find', prof});
        if (!sent) return toBot('could not send');
        const others = Math.max(0, stat.online - 1);   // someone else has the game open: worth waiting for them
        waitT = setTimeout(() => {
          if (over) return;
          send({t: 'cancel'});        // answered 'cancelled', or 'match' if someone turned up just in time
          cancelT = setTimeout(() => toBot('no answer'), 2500);
        }, 1000 * (others > 0 ? cf.wait || 8 : cf.alone || 2));
      }, () => toBot('offline'));
      return {
        promise,
        cancel() {                    // before anyone is found: nothing is lost
          if (over && !botT) return false;   // already found
          if (botT) { clearTimeout(botT); botT = 0; }
          else { over = true; stop(); if (sent) send({t: 'cancel'}); }
          rej0(Object.assign(new Error('cancelled'), {cancelled: true}));
          return true;
        }
      };
    }
  };

  // ---------- the Social tab: your code, the players near you and your friends online, and challenges ----------
  const ABC = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  function makeCode() {               // the server makes the same code from the same id (server/src/index.js, friendCode)
    try { const c = localStorage.getItem('lf.friend.code'); if (c && c.slice(8) === clientId().slice(0, 6)) code = c.slice(0, 8); } catch (err) {}
    if (code || !(window.crypto && crypto.subtle)) return;
    crypto.subtle.digest('SHA-256', new TextEncoder().encode('lf-friend:' + clientId())).then(d => {
      if (code) return;
      code = Array.from(new Uint8Array(d).slice(0, 8), b => ABC[b % 32]).join('');
      keepCode(); tellSoc();
    }, () => {});
  }
  const keepCode = () => { try { localStorage.setItem('lf.friend.code', code + clientId().slice(0, 6)); } catch (err) {} };
  const tellSoc = () => { for (const f of socL) { try { f(lists); } catch (err) { console.error(err); } } };
  const tellAsk = m => { for (const f of askL) { try { f(m); } catch (err) { console.error(err); } } };
  function social(m) {
    if (m.t === 'you') {              // this server knows the Social tab: say who we are
      if (/^[2-9A-HJ-NP-Z]{8}$/.test(m.code) && m.code !== code) { code = m.code; keepCode(); }
      if (!lists) lists = {near: [], friends: [], fans: []};
      sendMe(); tellSoc(); return;
    }
    if (m.t === 'soc') { lists = {near: arr(m.near), friends: arr(m.friends), fans: arr(m.fans)}; tellSoc(); return; }
    tellAsk(m);                       // asked, unasked, reply, err
  }
  const arr = v => Array.isArray(v) ? v.filter(c => c && typeof c === 'object' && /^[2-9A-HJ-NP-Z]{8}$/.test(c.code)) : [];
  function sendMe() {                 // only what changed, and only once the server has told us our code
    if (!me || !up || !lists) return;
    const j = JSON.stringify(me);
    if (j !== meSent && send(Object.assign({t: 'me'}, me))) meSent = j;
  }
  const Social = {
    get code() { return code; },
    get lists() { return lists; },    // null: not connected (or the server is older than the Social tab)
    setMe(o) { me = o; sendMe(); },
    ask: to => send({t: 'ask', to}),
    unask: () => send({t: 'unask'}),
    reply: (to, yes) => send({t: 'reply', to, yes: !!yes}),
    onLists(f) { socL.push(f); },
    onAsk(f) { askL.push(f); },
    onDuel(f) { duelF = f; }          // f(room, foe): start the duel (false: can't now)
  };

  function start() {                  // called once the page is ready: online play if the config names a server
    makeCode();
    if (!CF().url) return;
    LFMatchmaking.use(OnlineService);
    connect();
  }
  return {
    start, connect, PROTO, OnlineService, profileOf, social: Social,
    get stat() { return stat; }, get up() { return up; }, get room() { return room; }, get id() { return clientId(); },
    onStat(f) { statL.push(f); return () => { const i = statL.indexOf(f); if (i >= 0) statL.splice(i, 1); }; }
  };
})();
