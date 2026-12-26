# Bad Chemistry Alpha 2.0: where changes go

This folder (`~/bad-chemistry-alpha-2`, branch `alpha-2`) is a **separate copy** of Bad Chemistry, made on 2026-12-25 to try a new design. The live game, the one testers have on their phones, is `~/lab-fighters` on `main`.

- **Never merge or push this branch to `main`.** Everything on `main` goes to every tester's phone the next morning. If the owner wants something from here in the live game, move just that piece, in `~/lab-fighters`, by its rules.
- **Finished work here is committed to `alpha-2`** when its tests pass, only the files you changed (`git add <paths>`). The GitHub repo is public: ask the owner before pushing this branch there the first time.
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
- **Seven classes** (the owner): Thermal, Fluid, Structural, Gas, Conductive, Corrosive, Life. Each has five basics: a projectile, a wall, a reflector, a specimen and a trap. Classes are only a look for now; the owner means to give them benefits later.
- **A basic is a form and a class.** The fight knows the form (`kindOf(card)`: `spear`, `wall`, `mirror`, `beast`, `trap`), so its rules and numbers are the form's; the card (`thermal_shot`) says what it looks like and which level it is. Models: `tools/arena3d/basics.mjs`, then `node tools/arena3d/build.mjs`. Pictures: `node tools/cards/basics.mjs`, then `tools/cards/basics.py`.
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
