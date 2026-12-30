import { Config } from "./logic/config";
import { BotState, PlayerState } from "./Player";

/** Что покупают боты: снизу дешёвое, дальше по мере денег. */
const LADDER = [
    "item_power_treads", "item_vanguard", "item_lesser_crit", "item_kaya", "item_black_king_bar", "item_desolator",
    "item_ultimate_scepter", "item_monkey_king_bar", "item_assault", "item_greater_crit", "item_heart", "item_shivas_guard", "item_satanic", "item_butterfly",
];
const has = (behavior: number, flag: number) => Math.floor(behavior / flag) % 2 === 1;

/** Покупки и прокачка: раз за раунд, на площади. */
export function botPrepare(p: BotState) {
    const h = p.unit;
    if (h === undefined) return;
    for (const item of LADDER) {
        if (h.GetNumItemsInInventory() >= 6) break;
        if (h.HasItemInInventory(item)) continue;
        const cost = GetItemCost(item);
        if (cost <= 0 || !p.spend(cost)) break;
        p.spent += cost;
        h.AddItemByName(item);
    }
    botLearn(p);
}

/** Тратит все очки способностей, как только появилось куда. */
export function botLearn(p: BotState) {
    const h = p.unit;
    if (h === undefined) return;
    for (let guard = 0; guard < 30 && h.GetAbilityPoints() > 0; guard++) {
        const open = p.abilities.map(n => h.FindAbilityByName(n)).filter(a =>
            a !== undefined && a.GetLevel() < a.GetMaxLevel() && a.GetHeroLevelRequiredToUpgrade() <= h.GetLevel()) as CDOTABaseAbility[];
        if (open.length === 0) break;
        h.UpgradeAbility(open[RandomInt(0, open.length - 1)]);
    }
}

/** Ставка: чаще на того, кто богаче. */
export function botBet(p: BotState, a: PlayerState, b: PlayerState): [PlayerState, number] {
    const strong = a.worth() >= b.worth() ? a : b;
    const weak = strong === a ? b : a;
    return [RandomInt(1, 100) <= 65 ? strong : weak, Math.floor((p.getGold() * RandomInt(10, 50)) / 100)];
}

/** Один шаг боя: применяем готовую способность или бьём ближайшего. */
export function botFight(p: BotState, enemies: CDOTA_BaseNPC[]) {
    const h = p.unit;
    if (h === undefined || !h.IsAlive() || h.IsChanneling() || h.IsStunned()) return;
    const from = h.GetAbsOrigin();
    let target: CDOTA_BaseNPC | undefined;
    let near = 99999;
    for (const e of enemies) {
        if (e.IsNull() || !e.IsAlive() || e.IsInvulnerable() || !h.CanEntityBeSeenByMyTeam(e)) continue;
        const d = ((e.GetAbsOrigin() - from) as Vector).Length2D();
        if (d < near) {
            near = d;
            target = e;
        }
    }
    if (target === undefined) return;
    if (near < 900) {
        for (const name of p.abilities) {
            const a = h.FindAbilityByName(name);
            if (a === undefined || a.GetLevel() < 1 || a.IsInAbilityPhase()) continue;
            const b = a.GetBehaviorInt() as number;
            if (has(b, AbilityBehavior.PASSIVE)) continue;
            if (has(b, AbilityBehavior.AUTOCAST)) {
                if (!a.GetAutoCastState()) a.ToggleAutoCast();
                continue;
            }
            if (has(b, AbilityBehavior.TOGGLE) || !a.IsFullyCastable()) continue;
            const order: ExecuteOrderOptions = { UnitIndex: h.entindex(), OrderType: UnitOrder.CAST_NO_TARGET, AbilityIndex: a.entindex() };
            if (has(b, AbilityBehavior.UNIT_TARGET)) {
                order.OrderType = UnitOrder.CAST_TARGET;
                order.TargetIndex = (a.GetAbilityTargetTeam() === UnitTargetTeam.FRIENDLY ? h : target).entindex();
            } else if (has(b, AbilityBehavior.POINT)) {
                order.OrderType = UnitOrder.CAST_POSITION;
                order.Position = target.GetAbsOrigin();
            } else if (!has(b, AbilityBehavior.NO_TARGET)) continue;
            ExecuteOrderFromTable(order);
            return;
        }
    }
    if (!h.IsAttacking()) ExecuteOrderFromTable({ UnitIndex: h.entindex(), OrderType: UnitOrder.ATTACK_TARGET, TargetIndex: target.entindex() });
}

/** Имена ботов: ключи перевода, у каждого игрока на его языке. */
export const BOT_NAMES = ["ld_bot_1", "ld_bot_2", "ld_bot_3", "ld_bot_4", "ld_bot_5", "ld_bot_6", "ld_bot_7"];
export const botPickDelay = () => RandomFloat(Config.botPickMin, Config.botPickMax);
