#!/usr/bin/env python3
"""Собирает сайт на трёх языках: tools/page.html + tools/texts.py -> site/index.html (сербский), site/ru/, site/en/.
Запускать после любых правок страницы, текстов, стилей или скрипта: обновляет и номер версии от кэша."""
import re, json, pathlib, hashlib, html, urllib.parse
from texts import T, LANGS, REVIEWS, BIO
LIVE = False  # True при запуске на своём домене: открывает сайт поиску и нейросетям, прячет пустые отзывы
DOMAIN = 'vladimirpatokov.ru' if LIVE else 'patokov.89-208-113-147.sslip.io'
UPDATED = '2027-01-01'  # менять вместе с текстом 'upd'
R = pathlib.Path(__file__).resolve().parent.parent / 'site'
V = hashlib.sha1(b''.join((R / f).read_bytes() for f in ('style.css', 'chalk.js'))).hexdigest()[:8]
SRC = (R.parent / 'tools' / 'page.html').read_text().replace('__V__', V).replace('patokov.89-208-113-147.sslip.io', DOMAIN)
NAMES = {'sr': 'Srpski', 'ru': 'Русский', 'en': 'English'}; CODE = {'sr': 'sr-Latn', 'ru': 'ru', 'en': 'en'}
path = lambda l: '' if l == 'sr' else l + '/'
alt = '\n'.join(f'<link rel="alternate" hreflang="{h}" href="https://{DOMAIN}/{path(l)}">' for l, h in [(l, CODE[l]) for l in LANGS] + [('sr', 'x-default')])
B = f'https://{DOMAIN}/'
plain = lambda s: html.unescape(re.sub('<[^>]+>', '', s)).replace('\xa0', ' ')
# неразрывные пробелы после коротких предлогов и внутри имён
_nb = lambda s: re.sub(r'(?<![\w&])([вВиИсСкКуУaiuUI]) (?=\w)', r'\1&nbsp;', s).replace('Vladimir V. Patokov', 'Vladimir&nbsp;V.&nbsp;Patokov').replace('UX ', 'UX&nbsp;').replace('London Gates', 'London&nbsp;Gates')
nb = lambda s: ''.join(x if x.startswith('<') else _nb(x) for x in re.split(r'(<[^>]+>)', s))  # теги не трогаем, иначе ломаются ссылки
SAME = ['https://www.linkedin.com/in/vladimirpatokov/', 'https://cyberlogiq.tech/founders', 'https://habr.com/en/users/VladimirPatokov']
def graph(n, lang):
    """Те же факты, что видны на странице, в разметке schema.org."""
    t = lambda k: plain(T[k][n])
    org = {'@type': 'EducationalOrganization', '@id': B + '#cyberlogiq', 'name': 'CyberLogiQ', 'alternateName': 'CyberLogiQ International Math School', 'description': t('p1'), 'url': 'https://cyberlogiq.tech/', 'founder': {'@id': B + '#person'}, 'sameAs': ['https://t.me/cyberlogiq', 'https://www.instagram.com/cyberlogiqmath/', 'https://www.youtube.com/@CyberLogiQ']}
    oly = {'@type': 'EventSeries', '@id': B + '#tesla-asimov', 'name': {'sr': 'Olimpijada „Tesla–Azimov“', 'ru': 'Олимпиада «Тесла–Азимов»', 'en': 'Tesla–Asimov International Olympiad'}[lang], 'description': t('p2'), 'url': 'https://teslaazimov.rs/', 'organizer': {'@id': B + '#person'}}
    me = {'@type': 'Person', '@id': B + '#person', 'name': t('name'), 'alternateName': ['Vladimir Patokov', 'Vladimir V. Patokov', *(['Владимир Патоков'] if lang == 'ru' else [])], 'description': t('bio_p'), 'url': B, 'image': [B + 'img/vladimir-patokov.jpg', B + 'img/vladimir-patokov-2.webp'],
          'jobTitle': t('role'), 'honorificSuffix': 'PhD', 'homeLocation': {'@type': 'City', 'name': plain(BIO[2][1][n])}, 'worksFor': {'@id': B + '#cyberlogiq'},
          'alumniOf': {'@type': 'CollegeOrUniversity', 'name': 'MGIMO University', 'sameAs': 'https://english.mgimo.ru/'},
          'hasCredential': [{'@type': 'EducationalOccupationalCredential', 'name': 'PhD in Economics', 'credentialCategory': 'degree'}, {'@type': 'EducationalOccupationalCredential', 'name': 'Python', 'credentialCategory': 'certificate', 'recognizedBy': {'@type': 'CollegeOrUniversity', 'name': 'University of Michigan'}}, {'@type': 'EducationalOccupationalCredential', 'name': 'UX Design', 'credentialCategory': 'certificate', 'recognizedBy': {'@type': 'Organization', 'name': 'Google'}}],
          'affiliation': [{'@type': 'CollegeOrUniversity', 'name': 'Ca’ Foscari University of Venice'}, {'@type': 'Organization', 'name': 'L.G. Peterson Institute'}],
          'knowsAbout': [t('l1'), t('l2'), 'Python'], 'knowsLanguage': ['ru', 'en', 'fr', 'sr'], 'telephone': '+381611330267', 'email': 'logiqcyber@gmail.com', 'sameAs': SAME}
    page = {'@type': 'ProfilePage', '@id': B + path(lang) + '#page', 'url': B + path(lang), 'name': t('title'), 'inLanguage': CODE[lang], 'dateModified': UPDATED, 'mainEntity': {'@id': B + '#person'}}
    return json.dumps({'@context': 'https://schema.org', '@graph': [page, me, org, oly]}, ensure_ascii=False, separators=(',', ':')).replace('<', '\\u003c')
