// Developer tools: off in production. On with ?dev=1 in the address (remembered until ?dev=0), or when the page is
// served from this computer. A small DEV button opens a sheet of shortcuts for testing the whole loop.
LFUI.add('dev', (() => {
  const U = LFUI, D = () => LF_CONFIG.dev;
  let on = false, pick = {personality: null, skillRp: null};
  function enabled() {
    if (window.LF_LAB) return false;   // (the Balance Lab's test game)
    try {
      const q = new URLSearchParams(location.search).get(D().param);
      if (q === '1') localStorage.setItem(D().key, '1'); else if (q === '0') localStorage.removeItem(D().key);
      if (localStorage.getItem(D().key) === '1') return true;
    } catch (err) {}
    if (window.LF_APP) return false;   // the iPhone app is served from "localhost" too, but it's for players (js/app/native.js has its own switch)
    return D().hosts.includes(location.hostname);
  }
  function init() {
    on = enabled();
    try { const s = JSON.parse(localStorage.getItem(D().key + '.pick') || 'null'); if (s) pick = Object.assign(pick, s); } catch (err) {}
    if (!on) return;
    if (pick.px && +pick.px.speed && window.LFPresent) LFPresent.speed = +pick.px.speed;   // the presentation's slow motion, kept
    const b = U.el('<button id="devBtn" type="button" aria-label="Developer tools">DEV</button>');
    document.body.appendChild(b);
    b.addEventListener('click', open);
  }
  const keep = () => { try { localStorage.setItem(D().key + '.pick', JSON.stringify(pick)); } catch (err) {} };
  function open() {
    const H = U.H, p = LFProgress.pro;
    const tiers = LF_CONFIG.difficulty.tiers, pers = LFBotSkill.personalities();
    // the match presentation's choices (js/present.js): '' is the player's own (or the default)
    const px = pick.px || (pick.px = {});
    const cards = LFCards.list().map(c => [c.id, c.name]), ins = Object.entries(LFPresent.ENTRANCES).map(([k, e]) => [k, e.name]);
    const wins = LFAvatar.CELEBRATIONS.map(c => [c.id, c.name]), loses = Object.entries(LFPresent.DEFEATS).map(([k, d]) => [k, d.name]);
    const pxSel = (k, label, list, noOwn) => `<select data-px="${k}" aria-label="${label}">${noOwn ? '' : `<option value="">${label}: own</option>`}${list.map(([v, n]) => `<option value="${v}"${(px[k] || '') === v ? ' selected' : ''}>${noOwn ? label + ': ' : ''}${n}</option>`).join('')}</select>`;
    const s = U.sheet(`<h2>Developer tools</h2>
      <div class="st" id="devSt"></div>
      <h3>Playtests</h3>
      <div class="r"><button class="pbtn orange" data-a="exhibits">Clearances</button><button class="pbtn cyan" data-a="camtest">Camera: overhead vs 15° tilt</button><button class="pbtn glass" data-a="perf">Frame times: ${H.perf.on ? 'on' : 'off'}</button></div>
      <h3>Arena</h3>
      <div class="r"><button class="pbtn glass" data-a="arena">Arena: ${H.arena.on ? 'modular' : 'painted'}</button>
        <select id="devArena" aria-label="Arena">${Object.entries(LFArenaKit.THEMES).map(([id, t]) => `<option value="theme:${id}">${t.name}</option>`).join('')}${LFArenaKit.library().map(c => `<option value="lib:${c.id}">${c.name}</option>`).join('')}</select><button class="pbtn cyan" data-a="arenaUse">Use</button>
        <select id="devArenaQ" aria-label="Arena quality">${Object.keys(LFArenaKit.QUALITY).map(q => `<option value="${q}"${q === LFArenaKit.quality() ? ' selected' : ''}>${q}</option>`).join('')}</select><button class="pbtn cyan" data-a="tide">Quantum Tide</button></div>
      <h3>Balance</h3>
      <div class="r"><span id="devBal" style="flex:1 1 100%"></span><input id="devTry" type="text" autocapitalize="characters" autocomplete="off" spellcheck="false" placeholder="Test code" aria-label="Balance Lab test code"><button class="pbtn cyan" data-a="try">Try</button><button class="pbtn glass" data-a="untry">Stop</button></div>
      <h3>Progression</h3>
      <div class="r"><button class="pbtn glass" data-a="reset">Reset progression</button><button class="pbtn cyan" data-a="tour">Play the training</button><button class="pbtn glass" data-a="replay">Replay tutorial</button><button class="pbtn glass" data-a="skip">Skip tutorial</button></div>
      <h3>Chemical X</h3>
      <div class="r"><input id="devRp" type="number" value="100" aria-label="Chemical X amount"><button class="pbtn cyan" data-a="rp+">Add</button><button class="pbtn glass" data-a="rp-">Remove</button><button class="pbtn glass" data-a="rp30">+30</button><button class="pbtn glass" data-a="rp300">+300</button></div>
      <div class="r"><select id="devLab" aria-label="Clearance">${LFLabs.list().map(l => `<option value="${l.n}">Clearance ${l.n} · ${l.name}</option>`).join('')}</select><button class="pbtn cyan" data-a="lab">Set clearance</button><button class="pbtn glass" data-a="promo">Test promotion screen</button></div>
      <h3>Inventory</h3>
      <div class="r"><button class="pbtn glass" data-a="c100">+100 credits</button><button class="pbtn glass" data-a="c1000">+1000 credits</button><button class="pbtn glass" data-a="b10">+10 platinum</button><button class="pbtn glass" data-a="b100">+100 platinum</button><button class="pbtn glass" data-a="els">+20 each atom</button><button class="pbtn glass" data-a="cds">+5 of each card</button><button class="pbtn glass" data-a="cards">Unlock all cards</button><button class="pbtn glass" data-a="xp">+50 RP</button></div>
      <div class="r">${Object.keys(LF_CONFIG.cases).map(t => `<button class="pbtn glass" data-a="case:${t}">+ ${LF_CONFIG.cases[t].short}</button>`).join('')}</div>
      <div class="r"><button class="pbtn glass" data-a="lk0">Looks: start over</button><button class="pbtn glass" data-a="lk1">Looks: all</button></div>
      <h3>Bad Pass</h3>
      <div class="r"><button class="pbtn glass" data-a="bp50">+30 Chemical X</button><button class="pbtn glass" data-a="bp500">+5 tiers</button><button class="pbtn glass" data-a="bp0">Reset pass</button><button class="pbtn glass" data-a="nextday">Next daily gift</button></div>
      <h3>Opponents</h3>
      <div class="r"><select id="devTier" aria-label="Bot difficulty"><option value="">Difficulty: by your Chemical X</option>${tiers.map(([rp, n]) => `<option value="${rp}"${pick.skillRp === rp ? ' selected' : ''}>${n} (${rp})</option>`).join('')}</select>
        <select id="devPers" aria-label="Bot personality"><option value="">Personality: random</option>${pers.map(k => `<option value="${k}"${pick.personality === k ? ' selected' : ''}>${LF_CONFIG.difficulty.personalities[k].label}</option>`).join('')}</select></div>
      <h3>Match presentation (nothing saved)</h3>
      <div class="r">${pxSel('youCard', 'Your card', cards)}${pxSel('foeCard', 'Their card', cards)}</div>
      <div class="r">${pxSel('youIn', 'Your entrance', ins)}${pxSel('foeIn', 'Their entrance', ins)}</div>
      <div class="r">${pxSel('win', 'Victory', wins)}${pxSel('lose', 'Defeat', loses)}${pxSel('speed', 'Speed', [['1', '1×'], ['0.5', '½×'], ['0.25', '¼×'], ['0.1', '⅒×']], true)}</div>
      <div class="r"><button class="pbtn cyan" data-a="vs">Versus intro</button><button class="pbtn green" data-a="cel:win">Victory</button><button class="pbtn orange" data-a="cel:loss">Defeat</button><button class="pbtn glass" data-a="cel:draw">Draw</button><button class="pbtn glass" data-a="cel:left">Left early</button><button class="pbtn glass" data-a="cams">Cameras</button></div>
      <h3>Simulate a match result</h3>
      <div class="r"><button class="pbtn green" data-a="sim:win">Win</button><button class="pbtn orange" data-a="sim:loss">Loss</button><button class="pbtn glass" data-a="sim:draw">Draw</button></div>`, {cls: 'dev'});
    const st = () => { const q = LFProgress.pro; s.el.querySelector('#devSt').textContent = `Chemical X ${q.rp} · best ${q.best} · clearance ${LFLabs.of(q.rp).n} (open ${q.labMax}) · credits ${q.coins} · platinum ${q.bucks} · level ${LFProgress.level().level} (${q.xp} RP, ${LFProgress.maxHp()} health)\nmatches ${q.stats.matches} (${q.stats.wins}W ${q.stats.losses}L ${q.stats.draws}D) · cases ${q.cases.length} · tutorial ${q.tutorial ? 'done' : H.ob.step}\nbot: ${pick.skillRp == null ? LFBotSkill.tierOf(q.rp) : LFBotSkill.tierOf(pick.skillRp)}, ${pick.personality || 'random'}`; };
    // the numbers players get, and the Balance Lab's testing ones, for practice and the Sandbox on this phone (js/net/balance.js)
    const bal = () => { const n = LFBalanceNet, l = n.live, q = n.test; s.el.querySelector('#devBal').textContent = `Out: ${l && l.v ? `${l.name} (version ${l.v})` : 'built in'}${q ? ` · trying: ${q.name}, in practice and the Sandbox` : ''}`; s.el.querySelector('#devTry').value = q ? q.code : ''; };
    bal(); LFBalanceNet.refresh().then(bal);
    st();
    s.el.querySelector('#devLab').value = String(LFLabs.of(p.rp).n);
    s.el.querySelector('#devTier').addEventListener('change', e => { pick.skillRp = e.target.value === '' ? null : +e.target.value; keep(); st(); });
    s.el.querySelector('#devPers').addEventListener('change', e => { pick.personality = e.target.value || null; keep(); st(); });
    s.el.querySelectorAll('[data-px]').forEach(e => e.addEventListener('change', () => { px[e.dataset.px] = e.value; keep(); if (e.dataset.px === 'speed') LFPresent.speed = +e.value || 1; }));
    // each player's presentation for a preview: the choices above over their own
    const who = (card, entrance, extra) => Object.assign({}, card ? {card} : {}, entrance ? {entrance} : {}, extra);
    // the modular arena (js/arena-kit.js): on or off, which arena is home, how fine it is drawn (made in arena-editor/)
    const home = LFArenaKit.home(), sel = s.el.querySelector('#devArena');
    sel.value = LFArenaKit.library().some(c => c.id === home.id) ? 'lib:' + home.id : 'theme:' + home.theme;
    s.el.querySelector('#devArenaQ').addEventListener('change', e => H.arena.quality(e.target.value));
    s.el.addEventListener('click', async e => {
      const b = e.target.closest('[data-a]'); if (!b) return;
      const a = b.dataset.a, n = Math.abs(+s.el.querySelector('#devRp').value || 0);
      H.sfx('tick');
      if (a === 'reset') { if (await U.confirm({title: 'Reset all progression?', text: 'Wipes this browser\'s save: training, cards, atoms, credits, Chemical X, RP and history. The page reloads.', yes: 'Reset', tone: 'orange'})) { s.close(); H.wipe(); } return; }
      if (a === 'replay') { s.close(); H.dev.replayTutorial(); return; }
      if (a === 'tour') { s.close(); H.tour(); return; }   // the new training's lessons and matches, outside your save
      if (a === 'camtest') { s.close(); LFUI.playtest.open(); return; }
      if (a === 'exhibits') { s.close(); LFUI.exhibits.open(); return; }   // your lab clearances (js/ui/exhibits.js)
      if (a === 'arena') { const on = !H.arena.on; H.arena.set(on); b.textContent = `Arena: ${on ? 'modular' : 'painted'}`; return; }
      if (a === 'arenaUse') { const v = sel.value, cfg = v.startsWith('lib:') ? LFArenaKit.library().find(c => 'lib:' + c.id === v) : LFArenaKit.preset(v.slice(6)); if (cfg) H.arena.use(cfg); s.el.querySelector('[data-a="arena"]').textContent = 'Arena: modular'; return; }
      if (a === 'tide') { s.close(); LFUI.tide.open(); return; }   // the Quantum Graffiti arena's ocean, its settings over it (js/ui/tide.js)
      if (a === 'perf') { H.perf.set(!H.perf.on); b.textContent = `Frame times: ${H.perf.on ? 'on' : 'off'}`; return; }   // a readout in the corner of every match
      if (a === 'try') { const ok = await LFBalanceNet.trial(s.el.querySelector('#devTry').value); bal(); if (!ok) s.el.querySelector('#devBal').textContent = 'That code doesn\u2019t work.'; return; }
      if (a === 'untry') { LFBalanceNet.stop(); bal(); return; }
      if (a === 'skip') { s.close(); H.dev.skipTutorial(); return; }
      if (a === 'rp+' || a === 'rp-' || a === 'rp30' || a === 'rp300') LFProgress.dev.addRp(a === 'rp+' ? n : a === 'rp-' ? -n : a === 'rp30' ? 30 : 300);
      else if (a === 'lab') LFProgress.dev.setLab(+s.el.querySelector('#devLab').value);
      else if (a === 'promo') { s.close(); LFUI.results.promo(Math.min(LFLabs.top().n, LFLabs.of(LFProgress.pro.rp).n + 1), null, {preview: true}); return; }
      else if (a === 'c100' || a === 'c1000') LFProgress.dev.addCoins(a === 'c100' ? 100 : 1000);
      else if (a === 'b10' || a === 'b100') LFProgress.dev.addBucks(a === 'b10' ? 10 : 100);
      else if (a === 'bp50' || a === 'bp500') LFProgress.dev.addPass(a === 'bp50' ? LF_CONFIG.rating.win : 5 * LF_CONFIG.pass.need);
      else if (a === 'bp0') LFProgress.dev.resetPass();
      else if (a === 'lk0') { LFProgress.dev.resetLooks(); U.refresh(); } else if (a === 'lk1') { LFProgress.dev.allLooks(); U.refresh(); }
      else if (a === 'nextday') LFProgress.dev.nextDay();
      else if (a === 'els') H.dev.addElements(20);
      else if (a === 'cds') H.dev.addCards(5);
      else if (a === 'cards') H.dev.unlockCards();
      else if (a === 'xp') { const lv0 = LFProgress.level().level; LFProgress.dev.addXp(50); LFUI.level.gained(50, lv0); }
      else if (a.startsWith('case:')) LFProgress.grantCase(a.slice(5), 'dev');
      else if (a === 'vs') { s.close(); setTimeout(() => LFUI.match.preview({you: who(px.youCard, px.youIn), foe: who(px.foeCard, px.foeIn)}), 220); return; }
      else if (a === 'cams') { s.close(); LFPresent.viewer({card: px.youCard || (LFProgress.pro.look || {}).card || 'concrete', move: px.win || 'flex'}); return; }
      else if (a.startsWith('cel:')) {   // the results screen as after a match, with nothing changed (sample rewards, your balance as it is)
        s.close();
        const q = LFProgress.pro, n = LFLabs.of(q.rp).n, k = a.slice(4), res = k === 'left' ? 'loss' : k, d = res === 'win' ? 30 : res === 'loss' ? -15 : 0, c = res === 'win' ? 30 : res === 'loss' ? 10 : 15;
        const won = res === 'win', v = px.win ? {victory: px.win} : {}, l = px.lose ? {defeat: px.lose} : {};
        LFUI.results.show({id: 'preview', t: Date.now(), result: res, abandoned: k === 'left', opp: LFMatchmaking.makeOpponent(LFProgress.findRequest()),
          rp: {before: q.rp, after: q.rp, delta: d}, coins: {earned: c, promo: 0, after: q.coins}, promoted: [], reached: res === 'win' ? [LFMilestones.all().find(m => m.reward.case).id] : [], lab: {before: n, after: n}},
          {you: who(px.youCard, '', won ? v : l), foe: who(px.foeCard, '', won ? l : v)});
        return;
      }
      else if (a.startsWith('sim:')) {
        s.close();
        const opp = LFMatchmaking.makeOpponent(LFProgress.findRequest()), id = LFProgress.startMatch(opp);
        LFUI.results.show(LFProgress.endMatch(id, a.slice(4)));
        U.refresh(); return;
      }
      st(); U.refresh(); H.navUI();
      if (H.scr === 'home') H.renderHome();
    });
  }
  return {init, open, get on() { return on; }, pick: () => Object.assign({}, pick)};
})());
