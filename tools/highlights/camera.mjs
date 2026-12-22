// The camera work the highlights are made of (plays.mjs writes the shots with it, film.mjs runs them): smooth paths, orbits, pushes,
// speed ramps and the shake of a hit. Board units: x across (0 to 400), y from their end (0) to yours (about 750), up from the floor.
// A camera is {at, to: [x, y, up], fov (degrees, top to bottom), roll (degrees)}.
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const ease = {
  inOut: x => { x = clamp(x); return x * x * x * (x * (x * 6 - 15) + 10); },   // starts and stops gently
  out: x => 1 - (1 - clamp(x)) ** 3,                                           // fast, then settles
  in: x => clamp(x) ** 3,                                                      // gathers speed
  snap: x => (x = clamp(x), x >= 1 ? 1 : 1 - 2 ** (-9 * x))                     // a whip: nearly all of it at once
};
export const mix = (a, b, t) => Array.isArray(a) ? a.map((v, i) => v + (b[i] - v) * t) : a + (b - a) * t;
export const add = (a, b, k = 1) => a.map((v, i) => v + b[i] * k);
export const cam = (at, to, fov = 50, roll = 0) => ({ at, to, fov, roll });

// a smooth path through the points (Catmull-Rom), u from 0 (the first) to 1 (the last)
export function path(pts, u) {
  if (pts.length < 2) return pts[0].slice();
  const n = pts.length - 1, x = clamp(u) * n, i = Math.min(n - 1, Math.floor(x)), t = x - i;
  const p0 = pts[Math.max(0, i - 1)], p1 = pts[i], p2 = pts[i + 1], p3 = pts[Math.min(n, i + 2)], t2 = t * t, t3 = t2 * t;
  return p1.map((_, k) => 0.5 * (2 * p1[k] + (p2[k] - p0[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2 + (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * t3));
}
// a point on a circle round c: deg 0 is toward your end (+y), 90 toward +x; r out from it, h up from the floor
export const around = (c, r, deg, h) => { const a = deg * Math.PI / 180; return [c[0] + r * Math.sin(a), c[1] + r * Math.cos(a), h]; };

// a speed ramp (the shot's speed: game seconds a screen second): flat out, braking into slow motion just before the moment, held
// there, then back up to speed. pre, hold and rise are in the game's seconds
export const ramp = (at, { slow = 0.125, pre = 0.18, hold = 0.12, rise = 0.25, fast = 1, after = fast } = {}) => (t, m) => {
  const d = t - at(m);
  if (d < -pre) return fast;
  if (d < 0) return mix(fast, slow, ease.inOut((d + pre) / pre));
  if (d < hold) return slow;
  return mix(slow, after, ease.in((d - hold) / rise));
};

// a camera's shake: smooth noise in three directions, about -1 to 1 (s in screen seconds)
export const wobble = (s, seed = 0) => [
  Math.sin(s * 47 + seed) * 0.6 + Math.sin(s * 83 + seed * 2.3) * 0.4,
  Math.sin(s * 53 + seed * 1.7 + 1) * 0.6 + Math.sin(s * 97 + seed) * 0.4,
  Math.sin(s * 61 + seed * 0.7 + 2) * 0.7 + Math.sin(s * 37 + 3) * 0.3
];
// the hand-held drift every shot has, so nothing is ever quite still (s in screen seconds)
export const drift = (s, seed = 0) => [Math.sin(s * 1.3 + seed) * 0.8, Math.sin(s * 0.9 + seed * 2) * 0.6, Math.sin(s * 1.1 + seed * 3) * 0.5];
