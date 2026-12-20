// Lab clearances (LF_CONFIG.labs): which one an amount of Chemical X opens, the next one, progress between them, and the floor each sets.
window.LFLabs = (() => {
  const list = () => LF_CONFIG.labs;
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
  const withCard = k => list().find(l => l.cards.includes(k)) || null;   // the clearance that opens a card
  return {list, byN, of, next, progress, climb, floor, top, withCard};
})();
