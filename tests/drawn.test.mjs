// Headless checks for the owner's own drawings (js/core/drawn.js, tools/strokes/mine.mjs): "your last few dozen drawings on your phone, never sent anywhere" (agreed 2026-12-20).
//   1. on the phone with the Developer suit, a real finger's drawings are kept as they were drawn, and read the same when they are read again; only the last 60; not a tap
//   2. none of it reaches the server: not in the account's save, not in anything else the page sends; and it goes when the phone is made new
//   3. on everyone else's phone nothing is kept  4. the Mac's tool finds them in a copy of the phone's storage, and nothing else
// Usage: node tests/drawn.test.mjs
import { createRequire } from 'module';
import { pathToFileURL } from 'url';
import { execFileSync } from 'child_process';
import fs from 'fs'; import os from 'os'; import path from 'path'; import vm from 'vm';
import { CARDS } from './scribbles.mjs';
import { levelOne } from './level-one.mjs';
import { fromStore, replay, merge } from '../tools/strokes/mine.mjs';
const ROOT = new URL('..', import.meta.url).pathname; for (const f of ['strokes-net', 'strokes']) vm.runInThisContext(fs.readFileSync(path.join(ROOT, 'js/core', f + '.js'), 'utf8'));
let pass = 0, fail = 0; const check = (name, ok, d = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${d !== '' ? '  — ' + (typeof d === 'string' ? d : JSON.stringify(d)) : ''}`); };
const { chromium } = createRequire(import.meta.url)(process.env.PLAYWRIGHT_CORE || '/Users/joshuaneely/Desktop/umigo-2.0/node_modules/playwright-core');
const EXE = path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell'), sleep = ms => new Promise(r => setTimeout(r, ms));
const browser = await chromium.launch({ executablePath: process.env.CHROME_SHELL || EXE, headless: true }), all = v => Object.fromEntries(CARDS.map(k => [k, v]));
const ring = (cx, cy, r, a0 = -170, turn = 350) => Array.from({ length: 26 }, (_, i) => { const a = (a0 + turn * i / 25) * Math.PI / 180; return { x: cx + r * Math.cos(a), y: cy + r * Math.sin(a) }; }), seg = (a, b) => Array.from({ length: 12 }, (_, i) => ({ x: a[0] + (b[0] - a[0]) * i / 11, y: a[1] + (b[1] - a[1]) * i / 11 }));

const cup = Array.from({ length: 26 }, (_, i) => { const a = Math.PI * (1 - i / 25); return { x: 212 + 34 * Math.cos(a), y: 560 + 48 * Math.sin(a) }; });
async function phone(owner) {        // a phone, the owner's or anybody's, with a stand-in for the server that writes down everything it is sent
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true }), sent = [], errors = []; await ctx.addInitScript(levelOne);
  await ctx.route(/fonts\.(googleapis|gstatic)\.com|unpkg\.com/, r => r.abort()); let rev = 0;
  await ctx.routeWebSocket(/lf\.test/, ws => ws.onMessage(m => sent.push('ws ' + m)));
  await ctx.route(/lf\.test/, r => { const what = r.request().url().split('/').pop(); sent.push(what + ' ' + r.request().url() + ' ' + (r.request().postData() || '')); r.fulfill({ status: 200, headers: { 'access-control-allow-origin': '*' }, contentType: 'application/json', body: JSON.stringify({ ok: true, key: 'k'.repeat(32), id: 'test', rev: what === 'save' ? ++rev : rev, top: [] }) }); });
  const page = await ctx.newPage(); page.setDefaultTimeout(90000); page.on('pageerror', e => errors.push(e.message));
  await page.addInitScript(([s, owner]) => { if (sessionStorage.getItem('seeded')) return; sessionStorage.setItem('seeded', '1'); localStorage.setItem('lf.online.url', 'ws://lf.test/ws'); localStorage.setItem('labfighters', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: 'Test', ob: s, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 5000, claimed: { lab1: 1 }, stats: { matches: 4 }, skins: owner ? ['dev'] : [] } })); }, [{ v: 9, clr: 1, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: {}, copies: all(0), lvl: all(1), own: all(1), bp: all(1) }, owner]);
  await page.goto(pathToFileURL(path.join(ROOT, 'index.html')).href); await page.waitForFunction(() => window.LF && window.LF.G);
  await page.evaluate(() => document.querySelector('.nv[data-go="social"]').click()); await sleep(500); await page.evaluate(() => document.querySelector('#socS [data-act="practice"]').click()); await sleep(600);
  const cdp = await ctx.newCDPSession(page), send = (type, p) => cdp.send('Input.dispatchTouchEvent', { type, touchPoints: p ? [{ x: p.x, y: p.y, id: 1, radiusX: 4, radiusY: 4, force: 1 }] : [] });
  const fresh = () => page.evaluate(() => { LF.reset(3); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; });
  const finger = async (strokes, gap = 0) => { const S = await page.evaluate(S => S.map(s => s.map(q => LF.toScreen(q.x, q.y - 600 + LF.H * 0.74))), strokes); for (const [i, s] of S.entries()) { if (i) await page.evaluate(g => LF.step(g), gap); await send('touchStart', s[0]); for (const q of s.slice(1)) await send('touchMove', q); await send('touchEnd'); } };
  return { ctx, page, sent, errors, fresh, finger, stored: () => page.evaluate(() => localStorage.getItem('lf.drawn')), list: () => page.evaluate(() => LFDrawn.list) };
}

// ---------- 1. the owner's phone ----------
const P = await phone(true);
await P.fresh(); await P.finger([seg([160, 560], [235, 640]), seg([238, 556], [158, 644])], 1.5); await P.fresh(); await P.finger([cup]); await P.fresh(); await P.finger([seg([160, 560], [235, 560]).concat(seg([235, 560], [165, 640]), seg([165, 640], [240, 640]))]);
await P.finger([[{ x: 200, y: 600 }, { x: 200, y: 600 }]]);
const L = await P.list(); check('an X in two strokes, a U and a Z by a real finger: four strokes kept, with what each was read as; a tap isn\'t one', L.map(e => e.r + (e.two ? '+' : '')).join() === 'half,cross+,cup,two', L.map(e => e.r));
check('...each with what could be drawn then', L.every(e => e.can && e.can.length === 8 && e.s.length >= 20));
const at = await P.page.evaluate(() => ({ H: LF.H })), o = L[2].s, mx = (Math.min(...o.filter((_, i) => i % 2 === 0)) + Math.max(...o.filter((_, i) => i % 2 === 0))) / 4; check('...and as it was drawn: the U is where the finger went', Math.abs(mx - 212) < 2, { mx, H: at.H });
check('nothing is written while the hand is busy, then all of it a moment later', (await P.stored()) === null && (await sleep(3600), JSON.parse(await P.stored()).length === 4));
const R = replay(L); check('read again on the Mac, they come out the same: the X (its two strokes as one), the U, the 2', R.map(d => d.now || 'nothing').join() === 'cross,cup,two' && R[0].strokes.length === 2, R.map(d => [d.then, d.now, +d.p.toFixed(2)]));
// more than it keeps, put in as the game does when a finger lifts
const many = await P.page.evaluate(ring => { for (let i = 0; i < 70; i++) { LF.reset(3); LF.manual(true); LF.bot(false); LF.G.wait = 0; LF.G.phase = 'play'; const long = []; for (let j = 0; j < 40; j++) long.push(...ring.map(q => ({ x: q.x + i * 0.5, y: q.y - 600 + LF.H * 0.74 }))); LF.release(i === 69 ? long : ring.map(q => ({ x: q.x + i, y: q.y - 600 + LF.H * 0.74 }))); } const l = LFDrawn.list; return { n: l.length, most: LFDrawn.MOST, last: l[l.length - 1].s.length, kb: JSON.stringify(l).length / 1024 }; }, ring(150, 572, 31));
check('only the last 60 strokes are kept, and a very long scribble is thinned', many.n === 60 && many.most === 60 && many.last === 240 && many.kb < 120, many);

// ---------- 2. it stays there ----------
await P.page.evaluate(() => { LF.home && LF.home(); }); await sleep(3600);
const bit = JSON.parse(await P.stored()).at(-2).s.slice(0, 8).join(), n0 = P.sent.length;
await P.page.evaluate(() => { LFSave.pro.coins += 7; LFSave.save && LFSave.save(); return LFAccount.sync({ look: true }); }); await sleep(800);
const saves = P.sent.filter(s => s.startsWith('save ')); check('the account is saved on the server...', saves.length > 0 && saves.some(s => s.includes('"coins":5007')), { sent: P.sent.length, saves: saves.length, n0 });
check('...without a single drawing in it, or in anything else the page sent', P.sent.length > 0 && !P.sent.some(s => s.includes('lf.drawn') || s.includes(bit) || /"drawn"|"strokes"/.test(s)), P.sent.map(s => s.slice(0, 12)));
check('...and the save itself doesn\'t hold them', await P.page.evaluate(bit => !localStorage.getItem('labfighters').includes(bit) && !JSON.stringify(LFSave.doc()).includes(bit), bit));
await Promise.all([P.page.waitForNavigation(), P.page.evaluate(() => { LFAccount.remove(); })]); await P.page.waitForFunction(() => window.LFDrawn); check('the account deleted, the phone as new: they are gone', (await P.stored()) === null && (await P.list()).length === 0);
check('no page errors', P.errors.length === 0, P.errors.join(' | ')); await P.ctx.close();

// ---------- 3. everyone else's ----------
const F = await phone(false); await F.fresh(); await F.finger([cup]); const bombs = await F.page.evaluate(() => LF.G.shots.length); await sleep(3600);
check('on a phone without the Developer suit the bomb comes, and nothing is kept', bombs === 1 && (await F.stored()) === null && (await F.list()).length === 0, { bombs }); check('no page errors there either', F.errors.length === 0, F.errors.join(' | ')); await F.ctx.close(); await browser.close();

// ---------- 4. the Mac's tool ----------
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lf-drawn-test-')), db = path.join(dir, 'store.sqlite3'), hex = s => Buffer.from(s, 'utf16le').toString('hex');
try {
  execFileSync('sqlite3', [db, `create table ItemTable (key text unique, value blob not null); insert into ItemTable values ('lf.account', x'${hex('{"key":"secret"}')}'), ('lf.drawn', x'${hex(JSON.stringify(L))}');`]);
  const got = fromStore(db); check('the drawings out of a copy of the phone\'s storage, and only those', JSON.stringify(got) === JSON.stringify(L));
  execFileSync('sqlite3', [db, "delete from ItemTable where key='lf.drawn'"]); check('...none there: an empty list', fromStore(db).length === 0);
  check('the same ones copied twice are kept once', merge(got, got).length === got.length && merge(got.slice(0, 2), got).length === got.length);
} finally { fs.rmSync(dir, { recursive: true, force: true }); }
const e = (t, pts, r) => ({ t, s: pts.flatMap(q => [Math.round(q.x * 2), Math.round(q.y * 2)]), r }), vee = (h, w) => seg([170, 540], [195, 610]).concat(seg([195, 610], [195 + w, 610 - h])), doubt = Array.from({ length: 400 }, (_, i) => vee(40 + 4 * (i % 20), 12 + 3 * Math.floor(i / 20))).find(q => { const g = LFStrokes.read([q]); return g.card === 'tick' && LFStrokes.odds([q]).cup >= 0.06; }) || [], T = replay([e(1000, doubt, 'tick'), e(3000, cup, 'cup'), e(20000, cup, 'cup'), e(22000, seg([150, 560], [240, 558]), 'dash'), e(40000, seg([200, 500], [200, 600]), 'half'), e(42000, cup, 'cup')]);
check('a drawing that came to nothing, or was nearly the one right after it, is marked as tried again; two different constructs in a row are not', doubt.length > 0 && T.map(d => +d.again).join('') === '100010', T.map(d => [d.then, d.again]));
console.log(`\n${pass} passed, ${fail} failed`); process.exit(fail ? 1 : 0);
