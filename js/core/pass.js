// The Bad Pass, the game's battle pass: how far you are, what each tier gives, and handing it out, once each.
// It fills with Chemical X, the liquid of your rank flask: what a ranked match adds there goes in here too, and never comes out
// again. Every LF_CONFIG.pass.need of it is a tier, and Platinum Credits fill the tier you are on (skip). A tier holds two rewards: one in
// the free lane and one in the Bad lane, which is yours once you unlock the pass with Platinum Credits (tiers you passed before count too).
// The record is pro.pass {id, v, xp: how much has gone in, own, got: {'f1': 1, 'b1': 1, ...}}; a new pass (another
// LF_CONFIG.pass.id) starts it afresh. v 2: xp is Chemical X; before that it was points, 100 to a tier (clean() turns them over).
// Nothing here touches the screen or saves: LFProgress does that, and the screen is js/ui/badpass.js.
window.LFPass = (() => {
  const C = () => LF_CONFIG.pass, LANES = {f: 0, b: 1};
  const top = () => C().tiers.length;
  const fresh = () => ({id: C().id, v: 2, xp: 0, own: false, got: {}});
  const cap = () => (top() - 1) * C().need;                  // tier 1 is yours from the start, so the last one is this many points away
  function clean(o) {                 // a record from the save: only this pass's, and only what it could hold
    const n = fresh();
    if (!o || typeof o !== 'object' || o.id !== n.id) return n;
    n.xp = Math.max(0, Math.min(cap(), Math.floor((+o.xp || 0) * (o.v >= 2 ? 1 : C().need / 100)))); n.own = o.own === true;   // (the same tier, as far into it)
    const at = 1 + Math.floor(n.xp / C().need);
    for (const k in o.got && typeof o.got === 'object' ? o.got : {}) { const m = /^([fb])([1-9]\d?)$/.exec(k); if (m && +m[2] <= at && (m[1] === 'f' || n.own)) n.got[k] = 1; }
    return n;
  }
  const rec = pro => pro.pass && pro.pass.id === C().id ? pro.pass : (pro.pass = fresh());
  function at(pro) {                  // {tier, into: points into it, need, max: at the last one, own}
    const r = rec(pro), need = C().need, tier = Math.min(top(), 1 + Math.floor(r.xp / need)), max = tier >= top();
    return {tier, into: max ? need : r.xp - (tier - 1) * need, need, max, top: top(), own: r.own};
  }
  const reward = (lane, n) => (C().tiers[n - 1] || [])[LANES[lane]] || null;
  function stateOf(pro, lane, n) {    // 'claimed' | 'ready' | 'shut' (reached, but the Bad lane isn't yours) | 'locked' (not reached)
    const r = rec(pro), rw = reward(lane, n);
    if (r.got[lane + n] && !(rw && rw.skin && !pro.skins.includes(rw.skin))) return 'claimed';   // (a tier claimed when it held something else still owes you the robot colour it holds now)
    if (at(pro).tier < n) return 'locked';
    if (lane === 'b' && !r.own) return 'shut';
    return rw && rw.skin && pro.skins.includes(rw.skin) ? 'claimed' : 'ready';   // (a colour you have already, from a tier that held it before or a gift: nothing left to hand over)
  }
  function ready(pro) {               // how many rewards wait to be claimed
    let k = 0; const t = at(pro).tier;
    for (let n = 1; n <= t; n++) for (const l in LANES) if (reward(l, n) && stateOf(pro, l, n) === 'ready') k++;
    return k;
  }
  function earn(pro, n) {             // what a ranked match put in your flask (nothing, if it took some out). {gained, from, to: the tier before and after}
    const r = rec(pro), from = at(pro).tier, was = r.xp;
    r.xp = Math.min(cap(), r.xp + Math.max(0, Math.floor(+n || 0)));
    return {gained: r.xp - was, from, to: at(pro).tier};
  }
  function buy(pro) {                 // the Bad lane, for Platinum Credits
    const r = rec(pro);
    if (r.own || pro.bucks < C().price) return false;
    pro.bucks -= C().price; r.own = true;
    return true;
  }
  function fillCost(pro) { const a = at(pro); return a.max ? 0 : Math.ceil(C().fill * (a.need - a.into) / a.need); }   // Platinum Credits for what the tier you are on still lacks
  function fill(pro) {                // fills it, and you are on the next. {cost, from, to}, or null
    const r = rec(pro), from = at(pro), cost = fillCost(pro);
    if (from.max || pro.bucks < cost) return null;
    pro.bucks -= cost; r.xp += from.need - from.into;
    return {cost, from: from.tier, to: at(pro).tier};
  }
  function claim(pro, inv, lane, n, labN) {   // {reward, got, case, skin}, or null when it isn't there to claim
    const rw = reward(lane, n), k = lane + n;
    if (!rw || stateOf(pro, lane, n) !== 'ready') return null;
    const I = LFInventory, out = {reward: rw, lane, n};
    if (rw.coins || rw.bucks) out.got = {coins: LFLevel.credits(rw.coins, pro.xp), bucks: rw.bucks || 0, mats: {}, bp: []};
    else if (rw.bundle) out.got = {coins: 0, mats: I.rollElements(LF_CONFIG.bundles[rw.bundle] || LF_CONFIG.bundles.elements, inv, labN, I.rng(pro.id + ':pass' + C().id + ':' + k)), bp: []};
    else if (rw.case) out.case = LFRewards.addCase(pro, rw.case, 'pass:' + k);
    else if (rw.skin) { out.skin = (LF_CONFIG.skins || []).find(s => s.id === rw.skin) || null; if (out.skin && !pro.skins.includes(rw.skin)) pro.skins.push(rw.skin); }
    if (out.got) I.grant(pro, inv, out.got);
    rec(pro).got[k] = 1;
    return out;
  }
  return {fresh, clean, at, reward, stateOf, ready, earn, buy, fillCost, fill, claim};
})();
