#!/usr/bin/env bash
set -euo pipefail

APP_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
ENV_FILE="$APP_DIR/.env"
DOMAIN="terataisejahteraline.com"
NGINX_CONF="/etc/nginx/sites-available/${DOMAIN}"
NGINX_ENABLED="/etc/nginx/sites-enabled/${DOMAIN}"
SERVICE_NAME="tslcompro"
SERVICE_FILE="/etc/systemd/system/${SERVICE_NAME}.service"

if [ "${EUID}" -eq 0 ]; then
  SUDO=""
else
  SUDO="sudo"
fi

APP_USER="$(stat -c '%U' "$APP_DIR")"

if [ ! -f "$ENV_FILE" ]; then
  echo "File $ENV_FILE belum ada. Salin dari .env.example lalu isi dulu." >&2
  exit 1
fi

env_val() {
  grep -E "^[[:space:]]*$1=" "$ENV_FILE" | tail -n 1 | cut -d= -f2- | tr -d '\r' | sed -E "s/^[\"']//; s/[\"']$//"
}

if [ "$(env_val DB_CLIENT)" != "mysql" ]; then
  echo "DB_CLIENT di $ENV_FILE harus mysql untuk production." >&2
  exit 1
fi

for key in ADMIN_EMAIL ADMIN_PASSWORD SESSION_SECRET MYSQL_HOST MYSQL_PORT MYSQL_USER MYSQL_PASSWORD MYSQL_DATABASE; do
  if [ -z "$(env_val "$key")" ]; then
    echo "Variabel $key wajib diisi di $ENV_FILE." >&2
    exit 1
  fi
done

PORT="$(env_val PORT)"
PORT="${PORT:-3001}"

echo "[1/5] Install dependency dan build..."
cd "$APP_DIR"
npm install
npm run build

echo "[2/5] Menulis konfigurasi nginx ${NGINX_CONF}..."
SSL_BLOCK=""
BACKUP=""
if [ -f "$NGINX_CONF" ]; then
  BACKUP="${NGINX_CONF}.bak.$(date +%Y%m%d%H%M%S)"
  $SUDO cp "$NGINX_CONF" "$BACKUP"
  SSL_BLOCK="$($SUDO grep -E '^[[:space:]]*(ssl_|include[[:space:]]+/etc/letsencrypt)' "$NGINX_CONF" | sed -E 's/^[[:space:]]+/    /' || true)"
fi

if [ -z "$SSL_BLOCK" ] && $SUDO test -f "/etc/letsencrypt/live/${DOMAIN}/fullchain.pem"; then
  SSL_BLOCK="    ssl_certificate /etc/letsencrypt/live/${DOMAIN}/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/${DOMAIN}/privkey.pem;"
  if $SUDO test -f /etc/letsencrypt/options-ssl-nginx.conf; then
    SSL_BLOCK="${SSL_BLOCK}
    include /etc/letsencrypt/options-ssl-nginx.conf;"
  fi
fi

if [ -n "$SSL_BLOCK" ]; then
  $SUDO tee "$NGINX_CONF" > /dev/null <<EOF
server {
    listen 80;
    listen [::]:80;
    server_name ${DOMAIN} www.${DOMAIN};
    return 301 https://\$host\$request_uri;
}

server {
    listen 443 ssl http2;
    listen [::]:443 ssl http2;
    server_name ${DOMAIN} www.${DOMAIN};

${SSL_BLOCK}

    location / {
        proxy_pass http://127.0.0.1:${PORT};
        proxy_http_version 1.1;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_read_timeout 60s;
    }
}
EOF
else
  echo "Peringatan: sertifikat SSL tidak ditemukan. Nginx ditulis untuk HTTP port 80." >&2
  $SUDO tee "$NGINX_CONF" > /dev/null <<EOF
server {
    listen 80;
    listen [::]:80;
    server_name ${DOMAIN} www.${DOMAIN};

    location / {
        proxy_pass http://127.0.0.1:${PORT};
        proxy_http_version 1.1;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_read_timeout 60s;
    }
}
EOF
fi

$SUDO ln -sfn "$NGINX_CONF" "$NGINX_ENABLED"
if ! $SUDO nginx -t; then
  echo "nginx -t gagal." >&2
  if [ -n "$BACKUP" ]; then
    echo "Mengembalikan backup $BACKUP" >&2
    $SUDO cp "$BACKUP" "$NGINX_CONF"
  fi
  exit 1
fi
$SUDO systemctl reload nginx

echo "[3/5] Menulis systemd service ${SERVICE_FILE}..."
NODE_BIN="$(command -v node || true)"
if [ "${EUID}" -eq 0 ] && [ -n "${SUDO_USER:-}" ] && [ "$SUDO_USER" != "root" ]; then
  USER_NODE="$($SUDO -u "$SUDO_USER" bash -lc 'command -v node' 2>/dev/null || true)"
  if [ -n "$USER_NODE" ]; then
    NODE_BIN="$USER_NODE"
  fi
fi
if [ -z "$NODE_BIN" ] || [ ! -x "$NODE_BIN" ]; then
  echo "Binary node tidak ditemukan." >&2
  exit 1
fi

$SUDO tee "$SERVICE_FILE" > /dev/null <<EOF
[Unit]
Description=TSL Compro
After=network.target mysql.service
Wants=mysql.service

[Service]
Type=simple
User=${APP_USER}
WorkingDirectory=${APP_DIR}
EnvironmentFile=${ENV_FILE}
Environment=NODE_ENV=production
ExecStart=${NODE_BIN} server-dist/index.js
Restart=always
RestartSec=5

[Install]
WantedBy=multi-user.target
EOF

$SUDO systemctl daemon-reload
$SUDO systemctl enable "$SERVICE_NAME" > /dev/null
$SUDO systemctl stop "$SERVICE_NAME" 2>/dev/null || true
pkill -f 'node .*server-dist/index.js' 2>/dev/null || true
sleep 1
$SUDO systemctl restart "$SERVICE_NAME"

echo "[4/5] Menunggu server di port ${PORT}..."
READY=0
for _ in $(seq 1 30); do
  if curl -fsS "http://127.0.0.1:${PORT}/api/health" > /dev/null 2>&1; then
    READY=1
    break
  fi
  sleep 0.5
done
if [ "$READY" -ne 1 ]; then
  echo "Server gagal start. Log terakhir:" >&2
  $SUDO journalctl -u "$SERVICE_NAME" -n 40 --no-pager >&2 || true
  exit 1
fi

echo "[5/5] Selesai."
echo "Health : http://127.0.0.1:${PORT}/api/health"
echo "Admin  : https://${DOMAIN}/admin"
if [ -n "$BACKUP" ]; then
  echo "Backup nginx: ${BACKUP}"
fi
