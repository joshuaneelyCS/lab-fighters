// Headless checks for the Lab Assistant on Home (js/ui/assistant.js): the robot hovering beside yours, and its hologram going from the
// leaderboard to the highlights and back.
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
const BOARD = { top: [['MaximumMolecules', 128400], ['Dr. Neon', 9120], ['<b>Quarks</b>', 7650], ['山田太郎の研究所', 3300], ['Kai', 900], ['Six', 800], ['Seven', 700], ['Eight', 600], ['Nine', 500], ['Ten', 400]].map(([name, rp]) => ({ name, rp })), me: { n: 148, rp: 140 } };

async function open(viewport, opts = {}) {
  const context = opts.context || await browser.newContext({ viewport, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: opts.reduce ? 'reduce' : 'no-preference' });
  const page = await context.newPage(), errors = [];
  if (!opts.context && opts.board !== null) await page.addInitScript(b => { if (!localStorage.getItem('lf_top')) localStorage.setItem('lf_top', JSON.stringify(b)); }, opts.board || BOARD);
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g/.test(m.text())) errors.push(m.text()); });
  await page.goto(URL_);
  await page.waitForFunction(() => window.LF && window.LF.G && typeof HOMEBOT !== 'undefined');
  if (opts.training) return { context, page, errors };
  await page.evaluate(() => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); LFProgress.pro.rp = 140; LFUI.H.setName('SynthZed'); LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove()); });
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
  check('the hologram stands at its place in the painting', Math.abs(at.l - 612.1) < 6 && Math.abs(at.r - 842.2) < 6 && at.t > 259 && at.t < 330 && Math.abs(at.b - at.t - 285.7) < 8, at);      // (down a little where News and Settings need the room)
  await page.evaluate(b => LFUI.assistant.put(b), BOARD);      // (its clock starts again)
  const words = await page.evaluate(() => [...document.querySelectorAll('.la-board .la-w')].map(t => t.textContent));
  check('the leaderboard: the best four, and you last with your place', s.on === 'board' && words.join('|') === 'LEADERBOARD|1|MaximumMolecules|128.4K|2|Dr. Neon|9,120|3|<b>Quarks</b>|7,650|4|山田太郎の研究所|3,300|148|SynthZed|140', words);
  check('your line is lit, and only yours', await page.evaluate(() => { const m = [...document.querySelectorAll('.la-rows .la-p')]; return m.length === 5 && m.map(e => e.classList.contains('me')).join() === 'false,false,false,false,true'; }));
  check('a screen reader hears it', /^Leaderboard: 1, MaximumMolecules, 128,400; .*148, you, 140$/.test(await page.evaluate(() => document.querySelector('.la-plane').getAttribute('aria-label'))));
  // the words stay on the glass
  const inside = await page.evaluate(() => { const P = document.querySelector('.la-plane').getBoundingClientRect(); return [...document.querySelectorAll('.la-w')].filter(t => t.textContent).every(t => { const r = t.getBoundingClientRect(); return r.left > P.left && r.right < P.right && r.top > P.top && r.bottom < P.bottom; }); });
  check('every word fits on the glass', inside);
  // its robot and its face are drawn: white shell, dark screen with lit eyes
  const px = await page.evaluate(() => { const c = document.querySelector('.la-cv'), d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data; let white = 0, eyes = 0, clear = 0; for (let i = 0; i < d.length; i += 4) { if (d[i + 3] < 8) clear++; else if (Math.min(d[i], d[i + 1], d[i + 2]) > 150) white++; else if (d[i] < 110 && d[i + 1] > 200 && d[i + 2] > 200) eyes++; } const n = d.length / 4; return { white: white / n, eyes: eyes / n, clear: clear / n }; });
  check('the robot is drawn, with a lit face', px.white > 0.06 && px.eyes > 0.005 && px.clear > 0.35, px);
  const f0 = s.frames; await sleep(900); const s1 = await S(page);
  check('it hovers while Home shows', s1.running && s1.frames > f0 + 5, { before: f0, after: s1.frames });
  // what it covers: none of the other buttons
  const clash = await page.evaluate(() => { const R = q => document.querySelector(q).getBoundingClientRect(), hit = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom; const mine = ['.la-tap', '.la-plane'].map(R); return ['.hbattle', '#resbar .hub-res', '#nav', '#botTap', '#homeGift button', '#homeName .nm-n', '#homeKeys .hk-n', '#homeKeys .hk-s'].filter(q => mine.some(m => hit(m, R(q)))); });
  check('its taps cover no other button', !clash.length, clash);
  const under = await page.evaluate(() => { const r = document.getElementById('botTap').getBoundingClientRect(), e = document.elementFromPoint(r.left + r.width / 2, r.top + 30); return e && (e.id || e.className); });
  check('nothing of it lies over your robot', !under || !/^la-|\bla-/.test(under), under);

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
  check('the panel and the robot have names for a screen reader', await page.evaluate(() => [...document.querySelectorAll('#labAst button')].every(b => b.getAttribute('aria-label'))));

  // ---- 2b. the broadcast: the leaderboard, two plays, the leaderboard ----
  const till = (f, ms = 15000) => page.waitForFunction(f, null, { timeout: ms, polling: 50 }).then(() => true, () => false), seen = [];
  check('opened, the leaderboard is first', t.on === 'board' && t.left > 4, t);
  for (const want of ['plays1', 'plays2', 'board']) { const ok = await till(`(() => { const s = LFUI.assistant.state(); return !s.turning && s.on + (s.on === 'plays' ? s.n : '') === '${want}'; })()`); const a = await S(page); seen.push([want, ok, a.play]); if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `on-${want}.png`) }); if (want === 'plays1') { check('a play runs as a moving picture', await till(() => { const s = LFUI.assistant.state(), v = document.querySelector('.la-tv video'); return s.went && s.t > .3 && v.videoWidth === 432 && v.muted && v.hasAttribute('playsinline'); })); check('and says REPLAY when it is shown again', await till(() => LFUI.assistant.state().again && document.querySelector('.la-plays').classList.contains('again'))); } }
  check('after it two plays, not the same one, then the leaderboard again', seen.every(x => x[1]) && seen[0][2] !== seen[1][2], seen);
  check('each play is named on the glass, and only one of the two shows', await page.evaluate(() => LF_HIGHLIGHTS.every(h => h.name && h.s > 2 && h.replay > 0) && getComputedStyle(document.querySelector('.la-plays')).visibility === 'hidden' && getComputedStyle(document.querySelector('.la-board')).visibility === 'visible'));
  await tap(page, '.la-go'); check('a tap on the panel: over to the plays', await till(() => { const s = LFUI.assistant.state(); return s.on === 'plays' && !s.turning; }, 2000));
  await sleep(300); await tap(page, '.la-go'); check('and another: back to the leaderboard', await till(() => { const s = LFUI.assistant.state(); return s.on === 'board' && !s.turning; }, 2000));
  // your own line follows you
  await page.evaluate(() => { LFProgress.pro.rp = 8000; LFUI.H.setName('Zed'); LFUI.refresh(); }); const up = await S(page);
  check('more Chemical X and a new name: your line moves up with you', up.lines.map(l => l.n + l.name + (l.me ? '*' : '')).join('|') === '1MaximumMolecules|2Dr. Neon|3Zed*|4<b>Quarks</b>|5山田太郎の研究所', up.lines);
  await page.evaluate(() => { LFProgress.pro.rp = 140; LFUI.H.setName('SynthZed'); LFUI.refresh(); });
  await tap(page, '.la-go'); await till(() => LFUI.assistant.state().went);

  // ---- 3. FIGHT: out of the way, and back ----
  await page.evaluate(() => { window.realFind = LFMatchmaking.find; LFMatchmaking.find = () => ({ promise: new Promise(() => {}), cancel() {} }); });
  await page.evaluate(() => document.querySelector('.hbattle').click());
  const t0 = Date.now(), out = await hidden(page);
  check('FIGHT: it is gone before the search is on', out && Date.now() - t0 < 1500, { ms: Date.now() - t0 });
  const g1 = await S(page); check('and nothing of it runs meanwhile, its video let go', !g1.running && !g1.shown && !g1.video && !await page.$('.la-tv video'), g1);
  await sleep(450);      // (Cancel takes no tap in its first 0.4 s: js/ui/match.js)
  await page.evaluate(() => document.querySelector('#mm [data-act="cancel"]').click());
  check('cancelled: it flies back in and opens its hologram', await shown(page), await S(page));
  // Cancel straight after the press: it turns round
  await page.evaluate(() => { document.querySelector('.hbattle').click(); }); await sleep(80);
  await page.evaluate(() => LFUI.match.cancel());
  check('cancelled at once: it ends up back too', await shown(page), await S(page));

  // ---- 4. other pages, a battle ----
  await tap(page, '.la-go'); await page.waitForFunction(() => LFUI.assistant.state().went, null, { timeout: 5000 }).catch(() => {});
  await page.evaluate(() => document.querySelector('.nv[data-go="shop"]').click()); await sleep(700);
  check('on another page its video holds', await page.evaluate(() => document.querySelector('.la-tv video').paused));
  const a = await S(page); await sleep(300); const b = await S(page);
  check('on another page it sleeps', !b.running && a.frames === b.frames, { a: a.frames, b: b.frames });
  await page.evaluate(() => document.querySelector('.nv[data-go="home"]').click()); await sleep(900);
  const c = await S(page); check('and is there again on Home', c.running && c.shown && c.out, c);
  check('its video goes on from where it was', await page.waitForFunction(() => { const v = document.querySelector('.la-tv video'); return v && !v.paused; }, null, { timeout: 3000 }).then(() => true, () => false));
  // a slow phone: a play that ends while the panel is still turning over doesn't leave it standing there
  await page.evaluate(() => { const v = document.querySelector('.la-tv video'); v.currentTime = v.duration; }); const n0 = (await S(page)).play;
  check('a play that is over, however it got there: the next one', await page.waitForFunction(p => { const s = LFUI.assistant.state(); return s.play !== p || s.on === 'board'; }, n0, { timeout: 3000 }).then(() => true, () => false));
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
  const r = await page.evaluate(() => { const R = q => document.querySelector(q).getBoundingClientRect(), p = R('.la-plane'), b = R('.la-tap'), bar = R('#homeKeys .hk-s'); return { right: innerWidth - p.right, top: Math.min(p.top, b.top) - bar.bottom + 5, left: b.left, rows: document.querySelectorAll('.la-rows .la-p').length }; });
  check(`${w}x${h}: on the screen and clear of News and Settings`, r.right >= 2 && r.top >= 2 && r.left > 0 && r.rows === 5 && !errors.length, { ...r, errors });
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `home-${w}.png`) });
  await context.close();
}
// ---- 6. less motion: there, still ----
{
  const { context, page, errors } = await open({ width: 390, height: 844 }, { reduce: true });
  const a = await S(page); await sleep(400); const b = await S(page);
  check('less motion: it is there with its hologram, and keeps still', a.shown && a.out && a.on === 'board' && !a.running && !a.video && a.frames === b.frames && a.frames > 0 && !errors.length, a);
  await tap(page, '.la-go'); await sleep(150); const c = await S(page); check('less motion: a tap shows a play as a still picture', c.on === 'plays' && !c.video && await page.evaluate(() => /highlights\/.*webp/.test(document.querySelector('.la-tv img').src)), c); await tap(page, '.la-go'); await sleep(100); check('less motion: and another the leaderboard', (await S(page)).on === 'board');
  await tap(page, '.la-tap'); await sleep(100); check('less motion: a tap still folds it', !(await S(page)).out);
  await context.close();
}
// ---- 7. no leaderboard to show: the plays alone, one after another; then one comes ----
{
  const { context, page, errors } = await open({ width: 390, height: 844 }, { board: null }), till = f => page.waitForFunction(f, null, { timeout: 15000 }).then(() => true, () => false);
  const a = await S(page); check('no leaderboard: the plays are on', a.out && a.on === 'plays' && !a.lines.length, a);
  check('and go on from one to the next', await till(() => LFUI.assistant.state().n >= 3));
  await page.evaluate(() => { const v = HTMLMediaElement.prototype; v.play = () => Promise.reject(new DOMException('no', 'NotAllowedError')); });
  check('a phone that plays no video by itself (Low Power Mode) shows their pictures, and goes on', await till(() => LFUI.assistant.state().still) && await till(`LFUI.assistant.state().n > ${(await S(page)).n}`));
  await page.evaluate(b => LFUI.assistant.put(b), { top: [{ name: 'Ann', rp: 10 }], me: null }); const n = await S(page);
  check('a leaderboard of one, without you', n.lines.length === 1 && n.lines[0].name === 'Ann'); check('it takes its turn', await till(() => LFUI.assistant.state().on === 'board'));
  check('no errors', !errors.length, errors); await context.close();
}
// ---- 8. while you are still training, Home has no assistant ----
{
  const { context, page } = await open({ width: 390, height: 844 }, { training: true });
  await page.evaluate(() => { const o = LF.ob; o.step = 'match'; o.won = 0; o.opened = 0; o.chest = 0; o.old = false; LF.awardChest(1); LF.goHome(); }); await sleep(900);
  check('in training it is not there yet', !(await S(page)).shown, await S(page));
  await context.close();
}
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
