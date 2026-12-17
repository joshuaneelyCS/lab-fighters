// Headless checks for the present on Home (js/ui/gift.js): where it stands on every phone, its mark when today's gift waits, the tap that opens the
// daily gifts (their box: daily-gift.test.mjs), the robot that opens nothing, how it hops and how it keeps out of the way of FIGHT and Customize. Chrome's headless shell (on the GPU, no windows).
// Usage: node tests/home-gift.test.mjs [screenshotDir]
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
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--allow-file-access-from-files', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });

async function open(o = {}) {
  const [width, height] = o.size || [402, 874], tall = height / width > 2;
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: o.reduce ? 'reduce' : 'no-preference' });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  if (o.noArt) await context.route(/media\/gift\//, r => r.abort());
  const page = await context.newPage(), errors = [];
  const cdp = await context.newCDPSession(page); await cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: tall ? 59 : 20, bottom: tall ? 34 : 0, left: 0, right: 0 } });
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error' && !/ERR_F|net::/.test(m.text())) errors.push(m.text()); });
  await page.goto(URL_ + (o.arm ? '?station=1' : ''));
  await page.waitForFunction(() => window.LF && LF.G && typeof HOMEBOT !== 'undefined' && window.LFUI && LFUI.gift);
  if (!o.fresh) {
    await page.evaluate(rp => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); const p = LFProgress.pro; p.rp = p.best = rp; LFProgress.save(); LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove());
      LFMatchmaking.use({ kind: 'test', find() { let no; const promise = new Promise((r, j) => { no = j; }); return { promise, cancel() { no(Object.assign(new Error('c'), { cancelled: true })); return true; } }; } }); }, o.rp || 0);
    if (!o.noArt) await page.waitForFunction(() => LFUI.gift.state().shown && !LFUI.gift.state().moving, null, { timeout: 8000 });
  }
  return { context, page, errors };
}
const S = p => p.evaluate(() => LFUI.gift.state());
const until = (p, f, ms = 4000) => p.waitForFunction(f, null, { timeout: ms }).then(() => true, () => false);

// ---- 1. where it stands ----
for (const size of [[320, 568], [375, 667], [360, 640], [360, 780], [390, 844], [402, 874], [440, 956], [768, 1024]]) {
  const { context, page, errors } = await open({ size, rp: 260, arm: true });
  await until(page, () => LFUI.station.state().out > 0.97);
  const r = await page.evaluate(() => {
    const R = q => document.querySelector(q).getBoundingClientRect(), b = R('#homeGift button'), n = R('.hg-n');
    const over = q => { const e = document.querySelector(q); if (!e || e.hidden) return 0; const a = e.getBoundingClientRect(), x = Math.min(a.right, b.right) - Math.max(a.left, b.left), y = Math.min(a.bottom, b.bottom) - Math.max(a.top, b.top); return x > 0 && y > 0 ? Math.round(x * y) : 0; };
    const f = R('.hbattle'), at = (x, y) => { const e = document.elementFromPoint(x, y); return !!e && !!e.closest('#homeGift'); };
    return { w: b.width, h: b.height, right: innerWidth - b.right, low: b.bottom / innerHeight, side: b.left + b.width / 2 > innerWidth / 2 + 60, free: document.getElementById('homeGift').contains(document.elementFromPoint(b.left + b.width * 0.6, b.top + b.height * 0.5)), shows: 1 - over('.hbattle') / (b.width * b.height), fight: over('.hbattle') / (f.width * f.height), over: ['#stArm', '#nav', '.la-tap', '.la-plane'].map(q => [q, over(q)]).filter(a => a[1]), mid: at(b.left + b.width / 2, b.top + b.height / 2), behind: !over('.hbattle') || !!document.elementFromPoint((f.right + b.left) / 2, (f.top + b.bottom) / 2)?.closest('.hbattle'), badge: n.width > 20 && n.bottom < f.top + 2 };
  });
  check(`${size.join('x')}: at the bottom right, on the screen, big enough to tap`, r.w >= (size[1] < 600 ? 92 : 108) && r.h >= (size[1] < 600 ? 104 : 120) && r.right >= 4 && r.low > 0.6 && r.side && r.mid && r.badge, r);
  check('...over no other button, and FIGHT is in front of its corner', !r.over.length && r.fight < 0.14 && r.behind && r.free && r.shows > 0.8, { over: r.over, fight: +r.fight.toFixed(3), shows: +r.shows.toFixed(2) });
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `gift-${size[0]}.png`) });
  if (errors.length) check('no errors', false, errors.slice(0, 2));
  await context.close();
}

