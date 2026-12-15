# Regenerate: python3 scripts/generate-illustrations.py  (writes SVGs to /tmp/illus; render to JPG at 1600x1200)
"""Sea Wolf Retreat — editorial flat illustrations (brand palette). Writes SVGs to /tmp/illus/."""
import math, random, os
os.makedirs("/tmp/illus", exist_ok=True)
W, H = 1600, 1200

FOREST = "#183B2B"; WOOD = "#102A20"; GOLD = "#C5A15A"; GOLDS = "#E2CC9C"; CREAM = "#F7F4EA"; IVORY = "#FFFDF7"
SAGE = "#87977C"; EARTH = "#78634C"; MOSS = "#3F5440"; CEDAR = "#A86B3C"; CEDAR_D = "#7E4E2A"; GRASS = "#6F8A4E"; GRASS_D = "#4F6A3A"
MOSSHANG = "#A9B49A"

def defs(sky_top="#E9DDBF", sky_bot="#F7F0DC", sun=True):
    return f'''<defs>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{sky_top}"/><stop offset="1" stop-color="{sky_bot}"/></linearGradient>
<radialGradient id="sun" cx="0.5" cy="0.5" r="0.5"><stop offset="0" stop-color="#FFF6DA" stop-opacity="1"/><stop offset="0.4" stop-color="{GOLDS}" stop-opacity="0.8"/><stop offset="1" stop-color="{GOLDS}" stop-opacity="0"/></radialGradient>
<linearGradient id="ground" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{GRASS}"/><stop offset="1" stop-color="{GRASS_D}"/></linearGradient>
<linearGradient id="water" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8FB7B0"/><stop offset="1" stop-color="#4E7F79"/></linearGradient>
<filter id="grain"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" stitchTiles="stitch"/><feColorMatrix values="0 0 0 0 0.1  0 0 0 0 0.12  0 0 0 0 0.08  0 0 0 0.09 0"/></filter>
<linearGradient id="shade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="{WOOD}" stop-opacity="0"/><stop offset="1" stop-color="{WOOD}" stop-opacity="0.35"/></linearGradient>
</defs>'''

