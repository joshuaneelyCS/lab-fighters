// The glass pipette up the side of the progression cases: one long tube, round at its foot and open at its lip, your lab clearance's
// liquid glowing in it up to your rating (the colour is the one the rank flask on Home has). Drawn by one shader on one flat piece, worked out as a real tube seen from straight in front: how far
// round the glass each point is gives its reflections and its bright edges, how deep the liquid is there its colour. Units: the tube's
// own radius (x -1 to 1 across it, y up from its foot).
import { Mesh, PlaneGeometry, ShaderMaterial, Scene, OrthographicCamera, CustomBlending, OneFactor, OneMinusSrcAlphaFactor, AddEquation, Vector3, Vector4 } from 'three';

// The liquid's shades, as the reference picture has them in violet: V() writes one into the shader, and shades() turns them all to
// another liquid's hue, as much paler or darker as it is than the violet. So the first clearance is the picture's own.
const VIOLET = '#b02bff', SHADES = [], V = (...c) => `uV[${SHADES.push(c) - 1}]`;
const hsv = c => { const a = Math.max(...c), d = a - Math.min(...c), [r, g, b] = c; return [d ? ((a === r ? (g - b) / d : a === g ? 2 + (b - r) / d : 4 + (r - g) / d) + 6) % 6 : 0, a ? d / a : 0, a]; };
const rgb = (h, s, v) => [5, 3, 1].map(n => { const k = (n + h) % 6; return v - v * s * Math.max(0, Math.min(k, 4 - k, 1)); });
export function shades(liquid) {
  const of = h => hsv([1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255)), a = of(VIOLET), b = of(liquid || VIOLET);
  return SHADES.map(c => { const q = hsv(c); return new Vector3(...rgb((q[0] + b[0] - a[0] + 6) % 6, Math.min(1, q[1] * b[1] / a[1]), q[2] * b[2] / a[2])); });
}

