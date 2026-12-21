// One glass specimen case, seen straight on: a dark steel plinth with a nameplate, gunmetal corners, thick glass whose edges carry
// light, a cyan tube under its roof, the dim lab through its back, and pedestals with a ring of magenta light. Its front is flat to
// the screen (z = 0 fills its rectangle exactly, so its frame lines up with the page); everything behind that recedes as it really would.
// Case units: 100 across, its foot at y = 0, its middle at x = 0, z = 0 its front, -DEPTH its back.
import {
  Scene, Group, Mesh, BoxGeometry, PlaneGeometry, CylinderGeometry, TorusGeometry, LatheGeometry, ExtrudeGeometry, CapsuleGeometry, Shape, Vector2, Vector4, Color, Camera,
  MeshStandardMaterial, MeshBasicMaterial, ShadowMaterial, ShaderMaterial, AdditiveBlending, DoubleSide, SpotLight, PointLight, HemisphereLight, SRGBColorSpace
} from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { metal, lab, tag, tex } from './paint.mjs';

export const WIDE = 100, DEPTH = 54, PAD = 4, PLINTH = 17.5, ROOF = 5.5, GLASS = 47.6;   // PAD: room round it in its picture (its corners stand a little proud); GLASS: the side walls' inner faces, +-x
const EYE = 250;                       // how far away it is seen from: long, so it stays flat and calm
export const MAG = [1, 0.06, 0.62], CYAN = [0.22, 0.95, 0.86];
const rgb = (c, k = 1) => new Color().setRGB(c[0], c[1], c[2], SRGBColorSpace).multiplyScalar(k);

const UVV = 'varying vec2 vUv; varying vec3 vP; void main() { vUv = uv; vP = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }';
const glowMat = (c, k, shape) => new ShaderMaterial({ transparent: true, depthWrite: false, blending: AdditiveBlending, uniforms: { uC: { value: rgb(c) }, uK: { value: k } }, vertexShader: UVV,
  fragmentShader: `uniform vec3 uC; uniform float uK; varying vec2 vUv; varying vec3 vP; void main() { vec2 p = vUv * 2.0 - 1.0; float a; ${shape} gl_FragColor = vec4(uC * a * uK, a * uK * 0.4); }` });
const ROUND = 'a = max(0.0, 1.0 - length(p)); a = a * a;';
const LONG = 'vec2 q = vec2(max(0.0, abs(p.x) - 0.62) / 0.38, p.y); a = max(0.0, 1.0 - length(q)); a = a * a * a;';

// the edge of a sheet of thick glass, lit along its length: light gathers in lines down it and burns at its ends
const edgeMat = u => new ShaderMaterial({ transparent: true, depthWrite: false, side: DoubleSide, uniforms: { uPulse: u, uDim: { value: 1 }, uLong: { value: 1 }, uSeed: { value: 0 } },
  vertexShader: UVV, fragmentShader: `uniform float uPulse, uDim, uLong, uSeed; varying vec2 vUv;
float ln(float x, float at, float w) { float d = (x - at) / w; return exp(-d * d); }
void main() {
  float x = vUv.x, y = vUv.y, e = min(y, 1.0 - y) * uLong;
  float flow = 0.62 + 0.38 * sin(y * 9.0 + uSeed * 3.1) * sin(y * 23.0 + uSeed * 7.7), ends = exp(-e * 0.11);
  float core = ln(x, 0.22, 0.07) * (0.5 + 0.5 * flow) + ln(x, 0.8, 0.05) * 0.85 + ln(x, 0.52, 0.16) * 0.22 * flow;
  vec3 c = vec3(0.30, 0.92, 0.88) * core * (0.5 + 1.5 * ends) + vec3(0.75, 1.0, 0.98) * ln(x, 0.22, 0.03) * (0.3 + 1.2 * ends);
  c += vec3(0.9, 0.1, 0.6) * ln(x, 0.94, 0.05) * smoothstep(0.35, 0.0, y) * 0.5;
  c *= uDim * (1.0 + uPulse * 1.6);
  float a = 0.34 + 0.4 * core;
  gl_FragColor = vec4(c + vec3(0.02, 0.07, 0.07) * a, min(1.0, a));
}` });

