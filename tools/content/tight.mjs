// The tight cut (make.mjs, a staged recipe's shots): cut like a Short, with no pauses (the owner, 2026-12-21: "the pauses are just
// kind of unnatural... cut it as if it was a YouTube Short and remove all pauses"). The voice runs line after line, a breath
// apart, and the picture is cut to it:
//   - a shot cuts to the next as the next words start, once its last moment has had a beat (TIGHT.after): the last a line is
//     said on, or in a shot with none, the last thing in it worth seeing (KEY)
//   - a line said "on" a moment (a hit, a block, a gulp) still lands on it (its sound, a laugh or the word, starts "lead" before
//     it): the footage before that moment is shortened to fit,
//     first by cutting out stretches where nothing moves (no finger, nothing flying, nothing just happened; each keeps a little,
//     cut in its middle), then by playing what's travelling faster (up to TIGHT.fast), or a touch slower when the words need
//     longer (TIGHT.slow). The countdown, and each moment a line is said on (a hit, a gulp, a bounce: TIGHT.hold round it),
//     always play as they happened, sound and all
//   - the last shot ends as the last words do, its last moments played faster if they run longer; "linger": seconds on it keeps
//     the picture that long after its last moment, at its own speed, before the end card and its line
// Only when even that can't make room do the words wait for the picture (waits). Words that are still busy when a moment comes are late for it (lates). A shot's picture is a list of runs: frames [f0, f1)
// of the footage at a speed, shown as n frames of the clip.
export const TIGHT = {gap: 0.08, still: 0.2, fast: 2.2, slow: 0.75, after: 0.5, ahead: 0.45, start: 0.05, hold: [0.12, 0.35]};

// what each frame is: 0 still (nothing going on: may be cut), 1 busy (a finger on the glass, something moving, just before or after
// anything the game logs: may play faster), 2 held (the countdown; tightPlan holds each moment a line is said on: plays as it happened)
export function frameKinds(T) {
  const S = T.fps, N = T.frames.length, kind = new Uint8Array(N);
  T.frames.forEach((fr, f) => { if (fr.finger || (fr.moving && fr.moving.length) || (fr.phase && fr.phase !== 'play')) kind[f] = 1; if (fr.gate > 0) kind[f] = 2; });
  const go = T.events.find(e => e.type === 'gate');   // (and FIGHT! with its call)
  if (go) for (let f = go.f; f <= Math.min(N - 1, go.f + Math.round(0.8 * S)); f++) kind[f] = 2;
  for (const e of T.events) {
    if (e.type === 'mark' || e.type === 'count' || e.type === 'beep') continue;
    for (let f = Math.max(0, e.f - Math.round(0.3 * S)); f <= Math.min(N - 1, e.f + Math.round(0.6 * S)); f++) kind[f] = Math.max(kind[f], 1);
  }
  return kind;
}
const hold = (kind, f, S) => { for (let g = Math.max(0, f - Math.round(TIGHT.hold[0] * S)); g <= Math.min(kind.length - 1, f + Math.round(TIGHT.hold[1] * S)); g++) kind[g] = 2; };

export const run = (f0, f1, speed) => ({f0, f1, speed: +speed.toFixed(4), n: Math.max(1, Math.round((f1 - f0) / speed))});
export const runFrames = r => Array.from({length: r.n}, (_, i) => r.f0 + Math.min(r.f1 - r.f0 - 1, Math.floor(i * r.speed)));
const lenOf = rs => rs.reduce((s, r) => s + r.n, 0);

// footage frames [p, e) shown in about D seconds (see above); slow: it may also play slower to fill D
export function squeeze(kind, p, e, D, S, slow = true) {
  const N = e - p, want = Math.max(1, Math.round(D * S));
  if (N <= 0) return [];
  if (want >= N) return [run(p, e, slow ? Math.max(TIGHT.slow, N / want) : 1)];
  const parts = [];
  for (let f = p; f < e;) { const k = kind[f]; let g = f; while (g < e && kind[g] === k) g++; parts.push({f0: f, f1: g, k}); f = g; }
  const keep = Math.round(TIGHT.still * S), spare = parts.map(r => r.k === 0 ? Math.max(0, r.f1 - r.f0 - keep) : 0), all = spare.reduce((s, x) => s + x, 0);
  const share = Math.min(1, (N - want) / Math.max(1, all)), pieces = [];
  parts.forEach((r, i) => {   // the still stretches cut down, from their middles
    const cut = Math.round(spare[i] * share);
    if (!cut) return pieces.push([r.f0, r.f1, r.k]);
    const len = r.f1 - r.f0 - cut, h = len >> 1;
    if (h) pieces.push([r.f0, r.f0 + h, 0]);
    if (len - h) pieces.push([r.f1 - (len - h), r.f1, 0]);
  });
  const kept = pieces.reduce((s, [a, b]) => s + b - a, 0), held = pieces.reduce((s, [a, b, k]) => s + (k === 2 ? b - a : 0), 0), loose = kept - held;
  const sp = kept > want ? Math.min(TIGHT.fast, loose / Math.max(1, loose - (kept - want))) : 1;   // (what's left over comes out of what isn't held)
  const out = [];
  for (const [a, b, k] of pieces) {
    const v = k === 2 || sp <= 1 ? 1 : sp, l = out[out.length - 1];
    if (l && l.f1 === a && l.speed === +v.toFixed(4)) Object.assign(l, run(l.f0, b, v)); else out.push(run(a, b, v));
  }
  return out;
}

