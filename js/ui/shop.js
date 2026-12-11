// The Shop: element kits and specimen cases, for coins only (no real money anywhere).
LFUI.add('shop', (() => {
  const U = LFUI;
  let el = null;
  function init() {
    el = U.$('shopS');
    el.addEventListener('click', e => { const b = e.target.closest('[data-item]'); if (!b) return; U.H.unlock(); ask(b.dataset.item); });
  }
  function icon(it) {
    if (it.case) return `<span class="rwic">${U.caseImg(it.case)}</span>`;
    return `<span class="rwic atoms">${Object.keys(it.mats).map(m => U.H.atile(m)).join('')}</span>`;
  }
  function render() {
    if (!el) return;
    const p = LFProgress.pro;
    el.innerHTML = `<div class="phead"><div><h1>Shop</h1><span class="sub">Coins only. Earn them in ranked battles and on the Research Road.</span></div>${U.coinChip()}</div>
      <div class="pbody"><section class="panel"><h2>Element kits</h2><div class="shop-grid">${LF_CONFIG.shop.filter(i => i.mats).map(card).join('')}</div></section>
      <section class="panel"><h2>Specimen cases</h2><div class="shop-grid">${LF_CONFIG.shop.filter(i => i.case).map(card).join('')}</div><p class="shop-note">Cases you buy go on your shelf on the Rewards page.</p></section></div>`;
    function card(it) {
      const poor = p.coins < it.price;
      return `<button class="item${poor ? ' poor' : ''}" type="button" data-item="${it.id}" aria-label="${U.esc(it.name)}: ${it.price} coins${poor ? ', not enough coins' : ''}">${icon(it)}<b>${U.esc(it.name)}</b><small>${U.esc(it.mats ? U.matsLine(it.mats) : it.note)}</small><span class="price">${U.ic('coin')}${U.fmt(it.price)}</span></button>`;
    }
  }
  async function ask(id) {
    const H = U.H, it = LF_CONFIG.shop.find(s => s.id === id), p = LFProgress.pro;
    if (!it) return;
    if (p.coins < it.price) { H.sfx('deny'); H.buzz(30); H.toast(`You need ${U.fmt(it.price - p.coins)} more coins for the ${it.name}.`); return; }
    const yes = await U.confirm({title: `Buy the ${it.name}?`, text: `${it.mats ? U.matsLine(it.mats) : it.note}. Costs ${U.fmt(it.price)} coins; you have ${U.fmt(p.coins)}.`, yes: `Buy · ${U.fmt(it.price)}`, tone: 'orange'});
    if (!yes) return;
    const out = LFProgress.buy(id);
    if (!out) { H.sfx('deny'); return; }
    H.sfx('claim'); H.buzz(15);
    render(); H.navUI();
    if (out.mats) { H.sfx('craft'); H.toast(`Added to your elements: ${U.matsLine(out.mats)}.`); }
    if (out.case) {
      const K = LF_CONFIG.cases[out.case.tier];
      const s = U.sheet(`<h2>${U.esc(K.name)}</h2><div class="pv"><span class="rwic">${U.caseImg(out.case.tier)}</span><ul>${LFMilestones.describe({case: out.case.tier}).lines.map(l => `<li>${U.esc(l)}</li>`).join('')}</ul></div><p>It's on your shelf on the Rewards page.</p><div class="acts two"><button class="pbtn glass" type="button" data-v="0">Later</button><button class="pbtn cyan" type="button" data-v="1">Open now</button></div>`, {mid: true});
      for (const b of s.el.querySelectorAll('[data-v]')) b.addEventListener('click', () => { s.close(); if (b.dataset.v === '1') U.openCase(out.case.id, () => { render(); H.navUI(); }); });
    }
  }
  return {init, render, refresh() { if (el && U.H.scr === 'shop') render(); }};
})());
