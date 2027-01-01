# Bad Chemistry

A one-thumb drawing duel for phones. Draw shapes to cast Glass, Metal and Acid: triangle, square and circle throw projectiles; a bracket, three lines and a dome raise walls. Metal smashes glass, glass blocks acid, acid corrodes metal.

**Play:** https://joshuaneelycs.github.io/lab-fighters/

Play the bot, or open the **Social** tab: duel the players near you or your friends, or tap **Duel a friend** to make an invite link: whoever opens it plays you live, phone to phone (WebRTC via PeerJS). A duel with a friend (an invite link, or a challenge from the Social tab) gives both players every card, whatever each has built: the link opens the website, where a first-time visitor owns only stars and walls. Ranked matches still use the cards you have built. It is played like a ranked match, too: the versus screen before each round (the round starts once both phones have shown it), the winner's victory film, then the results, where FIGHT AGAIN asks for a rematch and OKAY leaves; nothing is won and nothing is ranked (`DU` in `index.html`; `node tests/friend-show.test.mjs`, against `npm run server:dev`).

## The FIGHT tube

Pressing FIGHT on Home drops the owner's glass tube out of the ceiling onto the platform the robot stands on. It seals the robot in, floats it up and shoots it down through the platform's hatch, then stands there with "Searching for opponent" in its glass till one is found.

- **What happens when:** `js/ui/launch.js`, worked out from one clock, so Cancel runs it backwards. FIGHT and the bars start to go on the press itself, and Cancel fades in only once they have: the two are never on top of each other. **Fight again** on the results skips the ride and opens on the tube already searching (`play({again: true})`). An opponent found while the robot is still on its way cuts the ride short (the owner, 2026-12-23): OPPONENT FOUND comes at once. The robot's moves are the `tube-` clips in `js/moves.js`.
- **Its sounds:** two of the owner's recordings. The clock (`T` in `launch.js`) is set so the slam, the two locks and the shot land on them. `node tests/sound-beats.test.mjs` measures that, and the versus screen's too.
- **How it looks:** `js/ui/tube.js`, one WebGL2 canvas over the home painting. The glass, its light and the hoses are the game's own; the hoses are ropes with weight.
- **The model:** `js/tube-model.js` holds only the machine head. The base stands in the home painting already (`tools/home_platform.py`). To rebuild it from the Meshy file (not in git):

  ```
  Blender -b --factory-startup --python tools/blender/fight_tube.py -- source_assets/fight_tube/stasis_chamber.blend <out folder>
  python tools/tube_embed.py <out folder>
  ```
- **A new home painting** needs HOMEBOT's numbers in `index.html` measured again; the platform's size and the hatch are the constants at the top of `tube.js`.
- **The buttons:** FIGHT, and the red CANCEL that takes its exact place while it searches, are the owner's pictures. `node tools/fight_button_embed.mjs [fight|cancel] [picture]` cuts one out of its white and puts it in `index.html`.
- **Test:** `node tests/fight-launch.test.mjs [folder for stills]`.

## The iPhone app (TestFlight)

The app is the same game, full screen, in a native shell (Capacitor 9: `ios/`, `capacitor.config.json`). It carries a copy of the game and keeps it current by itself:

