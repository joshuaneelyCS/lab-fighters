// Headless checks for playing people online (js/net/online.js and the game's online ranked match): two phones that tap
// Battle together are matched and play each other live; the match settles on both; leaving hands the other a win; alone,
// or with no server, Battle still finds a bot. Needs the matchmaking server: npm run server:dev (ws://127.0.0.1:8799/ws).
// Usage: node tests/online.test.mjs [ws url] [screenshotDir]   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests)
import { createRequire } from 'module';
import { pathToFileURL, fileURLToPath } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const here = path.dirname(fileURLToPath(import.meta.url));
const URL_ = pathToFileURL(path.join(here, '..', 'index.html')).href;
const WS = process.argv[2] || 'ws://127.0.0.1:8799/ws';
const SHOTS = process.argv[3] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + detail : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const allErrors = [];
const shot = async (page, name) => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, name + '.png') }); };

async function phone(name, url = WS, setup = {}) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  await context.addInitScript(([u, s]) => {
    localStorage.setItem('lf.online.url', u);
    window.__lfSetup = s;
  }, [url, setup]);
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => { errors.push(e.message); allErrors.push(name + ': ' + e.message); });
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_CONNECTION_REFUSED|WebSocket/.test(m.text())) { errors.push(m.text()); allErrors.push(name + ': ' + m.text()); } });
  await page.goto(URL_);
  await page.waitForFunction(() => window.LF && window.LF.G && window.LFProgress && LFProgress.pro);
  await page.evaluate(n => { LF.prog.HOST.setName(n); if (window.__lfSetup.wait) Object.assign(LF_CONFIG.online, window.__lfSetup.wait); }, name);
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
  await P.page.waitForTimeout(500);
  await P.page.click('#vs').catch(() => {});
  await P.page.waitForFunction(() => LF.scr === 'arena' && LF.prog.RK, null, { timeout: 6000 });
  return vs;
}
const state = P => P.page.evaluate(() => ({ role: LF.net.role, mode: LF.net.mode, foe: LF.net.foe, phase: LF.G.phase, rk: LF.prog.RK && { live: !!LF.prog.RK.opp.live, ai: LF.prog.RK.opp.ai, name: LF.prog.RK.opp.name },
  tag: document.getElementById('foeTag').textContent, tagShown: !document.getElementById('foeTag').hidden, foeN: document.getElementById('foeN').textContent }));
const last = P => P.page.evaluate(() => { const h = LFProgress.pro.history[0]; return h && { res: h.res, opp: h.opp, ai: h.ai, ab: !!h.ab }; });
async function home(P) { await P.page.evaluate(() => LFUI.results.skip()); await P.page.click('#res [data-act="home"]'); await P.page.waitForFunction(() => !document.getElementById('res') && LF.scr === 'home'); }

