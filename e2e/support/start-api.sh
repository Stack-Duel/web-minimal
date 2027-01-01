#!/usr/bin/env bash
set -euo pipefail

support=$(cd "$(dirname "$0")" && pwd)
server=$(realpath "${SERVER_PATH:-$support/../../../server-minimal}")
database="Host=127.0.0.1;Port=5298;Database=stackduel;Username=postgres;Password=e2e"

compose() {
  docker compose --project-name stackduel-e2e --file "$support/compose.yml" "$@"
}

stop() {
  trap - EXIT INT TERM
  kill "${api:-}" 2>/dev/null || true
  compose down --volumes
}

migrator() {
  dotnet run --project "$server/StackDuel.DbMigrator" --configuration Release -- "$@" --connection "$database"
}

trap stop EXIT
trap 'exit 0' INT TERM

compose down --volumes
compose up --detach --wait
migrator migrate --create-database
migrator seed --dev
dotnet build "$server/StackDuel.Server" --configuration Release

cd "$server/StackDuel.Server"
ConnectionStrings__DefaultConnection="$database" \
  dotnet bin/Release/net11.0/StackDuel.Server.dll &
api=$!
wait "$api"
