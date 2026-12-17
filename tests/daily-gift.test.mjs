// Headless checks for the daily gift (js/ui/daily.js): the row on the Rewards page, opening today's, waiting for the next, midnight
// passing while you play, and every phone's size. Its rules are checked in core.test.mjs. Chrome's headless shell (on the GPU, no windows).
// Usage: node tests/daily-gift.test.mjs [screenshotDir]
//   PLAYWRIGHT_CORE: path to a playwright-core package; CHROME_SHELL: path to chrome-headless-shell.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;
const SHOTS = process.argv[2] || null; if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + JSON.stringify(detail) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const T = s => new Date(s + '-07:00');                            // the phone is in Phoenix: no summer time

async function ready(page) {
  await page.waitForFunction(() => window.LF && LF.G && typeof HOMEBOT !== 'undefined' && window.LFUI && LFUI.daily && LFUI.gift);
  await page.evaluate(() => { LFMatchmaking.use({ kind: 'test', find() { let no; const promise = new Promise((r, j) => { no = j; }); return { promise, cancel() { no(Object.assign(new Error('c'), { cancelled: true })); return true; } }; } }); });
}
async function open(o = {}) {
  const [width, height] = o.size || [402, 874], tall = height / width > 2;
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, timezoneId: 'America/Phoenix', reducedMotion: o.reduce ? 'reduce' : 'no-preference' });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const page = await context.newPage(), errors = [];
  const cdp = await context.newCDPSession(page); await cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: tall ? 59 : 20, bottom: tall ? 34 : 0, left: 0, right: 0 } });
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error' && !/ERR_F|net::/.test(m.text())) errors.push(m.text()); });
  await page.clock.setFixedTime(T(o.now || '2026-12-15T12:00:00'));
  await page.goto(URL_); await ready(page);
  if (!o.fresh) await page.evaluate(d => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); const p = LFProgress.pro; if (d) p.daily = { n: d.n, last: LFDaily.day() - d.ago }; LFProgress.save(); LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove()); }, o.daily || null);
  if (!o.fresh && !o.home) { await page.evaluate(() => LFUI.H.page('rewards')); await sleep(450); }
  return { context, page, errors };
}
const row = p => p.evaluate(() => ({ t: [...document.querySelectorAll('.dg-t')].map(e => e.matches('.done') ? 'done' : e.matches('.wait') ? 'wait' : e.matches('button') ? 'claim' : 'later').join(' '), left: document.querySelector('.dg .wait b')?.textContent || '',
  coins: LFProgress.pro.coins, chip: document.querySelector('#rwS [data-coin] b')?.textContent, n: LFProgress.pro.daily.n, saved: JSON.parse(localStorage.getItem(LF_CONFIG.save.key)).pro.daily.n, busy: LFUI.daily.state().busy }));
const until = (p, f, ms = 4000) => p.waitForFunction(f, null, { timeout: ms }).then(() => true, () => false);
const tap = async (p, q) => { const b = await p.locator(q).boundingBox(); await p.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); };
const badge = p => p.evaluate(() => { const n = document.querySelector('#homeGift .hg-n'); return n.hidden ? 0 : +n.textContent; });

// ---- 1. on every phone ----
for (const size of [[320, 568], [375, 667], [360, 780], [402, 874], [440, 956], [768, 1024]]) {
  const { context, page, errors } = await open({ size, daily: { n: 2, ago: 1 } });
  const r = await page.evaluate(() => {
    const R = e => e.getBoundingClientRect(), b = R(document.querySelector('[data-daily]')), d = R(document.querySelector('.dg')), body = R(document.getElementById('rwB')), c = R(document.querySelector('.dg-c')), T = [...document.querySelectorAll('.dg-t')].map(R);
    const fits = [...document.querySelectorAll('.dg-t>b')].every(e => R(e).left >= R(e.parentNode).left - 1 && R(e).right <= R(e.parentNode).right + 1), you = R(document.getElementById('youMk')), nav = R(document.getElementById('nav'));
    return { w: Math.round(b.width), h: Math.round(b.height), one: T.length === 7 && T.every(t => Math.abs(t.top - T[0].top) < 1) && T.every((t, i) => !i || t.left >= T[i - 1].right), on: d.left >= 0 && d.right <= innerWidth, road: body.top >= d.bottom, label: c.left >= d.left && c.right <= d.right && c.width >= 44, fits, you: you.top >= body.top && you.bottom <= nav.top, art: document.querySelector('.dg-p img').naturalWidth > 100 };
  });
  check(`${size.join('x')}: seven in one row, today's big enough to tap, the road under it`, r.w >= 44 && r.h >= 44 && r.one && r.on && r.road && r.label && r.fits && r.you && r.art, r);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `daily-${size[0]}.png`) });
  if (errors.length) check('no errors', false, errors.slice(0, 2)); await context.close();
}

