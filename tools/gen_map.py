"""Собирает карту last_draft: восемь островов-арен вокруг круглой площади.
Запуск: python3 tools/gen_map.py forest_solo.vmap team_logos_radiant.vmap выход.vmap
Из примеров Valve берём только таблицу кусков рельефа и свет, планировка своя."""
import sys, math, random, copy, os
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from dmx import *
from collections import defaultdict
random.seed(7)
head, pre, els = load(sys.argv[1])
_, _, ov_els = load(sys.argv[2])
world = [x for x in els if x.type == 'CMapWorld'][0]
grid = [x for x in els if x.type == 'CMapDotaTileGrid'][0]
g = grid.get('layerData')[0]
N, V, OB, BL = 64, 65, 257, 513
C = 256
def runs(a):
    o, i = [], 0
    while i < len(a): n = a[i]; o.append(tuple(a[i+1:i+1+n])); i += 1 + n
    return o
cfg = runs(g.get('cellConfiguration')); obj = runs(g.get('objectConfiguration'))
hv, wv, ori = g.get('verticesHeight'), g.get('verticesWater'), g.get('cellsOrientation')
var = g.get('cellsVariationId')
def corners(x, y): return (y*V+x, y*V+x+1, (y+1)*V+x+1, (y+1)*V+x)
def key(h, w, x, y):
    ix = corners(x, y); a = [h[i] for i in ix]; m = min(a)
    return tuple(q-m for q in a), tuple(int(w[i]) for i in ix)
# ---------- какие куски рельефа к какому рисунку вершин подходят ----------
ep = g.get('edgesPath')
tiles = defaultdict(list)
for i, c in enumerate(cfg):
    y, x = divmod(i, N)
    if g.get('cellsMaterialSet')[i] != 0 or g.get('cellsTileSet')[i] != 0: continue
    if hv[corners(x, y)[0]] > 3: continue
    if len(c) == 2: continue          # пустые клетки без земли
    h, w = key(hv, wv, x, y)
    for r in range(4):
        rot = lambda t: tuple(t[(k-r) % 4] for k in range(4))
        tiles[(rot(h), rot(w))].append((c, (ori[i]+r) % 4))
# ---------- планировка ----------
H = [3]*(V*V); W = [0]*(V*V)
PITCH, HALF = 13, 4           # шаг между аренами и полуширина острова, в клетках
CEN = [(32+dx*PITCH, 32+dy*PITCH) for dy in (1, 0, -1) for dx in (-1, 0, 1)]
HUB = (32, 32)
AR = [c for c in CEN if c != HUB]
LO, HI = 32-PITCH-HALF-4, 32+PITCH+HALF+4
def cheb(x, y, c): return max(abs(x-c[0]), abs(y-c[1]))
def inhub(x, y): return math.hypot(x-32, y-32) <= 5.75
for y in range(V):
    for x in range(V):
        i = y*V+x
        if LO <= x <= HI and LO <= y <= HI:
            H[i] = 0
            if any(cheb(x, y, a) <= HALF for a in AR) or inhub(x, y): H[i] = 1
for y in range(LO, HI+1):
    for x in range(LO, HI+1):
        if H[y*V+x] == 0 and all(H[(y+b)*V+x+a] == 0 for a in (-1, 0, 1) for b in (-1, 0, 1)): W[y*V+x] = 1
miss = set(); conf = []; co = []
for y in range(N):
    for x in range(N):
        k = key(H, W, x, y); o = tiles.get(k)
        if not o: miss.add(k); o = tiles[((0,)*4, (0,)*4)]
        if k == ((0,)*4, (0,)*4):
            c, r = ((5292, -1, 18757, 18780, -1, 2147483647, 18790, -1), random.randrange(4))
        else: c, r = random.choice(o)
        conf += [len(c), *c]; co.append(r)
print('нет рисунков:', miss)
# ---------- деревья ----------
tree = defaultdict(list)
for i, c in enumerate(obj):
    t = g.get('objectsTreeType')[i]
    if c and t: tree[t].append((c, g.get('objectsTreeSize')[i], g.get('objectsPitch')[i], g.get('objectsRotation')[i]))
print({k: len(v) for k, v in tree.items()})
O = {k: [0]*(OB*OB) for k in ('objectsTileSet','objectsPropType','objectsPlantType','objectsTreeType','objectsTreeSize','objectsRotation','objectsPitch')}
OV = [255]*(OB*OB); OC = [()]*(OB*OB)
def plant(ox, oy, t):
    i = oy*OB+ox
    if not (0 <= ox < OB and 0 <= oy < OB) or OC[i]: return
    c, s, p, r = random.choice(tree[t])
    OC[i] = c; O['objectsTreeType'][i] = t; O['objectsTreeSize'][i] = s; O['objectsPitch'][i] = p; O['objectsRotation'][i] = r; OV[i] = 0
