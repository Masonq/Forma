import { arenaCenter, clearMap, hubCenter, hubSpot, leash, ownMap, placeShops, ARENA_HALF, HUB_HALF } from "./Arenas";
import { botBet, botFight, botLearn, BOT_NAMES, botPickDelay, botPrepare } from "./Bots";
import { reloadable } from "./lib/tstl-utils";
import { Config } from "./logic/config";
import { charmLevel, NeutralTier, readTiers, rollArtifacts, rollCharms } from "./logic/neutral";
import { ABILITY_POOL, HERO_POOL, LINKED, OWN_EXTRA, ownerHero } from "./logic/pool";
import {
    Bet, catchUpTomes, clampBet, clearGold, creepStats, duelGold, duelistStake, isDuelRound, nextBossRound, pickDuelists, picksUnlocked, prepTime, sample, settleBets,
} from "./logic/rules";
import { ALL_WAVES, BOSS_WAVE, rollWaves, Wave } from "./logic/waves";
import { modifier_ld_enrage, modifier_ld_rest } from "./modifiers/modifier_ld";
import { BotState, PlayerState } from "./Player";

declare global {
    interface CDOTAGameRules {
        Addon: GameMode;
    }
}

const TEAMS = [
    DotaTeam.GOODGUYS, DotaTeam.BADGUYS, DotaTeam.CUSTOM_1, DotaTeam.CUSTOM_2,
    DotaTeam.CUSTOM_3, DotaTeam.CUSTOM_4, DotaTeam.CUSTOM_5, DotaTeam.CUSTOM_6,
];
/** Герой-заготовка, пока игрок не выбрал своего. */
const DUMMY = "npc_dota_hero_wisp";
const rnd = () => RandomFloat(0, 0.999999);

const mark = (kv: object | undefined, key: string) => tostring((kv as Record<string, unknown> | undefined)?.[key] ?? "") === "1";
/** Что остаётся у героя от него самого: таланты, врождённая и то, что открывают посох и осколок. */
const keepOwn = (a: CDOTABaseAbility) => {
    const kv = a.GetAbilityKeyValues();
    return a.GetAbilityName().startsWith("special_bonus") || mark(kv, "Innate") || mark(kv, "IsGrantedByScepter") || mark(kv, "IsGrantedByShard") || OWN_EXTRA.includes(a.GetAbilityName());
};
const flag = (behavior: number, bit: number) => Math.floor(behavior / bit) % 2 === 1;

@reloadable
export class GameMode {
    players: PlayerState[] = [];
    phase: GamePhase = "ban";
    round = 0;
    endsAt = 0;
    fightStart = 0;
    duel?: { a: PlayerState; b: PlayerState; over: boolean };
    betsOpen = false;
    private pool: string[] = ABILITY_POOL;
    private tiers: NeutralTier[] = [];
    private attrs: Record<string, string> = {};
    /** Сколько игроков уже закончили волну в этом раунде. */
    private cleared = 0;
    bannedHeroes: string[] = [];
    bannedAbilities: string[] = [];
    nextBoss = Config.firstBossRound;
    winner = -1;
    solo = false;
    private waves: Wave[] = [];
    started = false;
    nextOrder = 0;
    nextDamage = 0;
    /** Кто выиграл дуэль этого раунда. */
    duelWin = -1;

    static Precache(this: void, context: CScriptPrecacheContext) {
        PrecacheUnitByNameSync(DUMMY, context);
        for (const w of [...ALL_WAVES, BOSS_WAVE]) {
            PrecacheUnitByNameSync(w.unit, context);
            // Умения крипы получают на ходу, их эффекты надо подгрузить отдельно.
            for (const a of w.abilities) PrecacheItemByNameSync(a, context);
        }
    }
    static Activate(this: void) {
        GameRules.Addon = new GameMode();
    }

    constructor() {
        this.configure();
        ListenToGameEvent("game_rules_state_change", () => this.OnStateChange(), undefined);
        ListenToGameEvent("entity_killed", e => this.OnKilled(e), undefined);
        CustomGameEventManager.RegisterListener("ld_choose", (_, e) => this.Choose(e.PlayerID, e.index));
        CustomGameEventManager.RegisterListener("ld_ban", (_, e) => this.Ban(e.PlayerID, e.name));
        CustomGameEventManager.RegisterListener("ld_swap", (_, e) => this.Swap(e.PlayerID, e.a, e.b));
        CustomGameEventManager.RegisterListener("ld_reroll", (_, e) => this.Reroll(e.PlayerID));
        CustomGameEventManager.RegisterListener("ld_bet", (_, e) => this.PlaceBet(e.PlayerID, e.target as PlayerID, e.amount));
        CustomGameEventManager.RegisterListener("ld_ready", (_, e) => this.Ready(e.PlayerID));
        ListenToGameEvent("entity_hurt", e => this.OnHurt(e), undefined);
    }

    private configure() {
        for (const t of TEAMS) GameRules.SetCustomGameTeamMaxPlayers(t, 1);
        const mode = GameRules.GetGameModeEntity();
        mode.SetCustomGameForceHero(DUMMY);
        mode.SetBuybackEnabled(false);
        mode.SetUseCustomHeroLevels(true);
        const xp: Record<number, number> = {};
        for (let i = 1; i <= Config.maxHeroLevel; i++) xp[i] = (i - 1) * 100;
        mode.SetCustomXPRequiredToReachNextLevel(xp);
        mode.SetFreeCourierModeEnabled(false);
        mode.SetDaynightCycleDisabled(true);
        mode.SetFogOfWarDisabled(true);
        GameRules.SetUseUniversalShopMode(true);
        GameRules.SetSameHeroSelectionEnabled(true);
        GameRules.SetHeroSelectionTime(0);
        GameRules.SetStrategyTime(0);
        GameRules.SetShowcaseTime(0);
        GameRules.SetPreGameTime(5);
        GameRules.SetPostGameTime(60);
        GameRules.SetGoldPerTick(0);
        GameRules.SetStartingGold(Config.startGold);
        GameRules.SetHeroRespawnEnabled(false);
    }

