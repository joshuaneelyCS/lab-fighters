// Bot difficulty: how well a bot plays, from the player's Chemical X and the bot's personality.
// It only ever changes how the bot plays (how fast it notices, how accurately it draws and aims, what it knows to do),
// never its damage, health or cooldowns: those are the same rules as yours.
window.LFBotSkill = (() => {
  const D = () => LF_CONFIG.difficulty;
  const PROB = ['block', 'lanePick', 'guard', 'fumble', 'hunt', 'mirror', 'crawl', 'hand', 'ball', 'ballCool', 'laser', 'curve', 'combo', 'keepFree', 'odd', 'wits'];
  function blend(rp) {                 // the anchors either side of rp, mixed by how far along it is: difficulty rises smoothly
    const A = D().anchors;
    if (rp <= A[0].rp) return Object.assign({}, A[0].s);
    for (let i = 1; i < A.length; i++) if (rp < A[i].rp) {
      const a = A[i - 1], b = A[i], k = (rp - a.rp) / (b.rp - a.rp), s = {};
      for (const key of D().keys) s[key] = a.s[key] + (b.s[key] - a.s[key]) * k;
      return s;
    }
    return Object.assign({}, A[A.length - 1].s);
  }
  function tierOf(rp) { let t = D().tiers[0][1]; for (const [at, name] of D().tiers) if (rp >= at) t = name; return t; }
  function tidy(s) {                   // probabilities in 0..1, ranges the right way round, whole walls
    for (const k of PROB) s[k] = Math.max(0, Math.min(1, s[k] || 0));
    s.walls = Math.max(0, Math.round(s.walls));
    if (s.react1 < s.react0) s.react1 = s.react0;
    if (s.gap1 < s.gap0) s.gap1 = s.gap0;
    s.pen = Math.max(0.8, s.pen); s.think = Math.max(0, s.think); s.rest = Math.max(0, s.rest || 0);
    return s;
  }
  // A personality's way to play goes with its numbers (s.style, s.play, s.focus, s.swap), so that whatever keeps a bot's skill keeps that too: a rematch, a match
  // taken up again. The fight reads it there (index.html: botPlan); a bot without one (training, the Sandbox) plays each card by the numbers alone
  function personalize(s, p) {
    const P = D().personalities[p]; if (!P) return s;
    for (const k in P.mul) if (k in s) s[k] *= P.mul[k];
    for (const k in P.add) if (k in s) s[k] += P.add[k];
    if (P.play) { s.style = p; s.play = Object.assign({}, P.play); s.focus = P.focus; if (P.swap) s.swap = P.swap.slice(); }
    return s;
  }
  // matches: ranked matches the player has played (the first few are gentler)
  function forPlayer(rp, personality = 'balanced', matches = 99) {
    const s = personalize(blend(rp), personality), N = D().newcomer;
    if (matches < N.matches) {
      s.block *= N.block; s.gap0 *= N.gap; s.gap1 *= N.gap; s.rest *= N.gap; s.react0 *= N.react; s.react1 *= N.react; s.aimErr *= N.aimErr;
    }
    return tidy(s);
  }
  function training(n, lost = 0) {     // training's match n (1..4); lost: how many times in a row you have lost it, each easing it a little
    const T = D().training, s = Object.assign({}, T[Math.max(1, Math.min(4, n | 0))]), e = T.ease, k = Math.min(3, Math.max(0, lost | 0));
    for (const key in e) for (const q of key === 'gap' || key === 'react' ? [key + '0', key + '1'] : [key]) s[q] *= e[key] ** k;
    return tidy(s);
  }
  const met = [];                      // the last few, so that bot after bot plays another way
  // has: how likely this bot has a card at all, 0 to 1 (js/core/matchmaking.js by its clearance; practice: the ones you own)
  function pickPersonality(has = () => 1, rand = Math.random) {
    const P = D().personalities, one = p => p.any ? 1 - p.any.reduce((q, k) => q * (1 - has(k)), 1) : (p.key || []).reduce((q, k) => q * has(k), 1);
    const all = Object.keys(P).map(k => [k, P[k].odds * one(P[k])]).filter(q => q[1] > 0), fresh = all.filter(q => !met.includes(q[0])), from = fresh.length ? fresh : all;
    let r = rand() * from.reduce((a, q) => a + q[1], 0), got = 'balanced';
    for (const [k, w] of from) { got = k; if (r < w) break; r -= w; }
    met.push(got); while (met.length > D().personalityAgain) met.shift();
    return got;
  }
  return {blend, tierOf, forPlayer, training, pickPersonality, personalities: () => Object.keys(D().personalities), tiers: () => D().tiers.map(t => t[1])};
})();
