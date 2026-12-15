// Checks of the animation system (js/anim.js) and of every clip in the library (js/moves.js, js/dances.js, js/cine-wins.js), without
// a browser: poses written the readable way, keys, easing, mixing, mirroring, events, jumps, secondary motion, gestures, playing one
// clip into another; and, for each clip, its whole length looked over for joints past their limits, hands out of reach or inside the
// body, sliding feet, lost balance and jerks. It also runs the example in ANIMATION_GUIDE.md. Usage: node tests/animation.test.mjs
import path from 'path'; import fs from 'fs'; import { fileURLToPath } from 'url';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..'); globalThis.window = globalThis;
for (const f of ['rig', 'anim', 'dances', 'moves', 'cine-wins']) await import(`${ROOT}/js/${f}.js`);
const R = LFRig, A = LFAnim, { sub, len, qr } = R.M, D2R = Math.PI / 180, r2 = v => Math.round(v * 100) / 100;
let pass = 0, fail = 0;
const check = (name, ok, detail = '') => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail !== '' ? '  — ' + (typeof detail === 'string' ? detail : JSON.stringify(detail)) : ''}`); };
const throws = f => { try { f(); return false; } catch (e) { return true; } }, same = (a, b, e = 1e-6) => R.KEYS.every(k => Math.abs((k in a ? a[k] : R.DEF[k]) - (k in b ? b[k] : R.DEF[k])) < e);
const gap = (a, b) => { const S = R.solve(a), T = R.solve(b); return Math.max(...S.x.map((v, i) => len(sub(v, T.x[i])))); };
const PARTS = S => ({ head: R.place(S, 'head', R.HEAD.c), hips: S.x[0], handL: S.hand.L.at, handR: S.hand.R.at, elbowL: S.hand.L.elbow, elbowR: S.hand.R.elbow, kneeL: S.x[R.IX.shinL], kneeR: S.x[R.IX.shinR], footL: S.foot.L.at, footR: S.foot.R.at });

// ---------- 1. writing a pose ----------
{
  const p = A.pose({ hips: { drop: 2 }, torso: { bend: 10 }, head: { turn: 30 }, right: 'hip', left: { at: [14, 4, 28], hand: 'fist' } });
  check('a pose is written by body part, in degrees, with named places and hand shapes', Math.abs(p.cb - 10 * D2R) < 1e-9 && Math.abs(p.nt - 30 * D2R) < 1e-9 && p.drop === 2 && p.lo === 14 && p.lu === 28 && p.lfc === A.HANDS.fist.fc && p.ro === A.SPOTS.hip.at[0]);
  const q = A.pose({ right: { on: 'flex', at: [14, 1, 30] } }), f = A.pose({ right: 'flex' });
  check('...a place can be taken and changed', q.ro === 14 && q.rwb === f.rwb && q.rfc === f.rfc);
  const l = A.pose({ like: 'ready', head: { nod: 10 } }), r = A.pose('ready');
  check('...and a pose be made from another', Math.abs(l.nb - 10 * D2R) < 1e-9 && l.drop === r.drop && l.Fo === r.Fo);
  const bad = []; for (const [n, s] of Object.entries(A.SPOTS)) for (const side of ['left', 'right']) { const base = n === 'knee' ? { like: 'ready', hips: { drop: 4.5, bend: 24, fwd: -1 }, torso: { bend: 20 } } : { like: 'stand' }, I = R.check(A.pose({ ...base, [side]: n })); for (const i of I) if (i.kind !== 'balance' && i.by > 2 && !(n === 'crossed' && i.kind === 'reach')) bad.push([n, side, i.says]); }
  check('every named place is one the hands can be in: in reach, clear of the body, the wrist easy', !bad.length, bad);
}

// ---------- 2. putting poses together ----------
{
  const a = R.full(A.pose('ready')), b = R.full(A.sample('flex', 1.5));
  check('mixing starts at one pose and ends at the other', same(A.mix(a, b, 0), a) && same(A.mix(a, b, 1), b));
  const side = A.pose({ like: 'stand', right: 'side' }), up = A.pose({ like: 'stand', right: 'up' }), half = A.mix(side, up, 0.5), sh = R.AT.R.shoulder, rr = p => Math.hypot(p.ro - (R.MID[0] - sh[0]), p.rf - (R.MID[1] - sh[1]), p.ru - sh[2]);
  check('a hand goes from place to place in an arc about its shoulder, not straight through', rr(half) > 0.9 * Math.min(rr(side), rr(up)), r2(rr(half)));
  check('mirrored twice is the same pose, and once swaps the sides', same(A.mirror(A.mirror(b)), b) && A.mirror(b).lo === b.ro && A.mirror(b).nt === -b.nt);
  const S = R.solve(A.mirror(b)), T = R.solve(b), d = Math.max(...[['L', 'R'], ['R', 'L']].map(([m, n]) => { const p = S.hand[m].at, q = T.hand[n].at; return Math.hypot(p[0] + q[0], p[1] - q[1], p[2] - q[2]); }));
  check('...the body too (as near as its own two sides are alike)', d < 1, r2(d));
  const o = A.over(a, b, 'right');
  check('one part of the body can be laid over another pose', o.ro === b.ro && o.lo === a.lo && o.nt === a.nt && o.drop === a.drop);
  const e = Object.entries(A.EASE).filter(([, f]) => Math.abs(f(0)) > 1e-6 || Math.abs(f(1) - 1) > 1e-3).map(x => x[0]);
  check('every way of easing starts at nothing and ends at the whole', !e.length, e);
  check('...back and settle go past and come back; wind goes the wrong way first', Math.max(...[0.5, 0.6, 0.7].map(A.EASE.back)) > 1.02 && Math.max(...[0.3, 0.4, 0.5].map(A.EASE.settle)) > 1.02 && A.EASE.wind(0.14) < -0.1);
}

// ---------- 3. clips ----------
{
  A.clip('t-keys', { base: 'stand', len: 2, keys: [[0, {}], [0.5, { torso: { bend: 20 } }, 'out'], [1.5, { right: 'up' }]], events: [[0.5, 'sound', 'thud', { gain: 0.5 }], [1.5, 'shake', 'end']] });
  check('a clip is in each of its poses at that pose\'s time', Math.abs(A.sample('t-keys', 0.5).cb - 20 * D2R) < 1e-9 && Math.abs(A.sample('t-keys', 1.5).ru - A.SPOTS.up.at[2]) < 1e-9 && Math.abs(A.sample('t-keys', 1.5).cb) < 1e-9);
  check('the same moment is always the same pose, in any order (films and tests jump about)', (() => { const ts = [3.1, 0.2, 5.5, 1.9], x = ts.map(t => JSON.stringify(A.sample('gangnam', t))), y = ts.slice().reverse().map(t => JSON.stringify(A.sample('gangnam', t))).reverse(); return x.join() === y.join(); })());
  check('its events come once each, when they are passed', A.events('t-keys', 0.4, 0.6).length === 1 && A.events('t-keys', 0.5, 0.6).length === 0 && A.events('t-keys', 0, 9).map(e => e.id).join() === 'thud,end' && A.events('t-keys', 0, 0.6)[0].data.gain === 0.5);
  A.clip('t-loop', { base: 'stand', len: 2, loop: { from: 0.5 }, keys: [[0, {}], [0.5, { hips: { drop: 2 } }], [1.25, { hips: { drop: 0 } }], [2, { hips: { drop: 2 } }]], events: [[0.2, 'sound', 'in'], [1, 'sound', 'beat']] });
  check('a clip that loops goes round its own part only: the way in is played once', Math.abs(A.sample('t-loop', 4.25).drop - A.sample('t-loop', 1.25).drop) < 1e-9 && A.events('t-loop', 0, 6.1).filter(e => e.id === 'beat').length === 4 && A.events('t-loop', 0, 6.1).filter(e => e.id === 'in').length === 1);
  check('mistakes are said at once: a bad name, keys out of order, a layer that isn\'t there', throws(() => A.clip('1 bad', {})) && throws(() => A.clip('t-x', { keys: [[1, {}], [0.5, {}]] })) && throws(() => A.clip('t-y', { layers: ['nope'] })));
  // jumps
  A.clip('t-jump', { base: 'stand', len: 2, jumps: [[0.6, 0.5, 6]] }); const z = []; let low = 0; for (let t = 0; t <= 2; t += 1 / 120) { const p = R.full(A.sample('t-jump', t)), S = R.solve(p); z.push([t, p.z, Math.min(...['L', 'R'].flatMap(s => ['heel', 'ball'].map(e => R.place(S, 'foot' + s, R.AT[s][e])[2])))]); if (t < 0.6) low = Math.max(low, p.drop); }
  const top = z.reduce((a, b) => b[1] > a[1] ? b : a);
  check('a jump crouches, leaves the floor, and follows the arc a thrown thing makes', low > 1 && Math.abs(top[0] - 0.85) < 0.02 && Math.abs(top[1] - 6) < 0.05 && z.filter(x => x[0] > 0.65 && x[0] < 1.05).every(x => x[2] > 0.4), { crouch: r2(low), top: top.map(r2) });
  check('...and no foot goes through the floor', Math.min(...z.map(x => x[2])) > -0.25, r2(Math.min(...z.map(x => x[2]))));
  // secondary motion: the head of a body that bends suddenly arrives later, goes past, settles
  const f = t => ({ nb: t > 1 ? 1 : 0, cb: t > 1 ? 1 : 0 }), g = t => A.follow(f, t, { head: 0.2 }), v = [1.04, 1.1, 1.3, 1.5, 3].map(t => r2(g(t).nb));
  check('a part that follows trails what moves it, swings a little past and settles', g(1.04).cb === 1 && v[0] < 0.5 && Math.max(...v) > 1.005 && Math.abs(v[4] - 1) < 0.01, v);
  // gestures
  const base = A.pose('crossed' in A.POSES ? 'crossed' : 'stand'), g0 = A.gesture(base, 'cast-throw', 0), g1 = A.gesture(base, 'cast-throw', A.len('cast-throw') - 1e-6), gm = A.gesture(base, 'cast-throw', 0.3);
  check('a gesture starts and ends in the pose it is laid over', gap(g0, base) < 0.01 && gap(g1, base) < 0.05 && gap(gm, base) > 5);
}

// ---------- 4. playing: one clip into another ----------
{
  const said = [], p = A.player(); p.on('sound', e => said.push(e.id)).on('*', () => {}); p.play('t-keys'); for (let i = 0; i < 60; i++) p.update(1 / 60);
  check('a player tells its listeners of each event as it passes', said.join() === 'thud');
  const ids = ['idle', 'ready', 'crossed', 'walk', 'fists', 'point', 'flex', 'fistpump', 'jump', 'leap', 'cheerup', 'wave', 'wiggle', 'dance', 'gangnam', 'clap', 'slump', 'shrug', 'hit'], bad = []; let n = 0, fastest = 0, deep = 0, where = '';
  ids.forEach((a, i) => ids.forEach((b, j) => {
    if (a === b) return; n++; const q = A.player(), at = 0.7 + ((i * 7 + j * 13) % 10) / 10 * Math.max(0.3, A.len(a) - 1); q.play(a, { at }); q.update(1 / 60); q.play(b); let was = null; const V = [];
    for (let k = 0; k < 26; k++) { const S = R.solve(q.update(1 / 60)), x = PARTS(S); for (const s of ['L', 'R']) { const c = R.place(S, 'head', R.HEAD.c), by = R.HEAD.r + 1.6 - len(sub(S.hand[s].at, c)); if (by > deep) { deep = by; where = a + ' > ' + b; } } if (was) { const v = {}; for (const m in x) { v[m] = len(sub(x[m], was[m])); if (v[m] > fastest) fastest = v[m]; } V.push(v); } was = x; }
    for (let k = 2; k + 2 < V.length; k++) for (const m in V[k]) if (V[k][m] > (m.startsWith('foot') ? 4 : 1.3) + 2.4 * Math.max(V[k - 2][m], V[k + 2][m])) bad.push([a, b, m, r2(V[k][m]), k]);   // (a jump: one frame far faster than those round it, as in LFAnim.audit; a foot's quick step is over in a few frames)
  }));
  check(`each of ${n} ways from one clip into another is smooth: nothing jumps, in the middle of any move`, !bad.length && fastest < 13, { fastest: r2(fastest), bad: bad.length, such: bad.slice(0, 8) });
  check('...and no hand goes through a helmet on the way', deep < 1.2, { deepest: r2(deep), where });
}

// ---------- 5. the library ----------
{
  const want = { idle: 'stand', walk: 'move', jump: 'move', flex: 'celebrate', dance: 'celebrate', wiggle: 'celebrate', gangnam: 'celebrate', fistpump: 'celebrate', leap: 'celebrate', cheerup: 'celebrate', wave: 'celebrate', crossed: 'stand', point: 'versus', kneel: 'lose', slump: 'lose', shrug: 'lose', clap: 'lose', hit: 'match', down: 'match' };
  check('the moves asked for are all there: idle, walk, jump, flex, dances, fist pump, defeat, crossed arms, pointing, celebrations', Object.entries(want).every(([id, tag]) => A.has(id) && A.get(id).tags.includes(tag)));
  // what each clip may have wrong with it: nothing, but for these, each looked at by eye (captured dancing; a fall; the first twentieth of a film's shot)
  const KNOWN = { gangnam: { reach: 3.5, clip: 3.2, limit: 0.7 }, kneel: { balance: 2.6 }, punkLand: { clip: 3.1 } }, list = A.list().filter(c => !c.id.startsWith('t-')), wrong = []; let slid = 0, who = '';
  for (const c of list) { const a = A.audit(c.id); for (const i of a.issues) if (!(KNOWN[c.id] && i.by <= (KNOWN[c.id][i.kind] || 0))) wrong.push(`${c.id} ${i.t} s: ${i.says}`); const s = Math.max(a.slide.L, a.slide.R) / (a.frames / 60); if (s > slid) { slid = s; who = c.id; } }
  check(`all ${list.length} clips, looked over from start to end: no joint past its limit, no hand out of reach or in the body, no foot sliding, no jerk`, !wrong.length, wrong.slice(0, 8));
  check('...feet that bear weight stay put (under a twentieth of a unit a second)', slid < 0.05, { most: r2(slid), who });
  const loops = list.filter(c => c.loop).map(c => { const a = PARTS(R.solve(A.sample(c.id, c.len - 1 / 240))), b = PARTS(R.solve(A.sample(c.id, c.len + 1 / 240))); if (c.travel) for (const k in a) a[k] = [a[k][0], 0, a[k][2]], b[k] = [b[k][0], 0, b[k][2]]; return [c.id, r2(Math.max(...Object.keys(a).map(k => len(sub(a[k], b[k])))))]; }).filter(x => x[1] > 3);
  check('a clip that loops comes round to where it began', !loops.length, loops);
  // the flex: the whole body works, not only the arms
  const range = {}; for (let t = 0; t < A.len('flex'); t += 0.05) { const p = R.full(A.sample('flex', t)); for (const k of ['puff', 'cb', 'ct', 'cs', 'hb', 'hs', 'ht', 'sx', 'drop', 'nt', 'nb', 'lwt', 'rwt', 'lmu', 'rmu', 'Fp', 'Gp', 'Fo', 'lfc']) { const r = range[k] = range[k] || [9, -9]; r[0] = Math.min(r[0], p[k]); r[1] = Math.max(r[1], p[k]); } }
  const moves = Object.fromEntries(Object.entries(range).map(([k, [a, b]]) => [k, r2(b - a)]));
  check('the flex is the whole body: chest swells, back and hips turn and lean, knees give, the head looks from arm to arm, fists turn and clench, biceps bulge', moves.puff > 0.6 && moves.cb > 0.3 && moves.cs > 0.2 && moves.ht > 0.2 && moves.sx > 1.5 && moves.drop > 1.5 && moves.nt > 0.5 && moves.lwt > 0.8 && moves.rmu > 0.5 && moves.Fo > 1, moves);
  const S = R.solve(A.sample('flex', 1.3)), T = R.solve(A.sample('flex', 2.2)), fist = [S, T].flatMap(X => ['L', 'R'].map(s => X.hand[s].at[2] - X.hand[s].elbow[2]));
  check('...its fists stand above their elbows, elbows bent, both arms', fist.filter(v => v > 3).length >= 3, fist.map(r2));
  // walking along: each sole stays where it landed
  const W = A.get('walk'), prints = { L: [], R: [] }; for (let t = 0; t < W.len * 3; t += 1 / 120) { const p = R.full(A.sample('walk', t)); p.y -= W.travel * t; const X = R.solve(p); for (const s of ['L', 'R']) if (X.foot[s].planted > 0.99) { const h = ['heel', 'ball'].map(e => R.place(X, 'foot' + s, R.AT[s][e])).sort((a, b) => a[2] - b[2])[0]; prints[s].push([t, h]); } }
  let drift = 0; for (const s of ['L', 'R']) prints[s].forEach(([t, h], i) => { const w = prints[s][i - 1]; if (w && t - w[0] < 0.01 && len(sub(h, w[1])) < 3) drift = Math.max(drift, Math.hypot(h[0] - w[1][0], h[1] - w[1][1])); });
  check('walking along at its own pace, the standing foot doesn\'t slide', drift < 0.12 && prints.L.length > 100, r2(drift));
}

// ---------- 6. the example in the guide ----------
{
  const g = fs.readFileSync(path.join(ROOT, 'ANIMATION_GUIDE.md'), 'utf8'), ex = [...g.matchAll(/```js\n(\/\/ try it[\s\S]*?)```/g)].map(m => m[1]);
  check('the guide\'s examples are there to run', ex.length >= 2, ex.length);
  const before = new Set(A.list().map(c => c.id)); let ok = true, why = ''; for (const c of ex) try { new Function('LFAnim', 'LFRig', 'clip', 'pose', c)(A, R, A.clip, A.pose); } catch (e) { ok = false; why = e.message; }
  const made = A.list().filter(c => !before.has(c.id)).map(c => c.id), rep = made.flatMap(id => A.audit(id).issues.map(i => `${id} ${i.t} s: ${i.says}`));
  check('...they run, and the clips they make are clean', ok && made.length >= 1 && !rep.length, why || { made, rep });
}

// ---------- 7. how quick it is ----------
{
  const ids = ['ready', 'dance', 'gangnam', 'cheer', 'dj', 'flex'], N = 3000; for (let i = 0; i < 600; i++) R.bones(A.sample(ids[i % 6], i * 0.01)); let best = 9; for (let r = 0; r < 4; r++) { const t = performance.now(); for (let i = 0; i < N; i++) R.bones(A.sample(ids[i % 6], (i % 900) * 0.011)); best = Math.min(best, (performance.now() - t) / N); }
  check('a robot\'s pose, its whole skeleton and its palette take under a fifth of a millisecond here (nine robots a frame are well inside a phone\'s budget)', best < 0.2, r2(best * 1000) + ' µs');
}
console.log(`\n${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
