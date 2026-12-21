// The clearances screen's 3D (js/ui/exhibits.js lays the page out and scrolls it): a low, wide glass tank for each clearance and the glass pipe that winds from one
// to the next, all on one canvas as tall as the page, so they scroll with it as any picture does. Only what is on the screen is drawn, and only its clock runs.
//
//   const st = await LFArena3D.cases({canvas, hand: LFCaseHand, models: LFArenaModels, cases: [{id, exhibit, tag, dim, pedestals, ...}], liquid, pixels})
//     liquid: its colour, '#rrggbb' (a lab clearance's, from LF_CONFIG.labs); dim: how brightly a case is lit, 0-1; pedestals: how many an empty one has, 1-3
//   st.layout({w, h, cases: [{x, y, w, h}, ...], pipe: {r, parts}})   the page (CSS px), and where each thing is on it (parts: pipette.mjs)
//   st.draw({now, top, bottom, spare, level, tilt, busy})             the part of the page in view; the liquid (CSS px along the pipe, its slosh)
//   st.close()
//
// A NEW EXHIBIT: write a file like catch.mjs (a function given K, returning {group, loop, at(t), drop()}: everything in it placed from t,
// the seconds into its loop, 0 to loop) and name it in EXHIBITS below. Give the function .pedestals (given how much room there is under the
// roof: [{x, z, r, h}]) if it wants its own. Case units: 100 across the case, its floor at K.floor, its roof at K.roof, its right wall's inside at
// K.wall; a case may be low (these) or tall (the one on Home, home.mjs), so size it by its room. Then put its name on a case in
// LF_CONFIG.exhibits (js/config.js), run `node tools/arena3d/build.mjs` and raise the ?v= on arena3d.js in index.html.
import { WebGLRenderer, WebGLRenderTarget, HalfFloatType, LinearFilter, NeutralToneMapping, BasicShadowMap, ShaderChunk, SRGBColorSpace, PMREMGenerator, Scene, Mesh, BoxGeometry, SphereGeometry, MeshBasicMaterial, BackSide, Color,
  ShaderMaterial, PlaneGeometry, OrthographicCamera, CustomBlending, AddEquation, OneFactor, OneMinusSrcAlphaFactor, Vector2 } from 'three';
import { makeCase, holdKit, dropKit, WIDE, PAD, GLASS, ROOF } from './case.mjs';
import { makePipette } from './pipette.mjs';
import { makeCatch } from './catch.mjs';
import { makeMystery } from './mystery.mjs';
import { lab } from './paint.mjs';
import { picsStay } from '../lost.mjs';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

export const EXHIBITS = { catch: makeCatch, mystery: makeMystery };
const EMPTY = [[], [0], [-20, 20], [-30, 0, 30]].map((a, n) => a.map(x => ({ x, z: -24, r: [0, 17, 14.5, 12.5][n], h: 4.6 })));   // the pedestals of a case with no exhibit: one, two or three
export const pedestals = (make, high, n = 1) => make ? typeof make.pedestals === 'function' ? make.pedestals(high) : make.pedestals || EMPTY[1] : EMPTY[n] || EMPTY[1];

// Soft shadows, compared here in the shader: WebKit can take the graphics card's own comparing (three's usual soft shadows) to say that
// everything is in shadow, and the rubber went dull on an iPhone. Nine soft-edged looks at the map, in three's plain shadows' place (the
// arena's shadows are its other kind, so nothing there changes).
const PLAIN = /float depth = texture2D\( shadowMap, shadowCoord\.xy \)\.r;[\s\S]*?#endif/;
if (!PLAIN.test(ShaderChunk.shadowmap_pars_fragment)) throw new Error('three has changed its plain shadows: tools/arena3d/cases/index.mjs');
ShaderChunk.shadowmap_pars_fragment = ShaderChunk.shadowmap_pars_fragment.replace(PLAIN, `vec2 lfP = shadowCoord.xy * shadowMapSize - 0.5, lfB = floor( lfP ), lfF = lfP - lfB; vec4 lfX = vec4( 1.0 - lfF.x, 1.0, 1.0, lfF.x ), lfY = vec4( 1.0 - lfF.y, 1.0, 1.0, lfF.y ); shadow = 0.0;
				for ( int j = 0; j < 4; j ++ ) for ( int i = 0; i < 4; i ++ ) shadow += lfX[ i ] * lfY[ j ] * step( shadowCoord.z, texture2D( shadowMap, ( lfB + vec2( float( i ), float( j ) ) - 0.5 ) / shadowMapSize ).r ) / 9.0;`);

