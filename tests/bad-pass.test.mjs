// Headless checks for the Bad Pass on Home (js/ui/pass.js): the rubber arm from the left edge and the gold pass in its hand.
// Chrome's headless shell, no windows.
// Usage: node tests/bad-pass.test.mjs [screenshotDir]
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
  const context = await browser.newContext({ viewport, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: opts.reduce ? 'reduce' : 'no-preference' });
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (/Bad Pass/.test(m.text()) || m.type() === 'error' && !/fonts\.g/.test(m.text())) errors.push(m.text()); });
  await page.goto(URL_);
  await page.waitForFunction(() => window.LF && window.LF.G && typeof HOMEBOT !== 'undefined');
  if (opts.training) return { context, page, errors };
  await page.evaluate(() => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove()); });
  await shown(page); await sleep(opts.reduce ? 300 : 500);
  return { context, page, errors };
}
const S = page => page.evaluate(() => LFUI.pass.state());
const gone = page => page.waitForFunction(() => !LFUI.pass.state().shown, null, { timeout: 4000 }).then(() => true, () => false);
const shown = page => page.waitForFunction(() => { const s = LFUI.pass.state(); return s.ready && s.shown && !s.away && Math.abs(s.slide) < 0.03; }, null, { timeout: 15000 }).then(() => true, () => false);
const tap = page => page.evaluate(() => { const r = document.querySelector('#passHand button').getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }).then(([x, y]) => page.touchscreen.tap(x, y));
// what is in its picture, read straight after it is drawn
const look = page => page.evaluate(() => {
  const P = LFUI.pass, c = document.querySelector('#passHand canvas'); P.step(0.001);
  const o = document.createElement('canvas'); o.width = c.width; o.height = c.height; const x = o.getContext('2d'); x.drawImage(c, 0, 0);
  const d = x.getImageData(0, 0, o.width, o.height).data, n = o.width * o.height; let gold = 0, rubber = 0, clear = 0, edge = 0, sum = 0;
  for (let i = 0; i < n; i++) { const r = d[i * 4], g = d[i * 4 + 1], b = d[i * 4 + 2], a = d[i * 4 + 3]; if (a < 8) { clear++; continue; } sum = (sum * 31 + r + g + b) % 1e9; if (r > 150 && g > 0.62 * r && b < 0.5 * r) gold++; else if (r > 130 && g < 0.55 * r && b < 0.4 * r) { rubber++; if (i % o.width < 3) edge++; } }
  return { gold: gold / n, rubber: rubber / n, clear: clear / n, edge, sum };
});

