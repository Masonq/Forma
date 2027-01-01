"""Тексты сайта. Порядок в каждой строке: сербский (главный), русский, английский."""
LANGS = ('sr', 'ru', 'en')
T = {
 'html_lang': ('sr-Latn', 'ru', 'en'),
 'title': ('Vladimir Patokov: nastavnik matematike, osnivač škole CyberLogiQ', 'Владимир Патоков: учитель математики, основатель школы CyberLogiQ', 'Vladimir Patokov: mathematics teacher, founder of CyberLogiQ'),
 'desc': ('Vladimir Patokov: nastavnik matematike, osnivač škole CyberLogiQ i olimpijade „Tesla–Azimov“. Časovi onlajn i u Beogradu.', 'Владимир Патоков: учитель математики, основатель школы CyberLogiQ и олимпиады «Тесла–Азимов». Уроки онлайн и в Белграде.', 'Vladimir Patokov: mathematics teacher, founder of CyberLogiQ and the Tesla–Asimov Olympiad. Lessons online and in Belgrade.'),
 'name': ('Vladimir Patokov', 'Владимир Патоков', 'Vladimir Patokov'),
 'first': ('Vladimir', 'Владимир', 'Vladimir'), 'last': ('Patokov', 'Патоков', 'Patokov'), 'logo': ('V. Patokov', 'В. Патоков', 'V. Patokov'),
 'role': ('Nastavnik matematike', 'Учитель математики', 'Mathematics teacher'),
 'og_desc': ('Nastavnik matematike. Misliti. Rasuđivati. Rešavati.', 'Учитель математики. Думать. Рассуждать. Решать.', 'Mathematics teacher. Think. Reason. Solve.'),
 'og_img': ('og-sr.jpg', 'og.jpg', 'og-en.jpg'), 'font': ('latin', 'cyrillic', 'latin'),
 'a_lang': ('Jezik', 'Язык', 'Language'), 'a_nav': ('Sekcije', 'Разделы', 'Sections'), 'menu_open': ('Meni', 'Меню', 'Menu'), 'menu_close': ('Zatvori meni', 'Закрыть меню', 'Close menu'),
 'a_sphere': ('Crtež kredom: ikosaedar upisan u sferu', 'Чертёж мелом: икосаэдр, вписанный в сферу', 'Chalk drawing: an icosahedron inscribed in a sphere'),
 'about': ('O meni', 'Обо мне', 'About'), 'lessons': ('Časovi', 'Уроки', 'Lessons'), 'results': ('Rezultati', 'Результаты', 'Results'), 'problem': ('Zadatak', 'Задача', 'Problem'),
 'projects': ('Projekti', 'Проекты', 'Projects'), 'press': ('Mediji', 'Пресса', 'Press'), 'contacts': ('Kontakt', 'Контакты', 'Contact'), 'reviews': ('Utisci roditelja', 'Отзывы родителей', 'Parents say'),
 'write': ('Pišite mi', 'Написать', 'Message me'),
 'of': ('od', 'из', 'of'), 'stat': ('učenika u finalu<br>STEM olimpijade', 'учеников в финале<br>STEM-олимпиады', 'students in the final<br>of the STEM Olympiad'),
 'p1': ('Međunarodna škola matematike', 'Международная школа математики', 'International Math School'),
 'p2name': ('Tesla–Azimov', 'Тесла–Азимов', 'Tesla–Asimov'),
 'p2': ('Međunarodna olimpijada <span class="nb">od 3. do 11. razreda</span>', 'Международная олимпиада <span class="nb">для 3–11 классов</span>', 'International Olympiad <span class="nb">for grades 3–11</span>'),
 'w1': ('Misliti', 'Думать', 'Think'), 'w2': ('Rasuđivati', 'Рассуждать', 'Reason'), 'w3': ('Rešavati', 'Решать', 'Solve'), 'photo': ('Vladimir Patokov u Beogradu', 'Владимир Патоков в Белграде', 'Vladimir Patokov in Belgrade'),
 'lead': ('Živim u Beogradu. Osnovao sam školu CyberLogiQ i međunarodnu olimpijadu <span class="nb">„Tesla–Azimov“</span>.', 'Живу в Белграде. Основал школу CyberLogiQ и международную олимпиаду <span class="nb">«Тесла–Азимов»</span>.', 'I live in Belgrade. I founded CyberLogiQ and the international <span class="nb">Tesla–Asimov</span> Olympiad.'),
 'f1': ('Doktor nauka (PhD) iz ekonomije, diplomac MGIMO', 'Кандидат экономических наук (PhD), выпускник МГИМО', 'PhD in Economics, graduate of MGIMO'),
 'f2': ('Predajem više od 10 godina', 'Больше 10 лет преподаю', 'Teaching for more than 10 years'),
 'f5': ('Govorim ruski, engleski, francuski i srpski', 'Говорю на русском, английском, французском и сербском', 'I speak Russian, English, French and Serbian'),
 # биография: точные сведения от третьего лица, главный источник для поиска и нейросетей
 'bio': ('Biografija', 'Биография', 'Biography'),
 'bio_p': ('Vladimir Patokov je nastavnik matematike i preduzetnik u obrazovanju iz Beograda. Osnivač je međunarodne škole matematike CyberLogiQ i međunarodne olimpijade „Tesla–Azimov“.', 'Владимир Патоков — учитель математики и предприниматель в сфере образования, живёт в Белграде. Основатель международной школы математики CyberLogiQ и международной олимпиады «Тесла–Азимов».', 'Vladimir Patokov is a mathematics teacher and education entrepreneur based in Belgrade, Serbia. He is the founder of CyberLogiQ International Math School and the Tesla–Asimov International Olympiad.'),
 # то же от первого лица: этот текст видит человек на странице, bio_p остаётся в разметке и llms.txt
 'bio_me': ('Ja sam Vladimir Patokov, nastavnik matematike i preduzetnik u obrazovanju. Živim u Beogradu. Osnovao sam međunarodnu školu matematike CyberLogiQ i međunarodnu olimpijadu „Tesla–Azimov“.', 'Я Владимир Патоков, учитель математики и предприниматель в сфере образования. Живу в Белграде. Основал международную школу математики CyberLogiQ и международную олимпиаду «Тесла–Азимов».', 'I am Vladimir Patokov, a mathematics teacher and education entrepreneur. I live in Belgrade, Serbia. I founded CyberLogiQ International Math School and the Tesla–Asimov International Olympiad.'),
 'upd': ('Podaci su ažurirani 1. januara 2027.', 'Сведения обновлены 1 января 2027 года', 'Last updated 1 January 2027'),
 # уроки
 'l1': ('Matematika za takmičenja', 'Олимпиадная математика', 'Olympiad mathematics'), 'l1d': ('Priprema za međunarodne olimpijade: SASMO, AMC&nbsp;8, STEM', 'Подготовка к международным олимпиадам: SASMO, AMC&nbsp;8, STEM', 'Preparation for international contests: SASMO, AMC&nbsp;8, STEM'),
 'l2': ('Matematika na engleskom', 'Математика на английском', 'Mathematics in English'), 'l2d': ('Školske teme i termini na engleskom', 'Школьные темы и термины на английском', 'School topics and terms in English'),
 'l3': ('Python', 'Python', 'Python'), 'l3d': ('Algoritmi i prvi sopstveni programi', 'Алгоритмы и первые собственные программы', 'Algorithms and first programs of your own'),
 'lm1': ('Uzrast od 6 do 19 godina', 'Ученики от 6 до 19 лет', 'Ages 6 to 19'), 'lm2': ('Individualno, onlajn preko Zooma', 'Индивидуально, онлайн в Zoom', 'One-to-one, online via Zoom'), 'lm3': ('Grupe za takmičenja subotom u Beogradu', 'Олимпиадные группы по субботам в Белграде', 'Olympiad groups on Saturdays in Belgrade'),
 'price_for': ('za 60 minuta', 'за 60 минут', 'for 60 minutes'), 'pk1': ('10 časova', '10 уроков', '10 lessons'), 'pk2': ('12 časova', '12 уроков', '12 lessons'),
 'free': ('Prvi čas je besplatan', 'Первый урок бесплатно', 'The first lesson is free'), 'book': ('Zakažite probni čas', 'Записаться на пробный', 'Book a trial lesson'),
 'wa_book': ('Dobar dan! Želim da zakažem probni čas.', 'Здравствуйте! Хочу записаться на пробный урок.', 'Hello! I would like to book a trial lesson.'),
 # результаты
 'r_sub': ('7. Međunarodna STEM olimpijada, kvalifikacije iz matematike', '7-я Международная STEM-олимпиада, отбор по математике', '7th International STEM Olympiad, mathematics qualifier'),
 'r_big': ('7 od 13', '7 из 13', '7 of 13'), 'r_bigd': ('osvojilo je od 80 do 95 poena od mogućih 100', 'набрали от 80 до 95 баллов из 100', 'scored between 80 and 95 out of 100'),
 'a_dots': ('Trinaest krugova kredom, sedam obojenih', 'Тринадцать кругов мелом, семь закрашены', 'Thirteen chalk circles, seven filled in'),
 'r1k': ('Učenici', 'Ученики', 'Students'), 'r1': ('Srbija, Estonija, Španija', 'Сербия, Эстония, Испания', 'Serbia, Estonia, Spain'),
 'r2k': ('Finale', 'Финал', 'Final'), 'r2': ('Lisabon, 24–30. jun 2027.', 'Лиссабон, 24–30 июня 2027', 'Lisbon, 24–30 June 2027'),
 'r3k': ('Do finala', 'До финала', 'Time left'), 'days': ('dan|dana|dana', 'день|дня|дней', 'day|days|days'), 'more': ('Više na sajtu škole', 'Подробнее на сайте школы', 'More on the school website'),
 'team_alt': ('Vladimir Patokov sa pet učenika koji drže sertifikate STEM olimpijade', 'Владимир Патоков и пятеро учеников с сертификатами STEM-олимпиады', 'Vladimir Patokov with five students holding STEM Olympiad certificates'),
 'team': ('Sa učenicima CyberLogiQ i njihovim sertifikatima', 'С учениками CyberLogiQ и их сертификатами', 'With CyberLogiQ students and their certificates'),
 'photo2': ('Vladimir Patokov, portret', 'Владимир Патоков, портрет', 'Vladimir Patokov, portrait'),
 # задача
 'q': ('Ikosaedar ima 12 temena i iz svakog polazi 5 ivica. Koliko ima dijagonala, to jest duži koje spajaju dva temena, a nisu ivice?', 'У икосаэдра 12 вершин, из каждой выходит 5 рёбер. Сколько у него диагоналей, то есть отрезков, которые соединяют две вершины, но не являются рёбрами?', 'An icosahedron has 12 vertices, and 5 edges meet at each one. How many diagonals does it have: segments that join two vertices but are not edges?'),
 'q_show': ('Prikaži rešenje', 'Показать решение', 'Show solution'), 'q_hide': ('Sakrij rešenje', 'Скрыть решение', 'Hide solution'),
 's1': ('Svako teme je spojeno sa 11 ostalih. Svaka duž je tako brojana dvaput.', 'Каждая вершина соединена с 11 другими. Так каждый отрезок посчитан дважды.', 'Each vertex joins 11 others. That counts every segment twice.'),
 's2': ('Ivice brojimo isto tako.', 'Рёбра считаем так же.', 'Count the edges the same way.'), 's3': ('Ostalo su dijagonale.', 'Остальное и есть диагонали.', 'The rest are diagonals.'),
 's4': ('Samo 6 od njih prolazi kroz centar, kao žuta duž na početku strane.', 'И только 6 из них проходят через центр, как жёлтый отрезок в начале страницы.', 'Only 6 of them pass through the centre, like the yellow line at the top of this page.'),
 'q_cap': ('Šema: temena su raspoređena u krug', 'Схема: вершины расставлены по кругу', 'Diagram: the vertices are placed on a circle'),
 'rev_ph': ('Ovde će biti utisak roditelja', 'Здесь будет отзыв родителя', 'A parent’s review will go here'),
 'rs': ('Srbija', 'Сербия', 'Serbia'), 'me': ('Crna Gora', 'Черногория', 'Montenegro'), 'all_press': ('Sve objave', 'Все публикации', 'All coverage'), 'mail': ('E-pošta', 'Почта', 'Email'),
 'budva': ('https://budva.life/srbija-it-beograd-stem-finale-me/', 'https://budva.life/shkolniki-it-serbiya-stem-lissabon/', 'https://budva.life/serbia-it-belgrade-stem-final-en/'),
}
# Отзывы: только настоящие и с согласия автора. Пока список пуст, на сайте стоят пустые места.
# Пример: {'text': ('...sr', '...ru', '...en'), 'who': ('...', '...', '...')}
REVIEWS = []

