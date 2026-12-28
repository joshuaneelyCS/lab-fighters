// Headless checks for accounts (js/net/account.js, js/ui/account.js) against the real server: a player gets one without being
// asked, every change reaches it, and their game comes back: by a code on another phone, from the Keychain after the app was
// deleted, by Sign in with Apple. Two phones taking turns, two played at once (which game?), what was bought, no connection, an
// answer that got lost, signing out, deleting. The app's native part (ios/App/App/AccountPlugin.swift) is played here: a Keychain
// in this file, and Apple's tokens signed by a key of its own, which the local server takes for Apple's.
// Needs the server: npm run server:dev. Usage: node tests/account.test.mjs [ws url] [folder for pictures]
import { createRequire } from 'module';
import { pathToFileURL, fileURLToPath } from 'url';
import { webcrypto as W } from 'crypto';
import http from 'http';
import path from 'path';
import os from 'os';
import fs from 'fs';
import { needServer } from './need-server.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const URL_ = pathToFileURL(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'index.html')).href;
const WS = process.argv[2] || 'ws://127.0.0.1:8799/ws', BASE = WS.replace(/^ws/, 'http').replace(/\/ws$/, ''), SHOTS = process.argv[3] || null;
await needServer(WS);
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
let pass = 0, fail = 0;
const check = (name, ok, d = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${d !== '' && !ok ? '  — ' + JSON.stringify(d) : ''}`); };
const call = async (what, body) => { const r = await fetch(`${BASE}/account/${what}`, { method: 'POST', body: JSON.stringify(body) }); return Object.assign({ status: r.status }, await r.json()); };

// Apple, for the local server (server/src/accounts.js, LF_TEST)
const hex = async s => Buffer.from(await W.subtle.digest('SHA-256', new TextEncoder().encode(s))).toString('hex');
const K = await W.subtle.generateKey({ name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['sign', 'verify']), jwk = await W.subtle.exportKey('jwk', K.publicKey), KID = 'G' + Date.now();
const srv = http.createServer((q, r) => r.end(JSON.stringify({ keys: [{ ...jwk, kid: KID }] }))).listen(8796, '127.0.0.1');
const b = o => Buffer.from(JSON.stringify(o)).toString('base64url');
async function token(sub, nonce) {
  const now = Math.floor(Date.now() / 1000), t = b({ alg: 'RS256', kid: KID }) + '.' + b({ iss: 'https://appleid.apple.com', aud: 'com.joshuaneely.labfighters', exp: now + 600, iat: now, sub, nonce });
  return t + '.' + Buffer.from(await W.subtle.sign('RSASSA-PKCS1-v1_5', K.privateKey, new TextEncoder().encode(t))).toString('base64url');
}

const browser = await chromium.launch({ executablePath: EXE, headless: true }), errors = [];
const shot = async (P, name) => { if (SHOTS) { await P.page.waitForTimeout(450); await P.page.screenshot({ path: path.join(SHOTS, name + '.png') }); } };
// a phone. o.save: what is on it before the game first opens; o.app: the iPhone app, {chain: {key}, apple: who is signed in to the phone}
async function phone(o = {}) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  const native = async app => {
    await context.exposeBinding('__native', async (s, what, a) => {
      if (what === 'key') return { key: app.chain.key || null };
      if (what === 'keep') { app.chain.key = a.key; return {}; }
      if (what === 'forget') { delete app.chain.key; return {}; }
      return app.apple ? { status: 'ok', jwt: await token(app.apple, a.nonce) } : { status: 'cancelled' };
    });
    await context.addInitScript(() => {
      const f = k => a => window.__native(k, a || {});
      window.Capacitor = { isNativePlatform: () => true, PluginHeaders: [{ name: 'Account' }], Plugins: { Account: { key: f('key'), keep: f('keep'), forget: f('forget'), apple: f('apple') } }, registerPlugin: () => null };
    });
  };
  if (o.app) await native(o.app);
  await context.addInitScript(([u, save]) => { if (localStorage.getItem('lf.online.url') == null) { localStorage.setItem('lf.online.url', u); if (save) localStorage.setItem('badchem-alpha2', save); } }, [o.url || WS, o.save || null]);
  const page = await context.newPage();
  page.on('pageerror', e => errors.push((e.stack || e.message).slice(0, 400)));
  page.on('console', m => { if (m.type() === 'error' && !/fonts\.g|ERR_|WebSocket|status of/.test(m.text())) errors.push(m.text()); });
  const P = { page, context, app: o.app, native };
  await page.goto(URL_); await up(P);
  return P;
}
const up = P => P.page.waitForFunction(() => window.LF && LF.G && window.LFProgress && LFProgress.pro && window.LFAccount && LF.prog, null, { timeout: 20000 });
async function trained(P, name) {     // past training, with a name
  await P.page.evaluate(n => { LF.prog.HOST.setName(n); LF.prog.HOST.dev.skipTutorial(); }, name);
  await P.page.click('#tdone [data-act="go"]'); await P.page.waitForFunction(() => !document.querySelector('.ov,.sh') && LF.scr === 'home');
}
const info = P => P.page.evaluate(() => LFAccount.info);
const saved = (P, ms = 15000) => P.page.waitForFunction(() => window.LF && LF.prog && window.LFAccount && LFAccount.info.state === 'saved' && (LFAccount.blank || LFAccount.print(LFAccount.pack()) === JSON.parse(localStorage.getItem('lf.account')).print), null, { timeout: ms }).then(() => true, () => false);
const push = async P => { await P.page.evaluate(() => LFAccount.sync({ look: true })); return saved(P); };
const key = P => P.page.evaluate(() => JSON.parse(localStorage.getItem('lf.account') || '{}').key || null);
const game = P => P.page.evaluate(() => ({ name: LF.prog.HOST.name, coins: LFProgress.pro.coins, bucks: LFProgress.pro.bucks, rp: LFProgress.pro.rp, xp: LFProgress.pro.xp, cases: LFProgress.pro.cases.length, mats: JSON.stringify(LF.prog.HOST.ob.mats), home: localStorage.getItem('lf.arena.home'), cid: LFOnline.id, friends: LFFriends.codes().join(), trained: LFProgress.tutorialDone() }));
// what makes the page start again happens within f: wait for the new page
async function reloads(P, f, ms = 20000) {
  await P.page.evaluate(() => { window.__old = true; }); await f();
  await P.page.waitForFunction(() => !window.__old && window.LF && LF.G && window.LFProgress && LFProgress.pro && LF.prog, null, { timeout: ms });
}
const open = P => P.page.evaluate(() => { LFUI.account.open(); });
async function typeCode(P, code) { await open(P); await P.page.click('.ac [data-a="join"]'); await P.page.fill('.ac input', code.toLowerCase()); await P.page.waitForTimeout(80); }
const getCode = async P => { await open(P); await P.page.click('.ac [data-a="code"]'); const c = await P.page.waitForSelector('.ac output.ac-code').then(e => e.textContent()); await shot(P, 'code'); await P.page.click('.sh .x'); await P.page.waitForFunction(() => !document.querySelector('.sh')); return c; };
const choice = P => P.page.waitForSelector('.ac-two', { timeout: 15000 }).then(() => P.page.evaluate(() => [...document.querySelectorAll('.ac-g')].map(e => e.innerText.replace(/\s+/g, ' ').trim())));
const keep = async (P, which) => { await P.page.click(`.ac-g[data-g="${which}"]`); await P.page.click('.ac [data-v="keep"]'); };

try {
  // ---- 1. nobody is asked to sign up: an account comes by itself once training is done ----
  const A = await phone();
  await A.page.waitForTimeout(700);
  check('still in training: no account, and the way back in is offered', !(await info(A)).on && await A.page.isVisible('#acIn'));
  await shot(A, 'first');
  await trained(A, 'Josh');
  check('trained: the game is in an account a few seconds later, by itself', await saved(A) && (await info(A)).on, await info(A));
  check('the way back in is gone', await A.page.evaluate(() => !document.getElementById('acIn')) || await A.page.waitForFunction(() => !document.getElementById('acIn'), null, { timeout: 2000 }).then(() => true, () => false));
  const ka = await key(A); let d = await call('load', { key: ka });
  check('the server has all of it', d.doc.save.name === 'Josh' && d.doc.save.pro.tutorial === true && d.doc.save.ob.step === 'done' && d.doc.cid === (await game(A)).cid, d.rev);
  await A.page.evaluate(() => { LFProgress.dev.addCoins(777); LFProgress.dev.addBucks(40); LFProgress.dev.addRp(130); LFFriends.add({ code: 'ABCD2345', name: 'Sam' }); LFMyLab.commit(Object.assign(LFArenaKit.home(), { floor: LFArenaKit.home().floor })); LFArenaKit.setEnabled(true); });
  const t0 = Date.now(); check('a change reaches it by itself within seconds', await saved(A) && (await call('load', { key: ka })).doc.save.pro.coins === (await game(A)).coins && Date.now() - t0 < 12000, Date.now() - t0);
  await A.page.evaluate(() => LFUI.profile.open()); await A.page.evaluate(() => document.querySelector('.pf-ac').scrollIntoView()); await shot(A, 'profile');
  check('the profile says so', /Account\s*Saved/i.test(await A.page.innerText('.pf-ac')), await A.page.innerText('.pf-ac'));
  await A.page.click('.pf-ac'); await shot(A, 'sheet'); check('in a browser: no Apple button', !await A.page.$('.ac-apple')); await A.page.click('.acsh .x'); await A.page.click('.sh .x'); await A.page.waitForFunction(() => !document.querySelector('.sh'));

  const lead = await A.page.evaluate(() => { const p = LFProgress.pro; p.stats.matches = p.stats.wins = Math.max(3, Math.ceil(p.rp / LF_CONFIG.rating.win)); return LFAccount.sync({ look: true }); }).then(() => push(A)).then(() => A.page.evaluate(() => LFAccount.top()));
  check('the leaderboard comes down, with your place', Array.isArray(lead && lead.top) && lead.me && lead.me.rp === (await game(A)).rp && lead.me.n >= 1, lead);

  // ---- 2. another phone, by a code ----
  const B = await phone(), code = await getCode(A);
  check('a code to read out', /^[2-9A-HJ-NP-Z]{4}-[2-9A-HJ-NP-Z]{4}$/.test(code), code);
  await B.page.evaluate(() => LF.prog.HOST.setMuted(true));
  await B.page.waitForFunction(() => !document.getElementById('acIn').hidden); await B.page.click('#acIn'); await B.page.click('.ac [data-a="join"]'); await shot(B, 'enter');
  await B.page.fill('.ac input', 'ZZZZ2222'); await B.page.waitForTimeout(80); await B.page.click('.ac .pbtn');
  check('a wrong code says so', await B.page.waitForFunction(() => /doesn/.test(document.getElementById('toast').textContent), null, { timeout: 5000 }).then(() => true, () => false));
  await B.page.fill('.ac input', code); await B.page.waitForTimeout(80);
  await reloads(B, () => B.page.click('.ac .pbtn'));
  const ga = await game(A), gb = await game(B);
  check('the other phone has the same game: everything, the lab and the friend code too', JSON.stringify(ga) === JSON.stringify(gb) && gb.trained && gb.friends === 'ABCD2345' && !!gb.home, [ga, gb]);
  check('...but its own sound setting', await B.page.evaluate(() => LF.prog.HOST.muted) === true);
  check('welcome back', await B.page.waitForFunction(() => /Welcome back, Josh/.test(document.getElementById('toast').textContent), null, { timeout: 6000 }).then(() => true, () => false)); await shot(B, 'back');
  check('it is on the same account, and has nothing to send', await saved(B) && (await info(B)).id === (await info(A)).id && (await call('load', { key: ka })).rev === (await info(A)).rev, [await info(A), await info(B)]);

  // ---- 3. taking turns ----
  await B.page.evaluate(() => LFProgress.dev.addCoins(1000)); await push(B);
  await reloads(A, () => A.page.evaluate(() => LFAccount.sync({ look: true })));
  check('what was played on one is there on the other, without a question', (await game(A)).coins === (await game(B)).coins && !await A.page.$('.ac-two'), [(await game(A)).coins, (await game(B)).coins]);
  await saved(A);

  // ---- 4. both played on at once: which game? ----
  await A.page.evaluate(() => { LFProgress.dev.addCoins(5); LFProgress.grantPack(LF_CONFIG.packs.find(p => p.bucks && !p.cases).id, 'tx-A1'); });
  await B.page.evaluate(() => { LF.prog.HOST.setName('Joshua'); LFProgress.dev.addCoins(50); LFProgress.grantPack(LF_CONFIG.packs.find(p => p.bucks && !p.cases).id, 'tx-B1'); }); await push(B);
  const before = await game(A); A.page.evaluate(() => LFAccount.sync());
  const two = await choice(A); await shot(A, 'choose');
  check('both were played on: it asks which', /This phone.*Josh /i.test(two[0] + ' ') && /Joshua/i.test(two[1]), two);
  check('nothing is sent while it asks', await A.page.evaluate(async () => { LFProgress.dev.addCoins(1); await LFAccount.sync(); return LFAccount.info.state; }) === 'choose');
  await A.page.keyboard.press('Escape'); await A.page.waitForTimeout(400); check('there is no way round it', !!await A.page.$('.ac-two'));
  await keep(A, 'mine'); await saved(A);
  d = await call('load', { key: ka });
  check('this phone\'s: it is the account\'s now', d.doc.save.name === 'Josh' && d.rev === (await info(A)).rev, d.rev);
  check('...with what was bought in the other', d.doc.save.pro.iap.includes('tx-A1') && d.doc.save.pro.iap.includes('tx-B1') && (await game(A)).cases + (await game(A)).bucks + (await game(A)).coins > before.cases + before.bucks + before.coins, d.doc.save.pro.iap);
  // the other way round
  await A.page.evaluate(() => { LFProgress.dev.addCoins(3); LFProgress.grantPack(LF_CONFIG.packs.find(p => p.bucks && !p.cases).id, 'tx-A2'); }); await push(A);
  await B.page.evaluate(() => { LFProgress.dev.addCoins(9); LFProgress.grantPack(LF_CONFIG.packs.find(p => p.bucks && !p.cases).id, 'tx-B2'); }); B.page.evaluate(() => LFAccount.sync());
  await choice(B); const gA = await game(A);
  await reloads(B, () => keep(B, 'theirs')); await saved(B);
  const gB = await game(B), iap = await B.page.evaluate(() => LFProgress.pro.iap);
  check('the account\'s: this phone has it, and what was bought here comes along', gB.name === 'Josh' && ['tx-A1', 'tx-B1', 'tx-A2', 'tx-B2'].every(x => iap.includes(x)) && gB.cases + gB.bucks + gB.coins > gA.cases + gA.bucks + gA.coins, [iap, gA, gB]);
  await reloads(A, () => A.page.evaluate(() => LFAccount.sync({ look: true }))); await saved(A);
  check('and the first phone follows', JSON.stringify(await game(A)) === JSON.stringify(await game(B)), [await game(A), await game(B)]);

  // a new version of the game that changes the save by itself when it starts hasn't been played on
  await A.page.evaluate(() => LFProgress.dev.addCoins(21)); await push(A);
  await B.context.addInitScript(() => { if (sessionStorage.getItem('upd') !== '1') return; sessionStorage.setItem('upd', '2'); let v;
    Object.defineProperty(window, 'LFProgress', { configurable: true, get: () => v, set(x) { const init = x.init; x.init = h => { init(h); x.pro.skins.push('gold'); x.pro.xp += 5; x.save(); window.__upd = true; }; v = x; } }); });
  await B.page.evaluate(() => sessionStorage.setItem('upd', '1')); const cA = (await game(A)).coins;
  B.page.reload().catch(() => {}); await B.page.waitForFunction(c => window.LF && LF.G && window.LFProgress && LFProgress.pro && (LFProgress.pro.coins === c || document.querySelector('.ac-two')), cA, { timeout: 20000 }).catch(() => {});
  check('an update that changes the save by itself: no question, the newer game comes', await B.page.evaluate(() => sessionStorage.getItem('upd')) === '2' && (await game(B)).coins === cA && !await B.page.$('.ac-two'), [cA, (await game(B)).coins]);
  await saved(B);

  // ---- a case left over opens by itself, but never before this phone has heard from its account ----
  await B.page.evaluate(async () => { LFProgress.grantCase('small', 'x'); LFProgress.save(); await LFAccount.sync(); }); await saved(B);
  let hold = true; await B.page.route('**/account/load', async r => { while (hold) await new Promise(f => setTimeout(f, 100)); await r.continue().catch(() => {}); });
  await B.page.reload(); await up(B); await new Promise(f => setTimeout(f, 3500));
  const early = await B.page.evaluate(() => [LFProgress.pro.cases.length, LF.kit.K.on]); hold = false;
  const opens = await B.page.waitForFunction(() => LF.kit.K.on && LFProgress.pro.cases.length === 0, null, { timeout: 20000 }).then(() => true, () => false);
  check('a case left over waits for the account to answer, then opens by itself', early[0] === 1 && !early[1] && opens, { early, opens });
  await B.page.evaluate(() => LF.kit.close()); await B.page.unroute('**/account/load'); await B.page.waitForFunction(() => !LF.kit.K.on); await push(B);
  await reloads(A, () => A.page.evaluate(() => LFAccount.sync({ look: true }))); await saved(A);

  // ---- 5. no connection; an answer that got lost ----
  await A.context.setOffline(true); await A.page.evaluate(async () => { LFProgress.dev.addCoins(11); await LFAccount.sync(); });
  check('no connection: the game goes on', (await info(A)).state === 'offline' && (await game(A)).coins === (await game(B)).coins + 11);
  await A.page.reload(); await up(A); check('...and is still there when it is opened again without one', (await game(A)).coins === (await game(B)).coins + 11);
  await A.context.setOffline(false); await A.page.evaluate(() => dispatchEvent(new Event('online')));
  check('back online: it catches up by itself', await saved(A, 25000) && (await call('load', { key: ka })).doc.save.pro.coins === (await game(A)).coins);
  await A.page.route('**/account/save', async r => { await r.fetch(); await r.abort(); });   // the server has it, the phone never hears
  await A.page.evaluate(async () => { LFProgress.dev.addCoins(13); await LFAccount.sync(); LFProgress.dev.addCoins(17); await LFAccount.sync(); });
  await A.page.unroute('**/account/save'); await A.page.evaluate(() => LFAccount.sync());
  check('answers lost on the way: no false question, and the newest is kept', await saved(A) && !await A.page.$('.ac-two') && (await call('load', { key: ka })).doc.save.pro.coins === (await game(A)).coins, [(await info(A)), (await game(A)).coins]);

  // ---- 6. not in the middle of a ranked match ----
  const r0 = (await info(A)).rev;
  await A.page.evaluate(async () => { LFProgress.pro.live = { id: 'm-test', opp: 'X', t: Date.now() }; LFProgress.dev.addCoins(1); await LFAccount.sync(); });
  check('in the middle of a ranked match nothing is sent', (await call('load', { key: ka })).rev === r0);
  await A.page.evaluate(() => { LFProgress.pro.live = null; LFProgress.save(); }); await push(A); check('after it, it is', (await call('load', { key: ka })).rev === r0 + 1);

  // ---- 7. a player from before accounts: their game goes up as it is ----
  const old = await A.page.evaluate(() => { const s = JSON.parse(localStorage.getItem('badchem-alpha2')); delete s.pro.buys; s.name = 'Veteran'; s.pro.coins = 4242; return JSON.stringify(s); });
  const V = await phone({ save: old });
  check('a game from before accounts is kept as it was', await saved(V) && (await game(V)).coins === 4242 && (await call('load', { key: await key(V) })).doc.save.name === 'Veteran');
  check('in an account of its own', (await info(V)).id !== (await info(A)).id);

  // ---- 8. the iPhone app: deleted and installed again, the game comes back by itself ----
  const chain = {}, me = 'apple-' + Math.random().toString(36).slice(2), I = await phone({ app: { chain } });
  await trained(I, 'Iris'); await I.page.evaluate(() => LFProgress.dev.addCoins(321)); await saved(I);
  check('the app keeps the key in the Keychain', !!chain.key && chain.key === await key(I));
  const gi = await game(I); await I.context.close();
  const I2 = await phone({ app: { chain } });
  check('deleted and installed again: the game is back, with nothing asked', await I2.page.waitForFunction(() => window.LF && LF.prog && LF.prog.HOST.name === 'Iris' && LF.scr === 'home', null, { timeout: 15000 }).then(() => true, () => false) && JSON.stringify(await game(I2)) === JSON.stringify(gi), [gi, await game(I2)]);

  // an account from before the app had its Keychain part (the game updates by itself, the app from TestFlight): kept there from the first start on
  const L = await phone(); await trained(L, 'Lena'); await saved(L); const kl = await key(L), lc = {};
  await L.native({ chain: lc }); await L.page.reload(); await up(L); await L.page.waitForTimeout(500);
  check('the app updated later: the account it has goes into the Keychain', lc.key === kl && await key(L) === kl, [lc, kl]);
  await call('delete', { key: kl });

  // ---- 9. Sign in with Apple ----
  I2.app = { chain };
  await saved(I2); await open(I2); await shot(I2, 'apple'); await I2.page.click('.ac-apple'); await I2.page.waitForTimeout(500);
  check('thought better of it: nothing happens', !(await info(I2)).apple && !!await I2.page.$('.ac-apple')); await I2.page.click('.sh .x'); await I2.context.close();
  const I3 = await phone({ app: { chain, apple: me } }); await I3.page.waitForFunction(() => window.LF && LF.prog && LF.prog.HOST.name === 'Iris', null, { timeout: 15000 }); await saved(I3);
  await open(I3); await I3.page.click('.ac-apple'); check('signed in with Apple', await I3.page.waitForFunction(() => LFAccount.info.apple, null, { timeout: 8000 }).then(() => true, () => false));
  const N = await phone({ app: { chain: {}, apple: me } });
  await N.page.waitForFunction(() => !document.getElementById('acIn').hidden); await N.page.click('#acIn'); await shot(N, 'apple-new');
  await reloads(N, () => N.page.click('.ac-apple')); check('a new phone, the same Apple ID: the game is there', (await game(N)).name === 'Iris' && (await game(N)).coins === (await game(I3)).coins, await game(N));
  const oc = {}, O = await phone({ app: { chain: oc, apple: me } }); await trained(O, 'Other'); await O.page.evaluate(() => LFProgress.dev.addCoins(9999)); await saved(O); const ko = await key(O);
  await open(O); await O.page.click('.ac-apple'); const t2 = await choice(O); check('a phone with a game of its own signs in: which game?', /Other/i.test(t2[0]) && /Iris/i.test(t2[1]), t2);
  await O.page.reload(); await up(O); const t3 = await choice(O); check('closed while it asked: it asks again', /Other/i.test(t3[0]) && /Iris/i.test(t3[1]), t3);
  await reloads(O, () => keep(O, 'theirs')); await saved(O);
  check('the account\'s: that is the game here now', (await game(O)).name === 'Iris' && oc.key === await key(O));
  for (let i = 0; i < 20 && (await call('load', { key: ko })).status !== 401; i++) await O.page.waitForTimeout(200);
  check('the account it had before is gone: nothing could reach it', (await call('load', { key: ko })).status === 401);

  // ---- 10. signing out, deleting ----
  await O.page.evaluate(() => LFProgress.dev.addCoins(1)); await open(O); await O.page.click('[data-a="out"]'); await reloads(O, () => O.page.click('.sh [data-v="1"]'));
  check('signed out: this phone starts as new', !(await game(O)).trained && !oc.key && !(await info(O)).on, [await game(O), oc]);
  check('and the game is safe in the account', (await call('load', { key: await key(I3) })).doc.save.name === 'Iris');
  const kn = await key(N); await reloads(N, () => N.page.evaluate(() => LFAccount.sync({ look: true }))).catch(() => {}); await saved(N);
  await open(N); await N.page.click('[data-a="delete"]'); await shot(N, 'delete'); await reloads(N, () => N.page.click('.sh [data-v="1"]'));
  check('deleted: gone from the server and from this phone', (await call('load', { key: kn })).status === 401 && !(await game(N)).trained && !N.app.chain.key);
  await I3.page.evaluate(() => LFAccount.sync({ look: true })); const k3 = await key(I3); await I3.page.evaluate(() => LFAccount.sync()); await saved(I3);
  check('a phone still holding the game plays on, in an account of its own', (await game(I3)).name === 'Iris' && (await key(I3)) !== k3 && (await info(I3)).on, await info(I3));

  const kv = await key(V); await reloads(V, () => V.page.evaluate(() => LF.prog.HOST.wipe())); await V.page.evaluate(() => LFAccount.sync({ look: true })); await V.page.waitForTimeout(600);
  check('the developer tools\' reset stays reset: the game doesn\'t come back by itself', !(await game(V)).trained && !(await info(V)).on && (await call('load', { key: kv })).status === 401);

  // ---- 11. nothing of it without a server ----
  const Z = await phone({ url: 'off' }); await trained(Z, 'Zed'); await Z.page.evaluate(() => LFUI.profile.open());
  check('no server: no account, no row, no question', !(await info(Z)).on && !await Z.page.$('.pf-ac') && !await Z.page.$('#acIn'));
  for (const P of [A, V, I3]) { const k = await key(P); if (k) await call('delete', { key: k }); }
  check('no errors', errors.length === 0, errors.slice(0, 5));
} catch (err) { fail++; console.log('FAIL', err.stack || err.message, errors.slice(0, 5)); }
await browser.close(); srv.close();
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
