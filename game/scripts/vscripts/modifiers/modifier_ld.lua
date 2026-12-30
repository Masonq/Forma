local ____lualib = require("lualib_bundle")
local __TS__Class = ____lualib.__TS__Class
local __TS__ClassExtends = ____lualib.__TS__ClassExtends
local __TS__Decorate = ____lualib.__TS__Decorate
local __TS__SourceMapTraceBack = ____lualib.__TS__SourceMapTraceBack
__TS__SourceMapTraceBack(debug.getinfo(1).short_src, {["8"] = 1,["9"] = 1,["10"] = 1,["12"] = 4,["13"] = 5,["14"] = 4,["15"] = 5,["16"] = 6,["17"] = 6,["18"] = 6,["19"] = 7,["20"] = 7,["21"] = 7,["22"] = 8,["23"] = 8,["24"] = 8,["25"] = 9,["26"] = 10,["27"] = 9,["28"] = 12,["29"] = 13,["30"] = 12,["31"] = 15,["32"] = 15,["33"] = 15,["34"] = 16,["35"] = 16,["36"] = 16,["37"] = 5,["38"] = 5,["39"] = 5,["40"] = 4,["43"] = 5,["45"] = 20,["46"] = 21,["47"] = 20,["48"] = 21,["49"] = 22,["50"] = 22,["51"] = 22,["52"] = 23,["53"] = 24,["54"] = 24,["55"] = 24,["56"] = 24,["57"] = 24,["58"] = 24,["59"] = 24,["60"] = 23,["61"] = 26,["62"] = 26,["63"] = 26,["64"] = 26,["65"] = 26,["66"] = 26,["67"] = 27,["68"] = 27,["69"] = 27,["70"] = 28,["71"] = 28,["72"] = 28,["73"] = 29,["74"] = 29,["75"] = 29,["76"] = 30,["77"] = 30,["78"] = 30,["79"] = 30,["80"] = 30,["81"] = 30,["82"] = 21,["83"] = 21,["84"] = 21,["85"] = 20,["88"] = 21,["90"] = 34,["91"] = 35,["92"] = 34,["93"] = 35,["94"] = 36,["95"] = 36,["96"] = 36,["97"] = 37,["98"] = 37,["99"] = 37,["100"] = 35,["101"] = 35,["102"] = 35,["103"] = 34,["106"] = 35,["108"] = 41,["109"] = 42,["110"] = 41,["111"] = 42,["112"] = 43,["113"] = 43,["114"] = 43,["115"] = 44,["116"] = 44,["117"] = 44,["118"] = 45,["119"] = 45,["120"] = 45,["121"] = 42,["122"] = 42,["123"] = 42,["124"] = 41,["127"] = 42});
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
--- Ярость: раунд затянулся, у крипов каждую секунду растёт всё: урон, бег, скорость атаки, броня и сопротивление магии.
____exports.modifier_ld_enrage = __TS__Class()
local modifier_ld_enrage = ____exports.modifier_ld_enrage
modifier_ld_enrage.name = "modifier_ld_enrage"
__TS__ClassExtends(modifier_ld_enrage, BaseModifier)
function modifier_ld_enrage.prototype.IsPurgable(self)
    return false
end
function modifier_ld_enrage.prototype.DeclareFunctions(self)
    return {
        MODIFIER_PROPERTY_TOTALDAMAGEOUTGOING_PERCENTAGE,
        MODIFIER_PROPERTY_MOVESPEED_BONUS_PERCENTAGE,
        MODIFIER_PROPERTY_ATTACKSPEED_BONUS_CONSTANT,
        MODIFIER_PROPERTY_PHYSICAL_ARMOR_BONUS,
        MODIFIER_PROPERTY_MAGICAL_RESISTANCE_BONUS
    }
end
function modifier_ld_enrage.prototype.GetModifierMagicalResistanceBonus(self)
    return math.min(
        75,
        self:GetStackCount()
    )
end
function modifier_ld_enrage.prototype.GetModifierAttackSpeedBonus_Constant(self)
    return self:GetStackCount() * 5
end
function modifier_ld_enrage.prototype.GetModifierPhysicalArmorBonus(self)
    return self:GetStackCount() * 0.5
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
--- Меченый крип: видит невидимых.
____exports.modifier_ld_seer = __TS__Class()
local modifier_ld_seer = ____exports.modifier_ld_seer
modifier_ld_seer.name = "modifier_ld_seer"
__TS__ClassExtends(modifier_ld_seer, BaseModifier)
function modifier_ld_seer.prototype.IsPurgable(self)
    return false
end
function modifier_ld_seer.prototype.GetTexture(self)
    return "item_gem"
end
modifier_ld_seer = __TS__Decorate(
    modifier_ld_seer,
    modifier_ld_seer,
    {registerModifier(nil)},
    {kind = "class", name = "modifier_ld_seer"}
)
____exports.modifier_ld_seer = modifier_ld_seer
--- Аегисы: значок среди бафов героя, цифра на нём — сколько осталось. Поднимает не он, а сам режим.
____exports.modifier_ld_aegis = __TS__Class()
local modifier_ld_aegis = ____exports.modifier_ld_aegis
modifier_ld_aegis.name = "modifier_ld_aegis"
__TS__ClassExtends(modifier_ld_aegis, BaseModifier)
function modifier_ld_aegis.prototype.IsPurgable(self)
    return false
end
function modifier_ld_aegis.prototype.RemoveOnDeath(self)
    return false
end
function modifier_ld_aegis.prototype.GetTexture(self)
    return "item_aegis"
end
modifier_ld_aegis = __TS__Decorate(
    modifier_ld_aegis,
    modifier_ld_aegis,
    {registerModifier(nil)},
    {kind = "class", name = "modifier_ld_aegis"}
)
____exports.modifier_ld_aegis = modifier_ld_aegis
return ____exports
