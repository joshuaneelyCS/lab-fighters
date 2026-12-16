// Your friends, for the Social tab (js/ui/social.js): kept in the save's progression record (js/core/save.js) as
// {code, name, icon, lab, skin, t}, newest first. A friend is known by their friend code (js/net/online.js); their name and
// icon are filled in, and kept up to date, whenever they're online. unfriended: codes you removed, so someone who still
// has you as a friend isn't added back by itself (adding them again yourself clears it).
window.LFFriends = (() => {
  const MAX = 100;
  const isCode = c => typeof c === 'string' && /^[2-9A-HJ-NP-Z]{8}$/.test(c);
  const norm = s => String(s || '').toUpperCase().replace(/[^0-9A-Z]/g, '');   // what someone typed: "abcd-2345" -> "ABCD2345"
  const show = c => c.slice(0, 4) + '-' + c.slice(4);                         // how a code is written: ABCD-2345
  const pro = () => LFSave.pro;
  const list = () => pro().friends;
  const get = code => list().find(f => f.code === code) || null;
  const icon = i => LF_CONFIG.icons.some(x => x.id === i) ? i : '';
  const skin = i => LF_CONFIG.skins.some(x => x.id === i) ? i : '';
  // card: {code, name?, icon?, lab?, skin?}; auto: added because they have you as a friend (not if you removed them). True if new.
  function add(card, auto) {
    const p = pro(), c = card && card.code;
    if (!isCode(c) || get(c) || auto && p.unfriended.includes(c)) return false;
    if (window.LFOnline && c === LFOnline.social.code) return false;   // not yourself
    p.unfriended = p.unfriended.filter(x => x !== c);
    p.friends.unshift({code: c, name: String(card.name || '').slice(0, 16), icon: icon(card.icon), lab: card.lab | 0, skin: skin(card.skin), t: Date.now()});
    if (p.friends.length > MAX) p.friends.length = MAX;
    LFSave.persist();
    return true;
  }
  function remove(code) {
    const p = pro();
    if (!get(code)) return false;
    p.friends = p.friends.filter(f => f.code !== code);
    p.unfriended = p.unfriended.filter(x => x !== code).concat(code).slice(-MAX);
    LFSave.persist();
    return true;
  }
  function learn(cards) {              // names, icons, labs and robot colours of friends seen online
    let ch = false;
    for (const c of cards || []) {
      const f = get(c.code); if (!f) continue;
      const n = String(c.name || '').slice(0, 16), i = icon(c.icon), l = c.lab | 0, k = skin(c.skin);
      if (n && n !== f.name || i && i !== f.icon || l && l !== f.lab || k && k !== f.skin) { if (n) f.name = n; if (i) f.icon = i; if (l) f.lab = l; if (k) f.skin = k; ch = true; }
    }
    if (ch) LFSave.persist();
    return ch;
  }
  return {list, get, add, remove, learn, codes: () => list().map(f => f.code), isCode, norm, show};
})();
