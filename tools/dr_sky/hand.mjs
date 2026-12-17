// the pointing hand: its index finger a little shorter (the straight middle of it drawn in, its tip, outline and shine untouched), then trimmed
import { run, data, save, SRC } from './lib.mjs';
const o = await run(async ({ src }) => {
  const im = new Image(); im.src = src; await im.decode(); const W = im.width, H = im.height, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(im, 0, 0);
  const s = g.getImageData(0, 0, W, H), d = g.createImageData(W, H), S = s.data, D = d.data;
  // along the finger: u from its tip; keep 0..A, draw A..B in to (A..B-CUT), everything past B stays. The tip end moves by CUT toward the hand
  const ux = 0.7071, uy = 0.7071, tx = 125, ty = 160, A = 170, B = 360, CUT = 72;
  const at = (x, y, o) => { const x0 = Math.floor(x), y0 = Math.floor(y), fx = x - x0, fy = y - y0; let a = 0, r = [0, 0, 0]; for (const [i, j, w] of [[0, 0, (1 - fx) * (1 - fy)], [1, 0, fx * (1 - fy)], [0, 1, (1 - fx) * fy], [1, 1, fx * fy]]) { const X = x0 + i, Y = y0 + j; if (X < 0 || Y < 0 || X >= W || Y >= H) continue; const k = (Y * W + X) * 4, q = S[k + 3] * w; a += q; r[0] += S[k] * q; r[1] += S[k + 1] * q; r[2] += S[k + 2] * q; } D[o + 3] = a; if (a) for (let i = 0; i < 3; i++) D[o + i] = r[i] / a; };
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const u = (x - tx) * ux + (y - ty) * uy; let v = u;             // where this pixel comes from, along the finger
    const inFinger = u < B && x < 560 && y < 640;
    if (inFinger) { if (u < A + CUT) v = u - CUT; else { const t = (u - A - CUT) / (B - A - CUT), e = t + 0 * t; v = A + e * (B - A); } }
    at(x + (v - u) * ux, y + (v - u) * uy, (y * W + x) * 4);
  }
  for (let i = 3; i < D.length; i += 4) D[i] = D[i] < 20 ? 0 : D[i] > 238 ? 255 : Math.round((D[i] - 20) / 218 * 255);
  g.putImageData(d, 0, 0);
  const full = c.toDataURL('image/png'); let x0 = W, y0 = H, x1 = 0, y1 = 0;
  // keep the one big piece (the file has faint specks round it)
  const seen = new Uint8Array(W * H), st = [600 * W + 700]; seen[st[0]] = 1; while (st.length) { const p = st.pop(), x = p % W, y = p / W | 0; x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); for (const q of [p - 1, p + 1, p - W, p + W]) if (q >= 0 && q < W * H && !seen[q] && D[q * 4 + 3]) { seen[q] = 1; st.push(q); } }
  for (let i = 0; i < W * H; i++) if (!seen[i]) D[i * 4 + 3] = 0; g.putImageData(d, 0, 0);
  const w = x1 - x0 + 1, h = y1 - y0 + 1, q = document.createElement('canvas'); q.width = w; q.height = h; q.getContext('2d').drawImage(c, -x0, -y0);
  // the fingertip, in the trimmed picture: its outline's point farthest up the finger
  let best = 1e9, tip = null; for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (seen[y * W + x]) { const k = x * ux + y * uy; if (k < best) { best = k; tip = [x - x0, y - y0]; } }
  return { full, cut: q.toDataURL('image/png'), info: { w, h, tip } };
}, { src: data(SRC + 'hand.webp') });
save('hand-full.png', o.full); save('hand.png', o.cut); console.log(o.info);
