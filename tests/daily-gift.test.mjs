// Headless checks for the daily gift (js/ui/daily.js): the box the present on Home opens into, its nine pockets along a path,
// claiming today's, waiting for the next, midnight passing while you play, closing it, and every phone's size. Its rules are checked in core.test.mjs. Chrome's headless shell (on the GPU, no windows).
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
const box = async page => { await page.evaluate(() => LFUI.daily.open()); await page.waitForFunction(() => LFUI.daily.state().on); await sleep(650); };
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
  if (!o.fresh && !o.home) await box(page);
  return { context, page, errors };
}
const row = p => p.evaluate(() => ({ t: [...document.querySelectorAll('.gb-t')].map(e => e.matches('.done') ? 'done' : e.matches('.wait') ? 'wait' : e.matches('button') ? 'claim' : 'later').join(' '), left: document.querySelector('.gb-t.wait .key b')?.textContent || '', way: document.querySelectorAll('.gb-a.on').length,
  coins: LFProgress.pro.coins, chip: document.querySelector('#resbar [data-coin] b')?.textContent, n: LFProgress.pro.daily.n, saved: JSON.parse(localStorage.getItem(LF_CONFIG.save.key)).pro.daily.n, busy: LFUI.daily.state().busy }));
const FIRST = 40;                  // the first gift's credits (LF_CONFIG.daily), at level 1
const is = (...a) => a.concat(Array(9 - a.length).fill('later')).join(' '), done = n => Array(n).fill('done');
const until = (p, f, ms = 4000) => p.waitForFunction(f, null, { timeout: ms }).then(() => true, () => false);
const tap = async (p, q) => { const b = await p.locator(q).boundingBox(); await p.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); };
const badge = p => p.evaluate(() => { const n = document.querySelector('#homeGift .hg-n'); return n.hidden ? 0 : +n.textContent; });
const collect = async p => { await p.evaluate(() => LF.kit.skip()); await until(p, () => !document.getElementById('kitGo').hidden, 6000); await p.click('#kitGo'); await until(p, () => !LF.kit.K.on); await sleep(400); };

const solid = (p, n) => p.evaluate(async src => {                  // where the thing itself is in one of the Shop's pictures (not its shade, nor its reflection): left, right, top, bottom, in parts of it
  const i = new Image(); i.src = src; await i.decode(); const c = document.createElement('canvas'), w = c.width = i.naturalWidth, h = c.height = i.naturalHeight, x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(i, 0, 0); const d = x.getImageData(0, 0, w, h).data, X = Array(w).fill(0), Y = Array(h).fill(0);
  for (let y = 0; y < h; y++) for (let k = 0; k < w; k++) if (d[(y * w + k) * 4 + 3] >= 250) { X[k]++; Y[y]++; }
  return [X.findIndex(v => v > h * 0.03) / w, X.findLastIndex(v => v > h * 0.03) / w, Y.findIndex(v => v > w * 0.05) / h, Y.findLastIndex(v => v > w * 0.05) / h];
}, 'data:image/webp;base64,' + fs.readFileSync(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'media/shop', n + '.webp')).toString('base64'));

