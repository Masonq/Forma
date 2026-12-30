/** Общие типы сервера и интерфейса. */
type GamePhase = "ban" | "hero" | "prep" | "fight" | "over";
type ChoiceKind = "ban" | "hero" | "ability" | "remove" | "craft";

interface GameStateTable {
    phase: GamePhase;
    round: number;
    endsAt: number;
    /** Полный срок этапа: по нему рисуется полоса. */
    span: number;
    /** Когда закрываются ставки. */
    betsEnd: number;
    kind: "creeps" | "boss";
    duelA: number;
    duelB: number;
    betsOpen: boolean;
    /** Запрещённые герои и способности через запятую. */
    bans: string;
    winner: number;
    duelWin: number;
    /** Кто идёт волной и сколько их. */
    wave: string;
    waveSize: number;
    waveSkills: string;
}
interface PlayerTable {
    alive: boolean;
    aegis: number;
    place: number;
    /** Раунд, в котором выбыл. */
    fell: number;
    worth: number;
    done: boolean;
    hero: string;
    abilities: string;
    bet: number;
    betOn: number;
    /** Ключ имени бота; у живых пусто. */
    name: string;
    ready: boolean;
    /** Осколки и цена следующего нейтрального предмета, 0 — всё собрано. */
    shards: number;
    shardCost: number;
    /** Сколько крипов ещё живо. */
    creeps: number;
    /** Живые крипы, которые видят невидимых: номера через запятую. */
    seers: string;
    /** Номер героя на карте: для полосок здоровья и камеры. */
    ent: number;
}
interface ChoiceTable {
    kind: ChoiceKind | "none";
    /** Имена через запятую: сетевые таблицы ломают порядок массивов. "*" — полный список из ld_pool. */
    options: string;
    left: number;
    reroll: boolean;
    /** Сбор нейтрального предмета: разряд, сколько первых вариантов — артефакты (дальше чары), что уже отмечено и прибавки чар ("ключ=число;…" через "|"). */
    tier: number;
    split: number;
    picked: string;
    stats: string;
}
interface DamageTable {
    /** "источник:урон" через запятую, по убыванию. */
    dealt: string;
    taken: string;
    dealtSum: number;
    takenSum: number;
}
interface HeroTable {
    attr: string;
    str: number;
    strUp: number;
    agi: number;
    agiUp: number;
    int: number;
    intUp: number;
    speed: number;
    range: number;
    damage: number;
    armor: number;
    /** Базовый интервал атаки и скорость атаки. */
    rate: number;
    haste: number;
    hp: number;
    hpRegen: number;
    mp: number;
    mpRegen: number;
}
interface PoolTable {
    names: string;
    /** Цифра на имя: 1 — усиливает посох, 2 — осколок, 3 — оба. */
    ups: string;
}
interface CustomNetTableDeclarations {
    ld_pool: { [key: string]: PoolTable };
    ld_heroes: { [key: string]: HeroTable };
    ld_game: { [key: string]: GameStateTable };
    ld_players: { [key: string]: PlayerTable };
    ld_choice: { [key: string]: ChoiceTable };
    ld_damage: { [key: string]: DamageTable };
}
interface CustomGameEventDeclarations {
    /** name — что было на карточке: сервер сверяет, что список не сменился. */
    ld_choose: { index: number; name: string };
    ld_reroll: {};
    ld_discard: { options: string };
    ld_note: { why: string };
    ld_ban: { name: string };
    ld_swap: { a: number; b: number };
    ld_ready: {};
    ld_bet: { target: number; amount: number };
    /** Навести камеру игрока на его героя. */
    ld_look: { ent: number };
    ld_toast: { text: string; value: number; name: string; who: number };
}
