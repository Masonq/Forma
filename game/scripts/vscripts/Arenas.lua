local ____lualib = require("lualib_bundle")
local __TS__SourceMapTraceBack = ____lualib.__TS__SourceMapTraceBack
__TS__SourceMapTraceBack(debug.getinfo(1).short_src, {["7"] = 5,["8"] = 5,["9"] = 5,["10"] = 5,["11"] = 5,["12"] = 5,["13"] = 5,["14"] = 5,["15"] = 5,["16"] = 5,["17"] = 9,["19"] = 12,["20"] = 13,["21"] = 15,["22"] = 16,["23"] = 17,["24"] = 17,["26"] = 18,["27"] = 18,["28"] = 18,["29"] = 18,["30"] = 15,["31"] = 20,["32"] = 21,["33"] = 21,["34"] = 21,["35"] = 21,["36"] = 21,["37"] = 20,["38"] = 23,["39"] = 24,["40"] = 23,["42"] = 27,["43"] = 28,["44"] = 29,["45"] = 29,["46"] = 29,["47"] = 29,["48"] = 29,["49"] = 27,["51"] = 32,["52"] = 33,["53"] = 34,["56"] = 35,["57"] = 36,["58"] = 36,["59"] = 36,["60"] = 36,["61"] = 37,["62"] = 37,["63"] = 37,["64"] = 37,["65"] = 38,["66"] = 38,["67"] = 38,["68"] = 38,["69"] = 38,["70"] = 32,["72"] = 41,["74"] = 42,["75"] = 42,["76"] = 42,["77"] = 42,["78"] = 42,["79"] = 42,["80"] = 42,["83"] = 43,["84"] = 43,["85"] = 43,["86"] = 43,["87"] = 41,["88"] = 45,["90"] = 47,["91"] = 48,["92"] = 48,["93"] = 48,["94"] = 48,["95"] = 48,["96"] = 48,["97"] = 48,["98"] = 48,["99"] = 48,["100"] = 48,["101"] = 48,["102"] = 48,["103"] = 48,["104"] = 48,["105"] = 48,["106"] = 48,["107"] = 49,["108"] = 49,["111"] = 52,["115"] = 53,["116"] = 53,["117"] = 53,["118"] = 53,["119"] = 53,["120"] = 53,["121"] = 53,["122"] = 53,["125"] = 54,["126"] = 54,["127"] = 54,["128"] = 54,["129"] = 54,["130"] = 47});
local ____exports = {}
--- Если на карте расставлены метки ld_arena_1..8 и ld_hub — берём их.
-- На стандартной карте Доты играем в этих точках.
local FALLBACK = {
    {-5200, 4600},
    {-1900, 5200},
    {2300, 5300},
    {5400, 2300},
    {5300, -4300},
    {2200, -5300},
    {-2300, -5200},
    {-5300, -1600}
}
local FALLBACK_HUB = {-300, -100}
--- Полуширина квадратной арены от центра до деревьев.
____exports.ARENA_HALF = 700
____exports.HUB_HALF = 1250
local function point(self, name, xy)
    local e = Entities:FindByName(nil, name)
    if e ~= nil then
        return e:GetAbsOrigin()
    end
    return GetGroundPosition(
        Vector(xy[1], xy[2], 0),
        nil
    )
end
function ____exports.arenaCenter(self, i)
    return point(
        nil,
        "ld_arena_" .. tostring(i + 1),
        FALLBACK[i % #FALLBACK + 1]
    )
end
function ____exports.hubCenter(self)
    return point(nil, "ld_hub", FALLBACK_HUB)
end
--- Место игрока на площади между раундами.
function ____exports.hubSpot(self, i)
    local a = i / 8 * 2 * math.pi
    return ____exports.hubCenter(nil) + Vector(
        math.cos(a) * 420,
        math.sin(a) * 420,
        0
    )
end
--- Не выпускаем за край арены или площади.
function ____exports.leash(self, unit, center, half)
    local d = unit:GetAbsOrigin() - center
    if math.abs(d.x) <= half + 80 and math.abs(d.y) <= half + 80 then
        return
    end
    local lim = half - 60
    local x = math.max(
        -lim,
        math.min(lim, d.x)
    )
    local y = math.max(
        -lim,
        math.min(lim, d.y)
    )
    FindClearSpaceForUnit(
        unit,
        center + Vector(x, y, 0),
        true
    )
end
--- Покупать можно на каждой арене и на площади.
function ____exports.placeShops(self)
    do
        local i = 0
        while i < 8 do
            SpawnDOTAShopTriggerRadiusApproximate(
                ____exports.arenaCenter(nil, i),
                1700
            ):SetShopType(DOTA_SHOP_HOME)
            i = i + 1
        end
    end
    SpawnDOTAShopTriggerRadiusApproximate(
        ____exports.hubCenter(nil),
        1700
    ):SetShopType(DOTA_SHOP_HOME)
end
____exports.ownMap = function() return Entities:FindByName(nil, "ld_hub") ~= nil end
--- На стандартной карте убираем всё лишнее: башни, крипов, деревья на аренах.
function ____exports.clearMap(self)
    for ____, cls in ipairs({
        "npc_dota_tower",
        "npc_dota_barracks",
        "npc_dota_fort",
        "npc_dota_building",
        "npc_dota_watch_tower",
        "npc_dota_roshan_spawner",
        "npc_dota_neutral_spawner",
        "npc_dota_filler",
        "npc_dota_spawner_good_top",
        "npc_dota_spawner_good_mid",
        "npc_dota_spawner_good_bot",
        "npc_dota_spawner_bad_top",
        "npc_dota_spawner_bad_mid",
        "npc_dota_spawner_bad_bot"
    }) do
        for ____, e in ipairs(Entities:FindAllByClassname(cls)) do
            UTIL_Remove(e)
        end
    end
    if ____exports.ownMap(nil) then
        return
    end
    do
        local i = 0
        while i < 8 do
            GridNav:DestroyTreesAroundPoint(
                ____exports.arenaCenter(nil, i),
                ____exports.ARENA_HALF + 300,
                true
            )
            i = i + 1
        end
    end
    GridNav:DestroyTreesAroundPoint(
        ____exports.hubCenter(nil),
        ____exports.ARENA_HALF + 300,
        true
    )
end
return ____exports
