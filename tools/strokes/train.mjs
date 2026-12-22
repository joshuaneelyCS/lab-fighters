// Teaches the drawing reader (js/core/strokes.js) on made-up scribbles (hands.mjs) and writes what it learnt to js/core/strokes-net.js.
// node tools/strokes/train.mjs [rounds] [out.js]     about 10 minutes for the 60 rounds the game's was made with; the same seed always teaches the same
// Each round draws fresh scribbles, never seen before, so it can't learn any by heart. How well it then reads people it has never met: tests/read-strokes.test.mjs
import { Worker, isMainThread, parentPort, workerData } from 'worker_threads';
import { fileURLToPath } from 'url';
import fs from 'fs'; import os from 'os'; import path from 'path'; import vm from 'vm';
import { hand, rng } from './hands.mjs';
const HERE = path.dirname(fileURLToPath(import.meta.url)), ROOT = path.resolve(HERE, '../..');
vm.runInThisContext(fs.readFileSync(path.join(ROOT, 'js/core/strokes.js'), 'utf8'));
const { KINDS, FEATS, features } = LFStrokes, K = KINDS.length;
// how many of each a round draws, against the others. The ones most easily taken for each other are drawn more
const SHARE = { spear: 1.1, wall: 0.7, ball: 1.7, crawler: 1.2, bear: 1.2, laser: 1.2, mirror: 1.2, battery: 1, frog: 1.2, tree: 1.1, hand: 1.9, fungus: 1, well: 2, puffs: 2, slime: 1.3, crayon: 1.6, springtail: 1.4, duplicator: 1.5, elytra: 1.5, bunny: 2, octo: 1.7, disco: 1.4, rift: 1.9, junk: 1.5, line: 0.5 };

