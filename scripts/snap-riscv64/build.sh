#!/bin/sh
# Builds the riscv64 snap in dist/electron (www/ must be built first).
#
# Electron has no riscv64 release: the riscv-forks build of the installed
# Electron version is used. electron-builder has no riscv64 arch either: the
# x64 build packs the riscv64 Electron, and ./snapcraft builds the snap on
# riscv64, so the result is a real riscv64 snap (only the file name would say
# amd64, hence artifactName).
#
# Used by .github/workflows/dev-publish.yml and workflow-release-linux-riscv64.yml
# Usage: scripts/snap-riscv64/build.sh --publish never|always
# Needs: snapcraft, Docker, and QEMU (binfmt_misc) for riscv64
set -eu

here=$(cd "$(dirname "$0")" && pwd)
cd "$here/../.."

version=$(node -p "require('electron/package.json').version")
zip="electron-v$version-linux-riscv64.zip"
url="https://github.com/riscv-forks/electron-riscv-releases/releases/download/v$version"

tmp=$(mktemp -d)
trap 'rm -rf "$tmp"' EXIT
(
    cd "$tmp"
    curl -fsSL --retry 3 -O "$url/$zip" -O "$url/SHASUMS256.txt"
    grep -F "$zip" SHASUMS256.txt | sha256sum --check --strict -
)

PATH="$here:$PATH" EW_SNAP_BASE=core24 \
    npm run electron:build -- --linux snap --x64 "$@" \
    -c.electronDist="$tmp/$zip" \
    -c.snapcraft.artifactName='${name}-${version}-riscv64.${ext}'
