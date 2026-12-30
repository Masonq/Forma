"""Делает наших крипов из нейтралов Доты: внешность и атака те же, но без возвращения в лагерь.
Запуск: python3 tools/gen_units.py путь/к/npc_units.txt"""
import re, sys
W = [("kobold","Kobold","Кобольд"),("gnoll_assassin","Gnoll","Гнолл"),("forest_troll_berserker","Forest Troll","Лесной тролль"),("satyr_soulstealer","Satyr","Сатир"),("giant_wolf","Wolf","Волк"),("ogre_mauler","Ogre","Огр"),("harpy_scout","Harpy","Гарпия"),("centaur_outrunner","Centaur","Кентавр"),("wildkin","Wildwing","Дикокрыл"),("dark_troll","Dark Troll","Тёмный тролль"),("polar_furbolg_champion","Hellbear","Адский медведь"),("satyr_hellcaller","Satyr Tormenter","Сатир-мучитель"),("black_dragon","Black Dragon","Чёрный дракон"),("granite_golem","Granite Golem","Гранитный голем"),("elder_jungle_stalker","Jungle Stalker","Древний охотник")]
t = re.sub(r'//[^\n]*', '', open(sys.argv[1]).read())
tok = re.findall(r'"((?:[^"\\]|\\.)*)"|([{}])', t)
def parse(i):
    d = {}
    while i < len(tok):
        s, b = tok[i]
        if b == '}': return d, i + 1
        if tok[i+1][1] == '{': v, i = parse(i + 2)
        else: v = tok[i+1][0]; i += 2
        d[s] = v
    return d, i
U = parse(0)[0]['DOTAUnits']
KEEP = ["Model","ModelScale","SoundSet","GameSoundsFile","Level","AttackCapabilities","AttackDamageMin","AttackDamageMax","AttackRate","AttackAnimationPoint","AttackRange","ProjectileModel","ProjectileSpeed","HealthBarOffset","BoundsHullName","RingRadius"]
out = ""
for n, _, _ in W:
    u = U["npc_dota_neutral_" + n]
    kv = {"BaseClass": "npc_dota_creature"}
    kv.update({k: u[k] for k in KEEP if u.get(k)})
    kv.setdefault("BoundsHullName", "DOTA_HULL_SIZE_REGULAR")
    kv.update({"AttackAcquisitionRange": "3000", "MovementCapabilities": "DOTA_UNIT_CAP_MOVE_GROUND", "MovementSpeed": str(max(310, int(u["MovementSpeed"]))), "MovementTurnRate": "0.8", "StatusHealth": "300", "StatusHealthRegen": "0", "StatusMana": "1000", "StatusManaRegen": "25", "ArmorPhysical": "0", "MagicalResistance": "0", "TeamName": "DOTA_TEAM_NEUTRALS", "CombatClassAttack": "DOTA_COMBAT_CLASS_ATTACK_BASIC", "CombatClassDefend": "DOTA_COMBAT_CLASS_DEFEND_BASIC", "VisionDaytimeRange": "3000", "VisionNighttimeRange": "3000", "UseNeutralCreepBehavior": "0"})
    out += '\t"npc_ld_%s"\n\t{\n' % n + "".join('\t\t"%s"\t"%s"\n' % x for x in kv.items()) + "\t}\n"
p = "game/scripts/npc/npc_units_custom.txt"; s = open(p).read()
s = re.sub(r'\t// waves begin.*?// waves end\n', '', s, flags=re.S)
s = s.replace('"DOTAUnits"\n{\n', '"DOTAUnits"\n{\n\t// waves begin\n' + out + '\t// waves end\n', 1); open(p, "w").write(s)
for i, f in enumerate(("english", "russian")):
    p = f"game/resource/addon_{f}.txt"; s = open(p, encoding="utf-8-sig").read()
    s = re.sub(r'\t\t"npc_ld_(?!boss)\w+"\t.*\n', '', s)
    s = s.replace('\t\t"npc_ld_boss"', "".join('\t\t"npc_ld_%s"\t"%s"\n' % (w[0], w[1+i]) for w in W) + '\t\t"npc_ld_boss"', 1)
    open(p, "w", encoding="utf-8-sig").write(s)
