#include "localserver.h"

#include <QDesktopServices>
#include <QDir>
#include <QFile>
#include <QFileInfo>
#include <QHostAddress>
#include <QTcpServer>
#include <QTcpSocket>
#include <QTimer>
#include <QUrlQuery>
#include <QVariant>
#include <QtDebug>

namespace {
// Requests are tiny GETs: anything bigger is not from the app
const int kMaxHeaderSize = 16 * 1024;
// Drop connections that never send a complete request
const int kRequestTimeoutMs = 30 * 1000;

const char kBridgePath[] = "/__ew/bridge.js";
const char kOpenPath[] = "/__ew/open";
const char kBridgeHeader[] = "x-ew-bridge";
const char kBufferProperty[] = "ewBuffer";
const char kHandledProperty[] = "ewHandled";

bool hasHeader(const QByteArray &head, const QByteArray &name)
{
    const QList<QByteArray> lines = head.split('\n');
    for (int i = 1; i < lines.size(); ++i) {
        const int colon = lines.at(i).indexOf(':');
        if (colon > 0 && lines.at(i).left(colon).trimmed().toLower() == name) {
            return true;
        }
    }
    return false;
}
} // namespace

LocalServer::LocalServer(const QString &wwwDir, const QString &bridgeFile, QObject *parent)
    : QObject(parent)
    , m_server(new QTcpServer(this))
    , m_wwwDir(QDir::cleanPath(QDir(wwwDir).absolutePath()))
    , m_bridgeFile(bridgeFile)
{
    connect(m_server, &QTcpServer::newConnection, this, &LocalServer::onNewConnection);
}

bool LocalServer::listen(quint16 port)
{
    // Loopback only: the game is never exposed to the network
    if (!m_server->listen(QHostAddress::LocalHost, port)) {
        qWarning() << "Cannot listen on port" << port << m_server->errorString();
        return false;
    }
    return true;
}

QUrl LocalServer::url() const
{
    return QUrl(QStringLiteral("http://127.0.0.1:%1/").arg(m_server->serverPort()));
}

QString LocalServer::resolveFile(const QString &path) const
{
    const QString file = QDir::cleanPath(m_wwwDir + QLatin1Char('/') + path);

    // Never serve anything outside www/
    if (file != m_wwwDir && !file.startsWith(m_wwwDir + QLatin1Char('/'))) {
        return QString();
    }
    if (QFileInfo(file).isFile()) {
        return file;
    }
    // Not a file: client side route
    return m_wwwDir + QStringLiteral("/index.html");
}

void LocalServer::onNewConnection()
{
    while (QTcpSocket *socket = m_server->nextPendingConnection()) {
        connect(socket, &QTcpSocket::disconnected, socket, &QObject::deleteLater);
        QTimer::singleShot(kRequestTimeoutMs, socket, [socket]() {
            if (!socket->property(kHandledProperty).toBool()) {
                socket->abort();
            }
        });

        connect(socket, &QTcpSocket::readyRead, this, [this, socket]() {
            if (socket->property(kHandledProperty).toBool()) {
                // One request per connection (Connection: close)
                socket->readAll();
                return;
            }
            const QByteArray buffer = socket->property(kBufferProperty).toByteArray()
                    + socket->readAll();
            const int end = buffer.indexOf("\r\n\r\n");
            if (end < 0 && buffer.size() <= kMaxHeaderSize) {
                socket->setProperty(kBufferProperty, buffer);
                return;
            }
            socket->setProperty(kHandledProperty, true);
            socket->setProperty(kBufferProperty, QVariant());
            if (end < 0 || end > kMaxHeaderSize) {
                reply(socket, 431, "text/plain", "Request header too large");
                return;
            }
            handleRequest(socket, buffer.left(end));
        });
    }
}

void LocalServer::handleRequest(QTcpSocket *socket, const QByteArray &head)
{
    const QList<QByteArray> requestLine = head.left(head.indexOf("\r\n")).split(' ');
    if (requestLine.size() != 3 || !requestLine.at(2).startsWith("HTTP/1.")) {
        reply(socket, 400, "text/plain", "Bad request");
        return;
    }
    const QByteArray &method = requestLine.at(0);
    const QUrl target(QString::fromLatin1(requestLine.at(1)), QUrl::StrictMode);
    if (!target.isValid() || !target.isRelative() || !target.path().startsWith(QLatin1Char('/'))) {
        reply(socket, 400, "text/plain", "Bad request");
        return;
    }

    const QString path = target.path(QUrl::FullyDecoded);
    if (path == QLatin1String(kOpenPath)) {
        handleOpen(socket, method, target, head);
        return;
    }
    if (method != "GET") {
        reply(socket, 405, "text/plain", "Method not allowed");
        return;
    }
    if (path == QLatin1String(kBridgePath)) {
        serveFile(socket, m_bridgeFile, false);
        return;
    }

    const QString file = resolveFile(path);
    if (file.isEmpty()) {
        reply(socket, 404, "text/plain", "Not found");
        return;
    }
    serveFile(socket, file, file == m_wwwDir + QStringLiteral("/index.html"));
}

