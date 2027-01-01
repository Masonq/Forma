#!/usr/bin/env python3
"""Выкладка папки site/ на хостинг Beget по FTP с шифрованием (FTPS).
Доступы берутся из переменных BEGET_HOST, BEGET_LOGIN, BEGET_PASSWORD. Чужие файлы не удаляет и не трогает:
если в папке лежит не наш сайт и не заглушка Beget, останавливается."""
import os, ssl, sys, ftplib, pathlib
SITE = pathlib.Path(__file__).resolve().parent.parent / 'site'
MARK = 'version.txt'; STUB = {'.', '..', 'index.php', 'index.html', 'cgi-bin', '.htaccess', '.well-known', '.ftpquota'}
class TLS(ftplib.FTP_TLS):
    """Многие серверы требуют ту же TLS-сессию и для передачи файлов."""
    def ntransfercmd(self, cmd, rest=None):
        conn, size = ftplib.FTP.ntransfercmd(self, cmd, rest)
        if self._prot_p: conn = self.context.wrap_socket(conn, server_hostname=self.host, session=self.sock.session)
        return conn, size
def stop(t): print('::error::' + t); sys.exit(1)
host, user, pw = (os.environ.get(k, '').strip() for k in ('BEGET_HOST', 'BEGET_LOGIN', 'BEGET_PASSWORD'))
if not (host and user and pw): print('::notice::Доступы к Beget ещё не добавлены, выкладку пропускаю'); sys.exit(0)
ctx = ssl.create_default_context()
if os.environ.get('BEGET_TEST'): ctx.check_hostname = False; ctx.verify_mode = ssl.CERT_NONE
try:
    f = TLS(context=ctx, timeout=60, encoding='utf-8'); f.connect(host, int(os.environ.get('BEGET_PORT', 21))); f.login(user, pw); f.prot_p()
except ssl.SSLError as e: stop(f'Шифрованное соединение не установлено: {e}')
except ftplib.error_perm as e: stop(f'Beget не принял логин или пароль: {e}')
except OSError as e: stop(f'Сервер недоступен: {e}')
def names():
    try: return {n.rsplit('/', 1)[-1] for n in f.nlst()}
    except ftplib.error_perm: return set()  # так некоторые серверы отвечают на пустую папку
have = names()
if 'public_html' in have and MARK not in have: f.cwd('public_html'); have = names()
if MARK not in have and (extra := have - STUB): stop('В папке лежат чужие файлы, ничего не менял: ' + ', '.join(sorted(extra)[:10]))
files = sorted((p for p in SITE.rglob('*') if p.is_file()), key=lambda p: (p.suffix == '.html', str(p))); made = set()
for p in files:
    r = p.relative_to(SITE)
    for d in reversed(r.parents[:-1]):
        if d not in made:
            made.add(d)
            try: f.mkd(d.as_posix())
            except ftplib.error_perm: pass
    with p.open('rb') as h: f.storbinary(f'STOR {r.as_posix()}', h)
f.quit(); print(f'Выложено файлов: {len(files)}')
