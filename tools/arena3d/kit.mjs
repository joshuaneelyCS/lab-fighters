// A case opening, in 3D (the film itself, what happens when, is the case reveal in index.html: KIT, kit3). One canvas over the whole screen:
// the room (a picture rendered for it, tools/shop/art.py room, and the same room lit by what comes out of the case), the case on the
// room's platform, and every light, spark and beam as one batch of little pictures. Nothing here keeps time: it draws the moment it is given.
//
//   const st = await LFArena3D.kit({canvas, models: LFCaseModels})       js/case-models.js: {small, large, advanced (GLBs), room, lit: {...}}
//   await st.use(tier)                       the case that opens: 'small', 'large' or 'advanced'
//   st.size(w, h, dpr)                       the screen, in CSS px
//   st.pose({zoom, up, x, y, case: {...}})   the camera and the case for this frame; then st.at('mouth' | 'top' | 'foot' | 'mid') is where that is on screen
//   st.put(front, name, x, y, w, h, o)       a light over (front) or behind the case: CSS px, o: {a, c: [r, g, b] 0-1, rot, add, hot}
//   st.draw({lit, seams, open, inside, color})     paints it; st.rest() lets the screen's memory go between openings; st.close() ends it
import { picsStay } from './lost.mjs';
import { WebGLRenderer, SRGBColorSpace, NeutralToneMapping, NoToneMapping, PMREMGenerator, Scene, Mesh, BoxGeometry, SphereGeometry, MeshBasicMaterial, MeshStandardMaterial, BackSide, Color, PerspectiveCamera, PlaneGeometry,
  ShaderMaterial, Texture, CanvasTexture, LinearFilter, LinearMipmapLinearFilter, InstancedBufferGeometry, InstancedBufferAttribute, BufferAttribute, DynamicDrawUsage, CustomBlending, AddEquation, OneFactor, OneMinusSrcAlphaFactor, Vector2, Vector3, Vector4,
  DirectionalLight, PointLight, Group, OrthographicCamera } from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

// the room's picture: its camera (as ROOM in tools/shop/art.py), and how much more than the screen it shows. FOOT: the platform's middle,
// down the camera's own view; DEEP: how far off it is
const CAM = { at: [0, 3.7, 12], to: [0, 1.75, 0], fov: 41, over: 1.2, w: 964, h: 2096 }, NARROW = 0.46;
const DIP = Math.atan2(CAM.at[1] - CAM.to[1], CAM.at[2]), HALF = Math.tan(CAM.fov * Math.PI / 360), FOOT = 0.5 + Math.tan(Math.atan2(CAM.at[1], CAM.at[2]) - DIP) / HALF / 2, DEEP = CAM.at[2] * Math.cos(DIP) + CAM.at[1] * Math.sin(DIP);
const SIZE = { small: 2.1, large: 2.45, advanced: 2.15 };            // how wide each case stands on the platform
const MAX = 900;                                                       // lights at once, behind the case and over it

