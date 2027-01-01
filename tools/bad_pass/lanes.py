# The floor the Bad Pass's rewards stand on (js/ui/badpass.js): the Shop's concrete, the owner's, one tier of it at a time, with a pool of light under
# each of its two rewards: violet in the free lane, the pass's gold and magenta in the Bad one. lane-on: a tier you are at or past; lane-off: one
# still to come, its lights out. Each goes into the page's dark at its top and its foot, so they stand one over the other without a seam.
#   <venv>/bin/python tools/bad_pass/lanes.py <source_assets/shop/floor> media [name ...]      (numpy, scipy and pillow)
import os, sys
HERE = os.path.dirname(os.path.abspath(__file__)); OWN_, OUT_, *ONLY = sys.argv[1:]; sys.argv = ['floor_pack.py', '-', OWN_, OUT_]
exec(open(os.path.join(HERE, '../shop/floor_pack.py')).read().split('\n# ---------- a thing, its shade')[0])      # (its floor: concrete, row)
W_, H_, Z_ = 393, 140, 26                                                             # one tier, as wide as the screen it is made for; its horizon
F, B, Y = 81, 292, 84                                                                 # the middle of each lane (css: --fx, --bx), and how far down a reward stands
DO = {'lane-on': lambda: row('badpass/lane-on', W_, H_, Z_, [(F, Y, 74, .62, '#9a6bff'), (B, Y, 104, .74, '#d238f0'), (B, Y + 4, 54, .46, '#ffb02e')], back=.8, low=1.15),
      'lane-off': lambda: row('badpass/lane-off', W_, H_, Z_, [(F, Y, 74, .15, '#6a4bc0'), (B, Y, 104, .19, '#8a2fb0')], back=.5, low=.9)}
for n in ONLY or DO: DO[n]()
