// The specialization wheel's stage (js/ui/spec.js): eight stands round a turning wheel, one of them in front, each with its robot, its
// aura and whatever stands beside it. It is drawn by the arena's own renderer, its canvas moved into the screen while it is open and put
// back as it closes (as the lab's customizing screen does it, showroom.mjs), so there is never a second WebGL context. Its scene is lit
// by the same kinds of lights as a match, so it uses the shaders a match has already built.
//
//   LFArena3D.wheel.open(host, {n: how many stands, dpr})      true: it is open
//   .draw({turn: which stand is in front (a fraction while it turns; it never ends, 8 is 0 again), stands: i => stand or null, box: {top, bottom}: how much of the screen's
//          top and bottom, in CSS px, is not the stage's})
//       a stand: {col: [r, g, b], things: [thing, ...]}: things as LFArena3D.draw has them (x to its left as it faces you... see below), on a round floor 26 across the radius
//          whose top is z 0. x: right, y: toward you, z: up. A thing's far: false leaves it out of the stands that aren't in front; dim: how dark it is made (the robot's)
//   .sharp(dpr)   drawn less sharp, on a phone that can't keep up
//   .close()      the canvas goes back, and everything made for it is let go
//   .ready(names) those models made, and their shaders built, before they are needed (a promise)
//   .info()       {open, frames, ms: how long a frame takes to hand over, px, drawn}
import {
  Scene, Group, PerspectiveCamera, HemisphereLight, SpotLight, PointLight, Mesh, PlaneGeometry, ShaderMaterial, ShadowMaterial, Color, SRGBColorSpace, Vector3
} from 'three';

const STEP = 2 * Math.PI, clamp = (v, a, b) => Math.min(b, Math.max(a, v));
export const STAND_R = 26, STAND_H = 6.5;   // a stand: the platform of a match (MADE.dais), 1.3 as big

