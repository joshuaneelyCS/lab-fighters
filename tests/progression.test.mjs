// Headless checks for the progression loop: training reward, the Battle hub, matchmaking, ranked results, Research Points,
// coins, promotion, Rewards (the research road, opened from your robot), specimen cases, coin upgrades, the Sandbox, the profile and the dev menu.
// Chrome's headless shell, no windows. Usage: node tests/progression.test.mjs [screenshotDir]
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
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? '  — ' + detail : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--allow-file-access-from-files', '--use-angle=metal', '--enable-gpu', '--ignore-gpu-blocklist'] });   // (as the other Home tests: the flask's glass needs its pictures)
const PHONE = { width: 390, height: 844 }, DESK = { width: 1280, height: 800 };
const allErrors = [];

async function open(viewport = PHONE, query = '', o = {}) {
  const mobile = viewport.width < 700;
  const context = await browser.newContext({ viewport, deviceScaleFactor: mobile ? 2 : 1, isMobile: mobile, hasTouch: mobile, reducedMotion: o.motion ? 'no-preference' : 'reduce' });
  const page = await context.newPage();
  const errors = [];
  page.on('pageerror', e => { errors.push(e.message); allErrors.push(e.message); });
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g/.test(m.text())) { errors.push(m.text()); allErrors.push(m.text()); } });
  await page.goto(URL_ + query);
  await page.waitForFunction(() => window.LF && window.LF.G && window.LFProgress && LFProgress.pro);
  return { context, page, errors };
}
const reload = async page => { await page.reload(); await page.waitForFunction(() => window.LF && window.LF.G && window.LFProgress && LFProgress.pro); await page.waitForTimeout(150); };
// the page about to be closed for longer than a lost match is kept for (LF_CONFIG.resume.within): the match it keeps as it goes is an hour old
const leaveLong = page => page.evaluate(() => { const old = () => { try { const r = JSON.parse(localStorage.getItem('lf.resume')); if (r.t > Date.now() - 6e5) { r.t -= 36e5; r.until -= 36e5; localStorage.setItem('lf.resume', JSON.stringify(r)); } } catch (e) {} }; addEventListener('pagehide', old); document.addEventListener('visibilitychange', old); });
const shot = async (page, name) => { if (SHOTS) await page.screenshot({ path: path.join(SHOTS, name + '.png') }); };
const pro = page => page.evaluate(() => JSON.parse(JSON.stringify(LFProgress.pro)));
const toastText = page => page.evaluate(() => { const t = document.getElementById('toast'); return t ? t.textContent : ''; });
// past training, through the celebration, onto the Battle hub
async function graduate(page) {
  await page.evaluate(() => LF.prog.HOST.dev.skipTutorial());
  await page.waitForSelector('#tdone [data-act="go"]');
  await page.click('#tdone [data-act="go"]');
  await page.waitForFunction(() => !document.getElementById('tdone') && LF.scr === 'home');
}
// BATTLE → matchmaking → versus → the arena, a ranked match running
async function intoRanked(page) {
  await page.waitForFunction(() => LF.scr === 'home' && !document.querySelector('.ov,.sh') && !LF.kit.K.on && !LFUI.match.busy);
  await page.click('#hub [data-act="battle"]');
  await page.waitForSelector('#mm', { timeout: 3000 }).catch(async () => { throw new Error('no search: ' + JSON.stringify(await page.evaluate(() => ({ scr: LF.scr, ov: [...document.querySelectorAll('.ov,.sh')].map(e => e.id || e.className), toast: (document.getElementById('toast') || {}).textContent })))); });
  await page.waitForSelector('#vs', { timeout: 8000 });
  await page.waitForTimeout(600);
  await page.click('#vs');
  await page.waitForFunction(() => LF.scr === 'arena' && LF.prog.RK && LF.G.phase === 'play', null, { timeout: 6000 });
}
// end the match running now: 'win', 'loss' or 'draw', then wait for the results
async function finish(page, how) {
  await page.evaluate(h => {
    const P = LF.prog;
    if (h === 'win') P.hurt('b', 999);
    else if (h === 'loss') P.hurt('p', 999);
    else { LF.G.p.hp = 1; P.hurt('b', 999); P.hurt('p', 999); }
  }, how);
  await page.waitForSelector('#res', { timeout: 8000 });
}
// a construct won on the way through a clearance is shown on Home first (tests/unlocks.test.mjs)
async function takeNew(page) {
  await page.waitForSelector('#promo.won', { timeout: 8000 }); await page.click('#promo [data-act="go"]');
  await page.waitForFunction(() => !document.getElementById('promo') && LF.scr === 'build'); await page.evaluate(() => LF.goHome()); await page.waitForTimeout(200);
}
async function resultsHome(page) {
  await page.evaluate(() => LFUI.results.skip());
  await page.click('#res [data-act="home"]');
  await page.waitForFunction(() => !document.getElementById('res'));
}

