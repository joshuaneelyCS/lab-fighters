// Checks of the animation system (js/anim.js) and of every clip in the library (js/moves.js, js/dances.js, js/cine-wins.js), without
// a browser: poses written the readable way, keys, easing, mixing, mirroring, events, jumps, secondary motion, gestures, playing one
// clip into another; and, for each clip, its whole length looked over for joints past their limits, hands out of reach or inside the
// body, sliding feet, lost balance and jerks. It also runs the example in ANIMATION_GUIDE.md. Usage: node tests/animation.test.mjs
import path from 'path'; import fs from 'fs'; import { fileURLToPath } from 'url'; import { read } from '../tools/rig/mesh.mjs';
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
  const ids = ['idle', 'ready', 'crossed', 'walk', 'fists', 'point', 'flex', 'fistpump', 'jump', 'leap', 'cheerup', 'wave', 'wiggle', 'dance', 'gangnam', 'yuh', 'clap', 'slump', 'shrug', 'hit'], bad = []; let n = 0, fastest = 0, deep = 0, where = '';
  ids.forEach((a, i) => ids.forEach((b, j) => {
    if (a === b) return; n++; const q = A.player(), at = 0.7 + ((i * 7 + j * 13) % 10) / 10 * Math.max(0.3, A.len(a) - 1); q.play(a, { at }); q.update(1 / 60); q.play(b); let was = null; const V = [];
    for (let k = 0; k < 26; k++) { const S = R.solve(q.update(1 / 60)), x = PARTS(S); for (const s of ['L', 'R']) { const c = R.place(S, 'head', R.HEAD.c), by = R.HEAD.r + 1.6 - len(sub(S.hand[s].at, c)); if (by > deep) { deep = by; where = a + ' > ' + b; } } if (was) { const v = {}; for (const m in x) { v[m] = len(sub(x[m], was[m])); if (v[m] > fastest) fastest = v[m]; } V.push(v); } was = x; }
    for (let k = 2; k + 2 < V.length; k++) for (const m in V[k]) if (V[k][m] > (m.startsWith('foot') ? 4 : 1.3) + 2.4 * Math.max(V[k - 2][m], V[k + 2][m])) bad.push([a, b, m, r2(V[k][m]), k]);   // (a jump: one frame far faster than those round it, as in LFAnim.audit; a foot's quick step is over in a few frames)
  }));
  check(`each of ${n} ways from one clip into another is smooth: nothing jumps, in the middle of any move`, !bad.length && fastest < 13, { fastest: r2(fastest), bad: bad.length, such: bad.slice(0, 8) });
  check('...and no hand goes through a helmet on the way', deep < 1.2, { deepest: r2(deep), where });
}

