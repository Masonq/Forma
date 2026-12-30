local ____lualib = require("lualib_bundle")
local __TS__ArrayFilter = ____lualib.__TS__ArrayFilter
local __TS__ArrayIncludes = ____lualib.__TS__ArrayIncludes
local __TS__ArrayMap = ____lualib.__TS__ArrayMap
local __TS__ArraySort = ____lualib.__TS__ArraySort
local __TS__ArraySplice = ____lualib.__TS__ArraySplice
local __TS__SourceMapTraceBack = ____lualib.__TS__SourceMapTraceBack
__TS__SourceMapTraceBack(debug.getinfo(1).short_src, {["10"] = 1,["11"] = 1,["12"] = 1,["14"] = 4,["15"] = 5,["16"] = 5,["18"] = 6,["19"] = 6,["20"] = 6,["21"] = 6,["22"] = 4,["24"] = 10,["25"] = 11,["26"] = 11,["28"] = 12,["29"] = 10,["30"] = 15,["31"] = 16,["32"] = 16,["33"] = 16,["34"] = 16,["35"] = 15,["37"] = 20,["38"] = 21,["39"] = 20,["41"] = 25,["42"] = 26,["43"] = 25,["45"] = 30,["46"] = 31,["47"] = 30,["49"] = 43,["51"] = 46,["52"] = 47,["53"] = 46,["55"] = 51,["56"] = 51,["57"] = 51,["59"] = 52,["60"] = 53,["61"] = 54,["62"] = 55,["63"] = 56,["64"] = 56,["65"] = 56,["66"] = 56,["67"] = 57,["68"] = 57,["69"] = 57,["70"] = 57,["71"] = 57,["72"] = 57,["73"] = 57,["74"] = 58,["75"] = 60,["76"] = 60,["77"] = 60,["78"] = 60,["79"] = 60,["80"] = 60,["81"] = 60,["82"] = 60,["83"] = 60,["84"] = 60,["85"] = 60,["87"] = 61,["88"] = 61,["89"] = 61,["90"] = 61,["91"] = 61,["92"] = 61,["93"] = 61,["94"] = 61,["95"] = 61,["96"] = 61,["97"] = 61,["98"] = 61,["99"] = 61,["100"] = 51,["102"] = 65,["103"] = 66,["104"] = 66,["105"] = 66,["106"] = 66,["107"] = 66,["108"] = 66,["109"] = 66,["110"] = 65,["112"] = 76,["113"] = 77,["114"] = 76,["116"] = 81,["117"] = 82,["118"] = 83,["119"] = 84,["120"] = 85,["121"] = 85,["123"] = 86,["126"] = 88,["127"] = 89,["129"] = 90,["130"] = 90,["132"] = 91,["133"] = 91,["134"] = 91,["135"] = 91,["136"] = 91,["137"] = 91,["138"] = 91,["139"] = 92,["140"] = 92,["141"] = 92,["142"] = 92,["143"] = 92,["147"] = 94,["148"] = 81,["150"] = 98,["151"] = 99,["152"] = 100,["153"] = 98,["155"] = 104,["156"] = 105,["157"] = 106,["158"] = 106,["160"] = 107,["161"] = 107,["163"] = 108,["164"] = 108,["166"] = 109,["167"] = 109,["169"] = 110,["170"] = 110,["172"] = 111,["173"] = 104,["175"] = 115,["176"] = 116,["177"] = 116,["179"] = 117,["180"] = 117,["181"] = 117,["182"] = 117,["183"] = 117,["184"] = 117,["185"] = 117,["186"] = 118,["187"] = 118,["188"] = 118,["189"] = 118,["190"] = 119,["191"] = 115,["193"] = 123,["194"] = 124,["195"] = 124,["196"] = 124,["197"] = 124,["198"] = 125,["199"] = 126,["200"] = 127,["201"] = 127,["202"] = 127,["203"] = 127,["204"] = 128,["205"] = 129,["207"] = 131,["208"] = 123});
local ____exports = {}
local ____config = require("logic.config")
local ABILITY_PICK_ROUNDS = ____config.ABILITY_PICK_ROUNDS
local Config = ____config.Config
--- Следующий раунд с Рошаном: первый строго на 40-м, потом случайный в каждой следующей десятке.
function ____exports.nextBossRound(self, previous, roll)
    if previous < Config.firstBossRound then
        return Config.firstBossRound
    end
    return (math.floor(previous / 10) + 1) * 10 + math.min(
        9,
        math.floor(roll(nil) * 10)
    )
end
--- Дуэль каждый раунд, начиная со второго. Последние двое дерутся раз в три раунда, иначе крипы им не достанутся и партия не кончится.
function ____exports.isDuelRound(self, round, alive, boss)
    if alive < 2 or round < Config.firstDuelRound then
        return false
    end
    return alive > 2 or round % 3 == 0 and not boss
end
function ____exports.picksUnlocked(self, round)
    return #__TS__ArrayFilter(
        ABILITY_PICK_ROUNDS,
        function(____, r) return r <= round end
    )
end
--- Перерыв перед раундом: дольше, если в нём выбирают способность.
function ____exports.prepTime(self, round)
    return __TS__ArrayIncludes(ABILITY_PICK_ROUNDS, round) and Config.pickPrepTime or Config.prepTime
