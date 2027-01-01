# How the researcher badge looks at each lab clearance (the owner, 2027-01-01: "every time you get clearance, your badge gets upgraded"). The first is the
# badge as it always was; each one after it keeps what the one before had and has something more. print.py, badge.py and pack.py all read this.
#   c: its colour, as the clearance's liquid in js/config.js (labs): the photo's ground, the paint, the tape, the light. rim: the card's edge, metal: how much of a metal it is.
#   face: 'pearl' or 'dark' (on a dark one the name is white: css/progression.css). ware: what its fittings are made of (None: it has none yet):
#   guards: on its corners. line: a line of light round the face. lugs: on its sides. fins: on its shoulders, one or two steps. ground: what is printed faintly all over the face
LOOKS = {
    1: dict(c='#b02bff', rim='#1d1548', metal=.25, face='pearl', ware=None),
    2: dict(c='#2fe36b', rim='#0b7a3c', metal=.80, face='pearl', ware=None),
    3: dict(c='#1fb6ff', rim='#0d5fb8', metal=.80, face='pearl', ware='steel', guards=1),
    4: dict(c='#ff9a1f', rim='#c25a05', metal=.85, face='dark', ware='steel', guards=1, line=1),
    5: dict(c='#ff2f6d', rim='#b3103f', metal=.85, face='dark', ware='steel', guards=1, line=1, lugs=1, ground='hex'),
    6: dict(c='#c4f51a', rim='#6f9a06', metal=.85, face='dark', ware='gold', guards=1, line=1, lugs=1, ground='hex'),
    7: dict(c='#17f2d2', rim='#0a8f80', metal=.85, face='dark', ware='gold', guards=1, line=1, lugs=1, fins=1, ground='hex'),
    8: dict(c='#ff3d1a', rim='#e0a02a', metal=1.0, face='dark', ware='gold', guards=1, line=1, lugs=1, fins=1, ground='cracks'),
    9: dict(c='#4a52ff', rim='#e0a02a', metal=1.0, face='dark', ware='gold', guards=1, line=1, lugs=1, fins=2, ground='stars'),
    10: dict(c='#eef1ff', rim='holo', metal=1.0, face='dark', ware='holo', guards=1, line=1, lugs=1, fins=2, ground='x'),
}
def look(n): return dict(dict(guards=0, line=0, lugs=0, fins=0, ground=None), **LOOKS[n])
def name(n): return 'badge.webp' if n == 1 else f'badge-{n}.webp'
LINE = (2.9, 1.25)                                                 # the line of light: how far in from the card's edge, and how wide
