// Checks of js/mycelium.js on its own, the ground the Foxfire Fungus spreads over: it creeps out evenly enough, stops at its reach, goes round what is
// closed to it, two patches never join, a cut leaves two pieces, and a row (a duel) or the whole grid (a match taken up again) comes back the same.
// No browser. Usage: node tests/mycelium.test.mjs
import '../js/mycelium.js';
const M = globalThis.LFMyc, W = 400, H = 800;
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const mean = a => a.reduce((p, q) => p + q, 0) / a.length;
const grow = (g, secs, ms, pre = () => {}) => { const P = new Map(ms.map(m => [m.id, { own: m.own, v: m.v || 9.6, reach: m.reach || 440 }])); for (let t = 0; t < secs; t += 0.1) { M.open(g); pre(g); for (const m of ms) M.seed(g, m.own, m.id, m.x, m.y, 10); M.step(g, 0.1, P); } };
const mid = { id: 1, own: 1, x: 200, y: 400 };
const edge = (g, a) => { let r = 0; for (let q = 4; q < 500; q += 2) if (M.at(g, 200 + Math.cos(a) * q, 400 + Math.sin(a) * q)) r = q; return r; };

{ // how fast, how even
  const rates = [], spread = [];
  for (let s = 1; s <= 24; s++) { const g = M.make(W, H, s); grow(g, 14, [mid]); const r = Array.from({ length: 32 }, (_, i) => edge(g, i / 32 * 6.2832)); rates.push((mean(r) - 10) / 14 / 9.6); spread.push(Math.min(...r) / Math.max(...r)); }
  check('its edge goes about as fast as it is told, whatever the floor (24 seeds)', mean(rates) > 0.8 && mean(rates) < 1.1 && Math.min(...rates) > 0.7 && Math.max(...rates) < 1.25, { mean: +mean(rates).toFixed(2), min: +Math.min(...rates).toFixed(2), max: +Math.max(...rates).toFixed(2) });
  check('...and runs out in fingers and bays, not a circle', mean(spread) < 0.85 && mean(spread) > 0.3, +mean(spread).toFixed(2));
  const a = M.make(W, H, 5), b = M.make(W, H, 5); grow(a, 9, [mid]); grow(b, 9, [mid]);
  check('the same seed grows the same way twice', a.own.every((v, i) => v === b.own[i]));
}
{ // reach
  const g = M.make(W, H, 3); grow(g, 60, [Object.assign({ reach: 150 }, mid)]); let far = 0; for (let i = 0; i < M.N; i++) if (g.own[i]) far = Math.max(far, Math.hypot(M.X(g, i) - 200, M.Y(g, i) - 400));
  check('it stops at its reach', far <= 152 && far > 120, +far.toFixed(0));
}
{ // what is closed to it
  const wall = g => M.shutBox(g, 120, 330, 280, 350), g = M.make(W, H, 4); grow(g, 9, [mid], wall);
  check('a wall across its way: nothing under it, nothing straight behind it yet', ![140, 200, 260].some(x => M.at(g, x, 340)) && !M.at(g, 200, 318), { behind: M.at(g, 200, 318) });
  grow(g, 16, [mid], wall);
  check('...but it comes round the ends in time', !M.at(g, 200, 340) && !!M.at(g, 200, 318));
  M.scar(g, 120, 330, 280, 350, 15); grow(g, 4, [mid]);
  check('the wall gone: the floor it stood on is still bare seconds later', [140, 200, 260].filter(x => M.at(g, x, 340)).length === 0);
  grow(g, 30, [mid]); check('...and grown over in the end', [140, 200, 260].filter(x => M.at(g, x, 340)).length === 3);
  M.open(g); M.shutDisc(g, 200, 460, 30); M.step(g, 0.1, new Map([[1, { own: 1, v: 9, reach: 440 }]])); check('acid spilled on it clears it at once', !M.at(g, 200, 460) && !!M.at(g, 200, 500));
}
{ // water
  const dry = M.make(W, H, 6), wet = M.make(W, H, 6); grow(dry, 10, [mid]); grow(wet, 10, [mid], g => M.wetDisc(g, 200, 400, 160)); check('it creeps faster over wet floor', wet.n[1] > dry.n[1] * 1.3, { dry: dry.n[1], wet: wet.n[1] });
}
{ // two patches
  const g = M.make(W, H, 8), two = [{ id: 1, own: 1, x: 200, y: 500 }, { id: 2, own: 2, x: 200, y: 300 }]; grow(g, 25, two);
  let touch = 0; for (let y = 0; y < M.NY; y++) for (let x = 0; x < M.NX - 1; x++) { const i = y * M.NX + x; if (g.own[i] && g.own[i + 1] && g.own[i] !== g.own[i + 1]) touch++; if (y < M.NY - 1 && g.own[i] && g.own[i + M.NX] && g.own[i] !== g.own[i + M.NX]) touch++; }
  check('two patches share the floor and never join: a seam stays between them', g.n[1] > 500 && g.n[2] > 500 && touch === 0, { n: g.n, touch });
}
{ // cut in two
  const g = M.make(W, H, 9); grow(g, 14, [mid]); const n0 = g.n[1], cut = M.line(g, 0, 350, 400, 350, 8, 1, 9), ps = M.parts(g, [mid]);
  check('a star\'s line through it: the piece without the mushroom comes loose', cut > 20 && ps.length >= 1 && ps[0].cells.length > 100 && ps[0].cells.every(i => M.Y(g, i) < 350) && g.n[1] === n0 - cut, { cut, loose: ps.map(p => p.cells.length) });
  const h = M.heart(g, ps[0].cells); check('...its new mushroom goes in the thick of it', ps[0].cells.includes(h.i) && h.y < 340, h);
  M.adopt(g, ps[0].cells, 2); const a0 = M.count(g).get(1), b0 = M.count(g).get(2); grow(g, 6, [mid, { id: 2, own: 1, x: h.x, y: h.y }]);
  const c = M.count(g); check('...and both go on growing, apart', c.get(1) > a0 && c.get(2) > b0, { first: [a0, c.get(1)], second: [b0, c.get(2)] });
  check('...nothing on the salted line yet', M.at(g, 200, 350) === 0);
  const g2 = M.make(W, H, 9); grow(g2, 14, [mid]); check('a line of the other side\'s own does not cut it', M.line(g2, 0, 350, 400, 350, 8, 2, 9) === 0 && M.at(g2, 200, 350) === 1);
  const far = M.span(g2, 1, 200, 400), n2 = g2.n[1]; M.wilt(g2, 1, 200, 400, far / 2); check('it dies from its mushroom outward: gone round where that stood, its tips still there', far > 80 && M.at(g2, 200, 400) === 0 && M.span(g2, 1, 200, 400) === far && g2.n[1] > 0 && g2.n[1] < n2, { far, n: [n2, g2.n[1]] });
  let near = 1e9; for (let i = 0; i < M.N; i++) if (g2.own[i]) near = Math.min(near, Math.hypot(M.X(g2, i) - 200, M.Y(g2, i) - 400)); M.wilt(g2, 1, 200, 400, far); check('...and all of it in the end', near > far / 2 - 15 && g2.n[1] === 0, { near, left: g2.n[1] });
}
{ // letters
  const g = M.make(W, H, 10); grow(g, 18, [{ id: 1, own: 1, x: 200, y: 560 }, { id: 2, own: 2, x: 90, y: 220 }]); M.line(g, 0, 500, 400, 520, 8, 1, 6);
  const rows = Array.from({ length: M.NY }, (_, j) => M.row(g, j)); const o = M.make(390, 700, 1); rows.forEach((r, j) => M.unrow(o, M.NY - 1 - j, r, true));
  let same = true; for (let j = 0; j < M.NY; j++) for (let x = 0; x < M.NX; x++) { const a = g.own[j * M.NX + x], b = o.own[(M.NY - 1 - j) * M.NX + x]; if ((a ? 3 - a : 0) !== b) same = false; }
  check('a duel\'s rows: the other phone has the same ground, end for end and side for side', same && o.n[1] === g.n[2] && o.n[2] === g.n[1], { host: g.n, guest: o.n, letters: rows[0].length });
  check('...a row that is no row is passed by', !M.unrow(o, 3, 'AAA', true) && !M.unrow(o, 200, rows[3], true) && !M.unrow(o, 3, null, true));
  const i = o.own.indexOf(1); o.n[1]--; o.own[i] = 0; o.salt[i] = 0.8; M.unrow(o, Math.floor(i / M.NX), rows[M.NY - 1 - Math.floor(i / M.NX)], true); check('...and what that phone has just cut itself stays cut for a moment', o.own[i] === 0);
  const s = M.save(g), b = M.load(W, H, s); const eq = k => g[k].every((v, q) => Math.abs(v - b[k][q]) < 0.6);
  check('kept and taken up again: the same ground, patches, salt and all', eq('own') && eq('mind') && eq('d') && eq('salt') && eq('bare') && g.n.join() === b.n.join(), { letters: s.length });
  grow(g, 3, [{ id: 1, own: 1, x: 200, y: 560 }, { id: 2, own: 2, x: 90, y: 220 }]); grow(b, 3, [{ id: 1, own: 1, x: 200, y: 560 }, { id: 2, own: 2, x: 90, y: 220 }]);
  check('...and it grows on much the same', Math.abs(g.n[1] - b.n[1]) < g.n[1] * 0.1, [g.n, b.n]);
  check('something that is no grid: none', M.load(W, H, '{"a":1}') === null && M.load(W, H, 'x') === null);
}
{ // cost
  const g = M.make(W, H, 2); grow(g, 40, [mid]); const t = performance.now(); for (let i = 0; i < 100; i++) { M.open(g); M.step(g, 0.0001, new Map([[1, { own: 1, v: 9, reach: 440 }]])); } const ms = (performance.now() - t) / 100;
  check('a step is cheap (well under a millisecond or two, ten times a second)', ms < 3, ms.toFixed(2) + ' ms');
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