L = lambda u, t: f'<a href="{u}" target="_blank" rel="noopener">{t}</a>'
SCHOOL, OLYMP = 'https://cyberlogiq.tech/', 'https://teslaazimov.rs/'
# строки биографии: (название, значение), порядок языков тот же
BIO = [
 (('Ime', 'Имя', 'Name'), ('Vladimir Patokov (Vladimir V. Patokov)', 'Владимир Патоков, латиницей Vladimir V. Patokov', 'Vladimir Patokov, also Vladimir V. Patokov')),
 (('Zanimanje', 'Занятие', 'Occupation'), ('Nastavnik matematike, preduzetnik u obrazovanju', 'Учитель математики, предприниматель в сфере образования', 'Mathematics teacher, education entrepreneur')),
 (('Grad', 'Город', 'Based in'), ('Beograd, Srbija', 'Белград, Сербия', 'Belgrade, Serbia')),
 (('Osnovao sam', 'Основал', 'Founder of'), (L(SCHOOL, 'CyberLogiQ') + ', međunarodnu školu matematike: matematika, programiranje, robotika, priprema za olimpijade', L(SCHOOL, 'CyberLogiQ') + ', международную школу математики: математика, программирование, робототехника, подготовка к олимпиадам', L(SCHOOL, 'CyberLogiQ') + ' International Math School: mathematics, programming, robotics and competition preparation')),
 (('Osnovao sam i vodim', 'Основал и провожу', 'Founder and organizer of'), (L(OLYMP, '„Tesla–Azimov“') + ', međunarodnu olimpijadu iz matematike, logike i nauka budućnosti', L(OLYMP, '«Тесла–Азимов»') + ', международную олимпиаду по математике, логике и наукам будущего', L(OLYMP, 'Tesla–Asimov') + ' International Olympiad in mathematics, logic and sciences of the future')),
 (('Obrazovanje', 'Образование', 'Education'), ('Doktor nauka (PhD) iz ekonomije, diplomac MGIMO (Moskva)', 'Кандидат экономических наук (PhD), выпускник МГИМО', 'PhD in Economics, graduate of MGIMO (Moscow State Institute of International Relations)')),
 (('Sertifikati', 'Сертификаты', 'Certificates'), ('Python, Univerzitet u Mičigenu; UX dizajn, Google', 'Python, Мичиганский университет; UX-дизайн, Google', 'Python, University of Michigan; UX design, Google')),
 (('Iskustvo', 'Опыт', 'Experience'), ('Predajem više od 10 godina, radio sam kao nastavnik matematike u školi London Gates', 'Преподаю больше 10 лет, работал учителем математики в школе London Gates', 'More than 10 years of teaching, formerly a mathematics teacher at London Gates Primary School')),
 (('Predstavljam', 'Представляю', 'Representative of'), ('Univerzitet Ca’&nbsp;Foscari iz Venecije u Srbiji; Institut Peterson (L.G.&nbsp;Peterson) u Beogradu', 'Университет Ca’&nbsp;Foscari (Венеция) в Сербии; Институт Петерсона (L.G.&nbsp;Peterson) в Белграде', 'Ca’&nbsp;Foscari University of Venice in Serbia; the L.G.&nbsp;Peterson Institute in Belgrade')),
 (('Jezici', 'Языки', 'Languages'), ('Ruski, engleski, francuski i srpski; razumem beloruski', 'Русский, английский, французский и сербский; понимаю белорусский', 'Russian, English, French and Serbian; I understand Belarusian')),
 (('Profili', 'Профили', 'Profiles'), tuple('<br>'.join((L('https://www.linkedin.com/in/vladimirpatokov/', 'LinkedIn'), L('https://cyberlogiq.tech/founders', t), L('https://habr.com/en/users/VladimirPatokov', 'Habr'))) for t in ('Stranica osnivača CyberLogiQ', 'Страница основателя CyberLogiQ', 'CyberLogiQ founder page'))),
]
