import { ABILITY_PICK_ROUNDS, Config } from "./config";

/** Следующий раунд с Рошаном: первый строго на 40-м, потом случайный в каждой следующей десятке. */
export function nextBossRound(previous: number, roll: () => number): number {
    if (previous < Config.firstBossRound) return Config.firstBossRound;
    return (Math.floor(previous / 10) + 1) * 10 + Math.min(9, Math.floor(roll() * 10));
}

/** Дуэль каждый раунд, начиная со второго. Последние двое дерутся раз в три раунда, иначе крипы им не достанутся и партия не кончится. */
export function isDuelRound(round: number, alive: number, boss: boolean): boolean {
    if (alive < 2 || round < Config.firstDuelRound) return false;
    return alive > 2 || (round % 3 === 0 && !boss);
}

export function picksUnlocked(round: number): number {
    return ABILITY_PICK_ROUNDS.filter(r => r <= round).length;
}

/** Перерыв перед раундом: дольше, если в нём выбирают способность. */
export function prepTime(round: number): number {
    return ABILITY_PICK_ROUNDS.includes(round) ? Config.pickPrepTime : Config.prepTime;
}

/** Золото за зачистку: зависит от того, каким по счёту закончил (первый — 0). */
export function clearGold(round: number, order: number): number {
    return Math.floor(Config.clearGoldBase * Math.pow(Config.clearGoldGrowth, round - 1) * (1 - Math.min(7, order) / 8) + 0.5);
}

/** Бесплатная ставка дуэлянта на самого себя. */
export function duelistStake(round: number): number {
    return 30 + 120 * (round - 1);
}

export interface CreepStats {
    count: number;
    health: number;
    damage: number;
    armor: number;
    bounty: number;
}

/** Больше движок не хранит: здоровье станет отрицательным. */
const MAX_HEALTH = 2000000000;

/** Какую долю здоровья в секунду сжигает затянувшийся бой. */
export function burnShare(elapsed: number): number {
    return elapsed <= Config.burnAfter ? 0 : Config.burnShare + Config.burnGrow * (elapsed - Config.burnAfter);
}

/** crowd — во сколько раз волна многочисленнее: общая сила от этого не меняется. */
export function creepStats(round: number, boss: boolean, crowd = 1): CreepStats {
    const late = Math.max(0, round - 25);
    const health = (120 + round * 45 + round * round * 7) * Math.pow(1.09, late);
    const damage = (9 + round * 3.2 + round * round * 0.16) * Math.pow(1.045, late);
    const armor = round * 0.45;
    const base = Math.min(16, 6 + Math.floor(round / 4));
    const count = boss ? 1 : Math.max(3, Math.min(20, Math.floor(base * crowd + 0.5)));
    const k = base / count;
    // Рошан крепче всей обычной волны вместе и убивает за пару ударов.
    if (boss) return { count, health: Math.min(MAX_HEALTH, Math.floor(health * 28)), damage: Math.floor(damage * 7), armor: armor + 5, bounty: 250 + round * 45 };
    return { count, health: Math.min(MAX_HEALTH, Math.floor(health * k)), damage: Math.floor(damage * k), armor, bounty: Math.max(1, Math.floor((14 + round * 2.2) * k)) };
}

/** Ставить можно не больше половины золота на руках. */
export function clampBet(gold: number, amount: number): number {
    return Math.max(0, Math.min(Math.floor(gold * Config.maxBetShare), Math.floor(amount)));
}

export interface Bet {
    player: number;
    target: number;
    amount: number;
}

/** Сколько игра готова доплатить сверху, если соперники поставили мало. Без потолка ставки на всё золото разгоняют экономику до миллионов. */
export function houseLimit(round: number): number {
    return 600 + round * 200;
}

/** Возврат ставки плюс прибыль: доля от денег проигравших, но не меньше самой ставки в пределах houseLimit. */
export function settleBets(bets: Bet[], winner: number, round: number): Bet[] {
    let lost = 0;
    let won = 0;
    for (const b of bets) {
        if (b.target === winner) won += b.amount;
        else lost += b.amount;
    }
    const out: Bet[] = [];
    for (const b of bets) {
        if (b.target !== winner || b.amount <= 0) continue;
        const profit = Math.max((lost * b.amount) / won, Math.min(b.amount, houseLimit(round)));
        out.push({ player: b.player, target: winner, amount: Math.floor(b.amount + profit) });
    }
    return out;
}

/** Награда за дуэль. Надбавка за богатого соперника и за ставки ограничена, иначе она раскручивает сама себя. */
export function duelGold(round: number, winnerWorth: number, loserWorth: number, pool: number): number {
    const extra = Math.max(0, loserWorth - winnerWorth) * 0.12 + pool * Config.duelPoolShare;
    return Math.floor(800 + round * 110 + Math.min(extra, 1000 + round * 250));
}

/** Помощь отстающим каждые Config.tomesEvery раундов. rank: 1 — лидер, alive — последний. */
export function catchUpTomes(rank: number, alive: number): { random: number; chosen: number } {
    const fromBottom = alive - rank;
    if (alive < 2) return { random: 0, chosen: 0 };
    if (fromBottom === 0) return { random: 2, chosen: 1 };
    if (fromBottom <= 2 && rank > 4) return { random: 1, chosen: 1 };
    if (rank === 5) return { random: 0, chosen: 1 };
    if (rank === 3 || rank === 4) return { random: 1, chosen: 0 };
    return { random: 0, chosen: 0 };
}

/** Пара дуэлянтов: кто реже всех дрался, при равенстве решает случай. */
export function pickDuelists(players: { id: number; duels: number }[], roll: () => number): [number, number] | undefined {
    if (players.length < 2) return undefined;
    const order = players.map(p => ({ id: p.id, key: p.duels + roll() * 0.99 }));
    order.sort((a, b) => a.key - b.key);
    return [order[0].id, order[1].id];
}

/** count разных вариантов из пула, без уже занятых. */
export function sample(pool: string[], exclude: string[], count: number, roll: () => number): string[] {
    const free = pool.filter(x => !exclude.includes(x));
    const out: string[] = [];
    while (out.length < count && free.length > 0) {
        const i = Math.min(free.length - 1, Math.floor(roll() * free.length));
        out.push(free[i]);
        free.splice(i, 1);
    }
    return out;
}
