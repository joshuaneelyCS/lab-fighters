// Headless checks for the Social tab (js/ui/social.js): its place on the bar, Practice and Duel a friend moved there
// from the Battle page, Quick duel with the players near you, friends added by code, by link and back automatically,
// challenges accepted and turned down, and the friendly live duel a challenge starts. Phones pretend to be on their own
// networks, so the matchmaking server must run with its test flag: npm run server:dev (ws://127.0.0.1:8799/ws).
// Usage: node tests/social.test.mjs [ws url] [screenshotDir]   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests)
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
const SHOTS = process.argv[3] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
const run = Math.random().toString(36).slice(2, 8);   // this run's own networks: phones from other runs never count as near

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const allErrors = [];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const shot = async (P, name) => { if (SHOTS) await P.page.screenshot({ path: path.join(SHOTS, name + '.png') }); };

// a phone past training (or not), on its own network; net: null for no server at all
async function phone(name, { net = 'home', trained = true, query = '' } = {}) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  await context.addInitScript(u => { localStorage.setItem('lf.online.url', u); }, net ? `${WS}?net=${run}-${net}` : 'off');
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => { errors.push(e.message); allErrors.push(name + ': ' + e.message); });
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_CONNECTION_REFUSED|ERR_FAILED|net::|WebSocket|status of 409/.test(m.text())) { errors.push(m.text()); allErrors.push(name + ': ' + m.text()); } });   // (409: the account has a newer save; js/net/account.js)
  await page.goto(URL_ + query);
  await page.waitForFunction(() => window.LF && window.LF.G && window.LFProgress && LFProgress.pro);
  await page.evaluate(n => { LF.prog.HOST.setName(n); LF_CONFIG.online.duels = true; }, name);   // (this is about duels switched on, whatever js/config.js says today)
  const P = { page, context, errors, name, cdp: await context.newCDPSession(page) };
  if (trained) {
    await page.evaluate(() => LFUI.H.spec.pick('kinetic'));

    await page.waitForFunction(() => !document.getElementById('tdone') && LF.scr === 'home');
  }
  return P;
}
async function tap(P, sel) {          // like a player: scrolled into view if need be, then a real touch
  const r = await P.page.evaluate(s => { const e = document.querySelector(s); if (!e) return null; e.scrollIntoView({ block: 'center', behavior: 'instant' }); const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }, sel);
  if (!r) throw new Error(P.name + ': no ' + sel);
  await P.page.touchscreen.tap(r.x, r.y);
}
const idle = P => P.page.waitForFunction(() => !document.querySelector('.ov,.sh') && !LF.kit.K.on, null, { timeout: 8000 });
async function social(P) { await idle(P); await tap(P, '.nv[data-go="social"]'); await P.page.waitForFunction(() => LF.scr === 'social' && document.querySelector('#socS .soc-acts')); await sleep(350); }
const code = P => P.page.evaluate(() => LFOnline.social.code);
const rows = (P, sec) => P.page.evaluate(s => [...document.querySelectorAll(`#socS ${s} .prow`)].map(r => ({ name: r.querySelector('.nm b').textContent, btn: (r.querySelector('[data-ask]') || {}).textContent || null, off: (r.querySelector('[data-ask]') || {}).disabled || false, dim: r.classList.contains('off') })), sec);
const SKINS = fs.readFileSync(path.join(here, '..', 'js/config.js'), 'utf8').match(/skins: \[([\s\S]*?)\n\s*\],/)[1].match(/id: '(\w+)'/g).map(x => x.slice(5, -1));
const toast = P => P.page.evaluate(() => document.getElementById('toast').textContent);

