// Alpha 2.0: how a construct levels up. Every time it is used in a match it earns XP of its own (ob.xp in index.html), and each level takes that much XP and points of its
// class, which come out of cases, gifts, deals and kits (ob.mats: LFInventory). Beating somebody teaches your cards a little more, by their level (the owner, 2026-12-28), and Catalysts
// (LF_CONFIG.catalysts, ob.cats) are XP you pour into whichever card you like. The numbers are the balance's (js/balance.js, under Levels), so the Balance Lab shows them. Pure rules: nothing here saves.
//
//   LFMastery.need(lv)      XP from level lv to the next      .points(lv)   points of its class for it      .earned(n, foe)   XP for n uses in a match; foe: the level of whoever you beat in it, if you did
//   LFMastery.beat(foe)     how much more that is, in %             .worth(size)   the XP in a Catalyst: 'small', 'large' or 'advanced'
//   LFMastery.total(lv)     {xp, points}: all it takes to get to level lv from the first
window.LFMastery = (() => {
  let B = null;                        // the balance in play (LFMastery.use), else the one the game comes with
  const M = () => B || (B = LFBalance.defaults().match);
  const need = lv => Math.max(1, Math.round(M().xpFirst + M().xpMore * (lv - 1) * (1 + (M().xpRise || 0) / 100 * (lv - 1))));   // (steeper the higher it is, so that Catalysts count for more later on)
  const points = lv => Math.max(1, Math.ceil(M().ptFirst + M().ptMore * (lv - 1) - 1e-9));
  const beat = foe => Math.round(Math.max(0, foe || 0) * (M().xpFoe || 0));
  const earned = (n, foe) => Math.max(0, Math.round(n * M().xpUse * (1 + beat(foe) / 100)));
  const worth = size => Math.max(1, Math.round(M()['cat' + size[0].toUpperCase() + size.slice(1)] || 1));
  function total(lv) { const t = {xp: 0, points: 0}; for (let l = 1; l < lv; l++) { t.xp += need(l); t.points += points(l); } return t; }
  return {need, points, earned, beat, worth, total, match: M, use(match) { B = match || null; }};
})();
