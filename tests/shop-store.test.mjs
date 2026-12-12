// Headless checks for the Shop and its bundles for real money (js/ui/shop.js, js/core/store.js, LFProgress.grantPack).
// Chrome headless shell, no windows. The App Store is a fake StoreKit plugin injected as window.Capacitor.Plugins.Store,
// shaped like ios/App/App/StorePlugin.swift: products / buy / finish / pending, and "purchase" events.
// Usage: node tests/shop-store.test.mjs [path/to/index.html] [screenshotDir]   (PLAYWRIGHT_CORE=… points at playwright-core)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || '/Users/joshuaneely/Desktop/umigo-2.0/node_modules/playwright-core');
const EXE = path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const FILE = path.resolve(process.argv[2] || new URL('../index.html', import.meta.url).pathname);
const SHOTS = process.argv[3] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const sleep = ms => new Promise(r => setTimeout(r, ms));
const shot = async (page, name) => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, name + '.png') }); };

const OB = { v: 5, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false,
  mats: { Na: 24, Cl: 16, Si: 6, O: 12, H: 20, F: 4, C: 10, Ag: 4 },
  copies: { spear: 6, wall: 1, crawler: 2, hand: 2, ball: 0, laser: 0, mirror: 0 },
  lvl: { spear: 3, wall: 2, crawler: 2, hand: 1, ball: 1, laser: 1, mirror: 1 },
  own: { spear: 1, wall: 1, crawler: 1, hand: 1, ball: 0, laser: 1, mirror: 1 },
  bp: { crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1 } };

// store: undefined (the website), 'old' (the app without the plugin), or the fake App Store's setup
async function open({ viewport = { width: 390, height: 844 }, query = '', store, coins = 260 } = {}) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 2, isMobile: viewport.width < 700, hasTouch: true });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(([ob, coins]) => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins, claimed: { lab1: 1 } } })); } }, [OB, coins]);
  if (store) await page.addInitScript(cfg => {
    // the fake App Store. Its setup survives reloads (sessionStorage), like a real App Store's unfinished purchases do
    const S = window.__store = { calls: [], finished: [], listeners: {}, n: 1000 };
    const saved = JSON.parse(sessionStorage.getItem('fakeStore') || 'null') || cfg;
    S.cfg = saved;
    S.keep = () => sessionStorage.setItem('fakeStore', JSON.stringify(S.cfg));
    const plugin = {
      products: async ({ ids }) => { S.calls.push(['products', ids]); return { products: (S.cfg.products || []).filter(p => ids.includes(p.id)) }; },
      buy: async ({ id }) => { S.calls.push(['buy', id]); await new Promise(r => setTimeout(r, 120)); const r = S.cfg.next || { status: 'ok', tx: String(++S.n), product: id }; return r; },
      finish: async ({ tx }) => {
        const doc = JSON.parse(localStorage.getItem('labfighters'));
        S.finished.push({ tx, saved: doc.pro.iap.includes(tx), cases: doc.pro.cases.length });
        S.cfg.pending = (S.cfg.pending || []).filter(t => t.tx !== tx); S.keep();
        return {};
      },
      pending: async () => { S.calls.push(['pending']); return { list: S.cfg.pending || [] }; },
      addListener: (ev, f) => { S.listeners[ev] = f; return Promise.resolve({ remove() {} }); }
    };
    window.Capacitor = { isNativePlatform: () => true, getPlatform: () => 'ios', PluginHeaders: cfg.old ? [] : [{ name: 'Store', methods: [] }], Plugins: cfg.old ? {} : { Store: plugin } };
  }, store === 'old' ? { old: true } : store);
  await page.goto(pathToFileURL(FILE).href + query);
  await page.waitForFunction(() => window.LF && window.LF.G);
  await sleep(300);
  return { context, page, errors };
}
const E = (page, fn, arg) => page.evaluate(fn, arg);
const pro = page => E(page, () => JSON.parse(JSON.stringify(LFProgress.pro)));
const toastText = page => E(page, () => { const t = document.getElementById('toast'); return t ? t.textContent : ''; });
const toShop = async page => { await E(page, () => LF.showScr('shop')); await sleep(500); };
const PRODUCTS = [{ id: 'com.joshuaneely.labfighters.cases.small3', price: '4,49 €', title: 'Small Case Bundle' }, { id: 'com.joshuaneely.labfighters.cases.large2', price: '5,49 €', title: 'Large Case Bundle' }];

