#!/usr/bin/env python3
"""Перекраска картинок в светлую гамму. Исходники берутся из метки git green-board (зелёная доска)."""
import subprocess, io, pathlib, numpy as np
from PIL import Image, ImageFilter
R = pathlib.Path(__file__).resolve().parent.parent
src = lambda f: Image.open(io.BytesIO(subprocess.check_output(['git', '-C', str(R), 'show', f'green-board:site/img/{f}']))).convert('RGBA')
def save(a, f, q=86): (Image.fromarray(np.clip(a, 0, 255).astype('uint8')) if isinstance(a, np.ndarray) else a).save(R / 'site/img' / f, quality=q, method=6)
def gmap(l, stops):
    xs = [s[0] for s in stops]; return np.stack([np.interp(l, xs, [s[1][i] for s in stops]) for i in range(3)], -1)
lum = lambda a: (a[..., :3] * [.3, .59, .11]).sum(-1) / 255
OAK = [(0, (150, 98, 46)), (.06, (186, 128, 66)), (.16, (214, 162, 94)), (.34, (238, 200, 138)), (.6, (250, 228, 184)), (1, (255, 248, 232))]
# доска: белая, с едва заметными тёплыми разводами
a = np.asarray(src('board.webp')).astype(float); l = lum(a); big = np.asarray(Image.fromarray((l * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(14))) / 255.
t = np.clip((big - big.mean()) / (big.std() * 3), -1, 1)[..., None]
save(np.array([255, 253, 248.]) - np.clip(t, 0, 1) * [2, 3, 6] - np.clip(-t, 0, 1) * [1, 1, 2], 'board.webp', 97)
# полка первого экрана
wood = lambda a: gmap(np.clip(lum(a) * 1.15, 0, 1), OAK)
a = np.asarray(src('ledge.webp')).astype(float); H, W = a.shape[:2]; l = lum(a)
edge = int(np.argmax(l[:, W // 3:].mean(1) > .1)); print('кромка полки', edge, H)
al = np.clip((np.arange(H) - edge + 1.5) / 2, 0, 1)[:, None] * np.ones((H, W)); rgb = wood(a)
save(np.dstack([rgb, al * 255]), 'ledge.webp')
# мелок красный
c = np.asarray(src('chalk.webp')).astype(float); l = lum(c); red = gmap(np.clip(l, 0, 1), [(0, (120, 20, 16)), (.35, (176, 34, 27)), (.65, (222, 58, 46)), (.85, (240, 92, 76)), (1, (255, 150, 132))])
chalk = Image.fromarray(np.dstack([red, c[..., 3]]).astype('uint8')); save(chalk, 'chalk.webp', 90)
k = 2; w, h = 270 * k, 110 * k; L = int(w * .665); ch = chalk.resize((L, round(L * chalk.height / chalk.width)), Image.LANCZOS)
big = Image.new('RGBA', (w * 2, h * 4)); cx, cy = w // 2 + int(w * .15), h * 2 + int(h * .31); big.paste(ch, (cx, cy - ch.height // 2)); big = big.rotate(-np.degrees(.096), Image.BICUBIC, center=(cx, cy))
sh = Image.new('RGBA', big.size, (96, 50, 16, 0)); sh.putalpha(big.getchannel('A').filter(ImageFilter.GaussianBlur(7)).point(lambda v: int(v * .55)))
o = Image.new('RGBA', big.size); o.alpha_composite(sh.transform(sh.size, Image.AFFINE, (1, 0, -4, 0, 1, -9))); o.alpha_composite(big); save(o.crop((w // 2, h * 2, w // 2 + w, h * 3)), 'chalk-rest.webp', 90)
# нижняя полка с губкой
a = np.asarray(src('ledge-eraser.webp')).astype(float); H, W = a.shape[:2]; l = lum(a); s = W / 2048
g = l[:, : W // 2].mean(1); e = int(np.argmax(np.diff(g[int(H * .35):int(H * .65)]))) + int(H * .35) + 1; print('кромка низа', e, H, W)
from PIL import ImageDraw
def poly(pts):  # точки в координатах уменьшенной до 1500 пикселей картинки
    m = Image.new('L', (W * 2, H * 2)); ImageDraw.Draw(m).polygon([(x * W / 750, y * W / 750) for x, y in pts], fill=255); return np.asarray(m.resize((W, H), Image.LANCZOS)).astype(float)[..., None] / 255
al = np.clip((np.arange(H) - e + 1.5) / 2, 0, 1)[:, None] * np.ones((H, W)); rgb = wood(a)
block = poly([(944, 91), (947, 86), (953, 83), (1148, 74), (1156, 74), (1187, 84), (1191, 90), (1191, 142), (1186, 146), (1000, 156), (993, 155), (948, 145), (944, 141)])
warm = poly([(944, 91), (947, 86), (953, 83), (1148, 74), (1156, 74), (1187, 84), (1191, 90), (1191, 118), (995, 131), (944, 118)])
paint = gmap(np.clip(l * 1.5, 0, 1), [(0, (168, 34, 26)), (.3, (200, 46, 36)), (.6, (226, 66, 53)), (1, (250, 140, 120))]); felt = gmap(np.clip(l * 2.2, 0, 1), [(0, (52, 38, 34)), (.5, (104, 84, 76)), (1, (176, 156, 146))])
rgb = rgb * (1 - block) + (paint * warm + felt * (1 - warm)) * block
# старый мелок закрываем соседней доской, на его место кладём красный
hole = np.asarray(Image.fromarray((poly([(1236, 116), (1374, 116), (1374, 172), (1236, 172)])[..., 0] * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(6)))[..., None] / 255.
rgb = rgb * (1 - hole) + np.roll(rgb, 900, 1) * hole
low = Image.fromarray(np.dstack([np.clip(rgb, 0, 255), np.full((H, W), 255.)]).astype('uint8')); L = 176; ch = chalk.resize((L, round(L * chalk.height / chalk.width)), Image.LANCZOS)
lay = Image.new('RGBA', low.size); lay.paste(ch, (1694, 192 - ch.height // 2)); lay = lay.rotate(-7, Image.BICUBIC, center=(1694, 184))
sh = Image.new('RGBA', low.size, (96, 50, 16, 0)); sh.putalpha(lay.getchannel('A').filter(ImageFilter.GaussianBlur(4)).point(lambda v: int(v * .6)))
low.alpha_composite(sh.transform(sh.size, Image.AFFINE, (1, 0, -3, 0, 1, -6))); low.alpha_composite(lay); rgb = np.asarray(low)[..., :3].astype(float)
al = np.maximum(al, block[..., 0]); save(np.dstack([rgb, al * 255]), 'ledge-eraser.webp')
print('цвет низа', '#%02x%02x%02x' % tuple(int(v) for v in rgb[-40:].mean((0, 1))))
