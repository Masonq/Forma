local ____lualib = require("lualib_bundle")
local __TS__Class = ____lualib.__TS__Class
local __TS__ClassExtends = ____lualib.__TS__ClassExtends
local __TS__Decorate = ____lualib.__TS__Decorate
local __TS__SourceMapTraceBack = ____lualib.__TS__SourceMapTraceBack
__TS__SourceMapTraceBack(debug.getinfo(1).short_src, {["8"] = 1,["9"] = 1,["10"] = 1,["11"] = 1,["12"] = 1,["14"] = 4,["15"] = 4,["16"] = 4,["17"] = 5,["18"] = 5,["19"] = 5,["20"] = 6,["21"] = 6,["22"] = 6,["23"] = 7,["24"] = 7,["25"] = 7,["26"] = 8,["27"] = 8,["28"] = 8,["29"] = 9,["30"] = 9,["31"] = 9,["32"] = 9,["33"] = 12,["34"] = 13,["35"] = 12,["36"] = 13,["37"] = 14,["38"] = 14,["39"] = 14,["40"] = 15,["41"] = 15,["42"] = 15,["43"] = 13,["44"] = 13,["45"] = 13,["46"] = 12,["49"] = 13,["50"] = 17,["51"] = 18,["52"] = 17,["53"] = 18,["54"] = 19,["55"] = 20,["56"] = 19,["57"] = 25,["58"] = 25,["59"] = 25,["60"] = 26,["61"] = 26,["62"] = 26,["63"] = 27,["64"] = 27,["65"] = 27,["66"] = 28,["67"] = 28,["68"] = 28,["69"] = 18,["70"] = 18,["71"] = 18,["72"] = 17,["75"] = 18,["76"] = 30,["77"] = 31,["78"] = 30,["79"] = 31,["80"] = 32,["81"] = 33,["82"] = 32,["83"] = 38,["84"] = 38,["85"] = 38,["86"] = 39,["87"] = 39,["88"] = 39,["89"] = 40,["90"] = 40,["91"] = 40,["92"] = 41,["93"] = 41,["94"] = 41,["95"] = 31,["96"] = 31,["97"] = 31,["98"] = 30,["101"] = 31,["102"] = 44,["103"] = 45,["104"] = 44,["105"] = 45,["106"] = 46,["107"] = 46,["108"] = 46,["109"] = 45,["110"] = 45,["111"] = 45,["112"] = 44,["115"] = 45,["116"] = 48,["117"] = 49,["118"] = 48,["119"] = 49,["120"] = 50,["121"] = 50,["122"] = 50,["123"] = 49,["124"] = 49,["125"] = 49,["126"] = 48,["129"] = 49,["130"] = 52,["131"] = 53,["132"] = 52,["133"] = 53,["134"] = 54,["135"] = 54,["136"] = 54,["137"] = 53,["138"] = 53,["139"] = 53,["140"] = 52,["143"] = 53});
local ____exports = {}
local ____dota_ts_adapter = require("lib.dota_ts_adapter")
local BaseItem = ____dota_ts_adapter.BaseItem
local BaseModifier = ____dota_ts_adapter.BaseModifier
local registerAbility = ____dota_ts_adapter.registerAbility
local registerModifier = ____dota_ts_adapter.registerModifier
--- Общая часть: скрытый модификатор, который висит, пока предмет надет.
local GearModifier = __TS__Class()
GearModifier.name = "GearModifier"
__TS__ClassExtends(GearModifier, BaseModifier)
function GearModifier.prototype.IsHidden(self)
    return true
end
function GearModifier.prototype.IsPurgable(self)
    return false
end
function GearModifier.prototype.RemoveOnDeath(self)
    return false
end
function GearModifier.prototype.GetAttributes(self)
    return MODIFIER_ATTRIBUTE_MULTIPLE
end
function GearModifier.prototype.v(self, key)
    local ____opt_0 = self:GetAbility()
    return ____opt_0 and ____opt_0:GetSpecialValueFor(key) or 0
end
____exports.modifier_ld_moon_shard = __TS__Class()
local modifier_ld_moon_shard = ____exports.modifier_ld_moon_shard
modifier_ld_moon_shard.name = "modifier_ld_moon_shard"
__TS__ClassExtends(modifier_ld_moon_shard, GearModifier)
function modifier_ld_moon_shard.prototype.DeclareFunctions(self)
    return {MODIFIER_PROPERTY_ATTACKSPEED_BONUS_CONSTANT}
end
function modifier_ld_moon_shard.prototype.GetModifierAttackSpeedBonus_Constant(self)
    return self:v("attack_speed")