    OnStateChange() {
        const s = GameRules.State_Get();
        if (s === GameState.CUSTOM_GAME_SETUP && IsInToolsMode()) {
            Timers.CreateTimer(1, () => GameRules.FinishCustomGameSetup());
        }
        if (s === GameState.PRE_GAME) {
            clearMap();
            placeShops();
            GameRules.SetTimeOfDay(0.4);
        }
        if (s === GameState.GAME_IN_PROGRESS && !this.started) this.Start();
    }
    Reload() {}

    // ---------- Начало игры ----------
    Start() {
        this.started = true;
        for (let i = 0; i < DOTA_MAX_TEAM_PLAYERS; i++) {
            const id = i as PlayerID;
            if (PlayerResource.IsValidPlayer(id) && this.players.length < Config.maxPlayers) {
                this.players.push(new PlayerState(id, this.players.length));
            }
        }
        if (Config.botsWhenAlone && this.players.length === 1) this.AddBots();
        this.solo = this.players.length < 2;
        // Способности, которых в этой версии Доты уже нет, не предлагаем.
        const real = ABILITY_POOL.filter(n => {
            const kv = GetAbilityKeyValuesByName(n) as Record<string, unknown> | undefined;
            return kv !== undefined && next(kv as never)[0] !== undefined;
        });
        if (real.length > 200) this.pool = real;
        for (const t of TEAMS) GameRules.SetItemStockCount(1, t, "item_aghanims_shard", -1 as PlayerID);
        // Полный список способностей в одну сетевую таблицу не влезает, отдаём кусками.
        // Цифра рядом с именем: 1 — усиливает посох, 2 — осколок, 3 — оба.
        const ups = (n: string) => {
            const kv = GetAbilityKeyValuesByName(n);
            return (mark(kv, "HasScepterUpgrade") ? 1 : 0) + (mark(kv, "HasShardUpgrade") ? 2 : 0);
        };
        for (let i = 0; i * 50 < this.pool.length; i++) {
            const part = this.pool.slice(i * 50, i * 50 + 50);
            CustomNetTables.SetTableValue("ld_pool", tostring(i), { names: part.join(","), ups: part.map(ups).join("") });
        }
        this.ShareHeroes();
        for (const p of this.players) this.Ask(p, "ban");
        this.SetPhase("ban", Config.banTime);
        Timers.CreateTimer(() => {
            this.Think();
            return this.phase === "over" ? undefined : 0.25;
        });
    }

    /** Характеристики героев для окон банов и выбора: берём из файлов самой Доты. */
    private ShareHeroes() {
        const all = LoadKeyValues("scripts/npc/npc_heroes.txt") as Record<string, Record<string, string | number>> | undefined;
        this.tiers = readTiers(LoadKeyValues("scripts/npc/neutral_items.txt") as Record<string, any> | undefined);
        const base = all?.["npc_dota_hero_base"];
        for (const name of HERO_POOL) {
            // В новых версиях у каждого героя свой файл; если общий его не подтянул, читаем напрямую.
            const h = all?.[name] ?? (LoadKeyValues("scripts/npc/heroes/" + name + ".txt") as typeof all)?.[name];
            const n = (key: string) => tonumber(h?.[key] ?? base?.[key] ?? 0) ?? 0;
            const attr = tostring(h?.["AttributePrimary"] ?? "");
            this.attrs[name] = attr.includes("STRENGTH") ? "strength" : attr.includes("AGILITY") ? "agility" : attr.includes("INTELLECT") ? "intelligence" : "all";
            const [str, agi, int] = [n("AttributeBaseStrength"), n("AttributeBaseAgility"), n("AttributeBaseIntelligence")];
            const main = this.attrs[name];
            // Универсальным героям урон дают урон все три атрибута, но с понижением.
            const bonus = main === "strength" ? str : main === "agility" ? agi : main === "intelligence" ? int : (str + agi + int) * 0.45;
            const round = (v: number) => Math.floor(v * 10 + 0.5) / 10;
            CustomNetTables.SetTableValue("ld_heroes", name, {
                damage: Math.floor((n("AttackDamageMin") + n("AttackDamageMax")) / 2 + bonus), armor: round(n("ArmorPhysical") + agi / 6),
                rate: round(n("AttackRate")), haste: Math.floor((n("BaseAttackSpeed") || 100) + agi),
                hp: Math.floor((n("StatusHealth") || 120) + str * 22), hpRegen: round(n("StatusHealthRegen") + str * 0.1),
                mp: Math.floor((n("StatusMana") || 75) + int * 12), mpRegen: round(n("StatusManaRegen") + int * 0.05),
                attr: this.attrs[name],
                str: n("AttributeBaseStrength"), strUp: n("AttributeStrengthGain"), agi: n("AttributeBaseAgility"), agiUp: n("AttributeAgilityGain"),
                int: n("AttributeBaseIntelligence"), intUp: n("AttributeIntelligenceGain"), speed: n("MovementSpeed"), range: n("AttackRange"),
            });
        }
    }
    /** Каждый запрещает одного героя и одну способность, в любом порядке. */
    Ban(id: PlayerID, name: string) {
        const p = this.Get(id);
        if (p === undefined || p.choice?.kind !== "ban") return;
        if (HERO_POOL.includes(name)) {
            if (p.banHero !== "" || this.bannedHeroes.includes(name)) return;
            p.banHero = name;
            this.bannedHeroes.push(name);
        } else if (this.pool.includes(name)) {
            if (p.banAbility !== "" || this.bannedAbilities.includes(name)) return;
            p.banAbility = name;
            this.bannedAbilities.push(name);
        } else return;
        if (p.banHero !== "" && p.banAbility !== "") p.choice = undefined;
        this.SyncChoice(p);
        this.Sync();
    }

