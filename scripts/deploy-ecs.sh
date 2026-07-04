#!/usr/bin/env bash
# 从本机 rsync 官网代码到 ECS 并重建 Docker
set -euo pipefail

ECS_IP="${ECS_IP:-121.40.131.31}"
ECS_USER="${ECS_USER:-root}"
SSH_KEY="${SSH_KEY:-$HOME/Downloads/RAFAAI.pem}"
LOCAL_DIR="${LOCAL_DIR:-$(cd "$(dirname "$0")/.." && pwd)}"
REMOTE_DIR="${REMOTE_DIR:-/opt/dingshan-brand}"

if [[ ! -f "$SSH_KEY" ]]; then
  echo "找不到 SSH 密钥: $SSH_KEY"
  echo "可设置: SSH_KEY=~/.ssh/aliyun-dingshan.pem ./scripts/deploy-ecs.sh"
  exit 1
fi

RSYNC_SSH="ssh -i $SSH_KEY -o StrictHostKeyChecking=no"

echo ">>> 上传代码到 $ECS_USER@$ECS_IP:$REMOTE_DIR"
rsync -az --delete \
  --exclude node_modules --exclude .next --exclude .git --exclude .DS_Store \
  -e "$RSYNC_SSH" \
  "$LOCAL_DIR/" \
  "$ECS_USER@$ECS_IP:$REMOTE_DIR/"

echo ">>> 重建并启动容器"
ssh -i "$SSH_KEY" "$ECS_USER@$ECS_IP" bash <<REMOTE
set -euo pipefail
cd "$REMOTE_DIR"
docker compose -f docker-compose.prod.yml up -d --build

cat > /etc/nginx/sites-available/dingshan << 'NGINX'
server {
    listen 80 default_server;
    listen [::]:80 default_server;
    server_name _;
    client_max_body_size 20m;

    location /www {
        proxy_pass http://127.0.0.1:3001;
        proxy_http_version 1.1;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
        proxy_set_header Upgrade \$http_upgrade;
        proxy_set_header Connection "upgrade";
    }
}

server {
    listen 8080;
    listen [::]:8080;
    server_name _;

    location = / {
        return 301 /www;
    }

    location / {
        proxy_pass http://127.0.0.1:3001;
        proxy_http_version 1.1;
        proxy_set_header Host \$host;
        proxy_set_header X-Real-IP \$remote_addr;
        proxy_set_header X-Forwarded-For \$proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto \$scheme;
    }
}
NGINX

rm -f /etc/nginx/sites-enabled/default
ln -sf /etc/nginx/sites-available/dingshan /etc/nginx/sites-enabled/dingshan
nginx -t && systemctl reload nginx
echo ""
echo "官网内测地址:"
echo "  http://${ECS_IP}/www"
echo "  http://${ECS_IP}:8080/  (需安全组放行 8080)"
REMOTE

echo ">>> 部署完成"
