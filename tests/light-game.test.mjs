// Headless checks for the lighter game (js/core/blackbox.js, LFLight): a phone that keeps ending the page (testers, 2026-12-23) gets the flat arena and nothing
// made ready ahead, for a day, instead of the same heavy game again and again. Also: a battle's sounds go once you are back in the menus and are there again
// for the next one, and five taps in the corner turn on the developer tools for the game's maker only. Chrome's headless shell, no windows.
// Usage: node tests/light-game.test.mjs [folder for pictures]     PLAYWRIGHT_CORE, CHROME_SHELL: as in the other tests.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), URL_ = pathToFileURL(path.join(ROOT, 'index.html')).href, SHOTS = process.argv[2] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail === '' ? '' : '  — ' + JSON.stringify(detail)}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--allow-file-access-from-files', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--mute-audio', '--autoplay-policy=no-user-gesture-required'] });
const ANDROID = 'Mozilla/5.0 (Linux; Android 16; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/140.0.0.0 Mobile Safari/537.36';

// ---------- 1. when it comes on: the black box by itself, with the runs before this one made up ----------
const box = fs.readFileSync(path.join(ROOT, 'js/core/blackbox.js'), 'utf8');
{
  const page = await browser.newPage(); await page.goto('data:text/html,<body></body>');
  const start = (runs, o = {}) => page.evaluate(({ box, runs, o }) => {   // runs: newest first: {how, front, began and seen: s before now}
    const now = Date.now(), ls = {}, ss = {}, store = m => ({ getItem: k => k in m ? m[k] : null, setItem: (k, v) => { m[k] = String(v); } });
    const [last, ...rest] = runs.map((r, i) => ({ id: 'r' + i, t0: now - r.began * 1000, t: now - r.seen * 1000, front: r.front !== false, how: r.how, n: 0, gone: 0, err: 0, said: [] }));
    ls['lf.box'] = JSON.stringify(rest); if (last) { const how = last.how; delete last.how; if (how === 'again') last.end = 1; if (how === 'killed') ss['lf.box.run'] = JSON.stringify(last.id); ls['lf.box.now'] = JSON.stringify(last); }
    if (o.until != null) ls['lf.light'] = JSON.stringify(now + o.until * 1000);
    const win = { addEventListener() {} }; new Function('window', 'localStorage', 'sessionStorage', 'navigator', 'addEventListener', 'setInterval', 'LFLight', box.replace('window.LFLight = {on: false, fresh: false};', '')).call(null, Object.assign(win, { LFLight: o.L = { on: false, fresh: false } }), store(ls), store(ss), { userAgent: o.ua || 'iPhone' }, () => {}, () => 0, o.L);
    return { on: o.L.on, fresh: o.L.fresh, kept: !!ls['lf.light'], how: win.LFBox.list()[0] && win.LFBox.list()[0].how };
  }, { box, runs, o });
  const K = (began, seen, more) => ({ how: 'killed', began, seen, ...more });
  let r = await start([K(60, 5)]); check('ended once: the whole game', !r.on && r.how === 'killed', r);
  r = await start([K(60, 5), K(300, 62)]); check('ended twice in a row: the lighter one, and it is kept', r.on && r.fresh && r.kept, r);
  r = await start([K(60, 5), { how: 'again', began: 300, seen: 62 }]); check('ended, and before that started again by itself: the whole game', !r.on, r);
  r = await start([K(60, 5, { front: false }), K(300, 62)]); check('ended while it was put away: the whole game', !r.on, r);
  r = await start([K(4000, 5), K(9000, 4002)]); check('ended an hour after the last time: the whole game', !r.on, r);
  r = await start([], { until: 3600 }); check('the lighter game stays on for its day, and isn\'t announced again', r.on && !r.fresh, r);
  r = await start([], { until: -5 }); check('...and is over after it', !r.on, r);
  const C = (began, seen) => ({ how: 'closed', began, seen });
  r = await start([C(60, 4), C(300, 65)], { ua: ANDROID }); check('Android, which only says closed: twice, and back within seconds', r.on, r);
  r = await start([C(600, 300), C(1200, 700)], { ua: ANDROID }); check('...closed by hand and opened later: the whole game', !r.on, r);
  r = await start([C(60, 4), C(300, 65)]); check('...and on an iPhone closed is closed', !r.on, r);
  await page.close();
}

