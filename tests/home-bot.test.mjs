// Headless checks for the home screen's live robot (HOMEBOT: the Lumen Bot model over the painting). Chrome's headless
// shell, no windows.
// Usage: node tests/home-bot.test.mjs [screenshotDir]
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
const browser = await chromium.launch({ executablePath: EXE, headless: true });

// a profile that has finished training, on the Battle page (the hub)
async function open(viewport, opts = {}) {
  const mobile = viewport.width < 700;
  const context = await browser.newContext({ viewport, deviceScaleFactor: mobile ? 3 : 1, isMobile: mobile, hasTouch: mobile, reducedMotion: opts.reduce ? 'reduce' : 'no-preference' });
  if (opts.noGL) await context.addInitScript(() => { const g = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (k, ...a) { return /webgl/.test(k) ? null : g.call(this, k, ...a); }; });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g/.test(m.text())) errors.push(m.text()); });
  await page.goto(URL_);
  await page.waitForFunction(() => window.LF && window.LF.G && typeof HOMEBOT !== 'undefined');
  if (opts.training) await page.evaluate(() => { const o = LF.ob; o.step = 'match'; o.won = 0; o.opened = 0; o.chest = 0; o.old = false; LF.awardChest(1); LF.goHome(); });   // just won the first training game: its chest waits
  else await page.evaluate(() => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove()); });
  // painting y (px) to screen y, as object-fit: cover places the painting
  await page.evaluate(() => { window.paintY = (...ys) => { const r = document.getElementById('hmBg').getBoundingClientRect(), s = Math.max(r.width / 941, r.height / 1672), oy = r.top + (r.height - 1672 * s) * 0.45; return ys.map(y => oy + y * s); }; });
  if (!opts.noGL) await page.waitForFunction(() => HOMEBOT.state().shown, null, { timeout: 8000 }).catch(() => {});
  await sleep(200);
  return { context, page, errors };
}
const S = page => page.evaluate(() => HOMEBOT.state());
// the robot's canvas copied out right after a draw (WebGL clears it once it is on screen), summed over a few spots
// given in the painting's pixels: mean colour and alpha of a 9 x 9 block round each
const sample = (page, spots) => page.evaluate(spots => {
  const cv = document.getElementById('hmBot'), BOX = [300, 560, 650, 1060], kx = cv.width / (BOX[2] - BOX[0]);
  HOMEBOT.draw();
  const c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height;
  const x = c.getContext('2d'); x.drawImage(cv, 0, 0);
  return spots.map(([px, py]) => {
    const cx = Math.round((px - BOX[0]) * kx), cy = Math.round((py - BOX[1]) * kx), d = x.getImageData(cx - 4, cy - 4, 9, 9).data;
    const m = [0, 0, 0, 0]; for (let i = 0; i < d.length; i += 4) for (let j = 0; j < 4; j++) m[j] += d[i + j] / 81;
    return m.map(Math.round);
  });
}, spots);
// where the visor is across the screen: the middle of the blue along a line through it (painting px)
const visorX = async page => { const xs = []; for (let x = 380; x <= 620; x += 4) xs.push([x, 670]); const c = await sample(page, xs); let w = 0, m = 0; c.forEach((p, i) => { const b = Math.max(0, p[2] - p[0] - 50) * (p[3] / 255); w += b; m += b * xs[i][0]; }); return m / w; };
// spots well inside the painted robot's outline (painting px)
const PAINTED = [[438, 626], [474, 626], [510, 626], [402, 662], [438, 662], [474, 662], [510, 662], [546, 662], [402, 698], [438, 698], [474, 698], [510, 698], [546, 698], [402, 734], [438, 734], [474, 734], [510, 734], [546, 734], [402, 770], [438, 770], [474, 770], [510, 770], [402, 806], [438, 806], [474, 806], [510, 806], [402, 842], [438, 842], [474, 842], [510, 842], [546, 842], [366, 878], [402, 878], [438, 878], [474, 878], [510, 878], [546, 878], [438, 914], [510, 914], [402, 950], [438, 950], [510, 950], [402, 986], [510, 986], [402, 1022]];
const settle = async (page, aim, secs = 2.5) => { await page.evaluate(([a, s]) => { window.requestAnimationFrame = () => 0; HOMEBOT.look(a, 99); for (let t = 0; t < s; t += 1 / 60) HOMEBOT.step(1 / 60); }, [aim, secs]); };

