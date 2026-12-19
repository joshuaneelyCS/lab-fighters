// Chemical X (pro.rp): what a match's result is worth. Pure functions: no saving, no screens.
window.LFRating = (() => {
  // result: 'win' | 'loss' | 'draw'; p: {rp, labMax} before this match
  function change(result, p) {
    const R = LF_CONFIG.rating;
    const base = result === 'win' ? R.win : result === 'loss' ? -R.win : R.draw;   // a loss takes what the win would have given
    const floor = Math.max(0, LFLabs.floor(p.labMax));
    const after = Math.max(floor, p.rp + base);
    return {before: p.rp, after, delta: after - p.rp, base, floor, floored: after !== p.rp + base};
  }
  const coins = result => LF_CONFIG.coins[result === 'win' ? 'win' : result === 'loss' ? 'loss' : 'draw'];
  return {change, coins};
})();
