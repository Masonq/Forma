local ____lualib = require("lualib_bundle")
local __TS__ArrayFilter = ____lualib.__TS__ArrayFilter
local __TS__ArrayIncludes = ____lualib.__TS__ArrayIncludes
local __TS__ArrayMap = ____lualib.__TS__ArrayMap
local __TS__ArraySort = ____lualib.__TS__ArraySort
local __TS__ArraySplice = ____lualib.__TS__ArraySplice
local __TS__SourceMapTraceBack = ____lualib.__TS__SourceMapTraceBack
__TS__SourceMapTraceBack(debug.getinfo(1).short_src, {["10"] = 1,["11"] = 1,["12"] = 1,["14"] = 4,["15"] = 5,["16"] = 5,["18"] = 6,["19"] = 6,["20"] = 6,["21"] = 6,["22"] = 4,["24"] = 10,["25"] = 11,["26"] = 11,["28"] = 12,["29"] = 10,["30"] = 15,["31"] = 16,["32"] = 16,["33"] = 16,["34"] = 16,["35"] = 15,["37"] = 20,["38"] = 21,["39"] = 20,["41"] = 25,["42"] = 26,["43"] = 25,["45"] = 30,["46"] = 31,["47"] = 30,["49"] = 43,["50"] = 43,["51"] = 43,["53"] = 44,["54"] = 45,["55"] = 46,["56"] = 47,["57"] = 48,["58"] = 48,["59"] = 48,["60"] = 48,["61"] = 49,["62"] = 49,["63"] = 49,["64"] = 49,["65"] = 49,["66"] = 49,["67"] = 49,["68"] = 50,["69"] = 51,["70"] = 51,["71"] = 51,["72"] = 51,["73"] = 51,["74"] = 51,["75"] = 51,["76"] = 51,["78"] = 52,["79"] = 52,["80"] = 52,["81"] = 52,["82"] = 52,["83"] = 52,["84"] = 52,["85"] = 52,["86"] = 52,["87"] = 52,["88"] = 43,["90"] = 56,["91"] = 57,["92"] = 57,["93"] = 57,["94"] = 57,["95"] = 57,["96"] = 57,["97"] = 57,["98"] = 56,["100"] = 67,["101"] = 68,["102"] = 67,["104"] = 72,["105"] = 73,["106"] = 74,["107"] = 75,["108"] = 76,["109"] = 76,["111"] = 77,["114"] = 79,["115"] = 80,["117"] = 81,["118"] = 81,["120"] = 82,["121"] = 82,["122"] = 82,["123"] = 82,["124"] = 82,["125"] = 82,["126"] = 82,["127"] = 83,["128"] = 83,["129"] = 83,["130"] = 83,["131"] = 83,["135"] = 85,["136"] = 72,["138"] = 89,["139"] = 90,["140"] = 91,["141"] = 89,["143"] = 95,["144"] = 96,["145"] = 97,["146"] = 97,["148"] = 98,["149"] = 98,["151"] = 99,["152"] = 99,["154"] = 100,["155"] = 100,["157"] = 101,["158"] = 101,["160"] = 102,["161"] = 95,["163"] = 106,["164"] = 107,["165"] = 107,["167"] = 108,["168"] = 108,["169"] = 108,["170"] = 108,["171"] = 108,["172"] = 108,["173"] = 108,["174"] = 109,["175"] = 109,["176"] = 109,["177"] = 109,["178"] = 110,["179"] = 106,["181"] = 114,["182"] = 115,["183"] = 115,["184"] = 115,["185"] = 115,["186"] = 116,["187"] = 117,["188"] = 118,["189"] = 118,["190"] = 118,["191"] = 118,["192"] = 119,["193"] = 120,["195"] = 122,["196"] = 114});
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
            health = math.floor(health * 14),
            damage = math.floor(damage * 3),
            armor = armor + 5,
            bounty = 250 + round * 45
        }
    end
    return {
        count = count,
        health = math.floor(health * k),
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
                goto __continue20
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
        ::__continue20::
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