// ---- 2. a week of gifts, from the present on Home ----
{
  const { context, page, errors } = await open({ home: true });
  await until(page, () => LFUI.gift.state().shown && !LFUI.gift.state().moving, 8000);
  check('the present on Home counts today\'s gift', await badge(page) === 1 && await page.evaluate(() => document.getElementById('nvHome').hidden));
  await tap(page, '#homeGift button'); await until(page, () => LF.scr === 'rewards'); await sleep(500);
  const a = await row(page); check('a tap on it: today\'s gift is there to claim, the first of seven', a.t === 'claim later later later later later later', a);
  await tap(page, '[data-daily]'); await sleep(60); await page.evaluate(() => { LFUI.daily.claim(); LFUI.daily.claim(); });
  const b = await row(page); check('tapped: yours and saved at once, however many taps; the balance waits for the credits', b.coins === a.coins + 20 && b.n === 1 && b.saved === 1 && b.chip === String(a.coins), b);
  await page.evaluate(() => LFUI.refresh());                      // (the page drawn again while it bursts)
  check('...and then it counts up', await until(page, n => !LFUI.daily.state().busy && document.querySelector('#rwS [data-coin] b').textContent === String(LFProgress.coins()), 15000), await row(page));   // (once they have fallen: credits-fall.test.mjs)
  const c = await row(page); check('then it is ticked, and the next waits with the hours left', c.t === 'done wait later later later later later' && c.left === '12h' && c.coins === a.coins + 20, c);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'daily-waiting.png') });
  await page.reload(); await ready(page); await page.evaluate(() => LFUI.H.page('rewards')); await sleep(400);
  const d = await row(page); check('the game opened again: still claimed', d.t === c.t && d.coins === c.coins, d);
  check('a tap on the one that waits does nothing', await page.evaluate(() => { document.querySelector('.dg .wait').click(); LFUI.daily.claim(); return LFProgress.pro.daily.n === 1 && !LFUI.daily.state().busy; }));

  // the second day: elements
  await page.clock.setFixedTime(T('2026-12-16T08:00:00')); await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await sleep(60);
  check('back the next day: it is there, without a reload', (await row(page)).t === 'done claim later later later later later');
  const m0 = await page.evaluate(() => Object.values(LF.ob.mats).reduce((x, y) => x + y, 0)); await tap(page, '[data-daily]');
  check('elements open in the reveal', await until(page, () => LF.kit.K.on)); check('...ten of them', await page.evaluate(m => Object.values(LF.ob.mats).reduce((x, y) => x + y, 0) - m, m0) === 10);
  await page.evaluate(() => LF.kit.skip()); await until(page, () => !document.getElementById('kitGo').hidden, 6000); await page.click('#kitGo'); await sleep(500);
  // four days away, then the rest of the week, the last of them a case
  for (const [i, day] of [[2, 20], [3, 21], [4, 25], [5, 26]]) { await page.clock.setFixedTime(T(`2026-12-${day}T09:00:00`)); await page.evaluate(() => { LFUI.daily.tick(); LFProgress.claimDaily(); LFUI.refresh(); }); const r = await row(page); if (r.n !== i + 1) check('a gift on ' + day, false, r); }
  await page.clock.setFixedTime(T('2027-01-03T09:00:00')); await page.evaluate(() => LFUI.daily.tick());
  const e = await row(page); check('days missed on the way cost nothing: the seventh is next', e.t === 'done done done done done done claim', e);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'daily-seventh.png') });
  await tap(page, '[data-daily]'); check('the seventh, a case, opens straight away', await until(page, () => LF.kit.K.on) && await page.evaluate(() => LFProgress.pro.cases.length === 0 && LFProgress.pro.opened[0].tier === 'small'));
  await page.evaluate(() => LF.kit.skip()); await until(page, () => !document.getElementById('kitGo').hidden, 6000); await page.click('#kitGo'); await sleep(500);
  const f = await row(page); check('and the row starts again', f.t === 'wait later later later later later later' && f.n === 7, f);
  check('no errors', !errors.length, errors.slice(0, 3)); await context.close();
}

