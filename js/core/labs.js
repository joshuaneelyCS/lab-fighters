// Laboratories: which lab a rating belongs to, the next one, progress between them, and the floor a lab sets.
window.LFLabs = (() => {
  const list = () => LF_CONFIG.labs;
  const byN = n => list().find(l => l.n === n) || list()[0];
  function of(rp) {                     // the lab a rating sits in
    let at = list()[0];
    for (const l of list()) if (rp >= l.min) at = l;
    return at;
  }
  const next = lab => list().find(l => l.n === lab.n + 1) || null;
  function progress(rp) {               // where a rating stands in its lab: 0..1 toward the next one (1 in the last lab)
    const lab = of(rp), nx = next(lab);
    return {lab, next: nx, from: lab.min, to: nx ? nx.min : null, k: nx ? Math.min(1, Math.max(0, (rp - lab.min) / (nx.min - lab.min))) : 1};
  }
  const floor = labMax => LF_CONFIG.rating.floorAtLab ? byN(labMax).min : 0;   // reached a lab: never below its minimum again
  const top = () => list()[list().length - 1];
  return {list, byN, of, next, progress, floor, top};
})();
