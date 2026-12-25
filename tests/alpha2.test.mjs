// What Alpha 2.0 is made of (CLAUDE.md), headless: 1. the seven classes' basics  2. levels: XP from use, points from rewards, three evolutions  3. what cases, deals, gifts and the pass give
//   4. the bots' eight cards  5. in the game: the Lab's slots, an upgrade that evolves, a ranked match that teaches the cards used in it. Usage: node tests/alpha2.test.mjs [folder for stills]
import { createRequire } from 'module'; import { pathToFileURL } from 'url'; import fs from 'fs'; import os from 'os'; import path from 'path'; import { rules, play } from '../tools/progress-sim.mjs';
const ROOT = new URL('..', import.meta.url).pathname, OUT = process.argv[2]; let fail = 0; const check = (n, ok, d) => { if (!ok) fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${n}${d !== undefined ? '  — ' + JSON.stringify(d).slice(0, 400) : ''}`); };
const w = rules(), { LF_CONFIG: C, LFClass: K, LFBalance: B, LFLevel: L, LFMastery: X, LFRewards, LFMatchmaking: MM } = w, cfg = B.defaults(), cards = {}; B.build(cfg, cards, {});

// 1. the cards
check('seven classes, each with a projectile, a wall, a reflector and a specimen', K.CLASSES.length === 7 && K.BASICS.length === 28 && K.CLASSES.every(c => ['spear', 'wall', 'mirror', 'beast'].every(f => K.BASICS.filter(b => b.cls === c.id && b.kind === f).length === 1)));
check('each with four names and four pictures, one for every stage', K.BASICS.every(b => b.names.length === 4 && new Set(b.names).size === 4 && [0, 1, 2, 3].every(n => fs.existsSync(path.join(ROOT, `media/cards/${b.id}-${n}.webp`)) && fs.existsSync(path.join(ROOT, `media/cards/s-${b.id}-${n}.webp`)))));
check('no two of them called the same', new Set(K.BASICS.flatMap(b => b.names)).size === 112, new Set(K.BASICS.flatMap(b => b.names)).size);
check('eight slots, eight shapes', K.SLOTS.length === 8 && K.START.length === 8 && new Set(K.START).size === 8, K.SLOTS.map(s => s.id || s));
check('every other construct has a class', B.ids().filter(k => !['spear', 'wall', 'mirror', 'beast'].includes(k)).every(k => K.cls(B.of(k).cls)));

// 2. levels
const M = cfg.match, dmg = lv => cards.thermal_shot.lv[lv - 1], sp = lv => cards.ball.lv[lv - 1];
check('evolutions at 25, 50 and 75', [24, 25, 49, 50, 74, 75, 200].map(lv => B.stage(M, lv)).join() === '0,1,1,2,2,3,3');
check('each a leap in strength, not a step', [25, 50, 75].every(lv => (dmg(lv) - dmg(lv - 1)) > 3 * (dmg(lv - 1) - dmg(lv - 2))), [24, 25, 49, 50, 74, 75].map(lv => Math.round(dmg(lv))));
check('the special constructs keep up with the basics', [1, 30, 60, 90].every(lv => Math.abs(sp(lv) / sp(1) / (dmg(lv) / dmg(1)) - 1) < 0.02));
check('a player’s health keeps up with their cards, so that a fight stays as long', [1, 24, 25, 50, 75, 99].every(lv => { const n = L.hp(lv) / dmg(lv), one = L.hp(1) / dmg(1); return n > one * 0.6 && n < one * 1.7; }), [1, 24, 25, 50, 75, 99].map(lv => +(L.hp(lv) / dmg(lv)).toFixed(1)));
check('XP and points for a level go up steadily', [2, 10, 40, 90].every(lv => X.need(lv) > X.need(lv - 1) && X.points(lv) >= X.points(lv - 1)) && X.need(1) === M.xpFirst && X.points(1) === M.ptFirst);
{ let s = 7; const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, a = play(w, { rnd, maxMatches: 260 }), e = a[a.length - 1].evo, at = a.find(q => q.lab === 2);
  check('the pace: a first evolution after some dozens of matches, a second in a few hundred', e[25] > 20 && e[25] < 110 && (!e[50] || e[50] > 100), e); check('neither XP nor points alone holds them back', at.byPts / (at.byPts + at.byXp) > 0.15 && at.byPts / (at.byPts + at.byXp) < 0.85, +(at.byPts / (at.byPts + at.byXp)).toFixed(2)); }

// 3. rewards
{ const inv = () => ({ mats: Object.fromEntries(K.CLASSES.map(c => [c.id, 0])), spare: {}, lvl: {}, bp: {}, own: {}, deck: K.START, cards, craft: Object.keys(cards) }), sum = o => Object.values(o).reduce((a, b) => a + b, 0);
  for (const t of ['small', 'large', 'advanced']) { const pro = { id: 'x', xp: 0, coins: 0, bucks: 0, cases: [{ id: 1, tier: t }], opened: [], skins: [], songs: [], won: [], looks: { v: 1, own: [], fresh: [], first: 0, picked: [] }, stats: { matches: 0 } }, v = inv(), got = LFRewards.openCase(pro, v, 1, 1), [a, b] = C.cases[t].elements, n = sum(v.mats);
    check(`a ${t} case: class points, and no cards`, n >= a && n <= b && !sum(v.spare), { n, mats: v.mats, got: Object.keys(got || {}) }); }
  const pro = { id: 'x', tutorial: true, xp: 0, coins: 1e6, bucks: 0, cases: [], deals: null, stats: {} }; w.LFDeals.today(pro, inv(), 1, new Date(2027, 0, 5)); const D = pro.deals.list;
  check('the day’s deals: one free, five of a class’s points', D.length === 6 && D.slice(1).every(d => d.mats && K.cls(Object.keys(d.mats)[0])) && new Set(D.slice(1).map(d => Object.keys(d.mats)[0])).size === 5, D.slice(1).map(d => d.mats));
  const v = inv(); w.LFDeals.take(pro, v, 1, 1, new Date(2027, 0, 5)); check('...and they are yours once paid for', sum(v.mats) === sum(D[1].mats) && pro.coins === 1e6 - D[1].price);
  check('every tier of the pass pays something the game knows', C.pass.tiers.every((t, i) => ['f', 'b'].every(l => { const r = w.LFPass.reward(l, i + 1, { id: 'x', xp: 0, labMax: 1 }); return r && (r.coins > 0 || r.bucks > 0 || r.case || r.look || r.skin || r.points > 0 && K.cls(r.cls)); })));
  check('the Shop has points of every class', K.CLASSES.every(c => C.shop.some(s => s.mats && Object.keys(s.mats).length === 1 && s.mats[c.id])) && C.shop.filter(s => s.pic).every(s => fs.existsSync(path.join(ROOT, `media/shop/${s.pic}.webp`)))); }

// 4. bots
{ const bad = [], specials = {}; for (const [n, rp] of w.LF_CONFIG.labs.map(l => [l.n, l.min + 20])) for (let i = 0; i < 40; i++) { const o = MM.makeOpponent({ rp, recent: [], level: 1, stats: { matches: 50 } }); const h = o.hand; if (!h || h.length !== 8 || new Set(h).size !== 8 || h.some(k => !cards[k]) || h.some(k => !(o.levels[k] >= 1)) || h.includes('laser') && !h.includes('battery')) bad.push([n, h]); (specials[n] = specials[n] || []).push(h.filter(k => !K.basic(k)).length); if (!h.some(k => (K.basic(k) || {}).kind === 'spear')) bad.push([n, 'nothing to throw', h]); }
  const avg = Object.values(specials).map(a => a.reduce((x, y) => x + y, 0) / a.length); check('a bot brings eight different cards, with something to throw', !bad.length, bad.slice(0, 2)); check('more specials the higher it is', avg[0] < 1.6 && avg[9] > avg[0] + 1, avg.map(x => +x.toFixed(1))); }

// 5. in the game
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const browser = await chromium.launch({ headless: true, executablePath: process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell') });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }); await ctx.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
await ctx.addInitScript(() => { if (!localStorage.getItem('badchem-alpha2')) localStorage.setItem('badchem-alpha2', JSON.stringify({ sv: 2, rec: { w: 1, l: 0 }, muted: true, name: 'T', pro: { tutorial: true, tutorialPaid: true, looks: { v: 1, first: 9 } } })); });
const page = await ctx.newPage(), errors = [], nap = ms => page.waitForTimeout(ms), E = (f, a) => page.evaluate(f, a), still = n => OUT && page.screenshot({ path: path.join(OUT, n + '.png') }); page.on('pageerror', e => errors.push(e.message));
await page.goto(pathToFileURL(path.join(ROOT, 'index.html')).href); await page.waitForFunction(() => window.LF && LF.ob && LF.scr === 'home', null, { timeout: 30000 });
await E(() => document.querySelector('.nv[data-go="build"]').click()); await nap(900);
{ const r = await E(() => ({ slots: document.querySelectorAll('#deckL .hcell').length, shelves: document.querySelectorAll('#cardsL .shf').length, cells: document.querySelectorAll('#cardsL .hcell').length })); check('the Lab: eight slots, a shelf for each class, every card', r.slots === 8 && r.shelves === 7 && r.cells >= 48, r); await still('lab'); }
{ await E(() => document.querySelector('#cardsL .hcell[data-k="gas_shot"] button').click()); await nap(500); await E(() => document.getElementById('dpUse').click()); await nap(500); await E(() => document.querySelector('#deckL .hcell[data-slot="6"] button').click()); await nap(400);
  const r = await E(() => [LF.ob.deck[6], JSON.parse(localStorage.getItem('badchem-alpha2')).ob.deck[6]]); check('Use, then a slot: the card is in it, and saved', r[0] === 'gas_shot' && r[1] === 'gas_shot', r); }
{ await E(() => { LF.ob.lvl.fluid_beast = 24; LF.ob.xp.fluid_beast = 1000; LF.ob.mats.fluid = 60; document.querySelector('#cardsL .hcell[data-k="fluid_beast"] button').click(); }); await nap(600); const was = await E(() => [LF.upCost('fluid_beast'), LF.upPts('fluid_beast')]); await E(() => document.getElementById('dpUp').click()); await nap(4200); await still('evolved');
  const r = await E(() => [LF.ob.lvl.fluid_beast, LF.ob.xp.fluid_beast, LF.ob.mats.fluid, document.body.innerText.includes('EVOLVED')]); check('an upgrade to level 25 takes its XP and its points, and it evolves', r[0] === 25 && r[1] === 1000 - was[0] && r[2] === 60 - was[1] && r[3], [r, was]); }
await page.reload(); await page.waitForFunction(() => window.LF && LF.ob && LF.scr === 'home', null, { timeout: 30000 }); await nap(400);
{ await E(() => { const o = LFMatchmaking.makeOpponent(LFProgress.findRequest()); window.OPP = o; LFProgress.host.startRanked(o); }); await nap(400);
  const r = await E(() => { LF.manual(true); LF.bot(false); const G = LF.G; G.wait = 0; G.phase = 'play'; const mine = LF.ob.deck.slice(0, 2), hand = G.b.deck.join(); for (let i = 0; i < 3; i++) for (const k of mine) { G.p.slots.fill(null); LF.cast('p', k, 90 + i * 100, LF.H * (k.endsWith('wall') ? 0.7 : 0.8)); LF.step(0.1); } const xp = { ...LF.ob.xp }; const used = { ...G.used }; return { hand, foe: window.OPP.hand.join(), used, mine, xp }; });
  check('a ranked bot plays the eight cards it brought', r.hand === r.foe, r.hand); check('what you use in a match is counted, card by card', r.mine.every(k => r.used[k] >= 1), r.used);
  const z = await E(() => { const G = LF.G; G.gate = 0; G.p.hp = 0.5; for (const s of [G.p, G.b]) { s.walls.length = 0; s.slots.fill(null); } G.shots.length = 0; const ok = !!LF.shoot('b', 200, LF.H * 0.25); for (let i = 0; i < 400 && G.phase === 'play'; i++) LF.step(0.02); LF.manual(false); return [ok, G.phase, G.p.hp, G.shots.length]; }); if (z[1] === 'play') console.log('still on', z); const ok = await page.waitForSelector('.px-xp.on', { timeout: 25000 }).then(() => 1, () => 0); await nap(1200); await still('results');
  const q = await E(() => ({ xp: LF.ob.xp, shown: document.querySelectorAll('.px-xp span').length })); check('...and earns it XP once the match is over, shown on the results', !!ok && r.mine.every(k => q.xp[k] === r.used[k] * 10 + (r.xp[k] || 0)) && q.shown >= r.mine.length, { shown: q.shown, xp: r.mine.map(k => q.xp[k]) }); }
check('no page errors', !errors.length, errors.slice(0, 3)); await browser.close(); console.log(fail ? `${fail} failed` : 'all passed'); process.exit(fail ? 1 : 0);
