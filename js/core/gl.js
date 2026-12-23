// One 3D canvas of each kind, used again and again: the robots' stage (js/avatar.js), the FIGHT tube (js/ui/tube.js), the Chemical X pour
// (js/ui/pour.js), an opening case (index.html, kit3Make) and the clearances (js/ui/exhibits.js).
//
// They used to make a new one each time and throw it away, and that closed the game (found 2026-12-20):
//   - Safari keeps 16 WebGL contexts at most, and counts every one ever made until it next tidies up, let go or not. A match made five. Past
//     16 it takes away the one drawn longest ago, for good: in the menus that is the arena's, and the game can only load again then.
//   - Safari holds on to the last picture a canvas showed until that same canvas shows another. Taken off the page first, it kept it for good:
//     the clearances (a tall picture) left 80 MB behind every time they were opened, and iOS closes the game at 2 GB.
// So a canvas given back is emptied and shrunk, stays on the page, a pixel big, until it has shown a blank, and waits for the next that asks.
//
//   LFGL.take(kind, q, old)   {cv, gl}, or null if there is no WebGL. kind: its name; q: as getContext has it (q.one: WebGL 1 only), always the
//                             same for a kind; old: a canvas on the page whose place, id, class and style it takes
//   LFGL.give(cv)             done with: everything made on it goes, and what listened to it. false: not one of these. (Whoever had it
//                             mustn't touch it again: it may be someone else's a moment later)
//   LFGL.spare(f)             (Android) f lets go of a canvas nobody sees just now and gives back its gl, or null if it has none to spare
//   LFGL.anew(cv)             a fresh canvas in the place of one whose graphics are gone for good: its id, class and style, nothing that listened
//   LFGL.crowded(), revive(cv, must)  (Android) a lost canvas was one too many, no more than that; and it asked back
//   LFGL.all()                [{kind, used, lost}] (the tests)
//
// Android's browser keeps 8, not 16, and Home, the arena and the results are more than that. At the 9th it takes away the one drawn longest ago,
// and shows a white square with a sad face where that was: the owner's flask of Chemical X, back on Home from a match (2026-12-23). So there, before
// a 9th is made, one nobody sees goes first: a canvas waiting here, then what spare() was told of, in that order.
window.LFGL = (() => {
  const all = [], MADE = ['Buffer', 'Texture', 'Framebuffer', 'Renderbuffer', 'Program', 'Shader', 'VertexArray', 'Sampler', 'Query', 'TransformFeedback'];

  const MOST = /Android/.test(navigator.userAgent) ? 8 : 0, spares = [], live = [], back = new WeakMap();   // back: how each is asked for again (revive)
  const alive = () => { for (let i = live.length; i--;) { const g = live[i].deref(); if (!g || g.isContextLost()) live.splice(i, 1); } return live.length; };
  const end = gl => { const x = gl.getExtension('WEBGL_lose_context'); if (x) x.loseContext(); };
  function room() {
    const idle = () => { const e = all.find(e => !e.used && !e.lost && !e.gl.isContextLost()); if (e) { clearInterval(e.bye); forget(e); e.cv.remove(); } return e && e.gl; };
    for (let n = 0; n < 12 && alive() >= MOST; n++) { let g = idle(); for (const f of spares) { if (g) break; try { g = f() || idle(); } catch (err) { console.warn(err); } } if (!g) return; end(g); }
  }
  if (MOST && window.WeakRef) {
    const P = HTMLCanvasElement.prototype, get = P.getContext, had = new WeakSet();
    P.getContext = function (t, ...a) {
      if (!/webgl/.test(t) || had.has(this)) return get.call(this, t, ...a);
      room(); const g = get.call(this, t, ...a); if (g) { had.add(this); live.push(new WeakRef(g)); this.addEventListener('webglcontextrestored', () => { if (!live.some(r => r.deref() === g)) live.push(new WeakRef(g)); }); back.set(this, {gl: g, ext: g.getExtension('WEBGL_lose_context')}); } return g;
    };
  }
  const anew = cv => { const c = cv.cloneNode(false); cv.replaceWith(c); return c; };

  function make(kind, q) {
    const {one, ...o} = q, cv = document.createElement('canvas'), gl = (one ? null : cv.getContext('webgl2', o)) || cv.getContext('webgl', o); if (!gl) return null;
    const me = {kind, cv, gl, used: false, lost: false, bye: 0, made: [], ears: []};
    for (const n of MADE) {              // everything made on it, so that all of it can go
      const c = gl['create' + n], d = gl['delete' + n], S = new Set(); if (!c || !d) continue;
      gl['create' + n] = k => { const x = c.call(gl, k); if (x) S.add(x); return x; }; gl['delete' + n] = x => { S.delete(x); d.call(gl, x); };
      me.made.push(() => { for (const x of S) d.call(gl, x); S.clear(); });
    }
    me.own = new Set(Object.keys(gl));
    const on = cv.addEventListener, off = cv.removeEventListener; on.call(cv, 'webglcontextlost', () => { me.lost = true; });   // (the phone took it, all of it: it isn't kept, unless whoever has it asks for it back, as js/avatar.js does)
    on.call(cv, 'webglcontextrestored', () => { me.lost = false; });
    cv.addEventListener = (...a) => { me.ears.push(a); on.apply(cv, a); };
    me.deaf = () => { for (const a of me.ears) off.apply(cv, a); me.ears = []; };
    all.push(me); return me;
  }
  // as a new one is: nothing bound, every setting its first
  function blank(gl) {
    const two = !!gl.bindVertexArray, T = gl.getParameter(gl.MAX_COMBINED_TEXTURE_IMAGE_UNITS), N = gl.getParameter(gl.MAX_VERTEX_ATTRIBS);
    if (two) { gl.bindVertexArray(null); gl.bindTransformFeedback(gl.TRANSFORM_FEEDBACK, null); for (const k of ['COPY_READ_BUFFER', 'COPY_WRITE_BUFFER', 'PIXEL_PACK_BUFFER', 'PIXEL_UNPACK_BUFFER', 'TRANSFORM_FEEDBACK_BUFFER', 'UNIFORM_BUFFER']) gl.bindBuffer(gl[k], null); }
    gl.useProgram(null); gl.bindBuffer(gl.ARRAY_BUFFER, null); gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, null); gl.bindRenderbuffer(gl.RENDERBUFFER, null); gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    for (let i = 0; i < N; i++) { gl.disableVertexAttribArray(i); gl.vertexAttrib4f(i, 0, 0, 0, 1); if (two) gl.vertexAttribDivisor(i, 0); }
    for (let i = 0; i < T; i++) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, null); gl.bindTexture(gl.TEXTURE_CUBE_MAP, null); if (two) { gl.bindTexture(gl.TEXTURE_3D, null); gl.bindTexture(gl.TEXTURE_2D_ARRAY, null); gl.bindSampler(i, null); } } gl.activeTexture(gl.TEXTURE0);
    for (const [k, v] of [['UNPACK_ALIGNMENT', 4], ['PACK_ALIGNMENT', 4], ['UNPACK_FLIP_Y_WEBGL', false], ['UNPACK_PREMULTIPLY_ALPHA_WEBGL', false], ['UNPACK_COLORSPACE_CONVERSION_WEBGL', gl.BROWSER_DEFAULT_WEBGL]]
      .concat(two ? ['UNPACK_ROW_LENGTH', 'UNPACK_IMAGE_HEIGHT', 'UNPACK_SKIP_PIXELS', 'UNPACK_SKIP_ROWS', 'UNPACK_SKIP_IMAGES', 'PACK_ROW_LENGTH', 'PACK_SKIP_PIXELS', 'PACK_SKIP_ROWS'].map(k => [k, 0]) : [])) gl.pixelStorei(gl[k], v);
    for (const k of ['BLEND', 'CULL_FACE', 'DEPTH_TEST', 'POLYGON_OFFSET_FILL', 'SAMPLE_ALPHA_TO_COVERAGE', 'SAMPLE_COVERAGE', 'SCISSOR_TEST', 'STENCIL_TEST'].concat(two ? 'RASTERIZER_DISCARD' : [])) gl.disable(gl[k]); gl.enable(gl.DITHER);
    gl.blendColor(0, 0, 0, 0); gl.blendEquation(gl.FUNC_ADD); gl.blendFunc(gl.ONE, gl.ZERO); gl.colorMask(true, true, true, true); gl.cullFace(gl.BACK); gl.frontFace(gl.CCW); gl.depthFunc(gl.LESS); gl.depthMask(true); gl.depthRange(0, 1);
    gl.lineWidth(1); gl.polygonOffset(0, 0); gl.sampleCoverage(1, false); gl.stencilFunc(gl.ALWAYS, 0, 0xffffffff); gl.stencilMask(0xffffffff); gl.stencilOp(gl.KEEP, gl.KEEP, gl.KEEP); gl.hint(gl.GENERATE_MIPMAP_HINT, gl.DONT_CARE);
    if (two) { gl.drawBuffers([gl.BACK]); gl.readBuffer(gl.BACK); } gl.clearColor(0, 0, 0, 0); gl.clearDepth(1); gl.clearStencil(0); gl.scissor(0, 0, 1, 1); gl.viewport(0, 0, 1, 1);
  }
  const bare = cv => { for (const a of [...cv.attributes]) cv.removeAttribute(a.name); };
  const forget = me => { const i = all.indexOf(me); if (i >= 0) all.splice(i, 1); };

  function take(kind, q, old) {
    for (const e of all.filter(e => !e.used && (e.lost || e.gl.isContextLost()))) forget(e);       // (taken by the phone while they waited)
    let me = all.find(e => e.kind === kind && !e.used); if (!me) me = make(kind, q); if (!me) return null;
    const {cv, gl} = me; clearInterval(me.bye); me.bye = 0; me.used = true; cv.remove(); bare(cv);
    if (old) { for (const a of [...old.attributes]) cv.setAttribute(a.name, a.value); if (old.parentNode) old.replaceWith(cv); }
    return {cv, gl};
  }
  function give(cv) {
    const me = all.find(e => e.cv === cv); if (!me) return false; if (!me.used) return true;
    const {gl} = me; me.deaf(); me.used = false; bare(cv);
    if (me.lost || gl.isContextLost()) { forget(me); cv.width = cv.height = 1; cv.remove(); return true; }
    for (const k of Object.keys(gl)) if (!me.own.has(k)) delete gl[k];      // (what someone laid over its own calls: js/avatar.js, the spray)
    for (const f of me.made) f(); blank(gl); cv.width = cv.height = 1;
    // a few frames more on the page, a blank pixel: the last picture goes once that has been shown
    cv.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;opacity:.01;pointer-events:none'; cv.setAttribute('aria-hidden', 'true'); document.body.appendChild(cv);
    const show = () => { if (gl.isContextLost()) return; gl.clear(gl.COLOR_BUFFER_BIT); gl.flush(); }; show();
    let n = 0; clearInterval(me.bye); me.bye = setInterval(() => { show(); if (document.hidden || ++n < 5) return; clearInterval(me.bye); me.bye = 0; cv.remove(); }, 40);
    return true;
  }
  // Android took a canvas because there were too many, not because its graphics are gone: others are still alive, and the page needn't start again.
  // crowded(): so it is now. revive(cv): asks for it back, which the browser never does by itself; room is made first, and without any it stays away
  // unless it must (then another goes). Whoever drew on it hears webglcontextrestored, if they said preventDefault as it was lost
  const crowded = () => MOST > 0 && alive() > 0;
  function revive(cv, must) {
    const x = back.get(cv); if (!x || !x.gl.isContextLost()) return !!x;
    room(); if (alive() >= MOST && !must) return false;
    try { x.ext.restoreContext(); return true; } catch (err) { console.warn(err); return false; }
  }
  return {take, give, crowded, revive, spare: f => { spares.push(f); }, anew, all: () => all.map(e => ({kind: e.kind, used: e.used, lost: e.lost}))};
})();
