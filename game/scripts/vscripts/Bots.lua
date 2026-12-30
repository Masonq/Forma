local ____lualib = require("lualib_bundle")
local __TS__ArrayMap = ____lualib.__TS__ArrayMap
local __TS__ArrayFilter = ____lualib.__TS__ArrayFilter
local __TS__SourceMapTraceBack = ____lualib.__TS__SourceMapTraceBack
__TS__SourceMapTraceBack(debug.getinfo(1).short_src, {["7"] = 1,["8"] = 1,["10"] = 27,["11"] = 28,["12"] = 29,["16"] = 30,["17"] = 30,["18"] = 31,["19"] = 31,["20"] = 31,["21"] = 31,["22"] = 31,["23"] = 31,["24"] = 31,["25"] = 33,["28"] = 34,["29"] = 30,["32"] = 27,["34"] = 5,["35"] = 5,["36"] = 5,["37"] = 5,["38"] = 5,["39"] = 5,["40"] = 5,["41"] = 5,["42"] = 5,["43"] = 5,["44"] = 5,["45"] = 5,["46"] = 5,["47"] = 5,["48"] = 5,["49"] = 5,["50"] = 9,["51"] = 9,["52"] = 9,["54"] = 12,["55"] = 13,["56"] = 14,["59"] = 15,["61"] = 16,["64"] = 17,["65"] = 17,["67"] = 18,["68"] = 19,["71"] = 20,["72"] = 21,["76"] = 23,["77"] = 12,["79"] = 39,["80"] = 40,["81"] = 41,["82"] = 42,["83"] = 42,["84"] = 42,["85"] = 42,["86"] = 39,["88"] = 46,["89"] = 47,["90"] = 48,["93"] = 49,["94"] = 50,["95"] = 51,["96"] = 52,["98"] = 53,["99"] = 53,["101"] = 54,["102"] = 55,["103"] = 56,["104"] = 57,["109"] = 60,["112"] = 61,["113"] = 62,["115"] = 63,["116"] = 64,["117"] = 64,["119"] = 65,["120"] = 66,["121"] = 66,["123"] = 67,["124"] = 68,["125"] = 68,["127"] = 69,["129"] = 71,["130"] = 71,["132"] = 72,["133"] = 72,["134"] = 72,["135"] = 72,["136"] = 72,["137"] = 73,["138"] = 74,["139"] = 75,["140"] = 76,["141"] = 77,["142"] = 78,["143"] = 79,["144"] = 79,["146"] = 80,["152"] = 84,["153"] = 84,["154"] = 84,["155"] = 84,["156"] = 84,["157"] = 84,["159"] = 46,["161"] = 88,["162"] = 88,["163"] = 88,["164"] = 88,["165"] = 88,["166"] = 88,["167"] = 88,["168"] = 88,["169"] = 88,["170"] = 89});
local ____exports = {}
local ____config = require("logic.config")
local Config = ____config.Config
--- Тратит все очки способностей, как только появилось куда.
function ____exports.botLearn(self, p)
    local h = p.unit
    if h == nil then
        return
    end
    do
        local guard = 0
        while guard < 30 and h:GetAbilityPoints() > 0 do
            local open = __TS__ArrayFilter(
                __TS__ArrayMap(
                    p.abilities,
                    function(____, n) return h:FindAbilityByName(n) end
                ),
                function(____, a) return a ~= nil and a:GetLevel() < a:GetMaxLevel() and a:GetHeroLevelRequiredToUpgrade() <= h:GetLevel() end
            )
            if #open == 0 then
                break
            end
            h:UpgradeAbility(open[RandomInt(0, #open - 1) + 1])
            guard = guard + 1
        end
    end
end
--- Что покупают боты: снизу дешёвое, дальше по мере денег.
local LADDER = {
    "item_power_treads",
    "item_vanguard",
    "item_lesser_crit",
    "item_kaya",
    "item_black_king_bar",
    "item_desolator",
    "item_ultimate_scepter",
    "item_monkey_king_bar",
    "item_assault",
    "item_greater_crit",
    "item_heart",
    "item_shivas_guard",
    "item_satanic",
    "item_butterfly"
}
local function has(____, behavior, flag)
    return math.floor(behavior / flag) % 2 == 1
end
--- Покупки и прокачка: раз за раунд, на площади.
function ____exports.botPrepare(self, p)
    local h = p.unit
    if h == nil then
        return
    end
    for ____, item in ipairs(LADDER) do
        do
            if h:GetNumItemsInInventory() >= 6 then
                break
            end
            if h:HasItemInInventory(item) then
                goto __continue5
            end
            local cost = GetItemCost(item)
            if cost <= 0 or not p:spend(cost) then
                break
            end
            p.spent = p.spent + cost
            h:AddItemByName(item)
        end
        ::__continue5::
    end
    ____exports.botLearn(nil, p)
end
--- Ставка: чаще на того, кто богаче.
function ____exports.botBet(self, p, a, b)
    local strong = a:worth() >= b:worth() and a or b
    local weak = strong == a and b or a
    return {
        RandomInt(1, 100) <= 65 and strong or weak,
        math.floor(p:getGold() * RandomInt(10, 50) / 100)
    }
end
--- Один шаг боя: применяем готовую способность или бьём ближайшего.
function ____exports.botFight(self, p, enemies)
    local h = p.unit
    if h == nil or not h:IsAlive() or h:IsChanneling() or h:IsStunned() then
        return
    end
    local from = h:GetAbsOrigin()
    local target
    local near = 99999
    for ____, e in ipairs(enemies) do
        do
            if e:IsNull() or not e:IsAlive() or e:IsInvulnerable() or not h:CanEntityBeSeenByMyTeam(e) then
                goto __continue19
            end
            local d = (e:GetAbsOrigin() - from):Length2D()
            if d < near then
                near = d
                target = e
            end
        end
        ::__continue19::
    end
    if target == nil then
        return
    end
    if near < 900 then
        for ____, name in ipairs(p.abilities) do
            do
                local a = h:FindAbilityByName(name)
                if a == nil or a:GetLevel() < 1 or a:IsInAbilityPhase() then
                    goto __continue25
                end
                local b = a:GetBehaviorInt()
                if has(nil, b, DOTA_ABILITY_BEHAVIOR_PASSIVE) then
                    goto __continue25
                end
                if has(nil, b, DOTA_ABILITY_BEHAVIOR_AUTOCAST) then
                    if not a:GetAutoCastState() then
                        a:ToggleAutoCast()
                    end
                    goto __continue25
                end
                if has(nil, b, DOTA_ABILITY_BEHAVIOR_TOGGLE) or not a:IsFullyCastable() then
                    goto __continue25
                end
                local order = {
                    UnitIndex = h:entindex(),
                    OrderType = DOTA_UNIT_ORDER_CAST_NO_TARGET,
                    AbilityIndex = a:entindex()
                }
                if has(nil, b, DOTA_ABILITY_BEHAVIOR_UNIT_TARGET) then
                    order.OrderType = DOTA_UNIT_ORDER_CAST_TARGET
                    order.TargetIndex = (a:GetAbilityTargetTeam() == DOTA_UNIT_TARGET_TEAM_FRIENDLY and h or target):entindex()
                elseif has(nil, b, DOTA_ABILITY_BEHAVIOR_POINT) then
                    order.OrderType = DOTA_UNIT_ORDER_CAST_POSITION
                    order.Position = target:GetAbsOrigin()
                elseif not has(nil, b, DOTA_ABILITY_BEHAVIOR_NO_TARGET) then
                    goto __continue25
                end
                ExecuteOrderFromTable(order)
                return
            end
            ::__continue25::
        end
    end
    if not h:IsAttacking() then
        ExecuteOrderFromTable({
            UnitIndex = h:entindex(),
            OrderType = DOTA_UNIT_ORDER_ATTACK_TARGET,
            TargetIndex = target:entindex()
        })
    end
end
--- Имена ботов: ключи перевода, у каждого игрока на его языке.
____exports.BOT_NAMES = {
    "ld_bot_1",
    "ld_bot_2",
    "ld_bot_3",
    "ld_bot_4",
    "ld_bot_5",
    "ld_bot_6",
    "ld_bot_7"
}
____exports.botPickDelay = function() return RandomFloat(Config.botPickMin, Config.botPickMax) end
return ____exports
