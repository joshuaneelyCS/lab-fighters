// The real Android app, end to end, on an emulator with no window (tests/android-phone.mjs). A debug build is pointed at a server on
// this computer and a test key (release builds can't be: only WebUpdateCore.java's address and key exist there), and has to:
//   1. on a new phone, go straight into the newest game on its first start; fill the screen, whatever the phone's text size;
//   2. take a signed update while it's open without switching in front of you, start it the next time, loading the game once;
//   3. take a signed update that doesn't start, and go back to the copy that did; refuse one signed with another key, downloading nothing;
//   4. do what only Android needs: Back closes what is open, then goes Home, then puts the app away; a friend's link adds the friend; the
//      account's key is kept; a newer build of the app is offered, once; and a page Android ended comes back by itself.
// Online play is off in every copy of the game here, the one built in too: a test never makes accounts on the live server (it did until
// 2026-12-29).
// Usage: node tests/web-update-emulator.test.mjs [path/to/app-debug.apk]   (builds it if no path; the game inside one of your own goes online)
import { execFile, execFileSync } from 'child_process';
import { promisify } from 'util';
import http from 'http';
import path from 'path';
import os from 'os';
import fs from 'fs';
import { newKey, pack, manifest, sign } from '../tools/app/pack.mjs';
import { androidEnv } from '../tools/app/ship-android.mjs';
import * as T from './android-phone.mjs';

