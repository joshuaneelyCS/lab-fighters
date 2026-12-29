// The Sandbox: a ready arena. Its tab goes straight into it (index.html: sandbox()), with every card, on either half: what you
// draw on the far half is made for the other side. One options menu in its top right sets the bot (off, easy or hard), the
// cooldowns (normal, fast or none), whether things run out of time (Lifetime: off, what you set down stays, so you can set
// things up), the bot's level and yours (and so the health of each), its cards' level (or yours), your own cards' level (or as you have them: nothing you own
// changes), and the damage numbers and the list of hits on or off; those choices are kept for next time (localStorage 'lf.sandbox'). Nobody gets knocked out and nothing is
// won or lost. It has its own eight slots: a tap on one puts any construct there is in it. Its page only shows for a moment, as a swipe carries you into the arena.
LFUI.add('sandbox', (() => {
  const U = LFUI, KEY = 'lf.sandbox', BOTS = ['off', 'easy', 'hard'], CDS = ['normal', 'fast', 'none'], TOGS = ['nums', 'list', 'life'], CARDS = ['cards', 'mine'], CARDTOP = 99, OWN = {me: 99};   // (OWN: your level there, with the most it can be; none: your own)
  // (CARDS: the bot's and yours; CARDTOP: as high as they go here)
  let cfg = null;
  function load() {                    // an easy bot and fast cooldowns, unless you chose otherwise
    const d = {bot: 'easy', cd: 'fast'};
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (s && typeof s === 'object') {
        if (BOTS.includes(s.bot)) d.bot = s.bot;
        if (CDS.includes(s.cd)) d.cd = s.cd;
        if (s.lv >= 1 && s.lv <= 99) d.lv = s.lv | 0;   // (none: your own level)
        for (const k of CARDS) if (s[k] >= 1 && s[k] <= CARDTOP) d[k] = s[k] | 0;   // (none: the bot's cards as high as yours, yours as you have them)
        for (const k in OWN) if (s[k] >= 1 && s[k] <= OWN[k]) d[k] = s[k] | 0;
        for (const k of TOGS) if (typeof s[k] === 'boolean') d[k] = s[k];   // (none: on)
        if (Array.isArray(s.deck)) d.deck = LFSlots.clean(s.deck);   // (its own eight slots; none: yours)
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
    set(k, v) { const c = this.cfg; if (k === 'deck') { c.deck = LFSlots.clean(v); keep(); return; } if (TOGS.includes(k) ? typeof v === 'boolean' : k === 'lv' ? v >= 1 && v <= 99 : CARDS.includes(k) ? v >= 0 && v <= CARDTOP : OWN[k] ? v >= 0 && v <= OWN[k] : (k === 'bot' ? BOTS : CDS).includes(v)) { c[k] = k === 'lv' || OWN[k] || CARDS.includes(k) ? v | 0 : v; keep(); } }
  };
})());
