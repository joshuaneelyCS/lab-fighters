// The Acid Crawler (tools/blender/acid_crawler.py: the owner's Meshy model, rigged), alive.
//
// The game says where it is and which way it goes; how it carries itself there is worked out here, each frame, from the ground up:
//  - Its body follows the game's place and heading on soft springs (follow), so setting off, turning back off a side, stepping round
//    something or being put right by the other phone in a duel is always a curve, never a snap. Going straight it is exactly where the game has it.
//  - It stands on whatever is under it (ground: the floor, the Silica Walls and what is left of them, stone.mjs): its body tips up
//    a wall's side and over its edge, and is held up clear of the rock at every point of its underside (UNDER).
//  - Each foot is put down on a spot of the ground and stays on that very spot until it lifts, then swings in an arc, over whatever is in
//    the way, to where the body will want it next. Two tripods (front and back on one side with the middle on the other) take turns,
//    at a pace that follows its speed (pace): long, easy strides, three a second at a walk. Standing still, a foot only moves
//    if the body has left it behind. A foot whose ground is eaten from under it feels for another.
//  - Each leg is solved to reach its foot from its socket (legSolve, with that leg's own lengths), so legs stay joined to the body
//    however it moves. The body rides on them: it dips as each tripod takes its weight and leans toward it; the heavy abdomen
//    hangs behind on a spring, swinging wide of turns and settling after.
//
// pose: {walk: 0-1 (the game has it walking; only a picture uses the number), or null standing; stride: how far a stride carries it (a picture's);
// air: off the ground (held or thrown: its legs paddle at nothing); chew: 0-1 its jaws closing; lunge: 0-1 its head thrust into a bite;
// yaw/nod/roll: its head looking round; swell: the abdomen's size (1 empty); seed: its own, so no two move alike; jit: [x, y] a
// shudder of its body (board units); clock: the game's time (s), so it stands still when the game does; snap: at once, for a picture}.
// Swelling, the abdomen grows (the rig's grow: a share of the game's swell, as it is huge already) and its glow brightens with it (acid(), uFill).
import { Matrix4, Vector3, Quaternion, Euler } from 'three';

export const CR = { duty: 0.56, lift: 8, reach: 19, ease: 9, pace: [1.9, 1.85, 70], spring: 13, turn: 11, tilt: 15 };
// duty: a foot's share of a stride on the ground; lift, reach: how high it lifts and the most it moves from its resting place in a picture (the rig's gait sets these two);
// ease: how fast it changes how it moves (1/s); pace: strides a second standing, and how many more at that speed (board units a second); spring, turn, tilt: how
// quickly its body follows the game's place and heading, and the lie of the ground (1/s)
const UNDER = [[0, 66, 7], [-9, 57, 9], [9, 57, 9], [-19, 50, 13], [19, 50, 13], [-12, 36, 6], [12, 36, 6], [0, 22, 5], [-14, 14, 6], [14, 14, 6], [0, -2, 5], [-14, -14, 6], [14, -14, 6], [-30, 42, 13], [30, 42, 13], [-33, 5, 13], [33, 5, 13], [-36, -26, 15], [32, -24, 15]];   // its underside, and its legs' knees: points that stay clear of the ground (rig units)
const SACU = [[0, -34, 2], [-21, -52, 5], [21, -52, 5], [0, -58, 0], [0, -84, 9]];   // and its abdomen's, which grows
const CHIN = [[0, 33, -15], [-6, 33, -15], [6, 33, -15], [-12, 31, -14], [12, 31, -14], [-13, 17, -12], [13, 17, -12]];   // its jaws and its cheeks, from its neck
const GAIT = [[0, -4], [0, -4], [1, 0], [1, 0], [0, 3], [-3, 9.5]];   // walking, where each foot swings about, off from where it rests: [out, forward] (rig units), so that its leg reaches as far before as behind
const SPAN = 9;       // how much lower than the ground under its middle the ground under its ends can be before it stands across it, like a gap (board units)
const STEP = 1 / 60;   // s: the longest step its walking is worked out in
const wrap = a => a - Math.round(a / (2 * Math.PI)) * 2 * Math.PI, clamp = (v, a, b) => Math.min(b, Math.max(a, v));

