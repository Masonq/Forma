-- Полная партия на заглушках движка: проверяет логику, не графику.
package.path = "/tmp/ld_test/?.lua;" .. package.path
local N, seed, hard = tonumber(arg[1] or 8), tonumber(arg[2] or 1), tonumber(arg[3] or 1)
math.randomseed(seed)
local now, timers, listeners, uiL, ents, nextEnt = 0, {}, {}, {}, {}, 100
package.loaded["lib.timers"] = true
Timers = { CreateTimer = function(_, a, b) if type(a)=="function" then a,b=0,a end; timers[#timers+1]={t=now+a,f=b} end }
local VM = {}; VM.__index = VM
function Vector(x,y,z) return setmetatable({x=x or 0,y=y or 0,z=z or 0},VM) end
VM.__add=function(a,b) return Vector(a.x+b.x,a.y+b.y,a.z+b.z) end
VM.__sub=function(a,b) return Vector(a.x-b.x,a.y-b.y,a.z-b.z) end
VM.__mul=function(a,b) if type(a)=="number" then a,b=b,a end return Vector(a.x*b,a.y*b,a.z*b) end
function VM:Length2D() return math.sqrt(self.x^2+self.y^2) end
function VM:Normalized() local l=self:Length2D(); if l==0 then return Vector(0,0,0) end return self*(1/l) end
-- перечисления: любое имя -> строка
local enum = setmetatable({}, {__index=function(_,k) return k end})
setmetatable(_G,{__index=function(_,k) if type(k)=="string" and k:match("_FLAG_") then return 1 end if type(k)=="string" and k:match("^[A-Z][A-Z0-9_]+$") then return k end end})
for _,k in ipairs{"CDOTA_Ability_Lua","CDOTA_Item_Lua","CDOTA_Modifier_Lua"} do rawset(_G,k,{}) end
DOTA_MAX_TEAM_PLAYERS=24
function LinkLuaModifier() end
local function kv(path)
  local f=io.open(path); local src=f:read("*a"); f:close(); local i=1
  local function tok() while true do i=src:find("%S",i); if not i then return end; if src:sub(i,i+1)=="//" then i=src:find("\n",i) or #src else break end end
    local c=src:sub(i,i); if c~='"' then i=i+1; return c end; local j=src:find('"',i+1,true); local v=src:sub(i+1,j-1); i=j+1; return v,true end
  local function body() local t={}; while true do local k,q=tok(); if not k or (k=="}" and not q) then return t end; local v,q2=tok(); if v=="{" and not q2 then v=body() end; t[k]=v end end
  tok(); tok(); return body()
end
function LoadKeyValues(p) if p:find("neutral") then return kv("tests/data/neutral_items.txt") end return {npc_dota_hero_base={MovementSpeed="300"},npc_dota_hero_axe={AttributePrimary="DOTA_ATTRIBUTE_STRENGTH",AttributeBaseStrength="25",AttributeStrengthGain="2.8"}} end
function RandomFloat(a,b) return a+math.random()*(b-a) end
function RandomInt(a,b) return math.random(a,b) end
function IsInToolsMode() return true end
function GetGroundPosition(v) return v end
function PrecacheUnitByNameSync() end
HOPS={}
function FindClearSpaceForUnit(u,p) u.pos=p; if p:Length2D()<1800 and u.hero then HOPS[#HOPS+1]={u=u.idx,t=now} end end
function EntIndexToHScript(i) return ents[i] end
function ExecuteOrderFromTable(o) assert(ents[o.UnitIndex]) end
local burned=0
function ApplyDamage(t) burned=burned+1; t.victim.hp=t.victim.hp-t.damage; if t.victim.hp<=0 then KILL(t.victim) end end
function FindUnitsInRadius() local o={}; for _,u in pairs(ents) do if u.name and not u.removed then o[#o+1]=u end end; return o end
function PrecacheItemByNameSync() end
function GetAbilityKeyValuesByName(n) if n=="troll_warlord_battle_trance" then return {} end return {a=1,HasScepterUpgrade="1",AbilityValues={health_bonus="110 170 230",hp={value="0 4"}}} end

rawset(_G,"BOTREAD",0)
local U={}; U.__index=U
function U:HasScepter() return self.sc or false end
function U:HasModifier(n) return n=="modifier_item_aghanims_shard" and self.sh or self.mods[n]~=nil end
for _,k in ipairs{"Interrupt","InterruptMotionControllers","SetRenderColor","SetCustomHealthLabel","SetCustomDeathXP"} do U[k]=function() end end
function U:IsBuilding() return false end
function U:GetClassname() return "unit" end
-- Эффекты способностей: имя, способность, остаток времени.
function U:FindAllModifiers() local o={}; for i,m in ipairs(self.buffs or {}) do o[i]=m end; return o end
function U:Buff(a,left,name) self.buffs=self.buffs or {}; local m={u=self}; function m:GetAbility() return a end; function m:GetName() return name or "modifier_x" end; function m:GetRemainingTime() return left end; function m:Destroy() for i,x in ipairs(self.u.buffs) do if x==self then table.remove(self.u.buffs,i) end end end; self.buffs[#self.buffs+1]=m; return m end
local function ready(o) function o:IsNull() return false end; function o:EndCooldown() self.cold=nil end; function o:RefreshCharges() end; function o:IsChanneling() return self.chan or false end; function o:GetToggleState() return self.on or false end; function o:GetIntrinsicModifierName() return "modifier_own" end; return o end
function U:FindItemInInventory(n) for _,i in ipairs(self.items) do if i==n then return {tome=n,GetCurrentCharges=function() return 1 end} end end end
local function unit(name,hero)
  nextEnt=nextEnt+1
  local u=setmetatable({name=name,hero=hero,hp=600,max=600,pos=Vector(0,0,0),abil={},mods={},lvl=1,points=1,alive=true,idx=nextEnt,items={}},U)
  ents[nextEnt]=u; return u
end
function U:IsNull() return self.removed or false end
function U:IsAlive() return self.alive and not self.removed end
function U:IsRealHero() return self.hero or false end
function U:IsReincarnating() return math.random()<0.05 end
function U:GetPlayerOwnerID() return self.owner end
function U:GetUnitName() return self.name end
function U:GetAbsOrigin() return self.pos end
function U:entindex() return self.idx end
function U:GetHealth() return self.hp end
function U:GetMaxHealth() return self.max end
function U:GetMaxMana() return 100 end
function U:SetMana() end
function U:GetHealthPercent() return self.hp/self.max*100 end
function U:SetHealth(h) assert(h>0,"hp") self.hp=h end
function U:SetBaseMaxHealth(h) self.max=h end
function U:SetMaxHealth(h) self.max=h end
for _,k in ipairs{"SetBaseDamageMin","SetBaseDamageMax","SetPhysicalArmorBaseValue","SetMinimumGoldBounty","SetMaximumGoldBounty","SetDeathXP","SetAcquisitionRange"} do U[k]=function() end end
function U:IsAttacking() return false end
function U:GetAggroTarget() end
function U:GetLevel() return self.lvl end
function U:HeroLevelUp() self.lvl=self.lvl+1; self.points=self.points+1 end
function U:GetAbilityPoints() return self.points end
function U:SetAbilityPoints(n) self.points=n end
function U:RespawnHero() assert(not self.alive); self.alive=true; self.hp=self.max; self.mods.modifier_fountain_invulnerability=true end
function U:GetTeamNumber() return self.team or "DOTA_TEAM_NEUTRALS" end
function U:IsCourier() return false end
function U:IsIllusion() return false end
function U:IsSummoned() return self.summoned or false end
function U:IsDominated() return self.team~=nil end
function U:IsInvulnerable() return false end
function U:IsStunned() return false end
function U:IsSilenced() return false end
function U:AddNewModifier(_,_,n) self.mods[n]=true; return {SetStackCount=function() end} end
function U:GetAbilityCount() return #self.abil end
function U:GetAbilityByIndex(i) return self.abil[i+1] end
function U:HasAbility(n) return self:FindAbilityByName(n)~=nil end
function U:FindAbilityByName(n) for _,a in ipairs(self.abil) do if a.n==n then return a end end end
function U:AddAbility(n) local a={n=n,l=0}; function a:SetHidden(h) self.hid=h end; function a:GetAbilityKeyValues() return {Innate=self.n=="innate_1" and "1" or nil,IsGrantedByScepter=self.n=="own_sc" and "1" or nil,IsGrantedByShard=self.n=="own_sh" and "1" or nil} end; function a:IsFullyCastable() return true end; function a:GetBehaviorInt() return 2 end; function a:entindex() return 1 end; function a:SetLevel(l) self.l=l end; function a:GetLevel() return self.l end; function a:GetAbilityName() return self.n end; function a:GetMaxLevel() return 4 end; function a:GetHeroLevelRequiredToUpgrade() return self.l*2+1 end; function a:IsInAbilityPhase() return false end; local B=({2,4,8,16,20,24,512,4096,-2147483648+16})[math.random(9)]; function a:GetBehaviorInt() return B end; function a:GetAutoCastState() return self.ac end; function a:ToggleAutoCast() self.ac=true end; function a:IsFullyCastable() return math.random()<0.2 end; nextEnt=nextEnt+1; local ix=nextEnt; ents[ix]=ready(a); function a:entindex() return ix end; function a:GetAbilityTargetTeam() return "X" end; self.abil[#self.abil+1]=a; return a end
function U:RemoveAbility(n) for i,a in ipairs(self.abil) do if a.n==n then table.remove(self.abil,i) return end end error("no ability "..n) end
function U:AddItemByName(n)
  if n:match("^item_ld") then self.items[#self.items+1]=n; return end
  self.inv=self.inv or {}; local it=ready({n=n,lvl=1,u=self}); function it:SetLevel(l) self.lvl=l end; function it:GetItemSlot() for k,v in pairs(self.u.inv) do if v==self then return k end end return -1 end
  for k=0,17 do if not self.inv[k] then self.inv[k]=it; return it end end
end
function U:GetItemInSlot(k) return self.inv and self.inv[k] end
function U:RemoveItem(it) if it.tome then for i,x in ipairs(self.items) do if x==it.tome then table.remove(self.items,i); BOTREAD=BOTREAD+1; return end end end; self.inv[it:GetItemSlot()]=nil end
function U:SwapItems(a,b) self.inv[a],self.inv[b]=self.inv[b],self.inv[a] end
function U:SwapAbilities(a,b) local x,y; for i,q in ipairs(self.abil) do if q.n==a then x=i elseif q.n==b then y=i end end; assert(x and y,"swap"); self.abil[x],self.abil[y]=self.abil[y],self.abil[x] end
function U:AddNewModifier(_,_,n) assert(type(n)=="string" and n~=""); local m=self.mods[n] or {}; function m:SetStackCount(c) self.c=c end; self.mods[n]=m; return m end
function U:RemoveModifierByName(n) self.mods[n]=nil end
function U:FindModifierByName(n) local m,u=self.mods[n],self; if type(m)=="table" then function m:GetStackCount() return self.c or 0 end; function m:Destroy() u.mods[n]=nil end; return m end end
function UTIL_Remove(u) u.removed=true end
function PrecacheUnitByNameAsync(n,cb) assert(n and n:match("^npc_dota_hero_")); timers[#timers+1]={t=now+0.5,f=cb} end
function CreateUnitByName(n,p) local h=n:match("^npc_dota_hero_")~=nil; local u=unit(n,h); u.pos=p; if h then u:AddAbility("own_1") end return u end
DOTA_ABILITY_BEHAVIOR_PASSIVE,DOTA_ABILITY_BEHAVIOR_NO_TARGET,DOTA_ABILITY_BEHAVIOR_UNIT_TARGET,DOTA_ABILITY_BEHAVIOR_POINT,DOTA_ABILITY_BEHAVIOR_TOGGLE,DOTA_ABILITY_BEHAVIOR_AUTOCAST=2,4,8,16,512,4096
ProjectileManager={ProjectileDodge=function() end}
function SpawnDOTAShopTriggerRadiusApproximate() return {SetShopType=function() end} end
function GetItemCost(n) return 2000 end
function U:Stop() end
function U:IsInvulnerable() return false end
function U:CanEntityBeSeenByMyTeam() return true end
function U:IsChanneling() return false end
function U:IsStunned() return false end
function U:GetNumItemsInInventory() return #self.items end
function U:HasItemInInventory(n) for _,i in ipairs(self.items) do if i==n then return true end end return false end
function U:UpgradeAbility(a) assert(self.points>0); self.points=self.points-1; a.l=a.l+1 end
Entities={FindByName=function() end,FindAllByClassname=function() return {} end}
GridNav={DestroyTreesAroundPoint=function() end,RegrowAllTrees=function() end}
local gold,heroes={}, {}
for i=0,N-1 do gold[i]=600; heroes[i]=unit("npc_dota_hero_sven",true); heroes[i].owner=i end
PlayerResource=setmetatable({},{__index=function() return function() end end})
function PlayerResource:IsValidPlayer(i) return i<N end
function PlayerResource:GetSelectedHeroEntity(i) return heroes[i] end
function PlayerResource:GetGold(i) return gold[i] end
function PlayerResource:GetNetWorth(i) return gold[i] end
function PlayerResource:ModifyGold(i,a) assert(a>=0 and a==math.floor(a),"gold "..a); gold[i]=gold[i]+a; assert(gold[i]<=99999,"gold over the cap") end
function PlayerResource:SpendGold(i,a) gold[i]=gold[i]-a; assert(gold[i]>=0,"negative gold") end
function PlayerResource:GetPlayer(i) return {i=i} end
function PlayerResource:GetConnectionState() return "DOTA_CONNECTION_STATE_CONNECTED" end
function PlayerResource:GetTeam(i) return i end
function PlayerResource:ReplaceHeroWith(i,n) local h=unit(n,true); h.owner=i; h:AddAbility("own_1"); h:AddAbility("innate_1"); h:AddAbility("own_sc"); h:AddAbility("own_sh"); h.sc=math.random()<0.5; h.sh=math.random()<0.5; h:AddAbility("special_bonus_x"); heroes[i]=h; return h end
local nt={}
local SENT={}; local sends=0
CustomNetTables={SetTableValue=function(_,t,k,v) sends=sends+1; SENT[t]=(SENT[t] or 0)+1; nt[t]=nt[t] or {}; nt[t][k]=v end}
CustomGameEventManager={RegisterListener=function(_,n,f) uiL[n]=f end,Send_ServerToPlayer=function() end,Send_ServerToAllClients=function() end}
function ListenToGameEvent(n,f) listeners[n]=f end
local mode=setmetatable({},{__index=function() return function() end end})
local DF,MF
mode.SetDamageFilter=function(_,f,c) DF=function(e) return f(c,e) end end
mode.SetModifierGainedFilter=function(_,f,c) MF=function(e) return f(c,e) end end
local state,winner="DOTA_GAMERULES_STATE_GAME_IN_PROGRESS",nil
GameRules=setmetatable({GetGameModeEntity=function() return mode end,GetGameTime=function() return now end,State_Get=function() return state end,SetGameWinner=function(_,t) winner=t end},{__index=function(t,k) if k=="Addon" then return nil end return function() end end})
require("addon_game_mode"); require("items.item_ld_tomes"); require("items.item_ld_gear")
Activate()
listeners["game_rules_state_change"]()
local g=GameRules.Addon
local HUM=N; if N==1 then N=8 end; assert(g and #g.players==N,"players "..#g.players)
-- Время от времени внутри хода случается ошибка: матч обязан идти дальше.
do local tb=g.ThinkBot; g.ThinkBot=function(...) if math.random()<0.002 then error("проверка бота") end; return tb(...) end
  local tt=g.ThinkBots; g.ThinkBots=function(...) if math.random()<0.002 then error("проверка хода") end; return tt(...) end end
local function pick(p,i) local n=p.choice.options[i+1]; uiL["ld_choose"](nil,{PlayerID=p.id,index=i,name=n}); if p.choice and p.choice.options[i+1]~=n then local b=table.concat(p.choice.options,","); local c=#p.abilities; uiL["ld_choose"](nil,{PlayerID=p.id,index=i,name=n}); assert(p.choice and table.concat(p.choice.options,",")==b and #p.abilities==c,"double click took from the next list") end end
local function ui(n,id,e) e=e or {}; e.PlayerID=id; uiL[n](nil,e) end
local function kill(u) if not u:IsAlive() then return end; listeners["entity_hurt"]({entindex_killed=u.idx,entindex_attacker=g.players[1].unit and g.players[1].unit.idx,damage=50.5}); u.alive=false; u.hp=0; listeners["entity_killed"]({entindex_killed=u.idx}) end
KILL=kill
local tamed,vanished,stuck=0,0,0
local stat={duels=0,bets=0,tomes=0,over=0}; local bosses,seenBoss={},0; local peak=0; local deaths={}; local fail=g.FailRound; g.FailRound=function(self,p) deaths[p.id]=(deaths[p.id] or 0)+1; return fail(self,p) end; local seenDuel; local maxRound=0
local skill={}; for i=0,N-1 do skill[i]=0.6+math.random()*0.5 end
-- Отдельные правила: каждое проверяется один раз, когда матч дошёл до нужного места.
local did={}
function CASES()
  local R=require("logic.rules"); local me=g.players[1]
  local function once(k,ok,f) if ok and not did[k] then did[k]=true; f() end end
  once("burn",true,function() local hp,t=1,115; while hp>0 do t=t+1; hp=math.min(1,hp+0.10-R.burnShare(nil,t)); assert(t<140,"10% regen survives") end; assert(t>=130,"burns too fast "..t)
    hp,t=1,115; while hp>0 do t=t+1; hp=math.min(1,hp+0.50-R.burnShare(nil,t)); assert(t<180,"50% regen survives") end; assert(R.burnShare(nil,115)==0 and R.burnShare(nil,110)==0)
    for r=1,400 do assert(R.creepStats(nil,r,true).health<=2e9 and R.creepStats(nil,r,false).health<=2e9,"hp overflow") end
    local b,c=R.creepStats(nil,40,true),R.creepStats(nil,40,false); assert(b.health>c.health*c.count*1.5,"weak Roshan") end)
  once("ready",g.phase=="prep" and g.round>=4 and now<g.endsAt-13 and not me.ready and me.choice==nil,function()
    local e=g.endsAt; ui("ld_ready",me.id); assert(g.endsAt==e,"one press started the fight"); for _,p in ipairs(g.players) do p.ready=true end
    g:CheckReady(now); assert(g.endsAt==now+3,"everyone ready"); ui("ld_ready",me.id); assert(g.endsAt==e,"end time not restored"); for _,p in ipairs(g.players) do p.ready=false end end)
  local d=g.duel
  once("duel",g.phase=="fight" and d and not d.over and #g.players[1].creeps>=0 and d.a~=me and d.b~=me,function()
    for i,p in ipairs(g.players) do if p.unit then p.unit.team0=p.unit.GetTeamNumber; p.unit.GetTeamNumber=function() return 50+i end end end
    local a,b=d.a.unit,d.b.unit; local function hit(v,by) local x=DF{entindex_victim_const=v.idx,entindex_attacker_const=by.idx,damage=1}; assert(x==MF{entindex_parent_const=v.idx,entindex_caster_const=by.idx,name_const="x"}); return x end
    assert(not hit(a,me.unit) and not hit(b,me.unit),"outsider hits the duel"); assert(hit(a,b) and hit(b,a) and hit(a,a),"duelists cannot fight"); assert(hit(me.unit,a),"duel closed outwards too")
    if me.creeps[1] then assert(hit(me.creeps[1],me.unit) and hit(me.unit,me.creeps[1])) end
    for _,p in ipairs(g.players) do if p.unit then p.unit.GetTeamNumber=nil end end
    local won; local e=g.EndDuel; g.EndDuel=function(_,w) won=w end; local h1,h2=a.hp,b.hp; a.hp,b.hp=a.max*0.501,b.max*0.504; g:DuelTimeout(d.a,d.b); a.hp,b.hp=h1,h2; g.EndDuel=e; assert(won==d.b,"duel tie by rounding") end)
  once("tome",g.phase=="fight" and me.alive and #me.abilities==5 and me.choice==nil,function() local h=me.unit
    for _,n in ipairs(me.abilities) do h:FindAbilityByName(n).IsInAbilityPhase=function() return true end end
    assert(not g:UseTome(me.id,"random") and #me.abilities==5,"tome took an ability mid cast")
    local free=me.abilities[3]; h:FindAbilityByName(free).IsInAbilityPhase=function() return false end; h:FindAbilityByName(free).on=true; assert(not g:UseTome(me.id,"random"),"toggled"); h:FindAbilityByName(free).on=false
    h:FindAbilityByName(free).GetBehaviorInt=function() return 4 end
    local eff=h:Buff(h:FindAbilityByName(free),5); assert(not g:UseTome(me.id,"random"),"effect still on the hero"); eff:Destroy(); h:Buff(h:FindAbilityByName(free),-1,"modifier_own")
    assert(g:UseTome(me.id,"random") and #me.abilities==4,"free ability"); assert(not h:HasAbility(free) and #h.buffs==0,"effects stay after removal")
    assert(not g:UseTome(me.id,"chosen"),"busy with another choice"); for _,n in ipairs(me.abilities) do h:FindAbilityByName(n).IsInAbilityPhase=function() return false end end end)
  once("cool",g.phase=="prep" and g.round==2 and me.unit,function() me.unit.abil[1].cold=true; me.atHub=false; local n=#HOPS; g:ToHub(me); HOPS[#HOPS]=nil; assert(not me.unit.abil[1].cold,"cooldowns not reset") end)
  if me.alive and me.unit and me.hero~="" and me.unit:GetUnitName()==me.hero and me.shownAegis==me.aegis and me.shownOn==me.unit and now>me.shownAt then local m=me.unit.mods.modifier_ld_aegis; assert((m and m.c or 0)==math.max(0,me.aegis),"aegis buff"); did.aegis=true end; if me.shownAegis~=me.aegis or me.shownOn~=me.unit then me.shownAegis,me.shownOn,me.shownAt=me.aegis,me.unit,now+0.5 end
  once("seer",g.phase=="fight" and g.round>=10 and #me.creeps>4,function() local n=0; for _,u in ipairs(me.creeps) do if u.mods.modifier_ld_seer then n=n+1 end end; assert(n>0 and n<=2,"seers "..n) end)
end
for step=1,400000 do
  now=now+0.25
  local due={}; for i=#timers,1,-1 do if timers[i].t<=now then due[#due+1]=table.remove(timers,i) end end
  for _,t in ipairs(due) do local r=t.f(); if type(r)=="number" then timers[#timers+1]={t=now+r,f=t.f} end end
  if g.phase=="over" then break end
  if HUM==1 then CASES() end
  maxRound=math.max(maxRound,g.round)
  for _,p in ipairs(g.players) do
    if p.id<100 then if g.phase=="prep" and p.alive and math.random()<0.01 then ui("ld_ready",p.id) end
    if p.choice and math.random()<0.5 then
      if p.choice.kind=="hero" and p.choice.reroll and math.random()<0.5 then ui("ld_reroll",p.id) end
      if p.choice.kind=="ban" then
        local P=require("logic.pool"); ui("ld_choose",p.id,{index=0}); assert(p.choice)
        ui("ld_ban",p.id,{name="мусор"}); ui("ld_ban",p.id,{name=P.HERO_POOL[math.random(#P.HERO_POOL)]}); ui("ld_ban",p.id,{name=P.ABILITY_POOL[math.random(#P.ABILITY_POOL)]})
      else
        if p.choice.kind=="ability" then local P=require("logic.pool"); local own=0; for _,a in ipairs(P.ABILITY_POOL) do if P.ownerHero(nil,a)==p.hero then own=own+1 end end
          if own>8 then assert(P.ownerHero(nil,p.choice.options[1])==p.hero) end; assert(#p.choice.options==10) end
        if p.choice.kind=="ability" and math.random()<0.3 then
          local offered,n={},#p.abilities; for _,a in ipairs(p.choice.options) do offered[a]=true end
          local o=table.concat(p.choice.options,","); ui("ld_discard",p.id,{options=o}); assert(#p.abilities==n+1,"discard count"); ui("ld_discard",p.id,{options=o}); assert(#p.abilities==n+1,"discard twice"); assert(not offered[p.abilities[n+1]],"discard gave offered"); stat.discards=(stat.discards or 0)+1
          for i=1,n do assert(p.abilities[i]~=p.abilities[n+1],"discard dup") end
        elseif p.choice.kind~="ability" then
          local k,n=p.choice.kind,#p.abilities; ui("ld_discard",p.id); assert(p.choice and p.choice.kind==k and #p.abilities==n,"discard wrong window")
          pick(p,math.random(0,#p.choice.options-1))
        else pick(p,math.random(0,#p.choice.options-1)) end
      end
    end
    if math.random()<0.03 then ui("ld_swap",p.id,{a=math.random(-1,6),b=math.random(-1,6)}) end
    if math.random()<0.02 then ui("ld_choose",p.id,{index=99}); ui("ld_bet",p.id,{target=p.id,amount=-50}) end
    if g.phase=="prep" and p.alive then
      if g.betsOpen and p.bet==0 and p~=g.duel.a and p~=g.duel.b and math.random()<0.1 then local was=p.bet; local before=p:getGold(); ui("ld_bet",p.id,{target=math.random()<0.5 and g.duel.a.id or g.duel.b.id,amount=1e9}); if p.bet>0 then stat.bets=stat.bets+1; assert(p.bet==math.floor(before/2),"bet cap"); local on,bet=p.betOn,p.bet
        ui("ld_bet",p.id,{target=on,amount=500}); assert(p.bet==bet,"bet over half")
        ui("ld_bet",p.id,{target=-1,amount=0}); assert(p.bet==0 and p:getGold()==before,"bet refund")
        ui("ld_bet",p.id,{target=on,amount=10}); ui("ld_bet",p.id,{target=on,amount=10}); assert(before<40 or p.bet==20,"bet top-up")
        local other=on==g.duel.a.id and g.duel.b.id or g.duel.a.id; bet=p.bet; ui("ld_bet",p.id,{target=other,amount=10}); assert(p.bet==bet and p.betOn==on or before<4,"bet both sides")
      end end
      if math.random()<0.004 then p.unit:AddItemByName("item_ld_tome_random") end
      if p.id<100 and #p.unit.items>0 then local it=table.remove(p.unit.items); local k=it:match("tome_(%w+)$"); if k then if g:UseTome(p.id,k) then stat.tomes=stat.tomes+1 end end end
    end
    end
    peak=math.max(peak,p:getGold())
    assert(#p.abilities<=p.slots,"too many abilities")
  end
  for _,p in ipairs(g.players) do if g.phase=="fight" and p.alive and p.unit and p.unit.mods.modifier_fountain_invulnerability then p.stuck=(p.stuck or 0)+1; assert(p.stuck<20,"immortal after aegis") else p.stuck=0 end end
  for _,p in ipairs(g.players) do assert(p.alive or g.phase~="prep" or p.bet==0,"ghost bet") end
  if g.phase=="prep" then for _,p in ipairs(g.players) do local r=g.round; local want=r<=2 and 2 or r<=5 and 3 or r<=8 and 4 or 5; if p.alive then assert(p.granted==want,"ability schedule round "..r.." got "..p.granted) end end end
  if g.phase=="prep" and now>g.endsAt-10 and g.round>1 then for _,p in ipairs(g.players) do if p.alive then assert(p.unit.pos:Length2D()<900,"not in hub") end end end
  if g.phase=="prep" then for _,u in pairs(ents) do assert(not u.name or u.removed or not u.name:match("^npc_ld_"),"creep left on the map") end end
  if g.phase=="fight" then
    if g.round~=seenBoss then for _,p in ipairs(g.players) do if p.creeps[1] and p.creeps[1].name=="npc_ld_boss" then seenBoss=g.round; bosses[#bosses+1]=g.round; assert(#p.creeps==1); break end end end
    if g.duel and g.duel~=seenDuel then seenDuel=g.duel; stat.duels=stat.duels+1; g.duel.long=math.random()<0.3 end
    for _,p in ipairs(g.players) do if p.alive and not p.done then
      local h=p.unit
      if g.duel and not g.duel.over and (p==g.duel.a or p==g.duel.b) then
        if not g.duel.long and math.random()<0.02 then kill(h) end
        if g.duel.long and now-g.fightStart>49 then stat.over=stat.over+1 end
      elseif #p.creeps>0 then
        local z=math.random(); if p.lazy==nil then p.lazy={} end; if p.lazy[g.round]==nil then p.lazy[g.round]=math.random()<0.01 end
        if p.lazy[g.round] then stuck=stuck+1 elseif z<0.02 then p.creeps[1].team="X"; tamed=tamed+1 elseif z<0.03 then p.creeps[1].removed=true; vanished=vanished+1 elseif z<0.27 then kill(p.creeps[1]) end
        if math.random()<0.0007*hard*g.round/skill[p.id>=100 and p.id-99 or p.id] then kill(h) end
      end end end
    assert(now-g.fightStart<600,"round stuck "..g.round)
  end
  if step==400000 then error("game never ended, phase "..g.phase.." round "..g.round) end
end
if HUM==1 then for _,k in ipairs{"burn","ready","duel","tome","cool","seer","aegis"} do assert(did[k] or maxRound<11,"case not reached: "..k) end; print("правила проверены") end
if N>1 then assert(g.phase=="over" and g.winner>=0,"no winner") end; do local s={}; for _,p in ipairs(g.players) do assert(not s[p.hero],"same hero"); s[p.hero]=true end end
local places={}; for _,p in ipairs(g.players) do places[#places+1]=p.place; local h=p.unit; local c=0; for _,a in ipairs(h.abil) do assert(a.n~="own_1","own ability left"); end; for _,n in ipairs(p.abilities) do assert(h:HasAbility(n),"missing "..n) end end
for _,p in ipairs(g.players) do if p.id<100 and maxRound>2 then local u=p.unit; for _,a in ipairs(u.abil) do if a.n=="own_sc" then assert((a.l==1)==u.sc,"scepter grant") elseif a.n=="own_sh" then assert((a.l==1)==u.sh,"shard grant") end end end end
for i=0,8 do assert(not (nt.ld_pool[tostring(i)] and nt.ld_pool[tostring(i)].names:find("battle_trance")),"dead ability offered") end
for _,p in ipairs(g.players) do local u=p.unit; local n=u.points; for _,a in ipairs(u.abil) do if not a.n:match("^own_") and not a.n:match("^innate") and not a.n:match("^special") and not a.n:match("_stop$") and not a.n:match("_cancel$") and (a.n=="oracle_fortunes_end" or not a.n:match("_end$")) and not a.n:match("_release$") and not a.n:match("launch_snowball") and not a.n:match("return_chakram") and not a.n:match("application_damage") then n=n+a.l end end; assert(n==u.lvl,"ability points "..n.." at level "..u.lvl.." "..(function() local o={} for _,a in ipairs(u.abil) do o[#o+1]=a.n..a.l end return table.concat(o," ") end)()) end
do local last={}; for _,x in ipairs(HOPS) do assert(not last[x.u] or x.t-last[x.u]>5,"hero moved to the plaza twice"); last[x.u]=x.t end; assert(#HOPS>8) end
local crafted=0
for _,p in ipairs(g.players) do crafted=crafted+p.crafts; assert(p.crafts<=5); if p.crafts>0 then local a,b=p.unit:GetItemInSlot(16),p.unit:GetItemInSlot(17); assert(a and b,"neutral slots"); assert(b.n:match("enhancement") and not a.n:match("enhancement"),"neutral order")
  for k,v in pairs(p.unit.inv) do assert(k>=16 or not v.n:match("enhancement"),"stray charm") end end end
if maxRound>5 then assert(crafted>0,"no crafts") end
table.sort(places)
if N>1 then for i,v in ipairs(places) do assert(v==i,"places "..table.concat(places,",")) end end
assert(peak<5000000,"gold explosion "..peak)
for _,p in ipairs(g.players) do if not p.alive and (HUM>1 or p.id<100) then assert(deaths[p.id]==3,"deaths "..tostring(deaths[p.id])) end end
print("bot tomes",BOTREAD,"sends",sends,"per sec",math.floor(sends/now*10)/10); print("tamed",tamed,"vanished",vanished,"burned",burned); print(string.format("ok N=%d seed=%d rounds=%d time=%dmin duels=%d bets=%d tomes=%d places=%s bosses=%s peakgold=%d",N,seed,maxRound,now/60,stat.duels,stat.bets,stat.tomes,table.concat(places,","),table.concat(bosses,","),peak))
assert(maxRound<40 or bosses[1]==40,"first boss"); for i,b in ipairs(bosses) do assert(math.floor(b/10)==3+i,"boss on round "..b) end
assert(N<3 or stat.duels>=maxRound/3-1,"too few duels")
if N>4 then assert(#g.bannedHeroes>0 and #g.bannedAbilities>0) end
if HUM==1 then local pool=require("logic.pool"); for _,a in ipairs(pool.ABILITY_POOL) do assert(pool.ownerHero(nil,a),"no owner "..a) end
  assert(pool.ownerHero(nil,"sandking_epicenter")=="npc_dota_hero_sand_king" and pool.ownerHero(nil,"abyssal_underlord_firestorm")=="npc_dota_hero_abyssal_underlord"); print("pool ok "..#pool.ABILITY_POOL) end