export function makeWheel(X) {              // X: {R(), env(), envK(), instance, pose(m), fig(), nap(), asleep(), LIT, TIME, shadowMap, before(): the one-pixel passes that warm shaders up, before a frame rather than over it}
  const S = { open: false, n: 8, dpr: 2, frames: 0, ms: [], drawn: 0 };
  let W = null;                              // {scene, cam, sun, glow, floor, back, shade, stands: Map}
  const _c = new Color(), _v = new Vector3();

  function build() {
    const scene = new Scene(), cam = new PerspectiveCamera(24, 1, 60, 1600);
    scene.environment = X.env(); scene.environmentIntensity = X.envK();
    scene.add(new HemisphereLight(0xdfe4ff, 0x3b2f5c, 0.62));
    const glow = new PointLight(0xffffff, 0, 130, 0); glow.position.set(-8, 34, 26); scene.add(glow);   // (the class's own light on what stands in front)
    const sun = new SpotLight(0xfff6ea, 2.2, 0, 0.42, 0.6, 0); sun.position.set(-150, 330, 210); sun.target.position.set(0, 18, 0); sun.castShadow = true;
    sun.shadow.mapSize.set(1024, 1024); sun.shadow.camera.near = 150; sun.shadow.camera.far = 760; sun.shadow.bias = -0.0006; sun.shadow.normalBias = 0.5; sun.shadow.radius = 3; sun.shadow.map = X.shadowMap(1024);
    scene.add(sun, sun.target);
    // what is behind: the lab at night, out of focus, with a wash of the class's light; and the floor, going into it
    const U = { uC: { value: new Color() }, uT: X.TIME, uTurn: { value: 0 }, uFlare: { value: 0 }, uAsp: { value: 1 }, uMid: { value: 0.5 } };
    const back = new Mesh(new PlaneGeometry(2, 2), new ShaderMaterial({ uniforms: U, depthTest: false, depthWrite: false, toneMapped: false,
      vertexShader: 'varying vec2 vU; void main() { vU = position.xy; gl_Position = vec4(position.xy, 1.0, 1.0); }',
      fragmentShader: `uniform vec3 uC; uniform float uAsp, uMid, uFlare, uT, uTurn; varying vec2 vU;
float bar(float x, float c, float w) { return smoothstep(w, w * 0.2, abs(x - c)); }
void main() { vec2 p = vec2(vU.x * uAsp, vU.y - uMid); float d = length(p * vec2(1.0, 0.82)); vec3 c = mix(vec3(0.115, 0.085, 0.25), vec3(0.035, 0.026, 0.095), smoothstep(-0.3, 1.1, abs(vU.y - uMid)));
  c += uC * (0.52 * exp(-d * 2.5) + 0.12 * exp(-d * 0.9)) * (1.0 + 1.6 * uFlare);
  float x = p.x / max(uAsp, 0.45) + uTurn * 0.5, f = fract(x * 2.2) - 0.5; float beams = bar(f, 0.0, 0.16) * 0.35 + bar(f, 0.27, 0.035) * 0.4; c += (vec3(0.16, 0.13, 0.34) + uC * 0.2) * beams * smoothstep(-0.12, 0.35, p.y) * exp(-abs(p.y - 0.25) * 1.6) * 0.55;   // tall lit panels in the far wall, sliding by as it turns
  gl_FragColor = vec4(c + (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0, 1.0); }` }));
    back.frustumCulled = false; back.renderOrder = -10; scene.add(back);
    const floor = new Mesh(new PlaneGeometry(1200, 900), new ShaderMaterial({ uniforms: U, transparent: true, depthWrite: false, toneMapped: false,
      vertexShader: 'varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }',
      fragmentShader: `uniform vec3 uC; uniform float uTurn, uFlare; varying vec3 vW;
float h(vec2 p) { vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float n(vec2 p) { vec2 i = floor(p), f = fract(p), u = f * f * (3.0 - 2.0 * f); return mix(mix(h(i), h(i + vec2(1, 0)), u.x), mix(h(i + vec2(0, 1)), h(i + vec2(1, 1)), u.x), u.y); }
void main() { vec2 q = vW.xz - vec2(0.0, -${'62.0'}); float r = length(q), a = atan(q.x, q.y) - uTurn, k = a / 6.2831853;   // the wheel itself: a great turntable, its middle behind the stand in front
  float t = 0.5 * n(q * 0.05) + 0.3 * n(q * 0.21) + 0.2 * n(q * 0.9); vec3 c = mix(vec3(0.075, 0.055, 0.15), vec3(0.15, 0.115, 0.27), t);
  float in1 = 1.0 - smoothstep(107.0, 108.2, r), rim = exp(-abs(r - 108.0) * 0.55), tick = smoothstep(0.42, 0.47, abs(fract(k * 72.0) - 0.5)) * smoothstep(96.0, 97.0, r) * smoothstep(104.0, 103.0, r); c *= mix(0.62, 1.0, in1); c += (uC * 0.75 + 0.12) * rim * 0.55 + uC * tick * 0.5;
  float d = length(vW.xz); c += uC * (0.5 * exp(-max(d - 20.0, 0.0) * 0.045) + 0.1 * exp(-d * 0.012)) * (1.0 + 1.8 * uFlare); c *= mix(0.42, 1.0, smoothstep(24.0, 34.0, d));   // its light on the floor, and the dark right under the stand
  float al = 1.0 - smoothstep(120.0, 330.0, length(vW.xz * vec2(1.0, 1.0))); gl_FragColor = vec4(c, al); }` }));
    floor.rotation.x = -Math.PI / 2; floor.position.y = -STAND_H; floor.renderOrder = -9; scene.add(floor);
    W = { scene, cam, sun, glow, U, back, floor, stands: new Map() };
  }

  // ---------- a stand and what is on it ----------
  function standOf(i) {
    let s = W.stands.get(i); if (s) return s;
    s = { grp: new Group(), live: new Map(), stamp: 0 }; W.scene.add(s.grp); W.stands.set(i, s); return s;
  }
  function put(s, t, front, dim) {
    let I = s.live.get(t.key);
    if (I && I.name !== t.m) { s.grp.remove(I.hold); s.live.delete(t.key); I = null; }
    if (!I) { I = X.instance(t.m, false); if (!I) return; I.hold.traverse(o => { if (o.isMesh) o.frustumCulled = false; }); s.grp.add(I.hold); s.live.set(t.key, I); }
    I.seen = s.stamp; I.hold.visible = true;
    if (I.made && I.made.pose) I.made.pose(I, t);
    else {
      I.hold.position.set(t.x, t.z || 0, t.y); I.hold.rotation.set(t.pitch || 0, -(t.yaw || 0), -(t.roll || 0), 'YXZ'); if (t.sc) I.hold.scale.set(...t.sc); else I.hold.scale.setScalar(t.s || 1);
      const P = !I.made && X.pose(t.m); if (P) P(I, t.pose || {}, t);
    }
    if (t.m === 'bot') {                     // the whole robot in front, the lighter one for its neighbours; lit less the further off it is
      const D = I.root.userData, F = X.fig(), px = X.R().domElement.height / 2 * W.cam.projectionMatrix.elements[5] * s.grp.scale.x * (t.s || 1) / Math.max(1, W.cam.position.distanceTo(s.grp.position));
      if (F.lite) D.mesh.geometry = front ? F.g : F.lite;
      D.U.uPx.value = 1 / Math.max(px, 0.1); D.U.uLit.value = dim;
    }
    return I;
  }

  function draw(f) {
    if (!S.open || !W) return false;
    const R = X.R(); if (!R || R.getContext().isContextLost()) return false;
    const t0 = performance.now(), cv = R.domElement, cw = S.host.clientWidth || 360, ch = S.host.clientHeight || 640, w = Math.round(cw * S.dpr), h = Math.round(ch * S.dpr);
    if (cv.width !== w || cv.height !== h) R.setSize(w, h, false);
    X.before(); X.TIME.value = f.time == null ? performance.now() / 1000 : f.time;
    // the camera: the stand in front fills the room between box.top and box.bottom, or the width
    const box = f.box || { top: 0, bottom: 0 }, room = Math.max(80, ch - box.top - box.bottom), k = Math.max(76 / room, (f.wide || 92) / cw), cam = W.cam;   // k: units to a CSS px where the stand in front is
    const D = ch * k / (2 * Math.tan(cam.fov * Math.PI / 360)), el = 0.17, mid = 27;
    cam.position.set(0, mid + Math.sin(el) * D, Math.cos(el) * D); cam.near = D * 0.25; cam.far = D + 900; cam.aspect = cw / ch;
    cam.setViewOffset(cw, ch, 0, ch / 2 - (box.top + room / 2), cw, ch); cam.lookAt(0, mid, 0); cam.updateMatrixWorld(); cam.updateProjectionMatrix();
    W.U.uAsp.value = cw / ch; W.U.uMid.value = 1 - 2 * (box.top + room * 0.52) / ch; W.U.uTurn.value = f.turn / S.n * STEP; W.U.uFlare.value = f.flare || 0;
    const n = S.n, mix = [0, 0, 0]; let whole = 0; S.drawn = 0;
    for (let i = 0; i < n; i++) {
      let a = ((i - f.turn) % n + n) % n; if (a > n / 2) a -= n; const aa = Math.abs(a), s0 = W.stands.get(i);
      if (aa > 2.3) { if (s0) s0.grp.visible = false; continue; }
      const st = f.stands(i, a); if (!st) { if (s0) s0.grp.visible = false; continue; }
      const s = standOf(i), th = a / n * STEP, near = clamp(1 - aa, 0, 1), sz = 0.40 + 0.22 * clamp(2 - aa, 0, 1) + 0.38 * near * near * (3 - 2 * near), dim = 0.42 + 0.58 * near;
      s.grp.visible = true; s.stamp++; S.drawn++;
      s.grp.position.set(Math.sin(th) * 58, -STAND_H * (1 - sz), -(1 - Math.cos(th)) * 62 - 6 * Math.min(1, aa)); s.grp.rotation.y = th * 0.55; s.grp.scale.setScalar(sz);
      const c = st.col, wk = near * near; for (let j = 0; j < 3; j++) mix[j] += c[j] * wk; whole += wk;
      put(s, { key: 'dais', m: 'dais', x: 0, y: 0, z: -STAND_H, s: STAND_R / 20, col: c.map(v => v * (0.35 + 0.65 * near)), flash: st.flash || 0 }, aa < 0.5, dim);
      for (const t of st.things) if (t.far !== false || aa < 1.02) put(s, t, aa < 0.62, dim);
      for (const [key, I] of s.live) if (I.seen !== s.stamp) I.hold.visible = false;
    }
    if (whole > 0) for (let j = 0; j < 3; j++) mix[j] /= whole;
    W.U.uC.value.setRGB(...mix); W.glow.color.setRGB(mix[0], mix[1], mix[2], SRGBColorSpace); W.glow.intensity = 1.1 + 2.6 * (f.flare || 0);
    const lk = X.LIT.k.value; X.LIT.k.value = 0;   // (no window here: no sunny patches)
    try { R.render(W.scene, cam); } finally { X.LIT.k.value = lk; }
    S.frames++; S.ms.push(performance.now() - t0); if (S.ms.length > 90) S.ms.shift();
    return true;
  }
  // where a point of the stand in front is on the screen (CSS px of the host)
  function at(x, y, z) { _v.set(x, z, y).project(W.cam); return [(_v.x + 1) / 2 * S.host.clientWidth, (1 - _v.y) / 2 * S.host.clientHeight]; }

  function open(host, o = {}) {
    if (S.open) close();
    const R = X.R(); if (!R || !X.fig()) return false;
    S.cv = R.domElement; S.home = { parent: S.cv.parentNode, next: S.cv.nextSibling, style: S.cv.getAttribute('style'), slept: X.asleep() };
    S.host = host; S.n = o.n || 8; S.dpr = clamp(o.dpr || window.devicePixelRatio || 1, 1, 2); S.frames = 0; S.ms = [];
    build(); host.appendChild(S.cv); S.cv.removeAttribute('style'); S.open = true;
    return true;
  }
  function close() {
    if (!S.open) return;
    S.open = false;
    const R = X.R(), H = S.home;
    if (H && H.parent) { H.parent.insertBefore(S.cv, H.next && H.next.parentNode === H.parent ? H.next : null); if (H.style != null) S.cv.setAttribute('style', H.style); else S.cv.removeAttribute('style'); }
    for (const s of W.stands.values()) for (const I of s.live.values()) I.hold.traverse(o => {      // its own materials go; shapes and pictures are shared with the arena's
      if (!o.isMesh && !o.isPoints) return; for (const m of [].concat(o.material)) m.dispose(); if (o.customDepthMaterial) o.customDepthMaterial.dispose();
    });
    W.sun.shadow.map.dispose(); if (W.sun.shadow.map.depthTexture) W.sun.shadow.map.depthTexture.dispose(); W.sun.dispose(); W.glow.dispose();
    for (const m of [W.back, W.floor]) { m.geometry.dispose(); m.material.dispose(); }
    W = null; S.host = S.cv = null;
    if (H && H.slept) X.nap(); else R.clear();
  }
  async function ready(names) {              // (the shaders of what comes next, built side by side while something else is on the screen)
    if (!W) return;
    for (const m of names) {
      if (!S.open) return; const I = X.instance(m, false); if (!I) continue;
      try { await X.R().compileAsync(I.hold, W.cam, W.scene); } catch (e) {}
      await new Promise(r => setTimeout(r, 0));
    }
  }
  return { open, close, draw, ready, at, sharp(d) { S.dpr = clamp(d, 1, 2); }, get isOpen() { return S.open; }, info() { const a = S.ms; return { open: S.open, frames: S.frames, ms: a.length ? +(a.reduce((x, y) => x + y, 0) / a.length).toFixed(2) : 0, worst: a.length ? +Math.max(...a).toFixed(2) : 0, drawn: S.drawn, px: S.cv ? [S.cv.width, S.cv.height] : null, calls: X.R() ? X.R().info.render.calls : 0, tris: X.R() ? X.R().info.render.triangles : 0 }; } };
}
