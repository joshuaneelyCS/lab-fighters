// Puts a piece of motion capture (a Mixamo animation) on the rig, as a clip: what the dancer's body does, joint by joint, in a
// pose's own numbers (js/rig.js: DEF), frame by frame, written to js/dances.js. js/moves.js adds every dance in there as a clip.
//   1. /Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup --python tools/blender/mixamo_sample.py -- dance.fbx out.json
//   2. node tools/rig/mocap.mjs out.json <id> [--from F] [--to F]     (frames; adds or replaces <id> in js/dances.js)
//   3. node tools/rig/audit.mjs <id>, and node tools/rig/film.mjs <id> --n 40 to look at it
// Made so far: gangnam, from source_assets/dances/gangnam.fbx, --from 10 (its first third of a second is standing still).
//
// The robot is nothing like a person: a huge head, short arms and legs, wide shoulders, boots as long as its shins. So it isn't the
// dancer's joints that are copied but what they do: the hips and feet go where the dancer's do by the ratio of the legs; the hands
// keep their direction and reach from the shoulder by the ratio of the arms (in front of the body, from between the shoulders: its
// own are far wider), and their way of facing; the body's turns are shared out along the spine by the rig. The rig's IK, limits and
// body keep it all together and out of itself, as they do for every other clip.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
globalThis.window = globalThis; await import(path.join(ROOT, 'js/rig.js'));
const R = LFRig, { sub, add, sc, dot, cross, len, nrm, qm, qc, qr, qn, twistOf, qframe, cl, sstep } = R.M, AT = R.AT, MID = R.MID;
const argv = process.argv.slice(2), num = (k, d) => argv.includes(k) ? +argv[argv.indexOf(k) + 1] : d;
const [src, id] = argv.filter((a, i) => !a.startsWith('--') && !(argv[i - 1] || '').startsWith('--'));
if (!src || !id) { console.log('node tools/rig/mocap.mjs sampled.json <id> [--from F] [--to F]'); process.exit(1); }
const C = JSON.parse(readFileSync(src, 'utf8')), FR = C.frames.slice(num('--from', 0), num('--to', C.frames.length)), RS = C.rest, N = FR.length;

const at = (f, n) => f[n].slice(0, 3), quat = m => { const r = m.slice(3); return qframe([r[0], r[3], r[6]], [r[1], r[4], r[7]], [r[2], r[5], r[8]]); };   // (rows: a row's numbers are the three axes' x, then y, then z)
const turned = (f, n) => qm(quat(f[n]), qc(quat(RS[n])));      // the turn taking a joint from its rest to now
const gap = (a, b) => len(sub(at(RS, a), at(RS, b)));
const legH = (gap('LeftUpLeg', 'LeftLeg') + gap('LeftLeg', 'LeftFoot') + gap('RightUpLeg', 'RightLeg') + gap('RightLeg', 'RightFoot')) / 2, armH = (gap('LeftArm', 'LeftForeArm') + gap('LeftForeArm', 'LeftHand') + gap('RightArm', 'RightForeArm') + gap('RightForeArm', 'RightHand')) / 2 + gap('LeftHand', 'LeftHandMiddle1') * 0.8;
const K = (R.LEG.L.D + R.LEG.R.D) / 2 / legH, KA = (R.ARM.L.D + R.ARM.R.D) / 2 / armH;   // the dancer's metres in the robot's units, by the legs and by the arms
const smooth = (xs, w) => xs.map((_, i) => { const a = Math.max(0, i - w), b = Math.min(xs.length, i + w + 1); let s = 0; for (let j = a; j < b; j++) s += xs[j]; return s / (b - a); });
const heading = q => { const f = qr(q, [0, -1, 0]); return Math.atan2(f[0], -f[1]); };
const unwrap = a => { for (let i = 1; i < a.length; i++) { while (a[i] - a[i - 1] > Math.PI) a[i] -= 2 * Math.PI; while (a[i] - a[i - 1] < -Math.PI) a[i] += 2 * Math.PI; } return a; };
// a turn as the rig's three numbers: bend forward, lean to its left, turn to its left
const three = q0 => { const q = q0[3] < 0 ? q0.map(v => -v) : q0, t = twistOf(q, [0, 0, 1]), w = qm(q, [0, 0, -Math.sin(t / 2), Math.cos(t / 2)]), l = len(w), a = 2 * Math.atan2(l, w[3]); return l < 1e-6 ? [0, 0, t] : [w[0] / l * a, w[1] / l * a, t]; };

