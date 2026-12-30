local ____lualib = require("lualib_bundle")
local __TS__SourceMapTraceBack = ____lualib.__TS__SourceMapTraceBack
__TS__SourceMapTraceBack(debug.getinfo(1).short_src, {["6"] = 2,["7"] = 2,["8"] = 2,["9"] = 2,["10"] = 2,["11"] = 2,["12"] = 2,["13"] = 2,["14"] = 2,["15"] = 2,["16"] = 2,["17"] = 2,["18"] = 2,["19"] = 2,["20"] = 2,["21"] = 2,["22"] = 2,["23"] = 2,["24"] = 2,["25"] = 2,["26"] = 2,["27"] = 2,["28"] = 2,["29"] = 2,["30"] = 2,["31"] = 2,["32"] = 2,["33"] = 2,["34"] = 2,["35"] = 2,["36"] = 2,["37"] = 2,["38"] = 2,["39"] = 2,["40"] = 2,["41"] = 2,["42"] = 2,["43"] = 2,["44"] = 2,["45"] = 2,["46"] = 2,["47"] = 61,["48"] = 61,["49"] = 61,["50"] = 61,["51"] = 61,["52"] = 61,["53"] = 2,["54"] = 2,["55"] = 2,["57"] = 66,["58"] = 66,["59"] = 66,["60"] = 66,["61"] = 66,["62"] = 66,["63"] = 66});
local ____exports = {}
--- Все числа режима в одном месте.
____exports.Config = {
    maxPlayers = 8,
    startGold = 600,
    startAegis = 2,
    aegisDelay = 5,
    aegisShield = 2,
    resultsTime = 90,
    banTime = 20,
    heroTime = 30,
    heroChoices = 4,
    abilityChoices = 10,
    baseAbilitySlots = 5,
    maxAbilitySlots = 6,
    prepTime = 15,
    pickPrepTime = 30,
    firstBossRound = 40,
    tomesEvery = 10,
    enrageAfter = 50,
    duelLimit = 50,
    burnAfter = 115,
    burnShare = 0.04,
    burnGrow = 0.01,
    trueSightRound = 10,
    seers = 2,
    betsClose = 2,
    deadWait = 8,
    loadWait = 6,
    goldCap = 99999,
    maxBetShare = 0.5,
    duelPoolShare = 0.1,
    firstDuelRound = 2,
    maxHeroLevel = 100,
    botsWhenAlone = true,
    botPickMin = 1,
    botPickMax = 5,
    botReadyMin = 4,
    botReadyMax = 10,
    readyCountdown = 3,
    clearGoldBase = 300,
    clearGoldGrowth = 1.0311,
    shardsPerWave = 2,
    shardCost = {
        6,
        10,
        10,
        14,
        14
    },
    prices = {tomeRandom = 1200, tomeChosen = 2900, tomeSlot = 13000}
}
--- Две способности сразу, дальше в перерывах перед 3-м, 6-м и 9-м раундами.
____exports.ABILITY_PICK_ROUNDS = {
    1,
    1,
    3,
    6,
    9
}
return ____exports
