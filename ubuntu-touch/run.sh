#!/bin/sh
# Run the app, with its logs in this terminal (Ctrl+C stops it).
#
# By default the app runs on this computer in the clickable desktop container
# (Ubuntu Touch libraries, amd64). It can also run in the Miragem emulator
# (full Ubuntu Touch system, amd64) or on a phone (developer mode on).
#
# Usage: npm run ubuntutouch:run   (builds www/ first)
# Env:   DEVICE=miragem   Miragem emulator (https://gitlab.com/miralab/miragem)
#        DEVICE=usb       phone connected by USB (adb)
#        DEVICE=<ip>      phone reachable over SSH (ssh enabled on the phone)
#        ARCH             phone architecture (default arm64, or armhf)
set -eu

cd "$(dirname "$0")"
DEVICE="${DEVICE:-}"
ARCH="${ARCH:-arm64}"

if [ ! -f www/index.html ]; then
    echo "www/ is missing: run 'npm run ubuntutouch:build' in the repository root first" >&2
    exit 1
fi
if ! command -v clickable >/dev/null 2>&1; then
    echo "clickable is missing: pip install --user clickable-ut (see https://clickable-ut.dev)" >&2
    exit 1
fi

if [ -z "$DEVICE" ]; then
    echo "=== Running in the clickable desktop container"
    echo "External links and Google login cannot open a browser in this mode."
    exec clickable desktop
fi

if [ "$DEVICE" = "miragem" ]; then
    if ! command -v miragem >/dev/null 2>&1; then
        echo "miragem is missing: pipx install miragem (see https://gitlab.com/miralab/miragem)" >&2
        exit 1
    fi
    echo "=== Building the amd64 package"
    clickable build --arch amd64
    click=$(ls -t build/x86_64-linux-gnu/app/*_amd64.click | head -n 1)
    echo "=== Installing and starting $click in Miragem"
    echo "Start a Miragem device first (miragem, then Images > ubports/24.04-2.x > + New device)."
    exec miragem run "$click" -f
fi

target=""
if [ "$DEVICE" != "usb" ]; then
    target="--ssh $DEVICE"
fi

echo "=== Building the $ARCH package"
clickable build --arch "$ARCH"
echo "=== Installing and starting on the phone ($DEVICE)"
# $target is intentionally unquoted: empty or two words
# shellcheck disable=SC2086
clickable install --arch "$ARCH" $target
# shellcheck disable=SC2086
clickable launch --arch "$ARCH" $target
# shellcheck disable=SC2086
exec clickable logs --arch "$ARCH" $target
