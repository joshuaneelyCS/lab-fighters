// The Sandbox: try any card and see how the cards play together. Pick the cards you can draw, the cards the bot may use
// and how sharp it is (or switch it off: a target that stands still), then Start. Nobody gets knocked out and nothing
// is won or lost: no Research Points, no coins. The choices are kept for next time (localStorage 'lf.sandbox').
LFUI.add('sandbox', (() => {
  const U = LFUI, KEY = 'lf.sandbox';
  const NAME = {spear: 'Star', wall: 'Wall', ball: 'Bomb', crawler: 'Crawler', hand: 'Hand', laser: 'Laser', mirror: 'Mirror', bear: 'Bearer', battery: 'Battery'};
  const DRAW = {spear: '^', wall: '—', ball: 'O', crawler: 'X', hand: 'U', laser: 'L', mirror: 'M', bear: 'W', battery: 'Z'};   // how to draw it
  const BOT = ['spear', 'wall', 'ball', 'crawler', 'hand', 'laser', 'mirror', 'bear'];   // the cards the bot knows how to play (not the battery)
  const LEVELS = [['off', 'Off'], ['easy', 'Easy'], ['hard', 'Hard']];
  let el = null, body = null, cfg = null;
  function load() {                    // every card yours; the bot with stars and walls, easy
    const H = U.H, d = {you: {}, foe: {}, bot: 'easy', fast: false};
    for (const k of H.CRAFT) { d.you[k] = true; d.foe[k] = k === 'spear' || k === 'wall'; }
    try {
      const s = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (s && typeof s === 'object') {
        for (const k of H.CRAFT) { if (s.you && k in s.you) d.you[k] = !!s.you[k]; if (s.foe && k in s.foe) d.foe[k] = !!s.foe[k]; }
        if (LEVELS.some(l => l[0] === s.bot)) d.bot = s.bot;
        d.fast = !!s.fast;
      }
    } catch (err) {}
    return d;
  }
  const keep = () => { try { localStorage.setItem(KEY, JSON.stringify(cfg)); } catch (err) {} };
  function init() {
    el = U.$('sbS');
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-you],[data-foe],[data-bot],[data-fast],[data-go]'); if (!b || b.disabled) return;
      const H = U.H; H.unlock(); H.buzz(6);
      if (b.dataset.go != null) {
        if (!H.CRAFT.some(k => cfg.you[k])) { H.sfx('deny'); return H.toast('Pick at least one card'); }
        return H.sandbox(cfg);
      }
      if (b.dataset.you) cfg.you[b.dataset.you] = !cfg.you[b.dataset.you];
      else if (b.dataset.foe) cfg.foe[b.dataset.foe] = !cfg.foe[b.dataset.foe];
      else if (b.dataset.bot) cfg.bot = b.dataset.bot;
      else cfg.fast = !cfg.fast;
      keep(); render();
    });
  }
  const card = (side, k, on, dis) => `<button class="sbc" type="button" data-${side}="${k}" aria-pressed="${!!on}"${dis ? ' disabled' : ''} aria-label="${U.esc(U.H.CARDS[k].name)}, draw ${DRAW[k] === '—' ? 'a swipe' : DRAW[k]}">` +
    `${U.H.cardIcon(k)}<b>${NAME[k]}</b><span class="gl" aria-hidden="true">${DRAW[k]}</span><span class="ok" aria-hidden="true">${U.ic('check')}</span></button>`;
  function render() {
    if (!el) return;
    if (!cfg) cfg = load();
    const H = U.H, off = cfg.bot === 'off', top = body ? body.scrollTop : 0;
    el.innerHTML = `<div class="phead"><h1>Sandbox</h1></div>
      <div class="pbody" id="sbB">
        <section class="panel"><h2>You</h2><div class="sb-grid">${H.CRAFT.map(k => card('you', k, cfg.you[k])).join('')}</div>
          <button class="sb-sw" type="button" data-fast role="switch" aria-checked="${cfg.fast}"><span>Fast cooldowns</span><i aria-hidden="true"></i></button></section>
        <section class="panel"><h2>Bot</h2><div class="seg" role="group" aria-label="Bot">${LEVELS.map(([v, t]) => `<button type="button" data-bot="${v}" aria-pressed="${cfg.bot === v}">${t}</button>`).join('')}</div>
          <div class="sb-grid bot${off ? ' dim' : ''}">${BOT.map(k => card('foe', k, cfg.foe[k], off)).join('')}</div></section>
        <button class="pbtn orange sb-go" type="button" data-go>Start</button>
      </div>`;
    body = U.$('sbB'); body.scrollTop = top;
  }
  return {init, render, get cfg() { return cfg; }};
})());
