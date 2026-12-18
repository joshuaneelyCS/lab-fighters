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

1. **Footage** (`film.mjs`). A real ranked match against the game's own bot, in the night club, played headless at phone size. The page runs on a clock that moves one frame at a time (`vclock.js`), so the film is smooth whatever the Mac is doing, and the game's sound is recorded in step with it (an offline Web Audio context). The bottom player is played by the tool with a real finger: it draws each card's letter and flicks it. Every frame, the game's log (hits, blocks, bites, the knockout) and where things are on screen go into `track.json`. One match per seed is filmed once, in about four minutes, and kept in `clips/footage/seed-N`. The match music is left out of the film's sound, so the editor can lay the same song under the whole clip without the cuts breaking it.
2. **The cut** (`make.mjs`). The countdown and FIGHT!, then the shots the script asks for (a line with `"show": "crawler"` plays over the moment an X is drawn and hatches), or the match's biggest moments, then the knockout (the game's own slow motion and announcer) and the winner's film, joined by hard cuts.
3. **The voice** (`voice.mjs`). ElevenLabs when its key is on this Mac, the free Kokoro voice otherwise. Every line is kept in `clips/cache/voice`, so a line is only ever made, and paid for, once.
4. **The words** (`cards.mjs`). A hook to open on, captions that follow the voice word by word with the word being said in lime, and the logo to end on. All in the game's own type (Exo) and the game's logo.
5. **The camera and the picture** (`edit.py`). A window into each 1080x1920 frame that leans in on a finger drawing, on hits and on the knockout, moving smoothly between them.
6. **The sound**. The match's own sound effects and announcer, the song that was on Aux (it drops on FIGHT! and stops for the knockout, as in the game), and the voice over both with the rest ducked under it.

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
- `footage.seed`: which match. A new seed films a new match the first time it's used. `--refilm` films them again (after the game changes).
- Optional: `length` (seconds, default 26), `cta` (end card, default "Coming soon to iPhone"), `handle` (default @anythstudios), `tags` (`[{"text", "at"}]` labels), `music: false`, `music_vol`, `voice_vol`, `fill: true` (adds the best other moments after the script's shots), `cut` (`[[from, to], ...]` seconds, in place of the automatic cut), `end: false`.

Keep scripts short: about 2.5 words a second, 50 to 60 words for a 26-second clip. Say only what the clip shows and what the game does.

## The voice

- **ElevenLabs**: put the API key in `~/.lab-fighters/elevenlabs.key` (one line; never in the repo). `node tools/content/voice.mjs --voices` lists the account's voices; put the chosen `voice_id` in `voice.json`. A paid plan is needed to use it in ads.
- **Kokoro** (the backup, free, Apache 2.0): runs on this Mac. Its voice and speed are in `voice.json`. It gives no word timings, so its captions follow an estimate.
- `--engine kokoro` or `--engine elevenlabs` picks one for a run.

When posting a clip with a made voice, turn on the app's AI-generated label (each `.txt` says so).

## Setting up

`tools/content/setup.sh` makes the factory's Python (`~/.lab-fighters/content-venv`: Pillow, MLX and the Kokoro voice, about 1.9 GB in all) and checks the voice. It also needs ffmpeg and the headless browser the tests use (`PLAYWRIGHT_CORE`, `CHROME_SHELL`). Everything runs headless; filming uses the graphics chip (`--no-gpu` to film in software).

## Footage for other uses

`node tools/content/film.mjs --out DIR --seed N` films a match on its own: frames, `game.wav` and `track.json`, ready for any editor.
