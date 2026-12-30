// The real iPhone app's signed game updates, end to end, in an iOS simulator that runs in the background (its own
// simulator, booted headless: no Simulator window). A Debug build of the app is pointed at a local https server and a
// test key (Release builds can't be: only WebUpdateCore's address and key exist there), and has to:
//   1. take a signed update of the real game while it's open without switching in front of you, start the new copy the
//      next time it opens (loading the game once), and have the new copy confirm it started;
//   2. take a signed update that doesn't start, and go back to the copy that did within the trial;
//   3. refuse an update signed with another key, downloading nothing;
//   4. start a good update after the app was closed, or frozen by iOS, just as you left it (2026-12-17: the copy was
//      switched to on the way out, and blocked for good on the owner's phone).
// Usage: node tests/web-update-sim.test.mjs [path/to/App.app]   (builds the Debug app for the simulator if no path)
// Needs Node 24 and the packages (npm ci). Before it builds, it runs the same `cap sync ios` as npm run ios:ship: that
// puts the game in the app, and points the plugins in node_modules at the app's own Capacitor. Without it, after a fresh
// npm ci, Xcode stops at "multiple similar targets 'Capacitor'... in package 'capacitor' and 'capacitor-ios'".
import { execFileSync, spawn } from 'child_process';
import https from 'https';
import path from 'path';
import os from 'os';
import fs from 'fs';
import { newKey } from '../tools/app/pack.mjs';

