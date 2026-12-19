# Puts a recorded sound into index.html as one line, const <NAME> = {vol, src}, beside the others before the sound code
# (`// ---------- sound ----------`). The game has these:
#
#   python3 tools/sound_embed.py source_assets/sounds/tap.mp3   --name TAPSND   --keep 1.0  --vol 0.3   # every swipe, and taps that aren't on a button
#   python3 tools/sound_embed.py source_assets/sounds/fight.mp3 --name FIGHTSND --keep 1.25 --vol 0.4   # the Fight tab
#   python3 tools/sound_embed.py source_assets/sounds/lab-tab.wav --name LABSND --keep 1.7 --fade 0.3 --vol 0.4   # the Laboratory tab
#   python3 tools/sound_embed.py source_assets/sounds/shop-tab.wav --name SHOPSND --keep 1.5 --fade 0.3 --vol 0.4   # the Shop tab
#   python3 tools/sound_embed.py source_assets/sounds/sandbox-tab.wav --name SANDSND --keep 1.45 --fade 0.25 --vol 0.4   # the Sandbox tab
#   python3 tools/sound_embed.py source_assets/sounds/fight-cinematic.wav --name GOSND --keep 2.4 --fade 0.5 --vol 0.8   # FIGHT on Home: the punch with the
#     announcer's "Fight!" over it, mixed by tools/fight_press_mix.py (until 2026-12-13 it was fight-button.wav, --keep 1.8 --fade 0.12)
#   python3 tools/sound_embed.py source_assets/sounds/salt-summon.wav --name SALTSUMMON --keep 1.7 --fade 0.15 --vol 0.3  # the Salt Ninja Star:
#   python3 tools/sound_embed.py source_assets/sounds/salt-throw.wav  --name SALTTHROW  --keep 1.8 --fade 0.3  --vol 0.5  #   forming, thrown,
#   python3 tools/sound_embed.py source_assets/sounds/salt-impact.wav --name SALTHIT    --keep 1.15 --fade 0.2 --vol 0.55 #   and hitting
#   python3 tools/sound_embed.py source_assets/sounds/hand-deploy.wav --name HANDUP    --keep 3.1 --fade 0.5 --vol 0.5   # the Rubber Hand: up
#   python3 tools/sound_embed.py source_assets/sounds/hand-catch.mp3  --name HANDCATCH --keep 0.75 --fade 0.2 --vol 0.6 #   and catching
#   python3 tools/sound_embed.py source_assets/sounds/hand-swing.wav  --name HANDSWING --keep 1.2 --fade 0.25 --vol 0.4 #   swinging round and throwing
#   python3 tools/sound_embed.py source_assets/sounds/wall-deploy.wav --name WALLUP    --keep 2.8 --fade 0.35 --vol 0.28 # the Silica Wall coming up
#   python3 tools/sound_embed.py source_assets/sounds/wall-break.wav  --name WALLBREAK --keep 2.2 --fade 0.4 --vol 0.34  #   and broken
#   python3 tools/sound_embed.py source_assets/sounds/laser-charge.wav --name LASERCHARGE --keep 6.9 --fade 0.03 --vol 0.26  # the Laser Cannon charging
#   python3 tools/sound_embed.py source_assets/sounds/laser-shot.wav   --name LASERSHOT   --keep 4.0 --fade 0.5 --vol 0.28   #   and firing
#   python3 tools/sound_embed.py source_assets/sounds/laser-down.mp3   --name LASERDOWN   --keep 4.2 --fade 0.6 --vol 0.34   #   and powering down
#   python3 tools/sound_embed.py source_assets/sounds/laser-deploy.wav --name LASERDEPLOY --keep 4.8 --fade 0.4 --vol 0.3     # the Laser Cannon building itself up
#   python3 tools/sound_embed.py source_assets/sounds/count-3.wav     --name ANN3     --keep 1.2 --fade 0.5 --vol 0.5    # the countdown's announcer, over the
#   python3 tools/sound_embed.py source_assets/sounds/count-2.wav     --name ANN2     --keep 1.2 --fade 0.5 --vol 0.48   #   loudspeakers: 3, 2, 1, FIGHT!
#   python3 tools/sound_embed.py source_assets/sounds/count-1.wav     --name ANN1     --keep 1.2 --fade 0.5 --vol 0.55   #   (cut into words and given the PA's
#   python3 tools/sound_embed.py source_assets/sounds/count-beep.wav  --name COUNTBEEP --keep 0.95 --fade 0.25 --vol 0.42  # and its beeps and horn (the owner's
#   python3 tools/sound_embed.py source_assets/sounds/count-horn.wav  --name COUNTHORN --keep 2.0 --fade 0.7 --vol 0.5     #   321 Beep and Horn, cut by tools/count_beeps.py)
#   python3 tools/sound_embed.py source_assets/sounds/count-fight.wav --name ANNFIGHT --keep 1.4 --fade 0.6 --vol 0.78   #   sound by tools/announcer_pa.py)
#   python3 tools/sound_embed.py source_assets/sounds/ball-summon.wav --name BALLSUMMON --keep 2.0  --fade 0.4  --vol 0.45  # the Bouncy Bomb: blown up,
#   python3 tools/sound_embed.py source_assets/sounds/ball-roll.wav   --name BALLROLL   --keep 10.45 --fade 0.5 --vol 0.45  #   flicked and rolling off,
#   python3 tools/sound_embed.py source_assets/sounds/ball-line-1.wav --name BALLLINE1  --keep 1.9  --fade 0.12 --vol 0.34  #   one of its four voice lines
#   python3 tools/sound_embed.py source_assets/sounds/ball-line-2.wav --name BALLLINE2  --keep 2.2  --fade 0.12 --vol 0.38  #   just after its fuse catches
#   python3 tools/sound_embed.py source_assets/sounds/ball-line-3.wav --name BALLLINE3  --keep 1.1  --fade 0.12 --vol 0.27  #   (the four cut out of the owner's
#   python3 tools/sound_embed.py source_assets/sounds/ball-line-4.wav --name BALLLINE4  --keep 1.2  --fade 0.12 --vol 0.24  #   Bomb Rolling + Voice Lines),
#   python3 tools/sound_embed.py source_assets/sounds/ball-bounce.mp3 --name BALLBOUNCE --keep 1.3  --fade 0.6  --vol 0.45  #   and coming off things
#   python3 tools/sound_embed.py source_assets/sounds/ball-boom.mp3   --name BALLBOOM   --keep 2.2  --fade 0.8  --vol 0.4   #   and going off
#   python3 tools/sound_embed.py source_assets/sounds/crawler-deploy.wav --name CRAWLHATCH --keep 3.0 --fade 0.4 --vol 0.34 # the Acid Crawler hatching out of its egg
#   python3 tools/sound_embed.py source_assets/sounds/crawler-walk.wav --name CRAWLWALK --loop 0.15 5.6 0.3 --squash --vol 0.15    # the Acid Crawler walking (it goes round)
#   python3 tools/sound_embed.py source_assets/sounds/crawler-eating-silica.wav --name CRAWLEAT --cut 1.2 --keep 4 --fade 0.2 --vol 0.5   # the Acid Crawler eating
#   python3 tools/sound_embed.py source_assets/sounds/crawler-dying.wav --name CRAWLDIE --keep 1.25 --fade 0.3 --vol 0.45  # the Acid Crawler killed
#   python3 tools/sound_embed.py source_assets/sounds/crawler-pop-small.mp3 --name SACPOP1 --keep 0.9 --fade 0.2 --vol 0.55  #   and its sac blowing up, up to a third full
#   python3 tools/sound_embed.py source_assets/sounds/crawler-pop-medium.mp3 --name SACPOP2 --keep 1.8 --fade 0.7 --vol 0.42 #   and up to two thirds
#   python3 tools/sound_embed.py source_assets/sounds/crawler-pop-full.mp3 --name SACPOP3 --keep 2.3 --fade 0.8 --vol 0.42    #   and fuller, or full and exploding
#   python3 tools/sound_embed.py source_assets/sounds/line-break.mp3  --name LINEHIT    --keep 0.9  --fade 0.35 --vol 0.33  # anything hitting a side's line
#   python3 tools/sound_embed.py source_assets/sounds/robot-hit.wav   --name ROBOTHIT   --keep 1.5  --fade 0.4  --vol 0.5   # a hit on a robot itself (double)
#   python3 tools/sound_embed.py source_assets/sounds/ko-impact.mp3   --name KOHIT      --keep 1.9  --fade 0.6  --vol 0.62  # the knockout: a big impact,
#   python3 tools/sound_embed.py source_assets/sounds/ko-1.wav        --name KOLINE1    --keep 2.65 --fade 0.7  --vol 0.51  #   then one of the announcer's
#   python3 tools/sound_embed.py source_assets/sounds/ko-2.wav        --name KOLINE2    --keep 2.8  --fade 0.7  --vol 0.75  #   three lines over the loudspeakers
#   python3 tools/sound_embed.py source_assets/sounds/ko-3.wav        --name KOLINE3    --keep 3.0  --fade 0.7  --vol 0.67  #   (tools/announcer_pa.py ... 1,2,3 ko-)
# (the owner's batch of 15 December 2026: the menus, Customize, the FIGHT tube and the versus screen)
#   python3 tools/sound_embed.py source_assets/sounds/button-click.mp3 --name CLICKSND --keep 0.35 --fade 0.1 --vol 1.1   # every button without a sound of its own
#   python3 tools/sound_embed.py source_assets/sounds/can-pressed.wav --name CANPRESS --keep 1.2 --fade 0.15 --vol 1.2   # the spray-can arm on Home pressed, as it pulls back
#   python3 tools/sound_embed.py source_assets/sounds/arms-rise.wav --name ARMSUP --keep 3.4 --fade 0.8 --vol 0.62   # the two robot arms coming up behind the robot (they lock ARMSLOCK s in)
#   python3 tools/sound_embed.py source_assets/sounds/arms-down.wav --name ARMSDOWN --keep 2.9 --fade 0.2 --vol 0.45   #    and powering down (the floor shuts on its second thump)
#   python3 tools/sound_embed.py source_assets/sounds/arm-base.mp3 --name ARMBASE --keep 0.9 --fade 0.1 --vol 0.17   # one of the arms moving: the five are picked from by how big the move is (armSnd)
#   python3 tools/sound_embed.py source_assets/sounds/arm-medium.mp3 --name ARMMID --keep 0.66 --fade 0.1 --vol 0.17
#   python3 tools/sound_embed.py source_assets/sounds/arm-quick.mp3 --name ARMQUICK --keep 0.44 --fade 0.06 --vol 0.27
#   python3 tools/sound_embed.py source_assets/sounds/arm-short.mp3 --name ARMSHORT --keep 0.44 --fade 0.06 --vol 0.15
#   python3 tools/sound_embed.py source_assets/sounds/arm-small.mp3 --name ARMSMALL --keep 0.34 --fade 0.06 --vol 0.32
#   python3 tools/sound_embed.py source_assets/sounds/can-shake.wav --name CANSHAKE --keep 1.5 --fade 0.3 --vol 0.8   # the spray can shaken
#   python3 tools/sound_embed.py source_assets/sounds/spray-paint.mp3 --name SPRAYSND --keep 1.84 --fade 0.06 --vol 0.21   # the robot sprayed,
#   python3 tools/sound_embed.py source_assets/sounds/platform-spin.mp3 --name SPINSND --squash --keep 1.9 --fade 0.06 --vol 0.33   #    on its platform, which turns,
#   python3 tools/sound_embed.py source_assets/sounds/paint-done.mp3 --name PAINTDONE --keep 0.95 --fade 0.2 --vol 0.54   #    and the new colour there
#   python3 tools/sound_embed.py source_assets/sounds/robot-landing.mp3 --name ROBOTLAND --squash --keep 0.3 --fade 0.1 --vol 0.65   # the robot landing as it jumps about (Customize)
#   python3 tools/sound_embed.py source_assets/sounds/tab-select.mp3 --name TABSEL --keep 0.32 --fade 0.08 --vol 1.1   # the tabs at the top of a panel
#   python3 tools/sound_embed.py source_assets/sounds/backdrop-up.mp3 --name DROPUP --keep 1.55 --fade 0.3 --vol 0.56   # the backdrop raised behind the robot,
#   python3 tools/sound_embed.py source_assets/sounds/backdrop-down.mp3 --name DROPDOWN --keep 1.45 --fade 0.3 --vol 0.49   #    and let down
#   python3 tools/sound_embed.py source_assets/sounds/panel-up.mp3 --name PANELUP --keep 1.2 --fade 0.06 --vol 0.45   # the Customize panel sliding up (it latches PANELLATCH s in),
#   python3 tools/sound_embed.py source_assets/sounds/panel-down.mp3 --name PANELDOWN --keep 1.5 --fade 0.3 --vol 0.21   #    and down
#   python3 tools/sound_embed.py source_assets/sounds/lab-card.wav --name LABCARD --keep 0.26 --fade 0.06 --vol 0.8   # a construct card in the Laboratory
#   python3 tools/sound_embed.py source_assets/sounds/bad-pass.mp3 --name PASSPRESS --keep 1.15 --fade 0.3 --vol 0.76   # the Bad Pass on Home
#   python3 tools/sound_embed.py source_assets/sounds/flying-robot-1.mp3 --name BOTTAP1 --keep 0.45 --fade 0.08 --vol 0.4   # the Lab Assistant on Home: one of three
#   python3 tools/sound_embed.py source_assets/sounds/flying-robot-2.mp3 --name BOTTAP2 --keep 0.85 --fade 0.2 --vol 0.47
#   python3 tools/sound_embed.py source_assets/sounds/flying-robot-3.mp3 --name BOTTAP3 --keep 0.48 --fade 0.05 --vol 0.36
#   python3 tools/sound_embed.py source_assets/sounds/tube-falls.wav --name TUBEFALL --keep 4.4 --fade 1.4 --vol 0.61   # the FIGHT tube landing round the robot, and its two locks
#   python3 tools/sound_embed.py source_assets/sounds/tube-shoots.wav --name TUBESHOOT --keep 4.7 --fade 1.2 --vol 0.58   #    charging, and shooting it down the hole (TUBEBLAST s in)
#   python3 tools/sound_embed.py source_assets/sounds/waiting-chime.mp3 --name WAITCHIME --keep 3.9 --fade 0.6 --vol 0.25   # waiting for an opponent (round and round, match.js)
#   python3 tools/sound_embed.py source_assets/sounds/opponent-found.mp3 --name FOUNDSND --keep 1.6 --fade 0.4 --vol 0.48   # one found
#   python3 tools/sound_embed.py source_assets/sounds/cards-swoosh.mp3 --name SWOOSH --keep 3.0 --fade 1.0 --vol 0.52   # the versus screen: both cards racing in (loudest SWOOSHAT s in),
#   python3 tools/sound_embed.py source_assets/sounds/fighters-collide.mp3 --name COLLIDE --keep 1.95 --fade 0.4 --vol 0.66   #    slamming together,
#   python3 tools/sound_embed.py source_assets/sounds/vs.mp3 --name VSSND --keep 3.0 --fade 1.0 --vol 0.72   #    and VS slamming down (with the knockout's impact)
#   python3 tools/sound_embed.py source_assets/sounds/purchase.mp3 --name BUYSND --keep 2.4 --fade 0.5 --vol 0.6   # something bought: the price pressed, and it's yours
#   python3 tools/sound_embed.py source_assets/sounds/credit-hits.wav --name CREDITHITS --keep 6.9 --fade 0.02 --vol 1   # credits falling into their pile: 23 hits in a
#     row, all made out of the owner's one click by tools/credit_clicks.py, and cut apart again by js/ui/credits.js (which sets how loud each is)
#   python3 tools/sound_embed.py source_assets/sounds/yuh-1.wav --name YUHSND1 --keep 0.56 --fade 0.18 --vol 0.92   # the YUH's two shouts, out of the owner's own
#   python3 tools/sound_embed.py source_assets/sounds/yuh-2.wav --name YUHSND2 --keep 0.56 --fade 0.18 --vol 0.72   #    video of the dance (IMG_1368.MOV), with: ffmpeg -ss 4.455
#     (then 5.455) -t 0.60 -i IMG_1368.MOV -map 0:a:0 -ac 1 -ar 44100 -af "highpass=f=95:p=2,afade=t=in:d=0.006,afade=t=out:st=0.38:d=0.22" yuh-1.wav (yuh-2.wav)
#   a case opening, from the owner's Batch 12:17 (index.html: KSND has where each one's moment is, and which case plays what)
#   python3 tools/sound_embed.py source_assets/sounds/case-chime.mp3 --name CASECHIME --keep 3.0 --fade 0.4 --vol 0.32   # the light coming up, for every case
#   python3 tools/sound_embed.py source_assets/sounds/case-land-briefcase.wav --name CASEBRIEF --keep 0.56 --fade 0.1 --vol 1.1   # landing: the briefcase,
#   python3 tools/sound_embed.py source_assets/sounds/case-land-toolbox.wav --name CASETOOL --keep 1.7 --fade 0.5 --vol 0.55   #    the toolbox,
#   python3 tools/sound_embed.py source_assets/sounds/case-land-crate.mp3 --name CASECRATE --keep 2.0 --fade 0.6 --vol 0.8   #    the crate
#   python3 tools/sound_embed.py source_assets/sounds/case-latches.wav --name CASELATCH --keep 0.65 --fade 0.1 --vol 0.9   # the briefcase's latches, and the toolbox's (played lower)
#   python3 tools/sound_embed.py source_assets/sounds/case-open.wav --name CASEOPEN --cut 0.2 --keep 3.1 --fade 0.8 --vol 0.6   # both straining and bursting open
#   python3 tools/sound_embed.py source_assets/sounds/case-open-crate.mp3 --name CRATEOPEN --keep 1.8 --fade 0.5 --vol 0.6   # the crate bursting open
#   python3 tools/sound_embed.py source_assets/sounds/reward-fly-out.wav --name REWARDFLY --cut 0.16 --keep 0.7 --fade 0.2 --vol 0.5   # a reward flying out,
#   python3 tools/sound_embed.py source_assets/sounds/reward-land.mp3 --name REWARDLAND --keep 1.0 --fade 0.3 --vol 0.75   #    landing,
#   python3 tools/sound_embed.py source_assets/sounds/atoms-land.mp3 --name ATOMSLAND --keep 1.3 --fade 0.4 --vol 0.55   #    or the atoms, all together,
#   python3 tools/sound_embed.py source_assets/sounds/count-tick.mp3 --name COUNTTICK --cut 0.02 --keep 0.55 --fade 0.15 --vol 0.24   #    its amount counting up
#   python3 tools/sound_embed.py source_assets/sounds/rare-build-up.mp3 --name RAREBUILD --cut 4.25 --keep 2.8 --fade 0.02 --vol 0.36   # before a rare one: its last 2.8 s of 7
#   python3 tools/sound_embed.py source_assets/sounds/case-done.mp3 --name CASEDONE --keep 1.4 --fade 0.4 --vol 0.4   # everything out
#
# ffmpeg cuts the silence before the sound (so it plays the moment you tap), keeps its first --keep seconds, fades the last
# --fade of them to nothing, raises its peak to just under full scale and encodes it as MP3 (44.1 kHz stereo, 128 kbit/s): the
# format the menu music already uses, which the iPhone, browsers and the headless tests all decode. vol is how loud the game
# plays it against its other sounds. The line already there is replaced; nothing else in the page is touched.
import argparse, base64, os, re, subprocess, tempfile

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
PAGE = os.path.join(ROOT, 'index.html')
MARK = '// ---------- sound ----------'
WHAT = {'TAPSND': "every swipe, and every tap that isn't on a button", 'FIGHTSND': "the Fight tab's sound", 'LABSND': "the Laboratory tab's sound", 'SHOPSND': "the Shop tab's sound", 'SANDSND': "the Sandbox tab's sound", 'GOSND': "the FIGHT button's sound, on Home",
        'SALTSUMMON': 'a Salt Ninja Star forming out of the air', 'SALTTHROW': 'a Salt Ninja Star thrown', 'SALTHIT': 'a Salt Ninja Star hitting something',
        'HANDUP': "a Rubber Hand coming up: its floor cap pops off, it squeezes through the hole and pops out (HANDPOP s in)", 'HANDCATCH': 'a Rubber Hand catching a star or a bomb',
        'HANDSWING': 'a Rubber Hand swinging what it caught round and throwing it (its throw HANDTHROW s in)',
        'WALLUP': 'a Silica Wall coming up: the floor rumbles, the crust cracks open WALLCRACK s in, and the rock grinds up through it',
        'WALLBREAK': 'a Silica Wall smashed: it shatters, its big pieces thud down WALLLAND s in and the rest clatter after',
        'LASERCHARGE': "a Laser Cannon aimed: it charges for CARDS.laser.charge s, and stops as it fires (laserSnd)",
        'LASERSHOT': "a Laser Cannon firing: its beam burns for CARDS.laser.beam s, and the sound fades out with it (laserSnd); the owner's Laser Shooting",
        'LASERDOWN': "a Laser Cannon powering down: its beam has burnt out (laserSnd)",
        'LASERDEPLOY': "a Laser Cannon set down, building itself up out of the floor: its machinery grinds, latches click, and it powers up CANNONPOWER s in (CANNONUP, deploySnd)",
        'ANN3': 'the announcer over the loudspeakers as a match starts: "Three!" (tools/announcer_pa.py), as the 3 slams in',
        'ANN2': 'the announcer: "Two!", as the 2 slams in', 'ANN1': 'the announcer: "One!", as the 1 slams in',
        'ANNFIGHT': 'the announcer: "FIGHT!", as the striped wall drops and FIGHT! slams in',
        'COUNTBEEP': "the countdown's beep, on 3, 2 and 1 (the owner's 321 Beep and Horn, cut by tools/count_beeps.py)",
        'COUNTHORN': "the countdown's horn, on FIGHT! as the striped wall drops (the owner's 321 Beep and Horn, cut by tools/count_beeps.py)",
        'BALLSUMMON': "a Bouncy Bomb blown up where it was drawn: it strains, and pops BALLPOP s in as it snaps back (ballUp, ballVoice)",
        'BALLROLL': "a Bouncy Bomb flicked: it springs off, its fuse sparks and sizzles as it rolls, and stops when the bomb is gone (ballRoll, rollSnd)",
        'BALLLINE1': "a Bouncy Bomb's voice line, ROLLVOICE s after its flick: a giggle", 'BALLLINE2': "a Bouncy Bomb's voice line, ROLLVOICE s after its flick: ...boom!",
        'BALLLINE3': "a Bouncy Bomb's voice line, ROLLVOICE s after its flick: boom, boom!", 'BALLLINE4': "a Bouncy Bomb's voice line, ROLLVOICE s after its flick: uh oh!",
        'BALLBOUNCE': "a Bouncy Bomb coming off a wall, a side or anything else (fxRebound)",
        'BALLBOOM': "a Bouncy Bomb going off: on its third hit, at either end, on a crawler or bear (boom, fxBoom)",
        'CRAWLHATCH': "an Acid Crawler hatching: its egg ticks and cracks (HATCHTICKS), bursts HATCH s in, and it lands hissing HATCHLAND s in (hatchLook, hatchSnd); the owner's Crawler Deploy",
        'CRAWLWALK': "an Acid Crawler walking: its six feet pattering, going round CRAWLLOOP s at a time, in step with its legs (crawlSnd); the owner's Crawler Walk",
        'CRAWLDIE': "an Acid Crawler killed, whatever by (crawlDie); the owner's Crawler Base Destroy", 'SACPOP1': "its sac blowing up no more than a third full (sacPop), over its dying sound; the owner's", 'SACPOP2': "its sac blowing up a third to two thirds full (sacPop); the owner's", 'SACPOP3': "its sac blowing up fuller than that, or full (sacPop); the owner's",
        'CRAWLEAT': "an Acid Crawler eating: crunching harder and harder, and the wall giving way EATEND s in (crawlSnd); the owner's Crawler Eating Silica",
        'LINEHIT': "anything hitting a side's line (a star, a crawler, a bomb; not a laser's burn), at a different pitch each time (lineSnd); the owner's heavy breaking hit",
        'ROBOTHIT': "a hit on a robot itself, for double damage (a star, a crawler, a bomb; not a laser's steady burn), in place of the line's break (robotSnd); the owner's Opponent Player Hit",
        'KOHIT': "the knockout: a big impact as the last hit lands, with the slow motion (koSnd)",
        'KOLINE1': 'the announcer over the loudspeakers at a knockout, KO.line s after the impact: "Chain Reaction!" (tools/announcer_pa.py)',
        'KOLINE2': 'the announcer at a knockout: "Total Meltdown!"', 'KOLINE3': 'the announcer at a knockout: "System Overload!"',
        "CLICKSND": "every button that has no sound of its own (tapSound); the owner's General Button Click",
        "CANPRESS": "the spray-can arm on Home pressed: it pulls back off the screen (js/ui/station.js); the owner's Spray Can Main Menu Clicked",
        "ARMSUP": "the two robot arms coming up behind the robot: the floor opens, they ratchet up, and lock ARMSLOCK s in; the owner's Two Hands Rise",
        "ARMSDOWN": "the two robot arms powering down and folding away, the floor shutting 1 s in; the owner's Two Hands Powering Down",
        "ARMBASE": "a robot arm making a big move (armSnd); the owner's Base Arm Movement",
        "ARMMID": "a robot arm moving (armSnd); the owner's Medium Arm Movement",
        "ARMQUICK": "a robot arm moving quickly (armSnd); the owner's Quick Mechanical Arm Movement",
        "ARMSHORT": "a robot arm making a short move (armSnd); the owner's Short Arm Movement",
        "ARMSMALL": "a robot arm shifting a little (armSnd); the owner's Arm Small Adjustment",
        "CANSHAKE": "the spray can shaken, whichever arm holds it; the owner's Shaking Spray Can",
        "SPRAYSND": "the robot sprayed in its new colour; the owner's Painting Character With Spray Paint",
        "SPINSND": "the platform turning the robot round while it is sprayed; the owner's Platform Spinning",
        "PAINTDONE": "out of the cloud, the new colour; the owner's Painting Done Chime",
        "ROBOTLAND": "the robot landing from a jump in Customize; the owner's Character Footstep Landing",
        "TABSEL": "the tabs along the top of a panel: Customize's and the lab editor's; the owner's Tab Selection",
        "DROPUP": "the backdrop raised behind the robot in Customize (your Title Card); the owner's Entrance Backdrop Opening",
        "DROPDOWN": "that backdrop let down; the owner's Entrance Backdrop Closing",
        "PANELUP": "the Customize panel sliding up, latching as it gets there; the owner's Panel Going Up",
        "PANELDOWN": "the Customize panel sliding away; the owner's Panel Going Down",
        "LABCARD": "a construct card in the Laboratory pressed; the owner's Construct Card Pressed",
        "PASSPRESS": "the Bad Pass on Home pressed; the owner's",
        "BOTTAP1": "the Lab Assistant on Home pressed, one of three at random (Flying Robot Pressed); the owner's",
        "BOTTAP2": "the Lab Assistant pressed, another",
        "BOTTAP3": "the Lab Assistant pressed, another",
        "TUBEFALL": "the FIGHT tube landing round the robot: the slam at once, then its two locks TUBELOCKS s in (js/ui/launch.js is timed to it); the owner's Transport Tube Falls",
        "TUBESHOOT": "the FIGHT tube charging up, and shooting the robot down the hole TUBEBLAST s in; the owner's Transport Tube Charges",
        "WAITCHIME": "waiting for an opponent, again and again until one is found (js/ui/match.js); the owner's Waiting For Opponent Chime",
        "FOUNDSND": "an opponent found; the owner's Opponent Found",
        "SWOOSH": "the versus screen's two cards racing in together, at its loudest SWOOSHAT s in (js/present.js); the owner's Player Cards Swoosh",
        "COLLIDE": "the two cards slamming together; the owner's Fighters Collide",
        "BUYSND": "something bought: the price pressed and it goes through, or, for money, as Apple's payment sheet is called up (LFUI.bought); the owner's Purchase Sound",
        "CASECHIME": "a case opening, whichever it is: the light coming up before it drops in (KSND, kitCues); the owner's Universal Chest Chime",
        "CASEBRIEF": "the briefcase (small case) landing; the owner's Brief Case Hitting Floor", "CASETOOL": "the toolbox (large case) landing; the owner's Tool Box Fall on Ground", "CASECRATE": "the crate (advanced case) landing; the owner's Supply Crate Falls on Ground",
        "CASELATCH": "the briefcase's latches letting go, and the toolbox's, lower; the owner's Latches Opening Sound",
        "CASEOPEN": "the briefcase straining and bursting open, and the toolbox, lower; the owner's Open Briefcase Sound", "CRATEOPEN": "the crate bursting open; the owner's Loot Crate Opening",
        "REWARDFLY": "a reward flying up out of a case; the owner's Reward Fly Out", "REWARDLAND": "it lands on the stage, a step higher each time; the owner's Reward Land", "ATOMSLAND": "a case's atoms landing, all together; the owner's Atom's Land",
        "COUNTTICK": "a reward's amount counting up, higher and higher; the owner's Count Tick", "RAREBUILD": "before a rare reward (a new card, a blueprint, Platinum Credits): the case strains again, until it lands; the end of the owner's Rare Reward Build Up Sound",
        "CASEDONE": "everything out of a case, back together; the owner's Chest Done",
        "CREDITHITS": "credits falling into their pile: 23 hits at one pitch, one after another, out of the owner's one click (tools/credit_clicks.py); js/ui/credits.js cuts them apart and picks",
        "YUHSND1": "the YUH, as its right knee comes up (js/moves.js); a shout out of the owner's video of the dance, 18 December 2026", "YUHSND2": "the YUH, as its left knee comes up; the second shout of that video",
        "VSSND": "VS slamming down, with the knockout's impact under it; the owner's VS Sound"}

