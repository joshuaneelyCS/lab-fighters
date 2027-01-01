// The Shop's three keepers and the Bad Pass at the top of it (js/core/racks.js, js/ui/shop.js, tools/shop/keepers.py).
// Headless, no windows. Usage: node tests/shop-keepers.test.mjs [folder for pictures]   (PLAYWRIGHT_CORE, CHROME_SHELL as in the other tests)
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';
const require = createRequire(import.meta.url), ROOT = path.resolve(new URL('..', import.meta.url).pathname);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || '/Users/joshuaneely/Desktop/umigo-2.0/node_modules/playwright-core');
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const SHOTS = process.argv[2]; if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0, fail = 0; const check = (n, ok, d) => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${n}${ok || d === undefined ? '' : '  — ' + JSON.stringify(d)}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const b = await chromium.launch({ executablePath: EXE, headless: true });
async function open({ bucks = 2000, reduce = false, w = 390, h = 844, old = false } = {}) {
  const c = await b.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: reduce ? 'reduce' : 'no-preference' }), page = await c.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message)); page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED/.test(m.text())) errors.push(m.text()); });
  await page.addInitScript(([bucks, old]) => { if (localStorage.getItem('labfighters')) return; localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: 'Test', sv: 2,
    ob: { v: 9, step: 'done', got: true, won: 5, opened: 5, chest: 0, mats: {}, cards: {}, lvl: {}, own: { spear: 1, wall: 1, crawler: 1 }, bp: {} },
    pro: { v: 2, id: 'keeper-test', tutorial: true, tutorialPaid: true, labMax: 3, rp: 400, xp: 700, coins: 5000, bucks, looks: { v: 1, own: [], fresh: [], first: 0, tip: '' }, ...(old ? {} : { cosmetics: { v: 2, own: {} } }) } })); }, [bucks, old]);
  await page.goto(pathToFileURL(path.join(ROOT, 'index.html')).href); await page.waitForFunction(() => window.LF && LF.G && window.LFUI); await page.evaluate(() => LF.showScr('shop')); await sleep(700);
  return { c, page, errors };
}
try {
  const { c, page, errors } = await open(), E = (f, a) => page.evaluate(f, a);
  // ---------- what can be on the shelves ----------
  const all = await E(async () => {
    const kinds = [...LFRacks.LOOKS, ...LFRacks.LAB], out = { bad: [], n: 0, free: [], twice: [] };
    for (const kind of kinds) for (const id of LFRacks.goods(kind)) {
      out.n++; const pic = kind === 'song' ? 'media/vinyl/record.webp' : kind === 'skin' ? `media/social/stand-${id}.webp` : `media/shop/goods/${kind}-${id}.webp`, i = new Image(); i.src = pic;
      if (!await i.decode().then(() => i.naturalWidth > 90, () => false)) out.bad.push(pic); if (!(LFRacks.price(kind, id) > 0)) out.free.push(kind + ':' + id);
      if (LFRacks.LOOKS.includes(kind) && LFRacks.price(kind, id) !== LFLooks.price(kind, id)) out.twice.push(kind + ':' + id);
    }
    return out;
  });
  check('everything a keeper can sell has its picture and a price', all.n > 60 && !all.bad.length && !all.free.length, all);
  check('a look costs here what it costs in Customize', !all.twice.length, all.twice);
  const list = () => E(() => LFProgress.racks()), L = await list(), flat = l => l.flatMap(k => k.sells);
  const shelf = await E(() => LF_CONFIG.keepers.shops.map(k => k.shelf.flat()));
  check('each keeper has a full shelf, every place holding its own kind of thing, none of it yours', L.length === 3 && L.every((k, i) => k.sells.length === 6 && k.sells.every((g, j) => shelf[i][j].split('|').includes(g.kind) && !g.own)), L);
  check('nothing twice, and nothing that comes with a suit, belongs to a clearance or is the maker\'s own', new Set(flat(L).map(g => g.key)).size === 18 && await E(() => LFRacks.goods('skin').every(id => { const s = LF_CONFIG.skins.find(s => s.id === id); return !s.pass && !s.dev && !s.lab; }) && LFRacks.goods('floor').every(id => !LFCosmetics.byPart('floor', id).unlock.skin)));
  check('the suits only the Shop sells are Beau\'s', await E(() => LF_CONFIG.skins.filter(s => s.shop).map(s => s.id).join()) === 'rubber,splat,chrome' && await E(() => ['rubber', 'splat', 'chrome'].every(id => LFRacks.goods('skin').includes(id))));
  // ---------- new at midnight ----------
  const days = await E(() => { const p = JSON.parse(JSON.stringify(LFProgress.pro)), D = 864e5, now = Date.now(), at = n => { LFRacks.today(p, new Date(now + n * D)); return JSON.stringify(p.racks.list); }, a = at(0), b = at(0), c = at(1), d = at(2); return { same: a === b, next: a !== c && c !== d }; });
  check('the same all day, new things the next', days.same && days.next, days);
  const drift = await E(() => { const p = JSON.parse(JSON.stringify(LFProgress.pro)), k = p.racks.list.beau[0]; p.racks.list.beau[0] = 'skin:nosuch'; LFRacks.today(p); return p.racks.list.beau.includes('skin:nosuch'); }); check('something no longer sold is never left on the shelf', !drift);
  const dirty = await E(() => { const p = LFSave.clean({ tutorial: true, racks: { day: 'x', list: { beau: ['skin:red', 5, '<b>', 'skin:red'], evil: ['a:b'] } } }); return p.racks; }); check('a damaged record is cleaned', JSON.stringify(dirty) === '{"day":0,"list":{"beau":["skin:red"]}}', dirty);
  // ---------- buying ----------
  const drawn = await E(() => [...document.querySelectorAll('.gd')].map(b => b.dataset.rack).join()); check('they stand in the Shop as listed, row by row', drawn === flat(L).map(g => g.key).join(), drawn);
  for (const kind of ['skin', 'song', 'dance', 'railing']) {
    const g = flat(await list()).find(g => g.kind === kind), was = await E(() => LFProgress.bucks());
    await E(q => document.querySelector(q).scrollIntoView({ block: 'center' }), `[data-rack="${g.key}"]`); await sleep(150); await page.tap(`[data-rack="${g.key}"]`); await page.waitForSelector('.sh.buy [data-v="1"]'); await sleep(500);
    const s = await E(() => { const s = document.querySelector('.sh.buy'); return { price: s.querySelector('[data-v="1"]').textContent.trim(), live: !!s.querySelector('.stg .lkx'), pic: !!s.querySelector('.stg .pic') }; }); if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `buy-${kind}.png`) });
    await page.tap('.sh.buy [data-v="1"]'); await sleep(700);
    const a = await E(([kind, id, key]) => ({ bucks: LFProgress.bucks(), has: LFRacks.has(kind, id, LFProgress.pro), saved: JSON.parse(localStorage.getItem('labfighters')).pro.bucks, tile: document.querySelector(`[data-rack="${key}"]`).classList.contains('own'), again: LFProgress.takeRack(key), stands: LFProgress.racks().some(k => k.sells.some(g => g.key === key)), look: LFProgress.pro.looks.first }), [kind, g.id, g.key]);
    check(`${kind}: its sheet shows ${kind === 'railing' ? 'its picture' : 'it live'} and its price; bought, it is yours, paid for once, saved, and marked on the shelf it still stands on`, s.price === String(g.price) && (kind === 'railing' ? s.pic : s.live) && a.bucks === was - g.price && a.saved === a.bucks && a.has && a.tile && a.again === null && a.stands && a.look === 0, { g, s, a, was });
    await sleep(900);
  }
  const own = await E(() => { const k = LFProgress.racks()[0].sells.find(g => g.own); return { wear: LFProgress.setSkin(k.id), kept: LFSave.clean(JSON.parse(JSON.stringify(LFProgress.pro))).skin === k.id }; }); check('a suit bought can be worn, and is still there after a restart', own.wear && own.kept, own);
  await E(() => { LFProgress.pro.bucks = 1; LFProgress.save(); LFUI.refresh(); }); await sleep(300); const poor = flat(await list()).find(g => !g.own);
  await E(q => document.querySelector(q).scrollIntoView({ block: 'center' }), `[data-rack="${poor.key}"]`); await sleep(150); await page.tap(`[data-rack="${poor.key}"]`); await sleep(900);
  check('too few Platinum Credits: nothing is bought, and it takes you to where they are sold', await E(k => { const r = document.getElementById('shopBucks').getBoundingClientRect(); return LFProgress.bucks() === 1 && LFProgress.takeRack(k) === null && r.top < innerHeight && !document.querySelector('.sh.buy'); }, poor.key));
  // ---------- how it stands: names and keys inside their shelf, keepers alive only where they are seen ----------
  const seen = async id => { await E(id => document.querySelector(`[data-bot="${id}"]`).scrollIntoView({ block: 'center' }), id); return page.waitForFunction(id => new RegExp(`k-${id}-bot`).test(document.querySelector(`[data-bot="${id}"]`).src), id, { timeout: 15000 }).then(() => true, () => false); };
  const moves = []; for (const id of ['beau', 'dizzy', 'brick']) { moves.push(await seen(id)); if (SHOTS) await page.screenshot({ path: path.join(SHOTS, `${id}.png`) }); }
  check('each keeper moves once you see them', moves.every(Boolean), moves);
  await E(() => { document.querySelector('#shopS .pbody').scrollTop = 0; }); check('and stands still again out of sight', await page.waitForFunction(() => [...document.querySelectorAll('[data-bot]')].filter(b => /-bot\./.test(b.src)).length === 0, null, { timeout: 6000 }).then(() => true, () => false), await E(() => [...document.querySelectorAll('[data-bot]')].map(b => b.src.split('/').pop())));
  await seen('dizzy'); await E(() => LF.showScr('home')); await sleep(1800); check('or once you leave the Shop', await E(() => [...document.querySelectorAll('[data-bot]')].every(b => /-still\./.test(b.src))));
  // ---------- the pass at the top ----------
  await E(() => { LFProgress.pro.bucks = 400; LFProgress.save(); LF.showScr('shop'); }); await sleep(500);
  const top = await E(() => { const R = q => document.querySelector(q).getBoundingClientRect(), g = LFPass.gives('b', LFProgress.pro), n = [...document.querySelectorAll('.ps-g b')].map(b => b.textContent.replace(/,/g, '')).join(), a = R('.ps-a'); return { first: document.querySelector('#shopS section').contains(document.querySelector('.ps')), n, want: [g.coins, g.bucks, g.cards.Standard, g.cards.Variant, g.cards.Prime, g.cards.Hyper].join(), wide: a.left <= 1 && a.right >= innerWidth - 1, key: document.querySelector('.ps .key').textContent.trim() }; });
  check('the Bad Pass comes first: its art right across, what it pays at your level, and its price', top.first && top.wide && top.n === top.want && top.key === String(await E(() => LF_CONFIG.pass.price)), top);
  if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'pass.png') });
  await page.tap('.ps .key'); await page.waitForSelector('.sh [data-v="1"]', { timeout: 6000 }); check('its price opens the pass itself, asking first', await E(() => LF.scr === 'pass' && /^Unlock the Bad Pass/.test(document.querySelector('.sh [data-v="1"]').getAttribute('aria-label')) && !LFProgress.pro.pass.own));
  await sleep(300); await E(() => document.querySelector('.sh [data-v="1"]').click()); await sleep(500); await E(() => { document.querySelectorAll('.sh').forEach(s => s.remove()); LF.showScr('shop'); }); await sleep(600);
  check('bought, it says Open there, and still shows what is in it', await E(() => LFProgress.pro.pass.own && document.querySelector('.ps').classList.contains('own') && document.querySelector('.ps .key').textContent.trim() === 'Open' && document.querySelectorAll('.ps-g>span').length === 6));
  check('no errors', !errors.length, errors); await c.close();
  // ---------- every width: nothing off its shelf ----------
  for (const [w, h] of [[320, 568], [375, 667], [430, 932], [820, 1180]]) {
    const o = await open({ w, h }), long = await o.page.evaluate(() => {        // (the longest names there are, all at once)
      const L = [...LFRacks.LOOKS, ...LFRacks.LAB].flatMap(k => LFRacks.goods(k).map(id => [k + ':' + id, LFRacks.name(k, id)])).sort((a, b) => b[1].length - a[1].length).slice(0, 18).map(x => x[0]), R = LFProgress.pro.racks; ['beau', 'dizzy', 'brick'].forEach((k, i) => { R.list[k] = L.slice(i * 6, i * 6 + 6); }); LFUI.refresh(); return L.length; }), r = await o.page.evaluate(() => { const R = e => e.getBoundingClientRect(), T = e => { const g = document.createRange(); g.selectNodeContents(e); return g.getBoundingClientRect(); }, bad = [];
      for (const g of document.querySelectorAll('.gd')) { const b = R(g), n = T(g.querySelector('.nm')), k = R(g.querySelector('.key')), p = R(g.querySelector('.pic')), lip = b.top + b.height * 0.632; if (n.left < b.left || n.right > b.right) bad.push(g.dataset.rack + ' name wide'); if (n.top < lip - 2) bad.push(g.dataset.rack + ' name over the edge'); if (n.bottom > k.top + 5) bad.push(g.dataset.rack + ' name on its key'); if (k.bottom > b.bottom + 1) bad.push(g.dataset.rack + ' key low'); if (p.top < b.top - 1) bad.push(g.dataset.rack + ' high'); }
      for (const h of document.querySelectorAll('.kh')) { const s = R(h.closest('section')), k = R(h.querySelector('.kh-b')), q = h.parentElement.previousElementSibling; if (k.top < s.top - 1) bad.push('a keeper over what is above'); if (Math.abs(R(h).bottom - R(h.nextElementSibling).top) > 1.6) bad.push('a gap under a sign'); }
      return { bad, side: document.querySelector('#shopS .pbody').scrollWidth - innerWidth }; });
    check(`${w} wide: every thing on its shelf, its name and price under it, the keepers in their own shop`, long === 18 && !r.bad.length && r.side <= 1 && !o.errors.length, { ...r, errors: o.errors }); await o.c.close();
  }
  // ---------- less motion, and a player from before ----------
  const q = await open({ reduce: true, old: true }); await q.page.evaluate(() => document.querySelector('[data-bot="beau"]').scrollIntoView()); await sleep(900);
  const v = await q.page.evaluate(() => ({ still: [...document.querySelectorAll('[data-bot]')].every(b => /-still\./.test(b.src)), brick: LFProgress.racks()[2].sells.every(g => g.own), all: LFCosmetics.items().filter(i => !i.unlock.skin).every(i => LFCosmetics.owned(i.id)) }));
  check('less motion: the keepers stand still', v.still); check('whoever played before the lab items were for sale keeps them all: Brick\'s shelf says so', v.brick && v.all, v); await q.c.close();
} catch (e) { fail++; console.log('FAIL  the run itself —', e.stack || e); }
await b.close(); console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
