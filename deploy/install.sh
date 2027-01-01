#!/usr/bin/env bash
# Личный сайт В. Патокова: установка одной командой, повторный запуск безопасен.
# Сайт статический. Дальше обновляется сам из ветки patokov раз в минуту.
set -uo pipefail
APP=/opt/patokov; NAME=patokov; DOMAIN=${DOMAIN:-patokov.89-208-113-147.sslip.io}; WEB=/var/www/patokov
CERT=/etc/letsencrypt/live/$DOMAIN/fullchain.pem
case $DOMAIN in *sslip.io) ROBOTS='add_header X-Robots-Tag "noindex, nofollow";'; WWW=;; *) ROBOTS=; WWW=www.$DOMAIN;; esac  # тестовый адрес закрыт от поиска, свой домен открыт
fail() { echo "ОШИБКА: $*"; exit 1; }
for t in git nginx certbot curl; do command -v $t >/dev/null || fail "нет программы $t"; done

# 1. Обновлялка: забирает ветку и собирает копию с новой версией стилей и скриптов
cat > /usr/local/bin/$NAME-update <<'UPD'
#!/usr/bin/env bash
set -euo pipefail
export GIT_TERMINAL_PROMPT=0
cd /opt/patokov
timeout 50 git fetch -q --depth 1 origin patokov
NEW=$(git rev-parse --short FETCH_HEAD)
[ "$NEW" = "$(cat /var/www/patokov/version.txt 2>/dev/null || true)" ] && exit 0
git reset -q --hard FETCH_HEAD
TMP=$(mktemp -d /var/www/.patokov.XXXX)
cp -r site/. "$TMP/"
sed -i "s/__V__/$NEW/g" "$TMP/index.html"
echo "$NEW" > "$TMP/version.txt"
chmod -R a+rX "$TMP"
rm -rf /var/www/patokov.old
[ -d /var/www/patokov ] && mv /var/www/patokov /var/www/patokov.old
mv "$TMP" /var/www/patokov
rm -rf /var/www/patokov.old
UPD
chmod +x /usr/local/bin/$NAME-update
mkdir -p /var/www /var/www/$NAME-acme
/usr/local/bin/$NAME-update || fail "не удалось забрать сайт из GitHub"
[ -f $WEB/index.html ] || fail "сайт не собрался"

cat > /etc/systemd/system/$NAME-update.service <<U
[Unit]
Description=Update $DOMAIN from GitHub
[Service]
Type=oneshot
ExecStart=/usr/local/bin/$NAME-update
U
cat > /etc/systemd/system/$NAME-update.timer <<U
[Unit]
Description=Check $DOMAIN updates
[Timer]
OnBootSec=1min
OnUnitActiveSec=1min
[Install]
WantedBy=timers.target
U
systemctl daemon-reload; systemctl enable --now $NAME-update.timer >/dev/null 2>&1

# 2. Nginx. Если проверка конфига не прошла, возвращаем как было: другие сайты не страдают
CONF=/etc/nginx/conf.d/$NAME${WWW:+-live}.conf
write() {
  [ -f $CONF ] && cp $CONF /tmp/$NAME.conf.bak || rm -f /tmp/$NAME.conf.bak
  local ACME="location /.well-known/acme-challenge/ { root /var/www/$NAME-acme; }"
  if [ -f "$CERT" ]; then
    echo "server { listen 80; listen [::]:80; server_name $DOMAIN $WWW; $ACME location / { return 301 https://\$host\$request_uri; } }" > $CONF
    L="listen 443 ssl; listen [::]:443 ssl; ssl_certificate $CERT; ssl_certificate_key /etc/letsencrypt/live/$DOMAIN/privkey.pem;"
  else : > $CONF; L="listen 80; listen [::]:80;"; fi
  cat >> $CONF <<N
server {
  $L
  server_name $DOMAIN $WWW;
  root $WEB; charset utf-8;
  gzip on; gzip_types text/css application/javascript image/svg+xml;
  $ACME
  error_page 404 /404.html; location = /404.html { internal; }
  server_tokens off;
  location /fonts/ { add_header Cache-Control "public, max-age=31536000, immutable"; }
  location / {
    add_header Cache-Control "no-cache, must-revalidate";
    $ROBOTS
    add_header X-Content-Type-Options nosniff;
    try_files \$uri \$uri/ =404;
  }
}
N
  if nginx -t >/tmp/$NAME.nginx 2>&1; then systemctl reload nginx
  else cat /tmp/$NAME.nginx; if [ -f /tmp/$NAME.conf.bak ]; then mv /tmp/$NAME.conf.bak $CONF; else rm -f $CONF; fi; fail "nginx не принял настройки, вернул как было"; fi
}
write
if [ ! -f "$CERT" ]; then
  certbot certonly --webroot -w /var/www/$NAME-acme -d $DOMAIN ${WWW:+-d $WWW} --non-interactive --agree-tos --register-unsafely-without-email --deploy-hook "systemctl reload nginx" >/tmp/$NAME.cert 2>&1 || { tail -5 /tmp/$NAME.cert; fail "сертификат не выдан"; }
  write
fi
sleep 1
C=$(curl -s -o /dev/null -w '%{http_code}' -m 15 https://$DOMAIN/)
[ "$C" = 200 ] && echo "ГОТОВО: https://$DOMAIN" || fail "сайт ответил $C"