// the plan: when each line is said (v.start) and each shot's runs. lines[i] goes with vo[i] ({dur, words: [{a, b}], span: [from, to]
// of its sound, if measured}).
// Returns {segs: [[a, b, mark, cam, shot, runs]], cursor: when the end card's line may start, waits: [[where, seconds]], lates: the same, for words that come after their moment}
export function tightPlan(T, R, lines, vo, KEY) {
  const S = T.fps, N = T.frames.length, kind = frameKinds(T), marks = T.events.filter(e => e.type === 'mark');
  // where a line's sound starts and ends: its first word or its sound (a laugh before the word), whichever is first; its last word or
  // its sound, whichever is last (a quiet word can be under the loudness that v.span is measured by)
  const W = v => v.words && v.words.length ? [v.words[0].a, v.words[v.words.length - 1].b] : [0, v.dur];
  const w0 = v => Math.min(W(v)[0], v.span ? v.span[0] : Infinity), w1 = v => Math.max(W(v)[1], v.span ? v.span[1] : 0);
  const segs = [], waits = [], lates = [], used = new Set(); let clip = 0, c = R.voice_start ?? TIGHT.start;   // c: when the next words may start
  R.shots.forEach((sh, k) => {
    const m = marks.find(e => e.name === sh.mark); if (!m) throw new Error(`no "${sh.mark}" in the footage: film it again (--refilm)`);
    const a = m.f + Math.round((sh.skip || 0) * S), next = marks.find(e => e.f > m.f), lim = (next ? next.f : N) - 1, last = k === R.shots.length - 1;
    const runs = []; let p = a, tp = clip, anchored = false;
    if (c < clip - TIGHT.ahead) { waits.push([sh.mark + ' (starts)', clip - TIGHT.ahead - c]); c = clip - TIGHT.ahead; }   // (the next words start at most a moment before their shot)
    vo.forEach((v, i) => {
      const L = lines[i]; if (L.shot !== k) return;
      let start = c - w0(v);
      const e = L.on ? T.events.find(x => x.f >= p && x.f <= lim && x.type === L.on && (!L.own || x.own === L.own) && !used.has(x)) : null;   // (each moment has one line: a second "Gulp!" is for the next one)
      if (L.on && !e) console.log(`  (no ${L.on} in the ${sh.mark} shot${T.events.some(x => x.f >= a && x.f < p && x.type === L.on) ? ' after the last moment a line was said on' : ''})`);
      if (e) {
        used.add(e); hold(kind, e.f, S); anchored = true;
        const lead = L.lead ?? 0.05, rs = squeeze(kind, p, e.f, c + lead - tp, S);   // (its sound starts lead before the moment: a laugh, or the word)
        runs.push(...rs); tp += lenOf(rs) / S; p = e.f;
        if (tp - lead > c + 0.02) { waits.push([`${sh.mark}: "${L.text.replace(/\[[^\]]*\]\s*/g, '').slice(0, 28)}"`, tp - lead - c]); start = tp - lead - w0(v); }
        else if (c - (tp - lead) > 0.12) lates.push([`${sh.mark}: "${L.text.replace(/\[[^\]]*\]\s*/g, '').slice(0, 28)}"`, c - (tp - lead)]);
      }
      v.start = Math.max(0, start); c = v.start + w1(v) + (L.gap ?? TIGHT.gap);
    });
    // the cut: as the next words start (the last shot: as its words end), once its last moment and a little after it have been seen
    const target = last ? Math.max(c - (TIGHT.gap) + 0.1, sh.linger ? tp + sh.linger : 0) : c - 0.06;
    if (last && sh.linger) c = Math.max(c, target - 0.1);
    const keys = anchored ? [{f: p}] : T.events.filter(x => x.f >= p && x.f <= lim && KEY.has(x.type));
    const kf = keys.length ? Math.min(lim + 1, keys[keys.length - 1].f + Math.round((sh.tight_after ?? TIGHT.after) * S)) : p;
    if (kf > p) { const rs = squeeze(kind, p, kf, target - tp, S, false); runs.push(...rs); tp += lenOf(rs) / S; p = kf; }
    const more = Math.min(Math.round((Math.max(target, clip + (sh.min ?? 0)) - tp) * S), lim + 1 - p);
    if (more > 0) { runs.push(run(p, p + more, 1)); tp += more / S; p += more; }
    if (!runs.length) runs.push(run(p, Math.min(lim + 1, p + 1), 1));
    segs.push([a, runs[runs.length - 1].f1 - 1, sh.mark, Object.assign({}, sh.cam || {}), sh, runs]);
    clip += lenOf(runs) / S;
    if (!last && target - clip > 0.4) lates.push([sh.mark + ' (its picture runs out first)', target - clip]);
    if (last && clip > target + 0.02) waits.push([sh.mark + ' (its last moments, before the end card)', clip - target]);
  });
  return {segs, cursor: c, waits, lates};
}
