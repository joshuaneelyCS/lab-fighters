// The Sandbox: a ready arena. Its tab goes straight into it (index.html: sandbox()), with every card, on either half: what you
// draw on the far half is made for the other side. One options menu in its top right sets the bot (off, easy or hard), the
// cooldowns (normal, fast or none), whether things run out of time (Lifetime: off, what you set down stays, so you can set
// things up), the bot's level (so its health), its cards' level (or yours), and the damage numbers and the list of hits on or off; those
// choices are kept for next time (localStorage 'lf.sandbox'). Nobody gets knocked out and nothing is
// won or lost. Its page only shows for a moment, as a swipe carries you into the arena.
LFUI.add('sandbox', (() => {
  const U = LFUI, KEY = 'lf.sandbox', BOTS = ['off', 'easy', 'hard'], CDS = ['normal', 'fast', 'none'], TOGS = ['nums', 'list', 'life'], CARDTOP = 99;   // (CARDTOP: as high as its cards go here)
  let cfg = null;
  function load() {                    // an easy bot and fast cooldowns, unless you chose otherwise
    const d = {bot: 'easy', cd: 'fast'};
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (s && typeof s === 'object') {
        if (BOTS.includes(s.bot)) d.bot = s.bot;
        if (CDS.includes(s.cd)) d.cd = s.cd;
        if (s.lv >= 1 && s.lv <= 99) d.lv = s.lv | 0;   // (none: your own level)
        if (s.cards >= 1 && s.cards <= CARDTOP) d.cards = s.cards | 0;   // (none: your own cards' levels)
        for (const k of TOGS) if (typeof s[k] === 'boolean') d[k] = s[k];   // (none: on)
      }
    } catch (err) {}
    return d;
  }
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(cfg)); } catch (err) {} };
  function init() { cfg = load(); render(); }
  function render() {
    const el = U.$('sbS'); if (!el || el.firstChild) return;
    el.innerHTML = `<div class="sb-peek" aria-hidden="true"><b>Sandbox</b></div>`;
  }
  return {
    init, render, BOTS, CDS, CARDTOP,
    get cfg() { return cfg || (cfg = load()); },
    set(k, v) { const c = this.cfg; if (TOGS.includes(k) ? typeof v === 'boolean' : k === 'lv' ? v >= 1 && v <= 99 : k === 'cards' ? v >= 0 && v <= CARDTOP : (k === 'bot' ? BOTS : CDS).includes(v)) { c[k] = k === 'lv' || k === 'cards' ? v | 0 : v; keep(); } }
  };
})());
