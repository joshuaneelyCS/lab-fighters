// A player past the opening, for tests of the game since the eight classes: it has chosen its class, has that class's four constructs in its slots, and nothing waits to be shown.
//   await context.addInitScript(player, {name: 'Alice', spec: 'kinetic'});      (before the page is opened; a page opened again keeps what it saved)
// level: the player's own level; lv: its constructs'; rp: its Chemical X; olds: the four older constructs in its extra slots, at that level too (left out: those it starts with);
// more: anything else of its progress (pro)
export function player({ name, spec = 'kinetic', lv = 1, rp = 0, xp = 0, olds = null, more = {} }) {
  if (localStorage.getItem('labfighters')) return;
  localStorage.setItem('labfighters', JSON.stringify({ sv: 2, rec: { w: 1, l: 0 }, muted: true, name, pro: Object.assign({ tutorial: true, tutorialPaid: true, rp, xp, looks: { v: 1, first: 9 } }, more) }));
  const kit = ['wall', 'shot', 'trap', 'beast'].map(f => spec + '_' + f);
  const t = setInterval(() => { if (!(window.LF && LF.ob && window.LFProgress && LFProgress.pro && window.LFUI && LFUI.H)) return; clearInterval(t);
    for (const k of kit.concat(olds || [])) { LF.ob.own[k] = true; LF.ob.lvl[k] = LFRarity.fit(k, lv); } LF.ob.deck = kit.concat(olds || []); LF.ob.spec = spec; LFProgress.pro.xp = xp; LFProgress.pro.rp = rp; LFProgress.save(); window.__player = true; }, 5);
}
export const ready = page => page.waitForFunction(() => window.__player || window.LF && LF.ob && LF.ob.spec, null, { timeout: 60000 });