// ---- 1. on every phone ----
for (const size of [[320, 568], [375, 667], [360, 780], [402, 874], [440, 956], [768, 1024]]) {
  const { context, page, errors } = await open({ size, daily: { n: 2, ago: 1 } });
  const r = await page.evaluate(() => {
    const R = e => e.getBoundingClientRect(), b = R(document.querySelector('[data-daily]')), g = R(document.querySelector('.gb')), bar = R(document.querySelector('#resbar [data-coin]')), T = [...document.querySelectorAll('.gb-t')].map(R), x = R(document.querySelector('.gb-x'));
    const mid = t => [t.left + t.width / 2, t.top + t.height / 2], step = T.slice(1).map((t, i) => { const [a, c] = mid(T[i]), [d, e] = mid(t); return [Math.round((d - a) / t.width * 10) / 10, Math.round((e - c) / t.width * 10) / 10]; }), next = step.every(([a, c]) => (Math.abs(a) > 1 && Math.abs(c) < 0.1) || (c > 1 && Math.abs(a) < 0.1));
    const apart = T.every((a, i) => T.every((c, j) => i >= j || a.right < c.left || c.right < a.left || a.bottom < c.top || c.bottom < a.top)), fits = [...document.querySelectorAll('.gb-t .it>b,.gb-t .key>b')].every(e => R(e).left >= R(e.closest('.gb-t')).left - 4 && R(e).right <= R(e.closest('.gb-t')).right + 4);
    const art = [...document.querySelectorAll('.gb img')].every(i => i.naturalWidth > 100), over = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2)?.closest('[data-daily]');
    return { n: T.length, w: Math.round(b.width), h: Math.round(b.height), square: T.every(t => Math.abs(t.width - t.height) < 1), grid: new Set(T.map(t => Math.round(t.left))).size === 3 && new Set(T.map(t => Math.round(t.top))).size === 3, next, apart, fits, on: g.left >= 0 && g.right <= innerWidth && g.bottom <= innerHeight && g.top >= bar.bottom - 1, x: x.width >= 40 && x.height >= 40 && x.right <= innerWidth && x.top >= bar.bottom, art, over: !!over };
  });
  check(`${size.join('x')}: nine in a square, each next to the last, today's big enough to tap`, r.n === 9 && r.w >= 44 && r.h >= 44 && r.square && r.grid && r.next && r.apart && r.fits && r.on && r.x && r.art && r.over, r);
  const m = await page.evaluate(([S, L]) => ['small', 'advanced'].map((n, i) => { const [a, b, t, u] = [S, L][i], e = document.querySelector('.gb-t img.c-' + n), r = e.getBoundingClientRect(), p = e.closest('.gb-t').getBoundingClientRect(); return [(r.left + (a + b) / 2 * r.width - p.left) / p.width, (r.top + (t + u) / 2 * r.height - p.top) / p.height].map(v => Math.round(v * 100) / 100); }), [await solid(page, 'c-small'), await solid(page, 'c-advanced')]);
  check('...and the case and the crate stand in the middle of theirs', m.every(([x, y]) => Math.abs(x - 0.5) < 0.04 && Math.abs(y - 0.5) < 0.06), m);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `daily-${size[0]}.png`) });
  if (errors.length) check('no errors', false, errors.slice(0, 2)); await context.close();
}

