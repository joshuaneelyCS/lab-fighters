// Milestones: the steps of the research road. Each clearance's own rewards (from the config), and reaching each one (its
// promotion, paid when the match is settled). A milestone reached once stays claimable, even after your Chemical X drops, and
// is claimed only once. The last of each clearance is in its mystery crate, on Home (LF_CONFIG.crates, js/ui/crate.js): that opens as the next clearance does.
window.LFMilestones = (() => {
  const CF = () => LF_CONFIG;
  let cache = null;
  function all() {                     // every step of the road, lowest first
    if (cache) return cache;
    const out = [{id: 'lab1', lab: 1, rp: 0, kind: 'lab', reward: {lab: 1}}];
    for (const lab of CF().labs) {
      if (lab.n > 1) out.push({id: 'lab' + lab.n, lab: lab.n, rp: lab.min, kind: 'lab', reward: {lab: lab.n, coins: CF().coins.promotion}});
      for (const [rp, reward] of CF().milestones[lab.n] || []) out.push({id: `l${lab.n}:${rp}`, lab: lab.n, rp, kind: 'step', reward});
      const crate = CF().crates[lab.n], nx = LFLabs.next(lab); if (crate && nx) out.push({id: `l${lab.n}:${crate.was}`, lab: lab.n, rp: nx.min, kind: 'crate', reward: {case: crate.case}});
    }
    return (cache = out.sort((a, b) => a.rp - b.rp || (a.kind === 'lab' ? -1 : 1)));
  }
  const byId = id => all().find(m => m.id === id) || null;
  function stateOf(m, pro) {           // 'claimed' | 'ready' (reached, not claimed yet) | 'locked' (not reached)
    if (m.kind === 'lab') return pro.labMax >= m.lab ? 'claimed' : 'locked';   // a clearance's reward comes with its promotion
    if (m.reward.construct) return pro.labMax > m.lab || pro.best >= m.rp ? 'claimed' : 'locked';   // and a construct is yours as you reach it (LFInventory.open)
    if (pro.claimed[m.id]) return 'claimed';
    return pro.best >= m.rp ? 'ready' : 'locked';
  }
  const ready = pro => all().filter(m => m.kind !== 'crate' && stateOf(m, pro) === 'ready');      // to claim on the road
  const crates = pro => all().filter(m => m.kind === 'crate' && stateOf(m, pro) === 'ready');     // unlocked, not opened yet
  function crate(pro) {                // the one that stands on Home: the first you haven't opened, or your clearance's, locked. {n: its clearance, id: to claim it, ready, last: nothing opens it (the last clearance's)}
    const m = crates(pro)[0] || all().find(q => q.kind === 'crate' && q.lab === pro.labMax && stateOf(q, pro) === 'locked');
    return m ? {n: m.lab, id: m.id, ready: stateOf(m, pro) === 'ready', last: false} : {n: pro.labMax, id: null, ready: false, last: !LFLabs.next(LFLabs.byN(pro.labMax))};
  }
  const next = pro => all().find(m => m.rp > pro.rp && stateOf(m, pro) === 'locked') || null;   // the next reward above you
  function describe(reward) {          // a title and what it holds, for the road and its previews
    const C = CF(), xp = window.LFSave && LFSave.pro ? LFSave.pro.xp : 0, pays = n => LFLevel.credits(n, xp), many = n => LFLevel.cards(n, xp);   // (they all grow with your level)
    if (reward.lab) {
      const L = LFLabs.byN(reward.lab);
      return {title: `Clearance ${reward.lab}: ${L.name}`, kind: 'lab', lines: reward.coins ? [`${pays(reward.coins)} credits`] : []};
    }
    if (reward.construct) return {title: LFBalance.of(reward.construct).name, kind: 'construct', lines: []};
    if (reward.coins) return {title: `${pays(reward.coins)} credits`, kind: 'coins', lines: [`${pays(reward.coins)} credits for upgrades and the shop`]};
    if (reward.cats) { const [s, n] = Object.entries(reward.cats)[0], c = C.catalysts[s].name; return {title: n > 1 ? `${n} ${c}s` : c, kind: 'cats', lines: [`${n * LFMastery.worth(s)} XP for a construct of your choice`]}; }
    if (reward.bundle) { const n = LFRewards.atomsIn(reward.bundle, xp); return {title: `${n} points`, kind: 'bundle', lines: [`${n} class points`]}; }
    if (reward.case) {
      const K = C.cases[reward.case], lines = [...Object.entries(K.cards).map(([rar, c]) => `${c.p < 1 ? `A ${Math.round(c.p * 100)}% chance of ` : ''}${[...new Set(c.n.map(many))].join('–')} ${LFBalance.RARITIES[rar].name} cards`), `${K.elements.map(many).join('–')} atoms`, `${pays(K.coins[0])}–${pays(K.coins[1])} credits`];
      for (const [s, n] of Object.entries(K.cats || {})) lines.push(`${[...new Set(n)].join('–')} ${C.catalysts[s].name}${n[1] > 1 ? 's' : ''}`);
      if (K.bucks) lines.push(`A ${Math.round(K.bucks.p * 100)}% chance of ${K.bucks.n[0]}–${K.bucks.n[1]} ${LF_CONFIG.premium}`);
      return {title: K.name, kind: 'case', tier: reward.case, lines};
    }
    return {title: 'Reward', kind: 'coins', lines: []};
  }
  return {all, byId, stateOf, ready, crates, crate, next, describe};
})();
