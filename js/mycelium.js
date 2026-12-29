// The Foxfire Fungus's mycelium: the living ground it spreads over the arena (the owner's card, 2026-12-18). This file is only the ground itself, as a
// grid of small cells: who holds each one, how it creeps out, how it is cut, eaten or burnt away, and which pieces are left apart from each other.
// What it does to what stands in it, and everything that feeds or kills it, is the fight's (index.html: fungusStep).
//
//   LFMyc.make(W, H)        a bare grid over an arena W wide and H long
//   LFMyc.step(g, dt, M)    it creeps out. M: each mushroom's patch, by id: {own: 1|2, v: units a second, reach: how far it may go from its mushroom}
//   LFMyc.disc, line, box   cells cleared (and left bare or salted for a while); each returns how many there were
//   LFMyc.kindle, race      fire: where it takes hold, and how it runs on through all that is joined up, water in its way
//   LFMyc.parts(g, roots)   after a cut: the pieces that no longer reach their own mushroom
//   LFMyc.spots(g, ...)     where a colony that has got big puts up more mushrooms
//   LFMyc.at, cover         whose ground a spot is, and how much of the ground round it is theirs
//   LFMyc.row, unrow        a row as a few letters, for a duel; save, load: the whole grid, for a match taken up again
//
// A cell belongs to one patch of one side, or to nobody. Two patches never join, not even two of the same side: a thin seam of floor stays between them, so a
// patch cut in two goes on as two. Nothing here is random: how easily each cell is taken is worked out from where it is and the grid's seed, so the edge runs out in
// fingers and bays, the same way every time.
(typeof window === 'undefined' ? globalThis : window).LFMyc = (() => {
  'use strict';
  const NX = 50, NY = 100, N = NX * NY;                  // the arena's width in cells, its length, and all of them (the same on every phone, however long its arena is: a duel sends rows)
  const hash = (x, y, s) => { let h = Math.imul(x | 0, 374761393) ^ Math.imul(y | 0, 668265263) ^ Math.imul(s | 0, 1274126177); h = Math.imul(h ^ h >>> 13, 1103515245); return ((h ^ h >>> 16) >>> 0) / 4294967296; };
  const soft = t => t * t * (3 - 2 * t);
  function noise(x, y, s) {                              // smooth noise, 0 to 1
    const i = Math.floor(x), j = Math.floor(y), u = soft(x - i), v = soft(y - j), a = hash(i, j, s), b = hash(i + 1, j, s), c = hash(i, j + 1, s), d = hash(i + 1, j + 1, s);
    return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
  }
  function make(W, H, seed = 1) {
    const g = {W, H, seed, cw: W / NX, ch: H / NY, own: new Uint8Array(N), mind: new Int32Array(N), d: new Float32Array(N), k: new Float32Array(N), salt: new Float32Array(N), bare: new Float32Array(N),
      shut: new Uint8Array(N), wet: new Uint8Array(N), ease: new Float32Array(N), n: [0, 0, 0], rev: 0, cut: false};
    // how easily each cell is taken: broad tongues it runs out along, and a grain of its own. About 1 on the way its edge really goes (tests/mycelium.test.mjs measures it)
    for (let y = 0; y < NY; y++) for (let x = 0; x < NX; x++) {
      const px = (x + 0.5) * W / NX, py = (y + 0.5) * H / NY; const v = 1 - Math.abs(2 * noise(px / 46, py / 46, seed + 3) - 1), b = noise(px / 30, py / 30, seed);   // (v: long winding ways it runs out along first)
      g.ease[y * NX + x] = 0.11 + 1.09 * v ** 4 + 0.67 * b ** 2 + 0.54 * hash(x, y, seed + 7) ** 2;
    }
    return g;
  }
  function size(g, H) { g.H = H; g.ch = H / NY; }        // the arena changed its length: the cells go with it
  const col = (g, x) => Math.floor(x / g.cw), line0 = (g, y) => Math.floor(y / g.ch);
  const idx = (g, x, y) => { const i = col(g, x), j = line0(g, y); return i < 0 || j < 0 || i >= NX || j >= NY ? -1 : j * NX + i; };
  const at = (g, x, y) => { const i = idx(g, x, y); return i < 0 ? 0 : g.own[i]; };   // whose ground it is: 0 nobody's, 1 yours, 2 theirs
  const mindAt = (g, x, y) => { const i = idx(g, x, y); return i < 0 ? 0 : g.mind[i]; };
  const X = (g, i) => (i % NX + 0.5) * g.cw, Y = (g, i) => (Math.floor(i / NX) + 0.5) * g.ch;
  function each(g, x0, y0, x1, y1, f) {                  // every cell whose middle may lie in that box
    const i0 = Math.max(0, col(g, x0)), i1 = Math.min(NX - 1, col(g, x1)), j0 = Math.max(0, line0(g, y0)), j1 = Math.min(NY - 1, line0(g, y1));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) f(j * NX + i, (i + 0.5) * g.cw, (j + 0.5) * g.ch);
  }
  function take(g, i, own, mind, d) { if (!g.own[i]) g.n[own]++; else if (g.own[i] !== own) { g.n[g.own[i]]--; g.n[own]++; } g.own[i] = own; g.mind[i] = mind; g.d[i] = d; g.k[i] = 0; }
  function free(g, i) { if (!g.own[i]) return 0; g.n[g.own[i]]--; g.own[i] = 0; g.mind[i] = 0; g.d[i] = 0; g.k[i] = 0; g.cut = true; return 1; }
  // Cells cleared. who: only that side's (0: anyone's). salt: seconds nothing grows there; bare: seconds it creeps back over it slowly
  const mark = (g, i, salt, bare) => { if (salt > g.salt[i]) g.salt[i] = salt; if (bare > g.bare[i]) g.bare[i] = bare; };
  function wipe(g, i, who, salt, bare) { if (who && g.own[i] !== who) return 0; const had = free(g, i); if (had || !who) mark(g, i, salt, bare); return had; }
  function disc(g, x, y, r, who = 0, salt = 0, bare = 0) { let n = 0; each(g, x - r, y - r, x + r, y + r, (i, cx, cy) => { if ((cx - x) ** 2 + (cy - y) ** 2 <= r * r) n += wipe(g, i, who, salt, bare); }); if (n) g.rev++; return n; }
  function line(g, x0, y0, x1, y1, r, who = 0, salt = 0, bare = 0, floor = 0) {   // along a way, r to each side. floor: the empty floor on it is salted too, for that long (so nothing creeps round the end of a cut while it is being made)
    const dx = x1 - x0, dy = y1 - y0, L = dx * dx + dy * dy; let n = 0;
    each(g, Math.min(x0, x1) - r, Math.min(y0, y1) - r, Math.max(x0, x1) + r, Math.max(y0, y1) + r, (i, cx, cy) => {
      const t = L ? Math.min(1, Math.max(0, ((cx - x0) * dx + (cy - y0) * dy) / L)) : 0;
      if ((cx - x0 - dx * t) ** 2 + (cy - y0 - dy * t) ** 2 <= r * r) { if (floor && !g.own[i]) mark(g, i, floor, 0); else n += wipe(g, i, who, salt, bare); }
    });
    if (n) g.rev++; return n;
  }
  function box(g, x0, y0, x1, y1, who = 0, salt = 0, bare = 0) { let n = 0; each(g, x0, y0, x1, y1, (i, cx, cy) => { if (cx >= x0 && cx <= x1 && cy >= y0 && cy <= y1) n += wipe(g, i, who, salt, bare); }); if (n) g.rev++; return n; }
  function kill(g, mind) { let n = 0; for (let i = 0; i < N; i++) if (g.mind[i] === mind && g.own[i]) n += free(g, i); if (n) g.rev++; return n; }   // a whole patch
  // What is closed to it just now (shut: under a wall, in acid, behind the striped wall, past the ends) and what is wet. Set afresh by the fight before each step
  function open(g) { g.shut.fill(0); g.wet.fill(0); }
  const shutBox = (g, x0, y0, x1, y1) => each(g, x0, y0, x1, y1, (i, cx, cy) => { if (cx >= x0 && cx <= x1 && cy >= y0 && cy <= y1) g.shut[i] = 1; });
  const shutDisc = (g, x, y, r) => each(g, x - r, y - r, x + r, y + r, (i, cx, cy) => { if ((cx - x) ** 2 + (cy - y) ** 2 <= r * r) g.shut[i] = 1; });
  const wetDisc = (g, x, y, r) => each(g, x - r, y - r, x + r, y + r, (i, cx, cy) => { if ((cx - x) ** 2 + (cy - y) ** 2 <= r * r) g.wet[i] = 1; });
  const scar = (g, x0, y0, x1, y1, secs) => each(g, x0, y0, x1, y1, (i, cx, cy) => { if (cx >= x0 && cx <= x1 && cy >= y0 && cy <= y1 && secs > g.bare[i]) g.bare[i] = secs; });   // ground left bare, whatever was on it
  const off = (g, i, x, y) => Math.hypot((i % NX + 0.5) * g.cw - x, (Math.floor(i / NX) + 0.5) * g.ch - y) + 14 * hash(i, 5, 9);   // how far a cell is from (x, y), give or take: so what dies doesn't die in a perfect ring
  function wilt(g, mind, x, y, r, salt = 0, bare = 0) { let n = 0; for (let i = 0; i < N; i++) if (g.mind[i] === mind && g.own[i] && off(g, i, x, y) <= r) { n += free(g, i); mark(g, i, salt, bare); } if (n) g.rev++; return n; }   // a patch dying outward from (x, y), where its mushroom stood: all of it within r
  function fade(g, mind, x, y, r, u) { let n = 0; for (let i = 0; i < N; i++) if (g.mind[i] === mind && g.own[i] && off(g, i, x, y) <= r && hash(i, 3, 17) < u) n += free(g, i); if (n) g.rev++; return n; }   // ...or all over at once, cell by cell (u: 0 to 1, how far on it is)
  function span(g, mind, x, y) { let m = 0; for (let i = 0; i < N; i++) if (g.mind[i] === mind && g.own[i]) m = Math.max(m, off(g, i, x, y)); return m; }   // how far from there it reaches
  function root(g, cells) { let b = cells[0]; for (const i of cells) if (g.d[i] < g.d[b]) b = i; return {x: (b % NX + 0.5) * g.cw, y: (Math.floor(b / NX) + 0.5) * g.ch}; }   // where a piece was nearest the mushroom it grew from
  // Fire. It takes hold of the cells within r of where it is (kindle: those dry(x, y) says it can get at), and runs on from them through all the ground that is joined up (race), whichever way
  // is open to it: so it goes round water, and what it can't get to any way at all is left. A seam between two patches it jumps; a star's salt stops it. edge: the cells it gets to next, each
  // with how far along its way that is; far: how far along it is by now. Returns how many burnt (they are put on out)
  function kindle(g, x, y, r, who, dry) { const e = new Map(); each(g, x - r, y - r, x + r, y + r, (i, cx, cy) => { if (g.own[i] && (!who || g.own[i] === who) && (cx - x) ** 2 + (cy - y) ** 2 <= r * r && dry(cx, cy)) e.set(i, 0); }); return e; }
  function race(g, edge, far, who, wet, salt, bare, out) {
    const {own, shut, cw, ch} = g, cd = Math.hypot(cw, ch), S = [[-1, 0, cw], [1, 0, cw], [0, -1, ch], [0, 1, ch], [-1, -1, cd], [1, -1, cd], [-1, 1, cd], [1, 1, cd]], had = out.length;
    for (let go = true; go;) {
      go = false;
      for (const [i, d] of edge) {
        if (d > far) continue;
        edge.delete(i);
        if (!own[i] || who && own[i] !== who || wet(X(g, i), Y(g, i))) continue;   // (water: it goes out there)
        free(g, i); mark(g, i, salt, bare); out.push(i);
        const x = i % NX, y = (i - x) / NX;
        for (const [a, b, L] of S) {
          let u = x + a, v = y + b, k = 1; if (u < 0 || v < 0 || u >= NX || v >= NY) continue;
          let j = v * NX + u;
          if (!own[j]) {                                 // one bare cell: the seam between two patches, or what has just burnt
            if (shut[j] || g.salt[j] > 0 || wet(X(g, j), Y(g, j))) continue;
            u += a; v += b; k = 2; if (u < 0 || v < 0 || u >= NX || v >= NY) continue;
            j = v * NX + u; if (!own[j]) continue;
          }
          const n = d + L * k * (0.7 + 0.6 * hash(j, 13, g.seed)), was = edge.get(j);   // (ragged: never a perfect ring)
          if (was == null || n < was) { edge.set(j, n); if (n <= far) go = true; }
        }
      }
    }
    if (out.length > had) g.rev++; return out.length - had;
  }
  const fresh = [];
  const SLOWBACK = 0.06;                                 // how fast it creeps back over bare ground, against its usual
  function step(g, dt, M) {                              // it creeps out into the cells beside it. Returns how many it took
    const {own, mind, d, k, shut, salt, bare, wet, ease, cw, ch} = g, cd = Math.hypot(cw, ch), S = [[-1, 0, cw], [1, 0, cw], [0, -1, ch], [0, 1, ch], [-1, -1, cd], [1, -1, cd], [-1, 1, cd], [1, 1, cd]];
    fresh.length = 0;
    for (let i = 0; i < N; i++) {
      if (salt[i] > 0) salt[i] = Math.max(0, salt[i] - dt);
      if (bare[i] > 0) bare[i] = Math.max(0, bare[i] - dt);
      if (shut[i]) { if (own[i] && free(g, i)) g.rev++; continue; }   // a wall came up here, or acid spilled: what grew there is gone
      if (own[i]) continue;
      const x = i % NX, y = (i - x) / NX; let best = 0, rate = 0, bd = 1e9, clash = false;
      for (let q = 0; q < 8; q++) {
        const u = x + S[q][0], v = y + S[q][1]; if (u < 0 || v < 0 || u >= NX || v >= NY) continue;
        const j = v * NX + u, m = mind[j]; if (!own[j]) continue;
        const P = M.get(m); if (!P) continue;
        if (best && m !== best) { clash = true; break; }  // between two patches: the seam that keeps them apart
        best = m;
        const nd = d[j] + S[q][2]; if (nd > P.reach) continue;
        rate = Math.max(rate, P.v / S[q][2]); if (nd < bd) bd = nd;
      }
      if (clash || !best || !rate) { if (k[i]) k[i] = 0; continue; }
      if (salt[i] > 0) continue;
      k[i] += rate * ease[i] * (bare[i] > 0 ? SLOWBACK : 1) * (wet[i] ? 1.6 : 1) * dt;
      if (k[i] >= 1) fresh.push(i, best, bd);
    }
    for (let q = 0; q < fresh.length; q += 3) { const m = M.get(fresh[q + 1]); take(g, fresh[q], m.own, fresh[q + 1], fresh[q + 2]); }
    if (fresh.length) g.rev++;
    return fresh.length / 3;
  }
  function seed(g, own, m, x, y, r) {                    // the ground a mushroom stands on is always its own (unless it is closed to it, or salted)
    let n = 0;
    each(g, x - r, y - r, x + r, y + r, (i, cx, cy) => { if ((cx - x) ** 2 + (cy - y) ** 2 > r * r || g.shut[i] || g.salt[i] > 0 || g.own[i]) return; take(g, i, own, m, Math.hypot(cx - x, cy - y)); n++; });
    if (n) g.rev++; return n;
  }
  // After something was cleared: the pieces of each patch, and which of them its mushrooms still stand in. roots: [{id: the patch, x, y}], a patch's first mushroom first (a colony may have
  // several). The piece that one stands in stays the patch; returns the rest: [{mind, own, cells, roots: the mushrooms that stand in it}], the biggest first
  const seen = new Uint8Array(N), stack = new Int32Array(N);
  function parts(g, roots) {
    g.cut = false; seen.fill(0);
    const all = [];
    for (let s = 0; s < N; s++) {
      if (seen[s] || !g.own[s]) continue;
      const m = g.mind[s], cells = []; let top = 0; stack[top++] = s; seen[s] = 1;
      while (top) {
        const i = stack[--top], x = i % NX, y = (i - x) / NX; cells.push(i);
        for (let v = Math.max(0, y - 1); v <= Math.min(NY - 1, y + 1); v++) for (let u = Math.max(0, x - 1); u <= Math.min(NX - 1, x + 1); u++) { const j = v * NX + u; if (!seen[j] && g.mind[j] === m && g.own[j]) { seen[j] = 1; stack[top++] = j; } }
      }
      all.push({mind: m, own: g.own[s], cells});
    }
    for (const p of all) p.roots = [];
    for (const r of roots) {                             // each mushroom stands in the piece nearest its stalk
      let bd = 30 * 30, in1 = null;
      for (const p of all) if (p.mind === r.id) for (const i of p.cells) { const q = (X(g, i) - r.x) ** 2 + (Y(g, i) - r.y) ** 2; if (q < bd) { bd = q; in1 = p; } }
      if (in1) in1.roots.push(r);
    }
    const keep = new Map(); for (const r of roots) if (!keep.has(r.id)) { const p = all.find(q => q.roots.includes(r)); if (p) keep.set(r.id, p); }   // a colony keeps the piece its first mushroom stands in
    return all.filter(p => keep.get(p.mind) !== p).sort((a, b) => b.cells.length - a.cells.length);
  }
  function spots(g, mind, hubs, n, far, ok = () => true) {   // where a colony puts up n more mushrooms: well inside its ground, as far from the ones it has (hubs) and from each other as they can be, up to far
    const at = hubs.map(h => ({x: h.x, y: h.y})), out = [], deep = new Uint8Array(N);
    for (let i = 0; i < N; i++) if (g.mind[i] === mind && g.own[i]) { const x = i % NX, y = (i - x) / NX; let d = 3; for (let v = -3; v <= 3 && d; v++) for (let u = -3; u <= 3; u++) { const a = x + u, b = y + v; if (a < 0 || b < 0 || a >= NX || b >= NY || g.mind[b * NX + a] !== mind) d = Math.min(d, Math.max(Math.abs(u), Math.abs(v)) - 1); } deep[i] = d; }
    for (let k = 0; k < n; k++) {
      let best = null, bs = 40;                          // (never right beside another)
      for (let i = 0; i < N; i++) { if (!deep[i]) continue; const x = X(g, i), y = Y(g, i); let d = far; for (const q of at) d = Math.min(d, Math.hypot(q.x - x, q.y - y)); const s = d + 9 * deep[i] + 12 * hash(i, 11, g.seed); if (s > bs && d > 40 && ok(x, y)) { bs = s; best = {x, y}; } }
      if (!best) break; out.push(best); at.push(best);
    }
    return out;
  }
  function heart(g, cells) {                             // the middle of a piece: the cell deepest inside it (and of those the one nearest its centre)
    const inIt = new Map(cells.map(i => [i, -1])); let edge = [], cx = 0, cy = 0;
    for (const i of cells) { cx += X(g, i) / cells.length; cy += Y(g, i) / cells.length; const x = i % NX; if (x === 0 || x === NX - 1 || !inIt.has(i - 1) || !inIt.has(i + 1) || !inIt.has(i - NX) || !inIt.has(i + NX)) { inIt.set(i, 0); edge.push(i); } }
    for (let dep = 1; edge.length; dep++) { const next = []; for (const i of edge) for (const j of [i - 1, i + 1, i - NX, i + NX]) if (inIt.get(j) === -1) { inIt.set(j, dep); next.push(j); } edge = next; }
    let best = cells[0], bs = -1e9;
    for (const i of cells) { const s = inIt.get(i) * 3 - Math.hypot(X(g, i) - cx, Y(g, i) - cy) / g.cw * 0.5; if (s > bs) { bs = s; best = i; } }
    return {x: X(g, best), y: Y(g, best), i: best};
  }
  function adopt(g, cells, m) { for (const i of cells) g.mind[i] = m; g.rev++; }   // a piece goes on as a patch of its own (as far from the first mushroom as it already was: being cut never lets it reach further)
  function cover(g, who, x, y, r) { let n = 0, all = 0; each(g, x - r, y - r, x + r, y + r, (i, cx, cy) => { if ((cx - x) ** 2 + (cy - y) ** 2 > r * r) return; all++; if (g.own[i] === who) n++; }); return all ? n / all : 0; }   // how much of the ground within r is who's
  function minds(g, x0, y0, x1, y1) {                    // who grows in a box: {n: cells of each side's, m: the patch with the most of them}
    const n = [0, 0, 0], m = [0, 0, 0], by = new Map(); each(g, x0, y0, x1, y1, (i, cx, cy) => { const o = g.own[i]; if (!o || cx < x0 || cx > x1 || cy < y0 || cy > y1) return; n[o]++; by.set(g.mind[i], (by.get(g.mind[i]) || 0) + 1); if (!m[o] || by.get(g.mind[i]) > by.get(m[o])) m[o] = g.mind[i]; });
    return {n, m};
  }
  function count(g) { const m = new Map(); for (let i = 0; i < N; i++) if (g.own[i]) m.set(g.mind[i], (m.get(g.mind[i]) || 0) + 1); return m; }   // each patch's cells
  // ---- for a duel and for a match taken up again ----
  const A = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_', B = new Map([...A].map((c, i) => [c, i])), RL = Math.ceil(NX / 3);
  const holds = (g, j) => { for (let i = j * NX; i < (j + 1) * NX; i++) if (g.own[i]) return true; return false; };   // whether a row has anything in it
  function row(g, j) {                                   // row j: 17 letters, three cells each
    let s = ''; for (let x = 0; x < NX; x += 3) { let v = 0; for (let q = 0; q < 3; q++) v |= (x + q < NX ? g.own[j * NX + x + q] : 0) << 2 * q; s += A[v]; } return s;
  }
  function unrow(g, j, s, flip) {                        // ...and back, into row j. flip: the other phone's: theirs is yours. (What this phone has just cut itself stays cut till its salt is gone: the other's word is a moment old.) True: something changed
    if (typeof s !== 'string' || s.length !== RL || !(j >= 0 && j < NY)) return false;
    let ch = false;
    for (let x = 0; x < NX; x++) { let w = B.get(s[Math.floor(x / 3)]); w = w == null ? 0 : w >> 2 * (x % 3) & 3; if (w === 3) w = 0; if (flip && w) w = 3 - w; const i = j * NX + x; if (w && g.salt[i] > 0) w = 0; if (g.own[i] !== w) { if (g.own[i]) g.n[g.own[i]]--; if (w) g.n[w]++; g.own[i] = w; ch = true; } }
    if (ch) g.rev++;
    return ch;
  }
  function save(g) {                                     // the whole of it as one string: runs of cells alike
    const out = []; let i = 0;
    while (i < N) { const o = g.own[i], m = g.mind[i]; let n = 1; while (i + n < N && g.own[i + n] === o && g.mind[i + n] === m) n++; out.push(o ? `${n}.${o}.${m}` : `${n}`); i += n; }
    const some = a => { const q = []; for (let j = 0; j < N; j++) if (a[j] > 0.05) q.push(j + ':' + a[j].toFixed(1)); return q.join(); };
    const ds = []; for (let j = 0; j < N; j++) if (g.own[j]) ds.push(Math.round(g.d[j]));
    return JSON.stringify([1, g.seed, out.join(), ds.join(), some(g.salt), some(g.bare)]);
  }
  function load(W, H, s) {
    let a; try { a = JSON.parse(s); } catch (err) { return null; }
    if (!Array.isArray(a) || a[0] !== 1) return null;
    const g = make(W, H, a[1]); let i = 0, q = 0; const ds = String(a[3]).split(',').map(Number);
    for (const r of String(a[2]).split(',')) { const [n, o, m] = r.split('.').map(Number); for (let e = 0; e < n && i < N; e++, i++) if (o === 1 || o === 2) take(g, i, o, m | 0, ds[q++] || 0); }
    for (const [t, to] of [[a[4], g.salt], [a[5], g.bare]]) for (const p of String(t || '').split(',')) { const [j, v] = p.split(':').map(Number); if (j >= 0 && j < N && v > 0) to[j] = v; }
    return g;
  }
  return {NX, NY, N, RL, SLOWBACK, make, size, idx, at, mindAt, X, Y, wipe, disc, line, box, kill, open, shutBox, shutDisc, wetDisc, scar, wilt, fade, span, root, kindle, race, step, seed, parts, spots, heart, adopt, cover, minds, count, holds, row, unrow, save, load, noise, hash};
})();
