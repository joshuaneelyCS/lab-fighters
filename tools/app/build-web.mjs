// The app's web bundle: the game exactly as the site serves it (index.html, js/, css/, media/), plus the two app-only scripts
// (Capacitor's runtime and js/app/native.js) and a stamp saying which commit it is. The iPhone app ships one of these
// inside it, and downloads newer ones that the GitHub Action publishes from main (see .github/workflows/app-web.yml).
// Usage: node tools/app/build-web.mjs [--out dist/app] [--zip dist/web.zip --manifest dist/manifest.json --url <zip url>]
import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import {execFileSync} from 'child_process';
import {fileURLToPath} from 'url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const out = path.resolve(root, arg('out', 'dist/app'));
const cfg = JSON.parse(fs.readFileSync(path.join(root, 'tools/app/app.json'), 'utf8'));
const git = (...a) => { try { return execFileSync('git', a, {cwd: root, encoding: 'utf8'}).trim(); } catch (err) { return ''; } };

// which web build this is: the commit, and its time (the app only ever moves to a newer one)
// (LF_APP_TIME / LF_APP_MANIFEST / LF_APP_TAG: for testing the update path against a local manifest)
const sha = process.env.GITHUB_SHA || git('rev-parse', 'HEAD') || 'local';
const time = Number(process.env.LF_APP_TIME) || Number(git('log', '-1', '--format=%ct')) || Math.floor(Date.now() / 1000);
const dirty = !process.env.GITHUB_SHA && git('status', '--porcelain', '--', 'index.html', 'js', 'css', 'media') !== '';
const stamp = {web: sha.slice(0, 12) + (dirty ? '-dev' : '') + (process.env.LF_APP_TAG ? '-' + process.env.LF_APP_TAG : ''), time, built: new Date().toISOString(),
  minNative: cfg.minNative, site: cfg.site, manifest: process.env.LF_APP_MANIFEST || cfg.manifest};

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

// for the GitHub Action: the zip the app downloads, and the manifest that points at it
const zip = arg('zip'), man = arg('manifest');
if (zip) {
  const z = path.resolve(root, zip);
  fs.rmSync(z, {force: true});
  execFileSync('zip', ['-qrX', z, '.'], {cwd: out});
  const sum = crypto.createHash('sha256').update(fs.readFileSync(z)).digest('hex');
  if (man) {
    const url = arg('url'); if (!url) throw new Error('--manifest needs --url (where the zip will be)');
    fs.writeFileSync(path.resolve(root, man), JSON.stringify({version: stamp.web, time, url, checksum: sum, minNative: cfg.minNative, built: stamp.built}, null, 2) + '\n');
  }
  console.log(`zip ${path.relative(root, z)}: ${(fs.statSync(z).size / 1048576).toFixed(2)} MB, sha256 ${sum.slice(0, 16)}…`);
}
