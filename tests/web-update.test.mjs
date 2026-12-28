// The iPhone app's signed game updates, without a phone: tools/app/pack.mjs makes updates, and the app's own Swift
// (ios/App/App/WebUpdateCore.swift, compiled here for the Mac with swiftc) has to accept the good ones and refuse every
// tampered one. Then js/app/native.js in Chrome's headless shell, with a fake updater: it confirms the running copy,
// asks with the copy's own time, and never switches in front of you (a reload just after opening the app made the game
// load twice, and later looked like a crash): a copy downloaded last time goes in as the page starts, one downloaded now
// when you come back to a menu after 10 minutes away. Never as you leave: the app can be closed or frozen mid-switch. tests/web-update-sim.test.mjs runs the real app in a simulator.
// Usage: node tests/web-update.test.mjs   (needs Xcode's swiftc; PLAYWRIGHT_CORE=… points at playwright-core)
import { createRequire } from 'module';
import { execFileSync } from 'child_process';
import { pathToFileURL } from 'url';
import path from 'path';
import os from 'os';
import fs from 'fs';
import crypto from 'crypto';
import zlib from 'zlib';
import { pack, unpack, manifest, sign, verify, newKey, publicKeyOf, sha256 } from '../tools/app/pack.mjs';

const require = createRequire(import.meta.url);
const ROOT = path.resolve(new URL('..', import.meta.url).pathname);
const TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'lf-update-'));
let pass = 0, fail = 0;
const check = (name, ok, info = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${info !== '' ? '  — ' + (typeof info === 'string' ? info : JSON.stringify(info)) : ''}`); };

// ---------- a small game to pack ----------
const game = path.join(TMP, 'game');
const put = (p, data) => { fs.mkdirSync(path.dirname(path.join(game, p)), { recursive: true }); fs.writeFileSync(path.join(game, p), data); };
put('index.html', '<!doctype html><title>t</title>');
put('js/a.js', 'console.log(1)');
put('css/s.css', 'body{}');
put('media/x.bin', crypto.randomBytes(200000));
put('.DS_Store', 'skip me');
const key = newKey(), other = newKey();
const buf = pack(game), m = manifest({ version: 'abc123def456', time: 1800000000, runtime: 1, buf }), env = sign(m, key.privatePem);
const files = unpack(buf);
check('the pack holds every file but hidden ones, byte for byte', files.size === 4 && !files.has('.DS_Store') && Buffer.compare(files.get('media/x.bin'), fs.readFileSync(path.join(game, 'media/x.bin'))) === 0, [...files.keys()]);
check('update.json verifies with the right key', verify(env, key.publicB64).sha256 === sha256(buf));
let refused = false; try { verify(env, other.publicB64); } catch (e) { refused = true; }
check('and not with another key', refused);

// ---------- the Swift side ----------
const harness = path.join(TMP, 'main.swift');
fs.writeFileSync(harness, `import Foundation
let a = CommandLine.arguments
func out(_ s: String) { print(s) }
do {
  let env = try Data(contentsOf: URL(fileURLWithPath: a[2]))
  let m = try WebUpdateCore.verify(envelope: env, key: a[3])
  if a[1] == "verify" { out("ok \\(m.version) \\(m.runtime) \\(m.file)") }
  else {
    let pack = try Data(contentsOf: URL(fileURLWithPath: a[4]))
    try WebUpdateCore.check(pack: pack, against: m)
    try WebUpdateCore.unpack(pack, into: URL(fileURLWithPath: a[5]))
    out("ok unpacked")
  }
} catch { out("refused \\(error)") }
`);
const BIN = path.join(TMP, 'core');
execFileSync('xcrun', ['swiftc', '-O', '-o', BIN, path.join(ROOT, 'ios/App/App/WebUpdateCore.swift'), harness], { stdio: 'inherit' });
const write = (name, data) => { const p = path.join(TMP, name); fs.writeFileSync(p, data); return p; };
const swift = (...args) => execFileSync(BIN, args, { encoding: 'utf8' }).trim();
const envFile = write('update.json', env), packFile = write('web.lfpack', buf);

const u1 = path.join(TMP, 'u1');
check('Swift accepts the signed update', swift('verify', envFile, key.publicB64) === 'ok abc123def456 1 web-abc123def456.lfpack', swift('verify', envFile, key.publicB64));
check('Swift unpacks it, byte for byte', swift('apply', envFile, key.publicB64, packFile, u1) === 'ok unpacked' &&
  [...files].every(([p, b]) => Buffer.compare(fs.readFileSync(path.join(u1, p)), b) === 0) && !fs.existsSync(path.join(u1, '.DS_Store')));
check('Swift refuses another key\'s signature', swift('verify', envFile, other.publicB64) === 'refused badSignature');
check('Swift refuses an update signed by someone else', swift('verify', write('o.json', sign(m, other.privatePem)), key.publicB64) === 'refused badSignature');
{ // the manifest changed after signing (a bigger pack, say)
  const e = JSON.parse(env), mm = JSON.parse(Buffer.from(e.manifest, 'base64')); mm.size += 1;
  e.manifest = Buffer.from(JSON.stringify(mm)).toString('base64');
  check('Swift refuses a manifest changed after signing', swift('verify', write('t.json', JSON.stringify(e)), key.publicB64) === 'refused badSignature');
}
{ const t = Buffer.from(buf); t[t.length >> 1] ^= 1;
  check('Swift refuses a pack changed by one bit', swift('apply', envFile, key.publicB64, write('t.lfpack', t), path.join(TMP, 'u2')) === 'refused badChecksum' && !fs.existsSync(path.join(TMP, 'u2'))); }
check('Swift refuses a pack of another size', swift('apply', envFile, key.publicB64, write('s.lfpack', Buffer.concat([buf, Buffer.from([0])])), path.join(TMP, 'u3')) === 'refused badSize');
{ // signed by the owner but naming a pack outside the update's own name
  const bad = Object.assign({}, m, { file: '../evil.lfpack' });
  check('Swift refuses a manifest naming another file', swift('verify', write('f.json', sign(bad, key.privatePem)), key.publicB64) === 'refused badManifest');
  const badV = Object.assign({}, m, { version: '../../x', file: 'web-../../x.lfpack' });
  check('Swift refuses a version that isn\'t a plain name', swift('verify', write('v.json', sign(badV, key.privatePem)), key.publicB64) === 'refused badManifest');
}
// packs that are signed and checksummed, but malformed: nothing may be written outside the folder, or at all
const rawPack = (list, extra = Buffer.alloc(0)) => zlib.deflateRawSync(Buffer.concat([Buffer.from('LFPACK1\n' + JSON.stringify(list.map(([p, b]) => [p, b.length])) + '\n'), ...list.map(x => x[1]), extra]));
const signedApply = (name, list, extra) => {
  const b = rawPack(list, extra), mm = manifest({ version: 'feed' + name, time: 1800000001, runtime: 1, buf: b });
  const dir = path.join(TMP, 'x-' + name);
  return [swift('apply', write(name + '.json', sign(mm, key.privatePem)), key.publicB64, write(name + '.lfpack', b), dir), dir];
};
{ const [r] = signedApply('escape', [['index.html', Buffer.from('x')], ['../escaped.txt', Buffer.from('x')]]);
  check('Swift refuses a pack with a path out of its folder', r === 'refused badPack(entry)' && !fs.existsSync(path.join(TMP, 'escaped.txt')), r); }
{ const [r] = signedApply('abs', [['index.html', Buffer.from('x')], ['/etc/x', Buffer.from('x')]]);
  check('Swift refuses an absolute path', r === 'refused badPack(entry)', r); }
{ const [r] = signedApply('hidden', [['index.html', Buffer.from('x')], ['js/.hidden', Buffer.from('x')]]);
  check('Swift refuses a hidden file', r === 'refused badPack(entry)', r); }
{ const [r, dir] = signedApply('noindex', [['js/a.js', Buffer.from('x')]]);
  check('Swift refuses a pack without index.html, writing nothing', r === 'refused badPack(no index.html)' && !fs.existsSync(dir), r); }
{ const [r] = signedApply('long', [['index.html', Buffer.from('x')]], Buffer.from('trailing'));
  check('Swift refuses a pack with bytes left over', r === 'refused badPack(long)', r); }
{ const [r] = signedApply('dup', [['index.html', Buffer.from('x')], ['index.html', Buffer.from('y')]]);
  check('Swift refuses a pack naming a file twice', r === 'refused badPack(entry)', r); }

// ---------- the app, the key and the build script agree ----------
const cfg = JSON.parse(fs.readFileSync(path.join(ROOT, 'tools/app/app.json'), 'utf8'));
const core = fs.readFileSync(path.join(ROOT, 'ios/App/App/WebUpdateCore.swift'), 'utf8');
const swiftConst = n => (core.match(new RegExp(`static let ${n} = (?:URL\\(string: )?"?([^"\\n)]+)"?`)) || [])[1];
check('the app\'s address, key and runtime match tools/app/app.json',
  swiftConst('base') === cfg.updates && swiftConst('publicKey') === cfg.updateKey && Number(swiftConst('runtime')) === cfg.runtime,
  { base: swiftConst('base'), runtime: swiftConst('runtime') });
