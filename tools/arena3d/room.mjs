// The modular arena: the room round the playfield built in 3D from an arena config (js/arena-kit.js resolve), part by part,
// instead of one painted picture. Shared by the battle renderer (arena3d.mjs, in js/arena3d.js) and the arena editor.
//
// Board units throughout (x across, y down the board toward your end, z up: the scene's x, z and y). The parts:
//   floor     the playfield's own floor: a material (its picture drawn here, repeating every rep units, lined up with the middle
//             line) or a painted floor (one picture over the whole playfield: LFArenaKit addFloors), the markings on it (the stripes at each end, the middle line, the drains) and the decals on it
//   curb      the steel lip round the playfield, lamps let into its top
//   railing   the walls round it: glass panels or bars, on posts, with corner posts; or spray-painted pipes in lit clamps (buildPipes)
//   lights    the light tubes along the walls' foot (every kind of wall has them), the corner lamps and the lamps overhead, and all of it
//             shining in the playfield's floor (FLOORLIT), by how glossy that is
//   deck      the floor outside the playfield; or none: a deck with a tide is a black void with an ocean of spray paint in it (QuantumGraffitiVoid),
//             and the arena floats over it (buildVoid)
//   walls     the back wall beyond the far end and the lab bench in front of it (the far zone's props sit on it)
//   props     imported models (assets.mjs), on slots or anywhere outside the playfield
//   decals    pictures on the playfield, the deck or the wall; banners: signs on the wall or the far railing's glass
//   glows     the lamps' glow (one draw for all of them) and pools: the light they throw on the floor, worked out once into a
//             picture (the lamps never move): the playfield's floor looks it up itself, round it it lies in the live group
// Two groups: bake (the playfield's floor and what lies on it) and live (all the rest). In a battle the bake group is never drawn
// live: arena3d.mjs draws it once, from straight above, into the floor's picture, which the game then draws in 2D under the
// models with the ink and marks on it (no per-frame upload to the GPU). In the editor both are drawn live.
// The room's parts that don't move cast their shadows once in a battle too (arena3d.mjs: roomShadows), not every frame; a prop
// that moves is marked (userData.moves) and keeps casting live.
import {
  Group, Mesh, Points, Vector4, BoxGeometry, CylinderGeometry, SphereGeometry, TorusGeometry, BufferGeometry, BufferAttribute, PlaneGeometry, InstancedMesh, Matrix4, Vector3,
  Quaternion, Euler, Color, MeshStandardMaterial, MeshBasicMaterial, ShaderMaterial, CanvasTexture, DataTexture, SRGBColorSpace,
  NoColorSpace, RepeatWrapping, ClampToEdgeWrapping, LinearFilter, LinearMipmapLinearFilter, CustomBlending, AddEquation, OneFactor, OneMinusSrcAlphaFactor,
  ZeroFactor, DoubleSide, FrontSide, RGBAFormat, HalfFloatType, DataUtils
} from 'three';
import { load as loadAsset, instance as assetInstance, imageTexture, loadImage, loadLayout, merge } from './assets.mjs';
import { POP } from './look.mjs';
import { sprayTape, sprayLine, sprayPipe } from './spray.mjs';
import { painted } from './lost.mjs';
import { QuantumGraffitiVoid } from './quantum-graffiti-void.mjs';

const D2R = Math.PI / 180;
const ADDB = { blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneFactor, blendSrcAlpha: ZeroFactor, blendDstAlpha: OneFactor };   // light added onto what is under it
const srgb = h => new Color().setStyle(h || '#ffffff', SRGBColorSpace);
const lin = h => { const c = srgb(h); return [c.r, c.g, c.b]; };
function rng(seed) { let s = (seed >>> 0) || 1; return () => (s = (s * 16807) % 2147483647) / 2147483647; }
export const hash = s => { let h = 2166136261; for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619); return h >>> 0; };
const cvs = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
function mix(a, b, k) { const A = srgb(a), B = srgb(b); return '#' + A.lerp(B, k).getHexString(SRGBColorSpace); }

