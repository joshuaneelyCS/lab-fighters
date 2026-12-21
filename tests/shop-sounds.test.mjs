// Headless checks for what buying and claiming sound like (the owner's rule, 2026-12-17): their purchase sound, alone, for anything
// bought (for money: as the price is pressed, then Apple's sheet), and the plain button click, alone, for everything else: what you
// tap, the free deal, every reward claimed, too little to pay with (which takes you to where more is sold) and a lock.
// Every recording and every code-made note the page really starts is caught at the audio engine. The taps are real touches.
// Chrome's headless shell, no windows. Usage: node tests/shop-sounds.test.mjs [screenshotDir]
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
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + JSON.stringify(detail) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));

const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required', '--allow-file-access-from-files'] });
const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
const page = await context.newPage(), errors = [];
page.on('pageerror', e => errors.push(e.message));
await page.addInitScript(() => {
  window.__snd = []; window.__buys = [];
  const st = AudioBufferSourceNode.prototype.start, os = OscillatorNode.prototype.start;
  AudioBufferSourceNode.prototype.start = function (...a) { if (this.context.state === 'running') __snd.push({ b: this.buffer, now: performance.now() }); return st.apply(this, a); };
  OscillatorNode.prototype.start = function (...a) { __snd.push({ note: true, now: performance.now() }); return os.apply(this, a); };
  // the App Store, pretended (as in shop-store.test.mjs): it answers __next
  window.Capacitor = { isNativePlatform: () => true, getPlatform: () => 'ios', PluginHeaders: [{ name: 'Store', methods: [] }], Plugins: { Store: {
    products: async ({ ids }) => ({ products: ids.map(id => ({ id, price: '$4.99', title: id })) }),
    buy: async ({ id }) => { __buys.push(performance.now()); await new Promise(r => setTimeout(r, 300)); return window.__next || { status: 'ok', tx: String(Math.random()), product: id }; },
    finish: async () => ({}), pending: async () => ({ list: [] }), addListener: () => Promise.resolve({ remove() {} }) } } };
});
await page.goto(URL_);
await page.waitForFunction(() => window.LF && LF.G && window.LFUI && LFUI.daily && typeof HOMEBOT !== 'undefined');
await page.evaluate(() => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove()); LF.sounds(); });
await page.waitForFunction(() => Object.values(LF.sounds()).every(Boolean), null, { timeout: 20000 });

const money = (coins, bucks) => page.evaluate(([c, b]) => { LFProgress.pro.coins = c; LFProgress.pro.bucks = b; LFProgress.save(); LFUI.refresh(); }, [coins, bucks]);
const shop = async () => { await page.evaluate(() => { document.querySelectorAll('.sh').forEach(e => e.remove()); LF.showScr('shop'); }); await sleep(500); };
const spot = q => page.evaluate(q => { const e = document.querySelector(q); if (!e) return null; const r0 = e.getBoundingClientRect(); if (r0.top < 90 || r0.bottom > innerHeight - 110) e.scrollIntoView({ block: 'center' }); const r = e.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, t = document.elementFromPoint(x, y); return { x, y, hit: !!t && (t === e || e.contains(t)) }; }, q);
// touch it, and what is heard over the next ms: the recordings by name, and "note" for anything made in code (the credits' own falling, and music, left out)
async function tap(q, ms = 350) {
  await spot(q); await sleep(250); const p = await spot(q); if (!p || !p.hit) throw new Error('cannot touch ' + q + ' ' + JSON.stringify(p));
  await page.evaluate(() => { __snd.length = 0; __buys.length = 0; }); await page.touchscreen.tap(p.x, p.y); await sleep(ms); return heard();
}
const heard = () => page.evaluate(() => { const B = LF.sounds(), name = b => (Object.entries(B).find(([, v]) => v === b) || ['?'])[0]; return __snd.map(s => s.note ? 'note' : name(s.b)).filter(k => k !== 'credit' && k !== '?').join(' '); });
const PRICE = '.sh [data-v="1"]', sheet = () => page.waitForSelector(PRICE);
const collect = async () => { while (await page.evaluate(() => LF.kit.K.on)) { await page.evaluate(() => { window.__t = LF.kit.K.title; LF.kit.close(); }); await page.waitForFunction(() => !LF.kit.K.on || LF.kit.K.title !== window.__t, null, { timeout: 5000 }); } await sleep(400); };   // the cases just bought, opened and collected
const once = h => h.split(' ')[0] === 'buy' && h.split(' ').filter(s => s === 'buy').length === 1 && !/click/.test(h);      // (the case's own opening is heard after it)
const top = q => page.evaluate(q => { const r = document.querySelector(q).getBoundingClientRect(); return Math.round(r.top); }, q);
const settle = () => page.waitForFunction(() => !LFUI.credits || !LFUI.credits.cur, null, { timeout: 15000 }).catch(() => {});

