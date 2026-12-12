# Lab Fighters

A one-thumb drawing duel for phones. Draw shapes to cast Glass, Metal and Acid: triangle, square and circle throw projectiles; a bracket, three lines and a dome raise walls. Metal smashes glass, glass blocks acid, acid corrodes metal.

**Play:** https://joshuaneelycs.github.io/lab-fighters/

Play the bot, or open the **Social** tab: duel the players near you or your friends, or tap **Duel a friend** to make an invite link: whoever opens it plays you live, phone to phone (WebRTC via PeerJS).

## The iPhone app (TestFlight)

The app is the same game, full screen, in a native shell (Capacitor 9: `ios/`, `capacitor.config.json`). It carries a copy of the game and keeps it current by itself:

- **Game changes ship by pushing to `main`.** The *App web bundle* GitHub Action (`.github/workflows/app-web.yml`) builds the app's copy of the game (`tools/app/build-web.mjs`) and publishes it with a `manifest.json` on the `app-web` release. The app checks that manifest when it opens and when you come back to it, downloads anything newer and switches to it on a menu, never mid-battle (`js/app/native.js`). A copy that fails to start rolls back by itself.
- **App changes need a new TestFlight build:** anything in `ios/`, a new Capacitor plugin, `capacitor.config.json` or the icon. Run `npm run ios:ship`: it builds, signs and uploads with the App Store Connect API key in `~/.appstoreconnect/lab-fighters.json` (or the `ASC_*` environment variables; without either, the Apple account signed in to Xcode); testers get it from TestFlight a few minutes later. If a game change needs such a build, raise `minNative` in `tools/app/app.json` to that build number so older apps don't take it.
- Needs Node 24 (`/opt/homebrew/opt/node@24/bin`, see `.nvmrc`) and `npm install` once.
- In the app the developer tools are off: five quick taps in the top-left corner turn them on (and off).
- `npm run ios:sync` copies the game into the native project, for running it from Xcode or the simulator. `node tools/app/make-icon.mjs` redraws the icon and launch image from the Salt Ninja Star card.

## The Lab's card clips

A card's **In action** page in the Lab plays two or three short clips of the card in a real game. They're recorded from the game itself, headless, by `npm run plays` (`tools/plays/record.mjs`, which needs ffmpeg). Each play is scripted in `tools/plays/plays.mjs`: what's on the board, what the player draws and flicks (as real touches), where the camera looks, and what the game log must show for the play to count. The recorder writes the videos to `media/plays/` and the list to `js/plays.js`. Re-record when a card's look or behaviour changes: `npm run plays` (all of them) or `npm run plays -- spear wall-block` (a card, or one play). It stops with an error if a play no longer does what it says. `node tests/card-plays.test.mjs` checks the clips and the panel that plays them.

## Playing people online

**Battle** looks for another player who is searching right now; if nobody turns up within a few seconds, a bot plays instead, as before. A match against a real player is a ranked match like any other, played live: the phone that searched first runs it, as in an invite-link duel, and both phones settle it. If they leave or drop for good, you win; if you leave, it's a defeat.

- The matchmaking server is a Cloudflare Worker with one Durable Object (`server/`). It pairs searchers and relays the match between the two phones over a WebSocket. Deploy with `npm run server:deploy` (after `npx wrangler login`); run it locally with `npm run server:dev`.
- The game finds it through `LF_CONFIG.online.url` in `js/config.js` (`null`: bots only). For testing against another server, set `localStorage['lf.online.url']`.
- Tests: `node tests/server.test.mjs` (the server's protocol) and `node tests/online.test.mjs` (two headless phones matched, playing, leaving; and bots when alone or offline), both against `npm run server:dev`.

### The Social tab

The fifth tab on the bar (`js/ui/social.js`), open once training is done. It holds **Duel a friend** (the invite link) and **Practice**, which used to sit under Battle, and two lists from the matchmaking server:

- **Quick duel**: the players near you who have the game open. Near means the same network (the server compares a hash of the address: the phones on one Wi-Fi share it) or within 25 km by Cloudflare's rough IP location. Nobody's address or location is sent to other phones; they only see a name, an icon and a lab.
- **Friends**: added by friend code (shown at the top, with Share), by an add-me link (`?friend=CODE`), or with **+** next to someone nearby. Whoever you add gets you back automatically the next time you're both online; someone you remove isn't added back. Friends are online, and can challenge each other, only while both have each other. They're kept in the save (`pro.friends`, `js/core/friends.js`).
- **Duel** next to a player sends a challenge; it shows as a banner on their phone wherever they are, unless they're in a battle. Accepted, it's a friendly live duel through the server (rounds and rematches as in a link duel, nothing ranked; the one who asked hosts).
- A friend code is made from the phone's own random id (`lf.online.id`) by hashing, on the server and on the phone alike, so nobody can claim someone else's.
- Tests: `node tests/social-server.test.mjs` (the protocol) and `node tests/social.test.mjs` (headless phones: the tab, Quick duel, friends, challenges, the duel), against `npm run server:dev`, which runs the server with `LF_TEST=1` so test phones can pretend to be on different networks (`?net=`) and places (`?geo=lat,lon`). The deployed server ignores those.
