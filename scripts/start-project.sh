#!/usr/bin/env bash

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
ENV_FILE="$PROJECT_ROOT/.env"

# Load .env
if [[ ! -f "$ENV_FILE" ]]; then
    echo "Error: .env file not found at $ENV_FILE"
    exit 1
fi

set -a
source "$ENV_FILE"
set +a

: "${NGROK_DOMAIN:?NGROK_DOMAIN is not set}"
: "${PORT:?PORT is not set}"

cd "$PROJECT_ROOT"

echo "Installing project dependencies..."

npm install

echo "Generating database migration..."

npm run db:generate

echo "Running database migrations..."

npm run db:migrate

echo "Starting NestJS application..."

npm run build

pm2 delete findr || true

pm2 start npm --name findr -- run start:prod

echo "Starting ngrok tunnel..."

ngrok http $PORT --url "https://$NGROK_DOMAIN" &

echo "Project started successfully."
echo "Public API: https://$NGROK_DOMAIN"