// every picture sits above its card's name, and no card's name, line or price runs into another; the bundles counter is whole
async function layout(page) {
  return E(page, () => {
    const out = [], R = e => e.getBoundingClientRect(), body = document.querySelector('#shopS .pbody');
    for (const card of document.querySelectorAll('#shopS .pk, #shopS .sc, #shopS .kt')) {
      card.scrollIntoView({ block: 'center' });
      const b = R(card.querySelector('b')), sm = R(card.querySelector('small')), pr = R(card.querySelector('.pk-buy, .price')), c = R(card);
      const id = card.dataset.item || card.dataset.pack;
      for (const img of card.querySelectorAll('img, .atile')) { const r = R(img); if (r.bottom > b.top + 2) out.push(`${id}: picture ends ${Math.round(r.bottom - b.top)}px into the name`); }
      if (b.bottom > sm.top + 1) out.push(`${id}: name runs into its line`);
      if (sm.bottom > pr.top + 1) out.push(`${id}: line runs into the price`);
      if (pr.bottom > c.bottom + 1 || b.right > c.right + 1 || sm.right > c.right + 1) out.push(`${id}: text spills out of the card`);
    }
    const sv = document.querySelector('#shopS .sv');
    if (sv && R(sv).height < 300) out.push(`the bundles counter is only ${Math.round(R(sv).height)}px tall`);
    body.scrollTop = 0;
    return out;
  });
}

