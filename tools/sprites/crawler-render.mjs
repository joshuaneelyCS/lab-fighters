// node spider-render.mjs <body.bin> <rig.json> <outDir> <job.json>
// Renders the rigged bug headless (SwiftShader WebGL): debug views, walk-cycle frames, chewing frames and the abdomen alone.
// job: {frames: [{name, view: 'away'|'toward'|'top'|'side', el, walk: 0..1 phase or null, chew: 0..1, part: 'body'|'abdomen'|'all', debug, px}]}
import { createRequire } from 'module'; import os from 'os'; import path from 'path'; import http from 'http'; import fs from 'fs';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const [bin, rigF, out, jobF] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const job = JSON.parse(fs.readFileSync(jobF, 'utf8'));
const page = `<!DOCTYPE html><html><body style="margin:0"><canvas id="c" width="1024" height="1024"></canvas><script>
let gl, pr, P0, I, R, nv, nt, buf = {}, NRM;
const S = 1024;
window.load = async () => {
  const b = await (await fetch('/mesh.bin')).arrayBuffer(), dv = new DataView(b); nv = dv.getUint32(0, true); nt = dv.getUint32(4, true);
  P0 = new Float32Array(b, 8, nv * 3); I = new Uint32Array(b.slice(8 + nv * 12, 8 + nv * 12 + nt * 12));
  R = await (await fetch('/rig.json')).json();
  gl = document.getElementById('c').getContext('webgl', { antialias: true, preserveDrawingBuffer: true, premultipliedAlpha: false, alpha: true });
  gl.getExtension('OES_element_index_uint');
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(o); return o; };
  pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, \`attribute vec3 p; attribute vec3 n; attribute vec3 col; attribute float em;
    uniform mat3 M; uniform vec3 c; uniform float s; varying vec3 vn; varying vec3 vc; varying float ve; varying float vz; attribute float lit; varying float vl;
    void main() { vec3 q = M * (p - c) / s; vn = M * n; vc = col; ve = em; vz = p.z; vl = lit; gl_Position = vec4(q.x, q.y, -q.z * 0.4, 1.0); }\`));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, \`precision highp float; varying vec3 vn; varying vec3 vc; varying float ve; varying float vz; varying float vl; uniform vec3 L; uniform float flat_;
    void main() { vec3 N = normalize(vn); if (N.z < 0.0) N = -N;
      if (!gl_FrontFacing && vl < 0.5) { gl_FragColor = vec4(vc * 0.22, 1.0); return; }   // inside, where a part was cut away: in shadow (added skin is lit both sides)
      vec3 H = normalize(L + vec3(0.0, 0.0, 1.0)); float d = max(dot(N, L), 0.0), sp = pow(max(dot(N, H), 0.0), 28.0), rim = pow(1.0 - N.z, 2.5);
      vec3 col = vc * (0.42 + 0.68 * d) + sp * 0.22 + rim * vc * 0.25;
      col *= mix(0.72, 1.0, clamp(vz / 22.0, 0.0, 1.0));     // darker low down, under the body
      col = mix(col, vc, flat_); col += ve * vec3(0.55, 0.95, 0.12);
      gl_FragColor = vec4(min(col, 1.0), 1.0); }\`));
  gl.linkProgram(pr); gl.useProgram(pr);
  for (const [k, sz] of [['p', 3], ['n', 3], ['col', 3], ['em', 1], ['lit', 1]]) { buf[k] = gl.createBuffer(); }
  buf.i = gl.createBuffer();
  return { nv, nt, limbs: R.limbs.length };
};
const smooth = t => t * t * (3 - 2 * t);
let LIT = null;
const HEAD = { y0: 44, y1: 58, py: 50, pz: 20 };   // the neck: from y 44 the head takes over, fully by y 58; it pivots at (0, 50, 20)
function pose(o) {   // deform: legs swing about their hips and lift on the forward stroke; jaws open and close; body bobs
  const p = new Float32Array(P0), ph = (o.walk || 0) * 2 * Math.PI, walking = o.walk != null;
  const bob = walking ? Math.sin(ph * 2) * 0.8 : 0;
  for (let i = 0; i < nv; i++) {
    const k = R.limb[i]; let x = p[i * 3], y = p[i * 3 + 1], z = p[i * 3 + 2];
    if (k >= 0) {
      const l = R.limbs[k], w = R.w[i], hx = l.hip[0], hy = l.hip[1];
      if (l.jaw) {                 // mandibles: swing in toward the middle and back
        const a = -Math.sign(hx) * (o.chew || 0) * 0.45 * w, ca = Math.cos(a), sa = Math.sin(a), dx = x - hx, dy = y - hy;
        x = hx + dx * ca - dy * sa; y = hy + dx * sa + dy * ca;
      } else if (walking) {
        const s = Math.sin(ph + l.phase), a = s * 0.34 * w * (l.side === 'L' ? 1 : -1), ca = Math.cos(a), sa = Math.sin(a), dx = x - hx, dy = y - hy;
        x = hx + dx * ca - dy * sa; y = hy + dx * sa + dy * ca;
        z += Math.max(0, Math.cos(ph + l.phase)) * 7 * w;   // lifted while it swings forward
      }
    } else if (walking) z += bob;
    if (k < 0 && R.kind[i] === 0 && (o.yaw || o.nod || o.roll)) {   // the head turns, nods and tilts about the neck; the rings behind it stay put
      const hw = smooth(Math.max(0, Math.min(1, (P0[i * 3 + 1] - HEAD.y0) / (HEAD.y1 - HEAD.y0))));
      if (hw > 0) {
        const a = (o.nod || 0) * hw, b = (o.yaw || 0) * hw, r = (o.roll || 0) * hw;
        let dx = x, dy = y - HEAD.py, dz = z - HEAD.pz, t;
        t = dx * Math.cos(r) - dz * Math.sin(r); dz = dx * Math.sin(r) + dz * Math.cos(r); dx = t;   // tilt, about its own length
        t = dy * Math.cos(a) + dz * Math.sin(a); dz = -dy * Math.sin(a) + dz * Math.cos(a); dy = t;  // nod: + dips the head
        t = dx * Math.cos(b) + dy * Math.sin(b); dy = -dx * Math.sin(b) + dy * Math.cos(b); dx = t;  // turn: + looks to its right
        x = dx; y = HEAD.py + dy; z = HEAD.pz + dz;
      }
    }
    if (R.kind[i] === 1 && walking) { y += Math.sin(ph * 2 + 0.6) * 0.6; z += bob * 0.6; }
    p[i * 3] = x; p[i * 3 + 1] = y; p[i * 3 + 2] = z;
  }
  return p;
}
function normals(p) {
  const n = new Float32Array(nv * 3);
  for (let t = 0; t < nt; t++) { const a = I[t * 3] * 3, b = I[t * 3 + 1] * 3, c = I[t * 3 + 2] * 3;
    const ux = p[b] - p[a], uy = p[b + 1] - p[a + 1], uz = p[b + 2] - p[a + 2], vx = p[c] - p[a], vy = p[c + 1] - p[a + 1], vz = p[c + 2] - p[a + 2];
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
    for (const q of [a, b, c]) { n[q] += nx; n[q + 1] += ny; n[q + 2] += nz; } }
  for (let i = 0; i < nv; i++) { const L = Math.hypot(n[i * 3], n[i * 3 + 1], n[i * 3 + 2]) || 1; n[i * 3] /= L; n[i * 3 + 1] /= L; n[i * 3 + 2] /= L; }
  return n;
}
const PAL = ['#e6194b', '#3cb44b', '#ffe119', '#4363d8', '#f58231', '#911eb4', '#46f0f0', '#f032e6', '#bcf60c', '#fabebe', '#008080', '#e6beff'].map(h => [1, 3, 5].map(k => parseInt(h.slice(k, k + 2), 16) / 255));
const mix = (a, b, t) => a.map((v, k) => v + (b[k] - v) * t);
function colours(o, p) {   // lime head and legs, green rings, a dark teal abdomen with a glowing seam
  const col = new Float32Array(nv * 3), em = new Float32Array(nv);
  const lime = [0.66, 0.79, 0.25], ring = [0.40, 0.62, 0.21], claw = [0.20, 0.42, 0.13], abd = [0.10, 0.29, 0.25], abdHi = [0.16, 0.42, 0.33];
  for (let i = 0; i < nv; i++) {
    const x = P0[i * 3], y = P0[i * 3 + 1], z = P0[i * 3 + 2], k = R.limb[i], kind = R.kind[i];
    let c;
    if (o.debug) c = kind === 1 ? [0.85, 0.85, 0.85] : k >= 0 ? PAL[k % PAL.length] : [0.55, 0.55, 0.55];
    else if (kind === 1) {
      const A = R.AB, ux = (x - A.x) / A.rx, uy = (y - A.y) / A.ry, uz = (z - A.z) / A.rz;
      c = mix(abd, abdHi, Math.max(0, uz) * 0.8);
      const seam = Math.abs(ux * 0.9 + Math.sin(uy * 3.2 + 0.4) * 0.22 + uz * 0.25 - 0.18);   // a wandering crack over the top
      const glow = Math.max(0, 1 - seam / 0.07) * (uz > -0.3 ? 1 : 0) + Math.max(0, -uz - 0.35) * 0.9;   // and a glow underneath
      em[i] = Math.min(1, glow) * (o.lit != null ? o.lit : 0.55);
      if (o.lit) c = mix(c, [0.25, 0.55, 0.18], o.lit * 0.5);
    } else if (k >= 0) { const l = R.limbs[k]; c = l.jaw ? mix(lime, claw, R.w[i]) : mix(lime, claw, Math.pow(R.w[i], 3) * 0.9); }
    else c = y > 56 ? lime : mix(ring, lime, Math.max(0, Math.min(1, (z - 18) / 20)) * 0.6);
    col[i * 3] = c[0]; col[i * 3 + 1] = c[1]; col[i * 3 + 2] = c[2];
  }
  return { col, em };
}
function camera(o) {   // rows: screen right, screen up, toward the viewer, in body space
  const e = (o.el != null ? o.el : 50) * Math.PI / 180, ce = Math.cos(e), se = Math.sin(e);
  const M = (right, up, back) => [right[0], up[0], back[0], right[1], up[1], back[1], right[2], up[2], back[2]];
  if (o.view === 'side') return M([0, 1, 0], [0, 0, 1], [1, 0, 0]);
  if (o.view === 'top') return M([1, 0, 0], [0, 1, 0], [0, 0, 1]);
  if (o.view === 'under') return M([-1, 0, 0], [0, 1, 0], [0, 0, -1]);
  if (o.view === 'orbit') {   // from any side: az 0 is in front of the bug (as 'toward'), 90 on its right, 180 behind it
    const az = (o.az || 0) * Math.PI / 180, b = [Math.sin(az) * ce, Math.cos(az) * ce, se], rl = Math.hypot(b[1], b[0]), r = [-b[1] / rl, b[0] / rl, 0];
    return M(r, [b[1] * r[2] - b[2] * r[1], b[2] * r[0] - b[0] * r[2], b[0] * r[1] - b[1] * r[0]], b);
  }
  // away: the camera behind the bug, up the screen is the bug's forward; toward: in front of it, the head comes at you
  const f = o.view === 'toward' ? -1 : 1;
  return M([f, 0, 0], [0, f * se, ce], [0, -f * ce, se]);
}
window.project = (o, pts) => {   // where body-space points land on the 1024 canvas
  const M = camera(o), c = o.c || [0, -3, 25], sc = o.scale || 100;
  return pts.map(p => { const d = [p[0] - c[0], p[1] - c[1], p[2] - c[2]]; const qx = (M[0] * d[0] + M[3] * d[1] + M[6] * d[2]) / sc, qy = (M[1] * d[0] + M[4] * d[1] + M[7] * d[2]) / sc; return [(qx + 1) / 2 * S, (1 - qy) / 2 * S]; });
};
window.render = (o) => {
  const p = pose(o), n = normals(p), { col, em } = colours(o, p);
  const want = i => o.part === 'abdomen' ? R.kind[i] === 1 : o.part === 'body' ? R.kind[i] !== 1 : true;
  const idx = []; for (let t = 0; t < nt; t++) { const a = I[t * 3], b = I[t * 3 + 1], c = I[t * 3 + 2]; if (want(a) && want(b) && want(c)) idx.push(a, b, c); }
  const put = (k, arr, size) => { gl.bindBuffer(gl.ARRAY_BUFFER, buf[k]); gl.bufferData(gl.ARRAY_BUFFER, arr, gl.DYNAMIC_DRAW); const l = gl.getAttribLocation(pr, k); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, size, gl.FLOAT, false, 0, 0); };
  put('p', p, 3); put('n', n, 3); put('col', col, 3); put('em', em, 1); put('lit', LIT || (LIT = new Float32Array(nv).map((_, i) => R.lit ? R.lit[i] : 0)), 1);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, buf.i); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint32Array(idx), gl.DYNAMIC_DRAW);
  gl.uniformMatrix3fv(gl.getUniformLocation(pr, 'M'), false, camera(o));
  gl.uniform3fv(gl.getUniformLocation(pr, 'c'), o.c || [0, -3, 25]); gl.uniform1f(gl.getUniformLocation(pr, 's'), o.scale || 100);
  const Lv = o.light || [-0.35, 0.55, 0.76], ll = Math.hypot(...Lv); gl.uniform3fv(gl.getUniformLocation(pr, 'L'), Lv.map(v => v / ll));
  gl.uniform1f(gl.getUniformLocation(pr, 'flat_'), o.debug ? 0.6 : 0);
  gl.viewport(0, 0, S, S); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST);
  gl.drawElements(gl.TRIANGLES, idx.length, gl.UNSIGNED_INT, 0);
  return document.getElementById('c').toDataURL('image/png');
};
</script></body></html>`;
const server = http.createServer((q, s) => {
  if (q.url === '/mesh.bin') { s.writeHead(200, { 'content-type': 'application/octet-stream' }); fs.createReadStream(bin).pipe(s); }
  else if (q.url === '/rig.json') { s.writeHead(200, { 'content-type': 'application/json' }); fs.createReadStream(rigF).pipe(s); }
  else { s.writeHead(200, { 'content-type': 'text/html' }); s.end(page); }
}).listen(0);
const b = await chromium.launch({ executablePath: path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell'), headless: true, args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--use-gl=angle'] });
const pg = await b.newPage(); pg.on('pageerror', e => console.log('ERR', e.message));
await pg.goto(`http://127.0.0.1:${server.address().port}/`);
console.log(JSON.stringify(await pg.evaluate(() => window.load())));
if (job.project) fs.writeFileSync(path.join(out, 'anchors.json'), JSON.stringify(await pg.evaluate(j => Object.fromEntries(j.map(q => [q.name, window.project(q, q.pts)])), job.project)));
for (const f of job.frames) {
  const png = await pg.evaluate(o => window.render(o), f);
  fs.writeFileSync(path.join(out, f.name + '.png'), Buffer.from(png.split(',')[1], 'base64'));
}
console.log('rendered', job.frames.length);
await b.close(); server.close();
