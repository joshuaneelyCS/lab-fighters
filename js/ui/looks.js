// A look won out of a case (js/core/looks.js), as you see it: what comes up in the case's film (index.html: kitBeats, a 'look') and the small
// pictures of one. A colour, a dance, an entrance and a victory are your own robot, live, doing it; a Title Card is the card with your robot in
// front; a song is its record, the cover turning, and the song itself playing.
//   LFUI.looks.live(look, P)   its picture, made for a stage P px across: {el, t0(t), draw(t), start(), still(), stop()}
//   LFUI.looks.record(song)    a song's record (tools/vinyl: the owner's model), 96 x 92 px
//   LFUI.looks.rgb(look)       the light it comes up in, 'r,g,b'
//   LFUI.looks.odds(n)         for the odds on a case for sale: {tier: how likely it holds one for you}, or null once you have them all
LFUI.add('looks', (() => {
  const U = LFUI, A = () => window.LFAvatar && LFAvatar.ok ? LFAvatar : null;
  const W = 1.9, H = 1.75, SEES = 84, MID = 30, UP = 0.105;   // the robot's picture, in stages across; how much of the room it sees, in robot units (the robot is 50), round what height; and how far up it sits, so the boots stand on the stage
  const FILM = {showoff: 'point', eureka: 'cheerup', punk: 'fists', chill: 'crossed', superhero: 'heroland', smooth: 'moonwalk', highlight: 'backflip', overload: 'powerup', ninja: 'ninja'};   // a victory's move here: the film itself is for a win
  const BLANK = 'media/vinyl/blank.webp?v=1';
  const record = cover => `<span class="st-rec"><span class="st-lab"><img class="st-cov" src="${cover || BLANK}" alt="" draggable="false"></span><img class="st-vin" src="media/vinyl/record.webp?v=1" alt="" draggable="false"></span>`;
  const hex = c => { const v = parseInt(String(c).replace('#', ''), 16) || 0; return [v >> 16 & 255, v >> 8 & 255, v & 255]; };
  // a dark colour's light is its own, lifted, so a black robot still stands in light
  function rgb(l) { const c = hex(LFLooks.item(l).col), m = Math.max(...c, 1), k = m < 150 ? 1 : 0; return (k ? [176, 200, 255] : c.map(v => Math.round(v + (255 - v) * .12))).join(','); }
  function moveOf(l) {
    const E = window.LFPresent ? LFPresent.ENTRANCES : {};
    return l.kind === 'dance' ? l.id : l.kind === 'entrance' ? (E[l.id] || {}).move || 'point' : l.kind === 'card' ? 'fists' : l.kind === 'victory' ? FILM[l.id] || 'cheerup' : LFProgress.pro.cele;
  }
  function live(l, P) {
    const me = LFProgress.pro.skin, song = l.kind === 'song' && LF_CONFIG.songs.find(s => s.id === l.id), skin = l.kind === 'skin' ? l.id : me, dpr = Math.min(2, devicePixelRatio || 1);
    const el = U.el(`<span class="lkx lkx-${l.kind}" aria-hidden="true">${song ? `<span class="lkx-rec">${record(song.cover)}</span>` : `${l.kind === 'card' ? '<canvas class="lkx-art"></canvas>' : ''}<img class="lkx-pic" src="media/social/stand-${skin}.webp?v=2" alt="" draggable="false">`}</span>`);
    let st = null, on = false, gone = false, shown = null, hear = null;
    if (l.kind === 'card' && window.LFCards) {
      const art = el.querySelector('.lkx-art'), paint = () => { if (gone) return; const s = LFCards.paint(LFCards.get(l.id), Math.round(P * .92 * dpr), Math.round(P * 1.12 * dpr), {focus: [.5, .52], ink: false, tile: true}); art.width = s.width; art.height = s.height; art.getContext('2d').drawImage(s, 0, 0); };
      paint(); if (!LFCards.loaded([l.id])) LFCards.ready([l.id]).then(paint); addEventListener('lf-gpu', function f() { if (gone) removeEventListener('lf-gpu', f); else paint(); });
    }
    if (!song && A()) {
      const AV = A(); let cv = document.createElement('canvas'); cv.className = 'lkx-bot'; st = AV.stage(cv, {size: [Math.round(P * W * dpr), Math.round(P * H * dpr)]}); if (st) cv = st.cv;
      if (st) {
        const mv = moveOf(l), says = window.LFPresent && !U.reduce() ? LFPresent.hear(mv) : null, c = rgb(l).split(',').map(v => v / 255), cam = AV.orbit([0, 0, MID], SEES, -.28, .12, 28), suit = AV.suit(skin);
        hear = t => { if (says && l.kind === 'dance') says(t - .2); };   // (a dance with a voice: the YUH's)
        // it spins out of the case, and is at it as it lands
        shown = t => { const k = U.reduce() ? 1 : Math.min(1, Math.max(0, t) / .72), yaw = 2 * Math.PI * (1 - k) ** 3 * (mv === 'wiggle' ? 0 : 1);
          return {views: [{cam, floor: [{at: [0, 0], r: 22, col: [...c, .34], ring: .45}], figs: [{pose: AV.place(AV.pose(mv, U.reduce() ? 1.2 : Math.max(0, t - .2)), 0, 0, yaw), suit, lit: 1.1, rim: c.map(v => v * .42)}]}]}; };
        const go = ok => { if (!ok || gone) return; el.append(cv); st.draw(shown(0)); el.classList.add('live'); };
        Promise.all([st.ready, AV.wear ? AV.wear(skin) : null]).then(r => go(r[0])).catch(() => {});
      }
    }
    if (song && U.H.song && U.H.song.load) U.H.song.load(l.id);      // (its file, so that it is there as the record lands)
    return {el, look: l,
      draw(t) { if (st && st.live && el.classList.contains('live')) { st.draw(shown(t)); if (hear && on) hear(t); } },
      start() { if (on || gone) return; on = true; el.classList.add('on'); if (song && U.H.song) U.H.song.demo(l.id); },
      still() {                        // a picture of it as it is now, in its place, and the rest let go
        const b = el.querySelector('.lkx-bot'); if (b && st && st.live) { const c = document.createElement('canvas'); c.className = 'lkx-bot'; c.width = b.width; c.height = b.height; st.draw(shown(1.2)); c.getContext('2d').drawImage(b, 0, 0); b.replaceWith(c); }
        this.stop();
      },
      stop() { if (gone) return; gone = true; el.classList.remove('on'); if (song && on && U.H.song) U.H.song.demo(null); if (st) st.destroy(); st = null; }};
  }
  function odds(n) {
    const p = LFProgress.pro, tiers = Object.keys(LF_CONFIG.cases), sure = LF_CONFIG.looks.first.length - p.looks.first, all = Object.values(n || {}).reduce((a, b) => a + b, 0);
    if (!LFLooks.left(p).length) return null;
    return Object.fromEntries(tiers.map(t => [t, sure > 0 && all <= sure ? 1 : LF_CONFIG.looks.chance[t] || 0]));   // (more cases at once than are certain: the chance each has after those)
  }
  return {live, record, rgb, odds, move: moveOf, W, H, UP};
})());
