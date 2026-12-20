// The game's maker's own last drawings (js/core/drawn.js), from the iPhone plugged into this Mac, each read again with the reader as it is now:
//   node tools/strokes/mine.mjs            copy them from the phone, add the new ones to the collection, list them and draw the sheet
//   node tools/strokes/mine.mjs --kept     no phone: the collection as it is
// The collection and the sheet stay in ~/.lab-fighters (drawings.json, drawings.svg): never in the repo, which is public. Nothing opens or changes on the phone.
// The phone's storage comes as one database that also holds the key to the account. Only 'lf.drawn' is ever read out of it, and the copy is deleted at once.
// What was MEANT the phone can't know. A drawing that made nothing, or could have been what came within AGAIN seconds after it, is marked "again?": the last one
// of such a run is usually what all of them were. Look at the sheet, then teach what was missed in hands.mjs and train (train.mjs).
import { execFileSync } from 'child_process';
import fs from 'fs'; import os from 'os'; import path from 'path'; import vm from 'vm';
const DIR = process.env.DRAWINGS_DIR || path.join(os.homedir(), '.lab-fighters'), KEPT = path.join(DIR, 'drawings.json'), SHEET = path.join(DIR, 'drawings.svg'), APP = 'com.joshuaneely.labfighters', KEY = 'lf.drawn', AGAIN = 5;
const ROOT = new URL('../..', import.meta.url).pathname, stop = s => { console.log(s); process.exit(1); };

export function fromStore(file) {   // the drawings in a copy of the phone's storage ([] when there are none): WebKit keeps its values in UTF-16
  const hex = execFileSync('sqlite3', [file, `select hex(value) from ItemTable where key='${KEY}'`], { encoding: 'utf8' }).trim();
  try { const l = JSON.parse(Buffer.from(hex, 'hex').toString('utf16le') || '[]'); return Array.isArray(l) ? l : []; } catch (err) { return []; }
}
function fromPhone() {
  const ctl = (...a) => execFileSync('xcrun', ['devicectl', ...a], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], timeout: 90000 }), at = ['--domain-type', 'appDataContainer', '--domain-identifier', APP];
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'lf-drawn-')); fs.chmodSync(dir, 0o700);
  try {
    const info = path.join(dir, 'devices.json'); ctl('list', 'devices', '--json-output', info);
    const ids = JSON.parse(fs.readFileSync(info, 'utf8')).result.devices.filter(d => (d.hardwareProperties || {}).reality === 'physical' && (d.hardwareProperties || {}).platform === 'iOS').map(d => d.hardwareProperties.udid);
    let found = null;
    for (const id of ids) {
      let list = ''; try { list = ctl('device', 'info', 'files', '--device', id, ...at, '--subdirectory', 'Library/WebKit'); } catch (err) { continue; }   // (asleep, away, or without the app)
      for (const m of list.matchAll(/^\s*(\S+LocalStorage\/localstorage\.sqlite3)\s/gm)) {
        const to = fs.mkdtempSync(path.join(dir, 'db-'));
        for (const end of ['', '-wal', '-shm']) try { ctl('device', 'copy', 'from', '--device', id, ...at, '--source', 'Library/WebKit/' + m[1] + end, '--destination', path.join(to, 'store.sqlite3' + end)); } catch (err) { if (!end) throw err; }
        const l = fromStore(path.join(to, 'store.sqlite3')); found = (found || []).concat(l);
      }
    }
    return found;
  } finally { fs.rmSync(dir, { recursive: true, force: true }); }
}

