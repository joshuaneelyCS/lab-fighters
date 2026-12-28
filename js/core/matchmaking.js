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
  // The eight cards of a bot with this much Chemical X (Alpha 2.0: it fills eight slots, as you do): a few specials a player who climbed there would have (LF_CONFIG.matchmaking.cards),
  // whatever you have, by its taste (likes: its personality's), then basics: something to throw, to stand behind, to reflect with and to send walking, mostly of two or three classes, so that
  // each bot has a look of its own. most: no special that takes more Chemical X than this. key: the cards its personality is built round, which it has and brings.
  // {hand: its eight, deck: which kinds it plays, as its play style thinks of them}
  function chance(k, rp) {             // how likely a bot with this much Chemical X has a card at all
    const at = LFLabs.opensAt(k), Q = M().cards, [p, more] = Q.has[LFBalance.of(k).rarity] || [0, 0];
    return at == null || at > rp ? 0 : p >= 1 ? 1 : Math.min(Q.most, p + more * (LFLabs.of(rp).n - LFLabs.withCard(k).n));
  }
  const FILL = ['spear', 'wall', 'spear', 'beast', 'mirror', 'spear', 'wall', 'beast'];   // the kinds its basics are of, in the order it fills its slots with them
  function cardsFor(rp, likes = {}, most = Infinity, key = []) {
    const Q = M().cards, x = Math.min(rp, most), rar = k => LFBalance.of(k).rarity, basic = k => FILL.includes(k), open = LFLabs.constructs(x).filter(k => !basic(k));
    const own = open.filter(k => key.includes(k) || k === 'battery' || Math.random() < chance(k, x));
    const {lo, hi, at} = LFLabs.climb(rp, Q.count, M().botTop), must = key.filter(k => open.includes(k)), hand = [];
    const cost = k => k === 'laser' && !hand.includes('battery') || k === 'springtail' && !hand.includes('fungus') ? 2 : 1;   // (a cannon is nothing without a battery to fire off, nor a springtail without a fungus: the two count as two)
    const add = k => { hand.push(k); if (k === 'laser' && !hand.includes('battery')) hand.push('battery'); if (k === 'springtail' && !hand.includes('fungus')) hand.push('fungus'); };
    for (const k of must) if (!hand.includes(k)) add(k);
    const n = Math.max(lo, hand.length, Math.min(hi, Math.round(at) + pick(Q.vary)));
    const pool = own.filter(k => !hand.includes(k) && k !== 'battery' && (k !== 'springtail' || own.includes('fungus'))), w = k => (Q.play[rar(k)] || 1) * (likes[k] || 1);
    while (hand.length < n && pool.length) {
      let q = Math.random() * pool.reduce((t, k) => t + w(k), 0), i = 0;
      while (i < pool.length - 1 && q >= w(pool[i])) q -= w(pool[i++]);
      const k = pool.splice(i, 1)[0]; if (!hand.includes(k) && cost(k) <= n - hand.length) add(k);
    }
    const cls = LFClass.CLASSES.map(c => ({id: c.id, w: Math.random() ** 3 + 0.04})), spec = pick(LFClass.CLASSES).id;   // a couple of favourites among the classes; the one it specializes in
    if (LFClass.FEW) hand.length = 0;                                        // (four types: one of each, slot by slot, most of them its own class's)
    if (LFClass.FEW) for (const s of LFClass.SLOTS) hand.push((Math.random() < (LFMastery.match().botOwn ?? 80) / 100 ? spec : pick(LFClass.CLASSES).id) + '_' + s.form);
    const fill = FILL;
    for (let i = 0; hand.length < LFClass.SLOTS.length; i++) {
      const kind = fill[i % fill.length], L = LFClass.BASICS.filter(b => b.base === kind && !hand.includes(b.id)).map(b => ({id: b.id, w: cls.find(c => c.id === b.cls).w}));
      let q = Math.random() * L.reduce((t, b) => t + b.w, 0); hand.push((L.find(b => (q -= b.w) < 0) || L[L.length - 1]).id);
    }
    const kinds = hand.map(k => (LFClass.basic(k) || {base: k}).base);
    return {hand, spec, deck: Object.fromEntries(LFBalance.ids().map(k => [k, kinds.includes(k)]))};
  }
  // req: {rp, recent, matches: ranked matches played, personality?, skillRp?} (and, for a real player's phone: levels, level)
  function makeOpponent(req) {
    const rp = Math.max(0, Math.round(req.rp + (Math.random() * 2 - 1) * M().spread));
    const most = Math.min(rp, req.rp), has = k => chance(k, most);   // (one just past you in Chemical X has no card yet that yours hasn't opened)
    const personality = req.personality || LFBotSkill.pickPersonality(has);
    const skillRp = req.skillRp != null ? req.skillRp : req.rp;   // how well it plays follows your rating
    const P = LF_CONFIG.difficulty.personalities[personality] || {deck: {}}, any = (P.any || []).filter(k => has(k) > 0), key = P.any ? any.length ? [pick(any)] : [] : P.key || [];
    const {hand, deck, spec} = cardsFor(rp, P.deck, most, key);
    const level = LFLevel.botLevel(rp), levels = LFLevel.botCards(level, hand);   // both from its own clearance, never from yours
    return {
      id: 'o' + rid(), name: freshName(req.recent), icon: pick(LF_CONFIG.icons).id, rp, lab: LFLabs.of(rp).n,
      personality, tier: LFBotSkill.tierOf(skillRp), skill: LFBotSkill.forPlayer(skillRp, personality, req.matches),
      hand, deck, spec, levels, level, ai: true,   // level: its health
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
