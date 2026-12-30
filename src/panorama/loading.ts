/** Экран загрузки: картина, кто из игроков уже загрузился и сколько ждём. */
(() => {
    const t = (key: string) => $.Localize("#" + key);
    const text = (id: string, s: string) => { ($("#" + id) as LabelPanel).text = s; };
    const COLORS = ["#ff5f57", "#45b8ff", "#6fe0a0", "#ffce6b", "#c58bff", "#ff8a3d", "#5fe3e0", "#ff8fc0"];
    const TIPS = 8;
    let seconds = 0;
    let tip = Math.floor(Math.random() * TIPS);
    let shape = "";
    let rows: { id: PlayerID; row: Panel; state: LabelPanel }[] = [];

    function build(ids: PlayerID[]) {
        const root = $("#LsPlayers")!;
        root.RemoveAndDeleteChildren();
        rows = ids.map((id, i) => {
            const info = Game.GetPlayerInfo(id);
            const row = $.CreatePanel("Panel", root, "");
            row.AddClass("LsRow");
            row.style.animationDelay = i * 0.05 + "s";
            const mark = $.CreatePanel("Panel", row, "");
            mark.AddClass("LsMark");
            mark.style.backgroundColor = COLORS[i % COLORS.length];
            const face = $.CreatePanel("DOTAAvatarImage", row, "");
            face.AddClass("LsFace");
            face.steamid = info.player_steamid;
            const body = $.CreatePanel("Panel", row, "");
            body.AddClass("LsBody");
            const name = $.CreatePanel("Label", body, "");
            name.AddClass("LsNick");
            name.text = info.player_name;
            const state = $.CreatePanel("Label", body, "");
            state.AddClass("LsState");
            return { id, row, state };
        });
    }
    function tick() {
        const ids = Game.GetAllPlayerIDs().filter(id => Players.IsValidPlayerID(id) && !Players.IsSpectator(id));
        const key = ids.map(id => id + Game.GetPlayerInfo(id).player_name).join();
        if (key !== shape) {
            shape = key;
            build(ids);
        }
        let ready = 0;
        for (const r of rows) {
            const c = Game.GetPlayerInfo(r.id).player_connection_state;
            const ok = c === DOTAConnectionState_t.DOTA_CONNECTION_STATE_CONNECTED;
            const off = c === DOTAConnectionState_t.DOTA_CONNECTION_STATE_DISCONNECTED || c === DOTAConnectionState_t.DOTA_CONNECTION_STATE_ABANDONED
                || c === DOTAConnectionState_t.DOTA_CONNECTION_STATE_FAILED;
            if (ok) ready++;
            r.row.SetHasClass("Ok", ok);
            r.row.SetHasClass("Off", off);
            r.state.text = t(ok ? "ld_load_ok" : off ? "ld_load_off" : "ld_load_go");
        }
        const all = rows.length > 0 && ready === rows.length;
        text("LsWait", all ? t("ld_load_start") : t("ld_load_wait") + "  " + ready + " / " + rows.length);
        text("LsTime", Math.floor(seconds / 60) + ":" + ("0" + (seconds % 60)).slice(-2));
        $("#LsFill")!.style.width = Math.round((ready / Math.max(1, rows.length)) * 100) + "%";
        if (seconds % 7 === 0) {
            tip = (tip + 1) % TIPS;
            text("LsTip", t("ld_tip_" + (tip + 1)));
        }
        seconds++;
        $.Schedule(1, tick);
    }
    tick();
})();
