"""Static game content for Кости Судьбы: cards, enemies, packs, pass, ranks, shop."""
SUITS = {'k': 'bones', 'b': 'blood', 'r': 'runes', 's': 'shadows'}
RAR = {'C': 'common', 'R': 'rare', 'E': 'epic', 'L': 'legendary'}

# id: (ru, en, rarity, cost, effects)   effects: [op, value]
# ops: dmg, pierce, aoe, arm, heal, mana, draw, poison, poisonall, weak, boost, atkplus, dice, reroll, self, life, teamarm, fate, exec, cleanse
CARDS = {
 'k1': ('Искра', 'Spark', 'C', 1, [['dmg', 4]]),
 'k2': ('Щит', 'Shield', 'C', 1, [['arm', 5]]),
 'k3': ('Монеты', 'Coins', 'C', 0, [['mana', 1], ['draw', 1]]),
 'k4': ('Удар', 'Strike', 'C', 2, [['dmg', 7]]),
 'k5': ('Зелье', 'Potion', 'C', 2, [['heal', 7]]),
 'k6': ('Метеор', 'Meteor', 'R', 4, [['aoe', 8]]),
 'k7': ('Счастливая кость', 'Lucky Bone', 'R', 1, [['dice', 1], ['reroll', 1]]),
 'k8': ('Костяная стена', 'Bone Wall', 'R', 3, [['arm', 12]]),
 'k9': ('Скелет-разведчик', 'Skeleton Scout', 'C', 2, [['dmg', 4], ['draw', 1]]),
 'k10': ('Культист кости', 'Bone Cultist', 'C', 2, [['poison', 4]]),
 'k11': ('Барон костей', 'Bone Baron', 'L', 5, [['dmg', 12], ['arm', 12]]),
 'k12': ('Судья судьбы', 'Judge of Fate', 'L', 6, [['fate', 2]]),
 'b1': ('Кровавый клинок', 'Blood Blade', 'C', 2, [['dmg', 5], ['poison', 2]]),
 'b2': ('Кровопускание', 'Bloodletting', 'C', 1, [['self', 3], ['mana', 3]]),
 'b3': ('Кровавая валькирия', 'Blood Valkyrie', 'E', 4, [['dmg', 10], ['life', 1]]),
 'b4': ('Рык зверя', 'Beast Roar', 'C', 1, [['weak', 2]]),
 'b5': ('Вампиризм', 'Vampirism', 'R', 3, [['dmg', 6], ['life', 1]]),
 'b6': ('Ярость', 'Fury', 'R', 2, [['boost', 2]]),
 'b7': ('Кровавая луна', 'Blood Moon', 'E', 5, [['aoe', 7], ['poisonall', 3]]),
 'b8': ('Мясник', 'Butcher', 'R', 3, [['dmg', 9]]),
 'b9': ('Жертва', 'Sacrifice', 'R', 0, [['self', 6], ['mana', 4], ['draw', 1]]),
 'b10': ('Алый жнец', 'Scarlet Reaper', 'E', 5, [['pierce', 14]]),
 'b11': ('Владыка крови', 'Blood Lord', 'L', 6, [['pierce', 18], ['life', 1]]),
 'r1': ('Рунный камень', 'Runestone', 'C', 1, [['arm', 6]]),
 'r2': ('Древняя руна', 'Ancient Rune', 'C', 2, [['draw', 2]]),
 'r3': ('Жрица пепла', 'Ash Priestess', 'R', 3, [['heal', 10], ['arm', 4]]),
 'r4': ('Хранитель ключей', 'Keeper of Keys', 'R', 1, [['draw', 1], ['arm', 4]]),
 'r5': ('Ледяная руна', 'Frost Rune', 'C', 2, [['dmg', 4], ['weak', 1]]),
 'r6': ('Барьер', 'Barrier', 'R', 3, [['teamarm', 8]]),
 'r7': ('Руна силы', 'Rune of Power', 'R', 2, [['atkplus', 5]]),
 'r8': ('Рунический круг', 'Rune Circle', 'E', 4, [['arm', 10], ['heal', 6], ['cleanse', 1]]),
 'r9': ('Молния рун', 'Rune Lightning', 'C', 3, [['pierce', 7]]),
 'r10': ('Архимаг', 'Archmage', 'E', 5, [['dmg', 8], ['draw', 2], ['mana', 2]]),
 'r11': ('Страж вечности', 'Eternal Warden', 'L', 6, [['teamarm', 20], ['heal', 10]]),
 's1': ('Теневая стрела', 'Shadow Arrow', 'C', 1, [['pierce', 3]]),
 's2': ('Ворон судьбы', 'Raven of Fate', 'E', 3, [['dmg', 5], ['weak', 2], ['draw', 1]]),
 's3': ('Копьё рока', 'Spear of Doom', 'E', 4, [['pierce', 12]]),
 's4': ('Туман', 'Mist', 'C', 2, [['arm', 6], ['weak', 1]]),
 's5': ('Отравленный кинжал', 'Poisoned Dagger', 'C', 2, [['dmg', 3], ['poison', 4]]),
 's6': ('Проклятие', 'Curse', 'R', 2, [['poison', 6]]),
 's7': ('Тень-двойник', 'Shadow Twin', 'R', 3, [['dmg', 4], ['arm', 7]]),
 's8': ('Ночной клинок', 'Night Blade', 'R', 3, [['dmg', 6], ['poison', 3]]),
 's9': ('Шёпот', 'Whisper', 'C', 1, [['draw', 1], ['weak', 1]]),
 's10': ('Хозяйка могил', 'Mistress of Graves', 'L', 6, [['aoe', 10], ['poisonall', 4], ['heal', 6]]),
 's11': ('Костяной Жнец', 'Bone Reaper', 'E', 5, [['exec', 10]]),
}
ORDER = list(CARDS)
STARTER = ['k1', 'k2', 'k3', 'k4', 'k5', 'k9', 'k10', 'b1', 'b2', 'r1', 'r2', 's1']
DECK = 12
HAND = 5
MAXLV = 5
UP_COPIES = [0, 2, 4, 8, 16]          # copies needed to go lv -> lv+1 (index lv)
UP_GOLD = [0, 100, 300, 800, 2000]
SCALE_OPS = {'dmg', 'pierce', 'aoe', 'arm', 'heal', 'poison', 'poisonall', 'teamarm', 'exec', 'atkplus'}


