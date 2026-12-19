set -euo pipefail

version=$(node -p 'require("./package.json").version')
archive="akysil-standards-$version.tgz"
artifacts=("$archive")
if [[ -n ${RUNNER_TEMP:-} ]]; then
    artifacts+=("$RUNNER_TEMP/notes.md")
fi
checksums=$(shasum -a 256 "${artifacts[@]}")
npm run check:consumers
shasum -a 256 --check <<< "$checksums"
echo "Dry run passed for v$version"
