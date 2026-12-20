// The game's own storage on the iPhones plugged into this Mac: only the values asked for, by their keys. Nothing opens or changes on the phone.
// It comes as one database that also holds the key to the account, so the copy is deleted as soon as it is read: never print or keep the rest of it.
import { execFileSync } from 'child_process';
import fs from 'fs'; import os from 'os'; import path from 'path';
const APP = 'com.joshuaneely.labfighters';

export function inStore(file, key) {   // one value in a copy of the storage (null: not there, or not JSON): WebKit keeps its values in UTF-16
  if (!/^[\w.]+$/.test(key)) throw new Error('a key: ' + key);
  const hex = execFileSync('sqlite3', [file, `select hex(value) from ItemTable where key='${key}'`], { encoding: 'utf8' }).trim();
  try { return JSON.parse(Buffer.from(hex, 'hex').toString('utf16le') || 'null'); } catch (err) { return null; }
}
export function onPhone(keys) {        // [{key: value}], one for each copy of the game found; null: no iPhone with it can be reached
  const ctl = (...a) => execFileSync('xcrun', ['devicectl', ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 90000 }), at = ['--domain-type', 'appDataContainer', '--domain-identifier', APP];
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lf-store-')); fs.chmodSync(dir, 0o700);
  try {
    const info = path.join(dir, 'devices.json'); ctl('list', 'devices', '--json-output', info);
    const ids = JSON.parse(fs.readFileSync(info, 'utf8')).result.devices.filter(d => (d.hardwareProperties || {}).reality === 'physical' && (d.hardwareProperties || {}).platform === 'iOS').map(d => d.hardwareProperties.udid);
    let found = null;
    for (const id of ids) {
      let list = ''; try { list = ctl('device', 'info', 'files', '--device', id, ...at, '--subdirectory', 'Library/WebKit'); } catch (err) { continue; }   // (asleep, away, or without the app)
      for (const m of list.matchAll(/^\s*(\S+LocalStorage\/localstorage\.sqlite3)\s/gm)) {
        const to = fs.mkdtempSync(path.join(dir, 'db-')), db = path.join(to, 'store.sqlite3');
        for (const end of ['', '-wal', '-shm']) try { ctl('device', 'copy', 'from', '--device', id, ...at, '--source', 'Library/WebKit/' + m[1] + end, '--destination', db + end); } catch (err) { if (!end) throw err; }
        (found = found || []).push(Object.fromEntries(keys.map(k => [k, inStore(db, k)])));
      }
    }
    return found;
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}
