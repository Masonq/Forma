import { sample } from "./rules";

export interface NeutralTier {
    /** Из каждого набора игроку показываем по одному предмету. */
    pools: string[][];
    /** Чары по атрибуту героя: имя и уровень. "global" подходят всем. */
    charms: Record<string, [string, number][]>;
}
type Kv = Record<string, any>;

/** Разбирает neutral_items.txt самой Доты: состав разрядов меняется с патчами, зашивать его нельзя. */
export function readTiers(kv: Kv | undefined): NeutralTier[] {
    const out: NeutralTier[] = [];
    const tiers = kv?.["neutral_tiers"] as Kv | undefined;
    if (tiers === undefined) return out;
    for (let i = 1; i <= 5; i++) {
        const t = (tiers[tostring(i)] ?? tiers[i as unknown as string]) as Kv | undefined;
        if (t === undefined) break;
        const tier: NeutralTier = { pools: [], charms: {} };
        for (const [, pool] of pairs((t["item_pools"] ?? {}) as Kv)) {
            const names: string[] = [];
            for (const [name] of pairs((pool as Kv)["items"] ?? {})) names.push(name as string);
            if (names.length > 0) tier.pools.push(names);
        }
        for (const [attr, set] of pairs((t["enhancements"] ?? {}) as Kv)) {
            const list: [string, number][] = [];
            for (const [name, level] of pairs(set as Kv)) list.push([name as string, tonumber(level) ?? 1]);
            tier.charms[attr as string] = list;
        }
        if (tier.pools.length === 0) break;
        out.push(tier);
    }
    return out;
}

export function rollArtifacts(tier: NeutralTier, roll: () => number): string[] {
    return tier.pools.map(p => sample(p, [], 1, roll)[0]);
}

/** Чары своего атрибута и общие, без повторов, не больше четырёх. */
export function rollCharms(tier: NeutralTier, attr: string, roll: () => number): string[] {
    const all = [...(tier.charms[attr === "all" ? "universal" : attr] ?? []), ...(tier.charms["global"] ?? [])];
    return sample(all.map(c => c[0]), [], 4, roll);
}

export function charmLevel(tier: NeutralTier, name: string): number {
    for (const [, set] of pairs(tier.charms)) for (const c of set as [string, number][]) if (c[0] === name) return c[1];
    return 1;
}
