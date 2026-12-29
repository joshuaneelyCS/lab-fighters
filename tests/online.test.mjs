// Headless checks for playing people online (js/net/online.js and the game's online ranked match): two phones that tap
// FIGHT are matched and play each other live; the match settles on both; leaving hands the other a win. The search is a real one:
// it lives through a lost connection, and stands aside while the app is put away; with nobody to find, a bot steps in by itself
// after a few seconds and nothing on screen says so; a phone on a menu hears that someone is looking; an opponent gone before the start costs nothing. Needs the matchmaking server: npm run server:dev (ws://127.0.0.1:8799/ws).
// Usage: node tests/online.test.mjs [ws url] [screenshotDir]   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests)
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

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + detail : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const allErrors = [];
const shot = async (page, name) => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, name + '.png') }); };

const PATIENT = { wait: 120, alone: 120 };   // the parts about two people: these phones draw in software, too slow for the real wait
async function phone(name, url = WS, setup = { wait: PATIENT }) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  await context.addInitScript(([u, s]) => {
    localStorage.setItem('lf.online.url', u);
    window.__lfSetup = s;
    const WS0 = window.WebSocket; window.__ws = []; window.WebSocket = class extends WS0 { constructor(...a) { super(...a); window.__ws.push(this); } };   // (its connections, to cut one)
  }, [url, setup]);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => { errors.push(e.message); allErrors.push(name + ': ' + e.message); });
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_CONNECTION_REFUSED|WebSocket|ERR_UNSAFE_PORT|status of 409/.test(m.text())) { errors.push(m.text()); allErrors.push(name + ': ' + m.text()); } });   // (409: the account's save had arrived just before the reload; the port: Cara's server that isn't there)
  await page.goto(URL_);
  await page.waitForFunction(() => window.LF && window.LF.G && window.LFProgress && LFProgress.pro);
  await page.evaluate(n => { LF.prog.HOST.setName(n); if (window.__lfSetup.wait) Object.assign(LF_CONFIG.online, window.__lfSetup.wait); }, name);   // (setup.wait: how long before a bot)
  // past training, onto the Battle hub
  await page.evaluate(() => LF.prog.HOST.dev.skipTutorial());
  await page.waitForSelector('#tdone [data-act="go"]');
  await page.click('#tdone [data-act="go"]');
  await page.waitForFunction(() => !document.getElementById('tdone') && LF.scr === 'home');
  return { page, context, errors, name };
}
const idle = page => page.waitForFunction(() => LF.scr === 'home' && !document.querySelector('.ov,.sh') && !LF.kit.K.on && !LFUI.match.busy, null, { timeout: 8000 });
async function battle(P) { await idle(P.page); await P.page.click('#hub [data-act="battle"]'); await P.page.waitForSelector('#mm', { timeout: 12000 }); }   // (two phones rendering the search in software: a tap can take seconds)
async function intoArena(P, ms = 15000) {
  await P.page.waitForSelector('#vs', { timeout: ms });
  const vs = await P.page.evaluate(() => document.getElementById('vs').textContent.replace(/\s+/g, ' '));
  P.foeCard = await P.page.evaluate(() => (document.querySelector('#vs .half.foe') || {dataset: {}}).dataset.card);   // the opponent's Title Card
  await P.page.waitForSelector('#vs .px-aux', { state: 'attached', timeout: 5000 }).catch(() => {});
  await P.page.waitForTimeout(500);
  P.said = await P.page.evaluate(() => { const v = document.getElementById('vs'), q = s => v.querySelector(s), t = q('.px-song'); return { home: !!q('.who.top .px-home'), aux: q('.who.top .px-aux') ? 'p' : q('.who.bot .px-aux') ? 'b' : null, song: t && t.textContent }; });   // whose arena, who is on Aux, with what
  await P.page.click('#vs').catch(() => {});
  await P.page.waitForFunction(() => LF.scr === 'arena' && LF.prog.RK, null, { timeout: 6000 });
  return vs;
}
const state = P => P.page.evaluate(() => ({ role: LF.net.role, mode: LF.net.mode, foe: LF.net.foe, phase: LF.G.phase, rk: LF.prog.RK && { live: !!LF.prog.RK.opp.live, ai: LF.prog.RK.opp.ai, name: LF.prog.RK.opp.name },
  icon: document.getElementById('foeG').getAttribute('href'), bar: document.querySelector('#foeH .name').textContent.replace(/\s+/g, ' ').trim(), foeN: document.getElementById('foeN').textContent }));
