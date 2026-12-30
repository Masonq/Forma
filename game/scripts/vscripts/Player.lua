local ____lualib = require("lualib_bundle")
local __TS__Class = ____lualib.__TS__Class
local __TS__SetDescriptor = ____lualib.__TS__SetDescriptor
local __TS__ClassExtends = ____lualib.__TS__ClassExtends
local __TS__SourceMapTraceBack = ____lualib.__TS__SourceMapTraceBack
__TS__SourceMapTraceBack(debug.getinfo(1).short_src, {["8"] = 1,["9"] = 1,["10"] = 12,["11"] = 12,["12"] = 12,["13"] = 47,["14"] = 47,["15"] = 47,["16"] = 13,["17"] = 14,["18"] = 15,["19"] = 16,["20"] = 18,["21"] = 19,["22"] = 21,["23"] = 22,["24"] = 23,["25"] = 24,["26"] = 26,["27"] = 28,["28"] = 30,["29"] = 31,["30"] = 33,["31"] = 35,["32"] = 38,["33"] = 40,["34"] = 41,["35"] = 42,["36"] = 43,["37"] = 44,["38"] = 45,["39"] = 49,["40"] = 47,["41"] = 50,["42"] = 51,["43"] = 50,["44"] = 53,["45"] = 54,["46"] = 53,["47"] = 56,["48"] = 57,["49"] = 56,["50"] = 61,["51"] = 62,["52"] = 63,["53"] = 64,["54"] = 64,["56"] = 65,["57"] = 61,["58"] = 70,["59"] = 71,["60"] = 72,["61"] = 70,["62"] = 74,["63"] = 75,["64"] = 74,["65"] = 77,["66"] = 78,["67"] = 77,["68"] = 80,["69"] = 81,["70"] = 81,["72"] = 82,["73"] = 83,["74"] = 80,["79"] = 68,["84"] = 88,["85"] = 88,["86"] = 88,["87"] = 88,["88"] = 97,["89"] = 88,["90"] = 97,["91"] = 97,["92"] = 89,["93"] = 90,["94"] = 92,["95"] = 93,["96"] = 94,["97"] = 97,["98"] = 100,["99"] = 101,["100"] = 100,["101"] = 103,["102"] = 104,["103"] = 103,["104"] = 106,["105"] = 107,["106"] = 106,["107"] = 109,["108"] = 110,["109"] = 110,["110"] = 110,["111"] = 110,["112"] = 110,["113"] = 110,["114"] = 110,["115"] = 110,["116"] = 111,["117"] = 112,["118"] = 109,["119"] = 114,["120"] = 115,["121"] = 114,["122"] = 117,["123"] = 118,["124"] = 117,["125"] = 120,["126"] = 121,["127"] = 120,["128"] = 123,["129"] = 124,["130"] = 124,["132"] = 125,["133"] = 126,["134"] = 123});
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
