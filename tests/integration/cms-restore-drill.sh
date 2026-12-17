#!/usr/bin/env bash
# Destructive operations are confined to a disposable database name and temp directory.
set -euo pipefail
[[ ${GCOMPI_EPHEMERAL_CMS_TEST:-} == true ]] || { echo 'CI only' >&2; exit 2; }
compose=(docker compose --env-file infrastructure/.env -f infrastructure/compose.yaml)
admin() { "${compose[@]}" exec -T db sh -ec 'PGPASSWORD="$POSTGRES_PASSWORD" psql -h 127.0.0.1 -U "$POSTGRES_USER" -d postgres -v ON_ERROR_STOP=1 "$@"' sh "$@"; }
app() { "${compose[@]}" exec -T db sh -ec 'PGPASSWORD="$DATABASE_PASSWORD" psql -h 127.0.0.1 -U gcompi "$@"' sh "$@"; }
# The application must not be a cluster administrator or a member of its role.
[[ $(app -d gcompi -Atc "SELECT rolsuper OR rolcreatedb OR rolcreaterole OR rolreplication OR rolbypassrls FROM pg_roles WHERE rolname=current_user") == f ]]
[[ $(app -d gcompi -Atc "SELECT pg_has_role(current_user, 'gcompi_admin', 'MEMBER')") == f ]]
"${compose[@]}" exec -T cms sh -ec 'test -z "${DATABASE_ADMIN_PASSWORD:-}" && test -z "${POSTGRES_PASSWORD:-}"'
"${compose[@]}" exec -T cms sh -ec 'printf "disposable upload fixture" > /app/public/uploads/cms-backup-ci-test.txt'
tmp=$(mktemp -d)
db="gcompi_restore_ci_$(openssl rand -hex 6)"
created=0
cleanup() {
  local code=$?
  if ((created)); then admin -c "DROP DATABASE $db" >/dev/null || code=1; fi
  rm -rf -- "$tmp"
  exit "$code"
}
trap cleanup EXIT
snapshot=$(bash infrastructure/backup.sh --stop-cms "$tmp")
(cd "$snapshot" && sha256sum -c SHA256SUMS)
admin -c "CREATE DATABASE $db OWNER gcompi"
created=1
"${compose[@]}" exec -T db sh -ec 'PGPASSWORD="$DATABASE_PASSWORD" pg_restore -h 127.0.0.1 -U gcompi -d "$1" --no-owner --no-acl --exit-on-error' sh "$db" < "$snapshot/database.dump"
original=$(app -d gcompi -Atc 'SELECT count(*) FROM articles')
restored=$(app -d "$db" -Atc 'SELECT count(*) FROM articles')
[[ $original -gt 0 && $original == "$restored" ]]
mkdir "$tmp/restore-uploads"
tar -xzf "$snapshot/uploads.tar.gz" -C "$tmp/restore-uploads"
[[ $(cat "$tmp/restore-uploads/cms-backup-ci-test.txt") == 'disposable upload fixture' ]]
# CMS must be restarted after its editorial pause.
for i in $(seq 1 60); do
  if curl -fsS http://127.0.0.1:1337/_health >/dev/null; then break; fi
  sleep 2
done
curl -fsS http://127.0.0.1:1337/_health
echo 'Least-privilege app role, database and upload restoration verified in disposable CI.'