if (!isMainThread) {
  parentPort.on('message', ({ seed, n }) => {
    const r = rng(seed), h = hand(r), X = new Float32Array(n * FEATS), Y = new Uint8Array(n), T = KINDS.reduce((t, k) => t + SHARE[k], 0);
    for (let i = 0; i < n; i++) { let u = r() * T, c = 0; while (c < K - 1 && (u -= SHARE[KINDS[c]]) > 0) c++; X.set(features(h.one(KINDS[c])), i * FEATS); Y[i] = c; }
    parentPort.postMessage({ X, Y }, [X.buffer, Y.buffer]);
  });
} else {
  const ROUNDS = +(process.argv[2] || 60), OUT = path.resolve(process.argv[3] || path.join(ROOT, 'js/core/strokes-net.js')), W = Math.max(2, Math.min(6, os.cpus().length - 2)), EACH = 14000, HID = [72, 40], t0 = Date.now();
  const ws = Array.from({ length: W }, () => new Worker(fileURLToPath(import.meta.url)));
  const draw = seed => Promise.all(ws.map((w, i) => new Promise(ok => { w.once('message', ok); w.postMessage({ seed: seed * 1000 + i, n: EACH }); })));
  const first = await draw(1), mean = new Float32Array(FEATS), dev = new Float32Array(FEATS); let m = 0;
  for (const { X } of first) for (let i = 0; i < EACH; i++) { m++; for (let j = 0; j < FEATS; j++) mean[j] += X[i * FEATS + j]; } for (let j = 0; j < FEATS; j++) mean[j] /= m;
  for (const { X } of first) for (let i = 0; i < EACH; i++) for (let j = 0; j < FEATS; j++) dev[j] += (X[i * FEATS + j] - mean[j]) ** 2; for (let j = 0; j < FEATS; j++) dev[j] = Math.max(0.05, Math.sqrt(dev[j] / m));
  const r = rng(99), sizes = [FEATS, ...HID, K], L = sizes.slice(1).map((o, n) => { const i = sizes[n], mk = s => new Float32Array(s), l = { i, o, W: mk(i * o), b: mk(o), gW: mk(i * o), gb: mk(o), mW: mk(i * o), vW: mk(i * o), mb: mk(o), vb: mk(o) }; for (let q = 0; q < l.W.length; q++) l.W[q] = r.g() * Math.sqrt(2 / i); return l; });
  const acts = sizes.map(s => new Float32Array(s)), errs = sizes.map(s => new Float32Array(s)), B = 64; let step = 0;
  const forward = () => { for (let n = 0; n < L.length; n++) { const l = L[n], a = acts[n], z = acts[n + 1], last = n === L.length - 1; for (let o = 0; o < l.o; o++) { let s = l.b[o]; const at = o * l.i; for (let i = 0; i < l.i; i++) s += l.W[at + i] * a[i]; z[o] = !last && s < 0 ? 0 : s; } } const z = acts[L.length]; let mx = -Infinity, t = 0; for (const v of z) if (v > mx) mx = v; for (let i = 0; i < K; i++) t += z[i] = Math.exp(z[i] - mx); for (let i = 0; i < K; i++) z[i] /= t; return z; };
  const SOFT = 0.03;              // never quite certain: a drawing between two shapes should say so
  let next = draw(2);
  for (let round = 0; round < ROUNDS; round++) {
    const got = await next; next = round < ROUNDS - 1 ? draw(round + 3) : null;
    const lr0 = 0.0018 * (0.5 + 0.5 * Math.cos(Math.PI * round / ROUNDS)) + 0.00002; let ok = 0, n = 0, loss = 0;
    const idx = new Uint32Array(W * EACH).map((_, i) => i); for (let i = idx.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)), t = idx[i]; idx[i] = idx[j]; idx[j] = t; }
    for (let at = 0; at + B <= idx.length; at += B) {
      for (const l of L) { l.gW.fill(0); l.gb.fill(0); }
      for (let q = 0; q < B; q++) {
        const w = Math.floor(idx[at + q] / EACH), i = idx[at + q] % EACH, { X, Y } = got[w], a = acts[0]; for (let j = 0; j < FEATS; j++) a[j] = (X[i * FEATS + j] - mean[j]) / dev[j];
        const p = forward(), y = Y[i], e = errs[L.length]; let best = 0; for (let c = 0; c < K; c++) { e[c] = p[c] - (c === y ? 1 - SOFT : SOFT / (K - 1)); if (p[c] > p[best]) best = c; } ok += best === y; n++; loss -= Math.log(p[y] + 1e-9);
        for (let k = L.length - 1; k >= 0; k--) { const l = L[k], x = acts[k], d = errs[k + 1], g = errs[k]; if (k) g.fill(0); for (let o = 0; o < l.o; o++) { const v = d[o]; if (v === 0) continue; l.gb[o] += v; const s = o * l.i; for (let j = 0; j < l.i; j++) l.gW[s + j] += v * x[j]; if (k) for (let j = 0; j < l.i; j++) g[j] += v * l.W[s + j]; } if (k) for (let j = 0; j < l.i; j++) if (x[j] <= 0) g[j] = 0; }
      }
      step++; const c1 = 1 - 0.9 ** step, c2 = 1 - 0.999 ** step, lr = lr0 * Math.sqrt(c2) / c1;
      for (const l of L) for (const [P, G, M, V, dec] of [[l.W, l.gW, l.mW, l.vW, 1e-4], [l.b, l.gb, l.mb, l.vb, 0]]) for (let j = 0; j < P.length; j++) { const g = G[j] / B + dec * P[j]; M[j] = 0.9 * M[j] + 0.1 * g; V[j] = 0.999 * V[j] + 0.001 * g * g; P[j] -= lr * M[j] / (Math.sqrt(V[j]) + 1e-8); }
    }
    console.log(`round ${round + 1}: ${(100 * ok / n).toFixed(2)}% right, loss ${(loss / n).toFixed(4)}, ${((Date.now() - t0) / 1000).toFixed(0)} s`);
  }
  ws.forEach(w => w.terminate());
  const r4 = v => +v.toPrecision(4), layers = L.map(l => { let mx = 0; for (const v of l.W) mx = Math.max(mx, Math.abs(v)); const k = mx / 127; return { i: l.i, o: l.o, k: +k.toPrecision(6), w: Buffer.from(Int8Array.from(l.W, v => Math.round(v / k)).buffer).toString('base64'), b: Array.from(l.b, r4) }; });
  fs.writeFileSync(OUT, `// What the drawing reader (js/core/strokes.js) has learnt. Made by tools/strokes/train.mjs (${ROUNDS} rounds): don't edit it, teach it again\n(typeof window !== 'undefined' ? window : globalThis).LFStrokesNet = ${JSON.stringify({ mean: Array.from(mean, r4), dev: Array.from(dev, r4), layers })};\n`);
  console.log('wrote', OUT, (fs.statSync(OUT).size / 1024).toFixed(0) + ' KB');
}
