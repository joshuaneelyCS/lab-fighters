// The iPhone app's side of the game (loaded only in the app: tools/app/build-web.mjs puts it in the app's bundle).
// - haptics: the game's buzz() calls navigator.vibrate, which iOS doesn't have; here it taps the Taptic Engine. Its rumble()
//   (the FIGHT button) calls LF_RUMBLE instead: a short continuous hum of the Taptic Engine, lasting as long as it asks
// - updates: the app carries a copy of the game, and on launch and on coming back to it asks the app's own updater
//   (ios/App/App/WebUpdatePlugin.swift) for a newer one published from main. The updater fetches it only from the one
//   address built into the app, only if it is signed with the owner's key and made for this build's native code, and
//   checks every byte before switching. It switches at launch, or when you come back to the app on a menu, but never
//   under your finger: switching reloads the game, which mid-tap looks just like a crash, so once you have started
//   tapping it waits until you've left the screen alone a moment (QUIET). Never mid-battle (then it waits for the next
//   time you open the app). A copy that doesn't say it started (ready()) within 20 s is rolled back, and never tried again.
(() => {
  const C = window.Capacitor, A = window.LF_APP || {};
  if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  document.documentElement.classList.add('native-app');
  const native0 = n => (C.PluginHeaders || []).some(h => h && h.name === n);   // the plugins the app was built with
  const plug = n => { try { return (C.Plugins && C.Plugins[n]) || (native0(n) && C.registerPlugin ? C.registerPlugin(n) : null); } catch (err) { return null; } };
  const Haptics = plug('Haptics'), Update = plug('WebUpdate'), App = plug('App');
  const log = (...a) => { try { console.log('[app]', ...a); } catch (err) {} };
  window.addEventListener('error', e => {   // shows up in Xcode's console (and the simulator's), so problems in the app can be found
    const t = e.target, src = t && t !== window && (t.src || t.href);
    log(src ? 'failed to load ' + src : 'error: ' + e.message + ' (' + String(e.filename || '').split('/').pop() + ':' + e.lineno + ')');
  }, true);
  window.addEventListener('unhandledrejection', e => log('unhandled: ' + (e.reason && e.reason.message || e.reason)));

  // ---------- haptics ----------
  if (Haptics) {
    let last = 0;
    navigator.vibrate = pattern => {
      const ms = Array.isArray(pattern) ? Math.max(0, ...pattern.filter((_, i) => i % 2 === 0)) : Number(pattern) || 0, now = performance.now();
      if (!ms || now - last < 40) return true;
      last = now;
      Haptics.impact({style: ms >= 60 ? 'HEAVY' : ms >= 25 ? 'MEDIUM' : 'LIGHT'}).catch(() => {});
      return true;
    };
    window.LF_RUMBLE = ms => { last = performance.now(); Haptics.vibrate({duration: ms}).catch(() => {}); };
  }

  // ---------- developer tools (js/ui/dev.js): off in the app; five quick taps in the top-left corner turn them on or off ----------
  let taps = [];
  document.addEventListener('pointerdown', e => {
    if (e.clientX > 60 || e.clientY > 90) { taps = []; return; }
    const now = Date.now(); taps = taps.filter(t => now - t < 2500).concat(now);
    if (taps.length < 5) return;
    taps = [];
    try {
      const k = (window.LF_CONFIG && LF_CONFIG.dev && LF_CONFIG.dev.key) || 'labfighters.dev', on = localStorage.getItem(k) === '1';
      if (on) localStorage.removeItem(k); else localStorage.setItem(k, '1');
      toast(on ? 'Developer tools off' : 'Developer tools on');
      setTimeout(() => location.reload(), 700);
    } catch (err) {}
  }, true);

  // ---------- updates ----------
  const T0 = Date.now(), CHECK_EVERY = 60 * 1000, QUIET = 4000;
  let checking = false, lastCheck = 0, ready = null, touched = 0, waitT = 0;
  document.addEventListener('pointerdown', () => { touched = Date.now(); }, {capture: true, passive: true});
  const still = () => !touched || Date.now() - touched > QUIET;   // not touched since it opened, or not for a moment
  const healthy = () => !!(window.LF && window.LFUI && document.getElementById('shell'));
  const onMenu = () => { const sh = document.getElementById('shell'); return !!sh && !sh.hidden && !document.querySelector('body > .ov'); };
  function toast(t) { try { window.LFUI.H.toast(t); } catch (err) {} }
  async function apply(version, why) {
    log('switching to', version, why);
    try { sessionStorage.setItem('lf.app.updated', version); } catch (err) {}
    await Update.apply({version});              // reloads the page into the new copy
  }
  function switchSoon(why) {         // the downloaded copy goes in now, or as soon as nobody is touching the menus
    clearTimeout(waitT); waitT = 0;
    if (!ready) return;
    const early = Date.now() - T0 < 12000;
    if (still() && (early || onMenu())) return void apply(ready, why).catch(e => log('switch failed', e));
    if (!early && !onMenu()) return log('ready for the next menu', ready);   // in a battle: the next time the app comes back
    waitT = setTimeout(() => switchSoon(why), 500);   // on a menu, a finger busy on it: once it has been still a moment
  }
  async function check(why) {
    if (!Update || checking) return;
    if (ready) return switchSoon(why);
    checking = true; lastCheck = Date.now();
    try {
      const r = await Update.check({current: Number(A.time) || 0});
      if (r.status !== 'ready') return log('update:', r.status, r.version || '', r.error || '');
      ready = r.version;
      switchSoon(why);
    } catch (err) { log('update check failed', err && err.message || err); }
    finally { checking = false; }
  }
  window.LFNative = {check, get web() { return A.web; }, get ready() { return ready; }};

  window.addEventListener('load', () => {
    log('game', A.web, 'from', new Date((A.time || 0) * 1000).toISOString());
    if (Update) {
      if (healthy()) Update.ready().catch(() => {}); else log('the game did not start: not confirming this copy');
      let done = null; try { done = sessionStorage.getItem('lf.app.updated'); sessionStorage.removeItem('lf.app.updated'); } catch (err) {}
      if (done) setTimeout(() => toast('Updated to the latest version'), 900);
    }
    setTimeout(() => check('launch'), 600);
    if (App) App.addListener('appStateChange', s => { if (s.isActive && (ready || Date.now() - lastCheck > CHECK_EVERY)) check('resume'); });
  });
})();
