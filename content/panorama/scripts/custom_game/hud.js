"use strict";
/** Интерфейс режима. Состояние целиком приходит с сервера через сетевые таблицы. */
(() => {
    const HEROES = "abaddon,abyssal_underlord,alchemist,ancient_apparition,antimage,arc_warden,axe,bane,batrider,beastmaster,bloodseeker,bounty_hunter,brewmaster,bristleback,broodmother,centaur,chaos_knight,chen,clinkz,crystal_maiden,dark_seer,dark_willow,dawnbreaker,dazzle,death_prophet,disruptor,doom_bringer,dragon_knight,drow_ranger,earth_spirit,earthshaker,elder_titan,ember_spirit,enchantress,enigma,faceless_void,furion,grimstroke,gyrocopter,hoodwink,huskar,jakiro,juggernaut,keeper_of_the_light,kunkka,legion_commander,leshrac,lich,life_stealer,lina,lion,lone_druid,luna,lycan,magnataur,marci,mars,medusa,meepo,mirana,monkey_king,morphling,muerta,naga_siren,necrolyte,nevermore,night_stalker,nyx_assassin,obsidian_destroyer,ogre_magi,omniknight,oracle,pangolier,phantom_assassin,phantom_lancer,phoenix,primal_beast,puck,pudge,pugna,queenofpain,rattletrap,razor,riki,rubick,sand_king,shadow_demon,shadow_shaman,shredder,silencer,skeleton_king,skywrath_mage,slardar,slark,snapfire,sniper,spectre,spirit_breaker,storm_spirit,sven,techies,templar_assassin,terrorblade,tidehunter,tinker,tiny,treant,troll_warlord,tusk,undying,ursa,vengefulspirit,venomancer,viper,visage,void_spirit,warlock,weaver,windrunner,winter_wyvern,wisp,witch_doctor,zuus".split(",");
    /** Живые игроки 0..23, боты с сотого номера. */
    const IDS = [];
    for (let i = 0; i < 24; i++)
        IDS.push(i);
    for (let i = 100; i < 108; i++)
        IDS.push(i);
    const $id = (id) => $("#" + id);
    const me = () => Players.GetLocalPlayer();
    const t = (key) => $.Localize("#" + key);
    const box = (parent, cls) => {
        const p = $.CreatePanel("Panel", parent, "");
        for (const c of cls.split(" "))
            p.AddClass(c);
        p.hittest = false;
        return p;
    };
    const label = (parent, cls, text) => {
        const l = $.CreatePanel("Label", parent, "");
        for (const c of cls.split(" "))
            l.AddClass(c);
        l.text = text;
        l.hittest = false;
        return l;
    };
    const game = () => CustomNetTables.GetTableValue("ld_game", "state");
    const playerRow = (id) => CustomNetTables.GetTableValue("ld_players", String(id));
    const list = (s) => (s == null || s === "" ? [] : s.split(","));
    const who = (id) => { var _a; return ((_a = playerRow(id)) === null || _a === void 0 ? void 0 : _a.name) || Players.GetPlayerName(id); };
    const setText = (id, text) => { $id(id).text = text; };
    const show = (id, on) => $id(id).SetHasClass("Hidden", !on);
    /** 12345 → 12,3к: крупные суммы читаются с одного взгляда. */
    const short = (n) => (n < 10000 ? String(n) : (Math.floor(n / 100) / 10).toFixed(n < 100000 ? 1 : 0) + "к");
    function fullPool() {
        let out = [];
        for (let i = 0;; i++) {
            const part = CustomNetTables.GetTableValue("ld_pool", String(i));
            if (part == null)
                return out;
            out = out.concat(list(part.names));
        }
    }
    /** Чем усиливается способность: 1 — посох, 2 — осколок, 3 — оба. */
    let upsMap;
    function upsOf(ability) {
        var _a;
        if (upsMap == null) {
            const map = {};
            let n = 0;
            for (let i = 0;; i++) {
                const part = CustomNetTables.GetTableValue("ld_pool", String(i));
                if (part == null)
                    break;
                list(part.names).forEach((name, k) => { map[name] = Number(part.ups[k]); n++; });
            }
            if (n === 0)
                return 0;
            upsMap = map;
        }
        return (_a = upsMap[ability]) !== null && _a !== void 0 ? _a : 0;
    }
    const itemIcon = (parent, name, cls) => {
        const img = $.CreatePanel("DOTAItemImage", parent, "");
        img.itemname = name;
        img.AddClass(cls);
        img.hittest = false;
        return img;
    };
    /** Посох и осколок у героя: съеденные тоже считаются. */
    function aghanim(ent) {
        let scepter = false;
        let shard = false;
        const e = ent;
        for (let i = 0; ent >= 0 && i < Entities.GetNumBuffs(e); i++) {
            const name = Buffs.GetName(e, Entities.GetBuff(e, i));
            if (name.indexOf("modifier_item_ultimate_scepter") === 0)
                scepter = true;
            if (name === "modifier_item_aghanims_shard")
                shard = true;
        }
        return [scepter, shard];
    }
    /** Чья способность: самое длинное имя героя в её начале. */
    function ownerOf(ability) {
        if (ability.indexOf("sandking_") === 0)
            return "npc_dota_hero_sand_king";
        const parts = ability.split("_");
        for (let n = parts.length - 1; n > 0; n--) {
            const name = parts.slice(0, n).join("_");
            if (HEROES.indexOf(name) >= 0)
                return "npc_dota_hero_" + name;
        }
        return "";
    }
    function abilityIcon(parent, name, cls, tip = true) {
        const a = $.CreatePanel("DOTAAbilityImage", parent, "");
        a.abilityname = name;
        a.AddClass(cls);
        a.hittest = tip;
        if (tip) {
            a.SetPanelEvent("onmouseover", () => $.DispatchEvent("DOTAShowAbilityTooltip", a, name));
            a.SetPanelEvent("onmouseout", () => $.DispatchEvent("DOTAHideAbilityTooltip", a));
        }
        return a;
    }
    function heroIcon(parent, name, cls, style = "icon") {
        const h = $.CreatePanel("DOTAHeroImage", parent, "");
        h.heroimagestyle = style;
        h.heroname = name;
        h.AddClass(cls);
        h.hittest = false;
        return h;
    }
    function portrait(parent, name, cls) {
        const i = $.CreatePanel("Image", parent, "");
        i.AddClass(cls);
        i.hittest = false;
        if (name !== "")
            i.SetImage("s2r://panorama/images/heroes/selection/" + name + "_png.vtex");
        return i;
    }
    // ---------- Центр: раунд, таймер, волна ----------
    let skillKey = "";
    function drawCore() {
        const g = game();
        show("LdTop", g != null);
        if (g == null)
            return;
        const left = Math.max(0, Math.ceil(g.endsAt - Game.GetGameTime()));
        const mine = playerRow(me());
        const prep = g.phase === "prep";
        const fight = g.phase === "fight";
        const rage = fight && left === 0;
        setText("LdRound", g.round > 0 ? t("ld_round") + " " + g.round : t("ld_" + g.phase));
        setText("LdTimer", g.phase === "over" ? "" : rage ? t("ld_rage") : String(left));
        const busy = fight && mine != null && !mine.done && mine.creeps > 0;
        const wave = g.round > 0 && (prep || fight);
        setText("LdWave", wave ? t(g.wave) + "  " + (busy ? g.waveSize - mine.creeps + "/" + g.waveSize : "×" + g.waveSize) : g.round > 0 ? "" : t("ld_sub_" + g.phase));
        const skills = wave ? g.waveSkills : "";
        if (skills !== skillKey) {
            skillKey = skills;
            const row = $id("LdWaveSkills");
            row.RemoveAndDeleteChildren();
            for (const a of list(skills))
                abilityIcon(row, a, "LdWaveIcon");
        }
        const total = g.phase === "ban" ? 20 : prep ? ([1, 3, 6, 9].indexOf(g.round) >= 0 ? 30 : 15) : fight ? 50 : 30;
        const rest = Math.max(0, Math.min(1, (g.endsAt - Game.GetGameTime()) / total));
        $id("LdBarFill").style.width = Math.round(rest * 1000) / 10 + "%";
        const core = $id("LdCore");
        core.SetHasClass("Fight", fight);
        core.SetHasClass("Urgent", !rage && left <= 5 && g.phase !== "over");
        core.SetHasClass("Rage", rage);
        core.SetHasClass("Boss", g.kind === "boss" && g.round > 0);
        show("LdReady", prep && !!(mine === null || mine === void 0 ? void 0 : mine.alive) && left > 3);
        $id("LdReady").SetHasClass("On", !!(mine === null || mine === void 0 ? void 0 : mine.ready));
        setText("LdReadyText", t((mine === null || mine === void 0 ? void 0 : mine.ready) ? "ld_ready_on" : "ld_ready"));
    }
    // ---------- Герои: четыре слева, четыре справа, по богатству ----------
    let peek = -1;
    /** Плитки создаём один раз и дальше только обновляем: иначе подсказка под курсором залипает. */
    const tiles = [];
    function tileAt(i) {
        if (tiles[i] != null)
            return tiles[i];
        const right = i >= 4;
        const root = $.CreatePanel("Button", $id(right ? "LdTeamR" : "LdTeamL"), "");
        root.AddClass("LdTile");
        const art = box(root, "LdTileArt");
        const hero = heroIcon(art, "", "LdTileHero", "landscape");
        box(art, "LdTileShade");
        box(root, "LdTileLine");
        const gold = label(root, "LdTileGold", "");
        const row = box(root, "LdLives");
        const tile = { id: -1, root, hero, gold, lives: [box(row, "LdLife"), box(row, "LdLife")] };
        root.SetPanelEvent("onactivate", () => {
            var _a, _b;
            const e = (_b = (_a = playerRow(tile.id)) === null || _a === void 0 ? void 0 : _a.ent) !== null && _b !== void 0 ? _b : -1;
            if (e < 0)
                return;
            GameUI.SetCameraTarget(e);
            $.Schedule(0.3, () => GameUI.SetCameraTarget(-1));
        });
        root.SetPanelEvent("onmouseover", () => openPeek(tile.id, i));
        root.SetPanelEvent("onmouseout", () => { peek = -1; show("LdPeek", false); });
        return (tiles[i] = tile);
    }
    function drawTeams() {
        const g = game();
        const rows = [];
        for (const id of IDS) {
            const p = playerRow(id);
            if (p != null)
                rows.push({ id, p });
        }
        rows.sort((a, b) => (b.p.alive ? 1 : 0) - (a.p.alive ? 1 : 0) || (a.p.alive ? b.p.worth - a.p.worth : a.p.place - b.p.place) || a.id - b.id);
        rows.slice(0, 8).forEach(({ id, p }, i) => {
            const tile = tileAt(i);
            const moved = tile.id !== id;
            tile.id = id;
            if (tile.hero.heroname !== p.hero)
                tile.hero.heroname = p.hero;
            tile.gold.text = p.alive ? short(p.worth) : "#" + p.place;
            tile.lives.forEach((l, k) => l.SetHasClass("Hidden", k >= p.aegis));
            tile.root.SetHasClass("Me", id === me());
            tile.root.SetHasClass("Dead", !p.alive);
            tile.root.SetHasClass("Duel", g != null && g.phase !== "over" && (g.duelA === id || g.duelB === id));
            tile.root.SetHasClass("Ok", !!p.alive && ((g === null || g === void 0 ? void 0 : g.phase) === "prep" ? !!p.ready : (g === null || g === void 0 ? void 0 : g.phase) === "fight" && !!p.done));
            if (moved && peek === i)
                openPeek(id, i);
        });
    }
    function openPeek(id, place) {
        const p = playerRow(id);
        if (p == null)
            return;
        peek = place;
        const card = $id("LdPeek");
        card.RemoveAndDeleteChildren();
        label(card, "LdPeekName", who(id));
        const line = box(card, "LdPeekRow");
        for (const a of list(p.abilities))
            abilityIcon(line, a, "LdPeekIcon", false);
        const items = box(card, "LdPeekRow");
        itemRow(items, p.ent, "LdPeekItem");
        aghanim(p.ent).forEach((on, i) => itemIcon(items, i === 0 ? "item_ultimate_scepter" : "item_aghanims_shard", "LdPeekItem").SetHasClass("LdNone", !on));
        // Карточка висит под своей плиткой, отсчёт от центра экрана.
        const x = place < 4 ? -(140 + (4 - place) * 126) + 63 : 140 + (place - 4) * 126 + 63;
        card.style.transform = "translateX(" + x + "px)";
        show("LdPeek", true);
    }
    function itemRow(parent, ent, cls) {
        for (let s = 0; s < 6; s++) {
            const item = ent >= 0 ? Entities.GetItemInSlot(ent, s) : -1;
            const img = $.CreatePanel("DOTAItemImage", parent, "");
            img.AddClass(cls);
            img.hittest = false;
            if (item >= 0)
                img.itemname = Abilities.GetAbilityName(item);
        }
    }
    // ---------- Карточка героя: портрет, характеристики, способности ----------
    const ATTRS = ["strength", "agility", "intelligence", "all"];
    const attrIcon = (parent, attr, cls) => {
        const i = $.CreatePanel("Image", parent, "");
        i.AddClass(cls);
        i.hittest = false;
        i.SetImage("s2r://panorama/images/primary_attribute_icons/primary_attribute_icon_" + attr + "_psd.vtex");
    };
    function heroStats(parent, name) {
        const s = CustomNetTables.GetTableValue("ld_heroes", name);
        if (s == null)
            return;
        const line = box(parent, "LdStats");
        for (const [attr, base, up] of [["strength", s.str, s.strUp], ["agility", s.agi, s.agiUp], ["intelligence", s.int, s.intUp]]) {
            const cell = box(line, "LdStat");
            cell.SetHasClass("Main", s.attr === attr || s.attr === "all");
            attrIcon(cell, attr, "LdStatIcon");
            label(cell, "LdStatBase", String(base));
            label(cell, "LdStatUp", "+" + up.toFixed(1));
        }
        const extra = box(parent, "LdExtra");
        label(extra, "LdExtraText", t("ld_speed") + " " + s.speed);
        label(extra, "LdExtraText", t(s.range > 200 ? "ld_ranged" : "ld_melee") + " " + s.range);
    }
    const abilitiesOf = (hero) => fullPool().filter(a => ownerOf(a) === hero);
    // ---------- Баны: один герой и одна способность ----------
    let banLook = "";
    let banKey = "";
    let stripKey = "-";
    const faces = {};
    function drawBans(mine) {
        var _a, _b;
        const banned = list((_a = game()) === null || _a === void 0 ? void 0 : _a.bans);
        const strip = $id("LdBanned");
        const fresh = banned.join() !== stripKey;
        stripKey = banned.join();
        if (fresh)
            strip.RemoveAndDeleteChildren();
        for (let i = 0; fresh && i < 16; i++) {
            const cell = box(strip, "LdBanCell");
            const n = banned[i];
            if (n == null)
                continue;
            if (n.indexOf("npc_") === 0)
                heroIcon(cell, n, "LdBanFill");
            else
                abilityIcon(cell, n, "LdBanFill");
        }
        const groups = $id("LdGroups");
        if (groups.GetChildCount() === 0) {
            for (const attr of ATTRS) {
                const group = box(groups, "LdGroup");
                const head = box(group, "LdGroupHead");
                attrIcon(head, attr, "LdGroupIcon");
                label(head, "LdGroupName", t("ld_attr_" + attr));
                const grid = box(group, "LdGrid");
                for (const short of HEROES) {
                    const name = "npc_dota_hero_" + short;
                    if (((_b = CustomNetTables.GetTableValue("ld_heroes", name)) === null || _b === void 0 ? void 0 : _b.attr) !== attr)
                        continue;
                    const face = (faces[short] = $.CreatePanel("Button", grid, ""));
                    face.AddClass("LdFace");
                    heroIcon(face, name, "LdFaceArt", "landscape");
                    box(face, "LdCross");
                    face.SetPanelEvent("onmouseover", () => { banLook = name; drawLook(); });
                    face.SetPanelEvent("onactivate", () => { banLook = name; drawLook(); });
                }
            }
        }
        for (const short of HEROES) {
            const face = faces[short];
            if (face != null)
                face.SetHasClass("Out", banned.indexOf("npc_dota_hero_" + short) >= 0);
        }
        const key = mine.join() + ":" + banned.length;
        if (key !== banKey) {
            banKey = key;
            drawLook();
        }
    }
    function drawLook() {
        var _a, _b, _c;
        const root = $id("LdLook");
        root.RemoveAndDeleteChildren();
        const mine = (_b = (_a = CustomNetTables.GetTableValue("ld_choice", String(me()))) === null || _a === void 0 ? void 0 : _a.options.split(",")) !== null && _b !== void 0 ? _b : ["", ""];
        const banned = list((_c = game()) === null || _c === void 0 ? void 0 : _c.bans);
        if (banLook === "") {
            label(root, "LdLookHint", t("ld_ban_hint"));
            return;
        }
        portrait(root, banLook, "LdLookArt");
        box(root, "LdLookFade");
        const info = box(root, "LdLookInfo");
        label(info, "LdLookName", t(banLook));
        heroStats(info, banLook);
        const send = (name) => () => {
            Game.EmitSound("ui.click_forward");
            GameEvents.SendCustomGameEventToServer("ld_ban", { name });
        };
        const b = $.CreatePanel("Button", info, "");
        b.AddClass("LdBanBtn");
        b.SetHasClass("Off", mine[0] !== "" || banned.indexOf(banLook) >= 0);
        label(b, "LdBanText", t(banned.indexOf(banLook) >= 0 ? "ld_banned" : mine[0] !== "" ? "ld_ban_used" : "ld_ban_this"));
        b.SetPanelEvent("onactivate", send(banLook));
        label(info, "LdLookSub", t(mine[1] !== "" ? "ld_ban_a_used" : "ld_ban_a"));
        const row = box(info, "LdLookRow");
        for (const a of abilitiesOf(banLook)) {
            const cell = $.CreatePanel("Button", row, "");
            cell.AddClass("LdLookAbility");
            cell.SetHasClass("Off", mine[1] !== "");
            cell.SetHasClass("Out", banned.indexOf(a) >= 0);
            abilityIcon(cell, a, "LdLookIcon", false);
            box(cell, "LdCross");
            cell.SetPanelEvent("onmouseover", () => $.DispatchEvent("DOTAShowAbilityTooltip", cell, a));
            cell.SetPanelEvent("onmouseout", () => $.DispatchEvent("DOTAHideAbilityTooltip", cell));
            cell.SetPanelEvent("onactivate", send(a));
        }
    }
    // ---------- Окно выбора ----------
    let hiddenByUser = false;
    let lastChoice = "";
    function drawChoice() {
        var _a, _b;
        const c = CustomNetTables.GetTableValue("ld_choice", String(me()));
        const banning = ((_a = game()) === null || _a === void 0 ? void 0 : _a.phase) === "ban";
        show("LdBans", banning);
        if (banning)
            drawBans(((c === null || c === void 0 ? void 0 : c.kind) === "ban" ? c.options : "").split(","));
        const open = c != null && c.kind !== "none" && c.kind !== "ban";
        const hero = open && c.kind === "hero";
        const root = $id("LdChoice");
        root.SetHasClass("Hero", hero);
        root.SetHasClass("Pick", open && !hero);
        root.SetHasClass("Four", open && (c.kind === "artifact" || c.kind === "charm"));
        const key = open ? c.kind + ":" + c.left + ":" + c.options : "";
        if (key !== lastChoice) {
            lastChoice = key;
            hiddenByUser = false;
            const opts = $id("LdOptions");
            opts.RemoveAndDeleteChildren();
            if (open)
                list(c.options).forEach((name, index) => {
                    var _a;
                    const card = $.CreatePanel("Button", opts, "");
                    card.AddClass("LdCard");
                    const pick = () => {
                        $.DispatchEvent("DOTAHideAbilityTooltip", card);
                        Game.EmitSound("ui.click_forward");
                        GameEvents.SendCustomGameEventToServer("ld_choose", { index });
                    };
                    if (hero) {
                        portrait(card, name, "LdPortrait");
                        box(card, "LdPortraitFade");
                        const info = box(card, "LdHeroInfo");
                        label(info, "LdHeroName", t(name));
                        heroStats(info, name);
                        const row = box(info, "LdHeroRow");
                        for (const a of abilitiesOf(name))
                            abilityIcon(row, a, "LdHeroIcon").SetPanelEvent("onactivate", pick);
                    }
                    else if (c.kind === "artifact" || c.kind === "charm") {
                        const row = box(card, "LdPickRow");
                        const img = $.CreatePanel("DOTAItemImage", row, "");
                        img.itemname = name;
                        img.AddClass("LdPickItem");
                        img.hittest = false;
                        label(box(row, "LdPickText"), "LdPickName", t("DOTA_Tooltip_ability_" + name));
                        card.SetPanelEvent("onmouseover", () => $.DispatchEvent("DOTAShowAbilityTooltip", card, name));
                        card.SetPanelEvent("onmouseout", () => $.DispatchEvent("DOTAHideAbilityTooltip", card));
                    }
                    else {
                        // Размытая иконка задаёт карточке её собственный цвет.
                        abilityIcon(card, name, "LdGlow", false);
                        box(card, "LdGlowShade");
                        const row = box(card, "LdPickRow");
                        abilityIcon(row, name, "LdPickIcon", false);
                        const text = box(row, "LdPickText");
                        label(text, "LdPickName", t("DOTA_Tooltip_ability_" + name));
                        const owner = ownerOf(name);
                        if (owner !== "") {
                            const by = box(text, "LdBy");
                            heroIcon(by, owner, "LdByFace");
                            label(by, "LdByName", t(owner));
                        }
                        const up = upsOf(name);
                        if (up > 0) {
                            const marks = box(card, "LdUps");
                            if (up % 2 === 1)
                                itemIcon(marks, "item_ultimate_scepter", "LdUp");
                            if (up >= 2)
                                itemIcon(marks, "item_aghanims_shard", "LdUp");
                        }
                        card.SetHasClass("Own", c.kind === "ability" && owner === ((_a = playerRow(me())) === null || _a === void 0 ? void 0 : _a.hero));
                        card.SetPanelEvent("onmouseover", () => $.DispatchEvent("DOTAShowAbilityTooltip", card, name));
                        card.SetPanelEvent("onmouseout", () => $.DispatchEvent("DOTAHideAbilityTooltip", card));
                    }
                    card.style.animationDelay = index * 0.03 + "s";
                    card.SetPanelEvent("onactivate", pick);
                });
        }
        show("LdChoice", open && !hiddenByUser);
        show("LdDim", banning || ((_b = game()) === null || _b === void 0 ? void 0 : _b.phase) === "hero");
        show("LdShow", open && hiddenByUser);
        if (!open)
            return;
        setText("LdChoiceTitle", t("ld_c_" + c.kind));
        setText("LdMore", c.left > 0 ? t("ld_more") + c.left : "");
        show("LdReroll", !!c.reroll);
        show("LdHide", !hero);
    }
    // ---------- Дуэль ----------
    let duelKey = "";
    let stake = 0;
    let folded = false;
    const past = [];
    let pastRound = 0;
    let sides = [];
    function buildSide(panel, id) {
        const root = $id(panel);
        root.RemoveAndDeleteChildren();
        const p = playerRow(id);
        portrait(root, p.hero, "LdSideArt");
        box(root, "LdSideFade");
        const info = box(root, "LdSideInfo");
        label(info, "LdSideName", who(id));
        const hpBox = box(info, "LdHp");
        const hp = box(hpBox, "LdHpFill");
        const hpText = label(hpBox, "LdHpText", "");
        const mp = box(box(info, "LdMp"), "LdMpFill");
        const abl = box(info, "LdSideRow");
        for (const a of list(p.abilities))
            abilityIcon(abl, a, "LdSideIcon");
        const gems = box(root, "LdAghs");
        const aghs = [itemIcon(gems, "item_ultimate_scepter", "LdAgh"), itemIcon(gems, "item_aghanims_shard", "LdAgh")];
        const items = box(info, "LdSideRow");
        const backers = box(info, "LdSideRow");
        return { id, hp, mp, hpText, items, aghs, backers, itemKey: "" };
    }
    function drawDuel() {
        var _a, _b, _c, _d, _e, _f;
        const g = game();
        const on = g != null && g.duelA >= 0 && (g.phase === "prep" || g.phase === "fight");
        show("LdDuel", on);
        if (g != null && g.duelWin >= 0 && g.round !== pastRound) {
            pastRound = g.round;
            past.push({ win: (_b = (_a = playerRow(g.duelWin)) === null || _a === void 0 ? void 0 : _a.hero) !== null && _b !== void 0 ? _b : "", round: g.round });
            if (past.length > 9)
                past.shift();
            const h = $id("LdHistory");
            h.RemoveAndDeleteChildren();
            for (const d of past)
                heroIcon(h, d.win, "LdPastFace");
        }
        if (!on)
            return;
        const key = g.round + ":" + g.duelA + ":" + g.duelB + ":" + ((_d = (_c = playerRow(g.duelA)) === null || _c === void 0 ? void 0 : _c.abilities) !== null && _d !== void 0 ? _d : "") + ":" + ((_f = (_e = playerRow(g.duelB)) === null || _e === void 0 ? void 0 : _e.abilities) !== null && _f !== void 0 ? _f : "");
        if (key !== duelKey) {
            if (key.split(":")[0] !== duelKey.split(":")[0]) {
                stake = 0;
                folded = false;
            }
            duelKey = key;
            sides = [buildSide("LdSideA", g.duelA), buildSide("LdSideB", g.duelB)];
            setText("LdBetAText", who(g.duelA));
            setText("LdBetBText", who(g.duelB));
        }
        const mine = playerRow(me());
        const fighting = me() === g.duelA || me() === g.duelB;
        const canBet = !!g.betsOpen && !fighting && !!(mine === null || mine === void 0 ? void 0 : mine.alive) && mine.bet === 0;
        show("LdStake", canBet);
        show("LdDuelBody", !folded);
        setText("LdDuelArrow", folded ? "+" : "–");
        setText("LdDuelState", g.duelWin >= 0 ? who(g.duelWin) + t("ld_won") : g.phase === "fight" ? t("ld_live") : g.betsOpen ? t("ld_open") : "");
        const live = g.phase === "fight" && g.duelWin < 0;
        $id("LdDuel").SetHasClass("Live", live);
        const free = live && !fighting && (!(mine === null || mine === void 0 ? void 0 : mine.alive) || !!mine.done);
        show("LdWatch", free);
        if (!free && watching)
            watch(false);
        let note = "";
        if (fighting && g.phase === "prep")
            note = t("ld_you_duel");
        else if (!fighting && mine != null && mine.bet > 0)
            note = t("ld_bet_done") + mine.bet + " → " + who(mine.betOn);
        setText("LdDuelNote", note);
        show("LdDuelNote", note !== "");
        for (const s of sides) {
            s.backers.RemoveAndDeleteChildren();
            for (const id of IDS) {
                const p = playerRow(id);
                if (p == null || p.bet <= 0 || p.betOn !== s.id)
                    continue;
                heroIcon(s.backers, p.hero, "LdBackFace");
                label(s.backers, "LdBackSum", short(p.bet));
            }
            $id(s === sides[0] ? "LdSideA" : "LdSideB").SetHasClass("Lost", g.duelWin >= 0 && g.duelWin !== s.id);
        }
        drawStake();
    }
    /** Камера держится на дуэли, пока идёт бой и пока игрок сам этого хочет. */
    let watching = false;
    function watch(on) {
        var _a, _b, _c, _d;
        watching = on;
        const own = playerRow(me());
        const target = on ? (_b = (_a = game()) === null || _a === void 0 ? void 0 : _a.duelA) !== null && _b !== void 0 ? _b : -1 : -1;
        GameUI.SetCameraTarget((target >= 0 ? (_d = (_c = playerRow(target)) === null || _c === void 0 ? void 0 : _c.ent) !== null && _d !== void 0 ? _d : -1 : -1));
        if (!on && own != null && own.ent >= 0) {
            GameUI.SetCameraTarget(own.ent);
            $.Schedule(0.3, () => { if (!watching)
                GameUI.SetCameraTarget(-1); });
        }
        setText("LdWatchText", t(on ? "ld_watch_off" : "ld_watch"));
    }
    function drawStake() {
        const gold = Players.GetGold(me());
        stake = Math.max(0, Math.min(stake, Math.floor(gold / 2)));
        setText("LdStakeSum", String(stake));
        for (const id of ["LdBetA", "LdBetB"])
            $id(id).SetHasClass("Off", stake <= 0);
    }
    function tickDuel() {
        var _a, _b;
        if (sides.length === 0 || folded || $id("LdDuel").BHasClass("Hidden"))
            return;
        for (const s of sides) {
            const e = ((_b = (_a = playerRow(s.id)) === null || _a === void 0 ? void 0 : _a.ent) !== null && _b !== void 0 ? _b : -1);
            if (e < 0)
                continue;
            const hp = Entities.GetHealth(e);
            const max = Math.max(1, Entities.GetMaxHealth(e));
            s.hp.style.width = Math.round((hp / max) * 1000) / 10 + "%";
            s.mp.style.width = Math.round((Entities.GetMana(e) / Math.max(1, Entities.GetMaxMana(e))) * 1000) / 10 + "%";
            s.hpText.text = hp + " / " + max;
            aghanim(e).forEach((on, i) => s.aghs[i].SetHasClass("On", on));
            let k = "";
            for (let i = 0; i < 6; i++)
                k += Entities.GetItemInSlot(e, i) + ",";
            if (k !== s.itemKey) {
                s.itemKey = k;
                s.items.RemoveAndDeleteChildren();
                itemRow(s.items, e, "LdSideItem");
            }
        }
    }
    function bet(target) {
        if (stake <= 0)
            return;
        Game.EmitSound("ui.click_forward");
        GameEvents.SendCustomGameEventToServer("ld_bet", { target, amount: stake });
    }
    // ---------- Своя сборка: осколки и порядок способностей ----------
    let held = -1;
    let kitKey = "";
    function drawKit() {
        var _a;
        const p = playerRow(me());
        const names = list(p === null || p === void 0 ? void 0 : p.abilities);
        const prep = ((_a = game()) === null || _a === void 0 ? void 0 : _a.phase) === "prep";
        show("LdKit", p != null && !!p.alive && names.length > 0);
        if (p == null)
            return;
        if (!prep || held >= names.length)
            held = -1;
        const row = $id("LdOrder");
        const key = names.join() + held + prep;
        const fresh = key !== kitKey;
        kitKey = key;
        if (fresh)
            row.RemoveAndDeleteChildren();
        if (fresh)
            names.forEach((name, i) => {
                const cell = $.CreatePanel("Button", row, "");
                cell.AddClass("LdOrderCell");
                cell.SetHasClass("Held", held === i);
                abilityIcon(cell, name, "LdOrderIcon", false);
                cell.SetPanelEvent("onmouseover", () => $.DispatchEvent("DOTAShowAbilityTooltip", cell, name));
                cell.SetPanelEvent("onmouseout", () => $.DispatchEvent("DOTAHideAbilityTooltip", cell));
                cell.SetPanelEvent("onactivate", () => {
                    var _a;
                    if (((_a = game()) === null || _a === void 0 ? void 0 : _a.phase) !== "prep")
                        return;
                    Game.EmitSound("ui.click_forward");
                    if (held < 0)
                        held = i;
                    else {
                        if (held !== i)
                            GameEvents.SendCustomGameEventToServer("ld_swap", { a: held, b: i });
                        held = -1;
                    }
                    drawKit();
                });
            });
        setText("LdKitHint", t(!prep ? "ld_kit" : held < 0 ? "ld_kit_swap" : "ld_kit_to"));
        show("LdShards", p.shardCost > 0);
        setText("LdShardsText", t("ld_shards") + " " + Math.min(p.shards, p.shardCost) + " / " + p.shardCost);
        $id("LdShardsFill").style.width = Math.round(Math.min(1, p.shards / Math.max(1, p.shardCost)) * 100) + "%";
    }
    // ---------- Урон ----------
    let taken = false;
    function drawDamage() {
        const d = CustomNetTables.GetTableValue("ld_damage", String(me()));
        const rows = d == null ? [] : list(taken ? d.taken : d.dealt);
        const sum = d == null ? 0 : taken ? d.takenSum : d.dealtSum;
        show("LdDamage", d != null);
        $id("LdTabOut").SetHasClass("On", !taken);
        $id("LdTabIn").SetHasClass("On", taken);
        setText("LdDamageSum", sum > 0 ? short(sum) : "");
        const root = $id("LdDamageRows");
        root.RemoveAndDeleteChildren();
        for (const r of rows) {
            const [name, value] = [r.slice(0, r.lastIndexOf(":")), Number(r.slice(r.lastIndexOf(":") + 1))];
            const row = box(root, "LdDmg");
            const part = Math.round((value / Math.max(1, sum)) * 100);
            box(row, "LdDmgFill").style.width = Math.max(2, part) + "%";
            const line = box(row, "LdDmgLine");
            if (name === "attack" || name.indexOf("item_") === 0) {
                const img = $.CreatePanel("DOTAItemImage", line, "");
                img.itemname = name === "attack" ? "item_broadsword" : name;
                img.AddClass("LdDmgIcon");
            }
            else
                abilityIcon(line, name, "LdDmgIcon", false);
            label(line, "LdDmgName", name === "attack" ? t("ld_attack") : t("DOTA_Tooltip_ability_" + name));
            label(line, "LdDmgSum", short(value));
            label(line, "LdDmgPart", part + "%");
        }
    }
    // ---------- Лента событий ----------
    function feed(e) {
        var _a, _b;
        const hero = e.name !== "" ? t(e.name) : "";
        const line = box($id("LdFeed"), "LdNews");
        line.SetHasClass("Mine", e.who === me());
        line.SetHasClass("Bad", e.text === "life" || e.text === "bet_lose" || e.text === "out");
        const clear = e.text === "clear";
        const face = clear ? ((_b = (_a = playerRow(e.who)) === null || _a === void 0 ? void 0 : _a.hero) !== null && _b !== void 0 ? _b : "") : e.name;
        if (face !== "")
            heroIcon(line, face, "LdNewsFace");
        // Знак суммы стоит в конце строки перевода, переносим его к числу.
        const text = (clear ? who(e.who) + t("ld_f_clear") : hero + t("ld_t_" + e.text)).trim();
        const sign = /[+-]$/.test(text) ? text.slice(-1) : "";
        label(line, "LdNewsText", sign === "" ? text : text.slice(0, -1).trim().replace(/,$/, ""));
        label(line, "LdNewsSum", sign + e.value);
        $.Schedule(4, () => line.AddClass("Gone"));
        line.DeleteAsync(4.5);
    }
    function drawOver() {
        var _a, _b;
        const g = game();
        const over = g != null && g.phase === "over" && g.winner >= 0;
        show("LdOver", over);
        if (!over)
            return;
        $id("LdOverHero").SetImage("s2r://panorama/images/heroes/selection/" + ((_b = (_a = playerRow(g.winner)) === null || _a === void 0 ? void 0 : _a.hero) !== null && _b !== void 0 ? _b : "") + "_png.vtex");
        setText("LdOverName", who(g.winner));
    }
    function redraw() {
        drawCore();
        drawTeams();
        drawChoice();
        drawDuel();
        drawDamage();
        drawKit();
        drawOver();
    }
    function tick() {
        drawCore();
        tickDuel();
        $.Schedule(0.1, tick);
    }
    // ---------- Кнопки ----------
    const click = (id, f) => $id(id).SetPanelEvent("onactivate", f);
    click("LdHide", () => { hiddenByUser = true; drawChoice(); });
    click("LdShow", () => { hiddenByUser = false; drawChoice(); });
    click("LdReroll", () => GameEvents.SendCustomGameEventToServer("ld_reroll", {}));
    click("LdReady", () => {
        Game.EmitSound("ui.click_forward");
        GameEvents.SendCustomGameEventToServer("ld_ready", {});
    });
    click("LdDuelHead", () => { folded = !folded; drawDuel(); });
    click("LdWatch", () => watch(!watching));
    setText("LdWatchText", t("ld_watch"));
    click("LdBetA", () => { var _a, _b; return bet((_b = (_a = game()) === null || _a === void 0 ? void 0 : _a.duelA) !== null && _b !== void 0 ? _b : -1); });
    click("LdBetB", () => { var _a, _b; return bet((_b = (_a = game()) === null || _a === void 0 ? void 0 : _a.duelB) !== null && _b !== void 0 ? _b : -1); });
    click("LdTabOut", () => { taken = false; drawDamage(); });
    click("LdTabIn", () => { taken = true; drawDamage(); });
    for (const [name, share] of [["10%", 10], ["20%", 20], ["30%", 30], [t("ld_max"), 50]]) {
        const chip = $.CreatePanel("Button", $id("LdChips"), "");
        chip.AddClass("LdChip");
        label(chip, "LdChipText", name);
        chip.SetPanelEvent("onactivate", () => {
            stake = Math.floor((Players.GetGold(me()) * share) / 100);
            Game.EmitSound("ui.click_forward");
            drawStake();
        });
    }
    CustomNetTables.SubscribeNetTableListener("ld_game", redraw);
    CustomNetTables.SubscribeNetTableListener("ld_players", () => { drawCore(); drawTeams(); drawDuel(); drawKit(); });
    CustomNetTables.SubscribeNetTableListener("ld_choice", drawChoice);
    CustomNetTables.SubscribeNetTableListener("ld_damage", drawDamage);
    CustomNetTables.SubscribeNetTableListener("ld_heroes", () => { $id("LdGroups").RemoveAndDeleteChildren(); drawChoice(); });
    GameEvents.Subscribe("ld_toast", feed);
    GameEvents.Subscribe("ld_look", e => {
        const ent = e.ent;
        GameUI.SetCameraTarget(ent);
        watching = false;
        $.Schedule(0.4, () => { if (!watching)
            GameUI.SetCameraTarget(-1); });
        GameUI.SelectUnit(ent, false);
    });
    // Верхняя панель Доты и счёт смертей здесь не нужны, на их месте наши.
    for (const ui of [
        DotaDefaultUIElement_t.DOTA_DEFAULT_UI_TOP_TIMEOFDAY, DotaDefaultUIElement_t.DOTA_DEFAULT_UI_TOP_HEROES,
        DotaDefaultUIElement_t.DOTA_DEFAULT_UI_TOP_BAR_BACKGROUND, DotaDefaultUIElement_t.DOTA_DEFAULT_UI_FLYOUT_SCOREBOARD,
        DotaDefaultUIElement_t.DOTA_DEFAULT_UI_QUICK_STATS,
    ])
        GameUI.SetDefaultUIEnabled(ui, false);
    redraw();
    tick();
})();
