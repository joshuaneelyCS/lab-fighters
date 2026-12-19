// A QR code, for the link that puts a phone on the testing numbers: LabQR.svg('https://…'). Byte mode, version 5 (37×37), error correction L:
// up to 106 characters, and one block of error correction, so nothing has to be woven together. ISO/IEC 18004's way of making one.
window.LabQR = (() => {
  const N = 37, DATA = 108, ECC = 26;
  const EXP = [], LOG = []; for (let i = 0, x = 1; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x > 255) x ^= 0x11d; }
  const mul = (a, b) => a && b ? EXP[(LOG[a] + LOG[b]) % 255] : 0;
  function ecc(data) {                 // what is left over after dividing by (x − 1)(x − 2)(x − 4)…
    let g = [1]; for (let i = 0; i < ECC; i++) { const n = [...g, 0]; g.forEach((c, j) => { n[j + 1] ^= mul(c, EXP[i]); }); g = n; }
    const r = [...data, ...Array(ECC).fill(0)];
    for (let i = 0; i < data.length; i++) { const k = r[i]; if (k) g.forEach((c, j) => { r[i + j] ^= mul(c, k); }); }
    return r.slice(data.length);
  }
  function words(text) {
    const b = new TextEncoder().encode(text); if (b.length > DATA - 2) return null;
    let s = '0100' + b.length.toString(2).padStart(8, '0') + Array.from(b, x => x.toString(2).padStart(8, '0')).join('');
    s = (s + '0000').slice(0, DATA * 8); s = s.padEnd(Math.ceil(s.length / 8) * 8, '0');
    const d = s.match(/.{8}/g).map(x => parseInt(x, 2)); for (let i = 0; d.length < DATA; i++) d.push(i % 2 ? 17 : 236);
    return [...d, ...ecc(d)];
  }
  const MASKS = [(r, c) => (r + c) % 2 === 0, r => r % 2 === 0, (r, c) => c % 3 === 0, (r, c) => (r + c) % 3 === 0, (r, c) => ((r >> 1) + Math.floor(c / 3)) % 2 === 0,
    (r, c) => r * c % 2 + r * c % 3 === 0, (r, c) => (r * c % 2 + r * c % 3) % 2 === 0, (r, c) => ((r + c) % 2 + r * c % 3) % 2 === 0];
  function grid(w, mask) {
    const m = Array.from({length: N}, () => Array(N).fill(null)), put = (r, c, v) => { if (r >= 0 && c >= 0 && r < N && c < N) m[r][c] = v ? 1 : 0; };
    const eye = (y, x) => { for (let r = -1; r < 8; r++) for (let c = -1; c < 8; c++) { const d = Math.max(Math.abs(r - 3), Math.abs(c - 3)); put(y + r, x + c, d === 3 || d < 2); } };
    eye(0, 0); eye(0, N - 7); eye(N - 7, 0);
    for (let i = 8; i < N - 8; i++) { put(6, i, i % 2 === 0); put(i, 6, i % 2 === 0); }
    for (let r = -2; r < 3; r++) for (let c = -2; c < 3; c++) put(30 + r, 30 + c, Math.max(Math.abs(r), Math.abs(c)) !== 1);
    let f = 8 | mask, e = f << 10; for (let i = 14; i >= 10; i--) if (e >> i & 1) e ^= 0x537 << (i - 10);   // (error correction L is 01)
    f = (f << 10 | e) ^ 0x5412;
    for (let i = 0; i < 15; i++) {     // how it was made, twice
      const v = f >> i & 1;
      if (i < 6) put(i, 8, v); else if (i < 8) put(i + 1, 8, v); else put(N - 15 + i, 8, v);
      if (i < 8) put(8, N - 1 - i, v); else if (i < 9) put(8, 7, v); else put(8, 14 - i, v);
    }
    put(N - 8, 8, 1);
    let k = 0, up = true;
    for (let c = N - 1; c > 0; c -= 2) {
      if (c === 6) c--;
      for (let i = 0; i < N; i++) { const r = up ? N - 1 - i : i; for (const x of [c, c - 1]) if (m[r][x] === null) { const v = k < w.length * 8 ? w[k >> 3] >> (7 - k % 8) & 1 : 0; k++; m[r][x] = v ^ (MASKS[mask](r, x) ? 1 : 0); } }
      up = !up;
    }
    return m;
  }
  function cost(m) {                   // how hard it is to read: long runs, blocks, things that look like an eye, too dark or too light
    let n = 0, dark = 0; const T = m[0].map((_, c) => m.map(r => r[c]));
    for (const g of [m, T]) for (const r of g) {
      const s = r.join(''); for (const q of s.match(/0{5,}|1{5,}/g) || []) n += q.length - 2;
      for (let i = 0; i + 11 <= N; i++) { const q = s.slice(i, i + 11); if (q === '10111010000' || q === '00001011101') n += 40; }
    }
    for (let r = 0; r < N; r++) for (let c = 0; c < N; c++) { dark += m[r][c]; if (r && c && m[r][c] === m[r - 1][c] && m[r][c] === m[r][c - 1] && m[r][c] === m[r - 1][c - 1]) n += 3; }
    return n + Math.floor(Math.abs(dark / N / N * 20 - 10)) * 10;
  }
  function make(text) { const w = words(text); return w && MASKS.map((_, i) => grid(w, i)).map(m => [cost(m), m]).sort((a, b) => a[0] - b[0])[0][1]; }
  function svg(text) {
    const m = make(text); if (!m) return '';
    return `<svg class="qr" viewBox="-4 -4 ${N + 8} ${N + 8}" role="img" aria-label="Code to scan" shape-rendering="crispEdges"><rect x="-4" y="-4" width="${N + 8}" height="${N + 8}" fill="#fff"/><path fill="#0c0715" d="${m.map((r, y) => r.map((v, x) => v ? `M${x} ${y}h1v1h-1z` : '').join('')).join('')}"/></svg>`;
  }
  return {make, svg};
})();
