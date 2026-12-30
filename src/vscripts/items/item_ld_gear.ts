import { BaseItem, BaseModifier, registerAbility, registerModifier } from "../lib/dota_ts_adapter";

/** Общая часть: скрытый модификатор, который висит, пока предмет надет. */
class GearModifier extends BaseModifier {
    IsHidden() { return true; }
    IsPurgable() { return false; }
    RemoveOnDeath() { return false; }
    GetAttributes() { return ModifierAttribute.MULTIPLE; }
    v(key: string): number { return this.GetAbility()?.GetSpecialValueFor(key) ?? 0; }
}

@registerModifier()
export class modifier_ld_moon_shard extends GearModifier {
    DeclareFunctions() { return [ModifierFunction.ATTACKSPEED_BONUS_CONSTANT]; }
    GetModifierAttackSpeedBonus_Constant() { return this.v("attack_speed"); }
}
@registerModifier()
export class modifier_ld_warplate extends GearModifier {
    DeclareFunctions() {
        return [
            ModifierFunction.PREATTACK_BONUS_DAMAGE, ModifierFunction.ATTACKSPEED_BONUS_CONSTANT,
            ModifierFunction.EVASION_CONSTANT, ModifierFunction.PHYSICAL_ARMOR_BONUS,
        ];
    }
    GetModifierPreAttack_BonusDamage() { return this.v("damage"); }
    GetModifierAttackSpeedBonus_Constant() { return this.v("attack_speed"); }
    GetModifierEvasion_Constant() { return this.v("evasion"); }
    GetModifierPhysicalArmorBonus() { return this.v("armor"); }
}
@registerModifier()
export class modifier_ld_bloodstone extends GearModifier {
    DeclareFunctions() {
        return [
            ModifierFunction.HEALTH_BONUS, ModifierFunction.MANA_BONUS,
            ModifierFunction.MANA_REGEN_CONSTANT, ModifierFunction.SPELL_AMPLIFY_PERCENTAGE,
        ];
    }
    GetModifierHealthBonus() { return this.v("health"); }
    GetModifierManaBonus() { return this.v("mana"); }
    GetModifierConstantManaRegen() { return this.v("mana_regen"); }
    GetModifierSpellAmplify_Percentage() { return this.v("spell_amp"); }
}

@registerAbility()
export class item_ld_moon_shard extends BaseItem {
    GetIntrinsicModifierName() { return modifier_ld_moon_shard.name; }
}
@registerAbility()
export class item_ld_warplate extends BaseItem {
    GetIntrinsicModifierName() { return modifier_ld_warplate.name; }
}
@registerAbility()
export class item_ld_bloodstone extends BaseItem {
    GetIntrinsicModifierName() { return modifier_ld_bloodstone.name; }
}
