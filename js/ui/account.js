// Your account's screens (js/net/account.js does the work; few words, as everywhere):
//   the row under Sound on your profile: whether your game is saved; a tap opens the account sheet
//   the account sheet: Sign in with Apple (in the iPhone app), a code to bring another phone in, or one to come in with; sign
//   out, delete
//   "Have an account?" on Home until training's first match is won: the way back in on a new phone
//   choose(mine, theirs): two phones were both played on: which game to keep
LFUI.add('account', (() => {
  const U = LFUI, A = () => window.LFAccount;
  const CLOUD = '<svg class="ac-ic" viewBox="0 0 24 24" aria-hidden="true"><path d="M7 18.500a4.500 4.500 0 0 1-.6-8.960 6 6 0 0 1 11.600 1.260A3.900 3.900 0 0 1 17.500 18.500z"/><path class="tk" d="m9.200 13.600 2.100 2.100 3.800-4.200"/></svg>';
  const APPLE = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16.700 12.700c0-2.200 1.800-3.300 1.900-3.300-1-1.500-2.600-1.700-3.200-1.700-1.300-.1-2.600.8-3.300.8s-1.700-.8-2.800-.8c-1.500 0-2.800.8-3.600 2.100-1.500 2.600-.4 6.500 1.100 8.700.7 1 1.600 2.200 2.700 2.200 1.100 0 1.500-.7 2.800-.7s1.700.7 2.800.7c1.200 0 1.900-1.100 2.600-2.100.8-1.200 1.200-2.400 1.200-2.400-.1-.1-2.200-.9-2.200-3.500zM14.600 6.300c.6-.7 1-1.700.9-2.700-.9 0-1.900.6-2.500 1.300-.6.6-1.100 1.600-.9 2.600 1 .1 1.900-.5 2.500-1.200z"/></svg>';
  let pill = null, sheet = null;

  const word = () => { const i = A().info; return i.state === 'saved' ? 'Saved' : i.state === 'saving' ? 'Saving' : i.state === 'choose' ? 'Choose' : i.state === 'update' ? 'Update the game' : i.state === 'offline' ? 'Offline' : i.on ? 'Saving' : 'Not saved yet'; };
  const row = () => A() && A().can ? `<button type="button" class="pf-snd pf-ac" data-act="account"><span>Account</span><em data-acst class="${A().info.state}">${CLOUD}<b>${word()}</b></em></button>` : '';
  function wire(box) { const b = box.querySelector('[data-act="account"]'); if (b) b.addEventListener('click', () => { U.H.sfx('tick'); open(); }); }
  function show() {                   // wherever the word for how it's going is on screen
    for (const e of document.querySelectorAll('[data-acst]')) { e.className = A().info.state; U.setText(e.querySelector('b'), word()); }
  }

  // ---------- the sheet ----------
  function open() {
    if (sheet) return sheet;
    const i = A().info, fresh = A().blank;   // fresh: a phone with no game on it yet
    sheet = U.sheet(`<div class="ac"><span class="pf-hero"><img src="media/social/bot-${U.bust()}.webp?v=2" alt="" draggable="false"></span><h2>Account</h2>
      ${fresh ? '' : `<p class="ac-st"><em data-acst class="${i.state}">${CLOUD}<b>${word()}</b></em></p>`}
      <div class="acts ac-main">
        ${!A().hasApple ? '' : i.apple ? `<p class="ac-in">${APPLE}<span>Signed in with Apple</span></p>` : `<button class="ac-apple" type="button" data-a="apple">${APPLE}<span>Sign in with Apple</span></button>`}
        ${fresh ? '' : '<button class="pbtn orange" type="button" data-a="code">Move to another phone</button>'}
        <button class="pbtn glass" type="button" data-a="join">Enter a code</button>
      </div>
      ${fresh ? '' : `<div class="ac-low">${i.apple ? '<button type="button" data-a="out">Sign out</button>' : ''}<button type="button" data-a="delete">Delete account</button></div>`}
    </div>`, {cls: 'acsh', onClose: () => { sheet = null; }});
    const s = sheet;
    s.el.addEventListener('click', async e => {
      const b = e.target.closest('[data-a]'); if (!b || b.disabled) return;
      const a = b.dataset.a; U.H.sfx('tick'); U.H.buzz(8);
      if (a === 'join') return typed(s);
      if (a === 'out' && !await U.confirm({title: 'Sign out?', text: 'Your game stays in your account.', yes: 'Sign out'})) return;
      if (a === 'delete' && !await U.confirm({title: 'Delete account?', text: 'Your game will be gone for good.', yes: 'Delete'})) return;
      b.disabled = true; s.el.classList.add('wait');
      const r = await (a === 'code' ? A().code() : a === 'apple' ? A().apple() : a === 'out' ? A().out() : A().remove());
      b.disabled = false; s.el.classList.remove('wait');
      if (a === 'code' && r && r.code) return shown(s, r);
      if (r === 'ok') { if (a === 'apple') { s.close(); U.H.sfx('claim'); U.H.toast('Signed in'); } return; }
      if (r === 'cancelled') return;
      U.H.sfx('deny'); U.H.toast(r === 'offline' ? 'No connection' : r === 'linked' ? 'This account has another Apple ID' : 'Didn’t work. Try again');
    });
    return s;
  }
  const main = s => s.el.querySelector('.ac');
  function shown(s, c) {              // a code, for the other phone to type
    const low = s.el.querySelector('.ac-low'); if (low) low.remove();
    main(s).innerHTML = `<h2>Your code</h2><output class="ac-code" aria-label="${c.code.split('').join(' ')}">${c.code.slice(0, 4)}<i>-</i>${c.code.slice(4)}</output><p class="ac-left"></p>`;
    const el = s.el.querySelector('.ac-left'), tick = () => {
      if (!el.isConnected) return clearInterval(t);
      const n = Math.max(0, Math.ceil((c.until - Date.now()) / 60000)); U.setText(el, n ? `Type it on the other phone. ${n} min left` : 'Too late: get a new one');
    }, t = setInterval(tick, 5000); tick();
  }
  function typed(s) {                 // a code read off the other phone
    main(s).innerHTML = '<h2>Enter a code</h2><input class="ac-code" maxlength="11" autocomplete="off" autocapitalize="characters" autocorrect="off" spellcheck="false" enterkeyhint="go" inputmode="text" aria-label="The code from your other phone" placeholder="ABCD-2345"><p class="ac-left">On the other phone: your profile, Account, Move to another phone</p><div class="acts"><button class="pbtn orange" type="button" disabled>Load my game</button></div>';
    const inp = main(s).querySelector('input'), go = main(s).querySelector('button'), norm = () => inp.value.toUpperCase().replace(/[^0-9A-Z]/g, '').slice(0, 8);
    inp.addEventListener('input', () => { const v = norm(), w = v.length > 4 ? v.slice(0, 4) + '-' + v.slice(4) : v; if (inp.value !== w) inp.value = w; go.disabled = v.length !== 8; });
    const run = async () => {
      if (norm().length !== 8 || go.disabled) return;
      go.disabled = true; s.el.classList.add('wait');
      const r = await A().join(norm());
      s.el.classList.remove('wait'); go.disabled = false;
      if (r === 'ok') return s.close();
      U.H.sfx('deny'); U.H.buzz(25); U.H.toast(r === 'code' ? 'That code doesn’t work' : 'No connection');
    };
    go.addEventListener('click', run); inp.addEventListener('keydown', e => { if (e.key === 'Enter') run(); });
    setTimeout(() => inp.focus(), 60);
  }

  // ---------- which game? ----------
  function choose(mine, theirs) {
    return new Promise(res => {
      const card = (k, g, where) => `<button class="ac-g" type="button" role="radio" aria-checked="false" data-g="${k}"><small>${where}</small><i class="ac-bot"><img src="media/social/bot-${U.bust(g.skin || 'classic')}.webp?v=2" alt="" draggable="false"></i>
        <b>${U.esc(g.name)}</b><span>Level ${U.fmt(g.level)}</span><span>Clearance ${g.lab}</span><span>${U.fmt(g.matches)} battles</span><span class="m">${U.ic('coin')}${U.short(g.coins)}</span></button>`;
      const s = U.sheet(`<div class="ac"><h2>Which game?</h2><div class="ac-two" role="radiogroup" aria-label="Which game to keep">${card('mine', mine, 'This phone')}${card('theirs', theirs, `Account · ${U.timeAgo(theirs.t)}`)}</div>
        <div class="acts"><button class="pbtn orange" type="button" data-v="keep" disabled>Keep this one</button></div></div>`, {x: false, dismiss: false, cls: 'acsh', onClose: v => res(v || 'again')});
      let pick = null; const go = s.el.querySelector('[data-v]');
      s.el.addEventListener('click', e => {
        const g = e.target.closest('[data-g]');
        if (g) { pick = g.dataset.g; for (const x of s.el.querySelectorAll('[data-g]')) x.setAttribute('aria-checked', String(x === g)); go.disabled = false; U.H.sfx('tick'); U.H.buzz(6); return; }
        if (e.target.closest('[data-v]') && pick) { U.H.sfx('claim'); s.close(pick); }
      });
    }).then(v => v === 'again' ? choose(mine, theirs) : v);   // (Escape: it has to be one of them)
  }

  // ---------- the way back in, for someone who hasn't started ----------
  function tickPill() {
    const H = U.H, a = A(), S = LFUI.spec && LFUI.spec.state, wheel = !!S && S.first && !S.picked && !document.querySelector('.sh');   // (a new player's wheel is the first thing on Home: it is over that too)
    const want = a.can && a.blank && !a.info.on && (wheel || !U.busy()) && H.scr === 'home' && !(window.LFIntro && LFIntro.on) && !(LFUI.guide && LFUI.guide.flying);
    if (pill.hidden === want) pill.hidden = !want;
  }
  function init() {
    if (!A() || !A().can) return;
    A().on(show);
    const n = A().said; if (n) (window.LFIntro ? LFIntro.done : Promise.resolve()).then(() => setTimeout(() => U.H.toast(n.trim() ? `Welcome back, ${n.trim()}` : 'Welcome back'), 1400));
    if (!A().blank) return;
    pill = U.el('<button id="acIn" type="button" hidden>Have an account?</button>');
    pill.addEventListener('click', () => { U.H.unlock(); U.H.buzz(8); open(); });
    document.body.appendChild(pill);
    const t = setInterval(() => { if (!A().blank) { clearInterval(t); pill.remove(); } else tickPill(); }, 400);
  }
  return {init, open, row, wire, choose};
})());
