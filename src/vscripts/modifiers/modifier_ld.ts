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

/** Ярость: раунд затянулся, крипы бьют всё больнее. */
@registerModifier()
export class modifier_ld_enrage extends BaseModifier {
    IsPurgable() { return false; }
    DeclareFunctions() {
        return [ModifierFunction.TOTALDAMAGEOUTGOING_PERCENTAGE, ModifierFunction.MOVESPEED_BONUS_PERCENTAGE];
    }
    GetModifierTotalDamageOutgoing_Percentage() { return this.GetStackCount() * 6; }
    GetModifierMoveSpeedBonus_Percentage() { return Math.min(100, this.GetStackCount() * 3); }
}
