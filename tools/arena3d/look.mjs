// The 3D arena's look, shared by the battle renderer (arena3d.mjs) and the arena editor (editor.mjs), so an arena in the editor
// is lit, toned and seen exactly as it is in a battle: the window's sunny patches (LIT, lit), the extra colour after toning
// (POP), the light rig's starting values (RIG) and the battle camera (aimCamera: js/camera.js's camera as a three.js one).
import { Vector2, Vector3, ShaderChunk } from 'three';

// The light: the sun through a window off the left wall (made for the old painted arena's sunny patches; no room sends a map of them now). It
// shines from one spot, LIT.lamp (x across, up, z down the board), so every shadow falls straight away from it, as the window's
// bars do in the painting. And what passes through the sunny patches on the floor is lit warmer and brighter: each point of a
// model is followed along the light's way down to the floor, and the map of the patches (LIT.mask, over the board, LIT.board
// long) says how much sun falls there. Shadows are a little darker in the patches, where they block more light.
export const LIT = { mask: { value: null }, lamp: { value: new Vector3(-200, 650, 300) }, board: { value: new Vector2(400, 800) }, k: { value: 0.7 } };
export const SUNLIT = /* glsl */`
uniform sampler2D uLfMask; uniform vec3 uLfLamp; uniform vec2 uLfBoard; uniform float uLfK;
varying vec3 vLfW;
float lfSun(vec2 f) {                 // how much sun falls on the floor at f (board units)
  vec2 uv = f / uLfBoard;
  if (uv.x < 0.0 || uv.y < 0.0 || uv.x > 1.0 || uv.y > 1.0) return 0.0;
  return texture2D(uLfMask, uv).r;
}
float lfPatch(vec3 p) {               // the sun on p: where the light through p lands on the floor
  vec3 d = p - uLfLamp;
  if (d.y > -0.01) return 0.0;
  return lfSun((uLfLamp + d * (uLfLamp.y / -d.y)).xz);
}
`;
export const WORLD_VERT = /* glsl */`
{ vec4 lw = vec4(transformed, 1.0);
#ifdef USE_BATCHING
  lw = batchingMatrix * lw;
#endif
#ifdef USE_INSTANCING
  lw = instanceMatrix * lw;
#endif
  vLfW = (modelMatrix * lw).xyz; }`;
const LITSET = new WeakSet();
export function lit(m) {              // a model's material, lit by the window's sunny patches too (wrapping whatever it already does to its shaders)
  if (!m || !m.isMeshStandardMaterial || LITSET.has(m)) return m;
  LITSET.add(m);
  const prev = m.onBeforeCompile, key = m.customProgramCacheKey();
  m.onBeforeCompile = (sh, r) => {
    prev.call(m, sh, r);
    Object.assign(sh.uniforms, { uLfMask: LIT.mask, uLfLamp: LIT.lamp, uLfBoard: LIT.board, uLfK: LIT.k });
    sh.vertexShader = 'varying vec3 vLfW;\n' + sh.vertexShader.replace('#include <worldpos_vertex>', '#include <worldpos_vertex>' + WORLD_VERT);
    sh.fragmentShader = SUNLIT + sh.fragmentShader.replace('#include <opaque_fragment>', `{
  vec3 lv = normalize((viewMatrix * vec4(uLfLamp - vLfW, 0.0)).xyz);   // the faces turned toward the window catch most of it
  outgoingLight *= 1.0 + uLfK * lfPatch(vLfW) * (0.3 + 0.7 * max(dot(normal, lv), 0.0)) * vec3(1.0, 0.9, 0.76);
}
#include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => key + '|sunlit';
  return m;
}
export const litAll = root => root.traverse(o => { if (o.isMesh) [].concat(o.material).forEach(lit); });

// colour that pops: every model's colour made richer after it is lit and toned (its saturation raised; greys stay grey)
export const POP = 1.3;
if (!ShaderChunk.tonemapping_fragment.includes('lf_l')) ShaderChunk.tonemapping_fragment += `
{ float lf_l = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722)); gl_FragColor.rgb = max(vec3(0.0), mix(vec3(lf_l), gl_FragColor.rgb, ${POP.toFixed(2)})); }`;

// the light rig as the battle starts it: a sky-and-ground fill and the window's light, one spot that casts the shadows
export const RIG = { hemi: { sky: 0xf2f7ff, ground: 0x8a8078, k: 0.72 }, sun: { col: 0xfff6ea, k: 2.3 }, env: 0.85, exposure: 1.1 };

// The battle camera: js/camera.js's tilted camera c (LFCamera.tilt) as a three.js camera's matrices. The scene's x is the board's
// x, its y the board's z (up), its z the board's y (toward your end).
const _ax = new Vector3(), _ay = new Vector3(), _az = new Vector3();
export function aimCamera(eye, c) {
  const th = c.deg * Math.PI / 180, sn = Math.sin(th), cs = Math.cos(th), P = c.eye;
  const m = eye.matrixWorld.makeBasis(_ax.set(1, 0, 0), _ay.set(0, sn, -cs), _az.set(0, cs, sn)).setPosition(P.x, P.z, P.y);
  eye.matrixWorldInverse.copy(m).invert();
  const dist = Math.hypot(P.x - c.W / 2, P.y - c.H / 2, P.z), n = dist * 0.2, f = dist * 3, F = c.F;
  eye.projectionMatrix.makePerspective(-n * c.cx / F, n * (c.cw - c.cx) / F, n * c.cy / F, n * (c.cy - c.ch) / F, n, f);
  eye.projectionMatrixInverse.copy(eye.projectionMatrix).invert();
}
