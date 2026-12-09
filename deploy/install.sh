#!/bin/bash
# DIVAC test site: static files -> /var/www/divac, nginx + https on sslip.io, autodeploy from GitHub every minute
set -e
H=divac.89-208-113-147.sslip.io
SRC=/opt/divac
WEB=/var/www/divac
mkdir -p $WEB
rsync -a --delete --exclude ".git" --exclude "deploy" $SRC/ $WEB/
echo "OK files"
if [ ! -f /etc/nginx/sites-available/divac ]; then
cat > /etc/nginx/sites-available/divac <<NG
server {
  listen 80;
  server_name $H;
  root $WEB;
  index index.html;
  location / { try_files \$uri \$uri/ /index.html; add_header Cache-Control "no-cache, must-revalidate" always; }
  gzip on; gzip_types text/css application/javascript image/svg+xml;
}
NG
ln -sf /etc/nginx/sites-available/divac /etc/nginx/sites-enabled/divac
nginx -t && systemctl reload nginx
echo "OK nginx"
certbot --nginx -d $H --non-interactive --agree-tos --register-unsafely-without-email --redirect && systemctl reload nginx
echo "OK https"
fi
cat > /etc/cron.d/divac-deploy <<CR
* * * * * root cd $SRC && git fetch -q origin divac && [ "\$(git rev-parse HEAD)" != "\$(git rev-parse origin/divac)" ] && git reset -q --hard origin/divac && rsync -a --delete --exclude .git --exclude deploy $SRC/ $WEB/
CR
echo "OK autodeploy"
sleep 1
echo "RESULT: $(curl -s -o /dev/null -w '%{http_code}' https://$H/) https://$H"
