#!/usr/bin/env bash

set -euo pipefail

echo "Checking ngrok installation..."

if command -v ngrok >/dev/null 2>&1; then
    echo "ngrok is already installed."
    ngrok version
    exit 0
fi

echo "Installing ngrok..."

curl -sSL https://ngrok-agent.s3.amazonaws.com/ngrok.asc \
    | tee /etc/apt/trusted.gpg.d/ngrok.asc >/dev/null

echo "deb https://ngrok-agent.s3.amazonaws.com bookworm main" \
    | tee /etc/apt/sources.list.d/ngrok.list >/dev/null

apt-get update
apt-get install -y ngrok

echo "ngrok installed successfully:"
ngrok version