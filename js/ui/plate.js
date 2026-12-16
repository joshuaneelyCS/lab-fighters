// Your name plate on Home: a projector on the left wall throws a sheet of neon glass between the bar along the top and the Bad
// Pass, with your name, your level, the Research Points toward the next one and your rank on it. You see the room, and the Bad Pass's
// arm, through it; it moves nothing of theirs, and hangs midway between the bar and the hand's fingers. (On Home it says your level, so the bar's own level badge is away there: css.)
//   Tap it          your profile.
//   A notice        while Home shows one (#hubNotice), it has the space: the plate is folded away.
//   FIGHT, the station (js/ui/station.js)   the light goes out and the projector slides back into the wall, until Home is yours again.
// The pictures are made by tools/home_plate, into media/plate: the projector (a 3D model), its beam, and the glass. The words are live.
// So is the light from the projector, and the glitch that runs through the whole projection now and then: js/ui/plate-light.js.
LFUI.add('plate', (() => {
  const U = LFUI;
  // ---------- the plate's own units: a CSS pixel on a 393-wide phone, from the screen's left edge and the plate's top ----------
  const WIDE = 393, ROOM = 6;                                     // ROOM: the least it leaves below the bar (px)
  const BODY = [-6, -10, 34, 74], BEAM = [0, -22, 161, 88], GLASS = [0, -22, 322, 88];    // the pictures' boxes (tools/home_plate)
  const LENS = [19.5, 31], SLANT = [294.4, 15.4, 0.77], HEAD = 1.6, FOOT = 63.4;   // where the light leaves it; the glass's slanted right end: its tip, and how far in it runs for each unit down; its top edge and its foot
  const NAME = [63, 27.6, 21, 130], BAR = [66.1, 36.4, 247.9, 40.8];   // the name: where it starts, its baseline, its size, the room it has; what fills the track

  let el = null, dev, beam, glass, svg, k = 0, loading = null, pic = false, here = false, gone = false, first = true, anims = [], timers = [], lit = null, inked = '', inking = 0;
  const note = () => document.getElementById('hubNotice');
  const text = (q, s) => { const n = svg.querySelector(q); if (n.textContent !== s) n.textContent = s; };

  // ---------- its place and its words ----------
  function place() {
    const pg = U.$('pgHome'), W = pg.clientWidth, rb = U.$('resbar'), sh = rb && rb.offsetParent; if (!W || !el) return false;
    const bar = (sh ? sh.getBoundingClientRect().top - pg.getBoundingClientRect().top + rb.offsetTop + rb.offsetHeight : 48);   // (the bar's own place, not where it is as it slides in)
    const hand = U.pass && U.pass.top && U.pass.top(), c = U.assistant && U.assistant.corner && U.assistant.corner(); let y = bar + ROOM;
    for (let i = 0; i < 4; i++) {                                 // (its size and its place each turn on the other: this settles in two or three goes)
      k = Math.min(W, 500) / WIDE; if (hand) k = Math.min(k, (hand - bar - ROOM * 2 + 2) / (FOOT - HEAD));      // (a squat window: it fits what there is)
      // the Lab Assistant's hologram comes in from the right: the slant stays clear of its near corner
      if (c && c[1] - y < FOOT * k) k = Math.min(k, (c[0] - 6 + SLANT[2] * Math.max(0, c[1] - y)) / (SLANT[0] + SLANT[1] * SLANT[2]));
      if (hand) y = Math.max(bar + ROOM - 1 - HEAD * k, (bar + hand - (HEAD + FOOT) * k) / 2);      // as much room over the glass as under it
    }
    el.style.setProperty('--u', k.toFixed(4) + 'px'); el.style.top = y.toFixed(1) + 'px';
    if (lit) lit.size(k); words(); return true;
  }
  const settle = () => { if (here && !gone && !el.hidden) place(); };   // the hand has been put somewhere (js/ui/pass.js): midway again
  function words() {
    if (!el || el.hidden) return;
    const L = LFProgress.level(), b = el.querySelector('.hp-bar'), n = svg.querySelector('.hp-name'), name = U.H.name || 'Researcher';
    text('.hp-name', name); text('[data-lv]', String(L.level)); text('.hp-rp', `RANK ${U.fmt(LFProgress.pro.rp)}`); text('.hp-xp', L.max ? 'MAX' : `${U.fmt(L.into)}/${U.fmt(L.span)} RP`);
    b.style.setProperty('--k', L.k.toFixed(4)); b.classList.toggle('none', !(L.k > 0));
    el.querySelector('.hp-tap').setAttribute('aria-label', `${name}, level ${L.level}. Your profile`);
    // a long name: a little closer together first, then smaller; never cut
    n.removeAttribute('textLength'); n.setAttribute('font-size', NAME[2]); const l = n.getComputedTextLength(); if (!(l > NAME[3])) return n.setAttribute('y', NAME[1]);
    const f = Math.min(1, NAME[3] / l / 0.88) * NAME[2]; n.setAttribute('font-size', f.toFixed(2)); n.setAttribute('y', (NAME[1] - (NAME[2] - f) * 0.36).toFixed(2));
    n.setAttribute('textLength', NAME[3]); n.setAttribute('lengthAdjust', 'spacingAndGlyphs');
  }

  // ---------- its light (js/ui/plate-light.js) ----------
  // the glass as it is now, words and all, as one picture: what a glitch tears up. Redrawn only when something on it has changed
  function ink() {
    if (!lit || lit.lost || !pic || !here || el.hidden) return false;
    const L = LFProgress.level(), z = Math.min(devicePixelRatio || 1, 3) * k, now = [k.toFixed(3), L.k.toFixed(4), ...[...svg.querySelectorAll('text')].map(n => n.textContent)].join('|'); if (now === inked) return true;
    const [x, y, X, Y] = GLASS, c = document.createElement('canvas'); c.width = Math.round((X - x) * z); c.height = Math.round((Y - y) * z);
    const g = c.getContext('2d'); if (!g) return false; g.setTransform(z, 0, 0, z, -x * z, -y * z); g.drawImage(glass.querySelector('img'), x, y, X - x, Y - y);
    if (L.k > 0) { const w = Math.max(4.4, (BAR[2] - BAR[0]) * L.k), h = BAR[3] - BAR[1], f = g.createLinearGradient(0, BAR[1], 0, BAR[3]); f.addColorStop(0, '#ff9dfb'); f.addColorStop(.42, '#f02bf2'); f.addColorStop(1, '#b312e0');
      g.save(); g.fillStyle = f; g.shadowColor = '#f02bf2a6'; g.shadowBlur = 5 * z; g.beginPath(); g.arc(BAR[0] + h / 2, BAR[1] + h / 2, h / 2, Math.PI / 2, Math.PI * 1.5); g.arc(BAR[0] + w - h / 2, BAR[1] + h / 2, h / 2, -Math.PI / 2, Math.PI / 2); g.closePath(); g.fill(); g.restore(); }
    g.lineJoin = 'round'; g.fillStyle = '#fff'; g.strokeStyle = '#0b05249e';
    for (const n of svg.querySelectorAll('text')) {
      const s = getComputedStyle(n), at = n.getAttribute('text-anchor'); g.font = `italic 900 ${parseFloat(s.fontSize)}px ${s.fontFamily}`; g.textAlign = at === 'middle' ? 'center' : at === 'end' ? 'right' : 'left'; g.lineWidth = parseFloat(s.strokeWidth);
      g.save(); g.translate(+n.getAttribute('x'), +n.getAttribute('y')); const l = +n.getAttribute('textLength'); if (l) g.scale(l / g.measureText(n.textContent).width, 1); g.strokeText(n.textContent, 0, 0); g.fillText(n.textContent, 0, 0); g.restore();
    }
    lit.picture(c, GLASS); c.width = c.height = 0; inked = now; return true;
  }
  const seen = () => here && !el.hidden && !document.hidden && !U.$('shell').hidden && (c => c.contains('on') || c.contains('peek'))(U.$('pgHome').classList);
  function light() {                                              // made the first time the plate is thrown
    if (lit || U.reduce() || !window.LFPlateLight) return;
    const cv = document.createElement('canvas'), [x, y, X, Y] = LFPlateLight.BOX; cv.className = 'hp-light'; cv.setAttribute('aria-hidden', 'true');
    Object.assign(cv.style, {left: `calc(var(--u)*${x})`, top: `calc(var(--u)*${y})`, width: `calc(var(--u)*${X - x})`, height: `calc(var(--u)*${Y - y})`});
    lit = LFPlateLight.make(cv, {awake: seen, lost: () => el.classList.remove('lit'),
      slip: on => { if (on && (gone || anims.length || !U.$('pgHome').classList.contains('on') || !ink())) return false; glass.style.opacity = on ? '0' : ''; return true; }});
    if (!lit) return; el.appendChild(cv); lit.size(k); el.classList.add('lit');
  }

  // ---------- coming and going ----------
  const stop = () => { for (const a of anims) a.cancel(); anims = []; for (const i of timers) clearTimeout(i); timers = []; };
  const after = (ms, f) => timers.push(setTimeout(f, ms));
  const play = (n, kf, duration, o = {}) => { const a = n.animate(kf, {duration, easing: 'linear', fill: 'both', ...o}); anims.push(a); return a; };
  const AWAY = {transform: 'translateX(-115%)'}, DARK = {transform: 'scale(.06,.5)', opacity: 0}, SHUT = {transform: 'scale(.14,.02)', opacity: 0};
  function load() {
    const get = ([q, n]) => new Promise((ok, no) => { const i = el.querySelector(q); i.onload = () => (i.decode ? i.decode().then(ok, ok) : ok()); i.onerror = no; i.src = `media/plate/${n}.webp?v=1`; });
    return loading || (loading = Promise.all([['.hp-dev', 'projector'], ['.hp-beam img', 'beam'], ['.hp-glass>img', 'glass']].map(get)).then(() => { pic = true; }).catch(() => { loading = null; here = false; el.hidden = true; console.warn('Name plate: its pictures did not load'); }));
  }
  function come() {                                               // the projector slides out of the wall, its light strikes, and the glass opens out of it
    if (here) return; here = true; gone = false; stop();
    if (!pic) { load().then(() => { if (here && !gone) { here = false; sync(); } }); return; }
    el.hidden = false; if (!place()) { here = false; el.hidden = true; return; }
    el.classList.add('on'); if (U.reduce()) return;
    const t = first ? 260 : 120; first = false; light(); if (lit) lit.strike(t + 270);
    play(dev, [AWAY, {transform: 'translateX(4%)', offset: 0.78, easing: 'ease-out'}, {transform: 'none'}], 300, {delay: t, easing: 'cubic-bezier(.2,.7,.3,1)'});
    play(beam, [DARK, {transform: 'scale(.5,.8)', opacity: 1, offset: 0.2}, {transform: 'scale(.6,.85)', opacity: 0.25, offset: 0.36}, {transform: 'none', opacity: 1, offset: 0.7}, {opacity: 0.7, offset: 0.8}, {transform: 'none', opacity: 1}], 420, {delay: t + 270});
    const a = play(glass, [SHUT, {transform: 'scale(.7,.03)', opacity: 1, offset: 0.26}, {transform: 'scale(1.015,.05)', opacity: 0.85, offset: 0.46, easing: 'cubic-bezier(.2,.9,.3,1.12)'}, {transform: 'none', opacity: 1, offset: 0.84}, {opacity: 0.7, offset: 0.9}, {transform: 'none', opacity: 1}], 560, {delay: t + 380});
    a.onfinish = () => { stop(); clearTimeout(inking); inking = setTimeout(ink, 900); };      // (nothing left holding it: it stands by itself. Its picture is made ready while nothing else is going on)
  }
  function leave() {
    if (!here || gone) return; gone = true; stop(); el.classList.remove('on'); if (lit) lit.out();
    const end = () => { if (!gone) return; stop(); if (lit) lit.stop(); here = gone = false; el.hidden = true; if (ready()) come(); };
    if (U.reduce() || !pic || el.hidden || document.hidden) return end();
    play(glass, [{transform: 'none', opacity: 1}, {transform: 'scale(1,.04)', opacity: 1, offset: 0.55}, SHUT], 150, {easing: 'ease-in'}); play(beam, [{transform: 'none', opacity: 1}, DARK], 90, {delay: 110, easing: 'ease-in'});
    play(dev, [{transform: 'none'}, AWAY], 170, {delay: 150, easing: 'cubic-bezier(.5,0,.9,.6)'}); after(330, end);
  }
  const ready = () => { const h = U.$('hub'); return !!h && !h.hidden && LFProgress.tutorialDone() && !document.getElementById('mm') && !note() && !(U.station && U.station.busy) && !U.$('shell').hidden && U.$('pgHome').classList.contains('on'); };
  function sync() {
    if (!el) return;
    if (U.$('shell').hidden || !LFProgress.tutorialDone() || U.$('hub').hidden) { if (here) { stop(); if (lit) lit.stop(); here = gone = false; el.hidden = true; el.classList.remove('on'); } return; }
    if (document.getElementById('mm') || note() || U.station && U.station.busy) return leave();
    if (ready()) come();
    words(); if (lit) lit.wake();
  }
  function init() {
    const pg = U.$('pgHome'); if (!pg) return;
    const box = (c, b) => `${c}" style="left:calc(var(--u)*${b[0]});top:calc(var(--u)*${b[1]});width:calc(var(--u)*${b[2] - b[0]});height:calc(var(--u)*${b[3] - b[1]})`, [x, y, X, Y] = GLASS;
    el = U.el(`<div id="homePlate" hidden>
      <img class="${box('hp-dev', BODY)}" alt="" aria-hidden="true">
      <div class="${box('hp-beam', BEAM)};transform-origin:calc(var(--u)*${LENS[0] - BEAM[0]}) calc(var(--u)*${LENS[1] - BEAM[1]})"><img alt="" aria-hidden="true"></div>
      <div class="${box('hp-glass', GLASS)};transform-origin:calc(var(--u)*${LENS[0] - x}) calc(var(--u)*${LENS[1] - y})"><img alt="" aria-hidden="true">
        <i class="hp-sheen" aria-hidden="true"><i></i></i>
        ${LFUI.level.bar('hp-bar')}
        <svg viewBox="${x} ${y} ${X - x} ${Y - y}" aria-hidden="true">
          <text class="hp-name" x="${NAME[0]}" y="${NAME[1]}" font-size="${NAME[2]}"></text>
          <text class="hp-lv" x="229" y="23.7" text-anchor="middle">LVL <tspan data-lv></tspan></text>
          <text class="hp-rp" x="65" y="56.6"></text><text class="hp-xp" x="248.4" y="56.6" text-anchor="end"></text>
        </svg>
        <button class="hp-tap" type="button"></button>
      </div></div>`);
    pg.appendChild(el); dev = el.querySelector('.hp-dev'); beam = el.querySelector('.hp-beam'); glass = el.querySelector('.hp-glass'); svg = el.querySelector('svg');
    const b = el.querySelector('.hp-bar'); Object.assign(b.style, {left: `calc(var(--u)*${BAR[0] - x})`, top: `calc(var(--u)*${BAR[1] - y})`, width: `calc(var(--u)*${BAR[2] - BAR[0]})`, height: `calc(var(--u)*${BAR[3] - BAR[1]})`});
    el.querySelector('.hp-tap').addEventListener('click', () => { if (gone) return; U.H.unlock(); U.H.buzz(8); U.profile.open(); });
    new ResizeObserver(() => { if (here && !el.hidden) place(); }).observe(pg);
    const eyes = new MutationObserver(sync);
    eyes.observe(pg, {attributes: true, attributeFilter: ['class']}); eyes.observe(U.$('shell'), {attributes: true, attributeFilter: ['hidden']}); eyes.observe(U.$('hub'), {attributes: true, attributeFilter: ['hidden'], childList: true});
    new MutationObserver(l => { if (l.some(m => [...m.addedNodes, ...m.removedNodes].some(n => n.id === 'mm'))) sync(); }).observe(document.body, {childList: true});
    document.addEventListener('visibilitychange', () => { if (lit) lit.wake(); });
    sync();
  }
  return {init, refresh: sync, leave, settle, get light() { return lit; }, state: () => ({here, gone, shown: !!el && !el.hidden, ready: pic, unit: k, moving: anims.length})};   // (state: for the tests)
})());
