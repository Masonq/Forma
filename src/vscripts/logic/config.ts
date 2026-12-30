/** Все числа режима в одном месте. */
export const Config = {
    maxPlayers: 8,
    startGold: 600,
    /** Два аегиса: две смерти на крипах прощаются, третья — выбывание. */
    startAegis: 2,
    /** Через сколько секунд аегис поднимает героя и сколько тот потом неуязвим. */
    aegisDelay: 5,
    aegisShield: 2,
    /** Сколько секунд висит таблица мест в конце матча. */
    resultsTime: 15,
    banTime: 20,
    heroTime: 30,
    heroChoices: 4,
    abilityChoices: 10,
    baseAbilitySlots: 5,
    maxAbilitySlots: 6,
    /** Обычный перерыв и перерыв, в котором выбирают способность. */
    prepTime: 15,
    pickPrepTime: 30,
    /** Первый Рошан; дальше он приходит раз в десять раундов, на каком именно — случайно. */
    firstBossRound: 40,
    /** Книги отстающим. */
    tomesEvery: 10,
    enrageAfter: 50,
    duelLimit: 50,
    /** После стольких секунд волна выжигает героя по проценту в секунду: раунд не может длиться вечно. */
    burnAfter: 100,
    burnShare: 0.04,
    /** С этого раунда крипы видят невидимых. */
    trueSightRound: 10,
    /** Больше этой доли золота поставить нельзя. */
    maxBetShare: 0.5,
    /** Доля всех ставок, которую забирает победитель дуэли. */
    duelPoolShare: 0.1,
    firstDuelRound: 2,
    maxHeroLevel: 100,
    /** Если живой игрок один, пустые места занимают боты. */
    botsWhenAlone: true,
    botPickMin: 1,
    botPickMax: 5,
    /** Сколько секунд остаётся, когда все нажали «Готов». */
    readyCountdown: 3,
    /** Награда первому закончившему: base, с каждым раундом в growth раз больше; каждому следующему на восьмую меньше. */
    clearGoldBase: 300,
    clearGoldGrowth: 1.0311,
    /** Осколков за пройденную волну и цена следующего нейтрального предмета по разрядам. */
    shardsPerWave: 2,
    shardCost: [6, 10, 10, 14],
    prices: { tomeRandom: 1200, tomeChosen: 2900, tomeSlot: 13000 },
};

/** Две способности сразу, дальше в перерывах перед 3-м, 6-м и 9-м раундами. */
export const ABILITY_PICK_ROUNDS = [1, 1, 3, 6, 9];
