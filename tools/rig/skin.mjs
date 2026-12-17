// Paints the robot's mesh to the skeleton in js/rig.js: which joints each vertex follows, and how much. Run it again whenever a
// joint is moved in js/rig.js, and last of all after the robot's model is made again (tools/blender/lumen_bot.py ... lumen_tidy.py).
//   node tools/rig/skin.mjs [index.html] [--dry]        and then node tools/rig/lod.mjs, which makes the matches' lighter robot from it
// The shape, its shading and its paint are not touched: only the weights (and meta.rig, the joints they are for).
//   regions   the mesh is first shared between head, trunk, arms and legs. Each is certain in its middle (an arm past the armpit,
//             the trunk away from the shoulders...) and in between the share spreads evenly over the surface itself (a harmonic
//             field: every vertex the average of its neighbours). So an armpit belongs to whichever side it is really joined to,
//             however near the other is, and a glove beside a thigh takes none of it
//   joints    along a limb, the share passes from one joint to the next across the bend (elbow, knee, cuff, boot), over about a
//             limb's half-width each way, so it bends round like a tube. The sleeve's and the trouser's twist grows along them
//             (shoulder to upper, fore to cuff, hip to thigh)
//   fingers   how a glove is shared among its fingers is kept as tools/hand_rig.py painted it
//   four      each vertex keeps its four strongest joints
import '../../js/rig.js';
import { read, write, PAGE } from './mesh.mjs'; import { writeLab } from './lab.mjs';
const R = globalThis.LFRig, {sub, dot, len, nrm, sstep, cl} = R.M, A = R.AT, IX = R.IX;
const args = process.argv.slice(2), dry = args.includes('--dry'), page = args.find(a => !a.startsWith('--')) || PAGE;

