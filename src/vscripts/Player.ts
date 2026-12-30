import { Config } from "./logic/config";

export interface Choice {
    /** Сбор предмета: сколько первых вариантов — артефакты, и что отмечено в каждом столбце. */
    split?: number;
    picked?: [string, string];
    kind: ChoiceKind;
    options: string[];
    reroll: boolean;
}

export class PlayerState {
    alive = true;
    aegis = Config.startAegis;
    place = 0;
    duels = 0;
    /** Закончил текущий раунд. */
    done = true;
    hero = "";
    /** Что запретил в начале матча. */
    banHero = "";
    banAbility = "";
    abilities: string[] = [];
    slots = Config.baseAbilitySlots;
    /** Уже стоит на площади: второй раз туда не переносим. */
    atHub = false;
    /** Способности, уже открытые посохом или осколком. */
    opened: string[] = [];
    /** Осколки и сколько нейтральных предметов уже собрано. */
    shards = 0;
    crafts = 0;
    /** Сколько выборов способности уже выдано за раунды. */
    granted = 0;
    /** Очередь выборов, показываем по одному. */
    queue: ChoiceKind[] = [];
    choice?: Choice;
    /** Нажал «Готов» на площади. */
    ready = false;
    /** Урон за раунд по источникам. */
    dealt: Record<string, number> = {};
    taken: Record<string, number> = {};
    hurt = false;
    bet = 0;
    betOn = -1;
    creeps: CDOTA_BaseNPC[] = [];
    /** В каком раунде выбыл. */
    fell = 0;
    /** С какого момента лежит мёртвым и ждёт ли аегиса. */
    deadAt = 0;
    rising = false;
    /** Золото сверх предела Доты: лежит здесь и доливается, когда игрок тратит. */
    vault = 0;

    constructor(public id: PlayerID, public arena: number) {}

    readonly bot: boolean = false;
    name(): string {
        return "";
    }
    team(): DotaTeam {
        return PlayerResource.GetTeam(this.id);
    }
    worth(): number {
        return PlayerResource.GetNetWorth(this.id) + this.vault;
    }

    /** Меняем заготовку на выбранного героя. */
    swapHero(name: string): CDOTA_BaseNPC_Hero {
        const old = this.unit;
        const hero = PlayerResource.ReplaceHeroWith(this.id, name, Config.startGold, 0);
        // Прежнего героя Дота ещё дочитывает: убираем чуть позже.
        Timers.CreateTimer(0.5, () => {
            if (old !== undefined && !old.IsNull() && old !== hero) UTIL_Remove(old);
        });
        return hero;
    }
    get unit(): CDOTA_BaseNPC_Hero | undefined {
        return this.getUnit();
    }
    protected getUnit(): CDOTA_BaseNPC_Hero | undefined {
        const h = PlayerResource.GetSelectedHeroEntity(this.id);
        return h !== undefined && !h.IsNull() ? h : undefined;
    }
    getGold(): number {
        return PlayerResource.GetGold(this.id);
    }
    giveGold(amount: number) {
        const now = Math.max(0, Math.min(amount, Config.goldCap - this.getGold()));
        if (now > 0) PlayerResource.ModifyGold(this.id, now, true, ModifyGoldReason.UNSPECIFIED);
        this.vault += amount - now;
    }
    drain() {
        if (this.vault <= 0 || this.getGold() >= Config.goldCap) return;
        const all = this.vault;
        this.vault = 0;
        this.giveGold(all);
    }
    spend(amount: number): boolean {
        if (this.getGold() < amount) return false;
        PlayerResource.SpendGold(this.id, amount, ModifyGoldReason.PURCHASE_ITEM);
        return true;
    }
}

/** Бот без места в лобби: герой, кошелёк и имя живут прямо здесь. */
export class BotState extends PlayerState {
    override readonly bot = true;
    gold = Config.startGold;
    /** Потрачено на вещи: вместе с кошельком это общая стоимость. */
    spent = 0;
    pickAt = 0;
    betAt = 0;
    readyAt = 0;
    private hero0?: CDOTA_BaseNPC_Hero;

    constructor(id: PlayerID, arena: number, private title: string, private side: DotaTeam) {
        super(id, arena);
    }
    override name() {
        return this.title;
    }
    override team() {
        return this.side;
    }
    override worth() {
        return this.gold + this.spent;
    }
    override swapHero(name: string) {
        const h = CreateUnitByName(name, Vector(0, 0, 256), true, undefined, undefined, this.side) as CDOTA_BaseNPC_Hero;
        this.hero0 = h;
        return h;
    }
    protected override getUnit() {
        return this.hero0 !== undefined && !this.hero0.IsNull() ? this.hero0 : undefined;
    }
    override getGold() {
        return this.gold;
    }
    override drain() {}
    override giveGold(amount: number) {
        this.gold += amount;
    }
    override spend(amount: number) {
        if (this.gold < amount) return false;
        this.gold -= amount;
        return true;
    }
}