// ---------- the little pictures ----------
// all white, coloured as they are drawn, on one sheet
function sheet() {
  const c = document.createElement('canvas'); c.width = c.height = 1024; const x = c.getContext('2d'), at = {}; x.globalCompositeOperation = 'lighter';
  const cell = (name, X, Y, W, H, f) => { at[name] = [(X + 1) / 1024, (Y + 1) / 1024, (W - 2) / 1024, (H - 2) / 1024]; x.save(); x.beginPath(); x.rect(X, Y, W, H); x.clip(); x.translate(X + W / 2, Y + H / 2); f(W / 2, H / 2); x.restore(); };
  const round = stops => r => { const g = x.createRadialGradient(0, 0, 0, 0, 0, r); for (const [a, v] of stops) g.addColorStop(a, `rgba(255,255,255,${v})`); x.fillStyle = g; x.fillRect(-r, -r, 2 * r, 2 * r); };
  cell('halo', 512, 0, 256, 256, round([[0, 0.85], [0.1, 0.6], [0.3, 0.25], [0.6, 0.07], [1, 0]]));
  cell('core', 768, 0, 256, 256, round([[0, 1], [0.18, 0.82], [0.45, 0.25], [1, 0]]));
  cell('ring', 512, 256, 256, 256, round([[0, 0], [0.66, 0], [0.84, 0.8], [0.9, 0.5], [1, 0]]));
  cell('bokeh', 768, 256, 128, 128, round([[0, 0.3], [0.7, 0.36], [0.87, 0.44], [0.96, 0.12], [1, 0]]));
  cell('spark', 896, 256, 128, 128, round([[0, 1], [0.14, 0.9], [0.4, 0.26], [1, 0]]));
  cell('puff', 768, 384, 128, 128, round([[0, 0.5], [0.45, 0.24], [1, 0]]));
  cell('soft', 896, 384, 128, 128, round([[0, 1], [0.35, 0.72], [0.7, 0.24], [1, 0]]));
  cell('star', 256, 512, 128, 128, r => { round([[0, 0.8], [0.3, 0.2], [0.6, 0]])(r); const g = x.createRadialGradient(0, 0, 0, 0, 0, r); g.addColorStop(0, '#fff'); g.addColorStop(0.5, 'rgba(255,255,255,.4)'); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.beginPath(); for (let i = 0; i < 8; i++) { const a = Math.PI / 4 * i, k = i % 2 ? 0.1 * r : r; x.lineTo(Math.cos(a) * k, Math.sin(a) * k); } x.closePath(); x.fill(); });
  const bar = (along, across) => (w, h) => { x.globalCompositeOperation = 'source-over'; const g = x.createLinearGradient(-w, 0, w, 0); for (const [a, v] of across) g.addColorStop(a, `rgba(255,255,255,${v})`); x.fillStyle = g; x.fillRect(-w, -h, 2 * w, 2 * h); x.globalCompositeOperation = 'destination-in'; const m = x.createLinearGradient(0, -h, 0, h); for (const [a, v] of along) m.addColorStop(a, `rgba(0,0,0,${v})`); x.fillStyle = m; x.fillRect(-w, -h, 2 * w, 2 * h); };
  cell('beam', 0, 512, 256, 512, (w, h) => { x.globalCompositeOperation = 'source-over'; for (let j = -h; j < h; j++) { const u = (j + h) / (2 * h), half = w * (0.97 - 0.42 * u), k = Math.pow(u, 1.25), g = x.createLinearGradient(-half, 0, half, 0); g.addColorStop(0, 'rgba(255,255,255,0)'); g.addColorStop(0.25, `rgba(255,255,255,${0.35 * k})`); g.addColorStop(0.5, `rgba(255,255,255,${0.9 * k})`); g.addColorStop(0.75, `rgba(255,255,255,${0.35 * k})`); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; x.fillRect(-half, j, 2 * half, 1); } });
  cell('flare', 256, 896, 768, 128, bar([[0, 0], [0.42, 0.05], [0.5, 1], [0.58, 0.05], [1, 0]], [[0, 0], [0.3, 0.3], [0.5, 1], [0.7, 0.3], [1, 0]]));
  let s = 7919; const rnd = () => (s = s * 16807 % 2147483647) / 2147483647;
  cell('rays', 0, 0, 512, 512, () => { for (let i = 0; i < 17; i++) { const a = (i + rnd() * 0.7) * 2 * Math.PI / 17, w = 0.05 + 0.13 * rnd() ** 2, len = 250 * (0.55 + 0.45 * rnd()), k = 0.3 + 0.7 * rnd(), g = x.createRadialGradient(0, 0, 0, 0, 0, len); g.addColorStop(0, `rgba(255,255,255,${0.12 * k})`); g.addColorStop(0.3, `rgba(255,255,255,${0.07 * k})`); g.addColorStop(0.65, `rgba(255,255,255,${0.025 * k})`); g.addColorStop(1, 'rgba(255,255,255,0)'); x.fillStyle = g; for (let j = 1; j <= 9; j++) { const ww = w * j / 9; x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, len, a - ww, a + ww); x.closePath(); x.fill(); } } });
  const t = new CanvasTexture(c); t.flipY = false; t.generateMipmaps = true; t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; return { t, at };
}
class Batch {                                                          // a pile of lights, drawn in one go
  constructor(map, view) {
    const g = this.g = new InstancedBufferGeometry(), at = (n, k) => { const a = new InstancedBufferAttribute(new Float32Array(MAX * k), k); a.setUsage(DynamicDrawUsage); g.setAttribute(n, a); return a; };
    g.setAttribute('position', new BufferAttribute(new Float32Array([-0.5, -0.5, 0, 0.5, -0.5, 0, 0.5, 0.5, 0, -0.5, 0.5, 0]), 3)); g.setIndex([0, 2, 1, 0, 3, 2]);
    this.box = at('aBox', 4); this.uv = at('aUv', 4); this.ink = at('aInk', 4); this.how = at('aHow', 3); this.n = 0;
    this.m = new ShaderMaterial({ name: 'kit:lights', uniforms: { uMap: { value: map.t }, uView: view }, depthTest: false, depthWrite: false, transparent: true, blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor,
      vertexShader: 'attribute vec4 aBox, aUv, aInk; attribute vec3 aHow; uniform vec2 uView; varying vec2 vUv; varying vec4 vInk; varying vec2 vHow; void main() { float s = sin(aHow.x), c = cos(aHow.x); vec2 p = position.xy * aBox.zw; p = vec2(c * p.x - s * p.y, s * p.x + c * p.y) + aBox.xy; vUv = aUv.xy + (position.xy + 0.5) * aUv.zw; vInk = aInk; vHow = aHow.yz; gl_Position = vec4(p.x / uView.x * 2.0 - 1.0, 1.0 - p.y / uView.y * 2.0, 0.0, 1.0); }',
      fragmentShader: 'uniform sampler2D uMap; varying vec2 vUv; varying vec4 vInk; varying vec2 vHow; void main() { float t = texture2D(uMap, vUv).a; vec3 c = mix(vInk.rgb, vec3(1.0), vHow.y * smoothstep(0.45, 1.0, t)); float a = t * vInk.a; gl_FragColor = vec4(c * a, a * (1.0 - vHow.x)); }' });
    this.mesh = new Mesh(g, this.m); this.mesh.frustumCulled = false; this.map = map; g.instanceCount = 0;
  }
  put(name, x, y, w, h, o) {
    const i = this.n; if (i >= MAX || !(o.a > 0.003)) return; this.n++; const c = o.c, u = this.map.at[name];
    this.box.setXYZW(i, x, y, w, h); this.uv.setXYZW(i, u[0], u[1], u[2], u[3]); this.ink.setXYZW(i, c[0], c[1], c[2], Math.min(1, o.a)); this.how.setXYZ(i, o.rot || 0, o.add == null ? 1 : o.add, o.hot == null ? 1 : o.hot);
  }
  flush() { this.g.instanceCount = this.n; for (const a of [this.box, this.uv, this.ink, this.how]) { a.clearUpdateRanges(); a.addUpdateRange(0, Math.max(1, this.n) * a.itemSize); a.needsUpdate = true; } this.mesh.visible = this.n > 0; this.n = 0; }
}

