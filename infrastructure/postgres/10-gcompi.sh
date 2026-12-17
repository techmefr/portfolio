#!/bin/sh
# Sourced by the official PostgreSQL entrypoint on a new data directory.
# Do not run this against an existing volume; see docs/cms-setup.md.
(
  set -eu
  : "${DATABASE_PASSWORD:?missing application password}"
  psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname postgres <<'SQL'
\getenv app_password DATABASE_PASSWORD
CREATE ROLE gcompi LOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOREPLICATION NOBYPASSRLS PASSWORD :'app_password';
CREATE DATABASE gcompi OWNER gcompi;
REVOKE CONNECT ON DATABASE gcompi FROM PUBLIC;
REVOKE CONNECT ON DATABASE postgres FROM PUBLIC;
REVOKE CONNECT ON DATABASE template1 FROM PUBLIC;
SQL
)
