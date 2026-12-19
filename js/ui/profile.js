// Your profile, from the icon on the Battle page: name (editable), icon, lab and rating, record, your robot (its colour, its
// celebration: what it does when you win; js/avatar.js, shown live), your versus look (Title Card: the backdrop behind your
// robot, js/present-cards.js; entrance: its move as the versus screen comes in; the robot shows both, and VS plays the
// screen), your victory cinematics (js/cine.js: the ones you wear; each win plays one of them at random; WIN plays one), the
// sound switch, your account (js/ui/account.js), and recent matches.
LFUI.add('profile', (() => {
  const U = LFUI;
  const CELE_IC = {
    flex: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 20c1.5-4.5 4.5-7 9-7h3.5c1.5 0 2.5-1 2.5-2.5V8"/><path d="M15.5 8V6.5a2.5 2.5 0 0 1 5 0V8z"/><path d="M8.5 13.6c1.2-1.6 2.8-2.4 4.8-2.4"/></svg>',
    wiggle: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 8.5c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/><path d="M3 15.5c2-3 4-3 6 0s4 3 6 0 4-3 6 0"/></svg>',
    dance: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 18V5.5l11-2V16"/><circle cx="6" cy="18" r="3"/><circle cx="17" cy="16" r="3"/></svg>',
    gangnam: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 3.5v8a5.5 5.5 0 0 0 11 0v-8"/><path d="M4.5 3.5h4M15.5 3.5h4"/><path d="M9.5 8.5v.01M14.5 8.5v.01M10.5 14v.01M13.5 14v.01"/></svg>',
    yuh: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="10" cy="5" r="2.6"/><path d="M10 9.5 9.2 14.5 8 21"/><path d="M9.2 14.5 15.5 12l3 5"/><path d="M10 10 5.5 13 4 10.5M10 10l4-.2 1.5-3"/></svg>',   // a knee up, the fists hauled down
    fistpump: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 21v-5.5L6.5 13V7.5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2V13L16 15.5V21"/><path d="M10.2 5.5v4M13.8 5.5v4M6.5 9.5h11"/><path d="M12 2.2v.6M4 4l.6.6M20 4l-.6.6"/></svg>',
    leap: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 14V3.5"/><path d="M7 8.5 12 3.5l5 5"/><path d="M5 20c2.3-1.6 4.6-1.6 7-1.6s4.7 0 7 1.6"/></svg>',
    cheerup: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8.5" r="3"/><path d="M4 4l4.5 8.5h7L20 4"/><path d="M9 12.5V21M15 12.5V21"/></svg>',
    wave: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 12.5V6.7a1.5 1.5 0 0 1 3 0V11V5.2a1.5 1.5 0 0 1 3 0V11V6.7a1.5 1.5 0 0 1 3 0V14.5a6 6 0 0 1-11 3.3L4.2 14.6a1.5 1.5 0 0 1 2.5-1.7L8 14.5z"/><path d="M19.5 3.5a5 5 0 0 1 1.5 3.5"/></svg>',
    crossed: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5.6" r="3.2"/><path d="M7.5 12.2C5 12.8 4 14.5 4 16.5c0 2 1.5 3 3.5 2.5l8.5-3"/><path d="M16.5 12.2c2.5.6 3.5 2.3 3.5 4.3 0 2-1.5 3-3.5 2.5l-3-1"/></svg>',
    floss: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6.5c3 5 13 5 16 11"/><path d="M4 17.5c3-6 13-6 16-11"/><circle cx="3.6" cy="5.6" r="1.4"/><circle cx="20.4" cy="5.6" r="1.4"/></svg>',
    goggles: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="2.5" y="8" width="8.2" height="8" rx="3.6"/><rect x="13.3" y="8" width="8.2" height="8" rx="3.6"/><path d="M10.7 11.2c.8-.7 1.8-.7 2.6 0"/></svg>',
    sixseven: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4v16M3.5 16.5 7 20l3.5-3.5"/><path d="M17 20V4M13.5 7.5 17 4l3.5 3.5"/></svg>',
    shuffle: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 7h4.5l9 10H21"/><path d="M3 17h4.5l2.7-3M13.5 10.3 16.5 7H21"/><path d="M18.5 4.5 21 7l-2.5 2.5M18.5 14.5 21 17l-2.5 2.5"/></svg>',
    moonwalk: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.5 14.5A8.2 8.2 0 1 1 10 4.2a6.6 6.6 0 0 0 9.5 10.3z"/><path d="M17.5 3.5v4M15.5 5.5h4"/></svg>',
    robot: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="5" y="8" width="14" height="11" rx="2.5"/><path d="M12 8V4.5M2.5 12v3.5M21.5 12v3.5M9.5 15.5h5"/><circle cx="12" cy="3.6" r="1"/><path d="M9 11.8v.01M15 11.8v.01"/></svg>',
    aura: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="3"/><path d="M12 5.5a6.5 6.5 0 0 1 6.5 6.5M12 18.5A6.5 6.5 0 0 1 5.5 12"/><path d="M12 2a10 10 0 0 0-10 10M12 22a10 10 0 0 0 10-10"/></svg>',
    tubeman: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.5 21c-2-5 4-6.5 2-11.5-.6-1.7-.4-3.3.8-4.8"/><path d="M14 21c-1-4.5 4-6 2-11.5-.7-1.9-1.8-3.2-3.7-4.8"/><path d="M11 10.5C8 11 5.5 9 4 5.5M16.3 10c2.2-.5 3.7-2 4.2-4.5"/></svg>',
    kicks: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4v9.5A3.5 3.5 0 0 0 7.5 17H20.5c0-2.5-1.5-4-4-4.5L12 11.5V4z"/><path d="M4 20.5h16.5M12 8h-3"/></svg>',
    dab: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="14.5" cy="8" r="3.2"/><path d="M3 6l7.5 7.5L20 12.5l-5-3.2"/><path d="M10.5 13.5 12 21"/></svg>',
    shh: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9.8 20.5v-15a2.2 2.2 0 0 1 4.4 0v15"/><path d="M5 11.5c1.2-1.4 2.7-2.1 4.8-2.4M19 11.5c-1.2-1.4-2.7-2.1-4.8-2.4"/><path d="M6.5 20.5h11"/></svg>',
    nap: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12.5h6.5L4 20.5h6.5"/><path d="M13.5 3.5H20l-6.5 8H20"/></svg>',
    cold: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5v19M3.8 7.2l16.4 9.6M20.2 7.2 3.8 16.8"/><path d="M9.5 4.5 12 7l2.5-2.5M9.5 19.5 12 17l2.5 2.5"/></svg>',
    airspin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4.5 9c0-2.2 3.4-4 7.5-4s7.5 1.8 7.5 4-3.4 4-7.5 4"/><path d="M14.8 10.2 11.8 13l3 2.8"/><path d="M6 20c2-1.2 4-1.2 6-1.2s4 0 6 1.2"/></svg>',
    backflip: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19.5 13a7.5 7.5 0 1 1-2-6.1"/><path d="M18.5 2.8v4.4h-4.4"/><circle cx="12" cy="13" r="2"/></svg>',
    bow: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="6.5" cy="11.5" r="3"/><path d="M9.5 10c4-2.5 7-1.5 7.5 3l.5 8"/><path d="M14 14.5c-2 1-3.5 2.5-4.5 4.5"/></svg>'
  };
  // the entrances' icons (LFPresent.ENTRANCES): a pointing hand, a shield, a beckoning double chevron, a flexed arm, and so on; one that is a celebration too has its icon
  const ENT_IC = {
    point: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="9" width="9.5" height="10" rx="3"/><path d="M12.5 10.5h7.2a1.6 1.6 0 0 0 0-3.2H9.5"/><path d="M6.5 13h3.5M6.5 16h3.5"/></svg>',
    guard: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3 4.5 6v5.5c0 4.6 3.2 8 7.5 9.5 4.3-1.5 7.5-4.9 7.5-9.5V6z"/></svg>',
    beckon: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12.5 5.5 6 12l6.5 6.5"/><path d="M19 5.5 12.5 12l6.5 6.5"/></svg>',
    flex: CELE_IC.flex, dab: CELE_IC.dab, shh: CELE_IC.shh,
    salute: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12.5" cy="8" r="4"/><path d="M4 13.5 9 6.8M4 13.5l4.5 4"/><path d="M8.5 21c0-4 1.5-6 4-6s4.5 2 4.5 6"/></svg>',
    tpose: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5" r="2.5"/><path d="M2.5 10h19M12 10v6M9.5 21.5 12 16l2.5 5.5"/></svg>',
    hero: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.5v8M8.5 7 12 10.5 15.5 7"/><path d="M3 20.5h18M6 16l-2-2.5M18 16l2-2.5M12 16.5V14"/></svg>',
    warmup: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c1 3.5 5.5 5.5 5.5 11a5.5 5.5 0 0 1-11 0c0-2.2 1-3.6 2-4.7.3 1.5 1 2.2 1.8 2.5C10 8.5 10.5 5.5 12 3z"/></svg>',
    powerup: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M13.5 2.5 5 13.5h6l-1 8 9-11.5h-6.5z"/></svg>'
  };
  // a colour's swatch: yours to pick, or locked with the lab that unlocks it
  function swatch(s, cur) {
    const own = LFProgress.hasSkin(s.id), L = s.lab ? LFLabs.byN(s.lab) : null;   // (pass: won on the Bad Pass)
    return `<button type="button" role="radio" data-skin="${s.id}" aria-checked="${s.id === cur}" aria-label="${U.esc(s.name)}${own ? '' : s.pass ? ', won on the Bad Pass' : L ? ', unlocks at Clearance ' + s.lab : ', comes out of cases'}"
      class="f-${s.finish || 'plastic'}${own ? '' : ' lk'}" style="--sk:${s.col}">${own ? '' : `${U.ic('lock')}${s.pass ? `<span class="lkn ps">${U.ic('pass')}</span>` : !L ? '' : `<span class="lkn" style="${U.labVars(L)}">${s.lab}</span>`}`}</button>`;
  }
  // your versus look: the card and entrance you wear ('' in the save: the default, LF_CONFIG.present.defaults.you)
  const look = () => { const L = LFProgress.pro.look || {}, d = ((LF_CONFIG.present || {}).defaults || {}).you || {};
    return {card: window.LFCards && LFCards.has(L.card) ? L.card : d.card || 'concrete', entrance: window.LFPresent && LFPresent.ENTRANCES[L.entrance] ? L.entrance : d.entrance || 'guard'}; };
  const hasVs = () => !!(window.LFCards && window.LFPresent);
  // what comes out of cases (js/core/looks.js) and hasn't yet: locked
  const lk = (k, id) => LFLooks.has(k, id) ? '' : ' class="lk"', pad = (k, id) => LFLooks.has(k, id) ? '' : U.ic('lock');
  const held = (k, id) => { if (LFLooks.has(k, id)) return false; U.H.sfx('deny'); U.H.toast(`${LFLooks.item({kind: k, id}).name} comes out of cases`); return true; };
  // your robot: its colour, its celebration, and your versus look (only where the robot can be drawn: without it the
  // choices would show nowhere)
  function robotHtml() {
    const A = window.LFAvatar; if (!A || !A.ok) return '';
    if (U.station && U.station.works) return '<button type="button" class="pf-st" data-act="station"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 9.5h7a1.6 1.6 0 0 1 1.600 1.600V20a1.600 1.600 0 0 1-1.600 1.600H8A1.600 1.600 0 0 1 6.400 20v-8.900A1.600 1.600 0 0 1 8 9.500z"/><path d="M8.600 9.400 9.600 6.500h3.800l1 2.900M10.200 6.300V3.700h2.600v2.600"/></svg>Customize</button>';   // (all of it is done on Home, by the arms: js/ui/station.js)
    const p = LFProgress.pro, L = look();
    const vs = hasVs() ? `
      <h3>Title Card</h3><div class="pf-tc" role="radiogroup" aria-label="Title Card">${LFCards.list().map(c => `<button type="button" role="radio" data-card="${c.id}"${lk('card', c.id)} aria-checked="${c.id === L.card}" aria-label="${U.esc(c.name)}" style="--tc:${c.pal.base};--tcd:${c.pal.deep}"><canvas aria-hidden="true"></canvas><span>${U.esc(c.short || c.name)}</span>${pad('card', c.id)}</button>`).join('')}</div>
      <h3>Entrance</h3><div class="pf-cl pf-en" role="radiogroup" aria-label="Entrance">${Object.entries(LFPresent.ENTRANCES).map(([id, e]) => `<button type="button" role="radio" data-entrance="${id}"${lk('entrance', id)} aria-checked="${id === L.entrance}">${ENT_IC[id] || ''}<span>${U.esc(e.name)}</span>${pad('entrance', id)}</button>`).join('')}</div>` : '';
    return `<div class="pf-cele"><div class="pf-stage"><canvas class="pf-av" aria-hidden="true"></canvas>${hasVs() ? '<button type="button" class="pf-try" data-act="try" aria-label="Play your versus screen">VS</button>' : ''}${hasWins() ? '<button type="button" class="pf-try pf-win" data-act="win" aria-label="Play a victory">WIN</button>' : ''}</div>
      <h3>Colour</h3><div class="pf-sk" role="radiogroup" aria-label="Colour">${(LF_CONFIG.skins || []).filter(s => !s.dev || LFProgress.hasSkin(s.id)).map(s => swatch(s, p.skin)).join('')}</div>
      <h3>Celebration</h3><div class="pf-cl pf-ce" role="radiogroup" aria-label="Celebration">${A.CELEBRATIONS.map(c => `<button type="button" role="radio" data-cele="${c.id}"${lk('dance', c.id)} aria-checked="${c.id === p.cele}">${CELE_IC[c.id] || ''}<span>${U.esc(c.name)}</span>${pad('dance', c.id)}</button>`).join('')}</div>${vs}${wins()}</div>`;
  }
  // your victory cinematics (js/cine.js): tap one to wear it or take it off (one always stays on); a locked one says how it unlocks
  const hasWins = () => !!(window.LFCine && LFCine.can() && LFCine.list().length);
  function wins() {
    if (!hasWins()) return '';
    const on = LFCine.worn();
    return `<h3>Victory</h3><div class="pf-cl pf-vi" role="group" aria-label="Victory">${LFCine.list().map(d => {
      const lk = LFCine.lock(d.id);
      return `<button type="button" role="checkbox" data-vic="${d.id}" aria-checked="${on.includes(d.id)}" class="r-${d.rarity}${lk ? ' lk' : ''}" aria-label="${U.esc(d.name)}${lk ? ', locked' : ''}">${d.icon || ''}<span>${U.esc(d.short || d.name)}</span>${lk ? U.ic('lock') : ''}</button>`;
    }).join('')}</div>`;
  }
  function winPick(box) {
    const el = box.querySelector('.pf-vi'); if (!el) return;
    let last = null;
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-vic]'); if (!b) return;
      const id = b.dataset.vic, lk = LFCine.lock(id);
      if (lk) { U.H.sfx('deny'); const u = LFCine.get(id).unlock || {}; U.H.toast(lk === 'level' ? `Unlocks at level ${u.level}` : lk === 'shop' ? 'In the shop soon' : `${LFCine.get(id).name} comes out of cases`); return; }
      const on = LFCine.worn(), want = on.includes(id) ? on.filter(x => x !== id) : on.concat(id);
      if (!want.length) { U.H.sfx('deny'); return; }   // (one always stays on)
      LFCine.wear(want); U.H.sfx('tick'); U.H.buzz(6); last = want.includes(id) ? id : last;
      const now = LFCine.worn(); for (const x of el.querySelectorAll('[data-vic]')) x.setAttribute('aria-checked', String(now.includes(x.dataset.vic)));
    });
    // WIN: one of them played over the profile, as a win of yours would (the one last put on, or one you wear)
    const w = box.querySelector('[data-act="win"]');
    if (w) w.addEventListener('click', () => {
      U.H.sfx('tick'); U.H.unlock();
      const on = LFCine.worn(), id = last && on.includes(last) ? last : on[Math.floor(Math.random() * on.length)];
      const p = LFProgress.pro;
      LFCine.play({id, preview: true, over: true, who: {name: U.H.name || 'Researcher', skin: p.skin, card: look().card}});
    });
  }
  // the Title Cards' tiles and the backdrop behind your robot, painted once (and again when the cards' artwork has loaded,
  // a moment after the sheet is up: decoding it while the sheet slides in would stall it)
  function paintCards(box, card) {
    const dpr = Math.min(2, devicePixelRatio || 1);
    for (const b of box.querySelectorAll('.pf-tc [data-card]')) {
      const cv = b.querySelector('canvas'), w = b.clientWidth || 100, h = b.clientHeight || 64;
      const src = LFCards.paint(LFCards.get(b.dataset.card), w * dpr, h * dpr, {focus: [0.5, 0.55], tile: true});
      cv.width = src.width; cv.height = src.height; cv.getContext('2d').drawImage(src, 0, 0);
    }
    backdrop(box, card);
  }
  function backdrop(box, id) {
    const av = box.querySelector('.pf-av'); if (!av || !hasVs()) return;
    const dpr = Math.min(2, devicePixelRatio || 1), w = av.clientWidth || 340, h = av.clientHeight || 190;
    const c = LFCards.paint(LFCards.get(id), w * dpr, h * dpr, {focus: [0.5, 0.6]});
    av.style.backgroundImage = `url(${c.toDataURL('image/jpeg', 0.86)})`;
    av.dataset.card = id;
  }
  function robotPick(box) {
    const A = window.LFAvatar, st = A.stage(box.querySelector('.pf-av'));
    if (!st) { box.remove(); return; }
    let mv = LFProgress.pro.cele, says = null, from = 0, sk = LFProgress.pro.skin, skAt = -9;
    // the light round it: gold, or with a Title Card behind it, that card's own (as on the versus screen)
    const gold = [1, 0.8, 0.38], vs = hasVs();
    let rim = vs ? LFCards.get(look().card).pal.rim : gold;
    const run = A.play(st, t => (says && says(t - from), {views: [{cam: A.orbit([0, 3, 23], 60, -0.28, 0.13, 28), floor: [{at: [0, 0], r: 23, col: [...rim, 0.28], ring: 0.45}],
      figs: [{pose: A.pose(mv, t - from), suit: A.suit(sk), rim: rim.map(v => v * (vs ? 0.6 : 0.45)), flash: !U.reduce() ? Math.max(0, 1 - (t - skAt) / 0.22) * 0.45 : 0}]}]}), {still: 1.4});   // a blink as it changes (not with reduced motion: that frame stays)
    st.ready.then(r => { if (!r) box.querySelector('.pf-av').remove(); });
    if (vs) {
      const ids = LFCards.list().map(c => c.id);
      paintCards(box, look().card);
      if (!LFCards.loaded(ids)) setTimeout(() => { if (box.isConnected) LFCards.ready(ids).then(() => { if (box.isConnected) paintCards(box, look().card); }); }, 450);
      // a card: it goes on behind the robot (and the robot's light takes its colour)
      box.querySelector('.pf-tc').addEventListener('click', e => {
        const b = e.target.closest('[data-card]'); if (!b || held('card', b.dataset.card)) return;
        LFProgress.setLook('card', b.dataset.card); U.H.sfx('tick'); U.H.buzz(6);
        for (const x of box.querySelectorAll('[data-card]')) x.setAttribute('aria-checked', String(x === b));
        rim = LFCards.get(b.dataset.card).pal.rim; backdrop(box, b.dataset.card); skAt = run.t; run.redraw();
      });
      // an entrance: the robot acts it out
      box.querySelector('.pf-en').addEventListener('click', e => {
        const b = e.target.closest('[data-entrance]'); if (!b || held('entrance', b.dataset.entrance)) return;
        LFProgress.setLook('entrance', b.dataset.entrance); U.H.sfx('tick'); U.H.buzz(6);
        for (const x of box.querySelectorAll('[data-entrance]')) x.setAttribute('aria-checked', String(x === b));
        mv = LFPresent.ENTRANCES[b.dataset.entrance].move; from = run.t; says = null; run.redraw();
      });
      // VS: your versus screen, as it will look, over the profile (against a made-up opponent; nothing starts)
      box.querySelector('[data-act="try"]').addEventListener('click', () => { U.H.sfx('tick'); LFUI.match.preview({over: true}); });
    }
    winPick(box);
    box.querySelector('.pf-ce').addEventListener('click', e => {
      const b = e.target.closest('[data-cele]'); if (!b || held('dance', b.dataset.cele)) return;
      LFProgress.setCele(b.dataset.cele); U.H.sfx('tick'); U.H.buzz(6);
      for (const x of box.querySelectorAll('[data-cele]')) x.setAttribute('aria-checked', String(x === b));
      mv = b.dataset.cele; from = run.t; says = hasVs() && !U.reduce() ? LFPresent.hear(mv) : null; run.redraw();   // the robot shows it, from the start, and says what it says
    });
    // a colour: yours goes straight on (and on the home robot); a locked one is tried on here, and says where it unlocks
    box.querySelector('.pf-sk').addEventListener('click', e => {
      const b = e.target.closest('[data-skin]'); if (!b) return;
      const id = b.dataset.skin, s = LF_CONFIG.skins.find(x => x.id === id);
      for (const x of box.querySelectorAll('[data-skin]')) x.classList.toggle('pv', x === b && !LFProgress.hasSkin(id));
      if (LFProgress.setSkin(id)) {
        U.H.sfx('tick'); U.H.buzz(6);
        for (const x of box.querySelectorAll('[data-skin]')) x.setAttribute('aria-checked', String(x === b));
        if (typeof HOMEBOT !== 'undefined') HOMEBOT.draw();
        const h = document.querySelector('.pfsh .pf-hero img'); if (h) h.src = `media/social/bot-${U.bust(id)}.webp?v=2`;
      } else { U.H.sfx('deny'); U.H.toast(s.pass ? `${s.name} is on the Bad Pass` : s.lab ? `${s.name} unlocks at Clearance ${s.lab}` : `${s.name} comes out of cases`); }
      sk = id; skAt = run.t; run.redraw();
    });
  }
  function open() {
    const H = U.H, p = LFProgress.pro, S = p.stats, lab = LFLabs.byN(LFLabs.of(p.rp).n), pct = S.matches ? Math.round(S.wins / S.matches * 100) : 0;
    const own = H.CRAFT.filter(k => H.ob.own[k]).length;
    const hist = p.history.slice(0, 10).map(h => `<div class="h ${h.res}"><span class="r">${h.res === 'win' ? 'Win' : h.res === 'loss' ? 'Loss' : 'Draw'}</span><span class="o">${U.esc(h.opp)}<small>${U.clearance(h.oppRp)} · ${U.timeAgo(h.t)}${h.ab ? ' · left early' : ''}</small></span><span class="d">${h.d > 0 ? '+' : h.d < 0 ? '−' : '±'}${Math.abs(h.d)}</span></div>`).join('');
    const s = U.sheet(`<div class="pf-hero"><img src="media/social/bot-${U.bust()}.webp?v=2" alt="" draggable="false"><button type="button" class="pf-ic" data-act="icon" aria-label="Change your icon">${U.picon(p.icon, 'lg')}</button>
        <div class="pf-name"><input id="pfName" aria-label="Researcher name" maxlength="16" autocomplete="nickname" spellcheck="false" enterkeyhint="done" value="${U.esc(H.name)}" placeholder="Researcher"><svg aria-hidden="true"><use href="#i-edit"/></svg></div></div>
      <div class="icons" hidden>${LF_CONFIG.icons.map(i => `<button type="button" data-icon="${i.id}" aria-label="Icon ${i.id}" aria-pressed="${i.id === p.icon}">${U.picon(i.id)}</button>`).join('')}</div>
      <div class="pf-lab" style="${U.labVars(lab)}"><span><small>Clearance ${lab.n}</small><b>${U.esc(lab.name)}</b></span><span class="rp" aria-label="${U.fmt(p.rp)} Chemical X">${U.chemx(p.rp)}<small>Best ${U.fmt(p.best)}</small></span></div>
      ${LFUI.level.card()}
      <div class="stats">
        <div><b>${S.matches}</b><span>Battles</span></div><div><b>${S.wins}</b><span>Wins</span></div><div><b>${S.losses}</b><span>Losses</span></div><div><b>${pct}%</b><span>Win rate</span></div>
        <div><b>${S.draws}</b><span>Draws</span></div><div><b>${S.streak}</b><span>Win streak</span></div><div><b>${S.bestStreak}</b><span>Best streak</span></div><div><b>${own}/${H.CRAFT.length}</b><span>Cards</span></div>
      </div>
      ${robotHtml()}
      <button type="button" class="pf-snd" data-act="snd" aria-pressed="${!H.muted}"><span>Sound</span><i aria-hidden="true"></i></button>
      ${LFUI.account ? LFUI.account.row() : ''}
      <h3 class="pf-h">Recent battles</h3>
      <div class="hist">${hist || '<div class="none">No battles yet</div>'}</div>`, {cls: 'pfsh', onClose: commit});
    const cb = s.el.querySelector('.pf-cele'); if (cb) robotPick(cb);
    const sb = s.el.querySelector('[data-act="station"]'); if (sb) sb.addEventListener('click', () => { s.close(); if (H.scr !== 'home') H.goHome(); U.station.refresh(); setTimeout(() => { if (!U.station.open()) H.sfx('deny'); }, 320); });
    const inp = s.el.querySelector('#pfName');
    function commit() {
      const v = inp.value.replace(/\s+/g, ' ').trim().slice(0, 16);
      if (v !== H.name) { H.setName(v); U.refresh(); }
    }
    inp.addEventListener('change', commit);
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { commit(); inp.blur(); } });
    s.el.querySelector('[data-act="snd"]').addEventListener('click', e => {
      const b = e.currentTarget, on = H.muted;   // it was off: turning it on
      H.setMuted(!on); b.setAttribute('aria-pressed', String(on));
      if (on) H.sfx('tick');
    });
    if (LFUI.account) LFUI.account.wire(s.el);
    const grid = s.el.querySelector('.icons');
    s.el.querySelector('[data-act="icon"]').addEventListener('click', () => { grid.hidden = !grid.hidden; H.sfx('tick'); });
    grid.addEventListener('click', e => {
      const b = e.target.closest('[data-icon]'); if (!b) return;
      LFProgress.setIcon(b.dataset.icon); H.sfx('tick'); H.buzz(6);
      for (const x of grid.children) x.setAttribute('aria-pressed', String(x === b));
      s.el.querySelector('[data-act="icon"]').innerHTML = U.picon(b.dataset.icon, 'lg');
      U.refresh();
    });
    return s;
  }
  return {open, look, ICONS: {CELE: CELE_IC, ENT: ENT_IC}};
})());
