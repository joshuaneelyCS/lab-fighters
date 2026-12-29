# The tests since Alpha 2.0 became the main game (2026-12-28)

The game has a new way to play, so many of the older tests describe things it no longer does.
They are kept, because most of what they check about a single construct will be wanted again, but **they fail on purpose** until someone rewrites them.

## Run these: they describe the game as it is

- `alpha2.test.mjs`: the 32 starters of the eight classes and their reflectors, the eight slots, the loop (who beats whom, by health and damage), evolutions, XP and points, bots' hands, the Lab, a real match to its results
- `carry.test.mjs`: saves from the old game (`old-saves.json`, made with it) opened in this one: levels, credits, looks, records
- `balance.test.mjs`, `balance-lab.test.mjs`: the Balance Lab's numbers and its page; with `npm run server:dev -- --port 8799 --var LF_TEST:1 --var LAB_KEY:local-balance-lab-key` running also `balance-live`, `balance-fight`, `balance-server`, `account-server`, `account`, `gift`, `notes`, `count`, `tester-badge`, `social-server`, `gift-server`, `server`
- `xp.test.mjs`: opponents at your level and in your clearance, what a match teaches your cards, Catalysts everywhere they come from and go, and whom the server would pair
- `kits.test.mjs`: the rule each of the 32 has of its own
- `olds.test.mjs`: the older constructs beside them, in the four extra slots: which slot takes what, a save from before, the Lab, the eight shapes drawn, what they do to a class's things and the other way round
- `loop.test.mjs`: every class against every class, with the tables; run it after changing a number (about a minute)
- `guide.test.mjs`: a new player's whole way in, by real touches on three sizes of screen: Dr. Sky, FIGHT, the five lessons, the battle, the film, three classes to meet, the wheel, Home
- `tutorial.test.mjs`: each lesson and its misses, the battle lost and won, closing it halfway, and who is not sent through the training. (In a test's browser there is no training unless `?train` is in the address)
- `spec.test.mjs`: choosing your specialization
- `progression.test.mjs`: training to Home, FIGHT, ranked wins, losses and draws, the second clearance, what Chemical X gives, cases, the Sandbox, the developer menu
- `robot-stand`, `bad-pass`, `home-after-leaving`, `home-bot`, `home-crate`, `home-name`, `home-keys`, `looks`, `lab-assistant`: Home and what stands on it, in training and after
- `eight-shapes.test.mjs` (with `?eight`): the eight shapes, drawn tidily, in a hurry and as a scrawl, each making its slot's card (takes the place of `read-strokes`)
- `bot-styles.test.mjs`: the bots' eleven ways to play, with every class's four and the older ones
- `core.test.mjs` (with every construct, as `?eight`): saving, ranked, milestones, cases, daily deals, matchmaking, Lab Clearance
- **Live duels**: `duel-kits` (what each of the 32 and each older one does, the same on both phones, and played on when one leaves; no server) and `duel-takeover` (the older constructs), and against a local server
  (`npm run server:dev`) `online`, `duel-online` (every class and every older construct, at levels 1 to 140), `duel-smooth`, `resume-online`, `balance-duel`, `arena-online`, `friend-show`, `social`. `player.mjs` is the player they use: past the opening, with its class
- `shop-store.test.mjs`: the Shop, buying, case odds
- `bot-defends.test.mjs`, and every test not named below

## Fail on purpose

Those of one older construct draw its old gesture, which now belongs to a slot: what it does beside the classes is in `olds` and `duel-kits`. Add `?eight` to a test's address for eight slots that take any card, or `?four` for the four types alone.

- **They draw a card's old gesture**, or press the old Lab: bouncy-bomb, bunny, cannon-build, crawler-battery, crayon, croaker, disco, drawn, duplicator, elytra, fire, fungus,
  gravity-well, hazard-puffs, interactions, laser-battery, lithium-battery, octo, read-strokes, rift, sandbox, silica-wall, slime, springtail, staged, summon-gestures, tree-wall, tap-acts
- **Atoms, blueprints, card copies, the Creation Lab**: card-everywhere, card-plays, chest-reveal, pour (2 checks: the first win's construct), collect, creation, forge, home-gift, lab-order, mirror-block, rarity, shop-keepers, unlocks, tap-sound, type, mirror-model, smooth (one check: it counts the Lab's cards in their old place)
- **Duels**: friend-cards draws the older cards' gestures in a duel (duel-kits takes its place)
- **The old amounts** (credits are ten times what they were, levels and bots' levels are new, the Reflector is weaker and wears out): bad-pass-screen, credits-fall, daily-gift, level, rank-flask, sandbox-hits,
  shop-sounds (1 check), mirror, mirror-wear, last-sliver, worn-damage
- **Other, one by one:** content, match-timer, nav-lab, laser-sound, water-bearer, exhibits and camera-playtest stop at a step that uses one of the things above.

## Fail in the old game too

no-crashes fails now and then on a busy Mac (the Customize station isn't made again once a match has begun). ball-inflate, graffiti, dev-suit, animation, home-plain, robot-lod, rubber-hand, skins, test-subject and first-open (its 8 s check), on the Mac this was made on.
The server's own tests need `ws` (`npm install` in `server/`).
