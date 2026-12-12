# Пробный 3D-сундук (Золотой) — эксперимент

Модель собрана вручную в Blender (скриптом) по арту `assets/ch_gold.webp` / `ch_gold_o.webp`. В игру не встроена.

## Файлы
- `chest_gold.meshopt.glb` — для игры: ~1,2 МБ, сжатие meshopt (в three.js нужен `MeshoptDecoder`).
- `chest_gold.glb` — то же без сжатия (~3 МБ), открывается где угодно.
- `chest_gold_final.blend` — исходник для правок.
- `renders/compare_closed.jpg`, `renders/compare_open.jpg` — арт слева, модель справа; `renders/views.jpg` — спереди, сбоку, сзади.
- `viewer.html` — просмотр в three.js r170 (крутить, кнопка «Открыть»). Нужно открыть через http-сервер рядом с glb.
- `src/` — скрипты: `textures.py` → `build.py` → `post.py` (запекание теней + экспорт), `render.py` — рендеры.

## Что внутри модели
- ~40,6 тыс. треугольников: корпус ~18,9k, крышка ~21,7k.
- Два меша: `ChestBody` и `ChestLid` (ось крышки на задних петлях), анимация `open` (30 кадров, крышка открывается с отскоком).
- PBR: золото с потёртостями, чёрный лак с золотой филигранью, рубин, монеты со слабым свечением.
- Запечённые тени (AO) во втором UV-канале: корпус 1024, крышка 512.

## Пересборка
Blender как модуль Python (`pip install bpy` под Python 3.11), затем по порядку `textures.py`, `build.py`, `post.py`. Запекание иногда падает (segfault) — просто перезапустить `post.py`.
Сжатие: `gltfpack -i chest_gold.glb -o chest_gold.meshopt.glb -cc -kn -km`.