const ROOT = path.resolve(new URL('..', import.meta.url).pathname);
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'lf-upd-sim-'));
const BUNDLE = 'com.joshuaneely.labfighters';
let pass = 0, fail = 0;
const check = (name, ok, info = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${info !== '' ? '  — ' + (typeof info === 'string' ? info : JSON.stringify(info)) : ''}`); };
const sh = (cmd, args, o = {}) => execFileSync(cmd, args, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], ...o }).trim();
const sleep = ms => new Promise(r => setTimeout(r, ms));

// ---------- the app ----------
let APP = process.argv[2];
if (!APP) {
  const dd = path.join(TMP, 'dd'), cap = path.join(ROOT, 'node_modules/.bin/cap');
  if (!fs.existsSync(cap)) { console.error('The packages aren\'t installed: run npm ci first (Node 24).'); process.exit(1); }
  console.log('syncing the iOS project…');
  sh(process.execPath, [path.join(ROOT, 'tools/app/build-web.mjs')], { cwd: ROOT, maxBuffer: 64 << 20 });
  sh(process.execPath, [cap, 'sync', 'ios'], { cwd: ROOT, maxBuffer: 64 << 20 });
  console.log('building the Debug app for the simulator…');
  sh('xcodebuild', ['-project', path.join(ROOT, 'ios/App/App.xcodeproj'), '-scheme', 'App', '-configuration', 'Debug', '-destination', 'generic/platform=iOS Simulator',
    '-derivedDataPath', dd, 'CODE_SIGNING_ALLOWED=NO', 'build', '-quiet'], { maxBuffer: 64 << 20 });
  APP = path.join(dd, 'Build/Products/Debug-iphonesimulator/App.app');
}

// its own copy of the app, with a player past the first lessons (the game opens on its menus, where switching is allowed),
// and online play off: a test never makes accounts on the live server. As a page of this copy goes, it says whether it was
// still black (the intro's cover, its clip not started) or had shown something
{
  const mine = path.join(TMP, 'App.app'), page = path.join(mine, 'public/index.html');
  fs.cpSync(APP, mine, { recursive: true }); APP = mine;
  const html = fs.readFileSync(page, 'utf8'), at = html.indexOf('<script>window.LF_APP=');
  fs.writeFileSync(page, html.slice(0, at) + `<script>addEventListener('pagehide',()=>console.log('[app] left '+LF_APP.web+' '+(window.LFIntro&&LFIntro.on&&!document.querySelector('video')?'black':'showing')));localStorage.setItem('lf.online.url','off');if(!localStorage.getItem('labfighters'))localStorage.setItem('labfighters',JSON.stringify({rec:{w:3,l:1},muted:true,name:'',ob:{v:5,step:'done',got:true,won:5,opened:5,chest:0,old:false,mats:{Na:24,Cl:16,Si:6,O:12,H:20,F:4,C:10,Ag:4},copies:{spear:6,wall:1,crawler:2,hand:2},lvl:{spear:3,wall:2,crawler:2,hand:1},own:{spear:1,wall:1,crawler:1,hand:1},bp:{}},sv:2,pro:{tutorial:true,tutorialPaid:true,labMax:1,coins:260,claimed:{lab1:1}}}));</script>\n` + html.slice(at));
  sh('codesign', ['-f', '-s', '-', mine]);
}

// ---------- updates to serve, signed with a test key ----------
const key = newKey(), other = newKey();
const keyFile = path.join(TMP, 'key.pem'), otherFile = path.join(TMP, 'other.pem');
fs.writeFileSync(keyFile, key.privatePem); fs.writeFileSync(otherFile, other.privatePem);
const now = Math.floor(Date.now() / 1000);
function makeUpdate(dir, tag, time, keyPath, breakIt) {
  const env = Object.assign({}, process.env, { GITHUB_SHA: 'cafe0000f00d1234', LF_APP_TAG: tag, LF_APP_TIME: String(time), LF_UPDATE_TEST: '1', LF_UPDATE_KEY: '' });
  const out = path.join(TMP, 'app-' + tag);
  if (breakIt) {   // a copy that never starts: the page loads but the game isn't there to say so
    sh(process.execPath, [path.join(ROOT, 'tools/app/build-web.mjs'), '--out', out], { cwd: ROOT, env });
    fs.writeFileSync(path.join(out, 'index.html'), '<!doctype html><title>broken</title><p>no game here');
    const { pack, manifest, sign } = awaitPack;
    const buf = pack(out), m = manifest({ version: 'cafe0000f00d-' + tag, time, runtime: 1, buf });
    fs.mkdirSync(dir, { recursive: true });
    fs.writeFileSync(path.join(dir, m.file), buf);
    fs.writeFileSync(path.join(dir, 'update.json'), sign(m, fs.readFileSync(keyPath, 'utf8')));
    return m.version;
  }
  sh(process.execPath, [path.join(ROOT, 'tools/app/build-web.mjs'), '--out', out, '--pack', dir, '--key', keyPath], { cwd: ROOT, env });
  return 'cafe0000f00d-' + tag;
}
const awaitPack = await import('../tools/app/pack.mjs');
const serveDir = path.join(TMP, 'serve');
let current = null;   // the folder being served
const log = [];

// ---------- a local https server the simulator trusts ----------
sh('openssl', ['req', '-x509', '-newkey', 'rsa:2048', '-nodes', '-days', '2', '-subj', '/CN=127.0.0.1', '-addext', 'subjectAltName=IP:127.0.0.1,DNS:localhost',
  '-addext', 'basicConstraints=critical,CA:TRUE', '-addext', 'extendedKeyUsage=serverAuth', '-keyout', path.join(TMP, 'tls.key'), '-out', path.join(TMP, 'tls.crt')]);
const server = https.createServer({ key: fs.readFileSync(path.join(TMP, 'tls.key')), cert: fs.readFileSync(path.join(TMP, 'tls.crt')) }, (req, res) => {
  const name = decodeURIComponent(req.url.split('?')[0]).replace(/^\/+/, '');
  const file = current && path.join(current, name);
  log.push(name);
  if (!file || name.includes('..') || !fs.existsSync(file)) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const BASE = `https://127.0.0.1:${server.address().port}/`;

// ---------- our own simulator, headless ----------
const udid = sh('xcrun', ['simctl', 'create', 'LF update test', 'com.apple.CoreSimulator.SimDeviceType.iPhone-16']);
const cleanup = () => { try { sh('xcrun', ['simctl', 'shutdown', udid]); } catch (e) {} try { sh('xcrun', ['simctl', 'delete', udid]); } catch (e) {} server.close(); fs.rmSync(TMP, { recursive: true, force: true }); };
process.on('exit', () => { try { sh('xcrun', ['simctl', 'delete', udid]); } catch (e) {} });
try {
  sh('xcrun', ['simctl', 'boot', udid]);
  sh('xcrun', ['simctl', 'bootstatus', udid, '-b'], { timeout: 240000 });
  sh('xcrun', ['simctl', 'keychain', udid, 'add-root-cert', path.join(TMP, 'tls.crt')]);
  sh('xcrun', ['simctl', 'install', udid, APP]);
  const env = { SIMCTL_CHILD_LF_UPDATE_BASE: BASE, SIMCTL_CHILD_LF_UPDATE_KEY: key.publicB64 };
  const launch = () => { try { sh('xcrun', ['simctl', 'terminate', udid, BUNDLE]); } catch (e) {} sh('xcrun', ['simctl', 'launch', udid, BUNDLE], { env: Object.assign({}, process.env, env) }); };
  const data = sh('xcrun', ['simctl', 'get_app_container', udid, BUNDLE, 'data']);
  // the app's own settings (UserDefaults), in its container; arrays come back joined
  // (the whole file: plutil -extract would read the dots in "lf.web.good" as levels)
  const pref = k => { try { const v = JSON.parse(sh('plutil', ['-convert', 'json', '-o', '-', path.join(data, 'Library/Preferences', BUNDLE + '.plist')]))[k]; return v == null ? null : Array.isArray(v) ? v.join(',') : v; } catch (e) { return null; } };
  const snap = v => path.join(data, 'Library/NoCloud/ionic_built_snapshots', v);
  const until = async (f, ms) => { const t = Date.now(); while (Date.now() - t < ms) { if (f()) return true; await sleep(1000); } return f(); };

  // the app opened, its console read for 15 s: how many times the game loaded, and which copy
  async function openRead() {
    try { sh('xcrun', ['simctl', 'terminate', udid, BUNDLE]); } catch (e) {}
    let said = '';   // what the app prints (its console, through a terminal: printed straight away)
    const con = spawn('xcrun', ['simctl', 'launch', '--console-pty', udid, BUNDLE], { env: Object.assign({}, process.env, env) });
    con.stdout.on('data', d => said += d); con.stderr.on('data', d => said += d);
    await sleep(15000);
    con.kill();
    return { loads: (said.match(/\[app\] game \S+/g) || []).map(l => l.split(' ').pop()), lines: said.split('\n').filter(l => /\[app\]|Loading app/.test(l)).slice(0, 8) };
  }

  // 1. a good update: downloaded while the game is open, never switched to in front of you; the next start runs it
  const v1 = makeUpdate(path.join(serveDir, '1'), 'good1', now + 100, keyFile);
  current = path.join(serveDir, '1');
  launch();
  const got = await until(() => pref('lf.web.next') === v1, 90000);
  await sleep(3000);
  check('an update is downloaded while the game is open, and not switched to', got && !pref('lf.web.good') && !pref('lf.web.trial'), { next: pref('lf.web.next'), good: pref('lf.web.good'), asked: log.slice(-3) });
  check('it asked the update address, then downloaded the pack', log.includes('update.json') && log.includes(`web-${v1}.lfpack`), log);
  check('the new copy is on the phone, whole', fs.existsSync(path.join(snap(v1), 'index.html')) && fs.existsSync(path.join(snap(v1), 'js/app/native.js')));
  const o1 = await openRead();
  const took = await until(() => pref('lf.web.good') === v1, 20000);
  if (!took || process.env.LF_SIM_DEBUG) {   // where the app keeps things, to see what went wrong
    console.log(sh('find', [path.join(data, 'Library'), '-maxdepth', '3', '-not', '-path', '*/ionic_built_snapshots/*/*']));
    for (const f of sh('find', [path.join(data, 'Library'), '-name', '*.plist', '-maxdepth', '3']).split('\n').filter(Boolean)) console.log(f, sh('plutil', ['-p', f]).slice(0, 800));
  }
  check('the next time it opens, it starts the new copy and the new copy confirms it started', took, { good: pref('lf.web.good'), trial: pref('lf.web.trial') });
  // (the old page's own load event may still come in the moment before it goes: 2026-12-29, 5 ms before, on black)
  check('...loading the game once: the new copy, the old one never got as far as showing', o1.loads.filter(v => v === v1).length === 1 && o1.loads.at(-1) === v1 &&
    o1.lines.filter(l => l.includes('[app] left ')).length === 1 && o1.lines.some(l => /\[app\] left \S+ black/.test(l)), o1);
  const o2 = await openRead();
  check('opening it again: the new copy, loaded once', o2.loads.length === 1 && o2.loads[0] === v1, o2);

  // 2. an update that doesn't start: back to v1 within the trial, and never tried again
  const v2 = makeUpdate(path.join(serveDir, '2'), 'broken2', now + 200, keyFile, true);
  current = path.join(serveDir, '2');
  launch();
  await until(() => pref('lf.web.next') === v2, 60000);
  launch();                                       // the next start tries it
  const backed = await until(() => (pref('lf.web.bad') || '').includes(v2), 60000);
  await sleep(4000);
  check('a copy that never starts is rolled back and remembered as bad', backed && pref('lf.web.good') === v1 && pref('lf.web.trial') === null, { bad: pref('lf.web.bad'), good: pref('lf.web.good') });
  const n2 = log.filter(x => x === `web-${v2}.lfpack`).length;
  launch();
  await sleep(12000);
  check('after a restart it runs the good copy and doesn\'t download the bad one again', pref('lf.web.good') === v1 && log.filter(x => x === `web-${v2}.lfpack`).length === n2, { good: pref('lf.web.good'), downloads: n2 });

  // 3. an update signed with another key: refused, nothing downloaded
  const v3 = makeUpdate(path.join(serveDir, '3'), 'forged3', now + 300, otherFile);
  current = path.join(serveDir, '3');
  const before = log.length;
  launch();
  await until(() => log.slice(before).includes('update.json'), 30000);
  await sleep(6000);
  check('an update signed with another key is refused: its pack is never even downloaded', log.slice(before).includes('update.json') && !log.slice(before).includes(`web-${v3}.lfpack`) && !fs.existsSync(snap(v3)) && pref('lf.web.good') === v1, log.slice(before));

  // 4. leaving the app with an update waiting, and the app closed (swiped away) or frozen right then: the copy isn't blamed
  const pid = () => +(sh('xcrun', ['simctl', 'spawn', udid, 'launchctl', 'list']).split('\n').find(l => l.includes('UIKitApplication:' + BUNDLE)) || '').split(/\s+/)[0];
  for (const [n, how] of [[4, 'closed'], [5, 'frozen for 25 s']]) {
    const v = makeUpdate(path.join(serveDir, String(n)), 'good' + n, now + n * 100, keyFile);
    current = path.join(serveDir, String(n));
    launch();
    await until(() => pref('lf.web.next') === v, 60000);
    await sleep(4000);
    const p = pid();
    sh('xcrun', ['simctl', 'launch', udid, 'com.apple.Preferences']);   // another app in front
    await sleep(1200);
    process.kill(p, how === 'closed' ? 'SIGKILL' : 'SIGSTOP');
    if (how !== 'closed') { await sleep(25000); process.kill(p, 'SIGCONT'); await sleep(4000); }
    const still = pref('lf.web.next') === v;
    launch();
    const ok = await until(() => pref('lf.web.good') === v, 30000);
    check(`${how} as you leave: the update still waits, starts the next time, and isn't blocked`, still && ok && !(pref('lf.web.bad') || '').includes(v), { waited: still, good: pref('lf.web.good'), bad: pref('lf.web.bad') });
  }
} catch (e) {
  check('the simulator run finished', false, String(e.stderr || e.message).slice(0, 600));
} finally {
  cleanup();
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
