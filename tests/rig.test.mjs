// Checks of the character rig (js/rig.js) and what it does to the robot's mesh, without a browser: the standard skeleton and the
// mesh painted to it, limbs that never change length, joints that stay inside their limits, hands and feet that go where they are
// put (and stop, rather than stretch, when they can't), nothing that flips or jumps, a body that keeps its volume, and the animation
// lab's handles. ANIMATION_GUIDE.md. Usage: node tests/rig.test.mjs
import path from 'path'; import fs from 'fs'; import { fileURLToPath } from 'url'; import { read } from '../tools/rig/mesh.mjs';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'); globalThis.window = globalThis;
for (const f of ['js/rig', 'js/anim', 'js/dances', 'js/moves', 'js/cine-props', 'js/cine-wins', 'animation-lab/edit']) await import(`${ROOT}/${f}.js`);
const R = LFRig, A = LFAnim, E = LFEdit, { sub, add, sc, dot, len, nrm, qr, qc, qm, cl } = R.M, D2R = Math.PI / 180, SD = ['L', 'R'];
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
let seed = 7; const rnd = (a = 0, b = 1) => { seed = (seed * 16807) % 2147483647; return a + (b - a) * seed / 2147483647; }, r2 = v => Math.round(v * 100) / 100;
// a pose with every number anywhere (far past what a body does too)
const WILD = { x: 20, y: 20, z: 8, yaw: 7, pitch: 2, roll: 2, squash: 0.2, drop: 6, sx: 5, sy: 5, hb: 1.2, hs: 0.9, ht: 1.2, cb: 1.4, cs: 1, ct: 1.4, nb: 1.2, ns: 1, nt: 2, bal: 1, puff: 1 };
const wild = (k = 1) => { const p = {}; for (const n of R.KEYS) { const d = R.DEF[n], w = WILD[n] || (/^[lr](o|f|u)$/.test(n) ? 16 : /^[FG](o|f)$/.test(n) ? 8 : /^[FG]u$/.test(n) ? 6 : 1.6); p[n] = d + rnd(-w, w) * k; } p.drop = Math.abs(p.drop); p.z = Math.max(0, p.z); p.Fu = Math.max(0, p.Fu); p.Gu = Math.max(0, p.Gu); for (const n of R.KEYS) if (/^[lr](sp|hp|hd|pw|qw|kw|ix)$|^bal$|^[FG]h$/.test(n)) p[n] = cl(p[n], 0, 1); return p; };
const CLIPS = A.list().map(c => c.id), every = f => { for (const id of CLIPS) { const n = Math.min(40, Math.ceil(A.len(id) / 0.09)); for (let i = 0; i <= n; i++) { const t = A.len(id) * i / n; f(R.full(A.sample(id, t)), id, t); } } };

// ---------- 1. the skeleton and the mesh on it ----------
{
  const need = ['pelvis', 'spine', 'chest', 'neck', 'head', ...SD.flatMap(s => ['clav', 'shoulder', 'upper', 'fore', 'cuff', 'hand', 'fing', 'ftip', 'index', 'itip', 'thumb', 'hip', 'thigh', 'shin', 'foot', 'toe'].map(n => n + s))];
  check('the standard skeleton: hips, two spine joints, neck, head; collar bones, shoulders, elbows, wrists, fingers; hips, knees, ankles, toes', need.every(n => R.IX[n] != null) && R.JOINTS.length === need.length, R.JOINTS.length + ' joints');
  check('every joint hangs from one before it, all the way down to the hips (one root)', R.JOINTS.every((j, i) => i === 0 ? j.p === -1 : j.p >= 0 && j.p < i));
  check('its axes are three square unit directions at every joint', R.JOINTS.every(j => { const { b, s, t } = j.axes; return [b, s, t].every(v => Math.abs(len(v) - 1) < 1e-6) && Math.max(...[[b, s], [b, t], [s, t]].map(([u, v]) => Math.abs(dot(u, v)))) < 0.07; }));
  const M = read(), m = M.meta;
  check('the mesh in index.html is painted to this skeleton (layout 2, the same joints in the same order)', M.layout === 2 && m.rig.v === R.VERSION && m.rig.joints.join() === R.JOINTS.map(j => j.name).join());
  let off = 0, used = new Set(); for (let i = 0; i < M.n; i++) { let s = 0; for (let k = 0; k < 4; k++) { s += M.w[i * 4 + k]; if (M.w[i * 4 + k] > 0) used.add(M.bone[i * 4 + k]); } off = Math.max(off, Math.abs(s - 1)); }
  check('every vertex is held fully, by up to four joints', off < 0.005 && Math.max(...used) < R.NB, { off, joints: used.size });
  const bot = fs.readFileSync(path.join(ROOT, 'animation-lab/bot.js'), 'utf8');
  check('the animation lab has the same mesh (node tools/rig/lab.mjs)', bot.includes(M.b64));
  // at rest the mesh is exactly as it was modelled
  const pal = R.bones({ x: R.MID[0], y: R.MID[1], z: 0, squash: 0 }); let far = 0;
  const rest = R.solve({ x: R.MID[0], y: R.MID[1] }), worst = Math.max(...R.JOINTS.map((j, i) => len(sub(rest.x[i], j.at))));
  for (let i = 0; i < M.n; i += 7) { const p = [M.P[i * 3], M.P[i * 3 + 1], M.P[i * 3 + 2]], q = R.skin(pal, p, M.bone.subarray(i * 4, i * 4 + 4), M.w.subarray(i * 4, i * 4 + 4)); far = Math.max(far, len(sub(p, q))); }
  check('at rest the robot is as it was modelled: no joint or vertex moves (under 0.1 of its 50 units)', worst < 0.1 && far < 0.1, { joint: r2(worst), vertex: r2(far) });
}

