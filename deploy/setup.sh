#!/usr/bin/env bash
# Dreadroll: static site + API + bot. Run as root:  bash <(curl -fsSL https://raw.githubusercontent.com/Masonq/Forma/kosti/deploy/setup.sh)
set -uo pipefail
APP=/opt/kosti; DATA=/opt/kosti-data; BR=kosti; REPO=https://github.com/Masonq/Forma.git
DOMAIN=kosti.89-208-113-147.sslip.io; EMAIL=maxsim_kolesnikov@icloud.com; PORT=8151
REP=/var/www/kosti-status; mkdir -p $REP $DATA; LOG=$REP/status.txt; : > $LOG
say(){ echo "[$(date -u +%H:%M:%S)] $*" | tee -a $LOG; }
run(){ say "\$ $*"; "$@" >>$LOG 2>&1; local c=$?; [ $c -ne 0 ] && say "  -> exit $c"; return $c; }
export DEBIAN_FRONTEND=noninteractive

# 1. bot token (asked once, hidden input, never printed)
if [ ! -s $DATA/.env ]; then
  read -rsp "Вставь токен нового бота от @BotFather и нажми Enter: " TOK; echo
  [ -z "$TOK" ] && { echo "Токен пустой, запусти команду ещё раз"; exit 1; }
  printf "BOT_TOKEN=%s\nKS_DB=%s/ks.db\nGAME_URL=https://%s/\n" "$TOK" "$DATA" "$DOMAIN" > $DATA/.env; chmod 600 $DATA/.env
fi

# 2. packages + code
command -v nginx >/dev/null && command -v certbot >/dev/null && command -v git >/dev/null || { run apt-get update -y; run apt-get install -y git nginx certbot python3-certbot-nginx python3-venv; }
python3 -m venv --help >/dev/null 2>&1 || run apt-get install -y python3-venv
if [ -d $APP/.git ]; then run git -C $APP fetch --depth 1 origin $BR; run git -C $APP reset --hard origin/$BR; else run git clone --depth 1 -b $BR $REPO $APP; fi
say "version $(git -C $APP rev-parse --short HEAD)"

# 3. API service
[ -x $DATA/venv/bin/uvicorn ] || { run python3 -m venv $DATA/venv; run $DATA/venv/bin/pip -q install fastapi uvicorn pydantic; }
cat > /etc/systemd/system/kosti-api.service <<UNIT
[Unit]
Description=Kosti Sudby API and bot
After=network.target
[Service]
WorkingDirectory=$APP/server
EnvironmentFile=$DATA/.env
ExecStart=$DATA/venv/bin/uvicorn app:app --host 127.0.0.1 --port $PORT
Restart=always
[Install]
WantedBy=multi-user.target
UNIT
run systemctl daemon-reload; run systemctl enable kosti-api; run systemctl restart kosti-api

# 4. nginx — the https block is written here every time (certbot only issues the certificate),
#    otherwise a rewrite of this file drops https and another site on the server answers for our domain
CERT=/etc/letsencrypt/live/$DOMAIN
if [ ! -f $CERT/fullchain.pem ]; then
  printf 'server { listen 80; server_name %s; root /var/www/html; location / { return 200; } }\n' $DOMAIN > /etc/nginx/sites-available/kosti
  ln -sf /etc/nginx/sites-available/kosti /etc/nginx/sites-enabled/kosti; run nginx -t && run systemctl reload nginx
  run certbot certonly --nginx -d $DOMAIN --non-interactive --agree-tos -m $EMAIL
fi
cat > /etc/nginx/sites-available/kosti <<NG
server { listen 80; server_name $DOMAIN; return 301 https://\$host\$request_uri; }
server {
  listen 443 ssl; http2 on;
  server_name $DOMAIN;
  ssl_certificate $CERT/fullchain.pem; ssl_certificate_key $CERT/privkey.pem;
  include /etc/letsencrypt/options-ssl-nginx.conf; ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;
  root $APP/dist;
  index index.html;
  gzip on; gzip_types text/css application/javascript application/json image/svg+xml;
  location /api/ { proxy_pass http://127.0.0.1:$PORT; proxy_set_header Host \$host; proxy_read_timeout 60s; }
  location = /status.txt { alias $REP/status.txt; add_header Cache-Control "no-store"; }
  location = / { try_files /index.html =404; add_header Cache-Control "no-store, must-revalidate"; }
  location ~* \.html\$ { add_header Cache-Control "no-store, must-revalidate"; }
  location /assets/ { try_files \$uri @oldassets; add_header Cache-Control "public, max-age=31536000, immutable"; }
  location @oldassets { root $DATA; add_header Cache-Control "public, max-age=31536000, immutable"; }
  location /art/ { add_header Cache-Control "public, max-age=604800"; }
  location / { try_files \$uri /index.html; }
}
NG
[ -f /etc/letsencrypt/options-ssl-nginx.conf ] || sed -i '/options-ssl-nginx.conf/d' /etc/nginx/sites-available/kosti
ln -sf /etc/nginx/sites-available/kosti /etc/nginx/sites-enabled/kosti
if ! nginx -t >>$LOG 2>&1; then say "nginx: http2 directive unsupported, retrying old syntax"; sed -i 's/listen 443 ssl; http2 on;/listen 443 ssl http2;/' /etc/nginx/sites-available/kosti; fi
run nginx -t && run systemctl reload nginx

# 5. auto-update every minute; restart API only when server code changes
cat > /usr/local/bin/kosti-pull <<'PULL'
#!/usr/bin/env bash
cd /opt/kosti || exit 0
git fetch -q --depth 1 origin kosti || exit 0
[ "$(git rev-parse HEAD)" = "$(git rev-parse origin/kosti)" ] && exit 0
mkdir -p /opt/kosti-data/assets; cp -n dist/assets/* /opt/kosti-data/assets/ 2>/dev/null   # pages opened a minute ago still find their old files
git reset -q --hard origin/kosti
cp -n dist/assets/* /opt/kosti-data/assets/ 2>/dev/null; find /opt/kosti-data/assets -type f -mtime +7 -delete 2>/dev/null
echo "[$(date -u +%FT%TZ)] updated to $(git rev-parse --short HEAD)" >> /var/www/kosti-status/status.txt
m=$(cat server/*.py server/admin.html server/avatar.jpg 2>/dev/null | md5sum)
[ "$m" != "$(cat /opt/kosti-data/.md5 2>/dev/null)" ] && echo "$m" > /opt/kosti-data/.md5 && systemctl restart kosti-api
PULL
chmod +x /usr/local/bin/kosti-pull
echo "* * * * * root /usr/local/bin/kosti-pull" > /etc/cron.d/kosti
cat $APP/server/*.py $APP/server/admin.html $APP/server/avatar.jpg 2>/dev/null | md5sum > $DATA/.md5
mkdir -p $DATA/assets; cp -n $APP/dist/assets/* $DATA/assets/ 2>/dev/null

sleep 3
say "api: $(curl -s -m 10 http://127.0.0.1:$PORT/api/ping)"
say "https: $(curl -s -o /dev/null -w '%{http_code}' -m 10 https://$DOMAIN/) title: $(curl -s -m 10 https://$DOMAIN/ | grep -o '<title>[^<]*')"
say "api https: $(curl -s -m 10 https://$DOMAIN/api/ping)"
journalctl -u kosti-api -n 15 --no-pager >> $LOG 2>&1
echo; echo "ГОТОВО: https://$DOMAIN — теперь отправь новому боту /start, а затем /admin"
