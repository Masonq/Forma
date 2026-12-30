import { BaseItem, registerAbility } from "../lib/dota_ts_adapter";

/** Книги лишь передают действие режиму: вся логика в GameMode. */
function read(item: CDOTA_Item_Lua, kind: "random" | "chosen" | "slot") {
    const hero = item.GetCaster() as CDOTA_BaseNPC_Hero;
    if (!hero.IsRealHero()) return;
    GameRules.Addon.Later("книга", () => {
        if (item.IsNull() || hero.IsNull() || !GameRules.Addon.UseTome(hero.GetPlayerOwnerID(), kind)) return;
        GameRules.Addon.EatTome(hero, item);
    });
}

@registerAbility()
export class item_ld_tome_random extends BaseItem {
    OnSpellStart() { read(this, "random"); }
}
@registerAbility()
export class item_ld_tome_chosen extends BaseItem {
    OnSpellStart() { read(this, "chosen"); }
}
@registerAbility()
export class item_ld_tome_slot extends BaseItem {
    OnSpellStart() { read(this, "slot"); }
}
