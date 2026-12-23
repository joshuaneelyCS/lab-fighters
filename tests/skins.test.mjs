// Headless checks for your robot's colour (LF_CONFIG.skins; pro.skin; js/avatar.js paints its suit): the save keeps only a
// colour you have, the colours a lab unlocks, picking one on the profile (and trying on a locked one), the home robot and
// the versus and results screens wearing each player's colour, bots wearing only colours they could have, and the colour
// going online with your profile. Chrome's headless shell, no windows; the robots are drawn in software, so ?av.
// Usage: node tests/skins.test.mjs [screenshotDir]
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
const browser = await chromium.launch({ executablePath: EXE, headless: true });

const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
const page = await context.newPage();
const errors = [];
page.on('pageerror', e => errors.push(e.message));
page.on('console', m => { if (m.type() === 'error' && !/fonts\.g/.test(m.text())) errors.push(m.text()); });
await page.goto(URL_ + '?av');
await page.waitForFunction(() => window.LF && window.LF.G && window.LFAvatar && LFAvatar.ok);
await page.evaluate(() => { LF.ob.step = 'done'; LFProgress.finishTutorial(); LFProgress.takeWelcome(); LF.goHome(); document.querySelectorAll('.ov').forEach(e => e.remove()); });
await page.waitForFunction(() => HOMEBOT.state().ready, null, { timeout: 30000 });
await sleep(200);

// the share of pixels near a colour (rgb 0..255, within tol of each channel's ratio and bright enough) in boxes of the
// screen given in fractions, from a screenshot
async function share(boxes, kind) {
  const png = (await page.screenshot()).toString('base64');
  return page.evaluate(async ([b64, boxes, kind]) => {
    const im = new Image(); im.src = 'data:image/png;base64,' + b64; await im.decode();
    const c = document.createElement('canvas'); c.width = im.width; c.height = im.height;
    const x = c.getContext('2d'); x.drawImage(im, 0, 0);
    const is = {
      red: (r, g, b) => r > 150 && r > g * 1.9 && r > b * 1.9,
      gold: (r, g, b) => r > 150 && g > 100 && b < g * 0.62 && r >= g,
      green: (r, g, b) => g > 150 && g > r * 1.25 && g > b * 1.6
    }[kind];
    return boxes.map(([x0, y0, x1, y1]) => {
      const X = Math.round(x0 * c.width), Y = Math.round(y0 * c.height), W = Math.round((x1 - x0) * c.width), H = Math.round((y1 - y0) * c.height);
      const d = x.getImageData(X, Y, W, H).data; let n = 0;
      for (let i = 0; i < d.length; i += 4) if (is(d[i], d[i + 1], d[i + 2])) n++;
      return +(n / (W * H)).toFixed(3);
    });
  }, [png, boxes, kind]);
}

