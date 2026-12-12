import sys
from PIL import Image
art,ren,out=sys.argv[1:4]
a=Image.open(art).convert('RGBA'); r=Image.open(ren).convert('RGBA')
H=600
def fit(im):
    bb=im.getbbox(); im=im.crop(bb); s=H*0.9/max(im.size); return im.resize((int(im.width*s),int(im.height*s)),Image.LANCZOS)
a=fit(a); r=fit(r)
W=Image.new('RGBA',(2*H,H),(62,60,58,255))
W.alpha_composite(a,((H-a.width)//2,(H-a.height)//2)); W.alpha_composite(r,(H+(H-r.width)//2,(H-r.height)//2))
W.convert('RGB').save(out,quality=90)
