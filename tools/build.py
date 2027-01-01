#!/usr/bin/env python3
"""Собирает сайт на трёх языках: tools/page.html + tools/texts.py -> site/index.html (сербский), site/ru/, site/en/.
Запускать после любых правок страницы, текстов, стилей или скрипта: обновляет и номер версии от кэша."""
import re, pathlib, hashlib, html, urllib.parse
from texts import T, LANGS, REVIEWS
DOMAIN = 'patokov.89-208-113-147.sslip.io'  # при переезде сменить здесь и в deploy/install.sh
R = pathlib.Path(__file__).resolve().parent.parent / 'site'
V = hashlib.sha1(b''.join((R / f).read_bytes() for f in ('style.css', 'chalk.js'))).hexdigest()[:8]
SRC = (R.parent / 'tools' / 'page.html').read_text().replace('__V__', V).replace('patokov.89-208-113-147.sslip.io', DOMAIN)
NAMES = {'sr': 'Srpski', 'ru': 'Русский', 'en': 'English'}; CODE = {'sr': 'sr-Latn', 'ru': 'ru', 'en': 'en'}
path = lambda l: '' if l == 'sr' else l + '/'
alt = '\n'.join(f'<link rel="alternate" hreflang="{h}" href="https://{DOMAIN}/{path(l)}">' for l, h in [(l, CODE[l]) for l in LANGS] + [('sr', 'x-default')])
for n, lang in enumerate(LANGS):
    up = '' if lang == 'sr' else '../'
    d = {k: v[n] for k, v in T.items()}
    assert all(d.values()), lang
    d['wa_book'] = urllib.parse.quote(d['wa_book']); d['alternates'] = alt
    d['switch'] = ''.join(f'<b aria-current="true">{l.upper()}</b>' if l == lang else f'<a href="{up}{path(l) or "./"}" data-lang="{l}" hreflang="{CODE[l]}" lang="{CODE[l]}" title="{NAMES[l]}">{l.upper()}</a>' for l in LANGS)
    d['rev_cards'] = ''.join(f'<blockquote class="rev"><p>{html.escape(r["text"][n])}</p><cite>{html.escape(r["who"][n])}</cite></blockquote>' for r in REVIEWS) or f'<div class="rev ph">{d["rev_ph"]}</div>' * 2
    s = re.sub(r'\{\{(\w+)\}\}', lambda m: d[m[1]], SRC)
    if up: s = re.sub(r'(href|src)="(img/|fonts/|style\.css|chalk\.js)', r'\1="../\2', s)
    else: s = s.replace('<script>', '<script>try{var l=localStorage.lang;if(l==="ru"||l==="en")location.replace(l+"/")}catch(e){}</script>\n<script>', 1)
    if lang != 'ru': assert not (c := [x for x in re.findall(r'[^<>\n"]*[А-Яа-яЁё][^<>\n"]*', s) if x != 'Русский']), c
    o = R / (path(lang) or '.'); o.mkdir(exist_ok=True); (o / 'index.html').write_text(s)
(R / 'sr').mkdir(exist_ok=True)
(R / 'sr' / 'index.html').write_text('<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><title>Vladimir Patokov</title><script>try{localStorage.lang="sr"}catch(e){}location.replace("../")</script><meta http-equiv="refresh" content="0;url=../">\n')
print('ok', V)