    private AddBots() {
        const busy = this.players.map(p => p.team());
        const free = TEAMS.filter(t => !busy.includes(t));
        for (let i = 0; this.players.length < Config.maxPlayers; i++) {
            // Номера с сотни: с живыми игроками не пересекаются.
            this.players.push(new BotState((100 + i) as PlayerID, this.players.length, BOT_NAMES[i], free[i]));
        }
    }
    Bots(): BotState[] {
        return this.players.filter(p => p.bot && p.alive) as BotState[];
    }
    private ThinkBots(now: number) {
        for (const p of this.Bots()) {
            if (p.choice !== undefined) {
                if (p.pickAt === 0) p.pickAt = now + botPickDelay();
                else if (now >= p.pickAt) {
                    p.pickAt = 0;
                    if (p.choice.kind === "ban") {
                        this.Ban(p.id, HERO_POOL[RandomInt(0, HERO_POOL.length - 1)]);
                        this.Ban(p.id, this.pool[RandomInt(0, this.pool.length - 1)]);
                    } else this.Choose(p.id, RandomInt(0, p.choice.options.length - 1));
                }
            }
            const d = this.duel;
            if (this.phase === "prep") {
                if (d !== undefined && this.betsOpen && p.bet === 0 && p.betAt > 0 && now >= p.betAt) {
                    p.betAt = 0;
                    const [on, sum] = botBet(p, d.a, d.b);
                    this.PlaceBet(p.id, on.id, sum);
                }
            } else if (this.phase === "fight" && !p.done) {
                const foe = d !== undefined && !d.over ? (p === d.a ? d.b : p === d.b ? d.a : undefined) : undefined;
                botFight(p, foe !== undefined ? (foe.unit !== undefined ? [foe.unit] : []) : p.creeps);
            }
        }
    }
    /** Все живые игроки готовы — ждать таймер незачем. */
    Ready(id: PlayerID) {
        const p = this.Get(id);
        if (p === undefined || !p.alive || this.phase !== "prep") return;
        p.ready = !p.ready;
        const now = GameRules.GetGameTime();
        if (this.Alive().every(x => x.bot || x.ready || PlayerResource.GetConnectionState(x.id) !== ConnectionState.CONNECTED)) this.endsAt = Math.min(this.endsAt, now + Config.readyCountdown);
        this.Sync();
    }

    SetPhase(phase: GamePhase, time: number) {
        this.phase = phase;
        this.endsAt = GameRules.GetGameTime() + time;
        this.Sync();
    }

    Think() {
        const now = GameRules.GetGameTime();
        this.ThinkBots(now);
        if (now >= this.nextDamage) {
            this.nextDamage = now + 1;
            this.SyncDamage();
        }
        if (this.phase === "ban") {
            if (now >= this.endsAt || this.players.every(p => p.choice === undefined)) {
                for (const p of this.players) {
                    p.choice = undefined;
                    p.queue = [];
                    this.Ask(p, "hero");
                }
                this.SetPhase("hero", Config.heroTime);
            }
        } else if (this.phase === "hero") {
            if (now >= this.endsAt) for (const p of this.players) if (p.choice !== undefined) this.Choose(p.id, 0);
            if (this.players.every(p => p.hero !== "")) this.Prepare();
        } else if (this.phase === "prep") {
            if (this.betsOpen && now >= this.endsAt - 2) {
                this.betsOpen = false;
                this.Sync();
            }
            const look = now >= this.nextOrder;
            if (look) this.nextOrder = now + 1;
            for (const p of this.Alive()) {
                if (look) this.Aghanim(p);
                if (p.unit?.IsAlive()) leash(p.unit, hubCenter(), HUB_HALF);
            }
            if (now >= this.endsAt) this.Fight();
        } else if (this.phase === "fight") {
            this.ThinkFight(now);
        }
    }