// ---- where it stands, and which way it faces (the hips' quick swings stay in the hips) ----
const feet = FR.map(f => sc(add(sub(at(f, 'LeftFoot'), at(RS, 'LeftFoot')), sub(at(f, 'RightFoot'), at(RS, 'RightFoot'))), 0.5));
// (it stands with its boots far apart already, so a dancer's wide stance or long step is only partly added to that)
const STRIDE = [0.42, 0.6], TRAVEL = 0.75;                      // how much of the dancer's: out to the side, and forward; about the floor
const X = smooth(feet.map(v => v[0] * K * TRAVEL), 10), Y = smooth(feet.map(v => v[1] * K * TRAVEL), 10), YAW = smooth(unwrap(FR.map(f => heading(turned(f, 'Hips')))), 12);

// ---- the feet: how far off the floor (the lower of heel and toe), how far up on its toes, which way it points; a foot that is
// down is held where it landed, and its way to the next place is made while it is in the air, so nothing slides ----
const DOWN = 0.25, PAD = 2;
function footOf(side, s) {
  const P = FR.map((f, i) => {
    const q = turned(f, side + 'Foot'), ank = sub(at(f, side + 'Foot'), at(RS, side + 'Foot')), toe = sub(at(f, side + 'ToeBase'), at(RS, side + 'ToeBase')), fw = qr(q, [0, -1, 0]);
    const heel = Math.asin(cl(-fw[2], -1, 1)), up = Math.max(0, K * 0.8 * Math.min(toe[2], ank[2]));
    const mx = feet[i][0], my = feet[i][1], cy = Math.cos(YAW[i]), sy = Math.sin(YAW[i]), dx = K * (toe[0] - mx), dy = K * (toe[1] - my), a = cl((cy * dx + sy * dy) * STRIDE[0], s > 0 ? -1.6 : -2.6, s > 0 ? 2.6 : 1.6), b = (cy * dy - sy * dx) * STRIDE[1];
    return { x: X[i] + cy * a - sy * b, y: Y[i] + sy * a + cy * b, up, heel, head: Math.atan2(fw[0], -fw[1]) };
  });
  unwrap(P.map(p => p.head)).forEach((h, i) => { P[i].head = h; });
  const down = P.map(p => p.up < DOWN), pad = down.map((_, i) => down.slice(Math.max(0, i - PAD), i + PAD + 1).some(Boolean)), off = new Array(N).fill(null);
  for (let i = 0; i < N; i++) if (pad[i]) { let j = i; while (j + 1 < N && pad[j + 1]) j++; let m = i; while (!down[m]) m++; for (let x = i; x <= j; x++) off[x] = [P[m].x - P[x].x, P[m].y - P[x].y, P[m].head - P[x].head]; i = j; }
  const held = off.map(Boolean);
  for (let i = 0; i < N; i++) if (!held[i]) { let a = i, b = i; while (a >= 0 && !held[a]) a--; while (b < N && !held[b]) b++; const oa = a >= 0 ? off[a] : off[b], ob = b < N ? off[b] : oa, k = a < 0 || b >= N ? 0 : sstep(0, 1, (i - a) / (b - a)); off[i] = oa.map((v, n) => v + (ob[n] - v) * k); }
  return P.map((p, i) => ({ x: p.x + off[i][0], y: p.y + off[i][1], head: p.head + off[i][2], up: held[i] && down[i] ? 0 : p.up, heel: p.heel }));
}
const FOOT = { F: footOf('Left', 1), G: footOf('Right', -1) };

// ---- a finger's curl: the turns between its bones added up ----
const curl = (f, side, fin) => { const p = [at(f, side + 'Hand'), ...[1, 2, 3, 4].map(j => at(f, `${side}Hand${fin}${j}`))], g = p.slice(1).map((v, i) => nrm(sub(v, p[i]))); return [0, 1, 2].reduce((s, j) => s + Math.acos(cl(dot(g[j], g[j + 1]), -1, 1)), 0); };