export function paint(m) {
  const n = m.n, at = i => [m.P[i * 3], m.P[i * 3 + 1], m.P[i * 3 + 2]], names = m.names;
  // ---- the mesh's own neighbours ----
  const nb = Array.from({length: n}, () => new Set());
  for (let k = 0; k < m.T.length; k += 3) { const [a, b, c] = [m.T[k], m.T[k + 1], m.T[k + 2]]; nb[a].add(b).add(c); nb[b].add(a).add(c); nb[c].add(a).add(b); }
  const adj = nb.map(s => Uint16Array.from(s)), adw = adj.map((l, i) => Float32Array.from(l, j => 1 / Math.max(0.05, len(sub(at(i), at(j))))));
  // ---- what the old paint says is glove, and how it is shared among the fingers ----
  const PART = ['hand', 'fing', 'ftip', 'index', 'itip', 'thumb'], part = new Int8Array(names.length).fill(-1), side = names.map(x => /L$/.test(x) ? 'L' : /R$/.test(x) ? 'R' : ''), arm = names.map(x => /^(upper|fore|hand|fing|ftip|index|itip|thumb|shoulder|cuff)/.test(x));
  names.forEach((x, i) => { part[i] = PART.indexOf(x.replace(/\.?[LR]$/, '')); });
  const fin = new Float32Array(n * 6), oldArm = {L: new Float32Array(n), R: new Float32Array(n)};
  for (let i = 0; i < n; i++) {
    let s = 0;
    for (let k = 0; k < 4; k++) { const b = m.bone[i * 4 + k], w = m.w[i * 4 + k]; if (!w) continue; if (part[b] >= 0) { fin[i * 6 + part[b]] += w; s += w; } if (arm[b] && side[b]) oldArm[side[b]][i] += w; }
    if (s > 0.02) for (let k = 0; k < 6; k++) fin[i * 6 + k] /= s; else fin[i * 6] = 1;
  }
  // ---- regions: certain middles, shared out between them over the surface ----
  const REG = ['trunk', 'head', 'armL', 'armR', 'legL', 'legR'], own = new Int8Array(n).fill(-1), HC = R.HEAD.c, HR = R.HEAD.r;
  const along = (p, a, b) => dot(sub(p, a), nrm(sub(b, a)));
  for (let i = 0; i < n; i++) {
    const p = at(i), r = len(sub(p, HC)) - HR, ax = Math.hypot(p[0] - 0.45, p[1] - 1.8), mid = p[0] - 1.05;
    if (p[2] > 29.0 && ax > 5.0 && r < 3) { own[i] = 1; continue; }
    let done = false;
    for (const sd of ['L', 'R']) {
      const s = sd === 'L' ? 1 : -1, a = A[sd], t = along(p, a.shoulder, a.elbow), isArm = oldArm[sd][i];
      if (isArm > 0.5 && (t > 3.2 || p[2] < 22)) { own[i] = sd === 'L' ? 2 : 3; done = true; break; }
      if (!isArm && p[2] < 14.2 && s * mid > 0) { own[i] = sd === 'L' ? 4 : 5; done = true; break; }
    }
    if (done) continue;
    const dS = Math.min(len(sub(p, A.L.shoulder)), len(sub(p, A.R.shoulder)));
    if (p[2] > 19.8 && p[2] < 27.4 && dS > 4.4 && oldArm.L[i] + oldArm.R[i] < 0.5) own[i] = 0;
  }
  const F = new Float32Array(n * 6); const free = [];
  for (let i = 0; i < n; i++) if (own[i] >= 0) F[i * 6 + own[i]] = 1; else { free.push(i); const p = at(i); F[i * 6 + (p[2] > 28.6 ? 1 : 0)] = 1; }
  for (let it = 0; it < 1400; it++) {                  // relaxed until it settles
    let move = 0; const w = it < 1350 ? 1.6 : 1;
    for (const i of free) {
      const l = adj[i], lw = adw[i]; let s = 0; const v = [0, 0, 0, 0, 0, 0];
      for (let j = 0; j < l.length; j++) { const k = l[j] * 6, q = lw[j]; s += q; for (let c = 0; c < 6; c++) v[c] += F[k + c] * q; }
      for (let c = 0; c < 6; c++) { const o = F[i * 6 + c], x = o + (v[c] / s - o) * w; F[i * 6 + c] = x; move = Math.max(move, Math.abs(x - o)); }
    }
    if (move < 1e-5 && it > 1350) break;
  }
  // ---- joints ----
  const W = new Float32Array(n * R.NB), put = (i, j, w) => { if (w > 0) W[i * R.NB + IX[j]] += w; };
  for (let i = 0; i < n; i++) {
    const p = at(i), f = Array.from(F.subarray(i * 6, i * 6 + 6), v => cl(v, 0, 1)), sum = f.reduce((a, b) => a + b, 0) || 1; for (let c = 0; c < 6; c++) f[c] /= sum;
    // head and neck: the helmet rides on the head; the collar it sits in gives, between chest and head
    const h = f[1], hd = sstep(0.42, 0.98, h), nk = sstep(0.04, 0.5, h) * (1 - hd);
    put(i, 'head', hd); put(i, 'neck', nk);
    let trunk = f[0] + h - hd - nk;
    // the trunk: hips, spine, chest, up its height; the top of each shoulder goes partly with its collar bone
    const c1 = sstep(18.0, 21.9, p[2]), c2 = sstep(20.8, 25.0, p[2]);
    for (const sd of ['L', 'R']) { const near = sstep(5.6, 1.6, len(sub(p, A[sd].shoulder))) * 0.75 * sstep(21.5, 24.5, p[2]), c = trunk * near; put(i, 'clav' + sd, c); trunk -= c; }
    put(i, 'pelvis', trunk * (1 - c1)); put(i, 'spine', trunk * c1 * (1 - c2)); put(i, 'chest', trunk * c1 * c2);
    for (const sd of ['L', 'R']) {
      const a = A[sd], wa = f[sd === 'L' ? 2 : 3], wl = f[sd === 'L' ? 4 : 5];
      if (wa > 1e-4) {
        const s = along(p, a.shoulder, a.elbow), e = along(p, a.elbow, a.wrist), w = along(p, a.wrist, a.grip);
        const lower = sstep(-1.75, 1.75, e), hand = sstep(-0.75, 1.15, w), tw = cl(s / R.ARM[sd].L1, 0, 1), cf = cl((e - 0.4) / (R.ARM[sd].L2 - 0.4), 0, 1);
        put(i, 'shoulder' + sd, wa * (1 - lower) * (1 - tw)); put(i, 'upper' + sd, wa * (1 - lower) * tw);
        put(i, 'fore' + sd, wa * lower * (1 - hand) * (1 - cf)); put(i, 'cuff' + sd, wa * lower * (1 - hand) * cf);
        PART.forEach((k, j) => put(i, k + sd, wa * lower * hand * fin[i * 6 + j]));
      }
      if (wl > 1e-4) {
        const t = along(p, a.hip, a.knee), k = along(p, a.knee, a.ankle), z = p[2], L = R.LEG[sd];
        const low = sstep(-2.3, 2.3, k), foot = sstep(7.1, 4.9, z), tw = cl(t / L.L1, 0, 1), b = dot(sub(p, [a.ball[0], a.ball[1], 0]), L.k), toe = sstep(-1.6, 2.2, b) * sstep(6.2, 4.2, z);
        put(i, 'hip' + sd, wl * (1 - low) * (1 - tw)); put(i, 'thigh' + sd, wl * (1 - low) * tw); put(i, 'shin' + sd, wl * low * (1 - foot));
        put(i, 'foot' + sd, wl * low * foot * (1 - toe)); put(i, 'toe' + sd, wl * low * foot * toe);
      }
    }
  }
  return {W, F, own};
}
// each vertex's four strongest, as bytes that add up to 255
export function pack(W, n, NB) {
  const bone = new Uint8Array(n * 4), w = new Uint8Array(n * 4); let lost = 0;
  for (let i = 0; i < n; i++) {
    const l = []; for (let j = 0; j < NB; j++) if (W[i * NB + j] > 0.002) l.push([W[i * NB + j], j]);
    l.sort((a, b) => b[0] - a[0]); const all = l.reduce((a, b) => a + b[0], 0), top = l.slice(0, 4), s = top.reduce((a, b) => a + b[0], 0); lost = Math.max(lost, 1 - s / all);
    let left = 255; top.forEach(([v, j], k) => { const b = k === top.length - 1 ? left : Math.min(left, Math.round(v / s * 255)); bone[i * 4 + k] = j; w[i * 4 + k] = b; left -= b; });
    for (let k = top.length; k < 4; k++) bone[i * 4 + k] = top[0][1];
  }
  return {bone, w, lost};
}

