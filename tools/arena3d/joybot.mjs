// The Lab Bot (charge_beast): the Lab Assistant from the Home screen, come down to fight. The owner's own robot (Meshy's "Neon Joybot"), light enough for a match (tools/basics/joybot.py), its face
// drawn live on its dark screen with the very strokes of js/ui/assistant.js, floating over its flame.
//
// pose: {t, seed, walk, go: 0-1 on its way, flash, bite: 0-1 a butt with its head, zap: 0-1 charged: arcs from fin to fin, its eyes wide}
import { Group, Mesh, BufferGeometry, BufferAttribute, MeshPhysicalMaterial, Color } from 'three';
import { JOYMESH } from './joybot-mesh.mjs';
import { Kit, MK, sheet, tube, ring, ball, cone, coil, zig, cyl, PI, TAU, sin, cos, clamp, lerp, mix, ramp, dress, live } from './basics-kit.mjs';

const SIZE = 12.2, V = JOYMESH.visor, bytes = s => { const b = atob(s), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a.buffer; };
let GEO = null;
function geo() {
  if (GEO) return GEO; const p = new Int16Array(bytes(JOYMESH.pos)), n = new Int8Array(bytes(JOYMESH.nor)), c = new Uint8Array(bytes(JOYMESH.col)), g = GEO = new BufferGeometry();
  g.setAttribute('position', new BufferAttribute(Float32Array.from(p, v => v / 32000), 3)); g.setAttribute('normal', new BufferAttribute(Float32Array.from(n, v => v / 127), 3)); g.setAttribute('color', new BufferAttribute(Float32Array.from(c, v => (v / 255) ** 2), 3));
  g.setAttribute('aMat', new BufferAttribute(new Uint8Array(bytes(JOYMESH.mat)), 2, true)); g.setIndex(new BufferAttribute(new Uint16Array(bytes(JOYMESH.ix)), 1)); return g;
}
function skin(s) {                      // white enamel, brushed gold, and the lights it has of its own
  const U = { uZap: { value: 0 }, uLamp: { value: new Color(s === 3 ? '#b48aff' : '#19c8ff') } }, m = new MeshPhysicalMaterial({ vertexColors: true, roughness: 0.34, metalness: 0, clearcoat: 0.8, clearcoatRoughness: 0.1, envMapIntensity: 1.1 }); m.userData.zap = U;
  m.onBeforeCompile = sh => { Object.assign(sh.uniforms, U); sh.vertexShader = 'attribute vec2 aMat; varying vec2 vMat;\n' + sh.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvMat = aMat;');
    sh.fragmentShader = 'varying vec2 vMat; uniform float uZap; uniform vec3 uLamp;\n' + sh.fragmentShader.replace('#include <metalnessmap_fragment>', '#include <metalnessmap_fragment>\nmetalnessFactor = vMat.x; roughnessFactor = mix(roughnessFactor, 0.24, vMat.x);')
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * 0.10 * (1.0 - vMat.x) + mix(uLamp, vec3(1.0), 0.25) * smoothstep(0.35, 0.9, vMat.y) * (1.1 + 1.6 * uZap) + uLamp * 0.4 * vMat.y;'); };
  m.customProgramCacheKey = () => 'joybot'; return m;
}
const P2 = (x, z) => { let y = 0, n = 0; z -= V.cz; for (let i = 0; i < 7; i += 2) for (let j = 0; j < 5; j++) if (i + j <= 6) y += V.k[n++] * x ** i * z ** j; return y; };   // how deep its screen lies there
const ARC = [[-0.099, -0.345], [-0.063, -0.25], [-0.029, -0.19], [0, -0.17], [0.029, -0.19], [0.063, -0.25], [0.099, -0.345]], RING = [[-0.012, -0.36], [-0.073, -0.31], [-0.073, -0.2], [0, -0.152], [0.073, -0.2], [0.073, -0.31], [0.012, -0.36]];
const LINE = [[-0.1, -0.268], [-0.066, -0.275], [-0.033, -0.28], [0, -0.282], [0.033, -0.28], [0.066, -0.275], [0.1, -0.268]], SMILE = [[-0.113, -0.43], [-0.095, -0.468], [-0.056, -0.499], [0, -0.51], [0.052, -0.499], [0.089, -0.468], [0.108, -0.43]], OH = [[-0.01, -0.425], [-0.047, -0.445], [-0.047, -0.49], [0, -0.515], [0.047, -0.49], [0.047, -0.445], [0.01, -0.425]];

function build(s) {
  const K = new Kit(), lit = s === 3 ? '#d9b8ff' : '#37f0f4', bolt = s === 3 ? '#c79aff' : s ? '#8af0ff' : '#ffe26a', gold = '#ffb63a', bot = K.part('bot');
  const pane = sheet((u, v) => { const a = v * TAU, e = 2 / 2.7, c = cos(a), q = sin(a), k = u * 1.03, x = k * V.rx * Math.sign(c) * Math.abs(c) ** e, z = V.cz + k * V.rz * Math.sign(q) * Math.abs(q) ** e; return [-x, z, P2(x * 0.985, V.cz + (z - V.cz) * 0.985) + 0.012]; }, 10, 48); bot.add(pane, 'gloss', '#04070c');
  const face = (name, eyes, mouth, w = 0.026) => { const p = K.part(name, bot), l = (L, dx) => p.add(tube(L.map(([x, z]) => [-(x + dx), z, P2(x + dx, z) - 0.02]), w, 22, 7), 'glow', lit); if (eyes) { l(eyes, -0.229); l(eyes, 0.222); } if (mouth) l(mouth, 0); };
  face('joy', ARC); face('wink', LINE); face('wow', RING, OH, 0.034); face('smile', null, SMILE);
  const fl = K.part('flame').at(0, -0.93, 0); for (const [r, h, c] of [[0.27, 1.0, ['#ffffff', '#6fe8ff', '#1f7cff']], [0.17, 0.74, ['#ffffff', '#ffffff', '#a8f4ff']]]) fl.add(cone(14), 'flame', (x, y) => ramp(s === 3 ? ['#ffffff', '#c79aff', '#6a2bff'] : c, y), [0, 0, 0], [r, h, r], [PI, 0, 0]);
  if (s >= 1) for (const q of [-1, 1]) { for (let i = 0; i < 3 + s; i++) bot.add(ring(0.16, TAU, 22), 'metal', s === 3 ? '#ffd86a' : '#ff9a5a', [q * (0.86 - i * 0.048), -0.28, 0.0], 0.27 + i * 0.012, [0, PI / 2, 0]); bot.add(ball(2), 'glow', bolt, [q * 0.80, 0.99, 0.02], 0.055 + 0.015 * s); }     // wound with copper at its ears
  if (s >= 2) { const r = K.part('ringA', bot).at(0, -0.86, 0); r.add(ring(0.045, TAU, 56), 'metal', s === 3 ? '#ffd86a' : '#ffb27a', [0, 0, 0], 1.16, [PI / 2, 0, 0]); for (let i = 0; i < 6; i++) { const a = i / 6 * TAU; r.add(ball(2), i % 2 ? 'glow' : 'metal', i % 2 ? bolt : '#eef2fa', [cos(a) * 1.16, 0, sin(a) * 1.16], 0.11); } }
  if (s === 3) { bot.add(ball(2), 'halo', '#9a6aff', [0, 0.1, 0], [1.6, 1.3, 1.6]); for (let i = 0; i < 5; i++) { const b = (i - 2) * 0.42; bot.add(cone(4), 'metal', '#ffd86a', [sin(b) * 0.52, 0.52 + 0.10 * cos(b), -0.10], [0.075, 0.36 - Math.abs(i - 2) * 0.05, 0.075], [-0.15, 0, -b * 0.8]); } }
  for (let j = 0; j < 3; j++) { const z = K.part('zap' + j, bot), n = 3 + s; for (let i = 0; i < n; i++) { const a = lerp(-0.5, 0.5, i / (n - 1)); z.add(zig([-0.80, 0.94, 0], [0.80, 0.94, 0], i * 7 + j * 3, 0.030, 9, 0.11), 'glow', i % 2 ? '#ffffff' : bolt, [0, 0, a * 0.5]); for (const q of [-1, 1]) z.add(zig([q * 0.9, -0.28, 0], [q * lerp(1.25, 1.6, i / n), -0.28 + sin(i * 2.4 + j) * 0.7, cos(i * 2.4 + j) * 0.7], i * 5 + j * 11 + q, 0.030, 6, 0.16), 'glow', i % 2 ? '#ffffff' : bolt); } if (s) K.part('arc' + j, bot).add(zig([-0.80, 0.98, 0], [0.80, 0.98, 0], j * 13 + 5, 0.020, 9, 0.07), 'glow', bolt); }
  return K.done();
}
const TPL = [];
export const JOYBOT = s => ({
  lazy: true,
  make() {
    const root = (TPL[s] || (TPL[s] = build(s))).clone(true), g = new Group(), D = dress(root, 1.2), body = new Mesh(geo(), skin(s)); body.castShadow = body.receiveShadow = true; body.frustumCulled = false; D.P.bot.add(body); D.M.push(body.material); D.skin = body.material;
    root.scale.setScalar(SIZE); g.add(root); D.all = root; g.userData = D; return g;
  },
  pose(I, t) {
    const D = I.root.userData, p = t.pose || t, c = (p.t || 0) + (p.seed || 0), P = D.P, z = clamp(p.zap || 0, 0, 1), go = p.go || 0, b = p.bite || 0, w = p.walk == null ? c * 12 : p.walk; live(I, t, D, c, p);
    D.all.position.set(0, 15.4 + (s >= 2 ? 0.6 : 0) + 0.7 * sin(c * 2.6) + 1.2 * z, -b * 5.5); P.bot.rotation.set(0.30 - 0.42 * go * (1 - z) - 0.5 * b, 0.10 * sin(c * 1.1) * (1 - go), 0.10 * go * sin(w * 0.16) + 0.05 * sin(c * 1.7)); P.bot.scale.setScalar(1 + 0.05 * z * sin(c * 47));
    P.flame.scale.set(1 + 0.08 * sin(c * 31), (0.85 + 0.35 * go + 0.5 * z) * (1 + 0.12 * sin(c * 23)), 1 + 0.08 * sin(c * 29)); P.flame.rotation.x = -0.35 * go;
    const wow = z > 0.25 || b > 0.4, shut = !wow && sin(c * 0.9) > 0.985; P.wow.visible = wow; P.joy.visible = !wow && !shut; P.wink.visible = shut; P.smile.visible = !wow; if (P.ringA) { P.ringA.rotation.set(0.10 * sin(c * 1.3), c * (1.4 + 5 * z), 0.10 * cos(c * 1.1)); }
    const f = Math.floor(c * 18); for (let i = 0; i < 3; i++) P['zap' + i].visible = z > 0.08 && f % 3 === i; D.skin.userData.zap.uZap.value = z * (0.7 + 0.3 * sin(c * 37)) + 0.1 * sin(c * 3);
  }
});
