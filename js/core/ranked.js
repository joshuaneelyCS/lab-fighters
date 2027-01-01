// Ranked matches: starting one, and settling it exactly once. A settlement records Chemical X and coins, your
// statistics and history, the same Chemical X into the Bad Pass, any clearance you reached (its reward paid once) and the milestones you reached.
// The caller saves straight after; settling the same match again just returns what it gave the first time.
window.LFRanked = (() => {
  const slim = o => ({id: o.id, name: o.name, icon: o.icon, rp: o.rp, lab: o.lab, personality: o.personality, tier: o.tier, ai: !!o.ai, cele: o.cele, skin: o.skin, card: o.card, entrance: o.entrance, vic: o.vic});
  function begin(pro, opp) {
    const id = 'm' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    pro.live = {id, opp: slim(opp), t: Date.now()};
    pro.recent = pro.recent.concat(opp.name).slice(-LF_CONFIG.matchmaking.recent);
    return id;
  }
  // result: 'win' | 'loss' | 'draw'; o: {abandoned?: true, opp?: (when there is no live match: dev tools)}
  function settle(pro, id, result, o = {}) {
    if (pro.settled.includes(id)) return pro.last && pro.last.id === id ? pro.last : null;   // never paid out twice
    const live = pro.live && pro.live.id === id ? pro.live : null, opp = live ? live.opp : o.opp ? slim(o.opp) : null;
    const S = pro.stats, r = LFRating.change(result, {rp: pro.rp, labMax: pro.labMax});
    const coins = LFLevel.credits(LFRating.coins(result), pro.xp), coins0 = pro.coins, best0 = pro.best, lab0 = LFLabs.of(pro.rp).n, labMax0 = pro.labMax;
    pro.rp = r.after; pro.best = Math.max(pro.best, pro.rp); pro.coins += coins;
    S.matches++;
    if (result === 'win') { S.wins++; S.streak++; S.bestStreak = Math.max(S.bestStreak, S.streak); }
    else { if (result === 'loss') S.losses++; else S.draws++; S.streak = 0; }
    const {promoted, promoCoins} = promote(pro);
    const pass = window.LFPass ? LFPass.earn(pro, o.abandoned ? 0 : r.delta) : null;   // what it put in your flask goes into the Bad Pass too
    const reached = LFMilestones.all().filter(m => m.kind === 'step' && m.rp > best0 && m.rp <= pro.best).map(m => m.id);
    const rec = {id, t: Date.now(), result, abandoned: !!o.abandoned, opp,
      rp: {before: r.before, after: r.after, delta: r.delta, base: r.base, floor: r.floor, floored: r.floored},
      coins: {earned: coins, promo: promoCoins, before: coins0, after: pro.coins}, lab: {before: lab0, after: LFLabs.of(pro.rp).n}, promoted, reached, pass};
    pro.history.unshift({id, t: rec.t, res: result, opp: opp ? opp.name : 'Opponent', oppRp: opp ? opp.rp : 0, ai: opp ? opp.ai : true, rp: pro.rp, d: r.delta, coins: coins + promoCoins, ab: rec.abandoned || undefined});
    pro.history = pro.history.slice(0, LF_CONFIG.save.history);
    pro.settled = pro.settled.concat(id).slice(-LF_CONFIG.save.settled);
    if (live) { pro.live = null; if (window.LFCount) LFCount.match(live.opp.ai); }   // (js/net/count.js)
    pro.last = rec;
    return rec;
  }
  function promote(pro) {              // every clearance your Chemical X has crossed into (normally one): its floor, and its reward, once
    const promoted = [];
    let promoCoins = 0;
    for (let n = pro.labMax + 1; n <= LFLabs.of(pro.rp).n; n++) {
      pro.labMax = n; promoted.push(n);
      if (!pro.promoted[n]) { const c = LFLevel.credits(LF_CONFIG.coins.promotion, pro.xp); pro.promoted[n] = Date.now(); pro.coins += c; promoCoins += c; pro.claimed['lab' + n] = {t: Date.now(), coins: c}; }
      if (!pro.promo.includes(n)) pro.promo.push(n);
    }
    return {promoted, promoCoins};
  }
  // as the game starts: the clearances you have been past the Chemical X of and don't have, each with its reward and its "Clearance granted". For when they come to take
  // less, as on 2027-01-01. The most you ever had counts, as it does for the rewards on the way, and you can't be below a clearance you have
  function catchUp(pro) {
    const n = LFLabs.of(pro.best).n; if (n <= pro.labMax) return null;
    pro.rp = Math.max(pro.rp, LFLabs.byN(n).min);
    return promote(pro);
  }
  return {begin, settle, promote, catchUp};
})();
