# Match presentation: the versus and victory / defeat screens

How the comic-book versus screen (before a ranked match) and the victory / defeat screen (after it) are built, how to
add a Title Card, how to tune the cameras and moves, what art and sound would lift it further, and how to preview it all
without playing a match.

Between the knockout and the victory / defeat screen, the winner's victory cinematic plays: CINEMATICS_GUIDE.md.

## 1. How it is built

| File | What it does |
|---|---|
| `js/present.js` (`LFPresent`) | The engine. One clock drives both scenes: the panels' slides, the shake, the robots, and a timeline of cues (CSS classes and sounds). Also the camera presets, entrances, victories, defeats and sound hooks. |
| `js/present-cards.js` (`LFCards`) | The Title Card registry. Each card is plain data: colours, artwork, painted details, halftone, animated effects. |
| `css/present.css` | Every layer's look and the one-shot animations (slash, slam, words, rewards). |
| `js/ui/match.js` | Decides who is shown on the versus screen (`players()`), then calls `LFPresent.versus`. Tap to skip. |
| `js/ui/results.js` | Decides what the result screen shows (winner, rewards, unlocks), then calls `LFPresent.result` and adds the reward cues to its clock. |
| `js/avatar.js` | The robot renderer, with a key light and dimming for the stage (`lit`, `key`, `keyDir` on a figure). What the robots do is in `js/moves.js`, on the rig: ANIMATION_GUIDE.md. |

Nothing in the presentation changes a save. Matchmaking, the match and the rewards are settled before it runs, so skipping
it never loses anything.

**The layers, back to front.** Each one is its own element, so it can be driven on its own:

1. `.half` (one per player): the player's Title Card. `.px-bg` is the painted backdrop (painted once per screen, never per frame), `.px-glow` the light behind the robot, `.px-lines` the focus lines (they turn slowly), and `.pfx` the animated effects (CSS only).
2. `.px-3d`: both robots on one WebGL canvas. Each is masked to its own panel and has its own camera, rim light, key light and brightness.
3. `.px-div`: the jagged black divider, drawn for the screen's size. Its middle is exactly where the two panels meet.
4. `.px-fg`: the foreground comic effects (impact strokes, the freeze-frame's halftone splash and ink frame).
5. `.who`: each player's name (`LFPresent.nameTag`, sized to its length) and rating. Then `.px-word` (VICTORY / DEFEAT / DRAW), `.px-vs` (the VS: the owner's art in `media/present`, cut into the badge, its paint and its loose drops by `tools/vs_art.py`), `.px-flash`, and `.px-trans` (the ink wipe with the logo into the arena).

**The versus screen.**

