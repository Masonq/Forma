ab=open('src/common/abilities.txt').read().split()
heroes="abaddon abyssal_underlord alchemist ancient_apparition antimage arc_warden axe bane batrider beastmaster bloodseeker bounty_hunter brewmaster bristleback broodmother centaur chaos_knight chen clinkz crystal_maiden dark_seer dark_willow dawnbreaker dazzle death_prophet disruptor doom_bringer dragon_knight drow_ranger earth_spirit earthshaker elder_titan ember_spirit enchantress enigma faceless_void furion grimstroke gyrocopter hoodwink huskar jakiro juggernaut keeper_of_the_light kunkka legion_commander leshrac lich life_stealer lina lion lone_druid luna lycan magnataur marci mars medusa meepo mirana monkey_king morphling muerta naga_siren necrolyte nevermore night_stalker nyx_assassin obsidian_destroyer ogre_magi omniknight oracle pangolier phantom_assassin phantom_lancer phoenix primal_beast puck pudge pugna queenofpain rattletrap razor riki rubick sandking shadow_demon shadow_shaman shredder silencer skeleton_king skywrath_mage slardar slark snapfire sniper spectre spirit_breaker storm_spirit sven techies templar_assassin terrorblade tidehunter tinker tiny treant troll_warlord tusk undying ursa vengefulspirit venomancer viper visage void_spirit warlock weaver windrunner winter_wyvern wisp witch_doctor zuus".split()
bad=[a for a in ab if not any(a.startswith(h+'_') for h in heroes)]
assert not bad,bad
assert len(set(ab))==len(ab)
skip=("meepo","arc_warden","lone_druid")
o="/** Собрано gen_pool.py из src/common/abilities.txt, руками не править. */\nexport const ABILITY_POOL: string[] = [\n"+"".join('    "%s",\n'%a for a in ab)+"];\n\n/** Все герои: нужны, чтобы найти хозяина способности и подгрузить её эффекты. */\nexport const ALL_HEROES: string[] = [\n"+"".join('    "npc_dota_hero_%s",\n'%h.replace("sandking","sand_king") for h in heroes)+"];\n\n/** Кем можно играть: без героев с несколькими телами. */\nexport const HERO_POOL: string[] = ALL_HEROES.filter(\n    h => ![%s].includes(h),\n);\n"%", ".join('"npc_dota_hero_%s"'%h for h in skip)
o+='''
/** Хозяин — самое длинное совпадение начала имени (undying и underlord не путаются). */
export function ownerHero(ability: string): string | undefined {
    let best: string | undefined;
    for (const h of ALL_HEROES) {
        // Единственный герой, у которого имя и начало способностей пишутся по-разному.
        const prefix = h === "npc_dota_hero_sand_king" ? "sandking" : h.substring(14);
        if (ability.startsWith(prefix + "_") && (best === undefined || h.length > best.length)) best = h;
    }
    return best;
}

/** Вторые кнопки, без которых способность не работает. */
export const LINKED: Record<string, string[]> = {
    phoenix_sun_ray: ["phoenix_sun_ray_stop"],
    shredder_chakram: ["shredder_return_chakram"],
    ancient_apparition_ice_blast: ["ancient_apparition_ice_blast_release"],
    bane_nightmare: ["bane_nightmare_end"],
    tusk_snowball: ["tusk_launch_snowball"],
    crystal_maiden_freezing_field: ["crystal_maiden_freezing_field_stop"],
    windrunner_focusfire: ["windrunner_focusfire_cancel"],
    batrider_sticky_napalm: ["batrider_sticky_napalm_application_damage"],
};
/** Вторые кнопки врождённых и аганимовых способностей: без них первую не отменить. */
export const OWN_EXTRA = ["monkey_king_untransform", "nyx_assassin_unburrow", "pangolier_rollup_stop", "rattletrap_jetpack_toggle"];
'''
open('src/vscripts/logic/pool.ts','w').write(o)