// a sheet of clean glass: nearly nothing, a few long slanted reflections, and now and then a light passing over it (uSweep 0-1 across)
// and where something hits it, it rings (uHit: x, y, how long ago, how hard)
const sheetMat = (u, hit) => new ShaderMaterial({ transparent: true, premultipliedAlpha: true, depthWrite: false, blending: AdditiveBlending, uniforms: { uSweep: u, uHit: hit, uDim: { value: 1 } }, vertexShader: UVV,
  fragmentShader: `uniform float uSweep, uDim; uniform vec4 uHit; varying vec2 vUv; varying vec3 vP;
float band(float x, float a, float b, float s) { return smoothstep(a - s, a + s, x) * (1.0 - smoothstep(b - s, b + s, x)); }
void main() {
  float s = vUv.x + (vUv.y - 0.5) * 0.42;
  float a = band(s, 0.07, 0.2, 0.012) * 0.030 + band(s, 0.225, 0.25, 0.008) * 0.024 + band(s, 0.8, 0.86, 0.012) * 0.016;
  a *= smoothstep(0.0, 0.5, vUv.y) * (1.0 - 0.4 * vUv.y);
  float w = mix(-0.5, 1.5, uSweep), on = step(0.001, uSweep) * step(uSweep, 0.999);
  float sw = (band(s, w, w + 0.14, 0.05) * 0.10 + band(s, w + 0.18, w + 0.21, 0.015) * 0.12) * on;
  float age = uHit.z, r = distance(vP.xy, uHit.xy), ring = exp(-pow((r - 9.0 - age * 95.0) / (1.6 + age * 9.0), 2.0)) * exp(-age * 5.5) + 0.5 * exp(-pow((r - 6.0 - age * 58.0) / (1.4 + age * 7.0), 2.0)) * exp(-age * 7.0);
  gl_FragColor = vec4(vec3(0.72, 1.0, 0.97) * (a + sw) * uDim + vec3(0.35, 0.85, 1.0) * ring * uHit.w * 0.13, 0.0);
}` });

// a side wall seen at a slant: it catches the roof's light at its top and the ring's at its foot, and rings where something hits it
const wallMat = hit => new ShaderMaterial({ transparent: true, premultipliedAlpha: true, depthWrite: false, side: DoubleSide, blending: AdditiveBlending, uniforms: { uHit: hit, uTall: { value: 1 }, uDim: { value: 1 } }, vertexShader: UVV,
  fragmentShader: `uniform vec4 uHit; uniform float uTall, uDim; varying vec2 vUv; varying vec3 vP;
void main() {
  vec3 c = vec3(0.10, 0.50, 0.47) * (0.10 + 0.34 * pow(vUv.y, 3.0)) + vec3(0.55, 0.03, 0.34) * 0.16 * pow(1.0 - vUv.y, 4.0);
  c += vec3(0.5, 0.9, 0.88) * 0.05 * (smoothstep(0.30, 0.34, vUv.x + vUv.y * 0.2) - smoothstep(0.46, 0.5, vUv.x + vUv.y * 0.2));
  float age = uHit.z, r = distance(vP.xy, uHit.xy);          // a ring running out through the glass from where it was struck
  float ring = exp(-pow((r - 4.0 - age * 62.0) / (2.2 + age * 7.0), 2.0)) * exp(-age * 6.0) + exp(-r * r / 60.0) * exp(-age * 11.0);
  c += vec3(0.62, 1.0, 0.97) * ring * uHit.w * 1.5;
  gl_FragColor = vec4(c * uDim * 0.55, 0.0);
}` });

