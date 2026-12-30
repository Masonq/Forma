/**
 * Если на карте расставлены метки ld_arena_1..8 и ld_hub — берём их.
 * На стандартной карте Доты играем в этих точках.
 */
const FALLBACK: [number, number][] = [
    [-5200, 4600], [-1900, 5200], [2300, 5300], [5400, 2300],
    [5300, -4300], [2200, -5300], [-2300, -5200], [-5300, -1600],
];
const FALLBACK_HUB: [number, number] = [-300, -100];

/** Полуширина квадратной арены от центра до деревьев. */
export const ARENA_HALF = 700;
export const HUB_HALF = 1250;

function point(name: string, xy: [number, number]): Vector {
    const e = Entities.FindByName(undefined, name);
    if (e !== undefined) return e.GetAbsOrigin();
    return GetGroundPosition(Vector(xy[0], xy[1], 0), undefined);
}
export function arenaCenter(i: number): Vector {
    return point("ld_arena_" + (i + 1), FALLBACK[i % FALLBACK.length]);
}
export function hubCenter(): Vector {
    return point("ld_hub", FALLBACK_HUB);
}
/** Место игрока на площади между раундами. */
export function hubSpot(i: number): Vector {
    const a = (i / 8) * 2 * Math.PI;
    return (hubCenter() + Vector(Math.cos(a) * 420, Math.sin(a) * 420, 0)) as Vector;
}
/** Не выпускаем за край арены или площади. */
export function leash(unit: CDOTA_BaseNPC, center: Vector, half: number) {
    const d = (unit.GetAbsOrigin() - center) as Vector;
    if (Math.abs(d.x) <= half + 80 && Math.abs(d.y) <= half + 80) return;
    const lim = half - 60;
    const x = Math.max(-lim, Math.min(lim, d.x));
    const y = Math.max(-lim, Math.min(lim, d.y));
    FindClearSpaceForUnit(unit, (center + Vector(x, y, 0)) as Vector, true);
}
/** Покупать можно на каждой арене и на площади. */
export function placeShops() {
    for (let i = 0; i < 8; i++) SpawnDOTAShopTriggerRadiusApproximate(arenaCenter(i), 1700).SetShopType(ShopType.HOME);
    SpawnDOTAShopTriggerRadiusApproximate(hubCenter(), 1700).SetShopType(ShopType.HOME);
}
export const ownMap = () => Entities.FindByName(undefined, "ld_hub") !== undefined;
/** На стандартной карте убираем всё лишнее: башни, крипов, деревья на аренах. */
export function clearMap() {
    for (const cls of ["npc_dota_tower", "npc_dota_barracks", "npc_dota_fort", "npc_dota_building", "npc_dota_watch_tower", "npc_dota_roshan_spawner", "npc_dota_neutral_spawner", "npc_dota_filler", "npc_dota_spawner_good_top", "npc_dota_spawner_good_mid", "npc_dota_spawner_good_bot", "npc_dota_spawner_bad_top", "npc_dota_spawner_bad_mid", "npc_dota_spawner_bad_bot"]) {
        for (const e of Entities.FindAllByClassname(cls)) UTIL_Remove(e);
    }
    // На своей карте деревья и есть стены арен.
    if (ownMap()) return;
    for (let i = 0; i < 8; i++) GridNav.DestroyTreesAroundPoint(arenaCenter(i), ARENA_HALF + 300, true);
    GridNav.DestroyTreesAroundPoint(hubCenter(), ARENA_HALF + 300, true);
}
