// Bundles for real money (LF_CONFIG.packs). In the iPhone app they're sold through the App Store: StoreKit 2, in the app's
// own plugin (ios/App/App/StorePlugin.swift, "Store"). Nothing here touches the screen; the Shop (js/ui/shop.js) shows it.
//   - a purchase is handed out and saved (LFProgress.grantPack) BEFORE the App Store is told it's done (finish), so the
//     app closing in between loses nothing: the App Store gives the unfinished purchase back on the next launch, and
//     LFProgress remembers every transaction it has paid, so none is paid twice
//   - purchases that complete later (Ask to Buy approved by a parent) arrive as "purchase" events, handed out the same way
//   - on the website and in app builds from before the plugin, bundles can't be bought (mode 'web' / 'old');
//     with developer tools on in a browser, a pretend store sells them instantly, without money (mode 'dev')
window.LFStore = (() => {
  const C = window.Capacitor;
  const app = !!(C && C.isNativePlatform && C.isNativePlatform());
  const built = app && (C.PluginHeaders || []).some(h => h && h.name === 'Store');
  let S = null, devOn = () => false, started = false;
  const st = {prices: {}, loaded: false, loading: null, failed: false, buying: null};
  const subs = new Set();
  const emit = (...a) => { for (const f of subs) try { f(...a); } catch (err) { console.error(err); } };
  const packs = () => LF_CONFIG.packs || [];
  const pack = id => packs().find(p => p.id === id) || null;
  const byProduct = pid => packs().find(p => p.product === pid) || null;
  const log = (...a) => { try { console.log('[store]', ...a); } catch (err) {} };
  const sleep = ms => new Promise(r => setTimeout(r, ms));

  function mode() {
    if (built) return 'app';
    if (!app && devOn()) return 'dev';
    return app ? 'old' : 'web';
  }
  // the price to show: the App Store's (in the player's currency) once it has answered; the config's in dev tools
  function price(id) {
    const p = pack(id); if (!p) return '';
    if (mode() === 'app') return st.prices[p.product] || '';
    return p.price;
  }
  // can this bundle be bought right now? ('loading': the App Store hasn't answered yet)
  function state(id) {
    const m = mode(), p = pack(id);
    if (!p) return 'none';
    if (m === 'dev') return 'ok';
    if (m !== 'app') return m;
    if (st.prices[p.product]) return 'ok';
    return st.loaded || st.failed ? 'unavailable' : 'loading';
  }
  async function load(force) {
    if (mode() !== 'app') { st.loaded = true; return; }
    if (st.loading) return st.loading;
    if (st.loaded && !force) return;
    st.loading = (async () => {
      try {
        const r = await S.products({ids: packs().map(p => p.product)});
        for (const p of (r && r.products) || []) if (p && p.id && p.price) st.prices[p.id] = String(p.price);
        st.loaded = true; st.failed = false;
        log('prices', JSON.stringify(st.prices));
      } catch (err) { st.failed = true; log('products failed', err && err.message || err); }
      finally { st.loading = null; emit('prices'); }
    })();
    return st.loading;
  }
  // hand out a purchase (saved), then tell the App Store it's done
  async function deliver(product, tx, how) {
    const p = byProduct(product);
    if (!p) { log('unknown product', product); return null; }   // not ours to hand out: left unfinished, never lost
    const out = LFProgress.grantPack(p.id, tx);
    if (out && mode() === 'app') { try { await S.finish({tx}); } catch (err) { log('finish failed', err && err.message || err); } }
    if (out && !out.dup && how !== 'buy') emit('arrived', out);
    return out;
  }
  async function recover() {
    if (mode() !== 'app') return;
    try {
      const r = await S.pending();
      for (const t of (r && r.list) || []) if (t && t.tx && t.product) await deliver(t.product, t.tx, 'pending');
    } catch (err) { log('pending failed', err && err.message || err); }
  }
  // buy one: resolves {status: 'ok', out} | 'cancelled' | 'pending' (waiting for a parent's approval) | 'unavailable' | 'failed'
  async function buy(id) {
    const p = pack(id), m = mode();
    if (!p) return {status: 'unavailable'};
    if (st.buying) return {status: 'busy'};
    st.buying = p.product;
    try {
      if (m === 'dev') { await sleep(500); return {status: 'ok', out: await deliver(p.product, 'dev-' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6), 'buy')}; }
      if (m !== 'app') return {status: m};
      const r = await S.buy({id: p.product});
      if (r && r.status === 'ok' && r.tx) {
        const out = await deliver(r.product || p.product, String(r.tx), 'buy');
        return out ? {status: 'ok', out} : {status: 'failed'};
      }
      return {status: (r && r.status) || 'failed', message: r && r.message};
    } catch (err) {
      log('buy failed', err && err.message || err);
      return {status: 'failed', message: err && err.message};
    } finally { st.buying = null; }
  }
  // once, at start (the Shop's init): connect, fetch prices, and hand out anything bought but not yet handed out
  function start(o = {}) {
    if (started) return; started = true;
    if (o.dev) devOn = o.dev;
    if (!built) return;
    try { S = C.Plugins.Store || C.registerPlugin('Store'); } catch (err) { log('no plugin', err); return; }
    S.addListener('purchase', t => {
      if (!t || !t.tx || !t.product) return;
      if (st.buying === t.product) return;      // the purchase in progress hands this one out itself
      deliver(t.product, String(t.tx), 'event');
    });
    load();
    recover();
  }
  return {start, mode, price, state, load, buy, recover, pack, on: f => { subs.add(f); return () => subs.delete(f); },
    get busy() { return !!st.buying; }};
})();
