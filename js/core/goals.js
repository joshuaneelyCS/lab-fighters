// The daily goals: three small ones a day, in the box the present on Home opens (js/ui/daily.js), each paying credits (the owner, 2026-12-25:
// "I do like the daily goals"). New ones at midnight where you are, picked from LF_CONFIG.goals with your own constructs. They count in ranked matches
// (FIGHT), not in practice, the Sandbox or a friend's duel. One finished and not claimed is paid by itself when the new day comes, so nothing is lost.
// The record is pro.goals {day, list: [{k, c?, n, at, coins, paid}]}: k its kind, c its construct, n how many, at how far you are.
// Nothing here touches the screen or saves: LFProgress does that. Every `now` is for tests.
window.LFGoals = (() => {
  const C = () => LF_CONFIG.goals, KINDS = ['draw', 'fight', 'win', 'block', 'mix', 'strong'], int = (v, a, b) => Math.max(a, Math.min(b, Math.floor(+v || 0)));
  const fresh = () => ({day: 0, list: []});
  const clean = o => o && typeof o === 'object' && Array.isArray(o.list) ? {day: int(o.day, 0, 1e7), list: o.list.filter(g => g && KINDS.includes(g.k) && (g.k !== 'draw' || typeof g.c === 'string' && /^[a-z]{2,16}$/.test(g.c))).slice(0, 3)
    .map(g => { const n = int(g.n, 1, 99); return Object.assign({k: g.k}, g.k === 'draw' ? {c: g.c} : {}, {n, at: int(g.at, 0, n), coins: int(g.coins, 0, 1000), paid: !!g.paid}); })} : fresh();
  const rec = pro => pro.goals || (pro.goals = fresh());
  const done = g => g.at >= g.n;
  function roll(pro, own, now) {       // three for a day: one construct to draw, one about matches, one about how you play
    const r = LFInventory.rng(`${pro.id}:goals${LFDaily.day(now)}`), pick = a => a[Math.floor(r() * a.length)], cards = own.filter(k => !C().never.includes(k));
    return C().slots.map((s, i) => { const g = pick(s.of.filter(q => q.k !== 'draw' || cards.length)) || {k: 'fight', n: 3}, o = {k: g.k}; if (g.k === 'draw') o.c = pick(cards); return Object.assign(o, {n: g.n, at: 0, coins: s.coins, paid: false}); });
  }
  // a new day: new goals. What was finished and never claimed is paid now; true when something changed. (A phone's date put back a day or more: today's again)
  function today(pro, own, now) {
    const q = rec(pro), d = LFDaily.day(now); if (q.day === d || q.day === d + 1) return swap(pro, own);
    for (const g of q.list) if (done(g) && !g.paid) pro.coins += LFLevel.credits(g.coins, pro.xp);
    q.day = d; q.list = roll(pro, own, now); return true;
  }
  function swap(pro, own) {            // a construct to draw that has been switched off since (js/core/labs.js: here): another of yours, as far on as you were. True when there was one
    const L = rec(pro).list.filter(g => g.k === 'draw' && !LFLabs.here(g.c)), cards = own.filter(k => !C().never.includes(k)), r = LFInventory.rng(`${pro.id}:goals${rec(pro).day}:swap`); if (!L.length || !cards.length) return false;
    for (const g of L) g.c = cards[Math.floor(r() * cards.length)]; return true;
  }
  const ready = pro => rec(pro).list.filter(g => done(g) && !g.paid).length;
  function claim(pro, i) { const g = rec(pro).list[i]; if (!g || !done(g) || g.paid) return null; const coins = LFLevel.credits(g.coins, pro.xp); g.paid = true; pro.coins += coins; return {goal: g, i, coins}; }

  // ---------- the match going on: what you did in it, put onto the goals when it ends ----------
  let M = {draw: {}, block: 0};
  const start = () => { M = {draw: {}, block: 0}; };
  const drew = k => { M.draw[k] = (M.draw[k] || 0) + 1; }, blocked = () => { M.block++; };
  function end(pro, own, result, o = {}, now) {   // o: {left: your health at the end, 0 to 1; abandoned}
    today(pro, own, now); const m = M; start();
    if (o.abandoned) return;
    for (const g of rec(pro).list) {
      const add = {draw: m.draw[g.c] || 0, fight: 1, win: result === 'win' ? 1 : 0, block: m.block, strong: result === 'win' && o.left >= 0.5 ? 1 : 0}[g.k];
      g.at = Math.min(g.n, g.k === 'mix' ? Math.max(g.at, Object.keys(m.draw).length) : g.at + add);   // (mix: the most in any one match)
    }
  }
  return {fresh, clean, today, ready, claim, done, start, drew, blocked, end, get match() { return M; }};
})();
