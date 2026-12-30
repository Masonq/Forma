local ____lualib = require("lualib_bundle")
local __TS__ArrayFilter = ____lualib.__TS__ArrayFilter
local __TS__ArrayIncludes = ____lualib.__TS__ArrayIncludes
local __TS__ArrayMap = ____lualib.__TS__ArrayMap
local __TS__ArraySort = ____lualib.__TS__ArraySort
local __TS__ArraySplice = ____lualib.__TS__ArraySplice
local __TS__SourceMapTraceBack = ____lualib.__TS__SourceMapTraceBack
__TS__SourceMapTraceBack(debug.getinfo(1).short_src, {["10"] = 1,["11"] = 1,["12"] = 1,["14"] = 4,["15"] = 5,["16"] = 5,["18"] = 6,["19"] = 6,["20"] = 6,["21"] = 6,["22"] = 4,["24"] = 10,["25"] = 11,["26"] = 11,["28"] = 12,["29"] = 10,["30"] = 15,["31"] = 16,["32"] = 16,["33"] = 16,["34"] = 16,["35"] = 15,["37"] = 20,["38"] = 21,["39"] = 20,["41"] = 25,["42"] = 26,["43"] = 25,["45"] = 30,["46"] = 31,["47"] = 30,["49"] = 43,["51"] = 46,["52"] = 47,["53"] = 46,["55"] = 51,["56"] = 51,["57"] = 51,["59"] = 52,["60"] = 53,["61"] = 54,["62"] = 55,["63"] = 56,["64"] = 56,["65"] = 56,["66"] = 56,["67"] = 57,["68"] = 58,["69"] = 60,["70"] = 60,["71"] = 60,["72"] = 60,["73"] = 60,["74"] = 60,["75"] = 60,["76"] = 60,["77"] = 60,["78"] = 60,["79"] = 60,["81"] = 61,["82"] = 61,["83"] = 61,["84"] = 61,["85"] = 61,["86"] = 61,["87"] = 61,["88"] = 61,["89"] = 61,["90"] = 61,["91"] = 61,["92"] = 61,["93"] = 61,["94"] = 51,["96"] = 65,["97"] = 66,["98"] = 66,["99"] = 66,["100"] = 66,["101"] = 66,["102"] = 66,["103"] = 66,["104"] = 65,["106"] = 76,["107"] = 77,["108"] = 76,["110"] = 81,["111"] = 82,["112"] = 83,["113"] = 84,["114"] = 85,["115"] = 85,["117"] = 86,["120"] = 88,["121"] = 89,["123"] = 90,["124"] = 90,["126"] = 91,["127"] = 91,["128"] = 91,["129"] = 91,["130"] = 91,["131"] = 91,["132"] = 91,["133"] = 92,["134"] = 92,["135"] = 92,["136"] = 92,["137"] = 92,["141"] = 94,["142"] = 81,["144"] = 98,["145"] = 99,["146"] = 100,["147"] = 98,["149"] = 104,["150"] = 105,["151"] = 106,["152"] = 106,["154"] = 107,["155"] = 107,["157"] = 108,["158"] = 108,["160"] = 109,["161"] = 109,["163"] = 110,["164"] = 110,["166"] = 111,["167"] = 104,["169"] = 115,["170"] = 116,["171"] = 116,["173"] = 117,["174"] = 117,["175"] = 117,["176"] = 117,["177"] = 117,["178"] = 117,["179"] = 117,["180"] = 118,["181"] = 118,["182"] = 118,["183"] = 118,["184"] = 119,["185"] = 115,["187"] = 123,["188"] = 124,["189"] = 124,["190"] = 124,["191"] = 124,["192"] = 125,["193"] = 126,["194"] = 127,["195"] = 127,["196"] = 127,["197"] = 127,["198"] = 128,["199"] = 129,["201"] = 131,["202"] = 123});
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
--- size — сколько крипов в волне. Общая сила растёт с раундом и делится на них: меньше крипов, крепче каждый.
function ____exports.creepStats(self, round, boss, size)
    if size == nil then
        size = 7
    end
    local late = math.max(0, round - 25)
    local health = (120 + round * 45 + round * round * 7) * 1.09 ^ late
    local damage = (9 + round * 3.2 + round * round * 0.16) * 1.045 ^ late
    local armor = round * 0.45
    local base = math.min(
        16,
        6 + math.floor(round / 4)
    )
    local count = boss and 1 or size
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
