// Headless checks for what you won going into the Bad Pass on Home (js/ui/passfill.js): after the barrel has poured into the flask
// (js/ui/pour.js) the pass's bar comes out as it was before, fills to where it is now, tier by tier, and is gone; the pass's badge counts a
// tier's rewards as it is reached, not before; and nothing waits for it. No windows. Usage: node tests/pass-fill.test.mjs [screenshotDir]
//   PLAYWRIGHT_CORE: path to a playwright-core package; CHROME_SHELL: path to chrome-headless-shell.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href, SHOTS = process.argv[2] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--allow-file-access-from-files', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const until = (page, f, ms = 15000) => page.waitForFunction(f, null, { timeout: ms }).then(() => true, () => false);
async function open(width, height, rp, xp, o = {}) {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: o.still ? 'reduce' : 'no-preference' }), page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message)); await page.goto(URL_); await page.waitForFunction(() => window.LF && window.LF.G && typeof HOMEBOT !== 'undefined');
  await page.evaluate(([rp, xp]) => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); const p = LFProgress.pro; p.rp = p.best = rp; p.labMax = LFLabs.of(rp).n; LFProgress.dev.addRp(0); p.pass = LFPass.fresh(); p.pass.xp = xp; LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove()); }, [rp, xp]);
  await until(page, () => { const s = LFUI.ranktube.state(), h = LFUI.pass.state(); return s.ready && s.shown && !s.gone && !s.legs && h.ready && h.here && !h.away; }, 30000); return { context, page, errors };
}
// matches settled for real, as the results screen does it, and back on Home
const play = (page, ...res) => page.evaluate(res => { for (const r of res) { const id = LFProgress.startMatch({ name: 'Nova', rp: 100, ai: true }) || LFProgress.pro.live.id; LFUI.pour.add(LFProgress.endMatch(id, r)); } LF.goHome(); LFUI.refresh(); return LFProgress.pro.pass.xp; }, res);
const badge = page => page.evaluate(() => { const b = document.querySelector('#passHand .ph-n'); return b.hidden ? 0 : +b.textContent; });

