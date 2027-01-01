// Headless checks for the researcher badge at each lab clearance (js/ui/hub.js upgrade, css/progression.css, tools/home_badge/looks.py): every clearance has a
// card of its own, your name can be read on all of them, and a new one comes on Home, seen, once its clearance has been granted; never before. Chrome's headless shell.
// Usage: node tests/badge.test.mjs [screenshotDir]
//   PLAYWRIGHT_CORE: path to a playwright-core package; CHROME_SHELL: path to chrome-headless-shell.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href, SHOTS = process.argv[2] || null; if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' && !ok ? '  — ' + JSON.stringify(detail) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--allow-file-access-from-files'] });
const until = (page, fn, arg, ms = 30000) => page.waitForFunction(fn, arg, { timeout: ms }).then(() => true, () => false);

async function open(pro, o = {}) {       // Home, as a player with this record finds it
  const context = await browser.newContext({ viewport: { width: 393, height: 852 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: o.still ? 'reduce' : 'no-preference' });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort()); context.setDefaultTimeout(60000);
  const page = await context.newPage(), errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(pro => { if (localStorage.getItem('labfighters')) return; const own = { spear: 1, wall: 1, crawler: 1, hand: 1, ball: 1 };
    localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: 'SynthZed', ob: { v: 9, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, own, bp: own }, sv: 2, pro })); }, Object.assign({ tutorial: true, tutorialPaid: true, coins: 500 }, pro));
  await page.goto(URL_ + '?av=1', { timeout: 90000 }); await page.waitForFunction(() => window.LF && LF.G && window.LFUI && LFUI.hub && document.querySelector('#homeName .nm-n')); return { context, page, errors };
}
const badge = page => page.evaluate(() => { const n = document.querySelector('#homeName .nm-n'), b = n.querySelector('b'); return { n: +n.dataset.clr, pic: (getComputedStyle(n, '::before').backgroundImage.match(/media\/home\/([\w-]+\.webp)/) || [])[1], ink: getComputedStyle(b).color, at: LFUI.hub.badge }; });
const paid = { promoted: Object.fromEntries([2, 3, 4, 5, 6, 7, 8, 9, 10].map(n => [n, 1])) };

