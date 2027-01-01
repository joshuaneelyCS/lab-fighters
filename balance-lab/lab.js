// The Balance Lab's page (index.html here says what it is). Four configurations are in play:
//   S.cfg    the editor: what you see and change
//   saved    the testing configuration on the server (S.test): the editor's, a moment after every change, with nothing to press. Players never
//            get it; a phone that was linked to it does, in practice and the Sandbox, as it is being played (../js/net/balance.js). What hasn't
//            got there yet is kept in this browser, so a closed tab or a lost connection loses nothing
//   live     what players have (S.live), or the numbers built into the game before anything was published
//   played   what the test game at the right is running (the editor's, as it was when you pressed Play)
// Publishing takes the saved one, and only once it is what the editor shows and has been played, here or (your word for it) on your phone.
(() => {
  'use strict';
  const B = LFBalance, $ = id => document.getElementById(id), page = $('page'), dlg = $('dlg');
  const LOCAL = ['localhost', '127.0.0.1', '[::1]'].includes(location.hostname);   // (on the owner's own computer another server can be named: ?server=ws://127.0.0.1:8799/ws)
  const URL0 = (LOCAL && new URLSearchParams(location.search).get('server')) || (LF_CONFIG.online || {}).url || '', BASE = URL0.replace(/^ws/, 'http').replace(/\/ws(\?.*)?$/, '') + '/balance/';
  const TOKEN = 'lab.token', DRAFT = 'lab.draft', OLD = 'lab.old', PLAYED = 'lab.played', SET = 'lab.set';
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'}[c]));
  const mem = (st, k, v) => { try { if (v === undefined) return JSON.parse(st.getItem(k) || 'null'); if (v === null) st.removeItem(k); else st.setItem(k, JSON.stringify(v)); } catch (err) {} return null; };
  const copy = c => JSON.parse(JSON.stringify(c));
  const num = v => typeof v === 'boolean' ? (v ? 'On' : 'Off') : String(Math.round(v * 1e6) / 1e6);
  const upBy = path => (B.statOf(path) || {}).show || 1, shown = (path, v) => num(typeof v === 'number' ? v * upBy(path) : v);   // a number as it is read and typed here: a tiny one is shown bigger (show, js/balance.js)
  const when = t => new Date(t).toLocaleString(undefined, {dateStyle: 'medium', timeStyle: 'short'});

  const S = {token: mem(sessionStorage, TOKEN), live: null, test: null, presets: [], versions: [], cfg: B.defaults(), sel: 'spear', tab: 'edit', q: '', lv: 10, a: 'live', b: 'editor', busy: false, every: false, sort: {}};
  const set = Object.assign({mode: 'sandbox', bot: 'easy', cd: 'none', me: 1, foe: 1}, mem(localStorage, SET));
  const played = new Set(mem(localStorage, PLAYED) || []);
  // Testing numbers from the two days of the eight classes (B.ours, js/balance.js) were for another game: instead of them come those of before, if this browser put them by then (OLD), or what is live
  const live = () => B.heard(S.live), old = () => { const o = mem(localStorage, OLD); return o && B.ours(o.pack) ? B.heard(o) : null; };
  const saved = () => !S.test ? live() : B.ours(S.test.pack) ? B.heard(S.test) : old() || live();
  let LIVE = live(), SAVED = saved();           // (worked out once each time the server answers)
  const dirty = () => B.hash(S.cfg) !== (S.test ? S.test.hash : B.hash(SAVED)) || S.cfg.name !== SAVED.name;   // (its own word for what it holds: if the built-in numbers have changed since, it is saved again before it goes out)

  // Starting points: none of these has ever been in the game. Standard Balance is the owner's almanac, as built in; the others are first guesses to be tried and changed
  const speeds = k => Object.fromEntries(B.CONSTRUCTS.flatMap(c => B.stats(c.id).filter(s => s.k === 'speed' && s.group === 'move').map(s => [c.id + '.speed', B.fit(s, s.def * k)])));
  const STARTERS = [
    ['Standard Balance', 'The almanac, with cooldowns half as long again and the fast second half', {}],
    ['Faster Gameplay', 'Everything moves a quarter faster and cools down a quarter sooner', () => ({...speeds(1.25), 'match.cdAll': 0.56})],
    ['Experimental Physics', 'A heavier 8 Ball, harder knocks, livelier bounces', {'well.force': 0.045, 'well.heavyK': 0.4, 'well.heavyTop': 0.32, 'well.bend': 2, 'well.bounce': 0.7, 'ball.knock': 300, 'ball.speed': 1.35, 'hand.speed': 1.8}],
    ['Reduced Cooldowns', 'The almanac\u2019s cooldowns, not doubled', {'match.cdAll': 0.5}],
    ['Tournament Balance', 'Levels change nothing: every card plays as level 1', () => Object.fromEntries(B.CONSTRUCTS.flatMap(c => B.stats(c.id).filter(s => s.up || ['costLd', 'eatLd', 'eatGap', 'strengthUp', 'strengthLd'].includes(s.k)).map(s => [c.id + '.' + s.k, 0])))]
  ].map(([name, note, p]) => ({name, note, cfg: B.unpack(typeof p === 'function' ? p() : p, name)}));

  // ---------- the server ----------
  class Err extends Error { constructor(e, r) { super(e); this.e = e; this.r = r; } }
  const SAID = {key: 'That key isn\u2019t right.', nokey: 'The server has no key yet: npx wrangler secret put LAB_KEY.', slow: 'Too many tries. Wait a minute.', net: 'The server didn\u2019t answer.', old: 'Someone saved or published meanwhile. Here is the newest.',
    changed: 'What is saved isn\u2019t what you see. Save first.', same: 'Players have exactly these numbers already.', token: 'Signed out.', what: 'The server doesn\u2019t know the Balance Lab yet: it needs a deploy.', full: 'There are 100 presets. Delete one first.', server: 'The server had a problem.'};
  const said = e => SAID[e.e] || 'That didn\u2019t work (' + (e.e || e.message) + ').';
  async function call(what, body = {}) {
    let r, j;
    try { r = await fetch(BASE + what, {method: 'POST', body: JSON.stringify(Object.assign({token: S.token}, body)), signal: AbortSignal.timeout(15000), credentials: 'omit'}); j = await r.json(); }
    catch (err) { throw new Err(r ? 'what' : 'net'); }
    if (j.ok) return j;
    if (j.e === 'token' && what !== 'login') { signOut(false); throw new Err('token'); }
    throw new Err(j.e, j);
  }
  // every change goes to the server by itself, half a second after the last one (and at least every two while a slider is being pulled)
  const push = {t: 0, from: 0, on: null, bad: false};
  function auto(ms = 500) {
    if (!S.token || !dirty()) return; const now = Date.now(); if (!push.from) push.from = now;
    clearTimeout(push.t); push.t = setTimeout(send, Math.max(0, Math.min(ms, push.from + 2000 - now)));
  }
  function send() {                    // resolves once what you see is saved, or couldn't be
    clearTimeout(push.t); if (push.on) return push.on.then(() => dirty() && !push.bad ? send() : undefined); if (!S.token || !dirty()) return Promise.resolve();
    push.from = 0; push.on = (async () => {
      let again = 0;
      try { heard(await call('test', Object.assign({base: S.test ? S.test.rev : 0}, same(S.cfg)))); push.bad = false; again = 500; }
      catch (e) {
        if (e.e === 'old' && e.r && e.r.test) { note(); heard(e.r); S.cfg = copy(SAVED); draw(); toast('Changed in another window. Here is the newest; Undo brings yours back.', true); }
        else if (e.e !== 'token') { push.bad = true; again = e.e === 'slow' ? 20000 : 5000; if (!(e instanceof Err)) console.error(e); }
      }
      push.on = null; kept(); heads(); if (again && dirty()) { push.from = 0; clearTimeout(push.t); push.t = setTimeout(send, again); }
    })(); heads(); return push.on;
  }
  function heard(r) {                  // what the server says is so
    for (const k of ['live', 'test', 'presets', 'versions']) if (k in r) S[k] = r[k];
    LIVE = live(); SAVED = saved();
  }
  async function load(first) {
    heard(await call('all'));
    if (first) { const d = mem(localStorage, DRAFT); S.cfg = d && B.ours(d.pack) && d.rev === (S.test ? S.test.rev : 0) ? B.unpack(d.pack, d.name) : copy(SAVED); past.length = 0; }   // (what didn't get there last time, if nothing newer has)
    draw(); if (first && !S.test) { heard(await call('test', Object.assign({base: 0}, same(S.cfg)))); heads(); }   // (the very first time: so there is a code for a phone)
    auto();
  }
  async function act(fn) {             // one thing at a time, and what went wrong is said
    if (S.busy) return; S.busy = true; heads();
    try { await fn(); } catch (e) { if (!(e instanceof Err)) console.error(e); toast(said(e), true); if (e.r && (e.r.test || e.r.live)) { heard(e.r); await load().catch(() => {}); } }
    S.busy = false; heads();
  }

  // ---------- signing in ----------
  $('gate').addEventListener('submit', async e => {
    e.preventDefault(); const b = e.target.querySelector('button'), say = $('gateSay'); say.textContent = ''; b.disabled = true;
    try { const r = await call('login', {key: $('key').value}); S.token = r.token; mem(sessionStorage, TOKEN, S.token); $('key').value = ''; await enter(); }
    catch (err) { say.textContent = said(err); $('key').select(); }
    b.disabled = false;
  });
  async function enter() { await load(true); document.body.classList.remove('out'); fitPhone(); if (!$('game').src) $('game').src = '../index.html?lab=1&frame=0' + (navigator.webdriver ? '&no3d' : ''); }
  function signOut(tell = true) {
    if (tell && S.token) call('out').catch(() => {});
    S.token = null; mem(sessionStorage, TOKEN, null); document.body.classList.add('out'); dlg.close(); $('game').removeAttribute('src'); game = null; $('wait').hidden = false; $('key').focus();
  }
  $('out').addEventListener('click', () => signOut());

  // ---------- small things ----------
  function toast(t, bad) { const d = document.createElement('div'); d.textContent = t; if (bad) d.className = 'bad'; $('toasts').append(d); setTimeout(() => d.remove(), bad ? 6000 : 2600); }
  function ask(title, html, yes, tone = 'main') {   // a question; resolves to its form's values, or null
    return new Promise(res => {
      dlg.innerHTML = `<form method="dialog"><h2>${esc(title)}</h2>${html}<div class="acts"><button class="b" value="" formnovalidate>Cancel</button><button class="b ${tone}" value="yes" id="dlgYes">${esc(yes)}</button></div></form>`;
      dlg.onclose = () => res(dlg.returnValue === 'yes' ? Object.fromEntries(new FormData(dlg.querySelector('form'))) : null);
      dlg.returnValue = ''; dlg.showModal();
    });
  }
  const nameOf = path => { const [id, k] = path.split('.'); return [id === 'match' ? 'Match' : (B.of(id) || {}).name || id, (B.statOf(path) || {}).label || k]; };
  const unitOf = path => { const s = B.statOf(path); return s && s.unit ? (/^[×%°]/.test(s.unit) ? '' : ' ') + s.unit : ''; };
  const pct = (a, b) => typeof a !== 'number' || !a ? '' : `<span class="pc">${b > a ? '+' : '−'}${Math.abs(Math.round((b - a) / Math.abs(a) * 1000) / 10)}%</span>`;
  function diffTable(list) {           // [{path, from, to}], under each construct's name
    let last = '';
    return `<table><thead><tr><th></th><th>From</th><th>To</th><th></th></tr></thead><tbody>${list.map(d => { const [c, l] = nameOf(d.path), g = c === last ? '' : `<tr class="g"><td colspan="4">${esc(c)}</td></tr>`; last = c;
      return `${g}<tr><td>${esc(l)}</td><td class="a">${shown(d.path, d.from)}${unitOf(d.path)}</td><td class="z">${shown(d.path, d.to)}${unitOf(d.path)}</td><td>${pct(d.from, d.to)}</td></tr>`; }).join('')}</tbody></table>`;
  }
  const changes = (a, b) => B.diff(a, b).map(d => [d.path, d.from, d.to]);
  const changed = id => B.diff(LIVE, S.cfg).filter(d => d.path.startsWith(id + '.')).length;
  function take(cfg, say) { note(); S.cfg = copy(cfg); touched(); draw(); if (say) toast(say); }
  const kept = () => mem(localStorage, DRAFT, dirty() ? {name: S.cfg.name, pack: B.pack(S.cfg), rev: S.test ? S.test.rev : 0} : null);
  const touched = () => { kept(); auto(); };
  const past = []; let last = ['', 0];   // what you can undo: the whole configuration before each change (one pull of a slider is one change)
  function note(what = '', was) { const now = Date.now(); if (!what || last[0] !== what || now - last[1] > 1200) { const c = copy(S.cfg); if (was !== undefined) B.set(c, what, was); past.push(c); if (past.length > 200) past.shift(); } last = [what, now]; }
  function undo() { const c = past.pop(); if (!c) return; last = ['', 0]; S.cfg = c; touched(); draw(); }

  // ---------- the top and the list ----------
  function heads() {
    const n = B.diff(LIVE, S.cfg).length, d = dirty();
    if (document.activeElement !== $('tName')) $('tName').value = S.cfg.name; $('tName').style.width = Math.max(6, $('tName').value.length + 1) + 'ch'; $('tCount').textContent = (n ? `${n} change${n === 1 ? '' : 's'}` : 'no changes') + (!d ? ' · saved' : push.bad ? ' · not saved: no answer' : ' · saving');
    document.querySelector('.env.test').classList.toggle('dirty', d && push.bad);
    $('lName').textContent = LIVE.name; $('lWhen').textContent = S.live ? `version ${S.live.v} · ${when(S.live.t)}` : 'built in';
    $('undo').disabled = !past.length; $('discard').disabled = !n && S.cfg.name === LIVE.name; $('publish').disabled = S.busy || !n;
    playing();
  }
  const ART = {}, TYPES = [...new Set(B.CONSTRUCTS.map(c => c.type))];   // the types there are, as js/balance.js has them: a new one is here by itself
  const pic = c => `<span class="pic">${ART[c.id] ? `<img src="${ART[c.id]}" alt="">` : esc(c.formula || '')}</span>`;
  function list() {
    const q = S.q.trim().toLowerCase(), hit = c => !q || [c.name, c.short, c.also, c.formula, c.rarity, c.type].join(' ').toLowerCase().includes(q);
    const it = (id, name, sub, p, off) => { const n = changed(id); return `<button type="button" class="it${off ? ' off' : ''}" data-sel="${id}" aria-current="${S.sel === id}">${p}<span><b>${esc(name)}</b><small>${esc(sub)}</small></span>${n ? `<span class="n" title="Changed">${n}</span>` : ''}</button>`; };
    $('list').innerHTML = (!q || 'match cooldown clock'.includes(q) ? it('match', 'Match', 'Clock and cooldowns', '<span class="pic clk"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="13.5" r="8"/><path d="M12 13.5V9M9.5 2.5h5M12 2.5v3"/></svg></span>') : '')
      + TYPES.map(t => { const l = B.CONSTRUCTS.filter(c => c.type === t && hit(c)); return l.length ? `<h2>${esc(t)}s</h2>` + l.map(c => it(c.id, c.name, S.cfg.cards[c.id].on ? `${c.rarity} · ${c.type}` : 'Switched off', pic(c), !S.cfg.cards[c.id].on)).join('') : ''; }).join('') || '<p class="say">Nothing found.</p>';
  }
  $('find').addEventListener('input', e => { S.q = e.target.value; list(); });
  $('list').addEventListener('click', e => { const b = e.target.closest('[data-sel]'); if (!b) return; S.sel = b.dataset.sel; S.tab = 'edit'; draw(); page.scrollTop = 0; });
  $('tabs').addEventListener('click', e => { const b = e.target.closest('[data-tab]'); if (b) { S.tab = b.dataset.tab; draw(); page.scrollTop = 0; } });

  // ---------- the numbers ----------
  const span = (s, ...v) => { const m = Math.max(...v.map(Math.abs)); return [s.min < 0 ? s.min : Math.min(s.min, ...v), Math.min(s.max, Math.max(m * 3, s.step * 20))]; };   // a slider reaches three times what the number is now; the box beside it takes anything the number may be
  // Which level a growing number is for: what is typed is the level 1 one, but a rarer card never is at level 1 in the game, so what it has as it comes is said beside it.
  // (A size doesn't grow before the level its card comes at: there the number is that level's)
  function atOf(id, k) {
    const lv = B.rarityOf(id).start, x = B.at(S.cfg, id, lv).find(q => q.k === k);
    return lv === 1 ? 'At level 1' : x.value === x.base ? `At level ${lv}, as it comes` : `At level 1. It comes at level ${lv}, with <b>${num(x.value)}</b>`;
  }
  function row(id, s) {
    const path = id + '.' + s.k, v = B.get(S.cfg, path), w = B.get(LIVE, path), f = 'f-' + path.replace('.', '-');
    const name = `<div><label for="${f}">${esc(s.label)}</label>${s.note ? `<small>${esc(s.note)}</small>` : ''}${s.grows ? `<small class="at">${atOf(id, s.k)}</small>` : ''}</div>`;
    if (s.type === 'bool') return `<div class="row" data-p="${path}">${name}<button type="button" class="sw" id="${f}" role="switch" aria-checked="${v}"></button><span></span><span class="was">${num(w)}</span><button type="button" class="rs" title="What players have" aria-label="${esc(s.label)}: what players have">↺</button></div>`;
    const [lo, hi] = span(s, v, w, s.def), up = x => num(x * upBy(path));
    return `<div class="row" data-p="${path}">${name}<input type="range" min="${up(lo)}" max="${up(hi)}" step="${up(s.step)}" value="${up(v)}" aria-label="${esc(s.label)}" tabindex="-1"><span class="num"><input id="${f}" type="number" min="${up(s.min)}" max="${up(s.max)}" step="any" value="${up(v)}" title="${up(s.min)} to ${up(s.max)}">${esc(s.unit)}</span><span class="was">${up(w)}</span><button type="button" class="rs" title="What players have" aria-label="${esc(s.label)}: what players have">↺</button></div>`;
  }
  function mark(r) { const p = r.dataset.p; r.classList.toggle('ch', B.get(S.cfg, p) !== B.get(LIVE, p)); }   // a row, or a cell of the tables by type: changed from what players have
  function edit() {
    const id = S.sel, c = B.of(id), st = B.stats(id);
    const by = Object.keys(B.GROUPS).map(g => [g, st.filter(s => s.group === g)]).filter(([, l]) => l.length);
    page.innerHTML = `<div class="head">${c ? pic(c) : ''}<div><h2>${esc(c ? c.name : 'Match')}</h2><p>${c ? `${esc(c.formula)} · ${esc(c.rarity)} · ${esc(c.type)} · comes at level ${B.rarityOf(id).start}` : 'For every construct'}</p></div>
        <div class="acts"><button class="b s" type="button" data-do="tolive">What players have</button><button class="b s" type="button" data-do="todef">Built-in values</button></div></div>
      <div class="cols"><span></span><span></span><span>Testing</span><span>Players</span><span></span></div>
      ${by.filter(([g]) => g !== 'level').map(([g, l]) => `<h3>${B.GROUPS[g]}</h3>${l.map(s => row(id, s)).join('')}`).join('')}
      ${c ? '<div id="lvls"></div>' : '<h3>Cooldowns this makes</h3><div id="cools"></div>'}${by.filter(([g]) => g === 'level').map(([g, l]) => `<h3>${B.GROUPS[g]}</h3>${l.map(s => row(id, s)).join('')}`).join('')}`;
    page.querySelectorAll('.row').forEach(mark); levels();
  }
  function cools() {                   // the Match page: every card's cooldown in seconds, at the start and once the late ones are on
    const box = $('cools'); if (!box) return;
    const of = (cfg, id) => { const m = cfg.match, v = cfg.cards[id], s = v.cd * (v.cdOff && !v.myc ? v.cdOff : 1) * m.cdAll; return [s * m.cdEarly, s * (m.lateOn ? m.cdLate : m.cdEarly)].map(x => Math.round(x * 100) / 100); };
    const when = m => !m.lateOn ? 'Late: off' : m.late >= m.clock ? 'Late: all match' : `After ${num(m.clock - m.late)} s`;
    box.innerHTML = `<table><thead><tr><th></th><th>At the start</th><th>${when(S.cfg.match)}</th><th>Players</th></tr></thead><tbody>${B.CONSTRUCTS.filter(c => S.cfg.cards[c.id].on).map(c => { const a = of(S.cfg, c.id), b = of(LIVE, c.id);
      return `<tr><td>${esc(c.name)}</td><td class="${a[0] !== b[0] ? 'hi' : 'z'}">${num(a[0])} s</td><td class="${a[1] !== b[1] ? 'hi' : 'z'}">${num(a[1])} s</td><td class="a">${num(b[0])} → ${num(b[1])}</td></tr>`; }).join('')}</tbody></table>`;
  }
  function levels() {                  // what the growing numbers come to at a level, and what the level between two things does
    cools(); comes();
    const box = $('lvls'); if (!box) return;
    page.querySelectorAll('.row .at').forEach(e => { e.innerHTML = atOf(S.sel, e.closest('.row').dataset.p.split('.')[1]); });
    const id = S.sel, a = B.at(S.cfg, id, S.lv), b = B.at(LIVE, id, S.lv), g = B.gaps(S.cfg, id, S.lv), G = [-3, -1, 0, 1, 2, 5, 9];
    if (!box.firstChild) box.innerHTML = `<div class="lvl"><h3>At level <output id="lvN"></output></h3><input id="lvS" type="range" min="1" max="30" step="1" value="${S.lv}" aria-label="Level"></div><div id="lvT"></div>`;
    $('lvN').textContent = S.lv;
    $('lvT').innerHTML = `<table><thead><tr><th></th><th>Level 1</th><th>Level ${S.lv}</th><th>Players</th></tr></thead><tbody>${a.map((s, i) => `<tr><td>${esc(s.label)}</td><td class="a">${num(s.base)}</td><td class="${s.value !== b[i].value ? 'hi' : 'z'}">${num(s.value)}${s.unit ? ' ' + esc(s.unit) : ''}</td><td class="a">${num(b[i].value)}</td></tr>`).join('')}</tbody></table>`
      + (g.length ? `<table><thead><tr><th>Against something this many levels higher</th>${G.map(x => `<th>${x > 0 ? '+' : x < 0 ? '−' : ''}${Math.abs(x)}</th>`).join('')}</tr></thead><tbody>${g.map(q => `<tr><td>${esc(q.label)}</td>${G.map(x => `<td class="${x ? 'a' : 'z'}">${Math.round(q.at(x) * 100) / 100}${q.unit}</td>`).join('')}</tr>`).join('')}</tbody></table>` : '');
  }
  function put(path, v, from) {        // a number changed (from: the field it was changed in, left as it is typed)
    const r = page.querySelector(`[data-p="${CSS.escape(path)}"]`); const was = B.get(S.cfg, path); if (!B.set(S.cfg, path, v)) return;
    const x = B.get(S.cfg, path); if (x !== was) note(path, was);
    if (r) {
      const s = r.querySelector('.sw'), a = r.querySelector('[type=range]'), n = r.querySelector('[type=number]');
      if (s) s.setAttribute('aria-checked', x); if (a && a !== from) { const u = x * upBy(path); if (u > +a.max) a.max = Math.min(B.statOf(path).max * upBy(path), u * 2); a.value = u; } if (n && n !== from) n.value = shown(path, x);
      mark(r);
    }
    touched(); levels(); list(); heads();
  }
  page.addEventListener('input', e => {
    const t = e.target, r = t.closest('[data-p]');
    if (t.id === 'lvS') { S.lv = +t.value; return levels(); }
    if (r && (t.type === 'range' || t.type === 'number' && t.value !== '' && Number.isFinite(+t.value))) put(r.dataset.p, +t.value / upBy(r.dataset.p), t);
  });
  page.addEventListener('change', e => {
    const t = e.target, r = t.closest('[data-p]');
    if (r && t.type === 'number') t.value = shown(r.dataset.p, B.get(S.cfg, r.dataset.p));   // (what it came to: inside its limits)
    if (t.id === 'cmpA' || t.id === 'cmpB') { S[t.id === 'cmpA' ? 'a' : 'b'] = t.value; compare(); }
    if (t.id === 'file' && t.files[0]) { const f = t.files[0]; t.value = ''; f.text().then(s => bring(s, f.name)); }
  });
  page.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const r = b.closest('[data-p]'), d = b.dataset;
    if (r && b.classList.contains('sw')) return put(r.dataset.p, b.getAttribute('aria-checked') !== 'true');
    if (r && b.classList.contains('rs')) return put(r.dataset.p, B.get(LIVE, r.dataset.p));
    const from = d.do === 'tolive' ? LIVE : d.do === 'todef' ? B.defaults() : null;
    if (from) { note(); for (const s of B.stats(S.sel)) B.set(S.cfg, S.sel + '.' + s.k, B.get(from, S.sel + '.' + s.k)); touched(); return draw(); }
    if (d.do && DO[d.do]) DO[d.do](d, b);
  });

  // ---------- side by side, type by type ----------
  // One table for each type: its constructs down the side, their numbers across, to be changed right here. Two numbers share a column only if they are the same thing in the same unit: the
  // basics and lifetimes every construct has go by their key (Health, or a shield's), the rest by key and name (one word may mean one thing on one card and another on the next)
  const colOf = (id, s) => { const o = s.up ? B.stats(id).find(q => q.k === s.up) : s; return [o.k, o.group === 'basics' || o.group === 'life' ? '' : o.label, o.unit || '', o.show || 1, o.type, s.up ? s.n : ''].join('|'); };
  function colsOf(t) {                 // the columns of a type, in the order of the groups and, in each, of the constructs' own numbers: [{key, group, label, unit, by: {id: stat}}]
    const m = new Map(), G = Object.keys(B.GROUPS);
    for (const c of B.CONSTRUCTS) if (c.type === t) for (const s of B.stats(c.id)) { const key = colOf(c.id, s); if (!m.has(key)) m.set(key, {key, group: s.group, unit: s.unit || '', by: {}}); m.get(key).by[c.id] = s; }
    const l = [...m.values()]; for (const c of l) { const n = Object.values(c.by).map(s => s.label); c.label = n.reduce((a, b) => n.filter(x => x === b).length > n.filter(x => x === a).length ? b : a); }
    return l.sort((a, b) => G.indexOf(a.group) - G.indexOf(b.group));
  }
  const COLS = Object.fromEntries(TYPES.map(t => [t, colsOf(t)]));
  function cell(c, s) {
    if (!s) return '<td></td>';        // it has no such number
    const path = c.id + '.' + s.k, v = B.get(S.cfg, path), up = x => num(x * upBy(path)), name = esc(`${c.name}: ${s.label}`), tip = [s.label, s.note].filter(Boolean).join('. ');
    const was = `<button type="button" class="rs" title="What players have" aria-label="${name}: what players have">↺ ${shown(path, B.get(LIVE, path))}</button>`;
    if (s.type === 'bool') return `<td data-p="${path}" title="${esc(tip)}"><button type="button" class="sw" role="switch" aria-checked="${v}" aria-label="${name}"></button>${was}</td>`;
    return `<td data-p="${path}" title="${esc(tip)}"><input type="number" min="${up(s.min)}" max="${up(s.max)}" step="any" value="${up(v)}" aria-label="${name}">${s.grows ? '<small class="lv"></small>' : ''}${was}</td>`;
  }
  function types() {
    const at = Object.fromEntries([...page.querySelectorAll('.wide')].map(w => [w.dataset.t, w.scrollLeft]));   // (drawn again, each table stays where it was scrolled to)
    page.innerHTML = `<div class="tools"><h2>By type</h2><div class="seg" role="group" aria-label="Which numbers"><button type="button" data-do="every" data-k="" aria-pressed="${!S.every}">Shared</button><button type="button" data-do="every" data-k="1" aria-pressed="${S.every}">All</button></div><span class="say">${S.every ? 'Every number' : 'Numbers two or more have'}. Growing ones are at level 1.</span></div>`
      + TYPES.map(t => {
        const all = COLS[t], cols = S.every ? all : all.filter(c => Object.keys(c.by).length > 1), G = Object.keys(B.GROUPS).map(g => [g, cols.filter(c => c.group === g).length]).filter(g => g[1]), o = S.sort[t], by = o && cols.find(c => c.key === o.key);
        const val = c => by && by.by[c.id] ? +B.get(S.cfg, c.id + '.' + by.by[c.id].k) : null, items = B.CONSTRUCTS.filter(c => c.type === t);
        if (by) items.sort((a, b) => { const x = val(a), y = val(b); return x === null || y === null ? (x === null) - (y === null) : (x - y) * o.dir; });   // (one without the number stands last, either way)
        const first = new Set(G.map(([g]) => cols.find(c => c.group === g).key));
        return `<h3>${esc(t)}s</h3><div class="wide" data-t="${esc(t)}"><table class="ty"><thead><tr><th></th>${G.map(([g, n]) => `<th class="g" colspan="${n}"><span>${B.GROUPS[g]}</span></th>`).join('')}</tr><tr><th></th>${cols.map(c => `<th${first.has(c.key) ? ' class="g"' : ''} aria-sort="${by === c ? o.dir > 0 ? 'ascending' : 'descending' : 'none'}"><button type="button" data-do="sort" data-t="${esc(t)}" data-k="${esc(c.key)}">${esc(c.label)}${c.unit ? `&nbsp;<small>${esc(c.unit)}</small>` : ''}</button></th>`).join('')}</tr></thead>
          <tbody>${items.map(c => `<tr${S.cfg.cards[c.id].on ? '' : ' class="off"'} data-id="${c.id}"><th scope="row"><button type="button" data-do="open" data-k="${c.id}">${esc(c.name)}</button></th>${cols.map(q => cell(c, q.by[c.id])).join('')}</tr>`).join('')}</tbody></table></div>`;
      }).join('');
    page.querySelectorAll('[data-p]').forEach(mark); comes();
    page.querySelectorAll('.wide').forEach(w => { w.scrollLeft = at[w.dataset.t] || 0; });
  }
  function comes() {                   // under a growing number of a card that never is at level 1: what it has at the level it comes at
    page.querySelectorAll('.ty tbody tr').forEach(r => { const id = r.dataset.id, lv = B.rarityOf(id).start, l = lv > 1 ? B.at(S.cfg, id, lv) : []; r.classList.toggle('off', !S.cfg.cards[id].on);
      r.querySelectorAll('.lv').forEach(e => { const x = l.find(q => q.k === e.closest('td').dataset.p.split('.')[1]); e.textContent = x && x.value !== x.base ? `Lv ${lv}: ${num(x.value)}` : ''; }); });
  }

  // ---------- comparing ----------
  const sources = () => [['editor', 'Testing', S.cfg], ['live', 'What players have', LIVE], ['built', 'Built-in values', B.defaults()],
    ...STARTERS.slice(1).map((s, i) => ['s' + (i + 1), s.name, s.cfg]), ...S.presets.map(p => ['p' + p.id, p.name, () => B.unpack(p.pack, p.name)]), ...S.versions.map(v => ['v' + v.v, `Version ${v.v}: ${v.name}`, () => B.unpack(v.pack, v.name)])];
  const source = k => { const l = sources(), s = l.find(x => x[0] === k) || l[0]; return typeof s[2] === 'function' ? s[2]() : s[2]; };
  function compare() {
    const opt = k => sources().map(([v, n]) => `<option value="${v}"${v === k ? ' selected' : ''}>${esc(n)}</option>`).join(''), d = B.diff(source(S.a), source(S.b));
    page.innerHTML = `<h2>Compare</h2><div class="tools"><select id="cmpA" aria-label="From">${opt(S.a)}</select> → <select id="cmpB" aria-label="To">${opt(S.b)}</select><span class="say">${d.length ? `${d.length} different` : 'The same numbers'}</span></div>${d.length ? diffTable(d) : ''}`;
  }

  // ---------- presets, files ----------
  function presets() {
    const card = (k, n, note, mine) => `<div class="c"><div><b>${esc(n)}</b><p>${esc(note)}</p></div><button class="b s" type="button" data-do="cmp" data-k="${k}">Compare</button>${mine ? `<button class="b s" type="button" data-do="over" data-k="${k}">Save over</button><button class="b s bad" type="button" data-do="forget" data-k="${k}">Delete</button>` : ''}<button class="b s main" type="button" data-do="use" data-k="${k}">Load</button></div>`;
    const more = p => { const n = Object.keys(p.pack).length; return `${n} number${n === 1 ? '' : 's'} of its own · ${when(p.t)}`; };
    page.innerHTML = `<h2>Presets</h2>
      <div class="tools"><button class="b main" type="button" data-do="keep">Save as a preset</button><button class="b" type="button" data-do="export">Export a file</button><button class="b" type="button" data-do="import">Import a file</button><input id="file" type="file" accept=".json,application/json" hidden></div>
      ${S.presets.length ? `<h3>Yours</h3><div class="cards">${S.presets.map(p => card('p' + p.id, p.name, more(p), true)).join('')}</div>` : ''}
      <h3>Starting points</h3><div class="cards">${STARTERS.map((s, i) => card(i ? 's' + i : 'built', s.name, s.note)).join('')}</div>`;
  }
  const nameBox = v => `<div class="f"><label for="nm">Name</label><input id="nm" name="name" type="text" maxlength="60" required value="${esc(v)}"></div>`;
  const same = p => ({name: p.name, pack: B.pack(p), hash: B.hash(p)});
  function bring(text, file) {         // a configuration from a file: anything in it that isn't right is left out, and said
    let x; try { x = JSON.parse(text); } catch (err) { return toast('That file isn\u2019t JSON.', true); }
    const {cfg, problems} = B.clean(x && x.balance || x), n = B.diff(B.defaults(), cfg).length;
    if (!x || typeof x !== 'object' || !(x.cards || x.match || x.balance)) return toast('That file isn\u2019t a balance configuration.', true);
    ask('Import ' + file, `<p class="say">${esc(cfg.name)}: ${n} number${n === 1 ? '' : 's'} away from the built-in values.</p>${problems.length ? `<h3>Left out or changed</h3><ul>${problems.slice(0, 40).map(p => `<li>${esc(p)}</li>`).join('')}${problems.length > 40 ? `<li>and ${problems.length - 40} more</li>` : ''}</ul>` : ''}`, 'Load it').then(y => { if (y) { take(cfg, 'Loaded'); S.tab = 'compare'; S.a = 'live'; S.b = 'editor'; draw(); } });
  }
  const DO = {
    every: d => { S.every = !!d.k; types(); },
    open: d => { S.sel = d.k; S.tab = 'edit'; draw(); page.scrollTop = 0; },
    sort: d => { const o = S.sort[d.t]; S.sort[d.t] = !o || o.key !== d.k ? {key: d.k, dir: -1} : o.dir < 0 ? {key: d.k, dir: 1} : null; types(); },   // the most first, then the least, then as they were
    use: d => take(source(d.k), 'Loaded'),
    cmp: d => { S.a = 'live'; S.b = d.k; S.tab = 'compare'; draw(); page.scrollTop = 0; },
    keep: () => ask('Save as a preset', nameBox(S.cfg.name === 'Standard Balance' ? '' : S.cfg.name), 'Save').then(y => { if (y && y.name.trim()) act(async () => { const c = copy(S.cfg); c.name = y.name.trim(); await call('preset', same(c)); await load(); toast('Preset saved'); }); }),
    over: d => { const p = S.presets.find(x => 'p' + x.id === d.k); ask(`Save over ${p.name}?`, nameBox(p.name), 'Save over').then(y => { if (y && y.name.trim()) act(async () => { const c = copy(S.cfg); c.name = y.name.trim(); await call('preset', Object.assign({id: p.id}, same(c))); await load(); toast('Preset saved'); }); }); },
    forget: d => { const p = S.presets.find(x => 'p' + x.id === d.k); ask(`Delete ${p.name}?`, '<p>This can\u2019t be undone.</p>', 'Delete', 'bad').then(y => { if (y) act(async () => { await call('forget', {id: p.id}); await load(); }); }); },
    export: () => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([JSON.stringify({game: 'Bad Chemistry', made: new Date().toISOString(), hash: B.hash(S.cfg), balance: S.cfg}, null, 2)], {type: 'application/json'})); a.download = 'balance ' + S.cfg.name.replace(/[^\w -]+/g, '') + '.json'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 5000); },
    import: () => $('file').click(),
    revert: d => { const v = S.versions.find(x => x.v === +d.v), c = changes(LIVE, B.unpack(v.pack)); ask(`Give players version ${v.v} again?`, `<p>${esc(v.name)}, from ${when(v.t)}. Matches being played finish on the numbers they began with.</p><div class="tbl" style="margin-top:12px">${diffTable(c.map(([path, from, to]) => ({path, from, to})))}</div>`, 'Publish version ' + v.v, 'go').then(y => { if (y) act(async () => { await call('revert', {live: S.live ? S.live.v : 0, v: v.v, changes: c}); await load(); toast('Players have version ' + v.v + '\u2019s numbers again'); }); }); },
    load: d => DO.use({k: 'v' + d.v})
  };

  // ---------- history ----------
  function history() {
    const line = ([p, a, b]) => { const [c, l] = nameOf(p); return `<li>${esc(c)}, ${esc(l.toLowerCase())}: ${shown(p, a)} → ${shown(p, b)}</li>`; };
    page.innerHTML = `<h2>History</h2>${S.versions.length ? `<div class="cards">${S.versions.map((v, i) => `<div class="c${i ? '' : ' now'}"><div><b>${v.v}. ${esc(v.name)}</b><p>${when(v.t)}${v.note ? ' · ' + esc(v.note) : ''}</p>${v.changes.length ? `<details><summary>${v.changes.length} change${v.changes.length === 1 ? '' : 's'}</summary><ul>${v.changes.map(line).join('')}</ul></details>` : ''}</div>
      <button class="b s" type="button" data-do="cmp" data-k="v${v.v}">Compare</button><button class="b s" type="button" data-do="load" data-v="${v.v}">Load</button>${i ? `<button class="b s" type="button" data-do="revert" data-v="${v.v}">Revert to this</button>` : ''}</div>`).join('')}</div>` : '<p class="say" style="margin-top:10px">Nothing has been published yet. Players have the built-in values.</p>'}`;
  }

  // ---------- saving and publishing ----------
  $('tName').addEventListener('input', e => { const n = e.target.value.trim(); if (n) { note('name'); S.cfg.name = n.slice(0, 60); touched(); } heads(); });
  $('tName').addEventListener('change', e => { e.target.value = S.cfg.name; });
  $('undo').addEventListener('click', undo);
  $('discard').addEventListener('click', () => ask('Discard every change?', '<p>The numbers go back to what players have.</p>', 'Discard', 'bad').then(y => { if (y) take(LIVE); }));
  $('publish').addEventListener('click', async () => {
    await send();
    const d = B.diff(LIVE, S.cfg), off = B.CONSTRUCTS.filter(c => !S.cfg.cards[c.id].on).map(c => c.name);
    const draw = () => {
      const a = !dirty(), b = played.has(B.hash(S.cfg)), n = $('nm') ? $('nm').value : S.cfg.name, o = $('nt') ? $('nt').value : '', y = !!($('sure') && $('sure').checked), h = !!($('onPhone') && $('onPhone').checked);
      dlg.innerHTML = `<form method="dialog"><h2>Publish to players</h2><p>${d.length} change${d.length === 1 ? '' : 's'}, for everyone, in ranked too, from their next match.${off.length ? ` Switched off: ${esc(off.join(', '))}.` : ''}</p>
        <div class="steps">${a ? '' : '<div><span>The server didn\u2019t take the last changes</span><button class="b s" type="button" id="pSave">Try again</button></div>'}<div class="${b ? 'ok' : ''}"><span>${b ? 'Played in the test game' : 'Not played in the test game yet'}</span>${b ? '' : `<label><input id="onPhone" type="checkbox"${h ? ' checked' : ''}> I played it on my phone</label>`}</div></div>
        <div class="tbl">${diffTable(d)}</div>
        <div class="f"><label for="nm">Name</label><input id="nm" name="name" type="text" maxlength="60" required value="${esc(n)}"></div><div class="f"><label for="nt">Note, for the history</label><input id="nt" name="note" type="text" maxlength="400" value="${esc(o)}"></div>
        <p style="margin-top:14px"><label><input id="sure" type="checkbox"${y ? ' checked' : ''}> Every player gets these numbers</label></p>
        <div class="acts"><button class="b" value="" formnovalidate>Cancel</button><button class="b go" value="yes" id="pGo">Publish</button></div></form>`;
      const ok = () => { $('pGo').disabled = !(a && (b || $('onPhone').checked) && $('sure').checked); }; ok(); dlg.querySelectorAll('[type=checkbox]').forEach(x => x.addEventListener('change', ok));
      if ($('pSave')) $('pSave').addEventListener('click', () => send().then(draw));
    };
    dlg.innerHTML = ''; draw(); dlg.returnValue = ''; dlg.showModal();
    dlg.onclose = () => {
      if (dlg.returnValue !== 'yes') return;
      const f = Object.fromEntries(new FormData(dlg.querySelector('form')));
      act(async () => { await call('publish', {live: S.live ? S.live.v : 0, hash: B.hash(S.cfg), name: f.name, note: f.note, changes: changes(LIVE, S.cfg)}); await load(); toast(`Published: players have version ${S.live.v}`); });
    };
  });

  // ---------- the test game: the real one, in a frame, with a save of its own that is thrown away ----------
  let game = null, at = '', from = 0, tuning = 0;   // at: the numbers it plays with (their hash); from: its clock when it got them
  window.BALANCE_LAB = {ready(api) {
    game = api; $('wait').hidden = true;
    for (const c of B.CONSTRUCTS) { const a = api.art(c.id); if (a) ART[c.id] = a; }
    list(); if (S.tab === 'edit') edit(); start();
  }};
  const lvl = v => Math.min(99, Math.max(1, Math.round(+v) || 1));
  function start() {
    if (!game) return;
    const cfg = copy(S.cfg);
    try { const r = game.start({cfg, mode: set.mode, bot: set.bot, cd: set.cd, me: set.me, foe: set.foe}); at = r.id; from = 0; clearTimeout(tuning); tuning = 0; } catch (err) { console.error(err); toast('The test game had a problem.', true); }
    playing();
  }
  // It follows what you change, while it is being played, just as a linked phone does: what stands on its board gets the new numbers too
  function tune() {
    tuning = 0; if (!game || !at || at === B.hash(S.cfg)) return;
    const want = B.hash(S.cfg);
    try { from = game.tune(copy(S.cfg)).t; at = want; } catch (err) { console.error(err); at = ''; toast('The test game had a problem. Press Play again.', true); }
    playing();
  }
  function playing() {
    if (at && at !== B.hash(S.cfg) && !tuning) tuning = setTimeout(tune, 120);   // (a slider being pulled: a few times a second is plenty)
    $('playing').textContent = at ? 'Playing the numbers you see.' : ''; $('go').textContent = at ? 'Play again' : 'Play';
    $('link').hidden = !(S.test && S.test.code);
  }
  // A phone on the testing numbers: scanned once, it stays on them, and every change here is in its practice and Sandbox games a few seconds later
  $('link').addEventListener('click', () => {
    const c = S.test.code;
    ask('Play on your phone', `<div class="scan">${LabQR.svg(BASE.replace(/balance\/$/, 'add/test-') + c)}<div><p>Scan this with your iPhone\u2019s camera and open it in Bad Chemistry. You only do this once.</p><p>Then open practice or the Sandbox. What you change here is in the game a few seconds later, while you play.</p><p class="say">Or type <b id="code">${esc(c.slice(0, 5) + '-' + c.slice(5))}</b> in the developer tools, under Balance.</p></div></div>`, 'Done');
    const b = document.createElement('button'); b.type = 'button'; b.className = 'b quiet'; b.id = 'newCode'; b.textContent = 'New code'; b.title = 'Every phone linked before stops getting these numbers';
    b.addEventListener('click', () => { dlg.close(); act(async () => { heard(await call('code')); heads(); toast('New code. Phones linked before are off it.'); }); });
    dlg.querySelector('.acts').replaceChildren(b, $('dlgYes'));
  });
  setInterval(() => {                  // a configuration counts as played after five seconds of it, from when the game got it
    if (!game || !at || document.body.classList.contains('out')) return;
    let n; try { n = game.now; } catch (err) { return; }
    if (n.id === at && n.phase === 'play' && n.t - (from = Math.min(from, n.t)) > 5 && !played.has(at)) { played.add(at); mem(localStorage, PLAYED, [...played].slice(-200)); }
  }, 1000);
  function sets() {
    document.querySelectorAll('.seg').forEach(g => g.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', b.dataset.v === set[g.dataset.set])));
    $('sbSet').hidden = set.mode !== 'sandbox'; $('lvMe').value = set.me; $('lvFoe').value = set.foe;
  }
  $('play').addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b) return;
    const g = b.closest('.seg'), d = b.dataset;
    if (g) { set[g.dataset.set] = d.v; mem(localStorage, SET, set); sets(); fitPhone(); return start(); }
    if (b.id === 'go') return start();
    if (!game) return;
    if (d.put) { if (S.sel === 'match') return toast('Pick a construct first'); if (!game.put(d.put, S.sel)) toast(S.cfg.cards[S.sel].on ? 'No room for it there' : 'It is switched off'); }
    if (d.send) { game.send('p'); game.send('b'); }
  });
  for (const [id, k] of [['lvMe', 'me'], ['lvFoe', 'foe']]) $(id).addEventListener('change', e => { set[k] = lvl(e.target.value); mem(localStorage, SET, set); sets(); start(); });
  function fitPhone() { const p = $('phone'), k = Math.min(p.clientWidth / 440, p.clientHeight / 876); $('game').style.transform = `scale(${k}) translateX(-50%)`; }
  addEventListener('resize', fitPhone);

  // ---------- on the screen ----------
  function draw() {
    document.querySelectorAll('#tabs [data-tab]').forEach(b => b.setAttribute('aria-selected', b.dataset.tab === S.tab));
    $('puts').hidden = S.tab !== 'edit' || S.sel === 'match';
    list(); heads(); ({edit, types, compare, presets, history})[S.tab]();
    fitPhone();
  }
  addEventListener('beforeunload', kept); document.addEventListener('visibilitychange', () => { if (document.hidden) send(); });
  document.addEventListener('keydown', e => { if (!(e.metaKey || e.ctrlKey) || document.body.classList.contains('out') || dlg.open) return;
    if (e.key === 's') { e.preventDefault(); send(); } else if (e.key === 'z' && !e.shiftKey && !/^(text|search|number)$/.test(e.target.type || '')) { e.preventDefault(); undo(); }   // (in a box, the box's own undo)
  });
  fetch('../css/type.css').then(r => r.text()).then(t => { const s = document.createElement('style'); s.textContent = (t.match(/@font-face\{font-family:'Exo'[^}]*\}/g) || []).join(''); document.head.append(s); }).catch(() => {});   // the game's own lettering
  sets();
  if (S.token) enter().catch(e => { if (e.e !== 'token') { $('gateSay').textContent = said(e); } }); else $('key').focus();
})();
