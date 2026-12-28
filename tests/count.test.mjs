// Who comes back (server/src/count.js, js/net/count.js, tools/numbers.mjs), against the real local server: what the server takes and
// turns away, that a message twice counts once, who is new and who isn't, that deleting an account deletes its numbers, and the game
// itself in a headless browser: silent while LF_CONFIG.count.on is off, and otherwise a day, training and matches told once.
// Needs npm run server:dev. Usage: node tests/count.test.mjs [ws url]
import {createRequire} from 'module';
import {execFileSync} from 'child_process';
import {pathToFileURL, fileURLToPath} from 'url';
import path from 'path';
import os from 'os';
import {needServer} from './need-server.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'), WS = process.argv[2] || 'ws://127.0.0.1:8799/ws', BASE = WS.replace(/^ws/, 'http').replace(/\/ws$/, '');
await needServer(WS);
let pass = 0, fail = 0;
const ok = (c, m, d = '') => { c ? pass++ : fail++; console.log(`${c ? 'PASS' : 'FAIL'}  ${m}${!c && d !== '' ? '  — ' + JSON.stringify(d).slice(0, 400) : ''}`); };
// (a connection of its own each time: sql() stops this process meanwhile, and a kept one may be gone after that: once more, then)
const post = async (p, body) => { const go = () => fetch(BASE + p, {method: 'POST', headers: {connection: 'close'}, body: typeof body === 'string' ? body : JSON.stringify(body)}), r = await go().catch(go); return Object.assign({status: r.status}, await r.json()); };
const sql = c => { const o = execFileSync(path.join(root, 'node_modules/.bin/wrangler'), ['d1', 'execute', 'bad-chemistry', '--local', '--json', '--config', path.join(root, 'server/wrangler.jsonc'), '--command', c], {encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore']}); return JSON.parse(o.slice(o.search(/^\[/m)))[0].results; };
const numbers = (...a) => execFileSync(process.execPath, [path.join(root, 'tools/numbers.mjs'), '--local', ...a], {encoding: 'utf8'});
const id = () => Array.from({length: 24}, () => 'abcdefghijklmnopqrstuvwxyz234567'[Math.random() * 32 | 0]).join('');
const T = Math.floor(Date.now() / 86400000), phone = i => sql(`SELECT * FROM count_phones WHERE id = '${i}'`)[0], days = i => sql(`SELECT day, people, bots FROM count_days WHERE id = '${i}' ORDER BY day`);
sql('DELETE FROM count_phones'); sql('DELETE FROM count_days');   // (the database on this machine only)

// 1. the server
const a = id(), msg = {id: a, first: T - 9, app: 'ios', old: false, trained: T - 9, days: [[T - 9, 1, 2], [T - 8, 0, 3]]};
ok((await post('/count/in', msg)).ok, 'a phone says it was opened');
await post('/count/in', msg); await post('/count/in', {...msg, days: [[T - 9, 0, 1]]});
ok(JSON.stringify(days(a)) === JSON.stringify([{day: T - 9, people: 1, bots: 2}, {day: T - 8, people: 0, bots: 3}]), 'twice, or an older message late, changes nothing', days(a));
ok(phone(a).first === T - 9 && phone(a).old === 0 && phone(a).app === 'ios' && phone(a).account === null, 'it is a new player', phone(a));
for (const [body, why] of [['{', 'no JSON'], [{...msg, id: "x' OR 1=1"}, 'a made-up id'], [{...msg, days: []}, 'no days'], [{...msg, days: [[T + 5, 0, 0]]}, 'a day to come'], [{...msg, days: [[T - 200, 0, 0]]}, 'a day long gone'], ['x'.repeat(3000), 'too long']]) ok((await post('/count/in', body)).ok === false, 'turned away: ' + why);
ok((await fetch(BASE + '/count/in')).status === 405, 'nothing can be read from outside');

// 2. accounts: linked with the key only, and gone together
const acc = await post('/account/new', {}), b = id();
ok((await post('/count/in', {id: b, first: T, app: 'ios', days: [[T, 0, 0]], key: acc.key.slice(0, -3) + 'aaa'})).linked === undefined && phone(b).account === null, 'a wrong key links nothing');
ok((await post('/count/in', {id: b, first: T, app: 'ios', days: [[T, 0, 0]], key: acc.key})).linked && phone(b).account === acc.id && phone(b).old === 0, 'a new player with a new account', phone(b));
sql(`UPDATE accounts SET created = ${(T - 30) * 86400000} WHERE id = '${acc.id}'`);
const c = id(); await post('/count/in', {id: c, first: T, app: 'ios', days: [[T, 0, 0]], key: acc.key});
ok(phone(c).old === 1, 'an older account on a new phone is not a new player');
ok((await post('/account/delete', {key: acc.key})).ok && !phone(b) && !phone(c) && !days(b).length && !days(c).length && phone(a), 'deleting the account deletes its numbers, and nobody else\'s');

// 3. the report: ten strangers nine days ago, four back the next day, two a week later, and a friend apart from them
sql('DELETE FROM count_phones'); sql('DELETE FROM count_days');
const ten = Array.from({length: 10}, id);
for (const [i, p] of ten.entries()) await post('/count/in', {id: p, first: T - 9, app: 'web', trained: i < 8 ? T - 9 : null, days: [[T - 9, 0, 1]].concat(i < 4 ? [[T - 8, 1, 1]] : [], i < 2 ? [[T - 2, 3, 0]] : [])});
const pal = id(); await post('/count/in', {id: pal, first: T, app: 'ios', days: [[T, 0, 0]]});
ok(/1 of 1 marked as a friend/.test(numbers('--friend', pal)), 'a friend is marked');
const out = numbers();
ok(/New strangers: 10\n/.test(out) && /training +8 of 10 \(80%\)/.test(out) && /Day 1 +4 of 10 \(40%\)/.test(out) && /Day 7 +2 of 10 \(20%\)/.test(out) && /New friends: 1\n/.test(out) && /people: 6 of 6 \(100%\)/.test(out), 'the report has it right', out);
ok(numbers('--players').includes(pal), 'and lists the players');

// 4. the game
const require = createRequire(import.meta.url), {chromium} = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const browser = await chromium.launch({executablePath: EXE, headless: true}), errors = [], URL_ = pathToFileURL(path.join(root, 'index.html')).href;
async function game(on) {
  const context = await browser.newContext({viewport: {width: 390, height: 844}, isMobile: true, hasTouch: true, reducedMotion: 'reduce'}), said = [];
  await context.addInitScript(([u, on]) => {
    localStorage.setItem('lf.online.url', u);
    let cfg; Object.defineProperty(window, 'LF_CONFIG', {configurable: true, get: () => cfg, set(v) { if (on) v.count = {on: true}; else v.count = {on: false}; cfg = v; }});
  }, [WS, on]);
  const page = await context.newPage();
  page.on('request', r => { if (r.url().includes('/count/in')) said.push(r.postDataJSON()); });
  page.on('pageerror', e => errors.push(e.message));
  await page.goto(URL_); await page.waitForFunction(() => window.LF && LF.G && window.LFProgress && LFProgress.pro && LF.prog, null, {timeout: 60000});
  return {page, context, said};
}
const quiet = await game(false); await quiet.page.waitForTimeout(6000);
ok(!quiet.said.length && await quiet.page.evaluate(() => localStorage.getItem('lf.count')) === null, 'switched off, the game says and keeps nothing', quiet.said); await quiet.context.close();

const g = await game(true), P = g.page, st = () => P.evaluate(() => JSON.parse(localStorage.getItem('lf.count')));
const told = f => P.waitForFunction(f, null, {timeout: 60000}).then(() => true, () => false);
ok(await told(() => (JSON.parse(localStorage.getItem('lf.count') || '{}').said || '') !== ''), 'opened for the first time: it says so');
const me = (await st()).id, r1 = phone(me);
ok(r1 && r1.old === 0 && r1.trained === null && r1.account === null && days(me).length === 1, 'a new player, no specialization chosen yet', r1);
await P.evaluate(() => { LF.prog.HOST.setName('Counted'); LFUI.H.spec.pick('kinetic'); });
ok(await told(() => !!JSON.parse(localStorage.getItem('lf.count')).account), 'one chosen (what "trained" means now), and linked to the account made then', await st());
ok(phone(me).trained !== null && !!phone(me).account && phone(me).old === 0, 'the server has both', phone(me));
await P.evaluate(() => { for (const ai of [true, true, false]) { const o = LFMatchmaking.makeOpponent(LFProgress.findRequest()); o.ai = ai; const i = LFProgress.startMatch(o); LFProgress.endMatch(i, 'win'); LFProgress.endMatch(i, 'win'); } });
ok(await told(() => /\[\d+,1,2\]/.test(JSON.parse(localStorage.getItem('lf.count')).said)), 'two matches against bots and one against a person', await st());
ok(days(me)[0].people === 1 && days(me)[0].bots === 2, 'settled twice, counted once', days(me));
ok(g.said.every(m => Object.keys(m).every(k => ['id', 'first', 'app', 'old', 'trained', 'days', 'key'].includes(k))), 'and it says nothing else');
await P.reload(); await P.waitForTimeout(5000);
ok((await st()).id === me && sql('SELECT COUNT(*) AS n FROM count_phones')[0].n === 12, 'opened again: the same player');
await P.evaluate(() => LFAccount.remove()).catch(() => {}); await P.waitForTimeout(9000);
ok(!phone(me), 'deleting the account in the game deletes its numbers');
const s2 = await st(); ok(!s2 || s2.old && s2.id !== me, 'and the phone is nobody new after that', s2);
ok(!errors.length, 'no errors on the page', errors);
await browser.close();
console.log(`${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
