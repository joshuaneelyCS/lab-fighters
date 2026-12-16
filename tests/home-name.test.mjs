// Headless checks for your name and level over your robot on Home (js/ui/hub.js: .hub-id, fit()): centred on its platform, the same
// level as the badge in the bar, and clear of everything round it whatever the name and the phone. Chrome's headless shell, no windows.
// Usage: node tests/home-name.test.mjs [screenshotDir]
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

async function open(width, height, inset = 0, opts = {}) {            // inset: the phone's own bar or notch, at the top
  const context = await browser.newContext({ viewport: { width, height }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  const page = await context.newPage(), errors = [], cdp = await context.newCDPSession(page), bottom = inset > 30 ? 34 : 0;
  await cdp.send('Emulation.setSafeAreaInsetsOverride', { insets: { top: inset, topMax: inset, bottom, bottomMax: bottom } });
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(URL_);
  await page.waitForFunction(() => window.LF && window.LF.G && typeof HOMEBOT !== 'undefined');
  if (opts.training) return { context, page, errors };
  await page.evaluate(() => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove()); });
  await page.waitForFunction(() => { const s = LFUI.pass.state(); return s.ready && s.shown && !s.away && Math.abs(s.slide) < 0.03; }, null, { timeout: 15000 });
  await page.waitForFunction(() => document.querySelector('#labAst.open') && !document.getElementById('labAst').hidden, null, { timeout: 15000 });
  await page.evaluate(() => LFUI.station.ready(false)); await sleep(1500);   // (the spray-can arm is in, and the hologram has opened to its full size)
  return { context, page, errors };
}
const rename = (page, n) => page.evaluate(n => { LFUI.H.setName(n); LFUI.refresh(); }, n);
// where the two lines are, how they sit over the platform, and what they touch (px of overlap)
const look = page => page.evaluate(() => {
  const R = e => { const r = e.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom }; };
  const id = document.querySelector('.hub-id'), [b, s] = id.children, g = HOMEBOT.geo(), name = R(b), lv = R(s), fs = parseFloat(getComputedStyle(b).fontSize);
    const mid = document.getElementById('pgHome').getBoundingClientRect().left + g.ox + g.feet[0] * g.s, over = [];
  document.getElementById('botGift').hidden = false;
  for (const q of ['#resbar .hub-res', '#stArm', '.la-plane', '.la-tap', '#passHand button', '#botTap', '#botGift']) for (const [n, a] of [['name', name], ['level', lv]]) {
    const o = R(document.querySelector(q)), x = Math.min(a.r, o.r) - Math.max(a.l, o.l), y = Math.min(a.b, o.b) - Math.max(a.t, o.t); if (x > 0 && y > 0) over.push([n, q, +Math.min(x, y).toFixed(1)]);
  }
  return { shown: getComputedStyle(id).visibility === 'visible', text: b.textContent, level: s.textContent, size: fs, lvSize: parseFloat(getComputedStyle(s).fontSize), offName: (name.l + name.r) / 2 - mid, offLevel: (lv.l + lv.r) / 2 - mid, left: name.l, right: name.r, wide: innerWidth, cut: b.scrollWidth > b.clientWidth + 1, space: (() => { const t = s.querySelector('em').firstChild, r = document.createRange(); r.setStart(t, 5); r.setEnd(t, 6); return r.getBoundingClientRect().width; })(), over };
});
// the Bad Pass's arm sways: how many of its pixels ever come behind the two lines in a minute of it
const arm = page => page.evaluate(() => {
  const P = LFUI.pass, c = document.querySelector('#passHand canvas'), k = c.width / c.clientWidth, o = document.createElement('canvas'), x = o.getContext('2d', { willReadFrequently: true }), at = c.getBoundingClientRect(); o.width = c.width; o.height = c.height; let n = 0;
  const boxes = [...document.querySelector('.hub-id').children].map(e => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.width, r.height * 0.87]; })                   // (its letters and their drips: the line is a little taller)
    .map(([l, t, w, h]) => [(l - at.left) * k, (t - at.top) * k, w * k, h * k].map(Math.round)).filter(b => b[1] + b[3] > 0);
  P.pause(); for (let i = 0; i < 3000; i++) { P.step(1 / 50); if (i % 15) continue; x.clearRect(0, 0, o.width, o.height); x.drawImage(c, 0, 0); for (const b of boxes) { const d = x.getImageData(...b).data; for (let j = 3; j < d.length; j += 4) if (d[j] > 40) n++; } } P.resume();
  return n;
});

