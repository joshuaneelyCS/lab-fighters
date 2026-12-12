// The iPhone app's side of the game (loaded only in the app: tools/app/build-web.mjs puts it in the app's bundle).
// - haptics: the game's buzz() calls navigator.vibrate, which iOS doesn't have; here it taps the Taptic Engine
// - updates: the app carries a copy of the game, and on launch and on coming back to it, looks for a newer one
//   published from main (manifest.json on the repo's "app-web" release). A newer one downloads in the background and
//   switches in straight away at launch, or when you come back to the app on a menu; never mid-battle (then it waits
//   for the next time you open the app). A copy that fails to start is rolled back
//   automatically by the updater (it must hear notifyAppReady within 15 s).
(() => {
  const C = window.Capacitor, A = window.LF_APP || {};
  if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  document.documentElement.classList.add('native-app');
  const native0 = n => (C.PluginHeaders || []).some(h => h && h.name === n);   // the plugins the app was built with
  const plug = n => { try { return (C.Plugins && C.Plugins[n]) || (native0(n) && C.registerPlugin ? C.registerPlugin(n) : null); } catch (err) { return null; } };
  const Haptics = plug('Haptics'), Updater = plug('CapacitorUpdater'), Http = plug('CapacitorHttp'), App = plug('App');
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
  const T0 = Date.now(), CHECK_EVERY = 60 * 1000;
  let native = 0, checking = false, lastCheck = 0, ready = null;
  const manifestUrl = () => { try { return localStorage.getItem('lf.app.manifest') || A.manifest; } catch (err) { return A.manifest; } };
  const healthy = () => !!(window.LF && window.LFUI && document.getElementById('shell'));
  const onMenu = () => { const sh = document.getElementById('shell'); return !!sh && !sh.hidden && !document.querySelector('body > .ov'); };
  function toast(t) { try { window.LFUI.H.toast(t); } catch (err) {} }
  async function getJSON(url) {
    if (Http) {
      const r = await Http.get({url: url + (url.includes('?') ? '&' : '?') + 't=' + Date.now(), headers: {'Cache-Control': 'no-cache'}, responseType: 'json', connectTimeout: 8000, readTimeout: 8000});
      if (r.status < 200 || r.status >= 300) throw new Error('manifest ' + r.status);
      return typeof r.data === 'string' ? JSON.parse(r.data) : r.data;
    }
    const r = await fetch(url, {cache: 'no-store'}); if (!r.ok) throw new Error('manifest ' + r.status); return r.json();
  }
  async function apply(bundle, why) {
    log('switching to', bundle.version, why);
    try { sessionStorage.setItem('lf.app.updated', bundle.version); } catch (err) {}
    await Updater.set({id: bundle.id});          // reloads the page into the new copy
  }
  async function check(why) {
    if (!Updater || checking || !A.manifest) return;
    if (ready) { if (onMenu()) apply(ready, why).catch(e => log('switch failed', e)); return; }
    checking = true; lastCheck = Date.now();
    try {
      const m = await getJSON(manifestUrl());
      if (!m || typeof m.url !== 'string' || typeof m.version !== 'string') return;
      if (!(Number(m.time) > Number(A.time || 0))) return log('up to date', A.web);
      if (native && Number(m.minNative || 0) > native) return log('needs a newer app build', m.minNative, native);
      const list = await Updater.list().catch(() => ({bundles: []}));
      let b = (list.bundles || []).find(x => x.version === m.version && x.status === 'success');
      if (!b) {
        log('downloading', m.version);
        const o = {url: m.url, version: m.version};
        if (m.checksum) o.checksum = m.checksum;
        b = await Updater.download(o);
      }
      ready = b;
      if (Date.now() - T0 < 12000 || onMenu()) await apply(b, why);
      else { await Updater.next({id: b.id}).catch(() => {}); log('ready for the next menu', m.version); }
    } catch (err) { log('update check failed', err && err.message || err); }
    finally { checking = false; }
  }
  window.LFNative = {check, get web() { return A.web; }, get native() { return native; }, get ready() { return ready && ready.version; }};

  window.addEventListener('load', async () => {
    log('game', A.web, 'from', new Date((A.time || 0) * 1000).toISOString());
    try { if (App) native = Number((await App.getInfo()).build) || 0; } catch (err) {}
    if (Updater) {
      if (healthy()) Updater.notifyAppReady().catch(() => {}); else log('the game did not start: not confirming this copy');
      let done = null; try { done = sessionStorage.getItem('lf.app.updated'); sessionStorage.removeItem('lf.app.updated'); } catch (err) {}
      if (done) setTimeout(() => toast('Updated to the latest version'), 900);
    }
    setTimeout(() => check('launch'), 600);
    if (App) App.addListener('appStateChange', s => { if (s.isActive && Date.now() - lastCheck > CHECK_EVERY) check('resume'); else if (s.isActive && ready) check('resume'); });
  });
})();
