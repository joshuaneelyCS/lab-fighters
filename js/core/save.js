// Save data: one document in localStorage that holds everything, written in one go so nothing is ever half-saved.
//   sv   the document's version (1: the game before progression; 2: with the progression record) — see migrate()
//   rec, muted, name, ob   the game's own parts (session record, sound, your name, the training run and your cards and elements)
//   pro  the progression record (below), kept here and only changed through the progression modules
// Nothing in here touches the screen. js/net/account.js keeps a copy of the same document (doc) in the player's account, and puts
// the account's in its place (replace) when the game comes to another phone.
window.LFSave = (() => {
  const C = () => LF_CONFIG.save;
  const int = (v, lo = 0, hi = 1e9) => Math.max(lo, Math.min(hi, Math.floor(+v || 0)));
  const str = (v, n = 40) => typeof v === 'string' ? v.slice(0, n) : '';
  const rid = n => Array.from({length: n}, () => '0123456789abcdefghijklmnopqrstuvwxyz'[Math.random() * 36 | 0]).join('');
  let pro = null, gameParts = null, raw = {}, migrated = false, okStore = true, held = false;
  const subs = new Set();

  function fresh() {
    return {
      v: 1, id: 'p' + rid(11), icon: 'Na', created: Date.now(),
      tutorial: false, tutorialPaid: false,     // training finished; its 100 coins paid out
      rp: 0, best: 0, labMax: 1, coins: 0,       // labMax: the highest lab reached (its minimum is your floor)
      bucks: 0,                                  // Platinum Credits, the premium currency (coins are credits)
      xp: 0,                                     // experience from upgrading cards: your level and health (js/core/level.js)
      claimed: {},                               // milestone id -> {t, ...what it gave}
      promoted: {},                              // lab n -> when its promotion reward was paid
      promo: [],                                 // labs reached whose celebration hasn't been shown yet
      won: [],                                   // constructs won on the way through a clearance and not shown yet
      cases: [], nextCase: 1, opened: [],        // unopened specimen cases; the last few opened (what they held)
      stats: {matches: 0, wins: 0, losses: 0, draws: 0, streak: 0, bestStreak: 0},
      history: [],                               // recent ranked matches, newest first
      settled: [], last: null,                   // match ids already paid out (never twice), and the last settlement for the results screen
      live: null,                                // the ranked match being played (a page closed mid-match settles it later)
      recent: [],                                // opponents' names met lately
      deck: [], bought: 0,
      iap: [],                                   // App Store purchases already handed out (their transaction ids), so none is paid twice
      buys: [],                                  // and what each of them was, [transaction, pack]: if a player keeps another copy of their game, these go into it
      gifts: [],                                 // gifts from the owner already in this save (their ids: js/core/gifts.js), so none comes twice
      tester: 0, testers: {},                    // your Founding Tester number (0: none); on the owner's phone, whose is which (js/core/tester.js)
      welcome: false,                            // the training-complete celebration is still to be shown
      friends: [], unfriended: [],               // the Social tab (js/core/friends.js): your friends; codes you removed
      looks: window.LFLooks ? LFLooks.blank() : null,  // the looks won out of cases, and what is still New! in Customize (js/core/looks.js)
      cele: 'flex',                              // what your robot does when you win (LF_CONFIG.celebrations)
      skin: 'classic',                           // your robot's colour (LF_CONFIG.skins)
      look: {card: '', entrance: '', title: '', wins: []},  // the versus and results screens (js/present.js): your Title Card, entrance and title ('': the default); wins: the victory cinematics you wear (js/cine.js)
      skins: [],                                 // colours unlocked some other way than by reaching their lab
      songs: [],                                 // match songs won (LF_CONFIG.songs that aren't everyone's)
      song: '',                                  // the one that plays when you're on Aux ('': any of yours)
      pass: window.LFPass ? LFPass.fresh() : null,  // the Bad Pass: the Chemical X in it, whether its Bad lane is yours, what you claimed (js/core/pass.js)
      daily: window.LFDaily ? LFDaily.fresh() : null,  // the daily gift: how many you've opened, and the day of the last (js/core/daily.js)
      goals: window.LFGoals ? LFGoals.fresh() : null,  // the daily goals: today's three, and how far you are (js/core/goals.js)
      deals: window.LFDeals ? LFDeals.fresh() : null,  // the Market's daily deals: today's, and which you've had (js/core/deals.js)
      racks: window.LFRacks ? LFRacks.fresh() : null,  // what the Shop's keepers have on the shelf today (js/core/racks.js)
      cosmetics: {v: 2, own: {}}                 // lab items you own beyond the starter ones (js/core/cosmetics.js)
    };
  }
  function clean(o) {                  // only known fields and sane values, so a damaged save can't hand out extras
    const n = fresh();
    if (!o || typeof o !== 'object') return n;
    if (window.LFSlots) o = LFSlots.record(o);   // (a construct that took another's place)
    if (/^p[a-z0-9]{6,20}$/.test(o.id)) n.id = o.id;
    if (LF_CONFIG.icons.some(i => i.id === o.icon)) n.icon = o.icon;
    n.created = int(o.created) || n.created;
    n.tutorial = !!o.tutorial; n.tutorialPaid = !!o.tutorialPaid;
    n.rp = int(o.rp, 0, 99999); n.best = Math.max(n.rp, int(o.best, 0, 99999));
    n.labMax = int(o.labMax, 1, LF_CONFIG.labs.length) || 1;   // (one its Chemical X has passed since is granted as the game starts, with its reward: LFRanked.catchUp)
    n.coins = int(o.coins, 0, 9999999);
    n.bucks = int(o.bucks, 0, 9999999);
    n.xp = int(o.xp, 0, 9999999);
    if (o.claimed && typeof o.claimed === 'object') for (const k in o.claimed) if (/^[a-z0-9:]{2,24}$/.test(k)) n.claimed[k] = o.claimed[k] && typeof o.claimed[k] === 'object' ? o.claimed[k] : {t: 0};
    if (o.promoted && typeof o.promoted === 'object') for (const k in o.promoted) if (/^\d{1,2}$/.test(k)) n.promoted[k] = int(o.promoted[k]) || 1;
    n.promo = Array.isArray(o.promo) ? o.promo.map(x => int(x, 2, LF_CONFIG.labs.length)).filter((x, i, a) => a.indexOf(x) === i && x <= n.labMax).slice(0, 5) : [];
    n.won = Array.isArray(o.won) ? o.won.filter((k, i, a) => typeof k === 'string' && LFLabs.withCard(k) && a.indexOf(k) === i).slice(0, 5) : [];
    n.cases = Array.isArray(o.cases) ? o.cases.filter(c => c && LF_CONFIG.cases[c.tier] && /^c\d{1,7}$/.test(c.id)).map(c => ({id: c.id, tier: c.tier, src: str(c.src, 24), t: int(c.t)})).slice(0, 300) : [];
    n.nextCase = Math.max(int(o.nextCase, 1), 1 + Math.max(0, ...n.cases.map(c => +c.id.slice(1))));
    n.opened = Array.isArray(o.opened) ? o.opened.filter(x => x && typeof x === 'object').slice(0, 20) : [];
    const s = o.stats || {};
    for (const k in n.stats) n.stats[k] = int(s[k], 0, 1e7);
    n.stats.matches = Math.max(n.stats.matches, n.stats.wins + n.stats.losses + n.stats.draws);
    n.stats.bestStreak = Math.max(n.stats.bestStreak, n.stats.streak);
    n.history = Array.isArray(o.history) ? o.history.filter(h => h && typeof h === 'object' && ['win', 'loss', 'draw'].includes(h.res)).slice(0, C().history) : [];
    n.settled = Array.isArray(o.settled) ? o.settled.filter(x => typeof x === 'string').slice(-C().settled) : [];
    n.last = o.last && typeof o.last === 'object' && n.settled.includes(o.last.id) ? o.last : null;
    n.live = o.live && typeof o.live === 'object' && typeof o.live.id === 'string' && !n.settled.includes(o.live.id) ? o.live : null;
    n.recent = Array.isArray(o.recent) ? o.recent.filter(x => typeof x === 'string').slice(-LF_CONFIG.matchmaking.recent) : [];
    n.deck = Array.isArray(o.deck) ? o.deck.filter(x => typeof x === 'string').slice(0, 12) : [];
    n.iap = Array.isArray(o.iap) ? o.iap.filter(x => typeof x === 'string' && /^[\w.:-]{1,40}$/.test(x)).slice(-200) : [];
    n.buys = Array.isArray(o.buys) ? o.buys.filter(b => Array.isArray(b) && n.iap.includes(b[0]) && typeof b[1] === 'string').map(b => [b[0], str(b[1], 24)]).slice(-200) : [];
    n.gifts = Array.isArray(o.gifts) ? o.gifts.filter(x => typeof x === 'string' && /^g[a-z0-9]{6,30}$/.test(x)).slice(-200) : [];
    n.tester = int(o.tester, 0, 999);
    const code = c => typeof c === 'string' && /^[2-9A-HJ-NP-Z]{8}$/.test(c);
    n.friends = Array.isArray(o.friends) ? o.friends.filter(f => f && code(f.code)).filter((f, i, a) => a.findIndex(g => g.code === f.code) === i)
      .map(f => ({code: f.code, name: str(f.name, 16), icon: LF_CONFIG.icons.some(i => i.id === f.icon) ? f.icon : '', lab: int(f.lab, 0, 99), skin: LF_CONFIG.skins.some(x => x.id === f.skin) ? f.skin : '', t: int(f.t)})).slice(0, 100) : [];
    if (o.testers && typeof o.testers === 'object') for (const k of Object.keys(o.testers).slice(0, 999)) if (code(k) && int(o.testers[k], 0, 999)) n.testers[k] = int(o.testers[k], 0, 999);
    n.unfriended = Array.isArray(o.unfriended) ? o.unfriended.filter(code).slice(-100) : [];
    const SK = LF_CONFIG.skins || [], SG = LF_CONFIG.songs || [];
    n.skins = Array.isArray(o.skins) ? o.skins.filter((x, i, a) => SK.some(s => s.id === x) && a.indexOf(x) === i) : [];
    n.songs = Array.isArray(o.songs) ? o.songs.filter((x, i, a) => (SG.some(g => g.id === x && !g.starter) || (LF_CONFIG.songsAway || []).some(g => g.id === x)) && a.indexOf(x) === i) : [];
    if (window.LFLooks) LFLooks.clean(o, n);
    const yours = (k, x) => !window.LFLooks || LFLooks.has(k, x, n);   // worn only if it's yours
    if ((LF_CONFIG.celebrations || []).some(c => c.id === o.cele) && yours('dance', o.cele)) n.cele = o.cele;
    const L = o.look && typeof o.look === 'object' ? o.look : {}, id = (k, v) => typeof v === 'string' && /^[a-z0-9-]{1,24}$/.test(v) && yours(k, v) ? v : '';
    n.look = {card: id('card', L.card), entrance: id('entrance', L.entrance), title: typeof L.title === 'string' ? L.title.slice(0, 24) : '',
      wins: Array.isArray(L.wins) ? [...new Set(L.wins.filter(v => typeof v === 'string' && /^[a-z][a-z0-9-]{1,23}$/.test(v) && yours('victory', v)))].slice(0, 12) : []};
    const sk = SK.find(s => s.id === o.skin);
    if (sk && (n.skins.includes(sk.id) || sk.lab && n.labMax >= sk.lab || !sk.lab && !sk.pass && !sk.shop && !sk.dev && !sk.tester && yours('skin', sk.id))) n.skin = sk.id;
    if (SG.some(g => g.id === o.song && (g.starter || n.songs.includes(g.id)))) n.song = o.song;
    if (window.LFPass) n.pass = LFPass.clean(o.pass);
    if (window.LFDaily) n.daily = LFDaily.clean(o.daily);
    if (window.LFGoals) n.goals = LFGoals.clean(o.goals);
    if (window.LFDeals) n.deals = LFDeals.clean(o.deals);
    if (window.LFCosmetics) n.cosmetics = LFCosmetics.clean(o.cosmetics, n.tutorial);
    if (window.LFRacks) n.racks = LFRacks.clean(o.racks);
    n.welcome = !!o.welcome; n.bought = int(o.bought);
    return n;
  }
  // reads the document; the game takes its own parts from what this returns
  function load() {
    try { raw = JSON.parse(localStorage.getItem(C().key) || '{}') || {}; } catch (err) { raw = {}; okStore = false; }
    if (typeof raw !== 'object' || Array.isArray(raw)) raw = {};
    migrated = !raw.pro;               // a save from before progression (or none at all): the record starts fresh
    pro = clean(raw.pro);
    return raw;
  }
  const bind = fn => { gameParts = fn; };   // the game hands over a function that returns its parts
  const doc = () => JSON.parse(JSON.stringify(Object.assign({}, gameParts ? gameParts() : {}, {sv: C().version, pro})));   // the whole document, as it is now
  function persist() {                 // everything, in one write
    if (!pro || held) return false;
    try {
      localStorage.setItem(C().key, JSON.stringify(Object.assign({}, gameParts ? gameParts() : {}, {sv: C().version, pro})));
    } catch (err) { okStore = false; return false; }
    for (const f of subs) try { f(); } catch (err) { console.error(err); }
    return true;
  }
  // another document in this one's place. The page has to start again to play it: until it has, nothing more is written
  function replace(d) { try { localStorage.setItem(C().key, JSON.stringify(d)); held = true; return true; } catch (err) { return false; } }
  function wipe() { try { localStorage.removeItem(C().key); } catch (err) {} pro = fresh(); raw = {}; }
  return {load, bind, doc, persist, replace, hold() { held = true; }, on: f => { subs.add(f); return () => subs.delete(f); }, wipe, fresh, clean, get pro() { return pro; }, set pro(v) { pro = clean(v); }, get migrated() { return migrated; }, get ok() { return okStore; }, get raw() { return raw; }};
})();
