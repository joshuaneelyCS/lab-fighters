// Rewards: claiming milestones, and specimen cases (what one holds, putting it on your shelf, opening it). Each can only
// happen once: a claim is recorded with the milestone, and a case leaves your shelf in the same change that pays it out.
// The caller saves straight after. LFRewards also hands on the milestone and inventory helpers, for convenience.
window.LFRewards = (() => {
  const CF = () => LF_CONFIG, I = LFInventory, M = LFMilestones;
  // a case's contents come from its id: the same case always holds the same thing. Its cards rarity by rarity (a rarity you have no
  // construct of yet is left out, and its odds say so: caseOdds). xp: your RP, which its credits grow with
  // how many cards of a rarity: as configured for caseFor constructs of it, and fewer while you have fewer, so that each of yours goes up as fast whatever its rarity, and whichever are
  // switched off (js/core/labs.js: here). Until 2027-01-01 one Prime got what was meant for all of them, and ran ahead of everything else. Never none
  const range = (n, rar, inv, xp) => { const f = CF().caseFor[rar], k = f ? Math.min(1, I.ups(inv, rar).length / f) : 1; return n.map(x => LFLevel.cards(x * k, xp)); };
  function rollCase(tier, inv, labN, seed, xp = 0) {
    const K = CF().cases[tier], r = I.rng(seed), got = {coins: LFLevel.credits(I.between(r, K.coins), xp), cards: {}, mats: {}, bp: []}, many = n => LFLevel.cards(n, xp);
    for (const [rar, c] of Object.entries(K.cards)) {
      const hit = r() < (c.p ?? 1), n = I.between(r, range(c.n, rar, inv, xp));
      if (hit) Object.assign(got.cards, I.rollCards(n, c.kinds || 1, inv, r, rar));
    }
    got.mats = I.rollElements(I.between(r, K.elements.map(many)), inv, labN, r);
    if (K.bucks && r() < K.bucks.p) got.bucks = I.between(r, K.bucks.n);   // rarely, Platinum Credits
    return got;
  }
  // what a case can hold for you, and how likely: [{id: a rarity's id, 'elements', 'coins' or 'bucks', p, n: [from, to]}], drawn from the same numbers
  function caseOdds(tier, inv, xp = 0) {
    const K = CF().cases[tier], many = n => LFLevel.cards(n, xp);
    return [...Object.entries(K.cards).filter(([rar]) => I.ups(inv, rar).length).map(([rar, c]) => ({id: rar, p: c.p ?? 1, n: range(c.n, rar, inv, xp)})),
      {id: 'elements', p: 1, n: K.elements.map(many)}, {id: 'coins', p: 1, n: K.coins.map(c => LFLevel.credits(c, xp))}, ...(K.bucks ? [{id: 'bucks', p: K.bucks.p, n: K.bucks.n}] : [])];
  }
  const atomsIn = (b, xp) => LFLevel.cards(CF().bundles[b] || CF().bundles.elements, xp);   // how many atoms a bundle comes to at your level
  function addCase(pro, tier, src) {
    const c = {id: 'c' + pro.nextCase++, tier, src: String(src || '').slice(0, 24), t: Date.now()};
    pro.cases.push(c);
    return c;
  }
  function claim(pro, inv, id, labN) { // coins and bundles go straight in; a case goes onto your shelf, to open
    const m = M.byId(id);
    if (!m || M.stateOf(m, pro) !== 'ready') return null;
    const rw = m.reward, rec = {t: Date.now()}, out = {m, reward: rw};
    if (rw.coins) { out.got = {coins: LFLevel.credits(rw.coins, pro.xp), mats: {}, bp: []}; rec.coins = out.got.coins; }
    else if (rw.bundle) { out.got = {coins: 0, mats: I.rollElements(atomsIn(rw.bundle, pro.xp), inv, labN, I.rng(pro.id + ':' + id)), bp: []}; rec.mats = out.got.mats; }
    else if (rw.case) { out.case = addCase(pro, rw.case, id); rec.case = out.case.id; }
    if (out.got) I.grant(pro, inv, out.got);
    pro.claimed[id] = rec;
    return out;
  }
  function openCase(pro, inv, caseId, labN) {
    const i = pro.cases.findIndex(c => c.id === caseId);
    if (i < 0) return null;
    const c = pro.cases[i], got = rollCase(c.tier, inv, labN, pro.id + ':' + c.id, pro.xp);
    const look = LFLooks.roll(pro, c.tier, pro.id + ':' + c.id);   // now and then something to wear, do or play (js/core/looks.js)
    pro.cases.splice(i, 1);
    I.grant(pro, inv, got);
    if (look) { LFLooks.win(pro, look); got.look = look; }
    pro.opened.unshift(Object.assign({id: c.id, tier: c.tier, t: Date.now(), coins: got.coins, cards: got.cards, mats: got.mats, bp: got.bp}, got.bucks ? {bucks: got.bucks} : {}, look ? {look: look.kind + ':' + look.id} : {}));
    pro.opened = pro.opened.slice(0, 20);
    return Object.assign({case: c}, got);
  }
  return Object.assign({}, M, {rollElements: I.rollElements, grant: I.grant, count: I.count, cardCount: I.cardCount, rng: I.rng, rollCase, caseOdds, range, atomsIn, addCase, claim, openCase});
})();