// ---------- 2. the lighter game plays ----------
async function open(o = {}) {
  const page = await (await browser.newContext({ viewport: { width: 393, height: 852 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true })).newPage(), errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(light => { localStorage.setItem('lf.online.url', 'off'); Object.defineProperty(Navigator.prototype, 'webdriver', { get: () => false }); sessionStorage.setItem('lf.intro', '1'); if (light) localStorage.setItem('lf.light', JSON.stringify(Date.now() + 3600000)); }, !!o.light);
  await page.goto(URL_ + '?frame=0'); await page.waitForFunction(() => window.LF && LF.G && window.LFUI && !document.getElementById('boot'), null, { timeout: 60000 });
  await page.evaluate(() => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); const p = LFProgress.pro; p.rp = 150; LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove()); });
  return { page, errors };
}
const fight = async page => { await page.waitForFunction(() => LF.scr === 'home' && !LFUI.busy()); await page.evaluate(() => document.querySelector('.hbattle').click()); return page.waitForFunction(() => LF.scr === 'arena' && LF.G.phase === 'play' && LF.G.t > 1, null, { timeout: 50000 }).then(() => true, () => false); };
const home = async page => { await page.evaluate(() => LF.prog.hurt('b', 99999)); for (let i = 0; i < 90; i++) { if (await page.evaluate(() => { const b = document.querySelector('#res [data-act="home"]'); if (b) b.click(); return LF.scr === 'home' && !document.querySelector('#res,#cine'); })) return true; await sleep(500); } return false; };
const gl = page => page.evaluate(() => document.querySelectorAll('#cv3').length + (LFUI.tube.ready ? 1 : 0) + (LFUI.stationGL.ready ? 1 : 0));

async function light() {
  const { page, errors } = await open({ light: true });
  check('the lighter game: no 3D arena, no FIGHT tube', await page.evaluate(() => LFLight.on) && await gl(page) === 0);
  check('a ranked match starts', await fight(page));
  const n = await page.evaluate(() => { const K = Object.keys(LF.ob.own); let ok = 0; for (const [i, k] of K.entries()) try { (LF[k] || LF.shoot)('p', 60 + i * 11, LF.H * .8); ok++; } catch (e) {} return ok; }); await sleep(1500);
  check('constructs stand on the flat arena', n > 5, n); if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'light-match.png') });
  check('and it ends, back Home', await home(page)); check('still no 3D arena', await gl(page) === 0);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'light-home.png') });
  await page.evaluate(() => { const k = LFProgress.grantCase('small', 'test'); LFUI.openCase(k.id || k.case.id); }); await sleep(2500); check('a case opens', await page.evaluate(() => LFUI.H.kitOn()));
  check('no errors', !errors.length, errors.slice(0, 3)); await page.close();
}

// ---------- 3. a battle's sounds ----------
async function sounds() {
  const { page, errors } = await open(); const mb = () => page.evaluate(() => { const { SMP } = LF.moments(); let n = 0, m = 0; for (const S of Object.values(SMP)) if (S.buf) { n++; m += S.buf.length * S.buf.numberOfChannels * 4 / 1048576; } return [n, Math.round(m)]; });
  await page.touchscreen.tap(200, 300); const ok = await fight(page); await sleep(2000); const a = await mb(); check('in a battle its sounds are ready', ok && a[1] > 40, a);
  await home(page); await sleep(11000); const b = await mb(); check('back in the menus a while: they are gone', b[1] < 15, b);
  await fight(page); await sleep(500); const c = await mb(); check('and are all there again for the next battle', c[1] >= a[1] - 6, c);
  check('no errors', !errors.length, errors.slice(0, 3)); await page.close();
}
await Promise.all([light(), sounds()]);
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