export function surroundings(R) {             // what the steel, glass and rubber reflect: a dark lab, a big soft lamp up in front, the cyan tube, a strip of magenta
  const s = new Scene(), box = (c, k, x, y, z, w, h, d) => { const m = new Mesh(new BoxGeometry(w, h, d), new MeshBasicMaterial({ color: new Color(c).multiplyScalar(k) })); m.position.set(x, y, z); m.lookAt(0, 0, 0); s.add(m); };
  s.add(new Mesh(new SphereGeometry(40, 16, 12), new MeshBasicMaterial({ color: new Color(0x1b2729), side: BackSide })));
  box(0xfff6ee, 26, -14, 17, 19, 9, 5.5, 0.2); box(0xe8f2ff, 5, 19, 9, 18, 3, 13, 0.2); box(0x7ffcf0, 8, 0, 21, -4, 20, 1.8, 0.2); box(0xdfeaf0, 1.7, 0, 24, 8, 34, 16, 0.2); box(0xff2aa6, 4.5, 21, -7, 4, 1.6, 12, 0.2); box(0xff2aa6, 2.4, -20, -9, 2, 1.4, 9, 0.2); box(0x9aa4ac, 1.5, 0, 2, 27, 36, 12, 0.2); box(0x18282c, 1, 0, -20, 0, 30, 0.4, 30);
  const g = new PMREMGenerator(R), t = g.fromScene(s, 0.015).texture; g.dispose(); s.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } }); return t;
}

