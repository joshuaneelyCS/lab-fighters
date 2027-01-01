// Lab clearances (LF_CONFIG.labs): which one an amount of Chemical X opens, the next one, progress between them, and the floor each sets.
// A construct switched off in the balance (its `on` in js/balance.js) isn't in the game at all (the owner, 2027-01-01: "when I turn off a card, I don't want it to show up"): no clearance
// shows or opens it, and no list, reward, deal, goal or bot has it. index.html says which those are (rule); here(k) is what everything asks. Whoever has one keeps it in the save, its level
// and its cards too, for when it is switched on again.
window.LFLabs = (() => {
  const list = () => LF_CONFIG.labs;
  let isIn = () => true;
  const here = k => !!isIn(k), rule = f => { isIn = f; }, cards = lab => lab.cards.filter(here);   // cards: a clearance's own, those that are in the game
  const byN = n => list().find(l => l.n === n) || list()[0];
  function of(rp) {                     // the clearance this much Chemical X has opened
    let at = list()[0];
    for (const l of list()) if (rp >= l.min) at = l;
    return at;
  }
  const next = lab => list().find(l => l.n === lab.n + 1) || null;
  function progress(rp) {               // how far this much is toward the next clearance: 0..1 (1 in the last one)
    const lab = of(rp), nx = next(lab);
    return {lab, next: nx, from: lab.min, to: nx ? nx.min : null, k: nx ? Math.min(1, Math.max(0, (rp - lab.min) / (nx.min - lab.min))) : 1};
  }
  // a number that climbs with the clearances: ranges {clearance: [as it opens, as the next one does]}, read at this much Chemical X. end: where the last clearance's range ends, as nothing opens after it
  function climb(rp, ranges, end) {
    const lab = of(rp), nx = next(lab), [lo, hi] = ranges[lab.n] || [1, 1], k = Math.max(0, Math.min(1, (rp - lab.min) / ((nx ? nx.min : end) - lab.min)));
    return {lo, hi, at: lo + (hi - lo) * k};
  }
  const floor = labMax => LF_CONFIG.rating.floorAtLab ? byN(labMax).min : 0;   // a clearance once open is never lost
  const top = () => list()[list().length - 1];
  // what a clearance opens, [{k: a card, at: the Chemical X it takes}]: its own cards as you reach it, and those among its milestones ({construct}) on the way through it. (all: the switched off ones too)
  const opens = (lab, all) => lab.cards.map(k => ({k, at: lab.min})).concat((LF_CONFIG.milestones[lab.n] || []).filter(m => m[1].construct).map(([at, r]) => ({k: r.construct, at}))).filter(o => all || here(o.k));
  const constructs = (rp = Infinity, all = false) => list().flatMap(l => opens(l, all)).filter(o => o.at <= rp).map(o => o.k);   // every card this much Chemical X has opened, in the order they come
  const withCard = k => list().find(l => opens(l).some(o => o.k === k)) || null;   // the clearance that opens a card
  const opensAt = k => { for (const l of list()) for (const o of opens(l)) if (o.k === k) return o.at; return null; };   // the Chemical X that opens it (null: nothing does)
  return {here, rule, cards, list, byN, of, next, progress, climb, floor, top, opens, constructs, withCard, opensAt};
})();
