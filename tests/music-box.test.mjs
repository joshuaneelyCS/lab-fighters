// Headless checks for the menu music played by the iPhone itself (ios/App/App/MusicPlugin.swift): what the game asks of it, and that the page
// plays the music when the phone can't. The phone's side is a stand-in that writes down each call. Chrome's headless shell, no windows.
// Usage: node tests/music-box.test.mjs   (PLAYWRIGHT_CORE, CHROME_SHELL: as in tests/music.test.mjs)
import { createRequire } from 'module'; import { fileURLToPath, pathToFileURL } from 'url'; import fs from 'fs'; import path from 'path'; import os from 'os';
const require = createRequire(import.meta.url), ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
let fail = 0; const check = (n, ok, d = '') => { if (!ok) fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${n}${d ? '  — ' + d : ''}`); }, sleep = ms => new Promise(r => setTimeout(r, ms));
const swift = fs.readFileSync(path.join(ROOT, 'ios/App/App/MusicPlugin.swift'), 'utf8'), proj = fs.readFileSync(path.join(ROOT, 'ios/App/App.xcodeproj/project.pbxproj'), 'utf8');
check('the app has the player: in the project, registered, with every call the game makes', (proj.match(/MusicPlugin\.swift/g) || []).length >= 4 && /MusicPlugin\(\)/.test(fs.readFileSync(path.join(ROOT, 'ios/App/App/CapacitorView.swift'), 'utf8')) && ['load', 'play', 'stop', 'level'].every(n => swift.includes(`name: "${n}"`)));
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
async function open(mode) {
  const c = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }); await c.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const page = await c.newPage(), errors = []; page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(mode => {
    localStorage.setItem('lf.online.url', 'off');
    localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: false, name: '', sv: 2, ob: { v: 8, step: 'done', got: true, won: 5, opened: 5, mats: {}, lvl: { spear: 1, wall: 1 }, own: { spear: 1, wall: 1 }, bp: {} }, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 500, claimed: { lab1: 1 } } }));
    const L = window.__box = []; let kept = false; window.__mode = mode;
    const f = n => o => { L.push({ n, ...o, data: o && o.data && o.data.length }); if (window.__mode === 'broken' && n === 'play') return Promise.reject(new Error('no')); if (n === 'load') { if (o.data) kept = true; return Promise.resolve({ ready: kept, seconds: 80 }); } return Promise.resolve(); };
    window.LF_MUSICBOX = { load: f('load'), play: f('play'), stop: f('stop'), level: f('level') };
  }, mode);
  await page.goto(pathToFileURL(path.join(ROOT, 'index.html')).href); await page.waitForFunction(() => window.LF && LF.G && LF.scr === 'home', null, { timeout: 30000 }); await sleep(300); await page.touchscreen.tap(195, 330);
  return { c, page, errors, calls: () => page.evaluate(() => __box), until: async (fn, ms = 8000) => { try { await page.waitForFunction(fn, null, { timeout: ms }); return true; } catch (e) { return false; } } };
}
{ const t = await open('ok'), last = async n => (await t.calls()).filter(c => c.n === n).pop();
  check('it starts on the phone', await t.until(() => __box.some(c => c.n === 'play')));
  let L = await t.calls(); const p = await last('play'), per = 42 * 240 / 132;
  check('the track is handed over once: asked for first, then sent', L.filter(c => c.n === 'load').length === 2 && !L[L.findIndex(c => c.n === 'load')].data && L.filter(c => c.data > 1e6).length === 1);
  check('as loud as in the page, on the beat, from somewhere inside it', Math.abs(p.volume - 0.225) < 1e-6 && Math.abs(p.period - per) < 1e-6 && p.from >= 0 && p.from <= per - 8 && p.level === 1, JSON.stringify(p));
  check('the page neither plays nor unpacks it', await t.page.evaluate(() => LF.music.srcs.length === 0 && LF.music.bus.box === true && LF.music.buf.box === true));
  await t.page.evaluate(() => LFUI.H.showScr ? LFUI.H.showScr('build') : document.querySelector('.nv[data-go="build"]').click()); await sleep(600);
  check('opening the Lab leaves it alone', (await t.calls()).filter(c => c.n === 'play' || c.n === 'stop').length === 1);
  await t.page.evaluate(() => dispatchEvent(new CustomEvent('lf-active', { detail: false }))); check('leaving the app, it goes quiet with the rest', (await last('level')).to === 0);
  await t.page.evaluate(() => dispatchEvent(new CustomEvent('lf-active', { detail: true }))); check('…and back', (await last('level')).to === 1);
  await t.page.evaluate(() => LF.prog.practice()); await t.until(() => __box.some(c => c.n === 'stop')); check('into a battle it fades out', (await last('stop')).fade === 1.2);
  await t.page.evaluate(() => LF.goHome()); check('home again: from a new place, without sending the track again', await t.until(() => __box.filter(c => c.n === 'play').length === 2) && (await t.calls()).filter(c => c.data).length === 1 && (await last('play')).from !== p.from);
  await t.page.evaluate(() => dispatchEvent(new CustomEvent('lf-music-stopped'))); check('stopped from outside (a call): it starts again', await t.until(() => __box.filter(c => c.n === 'play').length === 3));
  check('no errors', !t.errors.length, t.errors.join(' | ')); await t.c.close(); }
{ const t = await open('broken'); check('a phone that can\'t play it: three goes, then the page does', await t.until(() => LF.music.bus && !LF.music.bus.box && LF.music.srcs.length > 0, 15000) && (await t.calls()).filter(c => c.n === 'play').length === 3); await t.c.close(); }
await browser.close(); console.log(fail ? `${fail} failed` : 'all passed'); process.exit(fail ? 1 : 0);
