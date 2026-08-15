#!/usr/bin/env bash
# Start Blockpress backend + frontend for local development.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT"

if [ ! -d backend/venv ]; then
  echo "Run ./install.sh first." >&2
  exit 1
fi

if ! docker compose ps --status running 2>/dev/null | grep -q blockpress-pg; then
  echo "Starting PostgreSQL..."
  docker compose up -d
  sleep 2
fi

cleanup() {
  echo
  echo "Stopping Blockpress..."
  kill "$BACKEND_PID" "$FRONTEND_PID" 2>/dev/null || true
  wait "$BACKEND_PID" "$FRONTEND_PID" 2>/dev/null || true
}
trap cleanup EXIT INT TERM

echo "Starting backend on http://127.0.0.1:8002/api ..."
(
  cd backend
  # shellcheck disable=SC1091
  source venv/bin/activate
  exec python manage.py runserver 127.0.0.1:8002
) &
BACKEND_PID=$!

echo "Starting frontend on http://127.0.0.1:5180 ..."
(
  cd frontend
  exec npm run dev
) &
FRONTEND_PID=$!

echo
echo "  Public site:  http://127.0.0.1:5180/"
echo "  Admin:        http://127.0.0.1:5180/admin/login"
echo
echo "Press Ctrl+C to stop."
wait
