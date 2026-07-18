#!/usr/bin/env bash

set -euo pipefail

echo "Checking cloudflared installation..."

if command -v cloudflared >/dev/null 2>&1; then
    echo "cloudflared is already installed."
    cloudflared --version
    exit 0
fi

echo "Installing cloudflared..."

sudo mkdir -p --mode=0755 /usr/share/keyrings

curl -fsSL https://pkg.cloudflare.com/cloudflare-main.gpg \
    | sudo tee /usr/share/keyrings/cloudflare-main.gpg >/dev/null

echo "deb [signed-by=/usr/share/keyrings/cloudflare-main.gpg] https://pkg.cloudflare.com/cloudflared any main" \
    | sudo tee /etc/apt/sources.list.d/cloudflared.list >/dev/null

sudo apt-get update
sudo apt-get install -y cloudflared

echo "cloudflared installed successfully:"
cloudflared --version