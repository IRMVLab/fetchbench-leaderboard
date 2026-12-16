#!/usr/bin/env bash
# Fetch only explicitly requested, version-pinned extras. The core simulator uses pyproject.toml.
set -euo pipefail
cd "$(dirname "$0")/.."
base=$PWD/.venv
mkdir -p "$base"
if [ "$#" = 0 ]; then
  echo 'Usage: bash track_e/setup.sh e2 deepseek gpt-freefall deepseek-freefall'
  exit 2
fi
check_hash() {
  printf '%s  %s\n' "$1" "$2" | sha256sum --check --status || {
    echo "Checksum mismatch for $2" >&2
    exit 1
  }
}
fetch_source() {
  local url=$1 file=$2 expected=$3
  if [ ! -f "$file" ]; then
    curl --fail --silent --show-error --location --retry 3 "$url" --output "$file.part"
    check_hash "$expected" "$file.part"
    mv "$file.part" "$file"
  fi
  check_hash "$expected" "$file"
}
prepare_freefall() {
  local folder=$1 rev=$2 digest=$3
  mkdir -p "$folder"
  fetch_source "https://codeload.github.com/walidboulanouar/freefall/tar.gz/$rev" "$folder/source.tgz" "$digest"
  tar -xzf "$folder/source.tgz" --strip-components=1 -C "$folder" \
    "freefall-$rev/src" "freefall-$rev/LICENSE" "freefall-$rev/pyproject.toml"
  if [ ! -x "$base/track-e-freefall/venv/bin/python" ]; then
    uv venv --python 3.13 "$base/track-e-freefall/venv"
  fi
}
for feature in "$@"; do
  case "$feature" in
    e2)
      dst=$base/track-e-adapters
      mkdir -p "$dst"
      fetch_source "https://raw.githubusercontent.com/IRMVLab/fetchbench-protocol/3880b9488f06ef1f9e4c3ec91cbb35556d1677ec/examples/vamp_adapter.py" \
        "$dst/vamp_adapter.orig" b024b02e480c3579d62c3f70d350eefc8951de7dd978b8144df47a51c9c9104c
      patch --batch -o "$dst/vamp_adapter.new" "$dst/vamp_adapter.orig" < scripts/patches/vamp-fr3.patch
      check_hash 634c044ac54471d176061487bf4b965d75ad918dce6b2010e987a0de1ab81da7 "$dst/vamp_adapter.new"
      mv "$dst/vamp_adapter.new" "$dst/vamp_adapter.py"
      # Separate import used exclusively by replay.py --legacy-panda.
      cp "$dst/vamp_adapter.orig" "$dst/vamp_adapter_legacy.py"
      ;;
    deepseek)
      dst=$base/track-e-cua
      mkdir -p "$dst"
      npm install --prefix "$dst" --ignore-scripts --save-exact --no-audit --no-fund zod@4.6.6
      fetch_source "https://registry.npmjs.org/@deepseek-ai/dsh-cua/-/dsh-cua-0.3.0-rc.2.tgz" \
        "$dst/cua.tgz" 863305b9f5f97f371400f221f2de992e89e1aa740c220b6deeaf1feddaba9d32
      mkdir -p "$dst/node_modules/@deepseek-ai/dsh-cua"
      tar -xzf "$dst/cua.tgz" --strip-components=1 -C "$dst/node_modules/@deepseek-ai/dsh-cua"
      node scripts/track_e_cua.mjs </dev/null
      ;;
    gpt-freefall)
      prepare_freefall "$base/track-e-freefall" d61d944c19eb80254e42f7c4b426fc69ef9b9e65 \
        7e850936d37c85887730956a3138c36ec5d0f46239337b645e16ee0a55d4a06a
      ;;
    deepseek-freefall)
      dst=$base/track-e-freefall-ds
      prepare_freefall "$dst" 3353e6265c6103ae8f437257df86f4077e17bda8 \
        ae9931405cd85b77c688548b641018fd48688c913e835e6e230982b55a4ced4b
      uv pip install --target "$dst/deps" --python "$base/track-e-freefall/venv/bin/python" \
        httpx==0.29.0 anyio==4.16.0 certifi==2026.11.20 h11==0.16.0 httpcore==1.0.9 \
        idna==3.20 typing-extensions==4.16.0 pillow==13.0.0
      ;;
    *) echo "Unknown optional component: $feature" >&2; exit 2 ;;
  esac
  echo "Ready: $feature"
done
