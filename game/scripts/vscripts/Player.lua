local ____lualib = require("lualib_bundle")
local __TS__Class = ____lualib.__TS__Class
local __TS__SetDescriptor = ____lualib.__TS__SetDescriptor
local __TS__ClassExtends = ____lualib.__TS__ClassExtends
local __TS__SourceMapTraceBack = ____lualib.__TS__SourceMapTraceBack
__TS__SourceMapTraceBack(debug.getinfo(1).short_src, {["8"] = 1,["9"] = 1,["10"] = 12,["11"] = 12,["12"] = 12,["13"] = 54,["14"] = 54,["15"] = 54,["16"] = 13,["17"] = 14,["18"] = 15,["19"] = 16,["20"] = 18,["21"] = 19,["22"] = 21,["23"] = 22,["24"] = 23,["25"] = 24,["26"] = 26,["27"] = 28,["28"] = 30,["29"] = 31,["30"] = 33,["31"] = 35,["32"] = 38,["33"] = 40,["34"] = 41,["35"] = 42,["36"] = 43,["37"] = 44,["38"] = 45,["39"] = 47,["40"] = 49,["41"] = 50,["42"] = 52,["43"] = 56,["44"] = 54,["45"] = 57,["46"] = 58,["47"] = 57,["48"] = 60,["49"] = 61,["50"] = 60,["51"] = 63,["52"] = 64,["53"] = 63,["54"] = 68,["55"] = 69,["56"] = 70,["57"] = 72,["58"] = 72,["59"] = 72,["60"] = 73,["61"] = 73,["63"] = 72,["64"] = 72,["65"] = 75,["66"] = 68,["67"] = 80,["68"] = 81,["69"] = 82,["70"] = 80,["71"] = 84,["72"] = 85,["73"] = 84,["74"] = 87,["75"] = 88,["76"] = 88,["77"] = 88,["78"] = 88,["79"] = 88,["80"] = 88,["81"] = 88,["82"] = 89,["83"] = 89,["85"] = 90,["86"] = 87,["87"] = 92,["88"] = 93,["91"] = 94,["92"] = 95,["93"] = 96,["94"] = 92,["95"] = 98,["96"] = 99,["97"] = 99,["99"] = 100,["100"] = 101,["101"] = 98,["106"] = 78,["111"] = 106,["112"] = 106,["113"] = 106,["114"] = 106,["115"] = 116,["116"] = 106,["117"] = 116,["118"] = 116,["119"] = 107,["120"] = 108,["121"] = 110,["122"] = 111,["123"] = 112,["124"] = 113,["125"] = 116,["126"] = 119,["127"] = 120,["128"] = 119,["129"] = 122,["130"] = 123,["131"] = 122,["132"] = 125,["133"] = 126,["134"] = 125,["135"] = 128,["136"] = 129,["137"] = 129,["138"] = 129,["139"] = 129,["140"] = 129,["141"] = 129,["142"] = 129,["143"] = 129,["144"] = 130,["145"] = 131,["146"] = 128,["147"] = 133,["148"] = 134,["149"] = 133,["150"] = 136,["151"] = 137,["152"] = 136,["153"] = 139,["154"] = 139,["155"] = 140,["156"] = 141,["157"] = 140,["158"] = 143,["159"] = 144,["160"] = 144,["162"] = 145,["163"] = 146,["164"] = 143});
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
    self.fell = 0
    self.deadAt = 0
    self.rising = false
    self.vault = 0
    self.bot = false
end
function PlayerState.prototype.name(self)
    return ""
end
function PlayerState.prototype.team(self)
    return PlayerResource:GetTeam(self.id)
end
function PlayerState.prototype.worth(self)
    return PlayerResource:GetNetWorth(self.id) + self.vault
end
function PlayerState.prototype.swapHero(self, name)
    local old = self.unit
    local hero = PlayerResource:ReplaceHeroWith(self.id, name, Config.startGold, 0)
    Timers:CreateTimer(
        0.5,
        function()
            if old ~= nil and not old:IsNull() and old ~= hero then
                UTIL_Remove(old)
            end
        end
    )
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
    local now = math.max(
        0,
        math.min(
            amount,
            Config.goldCap - self:getGold()
        )
    )
    if now > 0 then
        PlayerResource:ModifyGold(self.id, now, true, DOTA_ModifyGold_Unspecified)
    end
    self.vault = self.vault + (amount - now)
end
function PlayerState.prototype.drain(self)
    if self.vault <= 0 or self:getGold() >= Config.goldCap then
        return
    end
    local all = self.vault
    self.vault = 0
    self:giveGold(all)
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
    self.readyAt = 0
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
function BotState.prototype.drain(self)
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
