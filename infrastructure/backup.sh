#!/usr/bin/env bash
# Consistent database + uploads snapshot during an explicit editorial pause.
set -euo pipefail
umask 077
if [[ $# != 2 || $1 != --stop-cms || $2 != /* ]]; then
  echo 'Usage: bash infrastructure/backup.sh --stop-cms /absolute/backup-directory' >&2
  exit 2
fi
root=$(cd -- "$(dirname -- "${BASH_SOURCE[0]}")/.." && pwd -P)
infra="$root/infrastructure"
destination=$(realpath -m -- "$2")
case "$destination/" in "$root/"*) echo 'Backup destination must be outside the checkout' >&2; exit 2;; esac
mkdir -p -- "$destination"
work=$(mktemp -d "$destination/.gcompi-incomplete.XXXXXXXX")
compose=(docker compose --env-file "$infra/.env" -f "$infra/compose.yaml")
restart=0
cleanup() {
  local code=$?
  trap - EXIT
  if ((restart)); then
    "${compose[@]}" start cms >&2 || { echo 'CMS restart failed; operator intervention required' >&2; code=1; }
  fi
  if [[ -d "$work" ]]; then rm -rf -- "$work"; fi
  exit "$code"
}
trap cleanup EXIT
trap 'exit 130' INT
trap 'exit 143' TERM
# Restore the original service state even if the backup fails.
if [[ -n "$("${compose[@]}" ps --status running -q cms)" ]]; then
  restart=1
  "${compose[@]}" stop cms >&2
fi
"${compose[@]}" exec -T db sh -ec 'PGPASSWORD="$DATABASE_PASSWORD" pg_dump -h 127.0.0.1 -U gcompi -Fc gcompi' > "$work/database.dump"
"${compose[@]}" exec -T db pg_restore -l < "$work/database.dump" > /dev/null
"${compose[@]}" run --rm --no-deps -T --entrypoint tar cms -C /app/public/uploads -czf - . > "$work/uploads.tar.gz"
tar -tzf "$work/uploads.tar.gz" >/dev/null
(
  cd -- "$work"
  sha256sum database.dump uploads.tar.gz > SHA256SUMS
)
suffix=${work##*.}
final="$destination/gcompi-$(date -u +%Y%m%dT%H%M%SZ)-$suffix"
mv -T -- "$work" "$final"
printf '%s\n' "$final"
