local ____lualib = require("lualib_bundle")
local __TS__Class = ____lualib.__TS__Class
local __TS__ClassExtends = ____lualib.__TS__ClassExtends
local __TS__Decorate = ____lualib.__TS__Decorate
local __TS__SourceMapTraceBack = ____lualib.__TS__SourceMapTraceBack
__TS__SourceMapTraceBack(debug.getinfo(1).short_src, {["8"] = 1,["9"] = 1,["10"] = 1,["12"] = 4,["13"] = 5,["14"] = 6,["17"] = 7,["18"] = 7,["19"] = 7,["20"] = 7,["23"] = 8,["24"] = 8,["26"] = 9,["28"] = 4,["29"] = 12,["30"] = 13,["31"] = 12,["32"] = 13,["33"] = 14,["34"] = 14,["35"] = 14,["36"] = 13,["37"] = 13,["38"] = 13,["39"] = 12,["42"] = 13,["43"] = 16,["44"] = 17,["45"] = 16,["46"] = 17,["47"] = 18,["48"] = 18,["49"] = 18,["50"] = 17,["51"] = 17,["52"] = 17,["53"] = 16,["56"] = 17,["57"] = 20,["58"] = 21,["59"] = 20,["60"] = 21,["61"] = 22,["62"] = 22,["63"] = 22,["64"] = 21,["65"] = 21,["66"] = 21,["67"] = 20,["70"] = 21});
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
    if not GameRules.Addon:UseTome(
        hero:GetPlayerOwnerID(),
        kind
    ) then
        return
    end
    if item:GetCurrentCharges() > 1 then
        item:SetCurrentCharges(item:GetCurrentCharges() - 1)
    else
        hero:RemoveItem(item)
    end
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