// ---------- 1. bought with credits, and with Platinum Credits ----------
await money(50000, 5000); await shop();
const kit = await page.evaluate(() => LF_CONFIG.shop.filter(i => i.mats).map(i => [i.id, LFProgress.kitOpen(i)])), openKit = kit.find(k => k[1])[0], shut = (kit.find(k => !k[1]) || [])[0];
let h = await tap(`[data-item="${openKit}"]`); await sheet(); check('something for sale tapped: the button click', h === 'click', h);
h = await tap(PRICE, 900); check('atoms bought: the purchase sound, and nothing else with it', h === 'buy', h);
await sleep(1200);
h = await tap('[data-item="case-small"]'); await sheet(); check('a case tapped: the click', h === 'click', h);
h = await tap(PRICE, 600); check('a case bought: the purchase sound, then it opens', once(h) && await page.evaluate(() => LF.kit.K.on && !document.querySelector('.sh')), h);
await collect(); await settle();
h = await tap('[data-cx]'); await sheet(); h = await tap(PRICE, 250); check('credits bought with Platinum Credits: the purchase sound', h === 'buy', h);
await sleep(600); await settle();
const deals = await page.evaluate(() => LFProgress.deals().map((d, i) => ({ i, price: d.deal.price || 0, coins: d.deal.coins || 0 }))), paid = deals.find(d => d.price), free = deals.find(d => !d.price);
h = await tap(`[data-deal="${paid.i}"]`); await sheet(); h = await tap(PRICE, 600); check('a daily deal bought: the purchase sound', h === 'buy', h);
await sleep(1500);
h = await tap(`[data-deal="${free.i}"]`, 300); check('the free deal claimed: only the click', h === 'click', { h, free });
await sleep(800); await settle();

// ---------- 2. not enough, and a lock ----------
await money(0, 0); await shop();
h = await tap('[data-item="case-small"]', 1100); check('too few Platinum Credits: only the click, and it takes you to them', h === 'click' && await top('#shopBucks') > 0 && await top('#shopBucks') < 420 && !await page.$('.sh'), { h, top: await top('#shopBucks') });
if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'short-platinum.png') });
h = await tap(`[data-item="${openKit}"]`, 1100); check('too few credits, and no Platinum Credits for any either: the click, and to the Platinum Credits', h === 'click' && await top('#shopBucks') > 0 && await top('#shopBucks') < 420, { h, top: await top('#shopBucks') });
await money(0, 5000); await shop();
h = await tap(`[data-item="${openKit}"]`, 1100); check('too few credits, with Platinum Credits to buy some: the click, and to the credits', h === 'click' && await top('#shopCredits') > 0 && await top('#shopCredits') < 420, { h, credits: await top('#shopCredits'), bucks: await top('#shopBucks') });
if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'short-credits.png') });
if (shut) { h = await tap(`[data-item="${shut}"]`); check('a kit still locked: only the click', h === 'click', h); }
{ const own = await page.evaluate(() => { const b = document.querySelector('#shopS .gd.own'); return b && b.dataset.rack; }); if (own) { h = await tap(`[data-rack="${own}"]`); check('something on a keeper\'s shelf that is yours already: only the click', h === 'click', h); } }

