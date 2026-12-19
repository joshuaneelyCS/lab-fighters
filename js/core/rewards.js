// Rewards: claiming milestones, and specimen cases (what one holds, putting it on your shelf, opening it). Each can only
// happen once: a claim is recorded with the milestone, and a case leaves your shelf in the same change that pays it out.
// The caller saves straight after. LFRewards also hands on the milestone and inventory helpers, for convenience.
window.LFRewards = (() => {
  const CF = () => LF_CONFIG, I = LFInventory, M = LFMilestones;
  function rollCase(tier, inv, labN, seed) {   // a case's contents come from its id: the same case always holds the same thing
    const K = CF().cases[tier], r = I.rng(seed), got = {coins: I.between(r, K.coins), cards: {}, mats: {}, bp: []}, n = I.between(r, K.cards);
    got.cards = I.rollCards(n, K.kinds, inv, r);
    if (!I.cardCount(got)) got.coins += n * CF().cardCoins;        // every construct is at the top level: credits instead
    got.mats = I.rollElements(I.between(r, K.elements), inv, labN, r);
    if (K.bucks && r() < K.bucks.p) got.bucks = I.between(r, K.bucks.n);   // rarely, Platinum Credits
    return got;
  }
  function addCase(pro, tier, src) {
    const c = {id: 'c' + pro.nextCase++, tier, src: String(src || '').slice(0, 24), t: Date.now()};
    pro.cases.push(c);
    return c;
  }
  function claim(pro, inv, id, labN) { // coins and bundles go straight in; a case goes onto your shelf, to open
    const m = M.byId(id);
    if (!m || M.stateOf(m, pro) !== 'ready') return null;
    const rw = m.reward, rec = {t: Date.now()}, out = {m, reward: rw};
    if (rw.coins) { out.got = {coins: rw.coins, mats: {}, bp: []}; rec.coins = rw.coins; }
    else if (rw.bundle) { out.got = {coins: 0, mats: I.rollElements(CF().bundles[rw.bundle] || CF().bundles.elements, inv, labN, I.rng(pro.id + ':' + id)), bp: []}; rec.mats = out.got.mats; }
    else if (rw.case) { out.case = addCase(pro, rw.case, id); rec.case = out.case.id; }
    if (out.got) I.grant(pro, inv, out.got);
    pro.claimed[id] = rec;
    return out;
  }
  function openCase(pro, inv, caseId, labN) {
    const i = pro.cases.findIndex(c => c.id === caseId);
    if (i < 0) return null;
    const c = pro.cases[i], got = rollCase(c.tier, inv, labN, pro.id + ':' + c.id);
    const look = LFLooks.roll(pro, c.tier, pro.id + ':' + c.id);   // now and then something to wear, do or play (js/core/looks.js)
    pro.cases.splice(i, 1);
    I.grant(pro, inv, got);
    if (look) { LFLooks.win(pro, look); got.look = look; }
    pro.opened.unshift(Object.assign({id: c.id, tier: c.tier, t: Date.now(), coins: got.coins, cards: got.cards, mats: got.mats, bp: got.bp}, got.bucks ? {bucks: got.bucks} : {}, look ? {look: look.kind + ':' + look.id} : {}));
    pro.opened = pro.opened.slice(0, 20);
    return Object.assign({case: c}, got);
  }
  return Object.assign({}, M, {rollElements: I.rollElements, grant: I.grant, count: I.count, cardCount: I.cardCount, rng: I.rng, rollCase, addCase, claim, openCase});
})();
