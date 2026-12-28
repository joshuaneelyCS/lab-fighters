// Headless check of testing on a phone (the owner, 2026-12-18): the Balance Lab open on a computer and a practice match open on a phone. A number is
// changed in the Lab, nothing is pressed anywhere, and the next try in the same match has it. Ranked matches never do.
// Needs a local server with a key of its own: npm run server:dev (LAB_KEY local-balance-lab-key).
// Usage: node tests/balance-live.test.mjs [ws://127.0.0.1:8799/ws] [key]   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests)
import { createRequire } from 'module';
import http from 'http';
import fs from 'fs';
import path from 'path';
import os from 'os';
import { needServer } from './need-server.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const ROOT = path.resolve(new URL('..', import.meta.url).pathname), WS = process.argv[2] || 'ws://127.0.0.1:8799/ws', KEY = process.argv[3] || 'local-balance-lab-key', API = WS.replace(/^ws/, 'http').replace(/\/ws$/, '/balance/');
await needServer(WS);
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${!ok && detail !== '' ? '  — ' + JSON.stringify(detail).slice(0, 600) : ''}`); };
const nap = ms => new Promise(r => setTimeout(r, ms));
const T = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.png': 'image/png', '.mp3': 'audio/mpeg' };
const web = http.createServer((q, r) => { let f = path.normalize(path.join(ROOT, decodeURIComponent(q.url.split('?')[0]))); if (f.endsWith('/')) f += 'index.html'; if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.statusCode = 404; return r.end(); } r.setHeader('content-type', T[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); });
await new Promise(r => web.listen(0, '127.0.0.1', r));
const SITE = `http://127.0.0.1:${web.address().port}/`, LAB = `${SITE}balance-lab/?server=${WS}`;
const live = async () => (await fetch(API + 'live')).json();

