#!/usr/bin/env bash

set -euo pipefail

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PROJECT_ROOT="$(cd "$SCRIPT_DIR/.." && pwd)"
ENV_FILE="$PROJECT_ROOT/.env"

# Re-execute as root
if [[ "$EUID" -ne 0 ]]; then
    exec sudo -E "$0" "$@"
fi

if [[ ! -f "$ENV_FILE" ]]; then
    echo "Error: .env file not found at $ENV_FILE"
    exit 1
fi

set -a
source "$ENV_FILE"
set +a

: "${POSTGRES_USER:?POSTGRES_USER is not set}"
: "${POSTGRES_DB:?POSTGRES_DB is not set}"
: "${POSTGRES_PASSWORD:?POSTGRES_PASSWORD is not set}"

echo "Installing PostgreSQL..."

apt-get update

apt-get install -y \
    postgresql \
    postgresql-contrib

systemctl enable --now postgresql

echo "Creating PostgreSQL role: $POSTGRES_USER"

sudo -u postgres psql \
    -v ON_ERROR_STOP=1 \
    -v db_user="$POSTGRES_USER" \
    -v db_password="$POSTGRES_PASSWORD" <<'SQL'
DO $$
BEGIN
    IF NOT EXISTS (
        SELECT FROM pg_catalog.pg_roles
        WHERE rolname = :'db_user'
    ) THEN
        CREATE ROLE :"db_user"
            LOGIN
            PASSWORD :'db_password';
    END IF;
END
$$;
SQL

echo "Synchronizing PostgreSQL role password..."

sudo -u postgres psql \
    -v ON_ERROR_STOP=1 \
    -v db_user="$POSTGRES_USER" \
    -v db_password="$POSTGRES_PASSWORD" <<'SQL'
ALTER ROLE :"db_user" PASSWORD :'db_password';
SQL

echo "Creating database: $POSTGRES_DB"

sudo -u postgres psql \
    -v ON_ERROR_STOP=1 \
    -v db_name="$POSTGRES_DB" \
    -v db_user="$POSTGRES_USER" <<'SQL'
SELECT format(
    'CREATE DATABASE %I OWNER %I',
    :'db_name',
    :'db_user'
)
WHERE NOT EXISTS (
    SELECT FROM pg_database
    WHERE datname = :'db_name'
)\gexec
SQL

echo "Granting database privileges..."

sudo -u postgres psql \
    -v ON_ERROR_STOP=1 \
    -v db_name="$POSTGRES_DB" \
    -v db_user="$POSTGRES_USER" <<'SQL'
GRANT ALL PRIVILEGES ON DATABASE :"db_name" TO :"db_user";
SQL

echo "PostgreSQL setup completed successfully."
