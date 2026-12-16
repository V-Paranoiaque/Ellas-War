#!/bin/sh
# Build the Harbour RPMs in Docker, without installing the Sailfish SDK.
# Used by .github/workflows/workflow-release-sailfish.yml.
#
# Image: community Sailfish platform SDK images by coderus
# (https://hub.docker.com/r/coderus/sailfishos-platform-sdk), the ones used
# by the coderus/github-sfos-build action.
#
# Each architecture is built in its own directory: building them in the same
# tree reuses the previous object files and packages the wrong binary.
#
# Usage: npm run sailfish:build && sailfish/docker-build.sh
# Env:   RELEASE (default below), ARCHS, DOCKER (docker or podman)
set -eu

cd "$(dirname "$0")"
# Oldest supported Sailfish OS: 5.0 (Gecko ESR91, 4.5 has ESR78).
# No 5.0.0.62 image exists, 5.0.0.43 packages run on every 5.x
RELEASE="${RELEASE:-5.0.0.43}"
ARCHS="${ARCHS:-aarch64 armv7hl i486}"
DOCKER="${DOCKER:-docker}"

if [ ! -f www/index.html ]; then
    echo "www/ is missing: run 'npm run sailfish:build' in the repository root first" >&2
    exit 1
fi

mkdir -p RPMS
# Only this build's packages: no leftovers from a previous version
rm -f RPMS/*.rpm
# The SDK user of the image is not the host user
chmod a+w RPMS

# --privileged: the ARM targets run build tools through QEMU (binfmt_misc)
# ",z": SELinux label for podman on Fedora, ignored elsewhere
"$DOCKER" run --rm --privileged \
    -v "$PWD:/workspace:ro,z" \
    -v "$PWD/RPMS:/rpms:z" \
    -e RELEASE="$RELEASE" \
    -e ARCHS="$ARCHS" \
    "docker.io/coderus/sailfishos-platform-sdk:$RELEASE" \
    /bin/bash -euxc '
        src="$HOME/src"
        mkdir "$src"
        cp -r /workspace/bridge /workspace/icons /workspace/qml /workspace/rpm \
            /workspace/src /workspace/www /workspace/harbour-ellaswar.desktop \
            /workspace/harbour-ellaswar.pro "$src"
        # rpmbuild runs in the scratchbox2 build sandbox, which only maps
        # some folders ($HOME...) of the container: /rpms would be looked
        # up in the read-only target. Build in $HOME, copy at the end.
        out="$HOME/RPMS"
        mkdir "$out"
        for arch in $ARCHS; do
            mkdir "$HOME/build-$arch"
            cd "$HOME/build-$arch"
            # --no-fix-version: Harbour only accepts digits and dots
            mb2 -t "SailfishOS-$RELEASE-$arch" --no-fix-version \
                --output-dir "$out" build "$src"
        done
        cp "$out"/*.rpm /rpms/
    '

ls -1 RPMS/*.rpm
