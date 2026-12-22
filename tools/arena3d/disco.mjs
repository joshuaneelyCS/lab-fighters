// The Disco Ball Refractor (the 'disco' card, 2026-12-21): the owner's own Meshy ball (source_assets/disco/disco.stl), made light by tools/blender/arena_models.py disco. An .stl has no paint, so
// its glass is made here, after the owner's picture (its card): panes that hold the dark and the light of the room, bright bars between them, and every colour a prism throws. Which of it is bar and
// which pane: LFArenaModels.facts.disco (tools/disco/tiles.py). Drawn twice, its far side through its near side; its foot is turned steel.
//
// t (index.html's things3d): x, y, z, s (its radius in board units), spin (how far round it has turned, radians), up: 0-1 how far it has come up out of the floor, lit: 0-1 a beam is in it,
// hurt: 0-1 how much of its health is gone (its tiles crack and cloud), pitch, roll: knocked over
import { Mesh, Group, SphereGeometry, MeshPhysicalMaterial, MeshStandardMaterial, MeshBasicMaterial, Color, DataTexture, RGFormat, UnsignedByteType, RepeatWrapping, ClampToEdgeWrapping, LinearFilter, SRGBColorSpace, FrontSide, BackSide } from 'three';

const rgb = (r, g, b) => new Color().setRGB(r, g, b, SRGBColorSpace);
export const DISCO_MID = 1.044;        // how high its middle stands, in its own radii (its foot under it)
function tileMap() {                   // the quarter of its surface tiles.py read, as a texture: red, how much it is a bar; green, the number of its tile
  const F = globalThis.LFArenaModels && globalThis.LFArenaModels.facts.disco, b = F ? Uint8Array.from(atob(F.map), c => c.charCodeAt(0)) : new Uint8Array(2), x = new DataTexture(b, F ? F.w : 1, F ? F.h : 1, RGFormat, UnsignedByteType);
  x.wrapS = RepeatWrapping; x.wrapT = ClampToEdgeWrapping; x.minFilter = x.magFilter = LinearFilter; x.needsUpdate = true; return x;
}
function glass(U, far) {               // clear glass: next to nothing on a pane's face, silver on its bevels, and the colours a prism throws, turning with the way it is looked at
  const m = new MeshPhysicalMaterial({ color: rgb(0.90, 0.95, 1), roughness: 0.06, metalness: 0.1, clearcoat: far ? 0 : 0.6, clearcoatRoughness: 0.05, envMapIntensity: far ? 0.4 : 0.75, transparent: true, depthWrite: false, side: far ? BackSide : FrontSide });
  m.onBeforeCompile = sh => {
    Object.assign(sh.uniforms, U);
    sh.vertexShader = 'varying vec3 vO;\n' + sh.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>\nvO = position - vec3(0.0, ${DISCO_MID}, 0.0);`);
    sh.fragmentShader = 'varying vec3 vO; uniform float uLit, uHurt, uT; uniform sampler2D uTiles;\nvec3 dcHue(float h) { return clamp(abs(fract(h + vec3(0.0, 0.6667, 0.3333)) * 6.0 - 3.0) - 1.0, 0.0, 1.0); }\n' + sh.fragmentShader.replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
{ float qa = atan(-vO.z, vO.x) / 1.5707963 + 4.0; vec2 qt = vec2(fract(qa), acos(clamp(normalize(vO).y, -1.0, 1.0)) / 3.1415927); ivec2 qz = textureSize(uTiles, 0);
  float bar = smoothstep(0.62, 0.98, textureLod(uTiles, qt, 0.0).r), nr = texelFetch(uTiles, min(ivec2(qt * vec2(qz)), qz - 1), 0).g * 255.0 + 61.0 * mod(floor(qa), 4.0);
  vec2 vT = vec2(bar, fract(sin(nr * 12.9898 + 3.1) * 437.585));
  vec3 vn = normalize(normal), ve = normalize(vViewPosition); float nv = clamp(abs(dot(vn, ve)), 0.0, 1.0), rim = pow(1.0 - nv, 2.5);
  float h = dot(vn, vec3(0.9, 1.7, 0.5)) * 1.5 + vT.y * 3.0 + dot(vO, vec3(0.8, 0.5, 0.6)) * 0.7;           // which colour a face throws: it runs through them all as the ball turns
  float glint = pow(0.5 + 0.5 * sin(h * 6.2832 + vT.y * 40.0), 3.0);
  vec3 hue = dcHue(h);
  vec3 bCol, bEm, pCol, pEm; float bA, pA;
  {
    bCol = mix(vec3(0.42, 0.50, 0.62), vec3(0.95, 0.98, 1.0), 0.35 + 0.65 * fract(vT.y * 7.0));
    bEm = vec3(0.5, 0.58, 0.7) * 0.25 * rim + hue * (0.30 + 0.7 * uLit) * glint;
    bA = ${far ? '0.30' : '0.88'};
  }
  {
    float streak = smoothstep(0.80, 1.0, sin(dot(vO, vec3(7.0, 9.0, -5.0)) + vT.y * 60.0 + 3.0 * vn.x));   // a slip of rainbow across some panes
    float cloud = uHurt * step(vT.y, uHurt * 0.9);                                                            // hurt: tile after tile goes white with cracks
    float cr = smoothstep(0.93, 1.0, abs(sin(dot(vO, vec3(41.0, 27.0, 33.0)) + 4.0 * sin(dot(vO, vec3(-19.0, 31.0, 17.0))))));
    float dk = fract(vT.y * 5.0), tw = 0.6 + 0.4 * sin(uT * 31.0 + vT.y * 50.0);                               // some panes hold the dark of the room, some its light
    pCol = mix(vec3(0.10, 0.15, 0.27), vec3(0.62, 0.74, 0.90), dk * dk);
    pEm = hue * streak * (0.55 + 0.6 * uLit) + hue * uLit * 0.55 * tw + vec3(0.55, 0.66, 0.85) * 0.18 * rim + vec3(0.85) * cloud * (0.10 + 0.8 * cr);
    pA = clamp(${far ? '0.10' : '0.46'} + 0.30 * rim + 0.45 * streak + 0.25 * uLit + cloud * (0.25 + 0.6 * cr), 0.0, 0.95);
  }
  diffuseColor.rgb = mix(pCol, bCol, bar); totalEmissiveRadiance += mix(pEm, bEm, bar); diffuseColor.a = mix(pA, bA, bar); }`);
  };
  m.customProgramCacheKey = () => 'disco' + (far ? 'far' : '');
  return m;
}
let KIT = null;
const kit = () => KIT || (KIT = { core: new SphereGeometry(0.3, 20, 14), shade: new SphereGeometry(0.90, 20, 14), tiles: tileMap() });
export const DISCO = {
  make(model) {                        // model: the owner's ball as loaded (its two meshes, ball and foot)
    const K = kit(), g = new Group(), ball = new Group(), U = { uLit: { value: 0 }, uHurt: { value: 0 }, uT: { value: 0 }, uTiles: { value: K.tiles } }, geo = {};
    if (model) model.traverse(o => { if (o.isMesh) geo[/foot/.test(o.name) ? 'foot' : 'ball'] = o.geometry; });
    const core = new Mesh(K.core, new MeshBasicMaterial({ color: rgb(1, 1, 1), transparent: true, opacity: 0, depthWrite: false })); core.renderOrder = 2; core.position.y = DISCO_MID;   // the beam blazing in its middle
    const shade = new Mesh(K.shade, new MeshBasicMaterial({ colorWrite: false, depthWrite: false })); shade.castShadow = true; shade.position.y = DISCO_MID;   // (glass throws a shadow too, but draws none of itself here)
    if (geo.ball) {
      const far = new Mesh(geo.ball, glass(U, true)), near = new Mesh(geo.ball, glass(U, false)); far.renderOrder = 1; near.renderOrder = 3; far.frustumCulled = near.frustumCulled = false;
      const foot = new Mesh(geo.foot, new MeshStandardMaterial({ color: rgb(0.80, 0.83, 0.88), metalness: 0.95, roughness: 0.22 })); foot.castShadow = foot.receiveShadow = true;
      ball.add(far, near); g.add(foot);
    }
    ball.add(shade, core); g.add(ball); g.userData = { U, ball, core }; return g;
  },
  pose(I, t) {
    const D = I.root.userData, p = t.pose || t, s = t.s || 1, up = p.up == null ? 1 : p.up;
    I.hold.position.set(t.x || 0, (t.z || 0) - (1 - up) * 2.4 * s, t.y || 0); I.hold.rotation.set(t.pitch || 0, 0, -(t.roll || 0), 'YXZ'); I.hold.scale.setScalar(s);
    D.ball.rotation.y = p.spin || 0; D.U.uLit.value = p.lit || 0; D.U.uHurt.value = p.hurt || 0; D.U.uT.value = p.t || 0;
    D.core.material.opacity = 0.6 * (p.lit || 0); D.core.visible = p.lit > 0.01; D.core.scale.setScalar(0.8 + 0.25 * Math.sin((p.t || 0) * 47));
  }
};
