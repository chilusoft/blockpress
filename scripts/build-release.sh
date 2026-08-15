#!/usr/bin/env bash
# Build a distributable Blockpress zip (WordPress-style bundle).
set -euo pipefail

ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

VERSION="${1:-$(git describe --tags --always 2>/dev/null || echo "dev")}"
NAME="blockpress-${VERSION}"
OUT="dist/${NAME}.zip"

mkdir -p dist

info() { echo "==> $*"; }

info "Building release ${NAME}.zip"

if [ -d frontend/node_modules ] && [ ! -d frontend/dist ]; then
  info "Building frontend production assets..."
  (cd frontend && npm ci && npm run build)
fi

zip -r "$OUT" . \
  -x '*.git*' \
  -x 'backend/venv/*' \
  -x 'backend/media/*' \
  -x 'backend/staticfiles/*' \
  -x 'backend/.env' \
  -x 'frontend/node_modules/*' \
  -x 'frontend/.env' \
  -x 'venv/*' \
  -x 'dist/*' \
  -x '*__pycache__*' \
  -x '*.pyc' \
  >/dev/null

info "Created ${OUT} ($(du -h "$OUT" | cut -f1))"
echo
echo "Users can unzip and run:"
echo "  chmod +x install.sh && ./install.sh"
echo "  ./start.sh"
