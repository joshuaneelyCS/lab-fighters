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
const browser = await chromium.launch({ executablePath: EXE, headless: true });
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
  check('a first visit starts training', st.scr === 'arena' && st.mode === 'tut' && !st.tut, JSON.stringify(st));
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
  check('the robot opens nothing during training', await page.evaluate(() => document.getElementById('botTap').hidden));
  await page.evaluate(() => document.querySelector('.nv[data-go="shop"]').click());
  check('a locked section says why and stays shut', (await page.evaluate(() => LF.scr)) === 'home' && /Finish training/.test(await toastText(page)));
  check('the training home shows (not the hub) while training', await page.evaluate(() => !document.getElementById('home').hidden && document.getElementById('hub').hidden));
  // the last training chest, opened the real way
  await page.evaluate(() => { const o = LF.ob; for (let i = o.won + 1; i < LF.CHESTS.length; i++) LF.awardChest(i); LF.openChest(); o.own.crawler = 1; LF.goHome(); });
  await page.waitForTimeout(200);
  // a won chest is never left waiting on Home: its reveal opens by itself
  await page.waitForFunction(() => LF.kit.K.on && LF.kit.K.ready, null, { timeout: 5000 });
  const mid = await pro(page);
  check('opening the last chest finishes training (saved before the reveal plays)', mid.tutorial && mid.coins === 100 + 300 && mid.rp === 0 && mid.labMax === 1, JSON.stringify({ t: mid.tutorial, c: mid.coins, rp: mid.rp, lab: mid.labMax }));
  await page.evaluate(() => { LF.kit.skip(); });
  await page.waitForTimeout(400);
  await page.waitForFunction(() => !document.getElementById('kitGo').hidden, null, { timeout: 6000 }).catch(() => {});
  await page.click('#kitGo');
  await page.waitForSelector('#tdone', { timeout: 5000 }).catch(() => {});
  check('training complete: the celebration', await page.evaluate(() => !!document.getElementById('tdone')));
  await shot(page, 'p01-training-complete');
  await page.click('#tdone [data-act="go"]');
  await page.waitForTimeout(300);
  check('then the Battle hub', await page.evaluate(() => LF.scr === 'home' && !document.getElementById('hub').hidden && !!document.querySelector('#hub [data-act="battle"]')));
  const bk = await page.evaluate(() => { const t = () => document.querySelector('#resbar .tube.bk b').textContent, a = t(); LFProgress.dev.addBucks(12500); LFUI.refresh(); const b = t(), save = LFProgress.pro.bucks; LFProgress.dev.addBucks(-12500); LFUI.refresh();
    return { a, b, save, after: t(), icon: !!document.querySelector('#resbar .tube.bk use[href="#i-bucks"]'), shop: document.querySelector('#resbar .tube.bk').dataset.act }; });
  check('your Universal Bucks have their own tube on the Battle page (short when big), with a way into the Shop', bk.a === '0' && bk.b === '12.5K' && bk.save === 12500 && bk.after === '0' && bk.icon && bk.shop === 'shop', bk);
  check('Sandbox and Shop unlocked (no padlocks left), and the robot opens Rewards', await page.evaluate(() => ![...document.querySelectorAll('.nv')].some(b => b.classList.contains('lk') || b.querySelector('.lkb')?.getBoundingClientRect().width) && !document.getElementById('botTap').hidden));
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
  const ar = await page.evaluate(() => ({ bar: document.querySelector('#foeH .name').textContent.replace(document.getElementById('foeN').textContent, '').trim(), live: !!LFProgress.pro.live, sk: LF.prog.bk(), opp: LF.prog.RK.opp, mine: LF.G.p.lv, theirs: LF.G.b.lv }));
  check('in the arena: their clearance and no word that it is a bot, and the match recorded as started', /^Clearance \d$/.test(ar.bar) && ar.live, ar.bar);
  check('the opponent plays at its tier (a very easy bot at 0 RP)', ar.opp.tier === 'veryEasy' || /very/i.test(ar.opp.tier), ar.opp.tier);
  check('its cards are never above your levels', Object.keys(ar.opp.levels || {}).every(k => (ar.opp.levels[k] || 1) <= (ar.mine[k] || 1)), JSON.stringify(ar.opp.levels));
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
  // a loss in the first five: −5
  await intoRanked(page); await finish(page, 'loss');
  p = await pro(page);
  check('a loss in your first five ranked matches costs only 5 RP; +10 coins', p.rp === 25 && p.coins === 140 && p.stats.losses === 1, `rp ${p.rp} coins ${p.coins}`);
  await shot(page, 'p07-results-loss');
  await resultsHome(page);
  // a draw: 0 RP, 15 coins
  await intoRanked(page); await finish(page, 'draw');
  p = await pro(page);
  check('a draw: no RP change, +15 coins', p.rp === 25 && p.coins === 155 && p.stats.draws === 1, `rp ${p.rp} coins ${p.coins}`);
  await resultsHome(page);
  // after five matches a loss costs 15, and never below 0
  await page.evaluate(() => { LFProgress.pro.stats.matches = 5; LFProgress.save(); });
  await intoRanked(page); await finish(page, 'loss');
  p = await pro(page);
  check('after five matches a loss costs 15 RP', p.rp === 10, 'rp ' + p.rp);
  await resultsHome(page);
  await intoRanked(page); await finish(page, 'loss');
  p = await pro(page);
  check('RP never goes below 0', p.rp === 0, 'rp ' + p.rp);
  // the results end with one button, Done, which goes home (the next match starts from there)
  const rb = await page.evaluate(() => ({ btns: [...document.querySelectorAll('#res button')].map(b => b.textContent.trim()), split: !!document.querySelector('#res .half.top.foe') && !!document.querySelector('#res .half.bot.you'), win: !!document.querySelector('#res .who.top .wtag'), mine: !!document.querySelector('#res .who.bot .gain') }));
  check('the results: the winner\'s half on top, yours below with what you got, and only a Done button', rb.btns.join() === 'DONE' && rb.split && rb.win && rb.mine, JSON.stringify(rb));
  await page.evaluate(() => LFUI.results.skip());
  await page.click('#res [data-act="home"]');
  check('Done goes home', await page.waitForFunction(() => !document.getElementById('res') && LF.scr === 'home', null, { timeout: 3000 }).then(() => true).catch(() => false));
  // a ranked match has no Home button: it plays to the end (only the Sandbox, which never ends, can be left)
  await intoRanked(page);
  const lv = await page.evaluate(() => ({ home: !!document.getElementById('homeB').offsetParent, mute: !!document.getElementById('mute'), rk: !!LF.prog.RK }));
  check('a ranked match has no Home or Sound button', lv.rk && !lv.home && !lv.mute, JSON.stringify(lv));
  await finish(page, 'loss');
  p = await pro(page);
  check('...and plays to its end: a loss', p.stats.losses === 4 && !p.last.abandoned, JSON.stringify(p.last && { r: p.last.result, a: p.last.abandoned }));
  await resultsHome(page);
  // closing the page mid-match: a defeat, settled on the next visit, with nothing said on Home (tests/home-after-leaving.test.mjs)
  await intoRanked(page);
  const before = (await pro(page)).stats.losses;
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
  await page.evaluate(() => { const p = LFProgress.pro; p.rp = 290; p.best = 290; p.stats.matches = 9; LFProgress.save(); LF.goHome(); });
  await intoRanked(page); await finish(page, 'win');
  let p = await pro(page);
  check('crossing 300 droplets: Clearance 2, +150 credits on top of the win', p.rp === 320 && p.labMax === 2 && p.coins === 100 + 30 + 150, `rp ${p.rp} lab ${p.labMax} coins ${p.coins}`);
  await page.waitForTimeout(2600);
  await shot(page, 'p08-results-promotion');
  await page.evaluate(() => LFUI.results.skip());
  await page.waitForTimeout(300);
  const unl = await page.evaluate(() => [...document.querySelectorAll('#res .unl .u')].map(e => [e.textContent, e.querySelectorAll('.card-ic').length]));
  check('the results say so, with the new cards', unl.some(u => /Clearance 2/.test(u[0]) && /Chain Reaction/.test(u[0])) && unl.some(u => /New cards/.test(u[0]) && u[1] === 2), unl);
  await page.click('#res [data-act="home"]');
  await page.waitForSelector('#promo', { timeout: 4000 });
  await page.waitForTimeout(1600);
  await shot(page, 'p09-clearance');
  const pm = await page.evaluate(() => { const e = document.getElementById('promo'); return { t: e.textContent.replace(/\s+/g, ' '), no: e.querySelector('#prNo').textContent, cards: [...e.querySelectorAll('.cd b')].map(b => b.textContent).join() }; });
  check('the celebration: Lab Clearance 2, Chain Reaction, and the cards it opens', /LAB CLEARANCE/.test(pm.t) && pm.no === '2' && /Chain Reaction/i.test(pm.t) && pm.cards === 'Rubber Hand,Bouncy Bomb', pm);
  await page.click('#promo [data-act="go"]');
  await page.waitForFunction(() => !document.getElementById('promo') && LF.scr === 'build', null, { timeout: 5000 }).catch(() => {});
  const lab = await page.evaluate(() => ({ scr: LF.scr, hand: document.querySelector('.hcell[data-k="hand"]').className, bomb: document.querySelector('.hcell[data-k="ball"]').className, laser: document.querySelector('.hcell[data-k="laser"]').textContent.trim(), bear: document.querySelector('.hcell[data-k="bear"]').textContent.trim() }));
  check('...which leads to the Lab: both blueprints ready to make, the later cards say which clearance opens them', lab.scr === 'build' && /s-bp/.test(lab.hand) && /s-bp/.test(lab.bomb) && /Clearance 3/.test(lab.laser) && /Clearance 4/.test(lab.bear), lab);
  check('...with the atoms to make them', await page.evaluate(() => LF.craft('hand') && LF.craft('ball')));
  await page.evaluate(() => LF.goHome()); await page.waitForTimeout(300);
  check('Home keeps its plain picture at Clearance 2: no tint (tests/home-plain)', await page.evaluate(() => { const c = document.getElementById('pgHome').classList; return LFLabs.progress(LFProgress.pro.rp).lab.n === 2 && !c.contains('tint') && !c.contains('shade'); }));
  await reload(page);
  p = await pro(page);
  check('promotion pays once, even after a reload', p.coins === 280 && !(await page.evaluate(() => !!document.getElementById('promo'))));
  await intoRanked(page); await finish(page, 'loss');
  p = await pro(page);
  check('a loss can\'t take Clearance 2 away', p.rp === 305, 'rp ' + p.rp);
  await resultsHome(page);
  await intoRanked(page); await finish(page, 'loss');
  p = await pro(page);
  check('held at 300 droplets', p.rp === 300 && p.labMax === 2, 'rp ' + p.rp);
  await resultsHome(page);
  check('no page errors (promotion)', errors.length === 0, errors.join(' | '));
  await context.close();
}

