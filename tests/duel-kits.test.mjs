// Headless checks for a live duel with the eight classes' 32 constructs (index.html, "live duels"): two phones without a server, 100 ms apart. Each construct does what it alone
// does, once as the host's and once as the guest's (made and thrown on the guest's own phone), and with every word the guest hears, what it shows is what the host has: the same
// things, whose, which card and level, their health, what holds them, what is neutralized. Nothing that moves is ever put back on the guest's screen. The same words are seen
// on both ("Caught!"). Then the host is put away: the guest's phone plays the duel on with all of it as it was, and the first phone, back, shows that.
// Usage: node tests/duel-kits.test.mjs [part/parts, such as 1/4] [a word of a scene's name, such as old]   (PLAYWRIGHT_CORE / CHROME_SHELL as in the other tests)
import { pair, other as o } from './duel-pair.mjs';
const [part, parts] = /^\d+\/\d+$/.test(process.argv[2] || '') ? process.argv[2].split('/').map(Number) : [1, 1], only = process.argv.slice(2).find(a => /^[a-z_ ]+$/.test(a));   // (or two words, in quotes)
let pass = 0, fail = 0;
const check = (name, ok, d) => { ok ? pass++ : fail++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${ok || d === undefined ? '' : '  — ' + JSON.stringify(d).slice(0, 1500)}`); };

// [the card it is about, what is done (s: whose it is), seconds, what the host's log must say has happened, seconds in at which the host goes away as well]
const hit = (s, x = .5, f = .62) => [['put', s, 'mineral_shot', x, f], ['wait', .15], ['throw', s]];
const walk = (s, card, x = .5, f = .56) => [['put', s, card, x, f], ['wait', s === 'b' ? .4 : .15], ['send', s]];
const SCENES = [
  ['kinetic_wall', s => [['put', s, 'kinetic_wall', .5, .55], ['put', o(s), 'mineral_trap', .5, .56], ['wait', .5], ['hp', s, 'kinetic_wall', 20], ...hit(o(s))], 1.6, 'release'],
  ['kinetic_shot', s => [['put', o(s), 'mineral_trap', .5, .65], ['wait', .4], ['hp', o(s), 'mineral_trap', 8], ['put', s, 'kinetic_shot', .5, .7], ['wait', .2], ['throw', s]], 2.2, 'slurp'],
  ['kinetic_trap', s => [['put', s, 'kinetic_trap', .5, .62], ['wait', .6], ...walk(o(s), 'mineral_beast')], 4.5, 'sprung'],
  ['kinetic_beast', s => walk(s, 'kinetic_beast', .5, .85), 3, 'send'],
  ['fluid_wall', s => [['put', s, 'fluid_wall', .5, .6], ['wait', .5], ...hit(o(s), .4)], 1.6, 'block'],
  ['fluid_shot', s => [['put', o(s), 'mineral_wall', .4, .7], ['wait', .4], ['put', s, 'fluid_shot', .5, .75], ['wait', .3], ['throw', s]], 3, 'block'],
  ['fluid_shot, at once', s => [['put', s, 'fluid_shot', .5, .75], ['throw', s, .25]], 1, 'spear'],
  ['fluid_trap', s => [['put', s, 'fluid_trap', .5, .65], ['wait', .5], ...walk(o(s), 'mineral_beast', .6)], 5, 'caught'],
  ['fluid_beast', s => [['put', o(s), 'mineral_wall', .5, .62], ['wait', .4], ...walk(s, 'fluid_beast', .5, .58)], 5, 'gnaw'],
  ['thermal_wall', s => [['put', s, 'thermal_wall', .5, .6], ['wait', .5], ['hp', s, 'thermal_wall', 30], ...hit(o(s))], 3.5, 'smelted'],
  ['thermal_shot', s => [['put', o(s), 'mineral_wall', .5, .7], ['wait', .4], ['put', s, 'thermal_shot', .5, .75], ['wait', 1.4], ['throw', s, .3]], 1.8, 'ball'],
  ['thermal_trap', s => [['put', s, 'thermal_trap', .5, .62], ['wait', .5], ...walk(o(s), 'biotic_beast')], 4, 'erupt'],
  ['thermal_beast', s => [...[.56, .6, .64].map(f => ['put', o(s), 'mineral_shot', .555, f]), ['wait', .4], ...walk(s, 'thermal_beast', .49, .6)], 4, 'landed'],
  ['cryogenic_wall', s => [['put', s, 'cryogenic_wall', .3, .65], ['wait', .4], ...hit(o(s), .48)], 1.2, 'spear'],
  ['cryogenic_shot', s => [['put', o(s), 'mineral_wall', .5, .7], ['wait', .4], ['put', s, 'cryogenic_shot', .5, .7], ['wait', .2], ['throw', s]], 2.6, 'block'],
  ['cryogenic_shot, at once', s => [['put', s, 'cryogenic_shot', .5, .75], ['throw', s, -.3]], .8, 'spear'],
  ['cryogenic_trap', s => [['put', s, 'cryogenic_trap', .5, .62], ['wait', .5], ...walk(o(s), 'biotic_beast'), ['hp', o(s), 'biotic_beast', 900]], 6.5, 'thawed'],
  ['cryogenic_beast', s => walk(s, 'cryogenic_beast', .5, .8), 3, 'send'],
  ['biotic_wall', s => [['put', s, 'biotic_wall', .5, .62], ['wait', 1], ...hit(o(s))], 2, 'block'],
  ['biotic_shot', s => [['put', s, 'biotic_shot', .15, .93], ['wait', .2], ['throw', s]], 2, 'spear'],
  ['biotic_trap', s => [['put', s, 'biotic_trap', .5, .62], ['wait', .5], ...walk(o(s), 'kinetic_beast'), ['wait', .3], ['hp', o(s), 'kinetic_beast', 5]], 4, 'grew'],
  ['biotic_beast', s => [...walk(s, 'biotic_beast', .5, .8), ['wait', .3], ['hp', s, 'biotic_beast', 12]], 2, 'send'],
  ['reactive_wall', s => [['put', s, 'reactive_wall', .5, .55], ['put', o(s), 'mineral_trap', .5, .56], ['wait', .5], ['hp', s, 'reactive_wall', 20], ...hit(o(s))], 2.5, 'spill'],
  ['reactive_shot', s => [['put', o(s), 'kinetic_wall', .5, .62], ['wait', .5], ['put', s, 'reactive_shot', .5, .7], ['wait', .2], ['throw', s]], 2.4, 'neutral'],
  ['reactive_shot on a specimen', s => [...walk(o(s), 'kinetic_beast', .5, .8), ['put', s, 'reactive_shot', .5, .8], ['wait', .2], ['throw', s]], 2.6, 'neutral'],
  ['reactive_trap', s => [['put', s, 'reactive_trap', .5, .62], ['wait', .5], ...walk(o(s), 'biotic_beast', .5, .54)], 5.5, 'turned'],
  ['reactive_beast', s => [['put', o(s), 'mineral_wall', .5, .62], ['wait', .4], ...walk(s, 'reactive_beast', .5, .62)], 4, 'latch'],
  ['reactive_beast, caught', s => [['put', o(s), 'mineral_trap', .5, .62], ['wait', .4], ...walk(s, 'reactive_beast', .5, .62)], 5, 'caught'],
  ['charge_wall', s => [['put', s, 'mineral_wall', .3, .7], ['wait', .4], ['hp', s, 'mineral_wall', 25], ['put', s, 'charge_wall', .54, .7]], .8, 'link'],
  ['charge_shot', s => [['put', o(s), 'mineral_trap', .5, .7], ['wait', .3], ['put', o(s), 'mineral_trap', .66, .7], ['wait', .4], ['put', s, 'charge_shot', .5, .6], ['wait', .2], ['throw', s]], 1, 'arc'],
  ['charge_trap', s => [['put', s, 'charge_trap', .5, .58], ['wait', 4], ...walk(o(s), 'mineral_beast', .5, .52)], 3, 'trapbite'],
  ['charge_beast', s => [['put', o(s), 'mineral_trap', .3, .7], ['wait', .4], ...walk(s, 'charge_beast', .5, .55)], 3.5, 'zap'],
  ['mineral_wall', s => [['put', s, 'mineral_wall', .5, .62], ['wait', .4], ['hp', s, 'mineral_wall', 20], ...hit(o(s))], 1.5, 'block'],
  ['mineral_shot', s => [['put', s, 'mineral_shot', .7, .75], ['wait', .3], ['throw', s, -.5]], 1.2, 'spear'],
  ['mineral_trap', s => [['put', s, 'mineral_trap', .5, .62], ['wait', .5], ...walk(o(s), 'kinetic_beast'), ['wait', .3], ['hp', o(s), 'kinetic_beast', 5]], 4, 'stone'],
  ['mineral_beast', s => [...walk(s, 'mineral_beast', .5, .56), ...hit(o(s)), ['wait', .6], ...hit(o(s))], 2.5, 'shellgone'],
  // the older constructs beside them (LF_CONFIG.olds), with what a class has, and stopped by an Inhibitor (a hand catches it, and a Duplicator makes two of it)
  ['old hand', s => [['put', s, 'hand', .5, .65], ['wait', .6], ...hit(o(s))], 3, 'grab'],
  ['old frog', s => [['put', s, 'frog', .5, .58], ['put', o(s), 'mineral_beast', .5, .62], ['wait', .8], ['aim', s, 'frog']], 2, 'eat'],
  ['old octo', s => [['put', o(s), 'mineral_wall', .5, .6], ['put', s, 'octo', .5, .6], ['wait', .8], ['aim', s, 'octo']], 5, 'octocopy'],
  ['old rift', s => [['put', o(s), 'mineral_wall', .5, .6], ['put', s, 'rift', .5, .7], ['wait', .8], ['aim', s, 'rift', .5, .4]], 3, 'rifttake'],
  ['old puffs', s => [['put', o(s), 'mineral_trap', .5, .6], ['put', s, 'puffs', .5, .7], ['wait', 2.6], ['aim', s, 'puffs', .5, .4]], 4, 'puffboom'],
  ['old laser and a trap', s => [['put', s, 'battery', .36, .78], ['put', s, 'laser', .5, .75], ['put', o(s), 'mineral_trap', .5, .6], ['wait', .7], ['aim', s, 'laser']], 7.5, 'trapgone'],
  ['old disco', s => [['put', s, 'battery', .36, .78], ['put', s, 'laser', .5, .75], ['put', s, 'disco', .5, .56], ['wait', .7], ['aim', s, 'laser']], 7.5, 'refract'],
  ['old mirror', s => [['put', s, 'fluid_mirror', .5, .6], ['wait', .6], ...hit(o(s))], 2, 'reflect'],
  ['old duplicator and a wave', s => [['put', s, 'duplicator', .5, .6], ['wait', 1], ['put', s, 'fluid_shot', .5, .8], ['wait', .4], ['throw', s]], 2, 'duplicate'],
  ['old elytra', s => [['put', s, 'elytra', .5, .65], ['wait', 1], ...walk(s, 'mineral_beast', .5, .8)], 3, 'equip'],
  ['old well', s => [['put', s, 'well', .5, .56], ['wait', 1], ...hit(o(s), .35)], 1.5, 'well'],
  ['old crayon', s => [['put', o(s), 'mineral_wall', .5, .65], ['put', s, 'crayon', .5, .75], ['wait', .6], ['throw', s]], 2.5, 'wax'],
  ['old fungus', s => [['put', s, 'fungus', .5, .6], ['wait', 4], ...walk(o(s), 'mineral_beast', .5, .56)], 3, 'fungus'],
  ...['frog', 'octo', 'laser', 'battery', 'elytra', 'well', 'fungus', 'puffs', 'disco', 'mineral_mirror'].map(k => ['old ' + k + ' neutralized', s => [['put', o(s), k, .5, .62], ['wait', 1], ['put', s, 'reactive_shot', .5, .66], ['wait', .2], ['throw', s]], 2.4, 'neutral'])
];
const all = SCENES.filter((q, i) => only ? q[0].includes(only) : i % parts === part - 1).flatMap(q => ['p', 'b'].map(s => [s, ...q]));
const KIT = c => ['wall', 'shot', 'trap', 'beast'].map(f => c + '_' + f);
const D = await pair({ lag: 2, a: { deck: KIT('thermal'), spec: 'thermal', lv: 12 }, b: { deck: KIT('fluid'), spec: 'fluid', lv: 31 } });
const LAG = 2;
for (const [s, name, acts, secs, want] of all) {
  const title = `${name}, ${s === 'p' ? "the host's" : "the guest's"}`;
  try {
    await D.start(); let done = true;
    for (const a of acts(s)) if (await D.act(a) === false) { done = false; console.log('     (could not:', JSON.stringify(a) + ')'); }
    await D.run(secs);
    const log = await D.A.evaluate(() => [...new Set(LF.G.log.map(q => q.type))]), lv = await D.B.evaluate(() => [LF.G.b.deck.join(), LF.net.foeLv.thermal_wall]);
    const odd = await D.B.evaluate(() => [...new Set(T.odd)].slice(0, 6)), words = await Promise.all([D.A, D.B].map(P => P.evaluate(() => [...T.texts].filter(t => /[a-z]{3}/i.test(t)).sort())));
    const missing = words[0].filter(t => !words[1].includes(t)), extra = words[1].filter(t => !words[0].includes(t));
    check(`${title}: the same on both phones`, done && !D.bad.length && log.includes(want) && !D.errors.length, { bad: D.bad.slice(0, 8), log: log.includes(want) ? undefined : log, errors: D.errors.slice(0, 2) });
    check(`${title}: nothing is put back on the guest's`, !odd.length, odd);
    if (process.env.SAY) console.log('     ', await D.said(), JSON.stringify(words));
    check(`${title}: the same words`, !missing.length && !extra.length, { missing, extra });
    // the host is put away: the guest's phone plays on from its own board
    const g = await D.A.evaluate(() => T.word()), was = await D.A.evaluate(() => T.list()), n0 = D.errors.length;
    const got = await D.B.evaluate(([g, was, H]) => { T.hear(g); const n = T.list().filter(q => q.wait).length; LF.duel.promote('test'); const diff = T.diff(was.map(q => ({ ...q, foe: -1 })), H, 60).filter(d => !/ foe /.test(d)); const bad = T.bad(); for (let i = 0; i < 40 && !bad.length; i++) { T.go(0.1); bad.push(...T.bad()); } return { role: LF.net.role, diff, bad, n, g: T.word() }; }, [g, was, await D.A.evaluate(() => LF.H)]);
    const back = await D.A.evaluate(g => { T.hear(g); return { role: LF.net.role, bad: T.bad(), list: T.list().map(q => q.k + (q.card || '') + (q.own === 'p' ? 'b' : 'p')).sort().join() }; }, got.g), now = await D.B.evaluate(() => T.list().map(q => q.k + (q.card || '') + q.own).sort().join());
    check(`${title}: played on when the host leaves, and shown when it is back`, got.role === 'host' && back.role === 'guest' && !got.diff.length && !got.bad.length && !back.bad.length && back.list === now && D.errors.length === n0, { ...got, g: undefined, back, now, errors: D.errors.slice(n0, n0 + 2) });
  } catch (err) { check(title, false, err.message.slice(0, 500)); }
}
// a match of everything: both throw and send whatever they have, all over the board, for half a minute (the same every time: rnd)
const MATCHES = [['kinetic', 'fluid', 12, 60], ['thermal', 'cryogenic', 1, 30], ['reactive', 'biotic', 100, 140], ['charge', 'mineral', 55, 55]];
for (const [c1, c2, l1, l2] of only && only !== 'match' ? [] : MATCHES.filter((q, i) => only || i % parts === part - 1)) {
  const E = await pair({ lag: 2, a: { deck: KIT(c1), spec: c1, lv: l1 }, b: { deck: KIT(c2), spec: c2, lv: l2 } }); let seed = 7; const rnd = () => (seed = (seed * 1103515245 + 12345) % 2147483648) / 2147483648;
  await E.start(); await E.A.evaluate(() => { for (const f of [LF.G.p, LF.G.b]) f.hp = f.max = 1e6; const w = T.word; T.size = 0; T.word = () => { const g = w(); T.size = Math.max(T.size, new Blob([JSON.stringify(g)]).size); return g; }; });
  let casts = 0;
  for (let t = 0; t < 30;) {
    for (const s of ['p', 'b']) if (rnd() < 0.6) {
      const f = ['wall', 'shot', 'trap', 'beast'][rnd() * 4 | 0]; if (await E.act(['put', s, (s === 'p' ? c1 : c2) + '_' + f, .12 + .76 * rnd(), .54 + .38 * rnd()]) === false) continue; casts++;
      if (f === 'shot') { const w = .05 + .1 * (rnd() * 4 | 0); await E.run(w); t += w; await E.act(['throw', s, rnd() - .5]); } if (f === 'beast') { await E.run(.3); t += .3; await E.act(['send', s]); }
    }
    const w = .1 + .1 * (rnd() * 6 | 0); await E.run(w); t += w;
  }
  const odd = await E.B.evaluate(() => [...new Set(T.odd)].slice(0, 6)), size = await E.A.evaluate(() => T.size), nan = (await Promise.all([E.A, E.B].map(P => P.evaluate(() => T.bad())))).flat(), lv = await E.B.evaluate(k => [LF.net.foeLv[k], LF.G.b.deck.join()], c1 + '_wall');
  check(`a match, ${c1} against ${c2}, levels ${l1} and ${l2}: the same on both phones, nothing put back`, casts > 50 && !E.bad.length && !odd.length && !nan.length && !E.errors.length, { casts, bad: E.bad.slice(0, 8), odd, nan, errors: E.errors.slice(0, 2) });
  check(`...the guest knows their hand and its levels, and a word is never too long`, lv[0] === l1 && lv[1] === KIT(c1).join() && size < 7600, { lv, size });
  await E.close();
}
await D.close();
console.log(`${pass} passed, ${fail} failed`);
process.exit(fail ? 1 : 0);
