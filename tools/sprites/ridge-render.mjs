// node render-views.mjs <file.stl> <outDir> <name:az:el[:roll]>...   orthographic views of a binary STL, ivory stone, headless (SwiftShader)
import { createRequire } from 'module'; import os from 'os'; import path from 'path'; import http from 'http'; import fs from 'fs';
const require = createRequire(import.meta.url);
const { chromium } = require(process.env.PLAYWRIGHT_CORE || path.join(os.homedir(), 'Desktop/umigo-2.0/node_modules/playwright-core'));
const [stl, out, ...views] = process.argv.slice(2);
fs.mkdirSync(out, { recursive: true });
const page = `<!DOCTYPE html><html><body style="margin:0"><canvas id="c" width="1024" height="1024"></canvas><script>
let gl, pr, n, lo, hi;
window.load = async () => {
  const buf = await (await fetch('/model.stl')).arrayBuffer(), dv = new DataView(buf); n = dv.getUint32(80, true);
  const pos = new Float32Array(n * 9), nor = new Float32Array(n * 9); lo = [1e9, 1e9, 1e9]; hi = [-1e9, -1e9, -1e9];
  for (let i = 0; i < n; i++) {
    const o = 84 + i * 50 + 12, v = new Array(9);
    for (let k = 0; k < 9; k++) { const x = dv.getFloat32(o + k * 4, true); pos[i * 9 + k] = x; v[k] = x; const c = k % 3; if (x < lo[c]) lo[c] = x; if (x > hi[c]) hi[c] = x; }
    const ax = v[3] - v[0], ay = v[4] - v[1], az = v[5] - v[2], bx = v[6] - v[0], by = v[7] - v[1], bz = v[8] - v[2];
    let nx = ay * bz - az * by, ny = az * bx - ax * bz, nz = ax * by - ay * bx; const L = Math.hypot(nx, ny, nz) || 1;
    for (let k = 0; k < 3; k++) { nor[i * 9 + k * 3] = nx / L; nor[i * 9 + k * 3 + 1] = ny / L; nor[i * 9 + k * 3 + 2] = nz / L; }
  }
  gl = document.getElementById('c').getContext('webgl', { antialias: true, preserveDrawingBuffer: true, premultipliedAlpha: false, alpha: true });
  const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) throw gl.getShaderInfoLog(o); return o; };
  pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, \`attribute vec3 p; attribute vec3 n; uniform vec3 c; uniform float s; uniform mat3 R; uniform vec3 K; varying vec3 vn; varying vec3 wp;
    void main() { vec3 q = R * ((p - c) * K / s); vn = R * normalize(n / K); wp = p; gl_Position = vec4(q.x, q.y, -q.z * 0.5, 1.0); }\`));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, \`precision highp float; varying vec3 vn; varying vec3 wp; uniform vec3 L; uniform vec3 base, dark, hiC; uniform float zlo, zhi;
    void main() { vec3 N = normalize(vn); if (N.z < 0.0) N = -N;
      vec3 H = normalize(L + vec3(0.0, 0.0, 1.0)); float d = max(dot(N, L), 0.0), sp = pow(max(dot(N, H), 0.0), 40.0);
      float hgt = clamp((wp.z - zlo) / (zhi - zlo), 0.0, 1.0);
      vec3 col = mix(dark, base, smoothstep(0.0, 0.75, d)); col = mix(col, hiC, smoothstep(0.7, 1.0, d) * 0.7);
      col *= mix(0.9, 1.0, hgt); col += sp * 0.25;
      gl_FragColor = vec4(min(col, 1.0), 1.0); }\`));
  gl.linkProgram(pr); gl.useProgram(pr); gl.getExtension('OES_element_index_uint');
  const bind = (arr, name) => { const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, arr, gl.STATIC_DRAW); const l = gl.getAttribLocation(pr, name); gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, 3, gl.FLOAT, false, 0, 0); };
  bind(pos, 'p'); bind(nor, 'n');
  return { n, lo, hi };
};
window.view = (o) => {   // az: turn about z (deg), el: 0 = from the front (looking along +y), 90 = from above
  const a = o.az * Math.PI / 180, e = o.el * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), ce = Math.cos(e), se = Math.sin(e);
  // rotate about z by -az, then tilt so the camera looks down by el: rows are the camera's right, up and toward-viewer axes in model space
  const right = [ca, sa, 0], fwd = [-sa * ce, ca * ce, -se], up = [sa * se * -1 * -1 * 0 + (-sa) * se * 0, 0, 0];
  const f = [-sa * ce, ca * ce, -se];            // direction the camera looks
  const u = [-sa * se * -1, ca * se * -1, ce];   // up = right × f ... computed explicitly below
  const cr = (x, y) => [x[1] * y[2] - x[2] * y[1], x[2] * y[0] - x[0] * y[2], x[0] * y[1] - x[1] * y[0]];
  const upv = cr(right, f);
  const back = f.map(v => -v);
  const R = [right[0], upv[0], back[0], right[1], upv[1], back[1], right[2], upv[2], back[2]];   // column-major mat3: R * v = (right·v, up·v, back·v)
  const c = [(lo[0] + hi[0]) / 2, (lo[1] + hi[1]) / 2, (lo[2] + hi[2]) / 2], s = Math.hypot(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2]) / 2 * 1.02;
  gl.uniform3fv(gl.getUniformLocation(pr, 'c'), c); gl.uniform1f(gl.getUniformLocation(pr, 's'), s * (o.zoom || 1)); gl.uniform3fv(gl.getUniformLocation(pr, 'K'), o.K || [1, 1, 1]);
  gl.uniformMatrix3fv(gl.getUniformLocation(pr, 'R'), false, R);
  const L = o.light || [-0.4, 0.6, 0.7], ll = Math.hypot(...L); gl.uniform3fv(gl.getUniformLocation(pr, 'L'), L.map(x => x / ll));
  gl.uniform3fv(gl.getUniformLocation(pr, 'base'), o.base || [0.97, 0.94, 0.87]); gl.uniform3fv(gl.getUniformLocation(pr, 'dark'), o.dark || [0.68, 0.58, 0.45]); gl.uniform3fv(gl.getUniformLocation(pr, 'hiC'), o.hiC || [1, 0.99, 0.95]);
  gl.uniform1f(gl.getUniformLocation(pr, 'zlo'), lo[2]); gl.uniform1f(gl.getUniformLocation(pr, 'zhi'), hi[2]);
  gl.viewport(0, 0, 1024, 1024); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST);
  gl.drawArrays(gl.TRIANGLES, 0, n * 3);
  return document.getElementById('c').toDataURL('image/png');
};
window.sprite = async (o) => {   // trimmed to the rock, scaled to o.w pixels wide, with a thin outline
  const t = document.createElement('canvas'); t.width = t.height = 1024; const tx = t.getContext('2d'); const im = new Image(); im.src = window.view(o); await im.decode(); tx.drawImage(im, 0, 0);
  const d = tx.getImageData(0, 0, 1024, 1024).data; let x0 = 1024, y0 = 1024, x1 = 0, y1 = 0;
  for (let y = 0; y < 1024; y++) for (let x = 0; x < 1024; x++) if (d[(y * 1024 + x) * 4 + 3] > 8) { if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y; }
  const pad = 4, W = x1 - x0 + 1 + pad * 2, H = y1 - y0 + 1 + pad * 2;
  let src = document.createElement('canvas'); src.width = W; src.height = H; src.getContext('2d').drawImage(t, x0 - pad, y0 - pad, W, H, 0, 0, W, H);
  const ow = o.w, oh = Math.round(H * ow / W);
  while (src.width / 2 > ow) { const h = document.createElement('canvas'); h.width = Math.round(src.width / 2); h.height = Math.round(src.height / 2); const g = h.getContext('2d'); g.imageSmoothingQuality = 'high'; g.drawImage(src, 0, 0, h.width, h.height); src = h; }
  const f = document.createElement('canvas'); f.width = ow; f.height = oh; const fg = f.getContext('2d'); fg.imageSmoothingQuality = 'high'; fg.drawImage(src, 0, 0, ow, oh);
  const o2 = document.createElement('canvas'); o2.width = ow; o2.height = oh; const og = o2.getContext('2d');
  if (o.outline) {
    const sil = document.createElement('canvas'); sil.width = ow; sil.height = oh; const sg = sil.getContext('2d');
    sg.drawImage(f, 0, 0); sg.globalCompositeOperation = 'source-in'; sg.fillStyle = o.outline; sg.fillRect(0, 0, ow, oh);
    for (let k = 0; k < 16; k++) { const a = k / 16 * 6.2832; og.drawImage(sil, Math.cos(a) * o.ow, Math.sin(a) * o.ow); }
  }
  og.drawImage(f, 0, 0);
  return { w: ow, h: oh, png: o2.toDataURL('image/png'), webp: o2.toDataURL('image/webp', o.q || 0.85) };
};
</script></body></html>`;
const server = http.createServer((q, s) => {
  if (q.url === '/model.stl') { s.writeHead(200, { 'content-type': 'application/octet-stream' }); fs.createReadStream(stl).pipe(s); }
  else { s.writeHead(200, { 'content-type': 'text/html' }); s.end(page); }
}).listen(0);
const b = await chromium.launch({ executablePath: path.join(os.homedir(), 'Library/Caches/ms-playwright/chromium_headless_shell-1255/chrome-headless-shell-mac-arm64/chrome-headless-shell'), headless: true, args: ['--enable-unsafe-swiftshader', '--use-angle=swiftshader', '--ignore-gpu-blocklist'] });
const pg = await b.newPage(); pg.on('pageerror', e => console.log('ERR', e.message)); pg.on('console', m => console.log(m.text()));
await pg.goto(`http://127.0.0.1:${server.address().port}/`);
console.log(JSON.stringify(await pg.evaluate(() => window.load())));
if (views[0] === 'sprite') {
  const [, name, az, el, ky, kz, w] = views;
  const r = await pg.evaluate(o => window.sprite(o), { az: +az, el: +el, K: [1, +ky, +kz], w: +w, outline: 'rgba(92,68,38,.9)', ow: 1.6, light: [-0.45, 0.62, 0.65] });
  fs.writeFileSync(path.join(out, name + '.png'), Buffer.from(r.png.split(',')[1], 'base64'));
  fs.writeFileSync(path.join(out, name + '.webp'), Buffer.from(r.webp.split(',')[1], 'base64'));
  console.log(name, r.w + 'x' + r.h, 'webp', Math.round(r.webp.length * 3 / 4 / 1024) + ' KB');
  views.length = 0;
}
for (const v of views) {
  const [name, az, el, ky = 1, kz = 1] = v.split(':');
  const png = await pg.evaluate(o => window.view(o), { az: +az, el: +el, K: [1, +ky, +kz] });
  fs.writeFileSync(path.join(out, name + '.png'), Buffer.from(png.split(',')[1], 'base64'));
}
await b.close(); server.close();