def effects(cid, lv=1):
    out = []
    for op, v in CARDS[cid][4]:
        if op in SCALE_OPS: v = round(v * (1 + 0.12 * (lv - 1)))
        out.append([op, v])
    return out


def card_pub(cid):
    ru, en, r, cost, eff = CARDS[cid]
    return {'id': cid, 'ru': ru, 'en': en, 'r': r, 'suit': cid[0], 'cost': cost, 'eff': eff}


# enemies: id: (ru, en, hp, moves[(op, value, weight)], boss)
ENEMIES = {
 'm1': ('Скелет-воин', 'Skeleton Warrior', 30, [('atk', 6, 5), ('def', 6, 2), ('atk', 9, 2)], 0),
 'm2': ('Гуль', 'Ghoul', 36, [('atk', 5, 4), ('poison', 3, 3), ('heal', 6, 1)], 0),
 'm3': ('Культист теней', 'Shadow Cultist', 28, [('atk', 7, 4), ('weak', 2, 2), ('poison', 2, 1)], 0),
 'm4': ('Кровавый голем', 'Blood Golem', 52, [('atk', 8, 4), ('def', 10, 3), ('heal', 8, 1)], 0),
 'm5': ('Рунный голем', 'Rune Golem', 60, [('def', 12, 3), ('atk', 10, 3), ('buff', 3, 1)], 0),
 'm6': ('Ворон-колдун', 'Raven Sorcerer', 40, [('aoe', 6, 3), ('weak', 2, 2), ('atk', 8, 3)], 0),
 'm7': ('Владыка демонов', 'Demon Lord', 220, [('atk', 12, 4), ('aoe', 9, 2), ('buff', 4, 1), ('def', 15, 1)], 1),
 'm8': ('Лич — повелитель склепа', 'Lich, Crypt Lord', 260, [('atk', 10, 3), ('poison', 5, 2), ('heal', 15, 1), ('weak', 2, 1), ('aoe', 8, 2)], 1),
}
REGULAR = ['m1', 'm2', 'm3', 'm4', 'm5', 'm6']
BOSSES = ['m7', 'm8']

# packs: price in gold or gems, count, guarantee rarity, odds C/R/E/L
PACKS = {
 'small': {'cur': 'gold', 'price': 300, 'n': 3, 'g': None},
 'big': {'cur': 'gems', 'price': 120, 'n': 10, 'g': 'E'},
 'epic': {'cur': 'gems', 'price': 180, 'n': 5, 'g': 'E'},
 'legend': {'cur': 'gems', 'price': 600, 'n': 10, 'g': 'L'},
}
ODDS = {'C': 64.0, 'R': 26.0, 'E': 8.0, 'L': 2.0}

# gems for Telegram Stars
STARS = {
 'g100': {'stars': 50, 'gems': 100},
 'g550': {'stars': 250, 'gems': 550},
 'g1200': {'stars': 500, 'gems': 1200, 'best': 1},
 'g2600': {'stars': 1000, 'gems': 2600},
 'pass': {'stars': 300, 'pass': 1},
}

ENERGY_MAX = 120
ENERGY_SEC = 180          # 1 energy per 3 minutes
MODES = {
 'quick': {'energy': 5}, 'duel': {'energy': 8}, 'team': {'energy': 8}, 'boss': {'energy': 10}, 'maze': {'energy': 15},
}

RANKS = [(0, 'Бронза', 'Bronze'), (1100, 'Серебро', 'Silver'), (1250, 'Золото', 'Gold'), (1450, 'Платина', 'Platinum'),
         (1700, 'Алмаз', 'Diamond'), (2000, 'Легенда', 'Legend')]


def rank(r):
    i = 0
    for k, (lo, _, _) in enumerate(RANKS):
        if r >= lo: i = k
    return i


PASS_LV = 30
PASS_XP = 100


def pass_reward(lv, premium):
    """lv 1..30 -> reward dict"""
    if premium:
        if lv % 10 == 0: return {'pack': 'legend'}
        if lv % 5 == 0: return {'pack': 'epic'}
        if lv % 2 == 0: return {'gems': 30}
        return {'gold': 400}
    if lv % 10 == 0: return {'pack': 'big'}
    if lv % 3 == 0: return {'pack': 'small'}
    if lv % 5 == 0: return {'gems': 20}
    return {'gold': 150}


DAILY = [{'gold': 200}, {'energy': 30}, {'gold': 400}, {'pack': 'small'}, {'gems': 20}, {'gold': 800}, {'pack': 'epic'}]

MAZE_FIGHTS = 6