end
modifier_ld_moon_shard = __TS__Decorate(
    modifier_ld_moon_shard,
    modifier_ld_moon_shard,
    {registerModifier(nil)},
    {kind = "class", name = "modifier_ld_moon_shard"}
)
____exports.modifier_ld_moon_shard = modifier_ld_moon_shard
____exports.modifier_ld_warplate = __TS__Class()
local modifier_ld_warplate = ____exports.modifier_ld_warplate
modifier_ld_warplate.name = "modifier_ld_warplate"
__TS__ClassExtends(modifier_ld_warplate, GearModifier)
function modifier_ld_warplate.prototype.DeclareFunctions(self)
    return {MODIFIER_PROPERTY_PREATTACK_BONUS_DAMAGE, MODIFIER_PROPERTY_ATTACKSPEED_BONUS_CONSTANT, MODIFIER_PROPERTY_EVASION_CONSTANT, MODIFIER_PROPERTY_PHYSICAL_ARMOR_BONUS}
end
function modifier_ld_warplate.prototype.GetModifierPreAttack_BonusDamage(self)
    return self:v("damage")
end
function modifier_ld_warplate.prototype.GetModifierAttackSpeedBonus_Constant(self)
    return self:v("attack_speed")
end
function modifier_ld_warplate.prototype.GetModifierEvasion_Constant(self)
    return self:v("evasion")
end
function modifier_ld_warplate.prototype.GetModifierPhysicalArmorBonus(self)
    return self:v("armor")
end
modifier_ld_warplate = __TS__Decorate(
    modifier_ld_warplate,
    modifier_ld_warplate,
    {registerModifier(nil)},
    {kind = "class", name = "modifier_ld_warplate"}
)
____exports.modifier_ld_warplate = modifier_ld_warplate
____exports.modifier_ld_bloodstone = __TS__Class()
local modifier_ld_bloodstone = ____exports.modifier_ld_bloodstone
modifier_ld_bloodstone.name = "modifier_ld_bloodstone"
__TS__ClassExtends(modifier_ld_bloodstone, GearModifier)
function modifier_ld_bloodstone.prototype.DeclareFunctions(self)
    return {MODIFIER_PROPERTY_HEALTH_BONUS, MODIFIER_PROPERTY_MANA_BONUS, MODIFIER_PROPERTY_MANA_REGEN_CONSTANT, MODIFIER_PROPERTY_SPELL_AMPLIFY_PERCENTAGE}
end
function modifier_ld_bloodstone.prototype.GetModifierHealthBonus(self)
    return self:v("health")
end
function modifier_ld_bloodstone.prototype.GetModifierManaBonus(self)
    return self:v("mana")
end
function modifier_ld_bloodstone.prototype.GetModifierConstantManaRegen(self)
    return self:v("mana_regen")
end
function modifier_ld_bloodstone.prototype.GetModifierSpellAmplify_Percentage(self)
    return self:v("spell_amp")
end
modifier_ld_bloodstone = __TS__Decorate(
    modifier_ld_bloodstone,
    modifier_ld_bloodstone,
    {registerModifier(nil)},
    {kind = "class", name = "modifier_ld_bloodstone"}
)
____exports.modifier_ld_bloodstone = modifier_ld_bloodstone
____exports.item_ld_moon_shard = __TS__Class()
local item_ld_moon_shard = ____exports.item_ld_moon_shard
item_ld_moon_shard.name = "item_ld_moon_shard"
__TS__ClassExtends(item_ld_moon_shard, BaseItem)
function item_ld_moon_shard.prototype.GetIntrinsicModifierName(self)
    return ____exports.modifier_ld_moon_shard.name
end
item_ld_moon_shard = __TS__Decorate(
    item_ld_moon_shard,
    item_ld_moon_shard,
    {registerAbility(nil)},
    {kind = "class", name = "item_ld_moon_shard"}
)
____exports.item_ld_moon_shard = item_ld_moon_shard
____exports.item_ld_warplate = __TS__Class()
local item_ld_warplate = ____exports.item_ld_warplate
item_ld_warplate.name = "item_ld_warplate"
__TS__ClassExtends(item_ld_warplate, BaseItem)
function item_ld_warplate.prototype.GetIntrinsicModifierName(self)
    return ____exports.modifier_ld_warplate.name
end
item_ld_warplate = __TS__Decorate(
    item_ld_warplate,
    item_ld_warplate,
    {registerAbility(nil)},
    {kind = "class", name = "item_ld_warplate"}
)
____exports.item_ld_warplate = item_ld_warplate
____exports.item_ld_bloodstone = __TS__Class()
local item_ld_bloodstone = ____exports.item_ld_bloodstone
item_ld_bloodstone.name = "item_ld_bloodstone"
__TS__ClassExtends(item_ld_bloodstone, BaseItem)
function item_ld_bloodstone.prototype.GetIntrinsicModifierName(self)
    return ____exports.modifier_ld_bloodstone.name
end
item_ld_bloodstone = __TS__Decorate(
    item_ld_bloodstone,
    item_ld_bloodstone,
    {registerAbility(nil)},
    {kind = "class", name = "item_ld_bloodstone"}
)
____exports.item_ld_bloodstone = item_ld_bloodstone
return ____exports