// ---------------------------------------------------------------- pictures drawn here (each once, then kept)
const TEX = new Map();
function texture(key, draw, o = {}) {   // a canvas texture made once for its key
  if (TEX.has(key)) return TEX.get(key);
  const t = painted(draw);
  t.colorSpace = o.data ? NoColorSpace : SRGBColorSpace;
  t.wrapS = t.wrapT = o.clamp ? ClampToEdgeWrapping : RepeatWrapping;
  t.minFilter = o.clamp ? LinearFilter : LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.generateMipmaps = !o.clamp;
  t.anisotropy = 8;
  TEX.set(key, t);
  return t;
}
function grain(g, n, k, seed) {         // fine speckle over a picture, k strong
  const im = g.getImageData(0, 0, n, n), d = im.data, r = rng(seed);
  for (let i = 0; i < d.length; i += 4) { const v = (r() - 0.5) * 255 * k; d[i] += v; d[i + 1] += v; d[i + 2] += v; }
  g.putImageData(im, 0, 0);
}
// A floor's picture over one repeat (rep board units square), and its height (for the normal map): 'tiles' (lab tiles, two by two to
// a panel), 'tread' (diamond plate), 'hex' (hexagons), 'panels' (big deck panels), 'concrete' (poured slabs), 'marble' (veined
// slabs), 'parquet' (wooden planks), 'rock' (stones), 'lava' (cooled crust over molten cracks), and for walls 'wall' (wall panels)
// and 'wainscot' (wallpaper over wooden panels). mode: 'col', 'h' or 'e' (what shines by itself: lava's cracks, white).
// (Exported: the lab's customizing screen paints its inventory's swatches with it.)
export function paintFloor(g, n, t, mode, seed) {
  const s = n / t.rep, H = mode === 'h', r = rng(seed);
  const C = (col, h) => H ? `rgb(${h * 255 | 0},${h * 255 | 0},${h * 255 | 0})` : col;
  g.fillStyle = C(t.base, 0.8); g.fillRect(0, 0, n, n);
  const seamsAt = (step, w, hcol, lip) => {
    g.fillStyle = C(t.seam, 0.25);
    for (let v = 0; v <= t.rep + 0.01; v += step) { g.fillRect(v * s - w * s / 2, 0, w * s, n); g.fillRect(0, v * s - w * s / 2, n, w * s); }
    if (!H && lip) { g.fillStyle = 'rgba(255,255,255,.55)'; for (let v = 0; v <= t.rep + 0.01; v += step) { g.fillRect(v * s + w * s / 2, 0, 0.5 * s, n); g.fillRect(0, v * s + w * s / 2, n, 0.5 * s); } }
  };
  const bolts = (step, rad) => {
    for (let x = 0; x <= t.rep + 0.01; x += step) for (let y = 0; y <= t.rep + 0.01; y += step) {
      g.fillStyle = C(t.bolt || t.seam, 0.55); g.beginPath(); g.arc(x * s, y * s, rad * s, 0, 7); g.fill();
      g.fillStyle = C('#f4f6f8', 0.95); g.beginPath(); g.arc(x * s - 0.3 * s, y * s - 0.3 * s, rad * 0.45 * s, 0, 7); g.fill();
    }
  };
  // stones (or crust plates) on a jittered grid, n by n over the repeat, each drawn at its neighbours' offsets too so the picture tiles
  const stones = (N, jit, rad, fill, edge) => {
    const cell = t.rep / N, list = [];
    for (let j = 0; j < N; j++) for (let i = 0; i < N; i++) {
      const k = 7 + (r() * 3 | 0), rr = [];
      for (let q = 0; q < k; q++) rr.push(cell * rad * (0.8 + r() * 0.28));
      list.push({ cx: (i + 0.5 + (r() - 0.5) * jit) * cell, cy: (j + 0.5 + (r() - 0.5) * jit) * cell, k, rr, a0: r() * 6.3, v: r() });
    }
    for (const p of list) for (const ox of [-t.rep, 0, t.rep]) for (const oy of [-t.rep, 0, t.rep]) {
      const x = p.cx + ox, y = p.cy + oy; if (x < -cell || x > t.rep + cell || y < -cell || y > t.rep + cell) continue;
      g.beginPath();
      for (let q = 0; q < p.k; q++) { const a = p.a0 + q / p.k * Math.PI * 2; g.lineTo((x + Math.cos(a) * p.rr[q]) * s, (y + Math.sin(a) * p.rr[q]) * s); }
      g.closePath(); g.fillStyle = fill(p); g.fill();
      if (edge) { g.strokeStyle = edge; g.lineWidth = 1.3 * s; g.stroke(); }
    }
  };
  const E = mode === 'e';
  if (t.gen === 'rock') {
    g.fillStyle = E ? '#fff' : C(t.joint, 0.2); g.fillRect(0, 0, n, n);
    stones(5, 0.7, 0.56, p => E ? '#000' : C(mix(t.base, t.tint, p.v), 0.78 + p.v * 0.18));
  } else if (t.gen === 'lava') {
    if (E) { g.fillStyle = '#9a9a9a'; g.fillRect(0, 0, n, n); }
    else { g.fillStyle = C(t.joint, 0.15); g.fillRect(0, 0, n, n); }
    if (!H) for (let k = 0; k < 90; k++) {        // the molten glow, brighter here and there
      const x = r() * n, y = r() * n, rad = (3 + r() * 9) * s, q = g.createRadialGradient(x, y, 0, x, y, rad);
      q.addColorStop(0, E ? 'rgba(255,255,255,.9)' : t.seam); q.addColorStop(1, E ? 'rgba(255,255,255,0)' : 'rgba(255,192,77,0)');
      g.fillStyle = q; g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    }
    stones(4, 0.6, 0.47, p => E ? '#000' : C(mix(t.base, t.tint, p.v), 0.85), E ? 'rgba(90,90,90,.9)' : H ? null : 'rgba(255,110,30,.45)');
  } else if (t.gen === 'concrete') {
    const T = t.rep / 2;
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { g.fillStyle = C(mix(t.base, t.tint, r()), 0.8 + r() * 0.04); g.fillRect(i * T * s, j * T * s, T * s, T * s); }
    if (!H) for (let k = 0; k < 6; k++) {          // weather stains
      const x = r() * n, y = r() * n, rad = (8 + r() * 22) * s, q = g.createRadialGradient(x, y, 0, x, y, rad);
      q.addColorStop(0, `rgba(60,58,52,${0.05 + r() * 0.06})`); q.addColorStop(1, 'rgba(60,58,52,0)'); g.fillStyle = q; g.fillRect(x - rad, y - rad, rad * 2, rad * 2);
    }
    g.fillStyle = C(t.joint, 0.4); g.fillRect(T * s - 0.5 * s, 0, s, n); g.fillRect(0, T * s - 0.5 * s, n, s);
    seamsAt(t.rep, 1.4, t.seam, false);
  } else if (t.gen === 'marble') {
    const T = t.rep / 2;
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { g.fillStyle = C(mix(t.base, t.tint, r()), 0.86); g.fillRect(i * T * s, j * T * s, T * s, T * s); }
    if (!H) for (let k = 0; k < 9; k++) {          // veins, wrapped round the edges
      const x0 = r() * t.rep, y0 = r() * t.rep, a = r() * 6.3, l = 30 + r() * 60, bx = x0 + Math.cos(a) * l, by = y0 + Math.sin(a) * l;
      const c1 = [x0 + (r() - 0.5) * 30, y0 + (r() - 0.5) * 30], w = 0.25 + r() * 0.7;
      for (const ox of [-t.rep, 0, t.rep]) for (const oy of [-t.rep, 0, t.rep]) {
        g.strokeStyle = t.vein || t.seam; g.globalAlpha = 0.12 + r() * 0.2; g.lineWidth = w * s;
        g.beginPath(); g.moveTo((x0 + ox) * s, (y0 + oy) * s); g.quadraticCurveTo((c1[0] + ox) * s, (c1[1] + oy) * s, (bx + ox) * s, (by + oy) * s); g.stroke();
      }
      g.globalAlpha = 1;
    }
    g.fillStyle = C(t.joint, 0.5); g.fillRect(T * s - 0.3 * s, 0, 0.6 * s, n); g.fillRect(0, T * s - 0.3 * s, n, 0.6 * s);
    seamsAt(t.rep, 0.8, t.seam, false);
  } else if (t.gen === 'parquet') {
    const rowH = 10, len = 40, rows = Math.round(t.rep / rowH);
    for (let j = 0; j < rows; j++) {
      const off = (r() * 4 | 0) * 10;
      for (let x = -len; x < t.rep + len; x += len) {
        const x0 = x + off, v = r();
        for (const ox of [0, x0 + len > t.rep ? -t.rep : 0]) {
          if (ox === 0 && x0 >= t.rep) continue;
          const px = (x0 + ox) * s, py = j * rowH * s, pw = len * s, ph = rowH * s;
          g.fillStyle = C(mix(t.base, t.tint, v), 0.8 + v * 0.06); g.fillRect(px, py, pw, ph);
          if (!H) for (let q = 0; q < 4; q++) { g.fillStyle = `rgba(40,22,10,${0.06 + r() * 0.08})`; g.fillRect(px, py + (1 + r() * (rowH - 2)) * s, pw, (0.3 + r() * 0.5) * s); }
          g.fillStyle = C(t.joint, 0.3); g.fillRect(px - 0.35 * s, py, 0.7 * s, ph);
        }
      }
      g.fillStyle = C(t.joint, 0.3); g.fillRect(0, j * rowH * s - 0.35 * s, n, 0.7 * s);
    }
  } else if (t.gen === 'wainscot') {          // (a wall's picture, its foot at the bottom: stretched up the whole wall)
    const rail = n * 0.6;
    g.fillStyle = C(t.base, 0.7); g.fillRect(0, 0, n, rail);
    if (!H) {                                 // wallpaper: rows of faint diamonds
      g.fillStyle = 'rgba(255,225,170,.09)';
      for (let row = 0, y = 7 * s; y < rail; row++, y += 14 * s) for (let x = 0; x < n; x += 16 * s) {
        const cx = x + (row % 2 ? 8 * s : 0), w = 3.2 * s;
        g.beginPath(); g.moveTo(cx, y - w * 1.4); g.lineTo(cx + w, y); g.lineTo(cx, y + w * 1.4); g.lineTo(cx - w, y); g.closePath(); g.fill();
      }
    }
    g.fillStyle = C(t.tint, 0.85); g.fillRect(0, rail, n, n - rail);
    const fw = n / 2;
    for (let i = 0; i < 2; i++) { g.strokeStyle = C(t.seam, 0.4); g.lineWidth = 2.2 * s; g.strokeRect(i * fw + fw * 0.1, rail + (n - rail) * 0.16, fw * 0.8, (n - rail) * 0.58); }
    g.fillStyle = C(t.trim || '#d4ac5c', 1); g.fillRect(0, rail - 2.2 * s, n, 3.2 * s);
    g.fillStyle = C(t.seam, 0.3); g.fillRect(0, n - 6 * s, n, 6 * s);
  } else if (t.gen === 'tiles') {
    const T = t.rep / 2;
    for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) { g.fillStyle = C(mix(t.base, t.tint, r() * 0.8), 0.82 + r() * 0.04); g.fillRect(i * T * s, j * T * s, T * s, T * s); }
    if (!H) for (let k = 0; k < 14; k++) { g.strokeStyle = `rgba(90,100,115,${0.03 + r() * 0.05})`; g.lineWidth = (0.3 + r() * 0.6) * s; g.beginPath(); const x = r() * n, y = r() * n, a = r() * 6.3, l = (4 + r() * 18) * s; g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke(); }
    g.fillStyle = C(t.joint, 0.55); g.fillRect(T * s - 0.4 * s, 0, 0.8 * s, n); g.fillRect(0, T * s - 0.4 * s, n, 0.8 * s);
    seamsAt(t.rep, 1.6, t.seam, true); bolts(t.rep, 2.5);
  } else if (t.gen === 'tread') {
    const step = 10;
    for (let y = 0; y < t.rep; y += step) for (let x = 0; x < t.rep; x += step) {
      const a = ((x + y) / step) % 2 ? 0.6 : -0.6;
      g.save(); g.translate((x + step / 2) * s, (y + step / 2) * s); g.rotate(a);
      g.fillStyle = C(t.joint, 0.45); g.beginPath(); g.ellipse(0.5 * s, 0.6 * s, 4.2 * s, 1.1 * s, 0, 0, 7); g.fill();
      g.fillStyle = C(mix(t.base, '#ffffff', 0.35), 1); g.beginPath(); g.ellipse(0, 0, 4.2 * s, 1.1 * s, 0, 0, 7); g.fill();
      g.restore();
    }
    seamsAt(t.rep, 1.8, t.seam, true); bolts(t.rep / 2, 1.8);
  } else if (t.gen === 'hex') {
    const nx = 7, ny = 4, w = t.rep / nx, hh = t.rep / ny, R = hh / 3;   // a hexagon grid that repeats exactly over rep (barely stretched)
    const hexAt = (cx, cy) => { g.beginPath(); for (let k = 0; k < 6; k++) { const a = Math.PI / 6 + k * Math.PI / 3; g.lineTo((cx + Math.cos(a) * R * 0.94 * (w / (Math.sqrt(3) * R))) * s, (cy + Math.sin(a) * R * 0.94) * s); } g.closePath(); };
    g.fillStyle = C(t.joint, 0.35); g.fillRect(0, 0, n, n);
    for (let j = -1; j <= ny * 2; j++) for (let i = -1; i <= nx; i++) {
      const cx = i * w + (j % 2 ? w / 2 : 0), cy = j * hh / 2 * 1.0;
      hexAt(cx, cy); g.fillStyle = C(mix(t.base, t.tint, r() * 0.9), 0.85); g.fill();
    }
  } else if (t.gen === 'panels') {
    for (let k = 0; k < 3; k++) { const x = r() * (t.rep - 30), y = r() * (t.rep - 20); g.strokeStyle = C(t.joint, 0.55); g.lineWidth = 0.8 * s; g.strokeRect(x * s, y * s, (14 + r() * 16) * s, (10 + r() * 10) * s); }
    g.fillStyle = C(mix(t.base, t.tint, 0.5), 0.8); g.fillRect(t.rep / 2 * s, 0, t.rep / 2 * s, t.rep / 2 * s); g.fillRect(0, t.rep / 2 * s, t.rep / 2 * s, t.rep / 2 * s);
    g.fillStyle = C(t.joint, 0.5); g.fillRect(t.rep / 2 * s - 0.4 * s, 0, 0.8 * s, n); g.fillRect(0, t.rep / 2 * s - 0.4 * s, n, 0.8 * s);
    seamsAt(t.rep, 1.8, t.seam, true);
  } else if (t.gen === 'wall') {
    g.fillStyle = C(t.seam, 0.3);
    for (let x = 0; x <= t.rep; x += t.rep / 2) g.fillRect(x * s - 0.7 * s, 0, 1.4 * s, n);
    g.fillRect(0, n * 0.62, n, 1.2 * s);
  }
  if (mode === 'col' && t.grain) grain(g, n, t.grain, seed + 7);
}
function heightToNormal(hc, k = 2.2) {  // a height picture as a normal map (its slopes, Sobel)
  const n = hc.width, g = hc.getContext('2d'), src = g.getImageData(0, 0, n, n).data, out = g.createImageData(n, n), d = out.data;
  const at = (x, y) => src[(((y + n) % n) * n + ((x + n) % n)) * 4] / 255;
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const dx = (at(x + 1, y - 1) + 2 * at(x + 1, y) + at(x + 1, y + 1)) - (at(x - 1, y - 1) + 2 * at(x - 1, y) + at(x - 1, y + 1));
    const dy = (at(x - 1, y + 1) + 2 * at(x, y + 1) + at(x + 1, y + 1)) - (at(x - 1, y - 1) + 2 * at(x, y - 1) + at(x + 1, y - 1));
    let nx = -dx * k, ny = dy * k, nz = 1; const l = Math.hypot(nx, ny, nz); nx /= l; ny /= l; nz /= l;
    const i = (y * n + x) * 4; d[i] = (nx * 0.5 + 0.5) * 255; d[i + 1] = (ny * 0.5 + 0.5) * 255; d[i + 2] = (nz * 0.5 + 0.5) * 255; d[i + 3] = 255;
  }
  const c = cvs(n, n); c.getContext('2d').putImageData(out, 0, 0); return c;
}
function floorMaps(part, Q) {           // a floor material's picture and normal map (kept by what they look like), and what shines in it
  const t = part.tex, n = Q.tex, key = 'floor|' + JSON.stringify(t) + '|' + n, seed = hash(key);
  const map = texture(key, () => { const c = cvs(n, n); paintFloor(c.getContext('2d'), n, t, 'col', seed); return c; });
  const normal = Q.normals ? texture(key + '|n', () => { const m = Math.min(512, n), c = cvs(m, m); paintFloor(c.getContext('2d'), m, t, 'h', seed); return heightToNormal(c); }, { data: true }) : null;
  const glow = part.glow ? texture(key + '|e', () => { const m = Math.min(512, n), c = cvs(m, m); paintFloor(c.getContext('2d'), m, t, 'e', seed); return c; }) : null;
  return { map, normal, glow };
}
// the window's sunny patches on the playfield (board-wide; white: full sun): two windows of three by two panes, their light slanting
// across the floor from the left wall, as in the painted lab
export function sunMask(kind) {
  if (!kind) return null;
  return texture('mask|' + kind, () => {
    const w = 128, h = 256, c = cvs(w, h), g = c.getContext('2d');
    g.fillStyle = '#000'; g.fillRect(0, 0, w, h);
    g.filter = 'blur(2.5px)'; g.fillStyle = '#fff';
    for (const [y0, len] of [[0.04, 0.36], [0.53, 0.3]]) {
      for (let row = 0; row < 3; row++) for (let col = 0; col < 2; col++) {
        const pw = 0.21, ph = len / 3, x = 0.02 + col * (pw + 0.035), y = y0 + row * ph, sk = 0.42;   // sk: how far the light slants (across, per unit down)
        g.beginPath();
        g.moveTo((x + (y - y0) * sk) * w, y * h); g.lineTo((x + pw + (y - y0) * sk) * w, y * h);
        g.lineTo((x + pw + (y + ph * 0.86 - y0) * sk) * w, (y + ph * 0.86) * h); g.lineTo((x + (y + ph * 0.86 - y0) * sk) * w, (y + ph * 0.86) * h);
        g.closePath(); g.fill();
      }
    }
    return c;
  }, { data: true, clamp: true });
}
// decals: spray-paint marks (512 px square, see-through round them). Exported: the lab's customizing screen (showroom.mjs) shows
// the same pictures in its inventory and under a decal being placed
export function paintDecal(art, col, seed) {
  const n = 512, c = cvs(n, n), g = c.getContext('2d'), r = rng(seed);
  g.fillStyle = col; g.strokeStyle = col; g.lineCap = 'round'; g.lineJoin = 'round';
  g.shadowColor = col; g.shadowBlur = 10;
  const drips = (x, y, k) => { for (let i = 0; i < k; i++) { const dx = x + (r() - 0.5) * 120, l = 20 + r() * 70; g.lineWidth = 5 + r() * 6; g.beginPath(); g.moveTo(dx, y); g.lineTo(dx, y + l); g.stroke(); g.beginPath(); g.arc(dx, y + l, g.lineWidth * 0.7, 0, 7); g.fill(); } };
  if (art === 'splat') {
    g.beginPath();
    for (let k = 0; k <= 26; k++) { const a = k / 26 * Math.PI * 2, rr = 95 + (k % 2 ? 40 : 0) * r() + r() * 30; g.lineTo(256 + Math.cos(a) * rr, 256 + Math.sin(a) * rr); }
    g.closePath(); g.fill();
    for (let k = 0; k < 22; k++) { const a = r() * 6.3, d = 150 + r() * 90, rr = 4 + r() * 16; g.beginPath(); g.arc(256 + Math.cos(a) * d, 256 + Math.sin(a) * d, rr, 0, 7); g.fill(); }
    for (let k = 0; k < 6; k++) { const a = r() * 6.3; g.lineWidth = 8 + r() * 10; g.beginPath(); g.moveTo(256 + Math.cos(a) * 110, 256 + Math.sin(a) * 110); g.lineTo(256 + Math.cos(a) * (170 + r() * 60), 256 + Math.sin(a) * (170 + r() * 60)); g.stroke(); }
  } else if (art === 'crown') {
    g.lineWidth = 26; g.beginPath(); g.moveTo(90, 330); g.lineTo(70, 150); g.lineTo(180, 240); g.lineTo(256, 110); g.lineTo(332, 240); g.lineTo(442, 150); g.lineTo(422, 330); g.closePath(); g.stroke();
    g.lineWidth = 22; g.beginPath(); g.moveTo(100, 380); g.lineTo(412, 380); g.stroke(); drips(256, 392, 4);
  } else if (art === 'slashes') {
    for (let k = 0; k < 3; k++) { g.lineWidth = k === 2 ? 22 : 42; g.beginPath(); g.moveTo(60 + k * 70, 440); g.lineTo(300 + k * 70, 90); g.stroke(); }
    drips(160, 440, 3);
  } else if (art === 'arrow') {
    g.beginPath(); g.moveTo(256, 50); g.lineTo(440, 250); g.lineTo(330, 250); g.lineTo(330, 460); g.lineTo(182, 460); g.lineTo(182, 250); g.lineTo(72, 250); g.closePath(); g.fill();
  } else if (art === 'hazard') {
    g.shadowBlur = 0; g.fillStyle = '#141a24'; g.beginPath(); g.moveTo(256, 30); g.lineTo(490, 450); g.lineTo(22, 450); g.closePath(); g.fill();
    g.fillStyle = col; g.beginPath(); g.moveTo(256, 92); g.lineTo(436, 418); g.lineTo(76, 418); g.closePath(); g.fill();
    g.fillStyle = '#141a24'; g.fillRect(236, 180, 40, 150); g.beginPath(); g.arc(256, 372, 24, 0, 7); g.fill();
  } else if (art === 'trefoil') {
    g.shadowBlur = 0; g.fillStyle = '#141a24'; g.beginPath(); g.arc(256, 256, 240, 0, 7); g.fill(); g.fillStyle = col; g.beginPath(); g.arc(256, 256, 220, 0, 7); g.fill();
    g.fillStyle = '#141a24'; g.beginPath(); g.arc(256, 256, 34, 0, 7); g.fill();
    for (let k = 0; k < 3; k++) { const a = -Math.PI / 2 + k * Math.PI * 2 / 3; g.beginPath(); g.moveTo(256 + Math.cos(a - 0.52) * 60, 256 + Math.sin(a - 0.52) * 60); g.arc(256, 256, 190, a - 0.52, a + 0.52); g.arc(256, 256, 60, a + 0.52, a - 0.52, true); g.fill(); }
  }
  // a little worn, as paint on a floor that's walked on
  g.globalCompositeOperation = 'destination-out'; g.shadowBlur = 0;
  for (let k = 0; k < 900; k++) { g.fillStyle = `rgba(0,0,0,${0.15 + r() * 0.5})`; g.fillRect(r() * n, r() * n, 1 + r() * 3, 1 + r() * 3); }
  return c;
}
// banners: a sign's picture, 8 px to a board unit (exported, as paintDecal)
export function paintBanner(b) {
  const k = 8, w = Math.round(b.w * k), h = Math.round(b.h * k), c = cvs(w, h), g = c.getContext('2d');
  g.fillStyle = b.bg || '#141a24'; g.fillRect(0, 0, w, h);
  const font = (px, wt = 900) => `${wt} ${px}px 'Drip', 'Knewave', 'Barlow Condensed', 'Arial Narrow', system-ui, sans-serif`;
  g.textAlign = 'center'; g.textBaseline = 'middle';
  if (b.art === 'logo') {
    g.strokeStyle = 'rgba(255,255,255,.18)'; g.lineWidth = 6; g.strokeRect(10, 10, w - 20, h - 20);
    g.font = font(h * 0.56); g.lineWidth = h * 0.08; g.strokeStyle = '#ffffff'; g.fillStyle = b.col;
    g.strokeText('BAD CHEMISTRY', w / 2, h * 0.54); g.fillText('BAD CHEMISTRY', w / 2, h * 0.54);
  } else if (b.art === 'neon') {
    g.font = font(h * 0.62); g.shadowColor = b.col; g.shadowBlur = h * 0.18; g.fillStyle = '#ffffff';
    for (let i = 0; i < 3; i++) g.fillText(b.text, w / 2, h * 0.54);
    g.shadowBlur = 0; g.strokeStyle = b.col; g.lineWidth = 6; g.strokeRect(14, 14, w - 28, h - 28);
  } else {
    g.font = font(h * 0.6); g.fillStyle = b.col; g.fillText(b.text || b.name || '', w / 2, h * 0.54);
  }
  return c;
}

