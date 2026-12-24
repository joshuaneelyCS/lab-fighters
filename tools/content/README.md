# The clip factory

Short vertical videos of Bad Chemistry for TikTok, Instagram Reels and YouTube Shorts, made from real matches with no hands on.

```bash
node tools/content/make.mjs                    # every recipe in tools/content/recipes
node tools/content/make.mjs every-letter       # one
```

Each recipe becomes, in `clips/` (never committed):

- `<name>.mp4`: 1080x1920, 60 fps, H.264 and AAC, loudness at -14 LUFS (what the apps aim for)
- `<name>.txt`: the text to post with it, hashtags included
- `<name>.jpg`: a still for the cover

## How a clip is made

1. **Footage** (`film.mjs`). A real ranked match against the game's own bot, in the player's own 3D arena, played headless at phone size, always from **the game as it is now on GitHub's `main`** (`game.mjs`): a fresh copy of it is taken into `clips/game` whenever `main` moves, never the folder the factory runs in, which is often behind. Its sound is the game's own (the owner's recordings). The page runs on a clock that moves one frame at a time (`vclock.js`), so the film is smooth whatever the Mac is doing, and the game's sound is recorded in step with it (an offline Web Audio context). The bottom player is played by the tool with a real finger: it draws each card's letter and flicks it. Every frame, the game's log (hits, blocks, bites, the knockout) and where things are on screen go into `track.json`, and `game.json` says which game it was filmed from. One match per seed is filmed in about four minutes and kept in `clips/footage/seed-N`, until the game on `main` changes: then it is filmed again by itself, so a clip never shows an older version of the game. The match music is left out of the film's sound, so the editor can lay the same song under the whole clip without the cuts breaking it.
2. **The cut** (`make.mjs`). The countdown and FIGHT!, then the shots the script asks for (a line with `"show": "crawler"` plays over the moment an X is drawn and hatches), or the match's biggest moments, then the knockout (the game's own slow motion and announcer) and the winner's film, joined by hard cuts.
3. **The voice** (`voice.mjs`). ElevenLabs when its key is on this Mac, the free Kokoro voice otherwise. Every line is kept in `clips/cache/voice`, so a line is only ever made, and paid for, once.
4. **The words** (`cards.mjs`). A hook to open on, captions that follow the voice word by word with the word being said in lime, and the logo to end on. All in the game's own type (Exo) and the game's logo.
5. **The camera and the picture** (`edit.py`). A window into each 1080x1920 frame that leans in on a finger drawing, on hits and on the knockout, moving smoothly between them.
6. **The look** (`edit.py`, `make.mjs` look()). The footage a little brighter, its colours richer, a soft glow round its lights (the owner, 2026-12-22: "brighten it up... make it a little more aesthetic"). Dark arenas are lifted more than light ones. The words are left alone; `"look": false` keeps it as filmed.
7. **The sound**. The match's own sound effects and announcer, the song that was on Aux (it drops on FIGHT!, or at the start in a clip without the countdown, and stops for the knockout, as in the game), and the voice over both. The sound effects duck well under the voice; the song only a little (about 13 LU under it), so you hear which song it is.

## A recipe

`tools/content/recipes/<name>.json`:

```json
{
  "name": "every-letter",
  "footage": {"seed": 7},
  "hook": "Every letter is a *weapon*",
  "voice": [
    "This is Bad Chemistry. You don't tap cards. You draw them.",
    {"text": "Draw an X, and an acid crawler hatches.", "show": "crawler"},
    {"text": "Then you finish it.", "at": "ko"}
  ],
  "post": "The text to post with it. #badchemistry"
}
```