let KIT = null, users = 0;
export const holdKit = () => { users++; };   // (each stage that makes cases, as it opens: the clearances screen, and the one on Home)
function kit() {                       // what every case shares: made once, for whoever has cases open
  if (KIT) return KIT;
  const a = metal(3), b = metal(8);
  const steel = (c, o) => new MeshStandardMaterial(Object.assign({ color: new Color(c), metalness: 0.82, roughness: 0.8, map: a.map, roughnessMap: a.rough, bumpMap: a.rough, bumpScale: 0.35, envMapIntensity: 1 }, o));
  return KIT = {
    gun: steel(0xb3b2b0), dark: steel(0x3a4047, { roughness: 0.74 }), bolt: steel(0x9aa0a8, { roughness: 0.5 }), hole: new MeshStandardMaterial({ color: 0x07090b, roughness: 0.9 }),
    disc: steel(0xbdbdbd, { map: b.map, roughnessMap: b.rough, bumpMap: b.rough, roughness: 0.66 }),
    plate: new MeshStandardMaterial({ color: 0x0a0c0f, metalness: 0.3, roughness: 0.62, roughnessMap: a.rough, envMapIntensity: 0.5 }),
    slash: new MeshStandardMaterial({ color: rgb(MAG, 0.4), emissive: rgb(MAG, 0.3), roughness: 0.5, metalness: 0.1 }),
    trash: [a, b],
  };
}
export function dropKit() { users = Math.max(0, users - 1); if (!KIT || users) return; for (const t of KIT.trash) { t.map.dispose(); t.rough.dispose(); } for (const m of Object.values(KIT)) if (m.dispose) m.dispose(); KIT = null; }

function boxUV(geo, k = 0.012) {       // a flat-sided piece's picture laid on it at one size, whichever way each side faces
  const P = geo.attributes.position, N = geo.attributes.normal, U = geo.attributes.uv; if (!U) return geo;
  for (let i = 0; i < P.count; i++) { const ax = Math.abs(N.getX(i)), ay = Math.abs(N.getY(i)), az = Math.abs(N.getZ(i)), x = P.getX(i), y = P.getY(i), z = P.getZ(i); U.setXY(i, (az >= ax ? x : z) * k + 0.31, (ay > az && ay > ax ? z : y) * k + 0.17); }
  return geo;
}
const rbox = (w, h, d, r, m) => { const o = new Mesh(boxUV(new RoundedBoxGeometry(w, h, d, 3, r)), m); o.castShadow = false; o.receiveShadow = true; return o; };
function plateShape(pts, depth, bevel, m) {   // a thick cut-out of steel, its edges eased
  const s = new Shape(pts.map(p => new Vector2(p[0], p[1]))), g = new ExtrudeGeometry(s, { depth, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: 3, curveSegments: 6 });
  return new Mesh(boxUV(g), m);
}
function bolt(K, x, y, z, r = 1.15) {
  const g = new Group(), cap = new Mesh(new CylinderGeometry(r, r * 1.12, 0.7, 20), K.bolt), hex = new Mesh(new CylinderGeometry(r * 0.5, r * 0.5, 0.2, 6), K.hole), seat = new Mesh(new TorusGeometry(r * 1.3, 0.2, 6, 22), K.hole);
  cap.rotation.x = hex.rotation.x = Math.PI / 2; hex.position.z = 0.32; seat.position.z = -0.3; g.add(cap, hex, seat); g.position.set(x, y, z); return g;
}

// a round pedestal: two steps of turned steel, a ring of light let into it, marks and bolts round its top so you can see it turn
export function pedestal(K, r, h) {
  const g = new Group(), turn = new Group(), v = (x, y) => new Vector2(x, y);
  const low = new Mesh(new LatheGeometry([v(0.01, 0), v(r, 0), v(r * 1.01, 0.3), v(r * 1.01, h * 0.26), v(r * 0.985, h * 0.33), v(r * 0.95, h * 0.34)], 72), K.disc);
  const top = new Mesh(new LatheGeometry([v(r * 0.95, h * 0.5), v(r * 0.985, h * 0.5), v(r * 0.99, h * 0.56), v(r * 0.99, h * 0.9), v(r * 0.965, h * 0.985), v(r * 0.93, h), v(r * 0.86, h), v(r * 0.845, h * 0.975), v(r * 0.82, h * 0.975), v(r * 0.805, h), v(0.01, h)], 72), K.disc);
  const ring = new Mesh(new CylinderGeometry(r * 0.972, r * 0.972, h * 0.18, 72, 1, true), new MeshBasicMaterial({ color: rgb(MAG, 1.05) })); ring.position.y = h * 0.42;
  const halo = new Mesh(new CylinderGeometry(r * 1.02, r * 1.02, h * 0.9, 72, 1, true), glowMat(MAG, 0.5, 'a = max(0.0, 1.0 - abs(p.y)); a = a * a * a;')); halo.position.y = h * 0.42; halo.renderOrder = 4;
  turn.add(top);
  for (let i = 0; i < 12; i++) {        // round its side: notches, and one bright mark
    const a = i / 12 * Math.PI * 2, n = new Mesh(new BoxGeometry(i ? 0.9 : 2.6, h * 0.22, 0.5), i ? K.hole : K.slash); n.position.set(Math.sin(a) * r * 0.985, h * 0.73, Math.cos(a) * r * 0.985); n.rotation.y = a; turn.add(n);
  }
  for (let i = 0; i < 6; i++) { const a = (i + 0.5) / 6 * Math.PI * 2, b = new Mesh(new CylinderGeometry(0.75, 0.85, 0.45, 12), K.bolt); b.position.set(Math.sin(a) * r * 0.7, h + 0.15, Math.cos(a) * r * 0.7); turn.add(b); }
  const pool = new Mesh(new PlaneGeometry(r * 3.6, r * 3.6), glowMat(MAG, 0.34, 'a = smoothstep(1.0, 0.5, length(p)); a *= a;')); pool.rotation.x = -Math.PI / 2; pool.position.y = 0.08; pool.renderOrder = 1;   // its light on the floor
  g.add(low, ring, turn, halo, pool);
  g.traverse(o => { if (o.isMesh && o.material.isMeshStandardMaterial) o.castShadow = o.receiveShadow = true; });
  g.userData = { turn, top: h, r, ring, light: k => { ring.material.color.copy(rgb(MAG, 1.05 * k)); halo.material.uniforms.uK.value = 0.5 * k; pool.material.uniforms.uK.value = 0.34 * k; } };
  return g;
}