// ---- 4. Rewards (from the present, and from the robot), specimen cases, coin upgrades, the Sandbox, the profile ----
{
  const { page, context, errors } = await open();
  await graduate(page);
  await page.evaluate(() => { const p = LFProgress.pro; p.rp = 260; p.best = 260; LFProgress.save(); LF.goHome(); });
  await page.waitForTimeout(200);
  await page.waitForFunction(() => LFUI.gift.state().shown && !LFUI.gift.state().moving);
  const gift = await page.evaluate(() => ({ shown: !document.querySelector('#homeGift .hg-n').hidden, n: document.querySelector('#homeGift .hg-n').textContent, ready: LFMilestones.ready(LFProgress.pro).length, daily: +LFProgress.dailyReady() }));
  check('the present on the floor counts the rewards waiting, today\'s gift too', gift.shown && gift.daily === 1 && +gift.n === gift.ready + 1 && gift.ready >= 3, JSON.stringify(gift));
  await page.evaluate(() => document.querySelector('#homeGift button').click());
  await page.waitForFunction(() => LF.scr === 'rewards');
  await page.waitForTimeout(400);
  await shot(page, 'p10-road');
  const states = await page.evaluate(() => Object.fromEntries([...document.querySelectorAll('.rnode')].map(b => [b.dataset.m, b.className.replace('rnode ', '')])));
  check('the road: reached rewards claimable, later clearances locked', states['l1:50'] === 'ready' && states['l1:250'] === 'ready' && states['l2:350'] === 'locked', JSON.stringify(states).slice(0, 200));
  const badge = await page.evaluate(() => [...document.querySelectorAll('.rnode .st')].map(e => { const r = e.getBoundingClientRect(), n = e.closest('.rnode').getBoundingClientRect(); return getComputedStyle(e).position === 'static' && r.left > n.left + n.width / 2 && r.right <= n.right; }));
  check('each lock or tick stands at the right end of its reward', badge.length > 3 && badge.every(Boolean), badge.filter(x => !x).length + ' out of place of ' + badge.length);
  const { words, claims } = await page.evaluate(() => ({ words: document.getElementById('road').innerText, claims: document.querySelectorAll('#rwS .rnode.ready [data-claim]').length }));
  check('each reward is just its item: no descriptions', !/credits for|elements,|Specimen|chance|blueprint|to go|Claimed|rank/i.test(words) && claims === gift.ready, words.replace(/\s+/g, ' ').slice(0, 160));
  const you = await page.evaluate(() => { const m = document.getElementById('youMk'), b = document.getElementById('rwB').getBoundingClientRect(), r = m.getBoundingClientRect(); return { text: m.textContent, inView: r.top >= b.top && r.bottom <= b.bottom }; });
  check('it opens showing where you are', /You260/.test(you.text) && you.inView, JSON.stringify(you));
  const bags = await page.evaluate(() => { const art = el => { const s = getComputedStyle(el); return el.getBoundingClientRect().height > 20 && /^url\(/.test(s.backgroundImage); }; const n = [...document.querySelectorAll('#road .rnode')], cr = n.filter(b => LFMilestones.byId(b.dataset.m).reward.coins); return { cr: cr.length, bag: cr.filter(b => b.querySelector('.rwic .crbag') && art(b.querySelector('.crbag'))).length, other: n.length - cr.length, otherBag: n.filter(b => !LFMilestones.byId(b.dataset.m).reward.coins && b.querySelector('.crbag')).length }; });
  check('every credits reward on the road is the backpack of credits, drawn; nothing else is', bags.cr >= 5 && bags.bag === bags.cr && bags.otherBag === 0, JSON.stringify(bags));
  // claim 50 coins: one tap, no sheet
  let p = await pro(page);
  await page.click('[data-claim="l1:50"]');
  await page.waitForTimeout(1500);
  let q = await pro(page);
  check('claiming 50 coins pays 50 coins, at once', q.coins === p.coins + 50 && q.claimed['l1:50'] && !(await page.evaluate(() => !!document.querySelector('.sh'))), `${p.coins} → ${q.coins}`);
  check('and it shows as claimed', await page.evaluate(() => document.querySelector('.rnode[data-m="l1:50"]').classList.contains('claimed')));
  const twice = await page.evaluate(() => LFProgress.claim('l1:50'));
  check('a reward is claimed only once', !twice && (await pro(page)).coins === q.coins);
  // the bundle: elements, shown in the reveal
  const mats0 = await page.evaluate(() => Object.values(LF.ob.mats).reduce((a, b) => a + b, 0));
  await page.click('[data-claim="l1:150"]');
  await page.waitForFunction(() => LF.kit.K.on, null, { timeout: 4000 });
  const mats1 = await page.evaluate(() => Object.values(LF.ob.mats).reduce((a, b) => a + b, 0));
  check('a bundle adds 20 atoms', mats1 - mats0 === 20, `${mats0} → ${mats1}`);
  await page.evaluate(() => LF.kit.skip());
  await page.waitForFunction(() => !document.getElementById('kitGo').hidden, null, { timeout: 6000 }).catch(() => {});
  await page.click('#kitGo'); await page.waitForTimeout(500);
  // a case: claiming it opens it straight away
  const owned = () => page.evaluate(() => Object.values(LF.ob.cards).reduce((a, b) => a + b, 0) + Object.values(LF.ob.own).filter(Boolean).length);   // (a new construct's first card is the construct itself)
  const s0 = await owned();
  const c0 = (await pro(page)).coins, m0 = await page.evaluate(() => Object.values(LF.ob.mats).reduce((a, b) => a + b, 0));
  await page.click('[data-claim="l1:250"]');
  await page.waitForFunction(() => LF.kit.K.on, null, { timeout: 4000 });
  q = await pro(page);
  const s1 = await owned();
  const m1 = await page.evaluate(() => Object.values(LF.ob.mats).reduce((a, b) => a + b, 0));
  check('claiming a Large Specimen Case opens it: 75–125 credits, 6–9 cards and 12–18 atoms, saved before the reveal plays', q.claimed['l1:250'] && q.cases.length === 0 && q.coins - c0 >= 75 && q.coins - c0 <= 125 && m1 - m0 >= 12 && m1 - m0 <= 18 && s1 - s0 >= 6 && s1 - s0 <= 9, `+${q.coins - c0} credits, +${s1 - s0} cards, +${m1 - m0} atoms`);
  await page.evaluate(() => { LF.kit.K.hold = true; LF.kit.step(3.4); });
  await shot(page, 'p11-case-open');
  const cl = await page.evaluate(() => { const c = document.querySelector('#kitLoot .loot.coin'); return c && { bag: !!document.querySelector('#kit .crbag'), spin: !!c.querySelector('.crspin'), q: c.querySelector('.q').textContent }; });
  check('the case\'s credits come out as the spinning credit (never the backpack), with how many', cl && !cl.bag && cl.spin && cl.q === '+' + (q.coins - c0), JSON.stringify(cl));
  await reload(page);
  const r = await pro(page);
  check('a reload mid-reveal opens nothing twice', r.coins === q.coins && r.cases.length === 0 && r.claimed['l1:250'] && (await page.evaluate(() => Object.values(LF.ob.mats).reduce((a, b) => a + b, 0))) === m1);
  // a case bought in the Shop waits at the top of Rewards
  await page.evaluate(() => { LFProgress.grantCase('small', 'shop'); LF.goHome(); });
  await page.waitForTimeout(300);
  check('a case waiting counts on the present too', await page.evaluate(() => !document.querySelector('#homeGift .hg-n').hidden && +document.querySelector('#homeGift .hg-n').textContent === LFMilestones.ready(LFProgress.pro).length + 1 + LFProgress.dailyReady()));
  await page.click('#botTap'); await page.waitForTimeout(400);
  await page.click('.cs[data-case]');
  await page.waitForFunction(() => LF.kit.K.on, null, { timeout: 4000 });
  check('tapping it opens it', (await pro(page)).cases.length === 0);
  await page.evaluate(() => LF.kit.skip());
  await page.waitForFunction(() => !document.getElementById('kitGo').hidden, null, { timeout: 6000 }).catch(() => {});
  await page.click('#kitGo'); await page.waitForTimeout(500);
  await page.click('#rwS [data-back]'); await page.waitForTimeout(400);
  check('the back button returns to Battle', await page.evaluate(() => LF.scr === 'home'));
  // coin upgrades
  await page.evaluate(() => { LF.ob.mats.Na = 5; LF.ob.mats.Cl = 5; LF.ob.lvl.spear = 1; LF.ob.cards.spear = 1; LFProgress.pro.coins = 40; LFProgress.save(); });   // one star card, and atoms that can stand in for five more
  const up = await page.evaluate(() => ({ cost: LF.prog.upCoins('spear'), can: LF.prog.HOST.canUp('spear') }));
  check('upgrading Lv 1 → 2 costs 50 coins; with 40 you can\'t', up.cost === 50 && !up.can, JSON.stringify(up));
  await page.evaluate(() => { LFProgress.pro.coins = 60; LFProgress.save(); LF.showScr('build'); LF.openSheet('spear'); });
  await page.waitForTimeout(500);
  await shot(page, 'p13-upgrade');
  check('the upgrade button shows its coin cost', await page.evaluate(() => /50/.test((document.querySelector('#dpUp small') || {}).textContent || '')));
  const did = await page.evaluate(() => LF.upgrade('spear'));
  const u = await page.evaluate(() => ({ lv: LF.ob.lvl.spear, na: LF.ob.mats.Na, cl: LF.ob.mats.Cl, cards: LF.ob.cards.spear, coins: LFProgress.pro.coins }));
  check('upgrading spends the credits, the one card, and atoms for the card that was missing (1 Na + 1 Cl)', did && u.lv === 2 && u.na === 4 && u.cl === 4 && u.cards === 0 && u.coins === 10, JSON.stringify(u));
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
  await page.click('.hp-tap');   // (your name plate: js/ui/plate.js)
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
