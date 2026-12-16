// Headless checks for your rank on Home (js/ui/rank.js, .hub-rank): the owner's neon frame under the Bad Pass, beside your robot's
// face, with your Research Points in it, on every phone, clear of the hand as it sways and of the head as it looks round.
// Chrome's headless shell, no windows. Usage: node tests/home-rank.test.mjs [screenshotDir]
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
const setRp = (page, n) => page.evaluate(n => { const p = LFProgress.pro; p.rp = n; p.labMax = LFLabs.of(n).n; LFUI.refresh(); }, n);
const look = page => page.evaluate(() => {
  const R = e => { const r = e.getBoundingClientRect(); return { l: r.left, t: r.top, r: r.right, b: r.bottom }; };
  const e = document.querySelector('.hub-rank'), f = R(e), n = R(e.querySelector('g')), g = HOMEBOT.geo(), pass = R(document.querySelector('#passHand button')), over = [];
  for (const q of ['#resbar .hub-res', '.hub-id', '#stArm', '.la-plane', '.la-tap', '#passHand button', '#botTap', '.hbattle']) { const o = R(document.querySelector(q)), x = Math.min(f.r, o.r) - Math.max(f.l, o.l), y = Math.min(f.b, o.b) - Math.max(f.t, o.t); if (x > 0 && y > 0 && !(q === '#botTap' && x < 12 * g.s)) over.push([q, +x.toFixed(1), +y.toFixed(1)]); }   // (the robot's button is a box: its corner is beside the head, and touches go through the frame to it)
  return { says: e.getAttribute('aria-label'), digits: e.querySelectorAll('path').length, f, n, w: f.r - f.l, h: f.b - f.t, under: f.t > pass.b && (f.l + f.r) / 2 < pass.r && (f.l + f.r) / 2 > pass.l, face: (f.t + f.b) / 2 > g.oy + 598 * g.s && (f.t + f.b) / 2 < g.oy + 800 * g.s,
    inside: n.l > f.l + (f.r - f.l) * 0.06 && n.r < f.r - (f.r - f.l) * 0.06 && n.t > f.t + 4 && n.b < f.b - 4, off: (n.l + n.r) / 2 - (f.l + f.r) / 2, over };
});
// how many pixels of the hand (a minute of swaying) and of the robot (looking as far round as it can, both ways) ever come into the frame
const touched = page => page.evaluate(() => {
  const r = document.querySelector('.hub-rank').getBoundingClientRect(), o = document.createElement('canvas'), x = o.getContext('2d', { willReadFrequently: true });
  const count = c => { const at = c.getBoundingClientRect(), k = c.width / at.width; o.width = Math.ceil(r.width * k); o.height = Math.ceil(r.height * k); x.drawImage(c, (at.left - r.left) * k, (at.top - r.top) * k); const d = x.getImageData(0, 0, o.width, o.height).data; let n = 0; for (let j = 3; j < d.length; j += 4) if (d[j] > 60) n++; return n; };
  const P = LFUI.pass, hand = document.querySelector('#passHand canvas'), bot = document.getElementById('hmBot'); let h = 0, b = 0, seen = 0;
  P.pause(); for (let i = 0; i < 3000; i++) { P.step(1 / 50); if (i % 15 === 0) h += count(hand); } P.resume();
  for (const aim of [[-1.05, 0, -0.12], [0.55, 0, 0.12], [-1.05, 0.3, 0], [0, 0, 0]]) { HOMEBOT.look(aim, 99); for (let i = 0; i < 180; i++) { HOMEBOT.step(1 / 60, true); if (i % 6 === 0) { HOMEBOT.draw(); b += count(bot); } } }
  HOMEBOT.draw(); const s = document.createElement('canvas'), y = s.getContext('2d'); s.width = bot.width; s.height = bot.height; y.drawImage(bot, 0, 0); for (const v of y.getImageData(0, 0, s.width, s.height).data) if (v > 60) seen++;
  return { hand: h, robot: b, drawn: seen > 1000 };
});