// ---- 2. the count, the hops, the tap ----
{
  const { context, page, errors } = await open({ rp: 260 });
  const a = await page.evaluate(() => ({ n: document.querySelector('.hg-n').textContent, hid: document.querySelector('.hg-n').hidden, ready: LFMilestones.ready(LFProgress.pro).length, flask: +document.querySelector('.rt-n').textContent, daily: LFProgress.dailyReady(), label: document.querySelector('#homeGift button').getAttribute('aria-label') }));
  check('its number is today\'s gift only: the rewards of your Chemical X are counted on the flask', !a.hid && a.n === '1' && a.ready >= 2 && a.flask >= a.ready && a.daily && a.label === 'Daily gifts: one to claim', a);
  const bot = await page.evaluate(() => { const r = document.getElementById('botTap').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }); await page.touchscreen.tap(bot.x, bot.y); await sleep(500);
  check('a tap on your robot does nothing', await page.evaluate(() => LF.scr === 'home' && !LFUI.daily.state().open && !LFUI.exhibits.on && !document.querySelector('.ov') && !document.querySelector('button#botTap')));
  check('the old bubble over the robot\'s head is gone', await page.evaluate(() => !document.querySelector('.bt-gift')));
  const h0 = (await S(page)).hops; check('something waiting: it hops by itself', await until(page, n => LFUI.gift.state().hops > 0, 8000), { before: h0 });
  if (SHOTS) for (let i = 0; i < 8; i++) { await page.evaluate(t => { for (const q of ['.hg-body', '#homeGiftFloor']) for (const x of document.querySelector(q).getAnimations()) { x.pause(); x.currentTime = t; } }, i * 100); await page.screenshot({ path: path.join(SHOTS, `hop-${i}.png`), clip: { x: 262, y: 470, width: 140, height: 230 } }); }
  await page.evaluate(() => { for (const q of ['.hg-body', '#homeGiftFloor']) for (const x of document.querySelector(q).getAnimations()) x.finish(); });
  const b = await page.locator('#homeGift button').boundingBox();
  await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2);
  check('a tap opens the daily gifts, over Home', await until(page, () => LFUI.daily.state().on, 1500) && await page.evaluate(() => LF.scr === 'home'));
  await page.evaluate(() => { LFUI.daily.close(true); LFUI.H.page('shop'); }); await sleep(500); const s = await S(page); check('nothing of it runs on another page', !s.due, s);
  await page.evaluate(() => LF.goHome()); await sleep(600);
  const c = await S(page); check('back on Home it is simply there', c.here && !c.gone && c.shown, c);
  await page.evaluate(() => { for (const m of LFMilestones.ready(LFProgress.pro)) LFProgress.claim(m.id); LFProgress.claimDaily(); LFProgress.pro.cases = []; LFProgress.save(); LF.goHome(); }); await sleep(300);
  const e = await page.evaluate(() => ({ n: document.querySelector('.hg-n').hidden, left: LFMilestones.ready(LFProgress.pro).length, s: LFUI.gift.state() }));
  check('all claimed: no number', e.left === 0 && e.n && e.s.waiting === 0 && e.s.shown, e);
  check('no errors', !errors.length, errors.slice(0, 3)); await context.close();
}

// ---- 3. FIGHT and Customize ----
{
  const { context, page, errors } = await open({ rp: 260, arm: true });
  const ms = await page.evaluate(() => new Promise(ok => { const t = performance.now(); document.querySelector('.hbattle').click(); (function f() { if (!LFUI.gift.state().shown) ok(performance.now() - t); else if (performance.now() - t > 3000) ok(9999); else requestAnimationFrame(f); })(); }));
  check('FIGHT: it is gone before the tube drops', ms < 440, Math.round(ms) + ' ms');
  await sleep(500); await page.evaluate(() => LFUI.match.cancel());
  check('cancelled: it drops back in', await until(page, () => { const s = LFUI.gift.state(); return s.here && !s.gone && s.shown && !s.moving; }, 6000), await S(page));
  await page.evaluate(() => { document.querySelector('.hbattle').click(); }); await sleep(90); await page.evaluate(() => LFUI.match.cancel());
  check('cancelled at once: it ends up back too', await until(page, () => { const s = LFUI.gift.state(); return s.here && !s.gone && s.shown && !s.moving; }, 6000), await S(page));
  await page.evaluate(() => LFUI.station.open()); await sleep(700);
  check('Customize: out of the way', !(await S(page)).shown); await page.evaluate(() => LFUI.station.close());
  check('...and back', await until(page, () => { const s = LFUI.gift.state(); return s.here && s.shown && !s.moving; }, 8000), await S(page));
  check('no errors', !errors.length, errors.slice(0, 3)); await context.close();
}

// ---- 4. less motion; before training is done; its pictures missing ----
{
  const r = await open({ rp: 260, reduce: true }); await sleep(1500);
  const s = await S(r.page); check('with reduced motion it stands still', s.shown && !s.moving && !s.due && s.hops === 0, s);
  await r.page.evaluate(() => document.querySelector('#homeGift button').click()); check('...and still opens the daily gifts', await until(r.page, () => LFUI.daily.state().on, 1000)); await r.context.close();
  const f = await open({ fresh: true }); await sleep(1500); check('not there before training is done', !(await S(f.page)).shown); await f.context.close();
  const n = await open({ rp: 260, noArt: true }); await sleep(1500); check('without its pictures it stays away, and nothing breaks', !(await S(n.page)).shown && !n.errors.length, n.errors.slice(0, 2)); await n.context.close();
}
console.log(`${pass} passed, ${fail} failed`);
await browser.close(); process.exit(fail ? 1 : 0);
