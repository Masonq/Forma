#!/bin/bash
# Файлы самой Доты в репозиторий не кладём: качаем открытую выгрузку перед тестами и сверкой.
set -e
B=https://raw.githubusercontent.com/dotabuff/d2vpkr/master/dota/scripts/npc
D=tests/data; mkdir -p $D/h
for f in neutral_items npc_abilities npc_heroes items; do curl -fsS -o $D/$f.txt $B/$f.txt; done
grep -o 'heroes/npc_dota_hero_[a-z_]*' $D/npc_heroes.txt | sed 's/heroes.//' | sort -u | sed "s#.*#$B/heroes/&.txt#" | (cd $D/h; xargs -P 12 -n 1 curl -fsS -O)
echo "готово: $(ls $D/h | wc -l) героев"
