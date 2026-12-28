// The Social tab, on the Shop's concrete floor (css/steel.css, css/shop.css, css/social.css; media/social): you at the top, your
// robot standing by a wall with your name and your friend code to share; Duel a friend (your friends, to challenge) and Practice; Quick duel, a
// radar of light on the floor with your robot in the middle and the players near you who have the game open standing round it (on the
// same Wi-Fi, or close by); and your friends, each a tap from a friendly duel. The lists and challenges come from the matchmaking
// server (js/net/online.js, LFOnline.social); friends are saved (js/core/friends.js). A challenge for you shows as a bar wherever
// you are, unless you're in a battle. Keys: lime to duel, violet for anything else, dusk for not now.
LFUI.add('social', (() => {
  const U = LFUI, F = () => LFFriends, S = () => window.LFOnline && LFOnline.social;
  const ASK_S = 30;                    // seconds a challenge of yours waits for an answer
  let el = null, bar = null, out = null, inv = null, was = {}, dsh = null;   // out: your challenge {code, name, timer}; inv: one for you (their card); was: what each part last showed; dsh: Duel a friend's sheet, while it's open

  function init() {
    el = U.$('socS');
    el.addEventListener('click', onClick);
    bar = U.el(`<div id="askIn" class="stx dusk" role="alertdialog" aria-live="assertive" hidden><span class="who"></span><button class="key g" type="button" data-v="1">Duel</button><button class="key d sq" type="button" data-v="0" aria-label="Not now">${U.ic('x')}</button></div>`);
    document.body.appendChild(bar);
    bar.addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (b) { U.H.unlock(); U.H.buzz(8); answer(b.dataset.v === '1'); } });
    const s = S(); if (!s) return;
    s.onLists(lists => {
      if (lists) {
        F().learn(lists.friends);
        let n = 0;
        for (const c of lists.fans) if (F().add(c, true)) { n++; U.H.toast(`New friend: ${c.name}`); }   // they added you: you have them too
        if (n) sync();
      }
      refresh();
    });
    s.onAsk(onAsk);
    s.onDuel((room, foe) => { clearOut(); hideInv(); if (dsh) dsh.close(); return U.H.friendly(room, foe); });
    setInterval(sync, 1000);
    takeLink(0);
    addEventListener('lf-link', () => takeLink(0));   // the app was opened by one (js/app/native.js)
  }
  const busy = () => U.H.busy(), duels = () => !window.LFOnline || LFOnline.duels;   // (duels off: LF_CONFIG.online; the page still has your friends and who is near)
  function sync() {                    // the server hears who you are, who your friends are and whether you're in a battle
    const s = S(); if (!s) return;
    const p = LFProgress.pro;
    s.setMe({card: {name: U.H.name || 'Researcher', icon: p.icon, lab: LFLabs.of(p.rp).n, cele: p.cele, skin: p.skin}, friends: F().codes(), busy: busy()});
    if (inv && busy()) hideInv();
  }
  // an add-me link: the website with ?friend=CODE, or in the app the server's /add/CODE that opened it (window.LF_LINKS). Taken once your
  // own code is known, so it's never yourself
  const ofLink = u => { const m = /\/add\/([0-9a-z]{4}-?[0-9a-z]{4})(?:[/?#]|$)/i.exec(String(u || '')); return m ? F().norm(m[1]) : null; };
  let linkT = 0;
  function takeLink(n) {
    clearTimeout(linkT); linkT = 0;
    const L = window.LF_LINKS || (window.LF_LINKS = []); if (window.LFBalanceNet) LFBalanceNet.links();   // (a link to the Balance Lab's testing numbers isn't a friend's)
    let c = null, app = false;
    try { c = F().norm(new URLSearchParams(location.search).get('friend')); } catch (err) {}
    if (!F().isCode(c)) { while (L.length && !F().isCode(c)) c = ofLink(L.shift()); app = true; }
    if (!F().isCode(c)) return;
    if (!S() || !S().code) { if (app) L.unshift('/add/' + c); if (n < 40) linkT = setTimeout(() => takeLink(n + 1), 250); return; }
    if (!app) try { const u = new URL(location.href); u.searchParams.delete('friend'); history.replaceState(null, '', u); } catch (err) {}
    if (c === S().code) U.H.toast('That\u2019s your code');
    else if (F().add({code: c})) { U.H.toast('Friend added'); sync(); }
    else if (F().get(c)) U.H.toast('Already friends');
    refresh();
    if (L.length) linkT = setTimeout(() => takeLink(0), 0);
  }
  // your add-me link: the server's /add/CODE, which opens the app on an iPhone that has it (the website's ?friend=CODE without a server)
  const linkOf = code => { const u = S() && window.LFOnline.url; return u ? u.replace(/^ws/, 'http').replace(/\/ws(\?.*)?$/, '') + '/add/' + code : U.H.site() + '?friend=' + code; };

  // ---------- challenges ----------
  const nameOf = code => { const l = S() && S().lists, c = l && l.near.concat(l.friends).find(x => x.code === code), f = F().get(code); return (c && c.name) || (f && f.name) || F().show(code); };
  function ask(code) {
    const s = S(); if (!s) return;
    if (out) { const was = out.code; s.unask(); clearOut(); if (was === code) return render(); }   // tapped again: taken back
    if (!s.ask(code)) return U.H.toast('Offline');
    const name = nameOf(code);
    out = {code, name, timer: setTimeout(() => { s.unask(); clearOut(); U.H.toast(`No answer from ${name}`); }, ASK_S * 1000)};
    render();
  }
  function clearOut() { if (!out) return; clearTimeout(out.timer); out = null; render(); drawDuel(); }
  function onAsk(m) {
    const s = S();
    if (m.t === 'asked') {
      if (busy() || !duels()) return s.reply(m.from.code, false);   // (the server already thinks you're free: it hears otherwise within a second)
      inv = m.from; showInv(); U.H.sfx('stage'); U.H.buzz(20);
    } else if (m.t === 'unasked') { if (inv && inv.code === m.from) hideInv(); }
    else if (m.t === 'reply') { if (out && out.code === m.from) { U.H.toast(`${out.name}: not now`); clearOut(); } }
    else if (m.t === 'err') {
      if (out && out.code === m.to) { U.H.toast(m.e === 'busy' ? `${out.name} is in a game` : m.e === 'slow' ? 'Wait a minute' : `${out.name} isn\u2019t here`); clearOut(); }
      else if (inv && inv.code === m.to || !out) { hideInv(); U.H.toast(m.e === 'busy' ? 'Busy' : 'Too late'); }
    }
  }
  function showInv() {
    bar.querySelector('.who').innerHTML = `${bot(inv)}<span class="nm"><b>${U.esc(inv.name)}</b><small>wants to duel</small></span>`;
    bar.setAttribute('aria-label', `${inv.name} wants to duel`);
    bar.hidden = false;
  }
  function hideInv() { inv = null; if (bar) bar.hidden = true; }
  function answer(yes) {
    const c = inv; if (!c) return;
    hideInv();
    if (!S().reply(c.code, yes)) return U.H.toast('Offline');
    if (yes) U.H.toast('Connecting…');
  }

  // ---------- the page ----------
  function onClick(e) {
    const b = e.target.closest('[data-act],[data-ask],[data-add],[data-fr]'); if (!b || b.disabled) return;
    U.H.unlock(); U.H.buzz(8);
    if (b.dataset.ask) return ask(b.dataset.ask);
    if (b.dataset.add) { const l = S() && S().lists, c = l && l.near.find(x => x.code === b.dataset.add); if (c && F().add(c)) { U.H.sfx('claim'); U.H.toast(`Friend added: ${c.name}`); sync(); } return render(); }
    if (b.dataset.fr) return friendSheet(b.dataset.fr);
    const a = b.dataset.act;
    if (a === 'practice') U.H.practice();
    else if (a === 'duel') duelSheet();
    else if (a === 'add') addSheet();
    else if (a === 'code') shareCode();
  }
  // a player's robot, head and shoulders, in their colour (an older server doesn't say which: then one of the six plain ones, always the same for them)
  const skins = () => LF_CONFIG.skins, PLAIN = 6;
  const skinOf = c => skins().some(x => x.id === c.skin) ? c.skin : skins()[[...(c.code || '')].reduce((n, x) => n * 31 + x.charCodeAt(0) >>> 0, 7) % PLAIN].id;
  const bot = (c, cls = '') => `<i class="hd ${cls}"><img src="media/social/bot-${skinOf(c)}.webp?v=2" alt="" draggable="false" decoding="async"></i>`;
  // ...and all of it, standing on the floor (a colour without that picture yet shows its head)
  const stand = (c, cls = '') => `<i class="rbt ${cls}"><img src="media/social/stand-${skinOf(c)}.webp?v=2" alt="" draggable="false" decoding="async" onerror="this.onerror=null;this.src='media/social/bot-${skinOf(c)}.webp?v=2'"></i>`;
  const me = () => ({code: S() && S().code || '', skin: LFProgress.pro.skin});
  function person(c, o) {              // robot, name, lab; then its keys. In a game: it says so in place of their lab, and there is no Duel key till they are out of it
    if (!duels() && c.busy) c = Object.assign({}, c, {busy: false});   // (every phone says so then: js/net/online.js)
    const mine = out && out.code === c.code, on = o.on !== false;
    const duel = !on || !duels() || c.busy && !mine ? '' : `<button class="key ${mine ? 'd' : 'g'}" type="button" data-ask="${c.code}">${mine ? 'Cancel' : 'Duel'}</button>`;
    const add = o.add && !F().get(c.code) ? `<button class="key v sq" type="button" data-add="${c.code}" aria-label="Add ${U.esc(c.name)} as a friend">${U.ic('plus')}</button>` : '';
    const nm = `${bot(c)}<span class="nm"><b>${U.esc(c.name || F().show(c.code))}</b><small>${on ? `<i class="dot${c.busy ? ' busy' : ''}"></i>` : ''}${on && c.busy ? 'In a game' : c.lab ? 'Clearance ' + c.lab : c.name ? F().show(c.code) : 'Not seen yet'}</small></span>`;
    return `<li class="prow${on ? '' : ' off'}${mine ? ' wait' : ''}">${o.fr ? `<button class="who" type="button" data-fr="${c.code}">${nm}</button>` : `<span class="who">${nm}</span>`}${add}${duel}</li>`;
  }
  // where the players near you stand on the radar, on a floor seen from the front (-1 to 1 across, -1 to 1 near): each keeps their
  // place while they're there. Whoever is nearer is bigger, and in front
  const SPOT = [[-.55, -.62], [.52, -.66], [-.86, .06], [.87, .1], [-.5, .74], [.54, .7], [-.27, -.88], [.25, -.9]];
  function ring(near) {
    const free = SPOT.map((_, i) => i), all = near.slice(0, SPOT.length).map(c => {
      const w = [...c.code].reduce((n, x) => n * 33 + x.charCodeAt(0) >>> 0, 5) % SPOT.length; let i = w; while (!free.includes(i)) i = (i + 1) % SPOT.length;
      free.splice(free.indexOf(i), 1); return {c, x: SPOT[i][0], y: SPOT[i][1]};
    });
    all.push({c: me(), x: 0, y: 0, you: true}); all.sort((a, b) => a.y - b.y);
    return all.map(({c, x, y, you}) => `<span class="bl${you ? ' you' : c.busy && duels() ? ' busy' : ''}" style="left:${(50 + x * 44.1).toFixed(1)}%;top:${(60.8 + y * 26.4).toFixed(1)}%;width:${(you ? 23 : 18 + y * 3.4).toFixed(1)}%">${stand(c)}</span>`).join('');
  }
  const way = (act, pic, name, tone) => `<button class="tl" type="button" data-act="${act}"><img class="pic" src="media/social/${pic}.webp?v=1" alt="" draggable="false" decoding="async"><span class="key ${tone}">${name}</span></button>`;
  const frame = () => `<div class="pbody"><div class="wl"><h1 class="hid">Social</h1>
      <section class="soc-id" aria-label="You"></section>
      <section class="soc-acts"><div class="bay r2">${way('duel', 'duel', 'Duel a friend', duels() ? 'g' : 'd')}${way('practice', 'practice', 'Practice', 'v')}</div></section>
      <section class="soc-near" aria-label="${duels() ? 'Quick duel' : 'Nearby'}"><header class="sech"><h2>${duels() ? 'Quick duel' : 'Nearby'}</h2><p class="empty"></p></header><div class="scope"><span class="lay"><i class="swp"></i></span><span class="bls"></span></div><ul class="plist"></ul></section>
      <section class="soc-fr" aria-label="Friends"><header class="sech"><h2>Friends</h2></header><span class="crowd" aria-hidden="true"></span><button class="key v fadd" type="button" data-act="add">${U.ic('plus')}Add</button><ul class="plist"></ul></section>
    </div></div>`;
  function put(k, box, html) { if (was[k] === html) return; was[k] = html; box.innerHTML = html; }   // only what changed is drawn again
  function render() {
    if (!el) return;
    const s = S(), lists = s && s.lists, code = s && s.code;
    if (!el.firstElementChild) { el.classList.add('stl', 'dusk'); el.innerHTML = frame(); was = {}; }
    const on = new Map((lists ? lists.friends.concat(lists.fans) : []).map(c => [c.code, c]));   // (fans: just added back, online)
    const fr = F().list().map(f => on.get(f.code) || Object.assign({}, f, {on: false}));
    fr.sort((a, b) => (b.on !== false) - (a.on !== false));   // online first, then as added
    const near = lists ? lists.near : null, q = x => el.querySelector(x);
    put('id', q('.soc-id'), `${stand(me(), 'you')}<span class="idt"><b class="you">${U.esc(U.H.name || 'Researcher')}</b>${code ? `<button class="fcode" type="button" data-act="code" aria-label="Your friend code ${F().show(code)}: share it"><b>${F().show(code)}</b><span class="key v sq">${U.ic('share')}</span></button>` : ''}</span>`);
    q('.scope').classList.toggle('off', !near);
    put('bl', q('.bls'), ring(near || []));
    put('em', q('.soc-near .empty'), near ? near.length ? '' : 'Nobody nearby' : 'Offline');
    put('near', q('.soc-near .plist'), (near || []).map(c => person(c, {add: true})).join(''));
    q('.soc-fr').classList.toggle('none', !fr.length);
    put('crowd', q('.crowd'), fr.length ? '' : ['blue', 'green', 'red'].map(skin => stand({skin})).join(''));   // (nobody yet: three in the dark)
    put('fr', q('.soc-fr .plist'), fr.map(c => person(c, {fr: true, on: c.on})).join(''));
  }
  // Duel a friend: your friends, the ones here first, each a tap from a challenge that pops up on their phone; none yet: add one by code.
  // All of it in the app, through the matchmaking server. Only the website without that server falls back to its invite link (the Duel
  // page in index.html), which is played in the browser: the app never sends anyone there
  const app = () => !!window.LF_APP;
  function duelSheet() {
    const s = S();
    if (!duels()) return U.H.toast('No duels right now');
    if (!(s && s.lists)) return app() || LFOnline.url ? U.H.toast('Offline') : U.H.page('duel');
    if (!F().list().length) return addSheet();
    const sh = U.sheet(`<h2>Duel a friend</h2><ul class="plist"></ul><div class="ka2 one"><button class="key v" type="button" data-v="add">${U.ic('plus')}Add</button></div>`, {cls: 'shsh dusk soc-sh soc-duel', onClose: () => { if (dsh === me) dsh = null; }});
    const me = dsh = {close: sh.close, list: sh.el.querySelector('.plist'), html: ''};
    sh.el.addEventListener('click', e => {
      const b = e.target.closest('[data-ask],[data-v="add"]'); if (!b || b.disabled) return;
      U.H.unlock(); U.H.buzz(8); sh.close();
      if (b.dataset.ask) ask(b.dataset.ask); else addSheet();
    });
    drawDuel();
  }
  function drawDuel() {                // who is here first (free, then in a game), then the rest
    if (!dsh) return;
    const l = S() && S().lists, on = new Map((l ? l.friends.concat(l.fans) : []).map(c => [c.code, c]));
    const fr = F().list().map(f => on.get(f.code) || Object.assign({}, f, {on: false})), rank = c => c.on === false ? 2 : c.busy ? 1 : 0;
    fr.sort((a, b) => rank(a) - rank(b));
    const html = fr.map(c => person(c, {on: c.on})).join('');
    if (html !== dsh.html) { dsh.html = html; dsh.list.innerHTML = html; }
  }
  function addSheet() {
    const s = S(), code = s && s.code;
    const sh = U.sheet(`<div class="stg trio">${stand({skin: 'blue'})}${stand({skin: 'red'})}${stand(me(), 'mid')}</div><h2>Add a friend</h2>
      <input class="fc-in" id="fcIn" maxlength="9" placeholder="ABCD-2345" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="Their code" autofocus>
      <div class="ka2 one"><button class="key g" type="button" data-v="add">Add</button></div>
      ${code ? `<div class="mycode"><span><small>Your code</small><b>${F().show(code)}</b></span><button class="key v" type="button" data-v="share">${U.ic('share')}Share</button></div>` : ''}`, {cls: 'shsh dusk soc-sh soc-add'});
    const inp = sh.el.querySelector('#fcIn');
    const go = () => {
      const c = F().norm(inp.value);
      if (!F().isCode(c)) { U.H.sfx('deny'); U.H.buzz(25); inp.classList.remove('bad'); void inp.offsetWidth; inp.classList.add('bad'); return; }
      if (c === code) return U.H.toast('That’s your code');
      if (F().get(c)) return U.H.toast('Already friends');
      F().add({code: c}); U.H.sfx('claim'); U.H.toast('Friend added'); sync();
      sh.close(); render();
    };
    sh.el.querySelector('[data-v="add"]').addEventListener('click', go);
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') go(); });
    inp.addEventListener('input', () => { inp.classList.remove('bad'); const c = F().norm(inp.value).slice(0, 8); const v = c.length > 4 ? c.slice(0, 4) + '-' + c.slice(4) : c; if (v !== inp.value) inp.value = v; });
    const sb = sh.el.querySelector('[data-v="share"]'); if (sb) sb.addEventListener('click', shareCode);
  }
  function friendSheet(code) {         // a friend: their robot in the light, their code; duel them if they're here, or remove them
    const f = F().get(code); if (!f) return;
    const l = S() && S().lists, c = l && l.friends.concat(l.fans).find(x => x.code === code), can = c && duels() && !c.busy && !(out && out.code === code);
    const sh = U.sheet(`<div class="stg${c ? '' : ' off'}">${stand(c || f, 'mid')}</div><h2>${U.esc(f.name || F().show(code))}</h2><p class="fc-show">${F().show(code)}</p>
      <div class="ka2${can ? '' : ' one'}"><button class="key d" type="button" data-v="rm">Remove</button>${can ? '<button class="key g" type="button" data-v="duel">Duel</button>' : ''}</div>
      ${U.send && U.send.can() ? `<div class="ka2 one"><button class="key v" type="button" data-v="send">${U.ic('gift')}Send</button></div>` : ''}`, {mid: true, cls: 'shsh dusk soc-sh'});
    sh.el.querySelector('[data-v="rm"]').addEventListener('click', () => { if (out && out.code === code) ask(code); F().remove(code); sync(); sh.close(); render(); });
    const d = sh.el.querySelector('[data-v="duel"]'); if (d) d.addEventListener('click', () => { sh.close(); ask(code); });
    const g = sh.el.querySelector('[data-v="send"]'); if (g) g.addEventListener('click', () => { sh.close(); U.send.open(code, f.name || F().show(code)); });   // (the owner's phone: a gift)
  }
  function shareCode() {
    const code = S() && S().code; if (!code) return;
    const url = linkOf(code), text = `Add me in Bad Chemistry: ${F().show(code)}`;
    if (navigator.share) { navigator.share({title: 'Bad Chemistry', text, url}).catch(() => {}); return; }
    try { navigator.clipboard.writeText(text + ' ' + url).then(() => U.H.toast('Copied'), () => U.H.toast(F().show(code))); } catch (err) { U.H.toast(F().show(code)); }
  }
  function refresh() { drawDuel(); if (el && U.H.scr === 'social') render(); }
  return {init, render, refresh, ask, get out() { return out; }, get inv() { return inv; }};
})());
