// Add-me links that open the app (server/src/index.js, "Add-me links"; js/ui/social.js; js/app/native.js): the server says
// which of its addresses are the app's (Apple's file, and Android's) and shows a page for /add/CODE to whoever hasn't the app (on a phone, Open the
// app or Play in browser; anywhere else, straight to the website, which adds the friend); Share hands out that link; and a link that
// opens the app (LF_LINKS, as js/app/native.js leaves it), even one that started it, adds the friend. Against a local server:
//   npm run server:dev, then node tests/friend-link.test.mjs [ws url]   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests)
import { createRequire } from 'module';
import { pathToFileURL, fileURLToPath } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';
import { needServer } from './need-server.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const here = path.dirname(fileURLToPath(import.meta.url));
const URL_ = pathToFileURL(path.join(here, '..', 'index.html')).href;
const WS = process.argv[2] || 'ws://127.0.0.1:8799/ws';
await needServer(WS);
const HTTP = WS.replace(/^ws/, 'http').replace(/\/ws(\?.*)?$/, '');
const SITE = 'https://joshuaneelycs.github.io/lab-fighters/';
const run = Math.random().toString(36).slice(2, 8);
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const allErrors = [];
const IPHONE = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1';
const ANDROID = 'Mozilla/5.0 (Linux; Android 16; Pixel 9) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Mobile Safari/537.36';

async function phone(name, links) {   // links: what the app was opened with (js/app/native.js puts them in LF_LINKS before the game starts)
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  await context.addInitScript(([u, l]) => { if (location.protocol !== 'file:') return; localStorage.setItem('lf.online.url', u); if (l) window.LF_LINKS = l.slice(); }, [`${WS}?net=${run}-${name}`, links || null]);
  const page = await context.newPage();
  page.on('pageerror', e => allErrors.push(name + ': ' + e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_CONNECTION_REFUSED|ERR_FAILED|net::|WebSocket|status of 409/.test(m.text())) allErrors.push(name + ': ' + m.text()); });
  await page.goto(URL_);
  await page.waitForFunction(() => window.LF && window.LF.G && window.LFProgress && LFProgress.pro);
  await page.evaluate(() => LF.prog.HOST.dev.skipTutorial());
  await page.waitForSelector('#tdone [data-act="go"]'); await page.click('#tdone [data-act="go"]');
  await page.waitForFunction(() => !document.getElementById('tdone') && LF.scr === 'home');
  await page.waitForFunction(() => LFOnline.social.code, null, { timeout: 8000 });
  return { page, context, name };
}
const until = (P, f, ms = 6000, a) => P.page.waitForFunction(f, a, { timeout: ms }).then(() => true, () => false);
const friends = P => P.page.evaluate(() => LFFriends.codes());
const toast = P => P.page.evaluate(() => document.getElementById('toast').textContent);

