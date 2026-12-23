# Match presentation: the versus and victory / defeat screens

How the versus screen (before a ranked match) and the victory / defeat screen (after it) are built, how to add a Title
Card, how to tune the layout and moves, which art is the owner's, and how to preview it all without playing a match.

Between the knockout and the victory / defeat screen, the winner's victory cinematic plays: CINEMATICS_GUIDE.md.

**The design (the owner's, 2026-12-17).** Both screens are the same underground fight poster: two stages, one above the
other, cut apart by one thin lime line that rises to the right. **You are always on the top stage, win or lose, and your
opponent on the bottom one.** The floor is the owner's black concrete. The upper robot stands on the right with its words on
the left; the lower one the other way round. Big leaning capitals for VS, VICTORY, DEFEAT and DRAW; small, clean, upright
letters for everything else. Lime light on you before the match and on the winner after it, petrol blue on the other.

## 1. How it is built

| File | What it does |
|---|---|
| `js/present.js` (`LFPresent`) | The engine. One layout (`plan`, `arrange`) and one clock for both screens: the stages' slides, the shake, the robots and their floors, and a timeline of cues (CSS classes and sounds). Also the camera presets, entrances, victories, defeats, the display lettering and the sound hooks. |
| `js/present-cards.js` (`LFCards`) | The Title Card registry: what is behind each player. Black Concrete (everyone's, unless they pick another), Comic and Manga. Each is plain data. |
| `css/present.css` | Every layer's look and the one-shot animations (the line, the lights striking, the words, the rewards). |
| `js/ui/match.js` | Decides who is shown on the versus screen (`players()`), then calls `LFPresent.versus`. Tap to skip. Against a real player it stays up till both phones are ready (`hold`), and a tap only says you have seen it. `duel()`: the same before a round with a friend, kept up till both phones have shown it. |
| `js/ui/results.js` | Decides what the result screen shows (your rewards, FIGHT AGAIN and OKAY), then calls `LFPresent.result` and adds the reward cues to its clock. After a round with a friend (`rec.duel`) there are no rewards: from the second round on, how many each has won, and a line over the buttons while someone waits for a rematch or has left. |
| `js/avatar.js` | The robot renderer, with a key light and dimming for the stage (`lit`, `key`, `keyDir` on a figure) and the light and shadows on its floor (`floor` on a view). What the robots do is in `js/moves.js`, on the rig: ANIMATION_GUIDE.md. |

Nothing in the presentation changes a save. Matchmaking, the match and the rewards are settled before it runs, so skipping
it never loses anything.

**The layers, back to front.** Each one is its own element, so it can be driven on its own:

1. `.half` (one per player: `.top` is you, `.bot` them): the player's Title Card. `.px-bg` is the backdrop (painted once per screen, never per frame), `.px-light` the light behind the robot. A drawn card also has `.px-lines`, its focus lines, and `.pfx`, its effects (CSS only).
2. `.px-div`: the line.
3. `.px-word`: VICTORY, DEFEAT or DRAW. Behind the robots, so a raised fist is never covered.
4. `.px-3d`: both robots on one WebGL canvas. First each stage's floor (pools of light, the shadows under the boots), kept inside its stage, then the robots, free to reach over the line.
5. `.who`: each player's name and, on the results, your rewards. Then `.px-vs`, `.px-flash`, and `.px-trans` (the ink wipe with the logo into the arena).

**The versus screen.**

- **0-1.18 s:** both stages race in at once, each from its side, under one swoosh. They are dark: two fighters backlit, a gap between them.
- **1.18 s:** the stages slam shut, the line cuts across, the lights strike (a flash, a dropout, then full) and each robot is there in its entrance pose. At 1.24 s VS comes at the screen huge, hangs there, and slams down across the line at 1.58 s.
- **1.68 s on:** each player's name comes up beside their robot, with their lab clearance under it.
- **2.12 s:** under that, whose arena it is and who has the music (the owner, 2026-12-23). The player at home gets the **Home arena** mark; the other one's record rolls in from their edge and turns, with **On Aux** and the song's name in the song's colour. `meet({home, song})` on the scene fills it in, and may be called again when more is known.
  - It is settled before the match, which then keeps to it: `meetNew` in index.html picks both records and works out whose arena it is, and `auxNew` plays what the poster showed.
  - Against someone real, both phones say their Rank, level and record while the poster is up (presence `pv`). A phone with an older game doesn't: its record shows blank, with no title.
- **Into the arena:** it holds until 0.42 s before the end (`LF_CONFIG.matchmaking.versus`, 5.4 s), then the ink wipe and logo cut to the arena, where the countdown starts.

**The victory / defeat screen.**

- The stages race in dark. At 0.5 s the winner's lights strike lime and VICTORY slams in; at 0.78 s the loser's come on blue, dimmer, and DEFEAT comes down. The winner is the bigger robot with the bigger word, whichever stage they are on. A draw: both applaud, both words say DRAW.
- At the strongest moment of the winner's move the lights flare on it.
- From 1.15 s your rewards come up under your name, one at a time, a picture and a number each: credits, Chemical X (it counts up, or down), and a specimen case if that Chemical X reached one (they come from the clearances' milestones, so most matches have none).
- Nothing here says what else the match unlocked (the owner, 2026-12-17): a clearance has its own celebration on the way out, the Bad Pass and the flask fill on Home.
- Last, the credits fall and fly into their pile (js/ui/credits.js).
- **FIGHT AGAIN** goes Home and presses FIGHT for you (unless new cards are waiting there). **OKAY** goes Home. A new clearance's celebration comes first either way.

**Skipping and reduced motion.** A tap jumps the clock to the end and fires every cue at once (`.px-skip` turns their
animations off), so the end state is always the same, every reward shown. With reduced motion the scene opens on the
finished picture. Without WebGL every layer but the robots is the same, and each stage shows its player's icon.

**Performance.**
- The backdrops are painted once into canvases.
- The words are shapes (SVG), never painted again.
- Only the robots draw each frame.
- A card's artwork loads while the search runs, after the FIGHT tube has shot the robot away (js/ui/launch.js), never under it.

**Online.** Your Title Card and entrance go out with your profile (`card`, `entrance`), and the server
(`server/src/index.js`) passes them to your opponent. One this version doesn't have (an older app's) shows as Black Concrete.

## 2. Adding a Title Card

A card is one entry in `js/present-cards.js`. Nothing else changes. A real floor, like Black Concrete:

```js
add({id: 'steel', name: 'Steel Deck', short: 'Steel', stage: true,
  pal: {base: '#a8d80e', deep: '#040506', hi: '#f7ffb8', ink: '#050607', glow: '#d6ff2a', rim: [0.78, 1, 0.16]},
  art: {src: 'data:image/webp;base64,...', floor: 0.8, pools: [0.19, 0.81]}, lines: 0, halftone: {ink: 0, light: 0}});
```

- **`stage: true`:** a real floor. The screen's own light falls on it (lime or blue), and nothing is drawn over it. Without it the card is a drawn one, like Comic: it keeps its own light, focus lines and effects, and the words over it get an ink outline.
- **`name`, `short`:** its full name, and the one word on its tile in the picker.
- **`pal`:** its colours: `base`, `deep` (shadows), `hi` (light), `ink` (outlines and halftone), `glow` (the light behind the robot), `rim` (the robot's rim light, `[r, g, b]` from 0 to 1). The victory film paints in them too.
- **`art`:** optional.
  - `src`: the picture, as a `data:` URL (a file under `media/` shows, but the profile and the film can't copy it on a page opened from disk). `node tools/present_art.mjs concrete` makes ours.
  - `floor`: how far down the picture the boots stand, 0 to 1. `pools`: where its brightest patches of floor are across, for the robot on the left and the one on the right.
- **`paint`:** painted details: `burst`, `manga`. Add more in `PAINTERS`. **`fx`:** animated effects: `sparks`. Add more in `FX` plus a `.pfx-<id>` rule in `css/present.css`.
- **`lines`, `halftone`:** how strong the focus lines and the two dot screens are, from 0 to 1.

Cards can also be added at runtime with `LFCards.add(def)`. A player's card is `LFProgress.pro.look.card`, set with
`LFProgress.setLook('card', id)` (also `'entrance'` and `'title'`). Unknown ids fall back to `LF_CONFIG.present.defaults`:
Black Concrete for everyone. Bots pick from `LF_CONFIG.present.botCards`, mostly Black Concrete too.

## 3. Layout, cameras, moves and timing

All of these are in `js/present.js`:

- **`plan(W, H, kind, o)`:** where each robot's boots are, how tall it is, and its words' column, for any screen size. `arrange` then sets the words in that column, level with the robot's middle; a long name gets smaller until it fits.
- **`SEAM`:** where the line meets the left and right edges. Keep the clip-paths of `.half.top` and `.half.bot` in `css/present.css` in step with it.
- **`LIGHT`:** the two lights, lime and blue: behind the robot, on the floor, on the robot's edge.
- **`CAMS`:** where a robot is seen from: `az` (how far round to its left, radians, mirrored for the robot on the left), `el` (up; under 0 looks up at it), `fov`. Its boots stay on their spot whatever the camera.
- **`ENTRANCES`:** the move (any clip in `js/moves.js`) and when it starts. Add one, and it can be picked.
- **`VICTORIES`:** one per celebration. `freeze`: its strongest moment, where the lights flare (and Customize takes its picture). `cam`: another camera.
- **`DEFEATS`:** the move, and how far toward its edge it stands (`out`). A defeat's thuds and shakes are its clip's own events.
- **`GLYPHS`:** the display lettering, one shape per letter, A to Z (capitals only). The victory films' words use them too.
- **Timing:** `VS` sets the versus timeline and `RS` the result's. The rewards' moments are in `js/ui/results.js` (`sc.at(seconds, f)`).

## 4. Art and sound

### Art

| Picture | Where | Whose |
|---|---|---|
| The black concrete floor | in `js/present-cards.js` (`CONCRETE`), from `source_assets/results/concrete.webp` | the owner's |
| FIGHT AGAIN, OKAY | `media/present/again.webp`, `okay.webp`, from `source_assets/results/buttons.webp` | the owner's |
| Chemical X | `media/present/chem-x.webp` | the owner's barrel, rendered by `tools/chemx` |
| Credits | `media/present/credits.webp` | a stack of credits with nothing behind it (the Shop's own stands on its floor) |
| The specimen case | the game's own three (`LFUI.caseImg`) | the owner's models |

`node tools/present_art.mjs [concrete|buttons|chem]` makes them again from `source_assets/results`.

### Sound

Export these as WAVs into `~/Desktop/Lab Fighters Sounds/Lab Fighters Sound Lab/`, the same as the others (they are also
listed in `SOUNDS_TO_MAKE.md`, section 6). Each one replaces a code-made placeholder through `LFPresent.SOUNDS`: one
line each, or `LFPresent.sound(name, fn)`.

The versus screen's own are the owner's recordings already (15 December 2026): the two stages' swoosh, which builds for 0.67 s and so
is started early, as the opponent is found (`LFPresent.swoosh`), the sides slamming together, and VS with the knockout's thud under it.

| Export as | Cue | Plays when | Length |
|---|---|---|---|
| Panel Whoosh | `entrance` | the stages race in on the results screen | about 0.4 s, the peak 0.15 s in |
| Victory Reveal | `victory` | VICTORY slams in and your lights strike (if they won, the Slam plays instead) | about 1.5 s, a sting |
| Defeat Reveal | `defeat` | DEFEAT comes down beside your robot (if they lost, the Thud plays instead) | about 1.2 s, funny-sad, not crushing |
| Draw Reveal | `draw` | DRAW lands on both stages | about 1 s |
| Defeat Thud | `thud` | a fist hits the floor in the kneel; the arms thrown up in "Why?!" | about 0.3 s |
| Reward Pop | `reward` | each reward pops up | about 0.25 s, rising with each |
| Reward Count | `count` | each step of a number counting up | about 0.04 s, its pitch rises with the count |
| Into The Arena | `toBattle` | the ink wipe and logo, cutting to the match | about 0.5 s whoosh into a hit |

## 5. Previewing without a match

- **Players: the profile.** Under the robot, **Title Card** (Concrete, Comic, Manga) and **Entrance** (Point, Guard, Come on, Flex). The robot stands on the chosen card and acts out the chosen entrance. **VS** in the robot's corner plays the versus screen over the profile, against a made-up opponent; a tap ends it and nothing starts. All cards are open to everyone for now.
- **The DEV sheet** (`?dev=1` in the address, or served from this computer), section "Match presentation":
  - Pick each player's card and entrance, the winner's victory and the loser's defeat, and the speed (1×, ½×, ¼×, ⅒×). "own" keeps the player's own choice.
  - Then press Versus intro, Victory, Defeat, Draw or Left early. Nothing is saved.
  - Cameras opens the camera viewer: a robot under each preset in turn, its numbers shown, with any move and Mirror.
- **From the console:**
  - `LFUI.match.preview({you: {card: 'manga', entrance: 'beckon'}, foe: {card: 'comic'}})`
  - `LFPresent.viewer({cam: 'hero', move: 'kneel'})`
  - `LFPresent.speed = 0.25`
  - `LFPresent.on((name, info) => console.log(name, info))` logs every cue as it fires.
- **Headless:** `node tests/present.test.mjs <folder>` saves screenshots of each screen. `tests/avatar.test.mjs` checks the robots on both screens.