// ---------- 4b. the celebrations: round and round, through their turns, and on to the next, without a cut ----------
{
  const CELES = ['flex', 'wiggle', 'dance', 'gangnam', 'yuh', 'floss', 'goggles', 'sixseven', 'shuffle', 'moonwalk', 'robot', 'aura', 'tubeman', 'kicks', 'fistpump', 'leap', 'cheerup', 'wave', 'crossed', 'dab', 'shh', 'nap', 'cold', 'airspin', 'backflip', 'bow'], NAMES = R.JOINTS.map(j => j.name), WHOLE = Math.PI * 2, turnOf = p => p.yaw || 0;
  // what is seen to move: each joint, and a point 3 units off it each way, so that a hand flipping over shows as well
  const seen = p => { const S = R.solve(p), o = []; for (const j of R.JOINTS) for (const d of [[0, 0, 0], [3, 0, 0], [0, 3, 0], [0, 0, 3]]) o.push(R.place(S, j.name, j.at.map((v, i) => v + d[i]))); return o; };
  const most = (a, b) => { let m = 0, w = 0; for (let i = 0; i < a.length; i++) { const d = len(sub(a[i], b[i])); if (d > m) { m = d; w = i; } } return [m, NAMES[w >> 2]]; };
  // a cut: a step that is still there however near together the two moments are
  const cuts = (f, a, b) => { const out = []; let t0 = a, p0 = f(a); for (let t = a + 1 / 120; t <= b; t += 1 / 120) { const p1 = f(t); if (most(p0, p1)[0] > 0.3) { let lo = t0, hi = t, pl = p0, ph = p1; while (hi - lo > 1e-6) { const m = (lo + hi) / 2, pm = f(m); if (most(pl, pm)[0] > most(pm, ph)[0]) { hi = m; ph = pm; } else { lo = m; pl = pm; } } const [d, n] = most(pl, ph); if (d > 0.3) out.push([r2(hi), n, r2(d)]); } t0 = t; p0 = p1; } return out; };
  const all = {}, seams = {}; for (const id of CELES) {
    const d = A.get(id), span = d.len - d.from, c = cuts(t => seen(A.sample(id, t)), 0, d.len + Math.min(span, 1.5)); if (c.length) all[id] = c.slice(0, 4);
    let m = 0; for (let k = -2; k <= 2; k++) { const [a, b, e] = [-1, 0, 1].map(i => seen(A.sample(id, d.len + (k + i) / 60))); m = Math.max(m, most(a.map((v, i) => v.map((x, j) => 2 * b[i][j] - x)), e)[0]); } seams[id] = r2(m);   // how far from carrying straight on: where it comes round again, its speed is the same too
  }
  check('no celebration cuts: not in the middle, not in a turn, not where it comes round again', !Object.keys(all).length, all);
  check('...and each comes round at the speed it was going', Object.values(seams).every(v => v < 5), seams);
  // left in the middle of a turn, or after one: the turn goes on round to the front, and is never unwound
  const back = [], fast = []; for (const id of ['cheerup', 'dance', 'wiggle']) for (let at = 0.2; at < A.len(id); at += 0.23) for (const to of [null, 'wave']) {
    const M = A.mover(() => A.sample('idle', 1)), now = at; M.go(id, 0); let y = turnOf(M.pose(now - 1 / 60)), was = seen(M.pose(now)), go = turnOf(M.pose(now)) - y, sum = 0, far = 0; y = turnOf(M.pose(now)); M.go(to, now);
    for (let k = 1; k < 75; k++) { const p = M.pose(now + k / 60), q = seen(p), d = ((turnOf(p) - y + Math.PI) % WHOLE + WHOLE) % WHOLE - Math.PI; sum += d; far = Math.max(far, Math.abs(sum)); y = turnOf(p); const [g, n] = most(was, q); if (g > 10) fast.push([id, r2(at), n, r2(g)]); was = q; }
    const spin = id !== 'wiggle' && Math.abs(go) > 0.03; if (spin ? sum * Math.sign(go) < -0.6 : far > 3.2) back.push([id, r2(at), to, r2(sum), r2(far)]);
  }
  check('a turn left in the middle is finished the way it was going, and one that is done is not unwound', !back.length, back.slice(0, 6));
  check('...at no more than a throw\'s pace', !fast.length, fast.slice(0, 6));
  // picks one on top of another, quicker than he can get to them; and a dance pulled along and held back to a song
  const M = A.mover(() => A.sample('idle', 1)); let now = 0, was = null, v = null; const jumps = []; let next = 0, i = 0;
  while (now < 12) { if (now >= next) { M.go([...CELES, null][(i * 7) % 27], now); next = now + [0.1, 0.5, 0.22, 0.9, 0.3, 0.15][i++ % 6]; } const a = seen(M.pose(now)); if (was) { const g = most(was, a); if (v != null && g[0] > 4 + 2.4 * v) jumps.push([r2(now), M.id, g[1], r2(g[0])]); v = g[0]; } was = a; now += 1 / 60; }
  check('picked one on top of another, he still goes smoothly from each to the next', !jumps.length, jumps.slice(0, 6));
  const D = A.mover(null); D.go('dance', 0, { at: 8 }); let top = 0; was = null; for (let k = 0; k < 600; k++) { D.nudge(0.4 * Math.sin(k / 40) / 60); const a = seen(D.pose(k / 60)); if (was) top = Math.max(top, most(was, a)[0]); was = a; }
  check('a dance hurried and held back to keep to a song has no jump in it', top < 11, r2(top));
}