function surroundings(R) {                                             // what the case reflects: the dark room, a big soft lamp in front, its neon on either side, the hatch behind
  const s = new Scene(), box = (c, k, x, y, z, w, h, d) => { const m = new Mesh(new BoxGeometry(w, h, d), new MeshBasicMaterial({ color: new Color(c).multiplyScalar(k) })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  s.add(new Mesh(new SphereGeometry(40, 16, 12), new MeshBasicMaterial({ color: new Color(0x141a44), side: BackSide })));
  box(0xffffff, 9, -7, 15, 16, 12, 7, 0.2); box(0xdfe8ff, 3, 10, 8, 18, 7, 10, 0.2); box(0x36d6ff, 7, -20, 4, 2, 3, 18, 0.2); box(0xff3fb4, 6, 20, 4, 2, 3, 18, 0.2); box(0x9a5bff, 5, 0, 8, -20, 16, 16, 0.2); box(0x2a6dff, 1.2, 0, -14, 8, 30, 12, 0.2);
  const g = new PMREMGenerator(R), t = g.fromScene(s, 0.02).texture; g.dispose(); s.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } }); return t;
}
const picture = src => new Promise((ok, no) => { const i = new Image(); i.onload = () => (i.decode ? i.decode().catch(() => {}) : Promise.resolve()).then(() => ok(i)); i.onerror = () => no(new Error('a picture of the room')); i.src = src; });

