local ____lualib = require("lualib_bundle")
local __TS__Class = ____lualib.__TS__Class
local __TS__SetDescriptor = ____lualib.__TS__SetDescriptor
local __TS__ClassExtends = ____lualib.__TS__ClassExtends
local __TS__SourceMapTraceBack = ____lualib.__TS__SourceMapTraceBack
__TS__SourceMapTraceBack(debug.getinfo(1).short_src, {["8"] = 1,["9"] = 1,["10"] = 9,["11"] = 9,["12"] = 9,["13"] = 45,["14"] = 45,["15"] = 45,["16"] = 10,["17"] = 11,["18"] = 12,["19"] = 13,["20"] = 15,["21"] = 16,["22"] = 18,["23"] = 19,["24"] = 20,["25"] = 21,["26"] = 23,["27"] = 25,["28"] = 27,["29"] = 28,["30"] = 29,["31"] = 31,["32"] = 33,["33"] = 36,["34"] = 38,["35"] = 39,["36"] = 40,["37"] = 41,["38"] = 42,["39"] = 43,["40"] = 47,["41"] = 45,["42"] = 48,["43"] = 49,["44"] = 48,["45"] = 51,["46"] = 52,["47"] = 51,["48"] = 54,["49"] = 55,["50"] = 54,["51"] = 59,["52"] = 60,["53"] = 61,["54"] = 62,["55"] = 62,["57"] = 63,["58"] = 59,["59"] = 68,["60"] = 69,["61"] = 70,["62"] = 68,["63"] = 72,["64"] = 73,["65"] = 72,["66"] = 75,["67"] = 76,["68"] = 75,["69"] = 78,["70"] = 79,["71"] = 79,["73"] = 80,["74"] = 81,["75"] = 78,["80"] = 66,["85"] = 86,["86"] = 86,["87"] = 86,["88"] = 86,["89"] = 95,["90"] = 86,["91"] = 95,["92"] = 95,["93"] = 87,["94"] = 88,["95"] = 90,["96"] = 91,["97"] = 92,["98"] = 95,["99"] = 98,["100"] = 99,["101"] = 98,["102"] = 101,["103"] = 102,["104"] = 101,["105"] = 104,["106"] = 105,["107"] = 104,["108"] = 107,["109"] = 108,["110"] = 108,["111"] = 108,["112"] = 108,["113"] = 108,["114"] = 108,["115"] = 108,["116"] = 108,["117"] = 109,["118"] = 110,["119"] = 107,["120"] = 112,["121"] = 113,["122"] = 112,["123"] = 115,["124"] = 116,["125"] = 115,["126"] = 118,["127"] = 119,["128"] = 118,["129"] = 121,["130"] = 122,["131"] = 122,["133"] = 123,["134"] = 124,["135"] = 121});
local ____exports = {}
local ____config = require("logic.config")
local Config = ____config.Config
____exports.PlayerState = __TS__Class()
local PlayerState = ____exports.PlayerState
PlayerState.name = "PlayerState"
function PlayerState.prototype.____constructor(self, id, arena)
    self.id = id
    self.arena = arena
    self.alive = true
    self.aegis = Config.startAegis
    self.place = 0
    self.duels = 0
    self.done = true
    self.hero = ""
    self.banHero = ""
    self.banAbility = ""
    self.abilities = {}
    self.slots = Config.baseAbilitySlots
    self.atHub = false
    self.opened = {}
    self.shards = 0
    self.crafts = 0
    self.artifact = ""
    self.granted = 0
    self.queue = {}
    self.ready = false
    self.dealt = {}
    self.taken = {}
    self.hurt = false
    self.bet = 0
    self.betOn = -1
    self.creeps = {}
    self.bot = false
end
function PlayerState.prototype.name(self)
    return ""
end
function PlayerState.prototype.team(self)
    return PlayerResource:GetTeam(self.id)
end
function PlayerState.prototype.worth(self)
    return PlayerResource:GetNetWorth(self.id)
end
function PlayerState.prototype.swapHero(self, name)
    local old = self.unit
    local hero = PlayerResource:ReplaceHeroWith(self.id, name, Config.startGold, 0)
    if old ~= nil and not old:IsNull() and old ~= hero then
        UTIL_Remove(old)
    end
    return hero
end
function PlayerState.prototype.getUnit(self)
    local h = PlayerResource:GetSelectedHeroEntity(self.id)
    return h ~= nil and not h:IsNull() and h or nil
end
function PlayerState.prototype.getGold(self)
    return PlayerResource:GetGold(self.id)
end
function PlayerState.prototype.giveGold(self, amount)
    PlayerResource:ModifyGold(self.id, amount, true, DOTA_ModifyGold_Unspecified)
end
function PlayerState.prototype.spend(self, amount)
    if self:getGold() < amount then
        return false
    end
    PlayerResource:SpendGold(self.id, amount, DOTA_ModifyGold_PurchaseItem)
    return true
end
__TS__SetDescriptor(
    PlayerState.prototype,
    "unit",
    {get = function(self)
        return self:getUnit()
    end},
    true
)
--- Бот без места в лобби: герой, кошелёк и имя живут прямо здесь.
____exports.BotState = __TS__Class()
local BotState = ____exports.BotState
BotState.name = "BotState"
__TS__ClassExtends(BotState, ____exports.PlayerState)
function BotState.prototype.____constructor(self, id, arena, title, side)
    BotState.____super.prototype.____constructor(self, id, arena)
    self.title = title
    self.side = side
    self.bot = true
    self.gold = Config.startGold
    self.spent = 0
    self.pickAt = 0
    self.betAt = 0
end
function BotState.prototype.name(self)
    return self.title
end
function BotState.prototype.team(self)
    return self.side
end
function BotState.prototype.worth(self)
    return self.gold + self.spent
end
function BotState.prototype.swapHero(self, name)
    local h = CreateUnitByName(
        name,
        Vector(0, 0, 256),
        true,
        nil,
        nil,
        self.side
    )
    self.hero0 = h
    return h
end
function BotState.prototype.getUnit(self)
    return self.hero0 ~= nil and not self.hero0:IsNull() and self.hero0 or nil
end
function BotState.prototype.getGold(self)
    return self.gold
end
function BotState.prototype.giveGold(self, amount)
    self.gold = self.gold + amount
end
function BotState.prototype.spend(self, amount)
    if self.gold < amount then
        return false
    end
    self.gold = self.gold - amount
    return true
end
return ____exports