try {
  // ---------- the save, and which colours are yours ----------
  const S = await page.evaluate(() => {
    const C = LF_CONFIG.skins, fresh = LFSave.fresh(), cl = o => LFSave.clean(Object.assign(LFSave.fresh(), {skins: ['red']}, o));
    return {
      n: C.length, ids: C.map(s => s.id), first: C[0].id, free: C.filter(s => !s.lab && !s.pass && !s.dev && !s.shop && !s.tester).length, tester: C.filter(s => s.tester).map(s => s.id), noTester: cl({skin: 'subject'}).skin, isTester: cl({skin: 'subject', skins: ['subject']}).skin, shop: C.filter(s => s.shop).map(s => s.id), dev: C.filter(s => s.dev).map(s => s.id), won: C.filter(s => s.pass).map(s => s.id), labs: C.filter(s => s.lab).map(s => s.lab),
      fresh: [fresh.skin, fresh.skins.length],
      keepFree: cl({skin: 'red'}).skin, dropUnknown: cl({skin: 'plaid'}).skin, dropLocked: cl({skin: 'gold', labMax: 1}).skin,
      keepByLab: cl({skin: 'gold', labMax: 4, rp: 1200}).skin, keepGiven: cl({skin: 'gold', skins: ['gold', 'gold', 'nope']}),
      suits: [LFAvatar.suit('classic'), LFAvatar.suit('red'), LFAvatar.suit('gold'), LFAvatar.suit('toxic'), LFAvatar.suit('quantum'), LFAvatar.suit('nope'), LFAvatar.suit('dev')]
    };
  });
  check('sixteen colours: six for everyone, one for each lab after the first, one on the Bad Pass, three the Shop sells, the developer\'s own, the testers\' own', S.n === 16 && S.tester.join() === 'subject' && S.free === 6 && S.labs.join() === '2,3,4,5' && S.won.join() === 'graffiti' && S.shop.join() === 'rubber,splat,chrome' && S.dev.join() === 'dev', S.ids);
  check('a new save wears the robot\'s own white', S.fresh[0] === 'classic' && S.fresh[1] === 0 && S.first === 'classic');
  check('the save keeps a colour you have and drops one you don\'t', S.keepFree === 'red' && S.dropUnknown === 'classic' && S.dropLocked === 'classic' && S.keepByLab === 'gold', S);
  check('a colour handed out (pro.skins) is kept, once, and unknown ones go', S.keepGiven.skin === 'gold' && S.keepGiven.skins.join() === 'gold', S.keepGiven);
  check('the testers\' suit is worn only by whoever was given it', S.noTester === 'classic' && S.isTester === 'subject', [S.noTester, S.isTester]);
  check('suits: white is none; plastic, metal, glow and shimmer finishes', S.suits[0] === null && S.suits[5] === null && S.suits[1].fin === 0 && S.suits[2].fin === 1 && S.suits[3].fin === 2 && S.suits[4].fin === 3
    && Math.abs(S.suits[1].col[0] - 0xef / 255) < 1e-6 && S.suits[6].fin === 5, S.suits);

  const P = await page.evaluate(() => {
    const p = LFProgress.pro, out = {};
    out.lab1 = LF_CONFIG.skins.map(s => LFProgress.hasSkin(s.id) ? 1 : 0).join('');
    out.lockedSet = LFProgress.setSkin('gold'); out.after = p.skin;
    out.boxed = ['red', 'blue', 'green', 'yellow', 'black'].filter(id => !LFProgress.hasSkin(id) && !LFProgress.setSkin(id)).length; LFLooks.win(p, {kind: 'skin', id: 'green'}); out.freeSet = LFProgress.setSkin('green'); out.now = p.skin;
    out.unlock = LFProgress.unlockSkin('frost'); out.again = LFProgress.unlockSkin('frost'); out.hasFrost = LFProgress.hasSkin('frost');
    p.skins = []; out.at = LFProgress.skinsAt(4).map(s => s.id).join();
    return out;
  });
  check('at Clearance 1 only the first colour is yours, and the one training gave', P.lab1.slice(6) === '0000000000' && P.lab1[0] === '1' && P.lab1.split('1').length === 3, P.lab1);
  check('a locked colour can\'t be worn, one won out of a case can', P.boxed === 4 && P.lockedSet === false && P.after === 'classic' && P.freeSet === true && P.now === 'green', P);
  check('a colour can be handed out once (for cases or the shop later)', P.unlock === true && P.again === false && P.hasFrost, P);
  check('reaching Clearance 4 unlocks Gold', P.at === 'gold', P.at);

  // ---------- the profile: picking a colour, trying on a locked one ----------
  await page.evaluate(() => { LFLooks.all(LFProgress.pro); LFProgress.setSkin('classic'); LFProgress.setLook('card', 'manga'); LFUI.profile.open(); });   // (a grey Title Card behind the robot: no red but the robot's)
  await page.waitForSelector('.pf-sk');
  await sleep(700);
  const box = await page.$('.pf-cele'); await box.scrollIntoViewIfNeeded(); await sleep(300);
  const pick = await page.evaluate(() => {
    const b = [...document.querySelectorAll('.pf-sk [data-skin]')];
    return {n: b.length, locked: b.filter(x => x.classList.contains('lk')).map(x => x.querySelector('.lkn').textContent || (x.querySelector('.lkn.ps use') ? 'pass' : '?')).join(),
      checked: b.filter(x => x.getAttribute('aria-checked') === 'true').map(x => x.dataset.skin).join()};
  });
  check('the profile shows every colour, the locked ones with the lab that unlocks them or the Bad Pass', pick.n === 14 && pick.locked === '2,3,4,5,pass,pass,pass,pass' && pick.checked === 'classic', pick);
  const avBox = async () => { const r = await page.evaluate(() => { const c = document.querySelector('.pf-av').getBoundingClientRect(); return [c.left / innerWidth, c.top / innerHeight, c.right / innerWidth, c.bottom / innerHeight]; }); return r; };
  const before = (await share([await avBox()], 'red'))[0];
  await page.click('[data-skin="red"]'); await sleep(500);
  const redNow = (await share([await avBox()], 'red'))[0];
  const saved = await page.evaluate(() => [LFProgress.pro.skin, JSON.parse(localStorage.getItem(LF_CONFIG.save.key)).pro.skin, document.querySelector('[data-skin="red"]').getAttribute('aria-checked')]);
  check('tapping Red saves it and the robot turns red', saved.join() === 'red,red,true' && before < 0.005 && redNow > 0.04, {before, redNow, saved});
  await shot(page, 'skins-profile-red');
  await page.click('[data-skin="gold"]'); await sleep(500);
  const tryOn = await page.evaluate(() => [LFProgress.pro.skin, document.getElementById('toast').textContent, document.querySelector('[data-skin="gold"]').classList.contains('pv'), document.querySelector('[data-skin="red"]').getAttribute('aria-checked')]);
  const goldNow = (await share([await avBox()], 'gold'))[0];
  check('a locked colour is tried on, not saved, and says where it unlocks', tryOn[0] === 'red' && /Gold unlocks at Clearance 4/.test(tryOn[1]) && tryOn[2] && tryOn[3] === 'true' && goldNow > 0.04, {tryOn, goldNow});
  await shot(page, 'skins-profile-try-gold');
  await page.click('[data-skin="splat"]'); await sleep(300);
  const onPass = await page.evaluate(() => [LFProgress.pro.skin, document.getElementById('toast').textContent]);
  check('one the Shop sells says so', onPass[0] === 'red' && /Splat is in the Shop/.test(onPass[1]), onPass);
  await shot(page, 'skins-profile-try-splat');
  await page.click('[data-skin="graffiti"]'); await sleep(300); check('and one of the Bad Pass\'s says so', /Quantum Graffiti is on the Bad Pass/.test(await page.evaluate(() => document.getElementById('toast').textContent)));
  await page.evaluate(() => document.querySelectorAll('.sh').forEach(e => e.remove()));
  await sleep(300);

  // ---------- the home robot wears it ----------
  const hb = async () => page.evaluate(() => { const c = document.getElementById('hmBot').getBoundingClientRect(); return [c.left / innerWidth, Math.max(0, c.top / innerHeight), Math.min(1, c.right / innerWidth), Math.min(1, c.bottom / innerHeight)]; });
  await page.evaluate(() => { LFProgress.setSkin('red'); HOMEBOT.draw(); }); await sleep(200);
  const homeRed = (await share([await hb()], 'red'))[0];
  await page.evaluate(() => { LFProgress.setSkin('classic'); HOMEBOT.draw(); }); await sleep(200);
  const homeWhite = (await share([await hb()], 'red'))[0];
  check('the home robot wears your colour', homeRed > 0.08 && homeWhite < homeRed / 4, {homeRed, homeWhite});
  await page.evaluate(() => { LFProgress.setSkin('red'); HOMEBOT.draw(); });

  // ---------- bots wear colours they could have ----------
  const bots = await page.evaluate(() => {
    const at = rp => { const seen = new Set(); for (let i = 0; i < 300; i++) seen.add(LFMatchmaking.makeOpponent(Object.assign(LFProgress.findRequest(), {rp})).skin); return [...seen]; };
    const lab = id => LF_CONFIG.skins.find(s => s.id === id).lab || 1;
    const one = at(0), five = at(1900);
    return {one, five, oneMax: Math.max(...one.map(lab)), fiveMax: Math.max(...five.map(lab)), dev: one.concat(five).filter(id => LF_CONFIG.skins.find(s => s.id === id).dev || id === 'subject')};
  });
  check('bots wear only colours they could have (and the lab colours turn up higher up)', bots.oneMax === 1 && bots.one.length >= 5 && bots.fiveMax === 5, bots);
  check('no bot ever wears the developer\'s suit or the testers\'', bots.dev.length === 0, bots.dev);

  // ---------- versus and results: each player's colour ----------
  // (each screen twice, you in white and then in red, so it's the change that counts; each player's Title Card pinned to
  // Manga's black and white, so the backdrops never pass for a suit's colour)
  const versus = async (mine, theirs) => {
    await page.evaluate(([mine, theirs]) => { LFProgress.setSkin(mine); LFProgress.setLook('card', 'manga'); const mk = LFMatchmaking.makeOpponent; LFMatchmaking.makeOpponent = r => Object.assign(mk(r), {skin: theirs, card: 'manga'}); LFUI.match.preview(); LFMatchmaking.makeOpponent = mk; }, [mine, theirs]);
    await sleep(1600);
    const out = {gold: await share([[0.5, 0.1, 1, 0.44], [0, 0.6, 0.5, 0.92]], 'gold'), red: await share([[0.5, 0.1, 1, 0.44], [0, 0.6, 0.5, 0.92]], 'red')};   // [you, them]
    if (mine === 'red') await shot(page, 'skins-versus');
    await page.waitForFunction(() => !LFUI.match.busy, null, {timeout: 15000});   // (it goes by itself; till then another can't open)
    await page.evaluate(() => document.querySelectorAll('.ov').forEach(e => e.remove()));
    await sleep(300);
    return out;
  };
  const vW = await versus('classic', 'gold'), vR = await versus('red', 'gold');
  check('versus: their robot in their colour, below', vW.gold[1] > 0.03 && vW.gold[0] < vW.gold[1] / 4, vW);
  check('versus: yours on top in yours', vR.red[0] > vW.red[0] + 0.04 && Math.abs(vR.red[1] - vW.red[1]) < 0.03 && vR.gold[1] > 0.03, {white: vW, red: vR});
  const results = async mine => {
    await page.evaluate(mine => {
      LFProgress.setSkin(mine); LFProgress.setLook('card', 'manga');
      const q = LFProgress.pro, opp = Object.assign(LFMatchmaking.makeOpponent(LFProgress.findRequest()), {skin: 'toxic', card: 'manga'});
      LFUI.results.show({id: 'test', t: Date.now(), result: 'win', opp, rp: {before: q.rp, after: q.rp + 30, delta: 30}, coins: {earned: 30, promo: 0, after: q.coins + 30}, promoted: [2], reached: [], lab: {before: 1, after: 2}});
    }, mine);
    await sleep(2600);
    const out = {red: (await share([[0.5, 0.12, 1, 0.44]], 'red'))[0], green: (await share([[0, 0.55, 1, 0.75]], 'green'))[0]};   // the winner's robot; the loser's panel
    if (mine === 'red') await shot(page, 'skins-results');
    await page.evaluate(() => LFUI.results.close(true));
    await page.evaluate(() => document.querySelectorAll('.ov').forEach(e => e.remove()));
    await sleep(300);
    return out;
  };
  const rW = await results('classic'), rR = await results('red');
  check('results: the winner (you) in your colour on top, their Toxic below', rR.red > rW.red + 0.04 && rW.green > 0.01 && rR.green > 0.01, {white: rW, red: rR});

  // ---------- a coloured light on it: the suit keeps its own colour (the winner's gold once turned a black suit gold, the Eureka film's green turned it green) ----------
  // (the lights as the screens have them: gold on the results, green from behind in Eureka's eruption, pink in The Punk)
  const lit = await page.evaluate(async () => {
    const A = LFAvatar, cv = document.createElement('canvas'); cv.style.cssText = 'position:fixed;left:0;top:0;width:200px;height:300px;z-index:-1'; document.body.appendChild(cv);
    const st = A.stage(cv), out = {}; await st.ready; st.size();
    const c2 = document.createElement('canvas'); c2.width = st.cv.width; c2.height = st.cv.height; const x = c2.getContext('2d', {willReadFrequently: true});
    for (const skin of ['black', 'classic', 'blue']) for (const [name, key, rim, keyDir] of [['none'], ['gold', [1, 0.78, 0.34], [1, 0.55, 0.2]], ['green', [0.5, 1.5, 0.3], [0.6, 1.6, 0.35], [0, 0.55, -0.83]], ['pink', [0.7, 0.2, 0.6], [1.4, 0.25, 1.1]]]) {
      st.draw({views: [{cam: A.orbit([0, 2, 24], 60, -0.28, 0.13, 28), figs: [{pose: A.pose('flex', 1.2), suit: A.suit(skin), key, rim, keyDir}]}]});
      x.clearRect(0, 0, c2.width, c2.height); x.drawImage(st.cv, 0, 0);   // (st.cv: its own canvas, in the place of ours)
      const d = x.getImageData(0, 0, c2.width, c2.height).data, ch = [[], [], []];
      for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 250) for (let k = 0; k < 3; k++) ch[k].push(d[i + k]);
      out[skin + '-' + name] = ch.map(v => v.sort((p, q) => p - q)[v.length >> 1]);   // (the middle one: the thin line of light round its edge is meant to be there)
    }
    st.destroy(); cv.remove(); return out;
  });
  const far = (a, b) => Math.max(...a.map((v, i) => Math.abs(v - b[i])));
  check('a black suit stays black in a gold light, a green one and a pink one', lit['black-none'][0] > 0 && ['gold', 'green', 'pink'].every(k => far(lit['black-' + k], lit['black-none']) < 35), lit);
  check('a blue suit stays blue in a gold light; a white one still takes its gold', lit['blue-gold'][2] > lit['blue-gold'][0] * 1.5 && lit['classic-gold'][0] - lit['classic-gold'][2] > lit['classic-none'][0] - lit['classic-none'][2] + 8, lit);

  // ---------- the developer's suit: the game's maker's alone ----------
  const D = await page.evaluate(() => {
    const p = LFProgress.pro, was = {skin: p.skin, skins: p.skins.slice()}, cl = o => LFSave.clean(Object.assign(LFSave.fresh(), o)), out = {};
    out.has = LFProgress.hasSkin('dev'); out.set = LFProgress.setSkin('dev'); out.unlock = LFProgress.unlockSkin('dev');
    out.giftable = LFGifts.skins().map(s => s.id).includes('dev'); out.gift = (LFGifts.clean({skins: ['dev', 'gold']}).skins || []).join();
    out.saveDrops = cl({skin: 'dev'}).skin; out.saveKeeps = cl({skin: 'dev', skins: ['dev']}).skin;
    out.lists = [...document.querySelectorAll('[data-skin="dev"]')].length;
    LFUI.profile.open(); out.profile = document.querySelectorAll('.pf-sk [data-skin]').length; out.profileDev = !!document.querySelector('.pf-sk [data-skin="dev"]'); document.querySelectorAll('.sh').forEach(e => e.remove());
    out.given = LFProgress.maker().join(); out.worn = p.skin; out.hasNow = LFProgress.hasSkin('dev'); out.again = LFProgress.maker().length;
    out.online = LFOnline.profileOf({rp: 0}).skin;
    LFUI.profile.open(); out.profile2 = document.querySelectorAll('.pf-sk [data-skin]').length; out.profileDev2 = !!document.querySelector('.pf-sk [data-skin="dev"]'); document.querySelectorAll('.sh').forEach(e => e.remove());
    out.saved = JSON.parse(localStorage.getItem(LF_CONFIG.save.key)).pro;
    p.skins = was.skins; p.skin = was.skin; LFProgress.save();
    return Object.assign(out, {saved: [out.saved.skin, out.saved.skins.includes('dev')]});
  });
  check('the developer\'s suit is nobody\'s: it can\'t be worn, handed out or given, and a save that says it is worn without having it drops it', !D.has && !D.set && !D.unlock && !D.giftable && D.gift === 'gold' && D.saveDrops === 'classic' && D.saveKeeps === 'dev', D);
  check('nobody else sees it, or the testers\' suit, not even locked', D.profile === 14 && !D.profileDev, D);
  check('the maker\'s phone gets it once, wearing it at once, saved, and it goes online', D.given === 'dev,subject' && D.worn === 'dev' && D.hasNow && D.again === 0 && D.saved.join() === 'dev,true' && D.online === 'dev', D);
  check('and the maker sees it in their colours', D.profile2 === 16 && D.profileDev2, D);

  // ---------- online: your colour goes with your profile ----------
  const on = await page.evaluate(() => LFOnline.profileOf({rp: 0}).skin);
  check('your colour goes online with your profile', on === 'red', on);

  check('no page errors', errors.length === 0, errors.slice(0, 5));
} catch (e) {
  check('ran to the end', false, e.message);
}
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