    // ---------- Выборы ----------
    Ask(p: PlayerState, kind: ChoiceKind) {
        p.queue.push(kind);
        this.NextChoice(p);
    }
    NextChoice(p: PlayerState) {
        while (p.choice === undefined && p.queue.length > 0) {
            const kind = p.queue.shift()!;
            let options: string[] = [];
            if (kind === "ban") options = ["*"];
            if (kind === "hero") options = sample(HERO_POOL, [...this.bannedHeroes, ...this.TakenHeroes()], Config.heroChoices, rnd);
            if (kind === "ability") {
                if (p.abilities.length >= p.slots) continue;
                const used = [...p.abilities, ...this.bannedAbilities];
                // Первой всегда идёт способность собственного героя.
                const own = sample(this.pool.filter(a => ownerHero(a) === p.hero), used, 1, rnd);
                options = [...own, ...sample(this.pool, [...used, ...own], Config.abilityChoices - own.length, rnd)];
            }
            const tier = this.tiers[p.crafts];
            if (kind === "craft" && tier !== undefined) {
                const things = rollArtifacts(tier, rnd);
                p.choice = { kind, options: [...things, ...rollCharms(tier, this.attrs[p.hero] ?? "all", rnd)], reroll: false, split: things.length, picked: ["", ""] };
                continue;
            }
            if (kind === "remove") options = [...p.abilities];
            if (options.length > 0) p.choice = { kind, options, reroll: kind === "hero" };
        }
        this.SyncChoice(p);
    }
    /** Кого уже предложили или взяли другие: двух одинаковых героев в матче нет. */
    private TakenHeroes(): string[] {
        const out: string[] = [];
        for (const p of this.players) {
            if (p.hero !== "") out.push(p.hero);
            if (p.choice?.kind === "hero") out.push(...p.choice.options);
        }
        return out;
    }
    Choose(id: PlayerID, index: number) {
        const p = this.Get(id);
        const c = p?.choice;
        const name = c?.options[index];
        if (p === undefined || c === undefined || name === undefined || c.kind === "ban") return;
        if (c.picked !== undefined) {
            // Артефакт и чары отмечаются в любом порядке; предмет готов, когда отмечено оба.
            c.picked[index < (c.split ?? 0) ? 0 : 1] = name;
            if (c.picked[0] === "" || c.picked[1] === "") {
                this.SyncChoice(p);
                return;
            }
        }
        p.choice = undefined;
        if (c.kind === "hero") this.GiveHero(p, name);
        if (c.kind === "ability") this.GiveAbility(p, name);
        if (c.picked !== undefined) this.GiveNeutral(p, c.picked[0], c.picked[1]);
        if (c.kind === "remove") {
            this.TakeAbility(p, name);
            p.queue.unshift("ability");
        }
        this.NextChoice(p);
        this.Sync();
    }
    /** Один раз за игру: левый герой остаётся, остальные меняются. */
    Reroll(id: PlayerID) {
        const p = this.Get(id);
        const c = p?.choice;
        if (p === undefined || c === undefined || !c.reroll) return;
        c.reroll = false;
        const keep = c.options[0];
        c.options = [keep, ...sample(HERO_POOL, [...this.bannedHeroes, ...this.TakenHeroes(), ...c.options], Config.heroChoices - 1, rnd)];
        this.SyncChoice(p);
    }
    GiveHero(p: PlayerState, name: string) {
        p.hero = name;
        PrecacheUnitByNameAsync(name, () => {
            const hero = p.swapHero(name);
            p.atHub = false;
            // Свои способности убираем: набор собирает игрок. Таланты и врождённая остаются при герое.
            for (let i = hero.GetAbilityCount() - 1; i >= 0; i--) {
                const a = hero.GetAbilityByIndex(i);
                if (a === undefined || keepOwn(a)) continue;
                hero.RemoveAbility(a.GetAbilityName());
            }
            hero.SetAbilityPoints(1);
            for (const a of p.abilities) this.AttachAbility(hero, a);
            if (p.bot) botLearn(p as BotState);
            if (this.phase === "fight" && !p.done) this.ToArena(p);
            else this.ToHub(p);
        }, p.bot ? undefined : p.id);
    }
    GiveAbility(p: PlayerState, name: string) {
        p.abilities.push(name);
        PrecacheUnitByNameAsync(ownerHero(name) ?? DUMMY, () => {
            const h = p.unit;
            if (h !== undefined && h.GetUnitName() === p.hero && p.abilities.includes(name)) this.AttachAbility(h, name);
            if (p.bot) botLearn(p as BotState);
        }, p.bot ? undefined : p.id);
    }
    private AttachAbility(hero: CDOTA_BaseNPC_Hero, name: string) {
        if (hero.HasAbility(name)) return;
        const a = hero.AddAbility(name);
        if (a === undefined) {
            print("[last_draft] нет способности: " + name);
            return;
        }
        // Уровень нулевой: способность качают очками героя, как обычную.
        a.SetHidden(false);
        for (const extra of LINKED[name] ?? []) hero.AddAbility(extra)?.SetLevel(1);
    }
    /** Меняет местами две способности, то есть их клавиши. */
    Swap(id: PlayerID, a: number, b: number) {
        const p = this.Get(id);
        const h = p?.unit;
        const [x, y] = [p?.abilities[a], p?.abilities[b]];
        if (p === undefined || h === undefined || x === undefined || y === undefined || x === y) return;
        if (this.phase !== "prep" || !h.HasAbility(x) || !h.HasAbility(y)) return;
        h.SwapAbilities(x, y, true, true);
        p.abilities[a] = y;
        p.abilities[b] = x;
        this.Sync();
    }
    /** Готовый нейтральный предмет: старая пара исчезает, новая ложится в свои ячейки. */
    private GiveNeutral(p: PlayerState, artifact: string, charm: string) {
        const tier = this.tiers[p.crafts];
        p.crafts++;
        const h = p.unit;
        if (h === undefined || tier === undefined) return;
        for (const slot of [16, 17]) {
            const old = h.GetItemInSlot(slot);
            if (old !== undefined) h.RemoveItem(old);
        }
        [artifact, charm].forEach((name, i) => {
            const item = h.AddItemByName(name);
            if (item === undefined) return;
            if (i === 1) item.SetLevel(charmLevel(tier, charm));
            const at = item.GetItemSlot();
            if (at >= 0 && at !== 16 + i) h.SwapItems(at, 16 + i);
        });
    }
    TakeAbility(p: PlayerState, name: string) {
        p.abilities = p.abilities.filter(a => a !== name);
        const h = p.unit;
        if (h === undefined) return;
        const a = h.FindAbilityByName(name);
        if (a !== undefined) h.SetAbilityPoints(h.GetAbilityPoints() + a.GetLevel());
        for (const n of [name, ...(LINKED[name] ?? [])]) if (h.HasAbility(n)) h.RemoveAbility(n);
    }
    UseTome(id: PlayerID, kind: "random" | "chosen" | "slot"): boolean {
        const p = this.Get(id);
        if (p === undefined || !p.alive) return false;
        if (kind === "slot") {
            if (p.slots >= Config.maxAbilitySlots) return false;
            p.slots++;
            this.Ask(p, "ability");
            return true;
        }
        // Пока открыт выбор, вторую книгу не читаем: иначе она пропадёт впустую.
        if (p.abilities.length === 0 || p.choice !== undefined) return false;
        if (kind === "random") {
            this.TakeAbility(p, p.abilities[RandomInt(0, p.abilities.length - 1)]);
            this.Ask(p, "ability");
        } else this.Ask(p, "remove");
        this.Sync();
        return true;
    }

