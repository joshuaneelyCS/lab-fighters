// Headless checks for what you won being poured into your flask (js/ui/pour.js, js/ui/ranktube.js): the barrel of Chemical X that comes up on Home
// after a match, flies to the flask, pops open and pours; that the flask waits for it and fills with it; that several matches are one pour; and
// that nothing is ever lost or left behind when it is called off. Chrome's headless shell, no windows. Usage: node tests/pour.test.mjs [screenshotDir]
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
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href, SHOTS = process.argv[2] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--allow-file-access-from-files', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
async function open(width, height, inset, rp, o = {}) {
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: o.still ? 'reduce' : 'no-preference' }), page = await context.newPage(), errors = [], cdp = await context.newCDPSession(page), bottom = inset > 30 ? 34 : 0;
  await cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: inset, topMax: inset, bottom, bottomMax: bottom } });
  page.on('pageerror', e => errors.push(e.message)); if (o.noArt) await context.route(/media\/chemx\//, r => r.abort());
  await page.goto(URL_); await page.waitForFunction(() => window.LF && window.LF.G && typeof HOMEBOT !== 'undefined');
  await page.evaluate(rp => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); const p = LFProgress.pro; p.rp = p.best = rp; p.labMax = LFLabs.of(rp).n; LFProgress.dev.addRp(0); LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove()); }, rp);
  await until(page, () => { const s = LFUI.ranktube.state(); return s.ready && s.shown && !s.gone && !s.legs && Math.abs(s.x) < 0.2; }, 25000); return { context, page, errors };
}
const until = (page, f, ms = 12000) => page.waitForFunction(f, null, { timeout: ms }).then(() => true, () => false);
// matches settled for real, as the results screen does it: each one's Chemical X added to what is to be poured
const play = (page, ...res) => page.evaluate(res => { for (const r of res) { const id = LFProgress.startMatch({ name: 'Nova', rp: 100, ai: true }) || LFProgress.pro.live.id, rec = LFProgress.endMatch(id, r); LFUI.pour.add(rec); } return LFProgress.pro.rp; }, res);
const home = page => page.evaluate(() => { LF.goHome(); LFUI.refresh(); });
const flask = page => page.evaluate(() => { const s = LFUI.ranktube.state(); return { level: s.level, legs: s.legs, lid: s.lid, run: s.run[0], hit: s.hit, next: s.next, lab: s.lab, rp: document.querySelector('.rt-x').textContent }; });
const gone = page => until(page, () => !LFUI.pour.on && !document.getElementById('pourCv') && !document.querySelector('.pour-n') && !LFUI.ranktube.state().lid && !LFUI.ranktube.state().run[0]);
// a moment of it, standing still; and a look at what is really drawn there, round a spot on Home (px)
const at = (page, t) => page.evaluate(([t]) => { LFUI.ranktube.pause(); const r = LFUI.pour.at(t); return r; }, [t]);
const ink = (page, x, y, r = 3) => page.evaluate(([x, y, r]) => { const cv = document.getElementById('pourCv'), b = cv.getBoundingClientRect(), pg = document.getElementById('pgHome').getBoundingClientRect(), k = cv.width / b.width, o = document.createElement('canvas'), n = Math.round(2 * r * k); LFUI.pour.at(0); o.width = o.height = n; const c = o.getContext('2d'); c.drawImage(cv, (x + pg.left - b.left - r) * k, (y + pg.top - b.top - r) * k, n, n, 0, 0, n, n); const d = c.getImageData(0, 0, n, n).data, a = [0, 0, 0, 0]; for (let i = 0; i < d.length; i++) a[i % 4] += d[i] / (n * n); return a.map(Math.round); }, [x, y, r]);

