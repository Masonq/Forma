# Portrait <id>.webp (profile list, 864x1536) from the demon cut-out <id>2.webp on its darkened hall: python3 tools/portrait.py assets plutus gaap ...
import sys
from PIL import Image, ImageEnhance
A = sys.argv[1]
for i in sys.argv[2:]:
    bg = ImageEnhance.Brightness(Image.open(f'{A}/hall_{i}.webp').convert('RGB').resize((864, 1536))).enhance(0.5)
    d = Image.open(f'{A}/{i}2.webp').convert('RGBA'); k = 1536 * 1.02 / d.height; d = d.resize((round(d.width * k), round(d.height * k)), Image.LANCZOS)
    bg.paste(d, ((864 - d.width) // 2, 1536 - d.height + 40), d); bg.save(f'{A}/{i}.webp', quality=82)
    print(i, d.size)