ORDER = sorted(range(8), key=lambda i: -math.atan2(AR[i][1]-32, AR[i][0]-32))
# Темы арен по номеру: деревья ближе к бою и во втором ряду (1 сосна, 2 лето, 3 осень, 4 весна), пол, оттенок пола, украшения.
PATH, DIRE, DIRT, BED, LAVA = ('blends/'+m for m in ('stone_path001', 'mod_dire_path_000', 'mod_radiant_path_000', 'mod_radiant_riverbed_path_000', 'dire_lava'))
THEME = [
    ((4, 4), None, None, 'petals'),                 # цветущий сад
    ((3, 1), DIRE, (150, 130, 125, 255), 'lava'),   # пекло
    ((2, 2), PATH, (255, 255, 255, 255), 'fort'),   # крепость
    ((1, 1), BED, (255, 255, 255, 255), 'ring'),    # сухое русло
    ((3, 3), DIRT, (255, 235, 205, 255), 'ring'),   # осень
    ((1, 3), DIRE, (190, 185, 200, 255), 'ring'),   # пепелище
    ((2, 4), None, None, 'rays'),                   # светлая роща
    ((4, 1), PATH, (225, 215, 190, 255), 'ring'),   # старый храм
]
KIND = [None]*8
for n, i in enumerate(ORDER): KIND[i] = THEME[n][0]
for n, (cx, cy) in enumerate(AR):
    c = (cx*4, cy*4)
    for a in range(-14, 15, 2):
        for d in (12, 14):
            q = a + (1 if d == 14 else 0)
            if abs(q) > 14: continue
            for ox, oy in ((q, d), (q, -d), (d, q), (-d, q)): plant(c[0]+ox, c[1]+oy, KIND[n][d == 14])
