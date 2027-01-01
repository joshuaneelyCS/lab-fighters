// Headless checks that a construct's card is the same card everywhere (README, "Card levels and rarities"): the picture in its frame, the frame in its
// rarity's colour, as the Lab shows it. Here: the Lab and its preview, out of a case, the Shop's deals and as you get one, a gift, a clearance, a match, and crafted.
// In Chrome's headless shell: no windows.
// Usage: node tests/card-everywhere.test.mjs   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests)
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${!ok && detail !== '' ? '  — ' + JSON.stringify(detail) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--allow-file-access-from-files'] });
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
await context.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
const page = await context.newPage(), errors = []; page.on('pageerror', e => errors.push(String(e.stack || e.message).slice(0, 300)));

// one of each rarity there is (spear, frog, laser), all of them built, and the 8 Ball still a blueprint with the atoms for it
const KS = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog', 'well', 'fungus', 'tree', 'puffs', 'slime', 'crayon', 'springtail', 'duplicator', 'elytra', 'bunny', 'octo', 'disco', 'rift', 'strider', 'arc', 'bulb', 'brick', 'piranha', 'plasma'], all = v => Object.fromEntries(KS.map(k => [k, v]));
const ob = { v: 9, step: 'done', got: true, won: 2, opened: 2, chest: 0, old: false, clr: 1, lvl: { ...all(1), hand: 3, frog: 3, laser: 7, well: 10, tree: 10, puffs: 10, fungus: 3, slime: 3, crayon: 7, duplicator: 10, elytra: 7, bunny: 7, springtail: 3, octo: 10, disco: 7, rift: 10, strider: 3 }, cards: all(0), own: { ...all(1), well: 0 }, bp: all(1), les: all(1),
  mats: Object.fromEntries(['H', 'Li', 'C', 'O', 'F', 'Na', 'Si', 'Cl', 'Ag'].map(m => [m, 40])) };
await page.addInitScript(ob => { if (!localStorage.getItem('labfighters')) localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 5, rp: 1300, best: 1300, coins: 90000, bucks: 900 } })); }, ob);
await page.goto(URL_); await page.waitForFunction(() => window.LF && LF.G && LFProgress.pro);
await page.evaluate(() => { document.querySelectorAll('body > .ov').forEach(e => e.remove()); LFUI.credits.can = () => false;
  // every card inside `root`: which construct, and whether it is the Lab's card; a card's picture on its own, outside one, has no frame colour and counts as wrong
  const H = LFUI.H || LF.prog.HOST, box = document.createElement('div'), by = {};
  for (const k of Object.keys(H.CARDS)) { box.innerHTML = H.hexCard(k, 'own'); by[box.querySelector('.hx-pic').src] = k; }
  window.cardsIn = root => { const r = typeof root === 'string' ? document.querySelector(root) : root;
    return [...(r ? r.querySelectorAll('.hx-pic') : [])].filter(i => i.getClientRects().length).map(i => { const k = by[i.src], h = i.closest('.hx'), s = h && getComputedStyle(h, '::before');
      return { k, ok: !!h && h.classList.contains('rar') && getComputedStyle(h).getPropertyValue('--rc').trim() === LFRarity.of(k).col && s.mixBlendMode === 'hard-light' && i.getBoundingClientRect().width > 8 }; }); }; });
const look = root => page.evaluate(r => window.cardsIn(r), root);
const good = (l, want) => l.length > 0 && l.every(c => c.ok) && (want || []).every(k => l.some(c => c.k === k));

// the Lab, and the preview
await page.evaluate(() => LF.showScr('build')); await sleep(400);
let c = await page.evaluate(() => [...document.querySelectorAll('.hcell.s-own')].filter(e => e.getClientRects().length).flatMap(e => cardsIn(e)).concat((LF.labTab('special'), [...document.querySelectorAll('.hcell.s-own')].filter(e => e.getClientRects().length).flatMap(e => cardsIn(e)))));
check('the Lab: every card you have, in its rarity\'s frame', new Set(c.map(q => q.k)).size === KS.length - 1 && good(c, ['spear', 'frog', 'laser', 'fungus', 'tree', 'puffs', 'slime', 'crayon', 'springtail', 'duplicator', 'elytra', 'bunny', 'octo', 'disco', 'rift', 'strider', 'arc', 'bulb', 'brick', 'piranha', 'plasma']), c);
await page.evaluate(() => LF.openSheet('frog')); await sleep(500);
check('its preview: the same card, and no second ring round it', good(await look('#dpArt'), ['frog']) && await page.evaluate(() => getComputedStyle(document.getElementById('dpArt'), '::before').content === 'none'), await look('#dpArt'));
await page.evaluate(() => document.getElementById('dpX').click()); await sleep(400);

// a match: what is cooling down, yours and theirs
c = await page.evaluate(() => { LFUI.H ? LFUI.H.practice() : LF.prog.HOST.practice(); const G = LF.G; LF.manual(true); for (const [f, a] of [[G.p, ['spear', 'laser']], [G.b, ['frog', 'wall']]]) f.slots = f.slots.map((_, i) => a[i] ? { card: a[i], t: 8, dur: 16 } : null); LF.step(0.1); return [cardsIn('#slotsYou'), cardsIn('#slotsBot')]; });
check('a match: the cards cooling down, yours and theirs', good(c[0], ['spear', 'laser']) && good(c[1], ['frog', 'wall']), c);
await page.evaluate(() => { LF.manual(false); LF.goHome(); }); await sleep(500);