try {
  // ---- 1. two phones tap Battle together: matched, live, the first searcher hosts ----
  const A = await phone('Alice'), B = await phone('Bob');
  await A.page.waitForFunction(() => LFOnline.up && LFOnline.stat.online >= 2, null, { timeout: 5000 });
  check('both phones are online, each sees the other', await A.page.evaluate(() => LFOnline.stat.online) >= 2);
  await A.page.evaluate(() => { LFProgress.pro.xp = 60; LFProgress.setCele('wiggle'); LFProgress.setLook('card', 'toxic'); LFProgress.setLook('entrance', 'beckon'); if (window.LFCine) LFCine.wear(['punk']); LFProgress.save(); });   // Alice level 3 (270 health), Bob level 2 (260); her wins play the Punk
  await B.page.evaluate(() => { LFProgress.pro.xp = 20; LFProgress.setCele('dance'); LFProgress.setLook('card', 'space'); LFProgress.save(); });
  await battle(A);
  await shot(A.page, 'o01-search');
  await B.page.waitForTimeout(400);
  await battle(B);
  const [vsA, vsB] = await Promise.all([intoArena(A), intoArena(B)]);
  check('the versus screens name the real player, tagged LIVE', /Bob/.test(vsA) && /Alice/.test(vsB) && /Rank [\d,]+ LIVE/.test(vsA) && !/Rank [\d,]+ AI/.test(vsA), vsA.slice(0, 120));
  await A.page.waitForFunction(() => LF.net.role && LF.G.phase === 'play', null, { timeout: 8000 });
  await B.page.waitForFunction(() => LF.net.role && LF.G.phase === 'play', null, { timeout: 8000 });
  const sa = await state(A), sb = await state(B);
  check('Alice (searched first) hosts, Bob is the guest', sa.role === 'host' && sb.role === 'guest', JSON.stringify([sa.role, sb.role]));
  check('a ranked match against a live opponent', sa.rk.live && !sa.rk.ai && sb.rk.live && sa.mode === 'online', JSON.stringify(sa.rk));
  const celes = [await A.page.evaluate(() => LF.prog.RK.opp.cele), await B.page.evaluate(() => LF.prog.RK.opp.cele)];
  check('each knows the celebration the other chose (for the results screen)', celes.join() === 'dance,wiggle', celes.join());
  const looks = [await A.page.evaluate(() => [LF.prog.RK.opp.card, LF.prog.RK.opp.entrance].join()), await B.page.evaluate(() => [LF.prog.RK.opp.card, LF.prog.RK.opp.entrance].join())];
  check('...and the Title Card and entrance (the versus screen showed each in the other\'s card)', looks.join('|') === 'space,|toxic,beckon' && A.foeCard === 'space' && B.foeCard === 'toxic', { looks, vs: [A.foeCard, B.foeCard] });
  const vic = await B.page.evaluate(() => LF.prog.RK.opp.vic);
  check('...and the victory cinematic her win would play (js/cine.js), so Bob sees the same one', vic === 'punk', vic);
  check('the arena names them, tagged LIVE', sa.foeN === 'Bob' && sb.foeN === 'Alice' && sa.tag === 'LIVE' && sa.tagShown, JSON.stringify([sa.foeN, sb.foeN, sa.tag]));
  await shot(A.page, 'o02-arena-host'); await shot(B.page, 'o03-arena-guest');
  // each phone brings its own level's health, and both phones agree on both
  await A.page.waitForFunction(() => LF.G.b.max === 260, null, { timeout: 4000 }).catch(() => {});
  await B.page.waitForFunction(() => LF.G.b.max === 270 && LF.G.p.max === 260, null, { timeout: 4000 }).catch(() => {});
  const hpOf = P => P.page.evaluate(() => [LF.G.p.max, LF.G.b.max, LF.G.p.hp, LF.G.b.hp, document.getElementById('hpYouN').textContent, document.getElementById('hpBotN').textContent].join());
  const [ha, hb] = [await hpOf(A), await hpOf(B)];
  check('each player brings their own level\'s health (Alice 270, Bob 260), on both phones', ha === '270,260,270,260,270,260' && hb === '260,270,260,270,260,270', JSON.stringify([ha, hb]));
  await A.page.evaluate(() => LF.prog.hurt('b', 30));
  await B.page.waitForFunction(() => LF.G.p.hp === 230 && document.querySelector('#hpYou i').style.width.startsWith('88.4'), null, { timeout: 4000 })
    .then(() => check('a hit on the guest shows on its phone against its own health (230 of 260)', true), async () => check('a hit on the guest shows on its phone against its own health (230 of 260)', false, await hpOf(B)));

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
  await A.page.waitForFunction(() => !LF.net.role && LF.net.mode !== 'online', null, { timeout: 5000 }).then(() => check('both leave the match room afterwards', true), () => check('both leave the match room afterwards', false));
  await home(A); await home(B);

  // ---- 2. a rematch where Bob leaves part way: Bob loses, Alice wins ----
  await battle(B); await B.page.waitForTimeout(300); await battle(A);
  await Promise.all([intoArena(A), intoArena(B)]);
  await A.page.waitForFunction(() => LF.G.phase === 'play' && LF.net.role, null, { timeout: 8000 });
  await B.page.waitForFunction(() => LF.G.phase === 'play' && LF.net.role, null, { timeout: 8000 });
  check('this time Bob searched first and hosts', (await state(B)).role === 'host' && (await state(A)).role === 'guest');
  await B.page.click('#duel');      // in a live match the Leave button takes Home's place: tap, then tap again to be sure
  await B.page.waitForFunction(() => /Sure/.test(document.getElementById('duel').textContent), null, { timeout: 2000 });
  await B.page.click('#duel');
  await Promise.all([A.page.waitForSelector('#res', { timeout: 20000 }), B.page.waitForSelector('#res', { timeout: 5000 })]);
  const la2 = await last(A), lb2 = await last(B);
  check('leaving: a defeat for Bob, a win for Alice', lb2.res === 'loss' && lb2.ab && la2.res === 'win', JSON.stringify([la2, lb2]));
  await home(A); await home(B);

  // ---- 3. alone: Battle still finds a bot (after a short look) ----
  await B.context.close();
  await A.page.waitForFunction(() => LFOnline.stat.online === 1, null, { timeout: 5000 }).catch(() => {});
  const t0 = Date.now();
  await battle(A);
  const vs3 = await intoArena(A, 12000);
  const s3 = await state(A);
  check('alone: a bot opponent, tagged AI', s3.rk && s3.rk.ai && !s3.rk.live && /Rank [\d,]+ AI/.test(vs3) && s3.tag === 'AI', JSON.stringify([s3.rk, s3.tag, vs3.slice(0, 60)]));
  check('alone: the bot comes quickly', Date.now() - t0 < 9000, (Date.now() - t0) + ' ms');
  await A.page.evaluate(() => LF.prog.hurt('b', 999));
  await A.page.waitForSelector('#res', { timeout: 8000 });
  await home(A);
  await A.context.close();

  // ---- 4. no server at all: still a bot ----
  const C = await phone('Cara', 'ws://127.0.0.1:9/ws');
  await battle(C);
  const vs4 = await intoArena(C, 12000);
  check('no server: a bot opponent', (await state(C)).rk.ai && /Rank [\d,]+ AI/.test(vs4), vs4.slice(0, 60));
  await C.context.close();
} catch (err) { fail++; console.log('FAIL', err.stack || err.message); }

check('no page errors', !allErrors.length, allErrors.slice(0, 5).join(' | '));
await browser.close();
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
