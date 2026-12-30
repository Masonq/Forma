local ____lualib = require("lualib_bundle")
local __TS__ArrayMap = ____lualib.__TS__ArrayMap
local __TS__SparseArrayNew = ____lualib.__TS__SparseArrayNew
local __TS__SparseArrayPush = ____lualib.__TS__SparseArrayPush
local __TS__SparseArraySpread = ____lualib.__TS__SparseArraySpread
local __TS__SourceMapTraceBack = ____lualib.__TS__SourceMapTraceBack
__TS__SourceMapTraceBack(debug.getinfo(1).short_src, {["9"] = 1,["10"] = 1,["12"] = 12,["13"] = 13,["14"] = 14,["15"] = 15,["16"] = 15,["19"] = 16,["20"] = 16,["21"] = 17,["22"] = 17,["23"] = 17,["25"] = 17,["26"] = 18,["29"] = 19,["30"] = 20,["31"] = 20,["32"] = 20,["33"] = 20,["35"] = 20,["36"] = 21,["37"] = 22,["38"] = 22,["39"] = 22,["40"] = 22,["42"] = 22,["43"] = 22,["45"] = 23,["46"] = 23,["47"] = 23,["50"] = 25,["51"] = 25,["52"] = 25,["53"] = 25,["55"] = 25,["56"] = 26,["57"] = 27,["58"] = 27,["59"] = 27,["60"] = 27,["61"] = 27,["63"] = 28,["65"] = 30,["68"] = 31,["69"] = 16,["72"] = 33,["73"] = 12,["74"] = 36,["75"] = 37,["76"] = 37,["77"] = 37,["78"] = 37,["79"] = 37,["80"] = 37,["81"] = 37,["82"] = 37,["83"] = 37,["84"] = 37,["85"] = 36,["87"] = 41,["88"] = 42,["91"] = 42,["93"] = 42,["94"] = 43,["95"] = 43,["96"] = 43,["97"] = 43,["98"] = 43,["99"] = 43,["100"] = 43,["101"] = 43,["102"] = 43,["103"] = 43,["104"] = 41,["105"] = 46,["106"] = 47,["107"] = 47,["108"] = 47,["109"] = 47,["113"] = 48,["114"] = 46});
local ____exports = {}
local ____rules = require("logic.rules")
local sample = ____rules.sample
--- Разбирает neutral_items.txt самой Доты: состав разрядов меняется с патчами, зашивать его нельзя.
function ____exports.readTiers(self, kv)
    local out = {}
    local tiers = kv and kv.neutral_tiers
    if tiers == nil then
        return out
    end
    do
        local i = 1
        while i <= 5 do
            local ____tiers_tostring_result_2 = tiers[tostring(i)]
            if ____tiers_tostring_result_2 == nil then
                ____tiers_tostring_result_2 = tiers[i]
            end
            local t = ____tiers_tostring_result_2
            if t == nil then
                break
            end
            local tier = {pools = {}, charms = {}}
            local ____pairs_7 = pairs
            local ____t_item_pools_6 = t.item_pools
            if ____t_item_pools_6 == nil then
                ____t_item_pools_6 = {}
            end
            for ____, pool in ____pairs_7(____t_item_pools_6) do
                local names = {}
                local ____pairs_4 = pairs
                local ____pool_items_3 = pool.items
                if ____pool_items_3 == nil then
                    ____pool_items_3 = {}
                end
                for name in ____pairs_4(____pool_items_3) do
                    names[#names + 1] = name
                end
                if #names > 0 then
                    local ____tier_pools_5 = tier.pools
                    ____tier_pools_5[#____tier_pools_5 + 1] = names
                end
            end
            local ____pairs_9 = pairs
            local ____t_enhancements_8 = t.enhancements
            if ____t_enhancements_8 == nil then
                ____t_enhancements_8 = {}
            end
            for attr, set in ____pairs_9(____t_enhancements_8) do
                local list = {}
                for name, level in pairs(set) do
                    list[#list + 1] = {
                        name,
                        tonumber(level) or 1
                    }
                end
                tier.charms[attr] = list
            end
            if #tier.pools == 0 then
                break
            end
            out[#out + 1] = tier
            i = i + 1
        end
    end
    return out
end
function ____exports.rollArtifacts(self, tier, roll)
    return __TS__ArrayMap(
        tier.pools,
        function(____, p) return sample(
            nil,
            p,
            {},
            1,
            roll
        )[1] end
    )
end
--- Чары своего атрибута и общие, без повторов, не больше четырёх.
function ____exports.rollCharms(self, tier, attr, roll)
    local ____array_10 = __TS__SparseArrayNew(unpack(tier.charms[attr == "all" and "universal" or attr] or ({})))
    __TS__SparseArrayPush(
        ____array_10,
        unpack(tier.charms.global or ({}))
    )
    local all = {__TS__SparseArraySpread(____array_10)}
    return sample(
        nil,
        __TS__ArrayMap(
            all,
            function(____, c) return c[1] end
        ),
        {},
        4,
        roll
    )
end
function ____exports.charmLevel(self, tier, name)
    for ____, set in pairs(tier.charms) do
        for ____, c in ipairs(set) do
            if c[1] == name then
                return c[2]
            end
        end
    end
    return 1
end
return ____exports
