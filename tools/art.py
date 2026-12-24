"""raw ComfyUI pictures -> game art:  python3 tools/art.py <folder with *_00001_.png>"""
import sys, os, json
import numpy as np
from PIL import Image, ImageFilter
src, out = sys.argv[1], 'public/art'
R = lambda n: Image.open(f'{src}/{n}_00001_.png').convert('RGB')
def crop(im, top=.0):   # 2:3 out of 832x1216
    w, h = im.size; nw = round(h * 2 / 3)
    x = (w - nw) // 2; return im.crop((x, 0, x + nw, h))
for c in json.load(open('src/cards.json'))['cards']:
    im = crop(R('aurelian2' if c['id'] == 'aurelian' else c['id']))
    im.resize((512, 768), Image.LANCZOS).save(f'{out}/full/{c["id"]}.webp', quality=84, method=6)
    im.resize((256, 384), Image.LANCZOS).filter(ImageFilter.UnsharpMask(1, 60, 2)).save(f'{out}/mini/{c["id"]}.webp', quality=80, method=6)
R('z_arena').save(f'{out}/arena.webp', quality=82, method=6); R('z_lobby').save(f'{out}/lobby.webp', quality=82, method=6)
crop(R('z_back')).resize((256, 384), Image.LANCZOS).save(f'{out}/back.webp', quality=82)
for n, s, box in (('me', 'duelist', (250, 40, 590, 380)), ('opp', 'nyx', (225, 210, 625, 610))):
    R(s).crop(box).resize((220, 220), Image.LANCZOS).save(f'{out}/ava_{n}.webp', quality=86)
# frame: made symmetric, then 9-sliced so that the metal band is thin, then tinted by rarity
f = np.asarray(R('z_frame')).astype(float); f = f[14:-14, 14:-14]; f = np.maximum(f, 0)
lum = f.max(2); lum = np.maximum(lum, 0); L = lum.shape[1] // 2
half = lum[:, :L]; lum = np.concatenate([half, half[:, ::-1]], 1); H = lum.shape[0] // 2
top = lum[:H]; lum = np.concatenate([top, top[::-1]], 0)
im = Image.fromarray(np.uint8(np.clip(lum, 0, 255)))
W0, H0 = im.size; b = 168; W, HH, B = 512, 768, 58
o = Image.new('L', (W, HH), 0)
xs, xd = [0, b, W0 - b, W0], [0, B, W - B, W]; ys, yd = [0, b, H0 - b, H0], [0, B, HH - B, HH]
for i in range(3):
    for j in range(3):
        if i == j == 1: continue
        o.paste(im.crop((xs[i], ys[j], xs[i + 1], ys[j + 1])).resize((xd[i + 1] - xd[i], yd[j + 1] - yd[j]), Image.LANCZOS), (xd[i], yd[j]))
l = np.asarray(o).astype(float) / 255
l = np.clip((l - .13) / .72, 0, 1)
ramp = dict(common=((38, 40, 52), (150, 158, 178), (240, 244, 255)), rare=((12, 30, 66), (70, 130, 220), (214, 234, 255)), epic=((36, 10, 70), (150, 80, 235), (240, 214, 255)), legendary=((58, 32, 6), (214, 158, 58), (255, 246, 206)))
yy, xx = np.mgrid[0:HH, 0:W]; edge = np.minimum(np.minimum(xx, W - 1 - xx), np.minimum(yy, HH - 1 - yy))
for k, (a, m, z) in ramp.items():
    a, m, z = map(np.array, (a, m, z)); t = l[..., None]
    rgb = np.where(t < .5, a + (m - a) * t * 2, m + (z - m) * (t - .5) * 2)
    al = np.clip(np.where(edge < B - 1, .8 * np.clip((B - edge) / 26, 0, 1) + l * 1.3, 0), 0, 1)
    Image.fromarray(np.uint8(np.dstack([rgb, al * 255])), 'RGBA').save(f'{out}/frame_{k}.webp', quality=88, method=6)