// ---- 1. one win ----
{
  const { context, page, errors } = await open(393, 852, 59, 190);
  check('nothing won: no barrel, and nothing of it on the page', await page.evaluate(() => !LFUI.pour.on && !LFUI.pour.due && !document.getElementById('pourCv') && !window.LFChemX));
  const rp = await play(page, 'win'); check('a win is 30', rp === 220, rp); let f = await flask(page); check('before it is poured the flask and your number are as they were', Math.abs(f.level - 190 / 300) < .001 && f.rp === '190', f);
  await home(page); check('back on Home the barrel comes up', await until(page, () => LFUI.pour.on));
  let m = await at(page, .5), c = await ink(page, m.w.x - m.w.s * .4, m.w.y + m.w.s * .33, 4); check('it stands in the middle of Home, white, with how much under it', m.text === '+30' && Math.abs(m.w.x - 393 / 2) < 12 && c[3] > 250 && Math.min(...c.slice(0, 3)) > 120, { c, w: m.w });
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'pour-1.png') });
  m = await at(page, 1.9); f = await flask(page); check('over the flask it has popped open, and nothing has run yet', m.w.q < .5 && m.w.x < 393 * .4 && f.rp === '190' && Math.abs(f.level - 190 / 300) < .001, { w: m.w, f });
  await page.evaluate(() => { for (let i = 0; i < 30; i++) LFUI.ranktube.step(1 / 60); }); f = await flask(page); check('the flask\'s cap is flipped open', f.lid > .8, f.lid);
  m = await at(page, 2.6); for (let i = 0; i < 20; i++) await page.evaluate(() => LFUI.ranktube.step(1 / 60)); f = await flask(page);
  // the stream (LFUI.ranktube.jet): where it is, and how wide, so long after the lip; and at the flask's mouth and the surface in it
  const jet = await page.evaluate(j => { const J = LFUI.ranktube.jet, a = J.age(j, 0), b = J.age(j, LFUI.ranktube.depth()); return [0, a * .5, a * .93, a, b].map(v => [J.x(j, v), J.y(j, v), J.half(j, v)]); }, m.j), looks = []; for (const q of jet.slice(0, 3)) looks.push(c = await ink(page, m.mouth.x + q[0] * m.mouth.r, m.mouth.y + q[1] * m.mouth.r - 1, 1.5));
  check('it pours: violet, in one piece from its lip into the flask\'s mouth', f.run > .1 && looks.every(c => c[3] > 200 && c[2] > 150 && c[2] > c[1] + 40) && m.lip[1] < m.mouth.y - 8 && m.lip[0] > m.mouth.x && m.lip[0] - m.mouth.x < m.mouth.r * 2.7, { looks, lip: m.lip, mouth: m.mouth });
  check('it bows off the lip and falls all but straight into the middle of the glass, thinner the faster it falls', Math.abs(jet[3][0]) < .2 && Math.abs(jet[4][0]) < .6 && jet[0][2] > jet[3][2] && jet[3][2] > jet[4][2] && Math.abs(jet[4][0] - jet[3][0]) < (jet[4][1] - jet[3][1]) * .3, jet);
  check('and lands: foam and rings where it goes in', f.hit[1] > .5 && f.hit[2] > .5 && Math.abs(f.hit[0] - jet[4][0]) < .05, f.hit);
  check('the flask rises with it, and your number counts up as the barrel\'s counts down', f.level > 190 / 300 + .005 && f.level < 220 / 300 && +f.rp > 190 && +f.rp < 220 && +m.text > 0 && +m.text <= 220 - +f.rp && 220 - +f.rp - +m.text < 10, { f, text: m.text });
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'pour-2.png') });
  await page.evaluate(() => { LFUI.ranktube.resume(); for (let t = 2.6; t < 9 && LFUI.pour.on; t += 1 / 30) { if (t > LFUI.pour.state().end + LFUI.pour.T.gone - .02) break; LFUI.pour.at(t); } });
  // (the clock was stopped for the looks above: run on as a screen would)
  await page.evaluate(() => { const s = LFUI.pour.state(); if (s) LFUI.pour.stop(); }); check('then it is gone, its canvas with it', await gone(page));
  await until(page, () => !LFUI.ranktube.state().legs); f = await flask(page); check('the flask and the number are where you are', Math.abs(f.level - 220 / 300) < .001 && f.rp === '220' && !f.lid, f);
  check('no errors', !errors.length, errors); await context.close();
}

