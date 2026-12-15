# Sailfish OS app (Harbour): Silica + WebView shell around the Angular build.
# Build www/ first from the repository root: npm run sailfish:build
TARGET = harbour-ellaswar

CONFIG += sailfishapp
QT += network

SOURCES += \
    src/main.cpp \
    src/localserver.cpp

HEADERS += \
    src/localserver.h

DISTFILES += \
    qml/harbour-ellaswar.qml \
    qml/cover/CoverPage.qml \
    bridge/bridge.js \
    rpm/harbour-ellaswar.spec \
    harbour-ellaswar.desktop

SAILFISHAPP_ICONS = 86x86 108x108 128x128 172x172

!exists($$PWD/www/index.html) {
    error("www/ is missing: run 'npm run sailfish:build' in the repository root first")
}

# Angular build and JavaScript bridge, served by src/localserver.cpp
www.files = www
www.path = /usr/share/$${TARGET}
bridge.files = bridge
bridge.path = /usr/share/$${TARGET}
INSTALLS += www bridge
