// Headless checks for the match presentation (js/present.js, js/present-cards.js): the Title Card registry (a new card
// works without touching the engine), each player's choices and their defaults, the timeline's sound cues in order, the
// versus screen's tap-to-skip, the victory screen's rewards arriving one at a time and all there after a skip or with
// reduced motion, a Title Card saved with your profile and sent online, the developer tools' camera viewer, and picking
// your Title Card and entrance on the profile (VS plays the screen over it).
// Chrome's headless shell, no windows. The robots are drawn in software here, so the page asks for them with ?av.
// Usage: node tests/present.test.mjs [screenshotDir]
//   PLAYWRIGHT_CORE: path to a playwright-core package; CHROME_SHELL: path to chrome-headless-shell.
import { createRequire } from 'module';
import { fileURLToPath, pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const PW = process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core');
const { chromium } = require(PW);
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const here = path.dirname(fileURLToPath(import.meta.url));
const URL_ = pathToFileURL(path.join(here, '..', 'index.html')).href;
const SHOTS = process.argv[2] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const sleep = ms => new Promise(r => setTimeout(r, ms));
const shot = async (page, name) => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, name + '.png') }); };
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });

// a phone with training done, on the home screen. opts.motion: animations on (otherwise reduced motion)
async function open(opts = {}) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 1, isMobile: true, hasTouch: true, reducedMotion: opts.motion ? 'no-preference' : 'reduce' });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g/.test(m.text())) errors.push(m.text()); });
  await page.goto(URL_ + '?av');
  await page.waitForFunction(() => window.LF && window.LF.G && window.LFAvatar && window.LFPresent);
  await page.evaluate(() => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove()); });
  await sleep(200);
  return { context, page, errors };
}
// the results as after a match (nothing saved); o: {result, promoted, show (results.show's options)}
const results = (page, o) => page.evaluate(o => {
  const q = LFProgress.pro, n = LFLabs.of(q.rp).n, opp = LFMatchmaking.makeOpponent(LFProgress.findRequest());
  const d = o.result === 'win' ? 30 : o.result === 'loss' ? -15 : 0, c = o.result === 'win' ? 30 : 10;
  LFUI.results.show({ id: 'test', t: Date.now(), result: o.result, abandoned: false, opp, rp: { before: q.rp, after: q.rp + d, delta: d },
    coins: { earned: c, promo: 0, after: q.coins + c }, promoted: o.promoted || [], reached: [], lab: { before: n, after: n } }, o.show || {});
}, o);
const chips = page => page.evaluate(() => ({ on: [...document.querySelectorAll('#res .g')].map(g => g.classList.contains('on')), rp: document.querySelector('#res [data-n="rp"]').textContent,
  co: document.querySelector('#res [data-n="co"]').textContent, unl: document.querySelectorAll('#res .unl .u').length }));

