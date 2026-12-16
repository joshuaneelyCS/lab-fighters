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
  // RP for upgrading a card to level lv
  function forUpgrade(lv) {
    const a = P().upgradeXp;
    return a[Math.max(0, Math.min(a.length - 1, (lv | 0) - 2))] || 0;
  }
  // every upgrade cards at these levels have had: the RP they're worth (an older save gets its RP back from this)
  function fromCards(lvl) {
    let n = 0;
    for (const k in lvl || {}) for (let l = 2; l <= (lvl[k] | 0); l++) n += forUpgrade(l);
    return n;
  }
  // a ranked bot's level: at or just below yours, never above
  function botLevel(yours) {
    const d = P().levelDelta || [0];
    return Math.max(1, Math.min(top(), (yours | 0 || 1) + d[Math.floor(Math.random() * d.length)]));
  }
  return {of, need, hp, maxHp, forUpgrade, fromCards, botLevel, get top() { return top(); }};
})();
