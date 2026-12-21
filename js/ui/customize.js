// Customize Lab: your own laboratory in 3D, to make it yours. It opens from the Sandbox (its Edit Lab button) over everything: the lab you
// fight in, built by the battle's own room builder and renderer (tools/arena3d/showroom.mjs, through LFArena3D.lab), with your
// robot and theirs on their platforms and the DJ at the far end. One finger turns round it, two move and zoom, and the eye shows
// it through the battle's own camera. The drawer at the bottom holds only what a match shows, in six tabs that each change one thing: the floor
// and its lines, the walls, the lights on them (their colour), the top (the DJ booth and speakers), the mood (day or night), and the setting
// (where the arena is). A tap puts an item on;
// every change can be undone. DONE puts the changes on the lab you fight in and goes straight back to the Sandbox, its board as you
// left it, to try them; the X goes back without them. What you own and how it is kept:
// js/core/cosmetics.js, js/core/mylab.js. Few words: pictures, a name, an action.
LFUI.add('customize', (() => {
  const U = LFUI;
  const K = () => window.LFArenaKit, CO = () => window.LFCosmetics, M = () => window.LFMyLab;
  const P = (d, extra = '') => `<path d="${d}"${extra}/>`;
  const SVG = {
    floors: P('M3 18l4-11h10l4 11z') + P('M9 7l-1.6 11M15 7l1.6 11M5 12.5h14'),
    walls: P('M3 9h18M3 14h18M5 6v13M12 6v13M19 6v13'),
    lights: P('M8.5 14.5a6 6 0 1 1 7 0c-.8.7-1 1.4-1 2.5h-5c0-1.1-.2-1.8-1-2.5z') + P('M10 20.5h4'),
    top: '<rect x="3" y="11" width="18" height="9" rx="1.5"/><ellipse cx="8" cy="8" rx="3.6" ry="1.6"/><ellipse cx="16" cy="8" rx="3.6" ry="1.6"/>' + P('M6 15.5h12'),
    mood: '<circle cx="12" cy="12" r="4"/>' + P('M12 2.5v2.6M12 18.9v2.6M2.5 12h2.6M18.9 12h2.6M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M18.7 5.3l-1.8 1.8M7.1 16.9l-1.8 1.8'),
    setting: P('M2 20l6.5-10 4 6 3-4.5L22 20z') + '<circle cx="17" cy="6" r="2.2"/>',
    x: P('M6 6l12 12M18 6L6 18'), undo: P('M9 14L4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11'), redo: P('M15 14l5-5-5-5M20 9H9.5a5.5 5.5 0 0 0 0 11H13'),
    eye: P('M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12z') + '<circle cx="12" cy="12" r="3"/>',
    back: P('M15 5l-7 7 7 7'), aim: '<circle cx="12" cy="12" r="7"/>' + P('M12 2v4M12 18v4M2 12h4M18 12h4'),
    check: P('M5 12.5l4.5 4.5L19 7'), lock: '<rect x="5" y="11" width="14" height="10" rx="2.5"/>' + P('M8 11V8a4 4 0 0 1 8 0v3')
  };
  const ic = (n, cls = '') => `<svg class="mi ${cls}" viewBox="0 0 24 24" aria-hidden="true">${SVG[n] || ''}</svg>`;
  const mixc = (a, b, k) => { const p = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), A = p(a), B = p(b); return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * k).toString(16).padStart(2, '0')).join(''); };
  // how the camera frames each tab as you open it (a share of the board's length; d: how far, ph: how far down, th: how far round)
  const FRAME = {
    floors: H => ({tx: 200, tz: H * 0.52, th: 0.32, ph: 0.8}),
    walls: H => ({tx: 200, tz: H * 0.3, th: -0.55, ph: 0.98, d: 1150}),
    lights: H => ({tx: 250, tz: H * 0.28, th: 0.5, ph: 0.98, d: 1150}),
    top: () => at('djdesk', 0, 520),   // (the DJ: where he stands)
    mood: H => ({tx: 200, tz: H * 0.4, th: 0.2, ph: 0.98, d: 1700}),
    setting: H => ({tx: 200, tz: H * 0.42, th: 0.55, ph: 1.1, d: 2100})
  };
  const ON = {dj: FRAME.top, speakers: () => at('speaker', -0.1, 480)};   // what the top tab's two rows are, as you put one on
  function at(m, th, d) {             // close on one of the things at the top, as a battle places it
    const T = U.H.lab.things(S.spec).filter(t => t.m === m); if (!T.length) return {tx: 200, tz: -50, th, ph: 1.05, d: 900};
    const mean = k => T.reduce((a, t) => a + t[k], 0) / T.length;
    return {tx: mean('x'), tz: mean('y') - 14, th, ph: 1.05, d};
  }
  const S = {open: false, busy: false, closing: false, cat: 'floors', view: 'orbit', building: null, again: false, spec: null, tipT: 0, thumbQ: [], thumbBusy: false, err: null};
  const THUMBS = new Map();
  let el = null, lab = null, E = null;
  const $ = s => el.querySelector(s);
  const H = () => U.H.lab.H;
  const sfx = n => { try { U.H.sfx(n); } catch (e) {} };
  const buzz = n => { try { U.H.buzz(n); } catch (e) {} };

  // ---------------------------------------------------------------- the screen
  function build() {
    el = U.el(`<div id="myLab" class="ml" role="dialog" aria-modal="true" aria-label="Customize Lab" hidden>
      <div class="ml-view"></div>
      <div class="ml-top">
        <button class="ml-b" type="button" data-a="close" aria-label="Close">${ic('x')}</button>
        <b class="ml-title">My Lab</b>
        <button class="donekey ml-done" type="button" data-a="done"><span>DONE</span></button>
      </div>
      <div class="ml-side ml-left">
        <button class="ml-b" type="button" data-a="undo" aria-label="Undo">${ic('undo')}</button>
        <button class="ml-b" type="button" data-a="redo" aria-label="Redo">${ic('redo')}</button>
      </div>
      <div class="ml-side">
        <button class="ml-b" type="button" data-a="view" aria-label="Battle view">${ic('eye')}</button>
        <button class="ml-b" type="button" data-a="recenter" aria-label="Recenter">${ic('aim')}</button>
      </div>
      <div class="ml-tip" role="status" aria-live="polite"></div>
      <div class="ml-dr">
        <div class="ml-tabs" role="tablist"></div>
        <div class="ml-head"><b class="ml-cn"></b></div>
        <div class="ml-items"></div>
      </div>
      <div class="ml-bv" hidden><span class="ml-bvt">BATTLE VIEW</span><button class="ml-b" type="button" data-a="view" aria-label="Back">${ic('back')}</button></div>
      <div class="ml-veil"><span class="ml-spin" aria-hidden="true"></span></div>
    </div>`);
    document.body.appendChild(el);
    el.addEventListener('click', onClick);
    $('.ml-tabs').innerHTML = CO().CATS.map(c => `<button class="ml-tab" type="button" role="tab" data-cat="${c.id}" aria-label="${U.esc(c.name)}">${ic(c.id)}<i>${U.esc(c.short)}</i></button>`).join('');
  }
  function onClick(e) {
    const b = e.target.closest('[data-a],[data-cat],[data-id]'); if (!b || !S.open || S.closing) return;
    U.H.unlock();
    if (b.dataset.cat) { setCat(b.dataset.cat, true); return; }
    if (b.dataset.id) { tapItem(b.dataset.id); return; }
    const a = b.dataset.a;
    if (a === 'close') close();
    else if (a === 'done') done();
    else if (a === 'undo') { if (E.undo()) { sfx('tick'); buzz(6); } }
    else if (a === 'redo') { if (E.redo()) { sfx('tick'); buzz(6); } }
    else if (a === 'view') toggleView();
    else if (a === 'recenter') { lab.home(650); buzz(6); }
  }

  // ---------------------------------------------------------------- open and close
  async function open() {
    if (S.open || S.busy) return;
    if (!el) build();
    S.busy = true; S.err = null;
    el.hidden = false; el.className = 'ml loading'; void el.offsetWidth; el.classList.add('in');
    buzz(10);
    U.H.lab.enter();                   // (the Sandbox's board waits)
    let ok = false;
    try { ok = await U.H.lab.ready(); } catch (e) { S.err = String(e && e.message || e); }
    if (!ok || !window.LFArena3D || !LFArena3D.lab) {
      S.busy = false; el.hidden = true; el.className = 'ml'; U.H.lab.leave();
      U.H.toast('Your lab needs 3D to open here'); return;
    }
    lab = LFArena3D.lab;
    U.H.lab.hold(true);
    E = M().session(K().home());
    E.on(changed);
    S.view = 'orbit';
    S.spec = K().resolve(E.cfg); sky();
    try {
      await lab.open($('.ml-view'), {W: U.H.lab.W, H: H(), spec: S.spec, dpr: U.H.lab.dpr,
        things: () => U.H.lab.things(S.spec),
        lamp: () => { const L = S.spec.lighting.key.pos; return [L[0], L[1] * H(), L[2]]; },
        from: {tx: 200, tz: H() * 0.5, th: -0.9, ph: 0.16, d: 3300},   // high over the lab, then down into it
        on: {view: v => { S.view = v; }}});
    } catch (e) {
      S.err = String(e && e.message || e); console.warn('[lab] could not open:', S.err);
      try { lab.close(); } catch (er) {} U.H.lab.hold(false); U.H.lab.done();
      S.busy = false; el.hidden = true; el.className = 'ml'; U.H.lab.leave(); U.H.toast('Your lab could not open'); return;
    }
    S.open = true; S.busy = false;
    U.$('shell').hidden = true;        // (the bottom bar, under this screen)
    insets(); lab.home(1250);
    el.classList.remove('loading'); el.classList.add('on');
    setCat(S.cat, false); refresh();
  }
  async function close(force) {
    if (!S.open || S.closing) return;
    if (!force && E.dirty()) {
      const ok = await U.confirm({title: 'Leave without saving?', yes: 'Leave', no: 'Stay', tone: 'orange'});
      if (!ok || !S.open) return;
    }
    S.closing = true; tip('');
    el.classList.remove('on'); el.classList.add('out', 'loading');
    if (!force) sfx('tick');
    await wait(220);
    try { await (S.building || Promise.resolve()); } catch (e) {}
    lab.close(); U.H.lab.hold(false);
    try { await U.H.lab.done(); } catch (e) {}   // the Sandbox's room built first, so the veil lifts on the lab as it is now
    U.H.lab.leave();
    el.classList.add('gone'); await wait(240);
    S.open = false; S.closing = false; el.hidden = true; el.className = 'ml';
  }
  const wait = ms => new Promise(r => setTimeout(r, U.reduce() ? 0 : ms));
  function insets() {                // the camera keeps what it looks at in the middle of what the bars leave
    const top = $('.ml-top'), dr = $('.ml-dr');   // (their size as laid out: they may still be sliding in)
    const t = top.offsetTop + top.offsetHeight, h = dr.offsetHeight;
    el.style.setProperty('--drh', h + 'px');
    lab.inset(t, S.view === 'battle' ? 90 : h);
  }

  // ---------------------------------------------------------------- the draft changed: the room rebuilt, the screen brought up to date
  function changed() { rebuild(); refresh(); }
  function rebuild() {
    S.again = true;
    if (S.building) return S.building;
    const p = S.building = (async () => {
      while (S.again && S.open) { S.again = false; const spec = K().resolve(E.cfg); S.spec = spec; sky(); await lab.set(spec); }
    })().catch(e => { S.err = String(e && e.message || e); console.warn('[lab] rebuild:', S.err); }).then(() => { if (S.building === p) S.building = null; });
    return p;
  }
  function sky() {                    // past the room: the lighting mood's own colour (as a battle has it), darker at the top
    const v = S.spec && S.spec.lighting && S.spec.lighting.void || '#0b1020';
    $('.ml-view').style.background = `linear-gradient(color-mix(in srgb,${v} 55%,#000) 0,${v} 45%)`;
  }
  function refresh() {
    if (!el || !E) return;
    $('[data-a="undo"]').disabled = !E.canUndo(); $('[data-a="redo"]').disabled = !E.canRedo();
    $('.ml-done').classList.toggle('dirty', E.dirty());
    cards();
  }

  // ---------------------------------------------------------------- the drawer: tabs and their items
  function setCat(cat, user) {
    if (!CO().CATS.some(c => c.id === cat)) return;
    S.cat = cat;
    for (const t of el.querySelectorAll('.ml-tab')) { const on = t.dataset.cat === cat; t.classList.toggle('on', on); t.setAttribute('aria-selected', on); }
    $('.ml-cn').textContent = CO().CATS.find(x => x.id === cat).name;
    items();
    if (user) {
      buzz(5);                         // (its sound: BTNSND in index.html)
      const f = FRAME[cat]; if (f && S.view === 'orbit') lab.fly(Object.assign(lab.firstView(), f(H())), 700);
    }
  }
  function items() {
    const list = CO().inCat(S.cat), groups = [];
    for (const it of list) { const g = groups.find(x => x.part === it.part); if (g) g.items.push(it); else groups.push({part: it.part, name: it.group, items: [it]}); }
    $('.ml-items').innerHTML = groups.map(g => `<div class="ml-g">${g.name && groups.length > 1 ? `<span class="ml-gl">${U.esc(g.name)}</span>` : ''}<div class="ml-gi">${g.items.map(card).join('')}</div></div>`).join('')
      || '<p class="ml-none">Nothing here yet</p>';
    $('.ml-items').scrollLeft = 0;
    for (const it of list) if (!THUMBS.has(it.id)) want(it);
  }
  function card(it) {
    const own = CO().owned(it.id), on = E.equipped(it.id), R = CO().RARITY[it.rarity] || CO().RARITY.common, th = THUMBS.get(it.id);
    return `<button class="ml-card r-${it.rarity}${on ? ' on' : ''}${own ? '' : ' locked'}" type="button" data-id="${it.id}" style="--rc:${R.col}" aria-pressed="${on}" aria-label="${U.esc(it.name)}${own ? '' : ', locked'}">
      <span class="ml-th">${th ? `<img src="${th}" alt="">` : '<i class="ml-ph"></i>'}</span><span class="ml-nm">${U.esc(it.name)}</span>
      ${on ? `<i class="ml-on">${ic('check')}</i>` : ''}${own ? '' : `<i class="ml-lk">${ic('lock')}</i>`}${CO().isNew(it.id) ? '<i class="ml-new">NEW</i>' : ''}</button>`;
  }
  function cards() {                  // which cards are on
    for (const b of el.querySelectorAll('.ml-card')) {
      const on = E.equipped(b.dataset.id);
      b.classList.toggle('on', on); b.setAttribute('aria-pressed', on);
      const ok = b.querySelector('.ml-on'); if (on && !ok) b.insertAdjacentHTML('beforeend', `<i class="ml-on">${ic('check')}</i>`); else if (!on && ok) ok.remove();
    }
  }
  // pictures: a floor from its own picture, a setting from its ground, walls and sky, the rest drawn here
  function want(it) { if (!S.thumbQ.some(x => x.id === it.id)) S.thumbQ.push(it); pump(); }
  async function pump() {
    if (S.thumbBusy) return; S.thumbBusy = true;
    try {
      while (S.thumbQ.length && S.open) {
        const it = S.thumbQ.shift(); if (THUMBS.has(it.id)) continue;
        let v = null;
        try { v = ['floor', 'markings', 'railing'].includes(it.part) ? lab.thumb(it.part, it.ref, 160) : it.part === 'setting' ? await settingPic(it) : null; if (!v) v = swatch(it); } catch (e) { v = swatch(it); }
        if (v) { THUMBS.set(it.id, v); for (const b of el.querySelectorAll(`.ml-card[data-id="${CSS.escape(it.id)}"] .ml-th`)) b.innerHTML = `<img src="${v}" alt="">`; }
        await new Promise(r => setTimeout(r, 0));
      }
    } finally { S.thumbBusy = false; }
  }
  const img = src => new Promise(res => { if (!src) return res(null); const i = new Image(); i.onload = () => res(i); i.onerror = () => res(null); i.src = src; });
  async function settingPic(it, px = 160) {   // the setting's ground with a light arena on it, its wall (or sky) behind, by day
    const C = K().CATALOG, st = C.settings[it.ref]; if (st.thumb) return st.thumb;   // (one that brings a picture of itself)
    const sky = st.sky[0], Wl = C.walls[st.walls], lit = Wl.glow ? Wl.trim : null;
    const [deck, wall] = await Promise.all([img(lab.thumb('deck', st.deck, px)), img(Wl && Wl.col ? lab.thumb('walls', st.walls, px) : null)]);
    const c = document.createElement('canvas'); c.width = c.height = px; const g = c.getContext('2d'), k = px / 128; g.scale(k, k);
    const q = g.createLinearGradient(0, 0, 0, 64); q.addColorStop(0, mixc(sky, '#000000', 0.3)); q.addColorStop(1, sky); g.fillStyle = q; g.fillRect(0, 0, 128, 64);
    const wallTop = Wl && Wl.h < 60 ? 44 : 6;
    if (wall) g.drawImage(wall, 0, 0, px, px * (58 - wallTop) / 128, 0, wallTop, 128, 58 - wallTop);
    if (deck) g.drawImage(deck, 0, 0, px, px * 0.55, 0, 58, 128, 70);
    g.fillStyle = '#0005'; g.fillRect(0, 58, 128, 3);
    g.fillStyle = '#e8ebf0'; g.beginPath(); g.moveTo(26, 128); g.lineTo(102, 128); g.lineTo(86, 74); g.lineTo(42, 74); g.closePath(); g.fill();   // the arena
    g.strokeStyle = '#7a8592'; g.lineWidth = 2.5; g.stroke();
    const glow = (x, y, r, col, a) => { const gr = g.createRadialGradient(x, y, 0, x, y, r); gr.addColorStop(0, col); gr.addColorStop(1, col + '00'); g.globalAlpha = a; g.fillStyle = gr; g.fillRect(x - r, y - r, r * 2, r * 2); g.globalAlpha = 1; };
    glow(96, 20, 52, '#fff6ea', 0.4);
    if (lit) { glow(30, 92, 30, lit, 0.45); glow(104, 100, 26, lit, 0.4); }
    if (C.decks[st.deck].glow) glow(64, 116, 70, C.decks[st.deck].glow.col, 0.35);
    return c.toDataURL('image/png');
  }
  function swatch(it, px = 128) {
    const c = document.createElement('canvas'); c.width = c.height = px; const g = c.getContext('2d'), CAT = K().CATALOG, k = px / 128;
    g.scale(k, k);
    const bg = (a, b) => { const q = g.createLinearGradient(0, 0, 0, 128); q.addColorStop(0, a); q.addColorStop(1, b); g.fillStyle = q; g.fillRect(0, 0, 128, 128); };
    const glow = (x, y, r, col, a = 1) => { const q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, col); q.addColorStop(1, col + '00'); g.globalAlpha = a; g.fillStyle = q; g.fillRect(x - r, y - r, r * 2, r * 2); g.globalAlpha = 1; };
    if (it.part === 'markings') {
      const m = CAT.markings[it.ref]; bg('#dfe3e8', '#c9ced6');
      if (m.ends === 'hazard') { g.save(); g.beginPath(); g.rect(0, 8, 128, 22); g.rect(0, 98, 128, 22); g.clip(); g.fillStyle = '#1d232b'; g.fillRect(0, 0, 128, 128); g.fillStyle = m.endCol; for (let x = -40; x < 170; x += 18) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + 9, 0); g.lineTo(x - 119, 128); g.lineTo(x - 128, 128); g.fill(); } g.restore(); }
      else { g.fillStyle = m.endCol; g.fillRect(0, 18, 128, 4); g.fillRect(0, 106, 128, 4); }
      g.fillStyle = m.centerCol === '#ffffff' ? '#8a96a3' : m.centerCol; g.strokeStyle = g.fillStyle; g.lineWidth = 4;
      if (m.center === 'light') { const n = 7, w = 128 / n; for (let i = 0; i < n; i++) { const col = m.cols[m.light[i]]; glow(w * (i + 0.5), 64, 17, col, 0.55); g.fillStyle = mixc(col, '#ffffff', 0.35); g.fillRect(i * w + 1, 61.5, w - 2, 5); } }
      else if (m.center === 'dashed') { g.setLineDash([12, 9]); g.beginPath(); g.moveTo(0, 64); g.lineTo(128, 64); g.stroke(); g.setLineDash([]); } else { g.fillRect(0, 62, 128, 4); }
      if (/neon|toxic/.test(it.ref)) glow(64, 64, 60, m.endCol, 0.25);
    } else if (it.part === 'railing') {
      const r = CAT.railings[it.ref]; bg('#5d7c8c', '#2b4450');
      if (r.style === 'glass') { g.fillStyle = r.glass; g.globalAlpha = 0.42; g.fillRect(10, 34, 108, 62); g.globalAlpha = 1; g.fillStyle = '#ffffff66'; for (const x of [20, 74]) { g.beginPath(); g.moveTo(x + 14, 38); g.lineTo(x + 24, 38); g.lineTo(x + 6, 94); g.lineTo(x - 4, 94); g.fill(); } g.fillStyle = mixc(r.post, '#ffffff', 0.2); g.fillRect(6, 30, 116, 5); }
      else for (const y of [32, 53, 74]) { g.fillStyle = r.post; g.fillRect(4, y, 120, 8); g.fillStyle = '#ffffff3a'; g.fillRect(4, y, 120, 2); }
      for (const x of [6, 59, 112]) { g.fillStyle = r.post; g.fillRect(x, 24, 10, 76); g.fillStyle = '#ffffff30'; g.fillRect(x, 24, 2.5, 76); }
      g.fillStyle = '#1f242b'; g.fillRect(0, 96, 128, 14); g.fillStyle = '#ffffff22'; g.fillRect(0, 96, 128, 2);
    } else if (it.part === 'lighting') {
      const night = CAT.lighting[it.ref].dark;   // the sun, or the moon and a few stars
      if (night) {
        bg('#0c1030', '#3a2f72'); g.fillStyle = '#ffffff';
        for (const [x, y, r] of [[22, 26, 1.8], [44, 60, 1.3], [26, 88, 1.6], [104, 22, 1.4], [108, 92, 1.8], [78, 104, 1.2]]) { g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); }
        glow(68, 60, 54, '#b9c4ff', 0.45); g.fillStyle = '#f3f0ff'; g.beginPath(); g.arc(68, 60, 28, 0.35, 5.0); g.bezierCurveTo(60, 42, 66, 70, 94.3, 69.6); g.fill();
      } else {
        bg('#4fb4ff', '#c9ecff'); glow(64, 60, 62, '#fff3b0', 0.95); g.fillStyle = '#ffd23e'; g.beginPath(); g.arc(64, 60, 24, 0, 7); g.fill();
        g.strokeStyle = '#ffd23e'; g.lineWidth = 6; g.lineCap = 'round'; for (let i = 0; i < 8; i++) { const a = i * Math.PI / 4; g.beginPath(); g.moveTo(64 + Math.cos(a) * 34, 60 + Math.sin(a) * 34); g.lineTo(64 + Math.cos(a) * 43, 60 + Math.sin(a) * 43); g.stroke(); }
      }
    } else if (it.part === 'lights') {   // the tubes at the foot of a wall, shining in the floor in front of it
      const n = CAT.lights[it.ref].tubes, at = [n[0], n[1 % n.length]];
      bg('#141922', '#2b2d3c'); g.fillStyle = '#0c0f15'; g.fillRect(0, 34, 128, 20);
      at.forEach((col, i) => {
        const x = 6 + i * 61, w = 55;
        g.save(); g.globalCompositeOperation = 'lighter';   // (soft edges from strips laid over each other: Safari's canvas has no blur)
        for (let j = 0; j < 9; j++) {
          const e = j * 2.6, q = g.createLinearGradient(0, 50, 0, 124 - e); q.addColorStop(0, col); q.addColorStop(1, col + '00');
          g.globalAlpha = 0.11; g.fillStyle = q; g.fillRect(x + e, 50, w - 2 * e, 74 - e);
          g.globalAlpha = 0.16; g.fillStyle = col; g.fillRect(x - 4 + j / 2, 34 + j, w + 8 - j, 20 - 2 * j);
        }
        g.restore(); g.fillStyle = mixc(col, '#ffffff', 0.55); g.fillRect(x, 41, w, 6);
      });
    } else if (it.part === 'dj' || it.part === 'speakers') {   // the booth or a speaker in its finish
      const f = CAT.booths[it.ref]; bg('#1b2f3a', '#09161d'); glow(64, 40, 60, '#ff4fd8', 0.22);
      const metal = (x, y, w, h, col) => { const q = g.createLinearGradient(x, y, x + w, y + h); q.addColorStop(0, mixc(col, '#ffffff', f.metal * 0.45)); q.addColorStop(0.5, col); q.addColorStop(1, mixc(col, '#000000', 0.35)); g.fillStyle = q; g.fillRect(x, y, w, h); };
      if (it.part === 'dj') {
        metal(14, 58, 100, 50, f.body); metal(10, 50, 108, 10, f.plate);
        for (const x of [38, 90]) { g.fillStyle = f.trim; g.beginPath(); g.ellipse(x, 46, 20, 7, 0, 0, 7); g.fill(); g.fillStyle = '#0c0c10'; g.beginPath(); g.ellipse(x, 44, 17, 5.5, 0, 0, 7); g.fill(); g.fillStyle = '#ff4fd8'; g.beginPath(); g.ellipse(x, 44, 5, 1.8, 0, 0, 7); g.fill(); }
        g.fillStyle = '#ff4fd8'; g.fillRect(20, 66, 88, 3); glow(64, 67, 40, '#ff4fd8', 0.5);
        g.fillStyle = '#40f0ff'; g.fillRect(20, 100, 88, 2.5);
        for (let i = 0; i < 7; i++) { g.fillStyle = `hsl(${190 + i * 22} 100% 60%)`; const h = 6 + (i * 37 % 13); g.fillRect(28 + i * 11, 94 - h, 6, h); }
      } else {
        metal(36, 18, 56, 96, f.body); g.fillStyle = '#0006'; g.fillRect(36, 108, 56, 6);
        const ring = (x, y, r) => { g.fillStyle = f.trim; g.beginPath(); g.arc(x, y, r + 3, 0, 7); g.fill(); g.fillStyle = '#121318'; g.beginPath(); g.arc(x, y, r, 0, 7); g.fill(); g.fillStyle = '#2a2c33'; g.beginPath(); g.arc(x, y, r * 0.35, 0, 7); g.fill(); };
        ring(64, 80, 19); ring(64, 38, 8);
        g.strokeStyle = '#40f0ff'; g.lineWidth = 2; g.beginPath(); g.arc(64, 80, 25, 0, 7); g.stroke(); glow(64, 80, 34, '#40f0ff', 0.35);
      }
    } else { bg('#1c3441', '#0b1a22'); }
    return c.toDataURL('image/png');
  }

  // ---------------------------------------------------------------- tapping an item: it goes on
  function tapItem(id) {
    const it = CO().item(id); if (!it) return;
    if (CO().isNew(id)) CO().seen(id);
    if (!CO().owned(id)) { deny(window.LFRacks && LFRacks.goods(it.part).includes(it.ref) ? 'In the Shop' : 'Locked'); info(it); return; }
    const was = E.equipped(id), r = E.equip(id);
    if (!r.ok) { deny(r.why); return; }
    if (ON[it.part] && S.view === 'orbit') lab.fly(ON[it.part](H()), 600);   // (so you see what changes)
    if (!was) { sfx('tick'); buzz(it.part === 'setting' ? 14 : 8); pop(id); }
    info(it);
  }
  function pop(id) { const b = el.querySelector(`.ml-card[data-id="${CSS.escape(id)}"]`); if (b) { b.classList.remove('ml-pop'); void b.offsetWidth; b.classList.add('ml-pop'); } }
  const suitName = id => ((LF_CONFIG.skins || []).find(s => s.id === id) || {name: id}).name;
  function info(it) {
    const R = CO().RARITY[it.rarity] || CO().RARITY.common, src = CO().source(it.id);
    tip(`<b>${U.esc(it.name)}</b><i class="ml-rar" style="--rc:${R.col}">${R.name}</i>${it.desc ? `<span>${U.esc(it.desc)}</span>` : ''}${src === 'dev' ? '<em>Test unlock</em>' : !src && it.unlock.skin ? `<em>${U.esc(suitName(it.unlock.skin))} suit</em>` : ''}`, 2400);   // (locked: the suit it comes with)
  }
  function tip(html, ms = 0) {
    const t = $('.ml-tip'); clearTimeout(S.tipT);
    if (!html) { t.classList.remove('on'); return; }
    t.innerHTML = html; t.classList.remove('on'); void t.offsetWidth; t.classList.add('on');
    if (ms) S.tipT = setTimeout(() => t.classList.remove('on'), ms);
  }
  function deny(why) { sfx('deny'); buzz(30); tip(`<span class="ml-no">${U.esc(why || 'Can’t do that')}</span>`, 1800); }

  // ---------------------------------------------------------------- the battle's own view
  function toggleView() {
    if (S.view === 'orbit') {
      tip('');
      S.view = 'battle'; lab.view('battle', U.H.lab.cam); el.classList.add('battle');
      $('.ml-bv').hidden = false; sfx('tick'); buzz(10);
    } else {
      S.view = 'orbit'; lab.view('orbit'); el.classList.remove('battle'); $('.ml-bv').hidden = true; sfx('tick');
    }
    insets();
  }

  // ---------------------------------------------------------------- done: kept, and back to the Sandbox to try it
  function done() {
    if (!S.open || S.closing) return;
    if (E.dirty()) {                   // (nothing changed: nothing kept, so a lab you never touched isn't taken for one of your own)
      E.saved(M().commit(E.out()));
      U.H.lab.battle();                // the lab you fight in from now on
      sfx('claim'); buzz(24);
    } else { sfx('tick'); buzz(8); }
    return close(true);
  }

  addEventListener('resize', () => { if (S.open) requestAnimationFrame(insets); });
  return {
    open, close, done,
    get isOpen() { return S.open; }, get busy() { return S.busy; },
    // for the tests: the draft, what the screen is doing, and its pieces
    get E() { return E; }, get lab() { return lab; }, tapItem, setCat, toggleView,
    state: () => ({open: S.open, cat: S.cat, view: S.view, dirty: E ? E.dirty() : false, building: !!S.building, err: S.err, thumbs: THUMBS.size, cfg: E && E.cfg})
  };
})());
