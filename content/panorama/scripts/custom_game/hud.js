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
    /** Подсказка способности. Помним, чья она: у удалённой иконки «мышь ушла» не наступает, и подсказка висит вечно. */
    let tipOn = null;
    function hover(p, name) {
        p.SetPanelEvent("onmouseover", () => { tipOn = p; $.DispatchEvent("DOTAShowAbilityTooltip", p, name); });
        p.SetPanelEvent("onmouseout", () => { tipOn = null; $.DispatchEvent("DOTAHideAbilityTooltip", p); });
    }
    function wipe(root) {
        let at = tipOn;
        while (at != null && at !== root)
            at = at.GetParent();
        if (at != null && tipOn != null) {
            $.DispatchEvent("DOTAHideAbilityTooltip", tipOn);
            tipOn = null;
        }
        root.RemoveAndDeleteChildren();
    }
    const game = () => CustomNetTables.GetTableValue("ld_game", "state");
    const playerRow = (id) => CustomNetTables.GetTableValue("ld_players", String(id));
    const list = (s) => (s == null || s === "" ? [] : s.split(","));
    /** Длинные ники сокращаем: иначе они наезжают на соседей. */
    const NICK = 16;
    const who = (id) => {
        var _a;
        const bot = (_a = playerRow(id)) === null || _a === void 0 ? void 0 : _a.name;
        const full = letters(bot ? t(bot) : Players.GetPlayerName(id));
        return full.length > NICK ? full.slice(0, NICK - 1).join("").trim() + "…" : full.join("");
    };
    /** Делит строку на видимые знаки: составной смайлик или флаг считается одним и пополам не режется. */
    function letters(text) {
        var _a;
        const out = [];
        let flag = false;
        let glue = false;
        for (const ch of Array.from(text)) {
            const c = (_a = ch.codePointAt(0)) !== null && _a !== void 0 ? _a : 0;
            const region = c >= 0x1f1e6 && c <= 0x1f1ff;
            const extra = c === 0x200d || c === 0xfe0f || c === 0x20e3 || (c >= 0x1f3fb && c <= 0x1f3ff) || (c >= 0x300 && c <= 0x36f);
            if (out.length > 0 && (extra || glue || (region && flag)))
                out[out.length - 1] += ch;
            else
                out.push(ch);
            flag = region && !flag;
            glue = c === 0x200d;
        }
        return out;
    }
    /** Цвет игрока один и тот же везде: на плитке, в дуэли, в сообщениях. */
    const COLORS = ["#4f7dff", "#5fe3b0", "#c05cff", "#f3d447", "#ff8f3f", "#ff83bd", "#a9c84a", "#62d3f5"];
    const colorOf = (id) => COLORS[Math.max(0, IDS.filter(i => playerRow(i) != null).indexOf(id)) % 8];
    const setText = (id, text) => { $id(id).text = text; };
    const show = (id, on) => $id(id).SetHasClass("Hidden", !on);
    /** 12345 → 12,3к, 1234567 → 1,2 млн: крупные суммы читаются с одного взгляда. */
    const short = (n) => {
        if (n < 10000)
            return String(n);
        const [part, word] = n < 1000000 ? [n / 1000, t("ld_k")] : [n / 1000000, t("ld_m")];
        const cut = part < 100 ? Math.floor(part * 10) / 10 : Math.floor(part);
        return String(cut).replace(".", t("ld_dot")) + word;
    };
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
            hover(a, name);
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
    // ---------- Ширина экрана ----------
    /** Высота интерфейса всегда 1080, а ширина зависит от экрана: 1920 при 16:9, 1728 при 16:10, 1440 при 4:3. */
    let screen = 1920;
    let fit = "100%";
    /** Уже этого окно выбора по центру ложится на ставки: показываем его сбоку. */
    const TIGHT = 1700;
    function measure() {
        const root = $.GetContextPanel();
        const w = root != null && root.actuallayoutwidth > 0 ? Math.round(root.actuallayoutwidth / Math.max(0.01, root.actualuiscale_x)) : 1920;
        if (w === screen)
            return;
        screen = w;
        // Драфт и итоги рассчитаны на полную ширину: на узком экране уменьшаем их целиком.
        fit = Math.min(100, Math.floor((w / 1920) * 100)) + "%";
        for (const id of ["LdDraft", "LdOver"])
            $id(id).style.uiScale = fit;
        $id("LdChoice").SetHasClass("Shift", w < 1900);
        lastChoice = "";
        drawChoice();
    }
    // ---------- Раунд, таймер, волна ----------
    let skillKey = "";
    let inField = false;
    const pad = (n) => (n < 10 ? "0" : "") + n;
    function drawCore() {
        const g = game();
        const mine = playerRow(me());
        const prep = (g === null || g === void 0 ? void 0 : g.phase) === "prep";
        const fight = (g === null || g === void 0 ? void 0 : g.phase) === "fight";
        const drafting = (g === null || g === void 0 ? void 0 : g.phase) === "ban" || (g === null || g === void 0 ? void 0 : g.phase) === "hero";
        const field = g != null && (prep || fight);
        show("LdCore", field);
        show("LdTeam", field);
        show("LdClock", field);
        show("LdMenu", field);
        show("LdDraft", drafting);
        inField = field;
        if (g == null)
            return;
        const left = Math.max(0, Math.ceil(g.endsAt - Game.GetGameTime()));
        if (drafting) {
            setText("LdDraftTimer", "0:" + pad(left));
            $id("LdDraftTimer").SetHasClass("Urgent", left <= 5);
            return;
        }
        const clock = Math.max(0, Math.floor(Game.GetDOTATime(false, false)));
        setText("LdClock", Math.floor(clock / 60) + ":" + pad(clock % 60));
        const rage = fight && left === 0;
        setText("LdRound", String(g.round));
        // Таймер вышел: дальше растёт уровень ярости, по единице в секунду, как у самих крипов.
        setText("LdTimer", rage ? t("ld_rage") + "  " + Math.max(0, Math.floor(Game.GetGameTime() - g.endsAt)) : "0:" + pad(left));
        const busy = fight && mine != null && !mine.done && mine.creeps > 0;
        setText("LdWave", field ? t(g.wave) + " (" + (fight ? (busy ? g.waveSize - mine.creeps : g.waveSize) + "/" : "×") + g.waveSize + ")" : "");
        const skills = field ? g.waveSkills : "";
        if (skills !== skillKey) {
            skillKey = skills;
            const row = $id("LdWaveSkills");
            wipe(row);
            for (const a of list(skills))
                abilityIcon(row, a, "LdWaveIcon");
        }
        const rest = rage ? 1 : Math.max(0, Math.min(1, (g.endsAt - Game.GetGameTime()) / Math.max(1, g.span)));
        $id("LdBarFill").style.width = Math.round(rest * 1000) / 10 + "%";
        const core = $id("LdCore");
        core.SetHasClass("Fight", fight);
        core.SetHasClass("Urgent", !rage && left <= 5);
        core.SetHasClass("Rage", rage);
        core.SetHasClass("Boss", g.kind === "boss");
        show("LdReady", prep && !!(mine === null || mine === void 0 ? void 0 : mine.alive) && left > 3);
        $id("LdReady").SetHasClass("On", !!(mine === null || mine === void 0 ? void 0 : mine.ready));
        const late = IDS.filter(id => { var _a, _b; return ((_a = playerRow(id)) === null || _a === void 0 ? void 0 : _a.alive) && !((_b = playerRow(id)) === null || _b === void 0 ? void 0 : _b.ready); }).length;
        setText("LdReadyText", !(mine === null || mine === void 0 ? void 0 : mine.ready) ? t("ld_ready") : late > 0 ? t("ld_ready_on").replace("%d", String(late)) : t("ld_ready"));
    }
    // ---------- Бледный глаз над крипами, которые видят невидимых ----------
    const eyes = [];
    function drawEyes() {
        var _a, _b;
        const g = game();
        const root = $id("LdEyes");
        const scale = Math.max(0.01, root.actualuiscale_x);
        let n = 0;
        if ((g === null || g === void 0 ? void 0 : g.phase) === "fight") {
            for (const id of IDS) {
                for (const s of list((_b = (_a = playerRow(id)) === null || _a === void 0 ? void 0 : _a.seers) !== null && _b !== void 0 ? _b : "")) {
                    const ent = Number(s);
                    if (!Entities.IsValidEntity(ent) || !Entities.IsAlive(ent))
                        continue;
                    const at = Entities.GetAbsOrigin(ent);
                    if (at == null)
                        continue;
                    const z = at[2] + Math.max(120, Entities.GetHealthBarOffset(ent));
                    const [x, y] = [Game.WorldToScreenX(at[0], at[1], z), Game.WorldToScreenY(at[0], at[1], z)];
                    if (x < 0 || y < 0 || x > root.actuallayoutwidth || y > root.actuallayoutheight)
                        continue;
                    if (eyes[n] == null) {
                        eyes[n] = box(root, "LdEye");
                        box(eyes[n], "LdEyeDot");
                    }
                    eyes[n].style.position = Math.round(x / scale - 14) + "px " + Math.round(y / scale - 40) + "px 0px";
                    eyes[n].RemoveClass("Hidden");
                    n++;
                }
            }
        }
        for (let i = n; i < eyes.length; i++)
            eyes[i].AddClass("Hidden");
        // В бою ведём значок за крипом каждый кадр, в остальное время незачем.
        $.Schedule((g === null || g === void 0 ? void 0 : g.phase) === "fight" ? 0 : 0.5, drawEyes);
    }
    // ---------- Герои по богатству ----------
    let peek = -1;
    /** Плитки создаём один раз и дальше только обновляем: иначе подсказка под курсором залипает. */
    const tiles = [];
    function tileAt(i) {
        if (tiles[i] != null)
            return tiles[i];
        const root = $.CreatePanel("Button", $id("LdTeam"), "");
        root.AddClass("LdTile");
        const art = box(root, "LdTileArt");
        const hero = heroIcon(art, "", "LdTileHero", "landscape");
        box(art, "LdTileShade");
        const line = box(root, "LdTileLine");
        const gold = label(root, "LdTileGold", "");
        const tile = { id: -1, root, hero, gold, line };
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
            if (moved)
                tile.line.style.backgroundColor = colorOf(id);
            tile.gold.text = p.alive ? short(p.worth) : "#" + p.place;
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
        wipe(card);
        label(card, "LdPeekName", who(id));
        const line = box(card, "LdPeekRow");
        for (const a of list(p.abilities))
            abilityIcon(line, a, "LdPeekIcon", false);
        const items = box(card, "LdPeekRow");
        itemRow(items, p.ent, "LdPeekItem");
        aghanim(p.ent).forEach((on, i) => itemIcon(items, i === 0 ? "item_ultimate_scepter" : "item_aghanims_shard", "LdPeekItem").SetHasClass("LdNone", !on));
        // Карточка висит под своей плиткой.
        card.style.transform = "translateX(" + (555 + place * 104) + "px)";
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
    // ---------- Карточка героя: одна на баны и на выбор ----------
    const ATTRS = ["strength", "agility", "intelligence", "all"];
    const attrIcon = (parent, attr, cls) => {
        const i = $.CreatePanel("Image", parent, "");
        i.AddClass(cls);
        i.hittest = false;
        i.SetImage("s2r://panorama/images/primary_attribute_icons/primary_attribute_icon_" + attr + "_psd.vtex");
    };
    const abilitiesOf = (hero) => fullPool().filter(a => ownerOf(a) === hero);
    /** Крест поверх запрещённого. */
    const cross = (parent) => {
        const c = box(parent, "LdCross");
        box(c, "LdCrossRing");
        box(c, "LdCrossA");
        box(c, "LdCrossB");
    };
    /** Рисует карточку и возвращает ряд, куда класть способности. */
    function heroCard(root, name) {
        const s = CustomNetTables.GetTableValue("ld_heroes", name);
        const head = box(root, "LdHcHead");
        if (s != null)
            attrIcon(head, s.attr, "LdHcAttr");
        label(head, "LdHcName", t(name));
        const mid = box(root, "LdHcMid");
        portrait(box(mid, "LdHcFrame"), name, "LdHcArt");
        const stats = box(mid, "LdHcStats");
        if (s != null) {
            for (const [attr, base, up] of [["strength", s.str, s.strUp], ["agility", s.agi, s.agiUp], ["intelligence", s.int, s.intUp]]) {
                const row = box(stats, "LdHcStat");
                row.SetHasClass("Main", s.attr === attr || s.attr === "all");
                attrIcon(row, attr, "LdHcStatIcon");
                const text = box(row, "LdHcStatText");
                label(text, "LdHcStatName", t("ld_attr_" + attr));
                label(text, "LdHcStatSum", base + " + " + up.toFixed(1));
            }
            for (const [key, value] of [["damage", s.damage], ["armor", s.armor], ["speed", s.speed], ["haste", s.haste], ["rate", s.rate], ["range", s.range]]) {
                const row = box(stats, "LdHcLine");
                label(row, "LdHcLineName", t("ld_s_" + key));
                label(row, "LdHcLineSum", String(Math.round((value !== null && value !== void 0 ? value : 0) * 10) / 10));
            }
            label(stats, "LdHcKind", t(s.range > 200 ? "ld_ranged" : "ld_melee"));
        }
        const skills = box(root, "LdHcSkills");
        if (s != null) {
            const bars = box(root, "LdHcBars");
            for (const [cls, sum, regen] of [["Hp", s.hp, s.hpRegen], ["Mp", s.mp, s.mpRegen]]) {
                const bar = box(bars, "LdHcBar " + cls);
                label(bar, "LdHcBarSum", String(sum !== null && sum !== void 0 ? sum : 0));
                label(bar, "LdHcBarUp", "+" + (regen !== null && regen !== void 0 ? regen : 0).toFixed(1));
            }
        }
        return skills;
    }
    // ---------- Драфт: запрещённое сверху, игроки снизу ----------
    let stripKey = "-";
    let seatKey = "-";
    function banIcon(parent, name, cls, crossed) {
        const cell = box(parent, cls);
        if (name.indexOf("npc_") === 0)
            heroIcon(cell, name, "LdFill", "landscape");
        else
            abilityIcon(cell, name, "LdFill");
        if (crossed)
            cross(cell);
    }
    function drawDraft() {
        const g = game();
        const banned = list(g === null || g === void 0 ? void 0 : g.bans);
        if (banned.join() !== stripKey) {
            stripKey = banned.join();
            const strip = $id("LdBanned");
            wipe(strip);
            for (let i = 0; i < 16; i++)
                if (banned[i] != null)
                    banIcon(strip, banned[i], "LdBanCell", false);
                else
                    box(strip, "LdBanCell");
            const last = $id("LdLast");
            wipe(last);
            const heroes = banned.filter(n => n.indexOf("npc_") === 0);
            for (const n of heroes) {
                const cell = box(last, "LdLastHero");
                heroIcon(cell, n, "LdLastArt", "portrait");
                cross(cell);
            }
            const skills = box(last, "LdLastSkills");
            for (const n of banned)
                if (n.indexOf("npc_") !== 0)
                    banIcon(skills, n, "LdLastSkill", true);
            const kit = $id("LdKitBans");
            wipe(kit);
            for (const n of banned)
                banIcon(kit, n, "LdBanCell", false);
        }
        const ids = IDS.filter(id => playerRow(id) != null);
        const seats = ids.map(id => playerRow(id).hero).join() + (g === null || g === void 0 ? void 0 : g.phase);
        if (seats === seatKey)
            return;
        seatKey = seats;
        const row = $id("LdSeats");
        wipe(row);
        show("LdSeats", (g === null || g === void 0 ? void 0 : g.phase) === "hero");
        for (const id of ids) {
            const seat = box(row, id === me() ? "LdSeat Me" : "LdSeat");
            const face = box(seat, "LdSeatFace");
            if (playerRow(id).hero !== "")
                heroIcon(face, playerRow(id).hero, "LdFill", "landscape");
            box(seat, "LdSeatLine").style.backgroundColor = colorOf(id);
            label(seat, "LdSeatName", who(id)).style.color = colorOf(id);
        }
    }
    // ---------- Баны: один герой и одна способность ----------
    let banLook = "";
    let banKey = "";
    const faces = {};
    function drawBans(mine) {
        var _a, _b;
        const banned = list((_a = game()) === null || _a === void 0 ? void 0 : _a.bans);
        const groups = $id("LdGroups");
        if (groups.GetChildCount() === 0) {
            for (const attr of ATTRS) {
                const group = box(groups, attr === "all" ? "LdGroup Last" : "LdGroup");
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
                    heroIcon(face, name, "LdFaceArt", "portrait");
                    cross(face);
                    face.SetPanelEvent("onmouseover", () => { banLook = name; drawLook(); });
                    face.SetPanelEvent("onactivate", () => { banLook = name; drawLook(); });
                }
            }
        }
        for (const short of HEROES) {
            const face = faces[short];
            if (face == null)
                continue;
            face.SetHasClass("Out", banned.indexOf("npc_dota_hero_" + short) >= 0);
            face.SetHasClass("Now", banLook === "npc_dota_hero_" + short);
        }
        const key = mine.join() + ":" + banned.length;
        if (key !== banKey) {
            banKey = key;
            const own = $id("LdMyBans");
            wipe(own);
            const a = box(own, "LdMyHero");
            if (mine[0])
                heroIcon(a, mine[0], "LdLastArt", "portrait");
            const b = box(own, "LdMySkill");
            if (mine[1])
                abilityIcon(b, mine[1], "LdFill");
            drawLook();
        }
    }
    function drawLook() {
        var _a, _b, _c, _d;
        const root = $id("LdLook");
        wipe(root);
        for (const short of HEROES)
            (_a = faces[short]) === null || _a === void 0 ? void 0 : _a.SetHasClass("Now", banLook === "npc_dota_hero_" + short);
        const mine = (_c = (_b = CustomNetTables.GetTableValue("ld_choice", String(me()))) === null || _b === void 0 ? void 0 : _b.options.split(",")) !== null && _c !== void 0 ? _c : ["", ""];
        const banned = list((_d = game()) === null || _d === void 0 ? void 0 : _d.bans);
        if (banLook === "") {
            label(root, "LdLookTitle", t("ld_c_ban"));
            label(root, "LdLookHint", t("ld_ban_hint"));
            return;
        }
        const send = (name) => () => {
            Game.EmitSound("ui.click_forward");
            GameEvents.SendCustomGameEventToServer("ld_ban", { name });
        };
        const row = heroCard(root, banLook);
        for (const a of abilitiesOf(banLook)) {
            const cell = $.CreatePanel("Button", row, "");
            cell.AddClass("LdHcSkill");
            cell.AddClass("Pickable");
            cell.SetHasClass("Off", mine[1] !== "");
            cell.SetHasClass("Out", banned.indexOf(a) >= 0);
            abilityIcon(cell, a, "LdFill", false);
            cross(cell);
            hover(cell, a);
            cell.SetPanelEvent("onactivate", send(a));
        }
        label(root, "LdLookSub", t(mine[1] !== "" ? "ld_ban_a_used" : "ld_ban_a"));
        const b = $.CreatePanel("Button", root, "");
        b.AddClass("LdHcGo");
        b.AddClass("Ban");
        const taken = banned.indexOf(banLook) >= 0;
        b.SetHasClass("Off", mine[0] !== "" || taken);
        label(b, "LdHcGoText", t(taken ? "ld_banned" : mine[0] !== "" ? "ld_ban_used" : "ld_ban_this"));
        b.SetPanelEvent("onactivate", send(banLook));
    }
    // ---------- Окно выбора ----------
    let choicePhase = "";
    let picks = [];
    /** Строка из словаря Доты; пусто, если такой нет. */
    const word = (key) => {
        const s = $.Localize("#" + key);
        return s === "#" + key || s === key ? "" : s;
    };
    /** Строка нейтрального предмета: у чар прибавки видно сразу, свойство артефакта в подсказке. */
    function forgeCard(card, name, stats) {
        const key = "DOTA_Tooltip_ability_" + name;
        const face = box(card, "LdForgeFace");
        itemIcon(face, name, "LdForgeArt");
        const info = box(card, "LdForgeInfo");
        if (stats === "") {
            label(info, "LdForgeName", t(key));
            return;
        }
        label(face, "LdForgeSmall", t(key));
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
    }
    let hiddenByUser = false;
    /** Окно свернул не игрок, а начавшийся бой: в перерыве откроем снова. */
    let foldedByFight = false;
    /** Выбор отправлен, ждём ответа: карточки погашены, второй клик никуда не уходит. */
    let waiting = false;
    let waitId = 0;
    function lock(on) {
        waiting = on;
        $id("LdChoice").SetHasClass("Wait", on);
        const id = ++waitId;
        if (on)
            $.Schedule(1, () => { if (id === waitId)
                lock(false); });
    }
    let lastChoice = "";
    function drawChoice() {
        var _a, _b, _c, _d, _e;
        const c = CustomNetTables.GetTableValue("ld_choice", String(me()));
        const banning = ((_a = game()) === null || _a === void 0 ? void 0 : _a.phase) === "ban";
        show("LdBans", banning);
        drawDraft();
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
            if (phase === "fight" && open && !hiddenByUser)
                hiddenByUser = foldedByFight = true;
            if (phase === "prep" && foldedByFight)
                hiddenByUser = foldedByFight = false;
        }
        const side = (docked || screen < TIGHT) && !hero && !forge;
        const key = open ? c.kind + ":" + c.left + ":" + c.options + ":" + side : "";
        if (key !== lastChoice) {
            // Перестановка «сбоку» не новый выбор: открытое окно открытым и остаётся.
            if (key.slice(0, key.lastIndexOf(":")) !== lastChoice.slice(0, lastChoice.lastIndexOf(":")))
                hiddenByUser = foldedByFight = phase === "fight";
            lastChoice = key;
            if (forge)
                setText("LdTier", t("ld_tier") + ((_d = c.tier) !== null && _d !== void 0 ? _d : 1));
            picks = [];
            const opts = $id("LdOptions");
            wipe(opts);
            const cols = forge ? [box(opts, "LdCol Things"), box(opts, "LdCol Charms")] : [];
            cols.forEach((col, i) => label(col, "LdColHead", t(i === 0 ? "ld_artifact" : "ld_charm")));
            let line = null;
            if (open)
                list(c.options).forEach((name, index) => {
                    var _a, _b, _c, _d, _e, _f;
                    const second = index >= ((_a = c.split) !== null && _a !== void 0 ? _a : 0);
                    // Ряды задаём сами: пять в ряд по центру, два в ряд сбоку. Так ни одна иконка не выпадет за край.
                    const perRow = side ? 2 : hero ? 4 : 5;
                    if (!forge && index % perRow === 0)
                        line = box(opts, "LdLine");
                    const card = $.CreatePanel("Button", forge ? cols[second ? 1 : 0] : line, "");
                    card.AddClass("LdCard");
                    const pick = () => {
                        if (waiting)
                            return;
                        $.DispatchEvent("DOTAHideAbilityTooltip", card);
                        Game.EmitSound("ui.click_forward");
                        lock(true);
                        GameEvents.SendCustomGameEventToServer("ld_choose", { index, name });
                    };
                    if (hero) {
                        const row = heroCard(card, name);
                        for (const a of abilitiesOf(name)) {
                            const cell = box(row, "LdHcSkill");
                            cell.SetHasClass("Out", list((_b = game()) === null || _b === void 0 ? void 0 : _b.bans).indexOf(a) >= 0);
                            abilityIcon(cell, a, "LdFill").SetPanelEvent("onactivate", pick);
                            cross(cell);
                        }
                        label(box(card, "LdHcGo"), "LdHcGoText", t("ld_pick"));
                    }
                    else if (forge) {
                        forgeCard(card, name, second ? (_e = ((_c = c.stats) !== null && _c !== void 0 ? _c : "").split("|")[index - ((_d = c.split) !== null && _d !== void 0 ? _d : 0)]) !== null && _e !== void 0 ? _e : "" : "");
                        picks.push([card, name]);
                    }
                    else {
                        const face = box(card, "LdPickFace");
                        abilityIcon(face, name, "LdPickArt", false);
                        label(card, "LdPickName", t("DOTA_Tooltip_ability_" + name));
                        const owner = ownerOf(name);
                        const up = upsOf(name);
                        const marks = box(card, "LdUps");
                        if (up % 2 === 1)
                            itemIcon(marks, "item_ultimate_scepter", "LdUp");
                        if (up >= 2)
                            itemIcon(marks, "item_aghanims_shard", "LdUp");
                        card.SetHasClass("Own", c.kind === "ability" && owner === ((_f = playerRow(me())) === null || _f === void 0 ? void 0 : _f.hero));
                    }
                    if (!hero) {
                        hover(card, name);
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
        root.SetHasClass("Docked", side);
        root.style.uiScale = hero && screen < 1900 ? fit : "100%";
        $id("LdShow").SetHasClass("ForgeShow", forge);
        setText("LdShowText", t(forge ? "ld_show_craft" : c.kind === "remove" ? "ld_show_remove" : "ld_show"));
        setText("LdChoiceTitle", t("ld_c_" + c.kind) + (c.left > 0 && !forge ? "  (" + (c.left + 1) + ")" : ""));
        show("LdReroll", hero);
        $id("LdReroll").SetHasClass("Off", !c.reroll);
        show("LdHide", !hero && !forge);
        show("LdDiscard", c.kind === "ability");
        show("LdDock", !hero && !forge);
        show("LdClose", forge);
        $id("LdDockBox").SetHasClass("On", docked);
        if (screen < TIGHT)
            show("LdDock", false);
    }
    /** Окно способностей можно прижать к правому краю, чтобы видеть поле. */
    let docked = false;
    // ---------- Дуэль ----------
    let duelKey = "";
    let folded = true;
    /** Шаг кнопок − и +, доля золота. */
    const STEP = 0.1;
    let sides = [];
    const maxBet = () => Math.floor(Players.GetGold(me()) / 2);
    function buildSide(panel, id, keep) {
        const root = $id(panel);
        wipe(root);
        const p = playerRow(id);
        const info = box(root, "LdSideInfo");
        label(info, "LdSideName", who(id)).style.color = colorOf(id);
        const top = box(info, "LdSideTop");
        const face = box(top, "LdSideFace");
        heroIcon(face, p.hero, "LdFill", "landscape");
        const level = label(face, "LdSideLevel", "");
        const gems = box(top, "LdAghs");
        const aghs = [itemIcon(gems, "item_ultimate_scepter", "LdAgh"), itemIcon(gems, "item_aghanims_shard", "LdAgh")];
        const bars = box(top, "LdSideBars");
        const hpBox = box(bars, "LdHp");
        const hp = box(hpBox, "LdHpFill");
        const hpText = label(hpBox, "LdHpText", "");
        const mpBox = box(bars, "LdMp");
        const mp = box(mpBox, "LdMpFill");
        const mpText = label(mpBox, "LdHpText", "");
        const items = box(info, "LdSideItems");
        const abl = box(info, "LdSideSkills");
        const names = list(p.abilities);
        const side = Math.min(42, Math.floor(318 / Math.max(1, names.length)) - 4) + "px";
        const skills = names.map(name => {
            const cell = box(abl, "LdSideSkill");
            cell.style.width = side;
            cell.style.height = side;
            abilityIcon(cell, name, "LdFill");
            return { name, root: cell, wait: label(cell, "LdSkillWait", ""), level: label(cell, "LdSkillLevel", "") };
        });
        const backers = box(info, "LdFans");
        const bets = box(root, "LdBetBox");
        const button = (parent, cls, text, f) => {
            const b = $.CreatePanel("Button", parent, "");
            for (const x of cls.split(" "))
                b.AddClass(x);
            b.SetPanelEvent("onactivate", f);
            return label(b, "LdBtnText", text);
        };
        const mineSide = () => sides[panel === "LdSideA" ? 0 : 1];
        const move = (k) => () => {
            const s = mineSide();
            const step = Math.max(1, Math.round(Players.GetGold(me()) * STEP));
            s.stake = k === 0 ? maxBet() : Math.max(0, Math.min(maxBet(), s.stake + k * step));
            Game.EmitSound("ui.click_forward");
            drawStake();
        };
        const row = box(bets, "LdStepRow");
        button(row, "LdStep", "–", move(-1));
        const sum = $.CreatePanel("TextEntry", row, "");
        sum.AddClass("LdStepSum");
        // Сумму можно и напечатать: берём только цифры.
        sum.SetPanelEvent("ontextentrychange", () => {
            const s = mineSide();
            if (s == null || sum.text === s.shown)
                return;
            s.shown = sum.text;
            s.stake = Math.min(maxBet(), Number(sum.text.replace(/\D/g, "")) || 0);
        });
        button(row, "LdStep", "+", move(1));
        const max = button(bets, "LdBtn LdMax", "", move(0));
        const go = button(bets, "LdBtn LdGo", "", () => {
            const s = mineSide();
            $.DispatchEvent("DropInputFocus", sum);
            if (s.stake > 0)
                sendBet(id, s.stake);
        });
        // Сразу стоит пятая часть золота: можно поставить одним нажатием.
        const stake = Math.min(maxBet(), keep !== null && keep !== void 0 ? keep : Math.floor(Players.GetGold(me()) / 5));
        return { id, hp, mp, hpText, mpText, level, items, aghs, skills, backers, crowd: "-", itemKey: "", stake, box: bets, sum, shown: "", max, go, goBtn: go.GetParent() };
    }
    let pastTab = false;
    let duelKey0 = "";
    function drawDuel() {
        var _a, _b, _c, _d;
        const g = game();
        const field = g != null && (g.phase === "prep" || g.phase === "fight");
        show("LdDuel", field);
        if (!field)
            return;
        const on = g.duelA >= 0;
        const mine = playerRow(me());
        const fighting = me() === g.duelA || me() === g.duelB;
        const key = !on ? "" : g.round + ":" + g.duelA + ":" + g.duelB + ":" + ((_b = (_a = playerRow(g.duelA)) === null || _a === void 0 ? void 0 : _a.abilities) !== null && _b !== void 0 ? _b : "") + ":" + ((_d = (_c = playerRow(g.duelB)) === null || _c === void 0 ? void 0 : _c.abilities) !== null && _d !== void 0 ? _d : "");
        if (key !== duelKey) {
            // Новая дуэль сама раскрывает панель, без дуэли она сложена.
            if (key.split(":")[0] !== duelKey.split(":")[0])
                folded = !on;
            duelKey = key;
            // Дуэлянт взял способность — окно перерисовываем, но набранную сумму не трогаем.
            const same = key.split(":").slice(0, 3).join() === duelKey0 && sides.length === 2;
            duelKey0 = key.split(":").slice(0, 3).join();
            const [sumA, sumB] = same ? [sides[0].stake, sides[1].stake] : [undefined, undefined];
            sides = on ? [buildSide("LdSideA", g.duelA, sumA), buildSide("LdSideB", g.duelB, sumB)] : [];
        }
        keepPast(g);
        show("LdDuelBody", !folded);
        $id("LdDuel").SetHasClass("Folded", folded);
        $id("LdTabMain").SetHasClass("On", !pastTab);
        $id("LdTabPast").SetHasClass("On", pastTab);
        show("LdPast", pastTab);
        show("LdDuelMain", !pastTab && on);
        show("LdDuelNone", !pastTab && !on);
        const canBet = on && !!g.betsOpen && !fighting && !!(mine === null || mine === void 0 ? void 0 : mine.alive);
        const open = canBet && mine.bet === 0;
        betting = open;
        $id("LdDuel").SetHasClass("Betting", open && !pastTab && !folded);
        setText("LdDuelState", !on ? "" : g.duelWin >= 0 ? who(g.duelWin) + t("ld_won") : g.phase === "fight" ? t("ld_live") : "");
        if (!on)
            return;
        for (const s of sides)
            s.box.SetHasClass("Hidden", !open);
        show("LdUndo", canBet && mine.bet > 0);
        const live = g.phase === "fight" && g.duelWin < 0;
        const mineNow = fighting && g.duelWin < 0;
        $id("LdDuel").SetHasClass("Live", live);
        const free = live && !fighting && (!(mine === null || mine === void 0 ? void 0 : mine.alive) || !!mine.done);
        show("LdWatch", free);
        if (!free && watching)
            watch(false);
        if (free && auto && watchedRound !== g.round) {
            watchedRound = g.round;
            watch(true);
        }
        const note = !fighting && mine != null && mine.bet > 0 ? t("ld_bet_done") + mine.bet : "";
        setText("LdDuelNote", note);
        show("LdNoteRow", note !== "");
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
                wipe(s.backers);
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
        show("LdPot", total > 0 && !mineNow);
        show("LdVs", !mineNow);
        show("LdYou", mineNow);
        if (total > 0) {
            // Меньшей стороне оставляем место под сумму.
            const share = Math.max(20, Math.min(80, (pot[0] / total) * 100));
            $id("LdPotA").style.width = Math.round(share) + "%";
            setText("LdPotAText", short(pot[0]));
            setText("LdPotBText", short(pot[1]));
        }
        drawStake();
    }
    /** Прошедшие дуэли копим у себя: кто кого победил и что стало со ставкой. */
    const past = [];
    function keepPast(g) {
        var _a;
        if (g.duelWin < 0 || past.some(d => d.round === g.round))
            return;
        const lose = g.duelWin === g.duelA ? g.duelB : g.duelA;
        const mine = playerRow(me());
        past.unshift({ round: g.round, win: g.duelWin, lose, bet: (_a = mine === null || mine === void 0 ? void 0 : mine.bet) !== null && _a !== void 0 ? _a : 0, hit: (mine === null || mine === void 0 ? void 0 : mine.betOn) === g.duelWin });
        drawPast();
    }
    /** Чистый выигрыш по раундам: сервер присылает его в сообщении. */
    const gains = {};
    function drawPast() {
        var _a, _b, _c, _d, _e;
        const root = $id("LdPast");
        wipe(root);
        if (past.length === 0)
            label(root, "LdPastNone", t("ld_no_history"));
        for (const d of past.slice(0, 9)) {
            const row = box(root, "LdPastRow");
            label(row, "LdPastRound", String(d.round));
            heroIcon(row, (_b = (_a = playerRow(d.win)) === null || _a === void 0 ? void 0 : _a.hero) !== null && _b !== void 0 ? _b : "", "LdPastFace", "landscape");
            label(row, "LdPastWord", t("ld_beat"));
            heroIcon(row, (_d = (_c = playerRow(d.lose)) === null || _c === void 0 ? void 0 : _c.hero) !== null && _d !== void 0 ? _d : "", "LdPastFace", "landscape").AddClass("Lose");
            const sum = label(row, "LdPastSum", d.bet > 0 ? (d.hit ? "+" + short((_e = gains[d.round]) !== null && _e !== void 0 ? _e : d.bet) : "–" + short(d.bet)) : "");
            sum.SetHasClass("Bad", !d.hit);
        }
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
    /** Камера сама уходит на дуэль, когда своя волна зачищена. */
    let auto = false;
    let watchedRound = 0;
    let betting = false;
    function drawStake() {
        var _a, _b;
        if (!betting)
            return;
        const top = maxBet();
        const left = Math.max(0, Math.ceil(((_b = (_a = game()) === null || _a === void 0 ? void 0 : _a.betsEnd) !== null && _b !== void 0 ? _b : 0) - Game.GetGameTime()));
        const put = (l, text) => { if (l.text !== text)
            l.text = text; };
        for (const s of sides) {
            s.stake = Math.min(s.stake, top);
            if (!s.sum.BHasKeyFocus() && s.sum.text !== String(s.stake))
                s.sum.text = s.shown = String(s.stake);
            put(s.max, t("ld_max") + " " + top);
            put(s.go, t("ld_bet_go") + " (" + left + t("ld_sec") + ")");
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
            s.mpText.text = Entities.GetMana(e) + " / " + Entities.GetMaxMana(e);
            for (const k of s.skills) {
                const a = Entities.GetAbilityByName(e, k.name);
                if (a < 0)
                    continue;
                const wait = Math.ceil(Abilities.GetCooldownTimeRemaining(a));
                k.level.text = String(Abilities.GetLevel(a));
                k.wait.text = wait > 0 ? String(wait) : "";
                k.root.SetHasClass("Cold", wait > 0 || Abilities.GetLevel(a) === 0);
            }
            s.level.text = String(Entities.GetLevel(e));
            aghanim(e).forEach((on, i) => s.aghs[i].SetHasClass("On", on));
            let k = "";
            for (let i = 0; i < 6; i++)
                k += Entities.GetItemInSlot(e, i) + ",";
            if (k !== s.itemKey) {
                s.itemKey = k;
                wipe(s.items);
                itemRow(s.items, e, "LdSideItem");
            }
        }
    }
    function sendBet(target, amount) {
        Game.EmitSound("ui.click_forward");
        GameEvents.SendCustomGameEventToServer("ld_bet", { target, amount });
    }
    // ---------- Сборка: порядок способностей и настройки ----------
    let held = -1;
    let kitKey = "";
    function drawKit() {
        var _a;
        const p = playerRow(me());
        show("LdShards", p != null && !!p.alive && p.shardCost > 0);
        if (p == null)
            return;
        setText("LdShardsText", t("ld_shards") + "  " + Math.min(p.shards, p.shardCost) + " / " + p.shardCost);
        $id("LdShardsFill").style.width = Math.round(Math.min(1, p.shards / Math.max(1, p.shardCost)) * 100) + "%";
        const names = list(p.abilities);
        const prep = ((_a = game()) === null || _a === void 0 ? void 0 : _a.phase) === "prep";
        if (!prep || held >= names.length)
            held = -1;
        $id("LdAutoBox").SetHasClass("On", auto);
        setText("LdKitHint", t(!prep ? "ld_kit" : held < 0 ? "ld_kit_swap" : "ld_kit_to"));
        const key = names.join() + held + prep;
        if (key === kitKey)
            return;
        kitKey = key;
        const row = $id("LdOrder");
        wipe(row);
        names.forEach((name, i) => {
            const cell = $.CreatePanel("Button", row, "");
            cell.AddClass("LdOrderCell");
            cell.SetHasClass("Held", held === i);
            abilityIcon(cell, name, "LdOrderIcon", false);
            const a = p.ent >= 0 ? Entities.GetAbilityByName(p.ent, name) : -1;
            label(cell, "LdOrderKey", a >= 0 ? Abilities.GetKeybind(a) : "");
            hover(cell, name);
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
    }
    // ---------- Таблица игроков ----------
    /** Строка игрока: одна и та же в таблице по ходу матча и в итогах. */
    function playerLine(root, id, place) {
        const p = playerRow(id);
        const row = box(root, "LdOverRow" + (id === me() ? " Me" : "") + (place === 1 ? " First" : "") + (p.alive ? "" : " Gone"));
        label(row, "LdOverPlace", String(place));
        const face = box(row, "LdOverFace");
        heroIcon(face, p.hero, "LdFill", "landscape");
        label(row, "LdOverNick", who(id)).style.color = colorOf(id);
        fitRow(box(row, "LdOverSkills"), list(p.abilities), "LdOverSkill", 230, 36);
        itemRow(box(row, "LdOverItems"), p.ent, "LdOverItem");
        golds[id] = label(row, "LdOverGold", short(p.worth));
        return row;
    }
    const golds = {};
    /** Заглушить можно любого живого соседа: и чат, и голос сразу, раздельно Дота не умеет. */
    function muteButton(row, id) {
        const cell = box(row, "LdMuteCell");
        if (id >= 100 || id === me())
            return;
        const b = $.CreatePanel("Button", cell, "");
        b.AddClass("LdBtn");
        b.AddClass("LdMute");
        const off = () => Game.IsPlayerMuted(id);
        const text = label(b, "LdMuteText", t(off() ? "ld_unmute" : "ld_mute"));
        b.SetPanelEvent("onactivate", () => {
            Game.SetPlayerMuted(id, !off());
            text.text = t(off() ? "ld_unmute" : "ld_mute");
        });
    }
    let boardOpen = false;
    let boardKey = "";
    function drawBoard() {
        var _a;
        show("LdBoard", boardOpen);
        if (!boardOpen) {
            boardKey = "";
            return;
        }
        // Золото меняется постоянно, его обновляем на месте: иначе кнопки пересоздавались бы прямо под курсором.
        const rows = tiles.filter(x => playerRow(x.id) != null);
        const key = rows.map(x => { const p = playerRow(x.id); return [x.id, p.hero, p.abilities, p.alive].join(); }).join("|");
        for (const x of rows)
            if ((_a = golds[x.id]) === null || _a === void 0 ? void 0 : _a.IsValid())
                golds[x.id].text = short(playerRow(x.id).worth);
        if (key === boardKey)
            return;
        boardKey = key;
        const root = $id("LdBoardRows");
        wipe(root);
        rows.forEach((x, i) => muteButton(playerLine(root, x.id, i + 1), x.id));
    }
    // ---------- Урон ----------
    let taken = false;
    function drawDamage() {
        const d = CustomNetTables.GetTableValue("ld_damage", String(me()));
        const rows = d == null ? [] : list(taken ? d.taken : d.dealt);
        const sum = d == null ? 0 : taken ? d.takenSum : d.dealtSum;
        $id("LdTabOut").SetHasClass("On", !taken);
        $id("LdTabIn").SetHasClass("On", taken);
        setText("LdDamageTitle", t(taken ? "ld_round_in" : "ld_round_out") + short(sum));
        const root = $id("LdDamageRows");
        wipe(root);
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
    // ---------- Летящие сообщения: справа налево, позади всех окон ----------
    const LANES = 6;
    const busyUntil = [];
    for (let i = 0; i < LANES; i++)
        busyUntil.push(0);
    function feed(e) {
        var _a, _b;
        const now = Game.GetGameTime();
        let lane = 0;
        for (let i = 1; i < LANES; i++)
            if (busyUntil[i] < busyUntil[lane])
                lane = i;
        const wait = Math.max(0, busyUntil[lane] - now);
        busyUntil[lane] = Math.max(now, busyUntil[lane]) + 3.2;
        const byHero = (hero) => { var _a; return (_a = IDS.filter(id => { var _a; return ((_a = playerRow(id)) === null || _a === void 0 ? void 0 : _a.hero) === hero; })[0]) !== null && _a !== void 0 ? _a : -1; };
        const about = e.text === "random" ? me() : e.who >= 0 && e.text === "clear" ? e.who : e.name !== "" ? byHero(e.name) : me();
        if (e.text === "bet_win") {
            gains[(_b = (_a = game()) === null || _a === void 0 ? void 0 : _a.round) !== null && _b !== void 0 ? _b : 0] = e.value;
            drawPast();
        }
        const bad = e.text === "bet_lose" || e.text === "out";
        $.Schedule(wait, () => {
            var _a, _b;
            const line = box($id("LdFeed"), "LdFly" + (bad ? " Bad" : "") + (about === me() ? " Mine" : ""));
            line.style.marginTop = 168 + lane * 66 + "px";
            if (e.text === "random") {
                // Случайный навык: показываем, что именно выпало.
                abilityIcon(line, e.name, "LdFlySkill", false);
                label(line, "LdFlyText", t("ld_t_random") + t("DOTA_Tooltip_ability_" + e.name));
                line.DeleteAsync(11);
                return;
            }
            const hero = (_b = (_a = playerRow(about)) === null || _a === void 0 ? void 0 : _a.hero) !== null && _b !== void 0 ? _b : e.name;
            if (hero !== "")
                heroIcon(line, hero, "LdFlyFace");
            // Знак суммы стоит в конце строки перевода, переносим его к числу.
            if (e.text === "staked") {
                const l = label(line, "LdFlyText", t("ld_t_staked") + t(e.name) + ":");
                if (about >= 0)
                    l.style.color = colorOf(about);
                label(line, "LdFlySum", short(e.value));
                line.DeleteAsync(11);
                return;
            }
            const own = e.text === "clear" ? t("ld_f_clear") : t("ld_t_" + e.text);
            const text = ((e.text === "clear" || e.name !== "" ? who(about) : "") + own).trim();
            const sign = /[+-]$/.test(text) ? text.slice(-1) : "";
            const words = label(line, "LdFlyText", sign === "" ? text : text.slice(0, -1).trim().replace(/,$/, ""));
            if (about >= 0 && !bad)
                words.style.color = colorOf(about);
            label(line, "LdFlySum", sign + short(e.value));
            line.DeleteAsync(11);
        });
    }
    // ---------- Выбыл и итоги ----------
    let lostSeen = false;
    function drawLost() {
        const g = game();
        const mine = playerRow(me());
        const out = g != null && mine != null && !mine.alive && mine.place > 1 && (g.phase === "prep" || g.phase === "fight");
        show("LdLost", out && !lostSeen);
        if (!out)
            return;
        setText("LdLostText", t("ld_lost_text").replace("%1", String(mine.place)).replace("%2", String(IDS.filter(id => playerRow(id) != null).length)).replace("%3", String(mine.fell)));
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
        wipe(table);
        const rows = IDS.filter(id => playerRow(id) != null).sort((a, b) => playerRow(a).place - playerRow(b).place);
        for (const id of rows)
            playerLine(table, id, playerRow(id).place);
    }
    function redraw() {
        drawCore();
        drawTeams();
        drawChoice();
        drawDuel();
        drawDamage();
        drawKit();
        drawBoard();
        drawLost();
        drawOver();
    }
    /** Лишнее от Доты: Рошан, сканер и глиф у миникарты, а ещё экран распределения по командам.
        Он после загрузки невидим, но лежит справа поверх всего и съедает нажатия. */
    let beat = 0;
    function hideLeftovers() {
        // Дота создаёт их в разное время, поэтому проверяем раз в полсекунды весь матч.
        if (beat++ % 5 !== 0)
            return;
        let hud = $.GetContextPanel();
        while ((hud === null || hud === void 0 ? void 0 : hud.GetParent()) != null)
            hud = hud.GetParent();
        for (const id of ["GlyphScanContainer", "RoshanTimerContainer", "TormentorTimerContainer", "CustomUIContainer_GameSetup"]) {
            const p = hud === null || hud === void 0 ? void 0 : hud.FindChildTraverse(id);
            if (p != null && p.visible)
                p.visible = false;
        }
    }
    let bare;
    function tick() {
        var _a;
        // Магазин открывается справа: свои панели на это время убираем.
        const shop = Game.IsShopOpen();
        show("LdRight", inField && !shop);
        const choice = $id("LdChoice");
        choice.SetHasClass("ShopOver", shop);
        // Окно выбора сбоку встаёт на место списка урона: пока оно открыто, список свёрнут.
        const covered = choice.BHasClass("Docked") && !choice.BHasClass("Hidden");
        show("LdDamageBody", damageOpen && !covered);
        $id("LdDamage").SetHasClass("Open", damageOpen && !covered);
        hideLeftovers();
        measure();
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
    let kitOpen = false;
    let damageOpen = false;
    function windows() {
        Game.EmitSound("ui.click_forward");
        show("LdKit", kitOpen);
        kitKey = "";
        drawKit();
        drawBoard();
    }
    const click = (id, f) => $id(id).SetPanelEvent("onactivate", f);
    click("LdClose", () => { hiddenByUser = true; drawChoice(); });
    click("LdDock", () => { docked = !docked; drawChoice(); });
    click("LdMenuKit", () => { kitOpen = !kitOpen; boardOpen = false; windows(); });
    click("LdMenuTable", () => { boardOpen = !boardOpen; kitOpen = false; windows(); });
    click("LdKitClose", () => { kitOpen = false; windows(); });
    click("LdBoardClose", () => { boardOpen = false; windows(); });
    click("LdAuto", () => { auto = !auto; drawKit(); drawDuel(); });
    click("LdTabMain", () => { pastTab = false; drawDuel(); });
    click("LdTabPast", () => { pastTab = true; drawDuel(); });
    click("LdDamageHead", () => {
        damageOpen = !damageOpen;
    });
    click("LdHide", () => { hiddenByUser = true; foldedByFight = false; drawChoice(); });
    click("LdStay", () => { lostSeen = true; drawLost(); });
    click("LdLeave", () => Game.Disconnect());
    click("LdOverLeave", () => Game.Disconnect());
    click("LdShow", () => { hiddenByUser = false; drawChoice(); });
    click("LdReroll", () => GameEvents.SendCustomGameEventToServer("ld_reroll", {}));
    click("LdDiscard", () => {
        var _a, _b;
        Game.EmitSound("ui.click_forward");
        if (waiting)
            return;
        lock(true);
        $.DispatchEvent("DOTAHideTextTooltip", $id("LdDiscard"));
        GameEvents.SendCustomGameEventToServer("ld_discard", { options: (_b = (_a = CustomNetTables.GetTableValue("ld_choice", String(me()))) === null || _a === void 0 ? void 0 : _a.options) !== null && _b !== void 0 ? _b : "" });
    });
    $id("LdDiscard").SetPanelEvent("onmouseover", () => $.DispatchEvent("DOTAShowTextTooltip", $id("LdDiscard"), t("ld_discard_hint")));
    $id("LdDiscard").SetPanelEvent("onmouseout", () => $.DispatchEvent("DOTAHideTextTooltip", $id("LdDiscard")));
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
    CustomNetTables.SubscribeNetTableListener("ld_players", () => { drawCore(); drawTeams(); drawDuel(); drawKit(); drawBoard(); drawLost(); drawOver(); drawDraft(); });
    drawPast();
    CustomNetTables.SubscribeNetTableListener("ld_choice", () => { lock(false); drawChoice(); });
    CustomNetTables.SubscribeNetTableListener("ld_damage", drawDamage);
    CustomNetTables.SubscribeNetTableListener("ld_heroes", () => { wipe($id("LdGroups")); drawChoice(); });
    GameEvents.Subscribe("ld_toast", feed);
    GameEvents.Subscribe("ld_note", e => GameUI.SendCustomHUDError(t("ld_n_" + e.why), "General.CastFail_InvalidTarget_Hero"));
    GameEvents.Subscribe("ld_look", e => {
        const ent = e.ent;
        // Герой переехал: камера снова у него, и кнопка дуэли должна это знать.
        watching = false;
        setText("LdWatchText", t("ld_watch"));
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
    drawEyes();
})();
