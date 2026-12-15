#include <QGuiApplication>
#include <QQmlContext>
#include <QQuickView>
#include <QScopedPointer>

#include <sailfishapp.h>

#include "localserver.h"

namespace {
// Fixed port: the origin (http://127.0.0.1:PORT) keys the WebView
// localStorage, so changing it logs every player out.
const quint16 kPort = 47613;
}

int main(int argc, char *argv[])
{
    QScopedPointer<QGuiApplication> app(SailfishApp::application(argc, argv));
    // Must match [X-Sailjail] in harbour-ellaswar.desktop (sandbox data dir)
    app->setOrganizationName(QStringLiteral("com.ellaswar"));
    app->setApplicationName(QStringLiteral("ellaswar"));
    // Shown by the system, e.g. "Ellas War is not responding" (Harbour FAQ 9.3)
    app->setApplicationDisplayName(QStringLiteral("Ellas War"));

    LocalServer server(SailfishApp::pathTo(QStringLiteral("www")).toLocalFile(),
                       SailfishApp::pathTo(QStringLiteral("bridge/bridge.js")).toLocalFile());
    const bool serverReady = server.listen(kPort);

    QScopedPointer<QQuickView> view(SailfishApp::createView());
    view->rootContext()->setContextProperty(QStringLiteral("serverReady"), serverReady);
    view->rootContext()->setContextProperty(QStringLiteral("appUrl"), server.url());
    view->setSource(SailfishApp::pathToMainQml());
    view->show();

    return app->exec();
}