    // ---------- Раунды ----------
    /** Волна раунда: порядок решается заранее, чтобы на площади было видно, кто идёт. */
    WaveOf(round: number): Wave {
        while (this.waves.length < Math.max(1, round)) this.waves.push(...rollWaves(rnd));
        return this.waves[Math.max(1, round) - 1];
    }
    CurrentWave(): Wave {
        return this.IsBoss() ? BOSS_WAVE : this.WaveOf(this.round);
    }
    private Stats() {
        return creepStats(Math.max(1, this.round), this.IsBoss(), this.CurrentWave().crowd);
    }
    IsBoss() {
        return this.round === this.nextBoss;
    }
    Alive() {
        return this.players.filter(p => p.alive);
    }
    Prepare() {
        this.round++;
        if (this.round > this.nextBoss) this.nextBoss = nextBossRound(this.nextBoss, rnd);
        const alive = this.Alive();
        this.Sweep();
        // И у выбывших тоже: иначе их старая ставка снова попадёт в банк.
        for (const p of this.players) {
            p.bet = 0;
            p.betOn = -1;
        }
        for (const p of alive) {
            p.done = false;
            p.ready = false;
            p.dealt = {};
            p.taken = {};
            p.hurt = true;
            const want = picksUnlocked(this.round);
            while (p.granted < want) {
                p.granted++;
                this.Ask(p, "ability");
            }
            // Пока прошлая пара не собрана, новую не предлагаем.
            const cost = Config.shardCost[p.crafts];
            if (cost !== undefined && this.tiers[p.crafts] !== undefined && p.shards >= cost && !p.queue.includes("craft") && p.choice?.kind !== "craft") {
                p.shards -= cost;
                this.Ask(p, "craft");
            }
            this.ToHub(p);
            const h = p.unit;
            if (h !== undefined && this.round > 1 && h.GetLevel() < Config.maxHeroLevel) h.HeroLevelUp(false);
            if (p.bot) {
                const b = p as BotState;
                b.betAt = GameRules.GetGameTime() + RandomFloat(3, 12);
                botPrepare(b);
            }
        }
        // Срубленные в бою стены арен отрастают.
        if (ownMap()) GridNav.RegrowAllTrees();
        this.duel = undefined;
        this.duelWin = -1;
        if (isDuelRound(this.round, alive.length, this.IsBoss())) {
            const pair = pickDuelists(alive.map(p => ({ id: p.id, duels: p.duels })), rnd);
            if (pair !== undefined) {
                this.duel = { a: this.Get(pair[0] as PlayerID)!, b: this.Get(pair[1] as PlayerID)!, over: false };
                this.betsOpen = alive.length > 2;
                if (this.betsOpen) for (const p of [this.duel.a, this.duel.b]) {
                    p.bet = duelistStake(this.round);
                    p.betOn = p.id;
                }
            }
        }
        this.SetPhase("prep", prepTime(this.round));
    }
    /** Призванные, приручённые и иллюзии раунд не переживают. */
    private Sweep() {
        const all = FindUnitsInRadius(DotaTeam.NEUTRALS, Vector(0, 0, 0), undefined, -1, UnitTargetTeam.BOTH, UnitTargetType.ALL,
            UnitTargetFlags.INVULNERABLE + UnitTargetFlags.OUT_OF_WORLD + UnitTargetFlags.MAGIC_IMMUNE_ENEMIES, FindOrder.ANY, false);
        for (const u of all) {
            if (u.IsNull() || (u.IsRealHero() && this.players.some(p => p.unit === u)) || u.IsCourier()) continue;
            if (u.IsIllusion() || u.IsSummoned() || u.IsDominated() || u.GetUnitName().startsWith("npc_ld_")) UTIL_Remove(u);
        }
        for (const p of this.players) p.creeps = [];
    }
    /** Неуязвимость: без срока на площади, на пару секунд после аегиса. */
    private Shield(h: CDOTA_BaseNPC, duration?: number) {
        h.RemoveModifierByName(modifier_ld_rest.name);
        modifier_ld_rest.apply(h, h, undefined, duration === undefined ? {} : { duration });
    }
    private Move(p: PlayerState, h: CDOTA_BaseNPC_Hero, to: Vector) {
        h.Stop();
        ProjectileManager.ProjectileDodge(h);
        FindClearSpaceForUnit(h, to, true);
        this.Look(p, h);
    }
    ToArena(p: PlayerState) {
        const h = p.unit;
        if (h === undefined || p.hero === "") return;
        this.Move(p, h, arenaCenter(p.arena));
    }
    /** На площадь: лечим, прячем от урона и ждём остальных. */
    ToHub(p: PlayerState) {
        const h = p.unit;
        if (h === undefined || p.hero === "") return;
        if (!h.IsAlive()) h.RespawnHero(false, false);
        h.SetHealth(h.GetMaxHealth());
        h.SetMana(h.GetMaxMana());
        this.Shield(h);
        if (p.atHub) return;
        p.atHub = true;
        this.Move(p, h, hubSpot(p.arena));
    }
    private Look(p: PlayerState, h: CDOTA_BaseNPC) {
        // С задержкой: переставленный герой должен успеть дойти до клиента.
        Timers.CreateTimer(0.1, () => {
            const pl = p.bot ? undefined : PlayerResource.GetPlayer(p.id);
            if (pl !== undefined && !h.IsNull()) CustomGameEventManager.Send_ServerToPlayer(pl, "ld_look", { ent: h.entindex() });
        });
    }
    Fight() {
        this.betsOpen = false;
        this.cleared = 0;
        this.fightStart = GameRules.GetGameTime();
        this.nextOrder = 0;
        this.SetPhase("fight", Config.enrageAfter);
        const d = this.duel;
        if (d !== undefined) for (const x of [d.a, d.b]) {
            const sum = this.players.reduce((n, p) => n + (p.betOn === x.id ? p.bet : 0), 0);
            if (sum > 0) this.ToastAll("staked", sum, x.hero);
        }
        for (const p of this.Alive()) {
            const h = p.unit;
            // Герой так и не появился: раунд из-за него не держим.
            if (h === undefined) p.done = true;
            if (h === undefined) continue;
            h.RemoveModifierByName(modifier_ld_rest.name);
            p.atHub = false;
            if (d !== undefined && (p === d.a || p === d.b)) {
                p.duels++;
                const side = p === d.a ? -1 : 1;
                this.Move(p, h, (arenaCenter(d.a.arena) + Vector(side * 450, 0, 0)) as Vector);
            } else {
                this.ToArena(p);
                this.Spawn(p);
            }
        }
    }
    Spawn(p: PlayerState) {
        const wave = this.CurrentWave();
        const st = this.Stats();
        const c = arenaCenter(p.arena);
        for (let i = 0; i < st.count; i++) {
            const a = (i / st.count) * 2 * Math.PI;
            const r = ARENA_HALF * 0.8;
            const u = CreateUnitByName(wave.unit, (c + Vector(Math.cos(a) * r, Math.sin(a) * r, 0)) as Vector, true, undefined, undefined, DotaTeam.NEUTRALS);
            if (u === undefined) continue;
            u.SetBaseMaxHealth(st.health);
            u.SetMaxHealth(st.health);
            u.SetHealth(st.health);
            u.SetBaseDamageMin(Math.floor(st.damage * 0.9));
            u.SetBaseDamageMax(Math.ceil(st.damage * 1.1));
            u.SetPhysicalArmorBaseValue(st.armor);
            u.SetMinimumGoldBounty(0);
            u.SetMaximumGoldBounty(0);
            u.SetDeathXP(0);
            u.SetAcquisitionRange(3000);
            for (const n of wave.abilities) (u.FindAbilityByName(n) ?? u.AddAbility(n))?.SetLevel(1);
            p.creeps.push(u);
        }
        // Крипов поставить не удалось: не оставляем игрока на пустой арене.
        if (p.creeps.length === 0) this.WinRound(p);
    }
    ThinkFight(now: number) {
        const elapsed = now - this.fightStart;
        const reorder = now >= this.nextOrder;
        if (reorder) this.nextOrder = now + 1;
        for (const p of this.Alive()) {
            const h = p.unit;
            const inDuel = this.duel !== undefined && !this.duel.over && (p === this.duel.a || p === this.duel.b);
            if (h !== undefined && h.IsAlive()) {
                if (p.done) leash(h, hubCenter(), HUB_HALF);
                else leash(h, arenaCenter(inDuel ? this.duel!.a.arena : p.arena), ARENA_HALF);
            }
            // Дота прячет воскресшего под «неуязвимость у фонтана» до первого приказа: в бою так стоять нельзя.
            h?.RemoveModifierByName("modifier_fountain_invulnerability");
            const fighting = h !== undefined && h.IsAlive() && !p.done && !inDuel;
            if (reorder) this.Aghanim(p);
            // Приручённый или исчезнувший крип для волны потерян, иначе раунд не кончится никогда.
            for (const u of [...p.creeps]) if (u.IsNull() || u.GetTeamNumber() !== DotaTeam.NEUTRALS) this.CreepDown(p, u);
            if (reorder && fighting && p.creeps.length > 0) this.CreepSkills(p, h!, elapsed);
            for (const u of p.creeps) {
                if (u.IsNull() || !u.IsAlive()) continue;
                leash(u, arenaCenter(p.arena), ARENA_HALF);
                // Приказ раз в секунду и только тем, кто никого не бьёт: частые приказы сбивают замах.
                if (reorder && h !== undefined && h.IsAlive() && !u.IsAttacking() && u.GetAggroTarget() === undefined) {
                    ExecuteOrderFromTable({ UnitIndex: u.entindex(), OrderType: UnitOrder.ATTACK_MOVE, Position: h.GetAbsOrigin() });
                }
                const rage = Math.floor(elapsed - Config.enrageAfter);
                if (rage > 0) modifier_ld_enrage.apply(u, u).SetStackCount(rage);
            }
        }
        const d = this.duel;
        if (d !== undefined && !d.over && elapsed > Config.duelLimit) this.DuelTimeout(d.a, d.b);
        if (this.Alive().every(p => p.done)) this.EndRound();
    }
    /** Раз в секунду: умения крипов, истинное зрение и выжигание, если бой затянулся. */
    private CreepSkills(p: PlayerState, h: CDOTA_BaseNPC_Hero, elapsed: number) {
        const lead = p.creeps[0];
        if (this.round >= Config.trueSightRound) h.AddNewModifier(lead, undefined, "modifier_truesight", { duration: 1.5 });
        if (elapsed > Config.burnAfter) {
            ApplyDamage({ victim: h, attacker: lead, damage: h.GetMaxHealth() * Config.burnShare, damage_type: DamageTypes.PURE, damage_flags: DamageFlag.BYPASSES_INVULNERABILITY + DamageFlag.HPLOSS + DamageFlag.NO_SPELL_AMPLIFICATION });
            if (!h.IsAlive()) return;
        }
        if (h.IsInvulnerable()) return;
        let casts = 0;
        for (const u of p.creeps) {
            if (casts >= 2) return;
            if (u.IsNull() || !u.IsAlive() || u.IsStunned() || u.IsSilenced() || RandomInt(1, 100) > 30) continue;
            if (((u.GetAbsOrigin() - h.GetAbsOrigin()) as Vector).Length2D() > 600) continue;
            const order = this.CreepOrder(u, h);
            if (order === undefined) continue;
            ExecuteOrderFromTable(order);
            casts++;
        }
    }
    /** Первое готовое умение крипа. */
    private CreepOrder(u: CDOTA_BaseNPC, h: CDOTA_BaseNPC_Hero): ExecuteOrderOptions | undefined {
        for (const n of this.CurrentWave().abilities) {
            const a = u.FindAbilityByName(n);
            const b = a !== undefined && a.IsFullyCastable() ? (a.GetBehaviorInt() as number) : AbilityBehavior.PASSIVE;
            if (a !== undefined && !flag(b, AbilityBehavior.PASSIVE)) {
                const order: ExecuteOrderOptions = { UnitIndex: u.entindex(), OrderType: UnitOrder.CAST_NO_TARGET, AbilityIndex: a.entindex() };
                if (flag(b, AbilityBehavior.POINT)) {
                    order.OrderType = UnitOrder.CAST_POSITION;
                    order.Position = h.GetAbsOrigin();
                    return order;
                }
                if (flag(b, AbilityBehavior.UNIT_TARGET)) {
                    order.OrderType = UnitOrder.CAST_TARGET;
                    order.TargetIndex = h.entindex();
                    return order;
                }
                if (((u.GetAbsOrigin() - h.GetAbsOrigin()) as Vector).Length2D() <= 250) return order;
            }
        }
        return undefined;
    }
    /** Посох и осколок открывают герою его дополнительные способности: каждую один раз. */
    private Aghanim(p: PlayerState) {
        const h = p.unit;
        if (h === undefined || p.hero === "") return;
        const scepter = h.HasScepter();
        const shard = h.HasModifier("modifier_item_aghanims_shard");
        if (!scepter && !shard) return;
        for (let i = 0; i < h.GetAbilityCount(); i++) {
            const a = h.GetAbilityByIndex(i);
            if (a === undefined || p.opened.includes(a.GetAbilityName()) || p.abilities.includes(a.GetAbilityName())) continue;
            const kv = a.GetAbilityKeyValues();
            if (!(scepter && mark(kv, "IsGrantedByScepter")) && !(shard && mark(kv, "IsGrantedByShard"))) continue;
            p.opened.push(a.GetAbilityName());
            a.SetHidden(false);
            if (a.GetLevel() < 1) a.SetLevel(1);
        }
    }
    /** Крип выбыл: награда, а если он был последним, волна пройдена. */
    private CreepDown(p: PlayerState, u: CDOTA_BaseNPC) {
        const i = p.creeps.indexOf(u);
        if (i < 0) return;
        p.creeps.splice(i, 1);
        p.giveGold(this.Stats().bounty);
        this.Sync();
        if (p.creeps.length === 0 && !p.done) this.WinRound(p);
    }
    /** Время вышло: побеждает тот, у кого осталась большая доля здоровья. */
    private DuelTimeout(a: PlayerState, b: PlayerState) {
        const share = (p: PlayerState) => (p.unit !== undefined && p.unit.IsAlive() ? p.unit.GetHealthPercent() : 0);
        this.EndDuel(share(a) >= share(b) ? a : b);
    }