// ---------- 2. limbs keep their length, and the body holds together, whatever it is told to do ----------
{
  const pairs = R.JOINTS.filter(j => j.p >= 0 && !/^thumb/.test(j.name)).map(j => [j.i, j.p, len(sub(j.at, R.JOINTS[j.p].at))]);
  const measure = (p, o) => { const S = R.solve(p); if (S.x.some(v => !v.every(Number.isFinite)) || S.q.some(v => !v.every(Number.isFinite))) { o.nan++; return S; } for (const [a, b, L] of pairs) o.len = Math.max(o.len, Math.abs(len(sub(S.x[a], S.x[b])) - L)); for (const q of S.q) o.q = Math.max(o.q, Math.abs(Math.hypot(...q) - 1)); return S; };
  const w = { nan: 0, len: 0, q: 0 }; for (let i = 0; i < 4000; i++) measure(wild(), w);
  check('4000 poses of random numbers, far past what a body does: never a broken number', w.nan === 0);
  check('...and no bone ever a hair longer or shorter (joints stay exactly their own distance apart)', w.len < 1e-6 && w.q < 1e-6, w);
  const c = { nan: 0, len: 0, q: 0 }; let n = 0; every(p => { measure(p, c); n++; });
  check(`...nor anywhere in the ${CLIPS.length} clips`, c.nan === 0 && c.len < 1e-6, { poses: n, off: c.len });
  // the joints' own turns, measured from the solved skeleton, not from what was asked
  const lim = (S, o, soft = 1.5) => { const a = E.angles(S); for (const [j, k, L] of [['spine', 'bend', 'spine'], ['chest', 'bend', 'chest'], ['neck', 'bend', 'neck'], ['head', 'bend', 'head'], ['head', 'twist', 'head'], ['chest', 'twist', 'chest']]) { const [lo, hi] = R.LIMITS[L][k].map(v => v / D2R); const by = Math.max(lo - a[j][k], a[j][k] - hi); if (by > soft) o[j + ' ' + k] = Math.max(o[j + ' ' + k] || 0, Math.round(by)); }
    for (const s of SD) for (const [v, [lo, hi], w] of [[S.hand[s].bend, R.LIMITS.elbow.bend, 'elbow'], [S.foot[s].bend, R.LIMITS.knee.bend, 'knee']]) if (v < lo - 1e-6 || v > hi + 1e-6) o[w] = v / D2R; };
  const bad = {}; seed = 11; for (let i = 0; i < 3000; i++) lim(R.solve(wild()), bad);
  check('back, neck, head, elbows and knees never pass their limits, whatever is asked (an elbow or a knee never bends backwards)', !Object.keys(bad).length, bad);
}

