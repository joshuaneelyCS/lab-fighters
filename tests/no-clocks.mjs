// For the tests that are about something else: nothing on the board runs out of time (js/balance.js gives most constructs a lifetime, a mirror
// only 5 s; tests/balance.test.mjs checks those). It is a balance like any other, the built-in one with its clocks switched off, and in a live
// duel the host's is the guest's too. (A water bearer's walk always ended after 14 s, and still does.) Call it once the page has loaded the game; it counts from the next match or LF.reset().
export const noClocks = page => page.evaluate(() => {
  const cfg = LFBalance.defaults();
  for (const id of LFBalance.ids()) for (const k of ['pOn', 'lifeOn']) if (LFBalance.statOf(`${id}.${k}`) && `${id}.${k}` !== 'bear.lifeOn') LFBalance.set(cfg, `${id}.${k}`, false);
  LF.balanceSet('live', { cfg, src: 'a test, without clocks' });
});
