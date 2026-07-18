#!/usr/bin/env bash

set -euo pipefail

NODE_VERSION="22.9.0"
NVM_VERSION="v0.40.3"

if [[ "$EUID" -eq 0 ]]; then
    echo "Error: setup-node.sh must not be run as root."
    exit 1
fi

NVM_DIR="$HOME/.nvm"

if [[ ! -d "$NVM_DIR" ]]; then
    echo "Installing NVM..."

    curl -o- \
        "https://raw.githubusercontent.com/nvm-sh/nvm/${NVM_VERSION}/install.sh" \
        | bash
fi

export NVM_DIR="$HOME/.nvm"

if [[ -s "$NVM_DIR/nvm.sh" ]]; then
    source "$NVM_DIR/nvm.sh"
else
    echo "Error: NVM could not be loaded."
    exit 1
fi

echo "Installing Node.js $NODE_VERSION..."

nvm install "$NODE_VERSION"

nvm alias default "$NODE_VERSION"

nvm use "$NODE_VERSION"

echo "Node.js version:"
node --version

echo "npm version:"
npm --version

echo "Node.js setup completed successfully."
