# Личный сайт Владимира Патокова
Статический сайт в `site/`, белая доска с красным и золотым; чертежи и мелок рисует `site/chalk.js` на canvas.

- Три языка: сербский (главная), `site/ru/`, `site/en/`. Разметка в `tools/page.html`, все тексты в `tools/texts.py`.
- После любой правки запусти `python3 tools/build.py` и закоммить: он собирает страницы и обновляет номер версии от кэша. Файлы `site/**/index.html` руками не править.
- Тестовый адрес: https://patokov.89-208-113-147.sslip.io (закрыт от поиска: meta robots и X-Robots-Tag). Сервер сам забирает ветку `patokov` раз в минуту.
- Факты для нейросетей: таблица `BIO` в `tools/texts.py`. Из неё собираются блок «Биография», разметка schema.org и `llms.txt`.
- Боевой сайт: vladimirpatokov.ru на хостинге Beget Владимира (записи домена в Cloudflare). На этом адресе сейчас бот, сервер 46.225.6.174: сначала его переносят на поддомен agent, потом меняем запись домена. Каждая отправка в ветку `patokov` собирает боевую версию (`LIVE=1`) и выкладывает её по FTPS: `.github/workflows/beget.yml`, `deploy/beget.py`. Доступы в секретах репозитория: BEGET_HOST, BEGET_LOGIN, BEGET_PASSWORD.
- Картинки доски и полки перекрашены скриптом `tools/paint.py` из прежней зелёной версии (метка git `green-board`). Вернуть зелёную: `git checkout green-board -- site tools/page.html`.
