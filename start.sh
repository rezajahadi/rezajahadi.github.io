#!/usr/bin/env bash
set -e

cd -- "$(dirname -- "${BASH_SOURCE[0]}")"
node_version="$(< .nvmrc)"

has_node_and_npm() {
  command -v node >/dev/null &&
    command -v npm >/dev/null &&
    [[ "$(node -p 'process.versions.node.split(".")[0]')" == "$node_version" ]]
}

if ! has_node_and_npm; then
  nvm_script="${NVM_DIR:-$HOME/.nvm}/nvm.sh"
  if [[ -s "$nvm_script" ]]; then
    source "$nvm_script" --no-use
    nvm use --silent || true
  fi
fi

if ! has_node_and_npm; then
  printf 'Node.js %s and npm are required. With NVM, run nvm install from this folder.\n' "$node_version" >&2
  exit 1
fi

installed_lock=node_modules/.package-lock.json
if [[ ! -x node_modules/.bin/astro || ! -f "$installed_lock" ||
      package-lock.json -nt "$installed_lock" || package.json -nt "$installed_lock" ]]; then
  npm ci
fi

exec npm run dev -- --host 127.0.0.1 --open
