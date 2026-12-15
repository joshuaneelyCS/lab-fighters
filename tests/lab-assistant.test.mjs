// Headless checks for the Lab Assistant on Home (js/ui/assistant.js): the robot hovering beside yours and its hologram.
// Chrome's headless shell, no windows.
// Usage: node tests/lab-assistant.test.mjs [screenshotDir]
//   PLAYWRIGHT_CORE: path to a playwright-core package; CHROME_SHELL: path to chrome-headless-shell.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const PW = process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core');
const { chromium } = require(PW);
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const here = path.dirname(fileURLToPath(import.meta.url));
const URL_ = pathToFileURL(path.join(here, '..', 'index.html')).href;
const SHOTS = process.argv[2] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--allow-file-access-from-files'] });

async function open(viewport, opts = {}) {
  const context = opts.context || await browser.newContext({ viewport, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: opts.reduce ? 'reduce' : 'no-preference' });
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g/.test(m.text())) errors.push(m.text()); });
  await page.goto(URL_);
  await page.waitForFunction(() => window.LF && window.LF.G && typeof HOMEBOT !== 'undefined');
  if (opts.training) return { context, page, errors };
  await page.evaluate(() => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove()); });
  await page.waitForFunction(o => { const s = LFUI.assistant.state(); return s.shown && s.ready && (s.out || !s.open); }, null, { timeout: 12000 }).catch(() => {});
  await sleep(700);
  return { context, page, errors };
}
const S = page => page.evaluate(() => LFUI.assistant.state());
const box = (page, q) => page.evaluate(q => { const r = document.querySelector(q).getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom, w: r.width, h: r.height }; }, q);
const tap = (page, q) => page.evaluate(q => { const r = document.querySelector(q).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, q).then(([x, y]) => page.touchscreen.tap(x, y));
const hidden = page => page.waitForFunction(() => !LFUI.assistant.state().shown, null, { timeout: 4000 }).then(() => true, () => false);
const shown = page => page.waitForFunction(() => { const s = LFUI.assistant.state(); return s.shown && s.out && !document.getElementById('labAst').getAnimations({ subtree: true }).some(a => !(a instanceof CSSAnimation) && a.playState === 'running'); }, null, { timeout: 6000 }).then(() => true, () => false);

// ---- 1. on Home: the robot and its hologram, beside your robot ----
{
  const { context, page, errors } = await open({ width: 390, height: 844 });
  const s = await S(page);
  check('it is on Home with its hologram open', s.here && s.shown && s.ready && s.out, s);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'home-390.png') });
  // laid on the painting, in its perspective: where the rendered hologram's glass is (painting px 612 to 843 across, 267 to 553 down)
  const p = await box(page, '.la-plane'), g = await page.evaluate(() => HOMEBOT.geo());
  const at = { l: (p.l - g.ox) / g.s, r: (p.r - g.ox) / g.s, t: (p.t - g.oy) / g.s, b: (p.b - g.oy) / g.s };
  check('the hologram stands at its place in the painting', Math.abs(at.l - 612.1) < 6 && Math.abs(at.r - 842.2) < 6 && Math.abs(at.t - 267) < 8 && Math.abs(at.b - 552.7) < 8, at);
  const words = await page.evaluate(() => [...document.querySelectorAll('.la-w')].map(t => t.textContent));
  check('it says what is coming, and the four names', words.join('|') === 'LAB ASSISTANT|NEW FEATURES|COMING SOON|Events|News|Promotions|Updates', words);
  // the words stay on the glass
  const inside = await page.evaluate(() => { const P = document.querySelector('.la-plane').getBoundingClientRect(); return [...document.querySelectorAll('.la-w')].every(t => { const r = t.getBoundingClientRect(); return r.left > P.left && r.right < P.right && r.top > P.top && r.bottom < P.bottom; }); });
  check('every word fits on the glass', inside);
  // its robot and its face are drawn: white shell, dark screen with lit eyes
  const px = await page.evaluate(() => { const c = document.querySelector('.la-cv'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let white = 0, eyes = 0, clear = 0; for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 8) clear++; else if (Math.min(d[i], d[i + 1], d[i + 2]) > 150) white++; else if (d[i] < 110 && d[i + 1] > 200 && d[i + 2] > 200) eyes++; } const n = d.length / 4; return { white: white / n, eyes: eyes / n, clear: clear / n }; });
  check('the robot is drawn, with a lit face', px.white > 0.06 && px.eyes > 0.005 && px.clear > 0.35, px);
  const f0 = s.frames; await sleep(900); const s1 = await S(page);
  check('it hovers while Home shows', s1.running && s1.frames > f0 + 5, { before: f0, after: s1.frames });
  // what it covers: none of the other buttons
  const clash = await page.evaluate(() => { document.getElementById('botGift').hidden = false; const R = q => document.querySelector(q).getBoundingClientRect(), hit = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom; const mine = ['.la-tap', '.la-plane'].map(R); return ['.hub-lab', '.hbattle', '#resbar .hub-res', '#nav', '#botTap'].filter(q => mine.some(m => hit(m, R(q)))); });
  check('its taps cover no other button', !clash.length, clash);
  const under = await page.evaluate(() => { const r = document.getElementById('botTap').getBoundingClientRect(), e = document.elementFromPoint(r.left + r.width / 2, r.top + 30); return e && (e.id || e.className); });
  check('your robot still takes its own taps', under === 'botTap', under);

  // ---- 2. taps ----
  await page.evaluate(() => LFUI.assistant.look(13, 99));
  await tap(page, '.la-tap'); await sleep(120);
  const w = await S(page); check('tapped, it looks surprised', w.wow > 0.2, w.wow);
  await sleep(600); let t = await S(page);
  check('and folds its hologram away', !t.out && !t.open && t.shown, t);
  check('folded, the hologram is gone and takes no taps', await page.evaluate(() => getComputedStyle(document.querySelector('.la-holo')).visibility === 'hidden' && document.querySelector('.la-plane').inert && document.querySelector('.la-tap').getAttribute('aria-expanded') === 'false'));
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'folded.png') });
  {                                  // (remembered: the next time the game opens, it is still folded)
    const again = await open(null, { context }); const a = await S(again.page);
    check('the choice is remembered', a.shown && !a.open && !a.out, a); await again.page.close();
  }
  await page.bringToFront(); await tap(page, '.la-tap'); await sleep(900); t = await S(page);
  check('tapped again, the hologram opens', t.out && t.open, t);
  const rows = await page.$$('.la-go'); let lit = 0;
  for (const r of rows) { const b = await r.boundingBox(); await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); await sleep(30); lit += await page.evaluate(() => document.querySelector('.la-soon').getAnimations().length > 0); await sleep(680); }
  check('each row answers with COMING SOON, and goes nowhere', rows.length === 4 && lit === 4 && await page.evaluate(() => LF.scr === undefined || document.getElementById('pgHome').classList.contains('on')), { rows: rows.length, lit });
  check('the rows and the robot have names for a screen reader', await page.evaluate(() => [...document.querySelectorAll('#labAst button')].every(b => b.getAttribute('aria-label'))));

  // ---- 3. FIGHT: out of the way, and back ----
  await page.evaluate(() => { window.realFind = LFMatchmaking.find; LFMatchmaking.find = () => ({ promise: new Promise(() => {}), cancel() {} }); });
  await page.evaluate(() => document.querySelector('.hbattle').click());
  const t0 = Date.now(), out = await hidden(page);
  check('FIGHT: it is gone before the search is on', out && Date.now() - t0 < 1500, { ms: Date.now() - t0 });
  const g1 = await S(page); check('and nothing of it runs meanwhile', !g1.running && !g1.shown, g1);
  await page.evaluate(() => document.querySelector('#mm [data-act="cancel"]').click());
  check('cancelled: it flies back in and opens its hologram', await shown(page), await S(page));
  // Cancel straight after the press: it turns round
  await page.evaluate(() => { document.querySelector('.hbattle').click(); }); await sleep(80);
  await page.evaluate(() => document.querySelector('#mm [data-act="cancel"]').click());
  check('cancelled at once: it ends up back too', await shown(page), await S(page));

  // ---- a notice on Home has the space first ----
  await page.evaluate(() => { LFProgress.pro.notice = 'Your last ranked match against Nova was left unfinished, so it counted as a defeat.'; LFUI.hub.render(); }); await sleep(500);
  const nt = await page.evaluate(() => { const n = document.getElementById('hubNotice').getBoundingClientRect(), b = document.querySelector('.la-tap').getBoundingClientRect(); return { out: LFUI.assistant.state().out, gap: b.top - n.bottom }; });
  check('a notice on Home: the hologram folds and the robot waits below it', !nt.out && nt.gap >= -1, nt);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'notice.png') });
  await page.evaluate(() => document.getElementById('hubNotice').click());
  check('read and tapped away: the hologram opens again', await shown(page), await S(page));

  // ---- 4. other pages, a battle ----
  await page.evaluate(() => document.querySelector('.nv[data-go="shop"]').click()); await sleep(700);
  const a = await S(page); await sleep(300); const b = await S(page);
  check('on another page it sleeps', !b.running && a.frames === b.frames, { a: a.frames, b: b.frames });
  await page.evaluate(() => document.querySelector('.nv[data-go="home"]').click()); await sleep(900);
  const c = await S(page); check('and is there again on Home', c.running && c.shown && c.out, c);
  await page.evaluate(() => { document.getElementById('shell').hidden = true; }); await sleep(60);
  check('in a battle it is put away', !(await S(page)).shown);
  await page.evaluate(() => { document.getElementById('shell').hidden = false; });
  check('after the battle it flies back in', await shown(page));
  check('no errors', !errors.length, errors.slice(0, 3));
  await context.close();
}
// ---- 5. every screen: on the screen, clear of the top bar and the edge ----
for (const [w, h] of [[320, 568], [375, 667], [360, 840], [402, 874], [440, 956], [768, 1024]]) {
  const { context, page, errors } = await open({ width: w, height: h });
  const r = await page.evaluate(() => { const R = q => document.querySelector(q).getBoundingClientRect(), p = R('.la-plane'), b = R('.la-tap'), bar = R('#resbar .hub-res'), lab = R('.hub-lab'); return { right: innerWidth - p.right, top: Math.min(p.top, b.top) - bar.bottom, lab: b.left - lab.right > 0 || b.top - lab.bottom > 0, left: b.left, row: document.querySelector('.la-go').getBoundingClientRect().height }; });
  check(`${w}x${h}: on the screen and clear of the top bar and My Lab`, r.right >= 2 && r.top >= 0 && r.lab && r.left > 0 && !errors.length, { ...r, errors });
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `home-${w}.png`) });
  await context.close();
}
// ---- 6. less motion: there, still ----
{
  const { context, page, errors } = await open({ width: 390, height: 844 }, { reduce: true });
  const a = await S(page); await sleep(400); const b = await S(page);
  check('less motion: it is there with its hologram, and keeps still', a.shown && a.out && !a.running && a.frames === b.frames && a.frames > 0 && !errors.length, a);
  await tap(page, '.la-tap'); await sleep(100); check('less motion: a tap still folds it', !(await S(page)).out);
  await context.close();
}
// ---- 7. while you are still training, Home has no assistant ----
{
  const { context, page } = await open({ width: 390, height: 844 }, { training: true });
  await page.evaluate(() => { const o = LF.ob; o.step = 'match'; o.won = 0; o.opened = 0; o.chest = 0; o.old = false; LF.awardChest(1); LF.goHome(); }); await sleep(900);
  check('in training it is not there yet', !(await S(page)).shown, await S(page));
  await context.close();
}
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
