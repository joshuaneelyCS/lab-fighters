// Bad Chemistry: every balancing number for progression in one place.
// Two separate things, as players see them.
// LAB CLEARANCE: how far you are, and which cards you have opened. CHEMICAL X (pro.rp in the save and on the server) comes in
// barrels: won in matches against people, poured into the flask on Home, it opens the next clearance, up to the last: Construct X. Nothing on screen says "rank" (the owner, 2026-12-16).
// LEVEL: Research Points, RP (pro.xp), earned by upgrading cards and never lost, raise it, and it sets your health. The saved names
// are older than the words on screen and stay as they are, so nobody's progress is lost and older apps can still play newer ones.
// Clearances, Research Points, coins, specimen cases, milestones, the shop, matchmaking and bot difficulty all read from here,
// so balancing never means hunting through the game code. Loaded before the game itself (a plain script: no build step).
window.LF_CONFIG = (() => {
  // ---------- four symbols, one loop (the owner, 2026-12-26) ----------
  // For now a match is only four types, each good against the next: walls block projectiles, projectiles destroy traps (and specimens), traps catch and destroy specimens, specimens destroy
  // walls. None of it is absolute: it is all health and damage (js/balance.js). A line is your wall, a tick (or a ^) your projectile, a U your trap, an X your specimen (LFClass.SLOTS, in the
  // order of the loop). No reflectors, no specials, for you or the bots; nothing on the way up hands any out. Whatever a save has of them stays in it.
  // false: the eight slots, every card and what the clearances open are back (no traps). The page opened with ?eight has them too, to compare the two (and for the tests of the rest)
  const few = typeof location === 'undefined' || !/[?&]eight\b/.test(location.search);
  // ---------- four extra slots, for the older cards (the owner, 2026-12-29: "restore the other cards we had") ----------
  // Beside those four: L, 2, H and the lightning bolt, each for any of these or a mirror of any class. The four above stay as they are, and always full; these may be empty. Six of the older ones are not
  // among them, as they came back as constructs of a class (the Sentient Slime, the Bouncy Bomb, the Tree Wall, the Water Bear, the Acid Crawler, and the Molten Bunny as the Kangaroo).
  // [] (or the page opened with ?four): only the four
  const olds = !few || typeof location !== 'undefined' && /[?&]four\b/.test(location.search) ? [] : ['hand', 'battery', 'laser', 'frog', 'duplicator', 'elytra', 'disco', 'fungus', 'springtail', 'octo', 'crayon', 'rift', 'well', 'puffs'];
  const premium = 'Platinum Credits';   // what the premium currency is called on screen, everywhere (the code, the save and the App Store's ids say bucks)
  // ---------- Dr. Sky's training ----------
  // Five short lessons and a battle, for new players only, then the specialization wheel (index.html: tutGo; js/ui/guide.js).
  // hand: what both sides play it with, one of each type in the order of the slots: plain ones, and none of the owner's MISSING ones. walk: how much faster specimens walk in the lessons (nobody
  // wants to watch one cross the whole floor). slow: how fast their projectile comes at you, of its own speed. stop: how far down the floor it, or their specimen, is when time stops for you, 0 to 1.
  // wall: the most health their wall has in the lesson that breaks it. nudge: seconds with nothing drawn before the battle says what would help
  // meet: the classes Dr. Sky introduces before you choose one of the eight (the owner, 2026-12-28); any of them, in this order (what she says of each: js/ui/spec.js, MEET)
  const school = {meet: ['kinetic', 'reactive', 'charge'], hand: ['mineral_wall', 'mineral_shot', 'biotic_trap', 'kinetic_beast'], walk: 2.4, slow: 0.5, stop: 0.37, wall: 60, nudge: 6};
  // ---------- lab clearances ----------
  // min: the Chemical X it opens at (and, once open, the floor you can't drop below). cards: what it opens: their blueprints and the
  // atoms for a first one of each, the moment you reach it (LFInventory.open); anything you already have stays yours. The first
  // clearance's are yours from the start. The first new ones are won on the way through
  // the first clearance (milestones, below: {construct}), and the second opens a bunch at once (the owner, 2026-12-23: until then nothing new came before the fifth,
  // about 440 matches in). Every card's place: LFLabs.constructs, LFLabs.opensAt. elements: the atoms that turn up in rewards from then on (those of cards you have always do).
  // art: the home picture ('home' is the current lab painting; later ones reuse it until they have their own, in the clearance's
  // colour if home.tint is on). arena: the battle floor (null: the standard white lab bench).
  // liquid: the colour of your Chemical X in it: the flask on Home (js/ui/ranktube.js), the clearances screen and what is poured.
  // mystery: what it opens is kept a secret: a ? wherever its cards would be shown, until you are there (U.prize in js/ui/common.js). Its
  // card goes in `cards` once there is one; whoever has reached it by then gets it the next time they play. (The numbers from 6 up, and their names, are first guesses.)
  const labs = [
    {n: 1, name: 'Foundation', min: 0, tint: '#0fb2d8', glow: '#56e4f6', liquid: '#b02bff', art: 'home', arena: null,
      cards: ['spear', 'wall', 'crawler', 'hand', 'ball', 'battery', 'laser', 'mirror', 'bear'], elements: ['Na', 'Cl', 'Si', 'O', 'H', 'F', 'C', 'Li', 'Ag']},
    {n: 2, name: 'Chain Reaction', min: 300, tint: '#1fbf8f', glow: '#7af5c9', liquid: '#2fe36b', art: 'home', arena: null,
      cards: ['slime', 'elytra', 'disco', 'fungus'], elements: []},   // the Sentient Slime: sodium polyacrylate, the gel that swells with what it takes in, C3H3NaO2; the Elytra Shield: silicon carbide, SiC, what body armour is made of; the Disco Ball Refractor: lithium fluoride, what real prisms are cut from; the Foxfire Fungus: oxalic acid, what fungi dissolve rock with
    {n: 3, name: 'Ricochet', min: 700, tint: '#5aa9ff', glow: '#a9d6ff', liquid: '#1fb6ff', art: 'home', arena: null,
      cards: ['springtail', 'octo', 'crayon'], elements: []},   // the Springtail, never before the fungus it needs: glycerol, C3H8O3, which real springtails make to live through frost; the Mimic Octopus: pyruvic acid, C3H4O3, what its muscles burn; the Flaming Crayon: wax is CH2 over and over
    {n: 4, name: 'High Voltage', min: 1200, tint: '#f0b429', glow: '#ffe08a', liquid: '#ff9a1f', art: 'home', arena: null,
      cards: ['rift'], elements: []},   // the Dimension Rift: lithium silicate, Li2SiO3, the glass that breaks into it
    {n: 5, name: 'Quantum', min: 1800, tint: '#a66bff', glow: '#d6b8ff', liquid: '#ff2f6d', art: 'home', arena: null,
      cards: ['well'], elements: []},   // the Gravity 8 Ball, a Hyper: a singularity in a ball of polystyrene, C8H8
    {n: 6, name: 'Volatile', min: 2500, tint: '#9fc21a', glow: '#dcff7a', liquid: '#c4f51a', art: 'home', arena: null,
      cards: ['puffs'], elements: []},   // Hazard Puffs, a Hyper: corn starch, C6H10O5
    {n: 7, name: 'Critical Mass', min: 3200, tint: '#12b8a6', glow: '#84fff0', liquid: '#17f2d2', art: 'home', arena: null,
      cards: ['tree'], elements: []},   // the Tree Wall, a Hyper: wood is cellulose, C6H10O5
    {n: 8, name: 'Meltdown', min: 4000, tint: '#e2452a', glow: '#ffb09c', liquid: '#ff3d1a', art: 'home', arena: null,
      cards: [], elements: []},   // room for the next ones
    {n: 9, name: 'Singularity', min: 5000, tint: '#5560ff', glow: '#b9c0ff', liquid: '#4a52ff', art: 'home', arena: null,
      cards: [], elements: []},   // room for the next ones
    {n: 10, name: 'Construct X', min: 6000, tint: '#8f96b8', glow: '#ffffff', liquid: '#eef1ff', art: 'home', arena: null, cards: [], elements: [], mystery: true}
  ];

  // ---------- Home's picture ----------
  // Both off: every clearance shows the painting exactly as it was painted. tint: washes it in the colour of the one you have
  // reached (from the second up). shade: darkens its top and bottom. The FIGHT tube, the Customize arms and the picture on the
  // "clearance granted" screen follow these too.
  const home = {tint: false, shade: false};

  // ---------- Chemical X (pro.rp): what a match is worth ----------
  const rating = {
    win: 30, draw: 0,                                         // a loss takes exactly what a win gives, from the first match on (the owner, 2026-12-18)
    floorAtLab: true,                                         // a clearance, once open, is never lost: you can't drop below its minimum
    abandonIsLoss: true                                       // a ranked match left unfinished (leaving, closing the page) counts as a defeat
  };

  // ---------- coins ----------
  // Every amount of credits that is given out, here and below (matches, cases, milestones, the daily gift, the Bad Pass, the free deal), is
  // for a level 1 player: it grows with your level (player.payPerLevel), as upgrades do. Only what Platinum Credits buy (exchange) stays as written.
  const coins = {tutorial: 1000, win: 300, loss: 100, draw: 150, promotion: 1500};   // (Alpha 2.0: ten times the live game's at level 1, and the same at every level: payPerLevel is 0)
  // credits for a card's way from level n to n+1 (index 0: 1→2); an upgrade that gives several levels costs all of theirs (a Prime's 7 to 12:
  // 1025 + 1300 + 1600 + 1925 + 2275). Cards have no top level: past the end of the list the price goes on climbing as it was, each rise
  // upgradeCoinsStep bigger than the one before (775, 1025, 1300...).
  const upgradeCoins = [50, 100, 200, 350, 550], upgradeCoinsStep = 25;

  // ---------- your level: Research Points (RP on screen, pro.xp in the save) from upgrading cards, and the health it gives you ----------
  // Every card upgrade earns RP (more for the higher levels); enough RP raises your level, and each level adds health in
  // every battle. Everyone starts at level 1. A ranked bot has yours (js/core/matchmaking.js);
  // a real player online brings their own. js/core/level.js turns these numbers into levels and health.
  const player = {
    upgradeXp: [10, 20],                                     // RP for each level a card goes up, by the level it reaches (index 0: level 2); past the
    upgradeXpStep: 0,                                        // end it goes on climbing, each rise this much bigger than the one before (30, 40, 50...)
    // RP from level n to n+1 (index 0: 1→2); past the end, each level needs levelXpStep more than the one before. Set so that your level is about the average
    // level of your cards (the owner, 2026-12-23: "if I'm a level 30, it'd be nice to be around having level 30 cards"; until then level 30 came with cards at 12).
    // It depends on how many constructs there are, as each one's upgrades earn RP: when some join, run node tools/progress-sim.mjs (level next to cards) and
    // node tests/rarity.test.mjs, which checks it. The step is about 10 for each construct
    levelXp: [80], levelXpStep: 80,                          // (Alpha 2.0: your level is the average level of the eight cards you play with)
    maxLevel: 99,                                            // (cards have no top level, so this is only far away)
    payPerLevel: 0,                                        // every reward's credits grow by this many times themselves a level, so that they keep up with the upgrades
                                                             // (tools/progress-sim.mjs shows how long they hold you back). This and the three below about doubled on 2026-12-23, when levels came to take twice as long
    kitLevels: 999,                                            // an atom kit in the shop holds one more set of its atoms every so many levels (at that many times its price)
    cardsPerLevel: 0,                                     // and how many cards and atoms a case, a deal, a gift or a bundle holds grows by this much: an upgrade takes more of them by then
    costPerLevel: 0,                                       // and what the shop asks in credits for atoms and cards grows by this much: slower than you earn, so they get
                                                             // easier to afford, but never next to free
    hp: 250, hpPerLevel: 30,                                 // health at level 1, and how much each level adds (twice what it was, with levels half as many: the same health as before).
                                                             // The balance's numbers replace these: match.hp and match.hpLv in js/balance.js
  };

  // ---------- specimen cases ----------
  // A case holds credits, construct cards and some atoms. coins and elements (its atoms) are ranges [min, max], for level 1: coins grow with
  // your level (player.payPerLevel), and so do the cards and the atoms (player.cardsPerLevel), so a case opened late still counts. What each
  // always holds is its promise: the briefcase a Variant, the toolbox a Prime, the crate several of both, about three times as much
  // as the one before. Nearly half of all briefcases hold something rare (a Prime, a Hyper, Platinum Credits or a look) besides. cards: by rarity (LFBalance.RARITIES in js/balance.js): n how many [min, max], kinds for how many different constructs
  // (1, if left out), p how likely there are any at all (always, if left out). All of constructs you have already: your lab clearance is
  // what opens new ones, so no case holds or promises one, and a rarity you have nothing of yet is left out, in the odds too.
  // bucks: the rare chance (p) of some Platinum Credits, and how many [min, max].
  // The rarities rise together when, over all the cases, each construct gets 1 / worth of a Standard one's cards (its worth in RARITIES).
  // Today that is 9 Standards to 7 Variants (worth 6), 4 Primes (worth 25) and 3 Hypers (worth 100): 100 Standard cards to about 13 Variants, 1.8 Primes
  // and 0.3 Hypers. They hold more than that of the Primes (4): those are what makes a case worth opening, and a construct that joins late catches up sooner.
  // Hypers are the exception (the owner, 2026-12-22: "much rarer now, like they're equivalent to the legendary cards in Clash Royale"): 1% of briefcases, 5% of toolboxes
  // and a fifth of the crates have one, where it was 10%, 45% and every crate. Over the whole climb that is about 11 Hyper cards instead of 58, so a Hyper stays near
  // the level it starts at for a long time (about 13 at Clearance 10, the others at 17 to 19), and one coming out of a case is an event.
  // How this was set (2026-12-18, after Clash Royale: research in reports/): Platinum Credits spent on a case take you at least as far as the
  // same spent on credits and cards in the Market, at every stage; the toolbox about a quarter further. node tools/case-worth.mjs measures it.
  // Look at them again when a construct joins: node tools/progress-sim.mjs plays the whole climb and prints every card's level.
  // An upgrade takes a construct's own cards. Atoms make more of them in the Creation Lab, worth recipes for each (the owner, 2026-12-22; until then they stood in by themselves).
  // Each tier is its own case: small the briefcase, large the toolbox, advanced the crate (the biggest, with the most in it).
  // Alpha 2.0: no cards in them any more, but class points (elements): what a card takes to level up besides its own XP (js/core/mastery.js)
  // cats: Catalysts (below), how many of each size [min, max]: every case has some
  const cases = {
    small: {name: 'Small Specimen Case', short: 'Small Case', coins: [600, 900], elements: [18, 24], cats: {small: [2, 3]}, bucks: {p: 0.08, n: [5, 10]}, tint: '#9fe8ff', cards: {}},
    large: {name: 'Large Specimen Case', short: 'Large Case', coins: [1800, 2700], elements: [55, 70], cats: {small: [2, 4], large: [1, 1]}, bucks: {p: 0.15, n: [10, 25]}, tint: '#ffd88a', cards: {}},
    advanced: {name: 'Advanced Specimen Case', short: 'Advanced Case', coins: [5000, 7000], elements: [150, 190], cats: {large: [2, 3], advanced: [1, 1]}, bucks: {p: 0.35, n: [20, 50]}, tint: '#d6b8ff', cards: {}}
  };
  // ---------- Catalysts: XP for a construct of your choice ----------
  // What speeds a reaction up. You pour one into any construct in the Lab (index.html, pour) and it has that much more XP (js/balance.js, Levels: catSmall, catLarge, catAdvanced), so one you are
  // fond of can run ahead, and a high level doesn't hang on matches alone (the owner, 2026-12-28: "items that you can add to cards to make it gain experience as well, especially later down the
  // line"). They come in cases, among the daily gifts and on the road, and from the Shop for credits. Yours are ob.cats. pic: media/shop (tools/shop/catalysts.py). A reward: {cats: {size: n}}
  const catalysts = {
    small: {name: 'Small Catalyst', pic: 'x-small', rgb: '84,220,255'},
    large: {name: 'Large Catalyst', pic: 'x-large', rgb: '255,186,72'},
    advanced: {name: 'Advanced Catalyst', pic: 'x-advanced', rgb: '206,120,255'}
  };
  const bundles = {elements: 24, big: 40, small: 12};         // bundles of class points: how many each holds (small: the daily gift's)

  // ---------- the research road: milestones in each clearance ----------
  // [Chemical X, reward]. Rewards: {coins: n}, {case: tier}, {bundle: 'elements' | 'big'}, {cats: {size: n}} (Catalysts), {construct: id}: a new construct, yours the moment you
  // reach it, with nothing to claim (its blueprint and atoms, as a clearance gives its cards). Each one's last step (reaching the next clearance)
  // is added for you: the promotion itself, with coins.promotion. A milestone, once reached, stays claimable even if you drop below it.
  const milestones = {
    1: [[30, {construct: 'bunny'}], [50, {coins: 500}], [75, {construct: 'frog'}], [100, {case: 'small'}], [150, {bundle: 'elements'}], [175, {construct: 'duplicator'}], [200, {coins: 1000}]],   // (a win is 30: the first one brings the first new construct)
    2: [[350, {coins: 600}], [400, {case: 'small'}], [450, {bundle: 'elements'}], [500, {cats: {large: 1}}], [550, {case: 'large'}], [600, {bundle: 'big'}]],
    3: [[775, {coins: 800}], [850, {case: 'small'}], [925, {bundle: 'big'}], [1000, {cats: {large: 1}}], [1075, {case: 'large'}]],
    4: [[1275, {coins: 1000}], [1350, {case: 'large'}], [1450, {bundle: 'big'}], [1550, {cats: {large: 2}}], [1650, {case: 'large'}]],
    5: [[1900, {coins: 1500}], [2000, {case: 'large'}], [2100, {bundle: 'big'}], [2200, {case: 'advanced'}], [2300, {cats: {advanced: 1}}]],
    6: [[2600, {coins: 1500}], [2725, {case: 'large'}], [2850, {bundle: 'big'}], [2975, {cats: {advanced: 1}}]],
    7: [[3325, {coins: 2000}], [3450, {case: 'large'}], [3600, {bundle: 'big'}], [3750, {cats: {advanced: 1}}]],
    8: [[4150, {coins: 2500}], [4300, {case: 'large'}], [4500, {bundle: 'big'}], [4700, {cats: {advanced: 2}}]],
    9: [[5150, {coins: 3000}], [5300, {case: 'large'}], [5500, {case: 'advanced'}], [5700, {cats: {advanced: 2}}]]
  };
  // ---------- the mystery crates: the locked crate on Home, js/ui/crate.js ----------
  // One for each clearance. Chemical X is its key: reach the next clearance and its lock is full, and what is in it is yours. It never says beforehand what that is.
  // case: what it holds. was: until 2026-12-21 each clearance's last reward stood on the road, at this much Chemical X: it is what the crate holds now, so nobody
  // gets more or less than before, and it is still saved under that name (whoever claimed it then has had this crate).
  const crates = {1: {case: 'large', was: 250}, 2: {case: 'large', was: 650}, 3: {case: 'advanced', was: 1150}, 4: {case: 'advanced', was: 1750}, 5: {case: 'advanced', was: 2400},
    6: {case: 'advanced', was: 3100}, 7: {case: 'advanced', was: 3900}, 8: {case: 'advanced', was: 4850}, 9: {case: 'advanced', was: 5850}};

  // ---------- the shop: atom kits for credits, specimen cases for Platinum Credits only (the owner, 2026-12-17) ----------
  // price: in credits (at level 1: it grows with your level, player.costPerLevel), or with pay: 'bucks' in Platinum Credits. pic: a kit's picture (media/shop/a-*). for: the constructs it is for: it
  // goes on sale with the first of them your clearance opens
  const shop = [
    {id: 'kit-kinetic', name: 'Kinetic', price: 1500, mats: {kinetic: 15}, pic: 'p-kinetic'},
    {id: 'kit-fluid', name: 'Fluid', price: 1500, mats: {fluid: 15}, pic: 'p-fluid'},
    {id: 'kit-thermal', name: 'Thermal', price: 1500, mats: {thermal: 15}, pic: 'p-thermal'},
    {id: 'kit-cryogenic', name: 'Cryogenic', price: 1500, mats: {cryogenic: 15}, pic: 'p-cryogenic'},
    {id: 'kit-biotic', name: 'Biotic', price: 1500, mats: {biotic: 15}, pic: 'p-biotic'},
    {id: 'kit-reactive', name: 'Reactive', price: 1500, mats: {reactive: 15}, pic: 'p-reactive'},
    {id: 'kit-charge', name: 'Charge', price: 1500, mats: {charge: 15}, pic: 'p-charge'},
    {id: 'kit-mineral', name: 'Mineral', price: 1500, mats: {mineral: 15}, pic: 'p-mineral'},
    {id: 'kit-mix', name: 'Mixed', price: 2400, mats: {kinetic: 3, fluid: 3, thermal: 3, cryogenic: 3, biotic: 3, reactive: 3, charge: 3, mineral: 3}, pic: 'p-mix'},
    {id: 'kit-mix-big', name: 'Big Mix', price: 6800, mats: {kinetic: 10, fluid: 10, thermal: 10, cryogenic: 10, biotic: 10, reactive: 10, charge: 10, mineral: 10}, pic: 'p-mix'},
    {id: 'cat-small', name: 'Small', price: 300, cats: {small: 1}, pic: 'x-small'},          // (Catalysts: per XP a little cheaper the larger they are, and always dearer than playing for it)
    {id: 'cat-large', name: 'Large', price: 1400, cats: {large: 1}, pic: 'x-large'},
    {id: 'cat-advanced', name: 'Advanced', price: 5200, cats: {advanced: 1}, pic: 'x-advanced'},
    {id: 'case-small', name: 'Small Specimen Case', price: 50, pay: 'bucks', case: 'small'},
    {id: 'case-large', name: 'Large Specimen Case', price: 125, pay: 'bucks', case: 'large'},
    {id: 'case-advanced', name: 'Advanced Specimen Case', price: 250, pay: 'bucks', case: 'advanced'}   // twice the toolbox (the owner, 2026-12-21)
  ];
  // ---------- daily deals: js/core/deals.js, at the top of the Market ----------
  // Six a day, new at midnight, each sold once. The first is free. Then construct cards for credits (cards: how many
  // Standard cards each deal comes to: of a rarer construct, as many as they are worth, at least one; card: what a Standard one costs
  // at level 1, growing with your level by player.costPerLevel, less off), for constructs you have. Never a case: those take Platinum Credits.
  // rare: a rarity that is seldom on offer at all, and how likely a day has one (never more than one; the owner, 2026-12-22: Hypers as rare as legendaries).
  const deals = {
    free: [{coins: 300}, {bundle: 'small'}, {coins: 500}, {bundle: 'small'}],   // one of these, at random
    points: [10, 10, 15, 20, 30], point: 100, off: [0, 0.1, 0.1, 0.15, 0.25]      // Alpha 2.0: class points, not cards: how many each deal has, what one costs, less off
  };
  // ---------- the Shop's three keepers: js/core/racks.js, js/ui/shop.js; their shops and themselves are made in tools/shop/keepers.py ----------
  // Each has a sign, a shelf under it and things on it that are new at midnight, for Platinum Credits (the owner's sketch, 2026-12-21).
  // shelf: its rows, and what stands where ('a|b': either). side: where the keeper stands. A new kind of thing for a keeper: add it to a row.
  // A look costs here what it costs in Customize (looks.prices, below). price: what a lab item costs, by how rare it is (js/core/cosmetics.js), or its own ('setting:night-lab': 300). First guesses.
  const keepers = {
    shops: [
      {id: 'beau', name: 'Beau\'s Boutique', side: 'left', shelf: [['skin', 'skin', 'card'], ['skin', 'skin', 'card']]},
      {id: 'dizzy', name: 'Dizzy\'s DJ Shop', side: 'right', shelf: [['song', 'dance', 'victory'], ['song', 'dance', 'entrance']]},
      {id: 'brick', name: 'Brick \'Em and Sons', side: 'left', shelf: [['railing', 'floor', 'markings'], ['dj|speakers', 'setting', 'lights|speakers|dj']]}
    ],
    price: {common: 50, rare: 100, epic: 200, legendary: 400}
  };
  // ---------- looks: what you wear, do and play, won out of specimen cases. js/core/looks.js ----------
  // Every player starts with one of each kind (base); the rest (pool) are locked until one comes out of a case. Never one you have, and a
  // kind you have won nothing of yet comes before a second of another. What isn't listed here goes by its own rule: the colours of the
  // clearances (lab), the Bad Pass (pass) and the game's maker (dev). A new dance, song or colour: its id in the pool, and cases give it.
  // name: what it is called as it comes out of a case.
  // first: what a new player's first ones are, in this order, every one for certain, out of
  // their first cases. After that a case has one by chance (chance, by case). The small i on a case for sale shows that chance (U.odds).
  const looks = {
    kinds: {
      skin: {name: 'Colour', base: 'classic', pool: ['red', 'blue', 'green', 'yellow', 'black']},
      dance: {name: 'Dance', base: 'flex', pool: ['wiggle', 'dance', 'gangnam', 'yuh', 'floss', 'goggles', 'sixseven', 'shuffle', 'moonwalk', 'robot', 'aura', 'tubeman', 'kicks',
        'fistpump', 'leap', 'cheerup', 'wave', 'crossed', 'dab', 'shh', 'nap', 'cold', 'airspin', 'backflip', 'bow']},
      song: {name: 'Record', base: 'bass-house', pool: ['bass-battle', 'concrete-veil', 'flashpoint', 'nightshade', 'catalyst', 'malicia', 'acid-loop', 'crash-course', 'daybreak', 'redline', 'tumbao', 'low-end', 'main-event']},
      card: {name: 'Title Card', base: 'concrete', pool: ['comic', 'manga']},
      entrance: {name: 'Entrance', base: 'guard', pool: ['point', 'beckon', 'flex', 'dab', 'shh', 'salute', 'tpose', 'hero', 'warmup', 'powerup']},
      victory: {name: 'Victory', base: 'showoff', pool: ['chill', 'eureka', 'punk', 'superhero', 'smooth', 'highlight', 'overload', 'ninja']}
    },
    first: ['skin', 'dance', 'song'],
    // picks: what Dr. Sky let a new player choose on the way through the old training, one of three each, worn at once (the owner, 2026-12-22: "when players start playing they
    // already have their own unique identity"): a colour, a soundtrack, a celebration. The training since 2026-12-28 ends in the specialization instead, and nothing asks for these.
    // n: so many out of the kind's pool at random, others for everyone. ids: these very ones (the soundtracks: the owner's three for this, 2026-12-22)
    picks: {skin: {n: 3}, song: {ids: ['flashpoint', 'nightshade', 'catalyst']}, victory: {n: 3}},
    chance: {small: 0.2, large: 0.35, advanced: 0.6},
    // prices: what each costs in Platinum Credits, for someone who would rather have that very one now (the owner, 2026-12-21). It is tried on and
    // bought in Customize (js/ui/station.js). any: what one of the kind costs that isn't named here, so a new one is for sale as soon as it is in the
    // game. The Shop's keepers sell them for the same (keepers, above). The colours of the clearances and the Bad Pass are for sale too; but a
    // Bad Pass colour on a tier you have reached (Quantum Graffiti is on the first) is sold as the pass itself, which hands it over at once with all the rest (LFProgress.lookOffer). Never the maker's own suit (dev).
    // For scale: 100 are $0.99, 1,400 are $9.99, a Large Case is 125 and the Bad Pass 300.
    prices: {
      skin: {any: 150, black: 200, toxic: 250, frost: 300, gold: 400, quantum: 500, rubber: 400, splat: 500, chrome: 600, graffiti: 800},
      dance: {any: 150, wave: 100, bow: 100, shh: 100, crossed: 100, nap: 100, robot: 200, kicks: 200, aura: 200, tubeman: 200, sixseven: 200, dance: 250, floss: 250,
        shuffle: 250, backflip: 250, airspin: 300, moonwalk: 300, gangnam: 350, yuh: 350},
      song: {any: 250, 'concrete-veil': 300},
      card: {any: 200, manga: 250},
      entrance: {any: 100, warmup: 150, tpose: 150, powerup: 200, hero: 250},
      victory: {any: 350, chill: 250, punk: 500, smooth: 500, overload: 600}
    }
  };
  // ---------- bundles for real money: in the iPhone app, through the App Store ----------
  // product: the App Store product id (a consumable with this exact id in App Store Connect; ids can never be reused).
  // price: shown only until the App Store answers with the real price in the player's own currency, and in dev tools.
  // What one purchase gives: cases {tier: how many} (they open at once), and optionally mats {element: n}, coins and bucks.
  // tag: a ribbon on the card. pic: its picture (media/shop).
  // js/core/store.js sells them; LFProgress.grantPack hands them out, once per purchase.
  const packs = [
    // Advanced Cases, and credits to upgrade with what is in them (the owner, 2026-12-21: "Add something extra"). A crate costs 250 Platinum
    // Credits in the Shop, so on their own the crates were hardly the better buy; with the credits a dollar goes about 1.4 times as far here as
    // on Platinum Credits in the Duo, 1.7 in the Trio (tests/rarity.test.mjs). (Their product ids are from when they held 3 Small and 2 Large cases; nobody sees them.)
    {id: 'pack-advanced2', product: 'com.joshuaneely.labfighters.cases.small3', name: 'Advanced Case Duo', cases: {advanced: 2}, coins: 10000, price: '$3.99'},
    {id: 'pack-advanced3', product: 'com.joshuaneely.labfighters.cases.large2', name: 'Advanced Case Trio', cases: {advanced: 3}, coins: 20000, price: '$4.99', tag: 'Best value', hero: true},
    // Platinum Credits, smallest to largest: what each pack is in one line (its product, what it gives, its name, its price in the US, its
    // picture: tools/shop/packs.py). The product ids name a size, not an amount or a thing, so both can change without a new product.
    {id: 'pack-bucks-s', product: 'com.joshuaneely.labfighters.bucks.small', name: 'Stack', bucks: 100, price: '$0.99', pic: 'pc-stack'},
    {id: 'pack-bucks-sp', product: 'com.joshuaneely.labfighters.bucks.smallplus', name: 'Sample Rack', bucks: 350, price: '$2.99', pic: 'pc-rack'},
    {id: 'pack-bucks-m', product: 'com.joshuaneely.labfighters.bucks.medium', name: 'Specimen Tray', bucks: 650, price: '$4.99', pic: 'pc-tray'},
    {id: 'pack-bucks-l', product: 'com.joshuaneely.labfighters.bucks.large', name: 'Containment Case', bucks: 1400, price: '$9.99', pic: 'pc-case'},
    {id: 'pack-bucks-xl', product: 'com.joshuaneely.labfighters.bucks.xlarge', name: 'Cargo Pallet', bucks: 3000, price: '$19.99', pic: 'pc-pallet'},
    {id: 'pack-bucks-xxl', product: 'com.joshuaneely.labfighters.bucks.xxlarge', name: 'Lab Vault', bucks: 8000, price: '$49.99', pic: 'pc-vault'}
  ];
  // ---------- Platinum Credits buy credits (never the other way round) ----------
  // coins: the credits you get, the same at every level (the owner's numbers, 2026-12-18: 50 buy 2,500, and the bigger ones more than that
  // for their price: 10% and 20% more here); bucks: the Platinum Credits they cost. Those come from the packs above and, rarely, from specimen cases.
  const exchange = [
    {id: 'cr-small', coins: 2500, bucks: 50, pic: 'cr-s'},
    {id: 'cr-medium', coins: 13750, bucks: 250, pic: 'cr-m'},
    {id: 'cr-large', coins: 30000, bucks: 500, tag: 'Best value', pic: 'cr-l'}
  ];

  // ---------- the Bad Pass (the battle pass): js/core/pass.js, its screen js/ui/badpass.js, its offer at the top of the Shop js/ui/shop.js ----------
  // It runs on the liquid in your flask on Home (chemical.name): whatever a match adds to the flask (rating.win) goes into the
  // pass too. Losing takes some out of the flask, never out of the pass. need: how much of it fills a tier (you start on tier 1).
  // price: Platinum Credits to unlock the Bad lane. fill: what it costs to fill a whole tier yourself; one partly full costs that much less.
  // bad, free: what each lane gives over the whole pass (the owner, 2026-12-21; the free one is about a third of the other): credits (coins),
  // Platinum Credits (bucks) and construct cards of each rarity. n: of it, and level: so many more for every level you are, when you claim.
  // tiers: [the free reward, the Bad one] from tier 1. A name is an even share of what its lane gives of that. Anything else is the reward itself:
  // {skin: id}, a robot colour, with {arena: id} if an arena of its own comes with it (its floor: js/arena-kit.js FLOORS set, and
  // js/core/cosmetics.js WITH: whoever has the suit has it); {look: kind, id}, a dance, song, Title Card, entrance or victory (looks, above);
  // {case: tier}; {bundle}. Whatever is put on a tier shows by itself on the pass, in its offer and in the Shop. Tier 1's Bad reward is the
  // gift you get for buying the pass: the screen hands it over at once. big: every so many tiers is a big one, which the foot of the screen
  // looks ahead to. id: change it for a new pass, and everyone starts again at tier 1.
  const chemical = {name: 'Chemical X'};
  const pass = {
    id: 1, price: 300, need: 50, fill: 30, big: 10,
    bad: {coins: {n: 50000}, bucks: {n: 500, level: 6}, points: {n: 700}},      // points: class points, each tier's of one class
    free: {coins: {n: 17000}, bucks: {n: 168, level: 2}, points: {n: 260}},
    tiers: [
      ['coins', {skin: 'graffiti', arena: 'quantum-graffiti'}], ['points', 'coins'], ['points', 'points'], ['coins', 'points'], ['points', 'bucks'],
      ['bucks', 'points'], ['coins', 'points'], ['points', 'coins'], ['points', 'points'], ['points', {case: 'advanced'}],
      ['coins', 'bucks'], ['bucks', 'points'], ['points', 'coins'], ['points', 'points'], ['points', 'points'],
      ['points', 'bucks'], ['coins', 'points'], ['points', 'points'], ['points', 'coins'], ['points', {case: 'advanced'}],
      ['bucks', 'points'], ['coins', 'bucks'], ['points', 'points'], ['coins', 'points'], ['points', {case: 'advanced'}],
      ['bucks', 'coins'], ['coins', 'points'], ['points', 'points'], ['points', 'bucks'], [{case: 'large'}, {case: 'advanced'}]
    ]
  };

  // ---------- the daily gift: the present on Home. js/core/daily.js, shown by js/ui/daily.js ----------
  // One gift a day, in this order, then from the start again: small ones first, the big one last. A missed day costs nothing: the next one
  // waits. Nine, as the box has nine pockets (tools/gift/box.py). Gifts: {coins}, {bucks}, {bundle}, {cats} and {case: tier}.
  const daily = {gifts: [{coins: 400}, {bundle: 'small'}, {cats: {small: 3}}, {bundle: 'elements'}, {coins: 800}, {bundle: 'big'}, {cats: {large: 1}}, {case: 'small'}, {case: 'advanced'}]};

  // ---------- the daily goals: three a day, under the gifts in the same box. js/core/goals.js ----------
  // One of each slot, picked for the day. k: draw (a construct of yours, n times), fight (n matches), win (n of them), block (n shots with your walls), mix (n different
  // constructs in one match), strong (a win with half your health left). coins: credits, which grow with your level. never: constructs not to ask for (a Springtail needs mycelium). First guesses.
  const goals = {never: ['springtail'], slots: [
    {coins: 300, of: [{k: 'draw', n: 5}]},
    {coins: 400, of: [{k: 'fight', n: 3}, {k: 'win', n: 1}, {k: 'win', n: 2}]},
    {coins: 400, of: [{k: 'block', n: 6}, {k: 'mix', n: 5}, {k: 'strong', n: 1}]}
  ]};

  // ---------- the clearances screen: js/ui/exhibits.js ----------
  // A low glass tank for each clearance to come, and one glass pipe of Chemical X winding from tank to tank, past every reward of the research
  // road (milestones). cases: from the bottom of the screen up, in the order of their clearances (lab: which one; its name, what it gives and
  // what it takes are in labs; its cards and robot colours stand on pedestals in its tank).
  // exhibit: what plays in it, by its name in EXHIBITS (tools/arena3d/cases/index.mjs, which says how to make one). tag: what's sprayed on its
  // back wall (TAGS in tools/arena3d/cases/paint.mjs), tagAt: where, if not in its usual place [across, up].
  const exhibits = {
    cases: [
      {id: 'chain', lab: 2, exhibit: 'catch', tag: 'skull'},
      {id: 'ricochet', lab: 3, tag: 'anarchy'},
      {id: 'voltage', lab: 4, tag: 'bolt'},
      {id: 'quantum', lab: 5, tag: 'skull'},
      {id: 'volatile', lab: 6, tag: 'trefoil'},
      {id: 'critical', lab: 7, tag: 'anarchy'},
      {id: 'meltdown', lab: 8, tag: 'bolt'},
      {id: 'singularity', lab: 9, tag: 'eye'},
      {id: 'x', lab: 10, exhibit: 'mystery', tag: 'x'}
    ]
  };

  // ---------- matchmaking ----------
  const matchmaking = {
    wait: [1, 3],             // seconds of "Finding Opponent..." before one turns up
    spread: 75,               // opponents within this much Chemical X of you
    recent: 12,               // names not to meet again for this many matches
    versus: 5.4,              // seconds on the versus screen (js/present.js: the entrances, the panels slamming together, the
                              // details, whose arena it is and the record that will play, a hold, the cut into the arena); a tap goes straight in
    // a ranked bot that outranks you brings its own arena: one of these themes from the arena kit (js/arena-kit.js THEMES), the
    // same one for the same bot (picked by its name; index.html botArena). It is built while the versus screen is up
    botArenas: ['night-shift', 'lab'],
    // a bot's level when "Opponents are at your level" is off in the Balance Lab (match.botEven; the owner turned it on, 2026-12-28), by its own clearance: [as the clearance opens, as the next one does]. It
    // climbs from one to the other with the bot's Chemical X, give or take botLevelVary (picked at random), and never leaves the
    // two. In the last clearance it gets to the second number at botTop of Chemical X. They are between what players who win 55% and 62% of the
    // time, claim every reward and spend every credit have by then (tools/progress-sim.mjs): run it again when the rewards or the prices
    // change. A bot's cards have the upgrades that level takes (LFLevel.botCards).
    botLevels: {1: [1, 16], 2: [16, 31], 3: [31, 43], 4: [43, 53], 5: [53, 63], 6: [63, 72], 7: [72, 80], 8: [80, 86], 9: [86, 91], 10: [91, 95]}, botTop: 7200, botLevelVary: [-1, 0, 0, 1],
    // a bot's cards: the ones a player who climbed to its clearance would have, never because you have them (the owner, 2026-12-20: "a bot shouldn't have every
    // card in the game... hyper cards are hard to get, so not all of them will have them"). js/core/matchmaking.js: cardsFor
    cards: {
      // how many it plays with, the star and the wall among them, by its own clearance: [as the clearance opens, as the next one does], climbing like its level, give
      // or take vary (picked at random). Fewer, if its clearance hasn't opened that many. A cannon and its battery count as two
  count: {1: [0, 1], 2: [1, 1], 3: [1, 2], 4: [1, 2], 5: [2, 2], 6: [2, 3], 7: [2, 3], 8: [2, 3], 9: [3, 3], 10: [3, 4]}, vary: [-1, 0, 0, 1],   // Alpha 2.0: how many of its eight are specials (the rest are basics)
      // how likely it has a card at all, by rarity: [as the card's clearance opens, how much likelier with each clearance since], never more than most (a Standard: always)
      has: {Standard: [1, 0], Variant: [0.6, 0.12], Prime: [0.3, 0.15], Hyper: [0.2, 0.1]}, most: 0.95,
      // and how much rather it plays one it has, by rarity (a hard one to get is one you want to use); times its personality's own taste (personalities, deck)
      play: {Standard: 1, Variant: 1.5, Prime: 2, Hyper: 4}
    }
  };

  // ---------- playing people online ----------
  // FIGHT looks for a real player (js/net/online.js). url: the matchmaking server (server/, a Cloudflare Worker); null:
  // bots only. duels: false would mean nobody is paired and nobody can be challenged, while the server still carries accounts, friends, gifts, counting and the Balance Lab (it was so for a while
  // after the eight classes came, 2026-12-28). A duel sends the 32 constructs, their levels and the classes' rules (index.html, "live duels"; tests/duel-kits.test.mjs). Nobody found? A bot steps in by itself, and nothing says it is one: after wait seconds when someone else has the
  // game open (they are told you're looking, and may be about to join), after alone seconds when nobody does or the server
  // can't be reached. Both [from, to], another number every time.
  const online = {url: 'wss://lab-fighters.lab-fighters.workers.dev/ws', duels: true, wait: [7, 10], alone: [4, 6], debug: false};

  // ---------- who comes back ----------
  // on: the game tells our own server that it was opened today, that the start is done (the training was, now the specialization chosen), and how many ranked matches were against
  // people and against bots (js/net/count.js, server/src/count.js; npm run numbers reads it). Off: nothing is kept or sent.
  // The privacy policy (privacy.html) says so: change that first if this ever says more.
  const count = {on: true};

  // Founding Testers' flag and questions (js/core/notes.js, js/ui/notes.js; npm run notes reads what they say). Off: no flag, no question,
  // nothing kept or sent. It needs the server's part (server/src/notes.js) and the privacy policy's words, so those come first.
  //   perMatch: flags in one match; words: characters they may write; flag: what a flag can be; ask: a question each time one of these has
  //   just happened for the first time as a tester (match: a ranked match; case: a case opened; upgrade: a construct upgraded); hint: what the
  //   bubble over the flag says in their first match with it (\n: a new line, so that it breaks the same on every phone)
  const notes = {
    on: true, perMatch: 3, words: 240, hint: 'Something feel\noff, or great?\nTap this.',
    flag: [{id: 'confusing', text: 'Confusing'}, {id: 'unfair', text: 'Unfair'}, {id: 'broken', text: 'Broken'}, {id: 'loved', text: 'Loved it'}],
    ask: [
      {id: 'match', text: 'Did you know why you won or lost?', a: [{id: 'yes', text: 'Yes'}, {id: 'sort', text: 'Sort of'}, {id: 'no', text: 'No'}]},
      {id: 'case', text: 'Did that case feel worth it?', a: [{id: 'yes', text: 'Yes'}, {id: 'okay', text: 'It was okay'}, {id: 'no', text: 'No'}]},
      {id: 'upgrade', text: 'Getting that upgrade felt…', a: [{id: 'slow', text: 'Too slow'}, {id: 'right', text: 'About right'}, {id: 'fast', text: 'Too fast'}]}
    ]
  };

  // ---------- back into a match after a crash ----------
  // The game lost in the middle of a match (iOS closed the page, the app crashed or was closed) puts you straight back into it
  // on the next start (index.html, "back into a match"). within: seconds after which a match left that way is over instead (it
  // counts as a defeat, as it did before); tries: how many times one match may be taken up again, so a match that crashes the
  // game every time can't keep you in it; every: seconds between the saves of the match as it goes. A live match is also over
  // once the matchmaking server has given it to the other player (server/src/index.js: GRACE). wait: seconds at most that a live
  // match waits for the other phone to come back (the server's GRACE decides first; this is for a phone cut off itself as well).
  // grace: seconds the matchmaking server keeps a dropped phone's place (server/src/index.js: GRACE, the same number): a phone
  // on its way back waits that long for the server's answer before the match counts as lost.
  // Back in the app after it was put away or the phone locked (js/app/native.js, js/core/back.js). fresh: seconds away after which it starts afresh
  // if you were on a menu (a match is always gone on with)
  const back = {fresh: 300};
  const resume = {within: 600, tries: 2, every: 0.5, wait: 60, grace: 180};

  // ---------- bot difficulty ----------
  // Bots obey the same rules as you: same cards, cooldowns, damage and health. Only how well they play changes:
  // react: seconds before they notice something you did; pen: how slowly they draw (1 = the standard bot); block: chance to stop
  // a star they see coming (a wall, or a Water Bear in its way if they have one and know mirrors);
  // wallErr / aimErr: how far off their walls, bears and throws land (arena units, the arena is 400 wide);
  // lanePick: how often they aim for the gaps between your walls; guard: chance to put up a wall ahead of time (walls: at most);
  // gap: seconds between attacks; think: seconds between decisions; fumble: chance a gesture comes out wrong and makes nothing;
  // hunt: chance to squash your crawler; mirror: chance to answer your laser with a mirror; crawl, hand, ball, laser: how often
  // they play those cards (ballCool: a bomb while their star cools); curve: curve shots; combo: follow-ups (a throw through the
  // hole their crawler made, a star ready while it eats, a hand where your stars come through); keepFree: how often they hold their last slot back for a block;
  // odd: chance of an unusual move (chaotic bots). wits: how likely they are to mind their robot as a person does (the owner, 2026-12-25): leave a drawing to
  // block a shot, throw a star at one they can't block, wall up once hurt (botDrop and bot() in index.html). None in training.
  // That day they came to block more, most of all at the first clearances, and to attack a little less often and less well for it, so
  // that people win about as often as before and matches last longer: a middling scripted player, about nine in ten at first, about half at the top.
  // The tiers below are spread over the whole climb, so that bots get better at every clearance up to the last, along with their cards (matchmaking.cards) and their
  // level (the owner, 2026-12-20: "balance things along with the game skill"). Until then they stopped getting better at the fifth, and carried so many cards that
  // they threw fewer stars: the third clearance was the hardest and the last ones easier. Placed by playing thousands of matches headless against scripted people
  // of three skills: an average one wins about 9 in 10 at first, 2 in 3 halfway and a little under half at the top. A tier up wins more at every clearance.
  const skillKeys = ['react0', 'react1', 'pen', 'block', 'wallErr', 'aimErr', 'lanePick', 'guard', 'walls', 'gap0', 'gap1', 'think', 'fumble', 'hunt', 'mirror', 'crawl', 'hand', 'ball', 'ballCool', 'laser', 'curve', 'combo', 'keepFree', 'odd', 'wits'];
  const sk = (a) => Object.fromEntries(skillKeys.map((k, i) => [k, a[i]]));
  //                       react0 react1 pen  block wallE aimE lane guard walls gap0 gap1 think fumb hunt mirr crawl hand ball bCool laser curve combo keep odd
  const anchors = [
    {rp: 0, tier: 'Very Easy', s: sk([1.1, 1.6, 1.9, 0.3, 34, 51, 0.2, 0.14, 1, 4.6, 6.6, 0.6, 0.2, 0.05, 0.05, 0.05, 0.03, 0.1, 0.4, 0.02, 0, 0, 0, 0, 0.3])},
    {rp: 100, tier: 'Easy', s: sk([0.9, 1.3, 1.7, 0.34, 28, 44, 0.35, 0.15, 1, 4.1, 6.0, 0.5, 0.15, 0.12, 0.12, 0.1, 0.06, 0.14, 0.5, 0.04, 0.02, 0.05, 0.1, 0, 0.4])},
    {rp: 350, tier: 'Easy to Moderate', s: sk([0.75, 1.1, 1.55, 0.38, 22, 40, 0.5, 0.16, 2, 3.8, 5.6, 0.42, 0.11, 0.22, 0.22, 0.15, 0.1, 0.18, 0.6, 0.06, 0.06, 0.15, 0.2, 0, 0.45])},
    {rp: 850, tier: 'Moderate', s: sk([0.6, 0.9, 1.4, 0.41, 18, 30, 0.62, 0.18, 2, 3.0, 4.6, 0.35, 0.08, 0.32, 0.35, 0.2, 0.13, 0.22, 0.7, 0.08, 0.12, 0.3, 0.35, 0, 0.5])},
    {rp: 1700, tier: 'Moderate to Advanced', s: sk([0.48, 0.75, 1.28, 0.45, 14, 20, 0.75, 0.2, 2, 2.2, 3.7, 0.28, 0.05, 0.45, 0.5, 0.27, 0.17, 0.26, 0.8, 0.1, 0.2, 0.5, 0.5, 0, 0.5])},
    {rp: 3000, tier: 'Advanced', s: sk([0.38, 0.62, 1.18, 0.51, 11, 14, 0.85, 0.22, 2, 1.8, 3.3, 0.22, 0.03, 0.58, 0.65, 0.33, 0.21, 0.3, 0.9, 0.13, 0.28, 0.7, 0.5, 0, 0.5])},
    {rp: 4200, tier: 'Expert', s: sk([0.3, 0.52, 1.1, 0.58, 9, 10, 0.93, 0.26, 3, 1.6, 3.0, 0.16, 0.015, 0.68, 0.78, 0.37, 0.24, 0.32, 1, 0.15, 0.34, 0.85, 0.4, 0, 0.5])},
    {rp: 5600, tier: 'Master', s: sk([0.24, 0.42, 1.0, 0.66, 7, 8, 0.97, 0.3, 3, 1.4, 2.9, 0.12, 0.005, 0.78, 0.88, 0.4, 0.26, 0.34, 1, 0.17, 0.4, 1, 0.25, 0, 0.5])},
    {rp: 7000, tier: 'Grandmaster', s: sk([0.2, 0.34, 0.92, 0.75, 5, 6, 1, 0.34, 3, 1.2, 2.5, 0.08, 0, 0.86, 0.95, 0.45, 0.31, 0.38, 1, 0.21, 0.46, 1, 0.1, 0, 0.5])}
  ];
  // the tier names by Chemical X, as shown (the numbers above blend smoothly between their anchors, so difficulty never jumps)
  const tiers = anchors.map(a => [a.rp, a.tier]);
  // the first few matches are gentler still: multipliers on the blended numbers
  const newcomer = {matches: 3, block: 0.6, gap: 1.2, react: 1.25, aimErr: 1.25};

  // personalities: every bot has a way to play that it sticks to, so that playing bots shows you the different ways a player could (the owner, 2026-12-22: "I want them to
  // have like personalities and play styles"). Until then there were five that only nudged the numbers above, and measured, they all played the same match: 4 stars in 10, then bombs.
  // key: the cards it is built round, which it always brings (they count among its cards); a bot is only this kind if it could have them (matchmaking.cards.has, so a cannoneer is
  //   rare at the first clearance, and nobody keeps frogs before frogs open). any: one of these instead
  // play: what it goes for, and how much rather, of the cards it has. focus: how often an attack is one of those (the rest of the time it plays like anyone)
  // swap: [least, most] seconds till it changes its mind: it goes for one or two others of its cards, picked at random
  // mul, add: multipliers and additions on the numbers above; deck: how much rather it brings a card. odds: how common it is
  const personalities = {
    darts: {label: 'Dart Thrower', blurb: 'Salt stars, straight and curved', odds: 1.1, key: [], play: {spear: 1}, focus: 0.85, mul: {gap0: 0.8, gap1: 0.8, curve: 1.8, aimErr: 0.85, ball: 0.3, ballCool: 0.2}, add: {lanePick: 0.1, keepFree: -0.2},
      deck: {mirror: 1.5, bear: 1.3, hand: 1.3, duplicator: 2, elytra: 1.5}},
    cannon: {label: 'Cannoneer', blurb: 'Laser cannons and batteries', odds: 1.4, key: ['laser'], play: {laser: 3, spear: 1, hand: 0.4}, focus: 0.85, mul: {gap0: 1.2, gap1: 1.2, ball: 0.5, ballCool: 0.4}, add: {keepFree: -0.4},
      deck: {disco: 5, mirror: 2, octo: 1.5, tree: 1.5}},
    bears: {label: 'Bear Tamer', blurb: 'Water Bears, one after another', odds: 1, key: ['bear'], play: {bear: 3, spear: 1.2, elytra: 0.8, hand: 0.5}, focus: 0.85, mul: {gap0: 1.3, gap1: 1.3, ball: 0.5, ballCool: 0.5}, add: {keepFree: -0.2},
      deck: {elytra: 2.5, hand: 1.6, octo: 1.8}},
    crawlers: {label: 'Crawler Breeder', blurb: 'Crawlers through your walls, stars through the holes', odds: 1, key: ['crawler'], play: {crawler: 3, spear: 1, springtail: 0.8}, focus: 0.85, mul: {gap0: 0.85, gap1: 0.85, ball: 0.6, ballCool: 0.6}, add: {combo: 0.3, keepFree: -0.2},
      deck: {hand: 1.6, slime: 1.5, octo: 1.8, elytra: 1.5}},
    bombs: {label: 'Bomber', blurb: 'Bouncy Bombs off every wall', odds: 1, key: ['ball'], play: {ball: 3, puffs: 2.5, bunny: 1, spear: 0.6, duplicator: 0.8}, focus: 0.85, mul: {block: 0.8, guard: 0.7, gap0: 0.9, gap1: 0.9}, add: {keepFree: -0.4},
      deck: {puffs: 3, duplicator: 2, bunny: 1.5, crayon: 1.3}},
    fortress: {label: 'Fortress', blurb: 'Walls up first, then waits for openings', odds: 1, key: [], play: {wall: 3, hand: 1.6, tree: 3, duplicator: 0.6, elytra: 1, well: 1, spear: 2}, focus: 0.8, mul: {block: 1.3, guard: 1.8, mirror: 1.25, hunt: 1.25, gap0: 0.8, gap1: 0.8, ballCool: 0.6}, add: {walls: 1, keepFree: 0.2},
      deck: {hand: 2, tree: 4, mirror: 2, bear: 1.5, elytra: 2, well: 1.6}},
    frogs: {label: 'Frog Keeper', blurb: 'Croakers that catch what you send', odds: 1.5, key: ['frog'], play: {frog: 3, spear: 1.2, crawler: 0.7, octo: 1}, focus: 0.85, mul: {gap0: 0.68, gap1: 0.68, ball: 0.5, ballCool: 0.5}, add: {keepFree: -0.2},
      deck: {octo: 3, crawler: 1.6, bear: 1.4, hand: 1.3}},
    slimes: {label: 'Slime Rancher', blurb: 'Wears things down, then feeds the slime', odds: 1.2, key: ['slime'], play: {slime: 3, spear: 1.6, crawler: 0.8}, focus: 0.85, mul: {gap0: 0.9, gap1: 0.9, ballCool: 0.6}, add: {keepFree: -0.2},
      deck: {crawler: 1.6, ball: 1.3, elytra: 1.4, duplicator: 1.5}},
    fungi: {label: 'Mycologist', blurb: 'Mycelium first, springtails out of it', odds: 1.6, key: ['fungus'], play: {fungus: 3, springtail: 3.5, spear: 1.2, tree: 0.8}, focus: 0.85, mul: {ball: 0.5, ballCool: 0.4}, add: {keepFree: -0.2},
      deck: {springtail: 12, tree: 1.6, bear: 1.4, mirror: 1.3, puffs: 0.15, crayon: 0.15, bunny: 0.15}},   // (fire would burn its own mycelium)
    fire: {label: 'Pyromaniac', blurb: 'Sets everything alight', odds: 1.6, key: ['crayon'], play: {crayon: 3, bunny: 2.5, puffs: 2.5, spear: 0.8}, focus: 0.65, mul: {gap0: 1.35, gap1: 1.35, block: 0.7, guard: 0.6, ballCool: 0.6}, add: {keepFree: -0.4},
      deck: {bunny: 4, puffs: 4, ball: 1.3, fungus: 0.15, tree: 0.15, springtail: 0.15}},
    theorist: {label: 'Theorist', blurb: 'Rifts, 8 Balls, doubles and copies', odds: 1.5, any: ['well', 'rift', 'duplicator', 'octo'], play: {well: 2.5, rift: 3, duplicator: 2.5, octo: 2.5, spear: 1.2}, focus: 0.85, mul: {gap0: 0.6, gap1: 0.6, ballCool: 0.7}, add: {combo: 0.2, keepFree: -0.2},
      deck: {well: 2, rift: 2, duplicator: 2, octo: 2, disco: 1.4}},
    balanced: {label: 'All-rounder', blurb: 'Mixes it up, and changes plan mid-match', odds: 1.6, key: [], play: {}, focus: 0.7, swap: [16, 28], mul: {}, add: {}, deck: {}},
    chaotic: {label: 'Wild Card', blurb: 'Unpredictable', odds: 0.6, key: [], play: {}, focus: 0.9, swap: [5, 10], mul: {aimErr: 1.4, curve: 1.6, gap0: 0.75, gap1: 1.25, lanePick: 0.7}, add: {odd: 0.2}, deck: {}}
  };
  const personalityAgain = 3;      // no bot plays like any of the last few you met, while there are others it could be

  // the bot in the training's battle (index.html: tutMatch): it throws, blocks now and then, and sets a trap or sends a specimen once in a while. Both sides start at full health, so it is a real
  // battle (the owner, 2026-12-20: "it was too easy"). firstMove: seconds before it starts. ease: what each loss in a row takes off it (up to three), so nobody is stuck.
  // Measured headless (2026-12-28): someone slow who aims badly wins about 6 in 10 first tries, someone average 8 or 9 in 10, and doing nothing at all lasts about 50 seconds.
  //                       react0 react1 pen  block wallE aimE lane guard walls gap0 gap1 think fumb hunt mirr crawl hand ball bCool laser curve combo keep odd
  const training = {
    skill: Object.assign(sk([1.6, 2.2, 1.9, 0.12, 40, 90, 0.2, 0.2, 1, 7.4, 10, 0.55, 0.14, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0]), {firstMove: 1.8}),
    ease: {gap: 1.3, react: 1.15, aimErr: 1.25, block: 0.75, guard: 0.8}
  };

  // ---------- opponents' names and everyone's profile icons ----------
  const names = {
    a: ['Quark', 'Ion', 'Proton', 'Beaker', 'Flask', 'Atom', 'Neutron', 'Pipette', 'Helix', 'Isotope', 'Vapor', 'Catalyst', 'Photon', 'Plasma', 'Fizz', 'Bunsen', 'Gamma', 'Nova', 'Titan', 'Volt', 'Meson', 'Lepton', 'Boson', 'Titr8', 'Crystal', 'Ozone', 'Neon', 'Argon', 'Cobalt', 'Kelvin'],
    b: ['Kid', 'Hunter', 'Bandit', 'Wiz', 'Ace', 'Ninja', 'Rider', 'Fox', 'Storm', 'Byte', 'Pro', 'Lord', 'Chef', 'Pilot', 'Spark', 'Mage', 'Hawk', 'Bear', 'Boss', 'Duke', 'Tank', 'Jet', 'Moth', 'Owl'],
    solo: ['DrFizz', 'LabRat', 'SaltyStar', 'MadChemist', 'Bunsen_Burner', 'mol3cule', 'acidrain', 'PeriodicPete', 'covalent', 'NobleGas', 'Hydra', 'redox', 'Titration', 'beakerbreaker', 'ProfessorPop', 'MissMolar', 'xXNeutronXx', 'stoich', 'catalyzed', 'ionic_bond']
  };
  const icons = [
    {id: 'Na', c: '#f29a1d'}, {id: 'Cl', c: '#3fae2a'}, {id: 'Si', c: '#1ca3b8'}, {id: 'O', c: '#e2434b'},
    {id: 'H', c: '#4a6cf0'}, {id: 'F', c: '#a3a316'}, {id: 'C', c: '#4d5b66'}, {id: 'Ag', c: '#8e9eb0'},
    {id: 'He', c: '#ef5da8'}, {id: 'Ne', c: '#ff6a2b'}, {id: 'Au', c: '#d4a017'}, {id: 'U', c: '#58b81e'}
  ];

  return {
    few, olds, premium,
    save: {key: 'labfighters', version: 3, history: 20, settled: 60},
    labs, school, home, back, rating, catalysts, coins, upgradeCoins, upgradeCoinsStep, player, cases, looks, bundles, milestones, crates, shop, deals, keepers, packs, exchange, chemical, pass, daily, goals, exhibits, matchmaking, online, count, notes, resume,
    difficulty: {keys: skillKeys, anchors, tiers, newcomer, personalities, personalityAgain, training},
    names, icons,
    // what your robot does when you win (clips in js/moves.js; its shot: VICTORIES in js/present.js; its icon: js/ui/profile.js); pro.cele is yours, a bot picks one at random
    // the versus and victory / defeat screens (js/present.js). Each player's Title Card (js/present-cards.js), entrance
    // and title; these are the defaults for anyone who hasn't chosen (you, and online players whose phone sends none): the owner's
    // black concrete floor, for everyone (2026-12-17)
    present: {defaults: {you: {card: 'concrete', entrance: 'guard'}, foe: {card: 'concrete', entrance: 'point'}},
      botCards: ['concrete', 'concrete', 'concrete', 'concrete', 'concrete', 'concrete', 'comic', 'manga'],   // what bots wear: mostly that too
      botEntrances: ['point', 'beckon', 'guard', 'flex', 'dab', 'shh', 'salute', 'tpose', 'hero', 'warmup', 'powerup']},
    celebrations: [{id: 'flex', name: 'Flex'}, {id: 'wiggle', name: 'Wiggle'}, {id: 'dance', name: 'Dance'}, {id: 'gangnam', name: 'Gangnam'}, {id: 'yuh', name: 'YUH'},
      {id: 'floss', name: 'Floss'}, {id: 'goggles', name: 'Goggles'}, {id: 'sixseven', name: '6 7'}, {id: 'shuffle', name: 'Shuffle'}, {id: 'moonwalk', name: 'Moonwalk'},
      {id: 'robot', name: 'Robot'}, {id: 'aura', name: 'Aura'}, {id: 'tubeman', name: 'Tube Man'}, {id: 'kicks', name: 'Kicks'},
      {id: 'fistpump', name: 'Fist pump'}, {id: 'leap', name: 'Jump'}, {id: 'cheerup', name: 'Hooray'}, {id: 'wave', name: 'Wave'}, {id: 'crossed', name: 'Crossed'},
      {id: 'dab', name: 'Dab'}, {id: 'shh', name: 'Shh'}, {id: 'nap', name: 'Nap Time'}, {id: 'cold', name: 'Ice Cold'},
      {id: 'airspin', name: 'Air Spin'}, {id: 'backflip', name: 'Backflip'}, {id: 'bow', name: 'Bow'}],
    // the victory cinematics (js/cine.js, js/cine-wins.js): the winner's short film between a ranked knockout and the results.
    // on: whether they play at all; onLoss: whether you see the winner's when you lose (theirs, as their phone picked it)
    cine: {on: true, onLoss: true},
    // your robot's colour (js/avatar.js paints its suit; pro.skin is yours). The first is everyone's, and those in looks (above) come out of
    // cases. lab: n unlocks it when you first reach that clearance; pass: won on the Bad Pass; shop: only sold in the Shop's Boutique. Any skin can also be handed out another way (a case, a gift) into pro.skins.
    // finish: plastic (the default), metal (the chrome's reflections, coloured), glow (lit from inside at its edges),
    // shimmer (its colour turns as it moves), graffiti (a suit of its own: painted cloth, shell, rubber and steel armour, and the
    // paint lifting off it in a wave of spray every few seconds: js/bot-graffiti.js). spray: the paint it is sprayed on with, if not its own colour.
    // short: its name where there is little room (a tier of the Bad Pass, a tile in Customize). dev: the game's maker's alone (the Developer
    // suit, finish 'dev': a glowing grid and a scan of light, js/avatar.js DEV): only the phone the server knows as theirs gets it (LFProgress.maker),
    // nobody else sees it in their lists, and it is never won, sold, given or worn by a bot (README, "The Developer suit").
    // tester: the testers' own (the Test Subject suit, finish 'subject': black, its seams glowing, its visor cracked: js/avatar.js SUBJECT): only a gift
    // from the owner's phone gives it (js/core/gifts.js), and whoever hasn't got it never sees it in their lists. Never sold, won or worn by a bot.
    // The first is the robot as it was made: white.
    skins: [
      {id: 'classic', name: 'Classic', col: '#f2f6f7'},
      {id: 'red', name: 'Red', col: '#ef3b33'},
      {id: 'blue', name: 'Blue', col: '#2f86ff'},
      {id: 'green', name: 'Green', col: '#2fcf5f'},
      {id: 'yellow', name: 'Yellow', col: '#ffc21f'},
      {id: 'black', name: 'Black', col: '#2a2f38'},
      {id: 'toxic', name: 'Toxic', col: '#7dff2e', finish: 'glow', lab: 2},
      {id: 'frost', name: 'Frost', col: '#6cbcff', finish: 'metal', lab: 3},
      {id: 'gold', name: 'Gold', col: '#ffbf3a', finish: 'metal', lab: 4},
      {id: 'quantum', name: 'Quantum', col: '#9b5cff', finish: 'shimmer', lab: 5},
      {id: 'rubber', name: 'Rubber', col: '#ff5f22', shop: true},
      {id: 'splat', name: 'Splat', col: '#ff2a96', finish: 'glow', shop: true},
      {id: 'chrome', name: 'Chrome', col: '#dfe9f2', finish: 'metal', shop: true},
      {id: 'graffiti', name: 'Quantum Graffiti', short: 'Graffiti', col: '#2c2e33', finish: 'graffiti', spray: '#ff0087', pass: true},
      {id: 'dev', name: 'Developer', short: 'Dev', col: '#0d0f16', finish: 'dev', spray: '#19e3ff', dev: true},
      {id: 'subject', name: 'Test Subject', short: 'Subject', col: '#14181a', finish: 'subject', spray: '#54ff1f', tester: true}
    ],
    // the match music: in every match one player is picked at random to be "on Aux", and a song from their records plays
    // through it (js/songs/<id>.js holds each, made by tools/song_embed.py). starter: everyone has it; any other is won
    // (into pro.songs: out of a case, if it is in looks, or LFProgress.unlockSong). A bot has them all. The DJ in the arena plays them. cover: the art on its record's label
    // (made by tools/vinyl/cover.py); without one the label is blank. show: its lights on the arena, below.
    songs: [
      {id: 'bass-house', name: 'Noxinity', col: '#7dff3a', cover: 'media/covers/bass-house.webp?v=1', starter: true, show: {look: 'checks', col2: '#19e0a0', col3: '#ffe600'}},
      {id: 'bass-battle', name: 'Blue Ice', col: '#8fa2ff', cover: 'media/covers/bass-battle.webp?v=1', show: {look: 'waves', col2: '#f4a8ff', col3: '#7ff3e4'}},
      {id: 'concrete-veil', name: 'Phase Shift', col: '#ffa52e', cover: 'media/covers/concrete-veil.webp?v=1', show: {look: 'venom', col2: '#ff4d6a', col3: '#b13cff'}},
      {id: 'flashpoint', name: 'Stillblade', col: '#e8c28a', cover: 'media/covers/flashpoint.webp?v=2', show: {look: 'waves', col2: '#e0503a', col3: '#3fae84'}},
      {id: 'nightshade', name: 'Fallout', col: '#b06bff', cover: 'media/covers/nightshade.webp?v=1', show: {look: 'liquid', col2: '#ff5fd2', col3: '#36d6ff'}},
      {id: 'catalyst', name: 'Overload', col: '#ff5fc4', cover: 'media/covers/catalyst.webp?v=1', show: {look: 'liquid', col2: '#ffc2ec', col3: '#8f6bff'}},
      {id: 'malicia', name: 'Malicia', col: '#1fdce0', cover: 'media/covers/malicia.webp?v=1', show: {look: 'checks', col2: '#ff3fa0', col3: '#c8ff1f'}},
      {id: 'acid-loop', name: 'Acid Loop', col: '#f2ff00', cover: 'media/covers/acid-loop.webp?v=1', show: {look: 'waves', col2: '#7dff1a', col3: '#ff7a00'}},
      {id: 'crash-course', name: 'Crash Course', col: '#14cf96', cover: 'media/covers/crash-course.webp?v=1', show: {look: 'checks', col2: '#ff5f5a', col3: '#ffe3b3'}},
      {id: 'daybreak', name: 'Daybreak', col: '#ff7466', cover: 'media/covers/daybreak.webp?v=1', show: {look: 'liquid', col2: '#ffd27a', col3: '#2fc4b2'}},
      {id: 'redline', name: 'Redline', col: '#ff2b2b', cover: 'media/covers/redline.webp?v=1', show: {look: 'venom', col2: '#ff8a3c', col3: '#ffe9cf'}},
      {id: 'tumbao', name: 'TUMBAO', col: '#4a5cff', cover: 'media/covers/tumbao.webp?v=1', show: {look: 'waves', col2: '#ff8412', col3: '#ff5c80'}},
      {id: 'low-end', name: 'Flashpoint', col: '#ffe23d', cover: 'media/covers/low-end.webp?v=1', show: {look: 'venom', col2: '#ff7a1f', col3: '#ff2f5e'}},
      {id: 'main-event', name: 'Main Event', col: '#fff1d6', cover: 'media/covers/main-event.webp?v=1', show: {look: 'checks', col2: '#ffb347', col3: '#5f8dff'}}
    ],
    // songs taken out of the game for now (the owner, 2026-12-22): nobody sees, wins or hears them, but whoever had one still has it in
    // their save. To bring one back, move its line up into songs, and its id into looks.kinds.song.pool.
    songsAway: [
      {id: 'raw-contour', name: 'Raw Contour', col: '#ff4a5e', show: {look: 'waves', col2: '#ff9a3c', col3: '#ff2fb0'}}
    ],
    // the arena's light show (js/show.js, tools/arena3d/show.mjs): the song in light round the arena, never on the field: up the walls, out along
    // the sides and behind the far end, coming from the end of whoever
    // is on Aux. Every song has one by itself; its line above may choose show: {look: 'checks' (blocks), 'venom' (flames), 'liquid' or 'waves', col2: its
    // second colour}. col3: the colour its chorus burns in. heat: how wild a chorus gets (0: never). around: how bright the ground's part is, of the walls' (1); drawing: how much of it is left while you draw or aim;
    // sandbox: how much of it the Sandbox's quiet music has; rise, fall: seconds it takes to come up and to go out; hits: whether the Aux
    // player's hits send a wave of it; momentum: how much brighter a run of them makes it, at most; hold: seconds that takes to die down.
    show: {on: true, around: 0.9, heat: 1, drawing: 0.45, sandbox: 0.6, rise: 1.2, fall: 1.6, hits: true, momentum: 0.35, hold: 7},
    // what you can say in a match against someone else (js/ui/talk.js): the speech bubble at the bottom left. say: in the order shown.
    // id: what travels to the other phone, so never change one in use. back: what a bot may answer. gap: seconds before you can speak
    // again; stay: seconds a bubble stays. bot: how often one wishes you luck (hello), hi seconds in; how often it answers (back), after wait;
    // how often it says 'Good game!' once the match is over (gg), ggAt seconds after; and how long after that it goes, and answers no more (gone)
    talk: {gap: 2, stay: 2.8,
      say: [
        {id: 'luck', text: 'Good luck!', back: ['luck']},
        {id: 'nice', text: 'Nice!', back: ['yeah', 'boom']},
        {id: 'yeah', text: 'Yeah!', back: ['uhoh', 'nice']},
        {id: 'boom', text: 'Boom!', back: ['uhoh', 'nice']},
        {id: 'uhoh', text: 'Uh oh!', back: ['boom', 'yeah']},
        {id: 'gg', text: 'Good game!', back: ['gg']}
      ],
      bot: {hello: 0.35, hi: [1.5, 4], back: 0.6, wait: [1.1, 2.6], gg: 0.45, ggAt: [2, 7], gone: [12, 26]}},
    // the Lab Assistant's hologram on Home (js/ui/assistant.js): the leaderboard is up for board seconds (its best rows players, you among
    // them or last), then so many plays (the filmed highlights: js/highlights.js), then the leaderboard again. It is asked for afresh
    // every fresh seconds.
    assistant: {board: 9, plays: 2, rows: 5, fresh: 120},
    // the News key at the top of Home (js/ui/news.js), the newest first. id: its own for good (it is how a phone remembers what you have
    // seen). tag: new, event or offer. card: the construct it shows, whose page it opens; or pic, its picture, and to, the page it opens
    // ('pass', 'shop', 'social', or 'create', the Creation Lab), or look, the tab of Customize it opens ('victory', 'dance'...). Take an entry out once it is over.
    news: [
      ...(few ? [{id: 'older-cards', tag: 'new', name: 'The older cards are back', card: 'laser'}, {id: 'eight-classes', tag: 'new', name: 'Eight specializations', pic: 'media/shop/p-mix.webp?v=2', to: 'build'}, {id: 'four-types', tag: 'new', name: 'Four types, one loop', pic: 'media/shop/p-mix.webp?v=2', to: 'build'}] : [{id: 'eight-slots', tag: 'new', name: 'Eight slots, eight classes', pic: 'media/shop/p-mix.webp?v=2', to: 'build'}]),
      {id: 'catalysts', tag: 'new', name: 'Catalysts', pic: 'media/shop/x-large.webp?v=1', to: 'shop'},
      {id: 'daily-goals', tag: 'new', name: 'Daily goals', pic: 'media/shop/cr-m.webp', to: 'gifts'},
      {id: 'records-4', tag: 'new', name: 'Eleven new records', pic: 'media/station/tab-music.webp', look: 'music'},
      {id: 'elytra-shield', tag: 'new', name: 'Elytra Shield', card: 'elytra'},
      {id: 'molten-bunny', tag: 'new', name: 'Molten Bunny', card: 'bunny'},
      {id: 'rift', tag: 'new', name: 'Dimension Rift', card: 'rift'},
      {id: 'octo', tag: 'new', name: 'Mimic Octopus', card: 'octo'},
      {id: 'springtail', tag: 'new', name: 'Springtail', card: 'springtail'},
      {id: 'duplicator', tag: 'new', name: 'Duplicator', card: 'duplicator'},
      {id: 'disco-ball', tag: 'new', name: 'Disco Ball Refractor', card: 'disco'},
      {id: 'flaming-crayon', tag: 'new', name: 'Flaming Crayon', card: 'crayon'},
      {id: 'sentient-slime', tag: 'new', name: 'Sentient Slime', card: 'slime'},
      {id: 'ninja', tag: 'new', name: 'The Ninja victory', pic: 'media/news/ninja.webp', look: 'victory'},
      {id: 'keepers', tag: 'new', name: 'Three new shops', pic: 'media/shop/k-dizzy-still.webp', to: 'shop'},
      {id: 'hazard-puffs', tag: 'new', name: 'Hazard Puffs', card: 'puffs'},
      {id: 'foxfire-fungus', tag: 'new', name: 'Foxfire Fungus', card: 'fungus'},
      {id: 'tree-wall', tag: 'new', name: 'Tree Wall', card: 'tree'},
      {id: 'graffiti-arena', tag: 'offer', name: 'Quantum Graffiti suit and arena', pic: 'media/badpass/bot-graffiti.webp', to: 'pass'},
      {id: 'croaker', tag: 'new', name: 'Croaker', card: 'frog'},
      {id: 'eight-ball', tag: 'new', name: 'Gravity 8 Ball', card: 'well'}
    ],
    // your own lab (the Customize Lab screen: js/ui/customize.js, js/core/mylab.js, js/core/cosmetics.js). devUnlockAll: every
    // item is yours to try (off since 2026-12-21: Brick sells them in the Shop, and whoever played before then keeps them all). inBattle: saving your lab makes it
    // the room your matches are fought in, your duels too (everyone who hasn't is in the classic lab, and duels in the club)
    lab: {devUnlockAll: false, inBattle: true},
    // developer tools: off unless the URL says ?dev=1 (remembered until ?dev=0), or the page is served from this computer
    dev: {param: 'dev', hosts: ['localhost', '127.0.0.1'], key: 'labfighters.dev'}
  };
})();
if (LF_CONFIG.few) {                 // the clearances and the road open the older cards that are in play (olds), as they did; where one that isn't was, there are class points instead
  const C = window.LF_CONFIG, has = k => C.olds.includes(k), forms = C.olds.length ? ['spear', 'wall', 'mirror'] : ['spear', 'wall'];
  for (const l of C.labs) l.cards = l.cards.filter(k => forms.includes(k) || has(k));
  for (const n in C.milestones) {    // (the first of them still comes with the first win: they move up)
    const L = C.milestones[n].filter(m => has(m[1].construct)).map(m => m[1]); C.milestones[n] = C.milestones[n].map(([at, r]) => [at, r.construct ? L.shift() || {bundle: 'elements'} : r]);
  }
  C.news = C.news.filter(q => !q.card || has(q.card)); if (!C.olds.length) C.news = C.news.filter(q => q.id !== 'older-cards');
  for (const q of C.exhibits.cases) if (q.exhibit === 'catch' && !has('hand')) delete q.exhibit;   // (the rubber hand)
  // with four cards to raise instead of eight, a player's level climbs sooner (tools/progress-sim.mjs), and so do the bots'
  C.matchmaking.botLevels = {1: [1, 20], 2: [20, 35], 3: [35, 47], 4: [47, 58], 5: [58, 70], 6: [70, 80], 7: [80, 88], 8: [88, 95], 9: [95, 98], 10: [98, 99]};
  // the bots' ways to play, of those four types: whoever is built round a card that isn't in play is out, and two are built round the new ones
  const P = C.difficulty.personalities; for (const k in P) { if (P[k].any) P[k].any = P[k].any.filter(has); if (P[k].any ? !P[k].any.length : !P[k].key.every(has)) delete P[k]; }
  Object.assign(P.darts, {blurb: 'Projectiles, straight and curved', play: {spear: 3, beast: 0.6, trap: 0.4}});
  Object.assign(P.fortress, {blurb: 'Walls and traps first, then waits for openings', play: {wall: 3, trap: 1.6, spear: 2, beast: 0.6}});
  P.tamer = {label: 'Beast Tamer', blurb: 'Specimens, one after another', odds: 1.1, key: [], play: {beast: 3, spear: 1.4}, focus: 0.85, mul: {gap0: 0.95, gap1: 0.95, hunt: 1.3}, add: {keepFree: -0.2}, deck: {}};
  P.trapper = {label: 'Trapper', blurb: 'Traps down first, then projectiles', odds: 1.1, key: [], play: {trap: 3, spear: 2, beast: 0.8}, focus: 0.85, mul: {gap0: 0.9, gap1: 0.9, guard: 1.2}, add: {keepFree: -0.2}, deck: {}};
}
