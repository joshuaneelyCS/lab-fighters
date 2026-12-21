// Headless checks for the game's lettering (css/type.css): the owner's drip alphabet on the buttons and nowhere else, the clean face
// (Exo) on every other word and number, nothing cut off, and the balances struck in their metals. Chrome's headless shell.
// Usage: node tests/type.test.mjs [screenshotDir]
//   PLAYWRIGHT_CORE: path to a playwright-core package; CHROME_SHELL: path to chrome-headless-shell.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;
const SHOTS = process.argv[2] || null; if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
const page = await context.newPage(), errors = []; page.on('pageerror', e => errors.push(e.message));
const E = (fn, arg) => page.evaluate(fn, arg);
await page.goto(URL_ + '?av=1', { timeout: 120000 }); await page.waitForFunction(() => window.LF && LF.G && window.LFUI && LFUI.exhibits, null, { timeout: 120000 });
await E(() => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); const p = LFProgress.pro; p.coins = 12480; p.bucks = 1250; p.rp = p.best = 1430; p.xp = 5200; LFProgress.save(); LFUI.H.setName('SynthZed'); LF.goHome(); LFUI.refresh(); document.querySelectorAll('.ov').forEach(e => e.remove()); });
await E(() => document.fonts.ready); await sleep(800);

// every word in sight: which face it is in, and whether it is on something you press that looks like a button
const KEYS = '.key,.pbtn,.btn,.big,.dp-go,.bp-buy,.bp-go,.bp-no,.bp-line button,.bpc .cl,.gb-t .cl,.pf-st,.pf-try,.pf-cl button,#sbEdit,#sbOpt,#sbClear,.sbseg button,.sblv button,#rematch,.pt-b,.cn-skip,.tool,#talkP button,#homeCrate button';
const words = () => E(keys => {
  const out = { drip: [], clean: 0, other: [], cut: [], wrong: [] }, w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT); let n;
  while (n = w.nextNode()) {
    const t = n.data.trim(), e = n.parentElement; if (!t || !e || /SCRIPT|STYLE/.test(e.tagName) || !e.checkVisibility({ opacityProperty: true, visibilityProperty: true })) continue;
    const g = document.createRange(); g.selectNodeContents(n); const r = g.getBoundingClientRect(); if (r.width < 2 || r.right < 0 || r.left > innerWidth || r.bottom < 0 || r.top > innerHeight) continue;
    const s = getComputedStyle(e), f = s.fontFamily.split(',')[0].replace(/["']/g, ''), on = e.closest('button,[role=button]');
    if (f === 'Drip') { out.drip.push(t); if (!on || !e.closest(keys)) out.wrong.push(t); } else if (f === 'Exo') out.clean++; else out.other.push(t);
    if (s.overflowX !== 'visible' && s.display !== 'inline' && e.clientWidth > 2 && e.scrollWidth > e.clientWidth + 1) out.cut.push(t);
  }
  return out;
}, KEYS);
const AT = [
  ['Home', () => LF.goHome(), 0], ['the Lab', () => LFUI.H.page('build'), 0],
  ['a card', () => document.querySelector('.hex[data-k="spear"]').click(), 1],
  ['the Shop', () => { document.querySelector('#dpX')?.click(); LFUI.H.page('shop'); }, 3], ['Social', () => LFUI.H.page('social'), 2], ['the Bad Pass', () => LFUI.H.page('pass'), 2],
  ['your profile', () => { LF.goHome(); LFUI.profile.open(); }, 0], ['the Sandbox\'s options', () => { document.querySelectorAll('.sh').forEach(e => e.remove()); LFUI.H.page('sandbox'); document.getElementById('sbOpt').click(); }, 6],
];
for (const [name, go, least] of AT) {
  await E(go); await sleep(1400); const r = await words(); if (SHOTS) await page.screenshot({ path: path.join(SHOTS, name.replace(/\W+/g, '-') + '.png') });
  check(`${name}: the drip letters are on buttons only, every other word is clean`, !r.wrong.length && r.clean > 0 && r.drip.length >= least, { wrong: r.wrong, drip: r.drip.length, clean: r.clean });
  check(`${name}: no word is cut off`, !r.cut.length, r.cut);
}
const keys = await E(() => [...document.querySelectorAll('#sbLvl button')].map(b => b.textContent).join(' '));
check('the Sandbox\'s level keys say − and +, not your level', keys === '− +', keys);

// the faces are in the page itself, and the balances are struck in their metals, whole, beside each other
await E(() => { LF.goHome(); LFUI.H.page('shop'); }); await sleep(700);
check('Exo is in the page in its three weights, and its × is the bigger one of ours', await E(async () => { for (const w of [700, 800, 900]) await document.fonts.load(`${w} 40px Exo`, 'A×'); const x = document.createElement('canvas').getContext('2d'); x.font = '900 100px Exo'; const m = x.measureText('×'); return [700, 800, 900].every(w => document.fonts.check(`${w} 40px Exo`, 'A×')) && m.actualBoundingBoxAscent + m.actualBoundingBoxDescent > 46; }));
for (const w of [375, 390, 430]) {
  await page.setViewportSize({ width: w, height: 844 }); await sleep(200);
  const b = await E(() => { const p = LFProgress.pro, R = e => e.getBoundingClientRect(), T = e => { const g = document.createRange(); g.selectNodeContents(e); return g.getBoundingClientRect(); }, out = []; const was = [p.coins, p.bucks];
    for (const [c, k] of [[12480, 1250], [888888, 88888], [88888, 8888]]) { p.coins = c; p.bucks = k; LFUI.refresh(); const a = document.querySelector('.tube.cr'), d = document.querySelector('.tube.bk'), ta = T(a.querySelector('b')), td = T(d.querySelector('b')); if (ta.left < R(a.querySelector('.ico')).right || ta.right > R(a).right || td.left < R(d.querySelector('.ico')).right || td.right > R(d.querySelector('.tube-plus')).left) out.push([c, k]); }
    [p.coins, p.bucks] = was; LFUI.refresh(); return out; });
  check(`${w} wide: every balance fits its tube, clear of its picture and the +`, !b.length, b);
}
const bump = await E(() => { const c = document.querySelector('.tube.cr'), b = c.querySelector('b'); LFUI.bump(c); return { n: b.getAnimations().map(a => a.animationName), rose: getComputedStyle(b).textShadow !== getComputedStyle(document.querySelector('.tube.bk b')).textShadow }; });
check('credits landing strike the number again; credits and Platinum Credits each have their own metal', bump.n.includes('struck') && bump.rose, bump);
check('no errors', !errors.length, errors.join(' | '));
await browser.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