const PLINTH = 13.5;                          // how tall a tank's foot is
export function casesStage({ rubber, b64 }) {
  return async function open(o) {
    const R = new WebGLRenderer({ canvas: o.canvas, alpha: true, antialias: false, depth: false, stencil: false, premultipliedAlpha: true, powerPreference: 'high-performance' });
    R.setPixelRatio(1); R.outputColorSpace = SRGBColorSpace; R.toneMapping = NeutralToneMapping; R.toneMappingExposure = 1.08; R.setClearColor(0, 0); R.autoClear = false;
    R.shadowMap.enabled = true; R.shadowMap.type = BasicShadowMap;   // (its own soft kind, above)
    holdKit(); let dead = false, rt = null, L = null, K = 1, frames = 0, calls = 0; const env = surroundings(R), pip = makePipette(o.liquid);
    const skin = Object.assign(rubber(), { emissiveIntensity: 0.07, clearcoatRoughness: 0.09, roughness: 0.4, envMapIntensity: 1 }), gltf = await picsStay(new GLTFLoader()).parseAsync(b64(o.models.bomb), '');      // (the battle's own bomb)
    const units = o.cases.map((c, i) => ({ c, i, t: 0, box: null, stage: null, ex: null, on: false, drawn: 0 }));
    // a case's picture is drawn off to one side, smooth-edged, then laid on the page's canvas, toned as the battle's models are (their
    // richer colour, look.mjs's POP, is already in it, a little of it taken back: untoned, it goes further)
    const lay = new ShaderMaterial({ name: 'case:lay', uniforms: { uPic: { value: null }, uPart: { value: new Vector2(1, 1) } }, depthTest: false, depthWrite: false, transparent: true, blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor,
      vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy * 2.0, 0.0, 1.0); }',
      fragmentShader: 'uniform sampler2D uPic; uniform vec2 uPart; varying vec2 vUv; void main() { gl_FragColor = texture2D(uPic, vUv * uPart); gl_FragColor.a = min(1.0, gl_FragColor.a); float l = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722)); gl_FragColor.rgb = max(vec3(0.0), mix(vec3(l), gl_FragColor.rgb, 0.83));\n#ifdef TONE_MAPPING\ngl_FragColor.rgb = toneMapping(gl_FragColor.rgb);\n#endif\n#include <colorspace_fragment>\n}' });
    const layS = new Scene(), layC = new OrthographicCamera(-0.5, 0.5, 0.5, -0.5, -1, 1), layQ = new Mesh(new PlaneGeometry(1, 1), lay); layQ.frustumCulled = false; layS.add(layQ);

    function furnish(U, tall) {        // the case built (again, when the page's shape changes), its exhibit put in it
      const c = U.c, make = EXHIBITS[c.exhibit]; if (U.stage) { if (U.ex) U.ex.drop(); U.stage.drop(); }
      U.stage = makeCase(env, { tall, plinth: PLINTH, lamp: 26, plain: true, tagSize: 20, tag: c.tag, tagAt: c.tagAt || [35, 0.62], seed: U.i + 2, dim: c.dim == null ? 1 : c.dim, shadows: !!make && make.shadows !== false, pedestals: pedestals(make, tall - ROOF - PLINTH, c.pedestals) });
      U.ex = make ? make({ floor: U.stage.floor, roof: U.stage.roof, wall: GLASS, wide: WIDE, rubber: skin, hand: o.hand, bomb: gltf, struck: U.stage.struck }) : null;
      if (U.ex) U.stage.group.add(U.ex.group);
    }
    function layout(l) {
      L = l; K = o.pixels || 2; const c = o.canvas, W = Math.round(l.w * K), H = Math.round(l.h * K); if (c.width !== W || c.height !== H) R.setSize(W, H, false);
      let mw = 1, mh = 1;
      units.forEach((U, i) => {
        const b = l.cases[i], s = b.w / WIDE, pad = PAD * s, tall = b.h / s; if (!U.stage || Math.abs(U.stage.tall - tall) > 0.05) furnish(U, tall);
        const x0 = Math.round((b.x - pad) * K), y0 = Math.round((b.y - pad) * K), w = Math.round((b.w + 2 * pad) * K), h = Math.round((b.h + 2 * pad) * K);
        U.box = { x: x0, y: y0, w, h, top: b.y - pad, bottom: b.y + b.h + pad, glass: [b.y + 7 * s, b.y + b.h - 16 * s] }; mw = Math.max(mw, w); mh = Math.max(mh, h);
      });
      if (!rt || rt.width !== mw || rt.height !== mh) { if (rt) rt.dispose(); rt = new WebGLRenderTarget(mw, mh, { type: HalfFloatType, samples: 4, minFilter: LinearFilter, magFilter: LinearFilter, generateMipmaps: false }); lay.uniforms.uPic.value = rt.texture; }
      pip.trace(l.pipe, l.w, K);
    }
    async function ready() {            // every shader built before the first picture, so nothing stutters as you scroll to it
      R.setRenderTarget(rt); for (const U of units) if (R.compileAsync) await R.compileAsync(U.stage.scene, U.stage.camera); R.setRenderTarget(null);
    }
    function paint(U) {                 // one case, as its clock has it
      const b = U.box, S = U.stage; U.drawn++;
      if (U.ex) U.ex.at(U.t % U.ex.loop);
      else { S.peds.forEach((p, k) => { p.userData.turn.rotation.y = U.t * (k ? -0.24 : 0.24) + U.i; }); const w = (U.t + 3.4 * U.i + 2.6) % 7.5; S.sweep(w < 2.2 ? w / 2.2 : 0); }
      rt.viewport.set(0, 0, b.w, b.h); rt.scissor.set(0, 0, b.w, b.h); rt.scissorTest = true;
      R.setRenderTarget(rt); R.clear(true, true, false); R.render(S.scene, S.camera); calls += R.info.render.calls;
      R.setRenderTarget(null); const y = o.canvas.height - b.y - b.h; R.setViewport(b.x, y, b.w, b.h); R.setScissor(b.x, y, b.w, b.h); R.setScissorTest(true);
      lay.uniforms.uPart.value.set(b.w / rt.width, b.h / rt.height); R.render(layS, layC);
    }
    let last = 0;
    function draw(f) {
      if (dead || !L) return; const dt = last ? Math.min(0.05, Math.max(0, (f.now - last) / 1000)) : 0; last = f.now; frames++; calls = 0;
      R.setRenderTarget(null); R.setScissorTest(false); R.setViewport(0, 0, o.canvas.width, o.canvas.height); R.clear(true, false, false);
      const a = f.top - (f.spare || 0), b = f.bottom + (f.spare || 0), H = o.canvas.height;             // (spare: while the page is moving, what is about to come on is drawn too, standing still)
      const y0 = Math.max(0, Math.round(a * K)), y1 = Math.min(H, Math.round(b * K)), u = pip.u;       // the pipe first: it goes in and out behind the cases' steel
      if (y1 > y0) {
        u.uView.value.set(0, y0 / K, L.w, y1 / K); u.uLevel.value = f.level / pip.r; u.uTilt.value = f.tilt || 0; u.uBusy.value = f.busy || 0; u.uTime.value = (f.now / 1000) % 600;
        pip.show(a, b); R.setViewport(0, H - y1, o.canvas.width, y1 - y0); R.setScissor(0, H - y1, o.canvas.width, y1 - y0); R.setScissorTest(true); R.render(pip.scene, pip.cam); calls += R.info.render.calls;
      }
      for (const U of units) {
        U.on = U.box.glass[1] > f.top && U.box.glass[0] < f.bottom; if (U.on && !f.hold) U.t += dt;   // its glass off the screen: its clock stands still
        if (U.box.bottom > a && U.box.top < b) paint(U);
      }
      R.setScissorTest(false);
    }
    return {
      layout, ready, draw, units,
      rest() { last = 0; },             // the page was away: time didn't pass
      info: () => ({ frames, calls, programs: R.info.programs.length, textures: R.info.memory.textures, cases: units.map(U => ({ id: U.c.id, t: U.t, on: U.on, drawn: U.drawn, exhibit: U.ex ? U.c.exhibit : null })) }),
      close() {
        if (dead) return; dead = true; for (const U of units) { if (U.ex) U.ex.drop(); if (U.stage) U.stage.drop(); } if (rt) rt.dispose(); pip.drop(); env.dispose(); lay.dispose(); skin.dispose(); dropKit(); R.setSize(1, 1, false); R.dispose();
        if (!window.LFGL || !LFGL.give(o.canvas)) setTimeout(() => R.forceContextLoss(), 120);   // (its canvas waits for the next time: js/core/gl.js)
      }
    };
  };
}
export const backdrop = (cv, o) => lab(cv, 5, o);
