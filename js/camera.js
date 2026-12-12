// The arena camera: where a point of the board lands on the canvas, and back. Board units are the game's own: x across
// (0 to W), y down the board toward your end (0 to H), z up off the floor. Screen units are the canvas's CSS pixels.
// 'top' is the game's own straight-down view: the board fills the canvas. 'tilt' is a perspective camera pitched DEG
// degrees from straight down, toward your end, with no turn to either side: the far end recedes and the chamber's walls
// show. Drawing and touch both go through the same camera, so a stroke lands exactly under the finger in either view.
// The 3D arena (js/arena3d.js) is seen through these same cameras: its overhead view is tilt() at 0° (a real camera straight down,
// whose floor lands exactly where 'top' puts it), its tilted one tilt() itself. (Developer playtest only, for now: regular matches
// always use 'top'.)
window.LFCamera = (() => {
  const DEG = 15;                  // the tilt: degrees away from straight down, toward your end
  const DIST = 2;                  // how far the tilted camera sits from the board's middle, in board lengths: further is flatter
  const FILL = 0.97;               // the near end spans this much of the canvas width
  const PAD = 4;                   // pixels kept clear under the near end

  function top(W, H, cw, ch) {     // the overhead camera: the board fills the canvas exactly
    const s = cw / W, t = ch / H;
    return {
      mode: 'top', W, H, cw, ch,
      project: (x, y) => ({x: x * s, y: y * t, k: s}),
      unproject: (sx, sy) => ({x: sx / s, y: sy / t}),
      rowY: y => y * t, rowAt: sy => sy / t, scaleAt: () => s, cx: cw / 2
    };
  }

  // o.far: [y, z] of the highest point the camera must keep in view beyond the far end (the chamber's glass), so it fits
  function tilt(W, H, cw, ch, o = {}) {
    const th = (o.deg == null ? DEG : o.deg) * Math.PI / 180, sn = Math.sin(th), cs = Math.cos(th);
    const D = (o.dist || DIST) * H, P = {x: W / 2, y: H / 2 + D * sn, z: D * cs};
    // camera axes: right (1, 0, 0); up (0, -cs, sn), toward the far end; forward (0, -sn, -cs), down and away from you
    const raw = (x, y, z) => {
      const dx = x - P.x, dy = y - P.y, dz = z - P.z, d = -dy * sn - dz * cs;
      return {u: dx / d, v: (dy * cs - dz * sn) / d, d};   // v grows down the screen
    };
    const near = raw(W, H, 0), far = o.far ? raw(W / 2, o.far[0], o.far[1]) : raw(W / 2, 0, 0);
    const fill = o.fill || FILL, pad = o.pad == null ? PAD : o.pad, top = o.top == null ? 2 : o.top;   // {deg: 0, fill: 1, pad: 0, top: 0}: straight down, the floor filling the canvas as 'top' does
    const Fw = fill * cw / (2 * near.u), Fh = (ch - pad - top) / (near.v - far.v);
    const F = Math.min(Fw, Fh), cx = cw / 2;
    const cy = Fw <= Fh ? ch - pad - F * near.v : top - F * far.v;   // near end at the bottom; if it's too tall, the top in view
    const project = (x, y, z = 0) => { const r = raw(x, y, z); return {x: cx + F * r.u, y: cy + F * r.v, k: F / r.d, d: r.d}; };
    function unproject(sx, sy) {   // the floor point under a screen point
      const u = (sx - cx) / F, v = (sy - cy) / F, q = Math.max(1e-6, sn * v + cs), t = P.z / q;   // along the ray until z = 0
      return {x: P.x + t * u, y: P.y + t * (cs * v - sn)};
    }
    const rowY = y => cy + F * raw(W / 2, y, 0).v;              // the screen row a board row lands on
    const rowAt = sy => unproject(cx, sy).y;                    // the board row under a screen row
    const scaleAt = y => F / raw(W / 2, y, 0).d;                // pixels per board unit across that row
    return {mode: 'tilt', W, H, cw, ch, deg: th / (Math.PI / 180), F, cx, cy, eye: P, project, unproject, rowY, rowAt, scaleAt,
      facing: (nx, ny, nz, x, y, z) => nx * (P.x - x) + ny * (P.y - y) + nz * (P.z - z) > 0};   // does a face with that normal show
  }

  return {DEG, top, tilt, make: (mode, W, H, cw, ch, o) => mode === 'tilt' ? tilt(W, H, cw, ch, o) : top(W, H, cw, ch)};
})();
if (typeof module !== 'undefined') module.exports = window.LFCamera;