// ---- 1. on Home: the arm and the pass, under My Lab ----
{
  const { context, page, errors } = await open({ width: 390, height: 844 });
  const s = await S(page); check('it is on Home', s.here && s.shown && s.ready && !s.away, s);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'home-390.png') });
  const px = await look(page);
  check('the gold pass and the rubber arm are drawn', px.gold > 0.08 && px.rubber > 0.08 && px.clear > 0.35, px);
  check('the arm comes in from the edge of the screen', px.edge > 12 && await page.evaluate(() => Math.abs(document.querySelector('#passHand canvas').getBoundingClientRect().left - document.getElementById('pgHome').getBoundingClientRect().left) < 1), px.edge);
  // the arm, down the middle of its length: down out of the corner, a dip, a hump over the pass, and down into the hand
  const arm = await page.evaluate(() => {
    const P = LFUI.pass, c = document.querySelector('#passHand canvas'), b = document.querySelector('#passHand button').getBoundingClientRect(), k = c.width / c.clientWidth, u = P.state().unit; P.step(0.001);
    const o = document.createElement('canvas'); o.width = c.width; o.height = c.height; const x = o.getContext('2d'); x.drawImage(c, 0, 0);
    const mid = b.left + 0.82 * u, top = px => { const d = x.getImageData(Math.round(px * k), 0, 1, o.height).data; for (let i = 0; i < o.height; i++) if (d[i * 4 + 3] > 128) return i / k / u; return 99; };
    return { edge: top(1), dip: top(mid - 0.68 * u), hump: top(mid - 0.02 * u), past: top(mid + 0.5 * u) };   // how far down the first of it is, in the hand's own unit
  });
  check('it curves: in by the top corner, a dip, up over the pass, and no further out than the hand', arm.edge < arm.dip - 0.2 && arm.hump < arm.dip - 0.2 && arm.past > arm.dip, arm);
  // left of the little finger there is only the pass: the side of the hand goes in behind it, it doesn't run round into the finger
  const join = await page.evaluate(() => {
    const P = LFUI.pass, c = document.querySelector('#passHand canvas'), b = document.querySelector('#passHand button').getBoundingClientRect(), k = c.width / c.clientWidth, u = P.state().unit, o = document.createElement('canvas'); P.step(0.001);
    o.width = c.width; o.height = c.height; const x = o.getContext('2d'); x.drawImage(c, 0, 0); const d = x.getImageData(Math.round((b.left) * k), Math.round((1.62 - 0.47) * u * k), Math.round(0.26 * u * k), Math.round(0.32 * u * k)).data; let n = 0;
    for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 128 && d[i] > 130 && d[i + 1] < 0.55 * d[i] && d[i + 2] < 0.4 * d[i]) n++; return n / (d.length / 4);
  });
  check('the side of the hand goes in behind the pass, not round into the little finger', join < 0.02, join);
  const at = await page.evaluate(() => { const g = HOMEBOT.geo(), r = document.querySelector('#passHand button').getBoundingClientRect(), p = document.getElementById('pgHome').getBoundingClientRect(); return { x: ((r.left + r.right) / 2 - p.left - g.ox) / g.s, y: ((r.top + r.bottom) / 2 - p.top - g.oy) / g.s }; });
  check('it is held at its place in the painting', Math.abs(at.x - 268) < 12 && at.y > 425 && at.y < 460, at);
  const b = await page.evaluate(() => { const e = document.querySelector('#passHand button'), r = e.getBoundingClientRect(), u = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return { name: e.getAttribute('aria-label'), w: r.width, h: r.height, mine: u === e }; });
  check('it is a button, big enough for a thumb, with a name', /Bad Pass/.test(b.name) && b.w > 80 && b.h > 44 && b.mine, b);

  // ---- 2. idle ----
  await sleep(500); const s1 = await S(page); check('it idles while Home shows', s1.running && s1.frames > s.frames + 5, { before: s.frames, after: s1.frames });
  const idle = await page.evaluate(() => { const P = LFUI.pass, r = { lift: [9, -9], turn: [9, -9], size: [9, -9], slide: [9, -9] }; P.pause(); for (let i = 0; i < 6000; i++) { P.step(1 / 50); const s = P.state(); for (const k in r) r[k] = [Math.min(r[k][0], s[k]), Math.max(r[k][1], s[k])]; } P.resume(); return r; });
  const span = k => idle[k][1] - idle[k][0];
  check('two minutes of idling: it sways and shows itself off, and stays where it is', span('lift') > 0.04 && span('lift') < 0.25 && span('turn') > 0.1 && span('turn') < 0.7 && span('size') > 0.01 && span('size') < 0.3 && span('slide') < 0.05, idle);
  await page.evaluate(() => { window.realRandom = Math.random; Math.random = () => 0.1; });
  const own = await page.waitForFunction(() => LFUI.pass.state().fingers.some(f => f > 0.15), null, { timeout: 12000 }).then(() => true, () => false);
  await page.evaluate(() => { Math.random = window.realRandom; }); check('left alone, it drums its fingers by itself', own); await sleep(700);
  const drum = await page.evaluate(async () => { const P = LFUI.pass; P.act.drum(); let m = [0, 0, 0, 0]; for (let i = 0; i < 40; i++) { await new Promise(requestAnimationFrame); P.state().fingers.forEach((f, k) => { m[k] = Math.max(m[k], f); }); } return m; });
  check('every finger drums', drum.every(f => f > 0.1), drum);

  // after a long wait the browser can give a frame a time from before it was asked for: time never runs backwards for the arm
  const odd = await page.evaluate(async () => { const P = LFUI.pass, real = window.requestAnimationFrame; P.pause(); window.requestAnimationFrame = f => real(() => f(performance.now() - 2000)); P.resume(); await new Promise(r => setTimeout(r, 120)); window.requestAnimationFrame = real; return P.state(); });
  check('a frame with an old time does not fling it about', odd.running && Math.abs(odd.lift) < 0.2 && Math.abs(odd.turn) < 0.6 && Math.abs(odd.size - 1) < 0.2, odd);

  // ---- 3. the tap: COMING SOON, for now ----
  await tap(page); await sleep(150); const w = await S(page); check('tapped, it comes at you and its words change', w.words === 1 && w.size > 1.02, w);
  await sleep(1000); if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'tapped.png') });
  await sleep(2300); const back = await S(page); check('then it is the Bad Pass again, and Home is still there', back.words === 0 && back.shown && await page.evaluate(() => document.getElementById('pgHome').classList.contains('on')), back);
  for (let i = 0; i < 6; i++) { await tap(page); await sleep(70); }
  await sleep(3600); const many = await S(page); check('tapped over and over, it settles', many.words === 0 && Math.abs(many.size - 1) < 0.05 && Math.abs(many.slide) < 0.05, many);

  // ---- 4. FIGHT: out of the way, and back ----
  await page.evaluate(() => { LFMatchmaking.find = () => ({ promise: new Promise(() => {}), cancel() {} }); });
  const ms = await page.evaluate(() => new Promise(ok => { const t = performance.now(); document.querySelector('.hbattle').click(); (function f() { if (!LFUI.pass.state().shown) ok(performance.now() - t); else if (performance.now() - t > 4000) ok(9999); else requestAnimationFrame(f); })(); }));
  check('FIGHT: it has snapped back before the tube comes down', ms < 800, Math.round(ms) + ' ms');
  const g1 = await page.evaluate(() => { const c = document.querySelector('#passHand canvas'); return { ...LFUI.pass.state(), px: c.width * c.height }; });
  check('and nothing of it runs or is kept meanwhile', !g1.running && !g1.shown && g1.px <= 1, g1);
  await page.evaluate(() => document.querySelector('#mm [data-act="cancel"]').click());
  check('cancelled: the arm stretches in again', await shown(page), await S(page));
  await page.evaluate(() => document.querySelector('.hbattle').click()); await sleep(80);
  await page.evaluate(() => document.querySelector('#mm [data-act="cancel"]').click()); await sleep(900);
  check('cancelled at once: it ends up back too', await shown(page), await S(page));

  // ---- a notice on Home has the space first ----
  await page.evaluate(() => { LFProgress.pro.notice = 'Your last ranked match against Nova was left unfinished, so it counted as a defeat.'; LFUI.hub.render(); });
  check('a notice on Home: it stays away', await gone(page), await S(page));
  await page.evaluate(() => document.getElementById('hubNotice').click());
  check('read and tapped away: it is back', await shown(page), await S(page));

  // ---- 5. other pages, a battle ----
  await page.evaluate(() => document.querySelector('.nv[data-go="shop"]').click()); await sleep(700);
  const a = await S(page); await sleep(300); const c = await S(page); check('on another page it sleeps', !c.running && a.frames === c.frames, { a: a.frames, b: c.frames });
  await page.evaluate(() => document.querySelector('.nv[data-go="home"]').click()); await sleep(900);
  const d = await S(page); check('and is there again on Home', d.running && d.shown && !d.away, d);
  await page.evaluate(() => { document.getElementById('shell').hidden = true; }); await sleep(60); check('in a battle it is put away', !(await S(page)).shown);
  await page.evaluate(() => { document.getElementById('shell').hidden = false; }); check('after the battle it is back', await shown(page));
  // the phone takes its drawing away (iOS does, with the game in the background): it is there again when it is given back
  await page.evaluate(async () => { const c = document.querySelector('#passHand canvas'), g = c.getContext('webgl2') || c.getContext('webgl'), x = g.getExtension('WEBGL_lose_context'); x.loseContext(); await new Promise(r => setTimeout(r, 200)); window.lostShown = LFUI.pass.state().shown; x.restoreContext(); });
  const r = await shown(page); await sleep(300); const rp = r ? await look(page) : {};
  check('its drawing lost and given back: it is drawn again', r && !(await page.evaluate(() => lostShown)) && rp.gold > 0.08 && rp.rubber > 0.08, rp);
  check('no errors', !errors.length, errors.slice(0, 3));
  await context.close();
}
// ---- 6. every screen: on the screen, over none of the other buttons ----
for (const [w, h] of [[320, 568], [375, 667], [360, 840], [390, 844], [402, 874], [440, 956], [768, 1024]]) {
  const { context, page, errors } = await open({ width: w, height: h });
  const r = await page.evaluate(() => {
    document.getElementById('botGift').hidden = false; const R = q => document.querySelector(q).getBoundingClientRect(), m = R('#passHand button'), cover = q => { const b = R(q), x = Math.min(m.right, b.right) - Math.max(m.left, b.left), y = Math.min(m.bottom, b.bottom) - Math.max(m.top, b.top); return x > 0 && y > 0 ? Math.min(x, y) : 0; };
    const L = R('.hub-lab'), hits = q => { const b = R(q); return L.left < b.right && b.left < L.right && L.top < b.bottom && b.top < L.bottom; };
    return { left: m.left, gap: R('.la-tap').left - m.right, lab: ['.la-tap', '.la-plane', '.hbattle', '#resbar .hub-res', '#nav', '#botTap', '#botGift'].filter(hits), labIn: L.left >= 0 && L.right <= innerWidth, over: ['.hub-lab', '.la-tap', '.la-plane', '.hbattle', '#resbar .hub-res', '#nav', '#botTap'].map(q => [q, +cover(q).toFixed(1)]).filter(a => a[1] > (a[0] === '#botTap' ? 8 : 0)) };   // (on the smallest phone its corner may touch the robot's, which is far bigger)
  });
  // shot in from the side, thrust at you and swung about, none of it is cut off by the edge of its picture (but at the screen's edge, where the arm comes in)
  const cut = await page.evaluate(() => {
    const P = LFUI.pass, c = document.querySelector('#passHand canvas'), o = document.createElement('canvas'), x = o.getContext('2d', { willReadFrequently: true }); let n = 0; o.width = c.width; o.height = c.height; P.pause(); P.arrive();
    for (let i = 0; i < 130; i++) { if (i === 80) { P.open(); P.act.show(); } P.step(1 / 60); x.clearRect(0, 0, o.width, o.height); x.drawImage(c, 0, 0); for (const r of [[o.width - 1, 0, 1, o.height], [0, o.height - 1, o.width, 1], [0, 0, o.width, 1]]) { const d = x.getImageData(...r).data; for (let k = 3; k < d.length; k += 4) if (d[k] > 20) n++; } }
    P.resume(); return n;
  });
  check(`${w}x${h}: shot in and swung about, none of it is cut off`, cut === 0, cut + ' px');
  check(`${w}x${h}: on the screen, over no other button, clear of the assistant`, r.left >= 0 && r.gap > 8 && !r.over.length && !errors.length, { ...r, errors });
  check(`${w}x${h}: My Lab is on the screen too, over nothing else`, r.labIn && !r.lab.length, r.lab);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `home-${w}.png`) });
  await context.close();
}
// ---- 7. less motion: there, still ----
{
  const { context, page, errors } = await open({ width: 390, height: 844 }, { reduce: true });
  const a = await S(page); await sleep(400); const b = await S(page);
  check('less motion: it is there, and keeps still', a.shown && !a.running && a.frames === b.frames && a.frames > 0 && !errors.length, a);
  // (held still, only its words can change the picture)
  const pic = () => page.evaluate(() => new Promise(ok => { const c = document.querySelector('#passHand canvas'); LFUI.pass.step(0); ok(c.toDataURL()); }));
  const p0 = await pic(), p1 = await pic(); await tap(page); await sleep(100); const c = await S(page), p2 = await pic();
  check('less motion: a tap still says COMING SOON, and the gold shows it', c.words === 1 && p0 === p1 && p2 !== p0, { words: c.words, still: p0 === p1, changed: p2 !== p0 });
  await sleep(2300); check('and then the Bad Pass again, as it was', (await S(page)).words === 0 && await pic() === p0);
  await context.close();
}
// ---- 8. while you are still training, it isn't there, nor fetched ----
{
  const { context, page } = await open({ width: 390, height: 844 }, { training: true });
  await page.evaluate(() => { const o = LF.ob; o.step = 'match'; o.won = 0; o.opened = 0; o.chest = 0; o.old = false; LF.awardChest(1); LF.goHome(); }); await sleep(900);
  check('in training it is not there yet, and its model is not fetched', !(await S(page)).shown && await page.evaluate(() => !window.PASSMODEL), await S(page));
  await context.close();
}
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
