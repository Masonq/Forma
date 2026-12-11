# Builds hall_fx.json entries (flame spots) and glow_<id>.png (light sources) for the new halls from the hall pictures.
import sys, json, numpy as np
from PIL import Image, ImageFilter, ImageDraw
from scipy import ndimage
A = sys.argv[1]; ids = sys.argv[2:]
fx = json.load(open(f'{A}/hall_fx.json'))
TOP = 800   # the altar covers the hall below y≈806
for hid in ids:
    im = Image.open(f'{A}/hall_{hid}.webp').convert('RGB'); a = np.asarray(im).astype(float)
    R, G, B = a[..., 0], a[..., 1], a[..., 2]
    lum = R * .3 + G * .59 + B * .11
    core = (lum > 225) & (R > 240) & (B < 215) & (R - B > 40)
    core[TOP:] = False
    lab, n = ndimage.label(core)
    spots = []
    for i, sl in enumerate(ndimage.find_objects(lab)):
        m = lab[sl] == i + 1; area = m.sum()
        if area < 6: continue
        h, w = sl[0].stop - sl[0].start, sl[1].stop - sl[1].start
        if h < w * 0.8 or area > 1500: continue   # flames are upright and small; wide/huge bright patches are doors and gold glare
        cy, cx = ndimage.center_of_mass(m)
        spots.append([int(sl[1].start + cx), int(sl[0].start + cy), int(min(26, max(4, round(h * 0.9))))])
    # bright doorways are glare, not flames
    DOOR = {'plutus': (360, 600, 520, 800), 'mammon': (330, 560, 560, 800)}.get(hid)
    if DOOR: spots = [s for s in spots if not (DOOR[0] <= s[0] <= DOOR[2] and DOOR[1] <= s[1] <= DOOR[3])]
    if hid == 'mammon': spots = [s for s in spots if 370 <= s[0] <= 500 and s[1] < 560]   # only the chandeliers; glints on gold are not flames
    spots = [[x, y, min(h, 10)] for x, y, h in spots]
    spots.sort(key=lambda s: -s[2]); spots = spots[:32]
    # glow: the bright, warm parts of the upper hall, blurred (drawn additively and breathing)
    g = np.clip((lum - 150) / 105, 0, 1) ** 1.6
    rgb = (a * g[..., None]).clip(0, 255).astype('uint8')[:TOP]
    gi = Image.fromarray(rgb).filter(ImageFilter.GaussianBlur(6))
    al = np.asarray(gi.convert('L')).astype(float); al = (np.clip(al * 1.6, 0, 255)).astype('uint8')
    out = gi.convert('RGBA'); out.putalpha(Image.fromarray(al)); out.save(f'{A}/glow_{hid}.png', optimize=True)
    fx[hid] = {'flames': spots, 'glow': [0, 0, 864, TOP]}
    # preview with marks
    pv = im.copy(); d = ImageDraw.Draw(pv)
    for x, y, h in spots: d.ellipse([x - h, y - h, x + h, y + h], outline=(0, 255, 0), width=3)
    pv.resize((432, 768)).save(f'/tmp/fx_{hid}.png')
    print(hid, len(spots), spots[:8])
json.dump(fx, open(f'{A}/hall_fx.json', 'w'), separators=(', ', ': '))
