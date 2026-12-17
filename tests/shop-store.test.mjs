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
async function open({ viewport = { width: 390, height: 844 }, query = '', store, coins = 260, bucks = 0 } = {}) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 2, isMobile: viewport.width < 700, hasTouch: true });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|net::/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(([ob, coins, bucks]) => { if (!sessionStorage.getItem('seeded')) { sessionStorage.setItem('seeded', '1'); localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins, bucks, claimed: { lab1: 1 } } })); } }, [OB, coins, bucks]);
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
        S.finished.push({ tx, saved: doc.pro.iap.includes(tx), cases: doc.pro.cases.length, bucks: doc.pro.bucks });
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

// every tile holds its picture, its words and its price, whole: nothing cut off, nothing over anything else; and the sections, in order
async function layout(page) {
  return E(page, () => {
    const out = [], R = e => e.getBoundingClientRect(), body = document.querySelector('#shopS .pbody');
    const text = e => { const g = document.createRange(); g.selectNodeContents(e); return g.getBoundingClientRect(); };
    const tiles = [...document.querySelectorAll('#shopS .tl, #shopS .mk, #shopS .ho')];
    for (const c of tiles) {
      c.scrollIntoView({ block: 'center' });
      const r = R(c), id = c.dataset.item || c.dataset.pack || c.dataset.cx || c.dataset.deal || c.dataset.soon, key = c.querySelector('.key');
      for (const n of c.querySelectorAll('.nm,.n,.qs b,.ho-n b')) { const t = text(n); if (n.scrollWidth > n.clientWidth + 1 && getComputedStyle(n).overflow === 'hidden') out.push(`${id}: "${n.textContent}" is cut short`); if (t.left < r.left - 1 || t.right > r.right + 1) out.push(`${id}: "${n.textContent}" sticks out`); if (key && t.bottom > R(key).top + 2 && t.top < R(key).bottom && t.right > R(key).left + 1 && t.left < R(key).right) out.push(`${id}: "${n.textContent}" runs into the price`); }
      if (key) { const k = R(key), t = text(key); if (k.left < r.left - 1 || k.right > r.right + 1 || k.bottom > r.bottom + 2) out.push(`${id}: its key spills out`); if (t.left < k.left - 1 || t.right > k.right + 1) out.push(`${id}: "${key.textContent}" doesn't fit its key`); }
      for (const p of c.querySelectorAll('.pic')) { const t = R(p); if (t.left < r.left - 4 || t.right > r.right + 4) out.push(`${id}: its picture sticks out`); }
    }
    if (body.scrollWidth > body.clientWidth + 1) out.push('the page scrolls sideways');
    body.scrollTop = 0;
    return { out, n: tiles.length, heads: [...document.querySelectorAll('#shopS .sech h2')].map(h => h.textContent), imgs: [...document.querySelectorAll('#shopS img')].filter(i => i.complete && !i.naturalWidth).map(i => i.src) };
  });
}

