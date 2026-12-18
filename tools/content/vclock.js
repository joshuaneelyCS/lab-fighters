// The page's clock, for filming (tools/content/film.mjs adds this to the page before anything else runs).
// Filming a frame takes far longer than a frame lasts, so the page can't run on the real clock: everything would race ahead
// of the pictures. Here time only moves when the film says so (__film.advance), by exactly one frame each time:
//   performance.now, Date.now, setTimeout, setInterval and requestAnimationFrame run on this clock;
//   CSS animations and transitions and element.animate() are held and set to where they should be each frame;
//   the sound goes to an OfflineAudioContext instead of the speakers, rendered a frame at a time in step with the pictures,
//   so every sound lands on the frame it belongs to (__film.audio() hands back what was heard, as 16-bit samples).
// Until __film.start() the clock follows the real one, so the page can load and settle as it normally does.
(() => {
  if (window.__film) return;
  const real = {now: performance.now.bind(performance), dateNow: Date.now, setTimeout: window.setTimeout.bind(window),
    clearTimeout: window.clearTimeout.bind(window), setInterval: window.setInterval.bind(window), clearInterval: window.clearInterval.bind(window),
    raf: window.requestAnimationFrame.bind(window), caf: window.cancelAnimationFrame.bind(window)};
  const t0 = real.now(), d0 = real.dateNow();
  let V = 0, live = true, nextId = 1, rafs = new Map();
  const timers = new Map();   // id -> {at, fn, args, every}
  const clock = () => live ? real.now() - t0 : V;
  performance.now = () => clock();
  Date.now = () => d0 + clock();   // (new Date() keeps the real clock: replacing Date itself would break instanceof)
  window.setTimeout = (fn, ms = 0, ...args) => { const id = nextId++; timers.set(id, {at: clock() + Math.max(0, +ms || 0), fn, args, every: 0}); if (live) pump(); return id; };
  window.setInterval = (fn, ms = 0, ...args) => { const id = nextId++, every = Math.max(4, +ms || 0); timers.set(id, {at: clock() + every, fn, args, every}); if (live) pump(); return id; };
  window.clearTimeout = window.clearInterval = id => { timers.delete(id); };
  window.requestAnimationFrame = fn => { const id = nextId++; rafs.set(id, fn); if (live) pump(); return id; };
  window.cancelAnimationFrame = id => { rafs.delete(id); };
  function runTimers(until) {     // every timer due by `until`, in order, the clock set to each one's moment as it runs
    for (;;) {
      let id = null, best = null;
      for (const [k, t] of timers) if (t.at <= until && (!best || t.at < best.at)) { id = k; best = t; }
      if (!best) return;
      if (best.every) best.at += best.every; else timers.delete(id);
      if (!live) V = Math.max(V, best.at);
      try { typeof best.fn === 'function' ? best.fn(...best.args) : (0, eval)(best.fn); } catch (e) { setTimeoutReal(() => { throw e; }); }
    }
  }
  const setTimeoutReal = f => real.setTimeout(f, 0);
  function runFrame() {           // one animation frame: every callback asked for so far, with this moment
    const list = [...rafs.values()]; rafs = new Map();
    const now = clock();
    for (const fn of list) { try { fn(now); } catch (e) { setTimeoutReal(() => { throw e; }); } }
  }
  // While live (loading), the real clock drives everything: a real frame runs the page's frame callbacks, a real tick its timers.
  let pumping = false;
  function pump() {
    if (pumping || !live) return; pumping = true;
    real.raf(() => { pumping = false; if (!live) return; runTimers(clock()); runFrame(); if (rafs.size || timers.size) pump(); });
  }
  real.setInterval(() => { if (live) runTimers(clock()); }, 4);
  // CSS animations and the like: once filming, each is held and moved to its own time on this clock
  const seen = new WeakMap();
  function holdAnimations() {
    if (!document.getAnimations) return;
    for (const a of document.getAnimations()) {
      let s = seen.get(a);
      if (!s) { s = {v0: V, c0: +a.currentTime || 0}; seen.set(a, s); }
      if (a.playState === 'running') a.pause();
      if (a.playState === 'paused') { try { a.currentTime = s.c0 + (V - s.v0) * (a.playbackRate || 1); } catch (e) {} }
    }
  }
  // ---------- the sound ----------
  const SR = 48000;
  let ac = null, rendered = null, started = false;
  const Offline = window.OfflineAudioContext;
  function FilmAudioContext() {
    if (ac) return ac;         // one for the whole film: a "fresh" one is the same one
    const c = new Offline({numberOfChannels: 2, length: SR * (window.__filmSeconds || 240), sampleRate: SR});
    const sus = c.suspend.bind(c), res = c.resume.bind(c);
    Object.defineProperty(c, 'state', {get: () => 'running'});
    c.resume = () => Promise.resolve(); c.suspend = () => Promise.resolve(); c.close = () => Promise.resolve();
    c.__sus = sus; c.__res = res;
    ac = c;
    return c;
  }
  window.AudioContext = window.webkitAudioContext = FilmAudioContext;
  async function audioTo(sec) {   // render the sound up to `sec` (on the 128-sample blocks the renderer works in)
    if (!ac) return;
    const q = 128 / SR, target = Math.ceil(sec / q - 1e-6) * q;
    if (target <= ac.currentTime + 1e-9) return;
    const p = ac.__sus(target);
    if (!started) { started = true; rendered = ac.startRendering(); } else ac.__res();
    await p;
  }
  window.__film = {
    get t() { return clock(); }, get live() { return live; },
    start() { if (!live) return; V = clock(); live = false; },
    // one frame of `ms` page time; audioSec: where the sound should be by the end of it
    async advance(ms, audioSec) {
      const to = V + ms;
      runTimers(to); V = to;
      runFrame();
      holdAnimations();
      if (audioSec != null) await audioTo(audioSec);
      await new Promise(r => setTimeoutReal(r));   // (lets promises the frame started settle)
      runTimers(V);
    },
    hasAudio: () => !!ac,
    // the sound heard, from 0 to `sec`, as base64 16-bit stereo samples in chunks of `chunk` seconds (call with i = 0, 1, ...)
    async audio(sec, i, chunk = 20) {
      if (!ac) return null;
      if (!window.__filmBuf) { await audioTo(sec); ac.__res(); window.__filmBuf = started ? await rendered : null; }
      const b = window.__filmBuf; if (!b) return null;
      const n = Math.min(b.length, Math.round(sec * SR)), a = Math.round(i * chunk * SR), z = Math.min(n, a + Math.round(chunk * SR));
      if (a >= n) return '';
      const L = b.getChannelData(0), R = b.getChannelData(1), out = new Int16Array((z - a) * 2);
      for (let j = a, k = 0; j < z; j++) { out[k++] = Math.max(-1, Math.min(1, L[j])) * 32767; out[k++] = Math.max(-1, Math.min(1, R[j])) * 32767; }
      let s = ''; const u = new Uint8Array(out.buffer);
      for (let j = 0; j < u.length; j += 0x8000) s += String.fromCharCode.apply(null, u.subarray(j, j + 0x8000));
      return btoa(s);
    },
    SR
  };
})();