    OnKilled(e: EntityKilledEvent) {
        if (this.phase !== "fight") return;
        const dead = EntIndexToHScript(e.entindex_killed) as CDOTA_BaseNPC | undefined;
        if (dead === undefined) return;
        if (dead.IsRealHero()) {
            // Воскрешение (Reincarnation) смертью не считаем.
            if ((dead as CDOTA_BaseNPC_Hero).IsReincarnating()) return;
            const p = this.players.find(x => x.unit === dead);
            if (p === undefined || p.done || !p.alive || p.unit !== dead) return;
            const d = this.duel;
            if (d !== undefined && !d.over && (p === d.a || p === d.b)) this.EndDuel(p === d.a ? d.b : d.a);
            else this.FailRound(p);
            return;
        }
        for (const p of this.players) if (p.creeps.includes(dead)) return this.CreepDown(p, dead);
    }
    private Rest(p: PlayerState) {
        p.done = true;
        const h = p.unit;
        if (h !== undefined && h.IsAlive()) this.Shield(h);
        // Секунда на то, чтобы увидеть конец боя, и обратно на площадь.
        const round = this.round;
        if (p.alive) Timers.CreateTimer(1.5, () => {
            if (this.round === round && this.phase === "fight" && p.done && p.alive) this.ToHub(p);
        });
        this.Sync();
    }
    WinRound(p: PlayerState) {
        const g = clearGold(this.round, this.cleared++);
        p.giveGold(g);
        p.shards += Config.shardsPerWave;
        this.ToastAll("clear", g, "", p.id);
        this.Rest(p);
    }
    /** Гибель на волне. Аегис поднимает героя прямо в бою, без аегиса игрок выбывает. */
    FailRound(p: PlayerState) {
        p.aegis--;
        if (p.aegis >= 0) {
            this.Toast(p, "life", p.aegis);
            this.Sync();
            const round = this.round;
            Timers.CreateTimer(Config.aegisDelay, () => {
                const h = p.unit;
                if (h === undefined || this.round !== round || this.phase !== "fight" || p.done || !p.alive || h.IsAlive()) return;
                h.RespawnHero(false, false);
                h.SetHealth(h.GetMaxHealth());
                h.SetMana(h.GetMaxMana());
                this.Shield(h, Config.aegisShield);
                this.Move(p, h, arenaCenter(p.arena));
            });
            return;
        }
        for (const u of p.creeps) if (!u.IsNull()) UTIL_Remove(u);
        p.creeps = [];
        p.place = this.Alive().length;
        p.alive = false;
        p.done = true;
        p.choice = undefined;
        p.queue = [];
        this.SyncChoice(p);
        this.ToastAll("out", p.place, p.hero);
        this.Rest(p);
    }
    EndDuel(win: PlayerState) {
        const d = this.duel;
        if (d === undefined || d.over) return;
        d.over = true;
        this.duelWin = win.id;
        const lose = win === d.a ? d.b : d.a;
        let pool = 0;
        for (const p of this.players) pool += p.bet;
        const g = duelGold(this.round, win.worth(), lose.worth(), pool);
        win.giveGold(g);
        // Победа в дуэли даёт ещё и уровень.
        const wh = win.unit;
        if (wh !== undefined && wh.GetLevel() < Config.maxHeroLevel) wh.HeroLevelUp(true);
        const bets: Bet[] = this.players.filter(p => p.bet > 0).map(p => ({ player: p.id, target: p.betOn, amount: p.bet }));
        const paid = settleBets(bets, win.id, this.round);
        for (const b of bets) {
            const p = this.Get(b.player as PlayerID)!;
            const won = paid.find(x => x.player === b.player);
            if (won !== undefined) p.giveGold(won.amount);
            if (p === d.a || p === d.b) continue;
            this.Toast(p, won !== undefined ? "bet_win" : "bet_lose", won !== undefined ? won.amount : b.amount);
        }
        this.ToastAll("duel", g, win.hero);
        win.shards += Config.shardsPerWave;
        lose.shards += Config.shardsPerWave;
        this.Rest(win);
        this.Rest(lose);
    }
    EndRound() {
        const alive = this.Alive();
        // Живых людей не осталось: ботам доигрывать незачем, места раздаём по богатству.
        const people = alive.filter(p => !p.bot).length;
        if (people === 0 && alive.length > 1 && this.players.some(p => p.bot)) {
            [...alive].sort((a, b) => b.worth() - a.worth()).forEach((p, i) => {
                p.place = i + 1;
                p.alive = i === 0;
            });
            alive.splice(0, alive.length, ...this.Alive());
        }
        if (alive.length === 0 || (!this.solo && alive.length === 1)) {
            // Если последние выбыли в одном раунде, побеждает тот, кто продержался дольше.
            const best = alive[0] ?? this.players.reduce((a, b) => (b.place <= a.place ? b : a));
            best.place = 1;
            this.winner = best.id;
            this.phase = "over";
            this.Sync();
            // Сначала показываем свою таблицу мест: стандартный экран Доты её закрывает.
            Timers.CreateTimer(Config.resultsTime, () => GameRules.SetGameWinner(best.team()));
            return;
        }
        if (this.round % Config.tomesEvery === 0) this.CatchUp(alive);
        this.Prepare();
    }
    private CatchUp(alive: PlayerState[]) {
        const order = [...alive].sort((a, b) => b.worth() - a.worth());
        order.forEach((p, i) => {
            const t = catchUpTomes(i + 1, order.length);
            for (let k = 0; k < t.random; k++) p.unit?.AddItemByName("item_ld_tome_random");
            for (let k = 0; k < t.chosen; k++) p.unit?.AddItemByName("item_ld_tome_chosen");
            if (t.random + t.chosen > 0) this.Toast(p, "tomes", t.random + t.chosen);
        });
    }

