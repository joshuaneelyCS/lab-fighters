// Headless check for coming back to the game after leaving a ranked match halfway: Home is whole, as on any other day. The Bad Pass's hand, the
// rank flask, your name and the Lab Assistant's hologram are all there at once, with no message in their place. (The match still counts as a
// defeat: tests/progression.test.mjs. Back within LF_CONFIG.resume.within, the game goes straight back into the match instead: tests/resume.test.mjs;
// here the game stays closed longer than that.) Chrome's headless shell, no windows. Usage: node tests/home-after-leaving.test.mjs [screenshotDir]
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
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--allow-file-access-from-files', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const context = await browser.newContext({ viewport: { width: 402, height: 874 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
const errors = [];
async function visit() {                                          // open the game, as a tap on its icon does
  const page = await context.newPage();
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(URL_); await page.waitForFunction(() => window.LF && window.LF.G && window.LFProgress && LFProgress.pro && typeof HOMEBOT !== 'undefined');
  return page;
}
const things = page => page.evaluate(() => { const U = LFUI, f = U.ranktube.state(), h = U.pass.state(); return { hand: h.shown && !h.away, flask: f.shown && !f.gone, name: !!(n => n && n.getBoundingClientRect().width)(document.querySelector('#homeName .nm-n')), hologram: U.assistant.state().out, message: !!document.getElementById('hubNotice') }; });
const whole = t => t.hand && t.flask && t.name && t.hologram;
async function settled(page, ms = 12000) { const end = Date.now() + ms; let t; do { t = await things(page); if (whole(t)) return t; await page.waitForTimeout(200); } while (Date.now() < end); return t; }
async function fight(page) {                                      // FIGHT, and into the arena
  await page.waitForFunction(() => LF.scr === 'home' && !document.querySelector('.ov,.sh') && !LFUI.match.busy);
  await page.evaluate(() => document.querySelector('.hbattle').click());
  await page.waitForSelector('#vs', { timeout: 20000 });
  await page.waitForFunction(() => LF.scr === 'arena' && LF.prog.RK, null, { timeout: 20000 });
}

// a player past training, at home
let page = await visit();
await page.evaluate(() => LF.prog.HOST.dev.skipTutorial()); await page.waitForSelector('#tdone [data-act="go"]');
await page.evaluate(() => document.querySelector('#tdone [data-act="go"]').click()); await page.waitForFunction(() => !document.getElementById('tdone') && LF.scr === 'home');
let t = await settled(page); check('Home, before: the hand, the flask, your name and the hologram are there', whole(t), t);
if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'before.png') });

// a match is started, and the game closed straight away; then it is opened again, long after (the match it kept as it went is an hour old)
await fight(page);
const was = await page.evaluate(() => ({ live: !!LFProgress.pro.live, losses: LFProgress.pro.stats.losses }));
await page.evaluate(() => { const old = () => { try { const r = JSON.parse(localStorage.getItem('lf.resume')); if (r.t > Date.now() - 6e5) { r.t -= 36e5; r.until -= 36e5; localStorage.setItem('lf.resume', JSON.stringify(r)); } } catch (e) {} }; addEventListener('pagehide', old); document.addEventListener('visibilitychange', old); });
await page.close({ runBeforeUnload: true });
page = await visit();
t = await settled(page);
if (SHOTS) { await page.waitForTimeout(2000); await page.screenshot({ path: path.join(SHOTS, 'after.png') }); }   // (once the hologram has unfolded)
check('a match left halfway, then back: all of Home is there', was.live && whole(t), t);
check('and no message', !t.message && !/unfinished/.test(await page.evaluate(() => document.getElementById('pgHome').innerText)));
check('the match still counts, once', await page.evaluate(n => LFProgress.pro.stats.losses === n + 1 && !LFProgress.pro.live, was.losses));

// a save from before the message was taken out, with one still waiting in it
await page.evaluate(() => { const k = Object.keys(localStorage).find(k => { try { return /"settled"/.test(localStorage[k]); } catch (e) { return false; } }); const put = o => { for (const v of Object.values(o)) if (v && typeof v === 'object') { if (Array.isArray(v.settled)) v.notice = 'Your last ranked match was left unfinished.'; else put(v); } if (Array.isArray(o.settled)) o.notice = 'Your last ranked match was left unfinished.'; }; const s = JSON.parse(localStorage[k]); put(s); window.__old = [k, JSON.stringify(s)]; });
const old = await page.evaluate(() => window.__old); await page.close();
await context.addInitScript(([k, v]) => { if (!sessionStorage.old) { sessionStorage.old = 1; localStorage[k] = v; } }, old);
page = await visit(); t = await settled(page);
check('an older save with the message still in it: Home is whole too', whole(t) && !t.message && /notice/.test(old[1]), t);

check('no page errors', errors.length === 0, errors.join(' | '));
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