// ---- 2. left to run by itself; three matches in a row ----
{
  const { context, page, errors } = await open(393, 852, 59, 40);
  await play(page, 'win'); await page.evaluate(() => { const m = document.createElement('div'); m.id = 'mm'; document.body.appendChild(m); LF.goHome(); LFUI.refresh(); }); await sleep(700);      // (FIGHT AGAIN: Home is only passed through on the way to the next search)
  check('FIGHT AGAIN: Home passed through, nothing is poured yet', await page.evaluate(() => !LFUI.pour.on && !document.getElementById('pourCv') && LFUI.pour.due && LFUI.pour.due.to === 70));
  await page.evaluate(() => document.getElementById('mm').remove()); await page.evaluate(() => { LFUI.pour.stop(true); });
  const rp = await play(page, 'win', 'loss'); const due = await page.evaluate(() => LFUI.pour.due); check('win, win, loss: one pour of what it came to', rp === 70 && due && due.from === 40 && due.to === 70, { rp, due });
  await home(page); check('it starts', await until(page, () => LFUI.pour.on)); check('with all of it', await page.evaluate(() => document.querySelector('.pour-n').textContent) === '+30');
  check('it lets taps through to what is under it', await page.evaluate(() => { const b = document.querySelector('.hbattle').getBoundingClientRect(), e = document.elementFromPoint(b.left + b.width / 2, b.top + b.height / 2); return !!e.closest('.hbattle') && getComputedStyle(document.getElementById('pourCv')).pointerEvents === 'none'; }));
  const t0 = Date.now(); check('by itself it pours and goes', await gone(page), ((Date.now() - t0) / 1000).toFixed(1) + ' s'); await until(page, () => !LFUI.ranktube.state().legs);
  const f = await flask(page); check('the flask is where you are', Math.abs(f.level - 70 / 300) < .001 && f.rp === '70' && f.next === 'l1:150', f);      // (100 was reached on the way)
  check('and it does not come again', await page.evaluate(() => { LFUI.refresh(); return !LFUI.pour.due; }) && await sleep(500).then(() => page.evaluate(() => !LFUI.pour.on)));
  // a loss
  await play(page, 'loss'); await home(page); await sleep(600); check('nothing won: no barrel, the flask just drops', await page.evaluate(() => !LFUI.pour.on) && await until(page, () => Math.abs(LFUI.ranktube.state().level - LFProgress.pro.rp / 300) < .001), await flask(page));
  // called off
  await play(page, 'win'); const want = await page.evaluate(() => LFProgress.pro.rp); await home(page); check('a win after a loss you saw go down pours all it gives', await until(page, () => LFUI.pour.on) && await page.evaluate(() => document.querySelector('.pour-n').textContent) === '+30'); await sleep(250);
  await page.evaluate(() => { const m = document.createElement('div'); m.id = 'mm'; document.body.appendChild(m); }); check('FIGHT before it has poured calls it off', await until(page, () => !LFUI.pour.on && !document.getElementById('pourCv') && !document.querySelector('.pour-n'), 3000) && await page.evaluate(w => LFUI.pour.due && LFUI.pour.due.to === w, want));
  await page.evaluate(() => document.getElementById('mm').remove()); check('...and it waits: back on Home it all comes', await until(page, () => LFUI.pour.on, 9000)); await until(page, () => LFUI.pour.state() && LFUI.pour.state().did.includes('land'), 9000); await sleep(150);
  await page.evaluate(() => { const m = document.createElement('div'); m.id = 'mm'; document.body.appendChild(m); }); await until(page, () => !LFUI.pour.on, 3000); await page.evaluate(() => document.getElementById('mm').remove());
  await until(page, () => { const s = LFUI.ranktube.state(); return s.shown && !s.gone && !s.legs && Math.abs(s.level - LFProgress.pro.rp / 300) < .001; }); const g = await flask(page);
  check('once it has begun, FIGHT leaves the flask full of it and no barrel behind', g.rp === String(want) && Math.abs(g.level - want / 300) < .001 && await page.evaluate(() => !LFUI.pour.due && !document.getElementById('pourCv')), g);
  check('no errors', !errors.length, errors); await context.close();
}

// ---- 3. into a new clearance ----
{
  const { context, page, errors } = await open(375, 667, 20, 290);
  await play(page, 'win'); await home(page); await until(page, () => LFUI.pour.on); check('the new clearance is not announced before it is poured', await page.evaluate(() => !document.getElementById('promo') && LFProgress.pro.promo.length === 1));
  check('the flask fills, and starts again in the next one\'s colour', await until(page, () => { const s = LFUI.ranktube.state(); return s.color && s.color[1] > .8 && s.level < .2; }, 9000));
  check('then it is granted', await until(page, () => !!document.getElementById('promo') && !LFUI.pour.on, 6000)); const f = await flask(page); check('the flask is where you are in it', f.lab === 2 && Math.abs(f.level - 20 / 400) < .01, f); check('no errors', !errors.length, errors); await context.close();
}

// ---- 3a. the first win: poured, and then the construct it brings ----
{
  const { context, page, errors } = await open(390, 844, 47, 0);
  await play(page, 'win'); await home(page); await until(page, () => LFUI.pour.on); check('the first win\'s construct is not shown before it is poured', await page.evaluate(() => !document.getElementById('promo') && LFProgress.pro.won.join() === 'bunny'));
  check('then it is', await until(page, () => !!document.querySelector('#promo.won') && !LFUI.pour.on, 12000)); await until(page, () => +getComputedStyle(document.querySelector('#promo .foot')).opacity === 1, 6000);
  await page.click('#promo [data-act="go"]'); check('and the Lab is next, with nothing left to show', await until(page, () => LF.scr === 'build' && !document.getElementById('promo') && !LFProgress.pro.won.length)); check('no errors', !errors.length, errors); await context.close();
}

