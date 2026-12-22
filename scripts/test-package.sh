#!/usr/bin/env bash
set -euo pipefail
work=$(mktemp -d)
trap 'rm -rf -- "$work"' EXIT
tar -cf "$work/plugin.tar" plugin.json .claude-plugin .agents/plugins bin skills LICENSE README.md
mkdir "$work/installed"
tar -xf "$work/plugin.tar" -C "$work/installed"
script="$PWD/scripts/check-workflows.mjs"
cd "$work/installed"
node "$script" --catalog-only
node --input-type=module <<'JS'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
const read = path => JSON.parse(readFileSync(path))
const {name,version} = read('plugin.json')
assert.equal(name,'halleyfy')
assert.match(version,/^\d+\.\d+\.\d+$/)
assert.equal(read('.claude-plugin/plugin.json').version,version)
for (const path of ['.claude-plugin','.agents/plugins']) {
  const {plugins} = read(path+'/marketplace.json')
  assert.equal(plugins.length,1)
  assert.equal(plugins[0].name,name)
  assert.equal(plugins[0].source.path ?? plugins[0].source,'./')
}
JS
status=0
PATH=/usr/bin:/bin HOME="$work" HALLEYFY_INSTALL_DIR="$work" bin/halleyfy --json > missing.json || status=$?
test "$status" = 1
grep -q cli_missing missing.json
printf '#!/bin/sh\nprintf "%%s\\n" "$@"\n' > "$work/halleyfy"
chmod +x "$work/halleyfy"
test "$(HALLEYFY_INSTALL_DIR="$work" bin/halleyfy 'two words')" = 'two words'