// ---- 1. a first visit: training, with the progression locked away ----
{
  const { page, context, errors } = await open();
  await page.waitForTimeout(300);
  const st = await page.evaluate(() => ({ scr: LF.scr, mode: LF.T.mode, step: LF.ob.step, tut: LFProgress.tutorialDone(), coins: LFProgress.pro.coins, dev: !!document.getElementById('devBtn') }));
  check('a first visit starts on Home, in training', st.scr === 'home' && st.step === 'spear' && !st.tut, JSON.stringify(st));
  check('no coins before training is done', st.coins === 0);
  check('the dev menu is hidden in production', !st.dev);
  await page.evaluate(() => { LF.tutGo('match'); });
  const sk = await page.evaluate(() => ({ g1: LF.prog.bk(), g5: LFBotSkill.training(4), std: LF.prog.SK0 }));
  check('training game 1 plays with the gentlest bot', sk.g1.react0 >= sk.g5.react0 && sk.g1.block < sk.g5.block && sk.g1.pen > sk.g5.pen, `react ${sk.g1.react0} vs ${sk.g5.react0}, block ${sk.g1.block} vs ${sk.g5.block}`);
  check('the last lesson\'s match is still easier than the standard bot', sk.g5.react0 >= sk.std.react0 && sk.g5.block <= sk.std.block);
  // the shell: the Sandbox and the Shop are locked during training (and Rewards, which open from the robot)
  await page.evaluate(() => LF.goHome());
  await page.waitForTimeout(200);
  const navs = await page.evaluate(() => [...document.querySelectorAll('.nv')].map(b => b.dataset.go + (b.classList.contains('lk') ? ':locked' : '')));
  check('five sections on the bar, Sandbox, Shop and Social locked', navs.join() === 'sandbox:locked,build,home,shop:locked,social:locked', navs.join());
  const pads = await page.evaluate(() => [...document.querySelectorAll('.nv')].filter(b => { const l = b.querySelector('.lkb'); return l && l.getBoundingClientRect().width > 0; }).map(b => b.dataset.go));
  check('each locked section shows its padlock', pads.join() === 'sandbox,shop,social', pads.join());
  check('no daily gifts during training', await page.evaluate(() => { LFUI.daily.open(); return !LFUI.daily.state().open; }));
  await page.evaluate(() => document.querySelector('.nv[data-go="shop"]').click());
  check('a locked section says why and stays shut', (await page.evaluate(() => LF.scr)) === 'home' && /Finish training/.test(await toastText(page)));
  check('Home shows the training\'s bar over FIGHT', await page.evaluate(() => !document.getElementById('hub').hidden && document.querySelectorAll('#hub .trb li').length === 3 && document.querySelector('#hub .hbattle').textContent === 'FIGHT'));
  // the last training chest, opened the real way
  await page.evaluate(() => { const o = LF.ob; for (let i = o.won + 1; i < LF.CHESTS.length; i++) LF.awardChest(i); LF.openChest(); LF.openChest(); o.step = 'chest'; o.own.crawler = 1; LF.goHome(); });
  await page.waitForTimeout(200);
  await page.evaluate(() => LFUI.H.openTraining());
  await page.waitForFunction(() => LF.kit.K.on && LF.kit.K.ready, null, { timeout: 5000 });
  check('the last briefcase opened: Dr. Sky\'s goodbye is next, and training isn\'t over before it', await page.evaluate(() => LF.ob.step === 'bye' && !LFProgress.tutorialDone() && LFProgress.coins() === 300));
  await page.evaluate(() => { LF.kit.close(); }); await page.waitForFunction(() => !LF.kit.K.on, null, { timeout: 5000 });
  await page.evaluate(() => LFUI.H.farewell());                            // (her goodbye, line by line: tests/guide)
  const mid = await pro(page);
  check('her last word finishes training', mid.tutorial && mid.coins === 100 + 300 && mid.rp === 0 && mid.labMax === 1, JSON.stringify({ t: mid.tutorial, c: mid.coins, rp: mid.rp, lab: mid.labMax }));
  await page.waitForSelector('#tdone', { timeout: 5000 }).catch(() => {});
  check('training complete: the celebration', await page.evaluate(() => !!document.getElementById('tdone')));
  await shot(page, 'p01-training-complete');
  await page.click('#tdone [data-act="go"]');
  await page.waitForTimeout(300);
  check('then the Battle hub', await page.evaluate(() => LF.scr === 'home' && !document.getElementById('hub').hidden && !!document.querySelector('#hub [data-act="battle"]')));
  const bk = await page.evaluate(() => { const t = () => document.querySelector('#resbar .tube.bk b').textContent, a = t(); LFProgress.dev.addBucks(12500); LFUI.refresh(); const b = t(), save = LFProgress.pro.bucks; LFProgress.dev.addBucks(-12500); LFUI.refresh();
    return { a, b, save, after: t(), icon: !!document.querySelector('#resbar .tube.bk use[href="#i-bucks"]'), shop: document.querySelector('#resbar .tube.bk').dataset.act }; });
  check('your Platinum Credits have their own tube on the Battle page (short when big), with a way into the Shop', bk.a === '0' && bk.b === '12.5K' && bk.save === 12500 && bk.after === '0' && bk.icon && bk.shop === 'shop', bk);
  check('Sandbox and Shop unlocked (no padlocks left)', await page.evaluate(() => ![...document.querySelectorAll('.nv')].some(b => b.classList.contains('lk') || b.querySelector('.lkb')?.getBoundingClientRect().width)));
  await reload(page);
  const again = await pro(page);
  check('after a reload: no second training reward, no second celebration', again.coins === 400 && !(await page.evaluate(() => !!document.getElementById('tdone'))) && (await page.evaluate(() => LF.scr)) === 'home');
  check('training never repeats', await page.evaluate(() => LF.T.mode !== 'tut' && LF.scr === 'home'));
  check('no page errors (training)', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---- 2. matchmaking, a ranked win, a loss, a draw ----
{
  const { page, context, errors } = await open();
  await graduate(page);
  await shot(page, 'p02-hub');
  // cancelling the search is not a defeat
  await page.click('#hub [data-act="battle"]');
  await page.waitForSelector('#mm');
  await shot(page, 'p03-matchmaking');
  await page.waitForTimeout(450);   // (it sits out the first 0.4 s: a double tap on FIGHT is not a Cancel)
  await page.click('#mm [data-act="cancel"]');
  await page.waitForTimeout(3500);
  let p = await pro(page);
  check('cancelling matchmaking changes nothing', p.stats.matches === 0 && p.rp === 0 && !p.live && !(await page.evaluate(() => !!document.getElementById('vs'))) && (await page.evaluate(() => LF.scr)) === 'home');
  // the opponent
  await page.click('#hub [data-act="battle"]');
  await page.waitForSelector('#vs', { timeout: 6000 });
  const opp = await page.evaluate(() => { const v = document.getElementById('vs'), s = v.querySelector('.who.top small'); return { says: /\b(AI|LIVE|bot)\b/i.test(v.querySelector('.who.top').textContent.replace(s.previousElementSibling.textContent, '')), clr: s ? s.childNodes[0].textContent.trim() : '' }; });
  check('the versus screen gives the opponent\'s lab clearance, and doesn\'t say it is a bot', !opp.says && opp.clr === 'Clearance 1', JSON.stringify(opp));
  await shot(page, 'p04-versus');
  await page.waitForTimeout(600); await page.click('#vs');
  await page.waitForFunction(() => LF.scr === 'arena' && LF.prog.RK && LF.G.phase === 'play', null, { timeout: 6000 });
  const ar = await page.evaluate(() => ({ bar: document.querySelector('#foeH .name').textContent.replace(document.getElementById('foeN').textContent, '').trim(), live: !!LFProgress.pro.live, sk: LF.prog.bk(), opp: LF.prog.RK.opp, mine: LF.G.p.lv, theirs: LF.G.b.lv, start: Object.fromEntries(Object.keys(LF.CARDS).map(k => [k, LFRarity.of(k).start])) }));
  check('in the arena: their clearance and no word that it is a bot, and the match recorded as started', /^Clearance \d$/.test(ar.bar) && ar.live, ar.bar);
  check('the opponent plays at its tier (a very easy bot at 0 RP)', ar.opp.tier === 'veryEasy' || /very/i.test(ar.opp.tier), ar.opp.tier);
  check('its cards are at a beginner\'s levels', Object.entries(ar.opp.levels).every(([k, l]) => l <= ar.start[k] + 2) && ar.theirs.spear === ar.opp.levels.spear, JSON.stringify(ar.opp.levels));
  await page.waitForTimeout(800);
  await shot(page, 'p05-arena');
  await finish(page, 'win');
  p = await pro(page);
  check('a win: +30 RP, +30 coins', p.rp === 30 && p.coins === 130 && p.stats.wins === 1 && p.stats.matches === 1, `rp ${p.rp} coins ${p.coins}`);
  await page.waitForTimeout(300);
  await shot(page, 'p06-results-win');
  check('the results name the opponent and the change', await page.evaluate(() => /VICTORY/i.test(document.getElementById('res').textContent) && /\+30/.test(document.getElementById('res').textContent)));
  await reload(page);
  p = await pro(page);
  check('a reload never settles a match twice', p.rp === 30 && p.coins === 130 && p.stats.matches === 1);
  await takeNew(page); check('the construct the first win brought was still to be shown, and is, once', (await pro(page)).won.length === 0 && await page.evaluate(() => LF.ob.bp.bunny === 1));
  // a loss takes what a win gives, from the first match on
  await page.evaluate(() => { LFProgress.pro.rp = 70; LFProgress.save(); });
  await intoRanked(page); await finish(page, 'loss');
  p = await pro(page);
  check('a loss costs the 30 a win gives, in your first matches too; +10 coins', p.rp === 40 && p.coins === 140 && p.stats.losses === 1, `rp ${p.rp} coins ${p.coins}`);
  await shot(page, 'p07-results-loss');
  await resultsHome(page);
  // a draw: 0 RP, 15 coins
  await intoRanked(page); await finish(page, 'draw');
  p = await pro(page);
  check('a draw: no RP change, +15 coins', p.rp === 40 && p.coins === 155 && p.stats.draws === 1, `rp ${p.rp} coins ${p.coins}`);
  await resultsHome(page);
  // after more matches it is the same, and never below 0
  await page.evaluate(() => { LFProgress.pro.stats.matches = 5; LFProgress.save(); });
  await intoRanked(page); await finish(page, 'loss');
  p = await pro(page);
  check('after five matches a loss costs the same 30', p.rp === 10, 'rp ' + p.rp);
  await resultsHome(page);
  await intoRanked(page); await finish(page, 'loss');
  p = await pro(page);
  check('RP never goes below 0', p.rp === 0, 'rp ' + p.rp);
  // the results end with two buttons: Fight again (the next search: tests/present.test.mjs) and Okay, which goes home
  const rb = await page.evaluate(() => ({ btns: [...document.querySelectorAll('#res button')].map(b => b.getAttribute('aria-label')), split: !!document.querySelector('#res .half.top.you') && !!document.querySelector('#res .half.bot.foe'), win: document.querySelector('#res .px-word.bot').textContent.trim(), mine: !!document.querySelector('#res .who.top .px-gain') }));
  check('the results: you on top with what you got, the winner below, Fight again and Okay', rb.btns.join() === 'Fight again,Okay' && rb.split && rb.win === 'VICTORY' && rb.mine, JSON.stringify(rb));
  await page.evaluate(() => LFUI.results.skip());
  await page.click('#res [data-act="home"]');
  check('Okay goes home', await page.waitForFunction(() => !document.getElementById('res') && LF.scr === 'home', null, { timeout: 3000 }).then(() => true).catch(() => false));
  // a ranked match has no Home button: it plays to the end (only the Sandbox, which never ends, can be left)
  await intoRanked(page);
  const lv = await page.evaluate(() => ({ home: !!document.getElementById('homeB').offsetParent, mute: !!document.getElementById('mute'), rk: !!LF.prog.RK }));
  check('a ranked match has no Home or Sound button', lv.rk && !lv.home && !lv.mute, JSON.stringify(lv));
  await finish(page, 'loss');
  p = await pro(page);
  check('...and plays to its end: a loss', p.stats.losses === 4 && !p.last.abandoned, JSON.stringify(p.last && { r: p.last.result, a: p.last.abandoned }));
  await resultsHome(page);
  // closing the page mid-match (the game lost: iOS, a crash): the next visit goes straight back into it, nothing settled (tests/resume.test.mjs)
  await intoRanked(page);
  const before = (await pro(page)).stats.losses, rk = await page.evaluate(() => LF.prog.RK.id);
  await reload(page);
  p = await pro(page);
  const back = await page.evaluate(() => ({ scr: LF.scr, rk: LF.prog.RK && LF.prog.RK.id }));
  check('a match lost by closing the page goes straight back in next time, nothing settled', back.scr === 'arena' && back.rk === rk && p.live && p.live.id === rk && p.stats.losses === before, back);
  // ...and one left for good (back too late): a defeat, settled on the next visit, with nothing said on Home (tests/home-after-leaving.test.mjs)
  await leaveLong(page);
  await reload(page);
  p = await pro(page);
  check('a match abandoned by closing the page is settled as a defeat next time', p.stats.losses === before + 1 && !p.live, `losses ${p.stats.losses}`);
  check('and Home has no message about it', await page.evaluate(() => !/unfinished|defeat/i.test(document.getElementById('hub').textContent)));
  // practice: no rating change
  const pre = await pro(page);
  await page.click('.nv[data-go="social"]'); await page.waitForTimeout(400); await page.click('#socS [data-act="practice"]');
  await page.waitForFunction(() => LF.scr === 'arena' && !LF.prog.RK);
  await page.evaluate(() => LF.prog.hurt('b', 999));
  await page.waitForTimeout(2500);
  p = await pro(page);
  check('practice battles change no RP, coins or stats', p.rp === pre.rp && p.coins === pre.coins && p.stats.matches === pre.stats.matches && !(await page.evaluate(() => !!document.getElementById('res'))));
  check('no page errors (ranked)', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---- 3. Clearance 2: its cards, and its floor ----
{
  const { page, context, errors } = await open(PHONE, '', { motion: true });
  await graduate(page);
  await page.evaluate(() => { const p = LFProgress.pro; p.rp = 290; p.best = 290; p.stats.matches = 9; LFProgress.dev.addRp(0); LF.goHome(); });
  await intoRanked(page); await finish(page, 'win');
  let p = await pro(page);
  check('crossing 300 Chemical X: Clearance 2, +150 credits on top of the win', p.rp === 320 && p.labMax === 2 && p.coins === 100 + 30 + 150, `rp ${p.rp} lab ${p.labMax} coins ${p.coins}`);
  await page.waitForTimeout(2600);
  await shot(page, 'p08-results-promotion');
  await page.evaluate(() => LFUI.results.skip());
  await page.waitForTimeout(300);
  await page.click('#res [data-act="home"]');
  await page.waitForSelector('#promo', { timeout: 15000 });      // (once the barrel has poured it into the flask: js/ui/pour.js)
  await page.waitForTimeout(1600);
  await shot(page, 'p09-clearance');
  const pm = await page.evaluate(() => { const e = document.getElementById('promo'); return { t: e.textContent.replace(/\s+/g, ' '), no: e.querySelector('#prNo').textContent, cards: [...e.querySelectorAll('.cd b')].map(b => b.textContent).join() }; });
  check('the celebration: Lab Clearance 2, Chain Reaction, and the constructs it opens', /LAB CLEARANCE/.test(pm.t) && pm.no === '2' && /Chain Reaction/i.test(pm.t) && pm.cards === await page.evaluate(() => LFLabs.byN(2).cards.map(k => LF.CARDS[k].name).join()) && pm.cards.split(',').length >= 4, pm);
  await page.click('#promo [data-act="go"]');
  await page.waitForFunction(() => !document.getElementById('promo'), null, { timeout: 5000 }).catch(() => {});
  await page.evaluate(() => LF.goHome()); await page.tap('.nv[data-go="build"]'); await page.waitForTimeout(500);
  const lab = await page.evaluate(() => ({ scr: LF.scr, hand: document.querySelector('.hcell[data-k="hand"]').className, bear: document.querySelector('.hcell[data-k="bear"]').className, springtail: document.querySelector('.hcell[data-k="springtail"]').textContent.trim(), tree: document.querySelector('.hcell[data-k="tree"]').textContent.trim() }));
  check('...and the Laboratory: the starter cards are yours, the later ones say which clearance opens them', lab.scr === 'build' && /s-own/.test(lab.hand) && /s-own/.test(lab.bear) && /Clearance 3/.test(lab.springtail) && /Clearance 7/.test(lab.tree), lab);
  await page.evaluate(() => LF.goHome()); await page.waitForTimeout(300);
  check('Home keeps its plain picture at Clearance 2: no tint (tests/home-plain)', await page.evaluate(() => { const c = document.getElementById('pgHome').classList; return LFLabs.progress(LFProgress.pro.rp).lab.n === 2 && !c.contains('tint') && !c.contains('shade'); }));
  await reload(page);
  p = await pro(page);
  check('promotion pays once, even after a reload', p.coins === 280 && !(await page.evaluate(() => !!document.getElementById('promo'))));
  await intoRanked(page); await finish(page, 'loss');
  p = await pro(page);
  check('a loss can\'t take Clearance 2 away', p.rp === 300, 'rp ' + p.rp);
  await resultsHome(page);
  await intoRanked(page); await finish(page, 'loss');
  p = await pro(page);
  check('held at 300 Chemical X', p.rp === 300 && p.labMax === 2, 'rp ' + p.rp);
  await resultsHome(page);
  check('no page errors (promotion)', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---- 4. what Chemical X gives (at the flask), specimen cases, coin upgrades, the Sandbox, the profile ----
{
  const { page, context, errors } = await open();
  await graduate(page);
  await page.evaluate(() => { const p = LFProgress.pro; p.rp = 260; p.best = 260; LFProgress.dev.addRp(0); LF.goHome(); });
  await page.waitForTimeout(200); await page.waitForFunction(() => LFUI.crate.state().shown, null, { timeout: 15000 });
  await page.waitForFunction(() => LFUI.gift.state().shown && !LFUI.gift.state().moving && LFUI.ranktube.state().shown);
  const gift = await page.evaluate(() => ({ present: document.querySelector('#homeGift .hg-n').textContent, flask: +document.querySelector('.rt-n').textContent, ready: LFMilestones.ready(LFProgress.pro).length, daily: LFProgress.dailyReady() }));
  check('the flask counts the rewards you have reached, the present today\'s gift', gift.daily && gift.present === '1' && gift.flask === gift.ready && gift.ready >= 3, JSON.stringify(gift));
  await page.evaluate(() => document.querySelector('#rankTube button').click());
  await page.waitForFunction(() => LFUI.exhibits.on && document.querySelector('.xb-rw'));
  await page.waitForTimeout(900);
  await shot(page, 'p10-chemical-x');
  const states = await page.evaluate(() => Object.fromEntries([...document.querySelectorAll('.xb-rw')].map(b => [b.dataset.m, b.matches('button') ? 'ready' : ['claimed', 'next', 'door', 'locked'].find(c => b.classList.contains(c))])));
  check('reached rewards claimable, later ones locked', states['l1:50'] === 'ready' && states['l1:200'] === 'ready' && !('l1:250' in states) && states['l2:350'] === 'locked' && Object.values(states).filter(x => x === 'ready').length === gift.ready, JSON.stringify(states).slice(0, 200));
  const words = await page.evaluate(() => [...document.querySelectorAll('.xb-rw')].map(e => e.innerText).join(' '));
  check('each reward is just its item: no descriptions', !/credits for|elements,|Specimen|chance|blueprint|to go|Claimed|rank/i.test(words), words.replace(/\s+/g, ' ').slice(0, 160));
  // claim 50 coins: one tap, no sheet
  let p = await pro(page);
  await page.click('button.xb-rw[data-m="l1:50"]');
  await page.waitForTimeout(1500);
  let q = await pro(page);
  check('claiming 50 coins pays 50 coins, at once', q.coins === p.coins + 50 && q.claimed['l1:50'] && !(await page.evaluate(() => !!document.querySelector('.sh'))), `${p.coins} → ${q.coins}`);
  check('and it shows as claimed', await page.evaluate(() => document.querySelector('.xb-rw[data-m="l1:50"]').classList.contains('claimed')));
  const twice = await page.evaluate(() => LFProgress.claim('l1:50'));
  check('a reward is claimed only once', !twice && (await pro(page)).coins === q.coins);
  // the bundle: elements, shown in the reveal
  const mats0 = await page.evaluate(() => Object.values(LF.ob.mats).reduce((a, b) => a + b, 0));
  await page.click('button.xb-rw[data-m="l1:150"]');
  await page.waitForFunction(() => LF.kit.K.on, null, { timeout: 4000 });
  const mats1 = await page.evaluate(() => Object.values(LF.ob.mats).reduce((a, b) => a + b, 0));
  check('a bundle adds 20 atoms', mats1 - mats0 === 20, `${mats0} → ${mats1}`);
  await page.evaluate(() => LF.kit.skip());
  await page.waitForFunction(() => !document.getElementById('kitGo').hidden, null, { timeout: 6000 }).catch(() => {});
  await page.click('#kitGo'); await page.waitForTimeout(500);
  // a crate: Chemical X is its key. At the next clearance it opens, and it is a case (js/ui/crate.js)
  await page.click('.xb-back'); await page.waitForFunction(() => !LFUI.exhibits.on && LFUI.crate.state().shown); check('the mystery crate is locked until the next clearance', !(await page.evaluate(() => LFUI.crate.state())).ready);
  await page.evaluate(() => { const p = LFProgress.pro; p.rp = p.best = 300; p.labMax = 2; LFProgress.dev.addRp(0); LF.goHome(); }); await page.waitForFunction(() => { const s = LFUI.crate.state(); return s.ready && s.n === 1 && s.collect; }, null, { timeout: 8000 });
  const owned = () => page.evaluate(() => Object.values(LF.ob.cards).reduce((a, b) => a + b, 0) + Object.values(LF.ob.own).filter(Boolean).length);   // (a new construct's first card is the construct itself)
  const s0 = await owned();
  const c0 = (await pro(page)).coins, m0 = await page.evaluate(() => Object.values(LF.ob.mats).reduce((a, b) => a + b, 0));
  await page.click('#homeCrate button', { position: { x: 40, y: 30 } });
  await page.waitForFunction(() => LF.kit.K.on, null, { timeout: 6000 });
  q = await pro(page);
  const s1 = await owned();
  const m1 = await page.evaluate(() => Object.values(LF.ob.mats).reduce((a, b) => a + b, 0));
  const K = await page.evaluate(() => { const K = LF_CONFIG.cases.large, of = r => LFRewards.range(K.cards[r].n, r, LFProgress.inv(), LFProgress.pro.xp); return { coins: K.coins.map(LFProgress.pays), atoms: K.elements, cards: [of('Standard')[0], Object.keys(K.cards).reduce((a, r) => a + of(r)[1], 0)] }; }), is = (n, [a, b]) => n >= a && n <= b;
  check('COLLECT: the first crate is a Large Specimen Case, and it opens: its credits (at your level), cards and atoms, saved before the reveal plays', q.claimed['l1:250'] && q.cases.length === 0 && is(q.coins - c0, K.coins) && is(m1 - m0, K.atoms) && is(s1 - s0, K.cards), `+${q.coins - c0} credits, +${s1 - s0} cards, +${m1 - m0} atoms`);
  await page.evaluate(() => { LF.kit.K.hold = true; LF.kit.step(3.4); });
  await shot(page, 'p11-case-open');
  const cl = await page.evaluate(() => { const c = document.querySelector('#kitLoot .loot.coin'); return c && { spin: !!c.querySelector('.crspin'), q: c.querySelector('.q').textContent }; });
  check('the case\'s credits come out as the spinning credit, with how many', cl && cl.spin && cl.q === '+' + (q.coins - c0), JSON.stringify(cl));
  await reload(page);
  const r = await pro(page);
  check('a reload mid-reveal opens nothing twice', r.coins === q.coins && r.cases.length === 0 && r.claimed['l1:250'] && (await page.evaluate(() => Object.values(LF.ob.mats).reduce((a, b) => a + b, 0))) === m1);
  // a case nobody has opened yet opens by itself, over Home
  await page.evaluate(() => { LFProgress.grantCase('small', 'shop'); LF.goHome(); });
  check('a case waiting is nothing to claim: the flask doesn\'t count it', await page.evaluate(() => (+document.querySelector('.rt-n').textContent || 0) === LFMilestones.ready(LFProgress.pro).length));
  await page.waitForFunction(() => LF.kit.K.on, null, { timeout: 8000 });
  check('it opens by itself', (await pro(page)).cases.length === 0);
  await page.evaluate(() => LF.kit.skip());
  await page.waitForFunction(() => !document.getElementById('kitGo').hidden, null, { timeout: 6000 }).catch(() => {});
  await page.click('#kitGo'); await page.waitForTimeout(700);
  check('closed, you are on Battle', await page.evaluate(() => LF.scr === 'home' && !LF.kit.K.on && !LFUI.exhibits.on));
  // coin upgrades
  await page.evaluate(() => { LF.ob.mats.Na = 5; LF.ob.mats.Cl = 5; LF.ob.lvl.spear = 1; LF.ob.cards.spear = 1; LFProgress.pro.coins = 40; LFProgress.save(); });   // one star card, and atoms to create five more
  const up = await page.evaluate(() => ({ cost: LF.prog.upCoins('spear'), can: LF.prog.HOST.canUp('spear') }));
  check('upgrading Lv 1 → 2 costs 50 coins; with 40 you can\'t', up.cost === 50 && !up.can, JSON.stringify(up));
  await page.evaluate(() => { LFProgress.pro.coins = 60; LFProgress.save(); LF.showScr('build'); LF.openSheet('spear'); });
  await page.waitForTimeout(500);
  await shot(page, 'p13-upgrade');
  check('the upgrade button shows its coin cost', await page.evaluate(() => /50/.test((document.querySelector('#dpUp small') || {}).textContent || '')));
  const did = await page.evaluate(() => !LF.upgrade('spear') && LF.create('spear', 1) && LF.upgrade('spear'));
  const u = await page.evaluate(() => ({ lv: LF.ob.lvl.spear, na: LF.ob.mats.Na, cl: LF.ob.mats.Cl, cards: LF.ob.cards.spear, coins: LFProgress.pro.coins }));
  check('one card short, there is no upgrade, whatever atoms you hold; the card created (1 Na + 1 Cl), it spends both cards and the credits', did && u.lv === 2 && u.na === 4 && u.cl === 4 && u.cards === 0 && u.coins === 10, JSON.stringify(u));
  await page.evaluate(() => LF.closeSheet && LF.closeSheet());
  // the Sandbox: a ready arena with every card, and no knockouts
  await page.evaluate(() => LF.showScr('sandbox'));
  await page.waitForTimeout(300);
  await shot(page, 'p14-sandbox');
  check('the Sandbox goes straight into its arena, its options button showing', await page.evaluate(() => LF.scr === 'arena' && !!LF.prog.SB && getComputedStyle(document.getElementById('sbOpt')).display !== 'none'));
  const rp0 = (await pro(page)).rp;
  await page.evaluate(() => LF.prog.hurt('p', 9999)); await page.waitForTimeout(1600);
  const sbx = await page.evaluate(() => ({ scr: LF.scr, sb: !!LF.prog.SB, hp: LF.G.p.hp, phase: LF.G.phase, results: !!document.getElementById('res') }));
  check('a Sandbox battle: health refills at zero and nothing ends', sbx.scr === 'arena' && sbx.sb && sbx.hp > 0 && sbx.phase === 'play' && !sbx.results, JSON.stringify(sbx));
  await page.click('#nav [data-go="home"]'); await page.waitForTimeout(400);
  check('the bottom bar stays over it, and its Fight tab leaves it, with no RP won or lost', await page.evaluate(() => LF.scr === 'home') && (await pro(page)).rp === rp0);
  // the profile: a name that stays
  await page.evaluate(() => LF.showScr('home'));
  await page.waitForTimeout(300);
  await page.click('#homeName .nm-n');   // (your name: js/ui/hub.js)
  await page.waitForSelector('.sh input');
  await page.fill('.sh input', 'Dr Fizz');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(300);
  await reload(page);
  check('the profile name is saved', await page.evaluate(() => LF.prog.HOST.name === 'Dr Fizz'));
  check('no page errors (rewards)', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---- 5. the dev menu (only with ?dev=1) and a desktop window ----
{
  const { page, context, errors } = await open(DESK, '?dev=1');
  check('?dev=1 shows the dev menu', await page.evaluate(() => !!document.getElementById('devBtn')));
  await page.evaluate(() => LF.prog.HOST.dev.skipTutorial());
  await page.waitForSelector('#tdone [data-act="go"]');
  await page.click('#tdone [data-act="go"]');
  await page.waitForTimeout(300);
  await shot(page, 'd01-hub-desktop');
  const lay = await page.evaluate(() => { const r = document.querySelector('#hub .hbattle').getBoundingClientRect(), n = document.getElementById('nav').getBoundingClientRect(); return { bw: r.width, bt: r.bottom, nt: n.top, sw: document.documentElement.scrollWidth, w: innerWidth }; });
  check('desktop: the BATTLE button sits above the bar, nothing spills sideways', lay.bt <= lay.nt + 1 && lay.sw <= lay.w, JSON.stringify(lay));
  await page.click('#devBtn');
  await page.waitForSelector('.dev');
  await shot(page, 'd02-dev');
  const acts = await page.evaluate(() => [...document.querySelectorAll('.dev [data-a]')].map(b => b.dataset.a));
  check('the dev menu has its tools', ['reset', 'replay', 'skip', 'rp+', 'lab', 'c100', 'els', 'case:small', 'sim:win', 'sim:loss'].every(a => acts.includes(a)), acts.join(','));
  // simulate a win from the dev menu
  const b0 = await pro(page);
  await page.click('.dev [data-a="sim:win"]');
  await page.waitForSelector('#res', { timeout: 4000 }).catch(() => {});
  const b1 = await pro(page);
  check('dev: a simulated win settles like a real one', b1.rp === b0.rp + 30 && b1.stats.wins === b0.stats.wins + 1, `rp ${b0.rp} → ${b1.rp}`);
  check('no page errors (desktop, dev)', errors.length === 0, errors.join(' | '));
  await context.close();
}

await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
