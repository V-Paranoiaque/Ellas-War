import QtQuick 2.12
import QtWebEngine 1.10
import Morph.Web 0.1

Item {
    id: root

    width: 360
    height: 640

    // Links to other sites (or mailto:) leave the app
    function isExternal(url) {
        var target = String(url);
        return /^(https?|mailto):/.test(target) && target.indexOf(String(appUrl)) !== 0;
    }

    WebView {
        id: webView

        anchors.fill: parent
        visible: serverReady
        // Served by ../sailfish/src/localserver.cpp (Angular build in www/)
        url: serverReady ? appUrl : "about:blank"

        // Persistent profile: the localStorage login token survives restarts
        context: WebContext {
            storageName: "ellaswar"
            offTheRecord: false
        }

        // <a href="https://..."> in the page: system browser
        onNavigationRequested: {
            if (request.isMainFrame && root.isExternal(request.url)) {
                request.action = WebEngineNavigationRequest.IgnoreRequest;
                Qt.openUrlExternally(request.url);
            }
        }

        // target="_blank" and window.open() (bridge openExternal): system browser
        onNewViewRequested: {
            if (root.isExternal(request.requestedUrl)) {
                Qt.openUrlExternally(request.requestedUrl);
            }
        }
    }

    Column {
        anchors.centerIn: parent
        width: parent.width * 0.8
        spacing: 16
        visible: !serverReady

        Text {
            width: parent.width
            horizontalAlignment: Text.AlignHCenter
            wrapMode: Text.Wrap
            font.pixelSize: 24
            text: qsTr("Ellas War cannot start")
        }
        Text {
            width: parent.width
            horizontalAlignment: Text.AlignHCenter
            wrapMode: Text.Wrap
            text: qsTr("The local port is in use. Close Ellas War and open it again.")
        }
    }
}