const _cm = Array.from({ length: 12 }, () => new Matrix4()), _cv = Array.from({ length: 8 }, () => new Vector3());
const _eu = new Euler(), _M = new Matrix4(), _I = new Matrix4(), _q = new Quaternion(), _q2 = new Quaternion(), _up = new Vector3(), _fw = new Vector3(), _p = new Vector3(), _h = new Vector3(), _s = new Vector3(), _hip = new Vector3(), _far = new Vector3();
export function legSolve(G, S, F, out) {     // the same as acid_crawler.py's leg_solve (G: the leg's lengths): [heading, [coxa start, slope], [femur...], [tibia...]]
  const psi = Math.atan2(F.y - S.y, F.x - S.x), cx = Math.cos(psi), cy = Math.sin(psi);
  const H = out.H.set(S.x + G.coxa * Math.cos(G.tilt) * cx, S.y + G.coxa * Math.cos(G.tilt) * cy, S.z + G.coxa * Math.sin(G.tilt));
  const h = (F.x - H.x) * cx + (F.y - H.y) * cy, v = F.z - H.z;   // (along its heading, signed: a foot may come in under the knee, or the coxa's end)
  const D = Math.min(Math.max(Math.hypot(h, v), Math.abs(G.femur - G.tibia) + 0.01), G.femur + G.tibia - 0.01);
  const t1 = Math.atan2(v, h) + Math.acos(Math.max(-1, Math.min(1, (G.femur * G.femur + D * D - G.tibia * G.tibia) / (2 * G.femur * D))));
  const K = out.K.set(H.x + G.femur * Math.cos(t1) * cx, H.y + G.femur * Math.cos(t1) * cy, H.z + G.femur * Math.sin(t1));
  out.psi = psi; out.a0 = G.tilt; out.a1 = t1; out.a2 = Math.atan2(F.z - K.z, (F.x - K.x) * cx + (F.y - K.y) * cy);
  return out;
}
function segFrame(M, o, psi, th) {    // a leg segment's frame: along it x, at o, heading psi, sloping up th
  _cm[11].makeRotationY(-th); return M.makeRotationZ(psi).multiply(_cm[11]).setPosition(o.x, o.y, o.z);
}
export function aboutM(M, p) {        // M (a rotation, or a scale) made to turn about p rather than the origin
  _cv[5].set(p[0], p[1], p[2]).applyMatrix4(M.setPosition(0, 0, 0));
  return M.setPosition(p[0] - _cv[5].x, p[1] - _cv[5].y, p[2] - _cv[5].z);
}
function crawlerRig(G) {              // once: each leg's resting frames (to measure its moves from), and its place in the gait
  if (G.rest) return G;
  const sol = { H: new Vector3(), K: new Vector3() };
  G.rest = G.legs.map(L => {
    const P = { coxa: L.coxa ?? G.coxa, tilt: L.tilt ?? G.tilt, femur: L.femur ?? G.femur, tibia: L.tibia ?? G.tibia };   // its own lengths (or the rig's)
    const S = new Vector3(...L.socket), F = new Vector3(...L.foot), s = legSolve(P, S, F, sol);
    const inv = [segFrame(new Matrix4(), S, s.psi, s.a0), segFrame(new Matrix4(), s.H, s.psi, s.a1), segFrame(new Matrix4(), s.K, s.psi, s.a2)].map(m => m.invert());
    const right = L.side === 'R' ? 1 : 0;   // tripods: the left front and back legs with the right middle one, and the others; in each, back to front a moment apart
    return { P, S, F, inv, sx: right ? 1 : -1, pair: L.pair, off: ((L.pair + right) % 2) * 0.5 + (2 - L.pair) * 0.012, k: G.legs.indexOf(L) };
  });
  G.rest.forEach(r => { r.near = G.rest.filter(o => o !== r && (o.pair === r.pair || (o.sx === r.sx && Math.abs(o.pair - r.pair) === 1))).map(o => o.k); });   // the legs next to it: it keeps its foot down while theirs are up
  G.lift = (G.gait && G.gait.lift) || CR.lift; G.reach = (G.gait && G.gait.reach) || CR.reach;
  return G;
}
// one number easing after another that moves (want), on a spring that never overshoots, keeping up with it exactly once it moves steadily: o[k] the
// place, o[k + 'V'] its speed. A leap (faster than most) is made up smoothly, from the speed it had
function follow(o, k, want, dt, w, most) {
  const V = k + 'V', T = k + 'T', U = k + 'U';
  if (o[T] == null) { o[k] = o[T] = want; o[V] = o[U] = 0; return; }
  if (!(dt > 0)) { if (want !== o[T]) { o[T] = want; } return; }
  let vt = (want - o[T]) / dt; if (Math.abs(vt) > most) vt = o[U];
  const e = o[k] - (want - vt * dt), j = o[V] - vt + w * e, x = Math.exp(-w * dt);
  o[k] = want + (e + j * dt) * x; o[V] = vt + (o[V] - vt - w * j * dt) * x; o[T] = want; o[U] = vt;
}
function settle(o, k, want, dt, w) {   // the same to something that only lies there (the ground)
  const V = k + 'V'; if (o[k] == null) { o[k] = want; o[V] = 0; return; }
  const e = o[k] - want, j = o[V] + w * e, x = Math.exp(-w * dt); o[k] = want + (e + j * dt) * x; o[V] = (o[V] - w * j * dt) * x;
}

