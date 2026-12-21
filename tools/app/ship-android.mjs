// Builds the Android app: npm run android:apk
// GitHub does this by itself when something of the app's own changes on main (.github/workflows/android-app.yml) and puts it on the
// "android-app" release, where phones get it. Game changes reach the app without a new build, as on the iPhone (js/app/native.js).
// Steps: the web bundle -> cap sync -> Gradle (release, signed) -> dist/android/bad-chemistry.apk and app.json (which build it is).
// The key: LF_ANDROID_KEY (the keystore, base64; a GitHub secret) and LF_ANDROID_KEY_PASS, or ~/.lab-fighters/android-key.jks and
// android-key.pass on the owner's Mac. Android installs a new build over an old one only if both are signed with the same key: if
// it is ever lost, every phone has to delete the app first.
//   --install     put it on the phone plugged into this Mac as well
//   --build N     use this build number (default: minutes since 1970, so every build is higher than the last)
// Needs the Android SDK (ANDROID_HOME, or ~/Library/Android/sdk) and Java 21 (JAVA_HOME, or the Mac's own list).
import fs from 'fs';
import os from 'os';
import path from 'path';
import {execFileSync} from 'child_process';
import {fileURLToPath} from 'url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const cfg = JSON.parse(fs.readFileSync(path.join(root, 'tools/app/app.json'), 'utf8'));
const has = f => process.argv.includes('--' + f);
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };

// where the SDK and Java are, for this and the tests
export function androidEnv() {
  const sdk = process.env.ANDROID_HOME || path.join(os.homedir(), 'Library/Android/sdk');
  if (!fs.existsSync(path.join(sdk, 'platforms'))) throw new Error('No Android SDK at ' + sdk + ' (README.md, "The Android app")');
  let java = process.env.JAVA_HOME;
  if (!java && process.platform === 'darwin') java = execFileSync('/usr/libexec/java_home', ['-v', '21'], {encoding: 'utf8'}).trim();
  return {...process.env, ANDROID_HOME: sdk, ...(java ? {JAVA_HOME: java} : {})};
}

function main() {
  const env = androidEnv(), run = (cmd, args, o = {}) => { console.log('\n$ ' + [cmd, ...args].join(' ')); execFileSync(cmd, args, {cwd: root, stdio: 'inherit', env, ...o}); };
  const now = new Date(), build = Number(arg('build', Math.floor(now / 60000))), day = now.toISOString().slice(2, 16).replace(/\D/g, '');
  const version = `${cfg.marketingVersion}.${day}`;   // as the iPhone's build numbers read: yyMMddHHmm
  console.log(`${cfg.appName} for Android ${version} (${build})`);

  // the owner's key
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), 'lf-android-'));
  process.on('exit', () => fs.rmSync(tmp, {recursive: true, force: true}));
  let store = path.join(os.homedir(), '.lab-fighters/android-key.jks'), pass = process.env.LF_ANDROID_KEY_PASS;
  if (process.env.LF_ANDROID_KEY) { store = path.join(tmp, 'key.jks'); fs.writeFileSync(store, Buffer.from(process.env.LF_ANDROID_KEY, 'base64'), {mode: 0o600}); }
  else if (fs.existsSync(store)) pass = fs.readFileSync(path.join(os.homedir(), '.lab-fighters/android-key.pass'), 'utf8').trim();
  if (!fs.existsSync(store) || !pass) throw new Error('No signing key (LF_ANDROID_KEY and LF_ANDROID_KEY_PASS, or ~/.lab-fighters/android-key.jks and android-key.pass)');

  // 1. the game, as the app carries it, and the native project brought up to date
  run(process.execPath, ['tools/app/build-web.mjs']);
  run('npx', ['cap', 'sync', 'android']);

  // 2. the app
  run(path.join(root, 'android/gradlew'), ['--console=plain', 'assembleRelease', `-PlfBuild=${build}`, `-PlfVersion=${version}`],
    {cwd: path.join(root, 'android'), env: {...env, LF_ANDROID_KEYSTORE: store, LF_ANDROID_KEY_PASS: pass}});
  const out = path.join(root, 'dist/android'), apk = path.join(out, 'bad-chemistry.apk');
  fs.rmSync(out, {recursive: true, force: true}); fs.mkdirSync(out, {recursive: true});
  fs.copyFileSync(path.join(root, 'android/app/build/outputs/apk/release/app-release.apk'), apk);

  // 3. it has to be signed by the owner: any other key, and no phone that has the app could take it (or open friends' links: server/src/index.js)
  const tools = path.join(env.ANDROID_HOME, 'build-tools'), newest = fs.readdirSync(tools).sort((a, b) => a.localeCompare(b, 'en', {numeric: true})).pop();
  const said = execFileSync(path.join(tools, newest, 'apksigner'), ['verify', '--print-certs', apk], {encoding: 'utf8', env});
  const cert = (said.match(/certificate SHA-256 digest: ([0-9a-f]{64})/) || [])[1];
  if (cert !== cfg.androidCert) throw new Error(`The app is signed by ${cert}, not by tools/app/app.json "androidCert"`);
  fs.writeFileSync(path.join(out, 'app.json'), JSON.stringify({build, version, runtime: cfg.runtime, web: JSON.parse(fs.readFileSync(path.join(root, cfg.webDir || 'dist/app', 'app-version.json'), 'utf8')).web}) + '\n');
  console.log(`\n${path.relative(root, apk)}: ${(fs.statSync(apk).size / 1048576).toFixed(1)} MB, version ${version}, build ${build}`);

  if (has('install')) run(path.join(env.ANDROID_HOME, 'platform-tools/adb'), ['install', '-r', apk]);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) main();
