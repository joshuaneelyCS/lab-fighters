// The arena's light show: the song that is on, played in light. (What it looks like: tools/arena3d/show.mjs. Its numbers: LF_CONFIG.show.)
//
// js/song-shows.js says what is in each song, sixteenth by sixteenth (tools/song_show.mjs listened to it), so every light lands on its
// note and a drop is known before it comes. LFShow.at(id, song, sec) is the show at that second of the song, and nothing else: no state,
// so a song that loops, starts late or is on two phones at once always gives the same lights at the same note.
//
// Whose song it is matters. The song belongs to whoever is on Aux: the one who is away, in somebody else's arena. So the show comes from
// THEIR end of the board. In the quiet intro only their end glows; as the song builds the light creeps up the arena; when it drops it sweeps
// through all of it, and the place is theirs for as long as the song is full. In a breakdown it draws back, and the next drop takes the
// arena again. And when they land a hit, a wave of it rolls out from their end, and for a while their light burns stronger (LFShow.hit).
//
// A new song needs nothing here: tools/song_embed.py has it listened to, its colour is its line in LF_CONFIG.songs, and its pattern on the
// floor is that line's show: {look, col2}, or one picked by its name when it has none.
(function () {
  const G = typeof globalThis !== 'undefined' ? globalThis : window;
  const LOOKS = ['checks', 'ice', 'venom', 'waves'];
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v, ease = v => { v = clamp(v, 0, 1); return v * v * (3 - 2 * v); };
  const D = (s, i) => { const c = s.charCodeAt(i); return c !== c ? 0 : (c < 58 ? c - 48 : c - 87) / 15; };   // a hex digit, 0-1
  const cfg = () => (G.LF_CONFIG && G.LF_CONFIG.show) || {};
  const has = id => !!(G.LF_SHOWS && G.LF_SHOWS[id]);

  // the latest notes of a kind still ringing at sixteenth p (a share of one included): each one's strength, dying away over fall s
  function ring(s, p, step, fall, floor) {
    let v = 0; const i0 = Math.floor(p);
    for (let i = i0; i > i0 - 8 && i >= 0; i--) { const q = D(s, i); if (q > floor) v = Math.max(v, q * Math.exp(-(p - i) * step / fall)); }
    return v;
  }
  // how far up the arena the song's light reaches at bar r (0: their end, 1: all of it), and how much is going on
  const REACH = {'.': 0.16, '-': 0.7, '=': 1, '^': 0.3, '!': 1};
  function at(id, S, sec, o) {
    const N = G.LF_SHOWS && G.LF_SHOWS[id]; o = o || {};
    if (!N || !S) return null;
    const step = 15 / S.bpm, p = (sec - S.t0 - N.late) / step, bar = Math.floor(p / 16), b = clamp(bar, 0, N.bars - 1), inBar = clamp(p / 16 - bar, 0, 1);
    o.bar = bar; o.beat = p / 4; o.beats = p / 4 - (S.drop - 1) * 4;
    o.kick = ring(N.k, p, step, 0.16, 0.3); o.snare = ring(N.s, p, step, 0.13, 0.45); o.hat = ring(N.h, p, step, 0.05, 0.4);
    const B = o.bands = o.bands || new Float32Array(6), i0 = Math.floor(p);
    for (let k = 0; k < 6; k++) { let v = 0; for (let i = i0; i > i0 - 5 && i >= 0; i--) v = Math.max(v, D(N.b, i * 6 + k) * Math.exp(-(p - i) * step / 0.22)); B[k] = v; }
    // the lift: this bar's, coming in from the one before over its first beat (a drop's at once)
    const e = D(N.e, b), e1 = b ? D(N.e, b - 1) : 0, m = N.m[b] || '.', m1 = b ? N.m[b - 1] : '.', into = m === '!' ? 1 : ease(inBar * 4);
    o.mark = m; o.lift = p < 0 ? 0 : e1 + (e - e1) * into;
    // building: 0-1 up to the drop; then dropped: seconds since it landed (a big number: not lately)
    o.build = 0; if (m === '^' && p >= 0) { let a = b, z = b; while (a > 0 && N.m[a - 1] === '^') a--; while (z < N.bars && N.m[z] === '^') z++; o.build = (p / 16 - a) / (z - a); }
    o.dropped = 99; for (let r = b; r >= 0 && r > b - 3; r--) if (N.m[r] === '!') { o.dropped = Math.max(0, (p - r * 16) * step); break; }
    const r0 = REACH[m1], r1 = m === '^' ? REACH['^'] : REACH[m];
    o.reach = m === '^' ? r1 + 0.4 * o.build * o.build : m === '!' ? 1 : r0 + (r1 - r0) * ease(inBar * 1.5);
    if (m === '^' && m1 !== '^') o.reach = r0 + (o.reach - r0) * ease(inBar * 3);
    // a wave from their end with each kick on the beat: the last three beats', how far each has got (in beats) and how strong its kick was
    const W = o.waves = o.waves || new Float32Array(6), q0 = Math.floor(p / 4);
    for (let k = 0; k < 3; k++) { const q = q0 - k; W[k * 2] = p / 4 - q; W[k * 2 + 1] = q < 0 ? 0 : Math.max(D(N.k, q * 4), 0.8 * D(N.k, q * 4 + 1)); }
    return o;
  }

  // their hits: each a wave from their end, and their momentum (0-1), which burns down over cfg.hold s
  const M = {v: 0, at: -99, k: 0, t: 0};
  function hit(share, now, slow) {     // share: of their foe's health; slow: a burn or poison, a little many times (no wave of its own)
    if (cfg().hits === false) return;
    fade(now); M.v = Math.min(1, M.v + (slow ? 0 : 0.2) + share * 3);
    if (!slow) { M.at = now; M.k = clamp(0.45 + share * 5, 0, 1); }
  }
  function fade(now) { M.v *= Math.exp(-Math.max(0, now - M.t) / (cfg().hold || 7)); M.t = now; return M.v; }
  function fresh() { M.v = 0; M.at = -99; M.t = 0; }

  // a song's look: its colours and the pattern it lays on the floor
  function lookOf(song) {
    const s = song && song.show || {}, id = song && song.id || '', col = song && song.col || '#ff3cc8';
    let h = 7; for (let i = 0; i < id.length; i++) h = (h * 31 + id.charCodeAt(i)) >>> 0;
    return {look: LOOKS.includes(s.look) ? s.look : LOOKS[h % LOOKS.length], col, col2: s.col2 || shift(col)};
  }
  function shift(hex) {                // a neighbour of a colour, for a song that names only one: turned a sixth of the way to its next primary, and paler
    const n = parseInt(hex.slice(1), 16), c = [n >> 16, n >> 8 & 255, n & 255];
    return '#' + c.map((v, i) => Math.round(clamp(v * 0.7 + c[(i + 1) % 3] * 0.35 + 30, 0, 255)).toString(16).padStart(2, '0')).join('');
  }
  G.LFShow = {LOOKS, has, at, hit, fresh, lookOf, momentum: fade, get wave() { return M; }};
})();
