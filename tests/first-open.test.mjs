// Headless checks for the first opening after an install (index.html: LFIntro, LOAD, getReady, artWake; js/net/account.js; js/app/native.js).
// The owner deleted the app, installed it again and looked at black for ten seconds, with no clip, then found tabs with their pictures
// missing (2026-12-20). So: the clip's picture comes before any of the heavy work; the bar fills behind it; the loading screen goes only
// when the robot, the arena, its room and every tab's page are there; the arena has drawn its first picture by then and sleeps, so the
// Sandbox opens without building a shader; a tab's page comes in with every picture decoded. And an account's game coming back together
// with a newer version of the game starts the page again once, not twice, under the same loading screen.
// Chrome's headless shell, no windows. Usage: node tests/first-open.test.mjs
//   PLAYWRIGHT_CORE: path to a playwright-core package; CHROME_SHELL: path to chrome-headless-shell.
import { createRequire } from 'module';
import { fileURLToPath } from 'url';
import http from 'http';
import path from 'path';
import os from 'os';
import fs from 'fs';

const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const EXE = process.env.CHROME_SHELL || path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', mp4: 'video/mp4', mp3: 'audio/mpeg', webp: 'image/webp' };
// the files; ?app: as the app has the page, with js/app/native.js in it; and the account server's one answer (its game: theirs)
let theirs = null, asked = 0;
const server = http.createServer((q, r) => {
  const u = new URL(q.url, 'http://x');
  if (u.pathname === '/account/load') { asked++; r.writeHead(200, { 'Content-Type': 'application/json' }); return r.end(JSON.stringify({ ok: true, id: 'a1', apple: false, rev: 3, sum: 'x', t: Date.now(), doc: theirs })); }
  if (u.pathname.startsWith('/account/')) { r.writeHead(200, { 'Content-Type': 'application/json' }); return r.end(JSON.stringify({ ok: true, rev: 4, top: [] })); }
  const f = path.join(ROOT, decodeURIComponent(u.pathname));
  if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) { r.writeHead(404); return r.end(); }
  let all = fs.readFileSync(f);
  if (u.searchParams.has('app')) all = Buffer.from(all.toString('utf8').replace(/<script src="js\/config\.js/, m => '<script src="js/app/native.js"></script>\n' + m));
  const m = /bytes=(\d+)-(\d*)/.exec(q.headers.range || ''), h = { 'Content-Type': TYPES[f.split('.').pop()] || 'application/octet-stream', 'Accept-Ranges': 'bytes' };
  if (!m) { r.writeHead(200, { ...h, 'Content-Length': all.length }); return r.end(all); }
  const a = +m[1], b = m[2] ? +m[2] : all.length - 1;
  r.writeHead(206, { ...h, 'Content-Range': `bytes ${a}-${b}/${all.length}`, 'Content-Length': b - a + 1 }); r.end(all.subarray(a, b + 1));
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const PORT = server.address().port, BASE = `http://127.0.0.1:${PORT}/index.html`;

let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail === '' ? '' : '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail))}`); };
const browser = await chromium.launch({ executablePath: EXE, headless: true, args: ['--autoplay-policy=no-user-gesture-required'] });
const SAVE = { rec: { w: 13, l: 4 }, muted: true, name: 'Tester', ob: { v: 9, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false }, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 3, rp: 900, coins: 5000, stats: { matches: 17, wins: 13 } } };
async function open(query, init, arg) {
  const context = await browser.newContext({ viewport: { width: 402, height: 874 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
  await context.route(/fonts\.g/, r => r.abort());
  await context.addInitScript(() => {    // what the page builds on the graphics chip, and when
    window.GLS = []; window.PROGS = 0;
    const get = HTMLCanvasElement.prototype.getContext; HTMLCanvasElement.prototype.getContext = function (k, ...a) { const x = get.call(this, k, ...a); if (/webgl/.test(k) && x) GLS.push(Math.round(performance.now())); return x; };
    const link = WebGL2RenderingContext.prototype.linkProgram; WebGL2RenderingContext.prototype.linkProgram = function (p) { PROGS++; return link.call(this, p); };
  });
  await context.addInitScript(init, arg);
  const page = await context.newPage(), errors = [];
  page.on('pageerror', e => errors.push((e.stack || e.message).slice(0, 300)));
  await page.goto(BASE + query, { waitUntil: 'commit' });
  return { page, errors, context };
}
const gone = page => page.waitForFunction(() => window.LF && window.LFUI && !document.getElementById('boot'), null, { timeout: 90000 }).then(() => true, () => false);

// ---------- 1. the clip first, then everything ready behind one loading screen ----------
{
  const { page, errors, context } = await open('?boot&intro&a3', save => { localStorage.setItem('lf.online.url', 'off'); if (!localStorage.getItem('badchem-alpha2')) localStorage.setItem('badchem-alpha2', JSON.stringify(save)); }, SAVE);
  await page.waitForFunction(() => window.LFIntro && !LFIntro.on, null, { timeout: 60000 });
  const bar = await page.evaluate(() => LOAD.shown);
  check('the bar has been filling behind the clip', bar > 0.1 && bar < 1, bar);
  check('the loading screen goes', await gone(page));
  const L = await page.evaluate(() => ({ intro: JSON.parse(localStorage.getItem('lf.intro.log'))[0].ev, ev: JSON.parse(localStorage.getItem('lf.load.log'))[0].ev, gl: GLS.slice() }));
  const when = k => (L.ev.find(e => e[1] === k) || [])[0], names = L.ev.map(e => e[1]), pic = (L.intro.find(e => e[1] === 'picture') || [])[0];
  check('the clip\'s picture came first, the heavy work after it', pic > 0 && when('go') >= pic - 60 && Math.min(...L.gl) >= pic, { pic, go: when('go'), gl: L.gl });
  check('everything was waited for, in turn', ['go', 'pictures', 'robot', 'arena', 'room', 'tabs', 'shaders', 'up'].every((k, i, a) => names.includes(k) && (!i || names.indexOf(k) > names.indexOf(a[i - 1]))), names);
  check('nothing in it failed', !names.some(n => /:/.test(n) && !/shaders: too slow/.test(n)), names.filter(n => /:/.test(n)));
  const R = await page.evaluate(() => ({ nap: LF.nap.on, room: LFArena3D.info().room, dummy: LFArena3D.info().models.includes('dummy'), built: ['pgLab', 'pgShop', 'pgSoc', 'pgPass'].map(id => document.getElementById(id).querySelectorAll('img,button').length) }));
  check('every tab\'s page is made', R.built.every(n => n > 3), R.built);
  check('the arena has drawn its room, the Sandbox\'s dummy is in, and it sleeps again', R.nap && R.room && R.room.still && R.room.still.drawn >= 1 && R.dummy, { nap: R.nap, still: R.room && R.room.still, dummy: R.dummy });

  // each tab, tapped: as its page comes in, all it shows is there
  for (const [go, id] of [['build', 'pgLab'], ['shop', 'pgShop'], ['social', 'pgSoc'], ['build', 'pgLab']]) {
    const r = await page.evaluate(async ([go, id]) => {
      const nv = document.querySelector(`.nv[data-go="${go}"]`), pg = document.getElementById(id), t = performance.now();
      nv.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); await new Promise(r => setTimeout(r, 60));
      const warm = pg.classList.contains('warm') && (getComputedStyle(pg).opacity < 0.01 || pg.getBoundingClientRect().width < 4); nv.click();
      while (!pg.classList.contains('on') && performance.now() - t < 3000) await new Promise(r => requestAnimationFrame(r));
      const ms = Math.round(performance.now() - t), bad = [...pg.querySelectorAll('img')].filter(i => i.getAttribute('src') && !(i.complete && i.naturalWidth)).length;
      await new Promise(r => setTimeout(r, 500));
      return { warm, ms, bad, scr: LF.scr, left: pg.classList.contains('warm') };
    }, [go, id]);
    check(`${go}: drawn out of sight under the finger, open soon after with no picture missing`, r.warm && r.ms < 900 && !r.bad && r.scr === go && !r.left, r);
  }
  const tap2 = await page.evaluate(async () => {   // two tabs tapped quickly: the second counts
    const tap = g => { const n = document.querySelector(`.nv[data-go="${g}"]`); n.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true })); n.click(); };
    tap('shop'); tap('social'); await new Promise(r => setTimeout(r, 1300)); return [LF.scr, document.querySelectorAll('.pg.warm:not(.pg-lab)').length /* (the Lab waits there for good: smooth.test.mjs) */];
  });
  check('two tabs tapped quickly: the last one opens, nothing is left out of sight', tap2[0] === 'social' && tap2[1] === 0, tap2);
  await page.waitForFunction(() => LFArena3D.info().warmed, null, { timeout: 60000 });
  const n = await page.evaluate(() => PROGS);
  await page.evaluate(() => document.querySelector('.nv[data-go="sandbox"]').click()); await page.waitForTimeout(1500);
  const sb = await page.evaluate(() => ({ progs: PROGS, scr: LF.scr, nap: LF.nap.on }));
  check('the Sandbox opens without building a single shader', sb.scr === 'arena' && !sb.nap && sb.progs === n, { before: n, after: sb.progs });
  // opened again: the phone has had every shader, so nothing but the title is waited for
  check('the phone remembers it has had every shader', await page.evaluate(() => localStorage.getItem('lf.warm') === '1'));
  await page.evaluate(() => sessionStorage.removeItem('lf.intro')); await page.reload({ waitUntil: 'commit' });
  await page.waitForFunction(() => window.LOAD && !LOAD.done, null, { timeout: 20000 }); check('opened again: the loading screen goes', await gone(page));
  const ev = await page.evaluate(() => JSON.parse(localStorage.getItem('lf.load.log'))[0].ev), ms = k => ev.find(e => e[1] === k)[0];
  check('...as soon as the title is done: what there is to get ready is never waited for past 8 s', ms('shaders') < 8600 && ms('up') < 11500, ev);
  check('no errors', errors.length === 0, errors);
  await context.close();
}

// ---------- 2. the app installed again: your account's game and a newer version go in with one restart ----------
{
  theirs = { format: 'lf-account', v: 1, t: Date.now(), level: 4, cid: 'abcdefghij0123456789', save: SAVE, keys: {} };
  const { page, errors, context } = await open('?boot&app', port => {
    if (localStorage.getItem('lf.online.url') == null) localStorage.setItem('lf.online.url', `ws://127.0.0.1:${port}/ws`);
    const S = sessionStorage, add = k => S.setItem(k, +(S.getItem(k) || 0) + 1);
    add('t.pages'); window.LF_APP = { web: S.getItem('t.web') || 'aaaaaaaaaaaa', time: 1700000000 };
    const later = (r, ms) => () => new Promise(ok => setTimeout(() => ok(r), ms));
    const WebUpdate = { ready: later({}, 0), info: later({ running: LF_APP.web, next: '' }, 5), check: later(LF_APP.web === 'bbbbbbbbbbbb' ? { status: 'none' } : { status: 'ready', version: 'bbbbbbbbbbbb' }, 1500),
      apply: o => { add('t.applies'); S.setItem('t.web', o.version); setTimeout(() => location.reload(), 30); return new Promise(() => {}); } };
    const Account = { key: later({ key: 'k'.repeat(32) }, 20), keep: later({}, 0), forget: later({}, 0) };
    window.Capacitor = { isNativePlatform: () => true, getPlatform: () => 'ios', PluginHeaders: ['WebUpdate', 'Account'].map(name => ({ name })), Plugins: { WebUpdate, Account }, registerPlugin: () => null };
  }, PORT);
  check('the loading screen goes', await page.waitForFunction(() => window.LF && window.LFUI && !document.getElementById('boot') && sessionStorage.getItem('t.web'), null, { timeout: 90000 }).then(() => true, () => false));
  await page.waitForTimeout(1500);
  const r = await page.evaluate(() => ({ pages: +sessionStorage.getItem('t.pages'), applies: +sessionStorage.getItem('t.applies'), web: LF_APP.web, name: LF.prog.HOST.name, coins: LFProgress.pro.coins, kept: LOAD.kept, logs: JSON.parse(localStorage.getItem('lf.load.log')).length }));
  check('the account\'s game is back, in the newest version', r.name === 'Tester' && r.coins >= 5000 && r.web === 'bbbbbbbbbbbb' && asked > 0, r);
  check('...with one restart, not two', r.pages === 2 && r.applies === 1, r);
  check('...under a loading screen that carries on where it was', r.kept === true, r);
  check('no errors', errors.length === 0, errors);
  await context.close();
}
await browser.close(); server.close();
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
