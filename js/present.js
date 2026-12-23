// The match presentation: the versus screen before a ranked match and the victory / defeat screen after it. Both are the same
// underground fight poster: two stages, one above the other, cut apart by one thin lime line that rises to the right. You are always
// on the top one, whoever won, and your opponent on the one below (the owner, 2026-12-17). js/ui/match.js and js/ui/results.js decide
// what happens (matchmaking, rewards: nothing here changes a save); this only shows it. PRESENTATION_GUIDE.md explains how to extend it.
//
// The layers, back to front, each its own element so each can be driven on its own:
//   .half (one per player)    the player's Title Card (js/present-cards.js): .px-bg its picture, .px-light the light behind the
//                             robot, and for a drawn card .px-lines its focus lines and .pfx its effects
//   .px-div                   the line between the stages
//   .px-word                  VICTORY, DEFEAT, DRAW: behind the robots, so a raised fist is never covered
//   .px-3d                    both robots, drawn by js/avatar.js on one WebGL canvas: first each stage's floor (pools of light and the
//                             shadows under the boots, kept inside the stage), then the robots, free to reach over the line
//   .who                      each player's name, and on the results what you got; .px-vs the VS; .px-flash; .px-trans
// Where everything goes is worked out in one place for both screens, from the screen's size: plan(), then arrange() for the words.
// One clock (run) drives everything: the stages' slides and the screen's shake are set from it each frame, the robots are
// drawn from it, and the timeline's cues (classes that start CSS animations, sounds) fire from it. Skipping jumps the clock
// to the end and fires every cue at once (.px-skip turns their animations off), so the end state is always the same.
// Without WebGL (or the robot's mesh) every layer but the robots is the same, and each stage shows its player's icon.
//
//   LFPresent.versus(o)          the versus scene: {el, start(), skip(), stop(), length}. o: {foe, you, length (s), preview,
//                                onDone()}. A player: {name, icon, rp, ai, live, level, hp, title, blurb, deck, card,
//                                entrance, skin, tint}
//   LFPresent.result(o)          the victory / defeat scene: {el, start(), skip(), stop(), peak, ...}. o: {result, top (you), bot
//                                (them), body: their details' markup in each, low: what goes along the bottom}
//   LFPresent.CAMS               where each robot is seen from: {az (round to its left, radians, mirrored for the robot on the
//                                left), el (up), fov (degrees)}. Its boots stay where plan() puts them whatever the camera
//   LFPresent.ENTRANCES, VICTORIES, DEFEATS
//                                how each enters, wins and loses: its move (LFAvatar.pose), its camera, and for a victory its
//                                strongest moment (freeze: the lights flare on it, and Customize takes its picture there)
//   LFPresent.word(text)         the display lettering (VS, VICTORY, DEFEAT, DRAW; a victory film's WINS, ROCKS) as an SVG, in the colour of the text round it
//   LFPresent.ink(g, text, x, y, h), inked(text)   the same letters on a canvas (the words in the FIGHT tube)
//   LFPresent.SOUNDS, sound(name, fn), on(name, fn)
//                                the sound cues (entrance, collide, vs, victory, defeat, thud, reward, count, toBattle):
//                                each a function (H, info) playing it; replace one with sound(). on() listens to every cue
//   LFPresent.loadout(who)       a player's presentation choices with defaults filled in (card, entrance, victory, title)
//   LFPresent.speed              the clock's speed (developer tools: slow motion)
window.LFPresent = (() => {
  const AV = () => (window.LFAvatar && LFAvatar.ok ? LFAvatar : null);
  const UI = () => window.LFUI;
  const clamp = (v, a = 0, b = 1) => v < a ? a : v > b ? b : v, lerp = (a, b, k) => a + (b - a) * k;
  const E = {lin: k => k, out: k => 1 - (1 - k) ** 3, out5: k => 1 - (1 - k) ** 5, in: k => k ** 3, io: k => k < 0.5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2,
    back: k => 1 + 2.70158 * (k - 1) ** 3 + 1.70158 * (k - 1) ** 2, snap: k => k >= 1 ? 1 : 1 - Math.pow(2, -10 * k)};
  const reduced = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const P = {speed: 1};
  // the line between the stages: where it meets the left and right edges (fractions of the height: css/present.css .half clips to it)
  const SEAM = {l: 0.528, r: 0.456};
  const seamAt = x => SEAM.l + (SEAM.r - SEAM.l) * x;
  // the light on each stage: lime for you on the versus screen and for whoever won, petrol blue for the other. css: behind the robot and on
  // the floor (wash: how far the concrete takes its colour, under the boots and far off); rim, key: on the robot; pool: the light round its boots
  const LIGHT = {
    lime: {css: '#c9f227', wash: [0.42, 0.05], rim: [0.8, 1, 0.14], key: [0.34, 0.38, 0.06], pool: [0.62, 0.78, 0.1]},
    blue: {css: '#2387b8', wash: [0.6, 0.24], rim: [0.1, 0.62, 1], key: [0.02, 0.15, 0.24], pool: [0.07, 0.36, 0.52]}
  };

  // ---------- where everything stands ----------
  // For a screen of W x H px: each robot's boots (x, y) and height (size), px, and its words' column: the side it starts from (x), how wide
  // (w) and its middle (mid). kind: 'versus' (both as big) or 'result' (win: whose stage has the winner, the bigger one; none: a draw);
  // low: how much of the foot the buttons take
  function plan(W, H, kind, o = {}) {
    const u = Math.min(H * 0.3, W * 0.61), m = Math.max(16, W * 0.05), res = kind === 'result', out = {};
    const k = w => !res ? 0.96 : !o.win ? 0.94 : o.win === w ? 1 : 0.86;
    const foot = res ? Math.min(H * 0.8, H - (o.low || 0) - H * 0.022) : H * 0.885, line = seamAt(0.28) * H;
    const ht = u * k('top'), hb = Math.min(u * k('bot'), (foot - line) * 0.97);
    out.top = {x: W * 0.748, y: H * 0.424, size: ht, side: 1, from: m, w: W * 0.53 - m * 0.5, mid: H * 0.424 - ht * 0.53};
    out.bot = {x: W * 0.262, y: foot, size: hb, side: -1, from: m, w: W * 0.52 - m, mid: foot - hb * 0.53};
    return out;
  }

  // ---------- cameras ----------
  const CAMS = {
    stand: {az: 0.24, el: -0.01, fov: 26},       // level with it, a little round to one side
    hero: {az: 0.18, el: -0.05, fov: 30},        // the winner, from a touch lower
    back: {az: -0.28, el: -0.02, fov: 28},       // the wiggle (its back to us), from its other side
    over: {az: 0.36, el: 0.07, fov: 26}          // the loser, looked down on a little
  };
  const UNITS = 62;                              // how many of the robot's units (it is 50 tall) the cameras take in
  // a camera preset for a robot on that side, and the frame that stands its boots on (x, y), size px tall: {cam, rect} for LFAvatar's stage
  function stand(c, side, x, y, size, W, H, roll = 0) {
    const A = AV(), cam = A.orbit([0, 0, 25], UNITS, c.az * side, c.el, c.fov, roll), h = size / 50 * UNITS, r = [0, 0, h / W, h / H], p = A.project(cam, r, W, H, [0, 0, 0]);
    return {cam, rect: [(x - p[0]) / W, (y - p[1]) / H, r[2], r[3]]};
  }

  // ---------- how each player enters, wins and loses ----------
  // an entrance: its move, and when it starts, so that it is being struck as the lights come on (VS.collide)
  const ENTRANCES = {
    point: {name: 'Point', move: 'point', at: 0.86},
    guard: {name: 'Guard', move: 'fists', at: 0.8},
    beckon: {name: 'Come on', move: 'beckon', at: 0.8},
    flex: {name: 'Flex', move: 'flex', at: 0.7},
    dab: {name: 'Dab', move: 'dab', at: 0.8},
    shh: {name: 'Shh', move: 'shh', at: 0.62},
    salute: {name: 'Salute', move: 'salute', at: 0.72},
    tpose: {name: 'T-Pose', move: 'tpose', at: 0.82},
    hero: {name: 'Hero Drop', move: 'heroland', at: 0.78, clear: 4.5},   // (it lands as the stages slam shut; it leans toward your name, so it lands that much further from it)
    warmup: {name: 'Warm Up', move: 'warmup', at: 0.68},
    powerup: {name: 'Power Up', move: 'powerup', at: -0.02}      // (shaking in the dark as they come in; it bursts as the lights strike)
  };
  // a victory (one for each celebration, LFAvatar.CELEBRATIONS). freeze: the move's strongest moment; cam: its camera (CAMS); yaw: how it is
  // turned as the top stage's camera sees it. The bottom stage's camera is the mirror of it, so there it is turned round by as much again
  // and is seen the same: the wiggle shows its back on both (the opponent's was nearly side on, owner 2026-12-17)
  const VICTORIES = {
    flex: {freeze: 0.92}, wiggle: {freeze: 2.38, cam: 'back', yaw: -0.25}, dance: {freeze: 0.6}, gangnam: {freeze: 1.55}, yuh: {freeze: 1.04}, fistpump: {freeze: 1.06},
    leap: {freeze: 0.8}, cheerup: {freeze: 1.12}, wave: {freeze: 0.88}, crossed: {freeze: 1.0},
    floss: {freeze: 1.48}, goggles: {freeze: 4.6}, sixseven: {freeze: 1.06}, shuffle: {freeze: 1.05}, moonwalk: {freeze: 3.4}, robot: {freeze: 0.62}, aura: {freeze: 0.95}, tubeman: {freeze: 0.98}, kicks: {freeze: 1.55},
    dab: {freeze: 0.75}, shh: {freeze: 0.95}, nap: {freeze: 1.3}, cold: {freeze: 1.2}, airspin: {freeze: 1.75, tile: 1.08}, backflip: {freeze: 1.95, tile: 1.2}, bow: {freeze: 1.55}, _: {freeze: 0.9}
  };
  // a defeat: its move (its beats, the kneel's fist on the floor, a thud and a shake, are the clip's own events), how far out toward its
  // edge it stands (of the width): on its knees it reaches in, toward its name; and when it starts (from), if not as the stages race in:
  // the kneel drops to its knees as its lights strike (RS.word2), not before them in the dark
  const DEFEATS = {kneel: {name: 'Kneel', move: 'kneel', out: 0.03, from: 0.55}, slump: {name: 'Slump', move: 'slump'}, shrug: {name: 'Why?!', move: 'shrug'}};
  // a clip's events as this screen's beats: a sound that is one of its cues, and how hard the picture shakes at that moment
  const beatsOf = move => { const ev = window.LFAnim ? LFAnim.events(move, -1, 4) : []; return ev.filter(e => e.kind === 'sound' && SOUNDS[e.id]).map(e => { const c = ev.find(x => x.kind === 'camera' && x.id === 'shake' && Math.abs(x.t - e.t) < 0.02); return {at: e.t, cue: e.id, shake: c ? c.data.k || 3 : 0}; }); };
  // what a winner's move says (the YUH's shouts): its own sounds, the first time round. It says it once, then dances on without a word
  const saysOf = move => { const d = window.LFAnim && LFAnim.get(move); return d ? beatsOf(move).filter(b => b.at <= d.len) : []; };
  // the same for a robot doing a move anywhere else (Customize, out of a case): hear(move) gives f(t), called with the move's clock as it
  // goes: each is said as it is passed (one passed long ago, while nothing was drawn, is not)
  function hear(move) { const l = saysOf(move); let i = 0; return t => { while (i < l.length && l[i].at <= t) { const b = l[i++]; if (t - b.at < 0.2) cue(b.cue); } }; }
  const TITLES = ['Researcher', 'Lab Rat', 'Mad Scientist', 'Acid Ace', 'Reactor Chief', 'Bond Breaker', 'Glass Cannon', 'Chain Reactor'];
  const hash = s => { let h = 2166136261; for (const c of String(s)) h = Math.imul(h ^ c.charCodeAt(0), 16777619); return h >>> 0; };
  const pickBy = (list, seed) => list[hash(seed) % list.length];
  // a player's choices, with the defaults filled in. who.side: 'you' or 'foe'
  function loadout(who = {}) {
    const C = (window.LF_CONFIG && LF_CONFIG.present) || {}, d = (C.defaults || {})[who.side === 'you' ? 'you' : 'foe'] || {};
    const card = window.LFCards && LFCards.has(who.card) ? who.card : d.card || 'concrete';
    const entrance = ENTRANCES[who.entrance] ? who.entrance : d.entrance || 'point';
    const A = AV(), victory = A && A.has(who.victory) ? who.victory : A ? (who.side === 'you' ? 'flex' : pickBy(A.CELEBRATIONS.map(c => c.id), who.name || '')) : 'flex';
    const defeat = DEFEATS[who.defeat] ? who.defeat : pickBy(Object.keys(DEFEATS), (who.name || '') + 'd');
    return {card, entrance, victory, defeat, title: who.title || ''};
  }

  // ---------- sound cues ----------
  // each is played through the game's own sounds (index.html: sfx, and smp for the recorded ones); swap any with sound()
  const H = () => UI() && UI().H;
  // The versus cards' swoosh is the owner's: it builds for SWOOSHAT s, so it starts that long before the cards are at their quickest
  // (RUSH s into their slide). swoosh(s): the versus screen will start in s seconds (js/ui/match.js, as the opponent is found);
  // a versus nobody announced starts it partway in
  const SWOOSHAT = 0.67, RUSH = 0.12;
  let coming = 0;
  function swoosh(s = 0) { const h = H(), at = s + RUSH - SWOOSHAT; if (!h) return; h.play('swoosh', {at, rise: at < 0 ? 0.06 : 0}); coming = performance.now() + s * 1000 + 1500; }
  const SOUNDS = {
    entrance: (h, o) => { if (!o.both) return h.sfx('pxWhoosh', o.i || 0); if (performance.now() > coming) swoosh(); coming = 0; },   // (both: the versus screen's two cards, together)
    collide: h => { h.play('collide'); h.buzz([24, 40, 30]); },
    vs: h => { h.smp('kohit', 1.12); h.play('vs'); },                    // the thud (the knockout's impact), and the owner's VS over it
    victory: (h, o) => h.sfx(o.you === false ? 'pxSlam' : 'pxVictory'),   // (the fanfare is for your own win; theirs just lands)
    defeat: (h, o) => h.sfx(o.you === false ? 'pxThud' : 'pxDefeat'),
    draw: h => h.sfx('pxDraw'),
    thud: h => { h.sfx('pxThud'); h.buzz(12); },
    reward: (h, o) => h.sfx('pxReward', o.i || 0),
    count: (h, o) => h.sfx('kitCount', o.k || 0),
    toBattle: h => h.sfx('pxToBattle'),
    yuh1: h => h.play('yuh1'), yuh2: h => h.play('yuh2')   // (a shout on each knee, the owner's: YUHSND1 and 2 in index.html)
  };
  const ears = [];
  function cue(name, info = {}) {
    for (const f of ears) try { f(name, info); } catch (e) {}
    if (info.quiet) return;
    const h = H(), f = SOUNDS[name];
    if (h && f) try { f(h, info); } catch (e) { console.warn(e); }
  }

  // ---------- the layers ----------
  // where a layer is drawn, set only when it changes and never taken away (gaining or losing a transform paints it all again)
  const move = (e, tr) => { if (e._tr !== tr) { e.style.transform = tr; e._tr = tr; } };
  // The posters' display lettering: heavy, narrow, leaning capitals, drawn here as shapes (100 tall), so they look the same on every
  // phone and cost nothing to paint. Capitals only: anything else in a word is left out. GAP between them, less for pairs that leave a hole
  const GLYPHS = {
    A: [48, 'M14 0H34L48 100H29.5L28 83H20L18.5 100H0ZM21.4 67H26.6L24 36Z'],
    B: [42, 'M0 0H27Q42 0 42 15V36Q42 47 34 50Q42 53 42 64V85Q42 100 27 100H0ZM17.5 16.5V42H20Q24.5 42 24.5 37.5V21Q24.5 16.5 20 16.5ZM17.5 57.5V83.5H20Q24.5 83.5 24.5 79V62Q24.5 57.5 20 57.5Z'],
    C: [42, 'M42 37V15Q42 0 27 0H15Q0 0 0 15V85Q0 100 15 100H27Q42 100 42 85V62H24.5V79Q24.5 83.5 21 83.5Q17.5 83.5 17.5 79V21Q17.5 16.5 21 16.5Q24.5 16.5 24.5 21V37Z'],
    D: [42, 'M0 0H26Q42 0 42 16V84Q42 100 26 100H0ZM17.5 16.5V83.5H20Q24.5 83.5 24.5 79V21Q24.5 16.5 20 16.5Z'],
    E: [35, 'M0 0H35V17H17.5V40.5H32V57.5H17.5V83H35V100H0Z'],
    F: [35, 'M0 0H35V17H17.5V42H32V59H17.5V100H0Z'],
    G: [42, 'M42 36V15Q42 0 27 0H15Q0 0 0 15V85Q0 100 15 100H27Q42 100 42 85V46H21.5V61H24.5V79Q24.5 83.5 21 83.5Q17.5 83.5 17.5 79V21Q17.5 16.5 21 16.5Q24.5 16.5 24.5 21V36Z'],
    H: [42, 'M0 0H17.5V40.5H24.5V0H42V100H24.5V57.5H17.5V100H0Z'],
    I: [18, 'M0 0H18V100H0Z'],
    J: [36, 'M18.5 0H36V85Q36 100 21 100H15Q0 100 0 85V64H15.5V79Q15.5 83.5 17 83.5Q18.5 83.5 18.5 79Z'],
    K: [47, 'M0 0H17.5V37L27 0H45.5L33 46 47 100H28.5L20.5 63 17.5 72V100H0Z'],
    L: [34, 'M0 0H17.5V83H34V100H0Z'],
    M: [62, 'M0 0H21L31 52 41 0H62V100H46V46L36.5 92H25.5L16 46V100H0Z'],
    N: [45, 'M0 0H17.5L28.5 50V0H45V100H28L16.5 49V100H0Z'],
    O: [42, 'M15 0H27Q42 0 42 15V85Q42 100 27 100H15Q0 100 0 85V15Q0 0 15 0ZM21 16.5Q17.5 16.5 17.5 21V79Q17.5 83.5 21 83.5Q24.5 83.5 24.5 79V21Q24.5 16.5 21 16.5Z'],
    P: [42, 'M0 0H27Q42 0 42 15V45Q42 60 27 60H17.5V100H0ZM17.5 16.5V44H20Q24.5 44 24.5 39.5V21Q24.5 16.5 20 16.5Z'],
    Q: [46, 'M15 0H27Q42 0 42 15V85Q42 89 41 92L46 105H30L28.5 100H15Q0 100 0 85V15Q0 0 15 0ZM21 16.5Q17.5 16.5 17.5 21V79Q17.5 83.5 21 83.5Q24.5 83.5 24.5 79V21Q24.5 16.5 21 16.5Z'],
    R: [42, 'M0 0H27Q42 0 42 15V38Q42 50 33 52.5Q42 55 42 66V100H24.5V67Q24.5 60.5 19 60.5H17.5V100H0ZM17.5 16.5V45H20Q24.5 45 24.5 40.5V21Q24.5 16.5 20 16.5Z'],
    S: [42, 'M42 35V15Q42 0 27 0H15Q0 0 0 15V34Q0 45 7.5 51L21.5 62.5Q24.5 65 24.5 69V79Q24.5 83.5 21 83.5Q17.5 83.5 17.5 79V63H0V85Q0 100 15 100H27Q42 100 42 85V66Q42 55 34 48.5L20.5 37.5Q17.5 35 17.5 31V21Q17.5 16.5 21 16.5Q24.5 16.5 24.5 21V35Z'],
    T: [42, 'M0 0H42V17H30V100H12V17H0Z'],
    U: [42, 'M0 0H17.5V79Q17.5 83.5 21 83.5Q24.5 83.5 24.5 79V0H42V85Q42 100 27 100H15Q0 100 0 85Z'],
    V: [48, 'M0 0H18.5L24 62 29.5 0H48L34 100H14Z'],
    W: [70, 'M0 0H17.5L21.5 60 27.5 0H42.5L48.5 60 52.5 0H70L59 100H41L35 46 29 100H11Z'],
    X: [48, 'M0 0H18.5L24 29 29.5 0H48L35 50 48 100H29.5L24 71 18.5 100H0L13 50Z'],
    Y: [48, 'M0 0H18.5L24 36 29.5 0H48L33 60V100H15V60Z'],
    Z: [38, 'M0 0H38V17L19 83H38V100H0V83L19 17H0Z']
  }, GAP = 4, KERN = {AT: -7, AW: -8, RA: -1, RY: -3, VS: -1, EA: -1}, LEAN = 0.2;
  // dust: the spray the winner's word is fresh from, thickest at its first letter
  function word(text, o = {}) {
    let x = 0, d = ''; const T = [...text].filter(c => GLYPHS[c] || c === ' ');   // (a space: 20 wide, YOU WIN)
    // (a V's or a W's foot, not its arm, is where a word starts: x0)
    T.forEach((c, i) => { if (c === ' ') { x += 20; return; } if (i) x += GAP + (KERN[T[i - 1] + c] || 0); d += `<path transform="translate(${x} 0)" d="${GLYPHS[c][1]}"/>`; x += GLYPHS[c][0]; });
    const R = rnd(5), x0 = {V: 14, W: 11}[T[0]] || 0, w = x + LEAN * 100 - x0; let dots = ['', '', ''];
    if (o.dust) for (let i = 0; i < 190; i++) { const far = R() ** 2.2, a = R() * 6.2832, px = 14 + Math.cos(a) * far * 46 - 4, py = 22 + Math.sin(a) * far * 58; dots[i % 3] += `M${px.toFixed(1)} ${py.toFixed(1)}h.01`; }
    return `<svg class="px-let" viewBox="${x0 - 5} -5 ${(w + 10).toFixed(1)} 110" style="aspect-ratio:${((w + 10) / 110).toFixed(4)}" aria-hidden="true">${dots.map((p, i) => p ? `<path class="px-dust" d="${p}" stroke-width="${[0.9, 1.5, 2.2][i]}"/>` : '').join('')}<g transform="matrix(1 0 ${-LEAN} 1 ${LEAN * 100} 0)" fill-rule="evenodd">${d}</g></svg>`;
  }
  // the same letters drawn on a canvas, h tall, their middle at (x, y), in g's fill (the FIGHT tube's words: js/ui/tube.js). inked(text): how wide they are for each 1 of height
  const inked = text => { let x = 0; [...text].filter(c => GLYPHS[c]).forEach((c, i, T) => { x += (i ? GAP + (KERN[T[i - 1] + c] || 0) : 0) + GLYPHS[c][0]; }); return (x + LEAN * 100) / 100; };
  function ink(g, text, x, y, h) {
    const k = h / 100; let at = 0; g.save(); g.translate(x - inked(text) * h / 2 + LEAN * h, y - h / 2); g.transform(k, 0, -LEAN * k, k, 0, 0);
    [...text].filter(c => GLYPHS[c]).forEach((c, i, T) => { at += i ? GAP + (KERN[T[i - 1] + c] || 0) : 0; g.save(); g.translate(at, 0); g.fill(new Path2D(GLYPHS[c][1]), 'evenodd'); g.restore(); at += GLYPHS[c][0]; });
    g.restore();
  }
  // a player's name on a poster: clean upright letters, as big as fits its column (arrange)
  const fighter = (name, tester) => `<b class="px-nm"><span>${esc(name)}${LFTester.tag(tester)}</span></b>`;
  const lit = c => `--c-base:${c.pal.base};--c-deep:${c.pal.deep};--c-hi:${c.pal.hi};--c-ink:${c.pal.ink};--c-glow:${c.pal.glow}`;
  // a drawn card's light is its own; on a real floor it is the screen's
  const lightOf = (card, l) => card.stage ? LIGHT[l] : {css: card.pal.glow, rim: card.pal.rim, key: LIGHT[l].key, pool: null};
  function panel(where, who, card, light) {
    return `<div class="half ${where} ${who.side}${card.stage ? ' stage' : ''}" data-card="${card.id}" data-light="${light}" style="${lit(card)};--l:${lightOf(card, light).css}"><div class="px-box">
      <canvas class="px-bg" aria-hidden="true"></canvas><div class="px-light"></div>${card.lines ? '<canvas class="px-lines" aria-hidden="true"></canvas>' : ''}${window.LFCards ? LFCards.fx(card) : ''}</div></div>`;
  }
  // the line: thin, straight, with a little light of its own, drawn for the screen's own size (its svg is only the strip it
  // crosses, DIV of the height: css/present.css .px-div)
  const DIV = [0.42, 0.15];
  function divider(svg) {
    const W = svg.clientWidth || innerWidth, Hh = svg.parentNode.clientHeight || innerHeight, p = `M-20 ${(seamAt(-20 / W) * Hh).toFixed(1)}L${W + 20} ${(seamAt(1 + 20 / W) * Hh).toFixed(1)}`, k = Math.max(1, Math.min(W, Hh) / 390);
    svg.setAttribute('viewBox', `0 ${Hh * DIV[0]} ${W} ${Hh * DIV[1]}`);
    const g = 15 * k, a = Math.atan2((seamAt(1) - seamAt(0)) * Hh, W), x = W / 2, y = seamAt(0.5) * Hh, dx = -Math.sin(a) * g, dy = Math.cos(a) * g;   // (its glow: a gradient straight across it)
    svg.innerHTML = `<defs><linearGradient id="pxGl" gradientUnits="userSpaceOnUse" x1="${x - dx}" y1="${y - dy}" x2="${x + dx}" y2="${y + dy}">${[[0, 0], [0.3, 0.09], [0.5, 0.5], [0.7, 0.09], [1, 0]].map(([o, q]) => `<stop offset="${o}" stop-color="#d8f53a" stop-opacity="${q}"/>`).join('')}</linearGradient></defs>
      <path d="${p}" stroke="url(#pxGl)" stroke-width="${(g * 2).toFixed(1)}"/><path d="${p}" stroke-width="${(3.4 * k).toFixed(1)}"/>`;
  }
  function rnd(seed) { let s = seed >>> 0 || 1; return () => { s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0; return s / 4294967296; }; }
  // the logo, for the cut into the arena: the boot screen's two layers (index.html, tools/logo.py), read before #boot goes
  const LOGO = (() => { const c = document.getElementById('btChem'), b = document.getElementById('btBadPic'); return {chem: c ? c.src : '', bad: b ? b.src : ''}; })();
  // paints each stage's still layers for its size now (the backdrop and the focus lines: once, never per frame). list: [{where, card, at (its
  // robot: plan()), light, dim, gold}] (each one's box: the full width and PANEL of the height, from the top or from the bottom: css/present.css .px-box)
  const PANEL = 0.6;
  function paintPanels(el, list, again) {
    if (!window.LFCards) return;
    const ids = list.map(q => q.card);
    if (again !== false && !LFCards.loaded(ids)) LFCards.ready(ids).then(() => { if (el.isConnected && !el.classList.contains('px-gone')) paintPanels(el, list, false); });
    const k = Math.min(devicePixelRatio || 1, 1.5), W = el.clientWidth || innerWidth, Hh = el.clientHeight || innerHeight, bw = Math.round(W * k), bh = Math.round(Hh * PANEL * k);
    const copy = (to, src) => { to.width = src.width; to.height = src.height; to.getContext('2d').drawImage(src, 0, 0); src.width = src.height = 1; };
    for (const q of list) {
      const half = el.querySelector('.half.' + q.where), card = LFCards.get(q.card), ln = half.querySelector('.px-lines'), inBox = y => (y / Hh - (q.where === 'top' ? 0 : 1 - PANEL)) / PANEL;
      const focus = [q.at.x / W, inBox(q.at.mid)], feet = inBox(q.at.y);
      copy(half.querySelector('.px-bg'), LFCards.paint(card, bw, bh, {focus, feet, light: lightOf(card, q.light).css, wash: LIGHT[q.light].wash, dim: q.dim || 0, seed: q.where === 'top' ? 1 : 2}));
      if (ln) copy(ln, LFCards.lines(card, Math.round(W * k * 0.6), Math.round(Hh * PANEL * k * 0.6), {focus, gold: q.gold}));
      const set = (p, v) => half.style.setProperty(p, v);
      set('--fx', (focus[0] * 100).toFixed(1) + '%'); set('--fy', (focus[1] * 100).toFixed(1) + '%'); set('--ft', (feet * 100).toFixed(1) + '%'); set('--sz', q.at.size.toFixed(0) + 'px');
    }
  }
  // the words on both stages, each stage's in one column beside its robot, level with its middle: the big word (o.word: how much of the column's
  // width each takes), the name (o.name: px, at most; a long one is set smaller until it fits), and what is under it
  function arrange(el, L, o = {}) {
    const W = el.clientWidth || innerWidth, H = el.clientHeight || innerHeight, gap = Math.max(5, H * 0.009);
    for (const where of ['top', 'bot']) {
      const at = L[where], who = el.querySelector('.who.' + where), w = el.querySelector('.px-word.' + where), n = who.querySelector('.px-nm'), t = n && n.firstChild, edge = where === 'top' ? 'left' : 'right';
      who.style[edge] = at.from + 'px'; who.style.width = at.w + 'px';
      if (t) { let fs = o.name; n.style.fontSize = fs + 'px'; t.style.maxWidth = 'none'; const wide = t.offsetWidth; if (wide > at.w - 2) n.style.fontSize = Math.max(11, Math.floor(fs * (at.w - 3) / wide * 10) / 10) + 'px'; t.style.maxWidth = ''; }
      let wh = 0; if (w) { const ww = at.w * (o.word && o.word[where] || 1), s = w.querySelector('svg').viewBox.baseVal; wh = ww * s.height / s.width; w.style.width = ww + 'px'; const pad = ww * 5 / s.width;
        if (where === 'top') w.style.left = at.from - pad + 'px';
        else {                             // theirs: the word and the name start on one line, and the longer of the two ends at the edge
          const nw = t ? t.offsetWidth : 0, ls = t ? parseFloat(getComputedStyle(t).letterSpacing) || 0 : 0, wide = Math.max(nw - ls, ww - pad * 2), x = W - at.from - wide;
          who.style.right = 'auto'; who.style.left = x + 'px'; who.style.width = Math.ceil(wide + ls) + 2 + 'px'; w.style.left = x - pad + 'px';
        } }
      const all = wh + (w ? gap : 0) + who.offsetHeight, half = o.vs ? Math.min(W * 0.36, H * 0.2, 260) * 0.53 : 0;   // half: the VS's (its place and size: css/present.css .px-vs), which the words stay clear of
      const y = where === 'top' ? Math.max(o.inset || 0, half ? Math.min(at.mid - all / 2, H * 0.497 - half - all) : at.mid - all / 2) : Math.max(seamAt(0.75) * H + gap * 2, half ? H * 0.497 + half + gap : 0, at.mid - all / 2);
      if (w) w.style.top = y + 'px'; who.style.top = y + wh + (w ? gap : 0) + 'px';
    }
  }
  // the top of the screen that the phone keeps (its clock, the island)
  const inset = el => { const p = document.createElement('i'); p.style.cssText = 'position:absolute;height:env(safe-area-inset-top)'; el.appendChild(p); const h = p.offsetHeight; p.remove(); return h + 10; };

  // ---------- the clock ----------
  // S: {el, len (s, the clock's end), still (s: the frame shown with reduced motion), cues: [{at, f}], frame(t) (the DOM's
  // moving parts and the robots, each frame), stage (LFAvatar's, or null), scene(t)}
  function run(S) {
    let raf = 0, t0 = 0, t = 0, on = false, i = 0;
    const cues = S.cues.slice().sort((a, b) => a.at - b.at), still = reduced();
    const fire = (upTo, instant) => { while (i < cues.length && cues[i].at <= upTo) { const c = cues[i++]; try { c.f(instant); } catch (e) { console.error(e); } } };
    const draw = () => { try { S.frame(t); if (S.stage && S.stage.live) S.stage.draw(S.scene(t)); } catch (e) { console.warn(e); } };
    function tick(now) {
      raf = 0; if (!on) return;
      if (!S.el.isConnected) return stop();
      if (!t0) t0 = now;
      t = (now - t0) / 1000 * P.speed;
      fire(t, false);
      draw();
      raf = requestAnimationFrame(tick);
    }
    function start() {
      if (on) return; on = true;
      if (still) { jump(S.still != null ? S.still : S.len, S.len); return; }
      const go = () => { if (on && !raf) raf = requestAnimationFrame(tick); };
      if (S.stage) S.stage.ready.then(go); go();
    }
    function jump(to, cuesTo = to) {  // to a moment, every cue before it fired at once (their animations off: .px-skip)
      S.el.classList.add('px-skip');
      fire(Math.max(to, cuesTo), true);
      t = to; t0 = performance.now() - to * 1000 / P.speed;
      draw();
      if (S.stage && !S.stage.live) S.stage.ready.then(() => { if (on) draw(); });
      if (still) { cancelAnimationFrame(raf); raf = 0; }
    }
    function stop() { on = false; cancelAnimationFrame(raf); raf = 0; if (S.stage) S.stage.destroy(); }
    const redraw = () => { if (on) draw(); };
    return {start, stop, skip: () => jump(Math.max(t, S.skipTo != null ? S.skipTo : S.len), S.len), redraw, get t() { return t; }, get on() { return on; }, still,
      add(c) {                        // a cue added once running: fired now if its moment has passed
        if (c.at <= t && i) { try { c.f(S.el.classList.contains('px-skip')); } catch (e) { console.error(e); } return; }
        let k = i; while (k < cues.length && cues[k].at <= c.at) k++;
        cues.splice(k, 0, c);
      }};
  }
  // the shake: a few knocks, each dying away ({at, amp px, dur})
  function shakeAt(knocks, t) {
    let x = 0, y = 0, r = 0;
    for (const [j, k] of knocks.entries()) {
      const u = (t - k.at) / (k.dur || 0.36); if (u < 0 || u >= 1) continue;
      const d = (1 - u) ** 2 * k.amp;
      x += d * Math.sin(u * 47 + j); y += d * Math.cos(u * 59 + j * 2); r += d * 0.0018 * Math.sin(u * 37 + j);
    }
    return {x, y, r};
  }
  // the whole poster shaken so: a touch bigger as it goes, so nothing shows past its edges
  const shook = q => `translate3d(${q.x.toFixed(1)}px,${q.y.toFixed(1)}px,0px) rotate(${(q.r * 57.3).toFixed(2)}deg) scale(${(1 + (Math.abs(q.x) + Math.abs(q.y)) / 150 + Math.abs(q.r) * 2).toFixed(4)})`;
  // a panel's slide in from its side: how far it still has to come (fractions of the width), t s after it starts, over d s
  const slideIn = (t, t0, d) => 1 - E.out5(clamp((t - t0) / d));
  // each stage's own piece of the screen, for its floor, as the stage now sits (dx, dy: its offset, fractions of the screen)
  const maskTop = (dx, dy) => [[dx - 0.02, -0.02 + dy], [1.02 + dx, -0.02 + dy], [1.02 + dx, seamAt(1) + dy], [dx - 0.02, seamAt(0) + dy]];
  const maskBot = (dx, dy) => [[dx - 0.02, seamAt(0) + dy], [1.02 + dx, seamAt(1) + dy], [1.02 + dx, 1.02 + dy], [dx - 0.02, 1.02 + dy]];
  // the lights coming on u s ago, as old tubes do: a flash, a dropout, then full, settling (0: out)
  const strike = u => u < 0 ? 0 : u < 0.05 ? 1.2 : u < 0.1 ? 0.3 : 1 + 0.5 * Math.exp(-(u - 0.1) * 8);
  // the floor under a posed robot: light round its boots, the soft dark it stands in, and the shadow right under each boot, fainter as it lifts
  function ground(pose, light, k) {
    const J = AV().joints(pose), f = [J.footL, J.footR], mx = (f[0][0] + f[1][0]) / 2, my = (f[0][1] + f[1][1]) / 2, up = Math.max(0, Math.min(f[0][2], f[1][2]) - 1.2);
    const out = light.pool ? [{at: [mx, my], r: 52, ry: 90, col: [...light.pool, 0.42 * k], add: 1}] : [];
    out.push({at: [mx, my - 7], r: Math.abs(f[0][0] - f[1][0]) / 2 + 20, ry: 46, col: [0, 0, 0, 0.6 / (1 + up * 0.08)]});   // (we look along the floor: what lies on it is seen flat, so it reaches toward us)
    for (const q of f) { const z = Math.max(0, q[2] - 1.2); out.push({at: [q[0], q[1] - 6], r: 12.5 + z * 0.4, ry: 30 + z * 0.4, col: [0, 0, 0, 1 / (1 + z * 0.3)]}, {at: [q[0], q[1] - 3], r: 9 + z * 0.4, ry: 16, col: [0, 0, 0, 1 / (1 + z * 0.8)]}); }
    return out;
  }
  // a fighter on its stage: two views, its floor (kept inside the stage) and itself (free to reach over the line). o: {where, who, pose, cam (a
  // preset), at (plan()), dx, dy (the stage's offset), zoom, light (LIGHT's, or a card's), lit (0..), flash, roll,
  // wear: seconds on the clock of a suit that does something of its own (LFAvatar.BURST)}
  function onStage(o, W, H) {
    const A = AV(), v = stand(o.cam, o.at.side, o.at.x + o.dx * W, o.at.y + o.dy * H, o.at.size * (o.zoom || 1), W, H, o.roll || 0), k = Math.min(1.3, o.lit), l = o.light;
    return [Object.assign({mask: (o.where === 'top' ? maskTop : maskBot)(o.dx, o.dy), floor: ground(o.pose, l, k), figs: []}, v),
      Object.assign({figs: [{pose: o.pose, tint: o.who.tint || null, suit: A.suit(o.who.skin), shadow: false, lit: 0.2 + 0.8 * o.lit, flash: o.flash || 0, rim: l.rim.map(c => c * (0.85 + 0.35 * Math.min(1, k))), key: l.key.map(c => c * k), wear: o.wear}]}, v)];
  }

  // ---------- the versus scene ----------
  // Both stages race in at once, each from its side, dark: two fighters cut out of the black by the light behind them, a gap still between the
  // stages. They slam shut: the line cuts across, the lights strike, and each is there in its entrance pose. Then VS comes at the screen
  // huge, hangs there a moment, and slams down across the line (land), a name lights up beside each fighter, the poster holds,
  // and an ink wipe with the logo cuts to the arena, where the countdown starts.
  // (land - vs: keep in step with pxVsIn in css/present.css, which slams it down 0.34 s in)
  const VS = {slide: 0.42, gap: 0.03, collide: 1.18, vs: 1.24, land: 1.58, infoTop: 1.68, infoBot: 1.82, place: 2.12, peel: {top: 1.85, bot: 2.15}, out: 0.42};   // (peel: when a suit that does something of its own does it, once all has landed)
  function versus(o) {
    const U = UI(), foe = o.foe, you = o.you, lf = loadout(foe), ly = loadout(you);
    const len = Math.max(3.2, o.length || 4.4);
    // each player's details: their name and their lab clearance (a bot looks like anyone), and under them (.px-at, filled in by meet) the one
    // whose arena it is has the home mark, the other the record they brought, turning: they are on Aux (the owner, 2026-12-23)
    const info = (where, w, card) => `<div class="who ${where}${card.stage ? '' : ' drawn'}" style="${lit(card)}">${U.picon(w.icon, 'lg px-big')}
      ${fighter(w.name, w.tester)}
      <small class="px-rp">${U.clearance(w.rp)}</small><div class="px-at"></div></div>`;
    const cf = LFCards.get(lf.card), cy = LFCards.get(ly.card);
    const el = U.el(`<div class="ov in px px-vsx" id="vs" role="dialog" aria-modal="true" aria-label="${esc(foe.name)} versus you">
      <div class="px-stage">
        ${panel('top', you, cy, 'lime')}${panel('bot', foe, cf, 'blue')}
        <svg class="px-div" aria-hidden="true"></svg>
        <canvas class="vs3d px-3d" aria-hidden="true"></canvas>
        ${info('top', you, cy)}${info('bot', foe, cf)}
        <div class="px-vs" aria-hidden="true">${word('VS')}</div>
        <div class="px-flash"></div>
      </div>
      <div class="px-trans" aria-hidden="true"><i class="px-wipe"></i>${LOGO.chem ? `<span class="px-logo"><img alt="" src="${LOGO.bad}"><img alt="" src="${LOGO.chem}"></span>` : ''}</div>
    </div>`);
    const stageEl = el.querySelector('.px-stage'), tops = el.querySelector('.half.top'), bots = el.querySelector('.half.bot');
    const A = AV();
    let st = null;
    const cfg = {top: {who: you, card: cy, ent: ENTRANCES[ly.entrance], light: lightOf(cy, 'lime')}, bot: {who: foe, card: cf, ent: ENTRANCES[lf.entrance], light: lightOf(cf, 'blue')}};
    const dxOf = (k, t) => (k === 'top' ? -1.08 : 1.08) * slideIn(t, 0, VS.slide);
    // a gap between the stages until they slam shut, overshoot and settle
    const dyOf = (k, t) => {
      const s = k === 'top' ? -1 : 1, u = t - VS.collide;
      if (u < -0.09) return s * VS.gap;
      if (u < 0) return s * VS.gap * (1 - E.in((u + 0.09) / 0.09));
      return -s * 0.008 * Math.exp(-u * 13) * Math.sin(u * 42);
    };
    const knocks = [{at: VS.collide, amp: 9, dur: 0.42}, {at: VS.land, amp: 10, dur: 0.36}];
    function frame(t) {
      const sh = reduced() ? {x: 0, y: 0, r: 0} : shakeAt(knocks, t);
      move(stageEl, shook(sh));
      for (const [k, e] of [['top', tops], ['bot', bots]]) move(e, `translate3d(${(dxOf(k, t) * 100).toFixed(2)}%,${(dyOf(k, t) * 100).toFixed(2)}%,0px)`);
    }
    function scene(t) {
      const [W, Hh] = st.size(), L = plan(W, Hh, 'versus'), sh = reduced() ? {r: 0} : shakeAt(knocks, t), on = strike(t - VS.collide), sets = [];
      const zoom = 1.12 - 0.12 * E.snap(clamp((t - 0.2) / 1.1)) + 0.03 * E.io(clamp((t - 1.4) / 3));   // closing in as they arrive, then back, then in again, slowly
      for (const k of ['top', 'bot']) {
        const c = cfg[k], at = L[k];
        sets.push(onStage({where: k, who: c.who, pose: A.place(A.pose(c.ent.move, t - c.ent.at), k === 'top' && c.ent.clear || 0, 0, -at.side * 0.1), cam: CAMS.stand, at, dx: dxOf(k, t), dy: dyOf(k, t), zoom, light: c.light, lit: on,
          flash: t > VS.land ? Math.max(0, 1 - (t - VS.land) / 0.12) * 0.3 : 0, roll: sh.r * 2, wear: t - VS.peel[k] + AV().BURST.first}, W, Hh));
      }
      return {views: [sets[0][0], sets[1][0], sets[0][1], sets[1][1]]};
    }
    const cues = [
      {at: 0, f: q => cue('entrance', {both: true, quiet: q})},
      {at: VS.collide, f: q => { el.classList.add('px-hit-on', 'px-lit', 'px-lit2'); cue('collide', {quiet: q}); }},
      {at: VS.vs, f: () => el.classList.add('px-vs-on')},
      {at: VS.land, f: q => { el.classList.add('px-vs-land'); cue('vs', {quiet: q}); }},
      {at: VS.infoTop, f: () => el.querySelector('.who.top').classList.add('in')},
      {at: VS.infoBot, f: () => el.querySelector('.who.bot').classList.add('in')},
      {at: VS.place, f: () => el.classList.add('px-at-on')}
    ];
    const S = {el, len, still: len - VS.out - 0.05, skipTo: len - VS.out - 0.05, cues, frame, scene, stage: null};
    let R = null, outT = 0, ended = false, seen = false, met = '';
    const words = () => {
      const W = el.clientWidth || innerWidth, H = el.clientHeight || innerHeight;
      el.style.setProperty('--vk', (Math.min(W * 0.31, H * 0.145, 190) / 96).toFixed(3));   // the record (js/ui/looks.js) is drawn 96 px wide
      arrange(el, plan(W, H, 'versus'), {vs: true, name: Math.min(W * 0.078, H * 0.04, 46), inset: inset(el)});
    };
    function setup() {
      const W = el.clientWidth || innerWidth, H = el.clientHeight || innerHeight, L = plan(W, H, 'versus');
      divider(el.querySelector('.px-div'));
      paintPanels(el, [{where: 'top', card: ly.card, at: L.top, light: 'lime'}, {where: 'bot', card: lf.card, at: L.bot, light: 'blue'}]);
      words();
    }
    return {
      el, length: len, loadouts: {foe: lf, you: ly},
      start() {
        setup();
        if (A) { st = A.stage(el.querySelector('.px-3d')); if (st) { el.classList.add('three'); S.stage = st; } }
        R = run(S); R.start();
        // the cut into the arena: VS.out s before the end (a preview just fades)
        outT = setTimeout(() => { if (o.hold) this.watched(); else this.out(); }, (len - VS.out) * 1000 / P.speed);
        addEventListener('resize', onResize); addEventListener('lf-gpu', onResize);
      },
      // o.hold: it stays up, alive, till out() is called: a live match lifts it once both phones are ready. o.onSeen: it has been watched, or tapped (once)
      watched(skip) { if (ended || seen) return; seen = true; clearTimeout(outT); if (skip && R) R.skip(); if (o.onSeen) o.onSeen(); },
      out(now) {                       // the ink wipe and the logo, then onDone (once)
        if (ended) return; ended = true; clearTimeout(outT);
        cue('toBattle');
        if (now || reduced()) { finish(); return; }
        el.classList.add('px-out');
        setTimeout(finish, VS.out * 1000);
      },
      // whose arena it is (home: yours; null: not known yet) and the song the other one will play (LF_CONFIG.songs' line; null: not known)
      meet({home, song} = {}) {
        const key = home == null ? '' : home + '|' + (song ? song.id : ''); if (key === met || ended) return; met = key;
        const at = k => el.querySelector('.who.' + k + ' .px-at'), h = at(home ? 'top' : 'bot'), a = at(home ? 'bot' : 'top');
        h.innerHTML = a.innerHTML = ''; if (home != null) {
          h.innerHTML = `<span class="px-home"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6 1.8 11.4l2 2.3L5 12.7V21h5.2v-5.6h3.6V21H19v-8.3l1.2 1 2-2.3z"/></svg>Home arena</span>`;
          a.innerHTML = `<div class="px-aux" style="--sc:${esc(song && song.col || '#fbffd6')}"><span class="px-rec" aria-hidden="true"><span>${U.looks.record(song && song.cover)}</span></span>
            <span class="px-on"><i aria-hidden="true"><u></u><u></u><u></u></i>On Aux</span>${song ? `<b class="px-song">${esc(song.name)}</b>` : ''}</div>`;
        }
        if (R) words();
      },
      skip() { if (R) R.skip(); },
      stop() { el.classList.add('px-gone'); clearTimeout(outT); ended = true; if (R) R.stop(); setTimeout(() => U.drop(el), 320); (removeEventListener('resize', onResize), removeEventListener('lf-gpu', onResize)); },   // (its pictures go once it has faded away)
      get t() { return R ? R.t : 0; }, get three() { return !!S.stage; }
    };
    function finish() { (removeEventListener('resize', onResize), removeEventListener('lf-gpu', onResize)); if (o.onDone) o.onDone(); }
    function onResize() { setup(); if (R) R.redraw(); }
  }

  // ---------- the victory / defeat scene ----------
  // The same two stages, you on top as ever. The winner's is lit lime, its robot bigger, celebrating, its word the bigger one; the
  // loser's is blue, its robot acting out its defeat (a draw: both applaud, DRAW on both). The stages race in, the winner's lights strike with VICTORY,
  // then the loser's with DEFEAT; at the strongest moment of the winner's move (peak) its lights flare. Then each reward comes up in
  // turn (js/ui/results.js). o.result: 'win', 'loss' or 'draw' (yours); o.top (you), o.bot (them): the players, each with .body
  // (their details' markup); o.low: the notes and buttons along the foot
  const RS = {slide: 0.3, botAt: 0.1, word: 0.5, word2: 0.78, info: 0.85};
  function result(o) {
    const U = UI(), res = o.result, draw = res === 'draw', A = AV(), P2 = {top: Object.assign({side: 'you'}, o.top), bot: Object.assign({side: 'foe'}, o.bot)};
    const wins = draw ? '' : res === 'win' ? 'top' : 'bot', F = {};   // whose stage has the winner
    for (const k of ['top', 'bot']) {
      const who = P2[k], lo = loadout(who), card = LFCards.get(lo.card), won = k === wins, vic = VICTORIES[lo.victory] || VICTORIES._, light = draw ? (k === 'top' ? 'lime' : 'blue') : won ? 'lime' : 'blue';
      F[k] = {who, lo, card, won, light, cam: CAMS[draw ? 'stand' : won ? vic.cam || 'hero' : 'over'], move: draw ? 'clap' : won ? lo.victory : (DEFEATS[lo.defeat] || DEFEATS.slump).move,
        yaw: won && vic.yaw != null ? vic.yaw - (k === 'top' ? 0 : 2 * CAMS[vic.cam || 'hero'].az) : (k === 'top' ? 1 : -1) * (won ? 0.06 : -0.12), from: won ? 0.4 : !draw && (DEFEATS[lo.defeat] || {}).from || 0.15, word: draw ? 'DRAW' : won ? 'VICTORY' : 'DEFEAT', out: draw || won ? 0 : (DEFEATS[lo.defeat] || {}).out || 0, peak: won ? vic.freeze + 0.4 : 0};
    }
    const big = k => { const f = F[k], cls = `px-word ${k}${f.won ? ' won' : ''}${f.card.stage ? '' : ' drawn'}`, tx = `<span class="px-say">${f.word}</span>${word(f.word, {dust: f.won})}`; return k === 'top' ? `<h1 id="resH" class="${cls}" style="${lit(f.card)}">${tx}</h1>` : `<div class="${cls}" style="${lit(f.card)}" aria-hidden="true">${tx}</div>`; };
    const who = k => `<div class="who ${k}${F[k].card.stage ? '' : ' drawn'}" style="${lit(F[k].card)}">${fighter(P2[k].name, P2[k].tester)}${P2[k].body || ''}</div>`;
    const el = U.el(`<div class="ov in px px-res ${res}" id="res" role="dialog" aria-modal="true" aria-labelledby="resH">
      <div class="px-stage">
        ${panel('top', P2.top, F.top.card, F.top.light)}${panel('bot', P2.bot, F.bot.card, F.bot.light)}
        <svg class="px-div" aria-hidden="true"></svg>
        ${big('top')}${big('bot')}
        <canvas class="res3d px-3d" aria-hidden="true"></canvas>
        <div class="fig top">${U.picon(P2.top.icon, 'lg')}</div><div class="fig bot">${U.picon(P2.bot.icon, 'lg')}</div>
        ${who('top')}${who('bot')}
      </div>
      ${o.low || ''}
    </div>`);
    const stageEl = el.querySelector('.px-stage'), tops = el.querySelector('.half.top'), bots = el.querySelector('.half.bot'), low = el.querySelector('.low');
    let st = null, lowH = 0;
    const peak = draw ? 0 : F[wins].peak;
    const dxOf = (k, t) => (k === 'top' ? -1.08 : 1.08) * slideIn(t, k === 'top' ? 0 : RS.botAt, RS.slide);
    const dyOf = (k, t) => { const s = k === 'top' ? -1 : 1, u = t - 0.36; return u < 0 ? 0 : -s * 0.006 * Math.exp(-u * 13) * Math.sin(u * 42); };
    const lost = F[wins === 'top' ? 'bot' : 'top'], beats = draw ? [] : beatsOf(lost.move), knocks = [{at: 0.36, amp: 4, dur: 0.3}, {at: RS.word, amp: draw ? 4 : 9, dur: 0.38}];
    for (const b of beats) if (b.shake) knocks.push({at: b.at + lost.from - 0.03, amp: b.shake, dur: 0.3});
    const spots = (W, H, low) => { const L = plan(W, H, 'result', {win: wins, low}); for (const k of ['top', 'bot']) L[k].x += L[k].side * F[k].out * W; return L; };
    const rect = el2 => ({W: el2.clientWidth || innerWidth, H: el2.clientHeight || innerHeight});
    function frame(t) {
      const sh = reduced() ? {x: 0, y: 0, r: 0} : shakeAt(knocks, t);
      move(stageEl, shook(sh));
      for (const [k, e] of [['top', tops], ['bot', bots]]) move(e, `translate3d(${(dxOf(k, t) * 100).toFixed(2)}%,${(dyOf(k, t) * 100).toFixed(2)}%,0px)`);
    }
    function scene(t) {
      const [W, Hh] = st.size(), L = spots(W, Hh, lowH * W / rect(el).W), sh = reduced() ? {r: 0} : shakeAt(knocks, t), sets = [];
      for (const k of ['top', 'bot']) {
        const f = F[k], at = L[k], first = f.won || draw && k === 'top', flare = f.won && t > peak ? Math.exp(-(t - peak) * 5) : 0;
        const on = strike(t - (first || draw ? RS.word : RS.word2)) * (f.won ? 1 : draw ? 0.95 : 0.82);
        const zoom = (f.won ? 1.1 - 0.1 * E.snap(clamp((t - 0.1) / 0.9)) + 0.04 * E.io(clamp((t - 1.2) / 4)) + 0.035 * flare : 1);
        sets.push(onStage({where: k, who: f.who, pose: A.place(A.pose(f.move, t - f.from), 0, 0, f.yaw), cam: f.cam, at, dx: dxOf(k, t), dy: dyOf(k, t), zoom, light: lightOf(f.card, f.light), lit: on * (1 + 0.45 * flare), flash: 0.22 * flare, roll: sh.r * 2, wear: t - (Math.max(peak, RS.word) + (first ? 0.5 : 2.2)) + AV().BURST.first}, W, Hh));
      }
      return {views: [sets[0][0], sets[1][0], sets[0][1], sets[1][1]]};
    }
    const cues = [
      {at: 0, f: q => cue('entrance', {i: 0, quiet: q})},
      {at: 0.36, f: () => el.classList.add('px-div-on')},
      {at: RS.word, f: q => { el.classList.add('px-word-on', wins === 'bot' ? 'px-lit2' : 'px-lit'); if (draw) el.classList.add('px-lit2'); cue(draw ? 'draw' : 'victory', {quiet: q, you: wins === 'top'}); }},
      {at: RS.word2, f: q => { el.classList.add('px-word2-on', 'px-lit', 'px-lit2'); if (!draw) cue('defeat', {quiet: q, you: wins === 'bot'}); }},
      {at: RS.info, f: () => el.classList.add('px-info-on')}
    ];
    if (!draw) cues.push({at: peak, f: () => el.classList.add('px-peak')});
    for (const b of beats) cues.push({at: b.at + lost.from, f: q => cue(b.cue, {quiet: q})});
    if (!draw) for (const b of saysOf(F[wins].move)) cues.push({at: b.at + F[wins].from, f: q => cue(b.cue, {quiet: q})});
    for (const c of o.cues || []) cues.push(c);
    const S = {el, len: Math.max(...cues.map(c => c.at)) + 0.2, still: Math.max(peak + 0.6, 2.4, draw || !window.LFAnim ? 0 : lost.from + (LFAnim.get(lost.move).from || 0)), cues, frame, scene, stage: null};
    let R = null;
    function setup() {
      const {W, H} = rect(el); lowH = low ? low.querySelector('.btns').offsetHeight + parseFloat(getComputedStyle(low).paddingBottom) : 0;
      const L = spots(W, H, lowH), w = k => draw ? 0.78 : F[k].won ? 1 : 0.84;
      divider(el.querySelector('.px-div'));
      paintPanels(el, ['top', 'bot'].map(k => ({where: k, card: F[k].lo.card, at: L[k], light: F[k].light, dim: draw || F[k].won ? 0 : 1, gold: F[k].won})));
      arrange(el, L, {name: Math.min(W * 0.056, H * 0.032, 34), word: {top: w('top'), bot: w('bot')}, inset: inset(el)});
    }
    const onResize = () => { setup(); if (R) R.redraw(); };
    return {
      el, loadouts: {top: F.top.lo, bot: F.bot.lo}, peak,
      // another cue on the scene's clock (f(skipped): skipped is true when it fires as part of a skip or with reduced motion)
      at(t, f) { const c = {at: t, f}; S.len = Math.max(S.len, t + 0.2); if (R) R.add(c); else cues.push(c); return this; },
      start(o2 = {}) {
        setup();
        if (A && !o2.noRobots) { st = A.stage(el.querySelector('.px-3d')); if (st) { el.classList.add('three'); S.stage = st; } }
        R = run(S); R.start();
        addEventListener('resize', onResize); addEventListener('lf-gpu', onResize);
        return R;
      },
      head(k) { const {W, H} = rect(el), L = spots(W, H, lowH)[k]; return {x: L.x, y: L.y - L.size}; },   // the top of a robot's head ('top': yours), on the screen (js/ui/talk.js)
      skip() { if (R) R.skip(); },
      redraw() { if (R) R.redraw(); },
      stop() { el.classList.add('px-gone'); if (R) R.stop(); (removeEventListener('resize', onResize), removeEventListener('lf-gpu', onResize)); },
      get t() { return R ? R.t : 0; }, get three() { return !!S.stage; }
    };
  }

  // ---------- the camera viewer (developer tools): a robot under each preset in turn ----------
  // o: {cam (the preset to start on), move (LFAvatar's), card}. Arrows step through CAMS; the preset's numbers show below.
  function viewer(o = {}) {
    const U = UI(), A = AV(), keys = Object.keys(CAMS), card = LFCards.get(o.card);
    let i = Math.max(0, keys.indexOf(o.cam)), move = o.move || 'flex', side = 1, run = null, st = null;
    const moves = [...Object.values(ENTRANCES).map(e => e.move), ...(A ? A.CELEBRATIONS.map(c => c.id) : []), ...Object.values(DEFEATS).map(d => d.move), 'clap'];
    const el = U.el(`<div class="ov in px px-cam" role="dialog" aria-modal="true" aria-label="Camera presets">
      <canvas class="px-bg" aria-hidden="true"></canvas><canvas class="px-3d" aria-hidden="true"></canvas>
      <div class="px-camui">
        <div class="r"><button class="pbtn glass" type="button" data-c="prev" aria-label="Previous preset">&lsaquo;</button><b></b><button class="pbtn glass" type="button" data-c="next" aria-label="Next preset">&rsaquo;</button></div>
        <code></code>
        <div class="r"><select aria-label="Move">${[...new Set(moves)].map(m => `<option${m === move ? ' selected' : ''}>${m}</option>`).join('')}</select>
          <button class="pbtn glass" type="button" data-c="side">Mirror</button><button class="pbtn orange" type="button" data-c="close">Close</button></div>
      </div></div>`);
    const label = () => { const c = CAMS[keys[i]]; el.querySelector('.px-camui b').textContent = keys[i]; el.querySelector('.px-camui code').textContent = JSON.stringify(c).replace(/"/g, '').replace(/,/g, ', '); };
    const paint = () => {
      const bg = el.querySelector('.px-bg'), k = Math.min(devicePixelRatio || 1, 1.5);
      const c = LFCards.paint(card, Math.round(innerWidth * k), Math.round(innerHeight * k), {focus: [0.5, 0.42], feet: 0.62, light: lightOf(card, 'lime').css});
      bg.width = c.width; bg.height = c.height; bg.getContext('2d').drawImage(c, 0, 0);
    };
    const scene = t => { const [W, Hh] = st.size(), pose = A.pose(move, t), k = {x: W * 0.5, y: Hh * 0.62, size: Math.min(Hh * 0.42, W * 0.9)}, v = stand(CAMS[keys[i]], side, k.x, k.y, k.size, W, Hh), l = lightOf(card, 'lime');
      return {views: [Object.assign({floor: ground(pose, l, 1), figs: [{pose, shadow: false, rim: l.rim, key: l.key}]}, v)]}; };
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-c]'); if (!b) return;
      const c = b.dataset.c;
      if (c === 'close') { if (run) run.stop(); el.remove(); return; }
      if (c === 'side') side = -side; else i = (i + (c === 'next' ? 1 : keys.length - 1)) % keys.length;
      label(); if (run) run.redraw();
    });
    el.querySelector('select').addEventListener('change', e => { move = e.target.value; if (run) run.redraw(); });
    document.body.appendChild(el);
    label(); paint();
    LFCards.ready([card.id]).then(paint);
    if (A) { st = A.stage(el.querySelector('.px-3d')); if (st) { el.classList.add('three'); run = A.play(st, scene, {still: 1.2}); } }
    return el;
  }

  return {versus, result, swoosh, hear, viewer, loadout, word, ink, inked, fighter, plan, cue, sound(name, f) { SOUNDS[name] = f; }, on(f) { ears.push(f); return () => { const i = ears.indexOf(f); if (i >= 0) ears.splice(i, 1); }; },
    CAMS, LIGHT, ENTRANCES, VICTORIES, DEFEATS, TITLES, SOUNDS, SEAM, get speed() { return P.speed; }, set speed(v) { P.speed = Math.max(0.05, Math.min(2, +v || 1)); }};
})();
