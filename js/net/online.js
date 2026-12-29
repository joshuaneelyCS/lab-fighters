// Playing people online. FIGHT asks the matchmaking server (server/src/index.js) for another player who is searching
// right now: the ranked match is then played live against them. Nobody in a few seconds (a little longer when others are
// online, they may be about to tap FIGHT too)? Then a bot steps in by itself, so FIGHT always ends in a match, and nothing on
// screen says which it is (the owner, 2026-12-16). The search lives through a dropped connection, and stands aside while the
// app is put away.
// The game keeps one WebSocket open to the server while it's on screen: it tells the menus how many players are
// online, carries the search, and then carries the match (each phone's presence, relayed by the server to the other).
// The match itself is the link duel's (index.html, "live duels"): the phone that searched first hosts and runs it.
// The same socket carries the Social tab (js/ui/social.js): your friend code, the players near you, your friends who
// are online, and challenges between them, which the server turns into a friendly duel played the same way.
// LF_CONFIG.online: {url, duels, wait, alone}. No url, or duels off: FIGHT only ever finds bots. With duels off this phone also tells the
// others it is busy, so nobody (an older copy of the game, say) can challenge it.
window.LFOnline = (() => {
  const PROTO = 4;                   // bump when an older copy of the game can no longer duel a newer one (4: the eight classes' constructs, their levels and rules)
  const CF = () => {                 // the config, and for testing a server of your own: localStorage 'lf.online.url'
    if (window.LF_LAB) return {url: null};   // (inside the Balance Lab: never online)
    const c = Object.assign({}, window.LF_CONFIG && LF_CONFIG.online);
    if (location.protocol === 'file:') c.url = null;   // the headless tests open the page as a file: never the real server unless they ask
    try { const u = localStorage.getItem('lf.online.url'); if (u) { c.url = u === 'off' ? null : u; if (u !== 'off') c.duels = true; } } catch (err) {}   // (a server of your own: duels too)
    return c;
  };
  const log = (...a) => { if (CF().debug) console.log('[online]', ...a); };
  let ws = null, up = false, tries = 0, retryT = 0, pingT = 0, openT = 0, deadT = 0, heard = 0, wantUp = false, cid = '';
  let stat = {online: 0, searching: 0, playing: 0}, statL = [], search = null, room = null;
  let code = '', lists = null, me = null, meSent = '', socL = [], askL = [], duelF = null;   // the Social tab's part
  let giver = false, giftL = [], gaveL = [];                                                  // gifts (js/core/gifts.js): may this phone send them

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
    clearTimeout(openT); openT = setTimeout(() => { if (ws === s && !up) giveUp(s); }, 8000);   // (a network that never answers)
    s.onopen = () => {
      if (ws !== s) return;
      up = true; tries = 0; meSent = ''; heard = performance.now();
      const hi = {t: 'hi', cid: clientId(), proto: PROTO, tk: 1};
      if (room && !room.over) Object.assign(hi, {mid: room.mid, side: room.me, prof: room.prof});   // back into the match
      send(hi);
      clearInterval(pingT); pingT = setInterval(beat, 25000);
      if (search) search.up();
      log('connected');
    };
    s.onmessage = e => { if (ws === s) heard = performance.now(); if (ws === s && e.data !== 'pong') { let m; try { m = JSON.parse(e.data); } catch (err) { return; } on(m); } };
    s.onclose = () => {
      if (ws !== s) return;
      ws = null; up = false; clearInterval(pingT); clearTimeout(openT); clearTimeout(deadT);
      if (lists) { lists = null; tellSoc(); }
      if (search) search.lost();
      if (room && !room.over) room.drop();
      log('closed');
      retry(room && !room.over ? 300 : search ? 1500 : 0);
    };
    s.onerror = () => {};
  }
  function retry(ms) {
    clearTimeout(retryT);
    if (!wantUp || !CF().url || document.hidden) return;
    retryT = setTimeout(connect, ms != null && ms > 0 ? ms : Math.min(30000, 1000 * 2 ** Math.min(5, tries++)));
  }
  // a connection can be dead without saying so (the phone slept, or changed networks): it is asked now and then, and as the
  // app comes back, and given up for a new one when nothing answers
  function giveUp(s) { log('no answer'); s.onclose(); try { s.close(); } catch (err) {} }
  function beat() {
    const s = ws, at = performance.now(); if (!s || !send('ping')) return;
    clearTimeout(deadT);
    deadT = setTimeout(() => { if (ws !== s || heard >= at) return; if (performance.now() - at > 9000) return beat(); giveUp(s); }, 6000);   // (the timer itself ran late: the phone was asleep, so ask again)
  }
  document.addEventListener('visibilitychange', () => {
    if (!document.hidden && wantUp) { if (up) { beat(); meSent = ''; sendMe(); } else connect(); }   // (back: said again, so you show on others' Social tab at once)
    if (search) search.seen(!document.hidden);
  });

  function on(m) {
    if (m.t === 'gift') { for (const f of giftL) { try { f(m); } catch (err) { console.error(err); } } return; }   // a gift for you
    if (m.t === 'gave' || (m.t === 'err' && m.e === 'gift')) { for (const f of gaveL) { try { f(m); } catch (err) { console.error(err); } } return; }   // yours, sent (or not)
    if (m.t === 'you' || m.t === 'soc' || m.t === 'asked' || m.t === 'unasked' || m.t === 'reply' || (m.t === 'err' && m.to)) return social(m);
    if (m.t === 'stat') { stat = {online: m.online | 0, searching: m.searching | 0, playing: m.playing | 0}; for (const f of statL) { try { f(stat); } catch (err) {} } return; }
    if (m.t === 'p' || m.t === 'away' || m.t === 'back') { if (room) room.hear(m); return; }
    if (m.t === 'gone') { if (room && (!m.mid || m.mid === room.mid)) room.gone(m.why, m.end); return; }
    if (m.t === 'match') {
      if (m.resumed) { if (room && room.mid === m.mid) room.resumed(); return; }
      if (m.duel) {                   // a challenge from the Social tab was accepted: a friendly duel (never mistaken for a ranked match)
        if (room && room.idle) { const r = room; room = null; r.over = true; }   // (a finished match, kept for someone who never came back)
        if (search || room || !duelF) { send({t: 'bye'}); return; }
        room = matchRoom(m, profileOf({rp: window.LFProgress ? LFProgress.pro.rp : 0}));
        if (duelF(room, {name: (m.foe && m.foe.name) || 'Researcher', icon: m.foe && m.foe.icon, skin: m.foe && m.foe.skin}) === false) room.close();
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
    let other = null, snap = [], pend = false, timer = 0, last = 0, linger = 0;
    const R = {mid: m.mid, me: m.me, peer: m.peer, prof, over: false, away: false};
    const build = () => { snap = Object.freeze([Object.freeze({peer: R.me, by: null, isMe: true, sameTab: true, kind: 'viewer', guest: false, presence: Object.freeze(Object.assign({}, mine)), updatedAt: Date.now()})].concat(other ? [other] : [])); };
    const tell = () => { if (pend) return; pend = true; requestAnimationFrame(() => { pend = false; for (const f of L) { try { f({peers: snap}); } catch (err) { console.error(err); } } }); };
    // Each word is the whole of it, so on a slow line (still sending the one before) the next one waits and goes out as it is by then:
    // queued up behind each other, they would reach the other phone later and later
    const flush = () => {
      timer = 0; if (R.over) return;
      if (ws && ws.bufferedAmount > 4096) { timer = setTimeout(flush, 33); return; }
      last = performance.now(); send({t: 'p', p: mine});
    };
    const conn = c => { for (const f of CN) { try { f(c); } catch (err) {} } };
    R.hear = x => {
      if (R.over) return;
      if (x.t === 'p') {
        if (!x.p || typeof x.p !== 'object' || Array.isArray(x.p)) return;
        other = Object.freeze({peer: R.peer, by: null, isMe: false, sameTab: false, kind: 'viewer', guest: false, presence: Object.freeze(x.p), updatedAt: Date.now()});
        R.away = false; build(); tell();
      } else if (x.t === 'away') { R.away = true; tell(); }
      else if (x.t === 'back') { R.away = false; flush(); if (linger) clearTimeout(linger), linger = setTimeout(R.close, 2500); }   // (a match that is over here: they have seen how it ended by then)
    };
    // what it says now, sent at once (put away, the page may not run another moment)
    R.now = () => { clearTimeout(timer); timer = 0; if (R.over) return; last = performance.now(); send({t: 'p', p: mine}); };
    R.drop = () => conn(false);       // our own connection dropped: reconnecting (the server keeps the match for LF_CONFIG.resume.grace)
    R.resumed = () => { R.back = true; R.away = false; conn(true); flush(); };   // (back: the server has it again, after a drop or a lost page)
    R.gone = (why, end) => { if (R.over) return; R.over = true; clearTimeout(timer); if (room === R) room = null; for (const f of GN) { try { f(why || 'left', end); } catch (err) { console.error(err); } } };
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
      // the match is over here, but the other phone is away: the room is kept for ms, nobody listening to it any more, so a player who
      // comes back finds how it ended in this phone's last word. The next search, or a duel, closes it
      linger(ms) { if (R.over) return; L.length = CN.length = GN.length = 0; R.idle = true; clearTimeout(linger); linger = setTimeout(R.close, ms); },
      close() {                       // the match is over for this phone: the server tells the other one
        if (R.over) return;
        R.over = true; clearTimeout(timer); clearTimeout(linger); send({t: 'bye', end: R.end || 'left'});   // (end: how it ended here, set by index.html's endDuel; the server keeps it for a player who is away)
        if (room === R) room = null;
      }
    });
    build();
    return R;
  }

  // ---------- the matchmaking service (js/core/matchmaking.js): a real player if one is searching, else a bot ----------
  const DECK = ['crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog', 'well', 'fungus', 'tree', 'puffs', 'slime', 'crayon', 'springtail', 'duplicator', 'elytra', 'bunny', 'octo', 'disco', 'rift'];
  function profileOf(req) {
    const H = window.LFUI && LFUI.H, p = window.LFProgress && LFProgress.pro, ob = H && H.ob;
    const mine = (req.mine || []).filter(Boolean);
    const deck = {}; for (const k of DECK) deck[k] = !!(ob && ob.own && ob.own[k]);
    const hand = (ob && ob.deck || []).filter(Boolean), levels = {}; for (const k of hand) levels[k] = (ob.lvl && ob.lvl[k]) || 1;   // the constructs in your slots, and their levels
    return {name: (H && H.name) || 'Researcher', icon: p ? LFTester.mark(p.icon) : '', rp: req.rp | 0, lab: window.LFLabs ? LFLabs.of(req.rp).n : 1, level: req.level | 0 || (p ? LFProgress.level().level : 1), lv: mine.length ? Math.round(mine.reduce((t, v) => t + v, 0) / mine.length) : 0,   // (whom the server may pair you with: server/src/index.js, alike)
      levels, deck, hand, spec: (ob && ob.spec) || '',   // (spec: the class you specialize in)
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
    const f = m.foe || {}, lv = {}, hand = (Array.isArray(f.hand) ? f.hand : []).filter(k => LFClass.basic(k) || DECK.includes(k)).slice(0, 8);
    for (const k of ['spear', 'wall'].concat(DECK, hand)) lv[k] = LFRarity.fit(k, f.levels && f.levels[k]);
    room = matchRoom(m, prof);
    return {id: 'h' + m.mid, name: f.name || 'Researcher', icon: f.icon || 'Na', rp: f.rp | 0, lab: f.lab || 1, personality: null, tier: null, skill: null,
      deck: Object.assign({}, f.deck), hand, spec: LFClass.cls(f.spec) ? f.spec : null, levels: lv, level: f.level > 0 ? f.level | 0 : undefined, ai: false, live: {room, mid: m.mid, me: m.me, peer: m.peer}, cele: celeOf(f), skin: skinOf(f),
      card: f.card || '', entrance: f.entrance || '', vic: f.vic || ''};   // (unknown or missing: js/present.js's defaults; vic: js/cine.js picks by name)
  }
  const linkBusy = () => { try { const n = window.LF && LF.net; return !!(n && n.room && n.mode !== 'online' && n.mode !== 'friend'); } catch (err) { return false; } };
  const OnlineService = {
    kind: 'online',
    // {promise, cancel()}. promise: the opponent, a real player, or a bot once the wait is over (a player found at the last
    // moment still comes first). cancel(): before that, and nothing is lost.
    find(req) {
      const cf = CF(), Bot = LFMatchmaking.BotService;
      if (!cf.url || cf.duels === false || linkBusy()) return Bot.find(req);   // offline play, duels off, or already in a link duel's room
      if (room) room.close();         // (FIGHT is on Home: what is left is the match just finished, its last moment)
      const prof = profileOf(req), secs = r => Array.isArray(r) ? r[0] + Math.random() * (r[1] - r[0]) : r;
      const wait = secs(cf.wait || [7, 10]), alone = secs(cf.alone || [4, 6]);   // how long before a bot: with other players online, and with nobody (or no connection)
      let t0 = performance.now(), over = false, res0, rej0, queued = false, old = false, sent = false, away = document.hidden, bot = false, ackT = 0, botT = 0, againT = 0;
      const promise = new Promise((res, rej) => { res0 = res; rej0 = rej; });
      const tick = setInterval(() => {
        if (!over && !away && !bot && (performance.now() - t0) / 1000 >= (up && !old && stat.online > 1 ? wait : alone)) swap();
      }, 200);
      const stop = () => { clearInterval(tick); clearTimeout(ackT); clearTimeout(botT); clearTimeout(againT); if (search === S) search = null; };
      const look = () => {            // ask the server for an opponent (again, after a lost connection or a moment away)
        if (over || away || bot || old) return;
        if (!up) return connect();
        const s = ws;
        queued = false; sent = send({t: 'find', prof});
        clearTimeout(ackT); ackT = setTimeout(() => { if (!over && sent && ws === s && !queued) giveUp(s); }, 5000);   // not a word: a dead connection
      };
      const toBot = why => { if (over) return; over = true; stop(); log('bot:', why); res0(LFMatchmaking.makeOpponent(req)); };
      const swap = () => {            // time for a bot: off the server's list first, which answers 'cancelled', or 'match' if someone turned up just in time
        bot = true;
        if (!up || !sent) return toBot('nobody found');
        send({t: 'cancel'}); botT = setTimeout(() => toBot('nobody found, no answer'), 1500);
      };
      const S = search = {
        up() { look(); },
        queued() { clearTimeout(ackT); queued = true; log('searching'); },
        match(m) {
          if (over || away) { sent = false; send({t: 'bye'}); return; }   // (found just as the app was put away: not now)
          over = true; stop(); log('matched', m.mid, m.me); res0(opponentOf(m, prof));
        },
        cancelled() { if (bot) toBot('nobody found'); },
        failed(m) {
          clearTimeout(ackT); sent = false;
          if (bot) return toBot('refused');
          if (m.e === 'proto') { old = true; return; }   // this copy of the game is too old to duel the others: a bot it is
          clearTimeout(againT); againT = setTimeout(look, 2000);
        },
        lost() { clearTimeout(ackT); sent = false; if (bot) toBot('connection lost'); },   // (it reconnects by itself, and up() looks again)
        seen(on) {                    // the app put away: nobody should be matched with a phone that isn't there. Back: on with it
          if (over || away === !on) return;
          away = !on;
          if (away) { if (sent) send({t: 'cancel'}); sent = false; } else { t0 = performance.now(); look(); }   // (and the wait starts over)
        }
      };
      look();
      return {
        promise,
        cancel() {                    // before anyone is found: nothing is lost
          if (over) return false;
          over = true; stop(); if (sent) send({t: 'cancel'});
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
  const free = () => { if (room && room.idle) room.close(); };   // out of a finished match's room, which was only kept for someone still away
  const keepCode = () => { try { localStorage.setItem('lf.friend.code', code + clientId().slice(0, 6)); } catch (err) {} };
  const tellSoc = () => { for (const f of socL) { try { f(lists); } catch (err) { console.error(err); } } };
  const tellAsk = m => { for (const f of askL) { try { f(m); } catch (err) { console.error(err); } } };
  function social(m) {
    if (m.t === 'you') {              // this server knows the Social tab: say who we are
      if (/^[2-9A-HJ-NP-Z]{8}$/.test(m.code) && m.code !== code) { code = m.code; keepCode(); }
      giver = m.gift === true;
      if (giver && window.LFProgress && LFProgress.maker) LFProgress.maker();   // the game's maker's phone: their own robot suit (js/progress.js)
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
    setMe(o) { me = CF().duels === false ? Object.assign({}, o, {busy: true}) : o; sendMe(); },
    ask: to => { free(); return send({t: 'ask', to}); },
    unask: () => send({t: 'unask'}),
    reply: (to, yes) => { free(); return send({t: 'reply', to, yes: !!yes}); },
    onLists(f) { socL.push(f); },
    onAsk(f) { askL.push(f); },
    onDuel(f) { duelF = f; },         // f(room, foe): start the duel (false: can't now)
    // gifts: whether this phone may send them (the server says so), sending one, and those that come
    get giver() { return giver && up; },
    give: (to, g) => send({t: 'gift', to, g}),
    took: id => send({t: 'took', id}),
    onGift(f) { giftL.push(f); },     // f({id, from: {name, skin}, g})
    onGave(f) { gaveL.push(f); }      // f({t: 'gave', to, id}) or f({t: 'err', e: 'gift', to})
  };

  function start() {                  // called once the page is ready: online play if the config names a server
    makeCode();
    if (!CF().url) return;
    LFMatchmaking.use(OnlineService);
    connect();
  }
  // back into a live match after the page was lost (a crash, the app closed: index.html, "back into a match"): its room as it
  // was, before the connection says hello, so the hello asks the server for it ('hi' with mid and side). The server answers
  // 'match' with resumed (room.resumed: the room's onConnection says true), or 'gone' with why 'ended' when it's over without us.
  function rejoin(o) {
    if (!CF().url || room || !o || typeof o.mid !== 'string' || !/^[ab]$/.test(o.me) || !/^[ab]$/.test(o.peer)) return null;
    room = matchRoom({mid: o.mid, me: o.me, peer: o.peer}, o.prof || null);
    if (ws && up) { send({t: 'hi', cid: clientId(), proto: PROTO, tk: 1, mid: room.mid, side: room.me, prof: room.prof}); }   // (already connected: asked now)
    else connect();
    return room;
  }
  return {
    start, connect, rejoin, PROTO, OnlineService, profileOf, social: Social,
    get duels() { return CF().duels !== false; },
    get url() { return CF().url || null; },   // the server's address (js/net/account.js asks the same one)
    // is the server there? probe() asks it, and heard is when it last said anything at all (performance.now())
    probe: () => send('ping'), get heard() { return heard; },
    get stat() { return stat; }, get up() { return up; }, get room() { return room; }, get id() { return clientId(); },
    onStat(f) { statL.push(f); return () => { const i = statL.indexOf(f); if (i >= 0) statL.splice(i, 1); }; }
  };
})();