// the Shop: a deal of each rarity, its sheet, and what you get
await page.evaluate(() => { LFProgress.deals(); const l = LFProgress.pro.deals.list; l[1] = { cards: { spear: 10 }, price: 10 }; l[2] = { cards: { frog: 2 }, price: 10 }; l[3] = { cards: { laser: 1 }, price: 10 }; LF.showScr('shop'); }); await sleep(700);
c = await look('.s-deals');
check('the Shop: the deals are the cards themselves', good(c, ['spear', 'frog', 'laser']), c);
await page.evaluate(() => [...document.querySelectorAll('[data-deal]')].find(b => /Laser Cannon/.test(b.getAttribute('aria-label'))).click()); await sleep(500);
check('...and so is the one you tap', good(await look('.sh .stg'), ['laser']), await look('.sh .stg'));
await page.evaluate(() => { LFUI.haul.hold = true; document.querySelector('.sh [data-buy]').click(); }); await page.waitForFunction(() => LFUI.haul.cur && LFUI.haul.cur.ready, null, { timeout: 8000 });
// (the one that lands in front of you is drawn on a canvas, js/ui/haul.js: its frame, halfway up its left side, must have the rarity's colour)
const got = await page.evaluate(() => { const C = LFUI.haul.cur, p = C.piles[0], c = p.pic, d = c.getContext('2d').getImageData(Math.round(c.width * 0.045), Math.round(c.height * 0.5), 1, 1).data, hue = ([r, g, b]) => { const M = Math.max(r, g, b), m = Math.min(r, g, b), k = M - m || 1; return ((M === r ? (g - b) / k : M === g ? 2 + (b - r) / k : 4 + (r - g) / k) * 60 + 360) % 360; }, v = parseInt(LFRarity.of('laser').col.slice(1), 16), a = hue([v >> 16 & 255, v >> 8 & 255, v & 255]), b = hue(d);
  const r = { k: p.t.k, n: p.n, piles: C.piles.length, off: Math.min(Math.abs(a - b), 360 - Math.abs(a - b)), a: d[3] }; return r; });
check('...and the one you get', got.k === 'laser' && got.n === 1 && got.piles === 1 && got.a === 255 && got.off < 25, got);
check('...and in the count over the Laboratory as it goes in', good(await look('.hl-p'), ['laser']), await look('.hl-p')); await page.evaluate(() => { LFUI.haul.cur.finish(); LFUI.haul.hold = false; }); await sleep(600);

// out of a case: one at a time, then all of them
await page.evaluate(() => { LF.goHome(); const q = LFProgress.grantCase('advanced', 'x'); LFUI.openCase(q.id); LF.kit.K.hold = true; }); await page.waitForFunction(() => LF.kit.K.on && LF.kit.K.ready, null, { timeout: 30000 });
const kit = await page.evaluate(() => { const K = LF.kit.K, beats = []; for (let i = 0; i < 4000 && !K.shown; i++) { LF.kit.step(1 / 30); const c = K.seq && K.seq.cur; if (c && c.hEnd === Infinity) { K.still = false; c.hEnd = K.t; } if (c && c.landed && c.kind === 'card' && !beats.some(b => b.k === c.k)) beats.push({ k: c.k, l: cardsIn('#kit') }); } LF.kit.step(1.5); return { beats, top: cardsIn('#kitLoot') }; });
check('out of a case: each card as it comes up', kit.beats.length >= 3 && kit.beats.every(b => good(b.l, [b.k])), kit.beats);
check('...and all of them together at the end', kit.top.length >= 3 && good(kit.top), kit.top);
await page.evaluate(() => { LF.kit.K.hold = false; document.querySelector('#kitGo, #kit .btn, #kit button')?.click(); }); await sleep(1500);

// small ones, a clearance, a gift
c = await page.evaluate(() => { const H = LFUI.H || LF.prog.HOST, d = document.body.appendChild(document.createElement('div')); d.innerHTML = ['spear', 'frog', 'laser'].map(k => H.cardIcon(k)).join(''); const l = cardsIn(d); d.remove(); return l; });
check('the small ones (clearances, the flask)', good(c, ['spear', 'frog', 'laser']), c);
c = await page.evaluate(() => { const d = document.body.appendChild(document.createElement('div')); d.innerHTML = LFUI.cdi('frog', 'own') + LFUI.cdi('well', 'own'); const l = cardsIn(d); d.remove(); return l; });
check('the ones in gifts, even of a construct you have yet to make', good(c, ['frog', 'well']), c);
await page.evaluate(() => { LF.goHome(); LFUI.results.promo(2, () => {}, { preview: true }); }); await sleep(600);
check('a new clearance: the cards it opens', good(await look('#promo'), ['slime', 'elytra', 'disco', 'fungus']), await look('#promo'));
await page.evaluate(() => document.getElementById('promo').remove());

// crafted: a blueprint takes on its rarity's colour as it is made
await page.evaluate(() => { document.querySelectorAll('body > .ov').forEach(e => e.remove()); LF.openSheet('well'); }); await sleep(500);
check('a blueprint has no rarity colour yet', await page.evaluate(() => !document.querySelector('#dpArt .hx.rar') && !!document.querySelector('#dpArt .hx.st-bp')));
await page.evaluate(() => document.getElementById('dpMake').click()); await page.waitForFunction(() => document.querySelector('.fg-card.made'), null, { timeout: 15000 });
check('...and is the card in its frame once it is made', good(await look('.fg-card'), ['well']), await look('.fg-card'));

check('nothing threw an error', errors.length === 0, errors);
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
