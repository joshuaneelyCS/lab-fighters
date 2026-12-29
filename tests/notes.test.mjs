// The testers' flag and questions, all the way through (js/core/notes.js, js/ui/notes.js, server/src/notes.js, tools/notes.mjs): nobody but a tester
// has them, a bubble says what the flag is for in the first match only, a tap keeps the moment without stopping play, the card comes back on Home and not before, the answer reaches the server and npm run
// notes, what the server turns away, and that deleting the account deletes them.
//   npm run server:dev, then node tests/notes.test.mjs [ws url] [screenshotDir]   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests)
import { createRequire } from 'module';
import { pathToFileURL, fileURLToPath } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';
import { execFileSync } from 'child_process';
import { needServer } from './need-server.mjs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const here = path.dirname(fileURLToPath(import.meta.url));
const URL_ = pathToFileURL(path.join(here, '..', 'index.html')).href;
const WS = process.argv[2] || 'ws://127.0.0.1:8799/ws';
await needServer(WS);
const SHOTS = process.argv[3] || null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });
const run = Math.random().toString(36).slice(2, 8);

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true });
const allErrors = [];
const sleep = ms => new Promise(r => setTimeout(r, ms));
const shot = async (P, name) => { if (SHOTS) await P.page.screenshot({ path: path.join(SHOTS, name + '.png') }); };
const until = (P, f, ms = 8000, arg) => P.page.waitForFunction(f, arg, { timeout: ms }).then(() => true, () => false);