const PLAIN = t => /Clearance \d/.test(t) && !/\b(AI|LIVE|bot|real player|computer)\b/i.test(t);   // nothing says who is a person and who isn't
const last = P => P.page.evaluate(() => { const h = LFProgress.pro.history[0]; return h && { res: h.res, opp: h.opp, ai: h.ai, ab: !!h.ab }; });
async function home(P) {   // (the first win brings a new construct, shown before Home where nothing is poured: tests/unlocks.test.mjs)
  await P.page.evaluate(() => LFUI.results.skip()); await P.page.click('#res [data-act="home"]');
  await P.page.waitForFunction(() => !document.getElementById('res') && (LF.scr === 'home' || document.querySelector('#promo.won')));
  if (await P.page.$('#promo.won')) { await P.page.click('#promo [data-act="go"]'); await P.page.waitForFunction(() => !document.getElementById('promo') && LF.scr === 'build'); await P.page.evaluate(() => LF.goHome()); }
  await P.page.waitForFunction(() => LF.scr === 'home');
}

try {
  // ---- 1. two phones tap Battle together: matched, live, the first searcher hosts ----
  const A = await phone('Alice'), B = await phone('Bob');
  await A.page.waitForFunction(() => LFOnline.up && LFOnline.stat.online >= 2, null, { timeout: 5000 });
  check('both phones are online, each sees the other', await A.page.evaluate(() => LFOnline.stat.online) >= 2);
  await A.page.evaluate(() => { LFLooks.all(LFProgress.pro); LFProgress.pro.xp = 100; LFProgress.setCele('wiggle'); LFProgress.setLook('card', 'comic'); LFProgress.setLook('entrance', 'beckon'); if (window.LFCine) LFCine.wear(['punk']); LFProgress.save(); });   // Alice level 3 (310 health), Bob level 2 (280); her wins play the Punk
  await B.page.evaluate(() => { LFLooks.all(LFProgress.pro); LFProgress.pro.xp = 20; LFProgress.setCele('dance'); LFProgress.setLook('card', 'manga'); LFProgress.save(); });
  await battle(A);
  await shot(A.page, 'o01-search');
  check('a phone on a menu is told someone is looking for a fight', await B.page.waitForFunction(() => /looking for a fight/.test(document.getElementById('toast').textContent) && document.getElementById('toast').classList.contains('on'), null, { timeout: 5000 }).then(() => true, () => false));
  const late = await phone('Cora');      // (she opens the app with Alice already searching: the word has to wait for the opening to end)
  check('...and so is one that opens the app in the middle of the search', await late.page.waitForFunction(() => /looking for a fight/.test(document.getElementById('toast').textContent), null, { timeout: 12000 }).then(() => true, () => false));
  await late.context.close();
  await battle(B);
  const [vsA, vsB] = await Promise.all([intoArena(A), intoArena(B)]);
  check('the versus screens name the real player, and nothing more than the name and clearance', /Bob/.test(vsA) && /Alice/.test(vsB) && PLAIN(vsA) && PLAIN(vsB), vsA.slice(0, 120));
  await A.page.waitForFunction(() => LF.net.role && LF.G.phase === 'play', null, { timeout: 8000 });
  await B.page.waitForFunction(() => LF.net.role && LF.G.phase === 'play', null, { timeout: 8000 });
  await B.page.waitForFunction(() => LF.G.aux && LF.G.aux.match, null, { timeout: 4000 }).catch(() => {});
  const plays = await Promise.all([A, B].map(P => P.page.evaluate(() => ({ home: LF.net.home, aux: LF.G.aux && LF.G.aux.who, song: LF.G.aux && LF_CONFIG.songs.find(s => s.id === LF.G.aux.id).name }))));
  check('the versus said whose arena it is and which record plays, the same on both phones, and the match does just that', A.said.home !== B.said.home && A.said.song && A.said.song === B.said.song && [A, B].every((P, i) => JSON.stringify(P.said) === JSON.stringify(plays[i])), JSON.stringify([A.said, B.said, plays]));
  const sa = await state(A), sb = await state(B);
  check('Alice (searched first) hosts, Bob is the guest', sa.role === 'host' && sb.role === 'guest', JSON.stringify([sa.role, sb.role]));
  check('a ranked match against a live opponent', sa.rk.live && !sa.rk.ai && sb.rk.live && sa.mode === 'online', JSON.stringify(sa.rk));
  const celes = [await A.page.evaluate(() => LF.prog.RK.opp.cele), await B.page.evaluate(() => LF.prog.RK.opp.cele)];
  check('each knows the celebration the other chose (for the results screen)', celes.join() === 'dance,wiggle', celes.join());
  const looks = [await A.page.evaluate(() => [LF.prog.RK.opp.card, LF.prog.RK.opp.entrance].join()), await B.page.evaluate(() => [LF.prog.RK.opp.card, LF.prog.RK.opp.entrance].join())];
  check('...and the Title Card and entrance (the versus screen showed each in the other\'s card)', looks.join('|') === 'manga,|comic,beckon' && A.foeCard === 'manga' && B.foeCard === 'comic', { looks, vs: [A.foeCard, B.foeCard] });
  const vic = await B.page.evaluate(() => LF.prog.RK.opp.vic);
  check('...and the victory cinematic her win would play (js/cine.js), so Bob sees the same one', vic === 'punk', vic);
  check('the arena names them, with their clearance and no label', sa.foeN === 'Bob' && sb.foeN === 'Alice' && /^Bob ?Clearance \d$/.test(sa.bar), JSON.stringify([sa.bar, sb.bar]));
  await shot(A.page, 'o02-arena-host'); await shot(B.page, 'o03-arena-guest');
  // each phone brings its own level's health, and both phones agree on both
  await A.page.waitForFunction(() => LF.G.b.max === 280, null, { timeout: 4000 }).catch(() => {});
  await B.page.waitForFunction(() => LF.G.b.max === 310 && LF.G.p.max === 280, null, { timeout: 4000 }).catch(() => {});
  const hpOf = P => P.page.evaluate(() => [LF.G.p.max, LF.G.b.max, LF.G.p.hp, LF.G.b.hp, document.getElementById('hpYouN').textContent, document.getElementById('hpBotN').textContent].join());
  const [ha, hb] = [await hpOf(A), await hpOf(B)];
  check('each player brings their own level\'s health (Alice 310, Bob 280), on both phones', ha === '310,280,310,280,310,280' && hb === '280,310,280,310,280,310', JSON.stringify([ha, hb]));
  await A.page.evaluate(() => LF.prog.hurt('b', 30));
  await B.page.waitForFunction(() => LF.G.p.hp === 250 && document.querySelector('#hpYou i').style.width.startsWith('89.2'), null, { timeout: 4000 })
    .then(() => check('a hit on the guest shows on its phone against its own health (250 of 280)', true), async () => check('a hit on the guest shows on its phone against its own health (250 of 280)', false, await hpOf(B)));

  // the guest casts a wall: it shows on the host's board
  const before = await A.page.evaluate(() => LF.G.b.walls.length);
  await B.page.evaluate(() => LF.cast('p', 'wall', 195, LF.G.p ? 600 : 600));
  await A.page.waitForFunction(n => LF.G.b.walls.length > n, before, { timeout: 4000 }).then(() => check('the guest\'s wall reaches the host', true), () => check('the guest\'s wall reaches the host', false));

  // the host knocks the guest out: Alice wins, Bob loses, on both phones
  await A.page.evaluate(() => LF.prog.hurt('b', 999));
  await Promise.all([A.page.waitForSelector('#res', { timeout: 10000 }), B.page.waitForSelector('#res', { timeout: 10000 })]);
  const la = await last(A), lb = await last(B);
  check('settled on both phones: Alice won, Bob lost', la.res === 'win' && lb.res === 'loss' && la.opp === 'Bob' && lb.opp === 'Alice' && la.ai === false && lb.ai === false, JSON.stringify([la, lb]));
  await shot(B.page, 'o04-results-guest');
  await A.page.waitForTimeout(2500);
  check('still in the match room while the results are up (they can talk to each other)', (await state(A)).mode === 'online' && (await state(B)).mode === 'online');
  await home(A); await home(B);
  for (const P of [A, B]) await P.page.waitForFunction(() => !LF.net.role && LF.net.mode !== 'online' && !LFOnline.room, null, { timeout: 5000 }).then(() => check(`${P.name} leaves it with the results`, true), () => check(`${P.name} leaves it with the results`, false));

  // ---- 2. a rematch where Bob leaves part way: Bob loses, Alice wins ----
  await battle(B); await B.page.waitForTimeout(300); await battle(A);
  await Promise.all([intoArena(A), intoArena(B)]);
  await A.page.waitForFunction(() => LF.G.phase === 'play' && LF.net.role, null, { timeout: 8000 });
  await B.page.waitForFunction(() => LF.G.phase === 'play' && LF.net.role, null, { timeout: 8000 });
  check('this time Bob searched first and hosts', (await state(B)).role === 'host' && (await state(A)).role === 'guest');
  // each phone's connection drops for a moment in turn: the match goes on
  for (const [P, O] of [[B, A], [A, B]]) {
    await P.page.evaluate(() => window.__ws[window.__ws.length - 1].close());
    await P.page.waitForFunction(() => !LFOnline.up, null, { timeout: 3000, polling: 20 }).catch(() => {});
    await P.page.waitForFunction(() => LFOnline.up && LFOnline.room && !LFOnline.room.over && document.getElementById('netWait').hidden && !LF.net.back && !LF.net.fresh, null, { timeout: 8000 }).catch(() => {});   // (nothing can be drawn till it is back in it)
    const w = await O.page.evaluate(() => LF.G.b.walls.length);
    await P.page.evaluate(() => { LF.G.p.slots = LF.G.p.slots.map(() => null); LF.cast('p', 'wall', 120 + Math.random() * 150, 600); });
    check(`${P.name}'s connection drops mid-match and comes back: the match goes on`, await O.page.waitForFunction(n => LF.net.role && LF.G.phase === 'play' && LF.G.b.walls.length > n, w, { timeout: 6000 }).then(() => true, () => false), JSON.stringify(await state(O)));
  }
  await B.page.click('#duel');      // in a live match the Leave button takes Home's place: tap, then tap again to be sure
  await B.page.waitForFunction(() => /Sure/.test(document.getElementById('duel').textContent), null, { timeout: 2000 });
  await B.page.click('#duel');
  await Promise.all([A.page.waitForSelector('#res', { timeout: 20000 }), B.page.waitForSelector('#res', { timeout: 5000 })]);
  const la2 = await last(A), lb2 = await last(B);
  check('leaving: a defeat for Bob, a win for Alice', lb2.res === 'loss' && lb2.ab && la2.res === 'win', JSON.stringify([la2, lb2]));
  await home(A); await home(B);

  // ---- 3. Bob searches alone while Alice is on Home; he leaves the app and comes back; his connection drops;
  //      he is still looking all the while, and Alice finds him ----
  const searching = n => A.page.waitForFunction(n => LFOnline.stat.searching === n, n, { timeout: 6000 }).then(() => true, () => false);
  await searching(0); await idle(A.page);
  await battle(B);
  const away = (P, off) => P.page.evaluate(off => { Object.defineProperty(document, 'hidden', { configurable: true, get: () => off }); document.dispatchEvent(new Event('visibilitychange')); }, off);
  await away(B, true);
  check('the app put away: nobody can be matched with a phone that isn\'t there', await searching(0));
  await away(B, false);
  check('...and back: still searching', await searching(1));
  await B.page.evaluate(() => { const s = window.__ws[window.__ws.length - 1]; s.close(); });
  await B.page.waitForFunction(() => !LFOnline.up, null, { timeout: 3000 }).catch(() => {});
  check('the connection lost mid-search: it comes back by itself and the search goes on', await B.page.waitForFunction(() => LFOnline.up && document.querySelector('#mm:not(.found)'), null, { timeout: 6000 }).then(() => searching(1), () => false));
  await battle(A);
  const [vs3a] = await Promise.all([intoArena(A), intoArena(B)]);
  check('then the next phone to search finds it, live', /Bob/.test(vs3a) && (await state(A)).rk.live, vs3a.slice(0, 60));
  await A.page.waitForFunction(() => LF.G.phase === 'play' && LF.net.role, null, { timeout: 8000 });
  await B.page.waitForFunction(() => LF.G.phase === 'play' && LF.net.role, null, { timeout: 8000 });
  await B.page.evaluate(() => LF.prog.hurt('p', 999));   // (he searched first, so he hosts)
  await Promise.all([A.page.waitForSelector('#res', { timeout: 10000 }), B.page.waitForSelector('#res', { timeout: 10000 })]);
  await home(A); await home(B);

  // ---- 4. matched, but the other phone is gone before the match starts: no match, nothing lost ----
  const n0 = await A.page.evaluate(() => [LFProgress.pro.stats.matches, LFProgress.pro.rp].join());
  await battle(B); await B.page.waitForTimeout(300); await battle(A);
  await Promise.all([A.page.waitForSelector('#vs', { timeout: 15000 }), B.page.waitForSelector('#vs', { timeout: 15000 })]);
  await B.page.evaluate(() => LFOnline.room.close());
  await A.page.waitForFunction(() => !document.getElementById('vs'), null, { timeout: 15000 }).catch(() => {});
  const g4 = await A.page.evaluate(() => ({ scr: LF.scr, rk: !!LF.prog.RK, busy: LFUI.match.busy, n: [LFProgress.pro.stats.matches, LFProgress.pro.rp].join(), toast: document.getElementById('toast').textContent }));
  check('an opponent gone before the start: back on Home, no match played, nothing lost', g4.scr === 'home' && !g4.rk && !g4.busy && g4.n === n0 && /Bob left/.test(g4.toast), JSON.stringify([g4, n0]));

  // ---- 5. nobody to find: a bot steps in by itself after a few seconds, and nothing says so ----
  // the real waits; hunt: FIGHT, then how long until an opponent is found (the search's own clock) and what the layer had on it
  const REAL = { wait: [7, 10], alone: [4, 6] };
  const hunt = async (P, w = REAL) => {
    await idle(P.page);
    await P.page.evaluate(w => {
      Object.assign(LF_CONFIG.online, w); const f = LFMatchmaking.service.find; window.__hunt = null;
      LFMatchmaking.service.find = req => { const t = performance.now(), j = f(req); LFMatchmaking.service.find = f; j.promise.then(o => { window.__hunt = { s: (performance.now() - t) / 1000, ai: o.ai, name: o.name }; }, () => {}); return j; };
    }, w);
    await P.page.click('#hub [data-act="battle"]'); await P.page.waitForSelector('#mm', { timeout: 12000 });
  };
  const hunted = P => P.page.waitForFunction(() => window.__hunt, null, { timeout: 20000 }).then(h => h.jsonValue(), () => null);
  check('the game ships with those waits', /wait: \[7, 10\], alone: \[4, 6\]/.test(fs.readFileSync(path.join(here, '..', 'js', 'config.js'), 'utf8')));
  await hunt(A);                        // Bob is online, on a menu: a longer wait, he might join
  await A.page.waitForTimeout(1500);
  const lay = await A.page.evaluate(() => ({ words: document.getElementById('mm').innerText.replace(/\s+/g, ' ').trim(), buttons: [...document.querySelectorAll('#mm button')].map(b => b.dataset.act) }));
  check('the search shows its words and CANCEL, nothing else', lay.buttons.join() === 'cancel' && /^Searching for opponent( Cancel)?$/i.test(lay.words), JSON.stringify(lay));
  const h5 = await hunted(A);
  check('someone else online but not searching: a bot after 7 to 10 seconds', h5 && h5.ai && h5.s >= 7 && h5.s < 11.5, JSON.stringify(h5));
  const vs5 = await intoArena(A, 12000), s5 = await state(A);
  await shot(A.page, 'o05-bot');
  check('an ordinary name and clearance, and no word that it is a bot', s5.rk && s5.rk.ai && !s5.rk.live && PLAIN(vs5) && s5.foeN === s5.rk.name && PLAIN(s5.bar) && s5.icon === sa.icon, JSON.stringify([s5.rk, s5.bar, s5.icon, sa.icon, vs5.slice(0, 80)]));
  check('...and the search is over on the server too', await searching(0));
  await A.page.waitForFunction(() => LF.G.phase === 'play', null, { timeout: 15000 });
  await A.page.evaluate(() => LF.prog.hurt('b', 999));
  await A.page.waitForSelector('#res', { timeout: 10000 });
  check('it counts like any ranked match', (await last(A)).res === 'win' && (await last(A)).ai);
  await home(A);
  await A.page.evaluate(() => LFUI.profile.open()); await A.page.waitForSelector('.h .o', { timeout: 5000 });
  check('your history doesn\'t tell them apart', await A.page.evaluate(() => ![...document.querySelectorAll('.h')].some(h => /\b(AI|LIVE|bot)\b/.test(h.innerText))));
  await A.page.evaluate(() => { const b = document.querySelector('.sh [data-act="close"], .sh .x, .sh .shx'); if (b) b.click(); });
  await A.page.reload(); await A.page.waitForFunction(() => window.LF && LF.G && LF.scr === 'home' && LFOnline.up, null, { timeout: 20000 });

  // someone taps FIGHT while you wait: them, not a bot
  await hunt(A); await B.page.waitForTimeout(200); await hunt(B, PATIENT);
  const [j1, j2] = await Promise.all([hunted(A), hunted(B)]);
  check('someone joins in time: the real player, never a bot', j1 && j2 && !j1.ai && !j2.ai && j1.name === 'Bob' && j2.name === 'Alice', JSON.stringify([j1, j2]));
  await Promise.all([intoArena(A), intoArena(B)]);
  await A.page.waitForFunction(() => LF.net.role && LF.G.phase === 'play', null, { timeout: 20000 });
  await B.context.close();                       // (gone: the match goes on without him, to its own end)
  await A.page.waitForFunction(() => LF.net.role === 'host' && LFOnline.room && (LFOnline.room.away || LFOnline.room.over), null, { timeout: 8000 });
  await A.page.evaluate(() => LF.prog.hurt('b', 99999));
  await A.page.waitForSelector('#res', { timeout: 30000 }); check('he is gone in the middle of it: the match plays on, and is won by winning it', (await last(A)).res === 'win'); await home(A);

  await A.page.waitForFunction(() => LFOnline.stat.online === 1, null, { timeout: 8000 }).catch(() => {});
  await hunt(A); await A.page.waitForTimeout(600); await A.page.click('#mm .mm-x');
  check('CANCEL takes the search off the server', await searching(0) && await A.page.waitForFunction(() => !LFUI.match.busy, null, { timeout: 4000 }).then(() => true, () => false));
  await hunt(A); await away(A, true); await A.page.waitForTimeout(7500);
  check('the app put away: no match starts without you', await A.page.evaluate(() => !window.__hunt && !!document.querySelector('#mm:not(.found)')));
  await away(A, false); const h6 = await hunted(A);
  check('...back in it, alone: a bot after 4 to 6 seconds more', h6 && h6.ai && h6.s >= 11 && h6.s < 15.5, JSON.stringify(h6));
  await intoArena(A, 12000); await A.context.close();

  // ---- 6. no server at all: a match just the same ----
  const C = await phone('Cara', 'ws://127.0.0.1:9/ws');
  await hunt(C); const h7 = await hunted(C);
  check('no connection: a bot after 4 to 6 seconds', h7 && h7.ai && h7.s >= 4 && h7.s < 7.5, JSON.stringify(h7));
  const vs7 = await intoArena(C, 12000), s7 = await state(C);
  check('...and it looks like any other match', s7.rk.ai && PLAIN(vs7) && PLAIN(s7.bar), JSON.stringify([vs7.slice(0, 60), s7.bar]));
  await C.context.close();
} catch (err) { fail++; console.log('FAIL', err.stack || err.message); }

check('no page errors', !allErrors.length, allErrors.slice(0, 5).join(' | '));
await browser.close();
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
