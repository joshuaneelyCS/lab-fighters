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

const OB = { v: 10, spec: 'thermal', step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false,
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
// cases bought open there and then, one after another: each title as it comes up, and Collect pressed on it
const collect = async (page, ms = 4000) => {
  const seen = [];
  await page.waitForFunction(() => LF.kit.K.on, null, { timeout: ms }).catch(() => {});
  while (await E(page, () => LF.kit.K.on)) { seen.push(await E(page, () => { const t = window.__t = LF.kit.K.title; return t.filter(Boolean).join(' '); })); await E(page, () => LF.kit.close()); await page.waitForFunction(() => !LF.kit.K.on || LF.kit.K.title !== window.__t, null, { timeout: 4000 }); }
  return seen;
};
// a purchase's sheet: a picture of the thing, how many of it, its price, and an X. No words, no list of what is in it; the odds of a case are behind a small i
const sheetOf = page => E(page, () => { const s = document.querySelector('.sh.buy'), st = s.querySelector('.stg'), r = getComputedStyle(st), y = s.querySelector('[data-v]'), R = e => e.getBoundingClientRect(), x = R(s.querySelector('.x')), c = R(s.querySelector('.card')), p = R(st);
  return { says: s.getAttribute('aria-label'), n: (s.querySelector('.n') || {}).textContent || '', cn: (s.querySelector('.cn') || {}).textContent || '', pic: s.querySelector('.pic').src.match(/([\w-]+)\.webp/)[1], buy: y.textContent.trim(), keys: [...s.querySelectorAll('button')].map(b => b.getAttribute('aria-label') || 'buy').join(),
    round: ['TopLeft', 'TopRight', 'BottomLeft', 'BottomRight'].every(k => parseFloat(r['border' + k + 'Radius']) >= 14), even: Math.abs((p.left - c.left) - (c.right - p.right)) < 1.5 && p.left - c.left >= 6, inside: (i => i.offsetLeft >= -1 && i.offsetLeft + i.offsetWidth <= st.offsetWidth + 1)(s.querySelector('.pic')), x: s.querySelector('.x').offsetWidth >= 40 && x.right < c.right && x.top > c.top, extra: [...s.querySelectorAll('h2,p,li,.atile,.cdi,small')].filter(e => getComputedStyle(e).visibility !== 'hidden').length }; });
const plain = (s, odds) => s.keys === (odds ? 'Close,buy,Case odds' : 'Close,buy') && s.round && s.even && s.inside && s.x && s.extra === 0;
const PRODUCTS = [{ id: 'com.joshuaneely.labfighters.cases.small3', price: '4,49 €', title: 'Advanced Case Duo' }, { id: 'com.joshuaneely.labfighters.cases.large2', price: '5,49 €', title: 'Advanced Case Trio' }];

// every tile holds its picture, its words and its price, whole: nothing cut off, nothing over anything else; and the sections, in order
async function layout(page) {
  return E(page, () => {
    const out = [], R = e => e.getBoundingClientRect(), body = document.querySelector('#shopS .pbody');
    const text = e => { const g = document.createRange(); g.selectNodeContents(e); return g.getBoundingClientRect(); };
    const tiles = [...document.querySelectorAll('#shopS .tl, #shopS .ps')];
    for (const c of tiles) {
      c.scrollIntoView({ block: 'center' });
      const r = R(c), id = c.dataset.item || c.dataset.pack || c.dataset.cx || c.dataset.deal || c.dataset.rack || 'pass', key = c.querySelector('.key');
      for (const n of c.querySelectorAll('.nm,.n,.qs b,.ps-g b')) { if (!n.textContent) continue; const t = text(n); if (n.scrollWidth > n.clientWidth + 1 && getComputedStyle(n).overflow === 'hidden') out.push(`${id}: "${n.textContent}" is cut short`); if (t.left < r.left - 1 || t.right > r.right + 1) out.push(`${id}: "${n.textContent}" sticks out`); if (key && t.bottom > R(key).top + 2 && t.top < R(key).bottom && t.right > R(key).left + 1 && t.left < R(key).right) out.push(`${id}: "${n.textContent}" runs into the price`); }
      if (key) { const k = R(key), t = text(key); if (k.left < r.left - 1 || k.right > r.right + 1 || k.bottom > r.bottom + 2) out.push(`${id}: its key spills out`); if (t.left < k.left - 1 || t.right > k.right + 1) out.push(`${id}: "${key.textContent}" doesn't fit its key`); }
      for (const p of c.querySelectorAll('.pic')) { const t = R(p); if (t.left < r.left - 4 || t.right > r.right + 4) out.push(`${id}: its picture sticks out`); }
    }
    if (body.scrollWidth > body.clientWidth + 1) out.push('the page scrolls sideways');
    body.scrollTop = 0;
    return { out, n: tiles.length, heads: [...document.querySelectorAll('#shopS h2')].map(h => h.textContent), imgs: [...document.querySelectorAll('#shopS img')].filter(i => i.complete && !i.naturalWidth).map(i => i.src) };
  });
}

// ---------- 1. the layout, on small, standard, large and tablet screens ----------
for (const vp of [{ width: 375, height: 667 }, { width: 390, height: 844 }, { width: 430, height: 932 }, { width: 820, height: 1180 }]) {
  const t = await open({ viewport: vp, query: '?dev=1' });
  await toShop(t.page);
  const bad = await layout(t.page);
  check(`${vp.width}×${vp.height}: every tile's picture, words and price are whole, and nothing overlaps`, bad.out.length === 0 && bad.n === 52 && !bad.imgs.length, { out: bad.out, n: bad.n, imgs: bad.imgs });
  if (vp.width === 390) check('the Shop, from the top: the Bad Pass, the crate bundles, the daily deals, the three keepers, cases, class points, Catalysts, credits and Platinum Credits', bad.heads.join() === 'Bad Pass,Daily Deals,Beau\'s Boutique,Dizzy\'s DJ Shop,Brick \'Em and Sons,Cases,Class points,Catalysts,Credits,Platinum Credits', bad.heads);
  await shot(t.page, `shop-${vp.width}`);
  check(`${vp.width}×${vp.height}: no errors`, t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 2. the website: bundles shown, but sold only in the app ----------
{
  const t = await open({ bucks: 100 });
  await toShop(t.page);
  const lab = await E(t.page, () => [...document.querySelectorAll('#shopS .pk-buy')].map(b => b.textContent.trim()));
  check('website: every bundle and bucks pack says "In the app"', lab.length === 8 && lab.every(s => s === 'In the app'), lab);
  await E(t.page, () => { LFProgress.pro.coins = 2600; LFProgress.save(); LFUI.refresh(); });   // (credits are worth a tenth of what they were: Alpha 2.0)
  const p0 = await pro(t.page);
  await t.page.click('[data-pack="pack-advanced3"]', { force: true });   // (aria-disabled: it can't be bought here, but a tap says why)
  await sleep(250);
  check('website: tapping a bundle says where to buy it, and opens nothing', /Sold in the iPhone app/.test(await toastText(t.page)) && !(await E(t.page, () => !!document.querySelector('.sh'))) && (await pro(t.page)).cases.length === p0.cases.length);
  // coin items still work as before
  const gone = () => E(t.page, () => !document.querySelector('.sh:not(.out)'));
  await t.page.click('[data-item="kit-fluid"]'); await t.page.waitForSelector('.sh [data-v="1"]');
  const ks = await sheetOf(t.page); check('a kit\'s sheet: its picture, its price and an X; no name, no atoms, nothing to upgrade, and the picture is round at all four corners', plain(ks) && /^Fluid: 15 points/.test(ks.says) && ks.n === '' && ks.buy === '1,500', ks);
  await t.page.click('.sh .x'); await sleep(250); const byX = await gone();
  await t.page.click('[data-item="kit-fluid"]'); await t.page.waitForSelector('.sh [data-v="1"]'); await t.page.mouse.click(195, 60); await sleep(250);
  check('the X, or a tap outside, puts it away and buys nothing', byX && (await gone()) && (await pro(t.page)).coins === 2600);
  await t.page.click('[data-item="kit-thermal"]');
  await t.page.waitForSelector('.sh [data-v="1"]');
  await t.page.click('.sh [data-v="1"]');
  await sleep(300);
  const kit = await E(t.page, () => ({ lv: LFProgress.level().level, n: LFLevel.price(1500, LFProgress.pro.xp) })), left = (await pro(t.page)).coins;
  check('website: Thermal points cost 1,500 credits, at every level', left === 2600 - kit.n && kit.n === 1500, { left, kit });
  await t.page.click('[data-item="case-small"]');
  await t.page.waitForSelector('.sh [data-v="1"]');
  const cs = await sheetOf(t.page); check('a case\'s sheet is the same, with a small i: no odds until it is tapped', plain(cs, true) && cs.says === 'Small Specimen Case' && cs.buy === '50', cs);
  const before = JSON.stringify(await pro(t.page)), od = async () => { await sleep(260); return E(t.page, () => { const s = document.querySelector('.sh.buy'), V = q => { const e = s.querySelector(q); return !!e && getComputedStyle(e).visibility === 'visible' && +getComputedStyle(e).opacity === 1; }, i = s.querySelector('.oi').getBoundingClientRect(), x = s.querySelector('.x').getBoundingClientRect();
    return { odds: V('.od'), pic: V('.stg>.pic'), on: s.querySelector('.oi').getAttribute('aria-expanded'), says: s.querySelector('.od p').textContent, cells: [...s.querySelectorAll('.od [data-case="small"][data-in]')].map(e => [e.dataset.in, e.querySelector('b').textContent, e.querySelector('small').textContent].join(' ')).join(), price: s.querySelector('[data-v]').textContent.trim(), big: i.width >= 44 && i.height >= 44, level: Math.abs(i.top + i.height / 2 - x.top - x.height / 2) < 1.5 }; }); };
  await sleep(500); const o0 = await od(); await t.page.click('.sh .oi'); const o1 = await od(); await shot(t.page, 'sheet-odds'); await t.page.click('.sh .oi'); const o2 = await od();
  const K = await E(t.page, () => { const c = LF_CONFIG.cases.small, many = n => LFLevel.cards(n, LFProgress.pro.xp), f = ([a, b]) => a === b ? `${a}` : `${a}–${b}`, pc = p => `${+(p * 100).toFixed(1)}%`, has = r => Object.keys(LF.ob.own).some(k => LF.ob.own[k] && LFBalance.of(k).rarity === r); return [...Object.entries(c.cards).filter(([r]) => has(r)).map(([r, d]) => `${r} ${pc(d.p ?? 1)} ${f(d.n.map(many))}`), `elements 100% ${f(c.elements.map(many))}`, ...Object.entries(c.cats).map(([s, n]) => `cat-${s} 100% ${f(n)}`), `coins 100% ${f(c.coins.map(LFProgress.pays))}`, `bucks ${pc(c.bucks.p)} ${f(c.bucks.n)}`].concat(LFUI.looks.odds({ small: 1 }) ? [`look ${pc(LFUI.looks.odds({ small: 1 }).small)} 1`] : []).join(); });
  check('the i shows the odds where the picture was, as the cases are really drawn, with the price still there; tapped again, the picture is back', !o0.odds && o0.pic && o1.odds && !o1.pic && o1.on === 'true' && o1.says === 'Case odds' && o1.cells === K && o1.price === '50' && !o2.odds && o2.pic && o2.on === 'false' && o1.big && o1.level, { o0, o1, o2, K });
  check('looking at the odds buys nothing', JSON.stringify(await pro(t.page)) === before);
  await t.page.click('.sh [data-v="1"]');
  await t.page.waitForFunction(() => LF.kit.K.on, null, { timeout: 1500 });
  const q = await pro(t.page);
  check('a Small Case costs 50 Platinum Credits and no credits, and opens at once: nothing asks, nothing is kept for later', q.bucks >= 50 && q.bucks < 90 && q.coins >= 1100 && q.cases.length === 0 && (await gone()) && (await E(t.page, () => LF.kit.K.title[0])) === 'Small Specimen Case', { bucks: q.bucks, coins: q.coins, cases: q.cases });
  await collect(t.page); await sleep(300);
  check('collected, you are back in the Shop with nothing over it', await E(t.page, () => LFUI.H.scr === 'shop' && document.getElementById('kit').hidden && !document.querySelector('.sh')));
  await E(t.page, () => { LFProgress.pro.bucks = 10; LFProgress.save(); });
  await E(t.page, () => { LFProgress.pro.coins = 99999; LFProgress.save(); LFUI.refresh(); });
  await t.page.click('[data-item="case-large"]');
  await sleep(700);
  const no = await pro(t.page), at = await E(t.page, () => { const b = document.querySelector('#shopBucks').getBoundingClientRect(); return b.top > 0 && b.top < innerHeight / 2; });
  check('a case can\'t be had for credits, however many you have: it says how many Platinum Credits are missing, and goes to them', no.cases.length === 0 && no.coins === 99999 && no.bucks === 10 && /115 more Platinum Credits needed/.test(await toastText(t.page)) && at && !(await E(t.page, () => !!document.querySelector('.sh'))), { toast: await toastText(t.page), at });
  check('every case in the Shop is priced in Platinum Credits or money; the daily deals hold none', await E(t.page, () => [...document.querySelectorAll('#shopS .s-cases .key')].every(k => !k.querySelector('.cr')) && LFProgress.deals().every(d => !d.deal.case)));
  await E(t.page, () => { LFProgress.pro.coins = 10; LFProgress.save(); LFUI.refresh(); });
  await t.page.click('[data-item="kit-biotic"]');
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
  check('dev tools: bundles and bucks packs show the config prices', lab.join() === '$3.99,$4.99,$0.99,$2.99,$4.99,$9.99,$19.99,$49.99', lab);
  await t.page.click('[data-pack="pack-advanced3"]');
  await t.page.waitForSelector('.sh [data-v="1"]');
  const sh = await sheetOf(t.page);
  check('the bundle\'s sheet: its picture, how many crates and credits, and its price', plain(sh, true) && sh.says === 'Advanced Case Trio' && sh.n === '×3' && sh.cn === '+20,000' && sh.pic === 'c-stack3' && sh.buy === '$4.99', sh);
  await shot(t.page, 'sheet-bundle');
  await t.page.click('.sh [data-v="1"]');
  await t.page.waitForFunction(() => LFProgress.pro.iap.length, null, { timeout: 4000 }); await sleep(150);
  const fall = await E(t.page, () => ({ coins: LFProgress.pro.coins, chip: +document.querySelector('#resbar [data-coin] b').textContent.replace(/\D/g, ''), falling: !!document.querySelector('.ct'), cases: LFProgress.pro.cases.length, film: LF.kit.K.on, saved: JSON.parse(localStorage.getItem('labfighters')).pro.coins }));
  check('the Trio\'s 20,000 credits come first: saved at once, and seen falling before your balance has them; its cases wait for that', fall.coins - fall.chip === 20000 && fall.saved === fall.coins && fall.falling && fall.cases === 3 && !fall.film, fall);
  await t.page.waitForFunction(() => LF.kit.K.on, null, { timeout: 20000 });
  const q = await pro(t.page);
  check('dev tools: buying the Advanced Case Trio then opens the first of its 3 cases, saved before its film', q.cases.length === 2 && q.cases[0].tier === 'advanced' && q.cases[0].src === 'store' && q.coins >= 20500 && q.iap.length === 1, { cases: q.cases, coins: q.coins, iap: q.iap });
  await shot(t.page, 'bundle-bought');
  const all = await collect(t.page); await sleep(300); const q1 = await pro(t.page);
  check('then the others, and that is all: nothing is left to open', all.join() === [1, 2, 3].map(i => `Advanced Specimen Case ${i}/3`).join() && q1.cases.length === 0 && q1.coins >= 21500 && !(await E(t.page, () => !!document.querySelector('.sh'))), { all, coins: q1.coins });
  check('dev tools: no errors', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 4. the iPhone app with the App Store (the fake StoreKit plugin) ----------
{
  const t = await open({ store: { products: PRODUCTS } });
  await toShop(t.page);
  const lab = await E(t.page, () => [...document.querySelectorAll('#shopS .pk-buy')].map(b => b.textContent.trim()));
  check('app: prices come from the App Store, in the player\'s currency; packs it doesn\'t sell yet say Soon', lab.join() === '4,49 €,5,49 €' + ',Soon'.repeat(6), lab);
  const calls = await E(t.page, () => __store.calls.map(c => c[0]));
  check('app: at start it asks for prices and for unfinished purchases', calls.includes('products') && calls.includes('pending'), calls);
  await t.page.click('[data-pack="pack-advanced2"]');
  await t.page.waitForSelector('.sh [data-v="1"]');
  await t.page.click('.sh [data-v="1"]');
  await t.page.waitForFunction(() => __store.finished.length === 1, null, { timeout: 4000 });
  const f = await E(t.page, () => __store.finished[0]);
  check('app: it was saved before the App Store was told it\'s done', f.saved && f.cases === 2, f);
  const both = await collect(t.page, 20000); await sleep(300);   // (its 10,000 credits fall first)
  check('app: the 2 Advanced Cases bought open one after the other', both.length === 2 && both.every((s, i) => s === `Advanced Specimen Case ${i + 1}/2`) && (await pro(t.page)).cases.length === 0, both);
  // cancelled at the App Store's sheet: nothing changes, nothing complains
  await E(t.page, () => { __store.cfg.next = { status: 'cancelled' }; });
  await t.page.click('[data-pack="pack-advanced3"]');
  await t.page.waitForSelector('.sh [data-v="1"]');
  await t.page.click('.sh [data-v="1"]');
  await sleep(500);
  check('app: cancelling at the App Store gives nothing and opens nothing', (await pro(t.page)).cases.length === 0 && !(await E(t.page, () => !!document.querySelector('.sh') || LF.kit.K.on)));
  // failed: says so, nothing given
  await E(t.page, () => { __store.cfg.next = { status: 'failed', message: 'network' }; });
  await t.page.click('[data-pack="pack-advanced3"]');
  await t.page.waitForSelector('.sh [data-v="1"]');
  await t.page.click('.sh [data-v="1"]');
  await sleep(500);
  check('app: a failed purchase says you weren\'t charged and gives nothing', /weren't charged/.test(await toastText(t.page)) && (await pro(t.page)).cases.length === 0 && !(await E(t.page, () => LF.kit.K.on)));
  // Ask to Buy: pending now, approved later (a "purchase" event)
  await E(t.page, () => { __store.cfg.next = { status: 'pending' }; });
  await t.page.click('[data-pack="pack-advanced3"]');
  await t.page.waitForSelector('.sh [data-v="1"]');
  await t.page.click('.sh [data-v="1"]');
  await sleep(500);
  check('app: Ask to Buy says it\'s waiting for approval', /approv/.test(await toastText(t.page)) && (await pro(t.page)).cases.length === 0);
  await E(t.page, () => { __store.cfg.next = null; __store.listeners.purchase({ tx: '7001', product: 'com.joshuaneely.labfighters.cases.large2' }); });
  await t.page.waitForFunction(() => /arrived/.test((document.querySelector('.toast,#toast') || {}).textContent || ''), null, { timeout: 4000 }).catch(() => {}); const says = await toastText(t.page); await t.page.waitForFunction(() => LF.kit.K.on, null, { timeout: 20000 }); const late = await collect(t.page);
  check('app: once approved, the bundle arrives on its own, with a message, and its 3 Advanced Cases open together by themselves', late.join() === '3 Advanced Cases' && (await pro(t.page)).cases.length === 0 && /arrived/.test(says) && (await E(t.page, () => __store.finished.some(x => x.tx === '7001' && x.saved))), { late, says });
  await E(t.page, () => __store.listeners.purchase({ tx: '7001', product: 'com.joshuaneely.labfighters.cases.large2' }));
  await sleep(900);
  check('app: the same purchase delivered twice is handed out once', (await pro(t.page)).cases.length === 0 && !(await E(t.page, () => LF.kit.K.on)));
  // ones already there (the app closed between two of a bundle, or from before cases opened by themselves): never in a match, then on Home, one film for each kind
  await E(t.page, () => { LF.showScr('arena'); for (const k of ['small', 'large', 'small', 'small']) LFProgress.grantCase(k, 'store'); LFProgress.save(); LFUI.openLeft(); }); await sleep(900);
  const held = await E(t.page, () => !LF.kit.K.on && LFProgress.pro.cases.length === 4); await E(t.page, () => LF.showScr('home'));
  const rest = await collect(t.page); await sleep(600);
  check('cases left from before open by themselves once you are back on Home, all of a kind together, and not in a match', held && rest.join() === '3 Small Cases,Large Specimen Case' && (await pro(t.page)).cases.length === 0 && !(await E(t.page, () => LF.kit.K.on)), { held, rest });
  check('app: no errors', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 5. the app closed mid-purchase: the unfinished purchase comes back on the next launch ----------
{
  const t = await open({ store: { products: PRODUCTS, pending: [{ tx: '9001', product: 'com.joshuaneely.labfighters.cases.large2' }, { tx: '9002', product: 'com.example.someone-else' }] } });
  await sleep(300);
  const q = await pro(t.page);
  const fin = await E(t.page, () => __store.finished.map(f => f.tx)), opens = await collect(t.page, 15000);
  check('next launch: the unfinished purchase is handed out and then finished, and its 3 Advanced Cases open by themselves', opens.join() === '3 Advanced Cases' && q.iap.includes('9001') && fin.includes('9001') && (await pro(t.page)).cases.length === 0, { opens, fin });
  check('next launch: a purchase that isn\'t one of ours is left alone (not finished)', !fin.includes('9002'));
  // the App Store hands it back again anyway (say finish never reached it): still paid only once
  await E(t.page, () => { __store.cfg.pending = [{ tx: '9001', product: 'com.joshuaneely.labfighters.cases.large2' }]; __store.keep(); });
  await t.page.reload();
  await t.page.waitForFunction(() => window.LF && window.LF.G);
  await sleep(1500);
  check('a purchase handed back twice is never paid twice (saved across the reload)', (await pro(t.page)).cases.length === 0 && !(await E(t.page, () => LF.kit.K.on)));
  check('next launch: no errors', t.errors.length === 0, t.errors.join(' | '));
  await t.context.close();
}

// ---------- 6. an app build from before the plugin ----------
{
  const t = await open({ store: 'old' });
  await toShop(t.page);
  const lab = await E(t.page, () => [...document.querySelectorAll('#shopS .pk-buy')].map(b => b.textContent.trim()));
  check('an older app build says "Update app" and explains on tap', lab.every(s => s === 'Update app'));
  await t.page.click('[data-pack="pack-advanced2"]', { force: true });
  await sleep(250);
  check('an older app build: tapping says to update in TestFlight', /TestFlight/.test(await toastText(t.page)));
  await t.context.close();
}

// ---------- 7. the save keeps purchases honest ----------
{
  const t = await open();
  const rb = await E(t.page, () => { const a = LFProgress.grantPack('pack-bucks-s', 'b-1'), b = LFProgress.grantPack('pack-bucks-s', 'b-1'); return { a: a && a.bucks, cases: a && a.cases.length, dup: b && b.dup, bucks: LFProgress.pro.bucks }; });
  check('grantPack: a bucks pack gives its bucks once per transaction, and no cases', rb.a === 100 && rb.cases === 0 && rb.dup === true && rb.bucks === 100, rb);
  const r = await E(t.page, () => {
    const had = LFProgress.pro.coins, a = LFProgress.grantPack('pack-advanced2', 'abc123'), b = LFProgress.grantPack('pack-advanced2', 'abc123'), got = LFProgress.pro.coins - had, c = LFProgress.grantPack('pack-nope', 'x1'), d = LFProgress.grantPack('pack-advanced2', '<bad id>');
    const clean = LFSave.clean({ iap: ['ok-1', 42, '<script>', 'x'.repeat(80)], cases: Array.from({ length: 150 }, (_, i) => ({ id: 'c' + (i + 1), tier: 'small' })) });
    return { a: a && a.cases.length, got, bDup: b && b.dup, c, d, iap: clean.iap, kept: clean.cases.length };
  });
  check('grantPack: once per transaction, nothing for an unknown bundle or a bad id', r.a === 2 && r.got === 10000 && r.bDup === true && r.c === null && r.d === null, r);
  check('the save keeps only sane transaction ids, and keeps a shelf of 150 cases whole', r.iap.join() === 'ok-1' && r.kept === 150, r);
  await t.context.close();
}

// ---------- 8. Platinum Credits: six packs, bought in the app; they buy credits; credits never buy them ----------
const PID = 'com.joshuaneely.labfighters.bucks.', EUR = ['1,09 €', '3,49 €', '5,49 €', '10,99 €', '21,99 €', '54,99 €'];
const SIX = [['small', 'Stack', 100, '$0.99'], ['smallplus', 'Sample Rack', 350, '$2.99'], ['medium', 'Specimen Tray', 650, '$4.99'], ['large', 'Containment Case', 1400, '$9.99'], ['xlarge', 'Cargo Pallet', 3000, '$19.99'], ['xxlarge', 'Lab Vault', 8000, '$49.99']];
const sold = (prices = EUR) => [...PRODUCTS, ...SIX.map(([k], i) => ({ id: PID + k, price: prices[i] })).filter(p => p.price)];
const packs = page => E(page, () => [...document.querySelectorAll('#shopS .bkp')].map(b => { const R = e => e.getBoundingClientRect(), a = b.querySelector('.amt'), p = b.querySelector('.pic'), n = b.querySelector('.nm:not(.amt)'), k = b.querySelector('.key'); return { id: b.dataset.pack, amt: a.textContent, name: n.textContent, price: k.textContent.trim(), x: Math.round(R(b).left), y: Math.round(R(b).top), order: R(a).top < R(p).top + 30 && R(p).top < R(n).top && R(n).bottom <= R(k).top + 2, pic: p.complete && p.naturalWidth === 360 && p.naturalHeight === 420, dis: b.disabled, off: b.getAttribute('aria-disabled') === 'true', wait: b.classList.contains('wait') }; }));
// the packs slide up one after another as they come into view: measure them only once they have all landed (a busy Mac is slow at it)
const landed = page => page.waitForFunction(() => ![...document.querySelectorAll('#shopS .bkp')].some(b => b.getAnimations().some(a => a.playState !== 'finished')), null, { timeout: 20000 });
const rows = list => [...new Set(list.map(p => p.y))].map(y => list.filter(p => p.y === y).length).join();
{
  const t = await open({ query: '?dev=1' });
  const cat = await E(t.page, () => LF_CONFIG.packs.filter(p => p.bucks).map(p => [p.product, p.name, p.bucks, p.price, Object.keys(p).sort().join()]));
  check('the catalog: six packs, each with its product, name, amount, US price and picture together', cat.length === 6 && cat.every((c, i) => c[0] === PID + SIX[i][0] && c[1] === SIX[i][1] && c[2] === SIX[i][2] && c[3] === SIX[i][3] && c[4] === 'bucks,id,name,pic,price,product'), cat);
  check('more money buys more for each dollar, all the way up', await E(t.page, () => LF_CONFIG.packs.filter(p => p.bucks).map(p => p.bucks / +p.price.slice(1)).every((v, i, a) => !i || v > a[i - 1])));
  await t.context.close();
}
for (const [w, h, want] of [[320, 568, '2,2,2'], [375, 667, '3,3'], [390, 844, '3,3'], [430, 932, '3,3']]) {
  const t = await open({ viewport: { width: w, height: h }, store: { products: sold() } });
  await toShop(t.page); const bad = (await layout(t.page)).out.filter(s => w >= 375 || /pack-bucks/.test(s));
  await E(t.page, () => LFUI.shop.focus('bucks')); await sleep(1300); await landed(t.page);
  const l = await packs(t.page);
  check(`${w} wide: the packs stand ${want}, how many on top, then the picture, the name, the price; nothing cut off`, rows(l) === want && l.every(p => p.order && p.pic) && !bad.length && l.map(p => p.amt).join(' ') === '100 350 650 1,400 3,000 8,000', { rows: rows(l), bad, l: l.filter(p => !p.order || !p.pic) });
  await shot(t.page, `packs-${w}`); await t.context.close();
}
for (const [name, prices, want] of [['rupiah, as long as they come', ['Rp 19.000', 'Rp 49.000', 'Rp 89.000', 'Rp 179.000', 'Rp 349.000', 'Rp 899.000'], '3,3'], ['Colombian pesos', ['COP 4.900,00', 'COP 14.900,00', 'COP 24.900,00', 'COP 49.900,00', 'COP 99.900,00', 'COP 249.900,00'], '2,2,2']]) {
  const t = await open({ viewport: { width: 375, height: 667 }, store: { products: sold(prices) } });
  await toShop(t.page); const bad = (await layout(t.page)).out.filter(s => /pack-bucks/.test(s)), l = await packs(t.page);
  check(`long prices (${name}) still fit their keys`, !bad.length && rows(l) === want && l.map(p => p.price).join() === prices.join(), { bad, rows: rows(l), prices: l.map(p => p.price) });
  await E(t.page, () => LFUI.shop.focus('bucks')); await sleep(1300); await landed(t.page); await shot(t.page, `packs-long-${want.length}`); await t.context.close();
}
{
  const t = await open({ store: { products: sold([...EUR.slice(0, 5), null]) } });      // the App Store doesn't sell the biggest yet
  await E(t.page, () => LF.showScr('home')); await sleep(400);
  await t.page.click('#resbar .tube.bk'); await sleep(900);
  const at = await E(t.page, () => { const r = document.getElementById('shopBucks').getBoundingClientRect(); return { scr: LFUI.H.scr, top: r.top, bottom: r.bottom, h: innerHeight }; });
  check('the + on the Battle page\'s bucks tube opens the Shop at the bucks', at.scr === 'shop' && at.top >= 0 && at.top < at.h * 0.75, at);
  const l0 = await packs(t.page);
  check('app: the packs show the App Store\'s prices; the one it doesn\'t sell says Soon and is off', l0.map(p => p.price).join() === [...EUR.slice(0, 5), 'Soon'].join() && l0.map(p => p.off).join() === 'false,false,false,false,false,true', l0.map(p => [p.price, p.off]));
  await t.page.click('[data-pack="pack-bucks-xxl"]', { force: true }); await sleep(350);
  check('a pack that isn\'t sold can\'t be bought: it says so', /isn't selling this/.test(await toastText(t.page)) && !(await E(t.page, () => __store.calls.some(c => c[0] === 'buy') || !!document.querySelector('.sh'))));
  const art = await E(t.page, () => LF_CONFIG.exchange.map(o => { const i = document.querySelector(`[data-cx="${o.id}"] .pic`); return i && i.naturalWidth > 0 ? i.src.match(/([\w-]+)\.webp/)[1] : '?'; }));
  check('credits offers: a bigger pile of credits for each, every picture loaded', art.join() === 'cr-s,cr-m,cr-l', art);
  await t.page.click('[data-cx="cr-small"]'); await sleep(300);
  check('without bucks, a credits offer says how many more you need and sells nothing', /50 more Platinum Credits/.test(await toastText(t.page)) && (await pro(t.page)).coins === 260 && !(await E(t.page, () => !!document.querySelector('.sh'))));

  const chips = () => E(t.page, () => [...document.querySelectorAll('#resbar .tube:is(.cr,.bk) b')].map(b => b.textContent).join()), bucks = async () => (await pro(t.page)).bucks;
  const press = async (id, next) => { await E(t.page, n => { __store.cfg.next = n; }, next || null); await t.page.click(`[data-pack="${id}"]`); await t.page.waitForSelector('.sh [data-v="1"]'); await t.page.click('.sh [data-v="1"]'); };
  const idle = () => t.page.waitForFunction(() => !LFStore.busy, null, { timeout: 4000 }), nothing = () => E(t.page, () => [...document.querySelectorAll('#shopS [data-pack]')].every(b => !b.disabled && !b.classList.contains('pk-wait') && b.getAttribute('aria-busy') === 'false'));
  for (const [what, next, says] of [['cancelled', { status: 'cancelled' }, null], ['failed', { status: 'failed', message: 'network' }, /weren't charged/], ['waiting for a parent', { status: 'pending' }, /Waiting for approval\. Your Platinum Credits arrive/]]) {
    await E(t.page, () => { document.getElementById('toast').textContent = ''; }); await press('pack-bucks-l', next); await idle(); await sleep(200);
    const says_ = await toastText(t.page);
    check(`a purchase ${what}: no Platinum Credits, ${says ? 'and it says so' : 'and not a word'}, and every pack can be bought again`, (await bucks()) === 0 && (says ? says.test(says_) : says_ === '') && (await nothing()) && (await E(t.page, () => __store.finished.length)) === 0, { says: says_, bucks: await bucks() });
  }

  await E(t.page, () => { __store.cfg.next = null; });
  await t.page.click('[data-pack="pack-bucks-m"]');
  await t.page.waitForSelector('.sh [data-v="1"]');
  const sh = await sheetOf(t.page);
  check('a pack\'s sheet: its picture, how many, and the price', plain(sh) && sh.says === '650 Platinum Credits' && sh.n === '650' && sh.buy === '5,49 €' && sh.pic === 'pc-tray', sh);
  if (SHOTS) await sleep(700); await shot(t.page, 'sheet-pack');
  await t.page.click('.sh [data-v="1"]'); await t.page.waitForFunction(() => LFStore.busy, null, { timeout: 2000, polling: 5 });
  const mid = await E(t.page, () => ({ all: [...document.querySelectorAll('#shopS [data-pack]')].every(b => b.disabled && b.getAttribute('aria-disabled') === 'true'), wait: [...document.querySelectorAll('#shopS .pk-wait')].map(b => b.dataset.pack).join(), busy: document.querySelector('[data-pack="pack-bucks-m"]').getAttribute('aria-busy') }));
  const second = await E(t.page, async () => (await LFStore.buy('pack-bucks-s')).status);
  check('while it is being bought its key turns, and nothing else can be bought with money', mid.all && mid.wait === 'pack-bucks-m' && mid.busy === 'true' && second === 'busy', { mid, second });
  await t.page.waitForFunction(() => __store.finished.length === 1, null, { timeout: 4000 }); await sleep(2200);
  const f = await E(t.page, () => __store.finished[0]), q = await pro(t.page);
  check('app: buying the Specimen Tray gives 650 Platinum Credits and nothing else, saved before the App Store is told it\'s done', q.bucks === 650 && q.coins === 260 && !q.cases.length && f.saved && f.bucks === 650, { bucks: q.bucks, coins: q.coins, f });
  check('the balance at the top counts them in, and the packs are for sale again', (await chips()) === '260,650' && (await nothing()), await chips());

  // the same transaction, again and again: from the App Store's events, from its list of unfinished ones, and as the answer to another press
  await E(t.page, ([tx, product]) => { for (let i = 0; i < 3; i++) __store.listeners.purchase({ tx, product }); }, [f.tx, PID + 'medium']); await sleep(300);
  await E(t.page, ([tx, product]) => { __store.cfg.pending = [{ tx, product }]; return LFStore.recover(); }, [f.tx, PID + 'medium']); await sleep(200);
  await press('pack-bucks-m', { status: 'ok', tx: f.tx, product: PID + 'medium' }); await idle(); await sleep(400);
  check('the same transaction delivered five more times is paid once, and finished each time', (await bucks()) === 650 && (await chips()) === '260,650' && (await pro(t.page)).iap.filter(x => x === f.tx).length === 1 && (await E(t.page, tx => __store.finished.filter(x => x.tx === tx).length, f.tx)) >= 5, { bucks: await bucks(), chips: await chips() });

  // a parent approves an earlier one of the same pack while another is being bought: both are handed out, once each
  await E(t.page, () => { __store.cfg.next = null; }); await t.page.click('[data-pack="pack-bucks-s"]'); await t.page.waitForSelector('.sh [data-v="1"]'); await t.page.click('.sh [data-v="1"]');
  await t.page.waitForFunction(() => LFStore.busy, null, { timeout: 2000, polling: 5 }); await E(t.page, product => { for (let i = 0; i < 2; i++) __store.listeners.purchase({ tx: '8100', product }); }, PID + 'small'); await idle(); await sleep(2400);
  check('one approved while another of the same is being bought isn\'t lost: both arrive, once each', (await bucks()) === 850 && (await chips()) === '260,850', { bucks: await bucks(), chips: await chips() });
  await E(t.page, () => { document.getElementById('toast').textContent = ''; __store.cfg.next = { status: 'failed' }; }); await t.page.click('[data-pack="pack-bucks-s"]'); await t.page.waitForSelector('.sh [data-v="1"]'); await t.page.click('.sh [data-v="1"]');
  await t.page.waitForFunction(() => LFStore.busy, null, { timeout: 2000, polling: 5 }); await E(t.page, product => __store.listeners.purchase({ tx: '8101', product }), PID + 'small'); await idle(); await sleep(2400);
  check('a purchase whose answer got lost, but which went through, arrives all the same, and nothing says it failed', (await bucks()) === 950 && (await chips()) === '260,950' && !/weren't/.test(await toastText(t.page)), { bucks: await bucks(), says: await toastText(t.page) });

  await t.page.click('[data-cx="cr-medium"]');
  await t.page.waitForSelector('.sh [data-v="1"]');
  await t.page.click('.sh [data-v="1"]'); await sleep(600); await t.page.waitForFunction(() => !LFUI.credits.cur, null, { timeout: 20000 }); await sleep(300);   // (they fall, then fly up)
  const q2 = await pro(t.page);
  const start = 260, cr = await E(t.page, () => ({ lv: LFProgress.level().level, n: LF_CONFIG.exchange[1].coins, tile: document.querySelector('[data-cx="cr-medium"] .nm').textContent }));
  check('250 bucks buy 13,750 credits, whatever your level, as its tile says', cr.n === 13750 && cr.tile === cr.n.toLocaleString('en-US') && q2.bucks === 700 && q2.coins === start + cr.n, { bucks: q2.bucks, coins: q2.coins, cr });
  check('the Shop\'s balances follow', (await chips()) === `${(start + cr.n).toLocaleString('en-US')},700`, await chips());
  const back = await E(t.page, () => { LFProgress.pro.coins = 99999; LFProgress.pro.bucks = 75; const r = LF_CONFIG.exchange.map(o => LFProgress.exchange(o.id)); return { r, bucks: LFProgress.pro.bucks, offers: LF_CONFIG.exchange.every(o => o.coins > 0 && o.bucks > 0), packs: LF_CONFIG.shop.every(i => !i.bucks) }; });
  check('credits never buy bucks: every offer costs bucks, and nothing sold for credits holds bucks', back.offers && back.packs && back.r.slice(1).every(x => x === null) && back.bucks === 25, back);
  await E(t.page, product => { LFUI.refresh(); __store.cfg.next = null; __store.listeners.purchase({ tx: '8001', product }); }, PID + 'small'); await t.page.waitForFunction(() => LFProgress.bucks() === 125, null, { timeout: 4000 }); const before = await chips(), told = await toastText(t.page); await sleep(2400);
  check('app: bucks bought outside the Shop (a parent approved) arrive with a message, and fly to the balance, which waits for them', (await bucks()) === 125 && /100 Platinum Credits/.test(told) && /,25$/.test(before) && /,125$/.test(await chips()), [before, await chips()]);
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
  check('six deals: the first free, the rest for credits', d0.length === 6 && d0[0].price === 'Free' && d0.slice(1).every(d => /^[\d,]+$/.test(d.price)) && !d0.some(d => d.gone), d0);
  check('the clock says when new ones come', /^(\d+h )?\d+m$|^(\d+m )?\d+s$/.test(await E(t.page, () => document.querySelector('[data-left]').textContent)));
  const got = () => E(t.page, () => ({ coins: LFProgress.pro.coins, atoms: Object.values(LF.ob.mats).reduce((a, b) => a + b, 0), cards: Object.assign({}, LF.ob.mats) }));
  const g0 = await got();
  await E(t.page, () => { LFUI.haul.hold = true; }); await t.page.click('[data-deal="0"]'); await sleep(900);
  const all = await E(t.page, () => { const V = LFUI.haul, C = V.cur; if (!C) { V.hold = false; return 0; } V.step(0.5); const n = C.piles.filter(p => p.kind === 'atom' && p.in > 0).length; V.hold = false; C.finish(); return n; });      // (they come down in front of you: js/ui/haul.js)
  await sleep(1600);
  await E(t.page, () => { LFProgress.pro.coins += 5000; LFProgress.save(); LFUI.refresh(); });   // (enough for the next one: a deal costs about a thousand)
  const g1 = await got(), kinds = await E(t.page, () => LFProgress.pro.deals.list[0].coins ? 0 : 1);
  check('the free deal is yours in one tap, atoms all at once, and is then ticked off', (g1.coins > g0.coins || g1.atoms > g0.atoms) && (!kinds || all >= 2) && (await deals())[0].gone, { g0: [g0.coins, g0.atoms], g1: [g1.coins, g1.atoms], all });
  check('taken twice, it gives nothing more', await E(t.page, () => { document.querySelector('[data-deal="0"]').click(); return LFProgress.takeDeal(0) === null; }));
  const d1 = await E(t.page, () => { const d = LFProgress.pro.deals.list[1], k = Object.keys(d.mats)[0]; return { k, n: d.mats[k], price: d.price }; });
  await t.page.click('[data-deal="1"]'); await t.page.waitForSelector('.sh [data-v="1"]');
  await t.page.click('.sh [data-v="1"]'); await sleep(2600);
  const g2 = await got();
  check('class points cost their price, and land in their own class', g2.coins === g1.coins - d1.price && g2.cards[d1.k] === (g1.cards[d1.k] || 0) + d1.n && (await deals())[1].gone, { d1, was: g1.cards[d1.k], now: g2.cards[d1.k] });
  await E(t.page, () => { LFProgress.pro.coins = 5; LFProgress.save(); LFUI.refresh(); });
  await t.page.click('[data-deal="2"]'); await sleep(250);
  check('without the credits it says how many more', /[\d,]+ more credits needed/.test(await toastText(t.page)) && (await got()).coins === 5 && !(await E(t.page, () => !!document.querySelector('.sh'))));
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