// ---- 1. on a phone: it comes up over the painted robot and lives ----
{
  const { context, page, errors } = await open({ width: 390, height: 844 });
  const s = await S(page);
  check('the robot is ready and showing on the home page', s.ready && s.shown && !s.err, s);
  // the canvas lies exactly over the painting's box round the robot, wherever object-fit: cover put the painting
  const fit = await page.evaluate(() => {
    const im = document.getElementById('hmBg'), r = im.getBoundingClientRect(), c = document.getElementById('hmBot').getBoundingClientRect();
    const s = Math.max(r.width / 941, r.height / 1672), ox = r.left + (r.width - 941 * s) * 0.5, oy = r.top + (r.height - 1672 * s) * 0.45;
    return { dx: Math.abs(c.left - (ox + 300 * s)), dy: Math.abs(c.top - (oy + 560 * s)), dw: Math.abs(c.width - 350 * s), dh: Math.abs(c.height - 500 * s) };
  });
  check('its canvas covers the painting\'s robot box exactly', Math.max(fit.dx, fit.dy, fit.dw, fit.dh) < 0.6, fit);
  const f0 = s.frames; await sleep(600); const s1 = await S(page);
  check('it animates while the home page shows', s1.running && s1.frames > f0 + 15, { before: f0, after: s1.frames });
  // breathing: over one breath the chest rises and falls
  const br = await page.evaluate(async () => { const v = []; for (let i = 0; i < 24; i++) { v.push(HOMEBOT.state().pose.breath); await new Promise(r => setTimeout(r, 200)); } return v; });
  check('it breathes (in and out over a few seconds)', Math.max(...br) > 0.85 && Math.min(...br) < 0.15, br.map(v => +v.toFixed(2)));
  // the painted robot's place: the live one's white chest, its blue visor, and the painting at the corners (the patch
  // is see-through there, so the painting itself shows)
  await settle(page, [0, 0, 0]);
  const [chest, visor, corner] = await sample(page, [[468, 880], [502, 668], [306, 566]]);
  check('its chest is white plastic, opaque', chest[3] === 255 && Math.min(chest[0], chest[1], chest[2]) > 150, chest);
  check('its visor is blue glass', visor[2] > visor[0] + 60 && visor[2] > 120, visor);
  const x0 = await visorX(page);
  check('the corners of its box are see-through: the painting shows', corner[3] < 8, corner);
  // nothing of the painted robot shows through: spots all over it (well inside its outline) are covered, by the live
  // robot or by the patch that paints the painted one out
  const over = (await sample(page, PAINTED)).filter(c => c[3] < 250);
  check('the painted robot is covered all over', over.length === 0, `${over.length} of ${PAINTED.length} spots show through`);
  // a look: the head turns to face you, and the chest follows a little
  await settle(page, [-0.49, 0.02, 0]);
  const p = (await S(page)).pose;
  check('it turns its head to look at you', Math.abs(p.yaw + 0.49) < 0.05 && Math.abs(p.pitch) < 0.06, p);
  check('its chest follows the head a little', p.body < -0.06 && p.body > -0.14, p.body);
  const x1 = await visorX(page);
  check('the visor moves to your left as it turns', x1 < x0 - 8, { before: +x0.toFixed(1), after: +x1.toFixed(1) });
  // and on its own, now and then, it looks somewhere
  const looks = await page.evaluate(() => { HOMEBOT.look([0, 0, 0], 0.01); const seen = new Set(); for (let t = 0; t < 40; t += 1 / 30) { HOMEBOT.step(1 / 30); const y = HOMEBOT.state().pose.yaw; seen.add(y < -0.25 ? 'left' : y > 0.25 ? 'right' : 'ahead'); } return [...seen]; });
  check('left to itself it looks round now and then', looks.length >= 2, looks);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'home-bot-phone.png') });
  // room for it: the nameplate sits above its head, the lab road and BATTLE below its feet, so it stands in the open
  const room = await page.evaluate(([y0, y1]) => { const y = paintY(y0, y1); return { head: y[0], feet: y[1], plate: document.querySelector('#hub .plate').getBoundingClientRect().bottom, road: document.querySelector('#hub .labbar').getBoundingClientRect().top, battle: document.querySelector('.hbattle').getBoundingClientRect().top }; }, [592, 1033]);
  check('the nameplate ends above its head, the lab road and BATTLE start below its feet', room.plate <= room.head && room.road >= room.feet && room.battle >= room.feet, room);
  check('no errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---- 1b. in training, the home shows just the robot: a waiting chest stands at its feet (its head and visor show above it), the button on the floor below ----
for (const vp of [{ width: 390, height: 844 }, { width: 375, height: 667 }]) {
  const { context, page, errors } = await open(vp, { training: true });
  const r = await page.evaluate(() => { const R = e => e.getBoundingClientRect(), vis = e => !e.hidden && R(e).width > 2 && getComputedStyle(e).visibility !== 'hidden';
    return { crate: vis(document.getElementById('crate')), reveal: LF.kit.K.on && !document.getElementById('kit').hidden, words: ['hmT', 'hmS', 'deck', 'loot', 'hmTip'].filter(id => vis(document.getElementById(id))) }; });
  check(`${vp.width}x${vp.height}: a won chest never waits on Home (its reveal opens), and no words or cards cover the robot`, !r.crate && r.reveal && r.words.length === 0, r);
  await page.evaluate(() => LF.kit.close()); await sleep(600);
  // after the chest: the button stands on the floor, halfway between its feet and the menu
  await page.evaluate(() => { LF.ob.step = 'make'; LF.goHome(); }); await sleep(300);
  const b = await page.evaluate(() => { const y = paintY(1030.5), g = document.getElementById('hmGo').getBoundingClientRect(), row = document.getElementById('hmRow'), n = document.getElementById('nav').getBoundingClientRect();
    const bot = row.hidden ? g.bottom : row.getBoundingClientRect().bottom; return { feet: y[0], top: g.top, bot, nav: n.top, mid: (g.top + bot) / 2, floor: (y[0] + n.top) / 2, cx: (g.left + g.right) / 2, vw: innerWidth }; });
  check(`${vp.width}x${vp.height}: the button is centred on the floor between its feet and the menu`, b.top > b.feet + 10 && b.bot < b.nav - 20 && Math.abs(b.mid - b.floor) < 24 && Math.abs(b.cx - b.vw / 2) < 2, b);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `home-bot-chest-${vp.width}.png`) });
  check('no errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---- 2. it sleeps off the home page, and wakes on coming back ----
{
  const { context, page, errors } = await open({ width: 390, height: 844 });
  await page.evaluate(() => LF.showScr('build')); await sleep(500);
  const a = await S(page); await sleep(500); const b = await S(page);
  check('away from home it stops drawing', !b.running && b.frames === a.frames, { a: a.frames, b: b.frames });
  await page.evaluate(() => LF.showScr('home')); await sleep(500);
  const c = await S(page);
  check('back home it starts again', c.running && c.frames > b.frames + 10, { b: b.frames, c: c.frames });
  await page.evaluate(() => LF.showScr('arena')); await sleep(400);   // a battle hides the menu
  const d = await S(page); await sleep(400); const e = await S(page);
  check('during a battle it stops drawing', !e.running && e.frames === d.frames, { d: d.frames, e: e.frames });
  check('no errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---- 3. on a desktop the canvas follows the painting as the window changes ----
{
  const { context, page, errors } = await open({ width: 1280, height: 800 });
  const s = await S(page);
  check('desktop: showing and running', s.shown && s.running, s);
  await page.setViewportSize({ width: 900, height: 900 }); await sleep(300);
  const fit = await page.evaluate(() => {
    const im = document.getElementById('hmBg'), r = im.getBoundingClientRect(), c = document.getElementById('hmBot').getBoundingClientRect();
    const s = Math.max(r.width / 941, r.height / 1672), ox = r.left + (r.width - 941 * s) * 0.5, oy = r.top + (r.height - 1672 * s) * 0.45;
    return { dx: Math.abs(c.left - (ox + 300 * s)), dy: Math.abs(c.top - (oy + 560 * s)), dw: Math.abs(c.width - 350 * s) };
  });
  check('after a resize the canvas is still over the robot\'s box', Math.max(fit.dx, fit.dy, fit.dw) < 0.6, fit);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'home-bot-desk.png') });
  check('no errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---- 4. reduced motion: it stands still ----
{
  const { context, page, errors } = await open({ width: 390, height: 844 }, { reduce: true });
  const a = await S(page); await sleep(600); const b = await S(page);
  check('reduced motion: drawn, standing still', b.shown && !b.running && b.frames === a.frames && b.frames >= 1, { a: a.frames, b: b.frames });
  check('no errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---- 5. no WebGL: the painting keeps its own robot ----
{
  const { context, page, errors } = await open({ width: 390, height: 844 }, { noGL: true });
  await sleep(500);
  const s = await S(page);
  const bg = await page.evaluate(() => document.getElementById('hmBg').src.slice(0, 30));
  check('without WebGL the canvas stays hidden', !s.shown && !s.ready, s);
  check('and the backdrop is still the painting, robot and all', /^data:image\/webp/.test(bg), bg);
  check('no errors', errors.length === 0, errors.join(' | '));
  await context.close();
}

console.log(`\n${pass} passed, ${fail} failed`);
await browser.close();
process.exit(fail ? 1 : 0);