// ---------- 1. one for each clearance ----------
{
  const { context, page, errors } = await open({ rp: 0, labMax: 1 }); const seen = [];
  check('the first is the badge as it always was', JSON.stringify(await badge(page)) === JSON.stringify({ n: 1, pic: 'badge.webp', ink: 'rgb(23, 18, 46)', at: 1 }), await badge(page));
  await page.evaluate(() => { for (const e of document.querySelectorAll('.ov')) e.remove(); document.querySelector('#homeName .nm-n').style.visibility = ''; });
  const bad = [], black = [];
  for (let n = 1; n <= 10; n++) {
    await page.evaluate(n => { const e = document.querySelector('#homeName .nm-n'); e.dataset.clr = n; e.classList.toggle('dk', n > 3); e.classList.remove('in'); }, n); const b = await badge(page); seen.push(b.pic);
    const c = await page.evaluate(async f => { const i = new Image(); i.src = 'media/home/' + f; await i.decode(); const k = document.createElement('canvas'); k.width = i.naturalWidth; k.height = i.naturalHeight; const x = k.getContext('2d'); x.drawImage(i, 0, 0);
      const U = k.width / 252, d = x.getImageData((8 + 70) * U, (25.5 + 39) * U, 150 * U, 20 * U).data; let s = 0; for (let j = 0; j < d.length; j += 4) s += d[j] * .3 + d[j + 1] * .59 + d[j + 2] * .11; return [k.width, k.height, s / (d.length / 4)]; }, b.pic).catch(e => [0, 0, String(e)]);
    if (c[0] !== 1008 || c[1] !== 440) bad.push([n, c]); if (n > 3 ? !(c[2] < 90) || b.ink !== 'rgb(255, 255, 255)' : !(c[2] > 190) || b.ink === 'rgb(255, 255, 255)') black.push([n, c, b.ink]);
    if (SHOTS) { await sleep(150); await page.screenshot({ path: path.join(SHOTS, `badge-${n}.png`), clip: { x: 0, y: 40, width: 393, height: 130 } }); }
  }
  check('ten clearances, ten cards, all the same size', new Set(seen).size === 10 && !bad.length, [seen, bad]); check('your name stands out on every one: dark on a light card, white on a dark one', !black.length, black);
  check('no errors', !errors.length, errors.slice(0, 3)); await context.close();
}
// ---------- 2. a new one comes on Home, before your eyes ----------
{
  const { context, page, errors } = await open(Object.assign({ rp: 595, best: 595, labMax: 2, claimed: {} }, paid));
  check('Clearance 2: its badge', (await badge(page)).n === 2);
  await page.evaluate(() => { const id = LFProgress.startMatch({ name: 'Nova', rp: 590, ai: true }) || LFProgress.pro.live.id; LFProgress.endMatch(id, 'win'); LFUI.refresh(); });
  check('a win into Clearance 3: it is granted first, over the badge you had', await until(page, () => document.getElementById('promo')) && (await badge(page)).n === 2 && await page.evaluate(() => LFProgress.pro.labMax === 3), await badge(page));
  await sleep(400); await page.evaluate(() => document.querySelector('#promo [data-act="go"]').click()); await until(page, () => !document.getElementById('promo'));
  await until(page, () => LF.scr === 'build', null, 4000); await sleep(900); check('on the way to your new cards in the Lab it isn\'t used up unseen', await page.evaluate(() => LF.scr === 'home' || LFUI.hub.badge === 2));
  await page.evaluate(() => LF.goHome()); check('on Home it shakes', await until(page, () => document.querySelector('#homeName .nm-n.up, #homeName .nm-n[data-clr="3"]')));
  check('...and is the better one', await until(page, () => document.querySelector('#homeName .nm-n[data-clr="3"]')) && (await badge(page)).pic === 'badge-3.webp', await badge(page));
  check('...which comes to rest', await until(page, () => !document.querySelector('#homeName .nm-n.new, #homeName .nm-n.up'))); if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'home-3.png') });
  await page.evaluate(() => LFUI.refresh()); await sleep(1200); check('only once', await page.evaluate(() => !document.querySelector('#homeName .nm-n.up, #homeName .nm-n.new')) && (await badge(page)).n === 3);
  check('no errors', !errors.length, errors.slice(0, 3)); await context.close();
}
// ---------- 3. whoever had more than 300 a clearance on 2027-01-01 is granted the ones they are past ----------
{
  const { context, page, errors } = await open({ rp: 1700, best: 1700, labMax: 4, promoted: { 2: 1, 3: 1, 4: 1 } }, { still: true }); const said = [];
  for (let i = 0; i < 4 && await until(page, k => { const p = document.getElementById('promo'); return p && !p.classList.contains('out') && p.querySelector('.no').textContent !== k; }, said[said.length - 1] || '', i < 2 ? 30000 : 4000); i++) { said.push(await page.evaluate(() => document.querySelector('#promo:not(.out) .no').textContent)); check(`Clearance ${said[i]} granted: still the badge they had`, (await badge(page)).n === 4, await badge(page)); await page.evaluate(() => document.querySelector('#promo:not(.out) [data-act="go"]').click()); await sleep(900); await page.evaluate(() => LF.goHome()); }      // (to the Lab with its cards, and back on Home the next one is granted)
  check('1,700 Chemical X was Clearance 4, and is 6: both are granted, in turn', said.join() === '5,6' && await page.evaluate(() => LFProgress.pro.rp === 1700 && LFProgress.pro.labMax === 6), said);
  check('then the badge is Clearance 6\'s (with less motion: at once)', await until(page, () => LFUI.hub.badge === 6), await badge(page));
  await page.reload({ timeout: 90000 }); await page.waitForFunction(() => window.LFUI && LFUI.hub && document.querySelector('#homeName .nm-n')); await sleep(1500); check('opened again: the same badge, and nothing granted twice', (await badge(page)).n === 6 && !(await page.$('#promo')));
  check('no errors', !errors.length, errors.slice(0, 3)); await context.close();
}
console.log(`\n${pass} passed, ${fail} failed`); await browser.close(); process.exit(fail ? 1 : 0);
