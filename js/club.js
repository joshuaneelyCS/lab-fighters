// The club's light show (index.html plays it in the club: matches against someone else). Every light plays the song that is on.
// They are real lights in the 3D scene (tools/arena3d/arena3d.mjs builds them): the lighting truss's four spotlights light the
// robots, the crowd, the DJ and the cards; their beams are cones of light through the club's haze; where a beam lands, its pool
// of light on the floor is worked out from the same light. Glows sit on the lamps, on the speakers (on the kick) and on the
// orange lamps by the far wall, and in the drops the whole room flashes.
//
// Each song has its own show (SHOWS): its colours, its look ('sweep': wide soft spotlights that cross and part, big round pools
// on the floor; 'beams': narrow hard beams fanned out from the truss, scanning the floor fast, pairs taking turns on the beat),
// and its cue sheet: from which bar each part of the song plays (intro, build, drop, groove, peak, fill, break), measured from
// the song itself (its loudness, its bass and its highs bar by bar). A song without a show gets the default one. With no music
// (the sound off, the song still loading) the lights keep the beat index.html makes up.
//
//   S = LFClub.state(id, B, t)            the lights this frame: id the song, B index.html's auxBeat() {on, sec, since (beats since
//                                         its drop), k (its kick now, 0-1), e (how loud round now, 0-1)}, t seconds (any clock)
//   LFClub.rig(S, W, H, fl)               the lights for the 3D scene (LFArena3D.draw's club), in board units: {Z: how high the
//                                         lamps hang, spots: [{x, y: the lamp on the painted truss, ax, ay: where its beam lands,
//                                         ang: its half-angle (radians), col: [r, g, b] 0-1, k: how bright}], glows: [{x, y, z, col,
//                                         k, r: how big}], flash 0-1, haze, pool, model, flare (how much each shows), sun (the
//                                         room's ordinary light, 1 as in the lab)}. fl: CLUBPIC.fl (where the board is in the picture)
//   LFClub.mood(S)                        [r, g, b, k]: the colour the 3D models are lit toward now and how much
//   LFClub.calm                           true: no strobes, slower changes (the phone asks for reduced motion)
window.LFClub = (() => {
  const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const SHOWS = {
    // Noxinity (bass-house), 128 bpm: an intro with a riser (bars 5-7), the drop at 8, a fill at 16, a groove, a fill at 24, a bigger
    // stretch from 25, the bass gone at 34-38 (a breakdown), a riser at 39, the second drop at 40, fills at 48 and 56 (it loops 56 -> 16)
    'bass-house': {look: 'sweep', pal: ['#7dff3a', '#b04dff', '#d8ff3a', '#ff3cc8'], cues: [[1, 'intro'], [5, 'build'], [8, 'drop'], [16, 'fill'], [17, 'groove'],
      [24, 'fill'], [25, 'peak'], [34, 'break'], [39, 'build'], [40, 'drop'], [48, 'fill'], [49, 'peak'], [56, 'fill'], [57, 'peak']]},
    // Blue Ice (bass-battle), 130 bpm: a quiet intro, the highs rising over bars 4-7, the drop at 8, a groove from 17, the highs cut out
    // at 25, louder and louder from 26 (a peak from 33), a breakdown at 49-51, a riser at 52, back in at 53, its loudest at 57-66
    // (it loops 65 -> 17)
    'bass-battle': {look: 'beams', pal: ['#4fc3ff', '#e9f6ff', '#3c6bff', '#36e0ff'], cues: [[1, 'intro'], [4, 'build'], [8, 'drop'], [17, 'groove'], [25, 'fill'],
      [26, 'groove'], [33, 'peak'], [49, 'break'], [52, 'build'], [53, 'drop'], [57, 'peak'], [67, 'break']]},
    // Antivenom (concrete-veil), 145 bpm: an intro without drums, its highs rising from bar 5, the drop at 9, the bass out at 24 and 40, new
    // stretches from 25, 41 and 49, the bass gone at 55 and the drums at 57 (a long breakdown), climbing from 61, all back in at 67,
    // louder from 73, a breath at 79, its loudest at 81-88 (it loops 89 -> 33)
    'concrete-veil': {look: 'sweep', pal: ['#ffa52e', '#e9f1ff', '#ff5a36', '#5b7bff'], cues: [[1, 'intro'], [5, 'build'], [9, 'drop'], [17, 'groove'], [24, 'fill'],
      [25, 'peak'], [33, 'groove'], [40, 'fill'], [41, 'drop'], [49, 'peak'], [55, 'break'], [61, 'build'], [67, 'drop'], [73, 'peak'], [79, 'fill'], [81, 'drop'], [85, 'peak'], [89, 'break']]},
    def: {look: 'sweep', pal: ['#ff3cc8', '#3c8bff', '#b04dff', '#36e0ff'], cues: null}
  };
  const SONG = {'bass-house': {bpm: 128, drop: 8}, 'bass-battle': {bpm: 130, drop: 8}, 'concrete-veil': {bpm: 145.01, drop: 9}};
  for (const k in SHOWS) SHOWS[k].rgb = SHOWS[k].pal.map(hex);
  // how each part of a song lights the room: lit, how bright it all is; beam, how wide the beams swing (0-1) and how fast (bars a
  // swing); pump, how hard the kick shows; strobe, how hard the whole room flashes on the beat; chase, how the colours change
  // ('bar', 'beat', 'half': each half beat)
  const PART = {
    intro: {lit: 0.42, beam: 0.35, per: 4, pump: 0.25, strobe: 0, chase: 'bar'},
    build: {lit: 0.6, beam: 0.25, per: 1, pump: 0.5, strobe: 0, chase: 'beat'},
    drop: {lit: 1, beam: 1, per: 1, pump: 1, strobe: 0.55, chase: 'beat'},
    groove: {lit: 0.8, beam: 0.7, per: 2, pump: 0.8, strobe: 0, chase: 'bar'},
    peak: {lit: 1, beam: 0.9, per: 1, pump: 1, strobe: 0.3, chase: 'half'},
    fill: {lit: 0.75, beam: 0.5, per: 0.5, pump: 0.6, strobe: 0, chase: 'half'},
    brk: {lit: 0.3, beam: 0.55, per: 8, pump: 0.1, strobe: 0, chase: 'bar'}
  };
  const calmQ = (() => { try { return matchMedia('(prefers-reduced-motion: reduce)'); } catch (e) { return null; } })();

  // ---------- this frame's lights ----------
  function state(id, B, t) {
    const show = SHOWS[id] || SHOWS.def, cfg = SONG[id] || {drop: 8}, since = B.since, beat = Math.floor(since), ph = since - beat;
    const bar = cfg.drop + Math.floor(since / 4), inBar = since / 4 - Math.floor(since / 4);
    let part = since < 0 ? 'intro' : 'groove', from = since < 0 ? -32 : 0, until = from + 32;
    if (show.cues && B.on) {         // the song's own parts (only when it is really playing: a made-up beat has no parts)
      for (let i = 0; i < show.cues.length; i++) if (show.cues[i][0] <= bar) { part = show.cues[i][1]; from = show.cues[i][0]; until = show.cues[i + 1] ? show.cues[i + 1][0] : from + 8; }
    }
    if (part === 'break') part = 'brk';
    const P = PART[part], prog = Math.max(0, Math.min(1, (bar - from + inBar) / Math.max(1, until - from)));   // how far into the part
    const n = show.rgb.length, step = P.chase === 'half' ? Math.floor(since * 2) : P.chase === 'beat' ? beat : Math.floor(since / 4);
    const col = i => show.rgb[(((step + i) % n) + n) % n];
    const calm = LFClub.calm;
    const k = B.k * P.pump, hit = Math.exp(-ph * 6);   // the kick as it is heard; a sharp flash on each beat
    let lit = P.lit, strobe = calm ? 0 : P.strobe * hit * (0.5 + 0.5 * B.k);
    if (part === 'build') lit = 0.45 + 0.55 * prog;                         // a riser: the room fills up with light
    if (part === 'drop' && bar === from && since >= 0 && !calm) strobe = Math.max(strobe, Math.exp(-(since - (from - cfg.drop) * 4) * 1.6) * 0.9);   // the drop's first beat: a big flash
    const flick = part === 'build' && !calm ? 0.68 + 0.32 * Math.sign(Math.sin(since * Math.PI * (2 + 6 * prog * prog))) : 1;   // its flicker getting faster
    return {show, part, look: show.look, since, beat, ph, bar, prog, k, hit, e: B.e, lit, strobe, flick, col, t, beam: P.beam, per: calm ? P.per * 2 : P.per, on: B.on};
  }

  // ---------- where the room's lights are, in the straightened club picture (tools/arena_floor_embed.py club) ----------
  const SPOTS = [[140, 155], [318, 155], [718, 155], [905, 155]];   // the truss's four spotlights
  const SPEAKERS = [[62, 215], [978, 215]];                       // the speakers' cones
  const LAMPS = [[100, 410], [930, 410]];                          // the orange lamps on the far wall's ends
  const toB = (fl, W, H) => (X, Y) => [(X - fl[0]) * W / fl[2], (Y - fl[1]) * H / fl[3]];

  // where each beam lands this frame (board units). 'sweep': the spotlights in mirrored pairs swinging from side to side, wider and
  // faster as the song gets bigger; in a build all four close in on the middle as it climbs; in a break one slow spot, all on it.
  // 'beams': a fan scanning across the floor together, fast
  function aims(S, W, H) {
    if (S.part === 'build') {
      const c = 0.5 - 0.42 * (1 - S.prog);
      return [[W * (0.5 - c), H * 0.42], [W * (0.5 - c * 0.4), H * 0.36], [W * (0.5 + c * 0.4), H * 0.36], [W * (0.5 + c), H * 0.42]];
    }
    if (S.part === 'brk') { const x = W * (0.5 + 0.38 * Math.sin(S.since * Math.PI / 8)), y = H * (0.5 + 0.2 * Math.sin(S.since * Math.PI / 5)); return [[x, y], [x, y], [x, y], [x, y]]; }
    const ph = S.since * Math.PI * 2 / (4 * S.per);
    if (S.look === 'beams') {
      const sw = Math.sin(ph), fan = 0.12 + 0.12 * S.beam * (0.5 + 0.5 * Math.cos(ph * 0.5)), d = H * (0.34 + 0.16 * Math.sin(ph * 0.5 + 0.7));
      return [0, 1, 2, 3].map(i => [W * (0.5 + 0.32 * S.beam * sw + (i - 1.5) * fan), d + H * 0.05 * Math.abs(i - 1.5)]);
    }
    const sw = Math.sin(ph), sw2 = Math.sin(ph + 1.9), w = S.beam, reach = 0.32 + 0.22 * Math.abs(Math.sin(S.since * Math.PI / 8));
    return [[W * (0.18 + 0.3 * w * sw), H * (reach + 0.1 * sw2)], [W * (0.42 - 0.34 * w * sw2), H * (reach * 0.8 + 0.12)], [W * (0.58 + 0.34 * w * sw2), H * (reach * 0.8 + 0.12)], [W * (0.82 - 0.3 * w * sw), H * (reach + 0.1 * sw2)]];
  }

  // ---------- the lights for the 3D scene ----------
  function rig(S, W, H, fl) {
    const B = toB(fl, W, H), A = aims(S, W, H), narrow = S.look === 'beams', hard = S.part === 'drop' || S.part === 'peak' || S.part === 'fill';
    const spots = SPOTS.map((p, i) => {
      const [x, y] = B(p[0], p[1]), c = S.col(i);
      let k = S.lit * (0.6 + 0.4 * S.k) * S.flick;
      if (narrow && hard && !LFClub.calm) k *= ((S.beat + (i >> 1)) & 1) ? 0.3 : 0.6 + 0.4 * S.hit;   // pairs taking turns on the beat
      if (S.part === 'brk') k = i === (Math.floor(S.since / 16) & 3) ? 0.95 : 0;                       // a break: one spot, the room dark
      const ang = narrow ? 0.045 + 0.02 * S.beam : S.part === 'brk' ? 0.1 : S.part === 'build' ? 0.11 : 0.12 + 0.05 * S.beam;
      return {x, y, ax: A[i][0], ay: A[i][1], ang, col: [c[0] / 255, c[1] / 255, c[2] / 255], k};
    });
    const c0 = S.col(0), cs = [c0[0] / 255, c0[1] / 255, c0[2] / 255], glows = [];
    for (const p of SPEAKERS) { const [x, y] = B(p[0], p[1]); glows.push({x, y, z: 2, col: cs, k: 0.08 + 0.55 * S.k * S.lit, r: 46 + 26 * S.k}); }   // the speakers thump
    for (const p of LAMPS) { const [x, y] = B(p[0], p[1]); glows.push({x, y, z: 2, col: [1, 0.5, 0.16], k: 0.5 + 0.06 * Math.sin(S.t * 7.3 + x), r: 34}); }
    return {Z: 190, spots, glows, flash: S.strobe, haze: narrow ? 0.9 : 0.6, pool: narrow ? 0.8 : 0.42, model: narrow ? 3 : 3.6, flare: narrow ? 70 : 90, sun: S.part === 'brk' ? 0.6 : 0.78};
  }

  // ---------- the models' light ----------
  function mood(S) {                 // the song's colour on the models, more of it on the kick (kept light: the cards must read)
    const c = S.col(0);
    return [c[0] / 255, c[1] / 255, c[2] / 255, Math.min(0.5, (0.16 + 0.22 * S.k) * S.lit + 0.25 * S.strobe)];
  }

  return {state, rig, mood, SHOWS, PART, get calm() { return !!(calmQ && calmQ.matches); }};
})();
