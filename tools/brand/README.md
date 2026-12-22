# Brand pictures

Pictures of Bad Chemistry for ANYTH Studios' channels (YouTube first), made from the game's own robots, constructs and logo, never
lookalikes. Finished pictures go in `brand/` at the top of the repo: that folder stays out of git, the website and the app.

- `make-banner.sh`: the YouTube banner (2560 x 1440) from scratch, about 3 minutes. It writes `brand/youtube-banner.jpg` (upload this;
  YouTube takes at most 6 MB), `-master.png`, `-red.jpg` (the opponent in red) and `-safe-zones.jpg` (yellow: what a computer shows,
  cyan: what every phone shows).
- `robots.mjs`: any robot, in any move and suit, drawn by the game's own painter, transparent.
- `glbs.mjs` + `constructs_render.py`: any construct from its game model, in Blender, transparent.
- `logo.py`: the whole logo as one transparent picture.
- `banner.py`: lays it all out. Positions, sizes and colours are lists at the top of each part.

Run again after a robot, construct or the logo changes, so the banner shows the game as it is.