def frame(body, d=None):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}">{d or defs()}{body}<rect width="{W}" height="{H}" filter="url(#grain)"/></svg>'

def oak(x, y, s=1.0, seed=1, dark=False, moss=True):
    """Live oak with spreading canopy and Spanish moss. (x,y)=trunk base."""
    r = random.Random(seed)
    g = []
    tc = WOOD if dark else "#4A3A2A"
    # trunk + limbs
    g.append(f'<path d="M{x-28*s},{y} C{x-20*s},{y-120*s} {x-30*s},{y-220*s} {x-10*s},{y-300*s} L{x+16*s},{y-300*s} C{x+24*s},{y-200*s} {x+30*s},{y-110*s} {x+34*s},{y} Z" fill="{tc}"/>')
    for dx, dy in [(-190, -360), (200, -380), (-60, -440), (90, -430)]:
        g.append(f'<path d="M{x},{y-250*s} Q{x+dx*0.4*s},{y+dy*0.75*s} {x+dx*s},{y+dy*s}" stroke="{tc}" stroke-width="{18*s}" fill="none" stroke-linecap="round"/>')
    greens = [FOREST, MOSS, "#2E4C38", "#557050"] if not dark else [WOOD, FOREST, "#173326", MOSS]
    blobs = []
    for i in range(34):
        ang = r.uniform(math.pi * 1.05, math.pi * 1.95)
        rad = r.uniform(80, 300) * s
        cx = x + math.cos(ang) * rad * 1.35
        cy = y - 380 * s + math.sin(ang) * rad * 0.55 + r.uniform(-30, 40) * s
        blobs.append((cy, cx, r.uniform(60, 115) * s, r.choice(greens)))
    for cy, cx, rr, c in sorted(blobs):
        g.append(f'<ellipse cx="{cx:.0f}" cy="{cy:.0f}" rx="{rr*1.25:.0f}" ry="{rr*0.8:.0f}" fill="{c}"/>')
    if moss:
        for i in range(26):
            mx = x + r.uniform(-330, 330) * s
            my = y - 330 * s + r.uniform(-40, 60) * s
            ln = r.uniform(60, 170) * s
            g.append(f'<path d="M{mx:.0f},{my:.0f} q{r.uniform(-8,8)*s:.0f},{ln/2:.0f} {r.uniform(-6,6)*s:.0f},{ln:.0f}" stroke="{MOSSHANG}" stroke-width="{r.uniform(3,7)*s:.1f}" stroke-linecap="round" opacity="0.85" fill="none"/>')
    return "".join(g)

def pine(x, y, s=1.0, c=FOREST):
    g = [f'<rect x="{x-6*s}" y="{y-90*s}" width="{12*s}" height="{90*s}" fill="#4A3A2A"/>']
    for i in range(5):
        w = (130 - i * 22) * s; yy = y - 60 * s - i * 55 * s
        g.append(f'<path d="M{x-w},{yy} L{x},{yy-110*s} L{x+w},{yy} Z" fill="{c}"/>')
    return "".join(g)

def shrub(x, y, s=1.0, c=MOSS, seed=3):
    r = random.Random(seed)
    return "".join(f'<ellipse cx="{x+r.uniform(-50,50)*s:.0f}" cy="{y-r.uniform(10,40)*s:.0f}" rx="{r.uniform(40,70)*s:.0f}" ry="{r.uniform(30,45)*s:.0f}" fill="{r.choice([c, GRASS_D, FOREST])}"/>' for _ in range(6))

def fence(y, x0=0, x1=W, h=120, rails=6):
    """Horizontal-slat cedar fence (matches the property)."""
    g = [f'<rect x="{x0}" y="{y-h}" width="{x1-x0}" height="{h}" fill="{CEDAR}"/>']
    for i in range(1, rails):
        yy = y - h + i * h / rails
        g.append(f'<line x1="{x0}" y1="{yy:.0f}" x2="{x1}" y2="{yy:.0f}" stroke="{CEDAR_D}" stroke-width="3" opacity="0.6"/>')
    for xx in range(int(x0), int(x1), 180):
        g.append(f'<rect x="{xx}" y="{y-h-6}" width="14" height="{h+6}" fill="{CEDAR_D}"/>')
    return "".join(g)

def grass_tufts(y0, y1, n=120, seed=5, c=GRASS_D):
    r = random.Random(seed); g = []
    for _ in range(n):
        x = r.uniform(0, W); y = r.uniform(y0, y1); h = r.uniform(10, 26)
        g.append(f'<path d="M{x:.0f},{y:.0f} l-4,-{h:.0f} M{x:.0f},{y:.0f} l3,-{h*1.1:.0f} M{x:.0f},{y:.0f} l8,-{h*0.8:.0f}" stroke="{c}" stroke-width="2" opacity="0.55"/>')
    return "".join(g)

def dog(x, y, s=1.0, c="#5B4636", belly="#D9C3A0", sit=False, flip=False):
    """Stylised German-shepherd/husky type. (x,y) = ground point under the body centre."""
    t = f'translate({x},{y}) scale({-s if flip else s},{s})'
    dark = "#2B231C"
    if sit:  # lying down, head up
        body = f'''
<path d="M-170,-10 q-10,-70 70,-92 q110,-26 210,-4 q40,10 50,40 l10,56 Z" fill="{c}"/>
<path d="M-170,-14 q-80,-6 -110,30 q50,6 110,-6 Z" fill="{c}"/>
<path d="M100,-70 q20,-70 70,-92 l6,-62 l34,52 l24,-50 l16,64 q20,18 22,40 l72,18 q12,10 0,22 l-70,16 q-40,22 -96,6 q-40,-14 -78,-14 Z" fill="{c}"/>
<path d="M214,-110 l70,18 q12,10 0,22 l-70,16 Z" fill="{belly}"/>
<circle cx="280" cy="-82" r="9" fill="{dark}"/>
<circle cx="222" cy="-118" r="6" fill="{dark}"/>
<path d="M160,-58 q30,20 60,0 q-10,30 -40,34 q-20,-6 -20,-34 Z" fill="{belly}"/>
<path d="M120,-12 h150 q14,0 14,10 q0,10 -14,10 h-150 Z" fill="{c}"/>
<path d="M60,-12 h150 q14,0 14,10 q0,10 -14,10 h-150 Z" fill="{c}" opacity="0.9"/>
<path d="M-120,-60 q80,-40 200,-30" stroke="{dark}" stroke-width="22" stroke-linecap="round" fill="none" opacity="0.35"/>'''
    else:  # standing, alert
        body = f'''
<path d="M-200,-250 q-80,-10 -120,60 q40,20 120,-28 Z" fill="{c}"/>
<path d="M-210,-260 q30,-50 140,-46 q110,4 190,-10 q50,-6 70,30 l10,80 q-20,60 -90,70 q-120,14 -230,4 q-70,-8 -90,-60 Z" fill="{c}"/>
<path d="M-180,-130 l-20,130 h34 l24,-126 Z M-90,-124 l-6,124 h34 l12,-120 Z" fill="{c}"/>
<path d="M120,-140 l-10,140 h34 l22,-136 Z M180,-150 l14,150 h34 l-6,-156 Z" fill="{c}"/>
<path d="M150,-280 q30,-90 90,-120 l-6,-80 l50,62 l30,-62 l14,84 q30,20 34,54 l92,26 q14,14 0,30 l-96,18 q-50,24 -120,6 q-60,-14 -88,-18 Z" fill="{c}"/>
<path d="M300,-346 l92,26 q14,14 0,30 l-96,18 Z" fill="{belly}"/>
<circle cx="388" cy="-308" r="11" fill="{dark}"/>
<circle cx="308" cy="-358" r="8" fill="{dark}"/>
<path d="M190,-250 q40,40 100,10 q-10,60 -70,90 q-40,-30 -30,-100 Z" fill="{belly}"/>
<path d="M-150,-290 q120,-40 260,-20" stroke="{dark}" stroke-width="40" stroke-linecap="round" fill="none" opacity="0.4"/>'''
    return f'<g transform="{t}">{body}</g>'

def ground(y, c="url(#ground)"):
    return f'<path d="M0,{y} Q{W*0.3},{y-30} {W*0.6},{y-6} T{W},{y-20} L{W},{H} L0,{H} Z" fill="{c}"/>'

# ------------------------------------------------------------------ scenes
def zen():
    b = f'<rect width="{W}" height="{H}" fill="url(#sky)"/><circle cx="1180" cy="300" r="260" fill="url(#sun)"/>'
    b += pine(1430, 640, 1.1, MOSS) + pine(300, 600, 0.9, MOSS)
    b += fence(700, 0, W, 150)
    b += oak(220, 760, 1.2, seed=7)
    b += f'<rect x="0" y="690" width="{W}" height="{H-690}" fill="#E6DCC4"/>'
    # raked gravel
    for k in range(9):
        b += f'<ellipse cx="900" cy="900" rx="{120+k*70}" ry="{50+k*28}" fill="none" stroke="#CDBF9F" stroke-width="5" opacity="0.9"/>'
    for yy in range(720, H, 26):
        b += f'<path d="M0,{yy} Q400,{yy-8} 800,{yy} T1600,{yy}" stroke="#D8CBAE" stroke-width="3" fill="none" opacity="0.55"/>'
    b += f'<rect x="760" y="830" width="290" height="150" fill="#E6DCC4" opacity="0"/>'
    # stones
    b += f'<path d="M800,930 q20,-90 110,-100 q90,10 110,100 Z" fill="#6E6A5E"/><path d="M830,900 q40,-50 90,-56" stroke="#8D897C" stroke-width="10" fill="none" stroke-linecap="round"/>'
    b += f'<path d="M1060,950 q10,-50 60,-56 q50,6 60,56 Z" fill="#5E5A50"/><path d="M640,960 q8,-36 44,-40 q36,4 44,40 Z" fill="#7A766A"/>'
    # moss patches
    for cx, cy in [(860, 940), (1110, 958), (690, 966)]:
        b += f'<ellipse cx="{cx}" cy="{cy}" rx="90" ry="16" fill="{GRASS}" opacity="0.8"/>'
    # stepping stones
    for i, (cx, cy) in enumerate([(300, 1150), (420, 1080), (540, 1020)]):
        b += f'<ellipse cx="{cx}" cy="{cy}" rx="{70-i*8}" ry="{26-i*3}" fill="#B9AE95"/>'
    # bench
    b += f'<rect x="1220" y="1000" width="300" height="26" rx="6" fill="{CEDAR}"/><rect x="1240" y="1026" width="20" height="60" fill="{CEDAR_D}"/><rect x="1480" y="1026" width="20" height="60" fill="{CEDAR_D}"/>'
    b += dog(1360, 1000, 0.5, sit=True)
    b += shrub(1500, 760, 1.0) + shrub(80, 790, 0.9, seed=9)
    b += f'<rect width="{W}" height="{H}" fill="url(#shade)"/>'
    return frame(b)

def veranda():
    b = f'<rect width="{W}" height="{H}" fill="url(#sky)"/><circle cx="1300" cy="360" r="300" fill="url(#sun)"/>'
    b += ground(760) + oak(1350, 780, 1.15, seed=11) + fence(760, 900, W, 110)
    # porch roof (metal)
    b += f'<path d="M-20,120 L980,220 L980,300 L-20,240 Z" fill="#C9CCC6"/>'
    for i in range(0, 1000, 38):
        b += f'<line x1="{i}" y1="{120+i*0.1:.0f}" x2="{i}" y2="{240+i*0.06:.0f}" stroke="#AEB2AB" stroke-width="3"/>'
    b += f'<rect x="-20" y="240" width="1000" height="34" fill="{IVORY}"/>'
    # wall
    b += f'<rect x="0" y="274" width="560" height="660" fill="#EFEBDF"/>'
    for yy in range(300, 934, 34):
        b += f'<line x1="0" y1="{yy}" x2="560" y2="{yy}" stroke="#DAD4C4" stroke-width="3"/>'
    b += f'<rect x="150" y="420" width="220" height="300" fill="#2D3B33"/><rect x="164" y="434" width="192" height="272" fill="#8FA7A0" opacity="0.5"/><line x1="260" y1="434" x2="260" y2="706" stroke="{IVORY}" stroke-width="8"/>'
    # porch floor
    b += f'<path d="M0,934 L1000,934 L1000,980 L0,1000 Z" fill="#B58A60"/><path d="M0,1000 L1000,980 L1000,1010 L0,1040 Z" fill="#8E6A48"/>'
    # posts
    for px in [560, 960]:
        b += f'<rect x="{px}" y="274" width="34" height="660" fill="{IVORY}"/>'
    # hanging plant
    b += f'<line x1="760" y1="274" x2="760" y2="420" stroke="#6E5A44" stroke-width="3"/><path d="M710,420 h100 l-14,50 h-72 Z" fill="{EARTH}"/>'
    for a in range(-60, 70, 20):
        b += f'<path d="M760,425 q{a},40 {a*1.4},{110+abs(a)}" stroke="{GRASS}" stroke-width="8" fill="none" stroke-linecap="round"/>'
    # rocking chair + dog bed + bowl
    b += f'<rect x="80" y="760" width="190" height="20" fill="{CEDAR}"/><rect x="90" y="600" width="20" height="300" fill="{CEDAR_D}"/><rect x="240" y="640" width="18" height="260" fill="{CEDAR_D}"/><path d="M60,920 q110,30 230,0" stroke="{CEDAR_D}" stroke-width="12" fill="none"/>'
    b += f'<ellipse cx="560" cy="930" rx="230" ry="44" fill="{SAGE}"/><ellipse cx="560" cy="918" rx="190" ry="30" fill="#A6B39A"/>'
    b += dog(520, 930, 0.62, sit=True, c="#6B533F")
    b += f'<ellipse cx="840" cy="932" rx="46" ry="14" fill="#C9CCC6"/><ellipse cx="840" cy="926" rx="34" ry="8" fill="#9DC1BD"/>'
    b += grass_tufts(1040, H, 140)
    return frame(b)

def den():
    d = defs("#4A3A2A", "#5A4632")
    b = f'<rect width="{W}" height="{H}" fill="#E9E1CF"/>'
    # wood wall panels
    for i, x in enumerate(range(0, W, 120)):
        b += f'<rect x="{x}" y="0" width="120" height="860" fill="{["#B98B5E", "#B08257", "#C29466"][i % 3]}"/>'
        b += f'<line x1="{x}" y1="0" x2="{x}" y2="860" stroke="#8E6440" stroke-width="3" opacity="0.6"/>'
    # window with oaks outside
    b += f'<rect x="560" y="140" width="520" height="440" fill="{IVORY}"/><rect x="584" y="164" width="472" height="392" fill="#D9E4D6"/>'
    b += f'<svg x="584" y="164" width="472" height="392" viewBox="0 0 1600 1330" preserveAspectRatio="xMidYMid slice"><rect width="1600" height="1330" fill="#E9EFE2"/>{oak(800, 1400, 1.6, seed=21)}</svg>'
    b += f'<line x1="820" y1="164" x2="820" y2="556" stroke="{IVORY}" stroke-width="12"/><line x1="584" y1="360" x2="1056" y2="360" stroke="{IVORY}" stroke-width="12"/>'
    b += f'<rect x="540" y="580" width="560" height="26" fill="{IVORY}"/>'
    # floor + rug
    b += f'<rect x="0" y="860" width="{W}" height="{H-860}" fill="#8E6A48"/>'
    for x in range(0, W, 160):
        b += f'<line x1="{x}" y1="860" x2="{x-120}" y2="{H}" stroke="#7A5A3C" stroke-width="3"/>'
    b += f'<ellipse cx="820" cy="1030" rx="620" ry="120" fill="{CREAM}"/><ellipse cx="820" cy="1030" rx="560" ry="96" fill="none" stroke="{GOLD}" stroke-width="5" opacity="0.7"/>'
    # lounge beds
    for cx, c1, c2 in [(470, SAGE, "#A6B39A"), (1180, FOREST, MOSS)]:
        b += f'<ellipse cx="{cx}" cy="990" rx="230" ry="60" fill="{c1}"/><ellipse cx="{cx}" cy="972" rx="186" ry="40" fill="{c2}"/>'
    b += dog(440, 990, 0.7, sit=True, c="#5B4636") + dog(1210, 990, 0.7, sit=True, c="#C99A63", flip=True)
    # plant + lamp + thermostat feel (soft glow)
    b += f'<path d="M110,860 h120 l-16,-110 h-88 Z" fill="{EARTH}"/>'
    for a in [-70, -35, 0, 30, 65]:
        b += f'<ellipse cx="{170+a}" cy="{640-abs(a)}" rx="44" ry="90" transform="rotate({a/2} {170+a} {640-abs(a)})" fill="{GRASS}"/>'
    b += f'<circle cx="1420" cy="420" r="220" fill="url(#sun)" opacity="0.8"/><rect x="1412" y="430" width="16" height="430" fill="{WOOD}"/><path d="M1350,430 h140 l-30,-110 h-80 Z" fill="{GOLDS}"/>'
    return frame(b, d)

def kitchen():
    b = f'<rect width="{W}" height="{H}" fill="#EFE7D6"/>'
    b += f'<rect x="0" y="0" width="{W}" height="620" fill="#E4D9C2"/>'
    for x in range(0, W, 90):  # subway tile
        for y in range(0, 620, 46):
            off = 45 if (y // 46) % 2 else 0
            b += f'<rect x="{x+off}" y="{y}" width="88" height="44" fill="none" stroke="#D3C6AB" stroke-width="2"/>'
    b += f'<circle cx="1260" cy="220" r="260" fill="url(#sun)"/>'
    # counter
    b += f'<rect x="0" y="620" width="{W}" height="40" fill="#CFC2A6"/><rect x="0" y="660" width="{W}" height="{H-660}" fill="#B58A60"/>'
    for y in range(700, H, 60):
        b += f'<path d="M0,{y} Q800,{y-10} 1600,{y}" stroke="#A07650" stroke-width="3" fill="none" opacity="0.6"/>'
    # wooden board
    b += f'<rect x="250" y="760" width="1100" height="300" rx="40" fill="#C9A070"/><rect x="250" y="1040" width="1100" height="26" rx="13" fill="#9C774F"/>'
    # three cups (flavors)
    flavors = [("#E9C99A", "#C98B4E", "#8A5A2B"), ("#F3D3CF", "#D98C86", "#6E8B5A"), ("#D9CBE0", "#7C5E86", "#5E8A72")]
    for i, (a, c, acc) in enumerate(flavors):
        cx = 480 + i * 320
        b += f'<path d="M{cx-110},820 L{cx-86},1010 L{cx+86},1010 L{cx+110},820 Z" fill="{IVORY}"/><path d="M{cx-110},820 L{cx+110},820 L{cx+106},850 L{cx-106},850 Z" fill="{GOLD}" opacity="0.7"/>'
        b += f'<ellipse cx="{cx}" cy="820" rx="116" ry="34" fill="{c}"/><path d="M{cx-112},818 q40,-120 112,-130 q72,10 112,130 Z" fill="{a}"/>'
        b += f'<path d="M{cx-70},760 q40,-30 80,-10 t70,10" stroke="{IVORY}" stroke-width="10" fill="none" stroke-linecap="round" opacity="0.6"/>'
        b += f'<path d="M{cx+20},700 q30,-40 70,-34 q-6,40 -70,34 Z" fill="{acc}"/><path d="M{cx+10},706 q-30,-40 -66,-30 q10,38 66,30 Z" fill="{acc}" opacity="0.8"/>'
    # garnishes
    b += f'<path d="M1300,1120 q30,-60 90,-50 q-10,60 -90,50 Z" fill="{GRASS}"/><path d="M1230,1130 q-40,-50 -100,-30 q30,50 100,30 Z" fill="{MOSS}"/>'
    for (x, y, c) in [(240, 1140, "#C0473F"), (300, 1150, "#C0473F"), (1440, 1000, "#4A3352"), (1480, 1030, "#4A3352"), (1410, 1040, "#4A3352")]:
        b += f'<circle cx="{x}" cy="{y}" r="22" fill="{c}"/><circle cx="{x-6}" cy="{y-7}" r="5" fill="{IVORY}" opacity="0.5"/>'
    b += f'<ellipse cx="120" cy="1000" rx="90" ry="70" fill="#D6873C"/><path d="M120,930 q6,-30 20,-36" stroke="{GRASS_D}" stroke-width="10" fill="none"/>'
    for k in range(-2, 3):
        b += f'<path d="M{120+k*30},935 q{k*6},65 0,130" stroke="#B86E2C" stroke-width="4" fill="none" opacity="0.6"/>'
    return frame(b)

def cove():
    b = f'<rect width="{W}" height="{H}" fill="url(#sky)"/><circle cx="1250" cy="300" r="280" fill="url(#sun)"/>'
    b += pine(160, 640, 0.9, MOSS) + oak(1380, 700, 1.0, seed=31) + fence(690, 0, W, 110)
    b += ground(700)
    # splash pool (oval) with ripples
    b += f'<ellipse cx="760" cy="930" rx="560" ry="170" fill="#C7B58F"/><ellipse cx="760" cy="922" rx="520" ry="150" fill="url(#water)"/>'
    for k in range(5):
        b += f'<ellipse cx="{700+k*20}" cy="{920}" rx="{80+k*80}" ry="{22+k*22}" fill="none" stroke="{IVORY}" stroke-width="4" opacity="{0.55-k*0.09:.2f}"/>'
    # sprinkler arcs & droplets
    r = random.Random(4)
    b += f'<rect x="1220" y="1000" width="22" height="70" fill="#6E6A5E"/>'
    for a in range(6):
        b += f'<path d="M1231,1000 Q{1231-120-a*60},{700-a*20} {1231-260-a*80},{960+a*10}" stroke="#BFD9D5" stroke-width="5" fill="none" stroke-dasharray="4 18" opacity="0.9"/>'
    for _ in range(60):
        x = r.uniform(480, 1060); y = r.uniform(640, 860)
        b += f'<ellipse cx="{x:.0f}" cy="{y:.0f}" rx="5" ry="8" fill="#D6ECE8" opacity="0.85"/>'
    b += dog(700, 960, 0.62, c="#5B4636")
    b += f'<path d="M560,880 q60,-60 120,-10 M860,880 q60,-60 120,-10" stroke="{IVORY}" stroke-width="8" fill="none" stroke-linecap="round" opacity="0.8"/>'
    b += grass_tufts(1060, H, 160)
    return frame(b)

def lookout():
    d = defs("#E8C891", "#F6E7C6")
    b = f'<rect width="{W}" height="{H}" fill="url(#sky)"/><circle cx="1080" cy="560" r="360" fill="url(#sun)"/><circle cx="1080" cy="600" r="90" fill="#FBEBC3"/>'
    # distant tree line & meadow
    b += f'<path d="M0,640 q120,-60 240,-20 q120,-70 260,-10 q140,-60 260,0 q120,-50 260,-6 q150,-60 300,4 q140,-40 280,10 L1600,700 L0,700 Z" fill="#6B7F5A" opacity="0.75"/>'
    b += ground(700)
    b += oak(180, 960, 1.35, seed=41, dark=True) + oak(1500, 980, 1.2, seed=43, dark=True)
    # platform
    px, py = 560, 640
    b += f'<rect x="{px}" y="{py}" width="520" height="34" fill="{CEDAR_D}"/>'
    for x in [px+20, px+480]:
        b += f'<rect x="{x}" y="{py+34}" width="26" height="420" fill="{CEDAR_D}"/>'
    b += f'<path d="M{px+40},{py+34} L{px+480},{py+420} M{px+480},{py+34} L{px+40},{py+420}" stroke="{CEDAR_D}" stroke-width="14"/>'
    b += f'<rect x="{px}" y="{py-110}" width="520" height="14" fill="{CEDAR}"/>'
    for x in range(px, px+521, 52):
        b += f'<rect x="{x}" y="{py-110}" width="10" height="110" fill="{CEDAR}"/>'
    # stairs
    for k in range(8):
        b += f'<rect x="{px+520+k*30}" y="{py+40+k*50}" width="70" height="12" fill="{CEDAR}"/>'
    b += f'<path d="M{px+520},{py+30} L{px+780},{py+440}" stroke="{CEDAR_D}" stroke-width="10"/>'
    b += dog(px+230, py, 0.42, c="#3E3026")
    b += grass_tufts(1000, H, 160)
    b += f'<rect width="{W}" height="{H}" fill="url(#shade)"/>'
    return frame(b, d)

for name, fn in [("zen-garden", zen), ("veranda", veranda), ("den", den), ("kitchen", kitchen), ("cove", cove), ("lookout", lookout)]:
    open(f"/tmp/illus/{name}.svg", "w").write(fn())
print("ok")
