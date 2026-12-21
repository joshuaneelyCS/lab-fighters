// The glass case on Home (js/ui/homecase.js): one of the clearances' cases (case.mjs) standing on the room's floor, with an exhibit playing in it. It is seen from
// where Home's painting is seen from, so its lid and its right side show as much as they would there; you see the room through its glass; and the
// floor under it takes its shadow and, being polished, its reflection. All on one small canvas laid over the painting.
//
//   const st = await LFArena3D.homeCase({canvas, hand: LFCaseHand, models: LFArenaModels, exhibit: 'catch', pixels})
//   st.layout({x, y, w, h, eye: [x, y, far]})   its front on the page, and the painting's eye (all in CSS px); returns the canvas's own place: {x, y, w, h, plate: {...}}
//   await st.ready()                            every shader built
//   st.draw(t)                                  as it is t seconds into the exhibit's loop
//   st.close()
import { WebGLRenderer, WebGLRenderTarget, HalfFloatType, LinearFilter, NeutralToneMapping, BasicShadowMap, SRGBColorSpace, Scene, Mesh, PlaneGeometry, ShaderMaterial, OrthographicCamera, CustomBlending, AddEquation, OneFactor, OneMinusSrcAlphaFactor, Vector2, Vector3, Vector4 } from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { picsStay } from '../lost.mjs';
import { makeCase, holdKit, dropKit, WIDE, DEPTH, GLASS, ROOF } from './case.mjs';
import { EXHIBITS, pedestals, surroundings } from './index.mjs';

const PLINTH = 20, FLOOR = 34, SIDE = 13;   // its plinth's height; how far under its foot, and to its left, its canvas runs (case units: 100 across the case)