- **The iPhone app plays the menu music itself** (`ios/App/App/MusicPlugin.swift`, since 2026-12-22): iOS gets only 3 ms of sound ready ahead for a web page, so a busy screen like the Lab made the music drag and break up. The game still decides when it plays, how loud and its fades (`index.html`, "music"). Apps built before that, Android and the website play it in the page. `node tests/music-box.test.mjs` checks the game's side.
- **Game changes ship from `main`, once a day while people are testing** (the owner, 2026-12-23; every push did before). About 4 in the morning, Mountain time, the *App web bundle* GitHub Action (`.github/workflows/app-web.yml`) looks whether the game has changed since the last update, and if so sends it out. `gh workflow run app-web.yml` does it at once, for every tester. Going back to every push: the `push` part in that file. It builds the app's copy of the game (`tools/app/build-web.mjs`), packs it and signs it (`tools/app/pack.mjs`), and publishes the pack and `update.json` on the `app-web` release. The app's own updater (`ios/App/App/WebUpdatePlugin.swift`, `WebUpdateCore.swift`) asks for `update.json` when you open the app and when you come back to it, only at the one address built into the app, and takes an update only if it is signed with the owner's key, made for the app's runtime, and every byte matches the signed checksum. It switches when the app starts, or when you come back to a menu after 10 minutes or more away; never mid-battle, and never as you leave: an app closed or put to sleep during the switch can't say the new copy started, and that blocked a good version once (`js/app/native.js`). A copy that doesn't start within 20 s rolls back and is never tried again, and a new TestFlight build always starts from the game inside it. Only the game's own files are downloaded, never native code.
- **The signing key:** the private key is `~/.lab-fighters/update-key.pem` on the owner's Mac and the `LF_UPDATE_KEY` secret on GitHub; never commit it. The public half is in `tools/app/app.json` (`updateKey`) and `WebUpdateCore.swift`. A new key needs a new TestFlight build. Tests: `node tests/web-update.test.mjs` (the format and signatures, against the real Swift), `node tests/web-update-sim.test.mjs` (the real app in a background simulator: an update, a rollback, a forged update).
- **App changes need a new TestFlight build:** anything in `ios/`, a new Capacitor plugin, `capacitor.config.json` or the icon. Run `npm run ios:ship`: it builds, signs and uploads with the App Store Connect API key in `~/.appstoreconnect/lab-fighters.json` (or the `ASC_*` environment variables; without either, the Apple account signed in to Xcode); testers get it from TestFlight a few minutes later. If a game change needs such a build, raise `runtime` in `tools/app/app.json`, `WebUpdateCore.swift` and Android's `WebUpdateCore.java` so older apps don't take it.
- **iPads:** the app is for iPhone and iPad (`TARGETED_DEVICE_FAMILY`), upright and full screen. In a window wider than an upright iPad (held sideways, or pulled wide, which an app can't refuse from iPadOS 27 on), the game stands in the middle at full height (`Stage` in `ios/App/App/App.swift`). On big screens the canvases have a limit on their pixels (`sharp` in `index.html`), or iOS closes the page for its memory. The App Store listing will need iPad screenshots.
- **Graphics memory:** when iOS takes it away, every canvas goes blank, and what the game paints ahead of time has to be painted again (`GPU` in `index.html`, `tools/arena3d/lost.mjs`). A new picture painted once and kept must be added there. Test: `node tests/graphics-loss.test.mjs`. A 2D canvas a screen of `js/` paints once is painted again on the `lf-gpu` event; the robots' stage (`js/avatar.js`) makes itself again.
- **Leaving the app and coming back:** `js/core/back.js`. As you leave, any finger still down is let go of (one never heard to lift left a page half swiped aside, its buttons dead); as you come back, the pictures are looked at and the page has to be moving, or the game starts again by itself, into the match it was in. Back on a menu after `LF_CONFIG.back.fresh` seconds (5 minutes), the app starts afresh (`js/app/native.js`). What each return found is in the black box (`node tools/memory/crashes.mjs`). Test: `node tests/coming-back.test.mjs`.
- **What used to close the game** (2026-12-20). Nothing on the page goes wrong: iOS ends it, or the game has to load itself again, and the player is back on the loading screen. Three things keep that from happening. Test: `node tests/no-crashes.test.mjs`.
  - *3D canvases.* Safari keeps 16 WebGL canvases a page, counts dead ones until it next tidies up, and past 16 takes away the one drawn longest ago, for good. So never make one for a scene that comes and goes: take it from `LFGL.take(kind, …)` and hand it back with `LFGL.give` (`js/core/gl.js`), and it is the same one every time.
  - *Memory.* iOS ends the page at 2 GB, and sooner while the app is put away. Under a menu the arena sleeps (`NAP`); put away, the game lets go of whatever isn't on screen and makes it again once you are back (`PUT` in `index.html`, the `lf-away` event). Anything big made ahead of time should listen for it.
  - *A record.* `js/core/blackbox.js` keeps how the last 40 runs ended, on the phone only. With the phone plugged into this Mac, `node tools/memory/crashes.mjs` lists them: what was on screen, how long it had run, and whether iOS ended it.
  - *The lighter game* (2026-12-23, `LFLight` in `js/core/blackbox.js`): a phone that ended the game's page twice in a row, on the screen both times, gets a lighter game for a day instead of the same heavy one again and again: no FIGHT tube, cases opened in 2D, no menus got ready ahead. The arena is the 3D one all the same (the owner, 2026-12-24); the flat one is only for a phone where 3D can't load, and the tests. It says so once ("Lighter graphics on for a day"). `tests/light-game.test.mjs`.
  - *Customize after a match* is made as the can is pressed (about a second on a slow phone), not ahead of time: 58 MB of graphics less on Home. Until the first match it is still ready ahead.
  - *Android's canvases:* it keeps 8, and never gives a taken one back by itself. `LFGL.revive` (`js/core/gl.js`) asks for the arena's and the robot's back, where the game used to start over. The game starts over only if that fails in a battle.
- **Measuring it:** `node tools/memory/sim.mjs` plays matches and opens the heavy screens in a hidden iPhone simulator of its own (real Safari, no window) and prints what the page, its pictures and its 3D hold after each step. The numbers count what a phone counts against the game. See the top of the file.
- Needs Node 24 (`/opt/homebrew/opt/node@24/bin`, see `.nvmrc`) and `npm install` once.
- In the app the developer tools are off: five quick taps in the top-left corner turn them on (and off), on the owner's phone only (or one signed in to the owner's account): a tester tapping their badge got them, and a restart (2026-12-23).
- `npm run ios:sync` copies the game into the native project, for running it from Xcode or the simulator. `node tools/app/make-icon.mjs` redraws the icon from `tools/app/icon-art.webp` (the owner's picture of the robot in headphones). A picture drawn as a rounded tile on white is fine: the white outside its corners is filled with the art around it, because iOS rounds the icon itself.

## The Android app

The same game in the same shell (Capacitor: `android/`), for phones and tablets with Android 8 or newer. It isn't on Google Play: it is installed from **https://github.com/joshuaneelyCS/lab-fighters/releases/download/android-app/bad-chemistry.apk**, opened on the phone. Android warns about it a few times; the install page below takes people through that.

- **Game changes reach it from `main`, once a day** while people are testing, from the same signed files as the iPhone's, by the same rules (`js/app/native.js`). Its updater is `WebUpdatePlugin.java` and `WebUpdateCore.java` in `android/app/src/main/java/com/joshuaneely/labfighters/`: the Swift ones in Java, with the same address, key and `runtime`.
- **App changes** (`android/`, `capacitor.config.json`, `tools/app/app.json`) are built, signed and published by the *Android app* GitHub Action (`.github/workflows/android-app.yml`) when they reach `main`. The app sees that there is a newer build and offers it on Home, once; a tap downloads it and Android puts it over the old one, the saved game untouched. A new version of a Capacitor plugin alone (`package-lock.json`) doesn't start it: run the Action by hand.
- **`runtime` is one number for both apps.** If a game change needs new native code on either, raise it in `tools/app/app.json`, `WebUpdateCore.swift` and `WebUpdateCore.java` together, and ship both apps.
- **The signing key:** `~/.lab-fighters/android-key.jks` and `android-key.pass` on the owner's Mac, and the `LF_ANDROID_KEY` (the file, base64) and `LF_ANDROID_KEY_PASS` secrets on GitHub. Never commit it, and never lose it: Android takes an update only from the same key, so with another one every player has to delete the app first. Its fingerprint is `androidCert` in `tools/app/app.json`, and in `server/src/index.js`, so friends' links may open the app.
- **What is different from the iPhone's:** nothing is sold in it (that takes Google Play and its billing), and there is no Sign in with Apple: a game comes over with a code (profile, **Account**, **Move to another phone**; then **Have an account?** on the Android phone). Android's Back closes what is open, then goes Home, then puts the app away, and does nothing in a match. If Android ends the page for its memory, the app loads it again (`onRenderProcessGone` in `MainActivity.java`) and the match goes on.
- **On this Mac:** `npm run android:apk` builds the signed app (`-- --install` puts it on a phone plugged in by USB). It needs Node 24, Java 21 and the Android SDK in `~/Library/Android/sdk` (`platforms;android-37.0`, `build-tools;37.0.0`, `platform-tools`, and for the emulator `emulator` and `system-images;android-36;google_apis;arm64-v8a`).
- **Tests:** `node tests/web-update-android.test.mjs` (the updater's Java against good and tampered updates; the Action runs it before every build) and `node tests/web-update-emulator.test.mjs` (the real app in an emulator with no window: a first start, an update, a rollback, a forged update, Back, links, a crash).

## The install page

**https://joshuaneelycs.github.io/lab-fighters/install/** (`install/index.html`, 2026-12-23) is the one link to send testers. It opens on the steps for their phone: TestFlight on an iPhone, the download and Android's warnings on an Android phone, and what to do when stuck (Samsung's Auto Blocker, among others). `#android` and `#iphone` at the end pick the steps by hand. Inside Instagram and other apps it says to open it in the phone's own browser, where downloads work. It is public, but search engines are asked to leave it out.

The TestFlight link has room for 100 people (App Store Connect, TestFlight, Friends). If that link or the Android file ever moves, change them at the top of the page's steps. Test: `node tests/install-page.test.mjs [folder for pictures] --live` (`--live` also checks that every link answers).

## The intro

The game opens with the owner's ANYTH clip on black, and the loading screen comes up as it fades. The game loads behind it, so it costs about 4.8 seconds at most.

The loading screen goes only once everything is there, whichever tab is tapped first: the robot, the FIGHT tube, the 3D arena with its room and first picture, and every tab's page (`getReady` in `index.html`; `LOAD` runs the list). An ordinary start has all of that before the clip is over. A fresh install's first start has to build about a hundred shaders, once, and stays up to about 15 seconds on it, the bar moving all the while. `tests/first-open.test.mjs` checks it; what took how long on a phone is in its localStorage, `lf.load.log` (the last three starts).

- The clip's picture comes first and the heavy work after it (`LFIntro.shown`, `LOAD.go`). The other way round was ten seconds of black on a fresh install.
- The clip's end, the title's slam and the bar are moved by the compositor, so they go on while the page is held still.
- iOS lets go of a hidden page's pictures, so a tab's page is drawn out of sight as the finger comes down and slides in with its pictures there (`artWake`).

- `#intro` and `LFIntro` in `index.html`, right after `<body>`. It gives way to the loading screen at 4.5 s (`CUT`): the chime dies away whole, then the name has a quiet moment (the original is 3.5 s; its last picture holds). The owner asked for that breathing room.
- It plays once each time the game is opened, not when the page reloads (an update going in as you come back). When an update is about to go in at the start, the copy being replaced waits on black and the new one plays it.
- The game makes no sound of its own until the intro is over (`LFIntro.on`); its music is got ready meanwhile and comes up with the loading screen.
- The picture is a video without sound; the sound goes through Web Audio, so the phone's silent switch and the game's Sound switch count. In a browser it's silent until the first tap.
- A phone that won't play video by itself (Low Power Mode), or asks for less motion, gets the clip's last picture instead, for as long as the name is up in the video.
- The app's launch screen is plain black (`LaunchScreen.storyboard`), so the intro is the first thing seen.
- **Another clip:** `node tools/intro_clip.mjs <video.mp4>` cuts it down and puts it in (`media/intro/`, and the still in `index.html`). It also centres the last words, which sit low in the original (`WORDS`).
- **Tests:** `node tests/intro.test.mjs`. The other tests never see it: under automation it needs `?intro` in the address.

## The old name

The game was called Lab Fighters. Everything people see says Bad Chemistry, but these keep the old name on purpose, because each is wired to something outside the code. Leave them:

- the bundle id `com.joshuaneely.labfighters`, the in-app purchase ids under it and the SKU `labfighters` (App Store Connect has them; a new id would be a new app; the app's name there is Bad Chemistry),
- the GitHub repo `joshuaneelyCS/lab-fighters`: the website address and the app's update address are built from it,
- the matchmaking server's name and address `lab-fighters.lab-fighters.workers.dev` (`server/wrangler.jsonc`, `js/config.js`),
- the save key `labfighters` and `labfighters.dev` in each player's storage (a new key would wipe saves), and the PeerJS ids `labfighters-<code>` for invite-link duels (old and new apps must meet),
- the `LF` prefix in code (`LF_CONFIG`, `LFSave`, `LFArena3D`, …),
- folders on the owner's Mac: `~/lab-fighters`, `~/.lab-fighters/update-key.pem`, `~/.appstoreconnect/lab-fighters.json` and `~/Desktop/Lab Fighters Sounds/`.

## The game's lettering

Two faces (since 2026-12-17: the owner likes the paint letters on buttons, "the text that would be on a button", and wanted everything else more professional):

- **Exo** for every word and number that isn't on a button: titles, names, levels, currencies, the countdown, damage numbers. Clean, upright, SIL Open Font License (`css/fonts/Exo-OFL.txt`). `node tools/ui_font_embed.mjs` packs its three weights into `css/type.css`, and a × of our own, because Exo's is so small that ×2 read as *2.
- **Drip**, the owner's alphabet, for buttons only.

In CSS always use `var(--text)` (words, 700 or 800), `var(--num)` (numbers, 900) or `var(--spray)` (buttons), never a font's name. Balances and your level are struck in metal, with `--rose`, `--plat` and `--ice` in `css/type.css`; a balance is struck again as credits land on it (`.tube.bump b`). `tests/type.test.mjs` checks that the drip letters are on buttons and nowhere else. The sheet that shows it all is `type.html`.

The buttons' letters: **Drip**, the owner's drip alphabet: their picture of white paint letters with an ink outline, a lime shine, lavender drips and purple splatter, cut into a colour font (the letters stay pictures, in an `sbix` table). `css/type.css` holds it as data (`--spray`). The picture is `source_assets/fonts/drip-alphabet.webp` (not in git). To rebuild after a change to the picture or the spacing, run this (it needs numpy, pillow, opencv-python-headless, scipy and fonttools[woff]):

    <venv>/bin/python -I tools/drip_font.py source_assets/fonts/drip-alphabet.webp --css css/type.css --sheet /tmp/drip.png

The sheet shows every glyph on its line. `--words "VICTORY DEFEAT"` prints which letters of a word drip.

**Only some letters drip.** The alphabet has a drip and a splatter on every letter, which looked stamped. So `tools/drip_letters.py` makes four versions of each: clean, splattered, dripping as painted, and with a longer or shorter drip. Rules inside the font pick one as a word is set, so it works in the page and on canvas with no code. About one letter in five drips, never two close together, and a word always looks the same. `ODDS`, `GAP`, `LONG` and `SEED` in `tools/drip_font.py` tune it.

The letters keep the owner's colours whatever the text's CSS colour. Characters the alphabet lacks (`/ ( ) #`) fall back to Knewave.

**`$`, `%` and `€`** aren't in the owner's picture, so `tools/drip_signs.py` makes them from it: their S with a bar through it, two of their 0s beside a bar, and their C with two bars through its back, painted with the letters' own shading, ink line and lime shine. They are a small second `Drip` face in `css/type.css`. Other money signs (£, ¥) are still plain letters (`U.cash`). To rebuild them (no fonttools needed):

    <venv>/bin/python tools/drip_signs.py source_assets/fonts/drip-alphabet.webp --css css/type.css --sheet /tmp/signs.png

## Buttons that are pictures

The Shop's, Social's, the Sandbox's, Edit Lab's and Customize's buttons are pictures cut in pieces (`border-image`), so one picture fits many widths. Cut pictures show thin dark lines wherever a cut falls between the screen's pixels, so each button also has its own picture behind it, which fills the gaps. `tools/plates.py` makes those pictures: run it again after a button's art changes. **Test**: `node tests/plates.test.mjs` looks for lines on dozens of buttons of odd widths and sizes.

## Drawing: how a scribble becomes a construct

**Six slots, six shapes** (the owner, 2027-01-01: "let's try 6... 3 on core and then 3 in special"; eight from 2026-12-29 until then). Each slot is one shape you draw, and what a shape makes is the construct standing in its slot (`js/core/slots.js`, `ob.deck` in the save).

- **Three are the core**: a line for a wall, an arrowhead (`^`: only the top of an arrow, the owner, 2026-12-30; it was a check mark, and one still makes it) for a projectile, and an X for a specimen. Each takes its own kind only (`LFSlots.CORE` lists them) and is never empty: its construct changes places with another of its kind.
- **The h and the U are gone.** The h was for traps, and there are none since 2026-12-30 (the owner: "remove the hand, the void, and 8 ball as traps"). Of the special shapes left, L, 2 and the lightning bolt are mixed up least: made-up people in a hurry get another construct than they meant 0.1% of the time with these three, and 1.1% with any three that have the U, which comes out as an arrowhead now and then. The reader still knows both and makes nothing of them. Give one a line in `SLOTS` again and it is read again.
- **A save from before** (eight places in `ob.deck`, or the Sandbox's own): `LFSlots.now` keeps what stood under each shape that is still there. What stood under the h or the U goes into a special slot that was empty, or back to the Lab's list. Nothing you have is lost.
- **Three are special**, and take any construct there is: L, 2 and a lightning bolt. These may be empty.
- **In the Lab** there are two screens. **Core** has the core slots side by side, and under each, in one line, every other construct of its kind. **Special** has the others, over a honeycomb of the special constructs and then the core ones you have to spare. Open a construct and press **Use** (on Special you then tap the slot), or hold it and carry it onto a slot. Two that are both in slots change places. One you get goes into a free special slot by itself, as long as there is one.
- **In a match** all six stand along the bottom, each under its shape. A construct cools down in its own place; three can cool at once, as always. What can be played right now, and why something won't play, is the next section.
- **In the Sandbox** you have six of your own: tap one there and choose from every construct in the game that may go there. A duel with a friend plays every construct, so there empty slots are filled.
- **In training** they are the lessons' (`startDeck` in `index.html`), and nothing can be moved.
- **A bot** has six as well, at most: always one of each core kind, few extras at first, all six from Clearance 6 (`matchmaking.cards.count` in `js/config.js`). It draws their shapes.
- **Tests:** `node tests/slots.test.mjs` (the rules, both screens, bots, the Sandbox) and `node tests/shapes.test.mjs` (reading the shapes).

`js/core/strokes.js` reads what was drawn. It weighs all the shapes against each other at once, and answers with the likeliest, or with nothing when nobody could tell: then nothing is used up. It knows which slots hold something and which are cooling down, and lets that settle only a drawing that is in doubt. `gesture`, `readMark` and `spotOf` in `index.html` ask it, and decide where on the floor the construct goes.

- **More than one stroke:** an X may be drawn with a pause between its strokes (`C.xWait`, 2 s). An L and an arrowhead may be two strokes too.
- **What it knows it was taught:** `js/core/strokes-net.js` is made by `node tools/strokes/train.mjs` (about 5 minutes) from millions of made-up scribbles (`tools/strokes/hands.mjs`). Don't edit it by hand.
- **A new construct needs no shape:** it goes into a slot. (For another shape: `SHAPES` in `tools/strokes/hands.mjs` and `js/core/strokes.js`, the way people would really scribble it in `tests/scribbles.mjs`, a slot in `js/core/slots.js`, then train again.)
- **Each construct's own section below** still names the gesture it had before there were slots: read it as "its slot's shape".
- **Test:** `node tests/shapes.test.mjs`: a crowd it was never taught on draws every shape, from tidy to hardly looking. `node tests/slots.test.mjs` has the slots themselves.

**The owner's own drawings.** On the phone with the Developer suit, and on no other, `js/core/drawn.js` keeps the last 60 strokes drawn and what each was read as (localStorage `lf.drawn`). They are never sent anywhere: not in the account's save, not to the server. With the iPhone plugged into the Mac, `node tools/strokes/mine.mjs` copies them to `~/.lab-fighters/drawings.json`, reads each again with the reader as it is now and draws them all on one sheet (`drawings.svg`). Keep both out of the repo: it is public. `node tests/drawn.test.mjs` checks all of this.

## What you can play right now, and why something won't play

The owner, 2026-12-30: "when you play cards, it's hard to really tell or know when cooldowns are ... I'll play cards and then it won't work, and I'll be like, why doesn't it work?" The rules are as they were; this is how they are shown.

**The rule.** You have three **uses** (`C.slots`; `slots` on each side), however many constructs you have. Making one takes a use and starts that construct's cooldown, and the use is back the moment that same cooldown is over: no use has a clock of its own. So there are two ways for a construct to be out: it is cooling down itself, or three others are. (Before this, every reason was a word over the arena, and those words had been taken off the screen on 2026-12-13, so a refusal was only a sound.)

- **Your uses** (`#uses`, `usesUI`): three cells beside your robot, on the right, as the other side's are beside its name. Green is a use you have. A taken one is dark and fills up again; the one that is back first is first in line and carries its seconds. `usesNow(f)` works it out, for either side.
- **Your six cards** (`slotUI`, `cantPlay`): **a lit shape means you can draw it.** Cooling down: the card is dark, colour sweeps back over it, its seconds are on it. Ready itself but held back, as all three uses are taken: pale and grey, no seconds (they are on the uses, once). A Springtail with no mycelium to stand on is held back too, with a small Foxfire Fungus on it. When one comes back it pops.
- **A drawing that comes to nothing** (`refuse`, `nope`, `#nope`): it turns red and fades, and a small plate over it says why for 1.35 s: the three uses and the seconds till the next, or that one card and its own seconds, or a few words (Empty slot, Needs mycelium, Not in acid, Draw it again). The seconds count down with the others, and the plate goes the moment you can draw again. While all three uses are taken, what you draw is grey from the first touch.
- **Every refusal goes through `refuse(x, y, words, o)`**, throws and a live duel's too (when the host couldn't make what its guest drew). A new construct with a rule of its own about where or when it can be made calls it as well, and if that can be known before drawing, adds it to `cantPlay`.
- **The seconds are real ones**: with the other side's mycelium round your platform cooldowns run slower, and the seconds say so (`coolLeft`).
- **A Mimic Octopus** waiting to copy something keeps its use and shows no seconds, as its clock stands still.
- **In the lessons** Dr. Sky says what went wrong, so there is no plate, and the uses come out when she explains cooldowns (`tutCool`). Training's battles have it all.
- No sounds of its own: a refusal sounds as it did.
- **Test:** `node tests/ready.test.mjs` (`ONLY=1` to `ONLY=6` for one part of it): each state, each refusal by a finger, the Sandbox, training, a live duel on both phones, and that it fits an iPhone and an iPad in 3D.

## The Lab's card clips

A card's **In action** page in the Lab plays two or three short clips of the card in a real game. They're recorded from the game itself, headless, by `npm run plays` (`tools/plays/record.mjs`, which needs ffmpeg). Each play is scripted in `tools/plays/plays.mjs`: what's on the board, what the player puts down, throws and aims (as real touches), where the camera looks, and what the game log must show for the play to count. The recorder writes the videos to `media/plays/` and the list to `js/plays.js`. Re-record when a card's look or behaviour changes: `npm run plays` (all of them) or `npm run plays -- spear wall-block` (a card, or one play). It stops with an error if a play no longer does what it says. `node tests/card-plays.test.mjs` checks the clips and the panel that plays them.

## The modular 3D arena

Every arena is a room built in 3D from parts, for everyone: the painted lab and the painted night club are gone (the owner, 2026-12-21: "remove the 2D arenas entirely... I want everything to be modular"), and with them the club's crowd, its DJ corner and its light show. DEV → **Arena** picks an arena and a quality. Only a phone that can't draw 3D at all (and the tests, which leave 3D off unless they ask with `?a3`) has the drawn chamber (`js/ui/chamber.js`) in its place; while an arena is being built the board shows on its plain colours.

- **How it works.** An arena is a small JSON config: floor, markings, curb, railing, its lights, deck, lighting, props, decals, banners, ambience. Themes are ready-made configs.
  - The rules and the catalogue are in `js/arena-kit.js`. Every config is checked there before it is built: nothing on the playfield, nothing tall behind your end, nothing hiding the board, lighting kept bright enough.
  - `tools/arena3d/room.mjs` builds the room into the battle's 3D scene (`tools/arena3d/arena3d.mjs`, built into `js/arena3d.js` by `node tools/arena3d/build.mjs`).
  - The playfield's floor is drawn once into the floor's picture, so nothing is uploaded to the GPU each frame.
  - Practice, the Sandbox and training are in your own home arena (the Classic Lab until you change it in Customize Lab). A battle against someone else is in the home arena of whoever is "at home" (below). **A ranked bot that outranks you brings its own arena:** one of the kit's themes, picked by its name so the same bot always has the same one (`botArena` in `index.html`; the themes it picks from are `LF_CONFIG.matchmaking.botArenas`). It is built while the versus screen is up (`arenaFor`), and your own is built again as you leave the battle.
  - The camera, the board and the rules are unchanged, and a battle plays out identically in either room.
- **Props are imported models.** Run `node tools/arena-kit/import.mjs <model.glb> --id <id> --fit height:<cm>`, then `node tools/arena-kit/pack.mjs`.
  - They live in `arena-assets/` and are packed into `js/arena-assets.js`, which loads with the 3D arena.
  - `tools/blender/arena_prep.py` shrinks any Meshy or Blender model for phones.
- **Painted floors are pictures:** one 1:2 picture of the whole playfield each, imported with `--kind floor` and packed the same way. `js/arena-floors.js` lists them and each picture loads only when its floor is put on (ARENA_ASSET_GUIDE.md, section 20).
- **Quantum Tide** is the ocean of spray paint the Quantum Graffiti arena floats over (2026-12-21), in a black void where other arenas have a ground.
  - It is one component, `QuantumGraffitiVoid` (`tools/arena3d/quantum-graffiti-void.mjs`; how it works is at its top). An outer floor in `js/arena-kit.js` (`DECKS`) with a `tide` has it, and only `quantum-void` does. `room.mjs` then builds no ground: the arena is a slab, and the DJ and his speakers stand on slabs of their own.
  - The graphics chip places every particle, so the CPU's share is a dozen additions a frame. Nothing of it is ever over the board or its walls. A phone's arena quality sets how many particles there are (`QUALITY`: `tide`).
  - **Its settings:** DEV → Arena → **Quantum Tide** opens a slider for each over the live arena (`js/ui/tide.js`); the arena editor has the same ones when nothing is selected. They are density, size, wave amplitude, frequency and speed, turbulence, glow, pulsation speed, background darkness, depth, opacity and the five colours. What you set stays on that device. **Copy** gives it as text: put it in `DECKS['quantum-void'].tide` and everyone has it.
  - Its test is `node tests/quantum-tide.test.mjs`.
- **The editor** is for developers only and is never in the app. Open `arena-editor/index.html` in a browser to build, check and save arenas, try models, and see the battle camera.
- **Making assets:** everything a person or an AI tool needs (formats, axes, sizes, camera, budgets, Meshy and Blender steps, prompt templates) is in **ARENA_ASSET_GUIDE.md**.
- **Online (home and away):** a battle against someone else is fought in the arena of whoever has the **most Chemical X**, and the other player is **on Aux** (their song plays). The same amount: the higher level, then the phone that hosts. It is the same in ranked matches, friend duels, invite links and ranked bot matches. Both phones work it out from the ranks in their presence (`atHome` in `index.html`), whichever of them hosts; with an older app that sends no rank, it's the host's. While the first round gets ready, the player at home puts their arena in their presence, short (`LFArenaKit.wire`: only what differs from its theme). The other phone builds it for the duel and says so, and it is taken out again. It is checked again on arrival: anything wrong in it, or that this copy of the game doesn't have, is left out. The visitor's own arena setting is untouched, and they are back in their own room after the duel. Someone who hasn't saved a lab of their own sends the Classic Lab. Duel protocol 3 (`PROTO` in `js/net/online.js` and `server/src/index.js`).
- **Tests:** `node tests/modular-arena.test.mjs` (the rules, the import tools, a battle in it), `node tests/arena-editor.test.mjs`, and `node tests/arena-online.test.mjs` (two phones duelling in the host's arena; needs `npm run server:dev`).

### Customize Lab (players)

**Edit Lab** in the Sandbox's top bar (its keys, its options and the list of hits: `css/sandbox.css`, in the Shop's look) opens the arena you are in, the player's own lab, in 3D. **Done** keeps the changes and goes straight back to the Sandbox, its board as you left it, to try them. It is the only way in. It changes only what a match shows. It is built on the modular arena, not on the editor: the same catalogue, rules and renderer, and the same 3D canvas as battles (the battle stops drawing while it is open).

- **Screen:** `js/ui/customize.js` and `css/customize.css`.
  - Drag to orbit, two fingers to pan and pinch. The eye button shows the lab through the battle's own camera.
  - The drawer has six tabs. Each changes one thing you see in a match and leaves the rest as it is, so any mix works:
    - **Floor:** the floor and its lines. Every floor has lines.
    - **Walls:** the wall round the board: Glass or Bars (and Spray Pipes, with the Quantum Graffiti suit). Every wall has the same lights along its foot.
    - **Lights:** the colour of those lights and of the lamps overhead: Yellow or Blue & Pink (and Spray Neon, with the suit). They never make the room brighter or darker. They shine in the floor, as strongly as its `gloss` says; nothing is painted into a floor's picture.
    - **Top:** the DJ booth's and the speakers' finishes. The camera goes to the DJ, or to the speakers as you put a finish on them.
    - **Mood:** Day or Night. Only this says how bright it is (`LIGHTING` in `js/arena-kit.js`). At night the floor is darker than what stands on it, so the lights shine and the cards still read.
    - **Setting:** where the arena is: Underground Lab or Disco (and Quantum Tide or the Paint Yard, with the suit). It puts on the floor round the arena, its sky and the platforms. The floor goes on and fades into the sky (`WORLD.fade`; `fadeOut` in `tools/arena3d/room.mjs`): no back wall, bench or props in any of them (the owner, 2026-12-23).
  - A tap puts an item on. The Quantum Graffiti floor is the one exception to one thing at a time: it brings its whole arena.
  - A lab saved before 2026-12-18 (`"v": 1`), when the Disco lights also darkened the room and drew the middle line, comes back as it looked: Night, with the Disco Lines (`upgrade` in `js/arena-kit.js`). One saved before 2026-12-21 with the Quantum Graffiti floor in the Paint Yard is over Quantum Tide now. One saved before 2026-12-23 (`"v": 3`) loses its props and the sign on the wall; in a setting that is gone (Toxic Lab, Rooftop, Crystal Cave, Mansion, Lava Lake: `DECKWAS`) it is in the Underground Lab, and so is one an older phone sends.
  - Undo and redo. Nothing is kept until DONE. The X goes back to the Sandbox without the changes, and asks first if there are any.
  - Decals and signs aren't on this screen (a match hardly shows them). The theme's stay as they are.
- **The 3D view:** `tools/arena3d/showroom.mjs` (`LFArena3D.lab`) has the orbit camera and the floor pictures.
- **What it builds:** settings and the booth finishes are data in `js/arena-kit.js`:
  - `CATALOG.settings`: each is `{deck, platform}` and its sky; `thumb` is a picture of its own for the list.
  - `CATALOG.booths`: each finish is body, plate and trim colours plus metal and rough.
  - The config's `top: {dj, speakers}` holds the finishes. A config without it gets its theme's, so older saved labs still read.
  - The ground textures (panels, concrete, the Disco's dance floor) are drawn once in `tools/arena3d/room.mjs` `paintFloor`. The dance floor's lit tiles glow and breathe through its emissive map, with no per-frame texture upload. In a battle its deck is drawn live, outside the room's still picture.
  - The DJ booth and speakers take their finish in `tools/arena3d/arena3d.mjs` (`finish()`).
- **Inventory:** `js/core/cosmetics.js` (`LFCosmetics`) is made from the arena kit's catalogue.
  - Each item has an id (`part:ref`, e.g. `setting:night-lab`, `dj:gold`), name, short description, tab, rarity, picture, asset and unlock rule.
  - Price is null for now.
  - Ownership is kept in the save (`pro.cosmetics`): the Classic Lab's items are everyone's. `LFCosmetics.grant(id, source)` is for shop, case, achievement, season and level rewards later.
  - **What you own:** the Classic Lab's items; Brick sells the rest in the Shop. Whoever had finished training before 2026-12-21 keeps them all. `LF_CONFIG.lab.devUnlockAll: true` unlocks everything, for testing.
- **The lab:** `js/core/mylab.js` (`LFMyLab`) holds the draft (undo and redo) and saves it.
  - Locked items never reach the lab you fight in.
  - The saved lab is the arena kit's home arena, so battles and duels use it. In a live duel the other player is sent the top's finishes only when they differ from the theme's.
  - Done (with something changed) also makes it the room your duels are fought in (`LF_CONFIG.lab.inBattle`, `LFArenaKit.chosen`), and DEV can still turn it off.
  - `LFMyLab.snapshot()` and `restore()` carry the lab and what you own in one versioned document, for an account to keep later.
- **Tests:** `node tests/customize-lab.test.mjs`.

## Home's picture

Home shows the lab painting exactly as it was painted, whatever your lab clearance. `home` in `js/config.js` has two layers that can go over it, both off: `tint` (your clearance's colour, from Clearance 2 up) and `shade` (a dark top and bottom). The FIGHT tube and the Customize arms draw the same room, so they follow both settings; the picture on the new clearance screen follows `tint`.

- **Test**: `node tests/home-plain.test.mjs [folder for pictures]` compares the screen with the painting, pixel by pixel.

## The top of Home

The bar along the top is the same over Home, the Lab and the Shop: your level with the Research Points (RP) toward the next one, your credits, your Platinum Credits. Under it, at the top left, hangs your researcher badge on its strap: your robot's portrait and your name. It drops in and swings the first time Home shows. A tap on your level or on the badge opens your profile. (Your Chemical X is over the flask, below.)

- **Code**: `js/ui/hub.js` (`#resbar`, `#homeName`), `css/progression.css`. A long name is set smaller, never cut. The portrait is the Social tab's picture of the robot you wear (`media/social/bot-*.webp`). Both make way for FIGHT (`js/ui/launch.js`) and Customize (`js/ui/station.js`).
- **The badge's picture**: `media/home/badge.webp`, after the owner's reference picture and Meshy clipboard, in the app's own colours: pearl plate, indigo frame, steel clip. `tools/home_badge/print.py` draws what is printed on it, `tools/home_badge/badge.py` (Blender, headless) models and renders it, and `tools/home_badge/pack.py` packs it.
- **The level**: the account level (RP from card upgrades, `js/core/level.js`; saved as `pro.xp`).
- **Test**: `node tests/home-name.test.mjs [folder for pictures]` (12 screens, names up to the longest).

## The training: Dr. Sky and the hand

The first time the game opens, Dr. Sky slides in on Home and says what this world is: real players online, constructs to unlock, a science beyond human comprehension, and that you *draw* your fighters. From there to the end of training the player is led by the hand (`js/ui/guide.js`, `css/guide.css`). Rebuilt 2026-12-21 from the owner's notes after playing it:

- **She talks, then it is shown.** One line at a time, big, with a green button on it (Next, Got it, or what comes next). **Nothing moves on by itself**: a line stays until you press the button or tap anywhere. Then the screen goes dark but for the one thing to press, and a white hand presses it over and over. Nothing else takes a press.
- **Who she is**: a cool scientist who has been out in the field for years, kind, a little snarky. She says *constructs*, never cards; *briefcase*, never chest.
- **FIGHT always says FIGHT.** Over it stand the training's **three battles**, ticked off as they are won, and nothing else.
- **The way through**: star, curve, wall, hand (and what a cooldown is: three at once, the uses beside your robot lit as she says so, then each construct's own seconds), battle 1, its briefcase, the Laboratory (an upgrade, two blueprints built, the four rarities), the Acid Crawler and the Bouncy Bomb, battle 2, its briefcase, the Laboratory again (its four blueprints built), the laser, the mirror and the bear, battle 3, its briefcase, her goodbye. `STEPS`, `PART` and `AFTER` in `index.html`; the arena's lessons are in `tutGo`.
- **What you make is seen first.** The star forms on the floor before she says a word about it.
- **The laser's lesson** has four parts: a battery, for it runs on nothing else; fire; turn theirs back with a Mirror, into their own cannon; then turn a Mirror yourself and bank your beam round their wall (`tutBank`: it snaps to the angle that works, `T.turnA`).
- **A wall built in acid melts**, theirs in the Acid Crawler's lesson or yours at any time in training. Once it is seen to go, Dr. Sky says why: they (or you) just tried to build a wall, and acid pools stop walls from being built (`tutMelt`). Yours she explains once.
- **The bear's lesson is an experiment**: a trail of water, a battery beside it, and nothing happens: pure water doesn't conduct, it needs a solute. A star made of salt through the water, and everything stops while she says why it is ionized; then the shock.
- **The slots** along the bottom show every symbol you have learnt from the first battle on, each over its construct, a new one coming in as it is taught. (There was a cheat sheet on the right of the arena until 2026-12-29.) Nine constructs, six slots (`startDeck`): the Rubber Hand and the Bouncy Bomb have the L and the 2 until you build the cannon, its battery and the Mirror, which take all three special slots; and the Water Bear, a specimen, takes the Acid Crawler's place under the X. She says so as each happens, and that you can swap them in the Lab.
- **Every battle won is celebrated first** (the owner, 2026-12-22): the Showoff, everyone's own victory film, with YOU WIN where the name goes (`LFUI.results.cheer`), then the win card. No results screen.
- **The music** is the lab's own, the Sandbox's Lab Game Loop, from the first lesson to the last battle (`auxNew`); it fades at the knockout.
- **A briefcase after every battle** (`CHESTS`). It falls onto the win card and lands there; a tap opens it at once, without going by Home. The first has the atoms and credits of an upgrade and the blueprints of the Acid Crawler and the Bouncy Bomb, the second the blueprints of the battery, the laser, the mirror and the bear and exactly the atoms they take (the owner, 2026-12-22: build them, don't hand them over; `create2`), the third atoms and credits. If the game is closed on that card, she brings the briefcase to Home.
- **The Laboratory** (`cr1`, `cr3`, `up1`, `rar1`, `rar2` in `want`): levelling up takes more of the same construct; the ones you haven't had from a briefcase you make of atoms, with Create in its own panel, by a recipe that never changes; then its bar is full, and up it goes. The four rarities side by side, with what each upgrade gives (+1, +3, +5, +10, out of `LF_CONFIG`, so a change there changes the picture).
- **Who you are** (`PICK`, `offer`, `choose`; the owner, 2026-12-22): she holds out three to choose from, three times, so that everybody meets their first real player as somebody. A **colour** after the first battle, a **soundtrack** after the second, a **victory** after the third. The tiles are alive: a tap tries one on (a record plays), her button takes it, and it is on at once. Which three: `looks.picks` in `js/config.js` (colours and victories are a new draw every time; the soundtracks are named there). What has been chosen is in the save (`looks.picked`), so a training left halfway asks only for the rest.
- **Your lab or your music** (`host1`, `host2`): right after the soundtrack she says how it works: the higher ranked player's lab, the other one's songs.
- **Your lab** (`lab()`): after the last battle the hand goes to the Sandbox, Edit Lab, Mood, the other mood and Done, with your robot standing on its platform. Where the lab can't open she goes on without it.
- **Her goodbye** (`bye()`, `farewell`) is the very last thing: that the rest is up to you, your research name (it goes on the badge on Home), and the send-off with your name in it. Training is over with her last word.
- **Throwing is hold, slide, let go**, never "flick": people flicked, and a finger that starts beside the star draws instead. The hand rests on the star while a ring fills (HOLD), slides (SLIDE) and lifts (LET GO), the words follow the finger while it is down (`tutGrab`), their robot lights up when you are lined up with it, and a miss says which part was missed (`tutMiss`).
- **The battles** are at full health: the first has stars, walls and hands, the second hides behind walls, the third has every construct and opens with a laser at you. How good the bot is, and how much easier it gets after each loss: `training` in `js/config.js`. A match gives a tip when a throw is left waiting, when their laser charges, and for a construct you haven't tried (`trainNudge`).
- **To see it again** without touching your save: Developer tools, *Play the training*.
- **In the arena** the battle waits while she talks over it (`LFUI.guide.say`), the hand draws the move, and a short line at the centre keeps it in sight (`coach` in `index.html`). That line is only words: her face is only ever at the bottom, where it covers nothing (the owner, 2026-12-20). The lessons played again from the Lab use her too.
- **What comes next** is worked out from the save and the screen (`want` in `guide.js`), never from a script that runs along, so the game can be closed anywhere and carries on. A save from before 2026-12-21 is moved to the nearest step (`kits` in `loadOb`).
- **Her pictures** (all four waist up, in one frame, since 2026-12-22) are in `media/guide/`, made from the owner's by `tools/dr_sky/` (the steps, and how to add a pose, are at the top of `lib.mjs`).
- **Tests**: `node tests/guide.test.mjs` walks the whole training with real taps, on two phone sizes, and presses everything it shouldn't at every step; `tests/tutorial.test.mjs` has the battles, the lessons and the older saves.

### Cannons and mirrors in the way (the owner, 2026-12-21)

- **A Bouncy Bomb hurts whatever it bounces off, every time** (the owner, 2027-01-01; before, only a battery and a Laser Cannon): walls, mirrors, disco balls, 8 Balls and shields lose its damage at each bounce, and again if it goes off on them. The arena's edges, the striped wall and a player's own end lose nothing. In the Balance Lab, under the bomb: *A bounce does* (`bounce`, × its damage, 1; 0 is none) and *A bounce hurts your own things too* (`bounceOwn`: on its way back). `bump` in `index.html`.
- **A Laser Cannon is a thing in the arena like any other.** Stars and bombs hit it and take its health, and with none left it is gone, beam and all. **Its own beam can hit it too**: turned straight back by a mirror, it burns down the cannon it came from. In the Balance Lab: *Stars and bombs hit it* (`solid`) and *Its own beam can hit it* (`selfHit`).
- **A mirror is locked by the first beam that hits it**: turn it before, not while (`lock`).
- **Tests**: `node tests/laser-bank.test.mjs`.

## Lab clearances

What you win from other players is **Chemical X** (a win is 30, `LF_CONFIG.rating`), and it raises your **Lab Clearance**. Clearances open cards, and the last of the ten opens **Construct X**, a secret. Wherever Chemical X is shown, its picture is the owner's barrel (below). There is no rank any more: wherever a player's standing is shown it is their clearance. Your **level** is something else: it comes from Research Points (RP) for what you do with your cards, and sets your health (250, and 15 more each level: `LF_CONFIG.player`).

| Clearance | Chemical X | Cards |
| --- | --- | --- |
| 1 Foundation | 0 | training's nine: Salt Ninja Star, Silica Wall, Acid Crawler, Rubber Hand, Bouncy Bomb, Lithium Battery, Laser Cannon, Mirror, Water Bear. On the way through it: **Molten Bunny** (30, the first win), **Croaker** (75), **Duplicator** (175) |
| 2 Chain Reaction | 300 | Sentient Slime, Elytra Shield, Disco Ball Refractor, Foxfire Fungus, Spore Strider |
| 3 Ricochet | 700 | Springtail, Mimic Octopus, Flaming Crayon, Thorn Bulb |
| 4 High Voltage | 1200 | Lightning Arc, Dimension Rift, Plasma Wall, Tide Wall |
| 5 Quantum | 1800 | Gravity 8 Ball (a Hyper), Cyber Piranhas |
| 6 Volatile | 2500 | Hazard Puffs (a Hyper) |
| 7 Critical Mass | 3200 | Tree Wall (a Hyper) |
| 8 Meltdown | 4000 | none yet: room for the next ones |
| 9 Singularity | 5000 | none yet: room for the next ones |
| 10 Construct X | 6000 | a secret: there is no card for it yet |

The names, amounts, colours and rewards from 6 up are first guesses, made 2026-12-17. Which construct comes when is from 2026-12-23, when the owner asked for new ones on the first clearance, a bunch on the second and so on: until then nothing new came before Clearance 5, about 440 matches in. Which went where is a first guess too. Keep the Springtail after the Foxfire Fungus, which it can't do without.

- **Construct X** has `mystery: true`: a ? stands wherever its card would be shown (the flask, the clearances screen, "Clearance granted") until you are there, and for as long as there is no card for it (`LFUI.secret`, `js/ui/common.js`). Once the construct exists, put its card in that clearance's `cards`: whoever has reached it by then gets it the next time they play. The Lab shows every card there is with the clearance that opens it, so it needs a ? of its own then.

- **To change it**: `labs` in `js/config.js`: each clearance's name, what it takes (`min`), its cards, the elements it brings and its colour. A new card goes on one of them, and the Lab, the cases, the bots and the screens follow.
- **On the way through a clearance**: a `{construct: 'bunny'}` among its `milestones` is won at that much Chemical X, with nothing to claim. It has a screen of its own after the match (**New construct**, `won` in `js/ui/results.js`), kept until it has been shown, and it stands over the pipe on the clearances screen like the other rewards. `LFLabs.opens`, `.constructs` and `.opensAt` say what comes when, both ways counted: ask them, not `labs[n].cards`.
- **Reaching one** gives each of its cards' blueprints, and the atoms to make the first of it (`LFInventory.open`, through `openCards` in `js/progress.js`). A loss takes as much Chemical X as a win gives (30, `LF_CONFIG.rating.win`), from the first match on, but a clearance is never lost: it stops at that clearance's start. A card you already have stays yours whatever your clearance: players from before 2026-12-16 keep theirs.
- **Before that**, a card in the Lab says which clearance, or how much Chemical X, opens it. A clearance with nothing to open yet shows the Lab's MORE SOON in its tank. Test: `node tests/unlocks.test.mjs`. Cases hold no blueprints, and a shop kit goes on sale with the first of its cards (`for`).
- **Lessons**: training teaches all nine starter cards (above). Whoever trained before 2026-12-20 is given the blueprints and atoms of the ones they were missing, and once they are made, their panel in the Lab has a Learn button: the hand, the bomb, the battery, laser and mirror together, and the bear (`LESSONS` in `index.html`). The cards of later clearances have no lesson yet.
- **In the save**, Chemical X is still `pro.rp` and the clearance reached `pro.labMax` (and RP is `pro.xp`), so older saves and the matchmaking server carry on as they were.
- **Tests**: `node tests/core.test.mjs` (the rules), `tests/tutorial.test.mjs` (training, the lessons, older saves), `tests/progression.test.mjs` (winning your way to one).

## Your flask of Chemical X on Home

Under the Bad Pass an arm comes out of the left wall. The clamp at its end holds a glass flask, and on the clamp's dark screen is how much Chemical X you have. How full it is, is how far you are toward your next lab clearance; each clearance's colour is its `liquid` in `LF_CONFIG.labs`. When your Chemical X moves, it rises or falls; reach the next clearance and it fills to the top, flashes, empties, and starts again in the new colour. A tap opens your clearances (`LFUI.exhibits.open()`, below: The clearances screen).

Beside the glass is your next reward, with a ring round the flask at the height the liquid must reach for it. The number on its cap counts the rewards you can claim in there. In the last clearance the top of the glass is the last reward. The next clearance is shown as the card it opens, or, if it opens none, as the mystery crate it unlocks.

- **Code**: `js/ui/ranktube.js`, `css/ranktube.css`. Where its glass can't be drawn, a plain flask stands there instead: it is the only way to the rewards. All but the cap and the clamp is worked out in one shader on a small WebGL canvas: the glass bends the painting behind it and reflects the lab's lamps, and the liquid has a surface, currents, bubbles, and a weight. The flask swings a little in its clamp, and the liquid with it. It draws every other frame at rest, and nothing off Home.
- **Place**: `spot()` there: the flask under the Bad Pass's hand, over the mystery crate (next). On a short screen it gets shorter, then smaller. Its size is `GLASS` (with `THIN`, the least and the most it may be); its button never gets thinner than 46 px.
- **Art**: the cap (after the owner's Meshy "Cyan Calibration Tube") and the clamp with its screen, `media/ranktube`, both modelled by `tools/rank_tube/metal.py` (Blender, headless) and packed by `tools/rank_tube/pack.py`. The lights on them are white in the pictures: the game gives them the liquid's colour.
- **Stepping aside**: the arm draws it back into the wall for FIGHT and Customize.
- **The number** is lit in the liquid's colour and shrinks to fit its screen. Until 2026-12-21 it stood on a plaque under a barrel in a glass case of its own; the owner wanted just the vial with its number.
- **Its cap** flips open on a hinge at the left, and a stream falls through the glass, when what you won is poured in (next).
- **Test**: `node tests/rank-flask.test.mjs [folder for pictures]`.

## The mystery crate on Home

At the bottom left, across from the present, stands a black crate in chains (the owner's idea, 2026-12-21; for half a day a glass case stood there). Its plate says your lab clearance. Its lock is a keyhole of glass, and **Chemical X is the key**: the lock stays empty while the flask over it fills, and once the flask is full (the next clearance) its arm lets it down into the crate's lid and all of it runs into the lock, in the clearance's colour; then the flask goes back up, empty, and starts again in the next clearance's colour. The lock full, the chains fall off, the lid lifts, light pours out, and it says COLLECT. A tap throws the lid open and what was in it comes up out of the crate itself, over Home (no case of its own); collected, the crate jumps away and the next clearance's drops in, locked. It never says beforehand what it holds: light leaks out of it, and now and then something in it knocks, more the fuller the flask.

- **What is in it**: `crates` in `LF_CONFIG` (`js/config.js`), one for each clearance but the last. Each holds what used to be its clearance's last reward on the road, saved under the same name (`was`), so nobody gets more or less than before, or anything twice. `LFMilestones.crate(pro)` is the one that stands there: the first you haven't opened, or your clearance's. The clearances screen shows a small crate on each clearance that unlocks one, and its rewards don't include them. In the last clearance (Construct X) it stays locked: nothing is its key yet.
- **A tap while it is locked** rattles it, says "Fill the vial to open it" over its lock for a moment, and the flask jiggles. Only the flask opens your clearances.
- **The flask going in**: `KEY` and `key()` in `js/ui/ranktube.js` (the flask is cut off along the near edge of the slot in its lid, `uCut`), and `slot()` in `js/ui/crate.js` (where it goes in, or null where it can't: then the flask just empties where it is). After a match the barrel pours only up to the top; the flask goes into the crate after it, and "Clearance granted" waits until the crate has unlocked (`js/ui/pour.js`, `after`).
- **Opened**: `U.openCase(id, done, {from})` plays the chest reveal (`kitPlay` in `index.html`) with no case of its own: it goes straight to the burst at the crate's mouth, Home stays under a veil, and it sounds like the advanced crate's opening (`kcopen`).
- **The flask's height**: it hangs halfway between the Bad Pass and the crate, as much room over it as under it (`spot()` in `js/ui/ranktube.js`).
- **Code**: `js/ui/crate.js`, `css/crate.css`. It is drawn on one small WebGL canvas: rendered pictures of the crate, and apart from them the light that leaks out, the light of its lock and what both do to the floor, so that they can take the liquid's colour; the liquid, the mist and the words on the plate are drawn live. Where that can't be, its plain picture stands there and does the same.
- **Place**: where the present stands, seen in a mirror (`LFUI.gift.stand()`): the same line of the floor, as wide, as far from the edge of the screen. FIGHT stands in front of its corner. It jumps off the left of the screen for FIGHT and Customize.
- **Art**: `tools/crate/crate.py` builds and renders it (Blender, headless, from the Home painting's own camera: sealed, unlocked, open), and `tools/crate/pack.py` puts it into `media/crate`. The plate's, the keyhole's and the corners' places, at the top of `js/ui/crate.js`, are what it prints.
- **Heat and memory**: it draws only on Home with nothing over it, every other frame at rest. In a match and when the app is put away all its memory goes back. The unlocked and the open crate are loaded only once there is one to open.
- **Sounds**: `vialKey` (the flask going in and emptying) and `crateUnlock` wait for the owner's recordings (`SOUNDS_TO_MAKE.md`). Opened, it plays the advanced crate's opening.
- **Test**: `node tests/home-crate.test.mjs [folder for pictures]`. Tests draw WebGL in software: there it stands still, unless `?crate=1` is in the address.

## What you won, poured in

Back on Home after a match, or after three or four with FIGHT AGAIN, a barrel of Chemical X comes up in the middle of the room with how much you won under it. It floats over to the flask, the flask's cap flips open, the barrel's lid pops off, and it tips and pours all of it in: the flask rises as the stream lands, and the number on its clamp counts up. Reach a clearance and the flask flashes, goes down into the mystery crate's lid and empties into its lock (see above), and goes on in the new colour; "Clearance granted" comes after that.

- **What is poured** is what your matches came to since the flask last moved. Nothing won (or less than nothing): no barrel, the flask just drops.
- **It never holds you up**: taps go through it. FIGHT, or leaving Home, calls it off. If it had not begun to pour, all of it waits for the next time you are Home; if it had, it is all in. Everything was saved when the match was.
- **Code**: `js/ui/pour.js`, `css/pour.css`. Its timing is `T` at the top. `LFUI.pour.add(rec)` takes a settled match (`js/ui/results.js`), and the flask calls `LFUI.pour.go()` once it hangs there. The flask's side of it (the cap, the stream in the glass, the wait) is in `js/ui/ranktube.js`.
- **The stream** is one piece of liquid drawn by two canvases: in the air by `js/ui/pour.js`, and through the glass by the flask's shader. How it falls, how thick it is and how it looks is said once, at the top of `js/ui/ranktube.js` (`J` and `LIQUID`), so the two meet unseen behind the rim of the flask's mouth. It runs over the barrel's lip, bows down, gets thinner the faster it falls, and ends in a thread and three drops. Where it lands it pushes the surface in, with rings, foam, splashes and air going down under it. The barrel turns round its lip, and tips further as it empties.
- **The barrel** is the owner's Meshy model (`source_assets/chemx/x_barrel.blend`, not in git), drawn live on one WebGL canvas that is there only while it pours. `tools/chemx/barrel.py` (Blender, headless) renders its pictures, cuts the lid off and makes the light model; `tools/chemx/pack.py` puts them in the game: the icon (`#i-chemx` in `index.html`), the results' picture (`media/present/chem-x.webp`), and the model (`js/chemx-model.js`, `media/chemx`).
- **Less motion**, no WebGL, or its pictures missing: the flask just fills.
- **Sounds**: `cxIn`, `cxFly`, `cxCap`, `cxPop`, `cxPour` in `sfx()` are ElevenLabs sounds the owner said yes to (`js/sounds.js`, `tools/sfx/README.md`); `cxShut` is silent until they pick one.
- **Test**: `node tests/pour.test.mjs [folder for pictures]`.

## The present on Home

The owner's Meshy present stands on the floor at the bottom right, in front of the platform. A tap opens the daily gifts (below), and a number on it says that today's is waiting. While it is, the present hops now and then. The robot opens nothing. It stands behind FIGHT's corner, and appears once training is done.

- **FIGHT and Customize**: it jumps off the right of the screen first, and drops back in when Home is free. It watches for both by itself.
- **Code**: `js/ui/gift.js`, `css/gift.css`. It stands by FIGHT's corner, 1.5 times as wide as the room beside it (`BIG`, the owner's word), so a little of it is behind FIGHT (`place()`).
- **Art**: `media/gift`, two pictures: the present, and its shadow, light and reflection on the floor. `tools/gift/present.py` renders them (Blender, headless) by the home painting's camera, and `tools/gift/pack.py` packs them. The model came as an STL, which has no colours, so its paint is in `PALS` there; a .blend or .glb with its own paint can be given instead and is used as it is.
- **Test**: `node tests/home-gift.test.mjs [folder for pictures]`.

## The daily gift

One gift a day. The present opens into a box over Home (not a page): nine gifts in a square, along a path from something small to the advanced case. The ones you have are ticked, with the way behind you lit; today's has Claim on it; then the next one waits there, with the time left until midnight on your phone. A missed day costs nothing, and after the ninth the box is filled again.

- **What they give**: `LF_CONFIG.daily.gifts` in `js/config.js`, in order. The amounts are first guesses. There must be nine, the box has nine pockets.
- **Rules**: `js/core/daily.js`, saved as `pro.daily` (how many you have opened, and the day of the last). It goes by the date on the phone, so setting that ahead opens the next one early; set it back, and the next is tomorrow's.
- **Look**: each gift stands on the Shop's floor in the Shop's thin border, with the Shop's own pictures and keys (`media/shop`, `css/shop.css`). Each picture's place in `css/daily.css` (`--w`, `--x`, `--y`) puts the thing itself in the middle of its pocket.
- **The daily goals** (the owner, 2026-12-25) are the three panels under the box: one construct to draw, one about matches and one about how you play, new each midnight, each paying credits. They count in ranked matches only. One you finished and didn't claim is paid by itself the next day. What there is to pick from and what they pay: `LF_CONFIG.goals` (first guesses). Rules: `js/core/goals.js`, saved as `pro.goals`. The number on the present counts those to claim too. Test: `node tests/goals.test.mjs`.
- **Art**: `media/gift/{box,way,panel,panel-g}.webp`. `tools/gift/box.py` renders the box in the present's own paper and ribbon (Blender, headless), and `tools/gift/box_pack.py` packs it and prints where the pockets are, for the sheet.
- **Code**: `js/ui/daily.js`, `css/daily.css`. DEV > Bad Pass > "Next daily gift" skips the wait.
- **Test**: `node tests/daily-gift.test.mjs [folder for pictures]`, and the rules in `node tests/core.test.mjs`.

## Hazard Puffs and fire

A **P** sets the owner's bag down. Pull from it and hold: a mark shows where the puff will land, further for a longer pull, up to 55% of the arena (`reach`; the owner: a little more than half). Let go and it flies over everything, then blows up and sets what it hit on fire. Every puff charges for 2 seconds first (`charge`; the owner, 2026-12-19): the bag swells and glows, then it shoots from wherever it stands. Pull again while it charges and the next one waits its turn. Three puffs a bag, one at a time. Both players see the mark close in while a puff is in the air; only its owner sees where a charging one is aimed.

- **The floor burns** where a puff blew up, for 3 seconds (`floor`, `floorR`; `G.blazes`, `blaze`, `blazeStep`). Whatever stands in it or walks into it, on either side, catches that fire once. Water puts it out. It never hurts a player.
- **Fire** (`ignite`, `fireStep`, `scorch`, `targets` in `index.html`): a burning thing has `o.flame`. It is hurt twice a second and its fire jumps to whatever stands within `spread`, on either side (`both`). One fire takes hold of a thing only once. Players don't burn. Anything else that should set things alight calls `ignite(target, {id, own, lv, dps})`.
- **What would burn, burns until it is gone** (the owner, 2026-12-20: common sense fire). Each construct has a switch, `burns` in `js/balance.js` (`burnsOut`): on for a Tree Wall, a Foxfire Fungus, an Acid Crawler, a Rubber Hand, a waiting Bouncy Bomb and the bag itself. On stone, metal, glass and salt (and a Croaker) a fire goes out by itself after `fire` seconds.
- **A Bouncy Bomb** lights things only when it goes off (the owner, 2026-12-21). Bouncing off a Tree Wall it hurts it but doesn't light it (`tree.bounceLit` brings that back). Its blast lights a tree on or near it (`treeFire`) and any Foxfire Fungus within `fungus.blast`: the fire races through the mycelium and burns the mushrooms down, like a puff's (`boomFire`; `fungus.bombLit` off: only a hole). On water it lights nothing.
- **A Lithium Battery** on fire heats up instead, and after 3 seconds it explodes (`heat`, `blow`, `blowR`; `cellBlow`): it hurts every construct round it and sets it alight, the next battery too. Never a player.
- **Mycelium** it touches carries it, but only so far: a front of fire creeps out from where it took hold, slowly enough to watch (`raceV`, 40 a second), and dies out `raceR` (45) from there, leaving a burnt patch (the owner, 2026-12-22: "it shouldn't spread across the entire thing"; `mycFire`, `mycRace`, `LFMyc.race`; `raceR` at 1000 burns all that is joined up, as before). It lights a mushroom whose foot it gets to, and whatever else would burn that stands in the patch; what burns there only burns the mycelium right round it (`stay`). A mushroom takes the same fire damage as anything else and burns down over seconds (`burnK`, 1). The ground it burnt stays bare for `burnBare` seconds.
- **No new mushrooms out of a fire** (the owner, 2026-12-21: a hot Cheeto on a fungus put up another one). A mushroom that burns down while its fire still creeps on waits in `G.mycWait`: once the fire is out, `mycAfter` lets what the fire never reached (over water) go on by itself and the rest die back. A colony that is burning puts up no new mushrooms (`mycBig`).
- **How it looks:** flames ride the front (`G.flares`, `fxMycFire`). Behind it the mycelium glows, then chars black and breaks into holes for `charT` seconds (`lit`/`uFire` in `tools/arena3d/mycelium.mjs`; `mycLit` keeps when each cell burnt). Anything burning goes black (`o.char`, `charLook`). A mushroom, the bag or an Acid Crawler that burns away slumps into a heap of ash, smoke and embers where it stood, over `puffs.ash` seconds (`ashOf`, `ashStep`, `ashLook`, `ash3d`).
- **Water stops it** (`wetStop`; `wetAt`, `dryWay`). A puff that comes down on a puddle or a Water Bear goes off, but lights nothing. Fire never jumps or runs over water, so a trail across a fungus saves the far side, unless there is a dry way round. Water that touches something that burns, anywhere on it, puts it out (`damp`), and so does a Water Bear at it (`near`), waiting or walking, or in the grip of a hand on fire (the owner, 2026-12-22: every time; until then only a puddle under a thing's very middle did). A Water Bear arrives in a puddle all round it (`bearSplash`; `splash`, `splashT`, `splashOn`): fire there goes out, and nothing there catches fire while it lasts. And a Water Bear walks straight over the other side's bag and puts that out for good, whatever is left in it (`soak`); it walks round its own side's.
- **What else stops it:** a free Rubber Hand where a puff lands catches it, swings it round and throws it back (`puffGrab`, `puffBat`), one thing at a time like everything it throws (`one` in its settings), the other side's Gravity 8 Ball drags it down out of the air (`pull`, `puffFall`), and the bag can be broken like any construct.
- **The models** are made from the owner's Meshy bag: `tools/blender/hazard_puffs.py` (how to run it is at its top), packed by `tools/arena3d/embed.mjs`. The puffs that fly out are made there too. Flames are the `flame` light in `tools/arena3d/fx.mjs`.
- **Tests:** `node tests/hazard-puffs.test.mjs` (the card), `node tests/fire.test.mjs` (what burns, water, the battery, the hand)

## The Sentient Slime

An **S** brings a ball of slime up out of the floor (`CARDS.slime`, 2026-12-21). Hold it, slide, let go, and it rolls off. It does less damage than a Salt Ninja Star and has a little less health, but every construct of theirs it breaks, even a wall at 1%, it eats: twice the damage and health (`grow`), full health again (`heal`), bigger (`swell`, up to `big`), and it rolls on. There is no limit to that (`meals`: 0). A whole wall still stops one that has eaten nothing.

- **The rules** are the star's (`G.shots`, `el: 'slime'`, `d.ate` how many it has eaten): `goesOn` and `slimeEat` in `index.html`. There is no salt in it, so it ionizes no water and melts nothing. While one hits, `SLIMY` turns a star's salt into slime.
- **How it looks:** `tools/arena3d/slime.mjs` makes its body in code after the owner's picture, which is its card: a teal and blue mound with dark hollow eyes, a smirk, and blocks of what it ate inside. Build with `node tools/arena3d/build.mjs`, then `node tools/slime/sprite.mjs` for the 2D picture.
- **Its sounds** are silent places till the owner's come (`SOUNDS_TO_MAKE.md`).
- **Test:** `node tests/slime.test.mjs`

## The Molten Bunny

A Specimen since 2026-12-30 (the owner; a projectile before that). An **h** brings a bunny of lava (`CARDS.bunny`, 2026-12-22, the owner's idea). Hold it, slide, let go, and it goes off hopping, setting fire to the floor where it lands. Every hop is the same length (`hop`, a share of the arena). How far you slide is how far it scampers before its first hop (0 to one whole hop), so sliding up or down moves every landing on or back together; while you hold it, rings on the floor show where it will come down.

- **Up and down:** in the air it passes over what is in its way, and what is thrown passes under it. Where it lands it hurts what is there (`dmg`, `radius`) and leaves fire (`light`, `floor`, `floorR`, `burn`). On the floor it is hit, caught and stopped like a star. It is spent after `hits` landings that hit something. Water puts it out (`douse`), and it comes off the arena's sides (`sides`).
- **As a specimen** it stands in the X's slot, a laser burns it as one (`laser.kSpecimen`), and a Croaker eats it while it is on the floor (`frog.eatBunny`). It is still thrown as it was, and is one of `G.shots`.
- **It appears in a circle of fire** (the owner, 2026-12-23), real fire on the floor that lights the other side's things: `hopRing`; `ring`, `ringR`, `ringT` in the Balance Lab.
- **The rules** are in `index.html`: `hopLen`, `hopOff` (the slide), `hopPlan` (where it will land: the aim and the bots use it), `hopMove`, `hopLand`. It is one of `G.shots` (`el: 'bunny'`, `d.off` its scamper, `d.run` how far it has gone).
- **How it looks:** its shape is made by `tools/bunny/sculpt.mjs` (writes `tools/arena3d/bunny-mesh.mjs`), its lava skin and movement are `tools/arena3d/bunny.mjs`. Build with `node tools/arena3d/build.mjs`, then `node tools/bunny/sprite.mjs` for the 2D picture.
- **Its sounds** are silent places till the owner's come (`SOUNDS_TO_MAKE.md`).
- **Test:** `node tests/bunny.test.mjs`

## The Lightning Arc

A bolt that skips along the floor (`CARDS.arc`, 2026-12-29, the owner's idea and picture). It is placed, held and let go like a Salt Ninja Star, bends the same way after a bent swipe, and is more than twice as fast. It ends on the first thing it hits, and there it scatters: lightning jumps to everything of theirs close by, and on from each of those, so things that stand close together are all struck.

- **The scatter** (`arcRun`, `arcScatter` in `index.html`): from what it hit to whatever is within `jump` of it, edge to edge, then on from each of those, `hops` times, each jump doing `fall` of the one before (100, 70, 49, 34%). Nothing is struck twice. A wall or a tree carries it from end to end. What it breaks still passes it on.
- **Where it scatters:** on anything of theirs, off their end and off the arena's sides (`edges`), and on a star it meets. Not on the striped wall before Go. It never flies on past what it broke.
- **Shields:** an Elytra Shield takes the lightning for whatever is inside its bubble, and passes it on.
- **The player** is only hurt by a straight hit, or through ionized water, unless `player` is on.
- **Ionized water** (the owner, 2026-12-30: "the arc can charge ionized water with the same effect as the battery, just probably doing less damage", and "if it ends up discharging, the arc disappears"): where it, or something it struck, touches ionized water, all its charge goes into that (`arcWater`): through all the water joined to it, to everything near on both sides, on from each of those, and to a player whose end it reaches. The way it spreads is the battery's own (`shockWay`, with the battery's `reach` and `chain`). A battery destroys what it reaches; the arc does its damage to it (`waterK`). It works waiting as well as thrown. In a duel the guest is told with `Aw`. Settings: `water`, `waterK`, `waterOwn`, `waterEnds`, under Reactions.
- **Waiting,** it strikes what walks into it, at half its damage. A Duplicator makes two.
- **A Rubber Hand can't catch it** (the owner, 2027-01-01), so it is never thrown back: it flies on past the hand, as anything does past a busy one, and the hand stays free for the next thing. A jump of its lightning still strikes the hand. Setting: `grab`, under Reactions.
- **In a duel** the host works it out; the guest is told of each scatter (`As`) and draws the same lightning.
- **How it looks:** drawn live as light (`arc3d`, `volts`), nothing modelled. In flight it is a thin white-hot bolt, blue at the edge, that bounces across the floor (the owner, 2026-12-30: "smaller", "more like it's arcing across the floor", not thick): `arcPts` makes one line for each bounce, from the floor up and down again, so they meet in points there, each with its splash of light; the ones behind go violet and out. It zigzags a little as it goes (the owner, 2027-01-01: "bouncing in a minor zigzag"; until then every bounce bowed out to the same side, which looked "really awkward"): it comes down `zig` to one side of its way, then to the other (`arcZig`), nearly straight in between. Bows to alternate sides with the landings in line would read as a snake. It still flies, and hits, along the middle. Waiting, it is a spark with forked lightning reaching to the floor round it (`arcIdle`; two loose curves looked "like two noodles"). Length, height, zigzag, bow, how many show and thickness are in the Balance Lab, under Fine tuning; they change nothing in the rules. The 2D picture: `node tools/arc/sprite.mjs index.html`. The card is the owner's picture, `source_assets/cards/arc_card.webp` (not in git).
- **Its sounds** are silent places till the owner's come (`SOUNDS_TO_MAKE.md`).
- **Test:** `node tests/arc.test.mjs` (`ONLY=1` to `ONLY=8` for one part of it).

## The Elytra Shield

A **3** sets down a machine that holds up a bubble (`CARDS.elytra`, 2026-12-22). The owner: "anything that passes in, it just touches it or its radius, equips it, and it provides its shield", and "it protects a radius from getting hurt". The first thing of its own side's to move into the bubble (a star, bomb, slime, crayon, springtail, crawler, water bear, leaping croaker or rolling 8 Ball) puts it on, and from then on the bubble goes where that goes. Making it fly is the owner's plan for later; it doesn't yet.

- **What it does:** whatever of its side's is inside the bubble isn't hurt; the shield loses the health instead (`guard`, `elyHurt`), until it has none and breaks. That goes for what wears it, walls, robots and the player's own end. Thrown things break on the bubble's skin (`elyMeet`, `elyTake`: a bomb bounces off, a crayon goes on through as it does through walls), and lasers and tongues stop on it. A Hazard Puff that lands on it lights nothing inside. A crawler can't eat what is inside: its acid eats at the shield (`gnaw`). It doesn't stop walkers or an 8 Ball's pull.
- **When what wore it is gone** it drops there for the next one (`drop`); at the far end it goes. What was already inside when it came up isn't stopped on its way out (`ins`).
- **A new thing that hurts something** must go through `guard(o, dmg, x, y, by)` first, which gives back what gets past the shield.
- **In a duel** the host decides. The guest is sent the shields and who wears each (`ely`), and what happens to them (`Eu` set down, `Ee` put on, `Eh` hit, `Eg` gone).
- **How it looks:** the owner's own Meshy model, `source_assets/elytra/elytra.blend` (not in git), made light and its wings cut off at their hinges by `tools/blender/arena_models.py elytra`, then `node tools/arena3d/embed.mjs source_assets/arena` and `node tools/arena3d/build.mjs`. `tools/arena3d/elytra.mjs` opens the wings and draws the glow in its crown and the bubble, whose skin lights up in fish scales where it is hit (the owner's picture, which is its card). The 2D picture: `node tools/elytra/sprite.mjs`.
- **Its sounds** are silent places till the owner's come (`SOUNDS_TO_MAKE.md`).
- **Test:** `node tests/elytra.test.mjs`

## The Duplicator

A **2** (or a Z) stands up a hologram on the floor (`CARDS.duplicator`, 2026-12-21). It stops nothing: whatever passes through it, from either side and whoever's it is, comes out as two (the owner). Stars, bombs, slimes, crayons, springtails, rolling 8 Balls, crawlers, water bears and Hazard Puffs low enough to go through; laser beams too (below). A Croaker's tongue still goes through as one. The two drift apart as they go on (`gap`, `splitT`), then carry on side by side.

- **The rules** are `dupStep`, `duplicate` and `split` in `index.html`. After everything has moved, the host looks at which side of each Duplicator every mover is on, and doubles what has crossed. One Duplicator doubles a thing once (`dupBy`); several in a row go on doubling it (`gens`).
- **Levels** (the owner, 2026-12-22: "it duplicates at the level of the duplicator"): the one that went in keeps its level, and its copy has the Duplicator's own (`ownLv`, `relevel`): a level 15 star through a level 10 Duplicator goes on beside a level 10 one, and a level 1 star beside a level 10 one too. Something of any level is copied (`over` 0; set, it is how many levels above the Duplicator is too many: the hologram flickers and the thing goes through as one). Each level the thing is above the Duplicator still makes the copy cost a lot more (`costLd`), each below a little less (`costLow`).
- **Laser beams** (`beams`; the owner, 2026-12-22): from where a beam goes through the hologram, a second one goes on beside it (`gap` away, toward the arena's middle), with the damage of a laser of the Duplicator's level. It turns off mirrors, spreads out of a disco ball and burns what is in its own way like any beam. It costs what a copy costs, bit by bit over the time the beam burns, so a Duplicator that runs out takes the second beam with it. `beamTrace` gives the beam and all of its `twins` (`beamFork`, `dupForks`), the aim line shows both, and a duel guest works them out from the same board.
- **Each copy costs it health** (`cost`, `most`), and the last is made with whatever it has left. Fire, a battery's shock, mould and time end it like anything else.
- **In a duel** the host decides. The guest is sent both halves (a copied shot has flag 64, so it is never taken for one the guest threw), the Duplicators (`du`) and what happens to them (`Du`, `Dc`, `Dx`).
- **How it looks:** the owner's own Meshy model, `source_assets/duplicator/duplicator.blend` (not in git), put right as they asked (its hologram in the middle, four matching yellow tops) and made light by `tools/blender/arena_models.py duplicator`, then `node tools/arena3d/embed.mjs` and `node tools/arena3d/build.mjs`. The hologram is drawn by `tools/arena3d/duplicator.mjs`: it ripples where something goes through and loses squares as its health runs down. It leans back a little (`DUP.lean`), because the battle camera looks almost straight down. The 2D picture: `node tools/duplicator/sprite.mjs`. The card's painting: `tools/duplicator/card.py`.
- **Its sounds** are silent places till the owner's come (`SOUNDS_TO_MAKE.md`).
- **Test:** `node tests/duplicator.test.mjs`

## The Dimension Rift

A **five-pointed star**, drawn in one line, sets down a shard of black glass on your side (`CARDS.rift`, 2026-12-22, the owner's idea and picture). Pull from it and hold, like a bag of Hazard Puffs, to aim a ring on the other side's half. Let go, and the shard flies there and breaks the floor: a moment's warning, then everything of theirs that the ring touches is **sucked into another dimension**. It is gone for **15 seconds**, seen small in the closed hole with the seconds counting down on it, then it is all back **exactly as it left**: same places, same health, same clocks, whatever it was doing. Nothing is hurt by it.

- **The name:** never "void", on screen or in the code: another game has a card called that (the owner). Its id is `rift`.
- **What goes:** everything of the other side's, and what is flying (`flying`). What a hand holds goes with the hand, a shield with what wears it, an unhatched egg with its crawler, and mycelium lies still while its mushroom is away. Your own things stay (`mine`).
- **While they are away** they are off every list, kept in the rift's `items`. Their places are kept free (`footprints`), a Tree Wall that is away still counts as that side's one tree (with `many` off), and an octopus's cooldown goes on waiting for it. The moments a thing remembers are moved on when it comes back (`RIFTAGE`): **a new construct that keeps a time in `G.t` needs its field in that list.**
- **The shard** waits 12 s, can't be hit, and can't be sent while the striped wall is up. An empty hole just closes.
- **Its settings** are in `js/balance.js`; the rules are in `index.html`, from `dimRift` to `botStar5`. In a duel the host decides; the guest's phone sends its own shard off at once (`netRift`, snapshot `rf`, events `Rs`, `Ro`, `Rt`, `Rb`).
- **How it looks:** the hole is light and dark on the floor (`tools/arena3d/fx.mjs`, kind 30), the shard and the panes round the hole are `tools/arena3d/rift.mjs`, and what is away is its own model, small and violet (`RIFTLOOK`). The 2D picture: `tools/rift/sprite.mjs`. The card is the owner's picture.
- **Sounds:** none yet; the hooks are in [SOUNDS_TO_MAKE.md](SOUNDS_TO_MAKE.md).
- **Test:** `node tests/rift.test.mjs` (`ONLY=1` to `ONLY=6` for one part of it).

## The Thorn Bulb

A small ball of sap in thorned vines that grows as it flies (`CARDS.bulb`, 2026-12-29, the owner's idea, picture and model; the name is a working one). It is placed, held and let go like a Salt Ninja Star and bends the same way, a little slower. It comes off the arena's sides, up to three times, and flies on till the first thing it hits. The farther it flies, the bigger it is and the harder it hits, so it is worth throwing from as far back as you can.

- **The growing** (`bulbGrow` in `index.html`): evenly with how far it has flown (`d.trav`, `d.grow` 0 to 1), full grown after `full` of the arena's length. Its damage goes from `dmg` to `peak` times that, its health with it (`hpOn`), its size to `big` times. At level 1 it leaves the hand at 20, does about 50 from the middle line (a star's) and 80 from the very back.
- **It doesn't grow** while it waits (unless `wait` is on, then over `waitT` seconds) or in a Rubber Hand. On the striped wall before Go it bursts, as a star does.
- **Thrown back or copied** it stays as grown as it was and goes on growing.
- **Off the sides** (the owner, 2026-12-29; `sides`): three times at most (`bounces`), then the next side it reaches bursts it. It comes off at the angle it came in, what is left of its bend mirrored with it (`bulbSide`), and every step counts toward its growing. Its aim line shows the way it will go, and where it would burst (`bulbPath`). A Rubber Hand's throw starts the count again.
- **It bursts on the first thing it hits,** even something it breaks (`through` makes it go on, as a star does). Its own end counts too. A Rubber Hand catches it.
- **It is a plant,** so fire burns it (`burns`).
- **It rolls and bounces** (the owner, 2026-12-30: "make it look like it's rolling... kind of bouncy rather than just like kind of floating"). It turns over by as much ground as it covers (`d.roll`), leaves and all, and hops as it goes (`d.hopU`, `bulbHop`): flattened where it lands, its vines starting off it like springs, stretched where it leaps. Off a side it flattens against that (`bulbSlap`). All of it is looks: it still hits whatever is in its way, however high it is. `hop` is how high (0: it rolls flat), `hopT` how long a bounce takes.
- **Bots** throw it from far back, and off a side when walls are in the way.
- **In a duel** its growth goes with it in every picture the host sends, and `Gx` says how grown it was where it ended.
- **How it looks:** the owner's Meshy model had vines on one half only. `bulb()` in `tools/blender/arena_models.py` winds them all the way round it, new thorns and leaves with them; `tools/arena3d/bulb.mjs` is its sap, its swelling and its thorns coming out. The 2D picture: `node tools/bulb/sprite.mjs index.html`. The card is the owner's picture, `source_assets/cards/bulb_card.webp` (not in git).
- **Its sounds** are silent places till the owner's come (`SOUNDS_TO_MAKE.md`).
- **Test:** `node tests/bulb.test.mjs` (`ONLY=1` to `ONLY=9` for one part of it).

## The Plasma Wall

Two posts with lightning between them (`CARDS.plasma`, 2026-12-30, the owner's idea: "a wall that when placed near another wall combines and adds to each other's health... they'll just like morph into one wall"; the name and the numbers are first guesses). It is a wall like the others, in the wall's slot or any special one.

- **Joining** (`plasmaStep`, `plasmaJoin` in `index.html`): two of one side's whose nearest ends are within `near` of each other become one, `wait` seconds after both stand. The new wall reaches from the far end of one to the far end of the other, on a line between theirs, never wider than `wideMost`, with the health of both. What one had lost stays lost. The older one goes on as the new wall, the other is taken into it.
- **Up to `most` in one** (3). One more stands by itself. Joining starts its lifetime again (`renew`).
- **Only with other Plasma Walls,** never with one of the other side's.
- **It stops things as one wall from the first moment.** The bending over (`morph` seconds) is only how it looks: `w.was` is where the two stood, `plasmaLook` the lightning's way from there.
- **It never comes up in acid,** joined or not: with acid between them, two stay two (`plasmaSpot`).
- **Bots** set a second one where it joins the first.
- **In a duel** the host joins them and says so (event `Vj`); walls carry their kind, width and count in the snapshot.
- **How it looks:** `tools/arena3d/plasma.mjs`. The 2D pictures of all three of these: `node tools/soft/pictures.mjs index.html`.
- **Test:** `node tests/plasma-tide-piranha.test.mjs` (`ONLY=1` to `ONLY=7` for one part of it; the Tide Wall and the Cyber Piranhas are in it too).

## The Tide Wall

It was in the game for the two days of the elemental classes, and is back without them (2026-12-30, the owner). `CARDS.tide`. The Wave came back with it, and was replaced by the Cyber Piranhas two days later.

- **It is** a wall of standing water in `parts` sections side by side, each a wall with its own health (`wallParts`; `w.grp`, `w.part`). A hit hurts only the ones it touches; the rest stand on, with a gap between them. An Acid Crawler fills up on a section only as far as that section's health goes against a Silica Wall's (`fillOf`).
- **It is water** (`wet`): it never catches fire, and no fire gets past it.
- **How it looks:** `tools/arena3d/water.mjs`. **Its sounds** are silent places till the owner's come (`SOUNDS_TO_MAKE.md`).

## The Cyber Piranhas

A pack of robot piranhas thrown as one, in the Wave's place since 2027-01-01 (the owner: "let's replace the wave projectile with something else, maybe like a multi group projectile", then "I want to be like a pack of piranhas, robot piranhas"). `CARDS.piranha`. That it is a pack of robot piranhas, their look and what water does to them are the owner's; the rest of the numbers are Claude's first guesses.

- **What it does:** it waits, is aimed and is let go as one thing, and leaves as `parts` piranhas in an arrowhead (`packAt`: where each swims; `wide`, `deep`), opening out a little on the way (`fan`). Each is a projectile of its own with its share of the health and the damage (`volley`; `d.vol`, `d.part`, `d.parts`). What is stopped is gone, the rest swim on. What they do to a robot together is said as one number, and one chip goes with them (`packLead`).
- **They go for what they pass** (2027-01-01; the owner: "the piranhas don't seem to interact with anything", after throwing them at the spore a Spore Strider had left: one of the five bit it, and the rest swam by). Something of the other side's standing or walking within `near` of a piranha's way: it turns in (`turn`) and bites it, as many of the pack as it takes to break it, the nearest first; the others, and any whose prey is gone, swim on the way they were sent (`pirHunt`, `preyOf`). Together they never do more to it than the pack's whole damage. They don't turn for walls, Rubber Hands, 8 Balls or Duplicators (`NOPREY`), nor for what is behind a wall. `hunt` turns it off. In a duel the host steers them, and the other phone follows.
- **Water** (the owner: "Cyber piranhas that go through water get 50% speed and 20% increase in damage"): each one that goes through a puddle or a Tide Wall, anyone's, is 1.5 times as fast and does 1.2 times the damage from there on (`pirWet`; `wetOn`, `wetSpeed`, `wetDmg`). It counts once, and only for the piranhas that touched the water. They go through your own Tide Wall as everything of yours does; through theirs only if they break it.
- **The Duplicator** takes a whole pack for the price of one projectile (`CARDS.duplicator.one`).
- **In a duel** each piranha is sent as a projectile, with which throw it is of and which piranha it is (`vq`, as the Wave's parts were: the protocol is the same). The other phone sees the arrowhead from the other end, so the first is its last (`shotParts`). That one has been through water is flag 2048 of its projectile.
- **A player who had the Wave** has the Cyber Piranhas, at the same level, with the same cards (`LFSlots.NEW`: a construct that took another's place. `loadOb`, `LFSlots.now` and `LFSlots.record` read it). It has the Wave's recipe, rarity and clearance.
- **How it looks:** the owner's own Meshy model (the "Cybernetic War Beast"), `source_assets/piranha/piranha.blend` (not in git), made light by `tools/blender/arena_models.py piranha`, then `node tools/arena3d/embed.mjs` and `node tools/arena3d/build.mjs`. `tools/arena3d/piranha.mjs` hangs it on bones (body, jaw, side fins, three along its tail) and makes it swim and snap; `packOf` draws the pack while it waits. Each is `long` units from nose to tail (38; they began at 48, and the owner wanted them "a little smaller", 2027-01-01), and `r` is what it hits with. The card is the owner's picture; the two on its page (the pack, and the same from above in the little film) are drawn from the model: `node tools/soft/pictures.mjs index.html - piranha,piranhatop`.
- **Sounds** are silent places till the owner's come.

## The Mimic Octopus

A **heart** sets down an octopus (`CARDS.octo`, 2026-12-22) in the middle of its reach, a dashed ring on the floor. Swipe from it at something in that ring, yours or theirs, standing or flying: an arm goes out, brings it back and puts it in its mouth. Out it comes again where it was, still its owner's, with **half of what it had** (health, and damage for anything thrown). Then a **copy** of it takes the octopus's own place (the owner, 2026-12-22; `spot`), on the octopus's side, waiting to be sent if it is that kind of thing, and the octopus is gone in a puff of ink. Something snatched out of the air flies on past its copy (`pass`).

- **Its cooldown** (the owner's rule) stands still until it has copied something (`wait` on its slot), then it is half of that card's (`octoPay`, `cdK`). One that is broken or runs out of time without copying has its own.
- **What it leaves alone:** another octopus, a cannon that is firing (and its battery), a hand that is busy, anything in a hand, and, with the Tree Wall's `many` off, a tree if its side has one already. Before the gate opens it can't reach over the middle. Broken with its mouth full, it lets the thing go unhurt (`octoLetGo`).
- **Its settings** are in `js/balance.js`. The rules are in `index.html`, from `mimic` to `botHeart`. In a duel the host decides; the guest's phone shows its own swipe at once (`netOcto`, snapshot `oc`, events `O…`).
- **The Elytra Shield:** the other side's shield keeps the octopus's arm out of its bubble. A shield that lies on the floor can be copied, one that something wears can't, and a shield round an octopus takes hits for it.
- **How it looks:** the owner's own Meshy model (Squiggles), `source_assets/octopus/octopus.blend` (not in git), made light by `tools/blender/arena_models.py octopus`, then `node tools/arena3d/embed.mjs` and `node tools/arena3d/build.mjs`. `tools/arena3d/octo.mjs` hangs it on bones: eight arms, head and mouth. The 2D picture: `tools/octo/sprite.mjs`. The card is the owner's picture.
- **Sounds:** none yet; the hooks are in [SOUNDS_TO_MAKE.md](SOUNDS_TO_MAKE.md).
- **Test:** `node tests/octo.test.mjs` (`ONLY=1` to `ONLY=7` for one part of it).

## The Spore Strider

A Specimen (`CARDS.strider`, 2026-12-29; the owner: "This is a specimen card that when it eats a wall it leaves a spore and mycelium starts to spread"). Set it down, swipe, and it runs at the other side the way an Acid Crawler does. It eats the first **wall** of theirs it meets (a Tree Wall too). Where that wall stood it leaves a **spore**, and **mycelium** spreads from it, for its owner. Then it runs on: to the next wall, or to their end, which it hits once.

- **The spore** is a small mushroom in `G.fungi` (`m.spore`), so its mycelium is the Foxfire Fungus's in everything it does (slowing, wearing down, burning, feeding Springtails), only smaller and slower: `seedGrow`, `seedReach`. It has little health (`seedHp`) and a time (`seedLife`); when it goes, its mycelium dies back. It grows no other mushrooms.
- **What it isn't:** it has no acid, never fills up and eats nothing but walls (it walks round the rest). It is a crawler to the rest of the code (`G.crawlers`, `c.el === 'strider'`): `KC(c)` gives the right numbers, `crawlK(c)` the right card.
- **Its settings** are in `js/balance.js`; switches: `goesOn`, `spore`, `home`. The rules are in `index.html`: `nibble`, `wallGulp`, `plantSpore`, `striderGone`. In a duel the host decides (snapshot `cw`, its last number, and `fu`, flag 16; events `Wk`, `Ws`, `Wg`).
- **How it looks:** the owner's own Meshy model (the Glowcap Sproutbot), `source_assets/strider/strider.blend` (not in git), made light by `tools/blender/arena_models.py strider`, then `node tools/arena3d/embed.mjs` and `node tools/arena3d/build.mjs`. `tools/arena3d/strider.mjs` hangs it on bones (jar, cap, feet, arms) and makes the spore from the same cap and roots. Meshy packs its paint as hundreds of scraps, which ran into each other at the size it is drawn (orange cracks over its cap), so `relay()` in `arena_models.py` lays the same paint out again with its cap's top as one piece. It is a small thing: `tall` and `seed` (its spore) are settings too. Its bites are dry rock (`dry`), with no acid in them.
- **How it stands and moves** (2026-12-30, the owner: it looked "really janky"; then "On the top view, you shouldn't really see his face … animate him as if he is actually on the playing field. I don't care if the mushroom top hides a lot of it"): it stands upright and turns to face the way it goes, so a match sees its cap, worn level, and its root feet reaching out from under it. Never lay it back to show its face. The bare back of its jar never shows from the match's angle. Nothing swings on a clock of its own. Each foot is set down on a spot of the floor and stays there, turned the way it was put, until its next step, as fast as it really goes; its body rocks and twists from foot to foot and leans into a turn; its cap and arms ride on springs, so they lag and settle when it starts, stops, bites, lands or is hit; it draws back before each bite (`STRIDERBITE` apart); waiting, it looks about. `LFArena3D.feet(it)` and `stance(it)` say where its feet are and how it stands, for the test. The spore it leaves still leans back like a Foxfire Fungus, stem showing: straight up it would look like a small Strider standing still.
- **Its 2D pictures:** `tools/strider/sprite.mjs` (from the front for its card's page, from above for a match without 3D). The card is the owner's picture.
- **Sounds:** none yet; the hooks are in [SOUNDS_TO_MAKE.md](SOUNDS_TO_MAKE.md).
- **Test:** `node tests/strider.test.mjs` (`ONLY=1` to `ONLY=6` for one part of it).

## The Springtail

A **ribbon loop** (one stroke: up from one foot, round, and down across itself: its round body and forked tail) brings a springtail (`CARDS.springtail`, 2026-12-21), but **only on mycelium**: grow a Foxfire Fungus first. Hold it, slide, let go: its tail snaps down on the ground and flings it, it curls into a ball in the air like a pill bug, and rolls there nearly twice as fast as a star. It does about half a star's damage and its cooldown is the shortest of all.

- **Special, and a Specimen** (the owner, 2026-12-30: "move the springtail to the special, not as a projectile, and then let's have the springtail be a specimen as well"). It goes in the special slots, never in the projectiles' (`LFSlots.CORE` doesn't list it), and its `type` is Specimen. It is still thrown. Being a specimen, a Croaker eats it, waiting or in the air, its health coming off the stomach (`frog.eatTail`, a switch), and a beam burns it as a specimen (`laser.kSpecimen`). A save that had it in the projectiles' slot gets a projectile back there, and the Springtail goes to a free special slot if there is one (`LFSlots.fill`).
- **Where it may stand:** `tailSpot` in `index.html`. Either side's mycelium will do, unless `own`; drawn just off it, it goes to the nearest of it (`snap`). Anywhere else nothing is spent, and the mycelium it could use lights up (`noMyc`). A springtail is at home in mycelium: the other side's neither wears it down nor slows it (`home`). The rest of its rules are the star's (`G.shots`, `el: 'springtail'`).
- **Bots** throw one only from mycelium on their own half, and a ranked bot that has it always has the fungus too (`js/core/matchmaking.js`).
- **How it looks:** the owner's own Meshy model, `source_assets/springtail/springtail.blend` (not in git), made light by `tools/blender/arena_models.py springtail`, then `node tools/arena3d/embed.mjs` and `node tools/arena3d/build.mjs`. `tools/arena3d/springtail.mjs` takes off its tail and feelers so they can move, and curls its body into a ball (`fold`); `tailLook` in `index.html` times it. The 2D picture: `tools/springtail/sprite.mjs`.
- **Sounds:** none yet; the hooks are in [SOUNDS_TO_MAKE.md](SOUNDS_TO_MAKE.md).
- **Test:** `node tests/springtail.test.mjs` (`ONLY=1` to `ONLY=6` for one part of it).

## The Disco Ball Refractor

A **triangle** sets down a ball of glass tiles (`CARDS.disco`, 2026-12-21). A laser beam that meets it comes out the other side as a rainbow, the way the beam was going: it reaches less far (`reach`, a share of the arena's length, up to `most`), but it is wide (`fan`, in degrees). Either side's ball spreads either side's beam. It works from being set down.

- **The rules** are in `index.html`: `beamPath` ends at a ball, `fanTrace` works out its fan and `fanBurn` its damage. The fan is a handful of rays (`rays`) that share the beam's damage, `power` times over, so up close all of it lands and further off only what reaches. The first thing in a ray's way stops it, so a wall leaves a gap behind it. Rays turn off mirrors, bend round an 8 Ball and go through any other disco ball without splitting again.
- **It wears** with the light that goes through it, as a mirror does (`laserK`), and anything thrown can break the other side's.
- **How it looks:** the owner's own Meshy ball, `source_assets/disco/disco.stl` (not in git), made light by `tools/blender/arena_models.py disco`; `tools/disco/tiles.py` reads off which of it is bar and which is tile (both into `source_assets/arena`, then `node tools/arena3d/embed.mjs`). An .stl has no paint, so its glass is made in `tools/arena3d/disco.mjs`, after the owner's picture, which is its card; the rainbow is the `fan` ribbon of `tools/arena3d/fx.mjs`. Build with `node tools/arena3d/build.mjs`, then `node tools/disco/sprite.mjs` for the 2D picture. The aim line shows the fan faintly.
- **Its sounds** are silent places till the owner's come (`SOUNDS_TO_MAKE.md`).
- **Test:** `node tests/disco.test.mjs`

## The Flaming Crayon

A **curly scribble** (two loops or more in a row, like joined-up e's) brings a crayon (`CARDS.crayon`, 2026-12-21). Hold it, slide, let go, and it scribbles its way to where you aimed, quick strokes from side to side, drawing a line of fire. The first thing it hits takes all of its damage, the next six tenths, the third six tenths of that, and then it is gone (`hits`, `fall`). If it hits nothing, the other player takes all of it.

- **The rules** are the star's (`G.shots`, `el: 'crayon'`, `d.hits` how many it has hit): `goesOn` and `waxOn` in `index.html`. It goes on through walls (`pierce`) and sets alight what it hits (`light`). **Water puts it out** (`douse`, `waxWet`; the owner, 2026-12-24): it ends in the first puddle it comes to, either side's, or on a Water Bear, which takes its hit first if it is theirs.
- **The scribble** is `wigAt` (`wide`: how far to each side, `wave`: how far there and back takes). In a duel only its aim and how far along it is are sent; each phone scribbles it there itself.
- **The line of fire** (`trail`, `trailT`, `trailR`, `burn`) is `G.blazes` with `line: 1`. It burns only the other player's things, unless `both` is on. Each phone draws its own.
- **How it looks:** the owner's own Meshy model, `source_assets/crayon/crayon.blend` (not in git), made light by `tools/blender/arena_models.py crayon`, then `node tools/arena3d/embed.mjs` and `node tools/arena3d/build.mjs`. The 2D picture: `tools/crayon/sprite.py`, then `tools/crayon/pack.py`, which also gives the owner's painting the room its card needs (`tools/cards/make.py`).
- **Its sounds** are silent places till the owner's come (`SOUNDS_TO_MAKE.md`).
- **Test:** `node tests/crayon.test.mjs`

## Card levels and rarities

Every construct has a rarity (the owner, 2026-12-18), and it decides the level the card starts at, how many levels an upgrade gives, and the colour of its frame:

| Rarity | Starts at level | An upgrade gives | Frame | Worth | Constructs today |
|---|---|---|---|---|---|
| Standard | 1 | 1 level | white | 1 | Salt Ninja Star, Silica Wall, Acid Crawler, Bouncy Bomb, Mirror, Water Bear, Lithium Battery, Molten Bunny, Disco Ball Refractor |
| Variant | 3 | 3 levels | blue: polished sapphire | 6 | Rubber Hand, Croaker, Foxfire Fungus, Sentient Slime, Springtail, Elytra Shield, Duplicator, Spore Strider, Thorn Bulb, Tide Wall, Cyber Piranhas |
| Prime | 7 | 5 levels | yellow: bright gold | 25 | Laser Cannon, Lightning Arc, Flaming Crayon, Mimic Octopus, Dimension Rift, Plasma Wall |
| Hyper | 10 | 10 levels | pink: cut crystal, lit from inside | 100 | Gravity 8 Ball, Tree Wall, Hazard Puffs |
| Secret | 10 | 10 levels | purple | 100 | Construct X, not out yet: its numbers are Hyper's until the owner decides |

**The card in that frame is the card, wherever it shows** (the owner, 2026-12-18): in the Lab and its preview, out of a case, crafted, in the Shop and its deals, in gifts, at your clearances and cooling down in a match. Never draw a construct's card any other way: `hexCard` in `index.html`, `cardIcon` (small) or `U.cdi` (`js/ui/common.js`). A blueprint or a locked card has no rarity colour yet; a crafted one takes it on as it is made. `node tests/card-everywhere.test.mjs` checks it.

**The rarer frames are more than a colour** (the owner, 2026-12-21: a Prime shouldn't feel like just a yellow card, nor a Hyper just pink). The colour still lies on the frame alone, never on the picture, and the frame's own bevel keeps its shape under it; each side of the hexagon is a facet lit from the top left. A Variant is polished sapphire, a Prime bright gold (never a dark one) with a glint in its top corner, and a Hyper a pink crystal cut in facets, with light coming through it: it glows and three stars glint on it. A shine runs over all three now and then, each card at its own moment; in a match, and with reduced motion, they keep still. It is the `.hx.rar.r-variant`, `r-prime` and `r-hyper` CSS in `index.html` (`rarKey` gives the class); the crystal and the stars are drawn by `tools/cards/crystal.py`. A Standard card's white frame is as it was. On a page of cards one frame shines at a time, every four seconds, and only while the page rests (`glint`, index.html): all of them moving at once had the iPhone repaint every frame of every screen, and each button waited (2026-12-22, tests/rarity).

**Every card ends at the frame's rounded corners.** The Salt Ninja Star, Silica Wall and Rubber Hand keep their original paintings (cards.json's `_keep`), but those were painted on a pointed hexagon whose tips showed past the frame; `tools/cards/round_kept.py` trims them to the frame's outline (from the untouched paintings in `source_assets/cards`, so running it again changes nothing), and `node tests/card-frame.test.mjs` checks that no card has a point. The cards that fly into the Lab (`js/ui/haul.js`) have the same rounded outline and frames.

It is all one table, `LFBalance.RARITIES` in `js/balance.js`; each construct's own is its `rarity` in `CONSTRUCTS`. `js/core/rarity.js` turns the table into rules.

- **A level is worth the same on any card.** So a Prime arrives as strong as level 7 makes it, and the almanac's numbers are level 1's. Only sizes, and how many things an 8 Ball can pull, count from the level the card starts at.
- **What an upgrade takes** goes up every time (`need`: 2, 4, 10, 20, 30...), the same for every rarity, counted from the level it starts at (the owner, 2026-12-22): a level 10 Hyper's first upgrade takes 2 cards. `worth` is how many Standard cards one of that rarity stands for: how much rarer it is, and what it costs. Its credits and its RP are those of all the levels it gives, added up. Made out of atoms, one more card of it takes `worth` recipes of atoms.
- **Cases give every rarity, so they rise together**: `LF_CONFIG.cases` says, for each case, how many of each rarity and how likely. A briefcase always holds a Variant, a toolbox always a Prime too, a crate several, and each is worth about three times the one before. A rarity you have nothing of yet is left out, and out of the odds too.
- **Hypers are the exception: as rare as Clash Royale's legendaries** (the owner, 2026-12-22). One briefcase in a hundred has one, one toolbox in twenty and one crate in five (until then 10%, 45% and every crate), and about one day in twenty has one among the daily deals (`deals.rare`). Over the whole climb that is about 11 Hyper cards out of cases instead of 58. So Hypers stay near level 10, where they start, for a long time: about 13 at Clearance 10, when the others are at 17 to 19. The Bad Pass still gives its 4 (1 on the free side), the owner's own numbers.
- **Your level is about the average level of your cards** (the owner, 2026-12-23: "so players aren't level 20 with like level 7 cards"). Upgrades earn the same RP as ever; `player.levelXp` and `levelXpStep` say how much a level takes, and were set so that the two climb together, to level 99, the top. Each construct adds RP of its own, so when some join, look at the level next to the cards in `node tools/progress-sim.mjs`; `tests/rarity.test.mjs` fails when they drift more than 3 levels apart. Levels come about half as often as before, so what each one brings (credits, cards, prices, health) was about doubled the same day, which leaves the climb itself as it was.
- **Credits grow with your level.** Every reward's credits are the number in `js/config.js`, and 1.8 times as much again for every level past the first (`player.payPerLevel`, `LFLevel.credits`): a win's 30 are 1,060 at level 20. What the Shop asks in credits grows too, by 60% a level (`player.costPerLevel`, `LFLevel.price`). Show and pay a reward through `LFProgress.pays`, a price through `LFProgress.price`. Only the credits bought with Platinum Credits stay as they are written, the same at every level.
- **Cards and atoms grow with your level too** (2026-12-18), by 9% a level (`player.cardsPerLevel`, `LFLevel.cards`): those in cases, daily deals, gifts and bundles of atoms. An upgrade takes more of them as you go, and while they stayed the same a briefcase came to a sixteenth of one late in the climb. An atom kit holds one more set of its atoms every five levels, at that many times its price (`player.kitLevels`, `LFProgress.kitMats`). Show a bundle through `LFRewards.atomsIn`.
- **Tuning**: `node tools/progress-sim.mjs` plays the whole climb, 60 players from the end of training to the last clearance, and prints every rarity's level, the credits, and how often credits were what held an upgrade back. Run it when the cases, the prices or the constructs change, and set `matchmaking.botLevels` by it. `node tools/case-worth.mjs` then says what each case is worth at every clearance: its cards as a share of their next upgrade, and how far Platinum Credits go in cases against in credits. `node tests/rarity.test.mjs` checks all of it.
- **Saves from before**: a card at a level its rarity doesn't have goes up to the next one it has. Nothing goes down.

### Making cards out of atoms

In a construct's own panel, with **Create** beside Upgrade (the owner, 2026-12-22: until then atoms filled in for missing cards by themselves in an upgrade, and nobody saw it happen). It had a tab of its own in the Laboratory, the Creation Lab, until 2026-12-29, when the owner took that out "for now".

- **The panel** shows what making it takes, −, + (held down, they run on) and Max, and Create. It starts at what the next upgrade is short of. What is made pours into the Laboratory (`LFUI.haul.deal`), and Upgrade beside it goes straight back.
- **One card takes** one recipe of a Standard construct, or as many as the rarity's `worth`. It costs no credits. Atoms a blueprint is still waiting for are kept back and not counted (`freeMats`).
- **A red dot** on the Laboratory's tile: your atoms can make what an upgrade is short of.
- **Dr. Sky** teaches it in training.
- In `index.html`: `mkUI`, `doCreate`, `create`. **Tests**: `node tests/creation.test.mjs`.

### Arranging the Lab

Hold a construct in the Lab and it comes up under your finger. Carried over a slot that takes it, it goes in there (`js/core/slots.js`; from slot to slot, the two change places). Carried over another construct of its line (on the Special screen, of its honeycomb), the two change places, and letting go keeps it so. Locked ones can be swapped with as well. A tap still opens the card, near the top or the bottom the list scrolls on by itself, and during training, while something is pointed at, nothing can be moved. The order is saved as `ob.comb` (every construct, in one list for both screens), and a construct that is new since then comes after the others (`combSlots` and `AR` in `index.html`, `tests/lab-order.test.mjs`).

## The Tree Wall

A Hyper Structure (2026-12-19, the owner's design and painting), opened at Clearance 7. A zigzag, like treetops, plants a sapling, and it is an investment: worth little at first, and the best wall there is if it is kept alive. Its numbers are in `js/balance.js`, like every construct's.

- **Growing:** a sapling is narrower and weaker than a Silica Wall. Over 18 seconds its health goes up and it spreads to both sides until it is wider than one, and from then on it heals all the time. Something in its way, or the arena's side, and it spreads the other way. It has one health bar, against what it has when mature: a sapling's is low, and fills as it grows. A side can have several at once (the owner, 2026-12-22), as fast as the cooldown gives them, and the bot plants more too; `many` off is one a side again.
- **Water** touching it (a puddle, or a Water Bear on it or right beside it, anyone's) makes it grow and heal faster, and puts it out sooner.
- **Fire** (any bomb going off on it or close by, a laser's beam) burns it, and while it burns it neither grows nor heals. That fire goes out after 6 seconds (`burnsAny` makes it burn on); a Hazard Puff's burns until the tree is down or water puts it out (`burns`). A card with fire of its own only has to call `treeFire(w, own, by)` in `index.html` for a wall `w` where `isTree(w)`.
- **Acid** on it takes its health faster than it can heal, and no tree can be planted in acid, anyone's (2026-12-20): nothing comes up, and the card isn't spent (`PLANTS`, `sourFor`; the setting `inAcid` allows it again). Since 2026-12-22 acid melts it at once, as it does every construct (`melts` off: the slow way).
- **Nothing stands in acid** (the owner, 2026-12-22). Whatever stands or waits in a live pool, anyone's, or is set down in one, is eaten away in `meltT` seconds (`acidStep`): no blast, no spill, no shock. What is flying, walking or rolling goes through; a shield takes it for what it covers. `meltAll` on the Acid Crawler turns it off (only walls then).
- **The other side's 8 Ball** drags it in like a wall, roots and all. Nothing else moves it.
- **An Acid Crawler** eats it from end to end, which takes longer the more of it there is. Killed before it is done, what it ate grows back.
- **Code:** it is a wall in `walls` whose `el` is `'tree'`, so everything that meets a wall meets it. Its rules are by `treeStep` in `index.html`; the 3D tree is `tools/arena3d/tree.mjs`.
- **Its look** is the owner's Meshy model, six ages of one braided row of trees (`source_assets/tree_wall/braided_forest.blend`, not in git). As it grows it turns into the next age from its roots up. The model came flat behind, so the game gives every trunk a round back of its own, and the crowns their leaves. To build it again from the model:
  1. `/Applications/Blender.app/Contents/MacOS/Blender -b --factory-startup --python tools/tree/stages.py -- source_assets/tree_wall/braided_forest.blend <a folder>` takes the six apart, opens their flat backs and makes them light (two minutes).
  2. `python3 tools/tree/pack.py <that folder>` (Pillow and numpy) paints them after the card's painting and packs them.
  3. `node tools/arena3d/embed.mjs`, then `node tools/arena3d/build.mjs` if `tree.mjs` changed, then `node tools/tree/sprite.mjs` for its picture in the Lab.
- **In a duel** the host grows it and sends its width, growth and fire (`tw` in the snapshot).
- **Tests:** `node tests/tree-wall.test.mjs`.

## The Shop

Open once training is done. From the top: the **Bad Pass**, the two crate bundles for money (each with credits to upgrade with), the **Daily Deals**, the three **keepers' shops**, the cases, atoms, credits and Platinum Credits.

Everything stands on one dark concrete floor with a magenta light behind it, after the owner's floor and concept pictures (`source_assets/shop/floor`, not in git). There are no cards round things: each has its own shade and reflection, so it belongs to whatever floor is behind it, and its price is a key under it. The keys: **violet** costs credits, **pink** costs Platinum Credits, **lime** is free or real money, dark means claimed, locked or not now.

- **Cards and atoms.** An upgrade takes a number of that construct's own cards, and credits. Atoms make more cards, in its own panel (below), and never stand in for them by themselves (the owner, 2026-12-22). Training still crafts from blueprints.
- **Cases cost Platinum Credits, never credits** (`pay: 'bucks'` in `LF_CONFIG.shop`). 50 for a Small Case, 125 for a Large one, 250 for an Advanced one (since 2026-12-21). Advanced Cases are also sold for money, two for $3.99 and three for $4.99 (`LF_CONFIG.packs`), now only a little cheaper than with Platinum Credits: `node tests/rarity.test.mjs` prints by how much. They give construct cards by rarity, some atoms and credits, and now and then Platinum Credits: `LF_CONFIG.cases` in `js/config.js`, rolled by `js/core/rewards.js`. Set on 2026-12-18 after how Clash Royale does it: a case is sized by what it does for your next upgrade (a usual briefcase a sixth of one at the very least, a toolbox half, a crate one and a half), never by a number of cards, and Platinum Credits go at least as far in a case as in credits. The kits are dearer per card than the daily deals, which are the bargain and run out.
- **Tapping something shows its picture, how many of it, and its price**, nothing else: no name, no list (the owner, 2026-12-17). The X or a tap outside puts it away. What sells a case, here and on the Bad Pass, has a small **i** opposite the X: it shows the odds where the picture was (`U.odds` in `js/ui/common.js`, from `LFRewards.caseOdds`: each rarity, the atoms, the credits at your level, the Platinum Credits, and something to wear or do from `looks.chance`, for what you have), because the App Store's rule 3.1.1 asks for them to be shown before a paid case is bought. Keep it on anything new that sells cases.
- **A case opens the moment it is bought**, with nothing asked and nothing kept for later (`U.openCases` in `js/ui/common.js`); the cases of a bundle open one after another, once the credits that come with it have fallen into your balance (`landed` in `js/ui/shop.js`). Any that are left (a parent approved the purchase later, or the app was closed between two) open by themselves the next time you are on a menu, all of a kind in one go (`U.openLeft`).
- **Daily Deals**: six, new at midnight on the phone's own clock, each sold once. The first is free (a dot on the Shop's button says so); then cards for constructs you own (the Lab's own cards), as many as are worth 5 to 40 Standard ones, the last two at a lower price. Never a case. `LF_CONFIG.deals`, `js/core/deals.js`, saved as `pro.deals`.
- **The Bad Pass's offer**: its art is `media/badpass/offer.webp`, and the numbers under it are what the pass pays at your level (`LFPass.gives`), so they follow `LF_CONFIG.pass` by themselves. The art is put together from layers by `tools/bad_pass/offer.py` (its header says how): the vault, the heaps and the cards (`offer_scene.py`, Blender), the suit and its arena (`offer.mjs`, taken from the game). To show something new from the pass there, add a see-through picture of it and one `lay(...)` line.
- **The keepers** (the owner's sketch, 2026-12-21): **Beau's Boutique** (robot suits, Title Cards), **Dizzy's DJ Shop** (records, dances, victories, entrances) and **Brick 'Em & Sons** (things for your lab). Each has six things, new at midnight, for Platinum Credits, first the ones you don't have.
  - `LF_CONFIG.keepers` says what stands in each place on their shelves and what lab items cost; a look costs what it costs in Customize (`LF_CONFIG.looks.prices`). `js/core/racks.js` picks the day's things (saved in `pro.racks`) and sells them.
  - A new dance, record, suit or lab item is for sale by itself; it only needs its picture in `media/shop/goods` (`tools/shop/goods.mjs` for what a robot does, `goods.py` for the rest; a record and a suit need none). `tests/shop-keepers.test.mjs` fails until it has one.
  - The signs, shelves and keepers are rendered in Blender: `tools/shop/keepers.mjs` takes the robots out of the game, moving; `keepers.py` dresses them, builds each shop and renders it; `keepers_pack.py` packs it into `media/shop/k-*.webp`. A keeper moves only while you can see them.
- **Screen**: `js/ui/shop.js`, `css/shop.css` (its look is `.dusk`, on the page and on its sheets), on the bones it shares with the Social tab, `css/steel.css` (pages, keys, sheets). Those class names only count inside `.stl` (a page), `.shsh` (a sheet) or `.stx` (anything else made of it).
- **Credits** are the owner's heavy rose gold bar (the code and the save call them `coins`). `tools/blender/credit_plate.py` makes the bar from the owner's model (its header says how) and renders the icon and the spin, which `tools/credit_embed.py` puts in the page; the Shop's and the Bad Pass's pictures use the same bar.
- **Platinum Credits** are the premium currency (in December 2026 they were U-Bucks, then Stars). Their name is in one place, `LF_CONFIG.premium`. The code, the save and the App Store's product ids still call them `bucks`, so balances carried over. They are the credit's own bar in white platinum: `tools/blender/credit_plate.py` renders both, `tools/credit_embed.py` puts them in the page (`#i-coin`, `#i-bucks`, and their spins), and `tools/shop/art.py`, `tools/shop/nav_case.py` and `tools/bad_pass/screen.py` use the same models.
- **Platinum Credits buy credits**, never the other way round (`LF_CONFIG.exchange`): 50 buy 2,500, 250 buy 13,750 and 500 buy 30,000, the same at every level (the owner's rate, 2026-12-18; the bigger ones give 10% and 20% more for their price).
- **The Platinum Credits packs** are six lines in `LF_CONFIG.packs` (`js/config.js`), each with its App Store product, name, amount (`bucks`), US price and picture together. They are consumables:

  | Pack | Amount | US price | Product id | Picture (`media/shop`, 360 × 420, see-through) |
  | --- | --- | --- | --- | --- |
  | Stack | 100 | $0.99 | `com.joshuaneely.labfighters.bucks.small` | `pc-stack.webp` |
  | Sample Rack | 350 | $2.99 | `com.joshuaneely.labfighters.bucks.smallplus` | `pc-rack.webp` |
  | Specimen Tray | 650 | $4.99 | `com.joshuaneely.labfighters.bucks.medium` | `pc-tray.webp` |
  | Containment Case | 1,400 | $9.99 | `com.joshuaneely.labfighters.bucks.large` | `pc-case.webp` |
  | Cargo Pallet | 3,000 | $19.99 | `com.joshuaneely.labfighters.bucks.xlarge` | `pc-pallet.webp` |
  | Lab Vault | 8,000 | $49.99 | `com.joshuaneely.labfighters.bucks.xxlarge` | `pc-vault.webp` |

  The price on the key is always the App Store's own, in the player's currency; the config's is for developer tools. They stand three to a row, two where the screen is narrower than 360 or the prices are long. A pack the App Store doesn't sell says Soon. `js/core/store.js` sells one thing at a time and hands each transaction out once (`LFProgress.grantPack`, `pro.iap`), however often and by whichever way the App Store delivers it. StoreKit checks the signature on the phone; no server of ours checks a purchase. Their pictures are `tools/shop/packs.py` (the vault's bars really fall: a physics simulation), then `floor_pack.py`.
- **How bright a thing is** is the `k` it is put together with in `tools/shop/floor_pack.py` (`lit`): it lights the thing alone, not its shade or the floor, so a brighter picture needs no new render.
- **A construct's card in the Daily Deals** stands on the floor on its point, in its rarity's light, with its reflection under it (`.crd` in `css/shop.css`, `card()` in `js/ui/shop.js`).
- **Its pictures** (`media/shop`) are rendered in Blender, headless, never drawn: `tools/shop/floor.py` makes them (each thing alone, plus what it does to the floor) and `tools/shop/floor_pack.py` puts them together with the owner's concrete; the Social tab's are the same way, `tools/shop/social.py`. What they are all made with is `tools/shop/art.py`. Each says how to run it. To use a picture of your own instead, save it over the one there and raise `PV` in `js/ui/shop.js` (or its `?v=` in `css/shop.css`).
- **Test**: `node tests/shop-store.test.mjs`, and the rules in `node tests/core.test.mjs`.

## Opening a case

The case stands on a platform in the lab at night, in 3D and lit: the briefcase (small), the toolbox (large) or the crate (advanced). It drops in, strains, and bursts open; then what it held comes up in beats: the credits, **every atom together**, something to wear, do or play (below), Platinum Credits, and then each construct's cards with their rarity and how far they take it to its next level, **the rarest last**. Never a dance or a colour at the end: after a build-up it let people down (the owner, 2026-12-19). The case strains again before what is rare (Prime and up, a new card, Platinum Credits), longest before the last of it, and never before something to wear. A tap skips to the next beat. At the end everything stands together over Collect.

### Atoms

An atom is drawn live (`js/ui/atoms.js`, since 2026-12-22): a nucleus of its own glowing beads in moving plasma, with electrons streaking round it, a look for each of the nine elements (`LOOKS`). One loop at about 40 pictures a second draws only the ones on the screen, and they stand still for whoever asked for less motion. `LFAtoms.draw` puts one on any canvas (the pile in `js/ui/haul.js`). The rendered Meshy sheets they replaced are in git's history.

### Something to wear, do or play

Everyone starts with one of each: the white robot, the Flex, Noxinity, the Concrete Title Card, the Guard entrance and the Showoff victory. The other colours, dances, records, Title Cards, entrances and victories come out of cases, whichever way you got the case. (Not the colours of the clearances or the Bad Pass, nor Customize Lab.)

- **The first three are certain**: you choose a colour from Dr. Sky in training (*The training*, above), and a new player's first two cases give a dance and a record. After that it is luck: 20% of small cases, 35% of large, 60% of advanced (first guesses). Never one you have, and a kind you have won nothing of yet comes before a second of another.
- **To change it**: `looks` in `js/config.js`: what everyone has (`base`), what cases give (`pool`), the first ones (`first`) and how often (`chance`). A new dance, song or colour needs its id in the pool, and that is all. The rules are `js/core/looks.js`.
- **In the film** it comes after the atoms, before the cards: your own robot, live, in the new colour or doing the dance (`js/ui/looks.js`); a Title Card with your robot in front; or the record, turning, with the song playing until you collect.
- **In Customize** what you haven't won is there with a padlock and a case on it. A tap tries it on, and Platinum Credits buy it (*Customize*, below: `looks.prices`). A number on the spray can, a dot on a tab and New! on the thing itself show what you won and haven't looked at yet.
- **Someone who played before this (2026-12-18)** keeps everything they had. To see it as a new player does, without playing training again: Developer tools, *Looks: start over*.
- **Bots** wear and play whatever they like.
- **Test**: `node tests/looks.test.mjs [folder for pictures]`.

### Getting credits

Wherever credits are won (a case, the daily gift, your Chemical X, the Bad Pass, the Shop, training), they fall: one solid plate of rose gold for each credit, up to 100 at once, onto a floor you can't see, every blow heard and felt. Then a light passes over the heap and it flies into your balance. A tap hurries them, and the next one skips the rest and goes on to whatever is next, your balance right at once (the owner, 2026-12-19). Not after a match: there the number only counts up (the owner, 2026-12-17). How they fall is `js/core/heap.js`, how they look `js/ui/credits-gl.js`, and the timing and sound `js/ui/credits.js`. Every blow you hear is the owner's one click, made into 23 hits by `tools/credit_clicks.py`: the recording and nothing else, at its own pitch. They differ by how hard they land and how they overlap. They ring rather than thud (the owner, 2026-12-21: "they sound like duds"): `CC_LEFT` and `CC_OUT` in that tool say how much of the recording's own ring is left, `ROOM` in `js/ui/credits.js` how much echo goes round it; in a downpour each is let go sooner, or they would ring on as one long note. The plates have a clear gloss over the metal and a lamp that puts a bright line across each one lying flat, and the page behind them stays bright (`.ct-bg` in `css/credits.css`). A phone set to less motion, or one that can't draw them, gets the small credits flying to the balance, or just the new number. Out of a case they land on your balance too, which comes in at the top of the film as they fall.

- **The film** is in `index.html` (`KIT`, `KT`, `KQ`, `kitBeats`): every moment follows from the seconds since it began, so it is smooth whatever the phone's frame rate, and the tests step through it.
- **The 3D** is `tools/arena3d/kit.mjs`, built into `js/arena3d.js`. Its models are `js/case-models.js` (about 4 MB, fetched the first time a case may be opened): `tools/blender/case_glb.py` bakes each one from the owner's Meshy model, and `node tools/arena3d/embed.mjs <folder> --cases` packs them.
- **There is only this one.** The stage is put away 25 s after an opening and made again for the next; if the phone takes its graphics back halfway, it is made again and the case goes on from where it was. Where no 3D can be had at all there is no case, only the light and what was in it.
- **Test**: `node tests/chest-reveal.test.mjs [folder for pictures]`.

### Collecting

Whatever you get goes where it is kept, and you see it go (the owner, 2026-12-19): buy 40 Bouncy Bombs and 40 cards pour down onto a pile as the number climbs to ×40, then fly into the Laboratory one by one while it counts them in. All of it is `js/ui/haul.js`, drawn on one canvas, and it starts after the save has everything: ending it early loses nothing.

- **Bought or handed over** (the Shop's deals, atom packs): `LFUI.haul.deal(things, done)`. They come down in front of you first. A tap hurries them, the next skips the rest. Atoms come all kinds at once. They make no sound: the purchase sound plays alone, and a claim is only its click (the owner, 2026-12-17). You feel them land instead.
- **In front of you already** (Collect after a case, a gift, a new clearance's cards, Later on something new in the Bad Pass): `LFUI.haul.send(things, done)`. Each goes straight from where it stands, and it holds nothing up.
- **Where things go**: cards, blueprints and atoms to the Laboratory's tile on the menu's bar, an arena to the Sandbox's, something to wear or do to the spray can on Home. Where that can't be seen (over the Bad Pass, the clearances, between two cases) a tile of its own comes up. Credits and Platinum Credits go to their balance, and `LFUI.haul.purse()` brings one in where there is none.
- **More than 48**: 48 are drawn and the numbers still count every one. On a phone set to less motion, or too slow for it, they are simply yours. Not after a match, like the credits.
- **Sounds**: out of a case, the case's own tick, landing and whoosh. It has no recording of its own yet.
- **Test**: `node tests/collect.test.mjs [folder for pictures]`.

## The Lab Assistant

The owner's Meshy robot hovers beside the player's robot on Home and throws a hologram that runs like a sports broadcast: the **leaderboard** for nine seconds, then two **top plays**, then the leaderboard again. It appears once training is done.

- **The leaderboard** is the players with the most Chemical X, from the accounts server (`/account/top`, see "Accounts"). Your line is lit; if you aren't among the best four, the fifth line is yours with your place. The last one seen is kept (`lf_top`), so it is there at once. With no leaderboard to show (no connection, or nobody on it yet) only the plays run.
- **The top plays** are real plays from the game, filmed as holograms and cut like an action film (the owner, 2026-12-21): a hero shot, a camera chasing what flies, a speed ramp into slow motion at the hit with a shake and a flash, the hit again from another side (the REPLAY, always last), motion blur: `media/highlights`, listed in `js/highlights.js`. `node tools/highlights/film.mjs [id ...]` films them again (headless, about 3 minutes for all six; needs ffmpeg); each is scripted in `tools/highlights/plays.mjs`, with the camera moves in `tools/highlights/camera.mjs` (`--probe` prints where everything goes, to aim them by). Film a card's play again when the card changes. A phone that won't start a video by itself (Low Power Mode, less motion) gets its still picture. The video is let go for a match.
- **How long each is up**: `LF_CONFIG.assistant`.
- **Tap the panel** to go over to the other one. **Tap the robot** to fold the hologram away or open it again (kept in `lf_assistant`).
- **FIGHT**: the hologram folds and the robot darts off to the right before anything comes down over the player's robot. It flies back in when Home is free again. It watches for the search's layer (`#mm`) by itself, so nothing else has to call it.
- **Code**: `js/ui/assistant.js`, `css/assistant.css`. Its face and everything on the hologram are live.
- **Art**: `media/assistant`, rendered in Blender by `tools/lab_assistant` (each script says how to run it) from `source_assets/lab_assistant`; `glass.py` then clears the lines the first design had on the glass. It is in the home painting's perspective: a new painting means setting its camera in `scene.py` and `assistant.js`, and rendering again.
- **Test**: `node tests/lab-assistant.test.mjs`.

## News and Settings

Two keys at the top right of Home, under the bar and level with the researcher badge (`#homeKeys`, `js/ui/news.js`, `css/homekeys.css`, `css/news.css`).

- **News** lists what is new, the events and the offers. A light stays on the key until the player has looked (`lf_news`). **To add news**, put an entry first in `LF_CONFIG.news` (`js/config.js`): an `id` of its own, a `tag` (`new`, `event` or `offer`), a `name`, and either `card` (a construct: its card is shown and opened), or `pic` (a picture) with `to` (the page it opens) or `look` (the tab of Customize it opens). Take it out once it is over.
- **Settings** has the sound and the account. Both are still on the profile too.
- **Test**: `node tests/home-keys.test.mjs [folder for pictures]`.

## The Bad Pass

The game's battle pass is called the Bad Pass. On Home a long rubber arm comes down out of the top left corner, dips, humps up and drops into its hand, which holds the gold pass up beside the Lab Assistant. It is a button: a tap thrusts it at you and opens the pass's own screen, where the same hand comes down from the top. A number on its corner counts the rewards waiting. It appears once training is done.

- **The pass**: 30 tiers, each with a free reward and a Bad one. It runs on **Chemical X**, the liquid in your flask on Home: what a win against a player puts in the flask (30, `LF_CONFIG.rating.win`) goes into the pass too, and 50 of it fill a tier. A loss takes some out of the flask, never out of the pass. You start on tier 1. The liquid is always your lab clearance's colour, as in the flask.
- **Platinum Credits** do two things on it. They unlock the Bad lane (300), which then counts for the tiers you already passed too; and they fill the tier you are on (30 for a whole one, less the fuller it is): the pink key at the end of the bar. Both ask first: what you get, its price, and an X. Rewards are credits, Platinum Credits, construct cards of all four rarities, and the Quantum Graffiti suit (tier 1), which Customize sells only as the pass itself once you have reached its tier. Splat, Rubber and Chrome were on it until 2026-12-21; the Shop sells them now, and whoever won one keeps it.
- **The gift for buying it** is tier 1's Bad reward, the Quantum Graffiti suit with the arena that comes with it. The screen hands both over the moment the pass is yours, the suit first, each with a button to put it on. Someone who claimed tier 1 when it held the Rubber robot has it waiting there. A colour you already have counts as claimed.
- **The numbers** are all in `LF_CONFIG.pass` (`js/config.js`), the liquid's name in `LF_CONFIG.chemical`. The owner's (2026-12-21): the pass pays 50,000 credits and 6,000 more for every level you have, 500 Platinum Credits and 25 more a level, 200 Standard, 100 Variant, 30 Prime and 4 Hyper cards, and the suit; the free side about a third of that (`bad` and `free`). A tier only names what it gives; its share is worked out, so the tiers always add up to the whole (`LFPass.reward`, `gives`). Cards are of a construct you have. Change its `id` for a new pass, and everyone starts again at tier 1; nothing ends by itself.
- **Rules**: `js/core/pass.js` (the record is `pro.pass`; one from before Chemical X keeps its tier), through `LFProgress.claimPass`, `buyPass` and `fillPass`, which save before anything is shown. `LFRanked.settle` fills it, once per match. You see it back on Home: as the barrel leaves the flask its last drops jump into the pass's own bar, which comes out under the gold pass and fills, tier by tier (`js/ui/passfill.js`, `css/passfill.css`; `node tests/pass-fill.test.mjs`).
- **Screen**: `js/ui/badpass.js`, `css/badpass.css`. It has the whole screen: the bottom bar slides away while it is open (`#shell.passm`). Since 2027-01-01 it is made of the rest of the app, so it looks like one with it: the top bar's glass for your balances, the Shop's floor, keys and sheets (`.stx.dusk`, `.shsh.dusk`), the Lab's columns and the dark steel and glass of Home's flask. Gold is only for the Bad lane and the words Bad Pass.
  - From the top: the key art with the hand and the pass over it; the bar (your tier, Chemical X, the next tier and what filling the rest costs); the two columns, **Free** and the Bad one, whose head is the pink **Unlock** key until it is yours; the tiers, whose floor lights up as you reach them, with one glass tube between the columns that fills that far; and the foot, which looks ahead to the next big tier (every `LF_CONFIG.pass.big`).
  - It opens with the next tier whole above the foot and a whole tier at the top of the list (`open`).
  - Every size on a tier is a number of `--k`, one pixel of a phone 393 wide, so it shrinks on a small phone and grows on an iPad by itself. The list has no filters and nothing that moves by itself, so it scrolls smoothly on an iPhone.
  - Home's small bar (`css/passfill.css`) is a copy of the pass's bar: change both.
- **Its pictures** (`media/badpass/`) are rendered in Blender, headless: `node tools/bad_pass/robots.mjs` poses the game's own robots in the pass's colours, `tools/bad_pass/screen.py` renders the glass and the padlock and `tools/bad_pass/screen_pack.py` makes the game's files of them. The key art (`hero`) is made with the Shop's offer by `tools/bad_pass/offer.py`, from the same layers and the `wide` vault of `offer_scene.py`. `tools/bad_pass/lanes.py` makes a tier's floor from the Shop's, with its lights on and off. The arena's picture is cut out of a battle screenshot by `tools/bad_pass/arena_pic.py`. Run them again after changing a colour with `pass: true` in `LF_CONFIG.skins`, and raise `?v=` in `PICS` (`js/ui/badpass.js`) and in the stylesheet.
- **The Quantum Graffiti suit** (`finish: 'graffiti'`) is more than a colour: painted ripstop cloth, a hard helmet wound in one swirl of colour, rubber gloves and boots, and steel armour and black goggles that are real pieces put on over the robot. Every four seconds a wave runs up it from the boots and lifts the paint off as spray, which rolls along, hangs and lies down again; a little is always floating off the top of it. Its numbers are `BURST` in `js/avatar.js`. With reduced motion the spray hangs still.
  - It is all made by one script, headless, into `js/bot-graffiti.js` (fetched only when somebody wears it): `node tools/quantum_graffiti/mesh.mjs <dir>`, then `python tools/quantum_graffiti/suit.py <dir>` (numpy, scipy, pillow; two to three minutes). `design.py` is what is painted where, `swirl.py` the airbrush on its helmet and shoulders, `gear.py` the armour and the goggles. Then `node tools/quantum_graffiti/stills.mjs` for its two still pictures. Raise `?v=` for `bot-graffiti.js` in `js/avatar.js`.
  - The 3D arena draws the same suit, armour and spray (`wear` in `tools/arena3d/arena3d.mjs`). Its test is `node tests/graffiti.test.mjs`.
- **Developer tools**: +30 Chemical X, +5 tiers and Reset pass are on the DEV sheet.

The hand:

- **Idle**: it sways, drums its fingers and turns the pass to the light. The arm is bent afresh each frame along a chain of springs, so whatever the hand does runs back along it. Its path is `PATH` in `tools/bad_pass/bake.py`; where the pass sits and how big it is are `AT` and `SIZE` in `js/ui/pass.js`.
- **FIGHT**: it is snapped back off the screen before the tube comes down, and stretches in again when Home is free. It watches for that by itself, so nothing else has to call it.
- **Code**: `js/ui/pass.js`, `css/pass.css`. It is live WebGL on its own small canvas. `js/pass-model.js` (the hand, the pass's face and the light) is made by the tools below and fetched the first time Home is the player's.
- **Art**: the owner's Meshy model, `source_assets/bad_pass/golden-grip-badge.blend`. `sh tools/bad_pass/make.sh source_assets/bad_pass` makes `js/pass-model.js` from it, headless. It straightens the pass, rebuilds its base in line with its crown, tucks the side of the hand in behind it (`OLD` and `NEW` in `bake.py`; the model's was a ring that ran into the little finger), gives it a real arm and cuts the words into the gold (`engrave.py`; they are set in `pack.py`: BAD PASS, and UNLOCKED for a moment when it's bought). The words are a picture of plain heavy lettering, not Drip.
- **Tests**: `node tests/bad-pass.test.mjs` (the hand on Home), `node tests/bad-pass-screen.test.mjs` (the rules and the screen).

## The clearances screen

Nine low, wide glass tanks in one column (the owner, 2026-12-21: the first ones were too tall), one for each clearance to come, from Chain Reaction at the bottom to Construct X at the top. Each says its clearance, whether you have it, the cards it opens and the credits it pays. One glass pipe winds up from each tank to the next, back and forth, full of your Chemical X, in your clearance's colour. Every reward stands over the pipe at its mark, at most three to a run. Where the pipe goes into the foot of a tank, that clearance is yours.

Every reward your Chemical X earns stands over its mark on the pipe, just its item: ticked once you have it, with Claim on it when you have reached it, the next one outlined. Claimed, credits fall into your balance, and atoms and cases open on the spot. What the rewards are: `LF_CONFIG.labs` and `js/core/milestones.js`.

- **To open it**: tap the flask on Home (`js/ui/ranktube.js`), or DEV → **Clearances**. On the website, `?dev=1&exhibits` in the address opens it at once. In the iPhone app, five quick taps in the top left corner turn DEV on (and off again).
- **What it does**: it opens where you are, or at the lowest reward you can claim. The liquid rises to what you have from where you last saw it (from nothing, the first time after the game is started) and settles. Past the last tank it stands at its top, and the number goes on. In Chain Reaction the Rubber Hand throws the Bouncy Bomb, the battle's own model with its own paint (the owner, 2026-12-21: never make another), in a loop of 6.5 seconds: off the wall, SPLAT on the front glass, down it slowly, peeling off, onto the floor, and one hop back into the hand (`catch.mjs`; its moments are `T`). In Construct X a mass of black liquid hangs in the air and never keeps a shape (`mystery.mjs`). The others wait for their exhibits, a pedestal turning for each thing in them and a light passing over the glass. A case whose glass is off the screen stands still.
- **The cases**: `LF_CONFIG.exhibits` (`js/config.js`): which clearance each is, what plays in it and what is sprayed on its back wall. Names, amounts and cards are in `LF_CONFIG.labs`.
- **The page**: `js/ui/exhibits.js`, `css/exhibits.css`: the header, the column, the names, cards and rewards, which way the pipe runs (`measure()`: `TALL` is how tall a tank is for its width, `ROW` how many rewards stand over one run), how the liquid rises. The lettering is the reference picture's clean sans, not the game's Exo.
- **The 3D**: `tools/arena3d/cases/`, built into `js/arena3d.js` by `node tools/arena3d/build.mjs`. `index.mjs` draws all of it on one canvas as tall as the column, which scrolls with the page (never over 8192 px: the taller the column, the less sharp it is drawn). `case.mjs` is a case, `pipette.mjs` the pipe, `bomb.mjs` how the battle's bomb is squashed (it keeps its volume: thinner is wider), `paint.mjs` the steel, the lab behind and the spray tags.
- **A new exhibit for a case**:
  1. Write a file like `catch.mjs`: a function that returns `{group, loop, at(t), drop()}`, with everything in it placed from `t`, the seconds into its loop.
  2. Name it in `EXHIBITS` in `index.mjs`.
  3. Put that name on the case in `LF_CONFIG.exhibits`.
  4. Run the build, and raise the `?v=` on `js/arena3d.js` and `js/config.js` in `index.html`.
- **The models**: the bomb is the battle's own (`js/arena-models.js`), untouched; a smooth skin with the same picture lies just under it, as its patches have hairline gaps that show up close. The hand is the owner's same Meshy Rubber Hand, cut finer so each finger can bend (`js/case-hand.js`, made by `tools/blender/case_hand.py`, which says how to run it).
- **Shadows** in the cases are compared in the shader (`index.mjs`): WebKit drew the hand dull, all in shadow, with three's usual kind.
- **Tests**: `node tests/exhibits.test.mjs`.

## Customize: the robot arms on Home

A robot arm holding a spray can reaches in from the right of Home. It is a button. Tapped, it pulls back out, the floor opens behind the platform, two pods come up and two robot arms unfold out of them, behind the player. Then the panel, a lab console, swings up on its hinge and locks: **Colour, Music, Card, Entrance, Victory, Dance** (the last three in the order a match shows them). These are the choices the profile used to hold, plus the song you bring to your matches. Picks are kept the moment they are tapped, and the hands act each one out. Done runs it all backwards.

- **A colour**: the right hand holds a silver can, which takes the colour you picked. It sprays the robot from head to foot as it turns, the cloud covers it, and when it settles the new paint is there. Half old, half new is one robot drawn twice, cut along an uneven, wet edge (`front` in `js/ui/station-gl.js`). Picking another colour halfway through starts again with that one. However often you tap, the turn ends facing you (`facing`), and a spraying cut short leaves nothing half done (`dry`).
- **How the can is held**: in the palm, three fingers closed round it, the first finger on its button. The numbers (`GRIP`, `HANDS.can` and `HANDS.press` in `js/ui/station-rig.js`) are worked out on the models themselves by `tools/station_grip.mjs`: run it to see how far each finger is from the can, and run it with `solve` after changing the can, the hand or how the can lies. A move says where the can should be and where it sprays (`hold`), and the wrist follows from that.
- **How the hands move**: each move eases over from the last one (`go`), the joints have some weight, and the hand trails a little and settles (`drag`). A pose is best given by where the palm or the fingertips go (`put`), not the wrist.
- **In a hurry** (the owner, 2026-12-19): tapping anywhere while it all comes in hurries it (3.2 times as fast, `HURRY`), and the next tap cuts straight to the finished panel. The panel then takes no taps for a third of a second (`DEAF`), so that one too many picks nothing. On a phone still getting the arms ready the panel comes first and the arms follow.
- **Left alone**: the arm on Home shakes its can every 45 to 75 seconds (`SHAKE` in `js/ui/station.js`), and in Customize about one fidget in eight is a shake (`fid`). More often than that gets on your nerves.
- **The others**: the left hand snaps along to a dance, both arms move to a song (which plays, from its drop), they raise the Title Card behind the robot, and cheer a victory. What each does is in `ACTS` in `js/ui/station.js`; when things happen on the way in is `T`, and the spray's timing is `DUR`.
- **A victory's film**: hold its card and the film plays, worn or not, locked or not (`HOLD` in `js/ui/station.js`). A tap puts it on or takes it off; on one you haven't got, a tap plays its film too.
- **What you haven't got** (the owner, 2026-12-21): a tap tries it on as if it were yours: the dance is danced, the record plays, the colour is sprayed on. A pink key with its price in Platinum Credits comes up beside Done, and what you have at the top of the screen. The key buys it and it stays on, with nothing asked in between. Something of yours, another tab or Done, and it is off again (a colour runs off the robot, `wash`). With too few Platinum Credits the price is red, and takes you to where they are sold.
  - **Prices**: `looks.prices` in `js/config.js`, by kind; `any` is what one costs that isn't named, so a new dance or song is for sale by itself. The first ones run from 100 (a wave) to 800, and are guesses. `LFProgress.lookOffer(kind, id)` says what it costs you, `buyLook` buys it.
  - **Everything is for sale** but the Developer suit, the clearances' colours included. A Bad Pass colour on a tier you have reached (Quantum Graffiti is on the first) opens the pass's own offer instead, which costs less and hands it over at once; one that waits for you there says Claim.
  - **Test**: `node tests/look-prices.test.mjs [folder for pictures]`.
- **Your song**: `LFProgress.setSong(id)`, kept as `song` in the profile; empty is Shuffle, any of yours. `myPick()` in `index.html` brings it to a match.
- **The panel's pictures are your own robot**: in each colour, and in your colour at each dance, entrance and victory. They are drawn when the tab opens, by the same graphics as the robot on the platform (`portraits` in `js/ui/station-gl.js`, `portrait` in `js/ui/station.js`), so a new skin, dance or entrance gets its picture by itself. A new victory film can name its pose in `FILMPOSE`. `frame` picks the camera: the whole robot, boots too, from where you see its face. A locked colour is shown as it is, on grey steel.
- **The light show**: every song plays in light round the arena too, on its own notes: up the walls, out along both sides and, most of all, standing behind the far end between the speakers and the DJ. Never on the field (the owner, 2026-12-22: light there was "too much for the eyes"). It comes from the end of whoever is on Aux: a glow at their end in the quiet intro, creeping up the arena as the song builds, a sweep through all of it at the drop, drawing back in a breakdown until the next drop. A chorus runs wild (`heat`: full for the drop's first eight bars, then every other eight): the lights leap about by themselves, come loose and throw sparks, and the song's three colours turn round through them, one on with every bar. When they land a hit a wave of it rolls out from their end, and it burns stronger for a few seconds. It dims while you draw or aim, stays a steady glow with Reduce Motion on, and is out with the sound off and once somebody has won.
  - **A new song gets one by itself**: `tools/song_embed.py` ends by running `node tools/song_show.mjs`, which listens to every song and writes `js/song-shows.js` (kicks, snares, hats, six bands, how full each bar is, where the drops are, and how far the kicks really are from the beat grid). Bump its `?v=` in `index.html`. The song's line in `LF_CONFIG.songs` may choose `show: {look: 'checks' | 'venom' | 'waves' | 'liquid', col2: '#…', col3: '#…'}` (col3: what its chorus burns in); (glass blocks, flames, silk ribbons, a sloshing tank); without it a look is picked for it from its id, in its own colour.
  - What plays when is `js/show.js` (`LFShow.at(song, second)`, nothing remembered, so two phones agree), what it looks like `tools/arena3d/show.mjs` (two draws; a new look is a name in `MODE` and in `js/show.js`'s `LOOKS`, and a branch in `GROUND_F`), and how strong it all is `LF_CONFIG.show`. Test: `node tests/light-show.test.mjs`.
- **A song is its record**: the owner's vinyl (`source_assets/vinyl`: their Meshy model and their picture of it), tilted, with its name under it and no tile. `tools/vinyl/vinyl.py` (Blender, headless) renders it and `tools/vinyl/pack.py` turns that into `media/vinyl/record.webp`, which has a window where the label is, with the light still on it. **A song's cover** goes behind the window: `tools/vinyl/cover.py <picture> <song id>` writes `media/covers/<song id>.webp`, and the song's line in `LF_CONFIG.songs` gets `cover: 'media/covers/<song id>.webp?v=1'`. Nothing is rendered again. Without one the label is blank. The Music tab's icon and the Market's Songs picture have the same record in them (`tools/vinyl/model.py`). While a song plays its cover turns and the record sways.
- **The console's art** (frame, keys, buttons, tile frames, the tabs' pictures) is made in Blender: `tools/customize_panel/panel.py` renders it (headless), `tools/customize_panel/pack.py` turns the renders into `media/station/*.webp`, and `css/station.css` cuts them in nine. Their borders must keep a colour: Safari leaves out a `border-image` on a clear one.
- **Who steps aside**: the Lab Assistant and the Bad Pass's hand leave while it is open (`LFUI.station.busy`). FIGHT, a search, a match or another tab sends the arm away, and the graphics memory goes to the match.
- **The profile** has one Customize button that opens it. A phone that can't draw it (no WebGL2) has no arm, and its profile keeps the old lists.
- **Code**: `js/ui/station.js` (what happens), `js/ui/station-rig.js` (the arms' joints, hands and inverse kinematics), `js/ui/station-gl.js` (the drawing, WebGL2), `css/station.css`. The models load by themselves in idle moments on Home. Shadows are compared in the shader on purpose: some Apple graphics have no comparing sampler and draw everything in shadow.
- **Art**: the owner's three Meshy models, in `source_assets/customize_station/`. `tools/blender/customize_station.py` (headless) takes them apart along their own seams, rigs and bakes them; `tools/station_embed.py` packs them into `js/station-arm.js` and `js/station-model.js`.
- **Sounds** are the owner's recordings (15 December 2026), played by name with `LFUI.H.play` and `LFUI.H.armSnd`; the way in (`T`) and the spray are timed to them. Only the sparks on a Victory pick (`stShine`) are still made in code.
- **Test**: `node tests/customize-station.test.mjs [folder for pictures]`.

## The robots and how they move

- Every robot in the game is one mesh on one skeleton, with joint limits, inverse kinematics and a body its hands stay out of (`js/rig.js`). Everything they do is a clip (`js/moves.js`) played by one animation system (`js/anim.js`).
- **ANIMATION_GUIDE.md** covers the rig, adding a celebration or an emote, hand poses, events, motion capture, and changing the model.
- **The animation lab** is for developers only and is never in the app. Open `animation-lab/index.html` in a browser to play, pose, inspect and check animations.
- **Tests:** `node tests/rig.test.mjs`, `node tests/animation.test.mjs` (no browser, seconds), `node tests/animation-lab.test.mjs`, `node tests/avatar.test.mjs`.

## The versus and results screens

- Before a ranked match, a versus screen. After it, a victory / defeat screen. Both are one fight poster: you on the top stage, always, your opponent on the bottom one, a thin lime line between them. Your rewards come up under your name; FIGHT AGAIN goes straight into the next search, OKAY goes Home.
- Both are built by `js/present.js`. Each player's backdrop is a Title Card from `js/present-cards.js`, so a new card is one entry there.
- Players pick their Title Card and entrance on the profile, under the robot. **VS** there plays their versus screen.
- **PRESENTATION_GUIDE.md** covers how it works, adding cards, cameras and timing, the art and sounds still to make, and previewing it from the DEV sheet.
- **Tests:** `node tests/present.test.mjs`, and `node tests/avatar.test.mjs` for the robots on both screens.

## Accounts and saved games

Every player's game is kept on the phone first, as always, and in an account on the server as well, so it survives a lost phone or a deleted app. Nobody is asked to sign up: once training is done the phone makes an account by itself, and every change reaches it a few seconds later. With no connection the game plays on and catches up later.

- **Getting a game back.** The iPhone app keeps the account's key in the Keychain, which outlives the app: installed again, it finds its game by itself. The Android app keeps it in Google's backup of the phone, which does the same where it is on. On another phone: **Sign in with Apple** (in the app), or a code from the phone that has the game (profile, **Account**, **Move to another phone**; good once, for 10 minutes). A new player's first lesson has **Have an account?** for this.
- **Two phones** take turns by themselves. If both were played on without hearing of each other, the player picks one (**Which game?**). The other is kept on the server, and what was bought with real money in it goes into the one they keep (`pro.buys`).
- **What goes along:** the whole save (`js/core/save.js`), the lab they built, and the random id their friend code is made from. The Sound switch and the Sandbox's settings stay with the phone.
- **What is stored:** the save, and a hash of Apple's id for the player if they used it. Never an e-mail address, a real name or a location. **Delete account** removes all of it. An account no phone and no Apple ID can reach any more is deleted by itself.
- **Not checked:** the server keeps what the phone says. Rank and balances are only as honest as the phone they come from.
- **Where it is:** `js/net/account.js` (keeping the two in step), `js/ui/account.js` and `css/account.css` (the screens), `ios/App/App/AccountPlugin.swift` (Keychain and Sign in with Apple; the app needs the capability in `App.entitlements`), `server/src/accounts.js` (the requests, listed at its top). A copy of the app from before the plugin has everything but the Keychain and Apple.
- **The leaderboard** on Home is `/account/top`: the ten players with the most Chemical X (then the most wins), looked up at most once a minute, and the asking player's own place. It tells a name, its Chemical X and its robot's colour, nothing else. A score that can't be real (more than 30 for each win, `WIN` in `server/src/accounts.js`: a developer's or a changed save) is left off; the account itself isn't touched. If a win ever gives more than 30, raise `WIN` and deploy first.
- **The database** is Cloudflare D1, `bad-chemistry`. Its tables are in `server/migrations/`; a change to them is a new numbered file there. `npm run server:deploy` applies new ones before it deploys. `npm run server:players` lists the latest 50 players. The table `history` holds up to 12 older copies of each save (one a day, and any a player chose against), for putting one back by hand.
- **Before the App Store:** deleting an account should also tell Apple to forget the sign-in (its token revocation, which needs a Sign in with Apple key), and the app needs a privacy policy and its privacy answers in App Store Connect.
- **Tests:** `node tests/account-server.test.mjs` (the server) and `node tests/account.test.mjs` (headless phones), against `npm run server:dev`. They play Apple's part with a key of their own, which only the local server accepts.

## Who comes back

The game can tell the owner's own server three things, and only these: that it was opened today, that training was finished, and how many ranked matches that day were against people and against bots. No name, network or place goes with it.

- **Switch:** `LF_CONFIG.count.on` in `js/config.js`. Off, nothing is kept or sent. On since 2026-12-22, with the privacy policy (`privacy.html`) out: anything more it says goes into that first.
- **Reading it:** `npm run numbers`: new players, training, Day 1, Day 7, matches against people. `-- --players` lists the new players, `-- --friend <id>` counts one apart from strangers, `-- --since 2027-01-18` starts later.
- **Who is new:** a phone whose first day is the day it was first counted. Not one that already had a game on it when counting began, and not one whose account is older than that day (a new phone, or the app deleted and installed again).
- **The account:** a phone has a random id made for this. Once it has an account the two are linked, so that deleting the account deletes its numbers too. A day's row is kept 400 days.
- **Not counted:** a page on `http:` (a developer's copy) or driven by a test, unless it names its own server.
- **Where it is:** `js/net/count.js`, `server/src/count.js`, `server/migrations/0004_count.sql`, `tools/numbers.mjs`. Test: `tests/count.test.mjs` (needs `npm run server:dev`).

## Balance

**Every number of every construct is in one file, `js/balance.js`** (`LFBalance`): health, damage, cooldown, the two lifetimes, charge, radii, speeds, what it does to others, how it grows with its level, and whether it can be played at all. The fight, the card pages, the live duels and the Balance Lab all read it there, so a number exists once. The almanac (the owner's spreadsheet, 2026-12-18) is what the defaults are; `node tests/balance.test.mjs` holds the game to it.

- **Cooldowns** in the file are the almanac's doubled. **`match.cdAll` multiplies every card's, all match: the one number to change to make them all shorter or longer** (0.75 since 2026-12-19: a quarter off). `match.cdEarly` and `match.cdLate` come on top of it, in the first part of a match and once `match.late` seconds are left (the last minute: half, also for the ones already running). `match.lateOn` switches the change off. All five are under **Match** in the Balance Lab (**All cooldowns** is the first), with what they make of every card's cooldown; on a linked phone they change the match being played, the last minute too (practice: the Sandbox has no clock).
- **The end of a match is tense** (the owner, 2026-12-30). As the late cooldowns start, "2× cooldown speed" slams down on the arena with the horn, what is cooling jumps in its slot, and the words fly up into the clock, which says 2× from then on (`callStep`, `callFx`, `callHit`; the number is `cdEarly` / `cdLate`). A side's health bar turns yellow at half, and red at a quarter, beating like a heart, faster the less there is; when it is yours the edges of the screen beat with it (`tenseUI`) and you hear it: `heartSnd` sets a thump down for each of the bar's beats, timed off the bar's own animation. The announcer calls "Double speed!" over the horn, only at 2×. Both sounds are the owner's picks (`tools/sfx/tension.mjs`). All of it is under Match, Fine tuning, in the Balance Lab: `match.callLate`, `callVoice`, `warnOn`, `warnHalf`, `warnLow`, `warnEdge`, `warnBeat`. Test: `node tests/match-tension.test.mjs`.
- **Two lifetimes**, each with its own switch. `pLife` (`pOn`): how long it waits on the field to be sent; it stops when it is sent. `life` (`lifeOn`): how long it lasts once it is out. What isn't sent by hand has only the second, and so does the Gravity 8 Ball: it pulls from the moment it is drawn, rolled or not. The thin bar under a construct's health is the one that is running: amber while it waits, pale once it is out. Running out is quiet: no bang, no acid, no damage, nothing paid. In the Sandbox a player can switch both off (**Lifetime**, in its options), to set things up: nothing there goes by itself, water bears walk on and an 8 Ball keeps pulling. Switched on again, everything has its full time from then. Its options also set either side's level, and with it its health (`sbLevel`); what a level is worth is `match.hp` and `match.hpLv`.
- **Levels apart** (LD) is always the other thing's level less this one's, so a higher level opponent is worse for you. `LFBalance.RULES` has the formulas: a bomb's hit and a hand's throw take 33% + 3.5 × LD of its health, an Acid Crawler eats 33 health a second at level 1 (`eat`; it grows as a wall's health does), 2% slower × LD (`eatGap`), whatever it is eating (the owner, 2026-12-30: one pace instead of a time for each thing), a Spore Strider's wall takes 3 s + 0.2 × LD, an 8 Ball's pull loses LD. None can go below nothing.
- **Nothing stands on next to nothing** (the owner, 2026-12-20: "my walls hung on at 1 HP"). Three level 4 bombs do 99 to a wall of 100, and a fire or a meal cut short leaves a fraction, which shows as 1. A construct with 2% of its health or less left, or a single point, breaks: **Breaks with this much health left**, under Match in the Balance Lab (`match.sliver`; 0 switches it off). In index.html `rest(o, hp)` is what a hit leaves; a new card's health goes through it. `node tests/last-sliver.test.mjs` checks every card.
- **Which level a number is for:** level 1, for every construct. A rarer card is never at level 1 in the game (a Laser Cannon comes at 7, a Tree Wall at 10), so the Lab says beside each growing number what it is at the level the card comes at: a Tree Wall's 240 health is 648 on the one players get. A size (reach, radius) is already the one the card comes with.
- **A new construct** gets an entry in `CONSTRUCTS`; the Balance Lab shows it by itself.

### The Balance Lab

`https://joshuaneelycs.github.io/lab-fighters/balance-lab/` (the folder `balance-lab/`), on a computer. It isn't in the iPhone app, and without its key it shows nothing but a sign-in.

1. **Link your phone, once:** press **Play on your phone** and scan the picture with the iPhone's camera; it opens Bad Chemistry. (Or type the code beside it into the developer tools, under Balance: in the app five quick taps in the top-left corner turn those on, on the website `?dev=1`.)
2. **Change** a number. There is nothing to save: it is kept on the server as you go, and a few seconds later it is in the practice match or the Sandbox open on that phone, with a word of what changed. What stands on the board keeps its share of health, time and cooldown; only how long a match lasts waits for the next one. **Undo** takes back one change, **Discard** all of them.
3. **Play** on the right runs the real game on the computer with those numbers: the Sandbox or a whole match, with your cards and theirs each at any level (**Your cards Lv**, **Their cards Lv**; their health goes by theirs). It follows what you change while it is being played, as the phone does, only at once. **Place mine / theirs** puts the construct you have open on the board.
4. **Publish** makes them everyone's, from each player's next match on. Until then ranked matches, duels and every other phone have what they had. It asks whether you played them (five seconds on the computer since the last change, or on your phone), and once more. **History** lists every version with what changed in it and puts an older one back out.

**Comparing cards on the phone:** in the Sandbox's options **Your cards** and **Bot cards** put every card on a side at exactly one level, also one its rarity never has, whatever you own (2026-12-20, the owner). At Lv 1 each is just what the Lab's numbers say. **Normal** is your cards as you have them, **Yours** the bot's as high as yours. Practice matches have the levels you own.

**By type** (the owner, 2026-12-30) has a table for each type (`type` in `js/balance.js`, so a new one shows up by itself): its constructs down the side, their numbers across, changed right there. **Shared** has the numbers two or more of them have, **All** every one; a blank is a number that construct doesn't have. A column's name sorts by it, a construct's name opens its page.

**Presets** keeps configurations by name and reads and writes them as JSON files. **Compare** lists what is different between any two.

- **The key** is the server's secret `LAB_KEY`, 16 characters or more: `cd server && npx wrangler secret put LAB_KEY`. Until it is set nobody can sign in. The page keeps only a sign-in that ends after 12 hours; changing the key ends them all.
- **The server** (`server/src/balance.js`, tables in `server/migrations/0002_balance.sql`) checks every request that writes. Players' phones can only read: the published numbers, and the testing ones with the code. **New code** in the Lab puts every phone linked before off the testing ones.
- **On a phone** `js/net/balance.js` fetches the published numbers when the game opens, when it comes back after a while, and before every match (as FIGHT's search and a duel's versus begin, and as a menu page opens, at most every 30 seconds: `fresh`), and keeps them for when there is no connection. A match keeps the numbers it began with, and a live duel uses the host's on both phones. A linked phone also asks for the testing numbers every 3.5 seconds while the game is on its screen (the server takes 20 a minute from one place), and `tuneNow` in `index.html` puts them into the board being played.
- **No server, or nothing published yet:** the numbers in `js/balance.js`. Change those only to change the defaults: once something has been published, that is what players have, whatever the file says.
- **Try it on your own Mac:** `npm run server:dev`, then serve this folder (`npx http-server -p 8080`) and open `http://localhost:8080/balance-lab/?server=ws://127.0.0.1:8799/ws`. The local key is `local-balance-lab-key`.
- **Tests:** `node tests/balance.test.mjs` (the numbers and the rules), and against `npm run server:dev`: `tests/balance-server.test.mjs` (who may do what), `tests/balance-duel.test.mjs` (two phones, one balance), `tests/balance-lab.test.mjs` (the whole page, to a player's phone), `tests/balance-live.test.mjs` (a number changed in the Lab while a match is open on a phone), `tests/balance-fight.test.mjs` (published while a phone has the game open: its next match has it). `tests/no-clocks.mjs` switches the lifetimes off for tests about something else. How drawings are read, and tested: "Drawing", above.


## The Gravity 8 Ball

A Hyper Object, opened at Clearance 5. An 8 sets it down, a swipe rolls it, and it implodes after 7 seconds. Its numbers are in `js/balance.js`.

- **It pulls the other side's things only** (2026-12-19, the owner; `wellHas`): shots, walkers, what stands on the floor, trees too, and their beams bend. Its own side's things it leaves alone.
- **Caught shots** circle it. When it goes, each flies off the way it was circling just then, as out of a sling, whichever way that is (`letGo`).
- **Two 8 Balls** meet as pool balls do, whoever's they are (`wellMeet`): the speed one has straight at the other goes over to it. One that was knocked before its flick still has it, unless it was knocked over onto the other half.
- **Tests:** `node tests/gravity-well.test.mjs`.

## The Foxfire Fungus

A Variant (2026-12-18, the owner's design; a Specimen until 2026-12-30, a special construct since), opened at Clearance 2. A spiral sets a small mushroom down, and left alone its mycelium creeps out over the floor, a fuzzy mould in the pink and cream of the mushroom itself (2026-12-19: no green, no purple, and it must read as fungus spreading, not as roots). Its numbers are in `js/balance.js`, like every construct's.

- **It never hides the fight** (the owner, 2026-12-20: "people to know it's there, but not completely take over"). It is a thin web the floor shows through, plainest at its creeping edge and faintest where it has filled the floor. How solid it looks is a setting of its own (`solid`, *How solid its mycelium looks*, 35%; 100% is the thick felt it was until then). While there is any on the board, what is being drawn and every aim line are laid over the 3D scene instead of under it (`movesOver` in `index.html`).
- **In it:** the other side's constructs lose a little health a second, their walkers and shots go slower, and once it is round their platform their cooldowns do too. Anything destroyed in it feeds it for a while.
- **No new mushrooms out of the mycelium** (the owner, 2026-12-23, "right now"): two switches in the Balance Lab, both off. `hubsOn`: a big colony puts up more. `hiveOn`: a piece cut off grows one of its own; off, it withers from the cut outward. The next two points say what each does when it is on.
- **A colony** (2026-12-19; `hubsOn`): once it covers 55% of the arena (`hubsAt`), two more mushrooms come up, far apart in its ground (`mycBig`, `LFMyc.spots`), with 60% of the first one's health. One killed while others stand: only the ground round it dies back, for a while. All of it dies only with the last one. Every mushroom carries its colony's number (`colOf`), which is what the grid holds as the patch's `mind`.
- **Its death** is seen, heard and felt: the mycelium dies from the mushroom that was killed outward to its tips (`wiltFrom`; in 3D a pale flash, ash, then holes), with ash and spores flying off where it dies, a shake, a strong buzz and then a crackle in the hand until it is over (`fxFungusGone`, `diesStep`). Its sound is two approved recordings played lower (`fungusDieSnd`) until it has one of its own.
- **Against it:** a salt star cuts a line through it, and a piece cut off withers, or with `hiveOn` grows a mushroom of its own and goes on by itself. Acid and fire clear it, and it can't be planted in acid (the same rule as a Tree Wall's). An Acid Crawler of the other side's eats a trail through it, turns for the nearest mushroom, eats that too and walks on, full (`crawlHunt`; how many it goes after is `hunts`). A Silica Wall holds it up and leaves a bare spot where it stood. Water, anyone's, speeds it up.
- **Fire** that should run through it calls `mycFire([[x, y], ...], r, fire)` in `index.html`: see Hazard Puffs and fire. `mycBurn(x, y, r, dmg, own)` only burns a hole.
- **Code:** the ground is a 50 by 100 grid, `js/mycelium.js` (`LFMyc`: growing, cutting, patches, saving). Its rules are by `fungusStep` in `index.html`. The 3D is `tools/arena3d/mycelium.mjs` (one sheet over the floor whose shader draws the felt, its threads and its creeping edge, plus cotton tufts), the mushroom `tools/blender/foxfire_fungus.py`.
- **In a duel** the host grows it and sends only the rows that changed (`mycOut`, `mycFrom`).
- **Tests:** `node tests/mycelium.test.mjs` (the ground) and `node tests/fungus.test.mjs` (the card, the bot, the 3D, a duel).

## Playing people online

**FIGHT** looks for another player who is searching right now. If nobody turns up, a bot steps in by itself: after 4 to 6 seconds with nobody else online or no connection, 7 to 10 with someone (`LF_CONFIG.online`). The search, the versus screen, the match and the history never say which it was. A dropped connection reconnects and searches again; with the app put away, the search stands aside until it's back. Anyone on a menu when someone starts searching is told so. A match against a real player is a ranked match like any other, played live: the phone that searched first runs it, as in an invite-link duel, and both phones settle it. A tap on LEAVE is a defeat, and the other player's win; if they're gone before it starts, nothing counts.

**A live match never stops because someone left it** (the owner, 2026-12-23): put away, dropped or crashed, the other player plays on and is told nothing. "The match never stops for someone who leaves" in `index.html`:

- **If the phone that runs the match is the one gone**, the other takes it over from the board on its own screen (`promote`) and runs it from there. It does so at once when the phone says it is being put away or the server says its connection is lost, and after 2.5 seconds without a word otherwise (`TAKE`). Each takeover raises the match's turn number (`net.ho`), and the higher one is the match. **A new construct needs its takeover too:** whatever a guest's copy of it lacks is put back in `realOne`, and `node tests/duel-takeover.test.mjs` needs a scene of it.
- **Back again**, a player is put into the match as it is by then (`demote`, `freshIn`), or shown how it ended. Only their own board stands still, with "Reconnecting…", while their own connection is down. Nobody is ever given a draw for a lost connection.
- **The server keeps a lost player's place** for 3 minutes, longer than a match lasts (`GRACE` in `server/src/index.js`, `LF_CONFIG.resume.grace`). Longer than that with the connection closed, and they can't get back in: the other plays the match out alone, and they find a defeat.
- An invite link's duel (no server), or an older game on the other phone, waits as it used to (`net.tk`).

**The fight screen waits for both phones.** The match starts under it: the two phones meet, their arena is built, and it lifts on both at once when both are ready (`HOLD`, `holdTick`; 8 seconds at most), straight into the countdown.

**The bots are like the players you would meet there** (the owner, 2026-12-20). Everything about one comes from its own Chemical X, within 75 of yours, and nothing from what you have (`js/core/matchmaking.js`):

- **Cards** (`matchmaking.cards` in `js/config.js`): only ones its Chemical X has opened, and never one yours hasn't. It plays with 3 or 4 at Clearance 1 and one or two more with each clearance, up to 12; nobody has them all. A Standard card it always has; a Variant, a Prime and above all a Hyper it may not (`has`): one in five has a Hyper as its clearance opens, and each clearance since makes it a little likelier. Which of them it brings goes by its personality's taste. A new construct joins by itself, by its clearance and rarity.
- **Level** (`matchmaking.botLevels`) and its cards' levels: what a player there usually has, its upgrades shared out over every card its clearance has opened.
- **The way it plays** (`difficulty.personalities`; the owner, 2026-12-22): each bot is one of thirteen kinds, so that playing them shows you the ways there are to play: a Dart Thrower, a Cannoneer, a Bear Tamer, a Crawler Breeder, a Bomber, a Fortress, a Frog Keeper, a Slime Rancher, a Mycologist, a Pyromaniac, a Theorist (rifts, 8 Balls, copies), an All-rounder that changes plan mid-match and a Wild Card. It is built round a few cards (`key`, `any`), always brings them, and goes for them most of the time (`play`, `focus`; `botPlan` in `index.html`), waiting a moment for the slots they take. It is only a kind whose cards it could have, and never the same as the last few you met. Nothing on screen says which it is; DEV's *Bot personality* picks one. Practice bots have one too, out of the cards you own; training's and the Sandbox's don't. In the Balance Lab, under the match: *Bots have play styles* and *How much they stick to it*. A new construct is played by the All-rounder and the Wild Card by itself; put it in the `play` and `deck` of the kinds it suits, and in `botCan` if it needs something to be there. Test: `node tests/bot-styles.test.mjs`.
- **Skill** (`difficulty.anchors`): how fast it sees, how well it aims and what it knows to do get better from the first clearance to the last, so that cards, level and skill climb together. Never its damage, health or cooldowns.
- **Minding its robot** (`wits` in the same list; the owner, 2026-12-25: "it doesn't play like a human does and doesn't block many shots"): it leaves an attack it has begun to draw to block a shot, throws a star at one it can't block, keeps watching for a wall to come free, and walls up once hurt. With no mirror for your cannon it throws a star at it as it charges, or puts a wall across its line; it reads where a crayon is aimed, not the stroke it is on, and meets a crayon or a bunny with a Water Bear if it has one. Not in training. Balance Lab, match: `botDefend`, `botBlockK`. Test: `node tests/bot-defends.test.mjs`.

**No jumps on the guest's phone.** One phone runs the match (the host) and tells the other where everything is 20 times a second. Between those words the guest's phone moves things on by itself, and its own throws leave at once, so it is always a little ahead or behind. That difference is worked off as things move, a touch slower or faster (`netOff`, `netPace`, `OFF` in `index.html`), and never by putting anything back. Test: `node tests/duel-smooth.test.mjs` (two phones with a slow connection between them; needs `npm run server:dev`).

- The matchmaking server is a Cloudflare Worker with one Durable Object (`server/`). It pairs searchers and relays the match between the two phones over a WebSocket. Deploy with `npm run server:deploy` (after `npx wrangler login`); run it locally with `npm run server:dev`.
- The game finds it through `LF_CONFIG.online.url` in `js/config.js` (`null`: bots only). For testing against another server, set `localStorage['lf.online.url']`.
- Tests: `node tests/server.test.mjs` (the server's protocol) and `node tests/online.test.mjs` (two headless phones matched, playing, dropping out and back, leaving; searching alone and offline), `node tests/resume-online.test.mjs` (leaving and coming back, the fight screen on both), `node tests/duel-takeover.test.mjs` (every construct through a takeover; no server) and `node tests/arena-online.test.mjs` (whose arena, who is on Aux), against `npm run server:dev`.

### Phrases

In a match against someone else (ranked, and every duel) the speech bubble at the bottom left opens six things to say. The one you tap pops up in a bubble by your robot, on both phones: orange is you, violet is them. Practice, training and the Sandbox have none.

- It goes on after the knockout, for winner and loser: over the winner's film the key is at the bottom, under the name; on the results it is at the top left, over your words, and each bubble is over its robot's head (`#talkL` in `css/talk.css`). Nothing you say skips the film. An online ranked match keeps its room open for it until you leave the results (three minutes at most; `afterTick` in `index.html`), sending only a sign of life. If the other player has left, a ranked match doesn't say so and the key stays; after a friend's duel it goes, as the results say they left.
- The phrases, how long they stay and the rest between two are `LF_CONFIG.talk`; `js/ui/talk.js` and `css/talk.css` are the rest. A new phrase is one line there. Its id is what travels, so don't change one in use.
- Only the id goes to the other phone, in the match's own messages (`say`), so nobody can send words of their own. The server passes it on like the rest of the match: no deploy, no `PROTO` bump. An older app just doesn't show it.
- A ranked bot has the same manners: now and then it wishes you luck, and it often answers (`LF_CONFIG.talk.bot`; `hello`, `back` and `gg` at 0 keep it quiet). After a match it may say "Good game!", and some seconds later it answers no more, as a player who has gone.
- Tests: `node tests/talk.test.mjs`, and with the server's address after it (`npm run server:dev`) two phones talking to each other.

### The Social tab

The fifth tab on the bar (`js/ui/social.js`, `css/social.css`, in the Shop's look: everything stands on the owner's concrete floor), open once training is done. At the top you stand by a wall: your robot in its colour, your name and your friend code (tap to share it). Under it are **Duel a friend** (the invite link) and **Practice**, then two lists from the matchmaking server. Its pictures are `media/social`, from `tools/shop/social.py`; a new robot colour needs its head (`bot-<id>.webp`) and itself standing (`stand-<id>.webp`; without it the head shows), both drawn by the game's own robot (`tools/shop/bots.mjs`), so they match Home.

**Leaving practice** (the owner, 2026-12-24): an x at the bottom left (`#exitB`, `canExit()` in `index.html`) goes Home at once, in practice and in a lesson played again from the Lab; Android's Back presses it too. Practice isn't kept when the app is closed: the next start is Home. Only when the game starts itself again under you (its graphics gone) does it go on with it (`RESUME.again`).

- **Quick duel**: the players near you who have the game open. Near means the same network (the server compares a hash of the address: the phones on one Wi-Fi share it) or within 25 km by Cloudflare's rough IP location. Nobody's address or location is sent to other phones; they only see a name, an icon, a lab and a robot's colour. They stand round your robot on a radar of light on the floor, which keeps sweeping.
- **Friends**: added by friend code (shown at the top, with Share), by an add-me link, or with **+** next to someone nearby. Share hands out the server's `/add/CODE` link: on an iPhone with the app it opens the app, which adds the friend (a universal link: the app's entitlements name the server, and the server's `/.well-known/apple-app-site-association` says `/add/*` is the app's; `js/app/native.js` passes it to the game as `LF_LINKS`). Without the app, the link's page offers **Open the app** (`badchemistry://add/CODE`, for a link opened in Safari) and **Play in browser** on an iPhone, and goes straight to the website (`?friend=CODE`, which adds the friend) anywhere else. Test: `node tests/friend-link.test.mjs`. Whoever you add gets you back automatically the next time you're both online; someone you remove isn't added back. Friends are online, and can challenge each other, only while both have each other. They're kept in the save (`pro.friends`, `js/core/friends.js`).
- **Duel** next to a player sends a challenge; it shows as a banner on their phone wherever they are, unless they're in a battle. Accepted, it's a friendly live duel through the server (rounds and rematches as in a link duel, with the same versus, victory film and results; nothing ranked; the one who asked hosts).
- A friend code is made from the phone's own random id (`lf.online.id`) by hashing, on the server and on the phone alike, so nobody can claim someone else's.
- Tests: `node tests/social-server.test.mjs` (the protocol) and `node tests/social.test.mjs` (headless phones: the tab, Quick duel, friends, challenges, the duel), against `npm run server:dev`, which runs the server with `LF_TEST=1` so test phones can pretend to be on different networks (`?net=`) and places (`?geo=lat,lon`). The deployed server ignores those.

### Gifts (the owner's phone only)

A developer's tool, not a feature for players: the owner hands a friend (a brother, a tester) Credits, Platinum Credits, robot colours, constructs, specimen cases or the Bad Pass's Bad lane, from nothing. Only the owner's phone has **Send** on a friend's card on the Social tab: the server tells a phone it may send only if its friend code is in the Worker secret `GIFTERS` (`npx wrangler secret put GIFTERS --config server/wrangler.jsonc`, codes separated by commas; the first phone seen with such a code keeps it). Everyone else only ever sees a gift coming in.

- Send opens every giveable thing as a picture; a tap picks it, or takes its amount up a step (past the last step it's none again).
- A gift waits in the lobby's storage until the player's phone has it in its save and their account has saved it (`took`); a phone that was put away gets it the next time the game is opened, and an older app gets it once it has updated. `pro.gifts` keeps the ids already in, so none comes twice.
- It comes up on a menu with nothing over it (never in a match): who it's from and what it is, and **Collect**. Credits fly to the bar and cases open.
- `server/src/index.js` ("Gifts"), `js/core/gifts.js`, `js/ui/send.js`, `css/send.css`. Tests: `node tests/gift-server.test.mjs` and `node tests/gift.test.mjs` against `npm run server:dev` (a test phone that connects with `?gift=1` counts as the owner's there).

### The Developer suit (the owner's alone)

A robot suit nobody else can get: `{id: 'dev', dev: true}` in `LF_CONFIG.skins`. It is never free, never on a clearance or the Bad Pass, never sold, never in a gift (`LFGifts.skins()` leaves it out, `LFProgress.unlockSkin` refuses it) and no bot wears it. Other players never see it in their own lists, not even locked; they only see it on the owner, in a duel or on the Social tab.

- **Who gets it:** the phone the matchmaking server knows as the owner's, the same `GIFTERS` check as gifts. When the server says so (`{t: 'you', gift: true}`), `js/net/online.js` calls `LFProgress.maker()`, which adds it to `pro.skins` and puts it on, the first time only. From then on it is in the save and the account like any won colour. No server change was needed.
- **The look** (`finish: 'dev'`, `DEV` in `js/avatar.js`): a hologram of the robot. It is light and nothing else: a clear shell that only gives back a glassy sheen of the room, lit from inside and brightest at its edges, its seams picked out, fine lines across it rolling up, a gentle flicker, and its far side showing through. Over it, the lines of a grid laid through the robot at rest (violet at the boots to cyan at the crown), pink data pulses running up them, pink goggles, and every five seconds a sheet of light scanning it from boots to crown. It glitches now and then (`glitch()`, about 40 times a minute, some of them hard): slices of it jump sideways (`lfJump` in the vertex shaders, `uGl`), some drop out, some blow out pink, and its colours split at its edges. Reduced motion holds all of it still.
- **See-through:** it is drawn over what is behind it, with premultiplied alpha (`hA` is how much of the background it hides). The painter draws it in three passes (far side, near side's depth, near side) with blending on, then puts the screen's own blending back; where alpha means bloom (`more.solid`, the FIGHT tube and Customize) it leaves the room's alpha alone. In the 3D arena it has its own material (`holoLook`: two-sided, see-through, warmed up with the robot's) and casts no shadow; on the versus and results stage its shadow is a faint pool of its own light.
- The 3D arena has its own copy of the robot's vertex shader (`BOT_VS` in `tools/arena3d/arena3d.mjs`): both hand the fragment shader the robot's rest position (`vR`, `vRN`) and make the glitch's slices jump. Rebuild `js/arena3d.js` after changing it.
- Its Social pictures (`media/social/bot-dev.webp`, `stand-dev.webp`) come from `tools/shop/bots.mjs` with the floor shade borrowed from Black, as the header there says. Tests: `node tests/dev-suit.test.mjs`, and the Developer checks in `tests/skins.test.mjs` and `tests/gift.test.mjs`.

### The Test Subject suit (the testers' own)

A thank-you for testing: `{id: 'subject', tester: true}` in `LF_CONFIG.skins`. A black hazmat suit that came through the early experiments (the idea is Sterling's): glowing green seams, a visor that has been hit once, scuffs and scorch marks, and a small TEST SUBJECT patch on its chest.

- **Who gets it:** whoever the owner sends it to: Social tab, the tester's friend card, Send (`js/core/gifts.js`). It is never sold, never in a case, on a clearance or the Bad Pass, and no bot wears it. Whoever hasn't got it never sees it in their own lists, only on the testers who wear it. The owner's phone has it too, to look at (`LFProgress.maker`), without being put into it. No server change was needed.
- **The look** (`finish: 'subject'`, `SUBJECT` in `js/avatar.js`): the robot's own sheets with two pictures over them. Every 3.4 seconds a surge of light climbs the seams from its boots to its crown. The visor is green on your own robot and a player's colour where the screen gives them one, cracks and all. Reduced motion holds it still.
- **What it is made of:** `js/bot-subject.js`, fetched only when somebody wears it: `node tools/quantum_graffiti/mesh.mjs <dir>`, then `python tools/test_subject/suit.py <dir>` (numpy, scipy, pillow, fonttools, brotli). Raise its `?v=` in `js/avatar.js`. Then `node tools/test_subject/stills.mjs` for its Social pictures.
- The 3D arena gets the two pictures through `LFArena3D.mark`. Test: `node tests/test-subject.test.mjs [folder for pictures]`.

### The Founding Tester badge

A small tag with the tester's own number (001, 002...), after their name on the versus and results screens, on the winner's film and over the arena. It is the one thing beside a name there (the owner asked for it, 2026-12-23).

- **Giving one:** Social tab, the tester's friend card, Send: the green tag among the pictures. The number is picked by itself: the next one never given, or the same one again for somebody who has theirs. The owner's phone keeps the list (`pro.testers`, by friend code), which goes to their account with the rest of the save.
- **How it travels, with nothing new on the server:** in a gift as `tester-4` among the skins; between players on the profile's icon, `Na-t4` (`LFUI.icon` reads past it). An older copy of the game leaves the gift on the server until it has updated.
- `js/core/tester.js`, `css/tester.css`; `pro.tester` is your own number (0: none). Bots never have one. Test: `node tests/tester-badge.test.mjs` against `npm run server:dev`.

### The testers' flag and questions

What Founding Testers think, tied to the moment they thought it (the owner, 2026-12-23). Only on a phone with the badge, or the owner's own, and only with `LF_CONFIG.notes.on`; on everyone else's phone nothing is ever kept.

- **The flag:** bottom right in ranked matches, duels and practice. One tap keeps the moment and play goes on; three a match. Back on Home, one card for each: a little map of where everything stood, Confusing, Unfair, Broken or Loved it, and words if they like. Closing it counts as an answer. A flag nobody explains is still sent.
- **What it's for** (the owner, 2026-12-24): in a tester's first match with the flag, a bubble over it says "Something feel off, or great? Tap this." (`LF_CONFIG.notes.hint`), from when FIGHT! has gone until they tap the flag or the match is over, then never again. It takes no touches, and steps aside while the phrases are open. A match left within five seconds of it doesn't count.
- **The questions** (`LF_CONFIG.notes.ask`): after a ranked match, a case and an upgrade. Each is asked once ever, at most one each time the game is opened, and never on top of flags. Nothing is paid for an answer: people must not come back for a reward.
- **What a moment holds** (`moment()` in `index.html`): the clock, both healths and levels, the constructs on the board, what was cooling down, and the last three things drawn. Never the opponent's name, and no picture.
- **Crash records:** a tester's Settings has **Send crash record**: how their last dozen runs ended (js/core/blackbox.js), sent only by that tap, read with `npm run notes`. What is in it is in `privacy.html`.
- **Reading them:** `npm run notes`, or `npm run notes -- --page notes.html` for a page with each moment drawn (`--tester 4`, `--since 2027-01-18`).
- `js/core/notes.js` (kept in `lf.notes`, sent later if there is no connection), `js/ui/notes.js`, `css/notes.css`, `server/src/notes.js`, `server/migrations/0005_notes.sql`, `tools/notes.mjs`. Deleting an account deletes its notes; the rest go after 400 days. If a moment ever holds more, `privacy.html` says so first. Test: `node tests/notes.test.mjs` against `npm run server:dev`.