// ---------- 3. hands and feet go where they are put ----------
{
  let miss = 0, n = 0, over = 0, elbow = -1; seed = 3;
  for (let i = 0; i < 1500; i++) {                      // anywhere the arm reaches, clear of the body
    const p = { ...A.pose('stand'), lo: rnd(11, 16), lf: rnd(-3, 8), lu: rnd(16, 34), ro: rnd(11, 16), rf: rnd(-3, 8), ru: rnd(16, 34) }, S = R.solve(p, { why: true });
    for (const s of SD) { const H = S.hand[s], sh = S.x[R.IX['upper' + s]], d = len(sub(H.want, sh)), inside = ['helmet', 'visor', 'chest', 'belly', 'thighL', 'thighR'].some(n => { const [j, a, b, r] = R.PROXIES[n]; return len(sub(H.want, R.M.segNear(H.want, R.place(S, j, a), R.place(S, j, b)))) < r + 2.7; }); if (d < 11.2 && d > 4.5 && !inside) { n++; miss = Math.max(miss, len(sub(H.at, H.want))); } }
  }
  check('a hand put anywhere its arm reaches (clear of the body) is there, to within a quarter of a unit (its height is 50)', n > 500 && miss < 0.25, { tried: n, worst: r2(miss) });
  seed = 5; for (let i = 0; i < 600; i++) { const p = { ...A.pose('stand'), ro: rnd(14, 40), rf: rnd(-30, 40), ru: rnd(0, 60) }, S = R.solve(p), sh = S.x[R.IX.upperR]; over = Math.max(over, len(sub(S.hand.R.at, sh)) - R.ARM.R.D * 1.12); }
  check('a hand aimed past its reach stops at the arm\'s length', over < 0.01, r2(over));
  // the elbow goes to the side it is pointed to
  for (const [po, pf, pu] of [[1, 0, 0], [0.3, -1, 0], [0.4, 0, -1], [0.2, 0.2, 1]]) { const p = { ...A.pose('stand'), ro: 10, rf: 8, ru: 25.5, rpo: po, rpf: pf, rpu: pu, rpw: 1 }, S = R.solve(p), sh = S.x[R.IX.upperR], dir = nrm(sub(S.hand.R.at, sh)), e = nrm(R.M.perp(sub(S.hand.R.elbow, sh), dir)), w = nrm(R.M.perp(nrm(qr(S.q[2], [-po, -pf, pu])), dir)); elbow = elbow === -1 ? dot(e, w) : Math.min(elbow, dot(e, w)); }
  check('an elbow swings to the side it is pointed to', elbow > 0.8, r2(elbow));
  // feet: planted through every sort of hips, the knees doing the work
  let slip = 0, knee = 0, under = 0; seed = 9;
  for (let i = 0; i < 1500; i++) {
    const p = { ...A.pose('stand'), drop: rnd(0, 6), sx: rnd(-3, 3), sy: rnd(-2, 3), hb: rnd(-0.3, 0.5), hs: rnd(-0.25, 0.25), ht: rnd(-0.5, 0.5), Fo: rnd(-1, 4), Ff: rnd(-3, 4), Go: rnd(-1, 4), Gf: rnd(-3, 4), Fy: rnd(-0.2, 0.5), Gy: rnd(-0.2, 0.5) }, S = R.solve(p);
    for (const s of SD) { const k = s === 'L' ? 'F' : 'G', g = s === 'L' ? 1 : -1, want = [R.AT[s].ankle[0] - R.MID[0] + g * p[k + 'o'], R.AT[s].ankle[1] - R.MID[1] - p[k + 'f']], b = R.place(S, 'foot' + s, R.AT[s].ankle); if (S.foot[s].pitch < 0.02) slip = Math.max(slip, Math.hypot(b[0] - want[0], b[1] - want[1])); knee = Math.max(knee, S.foot[s].bend / D2R); for (const e of ['ball', 'toe']) under = Math.max(under, -R.place(S, 'toe' + s, R.AT[s][e])[2]); }
  }
  check('planted feet stay where they stand while the hips move about over them', slip < 0.35, r2(slip));
  check('...the knees bending to take it up, and no toe going through the floor', knee > 50 && under < 0.2, { knee: Math.round(knee), under: r2(under) });
}