if (process.argv[1] && import.meta.url.endsWith(process.argv[1].split('/').pop())) {
  const m = read(page), t0 = Date.now(), {W} = paint(m), K = pack(W, m.n, R.NB);
  m.part = Object.assign({}, m.part, {bone: K.bone, w: K.w}); delete m.part.bone5; delete m.part.w5;
  const {bones, hand, joints, ...keep} = m.meta;
  m.meta = Object.assign(keep, {layout: 2, joints: {pelvis: R.AT.pelvis, neck: R.AT.neck, head: R.HEAD.c, headR: R.HEAD.r}, rig: {v: R.VERSION, joints: R.JOINTS.map(j => j.name)}});
  const cnt = new Array(R.NB).fill(0); for (let i = 0; i < m.n; i++) cnt[K.bone[i * 4]]++;
  console.log(R.JOINTS.map(j => `${j.name} ${cnt[j.i]}`).join(', '));
  console.log(`${m.n} vertices painted in ${((Date.now() - t0) / 1000).toFixed(1)} s; most a vertex lost by keeping four joints: ${(K.lost * 100).toFixed(1)}%`);
  if (dry) console.log('(dry: index.html not written)'); else { const [a, b] = write(m, page); console.log(`LUMENBOT: ${(a / 1024) | 0} -> ${(b / 1024) | 0} KB, layout ${m.meta.layout}`); if (page === PAGE) console.log(`animation-lab/bot.js: ${(writeLab()[1] / 1024) | 0} KB`); }
}