    // ---------- Урон за раунд ----------
    private OnHurt(e: EntityHurtEvent) {
        if (this.phase !== "fight" || e.damage <= 0) return;
        const victim = EntIndexToHScript(e.entindex_killed) as CDOTA_BaseNPC | undefined;
        const attacker = e.entindex_attacker !== undefined ? (EntIndexToHScript(e.entindex_attacker) as CDOTA_BaseNPC | undefined) : undefined;
        const source = e.entindex_inflictor !== undefined ? (EntIndexToHScript(e.entindex_inflictor) as CDOTABaseAbility | undefined) : undefined;
        const name = source !== undefined && source.GetAbilityName !== undefined ? source.GetAbilityName() : "attack";
        const add = (t: Record<string, number>) => (t[name] = (t[name] ?? 0) + e.damage);
        for (const p of this.players) {
            if (p.bot) continue;
            const mine = attacker !== undefined && (attacker === p.unit || (attacker.GetPlayerOwnerID !== undefined && attacker.GetPlayerOwnerID() === p.id));
            if (mine && victim !== p.unit) {
                add(p.dealt);
                p.hurt = true;
            }
            if (victim !== undefined && victim === p.unit) {
                add(p.taken);
                p.hurt = true;
            }
        }
    }
    private SyncDamage() {
        const pack = (t: Record<string, number>) => Object.entries(t).sort((a, b) => b[1] - a[1]).slice(0, 7).map(([k, v]) => k + ":" + Math.floor(v)).join(",");
        const sum = (t: Record<string, number>) => Math.floor(Object.values(t).reduce((a, b) => a + b, 0));
        for (const p of this.players) {
            if (p.bot || !p.hurt) continue;
            p.hurt = false;
            CustomNetTables.SetTableValue("ld_damage", tostring(p.id), { dealt: pack(p.dealt), taken: pack(p.taken), dealtSum: sum(p.dealt), takenSum: sum(p.taken) });
        }
    }

