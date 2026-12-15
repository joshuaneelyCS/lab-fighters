// The player's own laboratory: the lab they fight in at home (the modular arena's home config, js/arena-kit.js) and the draft the
// customizing screen (js/ui/customize.js) changes. Nothing here draws.
//
// A player changes only what a match shows: the floor and its lines, the railing and the edge round it, the DJ booth and the
// speakers at the top, the light, and the setting (where the arena is: the room round it, its light and the platforms, put on
// together). The rest of the config (its theme's props, decals and signs) is kept as it is. A change is made to a draft (a
// session): it can be undone and redone, and nothing reaches the lab you fight in until it is saved (commit).
//
// Kept on this device for now, as versioned data:
//   lf.arena.home   the lab you fight in (LFArenaKit.home / setHome: an arena config, js/arena-kit.js FORMAT)
//   what you own    the save's pro.cosmetics (js/core/cosmetics.js)
// snapshot() / restore(s) carry both as one document, for an account to keep later.
//
//   LFMyLab.session(cfg)    a draft: equip(id), equipped(id), reset(theme); undo, redo; dirty(), out()
//   LFMyLab.commit(cfg)     the lab you fight in from now on (only what you own)
(function () {
  const G = typeof globalThis !== 'undefined' ? globalThis : window;
  const VERSION = 1, SYNC = 'lf-mylab-sync', HISTORY = 80;
  const K = () => G.LFArenaKit, C = () => G.LFCosmetics;
  const clone = o => JSON.parse(JSON.stringify(o));

  // ---------------------------------------------------------------- a config's parts, as items
  // (the setting first: putting one on sets the light and the platforms too, which the parts after it may change again)
  const PARTS = ['setting', 'floor', 'markings', 'railing', 'curb', 'dj', 'speakers', 'lighting', 'accent'];
  const LAMPCOL = () => Object.fromEntries(C().LAMPS.filter(l => l.col).map(l => [l.col, l.ref]));
  function partRef(cfg, part) {        // the catalogue id a config has for a part (null: none of the catalogue's)
    switch (part) {
      case 'railing': return cfg.railing && cfg.railing.style;
      case 'lighting': return cfg.lighting && cfg.lighting.preset;
      case 'accent': { const a = cfg.lighting && cfg.lighting.accent; return a ? LAMPCOL()[a.toLowerCase()] || null : 'auto'; }
      case 'dj': case 'speakers': return cfg.top && cfg.top[part];
      case 'setting': { const S = K().CATALOG.settings; return Object.keys(S).find(id => S[id].deck === cfg.deck && S[id].walls === cfg.walls) || null; }
      default: return cfg[part];
    }
  }
  function setPart(cfg, part, ref) {
    switch (part) {
      case 'railing': cfg.railing = Object.assign({}, cfg.railing, {style: ref}); break;
      case 'lighting': cfg.lighting = Object.assign({}, cfg.lighting, {preset: ref}); break;
      case 'accent': { const L = C().LAMPS.find(l => l.ref === ref); cfg.lighting = Object.assign({}, cfg.lighting); if (L && L.col) cfg.lighting.accent = L.col; else delete cfg.lighting.accent; break; }
      case 'dj': case 'speakers': cfg.top = Object.assign({}, cfg.top, {[part]: ref}); break;
      case 'setting': {                // the room round the arena, its light (in the mood's own colours) and the platforms
        const S = K().CATALOG.settings[ref]; if (!S) break;
        cfg.deck = S.deck; cfg.walls = S.walls; cfg.platform = S.platform; cfg.lighting = {preset: S.lighting};
        break;
      }
      case 'floor': {                  // a painted floor is the whole design: it goes on without lines (they can be put on after it)
        const F = K().CATALOG.floors, was = F[cfg.floor], now = F[ref]; cfg.floor = ref;
        if (now && now.layout) cfg.markings = 'none';
        else if (was && was.layout && cfg.markings === 'none') cfg.markings = K().validate(K().preset(cfg.theme || 'lab')).config.markings;
        break;
      }
      default: cfg[part] = ref;
    }
  }
  const norm = cfg => { const kit = K(), v = kit.validate(cfg || kit.preset('lab')); return clone(v.config || kit.validate(kit.preset('lab')).config); };
  // only what you own: a part you don't own goes back to the Classic Lab's (a room no setting has, made in the editor, is left as it is)
  function own(cfg) {
    const kit = K(), S = kit.validate(kit.preset('lab')).config, c = clone(cfg), CO = C();
    for (const part of PARTS) {
      const ref = partRef(c, part);
      if (part === 'setting' && ref === null) continue;
      if (part === 'accent' && ref === null) { delete c.lighting.accent; continue; }   // (a colour no lamp item has)
      const it = CO.byPart(part, ref);
      if (!it || !CO.owned(it.id)) setPart(c, part, part === 'accent' ? 'auto' : part === 'setting' ? 'underground' : partRef(S, part));
    }
    return c;
  }
  const looks = c => { const o = Object.assign({}, c); delete o.id; delete o.name; return JSON.stringify(o); };   // what it looks like (its name aside)

  // ---------------------------------------------------------------- a draft
  function session(cfg) {
    const E = {past: [], future: [], listeners: []};
    E.cfg = norm(cfg);
    let base = looks(own(E.cfg));
    const changed = () => { for (const f of E.listeners) try { f(E); } catch (e) { console.warn('[mylab]', e); } };
    E.on = f => { E.listeners.push(f); };
    E.dirty = () => looks(own(norm(E.cfg))) !== base;
    E.saved = c => { base = looks(own(norm(c || E.cfg))); if (c) { E.cfg.name = c.name; E.cfg.id = c.id; } changed(); };
    E.apply = (label, f) => {          // one change: kept to undo, if it changed anything
      const before = clone(E.cfg), next = clone(E.cfg); f(next);
      const v = K().validate(next); if (!v.config) return false;
      if (JSON.stringify(v.config) === JSON.stringify(before)) return true;
      E.past.push({cfg: before, label}); if (E.past.length > HISTORY) E.past.shift();
      E.future = []; E.cfg = clone(v.config); changed();
      return true;
    };
    E.undo = () => { const h = E.past.pop(); if (!h) return null; E.future.push({cfg: clone(E.cfg), label: h.label}); E.cfg = h.cfg; changed(); return h.label; };
    E.redo = () => { const h = E.future.pop(); if (!h) return null; E.past.push({cfg: clone(E.cfg), label: h.label}); E.cfg = h.cfg; changed(); return h.label; };
    E.canUndo = () => E.past.length > 0; E.canRedo = () => E.future.length > 0;
    E.equipped = id => { const it = C().item(id); return !!it && PARTS.includes(it.part) && partRef(E.cfg, it.part) === it.ref; };
    E.equip = id => {
      const it = C().item(id); if (!it || !PARTS.includes(it.part)) return {ok: false, why: 'Unknown'};
      if (!C().owned(id)) return {ok: false, why: 'Locked'};
      return {ok: E.apply(it.name, c => setPart(c, it.part, it.ref)), why: ''};
    };
    E.reset = theme => E.apply('Reset', c => { const t = norm(K().preset(theme || 'lab')); for (const k of Object.keys(c)) delete c[k]; Object.assign(c, t, {id: E.cfg.id, name: E.cfg.name}); });
    E.out = () => own(norm(E.cfg));    // what saving it would keep
    return E;
  }

  // ---------------------------------------------------------------- saving
  function commit(cfg) {               // the lab you fight in from now on
    const kit = K(), c = own(norm(cfg));
    c.name = String(c.name && c.name !== 'Untitled arena' ? c.name : 'My Lab').slice(0, 24);
    c.id = kit.slug(c.name) || 'my-lab';
    return kit.setHome(c).config;
  }
  // for an account to keep (later): the lab and what you own, as one document
  function snapshot() {
    const pro = G.LFSave && G.LFSave.pro;
    return {format: SYNC, v: VERSION, t: Date.now(), home: K().home(), cosmetics: C().clean(pro && pro.cosmetics)};
  }
  function restore(s) {               // a document from snapshot (an account's): checked as if it came from anywhere
    if (!s || s.format !== SYNC) return false;
    if (s.home) K().setHome(own(norm(s.home)));
    if (s.cosmetics && G.LFSave && G.LFSave.pro) { G.LFSave.pro.cosmetics = C().clean(s.cosmetics); G.LFSave.persist(); }
    return true;
  }

  G.LFMyLab = {VERSION, SYNC, PARTS, session, commit, own, partRef, setPart, snapshot, restore};
})();
