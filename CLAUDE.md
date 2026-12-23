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