// ---------- 4. out of its own body, and without a jump ----------
{
  let deep = 0, worst = ''; seed = 21;
  for (let i = 0; i < 2500; i++) {                       // hands aimed anywhere round and inside the body
    const p = { ...A.pose('stand'), lo: rnd(-4, 15), lf: rnd(-6, 12), lu: rnd(16, 40), ro: rnd(-4, 15), rf: rnd(-6, 12), ru: rnd(16, 40), cb: rnd(-0.2, 0.4), nb: rnd(-0.3, 0.3) }, S = R.solve(p);
    for (const s of SD) { const H = S.hand[s]; if (H.off > 0.4) continue; for (const n of ['helmet', 'chest', 'belly']) { const [j, a, b, r] = R.PROXIES[n], c = R.M.segNear(H.at, R.place(S, j, a), R.place(S, j, b)), by = r + 2.15 - len(sub(H.at, c)); if (by > deep) { deep = by; worst = n; } } }
  }
  check('a hand aimed into the helmet, the chest or the belly rests on it instead', deep < 1.6, { deepest: r2(deep), worst });
  // a small change in what is asked is a small change in the body: no elbow that flips over, no knee that snaps round
  let snap = 0, where = '', jumps = 0, steps = 0; seed = 33;
  const any = () => { for (;;) { const p = { ...A.pose('stand'), lo: rnd(2, 15), lf: rnd(-4, 11), lu: rnd(15, 36), ro: rnd(2, 15), rf: rnd(-4, 11), ru: rnd(15, 36), cb: rnd(-0.2, 0.3), ct: rnd(-0.4, 0.4), drop: rnd(0, 5), Ff: rnd(-3, 4), Fo: rnd(-1, 4), hs: rnd(-0.2, 0.2) }; if (!R.check(p).some(i => i.kind === 'clip')) return p; } };
  for (let i = 0; i < 300; i++) {
    const a = any(), b = any(); let was = null;
    for (let k = 0; k <= 120; k++) { const S = R.solve(A.mix(a, b, k / 120)), x = [S.hand.L.at, S.hand.R.at, S.hand.L.elbow, S.hand.R.elbow, S.x[R.IX.shinL], S.x[R.IX.shinR]]; steps++; if (was && Math.max(...x.map((v, j) => len(sub(v, was[j])))) > 1.2) jumps++; if (was) x.forEach((v, j) => { const d = len(sub(v, was[j])); if (d > snap) { snap = d; where = ['left hand', 'right hand', 'left elbow', 'right elbow', 'left knee', 'right knee'][j]; } }); was = x; }
  }
  check('going slowly from any pose to any other, nothing jumps: no hand, elbow or knee moves over 1.2 units in a 120th of the way, but for one step in thousands', jumps <= steps / 3000 && snap < 6, { steps, jumps, most: r2(snap), where });
}

// ---------- 5. the skin: the body keeps its volume ----------
{
  const M = read(), Q = new Float32Array(M.n * 3), vol = V => { let v = 0; for (let t = 0; t < M.T.length; t += 3) { const a = M.T[t] * 3, b = M.T[t + 1] * 3, c = M.T[t + 2] * 3; v += (V[a] * (V[b + 1] * V[c + 2] - V[b + 2] * V[c + 1]) + V[a + 1] * (V[b + 2] * V[c] - V[b] * V[c + 2]) + V[a + 2] * (V[b] * V[c + 1] - V[b + 1] * V[c])) / 6; } return v; }, v0 = vol(M.P);
  const skinned = p => { const pal = R.bones(p); for (let i = 0; i < M.n; i++) { const v = R.skin(pal, [M.P[i * 3], M.P[i * 3 + 1], M.P[i * 3 + 2]], M.bone.subarray(i * 4, i * 4 + 4), M.w.subarray(i * 4, i * 4 + 4)); Q[i * 3] = v[0]; Q[i * 3 + 1] = v[1]; Q[i * 3 + 2] = v[2]; } return Q; };
  const out = {}; for (const [id, ts] of Object.entries({ flex: [0.9, 2.1, 4.4], crossed: [2], wiggle: [1.2, 2.2], dance: [1.5, 4], gangnam: [2.5, 6.7], kneel: [3], fistpump: [1, 1.4], walk: [0.2], down: [3], cheerup: [1.5] })) out[id] = Math.min(...ts.map(t => { const p = R.full(A.sample(id, t)); p.puff = p.lmu = p.rmu = p.squash = 0; return r2(vol(skinned(p)) / v0 * 100); }));
  check('bent, raised, twisted or folded up, it keeps at least 97% of its volume (nothing caves in or wrings out)', Object.values(out).every(v => v > 97 && v < 103), out);
  // an elbow bent right up and a forearm turned right over: the sleeve stays as thick as it was
  const thick = (p, sd) => { const P = skinned(p), S = R.solve(p), a = S.hand[sd].elbow, b = S.hand[sd].wrist, d = nrm(sub(b, a)), ra = R.AT[sd].elbow, rb = R.AT[sd].wrist, rd = nrm(sub(rb, ra)), L = len(sub(rb, ra)); let n = 0, r = 0, r0 = 0; for (let i = 0; i < M.n; i++) { const v = [M.P[i * 3], M.P[i * 3 + 1], M.P[i * 3 + 2]], w = sub(v, ra), k = dot(w, rd) / L; if (k < 0.35 || k > 0.8 || (sd === 'L') !== v[0] > 0) continue; const e = len(sub(w, sc(rd, dot(w, rd)))); if (e > 4) continue; const u = sub([P[i * 3], P[i * 3 + 1], P[i * 3 + 2]], a); n++; r0 += e; r += len(sub(u, sc(d, dot(u, d)))); } return r / r0; };
  const th = { 'elbow bent up': r2(thick(A.pose({ like: 'stand', right: 'cheek' }), 'R')), 'palm turned over': r2(thick(A.pose({ like: 'stand', right: { at: [14, 6, 24], turn: 85, hand: 'open' } }), 'R')), 'palm turned up': r2(thick(A.pose({ like: 'stand', right: { at: [14, 6, 24], turn: -85, hand: 'open' } }), 'R')) };
  check('a forearm keeps its thickness however the elbow bends and the palm turns (within a tenth)', Object.values(th).every(v => v > 0.9 && v < 1.1), th);
  // the JavaScript skinning is the shader's: the same numbers in both
  check('the shader has the same joints, palette and crease as the tools', R.SKIN.includes(`uB[${R.SIZE}]`) && R.SIZE === R.NB * 2 + 2 && R.SIZE <= 80, R.SIZE + ' vec4s');
}

