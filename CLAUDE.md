# Bad Chemistry Alpha 2.0: this copy is finished with

**Since 2026-12-28 this is the main game: it is on `main` (`~/lab-fighters`), by the owner's decision. Work there, by its CLAUDE.md. Don't change anything here.** What follows is how this copy was kept until then.

This folder (`~/bad-chemistry-alpha-2`, branch `alpha-2`) is a **separate copy** of Bad Chemistry, made on 2026-12-25 to try a new design. The live game, the one testers have on their phones, is `~/lab-fighters` on `main`.

- **Never merge or push this branch to `main`.** Everything on `main` goes to every tester's phone the next morning. If the owner wants something from here in the live game, move just that piece, in `~/lab-fighters`, by its rules.
- **Finished work here is committed to `alpha-2`** when its tests pass, only the files you changed (`git add <paths>`). The GitHub repo is public: the owner said yes to pushing this branch there (2026-12-26); it reaches no tester.
- **It keeps to itself:** its own save (`badchem-alpha2`), no matchmaking server, no counting, no testers' notes (`js/config.js`). Don't turn those back on without asking: they are the live game's.
- **It is not in any app yet.** `ios/` and `android/` are the live game's, and their updater fetches the live game. An Alpha 2.0 app would need its own app id and no updater, or its own; ask first.
- **Play it:** `npm run phone` here (`tools/phone.mjs`), then the address it says: on a phone on the same Wi-Fi, or http://localhost:8080 on this Mac. It serves the folder as it is, so a change is there on the next reload.

## What is different

- **Four types for now, one loop** (the owner, 2026-12-26): walls block projectiles, projectiles destroy traps and specimens, traps catch and destroy specimens, specimens destroy walls. **None of it is absolute: it is health against damage**, so levels can turn any of it round. `LF_CONFIG.few` (`js/config.js`, on); add `?eight` to the address for the eight slots, reflectors and specials below, all still there.
  - Four slots, each for its own type: a line is the wall, a tick (✓, ^ or V) the projectile, a U the trap (the U was my pick), an X the specimen. `ONLY` in `js/core/classes.js`; in that order each beats the next, the last the first.
  - **Trap** (`CARDS.trap`, a fifth form): `trapSet`, `trapStep`, `trapHurt` in `index.html`; `TRAPS` in `tools/arena3d/basics.mjs`. A specimen it holds bites back (`CARDS.beast.trapK`). **Specimens bite walls** (`breaks`, `wallK`; `beastGnaw`) where they used to climb them; the Water Bear and trees are as they were.
  - `tests/alpha2.test.mjs` plays every meeting at equal and unequal levels. Traps aren't sent over a duel (duels are off here).
