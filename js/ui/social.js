// The Social tab, built of the same lit steel as the Shop (css/steel.css, css/social.css, media/social): your lab pass, with
// your robot and your friend code to share; Duel a friend (an invite link) and Practice; Quick duel, a radar with the players
// near you who have the game open (on the same Wi-Fi, or close by); and your friends, each a tap from a friendly duel. The
// lists and challenges come from the matchmaking server (js/net/online.js, LFOnline.social); friends are saved
// (js/core/friends.js). A challenge for you shows as a bar wherever you are, unless you're in a battle.
LFUI.add('social', (() => {
  const U = LFUI, F = () => LFFriends, S = () => window.LFOnline && LFOnline.social;
  const ASK_S = 30;                    // seconds a challenge of yours waits for an answer
  let el = null, bar = null, out = null, inv = null, was = {};   // out: your challenge {code, name, timer}; inv: one for you (their card); was: what each part last showed

  function init() {
    el = U.$('socS');
    el.addEventListener('click', onClick);
    bar = U.el(`<div id="askIn" class="stx" role="alertdialog" aria-live="assertive" hidden><span class="who"></span><button class="key green" type="button" data-v="1">Duel</button><button class="key grey sq" type="button" data-v="0" aria-label="Not now">${U.ic('x')}</button></div>`);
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
    s.onDuel((room, foe) => { clearOut(); hideInv(); return U.H.friendly(room, foe); });
    setInterval(sync, 1000);
    takeLink(0);
  }
  const busy = () => U.H.busy();
  function sync() {                    // the server hears who you are, who your friends are and whether you're in a battle
    const s = S(); if (!s) return;
    const p = LFProgress.pro;
    s.setMe({card: {name: U.H.name || 'Researcher', icon: p.icon, lab: LFLabs.of(p.rp).n, cele: p.cele, skin: p.skin}, friends: F().codes(), busy: busy()});
    if (inv && busy()) hideInv();
  }
  function takeLink(n) {               // an add-me link: ?friend=CODE (once your own code is known, so it's never yourself)
    let c = null;
    try { c = F().norm(new URLSearchParams(location.search).get('friend')); } catch (err) {}
    if (!F().isCode(c)) return;
    if (!S() || !S().code) { if (n < 20) setTimeout(() => takeLink(n + 1), 250); return; }
    try { const u = new URL(location.href); u.searchParams.delete('friend'); history.replaceState(null, '', u); } catch (err) {}
    if (c !== S().code && F().add({code: c})) { U.H.toast('Friend added'); sync(); }
    refresh();
  }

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
  function clearOut() { if (!out) return; clearTimeout(out.timer); out = null; render(); }
  function onAsk(m) {
    const s = S();
    if (m.t === 'asked') {
      if (busy()) return s.reply(m.from.code, false);   // (the server already thinks you're free: it hears otherwise within a second)
      inv = m.from; showInv(); U.H.sfx('stage'); U.H.buzz(20);
    } else if (m.t === 'unasked') { if (inv && inv.code === m.from) hideInv(); }
    else if (m.t === 'reply') { if (out && out.code === m.from) { U.H.toast(`${out.name}: not now`); clearOut(); } }
    else if (m.t === 'err') {
      if (out && out.code === m.to) { U.H.toast(m.e === 'busy' ? `${out.name} is busy` : m.e === 'slow' ? 'Wait a minute' : `${out.name} isn\u2019t here`); clearOut(); }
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
    else if (a === 'duel') U.H.page('duel');
    else if (a === 'add') addSheet();
    else if (a === 'code') shareCode();
  }
  // a player's robot, head and shoulders, in their colour (an older server doesn't say which: then one of the six plain ones, always the same for them)
  const skins = () => LF_CONFIG.skins, PLAIN = 6;
  const skinOf = c => skins().some(x => x.id === c.skin) ? c.skin : skins()[[...(c.code || '')].reduce((n, x) => n * 31 + x.charCodeAt(0) >>> 0, 7) % PLAIN].id;
  const bot = (c, cls = '') => `<i class="hd ${cls}"><img src="media/social/bot-${skinOf(c)}.webp?v=1" alt="" draggable="false" decoding="async"></i>`;
  const me = () => ({code: S() && S().code || '', skin: LFProgress.pro.skin});
  function person(c, o) {              // a lit plate: robot, name, lab; then its keys
    const mine = out && out.code === c.code, on = o.on !== false;
    const duel = !on ? '' : `<button class="key ${mine || c.busy ? 'grey' : 'orange'}" type="button" data-ask="${c.code}"${c.busy && !mine ? ' disabled' : ''}>${mine ? 'Cancel' : c.busy ? 'Busy' : 'Duel'}</button>`;
    const add = o.add && !F().get(c.code) ? `<button class="key blue sq" type="button" data-add="${c.code}" aria-label="Add ${U.esc(c.name)} as a friend">${U.ic('plus')}</button>` : '';
    const nm = `${bot(c)}<span class="nm"><b>${U.esc(c.name || F().show(c.code))}</b><small>${on ? `<i class="dot${c.busy ? ' busy' : ''}"></i>` : ''}${c.lab ? 'Clearance ' + c.lab : c.name ? F().show(c.code) : 'Not seen yet'}</small></span>`;
    return `<li class="prow${on ? '' : ' off'}${mine ? ' wait' : ''}">${o.fr ? `<button class="who" type="button" data-fr="${c.code}">${nm}</button>` : `<span class="who">${nm}</span>`}${add}${duel}</li>`;
  }
  // where the players near you show up on the radar: eight places round you, each keeps theirs while they're there
  const SPOT = [[-58, .66], [38, .72], [128, .62], [-142, .72], [84, .74], [-100, .72], [-12, .74], [172, .68]];
  function blips(near) {
    const free = SPOT.map((_, i) => i), at = {};
    return near.slice(0, SPOT.length).map(c => {
      const w = [...c.code].reduce((n, x) => n * 33 + x.charCodeAt(0) >>> 0, 5) % SPOT.length; let i = w; while (!free.includes(i)) i = (i + 1) % SPOT.length;
      free.splice(free.indexOf(i), 1); const [a, r] = SPOT[i], t = a * Math.PI / 180;
      return `<span class="bl${c.busy ? ' busy' : ''}" style="left:${(50 + Math.sin(t) * r * 50).toFixed(1)}%;top:${(50 - Math.cos(t) * r * 50).toFixed(1)}%">${bot(c)}</span>`;
    }).join('');
  }
  const poster = (act, pic, name) => `<button class="mk" type="button" data-act="${act}"><img class="mk-a" src="media/social/${pic}.webp?v=1" alt="" draggable="false" decoding="async"><b class="nm">${name}</b></button>`;
  const frame = () => `<div class="pbody"><div class="wl"><h1 class="hid">Social</h1>
      <section class="soc-id" aria-label="You"></section>
      <section class="soc-acts g2">${poster('duel', 'p-duel', 'Duel a friend')}${poster('practice', 'p-practice', 'Practice')}</section>
      <section class="soc-near" aria-label="Quick duel"><h2 class="bm c">Quick duel</h2><div class="scope"><i class="swp"></i><span class="bls"></span><p class="empty"></p></div><ul class="plist"></ul></section>
      <section class="soc-fr" aria-label="Friends"><h2 class="bm v">Friends</h2><button class="key blue fadd" type="button" data-act="add">${U.ic('plus')}Add</button><ul class="plist"></ul></section>
    </div></div>`;
  function put(k, box, html) { if (was[k] === html) return; was[k] = html; box.innerHTML = html; }   // only what changed is drawn again
  function render() {
    if (!el) return;
    const s = S(), lists = s && s.lists, code = s && s.code;
    if (!el.firstElementChild) { el.classList.add('stl'); el.innerHTML = frame(); was = {}; }
    const on = new Map((lists ? lists.friends.concat(lists.fans) : []).map(c => [c.code, c]));   // (fans: just added back, online)
    const fr = F().list().map(f => on.get(f.code) || Object.assign({}, f, {on: false}));
    fr.sort((a, b) => (b.on !== false) - (a.on !== false));   // online first, then as added
    const near = lists ? lists.near : null, q = x => el.querySelector(x);
    put('id', q('.soc-id'), `<div class="idc"><span class="ph">${bot(me())}</span><b class="you">${U.esc(U.H.name || 'Researcher')}</b>${code ? `<button class="fcode" type="button" data-act="code" aria-label="Your friend code ${F().show(code)}: share it"><b>${F().show(code)}</b><span class="key blue sq">${U.ic('share')}</span></button>` : ''}</div>`);
    q('.scope').classList.toggle('off', !near);
    put('bl', q('.bls'), (near ? blips(near) : '') + `<span class="bl you">${bot(me())}</span>`);
    put('em', q('.soc-near .empty'), near ? near.length ? '' : 'Nobody nearby' : 'Offline');
    put('near', q('.soc-near .plist'), (near || []).map(c => person(c, {add: true})).join(''));
    put('fr', q('.soc-fr .plist'), fr.map(c => person(c, {fr: true, on: c.on})).join(''));
  }
  function addSheet() {
    const s = S(), code = s && s.code;
    const sh = U.sheet(`<span class="sa v"><span class="st trio">${bot({skin: 'blue'})}${bot({skin: 'red'})}${bot(me(), 'mid')}</span></span><h2>Add a friend</h2>
      <input class="fc-in" id="fcIn" maxlength="9" placeholder="ABCD-2345" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="done" aria-label="Their code" autofocus>
      <div class="ka2 one"><button class="key green" type="button" data-v="add">Add</button></div>
      ${code ? `<div class="mycode"><span><small>Your code</small><b>${F().show(code)}</b></span><button class="key blue" type="button" data-v="share">${U.ic('share')}Share</button></div>` : ''}`, {cls: 'shsh soc-sh soc-add'});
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
    const l = S() && S().lists, c = l && l.friends.concat(l.fans).find(x => x.code === code), can = c && !c.busy && !(out && out.code === code);
    const sh = U.sheet(`<span class="sa ${c ? 'g' : 'c'}"><span class="st">${bot(c || f, 'solo')}</span></span><h2>${U.esc(f.name || F().show(code))}</h2><p class="fc-show">${F().show(code)}</p>
      <div class="ka2${can ? '' : ' one'}"><button class="key grey" type="button" data-v="rm">Remove</button>${can ? '<button class="key orange" type="button" data-v="duel">Duel</button>' : ''}</div>`, {mid: true, cls: 'shsh soc-sh'});
    sh.el.querySelector('[data-v="rm"]').addEventListener('click', () => { if (out && out.code === code) ask(code); F().remove(code); sync(); sh.close(); render(); });
    const d = sh.el.querySelector('[data-v="duel"]'); if (d) d.addEventListener('click', () => { sh.close(); ask(code); });
  }
  function shareCode() {
    const code = S() && S().code; if (!code) return;
    const url = U.H.site() + '?friend=' + code, text = `Add me in Bad Chemistry: ${F().show(code)}`;
    if (navigator.share) { navigator.share({title: 'Bad Chemistry', text, url}).catch(() => {}); return; }
    try { navigator.clipboard.writeText(text + ' ' + url).then(() => U.H.toast('Copied'), () => U.H.toast(F().show(code))); } catch (err) { U.H.toast(F().show(code)); }
  }
  function refresh() { if (el && U.H.scr === 'social') render(); }
  return {init, render, refresh, ask, get out() { return out; }, get inv() { return inv; }};
})());
