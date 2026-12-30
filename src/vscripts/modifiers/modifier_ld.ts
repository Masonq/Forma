import { BaseModifier, registerModifier } from "../lib/dota_ts_adapter";

/** Отдых между раундами: никто никого не трогает. */
@registerModifier()
export class modifier_ld_rest extends BaseModifier {
    IsHidden() { return true; }
    IsPurgable() { return false; }
    RemoveOnDeath() { return false; }
    CheckState() {
        return { [ModifierState.INVULNERABLE]: true, [ModifierState.DISARMED]: true, [ModifierState.SILENCED]: false };
    }
    DeclareFunctions() {
        return [ModifierFunction.HEALTH_REGEN_PERCENTAGE, ModifierFunction.MANA_REGEN_TOTAL_PERCENTAGE];
    }
    GetModifierHealthRegenPercentage() { return 20; }
    GetModifierTotalPercentageManaRegen() { return 20; }
}

/** Ярость: раунд затянулся, у крипов каждую секунду растёт всё: урон, бег, скорость атаки, броня и сопротивление магии. */
@registerModifier()
export class modifier_ld_enrage extends BaseModifier {
    IsPurgable() { return false; }
    DeclareFunctions() {
        return [ModifierFunction.TOTALDAMAGEOUTGOING_PERCENTAGE, ModifierFunction.MOVESPEED_BONUS_PERCENTAGE, ModifierFunction.ATTACKSPEED_BONUS_CONSTANT, ModifierFunction.PHYSICAL_ARMOR_BONUS, ModifierFunction.MAGICAL_RESISTANCE_BONUS];
    }
    GetModifierMagicalResistanceBonus() { return Math.min(75, this.GetStackCount()); }
    GetModifierAttackSpeedBonus_Constant() { return this.GetStackCount() * 5; }
    GetModifierPhysicalArmorBonus() { return this.GetStackCount() * 0.5; }
    GetModifierTotalDamageOutgoing_Percentage() { return this.GetStackCount() * 6; }
    GetModifierMoveSpeedBonus_Percentage() { return Math.min(100, this.GetStackCount() * 3); }
}

/** Меченый крип: видит невидимых. */
@registerModifier()
export class modifier_ld_seer extends BaseModifier {
    IsPurgable() { return false; }
    GetTexture() { return "item_gem"; }
}

/** Аегисы: значок среди бафов героя, цифра на нём — сколько осталось. Поднимает не он, а сам режим. */
@registerModifier()
export class modifier_ld_aegis extends BaseModifier {
    IsPurgable() { return false; }
    RemoveOnDeath() { return false; }
    GetTexture() { return "item_aegis"; }
}
