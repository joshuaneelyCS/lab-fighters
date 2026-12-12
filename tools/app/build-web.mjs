// The app's web bundle: the game exactly as the site serves it (index.html, js/, css/, media/), plus the two app-only scripts
// (Capacitor's runtime and js/app/native.js) and a stamp saying which commit it is. The iPhone app ships one of these
// inside it, and downloads newer ones that the GitHub Action publishes from main (see .github/workflows/app-web.yml):
// with --pack, it also writes that update, signed (tools/app/pack.mjs): <dir>/web-<version>.lfpack and <dir>/update.json.
// The signing key is the PEM in LF_UPDATE_KEY (a GitHub secret) or the file --key names (~/.lab-fighters/update-key.pem).
// Usage: node tools/app/build-web.mjs [--out dist/app] [--pack dist/release [--key file]]
import fs from 'fs';
import os from 'os';
import path from 'path';
import {execFileSync} from 'child_process';
import {fileURLToPath} from 'url';
import {pack, manifest, sign, publicKeyOf} from './pack.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const out = path.resolve(root, arg('out', 'dist/app'));
const cfg = JSON.parse(fs.readFileSync(path.join(root, 'tools/app/app.json'), 'utf8'));
const git = (...a) => { try { return execFileSync('git', a, {cwd: root, encoding: 'utf8'}).trim(); } catch (err) { return ''; } };

// which web build this is: the commit, and its time (the app only ever moves to a newer one)
// (LF_APP_TIME / LF_APP_TAG: for testing updates: a later time, and a name that tells the copies apart)
const sha = process.env.GITHUB_SHA || git('rev-parse', 'HEAD') || 'local';
const time = Number(process.env.LF_APP_TIME) || Number(git('log', '-1', '--format=%ct')) || Math.floor(Date.now() / 1000);
const dirty = !process.env.GITHUB_SHA && git('status', '--porcelain', '--', 'index.html', 'js', 'css', 'media') !== '';
const stamp = {web: sha.slice(0, 12) + (dirty ? '-dev' : '') + (process.env.LF_APP_TAG ? '-' + process.env.LF_APP_TAG : ''), time, built: new Date().toISOString(),
  runtime: cfg.runtime, site: cfg.site};

fs.rmSync(out, {recursive: true, force: true});
fs.mkdirSync(out, {recursive: true});
for (const dir of ['js', 'css', 'media']) if (fs.existsSync(path.join(root, dir))) fs.cpSync(path.join(root, dir), path.join(out, dir), {recursive: true});

let html = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
const inject = `<script>window.LF_APP=${JSON.stringify(stamp)};</script>\n<script src="js/app/capacitor.js"></script>\n<script src="js/app/native.js"></script>\n`;
const at = html.search(/<script src="js\/config\.js/);   // before the game's own scripts, so the app is known to them
if (at < 0) throw new Error('index.html: no <script src="js/config.js"> to put the app scripts before');
html = html.slice(0, at) + inject + html.slice(at);
fs.writeFileSync(path.join(out, 'index.html'), html);
fs.writeFileSync(path.join(out, 'app-version.json'), JSON.stringify(stamp, null, 2) + '\n');

let size = 0;
const walk = d => { for (const f of fs.readdirSync(d, {withFileTypes: true})) { const p = path.join(d, f.name); if (f.isDirectory()) walk(p); else size += fs.statSync(p).size; } };
walk(out);
console.log(`web bundle ${stamp.web} (${new Date(time * 1000).toISOString()}): ${(size / 1048576).toFixed(2)} MB in ${path.relative(root, out)}`);

// for the GitHub Action: the update the app downloads (the pack) and update.json, signed, which points at it
const packDir = arg('pack');
if (packDir) {
  if (stamp.web.endsWith('-dev')) throw new Error('--pack: the game has uncommitted changes; an update is only made from a commit');
  const keyFile = arg('key') || path.join(os.homedir(), '.lab-fighters/update-key.pem');
  const pem = process.env.LF_UPDATE_KEY || (fs.existsSync(keyFile) ? fs.readFileSync(keyFile, 'utf8') : '');
  if (!pem) throw new Error('--pack: no signing key (LF_UPDATE_KEY, or ' + keyFile + ')');
  if (!process.env.LF_UPDATE_TEST && publicKeyOf(pem) !== cfg.updateKey) throw new Error('--pack: that key is not the one in tools/app/app.json "updateKey": the app would refuse its updates');
  const dir = path.resolve(root, packDir), buf = pack(out), m = manifest({version: stamp.web, time, runtime: cfg.runtime, buf, built: stamp.built});
  fs.mkdirSync(dir, {recursive: true});
  fs.writeFileSync(path.join(dir, m.file), buf);
  fs.writeFileSync(path.join(dir, 'update.json'), sign(m, pem));
  console.log(`update ${m.file}: ${(buf.length / 1048576).toFixed(2)} MB, runtime ${m.runtime}, sha256 ${m.sha256.slice(0, 16)}…, signed`);
}
