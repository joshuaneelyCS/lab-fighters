# Lab Fighters: where changes go

The TestFlight iPhone app is where Lab Fighters is played and tested, by the owner and by friends. Every change is meant to reach it. The website still deploys from `main` too, but it comes second.

- **A game change (`index.html`, `js/`, `css/`) reaches the app only once it is on GitHub's `main`.** The *App web bundle* Action (`.github/workflows/app-web.yml`) publishes it on the `app-web` release, and the app updates itself the next time it is opened. Work left on a feature branch, in a worktree or uncommitted is **not** on the app. Say so when you finish a feature that isn't on `main` yet.
- **After a push to `main`, check that the publishing run passed** (`gh run list --workflow app-web.yml --limit 1`) before saying the change is on the app.
- **A change to the app itself needs a new TestFlight build:** anything in `ios/`, a Capacitor plugin, `capacitor.config.json` or the icon. Build it with `npm run ios:ship` (Node 24: `export PATH=/opt/homebrew/opt/node@24/bin:$PATH`). If game code depends on that build, raise `minNative` in `tools/app/app.json` to its build number, so older apps don't download code they can't run.
- **Online play:** the matchmaking server is in `server/` (`npm run server:deploy`). If the duel protocol changes, bump `PROTO` in `js/net/online.js` and in `server/src/index.js` together.
- **Tests run headless** (Chrome's headless shell, `node tests/<name>.test.mjs`). Never open visible windows.

The full setup is described in README.md, under "The iPhone app (TestFlight)".
