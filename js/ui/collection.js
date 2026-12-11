// The Collection: every card, its level and its progress to the next one, and your elements. Tap a card to open it in
// the Laboratory (crafting, upgrades, manufacturing). Every card you own goes into battle with you.
LFUI.add('collection', (() => {
  const U = LFUI;
  let el = null;
  function init() {
    el = U.$('collS');
    el.addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (!b) return; U.H.unlock(); U.H.buzz(6); U.H.openCard(b.dataset.k); });
  }
  function render() {
    if (!el) return;
    const H = U.H, ob = H.ob, ks = H.CRAFT, own = ks.filter(k => ob.own[k]), p = LFProgress.pro;
    const cell = k => {
      const st = H.stOf(k), lv = ob.lvl[k], up = H.canUp(k), max = lv >= H.MAXLV;
      const sub = st === 'own' ? (max ? 'Max level' : `${ob.copies[k]} / ${H.upCost(k)} copies`) : st === 'bp' ? 'Blueprint: make it' : 'Locked';
      return `<button class="cc${up ? ' ready' : ''}${st === 'own' ? '' : ' off'}" type="button" data-k="${k}" aria-label="${U.esc(H.CARDS[k].name)}: ${st === 'own' ? 'level ' + lv : sub}">` +
        (up ? `<span class="upd">${U.ic('up')}</span>` : '') + (st === 'own' ? `<span class="lvp">Lv ${lv}</span>` : '') +
        `<span class="hx">${H.hexCard(k)}</span><b>${U.esc(H.CARDS[k].short)}</b><small>${sub}</small>${st === 'own' ? `<span class="cbar" style="--p:${H.prog(k).toFixed(3)}"><i></i></span>` : ''}</button>`;
    };
    el.innerHTML = `<div class="phead"><div><h1>Collection</h1><span class="sub">${own.length} of ${ks.length} cards · ${p.opened.length ? p.opened.length + (p.opened.length === 1 ? ' case opened' : ' cases opened') : 'tap a card to craft or upgrade it'}</span></div>${p.tutorial ? U.coinChip() : ''}</div>
      <div class="pbody">
        <section class="panel"><h2>Battle deck</h2><div class="deck${H.DECKMANY ? ' many' : ''}">${H.deckHTML()}</div><p class="shop-note" style="margin:0">Every card you own goes into battle with you. Upgrades raise its stats; they need copies${p.tutorial ? ' and coins' : ''}.</p></section>
        <section class="panel"><h2>Cards</h2><div class="cgrid">${ks.map(cell).join('')}</div></section>
        <section class="panel"><h2>Elements</h2><div class="inv">${Object.keys(H.MATS).map(m => `<div class="inv-i${ob.mats[m] ? '' : ' zero'}" role="img" aria-label="${H.MATS[m]}: ${ob.mats[m]}">${H.atile(m)}<b>${ob.mats[m]}</b></div>`).join('')}</div></section>
      </div>`;
  }
  return {init, render, refresh() { if (el && U.H.scr === 'coll') render(); }};
})());