const root = path.join(here, '..'), BASE = WS.replace(/^ws/, 'http').replace(/\/ws$/, ''), wr = a => execFileSync(path.join(root, 'node_modules/.bin/wrangler'), ['d1', 'execute', 'bad-chemistry', '--local', '--json', '--config', path.join(root, 'server/wrangler.jsonc'), '--command', a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
const sql = c => { const o = wr(c); return JSON.parse(o.slice(o.search(/^\[/m)))[0].results; };
const read = (...a) => execFileSync(process.execPath, [path.join(root, 'tools/notes.mjs'), '--local', ...a], { encoding: 'utf8' });
const post = async (body, m = 'POST') => { const r = await fetch(BASE + '/notes/in', { method: m, headers: { connection: 'close' }, body: m === 'GET' ? undefined : typeof body === 'string' ? body : JSON.stringify(body) }); return Object.assign({ status: r.status }, await r.json()); };
async function phone(name, tester, on = true) {
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
  await context.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort());
  await context.addInitScript(([u, on]) => { localStorage.setItem('lf.online.url', u); let c; Object.defineProperty(window, 'LF_CONFIG', { configurable: true, get: () => c, set(v) { v.notes.on = on; c = v; } }); }, [`${WS}?net=${run}-${name}`, on]);
  const page = await context.newPage(); page.on('pageerror', e => allErrors.push(name + ': ' + e.message));
  await page.goto(URL_); await page.waitForFunction(() => window.LF && LF.G && window.LFProgress && LFProgress.pro);
  await page.evaluate(([n, t]) => { LF.prog.HOST.setName(n); LFProgress.pro.tester = t; LF.prog.HOST.dev.skipTutorial(); }, [name, tester]);
  await page.waitForSelector('#tdone [data-act="go"]'); await page.click('#tdone [data-act="go"]'); await page.waitForFunction(() => !document.getElementById('tdone') && LF.scr === 'home');
  return { page, context, name };
}
async function tap(P, sel) {
  const r = await P.page.evaluate(s => { const e = document.querySelector(s); if (!e) return null; e.scrollIntoView({ block: 'center', behavior: 'instant' }); const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }, sel);
  if (!r) throw new Error(P.name + ': no ' + sel);
  await P.page.touchscreen.tap(r.x, r.y);
}
const arena = async P => { await P.page.evaluate(() => LF.prog.HOST.practice()); await until(P, () => LF.scr === 'arena'); await sleep(400); };
const flagUp = P => P.page.evaluate(() => { const b = document.getElementById('flagB'); return !b.hidden && b.getBoundingClientRect().width > 40; });
const tipUp = P => P.page.evaluate(() => { const b = document.getElementById('flagH'); return !b.hidden && b.getBoundingClientRect().width > 40; }), tipIs = (P, v, ms = 5000) => until(P, v => document.getElementById('flagH').hidden !== v, ms, v);
const card = P => P.page.evaluate(() => { const c = document.querySelector('.nt-sh:not(.out)'); return c && { h: c.querySelector('h2').textContent, a: [...c.querySelectorAll('.nt-a button')].map(b => b.textContent).join(), map: c.querySelectorAll('.nt-map i').length, line: !!c.querySelector('.nt-map polyline'), off: c.querySelector('[data-v="ok"]').disabled }; });
const cardUp = (P, ms = 9000) => until(P, () => !!document.querySelector('.nt-sh:not(.out)'), ms), cardGone = P => until(P, () => !document.querySelector('.nt-sh'));

try {
  const [T, N, O] = await Promise.all([phone('Tess', 4), phone('Nobody', 0), phone('Off', 5, false)]);
  // ---------- whose it is ----------
  for (const P of [T, N, O]) await arena(P);
  check('only a tester has the flag, and only with it switched on', await until(T, () => !document.getElementById('flagB').hidden) && await flagUp(T) && !(await flagUp(N)) && !(await flagUp(O)));
  await N.page.evaluate(() => { LFNotes.stroke([{ x: 1, y: 1 }, { x: 9, y: 9 }], { card: 'wall' }); LFNotes.flag(LFUI.H.moment()); LFNotes.saw('case', {}); });
  check('nothing at all is kept on anybody else\'s phone', await N.page.evaluate(() => localStorage.getItem('lf.notes') === null && !LFNotes.due) && await O.page.evaluate(() => localStorage.getItem('lf.notes') === null));
  // ---------- what the flag is for, said once ----------
  check('no bubble while the match counts down', await T.page.evaluate(() => LF.G.gate > 0) && !(await tipUp(T)));
  for (const P of [T, N, O]) await P.page.evaluate(() => { LF.G.gate = 0; });
  check('the first match with the flag has a bubble over it that says what it is for', await tipIs(T, true) && await T.page.evaluate(() => document.getElementById('flagH').textContent.replace(/\s+/g, ' ')) === 'Something feel off, or great? Tap this.'); await sleep(200);
  check('...on nobody else\'s phone', !(await tipUp(N)) && !(await tipUp(O))); await shot(T, 'n0-bubble');
  const tipFits = () => T.page.evaluate(() => { const r = e => e.getBoundingClientRect(), t = document.getElementById('flagH'), b = r(t), f = r(document.getElementById('flagB')), g = document.createRange(); g.selectNodeContents(t); const w = [...g.getClientRects()].filter(q => q.width > 1), at = document.elementFromPoint((b.left + b.right) / 2, (b.top + b.bottom) / 2);
    return { screen: b.right <= innerWidth && b.top > 0, over: b.bottom < f.top && b.right >= f.right - 1, words: w.length === 3 && w.every(q => q.left >= b.left + 4 && q.right <= b.right - 4), robot: b.left > innerWidth / 2 + 24, through: !!at && at !== t && !t.contains(at) }; });
  const all = o => Object.values(o).every(Boolean); { const a = await tipFits(); check('it stands over the flag, beside your robot, its words inside it, and touches go through it', all(a), a); }
  await T.page.setViewportSize({ width: 320, height: 568 }); await sleep(400); { const a = await tipFits(); check('...and on the smallest phone', all(a), a); } await T.page.setViewportSize({ width: 390, height: 844 }); await sleep(400);
  await N.context.close(); await O.context.close();
  // ---------- a flag ----------
  const clear = await T.page.evaluate(() => { const r = e => document.querySelector(e).getBoundingClientRect(), f = r('#flagB'), hit = (a, b) => a.left < b.right && b.left < a.right && a.top < b.bottom && b.top < a.bottom; return f.right <= innerWidth && f.bottom <= innerHeight && ![...document.querySelectorAll('.hud.you .slot')].some(s => hit(f, s.getBoundingClientRect())); });
  check('the flag stands clear of the slots, on the screen', clear);
  await T.page.evaluate(() => { const G = LF.G; G.gate = 0; LF.cast('p', 'wall', 200, G.b.walls.length ? 600 : 600); LF.cast('b', 'wall', 200, 150); LF.cast('p', 'laser', 120, 620); LFNotes.stroke([{ x: 100, y: 500 }, { x: 150, y: 560 }, { x: 200, y: 500 }], { bad: 'Not a shape' }); });
  const t0 = await T.page.evaluate(() => LF.G.t); await tap(T, '#flagB');
  check('a tap ticks', await T.page.evaluate(() => document.getElementById('flagB').classList.contains('ok'))); await shot(T, 'n1-flag');
  check('...and the bubble has done its work', await tipIs(T, false, 1500));
  await sleep(700); check('...and play goes on, with nothing over it', await T.page.evaluate(t => LF.G.t > t + 0.2 && !document.querySelector('.sh'), t0));
  const F = await T.page.evaluate(() => LFNotes.list[0]);
  check('the moment is kept: the match, both healths, what stood where, what was drawn', F && F.k === 'flag' && F.d.m === 'practice' && F.d.hp.length === 2 && F.d.b.filter(b => b[0] === 'wall').map(b => b[1]).sort().join() === 'b,p' && F.d.b.some(b => b[0] === 'laser') && F.d.drew[0].r === 'Not a shape' && F.d.drew[0].s.length === 6, F);
  check('it is small', JSON.stringify(F.d).length < 3000, JSON.stringify(F.d).length);
  for (let i = 0; i < 4; i++) { await until(T, () => !document.getElementById('flagB').classList.contains('ok'), 3000); await T.page.evaluate(() => document.getElementById('flagB').click()); await sleep(100); }
  check('three in one match, no more', await T.page.evaluate(() => LFNotes.list.length) === 3);
  // ---------- afterwards ----------
  await sleep(1500); check('no card while the match is on', !(await card(T)));
  await T.page.evaluate(() => { LFNotes.saw('case', { tier: 'small' }); LF.goHome(); });
  check('back on Home the card comes up', await cardUp(T)); await sleep(400);
  const c1 = await card(T); check('it shows the moment and four answers, and waits for one', /^You flagged/.test(c1.h) && /1\/3$/.test(c1.h) && c1.a === 'Confusing,Unfair,Broken,Loved it' && c1.map >= 3 && c1.line && c1.off, c1);
  const fit = () => T.page.evaluate(() => { const S = document.querySelector('.nt-sh:not(.out)'), r = S.querySelector('.card').getBoundingClientRect(), x = S.querySelector('.x').getBoundingClientRect(), g = document.createRange(); g.selectNodeContents(S.querySelector('h2')); return r.top >= 0 && r.bottom <= innerHeight && [...S.querySelectorAll('.nt-a button')].every(b => b.scrollWidth <= b.clientWidth + 1) && [...g.getClientRects()].every(t => t.right <= x.left || t.top >= x.bottom); });
  check('it fits the screen, its words clear of the X', await fit()); await T.page.setViewportSize({ width: 320, height: 568 }); await sleep(300); check('...and the smallest phone\'s', await fit()); await T.page.setViewportSize({ width: 390, height: 844 }); await sleep(300);
  await tap(T, '.nt-a [data-a="confusing"]'); await T.page.fill('.nt-w', 'My drawing <b>vanished</b>'); await shot(T, 'n2-typing'); await T.page.evaluate(() => document.querySelector('.nt-w').blur()); await sleep(150); await shot(T, 'n2-card');
  await tap(T, '.nt-sh [data-v="ok"]'); await until(T, () => /2\/3/.test((document.querySelector('.nt-sh:not(.out) h2') || {}).textContent)); await sleep(300);
  await tap(T, '.nt-a [data-a="loved"]'); await tap(T, '.nt-sh [data-v="ok"]'); await until(T, () => /3\/3/.test((document.querySelector('.nt-sh:not(.out) h2') || {}).textContent)); await sleep(300);
  await tap(T, '.nt-sh .x'); await cardGone(T); await sleep(2500);
  check('closed is closed, and no question comes on top of flags', !(await card(T)) && await T.page.evaluate(() => !LFNotes.open().length));
  check('all of it reached the server, and the phone keeps nothing it doesn\'t need', await until(T, () => LFNotes.list.length === 0, 30000));
  const rows = sql('SELECT tester, kind, a, w FROM notes WHERE tester = 4 ORDER BY t'); check('as it was said', rows.slice(-3).map(r => r.a + ':' + r.w).join('|') === 'confusing:My drawing <b>vanished</b>|loved:|:' && rows.every(r => r.kind === 'flag'), rows);
  // ---------- the game opened again: a question ----------
  await T.page.reload(); await T.page.waitForFunction(() => window.LF && LF.G && LF.scr === 'home' && window.LFNotes); await sleep(1500);
  await T.page.evaluate(() => LFNotes.saw('case', { tier: 'small' })); check('a case opened: one question about it', await cardUp(T)); await sleep(300);
  const c2 = await card(T); check('with its own answers', c2.h === 'Did that case feel worth it?' && c2.a === 'Yes,It was okay,No' && !c2.map, c2); check('the question too', await fit()); await shot(T, 'n3-question');
  await tap(T, '.nt-a [data-a="okay"]'); await tap(T, '.nt-sh [data-v="ok"]'); await cardGone(T);
  await T.page.evaluate(() => { LFNotes.saw('upgrade', { k: 'wall' }); LFNotes.saw('case', {}); }); await sleep(2500);
  check('one question each time the game is opened, and none twice', !(await card(T)) && await T.page.evaluate(() => LFNotes.list.length < 2 && Object.keys(JSON.parse(localStorage.getItem('lf.notes')).asked).join() === 'case'));
  await until(T, () => LFNotes.list.length === 0, 30000);
  // ---------- the crash record ----------
  check('nothing of the phone\'s crashes is sent unasked', sql("SELECT COUNT(*) AS n FROM notes WHERE q = 'crash' AND tester = 4")[0].n === 0);
  await T.page.evaluate(() => { LFBox.list().unshift({ id: 'x', t0: Date.now() - 90000, t: Date.now() - 30000, how: 'killed', front: true, at: 'pgHome', n: 2, web: 'test', gone: 1, lost: 'hmBot', err: 1, said: ['Oops <b>'] }); LFUI.settings.open(); });
  await sleep(500); await shot(T, 'n4-settings'); await tap(T, '.stsh [data-act="crash"]');
  check('Send crash record, in Settings', await T.page.evaluate(() => document.querySelector('.stsh [data-act="crash"]').textContent) === 'Thank you' && await until(T, () => LFNotes.list.length === 0, 30000));
  // ---------- npm run notes ----------
  { const o = read('--tester', '4'); check('...and it tells the crash record', /CRASH RECORD/.test(o) && /the phone ended the page at pgHome, after 60 s and 2 matches; graphics lost 1x, last hmBot; Oops <b>/.test(o), o.slice(0, 600)); }
  const out = read('--tester', '4'); check('npm run notes tells it', /Tester 004 \(Tess\)/.test(out) && /FLAG {2}confusing: "My drawing <b>vanished<\/b>"/.test(out) && /drew [\d.]+ s before: Not a shape/.test(out) && /practice/.test(out) && /not explained/.test(out) && /worth it\? {2}okay/.test(out), out.slice(0, 700));
  const pg = path.join(SHOTS || os.tmpdir(), `notes-${run}.html`); read('--tester', '4', '--page', pg); const html = fs.readFileSync(pg, 'utf8');
  check('and as a page, with their words as words', html.includes('&#60;b&#62;vanished') && !html.includes('<b>vanished') && html.includes('<polyline')); if (!SHOTS) fs.unlinkSync(pg);
  // ---------- the bubble, for someone who never taps the flag ----------
  { const U = await phone('Una', 6), into = async () => { await arena(U); await U.page.evaluate(() => { LF.G.gate = 0; }); }, home = () => U.page.evaluate(() => LF.goHome());
    await into(); const a = await tipIs(U, true); await home(); await tipIs(U, false); await into(); const b = await tipIs(U, true);
    check('a match left at once doesn\'t count: the next one says it again', a && b, [a, b]);
    await sleep(5400); check('it stays while the match does', await tipUp(U)); await home(); await tipIs(U, false); await into(); await sleep(1200);
    check('...and after one match with it, never again', await flagUp(U) && !(await tipUp(U))); await home(); await sleep(300);
    await U.page.reload(); await U.page.waitForFunction(() => window.LF && LF.G && LF.scr === 'home' && window.LFNotes); await into(); await sleep(1200);
    check('nor once the game is opened again', await flagUp(U) && !(await tipUp(U))); await U.context.close(); }
  // ---------- what the server turns away ----------
  const key = await T.page.evaluate(() => JSON.parse(localStorage.getItem('lf.account')).key), id = 'n' + 'a'.repeat(14) + run.padEnd(6, '0'), note = { id, k: 'flag', q: '', t: Date.now(), a: 'unfair', w: 'x\u0000\u202ey', d: { m: 'bot' } };
  const acc = await (await fetch(BASE + '/account/new', { method: 'POST', body: '{}' })).json();
  const st = [await post({ key: acc.key, notes: [note] }), await post({ key: key.slice(0, -3) + 'aaa', notes: [note] }), await post('{'), await post({ key, notes: [{ ...note, id: "x' OR 1" }] }), await post({ key, notes: [{ ...note, d: { x: 'y'.repeat(9000) } }] }), await post(null, 'GET')].map(r => r.status);
  check('not from an account without the badge, a wrong key, nonsense, a huge moment, or anyone trying to read', st.join() === '403,401,400,400,400,405', st);
  await post({ key, notes: [note] }); await post({ key, notes: [{ ...note, a: '', w: 'later' }] });
  check('sent again it is one note, with the newest words', JSON.stringify(sql(`SELECT a, w FROM notes WHERE id = '${id}'`)) === '[{"a":"unfair","w":"later"}]');
  await fetch(BASE + '/account/delete', { method: 'POST', body: JSON.stringify({ key }) });
  check('deleting the account deletes them', sql(`SELECT COUNT(*) AS n FROM notes WHERE account = '${key.slice(0, 16)}'`)[0].n === 0);
  check('no errors', !allErrors.length, allErrors.slice(0, 5));
} catch (err) { fail++; console.log('FAIL ', err && err.stack || err); }
await browser.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
