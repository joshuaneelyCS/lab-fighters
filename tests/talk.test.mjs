// Headless checks for the phrases in a match (js/ui/talk.js, css/talk.css, LF_CONFIG.talk): the speech bubble at the bottom left is
// there against someone else only, opens six phrases, and what you say pops up by your robot, stays on the screen and goes again; a
// short rest between two; it goes on through the winner's film and the results, clear of the words and the buttons; a stroke on the arena puts the phrases away and still counts; a ranked bot answers. Then two phones in a live
// ranked match: each one's phrase shows on the other's screen, at the far end, host and guest alike.
// The second part needs the matchmaking server: npm run server:dev, then node tests/talk.test.mjs ws://127.0.0.1:8799/ws
// Usage: node tests/talk.test.mjs [ws url]   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests)
import { createRequire } from 'module';
import { pathToFileURL, fileURLToPath } from 'url';
import path from 'path';
import os from 'os';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href + '?frame=0&av';
const WS = process.argv[2] || null, SLOW = 60000;
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const ALL = { spear: 1, wall: 1, crawler: 1, hand: 1, ball: 1, laser: 1, mirror: 1, bear: 1, battery: 1 };
const browser = await chromium.launch({ executablePath: EXE, headless: true });

async function phone(name, o = {}) {
  const context = await browser.newContext({ viewport: { width: o.w || 440, height: o.h || 956 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  await context.addInitScript(([own, n, ws]) => {
    if (!localStorage.getItem('badchem-alpha2')) localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: n, sv: 2,
      ob: { v: 7, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: {}, copies: {}, lvl: {}, own, bp: own }, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000 } }));
    localStorage.setItem('lf.online.url', ws || 'off');
  }, [ALL, name, o.ws || null]);
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_FAILED|ERR_CONNECTION|net::|WebSocket|status of 4/.test(m.text())) errors.push(m.text()); });
  await page.goto(URL_);
  await page.waitForFunction(() => window.LF && LF.G && LF.scr === 'home', null, { timeout: SLOW });
  const P = { name, context, page, errors, E: (fn, arg) => page.evaluate(fn, arg) };
  P.until = (fn, ms = 15000, arg = null) => page.waitForFunction(fn, arg, { timeout: ms }).then(() => true, () => false);
  // real touches, sent as a finger sends them (page.tap holds back a click on something still moving, and the game then presses it itself)
  P.tap = async q => { const [x, y] = await page.evaluate(q => { const r = document.querySelector(q).getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }, q); await page.touchscreen.tap(x, y); };
  P.say = async id => { await P.until(() => !document.getElementById('talkB').disabled); await P.tap('#talkB'); await page.waitForTimeout(350); await P.tap(`#talkP [data-say="${id}"]`); await P.until(i => LFUI.talk.shown.p === i, 2000, id); };
  return P;
}
const key = P => P.E(() => { const b = document.getElementById('talkB'); return !b.hidden && b.offsetWidth > 0; });
const shown = P => P.E(() => LFUI.talk.shown);

const film = P => P.until(() => LFUI.results.film && LFUI.results.film.phase === 'play' && LFUI.results.film.t > 0.5, 30000);
// over the film or the results: on the screen, and what a finger there touches
const over = (P, at) => P.E(at => { const b = document.getElementById('talkB'), r = b.getBoundingClientRect(); return document.getElementById('talkL').className === at && r.width >= 44 && r.height >= 44 && r.left >= 0 && r.top >= 0 && r.bottom <= innerHeight && b.contains(document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)); }, at);
const box1 = (P, L) => P.E(L => L.map(q => [q, ...[...document.querySelectorAll(q)].map(e => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom].map(Math.round); })]), L);
const clear = async (P, A, B) => { const get = async L => (await box1(P, L)).flatMap(x => x.slice(1)), a = await get(A), b = await get(B), vw = P.page.viewportSize(); return a.length >= A.length && b.length > 0 && a.every(p => p[0] >= 0 && p[1] >= 0 && p[2] <= vw.width && p[3] <= vw.height && b.every(q => p[2] <= q[0] || p[0] >= q[2] || p[3] <= q[1] || p[1] >= q[3])); };

