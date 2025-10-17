#!/usr/bin/env bash
set -euo pipefail
VENV_DIR="$(dirname "$0")/.venv"
if [[ ! -d "$VENV_DIR" ]]; then
  python3 -m venv "$VENV_DIR"
fi
source "$VENV_DIR/bin/activate"
python -m pip install --upgrade pip >/dev/null
pip install -r "$(dirname "$0")/requirements.txt" >/dev/null
exec uvicorn app.main:app --host 0.0.0.0 --port 8000
