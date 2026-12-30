local ____lualib = require("lualib_bundle")
local __TS__Class = ____lualib.__TS__Class
local __TS__ClassExtends = ____lualib.__TS__ClassExtends
local __TS__Decorate = ____lualib.__TS__Decorate
local __TS__SourceMapTraceBack = ____lualib.__TS__SourceMapTraceBack
__TS__SourceMapTraceBack(debug.getinfo(1).short_src, {["8"] = 1,["9"] = 1,["10"] = 1,["12"] = 4,["13"] = 5,["14"] = 6,["17"] = 7,["18"] = 7,["19"] = 7,["20"] = 8,["21"] = 8,["22"] = 8,["23"] = 8,["26"] = 9,["27"] = 7,["28"] = 7,["29"] = 4,["30"] = 13,["31"] = 14,["32"] = 13,["33"] = 14,["34"] = 15,["35"] = 15,["36"] = 15,["37"] = 14,["38"] = 14,["39"] = 14,["40"] = 13,["43"] = 14,["44"] = 17,["45"] = 18,["46"] = 17,["47"] = 18,["48"] = 19,["49"] = 19,["50"] = 19,["51"] = 18,["52"] = 18,["53"] = 18,["54"] = 17,["57"] = 18,["58"] = 21,["59"] = 22,["60"] = 21,["61"] = 22,["62"] = 23,["63"] = 23,["64"] = 23,["65"] = 22,["66"] = 22,["67"] = 22,["68"] = 21,["71"] = 22});
local ____exports = {}
local ____dota_ts_adapter = require("lib.dota_ts_adapter")
local BaseItem = ____dota_ts_adapter.BaseItem
local registerAbility = ____dota_ts_adapter.registerAbility
--- Книги лишь передают действие режиму: вся логика в GameMode.
local function read(self, item, kind)
    local hero = item:GetCaster()
    if not hero:IsRealHero() then
        return
    end
    GameRules.Addon:Later(
        "книга",
        function()
            if item:IsNull() or hero:IsNull() or not GameRules.Addon:UseTome(
                hero:GetPlayerOwnerID(),
                kind
            ) then
                return
            end
            GameRules.Addon:EatTome(hero, item)
        end
    )
end
____exports.item_ld_tome_random = __TS__Class()
local item_ld_tome_random = ____exports.item_ld_tome_random
item_ld_tome_random.name = "item_ld_tome_random"
__TS__ClassExtends(item_ld_tome_random, BaseItem)
function item_ld_tome_random.prototype.OnSpellStart(self)
    read(nil, self, "random")
end
item_ld_tome_random = __TS__Decorate(
    item_ld_tome_random,
    item_ld_tome_random,
    {registerAbility(nil)},
    {kind = "class", name = "item_ld_tome_random"}
)
____exports.item_ld_tome_random = item_ld_tome_random
____exports.item_ld_tome_chosen = __TS__Class()
local item_ld_tome_chosen = ____exports.item_ld_tome_chosen
item_ld_tome_chosen.name = "item_ld_tome_chosen"
__TS__ClassExtends(item_ld_tome_chosen, BaseItem)
function item_ld_tome_chosen.prototype.OnSpellStart(self)
    read(nil, self, "chosen")
end
item_ld_tome_chosen = __TS__Decorate(
    item_ld_tome_chosen,
    item_ld_tome_chosen,
    {registerAbility(nil)},
    {kind = "class", name = "item_ld_tome_chosen"}
)
____exports.item_ld_tome_chosen = item_ld_tome_chosen
____exports.item_ld_tome_slot = __TS__Class()
local item_ld_tome_slot = ____exports.item_ld_tome_slot
item_ld_tome_slot.name = "item_ld_tome_slot"
__TS__ClassExtends(item_ld_tome_slot, BaseItem)
function item_ld_tome_slot.prototype.OnSpellStart(self)
    read(nil, self, "slot")
end
item_ld_tome_slot = __TS__Decorate(
    item_ld_tome_slot,
    item_ld_tome_slot,
    {registerAbility(nil)},
    {kind = "class", name = "item_ld_tome_slot"}
)
____exports.item_ld_tome_slot = item_ld_tome_slot
return ____exports
