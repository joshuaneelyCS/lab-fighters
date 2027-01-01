// Headless checks for News and Settings, the two keys at the top right of Home (js/ui/news.js): where they stand on every phone, level with
// your researcher badge and clear of everything else; the light on News; what each opens, where every piece of news goes; that they make way
// for FIGHT, Customize and training. Chrome's headless shell.
// Usage: node tests/home-keys.test.mjs [screenshotDir]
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
const SHOTS = process.argv[2] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--allow-file-access-from-files'] });
const until = (page, fn, arg, ms = 8000) => page.waitForFunction(fn, arg, { timeout: ms }).then(() => true, () => false);
const shot = async (page, n) => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, n + '.png') }); };

async function open(w = 393, h = 852, top = 59, training = false) {
  const context = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const page = await context.newPage(), errors = []; page.on('pageerror', e => errors.push(e.message));
  await (await context.newCDPSession(page)).send('Emulation.setSafeAreaInsetsOverride', { insets: { top, bottom: top > 24 ? 34 : 0 } });
  await page.goto(URL_ + '?av=1'); await page.waitForFunction(() => window.LF && window.LF.G && typeof HOMEBOT !== 'undefined' && window.LFUI && LFUI.news);
  if (training) return { context, page, errors };
  await page.evaluate(() => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); LFProgress.pro.rp = 140; LFUI.H.setName('MaximumMolecules'); LF.goHome(); LFUI.refresh(); document.querySelectorAll('.ov').forEach(e => e.remove()); });
  await until(page, () => { const s = LFUI.assistant.state(), p = LFUI.pass.state(); return s.out && p.shown && !p.away && Math.abs(p.slide) < .03 && document.fonts.status === 'loaded'; }, null, 15000); await sleep(1200);
  return { context, page, errors };
}
const tap = async (page, q) => { const b = await page.evaluate(q => { const e = document.querySelector(q); e.scrollIntoView({ block: 'nearest' }); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, q); await page.touchscreen.tap(...b); };
// CANCEL, pressed once, as a player can: when it has come up (css/launch.css: mmX, .5 s). It sits out the first 0.4 s, as a double tap on FIGHT is not a
// Cancel (js/ui/match.js), and Home's keys and badge are gone in .16 s: pressed the moment they are, it does nothing, and the search goes on.
const cancel = async page => { const up = await until(page, () => { const c = document.querySelector('#mm [data-act="cancel"]'), a = c && !c.disabled ? c.getAnimations() : []; return a.length > 0 && a.every(x => x.playState === 'finished'); }); if (up) await page.click('#mm [data-act="cancel"]'); return up; };
const light = page => page.evaluate(() => !!document.querySelector('#homeKeys .hk-n i'));
const gone = page => until(page, () => !document.querySelector('.sh'));

// ---------- 1. News ----------
{
  const { context, page, errors } = await open();
  check('the keys: News and a gear, nothing else', await page.evaluate(() => document.getElementById('homeKeys').textContent === 'News' && document.querySelectorAll('#homeKeys button').length === 2 && document.querySelector('.hk-s').getAttribute('aria-label') === 'Settings'));
  check('something new: a light on News', await light(page)); await shot(page, 'home');
  await tap(page, '.hk-n'); check('a tap opens the news', await until(page, () => !!document.querySelector('.nwsh'))); await sleep(400); await shot(page, 'news');
  const list = await page.evaluate(() => LF_CONFIG.news.map(n => ({ ...n, row: !!document.querySelector(`.nw-r[data-n="${n.id}"]`) })));
  check('every piece of news has its row, its picture and its kind', list.length > 0 && list.every(n => n.row && n.id && n.name && ['new', 'event', 'offer'].includes(n.tag)) && new Set(list.map(n => n.id)).size === list.length && await page.evaluate(() => [...document.querySelectorAll('.nw-r')].every(r => { const i = r.querySelector('.nw-p img'); return /^(New|Event|Offer)$/.test(r.querySelector('em').textContent) && (r.querySelector('.cdi .hx') || i && i.naturalWidth > 0); })), list.map(n => n.id));
  check('it fits the screen', await page.evaluate(() => { const c = document.querySelector('.nwsh .card').getBoundingClientRect(); return c.left >= 8 && c.right <= innerWidth - 8 && c.top >= 0 && c.bottom <= innerHeight && [...document.querySelectorAll('.nw-t b')].every(b => b.scrollWidth <= b.clientWidth + 1); }));
  await page.click('.nwsh .x'); await gone(page); check('seen: the light is out', !await light(page));
  for (const n of list) {
    if (n.look) await page.evaluate(() => LFUI.station.ready());
    await tap(page, '.hk-n'); await page.waitForSelector('.nwsh'); check(`${n.id}: seen before, so no light on its row`, !await page.$('.nw-d')); await sleep(250); await tap(page, `.nw-r[data-n="${n.id}"]`);
    const ok = n.card && !n.to ? await until(page, k => LF.scr === 'build' && LF.panel.k === k, n.card) : n.look ? await until(page, tab => LFUI.station.state().open && LFUI.station.state().tab === tab, n.look) : n.to === 'gifts' ? await until(page, () => LFUI.daily.state().on) : n.to === 'clearances' ? await until(page, () => LFUI.exhibits.on) : await until(page, to => LFUI.H.scr === to, n.to);
    check(`${n.id}: a tap goes to ${n.card && !n.to ? 'its card' : n.look ? 'Customize' : n.to}`, ok && await gone(page), await page.evaluate(() => [LF.scr, LF.panel])); await sleep(400); await shot(page, 'to-' + n.id); if (n.to === 'gifts') await page.evaluate(() => LFUI.daily.close(true));
    await page.reload(); await page.waitForFunction(() => window.LF && LF.G && window.LFUI && LFUI.news); await page.evaluate(() => { LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove()); }); await until(page, () => LFUI.assistant.state().out, null, 15000); await sleep(500);
  }
  check('opened again another day: still out', !await light(page));
  await page.evaluate(() => { LF_CONFIG.news.unshift({ id: 'test-x', tag: 'event', name: 'Test', pic: 'media/badpass/flask.webp', to: 'shop' }); LFUI.refresh(); }); check('something newer: the light is on again', await light(page));

  // ---------- 2. Settings ----------
  await tap(page, '.hk-s'); check('the gear opens the settings', await until(page, () => !!document.querySelector('.stsh .pf-snd'))); await sleep(300); await shot(page, 'settings');
  const on = () => page.evaluate(() => [LFUI.H.muted, document.querySelector('.stsh .pf-snd').getAttribute('aria-pressed')].join());
  const a = await on(); await tap(page, '.stsh .pf-snd'); const b = await on(); await tap(page, '.stsh .pf-snd'); check('the sound goes off and on', a === 'false,true' && b === 'true,false' && await on() === a, [a, b]);
  await page.click('.stsh .x'); await gone(page); await page.evaluate(() => LFUI.profile.open()); check('the same switch is still on your profile', await page.evaluate(() => { const s = document.querySelector('.pfsh [data-act="snd"]'); s.click(); const m = LFUI.H.muted; s.click(); return m && !LFUI.H.muted; })); await page.evaluate(() => document.querySelector('.pfsh .x').click()); await gone(page);

  // ---------- 3. they make way ----------
  const clear = () => until(page, () => +getComputedStyle(document.getElementById('homeKeys')).opacity === 0, null, 4000), back = () => until(page, () => +getComputedStyle(document.getElementById('homeKeys')).opacity === 1 && !document.getElementById('mm'), null, 8000);
  await page.evaluate(() => { LFMatchmaking.use({ kind: 'test', find() { let no; return { promise: new Promise((a, b) => { no = b; }), cancel() { no(Object.assign(new Error('x'), { cancelled: true })); return true; } }; } }); return LFUI.tube.prepare(); });
  await page.click('.hbattle'); check('FIGHT: they are gone', await clear());
  check('CANCEL comes up, and a press on it counts', await cancel(page) && await until(page, () => !document.querySelector('#mm:not(.back)'), null, 1000)); check('cancelled: they are back', await back());
  await page.evaluate(() => LFUI.station.ready(true)); await until(page, () => LFUI.station.state().out > .97); await page.evaluate(() => document.getElementById('stArm').click());
  check('Customize: away, and they take no taps', await clear() && await page.evaluate(() => getComputedStyle(document.querySelector('.hk-n')).pointerEvents === 'none'));
  check('no page errors', !errors.length, errors.join(' | ')); await context.close();
  const t = await open(393, 852, 59, true); await sleep(500); check('in training they are not there yet', await t.page.evaluate(() => !document.getElementById('homeKeys').getBoundingClientRect().height)); await t.context.close();
}

