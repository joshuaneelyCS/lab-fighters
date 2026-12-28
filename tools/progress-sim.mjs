// Plays the whole climb of Alpha 2.0, from the first match to the last clearance, with the game's own rules (js/config.js, js/balance.js, js/core), and prints where a player stands
// as each clearance opens: their level, their cards' levels, and which holds them back, XP or points. For tuning: the two should take turns, and a ranked bot's level
// (matchmaking.botLevels) should be about the player's. Nothing is drawn and no game is opened. Usage: node tools/progress-sim.mjs [players 60] [win rate 0.55] [matches a day 8] [cards drawn a match 22]
import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { fileURLToPath, pathToFileURL } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
export function rules() {              // the game's rules alone, in a world of their own
  const w = {console, Math, Date, JSON, Object, Array, Number, String, Set, Map, Infinity, isFinite}; w.window = w; vm.createContext(w);
  for (const f of ['config', 'core/classes', 'balance', 'core/labs', 'core/mastery', 'core/level', 'core/rarity', 'core/rating', 'core/pass', 'core/daily', 'core/inventory', 'core/milestones', 'core/looks', 'core/rewards', 'core/deals', 'core/ranked', 'core/botskill', 'core/matchmaking'])
    vm.runInContext(fs.readFileSync(path.join(root, 'js', f + '.js'), 'utf8'), w, {filename: f});
  return w;
}
export function play(w, {win = 0.55, perDay = 8, uses = 22, rnd = Math.random, maxMatches = 3000} = {}) {
  const {LF_CONFIG: C, LFBalance: B, LFClass, LFLevel, LFRarity: R, LFMastery: X, LFInventory: I, LFMilestones: M, LFRewards, LFDeals, LFDaily, LFPass, LFRanked} = w;
  const cards = {}; B.build(B.defaults(), cards, {});
  const craft = LFClass.BASICS.map(b => b.id).concat(B.ids().filter(k => !['spear', 'wall', 'mirror', 'beast', 'trap'].includes(k))), deck = LFClass.START.slice(), pro = {id: 'p' + rnd(), rp: 0, best: 0, labMax: 1, xp: 0, coins: C.coins.tutorial, bucks: 0, cases: [], nextCase: 1, opened: [], claimed: {}, promoted: {}, promo: [], won: [], settled: [], history: [], recent: [], live: null, last: null, skins: [], songs: [], looks: {v: 1, own: [], fresh: [], first: 0, picked: []},
    stats: {matches: 0, wins: 0, losses: 0, draws: 0, streak: 0, bestStreak: 0}, daily: null, pass: null, deals: null};
  const inv = {mats: Object.fromEntries(LFClass.CLASSES.map(c => [c.id, 0])), cats: {}, spare: {}, lvl: R.starts(craft), bp: {}, own: Object.fromEntries(deck.map(k => [k, 1])), deck, cards, craft}, xp = Object.fromEntries(deck.map(k => [k, 0]));
  const like = deck.map(() => 0.5 + rnd()), sum = like.reduce((a, b) => a + b, 0), log = [], evo = {}; let n = 0, byXp = 0, byPts = 0, points = 0, played = 0, poured = 0, day = new Date(2027, 0, 1);
  const open = () => { while (pro.cases.length) LFRewards.openCase(pro, inv, pro.cases[0].id, pro.labMax); };
  const up = () => { for (let any = true; any;) { any = false; for (const k of deck.slice().sort((a, b) => inv.lvl[a] - inv.lvl[b])) { const lv = inv.lvl[k], c = B.of(k).cls;
    if (xp[k] >= X.need(lv) && inv.mats[c] >= X.points(lv)) { xp[k] -= X.need(lv); inv.mats[c] -= X.points(lv); points += X.points(lv); pro.xp += R.rp(k, lv); inv.lvl[k]++; any = true; } } } };
  const pour = () => {                  // a Catalyst goes to the lowest card that only wants for XP, the smallest that will do first
    for (const s of ['small', 'large', 'advanced']) while (inv.cats[s] > 0) { const k = deck.filter(k => xp[k] < X.need(inv.lvl[k])).sort((a, b) => inv.lvl[a] - inv.lvl[b])[0]; if (!k) return; inv.cats[s]--; xp[k] += X.worth(s); poured += X.worth(s); up(); } };
  const shop = () => {                  // credits go on points of the class that holds most of them back
    for (;;) { const short = deck.filter(k => xp[k] >= X.need(inv.lvl[k]) && inv.mats[B.of(k).cls] < X.points(inv.lvl[k])).map(k => B.of(k).cls); if (!short.length) break;
      const it = C.shop.find(s => s.id === 'kit-' + short[0]); if (pro.coins < LFLevel.price(it.price, pro.xp)) return; pro.coins -= LFLevel.price(it.price, pro.xp); I.grant(pro, inv, {mats: it.mats}); up(); }
    for (let i = 0; i < 3 && pro.coins > 6000; i++) { const it = C.shop.filter(s => s.cats && s.price < pro.coins / 3).pop(); if (!it) return; pro.coins -= LFLevel.price(it.price, pro.xp); I.grant(pro, inv, {cats: it.cats}); pour(); } };   // (and what is left over on Catalysts)
  const mean = () => deck.reduce((t, k) => t + inv.lvl[k], 0) / deck.length, snap = () => log.push({lab: pro.labMax, matches: n, level: LFLevel.of(pro.xp).level, mean: mean(), top: Math.max(...deck.map(k => inv.lvl[k])), hp: LFLevel.hp(LFLevel.of(pro.xp).level), byXp, byPts, points, coins: pro.coins, left: I.count({mats: inv.mats}), played, poured, evo: Object.assign({}, evo)});
  snap();
  while (n < maxMatches && pro.labMax < C.labs.length) {
    day = new Date(day.getFullYear(), day.getMonth(), day.getDate() + 1);
    LFDaily.claim(pro, inv, pro.labMax, day); LFDeals.today(pro, inv, pro.labMax, day); LFDeals.take(pro, inv, 0, pro.labMax, day); open(); pro.coins += 1100 * 0.6;   // (and most of the day's goals)
    for (let i = 0; i < perDay && pro.labMax < C.labs.length; i++) {
      const was = pro.labMax, won = rnd() < win, foe = won ? LFLevel.of(pro.xp).level : 0; LFRanked.settle(pro, LFRanked.begin(pro, {name: 'x'}), won ? 'win' : 'loss'); n++;
      deck.forEach((k, j) => { const e = X.earned(Math.round(uses * like[j] / sum * (0.6 + 0.8 * rnd())), foe); xp[k] += e; played += e; });   // (opponents are at your level: matchmaking.js)
      I.open(inv, pro.labMax, pro.best); for (const m of [...M.ready(pro), ...M.crates(pro)]) LFRewards.claim(pro, inv, m.id, pro.labMax);
      for (let t = 1; t <= C.pass.tiers.length; t++) LFPass.claim(pro, inv, 'f', t, pro.labMax);
      open(); up(); pour(); shop();
      for (const k of deck) { if (xp[k] < X.need(inv.lvl[k])) byXp++; else byPts++; }
      for (const lv of [25, 50, 75]) if (!evo[lv] && deck.some(k => inv.lvl[k] >= lv)) evo[lv] = n;
      if (pro.labMax > was) snap();
    }
  }
  return log;
}
if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const w = rules(), N = +process.argv[2] || 60, win = +process.argv[3] || 0.55, perDay = +process.argv[4] || 8, uses = +process.argv[5] || 22, runs = Array.from({length: N}, () => play(w, {win, perDay, uses}));
  const avg = (lab, f) => { const a = runs.map(r => r.find(s => s.lab === lab)).filter(Boolean).map(f).filter(x => x != null); return a.length ? a.reduce((x, y) => x + y, 0) / a.length : null; }, f = (x, d = 1) => x == null ? '—' : x.toFixed(d);
  console.log(`${N} players, ${win * 100}% of matches won, ${perDay} a day, ${uses} cards drawn a match`);
  console.table(w.LF_CONFIG.labs.map(l => ({clearance: l.n, matches: f(avg(l.n, s => s.matches), 0), level: f(avg(l.n, s => s.level)), 'their cards': f(avg(l.n, s => s.mean)), 'best card': f(avg(l.n, s => s.top)), health: f(avg(l.n, s => s.hp), 0),
    'held by points': f(100 * avg(l.n, s => s.byPts / Math.max(1, s.byPts + s.byXp)), 0) + '%', 'points spent': f(avg(l.n, s => s.points), 0), 'points left': f(avg(l.n, s => s.left), 0), 'XP from Catalysts': f(100 * avg(l.n, s => s.poured / Math.max(1, s.poured + s.played)), 0) + '%', credits: f(avg(l.n, s => s.coins), 0)})));
  const last = runs.map(r => r[r.length - 1].evo); console.log('first evolution after', [25, 50, 75].map(lv => { const a = last.map(e => e[lv]).filter(Boolean); return `${lv}: ${a.length ? (a.reduce((x, y) => x + y, 0) / a.length).toFixed(0) + ' matches' : 'never'}`; }).join(', '));
}
