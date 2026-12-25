// The iPhone and Android apps' side of the game (loaded only in the apps: tools/app/build-web.mjs puts it in their bundle).
// - haptics: the game's buzz() calls navigator.vibrate, which iOS doesn't have; here it taps the Taptic Engine. Its rumble()
//   (the FIGHT button) calls LF_RUMBLE instead: a short continuous hum of the Taptic Engine, lasting as long as it asks
// - the menu music: the iPhone app plays it itself (ios/App/App/MusicPlugin.swift), so that a busy page can't break it up. An app built
//   before that, and Android, play it in the page as the website does
// - updates: the app carries a copy of the game, and on launch and on coming back to it asks the app's own updater
//   (ios/App/App/WebUpdatePlugin.swift; on Android WebUpdatePlugin.java) for a newer one published from main. The updater fetches it only from the one
//   address built into the app, only if it is signed with the owner's key and made for this build's native code, and
//   checks every byte before switching. A newer copy is downloaded while you play, and never switched to in front of you
//   (switching reloads the game: just after opening the app it loaded twice, and later it looked like a crash). It goes in
//   the next time the app starts, before the game has shown anything, or when you come back to a menu after a good while
//   away (AWAY), which looks the same. Never as you leave: a copy that doesn't say it started (ready()) within 20 s is
//   rolled back and never tried again, and an app that is swiped away or put to sleep by iOS in those seconds can't say
//   so. That blocked a good version on the owner's phone (2026-12-17).
//   The very first start of all is the one exception (first): a fresh install carries the game as it was when its TestFlight
//   build was made, days or weeks old, and played that the whole first time (a friend's first evening, 2026-12-19: bugs long
//   fixed, and cooldowns that weren't the other phone's). So the first time, before there is anything of yours to lose, the
//   loading screen waits for today's game (FIRST at most) and goes straight into it
// - Android alone: its Back button, and a newer build of the app itself, which TestFlight would bring to an iPhone
(() => {
  const C = window.Capacitor, A = window.LF_APP || {};
  if (!C || !C.isNativePlatform || !C.isNativePlatform()) return;
  document.documentElement.classList.add('native-app');
  const native0 = n => (C.PluginHeaders || []).some(h => h && h.name === n);   // the plugins the app was built with
  const android = C.getPlatform && C.getPlatform() === 'android';
  const plug = n => { try { return (C.Plugins && C.Plugins[n]) || (native0(n) && C.registerPlugin ? C.registerPlugin(n) : null); } catch (err) { return null; } };
  const Haptics = plug('Haptics'), Update = plug('WebUpdate'), App = plug('App');
  const log = (...a) => { try { console.log('[app]', ...a); } catch (err) {} };
  window.addEventListener('error', e => {   // shows up in Xcode's console (and the simulator's), so problems in the app can be found
    const t = e.target, src = t && t !== window && (t.src || t.href);
    log(src ? 'failed to load ' + src : 'error: ' + e.message + ' (' + String(e.filename || '').split('/').pop() + ':' + e.lineno + ')');
  }, true);
  window.addEventListener('unhandledrejection', e => log('unhandled: ' + (e.reason && e.reason.message || e.reason)));

  // ---------- leaving the app ----------
  // the moment you start to leave (the swipe up, with the game still on the screen), and back again: the game's sound goes quiet in
  // time (audioQuiet, index.html). The page itself only hears of it (visibilitychange) once the app is off the screen.
  if (App) App.addListener('appStateChange', s => window.dispatchEvent(new CustomEvent('lf-active', {detail: !!s.isActive})));

  // ---------- the menu music (index.html, "music") ----------
  if (native0('Music')) {
    const Music = plug('Music');
    if (Music) { window.LF_MUSICBOX = Music; Music.addListener('stopped', () => window.dispatchEvent(new CustomEvent('lf-music-stopped'))); }
  }

  // ---------- links that open the app (a friend's add-me link: server/src/index.js, "Add-me links") ----------
  // handed to the game (js/ui/social.js) as they come; one that opened the app waits in LF_LINKS until the game is up to take it
  window.LF_LINKS = window.LF_LINKS || [];
  if (App) App.addListener('appUrlOpen', e => { const u = e && e.url; if (!u) return; window.LF_LINKS.push(String(u)); window.dispatchEvent(new CustomEvent('lf-link')); });

  // ---------- Android's Back (its button, or a swipe in from the side) ----------
  // it closes what is on top (whatever shows a Close or a Back of its own), then goes Home, then puts the app away. Never out of a match
  if (App && android) App.addListener('backButton', () => {
    const seen = b => { const r = b.getBoundingClientRect(), e = r.width && document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2); return !!e && b.contains(e); };
    const x = [...document.querySelectorAll('button[aria-label^="Close"],button[aria-label^="Back"]')].filter(seen).pop();
    if (x) return x.click();
    if (document.querySelector('body > .sh:not(.out)') || document.body.classList.contains('st-on')) return void window.dispatchEvent(new KeyboardEvent('keydown', {key: 'Escape'}));   // (a question without an x: no)
    if (!onMenu()) return;
    const at = window.LF && LF.scr, home = document.querySelector('.nv[data-go="home"]');
    if (at && at !== 'home' && home && seen(home)) home.click(); else if (at === 'home') App.minimizeApp().catch(() => {});
  });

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
      const k = (window.LF_CONFIG && LF_CONFIG.dev && LF_CONFIG.dev.key) || 'badchem-alpha2.dev', on = localStorage.getItem(k) === '1';
      if (!on && !(window.LFProgress && LFProgress.hasSkin('dev'))) return;   // (only on the phone of the game's maker: a tester tapping their badge got them, and a restart; 2026-12-23)
      if (on) localStorage.removeItem(k); else localStorage.setItem(k, '1');
      toast(on ? 'Developer tools off' : 'Developer tools on');
      setTimeout(() => location.reload(), 700);
    } catch (err) {}
  }, true);

  // ---------- updates ----------
  const CHECK_EVERY = 60 * 1000, AWAY = () => ((window.LF_CONFIG && LF_CONFIG.back || {}).fresh || 300) * 1000, FIRST = 25 * 1000;
  let first = false; try { first = !localStorage.getItem('badchem-alpha2'); } catch (err) {}   // (no save: nobody has played here yet)
  let checking = false, lastCheck = 0, ready = null, switching = false, left = 0, confirmed = false;
  const healthy = () => !!(window.LF && window.LFUI && document.getElementById('shell'));
  const onMenu = () => { const sh = document.getElementById('shell'); return !!sh && !sh.hidden && !document.querySelector('body > .ov'); };
  function toast(t) { try { window.LFUI.H.toast(t); } catch (err) {} }
  async function apply(version, why) {
    switching = true;
    log('switching to', version, why);
    try { sessionStorage.setItem('lf.app.updated', version); } catch (err) {}
    try { await Update.apply({version}); } catch (err) { switching = false; intro(); log('switch failed', err && err.message || err); }   // reloads the page into it
  }
  // a copy downloaded last time goes in right away: this page has barely started, nothing of the game is on screen yet
  // (the intro, index.html LFIntro, waits on black for this: the copy that stays plays it)
  const intro = () => { if (window.LFIntro) LFIntro.go(); };
  // not while the game is about to go straight back into a match it lost (index.html, "back into a match"): the match was kept by
  // this copy, and is taken up by it. The new one goes in at the start after that
  const back = () => { try { const r = JSON.parse(localStorage.getItem('lf.resume') || 'null'); return !!r && Date.now() < r.until; } catch (err) { return false; } };
  // the page has to start again (your account's game is back: js/net/account.js): with today's game too, if that is on its way
  let newest = null;
  async function restart() { if (newest) await newest; if (!switching) location.reload(); }
  const started = Update && Update.info ? Update.info().then(i => {
    if (i && i.next && i.next !== i.running && i.next !== A.web && !back()) return void apply(i.next, 'start');
    if (first && window.LOAD && LOAD.wait) newest = LOAD.wait(check('first start'), FIRST).then(async inTime => {   // (the intro plays meanwhile, to its end)
      if (window.LFIntro) await LFIntro.done;
      if (window.LFAccount && LFAccount.settled) await Promise.race([LFAccount.settled, new Promise(r => setTimeout(r, 5000))]);   // (your account's game, if you have one, goes in first: the page starts again once, not twice)
      newest = null; if (inTime && ready && !switching) await apply(ready, 'first start');
    });
    intro();
  }).catch(() => {}) : Promise.resolve();
  // back on a menu after a good while away: a downloaded copy goes in now, with the app open to see it start (never in a
  // battle: then the next start)
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden') { left = Date.now(); return; }
    const away = left ? Date.now() - left : 0; left = 0;
    const busy = document.querySelector('.wait,#mm') || window.LFUI && LFUI.match && LFUI.match.busy || window.LFUI && LFUI.H.kitOn();   // .wait: a purchase on its way; a search for a match; a case opening
    if (away < AWAY() || switching || busy || !onMenu()) return;
    const why = 'back after ' + Math.round(away / 60000) + ' min';
    if (ready) return void apply(ready, why);
    if (window.LFBox) LFBox.why(why); location.reload();   // (no newer copy: the same one afresh, as iOS wakes a page less well the longer it slept; the owner, 2026-12-22)
  });
  // this copy says it started as soon as the game is up, not once every picture is in: until then, closing the app counts against it
  function sayStarted() {
    if (confirmed || switching || !Update || !healthy()) return;   // (switching: the next copy is already the one on trial, and only it may speak for itself)
    confirmed = true;
    Update.ready().catch(() => {});
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', () => started.then(sayStarted)); else started.then(sayStarted);
  // Android: a newer build of the app (.github/workflows/android-app.yml), asked about once for each one, on Home. If the game has moved on
  // to what only that build can run (old), no more updates come till it is in: then at every start. The button opens the phone's browser,
  // which downloads it; Android puts it over this one, and the saved game stays
  const canAsk = (C.PluginHeaders || []).some(h => h && h.name === 'WebUpdate' && (h.methods || []).some(m => m.name === 'newer'));
  let old = false, asked = 0;
  async function newer() {
    if (!canAsk || asked) return;
    const r = await Update.newer().catch(() => null), k = 'lf.app.asked';
    if (!r || !(r.newest > r.build) || asked || !old && localStorage.getItem(k) === String(r.newest)) return;
    asked = r.newest;
    const calm = () => onMenu() && window.LF.scr === 'home' && !document.querySelector('#boot:not(.out)') && !(window.LFIntro && LFIntro.on) && LFProgress.tutorialDone() && !document.querySelector('body > .sh') && !document.body.classList.contains('st-on') && !document.hidden;
    const t = setInterval(() => {
      if (!calm()) return;
      clearInterval(t); localStorage.setItem(k, String(asked));
      const s = LFUI.sheet('<h2>New app version</h2><div class="ka2 one"><button class="key g" type="button" data-v="get">Update</button></div>', {mid: true, cls: 'shsh dusk'});
      s.el.querySelector('[data-v="get"]').addEventListener('click', () => { s.close(); Update.install().catch(() => toast('No browser to download it with')); });
    }, 1500);
  }
  async function check(why) {
    if (!Update || checking || switching || ready) return;
    checking = true; lastCheck = Date.now();
    try {
      const r = await Update.check({current: Number(A.time) || 0});
      if (r.status === 'incompatible') { old = r.runtime > A.runtime; asked = 0; newer(); }
      if (r.status !== 'ready') return log('update:', r.status, r.version || '', r.error || '');
      ready = r.version;
      log('downloaded', ready, why, ': it goes in at the next start, or when you come back after a while');
    } catch (err) { log('update check failed', err && err.message || err); }
    finally { checking = false; }
  }
  window.LFNative = {check, restart, get web() { return A.web; }, get ready() { return ready; }};

  window.addEventListener('load', () => {
    log('game', A.web, 'from', new Date((A.time || 0) * 1000).toISOString());
    started.then(loaded);
  });
  function loaded() {
    if (switching) return;   // on its way to the copy downloaded last time: that one says it started
    if (Update) {
      sayStarted(); if (!confirmed) log('the game did not start: not confirming this copy');
      let done = null; try { done = sessionStorage.getItem('lf.app.updated'); sessionStorage.removeItem('lf.app.updated'); } catch (err) {}
      if (done) (window.LFIntro ? LFIntro.done : Promise.resolve()).then(() => setTimeout(() => toast('Updated to the latest version'), 900));
    }
    setTimeout(() => { check('launch'); newer(); }, 600);
    if (App) App.addListener('appStateChange', s => { if (s.isActive && Date.now() - lastCheck > CHECK_EVERY) { check('resume'); newer(); } });
  }
})();
