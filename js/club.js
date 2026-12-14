// The club's light show (index.html draws it in the club: matches against someone else). Every light plays the song that is on:
// the lighting truss's four spotlights throw beams that sweep the arena, pools of their light move over the floor, the neon (the
// centre line, the stage railing, the walls) pumps on the kick, the speakers thump, and in the drops the whole room strobes.
//
// Each song has its own show (SHOWS): its colours, its look ('sweep': wide soft beams that cross and part, round pools on the
// floor; 'laser': thin laser lines fanned out from the truss, scanning across the floor, bands of light running down it), and its
// cue sheet: from which bar each part of the song plays (intro, build, drop, groove, peak, fill, break), measured from the song
// itself (its loudness, its bass and its highs bar by bar). A song without a show gets the default one. With no music (the sound
// off, the song still loading) the lights keep the beat index.html makes up.
//
//   S = LFClub.state(id, B, t)            the lights this frame: id the song, B index.html's auxBeat() {on, sec, since (beats since
//                                         its drop), k (its kick now, 0-1), e (how loud round now, 0-1)}, t seconds (any clock)
//   LFClub.floor(g, S, W, H, fl)          onto g, in board units (the board layer, which reaches past the board onto the stage and
//                                         the walls): the light on the floor. fl: CLUBPIC.fl (where the board is in the picture)
//   LFClub.air(q, S, W, H, fl, at)        onto q, in screen points (under the 3D models): the beams through the air, the lamps and
//                                         speakers. at(x, y, z) -> {x, y}: where a board point lands on screen
//   LFClub.mood(S)                        [r, g, b, k]: the colour the 3D models are lit with now and how much
//   LFClub.calm                           true: no strobes, slower changes (the phone asks for reduced motion)
window.LFClub = (() => {
  const hex = h => [parseInt(h.slice(1, 3), 16), parseInt(h.slice(3, 5), 16), parseInt(h.slice(5, 7), 16)];
  const SHOWS = {
    // Bass House Extension, 128 bpm: an intro with a riser (bars 5-7), the drop at 8, a fill at 16, a groove, a fill at 24, a bigger
    // stretch from 25, the bass gone at 34-38 (a breakdown), a riser at 39, the second drop at 40, fills at 48 and 56 (it loops 56 -> 16)
    'bass-house': {look: 'sweep', pal: ['#ff3cc8', '#3c8bff', '#b04dff', '#36e0ff'], cues: [[1, 'intro'], [5, 'build'], [8, 'drop'], [16, 'fill'], [17, 'groove'],
      [24, 'fill'], [25, 'peak'], [34, 'break'], [39, 'build'], [40, 'drop'], [48, 'fill'], [49, 'peak'], [56, 'fill'], [57, 'peak']]},
    // Bass Battle Hook, 130 bpm: a quiet intro, the highs rising over bars 4-7, the drop at 8, a groove from 17, the highs cut out
    // at 25, louder and louder from 26 (a peak from 33), a breakdown at 49-51, a riser at 52, back in at 53, its loudest at 57-66
    // (it loops 65 -> 17)
    'bass-battle': {look: 'laser', pal: ['#7dff3a', '#36e0ff', '#ff3cc8', '#d8ff3a'], cues: [[1, 'intro'], [4, 'build'], [8, 'drop'], [17, 'groove'], [25, 'fill'],
      [26, 'groove'], [33, 'peak'], [49, 'break'], [52, 'build'], [53, 'drop'], [57, 'peak'], [67, 'break']]},
    def: {look: 'sweep', pal: ['#ff3cc8', '#3c8bff', '#b04dff', '#36e0ff'], cues: null}
  };
  const SONG = {'bass-house': {bpm: 128, drop: 8}, 'bass-battle': {bpm: 130, drop: 8}};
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
  const RAIL = [[130, 250], [345, 470], [565, 680], [770, 885], [935, 980]], RAILY = 378;   // the stage railing's neon tubes (x from, to; y)
  const SPEAKERS = [[62, 215, 44], [978, 215, 44]];   // the speakers' middles and how big
  const LAMPS = [[100, 410], [930, 410]];              // the orange lamps on the far wall's ends
  const toB = (fl, W, H) => (X, Y) => [(X - fl[0]) * W / fl[2], (Y - fl[1]) * H / fl[3]];

  // the beams' aim this frame: each spotlight's beam lands on the floor at [x, y] (board units); a swing from side to side, the
  // spotlights in mirrored pairs, wider and faster as the song gets bigger
  function aims(S, W, H) {
    const sw = Math.sin(S.since * Math.PI * 2 / (4 * S.per)), sw2 = Math.sin(S.since * Math.PI * 2 / (4 * S.per) + 1.9), w = S.beam;
    const reach = S.part === 'brk' ? 0.55 : 0.32 + 0.22 * Math.abs(Math.sin(S.since * Math.PI / 8));
    if (S.part === 'build') {        // a riser: all four close in on the middle as it climbs
      const c = 0.5 - 0.42 * (1 - S.prog);
      return [[W * (0.5 - c), H * 0.42], [W * (0.5 - c * 0.4), H * 0.36], [W * (0.5 + c * 0.4), H * 0.36], [W * (0.5 + c), H * 0.42]];
    }
    if (S.part === 'brk') { const x = W * (0.5 + 0.38 * Math.sin(S.since * Math.PI / 8)), y = H * (0.5 + 0.2 * Math.sin(S.since * Math.PI / 5)); return [[x, y], [x, y], [x, y], [x, y]]; }   // one slow spot, all on it
    return [[W * (0.18 + 0.3 * w * sw), H * (reach + 0.1 * sw2)], [W * (0.42 - 0.34 * w * sw2), H * (reach * 0.8 + 0.12)], [W * (0.58 + 0.34 * w * sw2), H * (reach * 0.8 + 0.12)], [W * (0.82 - 0.3 * w * sw), H * (reach + 0.1 * sw2)]];
  }
  const rgba = (c, a) => `rgba(${c[0]},${c[1]},${c[2]},${Math.max(0, Math.min(1, a)).toFixed(3)})`;
  function blob(g, x, y, rx, ry, c, a) {   // a soft round pool of light
    if (a <= 0.004) return;
    g.save(); g.translate(x, y); g.scale(1, ry / rx);
    const gr = g.createRadialGradient(0, 0, 0, 0, 0, rx);
    gr.addColorStop(0, rgba(c, a)); gr.addColorStop(0.45, rgba(c, a * 0.55)); gr.addColorStop(1, rgba(c, 0));
    g.fillStyle = gr; g.beginPath(); g.arc(0, 0, rx, 0, 6.2832); g.fill(); g.restore();
  }
  function tube(g, x0, y0, x1, y1, c, a, w) {   // a neon tube's glow: a wide soft stroke under a narrow bright one
    if (a <= 0.004) return;
    g.lineCap = 'round';
    g.strokeStyle = rgba(c, a * 0.35); g.lineWidth = w * 3.2; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
    g.strokeStyle = rgba(c, a); g.lineWidth = w; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
    g.strokeStyle = rgba([255, 255, 255], a * 0.6); g.lineWidth = w * 0.35; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke();
  }

  // ---------- on the floor (board units) ----------
  function floor(g, S, W, H, fl) {
    const B = toB(fl, W, H), L = S.lit * S.flick, pump = 0.55 + 0.45 * S.k;
    g.save(); g.globalCompositeOperation = 'lighter';
    if (S.look === 'sweep' || S.part === 'brk' || S.part === 'build') {   // where each beam lands: a pool of its colour, pumping on the kick
      aims(S, W, H).forEach(([x, y], i) => {
        const c = S.col(i), r = (S.part === 'brk' ? 70 : 58 + 18 * S.beam) * (0.9 + 0.2 * S.k);
        blob(g, x, y, r, r * 0.9, c, 0.3 * L * pump);
        blob(g, x, y, r * 0.4, r * 0.36, c, 0.22 * L * pump);
        blob(g, x, y, r * 0.2, r * 0.18, [255, 255, 255], 0.06 * L * pump);
      });
    }
    if (S.part !== 'brk' && S.part !== 'intro') {   // the whole floor taking the colour on every kick
      g.fillStyle = rgba(S.col(0), 0.1 * S.k * L); g.fillRect(-30, -H * 0.1, W + 60, H * 1.15);
    }
    if (S.look === 'laser' && S.part !== 'brk') {   // bands of light running down the floor, one each beat, and the lasers' lines across it
      const n = S.part === 'peak' || S.part === 'drop' ? 2 : 1;
      for (let j = 0; j < n; j++) {
        const u = ((S.since + j / n) % 1 + 1) % 1, y = -H * 0.04 + u * H * 1.08, c = S.col(j);
        const gr = g.createLinearGradient(0, y - 26, 0, y + 26);
        gr.addColorStop(0, rgba(c, 0)); gr.addColorStop(0.5, rgba(c, 0.16 * L * (1 - u * 0.5))); gr.addColorStop(1, rgba(c, 0));
        g.fillStyle = gr; g.fillRect(-20, y - 26, W + 40, 52);
      }
      lasers(S, W, H).forEach(([x0, y0, x1, y1], i) => blob(g, x1, y1, 16, 12, S.col(i % 2 ? 1 : 0), 0.35 * L));   // where each laser fades out on the floor
    }
    // the neon pumping on the kick: the centre line, the stage railing, the walls' strips (a light running down them on the beat)
    const nc = S.col(0), na = (0.18 + 0.5 * S.k) * L;
    tube(g, 0, H / 2, W, H / 2, nc, na, 2.2);
    const ry = B(0, RAILY)[1];
    RAIL.forEach(([a, b], i) => { const p = B(a, RAILY)[0], q = B(b, RAILY)[0]; tube(g, p, ry, q, ry, S.col(i), (0.2 + 0.55 * S.k) * L, 2); });
    const run = ((S.since / 2) % 1 + 1) % 1;   // a light running down each wall every two beats
    for (const x of [B(37, 0)[0], B(1003, 0)[0]]) {
      const y = -H * 0.05 + run * H * 1.1, c = S.col(1);
      const gr = g.createLinearGradient(0, y - 80, 0, y + 80);
      gr.addColorStop(0, rgba(c, 0)); gr.addColorStop(0.5, rgba(c, 0.3 * L)); gr.addColorStop(1, rgba(c, 0));
      g.strokeStyle = gr; g.lineWidth = 12; g.beginPath(); g.moveTo(x, y - 80); g.lineTo(x, y + 80); g.stroke();
    }
    for (const [lx, ly] of LAMPS) { const [x, y] = B(lx, ly); blob(g, x, y, 18, 14, [255, 150, 40], 0.18 + 0.35 * S.hit * L); }
    if (S.strobe > 0.01) { g.fillStyle = rgba([255, 255, 255], 0.16 * S.strobe); g.fillRect(-30, -H * 0.2, W + 60, H * 1.25); }
    g.restore();
  }
  function lasers(S, W, H) {        // the laser look's lines on the floor: a fan from the truss's middle, scanning side to side; they fade out
    // in the far third of the arena, so no one takes them for a Laser Cannon's beam
    const n = S.part === 'peak' || S.part === 'drop' ? 7 : 5, sc = Math.sin(S.since * Math.PI * 2 / (4 * S.per)) * 0.5 * S.beam, out = [];
    const ox = W / 2, oy = -H * 0.17, len = H * (0.42 + 0.12 * Math.abs(Math.sin(S.since * Math.PI / 4)));
    for (let i = 0; i < n; i++) {
      const a = (i / (n - 1) - 0.5) * 1.15 + sc;
      out.push([ox, oy, ox + Math.sin(a) * len, oy + Math.cos(a) * len]);
    }
    return out;
  }

  // ---------- through the air (screen points, under the models) ----------
  function air(q, S, W, H, fl, at) {
    const B = toB(fl, W, H), L = S.lit * S.flick;
    q.save(); q.globalCompositeOperation = 'lighter';
    const heads = SPOTS.map(([X, Y]) => at(...B(X, Y), 0));
    if (S.look === 'sweep' || S.part === 'brk' || S.part === 'build') {   // each spotlight's beam: a cone from its lamp to where it lands
      aims(S, W, H).forEach(([x, y], i) => {
        const h = heads[i], f = at(x, y, 0), c = S.col(i), wid = 30 + 16 * S.beam, dx = f.x - h.x, dy = f.y - h.y, d = Math.hypot(dx, dy) || 1, nx = -dy / d, ny = dx / d;
        const cone = (w, a0, a1) => {    // a cone w wide where it lands, a0 strong at the lamp, a1 half way
          const gr = q.createLinearGradient(h.x, h.y, f.x, f.y);
          gr.addColorStop(0, rgba(c, a0)); gr.addColorStop(0.55, rgba(c, a1)); gr.addColorStop(1, rgba(c, a1 * 0.25));
          q.fillStyle = gr; q.beginPath(); q.moveTo(h.x - nx * 3, h.y - ny * 3); q.lineTo(h.x + nx * 3, h.y + ny * 3); q.lineTo(f.x + nx * w, f.y + ny * w); q.lineTo(f.x - nx * w, f.y - ny * w); q.closePath(); q.fill();
        };
        const pump = 0.7 + 0.3 * S.k;
        cone(wid, 0.34 * L * pump, 0.12 * L * pump); cone(wid * 0.38, 0.5 * L * pump, 0.2 * L * pump);   // its haze, and its bright core
      });
    }
    if (S.look === 'laser' && S.part !== 'brk') {   // the lasers through the haze, from the truss's middle
      lasers(S, W, H).forEach(([x0, y0, x1, y1], i) => {
        const a = at(x0, y0, 0), b = at(x1, y1, 0), c = S.col(i % 2 ? 1 : 0);
        const gr = q.createLinearGradient(a.x, a.y, b.x, b.y);
        gr.addColorStop(0, rgba(c, 0.9 * L)); gr.addColorStop(0.55, rgba(c, 0.45 * L)); gr.addColorStop(1, rgba(c, 0));
        q.strokeStyle = gr; q.lineCap = 'round';
        q.lineWidth = 5; q.globalAlpha = 0.3; q.beginPath(); q.moveTo(a.x, a.y); q.lineTo(b.x, b.y); q.stroke();
        q.lineWidth = 1.4; q.globalAlpha = 1; q.beginPath(); q.moveTo(a.x, a.y); q.lineTo(b.x, b.y); q.stroke();
      });
      const o = at(W / 2, -H * 0.17, 0); flare(q, o.x, o.y, 9 + 6 * S.k, S.col(0), 0.8 * L);
    }
    heads.forEach((h, i) => flare(q, h.x, h.y, 10 + 8 * S.k, S.col(i), (0.45 + 0.55 * S.hit) * L));   // the spotlights' lamps, flaring on the beat
    for (const [X, Y, R] of SPEAKERS) {      // the speakers thumping: a glow over their cones on every kick
      const [x, y] = B(X, Y), p = at(x, y, 0), r = R * (at(x + 1, y, 0).x - p.x) * 0.5;
      const gr = q.createRadialGradient(p.x, p.y, 0, p.x, p.y, r * (1 + 0.25 * S.k));
      gr.addColorStop(0, rgba(S.col(2), 0.4 * S.k * L)); gr.addColorStop(1, rgba(S.col(2), 0));
      q.fillStyle = gr; q.beginPath(); q.arc(p.x, p.y, r * (1 + 0.25 * S.k), 0, 6.2832); q.fill();
    }
    if (S.strobe > 0.01) {                   // a strobe: the stage washed white for a moment
      const top = at(W / 2, -H * 0.2, 0).y, bot = at(W / 2, 0, 0).y;
      q.fillStyle = rgba([255, 255, 255], 0.22 * S.strobe); q.fillRect(0, 0, q.canvas.width, Math.max(top, bot));
    }
    q.restore();
  }
  function flare(q, x, y, r, c, a) {
    const gr = q.createRadialGradient(x, y, 0, x, y, r * 2.2);
    gr.addColorStop(0, rgba([255, 255, 255], a)); gr.addColorStop(0.25, rgba(c, a * 0.8)); gr.addColorStop(1, rgba(c, 0));
    q.fillStyle = gr; q.beginPath(); q.arc(x, y, r * 2.2, 0, 6.2832); q.fill();
  }

  // ---------- the models' light ----------
  function mood(S) {                 // the song's colour on the models, more of it on the kick (kept light: the cards must read)
    const c = S.col(0);
    return [c[0] / 255, c[1] / 255, c[2] / 255, Math.min(0.5, (0.16 + 0.22 * S.k) * S.lit + 0.25 * S.strobe)];
  }

  return {state, floor, air, mood, SHOWS, PART, get calm() { return !!(calmQ && calmQ.matches); }};
})();
