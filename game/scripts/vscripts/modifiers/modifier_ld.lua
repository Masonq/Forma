local ____lualib = require("lualib_bundle")
local __TS__Class = ____lualib.__TS__Class
local __TS__ClassExtends = ____lualib.__TS__ClassExtends
local __TS__Decorate = ____lualib.__TS__Decorate
local __TS__SourceMapTraceBack = ____lualib.__TS__SourceMapTraceBack
__TS__SourceMapTraceBack(debug.getinfo(1).short_src, {["8"] = 1,["9"] = 1,["10"] = 1,["12"] = 4,["13"] = 5,["14"] = 4,["15"] = 5,["16"] = 6,["17"] = 6,["18"] = 6,["19"] = 7,["20"] = 7,["21"] = 7,["22"] = 8,["23"] = 8,["24"] = 8,["25"] = 9,["26"] = 10,["27"] = 9,["28"] = 12,["29"] = 13,["30"] = 12,["31"] = 15,["32"] = 15,["33"] = 15,["34"] = 16,["35"] = 16,["36"] = 16,["37"] = 5,["38"] = 5,["39"] = 5,["40"] = 4,["43"] = 5,["45"] = 20,["46"] = 21,["47"] = 20,["48"] = 21,["49"] = 22,["50"] = 22,["51"] = 22,["52"] = 23,["53"] = 24,["54"] = 23,["55"] = 26,["56"] = 26,["57"] = 26,["58"] = 27,["59"] = 27,["60"] = 27,["61"] = 27,["62"] = 27,["63"] = 27,["64"] = 21,["65"] = 21,["66"] = 21,["67"] = 20,["70"] = 21});
local ____exports = {}
local ____dota_ts_adapter = require("lib.dota_ts_adapter")
local BaseModifier = ____dota_ts_adapter.BaseModifier
local registerModifier = ____dota_ts_adapter.registerModifier
--- Отдых между раундами: никто никого не трогает.
____exports.modifier_ld_rest = __TS__Class()
local modifier_ld_rest = ____exports.modifier_ld_rest
modifier_ld_rest.name = "modifier_ld_rest"
__TS__ClassExtends(modifier_ld_rest, BaseModifier)
function modifier_ld_rest.prototype.IsHidden(self)
    return true
end
function modifier_ld_rest.prototype.IsPurgable(self)
    return false
end
function modifier_ld_rest.prototype.RemoveOnDeath(self)
    return false
end
function modifier_ld_rest.prototype.CheckState(self)
    return {[MODIFIER_STATE_INVULNERABLE] = true, [MODIFIER_STATE_DISARMED] = true, [MODIFIER_STATE_SILENCED] = false}
end
function modifier_ld_rest.prototype.DeclareFunctions(self)
    return {MODIFIER_PROPERTY_HEALTH_REGEN_PERCENTAGE, MODIFIER_PROPERTY_MANA_REGEN_TOTAL_PERCENTAGE}
end
function modifier_ld_rest.prototype.GetModifierHealthRegenPercentage(self)
    return 20
end
function modifier_ld_rest.prototype.GetModifierTotalPercentageManaRegen(self)
    return 20
end
modifier_ld_rest = __TS__Decorate(
    modifier_ld_rest,
    modifier_ld_rest,
    {registerModifier(nil)},
    {kind = "class", name = "modifier_ld_rest"}
)
____exports.modifier_ld_rest = modifier_ld_rest
--- Ярость: раунд затянулся, крипы бьют всё больнее.
____exports.modifier_ld_enrage = __TS__Class()
local modifier_ld_enrage = ____exports.modifier_ld_enrage
modifier_ld_enrage.name = "modifier_ld_enrage"
__TS__ClassExtends(modifier_ld_enrage, BaseModifier)
function modifier_ld_enrage.prototype.IsPurgable(self)
    return false
end
function modifier_ld_enrage.prototype.DeclareFunctions(self)
    return {MODIFIER_PROPERTY_TOTALDAMAGEOUTGOING_PERCENTAGE, MODIFIER_PROPERTY_MOVESPEED_BONUS_PERCENTAGE}
end
function modifier_ld_enrage.prototype.GetModifierTotalDamageOutgoing_Percentage(self)
    return self:GetStackCount() * 6
end
function modifier_ld_enrage.prototype.GetModifierMoveSpeedBonus_Percentage(self)
    return math.min(
        100,
        self:GetStackCount() * 3
    )
end
modifier_ld_enrage = __TS__Decorate(
    modifier_ld_enrage,
    modifier_ld_enrage,
    {registerModifier(nil)},
    {kind = "class", name = "modifier_ld_enrage"}
)
____exports.modifier_ld_enrage = modifier_ld_enrage
return ____exports
