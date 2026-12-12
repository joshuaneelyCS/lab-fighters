// The Shop: case bundles for real money (the App Store, in the iPhone app: js/core/store.js), then specimen cases and
// element kits for coins. Tapping anything opens its product sheet (what it holds, the odds of a case, the price).
LFUI.add('shop', (() => {
  const U = LFUI;
  let el = null;
  const caseSrc = () => (U.H ? U.H.caseIcon() : '');
  const caseImg = (tier, cls = '', style = '') => {
    const f = U.caseFilter(tier);
    return `<img class="${cls}" src="${caseSrc()}" alt="" draggable="false" style="filter:${f === 'none' ? '' : f} drop-shadow(0 8px 9px #0a1d2799);${style}">`;
  };
  const plural = (n, s) => `${n} ${s}${n === 1 ? '' : 's'}`;

  function init() {
    el = U.$('shopS');
    el.addEventListener('click', e => {
      const b = e.target.closest('[data-item],[data-pack]'); if (!b) return;
      U.H.unlock();
      if (b.dataset.pack) askPack(b.dataset.pack); else ask(b.dataset.item);
    });
    LFStore.start({dev: () => !!(U.dev && U.dev.on)});
    LFStore.on((what, out) => {
      if (what === 'prices') return refresh();
      if (what === 'arrived' && out) {            // a purchase finished outside the shop (on launch, or a parent approved it)
        U.H.sfx('claim'); U.H.toast(`Your ${out.item.name} arrived: ${got(out)} added to your shelf in Rewards.`);
        refresh(); U.H.navUI();
      }
    });
  }

  // ---------- what's on sale ----------
  const tierOf = it => Object.keys(it.cases || {})[0] || 'small';
  const caseCount = it => Object.values(it.cases || {}).reduce((a, b) => a + b, 0);
  function contents(it) {                // "3 Small Specimen Cases", plus any elements or coins
    const parts = Object.entries(it.cases || {}).map(([t, n]) => plural(n, LF_CONFIG.cases[t].name));
    if (it.mats) parts.push(U.matsLine(it.mats));
    if (it.coins) parts.push(`${U.fmt(it.coins)} credits`);
    return parts.join(' and ');
  }
  const got = out => out.cases.length ? plural(out.cases.length, 'case') : 'it';
  // a fan of cases: the middle one in front
  function fan(tier, n, big) {
    const k = Math.min(n, 3), out = [];
    for (let i = 0; i < k; i++) {
      const o = i - (k - 1) / 2, d = Math.abs(o);
      out.push(caseImg(tier, 'fc', `--o:${o};--s:${(1 - d * (big ? 0.12 : 0.16)).toFixed(2)};z-index:${5 - Math.round(d * 2)}`));
    }
    return `<span class="fan n${k}">${out.join('')}</span>`;
  }
  function priceLabel(st, pr) {
    return {ok: pr, loading: '···', web: 'In the app', old: 'Update app', unavailable: 'Soon'}[st] || 'Soon';
  }

  // ---------- the page ----------
  function render() {
    if (!el) return;
    const p = LFProgress.pro, packs = LF_CONFIG.packs || [], m = LFStore.mode();
    const cases = LF_CONFIG.shop.filter(i => i.case), kits = LF_CONFIG.shop.filter(i => i.mats);
    const tw = [[8, 14, 0], [88, 10, 1.3], [70, 40, 2.1], [18, 62, 0.7], [94, 74, 1.8], [46, 6, 2.6]]
      .map(([x, y, d]) => `<i class="tw" style="left:${x}%;top:${y}%;animation-delay:${d}s"></i>`).join('');
    const vault = !packs.length ? '' : `<section class="sv" aria-label="Case bundles">${tw}
        <div class="sv-h"><h2>${U.ic('gift')}Case bundles</h2><span>More cases, more blueprints</span></div>
        <div class="sv-packs">${packs.map(packCard).join('')}</div>
        ${m === 'web' ? '<p class="sv-note">Bundles are sold in the Lab Fighters iPhone app.</p>' : m === 'old' ? '<p class="sv-note">Update Lab Fighters in TestFlight to buy bundles.</p>' : m === 'dev' ? '<p class="sv-note">Developer tools: test purchases, no money.</p>' : ''}
      </section>`;
    el.innerHTML = `<div class="phead"><div><h1>Shop</h1><span class="sub">Fresh supplies for your next battle</span></div>${U.coinChip()}</div>
      <div class="pbody shopb">${vault}
        <section class="panel sp"><div class="sp-h"><h2>Specimen cases</h2><span>${U.ic('coin')}Credits</span></div><div class="sc-grid">${cases.map(caseCard).join('')}</div></section>
        <section class="panel sp"><div class="sp-h"><h2>Element kits</h2><span>Copies of your cards</span></div><div class="kt-grid">${kits.map(kitCard).join('')}</div></section>
        <p class="shop-note">Cases go on your shelf in Rewards. Earn credits in ranked battles and on the Research Road.</p>
      </div>`;

    function packCard(it) {
      const st = LFStore.state(it.id), pr = LFStore.price(it.id), tier = tierOf(it), n = caseCount(it), K = LF_CONFIG.cases[tier];
      return `<button class="pk t-${tier}" style="--t:${K.tint}" type="button" data-pack="${it.id}" aria-label="${U.esc(it.name)}: ${U.esc(contents(it))}, ${U.esc(priceLabel(st, pr))}">
        ${it.tag ? `<span class="rib">${U.esc(it.tag)}</span>` : ''}
        <span class="pk-art"><span class="rays"></span><span class="floor"></span>${fan(tier, n, tier !== 'small')}</span>
        <span class="pk-q">×${n}</span>
        <b>${U.esc(it.name)}</b><small>${U.esc(contents(it))}</small>
        <span class="pk-buy${st === 'ok' ? '' : ' off'}">${U.esc(priceLabel(st, pr))}</span></button>`;
    }
    function caseCard(it) {
      const poor = p.coins < it.price, K = LF_CONFIG.cases[it.case];
      return `<button class="sc t-${it.case}${poor ? ' poor' : ''}" style="--t:${K.tint}" type="button" data-item="${it.id}" aria-label="${U.esc(it.name)}: ${it.price} credits${poor ? ', not enough credits' : ''}">
        <span class="sc-art"><span class="floor"></span>${caseImg(it.case, 'sc-img')}</span>
        <b>${U.esc(K.short)}</b><small>${U.esc(it.note)}</small><span class="price">${U.ic('coin')}${U.fmt(it.price)}</span></button>`;
    }
    function kitCard(it) {
      const poor = p.coins < it.price;
      return `<button class="kt${poor ? ' poor' : ''}" style="--t:${it.tint || '#0fb2d8'}" type="button" data-item="${it.id}" aria-label="${U.esc(it.name)}: ${it.price} credits${poor ? ', not enough credits' : ''}">
        <span class="kt-art">${Object.keys(it.mats).map((k, i) => `<span class="kt-a" style="animation-delay:${(i * 0.45).toFixed(2)}s">${U.H.atile(k)}</span>`).join('')}</span>
        <b>${U.esc(it.name)}</b><small>${U.esc(U.matsLine(it.mats))}</small><span class="price">${U.ic('coin')}${U.fmt(it.price)}</span></button>`;
    }
  }
  function refresh() { if (el && U.H && U.H.scr === 'shop') render(); }

  // ---------- product sheets ----------
  // resolves true when the buy button is pressed
  function sheet(o) {
    return new Promise(res => {
      const s = U.sheet(`<div class="ps-art ${o.kind}" style="--t:${o.tint}">${o.kind === 'dark' ? '<span class="rays"></span>' : ''}<span class="floor"></span>${o.art}</div>
        <h2>${U.esc(o.title)}</h2>${o.text ? `<p>${U.esc(o.text)}</p>` : ''}
        ${o.lines && o.lines.length ? `<div class="ps-odds"><h3>${U.esc(o.linesTitle || 'Inside')}</h3><ul>${o.lines.map(l => `<li>${U.esc(l)}</li>`).join('')}</ul></div>` : ''}
        <div class="acts two"><button class="pbtn glass" type="button" data-v="0">Not now</button><button class="pbtn ${o.tone}" type="button" data-v="1">${o.yes}</button></div>`, {mid: true, cls: 'shopsh', onClose: v => res(!!v)});
      for (const b of s.el.querySelectorAll('[data-v]')) b.addEventListener('click', () => s.close(b.dataset.v === '1'));
    });
  }
  const caseLines = tier => LFMilestones.describe({case: tier}).lines;

  async function ask(id) {
    const H = U.H, it = LF_CONFIG.shop.find(s => s.id === id), p = LFProgress.pro;
    if (!it) return;
    if (p.coins < it.price) { H.sfx('deny'); H.buzz(30); H.toast(`You need ${U.fmt(it.price - p.coins)} more credits for the ${it.name}.`); return; }
    const yes = await sheet(it.case
      ? {kind: 'case', tint: LF_CONFIG.cases[it.case].tint, art: caseImg(it.case, 'ps-img'), title: it.name, text: `You have ${U.fmt(p.coins)} credits.`,
        linesTitle: 'Every case holds', lines: caseLines(it.case), yes: `Buy · ${U.ic('coin')}${U.fmt(it.price)}`, tone: 'orange'}
      : {kind: 'kit', tint: it.tint || '#0fb2d8', art: `<span class="ps-atoms">${Object.keys(it.mats).map(k => U.H.atile(k)).join('')}</span>`, title: it.name,
        text: `${U.matsLine(it.mats)}: ${it.note}. You have ${U.fmt(p.coins)} credits.`, yes: `Buy · ${U.ic('coin')}${U.fmt(it.price)}`, tone: 'orange'});
    if (!yes) return;
    const at = cardPoint(`[data-item="${id}"]`);
    const out = LFProgress.buy(id);
    if (!out) { H.sfx('deny'); return; }
    H.sfx('claim'); H.buzz(15);
    render(); H.navUI();
    if (at) U.burst(at.x, at.y, {n: 26, colors: ['#fff4c2', '#ffd56a', '#ffffff', it.tint || '#8ff3ff']});
    if (out.mats) { H.sfx('craft'); H.toast(`Added to your elements: ${U.matsLine(out.mats)}.`); }
    if (out.case) bought([out.case], it.name);
  }

  async function askPack(id) {
    const H = U.H, it = LFStore.pack(id);
    if (!it) return;
    const st = LFStore.state(id);
    if (st === 'web') { H.sfx('deny'); return H.toast('Bundles are sold in the Lab Fighters iPhone app.'); }
    if (st === 'old') { H.sfx('deny'); return H.toast('Update Lab Fighters in TestFlight to buy bundles.'); }
    if (st === 'loading') { LFStore.load(); return H.toast('Getting prices from the App Store…'); }
    if (st !== 'ok') { LFStore.load(true); H.sfx('deny'); return H.toast('The App Store isn\'t selling this right now. Try again in a little while.'); }
    if (LFStore.busy) return H.toast('Finishing your last purchase…');
    const tier = tierOf(it), n = caseCount(it), K = LF_CONFIG.cases[tier], pr = LFStore.price(id);
    const yes = await sheet({kind: 'dark', tint: K.tint, art: fan(tier, n, tier !== 'small'), title: it.name,
      text: `${contents(it)}, straight onto your shelf in Rewards.`, linesTitle: n > 1 ? 'Every case holds' : 'The case holds', lines: caseLines(tier),
      yes: `Buy · ${U.esc(pr)}`, tone: 'green'});
    if (!yes) return;
    const btn = el && el.querySelector(`[data-pack="${id}"]`);
    if (btn) btn.classList.add('wait');
    const r = await LFStore.buy(id);
    if (btn) btn.classList.remove('wait');
    if (r.status === 'ok' && r.out) {
      if (r.out.dup) { refresh(); return; }
      H.sfx('claim'); H.buzz(20);
      render(); H.navUI();
      U.confetti();
      bought(r.out.cases, it.name);
      return;
    }
    if (r.status === 'cancelled') return;
    if (r.status === 'pending') return H.toast('Waiting for approval. Your cases arrive as soon as the purchase is approved.');
    if (r.status === 'busy') return H.toast('Finishing your last purchase…');
    H.sfx('deny'); H.buzz(30);
    H.toast(r.status === 'unavailable' ? 'The App Store isn\'t selling this right now.' : 'The purchase didn\'t go through. You weren\'t charged.');
  }
  const cardPoint = sel => { const b = el && el.querySelector(sel); if (!b) return null; const r = b.getBoundingClientRect(); return {x: r.left + r.width / 2, y: r.top + r.height * 0.35}; };

  // after buying cases: they're on the shelf; open one now or later
  function bought(list, name) {
    if (!list || !list.length) return;
    const n = list.length, tier = list[0].tier, K = LF_CONFIG.cases[tier];
    const s = U.sheet(`<div class="ps-art case" style="--t:${K.tint}"><span class="floor"></span>${n > 1 ? fan(tier, n, tier !== 'small') : caseImg(tier, 'ps-img')}</div>
      <h2>${n > 1 ? `${n} ${U.esc(K.short)}s` : U.esc(K.name)} on your shelf</h2>
      <p>${n > 1 ? 'They wait' : 'It waits'} on your shelf in Rewards. Open ${n > 1 ? 'one' : 'it'} now, or save ${n > 1 ? 'them' : 'it'} for later.</p>
      <div class="acts two"><button class="pbtn glass" type="button" data-v="0">Later</button><button class="pbtn cyan" type="button" data-v="1">Open now</button></div>`, {mid: true, cls: 'shopsh'});
    for (const b of s.el.querySelectorAll('[data-v]')) b.addEventListener('click', () => { s.close(); if (b.dataset.v === '1') U.openCase(list[0].id, () => { render(); U.H.navUI(); }); });
  }
  return {init, render, refresh};
})());