// ---- 1. where it is, and what it does ----
{
  const P = await phone('Ada'), { E, page } = P;
  const cfg = await E(() => LF_CONFIG.talk.say.map(s => [s.id, s.text, s.back.every(b => LF_CONFIG.talk.say.some(q => q.id === b))]));
  check('six phrases, each with its own id, and every answer is one of them', cfg.length === 6 && new Set(cfg.map(c => c[0])).size === 6 && cfg.every(c => c[2]), cfg.map(c => c[1]).join(' '));
  await E(() => LF.prog.practice()); await page.waitForTimeout(300);
  check('practice: nobody to talk to, no speech bubble', !await key(P));
  await E(() => LF.goHome()); await page.waitForTimeout(300);
  await E(() => LF.prog.sandbox()); await page.waitForTimeout(300);
  check('the Sandbox: none either', !await key(P));
  await E(() => LF.goHome()); await page.waitForTimeout(300);

  await E(() => { Object.assign(LF_CONFIG.talk.bot, { hello: 0, back: 0 }); LF.prog.startRanked(LFMatchmaking.makeOpponent(LFProgress.findRequest())); LF.bot(false); });
  check('a ranked match has it', await P.until(() => !document.getElementById('talkB').hidden));
  await P.until(() => LF.scr === 'arena' && LF.G.phase !== 'over'); await page.waitForTimeout(200);
  const at = await E(() => { const r = q => { const b = document.querySelector(q).getBoundingClientRect(); return { l: b.left, t: b.top, r: b.right, b: b.bottom, w: b.width, h: b.height }; }; return { key: r('#talkB'), slots: r('#slotsYou'), H: innerHeight, W: innerWidth }; });
  check('at the bottom left, clear of the cooldown slots, big enough for a thumb', at.key.l >= 8 && at.key.r < at.slots.l && at.key.b <= at.H && at.key.t > at.H * 0.85 && at.key.w >= 44 && at.key.h >= 44, at);
  check('the phrases are away to begin with, and take no touches', await E(() => document.getElementById('talkP').inert && getComputedStyle(document.getElementById('talkP')).pointerEvents === 'none'));
  await P.tap('#talkB'); await page.waitForTimeout(350);
  const tray = await E(() => [...document.querySelectorAll('#talkP [data-say]')].map(b => { const r = b.getBoundingClientRect(); return { t: b.textContent, ok: r.left >= 0 && r.right <= innerWidth && r.top >= 0 && r.bottom <= innerHeight && r.height >= 44 && document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2) === b }; }));
  check('a tap opens all six, on the screen, each one a finger can hit', tray.length === 6 && tray.every(t => t.ok), tray);

  // a stroke on the arena while they're open: away they go, and the stroke is drawn
  const n0 = await E(() => LF.G.p.walls.length);
  const cdp = await P.context.newCDPSession(page), y = 600, pts = [[330, y], [360, y], [390, y], [415, y]];
  await E(() => { LF.G.gate = 0; });
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: 300, y }] });
  for (const [x, yy] of pts) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x, y: yy }] }); await page.waitForTimeout(20); }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] });
  check('drawing on the arena puts them away', await P.until(() => !LFUI.talk.isOpen));
  check('...and the stroke still counts: a wall', await P.until(n => LF.G.p.walls.length > n, 5000, n0));
  check('...and nothing was said', (await shown(P)).p === null);

  const hp = await E(() => [LF.G.p.hp, LF.G.b.hp]);
  await P.say('luck');
  check('a phrase: up in a bubble by your robot, and the phrases are away', (await shown(P)).p === 'luck' && !await E(() => LFUI.talk.isOpen));
  await page.waitForTimeout(450);
  const box = (cls) => E(c => { const e = document.querySelector('.talk.' + c); if (!e) return null; const r = e.getBoundingClientRect(), h = LF.toScreen(200, LF.standY(c === 'you' ? 'p' : 'b')); return { text: e.textContent, l: r.left, r: r.right, t: r.top, b: r.bottom, rx: h.x, ry: h.y, W: innerWidth, H: innerHeight }; }, cls);
  const you = await box('you');
  check('it reads "Good luck!", right of your robot, whole on the screen', you && you.text === 'Good luck!' && you.l > you.rx && you.r <= you.W && Math.abs((you.t + you.b) / 2 - you.ry) < 40, you);
  check('the key rests a moment, so nobody can flood the other', await E(() => document.getElementById('talkB').disabled && LFUI.talk.say('gg') === false && LFUI.talk.shown.p === 'luck'));
  check('...then it is ready again', await P.until(() => !document.getElementById('talkB').disabled, 6000));
  await E(() => LFUI.talk.hear('gg')); await page.waitForTimeout(450);
  // (over their health bar when there is room above it, else under their robot: either way it covers none of their name, bar or level)
  const foe = await box('bot'), bar = await E(() => ['foeN', 'hpwBot', 'lvBot'].map(id => { const r = document.getElementById(id).getBoundingClientRect(); return { id, l: r.left, r: r.right, t: r.top, b: r.bottom }; }));
  const hits = foe ? bar.filter(r => r.r > foe.l && r.l < foe.r && r.b > foe.t && r.t < foe.b).map(r => r.id) : null;
  check('what they say is by their robot, clear of their name, their health bar and their level', foe && foe.text === 'Good game!' && foe.l >= 0 && foe.r <= foe.W && !hits.length && foe.b < foe.H / 2 && Math.abs(foe.r - foe.rx) < 40, { foe, bar, hits });
  check('both bubbles go away by themselves', await P.until(() => !document.querySelector('.talk') && !LFUI.talk.shown.p && !LFUI.talk.shown.b, 8000));
  check('only a phrase we know is ever shown', await E(() => LFUI.talk.hear('<b>rude</b>') === false && LFUI.talk.hear(null) === false && LFUI.talk.hear({}) === false && !document.querySelector('.talk')));
  check('talking touches nothing in the match', JSON.stringify(await E(() => [LF.G.p.hp, LF.G.b.hp])) === JSON.stringify(hp));

  // a ranked bot answers, with one of the answers to what you said
  await E(() => { Object.assign(LF_CONFIG.talk.bot, { back: 1, wait: [0.3, 0.4] }); });
  await P.say('boom');
  check('a ranked bot answers', await P.until(() => !!LFUI.talk.shown.b, 4000) && await E(() => LF_CONFIG.talk.say.find(s => s.id === 'boom').back.includes(LFUI.talk.shown.b)), await shown(P));
  // the match is over: the key goes on through the winner's film and the results
  await E(() => { Object.assign(LF_CONFIG.talk.bot, { gg: 1, ggAt: [0.2, 0.3], gone: [60, 60], back: 0 }); LF.prog.hurt('b', 9999); });
  await film(P);
  check('the winner\'s film: the key is there, under the name, in the frame', await over(P, 'film') && await clear(P, ['#talkB'], ['.cn-who']), await box1(P, ['#talkB', '.cn-who']));
  check('a bot says "Good game!" too', await P.until(() => LFUI.talk.shown.b === 'gg', 5000));
  const f0 = await E(() => LFUI.results.film.t);
  await P.say('yeah');
  check('a phrase said in the film: up by the key, and the film goes on, nothing skipped', (await shown(P)).p === 'yeah' && await E(t => LFUI.results.film && LFUI.results.film.phase === 'play' && LFUI.results.film.t > t, f0));
  check('then the results, and what was just said comes along', await P.until(() => LFUI.results.open, 30000) && await P.until(() => document.getElementById('talkL').className === 'res'));
  await page.waitForTimeout(900);
  check('the results: the key is over your words, clear of both buttons, and takes a finger', await over(P, 'res') && await clear(P, ['#talkB'], ['.px-word.top', '.who.top', '.px-btn']), await box1(P, ['#talkB', '.px-word.top', '.px-btn']));
  await P.say('gg'); await E(() => LFUI.talk.hear('nice')); await page.waitForTimeout(400);
  check('a phrase said there skips nothing and leaves nothing', (await shown(P)).p === 'gg' && await E(() => LFUI.results.open));
  check('both bubbles are whole on the screen, clear of the words, what you won and the buttons', await clear(P, ['.talk.you', '.talk.bot'], ['.px-word', '.px-nm', '.px-gain', '.px-btn']), await box1(P, ['.talk.you', '.talk.bot', '.px-word', '.px-gain']));
  // the bot is gone after a while, as a player would be: the key stays, nobody answers
  await E(() => { Object.assign(LF_CONFIG.talk.bot, { back: 1, wait: [0.2, 0.3] }); });
  await P.say('boom'); check('the bot still answers for a while', await P.until(() => ['uhoh', 'nice'].includes(LFUI.talk.shown.b), 4000));
  await P.tap('#res [data-act="home"]');
  check('OKAY goes Home, and the key and the bubbles are gone', await P.until(() => LF.scr === 'home' && document.getElementById('talkB').hidden && document.getElementById('talkL').hidden && !document.querySelector('.talk'), 8000));
  check('...and the key is back where matches have it', await E(() => document.getElementById('talkB').parentNode.matches('.hud.you')));
  await E(() => { Object.assign(LF_CONFIG.talk.bot, { hello: 1, hi: [0.2, 0.3] }); LF.goHome(); LF.prog.startRanked(LFMatchmaking.makeOpponent(LFProgress.findRequest())); LF.bot(false); });
  check('now and then a bot wishes you luck as the match starts', await P.until(() => LFUI.talk.shown.b === 'luck', 8000));
  check('no errors', P.errors.length === 0, P.errors.slice(0, 3));
  await P.context.close();

  const S = await phone('Sam', { w: 320, h: 568 });
  await S.E(() => { Object.assign(LF_CONFIG.talk.bot, { hello: 0, back: 0 }); LF.prog.startRanked(LFMatchmaking.makeOpponent(LFProgress.findRequest())); LF.bot(false); });
  await S.until(() => !document.getElementById('talkB').hidden && LF.scr === 'arena'); await S.page.waitForTimeout(300);
  await S.say('gg'); await S.E(() => LFUI.talk.hear('gg')); await S.page.waitForTimeout(450);
  const sm = await S.E(() => ['#talkB', '#talkP', '.talk.you', '.talk.bot', '#slotsYou'].map(q => { const r = document.querySelector(q).getBoundingClientRect(); return [Math.round(r.left), Math.round(r.right)]; }));
  check('on the narrowest phone it all still fits', sm.every(([l, r]) => l >= 0 && r <= 320) && sm[0][1] <= sm[4][0], sm);
  await S.E(() => LF.prog.hurt('p', 9999)); await film(S);
  check('the narrowest phone, a defeat: the key in the winner\'s film too', await over(S, 'film') && await clear(S, ['#talkB'], ['.cn-who']), await box1(S, ['#talkB', '.cn-who']));
  await S.tap('#talkB'); await S.page.waitForTimeout(350);
  check('...its six phrases on the screen', (await box1(S, ['#talkP button']))[0].slice(1).every(r => r[0] >= 0 && r[2] <= 320 && r[1] >= 0));
  await S.until(() => LFUI.results.open, 30000); await S.page.waitForTimeout(900); await S.say('gg'); await S.E(() => LFUI.talk.hear('gg')); await S.page.waitForTimeout(400);
  check('...and on the results, clear of the words and the buttons', await over(S, 'res') && await clear(S, ['#talkB', '.talk.you', '.talk.bot'], ['.px-word', '.px-nm', '.px-gain', '.px-btn']), await box1(S, ['#talkB', '.talk.you', '.talk.bot', '.px-word', '.px-gain']));
  check('no errors there', !S.errors.length, S.errors.slice(0, 3));
  await S.context.close();
}

