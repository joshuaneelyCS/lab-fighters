// The lab's customizing screen in 3D (js/ui/customize.js): the player's own laboratory, built by the same room builder (room.mjs),
// lit and drawn by the same renderer, scene and light rig as a battle (arena3d.mjs), with the two robots on their platforms and the
// DJ at the far end as a battle shows them. Only how it is seen changes: a camera that orbits, pans and zooms under the player's
// fingers, or the battle's own camera (js/camera.js) to see the lab exactly as a battle will. It knows nothing of what may be
// picked (js/core/mylab.js does); it only draws what it is told.
//
// It borrows the battle's renderer: the 3D canvas moves into the customizing screen while it is open and back when it closes, so
// there is never a second WebGL context, and its pictures, models and shaders are the battle's own (nothing loaded twice).
//
//   lab.open(host, o)    host: the element to draw in; o: {W, H, spec (LFArenaKit.resolve), things: () => [the platforms, robots and
//                        DJ, as a battle draws them], lamp: [x, y, z] board units (or a function giving it), from: the camera's
//                        first pose, on: {view}}; resolves once drawn
//   lab.set(spec)        the room rebuilt for a changed lab (the camera stays where it is)
//   lab.close()          the canvas back to the battle, the scene as a battle wants it
//   lab.view(mode, cam)  'orbit' (the free camera) or 'battle' (cam: js/camera.js's camera for a battle on this screen)
//   lab.home(ms)         the free camera back to its first view; lab.fly(to, ms); lab.inset(top, bottom): the edges the menus cover
//   lab.floorAt(x, y)    the board point under a point of the screen; lab.project(x, y, z): the other way
//   lab.thumb(kind, id)  a picture for the inventory: a floor, an outer floor, a wall or spray-painted lines or pipes, as its own picture paints it
import { PerspectiveCamera, Vector3 } from 'three';
import { paintFloor, hash } from './room.mjs';
import { aimCamera } from './look.mjs';
import { sprayTape, sprayLine, sprayPipe } from './spray.mjs';

const D2R = Math.PI / 180;
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const ease = u => 1 - Math.pow(1 - u, 3);

