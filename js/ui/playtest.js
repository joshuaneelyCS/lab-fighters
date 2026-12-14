// Camera playtest (developer only). The same arena through the game's own overhead camera or tilted 15° toward your end
// (js/camera.js), as the floor of a recessed test chamber (js/ui/chamber.js), with three drills that set up the same way
// every time, so each can be tried in both views:
//   Ricochet  a Bouncy Bomb fired along one fixed path: off the right side, off their wall, and its third hit sets it off
//   Wall      swipe a Silica Wall onto marked tile A (middle) or B (on the edge); a Salt Ninja Star is thrown down that tile
//   Crawler   an Acid Crawler of yours walking away from you and one of theirs walking at you, down marked lanes, on a loop
// The camera switches at once, mid-shot or mid-stride: only the drawing and touch change, never the match. No bot, no
// cooldowns, and neither side's health ever runs out. Opens from the DEV sheet, or with ?dev=1&playtest in the address.
LFUI.add('playtest', (() => {
  const SEED = 7, TILE = 50;
  const DRILLS = {ric: 'Ricochet', wall: 'Wall', crawl: 'Crawler'}, ACT = {ric: 'Fire', wall: 'Throw', crawl: 'Restart'};
  let H = null, A = null, on = false, drill = 'ric', D = null, top = null, bot = null;
  const $ = id => document.getElementById(id);
  const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
  const r1 = v => Math.abs(v) >= 10 ? Math.round(v) : Math.round(v * 10) / 10;   // tenths of a unit near the centre, whole units past 10 (a tile is 50)

  function init(host) {
    H = host; A = host.pt;
    build();
    let want = false;
    try { want = new URLSearchParams(location.search).has('playtest'); } catch (err) {}
    if (want && LFUI.dev && LFUI.dev.on) setTimeout(open, 0);
  }
  function build() {                // its two bars, in place of the battle's top and bottom plates (shown only while it runs)
    top = LFUI.el(`<div id="ptTop" role="toolbar" aria-label="Camera playtest">
      <div class="pt-seg" id="ptCam" role="radiogroup" aria-label="Camera"><button type="button" role="radio" data-cam="top">Overhead</button><button type="button" role="radio" data-cam="tilt">15° Tilt</button></div>
      <button type="button" class="pt-b" data-a="reset">Reset Drill</button>
      <button type="button" class="pt-x" data-a="exit" aria-label="Leave the playtest"><svg aria-hidden="true"><use href="#i-x"/></svg></button></div>`);
    bot = LFUI.el(`<div id="ptBot"><p id="ptMsg" aria-live="polite"></p><div class="pt-row">
      <div class="pt-seg" id="ptDrill" role="radiogroup" aria-label="Drill">${Object.entries(DRILLS).map(([k, n]) => `<button type="button" role="radio" data-d="${k}">${n}</button>`).join('')}</div>
      <button type="button" class="pt-b go" data-a="act" id="ptAct">Fire</button>
      <button type="button" class="pt-b" data-a="slow" id="ptSlow" aria-pressed="false" aria-label="Half speed">½×</button></div></div>`);
    $('foeH').prepend(top);
    document.querySelector('.hud.you').prepend(bot);
    for (const b of [top, bot]) b.addEventListener('click', click);
    addEventListener('keydown', key);
  }

  // ---------- in and out ----------
  function open() {
    if (on) return;
    on = true;
    A.on();                         // the arena, no bot, the chamber's floor
    Object.assign(A.hooks, {tick, floor: drawFloor, mark: onMark, off: closed});
    A.cam('top');                   // overhead first, as every match starts
    setup();
  }
  function closed() {               // the game has left the playtest (Leave, or any other way out of the arena)
    on = false; D = null;
    Object.assign(A.hooks, {tick: null, floor: null, mark: null});
  }
  function click(e) {
    const b = e.target.closest('button'); if (!b || !on) return;
    H.sfx('tick');
    if (b.dataset.cam) { A.cam(b.dataset.cam); sync(); return; }
    if (b.dataset.d) { drill = b.dataset.d; setup(); return; }
    const a = b.dataset.a;
    if (a === 'reset') setup();
    else if (a === 'exit') A.off();
    else if (a === 'act') act();
    else if (a === 'slow') { A.hooks.slow = A.hooks.slow < 1 ? 1 : 0.5; sync(); }
  }
  function key(e) {                 // on a desktop: C switches camera, R resets, space acts, 1 2 3 pick the drill
    if (!on || e.metaKey || e.ctrlKey || e.altKey || /input|textarea|select/i.test(e.target.tagName)) return;
    const k = e.key.toLowerCase();
    if (k === 'c') A.cam(A.camMode === 'tilt' ? 'top' : 'tilt');
    else if (k === 'r') setup();
    else if (k === ' ') act();
    else if (k >= '1' && k <= '3') { drill = Object.keys(DRILLS)[+k - 1]; setup(); }
    else return;
    e.preventDefault(); sync();
  }
  function sync() {                 // the bars show what's on
    if (!top) return;
    for (const b of top.querySelectorAll('[data-cam]')) b.setAttribute('aria-checked', String(b.dataset.cam === A.camMode));
    for (const b of bot.querySelectorAll('[data-d]')) b.setAttribute('aria-checked', String(b.dataset.d === drill));
    $('ptAct').textContent = ACT[drill];
    $('ptSlow').setAttribute('aria-pressed', String(A.hooks.slow < 1));
    $('ptMsg').textContent = D ? D.msg : '';
  }
  const say = m => { if (D) D.msg = m; sync(); };

  // ---------- the drills ----------
  function setup() {                // the drill from the start, exactly as before (the same seed, the same places)
    if (!on) return;
    A.reset(SEED);
    A.G.gate = 0;                   // no striped wall across the middle (every match starts behind one): a drill starts at once
    D = {kind: drill, msg: ''};
    ({ric: ricSetup, wall: wallSetup, crawl: crawlSetup})[drill]();
    sync();
  }
  function act() { if (D) ({ric: ricFire, wall: wallThrow, crawl: setup})[D.kind](); }
  function tick() {                 // each game tick, before it moves: nobody loses, nothing cools down
    const G = A.G, C = A.C;
    G.p.hp = G.b.hp = C.hp;
    G.p.slots.fill(null); G.b.slots.fill(null);
    if (!D) return;
    if (D.kind === 'ric') ricTick(); else if (D.kind === 'wall') wallTick(); else crawlTick();
  }
  const newShot = s => { const G = A.G; for (let i = G.shots.length - 1; i >= 0; i--) if (G.shots[i].own === s) return G.shots[i]; return null; };
  const logOf = (id, types) => A.G.log.filter(e => e.id === id && types.includes(e.type));

  // Ricochet: from a fixed spot, up and right. Off the right side, off their wall, and its third hit (the left side) sets it off.
  function ricPath() {
    const W = A.C.W, L = A.H, r = A.CARDS.ball.r, m = 0.55 * L / 790, n = Math.hypot(1, m);
    const S = {x: 90, y: L * 0.86}, u = {x: 1 / n, y: -m / n};      // the same shape of path on every phone
    const t1 = (W - r - S.x) / u.x, p1 = {x: S.x + u.x * t1, y: S.y + u.y * t1};   // where it meets the right side
    const t2 = 0.8 * (p1.x - r) / u.x, p2 = {x: p1.x - u.x * t2, y: p1.y + u.y * t2};   // where their wall stands in its way
    return {S, u, wall: {x: clamp(p2.x, 40, W - 40), y: p2.y - r - A.C.wallT / 2}};
  }
  function ricSetup() {
    const P = D.path = ricPath();
    A.cast('b', 'wall', P.wall.x, P.wall.y);
    const w = A.G.b.walls[A.G.b.walls.length - 1]; if (w) w.age = 5;   // already standing
    D.trail = []; D.hits = []; D.ball = null; D.done = false;
    say('Ricochet. Fire and call each bounce before it comes.\nThen follow the bomb all the way to its blast.');
  }
  function ricFire() {
    ricSetup();                     // the wall as it was, and the same throw every time
    const P = D.path;
    if (!A.cast('p', 'ball', P.S.x, P.S.y)) return;
    D.ball = newShot('p'); D.t0 = A.G.t;
    A.launch('p', P.u.x, P.u.y);
    D.trail = [{x: D.ball.x, y: D.ball.y}];
    say('In flight…');
  }
  function ricTick() {
    const b = D.ball; if (!b || D.done) return;
    const G = A.G, last = D.trail[D.trail.length - 1];
    if (G.shots.includes(b)) { if (Math.hypot(b.x - last.x, b.y - last.y) >= 3) D.trail.push({x: b.x, y: b.y}); }
    const ev = logOf(b.id, ['rebound', 'boom']);
    D.hits = ev.map(e => ({x: e.x, y: e.y, on: e.on, boom: e.type === 'boom'}));
    if (ev.length && ev[ev.length - 1].type === 'boom' || !G.shots.includes(b)) {
      D.done = true;
      const end = D.hits[D.hits.length - 1];
      if (end) D.trail.push({x: end.x, y: end.y});
      const name = h => h.on === 'wall' ? 'wall' : h.on === 'edge' ? (h.x < A.C.W / 2 ? 'left side' : 'right side') : h.on === 'end' ? 'far end' : h.on === 'home' ? 'your end' : h.on;
      const bn = D.hits.filter(h => !h.boom).map((h, i) => `${i + 1} ${name(h)}`), bm = D.hits.find(h => h.boom);   // numbered as on the floor
      say(`${[...bn, bm ? '✸ ' + name(bm) : '✸ none'].join(' · ')}, ${(G.t - D.t0).toFixed(1)} s\nIts path is drawn. Fire runs it again.`);
    }
  }

  // Wall: two marked tiles on your half, A in the middle and B against the left side. Each swipe is measured from where it
  // landed (its middle) to the tile's centre; then a Salt Ninja Star is thrown straight down that tile.
  function marks() {
    const L = A.H, c = L / 2, rowB = c + 3 * TILE <= L - 40 ? 2 : 1;
    const tile = (n, x0, row, edge) => ({n, x0, y0: c + row * TILE, cx: x0 + TILE / 2, cy: c + row * TILE + TILE / 2, edge});
    return [tile('A', 200, 1, false), tile('B', 0, rowB, true)];
  }
  function wallSetup() {
    D.marks = marks(); D.queue = []; D.stars = [];
    say('Wall. Swipe a wall across tile A, then B on the edge.\nA Salt Ninja Star comes down each tile you cover.');
  }
  function onMark(g) {              // a finished stroke, as the game read it
    A.G.p.slots.fill(null);         // no cooldowns here, even between two strokes in one frame
    if (!D || D.kind !== 'wall' || g.card !== 'wall') return;
    const m = D.marks.slice().sort((a, b) => Math.hypot(g.x - a.cx, g.y - a.cy) - Math.hypot(g.x - b.cx, g.y - b.cy))[0];
    const dx = g.x - m.cx, dy = g.y - m.cy;
    m.res = {x: g.x, y: g.y, dx, dy, off: Math.hypot(dx, dy), on: Math.abs(dx) <= TILE / 2 && Math.abs(dy) <= TILE / 2, star: null};
    D.queue.push({at: A.G.t + 0.75, m});   // once the wall has risen
    wallSay();
  }
  function throwAt(m) {
    const y = A.H * 0.16;
    A.G.b.slots.fill(null);         // a star down each tile at once: no one-at-a-time here either
    if (!A.cast('b', 'spear', m.cx, y)) return;
    const s = newShot('b');
    A.launch('b', 0, 1);
    D.stars.push({s, m});
    if (m.res) m.res.star = '…';
  }
  function wallThrow() { for (const m of D.marks) throwAt(m); wallSay(); }
  function wallTick() {
    const G = A.G;
    const n = D.queue.length;
    D.queue = D.queue.filter(q => { if (G.t < q.at) return true; throwAt(q.m); return false; });
    if (D.queue.length < n) wallSay();   // star coming…
    D.stars = D.stars.filter(({s, m}) => {
      const ev = logOf(s.id, ['block', 'hit']);
      if (!ev.length && G.shots.includes(s)) return true;
      const r = ev.length ? (ev[0].type === 'block' ? 'blocked' : 'through') : 'missed';
      m.last = r; if (m.res) m.res.star = r;
      wallSay(); return false;
    });
  }
  function wallSay() {
    const part = m => {             // one line a tile: how far the swipe landed from its centre (board units; a tile is 50 across), and the star
      const r = m.res, st = r ? r.star : m.last;
      const s = st === 'blocked' ? 'blocked ✓' : st === 'through' ? 'through ✗' : st === '…' ? 'star coming…' : '';
      const n = m.n + (m.edge ? ' edge' : '');
      if (!r) return `${n}: ${s || 'no wall yet'}`;
      return `${n}: ${r1(r.off)} off ${r.dx >= 0 ? '→' : '←'}${r1(Math.abs(r.dx))} ${r.dy >= 0 ? '↓' : '↑'}${r1(Math.abs(r.dy))}, ${r.on ? 'on tile' : 'off tile'}${s ? ' · ' + s : ''}`;
    };
    say(D.marks.map(part).join('\n'));
  }

  // Crawler: yours walks away from you up the left lane, theirs walks at you down the right one, round and round.
  function lanes() { const L = A.H; return [{s: 'p', x: 110, y: L - 34}, {s: 'b', x: 290, y: 40}]; }
  function crawlSetup() {
    D.lanes = lanes();
    for (const l of D.lanes) spawn(l);
    say('Crawler. Yours walks away, theirs comes at you.\nBoth loop. Watch the legs and the outline.');
  }
  function spawn(l) { if (A.cast(l.s, 'crawler', l.x, l.y)) { l.c = A.G.crawlers[A.G.crawlers.length - 1]; A.send(l.s, 0, l.s === 'p' ? -1 : 1); l.wait = null; } }   // the X, then a flick straight on
  function crawlTick() {
    const G = A.G;
    for (const l of D.lanes) {
      if (l.c && G.crawlers.includes(l.c)) continue;
      if (l.wait == null) l.wait = G.t + 0.8; else if (G.t >= l.wait) spawn(l);
    }
  }

  // ---------- the drills' marks on the floor (board units: the camera lays them down with the floor) ----------
  function drawFloor(g) {
    if (!D) return;
    g.save(); g.lineCap = 'round'; g.lineJoin = 'round';
    g.textAlign = 'center'; g.textBaseline = 'middle';
    const you = '#f2640f', ink = '#1c2a31';
    if (D.kind === 'ric') {
      const P = D.path, S = P.S;
      g.strokeStyle = you; g.lineWidth = 2; g.setLineDash([4, 4]);
      g.beginPath(); g.arc(S.x, S.y, 15, 0, 6.2832); g.stroke(); g.setLineDash([]);
      const ax = S.x + P.u.x * 34, ay = S.y + P.u.y * 34, a = Math.atan2(P.u.y, P.u.x);   // which way it's thrown
      g.beginPath(); g.moveTo(S.x + P.u.x * 18, S.y + P.u.y * 18); g.lineTo(ax, ay); g.stroke();
      g.beginPath(); g.moveTo(ax, ay); g.lineTo(ax - Math.cos(a - 0.5) * 8, ay - Math.sin(a - 0.5) * 8); g.moveTo(ax, ay); g.lineTo(ax - Math.cos(a + 0.5) * 8, ay - Math.sin(a + 0.5) * 8); g.stroke();
      if (D.done && D.trail.length > 1) {   // afterwards: the path it took, its bounces and its blast
        g.strokeStyle = 'rgba(226,36,90,.55)'; g.lineWidth = 2; g.setLineDash([6, 6]);
        g.beginPath(); D.trail.forEach((p, i) => i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)); g.stroke(); g.setLineDash([]);
        D.hits.forEach((h, i) => {
          g.fillStyle = h.boom ? '#e2245a' : '#fff'; g.strokeStyle = '#e2245a'; g.lineWidth = 2;
          g.beginPath(); g.arc(h.x, h.y, 8, 0, 6.2832); g.fill(); g.stroke();
          g.fillStyle = h.boom ? '#fff' : '#e2245a'; g.font = "800 11px 'Drip', 'Knewave', 'Barlow Condensed', system-ui, sans-serif"; g.fillText(h.boom ? '✸' : String(i + 1), h.x, h.y + 0.5);
        });
      }
    } else if (D.kind === 'wall') {
      for (const m of D.marks) {
        g.fillStyle = 'rgba(242,100,15,.10)'; g.fillRect(m.x0, m.y0, TILE, TILE);
        g.strokeStyle = you; g.lineWidth = 2; g.setLineDash([5, 4]); g.strokeRect(m.x0 + 1, m.y0 + 1, TILE - 2, TILE - 2); g.setLineDash([]);
        g.strokeStyle = 'rgba(242,100,15,.6)'; g.lineWidth = 1.2;
        g.beginPath(); g.moveTo(m.cx - 7, m.cy); g.lineTo(m.cx + 7, m.cy); g.moveTo(m.cx, m.cy - 7); g.lineTo(m.cx, m.cy + 7); g.stroke();
        g.fillStyle = you; g.font = "800 13px 'Drip', 'Knewave', 'Barlow Condensed', system-ui, sans-serif";
        g.fillText(m.n + (m.edge ? ' · edge' : ''), m.cx + (m.edge ? 6 : 0), m.y0 + TILE + 9);   // under the tile: a wall stands up over its top half
        const r = m.res;
        if (r) {                    // where the swipe landed, against the tile's centre
          g.strokeStyle = ink; g.lineWidth = 1.4; g.beginPath(); g.moveTo(m.cx, m.cy); g.lineTo(r.x, r.y); g.stroke();
          g.fillStyle = r.on ? '#2a9d5c' : '#d92f45'; g.beginPath(); g.arc(r.x, r.y, 4, 0, 6.2832); g.fill();
        }
      }
      g.strokeStyle = 'rgba(79,125,179,.35)'; g.lineWidth = 1.5; g.setLineDash([3, 6]);   // each star's line, down its tile
      for (const m of D.marks) { g.beginPath(); g.moveTo(m.cx, A.H * 0.16); g.lineTo(m.cx, m.y0); g.stroke(); }
      g.setLineDash([]);
    } else if (D.kind === 'crawl') {
      for (const l of D.lanes) {
        const y0 = l.s === 'p' ? A.H - 34 : 40, y1 = l.s === 'p' ? 40 : A.H - 34, col = l.s === 'p' ? 'rgba(242,100,15,.45)' : 'rgba(122,76,240,.45)';
        g.strokeStyle = col; g.lineWidth = 1.5; g.setLineDash([2, 7]);
        for (const dx of [-16, 16]) { g.beginPath(); g.moveTo(l.x + dx, y0); g.lineTo(l.x + dx, y1); g.stroke(); }
        g.setLineDash([]);
        for (let y = 100; y < A.H - 60; y += 100) { g.beginPath(); g.moveTo(l.x - 20, y); g.lineTo(l.x - 12, y); g.moveTo(l.x + 12, y); g.lineTo(l.x + 20, y); g.stroke(); }   // ticks to judge its pace by
      }
    }
    g.restore();
  }

  return {init, open, get on() { return on; }, get drill() { return drill; }, get D() { return D; }, setup, act, marks, ricPath,
    pick(k) { if (DRILLS[k]) { drill = k; if (on) setup(); } }};
})());