// ---- 2. two phones, a live ranked match ----
if (!WS) console.log('SKIP  two phones: no server given (node tests/talk.test.mjs ws://127.0.0.1:8799/ws)');
else {
  const A = await phone('Alice', { ws: WS }), B = await phone('Bob', { ws: WS });
  for (const P of [A, B]) { await P.until(() => LFOnline.up, SLOW); await P.E(() => { Object.assign(LF_CONFIG.online, { wait: 120, alone: 120 }); }); }
  await A.E(() => LFUI.match.start({})); await A.page.waitForTimeout(600); await B.E(() => LFUI.match.start({}));
  for (const P of [A, B]) if (!await P.until(() => LF.prog.RK && LF.prog.RK.opp.live && LF.net.role && LF.G.phase === 'play', SLOW)) throw new Error(P.name + ': no live match');
  for (const P of [A, B]) await P.until(() => !document.getElementById('vs'), SLOW);   // (the fight screen fades over the countdown: a finger would land on it)
  const role = [await A.E(() => LF.net.role), await B.E(() => LF.net.role)];
  check('a live match, one hosting, one the guest', role.slice().sort().join() === 'guest,host', role);
  check('both have the key', await key(A) && await key(B));
  await A.say('luck');
  check('what Alice says pops up on Bob\'s screen, at the far end', await B.until(() => LFUI.talk.shown.b === 'luck' && document.querySelector('.talk.bot').textContent === 'Good luck!'), await shown(B));
  check('...and on her own by her robot', (await shown(A)).p === 'luck' && (await shown(A)).b === null);
  await B.say('nice');
  check('what Bob says pops up on hers', await A.until(() => LFUI.talk.shown.b === 'nice'), await shown(A));
  // the same phrase again counts again; one phrase shows once, however often the duel's updates carry it
  await B.until(() => !LFUI.talk.shown.b, 8000);
  await B.E(() => { window.HEARD = 0; const h = LFUI.talk.hear; LFUI.talk.hear = id => { HEARD++; return h(id); }; });
  await A.say('luck');
  check('the same phrase said again is shown again', await B.until(() => LFUI.talk.shown.b === 'luck'));
  await B.page.waitForTimeout(1500);
  check('...once, though every update of the duel carries it', await B.E(() => HEARD) === 1, await B.E(() => HEARD));
  check('a live player gets no bot\'s answers', await A.E(() => LFUI.talk.due === null) && await B.E(() => LFUI.talk.due === null));
  const w0 = await A.E(() => LF.G.b.walls.length);
  await B.E(() => { LF.cast('p', 'wall', 195, 600); });
  check('the duel goes on as before: Bob\'s wall reaches Alice', await A.until(n => LF.G.b.walls.length > n, 15000, w0));
  // the knockout: there is still a moment for "Good game!"
  const host = role[0] === 'host' ? A : B, guest = host === A ? B : A;
  await host.E(() => LF.prog.hurt('b', 9999));
  const ko = await guest.until(() => LF.G.phase === 'ko', 10000);
  if (ko) await guest.E(() => { LFUI.talk.say('gg'); });
  check('"Good game!" as the match ends still gets across', ko && await host.until(() => LFUI.talk.shown.b === 'gg', 4000));
  // the winner's film, then the results: still there for each other
  await Promise.all([film(A), film(B)]);
  await A.say('nice'); check('in the winner\'s film, what Alice says shows on Bob\'s phone', await B.until(() => LFUI.talk.shown.b === 'nice', 5000), await shown(B));
  await Promise.all([A, B].map(P => P.until(() => LFUI.results.open, 40000))); await A.page.waitForTimeout(2500);
  await B.say('gg'); check('on the results, what Bob says shows on hers', await A.until(() => LFUI.talk.shown.b === 'gg', 5000), await shown(A));
  await A.say('yeah'); check('...and her answer on his', await B.until(() => LFUI.talk.shown.b === 'yeah', 5000), await shown(B));
  // one leaves: the other keeps the results, and the key (nothing says they have gone, as nothing says who is a bot)
  await A.tap('#res [data-act="home"]');
  check('Alice goes Home: out of the match, the key gone', await A.until(() => LF.scr === 'home' && document.getElementById('talkB').hidden && !LFOnline.room, 8000));
  check('Bob keeps his results and his key', await B.until(() => !LFOnline.room, 8000) && await B.E(() => LFUI.results.open && !document.getElementById('talkB').hidden));
  await B.say('luck'); check('...and it still works there', (await shown(B)).p === 'luck');
  // and straight into another match with each other: nothing is left over from the last
  await B.tap('#res [data-act="again"]'); await A.until(() => !document.querySelector('.ov'), 8000); await A.page.waitForTimeout(600); await A.E(() => LFUI.match.start({}));
  check('FIGHT AGAIN finds the next match, with a key of its own', (await Promise.all([A, B].map(P => P.until(() => LF.prog.RK && LF.prog.RK.opp.live && LF.G.phase === 'play' && !document.getElementById('talkB').hidden && document.getElementById('talkL').hidden && !LFUI.talk.shown.b, SLOW)))).every(Boolean));
  check('no errors on either phone', !A.errors.length && !B.errors.length, A.errors.concat(B.errors).slice(0, 3));
}
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
