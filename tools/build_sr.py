#!/usr/bin/env python3
"""Сербская версия собирается из русской: site/index.html -> site/sr/index.html. Запускать после правок русской страницы."""
import re, pathlib
R = pathlib.Path(__file__).resolve().parent.parent / 'site'
T = [
 ('<html lang="ru">', '<html lang="sr-Latn">'),
 ('<title>Владимир Патоков, учитель математики</title>', '<title>Vladimir Patokov, nastavnik matematike</title>'),
 ('Владимир Патоков: учитель математики, основатель школы CyberLogiQ и олимпиады «Тесла–Азимов». Белград.', 'Vladimir Patokov: nastavnik matematike, osnivač škole CyberLogiQ i olimpijade „Tesla–Azimov“. Beograd.'),
 ('content="Владимир Патоков"', 'content="Vladimir Patokov"'),
 ('Учитель математики. Думать. Рассуждать. Решать.', 'Nastavnik matematike. Misliti. Rasuđivati. Rešavati.'),
 ('img/og.jpg', 'img/og-sr.jpg'),
 ('playfair-display-cyrillic-400', 'playfair-display-latin-400'),
 ('>В. Патоков<', '>V. Patokov<'), ('aria-label="Разделы"', 'aria-label="Sekcije"'),
 ('>Обо мне</a>', '>O meni</a>'), ('>Проекты</a>', '>Projekti</a>'), ('>Пресса</a>', '>Mediji</a>'), ('>Контакты</a>', '>Kontakt</a>'),
 ('<div class="lang" aria-label="Язык"><b aria-current="true">RU</b><a href="sr/" hreflang="sr-Latn" lang="sr-Latn" title="Srpski">SR</a></div>', '<div class="lang" aria-label="Jezik"><a href="../" hreflang="ru" lang="ru" title="Русский">RU</a><b aria-current="true">SR</b></div>'),
 ('aria-label="Меню"', 'aria-label="Meni"'),
 ('>Владимир<', '>Vladimir<'), ('>Патоков<', '>Patokov<'), ('>Учитель математики<', '>Nastavnik matematike<'),
 ('Чертёж мелом: икосаэдр, вписанный в сферу', 'Crtež kredom: ikosaedar upisan u sferu'),
 ('</i> из 13<', '</i> od 13<'), ('учеников в финале<br>STEM-олимпиады', 'učenika u finalu<br>STEM olimpijade'),
 ('<h2>Проекты</h2>', '<h2>Projekti</h2>'), ('<p>Международная школа математики</p>', '<p>Međunarodna škola matematike</p>'),
 ('>Тесла–Азимов</h3>', '>Tesla–Azimov</h3>'),
 ('Международная олимпиада <span class="nb">для 3–11 классов</span>', 'Međunarodna olimpijada <span class="nb">od 3. do 11. razreda</span>'),
 ('<h2>Обо мне</h2>', '<h2>O meni</h2>'), ('<span>Думать</span>', '<span>Misliti</span>'), ('<span>Рассуждать</span>', '<span>Rasuđivati</span>'), ('<span>Решать</span>', '<span>Rešavati</span>'),
 ('<span>Фото</span>', '<span>Foto</span>'),
 ('Живу в Белграде. Основал школу CyberLogiQ и международную олимпиаду <span class="nb">«Тесла–Азимов»</span>.', 'Živim u Beogradu. Osnovao sam školu CyberLogiQ i međunarodnu olimpijadu <span class="nb">„Tesla–Azimov“</span>.'),
 ('PhD по экономике, выпускник МГИМО', 'Doktor ekonomskih nauka, diplomac MGIMO'),
 ('Больше 10 лет преподаю', 'Predajem više od 10 godina'),
 ('Представляю в Сербии университет Ca’&nbsp;Foscari в Венеции', 'Predstavljam u Srbiji Univerzitet Ca’&nbsp;Foscari iz Venecije'),
 ('Представляю в Белграде Институт Петерсона', 'Predstavljam u Beogradu Institut Peterson'),
 ('Говорю на русском, английском, французском и сербском', 'Govorim ruski, engleski, francuski i srpski'),
 ('<h2>Пресса</h2>', '<h2>Mediji</h2>'), ('<em>Черногория</em>', '<em>Crna Gora</em>'), ('>Все публикации<', '>Sve objave<'),
 ('https://budva.life/shkolniki-it-serbiya-stem-lissabon/', 'https://budva.life/srbija-it-beograd-stem-finale-me/'),
 ('<h2>Контакты</h2>', '<h2>Kontakt</h2>'), ('<span>Почта</span>', '<span>E-pošta</span>'),
]
s = (R / 'index.html').read_text()
for a, b in T:
    assert a in s, 'нет в русской странице: ' + a
    s = s.replace(a, b)
s = s.replace('>Написать</a>', '>Pišite mi</a>').replace('<em>Сербия</em>', '<em>Srbija</em>')
s = re.sub(r'<script>try\{var l=.*?</script>\n', '', s)
s = re.sub(r'(href|src)="(img/|fonts/|style\.css|chalk\.js)', r'\1="../\2', s)
left = [l.strip() for l in re.findall(r'[^<>\n]*[А-Яа-яЁё][^<>\n]*', s) if 'Русский' not in l]
assert not left, left
(R / 'sr').mkdir(exist_ok=True); (R / 'sr' / 'index.html').write_text(s); print('ok', len(s))