// ---------- 6. what the checks catch ----------
{
  const says = spec => R.check(A.pose(spec)).map(i => i.kind);
  check('a good pose has nothing to say', says({ like: 'stand' }).length === 0 && says({ like: 'proud' }).length === 0);
  check('...a hand in the helmet is caught', says({ like: 'stand', right: { at: [3, 0, 36] } }).includes('clip'));
  check('...a hand out of reach', says({ like: 'stand', right: { at: [24, 8, 30] } }).includes('reach'));
  check('...a head turned too far', says({ like: 'stand', head: { turn: 120 } }).includes('limit'));
  check('...a wrist bent too far', says({ like: 'stand', right: { on: 'up', bend: 100 } }).includes('limit'));
  check('...weight that would fall over', says({ like: 'stand', hips: { fwd: 6, bend: 40 }, torso: { bend: 50 } }).includes('balance'));
}

// ---------- 7. the lab's handles and text ----------
{
  const base = R.full(A.sample('fists', 1)), S = R.solve(base), bad = [];
  for (const h of E.HANDLES) { const a = h.at(S), to = add(a, [0.6, -0.4, 0.5]), q = h.drag(base, to), b = h.at(R.solve(q)); if (!/elbow|knee|palm|knuck/.test(h.id) ? len(sub(b, to)) > 0.75 : len(sub(b, to)) > len(sub(a, to)) + 0.05) bad.push([h.id, r2(len(sub(b, to)))]); if (Object.values(q).some(v => !Number.isFinite(v))) bad.push([h.id, 'nan']); }
  check('each handle of the animation lab takes its part where it is dragged', !bad.length, bad);
  const wrong = []; for (const n of ['pelvis', 'chest', 'head', 'clavL', 'upperR', 'foreL', 'handR', 'fingL', 'shinR', 'footL']) for (const d of E.dofs(n)) { const v = d.get(base), to = cl(v + (d.unit ? 7 : 0.3), ...d.range), q = d.get(d.set(base, to)); if (Math.abs(q - to) > (d.unit ? 1.5 : 0.1)) wrong.push([n, d.label, r2(to), r2(q)]); }
  check('each joint\'s sliders turn it by what they say', !wrong.length, wrong);
  let far = 0, at = ''; for (const id of ['flex', 'crossed', 'point', 'kneel', 'cast-ball', 'showHero', 'punkRiff']) for (const t of [0.4, 1.3]) { const p = R.full(A.sample(id, t)), q = A.pose((0, eval)('(' + E.code(p) + ')'), A.pose('rest')), a = R.solve(p), b = R.solve(q); a.x.forEach((v, i) => { const d = len(sub(v, b.x[i])); if (d > far) { far = d; at = id; } }); }
  check('a pose written out as text and read back is the same pose', far < 0.5, { worst: r2(far), at });
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