// ---------------------------------------------------------------- geometry helpers (board units in, the scene's axes out)
function floorQuad(x0, x1, y0, y1, z, uv) {   // a flat rectangle on the floor, facing up; uv(x, y) gives each corner's picture point
  const g = new BufferGeometry(), P = [[x0, y0], [x1, y0], [x1, y1], [x0, y1]];
  g.setAttribute('position', new BufferAttribute(new Float32Array(P.flatMap(([x, y]) => [x, z, y])), 3));
  g.setAttribute('normal', new BufferAttribute(new Float32Array([0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0]), 3));
  g.setAttribute('uv', new BufferAttribute(new Float32Array(P.flatMap(([x, y]) => uv(x, y))), 2));
  g.setIndex([0, 3, 1, 1, 3, 2]);
  return g;
}
function boxAt(x0, x1, y0, y1, z0, z1, mat) {
  const m = new Mesh(new BoxGeometry(x1 - x0, z1 - z0, y1 - y0), mat);
  m.position.set((x0 + x1) / 2, (z0 + z1) / 2, (y0 + y1) / 2);
  return m;
}
const _m4 = new Matrix4(), _q = new Quaternion(), _p = new Vector3(), _s = new Vector3(), _e = new Euler();
function instanced(geo, mat, list) {    // one draw for many: list of [x, y, z (board, the box's middle), sx, sy (up), sz, yaw]
  const im = new InstancedMesh(geo, mat, Math.max(1, list.length));
  list.forEach((b, i) => { _q.setFromEuler(_e.set(0, -(b[6] || 0) * D2R, 0)); im.setMatrixAt(i, _m4.compose(_p.set(b[0], b[2], b[1]), _q, _s.set(b[3], b[4], b[5]))); });
  im.count = list.length; im.instanceMatrix.needsUpdate = true; im.computeBoundingSphere();
  return im;
}

// the lamps' glow: one point each, world-sized, light added onto what's behind
const GLOW_V = `attribute vec3 color; attribute float size; varying vec3 vC; uniform float uHalf;
void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); vC = color; gl_Position = projectionMatrix * mv; gl_PointSize = size * projectionMatrix[1][1] * uHalf / max(1.0, -mv.z); }`;
const GLOW_F = `varying vec3 vC; uniform float uK;
void main() { vec2 d = gl_PointCoord * 2.0 - 1.0; float r = dot(d, d); if (r > 1.0) discard; float a = exp(-r * 4.2) * (1.0 - r); gl_FragColor = vec4(vC * a * uK, 0.0); }`;
// a light tube's glow: a flat card lying on it, light added round its length (vT: board units from its middle, along and across; its
// half length and reach), tight against the tube and spreading softly
const TUBE_V = `attribute vec3 color; attribute vec4 tube; varying vec3 vC; varying vec4 vT;
void main() { vC = color; vT = tube; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;
const TUBE_F = `varying vec3 vC; varying vec4 vT; uniform float uK;
void main() { float d = length(vec2(max(0.0, abs(vT.x) - vT.z), vT.y)), r = d / vT.w; if (r > 1.0) discard;
  float a = (0.95 * exp(-d * d * 0.12) + 0.5 * exp(-d * 0.3)) * (1.0 - r * r); gl_FragColor = vec4(vC * a * uK, 0.0); }`;
// list: [x, y, z, colour, half its length, its way (0 across the board, 1 down it), how far its glow reaches]: one geometry
function tubeGlows(list) {
  const P = [], C = [], T = [], I = [];
  list.forEach(([x, y, z, col, hl, down, R], k) => {
    const c = lin(col);
    for (const [a, b] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const u = a * (hl + R), v = b * R; P.push(x + (down ? v : u), z, y + (down ? u : v)); C.push(...c); T.push(u, v, hl, R); }
    I.push(k * 4, k * 4 + 1, k * 4 + 2, k * 4, k * 4 + 2, k * 4 + 3);
  });
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setAttribute('color', new BufferAttribute(new Float32Array(C), 3)); g.setAttribute('tube', new BufferAttribute(new Float32Array(T), 4)); g.setIndex(I);
  return g;
}
// the light the lamps throw on the floor: each lamp a soft round of its colour (a tube: a soft band along it). The lamps never move, so it is worked out once, here,
// into a picture of the room's floor (poolMap, POOL_STEP board units a pixel), and drawn by looking it up: one look a pixel, not
// one sum over every lamp (which, over the whole screen every frame, was half of what the room cost a phone to draw)
const POOL_STEP = 2;
const POOL_V = `varying vec2 vF; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vF = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }`;
// (on the playfield itself the floor's own material looks them up: FLOORLIT)
const POOL_F = `uniform sampler2D uL; uniform vec4 uR; varying vec2 vF;
void main() { vec3 e = texture2D(uL, (vF - uR.xy) / uR.zw).rgb; gl_FragColor = vec4(e * (0.3 + 0.5 * e), 0.0); }`;   // (its edges kept deep in colour)
// the pools' light over rect {x, y, w, h} (board units): each lamp [x, y, z, colour, reach, glow, half its size across, down] a round of its
// colour (or a band round its length), k strong, fading to nothing at its reach; where they overlap they add up, and the sum is toned so it never burns white
function poolMap(lamps, k, rect) {
  const nx = Math.ceil(rect.w / POOL_STEP), ny = Math.ceil(rect.h / POOL_STEP), e = new Float32Array(nx * ny * 3);
  for (const [lx, ly, , col, R, , hx = 0, hy = 0] of lamps) {
    const c = lin(col), i0 = Math.max(0, Math.floor((lx - hx - R - rect.x) / POOL_STEP)), i1 = Math.min(nx - 1, Math.ceil((lx + hx + R - rect.x) / POOL_STEP));
    const j0 = Math.max(0, Math.floor((ly - hy - R - rect.y) / POOL_STEP)), j1 = Math.min(ny - 1, Math.ceil((ly + hy + R - rect.y) / POOL_STEP));
    for (let j = j0; j <= j1; j++) for (let i = i0; i <= i1; i++) {
      const dx = Math.max(0, Math.abs(rect.x + (i + 0.5) * POOL_STEP - lx) - hx) / R, dy = Math.max(0, Math.abs(rect.y + (j + 0.5) * POOL_STEP - ly) - hy) / R, r = dx * dx + dy * dy;
      if (r >= 1) continue;
      const q = 1 - Math.sqrt(r), f = (0.45 * (1 - r) * (1 - r) + 0.55 * q * q * q) * k, at = (j * nx + i) * 3;
      e[at] += c[0] * f; e[at + 1] += c[1] * f; e[at + 2] += c[2] * f;
    }
  }
  const d = new Uint16Array(nx * ny * 4), one = DataUtils.toHalfFloat(1);
  for (let p = 0; p < nx * ny; p++) { for (let q = 0; q < 3; q++) d[p * 4 + q] = DataUtils.toHalfFloat(1 - Math.exp(-e[p * 3 + q])); d[p * 4 + 3] = one; }
  const t = new DataTexture(d, nx, ny, RGBAFormat, HalfFloatType);   // (row 0 is rect's far edge: uv 0 at rect.x, rect.y)
  t.colorSpace = NoColorSpace; t.minFilter = t.magFilter = LinearFilter; t.wrapS = t.wrapT = ClampToEdgeWrapping; t.generateMipmaps = false; t.needsUpdate = true;
  return { tex: t, size: [nx * POOL_STEP, ny * POOL_STEP] };
}
function rects(list, z) {               // flat rectangles [x0, x1, y0, y1] on the floor at height z, facing up: one geometry
  const P = [], N = [], I = [];
  list.forEach(([x0, x1, y0, y1], k) => {
    P.push(x0, z, y0, x1, z, y0, x1, z, y1, x0, z, y1); N.push(0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0);
    I.push(k * 4, k * 4 + 3, k * 4 + 1, k * 4 + 1, k * 4 + 3, k * 4 + 2);
  });
  const g = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setAttribute('normal', new BufferAttribute(new Float32Array(N), 3)); g.setIndex(I);
  return g;
}

// A painted floor is shown as it was drawn: the Lab Day light brightens a surface by about 1 / PAINTED (measured on a row of greys, which
// come out within a few levels of the picture's), so its picture is darkened by that first, and made less rich by as much as POP makes
// everything richer. Other lighting moods then tint and dim it as they do the rest of the room.
const PAINTED = 0.6;
const GROUNDED = 0.7;   // the ground round it, if it is a picture: a shade darker than it was drawn, so the playfield stands out
const SHADE = [[-3, 0.78], [3, 0.6], [9, 0.4], [18, 0.2], [30, 0.07], [44, 0]];   // the arena's shadow on it
const asDrawn = sh => {
  sh.fragmentShader = sh.fragmentShader.replace('#include <map_fragment>', `#include <map_fragment>
{ float pl = dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722)); diffuseColor.rgb = mix(vec3(pl), diffuseColor.rgb, ${(1 / POP).toFixed(4)}); }`);
};

// The lights on the playfield (LFArenaKit's LIGHTS): none of it is in a floor's picture, it is worked out here from where the lights
// are, so the same floor goes with any lights. Each lamp overhead is a short tube hung over the board, seen again in the floor as
// in any polished one: brightest where the floor, taken as a mirror, would show it to the eye, spread round there by how rough the
// floor is (a tight core and a wide soft one), drawn out down the board along the tube. So it slides over the floor as the eye moves,
// as a shine does. What the floor's picture shows breaks it up: its pale worn patches shine more, its pits and cracks less. The tubes
// along the walls come from the pools' picture (poolMap). Both light the floor's own colour a little too.
// EYE: where it is seen from (the scene's axes): the camera's place each frame, the battle's own when the floor is drawn from
// straight above into its picture (arena3d.mjs: roomBake).
export const EYE = { value: new Vector3(200, 1700, 560) };
const OVER = 10, LAMPZ = 320;           // how many lamps overhead there may be, and how high they hang
const FLOORLIT = /* glsl */`
uniform vec3 uLfEye; uniform sampler2D uLfPool; uniform vec4 uLfPoolR; uniform vec3 uLfWash; uniform float uLfDay; uniform vec4 uLfFl;   // uLfDay: how much of the room's own light the floor shows (1 by day); uLfFl: gloss, the floor's average paleness, its length, how strongly the pools light it
uniform int uLfN; uniform vec3 uLfA[${OVER}]; uniform vec3 uLfB[${OVER}]; uniform vec3 uLfC[${OVER}]; uniform vec4 uLfS[${OVER}];   // each lamp: its two ends, its colour, how tight its core and its halo are, how strong its halo is and how much it lights the floor
float lfHash(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float lfNoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f); return mix(mix(lfHash(i), lfHash(i + vec2(1.0, 0.0)), f.x), mix(lfHash(i + vec2(0.0, 1.0)), lfHash(i + vec2(1.0, 1.0)), f.x), f.y); }
vec2 lfMirror(vec3 l) { return uLfEye.xz + (l.xz - uLfEye.xz) * (uLfEye.y / (uLfEye.y + l.y)); }   // where in the floor the eye sees l
vec3 lfFloor(vec3 alb, vec3 p) {
  float pale = clamp(dot(alb, vec3(0.2126, 0.7152, 0.0722)) / uLfFl.y, 0.0, 2.2);          // 1: as pale as the floor is on average
  float grainy = 0.6 + 0.8 * (0.4 * lfNoise(p.xz * vec2(0.24, 0.03)) + 0.35 * lfNoise(p.xz * vec2(0.06, 0.045) + 7.0) + 0.25 * lfNoise(p.xz * vec2(0.9, 0.22)));   // trowelled: streaks that run down the board, worn unevenly
  float shine = mix(0.2, 1.0, smoothstep(0.5, 1.05, pale)) * (0.6 + 0.45 * pale) * grainy;
  vec3 pool = texture2D(uLfPool, (p.xz - uLfPoolR.xy) / uLfPoolR.zw).rgb;
  vec3 spec = pool * shine * 0.16, diff = uLfWash + pool * uLfFl.w;
  vec3 v = normalize(uLfEye - p);
  for (int i = 0; i < ${OVER}; i++) {
    if (i >= uLfN) break;
    vec2 a = lfMirror(uLfA[i]), ab = lfMirror(uLfB[i]) - a;
    float t = clamp(dot(p.xz - a, ab) / max(dot(ab, ab), 0.001), 0.0, 1.0);
    vec3 h = normalize(normalize(mix(uLfA[i], uLfB[i], t) - p) + v);
    float q = dot(h.xz, h.xz) / max(0.02, h.y * h.y), fade = 1.0 - t;
    float core = exp(-q * uLfS[i].x * (1.0 - 0.6 * t)) * mix(0.1, 1.0, fade * fade), halo = exp(-q * uLfS[i].y) * mix(0.4, 1.0, fade);
    core *= (1.0 - 0.45 * uLfS[i].z) * shine;
    float big = max(uLfC[i].r, max(uLfC[i].g, uLfC[i].b));
    spec += uLfC[i] * (core + halo * uLfS[i].z * 0.4 * mix(1.0, shine, 0.7)) + vec3(0.22 * big * big * core * core);   // (its very middle nearly white)
    diff += uLfC[i] * halo * uLfS[i].w;
  }
  return alb * diff + spec * uLfFl.x;
}
`;
const LIGHTEN = /* glsl */`{
  vec2 o = min(vLfW.xz, vec2(400.0, uLfFl.z) - vLfW.xz);      // a little darker right against the walls, where less light gets in
  gl_FragColor.rgb = (gl_FragColor.rgb * uLfDay + lfFloor(diffuseColor.rgb, vLfW)) * (1.0 - 0.42 * exp(-max(0.0, min(o.x, o.y)) / 5.0));
}
#include <tonemapping_fragment>`;
// a material lying on the playfield, lit by them. u: the uniforms (makeRoom: lights); painted: shown as it was drawn
const floorLit = (u, painted) => ({
  onBeforeCompile: sh => {
    if (painted) asDrawn(sh);
    Object.assign(sh.uniforms, u);
    sh.fragmentShader = sh.fragmentShader.replace('void main() {', FLOORLIT + 'void main() {').replace('#include <tonemapping_fragment>', LIGHTEN);
  },
  customProgramCacheKey: () => 'floorlit|' + !!painted
});

