// Your level. Upgrading cards earns Research Points (RP on screen, xp in the code and the save), RP raises your level, and your level sets your health in battle
// (LF_CONFIG.player holds every number). Pure rules: nothing here saves or touches the screen. The RP itself lives in the
// progression record (LFSave.pro.xp) and changes only through LFProgress.
window.LFLevel = (() => {
  const P = () => LF_CONFIG.player;
  const int = v => Math.max(0, Math.floor(+v || 0));
  const top = () => Math.max(1, P().maxLevel | 0);
  // RP to go from level n to n + 1
  function need(n) {
    const a = P().levelXp;
    return n <= a.length ? a[n - 1] : a[a.length - 1] + P().levelXpStep * (n - a.length);
  }
  // where xp puts you: {level, xp, from, to, into, span, k (0..1 toward the next level), max}
  function of(xp) {
    xp = int(xp);
    let level = 1, from = 0;
    while (level < top() && xp >= from + need(level)) { from += need(level); level++; }
    const max = level >= top(), to = max ? from : from + need(level);
    return {level, xp, from, to, into: max ? 0 : xp - from, span: to - from, k: max ? 1 : (xp - from) / (to - from), max};
  }
  // health at a level
  const hp = lv => P().hp + P().hpPerLevel * (Math.max(1, Math.min(top(), lv | 0 || 1)) - 1);
  const maxHp = () => hp(top());
  // and the level a health comes from (a duel sends only the health)
  const at = h => Math.max(1, Math.min(top(), 1 + Math.round((h - P().hp) / (P().hpPerLevel || 1))));
  // entry i of a list that goes on past its end: climbing as it was, each rise step bigger than the one before
  function onward(a, step, i) {
    const n = a.length - 1, k = i - n;
    return k <= 0 ? a[Math.max(0, i)] || 0 : a[n] + k * (a[n] - a[n - 1]) + step * k * (k + 1) / 2;
  }
  // RP for a card's way up to level lv from the one under it (an upgrade that gives several earns for each: LFRarity.rp)
  const forUpgrade = lv => onward(P().upgradeXp, P().upgradeXpStep, (lv | 0) - 2);
  // every upgrade cards at these levels have had: the RP they're worth (an older save gets its RP back from this). The level a card starts at earned none
  function fromCards(lvl) {
    let n = 0;
    for (const k in lvl || {}) for (let l = LFRarity.of(k).start + 1; l <= (lvl[k] | 0); l++) n += forUpgrade(l);
    return n;
  }
  // what the credits in a reward come to for a player with this much RP: every amount in js/config.js is for level 1, and each level adds
  // payPerLevel of it, as upgrades cost more by then (the owner, 2026-12-18). n: credits as configured
  const payK = xp => 1 + P().payPerLevel * (of(xp).level - 1);
  const grown = (n, xp, k) => { const x = (+n || 0) * (1 + k * (of(xp).level - 1)), q = x < 100 ? 1 : x < 1000 ? 5 : 10; return Math.round(x / q) * q; };
  const credits = (n, xp) => grown(n, xp, P().payPerLevel);
  const price = (n, xp) => grown(n, xp, P().costPerLevel);   // and what the shop asks in credits, which climbs more slowly than they do
  // how many cards (or atoms) an amount comes to at a level: each level adds cardsPerLevel of it, as an upgrade takes more of them by then
  // (2026-12-18: they stayed the same at every level before, and by level 29 a briefcase held a sixteenth of an upgrade). Never none
  const cards = (n, xp) => n > 0 ? Math.max(1, Math.round(n * (1 + P().cardsPerLevel * (of(xp).level - 1)))) : 0;
  // and how many of a shop kit's sets of atoms come at once: one more every kitLevels levels (as whole sets, so the atoms always make whole cards)
  const sets = xp => 1 + Math.floor(of(xp).level / P().kitLevels);
  // a ranked bot's level: what a player with this much Chemical X usually has (LF_CONFIG.matchmaking.botLevels). most (botMost): the highest level one of its cards may have for you; its own stays
  // one or more under that, so that a stronger clearance's bots come down to the cards you play with, and never the other way: playing with high ones makes nobody stronger
  const any = a => a[Math.floor(Math.random() * a.length)];
  function botLevel(rp, most = Infinity) {
    const M = LF_CONFIG.matchmaking, {lo, hi, at} = LFLabs.climb(rp, M.botLevels, M.botTop), n = Math.max(lo, Math.min(hi, Math.round(at) + any(M.botLevelVary || [0])));
    return Math.max(1, Math.min(top(), n, most - any([1, 1, 2, 3])));
  }
  // the most a bot's card may have against you (the owner, 2027-01-01: "opponents that have cards that are like 5 levels, 10 levels higher than mine"): botAbove levels over the cards in your
  // slots, taken together. play: their average level (none: no limit, and none with botNear off). Both are in the Balance Lab, under Match
  const botMost = play => { const M = LF_CONFIG.matchmaking; return M.botNear && play > 0 ? Math.max(2, Math.round(play) + M.botAbove) : Infinity; };
  // the levels of its cards: its own level, give or take one (a rare one never under the level it starts at), as a player's are since they all go up at one pace (2027-01-01; until then
  // some bots' Primes and Hypers were five levels and more over them)
  const botCards = (level, cards, most = Infinity) => Object.fromEntries(cards.map(k => [k, LFRarity.fit(k, Math.max(1, Math.min(most, level + any([-1, 0, 0, 1]))))]));
  return {of, need, hp, at, maxHp, onward, forUpgrade, fromCards, credits, price, cards, sets, payK, botLevel, botMost, botCards, get top() { return top(); }};
})();