check('the address is GitHub over https, fixed', /^https:\/\/github\.com\/joshuaneelyCS\/lab-fighters\/releases\/download\/app-web\/$/.test(cfg.updates));
const ownKey = path.join(os.homedir(), '.lab-fighters/update-key.pem');
if (fs.existsSync(ownKey)) check('the owner\'s key on this Mac is the app\'s key', publicKeyOf(fs.readFileSync(ownKey, 'utf8')) === cfg.updateKey);
const native = fs.readFileSync(path.join(ROOT, 'js/app/native.js'), 'utf8');
check('nothing in the game can point updates elsewhere', !/manifest|localStorage\.getItem\('lf\.app|CapacitorUpdater|https?:\/\//.test(native));
check('the old updater is gone from the app', !fs.readFileSync(path.join(ROOT, 'package.json'), 'utf8').includes('capgo') &&
  !fs.readFileSync(path.join(ROOT, 'ios/App/CapApp-SPM/Package.swift'), 'utf8').includes('Capgo') && !fs.readFileSync(path.join(ROOT, 'capacitor.config.json'), 'utf8').includes('Updater'));
{ // the build script signs what it packs, and refuses a key the app wouldn't accept
  const kf = write('test-key.pem', key.privatePem), rel = path.join(TMP, 'release');
  const run = (extraEnv) => execFileSync(process.execPath, [path.join(ROOT, 'tools/app/build-web.mjs'), '--out', path.join(TMP, 'app'), '--pack', rel, '--key', kf],
    { cwd: ROOT, encoding: 'utf8', env: Object.assign({}, process.env, { GITHUB_SHA: 'deadbeefcafe0123456789', LF_UPDATE_KEY: '' }, extraEnv), stdio: 'pipe' });
  let refusedKey = false; try { run({}); } catch (e) { refusedKey = /not the one in tools\/app\/app\.json/.test(String(e.stderr)); }
  check('build-web refuses to sign with a key the app doesn\'t trust', refusedKey);
  run({ LF_UPDATE_TEST: '1' });
  const e = fs.readFileSync(path.join(rel, 'update.json'), 'utf8'), mm = verify(e, key.publicB64), p = fs.readFileSync(path.join(rel, mm.file));
  check('build-web packs the app\'s game and signs it', mm.version === 'deadbeefcafe' && mm.runtime === cfg.runtime && sha256(p) === mm.sha256 &&
    unpack(p).get('index.html').toString().includes('js/app/native.js'), { version: mm.version, size: mm.size });
  check('and Swift takes it', swift('apply', path.join(rel, 'update.json'), key.publicB64, path.join(rel, mm.file), path.join(TMP, 'u-real')) === 'ok unpacked' &&
    fs.existsSync(path.join(TMP, 'u-real/js/app/native.js')));
}

// ---------- js/app/native.js with a fake updater ----------
const { chromium } = require(process.env.PLAYWRIGHT_CORE || '/Users/joshuaneely/Desktop/umigo-2.0/node_modules/playwright-core');
const EXE = path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell');
const browser = await chromium.launch({ executablePath: EXE, headless: true });
async function run(answer, act = null, fresh = 0) {   // fresh: a phone nobody has played on yet, watched for so many ms, its loading screen as a player sees it
  const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
  const errors = []; page.on('pageerror', e => errors.push(e.message));
  if (!fresh) await page.addInitScript(() => {     // a player past the first lessons: the game opens on its menus
    if (localStorage.getItem('badchem-alpha2')) return;
    const ob = { v: 5, step: 'done', got: true, won: 5, opened: 5, chest: 0, old: false, mats: { Na: 24, Cl: 16, Si: 6, O: 12, H: 20, F: 4, C: 10, Ag: 4 },
      copies: { spear: 6, wall: 1, crawler: 2, hand: 2 }, lvl: { spear: 3, wall: 2, crawler: 2, hand: 1 }, own: { spear: 1, wall: 1, crawler: 1, hand: 1 }, bp: {} };
    localStorage.setItem('badchem-alpha2', JSON.stringify({ rec: { w: 3, l: 1 }, muted: true, name: '', ob, sv: 2, pro: { tutorial: true, tutorialPaid: true, labMax: 1, coins: 500, claimed: { lab1: 1 } } }));
  });
  await page.addInitScript(answer => {
    window.__calls = [];
    const call = (n, r, ms = 0) => o => { window.__calls.push([n, o || null, performance.now()]); return new Promise(ok => setTimeout(() => ok(r), ms)); };
    const WebUpdate = { ready: call('ready', {}), check: call('check', answer, answer.delay || 0), apply: call('apply', undefined), info: call('info', answer.info || { running: 'built-in', next: '' }) };
    window.LF_APP = { web: 'aaaaaaaaaaaa', time: 1700000000 };
    window.Capacitor = { isNativePlatform: () => true, getPlatform: () => 'ios', PluginHeaders: [{ name: 'WebUpdate' }, { name: 'App' }], Plugins: { WebUpdate, App: { addListener: (n, f) => { (window.__app = window.__app || []).push([n, f]); return Promise.resolve({ remove() {} }); } } } };
    window.__active = []; addEventListener('lf-active', e => window.__active.push(e.detail));
  }, answer);
  // in the app it's a <script> in the page (tools/app/build-web.mjs); here it runs as soon as the page's elements exist
  if (!fresh) await page.addInitScript(src => document.addEventListener('DOMContentLoaded', () => (0, eval)(src), { once: true }),
    fs.readFileSync(path.join(ROOT, 'js/app/native.js'), 'utf8'));
  else await page.route('**/index.html*', r => r.fulfill({ contentType: 'text/html; charset=utf-8', body: fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8').replace(/<script src="js\/config\.js/, m => '<script src="js/app/native.js"></script>\n' + m) }));   // (where the app has it: whether anyone has played here is asked before the game writes its first save)
  await page.goto(pathToFileURL(path.join(ROOT, 'index.html')).href + (fresh ? '?boot' : ''));
  await page.waitForTimeout(fresh || 3000);    // open, and played a while: the launch check has long answered
  const open = await page.evaluate(() => window.__calls.length);
  const boot = await page.evaluate(() => !!document.querySelector('#boot:not(.out)'));
  const menu = await page.evaluate(() => !document.getElementById('shell').hidden);
  if (act) { await page.evaluate(act); await page.waitForTimeout(400); }
  const calls = await page.evaluate(() => window.__calls), loaded = await page.evaluate(() => performance.getEntriesByType('navigation')[0].loadEventStart);
  await page.close();
  return { calls, errors, open, menu, loaded, boot };
}
// leaving the app: the page is hidden (from a battle: the menus hidden first)
const leave = () => { Object.defineProperty(document, 'visibilityState', { value: 'hidden', configurable: true }); document.dispatchEvent(new Event('visibilitychange')); };
const back = (min, battle) => `(() => { if (${!!battle}) document.getElementById('shell').hidden = true;
  const see = v => { Object.defineProperty(document, 'visibilityState', { value: v, configurable: true }); document.dispatchEvent(new Event('visibilitychange')); };
  see('hidden'); const now = Date.now; Date.now = () => now() + ${min} * 60000; see('visible'); })()`;   // away for min minutes
{ const { calls, errors } = await run({ status: 'none', info: { running: 'aaaaaaaaaaaa', next: 'dddddddddddd' } });
  const names = calls.map(c => c[0]);
  check('a copy downloaded last time goes in as the page starts, before the game has loaded', names[0] === 'info' && names[1] === 'apply' && calls[1][1].version === 'dddddddddddd', names);
  check('...and the copy on its way out neither confirms itself nor looks for updates', !names.includes('ready') && !names.includes('check'), names);
  check('no page errors', !errors.length, errors); }
{ const { calls, errors, open, menu, loaded } = await run({ status: 'ready', version: 'bbbbbbbbbbbb' }, leave);
  check('(the game is open on its menus)', menu);
  const names = calls.map(c => c[0]), at = calls.slice(0, open).map(c => c[0]);
  check('the game confirms the copy it started from', names.includes('ready') && names.indexOf('ready') < names.indexOf('check'), names);
  check('...as soon as the game is up, before its last pictures are in', calls.find(c => c[0] === 'ready')[2] < loaded, { ready: Math.round(calls.find(c => c[0] === 'ready')[2]), loaded: Math.round(loaded) });
  check('it asks with its own time', calls.some(c => c[0] === 'check' && c[1].current === 1700000000));
  check('an update found while the app is open never switches in front of you', at.includes('check') && !at.includes('apply'), at);
  check('...nor as you leave the app: closed or frozen mid-switch, a good copy would be blocked', !names.includes('apply'), names);
  check('no page errors', !errors.length, errors); }
{ const five = maker => `(() => { ${maker ? "LFProgress.pro.skins.push('dev');" : ''} for (let i = 0; i < 6; i++) document.body.dispatchEvent(new PointerEvent('pointerdown', { bubbles: true, clientX: 30, clientY: 40 })); window.__calls.push(['dev', localStorage.getItem((LF_CONFIG.dev && LF_CONFIG.dev.key) || 'badchem-alpha2.dev')]); })()`;
  const dev = r => (r.calls.find(c => c[0] === 'dev') || [])[1], [a, b] = await Promise.all([run({ status: 'none' }, five(false)), run({ status: 'none' }, five(true))]);
  check('taps in the top left corner: developer tools for the game\'s maker, nothing for a player', dev(a) === null && dev(b) === '1', [dev(a), dev(b)]); }
{ const { calls } = await run({ status: 'ready', version: 'cccccccccccc' }, back(2));
  check('back after 2 minutes: nothing switches', calls.some(c => c[0] === 'check') && !calls.some(c => c[0] === 'apply'), calls.map(c => c[0])); }
{ const { calls } = await run({ status: 'ready', version: 'cccccccccccc' }, back(11));
  check('back on a menu after 11 minutes: the downloaded copy goes in, once', calls.filter(c => c[0] === 'apply' && c[1].version === 'cccccccccccc').length === 1, calls.map(c => c[0])); }
{ const { calls } = await run({ status: 'ready', version: 'cccccccccccc' }, back(11, true));
  check('back in a battle after 11 minutes: nothing switches (it waits for the next start)', calls.some(c => c[0] === 'check') && !calls.some(c => c[0] === 'apply'), calls.map(c => c[0])); }
// the very first start of a fresh install: its built-in game is as old as its TestFlight build
{ const { calls, boot } = await run({ status: 'ready', version: 'eeeeeeeeeeee', delay: 5000 }, null, 4000);
  check('a fresh install\'s first start: the loading screen waits for today\'s game', boot && calls.some(c => c[0] === 'check') && !calls.some(c => c[0] === 'apply'), calls.map(c => c[0])); }
{ const { calls } = await run({ status: 'ready', version: 'eeeeeeeeeeee', delay: 5000 }, null, 12000);
  check('...and goes straight into it', calls.filter(c => c[0] === 'apply' && c[1].version === 'eeeeeeeeeeee').length === 1, calls.map(c => c[0])); }
{ const { calls, boot, errors } = await run({ status: 'none', delay: 1000 }, null, 14000);
  check('...or, with nothing newer, into the one it has', !boot && !calls.some(c => c[0] === 'apply') && calls.some(c => c[0] === 'ready') && !errors.length, [calls.map(c => c[0]), errors]); }
{ const { calls, boot } = await run({ status: 'ready', version: 'eeeeeeeeeeee', delay: 60000 }, null, 40000);
  check('...and a slow line is waited for 25 seconds, no more: that game goes in at the next start', !boot && !calls.some(c => c[0] === 'apply'), calls.map(c => c[0])); }
{ const { calls } = await run({ status: 'none' }, back(11));
  check('no update: nothing switches', !calls.some(c => c[0] === 'apply'), calls.map(c => c[0])); }
{ const { calls } = await run({ status: 'failed', error: 'badSignature' }, back(11));
  check('a refused update: nothing switches', !calls.some(c => c[0] === 'apply')); }
{ const { calls, errors } = await run({ status: 'none' }, () => {   // iOS tells the app: no longer the one in use, then in use again
    for (const on of [false, true]) for (const [n, f] of window.__app || []) if (n === 'appStateChange') f({ isActive: on });
    window.__calls.push(['active', window.__active.slice()]); });
  const said = (calls.find(c => c[0] === 'active') || [])[1];
  check('starting to leave the app, and back: the game is told at once (it goes silent: tests/music)', JSON.stringify(said) === '[false,true]', said);
  check('no page errors', !errors.length, errors); }
await browser.close();

fs.rmSync(TMP, { recursive: true, force: true });
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
