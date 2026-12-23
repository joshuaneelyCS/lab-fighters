// Headless checks for the match presentation (js/present.js, js/present-cards.js): the Title Card registry (a new card
// works without touching the engine), each player's choices and their defaults, the timeline's sound cues in order, the
// versus screen's tap-to-skip, the victory screen's rewards arriving one at a time and all there after a skip or with
// reduced motion, a Title Card saved with your profile and sent online, the developer tools' camera viewer, picking your Title
// Card and entrance on the profile (VS plays the screen over it), both screens laid out on small and tall phones with long names,
// and FIGHT AGAIN going straight into the next search.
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
  const d = o.result === 'win' ? 30 : o.result === 'loss' ? -30 : 0, c = o.result === 'win' ? 30 : 10;
  LFUI.results.show({ id: 'test', t: Date.now(), result: o.result, abandoned: false, opp, rp: { before: q.rp, after: q.rp + d, delta: d },
    coins: { earned: c, promo: 0, after: q.coins + c }, promoted: o.promoted || [], reached: o.reached || [], lab: { before: n, after: n } }, o.show || {});
}, o);
const chips = page => page.evaluate(() => ({ on: [...document.querySelectorAll('#res .g')].map(g => g.classList.contains('on')), rp: document.querySelector('#res [data-n="rp"]').textContent,
  co: document.querySelector('#res [data-n="co"]').textContent }));

