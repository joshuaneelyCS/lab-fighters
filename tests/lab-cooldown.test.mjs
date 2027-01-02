// Headless checks for the cooldown every card in the Lab wears (the owner, 2027-01-01: "on the cards for each one that shows, we can show its cooldown time, so players know"): a small plate with an hourglass on its frame's
// top right side, above the corner (the owner, the same day; coolHTML, .cdw in index.html). It is on every card, yours or not; the number is the one a match takes and the one on the card's own page; it follows the balance that is out; and at every size it
// stays clear of the badges, the shapes and the edges of the screen. Chrome headless shell, no windows.
// Usage: node tests/lab-cooldown.test.mjs   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests; SHOTS=<folder>: also save pictures)
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url), { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href, sleep = ms => new Promise(r => setTimeout(r, ms));
let pass = 0, fail = 0; const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${!ok && detail !== '' ? '  — ' + JSON.stringify(detail) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--allow-file-access-from-files'] });

async function open(width = 390, height = 844) {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }); await context.route(/^https?:/, r => r.abort());
  const page = await context.newPage(), errors = []; page.on('pageerror', e => errors.push(String(e.stack || e.message).slice(0, 300)));
  await page.addInitScript(() => { if (!localStorage.getItem('labfighters')) localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: 'T', ob: { v: 9, step: 'done', got: true, won: 9, opened: 9, chest: 0, old: false, clr: 7, mats: {}, lvl: {}, cards: {}, own: {}, bp: {}, les: { hand: 1, laser: 1 } }, sv: 4, pro: { tutorial: true, tutorialPaid: true, labMax: 7, rp: 1900, best: 1900, coins: 500, xp: 60 } })); });
  await page.goto(URL_); await page.waitForFunction(() => window.LF && LF.G && LFProgress.pro); const E = (f, a) => page.evaluate(f, a);
  await E(() => { document.querySelectorAll('body > .ov').forEach(e => e.remove()); const KS = Object.keys(LF.CARDS); KS.forEach((k, i) => { LF.ob.lvl[k] = 10 + i * 7 % 13; LF.ob.cards[k] = i * 37 % 190; LF.ob.own[k] = LF.ob.bp[k] = 1; }); LF.ob.own.plasma = LF.ob.own.rift = LF.ob.own.tree = 0; LF.ob.bp.tree = 0; LF.showScr('build'); });   // (one or two still blueprints, and one you have nothing of)
  const rest = () => page.waitForFunction(() => Math.abs(document.getElementById('pgLab').getBoundingClientRect().left) < 0.5 && !document.getElementById('cardsL').getAnimations().length, null, { timeout: 20000 }); await sleep(450); await rest();
  const tab = async id => { await E(id => document.getElementById(id).click(), id); await sleep(300); await rest(); };
  return { page, context, errors, E, tab, shot: async n => { if (process.env.SHOTS) await page.screenshot({ path: path.join(process.env.SHOTS, n + '.png') }); } };
}
const faces = () => Object.fromEntries([...document.querySelectorAll('#cardsL .hcell[data-k]')].map(c => [c.dataset.k, [...c.querySelectorAll('.cdw')].map(e => e.textContent).join('+')]));

{ // ---------- 1. the numbers ----------
  const t = await open(), f = await t.E(faces), n = Object.keys(f).length;
  check('every card in the Lab wears one, a blueprint and a locked one too', n > 25 && Object.values(f).every(v => v && !v.includes('+')) && await t.E(() => ['s-own', 's-bp', 's-lock'].every(s => document.querySelector(`#cardsL .hcell.${s} .cdw`)) && [...document.querySelectorAll('#deckL .hcell[data-k] .cdw')].length === 6), f);
  const real = await t.E(() => { const r1 = v => String(Math.round(v * 10) / 10), G = LF.G; return Object.fromEntries(Object.keys(LF.CARDS).map(k => { LF.reset(3); LF.manual(true); LF.bot(false); const G = LF.G; G.phase = 'play'; G.gate = 0; G.wait = 0; G.gdown = 0; LF.cast('p', k, 200, LF.H * 0.72); const o = G.p.slots.find(Boolean); return [k, o ? r1(o.dur) : null]; })); });
  const off = Object.keys(f).filter(k => k !== 'octo' && f[k] !== real[k]); check('it is what making it in a match really costs', !off.length, off.map(k => [k, f[k], real[k]]));
  const page = await t.E(() => Object.fromEntries(Object.keys(LF.CARDS).map(k => [k, (LF.statList(k).find(x => x[0] === 'Cooldown') || [])[1]]))), un = Object.keys(f).filter(k => k !== 'octo' && page[k] !== f[k] + ' s');
  check('...and what the card\'s own page says', !un.length, un.map(k => [k, f[k], page[k]]));
  check('a springtail: the one it has anywhere; its page has the quick one on mycelium beside it', f.springtail === await t.E(() => String(Math.round(LF.CARDS.springtail.cd * LF.CARDS.springtail.cdOff * LF.C.cdAll * 10) / 10)) && await t.E(() => LF.statList('springtail').some(x => x[0] === 'On mycelium' && x[1] === Math.round(LF.CARDS.springtail.cd * LF.C.cdAll * 10) / 10 + ' s')), f.springtail);
  check('a Mimic Octopus: half of what it copies', f.octo === '½', f.octo);
  check('read out loud as well', await t.E(() => [...document.querySelectorAll('#cardsL .hex[data-k]')].every(b => b.dataset.k === 'octo' ? /half the copy’s cooldown$/.test(b.getAttribute('aria-label')) : / cooldown [\d.]+ seconds$/.test(b.getAttribute('aria-label')))));
  // a new balance while the Lab is open
  const g = await t.E(() => { LF.showScr('build'); const cfg = LFBalance.defaults(); LFBalance.set(cfg, 'spear.cd', 40); LFBalance.set(cfg, 'octo.wait', false); LFBalance.set(cfg, 'springtail.myc', true); LF.balanceSet('live', { cfg, src: 'a test' }); return [LF.C.cdAll, LF.CARDS.octo.cd, LF.CARDS.springtail.cd]; }), h = await t.E(faces), r1 = v => String(Math.round(v * 10) / 10);
  check('a new balance comes out while the Lab is open: the cards have its numbers at once', h.spear === r1(40 * g[0]) && h.octo === r1(g[1] * g[0]) && h.springtail === r1(g[2] * g[0]) && h.wall === f.wall, [h.spear, h.octo, h.springtail, h.wall, f.wall]);
  check('no page errors', !t.errors.length, t.errors); await t.context.close();
}

