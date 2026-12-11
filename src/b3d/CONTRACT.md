# Бой в 3D — контракт между модулями

Цель: бой — одна живая 3D-сцена в горизонтальной ориентации (16:9), интерфейс тонкий и почти незаметный.
Сеттинг Dreadroll: тёмный готический склеп, фиолетовый и тёплый огонь, кость и старое золото.
Референсы кадров: /home/claude/ks/ref/vid/*.jpg (смотреть все). Не упоминать в коде, комментариях и текстах названия чужих игр.

## Композиция кадра (16:9, камера смотрит сверху под углом ~35–40°)
- Центр-низ: круглый каменный алтарь (как пень на референсе, но камень склепа: трещины, мох-плесень, рунная резьба).
  В верхней части — овальная чаша-лоток, где катаются 3 кости (физика cannon-es).
  По переднему краю дугой вырезаны 3 гнезда: Атака (лево), Защита (центр), Ресурс (право). Кость после броска летит в своё гнездо.
- За алтарём по центру, выше — враг (1–3 шт.). Враг = вырезанный арт из /art/enemies/{mob}.webp на плоскости
  с альфой (виньеточная маска уже в файле), лёгкое «дыхание» шейдером, контровой свет, тень/туман у ног.
  Над головой главного врага — горящее кольцо (огонь/руны), в центре кольца число намерения (урон и т.п.).
- Фон: глубина склепа — арки, колонны, цепи, далёкие фиолетовые факелы; туман слоями; парящие искры/пылинки.
  Можно использовать /art/ui3/b_top.webp как дальний задник на плоскости в глубине.
- Свет: тёплый точечный над алтарём (мерцает), холодный фиолетовый заполняющий, всё остальное во тьме.
- Пост-обработка: bloom (огонь, руны, кости слегка), виньетка, ACES, лёгкое зерно. Качество отключаемо.

## Модуль 1 — сцена: src/b3d/stage.js (владелец: агент «3D и мир»)
```js
import { createStage } from './b3d/stage.js'
const st = createStage(hostEl, { quality: 'auto' | 'high' | 'low', onClack(v) {}, onLand() {} })
st.resize()                                // по размеру hostEl
st.destroy()
st.setFoes([{ i, art, name, boss, plr, dead }])   // art — URL картинки; до 3 врагов
st.setTarget(i)                            // подсветка цели
st.setIntent(i, { kind: 'atk'|'aoe'|'def'|'heal'|'poison'|'buff'|'weak'|null, value })  // кольцо над головой
st.foeAnchor(i)  -> { x, y, top, bottom }  // экранные px (относительно hostEl) для подписи/полоски врага
st.slotAnchor(s) -> { x, y }               // s = 0 атака, 1 защита, 2 ресурс — центр гнезда на экране
st.trayAnchor()  -> { x, y, w, h }
// кости
st.dice.mode                               // 'rest' | 'hold' | 'fly' | 'slots'
st.dice.rest(vals)                         // 3 кости лежат в чаше
st.dice.grab(x, y) / move(x, y) / release() -> tops | null   // зажать-встряхнуть-бросить (x,y экранные)
st.dice.throwAuto() -> tops                // бросок сбоку
st.dice.setResult(vals)                    // перекрасить грани под ответ сервера до приземления
st.dice.done -> Promise                    // приземлились
st.dice.toSlots(order, vals)               // order[s] = индекс кости в гнезде s; анимация полёта в гнёзда
st.dice.swap(s1, s2)                       // поменять кости в гнёздах
st.dice.select(s | -1)                     // подсветка выбранного гнезда
st.dice.clear()                            // убрать кости (ход врага)
st.dice.screenPos(k) -> { x, y }
// эффекты
st.fx.hit(i, dmg, { crit })                // удар по врагу i (или по игроку: i = 'me')
st.fx.slash(i)                             // разрез, как на референсе
st.fx.heal(i, n) / st.fx.shield(i, n) / st.fx.poison(i)
st.fx.death(i)
st.fx.text(str, { tone: 'gold'|'blood'|'ghost' })   // надпись в сцене над алтарём
st.fx.shake(power)
```
Отдельная проверочная страница: /b3d.html (src/b3d/demo-stage.js) — сцена с моком: 1 и 3 врага, бросок по кнопке.

## Модуль 2 — интерфейс: src/b3d/hud.js + src/b3d/hud.css (владелец: агент «Экран»)
Тонкий, полупрозрачный, мелкий шрифт (PT Serif / Cinzel из проекта), всё в горизонтали 16:9, тёмное стекло + тонкая золотая линия.
```js
import { createHud } from './b3d/hud.js'
const hud = createHud(rootEl, stage, { t })   // t — функция перевода из i18n.js
hud.render(vm)        // vm описан ниже, вызывается после каждого изменения
hud.destroy()
hud.on('act' | 'reroll' | 'surrender' | 'card' | 'target' | 'slot', fn)
hud.peekCard(card) / hud.tip(text) / hud.turnBanner(text) / hud.floatNum(i, n, kind)
```
vm = { round, timer, phase, myTurn, waiting,
  me: { name, ava, hp, mx, arm, mana, st },
  allies: [{ i, name, ava, hp, mx, act, dead }],
  foes: [{ i, name, hp, mx, arm, st, plr, dice, mana, nh, tgt, act, dead }],
  slots: [{ v, label, preview }],   // preview — 'Урон 6' и т.п.
  sel, hand: [{ id, k, name, cost, text, rarity, suit, lv, playable }], cardSel,
  rerolls, action: { label, enabled, style: 'main'|'end'|'wait' } }
Положение подписей врагов берётся из stage.foeAnchor(i), подписи гнёзд — из stage.slotAnchor(s).
Раскладка (по референсу): враг — имя и тонкая полоска HP справа сверху от врага; игрок — слева снизу (сердца/полоска, броня, мана);
карты — ряд маленьких карт снизу по центру; справа снизу — тонкие кнопки «Перебросить» и главная; сверху слева — раунд и таймер; флаг сдачи — маленький, сверху справа.
Портрет на телефоне: экран-подсказка «Поверните телефон» (иконка), игра продолжает жить под ним.
Проверочная страница: /hud.html (src/b3d/demo-hud.js) с моком vm, без 3D (подложка-картинка).

## Модуль 3 — логика: src/b3d/battle3d.js (владелец: агент «Логика»)
Новый контроллер боя с тем же протоколом сервера, что и src/battle.js (battle/get, battle/act, ev-события, seq, таймер),
переносит всю логику из src/battle.js и связывает stage + hud. Экспорт: openBattle3d(bid, view, onEnd).
В main.js переключение: если WebGL2 есть и не ?b2=1 — openBattle3d, иначе старый openBattle.
Telegram: в бою — tw.requestFullscreen?.(), tw.lockOrientation?.() если доступно; выход — unlock/exitFullscreen.

## Модуль 4 — звук и FPS: src/b3d/audio.js, src/b3d/quality.js, qa/perf.py (владелец: агент «Звук и FPS»)
audio.js: процедурный WebAudio (без файлов): стук кости о камень (по силе), бросок-шорох, удар, крит, лечение, щит, смерть, гул склепа, треск огня. API: createAudio() -> { clack(power), roll(), hit(crit), heal(), shield(), death(), ambience(on), fire(on), setMuted(b) }. Уважать существующий soundOn() из src/sfx.js.
quality.js: определение уровня (high/medium/low) по GPU/памяти/фактическому FPS в первые секунды; stage читает его.
qa/perf.py: Playwright (swiftshader) замер FPS на /b3d.html при 1280×720 и 844×390, отчёт в qa/perf_report.md.

## Общие правила
- Репозиторий /home/claude/kosti, ветка kosti. Не делать git commit/push — интеграцию и пуш делает оркестратор.
- Править только свои файлы. Нужна правка чужого — напиши в отчёте, что именно.
- npm-пакеты можно ставить (npm i). Сеть наружу кроме npm недоступна.
- Сборка: `npx vite build` должна проходить. В vite.config.js оркестратор добавит страницы b3d.html и hud.html в build.rollupOptions.input.
- Проверка глазами обязательна: Playwright + `--use-gl=swiftshader --enable-webgl --ignore-gpu-blocklist`, скриншоты 1280×720 и 844×390, смотреть их через Read и исправлять косяки (центровка, обрезания, наложения).
- Интерфейс на русском. Имена карт/врагов берутся из данных.
- В конце — короткий отчёт: что сделано, какие файлы, что осталось, какие правки нужны в чужих файлах.

## Разделение «3D и мир» на два модуля
- Агент «Сцена»: src/b3d/stage.js, src/b3d/altar.js, src/b3d/env.js, src/b3d/dice.js (перенос физики/вида костей из src/dice3d.js в общую сцену), src/b3d/post.js, src/b3d/demo-stage.js, b3d.html.
  stage.js собирает всё и пробрасывает API врагов и эффектов наружу (st.setFoes → foes.set и т.д., st.fx = fx).
- Агент «Враги и эффекты»: src/b3d/foes.js, src/b3d/fx.js (+ свои шейдеры/текстуры в src/b3d/shaders/, public/art/b3d/).
```js
import { createFoes } from './foes.js'   // const foes = createFoes(scene, camera, renderer, { quality })
foes.set(list); foes.setTarget(i); foes.setIntent(i, intent); foes.anchor(i, w, h) -> {x,y,top,bottom}; foes.update(dt, t); foes.dispose()
foes.position(i) -> THREE.Vector3   // мировая точка «груди» врага для эффектов
import { createFx } from './fx.js'       // const fx = createFx(scene, camera, { quality, foePos: i => Vector3, mePos: () => Vector3, shake: p => {} })
fx.hit(i, dmg, opts); fx.slash(i); fx.heal(i, n); fx.shield(i, n); fx.poison(i); fx.death(i); fx.text(str, opts); fx.update(dt, t); fx.dispose()
```
Мир: алтарь в начале координат, верх чаши на высоте y≈0 (пол чаши y=0), враги стоят на z≈-6…-8, их «ноги» на y≈-1.5, рост ~5–6 ед. Камера задаётся в stage.js.
Пока соседний модуль не готов — делай заглушку у себя в demo, но не правь его файлы.

## Отдел «Идея и стиль» (документы, код не трогают)
- Арт-директор: docs/b3d/style.md — палитра (hex), свет, материалы, типографика HUD, размеры, анимации и тайминги, что запрещено. Смотрит референсы и текущий арт в public/art.
- Геймдизайнер: docs/b3d/ux_balance.md — порядок действий игрока в бою на 3D-сцене, что показывать в каждый момент, подсказки; разбор баланса по server/content.py и server/engine.py с конкретными числами и предложениями (не править сервер).