end
--- Золото за зачистку: зависит от того, каким по счёту закончил (первый — 0).
function ____exports.clearGold(self, round, order)
    return math.floor(Config.clearGoldBase * Config.clearGoldGrowth ^ (round - 1) * (1 - math.min(7, order) / 8) + 0.5)
end
--- Бесплатная ставка дуэлянта на самого себя.
function ____exports.duelistStake(self, round)
    return 30 + 120 * (round - 1)
end
--- Больше движок не хранит: здоровье станет отрицательным.
local MAX_HEALTH = 2000000000
--- Какую долю здоровья в секунду сжигает затянувшийся бой.
function ____exports.burnShare(self, elapsed)
    return elapsed <= Config.burnAfter and 0 or Config.burnShare + Config.burnGrow * (elapsed - Config.burnAfter)
end
--- crowd — во сколько раз волна многочисленнее: общая сила от этого не меняется.
function ____exports.creepStats(self, round, boss, crowd)
    if crowd == nil then
        crowd = 1
    end
    local late = math.max(0, round - 25)
    local health = (120 + round * 45 + round * round * 7) * 1.09 ^ late
    local damage = (9 + round * 3.2 + round * round * 0.16) * 1.045 ^ late
    local armor = round * 0.45
    local base = math.min(
        16,
        6 + math.floor(round / 4)
    )
    local count = boss and 1 or math.max(
        3,
        math.min(
            20,
            math.floor(base * crowd + 0.5)
        )
    )
    local k = base / count
    if boss then
        return {
            count = count,
            health = math.min(
                MAX_HEALTH,
                math.floor(health * 28)
            ),
            damage = math.floor(damage * 7),
            armor = armor + 5,
            bounty = 250 + round * 45
        }
    end
    return {
        count = count,
        health = math.min(
            MAX_HEALTH,
            math.floor(health * k)
        ),
        damage = math.floor(damage * k),
        armor = armor,
        bounty = math.max(
            1,
            math.floor((14 + round * 2.2) * k)
        )
    }
end
--- Ставить можно не больше половины золота на руках.
function ____exports.clampBet(self, gold, amount)
    return math.max(
        0,
        math.min(
            math.floor(gold * Config.maxBetShare),
            math.floor(amount)
        )
    )
end
--- Сколько игра готова доплатить сверху, если соперники поставили мало. Без потолка ставки на всё золото разгоняют экономику до миллионов.
function ____exports.houseLimit(self, round)
    return 600 + round * 200
end
--- Возврат ставки плюс прибыль: доля от денег проигравших, но не меньше самой ставки в пределах houseLimit.
function ____exports.settleBets(self, bets, winner, round)
    local lost = 0
    local won = 0
    for ____, b in ipairs(bets) do
        if b.target == winner then
            won = won + b.amount
        else
            lost = lost + b.amount
        end
    end
    local out = {}
    for ____, b in ipairs(bets) do
        do
            if b.target ~= winner or b.amount <= 0 then
                goto __continue21
            end
            local profit = math.max(
                lost * b.amount / won,
                math.min(
                    b.amount,
                    ____exports.houseLimit(nil, round)
                )
            )
            out[#out + 1] = {
                player = b.player,
                target = winner,
                amount = math.floor(b.amount + profit)
            }
        end
        ::__continue21::
    end
    return out
end
--- Награда за дуэль. Надбавка за богатого соперника и за ставки ограничена, иначе она раскручивает сама себя.
function ____exports.duelGold(self, round, winnerWorth, loserWorth, pool)
    local extra = math.max(0, loserWorth - winnerWorth) * 0.12 + pool * Config.duelPoolShare
    return math.floor(800 + round * 110 + math.min(extra, 1000 + round * 250))
end
--- Помощь отстающим каждые Config.tomesEvery раундов. rank: 1 — лидер, alive — последний.
function ____exports.catchUpTomes(self, rank, alive)
    local fromBottom = alive - rank
    if alive < 2 then
        return {random = 0, chosen = 0}
    end
    if fromBottom == 0 then
        return {random = 2, chosen = 1}
    end
    if fromBottom <= 2 and rank > 4 then
        return {random = 1, chosen = 1}
    end
    if rank == 5 then
        return {random = 0, chosen = 1}
    end
    if rank == 3 or rank == 4 then
        return {random = 1, chosen = 0}
    end
    return {random = 0, chosen = 0}
end
--- Пара дуэлянтов: кто реже всех дрался, при равенстве решает случай.
function ____exports.pickDuelists(self, players, roll)
    if #players < 2 then
        return nil
    end
    local order = __TS__ArrayMap(
        players,
        function(____, p) return {
            id = p.id,
            key = p.duels + roll(nil) * 0.99
        } end
    )
    __TS__ArraySort(
        order,
        function(____, a, b) return a.key - b.key end
    )
    return {order[1].id, order[2].id}
end
--- count разных вариантов из пула, без уже занятых.
function ____exports.sample(self, pool, exclude, count, roll)
    local free = __TS__ArrayFilter(
        pool,
        function(____, x) return not __TS__ArrayIncludes(exclude, x) end
    )
    local out = {}
    while #out < count and #free > 0 do
        local i = math.min(
            #free - 1,
            math.floor(roll(nil) * #free)
        )
        out[#out + 1] = free[i + 1]
        __TS__ArraySplice(free, i, 1)
    end
    return out
end
return ____exports
