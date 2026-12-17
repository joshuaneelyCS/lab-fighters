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
  // RP for upgrading a card to level lv
  const forUpgrade = lv => onward(P().upgradeXp, P().upgradeXpStep, (lv | 0) - 2);
  // every upgrade cards at these levels have had: the RP they're worth (an older save gets its RP back from this)
  function fromCards(lvl) {
    let n = 0;
    for (const k in lvl || {}) for (let l = 2; l <= (lvl[k] | 0); l++) n += forUpgrade(l);
    return n;
  }
  // a ranked bot's level: what a player with this much Chemical X usually has (LF_CONFIG.matchmaking.botLevels), whatever yours is
  function botLevel(rp) {
    const M = LF_CONFIG.matchmaking, lab = LFLabs.of(rp), nx = LFLabs.next(lab), [lo, hi] = M.botLevels[lab.n] || [1, 1], d = M.botLevelVary || [0];
    const k = Math.max(0, Math.min(1, (rp - lab.min) / ((nx ? nx.min : M.botLevelTop) - lab.min)));
    return Math.min(top(), Math.max(lo, Math.min(hi, Math.round(lo + (hi - lo) * k) + d[Math.floor(Math.random() * d.length)])));
  }
  // the levels of its cards: the upgrades whose RP add up to its level, shared out over the cards it has (mostly the less upgraded ones, so no one card runs far ahead)
  function botCards(level, cards) {
    let from = 0; for (let n = 1; n < level; n++) from += need(n);
    const out = {}, any = () => cards[Math.floor(Math.random() * cards.length)];
    for (const k of cards) out[k] = 1;
    for (let rp = from + Math.random() * need(level); cards.length;) {
      const k = [any(), any(), any()].sort((a, b) => out[a] - out[b])[0], cost = forUpgrade(out[k] + 1);
      if (cost > rp) break;
      rp -= cost; out[k]++;
    }
    return out;
  }
  return {of, need, hp, at, maxHp, onward, forUpgrade, fromCards, botLevel, botCards, get top() { return top(); }};
})();