export function makeCrawler({ time, setBone, rig, ground }) {
  const fresh = G => ({ t: null, ph: 0, w: 0, air: 0, eat: 0, nod: 0, hy: 0, roll: 0, lunge: 0, sa: 0, sav: 0, go: 0, dip: 0, dipV: 0, up: 0, vz: 0, sol: { H: new Vector3(), K: new Vector3() },
    foot: G.rest.map(r => r.F.clone()), tips: G.rest.map(() => new Vector3()), down: G.rest.map(() => true), at: G.rest.map(() => new Vector3()), from: G.rest.map(() => new Vector3()), to: G.rest.map(() => new Vector3()), sw: G.rest.map(() => false), q: G.rest.map(() => 0), base: 0 });

  const high = (x, z, b) => Math.max(b, ground.at(x, z)), soft = (x, z, b) => Math.max(b, ground.soft(x, z));
  // a spot for a foot that would like to be at P (scene): the ground met first coming down on it from over the body's own floor, along the body's own down; if there
  // is none in reach, nearer in under the body until there is
  function spot(out, P, up, hip, b, r, gx, gz) {   // (gx, gz: how far the body will have gone by the time it stands there)
    for (let k = 0; k < 7; k++) {
      const u = k * 0.13, x = P.x + (hip.x - P.x) * u, y = P.y + (hip.y - P.y) * u * 0.3, z = P.z + (hip.z - P.z) * u;
      let a = -7, hit = null;
      if (y - a * up.y < high(x - a * up.x, z - a * up.z, b)) hit = a;   // (already inside: the top of it)
      else for (let d = a + 1.5; d <= 9; d += 1.5) {
        if (y - d * up.y < high(x - d * up.x, z - d * up.z, b)) { let lo = d - 1.5, hi = d; for (let i = 0; i < 4; i++) { const m = (lo + hi) / 2; if (y - m * up.y < high(x - m * up.x, z - m * up.z, b)) hi = m; else lo = m; } hit = hi; break; }
      }
      if (hit != null) { out.set(x - hit * up.x, y - hit * up.y, z - hit * up.z); const g = high(out.x, out.z, b); if (hit === a || out.y < g && g - out.y < 1.2) out.y = g; if (k === 6 || out.distanceTo(P) < 13 && taut(r, _far.set(out.x - gx, out.y, out.z - gz)) < 1) return true; }
    }
    out.set(P.x, high(P.x, P.z, b), P.z); return false;
  }

  function place(inst, S, p, t, dt, G) {   // its body on the ground: where, which way and how it tips. Sets the model's place (inst.hold) and _M, _I: its rig's points to the scene's, and back
    const s = t.sc ? t.sc[2] : t.s || 1, base = t.z || 0, flies = !!p.air && base > 0;
    const far = S.fxT != null && Math.hypot(t.x - S.fxT, t.y - S.fyT) > 45 && !(dt > 0 && Math.hypot(t.x - S.fxT, t.y - S.fyT) / dt < 160);
    if (S.fxT == null || far || p.snap) { for (const k of ['fx', 'fy', 'yaw', 'z', 'pit', 'rol', 'tip']) S[k] = S[k + 'T'] = null; S.far = true; }
    let want = t.yaw || 0; if (S.yawT != null) want = S.yawT + wrap(want - S.yawT);
    if (p.air) { S.fx = S.fxT = t.x; S.fy = S.fyT = t.y; S.yaw = S.yawT = want; S.fxV = S.fyV = S.yawV = S.fxU = S.fyU = S.yawU = 0; }   // held or thrown: as it is thrown
    else { follow(S, 'fx', t.x, dt, CR.spring, 190); follow(S, 'fy', t.y, dt, CR.spring, 190); follow(S, 'yaw', want, dt, CR.turn, 9); }
    const fx = S.fx, fy = S.fy, c = Math.cos(S.yaw), n = Math.sin(S.yaw);   // forward is (n, -c) on the board, its right (c, n)
    // the lie of the ground under it: level with its front and back feet, and those each side
    const L1 = 46 * s, L2 = 34 * s, LS = 34 * s, cp = Math.max(0.35, Math.cos(S.pit || 0)), ahead = clamp((S.fxV || 0) * n - (S.fyV || 0) * c, 0, 80) * 0.08;   // (a moment ahead of it, as it goes: it rears up to a wall before it is against it)
    const on = !flies && ground.any, g = (f, r) => on ? soft(fx + n * f + c * r, fy - c * f + n * r, base) : base;
    const hm = g(0, 0), over = h => Math.max(h, hm - SPAN), hf = over(g(L1 * cp + ahead, 0)), hr = over(g(-L2 * cp, 0)), hl = over(g(0, -LS)), hR = over(g(0, LS));   // (a hole it stands across, rather than leaning into)
    const lie = on ? Math.max(hr + (hf - hr) * L2 / (L1 + L2), hm * 0.8 + 0.1 * (hl + hR)) : base;
    settle(S, 'pit', on ? Math.asin(clamp((hf - hr) / (L1 + L2), -0.86, 0.86)) : 0, dt, CR.tilt); settle(S, 'rol', on ? Math.asin(clamp((hl - hR) / (2 * LS), -0.34, 0.34)) : 0, dt, CR.tilt);
    const was = S.z;
    if (S.z == null || flies || base > 0 && p.air) { S.z = lie; S.zV = 0; S.fall = false; }
    else if (S.fall || lie < S.z - 5) {   // the ground went from under it: it drops, and lands on its feet with a dip
      S.fall = true; S.zV = Math.min(0, S.zV) - 620 * dt; S.z += S.zV * dt;
      if (S.z <= lie + 0.2) { S.z = lie; S.fall = false; S.dipV -= Math.min(70, -S.zV * 0.45); S.zV = 0; }
    } else settle(S, 'z', lie, dt, CR.tilt);
    S.dipV += (-260 * S.dip - 20 * S.dipV) * dt; S.dip += S.dipV * dt;
    // clear of the rock: tipped back from what its head would go into, forward from what its abdomen would, then lifted until no point of its underside is in it
    let need = 0;
    const gs = S.sac || 1, ez = 9.5 * Math.max(0, S.lunge), turned = pit => _q.setFromEuler(_eu.set(pit, -S.yaw, -S.rol, 'YXZ'));
    const clear = (a, k, up) => { _p.set(a[0] * s * k, a[2] * s, -(G.ped[1] * (1 - k) + (a[1] + (a[1] > 50 ? ez : 0)) * k) * s).applyQuaternion(_q); return high(fx + _p.x, fy + _p.z, base) - (S.z + up + _p.y); };
    if (on) {
      turned(S.pit); let f = 0, h = 0;
      for (const a of UNDER) if (a[1] > 40) f = Math.max(f, clear(a, 1, 0)); for (const a of SACU) h = Math.max(h, clear(a, gs, 0));
      settle(S, 'tip', clamp((Math.min(f, 22) - Math.min(h, 22)) / (95 * s), -0.45, 0.6), dt, CR.tilt * 1.3);
    } else settle(S, 'tip', 0, dt, CR.tilt);
    turned(clamp(S.pit + S.tip, -0.75, 1.12));
    if (on) { for (const a of UNDER) need = Math.max(need, clear(a, 1, 0)); for (const a of SACU) need = Math.max(need, clear(a, gs, 0)); need = Math.min(need, 24); }
    S.up = p.snap || S.far ? need : need > S.up ? S.up + (need - S.up) * (1 - Math.exp(-dt * 45)) : S.up + (need - S.up) * (1 - Math.exp(-dt * 9));
    if (S.up < need - 1) S.up = need - 1;   // (never more than a touch inside it)
    const H = inst.hold, j = p.jit || [0, 0];
    H.position.set(fx + j[0], S.z + S.up + S.dip, fy + j[1]); H.quaternion.copy(_q);
    if (t.sc) H.scale.set(t.sc[0], t.sc[1], t.sc[2]); else H.scale.setScalar(s);
    _M.compose(H.position, H.quaternion, H.scale).multiply(_cm[10].set(1, 0, 0, 0, 0, 0, 1, 0, 0, -1, 0, 0, 0, 0, 0, 1));
    _I.copy(_M).invert();
    // its jaws on the rock: its head nods as far as they reach its face, and no further; eating, it keeps them there
    let nod = p.nod || 0;
    if (on) {
      const E = S.eat, lean = 0.1 * E + 0.17 * Math.max(0, S.lunge), N = G.neck; let most = -0.75;
      for (let n = -0.75; n < 0.76; n += 0.125) {
        const a = n + lean, y = N[1] + 33 * Math.cos(a) - 15 * Math.sin(a) + ez, z = N[2] - 15 * Math.cos(a) - 33 * Math.sin(a); let into = false;
        for (let x = -11; x < 12 && !into; x += 5.5) { _p.set(x, y, z).applyMatrix4(_M); into = high(_p.x, _p.z, base) > _p.y; }
        if (into) break; most = n;
      }
      nod = E > 0.05 && most < 0.7 ? most + 0.06 : Math.min(nod, most);
    }
    S.nodT = nod;
    S.base = base; S.s = s; S.ground = lie;
    return was;
  }

  const taut = (r, at) => { _s.copy(at).applyMatrix4(_I); const h = Math.hypot(_s.x - r.S.x, _s.y - r.S.y) - r.P.coxa * Math.cos(r.P.tilt); return Math.hypot(h, _s.z - r.S.z) / (r.P.femur + r.P.tibia); };   // how far stretched its leg is (1: straight)

  function step(S, p, dt, G) {        // its feet: which are down, which swing, and where to (S.at, scene)
    const s = S.s, b = S.base, up = _up.set(0, 1, 0).applyQuaternion(_q), vx = S.fxV || 0, vz = S.fyV || 0, v = Math.hypot(vx, vz), turn = Math.abs(S.yawV || 0) * 9;
    const sp = v + turn + Math.abs(S.zV || 0) * 0.4, going = sp > 5, f = CR.pace[0] + CR.pace[1] * Math.min(1.25, sp / CR.pace[2]), dph = going ? f * dt : 0;
    S.ph = (S.ph + dph) % 1; S.go += ((going ? 1 : 0) - S.go) * (1 - Math.exp(-dt * 12)); S.pace = f;
    const E = S.eat, lead = v > 0.1 ? Math.min(v / f, 25) : 0;   // how far it goes in a stride
    let worst = -1, wd = 0;
    G.rest.forEach((r, i) => {
      const o = GAIT[i], W = S.go;
      const home = _h.set(r.F.x + r.sx * (o[0] * W + 3 * E), r.F.y + o[1] * W + (r.pair === 0 ? 6 * E : 0), 0).applyMatrix4(_M), u = ((S.ph - r.off) % 1 + 1) % 1, at = S.at[i], hx = home.x, hz = home.z;
      if (S.far) { S.sw[i] = false; _s.copy(r.S).applyMatrix4(_M); spot(at, home.addScaledVector(_fw.set(vx, 0, vz), v > 0.1 ? lead / v * (u < CR.duty ? CR.duty / 2 - u : 0) : 0), up, _hip.copy(_s), b, r, home.x - hx, home.z - hz); return; }
      const g = high(at.x, at.z, b), lost = !S.sw[i] && at.y > g + 5;   // its ground went
      if (!S.sw[i] && at.y > g) at.y = Math.max(g, at.y - 70 * dt); else if (!S.sw[i] && g > at.y + 0.5 && g < at.y + 4) at.y = g;
      const away = at.distanceTo(home), far = away > (S.fall ? 4 : 9.5) || (!S.sw[i] && taut(r, at) > 1.005 - 0.1 * Math.min(1, Math.abs(S.yawV || 0) / 3));
      const start = going && (u >= CR.duty && u < CR.duty + 2 * dph || far && u > CR.duty - 0.12 && u < CR.duty);   // its turn to lift (a moment early, if its leg is at full stretch)
      if (!S.sw[i]) {
        if (start || lost || (far && (S.fall || r.near.every(k => !S.sw[k]) || ((away > 13 || taut(r, at) > 1.08) && S.sw.filter(Boolean).length < (S.eat > 0.3 || S.zV > 8 ? 4 : 3))))) { S.sw[i] = true; S.q[i] = start ? clamp((u - CR.duty) / (1 - CR.duty), 0, 0.5) : 0; S.own = S.own || []; S.own[i] = !start; S.from[i].copy(at); S.to[i].copy(at); }
        else if (!going && away > 1.4 && away > wd && r.near.every(k => !S.sw[k])) { worst = i; wd = away; }
      }
      if (S.sw[i]) {
        S.q[i] += going && !S.own[i] ? dph / (1 - CR.duty) : dt * (S.fall || S.eat > 0.3 ? 8 : 6);
        const q = Math.min(1, S.q[i]), left = going ? (1 - q) * (S.own[i] ? 0.15 : (1 - CR.duty) / f) + CR.duty / 2 / f : 0, w = clamp((S.yawV || 0) * left, -0.55, 0.55);   // how long until the body is over this foot, and how far it turns by then
        const rx = home.x - S.fx, rz = home.z - S.fy;
        _p.set(home.x + vx * left - rz * w, home.y, home.z + vz * left + rx * w);
        spot(_h, _p, up, _hip.copy(r.S).applyMatrix4(_M), b, r, _p.x - hx, _p.z - hz);
        if (q < 0.85 || _h.distanceTo(S.to[i]) > 6) S.to[i].lerp(_h, q < 0.05 ? 1 : 1 - Math.exp(-dt * 28));
        const e = q * q * (3 - 2 * q), A = Math.sin(Math.PI * q), T = S.to[i], a0 = S.from[i];
        const hop = CR.lift * s * Math.pow(A, 0.85) + 0.12 * Math.abs(T.y - a0.y) * A;
        at.lerpVectors(a0, T, e).addScaledVector(up, hop);
        const g2 = high(at.x, at.z, b); if (at.y < g2 + 0.6 * A) at.y = g2 + 0.6 * A;   // over what is in its way, never through it
        if (q >= 1) { S.sw[i] = false; at.copy(T); const g3 = high(at.x, at.z, b); if (at.y < g3) at.y = g3; }
      }
      else if (S.eat > 0.05 && taut(r, at) > 1.1) {   // clambering about, its body has gone further than this leg reaches: the foot is pulled along after it
        at.lerp(_p.set(hx, at.y, hz), 1 - Math.exp(-dt * 16)); const g4 = high(at.x, at.z, b); at.y = g4 > at.y ? g4 : Math.max(g4, at.y - 90 * dt);
      }
      S.down[i] = !S.sw[i];
    });
    if (worst >= 0) { S.sw[worst] = true; S.q[worst] = 0; S.own = S.own || []; S.own[worst] = true; S.from[worst].copy(S.at[worst]); S.to[worst].copy(S.at[worst]); }
    S.far = false;
  }

  return function crawlerPose(inst, p, t) {
    const G = crawlerRig(rig()), B = inst.bones, tn = p.time != null ? p.time : time.value, now = p.clock != null ? p.clock : tn, seed = p.seed || 0;
    const S0 = inst.cs || (inst.cs = fresh(G));
    const dt = S0.t == null ? 0 : clamp(now - S0.t, 0, 0.1); if (now - S0.t > 0.45) S0.fxT = null; S0.t = now;
    const pic = !t || !!p.snap;        // a picture of it: no ground, its feet where its stride has them
    const k = p.snap ? 1 : 1 - Math.exp(-dt * CR.ease), walking = p.walk != null && !p.air;
    S0.w += ((walking ? 1 : 0) - S0.w) * k; S0.air += ((p.air ? 1 : 0) - S0.air) * (p.snap ? 1 : 1 - Math.exp(-dt * 16));
    const eating = (p.chew || 0) > 0 || (p.nod || 0) > 0.2;
    S0.eat += ((eating ? 1 : 0) - S0.eat) * k;
     S0.hy += ((p.yaw || 0) - S0.hy) * k; S0.roll += ((p.roll || 0) - S0.roll) * k; S0.lunge += ((p.lunge || 0) - S0.lunge) * (p.snap ? 1 : 1 - Math.exp(-dt * 34));
    if (pic) { S0.ph = p.walk || 0; S0.go = S0.w; if (t) { inst.hold.rotation.y = -(t.yaw || 0); } }
    else {
      if (S0.air > 0.5 && !p.air) S0.far = true;
      const n = Math.max(1, Math.ceil(dt / STEP - 0.01)), q = S0.was, o = q && !p.air && !S0.far && Math.hypot(t.x - q.x, t.y - q.y) < 45 ? q : null;   // a slow frame is worked out in short steps, so it walks the same at any frame rate
      for (let i = 1; i <= n; i++) {
        const e = i / n, u = i < n && o ? Object.assign(S0.mid || (S0.mid = {}), t, { x: o.x + (t.x - o.x) * e, y: o.y + (t.y - o.y) * e, yaw: o.yaw + wrap((t.yaw || 0) - o.yaw) * e }) : t;
        place(inst, S0, p, u, dt / n, G); step(S0, p, dt / n, G);
      }
      S0.was = Object.assign(q || {}, { x: t.x, y: t.y, yaw: t.yaw || 0 });
    }
    { const want = pic ? p.nod || 0 : S0.nodT || 0; S0.nod += (want - S0.nod) * (p.snap ? 1 : 1 - Math.exp(-dt * (want < S0.nod ? 34 : 12))); if (!pic && ground.any && S0.nod > want + 0.07) S0.nod = want + 0.07; }   // (up off the rock quicker than down to it)
    const W = S0.go * (1 - S0.air), A = S0.air, E = S0.eat, ph = S0.ph * 2 * Math.PI, breathing = tn, ez = S0.lunge;
    const full = clamp(((p.swell || 1) - 1) / 0.85, 0, 1), breath = Math.sin(breathing * (2.1 + 2.6 * full) + seed * 3.7);
    // the body: dipping a little as each tripod takes its weight, swaying over the legs that hold it up; breathing when it stands; leaning in to eat
    const bob = W * (0.55 * Math.cos(2 * ph + 0.4) - 3.4) + (1 - W) * 0.35 * breath + A * 2.5 * Math.sin(now * 9 + seed);
    const Db = aboutM(_cm[0].makeRotationFromEuler(_eu.set(-0.1 * E - 0.05 * ez + W * 0.012 * Math.sin(2 * ph), W * 0.035 * Math.sin(ph) + A * 0.12 * Math.sin(now * 7 + seed), W * 0.032 * Math.sin(ph + 1.2), 'ZXY')), G.body);
    Db.elements[12] += W * 1.1 * Math.sin(ph + 0.5); Db.elements[13] += 5 * ez; Db.elements[14] += bob - 1.5 * E;
    setBone(B, 'body', Db);
    // the head: where the game has it looking, eased, steadied against the body's weave, turning into a turn; thrust into a bite
    const into = clamp(0.06 * (S0.yawV || 0), -0.35, 0.35) * (1 - A);
    const Dh = _cm[1], headed = () => { Dh.copy(Db).multiply(aboutM(_cm[2].makeRotationFromEuler(_eu.set(-S0.nod - 0.12 * ez, -S0.roll, -S0.hy - into - W * 0.03 * Math.sin(ph + 1.2), 'ZXY')), G.neck)); if (ez) Dh.multiply(_cm[2].makeTranslation(0, 4.5 * ez, -1.5 * ez)); };
    headed();
    if (!pic && !p.air && ground.any && dt > 0) for (let i = 0, N = G.neck; i < 4; i++) {   // and as it is drawn, with its look and its sway: up out of the rock, but for the jaws' tips
      let d = 0; for (const [x, y, z] of CHIN) { _p.set(N[0] + x, N[1] + y, N[2] + z).applyMatrix4(Dh).applyMatrix4(_M); d = Math.max(d, high(_p.x, _p.z, S0.base) - _p.y); }
      if (d < 1) break;
      S0.nod = Math.max(-0.9, S0.nod - Math.min(0.2, (d - 0.8) / (36 * S0.s))); headed();
    }
    setBone(B, 'head', Dh);
    // the jaws: chewing, or a twitch now and then
    const chew = Math.max(p.chew || 0, 0.7 * Math.pow(Math.max(0, Math.sin(now * 2.3 + seed * 5.1)), 14));
    for (const [nm, s] of [['JL', -1], ['JR', 1]]) {
      const j = G.jaw, a = s * (0.3 * chew - 0.12);   // (resting a little open; chewing, the hooks close past each other's tips)
      setBone(B, nm, _cm[3].copy(Dh).multiply(aboutM(_cm[4].makeRotationZ(a), [s * j[0], j[1], j[2]])));
    }
    // the abdomen: on a spring behind the body, left behind by a turn and swinging after it, swaying against the body's weave; breathing
    if (!pic && dt > 0) { const want = clamp(0.085 * (S0.yawV || 0), -0.4, 0.4) * (1 - A); for (let i = 0, n = Math.ceil(dt / 0.009), h = dt / n; i < n; i++) { S0.sav += (110 * (want - S0.sa) - 11 * S0.sav) * h; S0.sa += S0.sav * h; } }
    const sway = S0.sa + W * -0.05 * Math.sin(ph - 0.7) + (1 - W) * 0.025 * Math.sin(now * 1.1 + seed) + A * 0.15 * Math.sin(now * 6 + seed + 1);
    const Da = _cm[5].copy(Db).multiply(aboutM(_cm[6].makeRotationFromEuler(_eu.set(W * 0.02 * Math.cos(2 * ph - 0.8) - 0.04 * full + 0.08 * E, 0, sway, 'ZXY')), G.ped));
    const s = (1 + (G.grow ?? 1) * ((p.swell || 1) - 1)) * (1 + (0.012 + 0.02 * full) * breath), sz = 1 + 0.85 * (s - 1);
    setBone(B, 'sac', _cm[7].copy(Da).multiply(aboutM(_cm[8].makeScale(s, s, sz), G.ped)));
    S0.sac = s;
    const ax = Math.pow(s, 0.88), ay = Math.pow(s, 0.45), az = Math.pow(sz, 0.75);
    for (const P of G.plates) {       // each band rides out on the sac (its middle where the sac's surface went) but grows less
      const c = P.c, x = G.ped[0] + (c[0] - G.ped[0]) * s, y = G.ped[1] + (c[1] - G.ped[1]) * s, z = G.ped[2] + (c[2] - G.ped[2]) * sz;
      _cm[9].makeScale(ax, ay, az).setPosition(x - ax * c[0], y - ay * c[1], z - az * c[2]);
      setBone(B, P.bone, _cm[10].copy(Da).multiply(_cm[9]));
    }
    // the legs: each foot where it is on the ground (a picture: where its stride has it), in the air paddling at nothing
    const S = _cv[0], F = _cv[1], Q = _cv[2], sol = S0.sol, reach = Math.min(G.reach, (p.stride || 60) * 0.28);
    G.rest.forEach((r, i) => {
      const R0 = r.F, front = r.pair === 0 ? 1 : 0, pd = now * 16 + i * 1.9 + seed;
      if (pic) {
        const u = ((S0.ph - r.off) % 1 + 1) % 1, q = (u - CR.duty) / (1 - CR.duty), w = S0.w;
        F.set(R0.x + r.sx * E * (front ? 5 : 2), R0.y + E * (front ? 7 : -1), 0);
        if (u < CR.duty) F.y += w * reach * (1 - 2 * u / CR.duty); else { F.y -= w * reach * Math.cos(Math.PI * q); F.z += w * G.lift * Math.pow(Math.sin(Math.PI * q), 0.8); }
        S0.down[i] = u < CR.duty;
      } else F.copy(S0.at[i]).applyMatrix4(_I);
      if (A > 0.001) F.lerp(Q.set(R0.x - r.sx * 10, R0.y + 8 * Math.sin(pd), 8 + 6 * Math.cos(pd)), A);
      S0.foot[i].copy(F); if (A >= 0.5) S0.down[i] = false;
      // its socket where the body has it, then the leg solved from there to its foot
      S.copy(r.S).applyMatrix4(Db);
      legSolve(r.P, S, F, sol);
      const bones = G.legs[i].bones;
      setBone(B, bones[0], segFrame(_cm[3], S, sol.psi, sol.a0).multiply(r.inv[0]));
      setBone(B, bones[1], segFrame(_cm[3], sol.H, sol.psi, sol.a1).multiply(r.inv[1]));
      setBone(B, bones[2], segFrame(_cm[3], sol.K, sol.psi, sol.a2).multiply(r.inv[2]));
      const c2 = Math.cos(sol.a2);     // where its claw's tip is (for the tests: on its foot)
      S0.tips[i].set(sol.K.x + r.P.tibia * c2 * Math.cos(sol.psi), sol.K.y + r.P.tibia * c2 * Math.sin(sol.psi), sol.K.z + r.P.tibia * Math.sin(sol.a2));
    });
    // its glow: the fuller, the brighter (acid(): uFill)
    for (const q of inst.mats) if (q.m.userData.fill) q.m.userData.fill.value = full;
  };
}