// The railing's glass: a clear pane with a polished edge. What makes glass read as glass is worked out for each point of it: how much it
// mirrors by how flat the eye meets it (Fresnel: the side walls, seen almost edge on, far more than the far one), the light tube at
// its foot seen again in it where a mirror would show it, a soft sheen across it, and its cut top edge: sea green, bright along both
// corners, carrying some of the tube's light up through the pane. Each pane knows its own tube by its colour (the instance's).
const GLASS_T = 2.4;                    // how thick a pane is
const GLASS_V = /* glsl */`
varying vec3 vW; varying vec3 vN; varying vec3 vP; varying vec3 vS; varying vec3 vT;
void main() {
  vS = vec3(length(instanceMatrix[0].xyz), length(instanceMatrix[1].xyz), length(instanceMatrix[2].xyz)); vP = position * vS; vN = normal; vT = instanceColor;
  vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w;
}`;
const GLASS_F = /* glsl */`
uniform vec3 uCol, uSky; uniform vec4 uG;   // uG: how strongly the room lights it, how bright its tubes are, how far in front of it they lie, how much of its length they take
varying vec3 vW; varying vec3 vN; varying vec3 vP; varying vec3 vS; varying vec3 vT;
vec3 shown(vec3 c) {
#ifdef TONE_MAPPING
  c = toneMapping(c);
#endif
  return linearToOutputTexel(vec4(c, 1.0)).rgb;
}
void main() {
  bool side = vS.z > vS.x;                  // a side wall's pane runs down the board, an end wall's across it
  float u = side ? vP.z : vP.x, len = side ? vS.z : vS.x, h = vP.y + 0.5 * vS.y, up = h / vS.y, where = side ? vW.z : vW.x;
  vec3 tube = mix(vT, vec3(1.0), 0.2) * uG.y;
  float on = 1.0 - smoothstep(0.0, 9.0, abs(u) - 0.5 * uG.w * len);   // 1 over the tube, less past its ends
  if (vN.y > 0.5 || abs(side ? vN.z : vN.x) > 0.5) {                 // its cut edges
    float a = abs(side ? vP.x : vP.z) / (side ? vS.x : vS.z) * 2.0, rim = smoothstep(0.5, 0.95, a);
    float run = 0.5 + 0.5 * sin(where * 0.045 + 1.3) * sin(where * 0.017);   // the room's lights slide along it
    vec3 c = mix(uCol * (0.55 + 0.35 * run), uSky * (0.75 + 0.45 * run), rim * 0.85) * uG.x + tube * on * mix(0.12, 0.07, rim);
    gl_FragColor = vec4(shown(c) * 0.94, 0.94);
    return;
  }
  vec3 v = normalize(cameraPosition - vW), r = reflect(-v, vN);
  float f = 0.04 + 0.96 * pow(1.0 - clamp(dot(vN, v), 0.0, 1.0), 5.0);
  // the tube at its foot, where the pane mirrors it: the ray off the pane, followed down to the tube's height
  float t = (h + 0.4) / max(0.05, -r.y), off = abs(side ? r.x : r.z) * t - uG.z, along = max(0.0, abs(u + (side ? r.z : r.x) * t) - 0.5 * uG.w * len);
  float q = off * off + along * along;
  vec3 mir = tube * (1.5 * exp(-q / 1.6) + 0.2 * exp(-q / 20.0));
  // a soft sheen: the room's bright side in it, in slanted bands, each pane a little different
  float b = where + h * (side ? 1.1 : 1.5), sheen = smoothstep(0.35, 1.0, sin(b * 0.058 + 0.6)) * 0.75 + smoothstep(0.8, 1.0, sin(b * 0.21 + 2.0)) * 0.35;
  vec3 spec = mir * min(1.0, 0.25 + 1.6 * f) + uSky * uG.x * (f * 0.1 + sheen * (0.07 + 0.2 * f)) * (0.35 + 0.65 * up);
  // what it holds back of what is behind it: a little sea green, more where it is met flat, along its foot and by the posts
  float frame = exp(-h / 1.6) + exp(-(0.5 * len - abs(u)) / 1.4);
  float body = clamp(0.13 + 0.3 * f + 0.22 * frame, 0.0, 0.7);
  gl_FragColor = vec4(shown(uCol * (0.5 + 0.2 * up) * uG.x) * body + shown(spec), body);
}`;