for (const [width, height] of [[320, 568], [375, 667], [390, 844], [430, 932], [820, 1180]]) {   // ---------- 2. where it sits ----------
  const t = await open(width, height), bad = [];
  for (const id of ['labCore', 'labSpec']) { await t.tab(id); bad.push(...await t.E(id => {
    const out = [], box = e => e.getBoundingClientRect(), meet = (a, b) => Math.min(Math.min(a.right, b.right) - Math.max(a.left, b.left), Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top));
    for (const b of document.querySelectorAll('.hcell.here .hb.own b')) { const px = parseFloat(getComputedStyle(b).fontSize); if (px < (innerWidth < 350 ? 12.5 : 15.5)) out.push([id, 'its level is too small to read', px]); }   // (the owner, 2027-01-01)
    for (const L of ['#deckL', '#cardsL']) for (const c of document.querySelectorAll(L + ' .hcell.here[data-k]')) {   // (the slots and the list apart: the list scrolls by under them)
      const w = c.querySelector('.cdw'), d = box(w), k = id + ' ' + c.dataset.k, i = box(w.querySelector('i')), g = box(w.querySelector('svg')), card = box(c), x = ((d.left + d.right) / 2 - card.left) / card.width, y = ((d.top + d.bottom) / 2 - card.top) / card.height;
      if (d.left < 0 || d.right > innerWidth) out.push([k, 'off the screen']); if (d.width > Math.max(45, card.width * 0.53) || d.height > Math.max(17, card.width * 0.22)) out.push([k, 'too big', d.width, d.height]);
      if (x < 0.65 || x > 0.85 || y < 0.05 || y > 0.2 || (d.bottom - card.top) / card.height > 0.26) out.push([k, 'not on the top right side', +x.toFixed(2), +y.toFixed(2)]); if (g.left < d.left + 1 || g.width < 9 || i.left < g.right || i.right > d.right - 1.5) out.push([k, 'its hourglass or number doesn’t fit', g.left - d.left, i.left - g.right, d.right - i.right]);
      for (const q of document.querySelectorAll(`${L} .hcell.here .hb, ${L} .hcell.here .gs`)) if (meet(d, box(q)) > 0.5) out.push([k, 'on ' + q.className, +meet(d, box(q)).toFixed(1)]);
      for (const q of document.querySelectorAll(`${L} .hcell.here[data-k]`)) if (q !== c && d.right > box(q).left + box(q).width * 0.06 && d.left < box(q).left && Math.abs(box(q).top - card.top) < 2) out.push([k, 'over the card beside it']);
    } return out; }, id)); await t.shot(`cooldown-${width}-${id}`); }
  check(`${width}×${height}: on its own card's top right side, clear of every badge and shape, its hourglass and number inside it, and the levels big enough to read`, !bad.length && !t.errors.length, bad.slice(0, 8)); await t.context.close();
}
{ // ---------- 3. a tap on it is a tap on the card ----------
  const t = await open(), p = await t.E(() => { const r = document.querySelector('#deckL .hcell[data-k="wall"] .cdw, #deckL .hcell.here .cdw').getBoundingClientRect(); return [r.left + r.width * 0.4, r.top + r.height * 0.6]; });
  await t.page.touchscreen.tap(...p); await sleep(500); check('a tap on it opens the card, as anywhere on it', await t.E(() => !document.getElementById('dpWrap').hidden)); await t.context.close();
}
await browser.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
