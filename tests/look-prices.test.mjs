// What you haven't got in Customize, for Platinum Credits (LF_CONFIG.looks.prices; js/core/looks.js, js/progress.js lookOffer and buyLook; js/ui/station.js):
// a tap tries it on, its price comes up beside Done, and the price buys it. Chrome's headless shell (on the GPU, no windows), real touch taps.
//   node tests/look-prices.test.mjs [folder for pictures]
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath, pathToFileURL } from 'node:url';
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href, SHOTS = process.argv[2] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' && !ok ? '  — ' + JSON.stringify(detail) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms)), errors = [];
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist', '--autoplay-policy=no-user-gesture-required'] });

// a new player with so many Platinum Credits, on Home, Customize open
async function open(bucks, { w = 390, h = 844, reduce = false, station = true } = {}) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: reduce ? 'reduce' : 'no-preference' }), p = await ctx.newPage();
  await ctx.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort()); p.on('pageerror', e => errors.push(String(e)));
  await p.goto(URL_ + '?av=1'); await p.waitForFunction(() => window.LF && LF.G && typeof HOMEBOT !== 'undefined' && window.LFUI && LFUI.station);
  await p.evaluate(n => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); LFProgress.pro.looks.tip = ''; LFProgress.dev.resetLooks(); LFProgress.pro.bucks = 0; LFProgress.dev.addBucks(n); LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove());
    window.SND = []; const H = LFUI.H, a = H.play, t = H.toast; H.play = (k, o) => { SND.push(k); return a(k, o); }; H.toast = m => { SND.push('toast: ' + m); return t(m); }; }, bucks);
  const E = (f, a) => p.evaluate(f, a), until = (f, a, ms = 9000) => p.waitForFunction(f, a, { timeout: ms }).then(() => true, () => false);
  const tap = async q => { await E(q => { const e = document.querySelector(q), r = e.closest('.st-items'); if (r) r.scrollLeft = e.offsetLeft - (r.clientWidth - e.offsetWidth) / 2; }, q); await sleep(80); await p.touchscreen.tap(...await E(q => { const r = document.querySelector(q).getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; }, q)); };
  const tab = async n => { await tap(`.st-tab[data-tab="${n}"]`); await sleep(420); }, it = id => `.st-it[data-id="${id}"]`, shot = async n => { if (SHOTS) await p.screenshot({ path: path.join(SHOTS, n + '.png') }); };
  const into = async () => { await tap('#stArm'); return until(() => LFUI.station.state().t > 2.6); };
  if (station) { await E(() => LFUI.station.ready(true)); await until(() => LFUI.station.state().out > .97); await into(); }
  const st = () => E(() => { const s = LFUI.station.state(), k = document.querySelector('.st-buy'), P = LFProgress.pro; return { open: s.open, tried: s.tried, skin: s.skin, move: s.move, song: s.song, card: s.card, painting: s.painting, key: k && !k.hidden ? k.textContent.trim() : null, poor: !!k && k.classList.contains('poor'), bucks: P.bucks, wears: [P.skin, P.cele, P.song, P.look.card || '', P.look.entrance || '', LFCine.worn().join('+')].join() }; });
  return { ctx, p, E, until, tap, tab, it, shot, st, into };
}
const NEW = 'classic,flex,,,,showoff';