export function kitStage({ b64 }) {
  return async function open(o) {
    const R = new WebGLRenderer({ canvas: o.canvas, alpha: false, antialias: true, stencil: false, powerPreference: 'high-performance' });
    R.outputColorSpace = SRGBColorSpace; R.toneMapping = NeutralToneMapping; R.toneMappingExposure = 1; R.autoClear = false; R.setClearColor(0x03061a, 1);
    const M = o.models, env = surroundings(R), map = sheet(), view = { value: new Vector2(1, 1) }, flat = new OrthographicCamera(-1, 1, 1, -1, -1, 1), loader = picsStay(new GLTFLoader());
    const cam = new PerspectiveCamera(CAM.fov, 1, 1, 60); cam.position.fromArray(CAM.at); cam.lookAt(new Vector3().fromArray(CAM.to));
    // the room: its two pictures mixed in one pass
    const tex = i => { const t = new Texture(i); t.generateMipmaps = false; t.minFilter = t.magFilter = LinearFilter; t.needsUpdate = true; return t; };   // (kept as they are: the shader hands their colours straight on)
    const room = new ShaderMaterial({ name: 'kit:room', depthTest: false, depthWrite: false, uniforms: { uA: { value: tex(await picture(M.room)) }, uB: { value: null }, uPart: { value: new Vector4(0, 0, 1, 1) }, uLit: { value: 0 }, uDim: { value: 1 } },
      vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy * 2.0, 0.0, 1.0); }',
      fragmentShader: 'uniform sampler2D uA, uB; uniform vec4 uPart; uniform float uLit, uDim; varying vec2 vUv; void main() { vec2 p = uPart.xy + vUv * uPart.zw; vec3 c = mix(texture2D(uA, p).rgb, texture2D(uB, p).rgb, uLit); vec2 e = smoothstep(vec2(-0.02, -0.02), vec2(0.1, 0.03), p) * smoothstep(vec2(-0.02, -0.02), vec2(0.1, 0.03), 1.0 - p); gl_FragColor = vec4(c * uDim * e.x * e.y + vec3(0.012, 0.022, 0.09) * (1.0 - e.x * e.y), 1.0); }' });
    const quad = () => { const q = new Mesh(new PlaneGeometry(1, 1), null); q.frustumCulled = false; return q; }, back = new Scene(), front = new Scene(), wall = quad(); wall.material = room; wall.renderOrder = -1; back.add(wall);
    const B = new Batch(map, view), F = new Batch(map, view); back.add(B.mesh); front.add(F.mesh);
    // the case, and the lights on it
    const scene = new Scene(), holder = new Group(), key = new DirectionalLight(0xffffff, 1.5), rimC = new DirectionalLight(0x39d8ff, 2.2), rimP = new DirectionalLight(0xff4bc0, 1.8), hatch = new DirectionalLight(0x9a5bff, 2.4), inner = new PointLight(0xffffff, 0, 9, 1.6);
    scene.environment = env; scene.environmentIntensity = 0.62; key.position.set(-2, 6, 8); rimC.position.set(-7, 2.5, -1.5); rimP.position.set(7, 2.5, -1.5); hatch.position.set(0, 5, -8); scene.add(holder, key, rimC, rimP, hatch, inner);
    const sets = {}; let cur = null, dead = false, W = 1, H = 1, D = 1, V = null, calls = 0; const v3 = new Vector3(), where = {};
    async function load(tier) {
      if (sets[tier]) return sets[tier];
      const [g, pic] = await Promise.all([loader.parseAsync(b64(M[tier]), ''), picture(M.lit[tier])]), root = g.scene, lid = root.getObjectByName('LidHinge'), size = SIZE[tier], box = { w: 0, h: 0 }, glow = new Set();
      root.traverse(m => { if (!m.isMesh) return; m.geometry.computeBoundingBox(); const b = m.geometry.boundingBox, up = m.getWorldPosition(v3).y; box.w = Math.max(box.w, b.max.x - b.min.x); box.h = Math.max(box.h, up + b.max.y); const t = m.material; t.envMapIntensity = 1; t.roughness = 1; glow.add(t); });
      const k = size / box.w, fit = new Group(); fit.scale.setScalar(k); fit.add(root); const S = sets[tier] = { tier, fit, lid, k, w: size, h: box.h * k, glow: [...glow], lit: tex(pic), hinge: lid.position.clone(), fwd: tier === 'small' };   // (the briefcase stands on its edge and its lid falls forward; the others swing up and back)
      return S;
    }
    async function use(tier) {
      const S = await load(tier); if (dead) return; for (const k in sets) if (k !== tier) drop(k);
      if (cur !== S) { if (cur) holder.remove(cur.fit); cur = S; holder.add(S.fit); room.uniforms.uB.value = S.lit; }
      inner.intensity = 1; R.setViewport(0, 0, 4, 4); if (R.compileAsync) await Promise.all([R.compileAsync(scene, cam), R.compileAsync(back, flat), R.compileAsync(front, flat)]);
      for (const t of [room.uniforms.uA.value, S.lit, map.t]) R.initTexture(t); S.fit.traverse(m => { if (m.isMesh) for (const n of ['map', 'normalMap', 'roughnessMap', 'emissiveMap']) if (m.material[n]) R.initTexture(m.material[n]); });
    }
    function drop(k) { const S = sets[k]; delete sets[k]; holder.remove(S.fit); S.lit.dispose(); S.fit.traverse(m => { if (m.isMesh) { m.geometry.dispose(); for (const n of ['map', 'normalMap', 'roughnessMap', 'metalnessMap', 'emissiveMap']) if (m.material[n]) m.material[n].dispose(); m.material.dispose(); } }); }
    function size(w, h, d) { if (w === W && h === H && d === D) return; W = w; H = h; D = d; R.setPixelRatio(1); R.setSize(Math.round(w * d), Math.round(h * d), false); view.value.set(w, h); }
    // the camera: the room's own, its picture covering the screen. zoom: closer in, toward the platform; up: the picture moved down the screen, in screens
    function pose(p) {
      const tall = W / H < NARROW ? H * 1 : Math.min(W / NARROW, H * 1.35), full = tall * p.zoom, fw = full * NARROW;   // full: how tall the room's own view is on this screen (a wide screen sees less of its top and bottom)
      const cy = H * (FOOT + (p.up || 0)) + (p.y || 0), top = cy - full * FOOT, left = W / 2 - fw / 2 + (p.x || 0);                      // where that view's corner is on the screen: the platform stays where it is as it comes closer
      V = { full, fw, top, left }; cam.aspect = NARROW; cam.fov = CAM.fov; cam.setViewOffset(fw, full, -left, -top, W, H); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
      const pw = full * CAM.over * CAM.w / CAM.h, ph = full * CAM.over, px = left + fw / 2 - pw / 2, py = top + full / 2 - ph / 2; room.uniforms.uPart.value.set(-px / pw, 1 - (H - py) / ph, W / pw, H / ph);
      const c = p.case, S = cur; holder.visible = c.a > 0; holder.position.set(c.x || 0, c.lift || 0, 0); holder.rotation.set(c.pitch || 0, c.yaw || 0, c.roll || 0, 'YXZ'); holder.scale.set(c.sx || 1, c.sy || 1, c.sx || 1);
      S.lid.rotation.x = (S.fwd ? 1 : -1) * c.lid * Math.PI / 180; holder.updateMatrixWorld(true);
      const h = S.hinge, put = (n, x, y, z) => { S.fit.localToWorld(v3.set(x, y, z)); const d = v3.project(cam); where[n] = { x: (d.x + 1) / 2 * W, y: (1 - d.y) / 2 * H }; };
      const mouth = S.fwd ? [0, 0.25, 0] : [0, h.y * 0.9, 0]; put('mouth', ...mouth); put('foot', 0, 0, 0); put('mid', 0, S.h / S.k * 0.5, 0); put('left', -S.w / S.k / 2, 0.02, 0); put('right', S.w / S.k / 2, 0.02, 0);
      S.fit.localToWorld(inner.position.set(0, S.fwd ? 0.26 : h.y * 0.82, S.fwd ? 0.1 : 0.02)); where.w = where.right.x - where.left.x; where.unit = full / (2 * DEEP * HALF);   // (unit: px to one of the room's own units, at the platform)
      v3.setFromMatrixPosition(S.lid.matrixWorld); let t = Infinity; for (const z of [0, 0.27, 0.62]) for (const y of [0, 0.18, 0.37]) { if (S.fwd ? z > 0.12 : z > 0.63 || y > 0.19) continue; S.lid.localToWorld(v3.set(0, y, z)); const d = v3.project(cam); t = Math.min(t, (1 - d.y) / 2 * H); } where.top = { x: W / 2, y: Math.min(t, where.mid.y) };
    }
    function draw(f) {
      if (dead || !cur || !V) return; const S = cur; calls = 0;
      room.uniforms.uLit.value = Math.min(1, f.lit || 0); room.uniforms.uDim.value = f.dim == null ? 1 : f.dim;
      inner.color.setRGB(f.color[0], f.color[1], f.color[2], SRGBColorSpace); inner.intensity = (f.inside || 0) * 16; const op = (f.open || 0) * 0.8; for (const m of S.glow) { m.emissiveIntensity = f.seams == null ? 1 : f.seams; m.emissive.setRGB(1 - op * (1 - f.color[0]), 1 - op * (1 - f.color[1]), 1 - op * (1 - f.color[2]), SRGBColorSpace); }   // (open, what is inside glows in the case's own colour)
      B.flush(); F.flush(); R.setRenderTarget(null); R.setViewport(0, 0, o.canvas.width, o.canvas.height); R.toneMapping = NoToneMapping; R.clear(true, true, false); R.render(back, flat); calls += R.info.render.calls;
      if (holder.visible) { R.toneMapping = NeutralToneMapping; R.render(scene, cam); calls += R.info.render.calls; R.toneMapping = NoToneMapping; }
      R.render(front, flat); calls += R.info.render.calls;
    }
    return { use, size, pose, draw, at: n => where[n], get w() { return where.w; }, get unit() { return where.unit; }, put: (over, name, x, y, w, h, i) => (over ? F : B).put(name, x, y, w, h, i), tier: () => cur && cur.tier,
      info: () => ({ calls, tier: cur && cur.tier, programs: R.info.programs.length, textures: R.info.memory.textures, size: [o.canvas.width, o.canvas.height], where: { ...where } }),
      rest() { W = H = 1; R.setRenderTarget(null); R.setSize(1, 1, false); R.clear(); R.getContext().flush(); },   // (and shows a blank, or Safari keeps the last picture)
      close() { if (dead) return; dead = true; for (const k in sets) drop(k); env.dispose(); map.t.dispose(); room.uniforms.uA.value.dispose(); for (const b of [B, F]) { b.g.dispose(); b.m.dispose(); } room.dispose(); R.setSize(1, 1, false); R.dispose(); if (!window.LFGL || !LFGL.give(o.canvas)) setTimeout(() => R.forceContextLoss(), 120); } };
  };
}
