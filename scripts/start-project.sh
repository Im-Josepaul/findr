#!/usr/bin/env bash

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"

cd "$PROJECT_ROOT"

echo "Node version:"
node --version

echo "npm version:"
npm --version

echo "Installing dependencies..."
npm install

echo "Generating Drizzle migrations..."
npm run db:generate

echo "Running database migrations..."
npm run db:migrate

echo "Starting NestJS development server..."
npm run start:dev