// ---------------------------------------------------------------- the room
export function makeRoom(o = {}) {
  const group = new Group(); group.name = 'room';
  const bake = new Group(); bake.name = 'room:bake';
  const live = new Group(); live.name = 'room:live';
  group.add(bake, live);
  // how much of the room's light reaches past the walls (a lighting's room: 1, all of it; night leaves the room in the dark): on every
  // material of the room, what shines by itself left as it is
  const DIM = { value: 1 }, dimmed = new WeakSet();
  const dim = m => {
    if (!m || !m.isMeshStandardMaterial || dimmed.has(m)) return m;
    dimmed.add(m);
    const prev = m.onBeforeCompile, key = m.customProgramCacheKey();
    m.onBeforeCompile = (sh, r) => {
      prev.call(m, sh, r); sh.uniforms.uLfDim = DIM; sh.uniforms.uLfDimH = U.uLfFl;
      sh.fragmentShader = sh.fragmentShader.replace('void main() {', 'uniform float uLfDim; uniform vec4 uLfDimH;\nvoid main() {').replace('#include <opaque_fragment>', `{
  vec2 o = max(-vLfW.xz, vLfW.xz - vec2(400.0, uLfDimH.z));      // how far past the playfield
  outgoingLight = totalEmissiveRadiance + (outgoingLight - totalEmissiveRadiance) * mix(1.0, uLfDim, smoothstep(11.0, 17.0, max(o.x, o.y)));
}
#include <opaque_fragment>`);
    };
    m.customProgramCacheKey = () => key + '|dim';
    return m;
  };
  const litFn = m => (o.lit || (x => x))(dim(m));
  const templates = new Map();          // asset id + its metadata: the loaded model
  let layoutPic = null, layoutTex = null; // a painted floor's picture, loaded (null: none, or it can't be had), and its texture
  let groundPic = null, groundTex = null; // the same for the ground round it (LFArenaKit addGrounds)
  let aroundPic = null, aroundTex = null; // and for the one big picture laid on it
  let spec = null, W = 400, H = 800, Q = null, made = [], ticks = [], counts = null, glow = null, pool = null, errors = [], version = 0;
  // the playfield's lights as its materials read them (FLOORLIT): set with each room (setLights)
  const none = new DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); none.needsUpdate = true;
  const V3 = () => Array.from({ length: OVER }, () => new Vector3());
  const U = { uLfEye: EYE, uLfPool: { value: none }, uLfPoolR: { value: new Vector4(0, 0, 1, 1) }, uLfWash: { value: new Vector3() }, uLfDay: { value: 1 }, uLfFl: { value: new Vector4(0.3, 0.1, 800, 1) }, uLfN: { value: 0 },
    uLfA: { value: V3() }, uLfB: { value: V3() }, uLfC: { value: V3() }, uLfS: { value: Array.from({ length: OVER }, () => new Vector4()) } };
  const own = [];                         // geometries and materials to let go when the room is rebuilt (not the kept pictures)
  const worn = [];                        // the last room's materials, till this one has been drawn (drawn): three lets a shader go with the last material that uses it, and a room built again at another length (the Sandbox's is shorter than a match's) would have each of them built over
  const keep = x => { own.push(x); return x; };
  // env: how much of the room's reflections it shows (floors less, so they don't wash out: the scene's reflections are tuned for the
  // glossy models, and only a material with its own envMap takes its own strength)
  const envTex = () => (typeof o.env === 'function' ? o.env() : o.env) || null;
  const std = (p, extra = {}) => litFn(keep(new MeshStandardMaterial(Object.assign({ color: srgb(p.col || p.base || '#cccccc'), roughness: p.rough == null ? 0.6 : p.rough, metalness: p.metal == null ? 0.1 : p.metal },
    p.env != null && envTex() ? { envMap: envTex(), envMapIntensity: p.env } : {}, extra))));
  const add = (g, m, cast = true) => { m.castShadow = cast && Q.shadows; m.receiveShadow = true; g.add(m); return m; };
  const lamp = (col, k) => keep(new MeshBasicMaterial({ color: srgb(col).multiplyScalar(k), toneMapped: false }));

  function clear() {
    for (const g of [bake, live]) while (g.children.length) g.remove(g.children[0]);
    for (const x of own.splice(0)) if (x.isMaterial) worn.push(x); else if (x.dispose) x.dispose();
    made = []; ticks = []; hull = lid = null; stands = []; glow = pool = layoutTex = groundTex = aroundTex = null; U.uLfPool.value = none;
  }

  // ------------------------------------------------ the playfield's floor, its markings, its decals (the bake group)
  function buildFloor() {
    const f = spec.floor, env = f.env == null ? 0.38 : f.env;
    let mat, uv;
    if (f.layout && layoutPic) {            // painted: one picture over the whole playfield, its far end at the top
      const t = layoutTex = keep(new CanvasTexture(layoutPic)), F = o.fit(H);
      t.colorSpace = SRGBColorSpace; t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.anisotropy = 8;
      mat = std({ base: '#ffffff', rough: f.rough, metal: f.metal, env }, Object.assign({ map: t, color: new Color(PAINTED, PAINTED, PAINTED) }, floorLit(U, true)));
      uv = (x, y) => [F.u[0] + (F.u[1] - F.u[0]) * x / W, 1 - (F.v[0] + (F.v[1] - F.v[0]) * y / H)];
    } else {
      const { map, normal } = floorMaps(f, Q), rep = f.tex.rep;
      mat = std({ base: '#ffffff', rough: f.rough, metal: f.metal, env }, Object.assign({ map, normalMap: normal }, floorLit(U)));
      if (normal) mat.normalScale.set(0.9, 0.9);
      uv = (x, y) => [x / rep, -(y - H / 2) / rep];   // seams on x = 0 and on the middle line
    }
    const m = new Mesh(keep(floorQuad(0, W, 0, H, 0, uv)), mat); m.receiveShadow = true; m.name = 'floor'; bake.add(m);
    // the markings, drawn over the whole playfield at 2 px a unit
    const mk = spec.markings; if (mk.ends === 'spray') return buildSpray(mk, env);
    const L = H, mt = painted(() => {       // (L: the playfield's length now)
    const H = L, k = 2, cw = Math.round(W * k), chh = Math.round(H * k), c = cvs(cw, chh), g = c.getContext('2d');
    g.scale(k, k);
    const band = 12;
    for (const [y0, top] of [[0, true], [H - band, false]]) {
      if (mk.ends === 'hazard') {
        g.save(); g.beginPath(); g.rect(0, y0, W, band); g.clip(); g.fillStyle = '#20262e'; g.fillRect(0, y0, W, band); g.fillStyle = mk.endCol;
        for (let x = -24; x < W + 24; x += 16) { g.beginPath(); g.moveTo(x, y0 + band); g.lineTo(x + 8, y0 + band); g.lineTo(x + 17, y0); g.lineTo(x + 9, y0); g.closePath(); g.fill(); }
        g.restore(); g.fillStyle = 'rgba(255,255,255,.25)'; g.fillRect(0, top ? y0 + band - 0.6 : y0, W, 0.6);
      } else if (mk.ends === 'line') { g.fillStyle = mk.endCol; g.fillRect(0, top ? y0 + band - 2 : y0, W, 2); }
    }
    if (mk.center && mk.center !== 'light') {   // (a line of light: buildMid)
      const y = H / 2;
      g.save(); g.shadowColor = mk.centerCol; g.shadowBlur = 5; g.fillStyle = mk.centerCol;
      if (mk.center === 'dashed') for (let x = 4; x < W - 4; x += 20) g.fillRect(x, y - 0.9, 13, 1.8); else g.fillRect(0, y - 0.9, W, 1.8);
      g.restore();
      g.fillStyle = 'rgba(60,70,84,.35)'; for (const x of [2, W - 6]) g.fillRect(x, y - 2.5, 4, 5);
    }
    for (const [fx, fy] of mk.drains || []) {
      const x = fx * W, y = fy * H, r = 13;
      g.fillStyle = '#3d4550'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill();
      g.fillStyle = '#9aa4ae'; g.beginPath(); g.arc(x, y, r - 1.6, 0, 7); g.fill();
      g.fillStyle = '#2b323b'; for (let i = -3; i <= 3; i++) { const w = Math.sqrt(Math.max(0, (r - 3.5) ** 2 - (i * 2.6) ** 2)); g.fillRect(x - w, y + i * 2.6 - 0.8, w * 2, 1.6); }
    }
    return c;
    }); mt.colorSpace = SRGBColorSpace; mt.anisotropy = 8; keep(mt);
    const mm = std({ base: '#ffffff', rough: f.rough, metal: f.metal * 0.5, env: f.env == null ? 0.38 : f.env }, Object.assign({ map: mt, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }, floorLit(U)));
    const marks = new Mesh(keep(floorQuad(0, W, 0, H, 0.05, (x, y) => [x / W, 1 - y / H])), mm); marks.receiveShadow = true; marks.renderOrder = 1; marks.name = 'markings'; bake.add(marks);
  }
  const TAPE = 16;                        // how deep the painted tape across each end is (your line is drawn 22 from the end, past it)
  function buildSpray(mk, env) {          // painted tape across each end and a painted line across the middle: each a picture of its own, sharper than the whole playfield's could be
    const px = Math.min(4.8, Q.tex / 214), lie = (name, y0, h, draw, clear) => {
      const map = texture(['spray', name, mk.id, px, Math.round(h)].join('|'), draw, { clamp: true });
      const mat = std({ base: '#ffffff', rough: 0.72, metal: 0.04, env }, Object.assign({ map, color: new Color(PAINTED, PAINTED, PAINTED), transparent: !!clear, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 }, floorLit(U, true)));
      const m = new Mesh(keep(floorQuad(0, W, y0, y0 + h, 0.05, (x, y) => [x / W, 1 - (y - y0) / h])), mat);
      m.receiveShadow = true; m.renderOrder = 1; m.name = 'markings'; bake.add(m);
    };
    lie('far', 0, TAPE, () => sprayTape(W, TAPE, px, mk.sprays, 11, false)); lie('near', H - TAPE, TAPE, () => sprayTape(W, TAPE, px, mk.sprays, 29, true));
    if (mk.center) lie('mid', H / 2 - 8, 16, () => sprayLine(W, 16, px, mk.centerCol, mk.dots, 7), true);
  }
  function decalMesh(d, i) {
    const art = d.art || {}, s = d.size;
    let map;
    if (art.art === 'image') map = art.img ? imageTexture(art.img) : null;
    else map = texture('decal|' + d.decal, () => paintDecal(art.art, art.col, hash(d.decal)), { clamp: true });
    if (!map) return null;
    const [x, y, z] = at(d);
    const vertical = d.on === 'wall';
    const g = keep(new PlaneGeometry(s, s));
    const m = new Mesh(g, std({ base: '#ffffff', rough: 0.7, metal: 0 }, Object.assign({ map, transparent: true, opacity: d.opacity, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2 - i * 0.01, polygonOffsetUnits: -2 }, d.on === 'floor' ? floorLit(U) : {})));
    if (vertical) { m.position.set(x, z || 60, y + 0.3); m.rotation.set(0, -(d.yaw || 0) * D2R, -d.rot * D2R); }
    else { m.position.set(x, 0.08 + i * 0.002, y); m.rotation.set(-Math.PI / 2, 0, -d.rot * D2R); }
    m.receiveShadow = true; m.renderOrder = 2; m.name = 'decal:' + d.decal;
    return m;
  }

  // ------------------------------------------------ the curb, the walls on it, their lights
  const lamps = [];                       // [x, y, z, colour, how far its light reaches, glow size, half its length across, down the board]
  const tubes = [], midTubes = [];        // the light tubes' glows along the walls, and those of the line across the middle (tubeGlows)
  function buildCurb() {
    const c = spec.curb, K = WORLD().curb, top = std({ col: c.top, rough: c.rough, metal: c.metal }), side = std(c);
    const mats = [side, side, top, side, side, side];   // (a box's top is its third face)
    const parts = [[-K.side, 0, -K.far, H + K.near, 0, K.h], [W, W + K.side, -K.far, H + K.near, 0, K.h], [0, W, -K.far, 0, 0, K.h], [0, W, H, H + K.near, 0, K.hNear]];
    for (const p of parts) { const m = boxAt(...p, mats); m.name = 'curb'; add(live, m); }
  }
  function buildRailing() {
    const r = spec.railing, K = WORLD().curb, L = spec.lighting, N = spec.lights, acc = N.corner, hue = i => N.tubes[i % N.tubes.length], lit = {};
    const posts = [], corners = [], glass = [], panes = [], bars = [];   // (panes: the colour of the tube at each pane's foot)
    const tube = (x, y, z, col, len, down, w = 3) => {   // a light tube let into the curb's top, its glow and the light it throws (w: how wide)
      (lit[col] = lit[col] || []).push([x, y, z + 0.6, down ? w : len, 1.2, down ? len : w]);
      tubes.push([x, y, z + 1.3, col, len / 2, down, 15]); lamps.push([x, y, z + 1, col, 78, 0, down ? 0 : len / 2, down ? len / 2 : 0]);
    };
    const unit = keep(new BoxGeometry(1, 1, 1));
    const shine = () => { for (const [col, list] of Object.entries(lit)) add(live, instanced(unit, lamp(mix(col, '#ffffff', 0.42), 1.25), list), false).name = 'curb:lights'; };   // (a tube's middle is nearly white: its colour is in the glow round it)
    if (r.style === 'pipes') { buildPipes(r, K, N, tube); return shine(); }
    const h = r.h, z0 = K.h, px = -K.side + 4, qx = W + K.side - 4, fy = -K.far + 4, ny = H + K.near - 4;
    const n = Math.max(2, Math.round((H + K.far + K.near) / r.spacing)), step = (ny - fy) / n;
    for (let i = 1; i < n; i++) { const y = fy + i * step; posts.push([px, y, z0 + (h + 3) / 2, 4.5, h + 3, 4.5], [qx, y, z0 + (h + 3) / 2, 4.5, h + 3, 4.5]); }
    const nf = 4;
    for (let i = 1; i < nf; i++) { const x = W * i / nf; posts.push([x, fy, z0 + (h + 3) / 2, 4.5, h + 3, 4.5]); posts.push([x, ny, K.hNear + (h * 0.7 + 3) / 2, 4.5, h * 0.7 + 3, 4.5]); }
    for (const [x, y, zz, hh] of [[px, fy, z0, h + 8], [qx, fy, z0, h + 8], [px, ny, K.hNear, h * 0.7 + 8], [qx, ny, K.hNear, h * 0.7 + 8]]) corners.push([x, y, zz + hh / 2, 9, hh, 9]);
    // what spans between the posts, along each side and each end
    const ys = [fy, ...Array.from({ length: n - 1 }, (_, i) => fy + (i + 1) * step), ny], xs = [px, ...Array.from({ length: nf - 1 }, (_, i) => W * (i + 1) / nf), qx];
    const span = (a, b) => [(a + b) / 2, Math.abs(b - a)];
    for (let i = 0; i < ys.length - 1; i++) {
      const [my, len] = span(ys[i], ys[i + 1]);
      for (const x of [px, qx]) { glass.push([x, my, z0 + h / 2, GLASS_T, h, len - 4.5]); panes.push(hue(i)); bars.push([x, my, z0 + h * 0.5, 1.4, 1.4, len], [x, my, z0 + h, 2.2, 2.2, len]); }
      for (const x of [-K.side + 9.5, W + K.side - 9.5]) tube(x, my, K.h, hue(i), len * N.fill, 1);
    }
    for (let i = 0; i < xs.length - 1; i++) {
      const [mx, len] = span(xs[i], xs[i + 1]);
      glass.push([mx, fy, z0 + h / 2, len - 4.5, h, GLASS_T]); panes.push(hue(i)); bars.push([mx, fy, z0 + h * 0.5, len, 1.4, 1.4], [mx, fy, z0 + h, len, 2.2, 2.2]);
      glass.push([mx, ny, K.hNear + h * 0.35, len - 4.5, h * 0.7, GLASS_T]); panes.push(hue(i)); bars.push([mx, ny, K.hNear + h * 0.35, len, 1.4, 1.4], [mx, ny, K.hNear + h * 0.7, len, 2.2, 2.2]);
      tube(mx, -K.far + 9, K.h, hue(i), len * N.fill, 0); tube(mx, H + K.near - 9, K.hNear, hue(i), len * N.fill, 0);
    }
    for (const [x, y, , , hh] of corners) lamps.push([x + (x < W / 2 ? 5 : -5), y + (y < H / 2 ? 5 : -5), (y < H / 2 ? z0 : K.hNear) + hh * 0.72, acc, 30, 26]);
    {
      const pm = std({ col: r.post, rough: 0.35, metal: r.style === 'bars' ? 0.3 : 0.7 });
      add(live, instanced(unit, pm, posts)).name = 'rail:posts';
      add(live, instanced(unit, pm, corners)).name = 'rail:corners';
      const lampsOn = corners.map(([x, y, z, , hh]) => [x + (x < W / 2 ? 4.6 : -4.6), y + (y < H / 2 ? 4.6 : -4.6), z + hh * 0.22, 1.2, hh * 0.3, 1.2]);
      add(live, instanced(unit, lamp(acc, 1.6 * Math.max(0.6, L.glow)), lampsOn), false).name = 'rail:corner-lamps';
      if (r.style === 'glass') {
        const day = Math.min(1.15, (L.key.k + L.hemi.k) / 3);   // (as bright as the room: Lab Day 1)
        const gm = keep(new ShaderMaterial({ uniforms: { uCol: { value: srgb(r.glass) }, uSky: { value: srgb(L.hemi.sky) }, uG: { value: new Vector4(day, 0.75 + 0.35 * L.glow, 5.4, N.fill) } },
          vertexShader: GLASS_V, fragmentShader: GLASS_F, transparent: true, depthWrite: false, blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, blendSrcAlpha: ZeroFactor, blendDstAlpha: OneFactor }));
        const gi = instanced(unit, gm, glass); panes.forEach((c, i) => gi.setColorAt(i, srgb(c))); gi.renderOrder = 3; gi.name = 'rail:glass'; live.add(gi);
        const line = glass.map(b => [b[0], b[1], b[2] + b[4] / 2 - 0.9, b[3], 1.8, b[5]]);   // the cut edge holds light back: never seen itself, only the thin shadow it throws
        add(live, instanced(unit, keep(new MeshBasicMaterial({ colorWrite: false, depthWrite: false })), line)).name = 'rail:glass-shadow';
      } else if (r.style === 'bars') add(live, instanced(unit, pm, bars)).name = 'rail:bars';
    }
    shine();
  }
  // the lines' middle one as a line of light: let into the floor, so it is part of the floor's picture; a lamp on the wall at each end (not on
  // the pipes, which have their clamps there)
  function buildMid() {
    const mk = spec.markings, K = WORLD().curb; if (mk.center !== 'light') return;
    const n = mk.light.length, w = W / n, y = H / 2;
    [...mk.light].forEach((c, i) => {
      const x = (i + 0.5) * w, hl = w / 2 - 0.9, col = mk.cols[c];
      midTubes.push([x, y, 0.3, col, hl, 0, 13]); lamps.push([x, y, 1, mix(col, '#000000', 0.35), 34, 0, hl, 0]);
      const m = new Mesh(keep(rects([[x - hl, x + hl, y - 0.85, y + 0.85]], 0.25)), lamp(mix(col, '#ffffff', 0.5), 1.15)); m.renderOrder = 3; m.name = 'mid:line'; bake.add(m);
    });
    if (spec.railing.style === 'pipes') return;
    const dark = std({ col: '#1b2029', rough: 0.4, metal: 0.6 }), end = mk.centerCol;
    for (const x of [-5, W + 5]) { add(live, boxAt(x - 5, x + 5, y - 10, y + 10, K.h, K.h + 5, dark)).name = 'mid:end'; tubes.push([x, y, K.h + 6.2, end, 5.5, 1, 15]); }
    add(live, instanced(keep(new BoxGeometry(1, 1, 1)), lamp(mix(end, '#ffffff', 0.42), 1.25), [-5, W + 5].map(x => [x, y, K.h + 5.3, 3, 1.2, 12])), false).name = 'curb:lights';
  }

  // The spray-painted pipes: one down each side on the curb, held by steel clamps with a light let into each (the lights' colours in turn),
  // running into a post at each corner with a lifting eye on it and a ring of light round it; and a low steel beam across each end. Along the
  // foot of it all, on the playfield's side, the same light tubes as every other wall has (tube). Plain meshes: the pieces of each material
  // become one draw (merge, in rebuild).
  function buildPipes(r, K, N, tube) {
    const R = r.r, x0 = -K.side + R - 0.6, x1 = W - x0, yf = -K.far / 2, yn = H + K.near / 2, z = K.h + 1.4 + R, round = 2 * Math.PI * R, rep = 400, acc = N.corner;
    const key = ['pipe', R, (r.sprays || []).join()].join('|'), pic = (mode, data) => texture(key + '|' + mode, () => sprayPipe(round, rep, 192, Math.min(1536, Q.tex * 1.5), r.sprays, mode, 5), { data });
    const orm = pic('orm', true), painted = std({ col: '#ffffff', rough: 1, metal: 1 }, { map: pic('col'), roughnessMap: orm, metalnessMap: orm });
    const steel = std({ col: r.post, rough: 0.36, metal: 0.72 }), dark = std({ col: mix(r.post, '#000000', 0.62), rough: 0.5, metal: 0.6 });
    const put = (geo, mat, x, y, zz, rot, name, cast = true) => { const m = new Mesh(keep(geo), mat); m.position.set(x, zz, y); if (rot) m.rotation.set(...rot); m.name = name; return add(live, m, cast); };
    const along = [Math.PI / 2, 0, 0], box = (w, d, h) => new BoxGeometry(w, h, d), glowing = {};
    const shine = col => glowing[col] = glowing[col] || lamp(mix(col, '#ffffff', 0.4), 1.25);
    const n = Math.max(3, Math.round((H + K.far + K.near) / r.spacing)), step = (yn - yf) / n;
    for (const [x, s] of [[x0, 1], [x1, -1]]) {        // s: which way the playfield is
      const len = yn - yf, pipe = new CylinderGeometry(R, R, len, 22, 1, true), uv = pipe.attributes.uv;   // (the middle of the paint's picture is the top of the pipe)
      for (let i = 0; i < uv.count; i++) uv.setY(i, uv.getY(i) * len / rep + (s > 0 ? 0 : 0.47));   // (each side its own stretch of the paint)
      put(pipe, painted, x, (yf + yn) / 2, z, along, 'rail:pipe');
      for (let i = 1; i < n; i++) {
        const y = yf + i * step, col = N.tubes[(i - 1) % N.tubes.length], a = s * 0.3, up = R + 2.1;   // a: how far the light leans toward the playfield
        put(box(K.side - 0.6, 17, 3.4), dark, x, y, K.h + 1.7, null, 'rail:clamp');
        put(new CylinderGeometry(R + 1.2, R + 1.2, 21, 22), dark, x, y, z, along, 'rail:clamp');
        for (const d of [-9.4, 9.4]) {
          put(new CylinderGeometry(R + 2.4, R + 2.4, 3.2, 22), steel, x, y + d, z, along, 'rail:clamp');
          put(new CylinderGeometry(1.1, 1.1, 1.2, 8), dark, x, y + d, z + R + 2.7, null, 'rail:clamp');
        }
        put(box(5.8, 15.4, 1.8), steel, x + Math.sin(a) * (up - 0.5), y, z + Math.cos(a) * (up - 0.5), [0, 0, -a], 'rail:clamp');
        const lx = x + Math.sin(a) * (up + 0.6), lz = z + Math.cos(a) * (up + 0.6);
        put(box(2.5, 12.6, 1.3), shine(col), lx, y, lz, [0, 0, -a], 'rail:lamps', false);
        tubes.push([lx, y, lz + 1, col, 6.3, 1, 11]);
      }
      for (let i = 0; i < n; i++) tube(s > 0 ? -1 : W + 1, yf + (i + 0.5) * step, K.h, N.tubes[i % N.tubes.length], step - 25, 1, 1.6);   // (between the clamps)
    }
    for (const [x, y] of [[x0, yf], [x1, yf], [x0, yn], [x1, yn]]) {
      const far = y < H / 2, foot = far ? K.h : K.hNear, h = far ? r.h : r.h * 0.7, top = foot + h, s = x < W / 2 ? 1 : -1, lean = far ? 0.62 : 0.3;   // lean: the eye tipped back, so it is seen as a ring from the battle's camera
      put(box(K.side + 2, K.side + 2, 3), dark, x, y, foot + 1.5, null, 'rail:post');
      put(new CylinderGeometry(R + 1.5, R + 2.2, h, 22), steel, x, y, foot + h / 2, null, 'rail:post');
      put(new SphereGeometry(R + 1.5, 22, 8, 0, 2 * Math.PI, 0, Math.PI / 2), steel, x, y, top, null, 'rail:post');
      put(new TorusGeometry(5.2, 2.3, 10, 24), steel, x, y - 1, top + 5.4, [-Math.PI / 2 + lean, 0, 0], 'rail:post');
      put(new TorusGeometry(R + 2.1, 0.95, 8, 28), shine(acc), x, y, foot + h * 0.66, [Math.PI / 2, 0, 0], 'rail:lamps', false);
      lamps.push([x + s * 4, y + (far ? 6 : -6), foot + h * 0.66, acc, 44, 30]);
    }
    for (let i = 0; i < 4; i++) for (const far of [1, 0]) tube(W * (i + 0.5) / 4, far ? -3.5 : H + 3.5, far ? K.h : K.hNear, N.tubes[i % N.tubes.length], W / 4 * N.fill, 0, 2);
    for (const [y, far] of [[yf, 1], [yn, 0]]) {       // across each end: a low beam behind the tape, a lip in front of it
      const foot = far ? K.h : K.hNear, s = far ? 1 : -1;
      put(box(W - 4, 5.6, 5), steel, W / 2, y - s * 1.6, foot + 2.5, null, 'rail:beam');
      put(box(W - 4, 1.6, 1.4), dark, W / 2, y + s * 4.4, foot + 0.7, null, 'rail:beam');
      for (const x of [9, W - 9]) { put(box(15, 7.2, 6.4), dark, x, y - s * 1.6, foot + 3.2, null, 'rail:beam'); for (const d of [-4, 4]) put(new CylinderGeometry(1.1, 1.1, 1, 8), steel, x + d, y - s * 1.6, foot + 6.8, null, 'rail:beam'); }
    }
  }

  // ------------------------------------------------ the deck, the back wall, the bench
  function buildDeck() {
    const d = spec.deck; if (d.tide) return;
    if (d.pic && groundPic) {               // a picture: one seamless square laid over and over
      const t = groundTex = keep(new CanvasTexture(groundPic));
      t.colorSpace = SRGBColorSpace; t.wrapS = t.wrapT = RepeatWrapping; t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.anisotropy = 8;
    }
    const { map, normal, glow } = groundTex ? { map: groundTex } : floorMaps(d, Q), rep = groundTex ? d.pic.rep : d.tex.rep, K = WORLD().curb, Y0 = WORLD().wallY - 10, Y1 = H + 320, X0 = -420, X1 = W + 420;
    const mat = std({ base: '#ffffff', rough: d.rough, metal: d.metal, env: d.env == null ? 0.38 : d.env },
      glow ? { map, normalMap: normal, emissive: srgb(d.glow.col), emissiveMap: glow, emissiveIntensity: d.glow.k } : Object.assign({ map, normalMap: normal }, groundTex ? { color: new Color(GROUNDED, GROUNDED * 0.97, GROUNDED * 0.9) } : null));
    if (glow) ticks.push(t => { mat.emissiveIntensity = d.glow.k * (0.84 + 0.16 * Math.sin(t * 1.3)); });   // (molten: it breathes)
    const uv = (x, y) => [x / rep, -y / rep];
    for (const [x0, x1, y0, y1] of [[X0, -K.side, Y0, Y1], [W + K.side, X1, Y0, Y1], [-K.side, W + K.side, Y0, -K.far], [-K.side, W + K.side, H + K.near, Y1]]) {
      const m = new Mesh(keep(floorQuad(x0, x1, y0, y1, 0, uv)), mat); m.receiveShadow = true; m.name = 'deck'; live.add(m);
    }
    if (glow) mat.userData.breathes = true;   // (rebuild marks what it is drawn with as moving, once merged)
  }
  // no ground: the arena floats. It has an underside, so that it is a slab seen from the side (My Lab turns it round), and what stands past the
  // far end (the DJ, his speakers) floats on a slab of its own under it, wherever the game stands it (stand). All of it is drawn live, never in
  // the room's still picture: the playfield's own floor isn't in that, so it couldn't hide what is under it
  let hull = null, stands = [], lid = null;
  function buildVoid() {
    const K = WORLD().curb, N = spec.lights, c = spec.curb.col, dark = std({ col: mix(c, '#000000', 0.5), rough: 0.6, metal: 0.5 }), top = std({ col: mix(c, '#000000', 0.2), rough: 0.55, metal: 0.55 }), glow = N.tubes.slice(0, 2).map(q => lamp(mix(q, '#ffffff', 0.3), 1.1));
    const put = (g, geo, mat, x, y, z) => { const m = new Mesh(keep(geo), mat); m.position.set(x, z, y); m.castShadow = false; m.receiveShadow = mat === top; g.add(m); return m; };
    const slabs = (name, g = new Group()) => { g.name = name; g.userData.moves = true; live.add(g); return g; };
    hull = slabs('void:hull');
    const x = W / 2, y = (H - K.far + K.near) / 2, w = W + 2 * K.side, l = H + K.far + K.near;
    put(hull, new BoxGeometry(w - 3, 15, l - 3), dark, x, y, -8.6); put(hull, new BoxGeometry(w - 2, 1.4, l - 2), glow[0], x, y, -16.8); put(hull, new BoxGeometry(w - 22, 12, l - 22), dark, x, y, -23.5);
    // in a battle: a lid as big as the arena, just under its floor, that nobody sees. It only keeps the sea from showing through the hairline
    // between the playfield and its walls' foot, which are drawn apart
    lid = new Mesh(keep(new PlaneGeometry(w - 1, l - 1).rotateX(-Math.PI / 2)), keep(new MeshBasicMaterial({ colorWrite: false }))); lid.position.set(x, -1.2, y); lid.renderOrder = -3; lid.castShadow = lid.receiveShadow = false; lid.name = 'void:lid'; lid.userData.moves = true; live.add(lid);
    stands = [0, 1, 2].map(i => {          // eight-sided: a plate, a line of light, what holds it up; as wide as 1 (stand sizes it)
      const g = slabs('void:stand'), e = (r, h) => new CylinderGeometry(r, r, h, 8).rotateY(Math.PI / 8);
      put(g, e(1, 3), top, 0, 0, -1.7); put(g, e(0.985, 1.3), glow[i ? 0 : 1] || glow[0], 0, 0, -3.9); put(g, e(0.86, 7), dark, 0, 0, -8); g.visible = false; return g;
    });
  }
  // what stands past the far end, put on its slabs. list: [x, y, half its width, half its depth, how it is turned]
  function stand(list) { stands.forEach((g, i) => { const p = list[i]; g.visible = !!p; if (p) { g.position.set(p[0], 0, p[1]); g.scale.set(p[2] * 1.08, 1, p[3] * 1.08); g.rotation.y = -(p[4] || 0); } }); }
  const retide = () => tide && tide.reset(Object.assign({}, spec.deck.tide, o.tide && o.tide()));   // its settings: the arena's own, and over them a developer's (o.tide)
  let tide = null;                        // the void's ocean: kept from room to room (its particles are random numbers, the same for every size), let go with the last void
  function buildTide() {
    if (!spec.deck.tide) { if (tide) tide.dispose(); tide = null; return; }
    const most = Q.tide || 60000, K = WORLD().curb; if (tide && tide.most !== most) { tide.dispose(); tide = null; }
    if (!tide) tide = new QuantumGraffitiVoid({ most });
    tide.calm = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion:reduce)').matches ? 0.35 : 1; retide();
    tide.arena([-K.side, -K.far, W + K.side, H + K.near], (c => c && c.eye)(o.cam && o.cam(H))); live.add(tide.group);
  }
  // one big picture laid on the ground round the arena, once: over the concrete, under everything that stands on it. What is past the far
  // end and past yours keeps its size, and only what is beside the board stretches with it; its rim fades into the ground
  function buildAround() {
    if (!aroundPic) return;
    const A = o.around, K = WORLD().curb, F = 24, x0 = -A.side, x1 = W + A.side, y0 = -A.far, y1 = H + A.near, tw = 400 + 2 * A.side, th = A.far + A.board + A.near;
    const X = [x0, x0 + F, -K.side, W + K.side, x1 - F, x1], Y = [y0, y0 + F, -K.far, 0, H, H + K.near, y1 - F, y1], P = [], N = [], T = [], C = [], I = [];
    const row = y => (y <= 0 ? A.far + y : y < H ? A.far + y / H * A.board : A.far + A.board + y - H) / th;
    for (const y of Y) for (const x of X) { P.push(x, 0.1, y); N.push(0, 1, 0); T.push((x - x0) / tw, 1 - row(y)); C.push(1, 1, 1, x === x0 || x === x1 || y === y0 || y === y1 ? 0 : 1); }
    for (let j = 0; j < Y.length - 1; j++) for (let i = 0; i < X.length - 1; i++) {
      if (i === 2 && j >= 2 && j <= 4) continue;   // (the playfield's own floor is there)
      const a = j * X.length + i, b = a + X.length; I.push(a, b, a + 1, a + 1, b, b + 1);
    }
    const g = keep(new BufferGeometry()); g.setIndex(I);
    for (const [n, v, k] of [['position', P, 3], ['normal', N, 3], ['uv', T, 2], ['color', C, 4]]) g.setAttribute(n, new BufferAttribute(new Float32Array(v), k));
    const k = Math.min(1, PAINTED / (spec.lighting.here == null ? 1 : spec.lighting.here));   // (as it was drawn by day, as a painted floor is, in a setting that dims the room a little too; darker at night with the rest)
    const t = aroundTex = keep(new CanvasTexture(aroundPic));
    t.colorSpace = SRGBColorSpace; t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.anisotropy = 8;
    const m = new Mesh(g, std({ base: '#ffffff', rough: 0.86, metal: 0.02, env: 0.38 }, { map: t, color: new Color(k, k, k), vertexColors: true, transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }));
    m.receiveShadow = true; m.renderOrder = -1; m.name = 'around'; live.add(m);
  }
  // the arena's own soft shadow on a ground that is a picture, over whatever is laid on it: it stands on the ground then, and isn't
  // a drawing on it. [how far out from the curb, how dark], the curb's own edge first
  function buildShade() {
    if (!groundTex) return;
    const K = WORLD().curb, R = SHADE, P = [], C = [], I = [];
    for (const [d, k] of R) for (const [x, y] of [[-K.side - d, -K.far - d], [W + K.side + d, -K.far - d], [W + K.side + d, H + K.near + d], [-K.side - d, H + K.near + d]]) { P.push(x, 0.2, y); C.push(0, 0, 0, k); }
    for (let r = 0; r < R.length - 1; r++) for (let i = 0; i < 4; i++) { const a = r * 4 + i, b = r * 4 + (i + 1) % 4, c = a + 4, d = b + 4; I.push(a, b, c, b, d, c); }
    const g = keep(new BufferGeometry()); g.setIndex(I);
    for (const [n, v, k] of [['position', P, 3], ['color', C, 4]]) g.setAttribute(n, new BufferAttribute(new Float32Array(v), k));
    const m = new Mesh(g, keep(new MeshBasicMaterial({ vertexColors: true, transparent: true, depthWrite: false, side: DoubleSide, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 })));
    m.renderOrder = -0.5; m.name = 'shade'; live.add(m);
  }
  function buildWalls() {
    const w = spec.walls; if (!w.col) return;
    const Wy = WORLD().wallY, By = WORLD().benchY, Bz = WORLD().benchZ, gen = w.gen || 'wall';
    const pic = { gen, rep: 160, base: w.col, tint: w.tint || w.col, joint: w.seam, seam: w.seam, trim: w.trim, grain: 0.03 }, pk = 'wall|' + JSON.stringify(pic) + Q.tex;
    const panel = texture(pk, () => { const n = Math.min(512, Q.tex), c = cvs(n, n); paintFloor(c.getContext('2d'), n, pic, 'col', 3); return c; });
    const wm = std({ base: '#ffffff', rough: gen === 'rock' ? 0.92 : 0.75, metal: 0.05 }, { map: panel });
    if (w.lit) {                            // the cracks between its stones lit from inside (basalt over lava)
      wm.emissive = srgb(w.seam); wm.emissiveIntensity = 1.3;
      wm.emissiveMap = texture(pk + '|e', () => { const n = Math.min(512, Q.tex), c = cvs(n, n); paintFloor(c.getContext('2d'), n, pic, 'e', 3); return c; });
    }
    const wall = new Mesh(keep(new PlaneGeometry(W + 840, w.h)), wm); wall.position.set(W / 2, w.h / 2, Wy); wall.receiveShadow = true; wall.name = 'wall';
    panel.repeat.set((W + 840) / 160, gen === 'wainscot' ? 1 : w.h / 160); if (wm.emissiveMap) wm.emissiveMap.repeat.copy(panel.repeat); live.add(wall);
    if (w.trim) {
      const trim = w.glow || w.id === 'dark-panels' ? lamp(w.trim, 1.3 * Math.max(0.6, spec.lighting.glow)) : std({ col: w.trim, rough: 0.4, metal: 0.6 });   // (glow: a lit strip)
      add(live, boxAt(-420, W + 420, Wy, Wy + 3, 0, 8, trim), false).name = 'wall:trim';
      if (w.trimTop !== false && w.h > 125) add(live, boxAt(-420, W + 420, Wy, Wy + 2, 118, 121, trim), false).name = 'wall:trim';
    }
    add(live, boxAt(-90, W + 90, By - 24, By + 22, 0, Bz - 3, std({ col: w.bench, rough: 0.6, metal: 0.05 }))).name = 'bench';
    add(live, boxAt(-94, W + 94, By - 27, By + 25, Bz - 3, Bz, std({ col: w.benchTop, rough: 0.35, metal: 0.4 }))).name = 'bench:top';
  }

  // ------------------------------------------------ props: imported models
  async function loadProps(pack) {
    errors = [];
    const want = spec.props.slice(0, Q.maxProps);
    await Promise.all([...new Set(want.map(p => p.asset))].map(async id => {
      const meta = want.find(p => p.asset === id).meta, k = id + '|' + JSON.stringify(meta) + '|' + Q.tex;
      if (templates.has(k)) return;
      const data = pack && pack[id] && pack[id].glb;
      if (!data) { errors.push(`${id}: no model data in the asset pack`); return; }
      try { templates.set(k, await loadAsset(meta, data, { tex: Q.tex, shadows: Q.shadows, lit: litFn })); }
      catch (e) { errors.push(String(e && e.message || e)); }
    }));
  }
  function placeProps() {
    let animated = 0;
    spec.props.slice(0, Q.maxProps).forEach((p, i) => {
      const T = templates.get(p.asset + '|' + JSON.stringify(p.meta) + '|' + Q.tex); if (!T) return;
      const go = Q.anim && p.anim !== false && !!p.meta.anim && animated < WORLD().animated;
      const I = assetInstance(T, { anim: go });
      if (I.tick) { animated++; ticks.push(I.tick); I.obj.userData.moves = true; }   // (it keeps casting its shadow live)
      const [x, y, z] = at(p), s = p.scale || 1;
      I.obj.position.set(x, z, y); I.obj.rotation.set(0, -(p.yaw || 0) * D2R, 0); I.obj.scale.setScalar(s);
      I.obj.traverse(m => { if (m.isMesh) m.castShadow = Q.shadows; });
      I.obj.name = 'prop:' + p.asset; I.obj.userData.prop = i;
      live.add(I.obj); made.push({ kind: 'prop', i, id: p.id, obj: I.obj, size: T.size.map(v => v * s) });
    });
  }
  function buildBanners() {
    spec.banners.forEach((b, i) => {
      const art = b.art || {}, s = b.scale || 1, w = (art.w || 100) * s, h = (art.h || 30) * s;
      const map = art.art === 'image' ? (art.img ? imageTexture(art.img) : null) : texture('banner|' + b.banner, () => paintBanner(Object.assign({ name: b.banner }, art)), { clamp: true });
      if (!map) return;
      const [x, y, z] = at(b), g = new Group();
      const neon = art.art === 'neon';
      const face = new Mesh(keep(new PlaneGeometry(w, h)), std({ base: '#ffffff', rough: 0.55, metal: 0 }, neon ? { map, emissive: srgb('#ffffff'), emissiveMap: map, emissiveIntensity: 0.9 * Math.max(0.7, spec.lighting.glow) } : { map }));
      face.position.z = 0.8; g.add(face);
      if (b.slot && b.slot.startsWith('rail')) face.material.side = DoubleSide;
      else { const back = boxAt(-w / 2 - 2, w / 2 + 2, -0.8, 0.4, -h / 2 - 2, h / 2 + 2, std({ col: '#2a313b', rough: 0.4, metal: 0.6 })); back.position.set(0, 0, 0); back.rotation.set(0, 0, 0); g.add(back); back.castShadow = Q.shadows; }
      g.position.set(x, z, y); g.rotation.y = -(b.yaw || 0) * D2R; g.name = 'banner:' + b.banner;
      live.add(g); made.push({ kind: 'banner', i, id: b.id, obj: g });
    });
  }
  function buildDecals() {
    spec.decals.forEach((d, i) => {
      const m = decalMesh(d, i); if (!m) return;
      const [x, y] = at(d), onField = d.on === 'floor' && x > -4 && x < W + 4 && y > -4 && y < H + 4;
      (onField ? bake : live).add(m); made.push({ kind: 'decal', i, id: d.id, obj: m });
    });
  }

  // ------------------------------------------------ the lamps' glow and the light they throw
  function setLights() {                  // the lamps overhead, placed so that a battle sees each one where LIGHTS has it, and the floor they shine in
    const N = spec.lights, f = spec.floor, c = o.cam && o.cam(H), E = c ? c.eye : { x: W / 2, y: H * 0.7, z: 1700 };
    const up = (E.z + LAMPZ) / E.z, tight = w => { const t = w * 0.5 * (1 / LAMPZ + 1 / E.z); return 1 / (t * t); };
    const hang = (v, x, y) => v.set(E.x + (x * W - E.x) * up, LAMPZ, E.y + (y * H - E.y) * up);
    const over = N.over.slice(0, OVER);
    over.forEach((l, i) => {
      hang(U.uLfA.value[i], l.at[0], l.at[1]); hang(U.uLfB.value[i], l.at[0], l.at[1] + l.len);
      const q = lin(l.col); U.uLfC.value[i].set(q[0] * l.k, q[1] * l.k, q[2] * l.k); U.uLfS.value[i].set(tight(l.w), tight(l.halo), l.soft, l.lit / Math.max(0.05, l.k));
    });
    U.uLfN.value = over.length;
    DIM.value = spec.lighting.room == null ? 1 : spec.lighting.room; U.uLfDay.value = spec.lighting.floor == null ? 1 : spec.lighting.floor;
    const w = N.wash ? lin(N.wash[0]) : [0, 0, 0], k = N.wash ? N.wash[1] : 0; U.uLfWash.value.set(w[0] * k, w[1] * k, w[2] * k);
    const b = lin(f.tex.base), pale = (b[0] * 0.2126 + b[1] * 0.7152 + b[2] * 0.0722) * (f.layout && layoutPic ? PAINTED : 1);   // (a painted floor's base is its average colour)
    U.uLfFl.value.set(f.gloss == null ? 0.3 : f.gloss, Math.max(0.004, pale), H, 1.0);
  }
  function buildLight() {
    const L = spec.lighting;
    setLights();
    if (Q.glows && lamps.length) {
      const g = keep(new BufferGeometry()), P = [], C = [], S = [];
      for (const [x, y, z, col, , size] of lamps.filter(l => l[5])) { P.push(x, z, y); const c = lin(col); C.push(c[0], c[1], c[2]); S.push(size); }
      g.setAttribute('position', new BufferAttribute(new Float32Array(P), 3)); g.setAttribute('color', new BufferAttribute(new Float32Array(C), 3)); g.setAttribute('size', new BufferAttribute(new Float32Array(S), 1));
      glow = new Points(g, keep(new ShaderMaterial(Object.assign({ uniforms: { uHalf: { value: 500 }, uK: { value: L.glow } }, vertexShader: GLOW_V, fragmentShader: GLOW_F, transparent: true, depthWrite: false }, ADDB))));
      glow.frustumCulled = false; glow.renderOrder = 6; glow.name = 'glows'; live.add(glow);
      for (const [g, list] of [[live, tubes], [bake, midTubes]]) if (list.length) {
        const m = new Mesh(keep(tubeGlows(list)), keep(new ShaderMaterial(Object.assign({ uniforms: { uK: { value: L.glow } }, vertexShader: TUBE_V, fragmentShader: TUBE_F, transparent: true, depthWrite: false, side: DoubleSide }, ADDB))));
        m.frustumCulled = false; m.renderOrder = 5; m.name = 'glows:tubes'; g.add(m);
      }
    }
    if (Q.pools && L.pools > 0 && lamps.length) {
      const K = WORLD().curb, X0 = -K.side - 120, X1 = W + K.side + 120, Y0 = WORLD().wallY, Y1 = H + K.near + 120;
      const m = poolMap(lamps, L.pools, { x: X0, y: Y0, w: X1 - X0, h: Y1 - Y0 }); keep(m.tex);
      const u = { uL: { value: m.tex }, uR: { value: new Vector4(X0, Y0, m.size[0], m.size[1]) } };
      U.uLfPool.value = m.tex; U.uLfPoolR.value.copy(u.uR.value);   // (on the playfield: in its floor, and so in the floor's picture)
      const mat = keep(new ShaderMaterial(Object.assign({ uniforms: u, vertexShader: POOL_V, fragmentShader: POOL_F, transparent: true, depthWrite: false }, ADDB)));
      if (spec.deck.tide) return;             // (no ground round it for the light to fall on)
      // round it: live, a frame with the playfield left out
      pool = new Mesh(keep(rects([[X0, 0, Y0, Y1], [W, X1, Y0, Y1], [0, W, Y0, 0], [0, W, H, Y1]], 0.2)), mat);
      pool.frustumCulled = false; pool.renderOrder = 4; pool.name = 'pools'; live.add(pool);
    }
  }

  const WORLD = () => typeof o.world === 'function' ? o.world() : o.world;
  const at = p => { const a = p.at || [0, 0, 0], f = p.from || 'far'; return [a[0], f === 'near' ? H + a[1] : f === 'mid' ? H / 2 + a[1] : a[1], a[2] || 0]; };

  function rebuild() {
    clear(); lamps.length = tubes.length = midTubes.length = 0; version++;
    buildFloor(); buildCurb(); buildRailing(); buildMid(); buildDeck(); buildWalls();
    // the room's own parts that never move: one draw for each material (the curb's four boxes, the deck's four sides, the trims)
    merge(live, { keep, drop: x => x.geometry.dispose() });
    // a glowing deck keeps breathing in a battle too: drawn live (one draw, its sides merged), not in the room's still picture
    for (const x of live.children) if (x.material && x.material.userData && x.material.userData.breathes) x.userData.moves = true;
    buildAround(); buildShade(); if (spec.deck.tide) buildVoid(); buildTide(); buildDecals(); buildBanners(); placeProps(); buildLight();
    counts = count();
  }
  function count() {                      // what drawing it costs: draws and triangles, live and in the floor's picture
    const c = { calls: 0, tris: 0, bakeCalls: 0, props: 0, decals: 0, banners: 0, lamps: lamps.length, animated: ticks.length };
    const walk = (root, k) => root.traverse(m => {
      if (!(m.isMesh || m.isPoints) || !m.visible) return;
      const g = m.geometry, n = (g.index ? g.index.count : g.attributes.position.count) / (m.isPoints ? 1 : 3), inst = m.isInstancedMesh ? m.count : 1;
      const groups = Array.isArray(m.material) ? Math.max(1, g.groups.length) : 1;
      if (k === 'live') { c.calls += groups; c.tris += (m.isPoints ? 0 : n * inst) | 0; } else c.bakeCalls += groups;
    });
    walk(live, 'live'); walk(bake, 'bake');
    for (const x of made) c[x.kind + 's']++;
    return c;
  }

  return {
    group, bake, live,
    get spec() { return spec; }, get H() { return H; }, get made() { return made; }, get errors() { return errors; },
    get version() { return version; },   // how many times it has been built (its meshes are new each time)
    // spec: LFArenaKit.resolve's; o: {W, H, quality: LFArenaKit.QUALITY[...], assets: the pack's assets (id: {glb, ...})}
    async set(s, opt = {}) {
      const [pic, ground, around] = await Promise.all([s.floor.layout, s.deck.pic, s.deck.around].map(l => l ? loadLayout(l) : null));   // (first, so the floor and its picture always change together)
      spec = s; layoutPic = pic; groundPic = ground; aroundPic = o.around ? around : null; W = opt.W || 400; H = opt.H || H; Q = opt.quality || Q || { shadows: true, glows: true, anim: true, tex: 1024, maxProps: 14, pools: true, normals: true };
      await Promise.all([loadProps(opt.assets || {}), ...[...s.decals, ...s.banners].map(d => d.art && d.art.art === 'image' && d.art.img).filter(Boolean).map(loadImage)]);
      rebuild();
      return counts;
    },
    resize(h) { if (spec && Math.abs(h - H) > 0.01) { H = h; rebuild(); } return counts; },
    rebuild() { if (spec) rebuild(); return counts; },
    update(t, dt, half, eye, still) {     // each frame: what moves; half: half the canvas's height in pixels (the glows' size); eye: the camera, still: a battle's, that stands still
      for (const f of ticks) f(t, dt);
      if (tide) { if (eye) tide.look(eye, still); tide.update(dt, half, eye); }
      if (hull) { hull.visible = !still; lid.visible = !!still; }   // (a battle looks straight down on it: nothing of it to see)
      if (glow && half) glow.material.uniforms.uHalf.value = half;
    },
    stats() { return counts; },
    get painted() { return layoutPic ? [layoutPic.naturalWidth, layoutPic.naturalHeight] : null; },   // a painted floor's picture, in pixels
    get ground() { return groundTex ? [groundPic.naturalWidth, groundPic.naturalHeight] : null; },   // the ground's, if it is one
    get around() { return aroundTex ? [aroundPic.naturalWidth, aroundPic.naturalHeight] : null; },   // and the big picture's on it
    rest() { for (const t of [layoutTex, groundTex, aroundTex]) if (t) t.dispose(); },   // in a battle the floor is drawn once: its picture needn't stay on the GPU (it goes up again if it's drawn again)
    lamps: () => lamps.slice(),
    stand(list) { if (stands.length) stand(list); }, get floats() { return stands.length > 0; },   // the slabs under what stands past the far end, in a void
    retide, get tide() { return tide; },         // the void's ocean (QuantumGraffitiVoid), if this arena floats over one
    drawn() { if (worn.length) for (const x of worn.splice(0)) x.dispose(); },
    dispose() { clear(); if (tide) tide.dispose(); tide = null; this.drawn(); templates.clear(); },
    at
  };
}