const ROOT = path.resolve(new URL('..', import.meta.url).pathname), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'lf-upd-emu-')), run = promisify(execFile);
let pass = 0, fail = 0;
const check = (name, ok, info = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${info !== '' ? '  — ' + (typeof info === 'string' ? info : JSON.stringify(info)) : ''}`); };

// ---------- the app, the phone and the updates, all at once ----------
let APK = process.argv[2];
function offline(out) {              // the game in this folder stays off the live server; gives back what undoes it
  const f = path.join(out, 'index.html'), html = fs.readFileSync(f, 'utf8'), at = html.indexOf('<script>window.LF_APP='); if (at < 0) throw new Error('no LF_APP in ' + f);
  fs.writeFileSync(f, html.slice(0, at) + "<script>localStorage.setItem('lf.online.url','off')</script>\n" + html.slice(at)); return () => fs.writeFileSync(f, html);
}
async function build() {
  if (APK) return;
  await run(process.execPath, ['tools/app/build-web.mjs'], { cwd: ROOT });
  await run('npx', ['cap', 'sync', 'android'], { cwd: ROOT });
  const back = offline(path.join(ROOT, 'android/app/src/main/assets/public'));
  try { await run(path.join(ROOT, 'android/gradlew'), ['--console=plain', '-q', 'assembleDebug'], { cwd: path.join(ROOT, 'android'), env: androidEnv(), maxBuffer: 64 << 20 }); } finally { back(); }
  APK = path.join(ROOT, 'android/app/build/outputs/apk/debug/app-debug.apk');
}
const key = newKey(), other = newKey(), now = Math.floor(Date.now() / 1000), dir = n => path.join(TMP, 'serve', n);
async function real(tag, time) {     // today's game, under another name
  const out = path.join(TMP, 'app-' + tag);
  await run(process.execPath, ['tools/app/build-web.mjs', '--out', out], { cwd: ROOT, env: { ...process.env, GITHUB_SHA: 'cafe0000f00d1234', LF_APP_TAG: tag, LF_APP_TIME: String(time) } });
  offline(out); return serve(out, tag, time, key);
}
function serve(out, tag, time, by) { // a folder as an update, signed
  fs.mkdirSync(dir(tag), { recursive: true });
  const buf = pack(out), m = manifest({ version: 'cafe0000f00d-' + tag, time, runtime: 1, buf });
  fs.writeFileSync(path.join(dir(tag), m.file), buf); fs.writeFileSync(path.join(dir(tag), 'update.json'), sign(m, by.privatePem));
  return m.version;
}
function dud(tag, time, by) {        // a page without the game: it never says it started
  const out = path.join(TMP, 'app-' + tag); fs.mkdirSync(out, { recursive: true });
  fs.writeFileSync(path.join(out, 'index.html'), '<!doctype html><title>broken</title><p>no game here'); return serve(out, tag, time, by);
}
let serving = null, newest = 0; const log = [];
const server = http.createServer((q, r) => {
  const name = q.url.split('?')[0].slice(1), f = serving && path.join(dir(serving), name); log.push(name);
  if (name === 'app.json' && newest) return r.end(JSON.stringify({ build: newest }));
  if (!f || name.includes('/') || !fs.existsSync(f)) { r.writeHead(404); return r.end(); }
  r.writeHead(200, { 'Content-Length': fs.statSync(f).size }); fs.createReadStream(f).pipe(r);
});
await new Promise(ok => server.listen(0, '127.0.0.1', ok));
const P = server.address().port, asked = n => log.filter(x => x === n).length;
let p = null;
try {
  const [, , v1, v2] = await Promise.all([build(), T.boot(), real('one', now + 100), real('two', now + 200)]);
  const v3 = dud('three', now + 300, key); dud('four', now + 400, other);
  T.close(); try { T.adb('uninstall', T.APP); } catch (e) {}
  T.adb('install', '-r', APK); T.adb('reverse', `tcp:${P}`, `tcp:${P}`);
  T.shell('settings', 'put', 'system', 'font_scale', '1.3');
  const start = () => { if (p) p.done(); T.close(); T.open({ LF_UPDATE_BASE: `http://localhost:${P}/`, LF_UPDATE_KEY: key.publicB64 }); };
  const web = k => T.pref('lf.web', 'lf.web.' + k), copies = () => T.files('no_backup/game');
  // the game is up, on Home, with nothing over it; and which copy it is
  const home = () => T.until(async () => { const v = await p.run(() => window.LF && LF.scr === 'home' && !LFIntro.on && !document.querySelector('#boot:not(.out)') && LF_APP.web); return v; }, 45000);

  // ---- 1. a new phone ----
  serving = 'one'; start(); p = await T.page();
  const first = await T.until(() => web('good') === v1, 60000, 500);
  check('a new phone goes straight into the newest game on its first start', first, { good: web('good'), built: web('trial'), asked: log.slice(0, 4) });
  p.done(); p = await T.page();
  await p.until(() => window.LF && LF.prog && window.LFUI && document.readyState === 'complete' && !LFIntro.on, 45000);
  check('...which runs from there', await p.run(() => LF_APP.web) === v1 && copies().join() === v1, copies());
  check('...and stays off the live server', await p.run(() => !LFOnline.url && !LFOnline.up));
  const s = await p.run(() => ({ w: innerWidth, h: innerHeight, sw: screen.width, sh: screen.height, size: (() => { const d = document.createElement('div'); d.style.cssText = 'position:fixed;font:20px/1 monospace'; d.textContent = 'x'.repeat(20); document.body.append(d); const w = d.offsetWidth; d.style.fontSize = '10px'; const r = w / d.offsetWidth; d.remove(); return r; })(), gl: !!document.createElement('canvas').getContext('webgl2') }));
  check('the game has the whole screen, under any text size, and WebGL2', s.w === s.sw && s.h >= s.sh - 60 && Math.abs(s.size - 2) < 0.05 && s.gl, s);
  await p.run(() => { LF.prog.HOST.dev.skipTutorial(); }); await p.until(() => document.querySelector('#tdone [data-act="go"]'), 8000);
  await p.run(() => { document.querySelector('#tdone [data-act="go"]').click(); }); await p.until(() => LF.scr === 'home' && !document.getElementById('tdone'));

  // ---- 2. an update while it is open ----
  serving = 'two'; start(); p = await T.page();
  const got = await T.until(() => web('next') === v2, 60000, 500);
  check('an update is downloaded while the game is open, and not switched to', got && web('good') === v1 && !web('trial') && await p.run(() => LF_APP.web) === v1, { next: web('next'), good: web('good') });
  start(); p = await T.page();
  const took = await T.until(() => web('good') === v2, 40000, 500);
  p.done(); p = await T.page();
  check('the next time it opens, it starts the new copy, which says it started, and the old one goes', took && await home() === v2 && await T.until(() => copies().join() === v2, 5000), { good: web('good'), copies: copies() });
  start(); p = await T.page(); const again = await home();
  check('opening it again: the new copy, loaded once', again === v2 && p.said.filter(l => /^\[app\] game /.test(l)).length <= 1, p.said.filter(l => /^\[app\]/.test(l)));

  // ---- 4. what only Android needs (while the game is up) ----
  const at = () => p.run(() => [LF.scr, document.querySelectorAll('body > .sh:not(.out)').length].join()), back = async (want, ms = 4000) => { T.shell('input', 'keyevent', 'KEYCODE_BACK'); await T.until(async () => await at() === want, ms); return at(); };
  await p.run(() => LF.prog.HOST.page('social')); await p.until(() => document.querySelector('#socS .fadd')); await T.sleep(500);
  await p.run(() => { document.querySelector('#socS .fadd').click(); }); await p.until(() => document.querySelector('body > .sh')); await T.sleep(400);
  const b1 = await back('social,0'); await T.sleep(500); const b2 = await back('home,0');   // (the sheet takes a moment to go)
  check('Back closes the sheet that is open, then goes Home', b1 === 'social,0' && b2 === 'home,0', [b1, b2]);
  const mine = await p.run(() => window.LFOnline && LFOnline.social && LFOnline.social.code || '');
  const friend = mine === 'ABCD2345' ? 'ABCD2346' : 'ABCD2345';
  T.shell('am', 'start', '-a', 'android.intent.action.VIEW', '-d', `badchemistry://add/${friend}`, T.APP);
  check('a friend\'s link opens the app and adds the friend', await p.until(c => LFFriends.codes().includes(c), 12000, friend), { friend, mine });
  T.open({}, '-f', '0x20000000'); await T.sleep(300);
  await p.run(() => { window.__act = []; addEventListener('lf-active', e => __act.push(e.detail)); }); await T.sleep(600);
  T.shell('input', 'keyevent', 'KEYCODE_BACK');
  const away = await T.until(() => !T.shell('dumpsys activity activities | grep topResumedActivity').includes(T.APP), 5000);
  check('Back on Home puts the app away, and the game hears of it (its sound stops)', away && T.pid() && await p.until(() => __act.includes(false), 3000), { away });
  T.open({}, '-f', '0x20000000'); await T.sleep(500);
  check('the account\'s part is there, without Sign in with Apple; nothing is sold here', await p.run(async () => { const A = Capacitor.Plugins.Account; const was = (await A.key()).key; await A.keep({ key: 'test-key' }); const k = (await A.key()).key; await A.forget(); const none = !(await A.key()).key; if (was) await A.keep({ key: was }); return k === 'test-key' && none && !LFAccount.hasApple && LFStore.state(LF_CONFIG.packs[0].id) === 'web'; }));
  newest = 1999999999; start(); p = await T.page(); await home();
  check('a newer build of the app is offered on Home', await p.until(() => { const h = document.querySelector('body > .sh h2'); return h && h.textContent === 'New app version'; }, 15000));
  await T.sleep(600); if (process.env.LF_SHOTS) T.shot(path.join(process.env.LF_SHOTS, 'new-version.png'));
  await T.sleep(400); await back('home,0'); start(); p = await T.page(); await home(); await T.sleep(4000);
  check('...once', await p.run(() => !document.querySelector('body > .sh')) && asked('app.json') > 1);
  const was = T.pid(); p.send('Page.crash').catch(() => {}); await T.sleep(1500); p.done(); p = await T.page();
  check('a page that Android ended comes back by itself, in the same app', await home() === v2 && T.pid() === was);

  // ---- 3. updates that must not stay ----
  serving = 'three'; start(); p = await T.page(); await T.until(() => web('next') === v3, 30000);
  start(); p.done();
  const backed = await T.until(() => (web('bad') || '').includes(v3), 45000, 500); p = await T.page();
  check('a copy that never starts is rolled back and remembered as bad', backed && await home() === v2 && web('good') === v2 && !web('trial'), { bad: web('bad'), good: web('good') });
  const n3 = asked(`web-${v3}.lfpack`), n0 = asked('update.json'); start(); p = await T.page(); await home(); await T.until(() => asked('update.json') > n0, 15000); await T.sleep(1000);
  check('...and never downloaded again', asked(`web-${v3}.lfpack`) === n3 && web('good') === v2, { downloads: n3 });
  serving = 'four'; const n1 = asked('update.json'); start(); p = await T.page(); await home(); await T.until(() => asked('update.json') > n1, 15000);
  const said = await T.until(() => p.said.find(l => /badSignature/.test(l)), 8000);
  check('an update signed with another key is refused, and nothing is downloaded', !!said && !log.some(x => /four/.test(x)) && web('good') === v2, said || p.said.slice(-3));
  check('the game met no errors', !p.said.some(l => /^EXCEPTION/.test(l)), p.said.filter(l => /^EXCEPTION/.test(l)).slice(0, 3));
} catch (e) { fail++; console.log('FAIL ', e && e.stack || e); }
finally {
  if (p) p.done(); try { T.shell('settings', 'put', 'system', 'font_scale', '1.0'); T.close(); T.adb('reverse', '--remove-all'); } catch (e) {} T.stop();
  server.close(); fs.rmSync(TMP, { recursive: true, force: true });
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