// ---------- 1. the rules ----------
async function rules() {
  const { ctx, E } = await open(0, { station: false });
  const all = await E(() => { const o = {}; for (const [kind, ids] of Object.entries({ skin: LF_CONFIG.skins.map(s => s.id), dance: LFAvatar.CELEBRATIONS.map(c => c.id), song: LF_CONFIG.songs.map(s => s.id), card: LFCards.list().map(c => c.id), entrance: Object.keys(LFPresent.ENTRANCES), victory: LFCine.list().map(c => c.id) })) o[kind] = ids.map(id => [id, LFProgress.lookOffer(kind, id)]); return o; });
  const free = Object.entries(all).flatMap(([k, L]) => L.filter(([, d]) => !d).map(([id]) => k + ':' + id)), paid = Object.values(all).flat().filter(([, d]) => d).map(([, d]) => d.n);
  check('everything in Customize is for sale but what everyone has, and the maker\'s own suit', free.sort().join() === 'card:concrete,dance:flex,entrance:guard,skin:classic,skin:dev,song:bass-house,victory:showoff', free);
  check('at a price of its own: from 100 to 800, not all the same', paid.every(n => n >= 100 && n <= 800 && n % 50 === 0) && new Set(paid).size >= 8, paid);
  check('a name nobody knows has no price to pay', await E(() => !LFProgress.lookOffer('dance', 'nope') && !LFProgress.lookOffer('skin', 'nope') && !LFProgress.buyLook('skin', 'dev') && !LFProgress.buyLook('dance', 'flex')));
  const no = await E(() => { LFProgress.dev.addBucks(149); const r = LFProgress.buyLook('dance', 'wiggle'); return { r, n: LFProgress.pro.bucks, has: LFLooks.has('dance', 'wiggle') }; });
  check('one Platinum Credit short buys nothing and takes nothing', no.r === null && no.n === 149 && !no.has, no);
  const yes = await E(() => { LFProgress.dev.addBucks(1351); const f = LFProgress.pro.looks.first, L = [['dance', 'wiggle'], ['skin', 'toxic'], ['song', 'bass-battle'], ['victory', 'chill']].map(a => LFProgress.buyLook(...a)), again = LFProgress.buyLook('dance', 'wiggle'); return { cost: L.map(o => o && o.bucks), again, left: LFProgress.pro.bucks, own: LFLooks.has('dance', 'wiggle') && LFProgress.hasSkin('toxic') && LFProgress.songs().includes('bass-battle') && !LFCine.lock('chill'), first: LFProgress.pro.looks.first === f, fresh: LFLooks.fresh() }; });
  check('each is paid for once and is yours; a second time takes nothing', yes.cost.join() === '150,250,250,250' && yes.again === null && yes.left === 600 && yes.own, yes);
  check('a new player\'s first cases still have their sure ones, and nothing bought is marked New!', yes.first && yes.fresh === 0, yes);
  check('no case holds one you bought', await E(() => !LFLooks.left().some(l => l.id === 'wiggle' || l.id === 'bass-battle')));
  check('bought ones are still yours after a save is read back', await E(() => { const p = LFSave.clean ? LFSave.clean(JSON.parse(JSON.stringify(LFProgress.pro))) : LFProgress.pro; return p.skins.includes('toxic') && p.songs.includes('bass-battle') && p.looks.own.includes('dance:wiggle') && p.looks.own.includes('victory:chill'); }));
  // the Bad Pass's colours
  const bp = await E(() => { const P = LFProgress.pro, o = id => JSON.stringify(LFProgress.lookOffer('skin', id)), T = LF_CONFIG.pass.tiers, swap = () => { [T[0][1], T[8][1]] = [T[8][1], T[0][1]]; }, out = [o('graffiti'), o('splat')]; swap(); out.push(o('graffiti')); P.pass.xp = 9 * LF_CONFIG.pass.need; out.push(o('graffiti')); P.pass.own = true; out.push(o('graffiti'), o('chrome')); swap(); P.pass.own = false; P.pass.xp = 0; return out; });
  check('a Bad Pass colour: its own price while its tier is far off, the pass\'s once you are there, and never a price for one you can claim; a suit out of the Shop always has its own', bp.join('|') === '{"n":300,"pass":true}|{"n":500}|{"n":800}|{"n":300,"pass":true}|{"n":0,"pass":true,"claim":true}|{"n":600}', bp);
  await ctx.close();
}