// ---- 1. a win that takes it past a tier ----
{
  const { context, page, errors } = await open(393, 852, 190, 30);
  const was = await badge(page); check('nothing won: no bar', await page.evaluate(() => !LFUI.passfill.on && !LFUI.passfill.due && !document.getElementById('passFill')) && was > 0, was);
  const xp = await play(page, 'win'); check('a win puts its 30 in the pass', xp === 60, xp);
  check('...and the pass\'s badge does not count the new tier yet', await badge(page) === was && await page.evaluate(() => LFPass.ready(LFProgress.pro) - LFUI.passfill.held()) === was, await badge(page));
  check('the barrel pours into the flask first', await until(page, () => LFUI.pour.on && !LFUI.passfill.on));
  check('as it leaves, the pass\'s bar comes out', await until(page, () => LFUI.passfill.on));
  let m = await page.evaluate(() => LFUI.passfill.at(.44)); check('...as it was before: tier 1, 30 of 50', m.no === '1' && m.text === '30/50' && Math.abs(m.k - .6) < .001, m);
  const R = await page.evaluate(() => { const r = e => e.getBoundingClientRect(), b = r(document.querySelector('#passFill .pf-t')), f = r(document.querySelector('#passFill .pf-f')), p = r(document.querySelector('#passHand button')); return { l: f.left, r: b.right, t: b.top, w: innerWidth, pl: p.left, pr: p.right, pb: p.bottom, drops: [...document.querySelectorAll('#passFill u')].filter(u => +u.style.opacity).length, tap: getComputedStyle(document.getElementById('passFill')).pointerEvents }; });
  check('...under the gold pass, whole, with the barrel\'s drops on their way into it', R.l >= 0 && R.r <= R.w && R.t > R.pb - 14 && R.t < R.pb + 30 && Math.abs((R.l + R.r) / 2 - (R.pl + R.pr) / 2) < 24 && R.drops >= 3 && R.tap === 'none', R);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'pass-fill-1.png') });
  m = await page.evaluate(() => LFUI.passfill.at(.75)); check('it fills', m.no === '1' && m.k > .62 && m.k < 1, m); check('...and the badge still waits', await badge(page) === was);
  m = await page.evaluate(() => LFUI.passfill.at(LFUI.passfill.state().end)); check('past the tier: its number goes up and the bar starts again', m.no === '2' && m.text === '10/50' && Math.abs(m.k - .2) < .001, m);
  const now = await badge(page); check('...and the badge counts what the tier gives', now > was && now === await page.evaluate(() => LFPass.ready(LFProgress.pro)), { was, now });
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'pass-fill-2.png') });
  await page.evaluate(() => LFUI.passfill.stop()); check('then it is gone, with nothing left to show', await page.evaluate(() => !document.getElementById('passFill') && !LFUI.passfill.due && !LFUI.passfill.held()));
  check('no errors', !errors.length, errors); await context.close();
}
// ---- 2. by itself, over several matches ----
{
  const { context, page, errors } = await open(375, 667, 100, 45);
  await play(page, 'win', 'win', 'loss'); check('three matches are one filling, from before the first; a loss takes nothing out', await until(page, () => LFUI.passfill.on) && await page.evaluate(() => LFUI.passfill.state().xp === 45 && LFProgress.pro.pass.xp === 105));
  const seen = await page.evaluate(() => new Promise(ok => { const L = []; const f = () => { const s = LFUI.passfill.state(); if (!s) return ok(L); L.push([s.tier, s.xp]); requestAnimationFrame(f); }; f(); }));
  check('it runs through the tiers and ends where you are', seen.length > 5 && seen.every((q, i) => !i || q[0] >= seen[i - 1][0] && q[1] >= seen[i - 1][1]) && seen[seen.length - 1][0] === 3 && Math.abs(seen[seen.length - 1][1] - 105) < .01, seen[seen.length - 1]);
  check('...and is gone', await page.evaluate(() => !document.getElementById('passFill') && !LFUI.passfill.due));
  // lost as much as it won, or more: no barrel, but the pass took the win
  await play(page, 'win', 'loss', 'loss', 'loss'); check('won once and lost it again: no barrel, and the pass fills all the same', await until(page, () => LFUI.passfill.on) && await page.evaluate(() => !LFUI.pour.on)); await until(page, () => !LFUI.passfill.on);
  await play(page, 'loss'); await page.waitForTimeout(700); check('a loss alone: nothing', await page.evaluate(() => !LFUI.passfill.on && !LFUI.passfill.due));
  // leaving Home in the middle of it
  await play(page, 'win'); await until(page, () => LFUI.passfill.on); await page.evaluate(() => LFUI.H.page('shop')); check('leaving Home calls it off at once, and nothing of it waits', await until(page, () => !LFUI.passfill.on && !document.getElementById('passFill') && !LFUI.passfill.due, 4000)); check('...with the badge right', await badge(page) === await page.evaluate(() => LFPass.ready(LFProgress.pro)));
  check('no errors', !errors.length, errors); await context.close();
}
// ---- 3. won, lost as much again, and FIGHT AGAIN: Home is only passed through, so it waits ----
{
  const { context, page, errors } = await open(393, 852, 190, 30);
  await page.evaluate(() => { window.__bars = 0; new MutationObserver(L => L.forEach(m => m.addedNodes.forEach(n => { if (n.id === 'passFill') window.__bars++; }))).observe(document.getElementById('pgHome'), { childList: true, subtree: true });
    let rec; for (const r of ['win', ...Array(8).fill('loss')]) { const id = LFProgress.startMatch({ name: 'Nova', rp: 100, ai: true }) || LFProgress.pro.live.id; rec = LFProgress.endMatch(id, r); LFUI.pour.add(rec); } LFUI.results.show(rec); });
  await page.waitForTimeout(2500); await page.evaluate(() => document.querySelector('#res [data-act="again"]').click()); const gone = await until(page, () => document.getElementById('mm')); await page.waitForTimeout(700);
  const w = await page.evaluate(() => ({ bars: window.__bars, due: LFUI.passfill.due, barrel: !!LFUI.pour.due })); check('FIGHT AGAIN after losing it all again: no bar on the way to the search, and it still waits', gone && !w.bars && w.due && !w.barrel, w);
  await page.evaluate(() => { LFUI.match.cancel(); }); await until(page, () => !document.getElementById('mm') && LF.scr === 'home'); await page.evaluate(() => { LF.goHome(); LFUI.refresh(); });
  check('...and it fills once Home is yours', await until(page, () => LFUI.passfill.on) && await page.evaluate(() => LFUI.passfill.state().xp === 30 && LFProgress.pro.pass.xp === 60)); check('no errors', !errors.length, errors); await context.close();
}
// ---- 4. a new clearance is granted after it, never over it ----
{
  const { context, page, errors } = await open(393, 852, 270, 30), promo = () => page.evaluate(() => /CLEARANCE GRANTED/.test([...document.querySelectorAll('.ov')].map(e => e.textContent).join()));
  await play(page, 'win', 'win'); await until(page, () => LFUI.passfill.on && !LFUI.pour.on, 25000); await page.evaluate(() => LFUI.refresh());
  check('Home drawn again in the middle of it: nothing comes up over it', !await promo() && await page.evaluate(() => LFUI.passfill.on)); await until(page, () => !LFUI.passfill.on);
  check('...and the new clearance is granted once it is in', await until(page, () => /CLEARANCE GRANTED/.test([...document.querySelectorAll('.ov')].map(e => e.textContent).join()), 5000)); check('no errors', !errors.length, errors); await context.close();
}
// ---- 5. less motion ----
{
  const { context, page, errors } = await open(393, 852, 190, 30, { still: true }); await play(page, 'win'); await page.waitForTimeout(800);
  check('less motion: no bar, the badge counts it at once', await page.evaluate(() => !LFUI.passfill.on && !LFUI.passfill.due) && await badge(page) === await page.evaluate(() => LFPass.ready(LFProgress.pro))); check('no errors', !errors.length, errors); await context.close();
}
await browser.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
