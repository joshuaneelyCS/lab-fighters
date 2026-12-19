// Matchmaking. The game asks a matchmaking service for an opponent and gets back {promise, cancel}; today's service makes
// an AI opponent near your rating. A real one (players online) can take its place with LFMatchmaking.use(service): the
// screens and the ranked settlement don't care which it is.
window.LFMatchmaking = (() => {
  const M = () => LF_CONFIG.matchmaking;
  const pick = a => a[Math.floor(Math.random() * a.length)];
  const rid = () => Math.random().toString(36).slice(2, 9);
  function makeName() {
    const N = LF_CONFIG.names, r = Math.random();
    if (r < 0.3) return (pick(N.solo) + (Math.random() < 0.35 ? Math.floor(Math.random() * 99) : '')).slice(0, 16);
    const a = pick(N.a), b = pick(N.b), style = Math.random();
    if (style < 0.35) return (a + b + Math.floor(Math.random() * 999)).slice(0, 16);
    if (style < 0.5) return (a + b).toLowerCase().slice(0, 16);
    if (style < 0.62) return (a + '_' + b).slice(0, 16);
    return (a + b).slice(0, 16);
  }
  function freshName(recent = []) {    // never one of the names met lately
    for (let i = 0; i < 60; i++) { const n = makeName(); if (!recent.includes(n)) return n; }
    return 'Researcher' + (100 + Math.floor(Math.random() * 900));
  }
  // req: {rp, recent, own: the cards you have, matches: ranked matches played, personality?, skillRp?} (and, for a real player's phone: levels, level)
  function makeOpponent(req) {
    const rp = Math.max(0, Math.round(req.rp + (Math.random() * 2 - 1) * M().spread));
    const labN = LFLabs.of(req.rp).n;
    const personality = req.personality || LFBotSkill.pickPersonality();
    const skillRp = req.skillRp != null ? req.skillRp : req.rp;   // how well it plays follows your rating
    const P = LF_CONFIG.difficulty.personalities[personality] || {deck: {}};
    const have = new Set(LFLabs.list().filter(l => l.n <= labN).flatMap(l => l.cards).concat(req.own || []));   // cards your clearance has opened, and any more you have
    const deck = {}, by = o => o[labN] == null ? o[Math.max(...Object.keys(o))] : o[labN];
    for (const k of ['crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'frog', 'well', 'fungus', 'tree', 'puffs']) deck[k] = have.has(k) && Math.random() < Math.min(0.97, by(M().extras) * (P.deck[k] || 1));
    if (deck.laser && !deck.mirror && Math.random() < 0.5) deck.mirror = true;   // the two arrive together
    deck.battery = deck.laser;                                    // and a cannon is nothing without a battery to fire off
    const level = LFLevel.botLevel(rp), levels = LFLevel.botCards(level, [...have]);   // both from its own clearance, never from yours
    return {
      id: 'o' + rid(), name: freshName(req.recent), icon: pick(LF_CONFIG.icons).id, rp, lab: LFLabs.of(rp).n,
      personality, tier: LFBotSkill.tierOf(skillRp), skill: LFBotSkill.forPlayer(skillRp, personality, req.matches),
      deck, levels, level, ai: true,   // level: its health
      cele: pick(LF_CONFIG.celebrations || [{id: 'flex'}]).id,     // what it does if it wins
      card: pick((LF_CONFIG.present && LF_CONFIG.present.botCards) || ['concrete']),            // its Title Card (js/present-cards.js) and how it
      entrance: pick((LF_CONFIG.present && LF_CONFIG.present.botEntrances) || ['point']),  // enters on the versus screen (js/present.js)
      skin: pick((LF_CONFIG.skins || [{id: 'classic'}]).filter(s => !s.pass && !s.dev && (!s.lab || s.lab <= LFLabs.of(rp).n))).id   // its robot's colour: any it could have (the Bad Pass's are players' only, the developer's the maker's)
    };
  }
  const BotService = {
    kind: 'bot',
    find(req) {                        // a short search, then an AI opponent. cancel() before then and nothing happens
      let timer = 0, settled = false, fail = null;
      const promise = new Promise((res, rej) => {
        fail = rej;
        const [a, b] = M().wait, ms = 1000 * (a + Math.random() * (b - a));
        timer = setTimeout(() => { settled = true; res(makeOpponent(req)); }, ms);
      });
      return {promise, cancel() { if (settled) return false; settled = true; clearTimeout(timer); fail(Object.assign(new Error('cancelled'), {cancelled: true})); return true; }};
    }
  };
  let service = BotService;
  return {find: req => service.find(req), use(s) { service = s || BotService; }, get service() { return service; }, makeOpponent, freshName, BotService};
})();