// ---------- 2. tried on and bought: a dance, a record, a Title Card, an entrance ----------
async function buying() {
  const { ctx, p, E, until, tap, tab, it, shot, st } = await open(1000);
  check('with nothing tried on there is only Done', (await st()).key === null && await E(() => document.querySelector('.st-foot').getBoundingClientRect().width > 0 && !document.querySelector('.st-purse.on')));
  await tab('dance'); await tap(it('wiggle')); await sleep(500); let s = await st(); await shot('1-tried');
  check('a tap on a dance you haven\'t got plays it, and keeps nothing', s.tried === 'wiggle' && s.move === 'wiggle' && s.wears === NEW && s.bucks === 1000, s);
  check('its price is beside Done, and what you have at the top', s.key === '150' && !s.poor && await E(() => document.querySelector('.st-purse.on b').textContent === '1,000'), s);
  const L = await E(() => { const r = q => { const b = document.querySelector(q).getBoundingClientRect(); return { l: b.left, r: b.right, t: b.top, b: b.bottom, w: b.width, h: b.height }; }; return { d: r('.st-done'), k: r('.st-buy'), said: document.querySelector('.st-buy').getAttribute('aria-label'), tile: document.querySelector('.st-it[data-id="wiggle"]').getAttribute('aria-label') }; });
  check('both are a thumb big, side by side, on the screen', L.d.r < L.k.l && L.d.h >= 43 && L.k.h >= 43 && L.k.w > 90 && L.d.l > 20 && L.k.r < 370, L);
  check('said aloud too: what it is and what it costs', /Wiggle: 150 Platinum Credits/.test(L.said) && /comes out of cases, or 150/.test(L.tile), L);
  await tap(it('gangnam')); await sleep(120); s = await st(); check('another one: another price', s.tried === 'gangnam' && s.key === '350' && s.move === 'gangnam', s);
  await tap(it('flex')); await sleep(120); s = await st(); check('one of your own: only Done again', s.tried === null && s.key === null && s.move === 'flex' && s.wears === NEW, s);
  await tap(it('wiggle')); await sleep(420); await E(() => { SND.length = 0; }); const at = await E(() => { const r = document.querySelector('.st-buy').getBoundingClientRect(); return [r.x + r.width / 2, r.y + r.height / 2]; });
  await p.touchscreen.tap(...at); await sleep(90); await p.touchscreen.tap(...at); await sleep(120); s = await st(); await shot('2-bought');
  check('the price buys it: paid once, however fast it is tapped twice, and it goes on', s.bucks === 850 && s.wears === 'classic,wiggle,,,,showoff' && s.key === null && s.open && s.move === 'wiggle', s);
  check('with the purchase\'s own sound', (await E(() => SND)).filter(x => x === 'buy').length === 1);
  await sleep(700); check('its lock is gone, and your balance has counted down', await E(q => { const b = document.querySelector(q); return !b.classList.contains('lk') && !b.querySelector('.st-lk') && b.getAttribute('aria-checked') === 'true' && b.getAttribute('aria-label') === 'Wiggle' && document.querySelector('.st-purse b').textContent === '850'; }, it('wiggle')));
  check('the arms go back to its beat, and the balance goes away', await until(() => LFUI.station.state().act === 'snap' && !document.querySelector('.st-purse.on'), null, 5000));
  await tab('music'); await tap(it('bass-battle')); await sleep(200); s = await st(); check('a record you haven\'t got plays', s.song === 'bass-battle' && s.key === '250' && s.wears.split(',')[2] === '', s);
  await tab('card'); s = await st(); check('another tab: the music stops, and its price is gone', !s.song && !s.tried && s.key === null, s);
  await tap(it('manga')); await sleep(900); s = await st(); check('a Title Card goes up behind you', s.card === 'manga' && s.key === '250' && !s.wears.includes('manga'), s);
  await tap('.st-buy'); await sleep(450); s = await st(); check('...and is yours', s.wears === 'classic,wiggle,,manga,,showoff' && s.bucks === 600, s);
  await tab('entrance'); await tap(it('hero')); await sleep(200); s = await st(); check('an entrance is acted out', s.move === 'heroland' && s.key === '250' && s.tried === 'hero', s);
  await tap('.st-done'); check('Done leaves without buying', await until(() => !LFUI.station.state().open) && (await st()).bucks === 600 && (await st()).wears === 'classic,wiggle,,manga,,showoff' && await E(() => !document.querySelector('.st-purse')));
  await ctx.close();
}