// ---------- 5. the library ----------
{
  const want = { idle: 'stand', walk: 'move', jump: 'move', flex: 'celebrate', dance: 'celebrate', wiggle: 'celebrate', gangnam: 'celebrate', yuh: 'celebrate', fistpump: 'celebrate', leap: 'celebrate', cheerup: 'celebrate', wave: 'celebrate', crossed: 'stand', floss: 'dance', moonwalk: 'dance', robot: 'dance', backflip: 'celebrate', dab: 'versus', heroland: 'versus', point: 'versus', kneel: 'lose', slump: 'lose', shrug: 'lose', clap: 'lose', hit: 'match', down: 'match' };
  check('the moves asked for are all there: idle, walk, jump, flex, dances, fist pump, defeat, crossed arms, pointing, celebrations', Object.entries(want).every(([id, tag]) => A.has(id) && A.get(id).tags.includes(tag)));
  // what each clip may have wrong with it: nothing, but for these, each looked at by eye (captured dancing; a fall; the first twentieth of a film's shot)
  const KNOWN = { gangnam: { reach: 3.5, clip: 3.2, limit: 0.7 }, punkLand: { clip: 3.1 } }, list = A.list().filter(c => !c.id.startsWith('t-')), wrong = []; let slid = 0, who = '';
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
  // YUH (after the owner's video of it): a hit a second, the fists from above the shoulders down to the ribs as a knee comes up to the
  // chest, the right one in front of it, the left one out to the side with the body thrown the other way
  const Y = [0.66, 1.05, 1.68, 2.1].map(t => R.solve(R.full(A.sample('yuh', t)))), up = X => Math.min(X.hand.L.at[2], X.hand.R.at[2]), kneeUp = (X, s) => X.x[R.IX['shin' + s]][2], headX = X => R.place(X, 'head', R.HEAD.c)[0] - X.x[0][0];
  check('the YUH: fists up, down with the right knee, up again, down with the left, leaning away from it', up(Y[0]) > 32 && up(Y[2]) > 32 && up(Y[1]) < 24 && up(Y[3]) < 24 && kneeUp(Y[1], 'R') > 18 && kneeUp(Y[3], 'L') > 17 && kneeUp(Y[1], 'L') < 12 && kneeUp(Y[3], 'R') < 12 && headX(Y[3]) < -4, { fists: Y.map(X => r2(up(X))), knees: [r2(kneeUp(Y[1], 'R')), r2(kneeUp(Y[3], 'L'))], lean: r2(headX(Y[3])) });
  const side = Math.max(...Array.from({ length: 130 }, (_, i) => Math.abs(R.place(R.solve(R.full(A.sample('yuh', i * 0.02))), 'head', R.HEAD.c)[0] - R.MID[0])));
  check('...and its head stays over its spot, near enough: the results show all of it on either side', side < 12.5, r2(side));
  // a pose as it is (some of its numbers, the rest left at rest) is the same body as the pose with every number filled in: the rig takes
  // one for whole only if it is (a lifted foot and an aimed elbow together were once enough, and the YUH came out as nothing at all)
  const odd = []; for (const c of list) for (const k of [0.1, 0.45, 0.8]) { const p = A.sample(c.id, c.len * k), q = R.solve(p), f = R.solve(R.full(p)); if (q.x.some((v, i) => !(len(sub(v, f.x[i])) < 1e-6))) odd.push(c.id); }
  check('every clip\'s own poses, left as they are, come out as a whole body', !odd.length, [...new Set(odd)].slice(0, 6));
  // on its knees (the results' kneel, a match's knockout): the skin of both knees on the floor from the landing on, the boots rolled over
  // behind them, the hips over the shins and not out in front of the knees. A crouch leaning forward isn't a kneel (the owner, 2026-12-17)
  const mesh = read(), NM = R.JOINTS.map(j => j.name), PARTOF = { shin: 'knee', thigh: 'knee', foot: 'boot', toe: 'boot' }, SKINS = {}; for (let i = 0; i < mesh.n; i++) { let k = 0; for (let j = 1; j < 4; j++) if (mesh.w[i * 4 + j] > mesh.w[i * 4 + k]) k = j; const n = NM[mesh.bone[i * 4 + k]], part = PARTOF[n.slice(0, -1)]; if (part) (SKINS[part + n.slice(-1)] = SKINS[part + n.slice(-1)] || []).push(i); }
  const lowest = (pal, list) => { let z = 9; for (const i of list) z = Math.min(z, R.skin(pal, [0, 1, 2].map(c => mesh.P[i * 3 + c]), [0, 1, 2, 3].map(c => mesh.bone[i * 4 + c]), [0, 1, 2, 3].map(c => mesh.w[i * 4 + c]))[2]); return z; };
  for (const id of ['kneel', 'down']) {
    const d = A.get(id), land = A.events(id, 0, 3).find(e => e.id === 'knees').t, o = { knee: [9, -9], boot: [9, -9], behind: 9, hips: 9, lean: -99 };
    for (let t = land + 0.02; t < d.len; t += 0.11) {
      const p = A.sample(id, t), X = R.solve(p), pal = R.bones(p), head = R.place(X, 'head', R.HEAD.c);
      for (const s of ['L', 'R']) {
        for (const k of ['knee', 'boot']) { const z = lowest(pal, SKINS[k + s]); o[k] = [Math.min(o[k][0], z), Math.max(o[k][1], z)]; }
        const kn = X.x[R.IX['shin' + s]]; o.behind = Math.min(o.behind, R.place(X, 'foot' + s, R.AT[s].toe)[1] - kn[1]); o.hips = Math.min(o.hips, X.x[0][1] - kn[1]); if (t > d.from) o.lean = Math.max(o.lean, kn[1] - head[1]);
      }
    }
    for (const k in o) o[k] = Array.isArray(o[k]) ? o[k].map(r2) : r2(o[k]);
    check(`${id}: really on its knees: both knees on the floor from the landing on, the boots lying behind them`, o.knee[0] > -0.4 && o.knee[1] < 0.25 && o.boot[0] > -0.4 && o.boot[1] < 0.25 && o.behind > 8, o);
    check('...its hips over its shins, and as it stays there its head no further out than a hung head is: kneeling, not leaning', o.hips > 0.5 && o.lean < 8, { hips: o.hips, lean: o.lean });
  }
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
