#include <QCoreApplication>
#include <QDir>
#include <QGuiApplication>
#include <QQmlContext>
#include <QQuickView>
#include <QtWebEngine>

#include "localserver.h"

namespace {
// Fixed port: the origin (http://127.0.0.1:PORT) keys the WebView
// localStorage, so changing it logs every player out.
const quint16 kPort = 47613;
}

int main(int argc, char *argv[])
{
    // Before the QGuiApplication: shares the OpenGL context with Chromium
    QtWebEngine::initialize();
    QGuiApplication app(argc, argv);
    // Must be the click package name (manifest.json): the confinement only
    // allows writing in ~/.local/share/<name>, where the WebView keeps its
    // localStorage (login token)
    app.setApplicationName(QStringLiteral("ellaswar.ellaswar"));
    app.setApplicationDisplayName(QStringLiteral("Ellas War"));

    // www/ is at the root of the click package, next to the binary
    LocalServer server(QDir(QCoreApplication::applicationDirPath()).filePath(QStringLiteral("www")),
                       QStringLiteral(":/bridge/bridge.js"));
    const bool serverReady = server.listen(kPort);

    QQuickView view;
    view.rootContext()->setContextProperty(QStringLiteral("serverReady"), serverReady);
    view.rootContext()->setContextProperty(QStringLiteral("appUrl"), server.url());
    view.setResizeMode(QQuickView::SizeRootObjectToView);
    view.setSource(QUrl(QStringLiteral("qrc:/qml/Main.qml")));
    view.show();

    return app.exec();
}