    // ---------- Ставки ----------
    PlaceBet(id: PlayerID, target: PlayerID, amount: number) {
        const p = this.Get(id);
        const d = this.duel;
        if (p === undefined || d === undefined || !this.betsOpen || !p.alive || p === d.a || p === d.b) return;
        if (amount === 0) {
            // Передумал: пока ставки открыты, золото возвращается.
            p.giveGold(p.bet);
            p.bet = 0;
            p.betOn = -1;
            this.Sync();
            return;
        }
        if (target !== d.a.id && target !== d.b.id) return;
        // Добавлять можно только к своему бойцу; вместе — не больше половины золота.
        if (p.bet > 0 && p.betOn !== target) return;
        const sum = Math.min(Math.floor(amount), clampBet(p.getGold() + p.bet, 1e9) - p.bet);
        if (sum <= 0 || !p.spend(sum)) return;
        p.bet += sum;
        p.betOn = target;
        this.Sync();
    }

    // ---------- Связь с интерфейсом ----------
    Get(id: PlayerID): PlayerState | undefined {
        return this.players.find(p => p.id === id);
    }
    Toast(p: PlayerState, text: string, value: number, name = "") {
        const pl = p.bot ? undefined : PlayerResource.GetPlayer(p.id);
        if (pl !== undefined) CustomGameEventManager.Send_ServerToPlayer(pl, "ld_toast", { text, value, name, who: p.id });
    }
    ToastAll(text: string, value: number, name: string, who = -1) {
        CustomGameEventManager.Send_ServerToAllClients("ld_toast", { text, value, name, who });
    }
    /** Прибавки чар на нужном уровне, чтобы показать их прямо на карточке. */
    private CharmStats(p: PlayerState, name: string): string {
        const tier = this.tiers[p.crafts];
        const values = (GetAbilityKeyValuesByName(name) as Record<string, any> | undefined)?.["AbilityValues"] as Record<string, any> | undefined;
        if (tier === undefined || values === undefined) return "";
        const level = charmLevel(tier, name);
        const out: string[] = [];
        for (const [key, raw] of pairs(values)) {
            const v = type(raw) === "table" ? raw["value"] : raw;
            const steps = tostring(v ?? "").split(" ").filter(x => x !== "");
            const n = tonumber(steps[Math.min(level, steps.length) - 1]);
            if (n !== undefined && n !== 0) out.push(key + "=" + Math.floor(n * 100 + 0.5) / 100);
        }
        out.sort();
        return out.join(";");
    }
    SyncChoice(p: PlayerState) {
        const c = p.choice;
        CustomNetTables.SetTableValue("ld_choice", tostring(p.id), {
            kind: c?.kind ?? "none", options: c?.kind === "ban" ? p.banHero + "," + p.banAbility : (c?.options ?? []).join(","), left: p.queue.length, reroll: c?.reroll ?? false,
            tier: p.crafts + 1, split: c?.split ?? 0, picked: (c?.picked ?? []).join(","), stats: c?.split !== undefined ? c.options.slice(c.split).map(n => this.CharmStats(p, n)).join("|") : "",
        });
    }
    Sync() {
        CustomNetTables.SetTableValue("ld_game", "state", {
            phase: this.phase, round: this.round, endsAt: this.endsAt, kind: this.IsBoss() ? "boss" : "creeps",
            duelA: this.duel?.a.id ?? -1, duelB: this.duel?.b.id ?? -1, bans: [...this.bannedHeroes, ...this.bannedAbilities].join(","), betsOpen: this.betsOpen, winner: this.winner, duelWin: this.duelWin,
            wave: this.CurrentWave().unit, waveSize: this.Stats().count, waveSkills: this.CurrentWave().abilities.join(","),
        });
        for (const p of this.players) {
            CustomNetTables.SetTableValue("ld_players", tostring(p.id), {
                alive: p.alive, aegis: Math.max(0, p.aegis), place: p.place, worth: p.worth(),
                done: p.done, hero: p.hero, abilities: p.abilities.join(","), bet: p.bet, betOn: p.betOn, name: p.name(), ready: p.ready || p.bot, shards: p.shards, shardCost: this.tiers[p.crafts] !== undefined ? Config.shardCost[p.crafts] ?? 0 : 0, creeps: p.creeps.length, ent: p.unit?.entindex() ?? -1,
            });
        }
    }
}
