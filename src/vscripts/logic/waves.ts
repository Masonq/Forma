import { sample } from "./rules";

export interface Wave {
    unit: string;
    /** Насколько волна многочисленнее обычной. Здоровье, урон и награда делятся на столько же. */
    crowd: number;
    /** Умения самих нейтралов Доты: пассивные работают сами, остальные крипы применяют в бою. */
    abilities: string[];
}
const w = (unit: string, crowd: number, ...abilities: string[]): Wave => ({ unit: "npc_ld_" + unit, crowd, abilities });

/** Три ступени сложности по пять волн. Внутри ступени порядок в каждой партии свой. */
const STEPS: Wave[][] = [
    [
        w("kobold", 2, "kobold_taskmaster_speed_aura"),
        w("gnoll_assassin", 1.4, "gnoll_assassin_envenomed_weapon"),
        w("forest_troll_berserker", 1.4),
        w("satyr_soulstealer", 1, "satyr_soulstealer_mana_burn"),
        w("giant_wolf", 1.2, "alpha_wolf_critical_strike"),
    ],
    [
        w("ogre_mauler", 1, "ogre_bruiser_ogre_smash"),
        w("harpy_scout", 1.6, "harpy_storm_chain_lightning"),
        w("centaur_outrunner", 1, "centaur_khan_war_stomp"),
        w("wildkin", 1.2, "enraged_wildkin_toughness_aura"),
        w("dark_troll", 1.4, "ghost_frost_attack"),
    ],
    [
        w("polar_furbolg_champion", 1, "polar_furbolg_ursa_warrior_thunder_clap"),
        w("satyr_hellcaller", 1, "satyr_hellcaller_shockwave", "satyr_hellcaller_unholy_aura"),
        w("black_dragon", 0.7, "black_dragon_fireball", "black_dragon_splash_attack"),
        w("granite_golem", 0.7, "granite_golem_hp_aura"),
        w("elder_jungle_stalker", 1, "fel_beast_haunt"),
    ],
];
export const ALL_WAVES: Wave[] = STEPS.reduce((a, b) => [...a, ...b], [] as Wave[]);
export const BOSS_WAVE = w("boss", 1, "roshan_bash", "roshan_slam");

/** Следующие пятнадцать раундов: ступени по порядку, внутри каждой волны перемешаны. */
export function rollWaves(roll: () => number): Wave[] {
    const out: Wave[] = [];
    for (const step of STEPS) {
        const names = sample(step.map(x => x.unit), [], step.length, roll);
        for (const n of names) out.push(step.find(x => x.unit === n)!);
    }
    return out;
}
