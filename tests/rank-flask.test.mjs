// Headless checks for your Chemical X on Home (js/ui/ranktube.js): the glass flask under the Bad Pass, as full as you are far toward your
// next lab clearance and in your clearance's colour; the clamp that holds it, how much you have on its screen; its place on every phone, and the glass case's under it (js/ui/homecase.js); what it does when your Chemical X moves; and where a tap goes. Chrome's headless shell, no windows. Usage: node tests/rank-flask.test.mjs [screenshotDir]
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
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--allow-file-access-from-files', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });   // (on the GPU, so that FIGHT's tube runs)

async function open(width, height, inset = 0, rp = 0, opts = {}) {     // inset: the phone's own bar or notch, at the top
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: opts.still ? 'reduce' : 'no-preference' });
  const page = await context.newPage(), errors = [], cdp = await context.newCDPSession(page), bottom = inset > 30 ? 34 : 0;
  await cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: inset, topMax: inset, bottom, bottomMax: bottom } });
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (/Chemical X flask/.test(m.text())) errors.push(m.text()); });
  if (opts.noArt) await context.route(/media\/ranktube\//, r => r.abort());
  await page.goto(URL_);
  await page.waitForFunction(() => window.LF && window.LF.G && typeof HOMEBOT !== 'undefined');
  await page.evaluate(rp => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); const p = LFProgress.pro; p.rp = rp; p.labMax = LFLabs.of(rp).n; LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove()); }, rp);
  await page.waitForFunction(() => { const s = LFUI.pass.state(); return s.ready && s.shown && !s.away && Math.abs(s.slide) < 0.03; }, null, { timeout: 15000 });
  await settle(page); return { context, page, errors };
}
const settle = page => page.waitForFunction(() => { const s = LFUI.ranktube.state(); return s.ready && s.shown && !s.gone && !s.legs && Math.abs(s.x) < 0.2; }, null, { timeout: 15000 });
const state = page => page.evaluate(() => LFUI.ranktube.state());
const setRp = (page, n) => page.evaluate(n => { const p = LFProgress.pro; p.rp = n; p.labMax = Math.max(p.labMax, LFLabs.of(n).n); LFUI.refresh(); }, n);
const hex = c => '#' + c.map(v => Math.round(v * 255).toString(16).padStart(2, '0')).join('');
// what is really on the canvas: the glass's and the liquid's own pixels, down the flask's middle and across it
const look = page => page.evaluate(() => {
  const T = LFUI.ranktube, cv = document.querySelector('#rankTube canvas'), o = document.createElement('canvas'), x = o.getContext('2d', { willReadFrequently: true }), s = T.state();
  T.step(0); o.width = cv.width; o.height = cv.height; x.drawImage(cv, 0, 0); const d = x.getImageData(0, 0, o.width, o.height).data, at = (i, j) => { const k = (j * o.width + i) * 4; return [d[k], d[k + 1], d[k + 2], d[k + 3]]; };
  const k = cv.width / cv.clientWidth, u = s.r * k, mid = s.axis * k, row = y => Math.round((y + s.over) * u), avg = y => { const a = [0, 0, 0, 0]; let n = 0; for (let j = row(y) - 4; j <= row(y) + 4; j++) for (let i = Math.round(mid - 0.35 * u); i < mid - 0.05 * u; i++) { at(i, j).forEach((v, k) => { a[k] += v; }); n++; } return a.map(v => Math.round(v / n)); };
  const arm = []; for (let i = Math.round(0.4 * u); i < mid - 0.5 * u; i += 2) arm.push(at(i, row(29 / 44))[3]);   // (along the clamp's middle, from the screen's edge to the flask)
  return { arm: Math.min(...arm), clamp: [at(Math.round(mid + 1.2 * u), row(29 / 44))[3], at(Math.round(mid - 1.5 * u), row(2.2))[3]], over: avg(2.6), under: avg(s.long - 0.15), corner: at(2, 2)[3], size: [cv.width, cv.height], css: cv.clientWidth };
});

