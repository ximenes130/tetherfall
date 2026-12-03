#!/usr/bin/env bash
# Servidor local. Abra http://localhost:${PORT:-8080}/ (no celular, use o IP da máquina na mesma rede).
set -euo pipefail
cd "$(dirname "$0")/.."
python3 -m http.server "${PORT:-8080}"