// ---------- 3. for money: the purchase sound, then Apple's sheet ----------
await shop();
h = await tap('[data-pack="pack-advanced3"]'); await sheet(); check('a bundle tapped: the click', h === 'click', h);
h = await tap(PRICE, 500); let lead = await page.evaluate(() => { const B = LF.sounds(), s = __snd.find(s => s.b === B.buy); return s && __buys[0] ? Math.round(__buys[0] - s.now) : null; });
check('its price pressed: the purchase sound first, then Apple\'s sheet, about half a second in', h === 'buy' && lead >= 400 && lead < 800, { h, lead });
await page.waitForFunction(() => LF.kit.K.on, null, { timeout: 20000 }); /* (its credits fall into your balance first) */ await sleep(200); h = await heard();
check('...once it has gone through: the first of the three cases opens, and it isn\'t played again', once(h) && await page.evaluate(() => LFProgress.pro.cases.length === 2 && LF.kit.K.title.join(' ') === 'Advanced Specimen Case 1/3'), h);
await collect(); await settle();
for (const [status, what] of [['cancelled', 'called off in Apple\'s sheet: nothing more is heard'], ['failed', 'it didn\'t go through: only a click as it says so']]) {
  await page.evaluate(s => { window.__next = { status: s }; }, status);
  await tap('[data-pack="pack-advanced3"]'); await sheet(); h = await tap(PRICE, 1500); check(what, h === (status === 'failed' ? 'buy click' : 'buy'), h);
}
check('...and it can be bought again', await page.evaluate(() => !LFStore.busy && !document.querySelector('[data-pack="pack-advanced3"]').disabled));
await page.evaluate(() => { window.__next = null; });

// ---------- 4. the Bad Pass ----------
await page.evaluate(() => { LFProgress.pro.bucks = 0; LFProgress.save(); LF.showScr('pass'); }); await sleep(900);
const has = q => page.$(q).then(Boolean);
await page.evaluate(() => { LFUI.badpass.buy(); }); await sleep(500);   // (not waited for: it answers when its sheet does)
if (await has(PRICE)) { h = await tap(PRICE, 900); check('the Bad Pass, short of Platinum Credits: "Get Platinum" is a click, and takes you to them', h === 'click' && await page.evaluate(() => LF.scr === 'shop'), h); } else check('the Bad Pass offers itself', false);
await money(0, 5000); await page.evaluate(() => LF.showScr('pass')); await sleep(900);
await page.evaluate(() => { LFUI.badpass.fill(); }); await sheet(); await sleep(350); h = await tap(PRICE, 450); check('a tier bought: the purchase sound alone', h === 'buy', h);
await sleep(1500);
const ready = await page.evaluate(() => { const b = [...document.querySelectorAll('.bpc.f')].find(b => LFPass.stateOf(LFProgress.pro, 'f', +b.dataset.n) === 'ready'); return b && +b.dataset.n; });
h = await tap(`.bpc.f[data-n="${ready}"]`, 300); check('its reward claimed: the click, with no jingle', h.split(' ')[0] === 'click' && !/buy/.test(h), { h, ready });
await sleep(800); await settle(); await page.evaluate(() => { if (LF.kit.K.on) LF.kit.skip(); }); await sleep(600); await page.evaluate(() => { const b = document.getElementById('kitGo'); if (b && !b.hidden) b.click(); }); await sleep(800);
await page.evaluate(() => { LFUI.badpass.buy(); }); await sheet(); await sleep(350); h = await tap(PRICE, 900); check('the Bad Pass bought: the purchase sound alone', h === 'buy' && await page.evaluate(() => LFPass.at(LFProgress.pro).own), h);

// ---------- 5. the daily gift ----------
await page.evaluate(() => { LF.goHome(); }); await sleep(900); await page.evaluate(() => LFUI.daily.open()); await page.waitForFunction(() => LFUI.daily.state().on); await sleep(700);
h = await tap('[data-daily]', 420); check('the daily gift claimed: the click', h === 'click', h);
await sleep(500); h = await heard(); check('...and nothing of ours as it opens', h === 'click', h);

// ---------- 6. a clearance's rewards ----------
await settle(); await page.evaluate(() => { document.querySelectorAll('.sh').forEach(e => e.remove()); LFUI.daily.close && LFUI.daily.close(true); const p = LFProgress.pro; p.rp = p.best = 160; LFProgress.save(); LFUI.exhibits.open(); });
await page.waitForFunction(() => !!document.querySelector('button.xb-rw'), null, { timeout: 15000 }); await sleep(1500);
const rw = await page.evaluate(() => document.querySelector('button.xb-rw').dataset.v);
h = await tap(`button.xb-rw[data-v="${rw}"]`, 300); check('a clearance\'s reward claimed: the click, with no jingle', h === 'click', { h, rw });

check('no page errors', !errors.length, errors.slice(0, 3));
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
