// A Founding Tester's flag, and the card that asks about it (js/core/notes.js keeps and sends it; the look: css/notes.css).
//   In a match, bottom right: a flag. One tap keeps the moment and play goes on; it ticks for a second.
//   In their first match with it a bubble over it says what it is for (LF_CONFIG.notes.hint; the owner, 2026-12-24), from when FIGHT! has gone
//   until they tap the flag or the match is over. It takes no touches: a stroke through it is drawn. A match left within SEEN ms doesn't count.
//   Back on a menu, once everything a match pays has landed: one card for each flag (the moment as a little map, four answers, words if you
//   like), or else one question about what was just played. Closing it is an answer too: it doesn't come back.
LFUI.add('notes', (() => {
  const U = LFUI, N = LFNotes, CF = () => LF_CONFIG.notes;
  const FLAG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 21.500V3.500" fill="none" stroke="currentColor" stroke-width="2.800" stroke-linecap="round"/><path d="M7 4c4-2 6.500 2 12 0l-2.300 4.700L19 13.500c-5.500 2-8-2-12 0z" fill="currentColor" stroke="currentColor" stroke-width="1.200" stroke-linejoin="round"/></svg>';
  const SEEN = 5000;
  let key = null, tip = null, on = false, tick0 = 0, tipAt = 0, quiet = 0, card = null, look0 = 0;   // tipAt: since when this match has had the bubble
  function init() {
    key = U.el(`<button id="flagB" type="button" aria-label="Flag this moment" aria-describedby="flagH" hidden>${FLAG}${U.ic('check')}</button>`);
    tip = U.el(`<div id="flagH" hidden>${U.esc(CF().hint)}</div>`);
    document.querySelector('.hud.you').append(tip, key); key.addEventListener('click', tap);
  }
  function tap() {
    if (key.disabled) return; const n = N.flag(U.H.moment()); if (!n) return;
    U.H.buzz(15); key.classList.add('ok'); key.disabled = true; tick0 = performance.now() + 1100;
  }
  function tick(now) {                 // each frame of the arena (index.html: frame)
    const want = U.H.noting && N.on(); if (want !== on) { on = want; key.hidden = !on; if (!on) { if (tipAt && now - tipAt > SEEN) N.hinted(); tipAt = 0; } }
    // (your phrases open where it stands, and what you say pops up there)
    const say = on && N.hint() && U.H.playing && !document.querySelector('#talkP.on,.talk.you'); if (say === tip.hidden) { tip.hidden = !say; if (say && !tipAt) tipAt = now; }
    if (on && key.disabled && now > tick0) { key.classList.remove('ok'); const m = U.H.moment(); if (m && N.flags(m.id) < CF().perMatch) key.disabled = false; else tick0 = now + 500; }
  }

  // ---------- afterwards ----------
  const calm = () => U.send.calm() && !U.send.showing && !U.send.queue.length && !(U.crate && U.crate.busy);
  function look() {                    // twice a second, only on a tester's phone: is there something to ask, and a quiet moment for it?
    if (card || !N.on() || !(N.due || N.open().length) || !calm()) { quiet = 0; return; }
    if (++quiet < 3) return; quiet = 0;
    const F = N.open().slice(-CF().perMatch); if (F.length) { N.shown(); for (const n of N.open()) if (!F.includes(n)) N.answer(n, ''); return show(F, 0); }
    const n = N.ask(); if (n) show([n], 0);
  }
  const clock = s => s == null ? '' : `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  function map(d) {                    // where everything stood: yours at the bottom, and the last thing you drew
    const at = (x, y) => `left:${(x / d.W * 100).toFixed(1)}%;top:${(y / d.H * 100).toFixed(1)}%`, s = (d.drew || []).slice(-1)[0];
    const line = s ? `<svg viewBox="0 0 ${d.W} ${d.H}"><polyline points="${s.s.reduce((o, v, i) => o + (i % 2 ? ',' : ' ') + v, '')}"/></svg>` : '';
    return `<div class="nt-map" style="aspect-ratio:${d.W}/${d.H}" aria-hidden="true"><b class="bot">${d.hp[1]}</b>${(d.b || []).map(([k, own, x, y]) => `<i class="${own === 'p' ? 'you' : 'bot'}" style="${at(x, y)}">${U.H.cardIcon(k)}</i>`).join('')}${line}<b class="you">${d.hp[0]}</b></div>`;
  }
  function show(list, i) {
    const n = list[i], F = n.k === 'flag', Q = F ? null : CF().ask.find(q => q.id === n.q), opts = F ? CF().flag : Q.a;
    let pick = '', done = false;
    const end = v => { if (done) return; done = true; N.answer(n, pick, v ? box.value : ''); card = null; if (v && i + 1 < list.length) setTimeout(() => show(list, i + 1), 220); else for (const m of list.slice(i + 1)) N.answer(m, ''); };
    const sh = card = U.sheet(`<h2>${F ? `You flagged ${clock(n.d.clock)}` : U.esc(Q.text)}${list.length > 1 ? `<small>${i + 1}/${list.length}</small>` : ''}</h2>
      <div class="nt-q${F ? ' fl' : ''}">${F ? map(n.d) : ''}<div class="nt-a" role="radiogroup" aria-label="Your answer">${opts.map(o => `<button type="button" role="radio" aria-checked="false" data-a="${o.id}">${U.esc(o.text)}</button>`).join('')}</div></div>
      <textarea class="nt-w" rows="2" maxlength="${CF().words}" placeholder="Say more" aria-label="Say more"></textarea>
      <div class="ka2 one"><button class="key g" type="button" data-v="ok" disabled>Done</button></div>`, {mid: true, dismiss: false, cls: 'shsh dusk soc-sh nt-sh', onClose: () => end(false)});
    const box = sh.el.querySelector('textarea'), go = sh.el.querySelector('[data-v="ok"]'), can = () => { go.disabled = !pick && !box.value.trim(); };
    sh.el.querySelector('.nt-a').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; U.H.unlock(); U.H.buzz(6); pick = b.dataset.a; for (const o of b.parentNode.children) o.setAttribute('aria-checked', String(o === b)); can(); });
    box.addEventListener('input', can);
    box.addEventListener('focus', () => sh.el.classList.add('typing')); box.addEventListener('blur', () => sh.el.classList.remove('typing'));   // (the keyboard takes half the screen: the map steps aside)
    go.addEventListener('click', () => { U.H.unlock(); U.H.buzz(10); end(true); sh.close(); });
  }
  function start() { N.start(); if (!look0) look0 = setInterval(look, 500); }
  return {init, tick, start, look, get card() { return card && card.el; }};
})());
