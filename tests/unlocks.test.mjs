// Headless checks for how new constructs come (LF_CONFIG.labs and .milestones, LFLabs.opens; the owner, 2026-12-23): one with the first win, more on
// the way through Clearance 1, a bunch at Clearance 2. The screen for one won on the way, which is still to come if the game was closed first; the Lab says
// what opens each; whoever is further on already gets theirs the next time they play, with no screen in the way.
// Chrome's headless shell, no windows. Usage: node tests/unlocks.test.mjs [folder for pictures]
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href, SHOTS = process.argv[2] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0, fail = 0; const check = (name, ok, d) => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${d === undefined ? '' : '  — ' + (typeof d === 'string' ? d : JSON.stringify(d))}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--allow-file-access-from-files', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const NINE = ['spear', 'wall', 'crawler', 'hand', 'ball', 'battery', 'laser', 'mirror', 'bear'], nine = Object.fromEntries(NINE.map(k => [k, 1]));
const up = page => page.waitForFunction(() => window.LF && window.LFProgress && LFProgress.pro && LF.scr);
async function open(pro) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: 'reduce' }), page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(([own, pro]) => { if (!localStorage.getItem('badchem-alpha2')) localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: 'T', sv: 2, ob: { v: 9, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: {}, copies: {}, lvl: {}, own, bp: own }, pro })); }, [nine, { tutorial: true, tutorialPaid: true, coins: 500, ...pro }]);
  await page.goto(URL_); await up(page); return { context, page, errors };
}
const settle = (page, how) => page.evaluate(how => { const id = LFProgress.startMatch(LFMatchmaking.makeOpponent({ rp: LFProgress.pro.rp, recent: [], matches: 1 })), r = LFProgress.endMatch(id, how); return { cards: r.cards || [], rp: LFProgress.pro.rp, won: LFProgress.pro.won.slice() }; }, how);
const waiting = page => page.evaluate(() => Object.keys(LF.ob.bp).filter(k => LF.ob.bp[k] && !LF.ob.own[k]).sort());
const shot = async (page, n) => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, n + '.png') }); };

