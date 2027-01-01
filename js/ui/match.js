// Finding an opponent, without leaving Home: FIGHT drops a glass tube over your robot and shoots it down through the floor
// (js/ui/launch.js), and the tube stands there with "Searching for opponent" in its glass till one is found. This file is the
// search: a clear layer over Home that takes the taps, with the red CANCEL on it right where FIGHT was (cancel any time: nothing is
// lost, and it all runs backwards). The search starts on the press; an opponent found before the robot is away cuts the tube short (the owner, 2026-12-23): two people who press at the same time are put together at once.
// A real player if there is one; if not, a bot after a few seconds (js/net/online.js), and the screen says the same either way.
// When someone else starts searching, a phone on a menu says so (init).
// Where the tube can't be drawn (no WebGL2) or Home isn't up, the layer is a plain one that says the same words itself.
// Then the versus screen (js/present.js): the two stages race in, you on the top one, slam together, and VS punches in.
LFUI.add('match', (() => {
  const U = LFUI, H = () => U.H;
  let busy = false, job = null, ov = null, scene = null, away = false, calm = 0;   // calm: see init
  // while it waits, the owner's chime, again every CHIME s until it's over; then their Opponent Found, and the versus GAP s after it,
  // its cards' swoosh already on the way (it takes most of that to build up: js/present.js)
  const CHIME = 5, GAP = 0.76;
  let chime = null, chimeT = 0;
  const hush = () => { clearTimeout(chimeT); if (chime) H().hush(chime, 0.1); chime = null; };
  const wait = () => { hush(); chime = document.hidden ? null : H().play('wait'); chimeT = setTimeout(wait, CHIME * 1000); };
  const off = (el, ms = 300) => { if (el) { el.classList.add('out'); setTimeout(() => el.remove(), ms); } };
  function start(o = {}) {
    if (busy || U.busy()) return false;   // one search at a time: presses while the tube falls or the search runs do nothing
    busy = true; away = false;
    LFBalanceNet.fresh();               // what was published since this phone last asked: here before the match is
    ov = U.el(`<div class="ov" id="mm" role="dialog" aria-modal="true" aria-labelledby="mmT">
      <h2 class="mm-h sp sp-flat" id="mmT"><span class="mm-w">Searching for opponent</span></h2>
      <button class="mm-x" type="button" data-act="cancel">Cancel</button>
    </div>`);
    const hb = document.querySelector('#hub .hbattle'), at = hb && hb.offsetParent;   // where FIGHT sits (its box, not its pressed-in look): CANCEL takes its place
    if (at) { ov.style.setProperty('--fy', at.getBoundingClientRect().top + hb.offsetTop + hb.offsetHeight / 2 + 'px'); ov.style.setProperty('--fw', hb.offsetWidth + 'px'); }
    document.body.appendChild(ov);
    const born = performance.now(), me = ov, mine = job = LFMatchmaking.find(LFProgress.findRequest());   // the search starts now, while the tube falls
    me.querySelector('[data-act="cancel"]').addEventListener('click', () => { if (performance.now() - born > 400) cancel(); });   // (a double tap on FIGHT isn't a Cancel)
    scene = null;
    if (o.cine && U.launch) try { scene = U.launch.play({still: U.reduce(), again: !!o.again, lost: () => bare()}); } catch (err) { console.error(err); }
    const sc = scene, sent = () => { if (ov !== me || away) return; away = true; if (job === mine) { artwork(); wait(); } };
    const bare = () => { if (ov !== me || me.classList.contains('back')) return; scene = null; me.classList.add('plain', 'in'); sent(); };   // no tube: the layer says it itself
    if (sc) { sc.up.then(ok => { if (!ok) bare(); }); sc.done.then(ok => { if (ok) sent(); }); } else bare();
    mine.promise.then(opp => { if (job === mine) found(opp); },
      err => { if (job === mine && !err.cancelled) { console.error(err); cancel({quick: true}); H().toast('No opponent found. Try again.'); } });
    return true;
  }
  // the versus screen's artwork (js/present-cards.js), loaded while the search runs: once the robot is away, never while the
  // tube falls (decoding a painting would stall it)
  function artwork() {
    const p = LFProgress.pro, go = () => { if (window.LFCards) LFCards.ready([(p.look && p.look.card) || 'concrete', 'concrete']); };
    setTimeout(() => window.requestIdleCallback ? requestIdleCallback(go, {timeout: 1500}) : go(), 700);
  }
  function cancel(o = {}) {            // nothing was started, so nothing is lost. o.quick: without the toast (a failed search has its own)
    if (!busy || !ov || ov.classList.contains('back')) return;
    if (job) job.cancel(); hush();
    calm = performance.now() + 3000;
    const me = ov, sc = scene;
    job = null; scene = null;
    me.classList.add('back'); me.querySelector('[data-act="cancel"]').disabled = true;
    const end = () => { if (ov === me) { ov = null; busy = false; } me.remove(); };
    if (sc) sc.rewind().then(end);     // it all runs back: your robot shoots up out of the floor, the tube lifts off it
    else { ov = null; busy = false; off(me); }
    if (!o.quick) H().toast('Search cancelled');
  }
  function found(opp) {
    job = null;
    ov.querySelector('.mm-w').textContent = 'Opponent found!';
    ov.querySelector('[data-act="cancel"]').disabled = true;
    ov.classList.add('found'); H().buzz(25); hush(); H().play('found'); LFPresent.swoosh(GAP);
    if (scene) scene.found();          // the light in the glass turns to gold
    if (window.LFCards && opp.card) LFCards.ready([opp.card]);
    if (H().arenaFor) H().arenaFor(opp);   // the arena it will be in (a bot that outranks you brings its own), built under the versus screen
    setTimeout(() => versus(opp), GAP * 1000);
  }
  // The versus screen: js/present.js (LFPresent.versus) stages it. Each player as it shows them: their details, their
  // constructs, and their presentation choices (Title Card, entrance, victory move); a bot's come from js/core/matchmaking.js
  const KINDS = ['crawler', 'hand', 'ball', 'laser', 'mirror', 'bear', 'well', 'fungus', 'tree', 'puffs', 'slime', 'crayon', 'springtail', 'duplicator', 'elytra', 'bunny', 'octo', 'disco', 'rift', 'strider', 'arc', 'bulb', 'brick', 'piranha', 'plasma'];
  function players(opp) {
    const H = U.H, p = LFProgress.pro, A = window.LFAvatar, look = p.look || {};
    const foe = {side: 'foe', name: opp.name, icon: opp.icon, tester: LFTester.of(opp.icon), rp: opp.rp, level: opp.level || 0,
      deck: ['spear', 'wall'].concat(KINDS.filter(k => opp.deck && opp.deck[k])),
      card: opp.card, entrance: opp.entrance, victory: opp.cele, skin: opp.skin, tint: A && A.rgb ? A.rgb(U.icon(opp.icon).c) : null};
    const you = {side: 'you', name: H.name || 'Researcher', icon: p.icon, tester: p.tester, rp: p.rp, level: LFProgress.level().level, title: look.title || '',
      deck: ['spear', 'wall'].concat(KINDS.filter(k => H.ob && H.ob.own && H.ob.own[k])),
      card: look.card, entrance: look.entrance, victory: p.cele, skin: p.skin, tint: null};
    return {foe, you};
  }
  function versus(opp, o = {}) {      // o.preview: just the screen (developer tools), no match after it; o.foe / o.you: change what it shows
    const H = U.H, old = ov, tube = scene; ov = null; scene = null;
    if (old) setTimeout(() => old.remove(), 300);
    if (tube) { tube.cut(); tube.rest(900); }          // (the tube stays, still, under the versus till its panels have closed over it)
    const pl = players(opp);
    Object.assign(pl.foe, o.foe || {}); Object.assign(pl.you, o.you || {});
    let gone = false, seen = false;
    const live = !o.preview && !!opp.live;
    const go = () => {                 // into the arena (a preview: just away; a live match is there already, under it)
      if (gone) return; gone = true;
      busy = false;
      if (!o.preview && !live) H.startRanked(opp);
      if (tube) tube.close();
      U.uncover(sc.el); sc.stop(); off(sc.el);
    };
    const sc = LFPresent.versus({foe: pl.foe, you: pl.you, length: LF_CONFIG.matchmaking.versus, onDone: go, hold: live, onSeen: () => { seen = true; H.watched(); }});
    if (o.over) sc.el.style.zIndex = 80;   // (sheets sit at 70)
    document.body.appendChild(sc.el);
    if (H.meet) H.meet(opp, m => sc.meet(m));   // whose arena, who is on Aux and with what: settled now, and the match keeps to it
    sc.start(); U.cover(sc.el, 300);   // (it fills the screen: what's under it, the Home robot and the Bad Pass's hand, lets its pixels go meanwhile)
    const shown = performance.now();
    sc.el.addEventListener('pointerdown', () => { if (performance.now() - shown <= 400) return; if (live) sc.watched(true); else sc.out(true); });   // a tap: straight in (a live match: as soon as the other phone is ready too)
    // against someone real the match starts under the poster, once its panels have shut: the two phones meet and their arena is built
    // there, and it lifts on both at once (index.html: holdTick)
    if (live) setTimeout(() => {
      if (gone) return;
      if (opp.live.room.over) { H.goHome(); H.toast(opp.name + ' left'); return go(); }   // they left before it began: no match, nothing lost
      H.startRanked(opp, {lift: () => { U.uncover(sc.el); sc.out(); }, drop: go}); if (seen) H.watched();
    }, H.under);
    cur = sc;
    return sc;
  }
  let cur = null;
  // a duel with a friend (index.html: DU): the same versus, kept up at its end till the round begins, as the other phone may still be in its own. done: it has been watched. r: the round
  function duel(opp, done, r = 1) {
    const pl = players(opp), was = busy; busy = true; LFBalanceNet.fresh();   // (the round's numbers: the host's count, and either may be it)
    const sc = LFPresent.versus({foe: pl.foe, you: pl.you, length: LF_CONFIG.matchmaking.versus, hold: true, onSeen: done, onDone: () => bye()}), shown = performance.now();
    let left = false; const bye = () => { if (left) return; left = true; busy = was; U.uncover(sc.el); sc.stop(); off(sc.el); };
    sc.el.style.zIndex = 80;           // (over the results it may follow)
    document.body.appendChild(sc.el); if (U.H.meet) U.H.meet(opp, m => sc.meet(m), r); sc.start(); U.cover(sc.el, 300); cur = sc;
    sc.el.addEventListener('pointerdown', () => { if (performance.now() - shown > 400) sc.watched(true); });
    return {el: sc.el, close(now) { if (now) return bye(); U.uncover(sc.el); sc.out(); }};   // (the arena is drawn again under its wipe)
  }
  function preview(o = {}) {           // the versus screen against a made-up opponent, nothing started (developer tools, the
    if (busy || (!o.over && U.busy())) return false;   // profile's VS; o: as versus's, and o.over: over a sheet that is open)
    busy = true; versus(LFMatchmaking.makeOpponent(LFProgress.findRequest()), Object.assign({preview: true}, o));
    return true;
  }
  // someone else is searching: a word about it to anyone on a menu, so the two of them meet. Busy just then (the opening, a
  // match, a present)? It keeps for as long as they go on searching, and comes once you're free
  function init() {
    const O = window.LFOnline; if (!O) return;
    let were = 0, due = false, last = -1e9, t = 0;   // (calm: the server's last count may still have had this phone's own search in it)
    const free = () => O.up && performance.now() >= calm && !document.hidden && !U.busy() && !H().busy() && H().scr !== 'arena' && H().scr !== 'lab' && performance.now() - last >= 60000;
    const tell = () => {
      clearTimeout(t); if (!due) return;
      if (busy || !free()) { t = setTimeout(tell, 1000); return; }
      due = false; last = performance.now(); H().toast('Someone’s looking for a fight!', 4000); H().buzz(12);
    };
    O.onStat(s => {
      const n = busy ? 0 : s.searching; if (!n) due = false; else if (!were) due = true;
      were = n; tell();
    });
    document.addEventListener('visibilitychange', () => { if (!document.hidden) calm = Math.max(calm, performance.now() + 3000); });   // (back in the app: the count may be an old one)
  }
  return {init, start, cancel, preview, players, duel, get busy() { return busy; }, get scene() { return cur; }};
})());
