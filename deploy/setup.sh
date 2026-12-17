#!/usr/bin/env bash
# Hide & seek city (static game). Run as root:  bash <(curl -fsSL https://raw.githubusercontent.com/Masonq/Forma/hide/deploy/setup.sh)
set -uo pipefail
APP=/opt/hide; BR=hide; REPO=https://github.com/Masonq/Forma.git
DOMAIN=hide.89-208-113-147.sslip.io; EMAIL=maxsim_kolesnikov@icloud.com
REP=/var/www/hide-status; mkdir -p $REP; LOG=$REP/status.txt; : > $LOG
say(){ echo "[$(date -u +%H:%M:%S)] $*" | tee -a $LOG; }
run(){ say "\$ $*"; "$@" >>$LOG 2>&1; local c=$?; [ $c -ne 0 ] && say "  -> exit $c"; return $c; }
export DEBIAN_FRONTEND=noninteractive
command -v nginx >/dev/null && command -v certbot >/dev/null && command -v git >/dev/null || { run apt-get update -y; run apt-get install -y git nginx certbot python3-certbot-nginx; }
if [ -d $APP/.git ]; then run git -C $APP fetch --depth 1 origin $BR; run git -C $APP reset --hard origin/$BR; else run git clone --depth 1 -b $BR $REPO $APP; fi
say "version $(git -C $APP rev-parse --short HEAD)"
CERT=/etc/letsencrypt/live/$DOMAIN
if [ ! -f $CERT/fullchain.pem ]; then
  printf 'server { listen 80; server_name %s; root /var/www/html; location / { return 200; } }\n' $DOMAIN > /etc/nginx/sites-available/hide
  ln -sf /etc/nginx/sites-available/hide /etc/nginx/sites-enabled/hide; run nginx -t && run systemctl reload nginx
  run certbot certonly --nginx -d $DOMAIN --non-interactive --agree-tos -m $EMAIL
fi
cat > /etc/nginx/sites-available/hide <<NG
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
  location = /status.txt { alias $REP/status.txt; add_header Cache-Control "no-store"; }
  # code is always revalidated (ETag): a new version shows up without manual cache clearing
  location ~* \.(html|js|css)\$ { add_header Cache-Control "no-cache"; }
  location / { try_files \$uri /index.html; add_header Cache-Control "no-cache"; }
}
NG
[ -f /etc/letsencrypt/options-ssl-nginx.conf ] || sed -i '/options-ssl-nginx.conf/d' /etc/nginx/sites-available/hide
[ -f /etc/letsencrypt/ssl-dhparams.pem ] || sed -i '/ssl-dhparams.pem/d' /etc/nginx/sites-available/hide
ln -sf /etc/nginx/sites-available/hide /etc/nginx/sites-enabled/hide
if ! nginx -t >>$LOG 2>&1; then say "nginx: old http2 syntax"; sed -i 's/listen 443 ssl; http2 on;/listen 443 ssl http2;/' /etc/nginx/sites-available/hide; fi
run nginx -t && run systemctl reload nginx
cat > /usr/local/bin/hide-pull <<'PULL'
#!/usr/bin/env bash
cd /opt/hide || exit 0
git fetch -q --depth 1 origin hide || exit 0
[ "$(git rev-parse HEAD)" = "$(git rev-parse origin/hide)" ] && exit 0
git reset -q --hard origin/hide
echo "[$(date -u +%FT%TZ)] updated to $(git rev-parse --short HEAD)" >> /var/www/hide-status/status.txt
PULL
chmod +x /usr/local/bin/hide-pull
echo "* * * * * root /usr/local/bin/hide-pull" > /etc/cron.d/hide
sleep 1
say "https: $(curl -s -o /dev/null -w '%{http_code}' -m 10 https://$DOMAIN/) title: $(curl -s -m 10 https://$DOMAIN/ | grep -o '<title>[^<]*')"
echo; echo "ГОТОВО: https://$DOMAIN"