const BODY = /* glsl */`float h1(float n) { return fract(sin(n * 91.345) * 47453.5453); }
float h2(vec2 q) { return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5453); }
float n2(vec2 q) { vec2 i = floor(q), f = fract(q); f = f * f * (3.0 - 2.0 * f); return mix(mix(h2(i), h2(i + vec2(1.0, 0.0)), f.x), mix(h2(i + vec2(0.0, 1.0)), h2(i + vec2(1.0, 1.0)), f.x), f.y); }
float g1(float x, float at, float w) { float d = (x - at) / w; return exp(-d * d); }
vec4 over(vec4 a, vec4 b) { return a + b * (1.0 - a.a); }                     // a laid on b (both already times their alpha)
const float IN = 0.865;                                                       // the bore, as wide as the liquid looks through the glass
// one size of bubble rising: cells that drift up, a bubble in some of them
vec3 bubbles(vec2 q, float cell, float speed, float big, float seed, float some) {
  vec2 c = vec2(q.x / cell, (q.y - uTime * speed) / cell / 1.7), i = floor(c); float k = h2(i + seed);
  if (k > some) return vec3(0.0);
  float a = h1(k * 57.0 + seed), r = big * (0.45 + 0.55 * h1(k * 13.0)), x = (i.x + 0.5 + (a - 0.5) * 0.4 + 0.10 * sin(uTime * (1.0 + a) + a * 40.0)) * cell, y = (i.y + 0.5) * cell * 1.7 + uTime * speed;
  if (abs(x) > IN - r - 0.03 || y > uLevel - r) return vec3(0.0);
  float d = length(q - vec2(x, y)) / r, w = uPx / r;
  float body = 1.0 - smoothstep(1.0 - w, 1.0 + w, d), ring = body * smoothstep(0.45, 1.0, d), spot = 1.0 - smoothstep(0.22, 0.4, length((q - vec2(x, y)) / r - vec2(-0.34, 0.36)));
  return vec3(ring, body, spot * body);
}
void main() {
  float x = p.x, y = p.y, foot = max(0.0, 1.0 - y), d = y < 1.0 ? length(vec2(x, y - 1.0)) : abs(x), px = uPx;
  float lip = uLen - y, flare = 0.09 * exp(-lip * lip * 5.0), R = 1.0 + (y > 2.0 ? flare : 0.0);   // its lip turned out a little
  float glass = (1.0 - smoothstep(R - px, R + px, d)) * smoothstep(-px, px, lip), r = min(d / R, 1.0), face = sqrt(max(0.0, 1.0 - r * r));
  // ---------- the light it throws on what is round it ----------
  float near = max(0.0, d - 1.0), lit = smoothstep(uLevel + 1.2, uLevel - 1.2, y);
  vec4 c = vec4(${V(0.46, 0.06, 0.82)} * exp(-near * 3.4) * 0.34 * lit, 0.0) * smoothstep(1.8, 1.2, d);
  if (glass > 0.0) {
    vec4 t = vec4(vec3(0.012, 0.05, 0.052), 1.0) * (0.30 + 0.30 * (1.0 - face));           // empty glass: a breath of dark teal, deeper toward its sides
    float bore = y < 1.0 ? IN - 0.0 : IN;
    // ---------- the liquid ----------
    float rim = pow(clamp(abs(x) / IN, 0.0, 1.0), 9.0) * 0.15, wave = uTilt * x + 0.035 * sin(x * 4.0 + uTime * 2.1) * (0.5 + uBusy) + 0.03 * sin(x * 7.0 - uTime * 3.3) * uBusy;
    float top = uLevel + wave + rim, oval = 0.15 * sqrt(max(0.0, 1.0 - x * x / (IN * IN)));   // the surface, seen a little from above: its near edge lower, its far edge higher
    float inside = 1.0 - smoothstep(bore - px, bore + px, d), under = 1.0 - smoothstep(-px, px, y - (top - oval)), surf = inside * (1.0 - smoothstep(-px, px, y - (top + oval))) * (1.0 - under);
    if (inside > 0.0) {
      float deep = sqrt(max(0.0, 1.0 - d * d / (bore * bore))), down = max(0.0, top - y);
      float sw = n2(vec2(x * 1.5 + 0.6 * sin(y * 0.7 + uTime * 0.3), y * 0.75 - uTime * 0.34)) * 0.62 + n2(vec2(x * 3.1 - uTime * 0.12, y * 1.6 - uTime * 0.55)) * 0.38;   // slow swirls
      vec3 v = mix(${V(0.20, 0.012, 0.42)}, ${V(0.53, 0.055, 0.90)}, smoothstep(0.05, 0.95, deep * (0.62 + 0.55 * sw)));
      v = mix(v, ${V(0.80, 0.24, 1.0)}, 0.55 * exp(-down * 0.9) + 0.40 * exp(-y * 0.55) * deep);                    // brighter under its surface and in its foot
      v += ${V(0.42, 0.10, 0.60)} * 0.55 * pow(sw, 3.0) * deep;
      v += ${V(0.62, 0.20, 0.90)} * 0.42 * g1(x, -0.70, 0.10) * smoothstep(0.0, 1.0, down) + ${V(0.40, 0.08, 0.66)} * 0.30 * g1(x, 0.74, 0.06);   // light caught down its sides
      vec3 b = bubbles(p, 0.62, 0.42, 0.115, 3.0, 0.30 + 0.35 * uBusy) + bubbles(p + vec2(0.17, 0.0), 0.40, 0.66, 0.055, 9.0, 0.26 + 0.4 * uBusy) + bubbles(p, 0.95, 0.30, 0.17, 21.0, 0.13);
      v = mix(v, v * 0.75 + ${V(0.06, 0.0, 0.12)}, min(1.0, b.y) * 0.5) + ${V(0.86, 0.52, 1.0)} * b.x * 0.62 + vec3(1.0, 0.92, 1.0) * b.z * 0.85;
      t = over(vec4(v, 1.0) * inside * under, t);
      float wet = clamp((y - (top - oval)) / max(0.001, 2.0 * oval), 0.0, 1.0);
      vec3 sc = mix(${V(0.93, 0.50, 1.0)}, ${V(0.62, 0.16, 0.92)}, wet) + vec3(0.5, 0.4, 0.5) * g1(x, -0.3, 0.16) * 0.8;
      t = over(vec4(sc, 1.0) * surf, t);
      t.rgb += ${V(1.0, 0.72, 1.0)} * inside * exp(-pow((y - (top - oval)) / 0.035, 2.0)) * 0.55;                 // the bright line of its near edge
      t.rgb += ${V(0.50, 0.10, 0.80)} * inside * (1.0 - under) * exp(-max(0.0, y - top) * 1.3) * 0.16;               // and its glow on the glass over it
    }
    // ---------- the glass over it: bright where it turns away, long reflections of the lab's lamps ----------
    float turn = pow(r, 14.0), wob = 0.02 * sin(y * 0.55) + 0.012 * sin(y * 1.7 + 1.0);
    vec3 tint = mix(vec3(0.62, 0.95, 0.93), ${V(0.86, 0.62, 1.0)}, lit);
    float walls = turn * 0.50 + g1(r, 0.885, 0.022) * 0.34 + g1(r, 0.985, 0.02) * 0.30;
    float lamp = g1(x + wob, -0.56, 0.085) * (0.30 + 0.34 * smoothstep(0.35, 0.8, n2(vec2(2.0, y * 0.33)))) + g1(x + wob, -0.40, 0.022) * 0.16 + g1(x - wob, 0.60, 0.035) * 0.22 * (0.4 + 0.6 * n2(vec2(7.0, y * 0.5)));
    lamp *= smoothstep(0.25, 1.4, y) * smoothstep(0.0, 1.2, lip);
    lamp += 0.85 * exp(-pow((x + 0.42) / 0.17, 2.0) - pow((y - 0.52) / 0.10, 2.0));                                  // a glint on its round foot
    t.rgb += tint * walls + vec3(0.95, 0.98, 1.0) * lamp; t.a = min(1.0, t.a + walls * 0.6 + lamp * 0.5);
    t.rgb += vec3(0.80, 1.0, 0.98) * (exp(-pow((lip - 0.10) / 0.06, 2.0)) * 0.8 + exp(-pow((lip - 0.34) / 0.05, 2.0)) * 0.22) * smoothstep(1.2, 0.5, r * 0.8);   // its lip
    c = over(t * glass, c);
  }
  gl_FragColor = vec4(min(c.rgb, vec3(1.0)), min(1.0, c.a + dot(c.rgb, vec3(0.3)) * 0.2));
}`;

export function makePipette(liquid) {
  const u = { uV: { value: shades(liquid) }, uLen: { value: 30 }, uLevel: { value: 0 }, uTilt: { value: 0 }, uTime: { value: 0 }, uBusy: { value: 0 }, uPx: { value: 0.03 }, uBox: { value: new Vector4(-1.8, -1, 1.8, 31) } };
  const m = new ShaderMaterial({
    uniforms: u, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor,
    vertexShader: 'uniform vec4 uBox; varying vec2 p; void main() { p = mix(uBox.xy, uBox.zw, uv); gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: `uniform float uLen, uLevel, uTilt, uTime, uBusy, uPx; uniform vec3 uV[${SHADES.length}]; varying vec2 p;\n` + BODY
  });
  const scene = new Scene(), cam = new OrthographicCamera(-0.5, 0.5, 0.5, -0.5, -1, 1), quad = new Mesh(new PlaneGeometry(1, 1), m); quad.frustumCulled = false; scene.add(quad);
  return { scene, cam, u, drop() { m.dispose(); quad.geometry.dispose(); } };
}
