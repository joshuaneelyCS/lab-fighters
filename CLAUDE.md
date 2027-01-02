# Bad Chemistry: where changes go

The TestFlight iPhone app is where Bad Chemistry is played and tested, by the owner and by friends. Every change is meant to reach it. The website still deploys from `main` too, but it comes second.

- **Every push to `main` goes to the phones at once** (the owner, 2027-01-01: "I want to make sure that all changes are updated on my phone whenever it says pushed"; from 2026-12-23 until then it was once a day, for the testers' sake; "there are no testers right now, so we can keep pushing them out every time"). A push that changes the game starts the *App web bundle* Action (`.github/workflows/app-web.yml`), which sends it to every phone that has the app in about a minute. The website shows `main` within minutes.
  - **Never say "pushed" and leave it there.** To the owner it means "it's on my phone". Wait for the Action and check that it passed (next but one), then say **"it's out to the phones: open the app once so it downloads, then close it and open it again"**. If it failed or is still going, say that instead.
  - **Don't hold a finished change back** or save several up for one update. If testers come back and the owner wants fewer downloads (some 70 MB each), the once-a-day version is in the history at `c90a9c3`.
  - **A server deploy or a `PROTO` bump** goes out with the game that needs it: when the owner agrees to one, deploy it right as you push that game, or phones and server won't match.
- **A game change (`index.html`, `js/`, `css/`) reaches the app only once it is on GitHub's `main`** and that Action has run. It packs the game, signs it with the owner's key (the `LF_UPDATE_KEY` secret) and publishes it on the `app-web` release, and the app updates itself the next time it is opened. The app takes only updates signed with that key, from that one address, made for its runtime (`ios/App/App/WebUpdatePlugin.swift`); Apple rejected the first build for an updater that didn't check (guideline 2.5.2), so keep it that way: never add a way to change where updates come from, or to skip the signature. Work left on a feature branch, in a worktree or uncommitted is **not** on the app. Say so when you finish a feature that isn't on `main` yet.
- **After a push, wait for that Action:** `gh run list --workflow app-web.yml --limit 3`, then `gh run watch <id> --exit-status`. When several chats push close together only the newest waiting run goes ahead and the others say "cancelled": a later run that passed has your change in it too.
- **A change to the app itself needs a new TestFlight build:** anything in `ios/`, a Capacitor plugin, `capacitor.config.json` or the icon. Build it with `npm run ios:ship` (Node 24: `export PATH=/opt/homebrew/opt/node@24/bin:$PATH`). If game code depends on that build, raise `runtime` in `tools/app/app.json`, `ios/App/App/WebUpdateCore.swift` and Android's `WebUpdateCore.java` together (`node tests/web-update.test.mjs` and `tests/web-update-android.test.mjs` check they match), so older apps don't download code they can't run. Both apps then need a new build.
- **The Android app** (`android/`, since 2026-12-21) takes the same signed game updates, as they go out, so a game change needs nothing more. A change in `android/`, `capacitor.config.json` or `tools/app/app.json` is built and published by the *Android app* Action when it reaches `main`: check that run too (`gh run list --workflow android-app.yml --limit 1`). Test game code that asks which app it is in (`Capacitor.getPlatform()`) for both. README.md, "The Android app".
- **Online play:** the matchmaking server is in `server/` (`npm run server:deploy`). If the duel protocol changes, bump `PROTO` in `js/net/online.js` and in `server/src/index.js` together.
- **Every game change goes in the Balance Lab too** (the owner, 2026-12-19). Any number, rule or behaviour you add or change on a construct becomes a setting in `js/balance.js` in the same piece of work: a number (`st`, `grows`), and a switch (`onoff`) for a rule the owner may want to turn off. The Balance Lab website (`balance-lab/`) shows whatever is in there by itself. Read it in the game as `CARDS.<construct>.<key>`, never as a number in the code; bump `balance.js?v=` in `index.html` and `balance-lab/index.html`; and say in your closing message which settings are new.
- **Tests run headless** (Chrome's headless shell, `node tests/<name>.test.mjs`). Never open visible windows.

The game used to be called Lab Fighters. The folder, the GitHub repo, the website address and a few ids still use that name on purpose (README.md, "The old name"); don't rename them.

The full setup is described in README.md, under "The iPhone app (TestFlight)".

## The game since 2026-12-29: the original constructs, with six slots

For two days (2026-12-28 and 29) the game had elemental classes ("Alpha 2.0": eight classes, evolutions, Catalysts, a specialization wheel). On 2026-12-29 the owner took it all back out: "revert back to the original game... the only difference is I want the same slot mechanics. There's 8 slots and you can put the cards in for each slot." So the game is the one of 2026-12-25 (commit `e6218fe`), and the README is right again.

- **Never bring anything of the classes back** unless the owner asks. If they do: that version is in the history, whole, at `8ed900b`.
- **Six slots, six shapes** (the owner, 2027-01-01: "let's try 6... 3 on core and then 3 in special"; there were eight) (`LFSlots` in `js/core/slots.js`, `ob.deck` in the save; README.md, "Drawing"). A shape makes whatever construct stands in its slot.
  - **Three core slots, each for one kind only:** a line for walls, an arrowhead for projectiles, an X for specimens (`LFSlots.CORE` has the lists). There are no traps since 2026-12-30 (the owner), and their slot, the h, went with the six. A core slot changes places within its kind and is never empty.
  - **Three special slots, for any construct:** L, 2, a lightning bolt (which three is my call: these are mixed up least). The reader still knows the h and the U: a line in `SLOTS` brings one back.
  - **A new construct goes on one of the lists in `CORE`** if it is a wall, a projectile or a specimen; otherwise it is a special one by itself.
  - **The Springtail is a projectile** (the owner, 2027-01-01; a special one and a specimen for two days before that). It can be placed anywhere, and its cooldown is halved on mycelium.
  - **No construct has a gesture of its own any more.** Never write "draw an O" for the bomb: ask its slot (`slotFor`, `LFSlots.SLOTS[i].say`).
- **The Lab is two screens** (the owner, 2026-12-29): **Core**, the three core slots side by side, each with every other construct of its kind in a line underneath; **Special**, the other three slots, and any construct for them. The player opens a construct and presses **Use**, or holds it and carries it onto a slot.
  - **The Create tab is gone "for now".** Atoms still make cards, in a construct's own panel (**Create**, beside Upgrade). Don't bring the tab back unasked.
  - *My calls:* which constructs are walls and special; a new construct goes into a free special slot by itself (`HOME`); while training runs the slots are the lessons' (`startDeck`); a friend's duel plays all constructs, so its slots are filled up; the Sandbox has its own six, by the same rule; a bot always has one of each core kind, few extras at first and all six slots full from Clearance 6 (`matchmaking.cards.count`), and draws its slots' shapes (`botSlots`, `botDraw`).
- **Testers' saves:** `js/core/carry.js` (`LFCarry`) turns a save from those two days back, once, as it loads: the lab of before comes back whole, and what was won since becomes credits and atoms. `LF_CONFIG.save.version` is 4, so an app with the classes never writes over it. `tests/carry.test.mjs`.
- **Balance numbers made for the classes** carry `match.era` and are not played with (`LFBalance.ours`, `heard`).
- **Never paint or piece together arms, sleeves or gloves for Dr. Sky** (the owner: "they look so bad"; asked on 2026-12-29, they chose their own drawn arms in every pose): only her face changes (`tools/dr_sky/body.mjs`). Other arms need a new drawing from the owner.
- **Play it from this folder on a phone:** `npm run phone` (`tools/phone.mjs`), then the address it says, on the same Wi-Fi.

## Finished work goes to `main` without being asked

The owner runs many chats at once and doesn't want any of their work left behind. So every chat lands its own finished work on GitHub's `main` itself. It doesn't stop at "nothing is committed yet" or leave work on a feature branch.

- **When a piece of work is finished and its tests pass, commit it and push it to `main` in the same turn.** Then wait until it has gone out to the phones, and say so (above).
- **Commit only the files you changed** (`git add <paths>`). Many chats share the main folder (`~/lab-fighters`), and their half-finished edits sit there too. Never run `git add -A`, `git add .` or `git commit -a` there, and never commit another chat's files.
- **Never push half-finished work.** Everything on `main` goes to the phones at once. If you stop partway, say what isn't on `main`.
- **Land it from a clean scratch copy, not in the shared folder.** The shared folder is often behind GitHub, and merging there would disturb other chats' edits.
  1. Run `git fetch origin && git worktree add --detach <your scratchpad>/land origin/main`.
  2. Merge your branch or cherry-pick your commit there.
  3. Run the tests there, then `git push origin HEAD:main`.
  4. Remove the scratch copy.
  5. If the push is rejected because `main` moved, fetch, merge again, re-test and push.
- **Still ask the owner first** before a new TestFlight build (`npm run ios:ship`), a server deploy (`npm run server:deploy`) or a duel `PROTO` bump. Push the game change either way, unless it depends on one of them.
