/* The construct over its own panel in the Lab: its card's painting, cut out, big, standing on the panel's top edge (the owner, 2027-01-01: the 2D pictures, never its 3D model).
   tools/heroes/make.py cuts them (media/heroes/) and writes ART:
     ar   its shape, wide over high
     s    its height, in heights of the space over the panel (--hero)
     g    how far down it the panel's top edge runs: what is below that hangs over the panel
     c    the colour of the light behind it (renderPanel hands it to the page)
     x    moved sideways, in its own widths
     back it stands behind the panel's edge, which hides its foot
     tail a part that flips over the edge as the panel opens (the Croaker's tongue), and the point it turns on */
(() => {
const ART = {
  "spear": {"ar": 0.9769, "s": 1.059, "g": 0.944, "c": "#8fb4ff", "back": 1},
  "wall": {"ar": 1.01, "s": 1.215, "g": 0.7076, "c": "#e8b983", "back": 1},
  "strider": {"ar": 0.8934, "s": 1.074, "g": 0.9311, "c": "#2fe0b0"},
  "crawler": {"ar": 1.0801, "s": 1.087, "g": 0.9013, "c": "#9bea2a"},
  "hand": {"ar": 1.0413, "s": 1.053, "g": 0.9497, "c": "#ff8a1e"},
  "ball": {"ar": 0.651, "s": 1.018, "g": 0.9823, "c": "#ff9b4a"},
  "laser": {"ar": 1.4649, "s": 1.001, "g": 0.9489, "c": "#ff3355"},
  "mirror": {"ar": 0.9037, "s": 0.977, "g": 0.9725, "c": "#a9c6ff"},
  "bear": {"ar": 1.0143, "s": 1.105, "g": 0.905, "c": "#3fb4ff"},
  "battery": {"ar": 0.8781, "s": 1.028, "g": 0.9725, "c": "#ffc02e"},
  "frog": {"ar": 1.282, "s": 1.31, "g": 0.7631, "c": "#b44bff", "tail": [20.9, 74.7]},
  "octo": {"ar": 1.2632, "s": 1.103, "g": 0.9064, "c": "#ff6a3c"},
  "rift": {"ar": 1.1462, "s": 1.111, "g": 0.8999, "c": "#a64bff"},
  "well": {"ar": 1.271, "s": 0.984, "g": 0.965, "c": "#9a5bff"},
  "fungus": {"ar": 0.9495, "s": 1.074, "g": 0.9307, "c": "#ff8fb0"},
  "tree": {"ar": 1.4739, "s": 1.035, "g": 0.966, "c": "#9ccf3a"},
  "puffs": {"ar": 0.9353, "s": 1.084, "g": 0.9225, "c": "#ff5a1e", "x": 0.07},
  "slime": {"ar": 1.4121, "s": 1.027, "g": 0.9539, "c": "#2fd0e6"},
  "arc": {"ar": 1.661, "s": 1.108, "g": 0.774, "c": "#3fa0ff"},
  "bulb": {"ar": 1.1224, "s": 1.063, "g": 0.9404, "c": "#b4ef1e"},
  "brick": {"ar": 1.5594, "s": 1.047, "g": 0.9549, "c": "#ffb52e"},
  "piranha": {"ar": 1.6117, "s": 1.093, "g": 0.915, "c": "#ff3b62"},
  "plasma": {"ar": 1.9585, "s": 0.94, "g": 0.9568, "c": "#c44bff"},
  "crayon": {"ar": 1.1795, "s": 1.062, "g": 0.9419, "c": "#ff4a2e"},
  "springtail": {"ar": 1.2607, "s": 1.13, "g": 0.885, "c": "#ff9a5c"},
  "elytra": {"ar": 1.2173, "s": 1.051, "g": 0.9519, "c": "#e6c8ff"},
  "bunny": {"ar": 1.068, "s": 1.117, "g": 0.8956, "c": "#ff7a1c"},
  "duplicator": {"ar": 1.1256, "s": 1.061, "g": 0.9427, "c": "#22dcea"},
  "disco": {"ar": 1.7673, "s": 1.041, "g": 0.8778, "c": "#c9d4ff"}
};   // tools/heroes/make.py writes this
const V = 1;      // one higher whenever a picture changes
const url = (k, t = '') => `media/heroes/${k}${t}.webp?v=${V}`;
window.LFHeroes = {
  ART, url, has: k => !!ART[k],
  html(k) {
    const a = ART[k]; if (!a) return '';
    return `<span class="hart${a.back ? ' back' : ''}" data-k="${k}" style="--ar:${a.ar};--s:${a.s};--g:${a.g}${a.x ? `;--x:${a.x}` : ''}"><b>${a.tail ? `<img class="tail" src="${url(k, '-tail')}" alt="" draggable="false" style="transform-origin:${a.tail[0]}% ${a.tail[1]}%">` : ''}<img src="${url(k)}" alt="" draggable="false"></b></span>`;
  },
};
// a finger goes down on a card: its picture starts loading, so that it is there as the panel opens
addEventListener('pointerdown', e => { const b = e.target.closest && e.target.closest('button.hex'), a = b && ART[b.dataset.k]; if (!a) return; new Image().src = url(b.dataset.k); if (a.tail) new Image().src = url(b.dataset.k, '-tail'); }, { passive: true });
})();
