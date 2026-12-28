// Rewards: claiming milestones, and specimen cases (what one holds, putting it on your shelf, opening it). Each can only
// happen once: a claim is recorded with the milestone, and a case leaves your shelf in the same change that pays it out.
// The caller saves straight after. LFRewards also hands on the milestone and inventory helpers, for convenience.
window.LFRewards = (() => {
  const CF = () => LF_CONFIG, I = LFInventory, M = LFMilestones;
  // a case's contents come from its id: the same case always holds the same thing. Its cards rarity by rarity (a rarity you have no
  // construct of yet is left out, and its odds say so: caseOdds). xp: your RP, which its credits grow with
  function rollCase(tier, inv, labN, seed, xp = 0) {
    const K = CF().cases[tier], r = I.rng(seed), c = I.rng(seed + ':cats'), got = {coins: LFLevel.credits(I.between(r, K.coins), xp), cards: {}, mats: {}, bp: []}, many = n => LFLevel.cards(n, xp);
    for (const [rar, c] of Object.entries(K.cards)) {
      const hit = r() < (c.p ?? 1), n = I.between(r, c.n.map(many));
      if (hit) Object.assign(got.cards, I.rollCards(n, c.kinds || 1, inv, r, rar));
    }
    got.mats = I.rollElements(I.between(r, K.elements.map(many)), inv, labN, r);
    if (K.bucks && r() < K.bucks.p) got.bucks = I.between(r, K.bucks.n);   // rarely, Platinum Credits
    if (K.cats) got.cats = Object.fromEntries(Object.entries(catsIn(K, labN)).map(([s, n]) => [s, I.between(c, n)]));   // Catalysts (with dice of their own: a case from before there were any still holds what it did)
    return got;
  }
  // how many Catalysts a case holds in clearance labN: more in each, for levels cost more XP the higher they are (match.catGrow in js/balance.js)
  const catsIn = (K, labN) => Object.fromEntries(Object.entries(K.cats || {}).map(([s, n]) => [s, n.map(v => Math.round(v * (1 + (LFMastery.match().catGrow || 0) / 100 * ((labN || 1) - 1))))]));
  // what a case can hold for you, and how likely: [{id: a rarity's id, 'elements', 'coins' or 'bucks', p, n: [from, to]}], drawn from the same numbers
  function caseOdds(tier, inv, xp = 0, labN = 1) {
    const K = CF().cases[tier], many = n => LFLevel.cards(n, xp);
    return [...Object.entries(K.cards).filter(([rar]) => I.ups(inv, rar).length).map(([rar, c]) => ({id: rar, p: c.p ?? 1, n: c.n.map(many)})),
      {id: 'elements', p: 1, n: K.elements.map(many)}, ...Object.entries(catsIn(K, labN)).map(([s, n]) => ({id: 'cat-' + s, p: 1, n})), {id: 'coins', p: 1, n: K.coins.map(c => LFLevel.credits(c, xp))}, ...(K.bucks ? [{id: 'bucks', p: K.bucks.p, n: K.bucks.n}] : [])];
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
    else if (rw.cats) { out.got = {coins: 0, mats: {}, cats: Object.assign({}, rw.cats), bp: []}; rec.cats = out.got.cats; }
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
    pro.opened.unshift(Object.assign({id: c.id, tier: c.tier, t: Date.now(), coins: got.coins, cards: got.cards, mats: got.mats, bp: got.bp}, got.cats ? {cats: got.cats} : {}, got.bucks ? {bucks: got.bucks} : {}, look ? {look: look.kind + ':' + look.id} : {}));
    pro.opened = pro.opened.slice(0, 20);
    return Object.assign({case: c}, got);
  }
  return Object.assign({}, M, {rollElements: I.rollElements, grant: I.grant, count: I.count, cardCount: I.cardCount, rng: I.rng, rollCase, caseOdds, atomsIn, addCase, claim, openCase});
})();
