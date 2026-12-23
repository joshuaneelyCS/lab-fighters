// Headless checks for the install page (install/index.html), the one link testers get: the right steps for the phone it is opened on, the
// links it sends people to, the warning inside Instagram and the like, and that everything fits a small phone.
//   node tests/install-page.test.mjs [folder for pictures]      --live: also ask that its links answer
//   PLAYWRIGHT_CORE: path to a playwright-core package; CHROME_SHELL: path to chrome-headless-shell.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url), args = process.argv.slice(2), LIVE = args.includes('--live'), SHOTS = args.find(a => !a.startsWith('--')) || null;
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), PAGE = pathToFileURL(path.join(ROOT, 'install/index.html')).href;
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools/app/app.json'), 'utf8'));
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail === '' ? '' : '  — ' + JSON.stringify(detail)}`); };
const DROID = 'Mozilla/5.0 (Linux; Android 16; SM-S931U) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Mobile Safari/537.36';
const PHONES = {
  iphone: ['Mozilla/5.0 (iPhone; CPU iPhone OS 18_1 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.1 Mobile/15E148 Safari/604.1', 390, 844],
  small: ['Mozilla/5.0 (iPhone; CPU iPhone OS 16_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/16.0 Mobile/15E148 Safari/604.1', 320, 568],
  android: [DROID, 412, 915], 'android-small': [DROID, 320, 640],
  instagram: [DROID.replace(') Apple', '; wv) Apple') + ' Instagram 400.0.0.0', 412, 915],
  computer: ['Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/142.0.0.0 Safari/537.36', 1280, 800]
};
const look = () => {
  const seen = e => !!e.getClientRects().length, id = k => seen(document.getElementById(k)), all = [...document.querySelectorAll('a,button,summary')].filter(seen);
  return {
    ios: id('ios'), android: id('android'), pc: id('pc'), inapp: id('inapp'), wide: document.documentElement.scrollWidth - innerWidth,
    go: all.filter(e => e.classList.contains('go')).map(e => e.getAttribute('href')),
    small: all.filter(e => e.matches('.go,button,summary') && e.getBoundingClientRect().height < 44).map(e => e.textContent),
    pics: [...document.images].every(i => i.naturalWidth > 0)
  };
};
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const see = {};
await Promise.all(Object.entries(PHONES).map(async ([k, [userAgent, width, height]]) => {
  const phone = k !== 'computer', page = await (await browser.newContext({ viewport: { width, height }, userAgent, isMobile: phone, hasTouch: phone, deviceScaleFactor: 2 })).newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(PAGE); await page.evaluate(() => document.fonts.ready.then(() => 1));
  see[k] = { ...await page.evaluate(look), errors };
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, k + '.png'), fullPage: true });
  if (k === 'iphone') { await page.tap('#t-android'); see.turned = await page.evaluate(look); }
  if (k === 'android') {
    for (const d of await page.$$('#android summary')) await d.tap();
    see.opened = await page.evaluate(look);
    if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'android-stuck.png'), fullPage: true });
  }
}));
await browser.close();

const APK = cfg.androidUpdates + 'bad-chemistry.apk', JOIN = 'https://testflight.apple.com/join/3xUA7VeW', TF = 'https://apps.apple.com/app/testflight/id899247664', all = Object.values(see);
check('an iPhone gets the iPhone steps, an Android phone the Android ones', see.iphone.ios && !see.iphone.android && see.android.android && !see.android.ios);
check('the other one is a tap away', see.turned.android && !see.turned.ios);
check('iPhone: TestFlight first, then the game', see.iphone.go.join() === [TF, JOIN].join(), see.iphone.go);
check('Android: the app at the address it is published at', see.android.go.join() === APK, see.android.go);
check('inside Instagram it asks for Chrome first, and in Chrome it does not', see.instagram.inapp && !see.android.inapp && /^intent:\/\/.*com\.android\.chrome;end$/.test(see.instagram.go[0]), see.instagram.go[0]);
check('on a computer it says to open it on the phone, on a phone it does not', see.computer.pc && !see.iphone.pc && !see.android.pc);
check('nothing is wider than the phone, 320 across too', all.every(s => s.wide <= 0), all.map(s => s.wide));
check('every button is big enough for a thumb', all.every(s => !s.small.length), all.flatMap(s => s.small));
check('the pictures are there and nothing goes wrong', all.every(s => s.pics && !(s.errors || []).length));
check('search engines are asked to leave it out: the test has 100 places', /<meta name="robots" content="noindex">/.test(fs.readFileSync(path.join(ROOT, 'install/index.html'), 'utf8')));
if (LIVE) for (const u of [APK, JOIN, TF]) {
  const r = await fetch(u, { method: u === APK ? 'HEAD' : 'GET' }).catch(e => ({ status: e.message }));
  check('answers: ' + u, r.status === 200, r.status);
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
