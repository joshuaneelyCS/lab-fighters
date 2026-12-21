// Construct X: what is in the last case, nobody knows. A mass of black liquid hangs over its pedestal and never keeps a shape: it ripples,
// throws out the points of a star, bristles like a burr, draws itself up into a pillar, and runs together again before you can say what it
// is. Light burns behind it, so you only ever see its outline and what slides over its wet skin. (A picture of it would give it away.)
//   Everything is worked out from the time in the loop alone, so it loops without a seam and can be looked at one moment at a time.
import { Group, Mesh, PlaneGeometry, SphereGeometry, MeshPhysicalMaterial, ShaderMaterial, AdditiveBlending, Vector4 } from 'three';
import { DEPTH } from './case.mjs';

export const LOOP = 14, SIZE = 17;
const PED = { x: 0, z: -27, r: 18, h: 4.6 }, TAU = Math.PI * 2;
// how much of each shape it is at u (0..1 round the loop): star, burr, pillar (what is left over is the drop it runs back into)
const bump = (u, at, w) => { const d = Math.abs(((u - at + 1.5) % 1) - 0.5), k = Math.min(1, Math.max(0, 1 - d / w)); return k * k * (3 - 2 * k); };
export const shape = t => { const u = t / LOOP; return [bump(u, 0.20, 0.13), bump(u, 0.50, 0.14), bump(u, 0.80, 0.13)]; };

const DISP = `
uniform vec4 uForm; uniform float uTurn;
float lfR(vec3 n) {                      // how far out its skin is, that way
  float a = atan(n.x, n.y), w = uTurn;
  float r = 1.0 + 0.055 * sin(n.x * 3.1 + w * 2.0) * sin(n.y * 3.7 - w * 3.0) + 0.045 * sin(n.z * 4.3 + n.x * 2.0 + w * 4.0) + 0.03 * sin(n.y * 7.0 + n.z * 5.0 - w * 5.0);
  float star = pow(0.5 + 0.5 * cos(a * 5.0 + sin(w) * 0.35), 2.2) * (1.0 - n.z * n.z);
  vec3 q = n; float c = 0.0; const float G = 2.39996;
  if (uForm.y > 0.001) for (int i = 0; i < 26; i++) { float y = 1.0 - (float(i) + 0.5) / 13.0, s = sqrt(1.0 - y * y), f = float(i) * G + w; c = max(c, dot(n, vec3(cos(f) * s, y, sin(f) * s))); }
  float burr = pow(smoothstep(0.80, 1.0, c), 2.4);
  float tall = abs(n.y); r = mix(r, r * 0.78 + 0.72 * star, uForm.x); r = mix(r, r * 0.80 + 0.62 * burr, uForm.y);
  r = mix(r, min(1.52 / max(tall, 0.001), 0.62 / max(length(n.xz), 0.001)) * 0.16 + (0.60 + 0.86 * pow(tall, 3.0)) * 0.86 + 0.05 * sin(n.y * 16.0 + w * 6.0), uForm.z * 0.9);
  return r;
}
vec3 lfP(vec3 n) { return n * lfR(n); }
`;

export function makeMystery(K) {
  const g = new Group(), form = { value: new Vector4() }, turn = { value: 0 }, y0 = K.floor + PED.h, mid = y0 + (K.roof - y0) * 0.46, R = Math.min(SIZE, (K.roof - y0) * 0.29);
  const skin = new MeshPhysicalMaterial({ color: 0x050409, metalness: 0.25, roughness: 0.13, clearcoat: 1, clearcoatRoughness: 0.04, envMapIntensity: 1.25 });
  skin.onBeforeCompile = s => {
    s.uniforms.uForm = form; s.uniforms.uTurn = turn;
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\n' + DISP)
      .replace('#include <beginnormal_vertex>', `vec3 lfN = normalize(position), lfT = normalize(abs(lfN.y) < 0.9 ? cross(vec3(0.0, 1.0, 0.0), lfN) : cross(vec3(1.0, 0.0, 0.0), lfN)), lfB = cross(lfN, lfT);
        vec3 lf0 = lfP(lfN), objectNormal = normalize(cross(lfP(normalize(lfN + lfT * 0.02)) - lf0, lfP(normalize(lfN + lfB * 0.02)) - lf0));`)
      .replace('#include <begin_vertex>', 'vec3 transformed = lf0;');
    s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', `float lfE = pow(1.0 - saturate(dot(normal, normalize(vViewPosition))), 2.6); outgoingLight += vec3(0.62, 0.50, 1.0) * lfE * 1.15; // the light behind it, round its edge
        #include <opaque_fragment>`);
  };
  skin.customProgramCacheKey = () => 'case:mystery';
  const it = new Mesh(new SphereGeometry(1, 96, 72), skin); it.scale.setScalar(R); it.position.set(0, mid, PED.z); it.frustumCulled = false; g.add(it);
  // the light behind it: white at its heart, violet further out, breathing
  const glow = new ShaderMaterial({ transparent: true, premultipliedAlpha: true, depthWrite: false, blending: AdditiveBlending, uniforms: { uK: { value: 1 }, uW: { value: 0 } }, vertexShader: 'varying vec2 p; void main() { p = uv * 2.0 - 1.0; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'varying vec2 p; uniform float uK, uW; void main() { float d = length(p), a = atan(p.y, p.x), s = 0.86 + 0.09 * sin(a * 3.0 + uW) * sin(a * 2.0 - uW * 2.0) + 0.04 * sin(a * 5.0 + uW * 3.0), e = smoothstep(1.0, 0.0, d / s); gl_FragColor = vec4((vec3(0.42, 0.20, 1.0) * e * e * 0.85 + vec3(0.95, 0.92, 1.0) * pow(e, 5.0) * 1.5) * uK, 0.0); }' });
  const halo = new Mesh(new PlaneGeometry(R * 6.4, R * 6.4), glow); halo.position.set(0, mid, -DEPTH + 1.5); halo.renderOrder = 2; g.add(halo);
  return {
    group: g, loop: LOOP,
    at(t) {
      const u = t / LOOP, w = u * TAU, [a, b, c] = shape(t); form.value.set(a, b, c, 0); turn.value = w;
      it.rotation.set(0.16 * Math.sin(w * 2), 0.5 * Math.sin(w) + a * 0.15, 0.12 * Math.sin(w * 3)); it.position.y = mid + R * 0.07 * Math.sin(w * 4); const s = 1 + 0.02 * Math.sin(w * 6); it.scale.set(R * s, R / s, R * s);
      glow.uniforms.uK.value = 0.85 + 0.15 * Math.sin(w * 5); glow.uniforms.uW.value = w;
    },
    drop() { it.geometry.dispose(); halo.geometry.dispose(); skin.dispose(); glow.dispose(); }
  };
}
makeMystery.pedestals = [PED]; makeMystery.shadows = false;
