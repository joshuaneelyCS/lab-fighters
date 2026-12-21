// The Android app's signed game updates, without a phone: tools/app/pack.mjs makes updates, and the app's own Java
// (WebUpdateCore.java, run on this computer by Gradle) has to accept the good ones and refuse every tampered one, in the same words as
// the iPhone's Swift does (tests/web-update.test.mjs). And what both apps, the build scripts and the server have to agree on.
// tests/web-update-emulator.test.mjs runs the real app. Usage: node tests/web-update-android.test.mjs   (needs the Android SDK and Java 21)
import { execFileSync } from 'child_process';
import path from 'path';
import os from 'os';
import fs from 'fs';
import crypto from 'crypto';
import zlib from 'zlib';
import { pack, unpack, manifest, sign, newKey } from '../tools/app/pack.mjs';
import { androidEnv } from '../tools/app/ship-android.mjs';

const ROOT = path.resolve(new URL('..', import.meta.url).pathname), TMP = fs.mkdtempSync(path.join(os.tmpdir(), 'lf-update-android-'));
process.on('exit', () => fs.rmSync(TMP, { recursive: true, force: true }));
let pass = 0, fail = 0;
const check = (name, ok, info = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${info !== '' ? '  — ' + (typeof info === 'string' ? info : JSON.stringify(info)) : ''}`); };
const write = (name, data) => { const p = path.join(TMP, name); fs.writeFileSync(p, data); return p; };

// ---------- a small game, packed and signed ----------
const game = path.join(TMP, 'game');
for (const [p, d] of [['index.html', '<!doctype html><title>t</title>'], ['js/a.js', 'console.log(1)'], ['css/s.css', 'body{}'], ['media/x.bin', crypto.randomBytes(200000)], ['empty.txt', '']]) {
  fs.mkdirSync(path.dirname(path.join(game, p)), { recursive: true }); fs.writeFileSync(path.join(game, p), d);
}
const key = newKey(), other = newKey(), buf = pack(game), m = manifest({ version: 'abc123def456', time: 1800000000, runtime: 1, buf }), env = sign(m, key.privatePem);
const cases = [], want = {};
const add = (name, right, envelope, packed, k = key.publicB64) => {
  const n = 'c' + cases.length, c = { name, key: k, env: write(n + '.json', envelope), dir: path.join(TMP, n + '-out') };
  if (packed) c.pack = write(n + '.lfpack', packed);
  cases.push(c); want[name] = right; return c;
};
const signed = (over, by = key) => sign(Object.assign({}, m, over), by.privatePem);
add('accepts the signed update', 'ok abc123def456 1 web-abc123def456.lfpack', env);
const good = add('unpacks it', 'ok unpacked', env, buf);
add('refuses another key\'s signature', 'refused badSignature', env, null, other.publicB64);
add('refuses an update signed by someone else', 'refused badSignature', signed({}, other));
{ const e = JSON.parse(env), mm = JSON.parse(Buffer.from(e.manifest, 'base64')); mm.size += 1; e.manifest = Buffer.from(JSON.stringify(mm)).toString('base64');
  add('refuses a manifest changed after signing', 'refused badSignature', JSON.stringify(e)); }
{ const e = JSON.parse(env); e.signature = ''; add('refuses an update without a signature', 'refused badSignature', JSON.stringify(e)); }
add('refuses what isn\'t an update at all', 'refused badEnvelope', '<html>not found</html>');
{ const t = Buffer.from(buf); t[t.length >> 1] ^= 1; add('refuses a pack changed by one bit', 'refused badChecksum', env, t); }
add('refuses a pack of another size', 'refused badSize', env, Buffer.concat([buf, Buffer.from([0])]));
add('refuses a manifest naming another file', 'refused badManifest', signed({ file: '../evil.lfpack' }));
add('refuses a version that isn\'t a plain name', 'refused badManifest', signed({ version: '../../x', file: 'web-../../x.lfpack' }));
// signed and checksummed, but malformed: nothing may be written outside the folder, and no half a game left behind
const raw = (list, extra = Buffer.alloc(0)) => zlib.deflateRawSync(Buffer.concat([Buffer.from('LFPACK1\n' + JSON.stringify(list.map(([p, b, n]) => [p, n ?? b.length])) + '\n'), ...list.map(x => x[1]), extra]));
const X = Buffer.from('x'), odd = (name, right, b) => add(name, right, signed({ size: b.length, sha256: crypto.createHash('sha256').update(b).digest('hex') }), b);
odd('refuses a path out of its folder', 'refused badPack(entry)', raw([['index.html', X], ['../escaped.txt', X]]));
odd('refuses an absolute path', 'refused badPack(entry)', raw([['index.html', X], ['/etc/x', X]]));
odd('refuses a hidden file', 'refused badPack(entry)', raw([['index.html', X], ['js/.hidden', X]]));
odd('refuses a pack naming a file twice', 'refused badPack(entry)', raw([['index.html', X], ['index.html', X]]));
odd('refuses a name that is a file and a folder', 'refused badPack(entry)', raw([['index.html', X], ['js', X], ['js/a.js', X]]));
odd('refuses a pack without index.html', 'refused badPack(no index.html)', raw([['js/a.js', X]]));
odd('refuses a pack with bytes left over', 'refused badPack(long)', raw([['index.html', X]], Buffer.from('trailing')));
odd('refuses a pack that ends early', 'refused badPack(short)', raw([['index.html', X], ['js/a.js', X, 50]]));
odd('refuses a pack cut in the middle', 'refused badPack(inflate)', buf.subarray(0, buf.length >> 1));
odd('refuses what isn\'t a pack', 'refused badPack(magic)', zlib.deflateRawSync(Buffer.from('something else altogether')));

const file = write('cases.json', JSON.stringify(cases)), genv = androidEnv();
try { execFileSync(path.join(ROOT, 'android/gradlew'), ['--console=plain', '-q', ':app:testDebugUnitTest', '-PlfCases=' + file], { cwd: path.join(ROOT, 'android'), env: genv, encoding: 'utf8', stdio: 'pipe' }); }
catch (e) { console.log(String(e.stdout).slice(-1500), String(e.stderr).slice(-3000)); }
const said = fs.existsSync(file + '.out') ? JSON.parse(fs.readFileSync(file + '.out', 'utf8')) : {};
for (const c of cases) check('Android ' + c.name, said[c.name] === want[c.name], said[c.name] || 'no answer');
check('...byte for byte', [...unpack(buf)].every(([p, b]) => { const f = path.join(good.dir, p); return fs.existsSync(f) && Buffer.compare(fs.readFileSync(f), b) === 0; }));
check('...and a refused one leaves nothing behind', cases.every(c => c === good || !fs.existsSync(c.dir)) && !fs.existsSync(path.join(TMP, 'escaped.txt')));

// ---------- both apps, the scripts and the server agree ----------
const text = p => fs.readFileSync(path.join(ROOT, p), 'utf8'), cfg = JSON.parse(text('tools/app/app.json')), java = 'android/app/src/main/java/com/joshuaneely/labfighters/';
const core = text(java + 'WebUpdateCore.java'), plugin = text(java + 'WebUpdatePlugin.java'), swift = text('ios/App/App/WebUpdateCore.swift');
const c = (s, n) => (s.match(new RegExp(`static final \\w+ ${n} = "?([^";]+)"?;`)) || [])[1];
check('the address, key and runtime are tools/app/app.json\'s, and the runtime the iPhone app\'s too', c(core, 'BASE') === cfg.updates && c(core, 'PUBLIC_KEY') === cfg.updateKey && +c(core, 'RUNTIME') === cfg.runtime && swift.includes(`static let runtime = ${cfg.runtime}\n`),
  { base: c(core, 'BASE'), runtime: c(core, 'RUNTIME') });
check('new builds of the app come from its own release', c(plugin, 'APP_BASE') === cfg.androidUpdates && /^https:\/\/github\.com\/joshuaneelyCS\/lab-fighters\/releases\/download\/android-app\/$/.test(cfg.androidUpdates));
check('only a debug build can be pointed elsewhere', (plugin.match(/getStringExtra/g) || []).length === 2 && /if \(BuildConfig\.DEBUG\) \{[^}]*LF_UPDATE_BASE[^}]*LF_UPDATE_KEY[^}]*\}/.test(plugin));
check('the server lets friends\' links open the app with this signature', text('server/src/index.js').replace(/:/g, '').toLowerCase().includes(cfg.androidCert));
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
