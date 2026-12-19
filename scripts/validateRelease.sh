set -euo pipefail

version=$(node -p 'require("./package.json").version')
[[ $version =~ ^(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)\.(0|[1-9][0-9]*)$ && $version != 0.0.0 ]]
test "$(node -p 'require("./package-lock.json").packages[""].version')" = "$version"
test "$(grep -m1 '^## ' CHANGELOG.md)" = "## $version"
notes=$(awk '/^## / { if (seen++) exit; next } seen' CHANGELOG.md)
grep -Eq '^-[[:space:]]+[^[:space:]]' <<< "$notes"
if [[ -n ${RUNNER_TEMP:-} ]]; then
    printf '%s\n' "$notes" > "$RUNNER_TEMP/notes.md"
fi
pending=$(find .changeset -type f -name '*.md' ! -name README.md -print)
test -z "$pending"

npm run build
npm run check
archive="akysil-standards-$version.tgz"
tar -xOf "$archive" package/package.json | cmp - package.json
tar -xOf "$archive" package/CHANGELOG.md | cmp - CHANGELOG.md
artifacts=("$archive")
if [[ -n ${RUNNER_TEMP:-} ]]; then
    artifacts+=("$RUNNER_TEMP/notes.md")
fi
checksums=$(shasum -a 256 "${artifacts[@]}")
npm run check:consumers
shasum -a 256 --check <<< "$checksums"
npm publish "$archive" --access public --ignore-scripts --offline --dry-run
echo "Dry run passed for v$version"