// ---- 1. what it shows ----
{
  const { context, page, errors } = await open(393, 852, 59, 190);
  let s = await state(page), g = await look(page);
  check('it is as full as you are far toward the next clearance', Math.abs(s.level - 190 / 300) < 0.001, s.level);
  check('at the first clearance: violet', hex(s.color) === '#b02bff' && g.under[2] > 150 && g.under[0] > g.under[1] * 1.6, g.under);
  check('above the liquid you see the room through the glass', g.over[3] === 255 && g.over[2] < 130 && g.over[0] < 80, g.over);
  check('round the flask its canvas is clear', g.corner === 0 && g.clamp[1] < 60, [g.corner, g.clamp]);
  check('a clamp holds it, on an arm that reaches to the screen\'s edge', g.arm === 255 && g.clamp[0] === 255, [g.arm, g.clamp]);
  check('it is drawn at the screen\'s full sharpness', Math.abs(g.size[0] / g.css - 2) < 0.04, [g.size[0], g.css]);
  check('its button says what it is', await page.evaluate(() => document.querySelector('#rankTube button').getAttribute('aria-label')) === 'Chemical X: 190. Lab clearance 1, 63% of the way to the next. Next reward: 100 credits, at 200 Chemical X');
  // the number on its clamp
  const said = () => page.evaluate(() => { const b = document.querySelector('.rt-x'), c = b.getBoundingClientRect(), r = document.createRange(); r.selectNodeContents(b); const q = r.getBoundingClientRect(); return { text: b.textContent, label: document.querySelector('#rankTube button').getAttribute('aria-label'), light: getComputedStyle(b).getPropertyValue('--lq').match(/\d+/g).map(Number), in: [q.left - c.left, c.right - q.right], off: (q.top + q.bottom - c.top - c.bottom) / 2 / c.height, canvases: document.querySelectorAll('#rankTube canvas').length, alone: !document.querySelector('.rt-case') }; });
  let w = await said(); check('on the clamp\'s screen, how much you have, in the middle of it', w.text === '190' && w.in.every(v => v > 3) && Math.abs(w.off) < 0.12, w);
  check('...lit in the clearance\'s colour', w.light[2] > 200 && w.light[2] > w.light[1] + 60, w.light); check('no barrel in a glass case over it any more', w.alone && w.canvases === 1, w);
  // the next reward
  const mark = () => page.evaluate(() => { const R = e => e.getBoundingClientRect(), T = LFUI.ranktube.state(), el = R(document.getElementById('rankTube')), b = R(document.querySelector('.rt-b')), p = R(document.querySelector('.rt-mk path:last-child')), g = R(document.querySelector('#rankTube button')); return { id: T.next, hid: document.querySelector('.rt-mk').hidden, text: document.querySelector('.rt-b').textContent, at: T.mark, level: T.level, top: (T.over + 2.1) * T.r, low: (T.over + T.long + 0.30) * T.r, b: [b.left, b.right, b.top - el.top, b.bottom - el.top], w: b.width, glass: el.left + T.axis - T.r, line: [p.left, p.right], tap: g.left <= b.left + 0.5, n: document.querySelector('.rt-n').hidden ? 0 : +document.querySelector('.rt-n').textContent }; });
  const high = (q, k) => Math.abs(q.at - (q.low + (q.top - q.low) * k)) < 0.5;
  await page.waitForFunction(() => { const b = document.querySelector('.rt-b'); return !document.querySelector('.rt-mk').hidden && b.getBoundingClientRect().width > b.offsetWidth * 0.99 && !b.getAnimations().some(a => a.playState === 'running'); }, null, { timeout: 4000 }).catch(() => {});
  let q = await mark(); check('beside the glass is the next reward, a ring round it at the height it takes', q.id === 'l1:200' && !q.hid && q.text === '100' && high(q, 200 / 300) && q.line[1] > q.glass + 20, q);
  check('...on the screen, clear of the glass, and part of the button', q.b[0] >= 3 && q.b[1] < q.glass && q.w >= 26 && q.tap && q.b[2] < q.at && q.b[3] > q.at, q);
  check('a number on its cap counts what there is to claim', q.n === await page.evaluate(() => LFMilestones.ready(LFProgress.pro).length), q.n);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'flask-1.png') });
  // a win, a loss
  await setRp(page, 240); await sleep(250); s = await state(page); check('your Chemical X goes up: it rises', s.legs > 0 && s.level > 0.63 && s.level < 0.8, s.level);
  await settle(page); s = await state(page); check('to where you are now', Math.abs(s.level - 0.8) < 0.001, s.level);
  await page.waitForFunction(() => LFUI.ranktube.state().next === 'l1:250' && !document.querySelector('.rt-mk').hidden && !document.querySelector('.rt-b').textContent, null, { timeout: 4000 }).catch(() => {}); q = await mark(); check('the liquid past it: the next one takes its place, higher up', q.id === 'l1:250' && high(q, 250 / 300), q);
  await page.evaluate(() => { LFProgress.pro.best = 260; LFUI.refresh(); }); await sleep(800); q = await mark(); check('a clearance next, one that opens no card: the robot it brings, at the very top', q.id === 'lab2' && high(q, 1) && await page.evaluate(() => /bot-toxic/.test((document.querySelector('.rt-b img') || {}).src || '')), q);
  await setRp(page, 210); await settle(page); s = await state(page); check('and down again after a loss', Math.abs(s.level - 0.7) < 0.001, s.level);
  // the next clearance
  await setRp(page, 340); let full = 0, dry = 1, after = 0; for (let i = 0; i < 80; i++) { s = await state(page); if (!after) full = Math.max(full, s.level); if (full > 0.99) { after = 1; dry = Math.min(dry, s.level); } if (!s.legs) break; await sleep(60); }
  check('the next clearance: it fills to the top, empties, and starts again', full > 0.99 && dry < 0.06 && Math.abs(s.level - 0.1) < 0.001, [full, dry, s.level]);
  check('in the new clearance\'s colour', hex(s.color) === await page.evaluate(() => LFLabs.byN(2).liquid), hex(s.color));
  w = await said(); check('...and so is its number, the new one', w.text === '340' && w.light[1] > 200 && w.light[1] > w.light[2] + 40, w);
  for (const [n, t] of [[0, '0'], [1234, '1,234'], [12345, '12,345'], [123456, '123,456']]) { await page.evaluate(n => { LFProgress.pro.rp = n; LFUI.refresh(); }, n); const q = await page.evaluate(() => { const r = document.createRange(), b = document.querySelector('.rt-x'); r.selectNodeContents(b); const u = parseFloat(getComputedStyle(b).getPropertyValue('--u')); return [b.textContent, r.getBoundingClientRect().width / u]; }); check(`${t} fits its screen`, q[0] === t && q[1] < 146, q); }
  await setRp(page, 340); await settle(page);
  // every clearance
  const cols = await page.evaluate(() => LF_CONFIG.labs.map(l => l.liquid)); check('every clearance has a colour of its own', cols.every(c => /^#[0-9a-f]{6}$/.test(c)) && new Set(cols).size === cols.length, cols);
  for (const [n, rp] of [[2, 600], [3, 1100], [4, 1700], [5, 2450], [6, 3150], [7, 3950], [8, 4950], [9, 5950], [10, 6200]]) { await page.evaluate(rp => { const p = LFProgress.pro; p.rp = rp; p.labMax = LFLabs.of(rp).n; LFUI.refresh(); }, rp); await settle(page); const v = await look(page), c = cols[n - 1], w = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), top = w.indexOf(Math.max(...w)), low = w.indexOf(Math.min(...w)); s = await state(page); check(`chapter ${n}: the liquid is ${c}`, hex(s.color) === c && v.under[top] >= Math.max(...v.under.slice(0, 3)) - 12 && v.under[low] <= Math.min(...v.under.slice(0, 3)) + 12, v.under); if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `flask-${n}.png`) }); }
  check('the last clearance, past every reward: full, nothing to point at', s.level === 1 && s.next === null && await page.waitForFunction(() => document.querySelector('.rt-mk').hidden, null, { timeout: 3000 }).then(() => true, () => false), s);
  await page.evaluate(() => { const p = LFProgress.pro; p.best = p.rp = 5900; p.labMax = 9; LFUI.refresh(); }); await settle(page); await sleep(900); q = await mark(); check('Construct X next: nothing but a ?, at the very top', q.id === 'lab10' && high(q, 1) && await page.evaluate(() => { const b = document.querySelector('.rt-b'); return !!b.querySelector('.secret') && b.textContent === '?'; }), q);
  check('no errors', !errors.length, errors.slice(0, 3)); await context.close();
}
// ---- 2. a tap, and stepping aside ----
{
  const { context, page, errors } = await open(393, 852, 59, 120);
  const mid = await page.evaluate(() => { const r = document.querySelector('#rankTube button').getBoundingClientRect(), x = (r.left + r.right) / 2, y = (r.top + r.bottom) / 2; return { x, y, w: r.width, h: r.height, top: document.elementFromPoint(x, y).closest('#rankTube') !== null }; });
  check('it can be tapped, and is big enough to', mid.top && mid.w >= 44 && mid.h >= 88, mid);
  await page.evaluate(() => { const T = LFUI.ranktube; window.__turn = 0; const i = setInterval(() => { window.__turn = Math.max(window.__turn, Math.abs(T.state().turn)); }, 8); setTimeout(() => clearInterval(i), 160); });
  await page.touchscreen.tap(mid.x, mid.y); await sleep(1300);
  check('a tap: it swings in its clamp, a little', await page.evaluate(() => window.__turn > 0.01 && window.__turn < 0.08), await page.evaluate(() => window.__turn));
  check('and your progression screen opens', await page.evaluate(() => LFUI.exhibits.on && !!document.querySelector('.xb')));
  await page.evaluate(() => document.querySelector('.xb-back').click()); await settle(page); { const q = await page.evaluate(() => { const r = document.querySelector('.rt-x').getBoundingClientRect(); return [r.right - 4, (r.top + r.bottom) / 2]; }); await page.touchscreen.tap(...q); } await sleep(900); check('a tap on its number opens it too', await page.evaluate(() => LFUI.exhibits.on));
  let f = (await state(page)).frames; await sleep(400); check('off Home it draws nothing', (await state(page)).frames === f);
  await page.evaluate(() => document.querySelector('.xb-back').click()); await settle(page); check('back on Home it is there', (await state(page)).running && await page.evaluate(() => !LFUI.exhibits.on));
  // FIGHT
  await page.evaluate(() => LFUI.tube.prepare()); await sleep(400);
  await page.evaluate(() => { LFMatchmaking.find = () => ({ promise: new Promise(() => {}), cancel() {} }); document.querySelector('.hbattle').click(); }); await sleep(1000);
  let s = await state(page); check('FIGHT: it has slid away, and its memory is given back', !s.shown && !s.running && await page.evaluate(() => [...document.querySelectorAll('#rankTube canvas')].every(c => c.width === 1)), s);
  await page.evaluate(() => document.querySelector('#mm [data-act="cancel"]').click()); await settle(page); check('cancelled: it is back, as full as it was', Math.abs((await state(page)).level - 0.4) < 0.001);
  // Customize: the arm draws it back into the wall, and holds it out again after
  await page.evaluate(() => LFUI.station.ready(true)); await page.waitForFunction(() => LFUI.station.state().out > 0.97, null, { timeout: 8000 });
  await page.evaluate(() => document.getElementById('stArm').click()); await page.waitForFunction(() => { const s = LFUI.station.state(); return s.open && s.t > 2; }, null, { timeout: 15000 });
  s = await state(page); check('Customize: the arm has drawn it into the wall', !s.shown && !s.running, s); if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'flask-customize.png') });
  await page.evaluate(() => document.querySelector('#station [data-a="done"], #station .st-done').click()); await settle(page); check('and holds it out again when you are done', (await state(page)).shown);
  // the picture card gives up its context
  await page.evaluate(() => { const c = document.querySelector('#rankTube canvas'), x = c.getContext('webgl').getExtension('WEBGL_lose_context'); x.loseContext(); setTimeout(() => x.restoreContext(), 300); }); await sleep(900); await settle(page); check('its picture lost and given back: it draws again', (await look(page)).under[2] > 150);
  check('no errors', !errors.length, errors.slice(0, 3)); await context.close();
}
// ---- 3. less motion ----
{
  const { context, page, errors } = await open(393, 852, 59, 150, { still: true }); const s = await state(page);
  check('less motion: it stands still, as full as it should be', !s.running && Math.abs(s.level - 0.5) < 0.001 && s.x === 0 && (await look(page)).under[2] > 150, s); check('no errors', !errors.length, errors.slice(0, 3)); await context.close();
}
// ---- 4. its place, on every phone ----
for (const [w, h, inset] of [[320, 568, 0], [360, 640, 0], [360, 780, 32], [375, 667, 20], [375, 812, 50], [390, 844, 47], [393, 852, 59], [402, 874, 62], [420, 912, 68], [430, 932, 59], [440, 956, 62], [390, 664, 0], [820, 1180, 24]]) {
  const { context, page, errors } = await open(w, h, inset, 190), at = `${w}x${h}`;
  const m = await page.evaluate(() => {
    const pg0 = document.getElementById('pgHome').getBoundingClientRect(), R = q => { const r = document.querySelector(q).getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom }; }, g = HOMEBOT.geo(), c = LFUI.ranktube.spot(g), pg = R('#pgHome'), cv = document.querySelector('#passHand canvas'), o = document.createElement('canvas'), x = o.getContext('2d', { willReadFrequently: true });
    // how near the flask, and the glass case under it, your robot ever comes
    const bot = document.getElementById('hmBot'), band = [c.top + 1.25 * c.r, c.top + 2.9 * c.r], q = c.box; let near = 1e9, beside = 1e9;      // (band: where the clamp's screen is, which reaches further than the glass)
    for (const aim of [[-1.05, 0, -0.12], [0.55, 0, 0.12], [0, 0, 0]]) { HOMEBOT.look(aim, 99); for (let i = 0; i < 120; i++) { HOMEBOT.step(1 / 60, true); if (i % 12) continue; HOMEBOT.draw(); const b = bot.getBoundingClientRect(), k = bot.width / b.width, t = Math.max(0, Math.round((c.top + pg.t - b.top) * k)), e = Math.min(bot.height, Math.round((q.y + q.h + pg.t - b.top) * k)); if (e <= t) continue; o.width = bot.width; o.height = e - t; x.drawImage(bot, 0, -t); const d = x.getImageData(0, 0, o.width, o.height).data; for (let j = 0; j < o.height; j += 3) for (let i = 0; i < o.width; i++) if (d[(j * o.width + i) * 4 + 3] > 120) { const y = b.top - pg.t + (t + j) / k, X = b.left + i / k - pg.l; if (y < c.bottom) near = Math.min(near, X - (c.x + (y > band[0] && y < band[1] ? 2.2 : 1.11) * c.r)); else if (y > q.y) beside = Math.min(beside, X - (q.x + q.w)); break; } } }
    const p = R('#passHand button'), s = LFUI.ranktube.state(), el = R('#rankTube'), num = document.querySelector('.rt-x');
    const n = document.createRange(); n.selectNodeContents(num); const z = n.getBoundingClientRect(), plate = R('.rt-x'), lid = Math.max(0, q.y - q.eye[1]) * 0.54 * q.w / (q.eye[2] + 0.54 * q.w);      // (lid: how much of the case's top shows over its front)
    return { over: c.top - LFUI.pass.foot(), badge: R('#homeName .nm-n').b - pg.t - (LFUI.pass.foot() - 0.51 * LFUI.pass.spot().k), beside, num: [z.left - plate.l, plate.r - z.right], size: parseFloat(getComputedStyle(num).fontSize), wall: el.l - pg.l, gap: q.y - lid - c.bottom, box: q, under: R('.hbattle').t - pg.t - q.y - q.h, tap: R('#rankTube button'), tall: (c.bottom - c.top) / pg0.height, pass: c.x + pg.l > p.l && c.x + pg.l < p.r, left: c.x - 1.11 * c.r, r: c.r, long: (c.bottom - c.top) / c.r, axis: Math.abs(el.l + s.axis - pg.l - c.x), near };
  });
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `flask-${at}.png`) });
  check(`${at}: under the Bad Pass the flask, its cap with room to open, under that the glass case, and that over FIGHT`, m.over >= 4 && m.gap >= 4 && m.under >= 6 && m.pass && m.axis < 1, m);
  check(`${at}: its arm comes out of the wall, its number fits the screen and is big enough`, m.wall <= 0 && m.num.every(v => v >= 0) && m.size >= 14, m);
  check(`${at}: it is on the screen, its whole length, and neither it nor its clamp meets your robot`, m.left > 8 && m.long >= 5.99 && m.long < 8.01 && m.near > 2 && !errors.length, { ...m, errors: errors[0] });
  check(`${at}: it is small beside your robot, and still wide enough for a finger`, m.tall > 0.1 && m.tall < 0.24 && m.tap.r - m.tap.l >= 44 && m.tap.b - m.tap.t >= 80, [m.tall, m.tap.r - m.tap.l, m.tap.b - m.tap.t]);
  check(`${at}: the case is on the screen, big enough to see into, and your robot stands clear of it`, m.box.x >= 10 && m.box.w >= 60 && m.box.h / m.box.w > 1.09 && m.box.h / m.box.w < 1.2 && m.beside > 0, [m.box, m.beside]);
  await context.close();
}
{   // ---- its glass can't be drawn: a plain one, for what is claimed behind it can be had nowhere else ----
  const { context, page } = await open(402, 874, 59, 190, { noArt: true });
  await page.evaluate(() => { LFProgress.pro.best = 190; LFUI.H.navUI(); }); await sleep(600);
  const m = await page.evaluate(() => { const R = q => { const r = document.querySelector(q).getBoundingClientRect(); return [r.width, r.height]; }, s = LFUI.ranktube.state(); return { plain: s.plain, r: s.r, glass: R('.rt-p'), tap: R('#rankTube button'), level: s.level, n: document.querySelector('.rt-n').textContent, next: !document.querySelector('.rt-mk').hidden }; });
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'flask-plain.png') });
  check('no picture of it: a plain flask stands there, with its count and the next reward', m.plain && Math.abs(m.glass[0] - 2 * m.r) < 1 && m.glass[1] > 5 * m.r && Math.abs(m.level - 0.633) < 0.01 && +m.n > 0 && m.next, m);
  await page.locator('#rankTube button').first().click(); check('...and it opens your clearances', await page.waitForFunction(() => LFUI.exhibits.on, null, { timeout: 4000 }).then(() => true, () => false)); await context.close();
}
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
