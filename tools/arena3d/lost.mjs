// When the phone takes the page's graphics memory back (an app put aside, or one that needed the room), everything drawn goes blank: every
// canvas, every picture decoded ahead of time (an ImageBitmap), all of WebGL. WebGL comes back by itself and three.js sends its pictures up
// again, but from those blank sources: on an iPad the constructs stood there black (2026-12-19). So here
//   picsStay(loader)   a GLTFLoader whose models keep their pictures as plain images, which the page itself holds and can always send again
//                      (and which take less memory than decoded bitmaps)
//   painted(draw)      a canvas texture that remembers how it was painted: draw() returns the canvas
//   repaint()          every one of those painted again
import { CanvasTexture, TextureLoader } from 'three';

export function picsStay(loader) {
  loader.register(parser => {
    const t = new TextureLoader(parser.options.manager); t.setCrossOrigin(parser.options.crossOrigin); t.setRequestHeader(parser.options.requestHeader);
    parser.textureLoader = t;
    return { name: 'LF_pics_stay' };
  });
  return loader;
}
const ALL = new Map();                // texture: how it is painted
export function painted(draw) {
  const t = new CanvasTexture(draw());
  ALL.set(t, draw); t.addEventListener('dispose', () => ALL.delete(t));
  return t;
}
export function repaint() {
  for (const [t, draw] of ALL) { try { t.image = draw(); t.needsUpdate = true; } catch (e) { console.warn('[arena] repaint', e && e.message || e); } }
  return ALL.size;
}
