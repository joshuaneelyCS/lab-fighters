// The Founding Tester badge: a small tag with the tester's own number, after their name wherever players meet (the versus and results
// screens, the winner's film, the arena). Only the owner gives one, as part of a gift (js/ui/send.js, js/core/gifts.js); pro.tester is yours.
// Between phones it rides on the profile's icon, 'Na-t4', which the matchmaking server passes on as it is: LFUI.icon reads past it.
// The owner's phone keeps who has which number (pro.testers, by friend code), so a number is never given to two people.
window.LFTester = (() => {
  const MAX = 999, pro = () => LFSave.pro;
  const ok = n => Number.isInteger(n) && n > 0 && n <= MAX;
  const mark = icon => ok(pro() && pro().tester) ? `${icon || 'Na'}-t${pro().tester}` : icon;     // your icon, as other phones hear it
  const of = icon => { const m = /-t([1-9]\d{0,2})$/.exec(String(icon || '')); return m ? +m[1] : 0; };   // a player's number (0: not a tester)
  const plain = icon => String(icon || '').replace(/-t[1-9]\d{0,2}$/, '');
  const show = n => String(n).padStart(3, '0');
  const tag = n => ok(n) ? `<i class="tst" role="img" aria-label="Founding Tester ${n}"><svg viewBox="0 0 12 14" aria-hidden="true"><path d="M3.6 1h4.8M4.7 1v4.2L1.4 11.3Q.8 13 2.5 13h7q1.7 0 1.1-1.7L7.300 5.200V1" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M3.300 9.200h5.400l1 2.300H2.300z" fill="currentColor"/></svg>${show(n)}</i>` : '';
  // the owner's phone: this friend's number, theirs already or the next one never given; and it is theirs once sent
  const numberFor = code => { const t = pro().testers; return t[code] || Math.max(0, ...Object.values(t)) + 1; };
  function given(code, n) { if (!ok(n)) return; pro().testers[code] = n; LFSave.persist(); }
  return {MAX, ok, mark, of, plain, show, tag, numberFor, given};
})();