// ---- 2. nine gifts, from the present on Home ----
{
  const { context, page, errors } = await open({ home: true });
  await until(page, () => LFUI.gift.state().shown && !LFUI.gift.state().moving, 8000);
  check('the present on Home counts today\'s gift', await badge(page) === 1 && await page.evaluate(() => document.getElementById('nvHome').hidden));
  await tap(page, '#homeGift button'); await until(page, () => LFUI.daily.state().on); await sleep(700);
  const a = await row(page); check('a tap on it opens the box over Home: today\'s gift is there to claim, the first of nine', a.t === is('claim') && a.way === 0 && await page.evaluate(() => LF.scr === 'home' && document.getElementById('nav').inert), a);
  check('small ones first, the big one last', await page.evaluate(() => { const G = LF_CONFIG.daily.gifts, c = G.map((g, i) => [i, g.coins]).filter(x => x[1]).map(x => x[1]); return G.length === 9 && G[0].coins > 0 && c.every((v, i) => !i || v > c[i - 1]) && G[8].case === 'advanced' && document.querySelectorAll('.gb-t.end').length === 1 && document.querySelectorAll('.gb-t')[8].matches('.end'); }));
  await tap(page, '[data-daily]'); await sleep(60); await page.evaluate(() => { LFUI.daily.claim(); LFUI.daily.claim(); });
  const b = await row(page); check('tapped: yours and saved at once, however many taps; the balance waits for the credits', b.coins === a.coins + FIRST && b.n === 1 && b.saved === 1 && b.chip === String(a.coins), b);
  await page.evaluate(() => LFUI.refresh());                      // (drawn again while it bursts)
  check('...and then it counts up', await until(page, () => !LFUI.daily.state().busy && document.querySelector('#resbar [data-coin] b').textContent === String(LFProgress.coins()), 15000), await row(page));   // (once they have fallen: credits-fall.test.mjs)
  const c = await row(page); check('then it is ticked, the way to the next is lit, and that one waits with the hours left', c.t === is('done', 'wait') && c.left === '12h' && c.way === 1 && c.coins === a.coins + FIRST, c);
  check('the present counts nothing more today', await badge(page) === 0 && await page.evaluate(() => document.querySelector('#homeGift button').getAttribute('aria-label') === 'Daily gifts'));
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'daily-waiting.png') });
  await page.reload(); await ready(page); await page.evaluate(() => LF.goHome()); await box(page);
  const d = await row(page); check('the game opened again: still claimed', d.t === c.t && d.coins === c.coins, d);
  check('a tap on the one that waits does nothing', await page.evaluate(() => { document.querySelector('.gb-t.wait').click(); LFUI.daily.claim(); return LFProgress.pro.daily.n === 1 && !LFUI.daily.state().busy && LFUI.daily.state().open; }));

  // the second day: elements
  await page.clock.setFixedTime(T('2026-12-16T08:00:00')); await page.evaluate(() => document.dispatchEvent(new Event('visibilitychange'))); await sleep(60);
  check('back the next day: it is there, without a reload', (await row(page)).t === is('done', 'claim'));
  const m0 = await page.evaluate(() => Object.values(LF.ob.mats).reduce((x, y) => x + y, 0)); await tap(page, '[data-daily]');
  check('elements open in the reveal, over the box', await until(page, () => LF.kit.K.on) && await page.evaluate(() => { const k = document.getElementById('kitGo').closest('#kit'), r = k.getBoundingClientRect(); return !!document.elementFromPoint(r.width / 2, r.height / 2).closest('#kit'); })); check('...ten of them', await page.evaluate(m => Object.values(LF.ob.mats).reduce((x, y) => x + y, 0) - m, m0) === 10);
  await collect(page); check('...and the box is there behind them', await page.evaluate(() => LFUI.daily.state().open && LF.scr === 'home'));
  // four days away, then the rest of the nine, the last of them the big case
  for (const [i, day] of [[2, 20], [3, 21], [4, 25], [5, 26], [6, 27], [7, 28]]) { await page.clock.setFixedTime(T(`2026-12-${day}T09:00:00`)); await page.evaluate(() => { LFUI.daily.tick(); LFProgress.claimDaily(); LFUI.refresh(); }); const r = await row(page); if (r.n !== i + 1) check('a gift on ' + day, false, r); }
  await page.evaluate(() => { LFProgress.pro.cases = []; LFProgress.save(); });
  await page.clock.setFixedTime(T('2027-01-03T09:00:00')); await page.evaluate(() => LFUI.daily.tick());
  const e = await row(page); check('days missed on the way cost nothing: the ninth is next', e.t === is(...done(8), 'claim') && e.way === 8, e);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'daily-ninth.png') });
  await tap(page, '[data-daily]'); check('the ninth, the big case, opens straight away', await until(page, () => LF.kit.K.on) && await page.evaluate(() => LFProgress.pro.cases.length === 0 && LFProgress.pro.opened[0].tier === 'advanced'));
  await collect(page); const f = await row(page); check('and the box is filled again', f.t === is('wait') && f.n === 9 && f.way === 0, f);
  check('no errors', !errors.length, errors.slice(0, 3)); await context.close();
}

// ---- 3. closing it ----
{
  const { context, page, errors } = await open({ daily: { n: 1, ago: 1 } }), shut = () => until(page, () => !LFUI.daily.state().open && !document.getElementById('giftBox') && !document.getElementById('nav').inert && !document.getElementById('pages').inert && !document.getElementById('shell').classList.contains('gbm'), 1500);
  await tap(page, '.gb-x'); check('the red X closes it', await shut());
  await box(page); await tap(page, '.gb-t.end'); await sleep(300); check('a tap inside it does not', await page.evaluate(() => LFUI.daily.state().open));
  await page.touchscreen.tap(200, 862); check('a tap beside it does, and goes no further', await shut() && await page.evaluate(() => LF.scr === 'home'));
  await box(page); await page.keyboard.press('Escape'); check('so does Escape', await shut());
  await page.evaluate(() => LFUI.daily.open()); await page.evaluate(() => LFUI.daily.close()); check('closed before it has opened: nothing is left of it', await shut());
  await box(page); await page.evaluate(() => LFUI.H.page('shop')); check('leaving Home takes it along', await shut());
  check('nothing claimed by any of that', await page.evaluate(() => LFProgress.pro.daily.n === 1)); check('no errors', !errors.length, errors.slice(0, 3)); await context.close();
}