// ---- 3. midnight while you are in the game; leaving while it bursts ----
{
  const { context, page, errors } = await open({ now: '2026-12-15T23:59:59.300', daily: { n: 1, ago: 0 } });
  const a = await row(page); check('a minute to midnight', a.t === 'done wait later later later later later' && a.left === '1m', a);
  await page.evaluate(() => LFUI.daily.tick()); await page.clock.setFixedTime(T('2026-12-16T00:00:00.100'));
  check('midnight: it is there by itself', await until(page, () => !!document.querySelector('[data-daily]'), 2500), await row(page));
  await page.evaluate(() => LF.goHome()); await sleep(500); check('and the present on Home counts it', await badge(page) === 1);
  await page.evaluate(() => { LFProgress.claimDaily(); LF.goHome(); }); await sleep(100); check('(opened: no number)', await badge(page) === 0);
  await page.evaluate(() => LFUI.daily.tick()); await page.clock.setFixedTime(T('2026-12-17T07:00:00')); await page.evaluate(() => LFUI.daily.tick());
  check('a new day while you are on Home: the present counts it at once', await badge(page) === 1);
  // a match over midnight: nothing is disturbed, and Home knows afterwards
  await page.evaluate(() => { LFProgress.claimDaily(); LF.goHome(); LFUI.daily.tick(); document.getElementById('shell').hidden = true; }); await page.clock.setFixedTime(T('2026-12-18T00:01:00')); await page.evaluate(() => LFUI.daily.tick());
  check('in a match it waits', await badge(page) === 0); await page.evaluate(() => { document.getElementById('shell').hidden = false; LF.goHome(); }); await sleep(60); check('...and it is there when you are back', await badge(page) === 1);
  // n is 3 now: the fourth gift, elements. Away from the page before it has burst
  await page.evaluate(() => { LFUI.H.page('rewards'); }); await sleep(450); const c0 = await page.evaluate(() => LFProgress.pro.daily.n);
  await page.evaluate(() => { document.querySelector('[data-daily]').click(); LF.goHome(); }); await sleep(1000);
  check('left while it bursts: yours, and nothing opens over Home', await page.evaluate(n => LFProgress.pro.daily.n === n + 1 && !LF.kit.K.on && !LFUI.daily.state().busy && LF.scr === 'home', c0)); check('...and the number is right', await badge(page) === 0);
  check('no errors', !errors.length, errors.slice(0, 3)); await context.close();
}

// ---- 4. less motion; a wrong date; before training is done; an older save ----
{
  const r = await open({ reduce: true }); await r.page.evaluate(() => document.querySelector('[data-daily]').click()); await sleep(80);
  const s = await row(r.page); check('with reduced motion it is simply claimed', s.n === 1 && s.chip === String(s.coins) && s.t.startsWith('done wait') && !s.busy, s); await r.context.close();
  const w = await open({ daily: { n: 3, ago: -900 } }); await w.page.reload(); await ready(w.page); await w.page.evaluate(() => LFUI.H.page('rewards')); await sleep(400);
  const v = await row(w.page); check('opened with the date years ahead: the next is tomorrow\'s, not years away', v.t.startsWith('done done done wait') && v.left === '12h', v);
  await w.page.clock.setFixedTime(T('2026-12-16T10:00:00')); await w.page.evaluate(() => LFUI.daily.tick()); check('...and tomorrow it is there', (await row(w.page)).t.startsWith('done done done claim')); await w.context.close();
  const f = await open({ fresh: true }); check('none before training is done', await f.page.evaluate(() => !LFProgress.dailyReady() && !LFProgress.claimDaily() && LFProgress.pro.daily.n === 0)); await f.context.close();
  const o = await open({ home: true }); await o.page.evaluate(() => { const k = LF_CONFIG.save.key, d = JSON.parse(localStorage.getItem(k)); delete d.pro.daily; LFSave.persist = () => true; localStorage.setItem(k, JSON.stringify(d)); }); await o.page.reload(); await ready(o.page); await sleep(300);
  check('a save from before there was one: the first gift waits, the rest as it was', await o.page.evaluate(() => LFProgress.dailyReady() && LFProgress.pro.tutorial && LFProgress.pro.daily.n === 0) && !o.errors.length, o.errors.slice(0, 2)); await o.context.close();
}
console.log(`${pass} passed, ${fail} failed`);
await browser.close(); process.exit(fail ? 1 : 0);
