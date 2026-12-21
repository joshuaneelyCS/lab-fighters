// Headless checks for the glass case on Home (js/ui/homecase.js; tools/arena3d/cases/home.mjs): it stands at the bottom left under the flask, says your lab clearance, and the Rubber Hand
// plays catch with the Bouncy Bomb inside it (off the wall, SPLAT on the glass, the floor, back); a tap opens your clearances; it is out of the way for FIGHT and Customize; and its memory goes back in a match and under the clearances.
// Chrome's headless shell, no windows. Usage: node tests/home-case.test.mjs [screenshotDir]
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
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail === '' ? '' : '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail))}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--allow-file-access-from-files', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
async function open(o = {}) {
  const context = await browser.newContext({ viewport: { width: 393, height: 852 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, reducedMotion: o.still ? 'reduce' : 'no-preference' }), page = await context.newPage(), errors = [], cdp = await context.newCDPSession(page);
  await cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: 59, topMax: 59, bottom: 34, bottomMax: 34 } });
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (/case on Home|THREE/.test(m.text()) && !/Context Lost/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(() => localStorage.setItem('lf.online.url', 'off'));
  await page.goto(URL_ + '?case=1'); await page.waitForFunction(() => window.LF && window.LF.G && typeof HOMEBOT !== 'undefined');
  if (o.training) { await page.evaluate(() => LF.goHome()); return { context, page, errors }; }
  await page.evaluate(() => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); const p = LFProgress.pro; p.rp = 190; p.labMax = 1; LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove()); });
  await up(page); return { context, page, errors };
}
const up = page => page.waitForFunction(() => { const s = LFUI.homecase.state(); return s.shown && s.here && !s.gone && !s.moving; }, null, { timeout: 25000 });
const state = page => page.evaluate(() => LFUI.homecase.state());
// what is on its canvas in a box of the case's own units (100 across, y up from its foot): how much of it is this colour (orange: the hand; smile: the bomb's white paint)
const see = (page, t, b, hue) => page.evaluate(([t, b, hue]) => {
  const H = LFUI.homecase; H.at(t); const cv = document.querySelector('#homeCase canvas'), s = H.state(), q = LFUI.ranktube.spot(HOMEBOT.geo()).box, k = cv.width / s.box.w, u = q.w / 100, o = document.createElement('canvas'), x = o.getContext('2d', { willReadFrequently: true });
  o.width = cv.width; o.height = cv.height; x.drawImage(cv, 0, 0); const X = v => Math.round((q.x - s.box.x + (v + 50) * u) * k), Y = v => Math.round((q.y + q.h - v * u - s.box.y) * k), w = X(b[2]) - X(b[0]), h = Y(b[1]) - Y(b[3]), d = x.getImageData(X(b[0]), Y(b[3]), w, h).data;
  let n = 0, a = 0; for (let i = 0; i < d.length; i += 4) { a += d[i + 3]; const [r, g, l] = [d[i], d[i + 1], d[i + 2]]; if (d[i + 3] > 200 && (hue === 'orange' ? r > 120 && r > l * 2.2 && r > g * 1.35 : r > 170 && g > 140 && l > 125 && r > l + 8 && r < g * 1.3)) n++; }
  return { share: +(n / (w * h)).toFixed(4), alpha: Math.round(a / (w * h)) };
}, [t, b, hue]);