try {
  const bare = SKINS.flatMap(k => ['bot-', 'stand-'].map(n => n + k)).filter(n => !fs.existsSync(path.join(here, '..', 'media/social', n + '.webp')));
  check('every robot colour has both its pictures: its head, and standing (tools/shop/bots.mjs)', SKINS.length > 12 && !bare.length, bare);

  // ---- 1. the bar, the Battle page and the Social tab, offline ----
  const T = await phone('Tia', { net: null, trained: false });
  const navT = await T.page.evaluate(() => { LF.prog.HOST.navUI(); return [...document.querySelectorAll('.nv')].map(b => b.dataset.go + (b.classList.contains('lk') ? ':locked' : '')); });
  check('the bar has five tabs, Social last', navT.map(q => q.split(':')[0]).join() === 'sandbox,build,home,shop,social', navT.join());
  const lk = navT[4].endsWith(':locked'); if (!lk) await idle(T); await tap(T, '.nv[data-go="social"]'); await sleep(500);   // (locked while there is training to do; there is none for now)
  check('a new player\'s Social tab opens, unless it is locked for training', await T.page.evaluate(() => LF.scr === 'social') === !lk, { lk });
  await T.context.close();

  const O = await phone('Oli', { net: null });
  const hub = await O.page.evaluate(() => ({ practice: !!document.querySelector('#hub [data-act="practice"]'), duel: !!document.querySelector('#hub [data-act="duel"]'), battle: !!document.querySelector('#hub [data-act="battle"]') }));
  check('the Battle page keeps BATTLE but no longer Practice or Duel a friend', hub.battle && !hub.practice && !hub.duel, hub);
  await social(O);
  const so = await O.page.evaluate(() => ({ cur: document.querySelector('.nv[aria-current="page"]')?.dataset.go, acts: [...document.querySelectorAll('#socS .soc-acts [data-act]')].map(b => b.textContent.trim()),
    quick: document.querySelector('#socS .soc-near h2').textContent, empty: document.querySelector('#socS .soc-near .empty')?.textContent, add: !!document.querySelector('#socS [data-act="add"]'),
    hl: getComputedStyle(document.getElementById('nvHl')).getPropertyValue('--x').trim(), navW: [...document.querySelectorAll('.nv')].map(b => Math.round(b.getBoundingClientRect().width)),
    fit: [...document.querySelectorAll('.nv span')].every(s => s.scrollWidth <= s.parentNode.clientWidth) }));
  check('Social shows Duel a friend and Practice, Quick duel and an Add button', so.cur === 'social' && so.acts.join() === 'Duel a friend,Practice' && /Quick duel/.test(so.quick) && so.add, so);
  check('with no server, Quick duel says Offline', so.empty === 'Offline', so.empty);
  check('five equal tabs whose labels fit, the light on the fifth', new Set(so.navW).size === 1 && so.fit && so.hl === '4', so);
  check('your friend code shows even offline', /^[2-9A-HJ-NP-Z]{4}-[2-9A-HJ-NP-Z]{4}$/.test(await O.page.evaluate(() => document.querySelector('#socS .fcode b')?.textContent || '')));
  await shot(O, 's01-social-offline');
  await tap(O, '#socS [data-act="duel"]');
  await O.page.waitForFunction(() => LF.scr === 'duel' && !document.getElementById('link').hidden, null, { timeout: 4000 }).catch(() => {});
  const du = await O.page.evaluate(() => ({ back: document.getElementById('duelBack').textContent.trim(), cur: document.querySelector('.nv[aria-current="page"]')?.dataset.go, link: !document.getElementById('link').hidden }));
  check('Duel a friend opens the invite page; Social stays lit and its back button says Social', du.back === 'Social' && du.cur === 'social' && du.link, du);
  await tap(O, '#duelBack'); await O.page.waitForFunction(() => LF.scr === 'social');
  check('back goes to Social', true);
  // in the iPhone app the invite page would send a friend to the website (the owner, 2026-12-17): it says Offline instead
  await O.page.evaluate(() => { window.LF_APP = {site: 'https://example.invalid/'}; });
  await tap(O, '#socS [data-act="duel"]'); await sleep(300);
  const ao = await O.page.evaluate(() => ({ scr: LF.scr, toast: document.getElementById('toast').textContent }));
  await O.page.evaluate(() => { delete window.LF_APP; });
  check('in the app, with no server, Duel a friend says Offline and stays on Social', ao.scr === 'social' && /Offline/.test(ao.toast), ao);
  await tap(O, '#socS [data-act="practice"]'); await sleep(300);
  const pr = await O.page.evaluate(() => ({ scr: LF.scr, foe: document.getElementById('foeN').textContent, rk: !!LF.prog.RK }));
  check('Practice starts a practice battle', pr.scr === 'arena' && pr.foe === 'Practice Bot' && !pr.rk, pr);
  await O.context.close();

  // ---- 2. Quick duel: two phones on the same Wi-Fi see each other; a third, elsewhere, doesn't ----
  const A = await phone('Alice'), B = await phone('Bob'), C = await phone('Cara', { net: 'far' });
  await Promise.all([social(A), social(B), social(C)]);
  await A.page.waitForFunction(() => document.querySelectorAll('#socS .soc-near .prow').length >= 1, null, { timeout: 6000 }).catch(() => {});
  const na = await rows(A, '.soc-near');
  check('Alice sees Bob nearby, ready to duel, and not Cara', na.length === 1 && na[0].name === 'Bob' && na[0].btn === 'Duel', na);
  // everyone near you shows as their own robot, in its colour
  const red = await B.page.evaluate(() => { LFLooks.win(LFProgress.pro, { kind: 'skin', id: 'red' }); const ok = LFProgress.setSkin('red'); LFUI.refresh(); return LFProgress.pro.skin; });
  await A.page.waitForFunction(() => [...document.querySelectorAll('#socS .soc-near .prow .who img')].some(i => /bot-red\.webp/.test(i.src) && i.complete && i.naturalWidth > 0), null, { timeout: 5000 }).catch(() => {});
  const looks = await A.page.evaluate(() => [...document.querySelectorAll('#socS .soc-near .prow .who img')].map(i => [i.src.split('/').pop(), i.complete && i.naturalWidth > 0]));
  check('Bob picks red, and Alice sees a red robot', red === 'red' && looks.length === 1 && /^bot-red\.webp/.test(looks[0][0]) && looks[0][1], looks);
  const radar = () => A.page.evaluate(() => [...document.querySelectorAll('#socS .scope .bl')].map(b => { const i = b.querySelector('img'); return [i.src.split('/').pop().split('?')[0], i.complete && i.naturalWidth > 0, b.classList.contains('you')]; }));
  await A.page.waitForFunction(() => { const i = [...document.querySelectorAll('#socS .scope .bl img')]; return i.length === 2 && i.every(x => x.complete && x.naturalWidth > 0); }, null, { timeout: 5000 }).catch(() => {});
  const stood = await radar();
  check('on the radar Alice stands in the middle, and Bob, red, near her', stood.length === 2 && stood.every(r => r[1]) && stood.some(r => r[2] && r[0] === 'stand-classic.webp') && stood.some(r => !r[2] && r[0] === 'stand-red.webp'), stood);
  const bad = await A.page.evaluate(() => { const b = document.querySelector('#socS .pbody'), out = []; if (b.scrollWidth > b.clientWidth + 1) out.push('sideways'); for (const e of document.querySelectorAll('#socS h2,#socS .key,#socS .nm b')) if (e.scrollWidth > e.clientWidth + 2 && getComputedStyle(e).textOverflow !== 'ellipsis') out.push(e.textContent.trim()); return out; });
  check('no word on the page is cut off', !bad.length, bad);
  await C.page.waitForFunction(() => /Nobody nearby/.test(document.querySelector('#socS .soc-near').textContent), null, { timeout: 4000 }).catch(() => {});
  check('Cara, on another network far away, has nobody nearby', /Nobody nearby/.test(await C.page.evaluate(() => document.querySelector('#socS .soc-near').textContent)));
  const [ca, cb, cc] = [await code(A), await code(B), await code(C)];
  check('each phone has its own code', ca && cb && cc && new Set([ca, cb, cc]).size === 3, [ca, cb, cc]);
  await shot(A, 's02-quick-duel');

  // ---- 3. Alice challenges Bob; Bob accepts: a friendly live duel ----
  await B.page.evaluate(() => { LFProgress.pro.rp = 180; });   // (he outranks her)
  await A.page.evaluate(() => { LFLooks.win(LFProgress.pro, { kind: 'skin', id: 'green' }); LFProgress.setSkin('green'); LFUI.refresh(); });   // (Bob wears red, from above)
  // first she thinks better of it: Cancel takes it back (the owner, 2026-12-17: it did nothing, nor did + beside it)
  await tap(A, '#socS .soc-near [data-ask]');
  await B.page.waitForSelector('#askIn:not([hidden])', { timeout: 4000 });
  const hits = await A.page.evaluate(() => [...document.querySelectorAll('#socS .soc-near .prow .key')].map(b => { const r = b.getBoundingClientRect(), h = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return [b.textContent || '+', h === b || b.contains(h)]; }));
  check('while Alice waits for Bob, Cancel and + can both be tapped', hits.length === 2 && hits.some(h => h[0] === 'Cancel') && hits.every(h => h[1]), hits);
  await tap(A, '#socS .soc-near [data-ask]');
  check('Cancel puts Duel back', (await rows(A, '.soc-near'))[0].btn === 'Duel');
  await B.page.waitForFunction(() => document.getElementById('askIn').hidden, null, { timeout: 4000 }).then(() => check('and Bob\'s banner goes', true), () => check('and Bob\'s banner goes', false));
  await tap(A, '#socS .soc-near [data-ask]');
  await B.page.waitForSelector('#askIn:not([hidden])', { timeout: 4000 });
  check('Bob gets Alice\'s challenge as a banner', /Alice/.test(await B.page.evaluate(() => document.querySelector('#askIn .who').textContent)));
  check('Alice\'s button now cancels it', (await rows(A, '.soc-near'))[0].btn === 'Cancel');
  await shot(B, 's03-challenge');
  await tap(B, '#askIn [data-v="1"]');
  await Promise.all([A, B].map(P => P.page.waitForFunction(() => LF.scr === 'arena' && LF.net.role && LF.net.mode === 'friend', null, { timeout: 8000 })));
  const st = P => P.page.evaluate(() => ({ role: LF.net.role, mode: LF.net.mode, foe: document.getElementById('foeN').textContent, rk: !!LF.prog.RK, phase: LF.G.phase }));
  const [sa, sb] = [await st(A), await st(B)];
  check('a friendly duel: Alice (who asked) hosts, each names the other, nothing ranked', sa.role === 'host' && sb.role === 'guest' && sa.foe === 'Bob' && sb.foe === 'Alice' && !sa.rk && !sb.rk, [sa, sb]);
  // each wears their own colour on both phones (the owner, 2026-12-17: in a friend duel the other robot was always white)
  const worn = P => P.page.evaluate(() => Object.fromEntries(Object.entries(LF.suits()).map(([k, s]) => [k, LF_CONFIG.skins.find(c => JSON.stringify(LFAvatar.suit(c.id)) === JSON.stringify(s)).id])));
  const [wa, wb] = [await worn(A), await worn(B)];
  check('each robot wears its player\'s colour on both phones', wa.me === 'green' && wa.foe === 'red' && wb.me === 'red' && wb.foe === 'green', [wa, wb]);
  await A.page.waitForFunction(() => LF.G.phase === 'play', null, { timeout: 8000 });
  const walls = await A.page.evaluate(() => LF.G.b.walls.length);
  await B.page.waitForFunction(() => LF.G.phase === 'play', null, { timeout: 8000 });
  await B.page.evaluate(() => LF.cast('p', 'wall', 195, 600));
  await A.page.waitForFunction(n => LF.G.b.walls.length > n, walls, { timeout: 4000 }).then(() => check('Bob\'s wall reaches Alice\'s board', true), () => check('Bob\'s wall reaches Alice\'s board', false));
  const hm = P => P.page.evaluate(() => ({ home: LF.net.home, aux: LF.G.aux && LF.G.aux.who, id: LF.G.aux && LF.G.aux.id })), [ma, mb] = [await hm(A), await hm(B)];
  check('Bob outranks her: it is in his arena though she hosts, and she is on Aux', !ma.home && mb.home && ma.aux === 'p' && mb.aux === 'b' && ma.id === mb.id, [ma, mb]);
  await shot(A, 's04-duel');
  const rp0 = await A.page.evaluate(() => [LFProgress.pro.rp, LFProgress.pro.stats.matches]);
  await A.page.evaluate(() => LF.prog.hurt('b', 999));
  await Promise.all([A, B].map(P => P.page.waitForSelector('#res.px-info-on', { timeout: 30000 })));   // (no robots here, so no film: tests/friend-show has the whole show)
  const ov = await A.page.evaluate(() => ({ win: document.getElementById('res').classList.contains('win'), old: !document.getElementById('over').hidden, btns: [...document.querySelectorAll('#res .px-btn')].map(b => b.getAttribute('aria-label')), rp: [LFProgress.pro.rp, LFProgress.pro.stats.matches] }));
  check('a round won: the results, with Fight again and Okay, and no RP or ranked stats change', ov.win && !ov.old && ov.btns.join() === 'Fight again,Okay' && ov.rp.join() === rp0.join(), ov);
  await tap(B, '#res [data-act="home"]');
  await B.page.waitForFunction(() => LF.scr === 'social' && !LF.net.role, null, { timeout: 8000 });
  await A.page.waitForFunction(() => /Bob left/.test((document.querySelector('#res .note:not([hidden])') || {}).textContent), null, { timeout: 8000 }).catch(() => {});
  check('Alice keeps her results, which say Bob left', await A.page.evaluate(() => /Bob left/.test((document.querySelector('#res .note:not([hidden])') || {}).textContent)));
  await tap(A, '#res [data-act="home"]');
  await Promise.all([A, B].map(P => P.page.waitForFunction(() => LF.scr === 'social' && !LF.net.role && LF.net.mode !== 'friend', null, { timeout: 8000 })));
  check('leaving takes both back to Social', true);

  // ---- 4. friends: Alice adds Cara by code; Cara gets Alice back; Cara's challenge is turned down ----
  await idle(A);
  await idle(C);
  await tap(C, '#socS [data-act="duel"]');
  await C.page.waitForSelector('.soc-sh #fcIn', { timeout: 3000 }).then(() => check('Duel a friend with no friends yet opens Add friend', true), () => check('Duel a friend with no friends yet opens Add friend', false));
  await tap(C, '.sh .x'); await C.page.waitForFunction(() => !document.querySelector('.sh'));
  await tap(A, '#socS [data-act="add"]');
  await A.page.waitForSelector('.soc-sh #fcIn');
  await A.page.type('#fcIn', 'zzzz');
  await tap(A, '.soc-sh [data-v="add"]');
  check('a bad code is refused', await A.page.evaluate(() => document.getElementById('fcIn').classList.contains('bad')));
  await A.page.fill('#fcIn', '');
  await A.page.type('#fcIn', cc.toLowerCase());
  check('the code is written in capitals with a dash', (await A.page.evaluate(() => document.getElementById('fcIn').value)) === cc.slice(0, 4) + '-' + cc.slice(4));
  await shot(A, 's05-add-friend');
  await tap(A, '.soc-sh [data-v="add"]');
  await A.page.waitForFunction(() => !document.querySelector('.sh'));
  await A.page.waitForFunction(() => [...document.querySelectorAll('#socS .soc-fr .prow')].some(r => /Cara/.test(r.textContent) && r.querySelector('[data-ask]')), null, { timeout: 5000 }).catch(() => {});
  const fa = await rows(A, '.soc-fr');
  check('Cara is Alice\'s friend, named and online, with a Duel button', fa.length === 1 && fa[0].name === 'Cara' && fa[0].btn === 'Duel' && !fa[0].dim, fa);
  await C.page.waitForFunction(() => LFFriends.list().length === 1, null, { timeout: 5000 }).catch(() => {});
  const fc = await rows(C, '.soc-fr');
  check('Cara has Alice as a friend too, without doing anything', fc.length === 1 && fc[0].name === 'Alice', fc);
  check('and is told so', /New friend: Alice/.test(await toast(C)), await toast(C));
  await tap(C, '#socS .soc-fr [data-ask]');
  await A.page.waitForSelector('#askIn:not([hidden])', { timeout: 4000 });
  await tap(A, '#askIn [data-v="0"]');
  await C.page.waitForFunction(() => /not now/.test(document.getElementById('toast').textContent), null, { timeout: 4000 }).then(() => check('Cara hears not now', true), () => check('Cara hears not now', false));
  check('Cara\'s button is back to Duel', (await rows(C, '.soc-fr'))[0].btn === 'Duel');
  // the Add button, with a friend under it, takes a tap all over (the heading was drawn over three quarters of it)
  const hitA = await A.page.evaluate(() => { const b = document.querySelector('#socS .soc-fr .fadd'); b.scrollIntoView({ block: 'center', behavior: 'instant' }); const r = b.getBoundingClientRect(); let n = 0, k = 0;
    for (let i = 1; i < 10; i++) for (let j = 1; j < 6; j++) { n++; const e = document.elementFromPoint(r.left + r.width * i / 10, r.top + r.height * j / 6); if (e && e.closest('.fadd') === b) k++; }
    return { share: k / n, w: Math.round(r.width), h: Math.round(r.height) }; });
  check('with friends, Add takes a tap anywhere on it', hitA.share === 1 && hitA.h >= 44, hitA);
  // Duel a friend: your friends, to challenge, in the app (it used to send them to the website)
  await tap(A, '#socS [data-act="duel"]');
  await A.page.waitForSelector('.soc-duel .prow', { timeout: 3000 }).catch(() => {});
  const dl = await A.page.evaluate(() => ({ scr: LF.scr, rows: [...document.querySelectorAll('.soc-duel .prow')].map(r => [r.querySelector('.nm b').textContent, (r.querySelector('[data-ask]') || {}).textContent || null]) }));
  check('Duel a friend lists Cara, with Duel, and stays in the app', dl.scr === 'social' && dl.rows.length === 1 && dl.rows[0][0] === 'Cara' && dl.rows[0][1] === 'Duel', dl);
  await shot(A, 's06b-duel-a-friend');
  await tap(A, '.soc-duel [data-ask]');
  await C.page.waitForSelector('#askIn:not([hidden])', { timeout: 4000 }).then(() => check('her Duel challenges Cara, and the list goes', true), () => check('her Duel challenges Cara, and the list goes', false));
  check('(the list is gone)', await A.page.evaluate(() => !document.querySelector('.soc-duel:not(.out)')));
  await tap(C, '#askIn [data-v="0"]');
  await A.page.waitForFunction(() => /not now/.test(document.getElementById('toast').textContent), null, { timeout: 4000 }).then(() => check('Alice hears not now', true), () => check('Alice hears not now', false));
  await shot(C, 's06-friends');

  // ---- 5. Bob in a ranked search is in a game, and can't be challenged ----
  await idle(B);
  await tap(B, '.nv[data-go="home"]'); await sleep(350);
  await B.page.evaluate(() => { LF_CONFIG.online.wait = 6; LF_CONFIG.online.alone = 6; });
  await tap(B, '#hub [data-act="battle"]');
  await A.page.waitForFunction(() => [...document.querySelectorAll('#socS .soc-near .prow')].some(r => /Bob/.test(r.textContent) && /In a game/.test(r.textContent) && !r.querySelector('[data-ask]')), null, { timeout: 5000 }).then(() => check('Bob searching for a ranked battle is In a game to Alice, with no Duel key', true), () => check('Bob searching for a ranked battle is In a game to Alice, with no Duel key', false));
  await B.page.evaluate(() => LFUI.match.cancel && LFUI.match.cancel());
  await B.page.waitForFunction(() => !LFUI.match.busy, null, { timeout: 8000 }).catch(() => {});
  await A.page.waitForFunction(() => [...document.querySelectorAll('#socS .soc-near .prow')].some(r => /Bob/.test(r.textContent) && /Clearance/.test(r.textContent) && r.querySelector('[data-ask]')), null, { timeout: 8000 }).then(() => check('and can be dueled again once he is out of it', true), () => check('and can be dueled again once he is out of it', false));

  // ---- 6. removing a friend: gone, and not added back by itself ----
  await tap(A, '#socS .soc-fr [data-fr]');
  await A.page.waitForSelector('.soc-sh [data-v="rm"]');
  await tap(A, '.soc-sh [data-v="rm"]');
  await sleep(1800);
  check('Cara removed stays removed (though she still has Alice)', (await A.page.evaluate(() => LFFriends.list().length)) === 0 && !(await rows(A, '.soc-fr')).length);

  // ---- 7. friends are saved; an add-me link adds one ----
  await A.page.reload();
  await A.page.waitForFunction(() => window.LF && window.LF.G && LFProgress.pro);
  check('the removal is saved', await A.page.evaluate(() => LFProgress.pro.friends.length === 0 && LFProgress.pro.unfriended.length === 1));
  const D = await phone('Dee', { net: 'elsewhere', query: '?friend=' + cb.toLowerCase().slice(0, 4) + '-' + cb.slice(4) });
  await D.page.waitForFunction(() => LFFriends.list().length === 1, null, { timeout: 5000 }).catch(() => {});
  const fd = await D.page.evaluate(() => ({ f: LFFriends.list().map(f => f.code), url: location.search }));
  check('an add-me link adds that friend, and leaves the address', fd.f.join() === cb && !/friend=/.test(fd.url), fd);
  await D.page.reload();
  await D.page.waitForFunction(() => window.LF && window.LF.G && LFProgress.pro);
  check('friends are kept in the save', (await D.page.evaluate(() => LFProgress.pro.friends.map(f => f.code))).join() === cb);
  // ---- 8. a phone that was put away leaves the others' Social tab, and is back on it as its game is opened again ----
  // (quiet: how long without a word counts as away, short here: the game's own pings are 25 s apart)
  const F = await phone('Finn', { net: 'den&quiet=2500' }), G = await phone('Gus', { net: 'den' });
  await social(G);
  const finn = () => G.page.evaluate(() => [...document.querySelectorAll('#socS .soc-near .prow')].some(r => /Finn/.test(r.textContent)));
  await F.page.evaluate(() => { LFLooks.win(LFProgress.pro, { kind: 'skin', id: 'blue' }); LFProgress.setSkin('blue'); });   // (a word from him, and Gus sees him)
  await G.page.waitForFunction(() => /Finn/.test(document.querySelector('#socS .soc-near').textContent), null, { timeout: 6000 }).catch(() => {});
  const seen = await finn();
  await G.page.waitForFunction(() => /Nobody nearby/.test(document.querySelector('#socS .soc-near').textContent), null, { timeout: 8000 }).catch(() => {});
  check('Finn\'s phone goes quiet: he leaves Gus\'s Quick duel', seen && !(await finn()) && await F.page.evaluate(() => LFOnline.up));
  await F.page.evaluate(() => document.dispatchEvent(new Event('visibilitychange')));
  await G.page.waitForFunction(() => /Finn/.test(document.querySelector('#socS .soc-near').textContent), null, { timeout: 2500 }).then(() => check('he opens the game again, and is back at once', true), () => check('he opens the game again, and is back at once', false));
  for (const P of [A, B, C, D, F, G]) await P.context.close();
} catch (err) { fail++; console.log('FAIL', err.stack || err.message); }

check('no page errors', !allErrors.length, allErrors.slice(0, 5).join(' | '));
await browser.close();
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
