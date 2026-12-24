import json
C=[]
def c(id,name,type,rar,tags,cost,atk=0,hp=0,kw=(),play=(),death=(),turns=0,art=()):
    d=dict(id=id,name=name,type=type,rar=rar,tags=tags.split(),cost=cost)
    if type=='unit': d.update(atk=atk,hp=hp)
    if kw: d['kw']=list(kw)
    if play: d['play']=[list(x) for x in play]
    if death: d['death']=[list(x) for x in death]
    if type=='artifact': d['turns']=turns; d['art']=[list(x) for x in art]
    if any(x[0]=='dmgTarget' for x in play): d['target']=True
    C.append(d)
U,S,A='unit','spell','artifact'
c('gloom_stalker','Gloom Stalker',U,'common','shadow',3,3,4)
c('night_reaver','Night Reaver',U,'common','shadow blade',4,3,3,kw=['charge'])
c('umbral_hound','Umbral Hound',U,'common','shadow',4,4,4,death=[('dmgHero',2)])
c('whisper_assassin','Whisper Assassin',U,'rare','shadow blade',5,5,3,kw=['charge'])
c('veilborn_witch','Veilborn Witch',U,'rare','shadow',5,4,5,play=[('dmgLane',3)])
c('shadow_colossus','Shadow Colossus',U,'epic','shadow',7,7,9)
c('dark_bargain','Dark Bargain',S,'common','shadow',3,play=[('draw',3),('selfDmg',1)])
c('crown_of_night','Crown of Night',A,'rare','shadow',5,turns=4,art=[('atkAll',1)])
c('rift_crawler','Rift Crawler',U,'common','void',3,3,4,death=[('mana',2)])
c('hollow_monk','Hollow Monk',U,'common','void',4,4,5)
c('abyss_leech','Abyss Leech',U,'common','void',4,3,6,kw=['lifesteal'])
c('null_weaver','Null Weaver',U,'rare','void',5,4,6,play=[('freezeLane',1)])
c('devourer','Devourer',U,'epic','void',7,6,6,play=[('dmgLane',4)])
c('void_lance','Void Lance',S,'common','void',4,play=[('dmgTarget',6)])
c('singularity','Singularity',S,'epic','void',8,play=[('dmgAll',5)])
c('heart_of_the_abyss','Heart of the Abyss',A,'rare','void',5,turns=3,art=[('dmgHero',3)])
c('oath_squire','Oath Squire',U,'common','oath',3,2,5)
c('dawn_sentinel','Dawn Sentinel',U,'common','oath',4,3,3,kw=['shield'])
c('gilded_templar','Gilded Templar',U,'common','oath',5,4,6)
c('sunblade_paladin','Sunblade Paladin',U,'rare','oath blade',6,5,4,kw=['shield'])
c('choir_matron','Choir Matron',U,'rare','oath',5,3,5,play=[('heal',4)])
c('golden_warden','Golden Warden',U,'epic','oath',7,5,7,kw=['shield'])
c('vow_of_light','Vow of Light',S,'common','oath',4,play=[('shieldAll',1),('heal',5)])
c('reliquary','Reliquary of Dawn',A,'rare','oath',5,turns=3,art=[('heal',3)])
c('moon_acolyte','Moon Acolyte',U,'common','eclipse',4,2,3,play=[('draw',1)])
c('corona_drake','Corona Drake',U,'rare','eclipse',6,5,4,kw=['charge'])
c('duskwing','Duskwing',U,'common','eclipse',4,4,4)
c('penumbra_oracle','Penumbra Oracle',U,'rare','eclipse',5,4,4,play=[('dmgHero',2),('heal',2)])
c('moonfall','Moonfall',S,'common','eclipse',5,play=[('dmgTarget',5),('dmgHero',2)])
c('black_sun','Black Sun',S,'epic','eclipse',7,play=[('dmgHero',5)])
c('eclipse_tide','Eclipse Tide',S,'rare','eclipse',6,play=[('buffAll',1)])
c('veil_of_eclipse','Veil of Eclipse',S,'legendary','eclipse shadow',9,play=[('dmgAll',6),('freezeAll',1)])
c('blade_novice','Blade Novice',U,'common','blade',3,4,2)
c('duelist','Duelist',U,'common','blade',4,4,4)
c('iron_dancer','Iron Dancer',U,'rare','blade',5,4,5,kw=['pierce'])
c('thousand_cuts','Thousand Cuts',S,'epic','blade',6,play=[('dmgAll',3),('dmgHero',2)])
c('whetstone_idol','Whetstone Idol',A,'common','blade',4,turns=3,art=[('atkAll',1)])
c('aurelian','Aurelian, Blade of Oaths',U,'legendary','oath blade',9,7,8,kw=['shield','pierce'])
c('nyx','Nyx, Mother of Shadows',U,'legendary','shadow',8,6,7,kw=['lifesteal'],death=[('draw',2)])
c('moon_eater','Moon Eater',U,'legendary','void eclipse',10,8,8,play=[('dmgAll',2)])
assert len(C)==40
D={
 'night':dict(name='Night Court',tags=['shadow','void'],cards='gloom_stalker night_reaver umbral_hound whisper_assassin veilborn_witch shadow_colossus dark_bargain crown_of_night rift_crawler hollow_monk abyss_leech null_weaver devourer void_lance singularity heart_of_the_abyss penumbra_oracle moonfall duskwing'.split(),leg=['nyx','moon_eater']),
 'dawn':dict(name='Golden Oath',tags=['oath','blade'],cards='oath_squire dawn_sentinel gilded_templar sunblade_paladin choir_matron golden_warden vow_of_light reliquary blade_novice duelist iron_dancer thousand_cuts whetstone_idol night_reaver whisper_assassin void_lance hollow_monk moonfall corona_drake'.split(),leg=['aurelian','nyx']),
 'eclipse':dict(name='Eclipse Blades',tags=['eclipse','blade'],cards='moon_acolyte corona_drake duskwing penumbra_oracle moonfall black_sun eclipse_tide blade_novice duelist iron_dancer thousand_cuts whetstone_idol night_reaver whisper_assassin sunblade_paladin null_weaver devourer void_lance hollow_monk'.split(),leg=['veil_of_eclipse','moon_eater']),
}
for k,d in D.items():
    l=[x for x in d.pop('cards') for _ in (0,1)]+d.pop('leg'); assert len(l)==40,(k,len(l)); d['list']=l
json.dump(dict(cards=C,decks=D),open('src/cards.json','w'),indent=0,ensure_ascii=False)
