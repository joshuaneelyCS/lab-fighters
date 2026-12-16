// Chemical X (pro.rp): what a match's result is worth. Pure functions: no saving, no screens.
window.LFRating = (() => {
  // result: 'win' | 'loss' | 'draw'; p: {rp, labMax, matches} before this match (matches: ranked matches already played)
  function change(result, p) {
    const R = LF_CONFIG.rating, beginner = p.matches < R.beginnerMatches;
    const base = result === 'win' ? (beginner ? R.beginnerWin : R.win) : result === 'loss' ? (beginner ? R.beginnerLoss : R.loss) : R.draw;
    const floor = Math.max(0, LFLabs.floor(p.labMax));
    const after = Math.max(floor, p.rp + base);
    return {before: p.rp, after, delta: after - p.rp, base, floor, beginner, floored: after !== p.rp + base};
  }
  const coins = result => LF_CONFIG.coins[result === 'win' ? 'win' : result === 'loss' ? 'loss' : 'draw'];
  return {change, coins};
})();
