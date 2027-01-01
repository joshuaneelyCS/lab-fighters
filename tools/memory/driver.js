// plays the game as a person would, in the hidden simulator (tools/memory/sim.mjs), and has the Mac weigh the page at every step
(() => {
  const say = o => fetch('/__say', {method: 'POST', body: JSON.stringify(o)}).catch(() => {}), nap = ms => new Promise(r => setTimeout(r, ms));
  const until = async (f, ms, what) => { const t = Date.now(); for (;;) { let v; try { v = f(); } catch (e) {} if (v) return v; if (Date.now() - t > ms) { await say({late: what}); return null; } await nap(100); } };
  addEventListener('error', e => say({error: e.message, at: (e.filename || '').split('/').pop() + ':' + e.lineno})); addEventListener('unhandledrejection', e => say({rejected: String(e.reason && e.reason.stack || e.reason).slice(0, 300)}));
  if (sessionStorage.getItem('__went')) say({RELOADED: true, done: true, err: 1}); sessionStorage.setItem('__went', '1');   // the page was lost and came back: what this is all about
  const px = c => c.width * c.height * 4 / 1048576, sum = L => Math.round(L.reduce((t, v) => t + v, 0));
  const js = () => { const seen = new Set([...document.querySelectorAll('canvas')].concat(__cvs.map(r => r.deref()).filter(Boolean))), C = [...seen], A = (window.__audio || []).filter(a => a.r.deref()), B = (window.__bmps || []).map(r => r.deref()).filter(b => b && b.width); return {canvases: sum(C.map(px)), n: C.filter(c => px(c) > 0.01).length, loose: sum(C.filter(c => !c.isConnected).map(px)), sounds: sum(A.map(a => a.mb)), bitmaps: sum(B.map(px)), gl: window.__glSum ? __glSum().map(g => [g.id, Math.round(g.all), 't' + Math.round(g.tex) + ' b' + Math.round(g.buf) + ' r' + Math.round(g.rb) + ' o' + Math.round(g.own)]) : []}; };
  // the most the 3D scenes and the pictures held since the last mark: a step can be highest between two of them
  let peak = 0, peakIs = null; setInterval(() => { try { const g = __glSum(), v = g.reduce((a, x) => a + x.all, 0); if (v > peak) { peak = v; peakIs = g.filter(x => x.all > 8).map(x => x.id + ' ' + Math.round(x.all)).join(', '); } } catch (e) {} }, 250);
  const mark = async name => { await nap(350); const o = {mark: name, js: js(), ctx: __glCount(), peak3d: Math.round(peak), peakIs}; peak = 0; await say(o); }, click = s => { const e = typeof s === 'string' ? document.querySelector(s) : s; if (e) e.click(); return !!e; };
  const KINDS = ['spear', 'wall', 'crawler', 'ball', 'laser', 'mirror', 'bear', 'battery', 'frog', 'well', 'fungus', 'tree', 'puffs', 'slime', 'crayon', 'springtail', 'duplicator', 'elytra', 'bunny', 'octo', 'disco', 'rift', 'strider', 'arc', 'bulb', 'brick', 'piranha', 'plasma', 'hand'];
  async function round(i) {
    click('#hub .hbattle'); await until(() => document.getElementById('vs') || LF.scr === 'arena', 40000, 'versus'); await nap(700); await mark(i + '-versus');
    await until(() => LF.scr === 'arena' && LF.G.phase === 'play', 40000, 'play'); await mark(i + '-go');
    for (let k = 0; k < 26 && LF.G.phase === 'play'; k++) { try { const c = KINDS[(k + i * 5) % KINDS.length], x = 60 + Math.random() * 270, y = LF.H * (0.6 + Math.random() * 0.2); (c === 'wall' ? LF.wall || LF.bear : LF[c] || LF.shoot)(c === 'spear' ? 'p' : 'p', x, y); } catch (e) {} await nap(550); if (k === 13) await mark(i + '-fighting'); }
    LF.prog.hurt('b', 99999); await until(() => document.getElementById('cine') || document.getElementById('res'), 30000, 'film'); await nap(900); await mark(i + '-film');
    await until(() => document.getElementById('res'), 60000, 'results'); await mark(i + '-results'); await nap(2500); await mark(i + '-results2');
    click('#res [data-act="home"]'); await until(() => LF.scr === 'home', 30000, 'home'); await nap(1200); await mark(i + '-home'); await nap(9000);
    for (const o of document.querySelectorAll('body > .ov .x, body > .ov [data-act="close"], body > .ov .donekey')) o.click();
    await mark(i + '-home-later'); if (__PLAN.low) { await say({low: true}); await nap(4000); await mark(i + '-after-low'); }   // what is left once iOS has asked for memory back: the truly kept
  }
  async function tabs(tag) { for (const t of ['shop', 'build', 'social', 'sandbox', 'home']) { const b = document.querySelector(`.nv[data-go="${t}"]`); if (!b) { await say({noTab: t, have: [...document.querySelectorAll('.nv')].map(e => e.dataset.go)}); continue; } b.click(); await nap(3500); await mark(tag + t); } }
  // the heavy screens over the menus, each opened and closed as a player would
  const shut = () => { for (const s of ['#kitGo:not([hidden])', '#kitSkip:not([hidden])', '.ml-done', '.st-done', '.xb .donekey', '.gx-done', '.sh .x', 'body > .ov .x', 'body > .ov .donekey', 'body > .ov [data-act="close"]']) document.querySelectorAll(s).forEach(e => e.click()); };
  const home = async () => { for (let i = 0; i < 14 && (LF.scr !== 'home' || LFUI.busy() || LFUI.exhibits.on || LFUI.station.busy); i++) { shut(); if (LF.scr !== 'home' && !LFUI.busy()) click('.nv[data-go="home"]'); await nap(900); } await nap(1500); };
  async function screens(tag) {
    LFUI.exhibits.open(); await nap(3000); await mark(tag + 'clearances'); await nap(4000); await mark(tag + 'clearances2'); LFUI.exhibits.close(); await nap(2500); await home(); await mark(tag + 'after-clearances');
    for (const c of ['small', 'large', 'advanced']) { const k = LFProgress.grantCase(c, 'test'); LFUI.openCase(k.id || (k.case && k.case.id)); await nap(2600); await mark(tag + 'case-' + c); for (let i = 0; i < 25 && LFUI.H.kitOn(); i++) { click('#kitSkip:not([hidden])'); click('#kitGo:not([hidden])'); await nap(500); } }
    await home(); await mark(tag + 'after-cases');
    LFUI.station.open(); await nap(5000); await mark(tag + 'station'); for (const x of document.querySelectorAll('.st-tab')) { x.click(); await nap(700); const its = document.querySelectorAll('.st-it'); if (its[1]) its[1].click(); await nap(3200); await mark(tag + 'station-' + x.dataset.tab); } LFUI.station.close(); await nap(2500); await home(); await mark(tag + 'after-station');
    click('#passHand button'); await nap(3500); await mark(tag + 'pass'); await home();
    click('.nv[data-go="sandbox"]'); await nap(4000); click('#sbEdit'); await nap(6000); await mark(tag + 'editlab'); const tb = [...document.querySelectorAll('.ml-tab, .ml [role="tab"]')]; for (const x of tb) { x.click(); await nap(1200); } await mark(tag + 'editlab2'); for (let i = 0; i < 8 && LF.scr === 'lab'; i++) { shut(); await nap(1000); } await mark(tag + 'after-editlab'); await home(); await mark(tag + 'screens-home');
  }
  let snaps = 0;
  (async () => {
    await until(() => window.LF && LF.G && window.LFProgress && document.getElementById('shell') && !document.getElementById('shell').hidden, 90000, 'start'); await until(() => !window.LOAD || LOAD.done, 90000, 'loaded'); await nap(1500);
    for (const o of document.querySelectorAll('body > .ov')) o.remove(); await nap(6000); await mark('start'); if (__PLAN.low) { await say({low: true}); await nap(4000); await mark('start-after-low'); }
    for (const p of __PLAN.plan) { if (p === 'rounds') for (let i = 1; i <= __PLAN.rounds; i++) await round(i); if (p === 'tabs') await tabs('tab-'); if (p === 'tabs2') await tabs('again-'); if (p === 'snap' || p === 'raw') { await home(); if (p === 'snap') await say({low: true}); await nap(5000); if (p === 'snap') await say({low: true}); await nap(5000); await mark('snap' + (++snaps)); await say({snap: snaps}); } if (p === 'menus') { const ar = document.getElementById('cv3'), was = ar.getContext('webgl2'); for (let i = 1; i <= 14; i++) { if (i % 2) { LFUI.profile.open(); await nap(2200); } else { LFUI.exhibits.open(); await nap(2600); LFUI.exhibits.close(); } for (let k = 0; k < 4 && (LFUI.busy() || LFUI.exhibits.on); k++) { shut(); await nap(700); } await say({menu: i, alive: __glCount().alive, arenaTaken: was.isContextLost()}); } await nap(9000); await mark('menus-after'); } if (p === 'screens') await screens('s-'); if (p === 'screens2') await screens('s2-'); }
    await nap(12000); await mark('end'); await say({done: true});
  })().catch(e => say({done: true, err: String(e && e.stack)}));
})();
