# Brand pictures

Pictures of Bad Chemistry for ANYTH Studios' channels (YouTube first), made from the game's own robots and logo, never
lookalikes. Finished pictures go in `brand/` at the top of the repo: that folder stays out of git, the website and the app.

- `make-banner.sh`: the YouTube banner (2560 x 1440) from scratch, about a minute. It writes `brand/youtube-banner.png` (upload this:
  lossless and under YouTube's 6 MB), `-red.png` (the opponent in red) and `-safe-zones.jpg` (yellow: what a computer shows,
  cyan: what every phone shows).
- `banner.py`: the layout. Kept clean on purpose (the owner, 2026-12-21: the first, busy version was "too cluttery", "fuzzy",
  the logo hard to see): the logo between two big robots, colour from neon light and two paint splashes, no soft halos or grain,
  the logo on a dark patch. The floor is glossy tile in the robots' own perspective, and they stand on it (shadows at the soles).
- `robots.mjs`: any robot, in any move and suit, drawn by the game's own painter, transparent, and its true mirror image in a
  glossy floor (`banner-robots.json` for the banner; `drop` lowers a move that leaves it off the floor, and banner.py warns if one floats).
- `logo.py`: the whole logo as one transparent picture.
- `glbs.mjs` + `constructs_render.py`: any construct from its game model, in Blender, transparent (for other pictures).

Run again after the robot or the logo changes, so the banner shows the game as it is.