// ---------- 3. a colour, and a victory ----------
async function colour() {
  const { ctx, E, until, tap, tab, it, shot, st, into } = await open(1200);
  await tab('dance'); await tab('colour'); await tap(it('red')); await sleep(300); let s = await st();
  check('a colour you haven\'t got is sprayed on', s.skin === 'red' && s.painting && s.key === '150' && s.wears === NEW, s);
  check('...all of it', await until(() => { const s = LFUI.station.state(); return !s.painting && !s.act; })); await shot('3-red');
  await tab('dance'); s = await st(); const mid = s.painting; await shot('4-washing'); check('another tab: it runs off again, and you are in your own', s.skin === 'classic' && !s.tried && await until(() => !LFUI.station.state().painting, null, 3000), { s, mid });
  await tab('colour'); await tap(it('gold')); await until(() => { const s = LFUI.station.state(); return !s.painting && !s.act; }); s = await st();
  check('a clearance\'s colour is for sale before you get there', s.key === '400' && s.skin === 'gold', s);
  await tap('.st-buy'); await sleep(450); s = await st(); check('...and stays on', s.wears.startsWith('gold,') && s.bucks === 800 && s.skin === 'gold' && !s.painting, s);
  await tap(it('blue')); await sleep(500); await tap('.st-done'); check('Done in the middle of trying another: home in your own', await until(() => !LFUI.station.state().open) && await E(() => LFProgress.pro.skin === 'gold' && !document.getElementById('station')));
  await until(() => LFUI.station.state().out > .97); await into();
  // a victory: its film, then its price
  await tab('victory'); await tap(it('punk')); check('a tap on a victory you haven\'t got plays its film', await until(() => !!document.querySelector('.cn-skip'), null, 4000)); await sleep(500); await tap('.cn-skip');
  await until(() => !document.querySelector('.cn-skip')); await sleep(400); s = await st(); check('...and then there is its price', s.tried === 'punk' && s.key === '500' && s.wears.endsWith(',showoff'), s); await shot('5-victory');
  await tap('.st-buy'); await sleep(450); s = await st(); check('...and it joins the ones you wear', s.wears.endsWith(',showoff+punk') && s.bucks === 300, s);
  // the suit the Bad Pass gives at once
  await tab('colour'); await tap(it('graffiti')); await sleep(400); s = await st(); check('Quantum Graffiti: the pass\'s price', s.key === '300' && s.skin === 'graffiti', s);
  await tap('.st-buy'); check('...and the pass itself is what it sells, with all that is in it', await until(() => LF.scr === 'pass' && !!document.querySelector('.bpof .bp-go')) && (await st()).bucks === 300); await shot('6-pass');
  await ctx.close();
}

// ---------- 4. too few Platinum Credits; a small phone; less motion ----------
async function short() {
  const { ctx, E, until, tap, tab, it, shot, st } = await open(40, { w: 320, h: 568 });
  await tab('dance'); await tap(it('yuh')); await sleep(500); const s = await st(); await shot('7-small');
  check('too few: it still plays, its price in red', s.move === 'yuh' && s.key === '350' && s.poor, s);
  check('on the smallest phone both keys fit', await E(() => { const d = document.querySelector('.st-done').getBoundingClientRect(), k = document.querySelector('.st-buy'), r = k.getBoundingClientRect(), i = k.querySelector('.key'); return d.left >= 0 && d.right <= r.left && r.right <= innerWidth && i.scrollWidth <= i.clientWidth + 1; }));
  await tap('.st-buy'); check('its price takes you to where Platinum Credits are sold, and says how many more', await until(() => LF.scr === 'shop') && await E(() => SND.includes('toast: 310 more Platinum Credits needed')) && (await st()).bucks === 40); await sleep(900); await shot('8-shop');
  await ctx.close();
  const c = await open(500, { reduce: true }); await c.tab('dance'); await c.tab('colour'); await c.tap(c.it('green')); await sleep(200); let q = await c.st(); const on = q.skin === 'green' && q.key === '150';
  await c.tab('dance'); q = await c.st(); check('with less motion it goes on and comes off at once', on && q.skin === 'classic' && !q.painting, q); await c.ctx.close();
}
await Promise.all([rules, buying, colour, short].map(f => f().catch(e => check(f.name + ' ran to its end', false, String(e)))));
check('no page errors', !errors.length, errors.slice(0, 3));
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