async function newcomer() {
  const { context, page, errors } = await open({ labMax: 1 });
  check('a new player has the nine and no more', !(await waiting(page)).length);
  check('the flask on Home shows the first one as the next reward', await page.waitForFunction(() => /Molten Bunny, at 30 Chemical X/.test(document.querySelector('#rankTube button').getAttribute('aria-label')), null, { timeout: 5000 }).then(() => true, () => false));
  let r = await settle(page, 'loss'); check('a loss brings none', !r.cards.length && !r.won.length, r);
  r = await settle(page, 'win'); check('the first win brings a new construct', r.rp === 30 && r.cards.join() === 'bunny' && r.won.join() === 'bunny', r);
  await page.reload(); await up(page);                                                              // (closed before it was shown)
  check('closed right then, it is shown the next time', await page.waitForSelector('#promo.won', { timeout: 9000 }).then(() => true, () => false)); await page.waitForTimeout(3300);
  const s = await page.evaluate(() => { const e = document.querySelector('#promo'), c = e.querySelector('.card-ic').getBoundingClientRect(); return { text: e.querySelector('.plab').innerText.replace(/\s+/g, ' ').trim(), btn: e.querySelector('.foot').innerText.trim(), n: e.querySelectorAll('.card-ic').length, w: c.width, mid: c.left + c.width / 2 }; });
  check('it alone, large, by its name', /^NEW CONSTRUCT Molten Bunny$/i.test(s.text) && s.n === 1 && s.w > 150 && Math.abs(s.mid - 195) < 2, s); await shot(page, 'won');
  await page.click('#promo [data-act="go"]'); check('its button takes you to the Lab, where it waits to be made', await page.waitForFunction(() => LF.scr === 'build' && !document.querySelector('#promo'), null, { timeout: 5000 }).then(() => true, () => false) && await page.evaluate(() => LFUI.H.stOf('bunny')) === 'bp'); await page.waitForTimeout(500); await shot(page, 'lab');
  const lk = await page.evaluate(() => Object.fromEntries(['bunny', 'frog', 'duplicator', 'slime', 'springtail', 'tree'].map(k => { const c = document.querySelector(`.hcell[data-k="${k}"]`); return [k, [c.querySelector('.hb').textContent.trim(), c.querySelector('button').getAttribute('aria-label')]]; })));
  check('the locked ones say what opens them: Chemical X on the way, or a clearance', lk.frog[0] === '75' && /opens at 75 Chemical X/.test(lk.frog[1]) && lk.duplicator[0] === '175' && lk.slime[0] === 'Clearance 2' && lk.springtail[0] === 'Clearance 3' && lk.tree[0] === 'Clearance 7', lk);
  await page.evaluate(() => LF.openSheet('bunny')); await page.waitForTimeout(500); await page.click('#dpMake'); check('it can be made at once, with the atoms that came with it', await page.waitForFunction(() => LF.ob.own.bunny, null, { timeout: 12000 }).then(() => true, () => false));
  const seen = []; for (let i = 0; i < 9; i++) seen.push((await settle(page, 'win')).cards.join('+')); const all = await page.evaluate(() => LFLabs.byN(2).cards.join('+'));
  check('nine more wins: the other two on the way, then a bunch with Clearance 2', seen.filter(Boolean).map(x => x.split('+').sort().join('+')).join() === `frog,duplicator,${all.split('+').sort().join('+')}` && all.split('+').length >= 4, seen);
  check('only those won on the way wait for that screen; a clearance has its own', (await page.evaluate(() => [LFProgress.pro.won, LFProgress.pro.promo])).map(String).join('|') === 'frog,duplicator|2');
  check('no page errors (a new player)', !errors.length, errors); await context.close();
}
async function further() {              // on Clearance 3 before this: nothing past the nine
  const { context, page, errors } = await open({ labMax: 3, rp: 760, best: 790 }); await page.waitForTimeout(2500);
  const want = await page.evaluate(() => LFLabs.constructs(790).slice(9).sort()); const got = await waiting(page);
  check('someone further on finds all of theirs in the Lab the next time they play', got.length === 10 && got.join() === want.join(), got);
  check('...with no screen in the way, and the Lab marked', await page.evaluate(() => !document.querySelector('#promo') && !document.getElementById('nvLab').hidden));
  const had = await page.evaluate(() => JSON.stringify(LF.ob.mats)); await page.reload(); await up(page); const has = await page.evaluate(() => JSON.stringify(LF.ob.mats)); check('...once: no more atoms the second time', had === has, [had, has]);
  check('no page errors (further on)', !errors.length, errors); await context.close();
}
async function everything() {           // every construct there is: opening the game again gives nothing twice, and takes nothing away
  const { context, page, errors } = await open({ labMax: 9, rp: 5400, best: 5400 }), S = () => page.evaluate(() => JSON.stringify([LF.ob.mats, LF.ob.bp, LF.ob.own]));
  check('every construct has its place in a new save', await page.evaluate(() => LFLabs.constructs().every(k => k in LF.ob.own && (k in LF.ob.bp || k === 'spear' || k === 'wall'))));
  const a = await S(); await page.reload(); await up(page); const b = await S(); check('with all of them waiting, the game opened again gives no more atoms', a === b, a === b ? undefined : [a, b]);
  await page.evaluate(() => { for (const k in LF.ob.bp) LF.ob.own[k] = 1; LFProgress.save(); }); const c = await S(); await page.reload(); await up(page); const d = await S(); check('and with all of them made', c === d, c === d ? undefined : [c, d]);
  await page.evaluate(() => { const s = JSON.parse(localStorage.getItem('badchem-alpha2')); delete s.ob.bp.disco; delete s.ob.bp.rift; localStorage.setItem('badchem-alpha2', JSON.stringify(s)); Storage.prototype.setItem = () => {}; });
  await page.reload(); await up(page); const e = await S(); check('a save from before 2026-12-23, without the last two in its list, keeps them', d === e, d === e ? undefined : [d, e]);
  check('no page errors (everything)', !errors.length, errors); await context.close();
}
await Promise.all([newcomer(), further(), everything()]);
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