// ---------------------------------------------------------------- the lighting mood on a light rig
// rig: {hemi, sun, scene, renderer, LIT}; L: the resolved lighting (LFArenaKit.resolve(...).lighting), or null for the rig's own
// starting values (RIG). Returns the values set, so a battle can keep its own copies (the club's light show dims them).
export function applyLighting(rig, L, RIG) {
  const { hemi, sun, scene, renderer, LIT } = rig;
  if (!L) {
    hemi.color.setHex(RIG.hemi.sky, SRGBColorSpace); hemi.groundColor.setHex(RIG.hemi.ground, SRGBColorSpace); hemi.intensity = RIG.hemi.k;
    sun.color.setHex(RIG.sun.col, SRGBColorSpace); sun.intensity = RIG.sun.k;
    scene.environmentIntensity = RIG.env; renderer.toneMappingExposure = RIG.exposure;
    return { sun: RIG.sun.k, hemi: RIG.hemi.k };
  }
  hemi.color.copy(srgb(L.hemi.sky)); hemi.groundColor.copy(srgb(L.hemi.ground)); hemi.intensity = L.hemi.k;
  if (L.tint) hemi.color.lerp(srgb(L.tint), 0.3);
  sun.color.copy(srgb(L.key.col)); sun.intensity = L.key.k;
  scene.environmentIntensity = L.env; renderer.toneMappingExposure = L.exposure;
  if (LIT) {
    const m = L.sun && sunMask(L.sun.mask);
    if (m) { LIT.mask.value = m; LIT.k.value = L.sun.k; }
    else { if (!applyLighting.dark) { applyLighting.dark = new DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); applyLighting.dark.needsUpdate = true; } LIT.mask.value = applyLighting.dark; LIT.k.value = 0; }
  }
  return { sun: L.key.k, hemi: L.hemi.k };
}
