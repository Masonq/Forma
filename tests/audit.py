"""Сверка с данными самой Доты и между собой: имена, строки перевода, файлы картинок, стили."""
import re,os,glob,sys
bad=[]
R='tests/data/'
abil=open(R+'npc_abilities.txt',errors='ignore').read()+''.join(open(f,errors='ignore').read() for f in glob.glob(R+'h/*.txt'))
items=open(R+'items.txt',errors='ignore').read()
units=open('game/scripts/npc/npc_units_custom.txt').read()
has=lambda n,t:'"%s"'%n in t
pool=open('src/vscripts/logic/pool.ts').read()
P=re.findall(r'"(\w+)"',pool.split('ABILITY_POOL')[1].split('];')[0]); H=re.findall(r'"(npc_dota_hero_\w+)"',pool)
for a in P:
    if not has(a,abil): bad.append('нет способности '+a)
for a in set(re.findall(r'"(\w+)"',pool.split('LINKED')[1])):
    if '_' in a and not has(a,abil): bad.append('нет связанной '+a)
for h in set(H):
    if not os.path.exists(R+'h/%s.txt'%h): bad.append('нет героя '+h)
w=open('src/vscripts/logic/waves.ts').read()
for u,rest in re.findall(r'w\("(\w+)", [\d.]+(.*?)\)',w):
    if not has('npc_ld_'+u,units): bad.append('нет крипа '+u)
    for a in re.findall(r'"(\w+)"',rest):
        if not has(a,abil): bad.append('нет умения крипа '+a)
own=open('game/scripts/npc/npc_items_custom.txt').read()
for i in re.findall(r'"item"\s+"(\w+)"',open('game/scripts/shops.txt').read()):
    if not has(i,items) and not has(i,own): bad.append('магазин: нет предмета '+i)
for i in re.findall(r'"(item_\w+)"',open('src/vscripts/Bots.ts').read()+open('src/panorama/hud.ts').read()):
    if not has(i,items) and not has(i,own): bad.append('код: нет предмета '+i)
for f in ('russian','english'):
    t=open(f'game/resource/addon_{f}.txt',encoding='utf-8-sig').read(); keys=re.findall(r'^\s*"([^"]+)"\s+"',t,re.M)
    d={k for k in keys if keys.count(k)>1}
    if d: bad.append(f'{f}: повторы {d}')
    src=''.join(open(x,encoding='utf-8').read() for x in ('src/panorama/hud.ts','src/panorama/loading.ts','content/panorama/layout/custom_game/hud.xml','content/panorama/layout/custom_game/custom_loading_screen.xml'))
    use=set(re.findall(r'["#](ld_[a-z0-9_]+)["\s<]',src))-{'ld_t_','ld_c_','ld_tip_','ld_attr_','ld_'}
    use|={'ld_t_'+x for x in re.findall(r'Toast(?:All)?\((?:p, |x, )?"(\w+)"|"(bet_\w+)"',open('src/vscripts/GameMode.ts').read()) for x in x if x and x!='clear'}
    use|={'ld_c_'+x for x in ('ban','hero','ability','remove','craft')}|{'ld_attr_'+x for x in('strength','agility','intelligence','all')}|{'npc_ld_'+u for u,_ in re.findall(r'w\("(\w+)", [\d.]+(.*?)\)',w)}
    gm=open('src/vscripts/GameMode.ts',encoding='utf-8').read()
    use|={'ld_n_'+x for x in re.findall(r'(?:Refuse|Note)\(p, "(\w+)"\)',gm)}|{'ld_tip_%d'%i for i in range(1,9)}|{'ld_bot_%d'%i for i in range(1,8)}|{'ld_s_'+x for x in('damage','armor','speed','haste','rate','range')}|{'ld_seer'}
    use-={'ld_t_life','ld_n_','ld_s_','ld_t_bet_closed','ld_t_bet_gold','ld_bot_'}
    for k in sorted(set(k for k in keys if k.startswith('ld_'))-use): bad.append(f'{f}: строка не используется {k}')
    events={'ld_game','ld_players','ld_choice','ld_pool','ld_damage','ld_heroes','ld_choose','ld_reroll','ld_discard','ld_ready','ld_bet','ld_ban','ld_swap','ld_look','ld_toast','ld_note'}
    for k in sorted(use-set(keys)-events): bad.append(f'{f}: нет строки {k}')
css=open('content/panorama/styles/custom_game/hud.css',encoding='utf-8').read(); xml=open('content/panorama/layout/custom_game/hud.xml',encoding='utf-8').read(); ts=open('src/panorama/hud.ts',encoding='utf-8').read()
ids=set(re.findall(r'id="(\w+)"',xml))
for i in set(re.findall(r'\$id(?:<\w+>)?\("(\w+)"|(?:show|setText|click)\("(\w+)"',ts)):
    i=i[0] or i[1]
    if i not in ids: bad.append('в разметке нет #'+i)
for i in ids:
    if '#'+i not in css and i not in('LdTeamL','LdTeamR'): bad.append('нет стиля #'+i)
for c in set(re.findall(r'"(Ld[A-Z]\w+)"',ts))-ids:
    if '.'+c not in css: bad.append('нет стиля .'+c)
for c in glob.glob('content/panorama/styles/custom_game/*.css'):
    t=open(c,encoding='utf-8').read()
    if t.count('{')!=t.count('}'): bad.append(c+': скобки')
    for f in re.findall(r'file://\{images\}/([\w/.]+)',t):
        if not os.path.exists('content/panorama/images/'+f): bad.append('нет картинки '+f)
    for prop in re.findall(r'[;{]\s*([\w-]+)\s*:',t):
        if prop in('display','position','left','top','right','bottom','flex','grid','justify-content','align-items','gap','cursor','filter'): bad.append(c+': не поддерживается '+prop)
print('\n'.join(bad) or 'чисто'); print('способностей',len(P),'героев',len(set(H)))
