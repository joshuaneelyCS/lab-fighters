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
  // The cards of a bot with this much Chemical X (LF_CONFIG.matchmaking.cards): the ones a player who climbed there would have, whatever you have (the owner,
  // 2026-12-20: "a bot shouldn't have every card in the game"; until then it could have any of yours). open: every card its clearance has opened: its upgrades are
  // shared out over them all, as a player's are, or a bot with few cards would have each too high. deck: the few it plays with beside the star and the wall, of
  // those it has, by its taste (likes: its personality's). most: no card that takes more Chemical X than this. key: the cards its personality is built round, which it has and brings
  const ALWAYS = ['spear', 'wall'];
  function chance(k, rp, top = Infinity) {   // how likely a bot with this much Chemical X has a card at all. top: the highest level it may have against you; a card that starts higher it leaves at home
    if (k === 'laser' && !LFLabs.here('battery')) return 0;   // (no cannon without the battery it fires off)
    const at = LFLabs.opensAt(k), Q = M().cards, [p, more] = Q.has[LFBalance.of(k).rarity] || [0, 0];
    return at == null || at > rp || LFRarity.of(k).start > top ? 0 : p >= 1 ? 1 : Math.min(Q.most, p + more * (LFLabs.of(rp).n - LFLabs.withCard(k).n));
  }
  function cardsFor(rp, likes = {}, most = Infinity, key = [], top = Infinity) {
    const Q = M().cards, x = Math.min(rp, most), rar = k => LFBalance.of(k).rarity, open = LFLabs.constructs(x).filter(k => LFRarity.of(k).start <= top), base = ALWAYS.filter(LFLabs.here);   // (constructs that are switched off are in none of these)
    const own = open.filter(k => key.includes(k) || k === 'battery' || Math.random() < chance(k, x));
    const {lo, hi, at} = LFLabs.climb(rp, Q.count, M().botTop), must = key.filter(k => open.includes(k)), one = P => { const W = P.map(k => (Q.play[rar(k)] || 1) * (likes[k] || 1)); let x = Math.random() * W.reduce((a, b) => a + b, 0), i = 0; while (i < P.length - 1 && x >= W[i]) x -= W[i++]; return P[i]; };
    for (const c of LFSlots.CORE) if (!base.concat(must).some(k => c.cards.includes(k))) { const of = L => L.filter(k => c.cards.includes(k)), P = of(own).length ? of(own) : of(open); if (P.length) must.push(one(P)); }   // its core slots are full, as yours are: a specimen, whatever else it has (js/core/slots.js)
    const need = must.length + must.includes('laser'), n = Math.min(LFSlots.SLOTS.length, Math.max(lo, base.length + need, Math.min(hi, Math.round(at) + pick(Q.vary))));   // (six slots, as you have)
    const deck = Object.fromEntries(LFBalance.ids().filter(k => !ALWAYS.includes(k)).map(k => [k, false]));
    for (const k of must) deck[k] = true;
    const pool = own.filter(k => k in deck && !deck[k] && k !== 'battery' && (k !== 'laser' || own.includes('battery')) && (k !== 'springtail' || own.includes('fungus'))), w = k => (Q.play[rar(k)] || 1) * (likes[k] || 1);
    for (let left = n - base.length - need; left > 0 && pool.length;) {
      let x = Math.random() * pool.reduce((t, k) => t + w(k), 0), i = 0;
      while (i < pool.length - 1 && x >= w(pool[i])) x -= w(pool[i++]);
      const k = pool.splice(i, 1)[0], cost = k === 'laser' || k === 'springtail' && !deck.fungus ? 2 : 1;   // (a cannon is nothing without a battery to fire off: the two count as two. And a springtail comes with a fungus, whose mycelium has it back sooner)
      if (cost > left) continue;
      deck[k] = true; left -= cost;
      if (k === 'springtail' && !deck.fungus) { deck.fungus = true; const j = pool.indexOf('fungus'); if (j >= 0) pool.splice(j, 1); }
    }
    deck.battery = deck.laser && LFLabs.here('battery');
    return {open, deck};
  }
  // req: {rp, recent, matches: ranked matches played, play: the average level of the cards in your slots, personality?, skillRp?} (and, for a real player's phone: levels, level)
  function makeOpponent(req) {
    const rp = Math.max(0, Math.round(req.rp + (Math.random() * 2 - 1) * M().spread));
    const most = Math.min(rp, req.rp), top = LFLevel.botMost(req.play), has = k => chance(k, most, top);   // (one just past you in Chemical X has no card yet that yours hasn't opened)
    const personality = req.personality || LFBotSkill.pickPersonality(has);
    const skillRp = req.skillRp != null ? req.skillRp : req.rp;   // how well it plays follows your rating
    const P = LF_CONFIG.difficulty.personalities[personality] || {deck: {}}, any = (P.any || []).filter(k => has(k) > 0), key = P.any ? any.length ? [pick(any)] : [] : P.key || [];
    const {open, deck} = cardsFor(rp, P.deck, most, key, top);
    const level = LFLevel.botLevel(rp, top), levels = LFLevel.botCards(level, open, top);   // from its own clearance, and never far over the cards you play with
    return {
      id: 'o' + rid(), name: freshName(req.recent), icon: pick(LF_CONFIG.icons).id, rp, lab: LFLabs.of(rp).n,
      personality, tier: LFBotSkill.tierOf(skillRp), skill: LFBotSkill.forPlayer(skillRp, personality, req.matches),
      deck, levels, level, ai: true,   // level: its health
      cele: pick(LF_CONFIG.celebrations || [{id: 'flex'}]).id,     // what it does if it wins
      card: pick((LF_CONFIG.present && LF_CONFIG.present.botCards) || ['concrete']),            // its Title Card (js/present-cards.js) and how it
      entrance: pick((LF_CONFIG.present && LF_CONFIG.present.botEntrances) || ['point']),  // enters on the versus screen (js/present.js)
      skin: pick((LF_CONFIG.skins || [{id: 'classic'}]).filter(s => !s.pass && !s.shop && !s.dev && !s.tester && (!s.lab || s.lab <= LFLabs.of(rp).n))).id   // its robot's colour: any it could have (the Bad Pass's are players' only, the developer's the maker's)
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
  return {cardsFor, find: req => service.find(req), use(s) { service = s || BotService; }, get service() { return service; }, makeOpponent, freshName, BotService};
})();
