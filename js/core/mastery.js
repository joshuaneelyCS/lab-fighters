// Alpha 2.0: how a construct levels up. Every time it is used in a match it earns XP of its own (ob.xp in index.html), and each level takes that much XP and points of its
// class, which come out of cases, gifts, deals and kits (ob.mats: LFInventory). The numbers are the balance's (js/balance.js, under Levels), so the Balance Lab shows them. Pure rules: nothing here saves.
//
//   LFMastery.need(lv)      XP from level lv to the next      .points(lv)   points of its class for it      .earned(n)   XP for n uses in a match
//   LFMastery.total(lv)     {xp, points}: all it takes to get to level lv from the first
window.LFMastery = (() => {
  let B = null;                        // the balance in play (LFMastery.use), else the one the game comes with
  const M = () => B || (B = LFBalance.defaults().match);
  const need = lv => Math.max(1, Math.round(M().xpFirst + M().xpMore * (lv - 1)));
  const points = lv => Math.max(1, Math.ceil(M().ptFirst + M().ptMore * (lv - 1) - 1e-9));
  const earned = n => Math.max(0, Math.round(n * M().xpUse));
  function total(lv) { const t = {xp: 0, points: 0}; for (let l = 1; l < lv; l++) { t.xp += need(l); t.points += points(l); } return t; }
  return {need, points, earned, total, match: M, use(match) { B = match || null; }};
})();