const rows = FR.map((f, i) => {
  const p = { x: X[i], y: Y[i], yaw: YAW[i] }, un = v => qr([0, 0, -Math.sin(YAW[i] / 2), Math.cos(YAW[i] / 2)], v);
  const H = turned(f, 'Hips'), Ch = turned(f, 'Spine2'), Hd = turned(f, 'Head'), yq = [0, 0, Math.sin(YAW[i] / 2), Math.cos(YAW[i] / 2)];
  [p.hb, p.hs, p.ht] = three(qm(qc(yq), H)); [p.cb, p.cs, p.ct] = three(qm(qc(H), Ch)); [p.nb, p.ns, p.nt] = three(qm(qc(Ch), Hd));
  p.nb *= 0.75; p.ns *= 0.75; p.nt *= 0.85;                    // its head is a great glass dome: it turns it less than a person does
  const h = un(sc(sub(sub(at(f, 'Hips'), at(RS, 'Hips')), feet[i]), K)); p.sx = h[0] * 0.7; p.sy = -h[1] * 0.7; p.drop = 0.5 - h[2] * 0.8;
  for (const [k, s] of [['F', 1], ['G', -1]]) {
    const F = FOOT[k][i], sd = k === 'F' ? 'L' : 'R', ball = [AT[sd].ball[0] - MID[0], AT[sd].ball[1] - MID[1], 0], w = un(sub(add(ball, [F.x, F.y, 0]), [X[i], Y[i], 0]));
    p[k + 'y'] = cl(s * (F.head - YAW[i]), -0.5, 0.9);
    const ty = s * p[k + 'y'], bx = AT[sd].ball[0] - AT[sd].ankle[0], by = AT[sd].ball[1] - AT[sd].ankle[1];   // (the rig turns a foot about its ankle: the ball is what has to stay where it is)
    const tb = [AT[sd].ankle[0] - MID[0] + Math.cos(ty) * bx - Math.sin(ty) * by, AT[sd].ankle[1] - MID[1] + Math.sin(ty) * bx + Math.cos(ty) * by];
    p[k + 'o'] = s * (w[0] - tb[0]); p[k + 'f'] = -(w[1] - tb[1]); p[k + 'u'] = F.up; p[k + 'p'] = cl(F.heel, -0.4, 0.8);
  }
  const iC = qc(Ch);
  for (const [k, side, s, sd] of [['l', 'Left', 1, 'L'], ['r', 'Right', -1, 'R']]) {
    const hand = g => { const a = at(g, side + 'Hand'); return add(a, sc(sub(at(g, side + 'HandMiddle1'), a), 0.8)); }, A = at(f, side + 'Arm'), G = hand(f);
    const v = qr(iC, sub(G, A)), c = qr(iC, sub(G, sc(add(at(f, 'LeftArm'), at(f, 'RightArm')), 0.5))), sh = AT[sd].shoulder;
    // a hand raised over the shoulder goes as high as it can reach (its arms are shorter than its head is wide)
    const r = len(v) / armH, up = cl(nrm(v)[2] / 0.6, 0, 1), V = r < 0.97 && up > 0 ? sc(v, (r + (0.97 - r) * up * up * (3 - 2 * up)) / r) : v;
    const t = add(sh, sc(V, KA)), w = cl((-c[1] - 0.08) / 0.22, 0, 1); t[0] += (MID[0] + KA * c[0] - t[0]) * w;
    const low = 1 - sstep(0.0, 0.5, nrm(v)[2]), front = w * low * sstep(1.3, 0.9, Math.abs(KA * c[0]) / 7);   // in front of its chest, which is far deeper than a person's: so further forward
    t[1] += (MID[1] - (9.3 + 6 * cl(-c[1] - 0.25, 0, 0.35)) - t[1]) * front;
    p[k + 'o'] = s * (t[0] - MID[0]); p[k + 'f'] = MID[1] - t[1]; p[k + 'u'] = t[2];
    const ld = nrm(v), e0 = qr(iC, sub(at(f, side + 'ForeArm'), A)), e1 = sub(e0, sc(ld, dot(e0, ld))), e = len(e1) > 0.01 ? nrm(e1) : [s * 0.5, 1, 0];
    const mixd = (a, b) => a + (b - a) * 0.7 * front; p[k + 'po'] = mixd(s * e[0], 1); p[k + 'pf'] = mixd(-e[1], 0.15); p[k + 'pu'] = mixd(e[2], -0.3); p[k + 'pw'] = 0.85; p[k + 'cf'] = 0.32 * front;   // (and its elbows out, clear of it)
    // which way the palm and the knuckles face, as the body sees it
    const d = nrm(sub(at(f, side + 'HandMiddle1'), at(f, side + 'Hand'))), across = sub(at(f, side + 'HandIndex1'), at(f, side + 'HandPinky1')), th = nrm(sub(across, sc(d, dot(across, d)))), palm = sc(cross(th, d), -s), pl = qr(iC, palm), kn = qr(iC, d);
    p[k + 'qo'] = s * pl[0]; p[k + 'qf'] = -pl[1]; p[k + 'qu'] = pl[2]; p[k + 'qw'] = 1; p[k + 'ko'] = s * kn[0]; p[k + 'kf'] = -kn[1]; p[k + 'ku'] = kn[2]; p[k + 'kw'] = 0.8;
    const mid = (curl(f, side, 'Middle') + curl(f, side, 'Ring') + curl(f, side, 'Pinky')) / 3;
    p[k + 'fc'] = cl(-1 + (mid - 0.9) * 1.25 / 3.1, -0.85, 0.35); p[k + 'ix'] = cl((mid - curl(f, side, 'Index') - 0.8) / 1.5, 0, 1); p[k + 'th'] = cl((1.6 - curl(f, side, 'Thumb')) / 0.8, 0, 0.8);
  }
  // two hands meeting: kept as the dancer crosses them, one over the other (the robot's gloves are far bigger)
  const a = [p.lo, p.lf, p.lu], b = [-p.ro, p.rf, p.ru], g = sub(b, a), near = 5.6;
  if (len(g) < near) { const dd = qr(iC, sub(at(f, 'RightHand'), at(f, 'LeftHand'))), n = nrm(add(sc(nrm(g), 0.4), nrm([dd[0], -0.35 * dd[1], dd[2] + 0.02]))), m = sc(add(a, b), 0.5), A = sub(m, sc(n, near / 2)), B = add(m, sc(n, near / 2)); p.lo = A[0]; p.lf = A[1]; p.lu = A[2]; p.ro = -B[0]; p.rf = B[1]; p.ru = B[2]; }
  return p;
});
const KEYS = Object.keys(rows[0]).concat('glow');
for (const k of KEYS) { if (k === 'glow') continue; const w = /^[lr](o|f|u|qo|qf|qu|ko|kf|ku|fc|ix|th|po|pf|pu|cf)$/.test(k) ? 2 : /^[FG]p$/.test(k) ? 1 : /^(nb|ns|nt|hb|hs|ht|cb|cs|ct)$/.test(k) ? 1 : 0; if (w) { const c = smooth(rows.map(r => r[k]), w); rows.forEach((r, i) => { r[k] = c[i]; }); } }
// ---- tried on the rig: where its own body pushes a hand out, or its arm can't reach, that is where the hand is put, smoothly ----
const HK = ['lo', 'lf', 'lu', 'ro', 'rf', 'ru'];
for (let pass = 0; pass < 3; pass++) {
  for (const r of rows) { const S = R.solve(r), iq = qc(S.q[2]); for (const [k, sd, s] of [['l', 'L', 1], ['r', 'R', -1]]) { const v = add(AT.chest, qr(iq, sub(S.hand[sd].at, S.x[2]))); r[k + 'o'] = s * (v[0] - MID[0]); r[k + 'f'] = MID[1] - v[1]; r[k + 'u'] = v[2]; } }
  for (const k of HK) { const c = smooth(rows.map(r => r[k]), pass < 2 ? 2 : 1); rows.forEach((r, i) => { r[k] = c[i]; }); }
}
// and where a leg can't reach its foot, the hips are lower for a while round it, so the knee bends rather than the hips dropping
{ const need = rows.map(r => Math.max(0, R.solve(r).low)), most = need.map((_, i) => Math.max(...need.slice(Math.max(0, i - 4), i + 5))), g = smooth(most, 4); rows.forEach((r, i) => { r.drop += Math.min(4, g[i]); }); }
for (const k of ['F', 'G']) rows.forEach((r, i) => { if (FOOT[k][i].up === 0) r[k + 'u'] = 0; });   // (down is down)
rows.forEach(r => { r.glow = 0.3 + 0.5 * cl((r.drop - 0.5) / 1.6, 0, 1); });

