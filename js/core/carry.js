// A save from before the eight classes (2026-12-28), carried over. Every tester had one: levels, cards and atoms of constructs that are not in play now, credits on a tenth of the scale, and
// a level counted another way. Nobody starts over: you meet the opponents you met before, as strong against them as you were.
//
//   LFCarry.over(o, n, pro)    o: the old save's ob, n: the new one made from it (index.html, loadOb), pro: its progression record. Changes n and pro, once: from then on the save says v 10
//     your level     the level the new game has where the old one had yours (LEVELS: what a player usually has at each clearance, then and now)
//     n.head         {xp, pts}: what is waiting for your four constructs until you choose your specialization: they start as far on as your level makes them, and with these points of their class
//     n.was          everything the old ob held, kept as it was: nothing is thrown away, should those constructs come back
//     credits        worth what they were: a win paid 30 at level 1 and more with every level, and pays 300 at all of them now. Never fewer than you had
//   LFCarry.lift(kit, xp)      the levels a class's four constructs have when all your RP went into them, evenly: {id: level}
// Pure rules: nothing here saves or touches the screen.
window.LFCarry = (() => {
  const WAS = {xp: [20, 80, 160, 300, 500, 750, 1000, 1200, 1400, 1700, 2100, 2600, 3000, 3400, 3700, 3900, 4300, 4500], step: 200, pay: 1.8, win: 30, top: 99};   // the old game's own numbers
  const LEVELS = [[1, 1], [5, 20], [8, 35], [10, 47], [12, 58], [13, 70], [14, 80], [15, 88], [16, 95], [17, 98], [18, 99]];   // an old level, and the same one now (matchmaking.botLevels, of both)
  const WORTH = {Standard: 1, Variant: 3, Prime: 7, Hyper: 20}, MOST = 1500;   // class points for a card that was never used up (an atom: 1), and the most of them there are
  const n0 = v => Math.max(0, Math.floor(+v || 0));
  const need = n => n <= WAS.xp.length ? WAS.xp[n - 1] : WAS.xp[WAS.xp.length - 1] + WAS.step * (n - WAS.xp.length);
  function level(xp) {               // the old level, and how far into it: 7.4
    let n = 1, left = n0(xp); while (n < WAS.top && left >= need(n)) left -= need(n++);
    return n >= WAS.top ? n : n + left / need(n);
  }
  function now(old) {                // where that is on the new scale
    const L = LEVELS; if (old >= L[L.length - 1][0]) return L[L.length - 1][1];
    const i = L.findIndex(p => p[0] > old), [a, x] = L[i - 1], [b, y] = L[i];
    return x + (y - x) * (old - a) / (b - a);
  }
  function rp(lv) { let t = 0, n = 1; for (; n < Math.floor(lv); n++) t += LFLevel.need(n); return Math.round(t + (lv - Math.floor(lv)) * LFLevel.need(n)); }
  function points(o) {
    let p = 0; for (const k in o.mats || {}) p += n0(o.mats[k]);
    for (const k in o.cards || {}) p += n0(o.cards[k]) * (WORTH[(LFBalance.of(k) || {}).rarity] || 1);
    return Math.min(MOST, p);
  }
  const credits = (coins, old) => Math.min(9999999, Math.round(n0(coins) * Math.max(1, LF_CONFIG.coins.win / (WAS.win * (1 + WAS.pay * (Math.floor(old) - 1))))));
  function lift(kit, xp) {
    const lv = Object.fromEntries(kit.map(k => [k, 1])); let left = n0(xp);
    for (;;) { const k = kit.reduce((a, b) => lv[b] < lv[a] ? b : a), c = LFLevel.forUpgrade(lv[k] + 1); if (!c || c > left) return lv; left -= c; lv[k]++; }
  }
  function over(o, n, pro) {
    const old = level(pro.xp), to = now(old);
    pro.coins = credits(pro.coins, old); pro.xp = rp(to);
    n.was = JSON.parse(JSON.stringify(o));
    const pts = points(o); if (pro.xp || pts) n.head = {xp: pro.xp, pts};
    return {old, to};
  }
  return {over, lift, level, now, points, credits};
})();
