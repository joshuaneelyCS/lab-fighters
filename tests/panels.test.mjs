// Headless checks for the panels (css/panels.css): everything that comes up over a page has the Shop's dark violet look, its
// words stay inside their tiles on a small and a big iPhone, and every Done in the game is the owner's own DONE button.
// Chrome's headless shell, no windows. Usage: node tests/panels.test.mjs [screenshotDir]
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const PW = process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core');
const { chromium } = require(PW);
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), URL_ = pathToFileURL(path.join(root, 'index.html')).href;
const SHOTS = process.argv[2] || null; if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok || detail === '' ? '' : '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail))}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: EXE, headless: true });

for (const [w, h] of [[375, 667], [430, 932]]) {
  const context = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  const page = await context.newPage(), errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.goto(URL_); await page.waitForFunction(() => window.LF && LF.G && window.LFProgress && LFProgress.pro && window.LFUI && LFUI.results);
  await page.evaluate(() => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); LF.ob.own.spear = 1; LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove()); });
  await page.waitForFunction(() => LF.scr === 'home');
  const at = `${w}x${h}`;
  // how light a panel's ground is (0 dark to 1 white), and the words that stick out of their own tile
  const look = (box, tiles) => page.evaluate(async ([box, tiles]) => {
    await Promise.all(document.getAnimations().filter(a => a.effect && a.effect.getComputedTiming().endTime < 5000).map(a => a.finished.catch(() => {})));   // (it has come up)
    const e = document.querySelector(box); if (!e) return null;
    const cs = getComputedStyle(e), cols = (cs.backgroundImage + ' ' + cs.backgroundColor).match(/rgba?\([^)]*\)/g) || [];
    const lum = Math.max(0, ...cols.map(c => c.match(/[\d.]+/g).map(Number)).filter(c => c[3] === undefined || c[3] > .5).map(c => (c[0] * .3 + c[1] * .59 + c[2] * .11) / 255));
    const out = []; for (const t of tiles ? document.querySelectorAll(tiles) : []) { if (!t.offsetParent) continue; const r = document.createRange(); r.selectNodeContents(t); const a = r.getBoundingClientRect(), b = t.getBoundingClientRect(); if (a.width && (a.left < b.left - 1 || a.right > b.right + 1)) out.push(t.textContent.trim().slice(0, 24)); }
    const r = e.getBoundingClientRect(); return { lum: +lum.toFixed(2), out, in: r.left >= -1 && r.right <= innerWidth + 1 && r.top >= -1 && r.bottom <= innerHeight + 1 };
  }, [box, tiles]);
  const good = (name, r) => check(`${at}: ${name}: dark, on the screen, every word inside its tile`, !!r && r.lum < .4 && r.in && !r.out.length, r);
  const shot = async n => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `${n}-${w}.png`) }); };
  const shut = async () => { await page.evaluate(() => document.querySelectorAll('.sh,.ov').forEach(e => e.remove())); await sleep(80); };

  await page.evaluate(() => LFUI.profile.open()); await sleep(300); await shot('profile');
  good('your profile', await look('.sh .card', '.sh .stats div, .sh .pf-cl button, .sh .pf-lab, .sh .pf-lv'));
  check(`${at}: your robot stands at the top of it, with your name under it`, await page.evaluate(async () => { const i = document.querySelector('.pf-hero img'); await i.decode(); const a = i.getBoundingClientRect(), b = document.querySelector('#pfName').getBoundingClientRect(); return i.naturalWidth > 100 && b.top > a.top + a.height / 2 && b.height >= 44; })); await shut();
  await page.evaluate(() => { LFUI.account.choose({ name: 'Wwwwwwwwwwwwwwww', level: 7, lab: 3, matches: 24, coins: 12560, skin: 'blue', t: Date.now() }, { name: 'Joshua', level: 12, lab: 4, matches: 60, coins: 560, skin: 'nothing', t: Date.now() - 9e6 }); }); await sleep(300); await shot('which');
  good('which game', await look('.sh .card', '.ac-g span, .sh .pbtn')); await shut();
  await page.evaluate(() => { LFUI.confirm({ title: 'Leave this match?', text: 'Leaving counts as a defeat.', yes: 'Leave match', no: 'Keep playing' }); }); await sleep(300); await shot('confirm');
  good('a question', await look('.sh .card', '.sh .pbtn, .sh h2')); await shut();
  await page.evaluate(() => { LF.showScr('build'); LF.openSheet('spear'); }); await sleep(400); await shot('card');
  good('a card in the Lab', await look('.dp-box', '.dpc, .dp-go, .sg div')); check(`${at}: ...its second page too`, (await look('.dp-st')).lum < .3);
  await page.evaluate(() => LF.closeSheet()); await sleep(400);
  await page.evaluate(() => LFUI.results.promo(3, null, { preview: true })); await sleep(400); await shot('clearance');
  good('a new clearance', await look('#promo', '#promo .foot .pbtn, #promo .gets span')); await shut();
  await page.evaluate(() => LFUI.results.welcome()); await sleep(400); await shot('trained');
  good('the end of training', await look('#tdone', '#tdone .gl div, #tdone .pbtn')); await shut();

  // every Done is the owner's picture, whole (its corners aren't cut) and the shape it was drawn
  const done = async (name, q) => check(`${at}: ${name}: the owner's DONE button, in its own shape`, await page.evaluate(async q => {
    const b = document.querySelector(q); if (!b) return 'none'; const cs = getComputedStyle(b), m = /url\("?([^")]+)/.exec(cs.backgroundImage); if (!m || !/ui\/done\.webp/.test(m[1])) return 'not the picture';
    const i = new Image(); i.src = m[1]; await i.decode(); const W = b.offsetWidth, H = b.offsetHeight;
    return Math.abs(W / H - i.naturalWidth / i.naturalHeight) < .12 && W >= 100 && H >= 33 && /^done$/i.test(b.textContent.trim()) ? true : [W, H, b.textContent];
  }, q).then(r => { if (r !== true) console.log('      ', r); return r === true; }));
  await page.evaluate(() => { const q = LFProgress.pro, n = LFLabs.of(q.rp).n; LFUI.results.show({ id: 't', t: Date.now(), result: 'win', opp: LFMatchmaking.makeOpponent(LFProgress.findRequest()), rp: { before: 0, after: 30, delta: 30 }, coins: { earned: 30, promo: 0, after: 30 }, promoted: [], reached: [], lab: { before: n, after: n } }); });
  await sleep(300); if (await page.$('#res .donekey')) await done('the results', '#res .donekey');
  check(`${at}: no page errors`, !errors.length, errors.join(' | ')); await context.close();
}
// the two that need the 3D: their markup, and the picture's sheet
const src = f => fs.readFileSync(path.join(root, f), 'utf8');
check('My Lab\'s Done and the Customize console\'s are it too', /class="donekey ml-done"/.test(src('js/ui/customize.js')) && /class="donekey st-done"/.test(src('js/ui/station.js')));
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
