// Plays the whole climb, from the end of training to the last clearance, with the game's own rules (js/config.js, js/balance.js, js/core),
// and prints where a player stands as each clearance opens: their level, every card's, what they have had out of cases and what an upgrade
// costs by then. For tuning: the rarities should rise together, and neither cards nor credits should be all that holds you back.
// Nothing is drawn and no game is opened. Usage: node tools/progress-sim.mjs [players 60] [win rate 0.55] [matches a day 8]
import fs from 'fs';
import path from 'path';
import vm from 'vm';
import { fileURLToPath, pathToFileURL } from 'url';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
export function rules() {              // the game's rules alone, in a world of their own
  const w = {console, Math, Date, JSON, Object, Array, Number, String, Set, Map, Infinity, isFinite}; w.window = w; vm.createContext(w);
  for (const f of ['config', 'balance', 'core/slots', 'core/labs', 'core/level', 'core/rarity', 'core/rating', 'core/pass', 'core/daily', 'core/inventory', 'core/milestones', 'core/looks', 'core/rewards', 'core/deals', 'core/ranked', 'core/botskill', 'core/matchmaking'])
    vm.runInContext(fs.readFileSync(path.join(root, 'js', f + '.js'), 'utf8'), w, {filename: f});
  return w;
}
export function play(w, {win = 0.55, perDay = 8, rnd = Math.random, maxMatches = 6000, at = null} = {}) {   // at(clearance, pro, inv): as each one opens (tools/case-worth.mjs)
  const {LF_CONFIG: C, LFBalance: B, LFLabs, LFLevel, LFRarity: R, LFInventory: I, LFMilestones: M, LFRewards, LFDeals, LFDaily, LFPass, LFRanked} = w;
  const cards = {}; B.build(B.defaults(), cards, {});
  const craft = B.ids(), pro = {id: 'p' + rnd(), rp: 0, best: 0, labMax: 1, xp: 0, coins: C.coins.tutorial + 300, bucks: 0, cases: [], nextCase: 1, opened: [], claimed: {}, promoted: {}, promo: [], won: [], settled: [], history: [], recent: [], live: null, last: null, skins: [], songs: [], looks: {v: 1, own: [], fresh: [], first: 0, tip: ''},
    stats: {matches: 0, wins: 0, losses: 0, draws: 0, streak: 0, bestStreak: 0}, daily: null, pass: null, deals: null};
  const inv = {mats: Object.fromEntries(['Na', 'Cl', 'Si', 'O', 'H', 'F', 'C', 'Ag', 'Li'].map(m => [m, 0])), spare: Object.fromEntries(craft.map(k => [k, 0])), lvl: R.starts(craft), bp: {}, own: {spear: 1, wall: 1, crawler: 1}, cards, craft};
  const log = [], got = {small: 0, large: 0, advanced: 0}, cardsOf = {Standard: 0, Variant: 0, Prime: 0, Hyper: 0}; let spent = 0, free = 0;
  const have = k => { const n = R.atoms(k), need = cards[k].need; return inv.spare[k] + Math.min(...Object.keys(need).map(m => Math.floor(inv.mats[m] / (need[m] * n)))); };
  const open = () => { while (pro.cases.length) { const g = LFRewards.openCase(pro, inv, pro.cases[0].id, pro.labMax); got[g.case.tier]++; for (const k in g.cards) cardsOf[B.of(k).rarity] += g.cards[k]; } };
  const lift = () => { const you = LFLevel.of(pro.xp).level; for (const k of craft) if (inv.own[k]) { const l = R.lift(k, inv.lvl[k], you); free += l - inv.lvl[k]; inv.lvl[k] = l; } };   // (none far behind your level)
  const make = () => { for (const k of I.open(inv, pro.labMax, pro.best)) { inv.own[k] = 1; for (const m in cards[k].need) inv.mats[m] -= cards[k].need[m]; } lift(); };   // (a blueprint and its atoms: made at once)
  const buys = () => {                  // upgrades, the one that leads to the lowest level first; a player saves up for it if they can't pay it yet (a Hyper's ten levels cost a lot at once)
    for (;;) {
      const ok = craft.filter(k => inv.own[k] && have(k) >= R.need(k, inv.lvl[k])).sort((a, b) => R.next(a, inv.lvl[a]) - R.next(b, inv.lvl[b]));
      const k = ok[0]; if (!k || R.coins(k, inv.lvl[k]) > pro.coins) return ok.length;
      const lv = inv.lvl[k], need = R.need(k, lv), own = Math.min(need, inv.spare[k]), n = R.atoms(k);
      pro.coins -= R.coins(k, lv); spent += R.coins(k, lv); inv.spare[k] -= own; for (const m in cards[k].need) inv.mats[m] -= cards[k].need[m] * n * (need - own);
      pro.xp += R.rp(k, lv); inv.lvl[k] = R.next(k, lv); lift();
    }
  };
  let day = new Date(2027, 0, 1), waitCards = 0, waitCoins = 0, n = 0;
  const snap = () => { const l = LFLevel.of(pro.xp).level, o = {}; for (const k of craft) if (inv.own[k]) (o[B.of(k).rarity] = o[B.of(k).rarity] || []).push(inv.lvl[k]);
    const lvs = craft.filter(k => inv.own[k]).map(k => inv.lvl[k]);
    log.push({lab: pro.labMax, matches: n, level: l, xp: pro.xp, low: Math.min(...lvs), high: Math.max(...lvs), free, mean: (a => a.reduce((x, y) => x + y, 0) / a.length)(craft.filter(k => inv.own[k]).map(k => inv.lvl[k])), hp: LFLevel.hp(l), lv: Object.fromEntries(Object.entries(o).map(([r, a]) => [r, a.reduce((x, y) => x + y, 0) / a.length])), coins: pro.coins, got: Object.assign({}, got), cards: Object.assign({}, cardsOf), short: waitCoins / Math.max(1, waitCoins + waitCards), win: LFLevel.credits(C.coins.win, pro.xp)}); waitCards = waitCoins = 0; };
  snap();
  while (n < maxMatches && pro.labMax < C.labs.length) {
    day = new Date(day.getFullYear(), day.getMonth(), day.getDate() + 1);
    LFDaily.claim(pro, inv, pro.labMax, day); LFDeals.today(pro, inv, pro.labMax, day); LFDeals.take(pro, inv, 0, pro.labMax, day); open();
    for (let i = 0; i < perDay && pro.labMax < C.labs.length; i++) {
      const was = pro.labMax; LFRanked.settle(pro, LFRanked.begin(pro, {name: 'x'}), rnd() < win ? 'win' : 'loss'); n++;
      make(); for (const m of [...M.ready(pro), ...M.crates(pro)]) LFRewards.claim(pro, inv, m.id, pro.labMax);
      for (let t = 1; t <= C.pass.tiers.length; t++) LFPass.claim(pro, inv, 'f', t, pro.labMax);
      open(); if (buys()) waitCoins++; else waitCards++;   // what holds them back now: credits (the cards are there), or cards
      if (pro.labMax > was) { snap(); if (at) at(pro.labMax, pro, inv); }
    }
    const D = pro.deals; if (D) D.list.forEach((d, i) => { if (i && d.price <= pro.coins * 0.4) LFDeals.take(pro, inv, i, pro.labMax, day); }); buys();   // and a deal, with credits to spare
  }
  return log;
}
if (import.meta.url === pathToFileURL(process.argv[1] || '').href) {
  const w = rules(), N = +process.argv[2] || 60, win = +process.argv[3] || 0.55, perDay = +process.argv[4] || 8, runs = Array.from({length: N}, () => play(w, {win, perDay}));
  const avg = (lab, f) => { const a = runs.map(r => r.find(s => s.lab === lab)).filter(Boolean).map(f).filter(x => x != null); return a.length ? a.reduce((x, y) => x + y, 0) / a.length : null; }, f = (x, d = 1) => x == null ? '—' : x.toFixed(d);
  console.log(`${N} players, ${win * 100}% of matches won, ${perDay} a day`);
  console.table(w.LF_CONFIG.labs.map(l => ({clearance: l.n, matches: f(avg(l.n, s => s.matches), 0), level: f(avg(l.n, s => s.level)), cards: f(avg(l.n, s => s.mean)), health: f(avg(l.n, s => s.hp), 0),
    ...Object.fromEntries(['Standard', 'Variant', 'Prime', 'Hyper'].map(r => [r, f(avg(l.n, s => s.lv[r]))])), 'cases S/L/A': ['small', 'large', 'advanced'].map(t => f(avg(l.n, s => s.got[t]), 0)).join('/'),
    'cards S/V/P/H': ['Standard', 'Variant', 'Prime', 'Hyper'].map(r => f(avg(l.n, s => s.cards[r]), 0)).join('/'), credits: f(avg(l.n, s => s.coins), 0), 'a win pays': f(avg(l.n, s => s.win), 0), 'held by credits': f(100 * avg(l.n, s => s.short), 0) + '%'})));
}