export function homeCaseStage({ rubber, b64 }) {
  return async function open(o) {
    const R = new WebGLRenderer({ canvas: o.canvas, alpha: true, antialias: false, depth: false, stencil: false, premultipliedAlpha: true, powerPreference: 'high-performance' });
    R.setPixelRatio(1); R.outputColorSpace = SRGBColorSpace; R.toneMapping = NeutralToneMapping; R.toneMappingExposure = 1.12; R.setClearColor(0, 0); R.autoClear = false;
    R.shadowMap.enabled = true; R.shadowMap.type = BasicShadowMap;   // (compared in the shader: index.mjs)
    holdKit(); let dead = false, stage = null, ex = null, rt = null, key = '', frames = 0;
    const env = surroundings(R), skin = Object.assign(rubber(), { emissiveIntensity: 0.07, clearcoatRoughness: 0.09, roughness: 0.4, envMapIntensity: 1 });
    let gltf; try { gltf = await picsStay(new GLTFLoader()).parseAsync(b64(o.models.bomb), ''); } catch (e) { R.dispose(); throw e; }      // (the battle's own bomb)
    // its picture is drawn off to one side, smooth-edged, then laid on the floor's shadow and its own reflection
    const lay = new ShaderMaterial({ name: 'case:home', uniforms: { uPic: { value: null }, uBox: { value: new Vector4() }, uFoot: { value: new Vector3() } }, depthTest: false, depthWrite: false, transparent: true, blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor,
      vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy * 2.0, 0.0, 1.0); }',
      // uBox: the canvas, in case units (left, foot, how wide, how tall); uFoot: how tall the case is, and its picture's room to its left and to its right
      fragmentShader: `uniform sampler2D uPic; uniform vec4 uBox; uniform vec3 uFoot; varying vec2 vUv;
uniform vec4 uPart;                    // the picture in the same units
vec4 pic(vec2 p) { vec2 q = (p - uPart.xy) / uPart.zw; return q.x <= 0.0 || q.x >= 1.0 || q.y <= 0.0 || q.y >= 1.0 ? vec4(0.0) : texture2D(uPic, q); }
void main() {
  vec2 p = uBox.xy + vUv * uBox.zw; vec4 c = vec4(0.0);
  if (p.y < 6.0) {
    float d = max(-p.y, 0.0), sx = max(abs(p.x) - 47.0, 0.0);
    c.a = 0.80 * exp(-d * 0.30 - sx * 0.34) + 0.34 * exp(-d * 0.085 - sx * 0.15); c.a *= smoothstep(6.0, 1.0, p.y) * smoothstep(uBox.y, uBox.y + 12.0, p.y) * smoothstep(-63.0, -56.0, p.x);      // its shadow, darkest where it stands
    if (p.y < 0.0) { vec4 r = vec4(0.0); float w = 0.0; for (int i = -2; i <= 2; i++) for (int j = 0; j < 3; j++) { float k = exp(-float(i * i) * 0.35); r += k * pic(vec2(p.x + float(i) * (0.25 + d * 0.075), d * (1.0 + 0.06 * float(j)) + 0.4)); w += k; }      // and itself in the polished floor, softer the further down
      r *= 0.50 / w * exp(-d * 0.055) * smoothstep(uBox.y, uBox.y + 14.0, p.y); c = r + c * (1.0 - r.a * 0.6); }
  }
  vec4 k = pic(p); k.a = min(1.0, k.a); c = k + c * (1.0 - k.a); gl_FragColor = c;
  float l = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722)); gl_FragColor.rgb = max(vec3(0.0), mix(vec3(l), gl_FragColor.rgb, 0.92));
#ifdef TONE_MAPPING
gl_FragColor.rgb = toneMapping(gl_FragColor.rgb);
#endif
#include <colorspace_fragment>
}` });
    lay.uniforms.uPart = { value: new Vector4() };
    const layS = new Scene(), layC = new OrthographicCamera(-0.5, 0.5, 0.5, -0.5, -1, 1), layQ = new Mesh(new PlaneGeometry(1, 1), lay); layQ.frustumCulled = false; layS.add(layQ);

    function layout(b) {
      const s = b.w / WIDE, K = o.pixels || 2, tall = b.h / s, eye = [(b.eye[0] - b.x - b.w / 2) / s, (b.y + b.h - b.eye[1]) / s, b.eye[2] / s], back = DEPTH / (eye[2] + DEPTH);
      const pad = [5 + Math.max(0, -eye[0] - WIDE / 2) * back, 5 + Math.max(0, eye[1] - tall) * back, 5 + Math.max(0, eye[0] - WIDE / 2) * back, 4], now = [tall, ...eye].map(v => v.toFixed(2)).join();
      if (now !== key) {                // the case built (again, when the page's shape changes), its exhibit put in it
        key = now; if (ex) ex.drop(); if (stage) stage.drop(); const make = EXHIBITS[o.exhibit];
        stage = makeCase(env, { tall, clear: true, plinth: PLINTH, eye, pad, seed: 3, dim: 1, shadows: !!make && make.shadows !== false, pedestals: pedestals(make, tall - ROOF - PLINTH) });
        ex = make ? make({ floor: stage.floor, roof: stage.roof, wall: GLASS, wide: WIDE, rubber: skin, hand: o.hand, bomb: gltf, struck: stage.struck }) : null; if (ex) stage.group.add(ex.group);
      }
      const pw = Math.round((WIDE + pad[0] + pad[2]) * s * K), ph = Math.round((tall + pad[1] + pad[3]) * s * K); if (!rt || rt.width !== pw || rt.height !== ph) { if (rt) rt.dispose(); rt = new WebGLRenderTarget(pw, ph, { type: HalfFloatType, samples: 4, minFilter: LinearFilter, magFilter: LinearFilter, generateMipmaps: false }); lay.uniforms.uPic.value = rt.texture; }
      const box = [-WIDE / 2 - SIDE, -FLOOR, WIDE + SIDE + Math.max(SIDE, pad[2]), FLOOR + tall + pad[1]], W = Math.round(box[2] * s * K), H = Math.round(box[3] * s * K); if (o.canvas.width !== W || o.canvas.height !== H) R.setSize(W, H, false);
      lay.uniforms.uBox.value.set(...box); lay.uniforms.uPart.value.set(-WIDE / 2 - pad[0], -pad[3], WIDE + pad[0] + pad[2], tall + pad[1] + pad[3]); lay.uniforms.uFoot.value.set(tall, pad[0], pad[2]);
      return { x: b.x - SIDE * s, y: b.y - pad[1] * s, w: box[2] * s, h: box[3] * s, plate: { x: b.x + 10.5 * s, y: b.y + b.h - (PLINTH - 2.6) * s, w: 79 * s, h: (PLINTH - 6) * s } };
    }
    return {
      layout, loop: () => ex ? ex.loop : 7.5,
      async ready() { R.setRenderTarget(rt); if (R.compileAsync) await R.compileAsync(stage.scene, stage.camera); R.setRenderTarget(null); },
      draw(t) {
        if (dead || !rt) return; frames++; if (ex) ex.at(t % ex.loop); else stage.peds.forEach(p => { p.userData.turn.rotation.y = t * 0.24; });
        R.setRenderTarget(rt); R.clear(true, true, false); R.render(stage.scene, stage.camera); R.setRenderTarget(null); R.clear(true, false, false); R.render(layS, layC);
      },
      info: () => ({ frames, programs: R.info.programs.length, textures: R.info.memory.textures, exhibit: ex ? o.exhibit : null, picture: rt && [rt.width, rt.height] }),
      close() {
        if (dead) return; dead = true; if (ex) ex.drop(); if (stage) stage.drop(); if (rt) rt.dispose(); env.dispose(); lay.dispose(); layQ.geometry.dispose(); skin.dispose(); dropKit(); R.setSize(1, 1, false); R.dispose();
        if (!window.LFGL || !LFGL.give(o.canvas)) setTimeout(() => R.forceContextLoss(), 120);
      }
    };
  };
}