LOOPTAIL = 0.15

def main():
    ap = argparse.ArgumentParser()
    ap.add_argument('src'); ap.add_argument('--name', required=True, choices=sorted(WHAT))
    ap.add_argument('--keep', type=float, default=1.0); ap.add_argument('--fade', type=float, default=0.15); ap.add_argument('--vol', type=float, default=0.3)
    ap.add_argument('--cut', type=float, default=0.0)      # leave out this much of its start (s; the silence trimmed first otherwise)
    ap.add_argument('--squash', action='store_true')       # bring its sharpest clicks down toward the rest
    ap.add_argument('--loop', type=float, nargs=3, metavar=('FROM', 'TO', 'FADE'))   # a sound that goes round: FROM to TO, what follows TO faded into its start, so the join isn't heard.
    a = ap.parse_args()                                    # (TO - FROM s long, then LOOPTAIL s of its start again, so a decoder's padding never falls in the loop)
    squash = 'acompressor=threshold=-26dB:ratio=3.5:attack=0.5:release=40:knee=4' if a.squash else 'anull'
    tmp = None
    if a.loop:
        A, B, X = a.loop; tmp = tempfile.NamedTemporaryFile(suffix='.wav')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', a.src, '-filter_complex',
                        f'[0:a]{squash},asplit[p][q];[p]atrim={B}:{B + X},asetpts=PTS-STARTPTS[o];[q]atrim={A}:{B},asetpts=PTS-STARTPTS[i];'
                        f'[o][i]acrossfade=d={X}:c1=qsin:c2=qsin,asplit[b][c];[c]atrim=0:{LOOPTAIL},asetpts=PTS-STARTPTS[t];[b][t]concat=n=2:v=0:a=1',
                        '-c:a', 'pcm_f32le', tmp.name], check=True)
        a.src = tmp.name
    start = f'atrim={a.cut},asetpts=PTS-STARTPTS' if a.cut else 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.004'
    trim = 'anull' if a.loop else f"{squash},{start},atrim=0:{a.keep},afade=t=out:st={a.keep - a.fade}:d={a.fade}"
    info = subprocess.run(['ffmpeg', '-hide_banner', '-i', a.src, '-af', trim + ',volumedetect', '-f', 'null', '-'], capture_output=True, text=True).stderr
    gain = -0.5 - float(re.search(r'max_volume: (-?[\d.]+) dB', info).group(1))
    with tempfile.TemporaryDirectory() as d:
        out = os.path.join(d, 's.mp3')
        subprocess.run(['ffmpeg', '-v', 'error', '-i', a.src, '-af', f'{trim},volume={gain:.2f}dB', '-ar', '44100', '-ac', '2',
                        '-c:a', 'libmp3lame', '-b:a', '128k', '-map_metadata', '-1', out], check=True)
        data = open(out, 'rb').read()
    line = (f"const {a.name} = {{vol: {a.vol:g}, src: 'data:audio/mpeg;base64,{base64.b64encode(data).decode()}'}};"
            f"   // {WHAT[a.name]}: made by tools/sound_embed.py, not by hand")
    html = open(PAGE, encoding='utf-8').read()
    pat = rf'^const {a.name} = .*$'
    if re.search(pat, html, flags=re.M): html = re.sub(pat, lambda m: line, html, count=1, flags=re.M)
    else:
        at = html.index(MARK)
        html = html[:at] + line + '\n' + html[at:]
    open(PAGE, 'w', encoding='utf-8').write(html)
    print(f'{a.name}: {len(data)} bytes of MP3 ({len(data) * 4 // 3 // 1024} KB as text), peak raised {gain:+.1f} dB, vol {a.vol:g}')

main()