- **Eight slots, eight shapes** (the owner; off for now, see above): line across, tick, L, U, 2, H, X, lightning bolt. A shape summons whatever card is in its slot. `LFClass.SLOTS` in `js/core/classes.js`; `ob.deck` in the save; the trained reader is `js/core/strokes.js` (`tools/strokes/`).
- **In a battle all of them stand along the bottom** (the owner, 2026-12-25), each under its symbol, so you can see what makes what: `#slotsYou`, `slotUI()` in `index.html`. A card cools down in its own place. Only `C.slots` (three) can cool at once, as before: with that many cooling the others go dark. The other side's three small sockets, top right, are as they were
- **Eight classes, 32 starters** (the owner, 2026-12-28; they replaced the seven of 2026-12-25): Kinetic, Fluid, Thermal, Cryogenic, Biotic, Reactive, Charge, Mineral. Each has a wall, a projectile, a trap and a specimen, and **each of the 32 has rules of its own**. `CLASSES`, `KITS` in `js/core/classes.js`; what each does in a line: `KITSAY` in `index.html`.

  | | wall | projectile | trap | specimen |
  |---|---|---|---|---|
  | Kinetic | Crash Wall: gives back all it took, in a radius, when broken | Sentient Slime: snowballs | *Spring Plate: throws it back* | Slinky: faster and stronger as it walks, a wall resets it |
  | Fluid | Tide Wall: 1.5 wide, four thin sections | Wave: in five parts, what isn't stopped goes on | *Whirlpool: pulls in* | Water Bear (a trial: "we could try") |
  | Thermal | Smelter Wall: broken, a Molten Kangaroo of what it took | Bouncy Bomb | *Magma Vent: erupts, floor burns* | Molten Kangaroo: hops, landings hurt |
  | Cryogenic | Frost Wall: slows theirs near it | Ice Flurry: six shards | *Freeze Plate: frozen, hit double* | *Penguin: slides, slows* |
  | Biotic | Tree Wall: grows | Thorn Ball: grows as it flies | Venus Flytrap: grows with each meal | *Axolotl: heals* |
  | Reactive | Acid Wall: spills acid when broken | Inhibitor: takes a thing's ability | Mutagen Pot: turns a specimen, half its health and half the specimen's | Acid Crawler |
  | Charge | Copper Wall: walls near each other get stronger | Arc Bolt: fastest, arcs on | Capacitor: charges while idle | Lab Bot (Home's robot): zaps |
  | Mineral | Silica Wall | Salt Shuriken | *Geode: its kill becomes a wall* | *Geode Beetle: a shell first* |

  - *In italics:* **the owner hasn't designed these eight yet; they are my stand-ins.** `LFClass.todo(id)`, and a strip of tape, MISSING (`.tdo`), wherever the card is shown. When the owner says what one should be, build that and take its `todo` away.
  - Their numbers are per card (`KIT` in `js/balance.js`, `NUM`/`KOF` in `index.html`); their rules are in the block "The eight classes' own rules". Some borrow an older construct's whole behaviour (slime, bomb, tree, bear, crawler): `LFClass.basic(id).base` says which type each still is.
  - Rules that were left open and are mine: releases, acid and fire hurt only the other side (a switch each); a neutralized thing keeps its health and damage and nothing else, for good.
  - `tests/kits.test.mjs` checks every rule; `tests/loop.test.mjs` plays every class against every class and prints the tables: run it after changing a number. `node tools/class-fights.mjs` plays whole matches, class against class, and says how many each wins (34 to 65 in 100 on 2026-12-28).
- **Your specialization** (the owner, 2026-12-28): Dr. Sky asks, then a wheel of eight characters, each the white lab robot in its class's aura with its specimen, each with its own act. `js/ui/spec.js`, `css/spec.css`, `tools/arena3d/wheel.mjs`, `aura.mjs`, the `spec-<class>` clips in `js/moves.js`. It gives you that class's four in your slots and its aura in matches (`ob.spec`). It belongs at the end of the training, which is off here, so it comes up on the first Home; again from the key at the top of the Lab. All 32 are in the Lab for now, so mixing can be tried.
- **A bot has a class too** (`spec` in `js/core/matchmaking.js`), and mostly its four (`matchmaking.ownClass`).
- **A basic is a form and a class.** Models: `tools/arena3d/basics*.mjs`, then `node tools/arena3d/build.mjs`. Pictures: `node tools/cards/basics.mjs`, then `tools/cards/basics.py`.
- **All other constructs are "specials"**: one class each, opened by Lab Clearances and yours at once.
- **Levels come from playing** (the owner): a card earns XP each time it is used in a ranked match, and a level takes that XP and points of its class. No card copies, no credits. `js/core/mastery.js`, `gainUse` and `doUpgrade` in `index.html`.
- **Three evolutions**, at levels 25, 50 and 75: a new name and look, and much stronger. Specials get the strength, not the look.
- **Cases, gifts, deals, kits and the pass give class points**, not cards (`js/config.js`, `js/core/inventory.js`).
- **Off for now:** Dr. Sky's training, duels and online play, the Creation Lab and atoms.
- **Tune the pace** with `node tools/progress-sim.mjs`; a ranked bot's level (`matchmaking.botLevels`) should stay near the player's.

## Rules that still hold

- **Every number or rule goes in the Balance Lab** (`js/balance.js`): a number (`st`, `grows`) or a switch (`onoff`). Read it as `CARDS.<construct>.<key>` or `C.<key>`, bump `balance.js?v=` in `index.html` and `balance-lab/index.html`, and say in your closing message which settings are new.
- **Bump `?v=`** of every script and style you change.
- **Tests run headless** (`node tests/<name>.test.mjs`). Never open visible windows. Tests of what Alpha 2.0 took out are listed in `tests/ALPHA2.md`.
- **Few words in menus, no sounds made by code, the game's own models wherever a construct is shown.** The old name (Lab Fighters) stays in folders and ids.

The live game's README describes everything the two share; where they differ, this file is right.
