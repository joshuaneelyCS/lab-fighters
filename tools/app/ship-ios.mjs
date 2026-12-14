// Builds the iPhone app and uploads it to TestFlight: npm run ios:ship
// Only needed for changes to the app itself (ios/, Capacitor plugins, capacitor.config.json, the icon): game changes
// reach the app by themselves once they're on main (the GitHub Action publishes them; js/app/native.js downloads them).
// Steps: the web bundle -> cap sync -> xcodebuild archive (Release, automatic signing) -> export and upload.
// Signing and the upload use an App Store Connect API key (Admin access) when there is one: ASC_KEY_ID, ASC_ISSUER_ID and
// ASC_KEY_PATH (the .p8) in the environment, or ~/.appstoreconnect/lab-fighters.json {keyId, issuerId, keyPath}.
// Without one they use the Apple account signed in to Xcode (Settings > Accounts).
//   --no-upload   archive and export an .ipa only (ios/App/build/export), nothing sent to Apple
//   --build N     use this build number (default: the time, yyMMddHHmm, so every upload is higher than the last)
import fs from 'fs';
import os from 'os';
import path from 'path';
import {execFileSync} from 'child_process';
import {fileURLToPath} from 'url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const cfg = JSON.parse(fs.readFileSync(path.join(root, 'tools/app/app.json'), 'utf8'));
const has = f => process.argv.includes('--' + f);
const arg = (k, d) => { const i = process.argv.indexOf('--' + k); return i > 0 ? process.argv[i + 1] : d; };
const run = (cmd, args, o = {}) => { console.log('\n$ ' + [cmd, ...args].join(' ')); execFileSync(cmd, args, {cwd: root, stdio: 'inherit', ...o}); };

const d = new Date(), p2 = n => String(n).padStart(2, '0');
const build = arg('build', `${String(d.getUTCFullYear()).slice(2)}${p2(d.getUTCMonth() + 1)}${p2(d.getUTCDate())}${p2(d.getUTCHours())}${p2(d.getUTCMinutes())}`);
const upload = !has('no-upload');
const out = path.join(root, 'ios/App/build'), archive = path.join(out, 'BadChemistry.xcarchive'), exportDir = path.join(out, 'export');
console.log(`${cfg.appName} ${cfg.marketingVersion} (${build}): ${upload ? 'archive and upload to TestFlight' : 'archive and export only'}`);

// 1. the game, as the app carries it, and the native project brought up to date
run(process.execPath, ['tools/app/build-web.mjs']);
run('npx', ['cap', 'sync', 'ios']);

// 2. archive
const ascFile = path.join(os.homedir(), '.appstoreconnect/lab-fighters.json');
const ascCfg = fs.existsSync(ascFile) ? JSON.parse(fs.readFileSync(ascFile, 'utf8')) : {};
const home = p => p && p.replace(/^~(?=\/)/, os.homedir());
const asc = {id: process.env.ASC_KEY_ID || ascCfg.keyId, issuer: process.env.ASC_ISSUER_ID || ascCfg.issuerId, key: home(process.env.ASC_KEY_PATH || ascCfg.keyPath)};
const auth = asc.id && asc.issuer && asc.key
  ? ['-authenticationKeyPath', asc.key, '-authenticationKeyID', asc.id, '-authenticationKeyIssuerID', asc.issuer] : [];
console.log(auth.length ? `Signing and uploading with App Store Connect API key ${asc.id}` : 'Signing and uploading with the Apple account in Xcode');
fs.rmSync(archive, {recursive: true, force: true});
run('xcodebuild', ['-project', 'ios/App/App.xcodeproj', '-scheme', 'App', '-configuration', 'Release', '-destination', 'generic/platform=iOS',
  '-archivePath', archive, '-allowProvisioningUpdates', ...auth,
  `DEVELOPMENT_TEAM=${cfg.teamId}`, `PRODUCT_BUNDLE_IDENTIFIER=${cfg.appId}`, `MARKETING_VERSION=${cfg.marketingVersion}`, `CURRENT_PROJECT_VERSION=${build}`,
  'archive', '-quiet']);

// 3. export, and upload to App Store Connect (TestFlight)
const plist = path.join(out, 'ExportOptions.plist');
fs.writeFileSync(plist, `<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
  <key>method</key><string>app-store-connect</string>
  <key>destination</key><string>${upload ? 'upload' : 'export'}</string>
  <key>teamID</key><string>${cfg.teamId}</string>
  <key>signingStyle</key><string>automatic</string>
  <key>manageAppVersionAndBuildNumber</key><false/>
  <key>uploadSymbols</key><true/>
  <key>testFlightInternalTestingOnly</key><false/>
</dict></plist>
`);
fs.rmSync(exportDir, {recursive: true, force: true});
run('xcodebuild', ['-exportArchive', '-archivePath', archive, '-exportOptionsPlist', plist, '-exportPath', exportDir, '-allowProvisioningUpdates', ...auth]);

console.log(upload
  ? `\nUploaded build ${build}. Apple processes it for a few minutes; then it shows in App Store Connect > TestFlight, and testers get it.`
  : `\nExported to ${path.relative(root, exportDir)} (not uploaded).`);
