#!/bin/sh
# Build and validate the Harbour RPMs for every architecture.
#
# Each architecture is built in its own directory (build-<arch>/): building
# them one after the other in the same tree reuses the previous object
# files and packages the wrong binary.
#
# Usage: npm run sailfish:build && sailfish/build-rpms.sh
# Env:   SFDK (default ~/SailfishOS/bin/sfdk), RELEASE (default below)
set -eu

cd "$(dirname "$0")"
SFDK="${SFDK:-$HOME/SailfishOS/bin/sfdk}"
# Oldest supported Sailfish OS: 5.0 (Gecko ESR91, 4.5 has ESR78)
RELEASE="${RELEASE:-SailfishOS-5.0.0.62}"

if [ ! -f www/index.html ]; then
    echo "www/ is missing: run 'npm run sailfish:build' in the repository root first" >&2
    exit 1
fi

mkdir -p RPMS
# Only this build's packages: no leftovers from a previous version
rm -f RPMS/*.rpm
rpms="$PWD/RPMS"
for arch in aarch64 armv7hl i486; do
    echo "=== $arch"
    mkdir -p "build-$arch"
    # no-fix-version: Harbour only accepts digits and dots in the version
    (cd "build-$arch" && "$SFDK" -c target="$RELEASE-$arch" -c no-fix-version \
        -c output-dir="$rpms" build ..)
    for rpm in RPMS/*."$arch".rpm; do
        "$SFDK" -c target="$RELEASE-$arch" check "$rpm"
    done
done

echo "=== Done, upload to https://harbour.jolla.com:"
ls -1 RPMS/*.rpm
