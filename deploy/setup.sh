#!/usr/bin/env bash
# Grimroll: game site + game server (saves, admin, bot). Run as root:  bash <(curl -fsSL https://raw.githubusercontent.com/Masonq/Forma/demons/deploy/setup.sh)
set -uo pipefail
APP=/opt/demons; BR=demons; REPO=https://github.com/Masonq/Forma.git
DOMAIN=demons.89-208-113-147.sslip.io; EMAIL=maxsim_kolesnikov@icloud.com
REP=/var/www/demons-status; mkdir -p $REP; LOG=$REP/status.txt; : > $LOG
say(){ echo "[$(date -u +%H:%M:%S)] $*" | tee -a $LOG; }
run(){ say "\$ $*"; "$@" >>$LOG 2>&1; local c=$?; [ $c -ne 0 ] && say "  -> exit $c"; return $c; }
export DEBIAN_FRONTEND=noninteractive
command -v nginx >/dev/null && command -v certbot >/dev/null && command -v git >/dev/null || { run apt-get update -y; run apt-get install -y git nginx certbot python3-certbot-nginx; }
if [ -d $APP/.git ]; then run git -C $APP fetch --depth 1 origin $BR; run git -C $APP reset --hard origin/$BR; else run git clone --depth 1 -b $BR $REPO $APP; fi
say "version $(git -C $APP rev-parse --short HEAD)"
CERT=/etc/letsencrypt/live/$DOMAIN
if [ ! -f $CERT/fullchain.pem ]; then
  printf 'server { listen 80; server_name %s; root /var/www/html; location / { return 200; } }\n' $DOMAIN > /etc/nginx/sites-available/demons
  ln -sf /etc/nginx/sites-available/demons /etc/nginx/sites-enabled/demons; run nginx -t && run systemctl reload nginx
  run certbot certonly --nginx -d $DOMAIN --non-interactive --agree-tos -m $EMAIL
fi
cat > /etc/nginx/sites-available/demons <<NG
server { listen 80; server_name $DOMAIN; return 301 https://\$host\$request_uri; }
server {
  listen 443 ssl; http2 on;
  server_name $DOMAIN;
  ssl_certificate $CERT/fullchain.pem; ssl_certificate_key $CERT/privkey.pem;
  include /etc/letsencrypt/options-ssl-nginx.conf; ssl_dhparam /etc/letsencrypt/ssl-dhparams.pem;
  root $APP;
  index index.html;
  gzip on; gzip_types text/css application/javascript application/json image/svg+xml;
  location ~ /\.git { deny all; }
  location /deploy/ { deny all; }
  location /server/ { deny all; }
  location /api/ { proxy_pass http://127.0.0.1:8790; proxy_set_header Host \$host; client_max_body_size 2m; add_header Cache-Control "no-store"; }
  location /admin/ { try_files \$uri /admin/index.html; add_header Cache-Control "no-cache"; }
  location = /status.txt { alias $REP/status.txt; add_header Cache-Control "no-store"; }
  # code is always revalidated (ETag) — a new version shows up without manual cache clearing
  location ~* \.(html|js|css)\$ { add_header Cache-Control "no-cache"; }
  location /assets/ { add_header Cache-Control "public, max-age=600"; }
  location /lib/ { add_header Cache-Control "public, max-age=86400"; }
  location / { try_files \$uri /index.html; add_header Cache-Control "no-cache"; }
}
NG
[ -f /etc/letsencrypt/options-ssl-nginx.conf ] || sed -i '/options-ssl-nginx.conf/d' /etc/nginx/sites-available/demons
[ -f /etc/letsencrypt/ssl-dhparams.pem ] || sed -i '/ssl-dhparams.pem/d' /etc/nginx/sites-available/demons
ln -sf /etc/nginx/sites-available/demons /etc/nginx/sites-enabled/demons
if ! nginx -t >>$LOG 2>&1; then say "nginx: old http2 syntax"; sed -i 's/listen 443 ssl; http2 on;/listen 443 ssl http2;/' /etc/nginx/sites-available/demons; fi
run nginx -t && run systemctl reload nginx
cat > /usr/local/bin/demons-pull <<'PULL'
#!/usr/bin/env bash
cd /opt/demons || exit 0
# keep the game server alive and leave its log where Claude can read it (no secrets are logged)
if systemctl is-enabled --quiet grimroll 2>/dev/null; then
  if ! systemctl is-active --quiet grimroll && [ -f /opt/demons/server/grimroll.py ]; then systemctl reset-failed grimroll; systemctl restart grimroll; echo "[$(date -u +%FT%TZ)] grimroll restarted" >> /var/www/demons-status/status.txt; fi
  journalctl -u grimroll -n 40 --no-pager -o short-iso > /var/www/demons-status/grimroll.txt 2>&1
fi
git fetch -q --depth 1 origin demons || exit 0
[ "$(git rev-parse HEAD)" = "$(git rev-parse origin/demons)" ] && exit 0
git reset -q --hard origin/demons
echo "[$(date -u +%FT%TZ)] updated to $(git rev-parse --short HEAD)" >> /var/www/demons-status/status.txt
PULL
chmod +x /usr/local/bin/demons-pull
echo "* * * * * root /usr/local/bin/demons-pull" > /etc/cron.d/demons
# game server: saves, admin API, Telegram bot (token in /root/.grimroll_tok, never in the repo)
systemctl disable --now grimroll-bot >/dev/null 2>&1; rm -f /etc/systemd/system/grimroll-bot.service
printf '[Unit]\nDescription=Grimroll server\nAfter=network-online.target\nStartLimitIntervalSec=0\n[Service]\nExecStart=/usr/bin/python3 /opt/demons/server/grimroll.py\nRestart=always\nRestartSec=3\n[Install]\nWantedBy=multi-user.target\n' > /etc/systemd/system/grimroll.service
if [ -f /root/.grimroll_tok ]; then run systemctl daemon-reload; run systemctl enable grimroll; run systemctl restart grimroll; sleep 6; else say "НЕТ ТОКЕНА: /root/.grimroll_tok"; fi
sleep 2
say "api: $(curl -s -m 10 https://$DOMAIN/api/config)"
say "bot: $(journalctl -u grimroll -n 8 --no-pager -o cat | tr '\n' ' ')"
say "https: $(curl -s -o /dev/null -w '%{http_code}' -m 10 https://$DOMAIN/) title: $(curl -s -m 10 https://$DOMAIN/ | grep -o '<title>[^<]*')"
echo; echo "ГОТОВО: https://$DOMAIN"