// ---- 3b. from the results screen itself: FIGHT AGAIN and OKAY ----
{
  const { context, page, errors } = await open(393, 852, 59, 250);
  const results = res => page.evaluate(res => { const id = LFProgress.startMatch(LFMatchmaking.makeOpponent(LFProgress.findRequest())), rec = LFProgress.endMatch(id, res); LFUI.results.show(rec); return rec.rp; }, res);
  const press = act => page.evaluate(act => document.querySelector(`.px-res [data-act="${act}"]`).click(), act);
  let r = await results('win'); await sleep(500); const pic = await page.evaluate(async () => { const i = document.querySelector('.px-res .g.rp img'); await i.decode(); return { src: i.getAttribute('src'), w: i.naturalWidth, h: i.naturalHeight }; });
  check('the results show the barrel beside the credits', /chem-x\.webp$/.test(pic.src) && pic.w > 200 && pic.h > pic.w, pic); await sleep(2600); if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'results.png') });
  await page.evaluate(() => { window.poured = 0; new MutationObserver(l => l.forEach(m => m.addedNodes.forEach(n => { if (n.id === 'pourCv') window.poured++; }))).observe(document.body, { childList: true, subtree: true }); });
  await press('again'); check('FIGHT AGAIN goes on to the next search', await until(page, () => !!document.getElementById('mm') || LFUI.match.on || document.body.classList.contains('launching') || LF.scr !== 'home', 9000)); await sleep(900);
  check('...and nothing is poured on the way', await page.evaluate(() => !window.poured && LFUI.pour.due.to === 280 && LFUI.ranktube.state().level < 251 / 300), await page.evaluate(() => ({ poured: window.poured, due: LFUI.pour.due, scr: LF.scr, mm: !!document.getElementById('mm') })));
  await page.evaluate(() => { const b = [...document.querySelectorAll('button')].find(b => /cancel/i.test(b.getAttribute('aria-label') || b.textContent) && b.offsetParent); b && b.click(); }); await sleep(300);
  r = await results('win'); check('the next one adds to it', r.after === 310 && await page.evaluate(() => LFUI.pour.due.from === 250 && LFUI.pour.due.to === 310)); await sleep(400);
  await press('home'); check('OKAY goes Home, with no clearance shown before the pour', await sleep(250).then(() => page.evaluate(() => !document.getElementById('promo') && !document.querySelector('.px-res')))); if (!(await until(page, () => LFUI.pour.on, 12000))) console.log(await page.evaluate(() => ({ scr: LF.scr, busy: LFUI.busy(), due: LFUI.pour.due, ovs: [...document.querySelectorAll('.ov,#mm')].map(e => e.id || e.className), s: LFUI.ranktube.state() })));
  check('the barrel comes with all of it', await page.evaluate(() => { const n = document.querySelector('.pour-n'); return n && n.textContent; }) === '+60');
  check('and the clearance is granted once it is in', await until(page, () => !!document.getElementById('promo') && !LFUI.pour.on, 12000)); check('no errors', !errors.length, errors); await context.close();
}

// ---- 4. where it can't, or shouldn't, be shown ----
for (const [what, o] of [['less motion', { still: true }], ['its pictures can\'t be had', { noArt: true }]]) {
  const { context, page } = await open(393, 852, 59, 100, o); await play(page, 'win'); await home(page);
  check(`${what}: no barrel, the flask is as full as it should be`, await until(page, () => Math.abs(LFUI.ranktube.state().level - 130 / 300) < .001 && !document.getElementById('pourCv') && document.querySelector('.rt-x').textContent === '130', 9000), await flask(page)); await context.close();
}

// ---- 5. on every screen ----
for (const [w, h, i] of [[320, 568, 20], [375, 667, 20], [375, 812, 50], [402, 874, 59], [440, 956, 59], [820, 1180, 24]]) {
  const { context, page, errors } = await open(w, h, i, 100); await play(page, 'win'); await home(page); await until(page, () => LFUI.pour.on);
  const a = await at(page, .5), b = await at(page, 2.7), px = await page.evaluate(() => { const c = document.getElementById('pourCv'); return c.width * c.height; }), half = b.w.s * .97;
  const n = await page.evaluate(() => { const r = document.createRange(); r.selectNodeContents(document.querySelector('.rt-x')); const q = r.getBoundingClientRect(), p = document.getElementById('pgHome').getBoundingClientRect().left; return [q.left - p, q.right - p]; });   // (the figures themselves)
  check(`${w} × ${h}: it fits, and it pours beside its number, which can be read`, n[1] < b.lip[0] + 1 && a.w.x - a.w.s * .7 > 0 && a.w.x + a.w.s * .7 < w && a.w.y - a.w.s > i && b.w.x - half > -4 && b.w.y - half > b.box[1] - 1 && b.lip[1] < b.mouth.y && b.lip[0] > b.mouth.x && b.lip[0] - b.mouth.x < b.mouth.r * 2.7 && b.box[1] >= 0 && px < 3.6e6 && !errors.length, { w: b.w, lip: b.lip, mouth: b.mouth, n, box: b.box, px, errors });
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `pour-${w}.png`) }); await context.close();
}
await browser.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