// the whole case, its height set by the page's layout. o: {tall, tag, seed, dim: 0-1 how bright, pedestals: [{x, z, r, h}]}
// low: how long its lamp is (lamp), how big its tag (tagSize), no marks on its nameplate (plain).
// The one on Home stands in the room instead of on a page (home.mjs): clear: you see the room through it, plinth: its plinth's height (a bigger
// nameplate, nothing on it but the name), eye: [x, y, how far]: where it is seen from, pad: [left, top, right, bottom] round it in its picture
export function makeCase(env, o) {
  const K = kit(), H = o.tall, S = new Scene(), g = new Group(), dim = o.dim == null ? 1 : o.dim, u = { sweep: { value: 0 }, pulseL: { value: 0 }, pulseR: { value: 0 } };
  S.environment = env; S.environmentIntensity = 0.95 * (0.55 + 0.45 * dim); S.add(g);
  const mine = [], own = m => (mine.push(m), m), PL = o.plinth || PLINTH, fl = PL, up = H - ROOF, inH = up - fl;
  // ---------- behind the glass ----------
  if (!o.clear) {
  const bc = document.createElement('canvas'); bc.width = 240; bc.height = Math.round(240 * inH * 1.22 / (WIDE * 1.3)); lab(bc, o.seed || 1);
  const bt = own(tex(bc, true)), back = new Mesh(new PlaneGeometry(WIDE * 1.3, inH * 1.22), own(new MeshBasicMaterial({ map: bt, color: new Color().setScalar(0.7 + 0.3 * dim) }))); back.position.set(0, fl + inH / 2, -DEPTH - 2); g.add(back);
  }
  const wash = new Mesh(new PlaneGeometry(WIDE * 1.1, inH), own(glowMat(CYAN, 0.16 * dim, 'a = max(0.0, 1.0 - length(vec2(p.x * 0.9, (1.0 - p.y) * 0.62))); a *= a;'))); wash.position.set(0, fl + inH / 2, -DEPTH - 1); g.add(wash);   // the roof's light on the back wall
  const pane = new Mesh(new PlaneGeometry(WIDE - 3, inH), own(new MeshBasicMaterial({ color: o.clear ? 0x020a18 : 0x02100f, transparent: true, opacity: o.clear ? 0.62 : 0.34, depthWrite: false }))); pane.position.set(0, fl + inH / 2, -DEPTH - 1.5); g.add(pane);   // the back's own glass: what is through it a little dimmer
  if (o.tag) { const t = own(tag(o.tag)), m = new Mesh(new PlaneGeometry(o.tagSize || 36, o.tagSize || 36), own(new MeshBasicMaterial({ map: t, transparent: true, opacity: 0.3, depthWrite: false }))); m.position.set(o.tagAt ? o.tagAt[0] : 17, fl + inH * (o.tagAt ? o.tagAt[1] : 0.74), -DEPTH - 0.6); m.renderOrder = 1; g.add(m); }
  const catchS = new Mesh(new PlaneGeometry(WIDE, inH), own(new ShadowMaterial({ color: 0x000808, opacity: 0.34, depthWrite: false }))); catchS.position.set(0, fl + inH / 2, -DEPTH - 0.4); catchS.receiveShadow = true; catchS.renderOrder = 2; g.add(catchS);
  // ---------- floor and roof ----------
  const floor = new Mesh(new PlaneGeometry(WIDE, DEPTH + 2), own(new MeshStandardMaterial({ color: 0x23292e, metalness: 0.55, roughness: 0.5, map: K.gun.map, roughnessMap: K.gun.roughnessMap, envMapIntensity: 0.9 }))); floor.rotation.x = -Math.PI / 2; floor.position.set(0, fl, -DEPTH / 2); floor.receiveShadow = true; g.add(floor);
  const sheen = new Mesh(new PlaneGeometry(64, DEPTH * 0.7), own(glowMat(CYAN, 0.2 * dim, ROUND))); sheen.rotation.x = -Math.PI / 2; sheen.position.set(0, fl + 0.05, -DEPTH * 0.5); sheen.renderOrder = 1; g.add(sheen);
  const roof = new Mesh(new PlaneGeometry(WIDE, DEPTH + 2), own(new MeshBasicMaterial({ color: 0x0a1a1a, transparent: true, opacity: 0.8 }))); roof.rotation.x = Math.PI / 2; roof.position.set(0, up, -DEPTH / 2); g.add(roof);
  const tubeY = up - 3.6, tubeZ = -DEPTH * 0.42, tube = new Group(), lamp = o.lamp || 42;   // the lamp under the roof
  const glass = new Mesh(new CapsuleGeometry(1.25, lamp, 8, 20), own(new MeshBasicMaterial({ color: rgb([0.5, 1, 0.94], 2.6 * (0.45 + 0.55 * dim)) }))); glass.rotation.z = Math.PI / 2;
  const holder = rbox(lamp + 10, 2.2, 5.4, 1, K.dark); holder.position.y = 2.1; tube.add(glass, holder);
  for (const s of [-1, 1]) { const c = new Mesh(new CylinderGeometry(1.7, 1.7, 2.6, 24), K.gun); c.rotation.z = Math.PI / 2; c.position.x = s * (lamp / 2 + 1.6); tube.add(c); }
  const halo = new Mesh(new PlaneGeometry(lamp + 32, 22), own(glowMat(CYAN, 0.62 * dim, LONG))); halo.position.z = 3; halo.renderOrder = 6; tube.add(halo); tube.position.set(0, tubeY, tubeZ); g.add(tube);
  // ---------- the glass ----------
  const edges = [], bar = (w, h, x, y, z, rot, p, k) => { const m = own(edgeMat(p)); m.uniforms.uDim.value = k * (0.6 + 0.4 * dim); m.uniforms.uLong.value = h; m.uniforms.uSeed.value = edges.length + (o.seed || 1); const e = new Mesh(new PlaneGeometry(w, h), m); e.position.set(x, y, z); e.rotation.z = rot || 0; e.renderOrder = 5; g.add(e); edges.push(e); return e; };
  const mid = (fl + H - 3) / 2, tallG = H - 3 - fl;
  bar(3.0, tallG, -48.3, mid, -0.6, Math.PI, u.pulseL, 1); bar(3.0, tallG, 48.3, mid, -0.6, 0, u.pulseR, 1);                       // the front's uprights
  bar(1.9, tallG, -48.6, mid, -DEPTH, Math.PI, u.pulseL, 0.5); bar(1.9, tallG, 48.6, mid, -DEPTH, 0, u.pulseR, 0.5);              // the back's
  bar(2.2, 84, 0, H - 2.1, -0.6, Math.PI / 2, { value: 0 }, 0.6); bar(1.6, 92, 0, H - 4, -DEPTH, Math.PI / 2, { value: 0 }, 0.45);   // along the top, front and back
  const pink = new Mesh(new PlaneGeometry(76, 1), own(glowMat(MAG, 0.75 * dim, 'a = exp(-p.y * p.y * 7.0) * (smoothstep(0.1, 0.8, abs(p.x)) * 0.85 + 0.15) * smoothstep(1.0, 0.94, abs(p.x));'))); pink.position.set(0, H - 1.4, -0.2); pink.renderOrder = 6; g.add(pink);   // magenta caught in the top edge
  const walls = [-1, 1].map(s => {
    const hit = { value: new Vector4(0, 0, 9, 0) }, w = new Mesh(new PlaneGeometry(DEPTH, inH), own(wallMat(hit))); w.material.uniforms.uDim.value = dim; w.rotation.y = s > 0 ? -Math.PI / 2 : Math.PI / 2; w.position.set(s * GLASS, fl + inH / 2, -DEPTH / 2); w.renderOrder = 4; g.add(w);
    const ridge = new Mesh(new PlaneGeometry(DEPTH, 1.4), own(new MeshBasicMaterial({ color: rgb(CYAN, 0.3 * dim), transparent: true, opacity: 0.5, side: DoubleSide, depthWrite: false }))); ridge.rotation.y = w.rotation.y; ridge.position.set(s * 48.4, fl + 0.7, -DEPTH / 2); g.add(ridge);
    return { s, hit };
  });
  if (o.eye) {                          // seen from over its top: the glass lid, and the edges that run back along it
    const lid = new Mesh(new PlaneGeometry(WIDE - 3, DEPTH), own(new ShaderMaterial({ transparent: true, depthWrite: false, vertexShader: UVV, fragmentShader: `varying vec2 vUv; void main() { float s = vUv.x + vUv.y * 0.5, a = 0.20 + 0.34 * smoothstep(0.30, 0.34, s) * (1.0 - smoothstep(0.62, 0.66, s)) + 0.16 * smoothstep(0.72, 0.74, s) * (1.0 - smoothstep(0.80, 0.82, s)); gl_FragColor = vec4(vec3(0.10, 0.42, 0.52) * a, a * 0.55); }` })));
    lid.rotation.x = -Math.PI / 2; lid.position.set(0, H - 1.6, -DEPTH / 2); lid.renderOrder = 7; g.add(lid);
    for (const x of [-48.2, 48.2]) { const e = new Mesh(new PlaneGeometry(2.4, DEPTH), own(new MeshBasicMaterial({ color: rgb(CYAN, 0.55 * dim), transparent: true, opacity: 0.8, depthWrite: false }))); e.rotation.x = -Math.PI / 2; e.position.set(x, H - 1.2, -DEPTH / 2); e.renderOrder = 7; g.add(e); }
  }
  const hitF = { value: new Vector4(0, 0, 9, 0) }, front = new Mesh(new PlaneGeometry(94, tallG), own(sheetMat(u.sweep, hitF))); front.position.set(0, mid, 0); if (o.clear) front.material.uniforms.uDim.value = 2.6; front.renderOrder = 8; g.add(front);
  // ---------- the steel ----------
  const body = rbox(98, PL, 12, 1.2, K.dark); body.position.set(0, PL / 2, -5.2); g.add(body);
  const lip = rbox(82, 2.3, 4, 0.7, K.gun); lip.position.set(0, PL - 1.1, 0.2); const foot = rbox(82, 3, 4, 0.8, K.gun); foot.position.set(0, 1.5, 0.2); g.add(lip, foot);
  const plate = rbox(81, PL - 5.4, 1.4, 0.4, K.plate); plate.position.set(0, (PL + 0.8) / 2, 0.7); g.add(plate);
  if (!o.clear && !o.plain) for (let i = 0; i < 3; i++) { const s = plateShape([[0, 0], [2.6, 0], [5.6, 5.8], [3, 5.8]], 0.2, 0.08, K.slash); s.position.set(26.2 + i * 4.1, (PL + 0.8) / 2 - 2.9, 1.5); g.add(s); }
  for (const s of [-1, 1]) {
    const end = plateShape([[0, 0.4], [2.6, -1.4], [9, -1.4], [9, PL - 3], [6.6, PL + 1.4], [0, PL + 1.4]].map(p => [s * (-51 + p[0]) * -1, p[1]]), 5, 0.55, K.gun); end.position.z = -2.6; g.add(end);   // the plinth's corner
    const top = plateShape([[0, 0], [0, -8.6], [4.2, -8.6], [5.4, -5.6], [8.8, -4.6], [9.8, 0], [2.4, 0]].map((p, i) => [s * (51 - p[0] - (i === 0 ? 1.8 : 0)), H + 1 + p[1]]), 4.4, 0.5, K.gun); top.position.z = -2.2; g.add(top);   // the roof's
    g.add(bolt(K, s * 46.6, 4.6, 3.2), bolt(K, s * 46.6, PL - 4.2, 3.2), bolt(K, s * 48, H - 3, 2.9, 1.05));
    const far = rbox(4.6, 4.6, 3, 0.8, K.dark); far.position.set(s * 47, H - 6, -DEPTH + 1); g.add(far);
  }
  // ---------- its pedestals ----------
  const peds = (o.pedestals || []).map(p => { const q = pedestal(K, p.r, p.h); q.position.set(p.x, fl, p.z); q.userData.light(0.55 + 0.45 * dim); g.add(q); return q; });
  // ---------- its light: a soft white key from up in front, the cyan tube above, magenta from the rings ----------
  const key = new SpotLight(0xfff4e8, 2.5 * dim, 0, 0.42, 0.6, 0); key.position.set(-74, H + 96, 150); key.target.position.set(0, fl + inH * 0.36, -DEPTH / 2); S.add(key, key.target);
  if (o.shadows) { key.castShadow = true; key.shadow.mapSize.set(768, 768); key.shadow.camera.near = 60; key.shadow.camera.far = 420; key.shadow.bias = -0.0006; key.shadow.normalBias = 0.25; }
  const cy = new PointLight(0x6ff5e4, 1.15 * dim, 150, 0.5); cy.position.set(0, tubeY - 3, tubeZ); const mg = new PointLight(0xff2aa8, 0.85 * dim, 90, 0.4); mg.position.set(34, fl + 6, -6);
  const hemi = new HemisphereLight(0xcfeeea, 0x1c1030, 0.42 * (0.4 + 0.6 * dim)); S.add(cy, mg, hemi);
  const P = { key, cy, mg, hemi };
  return {
    scene: S, group: g, peds, lights: P, tall: H, floor: fl, roof: up, uniforms: u,
    camera: makeCamera(H, o.eye, o.pad),
    sweep(v) { u.sweep.value = v; },
    // something struck a side wall (s: -1 left, 1 right) at height y and depth z, age seconds ago, this hard (0-1); or the front (s: 0), z then being how far across
    struck(s, y, z, age, k) { const on0 = age >= 0 && age < 1.2; if (!s) { hitF.value.set(z, y - mid, on0 ? age : 9, on0 ? k : 0); const p = on0 ? k * 0.7 * Math.exp(-age * 6) : 0; u.pulseL.value = p; u.pulseR.value = Math.max(u.pulseR.value, p); return; } const w = walls[s > 0 ? 1 : 0], on = age >= 0 && age < 1.2; w.hit.value.set((s > 0 ? 1 : -1) * (z + DEPTH / 2), y - (fl + inH / 2), on ? age : 9, on ? k : 0); (s > 0 ? u.pulseR : u.pulseL).value = on ? k * Math.exp(-age * 7) : 0; },
    drop() { for (const m of mine) m.dispose(); g.traverse(q => { if (q.geometry) q.geometry.dispose(); }); if (key.shadow && key.shadow.map) key.shadow.map.dispose(); }
  };
}

// straight on, its front filling its picture exactly (with PAD round it): an eye a little above the middle, its view slid so the front stays square
// (or the eye of the room it stands in: eye, pad, as makeCase has them)
function makeCamera(H, eye, pad) {
  const [ex, ey, far] = eye || [0, H * 0.54, EYE], [pl, pt, pr, pb] = pad || [PAD, PAD, PAD, PAD], c = new Camera(), n = far * 0.5, f = far + DEPTH + 60, k = n / far;
  c.matrixAutoUpdate = false; c.matrixWorldAutoUpdate = false;
  c.matrixWorld.makeTranslation(ex, ey, far); c.matrixWorldInverse.copy(c.matrixWorld).invert();
  c.projectionMatrix.makePerspective((-WIDE / 2 - pl - ex) * k, (WIDE / 2 + pr - ex) * k, (H + pt - ey) * k, (-pb - ey) * k, n, f); c.projectionMatrixInverse.copy(c.projectionMatrix).invert();
  return c;
}
