#!/usr/bin/env bash

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

# Re-execute as root
if [[ "$EUID" -ne 0 ]]; then
    exec sudo "$0" "$@"
fi

echo "Installing required system packages..."

apt-get update

apt-get install -y \
    build-essential \
    curl

echo "Installation of PostgreSQL server started..."

"$SCRIPT_DIR/setup-postgres.sh"

echo "Installation of PostgreSQL server completed."
echo "Installing Node.js..."

# setup-node.sh must run as the actual application user,
# not as root.
TARGET_USER="${SUDO_USER:-}"

if [[ -z "$TARGET_USER" ]]; then
    echo "Error: Could not determine the non-root user."
    exit 1
fi

sudo -u "$TARGET_USER" "$SCRIPT_DIR/setup-node.sh"

echo "Installation of ngrok started..."

"$SCRIPT_DIR/setup-ngrok.sh"

echo "Installation of ngrok completed."

echo "Installation of pm2 started..."

npm install -g pm2

echo "Basic server setup completed successfully."