{   // ---------- what it is ----------
  const { context, page, errors } = await open(); let s = await state(page); if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'home-case.png') });
  check('the case stands on Home, drawn at the screen\'s sharpness, its loop running', s.built && s.shown && s.running && s.info.exhibit === 'catch' && await page.evaluate(() => { const c = document.querySelector('#homeCase canvas'); return Math.abs(c.width / c.clientWidth - 3) < 0.05; }), s.info);
  const at = await page.evaluate(() => { const R = q => { const r = document.querySelector(q).getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom }; }, r = document.createRange(); r.selectNodeContents(document.querySelector('.hc-n span')); const n = r.getBoundingClientRect(), p = R('.hc-n'); return { box: R('#homeCase button'), flask: R('#rankTube button'), fight: R('.hbattle'), gift: R('#homeGift button'), text: document.querySelector('.hc-n').textContent, caps: getComputedStyle(document.querySelector('.hc-n')).textTransform, room: [n.left - p.l, p.r - n.right, n.top - p.t, p.b - n.bottom], size: n.height, label: document.querySelector('#homeCase button').getAttribute('aria-label') }; });
  check('at the bottom left: under the flask, over FIGHT, across from the present', at.box.l > 8 && at.box.r < 196 && at.box.t > at.flask.b - 30 && at.box.b < at.fight.t && at.gift.l > at.box.r + 60, at);
  check('its nameplate says your clearance, inside the plate and big enough to read', at.text === 'Clearance 1' && at.caps === 'uppercase' && at.room.every(v => v > -2.5) && at.size > 10 && /^Lab clearance 1/.test(at.label), at);
  const hand = await see(page, 0.1, [-40, 24, 6, 84], 'orange'), held = await see(page, 0.1, [-40, 40, 20, 90], 'smile'), wall = await see(page, 1.5, [30, 50, 47, 100], 'smile'), ball = await see(page, 1.96, [-6, 52, 36, 96], 'smile'), splat = await see(page, 2.3, [-6, 52, 36, 96], 'smile'), floor0 = await see(page, 3.7, [-10, 14, 44, 34], 'smile'), empty = await see(page, 0.1, [10, 14, 47, 100], 'smile'), glass = await see(page, 0.1, [10, 60, 40, 96], 'smile');
  check('the orange hand stands in it, the bomb in its grip, its white smile to you', hand.share > 0.1 && held.share > 0.008, { hand, held }); check('...it throws it, and it goes off the wall, flat on the front glass and down to the floor', wall.share > 0.008 && splat.share > ball.share * 1.4 && floor0.share > 0.008 && empty.share < 0.002, { wall, ball, splat, floor0, empty });
  check('you see the room through its glass', glass.alpha > 90 && glass.alpha < 235, glass);
  const floor = await see(page, 0.1, [-40, -6, 20, -1], 'orange'), clear = await see(page, 0.1, [-60, 60, -56, 90], 'orange'); check('it throws its shadow on the floor, and round it its canvas is clear', floor.alpha > 60 && clear.alpha < 6, { floor, clear });
  await page.evaluate(() => LFUI.homecase.go()); const f0 = (await state(page)).frames; await sleep(500); check('and on it plays', (await state(page)).frames > f0 + 5);
  // a new clearance
  await page.evaluate(() => { const p = LFProgress.pro; p.rp = 340; p.labMax = 2; LFUI.refresh(); }); await sleep(200); check('a new clearance: the plate says so', (await state(page)).says === 'Clearance 2');
  await page.evaluate(() => { LFProgress.pro.labMax = 10; LFUI.refresh(); }); await sleep(100); check('the last one fits it too', await page.evaluate(() => { const n = document.querySelector('.hc-n'), r = n.firstElementChild.getBoundingClientRect(), p = n.getBoundingClientRect(); return n.textContent === 'Clearance 10' && r.left >= p.left && r.right <= p.right; }));
  await page.evaluate(() => { LFProgress.pro.labMax = 2; LFUI.refresh(); });
  // a tap
  await page.touchscreen.tap((at.box.l + at.box.r) / 2, (at.box.t + at.box.b) / 2); await page.waitForFunction(() => LFUI.exhibits.on, null, { timeout: 4000 }).catch(() => {}); check('a tap opens your clearances', await page.evaluate(() => LFUI.exhibits.on));
  await page.waitForFunction(() => LFUI.exhibits.info && LFUI.exhibits.info.ready, null, { timeout: 15000 }).catch(() => {}); await sleep(300); s = await state(page); check('under them its memory has gone back', !s.built && !s.shown && await page.evaluate(() => document.querySelector('#homeCase canvas').width <= 300 && !LFGL.all().some(c => c.kind === 'homecase' && c.used)), s);
  await page.evaluate(() => document.querySelector('.xb-back').click()); await up(page); s = await state(page); check('back on Home: built again, on the same 3D canvas', s.built && s.running && await page.evaluate(() => LFGL.all().filter(c => c.kind === 'homecase').length === 1)); const again = await see(page, 0.1, [-40, 24, 6, 84], 'orange'); check('...whole', Math.abs(again.share - hand.share) < 0.03, again); await page.evaluate(() => LFUI.homecase.go());
  check('no errors', !errors.length, errors.slice(0, 3)); await context.close();
}
{   // ---------- out of the way ----------
  const { context, page, errors } = await open(); await page.evaluate(() => LFUI.tube.prepare()); await sleep(300);
  await page.evaluate(() => { LFMatchmaking.find = () => ({ promise: new Promise(() => {}), cancel() {} }); document.querySelector('.hbattle').click(); }); await sleep(900);
  let s = await state(page); check('FIGHT: it has slid off the screen, and draws nothing', !s.shown && !s.running, s); await page.evaluate(() => document.querySelector('#mm [data-act="cancel"]').click()); await up(page); check('cancelled: it is back', (await state(page)).running);
  await page.evaluate(() => LFUI.station.ready(true)); await page.waitForFunction(() => LFUI.station.state().out > 0.97, null, { timeout: 8000 }); await page.evaluate(() => document.getElementById('stArm').click()); await page.waitForFunction(() => { const s = LFUI.station.state(); return s.open && s.t > 1.5; }, null, { timeout: 15000 });
  s = await state(page); check('Customize: away too', !s.shown && !s.running, s); await page.evaluate(() => document.querySelector('#station [data-a="done"], #station .st-done').click()); await up(page); check('...and back after', (await state(page)).running);
  await page.evaluate(() => LFUI.H.page('shop')); await sleep(700); const f = (await state(page)).frames; await sleep(300); check('on another tab it draws nothing', (await state(page)).frames === f); await page.evaluate(() => LF.goHome()); await up(page);
  await page.waitForFunction(f => LFUI.homecase.state().frames > f, f, { timeout: 5000 }).catch(() => {}); check('and on Home it plays on', (await state(page)).frames > f);
  await page.evaluate(() => dispatchEvent(new Event('lf-away'))); check('the app put away: its memory goes back', !(await state(page)).built); await page.evaluate(() => LFUI.homecase.refresh()); await up(page); check('...and it is built again when you are back', (await state(page)).built);
  await page.evaluate(() => { const c = document.querySelector('#homeCase canvas'), x = (c.getContext('webgl2') || c.getContext('webgl')).getExtension('WEBGL_lose_context'); x.loseContext(); }); await sleep(900); await up(page); const q = await see(page, 0.1, [-40, 24, 6, 84], 'orange'); check('its graphics taken by the phone: made again', q.share > 0.1, q);
  check('no errors', !errors.length, errors.slice(0, 3)); await context.close();
}
{   // ---------- less motion, and training ----------
  const [a, b] = await Promise.all([open({ still: true }), open({ training: true })]); const s = await state(a.page), h = await see(a.page, 0, [-40, 24, 6, 84], 'orange'); check('less motion: it stands still, the bomb in the hand', !s.running && s.t === 0 && h.share > 0.1, h);
  await sleep(1500); check('in training it is not there yet', !(await state(b.page)).shown); check('no errors', !a.errors.length && !b.errors.length, [...a.errors, ...b.errors].slice(0, 3)); await a.context.close(); await b.context.close();
}
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
