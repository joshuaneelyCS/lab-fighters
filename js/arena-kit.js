// The modular arena kit: what an arena is made of, as data. An arena is no longer one painted picture but a config that names
// its parts (floor, the playfield's edge, the walls round it and the lights on them, the room's walls, the floor outside, lighting, the robots' platforms, props, decals, banners, sounds), each
// one picked from the catalogue below or from the imported assets (js/arena-assets.js). A theme is only a preset config: any
// part can be swapped for one from another theme, and every part follows the same rules (units, palette, lighting), so they
// mix without clashing.
//
// Nothing here draws. The 3D arena (tools/arena3d/room.mjs, inside js/arena3d.js) builds the scene from a config this file has
// checked; the developer editor (arena-editor/) edits configs; the game keeps the player's home arena. So it runs in Node too
// (the tests, and later a server that stores each player's arena with their account).
//
// World units are the board's own: x across the playfield (0 to W = 400), y down it toward your end (0 at the far end, H at
// yours; H depends on the screen, between W / 0.75 and W / 0.4), z up. One unit is one centimetre (a 4 m wide playfield).
// Because H changes with the screen, anything placed in the room says which end it is measured from: from: 'far' (y = 0 at the
// far end, negative beyond it), 'near' (y = 0 at your end, positive beyond it) or 'mid' (y = 0 on the middle line).
//
// The cosmetic config is kept apart from the game itself: the board, its rules and every coordinate the game uses are the same
// in every arena, and the camera is locked (js/camera.js, 15° off straight down). The checks here keep it that way: nothing may
// stand on the playfield, nothing may hide part of it from the camera, lighting stays within a range where every card reads.
//
//   LFArenaKit.validate(cfg, {assets})   {ok, errors: [..], warnings: [..], config: the cleaned config}
//   LFArenaKit.resolve(cfg, {assets})    the config with its theme's defaults filled in: what room.mjs builds
//   LFArenaKit.at(p, H)                  a placement's board position [x, y, z] for a board H long
//   LFArenaKit.occludes(box, opts)       whether a box in the room hides any of the playfield from the battle camera
//   LFArenaKit.home() / setHome(cfg)     the player's own arena; library(), save(cfg), remove(id): the editor's saved arenas
//   LFArenaKit.forMatch({...})           which arena a battle is fought in: the host's
//   LFArenaKit.wire(cfg) / wireKey(w)    a home arena as it travels to the other phone (short), and a key for it
//   LFArenaKit.addFloors(list)           the painted floors (js/arena-floors.js): each one picture of the whole playfield
//   LFArenaKit.addGrounds(list)          the grounds round it that are pictures (the same file): each one seamless square, and one big picture laid round the arena on top (AROUND: its size)
//   LFArenaKit.layoutFit(H)              which part of such a picture a board H long shows
(function () {
  const G = typeof globalThis !== 'undefined' ? globalThis : window;
  const FORMAT = 'lf-arena', VERSION = 3,   // (2, 2026-12-18: the lights, the mood and the setting each on their own; 3, 2026-12-21: the Quantum Graffiti arena over its ocean: upgrade, below)
    ASSET_FORMAT = 'lf-arena-asset';
  const W = 400, H_MIN = W / 0.75, H_MAX = W / 0.4;

  // ---------------------------------------------------------------- the world: what every part is built against
  const WORLD = {
    W, H_MIN, H_MAX, unit: 'cm', up: '+z (board) = +Y (glTF, three.js)',
    curb: {side: 12, far: 12, near: 12, h: 5, hNear: 1.5},   // the playfield's edge: a steel lip round the board, low at your end (your robot's platform reaches over it)
    keepOut: 2,                // board units round the playfield nothing may stand in
    nearCap: 40,               // the tallest anything may stand within 60 units beyond your end (the camera looks almost straight down there)
    benchY: -175, benchZ: 34,  // the lab bench along the back wall (the far zone's props sit on it), and the back wall itself
    wallY: -205,
    // the battle camera (js/camera.js): what the checks here look through; a phone the size of the reference one (iPhone 17 Pro Max).
    // top/pad: the room index.html's fit leaves above the far end and below your end on it (under the foe's bar; above your cards),
    // so the board comes out as long as in a battle there (827 units); hud: the bars over the view at the top and bottom, in its pixels
    camera: {deg: 15, dist: 2, fill: 0.98, far: [-6, 68], phone: [440, 956], top: 30, pad: 79.6, hud: [38, 74]},
    // where the game's own things stand outside the playfield: the DJ booth and his speakers (index.html: DJ, dj3d)
    reserved: [{id: 'dj-booth', x: [250, 345], y: [-95, -20], from: 'far'}, {id: 'speakers', x: [20, 115], y: [-105, -55], from: 'far'}]
  };

  // ---------------------------------------------------------------- budgets: a phone browser draws all this every frame
  const BUDGET = {
    props: 14, decals: 18, banners: 6, animated: 8,
    tris: 90000, calls: 48,                         // the whole room (room.mjs counts them as it builds)
    asset: {tris: 12000, trisWarn: 6000, tex: 1024, texWarn: 512, bytes: 600000, bytesWarn: 300000, materials: 4, bones: 64}
  };
  // rendering quality (a device setting, never part of an arena): what the room may cost
  const QUALITY = {
    low: {shadows: false, glows: false, anim: false, tex: 512, maxProps: 6, pools: false, normals: false, tide: 24000},   // (tide: the most particles an ocean of paint may draw)
    medium: {shadows: true, glows: true, anim: true, tex: 1024, maxProps: 10, pools: true, normals: true, tide: 60000},
    high: {shadows: true, glows: true, anim: true, tex: 1024, maxProps: BUDGET.props, pools: true, normals: true, tide: 90000}
  };

  // ---------------------------------------------------------------- the catalogue
  // Every part is data: room.mjs knows how to build each kind (tex.gen: how its picture is drawn; a railing's style...), so a new
  // floor, railing colour or lighting mood is a new entry here, not new rendering code. Colours are sRGB hex. A part's theme
  // only says where it came from: any part goes with any other.
  // The floors are pictures (addFloors, below). These two are here as well so that there is always a floor to fall back on: the plain
  // patterns under them show only if js/arena-floors.js isn't there. A pattern repeats every `rep` board units, lined up with the
  // playfield's middle line (seams fall on it).
  // gloss: how strongly the lights shine in it (0 matt, 1 polished; LIGHTS, below).
  const FLOORS = {
    'lab-tile': {name: 'Lab Tile', theme: 'lab', rough: 0.66, metal: 0.04, gloss: 0.3,
      tex: {gen: 'tiles', rep: 100, base: '#c5c2cd', tint: '#bcb8c5', joint: '#d3cfd9', seam: '#76717f', bolt: '#847f8d', grain: 0.05}},
    'concrete-pad': {name: 'Concrete', theme: 'rooftop', rough: 0.8, metal: 0.02, gloss: 0.9,
      tex: {gen: 'concrete', rep: 100, base: '#d3d0c9', tint: '#c9c6bf', joint: '#aeaba4', seam: '#98958e', grain: 0.07}},
    // set: the parts that go on with it in My Lab (js/core/mylab.js): this floor is a whole arena, and each part can be changed after
    'quantum-graffiti': {name: 'Quantum Graffiti', theme: 'graffiti', rough: 0.8, metal: 0.02, gloss: 0.4, set: {setting: 'quantum-tide', markings: 'spray-tape', railing: 'pipe-rail', lights: 'spray'},
      tex: {gen: 'concrete', rep: 100, base: '#362f3f', tint: '#322b3b', joint: '#2a2432', seam: '#251f2c', grain: 0.07}}
  };
  // A painted floor is one picture of the whole playfield (its far end at the top), not a pattern that repeats: the entry has a
  // layout, {id, src (the script that holds the picture, fetched when the floor is put on) or img (the picture itself)}. Its tex is
  // only what shows if the picture can't be had. The picture is the whole design, so the kit's own decals stay off it; the lines (MARKINGS)
  // are drawn over it. They are added from js/arena-floors.js (tools/arena-kit/pack.mjs); one
  // with the id of a floor above takes its place.
  const LAYOUT = {ratio: 2, w: 1024, h: 2048, stretch: 0.08};   // how long it is for its width, in pixels; how far it may be stretched to fit a board
  // How a picture `ratio` long for its width covers a space `want` long for its width: stretched a little (up to LAYOUT.stretch,
  // too little to see), and what that leaves over is cut off evenly at both ends or both sides. {u, v: the part of it that shows
  // (0-1 from the left, from the top), stretch}
  function cover(want, ratio) {
    const r = want / ratio, s = Math.max(1 - LAYOUT.stretch, Math.min(1 + LAYOUT.stretch, r)), k = r / s, c = f => [(1 - f) / 2, (1 + f) / 2];
    return {u: c(Math.min(1, 1 / k)), v: c(Math.min(1, k)), stretch: s};
  }
  const layoutFit = H => cover(H / W, LAYOUT.ratio);
  const HERE = (() => { try { return G.document.currentScript.src.replace(/[^/]*$/, ''); } catch (e) { return 'js/'; } })();   // where this file is: the pictures' scripts are beside it
  // list: [{id, name, desc, rarity, col (its average colour), thumb (a small picture), v (a key for its contents), rough, metal, gloss, img}]
  function addFloors(list) {
    for (const m of Array.isArray(list) ? list : []) {
      if (!m || slug(m.id) !== m.id || !m.id) { if (G.console) G.console.warn('[arena] floor left out (its id is missing or not plain):', m && m.id); continue; }
      const col = isHex(m.col) ? m.col : '#c5c2cd', was = FLOORS[m.id];
      FLOORS[m.id] = {name: m.name || m.id, theme: was ? was.theme : null, rough: num(m.rough, 0.62), metal: num(m.metal, 0.02), desc: m.desc || 'A painted floor.', rarity: m.rarity || 'rare', gloss: Math.max(0, Math.min(1, num(m.gloss, 0.3))), thumb: m.thumb || null, set: was && was.set || null,
        tex: {gen: 'concrete', rep: 100, base: col, tint: col, joint: col, seam: col, grain: 0.03},
        layout: m.img ? {id: m.id, img: m.img} : {id: m.id, src: HERE + 'arena-floors/' + m.id + '.js?v=' + (m.v || 1)}};
    }
    if (G.LFCosmetics && G.LFCosmetics.stale) G.LFCosmetics.stale();   // (the inventory reads the catalogue again)
  }
  // the grounds round the arena that are pictures (arena-assets/grounds/<a deck's id>.webp): one seamless square, GROUND board units wide,
  // laid over and over. Its deck's pattern shows only if the picture can't be had. And on top of any of them, one big picture laid
  // round the arena once (arena-assets/grounds/<deck>-around.webp), for designs; where it is see-through the ground shows.
  // list: [{id, v (a key for the square's contents; none: it has none), around (the same for the big picture)}]
  const GROUND = 400;
  // the big picture: 1:2, as a painted floor is. How far it goes past the arena (board units) at the sides, the far end and yours; the arena
  // stands on the middle of it, board: how long it is drawn there (a longer or shorter board only stretches what is beside it)
  const AROUND = {side: 70, far: 165, near: 115, board: 800, w: 1024, h: 2048};
  function addGrounds(list) {
    const src = (id, v) => ({id: 'ground-' + id, src: HERE + 'arena-floors/ground-' + id + '.js?v=' + v});
    for (const m of Array.isArray(list) ? list : []) if (m && DECKS[m.id]) {
      if (m.v) DECKS[m.id].pic = Object.assign(src(m.id, m.v), {rep: GROUND});
      if (m.around) DECKS[m.id].around = src(m.id + '-around', m.around);
    }
  }
  // the floor outside the playfield (the deck the railings, the bench and the props stand on)
  const DECKS = {
    'lab-deck': {name: 'Lab Deck', theme: 'lab', rough: 0.7, metal: 0.02, tex: {gen: 'panels', rep: 160, base: '#a6afbc', tint: '#9ea7b5', joint: '#8a93a1', seam: '#77808d', grain: 0.04}},
    'dark-deck': {name: 'Dark Deck', theme: 'night-shift', rough: 0.55, metal: 0.3, tex: {gen: 'panels', rep: 160, base: '#443a63', tint: '#3b3257', joint: '#292240', seam: '#1f1932', grain: 0.05}},
    'toxic-deck': {name: 'Toxic Deck', theme: 'toxic', rough: 0.6, metal: 0.2, tex: {gen: 'panels', rep: 160, base: '#34402f', tint: '#2e3a2a', joint: '#20291d', seam: '#171e15', grain: 0.05}},
    'roof-concrete': {name: 'Rooftop', theme: 'rooftop', rough: 0.88, metal: 0.02, tex: {gen: 'concrete', rep: 160, base: '#a9a69f', tint: '#9e9b94', joint: '#85827b', seam: '#76736d', grain: 0.08}},
    'yard-concrete': {name: 'Yard Concrete', theme: 'graffiti', bare: true,   // (bare: the lab's props don't stand here)
      rough: 0.86, metal: 0.02, tex: {gen: 'concrete', rep: 200, base: '#5d5e6a', tint: '#555661', joint: '#3c3d47', seam: '#2c2d35', grain: 0.08}},
    // no ground at all: a black void with an ocean of spray paint in it, Quantum Tide, and the arena floating over it (room.mjs: buildVoid; the
    // ocean: tools/arena3d/quantum-graffiti-void.mjs, QuantumGraffitiVoid). tide: what it sets of its PARAMS, for any deck that has one (left out: as
    // it comes)
    'quantum-void': {name: 'Quantum Void', theme: 'graffiti', bare: true, rough: 0.8, metal: 0.02, tex: {gen: 'panels', rep: 160, base: '#000000', tint: '#000000', joint: '#000000', seam: '#000000', grain: 0},
      tide: {}},
    'cave-rock': {name: 'Cave Floor', theme: 'cave', rough: 0.92, metal: 0.02, tex: {gen: 'rock', rep: 160, base: '#5b4f46', tint: '#6f6155', joint: '#231c18', seam: '#231c18', grain: 0.08}},
    'parquet': {name: 'Parquet', theme: 'mansion', rough: 0.42, metal: 0.02, env: 0.5, tex: {gen: 'parquet', rep: 120, base: '#80522d', tint: '#9c6638', joint: '#3f2513', seam: '#3f2513', grain: 0.04}},
    // glow: its picture's bright parts shine by themselves (col, k: how strongly; they breathe slowly)
    'lava-crust': {name: 'Lava', theme: 'lava', rough: 0.86, metal: 0.04, tex: {gen: 'lava', rep: 160, base: '#2a1f1d', tint: '#382824', joint: '#ff6a1a', seam: '#ffc04d', grain: 0.06}, glow: {col: '#ff7424', k: 2.4}}
  };
  // the playfield's edge: a steel lip all round it (WORLD.curb: its size). lamps: the lights let into its top
  const CURBS = {
    'steel-curb': {name: 'Steel Curb', theme: 'lab', col: '#7a8592', rough: 0.38, metal: 0.75, top: '#5f6975'},
    'black-steel': {name: 'Black Steel', theme: 'night-shift', col: '#2c323b', rough: 0.32, metal: 0.8, top: '#1f242b'},
    'hazard-curb': {name: 'Hazard Curb', theme: 'toxic', col: '#d9a82a', rough: 0.45, metal: 0.3, top: '#2c323b'},
    'brass-curb': {name: 'Brass Curb', theme: 'mansion', col: '#b08a3e', rough: 0.3, metal: 0.85, top: '#5a3a22'},
    'stone-curb': {name: 'Stone Curb', theme: 'cave', col: '#6c6157', rough: 0.85, metal: 0.02, top: '#4d443c'}
  };
  // the walls round the playfield, on the curb: glass panels between posts, or metal bars. The lights on them are a part of their own
  // (LIGHTS, below), so any wall goes with any lights
  // pipes: a spray-painted pipe along each side, held by steel clamps with a light in each, between corner posts; a low steel beam across each end
  // (r: how thick the pipe is, from its middle; sprays: the paint on it)
  const SPRAY = ['#16cbe0', '#f52bb6', '#b4f011', '#7d2fd6'];   // the Quantum Graffiti arena's paint (cyan, pink, lime, violet), after the owner's first picture of its floor (plain dark violet since 2026-12-21)
  const RAILINGS = {
    'glass-rail': {name: 'Glass', theme: 'lab', style: 'glass', h: 30, post: '#3a424d', glass: '#58cdb6', glassA: 0.2, spacing: 110},
    'bar-rail': {name: 'Bars', theme: 'lab', style: 'bars', h: 26, post: '#343b46', glass: '#000000', glassA: 0, spacing: 110},
    'pipe-rail': {name: 'Spray Pipes', theme: 'graffiti', style: 'pipes', h: 26, r: 5.4, post: '#5f6370', glass: '#000000', glassA: 0, spacing: 140, sprays: SPRAY}
  };
  // walls there used to be (until 2026-12-15), and the one a lab saved with them has now
  const RAILWAS = {'neon-glass': 'glass-rail', 'ember-glass': 'glass-rail', 'brass-bars': 'bar-rail', none: 'glass-rail'};
  // the lights: the tubes along the foot of the walls (the same on every wall), the lamps on their corners and the ones that hang over the arena,
  // and all of it seen again in the floor (room.mjs: floorLit): how much of it depends on how glossy the floor is. None of it is in a floor's
  // picture. They only say what colour the lights are: how bright the room is round them is the mood's (LIGHTING), day or night.
  //   tubes    their colours, in turn along each wall; fill: how much of the space between two posts a tube takes
  //   corner   the corner lamps' colour; glow, pools: how bright the lamps glow and how strongly they light the floor round them
  //            (a mood's own are used where they are stronger)
  //   wash     the colour all of it together leaves over the whole floor at night, and how strong (null: none)
  //   over     the lamps overhead, by where a battle sees each one shine in the floor: at [x across, y down the board: shares of it],
  //            len: how far down the board its shine runs, w: how wide (board units), halo: how far it spreads (board units),
  //            k: how bright, soft: how much of it is spread, lit: how much it lights the floor itself as well
  //   day      how much of the lamps overhead shows by day (a share; 1 if left out)
  const BLUE = '#1f8bff', PINK = '#d42bff', ROSE = '#ea2be0', SKY = '#2498ff', AMBER = '#ffac1f', GOLD = '#ffcb2e';
  const LIGHTS = {
    yellow: {name: 'Yellow', theme: 'lab', tubes: [GOLD], fill: 0.8, corner: GOLD, glow: 0.95, pools: 0.36, wash: ['#e2b878', 0.2],
      over: [[0.25, 0.04], [0.75, 0.04], [0.25, 0.56], [0.75, 0.56]].map(at => ({at, len: 0.18, w: 14, halo: 52, col: '#ffd977', k: 0.42, soft: 0.35, lit: 0.35}))},
    disco: {name: 'Blue & Pink', theme: null, tubes: [BLUE, PINK], fill: 0.8, corner: AMBER, glow: 1.2, pools: 0.55, wash: ['#ac92dc', 0.8], day: 0.4,
      over: [{at: [0.335, 0.035], len: 0.15, w: 14, halo: 44, col: SKY, k: 0.85, soft: 0.35, lit: 1}, {at: [0.795, 0.035], len: 0.16, w: 14, halo: 64, col: ROSE, k: 1.05, soft: 0.5, lit: 1.3},
        {at: [0.13, 0.05], len: 0.22, w: 34, halo: 60, col: ROSE, k: 0.2, soft: 0.8, lit: 1.2}, {at: [0.14, 0.59], len: 0.15, w: 20, halo: 58, col: ROSE, k: 0.36, soft: 0.6, lit: 1.3},
        {at: [0.82, 0.57], len: 0.14, w: 11, halo: 50, col: SKY, k: 0.45, soft: 0.45, lit: 1.1}, {at: [0.1, 0.92], len: 0.08, w: 20, halo: 48, col: ROSE, k: 0.32, soft: 0.6, lit: 1.2},
        {at: [0.93, 0.84], len: 0.1, w: 26, halo: 56, col: PINK, k: 0.2, soft: 0.7, lit: 1.1}, {at: [0.22, 0.95], len: 0.04, w: 24, halo: 46, col: BLUE, k: 0.12, soft: 0.7, lit: 0.9},
        {at: [0.42, 0.28], len: 0.12, w: 40, halo: 90, col: BLUE, k: 0.05, soft: 1, lit: 0.6}, {at: [0.72, 0.74], len: 0.1, w: 40, halo: 90, col: BLUE, k: 0.05, soft: 1, lit: 0.6}]},
    spray: {name: 'Spray Neon', theme: 'graffiti', tubes: ['#19dcf5', '#ff2fc4'], fill: 0.8, corner: '#ff2fc4', glow: 1.15, pools: 0.5, wash: ['#9fb0c8', 0.5], over: []}
  };
  // the room round it all: the back wall beyond the far end (with the lab bench in front of it) and the walls at the sides.
  // gen: how its picture is drawn ('wall' panels by default, 'rock', 'wainscot', 'concrete'), tint: its second colour; trim: the
  // strips along it (null: none; glow: lit; trimTop: false, the one at its foot only); lit: the cracks between its stones shine
  const WALLS = {
    'lab-panels': {name: 'Lab Panels', theme: 'lab', col: '#e4e8ec', seam: '#c3cad2', trim: '#8d98a4', bench: '#f2f4f6', benchTop: '#59636e', h: 150},
    'dark-panels': {name: 'Dark Panels', theme: 'night-shift', col: '#332a4d', seam: '#201933', trim: '#d42bff', glow: true, bench: '#3d3358', benchTop: '#1d172d', h: 150},
    'toxic-panels': {name: 'Toxic Panels', theme: 'toxic', col: '#26342b', seam: '#18221b', trim: '#7dff3a', glow: true, bench: '#2f3d33', benchTop: '#172019', h: 150},
    'parapet': {name: 'Rooftop Ledge', theme: 'rooftop', gen: 'concrete', col: '#c4c1b9', tint: '#b8b5ad', seam: '#8f8c85', trim: null, bench: '#a8a59d', benchTop: '#77746d', h: 36},
    'cave-wall': {name: 'Cave Wall', theme: 'cave', gen: 'rock', col: '#4b4038', tint: '#5c4f45', seam: '#1d1714', trim: '#5ff0ff', glow: true, trimTop: false, bench: '#4a3f37', benchTop: '#2e2621', h: 175},
    'mansion-wall': {name: 'Mansion Wall', theme: 'mansion', gen: 'wainscot', col: '#6e2433', tint: '#5b3a22', seam: '#3a2414', trim: '#d4ac5c', bench: '#5b3a22', benchTop: '#2c1b0f', h: 165},
    'basalt-wall': {name: 'Basalt Cliffs', theme: 'lava', gen: 'rock', col: '#221a19', tint: '#2e2321', seam: '#ff5a14', lit: true, trim: '#ff7424', glow: true, trimTop: false, bench: '#2a201e', benchTop: '#151010', h: 175},
    'none': {name: 'Open Room', theme: null, col: null, h: 0}
  };
  // the mood: day or night, and nothing else says how bright the room is. key: the one light that casts shadows (pos: [x across, a share of the
  // board's length down, z up], like the painted arenas' lamp), hemi: the sky and ground fill, env: how much the room's reflections show,
  // exposure: the camera's, sun: the sunny patches a window lets onto the floor, in a setting that has one (mask: how they are drawn; k: how
  // much brighter they are), void: the colour past the end of the room (the setting's own sky is used: SETTINGS), glow: how bright the lamps'
  // glow is, pools: the light they throw on the floor (LIGHTS may have more), room: how much of the light reaches past the walls (1: all of it;
  // at night the arena stands in its own lights, the room round it in the dark), floor: how much of it the playfield's floor shows (at night the
  // floor is darker than what stands on it, so the lights shine in it and the cards still read), dark: night (the lights' wash over the floor shows)
  const LIGHTING = {
    'lab-day': {name: 'Day', theme: 'lab', key: {col: '#fff6ea', k: 2.3, pos: [-200, 0.38, 650]}, hemi: {sky: '#f2f7ff', ground: '#8a8078', k: 0.72},
      env: 0.85, exposure: 1.1, sun: {mask: 'window-left', k: 0.7}, void: '#cfd6de', glow: 0.4, pools: 0.12, room: 1, dark: false},
    'night-shift': {name: 'Night', theme: 'night-shift', key: {col: '#dcdeff', k: 1.4, pos: [300, 0.22, 760]}, hemi: {sky: '#adaaf2', ground: '#3a3150', k: 0.46},
      env: 0.42, exposure: 1.05, sun: null, void: '#0a0a16', glow: 1.25, pools: 0.6, room: 0.25, floor: 0.58, dark: true}
  };
  // moods there used to be (until 2026-12-18, when each setting had a light of its own), and which of the two a lab saved with them has now
  const MOODWAS = {daylight: 'lab-day', chandelier: 'lab-day', crystal: 'night-shift', ember: 'night-shift', 'toxic-alert': 'night-shift'};
  // what lies on the playfield's floor as part of its picture: the stripes at each end, the middle line, and round
  // drain covers where drains says, [across, down] (none today: the owner had them taken out, 2026-12-16). Every floor has lines ("there should
  // be lines for play", the owner, 2026-12-18). light: the middle line is a line of light let into the floor, its colours along it from the left (b, p: cols)
  const MARKINGS = {
    'lab-hazard': {name: 'Hazard Stripes', theme: 'lab', ends: 'hazard', endCol: '#f5a623', center: 'dashed', centerCol: '#fff3e0', drains: []},
    'clean': {name: 'Clean Floor', theme: null, ends: 'line', endCol: '#7a8592', center: 'line', centerCol: '#ffffff', drains: []},
    'neon-lines': {name: 'Neon Lines', theme: 'night-shift', ends: 'hazard', endCol: '#36e0ff', center: 'dashed', centerCol: '#9ef5ff', drains: []},
    'disco-lines': {name: 'Disco Lines', theme: 'night-shift', ends: 'hazard', endCol: PINK, center: 'light', centerCol: PINK, light: 'ppbpbpppbpppbpp', cols: {b: BLUE, p: PINK}, drains: []},
    // painted with a brush, each piece a picture of its own (room.mjs: sprayTape, sprayLine). sprays: the stripes' colours, in turn
    'spray-tape': {name: 'Spray Tape', theme: 'graffiti', ends: 'spray', endCol: SPRAY[1], sprays: SPRAY, center: 'spray', centerCol: SPRAY[2], dots: SPRAY[3], drains: []},
    'toxic-lines': {name: 'Toxic Lines', theme: 'toxic', ends: 'hazard', endCol: '#7dff3a', center: 'dashed', centerCol: '#dcffc8', drains: []}
  };
  // decals: flat pictures on the floor (the playfield's or the deck's) or a wall. art: how room.mjs draws it (or an imported
  // picture: kind 'decal' in js/arena-assets.js)
  const DECALS = {
    'splat-green': {name: 'Acid Splat', art: 'splat', col: '#7ddc1f'},
    'splat-cyan': {name: 'Coolant Splat', art: 'splat', col: '#36d6ff'},
    'crown-purple': {name: 'Crown Tag', art: 'crown', col: '#8a4dff'},
    'slashes-purple': {name: 'Slash Tag', art: 'slashes', col: '#8a4dff'},
    'arrow-orange': {name: 'Arrow Tag', art: 'arrow', col: '#ff7a1a'},
    'hazard-sign': {name: 'Hazard Sign', art: 'hazard', col: '#f5c518'},
    'radiation': {name: 'Radiation Mark', art: 'trefoil', col: '#f5c518'}
  };
  // banners and signs: a picture on a board or a hanging cloth (art drawn by room.mjs, or an imported picture)
  const BANNERS = {
    'bad-chem-logo': {name: 'Bad Chemistry', art: 'logo', col: '#8a4dff', bg: '#141a24', w: 120, h: 30},
    'lab-safety': {name: 'Safety First', art: 'text', text: 'SAFETY FIRST', col: '#141a24', bg: '#f5c518', w: 100, h: 22},
    'no-acid': {name: 'No Acid Beyond', art: 'text', text: 'NO ACID BEYOND THIS LINE', col: '#ffffff', bg: '#c0392b', w: 140, h: 16},
    'neon-lab': {name: 'Neon LAB', art: 'neon', text: 'LAB 1', col: '#36e0ff', bg: '#0b1020', w: 80, h: 30},
    'neon-toxic': {name: 'Neon TOXIC', art: 'neon', text: 'TOXIC', col: '#7dff3a', bg: '#0b140b', w: 84, h: 30},
    'lab-rat': {name: 'Lab Rat', art: 'text', text: 'LAB RAT', col: '#ffffff', bg: '#7a45e6', w: 90, h: 24},
    'high-voltage': {name: 'High Voltage', art: 'text', text: 'HIGH VOLTAGE', col: '#141a24', bg: '#ffd21f', w: 110, h: 20}
  };
  const AMBIENCE = {'lab-hum': {name: 'Lab Hum'}, 'night-vent': {name: 'Night Vents'}, 'none': {name: 'Silence'}};
  // each player's platform (the dais their robot stands on, in the middle of their end): only its finish is the arena's. Where it
  // stands, how big it is (what stands on it takes double damage) and its glowing rings in that player's colour are the game's own,
  // the same in every arena. skirt: its side, deck: its top (each sRGB, with its metalness and roughness)
  const PLATFORMS = {
    'lab-steel': {name: 'Lab Steel', theme: 'lab', skirt: '#454d57', deck: '#808a94', metal: 0.6, rough: 0.34},
    'night-chrome': {name: 'Night Chrome', theme: 'night-shift', skirt: '#1d222b', deck: '#4a5566', metal: 0.85, rough: 0.2},
    'toxic-dais': {name: 'Toxic Dais', theme: 'toxic', skirt: '#24362a', deck: '#6f8f78', metal: 0.5, rough: 0.3},
    'hazard-dais': {name: 'Hazard Dais', theme: null, skirt: '#e0a91f', deck: '#3b414a', metal: 0.3, rough: 0.45},
    'brass-dais': {name: 'Brass Dais', theme: 'mansion', skirt: '#8a6524', deck: '#d4ac5c', metal: 0.9, rough: 0.26},
    'concrete-dais': {name: 'Concrete Dais', theme: 'rooftop', skirt: '#8f8c85', deck: '#c9c6be', metal: 0.05, rough: 0.8},
    'stone-dais': {name: 'Stone Dais', theme: 'cave', skirt: '#4e433b', deck: '#8a7a6a', metal: 0.05, rough: 0.85},
    'basalt-dais': {name: 'Basalt Dais', theme: 'lava', skirt: '#1e1715', deck: '#3a2b27', metal: 0.25, rough: 0.55}
  };
  // what stands at the top of the screen: the DJ's booth and the speakers, in a finish (body, plate: its top and panels, trim: its
  // steel parts)
  const BOOTHS = {
    black: {name: 'Black', body: '#191c24', plate: '#33384a', trim: '#bdc4cf', metal: 0.35, rough: 0.42},
    chrome: {name: 'Chrome', body: '#aeb7c2', plate: '#7a8492', trim: '#eef2f6', metal: 0.92, rough: 0.16},
    gold: {name: 'Gold', body: '#8a6524', plate: '#d4ac5c', trim: '#f3dc9c', metal: 0.9, rough: 0.24},
    hazard: {name: 'Hazard', body: '#e0a91f', plate: '#2c323b', trim: '#bdc4cf', metal: 0.3, rough: 0.45},
    walnut: {name: 'Walnut', body: '#4a2c1a', plate: '#7a4b2c', trim: '#d4ac5c', metal: 0.05, rough: 0.5},
    obsidian: {name: 'Obsidian', body: '#0e0b0d', plate: '#2a1d1d', trim: '#ff7a24', metal: 0.6, rough: 0.2}
  };
  // settings: where the arena is, and only that: the room round it (the outer floor, the walls) and the platforms, put on together. How bright it
  // is there is the mood's. sky: the colour past the end of the room, by day and at night; window: the room has one, which lets sunny patches
  // onto the floor by day; room: how much of the light reaches past the walls there (a share of the mood's)
  const SETTINGS = {
    underground: {name: 'Underground Lab', deck: 'lab-deck', walls: 'lab-panels', platform: 'lab-steel', sky: ['#cfd6de', '#0b0f1a'], window: true},
    'night-lab': {name: 'Disco', deck: 'dark-deck', walls: 'dark-panels', platform: 'night-chrome', sky: ['#2c2246', '#0a0714']},
    'toxic-lab': {name: 'Toxic Lab', deck: 'toxic-deck', walls: 'toxic-panels', platform: 'toxic-dais', sky: ['#33452f', '#0a120a']},
    yard: {name: 'Paint Yard', deck: 'yard-concrete', walls: 'dark-panels', platform: 'night-chrome', sky: ['#cfd6de', '#0b0f1a'], room: 0.62},   // (the Quantum Graffiti arena's until 2026-12-21: plain concrete, nothing on it)
    'quantum-tide': {name: 'Quantum Tide', deck: 'quantum-void', walls: 'none', platform: 'night-chrome', sky: ['#030206', '#000000'], room: 0.62, thumb: 'media/arena/quantum-tide.webp?v=1'},   // (the Quantum Graffiti arena's: it floats over an ocean of spray paint)
    rooftop: {name: 'Rooftop', deck: 'roof-concrete', walls: 'parapet', platform: 'concrete-dais', sky: ['#8fcfff', '#0b1330']},
    cave: {name: 'Crystal Cave', deck: 'cave-rock', walls: 'cave-wall', platform: 'stone-dais', sky: ['#1b2530', '#070b12']},
    mansion: {name: 'Mansion', deck: 'parquet', walls: 'mansion-wall', platform: 'brass-dais', sky: ['#3a281c', '#120b07']},
    lava: {name: 'Lava Lake', deck: 'lava-crust', walls: 'basalt-wall', platform: 'basalt-dais', sky: ['#3a1208', '#140402']}
  };
  // the setting a config is in, by its outer floor (each setting has its own)
  const settingOf = c => Object.keys(SETTINGS).find(id => SETTINGS[id].deck === c.deck) || null;

  // attachment points: named spots a prop or banner snaps to (the editor shows them). surface: what it stands on; face: the way
  // it faces (degrees, clockwise seen from above; 0 faces your end, toward the camera; -90 faces right, across the playfield from its left side)
  const SLOTS = {
    'bench-l': {at: [45, WORLD.benchY, WORLD.benchZ], from: 'far', surface: 'bench', face: 0},
    'bench-c': {at: [200, WORLD.benchY, WORLD.benchZ], from: 'far', surface: 'bench', face: 0},
    'bench-r': {at: [355, WORLD.benchY, WORLD.benchZ], from: 'far', surface: 'bench', face: 0},
    'deck-fc': {at: [180, -62, 0], from: 'far', surface: 'deck', face: 0},
    'corner-fl': {at: [-26, -26, 0], from: 'far', surface: 'deck', face: -45},
    'corner-fr': {at: [426, -26, 0], from: 'far', surface: 'deck', face: 45},
    'side-l1': {at: [-28, 70, 0], from: 'far', surface: 'deck', face: -90},
    'side-l2': {at: [-28, 220, 0], from: 'far', surface: 'deck', face: -90},
    'side-r1': {at: [428, 70, 0], from: 'far', surface: 'deck', face: 90},
    'side-r2': {at: [428, 220, 0], from: 'far', surface: 'deck', face: 90},
    'corner-nl': {at: [-26, 30, 0], from: 'near', surface: 'deck', face: -135},
    'corner-nr': {at: [426, 30, 0], from: 'near', surface: 'deck', face: 135},
    // banners: on the back wall over the bench, and on the glass of the far railing (just over the far end: the most seen spot)
    'wall-l': {at: [70, WORLD.wallY + 1, 92], from: 'far', surface: 'wall', face: 0, banner: true},
    'wall-c': {at: [200, WORLD.wallY + 1, 92], from: 'far', surface: 'wall', face: 0, banner: true},
    'wall-r': {at: [330, WORLD.wallY + 1, 92], from: 'far', surface: 'wall', face: 0, banner: true},
    'rail-fl': {at: [100, -WORLD.curb.far + 1.5, 21], from: 'far', surface: 'rail', face: 0, banner: true},
    'rail-fc': {at: [200, -WORLD.curb.far + 1.5, 21], from: 'far', surface: 'rail', face: 0, banner: true},
    'rail-fr': {at: [300, -WORLD.curb.far + 1.5, 21], from: 'far', surface: 'rail', face: 0, banner: true}
  };

  // themes: preset configs. Leaving a part out of a config takes its theme's.
  const THEMES = {
    lab: {name: 'Classic Lab', floor: 'lab-tile', markings: 'lab-hazard', deck: 'lab-deck', curb: 'black-steel', railing: {style: 'glass-rail'}, lights: 'yellow',
      walls: 'lab-panels', lighting: {preset: 'lab-day'}, platform: 'lab-steel', top: {dj: 'black', speakers: 'black'}, audio: {music: null, ambience: 'lab-hum'},
      props: [{asset: 'bottle-rack', slot: 'bench-l'}, {asset: 'lab-console', slot: 'bench-c'}, {asset: 'chem-drum', slot: 'corner-fl'}, {asset: 'gas-cylinders', slot: 'side-r1'}, {asset: 'meshy-lab-kit', slot: 'bench-r'}],
      decals: [{decal: 'splat-green', on: 'floor', at: [26, 40], from: 'far', size: 70, rot: 20}, {decal: 'crown-purple', on: 'floor', at: [372, 46], from: 'far', size: 64, rot: -8},
        {decal: 'slashes-purple', on: 'floor', at: [34, -58], from: 'near', size: 66, rot: 0}, {decal: 'splat-green', on: 'floor', at: [372, -52], from: 'near', size: 76, rot: 140}],
      banners: [{banner: 'bad-chem-logo', slot: 'wall-c'}]},
    'night-shift': {name: 'Disco', floor: 'concrete-pad', markings: 'disco-lines', deck: 'dark-deck', curb: 'black-steel', railing: {style: 'bar-rail'}, lights: 'disco',
      walls: 'dark-panels', lighting: {preset: 'night-shift'}, platform: 'night-chrome', top: {dj: 'black', speakers: 'black'}, audio: {music: null, ambience: 'night-vent'},
      props: [{asset: 'lab-console', slot: 'bench-c'}, {asset: 'meshy-lab-kit', slot: 'bench-l'}, {asset: 'chem-drum', slot: 'corner-fr'}, {asset: 'beacon-pole', slot: 'corner-fl'},
        {asset: 'gas-cylinders', slot: 'side-l1'}, {asset: 'beacon-pole', slot: 'side-r2'}],
      decals: [{decal: 'arrow-orange', on: 'floor', at: [40, 60], from: 'far', size: 56, rot: 180}, {decal: 'splat-cyan', on: 'floor', at: [360, -60], from: 'near', size: 70, rot: 40}],
      banners: [{banner: 'neon-lab', slot: 'wall-c'}, {banner: 'no-acid', slot: 'rail-fc'}]},
    toxic: {name: 'Toxic Lab', floor: 'concrete-pad', markings: 'toxic-lines', deck: 'toxic-deck', curb: 'hazard-curb', railing: {style: 'glass-rail'}, lights: 'yellow',
      walls: 'toxic-panels', lighting: {preset: 'night-shift'}, platform: 'toxic-dais', top: {dj: 'black', speakers: 'black'}, audio: {music: null, ambience: 'night-vent'},
      props: [{asset: 'chem-drum', slot: 'corner-fl'}, {asset: 'chem-drum', slot: 'corner-fr'}, {asset: 'bottle-rack', slot: 'bench-c'}, {asset: 'gas-cylinders', slot: 'side-l1'}, {asset: 'beacon-pole', slot: 'side-r2'}],
      decals: [{decal: 'radiation', on: 'floor', at: [42, 52], from: 'far', size: 58, rot: 0}, {decal: 'splat-green', on: 'floor', at: [360, -58], from: 'near', size: 72, rot: 60}],
      banners: [{banner: 'neon-toxic', slot: 'wall-c'}, {banner: 'high-voltage', slot: 'rail-fc'}]},
    // the Bad Pass's arena, won with the Quantum Graffiti suit (js/core/cosmetics.js: WITH). It floats over Quantum Tide, an ocean of spray paint in a black void (the owner, 2026-12-21)
    graffiti: {name: 'Quantum Graffiti', floor: 'quantum-graffiti', markings: 'spray-tape', deck: 'quantum-void', curb: 'black-steel', railing: {style: 'pipe-rail'}, lights: 'spray',
      walls: 'none', lighting: {preset: 'lab-day'}, platform: 'night-chrome', top: {dj: 'black', speakers: 'black'}, audio: {music: null, ambience: 'night-vent'}, props: [], decals: [], banners: []}
  };

  const CATALOG = {floors: FLOORS, decks: DECKS, curbs: CURBS, railings: RAILINGS, lights: LIGHTS, walls: WALLS, lighting: LIGHTING, markings: MARKINGS, decals: DECALS, banners: BANNERS, ambience: AMBIENCE,
    platforms: PLATFORMS, booths: BOOTHS, settings: SETTINGS, slots: SLOTS, themes: THEMES};

  // ---------------------------------------------------------------- helpers
  const num = (v, d) => (typeof v === 'number' && isFinite(v) ? v : d);
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const isHex = s => typeof s === 'string' && /^#[0-9a-f]{6}$/i.test(s);
  const slug = s => String(s || '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 48);
  const clone = o => JSON.parse(JSON.stringify(o));
  const FROMS = ['far', 'near', 'mid'];
  function at(p, H) {                // a placement's board position for a board H long: [x, y, z]
    const a = p.at || [0, 0, 0], f = p.from || 'far', y = num(a[1], 0);
    return [num(a[0], 0), f === 'near' ? H + y : f === 'mid' ? H / 2 + y : y, num(a[2], 0)];
  }
  function fromBoard(x, y, z, H, from) {   // the other way: a board position as a placement measured from that end
    return [x, from === 'near' ? y - H : from === 'mid' ? y - H / 2 : y, z];
  }
  const assetsOf = o => (o && o.assets) || (G.LFArenaAssets && G.LFArenaAssets.assets) || null;
  // a prop's size at scale 1 (board units: [across, up, front to back]), from its metadata (the import tool measures it)
  const sizeOf = meta => (meta && meta.stats && Array.isArray(meta.stats.size)) ? meta.stats.size : [30, 30, 30];

  // ---------------------------------------------------------------- the camera checks
  // The battle camera for a board H long, as the game makes it for the reference phone
  function camFor(H) {
    const L = G.LFCamera; if (!L) return null;
    const c = WORLD.camera;
    return L.tilt(W, H, c.phone[0], c.phone[1], {far: c.far, fill: c.fill, top: c.top, pad: c.pad, deg: c.deg, dist: c.dist});
  }
  // Does a box in the room (board units: x0..x1, y0..y1, z0..z1) hide any of the playfield? Each of its corners and the middles of
  // its edges is followed along the camera's line of sight down to the floor: if one lands on the playfield, part of the board
  // is behind it. Checked for the shortest and the longest board (and one between): H only changes how far the camera sits.
  function occludes(b, o = {}) {
    const Hs = o.H ? [o.H] : [H_MIN, (H_MIN + H_MAX) / 2, H_MAX], m = o.margin == null ? 1 : o.margin;
    for (const H of Hs) {
      const c = camFor(H); if (!c) return false;
      const box = typeof b === 'function' ? b(H) : b;
      const xs = [box.x0, (box.x0 + box.x1) / 2, box.x1], ys = [box.y0, (box.y0 + box.y1) / 2, box.y1], zs = [box.z0, box.z1];
      for (const x of xs) for (const y of ys) for (const z of zs) {
        if (z <= 0.6) continue;     // (lying on the floor hides nothing)
        const s = c.project(x, y, z), f = c.unproject(s.x, s.y);
        if (f.x > m && f.x < W - m && f.y > m && f.y < H - m) return {H: Math.round(H), at: [Math.round(x), Math.round(y), Math.round(z)], lands: [Math.round(f.x), Math.round(f.y)]};
      }
    }
    return false;
  }
  // a prop's box in the room for a board H long: its footprint turned by its yaw (the box round it), its height
  function propBox(p, meta, H) {
    const [sx, sy, sz] = sizeOf(meta), s = num(p.scale, 1), q = at(p, H), a = num(p.yaw, 0) * Math.PI / 180;
    const hw = (Math.abs(Math.cos(a)) * sx + Math.abs(Math.sin(a)) * sz) * s / 2, hd = (Math.abs(Math.sin(a)) * sx + Math.abs(Math.cos(a)) * sz) * s / 2;
    return {x0: q[0] - hw, x1: q[0] + hw, y0: q[1] - hd, y1: q[1] + hd, z0: q[2], z1: q[2] + sy * s};
  }
  const overlaps = (b, x0, x1, y0, y1) => b.x1 > x0 && b.x0 < x1 && b.y1 > y0 && b.y0 < y1;

  // A lab saved before 2026-12-18 (v 1) looks as it did: the blue and pink lights used to darken the room, whatever its mood, and ran a line of
  // light across a floor without lines. Both are parts of their own now. (An arena on the wire has no v: it is taken as it is.)
  // One saved before 2026-12-21 (v 2) with the Quantum Graffiti floor in its concrete yard, as they came together then, is over the ocean that replaced it
  function upgrade(cfg) {
    const c = Object.assign({}, cfg);
    if (c.floor === 'quantum-graffiti' && c.deck === 'yard-concrete') { c.deck = SETTINGS['quantum-tide'].deck; c.walls = SETTINGS['quantum-tide'].walls; }
    if (c.v < 2 && c.lights === 'disco') {
      c.lighting = Object.assign({}, typeof c.lighting === 'object' ? c.lighting : null, {preset: 'night-shift'});
      if (c.markings === 'none') c.markings = 'disco-lines';
    }
    return c;
  }

  // ---------------------------------------------------------------- checking a config
  // Every arena that is built, saved or sent goes through here: unknown parts are dropped (with an error saying which), numbers
  // are kept within their range, and anything that would get in the way of the game is refused. ok is false only for errors;
  // warnings are things it fixed or that may look wrong.
  function validate(cfg, o = {}) {
    const errors = [], warnings = [], A = assetsOf(o);
    const out = {format: FORMAT, v: VERSION};
    if (!cfg || typeof cfg !== 'object') return {ok: false, errors: ['an arena config must be an object'], warnings, config: null};
    if (cfg.format && cfg.format !== FORMAT) errors.push(`format: "${cfg.format}" is not "${FORMAT}"`);
    if (cfg.v < VERSION) cfg = upgrade(cfg);
    if (cfg.v && cfg.v > VERSION) warnings.push(`v: made by a newer version (${cfg.v}); parts this one doesn't know are dropped`);
    out.id = slug(cfg.id || cfg.name || 'arena') || 'arena';
    out.name = String(cfg.name || 'Untitled arena').slice(0, 40);
    out.theme = THEMES[cfg.theme] ? cfg.theme : 'lab';
    if (cfg.theme && !THEMES[cfg.theme]) warnings.push(`theme: no theme "${cfg.theme}"; using "lab"`);
    const T = THEMES[out.theme];
    const pick = (key, table, label) => {   // a part by id, or its theme's ('none': a floor without lines, which there used to be: the theme's lines now)
      const v = cfg[key] == null || key === 'markings' && cfg[key] === 'none' ? T[key] : cfg[key];
      if (table[v]) return v;
      errors.push(`${label || key}: no such part "${v}" (one of: ${Object.keys(table).join(', ')})`);
      return T[key];
    };
    out.floor = pick('floor', FLOORS);
    out.markings = pick('markings', MARKINGS);
    out.deck = pick('deck', DECKS);
    out.curb = pick('curb', CURBS);
    out.walls = pick('walls', WALLS);
    out.platform = pick('platform', PLATFORMS);
    { // the DJ's booth and the speakers at the top: a finish each
      const t = Object.assign({}, T.top, cfg.top && typeof cfg.top === 'object' ? cfg.top : {});
      out.top = {};
      for (const k of ['dj', 'speakers']) { if (BOOTHS[t[k]]) out.top[k] = t[k]; else { errors.push(`top.${k}: no such finish "${t[k]}"`); out.top[k] = T.top[k]; } }
    }
    out.lights = pick('lights', LIGHTS);
    { // the wall round the playfield: a style
      const r = Object.assign({}, T.railing, typeof cfg.railing === 'string' ? {style: cfg.railing} : cfg.railing || {});
      if (RAILWAS[r.style]) r.style = RAILWAS[r.style];
      if (!RAILINGS[r.style]) { errors.push(`railing.style: no such railing "${r.style}"`); r.style = T.railing.style; }
      out.railing = {style: r.style};
    }
    { // lighting: the mood (day or night), and a few trims kept within the range where every card still reads
      const l = Object.assign({}, T.lighting, typeof cfg.lighting === 'string' ? {preset: cfg.lighting} : cfg.lighting || {});
      if (MOODWAS[l.preset]) l.preset = MOODWAS[l.preset];
      if (!LIGHTING[l.preset]) { errors.push(`lighting.preset: no such lighting "${l.preset}"`); l.preset = T.lighting.preset; }
      out.lighting = {preset: l.preset};
      if (l.k != null) { const k = clamp(num(l.k, 1), 0.85, 1.15); if (k !== l.k) warnings.push(`lighting.k: kept to ${k} (0.85-1.15, so the cards stay easy to see)`); out.lighting.k = k; }
      if (l.tint != null) { if (isHex(l.tint)) out.lighting.tint = l.tint.toLowerCase(); else warnings.push('lighting.tint: not a #rrggbb colour; dropped'); }
    }
    { // sounds: what the arena plays (cosmetic: the match's own music is still the DJ's)
      const a = Object.assign({}, T.audio, cfg.audio || {});
      out.audio = {music: typeof a.music === 'string' ? a.music.slice(0, 40) : null, ambience: AMBIENCE[a.ambience] ? a.ambience : 'none'};
      if (a.ambience && !AMBIENCE[a.ambience]) warnings.push(`audio.ambience: no ambience "${a.ambience}"`);
    }
    const place = (p, label) => {      // a placement: a slot, or a position measured from one end
      const q = {};
      if (p.id != null && slug(p.id)) q.id = slug(p.id);   // (the editor's handle on it)
      if (p.slot != null) {
        if (!SLOTS[p.slot]) { errors.push(`${label}.slot: no slot "${p.slot}"`); return null; }
        q.slot = p.slot;
      } else {
        if (!Array.isArray(p.at) || p.at.length < 2 || p.at.slice(0, 3).some(v => typeof v !== 'number' || !isFinite(v))) { errors.push(`${label}.at: needs [x, y] or [x, y, z] in board units`); return null; }
        q.at = [+p.at[0].toFixed(2), +p.at[1].toFixed(2), +num(p.at[2], 0).toFixed(2)];
        q.from = FROMS.includes(p.from) ? p.from : 'far';
        if (p.from && !FROMS.includes(p.from)) warnings.push(`${label}.from: "${p.from}" is not far, near or mid; measured from the far end`);
        if (Math.abs(q.at[0] - W / 2) > 900 || Math.abs(q.at[1]) > 1200 || q.at[2] < -5 || q.at[2] > 400) { errors.push(`${label}.at: ${JSON.stringify(q.at)} is far outside the room`); return null; }
      }
      return q;
    };
    const slotted = p => p.slot ? Object.assign({at: SLOTS[p.slot].at.slice(), from: SLOTS[p.slot].from, yaw: SLOTS[p.slot].face}, p) : p;
    // props: imported assets standing in the room, never on the playfield or in front of it
    const props = Array.isArray(cfg.props) ? cfg.props : (cfg.props == null ? T.props : []);
    if (cfg.props != null && !Array.isArray(cfg.props)) errors.push('props: must be a list');
    out.props = [];
    props.forEach((p, i) => {
      const L = `props[${i}]`;
      if (!p || typeof p !== 'object') { errors.push(`${L}: must be an object`); return; }
      if (out.props.length >= BUDGET.props) { errors.push(`${L}: an arena holds at most ${BUDGET.props} props`); return; }
      const meta = A ? A[p.asset] : null;
      if (typeof p.asset !== 'string' || !p.asset) { errors.push(`${L}.asset: names no asset`); return; }
      if (A && !meta) { errors.push(`${L}.asset: no asset "${p.asset}" in the catalogue (import it: node tools/arena-kit/import.mjs)`); return; }
      if (meta && meta.kind !== 'prop') { errors.push(`${L}.asset: "${p.asset}" is a ${meta.kind}, not a prop`); return; }
      const q = place(p, L); if (!q) return;
      q.asset = p.asset;
      if (p.yaw != null) q.yaw = +(((num(p.yaw, 0) % 360) + 540) % 360 - 180).toFixed(1);
      if (p.scale != null) { const s = clamp(num(p.scale, 1), 0.25, 4); if (s !== p.scale) warnings.push(`${L}.scale: kept to ${s} (0.25-4)`); q.scale = s; }
      if (p.anim != null) q.anim = !!p.anim;
      // gameplay: nothing on the playfield, nothing tall right behind your end, nothing that hides any of the board
      const sp = slotted(q), bx = H => propBox(sp, meta, H), k = WORLD.keepOut;
      const on = [H_MIN, H_MAX].some(H => overlaps(bx(H), -k, W + k, -k, H + k));
      if (on) { errors.push(`${L}: "${p.asset}" stands on the playfield; props go outside it`); return; }
      const near = [H_MIN, H_MAX].some(H => { const b = bx(H); return b.y1 > H && b.y0 < H + 60 && b.z1 > WORLD.nearCap; });
      if (near) { errors.push(`${L}: "${p.asset}" is taller than ${WORLD.nearCap} within 60 units behind your end`); return; }
      const hides = occludes(bx);
      if (hides) { errors.push(`${L}: "${p.asset}" would hide part of the playfield from the camera (board ${hides.H} long: its point ${JSON.stringify(hides.at)} covers ${JSON.stringify(hides.lands)})`); return; }
      for (const r of WORLD.reserved) if ([H_MIN, H_MAX].some(H => { const b = bx(H), y0 = at({at: [0, r.y[0]], from: r.from}, H)[1], y1 = at({at: [0, r.y[1]], from: r.from}, H)[1]; return overlaps(b, r.x[0], r.x[1], y0, y1); }))
        warnings.push(`${L}: "${p.asset}" stands where the game puts its ${r.id}`);
      out.props.push(q);
    });
    if (out.props.filter(p => p.anim !== false && A && A[p.asset] && A[p.asset].anim).length > BUDGET.animated) warnings.push(`props: more than ${BUDGET.animated} animated; the rest stand still`);
    // decals: on the floor (the playfield's or the deck's) or the back wall
    const decals = Array.isArray(cfg.decals) ? cfg.decals : (cfg.decals == null ? T.decals : []);
    out.decals = [];
    decals.forEach((d, i) => {
      const L = `decals[${i}]`;
      if (!d || typeof d !== 'object') { errors.push(`${L}: must be an object`); return; }
      if (out.decals.length >= BUDGET.decals) { errors.push(`${L}: an arena holds at most ${BUDGET.decals} decals`); return; }
      const img = A && A[d.decal] && A[d.decal].kind === 'decal';
      if (!DECALS[d.decal] && !img) { errors.push(`${L}.decal: no decal "${d.decal}"`); return; }
      const q = place(d, L); if (!q) return;
      q.decal = d.decal;
      q.on = ['floor', 'deck', 'wall'].includes(d.on) ? d.on : 'floor';
      q.size = clamp(num(d.size, 60), 10, 220);
      q.rot = +num(d.rot, 0).toFixed(1);
      // on the playfield they stay faint enough that nothing drawn over them gets lost
      q.opacity = clamp(num(d.opacity, 0.85), 0.1, q.on === 'floor' ? 0.85 : 1);
      if (q.on === 'floor' && d.opacity > 0.85) warnings.push(`${L}.opacity: kept to 0.85 on the playfield`);
      out.decals.push(q);
    });
    // banners: on a banner slot or anywhere on the walls
    const banners = Array.isArray(cfg.banners) ? cfg.banners : (cfg.banners == null ? T.banners : []);
    out.banners = [];
    banners.forEach((b, i) => {
      const L = `banners[${i}]`;
      if (!b || typeof b !== 'object') { errors.push(`${L}: must be an object`); return; }
      if (out.banners.length >= BUDGET.banners) { errors.push(`${L}: an arena holds at most ${BUDGET.banners} banners`); return; }
      const img = A && A[b.banner] && A[b.banner].kind === 'banner';
      if (!BANNERS[b.banner] && !img) { errors.push(`${L}.banner: no banner "${b.banner}"`); return; }
      if (b.slot && SLOTS[b.slot] && !SLOTS[b.slot].banner) { errors.push(`${L}.slot: "${b.slot}" is not a banner slot`); return; }
      const q = place(b, L); if (!q) return;
      q.banner = b.banner;
      if (b.scale != null) q.scale = clamp(num(b.scale, 1), 0.5, 2);
      if (b.yaw != null) q.yaw = +num(b.yaw, 0).toFixed(1);
      out.banners.push(q);
    });
    return {ok: errors.length === 0, errors, warnings, config: out};
  }

  // The config with every part spelled out (the catalogue's entries themselves, with any trims applied): what room.mjs builds.
  // Slots become positions. Assets the catalogue doesn't have are left out (validate says so).
  function resolve(cfg, o = {}) {
    const v = validate(cfg, o), c = v.config || validate({}, o).config, A = assetsOf(o) || {};
    const rail = Object.assign({id: c.railing.style}, RAILINGS[c.railing.style]);
    const L = LIGHTING[c.lighting.preset], k = c.lighting.k || 1, place = SETTINGS[settingOf(c)] || {};
    const light = clone(L); light.id = c.lighting.preset;
    light.key.k = clamp(L.key.k * k, 1.4, 3.2); light.hemi.k = clamp(L.hemi.k * k, 0.45, 1.2);   // never too dark to read the cards
    if (c.lighting.tint) light.tint = c.lighting.tint;
    // where it is: its sky past the end of the room, whether a window lets the sun in, how much light reaches past the walls
    if (place.sky) light.void = place.sky[L.dark ? 1 : 0];
    if (!place.window) light.sun = null;
    light.here = place.room || 1; light.room = L.room * light.here;   // (here: the setting's own share of it)
    // the lights: how bright they look is the mood's (by day the lamps overhead hardly show and nothing washes the floor), their colours their own
    const Lt = Object.assign({id: c.lights}, clone(LIGHTS[c.lights]));
    light.glow = Math.max(light.glow, Lt.glow); light.pools = Math.max(light.pools, Lt.pools);
    if (!L.dark) { Lt.wash = null; const d = Lt.day == null ? 1 : Lt.day; for (const l of Lt.over) { l.k *= d; l.lit *= d; } }
    const slotted = p => p.slot ? Object.assign({at: SLOTS[p.slot].at.slice(), from: SLOTS[p.slot].from, yaw: SLOTS[p.slot].face}, p) : p;
    return {
      id: c.id, name: c.name, theme: c.theme, key: JSON.stringify(c),
      floor: Object.assign({id: c.floor}, FLOORS[c.floor]), markings: Object.assign({id: c.markings}, MARKINGS[c.markings]),
      deck: Object.assign({id: c.deck}, DECKS[c.deck]), curb: Object.assign({id: c.curb}, CURBS[c.curb]), railing: rail, lights: Lt,
      walls: Object.assign({id: c.walls}, WALLS[c.walls]), lighting: light, audio: c.audio, platform: Object.assign({id: c.platform}, PLATFORMS[c.platform]),
      top: {dj: Object.assign({id: c.top.dj}, BOOTHS[c.top.dj]), speakers: Object.assign({id: c.top.speakers}, BOOTHS[c.top.speakers])},
      props: (DECKS[c.deck].bare ? [] : c.props).filter(p => A[p.asset]).map(slotted).map(p => Object.assign({meta: A[p.asset]}, p)),
      decals: c.decals.filter(d => !(FLOORS[c.floor].layout && d.on === 'floor')).map(slotted).map(d => Object.assign({art: DECALS[d.decal] || {name: d.decal, art: 'image', img: A[d.decal] && A[d.decal].img}}, d)),
      banners: c.banners.map(slotted).map(b => Object.assign({art: BANNERS[b.banner] || Object.assign({art: 'image', w: 100, h: 30}, A[b.banner] || {})}, b)),
      errors: v.errors, warnings: v.warnings
    };
  }

  // ---------------------------------------------------------------- imported assets: their metadata (written by tools/arena-kit/import.mjs)
  const KINDS = ['prop', 'decal', 'banner', 'floor'];
  function validateAsset(m) {
    const errors = [], warnings = [], B = BUDGET.asset;
    if (!m || typeof m !== 'object') return {ok: false, errors: ['asset metadata must be an object'], warnings};
    if (m.format !== ASSET_FORMAT) errors.push(`format: must be "${ASSET_FORMAT}"`);
    if (!m.id || slug(m.id) !== m.id) errors.push(`id: "${m.id}" must be lower-case letters, digits and dashes`);
    if (!KINDS.includes(m.kind)) errors.push(`kind: one of ${KINDS.join(', ')}`);
    if (!m.name) warnings.push('name: none (the id is shown instead)');
    if (m.kind === 'prop') {
      if (!m.file || !/\.(glb|gltf)$/i.test(m.file)) errors.push('file: a prop is a .glb (or .gltf) model');
      const f = m.fit || {};
      if (!['height', 'width', 'depth', 'max'].includes(f.axis)) errors.push('fit.axis: height, width, depth or max');
      if (!(f.size > 0 && f.size <= 400)) errors.push('fit.size: the size it is scaled to along fit.axis, in board units (1-400; 1 unit = 1 cm)');
      if (m.rotate && (!Array.isArray(m.rotate) || m.rotate.length !== 3)) errors.push('rotate: [x, y, z] degrees');
      if (m.pivot && !['bottom-center', 'center', 'origin'].includes(m.pivot)) errors.push('pivot: bottom-center, center or origin');
      const s = m.stats || {};
      if (s.tris > B.tris) errors.push(`stats.tris: ${s.tris} triangles is over the ${B.tris} a prop may have on a phone`);
      else if (s.tris > B.trisWarn) warnings.push(`stats.tris: ${s.tris} triangles (keep props under ${B.trisWarn})`);
      if (s.bytes > B.bytes) errors.push(`stats.bytes: ${(s.bytes / 1024) | 0} KB is over ${(B.bytes / 1024) | 0} KB`);
      else if (s.bytes > B.bytesWarn) warnings.push(`stats.bytes: ${(s.bytes / 1024) | 0} KB (aim for under ${(B.bytesWarn / 1024) | 0} KB)`);
      for (const t of s.textures || []) {
        if (Math.max(t[0], t[1]) > B.tex) errors.push(`stats.textures: a ${t[0]}x${t[1]} texture is over ${B.tex}x${B.tex}`);
        else if (Math.max(t[0], t[1]) > B.texWarn) warnings.push(`stats.textures: ${t[0]}x${t[1]} (512 is plenty for a prop this size on a phone)`);
      }
      if (s.materials > B.materials) warnings.push(`stats.materials: ${s.materials} materials, each another draw (aim for ${B.materials} or fewer)`);
      if (m.anim && m.anim.clip && !(s.clips || []).includes(m.anim.clip)) errors.push(`anim.clip: the model has no animation "${m.anim.clip}" (it has: ${(s.clips || []).join(', ') || 'none'})`);
      if (m.anim && m.anim.type && !['spin', 'bob', 'pulse', 'blink'].includes(m.anim.type)) errors.push('anim.type: spin, bob, pulse or blink');
    } else if (!m.img || !/^data:image\/(png|webp|jpeg);base64,/.test(m.img)) {
      if (!m.file || !/\.(png|webp|jpe?g)$/i.test(m.file)) errors.push(`file: a ${m.kind} is a .png, .webp or .jpg picture`);
    }
    if (m.kind === 'floor') {           // a whole playfield's picture: long and narrow, and light enough to download with the game
      const t = m.stats && m.stats.textures && m.stats.textures[0], b = m.stats && m.stats.bytes;
      if (t && Math.abs(t[1] / t[0] / LAYOUT.ratio - 1) > 0.01) errors.push(`stats.textures: ${t[0]}x${t[1]}: a floor is ${LAYOUT.ratio} times as long as it is wide`);
      if (t && (t[0] > LAYOUT.w || t[1] > LAYOUT.h)) errors.push(`stats.textures: ${t[0]}x${t[1]} is over ${LAYOUT.w}x${LAYOUT.h} (more than a battle shows)`);
      if (t && t[0] < 700) warnings.push(`stats.textures: only ${t[0]}x${t[1]}: it will look soft (${LAYOUT.w}x${LAYOUT.h} is sharp)`);
      if (b > B.bytes) errors.push(`stats.bytes: ${(b / 1024) | 0} KB is over ${(B.bytes / 1024) | 0} KB`);
      if (m.rarity && !['common', 'rare', 'epic', 'legendary'].includes(m.rarity)) errors.push('rarity: common, rare, epic or legendary');
      if (!m.col || !m.thumb) errors.push('col, thumb: missing (import the picture again: node tools/arena-kit/import.mjs)');
    }
    return {ok: errors.length === 0, errors, warnings};
  }

  // ---------------------------------------------------------------- where arenas are kept
  // On this device for now: the player's home arena and the editor's library. A config is plain JSON, so storing it with the
  // player's account later is a matter of sending it (after validate) and keeping it with the rest of their save.
  const KEYS = {home: 'lf.arena.home', lib: 'lf.arena.lib', on: 'lf.arena.modular', quality: 'lf.arena.quality'};
  const store = () => { try { return G.localStorage || null; } catch (e) { return null; } };
  const read = (k, d) => { try { const s = store(); const v = s && s.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return d; } };
  const write = (k, v) => { try { const s = store(); if (s) { v == null ? s.removeItem(k) : s.setItem(k, JSON.stringify(v)); } return true; } catch (e) { return false; } };
  const preset = name => Object.assign({format: FORMAT, v: VERSION, id: slug(name), name: THEMES[name].name, theme: name});
  // (a lab saved before the walls' lights were a part of their own, 2026-12-15, had an edge picked for it too: the wall's own now)
  function home() { const h = read(KEYS.home, null); if (h && typeof h === 'object' && h.lights == null) delete h.curb; const v = h && validate(h); return v && v.config ? v.config : validate(preset('lab')).config; }
  function setHome(cfg) { const v = validate(cfg); if (v.config) write(KEYS.home, v.config); return v; }
  function library() { const L = read(KEYS.lib, []); return Array.isArray(L) ? L.filter(c => c && c.id) : []; }
  function save(cfg) { const v = validate(cfg); if (!v.config) return v; const L = library().filter(c => c.id !== v.config.id); L.unshift(v.config); write(KEYS.lib, L.slice(0, 40)); return v; }
  function remove(id) { write(KEYS.lib, library().filter(c => c.id !== id)); }
  function duplicate(cfg, name) { const c = clone(cfg); c.name = name || (cfg.name + ' copy'); c.id = slug(c.name); return c; }
  // whether battles use the modular arena: on for everyone (since 2026-12-14); the painted rooms are what shows until it is
  // built, or if it can't be. ?arena=modular / ?arena=painted in the address turns it on or off for this page; the DEV sheet
  // keeps the choice.
  const asked = () => { try { const q = (G.location && G.location.search || '').match(/[?&]arena=(\w+)/); return q ? q[1] === 'modular' || q[1] === 'on' : null; } catch (e) { return null; } };
  function enabled() { const q = asked(); return q != null ? q : read(KEYS.on, true) !== false; }
  // whether this lab is one the player made theirs (saved in My Lab, or picked in DEV): only then do their duels leave the club for it
  function chosen() { const q = asked(); return q != null ? q : read(KEYS.on, null) === true; }
  const setEnabled = on => write(KEYS.on, !!on);
  const quality = () => { const q = read(KEYS.quality, 'medium'); return QUALITY[q] ? q : 'medium'; };
  const setQuality = q => write(KEYS.quality, QUALITY[q] ? q : null);

  // ---------------------------------------------------------------- home and away
  // Each player has a home arena; a battle is fought in the higher Rank's (index.html, atHome). The arena is cosmetic and travels beside
  // the battle, never in it: the board, its rules and what the duel sends are the same in every arena. role: 'guest' (away, in
  // theirs) | 'host' | null (your own arena); mine: your home arena; theirs: the other player's, as they sent it (checked again here, since it
  // came from another phone: anything wrong in it, or that this copy of the game doesn't have, is left out; nothing usable at
  // all, and it's the classic lab).
  function forMatch(o = {}) {
    const mine = o.mine || home();
    if (o.role !== 'guest') return validate(mine, o).config;
    const v = o.theirs && typeof o.theirs === 'object' && !Array.isArray(o.theirs) && validate(o.theirs, o);
    return v && v.config ? v.config : validate(preset('lab'), o).config;
  }
  // The arena as it travels to the other phone (index.html sends it once, in the host's presence, while a duel's first round
  // gets ready): only what differs from its theme, without the editor's handles or the defaults validate fills back in, and
  // short enough to ride beside the duel itself (WIRE_MAX characters: a presence holds 4 KiB in all). An arena too big for that
  // loses decals first, then banners, then props, from the last one added. The guest reads it with forMatch({role: 'guest'}).
  const WIRE_MAX = 2800;
  function wire(cfg, o = {}) {
    const c = validate(cfg, o).config; if (!c) return null;
    const T = validate(preset(c.theme), o).config, w = {id: c.id, name: c.name, theme: c.theme}, same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
    for (const k of ['floor', 'markings', 'deck', 'curb', 'walls', 'railing', 'lights', 'lighting', 'platform', 'top', 'audio']) if (!same(c[k], T[k])) w[k] = c[k];
    const bare = p => { const q = Object.assign({}, p); delete q.id; return q; };
    const lean = d => {               // a decal without what validate would put back anyway
      const q = bare(d);
      if (q.at && q.at[2] === 0) q.at = q.at.slice(0, 2);
      if (q.from === 'far') delete q.from;
      if (q.on === 'floor') delete q.on;
      if (q.size === 60) delete q.size;
      if (q.rot === 0) delete q.rot;
      if (q.opacity === 0.85) delete q.opacity;
      return q;
    };
    for (const [k, f] of [['props', bare], ['decals', lean], ['banners', bare]]) if (!same(c[k].map(bare), T[k].map(bare))) w[k] = c[k].map(f);
    const max = o.max || WIRE_MAX;
    for (const k of ['decals', 'banners', 'props']) while (JSON.stringify(w).length > max && w[k] && w[k].length) w[k].pop();
    return JSON.stringify(w).length <= max ? w : {id: c.id, name: c.name, theme: c.theme};
  }
  function wireKey(w) {               // a short key for one arena on the wire: the guest says it has it by sending it back
    let h = 5381; const s = JSON.stringify(w);
    for (let i = 0; i < s.length; i++) h = (h * 33 + s.charCodeAt(i)) >>> 0;
    return h.toString(36);
  }

  const API = {FORMAT, VERSION, ASSET_FORMAT, WORLD, BUDGET, QUALITY, CATALOG, THEMES, SLOTS, KINDS,
    addFloors, addGrounds, AROUND, layoutFit, cover, LAYOUT, validate, resolve, validateAsset, at, fromBoard, occludes, propBox, sizeOf, camFor, slug, preset,
    home, setHome, library, save, remove, duplicate, enabled, chosen, setEnabled, quality, setQuality, forMatch, wire, wireKey, WIRE_MAX, KEYS, settingOf};
  G.LFArenaKit = API;
})();
