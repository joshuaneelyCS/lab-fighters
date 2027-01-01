// The two keys at the top right of Home (#homeKeys, css/homekeys.css), level with your researcher badge:
//   News       everything new in the game, its events and its offers, in one list (LF_CONFIG.news): a picture, what kind it is and its name;
//              a tap goes to the thing itself (a look: its tab in Customize, or your profile on a phone that can't draw that). A light on the key till you have looked (remembered on this phone).
//   Settings   the sound, and your account. A tester's also sends the crash record (js/core/notes.js).
LFUI.add('news', (() => {
  const U = LFUI, KEY = 'lf_news', TAG = {new: 'New', event: 'Event', offer: 'Offer'};
  let box = null, was = '', open_ = null;
  const list = () => LF_CONFIG.news.filter(n => !n.card || U.H.CRAFT.includes(n.card) && LFLabs.here(n.card));
  const seen = () => { try { return JSON.parse(localStorage.getItem(KEY)) || []; } catch (err) { return []; } };
  const fresh = () => { const s = seen(); return list().some(n => !s.includes(n.id)); };
  function init() {
    box = U.$('homeKeys'); box.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (!b) return; U.H.unlock(); U.H.buzz(8); if (b.dataset.act === 'news') open(); else U.settings.open(); });
    refresh();
  }
  function refresh() {
    const n = fresh(), html = `<button class="hk-n" type="button" data-act="news" aria-label="News${n ? ': something new' : ''}">${U.ic('news')}<b>News</b>${n ? '<i></i>' : ''}</button><button class="hk-s" type="button" data-act="settings" aria-label="Settings">${U.ic('gear')}</button>`;
    if (html !== was) box.innerHTML = was = html;
  }
  function pic(n) { return n.card ? U.cdi(n.card, 'own') : `<img src="${n.pic}" alt="" draggable="false">`; }
  function go(n) {                                                // to the thing itself
    if (n.card && !n.to) U.H.openCard(n.card); else if (n.look) { U.station.refresh(); setTimeout(() => { if (!U.station.open(n.look)) U.profile.open(); }, 320); } else if (n.to === 'gifts') setTimeout(() => U.daily.open(), 320); else if (n.to === 'clearances') setTimeout(() => U.exhibits.open(), 320); else U.H.page(n.to);
  }
  function open() {
    if (open_) return open_;
    const old = seen(), l = list();
    const s = open_ = U.sheet(`<h2>News</h2><div class="nw">${l.map(n => `<button type="button" class="nw-r ${n.tag}" data-n="${n.id}"><span class="nw-p">${pic(n)}</span><span class="nw-t"><em>${TAG[n.tag]}</em><b>${U.esc(n.name)}</b></span>${old.includes(n.id) ? '' : '<i class="nw-d" aria-label="Not seen yet"></i>'}${U.ic('arr')}</button>`).join('')}</div>`, {mid: true, cls: 'nwsh', onClose: () => { open_ = null; }});
    try { localStorage.setItem(KEY, JSON.stringify(l.map(n => n.id))); } catch (err) {}
    refresh();
    s.el.querySelector('.nw').addEventListener('click', e => {
      const b = e.target.closest('[data-n]'), n = b && l.find(x => x.id === b.dataset.n); if (!n) return;
      U.H.sfx('tick'); U.H.buzz(8); s.close(); go(n);
    });
    return s;
  }
  return {init, refresh, open, fresh, list};
})());

LFUI.add('settings', (() => {
  const U = LFUI;
  const sound = () => `<button type="button" class="pf-snd" data-act="snd" aria-pressed="${!U.H.muted}"><span>Sound</span><i aria-hidden="true"></i></button>`;
  function wire(box) {                                            // (the same switch is on your profile)
    box.querySelector('[data-act="snd"]').addEventListener('click', e => {
      const on = U.H.muted; U.H.setMuted(!on); e.currentTarget.setAttribute('aria-pressed', String(on));      // (it was off: turning it on)
      if (on) U.H.sfx('tick');
    });
  }
  function open() {
    const s = U.sheet(`<h2>Settings</h2><div class="nw">${sound()}${U.account ? U.account.row() : ''}${window.LFNotes && LFNotes.on() ? '<button type="button" class="pf-snd" data-act="crash"><span>Send crash record</span></button>' : ''}</div>`, {mid: true, cls: 'stsh'});   // (testers only)
    const cr = s.el.querySelector('[data-act="crash"]'); if (cr) cr.addEventListener('click', () => { if (cr.disabled || !LFNotes.crash()) return; cr.disabled = true; cr.querySelector('span').textContent = 'Thank you'; U.H.sfx('tick'); });
    wire(s.el); if (U.account) U.account.wire(s.el);
    return s;
  }
  return {open, sound, wire};
})());