// ---- 1. the Title Cards and each player's choices ----
{
  const { page, context, errors } = await open();
  const R = await page.evaluate(() => {
    const ids = LFCards.list().map(c => c.id);
    const you = LFPresent.loadout({ side: 'you' }), foe = LFPresent.loadout({ side: 'foe', name: 'Bob' }), bad = LFPresent.loadout({ side: 'foe', card: 'nope', entrance: 'moonwalk', name: 'Bob' });
    return { ids, you, foe, bad, again: LFPresent.loadout({ side: 'foe', name: 'Bob' }).defeat === foe.defeat,
      cams: Object.keys(LFPresent.CAMS).length, ent: Object.keys(LFPresent.ENTRANCES), def: Object.keys(LFPresent.DEFEATS) };
  });
  check('nine Title Cards, the lab and the furnace among them', R.ids.length === 9 && ['lab', 'furnace', 'club', 'toxic', 'reactor', 'frozen', 'space', 'comic', 'manga'].every(k => R.ids.includes(k)), R.ids.join());
  check('your defaults: the furnace card, the guard, the flex; theirs: the lab card, pointing', R.you.card === 'furnace' && R.you.entrance === 'guard' && R.you.victory === 'flex' && R.foe.card === 'lab' && R.foe.entrance === 'point', { you: R.you, foe: R.foe });
  check('an unknown card or entrance falls back to the default', R.bad.card === 'lab' && R.bad.entrance === 'point', R.bad);
  check('a player\'s defeat is picked by their name, the same every time', R.again && R.def.includes(R.foe.defeat), R.foe.defeat);
  check('entrances, defeats and camera presets to choose from', R.ent.length >= 4 && R.def.length >= 3 && R.cams >= 10, { ent: R.ent, def: R.def, cams: R.cams });
  // a new card from outside the engine: added, then shown
  await page.evaluate(() => LFCards.add({ id: 'test-card', name: 'Test card', pal: { base: '#1a8f6e', deep: '#062a20', glow: '#7affd0' }, paint: ['burst'], fx: ['stars'] }));
  await page.evaluate(() => LFUI.match.preview({ you: { card: 'test-card' } }));
  await page.waitForSelector('#vs'); await sleep(400);
  const V = await page.evaluate(() => {
    const h = document.querySelector('#vs .half.bot'), bg = h.querySelector('.px-bg'), x = bg.getContext('2d').getImageData(bg.width >> 1, bg.height >> 1, 1, 1).data;
    return { card: h.dataset.card, w: bg.width, px: [...x].slice(0, 3), fx: h.querySelectorAll('.pfx-stars i').length, top: document.querySelector('#vs .half.top').dataset.card };
  });
  check('a card added with LFCards.add is drawn behind your robot, effects and all', V.card === 'test-card' && V.w > 100 && V.px.some(v => v > 0) && V.fx > 0, V);
  await shot(page, 'pr1-versus-test-card');
  await page.waitForFunction(() => !document.getElementById('vs'), null, { timeout: 8000 });
  // saved with your profile, sent online, checked on load
  const S = await page.evaluate(() => { LFProgress.setLook('card', 'space'); LFProgress.setLook('entrance', 'beckon'); const p = LFOnline.profileOf({ rp: 0 }); return { card: p.card, entrance: p.entrance }; });
  check('your Title Card and entrance go online with your profile', S.card === 'space' && S.entrance === 'beckon', S);
  await page.reload(); await page.waitForFunction(() => window.LF && window.LFProgress);
  check('...and are saved', await page.evaluate(() => LFProgress.pro.look.card === 'space' && LFProgress.pro.look.entrance === 'beckon'));
  await page.evaluate(() => { LFProgress.pro.look.card = '<b>x</b>'; LFProgress.save(); });
  await page.reload(); await page.waitForFunction(() => window.LF && window.LFProgress);
  check('a card id that isn\'t one is dropped on load', await page.evaluate(() => LFProgress.pro.look.card === ''));
  check('no page errors (cards)', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---- 2. in motion: the cues in order, the tap that skips the versus screen ----
{
  const { page, context, errors } = await open({ motion: true });
  await page.evaluate(() => { window.__cues = []; const t0 = performance.now(); LFPresent.on((n, i) => __cues.push([n, +((performance.now() - t0) / 1000).toFixed(2), !!i.quiet])); LFUI.match.preview(); });
  await page.waitForSelector('#vs');
  await page.waitForFunction(() => document.getElementById('vs') && document.getElementById('vs').classList.contains('px-vs-on'), null, { timeout: 8000 });
  await sleep(700);
  await shot(page, 'pr2-versus');
  const mid = await page.evaluate(() => ({ cues: __cues.map(c => c[0]), info: document.querySelectorAll('#vs .who.in').length, three: document.getElementById('vs').classList.contains('three') }));
  check('versus: both cards in at once, the collision, then VS', mid.cues.join() === 'entrance,collide,vs', mid.cues.join());
  check('...each player\'s details in, the robots drawn', mid.info === 2 && mid.three, mid);
  await page.mouse.click(200, 400);
  await page.waitForFunction(() => !document.getElementById('vs'), null, { timeout: 3000 }).catch(() => {});
  const gone = await page.evaluate(() => ({ vs: !!document.getElementById('vs'), busy: LFUI.match.busy, last: __cues[__cues.length - 1][0] }));
  check('a tap cuts straight to the arena (here, a preview: away)', !gone.vs && !gone.busy && gone.last === 'toBattle', gone);

  // a win: the rewards one at a time, after the freeze-frame
  await page.evaluate(() => { __cues.length = 0; });
  await results(page, { result: 'win', promoted: [2], show: { you: { victory: 'flex' }, foe: { defeat: 'kneel' } } });
  await page.waitForSelector('#res');
  await page.waitForFunction(() => document.querySelectorAll('#res .g.on').length === 2, null, { timeout: 25000 });   // (the credits last: they fall first)
  await sleep(1400);
  await shot(page, 'pr3-results-win');
  const W = await page.evaluate(() => ({ cues: __cues.map(c => c[0]), t: __cues, freeze: LFUI.results.scene.freezeAt + LFUI.results.scene.freezeFor }));
  const at = n => (W.t.find(c => c[0] === n) || [])[1];
  check('victory: the entrance, VICTORY, DEFEAT, the freeze, then each reward', ['entrance', 'victory', 'defeat', 'freeze'].every(n => W.cues.includes(n)) && W.cues.filter(n => n === 'reward').length === 2 && at('victory') < at('freeze') && at('freeze') < at('reward'), W.cues.join());
  check('...the kneel\'s fist hits the floor with a thud', W.cues.includes('thud'), W.cues.join());
  check('...the Research Points count up, ticking as they go', W.cues.filter(n => n === 'count').length >= 2, W.cues.filter(n => n === 'count').length);   // (a tick a frame at most: few frames in software)
  const C = await chips(page);
  check('...and land on what you got, the unlocks after them', C.on.every(Boolean) && C.rp === '+30' && C.co === '+30' && C.unl >= 1, C);
  await page.click('#res [data-act="home"]');
  await page.waitForFunction(() => !document.getElementById('res'), null, { timeout: 4000 });

  // skipped at once: everything there, the robots still going
  await results(page, { result: 'win', promoted: [2] });
  await page.waitForSelector('#res'); await sleep(250);
  await page.mouse.click(200, 300);
  await sleep(100);
  const K0 = await chips(page), falls = await page.evaluate(() => LFUI.credits.cur && LFUI.credits.cur.n), t1 = await page.evaluate(() => LFUI.results.scene.t);
  await sleep(500);
  const t2 = await page.evaluate(() => LFUI.results.scene.t);
  check('a tap skips to the end: every reward shown at once, and your credits fall', K0.rp === '+30' && K0.unl >= 1 && falls === 30, { K0, falls });
  await page.evaluate(() => LFUI.credits.cur && LFUI.credits.cur.finish()); await sleep(100); const K = await chips(page);
  check('...then they are there too', K.on.every(Boolean) && K.rp === '+30' && K.co === '+30' && K.unl >= 1, K);
  check('...and the robots go on moving', t2 > t1 + 0.3, { t1, t2 });
  await page.click('#res [data-act="home"]');
  await page.waitForFunction(() => !document.getElementById('res'), null, { timeout: 4000 });
  check('no page errors (in motion)', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---- 3. reduced motion: the finished picture, every reward there ----
{
  const { page, context, errors } = await open();
  await results(page, { result: 'loss', promoted: [] });
  await page.waitForSelector('#res'); await sleep(300);
  const C = await chips(page), D = await page.evaluate(() => ({ skip: document.getElementById('res').classList.contains('px-skip'), h1: document.querySelector('#res h1').textContent, word: getComputedStyle(document.querySelector('#res .px-word.top')).opacity }));
  check('reduced motion: the rewards already counted', C.on.every(Boolean) && C.rp === '−15' && C.co === '+10', C);
  check('...DEFEAT for you, VICTORY over them, no animations', D.skip && D.h1 === 'DEFEAT' && D.word === '1', D);
  await shot(page, 'pr4-results-reduced');
  await page.evaluate(() => LFUI.results.close(true));
  // the developer tools' camera viewer: each preset in turn
  await page.evaluate(() => LFPresent.viewer({ card: 'club', move: 'flex' }));
  await page.waitForSelector('.px-cam'); await sleep(300);
  const a = await page.evaluate(() => document.querySelector('.px-cam .px-camui b').textContent);
  await page.click('.px-cam [data-c="next"]');
  const b = await page.evaluate(() => document.querySelector('.px-cam .px-camui b').textContent);
  await shot(page, 'pr5-cameras');
  await page.click('.px-cam [data-c="close"]');
  check('the camera viewer steps through the presets and closes', a === 'visor' && b === 'helmet' && !(await page.$('.px-cam')), { a, b });
  check('the clock\'s speed is clamped (slow motion for previews)', await page.evaluate(() => { LFPresent.speed = 0; const lo = LFPresent.speed; LFPresent.speed = 9; const hi = LFPresent.speed; LFPresent.speed = 1; return lo === 1 && hi === 2; }));
  check('no page errors (reduced motion)', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---- 4. choosing your Title Card and entrance on the profile ----
{
  const { page, context, errors } = await open({ motion: true });
  await page.evaluate(() => LFUI.profile.open());
  await page.waitForSelector('.pf-tc'); await sleep(1200);   // (the cards' artwork loads a moment after the sheet)
  const P = await page.evaluate(() => ({ cards: [...document.querySelectorAll('.pf-tc [data-card]')].map(b => b.dataset.card + ':' + b.getAttribute('aria-checked')),
    ents: [...document.querySelectorAll('.pf-en [data-entrance]')].map(b => b.textContent.trim() + ':' + b.getAttribute('aria-checked')),
    roles: [...document.querySelectorAll('.pf-tc, .pf-en')].map(e => e.getAttribute('role')).join(), bg: document.querySelector('.pf-av').dataset.card,
    painted: [...document.querySelectorAll('.pf-tc canvas')].every(c => c.width > 50 && c.height > 30) }));
  check('the profile offers the nine Title Cards, the furnace (your default) chosen', P.cards.length === 9 && P.cards.filter(c => c.endsWith(':true')).join() === 'furnace:true' && P.roles === 'radiogroup,radiogroup', P.cards.join());
  check('...each painted as a small tile, the chosen one behind your robot', P.painted && P.bg === 'furnace', P);
  check('...and the four entrances, Guard (your default) chosen', P.ents.join() === 'Point:false,Guard:true,Come on:false,Flex:false', P.ents.join());
  await page.evaluate(() => document.querySelector('.pf-tc').scrollIntoView({ block: 'center' }));
  await page.click('.pf-tc [data-card="frozen"]');
  await page.click('.pf-en [data-entrance="flex"]');
  const Q = await page.evaluate(() => ({ look: LFProgress.pro.look, bg: document.querySelector('.pf-av').dataset.card,
    on: [...document.querySelectorAll('.pf-tc [aria-checked="true"], .pf-en [aria-checked="true"]')].map(b => b.dataset.card || b.dataset.entrance).join() }));
  check('picking a card and an entrance saves them, and the card goes behind your robot', Q.look.card === 'frozen' && Q.look.entrance === 'flex' && Q.bg === 'frozen' && Q.on === 'frozen,flex', Q);
  await shot(page, 'pr6-profile');
  // VS: your versus screen over the profile, wearing them; a tap, and the profile is back
  await page.evaluate(() => { LF_CONFIG.matchmaking.versus = 30; });
  await page.click('.pf-try');
  await page.waitForSelector('#vs'); await sleep(1600);
  const V = await page.evaluate(() => { const v = document.getElementById('vs'); return { card: v.querySelector('.half.you').dataset.card, over: +getComputedStyle(v).zIndex > +getComputedStyle(document.querySelector('.sh')).zIndex }; });
  check('VS plays your versus screen over the profile, on your card', V.card === 'frozen' && V.over, V);
  await shot(page, 'pr7-profile-vs');
  await page.click('#vs'); await sleep(1200);
  const B = await page.evaluate(() => ({ vs: !!document.getElementById('vs'), sheet: !!document.querySelector('.sh .pf-tc'), busy: LFUI.match.busy, scr: LF.scr }));
  check('...a tap ends it, back on the profile with nothing started', !B.vs && B.sheet && !B.busy && B.scr === 'home', B);
  // kept with your profile
  await page.reload();
  await page.waitForFunction(() => window.LF && window.LF.G && window.LFAvatar && window.LFPresent);
  await page.evaluate(() => { document.querySelectorAll('.ov').forEach(e => e.remove()); LFUI.profile.open(); });
  await page.waitForSelector('.pf-tc');
  const K = await page.evaluate(() => [...document.querySelectorAll('.pf-tc [aria-checked="true"], .pf-en [aria-checked="true"]')].map(b => b.dataset.card || b.dataset.entrance).join());
  check('...and still chosen after a reload', K === 'frozen,flex', K);
  check('no page errors (profile)', errors.length === 0, errors.join(' | '));
  await context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