try {
  // ---- 1. the server: Apple's file, and the page ----
  const aasa = await fetch(HTTP + '/.well-known/apple-app-site-association');
  const j = await aasa.json().catch(() => null), d = j && j.applinks && j.applinks.details && j.applinks.details[0];
  check('Apple\'s file says /add/ links are the app\'s (JSON, no redirect)', aasa.status === 200 && /application\/json/.test(aasa.headers.get('content-type')) && d && d.appIDs[0] === 'CAM8XG27L4.com.joshuaneely.labfighters' && d.components[0]['/'] === '/add/*', j);
  const pg = await (await fetch(HTTP + '/add/abcd-2345')).text();
  check('/add/CODE is a page with the code, Open the app (badchemistry://) and Play in browser (?friend=)', /ABCD-2345/.test(pg) && pg.includes('href="badchemistry://add/ABCD2345"') && pg.includes(`href="${SITE}?friend=ABCD2345"`) && /Open the app/.test(pg) && /Play in browser/.test(pg));
  const bad = await (await fetch(HTTP + '/add/ABCD-2O45')).text();
  check('a code that can\'t be one gets no page', !/Open the app/.test(bad));
  const dal = await fetch(HTTP + '/.well-known/assetlinks.json'), dj = await dal.json().catch(() => null), app = JSON.parse(fs.readFileSync(path.join(here, '../tools/app/app.json'), 'utf8'));
  check('Android\'s file says they are the Android app\'s, signed by the owner', dal.status === 200 && dj && dj[0].target.package_name === app.appId && dj[0].target.sha256_cert_fingerprints[0].replace(/:/g, '').toLowerCase() === app.androidCert, dj);
  for (const [who, ua, stays] of [['an iPhone', IPHONE, true], ['an Android phone', ANDROID, true], ['a computer', undefined, false]]) {
    const ctx = await browser.newContext(ua ? { userAgent: ua } : {});
    await ctx.route(SITE + '**', r => r.fulfill({ status: 200, contentType: 'text/html', body: '<p>the website</p>' }));
    const p = await ctx.newPage(); await p.goto(HTTP + '/add/ABCD2345'); await sleep(500);
    const u = p.url();
    check(`on ${who} the page ${stays ? 'stays, for Open the app' : 'goes straight to the website, with the code'}`, stays ? /\/add\/ABCD2345$/.test(u) : u === SITE + '?friend=ABCD2345', u);
    await ctx.close();
  }

  // ---- 2. Share hands out the server's link ----
  const A = await phone('Amy');
  const ca = await A.page.evaluate(() => LFOnline.social.code);
  await A.page.evaluate(() => { window.__shared = null; navigator.share = o => { window.__shared = o; return Promise.resolve(); }; });
  await A.page.evaluate(() => LF.prog.HOST.page('social')); await sleep(300);
  await A.page.evaluate(() => document.querySelector('#socS [data-act="code"]').click());
  const sh = await A.page.evaluate(() => window.__shared);
  check('Share sends the server\'s /add/ link and the code', sh && sh.url === `${HTTP}/add/${ca}` && sh.text.includes(ca.slice(0, 4) + '-' + ca.slice(4)), sh);

  // ---- 3. a link that opens the app adds the friend ----
  const B = await phone('Ben');
  const cb = await B.page.evaluate(() => LFOnline.social.code);
  await B.page.evaluate(u => { window.LF_LINKS.push(u); dispatchEvent(new CustomEvent('lf-link')); }, `https://lab-fighters.lab-fighters.workers.dev/add/${ca.slice(0, 4)}-${ca.slice(4)}`);
  check('the app opened by Amy\'s link: she is Ben\'s friend', await until(B, c => LFFriends.codes().includes(c), 4000, ca) && /Friend added/.test(await toast(B)), await friends(B));
  await B.page.evaluate(u => { window.LF_LINKS.push(u); dispatchEvent(new CustomEvent('lf-link')); }, `badchemistry://add/${ca}`);
  check('the same link again: already friends, nothing doubled', await until(B, () => /Already friends/.test(document.getElementById('toast').textContent), 3000) && (await friends(B)).filter(c => c === ca).length === 1);
  await B.page.evaluate(u => { window.LF_LINKS.push(u); dispatchEvent(new CustomEvent('lf-link')); }, `badchemistry://add/${cb}`);
  check('your own link: says so, adds nobody', await until(B, () => /your code/.test(document.getElementById('toast').textContent), 3000) && !(await friends(B)).includes(cb));
  check('...and Amy gets Ben back once they\'re both online', await until(A, c => LFFriends.codes().includes(c), 8000, cb), await friends(A));

  // ---- 4. a link that started the app ----
  const C = await phone('Cal', [`https://lab-fighters.lab-fighters.workers.dev/add/${cb}`]);
  check('the app started by Ben\'s link: he is Cal\'s friend once it is up', await until(C, c => LFFriends.codes().includes(c), 8000, cb), await friends(C));

  check('no errors', !allErrors.length, allErrors.slice(0, 5));
  for (const P of [A, B, C]) await P.context.close();
} catch (err) { fail++; console.log('FAIL ', err && err.stack || err); }
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