for a in range(0, 360, 6):                     # редкая роща по краю площади, четыре прохода открыты
    if min(a % 90, 90 - a % 90) < 16: continue
    for r in (19.5, 21.3): plant(round(128+r*math.cos(math.radians(a))), round(128+r*math.sin(math.radians(a))), 3 if (a//90) % 2 else 4)
for oy in range(0, OB, 2):                     # лес по краю карты
    for ox in range(0, OB, 2):
        d = max(LO*4-ox, ox-HI*4, LO*4-oy, oy-HI*4)
        if 5 <= d <= 15 and random.random() < 0.8: plant(ox+random.randrange(2), oy+random.randrange(2), random.choice((1, 1, 1, 2)))
oc = []
for c in OC: oc += [len(c), *c]
# ---------- окраска земли ----------
def noise(x, y): return math.sin(x*0.21+1.3)*math.cos(y*0.17)+0.6*math.sin((x+y)*0.09+2)+0.4*math.sin(x*0.5-y*0.43)
BO, BC, BT = [], [], []
for y in range(BL):
    for x in range(BL):
        v = max(0, min(255, int((noise(x, y)-0.55)*220)))
        # круглые площадки: внутри камень, по краю утоптанная земля
        px, py = x/8-32, y/8-32
        d = math.hypot(px, py)*C; rim = 700
        if d > 1500: d, rim = min((math.hypot(px-(a[0]-32), py-(a[1]-32))*C, 520) for a in AR)
        d += 14*math.sin(math.atan2(py, px)*9)
        if d < rim: o = (0, 0, 255, 128)
        elif d < rim+110: o = (0, 0, int(255*(rim+110-d)/110), 128)
        elif d < rim+260: o = (v, int(255*(d-rim-110)/150), 0, 128)
        else: o = (v, 255, 0, 128)
        BO.append(o); BC.append((254, 254, 254, 0)); BT.append((0, 0, 0, 0))
g.set('cellConfiguration', conf); g.set('cellsOrientation', co)
for k in ('cellsTileSet', 'cellsHidden', 'cellsMaterialSet', 'cellsCustomPathType', 'cellsVariationId'): g.set(k, [0]*(N*N))
g.set('verticesHeight', H); g.set('verticesWater', W)
g.set('edgesPath', [0]*len(ep)); g.set('edgesDestruction', [0]*len(ep))
g.set('objectConfiguration', oc); g.set('objectsVariationId', OV)
for k, v in O.items(): g.set(k, v)
g.set('blendOpacity', BO); g.set('blendColor', BC); g.set('blendTransitionAndPath', BT); g.set('grassOpacity', [255]*(BL*BL))
# ---------- сущности ----------
KEEP = {'dota_minimap_boundary', 'ent_dota_lightinfo', 'env_fog_controller', 'env_tonemap_controller', 'water_lod_control', 'dota_custom_game_events', 'env_wind', 'world_bounds', 'env_global_light'}
def every(n):
    for k in n.get('children', []):
        yield k
        if k.type in ('CMapGroup',): yield from every(k)
ents = [x for x in every(world) if x.type == 'CMapEntity' and x.get('entity_properties').get('classname') in KEEP]
sample = [x for x in every(world) if x.type == 'CMapEntity' and x.get('entity_properties').get('classname') == 'prop_static'][0]
nid = [5000]
def clone(x):
    n = El(x.type, x.name)
    for k, (t, v) in x.a.items():
        if t == 1 and isinstance(v, El): v = clone(v)
        elif t == 33: v = [clone(y) if isinstance(y, El) else y for y in v]
        elif t > 32: v = list(v)
        if k == 'nodeID': nid[0] += 1; v = nid[0]
        if k == 'referenceID': v = random.getrandbits(63)
        n.a[k] = (t, v)
    return n
def entity(cls, pos, yaw=0.0, scale=1.0, tilt=(0.0, 0.0), **kv):
    e = clone(sample); q = e.get('entity_properties')
    if cls != 'prop_static': q.a.clear()
    else:
        q.set('skin', 'default'); q.set('rendercolor', '255 255 255 255'); q.set('disableinlowquality', '0')
    q.set('classname', cls, 5)
    for k, v in kv.items(): q.set(k, str(v), 5)
    e.set('origin', tuple(map(float, pos))); e.set('angles', (float(tilt[0]), float(yaw % 360), float(tilt[1]))); e.set('scales', (scale,)*3)
    ents.append(e); return e
def prop(model, pos, yaw=0.0, scale=1.0, **kv): return entity('prop_static', pos, yaw, scale, model='models/'+model+'.vmdl', **kv)
Z = 256.0
COLORS = ['243 201 9', '214 62 48', '66 134 230', '72 176 92', '160 86 214', '240 132 40', '58 196 196', '236 120 178']
def banner(x, y, yaw, color):
    prop('props_teams/banner_tintable', (x, y, Z), yaw, rendercolor=color+' 255', solid=0)
B = 24*C
seen = 0
for e in ents:
    q = e.get('entity_properties'); cl = q.get('classname')
    if cl == 'dota_minimap_boundary':
        s = 1 if e.get('origin')[0] > 0 else -1; e.set('origin', (s*B, s*B, 128.0))
    if cl == 'world_bounds':
        e.set('origin', (0.0, 0.0, 256.0)); q.set('min', '%d %d 0' % (-B, -B)); q.set('max', '%d %d 0' % (B, B))
def w2(c): return ((c[0]-32)*C, (c[1]-32)*C)
floor = clone([x for x in els if x.type == 'CMapMesh'][0])
def disc(pos, radius, mat, tint=(255, 255, 255, 255), n=48):
    o = clone(floor); m = o.get('meshData')
    o.set('origin', tuple(map(float, pos))); o.set('angles', (0.0, 0.0, 0.0)); o.set('scales', (1.0, 1.0, 1.0)); o.set('tintColor', tint); o.set('physicsType', 'none')
    P = [(radius*math.cos(2*math.pi*i/n), radius*math.sin(2*math.pi*i/n), 0.0) for i in range(n)]
    st = lambda k, name: [x for x in m.get(k).get('streams') if x.name.startswith(name)][0]
    m.set('vertexEdgeIndices', [2*i for i in range(n)]); m.set('vertexDataIndices', list(range(n)))
    m.set('edgeVertexIndices', [v for i in range(n) for v in ((i+1) % n, i)])
    m.set('edgeOppositeIndices', [v for i in range(n) for v in (2*i+1, 2*i)])
    m.set('edgeNextIndices', [v for i in range(n) for v in ((2*i+2) % (2*n), (2*i-1) % (2*n))])
    m.set('edgeFaceIndices', [0, -1]*n); m.set('edgeDataIndices', [i for i in range(n) for _ in (0, 1)]); m.set('edgeVertexDataIndices', list(range(2*n)))
    m.set('faceEdgeIndices', [2*n-2]); m.set('faceDataIndices', [0]); m.set('materials', ['materials/%s.vmat' % mat])
    m.get('vertexData').set('size', n); st('vertexData', 'position').set('data', P)
    f = m.get('faceVertexData'); f.set('size', 2*n)
    f.set('streams', [x for x in f.get('streams') if x.name.split(':')[0] in ('texcoord', 'normal', 'tangent')])
    uv, nr, tg = [], [], []
    for i in range(n):
        q = P[(i+1) % n]; uv += [((q[0]+pos[0])/512, -(q[1]+pos[1])/512), (0.0, 0.0)]; nr += [(0.0, 0.0, 1.0), (0.0, 0.0, 0.0)]; tg += [(1.0, 0.0, 0.0, -1.0), (0.0, 0.0, 0.0, 0.0)]
    st('faceVertexData', 'texcoord').set('data', uv); st('faceVertexData', 'normal').set('data', nr); st('faceVertexData', 'tangent').set('data', tg)
    m.get('edgeData').set('size', n)
    for x in m.get('edgeData').get('streams'): x.set('data', [0]*n)
    fd = m.get('faceData'); fd.set('size', 1)
    for x in fd.get('streams'):
        v = x.get('data')[:1]
        if x.name.startswith('textureScale'): v = [(0.5, 0.5)]
        if x.name.startswith('textureAxisU'): v = [(1.0, 0.0, 0.0, 0.0)]
        if x.name.startswith('textureAxisV'): v = [(0.0, -1.0, 0.0, 0.0)]
        if x.name.startswith('materialindex'): v = [0]
        x.set('data', v)
    m.get('subdivisionData').set('subdivisionLevels', [0]*(2*n)); m.get('subdivisionData').set('streams', [])
    ents.append(o)
STEP = ('stair_step007', 'stair_block002', 'stair_block001', 'stair_step007', 'stair_step008')
def ring(x, y, r, cnt):
    for k in range(cnt):
        a = 2*math.pi*k/cnt; m = STEP[k % 5]
        dz = {'stair_block002': -45, 'stair_block001': -10}.get(m, -6)
        prop('props_structures/'+m, (x+r*math.cos(a), y+r*math.sin(a), Z+dz), math.degrees(a)+90, solid=0, rendercolor='196 188 172 255')
for n, i in enumerate(ORDER):
    x, y = w2(AR[i])
    entity('info_target', (x, y, Z), targetname='ld_arena_%d' % (n+1))
    _, mat, tint, deco = THEME[n]
    if deco == 'lava': disc((x, y, Z+1), 505, LAVA)      # раскалённая кромка вокруг площадки
    if mat: disc((x, y, Z+1.6), 425, mat, tint)
    if deco in ('ring', 'fort'): ring(x, y, 440, 25)
    if deco == 'petals':
        for k in range(6): prop('props_nature/petals_00', (x+330*math.cos(k*1.05), y+330*math.sin(k*1.05), Z-6), k*67, solid=0)
    if deco == 'rays':
        for a, b in ((-420, 380), (120, 520), (460, 60)): prop('effects/radiant_lightrays', (x+a, y+b, Z+370), 297, tilt=(-38, -39), solid=0)
    if deco == 'fort':                                   # зубчатая стена по кромке острова
        for side, (dx, dy, yaw) in enumerate(((-1, 0, 270), (1, 0, 90), (0, -1, 0), (0, 1, 180))):
            for k in range(-3, 4):
                for m, off in (('good_base_wall001', 0), ('good_base_wall002', 150)):
                    t = k*300+off
                    if abs(t) > 960: continue
                    prop('props_structures/'+m, (x+dx*1010+(0 if dx else t), y+dy*1010+(t if dx else 0), Z-152), yaw, solid=0)
    for sx in (-1, 1):
        for sy in (-1, 1): banner(x+sx*600, y+sy*600, 45 if sx == sy else 315, COLORS[n])
entity('info_target', (0, 0, Z), targetname='ld_hub')
disc((0, 0, Z+1.5), 745, 'blends/stone_path001')
ring(0, 0, 760, 40)
for k in range(8):
    a = math.pi*(k+0.5)/4; banner(900*math.cos(a), 900*math.sin(a), math.degrees(a)+90, COLORS[k])
for k, cls in enumerate(['info_player_start_goodguys', 'info_player_start_badguys'] + ['info_player_start_dota']*8):
    a = 2*math.pi*k/10; entity(cls, (420*math.cos(a), 420*math.sin(a), Z+8), math.degrees(a)+180)
world.set('children', ents + [grid])
root = els[0]
for k in ('rootSelectionSet',):
    if root.get(k): root.get(k).set('children', [])
save(sys.argv[3], head, [], root)
print('сущностей', len(ents), 'деревьев', sum(1 for i in O['objectsTreeType'] if i))
if '-v' in sys.argv:
    for y in reversed(range(6, 60)): print(''.join('~' if W[y*V+x] else str(H[y*V+x]) for x in range(6, 60)))