const browser = await chromium.launch({ executablePath: EXE, headless: true }), errors = [];
const open = async (o, url, init) => { const c = await browser.newContext(o); await c.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort()); if (init) await c.addInitScript(init, WS); const p = await c.newPage(); p.on('pageerror', e => errors.push(String(e.stack || e.message).slice(0, 300))); await p.goto(url); return p; };
try {
  // the computer
  const lab = await open({ viewport: { width: 1440, height: 900 } }, LAB);
  await lab.fill('#key', KEY); await lab.click('#gate button'); await lab.waitForSelector('body:not(.out)');
  const saved = () => lab.waitForFunction(() => / saved$/.test(document.getElementById('tCount').textContent), null, { timeout: 15000 });
  const change = async (p, v) => { await lab.evaluate(() => { const d = document.querySelector('#list details'); if (d) d.open = true; }); const id = p.split('.')[0]; await lab.click(`[data-sel="${id}"]`); const s = await lab.$(`.row[data-p="${p}"] .sw`); if (s) await s.click(); else await lab.fill(`.row[data-p="${p}"] input[type=number]`, String(v)); return Date.now(); };
  await lab.evaluate(() => { document.querySelector('[data-tab=presets]').click(); document.querySelector('[data-do=use][data-k=built]').click(); }); await saved(); await lab.evaluate(() => { document.querySelector('#list details').open = true; });
  await lab.click('#link'); const code = await lab.textContent('#code'); check('the Lab has a picture to scan, and the same code in words', await lab.isVisible('#dlg .qr') && /^[2-9A-Z]{5}-[2-9A-Z]{5}$/.test(code), code); await lab.click('#dlgYes');

  // the phone: a fresh one, linked by the picture
  const ph = await open({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }, SITE + 'index.html?frame=0', u => localStorage.setItem('lf.online.url', u));
  const asks = []; ph.on('request', r => { if (/balance\/try/.test(r.url())) asks.push(Date.now()); });
  await ph.waitForFunction(() => window.LF && LF.G && window.LFBalanceNet);
  const P = (f, a) => ph.evaluate(f, a), till = (f, a, ms = 12000) => ph.waitForFunction(f, a, { timeout: ms }).then(() => Date.now(), () => 0);
  await P(c => { window.LF_LINKS.push('https://example.test/add/test-' + c.replace('-', '')); dispatchEvent(new CustomEvent('lf-link')); }, code);
  check('scanned: the phone is on the testing numbers, and says so', await till(() => LFBalanceNet.test && /Testing numbers on/.test(document.getElementById('toast').textContent)));
  check('...and it isn\'t taken for a friend', await P(() => !LF_LINKS.length && !/friend/i.test(document.getElementById('toast').textContent)));

  // a practice match, open all the while
  await P(() => { LF.prog.practice(); LF.manual(true); LF.bot(false); window.G0 = LF.G; LF.G.wait = 0; LF.G.gdown = 0; LF.G.gate = 0;
    window.hit = () => { const b = LF.G.b.hp = LF.G.b.max; LF.launch('p', 0, -1); for (let i = 0; i < 400 && LF.G.b.hp === b; i++) LF.step(1 / 60); return b - LF.G.b.hp; }; window.draw = x => { LF.G.p.slots = LF.G.p.slots.map(() => null); return LF.cast('p', 'mineral_shot', x || 200, LF.H * 0.7); }; });
  const first = await P(() => { draw(); return hit(); });
  check('a star hits their robot for twice its 50', first === 100, first);
  let t0 = await change('mineral_shot.dmg', 70), t1 = await till(() => LF.CARDS.mineral_shot.lv[0] === 70);
  check(`a number changed in the Lab: in the game ${t1 ? ((t1 - t0) / 1000).toFixed(1) + ' s later' : ''}, with nothing pressed on either`, t1 && t1 - t0 < 8000, t1 - t0);
  let r = await P(() => ({ same: LF.G === G0, phase: LF.G.phase, scr: LF.scr, say: document.getElementById('tuned').textContent, on: document.getElementById('tuned').classList.contains('on') && (e => e.width > 60 && e.height > 20 && e.x >= 0 && e.right <= innerWidth)(document.getElementById('tuned').getBoundingClientRect()) }));
  check('...in the very same match, which goes on', r.same && r.phase === 'play' && r.scr === 'arena', r);
  check('...and the phone says what changed', r.on && r.say === 'Salt Shuriken: damage 70', r.say);
  r = await P(() => { draw(); return hit(); }); check('tried again: it hits for twice 70', r === 140, r);

  // what is already on the board
  await P(() => { draw(120); LF.cast('b', 'mineral_wall', 200, 250); for (let i = 0; i < 200; i++) LF.step(1 / 60); { const w = LF.G.b.walls[0]; w.hp = w.max / 2; } LF.G.p.slots[1] = { card: 'mineral_wall', t: 7, dur: 14 }; LF.slotUI && LF.slotUI(true); });
  const was = await P(() => { const w = LF.G.b.walls[0], s = LF.G.shots.find(d => d.staged); return { wall: [w.hp, w.max], tl: w.tl, star: [s.dmg, s.max] }; });
  await change('mineral_shot.dmg', 90); await change('mineral_wall.hp', 200); await change('mineral_wall.cd', 28); await change('mineral_wall.life', 28);
  await till(() => LF.CARDS.mineral_wall.hp[0] === 200 && LF.CARDS.mineral_wall.cd === 28 && LF.CARDS.mineral_wall.life === 28 && LF.CARDS.mineral_shot.lv[0] === 90);
  r = await P(() => { const w = LF.G.b.walls[0], s = LF.G.shots.find(d => d.staged), c = LF.G.p.slots[1]; return { wall: [w.hp, w.max], tl: w.tl, star: s.dmg, cool: [c.t, c.dur] }; });
  check('a star drawn before the change, still waiting, has the new damage', was.star[0] === 70 && r.star === 90, [was, r]);
  check('a wall standing there keeps its share of health and time', r.wall.join() === '100,200' && Math.abs(r.tl - was.tl * 2) < 0.01, [was, r]);
  check('a cooldown already running keeps its share', r.cool.join() === '10.5,21', r.cool);
  r = await P(() => { LF.G.b.walls.length = 0; return hit(); }); check('...and thrown, it hits for 90 (beside the robot)', r === 90, r);

  // a slider pulled: not a save for every step, and the phone ends on the last
  const saves = []; lab.on('request', q => { if (/balance\/test$/.test(q.url())) saves.push(1); });
  await lab.click('[data-sel="mineral_shot"]'); await lab.evaluate(async () => { const s = document.querySelector('.row[data-p="mineral_shot.dmg"] [type=range]'); for (let v = 40; v <= 120; v++) { s.value = v; s.dispatchEvent(new Event('input', { bubbles: true })); await new Promise(r => setTimeout(r, 12)); } });
  t1 = await till(() => LF.CARDS.mineral_shot.lv[0] === 120); check('a slider pulled along: the phone has where it was let go, in a few saves', t1 && saves.length <= 3, saves.length);
  await lab.click('#undo'); check('Undo takes the whole pull back, on the phone too', await till(() => LF.CARDS.mineral_shot.lv[0] === 90) > 0, await P(() => LF.CARDS.mineral_shot.lv[0]));

  // a tiny number: the note on the phone never rounds it to 0 (the owner, 2026-12-23: the mycelium's 0.001 read as 0)
  await change('fungus.grow', 1.25); check('the mycelium at 1.25 thousandths: that is what the phone plays with, and what it says', await till(() => Math.abs(LF.CARDS.fungus.grow - 0.00125) < 1e-9) && await P(() => document.getElementById('tuned').textContent) === 'Foxfire Fungus: at 100%, it creeps out at 1.25', await P(() => document.getElementById('tuned').textContent));
  await lab.click('#undo'); await till(() => LF.CARDS.fungus.grow === 0.014);

  // switched off
  await change('mineral_wall.on'); check('a card switched off is off in the match', await till(() => !LF.cardOn('mineral_wall')) && await P(() => !LF.castWall || !LF.cast('p', 'mineral_wall', 200, LF.H * 0.7) && /Silica Wall: off/.test(document.getElementById('tuned').textContent)));
  await lab.click('#undo'); await till(() => LF.cardOn('mineral_wall'));

  // the last minute: how much shorter the cooldowns get, and whether they do, as it is being played
  await P(() => { LF.G.p.slots = LF.G.p.slots.map(() => null); LF.G.clock0 = 120; LF.G.clock = 50; LF.G.gdown = 0; LF.step(0.5); window.slot = () => { const o = LF.G.p.slots[0]; return [+(o.t / o.dur).toFixed(2), +o.dur.toFixed(2)]; }; LF.G.p.slots[0] = { card: 'mineral_wall', t: 7, dur: 14 }; });
  const base = await P(() => LF.CARDS.mineral_wall.cd * LF.C.cdAll), tuned = () => P(() => document.getElementById('tuned').textContent);
  r = await P(() => [LF.late(), !!LF.G.fast, LF.cdOf('mineral_wall'), LF.CARDS.mineral_wall.cd * LF.C.cdAll, LF.G.phase, LF.G.clock, LF.G.gdown, LF.G.gate]); check('the last minute is on, with half cooldowns', r[0] && r[1] && r[2] === r[3] / 2, r); await P(() => { const o = LF.G.p.slots[0]; o.dur = LF.cdOf('mineral_wall'); o.t = o.dur / 2; });
  await change('match.cdLate', 0.25); await till(() => LF.C.cdLate === 0.25); r = [await P(() => slot()), await tuned()]; check('its multiplier changed: the ones running too, at once', r[0].join() === `0.5,${base / 4}` && r[1] === 'Match: late cooldowns 0.25×', r);
  await change('match.lateOn'); await till(() => LF.C.lateOn === false); r = [await P(() => slot()), await tuned(), await P(() => LF.late())]; check('switched off: cooldowns are what they are at the start', r[0].join() === `0.5,${base}` && r[1] === 'Match: late cooldowns off' && !r[2], r);
  await change('match.lateOn'); await till(() => LF.C.lateOn === true); r = await P(() => { const a = slot(); LF.step(0.02); LF.step(0.02); return [a, slot()]; }); check('...and on again: short once more, and only once', r[0][1] === base / 4 && r[1][1] === base / 4, r);
  await change('match.late', 30); await till(() => LF.C.late === 30); r = await P(() => { const a = [slot()[1], LF.late(), LF.G.fast]; LF.G.clock = 30.02; LF.step(0.05); LF.step(0.05); return [...a, slot()[1], LF.late()]; }); check('moved to 30 seconds left: back to the start\'s until then, and short from there', r[0] === base && !r[1] && !r[2] && r[3] === base / 4 && r[4], r);
  r = await lab.evaluate(() => [...document.querySelectorAll('#cools th')].map(x => x.textContent).join('|') + ' ' + [...document.querySelectorAll('#cools tbody tr')].map(x => x.textContent).find(x => /Salt/.test(x))); check('the Lab says what it makes of every card\'s cooldown', /\|At the start\|After 90 s\|Players Salt Shuriken9 s2\.25 s9 → 4\.5/.test(r), r);
  for (let i = 0; i < 4; i++) await lab.click('#undo'); await till(() => LF.C.cdLate === 0.5 && LF.C.late === 60); await P(() => { LF.G.clock0 = 0; LF.G.fast = false; });
  await change('match.cdAll', 0.5); await till(() => LF.C.cdAll === 0.5); r = [await P(() => ['mineral_shot', 'mineral_wall', 'tree'].map(k => LF.cdOf(k) / LF.CARDS[k].cd).join()), await tuned()]; check('one number turns every card\'s cooldown, in the match being played', r[0] === '0.5,0.5,0.5' && r[1] === 'Match: all cooldowns 0.5×', r);
  await lab.click('#undo'); await till(() => LF.C.cdAll === 0.75);

  // ranked has what players have
  r = await P(() => { const R = LF.BALS; return { test: R.test.cfg.cards.mineral_shot.dmg, live: R.live.cfg.cards.mineral_shot.dmg }; });
  check('the numbers for ranked matches and duels are not touched', r.test === 90 && r.live !== 90, r);

  await P(() => { LFProgress.pro.rp = Math.max(LFProgress.pro.rp, 60); LF.manual(false); LF.prog.startRanked(LFMatchmaking.makeOpponent(LFProgress.findRequest())); }); await ph.waitForFunction(() => LF.scr === 'arena' && LF.G !== G0);
  await change('mineral_shot.dmg', 95); await till(() => LF.BALS.test.cfg.cards.mineral_shot.dmg === 95); r = await P(() => [LF.BAL.src, LF.CARDS.mineral_shot.lv[0], LF.BALS.live.cfg.cards.mineral_shot.dmg]);
  check('in a ranked match a change in the Lab does nothing at all', r[0] !== 'test' && r[1] === r[2] && r[1] !== 95, r);
  await lab.click('#undo'); await till(() => LF.BALS.test.cfg.cards.mineral_shot.dmg === 90); await P(() => { LF.prog.practice(); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.gdown = 0; LF.G.gate = 0; });
  check('...and practice after it has them again', await P(() => LF.CARDS.mineral_shot.lv[0]) === 90);

  // not in the way: how often it asks; away from the game it doesn't; without the server it plays on
  const gaps = asks.slice(1).map((t, i) => t - asks[i]).filter(g => g > 50); check('it asks every few seconds, well inside what the server allows (20 a minute)', gaps.length > 4 && gaps.reduce((a, b) => a + b) / gaps.length > 3100, gaps);
  await ph.context().route(/\/balance\//, q => q.abort()); await change('mineral_shot.dmg', 33); await nap(5000); check('no connection: it plays on with the last it had', await P(() => LF.CARDS.mineral_shot.lv[0]) === 90);
  await ph.context().unroute(/\/balance\//); check('...and catches up by itself', await till(() => LF.CARDS.mineral_shot.lv[0] === 33, null, 15000) > 0);

  // a whole match of changes, at random, while everything is on the board
  r = await P(() => { const bad = [], K = LFBalance.ids(); let s = 7; const R = () => (s = s * 16807 % 2147483647) / 2147483647; LF.bot(true);
    const paths = LFBalance.paths(), base = LFBalance.defaults(); let n = 0;
    for (let i = 0; i < 60 * 80; i++) {
      if (i % 25 === 0) { LF.G.p.slots = LF.G.p.slots.map(() => null); const k = K[Math.floor(R() * K.length)]; try { LF.cast('p', k, 40 + R() * 320, LF.H * (0.56 + R() * 0.35)); LF.launch('p', R() - 0.5, -1); LF.send('p', R() - 0.5, -1); LF.roll('p', R() - 0.5, -1, 100); LF.lick('p', 0, -1); LF.aim('p', 0, -1); } catch (e) { bad.push('cast ' + e.message); } }
      if (i % 40 === 0) { const c = LFBalance.clean(LF.BAL.cfg).cfg; for (let j = 0; j < 4; j++) { const p = paths[Math.floor(R() * paths.length)], q = LFBalance.statOf(p); LFBalance.set(c, p, q.type === 'bool' ? R() < 0.8 : LFBalance.get(base, p) * (0.3 + R() * 2)); } LF.balanceSet('test', { cfg: c, src: 'test' }); n++; }
      try { LF.step(1 / 60); } catch (e) { bad.push('step ' + e.message); break; }
      LF.G.p.hp = LF.G.p.max; LF.G.b.hp = LF.G.b.max;
      for (const [k, o] of LF.things()) if (![o.hp, o.max, o.y].every(Number.isFinite) || o.hp > o.max + 1e-6 || o.tl != null && (!Number.isFinite(o.tl) || o.tl > LF.lifeFull(k, o.tp, o) + 0.05 && LF.lifeFull(k, o.tp, o) > 0)) bad.push([i, k, o.hp, o.max, o.tl, LF.lifeFull(k, o.tp, o)]);
      if (bad.length > 8) break;
    }
    return { n, bad, t: LF.G.t }; });
  check(`numbers changed ${r.n} times with everything on the board: nothing breaks`, !r.bad.length && r.n > 100, r);

  // the app started by the scan, and a second start
  const cold = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }); await cold.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  await cold.addInitScript(([u, c]) => { localStorage.setItem('lf.online.url', u); if (!sessionStorage.getItem('once')) { sessionStorage.setItem('once', '1'); window.LF_LINKS = ['https://example.test/add/test-' + c]; } }, [WS, code.replace('-', '')]);
  const c2 = await cold.newPage(); c2.on('pageerror', e => errors.push('cold: ' + e.message)); await c2.goto(SITE + 'index.html?frame=0');
  const on = () => c2.waitForFunction(() => window.LFBalanceNet && LFBalanceNet.test && (LF.prog.practice(), LF.BAL.src === 'test'), null, { timeout: 15000 }).then(() => true, () => false);
  check('the app opened by the scan is on them too', await on()); await c2.reload(); check('...and still is the next time it is opened', await on()); await cold.close();

  // off it again
  await lab.click('#link'); await lab.click('#newCode'); check('a new code in the Lab: the phone is back on what players have', await till(() => !LFBalanceNet.test && LF.BAL.src !== 'test') > 0);
  check('no page errors', !errors.length, errors);
} catch (e) { fail++; console.log('FAIL  ' + String(e.stack || e).slice(0, 900)); console.log(errors); }
await browser.close(); web.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