// ---- 1. what it says ----
{
  const { context, page, errors } = await open(393, 852, 59);
  let a = await look(page); check('a new player: 0', a.says === 'Your rank: 0 Research Points' && a.digits === 1, a.says);
  await setRp(page, 1948); a = await look(page); check('the number is your Research Points', a.says === 'Your rank: 1,948 Research Points' && a.digits === 5, a.says);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'rank-1948.png') });
  const won = await page.evaluate(() => { const P = LFProgress, id = P.startMatch({ name: 'Nova', rp: 1940, icon: 'atom' }); P.endMatch(id, 'win'); LFUI.refresh(); return P.pro.rp; });
  a = await look(page); check('a ranked match won: it is the new number', won > 1948 && a.says === `Your rank: ${won.toLocaleString('en-US')} Research Points`, a.says);
  check('the frame has loaded', await page.evaluate(async () => { const i = new Image(); i.src = getComputedStyle(document.querySelector('.hub-rank')).backgroundImage.slice(5, -2); await i.decode(); return i.naturalWidth === 560; }));
  check('every numeral has its shape', await page.evaluate(() => { const d = document.createElement('div'); document.body.append(d); d.innerHTML = LFUI.rank.num(9876543210); const p = [...d.querySelectorAll('path')], ok = p.length === 13 && p.every(e => { const b = e.getBBox(); return b.width > 90 && b.height > 150 && b.y > -5 && b.y + b.height < 445; }); d.remove(); return ok; }));
  check('it takes no touches', await page.evaluate(() => { const r = document.querySelector('.hub-rank').getBoundingClientRect(); return !document.elementFromPoint((r.left + r.right) / 2, (r.top + r.bottom) / 2).closest('.hub-rank'); }));
  // a notice has the space; FIGHT takes it away with the rest of Home
  await page.evaluate(() => { LFProgress.pro.notice = 'Left unfinished.'; LFUI.hub.render(); }); check('a notice on Home has the space first', await page.evaluate(() => !document.querySelector('.hub-rank')));
  await page.evaluate(() => document.getElementById('hubNotice').click()); await sleep(1200); check('and then it is back', await page.evaluate(() => !!document.querySelector('.hub-rank')));
  await page.evaluate(() => LFUI.tube.prepare()); await sleep(400);
  const op = () => page.evaluate(() => { let o = 1; for (let e = document.querySelector('.hub-rank'); e; e = e.parentElement) o *= +getComputedStyle(e).opacity; return o; });
  await page.evaluate(() => { LFMatchmaking.find = () => ({ promise: new Promise(() => {}), cancel() {} }); document.querySelector('.hbattle').click(); }); await sleep(1200);
  const gone = await op(); await page.evaluate(() => document.querySelector('#mm [data-act="cancel"]').click()); await sleep(1500); const back = await op();
  check('FIGHT: it leaves with the rest of Home, and is back if you cancel', gone < 0.02 && back > 0.98, [gone, back]);
  check('no errors', !errors.length, errors.slice(0, 3));
  await context.close();
}
// ---- 2. every phone ----
for (const [w, h, inset] of [[320, 568, 0], [360, 640, 0], [360, 780, 32], [375, 667, 20], [375, 812, 50], [390, 844, 47], [393, 852, 59], [402, 874, 62], [420, 912, 68], [440, 956, 62], [390, 664, 0], [375, 547, 0], [820, 1180, 24]]) {
  const { context, page, errors } = await open(w, h, inset), at = `${w}x${h}`, bad = [];
  for (const n of [0, 85, 1948, 99999]) {
    await setRp(page, n); const s = await look(page);
    if (!s.under || !s.face || !s.inside || Math.abs(s.off) > 2 || s.f.l < 9 || s.w < 100 || s.over.length) bad.push({ n, ...s });
  }
  const t = await touched(page); if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `rank-${at}.png`) });
  check(`${at}: under the Bad Pass, level with the face, the number inside it`, !bad.length && !errors.length, bad[0] || errors[0] || '');
  check(`${at}: neither the hand nor the robot ever touches it`, t.drawn && !t.hand && !t.robot, t);
  await context.close();
}
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
