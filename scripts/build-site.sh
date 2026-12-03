#!/usr/bin/env bash
# Monta o site do GitHub Pages:
#   produção (branch main)       -> _site/
#   homologação (branch develop) -> _site/hml/
# Uso: scripts/build-site.sh [pasta-main] [pasta-develop]
# No workflow, as duas branches são baixadas em ./prod e ./hml.
# Localmente: scripts/build-site.sh . .   (gera as duas versões a partir da pasta atual)
set -euo pipefail
PROD=${1:-prod}
HML=${2:-hml}
OUT=${OUT:-_site}

rm -rf "$OUT"
mkdir -p "$OUT"

copy() {
  local src=$1 dst=$2 name=$3 prefix=$4 ver commit built
  mkdir -p "$dst"
  cp "$src/index.html" "$src/badge.js" "$dst/"
  cp -r "$src/vendor" "$dst/"
  ver=$(git -C "$src" describe --tags --always 2>/dev/null || echo dev)
  commit=$(git -C "$src" rev-parse --short HEAD 2>/dev/null || echo local)
  built=$(date -u +%Y-%m-%dT%H:%MZ)
  printf "window.TF_ENV={name:'%s',prefix:'%s',version:'%s',commit:'%s',built:'%s'};\n" \
    "$name" "$prefix" "$ver" "$commit" "$built" > "$dst/env.js"
  echo "  $name -> $dst ($ver, $commit)"
}

echo "Montando $OUT"
copy "$PROD" "$OUT" prod ""
if [ -f "$HML/index.html" ]; then
  copy "$HML" "$OUT/hml" hml "hml_"
else
  echo "  homologação ausente ($HML), publicando só produção"
fi
touch "$OUT/.nojekyll"
