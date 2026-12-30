local ____lualib = require("lualib_bundle")
local __TS__SparseArrayNew = ____lualib.__TS__SparseArrayNew
local __TS__SparseArrayPush = ____lualib.__TS__SparseArrayPush
local __TS__SparseArraySpread = ____lualib.__TS__SparseArraySpread
local __TS__ArrayReduce = ____lualib.__TS__ArrayReduce
local __TS__ArrayMap = ____lualib.__TS__ArrayMap
local __TS__ArrayFind = ____lualib.__TS__ArrayFind
local __TS__SourceMapTraceBack = ____lualib.__TS__SourceMapTraceBack
__TS__SourceMapTraceBack(debug.getinfo(1).short_src, {["11"] = 1,["12"] = 1,["13"] = 10,["14"] = 10,["15"] = 10,["16"] = 10,["18"] = 13,["19"] = 14,["20"] = 14,["21"] = 14,["22"] = 14,["23"] = 14,["24"] = 14,["25"] = 13,["26"] = 21,["27"] = 21,["28"] = 21,["29"] = 21,["30"] = 21,["31"] = 21,["32"] = 13,["33"] = 28,["34"] = 28,["35"] = 30,["36"] = 30,["37"] = 30,["38"] = 30,["39"] = 30,["40"] = 30,["41"] = 28,["42"] = 31,["43"] = 31,["44"] = 31,["45"] = 31,["46"] = 31,["47"] = 31,["48"] = 28,["49"] = 28,["50"] = 28,["51"] = 13,["52"] = 13,["53"] = 36,["54"] = 36,["55"] = 36,["56"] = 36,["59"] = 36,["61"] = 36,["62"] = 36,["63"] = 36,["64"] = 36,["65"] = 37,["66"] = 37,["67"] = 37,["68"] = 37,["69"] = 37,["70"] = 37,["71"] = 37,["73"] = 40,["74"] = 41,["75"] = 42,["76"] = 43,["77"] = 43,["78"] = 43,["79"] = 43,["80"] = 43,["81"] = 43,["82"] = 43,["83"] = 43,["84"] = 43,["85"] = 43,["86"] = 44,["87"] = 44,["88"] = 44,["89"] = 44,["90"] = 44,["93"] = 46,["94"] = 40});
local ____exports = {}
local ____rules = require("logic.rules")
local sample = ____rules.sample
local function w(____, unit, crowd, ...)
    local abilities = {...}
    return {unit = "npc_ld_" .. unit, crowd = crowd, abilities = abilities}
end
--- Три ступени сложности по пять волн. Внутри ступени порядок в каждой партии свой.
local STEPS = {
    {
        w(nil, "kobold", 2, "kobold_taskmaster_speed_aura"),
        w(nil, "gnoll_assassin", 1.4, "gnoll_assassin_envenomed_weapon"),
        w(nil, "forest_troll_berserker", 1.4),
        w(nil, "satyr_soulstealer", 1, "satyr_soulstealer_mana_burn"),
        w(nil, "giant_wolf", 1.2, "alpha_wolf_critical_strike")
    },
    {
        w(nil, "ogre_mauler", 1, "ogre_bruiser_ogre_smash"),
        w(nil, "harpy_scout", 1.6, "harpy_storm_chain_lightning"),
        w(nil, "centaur_outrunner", 1, "centaur_khan_war_stomp"),
        w(nil, "wildkin", 1.2, "enraged_wildkin_toughness_aura"),
        w(nil, "dark_troll", 1.4, "ghost_frost_attack")
    },
    {
        w(nil, "polar_furbolg_champion", 1, "polar_furbolg_ursa_warrior_thunder_clap"),
        w(
            nil,
            "satyr_hellcaller",
            1,
            "satyr_hellcaller_shockwave",
            "satyr_hellcaller_unholy_aura"
        ),
        w(
            nil,
            "black_dragon",
            0.7,
            "black_dragon_fireball",
            "black_dragon_splash_attack"
        ),
        w(nil, "granite_golem", 0.7, "granite_golem_hp_aura"),
        w(nil, "elder_jungle_stalker", 1, "fel_beast_haunt")
    }
}
____exports.ALL_WAVES = __TS__ArrayReduce(
    STEPS,
    function(____, a, b)
        local ____array_0 = __TS__SparseArrayNew(unpack(a))
        __TS__SparseArrayPush(
            ____array_0,
            unpack(b)
        )
        return {__TS__SparseArraySpread(____array_0)}
    end,
    {}
)
____exports.BOSS_WAVE = w(
    nil,
    "boss",
    1,
    "roshan_bash",
    "roshan_slam"
)
--- Следующие пятнадцать раундов: ступени по порядку, внутри каждой волны перемешаны.
function ____exports.rollWaves(self, roll)
    local out = {}
    for ____, step in ipairs(STEPS) do
        local names = sample(
            nil,
            __TS__ArrayMap(
                step,
                function(____, x) return x.unit end
            ),
            {},
            #step,
            roll
        )
        for ____, n in ipairs(names) do
            out[#out + 1] = __TS__ArrayFind(
                step,
                function(____, x) return x.unit == n end
            )
        end
    end
    return out
end
return ____exports
