#ifndef LOCALSERVER_H
#define LOCALSERVER_H

#include <QByteArray>
#include <QObject>
#include <QString>
#include <QUrl>

class QTcpServer;
class QTcpSocket;

/*
 * Minimal HTTP server serving the Angular build (www/) on 127.0.0.1.
 *
 * The Sailfish WebView has no custom app:// scheme like Electron, so the app
 * is served from a fixed local origin. This keeps:
 * - path URLs for the Angular router (unknown paths fall back to index.html),
 * - a stable origin, so localStorage (login token, server) survives restarts.
 *
 * It also exposes the JavaScript bridge (window.ewSailfish, bridge/bridge.js),
 * injected in index.html, and its /__ew/open endpoint which opens external
 * links in the system browser.
 */
class LocalServer : public QObject
{
    Q_OBJECT

public:
    LocalServer(const QString &wwwDir, const QString &bridgeFile, QObject *parent = nullptr);

    bool listen(quint16 port);
    QUrl url() const;

    // Map a request path to a file of www/ (index.html for client side
    // routes). Returns an empty string for paths escaping www/.
    QString resolveFile(const QString &path) const;

private:
    void onNewConnection();
    void handleRequest(QTcpSocket *socket, const QByteArray &head);
    void handleOpen(QTcpSocket *socket, const QByteArray &method, const QUrl &target,
                    const QByteArray &head);
    void serveFile(QTcpSocket *socket, const QString &file, bool injectBridge);
    void reply(QTcpSocket *socket, int status, const QByteArray &contentType,
               const QByteArray &body);

    static QByteArray contentType(const QString &file);
    static QByteArray statusText(int status);

    QTcpServer *m_server;
    QString m_wwwDir;
    QString m_bridgeFile;
};

#endif // LOCALSERVER_H