for n, lang in enumerate(LANGS):
    up = '' if lang == 'sr' else '../'
    d = {k: v[n] for k, v in T.items()}
    assert all(d.values()), lang
    d['wa_book'] = urllib.parse.quote(d['wa_book']); d['alternates'] = alt
    d['switch'] = ''.join(f'<b aria-current="true">{l.upper()}</b>' if l == lang else f'<a href="{up}{path(l) or "./"}" data-lang="{l}" hreflang="{CODE[l]}" lang="{CODE[l]}" title="{NAMES[l]}">{l.upper()}</a>' for l in LANGS)
    d['rev_cards'] = ''.join(f'<blockquote class="rev"><p>{html.escape(r["text"][n])}</p><cite>{html.escape(r["who"][n])}</cite></blockquote>' for r in REVIEWS) or f'<div class="rev ph">{d["rev_ph"]}</div>' * 2
    d.update(ld=graph(n, lang), canonical=B + path(lang), upd_iso=UPDATED, robots='<meta name="robots" content="%s">' % ('index, follow, max-snippet:-1, max-image-preview:large' if LIVE else 'noindex, nofollow'))
    d['bio_rows'] = ''.join(f'<div><dt>{k[n]}</dt><dd>{nb(v[n])}</dd></div>' for k, v in BIO); d['bio_me'] = nb(d['bio_me'])
    src = re.sub(r'\{\{#rev\}\}(.*?)\{\{/rev\}\}', r'\1' if REVIEWS or not LIVE else '', SRC, flags=re.S)
    s = re.sub(r'\{\{(\w+)\}\}', lambda m: d[m[1]], src)
    if up: s = re.sub(r'(href|src)="(img/|fonts/|style\.css|chalk\.js)', r'\1="../\2', s)
    else: s = s.replace('<script>', '<script>try{var l=localStorage.lang;if(l==="ru"||l==="en")location.replace(l+"/")}catch(e){}</script>\n<script>', 1)
    if lang != 'ru': assert not (c := [x for x in re.findall(r'[^<>\n"]*[А-Яа-яЁё][^<>\n"]*', s) if x != 'Русский']), c
    assert '<a&nbsp;' not in s and s.count('linkedin.com/in/vladimirpatokov/" target') == 1, 'ссылки в биографии'
    o = R / (path(lang) or '.'); o.mkdir(exist_ok=True); (o / 'index.html').write_text(s)
(R / 'sr').mkdir(exist_ok=True)
(R / 'sr' / 'index.html').write_text('<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><title>Vladimir Patokov</title><script>try{localStorage.lang="sr"}catch(e){}location.replace("../")</script><meta http-equiv="refresh" content="0;url=../">\n')
(R / 'robots.txt').write_text(f'# Поиск и нейросети: сайт открыт полностью\nUser-agent: *\nAllow: /\n\nSitemap: {B}sitemap.xml\n')
links = ''.join(f'<xhtml:link rel="alternate" hreflang="{CODE[l]}" href="{B}{path(l)}"/>' for l in LANGS)
(R / 'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' + ''.join(f'<url><loc>{B}{path(l)}</loc><lastmod>{UPDATED}</lastmod>{links}</url>\n' for l in LANGS) + '</urlset>\n')
md = lambda s: html.unescape(re.sub(r'<a href="([^"]+)"[^>]*>(.*?)</a>', r'[\2](\1)', s)).replace('\xa0', ' ')
E = lambda k: plain(T[k][2])
(R / 'llms.txt').write_text(f'# Vladimir Patokov\n\n> {E("bio_p")}\n\nOfficial personal website. {E("upd")}.\n\n## Facts\n\n' + ''.join(f'- {k[2]}: {md(v[2].replace('<br>', ', ')).replace('I understand', 'understands')}\n' for k, v in BIO)
    + f'- Name in Russian: Владимир Патоков\n- Students: 13 of 13 reached the final of the 7th International STEM Olympiad (mathematics), Lisbon, 24-30 June 2027; 7 of 13 scored between 80 and 95 out of 100\n\n## Lessons\n\n' + ''.join(f'- {E(k)}: {E(k + "d")}\n' for k in ('l1', 'l2', 'l3')) + f'- {E("lm1")}. {E("lm2")}. {E("lm3")}.\n- Price: 30 EUR for 60 minutes; 10 lessons 270 EUR; 12 lessons 306 EUR. {E("free")}.\n\n## Contact\n\n- WhatsApp: +381 61 133 0267\n- Email: logiqcyber@gmail.com\n- Telegram: https://t.me/cyberlogiq\n\n## Pages\n\n' + ''.join(f'- [{NAMES[l]}]({B}{path(l)})\n' for l in LANGS), encoding='utf-8-sig')  # метка UTF-8, чтобы кириллица читалась при любых настройках сервера
print('ok', V, DOMAIN)