export function replay(all) {        // each drawing (one stroke, or the two that were read together) with what the reader says now
  const R = globalThis.LFStrokes, pts = e => Array.from({ length: e.s.length / 2 }, (_, i) => ({ x: e.s[2 * i] / 2, y: e.s[2 * i + 1] / 2 })), out = [];
  for (const e of all) {
    const how = { can: e.can && (k => e.can.includes(k)), soon: k => (e.soon || []).includes(k) }, was = out[out.length - 1];
    if (e.two && was && was.then === 'half') { const g = R.two(was.strokes[0], pts(e), how) || { card: null, p: 0 }; Object.assign(was, { strokes: [was.strokes[0], pts(e)], then: e.r, now: g.card, p: g.p, end: e.t }); continue; }
    const g = R.read([pts(e)], how); out.push({ t: e.t, end: e.t, m: e.m || '', strokes: [pts(e)], then: e.r, now: g.card || (g.as === 'line' ? 'half' : null), p: g.p, as: g.as });
  }
  // drawn again: the next one came at once, and this one made nothing, or looked a little like what the next one was
  out.forEach((d, i) => { const n = out[i + 1]; d.again = !!n && n.t - d.end < AGAIN * 1000 && n.then !== d.then && R.KINDS.includes(n.then) && (!R.KINDS.includes(d.then) || R.odds(d.strokes)[n.then] >= 0.05); });
  return out;
}
function sheet(L) {                  // all of them on one page: what it was read as when it was drawn, and what it would be now
  const S = 150, N = 8, esc = s => String(s).replace(/[<&]/g, c => c === '<' ? '&lt;' : '&amp;');
  const cell = (d, i) => { const a = d.strokes.flat(), x0 = Math.min(...a.map(q => q.x)), x1 = Math.max(...a.map(q => q.x)), y0 = Math.min(...a.map(q => q.y)), y1 = Math.max(...a.map(q => q.y)), k = 90 / Math.max(x1 - x0, y1 - y0, 1), X = (i % N) * S, Y = Math.floor(i / N) * S, ok = globalThis.LFStrokes.KINDS.includes(d.then);
    return `<g transform="translate(${X},${Y})"><rect width="${S - 4}" height="${S - 4}" fill="${d.again ? '#fff1d6' : '#f4f4f6'}"/>${d.strokes.map((s, j) => `<polyline fill="none" stroke="${j ? '#d4367c' : '#23252e'}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" points="${s.map(q => `${((q.x - (x0 + x1) / 2) * k + S / 2).toFixed(1)},${((q.y - (y0 + y1) / 2) * k + 56).toFixed(1)}`).join(' ')}"/><circle cx="${((s[0].x - (x0 + x1) / 2) * k + S / 2).toFixed(1)}" cy="${((s[0].y - (y0 + y1) / 2) * k + 56).toFixed(1)}" r="4" fill="#1a9c5b"/>`).join('')}<text x="6" y="122" font-size="12" fill="${ok ? '#23252e' : '#b3261e'}">${i + 1} ${esc(d.then)}</text><text x="6" y="138" font-size="11" fill="#666">now ${esc(d.now || 'nothing')} ${Math.round(100 * d.p)}%</text></g>`; };
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${N * S}" height="${Math.ceil(L.length / N) * S}" font-family="Helvetica, Arial, sans-serif"><rect width="100%" height="100%" fill="#fff"/>${L.map(cell).join('')}</svg>`;
}
export function merge(kept, fresh) { const by = new Map(kept.concat(fresh).map(e => [e.t + ':' + e.s.length, e])); return [...by.values()].sort((a, b) => a.t - b.t); }

if (process.argv[1] && fs.realpathSync(process.argv[1]) === fs.realpathSync(new URL(import.meta.url).pathname)) {
  for (const f of ['strokes-net', 'strokes']) vm.runInThisContext(fs.readFileSync(path.join(ROOT, 'js/core', f + '.js'), 'utf8'));
  let kept = []; try { kept = JSON.parse(fs.readFileSync(KEPT, 'utf8')); } catch (err) {}
  if (!process.argv.includes('--kept')) {
    let got; try { got = fromPhone(); } catch (err) { stop("The phone couldn't be read: " + String(err.stderr || err.message).trim().split('\n')[0]); }
    if (!got) stop('No iPhone with the game on it can be reached: plug it in and unlock it.');
    const n = kept.length; kept = merge(kept, got); console.log(`${got.length} strokes on the phone, ${kept.length - n} of them new`);
    if (kept.length > n) { fs.mkdirSync(DIR, { recursive: true, mode: 0o700 }); fs.writeFileSync(KEPT, JSON.stringify(kept), { mode: 0o600 }); }
  }
  if (!kept.length) stop('No drawings yet: they are kept from the first match played with this version of the game.');
  const L = replay(kept); for (const [i, d] of L.entries()) console.log(String(i + 1).padStart(4), new Date(d.t).toISOString().slice(0, 19).replace('T', ' '), (d.m || 'match').padEnd(8), String(d.then).padEnd(22), 'now', String(d.now || 'nothing').padEnd(9), Math.round(100 * d.p) + '%', d.again ? ' again?' : '');
  fs.writeFileSync(SHEET, sheet(L), { mode: 0o600 });
  const made = L.filter(d => LFStrokes.KINDS.includes(d.then) && d.then !== 'line' && d.then !== 'junk').length; console.log(`\n${L.length} drawings: ${made} made a construct, ${L.filter(d => d.again).length} drawn again at once as something else. The sheet: ${SHEET}`);
}
