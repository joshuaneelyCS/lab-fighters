// The Sandbox: a ready arena. Its tab goes straight into it (index.html: sandbox()), with every card, on either half: what you
// draw on the far half is made for the other side. Its top bar sets the bot (off, easy or hard) and the cooldowns (normal,
// fast or none), and its health bar the bot's level (so its health); those choices are kept for next time (localStorage 'lf.sandbox'). Nobody gets knocked out and nothing is
// won or lost. Its page only shows for a moment, as a swipe carries you into the arena.
LFUI.add('sandbox', (() => {
  const U = LFUI, KEY = 'lf.sandbox', BOTS = ['off', 'easy', 'hard'], CDS = ['normal', 'fast', 'none'];
  let cfg = null;
  function load() {                    // an easy bot and fast cooldowns, unless you chose otherwise
    const d = {bot: 'easy', cd: 'fast'};
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (s && typeof s === 'object') {
        if (BOTS.includes(s.bot)) d.bot = s.bot;
        if (CDS.includes(s.cd)) d.cd = s.cd;
        if (s.lv >= 1 && s.lv <= 99) d.lv = s.lv | 0;   // (none: your own level)
      }
    } catch (err) {}
    return d;
  }
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(cfg)); } catch (err) {} };
  function init() { cfg = load(); render(); }
  function render() {
    const el = U.$('sbS'); if (!el || el.firstChild) return;
    el.innerHTML = `<div class="sb-peek" aria-hidden="true">${U.ic('sandbox')}<b>Sandbox</b></div>`;
  }
  return {
    init, render, BOTS, CDS,
    get cfg() { return cfg || (cfg = load()); },
    set(k, v) { const c = this.cfg; if (k === 'lv' ? v >= 1 && v <= 99 : (k === 'bot' ? BOTS : CDS).includes(v)) { c[k] = k === 'lv' ? v | 0 : v; keep(); } }
  };
})());