- `hook`: the opening words, shown for the first 2.4 s; `*a word*` is in lime.
- `voice`: the script, one line after another. A line can be `{"text", "show": card}` (said over the shot where that card is drawn: `spear`, `crawler`, `ball`, `bear`, `wall`) or `{"text", "at": "ko"}` (said leading into the knockout, done before the game's announcer). With no `show` lines, the cut is the match's best moments.
- `footage.seed`: which match. A new seed films a new match the first time it's used; any footage of an older game is filmed again by itself. `--refilm` films them again anyway. `--here` films this folder's own copy of the game instead of `main`'s (to try a change before it is pushed); its footage is filmed again for `main` the next time.
- **No two clips the same** (the owner, 2026-12-22: different songs "to show the variety", and "the intro every time says the same thing and that gets repetitive"). Give each its own:
  - `song`: an id from `LF_CONFIG.songs`; the arena's light show plays to it too. Left out, the game picks one.
  - `arena`: what Edit Lab could make, as parts of `js/arena-kit.js`'s catalogue: `{"theme": "night-shift"}`, `{"setting": "night-lab", "floor": "concrete-pad", "lights": "disco", "markings": "disco-lines", "lighting": {"preset": "night-shift"}}`. Neon lights at night look best. `suit`: your robot's look (`LF_CONFIG.skins`).
  - its first words and its last. A clip needn't open on the countdown: leave the `intro` shot out and it starts in the action.
  - `opener`: which opening its `-intro` version has, and in what words (below).
- Optional: `length` (seconds, default 26), `cta` (end card, default "Coming soon to iPhone"), `handle` (default @anythstudios), `tags` (`[{"text", "at"}]` labels), `music: false`, `music_vol`, `voice_vol`, `fill: true` (adds the best other moments after the script's shots), `cut` (`[[from, to], ...]` seconds, in place of the automatic cut), `end: false`.

## A staged video (one move at a time)

For explaining the game, a match can be staged instead of played: the bot is off, the board is emptied between moves, and the
other side's star, wall or crawler is put down by the script, so each shot shows one thing. `recipes/counters.json` is one
(star, then a wall against it, then an acid crawler against the wall, then a rubber hand against the crawler). One card each:
`bouncy-bomb` (banked round their wall), `croaker` (eats a crawler, a water bear, then bursts), `gravity-8-ball` (holds all they
throw while yours flies past) and `laser-bank-shot` (battery, cannon aimed sideways, a mirror turns the beam into them). The
second ten (2026-12-22): `duplicator`, `sentient-slime`, `flaming-crayon`, `molten-bunny`, `hazard-puffs`, `mimic-octopus`,
`disco-ball`, `elytra-shield`, `tree-wall` and `water-bear`. Foxfire Fungus and Springtail have none yet.

- `footage.scene`: the steps, done in order (film.mjs lists them all): `{"mark": "star"}` starts a shot; `{"p": "draw", "card": "spear", "at": [0.5, 0.62]}` draws a card with a finger on your side; `{"p": "flick", "to": "robot"}` throws it (`"of": "frog"` swipes from your newest Croaker, 8 Ball or cannon instead: it licks, rolls or aims; `"to": "mirror"` at your mirror); `{"p": "turn", "by": -45}` turns your newest mirror; `{"b": "shoot" | "wall" | "crawl" | "hand" | "frog" | "well" | "laser" | any card, "at": [x, y], "to": [x, y]}` is the other side's move (never short of a slot); `{"until": "hit"}` waits for the game to log that; `{"clear": true}` empties the board. Places are fractions of the board: x across, y from their end (0) to yours (1). Keep moves near the middle line: things walk and fly slowly. Know the card's clock: a cannon fires 5 s after it is aimed and a mirror lasts 5 s, so aim first, then the mirror.
- More for the newer cards: a draw can take `"size"` (the letter's height). A flick can take `"hold": seconds` (the finger stays down, aiming: it shows where the Molten Bunny will land, or the Hazard Puffs' mark). `"of": "puffs"` pulls the bag just far enough for a puff to land on `"to"`; its reach is 0.55 of the board, so stand the bag near the middle to hit the robot. Levels are set with `{"js": "Object.assign(LF.G.b.lv,{wall:6})"}` (`p` for yours), again after every `clear`. A cannon needs its battery close by (30 or 40 of the board's 400 across), with a Disco Ball straight in front of it. Their rubber hand catches a crayon, a bunny or a puff and throws it back.
- `shots`: one per mark, in order: `voice` (a line, or lines; `{"text": "Boom!", "on": "hit"}` is said as that happens), `tag` (what you draw, two spaces, the card's name: `h  Molten Bunny`; the shape stays as written, the name goes in capitals), `skip` (seconds of its footage to leave out at its start, when its words are shorter than its picture) and `cam`: `{"follow": true, "zoom": 1.5}` glides after what's happening, `{"at": [0.5, 0.3], "zoom": 1.6, "to": {"at": [0.5, 0.5], "zoom": 1}}` moves from one framing to another (fractions of the frame).
- The cut is tight, like a Short (`tight.mjs`; the owner, 2026-12-21: "remove all pauses"): the words run line after line, a breath apart, and the picture is cut to them. A shot cuts as the next words start; a line said `on` a moment still lands on it, because the footage before it is shortened: stretches where nothing moves are cut out (a jump cut nobody sees), then what's travelling (a star in flight, a rolling bomb) plays faster, up to 2.2x. The countdown, FIGHT! and each moment a line is said on play as they happened. Where even that can't make room, the words wait and `make.mjs` says where (`the words wait 0.5 s at bank`); words still busy when their moment comes are reported too (`the words come 0.6 s late at eat`). `"linger"` (seconds) on the last shot keeps the picture that long after its last moment, before the end card. `"skip"` (seconds) starts a shot later in its footage, `"tight": false` in a recipe gives the older cut, where the words wait for the action.
- `opening`: the game introduced first (`recipes/parts/opening.json`: its name, one on one against real players, you draw your cards, a star to hit them, a wall against theirs; the owner's framing, 2026-12-21). `"always"` puts it first; `"both"` makes the clip twice, `NAME.mp4` jumping straight in and `NAME-intro.mp4` with the opening, to see which keeps people watching. A `{"story": true}` step marks where the recipe's own story starts: with the opening, its steps before that (its own short intro) and its shots before the next mark are left out. The opening's shots are `intro`, `arena`, `star` and `wall`: a story's shots need other names. `"opener": {"part": "opening-cold", "say": {"intro": ..., "star": [...]}}` picks another opening and gives its shots this clip's own words: `opening` (name, both players, a star, a wall), `opening-cold` (the hit first, then what game it is), `opening-defend` (block theirs, then hit back), `opening-letters` (three letters, three cards, all thrown). Vary both from clip to clip.
- **Get the timing right before filming for real.** `make.mjs NAME --plan` takes a quick look at the scene (a picture in ten, kept in `footage-quick/`), reads the voice and prints when each line is said, and which words come late or whose picture runs out first.
- `outro`: a line said over the end card. `caption_y`: where the captions sit (0.27: above the action).
- A staged match is filmed at 1728x3072, so close-ups stay sharp, and again whenever its scene changes.

Write the way a creator talks, not like an ad: "Okay, but what if you hate walls?", "Well...", "right back at 'em!". Directions in brackets set the voice's mood; they are never said or shown. Pick the one that says what the line means:

| What the line is | Direction |
|---|---|
| A hit, a boom, a hook | `[excited]` |
| A dry joke ("splat.", "He's fine.") | `[deadpan]` |
| Teasing them ("Good luck.", "That's cute.") | `[sarcastic]` |
| Up to something ("Let me show you.") | `[mischievously]` |
| It worked better than it should | `[impressed]`, `[surprised]` |
| A question to the viewer | `[curious]` |
| Now and then | `[warmly]`, `[dramatically]`, `[sheepishly]`, `[nervously]`, `[relieved]` |

**`[laughs]` hardly ever:** the owner found him "way too giggly" (2026-12-23), when 41 lines had one. At most one in a clip, never in an opening (every clip with that opening would have it); `tests/content.test.mjs` checks. A mood runs on into the next line, so give the line after a dry one its own.

Keep scripts short: about 2.8 words a second, 50 to 65 words for a 26-second clip. Short lines, a direction only where the moment lands (the owner, 2026-12-21: "a tiny bit more animated, not overly"). Say only what the clip shows and what the game does.

## The voice

- **ElevenLabs**: the API key is in `~/.lab-fighters/elevenlabs.key` (one line; never in the repo). The voice is Luke, a gaming commentator from ElevenLabs' shared library (the owner asked for a YouTuber who plays games), on ElevenLabs' v3 model at its loosest setting (Creative), because v2 sounded monotone to the owner. A clip's lines are read in one take, the way a person records a voiceover, then cut at the lines and laid where they belong; each new take is a new performance, so a clip made again sounds a little different. `takes` (3) reads the script that many times and keeps the liveliest (`voice_lively.py`: how far the pitch moves, less for a take that drags, and less for one that laughs more than its script says, heard by `voice_laughs.swift`), since some readings come out flat or robotic; what each scored is kept beside the take (`.pick.json`). Fewer "..." in the lines: long pauses are what sound most like a machine. `tempo` plays v3 a little quicker. `node tools/content/voice.mjs --voices` lists the account's own voices; any voice's id goes in `voice.json` (every clip), or `voice_id` in a recipe (that clip). `node tools/content/voice.mjs --voice ID "a line"` tries one. A paid plan is needed to use it in ads (the account has one).
- **Kokoro** (the backup, free, Apache 2.0): runs on this Mac. Its voice and speed are in `voice.json`. It gives no word timings, so its captions follow an estimate.
- `--engine kokoro` or `--engine elevenlabs` picks one for a run.

When posting a clip with a made voice, turn on the app's AI-generated label (each `.txt` says so).

## Setting up

`tools/content/setup.sh` makes the factory's Python (`~/.lab-fighters/content-venv`: Pillow, MLX and the Kokoro voice, about 1.9 GB in all) and checks the voice. It also needs ffmpeg and the headless browser the tests use (`PLAYWRIGHT_CORE`, `CHROME_SHELL`). Everything runs headless; filming uses the graphics chip (`--no-gpu` to film in software).

## Footage for other uses

`node tools/content/film.mjs --out DIR --seed N` films a match on its own (the game as it is on `main`; `--here` for this folder's copy): frames, `game.wav`, `track.json` and `game.json`, ready for any editor. `--every 10` takes a picture only every ten frames: a scene can be looked over in about 15 s before it is filmed for real.