void LocalServer::handleOpen(QTcpSocket *socket, const QByteArray &method, const QUrl &target,
                             const QByteArray &head)
{
    // POST + custom header: a page from another origin needs a CORS preflight,
    // which this server never accepts, so only the app itself can call it.
    if (method != "POST") {
        reply(socket, 405, "text/plain", "Method not allowed");
        return;
    }
    if (!hasHeader(head, kBridgeHeader)) {
        reply(socket, 403, "text/plain", "Forbidden");
        return;
    }

    const QUrl url(QUrlQuery(target).queryItemValue(QStringLiteral("url"), QUrl::FullyDecoded),
                   QUrl::StrictMode);
    const QString scheme = url.scheme();
    if (!url.isValid()
            || (scheme != QLatin1String("http") && scheme != QLatin1String("https")
                && scheme != QLatin1String("mailto"))) {
        reply(socket, 400, "text/plain", "Unsupported URL");
        return;
    }
    if (!QDesktopServices::openUrl(url)) {
        reply(socket, 500, "text/plain", "Cannot open URL");
        return;
    }
    reply(socket, 204, QByteArray(), QByteArray());
}

void LocalServer::serveFile(QTcpSocket *socket, const QString &file, bool injectBridge)
{
    QFile f(file);
    if (!f.open(QIODevice::ReadOnly)) {
        reply(socket, 404, "text/plain", "Not found");
        return;
    }
    QByteArray body = f.readAll();

    if (injectBridge) {
        // Classic script at the top of <head>: runs before the Angular
        // modules, like the Electron preload script
        const int head = body.indexOf("<head>");
        if (head >= 0) {
            body.insert(head + 6, QByteArray("<script src=\"") + kBridgePath + "\"></script>");
        } else {
            qWarning() << "No <head> in" << file << ": bridge not injected";
        }
    }
    reply(socket, 200, contentType(file), body);
}

void LocalServer::reply(QTcpSocket *socket, int status, const QByteArray &contentType,
                        const QByteArray &body)
{
    QByteArray response = "HTTP/1.1 " + QByteArray::number(status) + ' ' + statusText(status)
            + "\r\n";
    if (!contentType.isEmpty()) {
        response += "Content-Type: " + contentType + "\r\n";
    }
    response += "Content-Length: " + QByteArray::number(body.size()) + "\r\n"
            "Cache-Control: no-cache\r\n"
            "X-Content-Type-Options: nosniff\r\n"
            "Connection: close\r\n"
            "\r\n";
    socket->write(response);
    socket->write(body);
    // Closes once everything is written
    socket->disconnectFromHost();
}

QByteArray LocalServer::contentType(const QString &file)
{
    const QString suffix = QFileInfo(file).suffix().toLower();
    if (suffix == QLatin1String("html")) return "text/html; charset=utf-8";
    if (suffix == QLatin1String("js") || suffix == QLatin1String("mjs"))
        return "text/javascript; charset=utf-8";
    if (suffix == QLatin1String("css")) return "text/css; charset=utf-8";
    if (suffix == QLatin1String("json")) return "application/json; charset=utf-8";
    if (suffix == QLatin1String("txt")) return "text/plain; charset=utf-8";
    if (suffix == QLatin1String("svg")) return "image/svg+xml";
    if (suffix == QLatin1String("png")) return "image/png";
    if (suffix == QLatin1String("jpg") || suffix == QLatin1String("jpeg")) return "image/jpeg";
    if (suffix == QLatin1String("gif")) return "image/gif";
    if (suffix == QLatin1String("webp")) return "image/webp";
    if (suffix == QLatin1String("ico")) return "image/x-icon";
    if (suffix == QLatin1String("mp3")) return "audio/mpeg";
    if (suffix == QLatin1String("ogg")) return "audio/ogg";
    if (suffix == QLatin1String("wav")) return "audio/wav";
    if (suffix == QLatin1String("woff")) return "font/woff";
    if (suffix == QLatin1String("woff2")) return "font/woff2";
    if (suffix == QLatin1String("ttf")) return "font/ttf";
    return "application/octet-stream";
}

QByteArray LocalServer::statusText(int status)
{
    switch (status) {
    case 200: return "OK";
    case 204: return "No Content";
    case 400: return "Bad Request";
    case 403: return "Forbidden";
    case 404: return "Not Found";
    case 405: return "Method Not Allowed";
    case 431: return "Request Header Fields Too Large";
    default: return "Internal Server Error";
    }
}
