// Milestones: the steps of the research road. Each lab's own rewards (from the config), and reaching each lab (its
// promotion, paid by the ranked settlement). A milestone reached once stays claimable, even after your rank drops, and
// is claimed only once.
window.LFMilestones = (() => {
  const CF = () => LF_CONFIG;
  let cache = null;
  function all() {                     // every step of the road, lowest first
    if (cache) return cache;
    const out = [{id: 'lab1', lab: 1, rp: 0, kind: 'lab', reward: {lab: 1}}];
    for (const lab of CF().labs) {
      if (lab.n > 1) out.push({id: 'lab' + lab.n, lab: lab.n, rp: lab.min, kind: 'lab', reward: {lab: lab.n, coins: CF().coins.promotion}});
      for (const [rp, reward] of CF().milestones[lab.n] || []) out.push({id: `l${lab.n}:${rp}`, lab: lab.n, rp, kind: 'step', reward});
    }
    return (cache = out.sort((a, b) => a.rp - b.rp || (a.kind === 'lab' ? -1 : 1)));
  }
  const byId = id => all().find(m => m.id === id) || null;
  function stateOf(m, pro) {           // 'claimed' | 'ready' (reached, not claimed yet) | 'locked' (not reached)
    if (m.kind === 'lab') return pro.labMax >= m.lab ? 'claimed' : 'locked';   // a lab's reward comes with its promotion
    if (pro.claimed[m.id]) return 'claimed';
    return pro.best >= m.rp ? 'ready' : 'locked';
  }
  const ready = pro => all().filter(m => stateOf(m, pro) === 'ready');
  const next = pro => all().find(m => m.rp > pro.rp && stateOf(m, pro) === 'locked') || null;   // the next reward above you
  function describe(reward) {          // a title and what it holds, for the road and its previews
    const C = CF();
    if (reward.lab) {
      const L = LFLabs.byN(reward.lab);
      return {title: `Lab ${reward.lab}: ${L.name}`, kind: 'lab', lines: reward.coins ? [`Clearance for Lab ${reward.lab}`, `${reward.coins} credits`, `You can't drop below Rank ${L.min} once you're in`] : [`Clearance for Lab ${reward.lab}`]};
    }
    if (reward.coins) return {title: `${reward.coins} credits`, kind: 'coins', lines: [`${reward.coins} credits for upgrades and the shop`]};
    if (reward.bundle) { const n = C.bundles[reward.bundle] || C.bundles.elements; return {title: `${n} atoms`, kind: 'bundle', lines: [`${n} atoms, mostly for the constructs you have`]}; }
    if (reward.case) {
      const K = C.cases[reward.case], lines = [`${K.cards[0]}–${K.cards[1]} construct cards`, `${K.elements[0]}–${K.elements[1]} atoms`, `${K.coins[0]}–${K.coins[1]} credits`];
      if (K.fresh >= 1) lines.push('A new construct, if one is left to find'); else if (K.fresh > 0) lines.push(`A ${Math.round(K.fresh * 100)}% chance of a new construct, if one is left to find`);
      if (K.bucks) lines.push(`A ${Math.round(K.bucks.p * 100)}% chance of ${K.bucks.n[0]}–${K.bucks.n[1]} U-Bucks`);
      return {title: K.name, kind: 'case', tier: reward.case, lines};
    }
    return {title: 'Reward', kind: 'coins', lines: []};
  }
  return {all, byId, stateOf, ready, next, describe};
})();
