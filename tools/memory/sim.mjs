// How much memory the game takes on a phone, step by step, measured in a hidden iOS simulator (never a window): iOS ends the game's page at 2,048 MB, which
// is what the owner's crashes were (2026-12-14, -16, -20). It plays rounds as a person does (FIGHT, the match, the film, the results, Home), then goes
// through the tabs, and at every step asks the Mac what the page's process holds, by kind.
//   node tools/memory/sim.mjs [rounds=4] [--root dir] [--device "iPhone 16 Pro Max"] [--plan rounds,tabs] [--out dir]   (plans: rounds, tabs, tabs2, screens, screens2, menus, snap, raw)
// The simulator's own numbers are not the phone's (its WebGL lives in another process), but they rise and fall with it: compare two versions of the game.
// --hold keeps the simulator at the end (tools/memory/inspect.py looks inside it); --stacks has every block of memory logged with who asked for it (slow), and 'snap' in the plan writes them all down once iOS has had the page tidy up, 'raw' as they are (snap1.txt, snap2.txt: compare with tools/memory/grew.py).
// --light leaves the 3D contexts alone but for counting them (no sizes: whatever keeps one alive is the game then, not this).
// The server is off, the sound silent.
import http from 'http'; import fs from 'fs'; import os from 'os'; import path from 'path'; import { execFileSync, execFile } from 'child_process';
const HERE = new URL('.', import.meta.url).pathname, arg = (n, d) => { const i = process.argv.indexOf('--' + n); return i < 0 ? d : process.argv[i + 1]; };
const ROUNDS = +process.argv[2] || 4, ROOT = path.resolve(arg('root', path.join(HERE, '../..'))), DEV = arg('device', 'iPhone 16 Pro Max'), PLAN = arg('plan', 'rounds,tabs'), OUT = arg('out', fs.mkdtempSync(path.join(os.tmpdir(), 'lf-mem-'))), PORT = +arg('port', 8700 + process.pid % 900);
const sh = (c, a, o = {}) => execFileSync(c, a, { encoding: 'utf8', stdio: ['ignore', 'pipe', 'pipe'], maxBuffer: 1 << 28, ...o }), T = { html: 'text/html', js: 'text/javascript', mjs: 'text/javascript', css: 'text/css', webp: 'image/webp', png: 'image/png', json: 'application/json', woff2: 'font/woff2', mp4: 'video/mp4', mp3: 'audio/mpeg', m4a: 'audio/mp4', svg: 'image/svg+xml' };
fs.mkdirSync(OUT, { recursive: true });
const type = JSON.parse(sh('xcrun', ['simctl', 'list', 'devicetypes', '-j'])).devicetypes.find(d => d.name === DEV).identifier, run = JSON.parse(sh('xcrun', ['simctl', 'list', 'runtimes', '-j'])).runtimes.filter(r => r.isAvailable && /iOS/.test(r.identifier)).pop().identifier;
const U = sh('xcrun', ['simctl', 'create', 'lf-memory-' + process.pid, type, run]).trim(); let done = false;
const end = code => { if (done) return; done = true; try { sh('xcrun', ['simctl', 'shutdown', U]); } catch (e) {} try { sh('xcrun', ['simctl', 'delete', U]); } catch (e) {} process.exit(code); };
process.on('SIGINT', () => end(1)); process.on('SIGTERM', () => end(1));
const rows = [], MB = s => { const m = /([\d.]+)\s*(KB|MB|GB|B)/.exec(s); return m ? +m[1] * { B: 1 / 1048576, KB: 1 / 1024, MB: 1, GB: 1024 }[m[2]] : 0; };
function pids() {                    // this simulator's own page processes
  const ps = sh('ps', ['-axo', 'pid=,ppid=,command=']).split('\n').map(l => /^\s*(\d+)\s+(\d+)\s+(.*)$/.exec(l)).filter(Boolean), boss = ps.find(p => /launchd_sim/.test(p[3]) && p[3].includes(U)); if (!boss) return [];
  return ps.filter(p => p[2] === boss[1] && /WebKit\.(WebContent|GPU)|WebContentExtension|GPUExtension/.test(p[3])).map(p => ({ pid: p[1], kind: /GPU/.test(p[3]) ? 'gpu' : 'page' }));
}
function surfaces(pid) {            // the pictures the page has in graphics memory (every layer, every canvas), in MB: on a phone they count as the page's own. Not those iOS may take back (V)
  let t = ''; try { t = sh('vmmap', ['-w', pid]); } catch (e) { return { mb: 0, n: 0, big: [] }; } const L = [];
  for (const l of t.split('\n')) { const m = /^IOSurface\s+\S+\s+\[\s*([\d.]+[KMG])\s+([\d.]+[KMG])\s+([\d.]+[KMG])\s+([\d.]+[KMG])\](.*)$/.exec(l); if (m) L.push({ mb: parseFloat(m[1]) * { K: 1 / 1024, M: 1, G: 1024 }[m[1].slice(-1)], v: /PURGE=V/.test(m[5]), s: m[5].trim() }); }
  const on = L.filter(s => !s.v); return { mb: on.reduce((a, s) => a + s.mb, 0), n: on.length, big: on.sort((a, b) => b.mb - a.mb) };
}
// the most the page itself held between two steps, looked at every second or so
let top = 0, asking = false;
setInterval(() => { if (asking || done) return; let p; try { p = pids().filter(q => q.kind === 'page'); } catch (e) { return; } if (!p.length) return; asking = true; let n = p.length; for (const q of p) execFile('footprint', [q.pid], { encoding: 'utf8' }, (e, t) => { const f = MB((/Footprint:\s*([\d.]+ [KMG]?B)/.exec(t || '') || [])[1] || ''); top = Math.max(top, Math.round(f)); if (!--n) asking = false; }); }, 1200);
function weigh(name, extra) {
  const r = { name, ...extra, page: 0, gpu: 0, kinds: {}, gkinds: {} };
  for (const p of pids()) { let t = ''; try { t = sh('footprint', [p.pid]); } catch (e) { continue; }
    const f = MB((/phys_footprint:\s*([\d.]+ [KMG]?B)/.exec(t) || /Footprint:\s*([\d.]+ [KMG]?B)/.exec(t) || [])[1] || ''); if (p.kind === 'page' && f < r.page) continue; if (p.kind === 'page') { r.page = f; r.pid = p.pid; } else { r.gpu += f; const S = surfaces(p.pid); r.surf = Math.round(S.mb); r.nsurf = S.n; fs.writeFileSync(path.join(OUT, `${String(rows.length).padStart(2, '0')}-${name}-surfaces.txt`), S.big.map(s => s.mb.toFixed(2) + ' ' + s.s).join('\n')); }
    fs.writeFileSync(path.join(OUT, `${String(rows.length).padStart(2, '0')}-${name}-${p.kind}.txt`), t);
    const into = p.kind === 'page' ? r.kinds : r.gkinds; for (const l of t.split('\n')) { const m = /^\s*([\d.]+ [KMG]?B)\s+([\d.]+ [KMG]?B)\s+([\d.]+ [KMG]?B)\s+\d+\s+(.+)$/.exec(l); if (m && MB(m[1]) >= 8 && m[4].trim() !== 'TOTAL') into[m[4].trim()] = Math.round(MB(m[1])); } }
  r.gl = extra && extra.js && extra.js.gl ? extra.js.gl.reduce((a, g) => a + g[1], 0) : 0; r.all = Math.round(r.page + (r.surf || 0) + r.gl); r.peakPage = Math.max(top, Math.round(r.page)); top = 0; rows.push(r); console.log(name.padEnd(22), 'ALL', String(r.all).padStart(5), '= page', String(Math.round(r.page)).padStart(5), 'MB  gpu', String(Math.round(r.gpu)).padStart(4), ' surfaces', String(r.surf || 0).padStart(4), 'in', r.nsurf || 0, ' 3D', String(r.gl).padStart(4), ' most since: page', String(r.peakPage).padStart(5), '3D', String(extra && extra.peak3d || 0).padStart(4), `(${extra && extra.peakIs || ''})`, extra && extra.ctx ? `contexts ${extra.ctx.alive}, ${extra.ctx.lost} of them let go, ${extra.ctx.made} made${extra.ctx.taken.length ? ', TAKEN BY SAFARI: ' + JSON.stringify(extra.ctx.taken) : ''}` : '', ' ', JSON.stringify(r.kinds), '| gpu', JSON.stringify(r.gkinds), extra && extra.js ? JSON.stringify(extra.js) : ''); fs.writeFileSync(path.join(OUT, 'rows.json'), JSON.stringify(rows, null, 1));
}
const head = fs.readFileSync(path.join(HERE, 'before.js'), 'utf8'), tail = fs.readFileSync(path.join(HERE, 'driver.js'), 'utf8');
const srv = http.createServer((q, r) => {
  const u = new URL(q.url, 'http://x'), f = decodeURIComponent(u.pathname);
  if (f === '/__say') { let b = ''; q.on('data', d => b += d); q.on('end', () => { const m = JSON.parse(b); if (m.snap) { const pg = { pid: rows[rows.length - 1].pid };   // (the game's own page, not the spare Safari keeps ready)
    try { const f = fs.openSync(path.join(OUT, 'snap' + m.snap + '.txt'), 'w'); try { execFileSync('malloc_history', [pg.pid, '-allBySize'], { stdio: ['ignore', f, 'ignore'] }); } finally { fs.closeSync(f); } } catch (e) { console.log('no snapshot:', String(e.message).slice(0, 200)); } } if (m.low) { try { sh('xcrun', ['simctl', 'spawn', U, 'notifyutil', '-p', 'org.WebKit.lowMemory']); } catch (e) { console.log('no low-memory signal', String(e.stderr || e).slice(0, 200)); } } if (m.mark) weigh(m.mark, { js: m.js, ctx: m.ctx, peak3d: m.peak3d, peakIs: m.peakIs }); else console.log('  ', b.slice(0, 600)); if (m.shot) try { sh('xcrun', ['simctl', 'io', U, 'screenshot', path.join(OUT, m.shot + '.png')]); } catch (e) {} r.end('ok'); if (m.done && !process.argv.includes('--hold')) end(m.err ? 1 : 0); }); return; }
  const p = path.join(ROOT, f === '/' ? 'index.html' : f); if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) { r.statusCode = 404; return r.end(); }
  r.setHeader('content-type', T[path.extname(p).slice(1)] || 'application/octet-stream'); r.setHeader('cache-control', 'no-store'); let b = fs.readFileSync(p);
  if (p === path.join(ROOT, 'index.html')) b = Buffer.from(b.toString().replace('<head>', `<head><script>window.__PLAN=${JSON.stringify({ rounds: ROUNDS, plan: PLAN.split(','), low: process.argv.includes('--low'), light: process.argv.includes('--light') })};${head}</script>`).replace(/<\/body>(?![\s\S]*<\/body>)/, `<script>${tail}</script></body>`));
  const m = /bytes=(\d+)-(\d*)/.exec(q.headers.range || ''); if (m) { const a = +m[1], z = m[2] ? +m[2] : b.length - 1; r.statusCode = 206; r.setHeader('content-range', `bytes ${a}-${z}/${b.length}`); b = b.subarray(a, z + 1); } r.end(b);
}).listen(PORT, '127.0.0.1', () => { console.log('simulator', U, 'pictures and details in', OUT); sh('xcrun', ['simctl', 'boot', U]); sh('xcrun', ['simctl', 'bootstatus', U, '-b']); if (process.argv.includes('--stacks')) for (const [k, v] of [['Malloc', '1'], ['MallocStackLogging', '1'], ['__XPC_Malloc', '1'], ['__XPC_MallocStackLogging', '1']]) sh('xcrun', ['simctl', 'spawn', U, 'launchctl', 'setenv', k, v]); sh('xcrun', ['simctl', 'openurl', U, `http://localhost:${PORT}/?frame=0`]); });
setTimeout(() => { console.log('took too long'); end(1); }, (+arg('minutes', 20)) * 60000);
