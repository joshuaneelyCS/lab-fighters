# Bad Chemistry: where changes go

The TestFlight iPhone app is where Bad Chemistry is played and tested, by the owner and by friends. Every change is meant to reach it. The website still deploys from `main` too, but it comes second.

- **While people are testing, the apps get one update a day** (the owner, 2026-12-23: every push used to be a 71 MB download for every tester, 43 on one day). Keep pushing finished work to `main` as always. About 4 in the morning, Mountain time, the *App web bundle* Action (`.github/workflows/app-web.yml`) sends out whatever is new on `main`. The website shows `main` within minutes.
  - **Say "it's on `main` and reaches the phones tomorrow morning"**, never that it is on the app already.
  - **Sending it out at once** (`gh workflow run app-web.yml`) goes to every tester too, so do it only when the owner says so.
  - **A server deploy or a `PROTO` bump** goes out with the game that needs it: when the owner agrees to one, ask to send the update out at the same time, or phones and server won't match until morning.
  - **When the owner says the testing is over:** put the `push` part back in `app-web.yml`, and undo this in here and in README.md.
- **A game change (`index.html`, `js/`, `css/`) reaches the app only once it is on GitHub's `main`** and that Action has run. It packs the game, signs it with the owner's key (the `LF_UPDATE_KEY` secret) and publishes it on the `app-web` release, and the app updates itself the next time it is opened. The app takes only updates signed with that key, from that one address, made for its runtime (`ios/App/App/WebUpdatePlugin.swift`); Apple rejected the first build for an updater that didn't check (guideline 2.5.2), so keep it that way: never add a way to change where updates come from, or to skip the signature. Work left on a feature branch, in a worktree or uncommitted is **not** on the app. Say so when you finish a feature that isn't on `main` yet.
- **A push doesn't start that Action for now, so there is no run to wait for.** Before saying a change is on the apps, check that a run after it passed (`gh run list --workflow app-web.yml --limit 3`).
- **A change to the app itself needs a new TestFlight build:** anything in `ios/`, a Capacitor plugin, `capacitor.config.json` or the icon. Build it with `npm run ios:ship` (Node 24: `export PATH=/opt/homebrew/opt/node@24/bin:$PATH`). If game code depends on that build, raise `runtime` in `tools/app/app.json`, `ios/App/App/WebUpdateCore.swift` and Android's `WebUpdateCore.java` together (`node tests/web-update.test.mjs` and `tests/web-update-android.test.mjs` check they match), so older apps don't download code they can't run. Both apps then need a new build.
- **The Android app** (`android/`, since 2026-12-21) takes the same signed game updates, once a day too, so a game change needs nothing more. A change in `android/`, `capacitor.config.json` or `tools/app/app.json` is built and published by the *Android app* Action when it reaches `main`: check that run too (`gh run list --workflow android-app.yml --limit 1`). Test game code that asks which app it is in (`Capacitor.getPlatform()`) for both. README.md, "The Android app".
- **Online play:** the matchmaking server is in `server/` (`npm run server:deploy`). If the duel protocol changes, bump `PROTO` in `js/net/online.js` and in `server/src/index.js` together.
- **Every game change goes in the Balance Lab too** (the owner, 2026-12-19). Any number, rule or behaviour you add or change on a construct becomes a setting in `js/balance.js` in the same piece of work: a number (`st`, `grows`), and a switch (`onoff`) for a rule the owner may want to turn off. The Balance Lab website (`balance-lab/`) shows whatever is in there by itself. Read it in the game as `CARDS.<construct>.<key>`, never as a number in the code; bump `balance.js?v=` in `index.html` and `balance-lab/index.html`; and say in your closing message which settings are new.
- **Tests run headless** (Chrome's headless shell, `node tests/<name>.test.mjs`). Never open visible windows.

The game used to be called Lab Fighters. The folder, the GitHub repo, the website address and a few ids still use that name on purpose (README.md, "The old name"); don't rename them.

The full setup is described in README.md, under "The iPhone app (TestFlight)".

## The game since 2026-12-28: Alpha 2.0 is the main game

The owner tried a new design in a copy of its own from 2026-12-25 ("Alpha 2.0", branch `alpha-2`, `~/bad-chemistry-alpha-2`) and made it the game on 2026-12-28. Work on it goes to `main`, as everything does; the copy stays only as it was. The README describes the parts the two share, and where it speaks of drawing gestures, card copies or atoms it means the game of before: **this section is right**.

- **Testers keep what they had.** `js/core/carry.js` (`LFCarry`) turns a save from before into one of this game, once, as it loads: level, credits, Chemical X and looks stay, spare cards and atoms become class points, and the old constructs' levels go to the four of the class they choose. All they had is kept as it was in `ob.was`. The save's version is 3 (`LF_CONFIG.save`), so an older app never writes over a newer cloud save. `tests/carry.test.mjs`.
- **Live duels are on** (`LF_CONFIG.online.duels`), since `PROTO` 4: a duel sends all 32 constructs, the older ones, their levels and the classes' rules. FIGHT looks for a player in your clearance and about your level, then a bot steps in. An older app (`PROTO` 3) finds only bots.
  - **A new construct, or a new rule of one, has to go to the other phone too:** `WIRE` (its number, never changed), `kitHead`/`kitIn`, `walkOut`/`walkIn`, `gaitOut`/`gaitIn`, `trapsOut`/`trapsFrom`, `shotKit`, `KITFX` in `index.html`, "live duels". Give it a scene in `tests/duel-kits.test.mjs` (both phones, no server); `tests/duel-online.test.mjs` plays every class through a local server.
- **Numbers published before the classes are not for this game.** Every pack of the Balance Lab carries `match.era`; one without it is ignored and the built-in numbers are played (`LFBalance.ours`, `heard`). The paths a server gets have no underscore (`wire`, `unwire`).

- **Four types for now, one loop** (the owner, 2026-12-26): walls block projectiles, projectiles destroy traps and specimens, traps catch and destroy specimens, specimens destroy walls. **None of it is absolute: it is health against damage**, so levels can turn any of it round. `LF_CONFIG.few` (`js/config.js`, on); add `?eight` to the address for eight slots that each take any card.
  - Four slots, each for its own type: a line is the wall, a tick (✓, ^ or V) the projectile, a U the trap (the U was my pick), an X the specimen. `ONLY` in `js/core/classes.js`; in that order each beats the next, the last the first.
  - **Trap** (`CARDS.trap`, a fifth form): `trapSet`, `trapStep`, `trapHurt` in `index.html`; `TRAPS` in `tools/arena3d/basics.mjs`. A specimen it holds bites back (`CARDS.beast.trapK`). **Specimens bite walls** (`breaks`, `wallK`; `beastGnaw`) where they used to climb them; the Water Bear and trees are as they were.
  - `tests/alpha2.test.mjs` plays every meeting at equal and unequal levels.
- **The older constructs are back, in four extra slots** (the owner, 2026-12-29: "restore the other cards we had"; of the ways I offered they chose four more slots beside the loop's own). Drawn with an L, a 2, an H and a lightning bolt, each takes any older card: Rubber Hand, Lithium Battery, Laser Cannon, Croaker, Mimic Octopus, Dimension Rift, Gravity 8 Ball, Foxfire Fungus, Hazard Puffs, Flaming Crayon, Springtail, Duplicator, Elytra Shield, Disco Ball Refractor (`olds` in `js/config.js`), and each class's Reflector. `LFClass.extra`, `extrasOf`, `fits`, `inPlay`; `?four` in the address turns them off.
  - The other six older ones are a class's own now: Sentient Slime, Bouncy Bomb, Tree Wall, Water Bear, Acid Crawler, and the Molten Bunny as the Kangaroo.
  - Clearances open them as they did before Alpha 2.0; whoever had one has it (`oldsIn` in `index.html`). *My calls:* each joins at the average level of your four, and levels up from there like any card; an Inhibitor takes their abilities too; a beam and a battery's shock break traps; a Wave or an Ice Flurry costs a Duplicator as one thing. Each is a setting in the Balance Lab (`oldsLv`, `reactive_shot.olds`, `laser.kTrap`, `battery.traps`, `duplicator.one`), as is how often bots bring them (`botOlds`).
  - `tests/olds.test.mjs`; in duels, the scenes named `old` in `tests/duel-kits.test.mjs` (`node tests/duel-kits.test.mjs old` runs those alone).
- **Eight slots, eight shapes** (the owner): line across, tick, L, U, 2, H, X, lightning bolt. A shape summons whatever card is in its slot. `LFClass.SLOTS` in `js/core/classes.js`; `ob.deck` in the save; the trained reader is `js/core/strokes.js` (`tools/strokes/`).
- **In a battle all of them stand along the bottom** (the owner, 2026-12-25), each under its symbol, the four older ones a little apart, so you can see what makes what: `#slotsYou`, `slotUI()` in `index.html`. A card cools down in its own place. Only `C.slots` (three) can cool at once, as before: with that many cooling the others go dark. The other side's three small sockets, top right, are as they were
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
- **Your specialization** (the owner, 2026-12-28): Dr. Sky asks, then a wheel of eight characters, each the white lab robot in its class's aura with its specimen, each with its own act. `js/ui/spec.js`, `css/spec.css`, `tools/arena3d/wheel.mjs`, `aura.mjs`, the `spec-<class>` clips in `js/moves.js`. It gives you that class's four in your slots and its aura in matches (`ob.spec`). It is the end of the training: on Home after its battle she introduces three of the eight, the wheel turning to each (`LF_CONFIG.school.meet`; her line for each class is `MEET` in `spec.js`), then says to choose; again from the key at the top of the Lab. All 32 are in the Lab for now, so mixing can be tried.
- **A bot has a class too** (`spec` in `js/core/matchmaking.js`), and mostly its four (Balance Lab, Match, "Constructs of their own class"), with older ones in its extra slots ("Bots bring older cards"). Eleven ways to play.
- **A basic is a form and a class.** Models: `tools/arena3d/basics*.mjs`, then `node tools/arena3d/build.mjs`. Pictures: `node tools/cards/basics.mjs`, then `tools/cards/basics.py`.
- **The older constructs are "specials" in the code** (`SPECIALS`): one class each, opened by Lab Clearances and yours at once.
- **An opponent is at your level and in your clearance** (the owner, 2026-12-28): a bot has your level, each of its cards the level of yours in the same slot, give or take one, never an evolution you don't have, and Chemical X from inside your clearance. `near` and `even` in `js/core/matchmaking.js`; for real players, `alike` in `server/src/index.js` (deployed with `PROTO` 4).
- **Levels come from playing** (the owner): a card earns XP each time it is used in a ranked match, a little more if you win, by the level of who you beat, and a level takes that XP and points of its class. The results say what each card earned. No card copies, no credits. `js/core/mastery.js`, `gainUse` and `doUpgrade` in `index.html`.
- **Catalysts** (the owner, 2026-12-28: "items that you can add to cards"; the name, the three sizes and the prices are mine) are XP you pour into any card, from its panel in the Lab: `catalysts` in `js/config.js`, `ob.cats`, `pour` in `index.html`, pictures from `tools/shop/catalysts.py`. Cases, gifts, the road and the Shop give them, more with each clearance, since levels cost more XP the higher they are.
- **Three evolutions**, at levels 25, 50 and 75: a new name and look, and much stronger. Specials get the strength, not the look.
- **Cases, gifts, deals, kits and the pass give class points** (and Catalysts), not cards (`js/config.js`, `js/core/inventory.js`).
- **Dr. Sky's training** (2026-12-28, for new players only): five lessons, one shape and one thing it beats each, a battle, then the specialization wheel. `LESSON`, `tutSee` in `index.html`, `js/ui/guide.js`, `LF_CONFIG.school`; README.md, "The training". A new rule of the loop, or a new shape, belongs in it. Whoever has played before never gets it (`unplayed`). In a test's browser it needs `?train`. "Trained" (`js/net/count.js`) is the moment a class is chosen, as `privacy.html` says.
  - **Never paint or piece together arms, sleeves or gloves for Dr. Sky** (the owner: "they look so bad"; asked on 2026-12-29, they chose their own drawn arms in every pose): only her face changes (`tools/dr_sky/body.mjs`). Other arms need a new drawing from the owner.
- **Off for now:** the Creation Lab and atoms.
- **Tune the pace** with `node tools/progress-sim.mjs`: XP and points should each hold cards back part of the time, and Catalysts should count for more later on.
- **Tests of what this design took out** are listed in `tests/ALPHA2.md`: they fail on purpose.
- **Play it from this folder on a phone:** `npm run phone` (`tools/phone.mjs`), then the address it says, on the same Wi-Fi.

## Finished work goes to `main` without being asked

The owner runs many chats at once and doesn't want any of their work left behind. So every chat lands its own finished work on GitHub's `main` itself. It doesn't stop at "nothing is committed yet" or leave work on a feature branch.

- **When a piece of work is finished and its tests pass, commit it and push it to `main` in the same turn.** Then say what you pushed, and that it reaches the phones the next morning.
- **Commit only the files you changed** (`git add <paths>`). Many chats share the main folder (`~/lab-fighters`), and their half-finished edits sit there too. Never run `git add -A`, `git add .` or `git commit -a` there, and never commit another chat's files.
- **Never push half-finished work.** Everything on `main` goes to every tester's phone the next morning. If you stop partway, say what isn't on `main`.
- **Land it from a clean scratch copy, not in the shared folder.** The shared folder is often behind GitHub, and merging there would disturb other chats' edits.
  1. Run `git fetch origin && git worktree add --detach <your scratchpad>/land origin/main`.
  2. Merge your branch or cherry-pick your commit there.
  3. Run the tests there, then `git push origin HEAD:main`.
  4. Remove the scratch copy.
  5. If the push is rejected because `main` moved, fetch, merge again, re-test and push.
- **Still ask the owner first** before a new TestFlight build (`npm run ios:ship`), a server deploy (`npm run server:deploy`) or a duel `PROTO` bump. Push the game change either way, unless it depends on one of them.
