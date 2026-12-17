// Phrases: in a match against someone else (ranked, and every duel) a speech bubble at the bottom left opens six things to say
// (LF_CONFIG.talk). The one you tap pops up in a bubble by your robot, and by your robot on the other player's screen, where you are
// the one at the far end. Not in practice, training or the Sandbox: there's nobody there to hear it.
// Only its id travels, in your presence beside the duel itself (index.html: sayOut, sayIn), so nobody can send words of their own, and
// an app that doesn't know a phrase, or phrases at all, just shows nothing.
// A ranked bot has the same manners (nothing on screen says who is a bot): now and then it wishes you luck, and it often answers.
// The look: css/talk.css.
LFUI.add('talk', (() => {
  const U = LFUI, CF = () => LF_CONFIG.talk, T = () => U.H.talk;
  let key = null, tray = null, on = false, match = null, rest = 0, due = null;   // rest: when you may speak again; due: what the bot is about to say {at, id}
  const pops = {p: null, b: null};       // the bubble by each robot: {el, t}
  const of = id => CF().say.find(s => s.id === id);
  const rnd = ([a, b]) => a + Math.random() * (b - a);

  function init() {
    const foot = document.querySelector('.hud.you');
    key = U.el('<button id="talkB" type="button" aria-label="Say something" aria-expanded="false" aria-controls="talkP" hidden><svg aria-hidden="true"><use href="#i-talk"/></svg></button>');
    tray = U.el(`<div id="talkP" role="group" aria-label="Say something" inert hidden>${CF().say.map(s => `<button type="button" data-say="${s.id}">${U.esc(s.text)}</button>`).join('')}</div>`);
    foot.append(tray, key);
    key.addEventListener('click', () => open(!isOpen()));
    tray.addEventListener('click', e => { const b = e.target.closest('[data-say]'); if (b && isOpen()) say(b.dataset.say); });
    // a touch anywhere else puts the phrases away, and still does what it does: a stroke on the arena is drawn
    addEventListener('pointerdown', e => { if (isOpen() && !tray.contains(e.target) && !key.contains(e.target)) open(false); }, {capture: true, passive: true});
  }
  const isOpen = () => key.getAttribute('aria-expanded') === 'true';
  function open(v) {                     // (the tray stays drawn while it's away: only its opacity and size change, so opening it mid-match paints nothing)
    if (v === isOpen() || v && (!on || key.disabled)) return;
    key.setAttribute('aria-expanded', String(v)); tray.classList.toggle('on', v); tray.inert = !v;
  }
  function say(id) {
    if (!on || key.disabled || !of(id)) return false;
    open(false);
    key.disabled = true; rest = performance.now() + CF().gap * 1000;
    T().out(id); pop('p', id); U.H.buzz(8);
    if (T().bot && Math.random() < CF().bot.back) due = {at: performance.now() + rnd(CF().bot.wait) * 1000, id: pick(of(id).back)};
    return true;
  }
  const pick = L => L[Math.floor(Math.random() * L.length)];
  function hear(id) {                    // the other player said something
    if (!on || !of(id)) return false;
    pop('b', id); U.H.buzz(12);
    return true;
  }
  function pop(s, id) {                  // a bubble by that side's robot; a newer one takes the place of the last
    drop(s);
    const el = U.el(`<div class="talk ${s === 'p' ? 'you' : 'bot'}"${s === 'b' ? ' role="status"' : ''}><b>${U.esc(of(id).text)}</b></div>`);
    U.$('arena').appendChild(el);
    const at = T().at(s, el.offsetHeight), w = el.offsetWidth;
    if (!at) { el.remove(); return; }
    if (at.w && w > at.w) el.style.scale = (at.w / w).toFixed(3);   // (the narrowest phones)
    el.classList.toggle('under', !!at.under);
    el.style.left = Math.round(at.x) + 'px'; el.style.top = Math.round(at.y) + 'px';
    const me = pops[s] = {el, id, t: setTimeout(() => { el.classList.add('out'); me.t = setTimeout(() => { if (pops[s] === me) drop(s); }, 220); }, CF().stay * 1000)};
  }
  function drop(s) { const o = pops[s]; if (!o) return; clearTimeout(o.t); o.el.remove(); pops[s] = null; }
  function quiet() { open(false); drop('p'); drop('b'); due = null; }

  function tick(now) {                   // each frame (index.html: frame)
    const t = T(), want = t.on;
    if (want !== on) { on = want; key.hidden = tray.hidden = !on; if (!on) { quiet(); match = null; } }
    if (!on) return;
    if (t.match !== match) {             // a new match: nothing left over from the last
      match = t.match; quiet(); rest = 0;
      if (t.bot && Math.random() < CF().bot.hello) due = {at: now + rnd(CF().bot.hi) * 1000, id: 'luck'};
    }
    if (key.disabled && now >= rest) key.disabled = false;
    if (due && now >= due.at) { const id = due.id; due = null; if (t.bot) hear(id); }
  }
  return {init, tick, say, hear, open, get on() { return on; }, get isOpen() { return isOpen(); }, get due() { return due; },
    get shown() { return {p: pops.p && pops.p.id, b: pops.b && pops.b.id}; }};
})());