// ---- 1. what it says ----
{
  const { context, page, errors } = await open(393, 852, 59);
  await rename(page, ''); check('with no name yet it says Researcher, as your profile does', (await look(page)).text === 'Researcher');
  await rename(page, 'Nova'); const a = await look(page);
  check('your name, and your level under it', a.text === 'Nova' && a.level === 'Level 1', a);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'home-nova.png') });
  const same = () => page.evaluate(() => [document.querySelector('.hub-id [data-lv]').textContent, document.querySelector('#resbar [data-lv]').textContent, String(LFProgress.level().level)]);
  await page.evaluate(() => { const was = LFProgress.level().level, r = LFProgress.dev.addXp(260); LFUI.level.gained(r.xp, was); });
  const up = await same(); check('a new level shows at once, the same as the badge in the bar', up[0] === '5' && up[1] === '5' && up[2] === '5', up);
  await page.evaluate(() => { LFProgress.dev.addRp(400); LFUI.refresh(); }); const rp = await same(); check('Research Points leave your level alone', rp[0] === '5' && rp[1] === '5', rp);
  await page.evaluate(() => { document.querySelectorAll('.ov,.sheet').forEach(e => e.remove()); LFUI.H.setName('<b>&"Zed'); LFUI.refresh(); });
  check('a name is only ever text', await page.evaluate(() => document.querySelector('.hub-id b').textContent === '<b>&"Zed' && !document.querySelector('.hub-id b b')));
  check('it takes no touches', await page.evaluate(() => { const r = document.querySelector('.hub-id b').getBoundingClientRect(), e = document.elementFromPoint((r.left + r.right) / 2, (r.top + r.bottom) / 2); return !e.closest('.hub-id'); }));
  // renamed in the profile, as a player would
  await page.evaluate(() => LFUI.profile.open()); await sleep(500);
  await page.evaluate(() => { const i = document.getElementById('pfName'); i.value = 'Quark Queen'; i.dispatchEvent(new Event('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true })); i.blur(); }); await sleep(200);
  check('renamed in your profile, Home follows', (await look(page)).text === 'Quark Queen', (await look(page)).text);
  check('no errors', !errors.length, errors.slice(0, 3));
  await context.close();
}
// ---- a notice, and FIGHT ----
{
  const { context, page, errors } = await open(393, 852, 59);
  await page.evaluate(() => { LFProgress.pro.notice = 'Your last ranked match against Nova was left unfinished, so it counted as a defeat.'; LFUI.hub.render(); }); await sleep(100);
  check('a notice on Home has the space first', await page.evaluate(() => !!document.getElementById('hubNotice') && !document.querySelector('.hub-id')));
  await page.evaluate(() => document.getElementById('hubNotice').click()); await sleep(1200); const rd = await look(page); check('read and tapped away: it is back', rd.shown && rd.text === 'Researcher' && !rd.over.length, rd);
  await page.evaluate(() => LFUI.tube.prepare()); await sleep(400);
  await page.evaluate(() => { LFMatchmaking.find = () => ({ promise: new Promise(() => {}), cancel() {} }); document.querySelector('.hbattle').click(); }); await sleep(1200);
  const gone = await page.evaluate(() => { let o = 1; for (let e = document.querySelector('.hub-id'); e; e = e.parentElement) o *= +getComputedStyle(e).opacity; return o; });
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'fight.png') });
  check('FIGHT: it leaves with the rest of Home', gone < 0.02, gone);
  await page.evaluate(() => document.querySelector('#mm [data-act="cancel"]').click()); await sleep(1500);
  const back = await page.evaluate(() => { let o = 1; for (let e = document.querySelector('.hub-id'); e; e = e.parentElement) o *= +getComputedStyle(e).opacity; return o; }); check('cancelled: it is back', back > 0.98, back);
  check('no errors', !errors.length, errors.slice(0, 3));
  await context.close();
}
// ---- 2. every phone, every length of name ----
const NAMES = ['Kai', 'Researcher', 'Professor Quarks', 'MaximumMolecules', 'WWWWWWWWWWWWWWWW', '化学反応化学反応化学反応化学反応'];
for (const [w, h, inset] of [[320, 568, 0], [360, 640, 0], [360, 780, 32], [375, 667, 20], [375, 812, 50], [390, 844, 0], [390, 844, 47], [393, 852, 59], [402, 874, 62], [420, 912, 68], [440, 956, 62],
  [390, 664, 0], [402, 678, 0], [375, 610, 0]]) {                     // (the last three: the website, between a browser's bars)
  const { context, page, errors } = await open(w, h, inset), at = `${w}x${h}${inset ? ' (' + inset + ' px notch)' : ''}`, bad = [], sizes = []; let sway = 0;
  for (const n of NAMES) {
    await rename(page, n); const s = await look(page); sizes.push(+s.size.toFixed(1));
    if (s.text !== n || !s.shown || s.space < 2 || s.cut || s.over.length || Math.abs(s.offName) > 1 || Math.abs(s.offLevel) > 1 || s.left < 0 || s.right > s.wide) bad.push(s);
    if (s.size > 13 && s.lvSize >= s.size) bad.push({ n, level: s.lvSize, name: s.size });
    if (n === 'Kai' || n === 'MaximumMolecules') { sway += await arm(page); if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `home-${w}x${h}-${inset}-${n}.png`) }); }
  }
  check(`${at}: whole, over the middle of the platform, touching nothing`, !bad.length && !errors.length, bad.length ? bad.slice(0, 2) : 'name ' + sizes.join(', ') + ' px');
  check(`${at}: the Bad Pass's arm never sways behind it`, sway === 0, sway + ' px');
  await context.close();
}
// ---- a window too squat for it (Safari on an iPhone SE): it makes way rather than lie under the Lab Assistant; and is back with the room ----
{
  const { context, page, errors } = await open(375, 547); const a = await look(page); if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'home-squat.png') });
  await page.setViewportSize({ width: 375, height: 667 }); await sleep(300); const b = await look(page);
  check('no room for it: it makes way, and is back when there is', !a.shown && b.shown && !b.over.length && !errors.length, { a: a.shown, b: b.shown, over: b.over });
  await context.close();
}
// ---- 3. while you are still training, Home is the Chamber's ----
{
  const { context, page } = await open(390, 844, 47, { training: true });
  await page.evaluate(() => { const o = LF.ob; o.step = 'match'; o.won = 0; o.opened = 0; o.chest = 0; o.old = false; LF.awardChest(1); LF.goHome(); }); await sleep(600);
  check('in training it is not there yet', await page.evaluate(() => { const e = document.querySelector('.hub-id'); return !e || !e.getClientRects().length; }));
  await context.close();
}
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