// ---------- 1. the layout, on small, standard, large and tablet screens ----------
for (const vp of [{ width: 375, height: 667 }, { width: 390, height: 844 }, { width: 430, height: 932 }, { width: 820, height: 1180 }]) {
  const t = await open({ viewport: vp, query: '?dev=1' });
  await toShop(t.page);
  const bad = await layout(t.page);
  check(`${vp.width}×${vp.height}: case pictures never cover the words; nothing overlaps`, bad.length === 0, bad.join('; '));
  await shot(t.page, `shop-${vp.width}`);
  check(`${vp.width}×${vp.height}: no errors`, t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 2. the website: bundles shown, but sold only in the app ----------
{
  const t = await open();
  await toShop(t.page);
  const lab = await E(t.page, () => [...document.querySelectorAll('#shopS .pk-buy')].map(b => b.textContent.trim()));
  check('website: every bundle says "In the app"', lab.length === 2 && lab.every(s => s === 'In the app'), lab);
  const p0 = await pro(t.page);
  await t.page.click('[data-pack="pack-large2"]');
  await sleep(250);
  check('website: tapping a bundle says where to buy it, and opens nothing', /iPhone app/.test(await toastText(t.page)) && !(await E(t.page, () => !!document.querySelector('.sh'))) && (await pro(t.page)).cases.length === p0.cases.length);
  // coin items still work as before
  await t.page.click('[data-item="kit-salt"]');
  await t.page.waitForSelector('.sh [data-v="1"]');
  await t.page.click('.sh [data-v="1"]');
  await sleep(300);
  check('website: a Salt Kit still costs 40 coins', (await pro(t.page)).coins === 220);
  await t.page.click('[data-item="case-small"]');
  await t.page.waitForSelector('.sh [data-v="1"]');
  const odds = await E(t.page, () => [...document.querySelectorAll('.sh .ps-odds li')].map(l => l.textContent));
  check('a case\'s sheet lists what every case holds before you buy', odds.join('|') === '25–50 credits|10–20 elements', odds);
  await t.page.click('.sh [data-v="1"]');
  await sleep(400);
  const q = await pro(t.page);
  check('buying a Small Case for coins: 120 coins, one case on the shelf, and the "open now?" sheet', q.coins === 100 && q.cases.length === 1 && q.cases[0].src === 'shop' && /on your shelf/.test(await E(t.page, () => (document.querySelector('.sh h2') || {}).textContent || '')));
  await E(t.page, () => { const b = document.querySelector('.sh [data-v="0"]'); if (b) b.click(); });
  await sleep(300);
  await E(t.page, () => { LFProgress.pro.coins = 10; LFProgress.save(); LFUI.refresh(); });
  await t.page.click('[data-item="kit-polymer"]');
  await sleep(250);
  check('without enough coins the shop says so and sells nothing', (await pro(t.page)).coins === 10 && /more credits/.test(await toastText(t.page)) && !(await E(t.page, () => !!document.querySelector('.sh'))));
  check('website: no errors', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 3. developer tools in a browser: a pretend store ----------
{
  const t = await open({ query: '?dev=1' });
  await toShop(t.page);
  const lab = await E(t.page, () => [...document.querySelectorAll('#shopS .pk-buy')].map(b => b.textContent.trim()));
  check('dev tools: bundles show the config prices', lab.join() === '$3.99,$4.99', lab);
  await t.page.click('[data-pack="pack-large2"]');
  await t.page.waitForSelector('.sh [data-v="1"]');
  const sh = await E(t.page, () => ({ h: document.querySelector('.sh h2').textContent, odds: [...document.querySelectorAll('.sh .ps-odds li')].map(l => l.textContent), buy: document.querySelector('.sh [data-v="1"]').textContent }));
  check('the bundle\'s sheet: its name, the odds of every case, and its price', sh.h === 'Large Case Bundle' && sh.odds.length === 3 && /35% chance of a new blueprint/.test(sh.odds[2]) && /\$4\.99/.test(sh.buy), sh);
  await shot(t.page, 'sheet-bundle');
  await t.page.click('.sh [data-v="1"]');
  await t.page.waitForFunction(() => /on your shelf/.test((document.querySelector('.sh h2') || {}).textContent || ''), null, { timeout: 4000 });
  const q = await pro(t.page);
  check('dev tools: buying the Large Case Bundle puts 2 Large cases on the shelf; coins untouched', q.cases.length === 2 && q.cases.every(c => c.tier === 'large' && c.src === 'store') && q.coins === 260 && q.iap.length === 1, { cases: q.cases, coins: q.coins, iap: q.iap });
  await shot(t.page, 'bundle-bought');
  await t.page.click('.sh [data-v="1"]');   // Open now
  await sleep(600);
  check('"Open now" opens one of them', (await pro(t.page)).cases.length === 1);
  check('dev tools: no errors', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 4. the iPhone app with the App Store (the fake StoreKit plugin) ----------
{
  const t = await open({ store: { products: PRODUCTS } });
  await toShop(t.page);
  const lab = await E(t.page, () => [...document.querySelectorAll('#shopS .pk-buy')].map(b => b.textContent.trim()));
  check('app: prices come from the App Store, in the player\'s currency', lab.join() === '4,49 €,5,49 €', lab);
  const calls = await E(t.page, () => __store.calls.map(c => c[0]));
  check('app: at start it asks for prices and for unfinished purchases', calls.includes('products') && calls.includes('pending'), calls);
  await t.page.click('[data-pack="pack-small3"]');
  await t.page.waitForSelector('.sh [data-v="1"]');
  await t.page.click('.sh [data-v="1"]');
  await t.page.waitForFunction(() => __store.finished.length === 1, null, { timeout: 4000 });
  const f = await E(t.page, () => __store.finished[0]);
  const q = await pro(t.page);
  check('app: a purchase puts 3 Small cases on the shelf', q.cases.length === 3 && q.cases.every(c => c.tier === 'small' && c.src === 'store'), q.cases);
  check('app: it was saved before the App Store was told it\'s done', f.saved && f.cases === 3, f);
  await sleep(300);
  await E(t.page, () => { const b = document.querySelector('.sh [data-v="0"]'); if (b) b.click(); });
  await sleep(300);
  // cancelled at the App Store's sheet: nothing changes, nothing complains
  await E(t.page, () => { __store.cfg.next = { status: 'cancelled' }; });
  await t.page.click('[data-pack="pack-large2"]');
  await t.page.waitForSelector('.sh [data-v="1"]');
  await t.page.click('.sh [data-v="1"]');
  await sleep(500);
  check('app: cancelling at the App Store gives nothing and opens nothing', (await pro(t.page)).cases.length === 3 && !(await E(t.page, () => !!document.querySelector('.sh'))));
  // failed: says so, nothing given
  await E(t.page, () => { __store.cfg.next = { status: 'failed', message: 'network' }; });
  await t.page.click('[data-pack="pack-large2"]');
  await t.page.waitForSelector('.sh [data-v="1"]');
  await t.page.click('.sh [data-v="1"]');
  await sleep(500);
  check('app: a failed purchase says you weren\'t charged and gives nothing', /weren't charged/.test(await toastText(t.page)) && (await pro(t.page)).cases.length === 3);
  // Ask to Buy: pending now, approved later (a "purchase" event)
  await E(t.page, () => { __store.cfg.next = { status: 'pending' }; });
  await t.page.click('[data-pack="pack-large2"]');
  await t.page.waitForSelector('.sh [data-v="1"]');
  await t.page.click('.sh [data-v="1"]');
  await sleep(500);
  check('app: Ask to Buy says it\'s waiting for approval', /approv/.test(await toastText(t.page)) && (await pro(t.page)).cases.length === 3);
  await E(t.page, () => { __store.cfg.next = null; __store.listeners.purchase({ tx: '7001', product: 'com.joshuaneely.labfighters.cases.large2' }); });
  await sleep(400);
  const q2 = await pro(t.page);
  check('app: once approved, the bundle arrives on its own (2 Large cases, and a message)', q2.cases.length === 5 && /arrived/.test(await toastText(t.page)) && (await E(t.page, () => __store.finished.some(x => x.tx === '7001' && x.saved))), { cases: q2.cases.length, toast: await toastText(t.page) });
  await E(t.page, () => __store.listeners.purchase({ tx: '7001', product: 'com.joshuaneely.labfighters.cases.large2' }));
  await sleep(300);
  check('app: the same purchase delivered twice is handed out once', (await pro(t.page)).cases.length === 5);
  check('app: no errors', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 5. the app closed mid-purchase: the unfinished purchase comes back on the next launch ----------
{
  const t = await open({ store: { products: PRODUCTS, pending: [{ tx: '9001', product: 'com.joshuaneely.labfighters.cases.large2' }, { tx: '9002', product: 'com.example.someone-else' }] } });
  await sleep(300);
  const q = await pro(t.page);
  const fin = await E(t.page, () => __store.finished.map(f => f.tx));
  check('next launch: the unfinished purchase is handed out (2 Large cases) and then finished', q.cases.length === 2 && q.iap.includes('9001') && fin.includes('9001'), { cases: q.cases.length, fin });
  check('next launch: a purchase that isn\'t one of ours is left alone (not finished)', !fin.includes('9002'));
  // the App Store hands it back again anyway (say finish never reached it): still paid only once
  await E(t.page, () => { __store.cfg.pending = [{ tx: '9001', product: 'com.joshuaneely.labfighters.cases.large2' }]; __store.keep(); });
  await t.page.reload();
  await t.page.waitForFunction(() => window.LF && window.LF.G);
  await sleep(500);
  check('a purchase handed back twice is never paid twice (saved across the reload)', (await pro(t.page)).cases.length === 2);
  check('next launch: no errors', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 6. an app build from before the plugin ----------
{
  const t = await open({ store: 'old' });
  await toShop(t.page);
  const lab = await E(t.page, () => [...document.querySelectorAll('#shopS .pk-buy')].map(b => b.textContent.trim()));
  check('an older app build says "Update app" and explains on tap', lab.every(s => s === 'Update app'));
  await t.page.click('[data-pack="pack-small3"]');
  await sleep(250);
  check('an older app build: tapping says to update in TestFlight', /TestFlight/.test(await toastText(t.page)));
  await t.context.close();
}

// ---------- 7. the save keeps purchases honest ----------
{
  const t = await open();
  const r = await E(t.page, () => {
    const a = LFProgress.grantPack('pack-small3', 'abc123'), b = LFProgress.grantPack('pack-small3', 'abc123'), c = LFProgress.grantPack('pack-nope', 'x1'), d = LFProgress.grantPack('pack-small3', '<bad id>');
    const clean = LFSave.clean({ iap: ['ok-1', 42, '<script>', 'x'.repeat(80)], cases: Array.from({ length: 150 }, (_, i) => ({ id: 'c' + (i + 1), tier: 'small' })) });
    return { a: a && a.cases.length, bDup: b && b.dup, c, d, iap: clean.iap, kept: clean.cases.length };
  });
  check('grantPack: once per transaction, nothing for an unknown bundle or a bad id', r.a === 3 && r.bDup === true && r.c === null && r.d === null, r);
  check('the save keeps only sane transaction ids, and keeps a shelf of 150 cases whole', r.iap.join() === 'ok-1' && r.kept === 150, r);
  await t.context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