// ---------- 4. every phone ----------
for (const [w, h, top] of [[320, 568, 0], [360, 640, 0], [360, 780, 32], [375, 667, 20], [375, 812, 50], [390, 844, 47], [393, 852, 59], [402, 874, 62], [420, 912, 68], [440, 956, 62], [768, 1024, 24]]) {
  const { context, page, errors } = await open(w, h, top);
  const g = await page.evaluate(() => { const R = q => { const r = document.querySelector(q).getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom }; }; return { n: R('.hk-n'), s: R('.hk-s'), badge: R('#homeName .nm-n'), bar: R('#resbar .tube.bk'), holo: R('.la-plane'), W: innerWidth, u: document.querySelector('#homeName .nm-n').getBoundingClientRect().width / 236 }; });
  const top_ = g.badge.t + 10.5 * g.u, bad = [];      // (the top of the badge's card)
  if (g.n.l < g.badge.r + 2) bad.push('on the badge'); if (g.s.l < g.n.r) bad.push('on each other'); if (Math.abs(g.s.r - g.bar.r) > 1) bad.push('not under the end of the bar'); if (g.n.t + 5 < g.bar.b + 4) bad.push('on the bar');
  if (Math.abs(g.n.t + 5 - top_) > 2) bad.push('not level with the badge'); if (Math.min(g.n.b - g.n.t, g.s.b - g.s.t) < 41.9 || Math.min(g.n.r - g.n.l, g.s.r - g.s.l) < 38) bad.push('too small for a thumb'); if (g.holo.t < g.n.b - 5) bad.push('on the hologram');
  check(`${w}x${h}: beside the badge, level with it, clear of the bar and the hologram`, !bad.length && !errors.length, bad.length ? { bad, g } : ''); await shot(page, `keys-${w}x${h}`); await context.close();
}
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
