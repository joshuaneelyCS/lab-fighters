// Shared pieces for the progression screens: credit and rank chips, counting numbers, credits that spin and fly to your balance,
// sparkle bursts, bottom sheets and a confirm dialog. Each screen module adds itself to LFUI.
window.LFUI = (() => {
  const U = {H: null};
  const $ = id => document.getElementById(id);
  U.$ = $;
  U.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  U.el = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };
  U.ic = (n, cls = '') => `<svg class="ico ${cls}" aria-hidden="true"><use href="#${/^[gi]-/.test(n) ? n : 'i-' + n}"/></svg>`;
  U.fmt = n => Math.round(n).toLocaleString('en-US');
  U.short = (n, max = 6) => {          // a balance in at most max characters: 35,595 as it is, then 128.4K, 1.28M (rounded down, never up)
    n = Math.max(0, Math.round(n)); const f = U.fmt(n); if (f.length <= max) return f;
    for (const [d, s] of [[1e3, 'K'], [1e6, 'M'], [1e9, 'B']]) {
      if (n >= d * 1000 && s !== 'B') continue;
      for (let k = 2; k >= 0; k--) { const t = +(Math.floor(n / d * 10 ** k) / 10 ** k).toFixed(k) + s; if (t.length <= max) return t; }
    }
    return f;
  };
  U.reduce = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  U.icon = id => LF_CONFIG.icons.find(i => i.id === id) || LF_CONFIG.icons[0];
  U.picon = (id, cls = '') => { const i = U.icon(id); return `<span class="picon ${cls}" style="--c:${i.c}" aria-hidden="true">${U.esc(i.id)}</span>`; };
  U.coinChip = (cls = '') => `<span class="cchip coin ${cls}" data-coin aria-label="Credits">${U.ic('coin')}<b>${U.fmt(LFProgress.coins())}</b></span>`;
  U.crGlint = '<i class="crg" aria-hidden="true"><i></i></i>';   // the light that sweeps over the credit in the resource bar (css/progression.css .crg)
  U.bucksChip = (cls = '') => `<span class="cchip bucks ${cls}" data-bucks aria-label="${LF_CONFIG.premium}">${U.ic('bucks')}<b>${U.fmt(LFProgress.bucks())}</b></span>`;
  // your lab clearance, by name, from an amount of Chemical X (yours, or an opponent's); and that amount as it is always shown: by its barrel
  U.clearance = rp => 'Clearance ' + LFLabs.of(rp).n;
  // a robot's picture from the chest up (media/social), in a player's colour: yours, if none is given
  U.bust = id => { const s = id || LFProgress.pro.skin; return LF_CONFIG.skins.some(x => x.id === s) ? s : 'classic'; };
  U.chemx = n => `<span class="chemx">${U.ic('chemx')}<b>${U.fmt(n)}</b></span>`;
  // what a clearance opens is a secret (mystery in LF_CONFIG.labs: Construct X) until you are there, and for as long as there is no card for it: a ? in its place
  U.secret = lab => !!lab.mystery && (LFProgress.pro.labMax < lab.n || !lab.cards.length);
  U.secretCard = `<span class="card-ic secret" style="--rc:${LFBalance.RARITIES.Secret.col}"><svg viewBox="0 0 100 112" aria-hidden="true"><path d="M50 4 95 30v52L50 108 5 82V30z"/><path d="M50 12 88 34v44L50 100 12 78V34z"/><text x="50" y="80" text-anchor="middle">?</text></svg></span>`;
  U.labVars = lab => `--lt:${lab.tint};--lg:${lab.glow}`;
  U.BUCKS = ['#ffffff', '#e6eeff', '#ffc2ea', '#d9ccff'];    // a Platinum Credit's sparkles: white, ice, and the pink and violet its facets catch
  U.CREDIT = ['#ffffff', '#ffe9de', '#ffbfa3', '#f2957a'];   // a credit's sparkles: its rose gold, and the light on it
  // puts text in an element by changing the text node it already has. textContent throws that node away for a new one, and the
  // web view then paints everything on the page's layers again: 60 ms a frame while a number counted up on the results
  U.setText = (el, txt) => { const n = el.firstChild; txt = String(txt); if (n && n.nodeType === 3 && !n.nextSibling) { if (n.data !== txt) n.data = txt; } else el.textContent = txt; };
  let held = 0, heldB = 0;               // while coins (or bucks) are flying, chips keep showing the old balance until they land
  U.hold = (n, b = 0) => { held = n; heldB = b; };
  U.chips = () => {                     // every coin and bucks chip on screen shows the current balance, and Chemical X is your clearance's colour (--liq)
    const p = LFProgress.pro, liq = LFLabs.of(p.rp).liquid, root = document.documentElement.style;
    if (root.getPropertyValue('--liq') !== liq) root.setProperty('--liq', liq);
    const put = (b, v) => U.setText(b, b.dataset.short ? U.short(v, +b.dataset.short) : U.fmt(v));   // data-short: a tube with little room
    for (const b of document.querySelectorAll('[data-coin] b')) put(b, p.coins - held);
    for (const b of document.querySelectorAll('[data-bucks] b')) put(b, p.bucks - heldB);
  };
  U.bump = el => { if (!el) return; el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump'); };
  U.timeAgo = t => {
    const s = Math.max(0, (Date.now() - t) / 1000);
    return s < 60 ? 'just now' : s < 3600 ? Math.floor(s / 60) + ' min ago' : s < 86400 ? Math.floor(s / 3600) + ' h ago' : Math.floor(s / 86400) + ' d ago';
  };

  // a number that counts from a to b over ms; .finish() jumps to the end
  U.count = (el, a, b, ms, o = {}) => {
    const t0 = performance.now(), fmt = o.fmt || (v => (o.sign && v > 0 ? '+' : '') + U.fmt(v));
    let raf = 0, done = false, lastI = a;
    const end = () => { if (done) return; done = true; cancelAnimationFrame(raf); U.setText(el, fmt(b)); if (o.done) o.done(); };
    const step = now => {
      const k = Math.min(1, (now - t0) / Math.max(1, ms)), e = 1 - Math.pow(1 - k, 3), v = Math.round(a + (b - a) * e);
      U.setText(el, fmt(v));
      if (o.tick && v !== lastI) { lastI = v; o.tick(v); }
      if (k < 1) raf = requestAnimationFrame(step); else end();
    };
    if (U.reduce() || ms <= 0) end(); else raf = requestAnimationFrame(step);
    return {finish: end};
  };

  // credits spinning from a point to a chip; each landing ticks the chip up by its share, with a little flash of sparkles.
  // o.bucks: Platinum Credits, tumbling to their own chip. Credits fall in a heap first, with all their weight, and fly to the chip from there
  // (js/ui/credits.js); what follows here is for Platinum Credits, and for a phone that can't draw that
  U.flyCoins = (from, chip, total, o = {}) => {
    if (!o.bucks && chip && U.credits && U.credits.can()) return U.credits.drop(total, {chip, base: o.base, done: o.done});
    const n = Math.max(1, Math.min(o.n || 10, total)), share = total / n, b = chip && chip.querySelector('b');
    if (!chip || U.reduce()) { if (o.done) o.done(); return {finish() {}}; }
    const to = chip.getBoundingClientRect(), tx = to.left + 18, ty = to.top + to.height / 2, anims = [];
    let landed = 0, shown = 0, done = false;
    const live = new Map(), t0 = performance.now();   // the credits in the air, each with when it sets off, for their sparkle trails
    const base = o.base != null ? o.base : +(b.textContent.replace(/[^0-9]/g, '')) || 0;
    const colors = o.bucks ? U.BUCKS : U.CREDIT;
    const finish = () => { if (done) return; done = true; for (const a of anims) try { a.finish(); } catch (err) {} if (o.done) o.done(); };
    for (let i = 0; i < n; i++) {
      const c = U.el(`<span class="coinfly crspin${o.bucks ? ' pt' : ''}" style="--crd:${(-Math.random() * 0.6).toFixed(2)}s" aria-hidden="true"></span>`);
      document.body.appendChild(c); live.set(c, t0 + i * 40);
      const sx = from.x + (Math.random() - 0.5) * 60, sy = from.y + (Math.random() - 0.5) * 30, mx = (sx + tx) / 2 + (Math.random() - 0.5) * 120, my = Math.min(sy, ty) - 60 - Math.random() * 80;
      const a = c.animate([
        {transform: `translate(${sx}px,${sy}px) scale(.4)`, opacity: 0},
        {transform: `translate(${sx}px,${sy - 20}px) scale(1.1)`, opacity: 1, offset: 0.18},
        {transform: `translate(${mx}px,${my}px) scale(1)`, offset: 0.55},
        {transform: `translate(${tx}px,${ty}px) scale(.7)`, opacity: 1}
      ], {duration: 650 + i * 55, delay: i * 40, easing: 'cubic-bezier(.4,0,.6,1)', fill: 'backwards'});
      anims.push(a);
      a.onfinish = () => {
        c.remove(); live.delete(c); landed++;
        shown = Math.min(total, Math.round(share * landed));
        if (b) U.setText(b, U.fmt(base + shown));
        U.bump(chip);
        U.burst(tx, ty, {n: 6, v0: 50, v1: 190, g: 160, life: 0.2, s0: 4, s1: 10, colors});
        if (!o.bucks && U.credits) U.credits.clink(); else if (U.H) U.H.sfx('coin', landed);
        if (landed === n) { done = true; if (o.done) o.done(); }
      };
    }
    const trail = now => {
      for (const [c, at] of live) if (now > at + 60 && Math.random() < 0.45) { const r = c.getBoundingClientRect(); U.burst(r.left + r.width / 2, r.top + r.height / 2, {n: 1, v0: 5, v1: 45, g: 70, life: 0.15, s0: 3, s1: 8, colors}); }
      if (live.size) requestAnimationFrame(trail);
    };
    requestAnimationFrame(trail);
    return {finish};
  };

  // sparkles: one canvas on top of everything while a burst is alive
  const FX = {cv: null, ps: [], raf: 0, last: 0}, fxDpr = () => Math.min(devicePixelRatio || 1, 2);
  function fxFrame(now) {
    const dt = Math.min(0.05, (now - FX.last) / 1000); FX.last = now;
    const x = FX.cv.getContext('2d'), d = fxDpr();
    x.setTransform(d, 0, 0, d, 0, 0); x.clearRect(0, 0, innerWidth, innerHeight);
    x.globalCompositeOperation = 'lighter';
    for (const p of FX.ps) {
      p.t += dt; p.vy += p.g * dt; p.vx *= 1 - 1.2 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.r += p.spin * dt;
      const u = p.t / p.life, a = Math.max(0, Math.sin(Math.PI * Math.min(1, u)));
      x.globalAlpha = a; x.fillStyle = p.c;
      x.save(); x.translate(p.x, p.y); x.rotate(p.r);
      if (p.shape === 'star') { const s = p.s; x.beginPath(); for (let i = 0; i < 8; i++) { const rr = i % 2 ? s * 0.28 : s; x.lineTo(Math.cos(i * Math.PI / 4) * rr, Math.sin(i * Math.PI / 4) * rr); } x.fill(); }
      else { x.fillRect(-p.s / 2, -p.s / 4, p.s, p.s / 2); }
      x.restore();
    }
    FX.ps = FX.ps.filter(p => p.t < p.life);
    if (FX.ps.length) FX.raf = requestAnimationFrame(fxFrame); else { FX.cv.remove(); FX.cv.width = FX.cv.height = 1; FX.cv = null; }
  }
  U.burst = (x, y, o = {}) => {
    if (U.reduce()) return;
    if (!FX.cv) {
      FX.cv = document.createElement('canvas'); FX.cv.className = 'fxcv';
      const d = fxDpr(); FX.cv.width = innerWidth * d; FX.cv.height = innerHeight * d;
      document.body.appendChild(FX.cv); FX.last = performance.now(); FX.raf = requestAnimationFrame(fxFrame);
    }
    const cols = o.colors || ['#fff4c2', '#ffd56a', '#8ff3ff', '#ffffff'];
    for (let i = 0; i < (o.n || 30); i++) {
      const a = (o.dir != null ? o.dir : -Math.PI / 2) + (Math.random() * 2 - 1) * (o.spread != null ? o.spread : Math.PI), v = (o.v0 || 120) + Math.random() * ((o.v1 || 460) - (o.v0 || 120));
      FX.ps.push({x: x + (Math.random() - 0.5) * (o.rx || 0), y: y + (Math.random() - 0.5) * (o.ry || 0), vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: o.g != null ? o.g : 500,
        t: 0, life: 0.6 + Math.random() * (o.life || 0.9), s: (o.s0 || 5) + Math.random() * ((o.s1 || 13) - (o.s0 || 5)), r: Math.random() * 6, spin: (Math.random() - 0.5) * 10,
        c: cols[Math.floor(Math.random() * cols.length)], shape: o.confetti ? (Math.random() < 0.6 ? 'rect' : 'star') : 'star'});
    }
  };
  U.confetti = () => {
    const W = innerWidth;
    U.burst(W * 0.2, innerHeight * 0.25, {n: 40, dir: -Math.PI / 3, spread: 0.9, v0: 300, v1: 700, g: 700, confetti: true, colors: ['#ffd56a', '#ff8a45', '#8ff3ff', '#ffffff', '#7dfca6']});
    U.burst(W * 0.8, innerHeight * 0.25, {n: 40, dir: -Math.PI * 2 / 3, spread: 0.9, v0: 300, v1: 700, g: 700, confetti: true, colors: ['#ffd56a', '#ff8a45', '#8ff3ff', '#ffffff', '#d6b8ff']});
  };

  // a bottom sheet over everything; returns {el, close}
  U.sheet = (html, o = {}) => {
    const s = U.el(`<div class="sh${o.mid ? ' mid' : ''}${o.cls ? ' ' + o.cls : ''}" role="dialog" aria-modal="true"><div class="card">${o.x === false ? '' : `<button class="x" type="button" aria-label="Close">${U.ic('x')}</button>`}${html}</div></div>`);
    document.body.appendChild(s);
    let closed = false;
    const close = v => {
      if (closed) return; closed = true;
      s.classList.add('out'); setTimeout(() => s.remove(), 200);
      if (o.onClose) o.onClose(v);
    };
    s.addEventListener('click', e => { if (e.target === s && o.dismiss !== false) close(); });
    const x = s.querySelector('.x'); if (x) x.addEventListener('click', () => close());
    const k = e => { if (e.key === 'Escape' && document.body.contains(s)) { close(); removeEventListener('keydown', k); } };
    addEventListener('keydown', k);
    setTimeout(() => { const f = s.querySelector('[autofocus]') || s.querySelector('.pbtn'); if (f) try { f.focus({preventScroll: true}); } catch (err) {} }, 30);
    return {el: s, close};
  };
  U.confirm = o => new Promise(res => {
    const s = U.sheet(`<h2>${U.esc(o.title)}</h2>${o.text ? `<p>${U.esc(o.text)}</p>` : ''}<div class="acts two"><button class="pbtn glass" type="button" data-v="0">${U.esc(o.no || 'Cancel')}</button><button class="pbtn ${o.tone || 'orange'}" type="button" data-v="1">${U.esc(o.yes || 'OK')}</button></div>`, {mid: true, x: false, onClose: v => res(!!v)});
    for (const b of s.el.querySelectorAll('[data-v]')) b.addEventListener('click', () => s.close(b.dataset.v === '1'));
  });

  // what a reward looks like: credits, a specimen case (each tier its own case: the briefcase, the
  // toolbox, the crate), a kit of atoms or a lab
  U.caseImg = tier => {
    return `<img src="${U.H ? U.H.caseIcon(tier) : ''}" alt="" style="filter:drop-shadow(0 3px 6px #0007)">`;
  };
  U.rwIcon = (reward, got) => {
    if (reward.case) return `<span class="rwic">${U.caseImg(reward.case)}</span>`;
    if (reward.coins && !reward.lab) return `<span class="rwic cr">${U.ic('coin')}</span>`;
    if (reward.bundle) {
      const ms = got && got.mats ? Object.keys(got.mats).slice(0, 4) : ['Na', 'Cl', 'Si', 'O'];
      return `<span class="rwic atoms">${ms.map(m => U.H.atile(m)).join('')}</span>`;
    }
    if (reward.lab) return `<span class="rwic" style="color:${LFLabs.byN(reward.lab).tint}">${U.ic('lab')}</span>`;
    return `<span class="rwic cr">${U.ic('coin')}</span>`;
  };
  // how many, the only number a reward needs beside its picture ('' for a case). Credits: what they come to at your level
  U.rwQty = r => r.coins ? U.fmt(LFProgress.pays(r.coins)) : r.bucks ? U.fmt(r.bucks) : r.bundle ? '×' + (LF_CONFIG.bundles[r.bundle] || LF_CONFIG.bundles.elements) : '';
  U.matsLine = mats => Object.entries(mats || {}).filter(([, q]) => q > 0).map(([m, q]) => `${q} ${U.H.MATS[m] || m}`).join(', ');
  U.cash = s => U.esc(s).replace(/(&[#\w]+;)|[^\d.,\s]+/g, (m, e) => e || (/^[A-Za-z]*[$€]$/.test(m) ? m : `<u class="pc">${m}</u>`));   // a price as the App Store gives it: a sign the game's letters don't have (they have $ and €) is in plain letters
  // a glossy key's face (css/steel.css): its colour, what it says; and a price: in credits, in Platinum Credits
  U.key = (tone, html, cls = '') => `<span class="key ${tone} ${cls}">${html}</span>`;
  U.price = (kind, n) => `${U.ic(kind === 'bucks' ? 'bucks' : 'coin', kind === 'bucks' ? 'bk' : 'cr')}<b>${U.fmt(n)}</b>`;
  U.cdi = (k, st) => `<span class="cdi">${U.H.hexCard(k, st)}</span>`;   // a construct's card as the Lab shows it, in its rarity's frame ('own': as one you have, whatever it is to you)
  // The small i on every pop-up that sells a case (the App Store asks for the odds of anything drawn at random to be shown before it is
  // paid for): it puts what a case can hold for you, and how likely, where the picture is, and the picture back. From LFRewards.caseOdds,
  // the numbers the cases themselves are drawn from: the cards rarity by rarity (none you have no construct of yet), and the credits at your
  // level. One kind of case: a tile for each thing; several kinds: a row for each thing, a column for each case.
  // s: the sheet; host: what the odds take the place of; n: {tier: how many cases}
  U.odds = (s, host, n) => {
    const K = LF_CONFIG.cases, L = Object.keys(K).filter(t => n[t]); if (!L.length) return;
    const lk = U.looks ? U.looks.odds(n) : null;   // (a colour, a dance, a song...: js/core/looks.js. Not once you have them all)
    const O = Object.fromEntries(L.map(t => [t, LFRewards.caseOdds(t, LFProgress.inv(), LFProgress.pro.xp).concat(lk ? {id: 'look', p: lk[t], n: [1, 1]} : [])])), R = LFBalance.RARITIES, pc = p => `${+(p * 100).toFixed(1)}%`, many = L.length > 1 || n[L[0]] > 1;
    const IN = [...new Set(L.flatMap(t => O[t].map(o => o.id)))], say = id => R[id] ? `${R[id].name} cards` : {elements: 'atoms', coins: 'credits', bucks: LF_CONFIG.premium, look: 'something new to wear or do'}[id];
    const pic = id => R[id] ? `<em style="color:${R[id].col}">${R[id].name}</em>` : id === 'elements' ? U.H.atile('Na') : id === 'coins' ? U.ic('coin', 'cr') : id === 'look' ? '<img src="media/station/tab-colour.webp?v=1" alt="">' : U.ic('bucks', 'bk');
    const brief = n => L.length > 1 && n >= 1000 ? +(n / 1000).toFixed(1) + 'K' : U.fmt(n);
    const cell = (t, id, head = '') => { const o = O[t].find(x => x.id === id) || {p: 0, n: [0, 0]}, [a, b] = o.n.map(U.fmt), q = [...new Set(o.n.map(brief))].join('–'); return `<span role="cell" data-case="${t}" data-in="${id}" aria-label="${pc(o.p)} chance of ${a === b ? a : `${a} to ${b}`} ${say(id)}">${head}<b>${pc(o.p)}</b><small>${q}</small></span>`; };
    const el = U.el(`<div class="od${L.length > 1 ? ' cols' : IN.length > 6 ? ' four' : ''}" role="table" aria-label="Case odds" style="--oc:${L.length > 1 ? L.length : IN.length === 4 ? 2 : IN.length > 6 ? 4 : 3}"><p>${many ? 'Odds per case' : 'Case odds'}</p>
      ${L.length > 1 ? `<div class="od-r od-h" role="row"><span></span>${L.map(t => `<span role="columnheader" aria-label="${U.esc(K[t].name)}">${U.caseImg(t)}</span>`).join('')}</div>${IN.map(id => `<div class="od-r" role="row"><span class="od-i" role="rowheader" aria-label="${say(id)}">${pic(id)}</span>${L.map(t => cell(t, id)).join('')}</div>`).join('')}`
        : `<div class="od-r" role="row">${IN.map(id => cell(L[0], id, `<span class="od-i" aria-hidden="true">${pic(id)}</span>`)).join('')}</div>`}</div>`);
    const key = U.el('<button class="oi" type="button" aria-label="Case odds" aria-expanded="false"><b>i</b></button>'), flip = on => { host.style.minHeight = on ? Math.max(host.offsetHeight, el.scrollHeight) + 'px' : ''; host.classList.toggle('odds', on); key.setAttribute('aria-expanded', on); };   // (its place grows if they need more room than the picture had)
    host.appendChild(el); s.el.querySelector('.card').appendChild(key);
    key.addEventListener('click', () => flip(!host.classList.contains('odds'))); el.addEventListener('click', () => flip(false));
  };
  // what you just got, all of it together: out of where you tapped, up in front of you, then off to the Laboratory (or sel).
  // items: [{ic: html, n}], at: {x, y}
  U.gain = (items, at, sel) => {
    const to = document.querySelector(sel || '#nav .nv[data-go="build"]'); if (U.reduce() || !items.length) return;
    const el = U.el(`<div class="gain" aria-hidden="true"><i class="gb"></i>${items.map(i => `<span class="gi"><span>${i.ic}</span><b>×${i.n}</b></span>`).join('')}</div>`), R = e => { const r = e.getBoundingClientRect(); return {x: r.left + r.width / 2, y: r.top + r.height / 2}; };
    document.body.appendChild(el);
    const T = 1500, end = to ? R(to) : {x: innerWidth / 2, y: innerHeight}, w = innerWidth - 30, all = [...el.querySelectorAll('.gi')], tot = all.reduce((a, e) => a + e.offsetWidth + 14, 0), z = Math.min(1, w / tot);
    el.querySelector('.gb').animate([{opacity: 0}, {opacity: 1, offset: 0.16}, {opacity: 1, offset: 0.66}, {opacity: 0, offset: 0.86}, {opacity: 0}], {duration: T, fill: 'both'});
    if (z < 1) el.style.gap = 14 * z + 'px';
    all.forEach((e, i) => {
      const c = R(e), p = at || c, m = (a, k) => `translate(${(a.x - c.x).toFixed(1)}px,${(a.y - c.y).toFixed(1)}px) scale(${k})`, sq = `translate(${((innerWidth / 2 - c.x) * (1 - z)).toFixed(1)}px,0) scale(${z.toFixed(3)})`;
      e.animate([{transform: m(p, 0.15), opacity: 0, easing: 'cubic-bezier(.16,.9,.3,1.25)'}, {opacity: 1, offset: 0.08}, {transform: sq, opacity: 1, offset: 0.28}, {transform: sq, opacity: 1, offset: 0.64, easing: 'cubic-bezier(.6,-.1,.8,.5)'}, {transform: m(end, 0.16), opacity: 1, offset: 0.97}, {transform: m(end, 0.1), opacity: 0}], {duration: T + i * 45, fill: 'both'});
    });
    setTimeout(() => { if (to) to.animate([{transform: 'none'}, {transform: 'scale(1.1)', offset: 0.35}, {transform: 'none'}], {duration: 300, easing: 'ease-out'}); U.H.sfx('tick'); }, T * 0.97);
    setTimeout(() => el.remove(), T + all.length * 45 + 60);
  };
  // Cases open the moment you have them: nothing is kept to open later, and nothing asks. One after another: each saved, then its film
  // (H.reveal, the one opening there is); done() once the last is collected
  const film = (got, tier, o, next) => U.H.reveal(got, Object.assign({title: LF_CONFIG.cases[tier].name, tier}, o), next);
  let row = 0;                     // cases being opened one after another, right now
  U.openCases = (ids, done) => {
    row++; const end = () => { row--; U.refresh(); if (done) done(); }, next = i => {
      const got = i < ids.length ? LFProgress.openCase(ids[i]) : null; if (!got) return i < ids.length ? next(i + 1) : end();
      film(got, got.case.tier, {sub: ids.length > 1 ? `${i + 1}/${ids.length}` : '', more: i + 1 < ids.length}, () => next(i + 1));
    };
    next(0);
  };
  U.openCase = (id, done) => U.openCases([id], done);
  // Cases nobody has opened for you: a purchase a parent approved, the app closed between two of a bundle, ones from before cases opened by
  // themselves. They open as soon as a menu is in front of you with nothing over it; however many there are, one film for each kind
  const free = () => !row && agreed() && ['home', 'shop', 'pass'].includes(U.H.scr) && LFProgress.tutorialDone() && !document.hidden && !U.$('shell').hidden && !U.busy() && !U.H.busy() && !(window.LFIntro && LFIntro.on) && !document.querySelector('#boot,#mm,#giftBox')
    && !(U.exhibits && U.exhibits.on) && !(U.station && U.station.busy) && ![U.pour, U.passfill].some(f => f && (f.due || f.on));
  // (and only once this phone and its account agree: a newer game may be on its way from another phone, and opening one first would make two games of it)
  const agreed = () => { const A = window.LFAccount; return !A || !A.can || ['saved', 'offline'].includes(A.info.state); };
  const left = () => LFProgress.pro.cases;
  let sweep = 0;
  U.openLeft = () => { if (!sweep && left().length) sweep = setTimeout(look, 250); };
  function look() {
    sweep = 0; if (!left().length || U.H.scr === 'arena' || U.H.scr === 'lab') return;       // (in a match: Home asks again when you are back)
    if (!free()) { sweep = setTimeout(look, 400); return; }
    const tiers = Object.keys(LF_CONFIG.cases).filter(t => left().some(c => c.tier === t)), next = i => {
      if (i >= tiers.length) { U.refresh(); U.H.navUI(); return; }
      const t = tiers[i], list = left().filter(c => c.tier === t).map(c => LFProgress.openCase(c.id)).filter(Boolean); if (!list.length) return next(i + 1);
      film(list.reduce(both), t, {title: list.length > 1 ? `${list.length} ${LF_CONFIG.cases[t].short}s` : LF_CONFIG.cases[t].name, more: i + 1 < tiers.length}, () => next(i + 1));
    };
    next(0);
  }
  const add = (a = {}, b = {}) => { const o = Object.assign({}, a); for (const k in b) o[k] = (o[k] || 0) + b[k]; return o; };
  const both = (a, b) => ({case: a.case, coins: a.coins + b.coins, bucks: (a.bucks || 0) + (b.bucks || 0), cards: add(a.cards, b.cards), mats: add(a.mats, b.mats), bp: [], looks: [...looks(a), ...looks(b)]});
  const looks = g => g.looks || (g.look ? [g.look] : []);
  // anything full-screen already up (an overlay, a case opening): celebrations wait their turn
  U.busy = () => !!document.querySelector('.ov,.sh') || !!(U.H && U.H.kitOn());
  // labs reached whose celebration hasn't been shown: each in turn (saved as shown first), then next()
  U.afterMatch = next => {
    if (U.busy()) return next();
    const n = LFProgress.popPromo();
    if (n) LFUI.results.promo(n, () => U.afterMatch(next)); else next();
  };
  // ---------- memory: iOS closes the game's page (it reloads to the loading screen) once its pictures pass 2 GB ----------
  // a screen that's done with: its canvases let go at once. Taken off the page, Safari would keep their pixels until it next
  // tidies up, so match after match they added up
  U.drop = el => { if (!el) return; for (const c of el.querySelectorAll('canvas')) c.width = c.height = 1; };
  // a scene that fills the screen (a victory film, the results): while one is up the arena under it is neither drawn nor
  // kept as pictures (body.scov). o.after: ms until it hides everything (its own fade in)
  // U.onCover(f): f(true) as one comes up, f(false) once none is left: what is under it lets its pixels go meanwhile (the arena,
  // index.html coverNap; the Home robot), as iOS closed the page at the start and end of matches on phones with less memory (2026-12-17)
  const covers = new Set(), watch = [];
  U.onCover = f => watch.push(f);
  const tell = on => { for (const f of watch) try { f(on); } catch (e) { console.warn(e); } };
  U.cover = (el, after = 0) => {
    covers.add(el);
    const on = () => { if (!covers.has(el)) return; document.body.classList.add('scov'); tell(true); };
    if (after) setTimeout(on, after); else on();
  };
  U.uncover = el => { covers.delete(el); if (covers.size || !document.body.classList.contains('scov')) return; document.body.classList.remove('scov'); tell(false); };
  const mods = [];
  U.add = (name, m) => { U[name] = m; mods.push(m); };
  U.page = n => { const m = {sandbox: U.sandbox, pass: U.badpass, shop: U.shop, social: U.social}[n]; if (m) m.render(); if (n !== 'sandbox' && n !== 'social' && U.credits) setTimeout(U.credits.warm, 400); };   // (the pages that pay credits out: the falling ones are got ready)

  U.init = H => { U.H = H; for (const m of mods) if (m.init) m.init(H); LFProgress.on(() => U.chips()); };
  U.refresh = () => { U.chips(); for (const m of mods) if (m.refresh) try { m.refresh(); } catch (err) { console.error(err); } };
  return U;
})();
