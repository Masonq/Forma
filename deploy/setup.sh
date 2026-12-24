#!/usr/bin/env bash
# Shadow Duel: site + API (FastAPI, PostgreSQL, Redis). Run as root:  bash <(curl -fsSL https://raw.githubusercontent.com/Masonq/Forma/shadowduel/deploy/setup.sh)
set -uo pipefail
APP=/opt/shadowduel; DATA=/opt/shadowduel-data; BR=shadowduel; REPO=https://github.com/Masonq/Forma.git
DOMAIN=shadowduel.89-208-113-147.sslip.io; EMAIL=maxsim_kolesnikov@icloud.com; PORT=8164
REP=/var/www/shadowduel-status; mkdir -p $REP $DATA; chmod 700 $DATA; LOG=$REP/status.txt; : > $LOG
say(){ echo "[$(date -u +%H:%M:%S)] $*" | tee -a $LOG; }
run(){ say "\$ $*"; "$@" >>$LOG 2>&1; local c=$?; [ $c -ne 0 ] && say "  -> exit $c"; return $c; }
export DEBIAN_FRONTEND=noninteractive

# 1. packages; what is already installed stays as it is
need=(); command -v nginx >/dev/null || need+=(nginx); command -v certbot >/dev/null || need+=(certbot python3-certbot-nginx); command -v git >/dev/null || need+=(git)
command -v psql >/dev/null && id postgres >/dev/null 2>&1 || need+=(postgresql); command -v redis-cli >/dev/null || need+=(redis-server); python3 -c 'import ensurepip' 2>/dev/null || need+=(python3-venv)
[ ${#need[@]} -gt 0 ] && { run apt-get update -y; run apt-get install -y "${need[@]}"; }

# 2. code
if [ -d $APP/.git ]; then run git -C $APP fetch --depth 1 origin $BR; run git -C $APP reset --hard origin/$BR; else run git clone --depth 1 -b $BR $REPO $APP; fi
[ -f $APP/server/app.py ] || { say "код не скачался"; exit 1; }
say "version $(git -C $APP rev-parse --short HEAD)"

# 3. own database and user; secrets live only in $DATA/.env
if [ ! -s $DATA/.env ]; then
  PW=$(head -c 24 /dev/urandom | od -An -tx1 | tr -d ' \n')
  cd /tmp
  sudo -u postgres psql -qtAc "select 1 from pg_roles where rolname='shadowduel'" | grep -q 1 || echo "create role shadowduel login" | sudo -u postgres psql -q >>$LOG 2>&1
  echo "alter role shadowduel password '$PW'" | sudo -u postgres psql -q >/dev/null 2>&1
  sudo -u postgres psql -qtAc "select 1 from pg_database where datname='shadowduel'" | grep -q 1 || run sudo -u postgres createdb -O shadowduel shadowduel
  PGP=$(sudo -u postgres psql -qtAc 'show port'); RD=""; [ "$(redis-cli -n 7 ping 2>/dev/null)" = PONG ] && RD="redis://127.0.0.1:6379/7"
  (umask 077; printf 'DATABASE_URL=postgresql://shadowduel:%s@127.0.0.1:%s/shadowduel\nREDIS_URL=%s\nBOT_TOKEN=\n' "$PW" "${PGP:-5432}" "$RD" > $DATA/.env)
fi
if ! grep -q '^BOT_TOKEN=.' $DATA/.env; then
  read -rsp "Токен бота от @BotFather (или просто Enter, если бота ещё нет): " TOK; echo
  if [[ "$TOK" =~ ^[0-9]+:[A-Za-z0-9_-]+$ ]]; then sed -i "s|^BOT_TOKEN=.*|BOT_TOKEN=$TOK|" $DATA/.env; elif [ -n "$TOK" ]; then say "это не похоже на токен, пропускаю"; fi
fi

# 4. API
[ -x $DATA/venv/bin/uvicorn ] || run python3 -m venv $DATA/venv
run $DATA/venv/bin/pip -q install -r $APP/server/requirements.txt
cat > /etc/systemd/system/shadowduel.service <<UNIT
[Unit]
Description=Shadow Duel API
After=network.target postgresql.service redis-server.service
StartLimitIntervalSec=0
[Service]
WorkingDirectory=$APP/server
EnvironmentFile=$DATA/.env
Environment=PYTHONDONTWRITEBYTECODE=1
ExecStart=$DATA/venv/bin/uvicorn app:app --host 127.0.0.1 --port $PORT --no-access-log
Restart=always
RestartSec=3
[Install]
WantedBy=multi-user.target
UNIT
run systemctl daemon-reload; run systemctl enable shadowduel; run systemctl restart shadowduel

# 5. nginx + certificate
CERT=/etc/letsencrypt/live/$DOMAIN; S=/etc/nginx/sites-available/shadowduel
if [ ! -f $CERT/fullchain.pem ]; then
  printf 'server { listen 80; server_name %s; root /var/www/html; location / { return 200; } }\n' $DOMAIN > $S
  ln -sf $S /etc/nginx/sites-enabled/shadowduel; run nginx -t && run systemctl reload nginx
  run certbot certonly --nginx -d $DOMAIN --non-interactive --agree-tos -m $EMAIL
fi
[ -f $CERT/fullchain.pem ] || { say "сертификат не выдан, смотри $LOG"; exit 1; }
cat > $S <<NG
server { listen 80; server_name $DOMAIN; return 301 https://\$host\$request_uri; }
server {
  listen 443 ssl; http2 on;
  server_name $DOMAIN;
  ssl_certificate $CERT/fullchain.pem; ssl_certificate_key $CERT/privkey.pem;
  include /etc/letsencrypt/options-ssl-nginx.conf; ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;
  root $APP/dist; index index.html;
  gzip on; gzip_types text/css application/javascript application/json image/svg+xml;
  location /api/ { proxy_pass http://127.0.0.1:$PORT; proxy_http_version 1.1; proxy_set_header Upgrade \$http_upgrade; proxy_set_header Connection "upgrade"; proxy_set_header Host \$host; proxy_read_timeout 120s; add_header Cache-Control "no-store"; }
  location = /status.txt { alias $REP/status.txt; add_header Cache-Control "no-store"; }
  location /assets/ { try_files \$uri @old; add_header Cache-Control "public, max-age=31536000, immutable"; }
  location @old { root $DATA/web; add_header Cache-Control "public, max-age=31536000, immutable"; }
  location /art/ { add_header Cache-Control "no-cache"; }
  location / { try_files \$uri /index.html; add_header Cache-Control "no-store, must-revalidate"; }
}
NG
[ -f /etc/letsencrypt/options-ssl-nginx.conf ] || sed -i 's#include /etc/letsencrypt/options-ssl-nginx.conf;##' $S
[ -f /etc/letsencrypt/ssl-dhparams.pem ] || sed -i 's#ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;##' $S
ln -sf $S /etc/nginx/sites-enabled/shadowduel
nginx -t >>$LOG 2>&1 || sed -i 's/listen 443 ssl; http2 on;/listen 443 ssl http2;/' $S
run nginx -t && run systemctl reload nginx

# 6. updates from GitHub every minute; old hashed files stay for a week for pages that are already open
W=/var/www/shadowduel-web; mkdir -p $W/assets; cp -n $APP/dist/assets/* $W/assets/ 2>/dev/null; sed -i "s#root $DATA/web;#root $W;#" $S; nginx -t >>$LOG 2>&1 && systemctl reload nginx
cat > /usr/local/bin/shadowduel-pull <<PULL
#!/usr/bin/env bash
cd $APP || exit 0
git fetch -q --depth 1 origin $BR || exit 0
[ "\$(git rev-parse HEAD)" = "\$(git rev-parse origin/$BR)" ] && exit 0
a=\$(cat server/*.py server/requirements.txt src/cards.json | md5sum)
git reset -q --hard origin/$BR
cp -n dist/assets/* $W/assets/ 2>/dev/null; find $W/assets -type f -mtime +7 -delete
b=\$(cat server/*.py server/requirements.txt src/cards.json | md5sum)
[ "\$a" != "\$b" ] && { $DATA/venv/bin/pip -q install -r server/requirements.txt; systemctl restart shadowduel; }
echo "[\$(date -u +%FT%TZ)] updated to \$(git rev-parse --short HEAD)" >> $LOG
PULL
chmod +x /usr/local/bin/shadowduel-pull; echo "* * * * * root /usr/local/bin/shadowduel-pull" > /etc/cron.d/shadowduel

# 7. the game button in the bot
TOK=$(sed -n 's/^BOT_TOKEN=//p' $DATA/.env)
if [ -n "$TOK" ]; then
  R=$(printf 'url = "https://api.telegram.org/bot%s/setChatMenuButton"\n' "$TOK" | curl -s -m 15 -K - -H 'Content-Type: application/json' -d "{\"menu_button\":{\"type\":\"web_app\",\"text\":\"Shadow Duel\",\"web_app\":{\"url\":\"https://$DOMAIN/\"}}}")
  say "кнопка в боте: $(echo "$R" | grep -o '"ok":[a-z]*')"
fi
sleep 4
say "api: $(curl -s -m 10 https://$DOMAIN/api/ping)"
say "https: $(curl -s -o /dev/null -w '%{http_code}' -m 10 https://$DOMAIN/)"
systemctl is-active --quiet shadowduel || journalctl -u shadowduel -n 25 --no-pager | tee -a $LOG
echo; echo "ГОТОВО: https://$DOMAIN"
