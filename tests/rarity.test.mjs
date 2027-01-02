// Checks of the card rarities (the owner, 2026-12-18): the level each starts at, that every upgrade is one level and they rise together with yours (2027-01-01), what the
// specimen cases hold of each, and credits that keep up with what upgrades cost. First the rules alone (js/balance.js, js/core/rarity.js), then in the game.
// Usage: node tests/rarity.test.mjs [index.html]   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import { rules, play } from '../tools/progress-sim.mjs';
import { worth } from '../tools/case-worth.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.resolve(process.argv[2] || new URL('../index.html', import.meta.url).pathname);
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${!ok && detail !== '' ? '  — ' + JSON.stringify(detail) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms)), sum = a => a.reduce((x, y) => x + y, 0);

// ---------- 1. the rules ----------
const w = rules(), { LFBalance: B, LFRarity: R, LFLevel: L, LFRewards: W, LF_CONFIG: C } = w, RR = B.RARITIES, list = Object.values(RR);
const of = r => B.ids().find(k => B.of(k).rarity === r);
check('four rarities and a secret one, from the commonest to the rarest', Object.keys(RR).join() === 'Standard,Variant,Prime,Hyper,Secret' && list.every((r, i) => r.rank === i) && list.filter(r => r.secret).length === 1);
check('they start at levels 1, 3, 7 and 10', JSON.stringify(['Standard', 'Variant', 'Prime', 'Hyper'].map(r => RR[r].start)) === '[1,3,7,10]');
check('every construct has one of them; the Water Bear is a Standard', B.ids().every(k => RR[B.of(k).rarity]) && B.of('bear').rarity === 'Standard', B.ids().map(k => [k, B.of(k).rarity]));
check('white, blue, yellow and pink', new Set(list.map(r => r.col)).size === 5 && list.every(r => /^#[0-9a-f]{6}$/.test(r.col) && /^\d+,\d+,\d+$/.test(r.rgb)));
const V = of('Variant'), P = of('Prime'), S = of('Standard'), Y = of('Hyper');
check('the Gravity 8 Ball is a Hyper (the owner, 2026-12-18), and so are the Tree Wall and Hazard Puffs; six others changed on 2026-12-22 (the owner)', B.ids().filter(k => B.of(k).rarity === 'Hyper').join() === 'well,tree,puffs' && ['bunny', 'disco', 'elytra', 'duplicator', 'octo', 'rift'].map(k => B.of(k).rarity).join() === 'Standard,Standard,Variant,Variant,Prime,Prime', Y);
check('an upgrade is one level on every card (the owner, 2027-01-01): 1 2 3, 3 4 5, 7 8 9, 10 11 12', JSON.stringify([S, V, P, Y].map(k => { const a = [RR[B.of(k).rarity].start]; while (a.length < 3) a.push(R.next(k, a.at(-1))); return a; })) === '[[1,2,3],[3,4,5],[7,8,9],[10,11,12]]');
check('a level from before stays as it is, and is never under the one its rarity starts at', JSON.stringify([[V, 1], [V, 4], [V, 6], [P, 2], [P, 8], [P, 12], [S, 5], [P, 'x'], [V, null], [Y, 7], [Y, 12]].map(([k, l]) => R.fit(k, l))) === '[3,4,6,7,8,12,5,7,3,10,12]');
// cards: one pattern for every rarity, by the level it is at; a rarer card takes as many fewer as it is worth more
const steps = (k, from, n = 6) => Array.from({ length: n }, (_, i) => R.need(k, from + i));
check('a level takes 2, 4, 10, 20, 30, 40 Standard cards, and as many fewer of a rarer one as it is worth more, never none', steps(S, 1).join() === '2,4,10,20,30,40' && B.ids().every(k => Array.from({ length: 40 }, (_, i) => R.of(k).start + i).every(l => R.need(k, l) === Math.max(1, Math.round(R.need(S, l) / R.of(k).worth)) && R.need(k, l + 1) >= R.need(k, l))), B.ids().map(k => [k, steps(k, R.of(k).start).join()]));
check('from one level to the next costs the same credits and earns the same RP on every card', [10, 11, 15, 30].every(l => new Set([S, V, P, Y].map(k => R.coins(k, l) + '/' + R.rp(k, l))).size === 1) && R.rp(S, 1) === 10 && R.coins(P, 7) === 1025, [R.coins(P, 7), R.rp(V, 3)]);
check('the level a card starts at earned nothing', L.fromCards({ [P]: 7, [V]: 3, [S]: 1 }) === 0 && L.fromCards({ [P]: 8 }) === R.rp(P, 7));
check('no card stays more than three levels behind you, whatever its rarity, and none ever goes down for it', C.player.cardGap === 3 && [[S, 1, 2], [S, 1, 12], [V, 3, 12], [P, 7, 12], [Y, 10, 12], [S, 20, 12], [P, 7, 30]].map(a => R.lift(...a)).join() === '1,9,9,9,10,20,27');
// strength: level for level the same growth, whatever the rarity; sizes start where the almanac has them
const cards = {}; B.build(B.defaults(), cards, {});
check('a Prime arrives with the strength of level 7, and a size at the almanac\'s', cards.laser.hp[6] > cards.laser.hp[0] && cards.laser.hp[0] === B.defaults().cards.laser.hp && cards.hand.lv[2] === cards.hand.lv[0] && cards.hand.lv[5] > cards.hand.lv[2], [cards.laser.hp.slice(0, 8), cards.hand.lv.slice(0, 7)]);

// ---------- 2. credits ----------
const xpAt = lv => { let x = 0; for (let l = 1; l < lv; l++) x += L.need(l); return x; }, pay = (n, lv) => L.credits(n, xpAt(lv));
check('credits grow with your level: as written at level 1, 1.8 times as much again for every level (35 times at level 20)', pay(100, 1) === 100 && pay(100, 11) === 1900 && pay(100, 20) === 3520 && pay(0, 30) === 0, [1, 11, 20].map(l => pay(100, l)));
check('a briefcase holds well over a thousand at level 30, a crate over ten', pay(C.cases.small.coins[0], 30) >= 1200 && pay(C.cases.advanced.coins[1], 30) >= 10000, [pay(C.cases.small.coins[0], 30), pay(C.cases.advanced.coins[1], 30)]);
check('the shop\'s prices in credits grow too, but more slowly', L.price(40, 0) === 40 && L.price(100, xpAt(11)) === 700 && [2, 5, 10, 20, 30].every(l => L.price(1000, xpAt(l)) < pay(1000, l) && L.price(1000, xpAt(l)) > L.price(1000, xpAt(l - 1))));

// ---------- 3. cases ----------
const own = ks => ({ mats: Object.fromEntries(['Na', 'Cl', 'Si', 'O', 'H', 'F', 'C', 'Ag', 'Li'].map(m => [m, 0])), spare: {}, lvl: R.starts(B.ids()), bp: {}, own: Object.fromEntries(ks.map(k => [k, 1])), cards, craft: B.ids() });
const all = own(B.ids()), N = 4000, got = {};
for (const t of ['small', 'large', 'advanced']) {
  const K = C.cases[t], G = Array.from({ length: N }, (_, i) => W.rollCase(t, all, 9, t + i)), n = (g, r) => sum(Object.entries(g.cards).filter(([k]) => B.of(k).rarity === r).map(c => c[1])), bad = [];
  got[t] = {};
  for (const o of W.caseOdds(t, all)) {
    const v = G.map(g => RR[o.id] ? n(g, o.id) : o.id === 'elements' ? sum(Object.values(g.mats)) : g[o.id] || 0), hit = v.filter(Boolean);
    if (Math.abs(hit.length / N - o.p) > 0.03 || hit.some(x => x < o.n[0] || x > o.n[1])) bad.push([o, hit.length / N, Math.min(...hit), Math.max(...hit)]);
    got[t][o.id] = sum(v) / N;
  }
  check(`${K.name}: what the odds say is what comes out, rarity by rarity`, !bad.length && G.every(g => Object.keys(g.cards).every(k => RR[B.of(k).rarity].rank < 4)), bad);
}
check('each case is a good deal better than the one before, in everything', ['Standard', 'Variant', 'Prime', 'Hyper', 'elements', 'coins', 'bucks'].every(x => got.large[x] > 1.9 * got.small[x] && got.advanced[x] > 1.9 * got.large[x]), got);
check('a rarity you have nothing of is left out, and its odds aren\'t shown', JSON.stringify(W.caseOdds('advanced', own(['spear', 'wall'])).map(o => o.id)) === '["Standard","elements","coins","bucks"]' && Array.from({ length: 300 }, (_, i) => W.rollCase('advanced', own(['spear', 'wall']), 1, 'x' + i)).every(g => Object.keys(g.cards).every(k => k === 'spear' || k === 'wall')));

// ---------- 3b. cards and atoms grow with your level, and what is shown is what is given ----------
const many = (n, lv) => L.cards(n, xpAt(lv));
check('cards and atoms grow with your level: as written at level 1, about three times as many at level 20, and never none', many(100, 1) === 100 && many(100, 11) === 190 && many(100, 20) === 271 && many(0, 30) === 0 && many(0.2, 1) === 1 && many(1, 11) === 2, [1, 11, 20].map(l => many(100, l)));
for (const lv of [1, 15, 30]) { const xp = xpAt(lv), bad = [], n = (g, r) => sum(Object.entries(g.cards).filter(([k]) => B.of(k).rarity === r).map(c => c[1]));
  for (const t of ['small', 'large', 'advanced']) { const O = Object.fromEntries(W.caseOdds(t, all, xp).map(o => [o.id, o.n])); for (let i = 0; i < 400; i++) { const g = W.rollCase(t, all, 9, t + lv + i, xp); for (const [id, v] of [...Object.keys(RR).filter(r => O[r]).map(r => [r, n(g, r)]), ['elements', sum(Object.values(g.mats))], ['coins', g.coins]]) if (v && (v < O[id][0] || v > O[id][1])) bad.push([t, id, v, O[id]]); if (!n(g, 'Standard') || !n(g, 'Variant') || (t !== 'small' && !n(g, 'Prime'))) bad.push([t, 'its promise', g.cards]); } }
  check(`level ${lv}: every case holds what its odds say at your level; a briefcase always a Variant, a toolbox and a crate always a Prime too`, !bad.length, bad.slice(0, 3)); }
{ const d = lv => { const p = { id: 'deals', tutorial: true, coins: 1e9, xp: xpAt(lv), cases: [], deals: null, stats: {} }; w.LFDeals.today(p, all, 9, new Date(2027, 1, 3)); return p.deals.list.slice(1); }, a = d(1), b = d(11), n = d => Object.values(d.cards)[0];
  check('the daily deals hold more cards at a higher level, each card at the price it says for your level', a.every((x, i) => (n(b[i]) > n(x) || n(x) === 1 && n(b[i]) === 1) &&   /* (one Prime can be worth more than the deal is big: then it is one at either level) */ n(b[i]) <= Math.ceil(n(x) * 2.5)) && b[0].price >= n(b[0]) * RR[B.of(Object.keys(b[0].cards)[0]).rarity].worth * L.price(C.deals.card, xpAt(11)) * 0.97, [a, b]);
  const kept = w.LFDeals.clean({ day: 1, list: [{ price: 5, cards: { spear: 140 } }], got: [] }); check('...and a big one is still whole after a save', kept.list[0].cards.spear === 140); }
check('a kit holds one set of its atoms at first, then one more every five levels', [1, 4, 5, 9, 10, 15].map(l => L.sets(xpAt(l))).join() === '1,1,2,2,3,4');
check('no atom kit sells a card for less than the daily deals do: those are the bargain, the kits the top-up', C.shop.find(i => i.id === 'kit-salt').price / 4 > C.deals.card);

// ---------- 3c. a case is worth opening, and worth its Platinum Credits (tools/case-worth.mjs) ----------
{ const V = worth(w, { players: 16 }), mean = k => sum(V.map(r => r[k])) / V.length, low = V.filter(r => r.share.small[0] < 0.1 || r.share.small[1] < 0.15 || r.share.large[1] < 0.45 || r.share.advanced[1] < 1.3).map(r => [r.lab, r.share]);
  check('at every clearance a bad briefcase is a tenth of an upgrade or more, a usual toolbox about half of one, a usual crate well over one', !low.length, low);
  // (since 2026-12-20 everyone starts with nine constructs, so at clearances 2 to 4 a case's cards are spread thinner and cases are the weaker buy there: about 70 to 80% of what credits would do; since every rarity takes 2, 4, 10, 20 cards, 2026-12-22, credits are what holds you back, so there it is about 50 to 65%)
  const late = V.filter(r => r.lab > 4), mid = k => sum(late.map(r => r[k])) / late.length;
  check('Platinum Credits go about as far in briefcases as in credits from Clearance 5, not far less before it, further in toolboxes, and not absurdly far', mid('small') > 0.9 && mean('large') > mean('small') * 1.08 && V.every(r => r.small > (r.lab > 4 ? 0.7 : 0.4) && r.large < 2.8), V.map(r => [r.lab, +r.small.toFixed(2), +r.large.toFixed(2)]));
  // the bundles for money: what a dollar gets you in them, against the same dollar in the pack of Platinum Credits nearest in price, spent on whichever case gives the most for it
  // (since 2026-12-21 the Advanced Case is sold for Platinum Credits too, at twice a Large one, so the bundles hold credits as well: the owner. Credits count for the fewest Platinum Credits they could be had for)
  const usd = p => +p.price.slice(1), sold = C.shop.filter(i => i.case && i.case !== 'small'), plat = C.packs.filter(p => p.bucks && !p.cases), near = p => plat.reduce((a, b) => Math.abs(usd(b) - usd(p)) < Math.abs(usd(a) - usd(p)) ? b : a);
  const perB = Math.max(...C.exchange.map(e => e.coins / e.bucks)), more = C.packs.filter(p => p.cases).map(p => { const q = near(p), best = r => Math.max(...sold.map(i => r.share[i.case][1] / i.price)), got = r => (sum(Object.entries(p.cases).map(([k, n]) => n * r.share[k][1])) + (p.coins || 0) / perB * best(r)) / usd(p), same = r => q.bucks / usd(q) * best(r); return [p.name, +(sum(V.map(r => got(r) / same(r))) / V.length).toFixed(2), !!p.tag]; });
  check('an Advanced Case costs twice what a Large one does, in Platinum Credits', C.shop.find(i => i.case === 'advanced').price === 2 * C.shop.find(i => i.case === 'large').price && C.shop.find(i => i.case === 'advanced').pay === 'bucks');
  console.log('     a dollar in each bundle, against Platinum Credits:', more.map(m => m[0] + ' ' + m[1]).join(', '));
  check('a case bundle for money is well worth its money next to Platinum Credits, not absurdly so, and the one that says so is the best of them', more.length === 2 && more.every(m => m[1] > 1.25 && m[1] < 2.5) && more.find(m => m[2])[1] === Math.max(...more.map(m => m[1])), more); }

// ---------- 4. the whole climb: the rarities rise together, and the bots are about where the players are ----------
const runs = Array.from({ length: 48 }, () => play(w)), avg = (lab, f) => { const a = runs.map(r => r.find(s => s.lab === lab)).filter(Boolean).map(f).filter(x => x != null); return sum(a) / a.length; };
const far = []; for (const lab of [6, 7, 8, 9, 10]) { const a = ['Standard', 'Variant', 'Prime'].map(r => avg(lab, s => s.lv[r])); if (Math.max(...a) - Math.min(...a) > 3) far.push([lab, a.map(x => +x.toFixed(1))]); }
check('played through, the rarities stay within three levels of each other from Clearance 6 on, where the Primes\' start at 7 has been caught up with (six to eight until 2027-01-01)', !far.length, far);
const hy = [5, 8, 9, 10].map(lab => avg(lab, s => s.lv.Hyper));
const hyN = avg(10, s => s.cards.Hyper);
check('Hypers are as rare as legendaries (the owner, 2026-12-22): about five out of all the cases of the whole climb (ten until every clearance took 300, 2027-01-01), and still come up with you', hyN > 2.5 && hyN < 9 && hy[0] >= 10 && hy.every((x, i) => !i || x >= hy[i - 1] - 0.3) && hy[3] >= avg(10, s => s.level) - 3, [+hyN.toFixed(1), hy.map(x => +x.toFixed(1))]);
{ const p = t => W.caseOdds(t, all).find(o => o.id === 'Hyper').p; check('...in one briefcase in a hundred, one toolbox in twenty, one crate in five', [p('small'), p('large'), p('advanced')].join() === '0.01,0.05,0.2');
  let days = 0, most = 0, full = true; for (let d = 0; d < 2000; d++) { const L = w.LFDeals.roll('d' + d, all, 9, 0), n = L.filter(x => x.cards && B.of(Object.keys(x.cards)[0]).rarity === 'Hyper').length; if (n) days++; most = Math.max(most, n); if (L.length !== 1 + C.deals.cards.length) full = false; }
  check('...and on offer in the daily deals about one day in twenty, never two at once, the other places still filled', days > 60 && days < 145 && most === 1 && full, [days, most, full]); }
const good = Array.from({ length: 24 }, () => play(w, { win: 0.62 })), lvAt = (rs, lab) => { const a = rs.map(r => r.find(s => s.lab === lab)).filter(Boolean).map(s => s.level); return sum(a) / a.length; };
const bots = []; for (let lab = 2; lab <= 10; lab++) { const l = (lvAt(runs, lab) + lvAt(good, lab)) / 2, [lo, hi] = C.matchmaking.botLevels[lab]; if (l < lo - 1 || l > hi + 1) bots.push([lab, +l.toFixed(1), lo, hi]); }
check('a clearance\'s bots are about the level players who win 55% to 62% reach it at', !bots.length, bots);

// your level says what your cards are (the owner, 2026-12-23: "so players aren't level 20 with like level 7 cards"). If this fails after a construct joined, look at LF_CONFIG.player.levelXp
{ const V = []; for (let lab = 2; lab <= 10; lab++) for (const rs of [runs, good]) { const a = rs.map(r => r.find(s => s.lab === lab)).filter(Boolean); V.push([lab, +(sum(a.map(s => s.level)) / a.length).toFixed(1), +(sum(a.map(s => s.mean)) / a.length).toFixed(1)]); }
  check('your level is about the average level of your cards, all the way up', V.every(([, l, m]) => Math.abs(l - m) <= 2), V);
  const W = [...runs, ...good].flat().filter(s => s.lab > 2), by = k => W.map(s => s[k]), out = W.filter(s => s.low < s.level - 3).length, hi = by('high').map((h, i) => h - W[i].level).sort((a, b) => a - b);
  check('...and no card of a player is far from it: none more than 3 levels behind, and the highest usually within 4 ahead (the owner, 2027-01-01)', !out && hi[Math.floor(hi.length * 0.8)] <= 4, [out, [0.5, 0.8, 0.95, 1].map(p => hi[Math.min(hi.length - 1, Math.floor(hi.length * p))])]);
  const E = [5, 7, 10, 12, 15, 20, 30, 40].map(n => { const lvl = Object.fromEntries(B.ids().map(k => [k, R.fit(k, n)])); return [n, L.of(L.fromCards(lvl)).level, +(sum(Object.values(lvl)) / B.ids().length).toFixed(1)]; });
  check('...and so it is with every construct at level 5, 12, 20 or 30, past the end of the climb too', E.every(([, l, m]) => Math.abs(l - m) <= 3), E); }

// ---------- 5. in the game ----------
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--allow-file-access-from-files'] });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
const page = await ctx.newPage(), errors = []; page.on('pageerror', e => errors.push(String(e.stack || e.message).slice(0, 300)));
const KS = B.ids(), each = v => Object.fromEntries(KS.map(k => [k, v])), E = (f, a) => page.evaluate(f, a);
// a save from before the rarities: every card at level 2, ten spare cards of each
const ob = { v: 9, step: 'done', got: true, won: 2, opened: 2, chest: 0, old: false, clr: 1, mats: {}, lvl: each(2), cards: each(10), own: each(1), bp: each(1), les: { hand: 1, laser: 1, mirror: 1, battery: 1 } };
await page.addInitScript(ob => { if (!localStorage.getItem('labfighters')) localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 5, rp: 1300, best: 1300, coins: 90000, bucks: 500, xp: 110 } })); }, ob);
await page.goto(pathToFileURL(FILE).href); await page.waitForFunction(() => window.LF && LF.G && LFProgress.pro);
let r = await E(() => ({ lvl: LF.ob.lvl, cards: LF.ob.cards, xp: LFProgress.pro.xp }));
check('an old save: every card at its rarity\'s next level, its spare cards and your RP kept', KS.every(k => r.lvl[k] === R.fit(k, 2) && r.cards[k] === 10) && r.xp === 110, r);
await E(() => { LF.showScr('build'); }); await sleep(400);
r = await E(() => [...document.querySelectorAll('#cardsL .hcell:not(.soon)')].map(c => { const h = c.querySelector('.hx'); return { k: c.dataset.k, rc: h.style.getPropertyValue('--rc'), tag: c.querySelector('.hb').textContent, mask: getComputedStyle(h, '::before').maskImage.length > 50 }; }));
check('in the Lab every card\'s frame is its rarity\'s colour, the picture left alone', r.length === KS.length && r.every(c => c.rc === R.of(c.k).col && c.mask), r.slice(0, 3));
// the rarer frames are more than a colour (the owner, 2026-12-21): Variant sapphire and Prime gold, a facet a side; Hyper cut crystal with stars; a shine runs over all three now and then
const lk = await E(() => [...document.querySelectorAll('#cardsL .hcell:not(.soon) .hx')].map(h => { const k = h.closest('.hcell').dataset.k, b = getComputedStyle(h, '::before').backgroundImage, a = getComputedStyle(h, '::after'), g = h.querySelector('.hx-gl');
  return { k, rar: LFBalance.of(k).rarity, cls: h.className, conic: /conic-gradient/.test(b), facets: /url\(/.test(b), stars: /url\(/.test(a.backgroundImage), shine: !!g && (h.classList.add('glint'), getComputedStyle(g).animationName === 'hxOnce') && (h.classList.remove('glint'), getComputedStyle(g).animationName === 'none'), blend: g ? getComputedStyle(g).mixBlendMode : '' }; }));
const looks = { Standard: c => !c.conic && !c.facets && !c.shine, Variant: c => c.conic && c.shine, Prime: c => c.conic && c.stars && c.shine, Hyper: c => c.facets && c.stars && c.shine };
check('...Variant sapphire, Prime gold, Hyper crystal with its stars, and a shine over all three; Standard as it was', ['Standard', 'Variant', 'Prime', 'Hyper'].every(n => lk.some(c => c.rar === n)) &&
  lk.every(c => c.cls.includes(`r-${c.rar.toLowerCase()}`) && looks[c.rar](c) && (!c.shine || c.blend === 'screen')), lk.filter(c => !(c.cls.includes(`r-${c.rar.toLowerCase()}`) && looks[c.rar](c))));
check('...and says its level and its cards towards the next', r.every(c => c.tag.startsWith(`Lv ${R.fit(c.k, 2)}10/${R.need(c.k, R.fit(c.k, 2))}`)), r.map(c => c.tag));
// all of the frames moving at once made every screen of the app wait on an iPhone (2026-12-22): one at a time, and only once the page rests
const gl = await E(async () => { const c = () => document.querySelectorAll('.hx.glint').length, seen = new Set(); let most = 0; const touch = () => dispatchEvent(new PointerEvent('pointermove')); touch(); const now = c();
  for (let i = 0; i < 140; i++) { most = Math.max(most, c()); for (const h of document.querySelectorAll('.hx.glint')) seen.add(h.closest('.hcell').dataset.k); await new Promise(r => setTimeout(r, 100)); }
  const moving = document.getAnimations().filter(a => /^hx(Shine|Glow)$/.test(a.animationName) && a.effect.target.closest('#pages')).length; touch(); return { now, most, seen: [...seen], moving, after: c() }; });
check('one frame shines at a time, now one card, now another, and a touch stops it', gl.now === 0 && gl.most === 1 && gl.seen.length > 1 && gl.moving === 0 && gl.after === 0, gl);
for (const [k, up] of [['wall', 1], ['hand', 1], ['laser', 1], ['well', 1]]) {
  const want = { to: R.next(k, R.fit(k, 2)), coins: R.coins(k, R.fit(k, 2)), need: R.need(k, R.fit(k, 2)), rp: R.rp(k, R.fit(k, 2)) };
  const a = await E(([k, n]) => { LF.ob.cards[k] = n; LFProgress.save(); LF.openSheet(k); return { lv: LF.ob.lvl[k], coins: LFProgress.coins(), xp: LFProgress.pro.xp, rar: document.querySelector('#dpChips .dpc span').textContent, price: document.querySelector('#dpUp small').textContent.trim(), why: document.querySelector('#dpFoot').textContent }; }, [k, want.need]);
  await sleep(500); await page.click('#dpUp'); await sleep(300);
  const b = await E(k => ({ lv: LF.ob.lvl[k], left: LF.ob.cards[k], coins: LFProgress.coins(), xp: LFProgress.pro.xp }), k);
  check(`upgrading a ${R.of(k).name} card gives ${up} level${up > 1 ? 's' : ''}, for its cards and the credits it says`, b.lv - a.lv === up && b.lv === want.to && b.left === 0 && a.coins - b.coins === want.coins && b.xp - a.xp === want.rp && a.rar === R.of(k).name && a.price === want.coins.toLocaleString('en-US') && a.why.includes(`Level ${want.to} is ready!`), { a, b, want });
  await E(() => { LF.closeSheet(); document.querySelectorAll('.lvrib').forEach(e => e.remove()); }); await sleep(500);
}
// what a case shows: the commonest first, the rarest last, each with its rarity under its name
r = await E(() => { LFUI.credits.can = () => false; LF.kit.play({ cards: { well: 1, laser: 1, spear: 9, hand: 2, wall: 4 }, mats: {}, coins: 50 }, '', () => {}, { tier: 'small' }); return LF.kit.K.seq.q.map(b => [b.k, !!b.big]); });
check('a case shows its Standard cards first, its Prime and its Hyper last, as something rare', JSON.stringify(r) === '[["coin",false],["wall",false],["spear",false],["hand",false],["laser",true],["well",true]]', r);
// something to wear or do never ends a case, nor gets the build-up of a rare card; the last rare thing gets the longest
r = await E(() => {
  const K = LF.kit.K; K.hold = true;
  LF.kit.play({ cards: { well: 1, laser: 1, spear: 9, hand: 2 }, mats: { O: 3 }, coins: 50, bucks: 5, look: { kind: 'dance', id: LFLooks.pool('dance')[0] } }, '', () => {}, { tier: 'small' }); K.hold = true; K.ready = true;
  const order = K.seq.q.map(b => b.k), builds = []; let was = null;
  for (let f = 0; f < 3000 && !K.shown; f++) { LF.kit.step(1 / 60); const b = K.seq.build; if (b && b !== was) { was = b; builds.push([b.it.k, +(b.t1 - b.t0).toFixed(2)]); } }
  const tiles = [...document.querySelectorAll('#kitLoot .loot')].map(e => e.dataset.k);
  return { order, builds, shown: K.shown, tiles, live: !!K.seen && K.seen.k === 'look' };
});
check('a look comes after the atoms, then Platinum Credits, then the cards, the rarest last', r.order.join() === 'coin,atoms,look,bucks,spear,hand,laser,well' && r.shown, r.order);
check('...the case strains for what is rare, longest for the last of it, and never for a look', JSON.stringify(r.builds) === '[["bucks",1.1],["laser",1.1],["well",1.9]]', r.builds);
check('...and at the end the cards stand first, the look beside them', r.tiles.slice(0, 5).join() === 'spear,hand,laser,well,look' && r.live, r.tiles);
check('no page errors', !errors.length, errors);
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