// ---- 4. midnight while you are in the game; leaving while it bursts ----
{
  const { context, page, errors } = await open({ now: '2026-12-15T23:59:59.300', daily: { n: 1, ago: 0 } });
  const a = await row(page); check('a minute to midnight', a.t === is('done', 'wait') && a.left === '1m', a);
  await page.evaluate(() => LFUI.daily.tick()); await page.clock.setFixedTime(T('2026-12-16T00:00:00.100'));
  check('midnight: it is there by itself', await until(page, () => !!document.querySelector('[data-daily]'), 2500), await row(page));
  check('and the present on Home counts it', await badge(page) === 1); await page.evaluate(() => LFUI.daily.close(true));
  await page.evaluate(() => { LFProgress.claimDaily(); LF.goHome(); }); await sleep(100); check('(opened: no number)', await badge(page) === 0);
  await page.evaluate(() => LFUI.daily.tick()); await page.clock.setFixedTime(T('2026-12-17T07:00:00')); await page.evaluate(() => LFUI.daily.tick());
  check('a new day while you are on Home: the present counts it at once', await badge(page) === 1);
  // a match over midnight: nothing is disturbed, and Home knows afterwards
  await page.evaluate(() => { LFProgress.claimDaily(); LF.goHome(); LFUI.daily.tick(); document.getElementById('shell').hidden = true; }); await page.clock.setFixedTime(T('2026-12-18T00:01:00')); await page.evaluate(() => LFUI.daily.tick());
  check('in a match it waits', await badge(page) === 0); await page.evaluate(() => { document.getElementById('shell').hidden = false; LF.goHome(); }); await sleep(60); check('...and it is there when you are back', await badge(page) === 1);
  // n is 3 now: the fourth gift, elements. The box closed before it has burst
  await box(page); const c0 = await page.evaluate(() => LFProgress.pro.daily.n);
  await page.evaluate(() => { document.querySelector('[data-daily]').click(); LFUI.daily.close(); }); await sleep(1000);
  check('closed while it bursts: yours, and nothing opens over Home', await page.evaluate(n => LFProgress.pro.daily.n === n + 1 && !LF.kit.K.on && !LFUI.daily.state().busy && LF.scr === 'home', c0)); check('...and the number is right', await badge(page) === 0);
  check('no errors', !errors.length, errors.slice(0, 3)); await context.close();
}

// ---- 5. less motion; a wrong date; before training is done; an older save ----
{
  const r = await open({ reduce: true }); await r.page.evaluate(() => document.querySelector('[data-daily]').click()); await sleep(80);
  const s = await row(r.page); check('with reduced motion it is simply claimed', s.n === 1 && s.chip === String(s.coins) && s.t === is('done', 'wait') && !s.busy, s); await r.context.close();
  const w = await open({ daily: { n: 3, ago: -900 }, home: true }); await w.page.reload(); await ready(w.page); await w.page.evaluate(() => LF.goHome()); await box(w.page);
  const v = await row(w.page); check('opened with the date years ahead: the next is tomorrow\'s, not years away', v.t === is(...done(3), 'wait') && v.left === '12h', v);
  await w.page.clock.setFixedTime(T('2026-12-16T10:00:00')); await w.page.evaluate(() => LFUI.daily.tick()); check('...and tomorrow it is there', (await row(w.page)).t === is(...done(3), 'claim')); await w.context.close();
  const f = await open({ fresh: true }); check('none before training is done, and no box', await f.page.evaluate(() => { LFUI.daily.open(); return !LFUI.daily.state().open && !LFProgress.dailyReady() && !LFProgress.claimDaily() && LFProgress.pro.daily.n === 0; })); await f.context.close();
  const o = await open({ home: true }); await o.page.evaluate(() => { const k = LF_CONFIG.save.key, d = JSON.parse(localStorage.getItem(k)); delete d.pro.daily; LFSave.persist = () => true; localStorage.setItem(k, JSON.stringify(d)); }); await o.page.reload(); await ready(o.page); await sleep(300);
  check('a save from before there was one: the first gift waits, the rest as it was', await o.page.evaluate(() => LFProgress.dailyReady() && LFProgress.pro.tutorial && LFProgress.pro.daily.n === 0) && !o.errors.length, o.errors.slice(0, 2)); await o.context.close();
}
console.log(`${pass} passed, ${fail} failed`);
await browser.close(); process.exit(fail ? 1 : 0);
