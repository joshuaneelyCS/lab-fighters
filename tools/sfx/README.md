# ElevenLabs sounds for the moments that had a code-made beep

**None of these is in the game until the owner has said yes to it.** 58 are, 55 since 18 December 2026, the fungus's death since the 19th and the end of a match's two since the 30th (`js/sounds.js`); 10 were turned down and made again; the menus' are still to be picked. The victory films' are the exception: the owner asked for them outright on 21 December 2026, so they are in (`js/cine-sounds.js`) before being picked, and may still be sent back. So are the Sentient Slime's four (`TRIAL` in `picks.mjs`), in "for now" at the owner's request the same day: they are on the page too, and move to `MATCH` once picked.

| File | What it does |
|---|---|
| `sounds.mjs` | the list: 113 moments, when each plays, the hook it belongs to, and what ElevenLabs is asked for |
| `make.mjs` | makes them: asks, trims, sets an even loudness, ranks the takes and puts the best in `ready/` |
| `picks.mjs` | what the owner said: which are in the game, and which moments are to stay silent |
| `embed.mjs` | puts the ones they said yes to in the game: `js/sounds.js` |
| `listen.swift` | Apple's sound classifier, on this Mac; `make.mjs` ranks with it. Nobody has heard a take until the owner does |
| `victory.mjs` | the victory films' music, photo and movement: asks, cuts, lines them up with the films and builds `js/cine-sounds.js` (CINEMATICS_GUIDE.md, section 7) |
| `tension.mjs` | the end of a match (2026-12-30): the announcer's "Double speed!" and the heartbeat of health in the red. Asks, cuts, treats and puts them in `ready/`; both in the game since that day |
| `films.mjs` | the victory films as they look and sound in the game, as videos (headless) |
| `page.mjs`, `page.html` | the owner's listening page, as a folder to put up as a **private** artifact (film the victory films first, with `films.mjs`, so it shows them as they are now) |

```bash
node tools/sfx/make.mjs crawler-bite --again
```

makes new takes of one sound (about 11 credits a second of sound; the old takes stay in the running). `--takes 0` ranks again without paying.

Everything lands in `source_assets/sounds/elevenlabs/`, never in git. From a scratch copy of the repo, point `LF_SFX` at that folder. The key is `~/.lab-fighters/elevenlabs.key`.

## After the owner has picked

Each pick is a document in the page's database, `picks/<sound id>`: `pick` is `a`, `b`, `c`, `all` (a set of variations), `redo` or, for one already in the game, `out`, with a `note`, and `takes` names the files it was about. They may also just tell Claude.

1. **Redo:** in `sounds.mjs`, give the sound `round: 2` (one more than it had), `takes: 3`, and `ways`: three different ideas of it. `ban` is what must not be heard in it. Their taste so far: horns, jingles, chimes and comic sounds are cheesy; the new card's burst, a boom and then a glitter of sparks, is the favourite.
2. **Yes:** add it to `MATCH` or `REST` in `picks.mjs` (and the take to `TAKE`, if not the first), then

   ```bash
   node tools/sfx/embed.mjs
   ```

   - It plays wherever the game says `sfx('<its id>')`, or an older name listed in `SFXREC` in `index.html`. `SFXHOW` there says how: pitch, loudness, cut to a length. One name, one moment: a moment with no sound keeps a name with none.
   - `MATCH` sounds are unpacked as a match starts, the others the first time they are wanted. Keep it so: the iPhone's web view is short of memory.
   - `tLoud` in `list.json` is when a sound's loudest moment comes, in seconds. Time the animation to it.
   - Raise `js/sounds.js?v=` in `index.html`, and run `tests/picked-sounds.test.mjs`.
3. **No, or out:** into `NO` in `picks.mjs`, and embed again.
4. Tick it off in `SOUNDS_TO_MAKE.md`, build the page again and put up what changed.

## The end of a match

The owner ticked both on 30 December 2026: the announcer's first take ("Double speed!") and the heartbeat's third (dark, an electric edge).

- `callHit()` in `index.html` plays `double-speed` with the horn, only when the number is 2×: the Balance Lab can make it another.
- `hp-low` is one beat, its two thumps 0.2 s apart as the bar's two jumps are. `heartSnd()` plays it on every beat of the bar. Change `hpbeat` or `hpBeat` and the sound has to follow (`GAP` in `tension.mjs`; a beat is never shorter than the sound).
- What the page plays for a heartbeat is ten beats, quickening; the single one is the WAV in `ready/`, which `embed.mjs` takes.

## The licence

ElevenLabs' sound effects may be used in a game on the owner's plan, but not handed out as sound files or a library. So the listening page stays private, and the raw files stay out of this repo. Its **Music** has tighter terms for games, so the stingers and beats here were made with the sound effects model instead. (Terms read 18 December 2026.)
