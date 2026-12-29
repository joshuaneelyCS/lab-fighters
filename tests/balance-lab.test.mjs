// Headless checks of the Balance Lab (balance-lab/): signing in, finding and changing numbers, trying them in the real game beside it, saving,
// presets, files, publishing (only what was saved and played), the history and going back; and that players' phones then get it.
// Needs a local server with a key of its own: npm run server:dev (LAB_KEY local-balance-lab-key).
// Usage: node tests/balance-lab.test.mjs [ws://127.0.0.1:8799/ws] [key]   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests)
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

const browser = await chromium.launch({ executablePath: EXE, headless: true });
const ctx = await browser.newContext({ viewport: { width: 1440, height: 900 }, acceptDownloads: true });
await ctx.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
const p = await ctx.newPage(), errors = [], outside = [];
p.on('pageerror', e => errors.push(String(e.stack || e.message).slice(0, 300)));
p.on('request', r => { if (!/^(http|ws):\/\/127\.0\.0\.1|^data:|^blob:|fonts\.g/.test(r.url())) outside.push(r.url().slice(0, 100)); });
const E = (f, a) => p.evaluate(f, a), txt = s => p.textContent(s);
const game = f => E(`(() => { const w = document.getElementById('game').contentWindow, LF = w.LF; return (${f})(LF, w); })()`);
const box = path_ => `.row[data-p="${path_}"] input[type=number]`;
try {
  // 1. the door
  await p.goto(LAB); const n = Date.now() % 1000 + 100;
  await E(() => { localStorage.setItem('labfighters', '{"mine":"as it was"}'); localStorage.setItem('lf.sandbox', '"mine"'); });   // (the player's own save on this site)
  check('without a key there is only the door: no numbers, no game', await p.isVisible('#gate') && !await p.isVisible('#list') && !await E(() => document.querySelectorAll('.it, .row').length) && !await E(() => document.getElementById('game').getAttribute('src')));
  await p.fill('#key', 'not the key at all'); await p.click('#gate button'); await p.waitForFunction(() => document.getElementById('gateSay').textContent);
  check('a wrong key is turned away', /isn/.test(await txt('#gateSay')) && await p.isVisible('#gate'));
  await p.fill('#key', KEY); await p.click('#gate button'); await p.waitForSelector('body:not(.out)');
  check('the right one lets you in, and isn\'t kept anywhere on the page or in the browser', !await E(k => document.documentElement.outerHTML.includes(k) || JSON.stringify({ ...localStorage }).includes(k) || JSON.stringify({ ...sessionStorage }).includes(k) || document.getElementById('key').value, KEY));
  await p.waitForFunction(() => document.getElementById('wait').hidden, null, { timeout: 90000 });
  await E(() => { document.querySelector('[data-tab=presets]').click(); document.querySelector('[data-do=use][data-k=built]').click(); }); await nap(200);   // (the local database remembers the last run)
  const saved = () => p.waitForFunction(() => / saved$/.test(document.getElementById('tCount').textContent) && !/not saved/.test(document.getElementById('tCount').textContent), null, { timeout: 20000 }); await saved();

  // 1b. what was published before the eight classes is not for this game
  { const b0 = await E(() => LFBalance.unpack({ 'match.hp': 500, 'spear.hp': 77 }).match.hp), o = await E(() => { const c = LFBalance.heard({ pack: { 'match.hp': 500 }, name: 'Old' }); return [LFBalance.hash(c) === LFBalance.hash(LFBalance.defaults()), LFBalance.ours({ 'match.hp': 500 }), LFBalance.ours(LFBalance.pack(LFBalance.defaults()))]; }); check('numbers published before the eight classes are left where they are: the built-in ones count', b0 === 500 && o.join() === 'true,false,true', o); }

  // 2. the constructs
  const ids = await E(() => LFBalance.ids()), L = await E(() => LFBalance.LIST.map(c => ({ id: c.id, card: c.basic || c.id, plays: !!LFClass.basic(c.basic || c.id), older: LFClass.extra(c.id) || c.id === 'mirror', name: c.name, miss: LFClass.todo(c.basic || c.id) }))), IN = L.filter(c => c.plays);
  const l = await E(() => [...document.querySelectorAll('.it')].map(b => [b.dataset.sel, b.querySelector('b').textContent, b.querySelector('small').textContent, !!b.querySelector('.pic img'), !!b.closest('details')]));
  check(`the 32 in play, class by class, each with its card, name and type, MISSING on the ones without a design; with them the older ones of the extra slots, and one set of numbers for every class's mirror; the rest apart, below`, IN.length === 32 && IN.every(c => l.some(x => x[0] === c.id && x[1] === c.name && x[3] && !x[4] && /^(Wall|Projectile|Trap|Specimen)/.test(x[2]) && /Missing/.test(x[2]) === c.miss)) && L.filter(c => c.older).length === 15 && L.filter(c => c.older).every(c => l.some(x => x[0] === c.id && x[1] === c.name && x[3] && !x[4] && / · /.test(x[2]))) && L.filter(c => !c.plays && !c.older).every(c => l.some(x => x[0] === c.id && x[3] && x[4])) && await E(() => document.querySelectorAll('.grp').length) === 9, l);
  const found = () => E(() => [...document.querySelectorAll('.it')].map(b => b.dataset.sel).join());
  await p.fill('#find', 'shuriken'); check('searched by its name', await found() === 'mineral_shot'); await p.fill('#find', 'diamond wall'); check('...or one it evolves into', await found() === 'mineral_wall'); await p.fill('#find', 'cryogenic'); check('...or its class', (await found()).startsWith('cryogenic_wall,cryogenic_shot,cryogenic_trap,cryogenic_beast'), await found());
  await p.fill('#find', 'missing'); check('...or what still has to be designed', (await found()).split(',').length === IN.filter(c => c.miss).length); await p.fill('#find', ''); await E(() => { document.querySelector('#list details').open = true; });
  for (const id of ['match', ...L.map(c => c.id)]) { await p.click(`[data-sel="${id}"]`); const r = await E(id => [document.querySelectorAll('.row').length, LFBalance.stats(id).length], id); if (r[0] !== r[1]) check(`${id}: every number has its row`, false, r); }
  check('every number of every one can be changed', true);

  // 3. changing one
  const l0 = await live(), had = await E(q => LFBalance.ours(q), l0.pack), P0 = (k, d) => (had ? l0.pack[k.replace(/_/g, '')] : undefined) ?? d;   // (what is out from before the eight classes isn't for this game)
  await p.click('[data-sel="mineral_shot"]'); await p.fill(box('mineral_shot.hp'), String(n + 0.25));
  let r = await E(() => { const q = document.querySelector('.row[data-p="mineral_shot.hp"]'); return { cls: q.className, was: q.querySelector('.was').textContent, slider: +q.querySelector('[type=range]').value, top: document.getElementById('tCount').textContent, badge: document.querySelector('[data-sel=mineral_shot] .n')?.textContent }; });
  check('a number typed in, decimals and all: marked as changed, what players have beside it', /ch/.test(r.cls) && r.was === String(P0('mineral_shot.hp', 50)) && /saving|saved/.test(r.top) && r.badge === '1', r);
  await p.fill(box('mineral_shot.dmg'), '999999'); await p.press(box('mineral_shot.dmg'), 'Tab'); check('one past its limits comes back inside them', await p.inputValue(box('mineral_shot.dmg')) === '5000');
  await p.click('.row[data-p="mineral_shot.dmg"] .rs'); check('the arrow puts back what players have', await p.inputValue(box('mineral_shot.dmg')) === String(P0('mineral_shot.dmg', 50)));
  await p.click('[data-sel="thermal_trap"]'); await p.click('.row[data-p="thermal_trap.on"] .sw'); check('a card is switched off', /Switched off/.test(await txt('[data-sel="thermal_trap"]')));
  await p.click('[data-sel="ball"]'); await p.fill('#lvS', '10'); r = await txt('#lvT'); check('what it comes to at a level, and against things of other levels', /Level 10/.test(await txt('#lvls')) && /40%/.test(r) && /Damage/.test(r), r);

  // a tiny number is shown a thousand times as big (show, js/balance.js), and kept as it is
  await p.click('[data-sel="fungus"]'); r = [await p.inputValue(box('fungus.grow')), await txt('.row[data-p="fungus.grow"] .was')]; await p.fill(box('fungus.grow'), '1.25'); await p.press(box('fungus.grow'), 'Tab');
  r.push(await p.inputValue(box('fungus.grow')), await E(() => document.querySelector('.row[data-p="fungus.grow"] [type=range]').value), await p.waitForFunction(() => { const w = document.getElementById('game').contentWindow; return Math.abs(w.LF.CARDS.fungus.grow - 0.00125) < 1e-9; }, null, { timeout: 9000 }).then(() => 'in the game', () => 'not in the game'));
  const g0 = String((P0('fungus.grow', 0.014)) * 1000); check('the mycelium\u2019s pace reads 14, not 0.014, and 1.25 reaches the game as 0.00125', r[0] === g0 && r[1] === g0 && r[2] === '1.25' && Math.abs(r[3] - 1.25) < 0.06 && r[4] === 'in the game', r);
  await p.click('.row[data-p="fungus.grow"] .rs'); check('...and the arrow puts it back', await p.inputValue(box('fungus.grow')) === g0); await p.click('[data-sel="ball"]');

  const at = k => txt(`.row[data-p="${k}"] .at`);
  r = [await at('ball.dmg')]; await p.click('[data-sel="puffs"]'); r.push(await at('puffs.hp'), await txt('.head p')); await p.click('[data-sel="thermal_trap"]'); r.push(await txt('.head'));
  check('each growing number says which level it is for; one of before says it isn\'t in the game now, one in play what it evolves into and that its design is missing', r[0] === 'At level 1' && r[1] === 'At level 1' && / · not in the game now$/.test(r[2]) && /Thermal · Trap · evolves into Geyser, Eruptor, Caldera/.test(r[3]) && /Missing/.test(r[3]), r);

  // 4. the real game, beside it
  await p.click('[data-set=bot] [data-v=off]'); await p.click('#go'); await nap(400);
  r = await game('LF => ({ hp: LF.CARDS.mineral_shot.hp[0], hand: LF.cardOn("thermal_trap"), scr: LF.scr, live: LF.G.phase })');
  check('Play: the real game runs on exactly these numbers', r.hp === n + 0.25 && !r.hand && r.scr === 'arena' && r.live === 'play', r);
  await p.click('[data-sel="mineral_shot"]'); await p.click('[data-put="p"]'); await p.click('[data-put="b"]'); await p.click('[data-sel="thermal_trap"]'); await p.click('[data-put="p"]');
  r = await game('LF => LF.things().map(([k, o]) => [o.card || k, o.own, o.hp])'); check('one can be put down for either side; a card switched off can\'t', r.filter(x => x[0] === 'mineral_shot' && x[2] === n + 0.25).map(x => x[1]).sort().join() === 'b,p' && !r.some(x => x[0] === 'thermal_trap'), r);
  await p.fill('#lvFoe', '7'); await p.press('#lvFoe', 'Tab'); await p.click('[data-sel="mineral_wall"]'); await p.click('[data-put="b"]'); r = await game('LF => [LF.G.b.lv.mineral_wall, LF.G.p.lv.mineral_wall, LF.G.b.walls[0].max]'); check('at any level', r[0] === 7 && r[1] === 1 && r[2] === await E(() => LFBalance.at(LFBalance.defaults(), 'mineral_wall', 7).find(s => s.k === 'hp').value), r);
  const lvs = () => game('LF => ({ p: [...new Set(LFALL(LF.G.p.lv))], b: [...new Set(LFALL(LF.G.b.lv))], sb: LF.prog.SB && [LF.prog.SB.mine, LF.prog.SB.cards] })'.replace(/LFALL/g, 'Object.values'));
  await p.fill('#lvMe', '10'); await p.press('#lvMe', 'Tab'); await nap(200); r = await lvs(); check('your cards and theirs each at a level of their own, every one of them exactly there', r.p.join() === '10' && r.b.join() === '7' && r.sb.join() === '10,7', r);
  await p.click('[data-set=mode] [data-v=practice]'); await nap(300); r = await lvs(); check('...in a whole match too', r.p.join() === '10' && r.b.join() === '7' && !r.sb, r); await p.click('[data-set=mode] [data-v=sandbox]'); await p.fill('#lvMe', '1'); await p.press('#lvMe', 'Tab');
  await p.fill('#lvFoe', '1'); await p.press('#lvFoe', 'Tab'); await p.click('[data-set=mode] [data-v=practice]'); await nap(300); r = await game('LF => ({ hp: LF.CARDS.mineral_shot.hp[0], pr: !!LF.prog.SB, clock: LF.G.clock })'); check('...and in a whole match against the bot', r.hp === n + 0.25 && !r.pr && r.clock > 100, r);
  await p.click('[data-set=mode] [data-v=sandbox]');

  // 4b. it follows what is changed while it plays (the owner, 2026-12-18: the Silica Wall's lifetime "says it's off ... but it still has a lifetime bar going under it")
  const barOf = id => game(`LF => { const q = LF.things().find(t => (t[1].card === "${id}" || t[0] === "${id}") && t[1].own === "p"); return q ? { bar: LF.timeK(q[1], q[0]), max: q[1].max } : null; }`);
  await nap(300); await p.click('[data-sel="mineral_wall"]'); await p.click('[data-put="p"]'); await nap(1200);
  const w0 = await barOf('mineral_wall'); await p.click('.row[data-p="mineral_wall.lifeOn"] .sw'); await nap(500);
  const w1 = await barOf('mineral_wall'); await p.fill(box('mineral_wall.hp'), '140'); await nap(500); const w2 = await barOf('mineral_wall');
  check('a lifetime switched off while a wall stands there: its time bar goes at once, without pressing Play; its health follows too', w0.bar > 0 && w0.bar < 1 && w1 && w1.bar === null && w2.max === 140 && /numbers you see/.test(await txt('#playing')), [w0, w1, w2]);
  await p.click('.row[data-p="mineral_wall.lifeOn"] .sw'); await p.click('.row[data-p="mineral_wall.hp"] .rs'); await nap(500);
  r = await barOf('mineral_wall'); check('...and back on, it counts again', r && r.bar > 0 && r.max === w0.max, r);
  r = [];
  for (const id of [...IN.map(c => c.id).filter(k => k !== 'thermal_trap'), 'laser', 'battery', 'frog', 'well', 'fungus', 'puffs', 'crayon', 'springtail', 'duplicator', 'elytra', 'bunny', 'octo', 'disco']) {
    await p.click('#go'); await nap(250); await p.click(`[data-sel="${id}"]`); await p.click('[data-put="p"]'); await nap(250);
    const before = await barOf(id), on = [];
    for (const k of ['pOn', 'lifeOn']) { const s = `.row[data-p="${id}.${k}"] .sw`; if (await p.$(s) && await p.getAttribute(s, 'aria-checked') === 'true') { await p.click(s); on.push(s); } }
    await nap(400); const after = await barOf(id); for (const s of on) await p.click(s);
    r.push([id, before && before.bar, after && after.bar]);
  }
  check('the same for every other construct', r.every(q => q[1] > 0 && q[2] === null), r.filter(q => !(q[1] > 0 && q[2] === null)));

  check('the player\'s own game on this site isn\'t touched', await E(() => localStorage.getItem('labfighters') === '{"mine":"as it was"}' && localStorage.getItem('lf.sandbox') === '"mine"' && !localStorage.getItem('lf.online.id')));

  // 5. saved, but never live by itself
  await p.fill('#tName', 'Test run ' + n); await saved();
  check('every change is saved for testing by itself, and players still have what they had', JSON.stringify(await live()) === JSON.stringify(l0));
  await p.reload(); await p.waitForSelector('body:not(.out)'); check('it is there after a reload', await p.inputValue('#tName') === 'Test run ' + n && /2 changes|3 changes|\d+ change/.test(await txt('#tCount')));
  await p.waitForFunction(() => document.getElementById('wait').hidden, null, { timeout: 90000 });

  // 6. publishing
  await E(() => localStorage.removeItem('lab.played')); await p.reload(); await p.waitForSelector('body:not(.out)'); await p.click('#publish');
  await p.check('#sure'); check('what hasn\'t been played here can\'t be published', await p.isDisabled('#pGo') && /Not played/.test(await txt('#dlg')));
  await p.check('#onPhone'); check('...unless you say you played it on your phone', await p.isEnabled('#pGo')); await p.keyboard.press('Escape');
  await p.waitForFunction(() => document.getElementById('wait').hidden, null, { timeout: 90000 }); await p.click('#go'); await p.waitForFunction(() => (JSON.parse(localStorage.getItem('lab.played') || '[]')).length, null, { timeout: 60000 });
  await p.click('#publish'); check('...nor without saying so: it goes to every player', await p.isDisabled('#pGo') && /Salt Shuriken/.test(await txt('#dlg')) && /Switched off: Magma Vent/.test(await txt('#dlg')));
  await p.check('#sure'); await p.fill('#nt', 'a reason'); await p.click('#pGo'); await p.waitForFunction(() => /no changes/.test(document.getElementById('tCount').textContent));
  const l1 = await live(); check('published: every player gets it', l1.v > l0.v && l1.pack['mineralshot.hp'] === n + 0.25 && l1.pack['thermaltrap.on'] === false && l1.name === 'Test run ' + n, l1);

  // 7. a player's phone
  const phone = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true }); await phone.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  await phone.addInitScript(u => localStorage.setItem('lf.online.url', u), WS);
  const q = await phone.newPage(); q.on('pageerror', e => errors.push('phone: ' + e.message)); await q.goto(SITE + 'index.html?frame=0'); await q.waitForFunction(n => window.LF && LF.CARDS.mineral_shot.hp[0] === n, n + 0.25, { timeout: 30000 });
  check('a phone plays with it once it has heard', await q.evaluate(() => !LF.cardOn('thermal_trap') && LF.BAL.src.startsWith('version ')));
  await phone.route(/\/balance\//, r => r.abort()); await q.reload(); await q.waitForFunction(() => window.LF && LF.G); check('...and goes on with it when the server can\'t be reached', await q.evaluate(() => LF.CARDS.mineral_shot.hp[0]) === n + 0.25);
  await phone.unroute(/\/balance\//);

  // 8. the history
  await p.click('[data-tab=history]'); check('the history says what changed', /a reason/.test(await txt('.c.now')) && /Salt Shuriken, health: .* → /.test(await txt('.c.now')), await txt('.c.now'));
  if (l0.v && had) {
    await p.click(`[data-do=revert][data-v="${l0.v}"]`); await p.click('#dlgYes'); await p.waitForFunction(v => /again|Back/.test(document.body.textContent) && document.getElementById('lWhen').textContent.includes('version ' + v), l1.v + 1);
    const l2 = await live(); check('an older version goes back out', l2.v === l1.v + 1 && JSON.stringify(l2.pack) === JSON.stringify(l0.pack), l2);
    await q.evaluate(() => LFBalanceNet.refresh()); check('...and phones get that', await q.evaluate(() => LF.CARDS.mineral_shot.hp[0]) === (P0('mineral_shot.hp', 50)));
  }
  // a phone trying the testing numbers
  await p.click('[data-tab=edit]'); await p.click('[data-sel="mineral_shot"]'); await p.fill(box('mineral_shot.hp'), String(n + 1.5)); await saved();
  await p.click('#link'); const code = await txt('#code'); await p.click('#dlgYes'); check('a test code is offered for a phone', /^[2-9A-Z]{5}-[2-9A-Z]{5}$/.test(code), code);
  const t = await q.evaluate(async c => { const ok = await LFBalanceNet.trial(c), w = LF.CARDS.mineral_shot.hp[0]; LF.prog.practice(); const a = LF.CARDS.mineral_shot.hp[0]; LFBalanceNet.stop(); LF.prog.practice(); return [ok, w, a, LF.CARDS.mineral_shot.hp[0], await LFBalanceNet.trial('AAAAA-AAAAA')]; }, code);
  check('with it, practice has the testing numbers and nothing else does', t[0] && t[2] === n + 1.5 && t[1] !== t[2] && t[3] !== t[2] && t[4] === false, t);
  await phone.close();

  // 9. presets, files, comparing
  await p.click('[data-tab=presets]'); await p.click('[data-do=keep]'); await p.fill('#nm', 'Mine ' + n); await p.click('#dlgYes'); await p.waitForFunction(n => document.getElementById('page').textContent.includes('Mine ' + n), n);
  await p.click('[data-do=use][data-k=s4]'); await nap(100); check('a starting point is loaded', await p.inputValue('#tName') === 'Reduced Cooldowns'); await p.click('#undo'); check('...and Undo brings back what was there', await p.inputValue('#tName') === 'Test run ' + n); await p.click('[data-do=use][data-k=s4]');
  const [dl] = await Promise.all([p.waitForEvent('download'), p.click('[data-do=export]')]), file = path.join(os.tmpdir(), `lf-balance-${process.pid}.json`); await dl.saveAs(file);
  const out = JSON.parse(fs.readFileSync(file, 'utf8')); check('a file holds the whole configuration', out.balance.match.cdAll === 0.5 && Object.keys(out.balance.cards).length === ids.length);
  out.balance.cards.mineral_shot.hp = 123; out.balance.cards.mineral_shot.dmg = 'lots'; out.balance.cards.ghost = { hp: 1 }; out.balance.name = '<img src=x onerror=window.__x=1>'; fs.writeFileSync(file, JSON.stringify(out));
  await p.setInputFiles('#file', file); await p.waitForSelector('#dlgYes'); check('a file is checked as it comes in, and what is wrong with it said', /mineral_shot\.dmg/.test(await txt('#dlg')) && /ghost/.test(await txt('#dlg'))); await p.click('#dlgYes'); await nap(200);
  check('...and shown beside what players have', /Salt Shuriken/.test(await txt('#page')) && /123/.test(await txt('#page')) && !await E(() => window.__x));
  fs.writeFileSync(file, 'not json'); await p.click('[data-tab=presets]'); await p.setInputFiles('#file', file); await nap(200); check('a file that is something else is refused', /isn.t JSON/.test(await txt('#toasts'))); fs.unlinkSync(file);
  await E(n => [...document.querySelectorAll('.c')].find(c => c.textContent.includes('Mine ' + n)).querySelector('[data-do=forget]').click(), n); await p.click('#dlgYes'); await p.waitForFunction(n => !document.getElementById('page').textContent.includes('Mine ' + n), n); check('a preset is deleted', true);
  await p.click('#discard'); await p.click('#dlgYes'); await nap(100); check('every change can be thrown away at once: back to what players have', /no changes/.test(await txt('#tCount')) && await p.isDisabled('#discard')); await saved();
  // no connection, and two windows
  await ctx.route(/\/balance\/test/, r => r.abort()); await p.click('[data-tab=edit]'); await p.click('[data-sel="mineral_shot"]'); await p.fill(box('mineral_shot.hp'), '77'); await p.waitForFunction(() => /not saved/.test(document.getElementById('tCount').textContent)); check('no answer: it says what you see isn\'t saved', true);
  await ctx.unroute(/\/balance\/test/); await saved(); check('...and saves it as soon as it can', true);
  const p2 = await ctx.newPage(); p2.on('pageerror', e => errors.push('second: ' + e.message)); await p2.goto(LAB); await p2.fill('#key', KEY); await p2.click('#gate button'); await p2.waitForSelector('body:not(.out)'); await p2.click('[data-sel="mineral_shot"]'); check('a second window shows the same', await p2.inputValue(box('mineral_shot.hp')) === '77');
  await p2.fill(box('mineral_shot.hp'), '88'); await p2.waitForFunction(() => / saved$/.test(document.getElementById('tCount').textContent)); await nap(900); await p.fill(box('mineral_shot.dmg'), '61'); await p.waitForFunction(() => /another window/.test(document.getElementById('toasts').textContent));
  check('a change on top of something newer doesn\'t wipe it out: the newest is shown', await p.inputValue(box('mineral_shot.hp')) === '88' && await p.inputValue(box('mineral_shot.dmg')) !== '61'); await p.click('#undo'); check('...and Undo brings yours back', await p.inputValue(box('mineral_shot.dmg')) === '61' && await p.inputValue(box('mineral_shot.hp')) === '77'); await saved(); await p2.close();

  // 10. out
  await p.click('#out'); await nap(200); check('signed out: the door again, the game gone', await p.isVisible('#gate') && !await p.isVisible('#page') && !await E(() => document.getElementById('game').getAttribute('src'))); await p.reload(); await nap(300); check('...and after a reload too', await p.isVisible('#gate'));
  check('the page speaks to no one but the game\'s own server', !outside.length, outside);
  check('no page errors', !errors.length, errors);
} catch (e) { fail++; console.log('FAIL  ' + String(e.stack || e).slice(0, 900)); console.log(errors); }
await browser.close(); web.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
