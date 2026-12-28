// The game on a phone, before it is on `main`: serves the game from this folder to anything on the same Wi-Fi, and says the address to open.
//   npm run phone        (or: node tools/phone.mjs [--port 8080])
// It sends the game as it is in the folder now, so a change is there on the next reload. Only the game itself (index.html, js, css, media) is served.
// Videos are sent in the pieces an iPhone asks for (Safari plays none without it, which is why python's http.server won't do). The page also gets what makes
// it open full screen, under its own name, once it is added to the Home Screen.
import fs from 'fs';
import http from 'http';
import os from 'os';
import path from 'path';
import zlib from 'zlib';
import {fileURLToPath} from 'url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), i = process.argv.indexOf('--port'), PORT = i > 0 ? +process.argv[i + 1] : 8080;
const ICON = path.join(ROOT, 'ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png');
const TYPES = {html: 'text/html; charset=utf-8', js: 'text/javascript; charset=utf-8', mjs: 'text/javascript; charset=utf-8', css: 'text/css; charset=utf-8', json: 'application/json', svg: 'image/svg+xml', webp: 'image/webp', png: 'image/png', jpg: 'image/jpeg',
  mp4: 'video/mp4', webm: 'video/webm', mp3: 'audio/mpeg', m4a: 'audio/mp4', wav: 'audio/wav', ogg: 'audio/ogg', woff2: 'font/woff2', wasm: 'application/wasm', glb: 'model/gltf-binary'};
const HEAD = '<meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="black-translucent"><meta name="apple-mobile-web-app-title" content="Bad Chemistry"><link rel="apple-touch-icon" href="/phone-icon.png">';
const zipped = new Map();              // file: {at, body}: packed once, again when it changes

function send(req, res) {
  let p; try { p = decodeURIComponent(new URL(req.url, 'http://x').pathname); } catch (err) { p = ''; }
  if (p === '/') p = '/index.html';
  const file = p === '/phone-icon.png' ? ICON : path.join(ROOT, path.normalize(p)), rel = path.relative(ROOT, file), ok = p === '/phone-icon.png' || rel === 'index.html' || /^(js|css|media)\//.test(rel);
  let st = null; try { st = ok && fs.statSync(file); } catch (err) {}
  if (!st || !st.isFile() || !/^(GET|HEAD)$/.test(req.method)) { res.writeHead(404, {'content-type': 'text/plain'}); return res.end('Not here'); }
  const ext = path.extname(file).slice(1).toLowerCase(), h = {'content-type': TYPES[ext] || 'application/octet-stream', 'cache-control': 'no-cache', etag: `"${st.size.toString(36)}-${st.mtimeMs.toString(36)}"`};
  if (req.headers['if-none-match'] === h.etag) { res.writeHead(304, h); return res.end(); }
  if (/^(html|js|css|json|svg)$/.test(ext) && /\bgzip\b/.test(req.headers['accept-encoding'] || '')) {
    let z = zipped.get(file); if (!z || z.at !== st.mtimeMs) { let b = fs.readFileSync(file); if (rel === 'index.html') b = Buffer.from(b.toString('utf8').replace('<head>', '<head>' + HEAD)); zipped.set(file, z = {at: st.mtimeMs, body: zlib.gzipSync(b, {level: 5})}); }
    res.writeHead(200, Object.assign(h, {'content-encoding': 'gzip', 'content-length': z.body.length, vary: 'accept-encoding'})); return res.end(req.method === 'HEAD' ? undefined : z.body);
  }
  const m = /^bytes=(\d*)-(\d*)$/.exec(req.headers.range || ''); let a = 0, b = st.size - 1, code = 200; h['accept-ranges'] = 'bytes';
  if (m && (m[1] || m[2])) {
    if (m[1]) { a = +m[1]; if (m[2]) b = Math.min(b, +m[2]); } else a = Math.max(0, st.size - +m[2]);
    if (a > b) { res.writeHead(416, {'content-range': `bytes */${st.size}`}); return res.end(); }
    code = 206; h['content-range'] = `bytes ${a}-${b}/${st.size}`;
  }
  h['content-length'] = b - a + 1; res.writeHead(code, h); if (req.method === 'HEAD' || !st.size) return res.end();
  const s = fs.createReadStream(file, {start: a, end: b}); s.on('error', () => res.destroy()); res.on('close', () => s.destroy()); s.pipe(res);
}
http.createServer(send).on('error', e => { console.error(e.code === 'EADDRINUSE' ? `Port ${PORT} is taken: node tools/phone.mjs --port ${PORT + 1}` : e.message); process.exit(1); }).listen(PORT, '0.0.0.0', () => {
  const ip = Object.values(os.networkInterfaces()).flat().filter(n => n.family === 'IPv4' && !n.internal).map(n => n.address);
  console.log('Bad Chemistry, for a phone on the same Wi-Fi:\n' + ip.map(a => `  http://${a}:${PORT}`).join('\n') + '\n(it stops when this is closed, or the Mac sleeps)');
});
