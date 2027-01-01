// runs before any of the game (tools/memory/sim.mjs): a player with everything, no server, no sound, and an eye on the biggest things a page keeps
(() => {
  if (!localStorage.getItem('labfighters')) {
    const K = ['spear', 'wall', 'crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog', 'well', 'fungus', 'tree', 'puffs', 'slime', 'crayon', 'springtail', 'duplicator', 'elytra', 'bunny', 'octo', 'disco', 'rift', 'strider', 'arc', 'bulb', 'brick', 'piranha', 'plasma'], all = v => Object.fromEntries(K.map(k => [k, v]));
    localStorage.setItem('lf.online.url', 'off'); localStorage.setItem('lf.intro.seen', '1'); try { sessionStorage.setItem('lf.intro', '1'); } catch (e) {}
    localStorage.setItem('labfighters', JSON.stringify({rec: {w: 27, l: 4}, muted: false, name: 'Memory', sv: 2, ob: {v: 9, clr: 1, step: 'done', got: true, won: 5, opened: 6, chest: 0, old: false, mats: {}, copies: all(0), lvl: all(3), own: all(1), bp: all(1)}, pro: {tutorial: true, tutorialPaid: true, labMax: 7, rp: 1500, best: 1500, coins: 5000, bucks: 400, claimed: {lab1: 1}, stats: {matches: 31, wins: 27, losses: 4, draws: 0, streak: 15, bestStreak: 15}}}));
  }
  const bytes = window.__bytes = {audio: 0, sounds: 0, texture: 0, canvases: []}, A = window.AudioContext || window.webkitAudioContext;
  if (A) {
    const d = Object.getOwnPropertyDescriptor((window.BaseAudioContext || A).prototype, 'destination') || Object.getOwnPropertyDescriptor(A.prototype, 'destination');
    if (d) Object.defineProperty(A.prototype, 'destination', {configurable: true, get() { if (!this.__hush) { const g = this.createGain(); g.gain.value = 0; g.connect(d.get.call(this)); this.__hush = g; } return this.__hush; }});
    const live = window.__audio = [], dec = (window.BaseAudioContext || A).prototype.decodeAudioData;
    (window.BaseAudioContext || A).prototype.decodeAudioData = function (b, ok, no) { const got = x => { live.push({r: new WeakRef(x), mb: x.length * x.numberOfChannels * 4 / 1048576, s: x.duration}); ok && ok(x); return x; }; const p = dec.call(this, b, got, no); return p; };
  }
  const play = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function () { this.muted = true; return play.call(this); };
  const cvs = window.__cvs = [], make = document.createElement.bind(document);
  document.createElement = (n, o) => { const e = make(n, o); if (String(n).toLowerCase() === 'canvas') { cvs.push(new WeakRef(e)); e.__at = new Error().stack.split('\n').slice(1, 5).map(s => s.replace(/https?:\/\/[^/]+\//, '').replace('/?frame=0', 'index.html')).join(' < '); } return e; };
  if (window.createImageBitmap) { const c = window.createImageBitmap.bind(window), L = window.__bmps = []; window.createImageBitmap = (...a) => c(...a).then(b => { L.push(new WeakRef(b)); return b; }); }
  // what every WebGL context holds (textures, buffers, its own picture): on a phone this is the page's memory too
  const GLS = window.__gls = [], BPP = {0x8058: 4, 0x8C43: 4, 0x1908: 4, 0x1907: 4, 0x8051: 4, 0x881A: 8, 0x8814: 16, 0x881B: 8, 0x8229: 1, 0x822B: 2, 0x8227: 2, 0x822D: 2, 0x822F: 4, 0x822E: 4, 0x8230: 8, 0x8C3A: 4, 0x8C3D: 4, 0x81A5: 2, 0x81A6: 4, 0x8CAC: 4, 0x88F0: 4, 0x8CAD: 8, 0x1909: 1, 0x190A: 2, 0x1906: 1, 0x1903: 1, 0x84F9: 4, 0x1902: 4, 0x8D48: 1};
  const bpp = f => BPP[f] || 4, get = HTMLCanvasElement.prototype.getContext;
  HTMLCanvasElement.prototype.getContext = function (k, a) {
    const gl = get.apply(this, arguments); if (!gl || !/webgl/.test(k) || gl.__m) return gl;
    const m = gl.__m = {cv: new WeakRef(this), gl: new WeakRef(gl), t: new Map(), b: new Map(), r: new Map(), aa: !a || a.antialias !== false, depth: !a || a.depth !== false, at: new Error().stack.split('\n').slice(1, 4).map(s => s.split('/').pop()).join(' < ').slice(0, 120)}; GLS.push(m); m.no = GLS.length;
    this.addEventListener('webglcontextlost', e => { m.gone = Math.round(performance.now() / 1000); (window.__gone = window.__gone || []).push({no: m.no, id: this.id || this.className || '', at: m.at, s: m.gone, asked: !!m.asked}); }); let tb = {}, unit = 0, rb = null, bb = {};
    const w = (n, f) => { const o = gl[n]; if (o) gl[n] = function (...x) { f(...x); return o.apply(gl, x); }; };
    if (window.__PLAN && __PLAN.light) return gl;   // (--light: only counted, nothing of it held or wrapped)
    const ext = gl.getExtension; gl.getExtension = n => { const x = ext.call(gl, n); if (x && n === 'WEBGL_lose_context' && !x.__w) { x.__w = 1; const l = x.loseContext; x.loseContext = function () { m.asked = true; return l.call(x); }; } return x; };
    w('activeTexture', u => { unit = u; }); w('bindTexture', (t, x) => { tb[unit + ':' + t] = x; }); const cur = t => tb[unit + ':' + (t >= 0x8515 && t <= 0x851A ? 0x8513 : t)];
    const size = (x, key, mb) => { if (!x) return; let e = m.t.get(x); if (!e) m.t.set(x, e = {}); e[key] = mb; };
    w('texImage2D', (t, l, f, ...r) => { const x = cur(t); let W, H; if (r.length >= 5) { W = r[0]; H = r[1]; } else { const s = r[2]; W = s && (s.videoWidth || s.naturalWidth || s.width) || 0; H = s && (s.videoHeight || s.naturalHeight || s.height) || 0; } size(x, t + ':' + l, W * H * bpp(f) / 1048576); });
    w('texStorage2D', (t, n, f, W, H) => { let mb = 0; for (let i = 0; i < n; i++) mb += Math.max(1, W >> i) * Math.max(1, H >> i) * bpp(f) / 1048576; size(cur(t), 's', mb * (t === 0x8513 ? 6 : 1)); }); w('texStorage3D', (t, n, f, W, H, D) => size(cur(t), 's', W * H * D * bpp(f) * (n > 1 ? 1.33 : 1) / 1048576));
    w('generateMipmap', t => { const x = cur(t), e = x && m.t.get(x); if (e && !e.s) { let s = 0; for (const k in e) if (k.endsWith(':0')) s += e[k]; e.mips = s / 3; } }); w('deleteTexture', x => m.t.delete(x));
    w('bindRenderbuffer', (t, x) => { rb = x; }); w('renderbufferStorage', (t, f, W, H) => m.r.set(rb, W * H * bpp(f) / 1048576)); w('renderbufferStorageMultisample', (t, n, f, W, H) => m.r.set(rb, W * H * bpp(f) * Math.max(1, n) / 1048576)); w('deleteRenderbuffer', x => m.r.delete(x));
    w('bindBuffer', (t, x) => { bb[t] = x; }); w('bufferData', (t, d) => m.b.set(bb[t], (typeof d === 'number' ? d : d ? d.byteLength : 0) / 1048576)); w('deleteBuffer', x => m.b.delete(x));
    return gl;
  };
  // Safari keeps 16 contexts alive at most, and takes the one drawn longest ago past that: how many there are (those let go by hand count until they are tidied away), and which were taken
  window.__glCount = () => { const L = GLS.filter(m => m.gl.deref()); return {alive: L.length, lost: L.filter(m => m.gl.deref().isContextLost()).length, made: GLS.length, taken: (window.__gone || []).filter(g => !g.asked), who: L.map(m => (m.gl.deref().isContextLost() ? '-' : '') + ((m.cv.deref() || {}).id || (m.cv.deref() || {}).className || m.at.split(' < ').slice(1, 3).join('<')))}; };
  window.__glSum = () => GLS.map(m => { const c = m.cv.deref(); if (!c) return null; const s = M => { let v = 0; for (const e of M.values()) v += typeof e === 'number' ? e : Object.values(e).reduce((a, b) => a + b, 0); return v; }, px = c.width * c.height / 1048576, own = px * (m.aa ? 4 * 4 + (m.depth ? 4 * 4 : 0) + 8 : 8 + (m.depth ? 4 : 0)); const g = m.gl.deref(); if (!g || g.isContextLost()) return null;
    return {id: c.id || c.className || m.at, tex: +s(m.t).toFixed(1), buf: +s(m.b).toFixed(1), rb: +s(m.r).toFixed(1), own: +own.toFixed(1), all: s(m.t) + s(m.b) + s(m.r) + own}; }).filter(Boolean).sort((a, b) => b.all - a.all);
})();
