#!/usr/bin/env bash
# Blockpress installer — WordPress-style setup script.
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
cd "$ROOT"

GREEN='\033[0;32m'
YELLOW='\033[1;33m'
RED='\033[0;31m'
NC='\033[0m'

info()  { echo -e "${GREEN}==>${NC} $*"; }
warn()  { echo -e "${YELLOW}!!>${NC} $*"; }
fail()  { echo -e "${RED}ERROR:${NC} $*" >&2; exit 1; }

need_cmd() {
  command -v "$1" >/dev/null 2>&1 || fail "Missing required command: $1"
}

info "Blockpress installer"
echo

info "Checking requirements..."
need_cmd docker
need_cmd python3
need_cmd node
need_cmd npm

if ! docker info >/dev/null 2>&1; then
  fail "Docker is installed but not running. Start Docker and try again."
fi

if [ ! -f backend/.env ]; then
  info "Creating backend/.env from .env.example"
  cp backend/.env.example backend/.env
else
  warn "backend/.env already exists — leaving unchanged"
fi

if [ ! -f frontend/.env ]; then
  info "Creating frontend/.env from .env.example"
  cp frontend/.env.example frontend/.env
else
  warn "frontend/.env already exists — leaving unchanged"
fi

info "Starting PostgreSQL (docker compose)..."
docker compose up -d
sleep 2

info "Setting up Python backend..."
cd "$ROOT/backend"
if [ ! -d venv ]; then
  python3 -m venv venv
fi
# shellcheck disable=SC1091
source venv/bin/activate
pip install --upgrade pip -q
pip install -r requirements.txt -q

info "Running database migrations..."
python manage.py migrate --noinput

info "Seeding demo site and admin user..."
python manage.py seed_site

cd "$ROOT/frontend"
info "Installing frontend dependencies..."
npm install --no-fund --no-audit

echo
info "Installation complete!"
echo
echo "  Start Blockpress:  ./start.sh"
echo
echo "  Public site:       http://127.0.0.1:5180/"
echo "  Admin login:       http://127.0.0.1:5180/admin/login"
echo
echo "  Default admin:     admin@blockpress.local / admin1234"
echo "  (Change this password after your first login.)"
echo
echo "  Full guide:        INSTALL.md  or  readme.html"
