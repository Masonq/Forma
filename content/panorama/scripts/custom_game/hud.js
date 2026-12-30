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
    /** Длинные ники сокращаем: иначе они наезжают на соседей. */
    const NICK = 14;
    const who = (id) => {
        var _a;
        const full = ((_a = playerRow(id)) === null || _a === void 0 ? void 0 : _a.name) || Players.GetPlayerName(id);
        return full.length > NICK ? full.slice(0, NICK - 1).trim() + "…" : full;
    };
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
            goTo(e);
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
    /** Ряд способностей: сколько бы их ни было, помещаются в одну строку. */
    function fitRow(row, names, cls, width, size) {
        const side = Math.min(size, Math.floor(width / Math.max(1, names.length)) - 4) + "px";
        for (const a of names) {
            const icon = abilityIcon(row, a, cls);
            icon.style.width = side;
            icon.style.height = side;
        }
    }
    /** Ведёт камеру к герою и отпускает, только когда доехала: раньше она застревала на полпути. */
    let trip = 0;
    function goTo(ent) {
        const id = ++trip;
        GameUI.MoveCameraToEntity(ent);
        GameUI.SetCameraTarget(ent);
        const wait = (left) => {
            if (id !== trip)
                return;
            const at = Entities.GetAbsOrigin(ent);
            const cam = GameUI.GetCameraLookAtPosition();
            const near = at != null && Math.abs(at[0] - cam[0]) < 200 && Math.abs(at[1] - cam[1]) < 200;
            if (near || left <= 0)
                GameUI.SetCameraTarget(-1);
            else
                $.Schedule(0.05, () => wait(left - 1));
        };
        $.Schedule(0.15, () => wait(40));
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
    let choicePhase = "";
    let picks = [];
    /** Строка из словаря Доты; пусто, если такой нет. */
    const word = (key) => {
        const s = $.Localize("#" + key);
        return s === "#" + key || s === key ? "" : s;
    };
    /** Карточка нейтрального предмета: что он делает, видно сразу, без наведения. */
    function forgeCard(card, name, stats) {
        var _a;
        itemIcon(card, name, "LdForgeArt");
        const info = box(card, "LdForgeInfo");
        const key = "DOTA_Tooltip_ability_" + name;
        const top = box(info, "LdForgeTop");
        label(top, "LdForgeName", t(key));
        const rich = (cls, text) => {
            const l = label(info, cls, "");
            l.html = true;
            l.text = text;
        };
        for (const pair of stats.split(";")) {
            const [stat, value] = pair.split("=");
            let text = value === undefined ? "" : word(key + "_" + stat);
            if (text === "")
                continue;
            const percent = text.charAt(0) === "%";
            if (percent)
                text = text.slice(1);
            const sign = text.charAt(0) === "-" ? "–" : "+";
            text = text.replace(/^[+-]/, "").replace(/\$(\w+)/, (_, k) => word("dota_ability_variable_" + k));
            rich(text.indexOf("#e03e2e") >= 0 ? "LdForgeStat Bad" : "LdForgeStat", "<b>" + sign + Math.abs(Number(value)) + (percent ? "%" : "") + "</b> " + text);
        }
        const raw = word(key + "_Description");
        if (stats !== "" || raw === "")
            return;
        const full = (_a = GameUI.ReplaceDOTAAbilitySpecialValues(name, raw)) !== null && _a !== void 0 ? _a : raw;
        // Заголовок вида «Активное: Название» превращаем в метку, остальное — описание.
        const head = full.match(/<h1>(.*?)<\/h1>/);
        const body = full.replace(/<h1>.*?<\/h1>/, "").split("<h1>")[0].replace(/<br\s*\/?>/g, " ").replace(/%%/g, "%").trim();
        if (head != null)
            label(top, "LdForgeKind", head[1].split(":")[0]);
        rich("LdForgeText", body);
    }
    let hiddenByUser = false;
    let lastChoice = "";
    function drawChoice() {
        var _a, _b, _c, _d, _e;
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
        const forge = open && c.kind === "craft";
        root.SetHasClass("Forge", forge);
        // Начался бой — окно не должно закрывать героя.
        const phase = (_c = (_b = game()) === null || _b === void 0 ? void 0 : _b.phase) !== null && _c !== void 0 ? _c : "";
        if (phase !== choicePhase) {
            choicePhase = phase;
            if (phase === "fight" && open)
                hiddenByUser = true;
        }
        const key = open ? c.kind + ":" + c.left + ":" + c.options : "";
        if (key !== lastChoice) {
            lastChoice = key;
            hiddenByUser = phase === "fight";
            if (forge)
                setText("LdTier", t("ld_tier") + ((_d = c.tier) !== null && _d !== void 0 ? _d : 1));
            picks = [];
            const opts = $id("LdOptions");
            opts.RemoveAndDeleteChildren();
            const cols = forge ? [box(opts, "LdCol Things"), box(opts, "LdCol Charms")] : [];
            cols.forEach((col, i) => label(col, "LdColHead", t(i === 0 ? "ld_artifact" : "ld_charm")));
            if (open)
                list(c.options).forEach((name, index) => {
                    var _a, _b, _c, _d, _e;
                    const second = index >= ((_a = c.split) !== null && _a !== void 0 ? _a : 0);
                    const card = $.CreatePanel("Button", forge ? cols[second ? 1 : 0] : opts, "");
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
                    else if (forge) {
                        forgeCard(card, name, second ? (_d = ((_b = c.stats) !== null && _b !== void 0 ? _b : "").split("|")[index - ((_c = c.split) !== null && _c !== void 0 ? _c : 0)]) !== null && _d !== void 0 ? _d : "" : "");
                        picks.push([card, name]);
                    }
                    else {
                        abilityIcon(card, name, "LdPickArt", false);
                        box(card, "LdPickFade");
                        const foot = box(card, "LdPickFoot");
                        label(foot, "LdPickName", t("DOTA_Tooltip_ability_" + name));
                        const owner = ownerOf(name);
                        if (owner !== "")
                            heroIcon(card, owner, "LdPickOwner");
                        const up = upsOf(name);
                        const marks = box(card, "LdUps");
                        if (up % 2 === 1)
                            itemIcon(marks, "item_ultimate_scepter", "LdUp");
                        if (up >= 2)
                            itemIcon(marks, "item_aghanims_shard", "LdUp");
                        card.SetHasClass("Own", c.kind === "ability" && owner === ((_e = playerRow(me())) === null || _e === void 0 ? void 0 : _e.hero));
                    }
                    if (!hero) {
                        card.SetPanelEvent("onmouseover", () => $.DispatchEvent("DOTAShowAbilityTooltip", card, name));
                        card.SetPanelEvent("onmouseout", () => $.DispatchEvent("DOTAHideAbilityTooltip", card));
                    }
                    card.style.animationDelay = index * 0.03 + "s";
                    card.SetPanelEvent("onactivate", pick);
                });
        }
        for (const [card, name] of picks)
            card.SetHasClass("Picked", list(c === null || c === void 0 ? void 0 : c.picked).indexOf(name) >= 0);
        show("LdChoice", open && !hiddenByUser);
        show("LdDim", banning || ((_e = game()) === null || _e === void 0 ? void 0 : _e.phase) === "hero");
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
    let folded = false;
    /** Шаг кнопок − и +, доля золота. */
    const STEP = 0.1;
    let sides = [];
    const maxBet = () => Math.floor(Players.GetGold(me()) / 2);
    function buildSide(panel, id) {
        const root = $id(panel);
        root.RemoveAndDeleteChildren();
        const p = playerRow(id);
        const info = box(root, "LdSideInfo");
        const top = box(info, "LdSideTop");
        const face = box(top, "LdSideFace");
        heroIcon(face, p.hero, "LdSideArt", "landscape");
        const level = label(face, "LdSideLevel", "");
        const bars = box(top, "LdSideBars");
        label(bars, "LdSideName", who(id));
        const hpBox = box(bars, "LdHp");
        const hp = box(hpBox, "LdHpFill");
        const hpText = label(hpBox, "LdHpText", "");
        const mp = box(box(bars, "LdMp"), "LdMpFill");
        fitRow(box(info, "LdSideRow"), list(p.abilities), "LdSideIcon", 266, 39);
        const low = box(info, "LdSideRow");
        const items = box(low, "LdSideItems");
        const gems = box(low, "LdAghs");
        const aghs = [itemIcon(gems, "item_ultimate_scepter", "LdAgh"), itemIcon(gems, "item_aghanims_shard", "LdAgh")];
        const backers = box(root, "LdFans");
        const bets = box(root, "LdBetBox");
        const button = (parent, cls, text, f) => {
            const b = $.CreatePanel("Button", parent, "");
            for (const x of cls.split(" "))
                b.AddClass(x);
            b.SetPanelEvent("onactivate", f);
            return label(b, "LdBtnText", text);
        };
        const move = (k) => () => {
            const s = sides[panel === "LdSideA" ? 0 : 1];
            const step = Math.max(1, Math.round(Players.GetGold(me()) * STEP));
            s.stake = k === 0 ? maxBet() : Math.max(0, Math.min(maxBet(), s.stake + k * step));
            Game.EmitSound("ui.click_forward");
            drawStake();
        };
        const row = box(bets, "LdStepRow");
        button(row, "LdStep", "–", move(-1));
        const sum = label(row, "LdStepSum", "0");
        button(row, "LdStep Plus", "+", move(1));
        const max = button(bets, "LdMax", "", move(0));
        const go = button(bets, "LdGo", "", () => {
            const s = sides[panel === "LdSideA" ? 0 : 1];
            if (s.stake > 0)
                sendBet(id, s.stake);
        });
        // Сразу стоит пятая часть золота: можно поставить одним нажатием.
        const stake = Math.min(maxBet(), Math.floor(Players.GetGold(me()) / 5));
        return { id, hp, mp, hpText, level, items, aghs, backers, crowd: "-", itemKey: "", stake, box: bets, sum, max, go, goBtn: go.GetParent() };
    }
    function drawDuel() {
        var _a, _b, _c, _d;
        const g = game();
        const on = g != null && g.duelA >= 0 && (g.phase === "prep" || g.phase === "fight");
        show("LdDuel", on);
        if (!on)
            return;
        const key = g.round + ":" + g.duelA + ":" + g.duelB + ":" + ((_b = (_a = playerRow(g.duelA)) === null || _a === void 0 ? void 0 : _a.abilities) !== null && _b !== void 0 ? _b : "") + ":" + ((_d = (_c = playerRow(g.duelB)) === null || _c === void 0 ? void 0 : _c.abilities) !== null && _d !== void 0 ? _d : "");
        if (key !== duelKey) {
            if (key.split(":")[0] !== duelKey.split(":")[0]) {
                folded = false;
            }
            duelKey = key;
            sides = [buildSide("LdSideA", g.duelA), buildSide("LdSideB", g.duelB)];
        }
        const mine = playerRow(me());
        const fighting = me() === g.duelA || me() === g.duelB;
        const canBet = !!g.betsOpen && !fighting && !!(mine === null || mine === void 0 ? void 0 : mine.alive);
        const open = canBet && mine.bet === 0;
        for (const s of sides) {
            s.box.SetHasClass("Hidden", !open);
            s.backers.SetHasClass("Hidden", open);
        }
        betting = open;
        show("LdUndo", canBet && mine.bet > 0);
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
        const pot = [];
        for (const s of sides) {
            let crowd = "";
            let sum = 0;
            for (const id of IDS) {
                const p = playerRow(id);
                if (p == null || p.bet <= 0 || p.betOn !== s.id)
                    continue;
                sum += p.bet;
                crowd += "," + p.hero + ":" + p.bet + (id === me() ? ":me" : "");
            }
            pot.push(sum);
            if (crowd !== s.crowd) {
                s.crowd = crowd;
                s.backers.RemoveAndDeleteChildren();
                for (const row of list(crowd.slice(1))) {
                    const [hero, gold, own] = row.split(":");
                    const fan = box(s.backers, own ? "LdFan Me" : "LdFan");
                    heroIcon(fan, hero, "LdBackFace");
                    label(fan, "LdFanSum", short(Number(gold)));
                }
            }
            $id(s === sides[0] ? "LdSideA" : "LdSideB").SetHasClass("Lost", g.duelWin >= 0 && g.duelWin !== s.id);
        }
        const total = pot[0] + pot[1];
        show("LdPot", total > 0);
        if (total > 0) {
            // Меньшей стороне оставляем место под сумму.
            const share = Math.max(18, Math.min(82, (pot[0] / total) * 100));
            $id("LdPotA").style.width = Math.round(share) + "%";
            setText("LdPotAText", short(pot[0]));
            setText("LdPotBText", short(pot[1]));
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
        trip++;
        GameUI.SetCameraTarget((target >= 0 ? (_d = (_c = playerRow(target)) === null || _c === void 0 ? void 0 : _c.ent) !== null && _d !== void 0 ? _d : -1 : -1));
        if (!on && own != null && own.ent >= 0)
            goTo(own.ent);
        setText("LdWatchText", t(on ? "ld_watch_off" : "ld_watch"));
    }
    let betting = false;
    function drawStake() {
        var _a, _b;
        const top = maxBet();
        const left = Math.max(0, Math.ceil(((_b = (_a = game()) === null || _a === void 0 ? void 0 : _a.endsAt) !== null && _b !== void 0 ? _b : 0) - Game.GetGameTime()));
        const put = (l, text) => { if (l.text !== text)
            l.text = text; };
        for (const s of sides) {
            s.stake = Math.min(s.stake, top);
            put(s.sum, String(s.stake));
            put(s.max, t("ld_max") + " " + top);
            put(s.go, t("ld_bet_go") + " (" + left + ")");
            s.goBtn.SetHasClass("Off", s.stake <= 0);
        }
    }
    function tickDuel() {
        var _a, _b;
        if (betting)
            drawStake();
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
            s.level.text = String(Entities.GetLevel(e));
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
    function sendBet(target, amount) {
        Game.EmitSound("ui.click_forward");
        GameEvents.SendCustomGameEventToServer("ld_bet", { target, amount });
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
                const side = Math.min(48, Math.floor(264 / names.length) - 4) + "px";
                cell.style.width = side;
                cell.style.height = side;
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
        var _a, _b, _c;
        const hero = e.name !== "" ? t(e.name) : "";
        const feedBox = $id("LdFeed");
        // Не больше четырёх строк: выше начинается панель дуэли.
        for (let i = 0; i < feedBox.GetChildCount() - 3; i++)
            (_a = feedBox.GetChild(i)) === null || _a === void 0 ? void 0 : _a.AddClass("Old");
        const line = box(feedBox, "LdNews");
        line.SetHasClass("Mine", e.who === me());
        line.SetHasClass("Bad", e.text === "life" || e.text === "bet_lose" || e.text === "out");
        const clear = e.text === "clear";
        const face = clear ? ((_c = (_b = playerRow(e.who)) === null || _b === void 0 ? void 0 : _b.hero) !== null && _c !== void 0 ? _c : "") : e.name;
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
        var _a, _b, _c, _d;
        const g = game();
        const over = g != null && g.phase === "over" && g.winner >= 0;
        show("LdOver", over);
        if (!over)
            return;
        $id("LdOverHero").SetImage("s2r://panorama/images/heroes/selection/" + ((_b = (_a = playerRow(g.winner)) === null || _a === void 0 ? void 0 : _a.hero) !== null && _b !== void 0 ? _b : "") + "_png.vtex");
        setText("LdOverName", who(g.winner));
        const place = (_d = (_c = playerRow(me())) === null || _c === void 0 ? void 0 : _c.place) !== null && _d !== void 0 ? _d : 0;
        setText("LdOverMine", g.winner === me() ? t("ld_over_win") : t("ld_over_place").replace("%d", String(place)));
        const table = $id("LdOverTable");
        table.RemoveAndDeleteChildren();
        const rows = IDS.filter(id => playerRow(id) != null).sort((a, b) => playerRow(a).place - playerRow(b).place);
        for (const id of rows) {
            const p = playerRow(id);
            const row = box(table, "LdOverRow" + (id === me() ? " Me" : "") + (p.place === 1 ? " First" : ""));
            label(row, "LdOverPlace", String(p.place));
            heroIcon(row, p.hero, "LdOverFace", "landscape");
            label(row, "LdOverNick", who(id));
            fitRow(box(row, "LdOverSkills"), list(p.abilities), "LdOverSkill", 230, 34);
            label(row, "LdOverGold", short(p.worth));
        }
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
    let bare;
    function tick() {
        var _a;
        // Магазин открывается справа: свои панели на это время убираем.
        const shop = Game.IsShopOpen();
        show("LdRight", !shop);
        $id("LdChoice").SetHasClass("ShopOver", shop);
        const phase = (_a = game()) === null || _a === void 0 ? void 0 : _a.phase;
        const clean = phase === "ban" || phase === "hero";
        if (clean !== bare) {
            bare = clean;
            for (const ui of [DotaDefaultUIElement_t.DOTA_DEFAULT_UI_ACTION_PANEL, DotaDefaultUIElement_t.DOTA_DEFAULT_UI_ACTION_MINIMAP, DotaDefaultUIElement_t.DOTA_DEFAULT_UI_INVENTORY_PANEL]) {
                GameUI.SetDefaultUIEnabled(ui, !clean);
            }
        }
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
    click("LdUndo", () => sendBet(-1, 0));
    click("LdTabOut", () => { taken = false; drawDamage(); });
    click("LdTabIn", () => { taken = true; drawDamage(); });
    CustomNetTables.SubscribeNetTableListener("ld_game", redraw);
    CustomNetTables.SubscribeNetTableListener("ld_players", () => { drawCore(); drawTeams(); drawDuel(); drawKit(); });
    CustomNetTables.SubscribeNetTableListener("ld_choice", drawChoice);
    CustomNetTables.SubscribeNetTableListener("ld_damage", drawDamage);
    CustomNetTables.SubscribeNetTableListener("ld_heroes", () => { $id("LdGroups").RemoveAndDeleteChildren(); drawChoice(); });
    GameEvents.Subscribe("ld_toast", feed);
    GameEvents.Subscribe("ld_look", e => {
        const ent = e.ent;
        watching = false;
        goTo(ent);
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