// ---- 1. the Title Cards and each player's choices ----
{
  const { page, context, errors } = await open();
  const R = await page.evaluate(() => {
    const ids = LFCards.list().map(c => c.id);
    const you = LFPresent.loadout({ side: 'you' }), foe = LFPresent.loadout({ side: 'foe', name: 'Bob' }), bad = LFPresent.loadout({ side: 'foe', card: 'nope', entrance: 'moonwalk', name: 'Bob' });
    return { ids, you, foe, bad, again: LFPresent.loadout({ side: 'foe', name: 'Bob' }).defeat === foe.defeat,
      cams: Object.keys(LFPresent.CAMS).length, ent: Object.keys(LFPresent.ENTRANCES), def: Object.keys(LFPresent.DEFEATS) };
  });
  check('three Title Cards: the black concrete floor, Comic and Manga', R.ids.join() === 'concrete,comic,manga', R.ids.join());
  check('everyone stands on the concrete unless they pick another; you guard and flex, they point', R.you.card === 'concrete' && R.you.entrance === 'guard' && R.you.victory === 'flex' && R.foe.card === 'concrete' && R.foe.entrance === 'point', { you: R.you, foe: R.foe });
  check('an unknown card or entrance falls back to the default', R.bad.card === 'concrete' && R.bad.entrance === 'point', R.bad);
  check('a player\'s defeat is picked by their name, the same every time', R.again && R.def.includes(R.foe.defeat), R.foe.defeat);
  check('entrances, defeats and camera presets to choose from', R.ent.length >= 4 && R.def.length >= 3 && R.cams >= 4, { ent: R.ent, def: R.def, cams: R.cams });
  // a new card from outside the engine: added, then shown
  await page.evaluate(() => LFCards.add({ id: 'test-card', name: 'Test card', pal: { base: '#1a8f6e', deep: '#062a20', glow: '#7affd0' }, paint: ['burst'], fx: ['sparks'] }));
  await page.evaluate(() => LFUI.match.preview({ you: { card: 'test-card' } }));
  await page.waitForSelector('#vs'); await sleep(400);
  const V = await page.evaluate(() => {
    const h = document.querySelector('#vs .half.top'), bg = h.querySelector('.px-bg'), x = bg.getContext('2d').getImageData(bg.width >> 1, bg.height >> 1, 1, 1).data;
    return { card: h.dataset.card, w: bg.width, px: [...x].slice(0, 3), fx: h.querySelectorAll('.pfx-sparks i').length, you: h.classList.contains('you') };
  });
  check('a card added with LFCards.add is drawn behind your robot, on top, effects and all', V.you && V.card === 'test-card' && V.w > 100 && V.px.some(v => v > 0) && V.fx > 0, V);
  await shot(page, 'pr1-versus-test-card');
  await page.waitForFunction(() => !document.getElementById('vs'), null, { timeout: 8000 });
  // saved with your profile, sent online, checked on load
  const S = await page.evaluate(() => { LFLooks.all(LFProgress.pro); LFProgress.setLook('card', 'manga'); LFProgress.setLook('entrance', 'beckon'); const p = LFOnline.profileOf({ rp: 0 }); return { card: p.card, entrance: p.entrance }; });
  check('your Title Card and entrance go online with your profile', S.card === 'manga' && S.entrance === 'beckon', S);
  await page.reload(); await page.waitForFunction(() => window.LF && window.LFProgress);
  check('...and are saved', await page.evaluate(() => LFProgress.pro.look.card === 'manga' && LFProgress.pro.look.entrance === 'beckon'));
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

  // a win: the rewards one at a time, after the words
  await page.evaluate(() => { __cues.length = 0; });
  await results(page, { result: 'win', promoted: [2], reached: [await page.evaluate(() => LFMilestones.all().find(m => m.reward.case).id)], show: { you: { victory: 'flex' }, foe: { defeat: 'kneel' } } });
  await page.waitForSelector('#res');
  await page.waitForFunction(() => document.querySelectorAll('#res .g.on').length === 3, null, { timeout: 25000 }); await sleep(1400);
  check('no credits fall on it: their number only counts up', await page.evaluate(() => !LFUI.credits.cur && /\d/.test(document.querySelector('#res [data-n="co"]').textContent)));
  await shot(page, 'pr3-results-win');
  const W = await page.evaluate(() => ({ cues: __cues.map(c => c[0]), t: __cues }));
  const at = n => (W.t.find(c => c[0] === n) || [])[1];
  check('victory: the entrance, VICTORY, DEFEAT, then each reward', ['entrance', 'victory', 'defeat'].every(n => W.cues.includes(n)) && W.cues.filter(n => n === 'reward').length === 3 && at('victory') < at('defeat') && at('defeat') < at('reward'), W.cues.join());
  const G = await page.evaluate(() => [...document.querySelectorAll('#res .who.top .g')].map(g => g.getAttribute('aria-label') + ' ' + g.querySelector('b').textContent + ' ' + (g.querySelector('img').naturalWidth > 20)));
  check('...your credits, your Chemical X and the case it reached, each with its picture, under your name on top', G.join() === 'Credits 30 true,Chemical X +30 true,Specimen case \u00d71 true', G.join());
  check('...the credits\' number is there with them', await page.evaluate(() => getComputedStyle(document.querySelector('#res [data-n="co"]')).opacity) === '1');
  check('...the kneel\'s fist hits the floor with a thud', W.cues.includes('thud'), W.cues.join());
  check('...the Chemical X counts up, ticking as they go', W.cues.filter(n => n === 'count').length >= 2, W.cues.filter(n => n === 'count').length);   // (a tick a frame at most: few frames in software)
  const C = await chips(page);
  check('...and land on what you got', C.on.every(Boolean) && C.rp === '+30' && C.co === '30', C);
  const F = await page.evaluate(() => { const R = s => document.querySelector('#res ' + s).getBoundingClientRect(), a = R('[data-act="again"]'), h = R('[data-act="home"]'), low = document.querySelector('#res .low'), n = R('.who.bot'); return { words: low.textContent.trim(), kids: low.children.length, level: Math.abs(a.top - h.top) < 1, foot: innerHeight - a.bottom, under: a.top - n.bottom, w: innerWidth, right: h.right }; });
  check('nothing over FIGHT AGAIN and OKAY says what else it unlocked, and the two stand up off the foot of the screen, under the lower robot', F.words === '' && F.kids === 1 && F.level && F.foot >= 45 && F.foot < 110 && F.under > 0 && F.right <= F.w, F);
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
  check('a tap skips to the end: every reward shown at once, and still no credits fall', K0.rp === '+30' && K0.co === '30' && !falls, { K0, falls });
  await page.evaluate(() => LFUI.credits.cur && LFUI.credits.cur.finish()); await sleep(100); const K = await chips(page);
  check('...then they are there too', K.on.every(Boolean) && K.rp === '+30' && K.co === '30', K);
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
  const C = await chips(page), D = await page.evaluate(() => ({ skip: document.getElementById('res').classList.contains('px-skip'), h1: document.querySelector('#res h1').textContent.trim(), them: document.querySelector('#res .px-word.bot').textContent.trim(), word: getComputedStyle(document.querySelector('#res .px-word.top')).opacity }));
  check('reduced motion: the rewards already counted', C.on.every(Boolean) && C.rp === '−30' && C.co === '10', C);
  check('...DEFEAT for you, on top, VICTORY for them, no animations', D.skip && D.h1 === 'DEFEAT' && D.them === 'VICTORY' && D.word === '1', D);
  await shot(page, 'pr4-results-reduced');
  await page.evaluate(() => LFUI.results.close(true));
  // the developer tools' camera viewer: each preset in turn
  await page.evaluate(() => LFPresent.viewer({ card: 'manga', move: 'flex' }));
  await page.waitForSelector('.px-cam'); await sleep(300);
  const a = await page.evaluate(() => document.querySelector('.px-cam .px-camui b').textContent);
  await page.click('.px-cam [data-c="next"]');
  const b = await page.evaluate(() => document.querySelector('.px-cam .px-camui b').textContent);
  await shot(page, 'pr5-cameras');
  await page.click('.px-cam [data-c="close"]');
  check('the camera viewer steps through the presets and closes', a === 'stand' && b === 'hero' && !(await page.$('.px-cam')), { a, b });
  check('the clock\'s speed is clamped (slow motion for previews)', await page.evaluate(() => { LFPresent.speed = 0; const lo = LFPresent.speed; LFPresent.speed = 9; const hi = LFPresent.speed; LFPresent.speed = 1; return lo === 1 && hi === 2; }));
  check('no page errors (reduced motion)', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---- 4. choosing your Title Card and entrance on the profile ----
{
  const { page, context, errors } = await open({ motion: true });
  await page.evaluate(() => { LFLooks.all(LFProgress.pro); LFUI.profile.open(); });
  await page.waitForSelector('.pf-tc'); await sleep(1200);   // (the cards' artwork loads a moment after the sheet)
  const P = await page.evaluate(() => ({ cards: [...document.querySelectorAll('.pf-tc [data-card]')].map(b => b.dataset.card + ':' + b.getAttribute('aria-checked')),
    ents: [...document.querySelectorAll('.pf-en [data-entrance]')].map(b => b.textContent.trim() + ':' + b.getAttribute('aria-checked')),
    roles: [...document.querySelectorAll('.pf-tc, .pf-en')].map(e => e.getAttribute('role')).join(), bg: document.querySelector('.pf-av').dataset.card,
    painted: [...document.querySelectorAll('.pf-tc canvas')].every(c => c.width > 50 && c.height > 30) }));
  check('the profile offers the three Title Cards, the concrete (the default) chosen', P.cards.length === 3 && P.cards.filter(c => c.endsWith(':true')).join() === 'concrete:true' && P.roles === 'radiogroup,radiogroup', P.cards.join());
  check('...each painted as a small tile, the chosen one behind your robot', P.painted && P.bg === 'concrete', P);
  check('...and the entrances, Guard (your default) chosen', P.ents.join() === 'Point:false,Guard:true,Come on:false,Flex:false,Dab:false,Shh:false,Salute:false,T-Pose:false,Hero Drop:false,Warm Up:false,Power Up:false', P.ents.join());
  await page.evaluate(() => document.querySelector('.pf-tc').scrollIntoView({ block: 'center' }));
  await page.click('.pf-tc [data-card="comic"]');
  await page.click('.pf-en [data-entrance="flex"]');
  const Q = await page.evaluate(() => ({ look: LFProgress.pro.look, bg: document.querySelector('.pf-av').dataset.card,
    on: [...document.querySelectorAll('.pf-tc [aria-checked="true"], .pf-en [aria-checked="true"]')].map(b => b.dataset.card || b.dataset.entrance).join() }));
  check('picking a card and an entrance saves them, and the card goes behind your robot', Q.look.card === 'comic' && Q.look.entrance === 'flex' && Q.bg === 'comic' && Q.on === 'comic,flex', Q);
  await shot(page, 'pr6-profile');
  // VS: your versus screen over the profile, wearing them; a tap, and the profile is back
  await page.evaluate(() => { LF_CONFIG.matchmaking.versus = 30; });
  await page.click('.pf-try');
  await page.waitForSelector('#vs'); await sleep(1600);
  const V = await page.evaluate(() => { const v = document.getElementById('vs'); return { card: v.querySelector('.half.you').dataset.card, over: +getComputedStyle(v).zIndex > +getComputedStyle(document.querySelector('.sh')).zIndex }; });
  check('VS plays your versus screen over the profile, on your card', V.card === 'comic' && V.over, V);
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
  check('...and still chosen after a reload', K === 'comic,flex', K);
  check('no page errors (profile)', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---- 5. the poster on every phone: you on top whoever won, nothing over the edge, over the line or over the buttons, the longest names whole ----
{
  const { page, context, errors } = await open();
  const bad = [], names = ['Ana', 'Xx_Dr_Catalyst_x', 'WWWWWWWWWWWWWWWW'];
  const look = () => page.evaluate(() => {
    const el = document.querySelector('#res,#vs'), W = innerWidth, H = innerHeight, R = e => { const r = e.getBoundingClientRect(); return [r.left, r.top, r.right, r.bottom]; }, out = [], S = LFPresent.SEAM, seam = x => (S.l + (S.r - S.l) * x / W) * H;
    if (!el.querySelector('.half.top.you') || !el.querySelector('.half.bot.foe')) out.push('not you on top');
    for (const k of ['top', 'bot']) {
      const w = el.querySelector('.px-word.' + k + ' svg g'), who = el.querySelector('.who.' + k), n = who.querySelector('.px-nm span'), boxes = [['name', R(n)], ['details', R(who)]]; if (w) boxes.push(['word', R(w)]);
      for (const [nm, r] of boxes) { if (r[0] < 4 || r[2] > W - 4 || r[1] < 4 || r[3] > H - 4) out.push(`${k} ${nm} off the screen`); if (k === 'top' ? r[3] > seam(r[2]) : r[1] < seam(r[0]) - 1) out.push(`${k} ${nm} over the line`); }
      if (w && R(w)[3] > R(n)[1] + 1) out.push(`${k} word on the name`);
      if (w) { const v = w.ownerSVGElement, r = R(v), at = r[0] + (r[2] - r[0]) * 5 / v.viewBox.baseVal.width; if (Math.abs(at - R(n)[0]) > 2) out.push(`${k} word and name start ${(at - R(n)[0]).toFixed(1)} apart`); }   // (5: the air round the letters in their drawing, where VICTORY's paint specks fly)
      if (n.scrollWidth > n.clientWidth + 1 && !/^W+$/.test(n.textContent)) out.push(`${k} name cut: ${n.textContent}`);
      if (getComputedStyle(n.parentNode).fontSize.replace('px', '') < 11) out.push(`${k} name too small`);
    }
    const b = [...el.querySelectorAll('.px-btn')].map(R); if (b.length) { if (b[0][2] > b[1][0] || b.some(r => r[0] < 8 || r[2] > W - 8 || r[3] > H - 8 || r[3] - r[1] < 44)) out.push('buttons ' + JSON.stringify(b)); if (R(el.querySelector('.who.bot'))[3] > b[0][1]) out.push('their name on the buttons'); }
    return out;
  });
  for (const [w, h] of [[320, 568], [375, 667], [390, 844], [430, 932], [768, 1024]]) {
    await page.setViewportSize({ width: w, height: h });
    for (const name of names) {
      for (const result of ['win', 'loss', 'draw']) {
        await results(page, { result, reached: result === 'win' ? [await page.evaluate(() => LFMilestones.all().find(m => m.reward.case).id)] : [], show: { you: { name }, foe: { name: name === 'Ana' ? 'BeakerBreaker' : name } } });
        await page.waitForSelector('#res'); for (const q of await look()) bad.push(`${w}x${h} ${result} ${name}: ${q}`);
        await page.evaluate(() => LFUI.results.close(true));
      }
      await page.evaluate(name => { window.__vs = LFPresent.versus({ you: { side: 'you', name, icon: 'Na', rp: 0 }, foe: { side: 'foe', name, icon: 'Cl', rp: 0 }, length: 60 }); document.body.appendChild(__vs.el); __vs.start(); }, name);
      for (const q of await look()) bad.push(`${w}x${h} versus ${name}: ${q}`);
      // whose arena, and the other one's record with the longest title: on the screen, off the VS, either way round
      for (const home of [true, false]) {
        const q = await page.evaluate(home => { const song = LF_CONFIG.songs.slice().sort((a, b) => b.name.length - a.name.length)[0]; __vs.meet({ home, song });
          const R = s => __vs.el.querySelector(s).getBoundingClientRect(), v = R('.px-vs svg'), out = [], my = __vs.el.querySelector(`.who.${home ? 'top' : 'bot'} .px-home`), a = __vs.el.querySelector(`.who.${home ? 'bot' : 'top'} .px-song`);
          if (!my || !a || a.textContent !== song.name) return 'home or record missing';
          for (const s of ['.who.top .px-nm', '.who.bot .px-nm', '.px-home', '.px-rec', '.px-on', '.px-song']) { const r = R(s); if (r.left < 0 || r.right > innerWidth || r.top < 0 || r.bottom > innerHeight) out.push(s + ' off the screen'); if (r.left < v.right && r.right > v.left && r.top < v.bottom && r.bottom > v.top) out.push(s + ' on the VS'); }
          if (a.scrollWidth > a.clientWidth + 1) out.push('title cut'); return out.join(); }, home);
        if (q) bad.push(`${w}x${h} versus ${name}, ${home ? 'home' : 'away'}: ${q}`);
      }
      await page.evaluate(() => { __vs.stop(); __vs.el.remove(); });
    }
  }
  check('both screens fit phones from 320 x 568 to 430 x 932 and an iPad, with names up to 16 letters, winning, losing and drawing, each word starting where its name does', bad.length === 0, bad.slice(0, 12).join(' | '));
  check('no page errors (layout)', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---- 6. FIGHT AGAIN: straight into the next search; with new cards waiting it only goes Home ----
{
  const { page, context, errors } = await open({ motion: true });
  await page.evaluate(() => { LFUI.credits.off = true; LFMatchmaking.find = () => ({ promise: new Promise(() => {}), cancel() {} }); });
  await results(page, { result: 'loss' });
  await page.waitForSelector('#res'); await sleep(1200);
  await page.click('#res [data-act="again"]');
  const on = await page.waitForFunction(() => !document.getElementById('res') && document.getElementById('mm') && LFUI.match.busy && LF.scr === 'home', null, { timeout: 6000 }).then(() => true, () => false);
  check('FIGHT AGAIN goes Home and starts the next search by itself', on);
  await sleep(600); await page.evaluate(() => LFUI.match.cancel({ quick: true }));
  await page.waitForFunction(() => !LFUI.match.busy, null, { timeout: 8000 });
  await page.evaluate(() => { const q = LFProgress.pro; LFUI.results.show({ id: 'test', t: 0, result: 'win', abandoned: false, opp: LFMatchmaking.makeOpponent(LFProgress.findRequest()), cards: ['hand'], rp: { before: 0, after: 30, delta: 30 }, coins: { earned: 30, promo: 0, after: q.coins }, promoted: [], reached: [], lab: { before: 1, after: 1 } }); });
  await page.waitForSelector('#res'); await sleep(1200);
  await page.click('#res [data-act="again"]'); await sleep(1500);
  const N = await page.evaluate(() => ({ res: !!document.getElementById('res'), busy: LFUI.match.busy, scr: LF.scr }));
  check('...but not past new cards: then it only goes Home', !N.res && !N.busy && N.scr === 'home', N);
  check('no page errors (FIGHT AGAIN)', errors.length === 0, errors.join(' | '));
  await context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