- **Phase A (0–1.2 s):** both panels race in at once, each from its side, under one swoosh, a streaked dark gap between them. Each camera starts on the visor and snaps back into the entrance pose.
- **Phase B (1.18 s):** the panels slam shut with a spring, the divider slashes across, impact strokes fly out, the screen shakes. At 1.24 s VS comes at the screen huge, hangs there, and slams down onto the seam at 1.58 s: a flash, a shake, and its purple paint splatters out from behind it.
- **Phase C (1.42 s on):** each player's name slides in, in the game's lettering (Drip, the owner's drip alphabet, with a drop in their card's colour), and their rating under it (the opponent's marked AI or LIVE). Nothing else: no icons, levels or constructs.
- **Into the arena:** the picture holds until 0.42 s before the end (`LF_CONFIG.matchmaking.versus`, 4.4 s), then the ink wipe and logo cut to the arena.

**The victory / defeat screen.**

- The panels race in. The winner's camera zooms from far off to a low hero angle, gold key light on, gold floor pool.
- VICTORY slams in at 0.5 s and DEFEAT drops in at 0.78 s.
- At the victory move's strongest moment the winner freezes for 0.55 s: a punch-in, a flash, halftone and an ink frame, like a splash panel.
- The loser is lit dimmer, in a desaturated panel, under a camera looking down from the side, acting out their defeat. The kneel's fist hits the floor with a thud and a shake.
- Then the rewards arrive one at a time: Research Points pop in and count up, then credits count up and fly to your balance, then each unlock. Done goes home.

**Skipping and reduced motion.** A tap jumps the clock to the end and fires every cue at once (`.px-skip` turns their
animations off), so the end state is always the same, every reward shown. With reduced motion the scene opens on the
finished picture. Without WebGL every layer but the robots is the same, and each panel shows its player's icon.

**Performance.**
- The backdrops are painted once into canvases.
- The effects are a few CSS-animated elements, moved by the compositor.
- Only the robots draw each frame.
- A card's artwork loads while the search runs, after the FIGHT tube has shot the robot away (js/ui/launch.js), never under it.

**Online.** Your Title Card and entrance go out with your profile (`card`, `entrance`), and the server
(`server/src/index.js`, deployed 2026-12-14) passes them to your opponent. An older app sends none, so it shows the
defaults; nothing breaks, and no protocol change was needed.

## 2. Adding a Title Card

A card is one entry in `js/present-cards.js`. Nothing else changes:

```js
add({id: 'volcano', name: 'Volcano Lab', short: 'Volcano',
  pal: {base: '#e8431a', deep: '#2a0702', hi: '#ffd9a0', tone: '#ff5a1a', ink: '#140301', glow: '#ffb02e', rim: [1, 0.5, 0.2]},
  art: {src: 'media/present/cards/volcano.webp', crop: [0, 0, 1, 1], color: 0, light: 0.6},
  paint: ['hazard'], fx: ['embers', 'sparks'], lines: 0.7, halftone: {ink: 0.5, light: 0.35}});
```

- **`name`, `short`:** its full name, and the one word on its tile in the profile's picker.
- **`pal`:** the panel's colours.
  - `base`: the panel's own colour. `deep`: its shadows. `hi`: its light.
  - `tone`: what the artwork is recoloured to.
  - `ink`: outlines and halftone. `glow`: the light behind the robot.
  - `rim`: the robot's rim light, `[r, g, b]` from 0 to 1.
- **`art`:** optional.
  - `src`: a file under `media/` (the app bundle copies `media/`), a `data:` URL, or `builtin:lab` (the painting of the lab with its tubes, benches and robot arm).
  - `crop`: the part of the picture to use, `[x0, y0, x1, y1]` as fractions. `flip`: mirror it.
  - `color`: 0 keeps the art's own colours; 1 recolours it fully to `tone`. `light`: the contrast pass.
  - Missing art falls back to the painted layers alone.
- **`paint`:** painted details over the art. The painters are `molecules`, `hazard`, `drips`, `frost`, `space`, `burst`, `manga`, `beams` and `reactor`. Add more in `PAINTERS` (a function `(g, W, H, pal, rnd, o)` drawing on a 2D canvas).
- **`fx`:** animated effects: `bubbles`, `embers`, `snow`, `stars`, `motes`, `sparks`, `beams` and `drips`. Add more in `FX` (how many elements) plus a `.pfx-<id>` rule in `css/present.css`.
- **`lines`, `halftone`:** how strong the focus lines and the two dot screens are, from 0 to 1.

Cards can also be added from anywhere at runtime with `LFCards.add(def)` (a store or an event could). A player's card is
`LFProgress.pro.look.card`, set with `LFProgress.setLook('card', id)` (also `'entrance'` and `'title'`). Unknown ids fall
back to the defaults in `LF_CONFIG.present.defaults`: you wear the furnace (orange), opponents the lab (purple). Bots
pick from `LF_CONFIG.present.botCards` and `botEntrances`.

## 3. Cameras, moves and timing

All of these are in `js/present.js`:

- **`CAMS`: the camera presets.**
  - `at`: the point looked at, in model units (the robot is 50 tall, Z up).
  - `h`: how many units of height the frame takes in. Smaller is closer.
  - `az`: how far round to the robot's left, in radians. It is mirrored for the robot on the left.
  - `el`: up (negative looks up from below). `fov`: degrees. `roll`: tilt.
- **A shot** is a list of keys `[[seconds, preset (or a camera object), ease]]`. The eases are `io`, `out`, `out5`, `in`, `snap`, `back` and `lin`. After the last key the camera creeps slowly inward (`creep`).
- **`ENTRANCES`:** the move (any clip in the library, `js/moves.js`), when it starts (`at`) and its shot. Add one, and it can be picked.
- **`VICTORIES`:** one per celebration. `freeze` is the second to freeze on; `shot` is the zoom in.
- **`DEFEATS`:** the move, its shot, and `beats` (a sound cue and a shake at a moment, like the kneel's thud).
- **Timing:** `VS` sets the versus timeline and `RS` the result's. Where each robot stands is `FR` in each scene: `[x, y, height of its frame]` as fractions of the screen.
- **The seam:** `SEAM` sets where it meets the left and right edges, and how wide the divider is. Keep the clip-paths of `.half.top` and `.half.bot` in `css/present.css` in step with it.
- **Rewards:** each reward's moment is set in `js/ui/results.js` with `sc.at(seconds, f)`, after the winner's freeze.
- **The moves** (`beckon`, `kneel`, `slump`, `shrug` and the rest) are clips in `js/moves.js`. ANIMATION_GUIDE.md is how to add one. A defeat's thuds and shakes are its clip's own events.

## 4. Art and sound that would lift it further

The screens work today without any of these. Each one replaces a painted or code-drawn stand-in. Only the Title Card
backgrounds plug in with no code change (`art.src`). Each of the others replaces one named piece, listed with it.

### Art

| # | Asset | Size (px) | Transparency | Placement |
|---|---|---|---|---|
| 1 | **A Title Card background** per card: lab, furnace, club, toxic, reactor, frozen, space, comic and manga, saved as `media/present/cards/<id>.webp` | 1080 × 1440 (3:4 portrait), WebP q80, under 350 KB | Opaque | Fills a panel: the full width and the top or bottom 60% of the screen. The robot stands about 70% across (top panel) or 30% (bottom panel), and the card flips for the other side when `flip` is set. Keep the middle third calm and put detail at the edges. The top 12% and bottom 15% sit under the names. Paint it in the owner's lab style, lit from one side. |
| 2 | **Impact burst**: ink and white brush strokes flying out from the middle | 1024 × 1024 PNG | Transparent | Centred on the seam at the collision. Replaces `STROKES` in `js/present.js`. |
| 3 | **Torn ink divider**: a horizontal black brush band with a ragged top and bottom | 2048 × 200 PNG | Transparent | Along the seam, turned −6.5°. Replaces `divider()`. |
| 4 | **VS badge**: done. The owner's VS (lime burst, purple paint) is in `media/present`; `tools/vs_art.py` cuts it from the sheet in `source_assets/vs`. A sharper export of the same art (about 1200 px across) would make its huge opening moment crisper. | | | |
| 5 | ~~Lightning bolts~~: dropped, the VS art took their place | | | |
| 6 | **VICTORY** (gold), **DEFEAT** (silver) and **DRAW** (cyan) wordmarks, hand-lettered with a thick ink outline and a 3D drop | 1400 × 420 PNG each | Transparent | VICTORY across the winner's panel, DEFEAT on the right under the seam, DRAW on the seam. Replaces the `.px-word` text. |
| 7 | **WINNER ribbon** with a crown | 640 × 170 PNG | Transparent | The top left, above the winner's name. Replaces `.wtag`. |
| 8 | **Freeze-frame splash**: a comic panel border with halftone bursting in from the edges, its middle clear | 1290 × 1200 PNG | Transparent, clear middle | Over the winner's panel during the freeze. Replaces `.px-splash` and `.px-frame`. |
| 9 | **Speed / focus lines**: white radial lines with a clear middle | 1024 × 1024 PNG | Transparent | Behind each robot, tinted by screen blending. Replaces `LFCards.lines`. |
| 10 | **Halftone tile**: black dots | 256 × 256 PNG, tileable | Transparent | Over each backdrop. Replaces the code-drawn dots in `LFCards.paint`. |
| 11 | **Foreground pieces** per card (optional): flasks, pipes, debris along a panel's bottom edge | 1290 × 500 PNG | Transparent | Over the robot, at the bottom of its panel. Needs a new layer above `.px-3d` with the panel's clip-path. |

### Sound

Export these as WAVs into `~/Desktop/Lab Fighters Sounds/Lab Fighters Sound Lab/`, the same as the others (they are also
listed in `SOUNDS_TO_MAKE.md`, section 6). Each one replaces a code-made placeholder through `LFPresent.SOUNDS`: one
line each, or `LFPresent.sound(name, fn)`.

The versus screen's own are the owner's recordings already (15 December 2026): the two cards' swoosh, which builds for 0.67 s and so
is started early, as the opponent is found (`LFPresent.swoosh`), the sides slamming together, and VS with the knockout's thud under it.

| Export as | Cue | Plays when | Length |
|---|---|---|---|
| Panel Whoosh | `entrance` | each panel races in on the results screens | about 0.4 s, the peak 0.15 s in |
| Victory Reveal | `victory` | VICTORY slams in over your robot (if they won, the Slam plays instead) | about 1.5 s, a sting |
| Defeat Reveal | `defeat` | DEFEAT drops in over your robot (if they lost, the Thud plays instead) | about 1.2 s, funny-sad, not crushing |
| Draw Reveal | `draw` | DRAW lands on the seam | about 1 s |
| Freeze Frame | `freeze` | the winner's freeze-frame (0.55 s) | about 0.5 s: a camera-flash "shhk" |
| Defeat Thud | `thud` | a fist hits the floor in the kneel; the arms thrown up in "Why?!" | about 0.3 s |
| Reward Pop | `reward` | each reward chip pops in | about 0.25 s, rising per chip |
| Reward Count | `count` | each step of a number counting up | about 0.04 s, its pitch rises with the count |
| Into The Arena | `toBattle` | the ink wipe and logo, cutting to the match | about 0.5 s whoosh into a hit |

## 5. Previewing without a match

- **Players: the profile.** Under the robot, **Title Card** (nine painted tiles) and **Entrance** (Point, Guard, Come on, Flex). The robot stands on the chosen card and acts out the chosen entrance. **VS** in the robot's corner plays the versus screen over the profile, against a made-up opponent; a tap ends it and nothing starts. All cards are open to everyone for now.
- **The DEV sheet** (`?dev=1` in the address, or served from this computer), section "Match presentation":
  - Pick each player's card and entrance, the winner's victory and the loser's defeat, and the speed (1×, ½×, ¼×, ⅒×). "own" keeps the player's own choice.
  - Then press Versus intro, Victory, Defeat, Draw or Left early. Nothing is saved.
  - Cameras opens the camera viewer: a robot under each preset in turn, its numbers shown, with any move and Mirror.
- **From the console:**
  - `LFUI.match.preview({you: {card: 'space', entrance: 'beckon'}, foe: {card: 'comic'}})`
  - `LFPresent.viewer({cam: 'hero', move: 'kneel'})`
  - `LFPresent.speed = 0.25`
  - `LFPresent.on((name, info) => console.log(name, info))` logs every cue as it fires.
- **Headless:** `node tests/present.test.mjs <folder>` saves screenshots of each screen. `tests/avatar.test.mjs` checks the robots on both screens.

## 6. How it differs from the concept art

- **No new illustrated backgrounds.** There is no image generator in this setup. Every card with art reuses the owner's lab painting, cropped, mirrored and recoloured, with painted details, halftone and ink on top. Space, Comic and Manga are drawn in code. The concept's bespoke purple lab and orange factory need the art in section 4, #1.
- **Lettering is the game's font** (Drip, the owner's drip alphabet: css/type.css) with code drops, not hand-lettered wordmarks.
- **The BAD CHEMISTRY logo** appears in the cut to the arena, not at the top of the versus screen. The top corners hold the players' details.
- **The robots use the game's own renderer.** That means rim light, a key light and dimming, but no ink outline on the robots (the arena look keeps outlines off) and no cast shadows. The concept's hero-on-a-rock staging needs a prop model under the winner.
- **The defeats are keyframed poses** (kneel, slump, "Why?!"), not motion capture. With the robot's short legs, the kneel reads as a deep crouch with a fist to the floor.
- **Every card is open to everyone.** Players pick theirs on the profile, but there is no way to earn or unlock cards yet.