// ---- packed: each number's least and most, then every frame's numbers as 16-bit steps between them ----
const lo = KEYS.map(k => Math.min(...rows.map(r => r[k]))), hi = KEYS.map((k, j) => Math.max(lo[j] + 1e-3, ...rows.map(r => r[k]))), buf = Buffer.alloc(N * KEYS.length * 2);
rows.forEach((r, i) => KEYS.forEach((k, j) => buf.writeUInt16LE(Math.round((r[k] - lo[j]) / (hi[j] - lo[j]) * 65535), (i * KEYS.length + j) * 2)));
const out = path.join(ROOT, 'js', 'dances.js'), have = {}; try { globalThis.LF_DANCES = null; (0, eval)(readFileSync(out, 'utf8')); for (const k in globalThis.LF_DANCES) if (globalThis.LF_DANCES[k].rig === R.VERSION) have[k] = globalThis.LF_DANCES[k]; } catch (e) {}
have[id] = { rig: R.VERSION, fps: C.fps, n: N, keys: KEYS, lo: lo.map(v => +v.toFixed(4)), hi: hi.map(v => +v.toFixed(4)), data: buf.toString('base64') };
writeFileSync(out, `// Dances made from motion capture (Mixamo animations) by tools/rig/mocap.mjs: for each its frame rate, how many frames, which of a
// pose's numbers it has (js/rig.js: DEF), each one's least and most, and every frame's numbers as 16-bit steps between them
// (little-endian, base64). js/anim.js's capture() reads them; js/moves.js adds them as clips. Not edited by hand.
(typeof window !== 'undefined' ? window : globalThis).LF_DANCES = ${JSON.stringify(have)};
`);
console.log(`${id}: ${N} frames, ${KEYS.length} numbers each, ${(buf.length / 1024).toFixed(0)} KB; the legs x${K.toFixed(2)}, the arms x${KA.toFixed(2)}`);
