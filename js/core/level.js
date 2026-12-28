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
  // (Alpha 2.0: it evolves as the basics do, at the same levels and by as much: match.evoHp in js/balance.js)
  const evo = lv => { const m = LFMastery.match(); return m.evoHp === false ? 1 : 1 + LFBalance.stage(m, lv) * m.evoUp / 100; };
  const hp = lv => { const n = Math.max(1, Math.min(top(), lv | 0 || 1)); return Math.round((P().hp + P().hpPerLevel * (n - 1)) * evo(n)); };
  const maxHp = () => hp(top());
  // and the level a health comes from (a duel sends only the health)
  const at = h => { let n = 1; while (n < top() && hp(n + 1) <= h + 0.5) n++; return n; };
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
  const credits = (n, xp) => grown((+n || 0) * (LFMastery.match().payK ?? 1), xp, P().payPerLevel);   // (payK, and ptsK below: the balance's, under Rewards)
  const price = (n, xp) => grown(n, xp, P().costPerLevel);   // and what the shop asks in credits, which climbs more slowly than they do
  // how many cards (or atoms) an amount comes to at a level: each level adds cardsPerLevel of it, as an upgrade takes more of them by then
  // (2026-12-18: they stayed the same at every level before, and by level 29 a briefcase held a sixteenth of an upgrade). Never none
  const cards = (n, xp) => n > 0 ? Math.max(1, Math.round(n * (LFMastery.match().ptsK ?? 1) * (1 + P().cardsPerLevel * (of(xp).level - 1)))) : 0;
  // and how many of a shop kit's sets of atoms come at once: one more every kitLevels levels (as whole sets, so the atoms always make whole cards)
  const sets = xp => 1 + Math.floor(of(xp).level / P().kitLevels);
  // a ranked bot's level: what a player with this much Chemical X usually has (LF_CONFIG.matchmaking.botLevels), whatever yours is
  function botLevel(rp) {
    const M = LF_CONFIG.matchmaking, {lo, hi, at} = LFLabs.climb(rp, M.botLevels, M.botTop), d = M.botLevelVary || [0];
    return Math.max(1, Math.min(top(), Math.max(lo, Math.min(hi, Math.round(at) + d[Math.floor(Math.random() * d.length)])) + (LFMastery.match().botLv || 0)));   // (botLv: the balance's, under Bots)
  }
  // the levels of its cards: the upgrades whose RP add up to its level, shared out over the cards it has (mostly the less upgraded ones, so no one card runs far ahead)
  function botCards(level, cards) {
    let from = 0; for (let n = 1; n < level; n++) from += need(n);
    const out = LFRarity.starts(cards), any = () => cards[Math.floor(Math.random() * cards.length)];
    for (let rp = from + Math.random() * need(level); cards.length;) {
      const k = [any(), any(), any()].sort((a, b) => LFRarity.next(a, out[a]) - LFRarity.next(b, out[b]))[0], cost = LFRarity.rp(k, out[k]);   // (by the level an upgrade would take it to: the rarer ones start ahead, and wait for the rest)
      if (cost > rp) break;
      rp -= cost; out[k] = LFRarity.next(k, out[k]);
    }
    return out;
  }
  return {of, need, hp, at, maxHp, onward, forUpgrade, fromCards, credits, price, cards, sets, payK, botLevel, botCards, get top() { return top(); }};
})();
