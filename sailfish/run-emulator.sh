#!/bin/sh
# Build the app, install it in the Sailfish OS emulator and start it, with
# its logs in this terminal (Ctrl+C stops the app).
#
# Usage: npm run sailfish:run   (builds www/ first)
# Env:   SFDK, RELEASE, EMULATOR, SSH_PORT, SSH_KEY (defaults below, from the SDK)
#
# The package is installed with pkcon over the emulator root SSH access:
# "sfdk deploy --sdk" asks for a confirmation on the emulator screen at
# each run and waits silently until someone taps it.
set -eu

cd "$(dirname "$0")"
SFDK="${SFDK:-$HOME/SailfishOS/bin/sfdk}"
# Build target (same as build-rpms.sh) and emulator: the 5.1 emulator runs
# packages built for 5.0
RELEASE="${RELEASE:-5.0.0.62}"
EMULATOR="${EMULATOR:-SailfishOS-5.1.0.11}"
SSH_PORT="${SSH_PORT:-2223}"
SSH_KEY="${SSH_KEY:-$HOME/SailfishOS/vmshare/ssh/private_keys/sdk}"
APP=harbour-ellaswar

if [ ! -f www/index.html ]; then
    echo "www/ is missing: run 'npm run sailfish:build' in the repository root first" >&2
    exit 1
fi

emulator() {
    # The emulator host key changes when it is reinstalled: do not store it
    ssh -o StrictHostKeyChecking=no -o UserKnownHostsFile=/dev/null \
        -o LogLevel=ERROR -o ConnectTimeout=5 -i "$SSH_KEY" -p "$SSH_PORT" \
        "$@"
}

echo "=== Starting the emulator"
"$SFDK" emulator start "$EMULATOR"
tries=0
until emulator -o BatchMode=yes root@127.0.0.1 true 2>/dev/null; do
    tries=$((tries + 1))
    if [ "$tries" -ge 60 ]; then
        echo "The emulator does not answer on SSH port $SSH_PORT" >&2
        exit 1
    fi
    sleep 2
done

# The emulator has no web browser: links (Google login...) would fail with
# "Cannot open link, scheme not supported"
if ! emulator -o BatchMode=yes root@127.0.0.1 "rpm -q sailfish-browser >/dev/null"; then
    echo "Warning: no web browser in the emulator, external links and Google login will not open." >&2
    echo "Install it once with:" >&2
    echo "  ssh -i $SSH_KEY -p $SSH_PORT root@127.0.0.1 'ssu er apps && pkcon -y refresh && pkcon -y install sailfish-browser'" >&2
fi

echo "=== Building the i486 package"
# Own build directory per architecture (see build-rpms.sh)
mkdir -p build-i486
(cd build-i486 && "$SFDK" -c target="SailfishOS-$RELEASE-i486" -c no-fix-version build ..)
rpm=$(ls -t build-i486/RPMS/$APP-*.i486.rpm | head -n 1)

echo "=== Installing $rpm"
emulator -o BatchMode=yes root@127.0.0.1 "cat > /tmp/$APP.rpm" < "$rpm"
# pkcon also installs the dependencies (WebView popups and pickers...)
emulator -o BatchMode=yes root@127.0.0.1 \
    "out=\$(pkcon -y -p install-local /tmp/$APP.rpm 2>&1); rc=\$?; echo \"\$out\" | tail -n 3; exit \$rc"

echo "=== Starting $APP"
echo "First launch: tap 'Accept' on the Internet permission prompt in the emulator window."
# Run like the home screen does: as defaultuser, in its graphical session,
# inside the Sailjail sandbox (the privileged group may show the prompt).
# EMBED_CONSOLE=1: the WebView prints the page console (JavaScript errors).
tty=""
if [ -t 0 ]; then
    tty="-t"
fi
if ! emulator $tty root@127.0.0.1 "
    pkill -f '^sailjail -p $APP.desktop'
    pkill -f '^/usr/bin/$APP'
    mcetool --set-tklock-mode=unlocked >/dev/null 2>&1
    mcetool --unblank-screen >/dev/null 2>&1
    # Shell-quoted output: some values contain spaces (QT_MESSAGE_PATTERN)
    runuser -u defaultuser -- env XDG_RUNTIME_DIR=/run/user/\$(id -u defaultuser) \
        systemctl --user show-environment | grep -E \
        '^(XDG_RUNTIME_DIR|WAYLAND_DISPLAY|DBUS_SESSION_BUS_ADDRESS|QT_[A-Z_]+)=' \
        > /tmp/$APP-session.env
    set -a
    . /tmp/$APP-session.env
    set +a
    cd /home/defaultuser
    # runuser without -l keeps this environment
    exec runuser -u defaultuser -g privileged -- env EMBED_CONSOLE=1 \
        sailjail -p $APP.desktop /usr/bin/$APP
"; then
    echo "$APP stopped with an error. If the permission prompt was cancelled" \
        "or timed out (2 minutes), run again and tap 'Accept'." >&2
    exit 1
fi