// ---------- 1. the layout, on small, standard, large and tablet screens ----------
for (const vp of [{ width: 375, height: 667 }, { width: 390, height: 844 }, { width: 430, height: 932 }, { width: 820, height: 1180 }]) {
  const t = await open({ viewport: vp, query: '?dev=1' });
  await toShop(t.page);
  const bad = await layout(t.page);
  check(`${vp.width}×${vp.height}: every tile's picture, words and price are whole, and nothing overlaps`, bad.out.length === 0 && bad.n === 28 && !bad.imgs.length, { out: bad.out, n: bad.n, imgs: bad.imgs });
  if (vp.width === 390) check('the Shop, from the top: the offer, the daily deals, cases, atoms, credits, Platinum Credits, and the Market', bad.heads.join() === 'Daily Deals,Cases,Atoms,Credits,Platinum Credits,Market', bad.heads);
  await shot(t.page, `shop-${vp.width}`);
  check(`${vp.width}×${vp.height}: no errors`, t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 2. the website: bundles shown, but sold only in the app ----------
{
  const t = await open({ bucks: 100 });
  await toShop(t.page);
  const lab = await E(t.page, () => [...document.querySelectorAll('#shopS .pk-buy')].map(b => b.textContent.trim()));
  check('website: every bundle and bucks pack says "In the app"', lab.length === 5 && lab.every(s => s === 'In the app'), lab);
  const p0 = await pro(t.page);
  await t.page.click('[data-pack="pack-large2"]');
  await sleep(250);
  check('website: tapping a bundle says where to buy it, and opens nothing', /Sold in the iPhone app/.test(await toastText(t.page)) && !(await E(t.page, () => !!document.querySelector('.sh'))) && (await pro(t.page)).cases.length === p0.cases.length);
  // coin items still work as before
  await t.page.click('[data-item="kit-salt"]');
  await t.page.waitForSelector('.sh [data-v="1"]');
  await t.page.click('.sh [data-v="1"]');
  await sleep(300);
  check('website: a Salt Kit still costs 40 coins', (await pro(t.page)).coins === 220);
  await t.page.click('[data-item="case-small"]');
  await t.page.waitForSelector('.sh [data-v="1"]');
  const odds = await E(t.page, () => Object.fromEntries([...document.querySelectorAll('.sh .si li')].map(l => [l.dataset.in, [...l.querySelectorAll('b,small')].map(x => x.textContent).join(' ')])));
  check('a case\'s sheet shows what every case holds, and the odds, before you buy', JSON.stringify(odds) === JSON.stringify({ cards: '2–4 Cards', atoms: '4–8 Atoms', coins: '25–50 Credits', bucks: '4% +3–8' }), odds);
  await t.page.click('.sh [data-v="1"]');
  await sleep(400);
  const q = await pro(t.page);
  check('a Small Case costs 90 Platinum Credits and no credits: one case on the shelf, and the "open now?" sheet', q.bucks === 10 && q.coins === 220 && q.cases.length === 1 && q.cases[0].src === 'shop' && (await E(t.page, () => [...document.querySelectorAll('.sh h2,.sh .ka2 .key')].map(e => e.textContent).join())) === 'Small Specimen Case,Later,Open');
  await E(t.page, () => { const b = document.querySelector('.sh [data-v="0"]'); if (b) b.click(); });
  await sleep(300);
  await E(t.page, () => { LFProgress.pro.coins = 99999; LFProgress.save(); LFUI.refresh(); });
  await t.page.click('[data-item="case-large"]');
  await sleep(700);
  const no = await pro(t.page), at = await E(t.page, () => { const b = document.querySelector('#shopBucks').getBoundingClientRect(); return b.top > 0 && b.top < innerHeight / 2; });
  check('a case can\'t be had for credits, however many you have: it says how many Platinum Credits are missing, and goes to them', no.cases.length === 1 && no.coins === 99999 && no.bucks === 10 && /170 more Platinum Credits needed/.test(await toastText(t.page)) && at && !(await E(t.page, () => !!document.querySelector('.sh'))), { toast: await toastText(t.page), at });
  check('every case in the Shop is priced in Platinum Credits or money; the daily deals hold none', await E(t.page, () => [...document.querySelectorAll('#shopS .s-cases .key')].every(k => !k.querySelector('.cr')) && LFProgress.deals().every(d => !d.deal.case)));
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
  check('dev tools: bundles and bucks packs show the config prices', lab.join() === '$4.99,$3.99,$0.99,$4.99,$9.99', lab);
  await t.page.click('[data-pack="pack-large2"]');
  await t.page.waitForSelector('.sh [data-v="1"]');
  const sh = await E(t.page, () => ({ h: document.querySelector('.sh h2').textContent, odds: Object.fromEntries([...document.querySelectorAll('.sh .si li')].map(l => [l.dataset.in, [...l.querySelectorAll('b,small')].map(x => x.textContent).join(' ')])), buy: document.querySelector('.sh [data-v="1"]').textContent }));
  check('the bundle\'s sheet: its name, the odds of every case, and its price', sh.h === 'Large Case Bundle' && sh.odds.cards === '6–9 Cards' && !('fresh' in sh.odds) && sh.odds.bucks === '10% +8–20' && /\$4\.99/.test(sh.buy), sh);
  await shot(t.page, 'sheet-bundle');
  await t.page.click('.sh [data-v="1"]');
  await t.page.waitForFunction(() => (document.querySelector('.sh h2') || {}).textContent === '2 Large Cases', null, { timeout: 4000 });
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
  check('app: prices come from the App Store, in the player\'s currency; packs it doesn\'t sell yet say Soon', lab.join() === '5,49 €,4,49 €,Soon,Soon,Soon', lab);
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
  const rb = await E(t.page, () => { const a = LFProgress.grantPack('pack-bucks-s', 'b-1'), b = LFProgress.grantPack('pack-bucks-s', 'b-1'); return { a: a && a.bucks, cases: a && a.cases.length, dup: b && b.dup, bucks: LFProgress.pro.bucks }; });
  check('grantPack: a bucks pack gives its bucks once per transaction, and no cases', rb.a === 60 && rb.cases === 0 && rb.dup === true && rb.bucks === 60, rb);
  const r = await E(t.page, () => {
    const a = LFProgress.grantPack('pack-small3', 'abc123'), b = LFProgress.grantPack('pack-small3', 'abc123'), c = LFProgress.grantPack('pack-nope', 'x1'), d = LFProgress.grantPack('pack-small3', '<bad id>');
    const clean = LFSave.clean({ iap: ['ok-1', 42, '<script>', 'x'.repeat(80)], cases: Array.from({ length: 150 }, (_, i) => ({ id: 'c' + (i + 1), tier: 'small' })) });
    return { a: a && a.cases.length, bDup: b && b.dup, c, d, iap: clean.iap, kept: clean.cases.length };
  });
  check('grantPack: once per transaction, nothing for an unknown bundle or a bad id', r.a === 3 && r.bDup === true && r.c === null && r.d === null, r);
  check('the save keeps only sane transaction ids, and keeps a shelf of 150 cases whole', r.iap.join() === 'ok-1' && r.kept === 150, r);
  await t.context.close();
}

// ---------- 8. Platinum Credits: bought in the app, they buy credits; credits never buy them ----------
{
  const BUCKS = [...PRODUCTS, { id: 'com.joshuaneely.labfighters.bucks.small', price: '1,09 €' }, { id: 'com.joshuaneely.labfighters.bucks.medium', price: '5,49 €' }, { id: 'com.joshuaneely.labfighters.bucks.large', price: '10,99 €' }];
  const t = await open({ store: { products: BUCKS } });
  await E(t.page, () => LF.showScr('home')); await sleep(400);
  await t.page.click('#resbar .tube.bk'); await sleep(900);
  const at = await E(t.page, () => { const r = document.getElementById('shopBucks').getBoundingClientRect(); return { scr: LFUI.H.scr, top: r.top, bottom: r.bottom, h: innerHeight }; });
  check('the + on the Battle page\'s bucks tube opens the Shop at the bucks', at.scr === 'shop' && at.top >= 0 && at.top < at.h * 0.75, at);
  const lab = await E(t.page, () => [...document.querySelectorAll('#shopS .bkp .pk-buy')].map(b => b.textContent.trim()));
  check('app: bucks packs show the App Store\'s prices', lab.join() === '1,09 €,5,49 €,10,99 €', lab);
  const art = await E(t.page, () => LF_CONFIG.exchange.map(o => { const i = document.querySelector(`[data-cx="${o.id}"] .pic`); return i && i.naturalWidth > 0 ? i.src.match(/([\w-]+)\.webp/)[1] : '?'; }));
  check('credits offers: a bigger pile of credits for each, every picture loaded', art.join() === 'cr-s,cr-m,cr-l', art);
  await t.page.click('[data-cx="cr-100"]'); await sleep(300);
  check('without bucks, a credits offer says how many more you need and sells nothing', /50 more Platinum Credits/.test(await toastText(t.page)) && (await pro(t.page)).coins === 260 && !(await E(t.page, () => !!document.querySelector('.sh'))));
  await t.page.click('[data-pack="pack-bucks-m"]');
  await t.page.waitForSelector('.sh [data-v="1"]');
  const sh = await E(t.page, () => ({ h: document.querySelector('.sh h2').textContent, buy: document.querySelector('.sh [data-v="1"]').textContent }));
  check('a bucks pack\'s sheet: how many, and the price', sh.h === '325 Platinum Credits' && /5,49 €/.test(sh.buy), sh);
  await t.page.click('.sh [data-v="1"]');
  await t.page.waitForFunction(() => __store.finished.length === 1, null, { timeout: 4000 }); await sleep(2200);
  const f = await E(t.page, () => __store.finished[0]), q = await pro(t.page), chips = () => E(t.page, () => [...document.querySelectorAll('#resbar .tube:is(.cr,.bk) b')].map(b => b.textContent));
  check('app: buying the Stack of Bucks gives 325 bucks, saved before the App Store is told it\'s done', q.bucks === 325 && q.coins === 260 && f.saved && f.bucks === 325, { bucks: q.bucks, f });
  check('the Shop\'s balances count the bucks in', (await chips()).join() === '260,325', await chips());
  await t.page.click('[data-cx="cr-550"]');
  await t.page.waitForSelector('.sh [data-v="1"]');
  await t.page.click('.sh [data-v="1"]'); await sleep(600); await t.page.waitForFunction(() => !LFUI.credits.cur, null, { timeout: 20000 }); await sleep(300);   // (they fall, then fly up)
  const q2 = await pro(t.page);
  check('250 bucks buy 550 credits', q2.bucks === 75 && q2.coins === 810, { bucks: q2.bucks, coins: q2.coins });
  check('the Shop\'s balances follow', (await chips()).join() === '810,75', await chips());
  await t.page.click('[data-cx="cr-550"]'); await sleep(300);
  check('not enough bucks left: nothing sold', /175 more Platinum Credits/.test(await toastText(t.page)) && (await pro(t.page)).bucks === 75);
  const back = await E(t.page, () => { LFProgress.pro.coins = 99999; const r = LF_CONFIG.exchange.map(o => LFProgress.exchange(o.id)); return { r, bucks: LFProgress.pro.bucks, offers: LF_CONFIG.exchange.every(o => o.coins > 0 && o.bucks > 0), packs: LF_CONFIG.shop.every(i => !i.bucks) }; });
  check('credits never buy bucks: every offer costs bucks, and nothing sold for credits holds bucks', back.offers && back.packs && back.r.slice(1).every(x => x === null) && back.bucks === 25, back);
  await E(t.page, () => __store.listeners.purchase({ tx: '8001', product: 'com.joshuaneely.labfighters.bucks.small' })); await sleep(400);
  check('app: bucks bought outside the Shop (a parent approved) arrive with a message', (await pro(t.page)).bucks === 85 && /60 Platinum Credits/.test(await toastText(t.page)));
  check('bucks: no errors', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 9. the daily deals, the dot on the Shop's button, and the Market's shelves ----------
{
  const t = await open({ coins: 100 });
  await E(t.page, () => LF.showScr('home')); await sleep(400);
  const dot = () => E(t.page, () => !document.getElementById('nvShop').hidden);
  check('a free deal waiting puts a dot on the Shop\'s button', await dot());
  await toShop(t.page);
  const deals = () => E(t.page, () => [...document.querySelectorAll('#shopDeals [data-deal]')].map(b => ({ gone: b.classList.contains('gone'), price: b.querySelector('.key')?.textContent.trim() })));
  const d0 = await deals();
  check('six deals: the first free, the rest for credits', d0.length === 6 && d0[0].price === 'Free' && d0.slice(1).every(d => /^\d+$/.test(d.price)) && !d0.some(d => d.gone), d0);
  check('the clock says when new ones come', /^(\d+h )?\d+m$|^(\d+m )?\d+s$/.test(await E(t.page, () => document.querySelector('[data-left]').textContent)));
  const got = () => E(t.page, () => ({ coins: LFProgress.pro.coins, atoms: Object.values(LF.ob.mats).reduce((a, b) => a + b, 0), cards: Object.assign({}, LF.ob.cards) }));
  const g0 = await got();
  await t.page.click('[data-deal="0"]'); await sleep(500);
  const all = await E(t.page, () => [...document.querySelectorAll('.gain .gi')].filter(e => +getComputedStyle(e).opacity > 0.9).length);
  await sleep(2200);
  const g1 = await got(), kinds = await E(t.page, () => LFProgress.pro.deals.list[0].coins ? 0 : 1);
  check('the free deal is yours in one tap, atoms all at once, and is then ticked off', (g1.coins > g0.coins || g1.atoms > g0.atoms) && (!kinds || all >= 2) && (await deals())[0].gone, { g0: [g0.coins, g0.atoms], g1: [g1.coins, g1.atoms], all });
  check('taken twice, it gives nothing more', await E(t.page, () => { document.querySelector('[data-deal="0"]').click(); return LFProgress.takeDeal(0) === null; }));
  const d1 = await E(t.page, () => { const d = LFProgress.pro.deals.list[1], k = Object.keys(d.cards)[0]; return { k, n: d.cards[k], price: d.price }; });
  await t.page.click('[data-deal="1"]'); await t.page.waitForSelector('.sh [data-v="1"]');
  await t.page.click('.sh [data-v="1"]'); await sleep(2600);
  const g2 = await got();
  check('a card costs its price, and lands on its own construct', g2.coins === g1.coins - d1.price && g2.cards[d1.k] === (g1.cards[d1.k] || 0) + d1.n && (await deals())[1].gone, { d1, was: g1.cards[d1.k], now: g2.cards[d1.k] });
  await E(t.page, () => { LFProgress.pro.coins = 5; LFProgress.save(); LFUI.refresh(); });
  await t.page.click('[data-deal="2"]'); await sleep(250);
  check('without the credits it says how many more', /\d+ more credits needed/.test(await toastText(t.page)) && (await got()).coins === 5 && !(await E(t.page, () => !!document.querySelector('.sh'))));
  const ids = await E(t.page, () => [...document.querySelectorAll('#shopMarket [data-soon]')].map(b => [b.dataset.soon, /coming soon/.test(b.getAttribute('aria-label'))]));
  check('the Market\'s shelves for what comes later, each marked', ids.length >= 6 && ids.every(x => x[1]) && ['arenas', 'skins', 'dances', 'songs', 'backgrounds', 'assets'].every(k => ids.some(x => x[0] === k)), ids);
  const p0 = JSON.stringify(await pro(t.page)); await t.page.click('[data-soon="skins"]'); await sleep(300);
  check('tapping one sells nothing', JSON.stringify(await pro(t.page)) === p0 && !(await E(t.page, () => !!document.querySelector('.sh'))));
  await E(t.page, () => LF.showScr('home')); await sleep(400);
  check('the dot is gone once the free deal is taken', !(await dot()));
  await t.page.reload(); await t.page.waitForFunction(() => window.LF && window.LF.G && LFProgress.pro);
  check('what was taken stays taken after a reload', await E(t.page, () => LFProgress.deals().filter(d => d.gone).length === 2));
  check('deals: no errors', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