export function makeShowroom(X) {
  // X: {R: () => the renderer, scene, eye, room: () => the room (room.mjs), draw(f), set(spec, o), floor: () => the floor's depth
  //     plane, shade: () => the shadow catcher over it}
  const S = { open: false, host: null, cv: null, home: null, W: 400, H: 800, spec: null, mode: 'orbit', bcam: null, on: {}, things: null, lamp: [-200, 300, 650],
    raf: 0, last: 0, t: 0, frames: 0, dpr: 1, inset: [0, 0], fly: null, frameMs: [] };
  const cam = new PerspectiveCamera(40, 1, 2, 9000);
  // the free camera: the point it looks at on the floor (tx across, tz down the board), how far round (th: 0 from behind your end),
  // how far down from straight above (ph), how far away (d); and how fast each is still turning after a flick
  const O = { tx: 200, tz: 400, th: 0, ph: 0.9, d: 1400, vth: 0, vph: 0 };
  const LIM = { ph: [0.06, 1.36], d: [160, 3600] };

  // ---------------------------------------------------------------- the camera
  function fitDist() {                // far enough back that the room's width (the board and a little beyond) fills the screen's width
    const asp = cam.aspect || 0.5, vh = Math.tan(cam.fov * D2R / 2), hh = vh * asp, want = 290;
    return clamp(want / Math.max(0.05, Math.min(hh, vh * 1.25)), 600, 2600);
  }
  // the first view: the whole lab from behind your end, both platforms and the back wall between the menus (as close as that allows)
  function first() {
    const base = { tx: S.W / 2, tz: S.H * 0.47, th: 0, ph: 0.84, d: fitDist() };
    if (!S.host) return base;
    const keep = Object.assign({}, O), [w, h] = size(), v = new Vector3();
    const top = S.inset[0] * S.dpr + 6 * S.dpr, bot = h - S.inset[1] * S.dpr - 6 * S.dpr;
    const pts = [[S.W / 2, S.H + 40, 0], [S.W / 2, -175, 40], [-30, S.H, 0], [S.W + 30, S.H, 0]];
    let d = Math.min(base.d, 900);
    for (let i = 0; i < 60; i++) {
      Object.assign(O, base, { d }); orbitAim();
      const fits = pts.every(([x, y, z]) => { v.set(x, z, y).project(cam); const sx = (v.x + 1) / 2 * w, sy = (1 - v.y) / 2 * h; return v.z < 1 && sy > top && sy < bot && sx > -0.01 * w && sx < 1.01 * w; });
      if (fits) break;
      d *= 1.04;
    }
    Object.assign(O, keep); orbitAim();
    return Object.assign(base, { d: clamp(d, LIM.d[0], LIM.d[1]) });
  }
  function orbitAim() {
    const s = Math.sin(O.ph), c = Math.cos(O.ph);
    cam.position.set(O.tx + O.d * s * Math.sin(O.th), O.d * c, O.tz + O.d * s * Math.cos(O.th));
    cam.up.set(0, 1, 0); cam.lookAt(O.tx, 0, O.tz);
    cam.near = Math.max(2, O.d * 0.03); cam.far = O.d * 5 + 4000;
    const [w, h] = size(), sh = Math.round((S.inset[1] - S.inset[0]) / 2) * S.dpr;   // the menus cover the top and bottom: the point looked at sits in the middle of what's left
    cam.aspect = w / h;
    if (sh) cam.setViewOffset(w, h + 2 * Math.abs(sh), 0, sh > 0 ? 2 * sh : 0, w, h); else cam.clearViewOffset();
    cam.updateProjectionMatrix(); cam.updateMatrixWorld(true);
  }
  function setEye(eye) {
    if (S.mode === 'battle' && S.bcam && !S.fly) { aimCamera(eye, S.bcam); return; }
    orbitAim();
    eye.matrixWorld.copy(cam.matrixWorld); eye.matrixWorldInverse.copy(cam.matrixWorldInverse);
    eye.projectionMatrix.copy(cam.projectionMatrix); eye.projectionMatrixInverse.copy(cam.projectionMatrixInverse);
  }
  function battlePose(c) {           // the free camera's numbers nearest the battle camera's (to fly there before switching to it exactly)
    const th = c.deg * D2R, P = c.eye, t = P.z / Math.cos(th);   // its line of sight to the floor
    return { tx: P.x, tz: P.y - t * Math.sin(th), th: 0, ph: th, d: t };
  }
  function flyTo(to, ms, then) {
    S.fly = { from: { tx: O.tx, tz: O.tz, th: O.th, ph: O.ph, d: O.d }, to, t0: performance.now(), ms: Math.max(1, ms), then };
    O.vth = O.vph = 0;
    // the short way round
    const dth = ((to.th - O.th) % (2 * Math.PI) + 3 * Math.PI) % (2 * Math.PI) - Math.PI; S.fly.to = Object.assign({}, to, { th: O.th + dth });
  }
  function stepCam(dt) {
    if (S.fly) {
      const F = S.fly, u = clamp((performance.now() - F.t0) / F.ms, 0, 1), e = ease(u);
      for (const k of ['tx', 'tz', 'th', 'ph', 'd']) O[k] = F.from[k] + (F.to[k] - F.from[k]) * e;
      if (u >= 1) { S.fly = null; if (F.then) F.then(); }
      return;
    }
    if (S.drag) return;
    if (Math.abs(O.vth) + Math.abs(O.vph) > 1e-4) {   // a flick keeps turning, slowing to a stop
      O.th += O.vth * dt; O.ph = clamp(O.ph + O.vph * dt, LIM.ph[0], LIM.ph[1]);
      const k = Math.exp(-dt * 4.2); O.vth *= k; O.vph *= k;
    }
  }
  function keepIn() {
    O.ph = clamp(O.ph, LIM.ph[0], LIM.ph[1]); O.d = clamp(O.d, LIM.d[0], LIM.d[1]);
    O.tx = clamp(O.tx, -260, S.W + 260); O.tz = clamp(O.tz, -260, S.H + 280);
  }


  // ---------------------------------------------------------------- touches: turn, move, zoom
  const P = new Map();
  let G0 = null;                      // the gesture: {kind: 'orbit' | 'pan' | 'pinch', start, moved, ...}
  const rel = e => { const r = S.host.getBoundingClientRect(); return { x: e.clientX - r.left, y: e.clientY - r.top }; };
  function pinchState() { const [a, b] = [...P.values()]; return { mid: { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 }, dist: Math.hypot(a.x - b.x, a.y - b.y) }; }
  function down(e) {
    if (!S.open || e.button > 0 && e.pointerType === 'mouse' && e.button !== 2) return;
    const p = rel(e); P.set(e.pointerId, p);
    try { S.host.setPointerCapture(e.pointerId); } catch (err) {}
    if (S.fly && S.mode === 'orbit') S.fly = null;
    if (P.size === 1) {
      G0 = { kind: e.button === 2 || e.shiftKey ? 'pan' : 'orbit', start: p, last: p, t: performance.now(), moved: false };
      O.vth = O.vph = 0; S.drag = true;
    } else if (P.size === 2) G0 = Object.assign({ kind: 'pinch', moved: true }, pinchState());
  }
  function move(e) {
    if (!P.has(e.pointerId) || !G0) return;
    const p = rel(e); P.set(e.pointerId, p);
    if (G0.kind === 'pinch' && P.size >= 2) {
      if (S.mode !== 'orbit') return;
      const q = pinchState();
      if (q.dist > 1 && G0.dist > 1) O.d = clamp(O.d * G0.dist / q.dist, LIM.d[0], LIM.d[1]);
      pan(q.mid.x - G0.mid.x, q.mid.y - G0.mid.y);
      G0.mid = q.mid; G0.dist = q.dist; keepIn(); return;
    }
    const dx = p.x - G0.last.x, dy = p.y - G0.last.y, dt = Math.max(1, performance.now() - G0.t) / 1000;
    if (!G0.moved && Math.hypot(p.x - G0.start.x, p.y - G0.start.y) > 7) G0.moved = true;
    G0.last = p; G0.t = performance.now();
    if (!G0.moved || S.mode !== 'orbit') return;
    if (G0.kind === 'pan') { pan(dx, dy); keepIn(); return; }
    const h = S.host.clientHeight || 600, a = 2 * Math.PI / h;
    O.th -= dx * a * 0.9; O.ph = clamp(O.ph - dy * a * 0.7, LIM.ph[0], LIM.ph[1]);
    O.vth = -dx * a * 0.9 / dt * 0.55; O.vph = -dy * a * 0.7 / dt * 0.55;
  }
  function up(e) {
    if (!P.has(e.pointerId)) return;
    P.delete(e.pointerId);
    try { S.host.releasePointerCapture(e.pointerId); } catch (err) {}
    if (G0 && G0.kind === 'pinch') { if (P.size === 1) { const [q] = [...P.values()]; G0 = { kind: 'orbit', start: q, last: q, t: performance.now(), moved: true }; } else if (!P.size) { G0 = null; S.drag = false; } return; }
    const g = G0; G0 = null; S.drag = false;
    if (g && performance.now() - g.t > 90) O.vth = O.vph = 0;   // (held still before letting go: no flick)
  }
  function pan(dx, dy) {              // the floor follows the fingers
    const h = S.host.clientHeight || 600, k = 2 * O.d * Math.tan(cam.fov * D2R / 2) / h;
    const rx = Math.cos(O.th), rz = -Math.sin(O.th), fx = -Math.sin(O.th), fz = -Math.cos(O.th), lean = 1 / Math.max(0.35, Math.cos(O.ph));
    O.tx -= (rx * dx - fx * dy * lean) * k; O.tz -= (rz * dx - fz * dy * lean) * k;
  }
  function wheel(e) {
    if (!S.open || S.mode !== 'orbit') return;
    e.preventDefault(); S.fly = null;
    O.d = clamp(O.d * Math.exp(e.deltaY * (e.ctrlKey ? 0.01 : 0.0012)), LIM.d[0], LIM.d[1]);
  }
  const noMenu = e => e.preventDefault();

  // ---------------------------------------------------------------- screen and board
  const _o = new Vector3(), _d = new Vector3();
  function floorAt(x, y, z = 0) {      // the board point under a point of the host (its CSS px), from the camera as last drawn
    if (!S.open || !S.cv) return null;
    const eye = X.eye, r = S.host.getBoundingClientRect(), c = S.cv.getBoundingClientRect();
    const nx = ((x + r.left - c.left) / c.width) * 2 - 1, ny = -(((y + r.top - c.top) / c.height) * 2 - 1);
    _o.setFromMatrixPosition(eye.matrixWorld);
    _d.set(nx, ny, 0.5).applyMatrix4(eye.projectionMatrixInverse).applyMatrix4(eye.matrixWorld).sub(_o).normalize();
    if (Math.abs(_d.y) < 1e-5) return null;
    const t = (z - _o.y) / _d.y; if (t <= 0) return null;
    return { x: _o.x + _d.x * t, y: _o.z + _d.z * t, z };
  }
  function project(x, y, z = 0) {
    const v = new Vector3(x, z, y).project(X.eye), r = S.host.getBoundingClientRect(), c = S.cv.getBoundingClientRect();
    return { x: (v.x + 1) / 2 * c.width + c.left - r.left, y: (1 - v.y) / 2 * c.height + c.top - r.top, front: v.z < 1 };
  }

  // ---------------------------------------------------------------- pictures: what the inventory shows
  const THUMB = new Map();
  function sprayed(kind, C, id, px) {   // spray-painted lines or pipes, from the paint that goes on them (undefined: something else's picture; null: the screen draws it)
    if (kind !== 'markings' && kind !== 'railing') return undefined;
    const p = (kind === 'markings' ? C.markings : C.railings)[id]; if (!p || p.ends !== 'spray' && p.style !== 'pipes') return null;
    const c = document.createElement('canvas'); c.width = c.height = px; const g = c.getContext('2d');
    g.fillStyle = '#4b4c56'; g.fillRect(0, 0, px, px);
    if (kind === 'markings') {          // the tape across both ends, the line across the middle
      const w = 110, k = px / w, t = 24 * k;
      g.drawImage(sprayTape(w, 16, k * 1.5, p.sprays, 11, false), 0, px * 0.05, px, t); g.drawImage(sprayTape(w, 16, k * 1.5, p.sprays, 29, true), 0, px * 0.95 - t, px, t);
      const l = sprayLine(400, 16, 3, p.centerCol, p.dots, 7), q = l.width * 0.2; g.drawImage(l, q * 0.95, 0, q, l.height, 0, px / 2 - px * 0.1, px, px * 0.2);
    } else {                            // a pipe across the picture, a clamp round it with its light
      const pipe = sprayPipe(34, 90, 180, 360, p.sprays, 'col', 5), y = px * 0.24, h = px * 0.5;
      g.fillStyle = '#1b1c23'; g.fillRect(0, px * 0.66, px, px * 0.2);
      g.save(); g.translate(0, y + h); g.rotate(-Math.PI / 2); g.drawImage(pipe, 45, 0, 90, 360, 0, 0, h, px); g.restore();
      const round = (x, w, y0, hh, col) => { g.fillStyle = col; g.fillRect(x, y0, w, hh); const s = g.createLinearGradient(0, y0, 0, y0 + hh); s.addColorStop(0, 'rgba(0,0,0,.45)'); s.addColorStop(0.28, 'rgba(255,255,255,.34)'); s.addColorStop(0.5, 'rgba(0,0,0,.05)'); s.addColorStop(1, 'rgba(0,0,0,.72)'); g.fillStyle = s; g.fillRect(x, y0, w, hh); };
      round(0, px, y, h, 'rgba(0,0,0,0)');
      round(px * 0.3, px * 0.4, y - px * 0.03, h + px * 0.06, '#33353e'); for (const x of [0.27, 0.65]) round(px * x, px * 0.08, y - px * 0.06, h + px * 0.12, p.post);
      g.save(); g.shadowColor = C.lights.spray.tubes[0]; g.shadowBlur = px * 0.09; g.fillStyle = '#c9f8ff'; for (let i = 0; i < 2; i++) g.fillRect(px * 0.385, y + h * 0.34, px * 0.23, px * 0.085); g.restore();
    }
    return c.toDataURL('image/png');
  }
  function thumb(kind, id, px = 160) {  // a floor, outer floor or wall as its own picture paints it
    const k = kind + '|' + id + '|' + px; if (THUMB.has(k)) return THUMB.get(k);
    const K = window.LFArenaKit; if (!K) return null;
    const paint = sprayed(kind, K.CATALOG, id, px); if (paint !== undefined) { if (paint) THUMB.set(k, paint); return paint; }
    const part = kind === 'floor' ? K.CATALOG.floors[id] : kind === 'deck' ? K.CATALOG.decks[id] : kind === 'walls' ? K.CATALOG.walls[id] : null;
    if (!part || kind === 'walls' && !part.col) return null;
    if (part.thumb) { THUMB.set(k, part.thumb); return part.thumb; }   // (a painted floor brings a small picture of itself)
    const c = document.createElement('canvas'); c.width = c.height = px; const g = c.getContext('2d');
    if (kind === 'walls') paintFloor(g, px, { gen: part.gen || 'wall', rep: 160, base: part.col, tint: part.tint || part.col, joint: part.seam, seam: part.seam, grain: 0.03 }, 'col', 3);
    else paintFloor(g, px, Object.assign({}, part.tex, { rep: part.tex.rep * 0.75 }), 'col', hash(id));   // a little closer than it lies, so its pattern reads in a small square
    const v = c.toDataURL('image/png'); THUMB.set(k, v); return v;
  }

  // ---------------------------------------------------------------- drawing
  function size() {
    const w = Math.max(16, Math.round((S.cv && S.cv.clientWidth || S.host.clientWidth || 360) * S.dpr)), h = Math.max(16, Math.round((S.cv && S.cv.clientHeight || S.host.clientHeight || 640) * S.dpr));
    return [w, h];
  }
  function draw() {
    const t0 = performance.now();
    let things = [];
    try { things = S.things ? S.things() || [] : []; } catch (e) { things = []; }
    X.draw({ lab: true, aim: setEye, px: size(), floor: { x: 0, y: 0, w: S.W, h: S.H }, things, light: { lamp: typeof S.lamp === 'function' ? S.lamp() : S.lamp, board: [S.W, S.H] }, fx: null });
    S.frames++;
    S.frameMs.push(performance.now() - t0); if (S.frameMs.length > 120) S.frameMs.shift();
  }
  function loop(now) {
    if (!S.open) return;
    S.raf = requestAnimationFrame(loop);
    const dt = S.last ? Math.min(0.05, (now - S.last) / 1000) : 0; S.last = now; S.t += dt;
    stepCam(dt); keepIn();
    draw();
  }

  // ---------------------------------------------------------------- open and close
  async function open(host, o = {}) {
    if (S.open) close();
    const R = X.R(); if (!R) throw new Error('the 3D arena has not started');
    S.host = host; S.cv = R.domElement; S.home = { parent: S.cv.parentNode, next: S.cv.nextSibling, style: S.cv.getAttribute('style') };
    S.W = o.W || 400; S.H = o.H || 800; S.things = o.things || null; S.on = o.on || {}; S.lamp = o.lamp || S.lamp; S.dpr = Math.min(2, Math.max(1, o.dpr || window.devicePixelRatio || 1));
    S.mode = 'orbit'; S.bcam = null; S.fly = null; S.frames = 0; S.frameMs = [];
    host.appendChild(S.cv); S.cv.removeAttribute('style');
    S.floorVis = [X.floor().visible, X.shade().visible]; X.floor().visible = false; X.shade().visible = false;   // (the playfield's own floor is drawn live here, not as the 2D picture under the canvas)
    S.open = true;
    host.addEventListener('pointerdown', down); host.addEventListener('pointermove', move);
    host.addEventListener('pointerup', up); host.addEventListener('pointercancel', up); host.addEventListener('wheel', wheel, { passive: false }); host.addEventListener('contextmenu', noMenu);
    if (o.spec) await set(o.spec);
    Object.assign(O, first(), o.from || {});
    S.last = 0; S.raf = requestAnimationFrame(loop);
    draw();
    return info();
  }
  async function set(spec) {
    S.spec = spec;
    const r = await X.set(spec, { W: S.W, H: S.H });
    const ROOM = X.room(); if (ROOM && S.open) ROOM.bake.visible = true;
    return r;
  }
  function close() {
    if (!S.open) return;
    S.open = false; cancelAnimationFrame(S.raf); S.raf = 0;
    const h = S.host;
    h.removeEventListener('pointerdown', down); h.removeEventListener('pointermove', move);
    h.removeEventListener('pointerup', up); h.removeEventListener('pointercancel', up); h.removeEventListener('wheel', wheel); h.removeEventListener('contextmenu', noMenu);
    P.clear(); G0 = null; S.drag = false;
    X.floor().visible = S.floorVis ? S.floorVis[0] : true; X.shade().visible = S.floorVis ? S.floorVis[1] : true;
    const ROOM = X.room(); if (ROOM) ROOM.bake.visible = false;
    if (S.home && S.home.parent) { S.home.parent.insertBefore(S.cv, S.home.next && S.home.next.parentNode === S.home.parent ? S.home.next : null); if (S.home.style != null) S.cv.setAttribute('style', S.home.style); }
    S.host = null;
  }
  function view(mode, bcam) {
    if (mode === 'battle' && bcam) {
      S.bcam = bcam; const to = battlePose(bcam), was = S.mode;
      S.mode = 'battle';
      if (was === 'orbit') { S.back = { tx: O.tx, tz: O.tz, th: O.th, ph: O.ph, d: O.d }; flyTo(to, 650, () => { if (S.on.view) S.on.view('battle'); }); }
    } else {
      if (S.mode === 'battle') { Object.assign(O, battlePose(S.bcam)); flyTo(S.back || first(), 650, () => { if (S.on.view) S.on.view('orbit'); }); }
      S.mode = 'orbit';
    }
    return S.mode;
  }
  function info() {
    const avg = S.frameMs.length ? S.frameMs.reduce((a, b) => a + b, 0) / S.frameMs.length : 0;
    return { open: S.open, view: S.mode, flying: !!S.fly, frames: S.frames, ms: +avg.toFixed(2), cam: { tx: +O.tx.toFixed(1), tz: +O.tz.toFixed(1), th: +O.th.toFixed(3), ph: +O.ph.toFixed(3), d: +O.d.toFixed(1) },
      px: S.cv ? [S.cv.width, S.cv.height] : null };
  }

  return {
    open, close, set, view, info, thumb, floorAt, project, draw,
    home(ms = 600) { S.mode = 'orbit'; flyTo(first(), ms); }, firstView: () => first(),
    fly(to, ms = 600) { flyTo(Object.assign({}, O, to), ms); },
    inset(top, bottom) { S.inset = [top || 0, bottom || 0]; },
    isOpen: () => S.open, get orbit() { return Object.assign({}, O); }, set orbit(v) { Object.assign(O, v); keepIn(); }, get mode() { return S.mode; }
  };
}
